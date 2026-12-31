// 《执国》v8.1 W4 规则 v4 测试：AI 世界 v1（同规则 AI 政体、可复核启发式、同 seed 确定性、无 content 跳过、世界存读档/快照）。
// 内联夹具（seat.w4.p/a/b/c）+ 真实 pack 集成（玩家 qin-han；AI joseon、byzantium；shang-zhou 无 content → no_content）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w4-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [
    { id: 'seat.w4.p', name: '玩家席', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
    { id: 'seat.w4.a', name: 'AI甲', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
    { id: 'seat.w4.b', name: 'AI乙', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
    { id: 'seat.w4.c', name: 'AI丙', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
  ],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
};

/**
 * 席位内容夹具：kind='ai'（可行模板 aligned(纲领链接/执行/承担者) + unaligned + 可生成候选思潮）、
 * kind='blocked'（只有不可行模板）、kind='player'（无模板）。
 */
function makePack(seatId, opts = {}) {
  const kind = opts.kind ?? 'ai';
  const actor = `actor.${seatId}.clerks`;
  const objects = {
    conditions: { ok_cond: true, blocked_cond: false },
    actors: [
      { id: actor, name: `${seatId}书吏`, position: { region: 'OZ-01', role: 'intermediary_executor' } },
      { id: `actor.${seatId}.people`, name: `${seatId}民`, position: { region: 'OZ-01', role: 'producer' } },
    ],
    venues: [{ id: 'venue.court', name: '朝议堂' }],
    traditions: [{ id: `tradition.${seatId}`, local_name: '农本', status: { state: '官学', evidence: 'fixture' }, carriers: ['书吏'], sources: [{ title: 'fixture' }] }],
    currents: [
      { id: `current.${seatId}.base`, local_name: '律令秩序', appears_if: ['ok_cond'], sources: [{ title: 'fixture' }], context: { region: 'OZ-01' }, carriers: [actor], status: { state: '官方', evidence: 'fixture' } },
    ],
    programs: [
      { program_id: `program.${seatId}`, emic_name: '重农强兵纲领', goals: ['富国', '强兵'], evidence_refs: ['ev.program'], source_current_refs: [], supporters: [actor], burden_bearers: ['民'], opponents: [] },
    ],
    goalClusters: [
      {
        id: `goal_cluster.${seatId}`,
        seat_ref: seatId,
        claims: [
          { goalId: `goal.${seatId}.g1`, statement: '富国', promise: '仓廪实', genealogy: { program_refs: [`program.${seatId}`] }, supporters: [actor], payers: ['民'], opponents: [], criteria: ['ok_cond'], test_state: '未检验' },
          { goalId: `goal.${seatId}.g2`, statement: '强兵', promise: '兵可用', genealogy: { program_refs: [`program.${seatId}`] }, supporters: [actor], payers: ['民'], opponents: [], criteria: ['blocked_cond'], test_state: '未检验' },
        ],
      },
    ],
    facts: [{ id: `fact.${seatId}`, fact_key: 'fact.ok', statement: '垦田在册', domain: '农', aspect: '地', magnitude: { value: 10, unit: '顷' } }],
    registers: [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    flows: [{ id: `flow.${seatId}`, region: 'OZ-01', register: 'grain', op: 'add', value: 1, unit: '石', requires: ['ok_cond'] }],
  };
  if (kind === 'ai') {
    objects.currentCandidates = [
      { id: `current.${seatId}.new`, local_name: '新学—变法', context: { region: 'OZ-01' }, appears_if: ['ok_cond'], cannot_if: [], sources: [{ title: 'fixture' }], carriers: [actor], claims: { authority: '以变法自强为名', obligation: '课农桑' } },
    ];
    objects.policyTemplates = [
      {
        id: `policy.${seatId}.aligned`, name: '修渠—垦田', domain: 'infrastructure', executors: [actor], program_refs: [`program.${seatId}`], conditions: ['ok_cond'],
        applies_if: { regions: ['OZ-01'], era_bands: ['B2'], years: [-230, -180] },
        payments: { who_pays: ['民'], who_benefits: ['仓廪'], unaccounted: [] },
        execution: { executor: actor, requires: ['ok_cond'], delayYears: 0, durationYears: 2, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 10, unit: '石' }] },
        evidence_refs: ['ev.tpl.aligned'],
      },
      {
        id: `policy.${seatId}.unaligned`, name: '置驿—通商', domain: 'trade', executors: [actor], conditions: ['ok_cond'],
        execution: { executor: actor, requires: ['ok_cond'], delayYears: 0, durationYears: 1, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 1, unit: '石' }] },
        evidence_refs: ['ev.tpl.unaligned'],
      },
    ];
  } else if (kind === 'blocked') {
    objects.policyTemplates = [
      { id: `policy.${seatId}.blocked`, name: '不可行之令', conditions: ['blocked_cond'], executors: [actor], execution: { executor: actor, requires: ['blocked_cond'], durationYears: 1, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' }] } },
    ];
  }
  return { seat: { id: seatId, name: seatId, entry_year: -221 }, dossier: { id: `dossier.${seatId}` }, objects };
}

const PACK_P = makePack('seat.w4.p', { kind: 'player' });
const PACK_A = makePack('seat.w4.a', { kind: 'ai' });
const PACK_B = makePack('seat.w4.b', { kind: 'blocked' });
const PACK_C = makePack('seat.w4.c', { kind: 'player' });

function mkState(seatId, pack) {
  return core.createGame({ seatId, canonical: CANON, seed: 7, content: pack });
}
function mkWorld(opts = {}) {
  return core.initializeWorld({
    player: opts.player !== undefined ? opts.player : mkState('seat.w4.p', PACK_P),
    ai: opts.ai ?? [
      { seatId: 'seat.w4.a', content: PACK_A },
      { seatId: 'seat.w4.b', content: PACK_B },
      { seatId: 'seat.w4.c' }, // 无 content → no_content
    ],
    seed: 7,
    canonical: CANON,
    ...opts.extra,
  });
}
const getAi = (world, seatId) => world.polities.find((p) => p.seatId === seatId);

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

test('W4 initializeWorld：玩家 state + AI 政体独立初始化（同规则）；无 content/未知席 → no_content 不造假', () => {
  core.disableRules();
  const player = mkState('seat.w4.p', PACK_P);
  const world = core.initializeWorld({
    player,
    ai: [
      { seatId: 'seat.w4.a', content: PACK_A },
      { seatId: 'seat.w4.b', content: PACK_B },
      { seatId: 'seat.w4.c' },
      { seatId: 'seat.w4.unknown' },
      { seatId: 'seat.w4.a', id: 'ai-dup', content: 'auto' },
    ],
    seed: 7,
    canonical: CANON,
  });
  assert.equal(world.format, 'zhiguo-world');
  assert.equal(world.worldVersion, 1);
  assert.equal(world.heuristic, 'w4-ai-1');
  assert.equal(world.seed, 7);
  assert.equal(world.worldMode, 'historical_mixed');
  assert.equal(world.player, player, '传入的玩家 state 应原样作为 world.player（不被复制/改动）');
  assert.equal(world.polities.length, 5);
  const a = getAi(world, 'seat.w4.a');
  const b = getAi(world, 'seat.w4.b');
  const c = getAi(world, 'seat.w4.c');
  const unk = world.polities.find((p) => p.seatId === 'seat.w4.unknown');
  const autoNoLoader = world.polities.find((p) => p.id === 'ai-dup');
  assert.equal(a.status, 'active');
  assert.equal(a.role, 'ai');
  assert.equal(a.entryYear, -221);
  assert.equal(a.state.seatId, 'seat.w4.a');
  assert.notEqual(a.state, player, 'AI state 与玩家 state 相互独立');
  assert.notEqual(a.state, b.state);
  assert.equal(a.state.rules?.enabled, true);
  assert.equal(a.state.meta.content.counts.actors, 2);
  assert.equal(a.state.actors[`actor.seat.w4.a.clerks`].name, 'seat.w4.a书吏');
  assert.equal(a.state.registers['OZ-01'].grain.value, 100);
  assert.equal(b.status, 'active');
  assert.equal(b.state.seatId, 'seat.w4.b');
  // 无 content → no_content + reason，state null（不造假）
  assert.equal(c.status, 'no_content');
  assert.equal(c.state, null);
  assert.equal(c.reason, 'no_content_provided');
  assert.equal(unk.status, 'no_content');
  assert.equal(unk.state, null);
  assert.equal(unk.reason, 'seat_not_in_canonical');
  assert.equal(autoNoLoader.status, 'no_content');
  assert.equal(autoNoLoader.reason, 'content_not_loaded');
  // world 结构
  assert.ok(Array.isArray(world.log) && world.log.some((l) => l.kind === 'world_initialized'));
  assert.equal(world.counters.aiSteps, 0);
  assert.equal(world.lastStep, null);
  assert.equal(core.validateWorld(world), true);
  // 无 player（AI-only world）也可
  const w2 = core.initializeWorld({ ai: [{ seatId: 'seat.w4.b', content: PACK_B }], seed: 3, canonical: CANON });
  assert.equal(w2.player, null);
  assert.equal(w2.seed, 3);
  // 错误：player.content 为函数（同步入口）
  assert.throws(() => core.initializeWorld({ player: { seatId: 'seat.w4.p', content: () => PACK_P }, seed: 1, canonical: CANON }), (e) => e.code === 'E_CONTENT_ASYNC');
  core.disableRules();
});

test('W4 启发式：aiScoreAvailableProposals 分数/组成/理由可复核；aiDecide 选纲领一致且可执行者，采纳后重评；minScore/weights 可覆盖；无可行 → 保守 pass', () => {
  core.disableRules();
  const s = mkState('seat.w4.a', PACK_A);
  const scored = core.aiScoreAvailableProposals(s);
  assert.equal(scored.heuristic, 'w4-ai-1');
  assert.equal(scored.availableCount, 2);
  assert.equal(scored.scored.length, 2);
  const [first, second] = scored.scored;
  assert.equal(first.templateRef, 'policy.seat.w4.a.aligned');
  assert.equal(second.templateRef, 'policy.seat.w4.a.unaligned');
  // aligned: goal_alignment 3（富国/强兵两个 claim 的 program_refs 与模板 program_refs 相交；needsAttention 均真）
  // + executors_present 1 + programme_tied 1 - burden_bearers 0.5 = 4.5
  assert.equal(first.components.goal_alignment, 6); // 两个 claim（g1、g2）都 needsAttention 且 program 相交
  assert.equal(first.alignedClaims.length, 2);
  assert.equal(first.components.executors_present, 1);
  assert.equal(first.components.programme_tied, 1);
  assert.equal(first.components.burden_bearers, -0.5);
  assert.equal(first.components.distortion_flags, 0);
  assert.equal(first.score, 7.5); // 6 + 1 + 1 - 0.5
  assert.ok(first.reasons.some((r) => r.startsWith('goal_alignment:2')));
  assert.ok(first.reasons.includes('execution_block:yes'));
  // unaligned: 无 program_refs、无 payments → 只有 executors +1
  assert.equal(second.components.goal_alignment, 0);
  assert.equal(second.components.executors_present, 1);
  assert.equal(second.components.programme_tied, 0);
  assert.equal(second.components.burden_bearers, 0);
  assert.equal(second.score, 1);
  assert.ok(second.reasons.includes('programme_tied:no'));
  // 只读：评分不改 state
  const before = core.serializeGame(s);
  core.aiScoreAvailableProposals(s);
  assert.equal(core.serializeGame(s), before);
  // 决策 1：选 aligned（最高分），写真实 clause
  const d1 = core.aiDecide(s);
  assert.equal(d1.heuristic, 'w4-ai-1');
  assert.equal(d1.pass, false);
  assert.equal(d1.decisions.length, 1);
  assert.equal(d1.decisions[0].kind, 'adopt_policy');
  assert.equal(d1.decisions[0].templateRef, 'policy.seat.w4.a.aligned');
  assert.equal(d1.decisions[0].result, 'adopted');
  assert.equal(d1.decisions[0].clauseId, 'clause.policy.seat.w4.a.aligned');
  assert.equal(d1.decisions[0].score, 7.5);
  assert.deepEqual(d1.decisions[0].components, first.components);
  assert.ok(Array.isArray(d1.candidates) && d1.candidates.length === 2);
  assert.equal(s.policies.clauses['clause.policy.seat.w4.a.aligned'].status, 'in_force');
  assert.equal(s.policyProposals[d1.decisions[0].proposalId ?? Object.keys(s.policyProposals)[0]].templateRef, 'policy.seat.w4.a.aligned');
  assert.ok(s.log.some((l) => l.kind === 'ai_decision' && l.heuristic === 'w4-ai-1' && l.passed === false));
  // 决策 2：aligned 已在行 → 只剩 unaligned（1 ≥ 0）→ 采纳
  const d2 = core.aiDecide(s);
  assert.equal(d2.pass, false);
  assert.equal(d2.decisions[0].templateRef, 'policy.seat.w4.a.unaligned');
  assert.equal(d2.decisions[0].result, 'adopted');
  assert.equal(d2.candidates.length, 1);
  // 决策 3：无可提 → 保守 pass + 理由
  const d3 = core.aiDecide(s);
  assert.equal(d3.pass, true);
  assert.equal(d3.passReason, 'no_available_policy');
  assert.equal(d3.decisions.length, 0);
  assert.equal(d3.candidates.length, 0);
  assert.ok(s.log.some((l) => l.kind === 'ai_decision' && l.passed === true && l.passReason === 'no_available_policy'));
  // 阈值覆盖：minScore 高于所有分数 → pass（no_candidate_reached_min_score）
  const s2 = mkState('seat.w4.a', PACK_A);
  const dHigh = core.aiDecide(s2, { minScore: 100 });
  assert.equal(dHigh.pass, true);
  assert.equal(dHigh.passReason, 'no_candidate_reached_min_score:100');
  assert.equal(Object.keys(s2.policies.clauses).length, 0);
  // weights 覆盖：goalAlignment 0 → aligned 分数降为 1.5，仍高于 unaligned 1；goalAlignment 负向→ unaligned 优先
  const s3 = mkState('seat.w4.a', PACK_A);
  const w = core.aiScoreAvailableProposals(s3, { weights: { goalAlignment: 0 } });
  assert.equal(w.scored[0].score, 1.5); // 0 + 1 + 1 - 0.5
  const w2 = core.aiScoreAvailableProposals(s3, { weights: { goalAlignment: -1 } });
  assert.equal(w2.scored[0].templateRef, 'policy.seat.w4.a.unaligned'); // aligned: -2+1+1-0.5=-0.5 < 1
  // AI乙（只有不可行模板）→ pass；候选为空
  const b = mkState('seat.w4.b', PACK_B);
  const db = core.aiDecide(b);
  assert.equal(db.pass, true);
  assert.equal(db.passReason, 'no_available_policy');
  assert.equal(db.availableCount, 0);
  assert.equal(Object.keys(b.policies.clauses).length, 0);
  // 结构层不掷骰：AI 决策不消耗 RNG
  assert.equal(s.rng.draws, 0);
  assert.equal(b.rng.draws, 0);
  core.disableRules();
});

test('W4 runAiWorldStep：多步推进（采纳→执行→phi→回应）；AI 各自推进；无 content 跳过；玩家 state 不受影响；可追溯 log/快照', () => {
  core.disableRules();
  const player = mkState('seat.w4.p', PACK_P);
  const world = mkWorld({ player });
  const playerJson = core.serializeGame(player);
  const a = getAi(world, 'seat.w4.a');
  const b = getAi(world, 'seat.w4.b');
  const c = getAi(world, 'seat.w4.c');
  // step 1
  const st1 = core.runAiWorldStep(world, { years: 1 });
  assert.equal(st1.ok, true);
  assert.equal(st1.step.playerTouched, false);
  assert.deepEqual(st1.step.processed.map((p) => p.seatId).sort(), ['seat.w4.a', 'seat.w4.b']);
  assert.deepEqual(st1.step.skipped.map((s) => s.seatId), ['seat.w4.c']);
  assert.equal(st1.step.skipped[0].status, 'no_content');
  assert.equal(st1.step.processed.find((p) => p.seatId === 'seat.w4.a').passed, false);
  assert.equal(st1.step.processed.find((p) => p.seatId === 'seat.w4.a').decisions[0].templateRef, 'policy.seat.w4.a.aligned');
  assert.equal(st1.step.processed.find((p) => p.seatId === 'seat.w4.b').passed, true);
  // 玩家 state 未被推进/改动
  assert.equal(player.currentYear, -221);
  assert.equal(core.serializeGame(player), playerJson);
  assert.equal(world.player, player);
  // AI甲：-221 → -220：flow(+1) + 已采纳 aligned 条款(+10) → grain 111；phi 生成候选思潮；目标检验
  assert.equal(a.state.currentYear, -220);
  assert.equal(a.state.registers['OZ-01'].grain.value, 111);
  assert.equal(a.state.currents['current.seat.w4.a.new']?.status, 'active');
  assert.equal(a.state.currents['current.seat.w4.a.new'].generatedYear, -220);
  assert.ok(a.state.tickLog.some((x) => x.kind === 'execution' && x.records.some((r) => r.targetId === 'clause.policy.seat.w4.a.aligned' && r.status === 'fulfilled' && r.flows[0].value === 10)));
  assert.ok(a.state.tickLog.some((x) => x.kind === 'flow'));
  assert.ok(a.state.tickLog.some((x) => x.kind === 'phi' && x.records.some((r) => r.currentId === 'current.seat.w4.a.new' && r.status === 'spawned')));
  assert.equal(a.state.rng.draws, 0);
  // AI乙：只有 flow（无可行政策）→ -220；grain 101
  assert.equal(b.state.currentYear, -220);
  assert.equal(b.state.registers['OZ-01'].grain.value, 101);
  assert.equal(b.state.counters.rules.proposals, 0);
  assert.equal(Object.values(b.state.policyProposals ?? {}).length, 0);
  // aiLog / world.log / counters
  assert.equal(a.aiLog.length, 1);
  assert.equal(a.aiLog[0].year, -221);
  assert.equal(a.aiLog[0].advancedTo, -220);
  assert.equal(a.lastDecision.year, -221);
  assert.equal(a.lastStepYear, -220);
  assert.equal(b.aiLog.length, 1);
  assert.equal(b.aiLog[0].passed, true);
  assert.equal(c.aiLog.length, 0);
  assert.equal(world.counters.aiSteps, 2);
  assert.equal(world.counters.policiesAdopted, 1);
  assert.equal(world.counters.passes, 1);
  assert.equal(world.counters.skipped, 1);
  assert.ok(world.log.some((l) => l.kind === 'ai_step' && l.seatId === 'seat.w4.a' && l.passed === false));
  assert.ok(world.log.some((l) => l.kind === 'ai_step' && l.seatId === 'seat.w4.b' && l.passed === true));
  assert.ok(world.log.some((l) => l.kind === 'ai_step_skipped' && l.seatId === 'seat.w4.c'));
  // 快照（确定性纯数据）
  const snap1 = core.snapshotWorld(world);
  assert.equal(snap1.format, 'zhiguo-world-snapshot');
  assert.equal(snap1.player.summary.currentYear, -221);
  assert.equal(snap1.player.summary.rulesEnabled, true);
  const sa = snap1.polities.find((p) => p.seatId === 'seat.w4.a');
  assert.equal(sa.status, 'active');
  assert.ok(sa.summary.clausesInForce.includes('clause.policy.seat.w4.a.aligned'));
  assert.ok(sa.summary.adoptedProposals.some((p) => p.templateRef === 'policy.seat.w4.a.aligned'));
  assert.equal(sa.summary.currentYear, -220);
  assert.equal(sa.lastDecision.year, -221);
  assert.equal(sa.aiLogEntries, 1);
  const sc = snap1.polities.find((p) => p.seatId === 'seat.w4.c');
  assert.equal(sc.status, 'no_content');
  assert.equal(sc.summary, null);
  assert.equal(sc.reason, 'no_content_provided');
  assert.equal(JSON.stringify(core.snapshotWorld(world)), JSON.stringify(snap1), '快照应确定性');
  // step 2：AI甲采纳 unaligned + 对新生思潮回应（carriers[0] / claims 文本为 basis）
  const st2 = core.runAiWorldStep(world, { years: 1 });
  const pa = st2.step.processed.find((p) => p.seatId === 'seat.w4.a');
  assert.equal(pa.decisions[0].templateRef, 'policy.seat.w4.a.unaligned');
  assert.equal(pa.responses.length, 1);
  assert.equal(pa.responses[0].currentId, 'current.seat.w4.a.new');
  assert.equal(pa.responses[0].ok, true);
  assert.equal(pa.responses[0].actor, 'actor.seat.w4.a.clerks');
  assert.equal(pa.responses[0].basis, '以变法自强为名');
  const curNew = a.state.currents['current.seat.w4.a.new'];
  assert.equal(curNew.responses.length, 1);
  assert.equal(curNew.responses[0].actor, 'actor.seat.w4.a.clerks');
  assert.ok(a.state.acknowledgements[curNew.responses[0].id] && a.state.acknowledgements[curNew.responses[0].id].currentRef === 'current.seat.w4.a.new');
  assert.equal(a.state.currentYear, -219);
  // grain: 111 + flow1 + aligned10 + unaligned1 = 123
  assert.equal(a.state.registers['OZ-01'].grain.value, 123);
  assert.equal(world.counters.responses, 1);
  assert.equal(world.counters.policiesAdopted, 2);
  assert.equal(player.currentYear, -221);
  assert.equal(core.serializeGame(player), playerJson);
  // step 3：AI甲无可提 → pass；思潮不再“当年新生” → 不重复回应
  const st3 = core.runAiWorldStep(world, { years: 1 });
  const pa3 = st3.step.processed.find((p) => p.seatId === 'seat.w4.a');
  assert.equal(pa3.passed, true);
  assert.equal(pa3.passReason, 'no_available_policy');
  assert.equal(pa3.responses.length, 0);
  assert.equal(a.state.currents['current.seat.w4.a.new'].responses.length, 1);
  assert.equal(a.state.currentYear, -218);
  // 条款到期（aligned end -218 / unaligned end -218）→ -218 到期
  assert.equal(a.state.policies.clauses['clause.policy.seat.w4.a.aligned'].status, 'expired');
  assert.equal(a.state.policies.clauses['clause.policy.seat.w4.a.unaligned'].status, 'expired');
  assert.equal(world.counters.aiSteps, 6);
  assert.equal(world.counters.passes, 4); // a 第3步 + b 3 步
  assert.equal(world.counters.policiesAdopted, 2);
  assert.equal(player.currentYear, -221);
  assert.equal(core.serializeGame(player), playerJson);
  core.disableRules();
});

test('W4 确定性：同 seed 同内容同步数 → serializeWorld 完全一致；AI 结构决策不依赖 RNG（换 seed 决策相同）；rng.draws=0', () => {
  core.disableRules();
  const run = (seed) => {
    const world = core.initializeWorld({
      player: mkState('seat.w4.p', PACK_P),
      ai: [{ seatId: 'seat.w4.a', content: PACK_A }, { seatId: 'seat.w4.b', content: PACK_B }, { seatId: 'seat.w4.c' }],
      seed,
      canonical: CANON,
    });
    core.runAiWorldStep(world, { years: 1 });
    core.runAiWorldStep(world, { years: 1 });
    return world;
  };
  const w1 = run(7);
  const w2 = run(7);
  const j1 = core.serializeWorld(w1);
  const j2 = core.serializeWorld(w2);
  assert.equal(j1, j2, '同 seed 同操作 → 世界序列化逐字节一致');
  assert.equal(w1.counters.aiSteps, w2.counters.aiSteps);
  assert.equal(getAi(w1, 'seat.w4.a').state.registers['OZ-01'].grain.value, getAi(w2, 'seat.w4.a').state.registers['OZ-01'].grain.value);
  // 换 seed：state rng 种子不同 → 序列化不同；但 AI 结构决策（选什么模板/是否 pass/回应）完全相同（结构层不掷骰）
  const w3 = run(999);
  const d1 = getAi(w1, 'seat.w4.a').aiLog.map((l) => ({ decisions: l.decisions.map((d) => [d.kind, d.templateRef, d.result]), passed: l.passed, responses: l.responses.map((r) => [r.currentId, r.status]) }));
  const d3 = getAi(w3, 'seat.w4.a').aiLog.map((l) => ({ decisions: l.decisions.map((d) => [d.kind, d.templateRef, d.result]), passed: l.passed, responses: l.responses.map((r) => [r.currentId, r.status]) }));
  assert.deepEqual(d1, d3, 'AI 选择只由内容/条件/分数决定（换 seed 决策不变）');
  assert.notEqual(core.serializeWorld(w3), j1, '换 seed 后 rng 种子不同 → 存档不同');
  // 所有 AI state 结构阶段不掷骰
  for (const p of [w1, w3]) for (const e of p.polities) if (e.state) assert.equal(e.state.rng.draws, 0);
  // 玩家 state 的 seed 若由 spec 传入：initializeWorld player spec seed
  const worldP = core.initializeWorld({ player: { seatId: 'seat.w4.p', content: PACK_P, seed: 42 }, ai: [], seed: 42, canonical: CANON });
  assert.equal(worldP.player.seed, 42);
  core.disableRules();
});

test('W4 世界存读档：serializeWorld/loadWorld 往返一致；读档后可继续 AI 步且与原世界一致；格式/版本/状态校验错误', () => {
  core.disableRules();
  const world = mkWorld();
  core.runAiWorldStep(world, { years: 1 });
  const json = core.serializeWorld(world);
  assert.equal(json, core.saveWorld(world));
  const env = JSON.parse(json);
  assert.equal(env.format, 'zhiguo-world-save');
  assert.equal(env.formatVersion, 1);
  const back = core.loadWorld(json);
  assert.equal(core.serializeWorld(back), json);
  assert.equal(core.deserializeWorld(json).player.currentYear, world.player.currentYear);
  // 读档后继续 AI 步 ≡ 原世界继续
  core.runAiWorldStep(world, { years: 1 });
  core.runAiWorldStep(back, { years: 1 });
  assert.equal(core.serializeWorld(back), core.serializeWorld(world));
  // 玩家 state 仍可通过 W0 validateState；store 中 player 字段可直接用于 loadGame
  assert.equal(core.validateState(back.player), true);
  const playerBack = core.loadGame(core.serializeGame(back.player));
  assert.equal(playerBack.seatId, 'seat.w4.p');
  // 错误
  assert.throws(() => core.loadWorld('{bad json'), (e) => e.code === 'E_WORLD_SAVE_FORMAT');
  assert.throws(() => core.loadWorld({ format: 'other', world: {} }), (e) => e.code === 'E_WORLD_SAVE_FORMAT');
  const v99 = JSON.parse(json);
  v99.formatVersion = 99;
  assert.throws(() => core.loadWorld(v99), (e) => e.code === 'E_WORLD_SAVE_VERSION');
  const brokenAi = JSON.parse(json);
  delete brokenAi.world.polities.find((p) => p.seatId === 'seat.w4.a').state.time;
  assert.throws(() => core.loadWorld(brokenAi), (e) => e.code === 'E_STATE_INVALID' || e.code === 'E_WORLD_INVALID');
  const activeNoState = JSON.parse(json);
  activeNoState.world.polities.find((p) => p.seatId === 'seat.w4.a').state = null;
  assert.throws(() => core.loadWorld(activeNoState), (e) => e.code === 'E_WORLD_INVALID');
  assert.throws(() => core.validateWorld({}), (e) => e.code === 'E_WORLD_INVALID');
  // 裸 world 也接受
  assert.equal(core.loadWorld(JSON.parse(json).world).format, 'zhiguo-world');
  core.disableRules();
});

test('W4 setWorldPolities/addAiPolity：补内容替换 no_content；seatIds 过滤只推进指定 AI；错误参数', () => {
  core.disableRules();
  const world = core.initializeWorld({ player: mkState('seat.w4.p', PACK_P), ai: [{ seatId: 'seat.w4.c' }], seed: 7, canonical: CANON });
  assert.equal(getAi(world, 'seat.w4.c').status, 'no_content');
  // 补内容 → 替换同一 seatId 项为 active
  core.addAiPolity(world, { seatId: 'seat.w4.c', content: PACK_C });
  const c = getAi(world, 'seat.w4.c');
  assert.equal(c.status, 'active');
  assert.equal(c.state.seatId, 'seat.w4.c');
  assert.equal(world.polities.filter((p) => p.seatId === 'seat.w4.c').length, 1);
  // 再添加 a；replace 重设列表
  core.setWorldPolities(world, [{ seatId: 'seat.w4.a', content: PACK_A }, { seatId: 'seat.w4.b', content: PACK_B }], { replace: true });
  assert.deepEqual(world.polities.map((p) => p.seatId).sort(), ['seat.w4.a', 'seat.w4.b']);
  assert.equal(world.polities.every((p) => p.status === 'active'), true);
  // seatIds 过滤：只推进 b
  const beforeA = getAi(world, 'seat.w4.a').aiLog.length;
  const st = core.runAiWorldStep(world, { years: 1, seatIds: ['seat.w4.b'] });
  assert.deepEqual(st.step.processed.map((p) => p.seatId), ['seat.w4.b']);
  assert.equal(st.step.skipped.length, 0);
  assert.equal(getAi(world, 'seat.w4.a').aiLog.length, beforeA);
  assert.equal(getAi(world, 'seat.w4.b').state.currentYear, -220);
  assert.equal(getAi(world, 'seat.w4.a').state.currentYear, -221);
  // periods 模式：推进一拍（B2 25 年拍：-221 → -200）
  const w2 = core.initializeWorld({ ai: [{ seatId: 'seat.w4.b', content: PACK_B }], seed: 7, canonical: CANON });
  const sp = core.runAiWorldStep(w2, { periods: 1 });
  assert.equal(sp.step.processed[0].fromYear, -221);
  assert.equal(sp.step.processed[0].toYear, -200);
  assert.equal(getAi(w2, 'seat.w4.b').state.currentYear, -200);
  // 错误
  assert.throws(() => core.runAiWorldStep({}, { years: 1 }), (e) => e.code === 'E_WORLD_INVALID');
  assert.throws(() => core.runAiWorldStep(world, { years: 0 }), (e) => e.code === 'E_WORLD_OPTIONS');
  assert.throws(() => core.runAiWorldStep(world, { years: -1 }), (e) => e.code === 'E_WORLD_OPTIONS');
  const both = core.runAiWorldStep(world, { years: 1, periods: 1 }); // 两者都给时 periods 优先（文档化）
  assert.equal(both.ok, true);
  assert.equal(getAi(world, 'seat.w4.b').state.currentYear, -200);
  core.disableRules();
});

test('W4 initializeWorldAsync：内容加载器解析（缺内容 ok:false/无 loader → no_content，不造假）；玩家 spec 无内容保持 W0', async () => {
  core.disableRules();
  core.setContentLoader(null);
  const w0 = await core.initializeWorldAsync({
    player: { seatId: 'seat.w4.p', content: 'auto' },
    ai: [
      { seatId: 'seat.w4.a', content: 'auto' },
      { seatId: 'seat.w4.b', content: PACK_B },
      { seatId: 'seat.w4.c', content: () => null },
    ],
    seed: 7,
    canonical: CANON,
  });
  const a = getAi(w0, 'seat.w4.a');
  const c = getAi(w0, 'seat.w4.c');
  assert.equal(a.status, 'no_content');
  assert.equal(a.reason, 'content_loader_absent');
  assert.equal(c.status, 'no_content');
  assert.equal(c.reason, 'loader_unavailable');
  assert.equal(getAi(w0, 'seat.w4.b').status, 'active');
  // 玩家 spec 'auto' 无 loader → 仍建玩家 state（无 content → W0 行为）
  assert.equal(w0.player.seatId, 'seat.w4.p');
  assert.equal(w0.player.rules, undefined);
  assert.equal(w0.player.meta.content, undefined);
  assert.ok(w0.player.log.some((l) => l.kind === 'content_unavailable'));
  // 注册 loader：a 返回 ok:false missing → no_content loader_missing；c 返回 PACK_C → active；玩家返回 ok:true bundle
  core.setContentLoader(async ({ seatId }) => {
    if (seatId === 'seat.w4.a') return { ok: false, status: 'missing', errors: ['fixture missing'] };
    if (seatId === 'seat.w4.c') return { ok: true, status: 'ok', bundle: PACK_C };
    if (seatId === 'seat.w4.p') return { ok: true, status: 'ok', bundle: PACK_P };
    return null;
  });
  try {
    const w1 = await core.initializeWorldAsync({
      player: { seatId: 'seat.w4.p', content: 'auto' },
      ai: [{ seatId: 'seat.w4.a', content: 'auto' }, { seatId: 'seat.w4.c', content: 'auto' }, { seatId: 'seat.w4.b', content: PACK_B }],
      seed: 7,
      canonical: CANON,
    });
    assert.equal(getAi(w1, 'seat.w4.a').status, 'no_content');
    assert.equal(getAi(w1, 'seat.w4.a').reason, 'loader_missing');
    assert.equal(getAi(w1, 'seat.w4.c').status, 'active');
    assert.equal(getAi(w1, 'seat.w4.c').state.seatId, 'seat.w4.c');
    assert.equal(getAi(w1, 'seat.w4.b').status, 'active');
    assert.equal(w1.player.meta.content.counts.actors, 2);
    assert.equal(w1.player.rules.enabled, true);
    // 可正常推进
    const st = core.runAiWorldStep(w1, { years: 1 });
    assert.deepEqual(st.step.processed.map((p) => p.seatId).sort(), ['seat.w4.b', 'seat.w4.c']);
    assert.deepEqual(st.step.skipped.map((s) => s.seatId), ['seat.w4.a']);
    // 异步 loader 抛错 → loader_error
    core.setContentLoader(async () => {
      throw new Error('boom');
    });
    const w2 = await core.initializeWorldAsync({ ai: [{ seatId: 'seat.w4.a', content: 'auto' }], seed: 7, canonical: CANON });
    assert.equal(getAi(w2, 'seat.w4.a').status, 'no_content');
    assert.equal(getAi(w2, 'seat.w4.a').reason, 'loader_error');
  } finally {
    core.setContentLoader(null);
  }
  core.disableRules();
});

test('W4 真实 pack 小世界：玩家 qin-han + AI joseon / byzantium（真实内容同规则）+ shang-zhou 无 content → no_content；AI 步采纳/推进/日志/玩家不动（缺包则 skip）', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  const rt = packs.defaultContentRuntime;
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const load = async (seatId) => {
    const seat = canon.seatById[seatId];
    if (!seat) return { ok: false, status: 'no_seat' };
    try {
      return await rt.loadSeatContent(seatId, seat.entryYear);
    } catch (e) {
      return { ok: false, status: 'thrown', errors: [{ message: String(e && e.message) }] };
    }
  };
  const [qp, qj, qb] = await Promise.all([load('seat.east-asia-core.qin-han'), load('seat.northeast-asia.joseon'), load('seat.europe-mediterranean.byzantium')]);
  const bad = [['qin-han', qp], ['joseon', qj], ['byzantium', qb]].filter(([, r]) => !r || !r.ok || !r.bundle);
  if (bad.length > 0) {
    t.skip('真实 pack 不可用：' + bad.map(([n, r]) => `${n}:${r && r.status}${r && r.errors && r.errors[0] ? ' ' + String(r.errors[0].message ?? r.errors[0]).slice(0, 60) : ''}`).join(' | '));
    core.disableRules();
    return;
  }
  core.setContentLoader(async ({ seatId, entryYear }) => load(seatId));
  try {
    const seatOf = (id) => canon.seatById[id];
    const player = core.createGame({ seatId: 'seat.east-asia-core.qin-han', entryYear: seatOf('seat.east-asia-core.qin-han').entryYear, seed: 7, content: qp.bundle });
    const world = core.initializeWorld({
      player,
      ai: [
        { seatId: 'seat.northeast-asia.joseon', content: qj.bundle },
        { seatId: 'seat.europe-mediterranean.byzantium', content: qb.bundle },
        { seatId: 'seat.east-asia-core.shang-zhou' }, // 无 content → no_content（不造假）
      ],
      seed: 7,
    });
    const playerJson = core.serializeGame(player);
    const joseon = getAi(world, 'seat.northeast-asia.joseon');
    const byz = getAi(world, 'seat.europe-mediterranean.byzantium');
    const shang = getAi(world, 'seat.east-asia-core.shang-zhou');
    assert.equal(joseon.status, 'active');
    assert.equal(byz.status, 'active');
    assert.equal(joseon.state.seatId, 'seat.northeast-asia.joseon');
    assert.equal(joseon.state.rules.enabled, true);
    assert.equal(byz.state.seatId, 'seat.europe-mediterranean.byzantium');
    assert.equal(byz.state.rules.enabled, true);
    assert.equal(shang.status, 'no_content');
    assert.equal(shang.state, null);
    // 启发式评分（真实内容）：joseon/byzantium 各有可行模板
    const sj = core.aiScoreAvailableProposals(joseon.state);
    const sb = core.aiScoreAvailableProposals(byz.state);
    t.diagnostic(`real AI scored: joseon=${sj.scored.map((x) => `${x.templateRef}:${x.score}`).join(',')} ; byzantium=${sb.scored.map((x) => `${x.templateRef}:${x.score}`).join(',')}`);
    // 第 1 步
    const st1 = core.runAiWorldStep(world, { years: 1 });
    assert.equal(st1.ok, true);
    assert.equal(st1.step.playerTouched, false);
    assert.deepEqual(st1.step.processed.map((p) => p.seatId).sort(), ['seat.europe-mediterranean.byzantium', 'seat.northeast-asia.joseon']);
    assert.deepEqual(st1.step.skipped.map((s) => s.seatId), ['seat.east-asia-core.shang-zhou']);
    assert.equal(st1.step.skipped[0].status, 'no_content');
    // 真实 AI 决出（首步应采纳各自可行模板：分数 0 ≥ minScore 0；若内容变化导致 blocked 则允许 pass，但要有记录）
    const adoptedTotal = st1.step.processed.reduce((n, p) => n + p.decisions.filter((d) => d.result === 'adopted').length, 0);
    t.diagnostic(`real AI step1 decisions: ${JSON.stringify(st1.step.processed.map((p) => ({ seatId: p.seatId, passed: p.passed, decisions: p.decisions.map((d) => `${d.kind}:${d.templateRef}:${d.result}:${d.clauseId ?? ''}:${d.score}`), responses: p.responses.map((r) => r.currentId + ':' + r.status) })))}`);
    assert.ok(adoptedTotal >= 1, '真实 AI 小世界首步应至少有 1 个 AI 采纳可行模板（分数≥minScore）');
    for (const p of st1.step.processed) {
      assert.ok(Array.isArray(p.decisions));
      if (p.decisions.length > 0) {
        assert.equal(typeof p.decisions[0].score, 'number');
        assert.ok(p.decisions[0].components && typeof p.decisions[0].components === 'object');
        assert.ok(Array.isArray(p.decisions[0].reasons));
      }
    }
    // AI 各自推进 1 年；玩家 qin-han 不受影响
    assert.equal(joseon.state.currentYear, seatOf('seat.northeast-asia.joseon').entryYear + 1);
    assert.equal(byz.state.currentYear, seatOf('seat.europe-mediterranean.byzantium').entryYear + 1);
    assert.equal(player.currentYear, seatOf('seat.east-asia-core.qin-han').entryYear);
    assert.equal(core.serializeGame(player), playerJson, '玩家 state 不被 AI 步改动');
    // AI 采纳写入真实 clause/proposal；若采纳则条款在行
    for (const [entry, st] of [[joseon, st1.step.processed.find((p) => p.seatId === entrySeat(joseon))], [byz, st1.step.processed.find((p) => p.seatId === entrySeat(byz))]]) {
      const adopted = st.decisions.filter((d) => d.result === 'adopted');
      for (const d of adopted) {
        assert.ok(entry.state.policies.clauses[d.clauseId], '采纳的条款应写入 AI state.policies.clauses');
        assert.equal(entry.state.policies.clauses[d.clauseId].status, 'in_force');
        assert.ok(entry.state.policyProposals[d.proposalId ?? Object.keys(entry.state.policyProposals)[0]], '提案应留档');
      }
    }
    // world log / counters / snapshot
    assert.ok(world.log.some((l) => l.kind === 'ai_step' && l.seatId === 'seat.northeast-asia.joseon'));
    assert.ok(world.counters.aiSteps === 2);
    assert.ok(world.counters.policiesAdopted >= 1);
    const snap = core.snapshotWorld(world);
    const snJ = snap.polities.find((p) => p.seatId === 'seat.northeast-asia.joseon');
    assert.equal(snJ.status, 'active');
    assert.equal(snJ.summary.currentYear, joseon.state.currentYear);
    assert.equal(snap.player.summary.seatId, 'seat.east-asia-core.qin-han');
    assert.equal(snap.polities.find((p) => p.seatId === 'seat.east-asia-core.shang-zhou').status, 'no_content');
    // 第 2 步继续推进 + 存读档
    core.runAiWorldStep(world, { years: 1 });
    assert.equal(joseon.state.currentYear, seatOf('seat.northeast-asia.joseon').entryYear + 2);
    const json = core.serializeWorld(world);
    const back = core.loadWorld(json);
    assert.equal(core.serializeWorld(back), json);
    assert.equal(player.currentYear, seatOf('seat.east-asia-core.qin-han').entryYear);
    t.diagnostic(`world counters=${JSON.stringify(world.counters)}`);
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }

  function entrySeat(entry) {
    return entry.seatId;
  }
});

test('W4 真实 AI 可执行政策（W4 新席 shang-zhou，缺包则 skip）：AI 采纳带 execution 的可行模板 → 下一年的 execution 真实履行并改领域量', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  const rt = packs.defaultContentRuntime;
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const seatId = 'seat.east-asia-core.shang-zhou';
  const seat = canon.seatById[seatId];
  let res;
  try {
    res = seat ? await rt.loadSeatContent(seatId, seat.entryYear) : null;
  } catch (e) {
    res = null;
  }
  if (!seat || !res || !res.ok || !res.bundle) {
    t.skip('shang-zhou seat pack 不可用');
    core.disableRules();
    return;
  }
  try {
    const world = core.initializeWorld({ ai: [{ seatId, content: res.bundle }], seed: 7, canonical: canon });
    const entry = world.polities[0];
    assert.equal(entry.status, 'active');
    assert.equal(world.player, null);
    const scored = core.aiScoreAvailableProposals(entry.state);
    t.diagnostic(`shang-zhou available=${scored.scored.map((x) => `${x.templateRef}:${x.score}(${x.reasons.join('|')})`).join(' ; ')}`);
    assert.ok(scored.scored.length >= 1, 'W4 shang-zhou pack 应有可行模板（入口可提 execution 模板）');
    const registersBefore = JSON.stringify(entry.state.registers);
    const step = core.runAiWorldStep(world, { years: 1 });
    const p = step.step.processed[0];
    const adopted = p.decisions.filter((d) => d.result === 'adopted');
    t.diagnostic(`shang-zhou step1: passed=${p.passed} decisions=${JSON.stringify(p.decisions.map((d) => ({ kind: d.kind, templateRef: d.templateRef, score: d.score, result: d.result, clauseId: d.clauseId })))}`);
    assert.ok(adopted.length >= 1, 'AI 应采纳至少一个可提且带 execution 的模板（按启发式 score ≥ minScore）');
    const clause = entry.state.policies.clauses[adopted[0].clauseId];
    assert.ok(clause && clause.status === 'in_force');
    assert.ok(clause.execution, '被采纳的模板应带 execution 块（真实 W4 席）');
    // AI 推进 1 年后的下一年：execution 阶段出现该 AI 采纳条款的真实履行记录（可能有延迟；只要出现未履行的真实记录或 fulfilled 均可读）
    core.runAiWorldStep(world, { years: 1 });
    const execEntries = entry.state.tickLog.filter((x) => x.kind === 'execution');
    const targetRec = execEntries.flatMap((x) => x.records).find((r) => r.targetId === adopted[0].clauseId);
    t.diagnostic(`shang-zhou exec records for adopted clause: ${targetRec ? targetRec.targetId + ':' + targetRec.status + (targetRec.reason ? ':' + targetRec.reason : '') + ' flows=' + JSON.stringify(targetRec.flows ?? null) : '(none)'}`);
    assert.ok(execEntries.length >= 1, 'AI state 应有 execution tickLog（同规则）');
    assert.ok(targetRec, 'AI 采纳的条款应进入 execution 阶段记录（同规则执行；无论 fulfilled/distorted/unfulfilled 都可复核）');
    if (targetRec.status === 'fulfilled' || targetRec.status === 'distorted') {
      assert.ok(Array.isArray(targetRec.flows) && targetRec.flows.length >= 1, '履行/走样时应有领域量流量记录');
      assert.notEqual(JSON.stringify(entry.state.registers), registersBefore, '领域量应因执行流量而变化（真实内容驱动）');
    }
    assert.ok(entry.state.log.some((l) => l.kind === 'ai_decision'));
    assert.equal(entry.state.rng.draws, 0);
    const json = core.serializeWorld(world);
    assert.equal(core.serializeWorld(core.loadWorld(json)), json);
  } finally {
    core.disableRules();
  }
});
