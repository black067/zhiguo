// W1 数据层测试：区域包加载/校验/对账、seat/dossier 运行时接口、W1 扩展 schema。
// 运行：node --test --test-isolation=none "v8/tests/**/*.test.mjs"（从项目根）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateContent, validateBag, detectType, OBJECT_SCHEMAS, SCHEMA_VERSION,
} from '../src/content/validate.js';
import { AREA_PACK } from '../content-fixtures/area-pack.example.js';
import { POSITIVE_DATA } from '../content-fixtures/positive/manifest.js';
import packsNs, {
  AREA_PACKS, AREA_PACK_LOAD, AREA_PACK_REPORTS, AREA_IDS, BAND_IDS,
  getAreaPack, getAreaCells, getAreaCell, getAreaPackReport, getAreaCoverageReport,
  validateAreaPack, validateAreaPacks, normalizeAreaPack, loadAreaPacks, loadAreaPackModules, buildAreaRegistry,
  cellToAreaEra, packToAreaEras, GENERATION_YEARS, DEFAULT_NODE_CADENCE,
  createContentRuntime, defaultContentRuntime, createSeatContentLoader,
} from '../src/content/packs/index.js';
import * as canonical from '../src/content/canonical/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const V8 = path.resolve(HERE, '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));
const canonCell = (areaId, bandId) => (canonical.COVERAGE || []).find((c) => c.areaId === areaId && c.bandId === bandId);
const VALID_AREA_IDS = Object.keys(AREA_PACKS);
const AREAS_DIR = path.join(V8, 'src', 'content', 'packs', 'areas');
const AREA_FILES = existsSync(AREAS_DIR) ? readdirSync(AREAS_DIR).filter((f) => /^oz-\d+\.js$/.test(f)) : [];

// ---------------------------------------------------------------------------
// 区域包校验
// ---------------------------------------------------------------------------
test('W1 区域包夹具（OZ-01）：校验通过、6 格、状态按 canonical（B0○/B1–B5●）', () => {
  const rep = validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' });
  assert.equal(rep.ok, true, JSON.stringify(rep.errors.slice(0, 6)));
  assert.equal(rep.errors.length, 0);
  assert.equal(rep.counts.cells, 6);
  assert.equal(rep.counts.playable, 5);
  assert.equal(rep.counts.nonPlayable, 1);
  const b = rep.counts.byBand;
  assert.equal(b.B0.status, '○'); assert.equal(b.B0.playable, false);
  for (const band of ['B1', 'B2', 'B3', 'B4', 'B5']) { assert.equal(b[band].status, '●'); assert.equal(b[band].playable, true); }
  // 归一化字段
  assert.equal(rep.pack.id, 'OZ-01');
  assert.equal(rep.pack.cells.length, 6);
  assert.equal(rep.pack.networkLinks.length, 2);
  assert.deepEqual(rep.pack.cells.map((c) => c.bandId), ['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
  assert.ok(rep.pack.cells[0].positiveExamples.length >= 2);
  // 与 canonical 逐格一致
  for (const c of rep.pack.cells) {
    const cc = canonCell('OZ-01', c.bandId);
    assert.equal(c.playable, cc.playable, `OZ-01 ${c.bandId} playable`);
  }
});

test('区域包状态对账：playable/status 与 canonical COVERAGE 不一致 → E-PACK-004（可读错误，不静默吞）', () => {
  // OZ-01 B0 canonical 为 ○：改成 ● 必须报错
  const a = clone(AREA_PACK); a.cells[0].status = '●'; a.cells[0].playable = true;
  const ra = validateAreaPack(a, { expectedAreaId: 'OZ-01' });
  assert.equal(ra.ok, false);
  assert.ok(rulesOf(ra).has('E-PACK-004'));
  assert.ok(ra.errors.some((e) => e.rule_id === 'E-PACK-004' && /OZ-01\|B0/.test(e.message) && /不一致/.test(e.message)));
  // OZ-01 B1 canonical 为 ●：改成 ○ 必须报错
  const b = clone(AREA_PACK); b.cells[1].status = '○'; b.cells[1].playable = false;
  const rb = validateAreaPack(b, { expectedAreaId: 'OZ-01' });
  assert.equal(rb.ok, false);
  assert.ok(rulesOf(rb).has('E-PACK-004'));
  // status 与 playable 自相矛盾
  const c = clone(AREA_PACK); c.cells[1].playable = false;
  assert.ok(rulesOf(validateAreaPack(c, { expectedAreaId: 'OZ-01' })).has('E-PACK-004'));
});

test('区域包结构：缺格/重复格/未知档 → E-PACK-003；years 与 ERA_BANDS 不一致 → E-PACK-005', () => {
  const missing = clone(AREA_PACK); missing.cells = missing.cells.filter((c) => c.bandId !== 'B3');
  let r = validateAreaPack(missing, { expectedAreaId: 'OZ-01' });
  assert.equal(r.ok, false);
  assert.ok(rulesOf(r).has('E-PACK-003'));
  assert.ok(r.errors.some((e) => /B3/.test(e.message)));
  const dup = clone(AREA_PACK); dup.cells.push(clone(dup.cells[2]));
  r = validateAreaPack(dup, { expectedAreaId: 'OZ-01' });
  assert.ok(rulesOf(r).has('E-PACK-003'));
  const badBand = clone(AREA_PACK); badBand.cells[0].bandId = 'B9';
  r = validateAreaPack(badBand, { expectedAreaId: 'OZ-01' });
  assert.ok(rulesOf(r).has('E-PACK-003'));
  const badYears = clone(AREA_PACK); badYears.cells[0].years = { start: -9000, end: -3000 };
  r = validateAreaPack(badYears, { expectedAreaId: 'OZ-01' });
  assert.ok(rulesOf(r).has('E-PACK-005'));
});

test('区域包必填：overview/summary/activeConditions/forbiddenConcepts/positiveExamples≥2/composite/sources → E-PACK-006/007/008', () => {
  const cases = [
    ['E-PACK-006', (p) => { p.overview = ''; }],
    ['E-PACK-006', (p) => { p.cells[0].summary = ''; }],
    ['E-PACK-006', (p) => { p.cells[0].activeConditions = []; }],
    ['E-PACK-006', (p) => { p.cells[0].forbiddenConcepts = []; }],
    ['E-PACK-006', (p) => { p.cells[0].positiveExamples = [p.cells[0].positiveExamples[0]]; }],
    ['E-PACK-007', (p) => { delete p.cells[0].composite; }],
    ['E-PACK-007', (p) => { p.cells[0].composite = { is: 'yes', note: '' }; }],
    ['E-PACK-008', (p) => { p.cells[0].sources = []; }],
    ['E-PACK-008', (p) => { p.sources = []; }],
    ['E-PACK-009', (p) => { p.gaps = 'none'; }],
    ['E-PACK-001', (p) => { p.id = 'OZ-99'; }],
    ['E-PACK-002', (p) => { p.name = '错误名字'; }],
  ];
  for (const [rule, mutate] of cases) {
    const p = clone(AREA_PACK); mutate(p);
    const r = validateAreaPack(p, { expectedAreaId: 'OZ-01' });
    assert.equal(r.ok, false, `应失败的变异（${rule}）`);
    assert.ok(rulesOf(r).has(rule), `期望 ${rule}，实得 ${[...rulesOf(r)]}`);
  }
});

test('反时代错置/禁词不在区域包文案里写死：早档现代范畴、A 类词、预告、支持度、0–5 量分、固定家族、tier/unlock', () => {
  // ① B1 正例写“自由主义/民族主义” → 现代范畴早档报错
  const a = clone(AREA_PACK);
  a.cells[1].positiveExamples = [{ name: '自由主义', context: '（反例）', carriers: ['士人'] }, { name: '民族主义', context: '（反例）', carriers: ['士人'] }];
  const ra = validateAreaPack(a, { expectedAreaId: 'OZ-01' });
  assert.equal(ra.ok, false);
  assert.ok([...rulesOf(ra)].some((r) => r === 'E-ANACHRON-001' || r === 'E-ANACHRON-006'), [...rulesOf(ra)].join(','));
  // ② B0 正例写“王权—祭司—水利秩序”（first_plausible -3500，晚于 B0 结束年）→ E-ANACHRON-006
  const b = clone(AREA_PACK);
  b.cells[0].positiveExamples = [{ name: '王权—祭司—水利秩序', context: '（早于其首见期）', carriers: ['王'] }, { name: '互惠', context: '', carriers: ['长老'] }];
  const rb = validateAreaPack(b, { expectedAreaId: 'OZ-01' });
  assert.equal(rb.ok, false);
  assert.ok(rulesOf(rb).has('E-ANACHRON-006'), [...rulesOf(rb)].join(','));
  // ③ summary 含 A 类词 → E-ANACHRON-010；预告 → E-ANACHRON-008
  const c = clone(AREA_PACK); c.cells[2].summary += '这里的原始人社会逐渐形成国家。';
  assert.ok(rulesOf(validateAreaPack(c, { expectedAreaId: 'OZ-01' })).has('E-ANACHRON-010'));
  const d = clone(AREA_PACK); d.cells[3].summary += '这是前民族主义的时代。';
  assert.ok(rulesOf(validateAreaPack(d, { expectedAreaId: 'OZ-01' })).has('E-ANACHRON-008'));
  // ④ 支持度/组织度/文明等级/进度条 → E-TEXT-002
  for (const w of ['支持度', '组织度', '文明等级', '进度条']) {
    const x = clone(AREA_PACK); x.cells[4].summary += `此处考察${w}。`;
    const r = validateAreaPack(x, { expectedAreaId: 'OZ-01' });
    assert.ok(rulesOf(r).has('E-TEXT-002'), `${w} 应触发 E-TEXT-002`);
  }
  // ⑤ 0–5 分档 → E-QUANT-003；每席必须 N 个 → E-QUOTA-003；tier/unlock → E-STAGE-001
  const e = clone(AREA_PACK); e.cells[5].summary += '按 0-5 分评分。';
  assert.ok(rulesOf(validateAreaPack(e, { expectedAreaId: 'OZ-01' })).has('E-QUANT-003'));
  const f = clone(AREA_PACK); f.cells[5].summary += '每席必须 4 个传统。';
  assert.ok(rulesOf(validateAreaPack(f, { expectedAreaId: 'OZ-01' })).has('E-QUOTA-003'));
  const g = clone(AREA_PACK); g.cells[5].summary += '达到条件即可 unlock 下一档。';
  assert.ok(rulesOf(validateAreaPack(g, { expectedAreaId: 'OZ-01' })).has('E-STAGE-001'));
  // ⑥ 禁用键（support_score/family_count/effects…）→ E-QUANT/E-QUOTA
  const h = clone(AREA_PACK); h.cells[5].support_score = 9;
  const rh = validateAreaPack(h, { expectedAreaId: 'OZ-01' });
  assert.ok(rulesOf(rh).has('E-QUANT-002'), [...rulesOf(rh)].join(','));
  const i = clone(AREA_PACK); i.cells[5].family_count = 4;
  assert.ok(rulesOf(validateAreaPack(i, { expectedAreaId: 'OZ-01' })).has('E-QUOTA-001'));
  // ⑦ 编者注（gaps/notes）里的方法说明不误伤（如“不写支持度/主义”）
  const j = clone(AREA_PACK); j.gaps = ['本包不写“支持度/组织度”，也不写 0–5 分。'];
  j.notes = '编者注：不设 tier/unlock。';
  const rj = validateAreaPack(j, { expectedAreaId: 'OZ-01' });
  assert.equal(rj.ok, true, JSON.stringify(rj.errors.slice(0, 5)));
  // ⑧ forbiddenConcepts 里列出“自由主义/民族主义”是正当的（反错置负清单），不报错
  assert.ok(AREA_PACK.cells[0].forbiddenConcepts.some((s) => /自由主义/.test(s)));
});

test('区域包别名/容错：snake_case 字段、字符串正例与来源、networkLinks、坐标年份容错', () => {
  const raw = clone(AREA_PACK);
  // 转成 snake_case 变体
  const snake = {
    id: 'OZ-01', name: '东亚核心', overview: raw.overview, sources: raw.sources,
    network_nodes: raw.networkNodeRefs, coverage_note: raw.coverageNote, gaps: [],
    cells: raw.cells.map((c) => ({
      band_id: c.bandId, id: c.id, title: c.title, years: c.years, marker: c.status, playable: c.playable,
      summary: c.summary, active_conditions: c.activeConditions, forbidden_concepts: c.forbiddenConcepts,
      positive_examples: c.positiveExamples, composite: { is: c.composite.is, note: c.composite.note, attested: c.composite.attested, composite: c.composite.composite },
      transition_conditions: c.transitionConditions, sources: c.sources.map((s) => s.title), gap: c.gap || '',
    })),
  };
  const r = validateAreaPack(snake, { expectedAreaId: 'OZ-01' });
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 8)));
  assert.equal(r.pack.cells.length, 6);
  assert.equal(r.pack.cells[0].status, '○');
  assert.equal(r.pack.networkNodeRefs.length, 2);
  // 字符串正例/来源 → 可接受（正例给 warning 建议对象）
  const s = clone(AREA_PACK);
  s.cells[0].positiveExamples = ['祖先祭祀与互惠', '神圣秩序'];
  s.cells[0].sources = ['W1 夹具：字符串来源'];
  const rs = validateAreaPack(s, { expectedAreaId: 'OZ-01' });
  assert.equal(rs.ok, true, JSON.stringify(rs.errors.slice(0, 5)));
  assert.ok(rs.warnings.some((w) => w.rule_id === 'E-PACK-W03'));
  // 未知字段只 warning（不阻断），但会被列出
  const u = clone(AREA_PACK); u.cells[0].extraField = 'x';
  const ru = validateAreaPack(u, { expectedAreaId: 'OZ-01' });
  assert.equal(ru.ok, true);
  assert.ok(ru.warnings.some((w) => w.rule_id === 'E-PACK-W01' && /extraField/.test(w.message)));
});

// ---------------------------------------------------------------------------
// 加载器 / 注册表
// ---------------------------------------------------------------------------
test('loadAreaPacks（注入模块）：构建注册表；缺包/载入失败有可读报告，不抛', async () => {
  const ok = await loadAreaPacks({ modules: { 'OZ-01': { AREA_PACK } }, areaIds: ['OZ-01', 'OZ-02'] });
  assert.equal(ok.packs['OZ-01'].id, 'OZ-01');
  assert.equal(ok.reports['OZ-01'].ok, true);
  assert.equal(ok.missing.length, 1);
  assert.equal(ok.missing[0].areaId, 'OZ-02');
  assert.equal(ok.summary.expected, 2);
  assert.equal(ok.summary.valid, 1);
  assert.equal(ok.summary.missing, 1);
  assert.equal(ok.summary.cells, 6);
  assert.equal(ok.summary.playableCells, 5);
  assert.equal(ok.cellsByKey['OZ-01|B0'].status, '○');
  assert.ok(ok.cellsByArea['OZ-01'].length === 6);

  // 语法错/载入失败：注入的 importFn 抛出普通 Error → loadErrors，不抛
  const missing = await loadAreaPackModules({
    areaIds: ['OZ-01', 'OZ-02'],
    importFn: async (url) => {
      if (url.endsWith('oz-01.js')) { const e = new Error("Cannot find module 'x' imported from oz-01.js"); e.code = 'ERR_MODULE_NOT_FOUND'; throw e; }
      throw new SyntaxError('Unexpected token');
    },
  });
  assert.equal(missing.missing.length, 1);
  assert.equal(missing.missing[0].areaId, 'OZ-01');
  assert.equal(missing.loadErrors.length, 1);
  assert.equal(missing.loadErrors[0].areaId, 'OZ-02');
  assert.match(missing.loadErrors[0].error, /Unexpected token/);
  // 模块未导出 AREA_PACK → loadErrors（E-PACK-EXPORT 可读）
  const noExport = await loadAreaPackModules({ areaIds: ['OZ-01'], importFn: async () => ({ foo: 1 }) });
  assert.equal(noExport.loadErrors.length, 1);
  assert.match(noExport.loadErrors[0].error, /未导出/);
  assert.equal(noExport.loadErrors[0].code, 'E-PACK-EXPORT');
});

test('buildAreaRegistry：无效包不进 packs 但保留报告；cellsByArea 按 B0..B5 排序', () => {
  const bad = clone(AREA_PACK); bad.cells[0].status = '●'; bad.cells[0].playable = true;
  const built = buildAreaRegistry({ 'OZ-01': bad });
  assert.equal(built.packs['OZ-01'], undefined);
  assert.equal(built.reports['OZ-01'].ok, false);
  assert.ok(built.reports['OZ-01'].errors.some((e) => e.rule_id === 'E-PACK-004'));
  const shuffled = clone(AREA_PACK); shuffled.cells = [shuffled.cells[5], shuffled.cells[0], shuffled.cells[3], shuffled.cells[1], shuffled.cells[4], shuffled.cells[2]];
  const built2 = buildAreaRegistry({ 'OZ-01': shuffled });
  assert.equal(built2.reports['OZ-01'].ok, true);
  assert.deepEqual(built2.cellsByArea['OZ-01'].map((c) => c.bandId), ['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
});

test('真实区域包：加载报告自洽（valid+invalid=loaded；loaded+missing+loadErrors=13）；有效包 6 格且与 COVERAGE 逐格一致', () => {
  const load = AREA_PACK_LOAD;
  assert.equal(load.summary.expected, 13);
  assert.equal(load.summary.valid + load.summary.invalid, load.summary.loaded);
  assert.equal(load.summary.loaded + load.summary.missing + load.loadErrors.length, 13, JSON.stringify({ loaded: load.summary.loaded, missing: load.missing.length, loadErrors: load.loadErrors.length }));
  assert.equal(load.summary.valid, Object.keys(AREA_PACKS).length);
  assert.equal(load.summary.invalid, load.invalid.length);
  // 通过 / 未通过的 writer 文件都应在 AREA_PACK_REPORTS 里（present 但不通过 → 有可读 errors）
  for (const id of load.invalid) {
    const rep = AREA_PACK_REPORTS[id];
    assert.ok(rep && rep.ok === false && rep.errors.length > 0, `${id} 应保留可读错误`);
    for (const e of rep.errors) assert.ok(typeof e.rule_id === 'string' && typeof e.message === 'string' && e.message.length > 0);
  }
  for (const id of VALID_AREA_IDS) {
    const p = AREA_PACKS[id];
    assert.equal(p.id, id);
    assert.equal(p.cells.length, 6, `${id} 应为 6 格`);
    assert.deepEqual(p.cells.map((c) => c.bandId), BAND_IDS);
    for (const c of p.cells) {
      const cc = canonCell(id, c.bandId);
      assert.ok(cc, `${id} ${c.bandId} canonical COVERAGE 缺失`);
      assert.equal(c.playable === true, cc.playable === true, `${id} ${c.bandId} playable 与 canonical 不一致`);
      assert.equal(c.status, cc.playable ? '●' : '○');
    }
    assert.ok(p.overview.length > 0);
    assert.ok(p.gaps.every((g) => typeof g === 'string'));
  }
  // 注册表接口
  for (const id of VALID_AREA_IDS) {
    assert.equal(getAreaPack(id).id, id);
    assert.equal(getAreaCells(id).length, 6);
    assert.ok(getAreaCell(id, 'B0'));
    assert.equal(getAreaPackReport(id).ok, true);
  }
  assert.equal(getAreaPack('OZ-XX'), null);
  assert.deepEqual(getAreaCells('OZ-XX'), []);
  assert.equal(getAreaCell('OZ-XX', 'B0'), null);
});

test('真实区域包对账报告：已加载区包逐格与 canonical COVERAGE 一致（无 mismatch）', () => {
  const cov = getAreaCoverageReport();
  assert.equal(cov.expectedPacks, 13);
  assert.equal(cov.canonicalCells, 78);
  assert.equal(cov.rows.length, 13);
  for (const row of cov.rows) {
    assert.equal(row.cells.length, 6);
    if (row.present) for (const c of row.cells) assert.equal(c.match, true, `${row.areaId} ${c.bandId} expected ${c.expected} actual ${c.actual}`);
    else for (const c of row.cells) { assert.equal(c.actual, null); assert.equal(c.match, false); }
  }
  assert.equal(cov.matchingCells, cov.presentCells);
  for (const m of cov.mismatches) assert.equal(m.reason, 'missing-pack', `${m.areaId} ${m.bandId} ${m.reason}`);
});

test('W1 收尾门（13 区包齐全且有效时自动生效）：require-areas 语义、78 格 60●18○', (t) => {
  const load = AREA_PACK_LOAD;
  if (load.missing.length || load.invalid.length || load.loadErrors.length) {
    t.skip(`区包尚未齐全：valid=${load.summary.valid}/13 missing=${load.missing.length} invalid=${load.invalid.length} loadErrors=${load.loadErrors.length}`);
    return;
  }
  assert.equal(load.summary.valid, 13);
  const cov = getAreaCoverageReport();
  assert.equal(cov.ok, true, JSON.stringify(cov.mismatches.slice(0, 3)));
  assert.equal(cov.presentCells, 78);
  assert.equal(cov.matchingCells, 78);
  assert.equal(cov.playableCells, 60);
  assert.equal(cov.nonPlayableCells, 18);
  assert.equal(load.summary.cells, 78);
  assert.equal(load.summary.playableCells, 60);
  assert.equal(load.summary.nonPlayableCells, 18);
});

test('区域包 cell → area_era 映射：years/clock 由 canonical ERA_BANDS 派生；映射结果过 area_era schema', () => {
  const rep = validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' });
  const pack = rep.pack;
  const eras = packToAreaEras(pack);
  assert.equal(eras.length, 6);
  const b5 = eras[5];
  assert.equal(b5.id, 'OZ-01-B5');
  assert.equal(b5.area, 'OZ-01');
  assert.equal(b5.band, 'B5');
  assert.deepEqual(b5.years, { start_year: 1750, end_year: 1900 });
  assert.equal(b5.clock.years_per_period, 5);
  assert.equal(b5.clock.years_per_generation, GENERATION_YEARS);
  assert.equal(b5.clock.years_per_generation, 30);
  assert.equal(b5.clock.node_cadence, DEFAULT_NODE_CADENCE);
  assert.equal(b5.composite.is, false);
  assert.ok(b5.positive_examples.length >= 2);
  for (const era of eras) {
    const v = validateContent(era, { type: 'area_era' });
    assert.equal(v.ok, true, `${era.id}: ${JSON.stringify(v.errors.slice(0, 4))}`);
    assert.equal(detectType(era), 'area_era');
  }
  const b0 = eras[0];
  assert.equal(b0.clock.years_per_period, 250);
  assert.equal(b0.composite.is, true);
});

// ---------------------------------------------------------------------------
// W1 扩展 schema：production_fact / knowledge_item / region_cell / venue / network_node / network_edge / world_process / area_era
// ---------------------------------------------------------------------------
const SAMPLES = {
  production_fact: {
    id: 'fact.w1.sample.agriculture', region_id: 'SR-01-02', domain: 'agriculture', aspect: 'land',
    statement: '（W1 夹具）水田与灌溉设施在江南聚落中扩展', evidence: '（夹具）考古与文献示意',
    carrier: ['小农家庭', '村社'], constraint: '洪水与水利维护', trend: { direction: 'stable', evidence: '（夹具）' },
    valid_from: 900, valid_to: 1300, sources: ['W1 夹具：示意来源（非正文）'],
  },
  knowledge_item: {
    id: 'knowledge.w1.sample.rice', domain: 'agriculture', content: '（夹具）育秧、插秧与水利维护的实践知识',
    carriers: ['小农家庭', '老农'], transmission_mode: 'practice', status: 'transmitted',
    conditions: ['settled_agriculture'], sources: ['W1 夹具：示意来源（非正文）'],
  },
  region_cell: {
    id: 'region.w1.sample.jiangnan', area: 'OZ-01', subregion: 'SR-01-02', ecology: { terrain: '平原水网', water: '河湖灌溉' },
    production_fact_refs: ['fact.w1.sample.agriculture'], carrying_constraints: ['洪水与水利维护'],
    network_node_refs: ['node.w1.sample.port'], rollup_fields: ['pop', 'irrigated_land'],
  },
  venue: {
    id: 'venue.w1.sample.council', name: '（夹具）村社议事', who_enters: ['长老', '家主'], procedure: ['合议', '乡约'],
    veto_points: ['地方官'], scope: '村社', records_leakage: { records: '口传与乡约', leakage: '传闻' },
    active_when: ['settled_agriculture'], evidence: ['ev:venue-w1-sample'],
  },
  network_node: {
    id: 'node.w1.sample.port', type: 'port', area: 'OZ-01', region: 'SR-01-02', throughput: { goods: '米、丝', people: '商旅' },
    controller: '地方官府与行会', reachability_visibility: { reachability: '水路可达', visibility: 'public' },
    active_period: { from: 900, to: 1300 }, evidence: ['ev:node-w1-sample'],
  },
  network_edge: {
    id: 'edge.w1.sample.sea', family: 'trade_finance', channel: '海路', from: 'node.w1.sample.port', to: 'node.w1.sample.port2',
    carried: { goods: '米、丝、瓷', ideas: '（夹具）' }, direction: '双向', travel_time: '数日至月余', tolls: '（夹具）',
    chokepoints: ['海峡'], controllers: ['海商', '地方官府'], risks: ['风涛', '海禁'], active_from: 900, active_to: 1300,
    change_conditions: ['海禁政策'], variants: [], sources: ['W1 夹具：示意来源（非正文）'],
  },
  world_process: {
    id: 'process.w1.sample.print', scope: 'world', conditions: ['print_press'], stages: [{ name: '（夹具）出现', conditions: ['print_press'] }],
    propagation_rules: ['（夹具）经网络逐级传播'], anchor_refs: [], evidence: ['ev:process-w1-sample'],
  },
};

test('W1 扩展 schema 样例全部通过，且可自动判型（8 类）', () => {
  for (const [type, sample] of Object.entries(SAMPLES)) {
    assert.ok(OBJECT_SCHEMAS[type], `缺 schema: ${type}`);
    const v = validateContent(sample, { type });
    assert.equal(v.ok, true, `${type}: ${JSON.stringify(v.errors.slice(0, 5))}`);
    const auto = validateContent(sample);
    assert.equal(auto.ok, true, `${type} 自动判型失败：${JSON.stringify(auto.errors.slice(0, 3))}`);
    assert.equal(auto.type, type, `${type} 自动判型为 ${auto.type}`);
  }
});

test('W1 扩展 schema：必填/类型/枚举校验有效（不可空壳通过）', () => {
  // production_fact 缺 trend、枚举 aspect 非法
  { const s = clone(SAMPLES.production_fact); delete s.trend; assert.ok(rulesOf(validateContent(s, { type: 'production_fact' })).has('E-STRUCT-004')); }
  { const s = clone(SAMPLES.production_fact); s.aspect = 'score_5'; assert.ok(rulesOf(validateContent(s, { type: 'production_fact' })).has('E-STRUCT-006')); }
  // knowledge_item 缺 carriers；transmission_mode 非法
  { const s = clone(SAMPLES.knowledge_item); delete s.carriers; assert.ok(rulesOf(validateContent(s, { type: 'knowledge_item' })).has('E-STRUCT-004')); }
  { const s = clone(SAMPLES.knowledge_item); s.transmission_mode = 'cloud'; assert.ok(rulesOf(validateContent(s, { type: 'knowledge_item' })).has('E-STRUCT-006')); }
  // venue 缺 procedure
  { const s = clone(SAMPLES.venue); delete s.procedure; assert.ok(rulesOf(validateContent(s, { type: 'venue' })).has('E-STRUCT-004')); }
  // network_edge 缺 from/to；family 非空
  { const s = clone(SAMPLES.network_edge); delete s.to; assert.ok(rulesOf(validateContent(s, { type: 'network_edge' })).has('E-STRUCT-004')); }
  // world_process 缺 stages
  { const s = clone(SAMPLES.world_process); delete s.stages; assert.ok(rulesOf(validateContent(s, { type: 'world_process' })).has('E-STRUCT-004')); }
  // network_node 缺 throughput
  { const s = clone(SAMPLES.network_node); delete s.throughput; assert.ok(rulesOf(validateContent(s, { type: 'network_node' })).has('E-STRUCT-004')); }
  // region_cell 缺 rollup_fields
  { const s = clone(SAMPLES.region_cell); delete s.rollup_fields; assert.ok(rulesOf(validateContent(s, { type: 'region_cell' })).has('E-STRUCT-004')); }
  // area_era：positive_examples < 2、clock 拍长非法
  { const era = cellToAreaEra(validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' }).pack.cells[0], validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' }).pack); era.positive_examples = ['只有一个']; assert.ok(rulesOf(validateContent(era, { type: 'area_era' })).has('E-STRUCT-008')); }
  { const era = cellToAreaEra(validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' }).pack.cells[0], validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' }).pack); era.clock.years_per_period = 7; assert.ok(rulesOf(validateContent(era, { type: 'area_era' })).has('E-STRUCT-006')); }
  // W1 扩展对象同样受量化/配额禁字段约束
  { const s = clone(SAMPLES.knowledge_item); s.support_score = 60; assert.ok(rulesOf(validateContent(s, { type: 'knowledge_item' })).has('E-QUANT-002')); }
  { const s = clone(SAMPLES.production_fact); s.effects = { grain: 3 }; assert.ok(rulesOf(validateContent(s, { type: 'production_fact' })).has('E-QUANT-001')); }
  // 新类型进入 validateBag 的 ID 收集与冲突检测
  const bag = validateBag([{ type: 'production_fact', data: SAMPLES.production_fact }, { type: 'production_fact', data: clone(SAMPLES.production_fact) }], { checkRefs: false });
  assert.equal(bag.ok, false);
  assert.ok(bag.errors.some((e) => e.rule_id === 'E-STRUCT-003'));
});

// ---------------------------------------------------------------------------
// seat / dossier 运行时接口（W2/W3 骨架，用 W0 正例夹具注入）
// ---------------------------------------------------------------------------
function seatFixtureForCanonical() {
  const canonSeat = (canonical.SEATS || []).find((s) => s.areaId === 'OZ-01');
  assert.ok(canonSeat, 'canonical 应有 OZ-01 席位');
  const seat = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  const dossier = clone(POSITIVE_DATA['dossier.east-asia.late-qing-w0']);
  seat.id = canonSeat.id;
  seat.entry_year = canonSeat.entryYear;
  seat.start_year = canonSeat.entryYear;
  seat.entry_period = (canonSeat.entryPeriods && canonSeat.entryPeriods[0]) || 'E1';
  // dossier 与 seat 互指一致
  dossier.seat_refs = [canonSeat.id];
  dossier.currents_by_era[0].current_ref = dossier.currents_by_era[0].current_ref; // 保持夹具
  return { canonSeat, seat, dossier };
}

test('createContentRuntime：注入 seat 包后可 loadSeatContent（seat+dossier+areaPack+cell+bundle），入口年校验生效', async () => {
  const { canonSeat, seat, dossier } = seatFixtureForCanonical();
  const rt = createContentRuntime({ seatPackages: { [canonSeat.id]: { seat, dossier, objects: { actors: [], relations: [] } } } });
  // 默认 runtime 仍可用（独立状态）
  assert.ok(defaultContentRuntime.getAreaPack('OZ-01') === null || defaultContentRuntime.getAreaPack('OZ-01').id === 'OZ-01');
  const r = await rt.loadSeatContent(canonSeat.id, canonSeat.entryYear);
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 6)));
  assert.equal(r.status, 'ok');
  assert.equal(r.seat.id, canonSeat.id);
  assert.equal(r.dossier.id, seat.dossier_ref);
  assert.equal(r.entryYear, canonSeat.entryYear);
  assert.equal(r.bandId, canonSeat.entryBands?.[0] || r.bandId);
  assert.ok(r.bundle && r.bundle.seat === r.seat && r.bundle.dossier === r.dossier);
  assert.ok('eraContext' in r.bundle && 'areaPack' in r.bundle);
  assert.ok(Array.isArray(r.bundle.actors) && Array.isArray(r.bundle.relations));
  // 不传 entryYear 时用 canonical seat.entryYear
  const r0 = await rt.loadSeatContent(canonSeat.id);
  assert.equal(r0.ok, true);
  assert.equal(r0.entryYear, canonSeat.entryYear);
  // 非法入局年 → E-PACK-033（不抛、可读）
  const rBad = await rt.loadSeatContent(canonSeat.id, canonSeat.entryYear + 777);
  assert.equal(rBad.ok, false);
  assert.equal(rBad.status, 'invalid');
  assert.ok(rBad.errors.some((e) => e.rule_id === 'E-PACK-033'));
  // 未知席位 → E-PACK-030
  const rUnknown = await rt.loadSeatContent('seat.no.such', 0);
  assert.equal(rUnknown.ok, false);
  assert.equal(rUnknown.status, 'invalid');
  assert.ok(rUnknown.errors.some((e) => e.rule_id === 'E-PACK-030'));
  // 未注册/未落盘的 canonical 席位（W5+ 才写：文件不存在的席）→ missing（E-PACK-031），可读
  const other = (canonical.SEATS || []).find((s) => s.id !== canonSeat.id && (s.availableBands || []).length
    && !existsSync(path.join(V8, 'src', 'content', 'packs', 'seats', `${s.id}.js`)));
  if (other) {
    const rMissing = await rt.loadSeatContent(other.id, other.entryYear);
    assert.equal(rMissing.ok, false);
    assert.equal(rMissing.status, 'missing');
    assert.ok(rMissing.errors.some((e) => e.rule_id === 'E-PACK-031'));
  }
  // createSeatContentLoader 形状：async ({seatId, entryYear}) => result
  const loader = createSeatContentLoader(rt);
  const rl = await loader({ seatId: canonSeat.id, entryYear: canonSeat.entryYear });
  assert.equal(rl.ok, true);
  assert.equal(rl.seat.id, canonSeat.id);
});

test('loadSeatContent 校验：seat 缺必填字段/缺 dossier → invalid + 可读错误（不静默接受）', async () => {
  const { canonSeat, seat, dossier } = seatFixtureForCanonical();
  // ① seat 缺 evidence → E-EVID-001 / E-STRUCT-004
  const badSeat = clone(seat); delete badSeat.evidence;
  const rt1 = createContentRuntime({ seatPackages: { [canonSeat.id]: { seat: badSeat, dossier } } });
  const r1 = await rt1.loadSeatContent(canonSeat.id, canonSeat.entryYear);
  assert.equal(r1.ok, false);
  assert.equal(r1.status, 'invalid');
  const rules1 = new Set(r1.errors.map((e) => e.rule_id));
  assert.ok(rules1.has('E-EVID-001') || rules1.has('E-STRUCT-004'));
  // ② dossier 缺失（未注册、无内置）→ invalid + E-PACK-032
  const rt2 = createContentRuntime({ seatPackages: { [canonSeat.id]: { seat } } });
  const r2 = await rt2.loadSeatContent(canonSeat.id, canonSeat.entryYear);
  assert.equal(r2.ok, false);
  assert.equal(r2.status, 'invalid');
  assert.ok(r2.errors.some((e) => e.rule_id === 'E-PACK-032' || e.rule_id === 'E-PACK-021'));
  // ③ dossier_ref 与 dossier.id 不一致 → E-PACK-032
  const wrongDossier = clone(dossier); wrongDossier.id = 'dossier.mismatch';
  const rt3 = createContentRuntime({ seatPackages: { [canonSeat.id]: { seat, dossier: wrongDossier } } });
  const r3 = await rt3.loadSeatContent(canonSeat.id, canonSeat.entryYear);
  assert.equal(r3.ok, false);
  assert.ok(r3.errors.some((e) => e.rule_id === 'E-PACK-032'));
  // ④ seat.id 不是 canonical 席位 → E-PACK-030
  const badId = clone(seat); badId.id = 'seat.fake.one';
  const vr = rt1.validateSeatPackage(badId, dossier);
  assert.equal(vr.ok, false);
  assert.ok(vr.errors.some((e) => e.rule_id === 'E-PACK-030'));
});

test('dossier 注册表/加载接口：registerDossier → loadDossier ok；未落盘 → status missing（E-PACK-021）', async () => {
  const rt = createContentRuntime();
  const ref = 'dossier.east-asia.late-qing-w0';
  const d = clone(POSITIVE_DATA[ref]);
  assert.equal(rt.getDossier(ref), null);
  const miss = await rt.loadDossier(ref);
  assert.equal(miss.ok, false);
  assert.equal(miss.status, 'missing');
  assert.ok(miss.errors.some((e) => e.rule_id === 'E-PACK-021'));
  rt.registerDossier(ref, d);
  assert.deepEqual(rt.listDossiers(), [ref]);
  const ok = await rt.loadDossier(ref);
  assert.equal(ok.ok, true, JSON.stringify(ok.errors.slice(0, 4)));
  assert.equal(ok.dossier.id, ref);
  assert.equal(ok.source, 'memory');
  // 不合规 dossier → invalid + errors
  const bad = clone(d); delete bad.silences;
  rt.registerDossier('dossier.bad', bad);
  const rbad = await rt.loadDossier('dossier.bad');
  assert.equal(rbad.ok, false);
  assert.equal(rbad.status, 'invalid');
  assert.ok(rbad.errors.length > 0);
});

test('内容运行时门面：区域包接口与 AREA_PACK_LOAD 同步；getAreaCoverage 对账；缺失区包警告不阻断 seat 加载', async () => {
  const rt = defaultContentRuntime;
  for (const id of VALID_AREA_IDS) {
    assert.equal(rt.getAreaPack(id).id, id);
    assert.equal(rt.getAreaCells(id).length, 6);
  }
  const cov = rt.getAreaCoverage();
  assert.equal(cov.canonicalCells, 78);
  assert.equal(cov.expectedPacks, 13);
  assert.equal(cov.presentCells, VALID_AREA_IDS.length * 6);
  assert.equal(cov.mismatches.length, 78 - VALID_AREA_IDS.length * 6);
  // 运行时校验入口与独立函数一致
  const direct = validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' });
  assert.equal(rt.validateAreaPack(AREA_PACK, { expectedAreaId: 'OZ-01' }).ok, direct.ok);
  // 空运行时：loadSeatContent 仍返回可读缺失信息（区包缺失只 warning）
  const { canonSeat, seat, dossier } = seatFixtureForCanonical();
  const emptyRt = createContentRuntime({ packs: {} });
  emptyRt.registerSeatPackage(canonSeat.id, { seat, dossier });
  const r = await emptyRt.loadSeatContent(canonSeat.id, canonSeat.entryYear);
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 4)));
  assert.equal(r.areaPack, null);
  assert.ok(r.warnings.some((w) => w.rule_id === 'E-PACK-W34'));
});

test('W1 数据文件巡检：packs 文件均为 ESM 且无遗留 undefined 导出（静态 sanity）', () => {
  // schema 版本在 W1 未升主版本（向后兼容扩展）；W0 对象仍可用
  assert.equal(SCHEMA_VERSION, 'v8.1-w0.1');
  for (const type of ['tradition', 'current_idea', 'program', 'goal_cluster', 'policy', 'relation_instance', 'actor', 'institution', 'seat', 'dossier', 'era_context', 'event', 'outcome', 'formation_schema', 'term', 'world_mode']) {
    assert.ok(OBJECT_SCHEMAS[type], `W0 schema 缺失：${type}`);
  }
  // 所有已落盘的真实区包文件都应被 loader 识别：语法错/依赖错 → loadErrors 有可读 error（不静默吞、不抛）；
  // 读取计数自洽：loaded(已读到模块) + missing + loadErrors = 13。（writers 写作过程中允许个别文件暂有语法错，W1 收尾门另测。）
  const ld = AREA_PACK_LOAD;
  assert.equal(ld.summary.loaded + ld.missing.length + ld.loadErrors.length, 13, JSON.stringify({ loaded: ld.summary.loaded, missing: ld.missing.length, loadErrors: ld.loadErrors.length }));
  for (const le of ld.loadErrors) {
    assert.ok(le.areaId && le.file && typeof le.error === 'string' && le.error.length > 0, '载入失败须有可读错误');
  }
  for (const f of AREA_FILES) {
    if (ld.loadErrors.some((le) => le.file === f)) continue; // 暂有语法错的文件：已在 loadErrors 中可读记录
    const id = `OZ-${f.slice(3, 5)}`;
    assert.ok(AREA_IDS.includes(id), `未知区包文件 ${f}`);
    const rep = AREA_PACK_REPORTS[id];
    assert.ok(rep, `已落盘文件 ${f} 未进入报告`);
    // 报告必须可读：errors 每条都有 rule_id/message；ok 与 errors 一致
    assert.equal(rep.ok, rep.errors.length === 0);
    for (const e of rep.errors) { assert.ok(e.rule_id && e.message); }
  }
  void path; void readFileSync;
});
