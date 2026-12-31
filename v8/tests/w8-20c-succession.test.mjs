// 《执国》v8.1 W8 规则测试：20c 扩展继任/换席边 v1（独立于 canonical 480 边；主盘继任不回归）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w8-succession-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [{ id: 'seat.w8.main', name: '主盘测试席', entryYear: 1800, entryOptions: [{ year: 1800 }, { year: 1850 }], areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
  ERA_BANDS: [{ id: 'B5', name: '测试近档', startYear: 1800, endYear: 1900, periodYears: 10 }],
};

const A = 'seat.20c.test.a-1914';
const B = 'seat.20c.test.b-1919';
const C = 'seat.20c.test.c-1930';
const SEATS = [
  { id: A, name: '甲 1914', entryYear: 1914, entryYears: [1914], entryPeriod: 'X1914', entryPeriods: ['X1914'], areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: B, name: '乙 1919', entryYear: 1919, entryYears: [1919], entryPeriod: 'X1919', entryPeriods: ['X1919'], areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: C, name: '丙 1930', entryYear: 1930, entryYears: [1930], entryPeriod: 'X1930', entryPeriods: ['X1930'], areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
];
const EXT = {
  id: '20c',
  seats: SEATS,
  entryPeriods: [{ id: 'X1914', year: 1914 }, { id: 'X1919', year: 1919 }, { id: 'X1930', year: 1930 }],
  bands: { id: 'EXT20', name: '20 世纪（扩展）', startYear: 1900, endYear: 2000, periodYears: 5, extension: true },
  terminalYear: 2000,
  EXT20_SUCCESSOR_EDGES: [
    { edgeId: 'edge.20c.a-b', from: A, to: B, year: 1919, kind: 'revolutionary_transition', label: '甲→乙（1919）', certainty: 'conditional', conditions: ['fact.w8.transition'], evidenceStatus: 'interpretive', note: 'fixture edge A→B', evidence: ['ev.w8.1'], disputes: [] },
    { edgeId: 'edge.20c.a-c', from: A, to: C, year: 1930, kind: 'long_run', label: '甲→丙（1930 长期）', certainty: 'conditional', conditions: [], evidenceStatus: 'interpretive' },
    { edgeId: 'edge.20c.a-ghost', from: A, to: 'seat.20c.test.ghost-1999', year: 1919, kind: 'succession', label: '目标无元数据' },
    { edgeId: 'edge.20c.b-c', from: B, to: C, year: 1930, kind: 'succession', label: '乙→丙' },
  ],
};
function useExt() {
  core.resetExtensions();
  return core.registerExtension(EXT);
}
const H = (extra = {}) => ({
  who_orders: '执政席', who_executes: '书吏', who_bears: ['小农'], harms: ['失粮'],
  text_concise: '仓廪被减，小农受饥。', text_explicit: '仓廪被减，小农受饥，流民受波及。',
  mechanism_effects: ['change_register'], evidence_refs: ['ev.w8.fixture'], ...extra,
});
function bundle(seatId, entryYear, opts = {}) {
  const meta = SEATS.find((s) => s.id === seatId);
  const objects = {
    conditions: { crisis: true, calm: false },
    actors: [{ id: 'actor.w8.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } }],
    venues: [{ id: 'venue.w8.hall', name: '议事厅' }],
    registers: opts.registers ?? [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    facts: [{ fact_key: 'fact.w8.transition', statement: '转承已备' }],
    programs: [{ id: 'program.w8.x', name: '纲领X' }],
    policyTemplates: [{
      id: 'policy.w8.test', name: '测试政策', summary: 'fixture', program_refs: ['program.w8.x'], executors: ['actor.w8.clerks'], burden_bearers: ['小农'], distortion_risks: ['走样'],
      effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' } }],
      execution: { executors: ['actor.w8.clerks'], flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' }] },
    }],
    events: opts.events ?? [],
    nodes: opts.nodes ?? [],
  };
  if (opts.failures !== undefined) objects.failureConditions = opts.failures;
  return {
    extension: '20c',
    seat: { id: seatId, name: meta ? meta.name : seatId, entry_year: entryYear, entry_years: [entryYear], entry_period: `X${entryYear}`, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
    dossier: { id: `dossier.${seatId}` },
    objects,
  };
}
const mk = (seatId = A, entryYear = 1914, opts = {}) => core.createGameAsync({ seatId, entryYear, centuryExtension: true, seed: 7, canonical: CANON, content: bundle(seatId, entryYear, opts) });

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
});

// 1) edges normalization + 候选列表（未结束/未来/已到期/目标无元数据）
test('W8 20c 继任候选：扩展边归一化（EXT20_SUCCESSOR_EDGES→edges）；listSuccessorOptions 同口径字段；seat_not_ended/edge_year_in_future/target_seat_not_in_extension；到期后可 selectableNow', async () => {
  core.disableRules();
  const ext = useExt();
  assert.equal(ext.edges.length, 4);
  const e = ext.edges.find((x) => x.edgeId === 'edge.20c.a-b');
  assert.equal(e.fromSeatId, A);
  assert.equal(e.toSeatId, B);
  assert.equal(e.toType, 'seat');
  assert.equal(e.year, 1919);
  assert.equal(e.edgeKind, 'revolutionary_transition');
  assert.equal(e.certainty, 'conditional');
  assert.deepEqual(e.conditions, ['fact.w8.transition']);
  assert.equal(e.evidenceStatus, 'interpretive');
  assert.equal(e.extension, '20c');
  const s = await mk(A, 1914);
  assert.equal(s.extension, '20c');
  // 未结束 + 未来 → 全部 selectableNow=false，并有真实原因
  let l = core.listSuccessorOptions(s);
  assert.equal(l.ok, true);
  assert.equal(l.status, 'available');
  assert.equal(l.extension, '20c');
  assert.equal(l.ended, false);
  assert.equal(l.count, 3, 'A 出发的 3 条边（a→b、a→c、a→ghost）');
  assert.equal(l.options.length, 3);
  const ab = l.options.find((o) => o.edgeId === 'edge.20c.a-b');
  assert.equal(ab.toId, B);
  assert.equal(ab.toSeatId, B);
  assert.equal(ab.toType, 'seat');
  assert.equal(ab.toName, '乙 1919', 'toName 来自扩展席位元数据');
  assert.equal(ab.year, 1919);
  assert.equal(ab.edgeKind, 'revolutionary_transition');
  assert.equal(ab.label, '甲→乙（1919）');
  assert.equal(ab.certainty, 'conditional');
  assert.equal(ab.evidenceStatus, 'interpretive');
  assert.deepEqual(ab.conditions, ['fact.w8.transition']);
  assert.deepEqual(ab.evidence, ['ev.w8.1']);
  assert.equal(ab.extension, '20c');
  assert.equal(ab.requiresContent, true);
  assert.equal(ab.selectableNow, false);
  assert.deepEqual(ab.reasons, ['seat_not_ended', 'edge_year_in_future']);
  assert.deepEqual(ab.timing, { relation: 'future', yearsFromNow: 5, isDue: false });
  const ghost = l.options.find((o) => o.edgeId === 'edge.20c.a-ghost');
  assert.equal(ghost.toSeatId, 'seat.20c.test.ghost-1999');
  assert.equal(ghost.selectableNow, false);
  assert.ok(ghost.reasons.includes('target_seat_not_in_extension'), '目标不在扩展元数据 → target_seat_not_in_extension');
  assert.ok(ghost.reasons.includes('seat_not_ended'));
  // 结束（退席）→ 原因变化：未到年的仍 future；到了的可选
  core.retireSeat(s, { reason: 'fixture_end' });
  l = core.listSuccessorOptions(s);
  const ab2 = l.options.find((o) => o.edgeId === 'edge.20c.a-b');
  assert.equal(ab2.selectableNow, false, '1914 年仍未到 1919 边年');
  assert.deepEqual(ab2.reasons, ['edge_year_in_future'], '已结束 → seat_not_ended 消失');
  // 推进到 1919（自动 ending 不阻止时间；退席后时间仍可推进）
  core.advanceYear(s, { years: 5 });
  assert.equal(s.currentYear, 1919);
  l = core.listSuccessorOptions(s);
  const ab3 = l.options.find((o) => o.edgeId === 'edge.20c.a-b');
  assert.equal(ab3.selectableNow, true);
  assert.deepEqual(ab3.reasons, []);
  assert.equal(ab3.timing.relation, 'current');
  assert.equal(ab3.timing.yearsFromNow, 0);
  assert.equal(ab3.timing.isDue, true);
  const ac = l.options.find((o) => o.edgeId === 'edge.20c.a-c');
  assert.equal(ac.selectableNow, false);
  assert.deepEqual(ac.reasons, ['edge_year_in_future']);
  const gh2 = l.options.find((o) => o.edgeId === 'edge.20c.a-ghost');
  assert.equal(gh2.selectableNow, false);
  assert.deepEqual(gh2.reasons, ['target_seat_not_in_extension']);
  // 未注册扩展 → extension_not_loaded（不误读 canonical）
  core.resetExtensions();
  const l2 = core.listSuccessorOptions(s);
  assert.equal(l2.ok, false);
  assert.equal(l2.reason, 'extension_not_loaded');
  assert.equal(l2.extension, '20c');
  // 主盘席绝不走扩展边：只读 canonical 继任数据（canonical 未加载 → canonical_not_loaded；已加载 → 只列 canonical 边）
  const main = core.createGame({ seatId: 'seat.w8.main', entryYear: 1800, seed: 7, canonical: CANON });
  const lm0 = core.listSuccessorOptions(main);
  assert.notEqual(lm0.reason, 'extension_not_loaded');
  if (lm0.ok) {
    assert.equal(lm0.extension, undefined);
    assert.equal(lm0.options.every((o) => !String(o.edgeId || '').startsWith('edge.20c.a-') && !String(o.edgeId || '').includes('EXT-SUC-')), true, '主盘席不出现 20c 扩展边');
  } else {
    assert.ok(['canonical_not_loaded', 'successor_edges_absent'].includes(lm0.reason), `主盘席原因应来自 canonical：${lm0.reason}`);
  }
  // 临时注册一个无 SUCCESSOR_EDGES 的 canonical 夹具 → 主盘席 successor_edges_absent（不读 20c 扩展边）；之后恢复原 registered canonical
  const prevCanon = core.getRegisteredCanonical();
  core.registerCanonical(CANON);
  let lm1;
  try {
    lm1 = core.listSuccessorOptions(main);
  } finally {
    if (prevCanon) core.registerCanonical(prevCanon.raw ?? prevCanon);
    else core.resetCanonical();
  }
  assert.equal(lm1.ok, false);
  assert.equal(lm1.reason, 'successor_edges_absent', '主盘席仍只读 canonical 继任边数据（不读 20c 扩展边）');
  assert.equal(lm1.extension, undefined);
  core.disableRules();
});

// 2) plan / 真实原因：未结束、无此边、未来、目标无元数据、entryYear 不允许、缺 content
test('W8 20c 继任计划与原因：seat_not_ended / no_successor_edge（跨席边不可用）/ target_seat_not_in_extension / edge_year_in_future / target_content_required / entry_year_not_allowed；planSuccession 返回 planned', async () => {
  core.disableRules();
  useExt();
  const s = await mk(A, 1914);
  // 未结束 → seat_not_ended
  let r = core.planSuccession(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'seat_not_ended');
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', content: bundle(B, 1919), canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'seat_not_ended');
  core.retireSeat(s, { reason: 'fixture_end' });
  // 边不存在（或属于别的席：b→c 不属于 a）
  r = core.planSuccession(s, { edgeId: 'edge.nope', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'no_successor_edge');
  r = core.planSuccession(s, { edgeId: 'edge.20c.b-c', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'no_successor_edge', '不能借别的席出发的边自由跳席');
  // 未来边
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', content: bundle(B, 1919), canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'edge_year_in_future');
  assert.equal(r.edge.year, 1919);
  // 目标无元数据
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-ghost', content: bundle(B, 1919), canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'target_seat_not_in_extension');
  // 推进到 1919：不再未来
  core.advanceYear(s, { years: 5 });
  // planSuccession planned
  const plan = core.planSuccession(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, 'planned');
  assert.equal(plan.extension, '20c');
  assert.equal(plan.plan.fromSeatId, A);
  assert.equal(plan.plan.toSeatId, B);
  assert.equal(plan.plan.toName, '乙 1919');
  assert.equal(plan.plan.edgeId, 'edge.20c.a-b');
  assert.deepEqual(plan.plan.allowedEntryYears, [1919]);
  assert.equal(plan.plan.suggestedEntryYear, 1919);
  assert.equal(plan.plan.worldMode, s.worldMode);
  assert.equal(plan.plan.seed, s.seed);
  assert.equal(plan.plan.continueFromYear, 1919);
  assert.equal(plan.plan.requiresContent, true);
  assert.equal(plan.plan.extension, '20c');
  // 缺 content → target_content_required
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'target_content_required');
  // 同步 succeedTo 传 'auto' → 提示用异步
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', content: 'auto', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'target_content_required');
  assert.match(r.hint, /succeedToAsync/);
  // entryYear 不允许（B 只允许 1919）
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', entryYear: 1920, content: bundle(B, 1919), canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'entry_year_not_allowed');
  assert.deepEqual(r.allowedEntryYears, [1919]);
  // 非对象 content → invalid
  r = core.succeedTo(s, { edgeId: 'edge.20c.a-b', content: 'not-a-bundle', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'invalid');
  assert.equal(r.code, 'E_CONTENT_INVALID');
  // 从未注册扩展 → extension_not_loaded
  core.resetExtensions();
  r = core.planSuccession(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'extension_not_loaded');
  core.disableRules();
});

// 3) succeedTo 同步（bundle）：新 state 一切正确、不继承资源、旧 state 不变、changeSeat 别名、世界不重置 v1 仅元数据
test('W8 succeedTo 20c→20c（bundle）：新 state extension 20c/X1919/EXT20/2000/同 seed+worldMode/rules enabled/meta.continuation；ending=null；不继承旧席资源；旧 state 不变；changeSeat 别名', async () => {
  core.disableRules();
  useExt();
  const s = await mk(A, 1914, { registers: [{ region: 'OZ-01', register: 'grain', value: 40, unit: '石' }] });
  // 旧席留下痕迹（资源/旗标），验证不继承
  core.advanceYear(s, { years: 5 }); // 1919
  s.flags['old.seat.only'] = true;
  s.registers['OZ-01'].farmer = { region: 'OZ-01', register: 'farmer', value: 999, unit: '户', year: 1919 };
  // 在结束前记录旧 state 序列化（retire 后作为对照）
  core.retireSeat(s, { reason: 'fixture_end', title: '甲席退席' });
  const oldJson = core.serializeGame(s);
  const oldEnding = JSON.stringify(s.ending);
  const res = core.succeedTo(s, { edgeId: 'edge.20c.a-b', content: bundle(B, 1919, { registers: [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }] }), canonical: CANON });
  assert.equal(res.ok, true);
  assert.equal(res.status, 'succeeded');
  assert.equal(res.extension, '20c');
  assert.equal(res.worldContinues, true);
  assert.equal(res.worldReset, false);
  const n = res.state;
  assert.notEqual(n, s, '新 state 对象');
  assert.equal(n.seatId, B);
  assert.equal(n.extension, '20c');
  assert.equal(n.centuryExtension, true);
  assert.equal(n.world.extension, '20c');
  assert.equal(n.entryPeriod, 'X1919');
  assert.equal(n.entryPeriodIndex, EXT.entryPeriods.findIndex((p) => p.id === 'X1919'));
  assert.equal(n.entryYear, 1919);
  assert.equal(n.currentYear, 1919);
  assert.equal(n.world.terminalYear, 2000);
  assert.equal(n.terminalYear, 2000);
  assert.equal(n.time.bandId, 'EXT20');
  assert.equal(n.bands[n.bands.length - 1].id, 'EXT20');
  assert.equal(n.seed, s.seed, '同 seed（世界不重置 v1）');
  assert.equal(n.worldMode, s.worldMode);
  assert.equal(n.rules?.enabled, true, '目标 20c 席自身内容启用规则');
  assert.equal(n.meta.content.counts.policyTemplates, 1, '目标席自身内容（非旧席）');
  assert.equal(n.ending, null, '新席 ending 清空');
  assert.equal(n.ended, null);
  // 不继承旧席资源/旗标/条款
  assert.equal(n.registers['OZ-01'].grain.value, 100, '目标席自身 bundle 的 register 值（非旧席 40）');
  assert.equal(n.registers['OZ-01'].farmer, undefined, '不继承旧席 register');
  assert.equal(n.flags['old.seat.only'], undefined, '不继承旧席 flags');
  assert.deepEqual(Object.keys(n.policies.clauses), [], '不继承旧席在行条款');
  // continuation 元数据
  const c = n.meta.continuation;
  assert.equal(c.fromSeatId, A);
  assert.equal(c.fromSeatName, '甲 1914');
  assert.equal(c.fromYear, 1919);
  assert.equal(c.fromEnding.kind, 'retire');
  assert.equal(c.fromEnding.title, '甲席退席');
  assert.equal(c.fromExtension, '20c');
  assert.equal(c.edgeId, 'edge.20c.a-b');
  assert.equal(c.toSeatId, B);
  assert.equal(c.toSeatName, '乙 1919');
  assert.equal(c.entryYear, 1919);
  assert.equal(c.extension, '20c');
  assert.equal(c.worldContinues, true);
  assert.equal(c.inheritsResources, false);
  assert.ok(n.log.some((l) => l.kind === 'succeeded_from' && l.edgeId === 'edge.20c.a-b' && l.extension === '20c'));
  // 旧 state 完全不变
  assert.equal(core.serializeGame(s), oldJson, '旧 state 必须保持不变');
  assert.equal(JSON.stringify(s.ending), oldEnding);
  assert.equal(s.currentYear, 1919);
  // 结果 from/to
  assert.equal(res.from.seatId, A);
  assert.equal(res.from.year, 1919);
  assert.equal(res.from.ending.kind, 'retire');
  assert.equal(res.to.seatId, B);
  assert.equal(res.to.entryYear, 1919);
  assert.equal(res.to.bandId, 'EXT20');
  assert.equal(res.to.extension, '20c');
  assert.equal(res.edge.edgeId, 'edge.20c.a-b');
  // 新 state 可存读档/validateState
  const j = core.serializeGame(n);
  assert.equal(core.serializeGame(core.loadGame(j)), j);
  // changeSeat 同步别名：同一目标
  const res2 = core.changeSeat(s, { edgeId: 'edge.20c.a-b', content: bundle(B, 1919), canonical: CANON });
  assert.equal(res2.ok, true);
  assert.equal(res2.state.seatId, B);
  assert.equal(res2.state.extension, '20c');
  // 新席可继续推进（直到 2000）
  core.advanceYear(n, { years: 200 });
  assert.equal(n.currentYear, 2000);
  assert.equal(n.status, 'terminal');
  core.disableRules();
});

// 4) succeedToAsync：loader auto/ext20c/函数/Promise；loader 不可用/缺内容 → target_content_required；changeSeatAsync
test('W8 succeedToAsync：loader（auto/ext20c/function/Promise）加载目标 20c 内容；loader 不可用/缺包 → target_content_required（不造假）；changeSeatAsync 别名；自动/显式 ending 均可继任', async () => {
  core.disableRules();
  useExt();
  const s = await mk(A, 1914);
  core.declareEnding(s, { kind: 'collapse', reason: 'fixture 崩解', title: '甲席崩解' });
  core.advanceYear(s, { years: 5 }); // 1919
  // 无 loader → target_content_required + loader_unavailable
  let r = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'target_content_required');
  assert.equal(r.loaderStatus, 'loader_unavailable');
  assert.equal(r.extension, '20c');
  // 扩展 loader 返回 {ok:false,status:'missing'} → target_content_required + loader_missing
  core.setExtensionContentLoader(async ({ seatId }) => ({ ok: false, status: seatId === B ? 'missing' : 'missing' }));
  r = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'target_content_required');
  assert.equal(r.loaderStatus, 'loader_missing');
  // 扩展 loader 正常 → 成功（content 省略）
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => bundle(seatId, entryYear));
  r = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(r.ok, true);
  assert.equal(r.status, 'succeeded');
  assert.equal(r.state.seatId, B);
  assert.equal(r.state.extension, '20c');
  assert.equal(r.state.entryPeriod, 'X1919');
  assert.equal(r.state.world.terminalYear, 2000);
  assert.equal(r.state.meta.continuation.fromEnding.kind, 'collapse', '显式 ending 也可继任');
  assert.equal(r.state.meta.continuation.fromEnding.declaredBy, 'engine-end', '显式 declareEnding 的 declaredBy 如实保留');
  assert.equal(r.state.ending, null);
  // content:'auto' / 'ext20c' 也走 loader
  for (const c of ['auto', 'ext20c']) {
    const rr = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', content: c, canonical: CANON });
    assert.equal(rr.ok, true, `content:${c}`);
    assert.equal(rr.state.seatId, B);
  }
  // content 函数 / Promise
  let rf = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', content: async ({ seatId, entryYear, extension }) => { assert.equal(extension, '20c'); return bundle(seatId, entryYear); }, canonical: CANON });
  assert.equal(rf.ok, true);
  let rp = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', content: Promise.resolve(bundle(B, 1919)), canonical: CANON });
  assert.equal(rp.ok, true);
  // content 函数返回 {ok:false} → target_content_required
  const rnull = await core.succeedToAsync(s, { edgeId: 'edge.20c.a-b', content: async () => ({ ok: false, status: 'invalid' }), canonical: CANON });
  assert.equal(rnull.ok, false);
  assert.equal(rnull.reason, 'target_content_required');
  assert.equal(rnull.loaderStatus, 'loader_invalid');
  // changeSeatAsync 别名
  const rc = await core.changeSeatAsync(s, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(rc.ok, true);
  assert.equal(rc.state.seatId, B);
  // 自动 failure ending 后也可继任：在 A 局触发自动 ending，时间推到 1919 后继任
  useExt();
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => bundle(seatId, entryYear));
  const FC = { id: 'fc.w8.a', name: '甲席自动崩解', kind: 'collapse', appears_if: ['crisis'], yearsToTrigger: 1, consequences: { effects: [{ hook: 'set_flag', params: { key: 'fc.w8.flag', value: true } }] } };
  const s2 = await mk(A, 1914, { failures: [FC] });
  core.advanceYear(s2); // 1915 → 自动 ending
  assert.equal(s2.ending.auto, true);
  core.advanceYear(s2, { years: 4 }); // 1919（时间继续）
  assert.equal(s2.currentYear, 1919);
  const ra = await core.succeedToAsync(s2, { edgeId: 'edge.20c.a-b', canonical: CANON });
  assert.equal(ra.ok, true);
  assert.equal(ra.state.meta.continuation.fromEnding.auto, true, '自动 failure ending 也可继任，fromEnding 如实记录');
  assert.equal(ra.state.meta.continuation.fromEnding.failureConditionId, 'fc.w8.a');
  assert.equal(ra.state.ending, null);
  // succeedToAsync 对主盘 state 回落同步 canonical 路径（不改变主盘行为）
  const main = core.createGame({ seatId: 'seat.w8.main', entryYear: 1800, seed: 7, canonical: CANON });
  const rm = await core.succeedToAsync(main, { edgeId: 'edge.20c.a-b' });
  assert.equal(rm.ok, false);
  assert.notEqual(rm.reason, 'extension_not_loaded', '主盘继任仍走 canonical 路径，不读 20c 边');
  assert.ok(['seat_not_ended', 'canonical_not_loaded', 'successor_edges_absent'].includes(rm.reason), `主盘原因应来自 canonical 路径：${rm.reason}`);
  core.disableRules();
});

// 5) 真实 data：edges.js 5 条 + 真实 20c 席候选（german 1914 → 1919 weimar）；目标内容未落盘时 target_content_required
test('W8 真实 20c 边：ensureExtension(\'20c\') 合并 edges.js（≥5 条 EXT-SUC-*，from/to 均在 EXT20_SEATS）；真实 german 1914 席候选在 1919 前 future、1919 后可选；目标 weimar 未落盘 → target_content_required（落盘则成功）', async (t) => {
  core.disableRules();
  core.resetExtensions();
  let edgesMod = null;
  try {
    edgesMod = await import('../src/content/extension/20c/edges.js');
  } catch (e) {
    t.skip('20c edges.js 尚未落盘：' + (e && e.message));
    return;
  }
  const ext = await core.ensureExtension('20c');
  const declared = edgesMod.EXT20_SUCCESSOR_EDGES ?? [];
  assert.ok(ext.edges.length >= Math.min(5, declared.length), '扩展边应被归一化读入');
  assert.ok(ext.edges.length >= 5, `真实 20c 边应 ≥5 条（实际 ${ext.edges.length}）`);
  for (const e of ext.edges) {
    assert.ok(e.edgeId, 'edgeId');
    assert.ok(ext.seatById[e.fromSeatId], `边 ${e.edgeId} 的 from 应在 EXT20_SEATS 元数据中：${e.fromSeatId}`);
    assert.ok(ext.seatById[e.toSeatId], `边 ${e.edgeId} 的 to 应在 EXT20_SEATS 元数据中：${e.toSeatId}`);
    assert.equal(typeof e.year, 'number', `边 ${e.edgeId} 的 year 应为整数`);
    assert.equal(e.toType, 'seat');
  }
  const ids = ext.edges.map((e) => e.edgeId);
  for (const want of ['EXT-SUC-01', 'EXT-SUC-02', 'EXT-SUC-03', 'EXT-SUC-04']) {
    assert.ok(ids.some((x) => String(x).includes(want) || x === want), `真实边应含 ${want}`);
  }
  t.diagnostic(`real 20c edges: ${ext.edges.map((e) => `${e.edgeId}:${e.fromSeatId.split('.').pop()}→${e.toSeatId.split('.').pop()}@${e.year}`).join(' | ')}`);
  // 真实 german 1914 席候选
  const german = 'seat.20c.europe-mediterranean.german-empire-1914';
  let loader = null;
  try {
    loader = await import('../src/content/extension/20c/loader.js');
  } catch {
    loader = null;
  }
  let r = null;
  try {
    r = loader ? await loader.loadExtensionSeatContent(german, 1914) : null;
  } catch {
    r = null;
  }
  if (!r || !r.ok || !r.bundle) {
    t.diagnostic('真实 german 1914 包不可用：仅验证边元数据');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  const s = await core.createGameAsync({ seatId: german, entryYear: 1914, centuryExtension: true, seed: 1, content: r.bundle });
  let l = core.listSuccessorOptions(s);
  assert.equal(l.ok, true);
  assert.equal(l.extension, '20c');
  const ab = l.options.find((o) => o.edgeId === 'EXT-SUC-01');
  assert.ok(ab, 'german 席应有 EXT-SUC-01（→ weimar-1919）');
  assert.equal(ab.toSeatId, 'seat.20c.europe-mediterranean.weimar-1919');
  assert.equal(ab.year, 1919);
  assert.equal(ab.toName, ext.seatById[ab.toSeatId].name);
  assert.equal(ab.selectableNow, false);
  assert.ok(ab.reasons.includes('seat_not_ended'));
  assert.ok(ab.reasons.includes('edge_year_in_future'));
  // 退席 + 推进到 1919 → 可选
  core.retireSeat(s, { reason: 'fixture_real_retire' });
  core.advanceYear(s, { years: 5 });
  assert.equal(s.currentYear, 1919);
  l = core.listSuccessorOptions(s);
  const ab2 = l.options.find((o) => o.edgeId === 'EXT-SUC-01');
  assert.equal(ab2.selectableNow, true);
  assert.deepEqual(ab2.reasons, []);
  const plan = core.planSuccession(s, { edgeId: 'EXT-SUC-01' });
  assert.equal(plan.ok, true);
  assert.equal(plan.plan.toSeatId, 'seat.20c.europe-mediterranean.weimar-1919');
  assert.deepEqual(plan.plan.allowedEntryYears, [1919]);
  // 目标 weimar-1919 内容是否已落盘：未落盘 → target_content_required；已落盘 → 成功且新 state 字段正确
  const weimar = 'seat.20c.europe-mediterranean.weimar-1919';
  let wr = null;
  try {
    wr = loader ? await loader.loadExtensionSeatContent(weimar, 1919) : null;
  } catch {
    wr = null;
  }
  const res = await core.succeedToAsync(s, { edgeId: 'EXT-SUC-01', canonical: (await core.ensureCanonical()) });
  if (wr && wr.ok && wr.bundle) {
    assert.equal(res.ok, true, 'weimar 已落盘：真实 20c 继任应成功');
    assert.equal(res.state.seatId, weimar);
    assert.equal(res.state.extension, '20c');
    assert.equal(res.state.entryPeriod, 'X1919');
    assert.equal(res.state.world.terminalYear, 2000);
    assert.equal(res.state.meta.continuation.fromSeatId, german);
    assert.equal(res.state.meta.continuation.edgeId, 'EXT-SUC-01');
    assert.equal(res.state.ending, null);
    t.diagnostic(`real 20c succession succeeded: ${german} → ${weimar} (X1919, EXT20, 2000, edge EXT-SUC-01)`);
  } else {
    assert.equal(res.ok, false);
    assert.equal(res.reason, 'target_content_required', '目标 weimar 内容未落盘 → 不造假（target_content_required）');
    t.diagnostic(`real 20c succession target content not landed yet: ${res.reason} loaderStatus=${res.loaderStatus}`);
  }
  core.resetExtensions();
  core.disableRules();
});
