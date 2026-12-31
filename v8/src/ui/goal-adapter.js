// v8/src/ui/goal-adapter.js — W4 执政目标 / 目标动作（listGoalActions / interpretGoalAction / deviateGoalAction）只读与动作适配。
// 只调用内核真实 API；API 未导出、返回不可用或抛错时如实给出原因，不伪造“可解释/可偏离”或结果。

import { engineApi } from './engine-adapter.js';

/** 目标动作 API 是否可用（缺失时界面只读展示目标事实，不摆按钮）。 */
export function goalActionApiInfo() {
  const api = engineApi();
  return {
    list: typeof api.listGoalActions === 'function',
    interpret: typeof api.interpretGoalAction === 'function',
    deviate: typeof api.deviateGoalAction === 'function',
    reassign: typeof api.reassignGoal === 'function',
  };
}

/** 从 ref（字符串 / {name} / {id,name} / JSON 字符串）取可读名；取不到返回 id 或空串。 */
export function nameOf(ref) {
  if (ref === null || ref === undefined) return '';
  if (typeof ref === 'string') {
    const s = ref.trim();
    if (s.startsWith('{')) {
      try {
        const o = JSON.parse(s);
        if (o && typeof o === 'object') return String(o.name ?? o.label ?? o.id ?? ref);
      } catch { /* 不是 JSON，按普通字符串 */ }
    }
    return s;
  }
  if (typeof ref === 'number') return String(ref);
  if (typeof ref === 'object') {
    const n = ref.name ?? ref.label ?? ref.local_name ?? ref.statement ?? null;
    if (n !== null && n !== undefined && String(n).trim()) return String(n).trim();
    const id = ref.id ?? ref.ref ?? ref.goalId ?? null;
    if (id !== null && id !== undefined) return String(id);
  }
  return '';
}

/** 把 refs 数组转成可读名数组（去空、截断）。 */
export function namesOf(refs, max = 8) {
  const list = Array.isArray(refs) ? refs : (refs === undefined || refs === null ? [] : [refs]);
  const out = [];
  for (const r of list) { const n = nameOf(r); if (n) out.push(n); }
  if (out.length <= max) return out;
  return [...out.slice(0, max), `…另有 ${out.length - max} 项`];
}

/** 从 state.goalClusters 直接读出目标条目（cluster + claim）；不补造、不改写。 */
export function rawGoalEntries(state) {
  const gc = state && state.goalClusters ? state.goalClusters : null;
  const clusters = Array.isArray(gc) ? gc : (gc && typeof gc === 'object' ? Object.values(gc) : []);
  const out = [];
  for (const cl of clusters) {
    if (!cl || typeof cl !== 'object') continue;
    const claims = Array.isArray(cl.claims) ? cl.claims : [];
    if (claims.length) {
      for (const c of claims) if (c && typeof c === 'object') out.push({ cluster: cl, claim: c });
    } else if (cl.statement) {
      out.push({ cluster: cl, claim: cl });
    }
  }
  return out;
}

/**
 * listGoalActions 安全调用：返回 { ok, source, status, reason, ended, count, goals, error, api }。
 * source: 'engine' | 'missing'（内核未导出） | 'error'（调用抛错） | 'none'（无 state）。
 */
export function listGoalActionsSafe(state) {
  const out = { ok: false, source: 'none', status: 'not_available', reason: null, ended: false, count: 0, goals: [], error: null, api: goalActionApiInfo() };
  if (!state || typeof state !== 'object') { out.reason = 'no_state'; return out; }
  out.ended = !!(state.ending && state.ending.declared === true);
  const api = engineApi();
  if (typeof api.listGoalActions !== 'function') { out.source = 'missing'; out.reason = 'goal_actions_api_unavailable'; return out; }
  out.source = 'engine';
  try {
    const r = api.listGoalActions(state);
    if (r && typeof r === 'object') {
      out.ok = r.ok === true;
      out.status = r.status || (out.ok ? 'available' : 'not_available');
      out.reason = r.reason || null;
      out.ended = r.ended !== undefined ? !!r.ended : out.ended;
      out.count = Number.isFinite(r.count) ? r.count : (Array.isArray(r.goals) ? r.goals.length : 0);
      out.goals = Array.isArray(r.goals) ? r.goals : [];
    } else {
      out.reason = 'invalid_engine_return';
      out.source = 'error';
    }
  } catch (e) {
    out.error = String(e && e.message ? e.message : e);
    out.reason = 'engine_error';
    out.source = 'error';
  }
  return out;
}

function normalizeAction(r, base, actionName) {
  const o = r && typeof r === 'object' ? r : {};
  return {
    ...base,
    ok: o.ok === true,
    status: o.status || (o.ok === true ? (actionName === 'interpret' ? 'interpreted' : 'deviated') : 'not_available'),
    reason: o.reason || null,
    reasons: Array.isArray(o.reasons) ? o.reasons.slice() : [],
    code: o.code || null,
    message: o.message || null,
    goalId: o.goalId || base.goalId || null,
    testState: o.test_state !== undefined ? o.test_state : null,
    interpretation: o.interpretation || null,
    interpretations: Number.isFinite(o.interpretations) ? o.interpretations : null,
    deviation: o.deviation || null,
    deviations: Array.isArray(o.deviations) ? o.deviations : null,
    deviationCost: o.deviation_cost !== undefined ? o.deviation_cost : null,
    costAvailable: o.costAvailable !== undefined ? !!o.costAvailable : null,
    note: o.note || null,
  };
}

/** 真实调用 interpretGoalAction(state, {goalId, reading})；失败不抛，返回归一化结果。 */
export function interpretGoalSafe(state, goalId, reading) {
  const base = { action: 'interpret', source: 'engine', ok: false, status: 'not_available', reason: null, reasons: [], code: null, message: null, goalId: goalId ?? null, testState: null, interpretation: null, interpretations: null, deviation: null, deviations: null, deviationCost: null, costAvailable: null, note: null, reading: typeof reading === 'string' ? reading : '', error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  if (typeof api.interpretGoalAction !== 'function') return { ...base, source: 'missing', reason: 'goal_actions_api_unavailable' };
  try {
    return normalizeAction(api.interpretGoalAction(state, { goalId, reading }), base, 'interpret');
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', error: String(e && e.message ? e.message : e), message: String(e && e.message ? e.message : e) };
  }
}

/** 真实调用 deviateGoalAction(state, {goalId, reason})；失败不抛，返回归一化结果。 */
export function deviateGoalSafe(state, goalId, reason) {
  const base = { action: 'deviate', source: 'engine', ok: false, status: 'not_available', reason: null, reasons: [], code: null, message: null, goalId: goalId ?? null, testState: null, interpretation: null, interpretations: null, deviation: null, deviations: null, deviationCost: null, costAvailable: null, note: null, reasonText: typeof reason === 'string' ? reason : '', error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  if (typeof api.deviateGoalAction !== 'function') return { ...base, source: 'missing', reason: 'goal_actions_api_unavailable' };
  try {
    return normalizeAction(api.deviateGoalAction(state, { goalId, reason }), base, 'deviate');
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', error: String(e && e.message ? e.message : e), message: String(e && e.message ? e.message : e) };
  }
}

/**
 * 真实调用 reassignGoal(state, {goalId, statement})（W5 目标改派/改弦：改表述）。
 * 只在席位未结束时放行（引擎 listGoalActions 的 reassign.available 已排除 seat_ended；此处再守一道）。
 * 返回 {action:'reassign', ok, status, goalId, before, after, reason, reasons, code, message, source}。
 */
export function reassignGoalSafe(state, goalId, statement) {
  const base = { action: 'reassign', source: 'engine', ok: false, status: 'not_available', reason: null, reasons: [], code: null, message: null, goalId: goalId ?? null, before: null, after: null, error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  if (typeof api.reassignGoal !== 'function') return { ...base, source: 'missing', reason: 'reassign_api_unavailable' };
  if (state.ending && state.ending.declared === true) return { ...base, reason: 'seat_ended' };
  try {
    const p = { goalId };
    if (typeof statement === 'string' && statement.length > 0) p.statement = statement;
    const r = api.reassignGoal(state, p);
    if (r && typeof r === 'object') {
      return {
        ...base,
        ok: r.ok === true,
        status: r.status || (r.ok === true ? 'reassigned' : 'not_available'),
        reason: r.status === 'not_found' ? 'goal_not_found' : null,
        code: r.code || null,
        message: r.message || null,
        before: r.before || null,
        after: r.after || null,
      };
    }
    return { ...base, source: 'error', reason: 'invalid_engine_return' };
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', code: e && e.code ? String(e.code) : null, message: String(e && e.message ? e.message : e), error: String(e && e.message ? e.message : e) };
  }
}

const TEST_STATE_LABELS = {
  untested: '未检验',
  fulfilled: '已兑现',
  partially_fulfilled: '部分兑现',
  broken: '已破约',
  reinterpreted: '已重释',
  captured: '被对手收编',
};

export function testStateLabel(ts) {
  if (ts === null || ts === undefined || ts === '') return '未写检验状态';
  const k = String(ts);
  return TEST_STATE_LABELS[k] ? `${TEST_STATE_LABELS[k]}（${k}）` : k;
}

const GOAL_REASONS = {
  no_state: '没有内核 state',
  seat_ended: '席位已结束（seat_ended）：引擎不再接受目标动作',
  already_broken: '该目标已标记偏离/破约（already_broken）：不能再偏离一次',
  goal_not_found: 'state 里没有这个目标（goal_not_found）',
  no_goal_clusters: 'state 没有目标簇（no_goal_clusters）',
  no_goal_claims: '目标簇里没有承诺条目（no_goal_claims）',
  goal_actions_api_unavailable: '内核未导出目标动作 API（listGoalActions / interpretGoalAction / deviateGoalAction）',
  invalid_state: 'state 无效（invalid_state）',
  interpret_failed: '内核解释函数未接受（interpret_failed）',
  reassign_api_unavailable: '内核未导出 reassignGoal（改派接口不可用）',
  E_GOAL_NO_CHANGE: '需要填写新的表述（未提供可改派字段；E_GOAL_NO_CHANGE）',
  invalid_engine_return: '内核返回了无法识别的结果',
  engine_error: '内核调用异常',
  E_GOAL_ID: '缺少 goalId（E_GOAL_ID）',
  E_GOAL_READING: '需要填写重释内容：reading 不能为空（E_GOAL_READING）',
  E_GOAL_REASON: '需要填写偏离理由：reason 不能为空（E_GOAL_REASON）',
};

/** 引擎原因 → 事实句（未列出的原因原样显示，不编造）。 */
export function goalReasonText(reason) {
  if (!reason) return '';
  const k = String(reason);
  if (GOAL_REASONS[k]) return GOAL_REASONS[k];
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

/** 动作结果统一事实句（用于面板上的“上次操作”条）。 */
export function goalResultText(last) {
  if (!last) return '';
  const stmt = last.statement ? `「${String(last.statement).slice(0, 48)}${String(last.statement).length > 48 ? '…' : ''}」` : '';
  if (last.action === 'interpret') {
    if (last.ok) {
      const n = Number.isFinite(last.interpretations) ? `（该目标 interpretations 共 ${last.interpretations} 条）` : '';
      return `已公开解释${stmt}：test_state → ${testStateLabel(last.testState)}${n}。重释已写入 state 与 log；它会改变后续检验的口径，不是无代价的重写。`;
    }
    const why = [last.reason ? goalReasonText(last.reason) : '', last.code ? goalReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；');
    return `公开解释未成功（status=${last.status || 'not_available'}）：${why || '引擎未接受'}。state 未接受这次解释。`;
  }
  if (last.action === 'deviate') {
    if (last.ok) {
      const n = Array.isArray(last.deviations) ? `（该目标 deviations 共 ${last.deviations.length} 条）` : '';
      return `已标记偏离${stmt}：test_state → ${testStateLabel(last.testState)}${n}。偏离已写入 state 与 log，并进入后续检验与史评；${last.costAvailable ? '内容给出了偏离代价（见下），引擎不自动做数值结算。' : '内容未给出 deviation_cost，引擎不臆造代价。'}`;
    }
    const why = [last.reason ? goalReasonText(last.reason) : '', last.code ? goalReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；');
    return `标记偏离未成功（status=${last.status || 'not_available'}）：${why || '引擎未接受'}。state 未接受这次偏离。`;
  }
  if (last.action === 'reassign') {
    if (last.ok) {
      const newStmt = last.after && last.after.statement ? String(last.after.statement) : '';
      return `已公开改派${stmt}（status=${last.status || 'reassigned'}）：目标表述已更新为「${newStmt.slice(0, 72)}${newStmt.length > 72 ? '…' : ''}」；留一条 revisions 记录（可被检验与史评看到），program_refs 链保持，test_state 不变（下一期检验按新表述复检）。`;
    }
    const why = [last.reason ? goalReasonText(last.reason) : '', last.code ? goalReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；');
    return `公开改派未成功（status=${last.status || 'not_available'}）：${why || '引擎未接受'}。state 未改变目标表述。`;
  }
  return '';
}

/** 偏离代价对象 → 可读文本（只呈现内容给的字段）。 */
export function deviationCostText(cost) {
  if (cost === null || cost === undefined || cost === '') return '';
  if (typeof cost === 'string') return cost;
  if (Array.isArray(cost)) return cost.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join('；');
  if (typeof cost === 'object') {
    const parts = [];
    for (const [k, v] of Object.entries(cost)) {
      if (v === null || v === undefined || v === '') continue;
      const label = k === 'coalition' ? '联盟离心' : k === 'current' ? '思潮/正当性受损' : k === 'note' ? '说明' : k;
      parts.push(`${label}：${typeof v === 'string' ? v : JSON.stringify(v)}`);
    }
    return parts.join('；');
  }
  return String(cost);
}
