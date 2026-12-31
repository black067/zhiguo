// W7 数据层测试：20 世纪扩展（20c）独立接入 —— manifest/入口期/种子 6 席 validate/load/0E0W/入口 eligible/extension 标记、
// 主盘冻结（EXT20/X 期仅 extension:'20c' 可用）、负例（未知席/非法年/E 期/缺 extension/未知 entryYear）、3 真实节点发现、独立计数与收尾门。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EXT20_META, EXT20_ENTRY_PERIODS, EXT20_ENTRY_YEARS, EXT20_SEAT_IDS, EXT20_RESERVED_SEAT_IDS, EXT20_ALL_SEAT_IDS,
  EXT20_SEATS, EXT20_SEATS_BY_ID, EXT20_NODE_IDS, EXT20_NODE_SPECS, EXT20_TERMINAL_YEAR, EXT20_BANDS, EXT20_BAND_ID,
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
  'seat.20c.europe-mediterranean.german-empire-1914', 'seat.20c.north-america.usa-1933', 'seat.20c.sub-saharan-africa.ghana-1957',
  'seat.20c.east-asia-core.japan-1945', 'seat.20c.east-asia-core.prc-1949', 'seat.20c.south-asia.india-1947',
];
const EXT20_EXPECTED_NODES = ['node.20c.july-crisis-1914', 'node.20c.ww2-end-1945', 'node.20c.partition-1947'];

test('20c manifest：seed 6 + 预留 14（规划 20）+ 3 节点 + X 期 19；canonical 冻结不变（120 席/B0–B5/E0–E9；20c 不在 SEAT_PACK_FILES）', () => {
  assert.equal(EXT20_META.id, 'EXT-20C');
  assert.equal(EXT20_META.extension, '20c');
  assert.equal(EXT20_META.terminalYear, 2000);
  assert.equal(EXT20_META.bandId, 'EXT20');
  assert.equal(EXT20_META.seedCount, 6);
  assert.equal(EXT20_META.plannedCount, 20);
  assert.equal(EXT20_META.canonicalSeatCount, 120);
  assert.deepEqual([...EXT20_SEAT_IDS].sort(), [...EXT20_EXPECTED_SEEDS].sort());
  assert.equal(EXT20_SEAT_IDS.length, 6);
  assert.equal(EXT20_RESERVED_SEAT_IDS.length, 14);
  assert.equal(EXT20_ALL_SEAT_IDS.length, 20);
  assert.equal(EXT20_SEATS.length, 20);
  assert.deepEqual([...EXT20_NODE_IDS].sort(), [...EXT20_EXPECTED_NODES].sort());
  assert.equal(EXT20_NODE_SPECS.length, 3);
  assert.equal(EXT20_TERMINAL_YEAR, 2000);
  assert.equal(EXT20_BAND_ID, 'EXT20');
  assert.equal(EXT20_BANDS[0].id, 'EXT20'); assert.equal(EXT20_BANDS[0].startYear, 1900); assert.equal(EXT20_BANDS[0].endYear, 2000);
  // X 期（独立于 E0–E9）
  assert.equal(EXT20_ENTRY_PERIODS.length, 19);
  for (const p of ['X1914', 'X1933', 'X1957', 'X1945', 'X1949', 'X1947']) {
    assert.ok(EXT20_ENTRY_PERIODS.some((x) => x.id === p), `缺 X 期 ${p}`);
    assert.ok(EXT20_ENTRY_YEARS.includes(Number(p.slice(1))), `缺 X 期年份 ${p}`);
  }
  for (const p of EXT20_ENTRY_PERIODS) { assert.match(p.id, /^X\d{4}$/); assert.equal(p.id, `X${p.year}`); assert.equal(typeof p.label, 'string'); }
  for (const s of EXT20_SEATS) {
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.includes(s.entryYear), `${s.id} entryYears`);
    assert.equal(s.entryPeriod, `X${s.entryYear}`, `${s.id} entryPeriod`);
    assert.equal(s.bandId, 'EXT20');
    assert.ok(s.areaId && /^OZ-\d\d$/.test(s.areaId), `${s.id} areaId`);
    assert.ok(['seed', 'planned'].includes(s.status));
  }
  // 主盘冻结：canonical 120 席、B0–B5、E0–E9；20c 不在 canonical SEATS、不在 SEAT_PACK_FILES（独立计数）
  assert.equal((canonical.SEATS || []).length, 120);
  const canonIds = new Set((canonical.SEATS || []).map((s) => s.id));
  for (const id of EXT20_ALL_SEAT_IDS) { assert.ok(!canonIds.has(id), `20c 席 ${id} 不应在 canonical SEATS`); assert.ok(!SEAT_PACK_FILES[id], `20c 席 ${id} 不应在 canonical SEAT_PACK_FILES`); }
  assert.deepEqual((canonical.ERA_BANDS || []).map((b) => b.id), ['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
  assert.deepEqual((canonical.ENTRY_PERIODS || []).map((p) => p.id), ['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9']);
  assert.equal(W7_SEAT_IDS.length, 20); assert.equal(W6_SEAT_IDS.length, 24);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 100);
  for (const id of EXT20_SEAT_IDS) assert.ok(!W7_SEAT_IDS.includes(id));
});

test('主盘冻结（EXT20/X 期仅 extension:20c）：主盘对象/席写 EXT20 或 X 期 → E-STRUCT-006；extension:20c 放行；API 负例：未知席/非法年/预留未落盘', async () => {
  // 主盘 current.context.band_id='EXT20' → 拒；extension:'20c' → 放行
  const cur = clone(FIXTURE_PACK.objects.currents[0]);
  cur.context = { ...(cur.context || {}), band_id: 'EXT20', year: 1914 };
  const r1 = validateContent(cur, { type: 'current_idea', termGate: 'provenance', packProfile: true });
  assert.equal(r1.ok, false, '主盘对象写 EXT20 应被拒');
  assert.ok(rulesOf(r1).has('E-STRUCT-006'), [...rulesOf(r1)].join(','));
  const r2 = validateContent(cur, { type: 'current_idea', termGate: 'provenance', packProfile: true, extension: '20c' });
  assert.equal(rulesOf(r2).has('E-STRUCT-006'), false, `extension:'20c' 应放行 EXT20：${JSON.stringify(r2.errors.slice(0, 3))}`);
  // 主盘 policy.applies_if.era_bands:['EXT20'] → 拒
  const tpl = clone(FIXTURE_PACK.objects.policyTemplates[0]);
  tpl.applies_if = { ...(tpl.applies_if || {}), era_bands: ['EXT20'] };
  assert.ok(rulesOf(validateContent(tpl, { type: 'policy', termGate: 'provenance', packProfile: true })).has('E-STRUCT-006'));
  // 主盘 seat.entry_period='X1914' → 拒（schema 允许但扩展作用域门控拒绝）
  const seatMain = clone(FIXTURE_PACK.seat); seatMain.entry_period = 'X1914';
  const r3 = validateContent(seatMain, { type: 'seat' });
  assert.equal(r3.ok, false); assert.ok(rulesOf(r3).has('E-STRUCT-006'), [...rulesOf(r3)].join(','));
  const r3e = validateContent(seatMain, { type: 'seat', extension: '20c' });
  assert.equal(rulesOf(r3e).has('E-STRUCT-006'), false, JSON.stringify(r3e.errors.slice(0, 3)));
  // 主盘整包写 EXT20 → 拒；主盘整包写 E0–E9 仍正常（不回归）
  const pMain = clone(FIXTURE_PACK); pMain.objects.currents[0].context.band_id = 'EXT20';
  const vMain = (await import('../src/content/packs/seat-pack.js')).validateSeatPack(pMain, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vMain.ok, false); assert.ok(rulesOf(vMain).has('E-STRUCT-006'), [...rulesOf(vMain)].join(','));
  const pOk = clone(FIXTURE_PACK);
  const vOk = (await import('../src/content/packs/seat-pack.js')).validateSeatPack(pOk, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vOk.ok, true, JSON.stringify(vOk.errors.slice(0, 3)));
  assert.equal(vOk.extension, null);
  // API 负例
  const rUnknown = await loadExtensionSeatContent('seat.20c.no.such');
  assert.equal(rUnknown.ok, false); assert.equal(rUnknown.status, 'invalid');
  assert.ok(rUnknown.errors.some((e) => e.rule_id === 'E-EXT20-001'), JSON.stringify(rUnknown.errors));
  const rBadYear = await loadExtensionSeatContent(EXT20_SEAT_IDS[0], 1933);
  assert.equal(rBadYear.ok, false); assert.equal(rBadYear.status, 'invalid');
  assert.ok(rBadYear.errors.some((e) => e.rule_id === 'E-EXT20-002'), JSON.stringify(rBadYear.errors));
  const rReserved = await loadExtensionSeatContent(EXT20_RESERVED_SEAT_IDS[0]);
  assert.equal(rReserved.ok, false); assert.equal(rReserved.status, 'missing');
  assert.ok(rReserved.errors.some((e) => e.rule_id === 'E-PACK-031'), JSON.stringify(rReserved.errors));
  // 用真实 20c 席包（若已落盘）变异：E 期 / 缺 extension / 非法年份 → 拒
  const rSeed = await loadExtensionSeatContent(EXT20_SEAT_IDS[0], 1914);
  if (rSeed.ok) {
    const pkg = { seat: clone(rSeed.seat), dossier: clone(rSeed.dossier), objects: clone(rSeed.bundle ? { actors: rSeed.bundle.actors } : {}) };
    pkg.seat.entry_period = 'E7';
    const vp = validateExtensionSeat(pkg, { seatId: EXT20_SEAT_IDS[0] });
    assert.equal(vp.ok, false); assert.ok(rulesOf(vp).has('E-EXT20-003'), [...rulesOf(vp)].join(','));
    const pkg2 = { seat: clone(rSeed.seat), dossier: clone(rSeed.dossier), objects: {} };
    pkg2.seat.entry_year = 1933; pkg2.seat.entry_period = 'E7';
    const vp2 = validateExtensionSeat(pkg2, { seatId: EXT20_SEAT_IDS[0] });
    assert.ok(rulesOf(vp2).has('E-EXT20-003') || rulesOf(vp2).has('E-EXT20-002'), [...rulesOf(vp2)].join(','));
    const pkg3 = { seat: clone(rSeed.seat), dossier: clone(rSeed.dossier), objects: {} };
    delete pkg3.seat.extension;
    const vp3 = validateExtensionSeat(pkg3, { seatId: EXT20_SEAT_IDS[0] });
    assert.ok(rulesOf(vp3).has('E-EXT20-004'), [...rulesOf(vp3)].join(','));
  }
});

test('20c 种子 6 席：load/validate 0E0W、entryPolicy 严格 eligible ≥1（6/6）、extension/entryPeriod/band EXT20/bundle 透传、对象最低要求', async (t) => {
  let checked = 0; const noEntry = []; const hanList = [];
  for (const id of EXT20_SEAT_IDS) {
    const spec = EXT20_SEATS_BY_ID[id];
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
    // 在行条款 ≥1 带结构化 execution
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
    // 20c 入口可提 execution 模板（严格 eligible ≥1/席）
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    if (r.entryPolicy.eligible.length > 0) { /* ok */ } else noEntry.push(id);
  }
  if (checked === 0) { t.skip('20c 种子 6 席尚未落盘（writers 第二波）；数据面/负例/夹具测试不受影响'); return; }
  if (typeof t.diagnostic === 'function') t.diagnostic(`20c 篇幅（汉字数，目标 4–8k/席、上限约 12k；不硬阻断）：${hanList.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}`);
  assert.equal(checked, 6, `20c 种子应 6 席全部落盘有效（实际 ${checked}）`);
  assert.equal(noEntry.length, 0, `20c 入口可提 execution 模板应 6/6；缺：${noEntry.join(', ')}`);
});

test('20c 真实节点/事件/失败条件发现（独立扫描）：3 个真实节点（1914 七月/1945 终战/1947 分治）齐全；events 自动发现；不混入 canonical', async (t) => {
  const scan = await scanExtensionSeats();
  assert.equal(scan.extension, '20c');
  assert.equal(scan.required, 6);
  for (const id of EXT20_SEAT_IDS) assert.ok(id in scan.reports, `20c reports 缺 ${id}`);
  assert.equal(scan.reports[EXT20_RESERVED_SEAT_IDS[0]] === undefined || scan.reports[EXT20_RESERVED_SEAT_IDS[0]].status === 'missing', true);
  if (typeof t.diagnostic === 'function') t.diagnostic(`20c 节点：${scan.nodeIds.join(', ') || '（尚未落盘）'}；事件：${scan.eventIds.join(', ') || '（无）'}；failureConditions：${scan.failureConditionIds.join(', ') || '（无）'}`);
  if (scan.present < 6) { t.skip(`20c 种子尚未齐（present ${scan.present}/6）；节点/事件发现待落盘`); return; }
  assert.equal(scan.missingNodeIds.length, 0, `20c 真实节点应 3 个齐全，缺：${scan.missingNodeIds.join(', ')}（已有：${scan.nodeIds.join(', ')}）`);
  for (const nid of EXT20_EXPECTED_NODES) assert.ok(scan.nodeIds.includes(nid), `缺少真实节点 ${nid}`);
  for (const eid of scan.eventIds) assert.ok(eid.startsWith('event.20c.'), `20c 事件 id 应以 event.20c. 开头：${eid}`);
  // 节点 2–3 步（engine 真实触发；data 只校验形状）
  for (const id of EXT20_SEAT_IDS) {
    const r = await loadExtensionSeatContent(id, EXT20_SEATS_BY_ID[id].entryYear);
    if (!r.ok) continue;
    const nd = (r.bundle.nodes || []);
    for (const n of nd) {
      assert.ok(Array.isArray(n.steps) && n.steps.length >= 2 && n.steps.length <= 4, `20c node ${n.id} steps=${n.steps && n.steps.length}（应 2–4 步）`);
      for (const s of n.steps) assert.ok(Array.isArray(s.options) && s.options.length >= 1, `20c node ${n.id} step 缺 options`);
    }
    const ev = (r.bundle.events || []);
    for (const e of ev) assert.ok(Array.isArray(e.options) && e.options.length >= 1, `20c event ${e.id} 缺 options`);
  }
});

test('20c 批量只读 helper：loadExtensionSeatContents 成功席 okIds、预留未落盘 failed 可读；bundle.extension=20c', async (t) => {
  const res = await loadExtensionSeatContents([EXT20_SEAT_IDS[0], EXT20_RESERVED_SEAT_IDS[0], 'seat.20c.no.such']);
  assert.equal(res.requested, 3);
  assert.equal(res.ok, false);
  assert.ok(res.failed.some((f) => f.seatId === EXT20_RESERVED_SEAT_IDS[0] && f.status === 'missing'), JSON.stringify(res.failed));
  assert.ok(res.failed.some((f) => f.seatId === 'seat.20c.no.such' && f.reason === 'E-EXT20-001'), JSON.stringify(res.failed));
  const r0 = res.results[EXT20_SEAT_IDS[0]];
  if (r0 && r0.ok) {
    assert.ok(res.okIds.includes(EXT20_SEAT_IDS[0]));
    assert.equal(r0.bundle.extension, '20c');
    assert.ok(r0.entryPolicy && Array.isArray(r0.entryPolicy.eligible));
    const br = buildExtensionBundle({ seat: r0.seat, dossier: r0.dossier, objects: { actors: r0.bundle.actors } });
    assert.equal(br.bundle.extension, '20c');
  } else {
    t.diagnostic('20c 首种子尚未落盘：loadExtensionSeatContents 的 ok 分支待落盘后验证');
  }
});

test('W7 收尾门（canonical 100/100、99/99、W7 入口 20/20；20c 独立 seed 6/6、3 真实节点；lint --require-seats --require-areas exit 0；coverage --strict-areas --strict-seats exit 0）', async (t) => {
  const scan = await scanExtensionSeats();
  const bad = EXT20_SEAT_IDS.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) { t.skip(`20c 种子尚未齐全：seed ${scan.requiredPresent}/${scan.required}（缺 ${bad.join(', ')}）`); return; }
  assert.equal(scan.valid, 6, '20c seed 6 席应全部有效');
  assert.equal(scan.requiredPresent, 6);
  assert.equal(scan.requiredMissing.length, 0);
  assert.equal(scan.missingNodeIds.length, 0, `20c 真实节点缺：${scan.missingNodeIds.join(', ')}`);
  assert.equal(scan.nodeIds.length >= 3, true);
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--require-seats', '--require-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true, `lint 应全部通过`);
  assert.equal(rep.sections.ext20c.ok, true, JSON.stringify(rep.sections.ext20c.errors.slice(0, 5)));
  assert.equal(rep.sections.ext20c.extension, '20c');
  assert.equal(rep.sections.ext20c.required, 6);
  assert.equal(rep.sections.ext20c.requiredPresent, 6);
  assert.equal(rep.sections.ext20c.seedCount, 6);
  assert.equal(rep.sections.ext20c.plannedCount, 20);
  assert.ok(rep.sections.ext20c.nodeIds.length >= 3);
  // 20c 不混入 canonical：canonical 仍 100 席（不是 106）
  assert.equal(rep.sections.seatPacks.valid, 100, 'canonical seat packs 应 100（20c 不混入）');
  assert.equal(rep.sections.seatPacks.expected, 100);
  assert.equal(rep.sections.seatPacks.required, 99);
  assert.equal(rep.sections.seatPacks.requiredPresent, 99);
  assert.equal(rep.sections.seatPacks.w7Present, 20);
  assert.equal(rep.sections.seatPacks.entryPolicySeats.length, 20);
  assert.equal(r.status, 0, r.status + ' ' + r.stdout.slice(-600));
  // 文本：20c 独立段 + 100 席段
  const rt = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--quiet', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  assert.match(rt.stdout, /canonical 100\/100 of 120/);
  assert.match(rt.stdout, /20c 扩展（独立计数，不混入 canonical 80\/100\/120）：seed 6\/6 有效/);
  assert.match(rt.stdout, /真实节点 3\/3/);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.ok, true);
  assert.equal(cov.seatPacks.valid, 100);
  assert.equal(cov.seatPacks.requiredPresent, 99);
  assert.equal(cov.extension20c.ok, true);
  assert.equal(cov.extension20c.requiredPresent, 6);
  assert.equal(cov.extension20c.required, 6);
  assert.ok(cov.extension20c.nodeIds.length >= 3);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});
