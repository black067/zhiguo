// W0 数据层测试：canonical 硬结构、coverage 统计（真实 canonical 优先 + 夹具兜底）、world_mode 三案、缺口诚实。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validateCanonical, normalizeCanonical, validateContent } from '../src/content/validate.js';
import { POSITIVE_DATA } from '../content-fixtures/positive/manifest.js';
import * as fixtureCanonical from '../content-fixtures/canonical-test/index.js';
import { analyzeCoverage, formatCoverageText, loadCanonical, CANONICAL_ENTRY } from '../tools/coverage.mjs';

const CANONICAL_EXISTS = fs.existsSync(CANONICAL_ENTRY);
const realCanonical = CANONICAL_EXISTS ? await import(pathToFileURL(CANONICAL_ENTRY).href) : null;
const clone = (x) => JSON.parse(JSON.stringify(x));

test('canonical 夹具：硬结构全部正确（9/13/54/6/10/120=64+56/14/78=60●+18○/欧洲 15=12.5%）', () => {
  const r = validateCanonical(fixtureCanonical);
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 5)));
  const c = r.counts;
  assert.equal(c.auditRegions, 9); assert.equal(c.areas, 13); assert.equal(c.subregions, 54); assert.equal(c.bands, 6);
  assert.equal(c.entryPeriods, 10); assert.equal(c.seats, 120); assert.equal(c.mainListSeats, 64); assert.equal(c.sameBatchSeats, 56);
  assert.equal(c.networks, 14); assert.equal(c.networkFamilies, 6);
  assert.equal(c.coverageCells, 78); assert.equal(c.playableCells, 60); assert.equal(c.aiCells, 18);
  assert.equal(c.europeSeats, 15); assert.equal(c.europeShare, 0.125);
  assert.deepEqual([r.stats.bandPlayable.B0, r.stats.bandPlayable.B1, r.stats.bandPlayable.B2, r.stats.bandPlayable.B3, r.stats.bandPlayable.B4, r.stats.bandPlayable.B5], [1, 7, 13, 13, 13, 13]);
});

test('真实 canonical（若已落盘）：validateCanonical ok 且硬结构总数正确', { skip: !CANONICAL_EXISTS }, () => {
  const r = validateCanonical(realCanonical);
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 8)));
  const c = r.counts;
  assert.equal(c.auditRegions, 9); assert.equal(c.areas, 13); assert.equal(c.subregions, 54); assert.equal(c.bands, 6);
  assert.equal(c.entryPeriods, 10); assert.equal(c.seats, 120); assert.equal(c.mainListSeats, 64); assert.equal(c.sameBatchSeats, 56);
  assert.equal(c.networks, 14); assert.equal(c.networkFamilies, 6);
  assert.equal(c.coverageCells, 78); assert.equal(c.playableCells, 60); assert.equal(c.aiCells, 18);
  assert.equal(c.europeSeats, 15); assert.ok(Math.abs(c.europeShare - 0.125) < 1e-12);
  assert.deepEqual([r.stats.bandPlayable.B0, r.stats.bandPlayable.B1, r.stats.bandPlayable.B2, r.stats.bandPlayable.B3, r.stats.bandPlayable.B4, r.stats.bandPlayable.B5], [1, 7, 13, 13, 13, 13]);
  // 每内容区/每审核大区都有可玩席
  for (const [id, a] of Object.entries(r.stats.perArea)) assert.ok(a.total >= 1, `${id} 无席`);
  for (const [id, n] of Object.entries(r.stats.perAuditRegion)) assert.ok(n >= 1, `${id} 无席`);
  // W1：AI 实体 60–80、继任边 450–600 已补（canonical 冻结数字不变）；不再有 W01/W02 缺口警告
  assert.ok(c.aiEntities >= 60 && c.aiEntities <= 80, `AI 实体 ${c.aiEntities} 应在 60–80`);
  assert.ok(c.successorEdges >= 450 && c.successorEdges <= 600, `继任边 ${c.successorEdges} 应在 450–600`);
  assert.equal(r.warnings.filter((w) => ['E-CANON-W01', 'E-CANON-W02'].includes(w.rule_id)).length, 0, JSON.stringify(r.warnings));
  // 若 canonical 明确提供了 W1 计数（WORLD_META），须与实际导出一致
  const wm = r.norm.worldMeta || {};
  if (typeof wm.counts?.aiEntitiesW1 === 'number') assert.equal(wm.counts.aiEntitiesW1, c.aiEntities);
  if (typeof wm.counts?.successorEdges === 'number') assert.equal(wm.counts.successorEdges, c.successorEdges);
});

test('真实 canonical：覆盖矩阵与 SEATS 推导一致；拉皮塔—新几内亚 crossArea 计入 ⑬ B1（●）', { skip: !CANONICAL_EXISTS }, () => {
  const r = validateCanonical(realCanonical);
  const norm = r.norm;
  // 逐格交叉核对（validateCanonical 内已做，这里再断言关键格）
  const cell = (a, b) => norm.coverageCells.find((c) => c.areaId === a && c.bandId === b);
  assert.equal(cell('OZ-13', 'B1').playable, true);
  assert.equal(cell('OZ-13', 'B2').playable, true);
  assert.equal(cell('OZ-13', 'B0').playable, false);
  assert.equal(cell('OZ-12', 'B0').playable, true);
  // 区席数按 primary（⑫3 / ⑬6），跨区不重复计
  assert.equal(r.stats.perArea['OZ-12'].total, 3);
  assert.equal(r.stats.perArea['OZ-13'].total, 6);
  assert.equal(r.stats.perArea['OZ-07'].total, 15);
  // 主名单 64、同批 56
  assert.equal(r.stats.perArea['OZ-01'].main + r.stats.perArea['OZ-02'].main, 10);
});

test('coverage 报告：真实 canonical → 矩阵 13×6、每档计数、types/nonState、缺口诚实（不臆造达标）', { skip: !CANONICAL_EXISTS }, () => {
  const rep = analyzeCoverage(realCanonical, { source: 'canonical', sourcePath: CANONICAL_ENTRY });
  assert.equal(rep.hard.ok, true);
  assert.equal(rep.counts.seats, 120);
  assert.equal(rep.counts.playableCells, 60);
  assert.equal(rep.counts.aiCells, 18);
  assert.equal(rep.matrix.length, 13);
  for (const row of rep.matrix) { assert.equal(row.cells.length, 6); for (const c of row.cells) assert.ok(c.marker === '●' || c.marker === '○'); }
  // 每档 ● 计数
  const bandCounts = {};
  for (const row of rep.matrix) for (const c of row.cells) if (c.marker === '●') bandCounts[c.bandId] = (bandCounts[c.bandId] || 0) + 1;
  assert.deepEqual([bandCounts.B0, bandCounts.B1, bandCounts.B2, bandCounts.B3, bandCounts.B4, bandCounts.B5], [1, 7, 13, 13, 13, 13]);
  // 欧洲 15/120=12.5% 通过；配额目标项明确标注 status
  const eu = rep.quotaChecks.find((q) => q.id === 'europe-share');
  assert.equal(eu.status, 'pass');
  assert.equal(rep.counts.europeSeats, 15);
  // W1：AI 实体 60–80、继任边 450–600、AI-only 构成多样性——有字段可统计时应如实 pass，不得再写“缺数据”
  const ai = rep.quotaChecks.find((q) => q.id === 'ai-entities');
  assert.equal(ai.status, 'pass', ai.detail);
  assert.match(ai.detail, /72|6[0-9]|7[0-9]|80/);
  const succ = rep.quotaChecks.find((q) => q.id === 'successor-edges');
  assert.equal(succ.status, 'pass', succ.detail);
  assert.match(succ.detail, /4[5-9][0-9]|5[0-9][0-9]|600/);
  const aiBal = rep.quotaChecks.find((q) => q.id === 'ai-only-balance');
  assert.equal(aiBal.status, 'pass', aiBal.detail);
  assert.match(aiBal.detail, /类|非边缘类/);
  // 真正无字段的项仍须诚实标 missing_data（不能显示 pass）
  const noField = rep.quotaChecks.find((q) => q.id === 'non-europe-internal');
  assert.equal(noField.status, 'missing_data');
  // 配额缺口（每大区≥10%）如实列出，不改成 pass
  const below = rep.quotaChecks.filter((q) => q.id.startsWith('ar-share:') && q.status !== 'pass');
  for (const b of below) assert.match(b.detail, /低于 10%/);
  assert.ok(Array.isArray(rep.gaps) && rep.gaps.length >= 2);
  // 每区 ≥2 类型：真实 canonical 有 type 字段，可统计
  const areaTypes = rep.quotaChecks.filter((q) => q.id.startsWith('area-types:'));
  assert.equal(areaTypes.length, 13);
  for (const q of areaTypes) assert.notEqual(q.status, 'missing_data');
  // 文本可读
  const text = formatCoverageText(rep);
  assert.match(text, /审核大区 9\/9/);
  assert.match(text, /覆盖矩阵 78\/78 格：● 60\/60、○ 18\/18/);
  assert.match(text, /欧洲—地中海：15\/120 = 12\.5%/);
  assert.match(text, /配额\/覆盖目标/);
});

test('coverage 夹具回退：loadCanonical({forceFixture:true}) 标记 fixture；analyzeCoverage 仍给出硬结构通过', async () => {
  const loaded = await loadCanonical({ forceFixture: true });
  assert.equal(loaded.isFixture, true);
  const rep = analyzeCoverage(loaded.raw, loaded);
  assert.equal(rep.hard.ok, true);
  assert.equal(rep.counts.seats, 120);
  assert.equal(rep.counts.playableCells, 60);
  assert.equal(rep.counts.aiCells, 18);
  assert.equal(rep.isFixture, true);
  assert.match(formatCoverageText(rep), /工程夹具/);
});

test('硬结构错误可被检出：缺一席 / 篡改覆盖格 / 改主名单计数 / 改欧洲席数', () => {
  const m = fixtureCanonical;
  // ① 少一席
  const fewer = { ...m, SEATS: m.SEATS.slice(0, 119) };
  const r1 = validateCanonical(fewer);
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some((e) => e.rule_id === 'E-CANON-001' && /seats 应为 120/.test(e.message)));
  // ② 某一格 playable 被改
  const cells = m.COVERAGE.map((c) => ({ ...c }));
  const idx = cells.findIndex((c) => c.areaId === 'OZ-01' && c.bandId === 'B0');
  assert.ok(idx >= 0);
  cells[idx].playable = true; cells[idx].status = '●';
  const r2 = validateCanonical({ ...m, COVERAGE: cells });
  assert.equal(r2.ok, false);
  assert.ok(r2.errors.some((e) => e.rule_id === 'E-CANON-007' || e.rule_id === 'E-CANON-008'));
  // ③ 少一个同批席（只改 listGroup）
  const seats = m.SEATS.map((s) => ({ ...s }));
  const lastSame = seats.findLastIndex((s) => s.listGroup === 'same_batch');
  seats[lastSame].listGroup = 'main';
  const r3 = validateCanonical({ ...m, SEATS: seats });
  assert.equal(r3.ok, false);
  assert.ok(r3.errors.some((e) => e.rule_id === 'E-CANON-004'));
  // ④ 网络族数错
  const nets = m.NETWORKS.map((n) => ({ ...n }));
  const f = nets.find((n) => n.familyId !== 'trade_finance');
  f.familyId = 'trade_finance';
  const r4 = validateCanonical({ ...m, NETWORKS: nets });
  assert.equal(r4.ok, false);
  assert.ok(r4.errors.some((e) => e.rule_id === 'E-CANON-010'));
});

test('world_mode 三案：historical_mixed 为默认/推荐、fictional_composite、strict_real 齐备（真实 canonical 或夹具）', () => {
  const raw = realCanonical || fixtureCanonical;
  const n = normalizeCanonical(raw);
  const ids = n.worldModes.map((m) => m.id);
  for (const m of ['historical_mixed', 'fictional_composite', 'strict_real']) assert.ok(ids.includes(m), `缺 world_mode ${m}`);
  const def = n.worldModes.find((m) => m.isDefault);
  assert.ok(def, '缺 default world_mode');
  assert.equal(def.id, 'historical_mixed');
  assert.equal(raw.WORLD_MODE_DEFAULT || raw.DEFAULT_WORLD_MODE || 'historical_mixed', 'historical_mixed');
});

test('world_mode 三案都被 schema 接受（seat.entry_card.world_mode），非法值拒绝', () => {
  for (const m of ['historical_mixed', 'fictional_composite', 'strict_real']) {
    const d = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
    d.entry_card.world_mode = m;
    const r = validateContent(d, { type: 'seat' });
    assert.equal(r.ok, true, `${m}: ${JSON.stringify(r.errors.slice(0, 3))}`);
  }
  const bad = clone(POSITIVE_DATA['seat.oz01.w0-fixture']);
  bad.entry_card.world_mode = 'unlock_modern';
  assert.equal(validateContent(bad, { type: 'seat' }).ok, false);
});

test('规范读取适配：camelCase（world-architect 形状）与 snake_case 别名都能读出同一计数', () => {
  const camel = {
    AUDIT_REGIONS: [{ id: 'AR-1', name: 'a' }],
    AREAS: [{ id: 'OZ-1', name: 'z', auditRegionId: 'AR-1' }],
    SUBREGIONS: [{ id: 'SR-1', name: 's', areaId: 'OZ-1' }],
    ERA_BANDS: [{ id: 'B0', name: 'b', startYear: -10000, endYear: -3500, turnYears: 250 }],
    ENTRY_PERIODS: [{ id: 'E0', year: -10000, bandId: 'B0' }],
    SEATS: [{ id: 'seat.x', name: 'n', areaId: 'OZ-1', entryYear: -9000, listGroup: 'main', availableBands: ['B0'], type: 'kingdom' }],
    NETWORKS: [{ id: 'NET-1', familyId: 'f', name: 'n' }],
    WORLD_MODES: [{ id: 'historical_mixed', label: 'x', isDefault: true }],
  };
  const snake = {
    AUDIT_REGIONS: [{ id: 'AR-1', name: 'a' }],
    OP_ZONES: [{ id: 'OZ-1', name: 'z', audit_region_id: 'AR-1' }],
    SUBREGIONS: [{ id: 'SR-1', name: 's', area_id: 'OZ-1' }],
    ERA_BANDS: [{ id: 'B0', name: 'b', start_year: -10000, end_year: -3500, years_per_period: 250 }],
    ENTRY_PERIODS: [{ id: 'E0', entry_year: -10000, band_id: 'B0' }],
    SEATS: [{ id: 'seat.x', name: 'n', op_zone_id: 'OZ-1', entry_year: -9000, roster: 'main', available_bands: ['B0'], polity_type: 'kingdom' }],
    NETWORKS: [{ id: 'NET-1', family_id: 'f', name: 'n' }],
    WORLD_MODES: ['historical_mixed', 'fictional_composite', 'strict_real'],
  };
  const a = normalizeCanonical(camel); const b = normalizeCanonical(snake);
  for (const k of ['auditRegions', 'areas', 'subregions', 'bands', 'entryPeriods', 'seats', 'networks']) {
    assert.equal(a[k].length, b[k].length, k);
  }
  assert.equal(a.seats[0].areaId, b.seats[0].areaId);
  assert.equal(a.seats[0].listGroup, b.seats[0].listGroup);
  assert.equal(a.seats[0].type, b.seats[0].type);
  assert.equal(a.bands[0].turnYears, b.bands[0].turnYears);
  assert.equal(a.entryPeriods[0].year, b.entryPeriods[0].year);
  assert.equal(a.networks[0].familyId, b.networks[0].familyId);
  assert.equal(a.worldModes[0].id, 'historical_mixed');
  assert.equal(a.worldModes[0].isDefault, true);
  assert.equal(b.worldModes.length, 3);
  assert.deepEqual(b.worldModes.map((m) => m.id), ['historical_mixed', 'fictional_composite', 'strict_real']);
});
