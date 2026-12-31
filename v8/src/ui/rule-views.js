// v8/src/ui/rule-views.js — W1 规则层（骨架）的只读账目 + 受控的“W1 工程验证”推进入口。
// 只读 state.rules / state.counters.rules / state.tickLog / policies / obligations / relations / outcomes；
// 推进只调用内核真实确定性 tick（advanceYear / advancePeriod），不伪造任何六环结果，不做落笔/静观/完整游戏操作。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, section, fine } from './components.js';
import { formatYear } from './format.js';
import { engineStatus, advanceGameSafe, serializeState } from './engine-adapter.js';
import { persistSession } from './session.js';

const STAGE_LABEL = { flow: '流量(F)', events: '事件', phi: '思潮(I)', execution: '执行(P)', period_settlement: '期结算', generation_check: '代检查' };
const RULE_COUNTER_LABELS = {
  targets: '执行目标', fulfilled: '履行', unfulfilled: '未履行', delayed: '延迟', distorted: '走样', expired: '到期',
  delinquent: '义务拖欠', defaulted: '义务违约', outcomes: '后果', relationSettlements: '关系结算段', settlementPeriods: '期结算',
  currentsBlocked: '思潮未生成', currentsSpawned: '思潮生成', currentsActivated: '思潮激活', goalsCreated: '目标建立', flowApplied: '流量应用', flowSkipped: '流量跳过',
  phiEvaluations: '思潮评估', goalChecks: '目标检验', goalResultChanges: '目标结果变化', proposals: '政策提案', adopted: '政策采纳',
  rejected: '政策未采纳', vetoed: '政策被否决', blocked: '被阻断',
};

function recordBrief(recs, format, max = 3) {
  const list = Array.isArray(recs) ? recs : [];
  if (!list.length) return '';
  const parts = list.slice(0, max).map((r) => format(r && typeof r === 'object' ? r : {})).filter(Boolean);
  return parts.length ? `：${parts.join('；')}${list.length > max ? '…' : ''}` : '';
}

function countOf(v) {
  if (!v) return 0;
  if (Array.isArray(v)) return v.length;
  if (typeof v === 'object') return Object.keys(v).length;
  return 0;
}

/** 从真实 state 提取 W1 规则快照；无 state 返回 null（不编造）。 */
export function ruleSnapshot(state) {
  if (!state || typeof state !== 'object') return null;
  const st = engineStatus();
  const rules = state.rules && typeof state.rules === 'object' ? state.rules : null;
  const counters = state.counters && typeof state.counters === 'object' ? state.counters : {};
  const rc = counters.rules && typeof counters.rules === 'object' ? counters.rules : null;
  const tickLog = Array.isArray(state.tickLog) ? state.tickLog : [];
  return {
    apiAvailable: st.rulesApi === true,
    engineRulesVersion: st.rulesVersion || null,
    enabled: !!(rules && rules.enabled === true),
    version: (rules && rules.version) || st.rulesVersion || null,
    installedAtYear: rules && rules.installedAtYear !== undefined ? rules.installedAtYear : null,
    counters: rc,
    tickCount: tickLog.length,
    yearTicks: tickLog.filter((t) => t && t.kind === 'year').length,
    periodTicks: tickLog.filter((t) => t && t.kind === 'period_settlement').length,
    executionLogs: tickLog.filter((t) => t && t.kind === 'execution'),
    settlementLogs: tickLog.filter((t) => t && t.kind === 'settlement'),
    recentTicks: tickLog.slice(-12),
    clauseCount: countOf(state.policies && state.policies.clauses),
    commissionCount: countOf(state.policies && state.policies.commissions),
    obligationCount: countOf(state.obligations),
    relationCount: countOf(state.relations),
    outcomeCount: countOf(state.outcomes),
    actorCount: countOf(state.actors),
    goalClusterCount: countOf(state.goalClusters),
    logCount: Array.isArray(state.log) ? state.log.length : 0,
    status: state.status ?? null,
    canAdvance: st.rulesApi === true && state.status !== 'terminal',
  };
}

/** 一条真实 tickLog 条目的中文一行摘要（不补造字段）。 */
export function tickLine(t) {
  if (!t || typeof t !== 'object') return '';
  if (t.kind === 'year') {
    const stages = Array.isArray(t.stages) ? t.stages : [];
    const ran = stages.filter((s) => s && s.ran).map((s) => STAGE_LABEL[s.stage] || s.stage);
    return `#${t.seq ?? '?'} 年度 tick · ${formatYear(t.year)} · 运行的阶段：${ran.length ? ran.join('、') : '无'}`;
  }
  if (t.kind === 'period_settlement') {
    const stages = Array.isArray(t.stages) ? t.stages : [];
    const ran = stages.some((s) => s && s.ran);
    const span = Number.isFinite(t.startYear) && Number.isFinite(t.endYear) ? ` · ${formatYear(t.startYear)}–${formatYear(t.endYear)}` : '';
    return `#${t.seq ?? '?'} 期结算 · ${formatYear(t.year)} · 拍${t.periodIndex !== undefined ? ` ${t.periodIndex}` : ''}${span} · 结算阶段：${ran ? '已运行' : '未运行'}`;
  }
  if (t.kind === 'generation_check') return `#${t.seq ?? '?'} 代检查 · ${formatYear(t.year)} · 第 ${t.generation ?? '?'} 代`;
  if (t.kind === 'execution') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 执行阶段记录 · ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.targetId ?? r.clauseId ?? r.obligationId ?? ''} ${r.status ?? ''}${r.reason ? `(${r.reason})` : ''}`.trim())}`;
  }
  if (t.kind === 'settlement') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 关系结算记录 · ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.relationId ?? ''} ${r.status ?? ''}`.trim())}`;
  }
  // W2 规则 v2 新增 kind（flow / phi / goal_check）：只显示记录计数与证据性摘要（不展示内部量）
  if (t.kind === 'flow') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 年度流量（F）· ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.ruleId ?? ''} ${r.status ?? ''}${r.region ? `@${r.region}` : ''}${r.register ? ` ${r.register} ${r.op ?? ''}${r.value ?? ''}${r.unit ?? ''}` : ''}${r.reason ? `(${r.reason})` : ''}`.trim())}`;
  }
  if (t.kind === 'phi') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 思潮评估（I）· ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.currentId ?? ''} ${r.status ?? ''}${r.reasons ? `(${[].concat(r.reasons).join('/')})` : ''}`.trim())}`;
  }
  if (t.kind === 'goal_check') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 目标检验（G）· ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.goalId ?? ''} ${r.result ?? ''}`.trim())}`;
  }
  // W5/W6：事件/节点 tickLog（events / event_resolved / node_step）；只显示真实字段与计数
  if (t.kind === 'events') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 事件/节点阶段记录 · ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.type ?? r.kind ?? ''}${r.windowId ? ` ${r.windowId}` : ''}${r.nodeId ? ` ${r.nodeId}` : ''}`.trim())}`;
  }
  if (t.kind === 'event_resolved') {
    return `#${t.seq ?? '?'} 事件处置 · ${formatYear(t.year)} · ${t.windowId ?? ''}${t.optionId ? ` · 选项 ${t.optionId}` : ''}${t.ignored ? ' · 默认演化（ignored）' : (t.status ? ` · ${t.status}` : '')}${Array.isArray(t.outcomes) && t.outcomes.length ? ` · 后果 ${t.outcomes.join(',')}` : ''}`;
  }
  if (t.kind === 'node_step') {
    return `#${t.seq ?? '?'} 节点步进 · ${formatYear(t.year)} · ${t.nodeId ?? ''} · 第 ${(t.stepIndex ?? 0) + 1} 步${t.stepIndexTotal !== undefined && t.stepIndexTotal !== null ? `/${t.stepIndexTotal}` : ''}${t.optionId ? ` · 选项 ${t.optionId}` : ''}${t.defaulted ? ' · 默认选项' : ''}${t.status ? ` · ${t.status}` : ''}`;
  }
  if (t.kind === 'ending') {
    const n = Array.isArray(t.records) ? t.records.length : 0;
    return `#${t.seq ?? '?'} 自动结局记录 · ${formatYear(t.year)} · ${n} 条${recordBrief(t.records, (r) => `${r.type ?? ''}${r.failureConditionId ? ` ${r.failureConditionId}` : ''}${r.title ? `「${r.title}」` : ''}`.trim())}`;
  }
  const recN = Array.isArray(t.records) ? t.records.length : null;
  return `#${t.seq ?? '?'} ${t.kind ?? '记录'} · ${formatYear(t.year)}${recN !== null ? ` · ${recN} 条` : ''}`;
}

function tickList(ticks, emptyText) {
  const list = Array.isArray(ticks) ? ticks : [];
  if (!list.length) return h('p', { class: 'muted-line' }, emptyText);
  return h('ul', { class: 'plain ticklog-list', 'data-ui-scan': 'skip' }, list.map((t) => h('li', null, tickLine(t))));
}

function ruleCountersLine(rc) {
  if (!rc) return '规则计数未初始化（尚未启用规则）';
  const entries = Object.entries(rc).filter(([, v]) => typeof v === 'number');
  const nonzero = entries.filter(([, v]) => v !== 0);
  if (!nonzero.length) return `全部为 0（${entries.length} 个计数键；尚无规则记录）`;
  return `${nonzero.map(([k, v]) => `${RULE_COUNTER_LABELS[k] || k} ${v}`).join('；')}${entries.length > nonzero.length ? `；其余 ${entries.length - nonzero.length} 项为 0` : ''}`;
}

/**
 * 只读规则账目（真实 state；无内容时显示 0 与说明）。用在 资料·安排与在办 与 局面 的 W1 面板。
 * @param {any} state
 */
export function renderRuleLedger(state) {
  const s = ruleSnapshot(state);
  if (!s) {
    return placeholderBlock({
      title: '没有内核 state，无法读取 W1 规则账目',
      tag: 'W1 规则未接',
      lines: ['内核未创建 state（或未就绪）；壳内只显示 canonical 席位信息与占位。'],
    });
  }
  const wrap = h('div', { class: 'rule-ledger' });
  wrap.append(h('dl', { class: 'kv compact' },
    h('div', { class: 'kv-row' }, h('dt', null, '规则层'), h('dd', null, s.enabled ? `已启用 · ${s.version || 'w1'}` : `未启用（W0 行为）${s.version ? ` · 可用版本 ${s.version}` : ''}`)),
    h('div', { class: 'kv-row' }, h('dt', null, '规则计数（state.counters.rules）'), h('dd', null, ruleCountersLine(s.counters))),
    h('div', { class: 'kv-row' }, h('dt', null, '政策 / 义务 / 关系 / 结果'), h('dd', null, `政策条款 ${s.clauseCount}（执行组织 ${s.commissionCount}）· 义务 ${s.obligationCount} · 关系 ${s.relationCount} · 结果 ${s.outcomeCount}`)),
    h('div', { class: 'kv-row' }, h('dt', null, 'tickLog'), h('dd', null, `${s.tickCount} 条（年度 ${s.yearTicks} · 期结算 ${s.periodTicks} · 执行记录 ${s.executionLogs.length} · 结算记录 ${s.settlementLogs.length}）`)),
  ));
  if (s.clauseCount + s.obligationCount + s.relationCount + s.outcomeCount === 0) {
    wrap.append(fine('本席目前没有 W2+ 席位/档案内容：政策条款、义务、关系、结果均为 0。推进时执行阶段与结算阶段会运行（stage ran=true），但不产生上述记录；界面不会为此展示任何“六环结果”。'));
  }
  // 说明：state.relations[id].lastSettlement 是内核内部模拟摘要（引擎约定：不作为玩家读数/进度条展示）；
  // 这里只列 H 后果的真实文本（若内容已产生）与 tickLog 的证据性摘要。
  const outcomes = state.outcomes && typeof state.outcomes === 'object' ? Object.values(state.outcomes).filter(Boolean) : [];
  if (outcomes.length) {
    wrap.append(h('ul', { class: 'plain spaced outcome-list', 'data-ui-scan': 'skip' }, outcomes.slice(-5).map((o) => h('li', null, `结果 ${o.id ?? ''}：${o.text_concise || o.text_explicit || o.kind || '（无文本）'}`))));
  }
  wrap.append(h('details', { class: 'ticklog' },
    h('summary', null, `最近 tickLog（真实记录，共 ${s.tickCount} 条）`),
    tickList(s.recentTicks, '尚无 tickLog：还没有推进过；tickLog 只在内核推进时写入。'),
  ));
  return wrap;
}

/**
 * 局面页的 W1 工程验证面板：规则状态 + 账目 + 受控推进（推进一年 / 推进一拍）。
 * @param {{seat:any, session:any, ui:any, rerender:()=>void}} args
 */
export function renderW1Panel({ seat, session, ui, rerender }) {
  const state = session && session.state ? session.state : null;
  const s = ruleSnapshot(state);
  const panel = h('section', { class: 'panel w1-panel', id: 'w1-rules' });

  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, 'W1 工程验证 · 规则与推进'),
      h('p', { class: 'panel-sub' }, '只展示内核真实 state 的规则账目与 tickLog；规则是 W1 最低可运行骨架（通用占位系数，不是完整六环、不是平衡结论）。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W1')),
  ));

  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  if (!s) {
    body.append(placeholderBlock({
      title: '内核未创建 state：W1 规则账目与推进不可用',
      tag: 'W1 规则未接',
      lines: ['这一席没有 state（内核未就绪或创局失败）；局面保持 W0 占位，不提供推进。'],
    }));
    return panel;
  }

  if (!state) {
    body.append(ruleLedgerPlaceholder());
    return panel;
  }

  body.append(renderRuleLedger(state));

  if (!s.apiAvailable) {
    body.append(h('div', { class: 'w1-api-missing' },
      pendingTag('W1 规则 API 未接'),
      h('span', { class: 'fine' }, '内核未同时导出 enableRules / advanceYear / advancePeriod；这里不提供推进入口，保持 W0 行为。'),
    ));
    return panel;
  }

  // ---- 受控推进（仅 W1 工程验证） ----
  const advanceBox = h('div', { class: 'advance-box' });
  const terminal = s.status === 'terminal';
  const noteText = (s.clauseCount + s.obligationCount + s.relationCount + s.outcomeCount === 0)
    ? '本席目前没有 W2 试点席位包内容（或包内无政策/义务/关系/结果对象）：推进只走时钟并写真实 tickLog（执行/结算阶段 ran=true，但 0 条政策/义务/关系记录）。点击后立即生效并存到本会话。'
    : '本席 state 已载入 W2 试点席位包对象：推进走内核规则（W2 规则 v2，含 F 流量 / I 思潮条件生成 / P 执行 / 期结算 / G 目标检验），把真实记录写入 tickLog 与 state；规则仍是工程骨架，不是完整六环/平衡结论。';

  const lastAdv = ui.lastAdvance && ui.lastAdvance.seatId === seat.id ? ui.lastAdvance : null;
  const resultEl = h('p', { class: 'advance-result', hidden: !lastAdv, role: 'status' });
  function paintResult() {
    const a = ui.lastAdvance && ui.lastAdvance.seatId === seat.id ? ui.lastAdvance : null;
    if (!a) { resultEl.hidden = true; resultEl.replaceChildren(); return; }
    resultEl.hidden = false;
    if (a.ok) {
      const noContentNow = s.clauseCount + s.obligationCount + s.relationCount + s.outcomeCount === 0;
      resultEl.textContent = `上次操作：推进${a.kind === 'year' ? '一年' : '一拍'} · 时钟 ${formatYear(a.beforeYear)} → ${formatYear(a.afterYear)} · 新增 tickLog ${a.newTicks} 条${a.rulesStarted ? ' · 本次起启用 W1 规则钩子（state.rules.enabled=true）' : ''}。${noContentNow ? '本席无内容包：无政策/义务/关系记录（骨架真实结果）。' : ''}`;
    } else {
      resultEl.classList.add('is-error');
      resultEl.textContent = `上次操作未成功：${a.code ? `${a.code} · ` : ''}${a.reason || '未知原因'}`;
    }
  }

  function handleAdvance(kind) {
    if (!state) return;
    if (state.status === 'terminal') return;
    let res;
    try {
      res = advanceGameSafe(state, kind);
    } catch (e) {
      res = { ok: false, code: e && e.code ? String(e.code) : null, reason: e && e.message ? e.message : String(e) };
    }
    if (res.ok) {
      session.state = res.state;
      try {
        const save = serializeState(res.state);
        if (save) session.save = save;
      } catch { /* 保存失败不影响内存 state */ }
      persistSession();
      ui.lastAdvance = {
        seatId: seat.id, kind, ok: true, beforeYear: res.beforeYear, afterYear: res.afterYear,
        newTicks: res.newTicks.length, rulesStarted: res.rulesStarted,
      };
    } else {
      ui.lastAdvance = { seatId: seat.id, kind, ok: false, code: res.code, reason: res.reason };
    }
    rerender();
  }

  const btnYear = h('button', { type: 'button', class: 'btn btn-ghost', disabled: terminal, onClick: () => handleAdvance('year') }, '推进一年（W1 工程验证）');
  const btnBeat = h('button', { type: 'button', class: 'btn btn-ghost', disabled: terminal, onClick: () => handleAdvance('beat') }, '推进一拍（W1 工程验证）');
  advanceBox.append(
    h('div', { class: 'advance-actions' }, btnYear, btnBeat,
      h('span', { class: 'tag tag-outline' }, 'W1 规则未完整 · 工程验证'),
    ),
    h('p', { class: 'fine' }, noteText),
    h('p', { class: 'fine' }, `“一拍”＝世界拍（按年代档拍长，B0 250 年至 B5 5 年；“本席落笔/结束本期”等玩法操作 W2+ 才接入）。当前：${formatYear(state.currentYear)}${s.enabled ? `；规则已启用 · ${s.version || ''}` : '；规则未启用（首次推进时启用）'}。`),
  );
  if (terminal) {
    const ty = state.terminalYear ?? (state.world && state.world.terminalYear) ?? (state.time && state.time.terminalYear) ?? null;
    const termExt = state.extension === '20c' || state.centuryExtension === true || ty === 2000;
    advanceBox.append(h('p', { class: 'terminal-advance-fact', role: 'status', 'data-terminal-year': String(ty ?? ''), 'data-terminal-kind': termExt ? 'ext20' : 'main' },
      `时间轴终点（${ty ?? '终年'}）· ${termExt ? (state.extension === '20c' ? '20 世纪扩展终年（EXT20）' : '扩展终年（EXT20）') : '主盘终年'}：state.status = terminal（${state.ended && state.ended.reason ? `ended.reason = ${state.ended.reason}` : 'terminal_year'}）；已到终年，不再推进——“推进一年 / 推进一拍”按钮禁用（不提供假推进；不造假 tickLog；不再写入 tick）。`));
  }
  advanceBox.append(resultEl);
  paintResult();
  body.append(advanceBox);
  return panel;
}

function ruleLedgerPlaceholder() {
  return placeholderBlock({ title: '规则账目待接入', tag: 'W1 规则未接', lines: ['没有 state。'] });
}
