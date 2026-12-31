// v8/src/ui/goal-views.js — W4 执政目标 · 解释（reading）/ 偏离（reason）真实动作面板。
// 显示 state.goalClusters 的真实目标（statement / 支持 / 反对 / 判准 / 最近检验 / test_state 等），
// 动作只调用内核真实 API（interpretGoalAction / deviateGoalAction）；不可用/失败显示真实原因，不摆假按钮。

import { h } from './dom.js';
import { pendingTag, placeholderBlock, fine } from './components.js';
import { clampText } from './format.js';
import {
  listGoalActionsSafe, rawGoalEntries, interpretGoalSafe, deviateGoalSafe, reassignGoalSafe,
  testStateLabel, goalReasonText, goalResultText, deviationCostText, namesOf,
} from './goal-adapter.js';
import { serializeState } from './engine-adapter.js';
import { persistSession } from './session.js';

function short(s, max = 220) {
  return clampText(String(s ?? '').replace(/\s+/g, ' ').trim(), max);
}

function nameList(refs) {
  return namesOf(refs, 8).join('、');
}

/** 判准：可能是 [{who, standard}]、字符串数组或混合。 */
function criteriaText(list) {
  if (!Array.isArray(list) || !list.length) return '';
  const parts = [];
  for (const c of list) {
    if (typeof c === 'string') { if (c.trim()) parts.push(c.trim()); continue; }
    if (c && typeof c === 'object') {
      const who = c.who ? String(c.who) : '';
      const std = c.standard ?? c.criterion ?? c.text ?? c.note ?? '';
      const s = std === null || std === undefined ? '' : String(std);
      if (who && s) parts.push(`${who}：${s}`);
      else if (who || s) parts.push(who || s);
    }
  }
  return parts.join('；');
}

function lastCheckText(lc) {
  if (!lc || typeof lc !== 'object') return '';
  const bits = [];
  if (lc.year !== undefined && lc.year !== null) bits.push(`年份 ${lc.year}`);
  if (lc.tested !== undefined) bits.push(`已检验判准 ${lc.tested}`);
  if (lc.met !== undefined) bits.push(`达到 ${lc.met}`);
  if (lc.failed !== undefined) bits.push(`未达 ${lc.failed}`);
  if (lc.unresolved !== undefined) bits.push(`未解析 ${lc.unresolved}`);
  if (lc.result) bits.push(`结论 ${lc.result}`);
  if (lc.previous) bits.push(`先前 ${lc.previous}`);
  return bits.join(' · ');
}

function fields(rows) {
  const dl = h('dl', { class: 'w4-fields' });
  for (const [k, v] of rows) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) continue;
    dl.append(h('div', { class: 'w4-field' },
      h('dt', { class: 'w4-field-k' }, k),
      h('dd', { class: 'w4-field-v', 'data-ui-scan': 'skip' }, v),
    ));
  }
  return dl;
}

function recordsText(list, kind) {
  if (!Array.isArray(list) || !list.length) return '';
  return list.map((r, i) => {
    if (r === null || r === undefined) return '';
    if (typeof r !== 'object') return `${i + 1}. ${String(r)}`;
    const year = r.year !== undefined && r.year !== null ? `[${r.year}] ` : '';
    let body;
    if (kind === 'interpret') body = String(r.reading ?? r.interpretation ?? r.text ?? '');
    else if (kind === 'revision') body = `${String((r.before && r.before.statement) || '').slice(0, 36)} → ${String((r.after && r.after.statement) || '')}`;
    else body = String(r.reason ?? r.text ?? '');
    const by = r.by ? `（by ${r.by}）` : '';
    return `${i + 1}. ${year}${body}${by}`;
  }).filter(Boolean).join('；');
}

/**
 * W4 目标面板：目标事实 + 真实解释/偏离动作 + 真实结果。
 * @param {{seat:any, session:any, ui:any, rerender:()=>void, compact?:boolean}} args
 */
export function renderW4GoalsPanel({ seat, session, ui, rerender }) {
  const state = session && session.state ? session.state : null;
  const panel = h('section', { class: 'panel w4-panel', id: 'w4-goals' });
  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, '执政目标 · 解释 / 偏离 / 改派（W4–W5 真实目标动作）'),
      h('p', { class: 'panel-sub' }, '显示本席真实的目标簇与承诺（state.goalClusters / claims）；解释走 interpretGoalAction，偏离走 deviateGoalAction，可否与结果都来自内核返回。目标不是玩家自定的通关条件。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W4')),
  ));
  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  if (!state) {
    body.append(placeholderBlock({
      title: '内核未创建 state：目标动作不可用',
      tag: 'W4 不可用',
      lines: ['没有 state，读不到目标簇，也没有可执行的目标动作。'],
    }));
    return panel;
  }
  if (!(state.meta && state.meta.content)) {
    body.append(placeholderBlock({
      title: '本席未载入席位包：没有真实目标簇与目标动作',
      tag: 'W4 缺口',
      lines: ['目标面板只读 state.goalClusters；本席保持 W0/W1 结构占位，不提供假目标或假按钮。'],
      note: '未被席位包覆盖的席位由后续批次补齐；界面不编造目标、支持者或判准。',
    }));
    return panel;
  }

  const snap = listGoalActionsSafe(state);
  const raw = rawGoalEntries(state);
  const ended = !!(state.ending && state.ending.declared === true);
  const terminal = state.status === 'terminal';
  const locked = ended || terminal;

  // 事实行
  if (snap.ok) {
    const st = snap.status === 'seat_ended' ? '席位已结束（seat_ended）：目标动作均不可用'
      : terminal ? '时间轴终点（terminal）：终局后界面不提供目标动作（只读史评与结局/继任）'
        : '可用';
    body.append(h('p', { class: 'goal-scope' }, `内核 listGoalActions：${st} · 返回 ${snap.goals.length} 个目标。state 目标簇：${raw.length} 条承诺。`));
  } else {
    body.append(h('p', { class: 'goal-scope' }, `内核 listGoalActions 当前不可用：${goalReasonText(snap.reason)}${snap.error ? `（${short(snap.error, 100)}）` : ''}。以下只读展示 state 目标簇；不提供解释/偏离按钮。`));
  }
  body.append(fine('解释与偏离都会写入 state 与 log，并进入后续检验与史评；解释会改变后续检验口径，不是无代价的重写；偏离是公开记录下来的破约，内容给出的代价随结果展示（引擎不自动做数值结算）。界面不判断哪种做法更好，也不虚构可做性。'));
  if (ended) {
    body.append(h('p', { class: 'goal-empty', role: 'status' }, '席位已结束（state.ending.declared）：引擎对目标动作返回 seat_ended（不可解释、不可偏离）；以下为已发生事实与历史记录，世界时钟仍可推进。'));
  }
  if (terminal) {
    const tyT = state.terminalYear ?? (state.world && state.world.terminalYear) ?? 2000;
    const extT = state.extension === '20c' || state.centuryExtension === true || tyT === 2000;
    body.append(h('p', { class: 'goal-empty goal-terminal-fact', role: 'status', 'data-terminal-year': String(tyT), 'data-terminal-kind': extT ? 'ext20' : 'main' },
      `时间轴终点（${tyT}）· ${extT ? (state.extension === '20c' ? '20 世纪扩展终年（EXT20）' : '扩展终年（EXT20）') : '主盘终年'}：state.status = terminal（terminal_year）。终局后界面只读：不提供目标解释/偏离/改派按钮（不造假动作；以下为已发生事实与历史记录）；史评、退席/声明结局/继任按真实可用性在史评·继任面板呈现。`));
  }

  // 上次操作结果（真实）
  const last = ui.lastGoalResult && ui.lastGoalResult.seatId === seat.id ? ui.lastGoalResult : null;
  if (last) {
    body.append(h('p', { class: `goal-result ${last.ok ? 'is-ok' : 'is-error'}`, role: 'status', 'data-ui-scan': 'skip' }, `上次操作：${goalResultText(last)}`));
  }

  function handleAction(action, goalId, statement, inputEl) {
    if (!state || !session) return;
    const text = inputEl && typeof inputEl.value === 'string' ? inputEl.value : '';
    let res;
    if (action === 'interpret') res = interpretGoalSafe(state, goalId, text);
    else res = deviateGoalSafe(state, goalId, text);
    // 无论成功/失败都持久化（引擎可能已写入 log/记录）；刷新后 state 保留
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
    ui.lastGoalResult = {
      seatId: seat.id, action, goalId, statement: statement || '',
      ok: res.ok === true, status: res.status || (res.ok ? (action === 'interpret' ? 'interpreted' : 'deviated') : 'not_available'),
      testState: res.testState ?? null, reason: res.reason || null, reasons: Array.isArray(res.reasons) ? res.reasons : [],
      code: res.code || null, message: res.message || null,
      interpretations: res.interpretations ?? null, deviations: res.deviations ?? null,
      deviationCost: res.deviationCost ?? null, costAvailable: res.costAvailable ?? null,
      reading: action === 'interpret' ? text : undefined, reasonText: action === 'deviate' ? text : undefined,
    };
    rerender();
  }

  function handleReassign(goalId, statement, inputEl) {
    if (!state || !session) return;
    const text = inputEl && typeof inputEl.value === 'string' ? inputEl.value : '';
    let res;
    try { res = reassignGoalSafe(state, goalId, text); } catch (e) { res = { ok: false, status: 'invalid', reason: 'engine_error', code: e && e.code ? String(e.code) : null, message: String(e && e.message ? e.message : e) }; }
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
    ui.lastGoalResult = {
      seatId: seat.id, action: 'reassign', goalId, statement: statement || '',
      ok: res.ok === true, status: res.status || (res.ok ? 'reassigned' : 'not_available'),
      reason: res.reason || null, reasons: Array.isArray(res.reasons) ? res.reasons : [], code: res.code || null, message: res.message || null,
      before: res.before || null, after: res.after || null,
    };
    rerender();
  }

  // 目标卡片：引擎 goals 为主，raw 提供 claims 的丰富原文；引擎缺失时退回 raw 只读。
  const byId = new Map();
  for (const g of snap.goals || []) if (g && g.goalId) byId.set(String(g.goalId), g);
  const items = [];
  const seen = new Set();
  for (const r of raw) {
    const id = String((r.claim && (r.claim.goalId || r.claim.id)) || (r.cluster && (r.cluster.goalId || r.cluster.id)) || '');
    if (id && seen.has(id)) continue;
    if (id) seen.add(id);
    items.push({ id, claim: r.claim || {}, cluster: r.cluster || {}, goal: byId.get(id) || null });
  }
  for (const g of snap.goals || []) {
    const id = String(g.goalId || '');
    if (id && seen.has(id)) continue;
    if (id) seen.add(id);
    items.push({ id, claim: {}, cluster: {}, goal: g });
  }

  if (!items.length) {
    body.append(h('p', { class: 'goal-empty goal-empty-fact' }, snap.ok
      ? '本席席位包没有承诺条目（state.goalClusters 里没有 claims）：没有可显示的目标，也没有目标动作。'
      : '本席 state 里没有目标簇（goalClusters 为空）：没有可显示的目标，也没有目标动作。'));
    return panel;
  }

  const list = h('div', { class: 'goal-list' });
  body.append(list);

  for (const it of items) {
    const goal = it.goal || {};
    const claim = it.claim || {};
    const cluster = it.cluster || {};
    const goalId = it.id || String(goal.goalId || '');
    const statement = goal.statement || claim.statement || cluster.statement || '';
    const promise = goal.promise || claim.promise || cluster.promise || '';
    const horizon = goal.horizon || claim.horizon || cluster.horizon || '';
    const genealogy = claim.genealogy || cluster.genealogy || '';
    const testState = goal.test_state || claim.test_state || cluster.test_state || '';
    const supporters = goal.supporters || claim.supporters || cluster.supporters || [];
    const payers = goal.payers || claim.payers || cluster.payers || [];
    const opponents = goal.opponents || claim.opponents || cluster.opponents || [];
    const criteria = criteriaText(claim.criteria || cluster.criteria);
    const critCounts = goal.criteria && typeof goal.criteria === 'object'
      ? `判准计数：共 ${goal.criteria.total ?? '?'} 条 · 已达 ${goal.criteria.met ?? '?'} · 未达 ${goal.criteria.failed ?? '?'} · 未解析 ${goal.criteria.unresolved ?? '?'} · 已检验 ${goal.criteria.tested ?? '?'}`
      : '';
    const tensions = claim.tensions || cluster.tensions || [];
    const reinterp = claim.reinterpretation_options || cluster.reinterpretation_options || [];
    const cost = goal.deviationCost || claim.deviation_cost || cluster.deviation_cost || null;
    const costAvail = goal.costAvailable !== undefined ? goal.costAvailable : null;
    const interpretations = claim.interpretations;
    const deviations = claim.deviations;
    const revisions = claim.revisions;
    const lastCheck = claim.lastCheck || null;
    const evidence = claim.evidence || cluster.evidence || [];
    const addedYear = claim.addedYear ?? cluster.addedYear ?? null;

    const rows = [
      ['承诺', promise ? short(promise, 320) : ''],
      ['谱系 / 纲领', Array.isArray(genealogy) ? nameList(genealogy) : (genealogy ? short(genealogy, 200) : '')],
      ['期限', horizon ? short(horizon, 200) : ''],
      ['支持者', nameList(supporters)],
      ['承担者', nameList(payers)],
      ['反对者', nameList(opponents)],
      ['判准（谁 · 标准）', criteria ? short(criteria, 360) : ''],
      ['判准计数', critCounts],
      ['张力', Array.isArray(tensions) ? tensions.slice(0, 6).map((t) => short(t, 110)).join('；') : ''],
      ['可重释方向', Array.isArray(reinterp) ? reinterp.slice(0, 5).map((t) => short(t, 110)).join('；') : ''],
      ['偏离代价', cost ? short(deviationCostText(cost), 320) : (costAvail === false ? '内容未给出 deviation_cost（引擎不臆造代价）' : '')],
      ['最近检验', lastCheckText(lastCheck) || '尚无检验记录（该目标还没有 lastCheck；按判准计数如实显示）'],
      ['已做解释', recordsText(interpretations, 'interpret') || '尚无解释记录'],
      ['已做偏离', recordsText(deviations, 'deviate') || '尚无偏离记录'],
      ['改派记录', Array.isArray(revisions) && revisions.length ? recordsText(revisions, 'revision') : (Number.isFinite(revisions) ? `revisions 计数 ${revisions}` : '')],
      ['证据 / 出处', Array.isArray(evidence) ? evidence.slice(0, 4).map((e) => short(typeof e === 'string' ? e : JSON.stringify(e), 130)).join('；') : ''],
      ['入 state 年份', addedYear !== null && addedYear !== undefined ? String(addedYear) : ''],
    ];
    if (goalId) rows.unshift(['目标标识', goalId]);

    // 动作块（只在内核 listGoalActions 可用且该目标在返回中时出现；是否可做由引擎 available 决定）
    const act = goal.actions && typeof goal.actions === 'object' ? goal.actions : null;
    const actionBox = h('div', { class: 'goal-actions' });
    if (!snap.ok || !act) {
      actionBox.append(h('p', { class: 'goal-action-unavailable' }, snap.ok
        ? '该目标没有出现在内核 listGoalActions 的返回中：没有可执行的目标动作（不给按钮）。'
        : `目标动作 API 不可用：${goalReasonText(snap.reason)}（只读展示，不给按钮）。`));
    } else if (locked) {
      actionBox.append(h('p', { class: 'goal-action-unavailable terminal-locked' }, ended
        ? '席位已结束（seat_ended）：不提供目标动作按钮。'
        : '已到时间轴终点（终年，terminal）：终局后不提供目标动作按钮（不造假解释/偏离/改派）；可查看史评与退席/声明结局/继任（若可用）。'));
    } else {
      // 解释
      const ia = act.interpret && typeof act.interpret === 'object' ? act.interpret : null;
      if (ia && ia.available === true) {
        const input = h('input', { type: 'text', class: 'goal-input goal-reading-input', 'data-goal': goalId, placeholder: '写一句公开的重释（reading，必填）', 'aria-label': '重释内容 reading' });
        const btn = h('button', { type: 'button', class: 'btn btn-primary btn-sm goal-interpret-btn', 'data-goal': goalId, onClick: () => handleAction('interpret', goalId, statement, input) }, '公开解释');
        actionBox.append(h('div', { class: 'goal-action-row' },
          h('span', { class: 'goal-action-label' }, '解释 · 输入 reading'),
          input, btn,
        ), h('p', { class: 'fine' }, '解释调用 interpretGoalAction：写入一条重释记录（test_state → 已重释），后续检验按重释口径复检；不是无代价的改写。'));
      } else {
        const rs = (ia && Array.isArray(ia.reasons) ? ia.reasons : []).map(goalReasonText).filter(Boolean);
        actionBox.append(h('p', { class: 'goal-action-unavailable' }, `当前不能解释：${rs.length ? rs.join('；') : '引擎未给出可用原因（available=false）'}。`));
      }
      // 偏离
      const da = act.deviate && typeof act.deviate === 'object' ? act.deviate : null;
      if (da && da.available === true) {
        const input = h('input', { type: 'text', class: 'goal-input goal-deviate-input', 'data-goal': goalId, placeholder: '写一条偏离理由（reason，必填）', 'aria-label': '偏离理由 reason' });
        const btn = h('button', { type: 'button', class: 'btn btn-primary btn-sm goal-deviate-btn', 'data-goal': goalId, onClick: () => handleAction('deviate', goalId, statement, input) }, '标记偏离');
        const costTxt = deviationCostText(da.cost !== undefined ? da.cost : cost);
        actionBox.append(h('div', { class: 'goal-action-row' },
          h('span', { class: 'goal-action-label' }, '偏离 · 输入 reason'),
          input, btn,
        ), h('p', { class: 'fine' }, `偏离调用 deviateGoalAction：写入一条偏离记录并把 test_state 标为已破约（broken），进入后续检验与史评；${da.costAvailable || costAvail ? '内容给出的代价随结果显示，引擎不自动做数值结算。' : '内容未给出代价字段，引擎不臆造代价。'}${costTxt ? ` 内容所列代价：${short(costTxt, 180)}` : ''}`));
      } else {
        const rs = (da && Array.isArray(da.reasons) ? da.reasons : []).map(goalReasonText).filter(Boolean);
        actionBox.append(h('p', { class: 'goal-action-unavailable' }, `当前不能偏离：${rs.length ? rs.join('；') : '引擎未给出可用原因（available=false）'}。`));
      }
      // 改派（W5：公开改派/改表述，reassignGoal）
      const ra = act.reassign && typeof act.reassign === 'object' ? act.reassign : null;
      if (ra && ra.available === true) {
        const input = h('input', { type: 'text', class: 'goal-input goal-reassign-input', 'data-goal': goalId, placeholder: '写一条新的公开表述（statement，必填）', 'aria-label': '改派后的目标表述 statement' });
        const btn = h('button', { type: 'button', class: 'btn btn-ghost btn-sm goal-reassign-btn', 'data-goal': goalId, onClick: () => handleReassign(goalId, statement, input) }, '公开改派（改表述）');
        actionBox.append(h('div', { class: 'goal-action-row' },
          h('span', { class: 'goal-action-label' }, '公开改派 · 输入新表述'),
          input, btn,
        ), h('p', { class: 'fine' }, '改派调用 reassignGoal(state,{goalId,statement})：改写承诺表述并留 revisions 记录（公开改派，不是悄悄改口；不是零成本）；program_refs 链保持、test_state 不变（下一期检验按新表述复检）。本批只开放改“表述”；判准/承诺/期限/谱系改派未接。'));
      } else {
        const rs = (ra && Array.isArray(ra.reasons) ? ra.reasons : []).map(goalReasonText).filter(Boolean);
        actionBox.append(h('p', { class: 'goal-action-unavailable' }, `当前不能改派：${rs.length ? rs.join('；') : '引擎未给出可用原因（available=false）'}。`));
      }
    }

    list.append(h('article', { class: 'goal-item', 'data-goal': goalId, 'data-test-state': testState || '' },
      h('div', { class: 'goal-head' },
        h('h3', { class: 'goal-statement', 'data-ui-scan': 'skip' }, short(statement, 300) || goalId || '（未写表述）'),
        h('span', { class: 'badge badge-plain goal-state-badge', 'data-ui-scan': 'skip' }, testStateLabel(testState)),
        goalId ? h('span', { class: 'mono-id goal-id' }, goalId) : null,
      ),
      fields(rows),
      actionBox,
    ));
  }

  body.append(fine('目标动作（真实接口）：W4 接“解释（reading）/ 偏离（reason）”；W5 增“公开改派（改表述，reassignGoal）”。目标重选/主线选择、判准/承诺/期限/谱系改派未接（W6+）；未做引用的按钮不出现。目标动作不是通关操作，也不改变上方的真实账目口径。'));
  return panel;
}
