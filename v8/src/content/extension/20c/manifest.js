// W7：20 世纪扩展（1914–2000）独立 manifest —— 不写入 canonical 120 席 / B0–B5 / E0–E9 冻结数字。
// 20c 席独立计数（W7 种子 6/6；规划 20，余 14 = W8+ 预留）；loader/校验在 ./loader.js；契约见 v8/docs/W7-20C-CONTRACT.md。
// 纯数据模块（无 Node 依赖；浏览器/UI/engine 可直接 import）。

export const EXT20_META = Object.freeze({
  id: 'EXT-20C',
  extension: '20c',
  label: '20 世纪（1914–2000）· 完整设计扩展包',
  status: 'complete', // W8：20/20 席 + 10 节点（W7 种子 6 + W8 14；规划 20 席已全部成为种子）
  startYear: 1914,
  endYear: 2000,
  terminalYear: 2000,
  bandId: 'EXT20',
  entryPeriodPrefix: 'X',
  seedCount: 20,
  plannedCount: 20,
  plannedReservedCount: 0,
  canonicalSeatCount: 120, // canonical 冻结数字不变；20c 不计入 canonical 80/100/120
  canonicalBands: ['B0', 'B1', 'B2', 'B3', 'B4', 'B5'],
  canonicalEntryPeriods: ['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9'],
  note: '20c 不是 canonical 第 121 席 / 不是 E10 / 不是 B6；EXT20 是扩展档；主盘终年 1900 不动；20c 终年 2000。W7 仅种子 6 席与 3 节点，不称 20 世纪已完整实现。',
});

/** 扩展年代档（engine 的 EXTENSION_BAND 同形；仅 centuryExtension 局追加，不写回 canonical ERA_BANDS） */
export const EXT20_BANDS = Object.freeze([Object.freeze({ id: 'EXT20', name: '20 世纪（扩展）', startYear: 1900, endYear: 2000, start_year: 1900, end_year: 2000, periodYears: 5, years_per_period: 5, extension: true })]);
export const EXT20_BAND_ID = 'EXT20';
export const EXT20_TERMINAL_YEAR = 2000;

/**
 * 扩展入局期（X+年份；独立于 E0–E9）。字段：{ id, year, label }
 * 允许的 20c 入局年 = 这些 year；主盘 ENTRY_YEARS/E0–E9 不变。
 */
export const EXT20_ENTRY_PERIODS = Object.freeze([
  { id: 'X1911', year: 1911, label: '1911（辛亥革命）' },
  { id: 'X1914', year: 1914, label: '1914（一战爆发/七月危机）' },
  { id: 'X1917', year: 1917, label: '1917（俄国革命）' },
  { id: 'X1919', year: 1919, label: '1919（凡尔赛/魏玛）' },
  { id: 'X1922', year: 1922, label: '1922（意大利法西斯执政）' },
  { id: 'X1933', year: 1933, label: '1933（大萧条后/新政）' },
  { id: 'X1945', year: 1945, label: '1945（二战终战/占领）' },
  { id: 'X1947', year: 1947, label: '1947（印度独立/分治）' },
  { id: 'X1949', year: 1949, label: '1949（中华人民共和国成立）' },
  { id: 'X1952', year: 1952, label: '1952' },
  { id: 'X1954', year: 1954, label: '1954' },
  { id: 'X1957', year: 1957, label: '1957（加纳独立）' },
  { id: 'X1959', year: 1959, label: '1959' },
  { id: 'X1960', year: 1960, label: '1960（非洲独立年）' },
  { id: 'X1964', year: 1964, label: '1964' },
  { id: 'X1978', year: 1978, label: '1978' },
  { id: 'X1979', year: 1979, label: '1979' },
  { id: 'X1985', year: 1985, label: '1985' },
  { id: 'X1994', year: 1994, label: '1994' },
].map(Object.freeze));
/** 别名（W7.md / engine 兼容） */
export const EXT_ENTRY_PERIODS = EXT20_ENTRY_PERIODS;
export const EXT20_ENTRY_YEARS = Object.freeze(EXT20_ENTRY_PERIODS.map((p) => p.year));
export const EXT20_PERIOD_IDS = Object.freeze(EXT20_ENTRY_PERIODS.map((p) => p.id));
export const EXT20_PERIOD_BY_YEAR = Object.freeze(Object.fromEntries(EXT20_ENTRY_PERIODS.map((p) => [p.year, p.id])));
export const EXT20_YEAR_BY_PERIOD = Object.freeze(Object.fromEntries(EXT20_ENTRY_PERIODS.map((p) => [p.id, p.year])));
export const EXT20_PERIOD_INDEX = Object.freeze(Object.fromEntries(EXT20_ENTRY_PERIODS.map((p, i) => [p.id, i])));
export function isExt20EntryPeriod(id) { return EXT20_PERIOD_IDS.includes(id); }
export function ext20PeriodForYear(year) { return EXT20_PERIOD_BY_YEAR[year] || null; }

/**
 * 20c 席位元数据（engine 注册/UI 入口/loader 校验共用；含 entryYear/entryYears/entryPeriod）。
 * W7 种子 6 席 status='seed'（W7 写手落盘）；预留 14 席 status='planned'（W8+；未落盘 → missing，不造假）。
 */
export const EXT20_SEATS = Object.freeze([
  // ---- W7 种子 6 席 ----
  { id: 'seat.20c.europe-mediterranean.german-empire-1914', name: '德意志帝国 1914', entryYear: 1914, entryYears: [1914], entryPeriod: 'X1914', entryPeriods: ['X1914'], bandId: 'EXT20', areaId: 'OZ-07', region: 'europe-mediterranean', status: 'seed', listGroup: '20c-seed', summary: '威廉二世—帝国议会—联邦参议院；容克—工业—工会；社民党—天主教中央；殖民地—海军竞赛；1914 七月危机' },
  { id: 'seat.20c.north-america.usa-1933', name: '美国 1933', entryYear: 1933, entryYears: [1933], entryPeriod: 'X1933', entryPeriods: ['X1933'], bandId: 'EXT20', areaId: 'OZ-09', region: 'north-america', status: 'seed', listGroup: '20c-seed', summary: '罗斯福—民主党—国会；最高法院—劳工—工会—资方；种族隔离—移民；大萧条—新政' },
  { id: 'seat.20c.sub-saharan-africa.ghana-1957', name: '加纳 1957', entryYear: 1957, entryYears: [1957], entryPeriod: 'X1957', entryPeriods: ['X1957'], bandId: 'EXT20', areaId: 'OZ-08', region: 'sub-saharan-africa', status: 'seed', listGroup: '20c-seed', summary: '恩克鲁玛—人民大会党；可可种植—市场妇女；传统酋长—精英；泛非—冷战' },
  { id: 'seat.20c.east-asia-core.japan-1945', name: '日本 1945', entryYear: 1945, entryYears: [1945], entryPeriod: 'X1945', entryPeriods: ['X1945'], bandId: 'EXT20', areaId: 'OZ-02', region: 'east-asia-core', status: 'seed', listGroup: '20c-seed', summary: '终战—GHQ 占领—天皇制；官僚—财阀—劳工；战后宪法—非武装；冷战' },
  { id: 'seat.20c.east-asia-core.prc-1949', name: '中国 1949', entryYear: 1949, entryYears: [1949], entryPeriod: 'X1949', entryPeriods: ['X1949'], bandId: 'EXT20', areaId: 'OZ-01', region: 'east-asia-core', status: 'seed', listGroup: '20c-seed', summary: '中共—政协—中央人民政府；土地改革—农业合作；工商业改造；苏联—中美对立—台湾问题' },
  { id: 'seat.20c.south-asia.india-1947', name: '印度/分治 1947', entryYear: 1947, entryYears: [1947], entryPeriod: 'X1947', entryPeriods: ['X1947'], bandId: 'EXT20', areaId: 'OZ-04', region: 'south-asia', status: 'seed', listGroup: '20c-seed', summary: '蒙巴顿—国大党—穆斯林联盟；土邦—克什米尔—难民；分治暴力（简略可切具体）—财产；宪政—世俗' },
  // ---- 预留 14 席（W8+；不列假卡、未落盘 → missing）----
  { id: 'seat.20c.europe-mediterranean.russian-revolution-1917', name: '俄国 1917', entryYear: 1917, entryYears: [1917], entryPeriod: 'X1917', entryPeriods: ['X1917'], bandId: 'EXT20', areaId: 'OZ-07', region: 'europe-mediterranean', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.europe-mediterranean.weimar-1919', name: '魏玛德国 1919', entryYear: 1919, entryYears: [1919], entryPeriod: 'X1919', entryPeriods: ['X1919'], bandId: 'EXT20', areaId: 'OZ-07', region: 'europe-mediterranean', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.europe-mediterranean.italy-1922', name: '意大利 1922', entryYear: 1922, entryYears: [1922], entryPeriod: 'X1922', entryPeriods: ['X1922'], bandId: 'EXT20', areaId: 'OZ-07', region: 'europe-mediterranean', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.europe-mediterranean.soviet-1985', name: '苏联 1985', entryYear: 1985, entryYears: [1985], entryPeriod: 'X1985', entryPeriods: ['X1985'], bandId: 'EXT20', areaId: 'OZ-07', region: 'europe-mediterranean', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.mesoamerica.cuba-1959', name: '古巴 1959', entryYear: 1959, entryYears: [1959], entryPeriod: 'X1959', entryPeriods: ['X1959'], bandId: 'EXT20', areaId: 'OZ-10', region: 'mesoamerica', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.andes-south-america.brazil-1964', name: '巴西 1964', entryYear: 1964, entryYears: [1964], entryPeriod: 'X1964', entryPeriods: ['X1964'], bandId: 'EXT20', areaId: 'OZ-11', region: 'andes-south-america', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.east-asia-core.china-republic-1911', name: '中国 1911', entryYear: 1911, entryYears: [1911], entryPeriod: 'X1911', entryPeriods: ['X1911'], bandId: 'EXT20', areaId: 'OZ-01', region: 'east-asia-core', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.east-asia-core.china-reform-1978', name: '中国 1978', entryYear: 1978, entryYears: [1978], entryPeriod: 'X1978', entryPeriods: ['X1978'], bandId: 'EXT20', areaId: 'OZ-01', region: 'east-asia-core', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.south-asia.india-colonial-1919', name: '印度 1919', entryYear: 1919, entryYears: [1919], entryPeriod: 'X1919', entryPeriods: ['X1919'], bandId: 'EXT20', areaId: 'OZ-04', region: 'south-asia', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.southeast-asia.drv-1954', name: '越南民主共和国 1954', entryYear: 1954, entryYears: [1954], entryPeriod: 'X1954', entryPeriods: ['X1954'], bandId: 'EXT20', areaId: 'OZ-05', region: 'southeast-asia', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.west-asia-north-africa.egypt-1952', name: '埃及 1952', entryYear: 1952, entryYears: [1952], entryPeriod: 'X1952', entryPeriods: ['X1952'], bandId: 'EXT20', areaId: 'OZ-06', region: 'west-asia-north-africa', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.west-asia-north-africa.iran-1979', name: '伊朗 1979', entryYear: 1979, entryYears: [1979], entryPeriod: 'X1979', entryPeriods: ['X1979'], bandId: 'EXT20', areaId: 'OZ-06', region: 'west-asia-north-africa', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.sub-saharan-africa.nigeria-1960', name: '尼日利亚 1960', entryYear: 1960, entryYears: [1960], entryPeriod: 'X1960', entryPeriods: ['X1960'], bandId: 'EXT20', areaId: 'OZ-08', region: 'sub-saharan-africa', status: 'seed', listGroup: '20c-seed' },
  { id: 'seat.20c.sub-saharan-africa.south-africa-1994', name: '南非 1994', entryYear: 1994, entryYears: [1994], entryPeriod: 'X1994', entryPeriods: ['X1994'], bandId: 'EXT20', areaId: 'OZ-08', region: 'sub-saharan-africa', status: 'seed', listGroup: '20c-seed' },
].map(Object.freeze));

export const EXT20_SEATS_BY_ID = Object.freeze(Object.fromEntries(EXT20_SEATS.map((s) => [s.id, s])));
export function getExtensionSeat(id) { return EXT20_SEATS_BY_ID[id] || null; }
/** W8：20 席全部为种子（必须落盘；W7 6 + W8 14） */
export const EXT20_SEAT_IDS = Object.freeze(EXT20_SEATS.filter((s) => s.status === 'seed').map((s) => s.id));
/** 预留席 id（W8 起为 []：14 席已于 W8 提升为种子、全部落盘；不再有 planned 预留） */
export const EXT20_RESERVED_SEAT_IDS = Object.freeze(EXT20_SEATS.filter((s) => s.status === 'planned').map((s) => s.id));
/** 全部规划 20 席 id */
export const EXT20_ALL_SEAT_IDS = Object.freeze(EXT20_SEATS.map((s) => s.id));
/** 兼容别名（引擎/UI 约定） */
export const EXT_SEAT_IDS = EXT20_SEAT_IDS;
/** seatId → 文件名（相对 extension/20c/seats/；如 `seat.20c.europe-mediterranean.german-empire-1914.js`） */
export const EXT20_SEAT_PACK_FILES = Object.freeze(Object.fromEntries(EXT20_SEAT_IDS.map((id) => [id, `${id}.js`])));

/**
 * 20c 重要节点（W7 真实数据 3 个；可在席 `objects.nodes` 或 `extension/20c/nodes/*.js`；本清单为期望 id/说明）
 * engine 的事件/节点 v2 复用：`objects.nodes` → `bundle.nodes`/`bundle.nodeDefs` → `state.nodeDefs`（2–4 步、前兆/期限、默认演化、H、存读档）。
 */
export const EXT20_NODE_SPECS = Object.freeze([
  // W7 3 个
  { id: 'node.20c.july-crisis-1914', year: 1914, title: '1914 七月危机', seatId: 'seat.20c.europe-mediterranean.german-empire-1914', group: 'W7', status: 'seed', steps: '2–3 步；联盟体系—动员—最后通牒—开战/斡旋/观望；H 承担者/未入账' },
  { id: 'node.20c.ww2-end-1945', year: 1945, title: '1945 终战/占领', seatId: 'seat.20c.east-asia-core.japan-1945', group: 'W7', status: 'seed', steps: '2–3 步；终战—占领—联合国—核时代—去殖民前景；暴力简略可切具体；H 承担者/未入账' },
  { id: 'node.20c.partition-1947', year: 1947, title: '1947 分治', seatId: 'seat.20c.south-asia.india-1947', group: 'W7', status: 'seed', steps: '2–3 步；分治—边界—难民—克什米尔—少数社群；多视角；H 承担者/未入账' },
  // W8 新增 7 个
  { id: 'node.20c.russian-revolution-1917', year: 1917, title: '1917 俄国革命', seatId: 'seat.20c.europe-mediterranean.russian-revolution-1917', group: 'W8', status: 'seed', steps: '2–3 步；土地—和平—面包—苏维埃/临时政府/立宪会议/内战风险；多派别；不写必然十月/群众被操纵' },
  { id: 'node.20c.versailles-1919', year: 1919, title: '1919 凡尔赛', seatId: 'seat.20c.europe-mediterranean.weimar-1919', group: 'W8', status: 'seed', steps: '2–3 步；赔款—领土—国际联盟—民族自决/强加和平/修正与和解；H 承担者/未入账；多国/殖民地视角' },
  { id: 'node.20c.great-depression-1929', year: 1929, title: '1929–33 大萧条', seatId: 'seat.20c.europe-mediterranean.italy-1922', group: 'W8', status: 'seed', steps: '2–3 步；金融—关税—失业—救济/刺激/紧缩/福利；承担者工人—农民—边缘群体—殖民地；不写必然导致纳粹/新政必然成功' },
  { id: 'node.20c.udhr-1948', year: 1948, title: '1948 世界人权宣言', seatId: 'seat.20c.south-asia.india-colonial-1919', group: 'W8', status: 'seed', steps: '2–3 步；人权宣言—主权—冷战—殖民/国际法/公民权利；承担者被排除者—殖民地人民—少数群体；不写西方恩赐/普世实现' },
  { id: 'node.20c.1968', year: 1968, title: '1968 全球抗议/越南战争转折', seatId: 'seat.20c.southeast-asia.drv-1954', group: 'W8', status: 'seed', steps: '2–3 步；青年—反战—民权—布拉格之春—第三世界；承担者青年—工人—被殖民/少数群体—被镇压者；各地差异并写；冲突简略' },
  { id: 'node.20c.oil-crisis-1973', year: 1973, title: '1973 石油危机', seatId: 'seat.20c.sub-saharan-africa.nigeria-1960', group: 'W8', status: 'seed', steps: '2–3 步；阿以战争—石油禁运—油价—滞胀—第三世界债务；承担者消费者—石油工人—发展中国家穷人—环境；不写阿拉伯=单一/OPEC=阴谋' },
  { id: 'node.20c.1989-91', year: 1989, title: '1989–91 东欧变化/苏联解体', seatId: 'seat.20c.europe-mediterranean.soviet-1985', group: 'W8', status: 'seed', steps: '2–3 步；东欧变化—苏联解体—两德统一—冷战终结—民族/国家/经济转轨；承担者东欧工人/农民—少数民族—被遗忘的第三世界—前苏公民；不写历史终结/自由必然胜利' },
].map(Object.freeze));
export const EXT20_NODE_IDS = Object.freeze(EXT20_NODE_SPECS.map((n) => n.id));
/**
 * 20c 事件 id：W7 规范前缀 `event.20c.`，具体 id 由 writers 在席 `objects.events` 中给出，由 `scanExtensionSeats()` 自动发现汇总
 * （manifest 只给前缀；`EXT20_EVENT_IDS` 为已知显式清单，允许为空 = 自动发现）。
 */
export const EXT20_EVENT_ID_PREFIX = 'event.20c.';
export const EXT20_EVENT_IDS = Object.freeze([]);

/** 独立计数/版本（不混入 canonical 80/100/120） */
export const EXT20_COUNTS = Object.freeze({ seed: EXT20_SEAT_IDS.length, planned: 20, reserved: EXT20_RESERVED_SEAT_IDS.length, nodes: EXT20_NODE_IDS.length });
export const EXT20_STATUS = Object.freeze({ ok: true, seed: EXT20_SEAT_IDS.length, planned: 20, reserved: EXT20_RESERVED_SEAT_IDS.length, nodes: EXT20_NODE_IDS.length, events: 0 });

// W8：20c 继任/换席边（独立于 canonical 480 边；数据/校验在 ./edges.js；engine 读 EXT20_SUCCESSOR_EDGES）
export { EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges } from './edges.js';

export default {
  EXT20_META, EXT20_BANDS, EXT20_ENTRY_PERIODS, EXT_ENTRY_PERIODS, EXT20_ENTRY_YEARS, EXT20_SEATS, EXT20_SEATS_BY_ID,
  EXT20_SEAT_IDS, EXT20_RESERVED_SEAT_IDS, EXT20_ALL_SEAT_IDS, EXT20_SEAT_PACK_FILES, EXT20_NODE_IDS, EXT20_NODE_SPECS,
  EXT20_EVENT_IDS, EXT20_COUNTS, getExtensionSeat,
};
