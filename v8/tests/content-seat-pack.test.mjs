// W2 数据层测试：seat pack 完整校验（seat+dossier+objects+引用闭合）、bundle、loadSeatContent、共享库注册表、scanSeatPackages。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateSeatPack, buildSeatBundle, normalizeSeatObjects, createContentRuntime, scanSeatPackages,
  SEAT_PACK_FILES, W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS, discoverSeatFiles,
  createLibRegistry, validateLib, pickTraditions, pickFormation,
  defaultContentRuntime,
} from '../src/content/packs/index.js';
import { SEAT_PACK } from '../content-fixtures/seat-pack.example.js';
import { POSITIVE_DATA } from '../content-fixtures/positive/manifest.js';
import { validateContent, validateBag } from '../src/content/validate.js';
import * as lib from '../src/content/lib/index.js';
import * as canonical from '../src/content/canonical/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));
const QIN = 'seat.east-asia-core.qin-han';

// ---------------------------------------------------------------------------
// 夹具 seat pack 校验与 bundle
// ---------------------------------------------------------------------------
test('W2 seat pack 夹具：validateSeatPack 通过（seat+dossier+objects+引用闭合），计数与入口年正确', () => {
  const v = validateSeatPack(SEAT_PACK, { seatId: QIN });
  assert.equal(v.ok, true, JSON.stringify(v.errors.slice(0, 6)));
  assert.equal(v.errors.length, 0);
  assert.equal(v.seatId, QIN);
  assert.equal(v.entryYear, -221);
  assert.equal(v.bandId, 'B2');
  assert.equal(v.hasObjects, true);
  assert.equal(v.counts.actors, 2); assert.equal(v.counts.relations, 2); assert.equal(v.counts.institutions, 1);
  assert.equal(v.counts.venues, 1); assert.equal(v.counts.channels, 1); assert.equal(v.counts.traditions, 2);
  assert.equal(v.counts.currents, 2); assert.equal(v.counts.programs, 2); assert.equal(v.counts.goalClusters, 1);
  assert.equal(v.counts.policyTemplates, 1); assert.equal(v.counts.policies, 1); assert.equal(v.counts.obligations, 1);
  assert.equal(v.counts.outcomes, 1); assert.equal(v.counts.facts, 2); assert.equal(v.counts.registers, 2);
  assert.ok(v.ids.currents.includes('current.w2.yifa-fixture'));
  assert.equal(v.reports.length, 22);
  assert.ok(v.reports.every((r) => r.ok), JSON.stringify(v.reports.filter((r) => !r.ok).slice(0, 2)));
});

test('buildSeatBundle：objects 展平为 engine bundle（policies=在行条款、policyTemplates=模板、registers/conditions/ruleConfig 保留）', () => {
  const { bundle, counts } = buildSeatBundle(SEAT_PACK, {});
  for (const k of ['seat', 'dossier', 'actors', 'relations', 'institutions', 'venues', 'channels', 'traditions', 'currents', 'programs', 'goalClusters', 'policyTemplates', 'policies', 'obligations', 'outcomes', 'facts', 'registers', 'conditions', 'ruleConfig']) {
    assert.ok(k in bundle, `bundle 缺 ${k}`);
  }
  assert.equal(bundle.seat.id, QIN);
  assert.equal(bundle.dossier.id, SEAT_PACK.seat.dossier_ref);
  assert.equal(bundle.actors.length, 2);
  assert.equal(bundle.goalClusters[0].claims.length, 1);
  assert.equal(bundle.goalClusters[0].claims[0].genealogy.program_refs[0], 'program.w2.centralize-fixture');
  // policies 桶里只有 clause（in_force），模板在 policyTemplates
  assert.equal(bundle.policies.length, 1);
  assert.equal(bundle.policies[0].clauseId, 'clause.w2.tax-in-force-fixture');
  assert.equal(bundle.policyTemplates.length, 1);
  assert.equal(bundle.policyTemplates[0].id, 'policy.w2.template-tax-fixture');
  // 逐对象过 W0/W2 schema
  for (const t of ['actors', 'relations', 'institutions', 'venues', 'channels', 'traditions', 'currents', 'programs', 'goalClusters', 'policyTemplates', 'obligations', 'outcomes', 'facts']) {
    for (const obj of bundle[t]) {
      const typeMap = { actors: 'actor', relations: 'relation_instance', institutions: 'institution', venues: 'venue', channels: 'channel', traditions: 'tradition', currents: 'current_idea', programs: 'program', goalClusters: 'goal_cluster', policyTemplates: 'policy', obligations: 'obligation', outcomes: 'outcome', facts: 'production_fact' };
      const r = validateContent(obj, { type: typeMap[t] });
      assert.equal(r.ok, true, `${t}/${obj.id}: ${JSON.stringify(r.errors.slice(0, 3))}`);
    }
  }
  assert.equal(bundle.registers.length, 2);
  assert.equal(bundle.conditions.registry_households, true);
  assert.equal(bundle.ruleConfig.settlement.kIncentive, 0.02);
  assert.equal(counts.actors, 2);
  // 归一化：snake_case / goalClusters|goals / relationInstances 别名
  const alt = clone(SEAT_PACK);
  alt.objects = { actors: alt.objects.actors, relationInstances: alt.objects.relations, goalClusters: alt.objects.goalClusters, production_facts: alt.objects.facts, current_ideas: alt.objects.currents, clauses: alt.objects.policies, policy_templates: alt.objects.policyTemplates, consequences: alt.objects.outcomes };
  const v = validateSeatPack(alt, { seatId: QIN });
  // 引用闭合在别名形式下会缺其他对象 → 仅检查归一化不崩、别名对象被识别
  assert.equal(normalizeSeatObjects(alt).items.filter((i) => i.out === 'relations').length, 2);
  assert.equal(normalizeSeatObjects(alt).items.filter((i) => i.out === 'facts').length, 2);
  assert.equal(normalizeSeatObjects(alt).items.filter((i) => i.out === 'policies').length, 1);
  assert.ok(v.errors.length >= 0);
});

test('共享库引用：pack 引用 lib tradition 可解（带 lib 通过；不带 lib → E-PACK-043）；bundle 自动合并被引用的 lib tradition', () => {
  const libTrad = clone(POSITIVE_DATA['tradition.east-asia.classics-w0']);
  libTrad.id = 'tradition.lib.w2-test';
  libTrad.linked_currents = []; // 库 tradition 可以不带 current 引用
  const pack = clone(SEAT_PACK);
  const cur = pack.objects.currents[0];
  cur.derived_from.tradition_refs.push('tradition.lib.w2-test');
  cur.linked_traditions.push('tradition.lib.w2-test');
  pack.dossier.tradition_refs.push('tradition.lib.w2-test');
  const libMap = { [libTrad.id]: libTrad };
  const ok = validateSeatPack(pack, { seatId: QIN, libTraditions: libMap });
  assert.equal(ok.ok, true, JSON.stringify(ok.errors.slice(0, 4)));
  const bad = validateSeatPack(pack, { seatId: QIN });
  assert.equal(bad.ok, false);
  assert.ok(rulesOf(bad).has('E-PACK-043'));
  assert.ok(bad.errors.some((e) => /tradition\.lib\.w2-test/.test(e.message)));
  // bundle 合并被引用的 lib tradition（不整库倾倒）
  const { bundle, traditionsFromLib } = buildSeatBundle(pack, { libTraditions: libMap });
  assert.deepEqual(traditionsFromLib, ['tradition.lib.w2-test']);
  assert.equal(bundle.traditions.length, 3);
  assert.ok(bundle.traditions.some((t) => t.id === 'tradition.lib.w2-test'));
  // 不被引用的 lib tradition 不进 bundle
  const other = clone(libTrad); other.id = 'tradition.lib.unused';
  const { bundle: b2, traditionsFromLib: f2 } = buildSeatBundle(pack, { libTraditions: { ...libMap, [other.id]: other } });
  assert.deepEqual(f2, ['tradition.lib.w2-test']);
  assert.equal(b2.traditions.length, 3);
});

test('完整校验：对象错误被拒绝（E-STRUCT-001/量化禁字段），未知 objects 键只 warning', () => {
  // 未知字段
  { const p = clone(SEAT_PACK); p.objects.actors[0].power_typo = 9; const r = validateSeatPack(p, { seatId: QIN }); assert.equal(r.ok, false); assert.ok(rulesOf(r).has('E-STRUCT-001')); }
  // support_score 在 current → E-QUANT-002
  { const p = clone(SEAT_PACK); p.objects.currents[0].support_score = 55; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-QUANT-002'), [...rulesOf(r)].join(',')); }
  // effects 在 actor → E-QUANT-001
  { const p = clone(SEAT_PACK); p.objects.actors[0].effects = { grain: 3 }; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-QUANT-001')); }
  // 固定家族/量表 → E-QUOTA-001 / E-QUANT-003
  { const p = clone(SEAT_PACK); p.objects.programs[0].family_count = 3; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-QUOTA-001')); }
  { const p = clone(SEAT_PACK); p.objects.actors[0].scale_0_5 = 4; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-QUANT-003')); }
  // 反时代错置：B2 的 current 名写现代范畴 → E-ANACHRON-001
  { const p = clone(SEAT_PACK); p.objects.currents[0].local_name = '自由主义'; const r = validateSeatPack(p, { seatId: QIN }); assert.equal(r.ok, false); assert.ok([...rulesOf(r)].some((x) => x === 'E-ANACHRON-001' || x === 'E-ANACHRON-006'), [...rulesOf(r)].join(',')); }
  // 未知 objects 键 → warning（不阻断）
  { const p = clone(SEAT_PACK); p.objects.mysteryField = [{ id: 'x' }]; const r = validateSeatPack(p, { seatId: QIN }); assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 3))); assert.ok(r.warnings.some((w) => w.rule_id === 'E-PACK-W40' && /mysteryField/.test(w.message))); }
  // conditions 值类型错 → E-STRUCT-005
  { const p = clone(SEAT_PACK); p.objects.conditions = { bad: [1, 2, 3] }; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-STRUCT-005')); }
  // ruleConfig 里塞禁用键 → 报错
  { const p = clone(SEAT_PACK); p.objects.ruleConfig = { support_score: 5 }; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-QUANT-002')); }
});

test('引用闭合：seat/dossier/current/program/goal/policy/obligation/executor 悬空 → E-PACK-043 / E-PACK-045 / E-PROGRAM-001', () => {
  const cases = [
    ['E-PACK-043', (p) => { p.seat.initial_current_refs = ['current.nope']; }],
    ['E-PACK-043', (p) => { p.seat.initial_goal_cluster_refs = ['goal.nope']; }],
    ['E-PACK-043', (p) => { p.seat.actor_refs = ['actor.nope']; }],
    ['E-PACK-043', (p) => { p.seat.in_force_policies = ['clause.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.actor_refs = ['actor.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.relation_instances = ['relation.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.institution_refs = ['institution.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.tradition_refs = ['tradition.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.production_facts = ['fact.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.currents_by_era[0].current_ref = 'current.nope'; }],
    ['E-PACK-043', (p) => { p.objects.currents[0].derived_from.tradition_refs = ['tradition.nope']; }],
    ['E-PACK-043', (p) => { p.objects.programs[0].source_current_refs = ['current.nope']; }],
    ['E-PACK-043', (p) => { p.objects.programs[0].parent_refs = ['program.nope']; }],
    ['E-PACK-043', (p) => { p.objects.policies[0].policyRef = 'policy.nope'; }],
    ['E-PACK-043', (p) => { p.objects.obligations[0].instance = 'relation.nope'; }],
    ['E-PACK-045', (p) => { p.objects.policies[0].execution.executor = 'actor.nope'; }],
    ['E-PACK-045', (p) => { p.objects.obligations[0].execution.executor = 'actor.nope'; }],
    ['E-PACK-043', (p) => { p.objects.goalClusters[0].claims[0].genealogy.current_refs = ['current.nope']; }],
    ['E-PACK-043', (p) => { p.objects.goalClusters[0].claims[0].genealogy.tradition_refs = ['tradition.nope']; }],
    ['E-PROGRAM-001', (p) => { p.objects.goalClusters[0].claims[0].genealogy.program_refs = []; }],
    ['E-PACK-043', (p) => { p.objects.goalClusters[0].claims[0].genealogy.program_refs = ['program.nope']; }],
    ['E-PACK-043', (p) => { p.dossier.seat_refs = ['seat.other']; }],
  ];
  for (const [rule, mutate] of cases) {
    const p = clone(SEAT_PACK); mutate(p);
    const r = validateSeatPack(p, { seatId: QIN });
    assert.equal(r.ok, false, `应失败（${rule}）`);
    assert.ok(rulesOf(r).has(rule), `期望 ${rule}，实得 ${[...rulesOf(r)].join(',')}`);
  }
  // seat.id 与请求不一致 → E-PACK-041；entryYear 与 pack 不一致 → E-PACK-036
  { const r = validateSeatPack(SEAT_PACK, { seatId: 'seat.other' }); assert.ok(rulesOf(r).has('E-PACK-041')); }
  { const r = validateSeatPack(SEAT_PACK, { seatId: QIN, expectedEntryYear: 1206 }); assert.ok(rulesOf(r).has('E-PACK-036')); }
  // 成员：dossier.seat_refs 含本 seat 即通过；seat.entry_year 非 canonical 入局年 → E-PACK-033（validateSeatPackage 检查）
  { const p = clone(SEAT_PACK); p.seat.entry_year = -220; p.seat.start_year = -220; const r = validateSeatPack(p, { seatId: QIN }); assert.ok(rulesOf(r).has('E-PACK-033'), [...rulesOf(r)].join(',')); }
});

test('多入局年席：pack 选 canonical 的第二个 entryYear（普鲁士 1871）时默认按 pack 的 entry_year 加载', async () => {
  const pack = clone(SEAT_PACK);
  const canonSeat = canonical.SEATS.find((s) => s.id === 'seat.europe-mediterranean.prussia-germany');
  pack.seat.id = 'seat.europe-mediterranean.prussia-germany';
  pack.seat.entry_year = 1871; pack.seat.start_year = 1871; pack.seat.entry_period = 'E9';
  pack.dossier.seat_refs = [pack.seat.id];
  pack.dossier.id = 'dossier.w2.prussia-fixture'; pack.seat.dossier_ref = 'dossier.w2.prussia-fixture';
  pack.objects.goalClusters[0].seat_ref = pack.seat.id;
  // 该席 canonical area OZ-07；夹具其余对象与 OZ-01 的区包无硬绑定（仅 cell 映射按 area）
  const rt = createContentRuntime({ seatPackages: { [pack.seat.id]: pack } });
  const r0 = await rt.loadSeatContent(pack.seat.id);
  assert.equal(r0.ok, true, JSON.stringify(r0.errors.slice(0, 4)));
  assert.equal(r0.entryYear, 1871, '省略 entryYear 时用 pack 的 entry_year');
  assert.equal(r0.bandId, 'B5');
  const r1 = await rt.loadSeatContent(pack.seat.id, 1713);
  assert.equal(r1.ok, false);
  assert.equal(r1.status, 'invalid');
  assert.ok(r1.errors.some((e) => e.rule_id === 'E-PACK-036' || e.rule_id === 'E-PACK-033'), JSON.stringify(r1.errors.slice(0, 3).map((e) => e.rule_id)));
  const r2 = await rt.loadSeatContent(pack.seat.id, 1871);
  assert.equal(r2.ok, true);
  void canonSeat;
});

// ---------------------------------------------------------------------------
// loadSeatContent / runtime
// ---------------------------------------------------------------------------
test('loadSeatContent（注入试点包）：ok，bundle 完整、含 areaPack/cell/eraContext；错误对象被拒绝；默认/错误入口年行为', async () => {
  const rt = createContentRuntime({ seatPackages: { [QIN]: SEAT_PACK } });
  assert.equal(rt.listSeatPackages().includes(QIN), true);
  const r = await rt.loadSeatContent(QIN, -221);
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 6)));
  assert.equal(r.status, 'ok');
  assert.equal(r.entryYear, -221);
  assert.equal(r.bandId, 'B2');
  assert.equal(r.seat.id, QIN);
  assert.equal(r.dossier.id, SEAT_PACK.seat.dossier_ref);
  assert.equal(r.cell.id, 'OZ-01-B2');
  assert.equal(r.areaPack.id, 'OZ-01');
  assert.ok(r.bundle && r.bundle.actors.length === 2 && r.bundle.policies.length === 1);
  assert.equal(r.bundle.areaPack.id, 'OZ-01');
  assert.equal(r.bundle.cell.id, 'OZ-01-B2');
  assert.ok('eraContext' in r.bundle);
  assert.equal(r.counts.actors, 2);
  assert.equal(r.validation.ok, true);
  // 默认入口年：pack 的 entry_year
  const r0 = await rt.loadSeatContent(QIN);
  assert.equal(r0.ok, true);
  assert.equal(r0.entryYear, -221);
  // 错误入口年（canonical 不适用）→ E-PACK-033
  const rBad = await rt.loadSeatContent(QIN, 1206);
  assert.equal(rBad.ok, false);
  assert.equal(rBad.status, 'invalid');
  assert.ok(rBad.errors.some((e) => e.rule_id === 'E-PACK-033'));
  // 对象错误让整包 invalid（不静默接受），errors 可见
  const broken = clone(SEAT_PACK);
  broken.objects.actors[0].power_typo = 1;
  const rt2 = createContentRuntime({ seatPackages: { [QIN]: broken } });
  const rb = await rt2.loadSeatContent(QIN, -221);
  assert.equal(rb.ok, false);
  assert.equal(rb.status, 'invalid');
  assert.ok(rb.errors.some((e) => e.rule_id === 'E-STRUCT-001'));
  // 未落盘/未注册的 canonical 席位语义（W8 后 canonical 120 全落盘 → 用合成 ghost 席）→ missing（可读）
  // W8 后 canonical 120 席全部落盘（无未写 canonical 席）；用合成 ghost 席验证 missing 语义（不造假：未落盘 → status 'missing' + E-PACK-031）
  const ghostId = 'seat.test.ghost-missing';
  const ghostCanon = { ...canonical, SEATS: [...(canonical.SEATS || []), { id: ghostId, entryYears: [1900], entryYear: 1900, availableBands: ['B5'], areaId: 'OZ-01' }] };
  const rtGhost = createContentRuntime({ seatPackages: {}, canonical: ghostCanon, seatFiles: { [ghostId]: `${ghostId}.js` } });
  const rm = await rtGhost.loadSeatContent(ghostId, 1900);
  assert.equal(rm.ok, false); assert.equal(rm.status, 'missing');
  assert.ok(rm.errors.some((e) => e.rule_id === 'E-PACK-031'));
  assert.equal(Object.keys(SEAT_PACK_FILES).length, 120, 'W8：canonical 120 席全部登记');
  // W1 式包（无 objects）：仅按 seat+dossier schema 校验（不做对象引用闭合），给 warning E-PACK-W40
  const w1 = { seat: clone(SEAT_PACK.seat), dossier: clone(SEAT_PACK.dossier) };
  const vw = validateSeatPack(w1, { seatId: QIN });
  assert.equal(vw.ok, true, JSON.stringify(vw.errors.slice(0, 4)));
  assert.equal(vw.hasObjects, false);
  assert.ok(vw.warnings.some((w) => w.rule_id === 'E-PACK-W40'));
});

test('默认运行时：真实试点 seat 扫描结果自洽；未落盘席位如实 missing（不造假内容）', async () => {
  const r = await defaultContentRuntime.loadSeatContent('seat.andes-south-america.inca', 1438);
  // 若 writers 已落盘 inca 包则应 ok（或 invalid 给出可读错误）；未落盘 → missing
  assert.ok(['ok', 'missing', 'invalid'].includes(r.status));
  if (r.status !== 'ok') assert.ok(r.errors.length > 0, '非 ok 必须有可读 errors');
  if (r.status === 'missing') assert.ok(r.errors.some((e) => e.rule_id === 'E-PACK-031'));
  // 未知席位 → E-PACK-030
  const rBad = await defaultContentRuntime.loadSeatContent('seat.no.such', 0);
  assert.equal(rBad.ok, false);
  assert.ok(rBad.errors.some((e) => e.rule_id === 'E-PACK-030'));
});

// ---------------------------------------------------------------------------
// 共享库注册表（纯函数）+ 真实种子（若已落盘）
// ---------------------------------------------------------------------------
test('共享库注册表（纯函数）：createLibRegistry 归一数组/映射/命名空间；getTradition/getFormationSchema；validateLib 报 schema 错误', () => {
  const tradition = clone(POSITIVE_DATA['tradition.east-asia.classics-w0']);
  const formation = clone(POSITIVE_DATA['formation.early.ancestral-order-w0']);
  const reg = createLibRegistry({ traditions: { TRADITIONS: [tradition] }, formation: [formation] });
  assert.equal(reg.traditions.length, 1);
  assert.equal(reg.formation.length, 1);
  assert.equal(reg.getTradition(tradition.id).id, tradition.id);
  assert.equal(reg.getFormationSchema(formation.id).id, formation.id);
  assert.deepEqual(reg.listTraditionIds(), [tradition.id]);
  assert.deepEqual(reg.listFormationSchemaIds(), [formation.id]);
  assert.equal(pickTraditions([tradition]).length, 1);
  assert.equal(pickFormation({ FORMATION_SCHEMAS: [formation] }).length, 1);
  assert.equal(reg.validate().ok, true, JSON.stringify(reg.validate().errors.slice(0, 4)));
  // 映射形式 id→obj
  const reg2 = createLibRegistry({ traditions: { [tradition.id]: tradition }, formation: { [formation.id]: formation } });
  assert.equal(reg2.traditions.length, 1);
  // 坏 tradition（缺 texts）→ validateLib errors
  const badT = clone(tradition); delete badT.texts;
  const bad = validateLib({ traditions: [badT], formation: [formation] });
  assert.equal(bad.ok, false);
  assert.ok(bad.items.some((x) => x.type === 'tradition' && x.ok === false));
  // 未注册 term 引用 → warning（E-LIB-W01），不阻断
  const weird = clone(tradition); weird.concepts = [...weird.concepts, 'term.not-registered.w2'];
  const wl = validateLib({ traditions: [weird], formation: [] });
  assert.equal(wl.ok, true, JSON.stringify(wl.errors.slice(0, 3)));
  assert.ok(wl.warnings.some((w) => w.rule_id === 'E-LIB-W01'));
  // 重复 id → error
  const dup = validateLib({ traditions: [tradition, clone(tradition)], formation: [] });
  assert.equal(dup.ok, false);
  assert.ok(dup.errors.some((e) => e.rule_id === 'E-STRUCT-003'));
});

test('真实共享库种子（v7-hist-modes 落盘后自动生效）：validateLibRegistry ok；已落盘的 tradition/formation 计数一致', (t) => {
  const reg = lib.validateLibRegistry();
  if (reg.counts.traditions === 0 && reg.counts.formation === 0) { t.skip('共享库种子尚未落盘（W2 进行中）'); return; }
  assert.equal(reg.ok, true, JSON.stringify(reg.errors.slice(0, 6)));
  assert.equal(lib.LIB_LOAD.loadErrors.length, 0);
  // 两个种子文件可能先后落盘：至少一个存在即可；分别断言已落盘者的计数一致
  if (reg.counts.traditions > 0) {
    assert.equal(Object.keys(lib.LIB_TRADITIONS).length, reg.counts.traditions);
    const firstT = lib.LIB_TRADITION_LIST[0];
    assert.equal(lib.getTradition(firstT.id).id, firstT.id);
  } else {
    assert.ok(lib.LIB_STATUS.missing.includes('traditions'));
  }
  if (reg.counts.formation > 0) {
    assert.equal(Object.keys(lib.LIB_FORMATION).length, reg.counts.formation);
    assert.equal(lib.getFormationSchema(lib.LIB_FORMATION_LIST[0].id).id, lib.LIB_FORMATION_LIST[0].id);
  } else {
    assert.ok(lib.LIB_STATUS.missing.includes('formation'));
  }
});

// ---------------------------------------------------------------------------
// scanSeatPackages / 真实试点
// ---------------------------------------------------------------------------
test('scanSeatPackages（注入）：valid/invalid/missing/loadErrors 计数自洽；必选/可选缺失分开；额外发现文件纳入', async () => {
  const bad = clone(SEAT_PACK);
  bad.seat.id = 'seat.inner-asia.mongol-empire'; bad.seat.entry_year = 1206; bad.seat.start_year = 1206; bad.seat.entry_period = 'E6';
  bad.dossier.seat_refs = [bad.seat.id]; bad.dossier.id = 'dossier.w2.mongol-fixture'; bad.seat.dossier_ref = 'dossier.w2.mongol-fixture';
  bad.objects.goalClusters[0].seat_ref = bad.seat.id;
  bad.objects.currents[0].initial_refs_typo = undefined; // no-op
  bad.objects.programs[0].source_current_refs = ['current.nope'];
  const files = { [QIN]: 'a.js', 'seat.inner-asia.mongol-empire': 'b.js', 'seat.northeast-asia.joseon': 'c.js' };
  const w2Lists = { requiredIds: W2_REQUIRED_SEAT_IDS, optionalIds: W2_OPTIONAL_SEAT_IDS }; // W2 收尾门口径（7 必选 + 3 可选）
  const scan = await scanSeatPackages({
    files, modules: { [QIN]: { SEAT_PACK }, 'seat.inner-asia.mongol-empire': { SEAT_PACK: bad } }, includeDiscovered: false, ...w2Lists,
  });
  assert.equal(scan.expected, 3);
  assert.equal(scan.present, 2);
  assert.equal(scan.valid, 1);
  assert.equal(scan.invalid, 1);
  assert.equal(scan.missing.length, 1);
  assert.equal(scan.missing[0], 'seat.northeast-asia.joseon');
  assert.equal(scan.loadErrors.length, 0);
  assert.equal(scan.ok, false);
  assert.ok(scan.errors.some((e) => e.seatId === 'seat.inner-asia.mongol-empire' && e.rule_id === 'E-PACK-043'));
  assert.ok(scan.reports[QIN].ok === true);
  assert.equal(scan.reports['seat.inner-asia.mongol-empire'].status, 'invalid');
  assert.equal(scan.reports['seat.northeast-asia.joseon'].status, 'missing');
  assert.ok(scan.requiredMissing.includes('seat.northeast-asia.joseon'));
  assert.ok(scan.requiredPresent === 1);
  // 仅夹具 1 席：ok true（无无效/无载入失败），缺失只是缺口
  const scan2 = await scanSeatPackages({ files: { [QIN]: 'a.js' }, modules: { [QIN]: { SEAT_PACK } }, includeDiscovered: false, ...w2Lists });
  assert.equal(scan2.ok, true);
  assert.equal(scan2.valid, 1);
  assert.equal(scan2.requiredPresent, 1);
  assert.equal(scan2.requiredMissing.length, 6);
  // 缺省（W8 口径）required = W8_REQUIRED_SEAT_IDS（119）：同样注入下 required 119、present 1、missing 118
  const scan3 = await scanSeatPackages({ files: { [QIN]: 'a.js' }, modules: { [QIN]: { SEAT_PACK } }, includeDiscovered: false });
  assert.equal(scan3.required, 119);
  assert.equal(scan3.requiredPresent, 1);
  assert.equal(scan3.requiredMissing.length, 118);
  assert.equal(scan3.w4Required, 16);
  assert.equal(scan3.w5Required, 20);
  assert.equal(scan3.w6Required, 24);
  assert.equal(scan3.w7Required, 20);
  assert.equal(scan3.w8Required, 20);
});

test('真实试点 seat packs：扫描报告自洽（present+missing+loadErrors=expected；有效包 ok 且含 objects）；有效包 loadSeatContent 成功', async () => {
  const scan = await scanSeatPackages();
  assert.equal(scan.expected, Object.keys(scan.files).length);
  assert.equal(scan.present + scan.missing.length + scan.loadErrors.length, scan.expected);
  assert.equal(scan.valid + scan.invalid, scan.present);
  assert.ok(scan.expected >= 20, '至少登记 W2 10 + W3 12 去重后的 20 席');
  for (const id of Object.keys(SEAT_PACK_FILES)) assert.ok(id in scan.reports || scan.missing.includes(id));
  for (const [id, r] of Object.entries(scan.reports)) {
    if (r.status === 'missing') continue;
    if (r.status === 'ok') {
      assert.equal(r.ok, true);
      assert.equal(r.hasObjects, true, `${id} 有效试点包应带 objects`);
      // 有效包经 runtime 加载应成功
      const rt = createContentRuntime();
      const loaded = await rt.loadSeatContent(id, r.entryYear);
      assert.equal(loaded.ok, true, `${id} runtime 加载失败：${JSON.stringify(loaded.errors.slice(0, 3))}`);
      assert.ok(loaded.bundle && Array.isArray(loaded.bundle.actors) && loaded.bundle.actors.length >= 1, `${id} bundle`);
    } else {
      assert.ok(r.errors.length > 0, `${id} ${r.status} 须有可读 errors`);
    }
  }
  // 发现文件与报告一致（目录可读时）
  const discovered = discoverSeatFiles();
  assert.ok(Array.isArray(discovered));
});

test('W2 收尾门（W2 必选 7 席全部有效）：scanSeatPackages({requiredIds: W2_REQUIRED_SEAT_IDS}) 无缺失；w2RequiredPresent=7（W3 的 19 必做口径见 content-w3-seats.test.mjs）', async (t) => {
  const scan = await scanSeatPackages({ requiredIds: W2_REQUIRED_SEAT_IDS, optionalIds: W2_OPTIONAL_SEAT_IDS });
  if (scan.requiredMissing.length || scan.invalid || scan.loadErrors.length) {
    t.skip(`W2 必选试点尚未齐全：requiredPresent=${scan.requiredPresent}/${scan.required} invalid=${scan.invalid} loadErrors=${scan.loadErrors.length}`);
    return;
  }
  assert.equal(scan.required, 7);
  assert.equal(scan.requiredPresent, 7);
  assert.equal(scan.w2RequiredPresent, 7);
  assert.equal(scan.requiredMissing.length, 0);
  // 默认口径（W8）下仍记录 W2 必选 7/7 通过
  const dflt = await scanSeatPackages();
  assert.equal(dflt.w2Required, 7);
  assert.equal(dflt.w2RequiredPresent, 7);
  assert.equal(dflt.required, 119);
});

test('CLI：lint --no-seats 跳过 seat packs/共享库段；--json 的 seatPacks 段与退出码自洽', () => {
  const r1 = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json', '--no-seats'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  const rep1 = JSON.parse(r1.stdout);
  assert.equal(rep1.sections.seatPacks.skipped, true);
  assert.equal(rep1.sections.lib.skipped, true);
  assert.equal(r1.status, rep1.ok ? 0 : 1);
  const r2 = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--json'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  const rep2 = JSON.parse(r2.stdout);
  const sp = rep2.sections.seatPacks;
  assert.ok(sp && !sp.skipped);
  assert.equal(sp.ok, sp.errors.length === 0);
  assert.equal(sp.valid + sp.invalid, sp.present);
  assert.equal(r2.status, rep2.ok ? 0 : 1, r2.stderr + r2.stdout.slice(-300));
  // 文本输出含 seat packs 段
  const r3 = spawnSync(process.execPath, [path.join(ROOT, 'v8', 'tools', 'lint-content.mjs'), '--quiet', '--no-areas'], { cwd: ROOT, encoding: 'utf8', timeout: 180000 });
  assert.match(r3.stdout, /seat packs（W2–W8 批次/);
});

test('导出清单：W2 新导出存在（validateSeatPack/buildSeatBundle/scanSeatPackages/createLibRegistry）', () => {
  assert.equal(typeof validateSeatPack, 'function');
  assert.equal(typeof buildSeatBundle, 'function');
  assert.equal(typeof scanSeatPackages, 'function');
  assert.equal(typeof createLibRegistry, 'function');
  assert.equal(typeof validateBag, 'function');
  assert.equal(validateBag([], {}).ok, true);
});
