// v8/src/ui/seat-adapter.js — W2 试点席位包（packs/seats/*.js）只读适配。
// 构建时 build.mjs 用 data-dev 的 validateSeatPack 准入、buildSeatBundle 生成与 data runtime 同形状的 bundle，
// 以纯数据内嵌到 seat-packs.generated.js（浏览器无需带 node-only loader）。
// 本文件只读展示 + 把内嵌 bundle 的深拷贝传给内核 content；缺失/入局年不匹配 → W2 缺口，不造假内容。

import { SEAT_PACK_BUNDLES, SEAT_PACK_FILES_PRESENT } from './seat-packs.generated.js';
import { model } from './data-adapter.js';
import { getVariantPack } from './variant-store.js';

const OBJ_KEYS = ['actors', 'relations', 'institutions', 'venues', 'channels', 'traditions', 'currents', 'currentCandidates', 'programs', 'goalClusters', 'policyTemplates', 'policies', 'obligations', 'outcomes', 'facts', 'registers', 'events', 'networks', 'regions', 'knowledgeItems', 'worldProcesses', 'flows', 'flowRules'];

function count(v) {
  if (Array.isArray(v)) return v.length;
  if (v && typeof v === 'object') return Object.keys(v).length;
  return 0;
}

function buildState() {
  const packs = {};
  const issues = [];
  for (const [seatId, bundle] of Object.entries(SEAT_PACK_BUNDLES || {})) {
    if (!bundle || typeof bundle !== 'object' || !bundle.seat || typeof bundle.seat !== 'object') { issues.push({ key: seatId, reason: 'bundle 缺 seat' }); continue; }
    const objects = {};
    for (const k of OBJ_KEYS) if (bundle[k] !== undefined) objects[k] = bundle[k];
    packs[String(seatId)] = { seatId: String(seatId), seat: bundle.seat, dossier: bundle.dossier ?? null, objects, eraContext: bundle.eraContext ?? null, bundle };
  }
  const ids = Object.keys(packs);
  return { packs, issues, ids, files: [...(SEAT_PACK_FILES_PRESENT || [])] };
}

/** 只读席位包状态（模块加载时构建一次；来自构建期内嵌的 bundle）。 */
export const seatPackState = buildState();

export function seatPackIds() { return seatPackState.ids.slice(); }
export function hasSeatPack(seatId) { return Boolean(seatPackState.packs[String(seatId)]); }
export function getSeatPack(seatId) { return seatPackState.packs[String(seatId)] || null; }

/** 席位包覆盖的入局年（seat.entry_year / entry_years）；空数组表示包未写（保守当作可用）。 */
export function packEntryYears(pack) {
  const seat = pack && pack.seat ? pack.seat : {};
  const set = new Set();
  const add = (v) => { const n = Number(v); if (Number.isFinite(n)) set.add(n); };
  add(seat.entry_year); add(seat.entryYear);
  for (const v of seat.entry_years || seat.entryYears || []) add(v);
  return [...set];
}

export function packEntryYearOf(pack) {
  if (!pack) return null;
  const ys = packEntryYears(pack);
  if (ys.length) return ys[0];
  const canon = model.seatById ? model.seatById.get(String(pack.seatId)) : null;
  return canon && Number.isFinite(canon.entryYear) ? canon.entryYear : null;
}

/**
 * 取适用于某入局年的席位包（一个 pack 只覆盖一个 entry_year）。
 * entryYear 为 null/undefined 时用 canonical 席位默认入局年。包未写 entry_year 时保守返回包。
 */
export function getSeatPackFor(seatId, entryYear) {
  const pack = getSeatPack(seatId);
  let year = entryYear;
  if (year === null || year === undefined) {
    const canon = model.seatById ? model.seatById.get(String(seatId)) : null;
    year = canon && Number.isFinite(canon.entryYear) ? canon.entryYear : null;
  }
  if (pack) {
    const years = packEntryYears(pack);
    if (!years.length) return pack;
    if (year !== null && year !== undefined && years.includes(Number(year))) return pack;
  }
  // W10：base 席位包不覆盖该入局年 → 查多年入口变体（独立清单；未落盘/未通过校验 → null，不造假内容）。
  try { return getVariantPack(seatId, year); } catch { return null; }
}

/**
 * 构造传给内核 createGameAsync({content}) 的 bundle（深拷贝，避免内核初始化改写模块级数据）。
 * 找不到匹配入局年的包 → null（调用方不传 content，走 W1/W0 行为）。
 */
export function buildSeatContentBundle(seatId, entryYear) {
  const pack = getSeatPackFor(seatId, entryYear);
  if (!pack || !pack.bundle) return null;
  try { return JSON.parse(JSON.stringify(pack.bundle)); } catch { return null; }
}

/** 包内对象数量（按真实 bundle 统计；不推算、不补数）。 */
export function packCounts(pack) {
  const o = (pack && pack.objects) || {};
  return {
    actors: count(o.actors), relations: count(o.relations), institutions: count(o.institutions), venues: count(o.venues), channels: count(o.channels),
    traditions: count(o.traditions), currents: count(o.currents), currentCandidates: count(o.currentCandidates), programs: count(o.programs),
    goalClusters: count(o.goalClusters), policyTemplates: count(o.policyTemplates), policies: count(o.policies), obligations: count(o.obligations),
    outcomes: count(o.outcomes), facts: count(o.facts), registers: count(o.registers), flowRules: count(o.flows ?? o.flowRules),
  };
}

export function seatPackStatusText() {
  const s = seatPackState;
  return `席位包（W2 试点 + W3 批次 + W4 批次 + W5 批次 + W6 批次）：已纳入 ${s.ids.length} 席${s.ids.length ? `（${s.ids.join('、')}）` : ''}`;
}
