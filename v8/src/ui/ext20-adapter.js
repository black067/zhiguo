// v8/src/ui/ext20-adapter.js — W7 20 世纪扩展（EXT20 · 1914–2000）入口/伪席位/进入适配。
// 独立清单（ext20-packs.generated.js，构建期由 extension/20c/ 落盘文件生成）；不混入主盘 canonical 100/120 计数。
// 未落盘/未通过校验的 20c 席不列假卡、不造假；只有真实 bundle 才能进入（createGameAsync + centuryExtension:true）。
// 不改主盘入口/W1–W6 路径与主盘终年 1900；EXT20 是扩展年代档（1914–2000），不是 B6/等级/进度条。

import {
  EXT20_META, EXT20_ENTRY_PERIODS, EXT20_SEAT_IDS, EXT20_SEATS, EXT20_NODE_IDS,
  EXT20_SEED_EXPECTED, EXT20_PLANNED, EXT20_PACK_FILES_PRESENT, EXT20_PACK_BUNDLES, EXT20_SUCCESSOR_EDGES,
} from './ext20-packs.generated.js';
import { model } from './data-adapter.js';
import { createGameSafe, serializeState, engineApi } from './engine-adapter.js';
import { setSession, persistSession, makeSeed, getChosenMode } from './session.js';
import { formatYear } from './format.js';

/** 入口 20c 分区标签（任务书指定口径）。 */
export const EXT20_LABEL = '20 世纪（1914–2000）· 完整设计扩展包；主盘 1900 终年不动；1914/1945 为包内节点';
/** 壳/顶栏标签。 */
export const EXT20_SHORT = '20 世纪扩展 · EXT20 · 1914–2000';
/** 壳内年代档显示（EXT20 是扩展档，不是 B6/等级）。 */
export const EXT20_BAND_LABEL = 'EXT20 · 20 世纪（完整设计扩展包）';
export const EXT20_MAIN_END_YEAR = 1900;
export const EXT20_END_YEAR = 2000;

export const ext20State = {
  meta: EXT20_META && typeof EXT20_META === 'object' ? EXT20_META : null,
  bundles: EXT20_PACK_BUNDLES && typeof EXT20_PACK_BUNDLES === 'object' ? EXT20_PACK_BUNDLES : {},
  filesPresent: Array.isArray(EXT20_PACK_FILES_PRESENT) ? EXT20_PACK_FILES_PRESENT : [],
  seatIds: Array.isArray(EXT20_SEAT_IDS) ? EXT20_SEAT_IDS.map(String) : [],
  seatsMeta: Array.isArray(EXT20_SEATS) ? EXT20_SEATS.filter((s) => s && typeof s === 'object' && s.id) : [],
  nodeIds: Array.isArray(EXT20_NODE_IDS) ? EXT20_NODE_IDS.map(String) : [],
  entryPeriodsRaw: Array.isArray(EXT20_ENTRY_PERIODS) ? EXT20_ENTRY_PERIODS : [],
  seedExpected: Number.isFinite(Number(EXT20_SEED_EXPECTED)) ? Number(EXT20_SEED_EXPECTED) : 6,
  planned: Number.isFinite(Number(EXT20_PLANNED)) ? Number(EXT20_PLANNED) : 20,
  successorEdges: Array.isArray(EXT20_SUCCESSOR_EDGES) ? EXT20_SUCCESSOR_EDGES.filter((e) => e && e.fromSeatId && e.toSeatId) : [],
};

/** W8：20c 继任/换席边（独立于 canonical 480 边；条件性史例，非唯一正史）。 */
export function ext20SuccessorEdges() { return ext20State.successorEdges.slice(); }
export function ext20SuccessorEdgeCount() { return ext20State.successorEdges.length; }

let ext20Registered = null;
/**
 * W8：把构建内嵌的 20c 清单（20 席元数据 + 19 个 X 期 + 5 条 20c 继任边 + 终年 2000）注册给内核（registerExtension）。
 * 浏览器单文件离线不需要动态 import manifest/loader：20c 继任候选（listSuccessorOptions）与 AI 世界（initializeWorld）都读这份注册。
 * 只注册纯数据（无 loadContent 函数）；真实内容由调用方传 bundle。失败返回 {ok:false, reason}（不造假）。
 */
export function ensureExt20Registered() {
  if (ext20Registered && ext20Registered.ok) return ext20Registered;
  const api = engineApi();
  if (!api || typeof api.registerExtension !== 'function') {
    ext20Registered = { ok: false, reason: 'registerExtension_unavailable' };
    return ext20Registered;
  }
  try {
    const reg = api.registerExtension({
      id: '20c', extension: '20c', seats: ext20State.seatsMeta, entryPeriods: ext20State.entryPeriodsRaw,
      edges: ext20State.successorEdges, terminalYear: EXT20_END_YEAR,
    });
    ext20Registered = { ok: true, seats: reg && Array.isArray(reg.seats) ? reg.seats.length : 0, edges: reg && Array.isArray(reg.edges) ? reg.edges.length : 0, entryPeriods: reg && Array.isArray(reg.entryPeriods) ? reg.entryPeriods.length : 0 };
  } catch (e) {
    ext20Registered = { ok: false, reason: 'register_failed', message: String(e && e.message ? e.message : e) };
  }
  return ext20Registered;
}
export function ext20RegisteredInfo() { return ext20Registered ? { ...ext20Registered } : { ok: false, reason: 'not_registered_yet' }; }

export function isExt20SeatId(id) {
  const k = String(id || '');
  return k.startsWith('seat.20c.') || Object.prototype.hasOwnProperty.call(ext20State.bundles, k);
}

export function ext20PresentSeatIds() { return Object.keys(ext20State.bundles); }
export function ext20PresentCount() { return ext20PresentSeatIds().length; }

/** 供壳的 entry_card 等读取的 20c pack（与 seat-adapter.getSeatPack 同形）。 */
export function getExt20Pack(seatId) {
  const sid = String(seatId || '');
  const b = ext20State.bundles[sid];
  if (!b || typeof b !== 'object') return null;
  return { seatId: sid, seat: b.seat || {}, dossier: b.dossier ?? null, objects: b, bundle: b, extension: '20c' };
}

/** 20c 席地区名（大区优先；从 seat 字段或 seatId 的 zone 段解析；取不到给“20 世纪扩展”，不编造）。 */
function regionOfExt(seat, seatId) {
  const direct = seat.auditRegion || seat.audit_region || seat.audit_region_name || seat.regionName || seat.region || seat.zoneName || seat.zone_name || seat.zone || seat.zone_ref || '';
  const zones = Array.isArray(model.zones) ? model.zones : [];
  if (direct) {
    const d = typeof direct === 'object' ? String(direct.id ?? direct.name ?? '') : String(direct);
    const z = zones.find((zz) => String(zz.id) === d || String(zz.name) === d);
    if (z) return z.auditRegion || z.name;
    if (d) return d;
  }
  const m = String(seatId || '').match(/^seat\.20c\.([a-z\-]+)\./);
  const key = m ? m[1] : '';
  if (key) {
    const z = zones.find((zz) => String(zz.id) === key || String(zz.name) === key || String(zz.raw && zz.raw.id ? zz.raw.id : '') === key);
    if (z) return z.auditRegion || z.name;
  }
  return '20 世纪扩展';
}

function periodYearOf(p, id) {
  const y = Number(p && (p.year ?? p.entryYear ?? p.entry_year ?? p.startYear ?? p.start_year));
  if (Number.isFinite(y)) return y;
  const m = String(id || '').match(/(\d{4})/);
  return m ? Number(m[1]) : null;
}

function seatMetaOf(seatId) {
  return ext20State.seatsMeta.find((s) => String(s.id) === String(seatId)) || null;
}
/** 20c 种子席 id 集合（manifest EXT20_SEAT_IDS；预留 14 席不在内，不列可玩卡）。 */
export function ext20SeedIdSet() { return new Set(ext20State.seatIds.map(String)); }

function seatBriefOf(seatId) {
  const b = ext20State.bundles[seatId];
  const s = b && b.seat && typeof b.seat === 'object' ? b.seat : {};
  const d = b && b.dossier && typeof b.dossier === 'object' ? b.dossier : {};
  const meta = seatMetaOf(seatId);
  const ey = Number(s.entry_year ?? s.entryYear ?? (meta ? meta.entryYear : undefined));
  const eyv = Number.isFinite(ey) ? ey : null;
  return {
    id: String(seatId),
    name: String(s.name || s.local_name || s.title || (meta && meta.name) || seatId),
    entryYear: eyv,
    entryPeriod: String(s.entry_period ?? s.entryPeriod ?? (meta && meta.entryPeriod) ?? '') || null,
    region: String((meta && meta.region) || '') || regionOfExt(s, seatId),
    summary: String(s.summary || s.gloss || s.position || s.one_line || (meta && meta.summary) || d.summary || d.position || ''),
    evidenceLabel: String(s.evidence_label || s.evidenceLabel || ''),
    status: meta ? (meta.status || null) : 'seed',
  };
}

/**
 * 20c 入口年段节点（入口分区用）：来自 manifest 的 EXT20_ENTRY_PERIODS；每个节点列出**已落盘**的种子席（未落盘不列假卡）。
 * 无 manifest 但有已落盘 20c 包时按 entry_year 分组（不造假）；两者都无 → 返回 []。
 * 返回 [{ id, year, label, note, seatIds(已落盘), seats:[{id,name,entryYear,entryPeriod,region,summary,evidenceLabel}] }]。
 */
export function ext20EntryPeriods() {
  const bundles = ext20State.bundles;
  const periods = [];
  const addSeatsFor = (id, year) => {
    const info = [];
    for (const sid of Object.keys(bundles)) {
      const b = bundles[sid];
      const s = b && b.seat && typeof b.seat === 'object' ? b.seat : {};
      const ep = String(s.entry_period ?? s.entryPeriod ?? '');
      const ey = Number(s.entry_year ?? s.entryYear);
      if ((ep && ep === id) || (year !== null && Number.isFinite(ey) && ey === year)) info.push(seatBriefOf(sid));
    }
    return info;
  };
  const seedSet = ext20SeedIdSet();
  for (const p of ext20State.entryPeriodsRaw) {
    if (!p || typeof p !== 'object') continue;
    const id = String(p.id ?? p.periodId ?? p.period_id ?? p.entryPeriod ?? p.entry_period ?? '');
    if (!id) continue;
    const year = periodYearOf(p, id);
    let seats = addSeatsFor(id, year);
    // manifest 显式给了该节点的席 id → 只取其中已落盘的（未落盘不列假卡）
    const rawIds = p.seatIds ?? p.seat_ids ?? p.seats ?? p.ids ?? null;
    if (Array.isArray(rawIds)) {
      const allow = new Set(rawIds.map((x) => (x && typeof x === 'object' ? String(x.id ?? x.seatId ?? '') : String(x))).filter(Boolean));
      const explicit = [...allow].filter((sid) => bundles[sid]).map(seatBriefOf);
      if (explicit.length || allow.size) seats = explicit;
    }
    // 该入口节点的元数据：种子席（manifest EXT20_SEATS ∩ EXT20_SEAT_IDS）与预留席（W8 续写，不列可玩卡）
    const metaHere = ext20State.seatsMeta.filter((m) => String(m.entryPeriod ?? '') === id || (year !== null && Number(m.entryYear) === year));
    const seedMeta = metaHere.filter((m) => seedSet.has(String(m.id)) || m.status === 'seed' || m.listGroup === '20c-seed');
    const plannedMeta = metaHere.filter((m) => !(seedSet.has(String(m.id)) || m.status === 'seed' || m.listGroup === '20c-seed'));
    const label = String(p.label || p.name || p.displayLabel || p.display_label || p.title || (year !== null ? `${year}` : id));
    periods.push({ id, year, label, note: String(p.note || p.description || p.sub || ''), seatIds: [...new Set(seats.map((s) => s.id))], seats, seedIds: seedMeta.map((m) => String(m.id)), seedPending: seedMeta.filter((m) => !bundles[String(m.id)]).map((m) => ({ id: String(m.id), name: m.name || null })), plannedCount: plannedMeta.length });
  }
  if (!periods.length) {
    const byYear = new Map();
    for (const sid of Object.keys(bundles)) {
      const s = seatBriefOf(sid);
      const key = s.entryYear !== null ? `X${s.entryYear}` : (s.entryPeriod || 'X');
      if (!byYear.has(key)) byYear.set(key, { id: key, year: s.entryYear, seats: [] });
      byYear.get(key).seats.push(s);
    }
    for (const v of [...byYear.values()].sort((a, b) => (a.year ?? 9999) - (b.year ?? 9999))) {
      periods.push({ id: v.id, year: v.year, label: v.year !== null ? `${v.year}` : v.id, note: '', seatIds: v.seats.map((s) => s.id), seats: v.seats });
    }
  }
  return periods;
}

/** 所有已落盘 20c 种子席的简要信息（入口卡用；不按“高级/进度”排序，按年段/入局年）。 */
export function ext20SeedSeats() {
  return ext20PresentSeatIds().map(seatBriefOf);
}

/** 当前会话/席位是否 20c 扩展局（伪 seat.isExt20 或 session/state.extension==='20c' 或 state.centuryExtension===true）。 */
export function isExt20Session(session, seat = null) {
  if (seat && seat.isExt20) return true;
  if (session && (session.extension === '20c' || session.contentMode === 'ext20-pack')) return true;
  const st = session && session.state;
  if (st && (st.extension === '20c' || st.centuryExtension === true)) return true;
  return false;
}

/** 扩展清单状态摘要（壳状态折叠块/页脚/入口事实句用）。 */
export function ext20StatusInfo() {
  const periods = ext20EntryPeriods();
  return {
    present: ext20PresentCount(),
    seedExpected: ext20State.seedExpected,
    planned: ext20State.planned,
    hasManifest: ext20State.entryPeriodsRaw.length > 0,
    periods: periods.length,
    periodIds: periods.map((p) => p.id),
    seatIds: ext20State.seatIds.slice(),
    nodeIds: ext20State.nodeIds.slice(),
    files: ext20State.filesPresent.slice(),
    edges: ext20State.successorEdges.length,
    meta: ext20State.meta,
  };
}

/** 20c 对象计数（真实 bundle 键数；入口卡显示）。 */
export function ext20ObjectCounts(bundle) {
  const b = bundle && typeof bundle === 'object' ? bundle : {};
  const cnt = (v) => (Array.isArray(v) ? v.length : (v && typeof v === 'object' ? Object.keys(v).length : 0));
  const pick = (keys) => { for (const k of keys) if (b[k] !== undefined) return cnt(b[k]); return 0; };
  return {
    actors: pick(['actors']), relations: pick(['relations']), institutions: pick(['institutions']), venues: pick(['venues']), traditions: pick(['traditions']), currents: pick(['currents']),
    programs: pick(['programs']), goalClusters: pick(['goalClusters']), policyTemplates: pick(['policyTemplates']), policies: pick(['policies']), obligations: pick(['obligations']), outcomes: pick(['outcomes']),
    events: Math.max(pick(['events']), pick(['eventDefs'])), nodes: Math.max(pick(['nodes']), pick(['nodeDefs'])), failureConditions: Math.max(pick(['failureConditions']), pick(['failureDefs'])),
  };
}

/**
 * 非 canonical 席位的伪 seat（供壳/局面/资料等既有视图使用）：只从真实 extension bundle 的 seat/dossier 与 seatId 解析；
 * 不补造字段（缺字段留空由壳显示占位）。返回 null 表示该席未落盘。
 */
export function ext20SeatMeta(seatId) {
  const sid = String(seatId || '');
  const b = ext20State.bundles[sid];
  if (!b || typeof b !== 'object') return null;
  const s = b.seat && typeof b.seat === 'object' ? b.seat : {};
  const d = b.dossier && typeof b.dossier === 'object' ? b.dossier : {};
  const meta = seatMetaOf(sid);
  const eyRaw = Number(s.entry_year ?? s.entryYear ?? (meta && meta.entryYear));
  const entryYear = Number.isFinite(eyRaw) ? eyRaw : null;
  const name = String(s.name || s.local_name || s.title || (meta && meta.name) || sid);
  const zoneKey = (sid.match(/^seat\.20c\.([a-z\-]+)\./) || [])[1] || '';
  const zones = Array.isArray(model.zones) ? model.zones : [];
  const zone = zones.find((zz) => String(zz.id) === zoneKey || String(zz.name) === zoneKey) || null;
  return {
    id: sid, name, isExt20: true, extension: '20c',
    entryYear,
    entryYearLabel: String(s.entry_year_label || s.entryYearLabel || (entryYear !== null ? formatYear(entryYear) : '')),
    entryPeriod: String(s.entry_period ?? s.entryPeriod ?? (meta && meta.entryPeriod) ?? ''),
    entryPeriodIds: [], period: null, periodIds: [],
    zoneName: zone ? zone.name : (zoneKey || '20 世纪扩展'),
    subregionName: String(s.subregion_name || s.subregionName || ''),
    auditRegion: String((meta && meta.region) || '') || regionOfExt(s, sid),
    summary: String(s.summary || s.gloss || s.position || s.one_line || (meta && meta.summary) || d.summary || d.core || d.position || ''),
    typeText: '20 世纪扩展席',
    evidenceLabel: String(s.evidence_label || s.evidenceLabel || '扩展席 · 独立清单（EXT20）'),
    bandId: 'EXT20', band: null,
    card: {}, cardHasContent: false,
    seat: s, dossier: d, objects: b,
  };
}

/**
 * 进入 20c 种子席：真实调用 createGameAsync({seatId, entryYear, centuryExtension:true, content:<extension bundle>, seed, worldMode})。
 * 需要真实 bundle（未落盘 → 不创建假局）；失败返回真实错误（code/reason）。
 * 默认不在失败时替换当前会话（applyOnFail=false）；直接路由保障（ensureSessionFor）时传 applyOnFail:true 以显示引擎未就绪横幅。
 */
export async function enterExt20Seat(seatId, opts = {}) {
  const sid = String(seatId || '');
  const pack = getExt20Pack(sid);
  if (!pack) return { ok: false, code: 'E_EXT20_NOT_LANDED', reason: '20c 种子席未落盘或未通过构建校验：不创建假局、不进入', session: null, usedContent: false };
  const meta = ext20SeatMeta(sid) || {};
  const entryYear = Number.isFinite(opts.entryYear) ? opts.entryYear : meta.entryYear;
  if (!Number.isFinite(entryYear)) return { ok: false, code: 'E_EXT20_ENTRY_YEAR', reason: '20c 席缺 entry_year（内容未写）：不猜入局年', session: null, usedContent: false };
  const chosenSeed = Number.isFinite(opts.seed) ? opts.seed : makeSeed();
  const modeIds = (model.worldModes || []).map((m) => m.id);
  const chosenMode = opts.mode || getChosenMode() || model.defaultWorldMode || (modeIds.length ? modeIds[0] : undefined);
  let content = null;
  try { content = JSON.parse(JSON.stringify(pack.bundle)); } catch { content = null; }
  if (!content) return { ok: false, code: 'E_EXT20_BUNDLE', reason: '20c bundle 不可序列化：不创建假局', session: null, usedContent: false };
  const callOpts = { seatId: sid, entryYear, seed: chosenSeed, centuryExtension: true, content };
  if (chosenMode) callOpts.worldMode = chosenMode;
  let result;
  try { result = await createGameSafe(callOpts); } catch (e) { result = { ok: false, code: e && e.code ? String(e.code) : 'E_EXT20_CREATE', reason: String(e && e.message ? e.message : e) }; }
  const session = {
    seatId: sid, entryYear, worldMode: chosenMode ?? null, seed: chosenSeed,
    state: result.ok ? result.state : null,
    engineError: result.ok ? null : { code: result.code ?? null, reason: result.reason ?? '内核未就绪' },
    contentMode: 'ext20-pack', extension: '20c', save: null,
  };
  if (result.ok) { try { session.save = serializeState(result.state); } catch { /* ignore */ } }
  if (result.ok || opts.applyOnFail === true) { setSession(session); persistSession(); }
  return { session, ok: result.ok === true, error: session.engineError, usedContent: true };
}
