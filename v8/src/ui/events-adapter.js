// v8/src/ui/events-adapter.js — W6 事件窗口 / 重要节点真实交互适配（resolveEventWindow / advanceNodeStep）。
// 只调用内核真实 API；返回结果/原因/后果/效果全部来自引擎。失败不抛、不伪造成功；不造假事件/节点。

import { engineApi } from './engine-adapter.js';

export function eventsApiInfo() {
  const api = engineApi();
  return {
    listEventWindows: typeof api.listEventWindows === 'function',
    resolveEventWindow: typeof api.resolveEventWindow === 'function',
    listNodes: typeof api.listNodes === 'function',
    advanceNodeStep: typeof api.advanceNodeStep === 'function',
    runEventsStage: typeof api.runEventsStage === 'function',
  };
}

/** 领域量快照（state.registers → Map 文本：`region:register` → {value, unit}）；用于真实结果里的领域量前后对照。 */
export function snapshotRegisters(state) {
  const out = {};
  const regs = state && state.registers && typeof state.registers === 'object' ? state.registers : {};
  for (const [region, rr] of Object.entries(regs)) {
    if (!rr || typeof rr !== 'object') continue;
    for (const [name, r] of Object.entries(rr)) {
      if (!r || typeof r !== 'object') continue;
      out[`${region}:${name}`] = { value: r.value, unit: r.unit ?? '' };
    }
  }
  return out;
}

/** 前后对照 → ['OZ-05:rice_tons 700 → 640 吨', ...]（只列真实变化的 register）。 */
export function diffRegisters(before, after) {
  const out = [];
  const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
  for (const k of keys) {
    const b = before ? before[k] : undefined;
    const a = after ? after[k] : undefined;
    const bv = b ? b.value : undefined;
    const av = a ? a.value : undefined;
    if (bv === av) continue;
    const unit = (a && a.unit) || (b && b.unit) || '';
    out.push(`${k} ${bv === undefined ? '（无）' : bv} → ${av === undefined ? '（无）' : av}${unit ? ` ${unit}` : ''}`);
  }
  return out;
}

/** 一条 effect 的事实短句（只展示引擎给的字段）。 */
export function effectLine(e) {
  if (!e || typeof e !== 'object') return String(e ?? '');
  if (typeof e === 'string') return e;
  const bits = [String(e.hook || e.kind || 'effect')];
  if (e.id) bits.push(String(e.id));
  if (e.op) bits.push(`${e.op}${e.value !== undefined && e.value !== null ? ` ${e.value}` : ''}${e.unit ? ` ${e.unit}` : ''}`);
  if (e.error) bits.push(`（错误：${e.error}）`);
  if (e.note) bits.push(`（${e.note}）`);
  if (e.reason) bits.push(`（${e.reason}）`);
  return bits.join(' ');
}

function normalizeEventRes(r, base) {
  const o = r && typeof r === 'object' ? r : {};
  return {
    ...base,
    ok: o.ok === true,
    status: o.status || (o.ok === true ? 'resolved' : 'not_available'),
    windowId: o.windowId || base.windowId || null,
    eventId: o.eventId || null,
    optionId: o.optionId !== undefined ? o.optionId : null,
    ignored: o.ignored === true,
    resolvedYear: o.resolvedYear !== undefined ? o.resolvedYear : null,
    outcomes: Array.isArray(o.outcomes) ? o.outcomes : [],
    effects: Array.isArray(o.effects) ? o.effects : [],
    deferred: Array.isArray(o.deferred) ? o.deferred : [],
    errors: Array.isArray(o.errors) ? o.errors : [],
    reasons: Array.isArray(o.reasons) ? o.reasons : [],
    code: o.code || null,
    message: o.message || null,
    windowStatus: o.windowStatus || null,
  };
}

/**
 * 真实处置事件：resolveEventWindow(state, {windowId, optionId?, ignore?, by?})。
 * ignore:true → 忽略/默认演化；optionId → 选用选项处置。失败不抛、返回归一化结果。
 */
export function resolveEventSafe(state, params = {}) {
  const base = { action: 'resolveEvent', source: 'engine', ok: false, status: 'not_available', windowId: params.windowId || null, eventId: null, optionId: null, ignored: false, resolvedYear: null, outcomes: [], effects: [], deferred: [], errors: [], reasons: [], code: null, message: null, windowStatus: null, error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reasons: ['no_state'] };
  const api = engineApi();
  if (typeof api.resolveEventWindow !== 'function') return { ...base, source: 'missing', reasons: ['resolve_api_unavailable'] };
  try {
    const p = { windowId: params.windowId };
    if (params.ignore === true) p.ignore = true;
    if (params.optionId !== undefined && params.optionId !== null) p.optionId = params.optionId;
    if (params.by !== undefined && params.by !== null) p.by = params.by;
    return normalizeEventRes(api.resolveEventWindow(state, p), base);
  } catch (e) {
    return { ...base, source: 'error', status: 'error', reasons: ['engine_error'], code: e && e.code ? String(e.code) : null, message: String(e && e.message ? e.message : e), error: String(e && e.message ? e.message : e) };
  }
}

function normalizeNodeRes(r, base) {
  const o = r && typeof r === 'object' ? r : {};
  return {
    ...base,
    ok: o.ok === true,
    status: o.status || (o.ok === true ? 'step' : 'not_available'),
    nodeId: o.nodeId || base.nodeId || null,
    nodeDefId: o.nodeDefId || null,
    stepIndex: o.stepIndex !== undefined ? o.stepIndex : null,
    stepIndexTotal: o.stepIndexTotal !== undefined ? o.stepIndexTotal : null,
    optionId: o.optionId !== undefined ? o.optionId : null,
    defaulted: o.defaulted === true,
    outcomes: Array.isArray(o.outcomes) ? o.outcomes : [],
    effects: Array.isArray(o.effects) ? o.effects : [],
    deferred: Array.isArray(o.deferred) ? o.deferred : [],
    skipped: Array.isArray(o.skipped) ? o.skipped : [],
    errors: Array.isArray(o.errors) ? o.errors : [],
    aftermath: o.aftermath && typeof o.aftermath === 'object' ? o.aftermath : null,
    reasons: Array.isArray(o.reasons) ? o.reasons : [],
    code: o.code || null,
    message: o.message || null,
    nodeStatus: o.nodeStatus || null,
  };
}

/**
 * 真实推进节点一步：advanceNodeStep(state, {nodeId, optionId?})。
 * 指定 optionId 走该步选项；不传则引擎用 default/首个可用（defaulted:true）。失败不抛。
 */
export function advanceNodeSafe(state, params = {}) {
  const base = { action: 'advanceNode', source: 'engine', ok: false, status: 'not_available', nodeId: params.nodeId || null, nodeDefId: null, stepIndex: null, stepIndexTotal: null, optionId: null, defaulted: false, outcomes: [], effects: [], deferred: [], skipped: [], errors: [], aftermath: null, reasons: [], code: null, message: null, nodeStatus: null, error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reasons: ['no_state'] };
  const api = engineApi();
  if (typeof api.advanceNodeStep !== 'function') return { ...base, source: 'missing', reasons: ['node_api_unavailable'] };
  try {
    const p = { nodeId: params.nodeId };
    if (params.optionId !== undefined && params.optionId !== null) p.optionId = params.optionId;
    if (params.by !== undefined && params.by !== null) p.by = params.by;
    return normalizeNodeRes(api.advanceNodeStep(state, p), base);
  } catch (e) {
    return { ...base, source: 'error', status: 'error', reasons: ['engine_error'], code: e && e.code ? String(e.code) : null, message: String(e && e.message ? e.message : e), error: String(e && e.message ? e.message : e) };
  }
}

const EVENT_REASONS = {
  window_not_found: '找不到该事件窗口（window_not_found）',
  window_not_pending: '窗口已不是待决状态（window_not_pending）',
  not_ignorable: '该议不可忽略（not_ignorable）：ignorable=false，只能选择可用选项，或到期时按默认演化自动结算',
  option_not_found: '选项不存在（option_not_found）',
  option_not_available: '选项当前不可用（option_not_available）',
  no_state: '没有 state',
  resolve_api_unavailable: '内核未导出 resolveEventWindow',
  engine_error: '内核调用异常',
  E_EVENT_OPTION: '选项不存在或不合法（E_EVENT_OPTION）',
  E_EVENT_WINDOW: '缺少或非法 windowId（E_EVENT_WINDOW）',
  E_HOOK_INVALID: '效果钩子拒绝（E_HOOK_INVALID）',
  E_CONDITION_INVALID: '条件无法解析（E_CONDITION_INVALID）',
};

export function eventReasonText(r) {
  if (!r) return '';
  const k = String(r);
  if (EVENT_REASONS[k]) return EVENT_REASONS[k];
  if (k.startsWith('condition_unmet:')) return `条件未满足（${k}）`;
  if (k.startsWith('executor_missing:')) return `执行者不在场或已移除（${k}）`;
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

const NODE_REASONS = {
  node_not_found: '找不到该节点（node_not_found）',
  node_not_active: '节点已结束，不能再推进（node_not_active）',
  option_not_found: '选项不存在（option_not_found）',
  no_state: '没有 state',
  node_api_unavailable: '内核未导出 advanceNodeStep',
  engine_error: '内核调用异常',
  E_NODE_ID: '缺少 nodeId（E_NODE_ID）',
  E_NODE_OPTION: '选项不存在或不合法（E_NODE_OPTION）',
  E_HOOK_INVALID: '效果钩子拒绝（E_HOOK_INVALID）',
  E_CONDITION_INVALID: '条件无法解析（E_CONDITION_INVALID）',
  node_id_required: '缺少 nodeId（node_id_required）',
  node_def_missing_or_no_steps: '节点定义缺失或没有步骤（node_def_missing_or_no_steps）',
};

export function nodeReasonText(r) {
  if (!r) return '';
  const k = String(r);
  if (NODE_REASONS[k]) return NODE_REASONS[k];
  if (k.startsWith('condition_unmet:')) return `条件未满足（${k}）`;
  if (k.startsWith('executor_missing:')) return `执行者不在场或已移除（${k}）`;
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

function whyText(res, mapFn) {
  return [res.reasons ? res.reasons.map(mapFn) : [], res.code ? [mapFn(res.code)] : [], res.message && !res.code ? [String(res.message)] : []].flat().filter(Boolean).join('；');
}

function outcomesText(ids) {
  return ids && ids.length ? ids.join('、') : '无';
}

function outcomesDetailText(detail) {
  if (!Array.isArray(detail) || !detail.length) return '';
  const parts = detail.filter((o) => o && o.text).map((o) => `${o.id}：${o.text}`);
  return parts.length ? `（${parts.join('；')}）` : '';
}

function effectsSummary(effects, regChanges) {
  const bits = [];
  bits.push(effects && effects.length ? effects.map(effectLine).join('；') : '无');
  if (Array.isArray(regChanges) && regChanges.length) bits.push(`领域量变化：${regChanges.join('；')}`);
  else bits.push('领域量变化：无（本次未改 register）');
  return bits.join('；');
}

/** 事件处置结果事实句（含 H 后果文本、effects、领域量前后、tickLog 新增、errors）。 */
export function eventResultText(res, meta = {}) {
  if (!res) return '';
  const nm = meta.name ? `「${meta.name}」` : '';
  if (res.ok) {
    const parts = [];
    const isIgnored = res.status === 'ignored' || res.ignored === true;
    parts.push(`已${isIgnored ? '忽略（默认演化）' : '处置'}事件${nm}（status=${res.status}${isIgnored ? '，ignored=true' : `，选项 ${res.optionId || '?'}${meta.optionLabel ? `「${meta.optionLabel}」` : ''}`}${res.resolvedYear !== null && res.resolvedYear !== undefined ? `，resolvedYear ${res.resolvedYear}` : ''}）。`);
    parts.push(`H 后果：${outcomesText(res.outcomes)}${outcomesDetailText(meta.outcomesDetail)}。`);
    parts.push(`effects：${effectsSummary(res.effects, meta.regChanges)}${res.deferred && res.deferred.length ? `；deferred ${res.deferred.length} 条（未改状态）` : ''}。`);
    if (res.errors && res.errors.length) parts.push(`errors ${res.errors.length} 条：${res.errors.join('；')}。`);
    parts.push(`tickLog 新增：${meta.tickKinds && meta.tickKinds.length ? meta.tickKinds.join('、') : '（无）'}；已写入 state 与日志并持久化。`);
    return parts.join(' ');
  }
  const why = whyText(res, eventReasonText);
  return `未成功（status=${res.status || 'not_available'}）：${why || '引擎未接受'}。事件窗口保持原状态（未改 state）。`;
}

/** 节点步进结果事实句（step/resolved/expired 与失败原因、aftermath、领域量变化、tickLog 新增）。 */
export function nodeResultText(res, meta = {}) {
  if (!res) return '';
  const nm = meta.name ? `「${meta.name}」` : '';
  if (res.ok) {
    const parts = [];
    const stepNo = (Number.isFinite(res.stepIndex) ? res.stepIndex : 0) + 1;
    const total = Number.isFinite(res.stepIndexTotal) ? res.stepIndexTotal : '?';
    const opt = res.optionId ? `选项 ${res.optionId}${meta.optionLabel ? `「${meta.optionLabel}」` : ''}` : '（无选项）';
    if (res.status === 'resolved') parts.push(`节点${nm}已走完（status=resolved，共 ${total} 步）：本步为第 ${stepNo}/${total} 步（${opt}${res.defaulted ? '，defaulted=true' : ''}）。`);
    else if (res.status === 'expired') parts.push(`节点${nm}按默认演化结束（status=expired，第 ${stepNo}/${total} 步，${opt}${res.defaulted ? '，defaulted=true' : ''}）。`);
    else parts.push(`已推进节点${nm}一步（status=${res.status || 'step'}）：第 ${stepNo} 步 / 共 ${total} 步（${opt}${res.defaulted ? '，defaulted=true' : ''}；已走步数 stepIndex=${res.stepIndex ?? '?'}）。`);
    parts.push(`本步 H 后果：${outcomesText(res.outcomes)}${outcomesDetailText(meta.outcomesDetail)}。`);
    parts.push(`本步 effects：${effectsSummary(res.effects, meta.regChanges)}${res.deferred && res.deferred.length ? `；deferred ${res.deferred.length} 条（未改状态）` : ''}。`);
    if (res.aftermath) {
      const aft = res.aftermath || {};
      const aftIds = Array.isArray(aft.outcomes) ? aft.outcomes : [];
      parts.push(`aftermath（余波）：outcomes ${outcomesText(aftIds)}${meta.aftermathDetail ? `（${meta.aftermathDetail}）` : ''}；effects ${aft.effects && aft.effects.length ? aft.effects.map(effectLine).join('；') : '无'}${meta.aftermathRegChanges && meta.aftermathRegChanges.length ? `；领域量变化：${meta.aftermathRegChanges.join('；')}` : ''}。`);
    }
    if (res.errors && res.errors.length) parts.push(`errors ${res.errors.length} 条：${res.errors.join('；')}。`);
    parts.push(`tickLog 新增：${meta.tickKinds && meta.tickKinds.length ? meta.tickKinds.join('、') : '（无）'}；已写入 state 与日志并持久化。`);
    return parts.join(' ');
  }
  const why = whyText(res, nodeReasonText);
  return `未能推进（status=${res.status || 'not_available'}）：${why || '引擎未接受'}。节点保持原状态（未改 state）。`;
}

export function eventsCountersText(state) {
  const c = state && state.counters && state.counters.events ? state.counters.events : null;
  if (!c || typeof c !== 'object') return '';
  const map = { windowsTriggered: '触发窗口', windowsResolved: '已处置', windowsAuto: '自动演化', nodesTriggered: '触发节点', nodeSteps: '节点步', nodesResolved: '节点完成', nodesExpired: '节点过期' };
  const bits = Object.entries(map).filter(([k]) => typeof c[k] === 'number').map(([k, label]) => `${label} ${c[k]}`);
  return bits.join(' · ');
}
