// W5 数据层测试：W5 新 20 席接入（56 席清单 / 55 必做）、W5 包对象最低要求 + 入口可提 execution 模板 20/20、
// events/nodes 透传（objects.events/nodes → bundle.events/nodes + eventDefs/nodeDefs）、advance、错误拒绝、loadSeatContents、W5 收尾门、W2–W4 不回归。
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
} from '../src/content/packs/index.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import * as canonical from '../src/content/canonical/index.js';
import * as core from '../src/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const W5_EXPECTED = [
  'seat.east-asia-core.liangzhu-longshan', 'seat.inner-asia.xiongnu-turks', 'seat.inner-asia.northern-wei', 'seat.inner-asia.tibet', 'seat.east-asia-core.yuan',
  'seat.south-asia.harappa', 'seat.south-asia.vedic-states-maurya', 'seat.south-asia.chola', 'seat.south-asia.british-india', 'seat.southeast-asia.angkor',
  'seat.sub-saharan-africa.kush-aksum', 'seat.sub-saharan-africa.ethiopia', 'seat.sub-saharan-africa.great-zimbabwe', 'seat.sub-saharan-africa.cape-colony', 'seat.polynesia-micronesia.hawaii',
  'seat.west-asia-north-africa.iranian-empire', 'seat.west-asia-north-africa.mamluk', 'seat.europe-mediterranean.iberia',
  'seat.southeast-asia.maritime-srivijaya-majapahit', 'seat.southeast-asia.dutch-east-indies',
];

test('W5 manifest：W5 新 20 席已登记；SEAT_PACK_FILES 56 席；W5 必做 55（W2 7 + W3 12 + W4 16 + W5 20）；可选 [asante]；历史常量不变', () => {
  assert.deepEqual([...W5_SEAT_IDS].sort(), [...W5_EXPECTED].sort());
  assert.equal(W5_SEAT_IDS.length, 20);
  assert.equal(W5_REQUIRED_SEAT_IDS.length, 55);
  for (const id of [...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS]) assert.ok(W5_REQUIRED_SEAT_IDS.includes(id), `W5_REQUIRED 缺 ${id}`);
  assert.deepEqual([...W5_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 历史常量保留
  assert.equal(W2_REQUIRED_SEAT_IDS.length, 7); assert.equal(W2_OPTIONAL_SEAT_IDS.length, 3);
  assert.equal(W3_SEAT_IDS.length, 12); assert.equal(W3_REQUIRED_SEAT_IDS.length, 19); assert.deepEqual([...W3_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W4_SEAT_IDS.length, 16); assert.equal(W4_REQUIRED_SEAT_IDS.length, 35); assert.deepEqual([...W4_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // 文件清册：W2 10 + W3 12 + W4 16 + W5 20 去重 = 56
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 56, `SEAT_PACK_FILES ${Object.keys(SEAT_PACK_FILES).length} < 56`);
  for (const id of [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS]) {
    assert.equal(SEAT_PACK_FILES[id], `${id}.js`, `SEAT_PACK_FILES 缺 ${id}`);
    const s = canonical.SEATS.find((x) => x.id === id);
    assert.ok(s, `席 ${id} 不在 canonical SEATS`);
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.length >= 1, `${id} 缺 canonical entryYears`);
  }
  // W5 新 20 与 W2/W3/W4 不重叠
  for (const id of W5_SEAT_IDS) {
    assert.ok(!W2_PILOT_SEAT_IDS.includes(id), `${id} 不应在 W2 清单`);
    assert.ok(!W3_SEAT_IDS.includes(id), `${id} 不应在 W3 清单`);
    assert.ok(!W4_SEAT_IDS.includes(id), `${id} 不应在 W4 清单`);
  }
});

test('scanSeatPackages（W5 口径，显式 requiredIds=W5_REQUIRED_SEAT_IDS）：required=55、w2RequiredPresent=7、w3Present=12、w4Required=16、w5Required=20；计数自洽；W5 必做无缺失', async () => {
  // W6 起缺省 required 为 W6_REQUIRED_SEAT_IDS（79）；此处显式用 W5 口径（55）做 W5 收尾断言。
  const scan = await scanSeatPackages({ requiredIds: W5_REQUIRED_SEAT_IDS, optionalIds: W5_OPTIONAL_SEAT_IDS });
  assert.equal(scan.required, 55);
  assert.equal(scan.w2Required, 7);
  assert.equal(scan.w3Required, 12);
  assert.equal(scan.w4Required, 16);
  assert.equal(scan.w5Required, 20);
  assert.equal(scan.requiredPresent + scan.requiredMissing.length, 55);
  assert.equal(scan.optionalPresent + scan.optionalMissing.length, scan.optional);
  assert.ok(scan.expected >= 56);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.equal(scan.w2RequiredPresent, 7, 'W2 必选 7 席应全部有效（不回归）');
  assert.equal(scan.w3Present, 12, 'W3 新 12 席应全部有效（不回归）');
  assert.equal(scan.w4Present, 16, 'W4 新 16 席应全部有效（不回归）');
  assert.equal(scan.w5Present, W5_SEAT_IDS.filter((id) => scan.reports[id] && scan.reports[id].ok).length);
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports, `reports 缺 ${id}`);
  // 必做缺失只落在 W5 新席（W2–W4 已全绿）；可选缺口只来自 W5_OPTIONAL
  for (const id of scan.requiredMissing) assert.ok(W5_SEAT_IDS.includes(id), `必做缺失不应是 ${id}`);
  for (const id of scan.optionalMissing) assert.ok(W5_OPTIONAL_SEAT_IDS.includes(id), `可选缺失不应是 ${id}`);
  assert.ok(Array.isArray(scan.entryPolicyW5Seats));
  assert.ok(Array.isArray(scan.entryPolicyW5Missing));
  for (const id of scan.entryPolicyW5Seats) assert.ok(W5_SEAT_IDS.includes(id), `entryPolicyW5Seats 应为 W5 席：${id}`);
  for (const id of scan.entryPolicyW5Missing) assert.ok(W5_SEAT_IDS.includes(id), `entryPolicyW5Missing 应为 W5 席：${id}`);
  // 无效/载入失败包必须有可读 errors
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'missing') continue;
    if (r.status === 'ok') { assert.equal(r.hasObjects, true, `${id} 有效包应带 objects`); continue; }
    assert.ok((r.errors || []).length > 0, `${id} ${r.status} 须有可读 errors`);
  }
});

test('W5 有效包对象最低要求 + 0E0W + 入口可提 execution 模板（每席 ≥1，目标 20/20）', async () => {
  const rt = defaultContentRuntime;
  let checked = 0; const withEntry = []; const noEntry = [];
  for (const id of W5_SEAT_IDS) {
    let r;
    try { r = await rt.loadSeatContent(id); } catch (e) { r = { ok: false, status: 'invalid', errors: [{ message: String(e && e.message || e) }] }; }
    if (r.status === 'missing') continue;
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    assert.equal((r.errors || []).length, 0, `${id} 应 0 error`);
    assert.equal((r.warnings || []).length, 0, `${id} 应 0 warning（W5 目标 0E0W）：${JSON.stringify((r.warnings || []).slice(0, 4))}`);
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
    // W3/W4 规则字段至少一项
    const relS = (b.relations || []).filter((x) => x && x.settlement && typeof x.settlement === 'object');
    const crit = (b.goalClusters || []).some((g) => (g.claims || []).some((cl) => Array.isArray(cl.criteria) && cl.criteria.some((cr) => typeof cr === 'object' && cr !== null)));
    const hasFlows = Array.isArray(b.flows) && b.flows.length >= 1;
    const hasCand = Array.isArray(b.currentCandidates) && b.currentCandidates.length >= 1;
    assert.ok(hasFlows || hasCand || crit || relS.length >= 1, `${id} 缺 W3/W4 规则字段（flows/currentCandidates/criteria/settlement）`);
    assert.equal(b.seat.id, id);
    assert.equal(b.dossier.id, r.seat.dossier_ref);
    // W5：入口可提且带 execution 的 policyTemplate（data 侧静态启发式报告）；W5 目标每席 ≥1（20/20）
    assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), `${id} 缺 entryPolicy 报告`);
    assert.ok(Array.isArray(r.entryPolicy.details) && r.entryPolicy.details.length === r.entryPolicy.templateCount, `${id} entryPolicy.details 与 templateCount 不符`);
    if (r.entryPolicy.eligible.length > 0) withEntry.push(id); else noEntry.push(id);
    // 无 eligible 的 W5 席必有 W46 warning（警告文字可读；不阻断 ok，但 W5 目标要求每席 ≥1）
    const w46 = (r.warnings || []).filter((w) => w.rule_id === 'E-PACK-W46');
    if (r.entryPolicy.eligible.length === 0) assert.ok(w46.length >= 1, `${id} 无 eligible 模板却无 E-PACK-W46 warning`);
  }
  if (checked === 0) return;
  assert.equal(checked, 20, `W5 应 20 席全部落盘有效（实际检查 ${checked}）`);
  assert.equal(withEntry.length, 20, `W5 入口可提 execution 模板的席应 20/20；缺：${noEntry.join(', ')}`);
});

test('W5 新包可初始化并推进一年（createGame → initializeFromContent → enableRules → advanceYear）', async () => {
  const rt = defaultContentRuntime;
  let advanced = 0;
  for (const id of W5_SEAT_IDS) {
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
  assert.equal(advanced, 20, `W5 应 20 席全部可 advance（实际 ${advanced}）`);
});

test('W5 events/nodes 透传：objects.events/nodes（含别名）→ bundle.events/nodes + eventDefs/nodeDefs；宽松校验（id 必填/唯一、禁键深扫、effects HOOK 白名单）；无 events/nodes 时 bundle 不变', async () => {
  const p = clone(FIXTURE_PACK);
  // engine 约定：effects 为 HOOK_IDS 钩子对象数组（[{hook, params}]）或单对象；H 为 emit_consequence 的 H 模板字段
  const hookChange = { hook: 'change_register', params: { region: 'OZ-06', register: 'grain', op: 'add', value: 5, unit: '石' } };
  const hookFlag = { hook: 'set_flag', params: { key: 'event.w5.fixture.raid.fired', value: true } };
  const H = { who_orders: ['o'], who_executes: ['e'], who_bears: ['b'], harms: ['h'], text_concise: '简述', text_explicit: '详述' };
  p.objects.events = [{
    id: 'event.w5.fixture.raid', name: '夹具事件', summary: '夹具事件摘要',
    trigger: { appears_if: ['registry_households'], once: true, cooldownYears: 3, windowYears: 1 },
    options: [{ id: 'opt.defend', label: '应对', effects: [hookChange], H }],
    defaultEvolution: { effects: [hookFlag], H },
    effects: [hookChange, hookFlag],
    evidence_refs: ['s1'],
  }];
  p.objects.nodes = [{
    id: 'node.w5.fixture.crisis', name: '夹具节点', summary: '夹具节点摘要',
    trigger: { appears_if: ['registry_households'], deadlineYears: 2, precursorYears: 1 },
    steps: [
      { id: 'step.1', prompt: '第一步', options: [{ id: 'o1', label: '甲', effects: [hookChange] }, { id: 'o2', label: '乙', effects: [] }], default: 'o1' },
      { id: 'step.2', prompt: '第二步', options: [{ id: 'o3', label: '丙', effects: [hookFlag], H }], default: 'o3' },
    ],
    defaultOutcome: { effects: [hookChange], H }, aftermath: { effects: [hookFlag] },
  }];
  const v = validateSeatPack(p, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true, JSON.stringify(v.errors.slice(0, 5)));
  assert.equal(v.counts.events, 1);
  assert.equal(v.counts.nodes, 1);
  const norm = normalizeSeatObjects(p);
  assert.ok(norm.items.some((it) => it.out === 'events' && it.id === 'event.w5.fixture.raid'));
  assert.ok(norm.items.some((it) => it.out === 'nodes' && it.id === 'node.w5.fixture.crisis'));
  const { bundle } = buildSeatBundle(p, {});
  assert.equal(bundle.events.length, 1);
  assert.equal(bundle.eventDefs.length, 1);
  assert.equal(bundle.eventDefs[0].id, 'event.w5.fixture.raid');
  assert.equal(bundle.nodes.length, 1);
  assert.equal(bundle.nodeDefs.length, 1);
  assert.equal(bundle.nodeDefs[0].id, 'node.w5.fixture.crisis');
  assert.equal(bundle.nodes[0].trigger.deadlineYears, 2);
  // 别名：eventDefs / event_defs → events；nodeDefs / importantNodes / eventNodes → nodes
  for (const [key, out, id] of [['eventDefs', 'events', 'event.w5.alias.defs'], ['event_defs', 'events', 'event.w5.alias.defs2'], ['eventNodes', 'nodes', 'node.w5.alias.1'], ['importantNodes', 'nodes', 'node.w5.alias.2'], ['nodeDefs', 'nodes', 'node.w5.alias.3'], ['node_defs', 'nodes', 'node.w5.alias.4']]) {
    const q = clone(FIXTURE_PACK);
    q.objects[key] = [{ id, name: '别名', trigger: { appears_if: ['registry_households'] }, options: [], defaultOutcome: { effects: [] } }];
    const vq = validateSeatPack(q, { seatId: 'seat.east-asia-core.qin-han' });
    assert.equal(vq.ok, true, `${key} 校验失败：${JSON.stringify(vq.errors.slice(0, 3))}`);
    const bq = buildSeatBundle(q, {}).bundle;
    assert.equal(bq[out].length, 1, `${key} → bundle.${out}`);
    assert.equal(bq[out][0].id, id);
    const normQ = normalizeSeatObjects(q);
    assert.ok(normQ.items.some((it) => it.out === out && it.id === id), `${key} 归一化失败`);
  }
  // 无 events/nodes：bundle 不新增 nodes/eventDefs/nodeDefs；events 仍为数组
  const { bundle: b0 } = buildSeatBundle(FIXTURE_PACK, {});
  assert.equal(b0.events.length, 0);
  assert.equal('nodes' in b0, false);
  assert.equal('eventDefs' in b0, false);
  assert.equal('nodeDefs' in b0, false);
  // events 条目缺 id → E-STRUCT-004；id 重复 → E-STRUCT-004
  const noId = clone(FIXTURE_PACK); noId.objects.events = [{ name: '无 id' }];
  const rNoId = validateSeatPack(noId, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rNoId.ok, false); assert.ok(rulesOf(rNoId).has('E-STRUCT-004'), [...rulesOf(rNoId)].join(','));
  const dup = clone(p); dup.objects.events.push({ id: 'event.w5.fixture.raid', name: '重复' });
  const rDup = validateSeatPack(dup, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rDup.ok, false); assert.ok(rulesOf(rDup).has('E-STRUCT-004'), [...rulesOf(rDup)].join(','));
  // nodes 条目缺 id → E-STRUCT-004
  const noNodeId = clone(FIXTURE_PACK); noNodeId.objects.nodes = [{ name: '无 id 节点' }];
  const rNoNode = validateSeatPack(noNodeId, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rNoNode.ok, false); assert.ok(rulesOf(rNoNode).has('E-STRUCT-004'), [...rulesOf(rNoNode)].join(','));
  // 禁用键深扫：event option 里的 support_score → E-QUANT-002；effects 为数值/非钩子对象 → E-QUANT-001；未知 hook → E-STRUCT-004
  const badQuant = clone(p); badQuant.objects.events[0].options[0].support_score = 5;
  const rQ = validateSeatPack(badQuant, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rQ.ok, false); assert.ok(rulesOf(rQ).has('E-QUANT-002'), [...rulesOf(rQ)].join(','));
  const badEff1 = clone(p); badEff1.objects.events[0].options[0].effects = [3];
  assert.ok(rulesOf(validateSeatPack(badEff1, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badEff2 = clone(p); badEff2.objects.events[0].options[0].effects = { tax_bonus: 5 };
  assert.ok(rulesOf(validateSeatPack(badEff2, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  const badEff3 = clone(p); badEff3.objects.events[0].options[0].effects = [{ adjust_register: 2 }];
  assert.ok(rulesOf(validateSeatPack(badEff3, { seatId: 'seat.east-asia-core.qin-han' })).has('E-QUANT-001'));
  // 对象 effects 的 params 内仍禁固定加成键（stability_bonus 等）→ E-QUANT-001（嵌套深扫，不放行）
  const badNested = clone(p); badNested.objects.events[0].options[0].effects = [{ hook: 'change_register', params: { region: 'OZ-06', register: 'grain', op: 'add', value: 5, unit: '石', stability_bonus: 2 } }];
  const rN = validateSeatPack(badNested, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rN.ok, false); assert.ok(rulesOf(rN).has('E-QUANT-001'), [...rulesOf(rN)].join(','));
  // 未知 hook → E-STRUCT-004；params 非对象 → E-STRUCT-004
  const badHook = clone(p); badHook.objects.events[0].options[0].effects = [{ hook: 'free_money', params: {} }];
  const rH = validateSeatPack(badHook, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rH.ok, false); assert.ok(rulesOf(rH).has('E-STRUCT-004'), [...rulesOf(rH)].join(','));
  const badParams = clone(p); badParams.objects.events[0].options[0].effects = [{ hook: 'set_flag', params: 5 }];
  const rP = validateSeatPack(badParams, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rP.ok, false); assert.ok(rulesOf(rP).has('E-STRUCT-004'), [...rulesOf(rP)].join(','));
  // 单对象 effects（引擎允许单个钩子对象）与真实 HOOK_ID 字符串数组放行
  const single = clone(p); single.objects.events[0].options[0].effects = { hook: 'set_flag', params: { key: 'k', value: true } };
  assert.equal(validateSeatPack(single, { seatId: 'seat.east-asia-core.qin-han' }).ok, true, JSON.stringify(validateSeatPack(single, { seatId: 'seat.east-asia-core.qin-han' }).errors.slice(0, 3)));
  const strHook = clone(p); strHook.objects.events[0].options[0].effects = ['set_flag'];
  assert.equal(validateSeatPack(strHook, { seatId: 'seat.east-asia-core.qin-han' }).ok, true);
  // 事件 consequence_refs 仍做引用闭合（若写）：悬空 outcome → E-PACK-043
  const badRef = clone(p); badRef.objects.events[0].consequence_refs = ['outcome.w5.does-not-exist'];
  const rRef = validateSeatPack(badRef, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(rRef.ok, false); assert.ok(rulesOf(rRef).has('E-PACK-043'), [...rulesOf(rRef)].join(','));
  // 与 engine 对齐：真实 event/node（对象 effects）经 runtime 加载 → bundle 透传 → core.initializeFromContent → state.eventDefs/nodeDefs 非空
  const rt = createContentRuntime({ seatPackages: { 'seat.east-asia-core.qin-han': p } });
  const loaded = await rt.loadSeatContent('seat.east-asia-core.qin-han', -221);
  assert.equal(loaded.ok, true, JSON.stringify((loaded.errors || []).slice(0, 3)));
  assert.equal(loaded.bundle.eventDefs.length, 1);
  assert.equal(loaded.bundle.nodeDefs.length, 1);
  assert.equal(loaded.bundle.eventDefs[0].options[0].effects[0].hook, 'change_register');
  const st = core.createGame({ seatId: 'seat.east-asia-core.qin-han', entryYear: -221, canonical });
  const init = core.initializeFromContent(st, loaded);
  assert.equal(init.ok, true, init.reason || '');
  assert.ok(st.eventDefs && st.eventDefs['event.w5.fixture.raid'], 'engine 应把 bundle.eventDefs 读入 state.eventDefs');
  assert.ok(st.nodeDefs && st.nodeDefs['node.w5.fixture.crisis'], 'engine 应把 bundle.nodeDefs 读入 state.nodeDefs');
  assert.equal((init.counts && init.counts.eventDefs) || 0, 1);
  assert.equal((init.counts && init.counts.nodeDefs) || 0, 1);
});

test('W5 包错误拒绝/缺包：bundle 还原可校验、悬空引用/量化禁字段 → invalid；W6+ 未写席 → missing（不造假）', async () => {
  const scan = await scanSeatPackages();
  const w5Valid = Object.entries(scan.reports || {}).find(([id, r]) => W5_SEAT_IDS.includes(id) && r.ok);
  if (w5Valid) {
    const [id] = w5Valid;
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
      ...(r.bundle.conditions ? { conditions: clone(r.bundle.conditions) } : {}),
      ...(r.bundle.ruleConfig ? { ruleConfig: clone(r.bundle.ruleConfig) } : {}),
    };
    const v0 = validateSeatPack(packLike, { seatId: id });
    assert.equal(v0.ok, true, `由 bundle 还原的 W5 包应能通过校验：${JSON.stringify(v0.errors.slice(0, 3))}`);
    const bad1 = clone(packLike); bad1.objects.programs[0].source_current_refs = ['current.w5.does-not-exist'];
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
  // 可选缺口只来自 W5_OPTIONAL
  for (const id of scan.optionalMissing) assert.ok(W5_OPTIONAL_SEAT_IDS.includes(id));
  assert.deepEqual([...W5_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
});

test('loadSeatContents 批量只读 helper（W5 席可用）：成功席 okIds、未知席 failed 可读；不写规则', async () => {
  const scan = await scanSeatPackages();
  const w5Ok = W5_SEAT_IDS.find((id) => scan.reports[id] && scan.reports[id].ok);
  const target = w5Ok || 'seat.east-asia-core.qin-han';
  const res = await loadSeatContents([target, 'seat.no.such']);
  assert.equal(res.requested, 2);
  assert.ok(res.okIds.includes(target), `应成功加载 ${target}`);
  assert.ok(res.failed.some((f) => f.seatId === 'seat.no.such' && f.status === 'invalid' && f.reason === 'E-PACK-030'));
  assert.equal(res.ok, false);
  const r = res.results[target];
  assert.ok('bundle' in r && 'status' in r && 'errors' in r);
  if (w5Ok) assert.ok(r.entryPolicy && Array.isArray(r.entryPolicy.eligible), 'W5 席应带 entryPolicy 报告');
  // 自定义 runtime（注入夹具）也可用 loadSeatContents
  const rt = createContentRuntime({ seatPackages: { 'seat.east-asia-core.qin-han': FIXTURE_PACK } });
  const res2 = await rt.loadSeatContents(['seat.east-asia-core.qin-han'], { entryYear: -221 });
  assert.equal(res2.ok, true);
  assert.deepEqual(res2.okIds, ['seat.east-asia-core.qin-han']);
  assert.equal(res2.results['seat.east-asia-core.qin-han'].status, 'ok');
});

test('W5 收尾门（显式 W5 口径 55 必做全有效时自动生效）：W5 20/20、入口W5 20/20、W4 16/16；lint/coverage 报告 w5Present=20（CLI 的 79 必做门在 W6 测试）', async (t) => {
  const scan = await scanSeatPackages({ requiredIds: W5_REQUIRED_SEAT_IDS, optionalIds: W5_OPTIONAL_SEAT_IDS });
  const cohort = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS];
  const bad = cohort.filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) {
    t.skip(`W5 口径尚未齐全：${bad.join(', ')}（W2 ${scan.w2RequiredPresent}/7，W3 ${scan.w3Present}/12，W4 ${scan.w4Present}/16，W5 ${scan.w5Present}/20）`);
    return;
  }
  assert.equal(scan.required, 55);
  assert.equal(scan.requiredPresent, 55);
  assert.equal(scan.requiredMissing.length, 0);
  assert.equal(scan.w2RequiredPresent, 7);
  assert.equal(scan.w3Present, 12);
  assert.equal(scan.w4Present, 16);
  assert.equal(scan.w5Present, 20);
  assert.ok(scan.valid >= 56, `W5 收尾：W2 8 + W3 12 + W4 16 + W5 20 = 56 席应有效（实际 ${scan.valid}）`);
  assert.equal(scan.optionalPresent, 1);
  assert.equal(scan.optionalMissing.length, 0);
  assert.equal((scan.entryPolicyW5Seats || []).length, 20, `W5 入口可提 execution 模板应 20/20，实际 ${(scan.entryPolicyW5Seats || []).length}`);
  assert.equal((scan.entryPolicyW5Missing || []).length, 0);
  assert.equal((scan.entryPolicyW4Seats || []).length, 16, 'W4 入口可提 16/16 不回归');
  // 全部有效包 0 warning（W5 目标 0E0W；含 W46=0）
  for (const id of [...W4_SEAT_IDS, ...W5_SEAT_IDS]) assert.equal((scan.reports[id].warnings || []).length, 0, `${id} 应 0 warning`);
  // CLI 报告：W5 20/20（不绑定 W6 的 79 必做门；W6 收尾门见 content-w6-seats.test.mjs）
  const r = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const rep = JSON.parse(r.stdout);
  assert.equal(rep.sections.seatPacks.w5Required, 20);
  assert.equal(rep.sections.seatPacks.w5Present, 20);
  assert.ok(rep.sections.seatPacks.valid >= 56);
  assert.equal(rep.sections.seatPacks.entryPolicyW5Seats.length, 20);
  assert.equal(rep.sections.seatPacks.entryPolicyW4Seats.length, 16);
  const rc = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'coverage.mjs'), '--json', '--strict-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 300000 });
  const cov = JSON.parse(rc.stdout);
  assert.equal(cov.seatPacks.w5Present, 20);
  assert.ok(cov.seatPacks.valid >= 56);
  assert.equal(cov.seatPacks.entryPolicyW5Seats.length, 20);
  assert.equal(cov.areas.valid, 13);
  assert.equal(rc.status, 0, rc.stderr + rc.stdout.slice(-400));
});

test('W5 夹具回归：entryPolicy 报告稳定；W5/W4/W3 历史常量与 W5 新导出存在', () => {
  const v = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true);
  assert.ok(v.entryPolicy && v.entryPolicy.templateCount === 1);
  assert.equal(v.entryPolicy.eligible.length, 0); // 夹具 clause 已在行
  assert.equal(v.entryPolicy.candidates.length, 1);
  const free = clone(FIXTURE_PACK); free.objects.policies = []; free.seat.in_force_policies = [];
  const vf = validateSeatPack(free, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(vf.entryPolicy.eligible.length, 1);
  assert.equal(Array.isArray(W5_SEAT_IDS), true); assert.equal(W5_SEAT_IDS.length, 20);
  assert.equal(W5_REQUIRED_SEAT_IDS.length, 55);
  assert.deepEqual([...W5_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  assert.equal(W4_SEAT_IDS.length, 16); assert.equal(W4_REQUIRED_SEAT_IDS.length, 35);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 56);
});
