// 《执国》v8.1 W3 规则 v3 测试：政策决策 API（可行列表/一键采纳）、目标动作、结局/史评、继任/换席。
// 内联夹具（seat.{a,b} + SUCCESSOR_EDGES）+ 真实 pack 集成（joseon 政策；qin-han 目标/史评/继任候选；缺包则诚实 skip）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w3-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [
    { id: 'seat.w3.a', name: '测试甲席', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
    { id: 'seat.w3.b', name: '测试乙席', entryYear: 200, areaId: 'OZ-01', subregionIds: ['SR-01-01'] },
  ],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
  SUCCESSOR_EDGES: [
    { id: 'edge.current', fromSeatId: 'seat.w3.a', fromSeatName: '测试甲席', toId: 'seat.w3.b', toSeatId: 'seat.w3.b', toType: 'seat', kind: 'succession', year: -221, yearLabel: '前221', label: '继任—测试乙席', certainty: 'conditional', evidenceStatus: 'w1_working', conditions: ['cond.x'], evidence: ['ev.edge'], disputes: ['待考'], weight: 1, status: 'w1_working', note: 'fixture 工作图谱' },
    { id: 'edge.future', fromSeatId: 'seat.w3.a', toId: 'seat.w3.b', toSeatId: 'seat.w3.b', toType: 'seat', kind: 'conquest', year: 500, label: '未来之继' },
    { id: 'edge.ai', fromSeatId: 'seat.w3.a', toId: 'ai.w3.x', toAiId: 'ai.w3.x', toType: 'ai', kind: 'succession', year: -210, label: '转 AI 实体' },
    { id: 'edge.reverse', fromSeatId: 'seat.w3.b', toId: 'seat.w3.a', toSeatId: 'seat.w3.a', toType: 'seat', year: -200, label: '反向边（不应出现在甲席候选）' },
  ],
};

const H = (extra = {}) => ({
  who_orders: '执政席',
  who_executes: '书吏',
  who_bears: ['小农'],
  harms: ['加派'],
  text_concise: '加派之后，小农多出一份负担。',
  text_explicit: '加派之后，小农多出一份负担，未入册的隐户也承担。',
  mechanism_effects: ['add_obligation'],
  evidence_refs: ['ev.w3.fixture'],
  ...extra,
});

function makeBundle(overrides = {}) {
  const objects = {
    conditions: { ok_cond: true, blocked_cond: false, veto_cond: true, veto_false: false },
    actors: [
      { id: 'actor.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } },
      { id: 'actor.smallholders', name: '小农', position: { region: 'OZ-01', role: 'producer' } },
    ],
    venues: [{ id: 'venue.court', name: '朝议堂' }],
    institutions: [{ id: 'institution.office', type: '官署', carrier: '书吏', status: 'active' }],
    traditions: [{ id: 'tradition.agrarian', local_name: '农本', status: { state: '官学', evidence: 'fixture' }, carriers: ['书吏'], sources: [{ title: 'fixture' }] }],
    currents: [{ id: 'current.order', local_name: '律令秩序', appears_if: ['ok_cond'], sources: [{ title: 'fixture' }], context: { region: 'OZ-01' }, status: { state: '官方', evidence: 'fixture' } }],
    programs: [{ program_id: 'program.w3', emic_name: '重农纲领', goals: ['足食'], evidence_refs: ['ev.program'], source_current_refs: ['current.order'], supporters: ['actor.clerks'], burden_bearers: ['小农'], opponents: ['actor.smallholders'] }],
    goalClusters: [{
      id: 'goal_cluster.seat.w3.a',
      seat_ref: 'seat.w3.a',
      claims: [
        { goalId: 'goal.w3.g1', statement: '仓廪实', promise: '仓廪实而民用足', genealogy: { program_refs: ['program.w3'] }, supporters: ['actor.clerks'], payers: ['actor.smallholders'], opponents: [], criteria: [{ criterion: '仓廪达标', test: { kind: 'quantity', region: 'OZ-01', register: 'grain', op: 'gte', value: 100 } }], test_state: '未检验', interpretation: 'x' },
        { goalId: 'goal.w3.g2', statement: '开言路', promise: '下情上达', genealogy: { program_refs: ['program.w3'] }, supporters: ['actor.clerks'], payers: ['actor.smallholders'], opponents: ['actor.smallholders'], criteria: ['missing_condition'], test_state: '未检验', deviation_cost: { coalition: '失士人支持', precedent: ['废约之例'] } },
        { goalId: 'goal.w3.g3', statement: '已失信之诺', genealogy: { program_refs: ['program.w3'] }, criteria: ['blocked_cond'], test_state: 'broken' },
      ],
    }],
    policyTemplates: [
      {
        id: 'policy.w3.build', name: '修渠—垦田', domain: 'infrastructure', summary: 'fixture 模板摘要', proposed_by: '书吏', executors: ['actor.clerks'],
        forum_requirements: ['venue.court'], vetoes: ['veto_false'], conditions: ['ok_cond'],
        applies_if: { regions: ['OZ-01'], era_bands: ['B2'], years: [-230, -180] },
        payments: { who_pays: ['小农'], who_benefits: ['仓廪'], unaccounted: ['隐户'] },
        execution: { executor: 'actor.clerks', requires: ['ok_cond'], delayYears: 0, durationYears: 1, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' }] },
        evidence_refs: ['ev.tpl.build'],
      },
      { id: 'policy.w3.press', name: '开报馆', domain: 'knowledge', summary: '条件未满足之模板', conditions: ['blocked_cond'], executors: ['actor.clerks'], execution: { executor: 'actor.clerks', durationYears: 1, flows: [{ register: 'press_rooms', op: 'add', value: 1, unit: '所' }] } },
      { id: 'policy.w3.veto', name: '废徭役', domain: 'obligation', conditions: ['ok_cond'], vetoes: ['veto_cond'], executors: ['actor.clerks'], execution: { executor: 'actor.clerks', durationYears: 1 } },
      { id: 'policy.w3.natural', name: '自然语言条件', conditions: ['无法解析的自然条件'], forum_requirements: [{ name: '某场域' }], vetoes: [{ name: '某反对者' }], executors: ['actor.clerks'] },
      { id: 'policy.w3.pre', name: '在行之令', conditions: ['ok_cond'], executors: ['actor.clerks'], inForce: true, execution: { executor: 'actor.clerks', durationYears: 5, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 3, unit: '石' }] } },
      { id: 'policy.w3.dup', name: '模板与在行条款并存', conditions: ['ok_cond'], executors: ['actor.clerks'], execution: { executor: 'actor.clerks', durationYears: 1 } },
    ],
    obligations: [{ id: 'obl.w3', instance: 'relation.w3', type: '徭役', terms: '岁役', addedYear: -221, execution: { executor: 'actor.clerks', requires: ['ok_cond'], durationYears: 2, flows: [{ region: 'OZ-01', register: 'labor_days', op: 'add', value: 10, unit: '日' }] } }],
    // 在行条款引用同名模板（W2 之后 pack 的常见形态：模板表 + policies 在行条款并存 → report.alreadyInForce 收录）
    policies: [{ clauseId: 'clause.w3.dup', policyRef: 'policy.w3.dup', enactedYear: -221, execution: { executor: 'actor.clerks', requires: ['ok_cond'], durationYears: 3, flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 1, unit: '石' }] } }],
    facts: [{ id: 'fact.w3', fact_key: 'fact.w3.land', statement: '垦田在册', domain: '农', aspect: '地', magnitude: { value: 100, unit: '顷' } }],
    registers: [{ id: 'register.w3.grain', region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    flows: [{ id: 'flow.w3', region: 'OZ-01', register: 'grain', op: 'add', value: 2, unit: '石', requires: ['ok_cond'], note: 'fixture 年度入仓' }],
    outcomes: [H({ id: 'outcome.w3.pre', addedYear: -221 })],
    relations: [{ id: 'relation.w3', regionId: 'OZ-01', type: '小农—贡赋' }],
    ...overrides,
  };
  return { seat: { id: 'seat.w3.a', name: '测试甲席', entry_year: -221, area_ref: 'OZ-01' }, dossier: { id: 'dossier.w3.a', actor_refs: ['actor.clerks', 'actor.smallholders'] }, objects };
}

function mkA(overrides = {}) {
  return core.createGame({ seatId: 'seat.w3.a', canonical: CANON, seed: 5, content: makeBundle(overrides) });
}

const TARGET_B = {
  seat: { id: 'seat.w3.b', name: '测试乙席', entry_year: 200 },
  dossier: { id: 'dossier.w3.b' },
  objects: { actors: [{ id: 'actor.b.official', name: '乙席之吏', position: { region: 'OZ-01' } }], registers: [{ region: 'OZ-01', register: 'grain', value: 7, unit: '石' }] },
};

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

test('W3 政策决策：listAvailablePolicyProposals 只列可行项；policyFeasibilityReport 给出 blocked 原因/advisories（不改 state）', () => {
  core.disableRules();
  const s = mkA();
  const before = core.serializeGame(s);
  const avail = core.listAvailablePolicyProposals(s);
  assert.ok(Array.isArray(avail));
  const refs = avail.map((a) => a.templateRef);
  assert.deepEqual(refs, ['policy.w3.build']); // press(条件 false)、veto(否决)、natural(条件未解析)、pre(已在行) 均不可提
  const entry = avail[0];
  assert.equal(entry.templateId, 'policy.w3.build');
  assert.equal(entry.name, '修渠—垦田');
  assert.equal(entry.domain, 'infrastructure');
  assert.equal(entry.summary, 'fixture 模板摘要');
  assert.equal(entry.feasibility.ok, true);
  assert.deepEqual(entry.executors, [{ id: 'actor.clerks', name: '书吏' }]);
  assert.equal(entry.hasExecution, true);
  assert.equal(entry.delayYears, 0);
  assert.equal(entry.durationYears, 1);
  assert.ok(entry.burdenBearers.includes('小农') && entry.burdenBearers.includes('隐户'));
  assert.ok(entry.beneficiaries.includes('仓廪'));
  assert.deepEqual(entry.conditions, ['ok_cond']);
  assert.ok(Array.isArray(entry.advisories));
  // 只读：列表调用不改 state
  assert.equal(core.serializeGame(s), before);
  // 诊断报告（UI 只用 available 做按钮；blocked 用于事实说明）
  const report = core.policyFeasibilityReport(s);
  assert.equal(report.ok, true);
  assert.equal(report.status, 'available');
  assert.equal(report.available.length, 1);
  assert.deepEqual(report.alreadyInForce, ['policy.w3.dup']); // 模板仍在表且有同名在行条款 → 不再当可提（在行条款本身不列模板）
  const blockedByRef = Object.fromEntries(report.blocked.map((b) => [b.templateRef, b]));
  assert.ok(blockedByRef['policy.w3.press'].reasons.includes('condition_unmet:blocked_cond'));
  assert.ok(blockedByRef['policy.w3.veto'].reasons.includes('vetoed:veto_cond'));
  assert.ok(blockedByRef['policy.w3.natural'].reasons.includes('condition_unmet:无法解析的自然条件'));
  assert.ok(blockedByRef['policy.w3.natural'].reasons.some((r) => r.startsWith('forum_advisory')) || report.advisories.some((a) => a.startsWith('forum_advisory')), '自然语言场域应为 advisory，不阻断但可见');
  // 无模板/无 content 的 W0 state：空数组、报告 blocked 空
  const w0 = core.createGame({ seatId: 'seat.w3.a', canonical: CANON, seed: 5 });
  assert.deepEqual(core.listAvailablePolicyProposals(w0), []);
  const w0report = core.policyFeasibilityReport(w0);
  assert.equal(w0report.ok, true);
  assert.equal(w0report.status, 'none');
  assert.equal(w0report.available.length, 0);
  core.disableRules();
});

test('W3 takePolicyProposal：一键提出+采纳→真实 clause；阻塞/已存在/不存在/席位结束；采纳后推进与存读档', () => {
  core.disableRules();
  const s = mkA();
  // 阻塞模板
  const b = core.takePolicyProposal(s, { templateRef: 'policy.w3.press' });
  assert.equal(b.ok, false);
  assert.equal(b.status, 'blocked');
  assert.deepEqual(b.reasons, ['condition_unmet:blocked_cond']);
  assert.ok(b.proposalId, 'blocked 提案也留档');
  assert.equal(core.getPolicyProposalStatus(s, b.proposalId).status, 'blocked');
  assert.equal(s.policies.clauses['clause.policy.w3.press'], undefined);
  // 否决模板：解除否决后可采纳（真实条件驱动）
  const v0 = core.takePolicyProposal(s, { templateRef: 'policy.w3.veto', templateId: 'policy.w3.veto' });
  assert.equal(v0.status, 'blocked');
  assert.ok(v0.reasons.includes('vetoed:veto_cond'));
  core.setCondition(s, 'veto_cond', false);
  const v1 = core.takePolicyProposal(s, { templateId: 'policy.w3.veto' });
  assert.equal(v1.ok, true);
  assert.equal(v1.status, 'adopted');
  assert.equal(v1.clauseId, 'clause.policy.w3.veto');
  // 采纳可行模板
  const t = core.takePolicyProposal(s, { templateRef: 'policy.w3.build' });
  assert.equal(t.ok, true);
  assert.equal(t.status, 'adopted');
  assert.equal(t.templateRef, 'policy.w3.build');
  assert.equal(t.clauseId, 'clause.policy.w3.build');
  assert.ok(t.proposalId);
  const clause = s.policies.clauses[t.clauseId];
  assert.equal(clause.status, 'in_force');
  assert.equal(clause.policyRef, 'policy.w3.build');
  assert.equal(clause.adoptedYear, -221);
  assert.equal(clause.enactedYear, -221);
  assert.equal(clause.proposalId, t.proposalId);
  assert.equal(clause.execution.executor, 'actor.clerks');
  assert.equal(t.clause, clause);
  assert.equal(s.policyProposals[t.proposalId].status, 'adopted');
  assert.equal(s.counters.rules.proposals, 4); // press(blocked) + veto(blocked) + veto(adopted) + build(adopted)
  assert.equal(core.getPolicyProposalStatus(s, t.proposalId).status, 'adopted');
  // 已采纳 → 不再在可提列表；再次 take → already_in_force
  assert.deepEqual(core.listAvailablePolicyProposals(s).map((a) => a.templateRef), []);
  const again = core.takePolicyProposal(s, { templateRef: 'policy.w3.build' });
  assert.equal(again.ok, true);
  assert.equal(again.status, 'already_in_force');
  assert.equal(again.clauseId, t.clauseId);
  // 不存在模板 / 无参数
  const missing = core.takePolicyProposal(s, { templateRef: 'policy.nope' });
  assert.equal(missing.ok, false);
  assert.equal(missing.status, 'invalid');
  assert.equal(missing.code, 'E_POLICY_TEMPLATE_MISSING');
  assert.equal(core.takePolicyProposal(s, {}).ok, false);
  // 采纳后推进 1 年：flow(+2) + 已采纳条款(+5) + 在行 pre 条款(+3) + 在行 dup 条款(+1) → grain 100+11=111；条款进入 execution 记录
  core.advanceYear(s);
  assert.equal(s.currentYear, -220);
  assert.equal(s.registers['OZ-01'].grain.value, 111);
  const exec = s.tickLog.filter((x) => x.kind === 'execution')[0].records;
  const rec = exec.find((r) => r.targetId === 'clause.policy.w3.build');
  assert.ok(rec && rec.status === 'fulfilled');
  assert.equal(rec.flows[0].value, 5);
  assert.ok(exec.find((r) => r.targetId === 'clause.policy.w3.pre' && r.status === 'fulfilled'));
  assert.ok(s.tickLog.some((x) => x.kind === 'flow'));
  // 存读档：proposals/clauses 保留 + 续跑一致
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json);
  assert.equal(back.policyProposals[t.proposalId].status, 'adopted');
  assert.equal(back.policies.clauses[t.clauseId].status, 'in_force');
  core.advanceYear(s);
  core.advanceYear(back);
  assert.equal(core.serializeGame(back), core.serializeGame(s));
  // 席位结束后不可再采纳
  core.retireSeat(s);
  const after = core.takePolicyProposal(s, { templateRef: 'policy.w3.veto' });
  assert.equal(after.ok, false);
  assert.equal(after.status, 'not_available');
  assert.equal(after.reason, 'seat_ended');
  assert.deepEqual(core.listAvailablePolicyProposals(s), []);
  assert.equal(core.policyFeasibilityReport(s).status, 'seat_ended');
  core.disableRules();
});

test('W3 目标动作：listGoalActions / interpretGoalAction / deviateGoalAction（真实可做性/代价/更新 test_state）', () => {
  core.disableRules();
  const s = mkA();
  const list = core.listGoalActions(s);
  assert.equal(list.ok, true);
  assert.equal(list.status, 'available');
  assert.equal(list.count, 3);
  const g1 = list.goals.find((g) => g.goalId === 'goal.w3.g1');
  const g2 = list.goals.find((g) => g.goalId === 'goal.w3.g2');
  const g3 = list.goals.find((g) => g.goalId === 'goal.w3.g3');
  assert.equal(g1.test_state, 'untested');
  assert.equal(g1.actions.interpret.available, true);
  assert.equal(g1.actions.deviate.available, true);
  assert.equal(g1.costAvailable, false);
  assert.equal(g1.criteria.total, 1);
  assert.equal(g1.criteria.unresolved, 0);
  assert.deepEqual(g1.program_refs, ['program.w3']);
  assert.equal(g2.costAvailable, true);
  assert.deepEqual(g2.deviationCost, { coalition: '失士人支持', precedent: ['废约之例'] });
  assert.equal(g2.criteria.unresolved, 1);
  assert.equal(g3.test_state, 'broken');
  assert.equal(g3.actions.deviate.available, false);
  assert.ok(g3.actions.deviate.reasons.includes('already_broken'));
  // 解释/重释
  const i1 = core.interpretGoalAction(s, { goalId: 'goal.w3.g1', reading: '仓廪实者，民食足也', by: '士人', tradition_refs: ['tradition.agrarian'] });
  assert.equal(i1.ok, true);
  assert.equal(i1.status, 'interpreted');
  assert.equal(i1.test_state, 'reinterpreted');
  assert.equal(i1.interpretation.reading, '仓廪实者，民食足也');
  assert.equal(i1.interpretations, 1);
  assert.ok(Array.isArray(i1.program_refs) && i1.program_refs.includes('program.w3'));
  assert.equal(core.findGoalClaim(s, 'goal.w3.g1').claim.test_state, 'reinterpreted');
  // 缺 reading / 无此 goal / 无 goals
  assert.equal(core.interpretGoalAction(s, { goalId: 'goal.w3.g1' }).code, 'E_GOAL_READING');
  assert.equal(core.interpretGoalAction(s, { goalId: 'goal.ghost', reading: 'x' }).reason, 'goal_not_found');
  assert.equal(core.interpretGoalAction(s, { goalId: 'goal.w3.g1', reading: 'x' }).status, 'interpreted');
  // 偏离/失信
  const d1 = core.deviateGoalAction(s, { goalId: 'goal.w3.g2', reason: '战事起，先征发', by: '执政席' });
  assert.equal(d1.ok, true);
  assert.equal(d1.status, 'deviated');
  assert.equal(d1.test_state, 'broken');
  assert.equal(d1.costAvailable, true);
  assert.deepEqual(d1.deviation_cost, { coalition: '失士人支持', precedent: ['废约之例'] });
  assert.equal(d1.deviation.reason, '战事起，先征发');
  assert.equal(core.findGoalClaim(s, 'goal.w3.g2').claim.test_state, 'broken');
  // 已 broken → not_available already_broken；缺 reason → invalid；无此 goal → goal_not_found
  const d2 = core.deviateGoalAction(s, { goalId: 'goal.w3.g2', reason: '再失一次' });
  assert.equal(d2.ok, false);
  assert.equal(d2.status, 'not_available');
  assert.equal(d2.reason, 'already_broken');
  const d3 = core.deviateGoalAction(s, { goalId: 'goal.w3.g1' });
  assert.equal(d3.status, 'invalid');
  assert.equal(d3.code, 'E_GOAL_REASON');
  assert.equal(core.deviateGoalAction(s, { goalId: 'goal.ghost', reason: 'x' }).reason, 'goal_not_found');
  // 改派（reassignGoal 保持 program_refs 链）
  const r = core.reassignGoal(s, { goalId: 'goal.w3.g1', statement: '仓廪实—足兵', reason: '改弦' });
  assert.equal(r.ok, true);
  assert.deepEqual(core.findGoalClaim(s, 'goal.w3.g1').claim.genealogy.program_refs, ['program.w3']);
  // 列表反映最新状态
  const list2 = core.listGoalActions(s);
  assert.equal(list2.goals.find((g) => g.goalId === 'goal.w3.g2').actions.deviate.available, false);
  assert.equal(list2.goals.find((g) => g.goalId === 'goal.w3.g1').interpretations, 2);
  // 无 goals 的 W0 state → not_available（不臆造）
  const w0 = core.createGame({ seatId: 'seat.w3.a', canonical: CANON, seed: 5 });
  const w0list = core.listGoalActions(w0);
  assert.equal(w0list.ok, false);
  assert.equal(w0list.status, 'not_available');
  assert.equal(w0list.reason, 'no_goal_clusters');
  assert.equal(core.interpretGoalAction(w0, { goalId: 'goal.x', reading: 'r' }).status, 'not_available');
  // 席位结束 → 动作不可用
  core.retireSeat(s);
  const endedList = core.listGoalActions(s);
  assert.equal(endedList.status, 'seat_ended');
  assert.equal(endedList.goals[0].actions.interpret.available, false);
  assert.ok(endedList.goals[0].actions.interpret.reasons.includes('seat_ended'));
  assert.equal(core.interpretGoalAction(s, { goalId: 'goal.w3.g1', reading: 'r' }).reason, 'seat_ended');
  assert.equal(core.deviateGoalAction(s, { goalId: 'goal.w3.g1', reason: 'r' }).reason, 'seat_ended');
  core.disableRules();
});

test('W3 evaluateHistory：多维事实（无总分/排名/善良分）；谁承受/得利/未入账/失信承诺；缺字段 unknown', () => {
  core.disableRules();
  const s = mkA();
  // 生成一条 H 后果（谁承受/执行/未入账）
  core.applyEffectHook(s, { hook: 'emit_consequence', params: H({ who_bears: ['小农', '隐户'], who_orders: '执政席', who_executes: '书吏' }) });
  // 采纳 build 模板（payments: who_pays 小农 / who_benefits 仓廪 / unaccounted 隐户）——史评的谁得利/承担/未入账来自真实条款 payments
  const tk = core.takePolicyProposal(s, { templateRef: 'policy.w3.build' });
  assert.equal(tk.ok, true);
  core.advanceYear(s); // 让 goals 被检验：g1 仓廪≥100 → 初始 100 + flow2 + pre3 + build5 = 110 → fulfilled；g2 未解析 → untested；g3 broken
  core.advanceYear(s);
  const h = core.evaluateHistory(s);
  assert.equal(h.ok, true);
  assert.equal(h.seatId, 'seat.w3.a');
  assert.equal(h.seatName, '测试甲席');
  assert.equal(typeof h.year, 'number');
  assert.equal(h.ending, null);
  for (const key of ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability']) assert.ok(h.dimensions[key], `dimensions.${key}`);
  // production
  assert.ok(h.dimensions.production.registers.some((r) => r.register === 'grain' && r.unit === '石' && typeof r.value === 'number'));
  assert.ok(h.dimensions.production.productionFacts.some((f) => f.fact_key === 'fact.w3.land' && f.magnitude && f.magnitude.unit === '顷'));
  assert.ok(h.dimensions.production.relations.some((r) => r.id === 'relation.w3'));
  // policies（在行条款/提案/谁得利承担未入账）
  assert.ok(h.dimensions.policies.inForce.some((c) => c.policyRef === 'policy.w3.pre'));
  assert.ok(h.dimensions.policies.whoBenefits.includes('仓廪'));
  assert.ok(h.dimensions.policies.whoPays.includes('小农'));
  assert.ok(h.dimensions.policies.unaccounted.includes('隐户'));
  assert.equal(typeof h.dimensions.policies.execution.fulfilled, 'number');
  // ideas
  assert.ok(h.dimensions.ideas.traditions.some((t) => t.local_name === '农本'));
  assert.ok(h.dimensions.ideas.currents.some((c) => c.local_name === '律令秩序' && c.status === 'active'));
  // goals：由 criteria 检验推出（g1 quantity ≥100 → fulfilled；g2 未解析保持 untested；g3 broken）
  assert.deepEqual(h.dimensions.goals.fulfilled, ['goal.w3.g1']);
  assert.deepEqual(h.dimensions.goals.broken, ['goal.w3.g3']);
  assert.ok(h.dimensions.goals.untested.includes('goal.w3.g2'));
  assert.ok(h.dimensions.goals.promisesBroken.some((p) => p.goalId === 'goal.w3.g3' && p.promise === '已失信之诺' || p.goalId === 'goal.w3.g3'));
  assert.ok(h.dimensions.goals.unresolvedCriteria.includes('goal.w3.g2'));
  // consequences H
  assert.ok(h.dimensions.consequences.count >= 2); // 预置 1 + 新发 1
  const hItem = h.dimensions.consequences.items.find((x) => x.harms.includes('加派') && x.who_bears.includes('隐户'));
  assert.ok(hItem, '应有 H 条目（含未入账的隐户）');
  assert.equal(hItem.who_orders, '执政席');
  assert.equal(hItem.who_executes, '书吏');
  assert.ok(hItem.text_concise && hItem.text_explicit, '两档叙述');
  // accountability
  assert.equal(h.dimensions.accountability.whoBears['隐户'] >= 1, true);
  assert.ok(h.dimensions.accountability.whoOrders.includes('执政席'));
  assert.ok(h.dimensions.accountability.whoExecutes.includes('书吏'));
  assert.ok(h.dimensions.accountability.unaccounted.includes('隐户'));
  assert.equal(h.dimensions.accountability.silences, 'unknown');
  // unknown 明确列出缺失（silences 未进 state）
  assert.ok(h.unknown.includes('silences_not_in_state'));
  // 无总分/排名/善良分/解放得分/进度等键（全 JSON 扫描）
  const json = JSON.stringify(h);
  for (const banned of ['"score"', '"totalScore"', '"rank"', '"ranking"', '"victory"', '"goodness"', '"liberationScore"', '"progressScore"', '"legitimacyScore"']) {
    assert.equal(json.includes(banned), false, `evaluateHistory 不应含 ${banned}`);
  }
  assert.equal(Object.prototype.hasOwnProperty.call(h, 'score'), false);
  // W0 无内容 state：不崩；unknown 列出缺失维度
  const w0 = core.createGame({ seatId: 'seat.w3.a', canonical: CANON, seed: 5 });
  const h0 = core.evaluateHistory(w0);
  assert.equal(h0.ok, true);
  assert.ok(h0.unknown.includes('registers_absent'));
  assert.ok(h0.unknown.includes('goals_absent'));
  assert.equal(h0.dimensions.goals.claims.length, 0);
  assert.equal(h0.failureTriggers.available, false);
  // 存读档
  const j = core.serializeGame(s);
  assert.equal(core.serializeGame(core.loadGame(j)), j);
  core.disableRules();
});

test('W3 结局：retireSeat/declareEnding（显式按证据；不自动判定失败/崩解；世界继续；重复已结束）', () => {
  core.disableRules();
  const s = mkA();
  const r = core.retireSeat(s, { reason: '主动交权', title: '退席', summary: 'fixture' });
  assert.equal(r.ok, true);
  assert.equal(r.status, 'retired');
  assert.equal(r.ending.kind, 'retire');
  assert.equal(r.ending.declared, true);
  assert.equal(r.ending.year, -221);
  assert.equal(r.ending.title, '退席');
  assert.equal(r.ending.reason, '主动交权');
  assert.equal(r.ending.declaredBy, 'player');
  assert.equal(s.ending.declared, true);
  assert.equal(s.ended.reason, 'retire');
  assert.equal(s.ended.year, -221);
  assert.equal(r.history.ending.kind, 'retire');
  assert.ok(s.log.some((l) => l.kind === 'seat_retired'));
  // 重复退席/声明 → already_ended（不覆盖）
  const r2 = core.retireSeat(s);
  assert.equal(r2.ok, false);
  assert.equal(r2.status, 'already_ended');
  assert.equal(s.ending.reason, '主动交权');
  assert.equal(core.declareEnding(s, { kind: 'failure', reason: '被推翻' }).status, 'already_ended');
  // 世界继续：退席后时钟仍可推进；玩家动作不可用（见上两测试）
  core.advanceYear(s);
  assert.equal(s.currentYear, -220);
  // 存读档：ending 保留
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(back.ending.kind, 'retire');
  assert.equal(core.serializeGame(back), json);
  // 另一个 state：declareEnding 规则
  const c = mkA();
  // 非 retire 无 reason → invalid，不写 ending
  const bad1 = core.declareEnding(c, { kind: 'failure' });
  assert.equal(bad1.ok, false);
  assert.equal(bad1.status, 'invalid');
  assert.equal(bad1.code, 'E_ENDING_REASON');
  assert.equal(c.ending, undefined);
  const bad2 = core.declareEnding(c, { kind: 'weird', reason: 'x' });
  assert.equal(bad2.code, 'E_ENDING_KIND');
  assert.ok(bad2.allowed.includes('retire') && bad2.allowed.includes('failure') && bad2.allowed.includes('collapse'));
  // 按证据声明 failure
  const ok = core.declareEnding(c, { kind: 'failure', reason: '财政—军事崩溃 + 军队倒戈（fixture 证据）', title: '失势', conditions: ['军队倒戈', '财政崩溃'], evidence_refs: ['ev.failure'] });
  assert.equal(ok.ok, true);
  assert.equal(ok.status, 'declared');
  assert.equal(c.ending.kind, 'failure');
  assert.equal(c.ending.declaredBy, 'engine-end');
  assert.deepEqual(c.ending.conditions, ['军队倒戈', '财政崩溃']);
  assert.deepEqual(c.ending.evidence_refs, ['ev.failure']);
  assert.ok(c.log.some((l) => l.kind === 'ending_declared'));
  assert.equal(ok.history.ending.kind, 'failure');
  // retire 可无 reason（默认 active_retirement）
  const d = mkA();
  const rd = core.declareEnding(d, { kind: 'retire' });
  assert.equal(rd.ok, true);
  assert.equal(rd.ending.reason, 'active_retirement');
  core.disableRules();
});

test('W3 继任/换席：listSuccessorOptions 读 canonical 边（全候选+标注）；succeedTo 要求已结束+合法边+内容；不继承资源/不读档', async () => {
  core.disableRules();
  const s = mkA();
  // 尚未结束：候选仍列出，但 selectableNow=false 且 reasons 含 seat_not_ended；不能继任
  const opts = core.listSuccessorOptions(s, { canonical: CANON });
  assert.equal(opts.ok, true);
  assert.equal(opts.status, 'available');
  assert.equal(opts.count, 3, '仅 from=甲席 的边（不含反向边）');
  const byId = Object.fromEntries(opts.options.map((o) => [o.edgeId, o]));
  assert.ok(!byId['edge.reverse']);
  const cur = byId['edge.current'];
  assert.equal(cur.toType, 'seat');
  assert.equal(cur.toSeatId, 'seat.w3.b');
  assert.equal(cur.toId, 'seat.w3.b');
  assert.equal(cur.toName, '测试乙席');
  assert.equal(cur.edgeKind, 'succession');
  assert.equal(cur.certainty, 'conditional');
  assert.equal(cur.evidenceStatus, 'w1_working');
  assert.deepEqual(cur.conditions, ['cond.x']);
  assert.deepEqual(cur.evidence, ['ev.edge']);
  assert.deepEqual(cur.disputes, ['待考']);
  assert.equal(cur.status, 'w1_working');
  assert.equal(cur.timing.relation, 'current');
  assert.equal(cur.timing.isDue, true);
  assert.equal(cur.selectableNow, false);
  assert.ok(cur.reasons.includes('seat_not_ended'));
  assert.equal(cur.requiresContent, true);
  const fut = byId['edge.future'];
  assert.equal(fut.timing.relation, 'future');
  assert.ok(fut.reasons.includes('edge_year_in_future'));
  assert.equal(fut.selectableNow, false);
  assert.equal(fut.edgeKind, 'conquest');
  const ai = byId['edge.ai'];
  assert.equal(ai.toType, 'ai');
  assert.equal(ai.toAiId, 'ai.w3.x');
  assert.equal(ai.toSeatId, null);
  assert.ok(ai.reasons.includes('target_ai_entity_not_playable_w3'));
  assert.equal(ai.selectableNow, false);
  // 未结束不能继任
  assert.equal(core.succeedTo(s, { edgeId: 'edge.current', content: TARGET_B, canonical: CANON }).reason, 'seat_not_ended');
  // 结束
  core.retireSeat(s);
  const opts2 = core.listSuccessorOptions(s, { canonical: CANON });
  assert.equal(opts2.ended, true);
  assert.equal(opts2.options.find((o) => o.edgeId === 'edge.current').selectableNow, true);
  assert.equal(opts2.options.find((o) => o.edgeId === 'edge.current').reasons.length, 0);
  // 计划
  const plan = core.planSuccession(s, { toId: 'seat.w3.b', canonical: CANON });
  assert.equal(plan.ok, true);
  assert.equal(plan.status, 'planned');
  assert.equal(plan.plan.toSeatId, 'seat.w3.b');
  assert.equal(plan.plan.fromSeatId, 'seat.w3.a');
  assert.deepEqual(plan.plan.allowedEntryYears, [200]);
  assert.equal(plan.plan.suggestedEntryYear, 200);
  assert.equal(plan.plan.requiresContent, true);
  // 无此边：不自由跳（seat.w3.other 不在 canonical）
  assert.equal(core.succeedTo(s, { toId: 'seat.nope', content: TARGET_B, canonical: CANON }).reason, 'no_successor_edge');
  // 目标为 AI 实体 → 不可入
  const aiTry = core.succeedTo(s, { edgeId: 'edge.ai', content: TARGET_B, canonical: CANON });
  assert.equal(aiTry.ok, false);
  assert.equal(aiTry.reason, 'target_ai_entity_not_playable_w3');
  // 未来边 → 尚未到达
  const futTry = core.succeedTo(s, { edgeId: 'edge.future', content: TARGET_B, canonical: CANON });
  assert.equal(futTry.ok, false);
  assert.equal(futTry.reason, 'edge_year_in_future');
  // 无内容 → 不可入（待内容，不造假）
  const noContent = core.succeedTo(s, { edgeId: 'edge.current', canonical: CANON });
  assert.equal(noContent.ok, false);
  assert.equal(noContent.reason, 'target_content_required');
  assert.equal(noContent.targetSeatId, 'seat.w3.b');
  // entryYear 不允许
  const badYear = core.succeedTo(s, { edgeId: 'edge.current', entryYear: 12345, content: TARGET_B, canonical: CANON });
  assert.equal(badYear.ok, false);
  assert.equal(badYear.reason, 'entry_year_not_allowed');
  assert.deepEqual(badYear.allowedEntryYears, [200]);
  // 正式继任（提供目标席内容）
  const oldJson = core.serializeGame(s);
  const res = core.succeedTo(s, { edgeId: 'edge.current', content: TARGET_B, canonical: CANON });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.status, 'succeeded');
  const next = res.state;
  assert.notEqual(next, s);
  assert.equal(next.seatId, 'seat.w3.b');
  assert.equal(next.currentYear, 200);
  assert.equal(next.entryYear, 200);
  assert.equal(next.time.bandId, 'B2');
  assert.equal(next.worldMode, s.worldMode);
  assert.equal(next.seed, s.seed);
  assert.equal(next.ending, null);
  assert.ok(next.rules && next.rules.enabled === true, '目标席内容应启用规则');
  // 不继承旧席资源：旧席 actors/条款/领域量都不在新 state
  assert.equal(next.actors['actor.clerks'], undefined);
  assert.equal(next.policies.clauses['clause.policy.w3.pre'], undefined);
  assert.equal(next.registers['OZ-01'].grain.value, 7, '新席领域量来自目标内容（非旧席 100+）');
  assert.equal(next.actors['actor.b.official'].name, '乙席之吏');
  assert.equal(next.goalClusters['goal_cluster.seat.w3.a'], undefined);
  // 世界继续/继任元数据
  const cont = next.meta.continuation;
  assert.equal(cont.fromSeatId, 'seat.w3.a');
  assert.equal(cont.fromYear, -221);
  assert.equal(cont.toSeatId, 'seat.w3.b');
  assert.equal(cont.edgeId, 'edge.current');
  assert.equal(cont.worldContinues, true);
  assert.equal(cont.inheritsResources, false);
  assert.equal(cont.fromEnding.kind, 'retire');
  assert.ok(next.log.some((l) => l.kind === 'succeeded_from'));
  // 旧 state 不被修改（不读档回溯/不改旧局）
  assert.equal(core.serializeGame(s), oldJson);
  // 新 state 可推进 + 存读档
  core.advanceYear(next);
  assert.equal(next.currentYear, 201);
  const nj = core.serializeGame(next);
  assert.equal(core.serializeGame(core.loadGame(nj)), nj);
  // changeSeat 是 succeedTo 别名
  assert.equal(core.changeSeat, core.succeedTo);
  // canonical 未加载 → not_available（不抛）
  core.resetCanonical();
  try {
    const nc = core.listSuccessorOptions(s, { canonical: undefined });
    assert.equal(nc.ok, false);
    assert.equal(nc.reason, 'canonical_not_loaded');
    assert.equal(core.succeedTo(s, { toId: 'seat.w3.b', content: TARGET_B }).reason, 'canonical_not_loaded');
  } finally {
    await core.ensureCanonical();
  }
  core.disableRules();
});

test('真实 pack（joseon）：listAvailablePolicyProposals 有可行项 → takePolicyProposal 采纳 → 推进 → clause/tickLog；存读档（缺包/不可用则 skip）', async (t) => {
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
  const seatId = 'seat.northeast-asia.joseon';
  const seat = canon.seatById[seatId];
  if (!seat) {
    t.skip('canonical 无 joseon 席');
    return;
  }
  let res;
  try {
    res = await rt.loadSeatContent(seatId, seat.entryYear);
  } catch (e) {
    t.skip('loadSeatContent 抛错：' + (e && e.message));
    return;
  }
  if (!res || !res.ok || !res.bundle) {
    t.skip('joseon seat pack 不可用：' + (res && res.errors ? res.errors.slice(0, 2).map((e) => `${e.code ?? e.rule_id ?? ''} ${String(e.message ?? '').slice(0, 80)}`).join(' | ') : 'missing'));
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    const state = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: 'auto' });
    assert.equal(state.rules?.enabled, true);
    const avail = core.listAvailablePolicyProposals(state);
    t.diagnostic(`joseon entry=${seat.entryYear} templates=${Object.keys(state.policyTemplates).length} available=${avail.length} → ${avail.map((a) => a.templateRef).join(', ')}`);
    assert.ok(Array.isArray(avail));
    assert.ok(avail.length >= 1, 'joseon pack 应至少有 1 个可行政策模板（W3 验收：真实政策可行项）');
    const first = avail[0];
    assert.equal(typeof first.templateRef, 'string');
    assert.equal(typeof first.name, 'string');
    assert.equal(first.feasibility.ok, true);
    assert.ok(Array.isArray(first.executors));
    // 采纳
    const t1 = core.takePolicyProposal(state, { templateRef: first.templateRef });
    assert.equal(t1.ok, true, JSON.stringify(t1.reasons || t1.message));
    assert.equal(t1.status, 'adopted');
    assert.ok(t1.clauseId);
    const clause = state.policies.clauses[t1.clauseId];
    assert.equal(clause.status, 'in_force');
    assert.equal(clause.adoptedYear, seat.entryYear);
    assert.ok(state.policyProposals[t1.proposalId].status === 'adopted');
    assert.ok(!core.listAvailablePolicyProposals(state).some((a) => a.templateRef === first.templateRef), '已采纳模板不再列为可提');
    // 推进 2 年 → 真实 tickLog（execution/year/phi…）与 clause 状态
    core.advanceYear(state, { years: 2 });
    assert.equal(state.currentYear, seat.entryYear + 2);
    const kinds = [...new Set(state.tickLog.map((x) => x.kind))];
    t.diagnostic(`after +2y: kinds=${kinds.join(',')} counters=${JSON.stringify({ fulfilled: state.counters.rules.fulfilled, unfulfilled: state.counters.rules.unfulfilled, distorted: state.counters.rules.distorted, expired: state.counters.rules.expired })}`);
    assert.ok(kinds.includes('year'));
    assert.ok(kinds.includes('execution') || state.log.some((l) => l.kind === 'rule_note' && l.note === 'unstructured_terms'));
    // 目标动作/史评/继任候选在真实 pack 上可用
    const ga = core.listGoalActions(state);
    assert.equal(ga.ok, true);
    assert.ok(ga.goals.length >= 1);
    const hist = core.evaluateHistory(state);
    assert.equal(hist.ok, true);
    assert.ok(hist.dimensions.production.registers.length >= 1);
    assert.ok(hist.dimensions.policies.inForce.some((c) => c.clauseId === t1.clauseId));
    const so = core.listSuccessorOptions(state);
    assert.equal(so.ok, true);
    assert.ok(Array.isArray(so.options) && so.options.length >= 1, 'canonical 继任图谱应有 joseon 出发的边');
    // 存读档
    const json = core.serializeGame(state);
    assert.equal(core.serializeGame(core.loadGame(json)), json);
    t.diagnostic(`joseon history unknown=${hist.unknown.length} successors=${so.options.length}`);
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});

test('真实 pack（qin-han）：政策报告/目标动作/史评/继任候选可用（缺包则 skip）', async (t) => {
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
  const seatId = 'seat.east-asia-core.qin-han';
  const seat = canon.seatById[seatId];
  let res;
  try {
    res = seat ? await rt.loadSeatContent(seatId, seat.entryYear) : null;
  } catch (e) {
    res = null;
  }
  if (!seat || !res || !res.ok || !res.bundle) {
    t.skip('qin-han seat pack 不可用');
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    const state = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: 'auto' });
    assert.equal(state.rules?.enabled, true);
    const report = core.policyFeasibilityReport(state);
    assert.equal(report.ok, true);
    t.diagnostic(`qin-han templates=${Object.keys(state.policyTemplates).length} available=${report.available.map((a) => a.templateRef).join(',') || '(none)'} blocked=${report.blocked.map((b) => b.templateRef + ':' + b.reasons[0]).join(' | ')} alreadyInForce=${report.alreadyInForce.join(',')}`);
    // junxian/bianhu 已在行 → 出现在 alreadyInForce；不把已在行/不可行当可提
    assert.ok(report.alreadyInForce.length >= 1, '秦汉应有已在行条款的模板（junxian/bianhu）');
    for (const a of report.available) assert.equal(a.feasibility.ok, true);
    assert.deepEqual(core.listAvailablePolicyProposals(state), report.available);
    // 目标动作：有 goals，可做性真实
    const ga = core.listGoalActions(state);
    assert.equal(ga.ok, true);
    assert.ok(ga.goals.length >= 1);
    for (const g of ga.goals) {
      assert.equal(typeof g.actions.interpret.available, 'boolean');
      assert.ok(Array.isArray(g.actions.interpret.reasons));
    }
    // 史评：多维；真实内容应使 production/policies/ideas/goals 至少部分 available
    const hist = core.evaluateHistory(state);
    assert.equal(hist.ok, true);
    assert.ok(hist.dimensions.production.available);
    assert.ok(hist.dimensions.policies.available);
    assert.ok(hist.dimensions.ideas.available);
    assert.ok(hist.dimensions.goals.available);
    assert.ok(hist.dimensions.consequences.available);
    assert.ok(hist.unknown.includes('silences_not_in_state'));
    // 继任候选：canonical 480 条中 from 秦汉的 4 条
    const so = core.listSuccessorOptions(state);
    assert.equal(so.ok, true);
    assert.equal(so.options.length, 4);
    assert.ok(so.options.every((o) => o.fromSeatId === seatId));
    assert.ok(so.options.every((o) => typeof o.certainty === 'string' && Array.isArray(o.conditions) && Array.isArray(o.evidence)));
    // 未结束不能继任
    const tryS = core.succeedTo(state, { edgeId: so.options[0].edgeId, content: makeBundle(), canonical: canon });
    assert.equal(tryS.ok, false);
    assert.equal(tryS.reason, 'seat_not_ended');
    t.diagnostic(`qin-han successor[0]=${so.options[0].edgeId}→${so.options[0].toType}:${so.options[0].toSeatId ?? so.options[0].toAiId} timing=${so.options[0].timing.relation}`);
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});
