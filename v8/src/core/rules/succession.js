/**
 * W3 继任/换席 v1（单席；世界不重置；不继承旧席资源；不读档回溯；不自由跳文明）。
 *
 * `listSuccessorOptions(state, {canonical?})`：读 canonical `SUCCESSOR_EDGES`（480 条工作图谱，`status:'w1_working'`，
 *   每席 4 条，非“唯一正史”）。返回**全部**从当前席出发的候选，并标注：
 *    certainty / evidenceStatus / conditions / evidence / disputes / note；timing{relation:'past'|'current'|'future', yearsFromNow, isDue}
 *    （按当前年与边 year 比较，不过滤）；toType（'seat' 或 'ai'）；selectableNow（须：席位已结束 + 目标为 seat + 目标在 canonical + 边年不晚于当前年）；
 *    reasons[]（真实不可选原因：'seat_not_ended' / 'target_ai_entity_not_playable_w3' / 'target_seat_not_in_canonical' / 'edge_year_in_future'）。
 *   不能读取 canonical 时返回 {ok:false, status:'not_available', reason:'canonical_not_loaded'}（先 ensureCanonical()）。
 * `planSuccession(state, {toId?, edgeId?, toSeatId?, canonical?})`：只校验并返回计划（不建新局）→ {ok, status:'planned', plan:{...}} 或 {ok:false, status:'not_available', reason}。
 * `succeedTo(state, {toId?, edgeId?, toSeatId?, entryYear?, content?, canonical?})`：
 *   要求：① 席位已结束（先 retireSeat/declareEnding；若状态是终年 terminal 也可直接视为可继任？——W3 仅认 state.ending.declared，终年由 lead/UI 先 declareEnding({kind:'terminal',reason})）；
 *         ② 边必须从当前席出发（无此边 → no_successor_edge，不能自由跳）；
 *         ③ 目标为 seat（AI 实体 → target_ai_entity_not_playable_w3，待 W4+）；
 *         ④ 边 year 不晚于当前年（future → edge_year_in_future）；
 *         ⑤ 必须提供目标席已加载的内容 bundle `content`（对象）；没有 → target_content_required（不造假内容、不建空席）；
 *         ⑥ entryYear 必须在目标席 allowedEntryYears（canonical entryYear ∪ entryOptions[].year）。
 *   成功 → 用 createGame({seatId:目标, entryYear, worldMode/same seed, content}) 建**新 state**（规则随 content 启用）；
 *           `next.meta.continuation` 记录 from/fromYear/fromEnding/edge/worldContinues/inheritsResources:false；
 *           不从旧 state 复制任何资源/行动者/条款/领域量；不读旧存档；旧 state 保持不变（单席：调用方以新 state 取代当前局）。
 *           **世界级 AI/网络/他席状态尚未模拟/迁移（W4+）**；“世界不重置”在 v1 仅体现为同 seed/worldMode + continuation 元数据，如实标注。
 *           `changeSeat` = `succeedTo` 别名。
 * 返回结构：{ok:true, status:'succeeded', state:next, from:{seatId,seatName,year,ending}, to:{seatId,seatName,entryYear,bandId}, edge:info, note}
 */

import { CoreError } from '../errors.js';
import { getRegisteredCanonical, normalizeCanonical, allowedEntryYears } from '../canonical.js';
import { createGame } from '../state.js';
import { getRegisteredExtension, normalizeExtension, isExtensionSeatId, loadExtensionContentForSeat } from '../extension.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

// ---------------------------------------------------------------------------
// W8：20c 扩展继任/换席边 v1（独立于 canonical 480 边；不改 canonical）
//   - 只对 `state.extension==='20c'`（或 seatId 前缀 seat.20c.）的 state 生效；主盘继任路径完全不变。
//   - 边来自扩展描述（registerExtension/ensureExtension('20c') 的 edges；data 侧 edges.js 导出 EXT20_SUCCESSOR_EDGES）。
//   - 目标为 20c 席（扩展元数据 EXT20_SEATS）；目标须已结束、边属于当前席、边年不晚于当前年、目标内容可用（bundle 或 loader）。
// ---------------------------------------------------------------------------

/** @param {any} state */
function is20cState(state) {
  return !!(state && (state.extension === '20c' || isExtensionSeatId(state.seatId)));
}

/** 取 20c 扩展描述（显式 options.extension ＞ 已注册）。 @param {any} options */
function resolveExtension(options = {}) {
  const raw = options && options.extension !== undefined ? options.extension : getRegisteredExtension('20c');
  if (!raw) return null;
  try {
    return raw && raw.seatById && raw.entryPeriods ? raw : normalizeExtension(raw);
  } catch {
    return null;
  }
}

/** 20c 边的只读视图（与 canonical describeEdge 同口径，多 extension:'20c'）。 */
function describeExtensionEdge(state, ext, e) {
  const toSeatId = e.toSeatId ?? e.toId ?? e.to ?? null;
  const edgeId = e.edgeId ?? e.id ?? null;
  const toSeat = toSeatId && ext && ext.seatById ? ext.seatById[toSeatId] ?? null : null;
  const toName = e.toName ?? e.toSeatName ?? (toSeat ? toSeat.name : null) ?? toSeatId;
  const year = typeof e.year === 'number' ? e.year : null;
  const cur = typeof state.currentYear === 'number' ? state.currentYear : null;
  const relation = year === null || cur === null ? 'unknown' : cur < year ? 'future' : cur === year ? 'current' : 'past';
  const yearsFromNow = year !== null && cur !== null ? year - cur : null;
  const isEnded = !!(state.ending && state.ending.declared === true);
  const reasons = [];
  if (!isEnded) reasons.push('seat_not_ended');
  if (!toSeat) reasons.push('target_seat_not_in_extension');
  if (relation === 'future') reasons.push('edge_year_in_future');
  return {
    edgeId,
    edgeKind: e.edgeKind ?? e.kind ?? null,
    label: e.label ?? null,
    fromSeatId: e.fromSeatId ?? state.seatId ?? null,
    toId: toSeatId,
    toSeatId,
    toAiId: null,
    toType: 'seat',
    toName,
    year,
    yearLabel: e.yearLabel ?? null,
    certainty: e.certainty ?? null,
    evidenceStatus: e.evidenceStatus ?? null,
    conditions: arr(e.conditions),
    evidence: arr(e.evidence),
    disputes: arr(e.disputes),
    weight: e.weight ?? null,
    status: e.status ?? null,
    note: e.note ?? null,
    extension: '20c',
    timing: { relation, yearsFromNow, isDue: relation === 'past' || relation === 'current' },
    selectableNow: isEnded && !!toSeat && relation !== 'future',
    requiresContent: true,
    reasons,
  };
}

/** 20c 席的继任候选列表（同步；扩展需已注册/ensureExtension('20c')）。 */
function listExtensionSuccessorOptions(state, options = {}) {
  const ext = resolveExtension(options);
  if (!ext) {
    return { ok: false, status: 'not_available', reason: 'extension_not_loaded', hint: "20c 继任边来自扩展：先 await ensureExtension('20c') 或 registerExtension(...)", options: [], extension: '20c' };
  }
  const all = options.edges !== undefined ? options.edges : ext.edges;
  if (!Array.isArray(all)) return { ok: false, status: 'not_available', reason: 'successor_edges_absent', options: [], extension: '20c' };
  const edges = all.filter((e) => e && e.fromSeatId === state.seatId);
  const opts = edges.map((e) => describeExtensionEdge(state, ext, e));
  return {
    ok: true,
    status: opts.length > 0 ? 'available' : 'none',
    seatId: state.seatId ?? null,
    year: state.currentYear ?? null,
    ended: !!(state.ending && state.ending.declared === true),
    count: opts.length,
    options: opts,
    extension: '20c',
    note: '20c 扩展继任/换席边（独立于 canonical 480 边，非唯一正史/非强制剧本；certainty/conditions/evidence/note 为内容声明）。引擎按“席位已结束 + 边属于当前席 + 目标为 20c 席 + 边年不晚于当前年”决定可选性；目标内容需另传 bundle 或走 succeedToAsync 扩展 loader；不自由跳席。',
  };
}

/** 校验 20c 继任（不建新局）。@returns {{ok:boolean, ext?:any, edge?:any, info?:any, seat?:any, reason?:string, ...}} */
function resolveExtensionSuccession(state, params = {}) {
  const ext = resolveExtension(params);
  if (!ext) {
    return { ok: false, status: 'not_available', reason: 'extension_not_loaded', hint: "20c 继任边来自扩展：先 await ensureExtension('20c') 或 registerExtension(...)", extension: '20c' };
  }
  if (!(state.ending && state.ending.declared === true)) {
    return { ok: false, status: 'not_available', reason: 'seat_not_ended', hint: '继任/换席仅在席位终结后：先 retireSeat(state) 或 declareEnding(state,{kind,reason})（自动 failure ending 亦可）', extension: '20c' };
  }
  const all = params.edges !== undefined ? params.edges : ext.edges;
  if (!Array.isArray(all)) return { ok: false, status: 'not_available', reason: 'successor_edges_absent', extension: '20c' };
  const edges = all.filter((e) => e && e.fromSeatId === state.seatId);
  const toId = params.toId ?? params.toSeatId ?? null;
  const edgeId = params.edgeId ?? null;
  let edge = null;
  if (typeof edgeId === 'string') edge = edges.find((e) => e && (e.edgeId ?? e.id) === edgeId) ?? null;
  if (!edge && typeof toId === 'string') edge = edges.find((e) => e && ((e.toSeatId ?? e.toId ?? e.to) === toId || (e.edgeId ?? e.id) === toId)) ?? null;
  if (!edge) {
    return { ok: false, status: 'not_available', reason: 'no_successor_edge', seatId: state.seatId, target: toId, edgeId, extension: '20c', hint: '只能经当前席的 20c 扩展继任边接续（独立于 canonical 480 边；不自由跳席）；可用 listSuccessorOptions 查看候选' };
  }
  const info = describeExtensionEdge(state, ext, edge);
  const seat = info.toSeatId ? ext.seatById[info.toSeatId] ?? null : null;
  if (!seat) return { ok: false, status: 'not_available', reason: 'target_seat_not_in_extension', targetSeatId: info.toSeatId, edge: info, extension: '20c', hint: '目标不在 20c 扩展席位元数据中（EXT20_SEATS）' };
  if (info.timing.relation === 'future') {
    return { ok: false, status: 'not_available', reason: 'edge_year_in_future', edge: info, targetSeatId: info.toSeatId, extension: '20c', hint: '该 20c 继任边年代晚于当前年，尚未到达；可先推进时间' };
  }
  return { ok: true, ext, edge, info, seat, extension: '20c' };
}

/** @param {any} options @returns {{canon:any|null, raw:any|null}} */
function resolveCanons(options) {
  if (options && options.canonical) {
    const c = options.canonical;
    const canon = c.seatById && c.baseBands && c.entryPeriods ? c : normalizeCanonical(c);
    return { canon, raw: canon.raw ?? c };
  }
  const reg = getRegisteredCanonical();
  if (!reg) return { canon: null, raw: null };
  return { canon: reg, raw: reg.raw ?? null };
}

/** @returns {any[]|null} 当前席出发的边（null = canonical 未提供继任边数据） */
function edgesFrom(raw, seatId) {
  if (!raw) return null;
  if (typeof raw.getSuccessorEdgesFrom === 'function') {
    try {
      const e = raw.getSuccessorEdgesFrom(seatId);
      if (Array.isArray(e)) return e;
    } catch {
      /* 退化到 SUCCESSOR_EDGES 过滤 */
    }
  }
  const all = raw.SUCCESSOR_EDGES ?? raw.successorEdges ?? null;
  if (!Array.isArray(all)) return null;
  return all.filter((e) => e && e.fromSeatId === seatId);
}

/** @param {any} state @param {any} canon @param {any} e */
function describeEdge(state, canon, e) {
  const toSeatId = e.toSeatId ?? (e.toType === 'seat' || e.toType === undefined ? e.toId ?? e.to ?? null : null);
  const toAiId = e.toAiId ?? (e.toType === 'ai' ? e.toId ?? e.to ?? null : null);
  const toId = e.toId ?? toSeatId ?? toAiId;
  const toType = e.toType ?? (toSeatId ? 'seat' : toAiId ? 'ai' : null);
  const toSeat = toType === 'seat' && toSeatId ? (canon && canon.seatById ? canon.seatById[toSeatId] : null) : null;
  const toName = e.toSeatName ?? e.toAiName ?? e.toName ?? (toSeat ? toSeat.name : null) ?? toId;
  const year = typeof e.year === 'number' ? e.year : null;
  const cur = typeof state.currentYear === 'number' ? state.currentYear : null;
  const relation = year === null || cur === null ? 'unknown' : cur < year ? 'future' : cur === year ? 'current' : 'past';
  const yearsFromNow = year !== null && cur !== null ? year - cur : null;
  const isEnded = !!(state.ending && state.ending.declared === true);
  const reasons = [];
  if (!isEnded) reasons.push('seat_not_ended');
  if (toType !== 'seat') reasons.push('target_ai_entity_not_playable_w3');
  if (toType === 'seat' && !toSeat) reasons.push('target_seat_not_in_canonical');
  if (relation === 'future') reasons.push('edge_year_in_future');
  return {
    edgeId: e.id ?? null,
    edgeKind: e.kind ?? null,
    label: e.label ?? null,
    fromSeatId: e.fromSeatId ?? state.seatId ?? null,
    toId,
    toSeatId: toType === 'seat' ? toSeatId : null,
    toAiId: toType === 'ai' ? toAiId : null,
    toType,
    toName,
    year,
    yearLabel: e.yearLabel ?? null,
    certainty: e.certainty ?? null,
    evidenceStatus: e.evidenceStatus ?? null,
    conditions: arr(e.conditions),
    evidence: arr(e.evidence),
    disputes: arr(e.disputes),
    weight: e.weight ?? null,
    status: e.status ?? null,
    note: e.note ?? null,
    timing: { relation, yearsFromNow, isDue: relation === 'past' || relation === 'current' },
    selectableNow: isEnded && toType === 'seat' && !!toSeat && relation !== 'future',
    requiresContent: toType === 'seat',
    reasons,
  };
}

/**
 * 列出从当前席出发的继任/换席候选（不修改 state）。
 * @param {any} state @param {{canonical?:any}} [options]
 */
export function listSuccessorOptions(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'not_available', reason: 'invalid_state', options: [] };
  if (is20cState(state)) return listExtensionSuccessorOptions(state, options);
  const { canon, raw } = resolveCanons(options);
  if (!canon || !raw) {
    return { ok: false, status: 'not_available', reason: 'canonical_not_loaded', hint: '先 await ensureCanonical() 再读取继任图谱', options: [] };
  }
  const edges = edgesFrom(raw, state.seatId);
  if (edges === null) return { ok: false, status: 'not_available', reason: 'successor_edges_absent', options: [] };
  const opts = edges.map((e) => describeEdge(state, canon, e));
  return {
    ok: true,
    status: opts.length > 0 ? 'available' : 'none',
    seatId: state.seatId ?? null,
    year: state.currentYear ?? null,
    ended: !!(state.ending && state.ending.declared === true),
    count: opts.length,
    options: opts,
    note: 'canonical SUCCESSOR_EDGES 为 W1 工作图谱（480 条，每席 4 条，status w1_working；非唯一正史）；certainty/conditions/evidence/disputes 待 W4 核；引擎按“席位已结束 + 边属于当前席 + 目标为 seat + 边年不晚于当前年”决定可选性；不自由跳文明。',
  };
}

/**
 * 解析并校验继任（不建新局）。
 * @param {any} state @param {{toId?:string, toSeatId?:string, edgeId?:string, canonical?:any}} [params]
 */
function resolveSuccession(state, params = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', code: 'E_STATE_INVALID', message: 'state 无效' };
  const { canon, raw } = resolveCanons(params);
  if (!canon || !raw) return { ok: false, status: 'not_available', reason: 'canonical_not_loaded', hint: '先 await ensureCanonical()' };
  if (!(state.ending && state.ending.declared === true)) {
    return { ok: false, status: 'not_available', reason: 'seat_not_ended', hint: '继任/换席仅在席位终结后：先 retireSeat(state) 或 declareEnding(state,{kind,reason})' };
  }
  const edges = edgesFrom(raw, state.seatId);
  if (edges === null) return { ok: false, status: 'not_available', reason: 'successor_edges_absent' };
  const toId = params.toId ?? params.toSeatId ?? null;
  const edgeId = params.edgeId ?? null;
  let edge = null;
  if (typeof edgeId === 'string') edge = edges.find((e) => e && e.id === edgeId) ?? null;
  if (!edge && typeof toId === 'string') edge = edges.find((e) => e && (e.toId === toId || e.toSeatId === toId || e.toAiId === toId || e.to === toId)) ?? null;
  if (!edge) {
    return { ok: false, status: 'not_available', reason: 'no_successor_edge', seatId: state.seatId, target: toId, edgeId, hint: '只能经当前席的 canonical 继任边接续（不自由跳文明）；可用 listSuccessorOptions 查看候选' };
  }
  const info = describeEdge(state, canon, edge);
  if (info.toType !== 'seat') return { ok: false, status: 'not_available', reason: 'target_ai_entity_not_playable_w3', edge: info, hint: '目标为 AI/世界体系实体；W3 不可入（W4+）' };
  const seat = info.toSeatId ? canon.seatById[info.toSeatId] : null;
  if (!seat) return { ok: false, status: 'not_available', reason: 'target_seat_not_in_canonical', targetSeatId: info.toSeatId, edge: info };
  if (info.timing.relation === 'future') return { ok: false, status: 'not_available', reason: 'edge_year_in_future', edge: info, targetSeatId: info.toSeatId, hint: '该继任边年代晚于当前年，尚未到达；可先推进时间' };
  return { ok: true, canon, edge, info, seat };
}

/**
 * 只返回继任计划（校验但不建新局）。
 * @param {any} state @param {{toId?:string, toSeatId?:string, edgeId?:string, canonical?:any}} [params]
 */
export function planSuccession(state, params = {}) {
  if (is20cState(state)) return planExtensionSuccession(state, params);
  const r = resolveSuccession(state, params);
  if (!r.ok) return r;
  const allowed = allowedEntryYears(r.seat);
  return {
    ok: true,
    status: 'planned',
    plan: {
      fromSeatId: state.seatId ?? null,
      toSeatId: r.seat.id,
      toName: r.info.toName,
      edgeId: r.info.edgeId,
      edge: r.info,
      allowedEntryYears: allowed,
      suggestedEntryYear: typeof r.seat.entryYear === 'number' ? r.seat.entryYear : allowed[0] ?? null,
      worldMode: state.worldMode ?? null,
      seed: state.seed ?? null,
      continueFromYear: state.currentYear ?? null,
      requiresContent: true,
      note: 'W3 v1：需提供目标席内容 bundle（seat pack）才能建新局；世界级 AI/网络/他席状态未迁移（W4+）。',
    },
  };
}

/**
 * 继任/换席 v1：要求席位已结束 + 合法继任边 + 目标内容 bundle；建新 state（不继承旧席资源/不读档）。
 * @param {any} state
 * @param {{toId?:string, toSeatId?:string, edgeId?:string, entryYear?:number, content?:any, canonical?:any}} [params]
 */
export function succeedTo(state, params = {}) {
  if (is20cState(state)) return succeedToExtension(state, params);
  const r = resolveSuccession(state, params);
  if (!r.ok) return r;
  const allowed = allowedEntryYears(r.seat);
  const entryYear = params.entryYear ?? (typeof r.seat.entryYear === 'number' ? r.seat.entryYear : allowed[0] ?? null);
  if (typeof entryYear !== 'number' || !allowed.includes(entryYear)) {
    return { ok: false, status: 'not_available', reason: 'entry_year_not_allowed', targetSeatId: r.seat.id, allowedEntryYears: allowed, edge: r.info };
  }
  const content = params.content;
  if (content === undefined || content === null) {
    return { ok: false, status: 'not_available', reason: 'target_content_required', targetSeatId: r.seat.id, targetSeatName: r.info.toName, entryYear, edge: r.info, hint: '目标席需内容包（seat pack）：先经 data runtime loadSeatContent 取 bundle 作为 content 传入；W3 不用空壳/假内容建席' };
  }
  if (typeof content !== 'object' || Array.isArray(content) && content.length === 0) {
    return { ok: false, status: 'invalid', code: 'E_CONTENT_INVALID', message: 'content 必须是已加载的目标席内容 bundle（对象）；函数/Promise 请先 await 取回' };
  }
  let next;
  try {
    next = createGame({
      seatId: r.seat.id,
      entryYear,
      worldMode: state.worldMode,
      seed: state.seed,
      content,
      ...(params.canonical ? { canonical: r.canon } : {}),
    });
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'not_available', reason: 'target_init_failed', code: e.code, message: e.message, targetSeatId: r.seat.id, edge: r.info };
    throw e;
  }
  next.meta.continuation = {
    fromSeatId: state.seatId ?? null,
    fromSeatName: state.seat && state.seat.name ? state.seat.name : null,
    fromYear: state.currentYear ?? null,
    fromEnding: state.ending ? { ...state.ending } : null,
    edgeId: r.info.edgeId,
    edgeLabel: r.info.label,
    toSeatId: r.seat.id,
    toSeatName: r.info.toName,
    entryYear,
    worldContinues: true,
    inheritsResources: false,
    note: 'W3 v1 单席继任：新席用目标席自身内容从其入局年开新局（同 seed/worldMode；不继承旧席资源/不读档回溯）；世界级 AI/网络/他席状态尚未模拟/迁移（W4+）。',
  };
  next.ending = null;
  next.log.push({
    seq: ++next.counters.seq.log,
    year: next.currentYear,
    kind: 'succeeded_from',
    fromSeatId: state.seatId ?? null,
    fromYear: state.currentYear ?? null,
    edgeId: r.info.edgeId,
    edgeLabel: r.info.label,
  });
  return {
    ok: true,
    status: 'succeeded',
    state: next,
    from: { seatId: state.seatId ?? null, seatName: state.seat && state.seat.name ? state.seat.name : null, year: state.currentYear ?? null, ending: state.ending ? { ...state.ending } : null },
    to: { seatId: r.seat.id, seatName: r.info.toName, entryYear, bandId: next.time.bandId },
    edge: r.info,
    note: next.meta.continuation.note,
  };
}

/** changeSeat = succeedTo 别名（单席换席）。 */
export const changeSeat = succeedTo;

// ---------------------------------------------------------------------------
// W8：20c 继任/换席实现（独立分支；不触碰上方 canonical 路径）
// ---------------------------------------------------------------------------

/** 20c 继任计划（同步；不建新局）。 */
function planExtensionSuccession(state, params = {}) {
  const r = resolveExtensionSuccession(state, params);
  if (!r.ok) return r;
  const allowed = allowedEntryYears(r.seat);
  return {
    ok: true,
    status: 'planned',
    extension: '20c',
    plan: {
      fromSeatId: state.seatId ?? null,
      toSeatId: r.seat.id,
      toName: r.info.toName,
      edgeId: r.info.edgeId,
      edge: r.info,
      allowedEntryYears: allowed,
      suggestedEntryYear: typeof r.seat.entryYear === 'number' ? r.seat.entryYear : allowed[0] ?? null,
      worldMode: state.worldMode ?? null,
      seed: state.seed ?? null,
      continueFromYear: state.currentYear ?? null,
      requiresContent: true,
      extension: '20c',
      note: 'W8 v1：20c 继任/换席需提供目标 20c 席内容（bundle 或 succeedToAsync 走扩展 loader）；世界级 AI/网络/他席状态未迁移（W8+），「世界不重置」仅体现为同 seed/worldMode + continuation 元数据。',
    },
  };
}

/** 建新 20c state（不继承旧席资源/不读档回溯）；成功返回 succeedTo 结果。 */
function buildExtensionSuccessor(state, r, entryYear, content, params = {}) {
  let next;
  try {
    next = createGame({
      seatId: r.seat.id,
      entryYear,
      worldMode: state.worldMode,
      seed: state.seed,
      centuryExtension: true,
      content,
      extension: r.ext,
      ...(params.canonical !== undefined ? { canonical: params.canonical } : {}),
    });
  } catch (e) {
    if (e instanceof CoreError) {
      return { ok: false, status: 'not_available', reason: 'target_init_failed', code: e.code, message: e.message, targetSeatId: r.seat.id, edge: r.info, extension: '20c' };
    }
    throw e;
  }
  next.meta.continuation = {
    fromSeatId: state.seatId ?? null,
    fromSeatName: state.seat && state.seat.name ? state.seat.name : null,
    fromYear: state.currentYear ?? null,
    fromEnding: state.ending ? { ...state.ending } : null,
    fromExtension: state.extension ?? null,
    edgeId: r.info.edgeId,
    edgeLabel: r.info.label,
    toSeatId: r.seat.id,
    toSeatName: r.info.toName,
    entryYear,
    extension: '20c',
    worldContinues: true,
    inheritsResources: false,
    note: 'W8 v1 20c 继任/换席：新席用目标 20c 席自身内容从其入局年开新局（同 seed/worldMode；extension 20c/EXT20/X 期/终年 2000）；不继承旧席资源/不读档回溯；世界级 AI/网络/他席状态尚未模拟/迁移（W8+），「世界不重置」v1 仅体现为同 seed/worldMode + continuation 元数据。',
  };
  next.ending = null;
  next.log.push({
    seq: ++next.counters.seq.log,
    year: next.currentYear,
    kind: 'succeeded_from',
    fromSeatId: state.seatId ?? null,
    fromYear: state.currentYear ?? null,
    edgeId: r.info.edgeId,
    edgeLabel: r.info.label,
    extension: '20c',
  });
  return {
    ok: true,
    status: 'succeeded',
    extension: '20c',
    state: next,
    from: { seatId: state.seatId ?? null, seatName: state.seat && state.seat.name ? state.seat.name : null, year: state.currentYear ?? null, ending: state.ending ? { ...state.ending } : null },
    to: { seatId: r.seat.id, seatName: r.info.toName, entryYear, bandId: next.time.bandId, entryPeriod: next.entryPeriod, extension: '20c' },
    edge: r.info,
    worldContinues: true,
    worldReset: false,
    note: next.meta.continuation.note,
  };
}

/** 同步 20c 继任：content 须为已加载 bundle 对象；load用默认 loader 时请用 succeedToAsync。 */
function succeedToExtension(state, params = {}) {
  const r = resolveExtensionSuccession(state, params);
  if (!r.ok) return r;
  const allowed = allowedEntryYears(r.seat);
  const entryYear = params.entryYear ?? (typeof r.seat.entryYear === 'number' ? r.seat.entryYear : allowed[0] ?? null);
  if (typeof entryYear !== 'number' || !allowed.includes(entryYear)) {
    return { ok: false, status: 'not_available', reason: 'entry_year_not_allowed', targetSeatId: r.seat.id, allowedEntryYears: allowed, edge: r.info, extension: '20c' };
  }
  const content = params.content;
  if (content === undefined || content === null) {
    return { ok: false, status: 'not_available', reason: 'target_content_required', targetSeatId: r.seat.id, targetSeatName: r.info.toName, entryYear, edge: r.info, extension: '20c', hint: '20c 目标席需内容 bundle：先经 loadExtensionSeatContent 取 bundle 传 content（或使用 succeedToAsync(state,{...}) 走扩展 loader）；不用空壳/假内容建席' };
  }
  if (content === 'auto' || content === true || content === 'ext20c' || typeof content === 'function' || (content && typeof content === 'object' && typeof content.then === 'function')) {
    return { ok: false, status: 'not_available', reason: 'target_content_required', targetSeatId: r.seat.id, targetSeatName: r.info.toName, entryYear, edge: r.info, extension: '20c', hint: "content 是异步/loader 标记：请用 await succeedToAsync(state,{...})（或先加载 bundle 再传 content）" };
  }
  if (typeof content !== 'object' || Array.isArray(content)) {
    return { ok: false, status: 'invalid', code: 'E_CONTENT_INVALID', message: 'content 必须是已加载的目标 20c 席 bundle（对象）；函数/Promise/loader 标记请用 succeedToAsync', extension: '20c' };
  }
  return buildExtensionSuccessor(state, r, entryYear, content, params);
}

/**
 * 异步 20c 继任/换席：content 可省略/'auto'/'ext20c'/函数/Promise/bundle；省略或标记时走扩展 loader
 * （setExtensionContentLoader → ensureExtension('20c')/已注册扩展 loadContent → data loader）。
 * @param {any} state @param {{edgeId?:string, toId?:string, toSeatId?:string, entryYear?:number, content?:any, canonical?:any, extension?:any, edges?:any[]}} [params]
 */
export async function succeedToAsync(state, params = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', code: 'E_STATE_INVALID', message: 'state 无效' };
  if (!is20cState(state)) {
    // 非 20c（主盘）state：若无异步 content 直接走同步 succeedTo；有函数/Promise/auto 也按其规则回到 target_content_required（canonical 仍要求已加载 bundle）
    return succeedTo(state, params);
  }
  const r = resolveExtensionSuccession(state, params);
  if (!r.ok) return r;
  const allowed = allowedEntryYears(r.seat);
  const entryYear = params.entryYear ?? (typeof r.seat.entryYear === 'number' ? r.seat.entryYear : allowed[0] ?? null);
  if (typeof entryYear !== 'number' || !allowed.includes(entryYear)) {
    return { ok: false, status: 'not_available', reason: 'entry_year_not_allowed', targetSeatId: r.seat.id, allowedEntryYears: allowed, edge: r.info, extension: '20c' };
  }
  let content = params.content;
  let loaderStatus = null;
  try {
    if (content === undefined || content === null || content === 'auto' || content === true || content === 'ext20c' || content === 'extension') {
      const loaded = await loadExtensionContentForSeat(r.seat.id, entryYear, r.ext);
      if (loaded && loaded.bundle !== null && loaded.bundle !== undefined) content = loaded.bundle;
      else {
        content = null;
        loaderStatus = 'loader_unavailable';
      }
    } else if (typeof content === 'function') {
      content = await content({ seatId: r.seat.id, entryYear, seat: r.seat, extension: '20c', centuryExtension: true });
    } else if (content && typeof content === 'object' && typeof content.then === 'function') {
      content = await content;
    }
  } catch (e) {
    if (e instanceof CoreError) throw e;
    content = null;
    loaderStatus = 'loader_error';
  }
  if (content && typeof content === 'object' && content.ok === false) {
    loaderStatus = `loader_${content.status ?? content.reason ?? 'unavailable'}`;
    content = null;
  }
  if (content === null || content === undefined || typeof content !== 'object' || Array.isArray(content)) {
    return {
      ok: false,
      status: 'not_available',
      reason: 'target_content_required',
      targetSeatId: r.seat.id,
      targetSeatName: r.info.toName,
      entryYear,
      edge: r.info,
      extension: '20c',
      ...(loaderStatus ? { loaderStatus } : {}),
      hint: '20c 目标席内容未提供/无法加载（不造假内容、不建空席）；可传 bundle，或确保扩展 loader 可用（ensureExtension(\'20c\')/setExtensionContentLoader）',
    };
  }
  return buildExtensionSuccessor(state, r, entryYear, content, params);
}

/** changeSeatAsync = succeedToAsync 别名（单席换席，20c 扩展 loader 路径）。 */
export const changeSeatAsync = succeedToAsync;
