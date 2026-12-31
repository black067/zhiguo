// v8/src/ui/variant-store.js — W10 多年入口变体（独立清单，不混入 canonical 120 base / 20c 20 席计数）。
// 只读构建期生成的 variants.generated.js（由 packs/variants/*.js 校验/构包后内嵌的纯数据 bundle）；不造假内容。
// 变体：seat.id = canonical 席 id；seat.entry_year = 变体年（canonical entryYears 之一、≠ base 包年）；seat.entry_period = 该年 canonical 期。
// 未落盘/未通过校验的变体年：playable=false（界面不列按钮、只给事实句）。

import {
  VARIANT_EXPECTED, VARIANT_PRESENT_COUNT, VARIANT_SKIPPED, VARIANT_YEARS, VARIANT_BY_KEY, VARIANT_BUNDLES,
} from './variants.generated.js';

const OBJ_KEYS = ['actors', 'relations', 'institutions', 'venues', 'channels', 'traditions', 'currents', 'currentCandidates', 'programs', 'goalClusters', 'policyTemplates', 'policies', 'obligations', 'outcomes', 'facts', 'events', 'networks', 'regions', 'registers', 'flows', 'conditions'];

export const variantStoreState = {
  expected: Number.isFinite(Number(VARIANT_EXPECTED)) ? Number(VARIANT_EXPECTED) : 0,
  present: Number.isFinite(Number(VARIANT_PRESENT_COUNT)) ? Number(VARIANT_PRESENT_COUNT) : 0,
  skipped: Array.isArray(VARIANT_SKIPPED) ? VARIANT_SKIPPED.map((s) => ({ file: s && s.file, seatId: s && s.seatId, reason: s && s.reason })) : [],
  yearsBySeat: VARIANT_YEARS && typeof VARIANT_YEARS === 'object' ? VARIANT_YEARS : {},
  byKey: VARIANT_BY_KEY && typeof VARIANT_BY_KEY === 'object' ? VARIANT_BY_KEY : {},
  bundles: VARIANT_BUNDLES && typeof VARIANT_BUNDLES === 'object' ? VARIANT_BUNDLES : {},
};

/** 统计（独立计数；不并入 canonical 120 / 20c 20）。 */
export function variantStats() {
  return { expected: variantStoreState.expected, present: variantStoreState.present, skipped: variantStoreState.skipped, seats: Object.keys(variantStoreState.yearsBySeat).length };
}

/** 某席的全部 canonical 入局年（仅多入口席；[{year,label,kind:'base'|'variant',playable,pending,file}]）；单入口席返回 []。 */
export function playableYearsFor(seatId) {
  const list = variantStoreState.yearsBySeat[String(seatId)];
  if (!Array.isArray(list)) return [];
  return list.map((x) => ({ year: Number(x.year), label: String(x.label || x.year), kind: x.kind === 'base' ? 'base' : 'variant', playable: x.playable === true, pending: x.pending === true, file: x.file || null }));
}

/** 可玩年列表（base 年 + 已落盘且校验通过的变体年）。 */
export function playableYearList(seatId) {
  return playableYearsFor(seatId).filter((x) => x.playable).map((x) => x.year);
}

/** 某入局年的状态：{year,label,kind,playable,pending,file} 或 null（不在该席 canonical 入局年/非多入口席）。 */
export function yearOptionState(seatId, year) {
  const hit = playableYearsFor(seatId).find((x) => Number(x.year) === Number(year));
  return hit || null;
}

/** 该入局年是否可玩：true/false；不在 canonical 入局年列表（或非多入口席）→ null（调用方按 base 包口径判断）。 */
export function isPlayableEntryYear(seatId, year) {
  const hit = yearOptionState(seatId, year);
  return hit ? hit.playable === true : null;
}

/** 未落盘/未通过校验的 canonical 入局年（只列事实，不列按钮）。 */
export function unlandedYearsFor(seatId) {
  return playableYearsFor(seatId).filter((x) => !x.playable).map((x) => ({ ...x }));
}

/** 该 (seatId, year) 是否有已落盘变体 bundle。 */
export function hasVariantBundle(seatId, year) {
  const k = `${String(seatId)}@${Number(year)}`;
  return Boolean(variantStoreState.byKey[k] && variantStoreState.bundles[k]);
}

/** 该 (seatId, year) 是否为已落盘的多年入口变体年（≠ base 包年）。 */
export function isVariantYear(seatId, year) {
  return hasVariantBundle(seatId, year);
}

/** 变体 bundle 深拷贝（传给内核 content）；无 → null。 */
export function buildVariantContentBundle(seatId, year) {
  const k = `${String(seatId)}@${Number(year)}`;
  const b = variantStoreState.bundles[k];
  if (!b || typeof b !== 'object' || !b.seat) return null;
  try { return JSON.parse(JSON.stringify(b)); } catch { return null; }
}

/** 与 base 席位包同形的变体 pack（seat/dossier/objects/bundle；供席位卡/局面 panel 复用）。 */
export function getVariantPack(seatId, year) {
  const k = `${String(seatId)}@${Number(year)}`;
  const meta = variantStoreState.byKey[k];
  const bundle = variantStoreState.bundles[k];
  if (!meta || !bundle || typeof bundle !== 'object' || !bundle.seat) return null;
  const objects = {};
  for (const key of OBJ_KEYS) if (bundle[key] !== undefined) objects[key] = bundle[key];
  return {
    seatId: String(seatId), entryYear: Number(year), seat: bundle.seat, dossier: bundle.dossier ?? null, objects,
    eraContext: bundle.eraContext ?? null, bundle, isVariant: true, variantYear: Number(year), file: meta.file || null,
    entryPeriod: meta.entryPeriod || bundle.seat.entry_period || bundle.seat.entryPeriod || null,
  };
}

/** 全部已落盘变体规格（构建/清单/冒烟用）：[{key, seatId, entryYear, label, seatName, entryPeriod, file}]。 */
export function variantSpecList() {
  return Object.values(variantStoreState.byKey).filter(Boolean).map((x) => ({ ...x }));
}

/** 入局年短标签：-27 → 前27；618 → 618（界面标题/顶栏/徽标用）。 */
export function yearShortLabel(year) {
  const n = Number(year);
  if (!Number.isFinite(n)) return '—';
  return n < 0 ? `前${-n}` : String(n);
}

/** 变体标识文本：如「唐—宋（入局年 618）」「罗马（入局年 前27）」。 */
export function variantEntryLabel(seatId, year, seatName) {
  const y = yearShortLabel(year);
  const nm = seatName || (variantStoreState.byKey[`${String(seatId)}@${Number(year)}`] && variantStoreState.byKey[`${String(seatId)}@${Number(year)}`].seatName) || String(seatId);
  return `${nm}（入局年 ${y}）`;
}
