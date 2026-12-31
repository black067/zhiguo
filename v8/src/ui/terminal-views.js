// v8/src/ui/terminal-views.js — W9 终局流程：时间轴终点（主盘 1900 / 20 世纪扩展 2000）事实 + evaluateHistory 六维史评。
// 只读：state.status/ended/ending/terminalYear + evaluateHistory 真实返回；不合成单一评分、不排座次、不设统一胜负；不提供假“推进/触发失败/胜利”按钮。
// 主盘终年 1900 与 20c/EXT20 扩展终年 2000 标签明确区分（主盘席默认 1900；20c 席与显式 centuryExtension 主盘席为 2000）。

import { h } from './dom.js';
import { linkBtn, fine } from './components.js';
import { formatYear } from './format.js';
import { historySnapshot, endingFacts } from './legacy-adapter.js';

/** @param {any} state */
export function terminalInfo(state) {
  const out = { hasState: false, isTerminal: false, terminalYear: null, year: null, isExt: false, is20c: false, kind: 'main', status: null, ended: null, ending: null };
  if (!state || typeof state !== 'object') return out;
  out.hasState = true;
  const world = state.world && typeof state.world === 'object' ? state.world : {};
  const time = state.time && typeof state.time === 'object' ? state.time : {};
  const pickNum = (...vals) => { for (const v of vals) { if (v !== undefined && v !== null && Number.isFinite(Number(v))) return Number(v); } return null; };
  out.terminalYear = pickNum(state.terminalYear, world.terminalYear, time.terminalYear, state.bands && state.bands.length ? state.bands[state.bands.length - 1].endYear : null);
  out.year = pickNum(state.currentYear, time.year);
  out.is20c = state.extension === '20c' || world.extension === '20c';
  out.isExt = out.is20c || state.centuryExtension === true || world.centuryExtension === true || out.terminalYear === 2000;
  out.kind = out.isExt ? 'ext20' : 'main';
  out.status = state.status || null;
  out.ended = state.ended && typeof state.ended === 'object' ? state.ended : null;
  out.ending = state.ending && state.ending.declared === true ? state.ending : null;
  out.isTerminal = out.status === 'terminal' || (out.terminalYear !== null && out.year !== null && out.year >= out.terminalYear);
  return out;
}

function countOf(v) {
  if (Array.isArray(v)) return v.length;
  if (v && typeof v === 'object') return Object.keys(v).length;
  return v === undefined || v === null ? 0 : 1;
}
function firstText(v) {
  const arr = Array.isArray(v) ? v : [];
  for (const x of arr) {
    if (typeof x === 'string' && x.trim()) return x.trim();
    if (x && typeof x === 'object') {
      const s = x.text || x.statement || x.name || x.label || x.local_name || x.title || x.clauseId || x.id || '';
      if (s && String(s).trim()) return String(s).trim();
    }
  }
  return '';
}
function namesOf(v, max = 4) {
  const arr = Array.isArray(v) ? v : [];
  const out = [];
  for (const x of arr) {
    let s = '';
    if (typeof x === 'string') s = x;
    else if (Array.isArray(x)) s = x.map((y) => (y && typeof y === 'object' ? (y.name || y.id || '') : String(y || ''))).filter(Boolean).join('/');
    else if (x && typeof x === 'object') s = x.name || x.id || x.local_name || x.text || '';
    if (s && String(s).trim()) out.push(String(s).trim());
    if (out.length >= max) break;
  }
  return out.join('；');
}

/** 六维摘要文本（只用真实返回的计数字段，不补造）。 */
function dimText(key, d) {
  if (!d || typeof d !== 'object') return '（该维未返回数据）';
  if (key === 'production') {
    const regs = Array.isArray(d.registers) ? d.registers : [];
    const regTxt = regs.slice(0, 4).map((r) => `${r && r.region ? r.region : '?'}:${r && r.register ? r.register : '?'} ${r && r.value !== undefined ? r.value : '?'}${r && r.unit ? ` ${r.unit}` : ''}`).join('；');
    return `领域量（registers）${regs.length} 条${regTxt ? `：${regTxt}` : ''}；生产事实（productionFacts）${countOf(d.productionFacts)} 条；关系 ${countOf(d.relations)} 条；可用=${d.available === true}。`;
  }
  if (key === 'policies') {
    const inF = Array.isArray(d.inForce) ? d.inForce : [];
    const first = inF[0] && (inF[0].clauseId || inF[0].policyRef) ? String(inF[0].clauseId || inF[0].policyRef) : '';
    return `在行条款 ${inF.length} 条${first ? `（如 ${first}）` : ''}；已采纳提案 ${countOf(d.adopted)} 条；已到期 ${countOf(d.expired)}；已撤销 ${countOf(d.revoked)}；新提案 ${countOf(d.proposals)}；执行记录键 ${countOf(d.execution)}；受益者 ${countOf(d.whoBenefits)}；承担者 ${countOf(d.whoPays)}；未入账 ${countOf(d.unaccounted)}；可用=${d.available === true}。`;
  }
  if (key === 'ideas') {
    return `传统（traditions）${countOf(d.traditions)} 条；思潮（currents）${countOf(d.currents)} 条；回应 ${countOf(d.responses)} 条；可用=${d.available === true}。`;
  }
  if (key === 'goals') {
    const t = firstText(d.claims);
    return `承诺 ${countOf(d.claims)} 条${t ? `（如 ${t.slice(0, 60)}）` : ''}；已达 ${countOf(d.fulfilled)}；部分达 ${countOf(d.partiallyFulfilled)}；已破约 ${countOf(d.broken)}；未检验 ${countOf(d.untested)}；已重释 ${countOf(d.reinterpreted)}；已改派 ${countOf(d.captured)}；记录破约 ${countOf(d.promisesBroken)}；未决判准 ${countOf(d.unresolvedCriteria)}；可用=${d.available === true}。`;
  }
  if (key === 'consequences') {
    const t = firstText(d.items);
    return `后果计数（count）${d.count !== undefined && d.count !== null ? d.count : countOf(d.items)} · 条目 ${countOf(d.items)} 条${t ? `（如 ${t.slice(0, 70)}）` : ''}；可用=${d.available === true}。`;
  }
  if (key === 'accountability') {
    const bear = d.whoBears && typeof d.whoBears === 'object' ? Object.keys(d.whoBears).slice(0, 3).join('；') : '';
    return `谁承受（whoBears）${countOf(d.whoBears)} 项${bear ? `（${bear.slice(0, 80)}）` : ''}；谁下令 ${countOf(d.whoOrders)}；谁执行 ${countOf(d.whoExecutes)}；谁受益 ${countOf(d.whoBenefits)}；谁承担 ${countOf(d.whoPays)}；未入账 ${countOf(d.unaccounted)}；沉默/未载（silences）${countOf(d.silences)}；可用=${d.available === true}。`;
  }
  return Object.entries(d).slice(0, 6).map(([k, v]) => `${k}=${countOf(v)}`).join(' · ');
}

const DIM_LABELS = [
  ['production', '① 生产（production）'],
  ['policies', '② 政策与制度（policies）'],
  ['ideas', '③ 思潮与观念（ideas）'],
  ['goals', '④ 目标与承诺（goals）'],
  ['consequences', '⑤ 后果与代价（consequences）'],
  ['accountability', '⑥ 问责与承受（accountability）'],
];

/** 非终年时的“终年标签”事实行（主盘 1900 与扩展 2000 明确区分；终年时由 renderTerminalPanel 呈现，不重复）。 */
export function renderTerminalLabel({ seat, state }) {
  const ti = terminalInfo(state);
  if (!ti.hasState || ti.isTerminal || ti.terminalYear === null) return null;
  const ty = ti.terminalYear;
  const kindTxt = ti.isExt
    ? `20 世纪扩展终年 ${ty}（EXT20${ti.is20c ? '；20c 独立清单' : '；主盘席 centuryExtension' }；主盘 1900 终年不动）`
    : `主盘终年 ${ty}（工业—帝国门槛；20 世纪扩展终年 2000 为独立清单）`;
  return h('p', { class: 'terminal-label-fact', 'data-terminal-year': String(ty), 'data-terminal-kind': ti.kind, 'data-seat': seat && seat.id ? String(seat.id) : '' },
    `终年标签：${kindTxt} · 当前年 ${formatYear(ti.year)}${ti.terminalYear !== null ? ` / 终年 ${ty}` : ''}（未到终年；到终年时显示时间轴终点事实与六维史评）。`);
}

/** 终局面板：时间轴终点事实 + evaluateHistory 六维事实（只读；无总分/无排座次/无假按钮）。 */
export function renderTerminalPanel({ seat, state }) {
  const ti = terminalInfo(state);
  if (!ti.hasState || !ti.isTerminal) return null;
  const ty = ti.terminalYear;
  const is20c = ti.is20c;
  const seatId = seat && seat.id ? String(seat.id) : (state.seatId || '');
  const title = ti.isExt ? `时间轴终点（${ty}）· ${is20c ? '20 世纪扩展终年（EXT20）' : '扩展终年（EXT20）'}` : `时间轴终点（${ty}）· 主盘终年`;
  const sub = ti.isExt
    ? '20 世纪扩展（EXT20 · 1914–2000）终年 2000；主盘 1900 终年不动；EXT20 是扩展年代档，不是 B6、等级或下一关。'
    : '主盘终年 1900（工业—帝国门槛）；20 世纪扩展终年 2000 为独立清单（EXT20），不是下一关/等级。';
  const sec = h('section', { class: 'panel terminal-panel', id: 'terminal-panel', role: 'status', 'data-terminal-year': String(ty), 'data-terminal-kind': ti.kind, 'data-terminal-seat': seatId, 'aria-label': '时间轴终点与史评' });
  sec.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, title),
      h('p', { class: 'panel-sub' }, sub),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, ti.isExt ? 'EXT20 · 终年' : '主盘 · 终年')),
  ));
  const body = h('div', { class: 'panel-body' });
  sec.append(body);
  const ended = ti.ended || null;
  const ending = ti.ending || null;
  body.append(h('p', { class: 'terminal-fact', role: 'note' },
    `当前年 ${formatYear(ti.year)} 已达时间轴终点 ${ty}（state.status=${ti.status || 'terminal'} · ended.reason=${ended && ended.reason ? ended.reason : '—'}${ended && ended.year !== undefined ? ` · ended.year=${ended.year}` : ''}）：推进不再前进——“推进一年 / 推进一拍”按钮禁用（不提供假推进）；终局后政策/目标面板只读，不再提供采纳/目标动作按钮；在行条款、已撤销/到期、事件/节点与失败条件只读事实仍按原样呈现。`));
  if (ending) {
    body.append(h('p', { class: 'terminal-ending terminal-ending-declared' },
      `引擎结局事实：${endingFacts(ending)} 本席已结束（state.ending.declared=true）：不再提供退席/声明结局按钮（引擎 already_ended）；继任候选见「史评·继任」面板（仅当 20c 继任边/canonical 边与目标内容可用且引擎判定可选时才出现“继任到此席”按钮）。`));
  } else {
    body.append(h('p', { class: 'terminal-ending terminal-ending-open' },
      'state.ending 尚未声明：仍可在「史评·继任」面板主动退席或按已有事实声明结局（retireSeat / declareEnding，需确认；可声明 kind=terminal 表明时间轴终点）；继任需先结束本席（否则只列事实与 seat_not_ended 原因）。引擎状态 terminal（terminal_year）本身不自动写 state.ending。'));
  }
  // ---- evaluateHistory 六维事实（真实返回；不合成单一评分） ----
  const hist = historySnapshot(state);
  const histBox = h('div', { class: 'terminal-history' });
  body.append(histBox);
  histBox.append(h('h3', { class: 'subhead' }, '史评 · 六维事实（evaluateHistory；只列事实，不合成单一评分、不排座次、不设统一胜负）'));
  if (!hist.ok || !hist.history) {
    histBox.append(h('p', { class: 'goal-empty goal-empty-fact' }, `evaluateHistory 当前不可用：${hist.reason || '未知原因'}${hist.error ? `（${String(hist.error).slice(0, 90)}）` : ''}。不显示替代的假史评或假评分。`));
  } else {
    const H = hist.history;
    const dims = H.dimensions && typeof H.dimensions === 'object' ? H.dimensions : {};
    histBox.append(h('p', { class: 'goal-scope terminal-history-scope' }, `evaluateHistory：${H.seatName || H.seatId || seatId}${H.seatId ? `（${H.seatId}）` : ''} · 当前年 ${H.year !== undefined ? formatYear(H.year) : '未写'} · 入局年 ${H.entryYear !== undefined ? formatYear(H.entryYear) : '未写'} · 已历 ${H.yearsSinceEntry ?? '?'} 年 · entryPeriod ${H.entryPeriod || '—'} · status ${H.status || '未写'}${H.ending && H.ending.declared === true ? ` · ending kind=${H.ending.kind || '?'}${H.ending.auto === true ? '（auto）' : ''}` : ' · ending 未声明'}。`));
    histBox.append(h('div', { class: 'terminal-history-dims', 'data-dims': '6' }, DIM_LABELS.map(([key, label]) => h('article', { class: 'terminal-dim', 'data-dim': key },
      h('h4', { class: 'terminal-dim-title' }, label),
      h('p', { class: 'terminal-dim-text', 'data-ui-scan': 'skip' }, dimText(key, dims[key])),
    ))));
    const unknownN = countOf(H.unknown);
    histBox.append(h('p', { class: 'fine terminal-history-note' }, `六维返回字段：${Object.keys(dims).join(' / ') || '（未返回）'} · unknown 条目 ${unknownN} 条 · 只读事实；不含单一评分、排序或统一胜负结论。`));
  }
  body.append(h('div', { class: 'terminal-links' },
    h('span', { class: 'terminal-links-label' }, '继续查看（只读/可操作面板按真实可用性）：'),
    linkBtn('看史评 · 退席 / 声明结局 / 继任', `#/seat/${encodeURIComponent(seatId)}/legacy`, { variant: 'btn-ghost' }),
    linkBtn('看事件 / 节点（史评面板内）', `#/seat/${encodeURIComponent(seatId)}/legacy`, { variant: 'btn-ghost' }),
    linkBtn('看六环全谱', `#/seat/${encodeURIComponent(seatId)}/rings`, { variant: 'btn-ghost' }),
    linkBtn('回到入口', '#/', { variant: 'btn-ghost' }),
  ));
  body.append(fine('时间轴终点是时间事实，不是“通关”或“胜利”：主盘席到 1900（B5 工业—帝国门槛）停止推进；20c 扩展席到 2000（EXT20）停止推进。史评为六维事实（生产/政策与制度/思潮与观念/目标与承诺/后果与代价/问责与承受），不合成单一结论；结局由退席/声明结局或引擎自动判定写入 state.ending；继任/换席只在引擎判定可选且目标内容可用时出现按钮（不造假）。'));
  return sec;
}
