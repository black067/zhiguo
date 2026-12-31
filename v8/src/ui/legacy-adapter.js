// v8/src/ui/legacy-adapter.js — W4 史评 / 退席 / 继任 适配层。
// 只调用内核真实 API：evaluateHistory / retireSeat / declareEnding / listSuccessorOptions / succeedTo（changeSeat 别名）。
// 无 API、不可用或抛错时如实给出原因；不编造史评、候选、继任内容或“胜利/失败”判定。

import { engineApi } from './engine-adapter.js';
import { model } from './data-adapter.js';
import { buildSeatContentBundle, getSeatPack, packEntryYears } from './seat-adapter.js';
import { isExt20SeatId, getExt20Pack, ext20SeatMeta, ensureExt20Registered } from './ext20-adapter.js';

export function legacyApiInfo() {
  const api = engineApi();
  return {
    evaluateHistory: typeof api.evaluateHistory === 'function',
    retireSeat: typeof api.retireSeat === 'function',
    declareEnding: typeof api.declareEnding === 'function',
    listSuccessorOptions: typeof api.listSuccessorOptions === 'function',
    succeedTo: typeof api.succeedTo === 'function' || typeof api.changeSeat === 'function',
    planSuccession: typeof api.planSuccession === 'function',
  };
}

function errText(e) {
  return String(e && e.message ? e.message : e);
}

/** evaluateHistory(state) 安全调用 → { ok, source, history, error, reason, api }。 */
export function historySnapshot(state) {
  const api = legacyApiInfo();
  const out = { ok: false, source: 'none', history: null, error: null, reason: null, api };
  if (!state || typeof state !== 'object') { out.reason = 'no_state'; return out; }
  const eng = engineApi();
  if (typeof eng.evaluateHistory !== 'function') { out.source = 'missing'; out.reason = 'history_api_unavailable'; return out; }
  out.source = 'engine';
  try {
    const r = eng.evaluateHistory(state);
    if (r && typeof r === 'object') {
      out.ok = r.ok === true;
      out.history = r;
      if (!out.ok) out.reason = r.reason || 'history_not_ok';
    } else { out.reason = 'invalid_engine_return'; out.source = 'error'; }
  } catch (e) { out.error = errText(e); out.reason = 'engine_error'; out.source = 'error'; }
  return out;
}

function normalizeEndingResult(r, base) {
  const o = r && typeof r === 'object' ? r : {};
  return {
    ...base,
    ok: o.ok === true,
    status: o.status || (o.ok === true ? (base.action === 'retire' ? 'retired' : 'declared') : 'not_available'),
    ending: o.ending || null,
    history: o.history || null,
    reason: o.reason || null,
    code: o.code || null,
    message: o.message || null,
    reasons: Array.isArray(o.reasons) ? o.reasons.slice() : [],
  };
}

/** retireSeat(state, opts) 真实调用（缺失时退回 declareEnding({kind:'retire'})）。 */
export function retireSeatSafe(state, opts = {}) {
  const base = { action: 'retire', source: 'engine', ok: false, status: 'not_available', ending: null, history: null, reason: null, code: null, message: null, reasons: [], error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  try {
    if (typeof api.retireSeat === 'function') return normalizeEndingResult(api.retireSeat(state, opts || {}), base);
    if (typeof api.declareEnding === 'function') return normalizeEndingResult(api.declareEnding(state, { kind: 'retire', ...(opts || {}) }), base);
    return { ...base, source: 'missing', reason: 'retire_api_unavailable' };
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', error: errText(e), message: errText(e), code: e && e.code ? String(e.code) : null };
  }
}

/** declareEnding(state, {kind, reason, title?, summary?}) 真实调用。 */
export function declareEndingSafe(state, params = {}) {
  const base = { action: 'declareEnding', source: 'engine', ok: false, status: 'not_available', ending: null, history: null, reason: null, code: null, message: null, reasons: [], error: null, kind: params && params.kind ? String(params.kind) : null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  if (typeof api.declareEnding !== 'function') return { ...base, source: 'missing', reason: 'declare_ending_api_unavailable' };
  try {
    const p = { ...params };
    if (p.reason === undefined || p.reason === null) p.reason = '';
    return normalizeEndingResult(api.declareEnding(state, p), base);
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', error: errText(e), message: errText(e), code: e && e.code ? String(e.code) : null };
  }
}

/** listSuccessorOptions(state) 安全调用 → { ok, source, status, reason, options, note, ended, error, api }。 */
export function listSuccessorsSafe(state) {
  const api = legacyApiInfo();
  const out = { ok: false, source: 'none', status: 'not_available', reason: null, options: [], note: null, ended: false, error: null, api };
  if (!state || typeof state !== 'object') { out.reason = 'no_state'; return out; }
  out.ended = !!(state.ending && state.ending.declared === true);
  const eng = engineApi();
  if (typeof eng.listSuccessorOptions !== 'function') { out.source = 'missing'; out.reason = 'succession_api_unavailable'; return out; }
  // W8：20c 席的继任候选来自 20c 扩展清单（独立于 canonical 480 边）；浏览器单文件先注册内嵌清单（纯数据，不动态 import）。
  const is20c = state.extension === '20c' || isExt20SeatId(state.seatId);
  if (is20c) { const reg = ensureExt20Registered(); if (!reg.ok) { out.reason = 'extension_not_loaded'; out.source = 'error'; out.error = `${reg.reason}${reg.message ? `: ${reg.message}` : ''}`; return out; } }
  out.source = 'engine';
  try {
    const r = eng.listSuccessorOptions(state);
    if (r && typeof r === 'object') {
      out.ok = r.ok === true;
      out.status = r.status || (out.ok ? (Array.isArray(r.options) && r.options.length ? 'available' : 'none') : 'not_available');
      out.reason = r.reason || null;
      out.ended = r.ended !== undefined ? !!r.ended : out.ended;
      out.options = Array.isArray(r.options) ? r.options : [];
      out.note = r.note || null;
    } else { out.reason = 'invalid_engine_return'; out.source = 'error'; }
  } catch (e) { out.error = errText(e); out.reason = 'engine_error'; out.source = 'error'; }
  return out;
}

/** canonical 里某席的入局年候选（canonical entryYear + entryOptions[].year）。 */
function canonicalEntryYearsOf(seatId) {
  const s = model.seatById ? model.seatById.get(String(seatId)) : null;
  const set = new Set();
  const add = (v) => { const n = Number(v); if (Number.isFinite(n)) set.add(n); };
  if (s) {
    add(s.entryYear);
    for (const o of (Array.isArray(s.entryOptions) ? s.entryOptions : [])) add(o && o.year);
  }
  return [...set];
}

/**
 * 目标席是否已有可纳入的内容 bundle（W4：仅当已纳入 seat 包且与某个允许入局年匹配时才可点击“继任到此席”）。
 * 返回 { hasContent, entryYear, content }；不改 state。
 */
export function targetContentFor(toSeatId, option = null) {
  const out = { hasContent: false, entryYear: null, content: null, reason: null };
  if (!toSeatId) { out.reason = 'target_seat_not_in_canonical'; return out; }
  if (option && option.toType && option.toType !== 'seat') { out.reason = 'target_ai_entity_not_playable_w3'; return out; }
  // W8：20c 扩展目标席（seat.20c.*）——目标内容 = 构建内嵌的 extension bundle；入局年 = 20c 清单（manifest）entryYear。
  if (isExt20SeatId(toSeatId)) {
    const pack = getExt20Pack(toSeatId);
    if (!pack || !pack.bundle) { out.reason = 'target_content_missing'; return out; }
    const meta = ext20SeatMeta(toSeatId) || {};
    let entryYear = Number.isFinite(Number(option && option.year)) ? Number(option.year) : null;
    if (entryYear === null && Number.isFinite(Number(option && option.entryYear))) entryYear = Number(option.entryYear);
    if (entryYear === null && Number.isFinite(Number(meta.entryYear))) entryYear = Number(meta.entryYear);
    try { out.content = JSON.parse(JSON.stringify(pack.bundle)); } catch { out.reason = 'target_content_missing'; return out; }
    out.hasContent = true;
    out.entryYear = entryYear;
    out.extension = '20c';
    return out;
  }
  const canonYears = canonicalEntryYearsOf(toSeatId);
  const pack = getSeatPack(toSeatId);
  const packYears = pack ? packEntryYears(pack) : [];
  const candidates = [...new Set([...canonYears, ...packYears])];
  if (!pack) { out.reason = 'target_content_missing'; return out; }
  for (const y of candidates) {
    const bundle = buildSeatContentBundle(toSeatId, y);
    if (bundle) { out.hasContent = true; out.entryYear = y; out.content = bundle; return out; }
  }
  out.reason = 'target_content_year_mismatch';
  return out;
}

/** succeedTo(state, {toId, edgeId, entryYear, content}) 真实调用（changeSeat 别名等价）。 */
export function succeedToSafe(state, params = {}) {
  const base = { source: 'engine', ok: false, status: 'not_available', reason: null, code: null, message: null, state: null, from: null, to: null, edge: null, note: null, error: null };
  if (!state || typeof state !== 'object') return { ...base, source: 'none', reason: 'no_state' };
  const api = engineApi();
  const fn = typeof api.succeedTo === 'function' ? api.succeedTo : (typeof api.changeSeat === 'function' ? api.changeSeat : null);
  if (!fn) return { ...base, source: 'missing', reason: 'succession_api_unavailable' };
  try {
    const p = {};
    if (params.toId) p.toId = params.toId;
    if (params.edgeId) p.edgeId = params.edgeId;
    if (params.entryYear !== undefined && params.entryYear !== null) p.entryYear = params.entryYear;
    if (params.content) p.content = params.content;
    const r = fn(state, p);
    if (r && typeof r === 'object') {
      return {
        ...base,
        ok: r.ok === true,
        status: r.status || (r.ok === true ? 'succeeded' : 'not_available'),
        reason: r.reason || null,
        code: r.code || null,
        message: r.message || null,
        state: r.ok === true ? (r.state || null) : null,
        from: r.from || null,
        to: r.to || null,
        edge: r.edge || null,
        note: r.note || null,
      };
    }
    return { ...base, reason: 'invalid_engine_return', source: 'error' };
  } catch (e) {
    return { ...base, source: 'error', reason: 'engine_error', error: errText(e), message: errText(e), code: e && e.code ? String(e.code) : null };
  }
}

const ENDING_KIND_LABELS = {
  retire: '主动退席',
  failure: '失败（按证据显式声明）',
  collapse: '崩解（按证据显式声明）',
  conquest: '被征服（按证据显式声明）',
  terminal: '终年（按证据显式声明）',
  other: '其他（显式声明）',
};

export function endingKindLabel(kind) {
  if (!kind) return '未声明';
  const k = String(kind);
  return ENDING_KIND_LABELS[k] ? `${ENDING_KIND_LABELS[k]}（${k}）` : k;
}

const ENDING_KINDS = ['retire', 'failure', 'collapse', 'conquest', 'terminal', 'other'];

/** 可选的结局种类（与内核 ENDING_KINDS 对应；内容/UI 不自动判定）。 */
export function endingKindOptions() {
  return ENDING_KINDS.map((k) => ({ value: k, label: endingKindLabel(k) }));
}

/** state.ending → 事实文本（只呈现已写入字段）。 */
export function endingFacts(ending) {
  if (!ending || typeof ending !== 'object' || ending.declared !== true) return '尚未结束（state.ending 未声明；退席/声明结局仍可进行）。';
  const parts = [`已声明结束（kind=${ending.kind || '?'}：${endingKindLabel(ending.kind)}）`];
  if (ending.auto === true) parts.push(`自动判定（auto=true${ending.declaredBy ? ` · declaredBy=${ending.declaredBy}` : ''}${ending.failureKind ? ` · failureKind=${ending.failureKind}` : ''}${ending.failureConditionId ? ` · failureConditionId=${ending.failureConditionId}` : ''}）`);
  if (ending.year !== undefined && ending.year !== null) parts.push(`年份 ${ending.year}`);
  if (ending.title) parts.push(`标题「${ending.title}」`);
  if (ending.reason) parts.push(`理由：${ending.reason === 'active_retirement' ? '主动退席（active_retirement）' : ending.reason}`);
  if (ending.summary) parts.push(`摘要：${ending.summary}`);
  if (ending.declaredBy) parts.push(`声明者 ${ending.declaredBy}`);
  if (Array.isArray(ending.conditions) && ending.conditions.length) parts.push(`条件 ${ending.conditions.length} 条`);
  return `${parts.join(' · ')}。`;
}

const ENDING_REASONS = {
  no_state: '没有内核 state',
  retire_api_unavailable: '内核未导出 retireSeat / declareEnding',
  declare_ending_api_unavailable: '内核未导出 declareEnding',
  already_ended: '本席已经结束（already_ended）：不会覆盖既有结局',
  seat_ended: '席位已结束（seat_ended）',
  E_ENDING_KIND: '结局种类不合法（E_ENDING_KIND）',
  E_ENDING_REASON: '非主动退席的结局必须填写理由（E_ENDING_REASON）',
  invalid_state: 'state 无效（invalid_state）',
  engine_error: '内核调用异常',
  invalid_engine_return: '内核返回了无法识别的结果',
};

export function endingReasonText(reason) {
  if (!reason) return '';
  const k = String(reason);
  if (ENDING_REASONS[k]) return ENDING_REASONS[k];
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

export function endingResultText(last) {
  if (!last) return '';
  if (last.action === 'retire') {
    if (last.ok) return `已主动退席（status=${last.status || 'retired'}）：${endingFacts(last.ending)} 世界时钟仍可推进；目标动作与政策采纳不再可用（引擎返回 seat_ended）；可查看下方继任候选。`;
    return `退席未成功（status=${last.status || 'not_available'}）：${[last.reason ? endingReasonText(last.reason) : '', last.code ? endingReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；') || '引擎未接受'}。state 未被标记结束。`;
  }
  if (last.action === 'declareEnding') {
    if (last.ok) return `已声明结局（status=${last.status || 'declared'}）：${endingFacts(last.ending)} 世界时钟仍可推进；后续决策动作不可用。`;
    return `声明结局未成功（status=${last.status || 'not_available'}）：${[last.reason ? endingReasonText(last.reason) : '', last.code ? endingReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；') || '引擎未接受'}。state 未改变。`;
  }
  return '';
}

const SUCC_REASONS = {
  no_state: '没有内核 state',
  succession_api_unavailable: '内核未导出 listSuccessorOptions / succeedTo',
  canonical_not_loaded: 'canonical 尚未加载（canonical_not_loaded）：无法读取继任图谱',
  successor_edges_absent: '未提供继任边数据（successor_edges_absent）',
  extension_not_loaded: '20c 扩展清单未注册给内核（extension_not_loaded）：无法读取 20c 继任边',
  target_seat_not_in_extension: '目标席位不在 20c 扩展清单中（target_seat_not_in_extension）',
  E_CONTENT_INVALID: '目标 20c 席的 content 不是可用的 bundle 对象（E_CONTENT_INVALID）',
  E_EXTENSION_SEAT_UNKNOWN: '目标 20c 席不在扩展元数据中（E_EXTENSION_SEAT_UNKNOWN）',
  E_ENTRY_YEAR_MISMATCH: '入局年不在目标 20c 席允许的入局年集合（E_ENTRY_YEAR_MISMATCH）',
  E_ENTRY_YEAR_INVALID: '入局年非法（E_ENTRY_YEAR_INVALID）',
  seat_not_ended: '本席尚未结束（seat_not_ended）：先退席/声明结局才可继任',
  target_ai_entity_not_playable_w3: '目标为 AI / 世界体系实体，本批不可入席（target_ai_entity_not_playable_w3）',
  target_seat_not_in_canonical: '目标席位不在 canonical 中（target_seat_not_in_canonical）',
  edge_year_in_future: '该继任边年代晚于当前年，尚未到达（edge_year_in_future）',
  no_successor_edge: '目标不在本席的继任边内（no_successor_edge）：不能自由跳席',
  target_content_required: '目标席的内容包尚未纳入当前构建（target_content_required）：无内容不建席',
  target_content_missing: '目标席的内容包未纳入当前构建（requiresContent=true）',
  target_content_year_mismatch: '目标席的内容包入局年与可入局年不匹配（不建席）',
  entry_year_not_allowed: '入局年不在目标席允许的入局年集合（entry_year_not_allowed）',
  target_init_failed: '目标席创局失败（target_init_failed）',
  engine_error: '内核调用异常',
  invalid_engine_return: '内核返回了无法识别的结果',
};

export function successorReasonText(reason) {
  if (!reason) return '';
  const k = String(reason);
  if (SUCC_REASONS[k]) return SUCC_REASONS[k];
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

const CERTAINTY_LABELS = { certain: '确定', likely: '较可能', conditional: '有条件', uncertain: '不确定', speculative: '推测' };
export function certaintyLabel(c) {
  if (!c) return '未写';
  const k = String(c);
  return CERTAINTY_LABELS[k] ? `${CERTAINTY_LABELS[k]}（${k}）` : k;
}

const EVIDENCE_LABELS = {
  documented: '有记载', attested: '有实证', pending_verification: '待核', debated: '有争议', contested: '有争议', speculative: '推测', working: '工作图谱未核',
};
export function evidenceStatusLabel(s) {
  if (!s) return '未写';
  const k = String(s);
  return EVIDENCE_LABELS[k] ? `${EVIDENCE_LABELS[k]}（${k}）` : k;
}

export function timingLabel(timing, year, currentYear) {
  if (!timing || typeof timing !== 'object') return year !== null && year !== undefined ? `边年 ${year}` : '';
  const rel = timing.relation === 'future' ? '未来' : timing.relation === 'current' ? '当期' : timing.relation === 'past' ? '已过期' : '时机未知';
  const bits = [rel];
  if (Number.isFinite(timing.yearsFromNow)) bits.push(timing.yearsFromNow > 0 ? `距当前还有 ${timing.yearsFromNow} 年` : timing.yearsFromNow === 0 ? '边年即当前年' : `已过 ${-timing.yearsFromNow} 年`);
  if (Number.isFinite(year)) bits.push(`边年 ${year}`);
  if (Number.isFinite(currentYear)) bits.push(`当前年 ${currentYear}`);
  return bits.join(' · ');
}

/** 继任动作结果事实句（显示在新席/旧席的 .legacy-result-succession）。 */
export function successionResultText(last) {
  if (!last) return '';
  const target = `${last.toName || last.toSeatId || '目标席'}${last.toName && last.toSeatId ? `（${last.toSeatId}）` : ''}`;
  if (last.ok) {
    const edge = last.edgeLabel ? ` · 继任边「${last.edgeLabel}」${last.edgeId ? `（${last.edgeId}）` : ''}` : (last.edgeId ? ` · 继任边 ${last.edgeId}` : '');
    const extBits = last.extension === '20c'
      ? `（20c 扩展席：EXT20 · 入局期 ${last.entryPeriod || 'X…'} · 终年 ${last.terminalYear ?? 2000}；真实内容${last.hasContent ? '已载入' : '未载入'}；规则${last.rulesEnabled ? '已启用' : '未启用'}）`
      : '';
    return `已继任：从「${last.fromName || last.fromSeatId || '上一席'}」换席到 ${target}${edge}；新席从入局年 ${last.entryYear ?? '?'} 开新局（世界参数 seed/worldMode 延续；不继承旧席资源、不读档回溯；世界级 AI / 他席 / 网络状态本批未迁移）。已写入新会话存档。${extBits}`;
  }
  const why = [last.reason ? successorReasonText(last.reason) : '', last.code ? successorReasonText(last.code) : '', last.message && !last.code ? String(last.message) : ''].filter(Boolean).join('；');
  return `继任未成功（status=${last.status || 'not_available'}）：${why || '引擎未接受'}。当前仍留在原席，state 未切换。`;
}
