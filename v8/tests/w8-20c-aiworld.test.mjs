// 《执国》v8.1 W8 规则测试：20c AI 世界（20c 席位作 AI/玩家；同规则采纳→推进→自身 execution；auto ending 停手；快照/存读档/确定性）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w8-aiworld-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [
    { id: 'seat.w8.main', name: '主盘测试席', entryYear: 1800, entryOptions: [{ year: 1800 }, { year: 1850 }], areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
  ],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
  ERA_BANDS: [{ id: 'B5', name: '测试近档', startYear: 1800, endYear: 1900, periodYears: 10 }],
};
const A = 'seat.20c.test.a-1914';
const B = 'seat.20c.test.b-1919';
const SEATS = [
  { id: A, name: '甲 1914', entryYear: 1914, entryYears: [1914], entryPeriod: 'X1914', entryPeriods: ['X1914'], areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
  { id: B, name: '乙 1919', entryYear: 1919, entryYears: [1919], entryPeriod: 'X1919', entryPeriods: ['X1919'], areaId: 'OZ-01', subregionIds: ['SR-01-01'], status: 'seed' },
];
const EXT = {
  id: '20c', seats: SEATS,
  entryPeriods: [{ id: 'X1914', year: 1914 }, { id: 'X1919', year: 1919 }],
  bands: { id: 'EXT20', name: '20 世纪（扩展）', startYear: 1900, endYear: 2000, periodYears: 5, extension: true },
  terminalYear: 2000,
};
function useExt() {
  core.resetExtensions();
  return core.registerExtension(EXT);
}
function bundle20c(seatId, entryYear, opts = {}) {
  const meta = SEATS.find((s) => s.id === seatId);
  const objects = {
    conditions: { crisis: true, calm: false },
    actors: [{ id: 'actor.w8.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } }],
    venues: [{ id: 'venue.w8.hall', name: '议事厅' }],
    registers: opts.registers ?? [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    programs: [{ id: 'program.w8.x', name: '纲领X', goal_refs: ['goal.w8.x'] }],
    goalClusters: [{ id: 'goal.w8.x', claims: [{ goalId: 'goal.w8.x', statement: '仓储充实', test_state: 'untested' }] }],
    policyTemplates: [{
      id: 'policy.w8.ai', name: '仓储扩充实务', summary: 'fixture：可提 + 带 execution 的政策模板', program_refs: ['program.w8.x'],
      executors: ['actor.w8.clerks'], burden_bearers: ['小农'], distortion_risks: ['走样'],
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
function mainBundle() {
  return {
    seat: { id: 'seat.w8.main', name: '主盘测试席', entry_year: 1800 },
    dossier: { id: 'dossier.w8.main' },
    objects: {
      conditions: { crisis: true, calm: false },
      actors: [{ id: 'actor.w8.main', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } }],
      registers: [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    },
  };
}
const grain = (state) => state.registers['OZ-01'].grain.value;

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
});

// 1) 同步 initializeWorld 20c AI-only（bundle；无需先注册扩展）
test('W8 20c AI 世界（同步）：initializeWorld ai=[20c bundle] → active/extension 20c/entryPeriod X1914/terminalYear 2000；state 规则启用；snapshot 含 extension/centuryExtension/entryPeriod/terminalYear', () => {
  core.disableRules();
  core.resetExtensions();
  const world = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914) }], seed: 7, canonical: CANON });
  assert.equal(world.player, null);
  assert.equal(world.polities.length, 1);
  const e = world.polities[0];
  assert.equal(e.role, 'ai');
  assert.equal(e.status, 'active');
  assert.equal(e.reason, null);
  assert.equal(e.seatId, A);
  assert.equal(e.seatName, '甲 1914');
  assert.equal(e.entryYear, 1914);
  assert.equal(e.extension, '20c');
  assert.equal(e.centuryExtension, true);
  assert.equal(e.entryPeriod, 'X1914');
  assert.equal(e.terminalYear, 2000);
  assert.ok(e.state);
  assert.equal(e.state.extension, '20c');
  assert.equal(e.state.centuryExtension, true);
  assert.equal(e.state.entryPeriod, 'X1914');
  assert.equal(e.state.world.terminalYear, 2000);
  assert.equal(e.state.terminalYear, 2000);
  assert.equal(e.state.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(e.state.time.bandId, 'EXT20');
  assert.equal(e.state.rules?.enabled, true);
  assert.equal(e.state.meta.content.counts.policyTemplates, 1);
  assert.equal(world.heuristic, 'w4-ai-1');
  const snap = core.snapshotWorld(world);
  assert.equal(snap.polities[0].summary.seatId, A);
  assert.equal(snap.polities[0].summary.extension, '20c');
  assert.equal(snap.polities[0].summary.centuryExtension, true);
  assert.equal(snap.polities[0].summary.entryPeriod, 'X1914');
  assert.equal(snap.polities[0].summary.entryYear, 1914);
  assert.equal(snap.polities[0].summary.terminalYear, 2000);
  assert.equal(snap.polities[0].summary.bandId, 'EXT20');
  core.disableRules();
});

// 2) runAiWorldStep 20c AI：可提模板→采纳带 execution 模板→advanceYear→自身 execution 记录与领域量
test('W8 runAiWorldStep 20c AI：aiScoreAvailableProposals→aiDecide 采纳带 execution 模板（clauseId）→advanceYear→execution fulfilled + 领域量变化；步骤/计数/日志可追溯', () => {
  core.disableRules();
  useExt();
  const world = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914) }], seed: 7, canonical: CANON });
  const entry = world.polities[0];
  const st = entry.state;
  const scored = core.aiScoreAvailableProposals(st);
  assert.equal(scored.availableCount, 1);
  assert.equal(scored.scored[0].templateRef, 'policy.w8.ai');
  assert.equal(scored.scored[0].components.execution_block === 'yes' || scored.scored[0].reasons.includes('execution_block:yes'), true, '候选模板带 execution');
  const before = grain(st);
  const step1 = core.runAiWorldStep(world, { years: 1 });
  const p1 = step1.step.processed[0];
  assert.equal(p1.passed, false);
  assert.equal(p1.decisions.length, 1);
  const d = p1.decisions[0];
  assert.equal(d.kind, 'adopt_policy');
  assert.equal(d.templateRef, 'policy.w8.ai');
  assert.equal(d.result, 'adopted');
  assert.equal(d.clauseId, 'clause.policy.w8.ai');
  assert.equal(p1.fromYear, 1914);
  assert.equal(p1.toYear, 1915);
  assert.equal(st.currentYear, 1915);
  assert.equal(st.time.bandId, 'EXT20');
  assert.equal(Object.keys(st.policies.clauses).length, 1, '20c AI 条款进入在行');
  // 再推一步（系统年轮里 execution 阶段对在行模板执行；同规则）
  const step2 = core.runAiWorldStep(world, { years: 1 });
  assert.equal(step2.step.processed[0].fromYear, 1915);
  assert.equal(step2.step.processed[0].toYear, 1916);
  const execs = st.tickLog.filter((x) => x.kind === 'execution');
  assert.ok(execs.length >= 1, '20c AI state 应有 execution tickLog');
  const rec = execs.flatMap((x) => x.records || []).find((r) => r.targetType === 'clause' && r.targetId === 'clause.policy.w8.ai');
  assert.ok(rec, 'adopted 20c clause 应出现在 execution 记录');
  assert.equal(rec.status, 'fulfilled');
  assert.ok(Array.isArray(rec.flows) && rec.flows.length >= 1 && rec.flows[0].ok === true);
  assert.equal(rec.flows[0].register, 'grain');
  assert.equal(rec.flows[0].op, 'add');
  assert.ok(grain(st) > before, `领域量应真实变化（${before} → ${grain(st)}）`);
  assert.equal(st.policyProposals ? Object.values(st.policyProposals).some((p) => p.templateRef === 'policy.w8.ai' && p.status === 'adopted') : true, true);
  assert.ok(entry.aiLog.length === 2);
  assert.equal(world.counters.aiSteps, 2);
  assert.ok(world.counters.policiesAdopted >= 1);
  assert.ok(world.log.some((l) => l.kind === 'ai_step' && l.seatId === A));
  assert.ok(st.log.some((l) => l.kind === 'ai_decision' && l.passed === false));
  // 玩家不在场：playerTouched false
  assert.equal(step1.step.playerTouched, false);
  core.disableRules();
});

// 3) 20c AI 自动 ending：autoEnding 记录 + seat_ended 停手 + 时间继续
test('W8 20c AI auto ending：failureConditions 触发→autoEnded/ai_auto_ending/counters.autoEndings；后续 pass seat_ended 不再出招；时间继续；snapshot 显示 ending', () => {
  core.disableRules();
  useExt();
  const FC = { id: 'fc.w8.ai', name: '甲席自动崩解', kind: 'collapse', appears_if: ['crisis'], yearsToTrigger: 1, consequences: { effects: [{ hook: 'set_flag', params: { key: 'fc.w8.ai.flag', value: true } }] } };
  const world = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914, { failures: [FC] }) }], seed: 7, canonical: CANON });
  const entry = world.polities[0];
  const st = entry.state;
  const step1 = core.runAiWorldStep(world, { years: 1 });
  const p1 = step1.step.processed[0];
  assert.equal(p1.autoEnded, true);
  assert.equal(p1.autoEnding.failureConditionId, 'fc.w8.ai');
  assert.equal(p1.autoEnding.failureKind, 'collapse');
  assert.equal(p1.autoEnding.triggeredYear, 1915);
  assert.equal(st.ending.auto, true);
  assert.equal(st.ending.failureConditionId, 'fc.w8.ai');
  assert.equal(st.extension, '20c');
  assert.equal(st.entryPeriod, 'X1914');
  assert.equal(world.counters.autoEndings, 1);
  assert.ok(world.log.some((l) => l.kind === 'ai_auto_ending' && l.seatId === A && l.failureConditionId === 'fc.w8.ai'));
  assert.equal(st.flags['fc.w8.ai.flag'], true);
  const step2 = core.runAiWorldStep(world, { years: 1 });
  const p2 = step2.step.processed[0];
  assert.equal(p2.passed, true);
  assert.equal(p2.passReason, 'seat_ended');
  assert.deepEqual(p2.decisions, []);
  assert.deepEqual(p2.responses, []);
  assert.equal(p2.fromYear, 1915);
  assert.equal(p2.toYear, 1916, 'AI 已 ending → 不再出招，但时间继续推进');
  assert.equal(st.currentYear, 1916);
  assert.equal(st.ending.triggeredYear, 1915, 'ending 不被覆盖');
  assert.equal(st.tickLog.filter((x) => x.kind === 'ending').length, 1);
  assert.equal(world.counters.autoEndings, 1);
  const snap = core.snapshotWorld(world);
  assert.equal(snap.polities[0].summary.ending.auto, true);
  assert.equal(snap.polities[0].summary.ending.failureConditionId, 'fc.w8.ai');
  assert.equal(snap.polities[0].summary.extension, '20c');
  assert.equal(snap.polities[0].summary.terminalYear, 2000);
  core.disableRules();
});

// 4) 混合世界：玩家 20c + 主盘 AI；玩家不被 AI 步触碰；snapshot/save/load 保留 20c 玩家
test('W8 混合世界：玩家=20c state、AI=主盘席；runAiWorldStep 只推进 AI（playerTouched:false，20c 玩家逐字节不变）；snapshot/serializeWorld/loadWorld 保留玩家 extension/entryPeriod/EXT20/2000', async () => {
  core.disableRules();
  useExt();
  const player = await core.createGameAsync({ seatId: A, entryYear: 1914, centuryExtension: true, seed: 7, canonical: CANON, content: bundle20c(A, 1914) });
  const pBefore = core.serializeGame(player);
  const world = core.initializeWorld({ player, ai: [{ seatId: 'seat.w8.main', entryYear: 1800, content: mainBundle() }], seed: 7, canonical: CANON });
  assert.equal(world.player, player, '传入的 20c state 直接作为玩家');
  assert.equal(world.player.extension, '20c');
  const ai = world.polities[0];
  assert.equal(ai.status, 'active');
  assert.equal(ai.extension, undefined, '主盘 AI 不标 20c');
  assert.equal(ai.state.extension, undefined);
  const step = core.runAiWorldStep(world, { years: 1 });
  assert.equal(step.step.playerTouched, false);
  assert.equal(core.serializeGame(world.player), pBefore, '20c 玩家 state 在 AI 步后逐字节不变');
  assert.equal(world.player.currentYear, 1914);
  assert.equal(ai.state.currentYear, 1801);
  const snap = core.snapshotWorld(world);
  assert.equal(snap.player.summary.extension, '20c');
  assert.equal(snap.player.summary.entryPeriod, 'X1914');
  assert.equal(snap.player.summary.centuryExtension, true);
  assert.equal(snap.player.summary.terminalYear, 2000);
  assert.equal(snap.player.summary.bandId, 'EXT20');
  const json = core.serializeWorld(world);
  const back = core.loadWorld(json);
  assert.equal(core.serializeWorld(back), json, '混合世界存档往返一致');
  assert.equal(back.player.extension, '20c');
  assert.equal(back.player.centuryExtension, true);
  assert.equal(back.player.entryPeriod, 'X1914');
  assert.equal(back.player.world.terminalYear, 2000);
  assert.equal(back.player.bands.some((b) => b.id === 'EXT20'), true);
  assert.equal(back.player.seatId, A);
  assert.equal(back.polities[0].seatId, 'seat.w8.main');
  // 20c 玩家自身仍可 normal 推进到 2000
  core.advanceYear(player, { years: 200 });
  assert.equal(player.currentYear, 2000);
  assert.equal(player.status, 'terminal');
  core.disableRules();
});

// 5) 无内容 / 异步 loader / 未知席 / 不造假
test('W8 20c AI 无内容：未知 20c 席→no_content seat_not_in_extension；未传 content→no_content_provided；同步 auto→content_not_loaded；异步 auto+扩展 loader→active；异步无 loader→no_content（不造假）；skipped 计数', async () => {
  core.disableRules();
  useExt();
  // 未知 20c 席
  let w = core.initializeWorld({ ai: [{ seatId: 'seat.20c.test.ghost-1999', content: bundle20c(A, 1914) }], seed: 7, canonical: CANON });
  assert.equal(w.polities[0].status, 'no_content');
  assert.equal(w.polities[0].reason, 'seat_not_in_extension');
  assert.equal(w.polities[0].state, null);
  // 已知 20c 席未传 content
  w = core.initializeWorld({ ai: [{ seatId: A }], seed: 7, canonical: CANON });
  assert.equal(w.polities[0].status, 'no_content');
  assert.equal(w.polities[0].reason, 'no_content_provided');
  // 同步 initializeWorld 传 'auto' → content_not_loaded（不造假）
  w = core.initializeWorld({ ai: [{ seatId: A, content: 'auto' }], seed: 7, canonical: CANON });
  assert.equal(w.polities[0].status, 'no_content');
  assert.equal(w.polities[0].reason, 'content_not_loaded');
  // 未注册扩展 + bundle 窥视 → 仍可 active（sync 20c 识别）
  core.resetExtensions();
  w = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914) }], seed: 7, canonical: CANON });
  assert.equal(w.polities[0].status, 'active');
  assert.equal(w.polities[0].extension, '20c');
  // 异步 auto + 扩展 loader → active
  useExt();
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => bundle20c(seatId, entryYear));
  let wa = await core.initializeWorldAsync({ ai: [{ seatId: A, content: 'auto' }], seed: 7, canonical: CANON });
  assert.equal(wa.polities[0].status, 'active');
  assert.equal(wa.polities[0].extension, '20c');
  assert.equal(wa.polities[0].entryStateReason ?? undefined, undefined);
  assert.equal(wa.polities[0].state.extension, '20c');
  assert.equal(wa.polities[0].state.entryPeriod, 'X1914');
  // 异步 auto 无 loader → no_content（loader_unavailable），skipped 记录不造假
  core.setExtensionContentLoader(null);
  core.setContentLoader(null);
  useExt();
  wa = await core.initializeWorldAsync({ ai: [{ seatId: A, content: 'auto' }], seed: 7, canonical: CANON });
  assert.equal(wa.polities[0].status, 'no_content');
  assert.equal(wa.polities[0].state, null);
  assert.ok(typeof wa.polities[0].reason === 'string' && wa.polities[0].reason.length > 0);
  assert.equal(wa.polities[0].reason, 'loader_unavailable');
  const st = core.runAiWorldStep(wa, { years: 1 });
  assert.equal(st.step.processed.length, 0);
  assert.equal(st.step.skipped.length, 1);
  assert.equal(st.step.skipped[0].seatId, A);
  assert.equal(st.step.skipped[0].status, 'no_content');
  assert.equal(wa.counters.skipped, 1);
  assert.equal(wa.counters.aiSteps, 0);
  assert.equal(st.step.playerTouched, false);
  // 异步 loader 返回 {ok:false,status:'missing'} → no_content + loader_missing
  useExt();
  core.setExtensionContentLoader(async () => ({ ok: false, status: 'missing' }));
  wa = await core.initializeWorldAsync({ ai: [{ seatId: A, content: 'auto' }], seed: 7, canonical: CANON });
  assert.equal(wa.polities[0].status, 'no_content');
  assert.equal(wa.polities[0].reason, 'loader_missing');
  core.setExtensionContentLoader(null);
  core.disableRules();
});

// 6) 确定性 / 存读档
test('W8 20c AI 世界确定性：同 seed 同内容同步数 → serializeWorld 逐字节一致、决策相同；换 seed 决策相同但存档不同；存读档往返一致（20c AI 保留 extension）', () => {
  core.disableRules();
  useExt();
  const run = (seed) => {
    const w = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914) }], seed, canonical: CANON });
    const s1 = core.runAiWorldStep(w, { years: 1 });
    const s2 = core.runAiWorldStep(w, { years: 1 });
    return { w, s1, s2 };
  };
  const r1 = run(7);
  const r2 = run(7);
  assert.equal(core.serializeWorld(r1.w), core.serializeWorld(r2.w), '同 seed 同步数 → 逐字节一致');
  assert.deepEqual(r1.s1.step.processed[0].decisions.map((d) => [d.kind, d.templateRef, d.result, d.clauseId]), r2.s1.step.processed[0].decisions.map((d) => [d.kind, d.templateRef, d.result, d.clauseId]));
  const r3 = run(99);
  assert.deepEqual(r3.s1.step.processed[0].decisions.map((d) => [d.kind, d.templateRef, d.result]), r1.s1.step.processed[0].decisions.map((d) => [d.kind, d.templateRef, d.result]), '换 seed 结构决策不变');
  assert.notEqual(core.serializeWorld(r3.w), core.serializeWorld(r1.w), '换 seed 存档不同（rng 种子）');
  assert.equal(r1.w.polities[0].state.rng.draws, 0, 'AI 20c 结构阶段不掷骰');
  const j = core.serializeWorld(r1.w);
  const back = core.loadWorld(j);
  assert.equal(core.serializeWorld(back), j, '世界存读档往返一致');
  assert.equal(back.polities[0].extension, '20c');
  assert.equal(back.polities[0].entryPeriod, 'X1914');
  assert.equal(back.polities[0].terminalYear, 2000);
  assert.equal(back.polities[0].state.extension, '20c');
  assert.equal(back.polities[0].state.entryPeriod, 'X1914');
  assert.equal(back.polities[0].state.world.terminalYear, 2000);
  assert.equal(back.polities[0].state.bands.some((b) => b.id === 'EXT20'), true);
  // 读档续跑 = 连续运行
  const g1 = core.initializeWorld({ ai: [{ seatId: A, entryYear: 1914, content: bundle20c(A, 1914) }], seed: 7, canonical: CANON });
  core.runAiWorldStep(g1, { years: 1 });
  const jMid = core.serializeWorld(g1);
  const g2 = core.loadWorld(jMid);
  core.runAiWorldStep(g1, { years: 1 });
  core.runAiWorldStep(g2, { years: 1 });
  assert.equal(core.serializeWorld(g2), core.serializeWorld(g1), '读档续跑与连续运行逐字节一致');
  core.disableRules();
});

// 7) 真实 20c AI 世界：german-1914 真实包（auto loader）→ active → 采纳带 execution 模板 → 自身 execution
test('W8 真实 20c AI 世界（若真实种子已落盘）：initializeWorldAsync ai=[german-1914 content:auto] → active/extension 20c/X1914/2000 → 首步采纳带 execution 模板 → 次年 execution fulfilled + 领域量变化；snapshot/save/load 保留', async (t) => {
  core.disableRules();
  core.resetExtensions();
  let manifest = null;
  try {
    manifest = await import('../src/content/extension/20c/manifest.js');
  } catch (e) {
    t.skip('20c manifest 不可用：' + (e && e.message));
    return;
  }
  let ext = null;
  try {
    ext = await core.ensureExtension('20c');
  } catch (e) {
    t.skip('20c 扩展不可用：' + (e && e.message));
    core.resetExtensions();
    return;
  }
  const german = 'seat.20c.europe-mediterranean.german-empire-1914';
  let canon = null;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    canon = null;
  }
  let loader = null;
  try {
    loader = await import('../src/content/extension/20c/loader.js');
  } catch {
    loader = null;
  }
  let probe = null;
  try {
    probe = loader ? await loader.loadExtensionSeatContent(german, 1914) : null;
  } catch {
    probe = null;
  }
  if (!probe || !probe.ok || !probe.bundle) {
    t.skip('german-1914 真实 20c 包尚未落盘（或 loader 不可用）：真实 20c AI 用例暂不运行；夹具用例已覆盖');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  const world = await core.initializeWorldAsync({ ai: [{ seatId: german, entryYear: 1914, content: 'auto' }], seed: 7, ...(canon ? { canonical: canon } : {}) });
  const entry = world.polities[0];
  assert.equal(entry.status, 'active');
  assert.equal(entry.extension, '20c');
  assert.equal(entry.entryPeriod, 'X1914');
  assert.equal(entry.terminalYear, 2000);
  assert.equal(entry.state.extension, '20c');
  assert.equal(entry.state.world.terminalYear, 2000);
  assert.equal(entry.state.rules?.enabled, true);
  assert.equal(entry.state.entryPeriod, 'X1914');
  const st = entry.state;
  const scored = core.aiScoreAvailableProposals(st);
  assert.ok(scored.availableCount >= 1, '真实 20c 席应有可提模板');
  t.diagnostic(`real 20c AI german-1914: available=${scored.availableCount} scored=${scored.scored.map((x) => `${x.templateRef}:${x.score}(${x.reasons.join('|')})`).join(' ; ')}`);
  const beforeRegs = JSON.stringify(st.registers);
  const step1 = core.runAiWorldStep(world, { years: 1 });
  const p1 = step1.step.processed[0];
  assert.equal(p1.fromYear, 1914);
  assert.equal(p1.toYear, 1915);
  assert.equal(st.currentYear, 1915);
  const adopted = p1.decisions.find((d) => d.result === 'adopted');
  assert.ok(adopted, '真实 20c AI 首步应采纳一个可行模板');
  assert.ok(adopted.clauseId, '采纳应生成 clauseId');
  assert.equal(Object.keys(st.policies.clauses).includes(adopted.clauseId), true);
  // 次年（或同一 advancYear 内）execution 阶段应履行该 clause 并改领域量
  core.runAiWorldStep(world, { years: 1 });
  const execs = st.tickLog.filter((x) => x.kind === 'execution');
  const rec = execs.flatMap((x) => x.records || []).find((r) => r.targetType === 'clause' && r.targetId === adopted.clauseId);
  assert.ok(rec, `真实 20c AI 采纳的 clause（${adopted.clauseId}）应出现在 execution 记录`);
  assert.equal(rec.status, 'fulfilled', '带 execution 的采纳模板应在 20c AI 局真实履行');
  assert.ok(Array.isArray(rec.flows) && rec.flows.length >= 1 && rec.flows.every((f) => f.ok === true), '真实 flows 应成功应用');
  assert.notEqual(JSON.stringify(st.registers), beforeRegs, '领域量应真实变化');
  assert.ok(entry.aiLog.length >= 2);
  t.diagnostic(`real 20c AI german-1914: adopted=${adopted.templateRef} clause=${adopted.clauseId} execStatus=${rec.status} flows=${JSON.stringify(rec.flows)}`);
  const snap = core.snapshotWorld(world);
  assert.equal(snap.polities[0].summary.extension, '20c');
  assert.equal(snap.polities[0].summary.entryPeriod, 'X1914');
  assert.equal(snap.polities[0].summary.terminalYear, 2000);
  assert.equal(snap.polities[0].summary.centuryExtension, true);
  const j = core.serializeWorld(world);
  const back = core.loadWorld(j);
  assert.equal(core.serializeWorld(back), j);
  assert.equal(back.polities[0].state.extension, '20c');
  assert.equal(back.polities[0].state.entryPeriod, 'X1914');
  assert.equal(back.polities[0].state.world.terminalYear, 2000);
  assert.equal(back.polities[0].extension, '20c');
  core.resetExtensions();
  core.disableRules();
});
