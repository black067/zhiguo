// W4 数据层测试：W4 新 16 席接入（36 席清单 / 35 必做）、W4 包对象最低要求、入口可提 execution 模板报告、
// loadSeatContents 批量只读 helper、advance、错误拒绝、缺包/可选口径、W3 20 席不回归。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateSeatPack, buildSeatBundle, scanSeatPackages, createContentRuntime, defaultContentRuntime, loadSeatContents,
  SEAT_PACK_FILES, W2_PILOT_SEAT_IDS, W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS,
  W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W4_SEAT_IDS, W4_REQUIRED_SEAT_IDS, W4_OPTIONAL_SEAT_IDS,
  normalizeSeatObjects,
} from '../src/content/packs/index.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import * as canonical from '../src/content/canonical/index.js';
import * as core from '../src/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const W4_EXPECTED = [
  'seat.east-asia-core.shang-zhou', 'seat.east-asia-core.late-qing', 'seat.northeast-asia.yamato-ritsuryo-heian', 'seat.inner-asia.ganden-phodrang',
  'seat.west-asia-north-africa.ancient-egypt', 'seat.west-asia-north-africa.mesopotamia', 'seat.europe-mediterranean.greek-poleis', 'seat.southeast-asia.malacca',
  'seat.sub-saharan-africa.mali-songhai', 'seat.sub-saharan-africa.zulu', 'seat.north-america.haitian-revolution', 'seat.mesoamerica.maya-classic',
  'seat.europe-mediterranean.england-britain', 'seat.europe-mediterranean.france', 'seat.europe-mediterranean.russia', 'seat.west-asia-north-africa.safavid-qajar',
];

test('W4 manifest：W4 新 16 席已登记；SEAT_PACK_FILES 36 席；W4 必做 35（W2 7 + W3 12 + W4 16）；可选 [asante]；W2/W3 历史常量不变', () => {
  assert.deepEqual([...W4_SEAT_IDS].sort(), [...W4_EXPECTED].sort());
  assert.equal(W4_SEAT_IDS.length, 16);
  assert.equal(W4_REQUIRED_SEAT_IDS.length, 35);
  for (const id of [...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS]) assert.ok(W4_REQUIRED_SEAT_IDS.includes(id), `W4_REQUIRED 缺 ${id}`);
  assert.deepEqual([...W4_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 历史常量保留
  assert.equal(W2_REQUIRED_SEAT_IDS.length, 7); assert.equal(W2_OPTIONAL_SEAT_IDS.length, 3);
  assert.equal(W3_SEAT_IDS.length, 12); assert.equal(W3_REQUIRED_SEAT_IDS.length, 19); assert.deepEqual([...W3_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 文件清册：W2 10 + W3 12 + W4 16 去重 = 36；W5 起继续增长为 56（W4 测试只要求 W4 16 席在册且总数 ≥36）
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 36);
  for (const id of [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS]) {
    assert.equal(SEAT_PACK_FILES[id], `${id}.js`, `SEAT_PACK_FILES 缺 ${id}`);
    const s = canonical.SEATS.find((x) => x.id === id);
    assert.ok(s, `席 ${id} 不在 canonical SEATS`);
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.length >= 1, `${id} 缺 canonical entryYears`);
  }
  // W4 新 16 与 W2/W3 不重叠
  for (const id of W4_SEAT_IDS) {
    assert.ok(!W2_PILOT_SEAT_IDS.includes(id), `${id} 不应在 W2 清单`);
    assert.ok(!W3_SEAT_IDS.includes(id), `${id} 不应在 W3 清单`);
  }
});

test('scanSeatPackages（W4 口径，显式 requiredIds=W4_REQUIRED_SEAT_IDS）：required=35、w2RequiredPresent=7、w3Present=12、w4Required=16；计数自洽；W4 必做无缺失', async () => {
  // W5 起缺省 required 为 W5_REQUIRED_SEAT_IDS（55）；此处显式用 W4 口径（35）做 W4 收尾断言。
  const scan = await scanSeatPackages({ requiredIds: W4_REQUIRED_SEAT_IDS, optionalIds: W4_OPTIONAL_SEAT_IDS });
  assert.equal(scan.required, 35);
  assert.equal(scan.w2Required, 7);
  assert.equal(scan.w3Required, 12);
  assert.equal(scan.w4Required, 16);
  assert.equal(scan.requiredPresent + scan.requiredMissing.length, 35);
  assert.equal(scan.optionalPresent + scan.optionalMissing.length, scan.optional);
  assert.ok(scan.expected >= 36);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.equal(scan.w2RequiredPresent, 7, 'W2 必选 7 席应全部有效（不回归）');
  assert.equal(scan.w3Present, 12, 'W3 新 12 席应全部有效（不回归）');
  assert.equal(scan.w4Present, W4_SEAT_IDS.filter((id) => scan.reports[id] && scan.reports[id].ok).length);
  // 报表覆盖全部登记席
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports, `reports 缺 ${id}`);
  // 必做缺失只落在 W4 新席（W2/W3 已全绿）；可选缺口只来自 W4_OPTIONAL
  for (const id of scan.requiredMissing) assert.ok(W4_SEAT_IDS.includes(id), `必做缺失不应是 ${id}`);
  for (const id of scan.optionalMissing) assert.ok(W4_OPTIONAL_SEAT_IDS.includes(id), `可选缺失不应是 ${id}`);
  assert.equal(scan.w4Required, 16);
  assert.ok(Array.isArray(scan.entryPolicySeats));
  assert.ok(Array.isArray(scan.entryPolicyMissing));
  // 无效/载入失败包必须有可读 errors
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'missing') continue;
    if (r.status === 'ok') { assert.equal(r.hasObjects, true, `${id} 有效包应带 objects`); continue; }
    assert.ok((r.errors || []).length > 0, `${id} ${r.status} 须有可读 errors`);
  }
});

test('W4 有效包对象最低要求 + 入口可提 execution policyTemplate 报告（≥3 必选 W4 席有入口可提模板）', async () => {
  const rt = defaultContentRuntime;
  let checked = 0; const withEntry = [];
  for (const id of W4_SEAT_IDS) {
    let r;
    try { r = await rt.loadSeatContent(id); } catch (e) { r = { ok: false, status: 'invalid', errors: [{ message: String(e && e.message || e) }] }; }
    if (r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    checked += 1;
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
    // 在行条款 ≥1 带结构化 execution（executor/requires/delayYears|durationYears/flows 带 unit）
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
    // W3 规则字段至少一项
    const relS = (b.relations || []).filter((x) => x && x.settlement && typeof x.settlement === 'object');
    const crit = (b.goalClusters || []).some((g) => (g.claims || []).some((cl) => Array.isArray(cl.criteria) && cl.criteria.some((cr) => typeof cr === 'object' && cr !== null)));
    const hasFlows = Array.isArray(b.flows) && b.flows.length >= 1;
    const hasCand = Array.isArray(b.currentCandidates) && b.currentCandidates.length >= 1;
    assert.ok(hasFlows || hasCand || crit || relS.length >= 1, `${id} 缺 W3/W4 规则字段（flows/currentCandidates/criteria/settlement）`);
    assert.equal(b.seat.id, id);
    assert.equal(b.dossier.id, r.seat.dossier_ref);
    // W4：入口可提且带 execution 的 policyTemplate（data 侧静态启发式报告）
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    assert.ok(Array.isArray(r.entryPolicy.details) && r.entryPolicy.details.length === r.entryPolicy.templateCount, `${id} entryPolicy.details 与 templateCount 不符`);
    if (r.entryPolicy.eligible.length > 0) withEntry.push(id);
    // 若 W4 包缺入口可提模板 → W46 warning（content-architect/engine 复核）；不阻断 ok
    const w46 = (r.warnings || []).filter((w) => w.rule_id === 'E-PACK-W46');
    if (r.entryPolicy.eligible.length === 0) assert.ok(w46.length >= 1, `${id} 无 eligible 模板却无 E-PACK-W46 warning`);
    // 其它 warning（W42 等）不是错误；W4 目标 0E0W 由内容复核把关
  }
  if (checked === 0) return;
  assert.ok(checked >= 1);
  assert.ok(withEntry.length >= Math.min(3, checked), `W4 入口可提 execution 模板的席仅 ${withEntry.length}/${checked}（应 ≥3）`);
});

test('W4 新包可初始化并推进一年（createGame → initializeFromContent → enableRules → advanceYear）', async () => {
  const rt = defaultContentRuntime;
  let advanced = 0;
  for (const id of W4_SEAT_IDS) {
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
  assert.ok(advanced >= 1);
});

test('entryPolicy 静态启发式（夹具）：已在行的模板不算 eligible；解除在行+条件真值齐 → eligible；去掉 execution / 未登记条件 / 条件 false / 年不含入口 → 非 eligible + 相应 W46', () => {
  const tplId = 'policy.w2.template-tax-fixture';
  // 夹具里 clause.policyRef 指向该模板 → alreadyInForce：eligible 空、candidates 含、W46 warning；ok 仍 true
  const base = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(base.ok, true, JSON.stringify(base.errors.slice(0, 3)));
  assert.ok(base.entryPolicy.withExecution.includes(tplId), JSON.stringify(base.entryPolicy));
  assert.equal(base.entryPolicy.eligible.length, 0);
  assert.ok(base.entryPolicy.candidates.includes(tplId));
  assert.ok(base.warnings.some((w) => w.rule_id === 'E-PACK-W46'));
  const det0 = base.entryPolicy.details.find((d) => d.id === tplId);
  assert.equal(det0.hasExecution, true); assert.equal(det0.alreadyInForce, true); assert.equal(det0.eligible, false);
  // 解除在行（去掉该在行 clause 及其引用）→ eligible 含该模板、无 W46
  const free = clone(FIXTURE_PACK); free.objects.policies = []; free.seat.in_force_policies = [];
  const v1 = validateSeatPack(free, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(v1.ok, true, JSON.stringify(v1.errors.slice(0, 3)));
  assert.ok(v1.entryPolicy.eligible.includes(tplId), JSON.stringify(v1.entryPolicy.details));
  assert.equal(v1.warnings.filter((w) => w.rule_id === 'E-PACK-W46').length, 0);
  const det = v1.entryPolicy.details.find((d) => d.id === tplId);
  assert.equal(det.hasExecution, true); assert.equal(det.eligible, true); assert.equal(det.yearBlocked, false);
  assert.ok(det.requiredFacts.includes('registry_households'));
  // 去掉 execution → 无 eligible → W46 warning（ok 仍 true）
  const noExec = clone(free); delete noExec.objects.policyTemplates[0].execution;
  const v2 = validateSeatPack(noExec, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(v2.ok, true, JSON.stringify(v2.errors.slice(0, 3)));
  assert.equal(v2.entryPolicy.eligible.length, 0);
  assert.ok(v2.warnings.some((w) => w.rule_id === 'E-PACK-W46'));
  assert.equal(v2.entryPolicy.details.find((d) => d.id === tplId).hasExecution, false);
  // 不传 requireEntryPolicy → 不产生 W46（W2/W3 不强求），但 entryPolicy 报告仍在
  const v2b = validateSeatPack(noExec, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v2b.warnings.filter((w) => w.rule_id === 'E-PACK-W46').length, 0);
  assert.equal(v2b.entryPolicy.eligible.length, 0);
  // 条件被 pack conditions 置 false → 静态阻断（非 eligible）
  const blocked = clone(free); blocked.objects.conditions.registry_households = false;
  const v3 = validateSeatPack(blocked, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(v3.ok, true, JSON.stringify(v3.errors.slice(0, 3)));
  assert.equal(v3.entryPolicy.eligible.length, 0);
  const d3 = v3.entryPolicy.details.find((d) => d.id === tplId);
  assert.ok(d3.staticallyBlocked.includes('registry_households'));
  assert.ok(v3.warnings.some((w) => w.rule_id === 'E-PACK-W46'));
  // 未登记条件（不在 objects.conditions）→ unverifiedConditions、非 eligible（candidates 仍含；engine 硬验会判未满足）
  const unver = clone(free); unver.objects.policyTemplates[0].conditions = [...unver.objects.policyTemplates[0].conditions, 'not_registered_condition'];
  const v3b = validateSeatPack(unver, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(v3b.entryPolicy.eligible.length, 0);
  const d3b = v3b.entryPolicy.details.find((d) => d.id === tplId);
  assert.ok(d3b.unverifiedConditions.includes('not_registered_condition'));
  assert.ok(d3b.executionOk === true && d3b.eligible === false);
  assert.ok(v3b.warnings.some((w) => w.rule_id === 'E-PACK-W46'));
  // applies_if.years 不含入口年 → yearBlocked
  const badYear = clone(free); badYear.objects.policyTemplates[0].applies_if.years = [1999, 2000];
  const v4 = validateSeatPack(badYear, { seatId: 'seat.east-asia-core.qin-han', requireEntryPolicy: true });
  assert.equal(v4.entryPolicy.details.find((d) => d.id === tplId).yearBlocked, true);
  assert.equal(v4.entryPolicy.eligible.length, 0);
});

test('W4 包错误拒绝/缺包：悬空引用/量化禁字段 → invalid；W5+ 未写席 → missing；可选缺口只在 W4_OPTIONAL', async () => {
  const scan = await scanSeatPackages();
  const w4Valid = Object.entries(scan.reports || {}).find(([id, r]) => W4_SEAT_IDS.includes(id) && r.ok && W4_SEAT_IDS.length);
  if (w4Valid) {
    const [id] = w4Valid;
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
      ...(r.bundle.conditions ? { conditions: clone(r.bundle.conditions) } : {}),
      ...(r.bundle.ruleConfig ? { ruleConfig: clone(r.bundle.ruleConfig) } : {}),
    };
    const v0 = validateSeatPack(packLike, { seatId: id });
    assert.equal(v0.ok, true, `由 bundle 还原的 W4 包应能通过校验：${JSON.stringify(v0.errors.slice(0, 3))}`);
    const bad1 = clone(packLike); bad1.objects.programs[0].source_current_refs = ['current.w4.does-not-exist'];
    const r1 = validateSeatPack(bad1, { seatId: id });
    assert.equal(r1.ok, false); assert.ok(rulesOf(r1).has('E-PACK-043'), [...rulesOf(r1)].join(','));
    const bad2 = clone(packLike); bad2.objects.currents[0].support_score = 77;
    const r2 = validateSeatPack(bad2, { seatId: id });
    assert.equal(r2.ok, false); assert.ok(rulesOf(r2).has('E-QUANT-002'));
    const bad3 = clone(packLike); bad3.objects.flows = [{ id: 'flow.bad', value: 3 }];
    const r3 = validateSeatPack(bad3, { seatId: id });
    assert.ok(rulesOf(r3).has('E-STRUCT-004'), [...rulesOf(r3)].join(','));
  }
  // W8 后 canonical 120 席全部落盘（无未写 canonical 席）；用合成 ghost 席验证 missing 语义（不造假：未落盘 → status 'missing' + E-PACK-031）
  const ghostId = 'seat.test.ghost-missing';
  const ghostCanon = { ...canonical, SEATS: [...(canonical.SEATS || []), { id: ghostId, entryYears: [1900], entryYear: 1900, availableBands: ['B5'], areaId: 'OZ-01' }] };
  const rt = createContentRuntime({ seatPackages: {}, canonical: ghostCanon, seatFiles: { [ghostId]: `${ghostId}.js` } });
  const rm = await rt.loadSeatContent(ghostId, 1900);
  assert.equal(rm.ok, false); assert.equal(rm.status, 'missing');
  assert.ok(rm.errors.some((e) => e.rule_id === 'E-PACK-031'));
  assert.equal(Object.keys(SEAT_PACK_FILES).length, 120, 'W8：canonical 120 席全部登记');
  // 可选缺口只来自 W4_OPTIONAL；W4 必做缺失与可选缺失不混
  for (const id of scan.optionalMissing) assert.ok(W4_OPTIONAL_SEAT_IDS.includes(id));
  assert.deepEqual([...W4_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
});

test('loadSeatContents 批量只读 helper（W4 AI 世界/工具）：成功席 okIds、未知席 failed 可读；不写规则', async () => {
  const target = 'seat.east-asia-core.qin-han'; // W2 已落盘席（稳定存在；W4 新席落盘与否不影响本测试）
  const res = await loadSeatContents([target, 'seat.no.such']);
  assert.equal(res.requested, 2);
  assert.ok(res.okIds.includes(target));
  assert.ok(res.failed.some((f) => f.seatId === 'seat.no.such' && f.status === 'invalid' && f.reason === 'E-PACK-030'));
  assert.equal(res.ok, false);
  // 结果形状与 loadSeatContent 相同（含 bundle/errors/status）
  const r = res.results[target];
  assert.ok('bundle' in r && 'status' in r && 'errors' in r);
  // 自定义 runtime（注入夹具）也可用 loadSeatContents
  const rt = createContentRuntime({ seatPackages: { 'seat.east-asia-core.qin-han': FIXTURE_PACK } });
  const res2 = await rt.loadSeatContents(['seat.east-asia-core.qin-han'], { entryYear: -221 });
  assert.equal(res2.ok, true);
  assert.deepEqual(res2.okIds, ['seat.east-asia-core.qin-han']);
  assert.equal(res2.results['seat.east-asia-core.qin-han'].status, 'ok');
});

test('W4 收尾门（W2/W3/W4 共 35 必做全部有效时自动生效，显式 W4 口径 35）：W4 16/16、entryPolicyW4 ≥3；lint/coverage 报告 w4Present=16（CLI 的 55 必做门在 W5 测试）', async (t) => {
  const scan = await scanSeatPackages({ requiredIds: W4_REQUIRED_SEAT_IDS, optionalIds: W4_OPTIONAL_SEAT_IDS });
  const cohort = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS];
  const cohortBad = cohort.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (cohortBad.length) {
    t.skip(`W4 口径尚未齐全：${cohortBad.join(', ')}（W2 ${scan.w2RequiredPresent}/7，W3 ${scan.w3Present}/12，W4 ${scan.w4Present}/16）`);
    return;
  }
  assert.equal(scan.requiredPresent, 35);
  assert.equal(scan.w2RequiredPresent, 7);
  assert.equal(scan.w3Present, 12);
  assert.equal(scan.w4Present, 16);
  assert.ok(scan.valid >= 36, `W4 收尾：W2 8 + W3 12 + W4 16 = 36 席应有效（实际 ${scan.valid}）`);
  assert.equal(scan.optionalPresent, 1);
  assert.equal(scan.optionalMissing.length, 0);
  assert.ok((scan.entryPolicyW4Seats || []).length >= 3, `W4 入口可提 execution 模板仅 ${(scan.entryPolicyW4Seats || []).length}/16（应 ≥3）`);
  // CLI 报告：W4 16/16（不绑定 W5 的 55 必做门；W5 收尾门见 content-w5-seats.test.mjs）
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.sections.seatPacks.w4Present, 16);
  assert.ok(rep.sections.seatPacks.valid >= 36);
  assert.equal(rep.sections.seatPacks.w4Required, 16);
  assert.ok(rep.sections.seatPacks.entryPolicyW4Seats.length >= 3);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.w4Present, 16);
  assert.ok(cov.seatPacks.valid >= 36);
  assert.ok(cov.seatPacks.entryPolicyW4Seats.length >= 3);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});

test('W4 夹具回归：示例 seat pack 的 entryPolicy 报告稳定；W3 历史常量与 W4 新导出存在', () => {
  const v = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true);
  // 夹具 clause 已在行（policyRef 指向模板）→ strict eligible 空、candidates 含；解除在行后 eligible=1
  assert.ok(v.entryPolicy && v.entryPolicy.templateCount === 1);
  assert.equal(v.entryPolicy.eligible.length, 0);
  assert.equal(v.entryPolicy.candidates.length, 1);
  const free = clone(FIXTURE_PACK); free.objects.policies = []; free.seat.in_force_policies = [];
  const vf = validateSeatPack(free, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vf.entryPolicy.eligible.length, 1);
  assert.equal(Array.isArray(W4_SEAT_IDS), true); assert.equal(W4_SEAT_IDS.length, 16);
  assert.equal(W4_REQUIRED_SEAT_IDS.length, 35);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 36);
});
