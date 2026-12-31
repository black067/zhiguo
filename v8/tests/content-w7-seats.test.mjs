// W7 数据层测试：W7 新 20 席接入（canonical 100 席清单 / 99 必做）、W7 包对象最低要求 + 0E0W + 入口可提 execution 模板 20/20、
// 篇幅（汉字数）报告、真实 events/nodes 发现（W7 目标 ≥3 席 event、≥2 席 node）、advance、错误拒绝、loadSeatContents、W7 收尾门（含 20c 独立段）、W2–W6 不回归。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateSeatPack, scanSeatPackages, createContentRuntime, defaultContentRuntime, loadSeatContents,
  SEAT_PACK_FILES, W2_PILOT_SEAT_IDS, W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS,
  W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W4_SEAT_IDS, W4_REQUIRED_SEAT_IDS, W4_OPTIONAL_SEAT_IDS,
  W5_SEAT_IDS, W5_REQUIRED_SEAT_IDS, W5_OPTIONAL_SEAT_IDS,
  W6_SEAT_IDS, W6_REQUIRED_SEAT_IDS, W6_OPTIONAL_SEAT_IDS,
  W7_SEAT_IDS, W7_REQUIRED_SEAT_IDS, W7_OPTIONAL_SEAT_IDS,
} from '../src/content/packs/index.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import * as canonical from '../src/content/canonical/index.js';
import * as core from '../src/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const W7_EXPECTED = [
  'seat.northeast-asia.three-kingdoms-silla', 'seat.northeast-asia.ryukyu', 'seat.inner-asia.dzungar-kazakh', 'seat.inner-asia.silk-road-oasis',
  'seat.south-asia.gupta', 'seat.south-asia.vijayanagara', 'seat.south-asia.maratha', 'seat.south-asia.mysore', 'seat.southeast-asia.champa', 'seat.southeast-asia.spanish-philippines',
  'seat.sub-saharan-africa.benin', 'seat.sub-saharan-africa.kanem-bornu', 'seat.mesoamerica.olmec', 'seat.mesoamerica.teotihuacan', 'seat.andes-south-america.mapuche',
  'seat.europe-mediterranean.poland-lithuania', 'seat.europe-mediterranean.habsburg-austria', 'seat.europe-mediterranean.minoan-mycenaean', 'seat.europe-mediterranean.carthage', 'seat.north-america.british-canada',
];

test('W7 manifest：W7 新 20 席已登记；SEAT_PACK_FILES 100 席（canonical 100/120）；W7 必做 99（W2 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20）；可选 [asante]；历史常量不变', () => {
  assert.deepEqual([...W7_SEAT_IDS].sort(), [...W7_EXPECTED].sort());
  assert.equal(W7_SEAT_IDS.length, 20);
  assert.equal(W7_REQUIRED_SEAT_IDS.length, 99);
  for (const id of [...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS]) assert.ok(W7_REQUIRED_SEAT_IDS.includes(id), `W7_REQUIRED 缺 ${id}`);
  assert.deepEqual([...W7_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 历史常量保留
  assert.equal(W2_REQUIRED_SEAT_IDS.length, 7); assert.equal(W2_OPTIONAL_SEAT_IDS.length, 3);
  assert.equal(W3_SEAT_IDS.length, 12); assert.equal(W3_REQUIRED_SEAT_IDS.length, 19); assert.deepEqual([...W3_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W4_SEAT_IDS.length, 16); assert.equal(W4_REQUIRED_SEAT_IDS.length, 35); assert.deepEqual([...W4_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W5_SEAT_IDS.length, 20); assert.equal(W5_REQUIRED_SEAT_IDS.length, 55); assert.deepEqual([...W5_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W6_SEAT_IDS.length, 24); assert.equal(W6_REQUIRED_SEAT_IDS.length, 79); assert.deepEqual([...W6_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 文件清册：W2 10 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 去重 = 100
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 100, `SEAT_PACK_FILES ${Object.keys(SEAT_PACK_FILES).length} < 100`);
  for (const id of [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS]) {
    assert.equal(SEAT_PACK_FILES[id], `${id}.js`, `SEAT_PACK_FILES 缺 ${id}`);
    const s = canonical.SEATS.find((x) => x.id === id);
    assert.ok(s, `席 ${id} 不在 canonical SEATS`);
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.length >= 1, `${id} 缺 canonical entryYears`);
  }
  const prev = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS];
  for (const id of W7_SEAT_IDS) assert.ok(!prev.includes(id), `${id} 不应在 W2–W6 清单`);
  // canonical 冻结 120 席（W7 后余 20 同批未写，W8+）
  assert.equal((canonical.SEATS || []).length, 120);
  assert.equal(Object.keys(SEAT_PACK_FILES).filter((id) => W7_SEAT_IDS.includes(id)).length, 20);
});

test('scanSeatPackages 默认（W7 口径）：required=99、w7Required=20、w2RequiredPresent=7、w3Present=12、w4Required=16、w5Required=20、w6Required=24；计数自洽；缺失只在 W7 新席；entryPolicySeats 口径 = W7', async () => {
  const scan = await scanSeatPackages();
  assert.equal(scan.required, 99);
  assert.equal(scan.w7Required, 20);
  assert.equal(scan.w2Required, 7); assert.equal(scan.w3Required, 12); assert.equal(scan.w4Required, 16); assert.equal(scan.w5Required, 20); assert.equal(scan.w6Required, 24);
  assert.equal(scan.requiredPresent + scan.requiredMissing.length, 99);
  assert.equal(scan.optionalPresent + scan.optionalMissing.length, scan.optional);
  assert.ok(scan.expected >= 100);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.equal(scan.w2RequiredPresent, 7, 'W2 必选 7 席应全部有效（不回归）');
  assert.equal(scan.w3Present, 12, 'W3 新 12 席应全部有效（不回归）');
  assert.equal(scan.w4Present, 16, 'W4 新 16 席应全部有效（不回归）');
  assert.equal(scan.w5Present, 20, 'W5 新 20 席应全部有效（不回归）');
  assert.equal(scan.w6Present, 24, 'W6 新 24 席应全部有效（不回归）');
  assert.equal(scan.w7Present, W7_SEAT_IDS.filter((id) => scan.reports[id] && scan.reports[id].ok).length);
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports, `reports 缺 ${id}`);
  for (const id of scan.requiredMissing) assert.ok(W7_SEAT_IDS.includes(id), `必做缺失不应是 ${id}`);
  for (const id of scan.optionalMissing) assert.ok(W7_OPTIONAL_SEAT_IDS.includes(id), `可选缺失不应是 ${id}`);
  // entryPolicySeats/Missing 口径 = W7 20；W6/W5/W4 历史字段并存
  assert.ok(Array.isArray(scan.entryPolicySeats)); assert.ok(Array.isArray(scan.entryPolicyMissing));
  for (const id of scan.entryPolicySeats) assert.ok(W7_SEAT_IDS.includes(id), `entryPolicySeats 应为 W7 席：${id}`);
  for (const id of scan.entryPolicyMissing) assert.ok(W7_SEAT_IDS.includes(id), `entryPolicyMissing 应为 W7 席：${id}`);
  assert.equal((scan.entryPolicyW6Seats || []).length, 24, 'W6 入口 24/24 不回归');
  assert.equal((scan.entryPolicyW5Seats || []).length, 20, 'W5 入口 20/20 不回归');
  assert.equal((scan.entryPolicyW4Seats || []).length, 16, 'W4 入口 16/16 不回归');
  // 篇幅报告（W7 口径）
  assert.ok(scan.w7Han && scan.w7Han.targetMin === 4000 && scan.w7Han.targetMax === 12000);
  assert.equal(scan.w7Han.count, W7_SEAT_IDS.filter((id) => scan.reports[id] && typeof scan.reports[id].hanCount === 'number').length);
  for (const x of scan.w7Han.seats) assert.ok(Number.isInteger(x.hanCount) && x.hanCount > 0, `${x.seatId} hanCount=${x.hanCount}`);
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'missing') continue;
    if (r.status === 'ok') { assert.equal(r.hasObjects, true, `${id} 有效包应带 objects`); continue; }
    assert.ok((r.errors || []).length > 0, `${id} ${r.status} 须有可读 errors`);
  }
});

test('W7 有效包对象最低要求 + 0E0W + 入口可提 execution 模板（每席 ≥1，目标 20/20）；篇幅报告（不硬阻断）', async (t) => {
  const rt = defaultContentRuntime;
  let checked = 0; const withEntry = []; const noEntry = []; const hanList = [];
  for (const id of W7_SEAT_IDS) {
    let r;
    try { r = await rt.loadSeatContent(id); } catch (e) { r = { ok: false, status: 'invalid', errors: [{ message: String(e && e.message || e) }] }; }
    if (r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    assert.equal((r.errors || []).length, 0, `${id} 应 0 error`);
    assert.equal((r.warnings || []).length, 0, `${id} 应 0 warning（W7 目标 0E0W）：${JSON.stringify((r.warnings || []).slice(0, 4))}`);
    checked += 1;
    assert.ok(Number.isInteger(r.hanCount) && r.hanCount > 0, `${id} 缺汉字数报告 hanCount=${r.hanCount}`);
    hanList.push({ seatId: id, hanCount: r.hanCount });
    const c = r.counts || {}; const b = r.bundle || {};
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
    const clauses = Array.isArray(b.policies) ? b.policies : [];
    const execClauses = clauses.filter((cl) => cl && cl.execution && typeof cl.execution === 'object');
    assert.ok(execClauses.length >= 1, `${id} 无带 execution 的在行条款`);
    const good = execClauses.some((cl) => {
      const ex = cl.execution;
      const hasExec = (typeof ex.executor === 'string' && ex.executor) || (Array.isArray(ex.executor) && ex.executor.length > 0);
      const flows = Array.isArray(ex.flows) ? ex.flows : [];
      const flowsOk = flows.length >= 1 && flows.every((f) => f && typeof f.unit === 'string' && f.unit.trim() !== '');
      const hasReq = Array.isArray(ex.requires) ? ex.requires.length >= 1 : ex.requires !== undefined;
      const hasTime = typeof ex.delayYears === 'number' || typeof ex.durationYears === 'number' || typeof ex.endYear === 'number';
      return hasExec && flowsOk && hasReq && hasTime;
    });
    assert.ok(good, `${id} 无合格结构化条款`);
    const relS = (b.relations || []).filter((x) => x && x.settlement && typeof x.settlement === 'object');
    const crit = (b.goalClusters || []).some((g) => (g.claims || []).some((cl) => Array.isArray(cl.criteria) && cl.criteria.some((cr) => typeof cr === 'object' && cr !== null)));
    const hasFlows = Array.isArray(b.flows) && b.flows.length >= 1;
    const hasCand = Array.isArray(b.currentCandidates) && b.currentCandidates.length >= 1;
    assert.ok(hasFlows || hasCand || crit || relS.length >= 1, `${id} 缺 W3/W4 规则字段（flows/currentCandidates/criteria/settlement）`);
    assert.equal(b.seat.id, id);
    assert.equal(b.dossier.id, r.seat.dossier_ref);
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    assert.ok(Array.isArray(r.entryPolicy.details) && r.entryPolicy.details.length === r.entryPolicy.templateCount, `${id} entryPolicy.details 与 templateCount 不符`);
    if (r.entryPolicy.eligible.length > 0) withEntry.push(id); else noEntry.push(id);
    const w46 = (r.warnings || []).filter((w) => w.rule_id === 'E-PACK-W46');
    if (r.entryPolicy.eligible.length === 0) assert.ok(w46.length >= 1, `${id} 无 eligible 模板却无 E-PACK-W46 warning`);
  }
  if (checked === 0) return;
  const over = hanList.filter((x) => x.hanCount > 12000).map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`);
  const under = hanList.filter((x) => x.hanCount < 4000).map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`);
  if (typeof t.diagnostic === 'function') t.diagnostic(`W7 篇幅（汉字数，目标 4–8k/席、上限约 12k；不硬阻断）：${hanList.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}${over.length ? '；超 12k：' + over.join(', ') : ''}${under.length ? '；<4k：' + under.join(', ') : ''}`);
  assert.equal(checked, 20, `W7 应 20 席全部落盘有效（实际检查 ${checked}）`);
  assert.equal(withEntry.length, 20, `W7 入口可提 execution 模板的席应 20/20；缺：${noEntry.join(', ')}`);
});

test('W7 新包可初始化并推进一年（createGame → initializeFromContent → enableRules → advanceYear）；W6 席不回归', async () => {
  const rt = defaultContentRuntime;
  let advanced = 0;
  for (const id of W7_SEAT_IDS) {
    const r = await rt.loadSeatContent(id);
    if (r.status !== 'ok') continue;
    const state = core.createGame({ seatId: id, entryYear: r.entryYear, canonical });
    const res = core.initializeFromContent(state, r);
    assert.equal(res.ok, true, `${id} initializeFromContent 失败：${res.reason || ''}`);
    assert.equal(res.enabled, true, `${id} 初始化后应启用规则`);
    assert.ok((res.counts.actors || 0) >= 3, `${id} state actors ${res.counts.actors}`);
    const before = state.tickLog.length;
    let adv;
    try { adv = core.advanceYear(state); } catch (e) { assert.fail(`${id} advanceYear 抛错：${e && e.stack || e}`); }
    assert.ok(adv !== undefined && adv !== null, `${id} advanceYear 无返回`);
    assert.ok(state.tickLog.length > before, `${id} advanceYear 后 tickLog 未增长`);
    assert.ok(state.tickLog.some((x) => x.kind === 'year'), `${id} tickLog 缺 year 摘要`);
    advanced += 1;
  }
  if (advanced === 0) return;
  assert.equal(advanced, 20, `W7 应 20 席全部可 advance（实际 ${advanced}）`);
});

test('W7 真实 events/nodes 发现：W7 席带真实 objects.events / objects.nodes（W7 目标 ≥3 席 event、≥2 席 node）；节点 2–4 步；W6/W5 真实数据不回归', async (t) => {
  const rt = defaultContentRuntime;
  const eventSeats = []; const nodeSeats = [];
  for (const id of W7_SEAT_IDS) {
    const r = await rt.loadSeatContent(id);
    if (r.status !== 'ok') continue;
    const ev = Array.isArray(r.bundle.events) ? r.bundle.events.filter((x) => x && typeof x.id === 'string') : [];
    const nd = Array.isArray(r.bundle.nodes) ? r.bundle.nodes.filter((x) => x && typeof x.id === 'string') : [];
    if (ev.length) {
      eventSeats.push({ seatId: id, ids: ev.map((x) => x.id) });
      for (const e of ev) { assert.ok(Array.isArray(e.options) && e.options.length >= 1, `${id} event ${e.id} 缺 options`); assert.ok(e.trigger !== undefined || e.appears_if !== undefined || e.conditions !== undefined, `${id} event ${e.id} 缺 trigger/appears_if/conditions`); }
    }
    if (nd.length) {
      nodeSeats.push({ seatId: id, ids: nd.map((x) => x.id) });
      for (const n of nd) {
        assert.ok(Array.isArray(n.steps) && n.steps.length >= 2 && n.steps.length <= 4, `${id} node ${n.id} steps=${n.steps && n.steps.length}（应 2–4 步）`);
        for (const s of n.steps) assert.ok(Array.isArray(s.options) && s.options.length >= 1, `${id} node ${n.id} step 缺 options`);
        assert.ok(n.trigger !== undefined || n.appears_if !== undefined || n.conditions !== undefined, `${id} node ${n.id} 缺 trigger/appears_if/conditions`);
      }
    }
  }
  if (typeof t.diagnostic === 'function') t.diagnostic(`W7 真实 events 席 ${eventSeats.length}：${eventSeats.map((x) => x.seatId.split('.').pop() + '[' + x.ids.join(',') + ']').join(' ')}；真实 nodes 席 ${nodeSeats.length}：${nodeSeats.map((x) => x.seatId.split('.').pop() + '[' + x.ids.join(',') + ']').join(' ')}`);
  if (eventSeats.length === 0 && nodeSeats.length === 0) return; // 尚未落盘（W7 收尾门兜底）
  assert.ok(eventSeats.length >= 3, `W7 真实 events 席应 ≥3（W7.md 目标），实际 ${eventSeats.length}：${eventSeats.map((x) => x.seatId.split('.').pop()).join(', ')}`);
  assert.ok(nodeSeats.length >= 2, `W7 真实 nodes 席应 ≥2（W7.md 目标），实际 ${nodeSeats.length}：${nodeSeats.map((x) => x.seatId.split('.').pop()).join(', ')}`);
  // W5/W6 真实事件不回归
  for (const id of ['seat.southeast-asia.angkor', 'seat.east-asia-core.yuan', 'seat.east-asia-core.taiping', 'seat.mesoamerica.new-spain']) {
    const r = await rt.loadSeatContent(id);
    assert.equal(r.ok, true, `${id} 真实数据席应仍有效`);
    assert.ok((Array.isArray(r.bundle.eventDefs) && r.bundle.eventDefs.length >= 1) || (Array.isArray(r.bundle.nodeDefs) && r.bundle.nodeDefs.length >= 1), `${id} 应仍有真实 event/node`);
  }
});

test('W7 包错误拒绝/缺包：bundle 还原可校验、悬空引用/量化禁字段 → invalid；W8+ 未写席 → missing（不造假）', async () => {
  const scan = await scanSeatPackages();
  const w7Valid = Object.entries(scan.reports || {}).find(([id, r]) => W7_SEAT_IDS.includes(id) && r.ok);
  if (w7Valid) {
    const [id] = w7Valid;
    const r = await defaultContentRuntime.loadSeatContent(id);
    assert.equal(r.ok, true);
    const packLike = { seat: clone(r.seat), dossier: clone(r.dossier), objects: {} };
    packLike.objects = {
      actors: clone(r.bundle.actors), relations: clone(r.bundle.relations), institutions: clone(r.bundle.institutions), venues: clone(r.bundle.venues),
      channels: clone(r.bundle.channels), traditions: clone(r.bundle.traditions), currents: clone(r.bundle.currents), programs: clone(r.bundle.programs),
      goalClusters: clone(r.bundle.goalClusters), policyTemplates: clone(r.bundle.policyTemplates), policies: clone(r.bundle.policies),
      obligations: clone(r.bundle.obligations), outcomes: clone(r.bundle.outcomes), facts: clone(r.bundle.facts), registers: clone(r.bundle.registers),
      ...(r.bundle.flows ? { flows: clone(r.bundle.flows) } : {}),
      ...(r.bundle.currentCandidates ? { currentCandidates: clone(r.bundle.currentCandidates) } : {}),
      ...(r.bundle.events && r.bundle.events.length ? { events: clone(r.bundle.events) } : {}),
      ...(r.bundle.nodes && r.bundle.nodes.length ? { nodes: clone(r.bundle.nodes) } : {}),
      ...(r.bundle.failureConditions && r.bundle.failureConditions.length ? { failureConditions: clone(r.bundle.failureConditions) } : {}),
      ...(r.bundle.conditions ? { conditions: clone(r.bundle.conditions) } : {}),
      ...(r.bundle.ruleConfig ? { ruleConfig: clone(r.bundle.ruleConfig) } : {}),
    };
    const v0 = validateSeatPack(packLike, { seatId: id });
    assert.equal(v0.ok, true, `由 bundle 还原的 W7 包应能通过校验：${JSON.stringify(v0.errors.slice(0, 3))}`);
    const bad1 = clone(packLike); bad1.objects.programs[0].source_current_refs = ['current.w7.does-not-exist'];
    const r1 = validateSeatPack(bad1, { seatId: id });
    assert.equal(r1.ok, false); assert.ok(rulesOf(r1).has('E-PACK-043'), [...rulesOf(r1)].join(','));
    const bad2 = clone(packLike); bad2.objects.currents[0].support_score = 77;
    const r2 = validateSeatPack(bad2, { seatId: id });
    assert.equal(r2.ok, false); assert.ok(rulesOf(r2).has('E-QUANT-002'));
    // 主盘 W7 包写 EXT20 → 拒（主盘冻结）
    const bad3 = clone(packLike); bad3.objects.currents[0].context = { ...(bad3.objects.currents[0].context || {}), band_id: 'EXT20' };
    const r3 = validateSeatPack(bad3, { seatId: id });
    assert.equal(r3.ok, false); assert.ok(rulesOf(r3).has('E-STRUCT-006'), [...rulesOf(r3)].join(','));
  }
  const unWritten = canonical.SEATS.find((s) => !SEAT_PACK_FILES[s.id] && !scan.reports[s.id]);
  assert.ok(unWritten, '应存在 W8+ 未写的 canonical 席（100/120 之外）');
  const rt = createContentRuntime({ seatPackages: {} });
  const rm = await rt.loadSeatContent(unWritten.id);
  assert.equal(rm.ok, false); assert.equal(rm.status, 'missing');
  assert.ok(rm.errors.some((e) => e.rule_id === 'E-PACK-031'));
  for (const id of scan.optionalMissing) assert.ok(W7_OPTIONAL_SEAT_IDS.includes(id));
  assert.deepEqual([...W7_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
});

test('loadSeatContents 批量只读 helper（W7 席可用）：成功席 okIds、未知席 failed 可读；结果含 bundle/entryPolicy/hanCount', async () => {
  const scan = await scanSeatPackages();
  const w7Ok = W7_SEAT_IDS.find((id) => scan.reports[id] && scan.reports[id].ok);
  const target = w7Ok || 'seat.east-asia-core.qin-han';
  const res = await loadSeatContents([target, 'seat.no.such']);
  assert.equal(res.requested, 2);
  assert.ok(res.okIds.includes(target), `应成功加载 ${target}`);
  assert.ok(res.failed.some((f) => f.seatId === 'seat.no.such' && f.status === 'invalid' && f.reason === 'E-PACK-030'));
  assert.equal(res.ok, false);
  const r = res.results[target];
  assert.ok('bundle' in r && 'status' in r && 'errors' in r);
  if (w7Ok) {
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), 'W7 席应带 entryPolicy 报告');
    assert.ok(Number.isInteger(r.hanCount) && r.hanCount > 0, 'W7 席应带 hanCount 汉字数报告');
  }
});

test('W7 收尾门（W7 20 席 + 20c 种子 6 席全部有效时自动生效）：canonical 100/100、必做 99/99、W7 入口 20/20、W6 24/24、W5 20/20、W4 16/16、20c 独立 seed 6/6；lint --require-seats --require-areas exit 0；coverage --strict-areas --strict-seats exit 0', async (t) => {
  const scan = await scanSeatPackages();
  const bad = W7_SEAT_IDS.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) { t.skip(`W7 必做尚未齐全：requiredPresent=${scan.requiredPresent}/${scan.required}（W2 ${scan.w2RequiredPresent}/7，W3 ${scan.w3Present}/12，W4 ${scan.w4Present}/16，W5 ${scan.w5Present}/20，W6 ${scan.w6Present}/24，W7 ${scan.w7Present}/20）bad=${bad.join(', ')}`); return; }
  assert.equal(scan.required, 99);
  assert.equal(scan.requiredPresent, 99);
  assert.equal(scan.requiredMissing.length, 0);
  assert.equal(scan.w2RequiredPresent, 7); assert.equal(scan.w3Present, 12); assert.equal(scan.w4Present, 16); assert.equal(scan.w5Present, 20); assert.equal(scan.w6Present, 24); assert.equal(scan.w7Present, 20);
  assert.equal(scan.valid, 100, 'W7 收尾：canonical 100 席（W2 8 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20）应全部有效（20c 不计入）');
  assert.equal(scan.invalid, 0);
  assert.equal(scan.optionalPresent, 1); assert.equal(scan.optionalMissing.length, 0);
  assert.equal((scan.entryPolicySeats || []).length, 20, `W7 入口可提 execution 模板应 20/20，实际 ${(scan.entryPolicySeats || []).length}`);
  assert.equal((scan.entryPolicyMissing || []).length, 0);
  assert.equal((scan.entryPolicyW6Seats || []).length, 24, 'W6 入口可提 24/24 不回归');
  assert.equal((scan.entryPolicyW5Seats || []).length, 20, 'W5 入口可提 20/20 不回归');
  assert.equal((scan.entryPolicyW4Seats || []).length, 16, 'W4 入口可提 16/16 不回归');
  assert.ok(scan.w7Han && scan.w7Han.count === 20, `W7 篇幅报告应覆盖 20 席（实际 ${scan.w7Han && scan.w7Han.count}）`);
  for (const id of [...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS]) assert.equal((scan.reports[id].warnings || []).length, 0, `${id} 应 0 warning`);
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--require-seats', '--require-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.ok, true, `lint 应全部通过：seatPacks=${JSON.stringify(rep.sections.seatPacks.errors.slice(0, 4))} ext20c=${JSON.stringify((rep.sections.ext20c.errors || []).slice(0, 4))}`);
  assert.equal(rep.sections.seatPacks.ok, true);
  assert.equal(rep.sections.seatPacks.valid, 100);
  assert.equal(rep.sections.seatPacks.expected, 100);
  assert.equal(rep.sections.seatPacks.required, 99);
  assert.equal(rep.sections.seatPacks.requiredPresent, 99);
  assert.equal(rep.sections.seatPacks.w7Present, 20);
  assert.equal(rep.sections.seatPacks.entryPolicySeats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW6Seats.length, 24);
  assert.equal(rep.sections.seatPacks.entryPolicyW5Seats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW4Seats.length, 16);
  assert.equal(rep.sections.seatPacks.w7Han.count, 20);
  assert.equal(rep.sections.ext20c.ok, true, `20c 段应通过：${JSON.stringify((rep.sections.ext20c.errors || []).slice(0, 4))}`);
  assert.equal(rep.sections.ext20c.requiredPresent, 6);
  assert.equal(rep.sections.ext20c.seedCount, 6);
  assert.ok(rep.sections.ext20c.nodeIds.length >= 3);
  assert.equal(rep.sections.areas.valid, 13);
  assert.equal(r.status, 0, r.status + ' ' + r.stdout.slice(-600));
  // lint 文本：canonical 100/100 of 120 + 20c 独立段
  const rt2 = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--quiet', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  assert.match(rt2.stdout, /canonical 100\/100 of 120/);
  assert.match(rt2.stdout, /W7 篇幅（汉字数，目标 4–12k\/席，不硬阻断）：20\/20 席/);
  assert.match(rt2.stdout, /W7 入口可提且带 execution 的 policyTemplate/);
  assert.match(rt2.stdout, /20c 扩展（独立计数，不混入 canonical 80\/100\/120）：seed 6\/6 有效/);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas', '--strict-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.ok, true);
  assert.equal(cov.seatPacks.valid, 100);
  assert.equal(cov.seatPacks.requiredPresent, 99);
  assert.equal(cov.seatPacks.w7Present, 20);
  assert.equal(cov.seatPacks.entryPolicySeats.length, 20);
  assert.equal(cov.seatPacks.entryPolicyW6Seats.length, 24);
  assert.equal(cov.seatPacks.w7Han.count, 20);
  assert.equal(cov.extension20c.ok, true);
  assert.equal(cov.extension20c.requiredPresent, 6);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});

test('W7 夹具回归：entryPolicy 报告稳定 + hanCount 报告；W7/W6/W5/W4/W3 历史常量与 W7 新导出存在', () => {
  const v = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true);
  assert.ok(v.entryPolicy && v.entryPolicy.templateCount === 1);
  assert.equal(v.entryPolicy.eligible.length, 0);
  assert.equal(v.entryPolicy.candidates.length, 1);
  assert.ok(Number.isInteger(v.hanCount) && v.hanCount > 0, `夹具 hanCount=${v.hanCount}`);
  const free = clone(FIXTURE_PACK); free.objects.policies = []; free.seat.in_force_policies = [];
  const vf = validateSeatPack(free, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vf.entryPolicy.eligible.length, 1);
  assert.equal(Array.isArray(W7_SEAT_IDS), true); assert.equal(W7_SEAT_IDS.length, 20);
  assert.equal(W7_REQUIRED_SEAT_IDS.length, 99);
  assert.deepEqual([...W7_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W6_REQUIRED_SEAT_IDS.length, 79);
  assert.equal(W5_REQUIRED_SEAT_IDS.length, 55);
  assert.equal(W4_REQUIRED_SEAT_IDS.length, 35);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 100);
});
