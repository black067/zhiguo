// W8 数据层测试：20 世纪扩展（20c）独立接入 —— manifest 20/20 席 + 10 节点 + 5 继任边、种子 20 席 validate/load/0E0W/入口 eligible 20/20、
// 主盘冻结（EXT20/X 期仅 extension:'20c'）、负例、真实节点 10/10、真实 events/failureConditions/thresholds 发现、edges 校验、独立计数与收尾门。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EXT20_META, EXT20_ENTRY_PERIODS, EXT20_ENTRY_YEARS, EXT20_SEAT_IDS, EXT20_RESERVED_SEAT_IDS, EXT20_ALL_SEAT_IDS,
  EXT20_SEATS, EXT20_SEATS_BY_ID, EXT20_NODE_IDS, EXT20_NODE_SPECS, EXT20_TERMINAL_YEAR, EXT20_BANDS, EXT20_BAND_ID,
  EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges,
} from '../src/content/extension/20c/manifest.js';
import { validateExtensionSeat, loadExtensionSeatContent, loadExtensionSeatContents, scanExtensionSeats, buildExtensionBundle } from '../src/content/extension/20c/loader.js';
import { validateContent } from '../src/content/validate.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import { SEAT_PACK_FILES, W7_SEAT_IDS, W6_SEAT_IDS } from '../src/content/packs/index.js';
import * as canonical from '../src/content/canonical/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const EXT20_EXPECTED_SEEDS = [
  // W7 6
  'seat.20c.europe-mediterranean.german-empire-1914', 'seat.20c.north-america.usa-1933', 'seat.20c.sub-saharan-africa.ghana-1957',
  'seat.20c.east-asia-core.japan-1945', 'seat.20c.east-asia-core.prc-1949', 'seat.20c.south-asia.india-1947',
  // W8 14
  'seat.20c.europe-mediterranean.russian-revolution-1917', 'seat.20c.europe-mediterranean.weimar-1919', 'seat.20c.europe-mediterranean.italy-1922', 'seat.20c.europe-mediterranean.soviet-1985',
  'seat.20c.sub-saharan-africa.south-africa-1994', 'seat.20c.east-asia-core.china-republic-1911', 'seat.20c.east-asia-core.china-reform-1978',
  'seat.20c.south-asia.india-colonial-1919', 'seat.20c.southeast-asia.drv-1954', 'seat.20c.sub-saharan-africa.nigeria-1960',
  'seat.20c.mesoamerica.cuba-1959', 'seat.20c.andes-south-america.brazil-1964', 'seat.20c.west-asia-north-africa.egypt-1952', 'seat.20c.west-asia-north-africa.iran-1979',
];
const EXT20_EXPECTED_NODES = [
  'node.20c.july-crisis-1914', 'node.20c.ww2-end-1945', 'node.20c.partition-1947',
  'node.20c.russian-revolution-1917', 'node.20c.versailles-1919', 'node.20c.great-depression-1929', 'node.20c.udhr-1948',
  'node.20c.1968', 'node.20c.oil-crisis-1973', 'node.20c.1989-91',
];

test('20c manifest（W8）：20 席全部 seed、0 预留、10 节点、5 继任边、19 X 期；canonical 冻结不变（120 席/B0–B5/E0–E9；20c 不在 SEAT_PACK_FILES）', () => {
  assert.equal(EXT20_META.id, 'EXT-20C');
  assert.equal(EXT20_META.extension, '20c');
  assert.equal(EXT20_META.terminalYear, 2000);
  assert.equal(EXT20_META.bandId, 'EXT20');
  assert.equal(EXT20_META.seedCount, 20);
  assert.equal(EXT20_META.plannedCount, 20);
  assert.equal(EXT20_META.plannedReservedCount, 0);
  assert.equal(EXT20_META.canonicalSeatCount, 120);
  assert.deepEqual([...EXT20_SEAT_IDS].sort(), [...EXT20_EXPECTED_SEEDS].sort());
  assert.equal(EXT20_SEAT_IDS.length, 20);
  assert.equal(EXT20_RESERVED_SEAT_IDS.length, 0, 'W8：预留为 0（14 席已提升为 seed）');
  assert.equal(EXT20_ALL_SEAT_IDS.length, 20);
  assert.equal(EXT20_SEATS.length, 20);
  for (const s of EXT20_SEATS) { assert.equal(s.status, 'seed', `${s.id} 应为 seed`); assert.equal(s.listGroup, '20c-seed', `${s.id} listGroup`); }
  assert.deepEqual([...EXT20_NODE_IDS].sort(), [...EXT20_EXPECTED_NODES].sort());
  assert.equal(EXT20_NODE_IDS.length, 10);
  assert.equal(EXT20_NODE_SPECS.length, 10);
  for (const n of EXT20_NODE_SPECS) { assert.ok(EXT20_NODE_IDS.includes(n.id)); assert.ok(EXT20_ALL_SEAT_IDS.includes(n.seatId), `节点 ${n.id} 的 seatId ${n.seatId} 应为 20c 席`); assert.ok(typeof n.year === 'number'); assert.ok(typeof n.title === 'string' && n.title); }
  assert.equal(EXT20_TERMINAL_YEAR, 2000);
  assert.equal(EXT20_BAND_ID, 'EXT20');
  assert.equal(EXT20_BANDS[0].id, 'EXT20'); assert.equal(EXT20_BANDS[0].startYear, 1900); assert.equal(EXT20_BANDS[0].endYear, 2000);
  assert.equal(EXT20_ENTRY_PERIODS.length, 19);
  for (const p of ['X1911', 'X1914', 'X1917', 'X1919', 'X1922', 'X1933', 'X1945', 'X1947', 'X1949', 'X1952', 'X1954', 'X1957', 'X1959', 'X1960', 'X1964', 'X1978', 'X1979', 'X1985', 'X1994']) {
    assert.ok(EXT20_ENTRY_PERIODS.some((x) => x.id === p), `缺 X 期 ${p}`);
    assert.ok(EXT20_ENTRY_YEARS.includes(Number(p.slice(1))), `缺 X 期年份 ${p}`);
  }
  for (const p of EXT20_ENTRY_PERIODS) { assert.match(p.id, /^X\d{4}$/); assert.equal(p.id, `X${p.year}`); assert.equal(typeof p.label, 'string'); }
  for (const s of EXT20_SEATS) {
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.includes(s.entryYear), `${s.id} entryYears`);
    assert.equal(s.entryPeriod, `X${s.entryYear}`, `${s.id} entryPeriod`);
    assert.equal(s.bandId, 'EXT20');
    assert.ok(s.areaId && /^OZ-\d\d$/.test(s.areaId), `${s.id} areaId`);
  }
  // 主盘冻结：canonical 120 席、B0–B5、E0–E9；20c 不在 canonical SEATS、不在 SEAT_PACK_FILES
  assert.equal((canonical.SEATS || []).length, 120);
  const canonIds = new Set((canonical.SEATS || []).map((s) => s.id));
  for (const id of EXT20_ALL_SEAT_IDS) { assert.ok(!canonIds.has(id), `20c 席 ${id} 不应在 canonical SEATS`); assert.ok(!SEAT_PACK_FILES[id], `20c 席 ${id} 不应在 canonical SEAT_PACK_FILES`); }
  assert.deepEqual((canonical.ERA_BANDS || []).map((b) => b.id), ['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
  assert.deepEqual((canonical.ENTRY_PERIODS || []).map((p) => p.id), ['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9']);
  assert.equal(W7_SEAT_IDS.length, 20); assert.equal(W6_SEAT_IDS.length, 24);
  assert.equal(Object.keys(SEAT_PACK_FILES).length, 120, 'W8：canonical 120 席全部登记');
  for (const id of EXT20_SEAT_IDS) assert.ok(!W7_SEAT_IDS.includes(id));
});

test('20c 继任/换席边（W8 新增；独立于 canonical 480 边）：5 条核心边结构/条件性/目标席存在/唯一 edgeId；负例校验；manifest/loader 同导出；scan 计数', async () => {
  assert.ok(Array.isArray(EXT20_SUCCESSOR_EDGES));
  assert.ok(EXT20_SUCCESSOR_EDGES.length >= 5, `至少 5 条继任边（实际 ${EXT20_SUCCESSOR_EDGES.length}）`);
  assert.deepEqual([...EXT20_EDGE_IDS].sort(), [...EXT20_SUCCESSOR_EDGES.map((e) => e.edgeId || e.id)].sort());
  const expectedEdges = [
    ['seat.20c.europe-mediterranean.german-empire-1914', 'seat.20c.europe-mediterranean.weimar-1919', 1919],
    ['seat.20c.east-asia-core.china-republic-1911', 'seat.20c.east-asia-core.prc-1949', 1949],
    ['seat.20c.east-asia-core.prc-1949', 'seat.20c.east-asia-core.china-reform-1978', 1978],
    ['seat.20c.south-asia.india-colonial-1919', 'seat.20c.south-asia.india-1947', 1947],
    ['seat.20c.europe-mediterranean.russian-revolution-1917', 'seat.20c.europe-mediterranean.soviet-1985', 1985],
  ];
  for (const [from, to, year] of expectedEdges) {
    const e = EXT20_SUCCESSOR_EDGES.find((x) => (x.from === from || x.fromSeatId === from) && (x.to === to || x.toSeatId === to));
    assert.ok(e, `缺继任边 ${from.split('.').pop()} → ${to.split('.').pop()}`);
    assert.equal(e.year, year, `边 ${e.edgeId} year`);
    assert.ok(EXT20_ALL_SEAT_IDS.includes(e.from), `edge.from 应为 20c 席：${e.from}`);
    assert.ok(EXT20_ALL_SEAT_IDS.includes(e.to), `edge.to 应为 20c 席：${e.to}`);
    assert.equal(e.toSeatId, e.to, 'toSeatId 与 to 一致');
    assert.equal(e.fromSeatId, e.from, 'fromSeatId 与 from 一致');
    assert.ok(typeof e.edgeId === 'string' && typeof e.id === 'string' && e.id === e.edgeId);
    assert.ok(typeof e.certainty === 'string' && e.certainty.length > 0);
    assert.ok(Array.isArray(e.conditions) && e.conditions.length >= 1 && e.conditions.every((c) => typeof c === 'string'));
    assert.ok(typeof e.evidenceStatus === 'string' && e.evidenceStatus.length > 0);
    assert.ok(typeof e.note === 'string' && e.note.length > 0, `edge ${e.edgeId} 应有 note（条件性/非唯一正史说明）`);
    // engine 归一化兼容字段
    assert.equal(e.kind, 'succession'); assert.equal(e.edgeKind, 'succession'); assert.equal(e.status, 'active'); assert.ok(typeof e.label === 'string' && e.label.length > 0);
    assert.ok(Array.isArray(e.evidence) && Array.isArray(e.disputes));
    assert.equal(e.year >= 1900 && e.year <= 2000, true);
  }
  const v = validateExtensionEdges();
  assert.equal(v.ok, true, JSON.stringify(v.errors));
  assert.equal(v.count, EXT20_SUCCESSOR_EDGES.length);
  // 负例
  const dup = [...EXT20_SUCCESSOR_EDGES, { ...EXT20_SUCCESSOR_EDGES[0] }];
  const vDup = validateExtensionEdges(dup);
  assert.equal(vDup.ok, false); assert.ok(rulesOf(vDup).has('E-EXT20-EDGE-002'), [...rulesOf(vDup)].join(','));
  const badSeat = validateExtensionEdges([{ ...EXT20_SUCCESSOR_EDGES[0], edgeId: 'X1', id: 'X1', to: 'seat.20c.no.such', toSeatId: 'seat.20c.no.such' }]);
  assert.equal(badSeat.ok, false); assert.ok(rulesOf(badSeat).has('E-EXT20-EDGE-003'));
  const selfLoop = validateExtensionEdges([{ ...EXT20_SUCCESSOR_EDGES[0], edgeId: 'X2', id: 'X2', to: EXT20_SUCCESSOR_EDGES[0].from, toSeatId: EXT20_SUCCESSOR_EDGES[0].from }]);
  assert.equal(selfLoop.ok, false); assert.ok(rulesOf(selfLoop).has('E-EXT20-EDGE-005'));
  const badYear = validateExtensionEdges([{ ...EXT20_SUCCESSOR_EDGES[0], edgeId: 'X3', id: 'X3', year: 'nineteen' }]);
  assert.equal(badYear.ok, false); assert.ok(rulesOf(badYear).has('E-EXT20-EDGE-006'));
  const badCond = validateExtensionEdges([{ ...EXT20_SUCCESSOR_EDGES[0], edgeId: 'X4', id: 'X4', conditions: 'not-array' }]);
  assert.equal(badCond.ok, false); assert.ok(rulesOf(badCond).has('E-EXT20-EDGE-008'));
  // loader 同导出（engine ensureExtension 合并 manifest+loader+edges 均可得）
  const lm = await import('../src/content/extension/20c/loader.js');
  assert.equal(lm.EXT20_SUCCESSOR_EDGES.length, EXT20_SUCCESSOR_EDGES.length);
  assert.deepEqual(lm.EXT20_EDGE_IDS, EXT20_EDGE_IDS);
  assert.equal(typeof lm.validateExtensionEdges, 'function');
  const scan = await scanExtensionSeats();
  assert.equal(scan.edgeCount, EXT20_SUCCESSOR_EDGES.length);
  assert.deepEqual(scan.edgeIds, EXT20_EDGE_IDS);
  assert.equal((scan.invalidEdges || []).length, 0, JSON.stringify(scan.invalidEdges));
});

test('主盘冻结（EXT20/X 期仅 extension:20c）：主盘对象/席写 EXT20 或 X 期 → E-STRUCT-006；extension:20c 放行；API 负例：未知席/非法年', async () => {
  const cur = clone(FIXTURE_PACK.objects.currents[0]);
  cur.context = { ...(cur.context || {}), band_id: 'EXT20', year: 1914 };
  const r1 = validateContent(cur, { type: 'current_idea', termGate: 'provenance', packProfile: true });
  assert.equal(r1.ok, false, '主盘对象写 EXT20 应被拒');
  assert.ok(rulesOf(r1).has('E-STRUCT-006'), [...rulesOf(r1)].join(','));
  const r2 = validateContent(cur, { type: 'current_idea', termGate: 'provenance', packProfile: true, extension: '20c' });
  assert.equal(rulesOf(r2).has('E-STRUCT-006'), false, `extension:'20c' 应放行 EXT20：${JSON.stringify(r2.errors.slice(0, 3))}`);
  const tpl = clone(FIXTURE_PACK.objects.policyTemplates[0]);
  tpl.applies_if = { ...(tpl.applies_if || {}), era_bands: ['EXT20'] };
  assert.ok(rulesOf(validateContent(tpl, { type: 'policy', termGate: 'provenance', packProfile: true })).has('E-STRUCT-006'));
  const seatMain = clone(FIXTURE_PACK.seat); seatMain.entry_period = 'X1914';
  const r3 = validateContent(seatMain, { type: 'seat' });
  assert.equal(r3.ok, false); assert.ok(rulesOf(r3).has('E-STRUCT-006'), [...rulesOf(r3)].join(','));
  const r3e = validateContent(seatMain, { type: 'seat', extension: '20c' });
  assert.equal(rulesOf(r3e).has('E-STRUCT-006'), false, JSON.stringify(r3e.errors.slice(0, 3)));
  const pMain = clone(FIXTURE_PACK); pMain.objects.currents[0].context.band_id = 'EXT20';
  const vMain = (await import('../src/content/packs/seat-pack.js')).validateSeatPack(pMain, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vMain.ok, false); assert.ok(rulesOf(vMain).has('E-STRUCT-006'), [...rulesOf(vMain)].join(','));
  const pOk = clone(FIXTURE_PACK);
  const vOk = (await import('../src/content/packs/seat-pack.js')).validateSeatPack(pOk, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vOk.ok, true, JSON.stringify(vOk.errors.slice(0, 3)));
  assert.equal(vOk.extension, null);
  const rUnknown = await loadExtensionSeatContent('seat.20c.no.such');
  assert.equal(rUnknown.ok, false); assert.equal(rUnknown.status, 'invalid');
  assert.ok(rUnknown.errors.some((e) => e.rule_id === 'E-EXT20-001'), JSON.stringify(rUnknown.errors));
  const rBadYear = await loadExtensionSeatContent(EXT20_SEAT_IDS[0], 1933);
  assert.equal(rBadYear.ok, false); assert.equal(rBadYear.status, 'invalid');
  assert.ok(rBadYear.errors.some((e) => e.rule_id === 'E-EXT20-002'), JSON.stringify(rBadYear.errors));
  // 用真实 20c 席包（若已落盘）变异：E 期 / 缺 extension / 非法年份 → 拒
  const rSeed = await loadExtensionSeatContent(EXT20_SEAT_IDS[0], 1914);
  if (rSeed.ok) {
    const pkg = { seat: clone(rSeed.seat), dossier: clone(rSeed.dossier), objects: {} };
    pkg.seat.entry_period = 'E7';
    const vp = validateExtensionSeat(pkg, { seatId: EXT20_SEAT_IDS[0] });
    assert.equal(vp.ok, false); assert.ok(rulesOf(vp).has('E-EXT20-003'), [...rulesOf(vp)].join(','));
    const pkg3 = { seat: clone(rSeed.seat), dossier: clone(rSeed.dossier), objects: {} };
    delete pkg3.seat.extension;
    const vp3 = validateExtensionSeat(pkg3, { seatId: EXT20_SEAT_IDS[0] });
    assert.ok(rulesOf(vp3).has('E-EXT20-004'), [...rulesOf(vp3)].join(','));
  }
});

test('20c 种子 20 席：load/validate 0E0W、entryPolicy 严格 eligible ≥1（20/20）、extension/entryPeriod/band EXT20/bundle 透传、对象最低要求、篇幅报告', async (t) => {
  let checked = 0; const noEntry = []; const hanList = [];
  const spec20 = EXT20_SEATS_BY_ID;
  for (const id of EXT20_SEAT_IDS) {
    const spec = spec20[id];
    let r;
    try { r = await loadExtensionSeatContent(id, spec.entryYear); } catch (e) { assert.fail(`${id} loadExtensionSeatContent 抛错：${e && e.stack || e}`); }
    if (r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    assert.equal((r.errors || []).length, 0, `${id} 应 0 error`);
    assert.equal((r.warnings || []).length, 0, `${id} 应 0 warning（20c 目标 0E0W）：${JSON.stringify((r.warnings || []).slice(0, 3))}`);
    assert.equal(r.extension, '20c'); assert.equal(r.centuryExtension, true); assert.equal(r.bandId, 'EXT20');
    assert.equal(r.entryYear, spec.entryYear); assert.equal(r.entryPeriod, spec.entryPeriod);
    checked += 1;
    const c = r.counts || {}; const b = r.bundle || {};
    assert.equal(b.extension, '20c', `${id} bundle.extension`);
    assert.equal(b.seat && b.seat.id, id);
    assert.equal(b.seat.entry_period, spec.entryPeriod, `${id} bundle.seat.entry_period`);
    assert.equal(b.seat.entry_year, spec.entryYear);
    assert.ok(Number.isInteger(r.hanCount) && r.hanCount > 0, `${id} hanCount=${r.hanCount}`);
    hanList.push({ seatId: id, hanCount: r.hanCount });
    assert.ok((c.actors || 0) >= 3, `${id} actors ${c.actors} < 3`);
    assert.ok((c.relations || 0) >= 2, `${id} relations ${c.relations} < 2`);
    assert.ok((c.institutions || 0) >= 1, `${id} institutions < 1`);
    assert.ok((c.venues || 0) >= 1, `${id} venues < 1`);
    assert.ok((c.traditions || 0) >= 2, `${id} traditions ${c.traditions} < 2`);
    assert.ok((c.currents || 0) >= 2, `${id} currents ${c.currents} < 2`);
    assert.ok((c.programs || 0) >= 2, `${id} programs ${c.programs} < 2`);
    assert.ok((c.goalClusters || 0) >= 1, `${id} goalClusters < 1`);
    assert.ok((c.policyTemplates || 0) + (c.policies || 0) >= 2, `${id} templates+clauses < 2`);
    assert.ok((c.policies || 0) >= 1, `${id} 缺在行条款`);
    assert.ok((c.obligations || 0) >= 1, `${id} obligations < 1`);
    assert.ok((c.outcomes || 0) >= 1, `${id} outcomes < 1`);
    assert.ok((c.facts || 0) >= 2, `${id} facts ${c.facts} < 2`);
    assert.ok((c.registers || 0) >= 1, `${id} registers < 1`);
    assert.ok(Array.isArray(r.dossier?.sources) && r.dossier.sources.length >= 3, `${id} dossier.sources < 3`);
    const clauses = (b.policies || []).filter((cl) => cl && cl.execution && typeof cl.execution === 'object');
    assert.ok(clauses.some((cl) => {
      const ex = cl.execution;
      const hasExec = (typeof ex.executor === 'string' && ex.executor) || (Array.isArray(ex.executor) && ex.executor.length > 0);
      const flows = Array.isArray(ex.flows) ? ex.flows : [];
      const flowsOk = flows.length >= 1 && flows.every((f) => f && typeof f.unit === 'string' && f.unit.trim() !== '');
      const hasReq = Array.isArray(ex.requires) ? ex.requires.length >= 1 : ex.requires !== undefined;
      const hasTime = typeof ex.delayYears === 'number' || typeof ex.durationYears === 'number' || typeof ex.endYear === 'number';
      return hasExec && flowsOk && hasReq && hasTime;
    }), `${id} 无合格结构化在行条款`);
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    if (r.entryPolicy.eligible.length === 0) noEntry.push(id);
  }
  if (checked === 0) { t.skip('20c 种子尚未落盘；数据面/负例/夹具测试不受影响'); return; }
  const over = hanList.filter((x) => x.hanCount > 10000).map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`);
  if (typeof t.diagnostic === 'function') t.diagnostic(`20c 篇幅（汉字数，目标 4–6k/席、上限约 10k；报告项不阻断）：${hanList.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}${over.length ? '；超 10k：' + over.join(', ') : ''}`);
  assert.equal(checked, 20, `20c 应 20 席全部落盘有效（实际 ${checked}）`);
  assert.equal(noEntry.length, 0, `20c 入口可提 execution 模板应 20/20；缺：${noEntry.join(', ')}`);
});

test('20c 真实节点 10/10、真实 events 自动发现、真实 failureConditions/thresholds 发现（形状校验；为 0 记缺口不造假）', async (t) => {
  const scan = await scanExtensionSeats();
  assert.equal(scan.extension, '20c');
  assert.equal(scan.required, 20);
  for (const id of EXT20_SEAT_IDS) assert.ok(id in scan.reports, `20c reports 缺 ${id}`);
  assert.equal(scan.requiredNodeCount, 10);
  const fcIds = scan.failureConditionIds || [];
  let thresholdDefs = 0; const thresholdNodes = [];
  for (const id of EXT20_SEAT_IDS) {
    const r = await loadExtensionSeatContent(id, EXT20_SEATS_BY_ID[id].entryYear);
    if (!r.ok) continue;
    const nd = r.bundle.nodes || []; const ev = r.bundle.events || [];
    for (const n of nd) {
      assert.ok(Array.isArray(n.steps) && n.steps.length >= 2 && n.steps.length <= 4, `20c node ${n.id} steps=${n.steps && n.steps.length}（应 2–4 步）`);
      for (const s of n.steps) assert.ok(Array.isArray(s.options) && s.options.length >= 1, `20c node ${n.id} step 缺 options`);
      const th = n.thresholds || n.trigger?.thresholds || n.register_thresholds || n.trigger?.register_thresholds;
      if (Array.isArray(th) && th.length) { thresholdDefs += th.length; thresholdNodes.push(n.id); }
    }
    for (const e of ev) {
      assert.ok(Array.isArray(e.options) && e.options.length >= 1, `20c event ${e.id} 缺 options`);
      const th = e.thresholds || e.trigger?.thresholds || e.register_thresholds || e.trigger?.register_thresholds;
      if (Array.isArray(th) && th.length) { thresholdDefs += th.length; thresholdNodes.push(e.id); }
    }
    for (const f of (r.bundle.failureConditions || [])) {
      assert.ok(typeof f.id === 'string' && f.id);
      assert.ok(f.appears_if !== undefined || f.conditions !== undefined || f.thresholds !== undefined || f.register_thresholds !== undefined, `failureCondition ${f.id} 缺 appears_if/conditions/thresholds`);
      if (Array.isArray(f.thresholds || f.register_thresholds)) for (const th of (f.thresholds || f.register_thresholds)) { assert.ok(typeof th.value === 'number'); assert.ok(typeof th.op === 'string'); assert.ok(th.register || th.registerId || th.name, `threshold 缺 register：${JSON.stringify(th)}`); if (th.years !== undefined) assert.equal(typeof th.years, 'number'); }
    }
  }
  if (typeof t.diagnostic === 'function') t.diagnostic(`20c 真实节点 ${scan.nodeIds.length}/10（缺：${scan.missingNodeIds.join(', ') || '无'}）；真实 events ${scan.eventIds.length}（${scan.eventIds.join(', ') || '无'}）；真实 failureConditions ${fcIds.length}（${fcIds.join(', ') || '无'}）；真实 thresholds ${thresholdDefs}（${thresholdNodes.join(', ') || '无'}）`);
  for (const eid of scan.eventIds) assert.ok(eid.startsWith('event.20c.'), `20c 事件 id 应以 event.20c. 开头：${eid}`);
  if (scan.present < 20) { t.skip(`20c 种子尚未齐（present ${scan.present}/20）；节点/事件/失败阈值发现待落盘`); return; }
  assert.equal(scan.missingNodeIds.length, 0, `20c 真实节点应 10 个齐全，缺：${scan.missingNodeIds.join(', ')}（已有：${scan.nodeIds.join(', ')}）`);
  for (const nid of EXT20_EXPECTED_NODES) assert.ok(scan.nodeIds.includes(nid), `缺少真实节点 ${nid}`);
  assert.ok(scan.eventIds.length >= 4, `20c 真实 events 至少保留 W7 的 4 条（实际 ${scan.eventIds.length}）`);
});

test('20c 批量只读 helper：全 20 席 loadExtensionSeatContents ok（20/20）、无预留/无假卡；bundle.extension=20c；不混入 canonical', async () => {
  assert.equal(EXT20_RESERVED_SEAT_IDS.length, 0);
  for (const id of EXT20_ALL_SEAT_IDS) { assert.equal(EXT20_SEATS_BY_ID[id].status, 'seed'); assert.ok(!SEAT_PACK_FILES[id], `20c 席 ${id} 不应在 canonical SEAT_PACK_FILES`); assert.ok(!W7_SEAT_IDS.includes(id)); }
  const res = await loadExtensionSeatContents([...EXT20_SEAT_IDS, 'seat.20c.no.such'], { entryYearBySeat: Object.fromEntries(EXT20_SEATS.map((s) => [s.id, s.entryYear])) });
  assert.equal(res.requested, 21);
  assert.equal(res.ok, false);
  assert.ok(res.failed.some((f) => f.seatId === 'seat.20c.no.such' && f.reason === 'E-EXT20-001'), JSON.stringify(res.failed));
  for (const id of EXT20_SEAT_IDS) {
    const r = res.results[id];
    if (!r || r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 批量加载应 ok：${JSON.stringify((r.errors || []).slice(0, 3))}`);
    assert.equal(r.bundle.extension, '20c');
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible));
    const br = buildExtensionBundle({ seat: r.seat, dossier: r.dossier, objects: { actors: r.bundle.actors } });
    assert.equal(br.bundle.extension, '20c');
  }
});

test('W8 收尾门（canonical 120/120、119/119、W8 入口 20/20；20c 独立 seed 20/20、节点 10/10、继任边 5 条校验通过；lint --require-seats --require-areas exit 0；coverage --strict-areas --strict-seats exit 0）', async (t) => {
  const scan = await scanExtensionSeats();
  const bad = EXT20_SEAT_IDS.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) { t.skip(`20c 种子尚未齐全：seed ${scan.requiredPresent}/${scan.required}（缺 ${bad.join(', ')}）`); return; }
  assert.equal(scan.valid, 20, '20c 20 席应全部有效');
  assert.equal(scan.requiredPresent, 20);
  assert.equal(scan.requiredMissing.length, 0);
  assert.equal(scan.missingNodeIds.length, 0, `20c 真实节点缺：${scan.missingNodeIds.join(', ')}`);
  assert.equal(scan.nodeIds.length >= 10, true);
  assert.equal((scan.invalidEdges || []).length, 0);
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--require-seats', '--require-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true, `lint 应全部通过：seatPacks=${JSON.stringify(rep.sections.seatPacks.errors.slice(0, 4))} ext20c=${JSON.stringify((rep.sections.ext20c.errors || []).slice(0, 4))}`);
  assert.equal(rep.sections.ext20c.ok, true, JSON.stringify(rep.sections.ext20c.errors.slice(0, 5)));
  assert.equal(rep.sections.ext20c.extension, '20c');
  assert.equal(rep.sections.ext20c.required, 20);
  assert.equal(rep.sections.ext20c.requiredPresent, 20);
  assert.equal(rep.sections.ext20c.seedCount, 20);
  assert.equal(rep.sections.ext20c.plannedCount, 20);
  assert.equal(rep.sections.ext20c.nodeIds.length, 10);
  assert.equal(rep.sections.ext20c.requiredNodeCount, 10);
  assert.equal(rep.sections.ext20c.edgeCount, EXT20_SUCCESSOR_EDGES.length);
  assert.equal((rep.sections.ext20c.invalidEdges || []).length, 0);
  // 20c 不混入 canonical：canonical 仍 120 席
  assert.equal(rep.sections.seatPacks.valid, 120, 'canonical seat packs 应 120（20c 不混入）');
  assert.equal(rep.sections.seatPacks.expected, 120);
  assert.equal(rep.sections.seatPacks.required, 119);
  assert.equal(rep.sections.seatPacks.requiredPresent, 119);
  assert.equal(rep.sections.seatPacks.w8Present, 20);
  assert.equal(rep.sections.seatPacks.entryPolicySeats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW7Seats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW6Seats.length, 24);
  assert.equal(r.status, 0, r.status + ' ' + r.stdout.slice(-600));
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--quiet', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  assert.match(rt.stdout, /canonical 120\/120 of 120/);
  assert.match(rt.stdout, /20c 扩展（独立计数，不混入 canonical 80\/100\/120）：seed 20\/20 有效/);
  assert.match(rt.stdout, /真实节点 10\/10/);
  assert.match(rt.stdout, /继任边 5（EXT-SUC-01,EXT-SUC-02,EXT-SUC-03,EXT-SUC-04,EXT-SUC-05）/);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.ok, true);
  assert.equal(cov.seatPacks.valid, 120);
  assert.equal(cov.seatPacks.requiredPresent, 119);
  assert.equal(cov.extension20c.ok, true);
  assert.equal(cov.extension20c.requiredPresent, 20);
  assert.equal(cov.extension20c.required, 20);
  assert.equal(cov.extension20c.nodeIds.length, 10);
  assert.equal(cov.extension20c.edgeCount, EXT20_SUCCESSOR_EDGES.length);
  assert.equal((cov.extension20c.invalidEdges || []).length, 0);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});
