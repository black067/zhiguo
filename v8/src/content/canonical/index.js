// 《执国》v8.1 canonical 唯一入口（W0）
// 来源：temp/zhiguo-v8-design/world-scope-v81.md（v8.1 终稿 2026-12-31）。
// 纯 ESM JavaScript；无 JSON import assertion；camelCase 为主 + snake_case 别名。
// 终稿数字：9 审核大区 / 13 操作区 / 54 次区域 / 6 年代档 / 10 入局年段 / 120 可玩席
// （64 主名单 + 56 同批，同规格同批首发、无 DLC/解锁）/ 14 网络 6 族 / 78 格 60●18○ / 60–80 AI（待 W1+）。
import {
  AUDIT_REGIONS, AREAS, SUBREGIONS,
  AUDIT_REGION_BY_ID, AREA_BY_ID, SUBREGION_BY_ID,
} from './areas.js';
import {
  ERA_BANDS, ENTRY_PERIODS, ENTRY_ALLOWED_SEAT_LOGIC, WORLD_TIMELINE,
  getBandForYear, BAND_BY_ID, ENTRY_PERIOD_BY_ID,
} from './timeline.js';
import {
  NETWORKS, NETWORK_FAMILIES, NETWORKS_BY_ID, NETWORK_FAMILY_BY_ID,
} from './networks.js';
import {
  WORLD_MODES, WORLD_MODES_BY_ID, DEFAULT_WORLD_MODE, WORLD_MODE_IDS,
} from './modes.js';
import {
  AI_ENTITIES, AI_ENTITIES_PLAN, AI_ENTITY_CATEGORIES, AI_ENTITY_SCHEMA,
  AI_ENTITY_BY_ID, AI_ENTITY_CATEGORY_COUNTS, AI_ENTITIES_LIST,
} from './ai-entities.js';
import {
  buildSuccessorEdges, SUCCESSOR_EDGE_SCHEMA, SUCCESSOR_EDGE_KINDS,
} from './successor-edges.js';
import { deriveCoverage, coverageSummary, EMPTY_CELL_NOTE } from './coverage.js';

import oz01 from './seats/oz-01.js';
import oz02 from './seats/oz-02.js';
import oz03 from './seats/oz-03.js';
import oz04 from './seats/oz-04.js';
import oz05 from './seats/oz-05.js';
import oz06 from './seats/oz-06.js';
import oz07 from './seats/oz-07.js';
import oz08 from './seats/oz-08.js';
import oz09 from './seats/oz-09.js';
import oz10 from './seats/oz-10.js';
import oz11 from './seats/oz-11.js';
import oz12 from './seats/oz-12.js';
import oz13 from './seats/oz-13.js';

/** 120 个可玩起始席（64 主名单 + 56 同批；同规格同批首发，无 DLC/解锁；listGroup 仅工程分组） */
export const SEATS = [
  ...oz01, ...oz02, ...oz03, ...oz04, ...oz05, ...oz06, ...oz07,
  ...oz08, ...oz09, ...oz10, ...oz11, ...oz12, ...oz13,
];

export const SEATS_BY_ID = Object.fromEntries(SEATS.map((s) => [s.id, s]));
const _successor = buildSuccessorEdges(SEATS);
/** W1 继任/换席工作图谱：每席 3–6 条（当前每席 4 条），目标 450–600 条 */
export const SUCCESSOR_EDGES = _successor.edges;
export const SUCCESSOR_EDGES_BY_FROM = _successor.byFrom;
export const SUCCESSOR_EDGE_BY_ID = _successor.byId;
export const SUCCESSOR_EDGE_PLAN = _successor.plan;

// —— 装饰：给 AREAS 补次区域列表、审核大区名、席数（main/cohort/total） ——
const seatCountsFor = (areaId) => {
  const ss = SEATS.filter((s) => s.areaId === areaId);
  return {
    main: ss.filter((s) => s.roster === 'main').length,
    sameBatch: ss.filter((s) => s.roster === 'cohort').length,
    cohort: ss.filter((s) => s.roster === 'cohort').length,
    total: ss.length,
  };
};
const AREAS_DECORATED = AREAS.map((a) => {
  const audit = AUDIT_REGION_BY_ID[a.auditRegionId];
  const subs = SUBREGIONS.filter((s) => s.areaId === a.id);
  return {
    ...a,
    auditRegionName: audit?.name ?? null,
    audit_region_id: a.auditRegionId,
    subregionIds: subs.map((s) => s.id),
    subregion_ids: subs.map((s) => s.id),
    seatCounts: seatCountsFor(a.id),
    seat_counts: seatCountsFor(a.id),
  };
});
const AUDIT_REGIONS_DECORATED = AUDIT_REGIONS.map((r) => ({ ...r, areaIds: [...r.areaIds] }));
const SUBREGIONS_DECORATED = SUBREGIONS.map((s) => {
  const area = AREA_BY_ID[s.areaId];
  return { ...s, op_zone_id: s.areaId, areaName: area?.name ?? null, area_name: area?.name ?? null };
});
const ERA_BANDS_DECORATED = ERA_BANDS.map((b) => ({
  ...b, start_year: b.startYear, end_year: b.endYear, years_per_period: b.turnYears, turn_years: b.turnYears,
}));
const ENTRY_PERIODS_DECORATED = ENTRY_PERIODS.map((p) => ({
  ...p, entry_year: p.year, band_id: p.bandId, allowedSeatLogic: ENTRY_ALLOWED_SEAT_LOGIC,
}));
const NETWORKS_DECORATED = NETWORKS.map((n) => ({ ...n, familyName: NETWORK_FAMILY_BY_ID[n.familyId]?.name ?? n.familyId }));

const COVERAGE = deriveCoverage(SEATS, AREAS_DECORATED, ERA_BANDS_DECORATED);
const COVERAGE_SUMMARY = coverageSummary(COVERAGE, AREAS_DECORATED, ERA_BANDS_DECORATED);
const COVERAGE_BY_KEY = Object.fromEntries(COVERAGE.map((c) => [`${c.areaId}:${c.bandId}`, c]));
const COVERAGE_BY_AREA = Object.fromEntries(AREAS_DECORATED.map((a) => [a.id, Object.fromEntries(COVERAGE.filter((c) => c.areaId === a.id).map((c) => [c.bandId, c]))]));

const mainCount = SEATS.filter((s) => s.roster === 'main').length;
const cohortCount = SEATS.filter((s) => s.roster === 'cohort').length;
const subregionCountByArea = Object.fromEntries(AREAS_DECORATED.map((a) => [a.id, a.subregionIds.length]));

/** 世界元信息（canonical W0） */
export const WORLD_META = {
  id: 'zhiguo-v8.1-canonical',
  version: '8.1',
  canonicalVersion: 'w0-2026-12-31',
  title: '《执国》v8.1 全景世界史 canonical 号表与机器可读数据',
  source: 'temp/zhiguo-v8-design/world-scope-v81.md（v8.1 终稿 2026-12-31）§0–§1.5、§2.2–§2.5、§4.4',
  sourceFrozenAt: '2026-12-31',
  worldName: '执国',
  worldModeDefault: DEFAULT_WORLD_MODE,
  worldModes: WORLD_MODE_IDS,
  q4Decision: '真实历史为主干＋明确标注复合处境（historical_mixed 默认/推荐）；world_mode 三案仍保留可切',
  timeline: WORLD_TIMELINE,
  counts: {
    auditRegions: AUDIT_REGIONS_DECORATED.length,
    areas: AREAS_DECORATED.length,
    subregions: SUBREGIONS_DECORATED.length,
    bands: ERA_BANDS_DECORATED.length,
    entryPeriods: ENTRY_PERIODS_DECORATED.length,
    seats: SEATS.length,
    mainListSeats: mainCount,
    sameBatchSeats: cohortCount,
    networks: NETWORKS_DECORATED.length,
    networkFamilies: NETWORK_FAMILIES.length,
    coverageCells: COVERAGE.length,
    playableCells: COVERAGE_SUMMARY.playable,
    aiCells: COVERAGE_SUMMARY.empty,
    worldModes: WORLD_MODES.length,
    aiEntitiesPlannedMin: AI_ENTITIES.targetCountMin,
    aiEntitiesPlannedMax: AI_ENTITIES.targetCountMax,
    aiEntitiesW0: 0,
    aiEntitiesW1: AI_ENTITIES.entities.length,
    successorEdgesPlannedMin: SUCCESSOR_EDGE_PLAN.expectedTotalMin,
    successorEdgesPlannedMax: SUCCESSOR_EDGE_PLAN.expectedTotalMax,
    successorEdgeSamplesW0: 5,
    successorEdges: SUCCESSOR_EDGES.length,
  },
  seatCountsByArea: Object.fromEntries(AREAS_DECORATED.map((a) => [a.id, a.seatCounts])),
  subregionCountByArea,
  coverage: {
    cells: COVERAGE_SUMMARY.cells,
    playable: COVERAGE_SUMMARY.playable,
    empty: COVERAGE_SUMMARY.empty,
    bandPlayableOrder: COVERAGE_SUMMARY.bandPlayableOrder,
    byBand: COVERAGE_SUMMARY.byBand,
  },
  status: {
    canonicalTables: 'frozen_w0',
    seats: '120 enumerable; dossiers / six-loop initial values / full evidence = W1+',
    aiEntities: 'enumerated_w1_lite — 72 个（跨 13 操作区；证据/争议待 W2+ 核）',
    successorEdges: 'w1_working_graph — 每席 4 条（3–6 带内），共 ' + SUCCESSOR_EDGES.length + ' 条；证据/条件待 W4 核',
    worldModes: '3 modes; historical_mixed default',
  },
  notes: [
    '年份整数：负数=公元前（-3000=前3000），无公元0年；年代档 [startYear, endYear) 左闭右开。',
    '主名单/同批（roster/listGroup）只是工程名单分组，同规格同批首发，不是 DLC、不是解锁、不是质量/范围差异；玩家呈现不显示。',
    '年代档只是日历、拍长与情境库标签，不是等级/解锁/排名。',
    '○ 是非可玩入口（只有完整 AI/世界/网络/复合内容），不是薄档/占位；18 格 = B0 12 格 + B1 的 ②③⑤⑧⑨⑩。',
    '跨区席：拉皮塔—新几内亚（primary OZ-12，cross OZ-13）承载矩阵 ⑬ B1●/B2●；迦太基（primary OZ-07，cross OZ-06）仅双挂提示、不改变矩阵。区席数按 primary 计（⑫3、⑬6）。',
    'W0 不写死未核定的真实人物细节：evidence=[]、disputes=[]、sourceConfidence=null；名称/定位为终稿草案，W1+ 史料核定后回填。',
  ],
};

/** 兼容别名：OP_ZONES === AREAS（13 操作区） */
export const AREAS_FINAL = AREAS_DECORATED;
export const OP_ZONES_FINAL = AREAS_DECORATED;

// —— 辅助查询 ——
export function getSeatById(id) {
  return SEATS_BY_ID[id] ?? null;
}
export function getSeatsByName(name) {
  return SEATS.filter((s) => s.name === name);
}
export function getSeatsByArea(areaId) {
  return SEATS.filter((s) => s.areaId === areaId);
}
export function getSeatsByBand(bandId) {
  return SEATS.filter((s) => (s.availableBands || []).includes(bandId));
}
export function getArea(idOrName) {
  const a = AREAS_DECORATED.find((x) => x.id === idOrName || x.name === idOrName || x.code === idOrName);
  return a ?? null;
}
export function getAuditRegion(idOrName) {
  return AUDIT_REGIONS_DECORATED.find((x) => x.id === idOrName || x.name === idOrName) ?? null;
}
export function getSubregion(id) {
  return SUBREGIONS_DECORATED.find((s) => s.id === id) ?? null;
}
export function getBand(bandId) {
  return ERA_BANDS_DECORATED.find((b) => b.id === bandId) ?? null;
}
export function getEntryPeriod(idOrYear) {
  return ENTRY_PERIODS_DECORATED.find((p) => p.id === idOrYear || p.year === idOrYear) ?? null;
}
/** 该入局年段可选席：availableBands 含该段 bandId（entryBands 或 ongoingBands） */
export function seatsForEntry(entryIdOrYear) {
  const period = getEntryPeriod(entryIdOrYear);
  if (!period) return [];
  return SEATS.filter((s) => s.entryPeriods.includes(period.id));
}
export function getNetwork(id) {
  return NETWORKS_DECORATED.find((n) => n.id === id) ?? null;
}
export function getNetworkFamily(id) {
  return NETWORK_FAMILIES.find((f) => f.id === id) ?? null;
}
export function getCoverageCell(areaId, bandId) {
  return COVERAGE_BY_KEY[`${areaId}:${bandId}`] ?? null;
}
export function getAiEntity(id) {
  return AI_ENTITY_BY_ID[id] ?? null;
}
export function getAiEntitiesByArea(areaId) {
  return AI_ENTITIES_LIST.filter((e) => (e.areaIds || []).includes(areaId));
}
export function getSuccessorEdgesFrom(seatId) {
  return SUCCESSOR_EDGES.filter((e) => e.fromSeatId === seatId);
}
export function getSeatsWithCrossArea(areaId) {
  return SEATS.filter((s) => (s.crossAreaIds || []).includes(areaId));
}

/** 公开导出的规范常量（含 camel/snake 别名） */
export { AUDIT_REGIONS_DECORATED as AUDIT_REGIONS, AREAS_DECORATED as AREAS, AREAS_DECORATED as OP_ZONES, SUBREGIONS_DECORATED as SUBREGIONS, ERA_BANDS_DECORATED as ERA_BANDS, ENTRY_PERIODS_DECORATED as ENTRY_PERIODS, NETWORKS_DECORATED as NETWORKS, NETWORK_FAMILIES, WORLD_MODES, WORLD_MODES_BY_ID, DEFAULT_WORLD_MODE, WORLD_MODE_IDS, AI_ENTITIES, AI_ENTITIES_PLAN, AI_ENTITY_CATEGORIES, AI_ENTITY_SCHEMA, AI_ENTITY_BY_ID, AI_ENTITY_CATEGORY_COUNTS, AI_ENTITIES_LIST, SUCCESSOR_EDGE_SCHEMA, SUCCESSOR_EDGE_KINDS, ENTRY_ALLOWED_SEAT_LOGIC, WORLD_TIMELINE, EMPTY_CELL_NOTE };
/** COVERAGE：78 格平铺数组（每格含 areaId/bandId/playable/status/seatCount/...）；COVERAGE_MATRIX 为对象形式 */
export { COVERAGE, COVERAGE_BY_AREA, deriveCoverage, coverageSummary };
export const COVERAGE_MATRIX = {
  matrix: COVERAGE,
  byArea: COVERAGE_BY_AREA,
  summary: COVERAGE_SUMMARY,
};

/** W0 自检：返回 {ok, errors, stats}；不通过则 errors 有具体项（供测试/CI 用） */
export function validateCanonical() {
  const errors = [];
  const expect = (cond, msg) => { if (!cond) errors.push(msg); };
  expect(AUDIT_REGIONS_DECORATED.length === 9, `auditRegions=${AUDIT_REGIONS_DECORATED.length} ≠ 9`);
  expect(AREAS_DECORATED.length === 13, `areas=${AREAS_DECORATED.length} ≠ 13`);
  expect(SUBREGIONS_DECORATED.length === 54, `subregions=${SUBREGIONS_DECORATED.length} ≠ 54`);
  expect(ERA_BANDS_DECORATED.length === 6, `bands=${ERA_BANDS_DECORATED.length} ≠ 6`);
  expect(ENTRY_PERIODS_DECORATED.length === 10, `entryPeriods=${ENTRY_PERIODS_DECORATED.length} ≠ 10`);
  expect(SEATS.length === 120, `seats=${SEATS.length} ≠ 120`);
  expect(mainCount === 64, `mainListSeats=${mainCount} ≠ 64`);
  expect(cohortCount === 56, `sameBatchSeats=${cohortCount} ≠ 56`);
  expect(NETWORKS_DECORATED.length === 14, `networks=${NETWORKS_DECORATED.length} ≠ 14`);
  expect(NETWORK_FAMILIES.length === 6, `networkFamilies=${NETWORK_FAMILIES.length} ≠ 6`);
  expect(new Set(SEATS.map((s) => s.id)).size === SEATS.length, 'duplicate seat ids');
  expect(new Set(SUBREGIONS_DECORATED.map((s) => s.id)).size === SUBREGIONS_DECORATED.length, 'duplicate subregion ids');
  for (const a of AREAS_DECORATED) {
    // 终稿 §1.2：⑫澳大利亚—美拉尼西亚为 2 个次区域（澳大利亚；新几内亚—美拉尼西亚），其余 3–6
    expect(a.subregionIds.length >= 2 && a.subregionIds.length <= 6, `${a.id} subregions=${a.subregionIds.length} not in 2..6`);
  }
  for (const s of SEATS) {
    expect(AREAS_DECORATED.some((a) => a.id === s.areaId), `${s.id} unknown area`);
    expect(s.subregionIds.length >= 1, `${s.id} no subregion`);
    for (const sr of s.subregionIds) expect(SUBREGION_BY_ID[sr] && SUBREGION_BY_ID[sr].areaId === s.areaId, `${s.id} subregion ${sr} not in area`);
    expect(s.entryOptions.length >= 1, `${s.id} no entryOptions`);
    expect(s.availableBands.length >= 1, `${s.id} no availableBands`);
  }
  expect(COVERAGE.length === 78, `coverage cells=${COVERAGE.length} ≠ 78`);
  expect(COVERAGE_SUMMARY.playable === 60, `playable cells=${COVERAGE_SUMMARY.playable} ≠ 60`);
  expect(COVERAGE_SUMMARY.empty === 18, `empty cells=${COVERAGE_SUMMARY.empty} ≠ 18`);
  expect(JSON.stringify(COVERAGE_SUMMARY.bandPlayableOrder) === JSON.stringify([1, 7, 13, 13, 13, 13]), `band playable order=${JSON.stringify(COVERAGE_SUMMARY.bandPlayableOrder)} ≠ [1,7,13,13,13,13]`);
  for (const a of AREAS_DECORATED) {
    const total = a.seatCounts.total;
    expect(total >= 1, `${a.id} has no seat`);
  }
  const oz07 = AREAS_DECORATED.find((a) => a.id === 'OZ-07');
  expect(oz07 && oz07.seatCounts.total === 15, `OZ-07 seats=${oz07?.seatCounts.total} ≠ 15`);
  expect(AREAS_DECORATED.find((a) => a.id === 'OZ-12')?.seatCounts.total === 3, 'OZ-12 seats ≠ 3');
  expect(AREAS_DECORATED.find((a) => a.id === 'OZ-13')?.seatCounts.total === 6, 'OZ-13 seats ≠ 6');
  expect(AREAS_DECORATED.find((a) => a.id === 'OZ-06')?.seatCounts.total === 12, 'OZ-06 seats ≠ 12');
  expect(AREAS_DECORATED.find((a) => a.id === 'OZ-08')?.seatCounts.total === 13, 'OZ-08 seats ≠ 13');
  expect(WORLD_MODES.length === 3 && WORLD_MODES.some((m) => m.id === 'historical_mixed' && m.isDefault), 'world modes');
  // W1：AI 实体与继任图谱
  expect(AI_ENTITIES.entities.length >= 60 && AI_ENTITIES.entities.length <= 80, `AI_ENTITIES entities=${AI_ENTITIES.entities.length} not in 60..80`);
  expect(new Set(AI_ENTITIES.entities.map((e) => e.id)).size === AI_ENTITIES.entities.length, 'duplicate AI entity ids');
  for (const e of AI_ENTITIES.entities) {
    expect(e.id && e.name && e.categoryId && e.areaId, `AI entity incomplete: ${e.id || '?'}`);
    expect(AREAS_DECORATED.some((a) => a.id === e.areaId), `AI entity ${e.id} unknown area`);
  }
  expect(SUCCESSOR_EDGES.length >= 450 && SUCCESSOR_EDGES.length <= 600, `SUCCESSOR_EDGES=${SUCCESSOR_EDGES.length} not in 450..600`);
  expect(new Set(SUCCESSOR_EDGES.map((e) => e.id)).size === SUCCESSOR_EDGES.length, 'duplicate successor edge ids');
  const fromCounts = {};
  for (const e of SUCCESSOR_EDGES) { fromCounts[e.fromSeatId] = (fromCounts[e.fromSeatId] || 0) + 1; }
  for (const s of SEATS) {
    const c = fromCounts[s.id] || 0;
    expect(c >= 3 && c <= 6, `${s.id} successor edges=${c} not in 3..6`);
  }
  for (const e of SUCCESSOR_EDGES) {
    expect(!!SEATS_BY_ID[e.fromSeatId], `successor ${e.id} unknown from ${e.fromSeatId}`);
    expect(!!SEATS_BY_ID[e.toId] || !!AI_ENTITY_BY_ID[e.toId], `successor ${e.id} unknown to ${e.toId}`);
    expect(SUCCESSOR_EDGE_KINDS.includes(e.kind), `successor ${e.id} bad kind ${e.kind}`);
  }
  return {
    ok: errors.length === 0,
    errors,
    stats: {
      counts: WORLD_META.counts,
      bandPlayableOrder: COVERAGE_SUMMARY.bandPlayableOrder,
      playable: COVERAGE_SUMMARY.playable,
      empty: COVERAGE_SUMMARY.empty,
      areaSeatCounts: Object.fromEntries(AREAS_DECORATED.map((a) => [a.id, a.seatCounts.total])),
      aiEntities: AI_ENTITIES.entities.length,
      successorEdges: SUCCESSOR_EDGES.length,
      successorSeatsCovered: Object.keys(fromCounts).length,
    },
  };
}

const CANONICAL = {
  WORLD_META,
  AUDIT_REGIONS: AUDIT_REGIONS_DECORATED,
  AREAS: AREAS_DECORATED,
  OP_ZONES: AREAS_DECORATED,
  SUBREGIONS: SUBREGIONS_DECORATED,
  ERA_BANDS: ERA_BANDS_DECORATED,
  ENTRY_PERIODS: ENTRY_PERIODS_DECORATED,
  SEATS,
  NETWORKS: NETWORKS_DECORATED,
  NETWORK_FAMILIES,
  COVERAGE,
  COVERAGE_MATRIX,
  WORLD_MODES,
  DEFAULT_WORLD_MODE,
  AI_ENTITIES,
  SUCCESSOR_EDGES,
  SUCCESSOR_EDGE_PLAN,
  getAiEntity,
  getSeatById,
  seatsForEntry,
  getArea,
  getBandForYear,
  validateCanonical,
};
export default CANONICAL;

export { getBandForYear };
