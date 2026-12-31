// v8/src/ui/events-views.js — W6 事件窗口 / 重要节点 真实交互面板（位于史评·继任面板 #w4-legacy 内，#w5-events 容器）。
// 只调用内核真实 API：resolveEventWindow(state,{windowId, optionId}) / resolveEventWindow(state,{windowId, ignore:true, by})
// 与 advanceNodeStep(state,{nodeId, optionId})；结果/原因/后果/effects/outcomes/tickLog 全部来自引擎。
// 无事件/节点 → 事实句、无按钮；不造假事件/节点；不做完整事件链/节点自动推进（引擎需显式调用）。

import { h } from './dom.js';
import { badge, pendingTag, fine } from './components.js';
import { clampText, formatYear } from './format.js';
import { engineApi } from './engine-adapter.js';
import { serializeState } from './engine-adapter.js';
import { persistSession } from './session.js';
import {
  eventsApiInfo, resolveEventSafe, advanceNodeSafe, snapshotRegisters, diffRegisters,
  eventReasonText, nodeReasonText, eventResultText, nodeResultText, eventsCountersText,
} from './events-adapter.js';

function short(s, max = 200) {
  return clampText(String(s ?? '').replace(/\s+/g, ' ').trim(), max);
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

function defaultOutcomeText(d) {
  if (d === null || d === undefined || d === '') return '';
  if (typeof d === 'string') return d;
  if (typeof d === 'object') {
    const bits = [];
    const hh = d.H || d.h || d.hOutcome || null;
    if (hh && typeof hh === 'object') {
      if (hh.text_concise) bits.push(String(hh.text_concise));
      if (Array.isArray(hh.who_bears) && hh.who_bears.length) bits.push(`谁承受：${hh.who_bears.join('、')}`);
    } else if (d.text_concise) bits.push(String(d.text_concise));
    const eff = Array.isArray(d.effects) ? d.effects : (d.effects && typeof d.effects === 'object' ? [d.effects] : []);
    if (eff.length) bits.push(`effects：${eff.map((e) => `${e && e.hook ? e.hook : 'effect'}${e && e.id ? ` ${e.id}` : ''}${e && e.op ? ` ${e.op}` : ''}`).join('；')}`);
    if (bits.length) return bits.join('；');
    return JSON.stringify(d);
  }
  return String(d);
}

/** 从 state.eventDefs / nodeDefs 里读该选项的原始条件 / 执行者（内容原文；仅展示，不参与判定）。 */
function defOptionMeta(state, kind, defId, stepIndex, optionId) {
  let def = null;
  if (kind === 'event') def = state && state.eventDefs && defId ? state.eventDefs[defId] : null;
  else def = state && state.nodeDefs && defId ? state.nodeDefs[defId] : null;
  if (!def || typeof def !== 'object') return {};
  let options;
  if (kind === 'event') options = Array.isArray(def.options) ? def.options : [];
  else {
    const steps = Array.isArray(def.steps) ? def.steps : [];
    const st = steps[stepIndex];
    options = st && Array.isArray(st.options) ? st.options : [];
  }
  const o = options.find((x) => x && x.id === optionId) || null;
  if (!o) return {};
  return { conditions: o.conditions ?? o.requires ?? null, executor: o.executor ?? o.executor_ref ?? null };
}

function conditionsText(c) {
  if (c === null || c === undefined || c === '') return '';
  const list = Array.isArray(c) ? c : [c];
  return list.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join('；');
}

const WINDOW_STATUS = { pending: '待决（pending）', resolved: '已处置（resolved）', auto: '按默认演化（auto）', ignored: '已忽略（ignored）' };
const NODE_STATUS = { pending: '待触发（pending）', active: '进行中（active）', resolved: '已走完（resolved）', expired: '已过期/默认演化（expired）' };

/**
 * 事件窗口 / 重要节点面板（W6 真实交互）。
 * @param {any} state
 * @param {{seat?:any, session?:any, ui?:any, rerender?:()=>void}} [ctx]
 */
export function renderEventsPanel(state, ctx = {}) {
  const { seat = null, session = null, ui = null, rerender = () => {} } = ctx || {};
  const wrap = h('div', { class: 'events-block', id: 'w5-events' });
  wrap.append(h('h3', { class: 'subhead' }, '事件窗口 · 重要节点（W5/W6 内核接口 · 真实处置）'));
  if (!state) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, '没有 state：无法读取事件窗口/节点。'));
    return wrap;
  }
  const api = eventsApiInfo();
  const hasWin = api.listEventWindows;
  const hasNode = api.listNodes;
  if (!hasWin && !hasNode) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, '内核尚未导出 listEventWindows / listNodes（事件/节点接口未就绪）：本席不显示任何事件或节点，也不放假事件。'));
    return wrap;
  }
  let winRes = null; let nodeRes = null; let err = null;
  try { if (hasWin) winRes = engineApi().listEventWindows(state, { status: 'all' }); } catch (e) { err = String(e && e.message ? e.message : e); }
  try { if (hasNode) nodeRes = engineApi().listNodes(state, { status: 'all' }); } catch (e2) { err = String(e2 && e2.message ? e2.message : e2); }
  const windows = winRes && Array.isArray(winRes.windows) ? winRes.windows : [];
  const nodes = nodeRes && Array.isArray(nodeRes.nodes) ? nodeRes.nodes : [];
  const winOk = !!(winRes && winRes.ok === true);
  const nodeOk = !!(nodeRes && nodeRes.ok === true);
  const pendingWins = windows.filter((w) => w && w.status === 'pending');
  const doneWins = windows.filter((w) => w && w.status !== 'pending');
  const openNodes = nodes.filter((n) => n && (n.status === 'pending' || n.status === 'active'));
  const doneNodes = nodes.filter((n) => n && (n.status === 'resolved' || n.status === 'expired'));
  const canResolve = api.resolveEventWindow;
  const canStep = api.advanceNodeStep;
  const seatKey = seat && seat.id ? String(seat.id) : String(state.seatId || '');
  const ended = !!(state.ending && state.ending.declared === true);

  // ---- 接口事实行 ----
  const facts = [];
  facts.push(`内核接口：listEventWindows ${hasWin ? (winOk ? `可用（窗口 ${windows.length} 个：待决 ${pendingWins.length} · 已结束 ${doneWins.length}）` : '返回不可用') : '未导出'} · resolveEventWindow ${canResolve ? '已导出' : '未导出'} · listNodes ${hasNode ? (nodeOk ? `可用（节点 ${nodes.length} 个：待触发/进行中 ${openNodes.length} · 已结束 ${doneNodes.length}）` : '返回不可用') : '未导出'} · advanceNodeStep ${canStep ? '已导出' : '未导出'}。`);
  let countersTxt = '';
  try { countersTxt = eventsCountersText(state); } catch { countersTxt = ''; }
  if (countersTxt) facts.push(`事件/节点计数（state.counters.events）：${countersTxt}。`);
  wrap.append(h('p', { class: 'goal-scope' }, facts.join(' ')));
  wrap.append(fine('事件/节点动作为真实内核 API：选项按钮 → resolveEventWindow(state,{windowId, optionId})；忽略按钮 → resolveEventWindow(state,{windowId, ignore:true, by:"player"})（默认演化）；节点每步 → advanceNodeStep(state,{nodeId, optionId})。点击即写入 state（含 outcomes/effects/lastResolvedYear/tickLog）并存入本会话存档；结果与失败原因全部来自引擎返回，失败不改 state。没有可用选项的按钮；不造假事件/节点。'));
  if (ended) wrap.append(h('p', { class: 'goal-empty' }, '席位已结束（state.ending.declared）：不再处置新的事件/节点（既有窗口/节点仍如实显示；到期按引擎规则自动演化）。'));

  // ---- 上次操作结果（真实） ----
  function resultTextFor(last) {
    if (!last) return '';
    const meta = { name: last.name || '', optionLabel: last.optionLabel || '', outcomesDetail: last.outcomeDetail || [], regChanges: last.regChanges || [], tickKinds: last.tickKinds || [], aftermathDetail: last.aftermathDetail || '', aftermathRegChanges: last.aftermathRegChanges || [] };
    return last.kind === 'node' ? nodeResultText(last, meta) : eventResultText(last, meta);
  }
  const last = ui && ui.lastEventAction && ui.lastEventAction.seatId === seatKey ? ui.lastEventAction : null;
  if (last) {
    wrap.append(h('p', { class: `events-result ${last.ok ? 'is-ok' : 'is-error'}`, role: 'status', 'data-ui-scan': 'skip' }, `上次操作：${resultTextFor(last)}`));
  }

  if (err) wrap.append(h('p', { class: 'fine' }, `事件/节点接口调用异常：${short(err, 120)}（不显示替代的假事件）。`));

  // ---- 写回 + 结果收集 ----
  function finish(lastFields) {
    try { const save = serializeState(state); if (save) session.save = save; } catch { /* ignore */ }
    persistSession();
    if (ui) ui.lastEventAction = { seatId: seatKey, ...lastFields };
    rerender();
  }
  function outcomesDetailFor(ids) {
    return (ids || []).map((id) => ({ id, text: state.outcomes && state.outcomes[id] ? String(state.outcomes[id].text_concise || state.outcomes[id].text_explicit || '') : '' }));
  }

  function handleResolve(windowId, optionId, name, optionLabel, ignore) {
    if (!state || !session) return;
    const beforeRegs = snapshotRegisters(state);
    const tickLen = Array.isArray(state.tickLog) ? state.tickLog.length : 0;
    let res;
    try { res = resolveEventSafe(state, ignore ? { windowId, ignore: true, by: 'player' } : { windowId, optionId, by: 'player' }); } catch (e) { res = { ok: false, status: 'error', windowId, reasons: ['engine_error'], message: String(e && e.message ? e.message : e) }; }
    const afterRegs = snapshotRegisters(state);
    const tickKinds = (Array.isArray(state.tickLog) ? state.tickLog : []).slice(tickLen).map((t) => t && t.kind).filter(Boolean);
    finish({
      kind: 'event', action: ignore ? 'ignore' : 'option', ok: res.ok === true, status: res.status || (res.ok ? 'resolved' : 'not_available'),
      windowId, name: name || '', optionId: res.optionId || optionId || null, optionLabel: optionLabel || '',
      ignored: res.ignored === true, resolvedYear: res.resolvedYear ?? null,
      outcomes: res.outcomes || [], effects: res.effects || [], deferred: res.deferred || [], errors: res.errors || [], reasons: res.reasons || [], code: res.code || null, message: res.message || null,
      regChanges: diffRegisters(beforeRegs, afterRegs), tickKinds, outcomeDetail: outcomesDetailFor(res.outcomes),
    });
  }

  function handleNodeStep(nodeId, optionId, name, optionLabel) {
    if (!state || !session) return;
    const beforeRegs = snapshotRegisters(state);
    const tickLen = Array.isArray(state.tickLog) ? state.tickLog.length : 0;
    let res;
    try { res = advanceNodeSafe(state, { nodeId, optionId, by: 'player' }); } catch (e) { res = { ok: false, status: 'error', nodeId, reasons: ['engine_error'], message: String(e && e.message ? e.message : e) }; }
    const afterRegs = snapshotRegisters(state);
    const tickKinds = (Array.isArray(state.tickLog) ? state.tickLog : []).slice(tickLen).map((t) => t && t.kind).filter(Boolean);
    const aft = res.aftermath || null;
    const aftIds = aft && Array.isArray(aft.outcomes) ? aft.outcomes : [];
    const outcomeIds = [...(res.outcomes || []), ...aftIds];
    // 领域量前后对照：aftermath 与 step 的 effects 都在同一段里；若 aftermath 存在，用其 outcomes 文本与合并后的 regChanges。
    finish({
      kind: 'node', action: 'step', ok: res.ok === true, status: res.status || (res.ok ? 'step' : 'not_available'),
      nodeId, name: name || '', optionId: res.optionId || optionId || null, optionLabel: optionLabel || '', defaulted: res.defaulted === true,
      stepIndex: res.stepIndex ?? null, stepIndexTotal: res.stepIndexTotal ?? null,
      outcomes: outcomeIds, effects: [...(res.effects || []), ...(aft && Array.isArray(aft.effects) ? aft.effects : [])], deferred: res.deferred || [], errors: res.errors || [], reasons: res.reasons || [], code: res.code || null, message: res.message || null,
      aftermath: aft, aftermathDetail: outcomesDetailFor(aftIds).filter((o) => o.text).map((o) => `${o.id}：${o.text}`).join('；'),
      regChanges: diffRegisters(beforeRegs, afterRegs), tickKinds, outcomeDetail: outcomesDetailFor(outcomeIds), hasAftermath: !!aft,
    });
  }

  // ======================= 事件窗口 =======================
  wrap.append(h('h4', { class: 'events-subhead' }, '事件窗口（待决 → 处置 / 忽略）'));
  if (!hasWin || !winOk) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, `事件窗口不可用：${hasWin ? 'listEventWindows 未返回 ok' : '内核未导出 listEventWindows'}；不显示假事件。`));
  } else if (!pendingWins.length) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, doneWins.length
      ? `当前没有待决事件窗口（已处置/已忽略/已到期 ${doneWins.length} 个，见下）。`
      : '暂无事件窗口：当前 state 没有事件窗口（席位包未带 events，或尚未达到触发条件；引擎不造假事件）。'));
  } else {
    const list = h('div', { class: 'event-list' });
    wrap.append(list);
    for (const w of pendingWins) {
      const opts = Array.isArray(w.options) ? w.options : [];
      const winName = w.name || w.eventId || w.windowId || '事件';
      const ignorable = w.ignorable !== false;
      const defId = w.eventDefId || w.eventId || '';
      const optRows = [];
      for (const o of opts) {
        const meta = defOptionMeta(state, 'event', defId, null, o.id);
        const cond = conditionsText(meta.conditions);
        const exec = meta.executor ? (typeof meta.executor === 'string' ? meta.executor : JSON.stringify(meta.executor)) : '';
        const optEl = h('div', { class: 'event-option', 'data-option': o.id || '', 'data-available': o.available ? '1' : '0' },
          h('div', { class: 'event-option-head' },
            h('strong', { class: 'event-option-label', 'data-ui-scan': 'skip' }, o.label || o.id || '选项'),
            o.available ? badge('可用', 'badge-evidence') : pendingTag('不可选（原因见下）'),
          ),
          o.text ? h('p', { class: 'event-option-text', 'data-ui-scan': 'skip' }, short(o.text, 200)) : null,
          (cond || exec) ? h('p', { class: 'event-option-meta', 'data-ui-scan': 'skip' }, `${cond ? `条件：${short(cond, 120)}` : ''}${cond && exec ? ' · ' : ''}${exec ? `执行者：${short(exec, 60)}` : ''}`) : null,
          o.available ? null : h('p', { class: 'event-option-unavailable' }, `不可选：${(o.reasons || []).map(eventReasonText).join('；') || '引擎未给出原因'}`),
        );
        if (o.available) {
          if (canResolve) {
            optEl.append(h('div', { class: 'event-option-action' },
              h('button', {
                type: 'button', class: 'btn btn-primary btn-sm event-resolve-btn', 'data-window': w.windowId, 'data-option': o.id || '', 'data-window-id': w.windowId,
                disabled: ended || false,
                onClick: () => handleResolve(w.windowId, o.id, winName, o.label || o.id || '', false),
              }, '处置此议'),
            ));
          } else {
            optEl.append(h('p', { class: 'event-option-unavailable' }, '内核未导出 resolveEventWindow：只读展示，不提供处置按钮（不造假）。'));
          }
        }
        optRows.push(optEl);
      }
      const ignoreBox = h('div', { class: 'event-ignore-wrap' });
      if (!ignorable) {
        ignoreBox.append(h('p', { class: 'event-ignore-unavailable' }, '不可忽略（ignorable=false）：引擎拒绝显式忽略（not_ignorable）；可选择上方可用选项处置，或到期时按默认演化自动结算。'));
      } else if (canResolve) {
        ignoreBox.append(h('button', {
          type: 'button', class: 'btn btn-ghost btn-sm event-ignore-btn', 'data-window': w.windowId,
          disabled: ended || false,
          onClick: () => handleResolve(w.windowId, null, winName, '', true),
        }, '忽略（默认演化）'));
      } else {
        ignoreBox.append(h('p', { class: 'event-ignore-unavailable' }, '内核未导出 resolveEventWindow：只读展示，不提供忽略按钮。'));
      }
      const pre = Array.isArray(w.precursor) && w.precursor.length ? w.precursor.map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；') : '';
      const thr = Array.isArray(w.thresholdEvidence) && w.thresholdEvidence.length
        ? w.thresholdEvidence.map((t) => `${t.region || '?'}:${t.register || '?'} ${t.current ?? '?'}${t.unit ? ` ${t.unit}` : ''} ${t.op || ''} ${t.value ?? '?'}（持续 ${t.sustainedYears ?? t.satisfiedYears ?? 0}/${t.requiredYears ?? t.years ?? '?'} 年${t.met ? '，已达' : '，未达'}${t.sinceYear !== null && t.sinceYear !== undefined ? `，自 ${t.sinceYear}` : ''}）`).join('；')
        : '';
      list.append(h('article', { class: 'event-item', 'data-window': w.windowId || '', 'data-status': 'pending' },
        h('div', { class: 'event-head' },
          h('h4', { class: 'event-name', 'data-ui-scan': 'skip' }, winName),
          badge(WINDOW_STATUS[w.status] || String(w.status || '待决'), 'badge-plain'),
          ignorable ? badge('可忽略（默认演化）', 'badge-plain') : pendingTag('不可忽略（ignorable=false）'),
          w.severity ? badge(`严重度 ${w.severity}`, 'badge-plain') : null,
        ),
        fields([
          ['摘要', w.summary ? short(w.summary, 260) : ''],
          ['窗口 / 事件', `${w.windowId || '?'}${w.eventId ? ` · ${w.eventId}` : ''}`],
          ['触发年 / 到期年 / 剩余年', `${w.triggeredYear !== null && w.triggeredYear !== undefined ? formatYear(w.triggeredYear) : '未写'} → ${w.dueYear !== null && w.dueYear !== undefined ? formatYear(w.dueYear) : '未写'}${w.yearsLeft !== null && w.yearsLeft !== undefined ? `（余 ${w.yearsLeft} 年）` : ''}`],
          ['严重度 / 可忽略', `${w.severity ?? '未写'} · ${ignorable ? '可忽略（可显式忽略→默认演化）' : '不可忽略（ignorable=false）'}`],
          ['前兆（precursor）', pre],
          ['默认演化摘要（defaultOutcome）', w.defaultOutcome ? short(defaultOutcomeText(w.defaultOutcome), 220) : '内容未给 defaultOutcome'],
          ['阈值依据（thresholdEvidence）', thr],
          ['证据（evidence_refs）', Array.isArray(w.evidence_refs) && w.evidence_refs.length ? w.evidence_refs.slice(0, 5).map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；') : ''],
          ['可用选项数', `${opts.filter((o) => o.available).length} / ${opts.length}（不可选项附真实原因，无按钮）`],
        ]),
        h('div', { class: 'event-options' }, optRows.length ? optRows : h('p', { class: 'goal-empty goal-empty-fact' }, '该窗口没有选项（内容定义 options 为空）：只能按默认演化（到期/忽略）处理。')),
        ignoreBox,
        h('p', { class: 'fine' }, '“处置此议”调用 resolveEventWindow(state,{windowId, optionId})：应用该选项 effects+H、窗口 → resolved、写 resolvedYear/result/tickLog；不自动保证成功。'),
      ));
    }
  }
  if (doneWins.length) {
    wrap.append(h('details', { class: 'events-done' },
      h('summary', null, `已处置 / 已忽略 / 已到期事件窗口（事实，共 ${doneWins.length} 个）`),
      h('ul', { class: 'plain spaced', 'data-ui-scan': 'skip' }, doneWins.slice(-8).map((w) => {
        const res = w.result && typeof w.result === 'object' ? w.result : {};
        const outs = Array.isArray(res.outcomes) && res.outcomes.length ? res.outcomes.join('、') : '';
        return h('li', null, `${w.name || w.windowId}（${w.windowId}）· status=${w.status}${w.ignored ? ' · ignored=true' : ''}${w.optionId ? ` · 选项 ${w.optionId}` : ''}${w.resolvedYear !== null && w.resolvedYear !== undefined ? ` · resolvedYear ${w.resolvedYear}` : ''}${outs ? ` · outcomes ${outs}` : ''}${w.eventId ? ` · ${w.eventId}` : ''}`);
      })),
    ));
  }

  // ======================= 重要节点 =======================
  wrap.append(h('h4', { class: 'events-subhead' }, '重要节点（待触发 / 进行中 → 逐步推进）'));
  if (!hasNode || !nodeOk) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, `重要节点不可用：${hasNode ? 'listNodes 未返回 ok' : '内核未导出 listNodes'}；不显示假节点。`));
  } else if (!openNodes.length) {
    wrap.append(h('p', { class: 'goal-empty goal-empty-fact' }, doneNodes.length
      ? `当前没有待触发/进行中的重要节点（已结束 ${doneNodes.length} 个，见下）。`
      : '暂无重要节点：当前 state 没有重要节点（席位包未带 nodes，或尚未触发；引擎不造假节点）。'));
  } else {
    const list = h('div', { class: 'event-list' });
    wrap.append(list);
    for (const n of openNodes) {
      const cur = n.currentStep && typeof n.currentStep === 'object' ? n.currentStep : null;
      const nOpts = cur && Array.isArray(cur.options) ? cur.options : [];
      const nodeName = n.name || n.nodeDefId || n.nodeId || '节点';
      const stepNo = Number.isFinite(n.stepIndex) ? n.stepIndex + 1 : 1;
      const total = Number.isFinite(n.stepCount) ? n.stepCount : '?';
      const defId = n.nodeDefId || '';
      const stepIndex = Number.isFinite(n.stepIndex) ? n.stepIndex : 0;
      const optRows = [];
      for (const o of nOpts) {
        const meta = defOptionMeta(state, 'node', defId, stepIndex, o.id);
        const cond = conditionsText(meta.conditions);
        const exec = meta.executor ? (typeof meta.executor === 'string' ? meta.executor : JSON.stringify(meta.executor)) : '';
        const optEl = h('div', { class: 'event-option node-option', 'data-option': o.id || '', 'data-available': o.available ? '1' : '0' },
          h('div', { class: 'event-option-head' },
            h('strong', { class: 'event-option-label', 'data-ui-scan': 'skip' }, o.label || o.id || '选项'),
            o.available ? badge('可用', 'badge-evidence') : pendingTag('不可选（原因见下）'),
          ),
          o.text ? h('p', { class: 'event-option-text', 'data-ui-scan': 'skip' }, short(o.text, 200)) : null,
          (cond || exec) ? h('p', { class: 'event-option-meta', 'data-ui-scan': 'skip' }, `${cond ? `条件：${short(cond, 120)}` : ''}${cond && exec ? ' · ' : ''}${exec ? `执行者：${short(exec, 60)}` : ''}`) : null,
          o.available ? null : h('p', { class: 'event-option-unavailable' }, `不可选：${(o.reasons || []).map(nodeReasonText).join('；') || '引擎未给出原因'}`),
        );
        if (o.available) {
          if (canStep) {
            optEl.append(h('div', { class: 'event-option-action' },
              h('button', {
                type: 'button', class: 'btn btn-primary btn-sm node-step-btn', 'data-node': n.nodeId, 'data-option': o.id || '',
                disabled: ended || false,
                onClick: () => handleNodeStep(n.nodeId, o.id, nodeName, o.label || o.id || ''),
              }, '推进此步'),
            ));
          } else {
            optEl.append(h('p', { class: 'event-option-unavailable' }, '内核未导出 advanceNodeStep：只读展示，不提供步进按钮（不造假）。'));
          }
        }
        optRows.push(optEl);
      }
      const pre = Array.isArray(n.precursor) && n.precursor.length ? n.precursor.map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；') : '';
      const thr = Array.isArray(n.thresholdEvidence) && n.thresholdEvidence.length
        ? n.thresholdEvidence.map((t) => `${t.region || '?'}:${t.register || '?'} ${t.current ?? '?'}${t.unit ? ` ${t.unit}` : ''} ${t.op || ''} ${t.value ?? '?'}（持续 ${t.sustainedYears ?? t.satisfiedYears ?? 0}/${t.requiredYears ?? t.years ?? '?'} 年${t.met ? '，已达' : '，未达'}${t.sinceYear !== null && t.sinceYear !== undefined ? `，自 ${t.sinceYear}` : ''}）`).join('；')
        : '';
      list.append(h('article', { class: 'event-item node-item', 'data-node': n.nodeId || '', 'data-status': n.status || '' },
        h('div', { class: 'event-head' },
          h('h4', { class: 'event-name', 'data-ui-scan': 'skip' }, nodeName),
          badge(NODE_STATUS[n.status] || String(n.status || '未写状态'), 'badge-plain'),
          n.severity ? badge(`严重度 ${n.severity}`, 'badge-plain') : null,
        ),
        fields([
          ['摘要', n.summary ? short(n.summary, 240) : ''],
          ['节点', `${n.nodeId || '?'}${n.nodeDefId ? ` · ${n.nodeDefId}` : ''}`],
          ['触发年 / 到期年 / 剩余年', `${n.triggeredYear !== null && n.triggeredYear !== undefined ? formatYear(n.triggeredYear) : '未写'} → ${n.dueYear !== null && n.dueYear !== undefined ? formatYear(n.dueYear) : '未写'}${n.yearsLeft !== null && n.yearsLeft !== undefined ? `（余 ${n.yearsLeft} 年）` : ''}`],
          ['前兆（precursor）', pre],
          ['阈值依据（thresholdEvidence）', thr],
          ['步骤进度', `已走 ${Number.isFinite(n.stepIndex) ? n.stepIndex : 0} 步 / 共 ${total} 步（当前第 ${stepNo} 步）${n.historyLength !== undefined ? ` · history ${n.historyLength} 条` : ''}`],
          ['当前步骤提示（prompt）', cur && cur.prompt ? short(cur.prompt, 220) : '（引擎未给出 currentStep：无步骤可推进，或节点已到期限）'],
          ['本步可用选项数', `${nOpts.filter((o) => o.available).length} / ${nOpts.length}（不可选项附真实原因，无按钮）`],
          ['证据（evidence_refs）', Array.isArray(n.evidence_refs) && n.evidence_refs.length ? n.evidence_refs.slice(0, 5).map((x) => short(typeof x === 'string' ? x : JSON.stringify(x), 90)).join('；') : ''],
        ]),
        h('div', { class: 'event-options' },
          cur ? (optRows.length ? optRows : h('p', { class: 'goal-empty goal-empty-fact' }, '本步没有选项：引擎在推进/到期时会按默认演化处理（无可用选项 → expired）。'))
            : h('p', { class: 'goal-empty goal-empty-fact' }, '当前没有可推进的步（引擎未给 currentStep）：不摆按钮。')),
        h('p', { class: 'fine' }, '“推进此步”调用 advanceNodeStep(state,{nodeId, optionId})：推进 1 步（首次调用把 pending → active），写 history/tickLog；走完所有步 → resolved 并应用 aftermath，无可用选项/到期 → expired 与应用 defaultOutcome。'),
      ));
    }
  }
  if (doneNodes.length) {
    wrap.append(h('details', { class: 'nodes-done' },
      h('summary', null, `已走完 / 已过期重要节点（事实，共 ${doneNodes.length} 个）`),
      h('ul', { class: 'plain spaced', 'data-ui-scan': 'skip' }, doneNodes.slice(-8).map((n) => h('li', null, `${n.name || n.nodeId}（${n.nodeId}）· status=${n.status}${n.resolvedYear !== null && n.resolvedYear !== undefined ? ` · resolvedYear ${n.resolvedYear}` : ''} · 已走 ${n.stepIndex ?? '?'} / 共 ${n.stepCount ?? '?'} 步${n.historyLength !== undefined ? ` · history ${n.historyLength} 条` : ''}`))),
    ));
  }

  wrap.append(fine('事件/重要节点只是引擎 v1：当前真实事件见 angkor / yuan，真实节点视 W6 落盘（无则事实句）；未做完整事件链/节点自动推进/AI 事件/跨政体事件（W7+）。动作结果持久化在 state（刷新/读档后 listEventWindows / listNodes 反映已处置/已走步）。'));
  return wrap;
}
