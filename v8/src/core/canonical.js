/**
 * canonical 适配器：把 `v8/src/content/canonical/index.js` 的导出（号表唯一权威）
 * 归一化为内核使用的形状。**不修改 canonical**；对字段别名做防御式读取。
 *
 * canonical 未落盘时的用法（测试/工具）：
 *   registerCanonical(fixture)              // 注入一个测试夹具（形状见下）
 *   createGame({ seatId, canonical: fixture })
 * 默认运行时：
 *   await ensureCanonical()                 // 动态 import canonical/index.js 并注册
 *   createGame({ seatId, ... })
 *
 * 期望的 canonical 导出（可缺省，缺省时内建兜底）：
 *   SEATS（数组；或 id→seat 映射）每项含 id/name/entryYear/entryOptions?[{year,bandId}]/areaId/subregionIds/...
 *   ERA_BANDS（含 startYear/endYear/turnYears|periodYears）  ENTRY_PERIODS  WORLD_MODES  OP_ZONES|AREAS  SUBREGIONS
 *   WORLD_META（含 timeline{startYear,mainEndYear,extension{startYear,endYear}}）
 *   getSeatById(id)
 */

import { CoreError } from './errors.js';
import {
  ERA_BANDS,
  ENTRY_PERIODS,
  WORLD_MODE_IDS,
  EXTENSION_BAND,
  MAIN_END_YEAR,
  EXTENSION_END_YEAR,
  WORLD_START_YEAR,
} from './constants.js';

/** @template T @param {any} obj @param {string[]} keys @returns {T|undefined} */
function first(obj, keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const k of keys) {
    const v = obj[k];
    if (v !== undefined && v !== null) return v;
  }
  return undefined;
}

/** @param {any} v @returns {number|undefined} */
function num(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
  return undefined;
}

/** 把字符串/数字/带 id 的对象转成 id 字符串。 @param {any} v @returns {string|undefined} */
function idOf(v) {
  if (v === undefined || v === null) return undefined;
  if (typeof v === 'string') return v.length ? v : undefined;
  if (typeof v === 'number' && Number.isFinite(v)) return String(v);
  if (typeof v === 'object') {
    const inner = first(v, ['id', 'key', 'code', 'bandId', 'band_id', 'areaId', 'area_id', 'seatId', 'seat_id', 'entryPeriod', 'entry_period_id', 'periodId', 'name', 'label']);
    return idOf(inner);
  }
  return undefined;
}

/** 把本地化文本（字符串或 {locale: text}）取成字符串。 @param {any} v @returns {string|undefined} */
function textOf(v) {
  if (v === undefined || v === null) return undefined;
  if (typeof v === 'string') return v.length ? v : undefined;
  if (typeof v === 'object') {
    const inner = first(v, ['zh-Hans', 'zh_CN', 'zh-CN', 'zh', 'default', 'en', 'label', 'name', 'title', 'text']);
    if (inner !== undefined) return textOf(inner);
    const vals = Object.values(v);
    return vals.length ? textOf(vals[0]) : undefined;
  }
  return String(v);
}

/** @param {ReadonlyArray<number>|undefined} xs */
function uniqStrings(xs) {
  if (!Array.isArray(xs)) return [];
  const out = [];
  for (const x of xs) {
    const s = idOf(x);
    if (s !== undefined && !out.includes(s)) out.push(s);
  }
  return out;
}

/**
 * 归一化年代档（主盘档）。失败时退回内建（与终稿数字一致）。
 * @param {any} raw
 * @param {any} timeline
 */
function normalizeBands(raw, timeline) {
  const rawBands = first(raw, ['ERA_BANDS', 'eraBands', 'era_bands', 'bands']);
  let parsed = null;
  if (Array.isArray(rawBands) && rawBands.length > 0) {
    const tmp = [];
    let ok = true;
    for (const b of rawBands) {
      const id = idOf(first(b, ['id', 'bandId', 'band_id', 'code', 'key']));
      const startYear = num(first(b, ['startYear', 'start_year', 'start', 'from', 'yearStart', 'year_start']));
      const endYear = num(first(b, ['endYear', 'end_year', 'end', 'to', 'yearEnd', 'year_end']));
      const periodYears = num(first(b, ['periodYears', 'period_years', 'turnYears', 'turn_years', 'beatYears', 'beat_years', 'periodLength', 'period_length', 'yearsPerPeriod', 'years_per_period']));
      if (!id || startYear === undefined || endYear === undefined || !(periodYears > 0) || endYear <= startYear) {
        ok = false;
        break;
      }
      tmp.push({ id, name: textOf(first(b, ['name', 'label', 'title'])) ?? id, startYear, endYear, periodYears });
    }
    if (ok && tmp.length > 0) {
      tmp.sort((a, b) => a.startYear - b.startYear);
      parsed = tmp;
    }
  }
  const parsedBaseEnd = parsed && parsed.length ? Math.max(...parsed.map((b) => b.endYear)) : undefined;
  const mainEndYear = num(first(timeline, ['mainEndYear', 'main_end_year'])) ?? parsedBaseEnd ?? MAIN_END_YEAR;
  let base;
  let extensionBand = { ...EXTENSION_BAND };
  if (parsed) {
    const extCandidate = parsed.find((b) => b.startYear >= mainEndYear);
    base = parsed.filter((b) => b.startYear < mainEndYear);
    if (extCandidate) extensionBand = { ...extCandidate, extension: true };
  } else {
    base = ERA_BANDS.map((b) => ({ ...b }));
  }
  const extMeta = first(timeline, ['extension']) ?? {};
  const extEndYear = num(first(extMeta, ['endYear', 'end_year'])) ?? extensionBand.endYear ?? EXTENSION_END_YEAR;
  const extStartYear = num(first(extMeta, ['startYear', 'start_year'])) ?? 1914;
  extensionBand = {
    id: extensionBand.id ?? 'EXT20',
    name: extensionBand.name ?? '20 世纪（完整设计扩展包）',
    startYear: mainEndYear, // 时间轴连续：扩展档从主终年起算（1914 只是包内节点起点）
    endYear: extEndYear,
    periodYears: extensionBand.periodYears ?? 5,
    extension: true,
    packStartYear: extStartYear,
  };
  // 若主盘档不足以覆盖 mainEndYear–? 保持 canonical 原样；仅保证至少一档。
  if (base.length === 0) base = ERA_BANDS.map((b) => ({ ...b }));
  return { baseBands: base, extensionBand, mainEndYear, extensionPackStartYear: extStartYear, extensionEndYear: extEndYear };
}

/**
 * @param {any} raw
 */
function normalizeEntryPeriods(raw) {
  const rawEps = first(raw, ['ENTRY_PERIODS', 'entryPeriods', 'entry_periods', 'ENTRY_YEARS']);
  const builtin = ENTRY_PERIODS.map((e) => ({ ...e }));
  if (!Array.isArray(rawEps) || rawEps.length === 0) return builtin;
  const out = [];
  let ok = true;
  for (let i = 0; i < rawEps.length; i++) {
    const e = rawEps[i];
    if (typeof e === 'string' || typeof e === 'number') {
      const id = String(e);
      const idx = /^E(\d+)$/.exec(id) ? Number(id.slice(1)) : i;
      const year = builtin.find((b) => b.id === id)?.year;
      if (year === undefined) {
        ok = false;
        break;
      }
      out.push({ id, index: idx, year });
      continue;
    }
    const id = idOf(first(e, ['id', 'entryId', 'entry_id', 'entryPeriod', 'code', 'key']));
    const year = num(first(e, ['year', 'entryYear', 'entry_year', 'anchorYear', 'anchor_year', 'startYear', 'start_year']));
    if (!id || year === undefined) {
      ok = false;
      break;
    }
    const idx = num(first(e, ['index', 'order'])) ?? (/^E(\d+)$/.exec(id) ? Number(id.slice(1)) : i);
    out.push({ id, index: idx, year, ...(first(e, ['label', 'name']) !== undefined ? { label: textOf(first(e, ['label', 'name'])) } : {}) });
  }
  if (!ok || out.length === 0) return builtin;
  out.sort((a, b) => a.index - b.index || a.year - b.year);
  return out;
}

/** @param {any} raw */
function normalizeWorldModes(raw) {
  const rawModes = first(raw, ['WORLD_MODES', 'worldModes', 'world_modes']);
  const ids = [];
  if (Array.isArray(rawModes)) {
    for (const m of rawModes) {
      const id = idOf(m);
      if (id) ids.push(id);
    }
  } else if (rawModes && typeof rawModes === 'object') {
    for (const [k, v] of Object.entries(rawModes)) {
      const id = idOf(v) ?? k;
      if (id) ids.push(id);
    }
  }
  // 设计固定的三案始终允许；canonical 若列出则取交集校验（缺省用内建）。
  const fromCanonical = ids.filter((id) => WORLD_MODE_IDS.includes(id));
  return fromCanonical.length ? fromCanonical : [...WORLD_MODE_IDS];
}

/** @param {any} raw @returns {Array<{id:string,name:string,subregionIds:string[]}>} */
function normalizeAreas(raw) {
  const rawAreas = first(raw, ['OP_ZONES', 'opZones', 'op_zones', 'AREAS', 'areas', 'CONTENT_AREAS', 'contentAreas']);
  const out = [];
  const pushArea = (a, key) => {
    const id = idOf(first(a, ['id', 'areaId', 'area_id', 'code', 'key'])) ?? (typeof key === 'string' ? key : undefined);
    if (!id) return;
    out.push({
      id,
      name: textOf(first(a, ['name', 'label', 'title'])) ?? id,
      subregionIds: uniqStrings([
        ...(Array.isArray(first(a, ['subregionIds', 'subregion_ids', 'subregions'])) ? first(a, ['subregionIds', 'subregion_ids', 'subregions']) : []),
        ...(Array.isArray(first(a, ['subregions'])) ? [] : []),
      ]),
    });
  };
  if (Array.isArray(rawAreas)) {
    for (const a of rawAreas) pushArea(a);
  } else if (rawAreas && typeof rawAreas === 'object') {
    for (const [k, v] of Object.entries(rawAreas)) pushArea(v, k);
  }
  // 去重
  const seen = new Set();
  return out.filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)));
}

/** @param {any} raw @returns {Array<{id:string,name:string,areaId:string|undefined}>} */
function normalizeSubregions(raw) {
  const rawSubs = first(raw, ['SUBREGIONS', 'subregions', 'sub_regions', 'SUB_REGIONS']);
  const out = [];
  const pushSub = (s, key) => {
    const id = idOf(first(s, ['id', 'subregionId', 'subregion_id', 'code', 'key'])) ?? (typeof key === 'string' ? key : undefined);
    if (!id) return;
    out.push({
      id,
      name: textOf(first(s, ['name', 'label', 'title'])) ?? id,
      areaId: idOf(first(s, ['areaId', 'area_id', 'area', 'opZoneId', 'op_zone_id', 'zoneId', 'zone_id'])),
    });
  };
  if (Array.isArray(rawSubs)) {
    for (const s of rawSubs) pushSub(s);
  } else if (rawSubs && typeof rawSubs === 'object') {
    for (const [k, v] of Object.entries(rawSubs)) pushSub(v, k);
  }
  const seen = new Set();
  return out.filter((s) => (seen.has(s.id) ? false : (seen.add(s.id), true)));
}

/**
 * 归一化单个席位（canonical 形状为主，兼容常见别名）。
 * @param {any} rawSeat
 * @param {string|undefined} key
 */
export function normalizeSeat(rawSeat, key = undefined) {
  const s = rawSeat && typeof rawSeat === 'object' ? rawSeat : {};
  const id = String(idOf(first(s, ['id', 'seatId', 'seat_id', 'code', 'key'])) ?? key ?? '');
  if (!id) throw new CoreError('E_CANONICAL_INVALID', 'canonical 席位缺少 id');
  const name = textOf(first(s, ['name', 'displayName', 'display_name', 'title', 'label', 'zh'])) ?? id;
  const entryYear = num(first(s, ['entryYear', 'entry_year', 'startYear', 'start_year', 'year']));
  const rawOpts = first(s, ['entryOptions', 'entry_options', 'entryYears', 'entry_years']);
  /** @type {Array<{year:number,label?:string,bandId?:string}>} */
  let entryOptions = [];
  if (Array.isArray(rawOpts)) {
    for (const o of rawOpts) {
      const y = typeof o === 'number' ? o : num(first(o, ['year', 'entryYear', 'entry_year']));
      if (y !== undefined) {
        entryOptions.push({
          year: y,
          ...(first(o, ['label']) !== undefined ? { label: textOf(first(o, ['label'])) } : {}),
          ...(idOf(first(o, ['bandId', 'band_id', 'band'])) !== undefined ? { bandId: idOf(first(o, ['bandId', 'band_id', 'band'])) } : {}),
        });
      }
    }
  }
  if (entryOptions.length === 0 && entryYear !== undefined) entryOptions = [{ year: entryYear }];
  const defaultEntryYear = entryYear ?? entryOptions[0]?.year;
  const areaId = idOf(first(s, ['areaId', 'area_id', 'area', 'opZoneId', 'op_zone_id', 'opZone', 'zoneId', 'zone_id']));
  const areaName = textOf(first(s, ['areaName', 'area_name']));
  let sub = first(s, ['subregionIds', 'subregion_ids', 'subregions', 'subregionRefs', 'subregion_refs', 'subregionId', 'subregion_id', 'subregion']);
  if (sub === undefined) sub = [];
  if (!Array.isArray(sub)) sub = [sub];
  const subregionIds = uniqStrings(sub);
  const entryPeriods = uniqStrings(first(s, ['entryPeriods', 'entry_periods', 'entryPeriod', 'entry_period']));
  const entryOptionsYears = [...new Set(entryOptions.map((o) => o.year))].sort((a, b) => a - b);
  const bandId = idOf(first(s, ['bandId', 'band_id', 'band', 'eraBand', 'era_band']));
  return {
    id,
    name,
    entryYear: defaultEntryYear,
    entryOptions,
    entryOptionsYears,
    entryPeriods,
    bandId,
    areaId,
    areaName,
    subregionIds,
    type: textOf(first(s, ['type', 'typeLabel', 'type_label'])) ?? null,
    summary: textOf(first(s, ['summary', 'blurb', 'description'])) ?? null,
    listGroup: first(s, ['listGroup', 'list_group']) ?? null,
    raw: s,
  };
}

/**
 * 归一化 canonical 模块/夹具为内核形状。
 * @param {any} raw module namespace 或普通对象
 */
export function normalizeCanonical(raw) {
  if (!raw || typeof raw !== 'object') throw new CoreError('E_CANONICAL_INVALID', 'canonical 必须是对象/module namespace');
  const meta = first(raw, ['WORLD_META', 'worldMeta', 'meta', 'WORLD']) ?? {};
  const timeline = first(meta, ['timeline']) ?? {};
  const bands = normalizeBands(raw, timeline);
  const entryPeriods = normalizeEntryPeriods(raw);
  const worldModes = normalizeWorldModes(raw);
  const areas = normalizeAreas(raw);
  const subregions = normalizeSubregions(raw);
  const rawSeats = first(raw, ['SEATS', 'seats', 'PLAYABLE_SEATS', 'playableSeats']);
  /** @type {any[]} */
  let seats = [];
  if (Array.isArray(rawSeats)) {
    seats = rawSeats.map((s) => normalizeSeat(s));
  } else if (rawSeats && typeof rawSeats === 'object') {
    seats = Object.entries(rawSeats).map(([k, v]) => normalizeSeat(v, k));
  }
  /** @type {Record<string, any>} */
  const seatById = {};
  for (const s of seats) seatById[s.id] = s;
  const canonicalVersion =
    textOf(first(meta, ['version', 'canonicalVersion', 'canonical_version', 'schemaVersion'])) ??
    textOf(first(raw, ['CANONICAL_VERSION', 'VERSION'])) ??
    null;
  return {
    raw,
    meta,
    timeline: {
      startYear: num(first(timeline, ['startYear', 'start_year'])) ?? WORLD_START_YEAR,
      mainEndYear: bands.mainEndYear,
      extension: { startYear: bands.extensionPackStartYear, endYear: bands.extensionEndYear },
    },
    canonicalVersion,
    seats,
    seatById,
    hasSeats: seats.length > 0,
    entryPeriods,
    baseBands: bands.baseBands,
    extensionBand: bands.extensionBand,
    worldModes,
    areas,
    subregions,
  };
}

// ---------------------------------------------------------------------------
// 注册 / 加载
// ---------------------------------------------------------------------------

/** @typedef {ReturnType<typeof normalizeCanonical>} NormalizedCanonical */

/** @type {{raw:any, normalized:NormalizedCanonical}|null} */
let registered = null;

/**
 * 注册一个 canonical 源（测试夹具或已导入模块）。返回归一化结果。
 * @param {any} raw
 * @returns {NormalizedCanonical}
 */
export function registerCanonical(raw) {
  const normalized = normalizeCanonical(raw);
  registered = { raw, normalized };
  return normalized;
}

/** 清除已注册 canonical（测试用）。 */
export function resetCanonical() {
  registered = null;
}

/** @returns {boolean} */
export function isCanonicalLoaded() {
  return registered !== null;
}

/** @returns {NormalizedCanonical|null} 已注册（归一化）的 canonical，或 null */
export function getRegisteredCanonical() {
  return registered ? registered.normalized : null;
}

/**
 * 动态加载默认 canonical（`v8/src/content/canonical/index.js`）并注册。
 * 纯 ESM；浏览器/esbuild 下为静态可分析的动态 import，Node 下按文件路径解析。
 * @returns {Promise<NormalizedCanonical>}
 */
export async function ensureCanonical() {
  if (!registered) {
    let mod;
    try {
      // 动态 import 的字面量路径：esbuild 可静态打包；Node 可直接解析。
      mod = await import('../content/canonical/index.js');
    } catch (err) {
      throw new CoreError(
        'E_CANONICAL_UNAVAILABLE',
        'canonical 数据尚未加载：请先 await ensureCanonical()，或 registerCanonical(fixture)，或 createGame({canonical})。',
        { cause: err && /** @type {any} */ (err).message ? /** @type {any} */ (err).message : String(err) },
      );
    }
    registerCanonical(mod);
  }
  return registered.normalized;
}

/** ensureCanonical 的别名。 */
export const loadCanonical = ensureCanonical;

/**
 * 取某 canonical 源（显式传入 > 已注册）。没有则抛 E_CANONICAL_UNAVAILABLE。
 * @param {any} [explicit]
 * @returns {NormalizedCanonical}
 */
export function resolveCanonical(explicit = undefined) {
  if (explicit !== undefined && explicit !== null) {
    // 已经是归一化结果？
    if (explicit.seatById && explicit.baseBands && explicit.entryPeriods) return explicit;
    return normalizeCanonical(explicit);
  }
  if (registered) return registered.normalized;
  throw new CoreError(
    'E_CANONICAL_UNAVAILABLE',
    'canonical 数据尚未加载：请先 await ensureCanonical()，或 registerCanonical(fixture)，或 createGame({canonical})。',
  );
}

/**
 * 由年份推导入局年段（E0–E9）：取锚点年 ≤ year 的最后一个年段。
 * @param {number} year
 * @param {ReadonlyArray<{id:string,index:number,year:number}>} entryPeriods
 */
export function entryPeriodForYear(year, entryPeriods) {
  const rows = [...entryPeriods].sort((a, b) => a.year - b.year);
  let picked = rows[0];
  for (const p of rows) {
    if (p.year <= year) picked = p;
    else break;
  }
  return picked;
}

/**
 * 允许的入局年：seat.entryYear ∪ seat.entryOptions[].year。
 * @param {any} seat 归一化后的席位
 * @returns {number[]}
 */
export function allowedEntryYears(seat) {
  const set = new Set();
  if (typeof seat.entryYear === 'number') set.add(seat.entryYear);
  for (const o of seat.entryOptions ?? []) if (typeof o.year === 'number') set.add(o.year);
  return [...set].sort((a, b) => a - b);
}

/**
 * 解析/校验入局年。
 * @param {any} seat
 * @param {number|undefined} requested
 * @returns {number}
 */
export function resolveEntryYear(seat, requested) {
  const allowed = allowedEntryYears(seat);
  if (allowed.length === 0) {
    throw new CoreError('E_CANONICAL_INVALID', `席位 ${seat.id} 缺少 entryYear/entryOptions，无法确定入局年`);
  }
  if (requested === undefined || requested === null) return seat.entryYear ?? allowed[0];
  if (typeof requested !== 'number' || !Number.isInteger(requested)) {
    throw new CoreError('E_ENTRY_YEAR_INVALID', `entryYear 必须是整数（负数为公元前），收到：${requested}`);
  }
  if (!allowed.includes(requested)) {
    throw new CoreError('E_ENTRY_YEAR_MISMATCH', `席位 ${seat.id} 的入局年不含 ${requested}；可用：${allowed.join(', ')}`, { allowed });
  }
  return requested;
}

/**
 * 按年份找年代档（归一化 canonical 的 base+可选扩展）。
 * @param {number} year
 * @param {any[]} bands
 */
export function findBand(year, bands) {
  return bands.find((b) => year >= b.startYear && year < b.endYear) ?? null;
}
