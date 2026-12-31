// W0 canonical 测试夹具（工程夹具，不是终稿名单、不是真实历史数据）。
// 唯一用途：在真实 canonical 落盘前/测试中证明 coverage.mjs 与 validateCanonical() 的硬结构可跑：
//   9 审核大区 / 13 操作区 / 54 次区域 / 6 年代档 / 10 入局年段 / 120 席（64 主＋56 同批）/
//   14 网络（6 族 3+3+4+1+1+2）/ 78 格 60●18○ / 欧洲—地中海 15/120=12.5%。
// 真实 canonical 在 v8/src/content/canonical/index.js，由 world-architect 维护；本文件不被它引用。

const BANDS = [
  { id: 'B0', name: '深时（夹具）', startYear: -10000, endYear: -3500, turnYears: 250, order: 0 },
  { id: 'B1', name: '早期国家（夹具）', startYear: -3500, endYear: -1200, turnYears: 50, order: 1 },
  { id: 'B2', name: '铁器—古典（夹具）', startYear: -1200, endYear: 500, turnYears: 25, order: 2 },
  { id: 'B3', name: '后古典—区域整合（夹具）', startYear: 500, endYear: 1450, turnYears: 20, order: 3 },
  { id: 'B4', name: '跨洋连接（夹具）', startYear: 1450, endYear: 1750, turnYears: 10, order: 4 },
  { id: 'B5', name: '工业—帝国门槛（夹具）', startYear: 1750, endYear: 1900, turnYears: 5, order: 5 },
];
export const ERA_BANDS = BANDS;
const bandIdsFrom = (id) => BANDS.slice(BANDS.findIndex((b) => b.id === id)).map((b) => b.id);
const bandOfYear = (y) => (BANDS.find((b) => y >= b.startYear && y < b.endYear) || {}).id;

export const AUDIT_REGIONS = [
  { id: 'AR-01', name: '东亚（夹具）', areaIds: ['OZ-01', 'OZ-02'] },
  { id: 'AR-02', name: '东南亚（夹具）', areaIds: ['OZ-05'] },
  { id: 'AR-03', name: '南亚（夹具）', areaIds: ['OZ-04'] },
  { id: 'AR-04', name: '中亚—内亚（夹具）', areaIds: ['OZ-03'] },
  { id: 'AR-05', name: '西亚—北非（夹具）', areaIds: ['OZ-06'] },
  { id: 'AR-06', name: '欧洲（夹具）', areaIds: ['OZ-07'] },
  { id: 'AR-07', name: '撒哈拉以南非洲（夹具）', areaIds: ['OZ-08'] },
  { id: 'AR-08', name: '美洲（夹具）', areaIds: ['OZ-09', 'OZ-10', 'OZ-11'] },
  { id: 'AR-09', name: '大洋洲—太平洋（夹具）', areaIds: ['OZ-12', 'OZ-13'] },
];

const ZONES = [
  { id: 'OZ-01', name: '东亚核心（夹具）', auditRegionId: 'AR-01', subCount: 5, total: 8, main: 6, firstYear: -3000 },
  { id: 'OZ-02', name: '东北亚（夹具）', auditRegionId: 'AR-01', subCount: 4, total: 8, main: 4, firstYear: -700 },
  { id: 'OZ-03', name: '内亚—草原—青藏（夹具）', auditRegionId: 'AR-04', subCount: 4, total: 10, main: 5, firstYear: -700 },
  { id: 'OZ-04', name: '南亚（夹具）', auditRegionId: 'AR-03', subCount: 4, total: 10, main: 5, firstYear: -2500 },
  { id: 'OZ-05', name: '东南亚（夹具）', auditRegionId: 'AR-02', subCount: 4, total: 9, main: 5, firstYear: -700 },
  { id: 'OZ-06', name: '西亚—北非（夹具）', auditRegionId: 'AR-05', subCount: 6, total: 12, main: 7, firstYear: -3000 },
  { id: 'OZ-07', name: '欧洲—地中海（夹具）', auditRegionId: 'AR-06', subCount: 6, total: 15, main: 9, firstYear: -1600 },
  { id: 'OZ-08', name: '撒哈拉以南非洲（夹具）', auditRegionId: 'AR-07', subCount: 4, total: 13, main: 8, firstYear: -700 },
  { id: 'OZ-09', name: '北美洲（夹具）', auditRegionId: 'AR-08', subCount: 5, total: 10, main: 3, firstYear: -700 },
  { id: 'OZ-10', name: '中美洲（夹具）', auditRegionId: 'AR-08', subCount: 3, total: 7, main: 4, firstYear: -700 },
  { id: 'OZ-11', name: '安第斯—南美（夹具）', auditRegionId: 'AR-08', subCount: 4, total: 9, main: 4, firstYear: -3000 },
  { id: 'OZ-12', name: '澳大利亚—美拉尼西亚（夹具）', auditRegionId: 'AR-09', subCount: 2, total: 3, main: 1, firstYear: -9000 },
  { id: 'OZ-13', name: '波利尼西亚—密克罗尼西亚（夹具）', auditRegionId: 'AR-09', subCount: 3, total: 6, main: 3, firstYear: -1300 },
];
const TYPES = ['kingdom', 'empire', 'city_state', 'confederation', 'colonial_state', 'chiefdom', 'non_state', 'republic', 'company', 'league'];

export const SUBREGIONS = [];
export const AREAS = [];
export const SEATS = [];

for (const z of ZONES) {
  const subIds = [];
  for (let i = 1; i <= z.subCount; i += 1) {
    const sid = `SR-${z.id.slice(3)}-${String(i).padStart(2, '0')}`;
    subIds.push(sid);
    SUBREGIONS.push({ id: sid, areaId: z.id, name: `${z.name.replace('（夹具）', '')}次区域 ${i}（夹具）`, order: i });
  }
  AREAS.push({
    id: z.id, code: z.id.replace('OZ-', 'Z'), name: z.name, order: Number(z.id.slice(3)), auditRegionId: z.auditRegionId,
    subregionIds: subIds, seatCounts: { main: z.main, sameBatch: z.total - z.main, total: z.total },
  });
  const seatsHere = [];
  const firstBandIdx = BANDS.findIndex((b) => z.firstYear >= b.startYear && z.firstYear < b.endYear);
  const laterYears = [-700, 800, 1500, 1800, -600, 1000, 1600, 400, 1300, 1850, 900, 1700]
    .filter((y) => BANDS.findIndex((b) => y >= b.startYear && y < b.endYear) > firstBandIdx);
  for (let i = 1; i <= z.total; i += 1) {
    // 第一个席从本区最早入局档入局；其余只在更晚的档入局，保证每区从最早档起连续 ●。
    const entryYear = i === 1 ? z.firstYear : laterYears[(i - 2) % laterYears.length];
    const entryBand = bandOfYear(entryYear);
    const type = TYPES[(i - 1) % TYPES.length];
    const s = {
      id: `seat.oz${z.id.slice(3)}.fixture-${String(i).padStart(2, '0')}`,
      name: `夹具席 ${z.id.slice(3)}-${String(i).padStart(2, '0')}（工程夹具，非终稿名单）`,
      areaId: z.id, subregionIds: [subIds[(i - 1) % subIds.length]], crossAreaIds: [],
      entryYear, entryYearLabel: `约 ${entryYear}`,
      entryOptions: [{ year: entryYear, label: `约 ${entryYear}`, bandId: entryBand }],
      entryBands: [entryBand], ongoingBands: bandIdsFrom(entryBand), availableBands: bandIdsFrom(entryBand),
      entryPeriods: [], listGroup: i <= z.main ? 'main' : 'same_batch', roster: i <= z.main ? 'main' : 'cohort',
      type, typeLabel: type, isNonState: type === 'non_state', isColonial: type === 'colonial_state', isIndustrial: false,
      tags: ['fixture'], compositeMark: i % 3 === 0 ? 'none' : 'mixed', networkIds: [],
      summary: 'W0 工程夹具席（非真实名单、非内容正文）',
    };
    SEATS.push(s);
    seatsHere.push(s);
  }
  z._seats = seatsHere;
}

const FAMILIES = ['trade_finance', 'migration', 'religion_ideas_academy', 'technology_knowledge', 'ecology_disease', 'coercion_colonial'];
const FAMILY_COUNTS = [3, 3, 4, 1, 1, 2];
const NET_NAMES = ['季风—印度洋（夹具）', '丝路—草原（夹具）', '地中海—大西洋—太平洋（夹具）', '迁徙—草原—海洋（夹具）', '流散—移民—劳工（夹具）', '朝圣—商旅—留学（夹具）', '宗教—学术—印刷（夹具）', '思想—翻译—书院（夹具）', '教团—传教—网络（夹具）', '知识—典籍—学院（夹具）', '技术—技艺—传播（夹具）', '生态—疾病—大交换（夹具）', '强制—殖民—种植园（夹具）', '奴隶—契约—劳工（夹具）'];
export const NETWORKS = [];
{
  let n = 1;
  FAMILIES.forEach((fam, fi) => {
    for (let k = 0; k < FAMILY_COUNTS[fi]; k += 1) {
      NETWORKS.push({ id: `NET-${String(n).padStart(2, '0')}`, familyId: fam, familyLabel: fam, name: NET_NAMES[n - 1], description: 'W0 夹具网络（非终稿名单）', areaIds: [] });
      n += 1;
    }
  });
}

export const ENTRY_PERIODS = [
  { id: 'E0', year: -10000, bandId: 'B0', label: '前 10000（夹具）', order: 0 },
  { id: 'E1', year: -3500, bandId: 'B1', label: '前 3500（夹具）', order: 1 },
  { id: 'E2', year: -1200, bandId: 'B2', label: '前 1200（夹具）', order: 2 },
  { id: 'E3', year: -500, bandId: 'B2', label: '前 500（夹具）', order: 3 },
  { id: 'E4', year: 500, bandId: 'B3', label: '500（夹具）', order: 4 },
  { id: 'E5', year: 1000, bandId: 'B3', label: '1000（夹具）', order: 5 },
  { id: 'E6', year: 1200, bandId: 'B3', label: '1200（夹具）', order: 6 },
  { id: 'E7', year: 1450, bandId: 'B4', label: '1450（夹具）', order: 7 },
  { id: 'E8', year: 1750, bandId: 'B5', label: '1750（夹具）', order: 8 },
  { id: 'E9', year: 1800, bandId: 'B5', label: '1800（夹具）', order: 9 },
];

export function deriveCoverage(seats = SEATS, areas = AREAS, bands = ERA_BANDS) {
  const cells = [];
  for (const a of areas) for (const b of bands) {
    const seatIds = (seats || []).filter((s) => (s.areaId === a.id || (s.crossAreaIds || []).includes(a.id)) && (s.availableBands || []).includes(b.id)).map((s) => s.id);
    cells.push({ areaId: a.id, areaName: a.name, bandId: b.id, playable: seatIds.length > 0, status: seatIds.length > 0 ? '●' : '○', seatCount: seatIds.length });
  }
  return cells;
}
export const COVERAGE = deriveCoverage();

export const WORLD_MODES = [
  { id: 'historical_mixed', label: '真实为主干＋明确标注复合处境（默认/推荐）', isDefault: true, recommended: true, description: 'W0 夹具定义' },
  { id: 'fictional_composite', label: '虚构复合处境', isDefault: false, recommended: false, description: 'W0 夹具定义' },
  { id: 'strict_real', label: '严格真实（不混入虚构）', isDefault: false, recommended: false, description: 'W0 夹具定义' },
];

export const AI_ENTITIES = { status: 'planned_fixture', plannedCount: { min: 60, max: 80 }, entities: [] };
export const SUCCESSOR_EDGES = [];

export const WORLD_META = {
  version: 'w0-fixture-not-final',
  title: 'canonical 测试夹具（非终稿）',
  counts: { auditRegions: 9, areas: 13, subregions: 54, bands: 6, entryPeriods: 10, seats: 120, mainListSeats: 64, sameBatchSeats: 56, networks: 14, networkFamilies: 6, coverageCells: 78, playableCells: 60, aiCells: 18 },
  auditRegions: 9, areas: 13, subregions: 54, bands: 6, entryPeriods: 10, seats: 120, mainListSeats: 64, sameBatchSeats: 56, networks: 14, coverageCells: 78, playableCells: 60, aiCells: 18,
  worldModeDefault: 'historical_mixed',
  timeline: { startYear: -10000, mainEndYear: 1900 },
};

export default { AUDIT_REGIONS, AREAS, SUBREGIONS, ERA_BANDS, ENTRY_PERIODS, SEATS, NETWORKS, COVERAGE, WORLD_MODES, AI_ENTITIES, SUCCESSOR_EDGES, WORLD_META };
