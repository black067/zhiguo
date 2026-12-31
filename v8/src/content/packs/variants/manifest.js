// W10：多年入局年变体（variants）静态清单 —— 独立于 canonical base 120 席（SEAT_PACK_FILES 不变）。
// 命名：packs/variants/seat.<canonical-slug>@<entryYear>.js；导出 SEAT_VARIANT={seat,dossier,objects}（也接受 SEAT_PACK/default）。
// 每条 spec：{ id:`<seatId>@<year>`, seatId, slug, year, entryYear:year, baseEntryYear, entryPeriod, band, areaEraRef, file, entryPeriods, availableBands }。
// 约定（与 core/canonical.js entryPeriodForYear 一致）：seat.entry_period = 锚点年 ≤ entry_year 的最后一个 canonical E 期（区间 [E.year, 下一 E.year)）。
//   E 锚点：E0 -10000 / E1 -3500 / E2 -1200 / E3 -500 / E4 500 / E5 1000 / E6 1200 / E7 1450 / E8 1750 / E9 1800。
//   seat.area_era_ref = `<canonical areaId>-<B 档>`（B 档 = bandForYear(entry_year)）；seat.start_year = entry_year；seat.name 可带年标注。
import * as canonicalModule from '../../canonical/index.js';

/** canonical E 期锚点（与 canonical ENTRY_PERIODS 一致；floor 规则 = core entryPeriodForYear） */
export const ENTRY_PERIOD_ANCHORS = Object.freeze([
  Object.freeze({ id: 'E0', year: -10000 }), Object.freeze({ id: 'E1', year: -3500 }), Object.freeze({ id: 'E2', year: -1200 }),
  Object.freeze({ id: 'E3', year: -500 }), Object.freeze({ id: 'E4', year: 500 }), Object.freeze({ id: 'E5', year: 1000 }),
  Object.freeze({ id: 'E6', year: 1200 }), Object.freeze({ id: 'E7', year: 1450 }), Object.freeze({ id: 'E8', year: 1750 }),
  Object.freeze({ id: 'E9', year: 1800 }),
]);
/** canonical B 档锚点（与 canonical ERA_BANDS 一致：B0 深时 / B1 早期国家 / B2 铁器—古典 / B3 后古典—区域整合 / B4 跨洋连接 / B5 工业—帝国门槛） */
export const VARIANT_BAND_ANCHORS = Object.freeze([
  Object.freeze({ id: 'B0', year: -10000 }), Object.freeze({ id: 'B1', year: -3500 }), Object.freeze({ id: 'B2', year: -1200 }),
  Object.freeze({ id: 'B3', year: 500 }), Object.freeze({ id: 'B4', year: 1450 }), Object.freeze({ id: 'B5', year: 1750 }),
]);
/** 由入局年推导入局期（E0–E9）：锚点年 ≤ year 的最后一个 E 期（= core/canonical.js entryPeriodForYear(year, canonical.entryPeriods)） */
export function entryPeriodForYear(year) {
  if (typeof year !== 'number' || !Number.isFinite(year)) return null;
  let picked = ENTRY_PERIOD_ANCHORS[0];
  for (const p of ENTRY_PERIOD_ANCHORS) { if (p.year <= year) picked = p; else break; }
  return picked.id;
}
/** 由入局年推导入局档（B0–B5，canonical bandForYear 同口径） */
export function bandForVariantYear(year) {
  if (typeof year !== 'number' || !Number.isFinite(year)) return null;
  let picked = VARIANT_BAND_ANCHORS[0];
  for (const b of VARIANT_BAND_ANCHORS) { if (b.year <= year) picked = b; else break; }
  return picked.id;
}

/**
 * W10 计划表（30 席；base 年 = 当前 packs/seats base pack 的 seat.entry_year；variants = 需补的 canonical entryYears 其余年）。
 * 共 36 个变体年（24 席 ×1 + 6 席 ×2 = 36）。
 */
const VARIANT_PLAN = Object.freeze([
  { seatId: 'seat.east-asia-core.tang-song', base: 960, variants: [618] },
  { seatId: 'seat.east-asia-core.ming-qing', base: 1368, variants: [1644] },
  { seatId: 'seat.east-asia-core.shang-zhou', base: -1250, variants: [-1046] },
  { seatId: 'seat.northeast-asia.yamato-ritsuryo-heian', base: 538, variants: [710] },
  { seatId: 'seat.inner-asia.liao-jin', base: 907, variants: [1115] },
  { seatId: 'seat.inner-asia.xiongnu-turks', base: -209, variants: [552] },
  { seatId: 'seat.west-asia-north-africa.umayyad-abbasid', base: 750, variants: [661] },
  { seatId: 'seat.west-asia-north-africa.ottoman', base: 1299, variants: [1453, 1789] },
  { seatId: 'seat.west-asia-north-africa.mesopotamia', base: -3200, variants: [-1792, -934] },
  { seatId: 'seat.west-asia-north-africa.iranian-empire', base: -550, variants: [224] },
  { seatId: 'seat.west-asia-north-africa.safavid-qajar', base: 1501, variants: [1789] },
  { seatId: 'seat.europe-mediterranean.rome', base: -509, variants: [-27] },
  { seatId: 'seat.europe-mediterranean.byzantium', base: 330, variants: [476] },
  { seatId: 'seat.europe-mediterranean.england-britain', base: 1066, variants: [1215, 1688] },
  { seatId: 'seat.europe-mediterranean.france', base: 987, variants: [1661, 1789] },
  { seatId: 'seat.europe-mediterranean.russia', base: 882, variants: [1547, 1700] },
  { seatId: 'seat.europe-mediterranean.prussia-germany', base: 1871, variants: [1713] },
  { seatId: 'seat.europe-mediterranean.frankish-carolingian', base: 481, variants: [800] },
  { seatId: 'seat.southeast-asia.dutch-east-indies', base: 1602, variants: [1800] },
  { seatId: 'seat.southeast-asia.maritime-srivijaya-majapahit', base: 700, variants: [1293] },
  { seatId: 'seat.southeast-asia.pagan-konbaung', base: 1044, variants: [1752] },
  { seatId: 'seat.south-asia.vedic-states-maurya', base: -600, variants: [-322] },
  { seatId: 'seat.south-asia.british-india', base: 1757, variants: [1858] },
  { seatId: 'seat.sub-saharan-africa.mali-songhai', base: 1235, variants: [1464] },
  { seatId: 'seat.sub-saharan-africa.kush-aksum', base: -800, variants: [1] },
  { seatId: 'seat.sub-saharan-africa.cape-colony', base: 1652, variants: [1806] },
  { seatId: 'seat.north-america.british-north-america-usa', base: 1607, variants: [1776, 1789] },
  { seatId: 'seat.andes-south-america.brazil', base: 1500, variants: [1822] },
  { seatId: 'seat.australia-melanesia.australia-colony', base: 1788, variants: [1830] },
  { seatId: 'seat.polynesia-micronesia.hawaii', base: 1600, variants: [1795] },
]);

const SEATS = canonicalModule.SEATS || [];
const canonById = Object.fromEntries(SEATS.map((s) => [s.id, s]));

/** 36 变体规格（静态；由 canonical SEATS 派生 entryPeriod/band/areaEraRef/entryPeriods/availableBands，declared base 年来自 base pack 契约） */
export const VARIANT_SPECS = Object.freeze(VARIANT_PLAN.flatMap((p) => {
  const cs = canonById[p.seatId] || null;
  const slug = p.seatId.replace(/^seat\./, '');
  const areaId = cs ? cs.areaId : null;
  return p.variants.map((year) => {
    const entryPeriod = entryPeriodForYear(year);
    const band = bandForVariantYear(year);
    const areaEraRef = areaId && band ? `${areaId}-${band}` : null;
    return Object.freeze({
      id: `${p.seatId}@${year}`, seatId: p.seatId, slug, year, entryYear: year,
      baseEntryYear: p.base, entryPeriod, band, areaEraRef,
      file: `seat.${slug}@${year}.js`,
      entryPeriods: cs ? (cs.entryPeriods || []).slice() : [],
      availableBands: cs ? (cs.availableBands || cs.playableBands || []).slice() : [],
      areaId,
      name: cs ? cs.name || cs.nameEn || null : null,
    });
  });
}));

export const W10_VARIANT_IDS = Object.freeze(VARIANT_SPECS.map((s) => s.id));
/** 收尾门要求：36 个变体全部落盘且有效（与 W10_VARIANT_IDS 同表；语义别名） */
export const W10_REQUIRED_VARIANTS = W10_VARIANT_IDS;
/** variant id（`<seatId>@<year>`）→ 文件名（相对 packs/variants/）；独立于 SEAT_PACK_FILES（120 base） */
export const SEAT_VARIANT_FILES = Object.freeze(Object.fromEntries(VARIANT_SPECS.map((s) => [s.id, s.file])));
export const VARIANT_BY_ID = Object.freeze(Object.fromEntries(VARIANT_SPECS.map((s) => [s.id, s])));
export const VARIANT_BY_SEAT = Object.freeze(VARIANT_SPECS.reduce((m, s) => { (m[s.seatId] = m[s.seatId] || []).push(s); return m; }, {}));
export const W10_VARIANT_SEAT_IDS = Object.freeze(Object.keys(VARIANT_BY_SEAT));
export const VARIANT_BASE_YEARS = Object.freeze(Object.fromEntries(VARIANT_PLAN.map((p) => [p.seatId, p.base])));

export function variantIdFor(seatId, year) { return `${seatId}@${year}`; }
export function getVariantSpecById(id) { return VARIANT_BY_ID[id] || null; }
export function getVariantSpec(seatId, year) { return VARIANT_BY_ID[`${seatId}@${year}`] || null; }
/** 某席的变体年（升序） */
export function variantYearsForSeat(seatId) { return (VARIANT_BY_SEAT[seatId] || []).map((s) => s.year).sort((a, b) => a - b); }
/** 某席的变体 id（按年升序） */
export function variantIdsForSeat(seatId) { return (VARIANT_BY_SEAT[seatId] || []).slice().sort((a, b) => a.year - b.year).map((s) => s.id); }
/** 某席「可加载入口年」契约（base 年 + 全部变体年，升序）；W10 目标 = canonical entryYears 全集 */
export function loadableEntryYearsFor(seatId) {
  const base = VARIANT_BASE_YEARS[seatId];
  if (base === undefined) return [];
  return [base, ...variantYearsForSeat(seatId)].sort((a, b) => a - b);
}

export const W10_VARIANT_CONTRACT = Object.freeze({
  version: 'w10-v1', count: VARIANT_SPECS.length, seats: W10_VARIANT_SEAT_IDS.length,
  dir: 'packs/variants/', naming: 'seat.<canonical-slug>@<entryYear>.js', exportNames: ['SEAT_VARIANT', 'SEAT_PACK', 'default'],
  entryPeriodRule: 'seat.entry_period = core entryPeriodForYear(entry_year)（锚点年 ≤ entry_year 的最后 E 期；E0 -10000 / E1 -3500 / E2 -1200 / E3 -500 / E4 500 / E5 1000 / E6 1200 / E7 1450 / E8 1750 / E9 1800）',
  areaEraRefRule: 'seat.area_era_ref = `<canonical areaId>-<bandForYear(entry_year)>`（如 OZ-01-B3）',
  startYearRule: 'seat.start_year = seat.entry_year（变体年）',
  nameRule: 'seat.name 可带年标注（如“唐（618）”“罗马（前27）”“奥斯曼（1789）”），不改 canonical seat 名；seat.id 仍为 canonical seatId',
  dossierRule: 'dossier.id = seat.dossier_ref（自定，如 dossier.<slug>.<year>）；dossier.seat_refs 须含 canonical seatId',
  validationErrors: ['E-PACK-V01 变体未登记', 'E-PACK-V02 变体年=base 年/与 spec 不符', 'E-PACK-V03 entry_period 错', 'E-PACK-V04 area_era_ref 错', 'E-PACK-V05 dossier.seat_refs 缺 seatId', 'E-PACK-V06 变体不得为 20c 扩展', 'E-PACK-V07 start_year≠entry_year'],
});

export default {
  VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, VARIANT_BY_ID, VARIANT_BY_SEAT,
  W10_VARIANT_SEAT_IDS, VARIANT_BASE_YEARS, W10_VARIANT_CONTRACT, ENTRY_PERIOD_ANCHORS, VARIANT_BAND_ANCHORS,
  entryPeriodForYear, bandForVariantYear, getVariantSpec, getVariantSpecById, variantIdFor, variantYearsForSeat, variantIdsForSeat, loadableEntryYearsFor,
};
