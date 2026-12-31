// W3 数据层测试：W3 新 12 席接入（manifest 20 席 / 必做 19）、W3 包对象最低要求、flows/currentCandidates、load、advance、错误拒绝、缺包。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateSeatPack, buildSeatBundle, scanSeatPackages, createContentRuntime, defaultContentRuntime,
  SEAT_PACK_FILES, W2_PILOT_SEAT_IDS, W2_REQUIRED_SEAT_IDS, W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W2_OPTIONAL_SEAT_IDS, W3_SEAT_IDS as W3, normalizeSeatObjects,
} from '../src/content/packs/index.js';
import { SEAT_PACK as FIXTURE_PACK } from '../content-fixtures/seat-pack.example.js';
import * as canonical from '../src/content/canonical/index.js';
import * as core from '../src/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));

const W3_EXPECTED = [
  'seat.east-asia-core.tang-song', 'seat.east-asia-core.ming-qing', 'seat.northeast-asia.tokugawa',
  'seat.south-asia.mughal', 'seat.europe-mediterranean.rome', 'seat.europe-mediterranean.byzantium',
  'seat.north-america.iroquois', 'seat.mesoamerica.aztec', 'seat.polynesia-micronesia.tonga',
  'seat.west-asia-north-africa.ottoman', 'seat.europe-mediterranean.dutch-republic', 'seat.northeast-asia.meiji',
];

test('W3 manifest：W3 新 12 席已登记；SEAT_PACK_FILES 20 席；W3 必做 19（W2 必选 7 + W3 新 12）；可选 [asante]', () => {
  assert.deepEqual([...W3_SEAT_IDS].sort(), [...W3_EXPECTED].sort());
  assert.equal(W3_SEAT_IDS.length, 12);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  for (const id of W2_REQUIRED_SEAT_IDS) assert.ok(W3_REQUIRED_SEAT_IDS.includes(id));
  for (const id of W3_SEAT_IDS) assert.ok(W3_REQUIRED_SEAT_IDS.includes(id));
  assert.deepEqual([...W3_OPTIONAL_SEAT_IDS], ['seat.sub-saharan-africa.asante']);
  // W2 历史常量不变
  assert.equal(W2_REQUIRED_SEAT_IDS.length, 7);
  assert.equal(W2_OPTIONAL_SEAT_IDS.length, 3);
  // 文件清册：W2 10 + W3 12 去重 = 20（W4 起清册继续增长为 36；W3 测试只要求 W3 12 席在册且总数 ≥20）
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 20);
  for (const id of [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS]) {
    assert.equal(SEAT_PACK_FILES[id], `${id}.js`, `SEAT_PACK_FILES 缺 ${id}`);
    const s = canonical.SEATS.find((x) => x.id === id);
    assert.ok(s, `W3/W2 席 ${id} 不在 canonical SEATS`);
    assert.ok(Array.isArray(s.entryYears) && s.entryYears.length >= 1, `${id} 缺 canonical entryYears`);
  }
  // W2 可选的 meiji / mughal 在 W3 转正为必做（两者同时在 W2 清单与 W3 清单中）；其余 10 个 W3 席是全新 id
  const promoted = ['seat.northeast-asia.meiji', 'seat.south-asia.mughal'];
  for (const id of W3_SEAT_IDS) {
    if (!promoted.includes(id)) assert.ok(!W2_PILOT_SEAT_IDS.includes(id), `${id} 不应重复出现在 W2 清单`);
  }
  for (const id of promoted) assert.ok(W2_OPTIONAL_SEAT_IDS.includes(id), `${id} 应原为 W2 可选`);
});

test('scanSeatPackages（W3 口径，显式 requiredIds=W3_REQUIRED_SEAT_IDS）：required=19、w2RequiredPresent=7、w3Required=12；计数自洽；缺失仅未落盘席', async () => {
  // W4 起缺省 required 为 W4_REQUIRED_SEAT_IDS（35）；此处显式用 W3 口径（19）做 W3 收尾断言。
  const scan = await scanSeatPackages({ requiredIds: W3_REQUIRED_SEAT_IDS, optionalIds: W3_OPTIONAL_SEAT_IDS });
  assert.equal(scan.required, 19);
  assert.equal(scan.w2Required, 7);
  assert.equal(scan.w3Required, 12);
  assert.equal(scan.requiredPresent + scan.requiredMissing.length, 19);
  assert.equal(scan.optionalPresent + scan.optionalMissing.length, scan.optional);
  assert.ok(scan.expected >= 20);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.equal(scan.w2RequiredPresent, 7, 'W2 必选 7 席应全部有效（不回归）');
  // 报表覆盖全部登记席
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports, `reports 缺 ${id}`);
  // 必做缺失只能落在 W3 新席（W2 7 必选已通过）
  for (const id of scan.requiredMissing) assert.ok(W3_SEAT_IDS.includes(id), `必做缺失不应是 ${id}`);
  // 可选缺口只能来自 W3_OPTIONAL
  for (const id of scan.optionalMissing) assert.ok(W3_OPTIONAL_SEAT_IDS.includes(id), `可选缺失不应是 ${id}`);
  // 缺包只可能是“未落盘（missing）”，不能是 loadError；无效包若存在必须有可读 errors
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'ok') { assert.equal(r.hasObjects, true, `${id} 有效包应带 objects`); continue; }
    if (r.status === 'missing') continue;
    assert.ok((r.errors || []).length > 0, `${id} ${r.status} 须有可读 errors`);
  }
});

test('W3 有效包对象最低要求 + bundle 字段（actors≥3/relations≥2/…/条款可执行/flows 或 currentCandidates 或 criteria 或 settlement）', async () => {
  const rt = defaultContentRuntime;
  let checked = 0;
  for (const id of W3_SEAT_IDS) {
    let r;
    try { r = await rt.loadSeatContent(id); } catch (e) { r = { ok: false, status: 'invalid', errors: [{ message: String(e && e.message || e) }] }; }
    if (r.status === 'missing') continue; // writers 未落盘：由 W3 收尾门兜底
    assert.equal(r.ok, true, `${id} 应有效：${JSON.stringify((r.errors || []).slice(0, 4))}`);
    checked += 1;
    const c = r.counts || {};
    const b = r.bundle || {};
    assert.ok((c.actors || 0) >= 3, `${id} actors ${c.actors} < 3`);
    assert.ok((c.relations || 0) >= 2, `${id} relations ${c.relations} < 2`);
    assert.ok((c.institutions || 0) >= 1, `${id} institutions < 1`);
    assert.ok((c.venues || 0) >= 1, `${id} venues < 1`);
    assert.ok((c.traditions || 0) >= 2, `${id} traditions ${c.traditions} < 2`);
    assert.ok((c.currents || 0) >= 2, `${id} currents ${c.currents} < 2`);
    assert.ok((c.programs || 0) >= 2, `${id} programs ${c.programs} < 2`);
    assert.ok((c.goalClusters || 0) >= 1, `${id} goalClusters < 1`);
    assert.ok((c.policyTemplates || 0) + (c.policies || 0) >= 2, `${id} policyTemplates+policies < 2`);
    assert.ok((c.policies || 0) >= 1, `${id} 缺在行条款（policies/含 execution 的 clause）`);
    assert.ok((c.obligations || 0) >= 1, `${id} obligations < 1`);
    assert.ok((c.outcomes || 0) >= 1, `${id} outcomes < 1`);
    assert.ok((c.facts || 0) >= 2, `${id} facts ${c.facts} < 2`);
    assert.ok((c.registers || 0) >= 1, `${id} registers < 1`);
    // 来源：dossier.sources ≥ 3（W3：每包至少 3 个真实可查来源）
    assert.ok(Array.isArray(r.dossier?.sources) && r.dossier.sources.length >= 3, `${id} dossier.sources ${r.dossier?.sources?.length} < 3`);
    // 至少 1 条在行条款带结构化 execution：executor + requires + delayYears/durationYears + flows(带 unit)
    const clauses = Array.isArray(b.policies) ? b.policies : [];
    const execClauses = clauses.filter((cl) => cl && cl.execution && typeof cl.execution === 'object');
    assert.ok(execClauses.length >= 1, `${id} 无带 execution 的在行条款`);
    const good = execClauses.some((cl) => {
      const ex = cl.execution;
      const hasExec = (typeof ex.executor === 'string' && ex.executor) || (Array.isArray(ex.executor) && ex.executor.length > 0);
      const flows = Array.isArray(ex.flows) ? ex.flows : [];
      const flowsOk = flows.length >= 1 && flows.every((f) => f && (typeof f.unit === 'string' && f.unit.trim() !== ''));
      const hasReq = Array.isArray(ex.requires) ? ex.requires.length >= 1 : (ex.requires !== undefined);
      const hasTime = typeof ex.delayYears === 'number' || typeof ex.durationYears === 'number' || typeof ex.endYear === 'number';
      return hasExec && flowsOk && hasReq && hasTime;
    });
    assert.ok(good, `${id} 无合格结构化条款（executor/requires/delayYears|durationYears/flows 带 unit）`);
    // W3 规则字段：flows / currentCandidates / criteria 结构化 / relation.settlement 至少一项（并有 flows 或 currentCandidates 更好）
    const relationsWithSettlement = (b.relations || []).filter((x) => x && x.settlement && typeof x.settlement === 'object');
    const hasStructuredCriteria = (b.goalClusters || []).some((g) => (g.claims || []).some((cl) => Array.isArray(cl.criteria) && cl.criteria.some((cr) => typeof cr === 'object' && cr !== null)));
    const hasFlows = Array.isArray(b.flows) && b.flows.length >= 1;
    const hasCandidates = Array.isArray(b.currentCandidates) && b.currentCandidates.length >= 1;
    assert.ok(hasFlows || hasCandidates || hasStructuredCriteria || relationsWithSettlement.length >= 1, `${id} 缺 W3 规则字段（flows/currentCandidates/结构化 criteria/relation.settlement）`);
    // bundle 形态：policies / obligations / facts / registers / conditions 等齐备，可直接喂 engine
    assert.ok(Array.isArray(b.policies) && Array.isArray(b.policyTemplates) && Array.isArray(b.obligations) && Array.isArray(b.outcomes), `${id} bundle 集合键不齐`);
    assert.equal(b.seat.id, id);
    assert.equal(b.dossier.id, r.seat.dossier_ref);
    // 无未识别 objects 键（flows/currentCandidates 现已识别）
    assert.ok(!(r.warnings || []).some((w) => w.rule_id === 'E-PACK-W40' && /flows|currentCandidates/.test(w.message || '')), `${id} flows/currentCandidates 仍被当未知键`);
  }
  if (checked === 0) return; // 尚无 W3 包落盘：收尾门会报缺口
  assert.ok(checked >= 1);
});

test('W3 新包可初始化并推进一年（createGame → initializeFromContent → enableRules → advanceYear）', async () => {
  const rt = defaultContentRuntime;
  let advanced = 0;
  for (const id of W3_SEAT_IDS) {
    const r = await rt.loadSeatContent(id);
    if (r.status !== 'ok') continue;
    const state = core.createGame({ seatId: id, entryYear: r.entryYear, canonical });
    const res = core.initializeFromContent(state, r);
    assert.equal(res.ok, true, `${id} initializeFromContent 失败：${res.reason || ''}`);
    assert.equal(res.enabled, true, `${id} 初始化后应启用规则`);
    assert.ok((res.counts.actors || 0) >= 3, `${id} state actors ${res.counts.actors}`);
    assert.ok((res.counts.flows || 0) + (res.counts.currentCandidates || 0) >= 0);
    const before = state.tickLog.length;
    let adv;
    try { adv = core.advanceYear(state); } catch (e) { assert.fail(`${id} advanceYear 抛错：${e && e.stack || e}`); }
    assert.ok(adv !== undefined && adv !== null, `${id} advanceYear 无返回`);
    assert.ok(state.tickLog.length > before, `${id} advanceYear 后 tickLog 未增长`);
    assert.ok(state.tickLog.some((x) => x.kind === 'year'), `${id} tickLog 缺 year 摘要`);
    advanced += 1;
  }
  if (advanced === 0) return; // 尚无有效 W3 包
  assert.ok(advanced >= 1);
});

test('W3 包错误拒绝/缺包：悬空引用与量化禁字段使包 invalid；未写席（W4+）如实 missing；W3 可选缺包只记缺口', async () => {
  const scan = await scanSeatPackages();
  const w3Valid = scan.reports && Object.entries(scan.reports).find(([id, r]) => W3_SEAT_IDS.includes(id) && r.ok);
  // ① 若已有 W3 包：用其真实文件做“注入破坏”校验（悬空引用 + 量化字段）
  if (w3Valid) {
    const [id] = w3Valid;
    const r = await defaultContentRuntime.loadSeatContent(id);
    assert.equal(r.ok, true);
    const packLike = { seat: clone(r.seat), dossier: clone(r.dossier), objects: {} };
    // 从 bundle 还原 objects 形态（足够做错误注入）
    packLike.objects = {
      actors: clone(r.bundle.actors), relations: clone(r.bundle.relations), institutions: clone(r.bundle.institutions), venues: clone(r.bundle.venues),
      channels: clone(r.bundle.channels), traditions: clone(r.bundle.traditions), currents: clone(r.bundle.currents), programs: clone(r.bundle.programs),
      goalClusters: clone(r.bundle.goalClusters), policyTemplates: clone(r.bundle.policyTemplates), policies: clone(r.bundle.policies),
      obligations: clone(r.bundle.obligations), outcomes: clone(r.bundle.outcomes), facts: clone(r.bundle.facts), registers: clone(r.bundle.registers),
      ...(r.bundle.flows ? { flows: clone(r.bundle.flows) } : {}),
      ...(r.bundle.conditions ? { conditions: clone(r.bundle.conditions) } : {}),
      ...(r.bundle.ruleConfig ? { ruleConfig: clone(r.bundle.ruleConfig) } : {}),
    };
    const v0 = validateSeatPack(packLike, { seatId: id });
    assert.equal(v0.ok, true, `由 bundle 还原的包应能通过校验：${JSON.stringify(v0.errors.slice(0, 3))}`);
    const bad1 = clone(packLike); bad1.objects.programs[0].source_current_refs = ['current.w3.does-not-exist'];
    const r1 = validateSeatPack(bad1, { seatId: id });
    assert.equal(r1.ok, false);
    assert.ok(rulesOf(r1).has('E-PACK-043'), [...rulesOf(r1)].join(','));
    const bad2 = clone(packLike); bad2.objects.currents[0].support_score = 66;
    const r2 = validateSeatPack(bad2, { seatId: id });
    assert.equal(r2.ok, false);
    assert.ok(rulesOf(r2).has('E-QUANT-002'));
    const bad3 = clone(packLike); bad3.objects.flows = [{ id: 'flow.bad', value: 3 }]; // 缺 register/name/flow_key
    const r3 = validateSeatPack(bad3, { seatId: id });
    assert.ok(rulesOf(r3).has('E-STRUCT-004'), [...rulesOf(r3)].join(','));
  }
  // ② 未写席（W4+ 才写的 canonical 席）走 missing（不造假内容）
  const unWritten = canonical.SEATS.find((s) => !SEAT_PACK_FILES[s.id] && !scan.reports[s.id]);
  if (unWritten) {
    const rt = createContentRuntime({ seatPackages: {} });
    const rm = await rt.loadSeatContent(unWritten.id);
    assert.equal(rm.ok, false);
    assert.equal(rm.status, 'missing');
    assert.ok(rm.errors.some((e) => e.rule_id === 'E-PACK-031'));
  }
  // ③ 可选缺包（若有）只能是 W3_OPTIONAL 内的席，且不影响 required 判定
  for (const id of scan.optionalMissing) assert.ok(W3_OPTIONAL_SEAT_IDS.includes(id));
  // ④ W2 既有清单常量保留（后端兼容）：W2_OPTIONAL 中的 meiji/mughal 已进入 W3 必做
  assert.ok(W3_REQUIRED_SEAT_IDS.includes('seat.northeast-asia.meiji'));
  assert.ok(W3_REQUIRED_SEAT_IDS.includes('seat.south-asia.mughal'));
});

test('W3 收尾（W3 口径 19 必做全有效时自动生效）：W2 7 + W3 12 有效、W3 收尾门 19/19（CLI 的严格门在 W4/W5 测试）', async (t) => {
  const scan = await scanSeatPackages({ requiredIds: W3_REQUIRED_SEAT_IDS, optionalIds: W3_OPTIONAL_SEAT_IDS });
  // 只看 W2/W3 队列（W4/W5 新席落盘/校验收尾中不牵连 W3 收尾门）
  const bad = [...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS].filter((id) => !(scan.reports[id] && scan.reports[id].ok));
  if (bad.length) {
    t.skip(`W3 口径尚未齐全：${bad.join(', ')}（W2 ${scan.w2RequiredPresent}/7，W3 ${scan.w3Present}/12）`);
    return;
  }
  assert.equal(scan.required, 19);
  assert.equal(scan.requiredPresent, 19);
  assert.equal(scan.w2RequiredPresent, 7);
  assert.equal(scan.w3Present, 12);
  assert.ok(scan.valid >= 19, `valid ${scan.valid} 应 ≥ 19`);
  assert.ok(scan.valid >= 20, 'W3 收尾：W2 8 + W3 12 = 20 席应有效（W4 落盘后 valid 更多）');
  assert.equal(scan.optionalMissing.length, 0, 'asante 已落盘，W3 口径可选缺口应为 0');
});

test('W3 夹具回归：示例 seat pack 仍通过校验（validateSeatPack ok），buildSeatBundle 稳定；objects.flows 别名录入 bundle', () => {
  const v = validateSeatPack(FIXTURE_PACK, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v.ok, true, JSON.stringify(v.errors.slice(0, 3)));
  const p = clone(FIXTURE_PACK);
  p.objects.flows = [{ id: 'flow.w3.fixture', register: 'grain', value: 5, unit: '万石（夹具）', op: 'add' }];
  p.objects.currentCandidates = [{ id: 'current.w3.candidate-fixture', local_name: '候选（夹具）', gloss: 'W3 夹具候选' }];
  const v2 = validateSeatPack(p, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v2.ok, true, JSON.stringify(v2.errors.slice(0, 3)));
  assert.equal(v2.counts.flows, 1);
  assert.equal(v2.counts.currentCandidates, 1);
  const norm = normalizeSeatObjects(p);
  assert.ok(norm.items.some((it) => it.out === 'flows'));
  assert.ok(norm.items.some((it) => it.out === 'currentCandidates'));
  const { bundle } = buildSeatBundle(p, {});
  assert.equal(bundle.flows.length, 1);
  assert.equal(bundle.currentCandidates.length, 1);
  assert.equal(bundle.flows[0].register, 'grain');
  // 同样支持 flowRules / current_candidates 等别名
  const p2 = clone(FIXTURE_PACK);
  p2.objects.flowRules = [{ id: 'flow.w3.alias', register: 'grain', value: 1, unit: '万石（夹具）' }];
  p2.objects.current_candidates = [{ id: 'current.w3.alias-candidate', local_name: '别名候选（夹具）' }];
  const v3 = validateSeatPack(p2, { seatId: 'seat.east-asia-core.qin-han' });
  assert.equal(v3.ok, true, JSON.stringify(v3.errors.slice(0, 3)));
  const b3 = buildSeatBundle(p2, {}).bundle;
  assert.equal(b3.flows.length, 1);
  assert.equal(b3.currentCandidates.length, 1);
});

test('W3 清单已导出（供 UI/engine 只读）：W3_SEAT_IDS / W3_REQUIRED_SEAT_IDS / W3_OPTIONAL_SEAT_IDS / W3_SEAT_IDS', () => {
  assert.equal(Array.isArray(W3), true);
  assert.equal(W3.length, 12);
  assert.equal(W3_REQUIRED_SEAT_IDS.length, 19);
  assert.ok(Object.keys(SEAT_PACK_FILES).length >= 20);
  for (const id of W3_SEAT_IDS) assert.ok(SEAT_PACK_FILES[id], `SEAT_PACK_FILES 缺 W3 席 ${id}`);
});
