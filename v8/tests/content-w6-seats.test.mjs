// W6 数据层测试：W6 新 24 席接入（80 席清单 / 79 必做）、W6 包对象最低要求 + 0E0W + 入口可提 execution 模板 24/24、
// failureConditions 透传（objects.failureConditions/别名 → bundle.failureConditions/failureDefs）、篇幅（汉字数）报告、
// 真实 events/nodes 发现（W6 ≥4 席 event、≥2 席 node）、advance、错误拒绝、loadSeatContents、W6 收尾门、W2–W5 不回归。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateSeatPack, buildSeatBundle, normalizeSeatObjects, scanSeatPackages, createContentRuntime, defaultContentRuntime, loadSeatContents,
  SEAT_PACK_FILES, W2_PILOT_SEAT_IDS, W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS,
  W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W4_SEAT_IDS, W4_REQUIRED_SEAT_IDS, W4_OPTIONAL_SEAT_IDS,
  W5_SEAT_IDS, W5_REQUIRED_SEAT_IDS, W5_OPTIONAL_SEAT_IDS,
  W6_SEAT_IDS, W6_REQUIRED_SEAT_IDS, W6_OPTIONAL_SEAT_IDS,
} from '../src/content/packs/index.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import * as canonical from '../src/content/canonical/index.js';
import * as core from '../src/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const W6_EXPECTED = [
  'seat.east-asia-core.taiping', 'seat.northeast-asia.goryeo', 'seat.northeast-asia.kamakura-muromachi', 'seat.inner-asia.liao-jin', 'seat.inner-asia.timurid', 'seat.inner-asia.uyghur',
  'seat.southeast-asia.dai-viet', 'seat.southeast-asia.ayutthaya', 'seat.south-asia.delhi-sultanate', 'seat.west-asia-north-africa.seljuk', 'seat.west-asia-north-africa.morocco', 'seat.west-asia-north-africa.hittite',
  'seat.sub-saharan-africa.swahili-city-states', 'seat.andes-south-america.caral', 'seat.polynesia-micronesia.maori', 'seat.north-america.british-north-america-usa', 'seat.sub-saharan-africa.kongo', 'seat.north-america.cahokia',
  'seat.mesoamerica.new-spain', 'seat.mesoamerica.mexico-republic', 'seat.andes-south-america.spanish-peru', 'seat.andes-south-america.brazil', 'seat.europe-mediterranean.frankish-carolingian', 'seat.europe-mediterranean.venice',
];

test('W6 manifest：W6 新 24 席已登记；SEAT_PACK_FILES 80 席；W6 必做 79（W2 7 + W3 12 + W4 16 + W5 20 + W6 24）；可选 [asante]；历史常量不变', () => {
  assert.deepEqual([...W6_SEAT_IDS].sort(), [...W6_EXPECTED].sort());
  assert.equal(W6_SEAT_IDS.length, 24);
  assert.equal(W6_REQUIRED_SEAT_IDS.length, 79);
  for (const id of [...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS]) assert.ok(W6_REQUIRED_SEAT_IDS.includes(id), `W6_REQUIRED 缺 ${id}`);
  assert.deepEqual([...W6_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 历史常量保留
  assert.equal(W2_REQUIRED_SEAT_IDS.length, 7); assert.equal(W2_OPTIONAL_SEAT_IDS.length, 3);
  assert.equal(W3_SEAT_IDS.length, 12); assert.equal(W3_REQUIRED_SEAT_IDS.length, 19); assert.deepEqual([...W3_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W4_SEAT_IDS.length, 16); assert.equal(W4_REQUIRED_SEAT_IDS.length, 35); assert.deepEqual([...W4_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W5_SEAT_IDS.length, 20); assert.equal(W5_REQUIRED_SEAT_IDS.length, 55); assert.deepEqual([...W5_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 文件清册：W2 10 + W3 12 + W4 16 + W5 20 + W6 24 去重 = 80
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 80, `SEAT_PACK_FILES ${Object.keys(SEAT_PACK_FILES).length} < 80`);
  for (const id of [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS]) {
    assert.equal(SEAT_PACK_FILES[id], `${id}.js`, `SEAT_PACK_FILES 缺 ${id}`);
    const s = canonical.SEATS.find((x) => x.id === id);
    assert.ok(s, `席 ${id} 不在 canonical SEATS`);
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.length >= 1, `${id} 缺 canonical entryYears`);
  }
  // W6 新 24 与 W2–W5 不重叠
  const prev = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS];
  for (const id of W6_SEAT_IDS) assert.ok(!prev.includes(id), `${id} 不应在 W2–W5 清单`);
});

test('scanSeatPackages（W6 口径，显式 requiredIds=W6_REQUIRED_SEAT_IDS）：required=79、w2RequiredPresent=7、w3Present=12、w4Required=16、w5Required=20、w6Required=24；计数自洽；W6 必做无缺失；篇幅报告就绪', async () => {
  // W7 起缺省 required 为 W7_REQUIRED_SEAT_IDS（99）；此处显式用 W6 口径（79）做 W6 收尾断言。
  const scan = await scanSeatPackages({ requiredIds: W6_REQUIRED_SEAT_IDS, optionalIds: W6_OPTIONAL_SEAT_IDS });
  assert.equal(scan.required, 79);
  assert.equal(scan.w2Required, 7);
  assert.equal(scan.w3Required, 12);
  assert.equal(scan.w4Required, 16);
  assert.equal(scan.w5Required, 20);
  assert.equal(scan.w6Required, 24);
  assert.equal(scan.requiredPresent + scan.requiredMissing.length, 79);
  assert.equal(scan.optionalPresent + scan.optionalMissing.length, scan.optional);
  assert.ok(scan.expected >= 80);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.equal(scan.w2RequiredPresent, 7, 'W2 必选 7 席应全部有效（不回归）');
  assert.equal(scan.w3Present, 12, 'W3 新 12 席应全部有效（不回归）');
  assert.equal(scan.w4Present, 16, 'W4 新 16 席应全部有效（不回归）');
  assert.equal(scan.w5Present, 20, 'W5 新 20 席应全部有效（不回归）');
  assert.equal(scan.w6Present, W6_SEAT_IDS.filter((id) => scan.reports[id] && scan.reports[id].ok).length);
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports, `reports 缺 ${id}`);
  // 必做缺失只落在 W6 新席（W2–W5 已全绿）；可选缺口只来自 W6_OPTIONAL
  for (const id of scan.requiredMissing) assert.ok(W6_SEAT_IDS.includes(id), `必做缺失不应是 ${id}`);
  for (const id of scan.optionalMissing) assert.ok(W6_OPTIONAL_SEAT_IDS.includes(id), `可选缺失不应是 ${id}`);
  // W6 入口报告字段（W7 起 entryPolicySeats/Missing 口径为 W7；W6 用 entryPolicyW6Seats/W6Missing；W5/W4 历史字段并存）
  assert.ok(Array.isArray(scan.entryPolicyW6Seats));
  assert.ok(Array.isArray(scan.entryPolicyW6Missing));
  for (const id of scan.entryPolicyW6Seats) assert.ok(W6_SEAT_IDS.includes(id), `entryPolicyW6Seats 应为 W6 席：${id}`);
  for (const id of scan.entryPolicyW6Missing) assert.ok(W6_SEAT_IDS.includes(id), `entryPolicyW6Missing 应为 W6 席：${id}`);
  assert.equal((scan.entryPolicyW5Seats || []).length, 20, 'W5 入口 20/20 不回归');
  assert.equal((scan.entryPolicyW4Seats || []).length, 16, 'W4 入口 16/16 不回归');
  // 篇幅报告：每席 hanCount + w6Han 统计（不硬阻断）
  assert.ok(scan.w6Han && typeof scan.w6Han === 'object');
  assert.equal(scan.w6Han.targetMin, 4000); assert.equal(scan.w6Han.targetMax, 12000);
  assert.equal(scan.w6Han.count, W6_SEAT_IDS.filter((id) => scan.reports[id] && typeof scan.reports[id].hanCount === 'number').length);
  assert.equal(scan.w6Han.seats.length, scan.w6Han.count);
  assert.ok(Array.isArray(scan.w6Han.over)); assert.ok(Array.isArray(scan.w6Han.under));
  for (const x of scan.w6Han.seats) assert.ok(Number.isInteger(x.hanCount) && x.hanCount > 0, `${x.seatId} hanCount=${x.hanCount}`);
  for (const [id, n] of Object.entries(scan.hanCounts || {})) assert.ok(Number.isInteger(n) && n > 0, `${id} hanCounts=${n}`);
  // 无效/载入失败包必须有可读 errors
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'missing') continue;
    if (r.status === 'ok') { assert.equal(r.hasObjects, true, `${id} 有效包应带 objects`); continue; }
    assert.ok((r.errors || []).length > 0, `${id} ${r.status} 须有可读 errors`);
  }
});

test('W6 有效包对象最低要求 + 0E0W + 入口可提 execution 模板（每席 ≥1，目标 24/24）；篇幅报告（不硬阻断）', async (t) => {
  const rt = defaultContentRuntime;
  let checked = 0; const withEntry = []; const noEntry = []; const hanList = [];
  for (const id of W6_SEAT_IDS) {
    let r;
    try { r = await rt.loadSeatContent(id); } catch (e) { r = { ok: false, status: 'invalid', errors: [{ message: String(e && e.message || e) }] }; }
    if (r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    assert.equal((r.errors || []).length, 0, `${id} 应 0 error`);
    assert.equal((r.warnings || []).length, 0, `${id} 应 0 warning（W6 目标 0E0W）：${JSON.stringify((r.warnings || []).slice(0, 4))}`);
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
    // W3/W4 规则字段至少一项
    const relS = (b.relations || []).filter((x) => x && x.settlement && typeof x.settlement === 'object');
    const crit = (b.goalClusters || []).some((g) => (g.claims || []).some((cl) => Array.isArray(cl.criteria) && cl.criteria.some((cr) => typeof cr === 'object' && cr !== null)));
    const hasFlows = Array.isArray(b.flows) && b.flows.length >= 1;
    const hasCand = Array.isArray(b.currentCandidates) && b.currentCandidates.length >= 1;
    assert.ok(hasFlows || hasCand || crit || relS.length >= 1, `${id} 缺 W3/W4 规则字段（flows/currentCandidates/criteria/settlement）`);
    assert.equal(b.seat.id, id);
    assert.equal(b.dossier.id, r.seat.dossier_ref);
    // W6：入口可提且带 execution 的 policyTemplate（data 侧静态启发式报告）；W6 目标每席 ≥1（24/24）
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    assert.ok(Array.isArray(r.entryPolicy.details) && r.entryPolicy.details.length === r.entryPolicy.templateCount, `${id} entryPolicy.details 与 templateCount 不符`);
    if (r.entryPolicy.eligible.length > 0) withEntry.push(id); else noEntry.push(id);
    const w46 = (r.warnings || []).filter((w) => w.rule_id === 'E-PACK-W46');
    if (r.entryPolicy.eligible.length === 0) assert.ok(w46.length >= 1, `${id} 无 eligible 模板却无 E-PACK-W46 warning`);
  }
  if (checked === 0) return;
  const over = hanList.filter((x) => x.hanCount > 12000).map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`);
  const under = hanList.filter((x) => x.hanCount < 4000).map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`);
  if (typeof t.diagnostic === 'function') t.diagnostic(`W6 篇幅（汉字数，目标 4–8k/席、上限约 12k；不硬阻断）：${hanList.map((x) => `${x.seatId.split('.').pop()}=${x.hanCount}`).join(' ')}${over.length ? '；超 12k：' + over.join(', ') : ''}${under.length ? '；<4k：' + under.join(', ') : ''}`);
  assert.equal(checked, 24, `W6 应 24 席全部落盘有效（实际检查 ${checked}）`);
  assert.equal(withEntry.length, 24, `W6 入口可提 execution 模板的席应 24/24；缺：${noEntry.join(', ')}`);
});

test('W6 新包可初始化并推进一年（createGame → initializeFromContent → enableRules → advanceYear）', async () => {
  const rt = defaultContentRuntime;
  let advanced = 0;
  for (const id of W6_SEAT_IDS) {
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
  assert.equal(advanced, 24, `W6 应 24 席全部可 advance（实际 ${advanced}）`);
});

test('W6 failureConditions 透传：objects.failureConditions（及别名）→ bundle.failureConditions/failureDefs；宽松校验（id 唯一必填、禁键深扫、effects 对象数组、thresholds 数值参数放行、consequences hook/H 模板放行）；无定义时 bundle 不变', () => {
  const H = { who_orders: ['o'], who_executes: ['e'], who_bears: ['b'], harms: ['h'], text_concise: '简述', text_explicit: '详述' };
  const hookChange = { hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 5, unit: '石' } };
  const fc = {
    id: 'failure.w6.fixture.collapse', name: '夹具崩溃', kind: 'collapse',
    description: '夹具：条件/阈值触发自动失败',
    appears_if: ['registry_households'],
    thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 10, years: 2 }],
    yearsToTrigger: 3,
    evidence_refs: ['s1'],
    whoBears: ['自耕农', '佃户'],
    consequences: [hookChange, { hook: 'emit_consequence', params: H }],
    effects: [hookChange],
    H,
  };
  const p = clone(FIXTURE_PACK);
  p.objects.failureConditions = [fc];
  const v = validateSeatPack(p, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true, JSON.stringify(v.errors.slice(0, 6)));
  assert.equal(v.counts.failureConditions, 1);
  const norm = normalizeSeatObjects(p);
  assert.ok(norm.items.some((it) => it.out === 'failureConditions' && it.id === 'failure.w6.fixture.collapse'));
  const { bundle } = buildSeatBundle(p, {});
  assert.equal(bundle.failureConditions.length, 1);
  assert.equal(bundle.failureConditions[0].id, 'failure.w6.fixture.collapse');
  assert.equal(bundle.failureDefs.length, 1);
  assert.equal(bundle.failureDefs[0].kind, 'collapse');
  assert.equal(bundle.failureDefs[0].thresholds[0].register, 'grain');
  assert.equal(bundle.failureDefs[0].yearsToTrigger, 3);
  // 别名：failure_conditions / failures / endings / collapseConditions / collapse_conditions / failureDefs → failureConditions
  for (const key of ['failure_conditions', 'failures', 'endings', 'collapseConditions', 'collapse_conditions', 'failureDefs']) {
    const q = clone(FIXTURE_PACK);
    q.objects[key] = [{ id: `failure.w6.alias.${key}`, name: '别名', kind: 'fiscal_collapse', appears_if: ['registry_households'], thresholds: [{ register: 'grain', op: 'gte', value: 999, years: 2 }] }];
    const vq = validateSeatPack(q, { seatId: 'seat.east-asia-core.qin-han' });
    assert.equal(vq.ok, true, `${key} 校验失败：${JSON.stringify(vq.errors.slice(0, 3))}`);
    const bq = buildSeatBundle(q, {}).bundle;
    assert.equal(bq.failureConditions.length, 1, `${key} → bundle.failureConditions`);
    assert.equal(bq.failureDefs.length, 1, `${key} → bundle.failureDefs`);
    assert.equal(bq.failureConditions[0].id, `failure.w6.alias.${key}`);
    const normQ = normalizeSeatObjects(q);
    assert.ok(normQ.items.some((it) => it.out === 'failureConditions' && it.id === `failure.w6.alias.${key}`), `${key} 归一化失败`);
  }
  // 无 failureConditions：bundle 不新增 failureConditions/failureDefs（老包不变）
  const { bundle: b0 } = buildSeatBundle(FIXTURE_PACK, {});
  assert.equal('failureConditions' in b0, false);
  assert.equal('failureDefs' in b0, false);
  // 缺 id → E-STRUCT-004；id 重复 → E-STRUCT-004
  const noId = clone(FIXTURE_PACK); noId.objects.failureConditions = [{ name: '无 id', kind: 'collapse' }];
  const rNoId = validateSeatPack(noId, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rNoId.ok, false); assert.ok(rulesOf(rNoId).has('E-STRUCT-004'), [...rulesOf(rNoId)].join(','));
  const dup = clone(p); dup.objects.failureConditions.push({ id: 'failure.w6.fixture.collapse', name: '重复', kind: 'collapse' });
  const rDup = validateSeatPack(dup, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rDup.ok, false); assert.ok(rulesOf(rDup).has('E-STRUCT-004'), [...rulesOf(rDup)].join(','));
  // 禁用键深扫：support_score → E-QUANT-002；tax_bonus / stability_bonus / numeric_effects → E-QUANT-001
  const badQ = clone(p); badQ.objects.failureConditions[0].support_score = 5;
  const rQ = validateSeatPack(badQ, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rQ.ok, false); assert.ok(rulesOf(rQ).has('E-QUANT-002'), [...rulesOf(rQ)].join(','));
  const badT = clone(p); badT.objects.failureConditions[0].tax_bonus = 100;
  assert.ok(rulesOf(validateSeatPack(badT, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badS = clone(p); badS.objects.failureConditions[0].thresholds[0].stability_bonus = 2;
  assert.ok(rulesOf(validateSeatPack(badS, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badN = clone(p); badN.objects.failureConditions[0].numeric_effects = [1, 2];
  assert.ok(rulesOf(validateSeatPack(badN, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  // effects 形态：数值/非钩子对象 → E-QUANT-001；未知 hook → E-STRUCT-004；对象数组/单对象放行
  const badEff1 = clone(p); badEff1.objects.failureConditions[0].effects = [3];
  assert.ok(rulesOf(validateSeatPack(badEff1, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badEff2 = clone(p); badEff2.objects.failureConditions[0].effects = [{ adjust_register: 2 }];
  assert.ok(rulesOf(validateSeatPack(badEff2, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badHook = clone(p); badHook.objects.failureConditions[0].effects = [{ hook: 'free_money', params: {} }];
  assert.ok(rulesOf(validateSeatPack(badHook, { seatId: 'seat.east-asia-core.qin-han' })).has('E-STRUCT-004'));
  const singleObj = clone(p); singleObj.objects.failureConditions[0].effects = { hook: 'set_flag', params: { key: 'k', value: true } };
  assert.equal(validateSeatPack(singleObj, { seatId: 'seat.east-asia-core.qin-han' }).ok, true);
  // consequences 为 H 模板（无 effects 键）也放行
  const hOnly = clone(p); hOnly.objects.failureConditions[0].consequences = { who_bears: ['b'], harms: ['h'], text_concise: 'c', text_explicit: 'e' };
  assert.equal(validateSeatPack(hOnly, { seatId: 'seat.east-asia-core.qin-han' }).ok, true, JSON.stringify(validateSeatPack(hOnly, { seatId: 'seat.east-asia-core.qin-han' }).errors.slice(0, 3)));
  // 嵌套 params 内禁键仍拦（effects 放行不豁免嵌套固定加成键）
  const nested = clone(p); nested.objects.failureConditions[0].effects = [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 5, unit: '石', stability_bonus: 1 } }];
  assert.ok(rulesOf(validateSeatPack(nested, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
});

test('W6 包错误拒绝/缺包：bundle 还原可校验、悬空引用/量化禁字段 → invalid；W7+ 未写席 → missing（不造假）', async () => {
  const scan = await scanSeatPackages();
  const w6Valid = Object.entries(scan.reports || {}).find(([id, r]) => W6_SEAT_IDS.includes(id) && r.ok);
  if (w6Valid) {
    const [id] = w6Valid;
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
    assert.equal(v0.ok, true, `由 bundle 还原的 W6 包应能通过校验：${JSON.stringify(v0.errors.slice(0, 3))}`);
    const bad1 = clone(packLike); bad1.objects.programs[0].source_current_refs = ['current.w6.does-not-exist'];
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
  for (const id of scan.optionalMissing) assert.ok(W6_OPTIONAL_SEAT_IDS.includes(id));
  assert.deepEqual([...W6_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
});

test('W6 真实 events/nodes 发现：W6 席带真实 objects.events / objects.nodes（W6 目标 ≥4 席 event、≥2 席 node；node 2–4 步）；W5 的真实事件不回归', async (t) => {
  const rt = defaultContentRuntime;
  const eventSeats = []; const nodeSeats = [];
  for (const id of W6_SEAT_IDS) {
    const r = await rt.loadSeatContent(id);
    if (r.status !== 'ok') continue;
    const ev = Array.isArray(r.bundle.events) ? r.bundle.events.filter((x) => x && typeof x.id === 'string') : [];
    const nd = Array.isArray(r.bundle.nodes) ? r.bundle.nodes.filter((x) => x && typeof x.id === 'string') : [];
    if (ev.length) {
      eventSeats.push({ seatId: id, ids: ev.map((x) => x.id) });
      for (const e of ev) {
        assert.ok(Array.isArray(e.options) && e.options.length >= 1, `${id} event ${e.id} 缺 options`);
        assert.ok(e.trigger !== undefined || e.appears_if !== undefined || e.conditions !== undefined, `${id} event ${e.id} 缺 trigger/appears_if/conditions`);
      }
    }
    if (nd.length) {
      nodeSeats.push({ seatId: id, ids: nd.map((x) => x.id) });
      for (const n of nd) {
        assert.ok(Array.isArray(n.steps), `${id} node ${n.id} 缺 steps`);
        assert.ok(n.steps.length >= 2 && n.steps.length <= 4, `${id} node ${n.id} steps=${n.steps.length}（W6 目标 2–4 步）`);
        for (const s of n.steps) assert.ok(Array.isArray(s.options) && s.options.length >= 1, `${id} node ${n.id} step 缺 options`);
        assert.ok(n.trigger !== undefined || n.appears_if !== undefined || n.conditions !== undefined, `${id} node ${n.id} 缺 trigger/appears_if/conditions`);
      }
    }
  }
  if (typeof t.diagnostic === 'function') t.diagnostic(`W6 真实 events 席 ${eventSeats.length}：${eventSeats.map((x) => x.seatId.split('.').pop() + '[' + x.ids.join(',') + ']').join(' ')}；真实 nodes 席 ${nodeSeats.length}：${nodeSeats.map((x) => x.seatId.split('.').pop() + '[' + x.ids.join(',') + ']').join(' ')}`);
  if (eventSeats.length === 0 && nodeSeats.length === 0) {
    // 尚未落盘：不失败（W6 收尾门兜底）
    return;
  }
  assert.ok(eventSeats.length >= 4, `W6 真实 events 席应 ≥4（W6.md 目标），实际 ${eventSeats.length}：${eventSeats.map((x) => x.seatId.split('.').pop()).join(', ')}`);
  assert.ok(nodeSeats.length >= 2, `W6 真实 nodes 席应 ≥2（W6.md 目标），实际 ${nodeSeats.length}：${nodeSeats.map((x) => x.seatId.split('.').pop()).join(', ')}`);
  // W5 真实事件不回归（angkor / yuan）
  for (const id of ['seat.southeast-asia.angkor', 'seat.east-asia-core.yuan']) {
    const r = await rt.loadSeatContent(id);
    assert.equal(r.ok, true, `${id} W5 真实事件席应仍有效`);
    assert.ok(Array.isArray(r.bundle.eventDefs) && r.bundle.eventDefs.length >= 1, `${id} 应仍有真实 event`);
  }
});

test('W6 真实 failureConditions 发现（可选，非阻塞）：带定义席 id/对象 id；入口不得误触发（真实数据若存在）', async (t) => {
  const rt = defaultContentRuntime;
  const seats = [];
  for (const id of W6_SEAT_IDS) {
    const r = await rt.loadSeatContent(id);
    if (r.status !== 'ok') continue;
    const fc = Array.isArray(r.bundle.failureConditions) ? r.bundle.failureConditions.filter((x) => x && typeof x.id === 'string') : [];
    if (fc.length) {
      seats.push({ seatId: id, ids: fc.map((x) => x.id) });
      for (const f of fc) {
        assert.ok(typeof f.kind === 'string' && f.kind.length > 0, `${id} failureCondition ${f.id} 缺 kind`);
        assert.ok(f.appears_if !== undefined || f.conditions !== undefined || f.thresholds !== undefined || f.register_thresholds !== undefined, `${id} failureCondition ${f.id} 缺 appears_if/conditions/thresholds`);
        if (f.yearsToTrigger !== undefined) assert.ok(typeof f.yearsToTrigger === 'number', `${id} ${f.id} yearsToTrigger 非数字`);
        if (f.graceYears !== undefined) assert.ok(typeof f.graceYears === 'number', `${id} ${f.id} graceYears 非数字`);
      }
    }
  }
  if (typeof t.diagnostic === 'function') t.diagnostic(`W6 真实 failureConditions 席 ${seats.length}：${seats.map((x) => x.seatId.split('.').pop() + '[' + x.ids.join(',') + ']').join(' ') || '（无真实定义；engine w6 自动发现用例会跳过/仅夹具）'}`);
  if (seats.length === 0) return;
  assert.ok(seats.length >= 1);
});

test('loadSeatContents 批量只读 helper（W6 席可用）：成功席 okIds、未知席 failed 可读；结果含 bundle/entryPolicy/hanCount；不写规则', async () => {
  const scan = await scanSeatPackages();
  const w6Ok = W6_SEAT_IDS.find((id) => scan.reports[id] && scan.reports[id].ok);
  const target = w6Ok || 'seat.east-asia-core.qin-han';
  const res = await loadSeatContents([target, 'seat.no.such']);
  assert.equal(res.requested, 2);
  assert.ok(res.okIds.includes(target), `应成功加载 ${target}`);
  assert.ok(res.failed.some((f) => f.seatId === 'seat.no.such' && f.status === 'invalid' && f.reason === 'E-PACK-030'));
  assert.equal(res.ok, false);
  const r = res.results[target];
  assert.ok('bundle' in r && 'status' in r && 'errors' in r);
  if (w6Ok) {
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), 'W6 席应带 entryPolicy 报告');
    assert.ok(Number.isInteger(r.hanCount) && r.hanCount > 0, 'W6 席应带 hanCount 汉字数报告');
  }
  // 自定义 runtime（注入夹具）也可用 loadSeatContents
  const rt = createContentRuntime({ seatPackages: { 'seat.east-asia-core.qin-han': FIXTURE_PACK } });
  const res2 = await rt.loadSeatContents(['seat.east-asia-core.qin-han'], { entryYear: -221 });
  assert.equal(res2.ok, true);
  assert.deepEqual(res2.okIds, ['seat.east-asia-core.qin-han']);
  assert.equal(res2.results['seat.east-asia-core.qin-han'].status, 'ok');
});

test('W6 收尾门（显式 W6 口径 79 必做全有效时自动生效）：W6 24/24、入口W6 24/24、W5 20/20、W4 16/16；lint/coverage 报告 w6Present=24（CLI 的 99 必做门在 W7 测试）', async (t) => {
  const scan = await scanSeatPackages({ requiredIds: W6_REQUIRED_SEAT_IDS, optionalIds: W6_OPTIONAL_SEAT_IDS });
  const cohort = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS];
  const bad = cohort.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) {
    t.skip(`W6 口径尚未齐全：${bad.join(', ')}（W2 ${scan.w2RequiredPresent}/7，W3 ${scan.w3Present}/12，W4 ${scan.w4Present}/16，W5 ${scan.w5Present}/20，W6 ${scan.w6Present}/24）`);
    return;
  }
  assert.equal(scan.required, 79);
  assert.equal(scan.requiredPresent, 79);
  assert.equal(scan.requiredMissing.length, 0);
  assert.equal(scan.w2RequiredPresent, 7);
  assert.equal(scan.w3Present, 12);
  assert.equal(scan.w4Present, 16);
  assert.equal(scan.w5Present, 20);
  assert.equal(scan.w6Present, 24);
  assert.ok(scan.valid >= 80, `W6 收尾：W2 8 + W3 12 + W4 16 + W5 20 + W6 24 = 80 席应有效（实际 ${scan.valid}）`);
  assert.equal(scan.optionalPresent, 1);
  assert.equal(scan.optionalMissing.length, 0);
  assert.equal((scan.entryPolicyW6Seats || []).length, 24, `W6 入口可提 execution 模板应 24/24，实际 ${(scan.entryPolicyW6Seats || []).length}`);
  assert.equal((scan.entryPolicyW6Missing || []).length, 0);
  assert.equal((scan.entryPolicyW5Seats || []).length, 20, 'W5 入口可提 20/20 不回归');
  assert.equal((scan.entryPolicyW4Seats || []).length, 16, 'W4 入口可提 16/16 不回归');
  assert.ok(scan.w6Han && scan.w6Han.count === 24, `W6 篇幅报告应覆盖 24 席（实际 ${scan.w6Han && scan.w6Han.count}）`);
  for (const id of [...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS]) assert.equal((scan.reports[id].warnings || []).length, 0, `${id} 应 0 warning`);
  // CLI 报告：W6 24/24（不绑定 W7 的 99 必做门；W7 收尾门见 content-w7-seats.test.mjs）
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.sections.seatPacks.w6Required, 24);
  assert.equal(rep.sections.seatPacks.w6Present, 24);
  assert.ok(rep.sections.seatPacks.valid >= 80);
  assert.equal(rep.sections.seatPacks.entryPolicyW6Seats.length, 24);
  assert.equal(rep.sections.seatPacks.entryPolicyW5Seats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW4Seats.length, 16);
  assert.equal(rep.sections.seatPacks.w6Han.count, 24);
  // lint 文本含篇幅/W6 统计
  const rt2 = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--quiet', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  assert.match(rt2.stdout, /W6 篇幅（汉字数，目标 4–12k\/席，不硬阻断）：24\/24 席/);
  assert.match(rt2.stdout, /W6 入口可提且带 execution 的 policyTemplate/);
  assert.match(rt2.stdout, /seat packs（W2–W8 批次/);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.w6Present, 24);
  assert.ok(cov.seatPacks.valid >= 80);
  assert.equal(cov.seatPacks.entryPolicyW6Seats.length, 24);
  assert.equal(cov.seatPacks.entryPolicyW5Seats.length, 20);
  assert.equal(cov.seatPacks.w6Han.count, 24);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});
test('W6 夹具回归：entryPolicy 报告稳定 + hanCount 报告；W6/W5/W4/W3 历史常量与 W6 新导出存在', () => {
  const v = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true);
  assert.ok(v.entryPolicy && v.entryPolicy.templateCount === 1);
  assert.equal(v.entryPolicy.eligible.length, 0); // 夹具 clause 已在行
  assert.equal(v.entryPolicy.candidates.length, 1);
  assert.ok(Number.isInteger(v.hanCount) && v.hanCount > 0, `夹具 hanCount=${v.hanCount}`);
  const free = clone(FIXTURE_PACK); free.objects.policies = []; free.seat.in_force_policies = [];
  const vf = validateSeatPack(free, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vf.entryPolicy.eligible.length, 1);
  assert.equal(Array.isArray(W6_SEAT_IDS), true); assert.equal(W6_SEAT_IDS.length, 24);
  assert.equal(W6_REQUIRED_SEAT_IDS.length, 79);
  assert.deepEqual([...W6_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W5_SEAT_IDS.length, 20); assert.equal(W5_REQUIRED_SEAT_IDS.length, 55);
  assert.equal(W4_SEAT_IDS.length, 16); assert.equal(W4_REQUIRED_SEAT_IDS.length, 35);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 80);
});
