// 《执国》v8.1 W7 规则测试：20 世纪扩展局（centuryExtension / EXT20 / 2000 终年 / 20c 席 / W5–W6 规则复用 / 存读档）与主盘不回归。
// 夹具（seat.w7.main + 6 个 seat.20c.* 席位描述符）+ 真实 data（manifest/loader 若已落盘则自动发现 20c 种子席）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w7-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [
    { id: 'seat.w7.main', name: '主盘测试席', entryYear: 1800, entryOptions: [{ year: 1800 }, { year: 1850 }], areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
  ],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
  ERA_BANDS: [
    { id: 'B0', name: '测试古档', startYear: -4000, endYear: -1000, periodYears: 250 },
    { id: 'B5', name: '测试近档', startYear: 1800, endYear: 1900, periodYears: 10 },
  ],
};

/** W7 种子 6 席（与 data manifest 同 id/入局年；夹具元数据）。 */
const SEATS_20C = [
  { id: 'seat.20c.europe-mediterranean.german-empire-1914', name: '德意志帝国 1914', entryYear: 1914, entryYears: [1914], entryPeriod: 'X1914', entryPeriods: ['X1914'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.north-america.usa-1933', name: '美国 1933', entryYear: 1933, entryYears: [1933], entryPeriod: 'X1933', entryPeriods: ['X1933'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.sub-saharan-africa.ghana-1957', name: '加纳 1957', entryYear: 1957, entryYears: [1957], entryPeriod: 'X1957', entryPeriods: ['X1957'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.east-asia-core.japan-1945', name: '日本 1945', entryYear: 1945, entryYears: [1945], entryPeriod: 'X1945', entryPeriods: ['X1945'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.east-asia-core.prc-1949', name: '中国 1949', entryYear: 1949, entryYears: [1949], entryPeriod: 'X1949', entryPeriods: ['X1949'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.south-asia.india-1947', name: '印度/分治 1947', entryYear: 1947, entryYears: [1947], entryPeriod: 'X1947', entryPeriods: ['X1947'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: 'seat.20c.test.multi-year', name: '多年入局夹具', entryYear: 1914, entryYears: [1914, 1933], entryPeriods: ['X1914', 'X1933'], bandId: 'EXT20', areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
];
const EXT_DESC = {
  id: '20c',
  seats: SEATS_20C,
  entryPeriods: [
    { id: 'X1914', year: 1914, label: '一战爆发' },
    { id: 'X1933', year: 1933 },
    { id: 'X1957', year: 1957 },
    { id: 'X1945', year: 1945 },
    { id: 'X1949', year: 1949 },
    { id: 'X1947', year: 1947 },
  ],
  bands: { id: 'EXT20', name: '20 世纪（扩展）', startYear: 1900, endYear: 2000, periodYears: 5, extension: true },
  terminalYear: 2000,
};
function useFixtureExtension() {
  core.resetExtensions();
  return core.registerExtension(EXT_DESC);
}
const extOf = () => core.getRegisteredExtension('20c');

const H = (extra = {}) => ({
  who_orders: '执政席',
  who_executes: '书吏',
  who_bears: ['小农'],
  harms: ['失粮'],
  text_concise: '仓廪被减，小农受饥。',
  text_explicit: '仓廪被减，小农受饥，未入册的流民也受波及。',
  mechanism_effects: ['change_register'],
  evidence_refs: ['ev.w7.fixture'],
  ...extra,
});

/** 20c 夹具 bundle（seat 元数据 + objects）；content 直接传 bundle 时引擎自动窥视 seat。 */
function bundle20c(seatId, entryYear, opts = {}) {
  const meta = SEATS_20C.find((s) => s.id === seatId);
  const objects = {
    conditions: { crisis: true, calm: false },
    actors: [{ id: 'actor.w7.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } }],
    venues: [{ id: 'venue.w7.hall', name: '议事厅' }],
    registers: opts.registers ?? [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    events: opts.events ?? [],
    nodes: opts.nodes ?? [],
  };
  if (opts.failures !== undefined) objects.failureConditions = opts.failures;
  return {
    extension: '20c',
    extensionMeta: { id: 'EXT-20C', entryPeriod: `X${entryYear}`, bandId: 'EXT20', terminalYear: 2000 },
    seat: {
      id: seatId,
      name: meta ? meta.name : seatId,
      entry_year: entryYear,
      entry_years: [entryYear],
      entry_period: `X${entryYear}`,
      areaId: 'OZ-01',
      subregionIds: ['SR-01-01'],
    },
    dossier: { id: `dossier.${seatId}` },
    objects,
  };
}

const MAIN_BUNDLE = { seat: { id: 'seat.w7.main', name: '主盘测试席', entry_year: 1800 }, dossier: { id: 'dossier.w7.main' }, objects: { conditions: { crisis: true, calm: false } } };

const THR_EVENT = {
  id: 'event.20c.thr', name: '20c 阈值事件', summary: 'fixture：grain 连续两年 ≤90 触发（20c 局）', windowYears: 1,
  thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 90, years: 2 }],
  options: [{ id: 'open', label: '开仓', effects: [{ hook: 'set_flag', params: { key: 'event.20c.open', value: true } }] }],
  defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'event.20c.default', value: true } }] },
};
const NODE_DEF = {
  id: 'node.20c.test', name: '20c 测试节点', summary: 'fixture：2 步节点', appears_if: ['crisis'], deadlineYears: 2,
  steps: [
    { id: 's1', prompt: '第一步：是否处置？', options: [{ id: 'x', label: 'X', effects: [{ hook: 'set_flag', params: { key: 'node.20c.x', value: true } }] }] },
    { id: 's2', prompt: '第二步：如何处置？', options: [{ id: 'y', label: 'Y', effects: [{ hook: 'set_flag', params: { key: 'node.20c.y', value: true } }] }] },
  ],
  defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'node.20c.default', value: true } }] },
  aftermath: { effects: [{ hook: 'set_flag', params: { key: 'node.20c.done', value: true } }] },
};
const FC = {
  id: 'fc.20c.test', name: '20c 测试失败', kind: 'collapse', description: 'fixture：grain≤50 连续 2 年 → 自动失败',
  appears_if: ['crisis'],
  thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 50, years: 1 }],
  yearsToTrigger: 2,
  evidence_refs: ['ev.w7.fixture'],
  whoBears: ['小农'],
  consequences: { effects: [{ hook: 'set_flag', params: { key: 'fc.20c.flag', value: true } }], H: H({ text_concise: '20c 局崩解。', text_explicit: '20c 局崩解，小农受饥。' }) },
};

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
});

// ---------------------------------------------------------------------------
// 1) 20c 6 席 init：state 字段 / EXT20 / 2000 / 主盘不回归
// ---------------------------------------------------------------------------
test('W7 20c 六席 init：extension/centuryExtension/entryPeriod X…/EXT20/terminalYear 2000；centuryExtension 省略自动开启；主盘席默认仍 1900/B0–B5', () => {
  core.disableRules();
  useFixtureExtension();
  for (const seat of SEATS_20C) {
    const s = core.createGame({ seatId: seat.id, entryYear: seat.entryYear, centuryExtension: true, seed: 7, canonical: CANON });
    assert.equal(s.extension, '20c', `${seat.id} extension`);
    assert.equal(s.centuryExtension, true);
    assert.equal(s.world.centuryExtension, true);
    assert.equal(s.world.extension, '20c');
    assert.equal(s.entryPeriod, `X${seat.entryYear}`, `${seat.id} entryPeriod`);
    assert.equal(s.entryPeriodIndex, extOf().entryPeriods.find((p) => p.id === `X${seat.entryYear}`).index, 'entryPeriodIndex 取扩展期序号（独立于 E0–E9）');
    assert.equal(s.world.terminalYear, 2000);
    assert.equal(s.terminalYear, 2000, '顶层 terminalYear 便捷字段 = world.terminalYear');
    assert.equal(s.time.terminalYear, 2000);
    assert.equal(s.time.bandId, 'EXT20', '1914–1999 均落在 EXT20 档');
    assert.equal(s.bands[s.bands.length - 1].id, 'EXT20');
    assert.equal(s.bands[s.bands.length - 1].startYear, 1900);
    assert.equal(s.bands[s.bands.length - 1].endYear, 2000);
    assert.equal(s.bands[s.bands.length - 1].periodYears, 5);
    assert.equal(s.bands.some((b) => b.id === 'B0'), true, '主盘 baseBands 仍在（连续时间轴）');
    assert.equal(s.seat.id, seat.id);
    assert.equal(s.seat.name, seat.name);
    assert.equal(s.seat.entryYear, seat.entryYear);
    assert.equal(s.seat.bandId, 'EXT20');
    assert.equal(s.world.entryPeriods.some((p) => p.id === `X${seat.entryYear}`), true, '20c state.world.entryPeriods 含扩展 X 期');
    assert.equal(s.world.entryPeriods.some((p) => /^E\d+$/.test(p.id)), true, 'E 期仍可查（E 编号不改）');
  }
  // 省略 centuryExtension（20c 席）→ 自动开启并记 log
  const auto = core.createGame({ seatId: SEATS_20C[0].id, entryYear: 1914, seed: 7, canonical: CANON });
  assert.equal(auto.extension, '20c');
  assert.equal(auto.centuryExtension, true);
  assert.equal(auto.world.terminalYear, 2000);
  const cg = auto.log.find((l) => l.kind === 'create_game');
  assert.equal(cg.extensionAutoEnabled, true, '自动开启应记 create_game.extensionAutoEnabled');
  assert.equal(cg.centuryExtension, true);
  // 主盘席默认：1900、B0–B5、无 extension/centuryExtension 字段
  const m = core.createGame({ seatId: 'seat.w7.main', entryYear: 1800, seed: 7, canonical: CANON });
  assert.equal(m.world.terminalYear, 1900);
  assert.equal(m.terminalYear, 1900);
  assert.equal(m.time.terminalYear, 1900);
  assert.equal(m.bands.map((b) => b.id).join(','), 'B0,B5');
  assert.equal(m.bands.some((b) => b.id === 'EXT20'), false);
  assert.equal('extension' in m, false, '主盘非扩展 state 不出现 extension 字段');
  assert.equal('centuryExtension' in m, false, '主盘非扩展 state 不出现 centuryExtension 字段');
  assert.equal(m.world.centuryExtension, false);
  const mainEP = core.entryPeriodForYear(1800, core.resolveCanonical(CANON).entryPeriods).id;
  assert.match(m.entryPeriod, /^E\d+$/);
  assert.equal(m.entryPeriod, mainEP, '主盘席入局期仍按 canonical E 期解析');
  // 主盘席显式 centuryExtension:true = 既有 opt-in（2000、+EXT20），保持 W0 语义
  const mExt = core.createGame({ seatId: 'seat.w7.main', entryYear: 1800, seed: 7, canonical: CANON, centuryExtension: true });
  assert.equal(mExt.world.terminalYear, 2000);
  assert.equal(mExt.terminalYear, 2000);
  assert.equal(mExt.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(mExt.centuryExtension, true);
  assert.equal(mExt.extension, undefined, '主盘席 opt-in 仍是主盘席（extension 不写成 20c）');
  assert.equal(mExt.entryPeriod, mainEP);
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 2) advanceYear / advancePeriod / 2000 terminal；主盘仍 1900
// ---------------------------------------------------------------------------
test('W7 20c 推进：advancePeriod（EXT20 5 年拍）与 advanceYear 可到 2000（terminal）；主盘席 1900 封顶', () => {
  core.disableRules();
  useFixtureExtension();
  const seat = SEATS_20C[1]; // 1933
  const s = core.createGame({ seatId: seat.id, entryYear: 1933, centuryExtension: true, seed: 7, canonical: CANON });
  assert.equal(s.currentYear, 1933);
  assert.equal(s.time.periodYears, 5, 'EXT20 拍长 5 年');
  assert.equal(s.time.periodStartYear, 1930);
  assert.equal(s.time.periodEndYear, 1935);
  core.advancePeriod(s, { periods: 1 });
  assert.equal(s.currentYear, 1935, 'advancePeriod 到本拍结束年（1933 所在 1930–1935 拍）');
  assert.equal(s.time.bandId, 'EXT20');
  // 一年一年推进可越过 1900 → 2000
  core.advanceYear(s, { years: 1 });
  assert.equal(s.currentYear, 1936);
  core.advanceYear(s, { years: 100 }); // 1936→2000 封顶
  assert.equal(s.currentYear, 2000);
  assert.equal(s.status, 'terminal');
  assert.equal(s.ended.reason, 'terminal_year');
  assert.equal(s.time.year, 2000);
  assert.equal(s.time.bandId, 'EXT20');
  assert.equal(s.time.periodEndYear, 2000);
  assert.equal(s.world.terminalYear, 2000);
  const years = s.tickLog.filter((x) => x.kind === 'year').map((x) => x.year);
  assert.equal(years[years.length - 1], 2000, '2000 年的年度 tick 仍执行一次');
  core.advanceYear(s, { years: 5 });
  assert.equal(s.currentYear, 2000, '终年后不再推进');
  // validateState / 存读档（terminal 20c）
  const j = core.serializeGame(s);
  const b = core.loadGame(j);
  assert.equal(core.serializeGame(b), j);
  assert.equal(b.extension, '20c');
  assert.equal(b.terminalYear, 2000);
  assert.equal(b.bands.some((x) => x.id === 'EXT20'), true);
  // 主盘席默认推进到 1900 封顶
  const m = core.createGame({ seatId: 'seat.w7.main', entryYear: 1800, seed: 7, canonical: CANON });
  core.advanceYear(m, { years: 500 });
  assert.equal(m.currentYear, 1900, '主盘席默认终年仍 1900（不会被 20c 支持延到 2000）');
  assert.equal(m.status, 'terminal');
  assert.equal(m.world.terminalYear, 1900);
  assert.equal(m.bands.some((x) => x.id === 'EXT20'), false);
  // 主盘席显式 opt-in 到 2000（既有 W0 语义）
  const mExt = core.createGame({ seatId: 'seat.w7.main', entryYear: 1800, seed: 7, canonical: CANON, centuryExtension: true });
  core.advanceYear(mExt, { years: 500 });
  assert.equal(mExt.currentYear, 2000);
  assert.equal(mExt.time.bandId, 'EXT20');
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 3) entryYear / 未知席 / centuryExtension:false / bundle 元数据窥视 / 多入局年
// ---------------------------------------------------------------------------
test('W7 20c 错误处理与 entryYears：非法 entryYear → E_ENTRY_YEAR_MISMATCH/INVALID；未知 20c 席 → E_EXTENSION_SEAT_UNKNOWN；显式 centuryExtension:false → E_CENTURY_EXTENSION_REQUIRED；未知主盘席仍 E_SEAT_UNKNOWN', async () => {
  core.disableRules();
  useFixtureExtension();
  const seatId = SEATS_20C[0].id; // 1914
  // 非法 entryYear（非该席允许）
  assert.throws(() => core.createGame({ seatId, entryYear: 1933, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_ENTRY_YEAR_MISMATCH' && /1914/.test(e.message) && e.details?.allowed?.includes(1914));
  assert.throws(() => core.createGame({ seatId, entryYear: 1914.5, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_ENTRY_YEAR_INVALID');
  assert.throws(() => core.createGame({ seatId, entryYear: '1914', centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_ENTRY_YEAR_INVALID');
  // 未知 20c 席（已注册扩展 → 可用列表可读）
  assert.throws(() => core.createGame({ seatId: 'seat.20c.nowhere.unknown', entryYear: 1914, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_EXTENSION_SEAT_UNKNOWN' && /seat\.20c\.nowhere\.unknown/.test(e.message) && Array.isArray(e.details?.available) && e.details.available.includes(seatId));
  // 显式 false → 可读错误（不静默截到 1900）
  assert.throws(() => core.createGame({ seatId, entryYear: 1914, centuryExtension: false, canonical: CANON }), (e) => e.code === 'E_CENTURY_EXTENSION_REQUIRED' && /centuryExtension:true/.test(e.message) && /1900/.test(e.message));
  await assert.rejects(() => core.createGameAsync({ seatId, entryYear: 1914, centuryExtension: false, canonical: CANON, content: bundle20c(seatId, 1914) }), (e) => e.code === 'E_CENTURY_EXTENSION_REQUIRED');
  // 非布尔 centuryExtension
  assert.throws(() => core.createGame({ seatId, entryYear: 1914, centuryExtension: 'yes', canonical: CANON }), (e) => e.code === 'E_OPTIONS_INVALID');
  // 未知主盘席仍 E_SEAT_UNKNOWN（不含 20c 前缀；不误走扩展）
  assert.throws(() => core.createGame({ seatId: 'seat.foo.unknown', entryYear: 1914, canonical: CANON }), (e) => e.code === 'E_SEAT_UNKNOWN');
  // 多入局年扩展席：entryYears [1914, 1933] 都可用，entryPeriod 随 entryYear 变
  const multi = 'seat.20c.test.multi-year';
  const s1914 = core.createGame({ seatId: multi, entryYear: 1914, centuryExtension: true, canonical: CANON });
  const s1933 = core.createGame({ seatId: multi, entryYear: 1933, centuryExtension: true, canonical: CANON });
  assert.equal(s1914.entryPeriod, 'X1914');
  assert.equal(s1933.entryPeriod, 'X1933');
  assert.equal(s1933.entryPeriodIndex, extOf().entryPeriods.find((p) => p.id === 'X1933').index);
  assert.throws(() => core.createGame({ seatId: multi, entryYear: 1945, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_ENTRY_YEAR_MISMATCH' && e.details.allowed.includes(1914) && e.details.allowed.includes(1933));
  // 未注册扩展 + 无 content：20c 席 → E_EXTENSION_SEAT_UNKNOWN（提示需元数据）；注册后可用
  core.resetExtensions();
  assert.throws(() => core.createGame({ seatId, entryYear: 1914, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_EXTENSION_SEAT_UNKNOWN');
  // resetExtensions 后只靠 content bundle 的 seat 元数据即可创建（UI 直接传 bundle 的路径，createGameAsync）
  // 先释放 fixture 注册并 reset，确保走 bundle 窥视
  core.resetExtensions();
  const sBundle = await core.createGameAsync({ seatId, entryYear: 1914, centuryExtension: true, seed: 7, canonical: CANON, content: bundle20c(seatId, 1914) });
  assert.equal(sBundle.extension, '20c');
  assert.equal(sBundle.entryPeriod, 'X1914');
  assert.equal(sBundle.world.terminalYear, 2000);
  assert.equal(sBundle.seat.name, '德意志帝国 1914');
  assert.equal(sBundle.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(sBundle.rules?.enabled, true, 'content bundle → rules 启用');
  // 只注册扩展、无 content 的 20c 席：state 结构可用（W0 风格）
  useFixtureExtension();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 4) 20c 局内 W5/W6 规则：阈值事件 + 节点 2 步 + 自动失败 ending + 守卫
// ---------------------------------------------------------------------------
test('W7 20c 局规则复用：阈值事件（持续 2 年）→ 窗口/resolve；节点（appears_if）→ 2 步 resolved；failureConditions（阈值+连续 2 年）→ 自动 ending + seat_ended；存读档', async () => {
  core.disableRules();
  useFixtureExtension();
  const seatId = SEATS_20C[0].id;
  const bundle = bundle20c(seatId, 1914, { events: [THR_EVENT], nodes: [NODE_DEF], failures: [FC] });
  const s = await core.createGameAsync({ seatId, entryYear: 1914, centuryExtension: true, seed: 7, canonical: CANON, content: bundle });
  assert.equal(s.extension, '20c');
  assert.equal(s.centuryExtension, true);
  assert.equal(s.entryPeriod, 'X1914');
  assert.equal(s.world.terminalYear, 2000);
  assert.equal(s.rules?.enabled, true);
  assert.equal(s.meta.content.counts.eventDefs, 1);
  assert.equal(s.meta.content.counts.nodeDefs, 1);
  assert.equal(s.meta.content.counts.failureConditions, 1);
  assert.ok(s.eventDefs['event.20c.thr']);
  assert.ok(s.nodeDefs['node.20c.test']);
  assert.ok(s.failureConditions['fc.20c.test']);
  // 入口：listFailureConditions 不得 wouldTrigger（grain=100>50 且 0 持续年）
  const l0 = core.listFailureConditions(s);
  assert.equal(l0.conditions[0].wouldTrigger, false);
  assert.equal(l0.conditions[0].met, false);
  // 年 1915：grain=85（≤90，但仅 1/2 年）→ 事件不触发；节点条件满足 → pending；失败条件不满足（>50）
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s);
  assert.equal(s.currentYear, 1915);
  assert.equal(s.time.bandId, 'EXT20');
  assert.equal(core.listEventWindows(s).windows.length, 0, '阈值事件仅满足 1/2 年不触发');
  let t = core.listThresholdStates(s).thresholds.find((x) => x.key === 'event:event.20c.thr:0');
  assert.equal(t.met, true);
  assert.equal(t.sinceYear, 1915);
  assert.equal(t.sustainedYears, 1);
  const open = core.listNodes(s, { status: 'open' }).nodes;
  assert.equal(open.length, 1, '20c 节点在入局次年触发');
  assert.equal(open[0].nodeDefId, 'node.20c.test');
  assert.equal(open[0].stepCount, 2);
  core.advanceYear(s); // 1916：阈值 2/2 → 触发窗口；节点仍 open；失败条件仍不满足
  assert.equal(s.currentYear, 1916);
  const w = core.listEventWindows(s).windows;
  assert.equal(w.length, 1, '阈值事件连续 2 年 → 触发窗口');
  assert.equal(w[0].eventDefId, 'event.20c.thr');
  assert.equal(w[0].triggeredYear, 1916);
  assert.equal(w[0].dueYear, 1917);
  assert.equal(w[0].thresholdEvidence[0].register, 'grain');
  assert.equal(w[0].thresholdEvidence[0].sinceYear, 1915);
  assert.equal(w[0].thresholdEvidence[0].sustainedYears, 2);
  assert.equal(w[0].thresholdEvidence[0].current, 85);
  const evTick = s.tickLog.find((x) => x.kind === 'events' && x.year === 1916);
  assert.ok(evTick && evTick.records.some((r) => r.type === 'event_triggered' && r.eventDefId === 'event.20c.thr' && r.thresholds && r.thresholds[0].register === 'grain'));
  // 真实 resolve 窗口
  const res = core.resolveEventWindow(s, { windowId: w[0].windowId, optionId: 'open' });
  assert.equal(res.ok, true);
  assert.equal(res.status, 'resolved');
  assert.deepEqual(res.errors || [], []);
  assert.equal(s.flags['event.20c.open'], true);
  // 节点 2 步（20c 真实节点走步）
  const nodeId = open[0].nodeId;
  const st1 = core.advanceNodeStep(s, { nodeId, optionId: 'x' });
  assert.equal(st1.ok, true);
  assert.equal(st1.status, 'step');
  assert.equal(s.flags['node.20c.x'], true);
  const st2 = core.advanceNodeStep(s, { nodeId, optionId: 'y' });
  assert.equal(st2.ok, true);
  assert.equal(st2.status, 'resolved');
  assert.equal(s.flags['node.20c.y'], true);
  assert.equal(s.flags['node.20c.done'], true, '节点 aftermath 生效');
  assert.deepEqual(st2.errors || [], []);
  // grain 降到 40：失败条件开始连续计时；1917 第 1 年 → 不触发
  s.registers['OZ-01'].grain.value = 40;
  core.advanceYear(s); // 1917
  assert.equal(s.currentYear, 1917);
  assert.equal(s.ending, undefined, '连续仅 1/2 年不得自动 ending');
  let lf = core.listFailureConditions(s);
  assert.equal(lf.conditions[0].met, true);
  assert.equal(lf.conditions[0].consecutiveYears, 1);
  assert.equal(lf.conditions[0].sinceYear, 1917);
  assert.equal(lf.conditions[0].wouldTrigger, false);
  // 1918：连续 2/2 → 自动 ending
  core.advanceYear(s); // 1918
  assert.equal(s.currentYear, 1918);
  const e = s.ending;
  assert.ok(e, '20c 局内自动 failure ending 应写入');
  assert.equal(e.declared, true);
  assert.equal(e.auto, true);
  assert.equal(e.kind, 'failure');
  assert.equal(e.failureKind, 'collapse');
  assert.equal(e.failureConditionId, 'fc.20c.test');
  assert.equal(e.year, 1918);
  assert.equal(e.triggeredYear, 1918);
  assert.equal(e.declaredBy, 'engine-auto');
  assert.deepEqual(e.whoBears, ['小农']);
  assert.ok(e.outcomes.length === 1 && s.outcomes[e.outcomes[0]]);
  assert.ok(e.effects.some((x) => x.hook === 'set_flag'));
  assert.equal(s.flags['fc.20c.flag'], true);
  assert.deepEqual(e.errors, []);
  assert.equal(s.ended.reason, 'failure');
  assert.equal(s.ended.year, 1918);
  assert.ok(s.log.some((l) => l.kind === 'ending_auto_failure' && l.failureConditionId === 'fc.20c.test'));
  assert.equal(s.tickLog.filter((x) => x.kind === 'ending').length, 1);
  assert.equal(e.how.thresholds[0].register, 'grain');
  // 20c 局守卫与后续：seat_ended；时间可继续；存读档保留 extension/ending
  const take = core.takePolicyProposal(s, { templateRef: 'policy.any' });
  assert.equal(take.ok, false);
  assert.equal(take.reason, 'seat_ended');
  core.advanceYear(s); // 1919
  assert.equal(s.currentYear, 1919);
  assert.equal(s.extension, '20c');
  assert.equal(s.ending.triggeredYear, 1918, 'ending 不被后续年份覆盖');
  assert.equal(s.tickLog.filter((x) => x.kind === 'ending').length, 1);
  const j = core.serializeGame(s);
  const b = core.loadGame(j);
  assert.equal(core.serializeGame(b), j);
  assert.equal(b.extension, '20c');
  assert.equal(b.centuryExtension, true);
  assert.equal(b.entryPeriod, 'X1914');
  assert.equal(b.world.terminalYear, 2000);
  assert.equal(b.bands.some((x) => x.id === 'EXT20'), true);
  assert.equal(b.ending.auto, true);
  assert.equal(b.ending.failureConditionId, 'fc.20c.test');
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 5) 存读档 / 确定性 / validateState / bandsForWorld / snapshotWorld / canonical 冻结
// ---------------------------------------------------------------------------
test('W7 20c 存读档/确定性/validateState/snapshotWorld：往返一致、读档续跑一致、同 seed 一致；20c 才允许 X×/EXT20/2000；bandsForWorld 与 state.bands 一致；canonical 冻结未改', async () => {
  core.disableRules();
  useFixtureExtension();
  const seatId = SEATS_20C[0].id;
  const bundle = bundle20c(seatId, 1914, { events: [THR_EVENT], failures: [FC] });
  const mk = () => core.createGameAsync({ seatId, entryYear: 1914, centuryExtension: true, seed: 7, canonical: CANON, content: bundle });
  const s = await mk();
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // 1915：阈值 1/2
  assert.equal(core.listThresholdStates(s).thresholds[0].sinceYear, 1915);
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json, '20c 存读档往返逐字节一致');
  assert.equal(back.extension, '20c');
  assert.equal(back.centuryExtension, true);
  assert.equal(back.entryPeriod, 'X1914');
  assert.equal(back.world.terminalYear, 2000);
  assert.equal(back.terminalYear, 2000);
  assert.equal(back.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(back.structuralThresholds['event:event.20c.thr:0'].sinceYear, 1915, '阈值持续年跨存档保留');
  core.enableRules(back);
  assert.equal(back.rules?.enabled, true);
  core.advanceYear(s);
  core.advanceYear(back);
  assert.equal(core.listEventWindows(s).windows.length, 1);
  assert.equal(core.listEventWindows(back).windows.length, 1);
  assert.equal(core.serializeGame(back), core.serializeGame(s), '20c 读档续跑应与连续运行逐字节一致');
  // 同 seed 同操作 → 一致
  const a = await mk();
  const b = await mk();
  for (const x of [a, b]) {
    x.registers['OZ-01'].grain.value = 85;
    core.advanceYear(x, { years: 2 });
  }
  assert.equal(core.serializeGame(a), core.serializeGame(b), '同 seed 同操作应逐字节一致');
  assert.equal(core.listEventWindows(a).windows[0].triggeredYear, 1916);
  assert.equal(core.serializeGame(a), core.serializeGame(s), '与上面的 1916 状态一致');
  // validateState：20c 才允许 X×/EXT20/2000；主盘席仍 E×
  const clone = () => JSON.parse(JSON.stringify(a));
  const c1 = clone();
  c1.entryPeriod = 'E3';
  assert.throws(() => core.serializeGame(c1), (e) => e.code === 'E_STATE_INVALID', '20c state 的 entryPeriod 必须 X×');
  const c2 = clone();
  c2.extension = '30c';
  assert.throws(() => core.serializeGame(c2), (e) => e.code === 'E_STATE_INVALID');
  const c3 = clone();
  c3.world.terminalYear = 1900;
  assert.throws(() => core.serializeGame(c3), (e) => e.code === 'E_STATE_INVALID', '20c state 终年必须 2000');
  const c4 = clone();
  c4.bands = c4.bands.filter((x) => x.id !== 'EXT20');
  c4.terminalYear = 1900;
  c4.time = { ...c4.time, bandId: 'B5' };
  assert.throws(() => core.serializeGame(c4), (e) => e.code === 'E_STATE_INVALID', '20c state 必须含 EXT20 档');
  const c5 = clone();
  c5.centuryExtension = false;
  assert.throws(() => core.serializeGame(c5), (e) => e.code === 'E_STATE_INVALID');
  const main = core.createGame({ seatId: 'seat.w7.main', entryYear: 1800, seed: 7, canonical: CANON });
  const mj = core.serializeGame(main);
  assert.equal(core.serializeGame(core.loadGame(mj)), mj, '主盘席存读档不变');
  const mainClone = JSON.parse(mj);
  mainClone.state.entryPeriod = 'X1914';
  assert.throws(() => core.serializeGame(mainClone.state), (e) => e.code === 'E_STATE_INVALID', '主盘席不得用 X× 入局期');
  // bandsForWorld 与 state.bands 一致（默认 base；centuryExtension:true 追加 EXT20）
  const norm = core.resolveCanonical(CANON);
  const baseOnly = core.bandsForWorld(norm.baseBands, { mainEndYear: norm.timeline.mainEndYear });
  assert.equal(baseOnly.map((x) => x.id).join(','), 'B0,B5');
  assert.equal(baseOnly.some((x) => x.id === 'EXT20'), false);
  const withExt = core.bandsForWorld(norm.baseBands, { mainEndYear: norm.timeline.mainEndYear, centuryExtension: true, extensionBand: norm.extensionBand, extensionEndYear: norm.timeline.extension.endYear });
  assert.equal(withExt.map((x) => x.id).join(','), 'B0,B5,EXT20');
  assert.deepEqual(withExt.map((x) => [x.id, x.startYear, x.endYear, x.periodYears]), a.bands.map((x) => [x.id, x.startYear, x.endYear, x.periodYears]), 'bandsForWorld 与 state.bands 一致');
  assert.equal(core.bandsForWorld(norm.baseBands, { mainEndYear: norm.timeline.mainEndYear, centuryExtension: false }).some((x) => x.id === 'EXT20'), false);
  assert.equal(core.computeClock(1945, withExt).bandId, 'EXT20');
  assert.equal(core.computeClock(1899, withExt).bandId, 'B5');
  assert.equal(core.computeClock(1900, withExt).bandId, 'EXT20');
  assert.equal(core.computeClock(2000, withExt).bandId, 'EXT20');
  // snapshotWorld / serializeWorld / loadWorld 保留 extension/entryPeriod/EXT20/2000
  const world = core.initializeWorld({ seed: 7, canonical: CANON });
  world.player = a;
  const snap = core.snapshotWorld(world);
  assert.equal(snap.player.summary.extension, '20c');
  assert.equal(snap.player.summary.centuryExtension, true);
  assert.equal(snap.player.summary.entryPeriod, 'X1914');
  assert.equal(snap.player.summary.entryYear, 1914);
  assert.equal(snap.player.summary.terminalYear, 2000);
  assert.equal(snap.player.summary.bandId, 'EXT20');
  const wj = core.serializeWorld(world);
  const wb = core.loadWorld(wj);
  assert.equal(core.serializeWorld(wb), wj, '含 20c 玩家 state 的世界存档往返一致');
  assert.equal(wb.player.extension, '20c');
  assert.equal(wb.player.centuryExtension, true);
  assert.equal(wb.player.entryPeriod, 'X1914');
  assert.equal(wb.player.world.terminalYear, 2000);
  assert.equal(wb.player.bands.some((x) => x.id === 'EXT20'), true);
  // 真实 canonical 冻结检查：无 20c 席、无 EXT20 档、无 X 入局期
  let realCanon = null;
  try {
    realCanon = await core.ensureCanonical();
  } catch (e) {
    realCanon = null;
  }
  if (realCanon) {
    assert.equal(realCanon.seats.some((x) => String(x.id).startsWith('seat.20c.')), false, '20c 席不得进入 canonical 120');
    assert.equal(realCanon.baseBands.some((x) => x.id === 'EXT20' || x.extension === true), false, 'canonical baseBands 不含 EXT20');
    assert.equal(realCanon.entryPeriods.some((x) => String(x.id).startsWith('X')), false, 'canonical ENTRY_PERIODS 不含 X 期');
    assert.equal(core.ERA_BANDS.some((x) => x.id === 'EXT20'), false, 'constants.ERA_BANDS 未被改');
    assert.equal(core.ENTRY_PERIODS.some((x) => String(x.id).startsWith('X')), false, 'constants.ENTRY_PERIODS 未被改');
  }
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 6) 真实 data 对接：ensureExtension('20c') + manifest/loader；真实 20c 种子席若落盘则自动发现
// ---------------------------------------------------------------------------
test('W7 真实 20c data：ensureExtension(\'20c\') 从 manifest/loader 注册席位/入局期；真实种子席（若已落盘）createGameAsync(content:bundle|auto/ext20c)→规则/节点/事件→存读档；未落盘则如实报告并验证自动路径给出 content_unavailable', async (t) => {
  core.disableRules();
  core.resetExtensions();
  let manifest;
  try {
    manifest = await import('../src/content/extension/20c/manifest.js');
  } catch (e) {
    core.resetExtensions();
    t.skip('20c manifest 尚未落盘：' + (e && e.message));
    return;
  }
  const ext = await core.ensureExtension('20c');
  assert.ok(ext.seats.length >= 6, 'manifest 应提供 ≥6 个 20c 席位元数据');
  assert.ok(ext.entryPeriods.length >= 6, 'manifest 应提供 ≥6 个扩展入局期');
  assert.equal(ext.entryPeriods.some((p) => p.id === 'X1914' && p.year === 1914), true);
  assert.equal(ext.terminalYear, 2000);
  assert.equal(typeof ext.loadContent, 'function', '20c loader 应可用（manifest/loader.js）');
  assert.equal(ext.entryPeriods.some((p) => /^E\d+$/.test(p.id)), false, '扩展入局期独立于 E0–E9');
  let canon = null;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    canon = null;
  }
  const seedIds = Array.isArray(manifest.EXT20_SEAT_IDS) && manifest.EXT20_SEAT_IDS.length > 0
    ? manifest.EXT20_SEAT_IDS
    : ext.seats.filter((s) => s.raw?.status === 'seed').map((s) => s.id);
  let loader = null;
  try {
    loader = await import('../src/content/extension/20c/loader.js');
  } catch (e) {
    loader = null;
  }
  const real = [];
  const missing = [];
  for (const sid of seedIds) {
    const meta = ext.seatById[sid];
    const year = meta ? meta.entryYear : null;
    let r = null;
    if (loader && typeof loader.loadExtensionSeatContent === 'function' && year !== null) {
      try {
        r = await loader.loadExtensionSeatContent(sid, year);
      } catch (e) {
        r = null;
      }
    }
    if (r && r.ok && r.bundle) real.push({ sid, year, r });
    else missing.push(sid);
  }
  t.diagnostic(`real 20c discovery: seeds=${seedIds.length} landed=${real.length} missing=${missing.length} (${missing.join(', ')})`);
  // 用真实 manifest 元数据创建 20c 席（不论种子包是否落盘，createGame 均可用；content 用自动 loader）
  const probeSid = seedIds[0];
  const probeYear = ext.seatById[probeSid].entryYear;
  const auto = await core.createGameAsync({ seatId: probeSid, entryYear: probeYear, centuryExtension: true, seed: 7, content: 'auto' });
  assert.equal(auto.extension, '20c');
  assert.equal(auto.centuryExtension, true);
  assert.equal(auto.entryPeriod, `X${probeYear}`);
  assert.equal(auto.world.terminalYear, 2000);
  assert.equal(auto.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(auto.seat.name, ext.seatById[probeSid].name, 'seat.name 来自 manifest（bundle.seat 也带 name）');
  const autoExt = await core.createGameAsync({ seatId: probeSid, entryYear: probeYear, centuryExtension: true, seed: 7, content: 'ext20c' });
  assert.equal(autoExt.extension, '20c');
  assert.equal(autoExt.entryPeriod, `X${probeYear}`);
  if (real.length === 0) {
    // 种子包尚未落盘 → auto 路径应如实 content_unavailable/未启用规则（不造假）
    assert.ok(auto.log.some((l) => l.kind === 'content_unavailable' || l.kind === 'content_not_initialized'), '真实 20c 种子席尚未落盘时应如实记 content_unavailable/content_not_initialized');
    assert.equal(auto.rules?.enabled === true, false, '未落盘内容不得启用规则（不造假）');
    assert.equal(autoExt.extension, '20c');
    assert.equal(autoExt.log.some((l) => l.kind === 'content_unavailable' || l.kind === 'content_not_initialized' || l.kind === 'content_loader_absent'), true);
    t.skip('20c 种子 6 席尚未落盘（writers 第二波）：manifest/loader 已对接（seats=' + ext.seats.length + ', entryPeriods=' + ext.entryPeriods.length + '）；夹具用例覆盖 20c 建局/推进/事件/节点/失败/存读档。真实席落盘后本用例自动运行。');
    core.disableRules();
    return;
  }
  for (const { sid, year, r } of real) {
    core.disableRules();
    core.ensureExtension('20c').catch(() => {});
    const s = await core.createGameAsync({ seatId: sid, entryYear: year, centuryExtension: true, seed: 1, canonical: canon ?? undefined, content: r.bundle });
    assert.equal(s.extension, '20c');
    assert.equal(s.centuryExtension, true);
    assert.equal(s.entryPeriod, `X${year}`);
    assert.equal(s.world.terminalYear, 2000);
    assert.equal(s.bands.some((b) => b.id === 'EXT20'), true);
    assert.equal(s.rules?.enabled, true, `真实 20c 席 ${sid} 应启用规则（content 有效）`);
    assert.ok(s.meta.content, 'state.meta.content 应设置');
    t.diagnostic(`real 20c seat ${sid}: year=${year} entryPeriod=${s.entryPeriod} eventDefs=${Object.keys(s.eventDefs || {}).length} nodeDefs=${Object.keys(s.nodeDefs || {}).length} failureConditions=${Object.keys(s.failureConditions || {}).length}`);
    // 真实 failureConditions（若有）：入口不得 wouldTrigger，入口 1 年不得自动 ending（同 W6 约定）
    const lf = core.listFailureConditions(s);
    if (lf.count > 0) {
      const bad = lf.conditions.filter((c) => c.wouldTrigger);
      assert.equal(bad.length, 0, `真实 20c 席 ${sid} 的 failureConditions 入口不得已满足（否则短推进误触发 ending）：${bad.map((x) => x.id).join(',')}`);
    }
    // 入口政策闭环（真实 20c 席应有可提带 execution 模板；不在本测试强制采纳，只验证 API 可用）
    const avail = core.listAvailablePolicyProposals(s);
    t.diagnostic(`real 20c seat ${sid}: availableProposals=${avail.length}`);
    // 推进 1 年（不要求节点一定触发；若触发则真实走一步）
    core.advanceYear(s);
    assert.equal(s.currentYear, year + 1);
    assert.equal(s.ending?.auto === true, false, `真实 20c 席 ${sid} 入口推进 1 年不得自动 ending`);
    const openN = core.listNodes(s, { status: 'open' }).nodes;
    if (openN.length > 0) {
      const n = openN[0];
      assert.ok(Array.isArray(n.thresholdEvidence), '节点视图应含 thresholdEvidence 字段');
      const step = core.advanceNodeStep(s, { nodeId: n.nodeId });
      t.diagnostic(`real 20c node step: ${sid} ${n.nodeId} → ok=${step.ok} status=${step.status} option=${step.optionId} errors=${JSON.stringify(step.errors || [])}`);
      assert.equal(step.ok, true);
      assert.deepEqual(step.errors || [], [], '真实 20c 节点步不应有内容错误');
    } else {
      t.diagnostic(`real 20c seat ${sid}: 1 年后无 open 节点（条件性，不强制）`);
    }
    const w = core.listEventWindows(s).windows;
    if (w.length > 0) {
      const win = w[0];
      const opt = win.options.find((o) => o.available);
      const res = opt ? core.resolveEventWindow(s, { windowId: win.windowId, optionId: opt.id }) : core.resolveEventWindow(s, { windowId: win.windowId, ignore: true });
      t.diagnostic(`real 20c event resolve: ${sid} ${win.windowId} → ok=${res.ok} status=${res.status} errors=${JSON.stringify(res.errors || [])}`);
      assert.ok(res.ok === true || res.status === 'not_available');
      assert.deepEqual(res.errors || [], []);
    }
    // 入口推进第 2 年：真实 failureConditions（若有）也不得 auto ending（W8 口径：入口 1–2 年不误触发）
    core.advanceYear(s);
    assert.equal(s.currentYear, year + 2);
    assert.equal(s.ending?.auto === true, false, `真实 20c 席 ${sid} 入口推进 2 年不得自动 ending`);
    assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false, `真实 20c 席 ${sid} 入口 2 年不应出现 ending tickLog`);
    // content:'auto' 与 bundle 结果一致（对象定义数）
    const sAuto = await core.createGameAsync({ seatId: sid, entryYear: year, centuryExtension: true, seed: 1, content: 'auto' });
    assert.equal(sAuto.extension, '20c');
    assert.equal(sAuto.entryPeriod, s.entryPeriod);
    assert.equal(Object.keys(sAuto.eventDefs || {}).length, Object.keys(s.eventDefs || {}).length, 'auto 路径应与 bundle 路径读到相同事件定义');
    assert.equal(Object.keys(sAuto.nodeDefs || {}).length, Object.keys(s.nodeDefs || {}).length);
    assert.equal(Object.keys(sAuto.failureConditions || {}).length, Object.keys(s.failureConditions || {}).length);
    // 存读档
    const j = core.serializeGame(s);
    const b = core.loadGame(j);
    core.enableRules(b);
    assert.equal(core.serializeGame(b), j);
    assert.equal(b.extension, '20c');
    assert.equal(b.entryPeriod, `X${year}`);
    assert.equal(b.world.terminalYear, 2000);
    assert.equal(b.bands.some((x) => x.id === 'EXT20'), true);
  }
  core.resetExtensions();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 7) 扩展描述归一化健壮性：只给 entryYears 的席位（无 entryPeriods）→ 自动派生 X<year>；entryPeriods 可乱序
// ---------------------------------------------------------------------------
test('W7 扩展元数据健壮性：只有 entryYears 的 20c 席自动派生 X<year> 入局期；entryPeriod 匹配 entryYear；未给 bands 时用 EXT20 默认档（1900–2000/5 年）', () => {
  core.disableRules();
  core.resetExtensions();
  const desc = core.registerExtension({
    id: '20c',
    seats: [{ id: 'seat.20c.min.one', name: '最小扩展席', entryYears: [1945, 1947], areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
    // 无 entryPeriods、无 bands、无 terminalYear → 派生 X1945/X1947；默认 EXT20 1900–2000 5 年；终年 2000
  });
  assert.equal(desc.entryPeriods.map((p) => p.id).join(','), 'X1945,X1947');
  assert.equal(desc.entryPeriods[0].year, 1945);
  assert.equal(desc.entryPeriods[1].year, 1947);
  assert.equal(desc.terminalYear, 2000);
  const s45 = core.createGame({ seatId: 'seat.20c.min.one', entryYear: 1945, centuryExtension: true, canonical: CANON });
  const s47 = core.createGame({ seatId: 'seat.20c.min.one', entryYear: 1947, centuryExtension: true, canonical: CANON });
  assert.equal(s45.entryPeriod, 'X1945');
  assert.equal(s47.entryPeriod, 'X1947');
  assert.equal(s45.entryPeriodIndex, 0);
  assert.equal(s47.entryPeriodIndex, 1);
  assert.equal(s45.bands[s45.bands.length - 1].id, 'EXT20');
  assert.equal(s45.bands[s45.bands.length - 1].endYear, 2000);
  assert.equal(s45.bands[s45.bands.length - 1].periodYears, 5);
  assert.equal(s45.world.terminalYear, 2000);
  assert.throws(() => core.createGame({ seatId: 'seat.20c.min.one', entryYear: 1946, centuryExtension: true, canonical: CANON }), (e) => e.code === 'E_ENTRY_YEAR_MISMATCH');
  core.resetExtensions();
  core.disableRules();
});
