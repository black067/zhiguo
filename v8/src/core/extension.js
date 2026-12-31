/**
 * W7 世纪扩展（20c）注册/元数据/内容加载（内核扩展模块；不改 canonical）。
 *
 * 设计：
 *  - 20c 席位 id 前缀 `seat.20c.`，**不在 canonical SEATS 中**（canonical 120/100/80 冻结不动）；
 *    席位元数据（entryYear/entryYears/entryPeriod(s)/areaId/subregionIds/name/summary）来自：
 *      ① createGame 选项 `extension`（描述对象）；② `registerExtension(desc)`；③ `ensureExtension('20c')`（async 动态 import
 *      data 侧 `content/extension/20c/manifest.js`）；④ `content` bundle 的 `seat` 字段（引擎自动窥视，UI 直接传 bundle 即可）。
 *  - 扩展描述（normalizeExtension 接受别名）：
 *      { id:'20c', seats:[{id,name,entryYear?,entryYears?,entryPeriod?/entryPeriods?,areaId?,subregionIds?,...}],
 *        entryPeriods:[{id:'X1914',year:1914,label?},...]（别名 EXT20_ENTRY_PERIODS/EXT_ENTRY_PERIODS；省略则由 entryYears 派生）,
 *        bands?:{id:'EXT20',startYear?,endYear?,periodYears?}, terminalYear?:2000,
 *        loadContent?: async ({seatId, entryYear, seat}) => bundle|{ok,bundle} }
 *  - manifest.js 兼容：`EXT20_SEATS`/`seats`/`EXT_SEATS`、`EXT20_ENTRY_PERIODS`/`EXT_ENTRY_PERIODS`、`loadExtensionSeatContent(seatId, entryYear)`
 *    （按函数 arity 适配：≥2 视为位置参数，≤1 视为 info 对象）/`loadContent`/`loadExtensionContent`。
 *  - 20c 局终年 2000、bands 含 EXT20（1900–2000，5 年拍）；主盘席默认 1900、bands 仍 B0–B5（本模块不改主盘）。
 *  - W7 **不**把 20c 接入 AI 世界/继任边/网络（W8+）。
 */

import { CoreError } from './errors.js';
import { normalizeSeat } from './canonical.js';

const EXT_SEAT_PREFIX = 'seat.20c.';
const EXTENSION_IDS = ['20c'];

/** @param {any} obj @param {string[]} keys */
function first(obj, keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const k of keys) {
    const v = obj[k];
    if (v !== undefined && v !== null) return v;
  }
  return undefined;
}

/** 是否 20c 扩展席位 id（前缀）。 @param {any} seatId */
export function isExtensionSeatId(seatId) {
  return typeof seatId === 'string' && seatId.startsWith(EXT_SEAT_PREFIX);
}

/** 20c 扩展席 id 前缀常量。 */
export const EXTENSION_SEAT_PREFIX = EXT_SEAT_PREFIX;

/**
 * 归一化扩展入局期（X…；独立于 canonical E0–E9）。
 * 接受：字符串 'X1914' / 数字 1914 / {id:'X1914', year:1914, index?, label?} / {entryPeriod, entry_year}；省略 → 由 seat entryYears 派生 X<year>。
 * 返回按 year 升序；index = 扩展期 0 基序号（显式 index 优先）。
 */
function normalizeExtensionEntryPeriods(raw, seats) {
  const rawEps = first(raw, ['entryPeriods', 'entry_periods', 'EXT20_ENTRY_PERIODS', 'EXT_ENTRY_PERIODS', 'EXT_ENTRY_YEARS', 'entries']);
  /** @type {Array<{id:string, year:number, index?:number, label?:string}>} */
  const out = [];
  const take = (e) => {
    if (e === undefined || e === null) return;
    if (typeof e === 'number' && Number.isFinite(e)) {
      out.push({ id: `X${e}`, year: e });
      return;
    }
    if (typeof e === 'string' && e) {
      const m = /^X?(-?\d+)$/.exec(e.trim());
      if (m) out.push({ id: e.trim().startsWith('X') ? e.trim() : `X${e.trim()}`, year: Number(m[1]) });
      return;
    }
    if (typeof e === 'object' && !Array.isArray(e)) {
      const idRaw = first(e, ['id', 'entryPeriod', 'entry_period', 'code', 'key']);
      const yearRaw = first(e, ['year', 'entryYear', 'entry_year', 'anchorYear', 'anchor_year', 'startYear', 'start_year']);
      let year = typeof yearRaw === 'number' && Number.isFinite(yearRaw) ? yearRaw : typeof yearRaw === 'string' && Number.isFinite(Number(yearRaw)) ? Number(yearRaw) : undefined;
      let id = typeof idRaw === 'string' && idRaw ? idRaw : undefined;
      if (year === undefined && id) {
        const m = /^X?(-?\d+)$/.exec(id);
        if (m) year = Number(m[1]);
      }
      if (year === undefined) return;
      if (!id) id = `X${year}`;
      const idxRaw = first(e, ['index', 'order']);
      const label = first(e, ['label', 'name']);
      out.push({ id, year, ...(typeof idxRaw === 'number' && Number.isFinite(idxRaw) ? { index: Math.floor(idxRaw) } : {}), ...(typeof label === 'string' ? { label } : {}) });
    }
  };
  if (Array.isArray(rawEps)) for (const e of rawEps) take(e);
  if (out.length === 0) {
    const years = new Set();
    for (const s of seats) for (const y of s.entryOptionsYears ?? []) years.add(y);
    for (const y of [...years].sort((a, b) => a - b)) out.push({ id: `X${y}`, year: y });
  }
  // 去重（同 id 保留首个）并按 year 排序；index 缺省 = 排序后位置（0 基）
  const seen = new Set();
  const dedup = out.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true))).sort((a, b) => a.year - b.year || String(a.id).localeCompare(String(b.id)));
  return dedup.map((p, i) => ({ id: p.id, year: p.year, index: typeof p.index === 'number' ? p.index : i, ...(p.label ? { label: p.label } : {}) }));
}

/** 适配 manifest loader：`loadExtensionSeatContent(seatId, entryYear)`（位置参数，arity≥2）或 `fn(info)`。 */
function adaptManifestLoader(mod) {
  const names = ['loadContent', 'loadExtensionSeatContent', 'loadExtensionContent', 'loadSeatContent'];
  for (const name of names) {
    const fn = mod[name];
    if (typeof fn !== 'function') continue;
    if (name === 'loadExtensionSeatContent' && fn.length >= 2) {
      return async (info) => fn(info.seatId, info.entryYear);
    }
    return async (info) => fn(info);
  }
  return null;
}

/**
 * 归一化 20c 继任/换席边（独立于 canonical 480 边）：EXT20_SUCCESSOR_EDGES / successorEdges / edges。
 * 边接受字段：{edgeId|id, from|fromSeatId, to|toSeatId|toId, year, kind|edgeKind, label, certainty, conditions,
 *   evidenceStatus, evidence|evidence_refs, disputes, note, status}；from/to 用完整 seatId；toType 固定 seat。
 */
function normalizeExtensionEdges(raw) {
  const rawEdges = first(raw, ['EXT20_SUCCESSOR_EDGES', 'successorEdges', 'successor_edges', 'EXT20_EDGES', 'edges']);
  /** @type {any[]} */
  const list = Array.isArray(rawEdges) ? rawEdges : rawEdges && typeof rawEdges === 'object' ? Object.values(rawEdges) : [];
  const out = [];
  const seen = new Set();
  let anon = 0;
  for (const e of list) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) continue;
    const fromSeatId = first(e, ['fromSeatId', 'from_seat_id', 'from', 'fromSeat', 'from_seat']) ?? null;
    const toRaw = first(e, ['toSeatId', 'to_seat_id', 'toSeat', 'to_seat', 'to', 'toId', 'to_id']) ?? null;
    const toSeatId = typeof toRaw === 'string' ? toRaw : toRaw && typeof toRaw === 'object' ? first(toRaw, ['id', 'seatId', 'seat_id']) ?? null : null;
    let id = first(e, ['edgeId', 'edge_id', 'id']) ?? `edge.20c.${anon++}`;
    if (typeof id !== 'string' || !id) id = `edge.20c.${anon++}`;
    if (seen.has(id)) id = `${id}.${anon++}`;
    seen.add(id);
    const yearRaw = first(e, ['year', 'year_of', 'edgeYear']);
    const year = typeof yearRaw === 'number' && Number.isFinite(yearRaw) ? yearRaw : typeof yearRaw === 'string' && yearRaw.trim() !== '' && Number.isFinite(Number(yearRaw)) ? Number(yearRaw) : null;
    const kindRaw = first(e, ['edgeKind', 'edge_kind', 'kind']) ?? 'succession';
    const labelRaw = first(e, ['label', 'name', 'title']);
    const certaintyRaw = first(e, ['certainty', 'confidence']);
    const evidenceStatusRaw = first(e, ['evidenceStatus', 'evidence_status']);
    const conditionsRaw = first(e, ['conditions', 'requires', 'appears_if']);
    const evidenceRaw = first(e, ['evidence', 'evidence_refs', 'evidenceRefs', 'sources']);
    const disputesRaw = first(e, ['disputes']);
    const noteRaw = first(e, ['note', 'notes', 'summary']);
    out.push({
      id,
      edgeId: id,
      fromSeatId,
      from: fromSeatId,
      toSeatId,
      to: toSeatId,
      toId: toSeatId,
      toType: 'seat',
      year,
      kind: typeof kindRaw === 'string' ? kindRaw : 'succession',
      edgeKind: typeof kindRaw === 'string' ? kindRaw : 'succession',
      label: typeof labelRaw === 'string' ? labelRaw : null,
      toName: first(e, ['toName', 'toSeatName', 'to_name']),
      yearLabel: first(e, ['yearLabel', 'year_label']),
      certainty: typeof certaintyRaw === 'string' || typeof certaintyRaw === 'number' ? certaintyRaw : null,
      conditions: conditionsRaw === undefined || conditionsRaw === null ? [] : Array.isArray(conditionsRaw) ? conditionsRaw : [conditionsRaw],
      evidenceStatus: typeof evidenceStatusRaw === 'string' ? evidenceStatusRaw : null,
      evidence: evidenceRaw === undefined || evidenceRaw === null ? [] : Array.isArray(evidenceRaw) ? evidenceRaw : [evidenceRaw],
      disputes: disputesRaw === undefined || disputesRaw === null ? [] : Array.isArray(disputesRaw) ? disputesRaw : [disputesRaw],
      note: typeof noteRaw === 'string' ? noteRaw : null,
      status: typeof e.status === 'string' ? e.status : '20c_working',
      weight: e.weight ?? null,
      extension: '20c',
    });
  }
  return out;
}

/**
 * 归一化一个扩展描述/模块命名空间为内部形状。
 * @param {any} raw @param {{id?:string}} [options]
 */
export function normalizeExtension(raw, options = {}) {
  if (!raw || typeof raw !== 'object') throw new CoreError('E_EXTENSION_INVALID', '扩展描述必须是对象/module namespace');
  const mod = raw.default && typeof raw.default === 'object' && !Array.isArray(raw.default) ? { ...raw, ...raw.default } : raw;
  const id = String(first(mod, ['id', 'extensionId', 'extension_id', 'extension']) ?? options.id ?? '20c');
  const rawSeats = first(mod, ['seats', 'SEATS', 'EXT20_SEATS', 'EXT_SEATS', 'EXT20_SEAT_LIST', 'seatList']);
  /** @type {any[]} */
  let seats = [];
  if (Array.isArray(rawSeats)) {
    seats = rawSeats.map((s) => normalizeSeat(s, s && typeof s === 'object' ? s.id : undefined));
  } else if (rawSeats && typeof rawSeats === 'object') {
    seats = Object.entries(rawSeats).map(([k, v]) => normalizeSeat(v, k));
  }
  for (const s of seats) {
    if (!s.name || s.name === s.id) s.name = s.raw?.name ?? s.raw?.title ?? s.id;
  }
  const entryPeriods = normalizeExtensionEntryPeriods(mod, seats);
  /** @type {Record<string, any>} */
  const seatById = {};
  for (const s of seats) seatById[s.id] = s;
  const bandsRaw = first(mod, ['bands', 'BANDS', 'EXT20_BANDS', 'EXT_BANDS']);
  const bands = bandsRaw && typeof bandsRaw === 'object' && !Array.isArray(bandsRaw) ? bandsRaw : Array.isArray(bandsRaw) && bandsRaw[0] && typeof bandsRaw[0] === 'object' ? bandsRaw[0] : null;
  const termRaw = first(mod, ['terminalYear', 'terminal_year', 'endYear', 'end_year', 'EXT20_END_YEAR']);
  const terminalYear = typeof termRaw === 'number' && Number.isFinite(termRaw) ? termRaw : 2000;
  // 已注册描述（含 loadContent 函数）直接使用；manifest 模块按别名适配
  let loadContent = null;
  if (typeof mod.loadContent === 'function') loadContent = async (info) => mod.loadContent(info);
  else loadContent = adaptManifestLoader(mod);
  const edges = normalizeExtensionEdges(mod);
  return {
    id,
    extension: id,
    seats,
    seatById,
    entryPeriods,
    bands,
    terminalYear,
    loadContent,
    edges,
    source: raw,
  };
}

/** @type {Map<string, any>} */
let registry = new Map();
/** @type {null | ((info:any)=>any)} */
let extLoader = null;

/**
 * 注册一个扩展（同步）；同 id 覆盖。返回归一化结果。
 * @param {any} raw
 */
export function registerExtension(raw) {
  const ext = raw && raw.seatById && raw.entryPeriods && raw.extension ? raw : normalizeExtension(raw);
  registry.set(ext.id, ext);
  return ext;
}

/** @param {string} [id] @returns {any|null} */
export function getRegisteredExtension(id = '20c') {
  return registry.get(id) ?? null;
}

/** 清空已注册扩展与扩展 loader（测试/重开）。 */
export function resetExtensions() {
  registry = new Map();
  extLoader = null;
}

/** 列出已注册扩展（只读摘要）。 */
export function listExtensions() {
  return [...registry.values()].map((e) => ({
    id: e.id,
    seats: e.seats.map((s) => s.id),
    entryPeriods: e.entryPeriods.map((p) => ({ ...p })),
    terminalYear: e.terminalYear,
    hasLoader: typeof e.loadContent === 'function',
    edgeCount: Array.isArray(e.edges) ? e.edges.length : 0,
  }));
}

/**
 * 注册扩展内容加载器（给 `createGameAsync({content:'auto'|'ext20c'})` 的 20c 分支使用；不依赖 manifest 文件）。
 * loader 形状：async ({seatId, entryYear, seat, extension}) => bundle | {ok, bundle} | null
 * @param {null|Function} fn
 */
export function setExtensionContentLoader(fn) {
  if (fn !== null && fn !== undefined && typeof fn !== 'function') {
    throw new CoreError('E_CONTENT_LOADER', 'setExtensionContentLoader 需要函数或 null');
  }
  extLoader = fn ?? null;
}

/** @returns {null|Function} */
export function getExtensionContentLoader() {
  return extLoader;
}

/**
 * 确保某扩展已注册：已注册直接返回；否则动态 import data 侧 manifest（仅 '20c' 已知路径）。
 * 注意：动态 import 用变量说明符，避免打包器在 manifest 未落盘时静态解析失败；构建期建议 UI 直接传 bundle 或 registerExtension。
 * @param {string} [id] @returns {Promise<any>}
 */
export async function ensureExtension(id = '20c') {
  if (registry.has(id)) return registry.get(id);
  if (!EXTENSION_IDS.includes(id)) {
    throw new CoreError('E_EXTENSION_UNKNOWN', `未知扩展：${id}（当前仅支持 ${EXTENSION_IDS.join(' / ')}）`, { known: EXTENSION_IDS });
  }
  const spec = '../content/extension/20c/manifest.js';
  const specLoader = '../content/extension/20c/loader.js';
  const specEdges = '../content/extension/20c/edges.js';
  let mod;
  try {
    mod = await import(spec);
  } catch (err) {
    throw new CoreError(
      'E_EXTENSION_UNAVAILABLE',
      `20c 扩展数据不可用：无法加载 content/extension/20c/manifest.js（${err && err.message ? err.message : String(err)}）。可改用 content:<bundle>，或先 registerExtension(desc)/setExtensionContentLoader(fn)。`,
    );
  }
  // manifest 为纯数据（浏览器/打包可直接 import）；loader 为 Node 侧（loader.js）。两者合并后注册；去掉各自 default 以免 runtime 对象混入元数据解析。
  const stripDefault = (m) => {
    if (!m || typeof m !== 'object') return {};
    const out = {};
    for (const [k, v] of Object.entries(m)) if (k !== 'default') out[k] = v;
    return out;
  };
  let merged = { ...stripDefault(mod), id: '20c' };
  try {
    const lm = await import(specLoader);
    merged = { ...merged, ...stripDefault(lm) };
  } catch {
    /* 只有 manifest 也可（无 loader 时 content:'auto' 会回退通用 contentLoader） */
  }
  try {
    const em = await import(specEdges);
    merged = { ...merged, ...stripDefault(em) };
  } catch {
    /* edges.js 尚未落盘：扩展描述仍可注册（edges 为空数组） */
  }
  try {
    return registerExtension(merged);
  } catch (err) {
    if (err instanceof CoreError) throw err;
    throw new CoreError('E_EXTENSION_INVALID', `20c manifest 归一化失败：${err && err.message ? err.message : String(err)}`);
  }
}

/**
 * 从 content bundle 窥视 20c 席位元数据（UI 直接传 bundle 时无需先注册扩展）。
 * 识别 `content.bundle` / `content.seat`（seat packs 形状：{seat:{id,name,entry_year|entry_year s,entry_period,areaId?,subregionIds?}, objects…}）。
 * @param {any} content @param {string} seatId @param {string} [id]
 */
export function extensionFromBundle(content, seatId, id = '20c') {
  if (!content || typeof content !== 'object' || Array.isArray(content)) return null;
  const raw = content.bundle && typeof content.bundle === 'object' && !Array.isArray(content.bundle) ? content.bundle : content;
  const s = raw && typeof raw === 'object' ? raw.seat ?? raw.seatMeta ?? null : null;
  if (!s || typeof s !== 'object' || Array.isArray(s)) return null;
  if (typeof s.id === 'string' && seatId && s.id !== seatId) return null;
  const seat = { ...s };
  if (seat.entryYears === undefined && Array.isArray(seat.entry_years)) seat.entryYears = seat.entry_years;
  if (seat.entryYear === undefined && typeof seat.entry_year === 'number') seat.entryYear = seat.entry_year;
  if (seat.entryPeriod === undefined && typeof seat.entry_period === 'string') seat.entryPeriod = seat.entry_period;
  const eps = raw.entryPeriods ?? raw.EXT20_ENTRY_PERIODS ?? raw.EXT_ENTRY_PERIODS ?? raw.entry_periods ?? null;
  return { id, seats: [seat], ...(eps ? { entryPeriods: eps } : {}), ...(typeof raw.terminalYear === 'number' ? { terminalYear: raw.terminalYear } : {}) };
}

/**
 * 为一局 20c state 加载内容（createGameAsync content:'auto'|'ext20c' 用）。
 * 顺序：setExtensionContentLoader(fn) → 已注册扩展/ensureExtension 的 loadContent → null（由 state.js 决定回退 generic loader）。
 * @param {any} state
 * @returns {Promise<{bundle:any, source:string}|null>}
 */
export async function loadExtensionContentForState(state) {
  const info = { seatId: state.seatId, entryYear: state.entryYear, seat: state.seat, extension: state.extension ?? '20c', centuryExtension: true };
  if (typeof extLoader === 'function') {
    const res = await extLoader(info);
    if (res !== null && res !== undefined) return { bundle: res, source: 'extension_loader' };
  }
  const ext = registry.get('20c');
  if (ext && typeof ext.loadContent === 'function') {
    const res = await ext.loadContent(info);
    if (res !== null && res !== undefined) return { bundle: res, source: 'extension_manifest' };
  }
  return null;
}

/**
 * W8：为任意 20c 目标席加载内容（继任/换席 succeedToAsync 用）。
 * loader 顺序：setExtensionContentLoader(fn) → 显式 extDesc/已注册扩展的 loadContent。
 * @param {string} seatId @param {number} entryYear @param {any} [extArg] @returns {Promise<{bundle:any, source:string}|null>}
 */
export async function loadExtensionContentForSeat(seatId, entryYear, extArg = undefined) {
  let ext = extArg ?? null;
  if (ext && !(ext.seatById && ext.entryPeriods)) {
    try {
      ext = normalizeExtension(ext);
    } catch {
      ext = null;
    }
  }
  if (!ext && registry.size === 0) {
    try {
      await ensureExtension('20c');
    } catch {
      /* ensure 失败不抛：留给调用方决定 target_content_required */
    }
  }
  const e = ext ?? registry.get('20c') ?? null;
  const info = { seatId, entryYear, seat: e && e.seatById ? e.seatById[seatId] ?? null : null, extension: '20c', centuryExtension: true };
  if (typeof extLoader === 'function') {
    const res = await extLoader(info);
    if (res !== null && res !== undefined) return { bundle: res, source: 'extension_loader' };
  }
  if (e && typeof e.loadContent === 'function') {
    const res = await e.loadContent(info);
    if (res !== null && res !== undefined) return { bundle: res, source: 'extension_manifest' };
  }
  return null;
}
