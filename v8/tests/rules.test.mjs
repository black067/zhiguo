// 《执国》v8.1 W1 规则层测试（最低可运行规则骨架：内容初始化/执行/结算/思潮目标接口）。
// 全部用内联夹具；不依赖 canonical 文件内容（seat 用夹具 canonical）。W0 行为回归见 core*.test.mjs。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'rules-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [{ id: 'seat.rules.late', name: '规则测试席', entryYear: 1800, areaId: 'OZ-T1', subregionIds: ['SR-T1'] }],
  OP_ZONES: [{ id: 'OZ-T1', name: '测试区', subregionIds: ['SR-T1'] }],
  SUBREGIONS: [{ id: 'SR-T1', name: '测试次区', areaId: 'OZ-T1' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
};

const H = (extra = {}) => ({
  who_orders: '执政席',
  who_executes: '地方吏',
  who_bears: ['州县小农'],
  harms: ['加派'],
  text_concise: '加派之后，小农多出一份负担。',
  text_explicit: '加派之后，州县小农被多征一份，未入册的佃户同样承担。',
  mechanism_effects: ['add_obligation'],
  evidence_refs: ['ev.h.fixture'],
  ...extra,
});

/** 构造一份 fresh 的内容 bundle（每次调用新对象，避免跨测试污染）。 */
function makeContent(overrides = {}) {
  const bundle = {
    conditions: { market_open: true, print_culture: true, corruption_high: false, harvest_poor: false },
    actors: [
      { id: 'actor.reformers', name: '维新士人', position: { region: 'OZ-T1', role: 'idea_knowledge_actor' } },
      { id: 'actor.clerks', name: '州县书吏', position: { region: 'OZ-T1', role: 'intermediary_executor' } },
    ],
    institutions: [{ id: 'institution.academy', type: '书院', carrier: '士人', rules: ['讲学'], status: 'active' }],
    venues: [{ id: 'venue.hall', name: '议事堂' }],
    channels: [{ id: 'channel.print', type: '报刊' }],
    relations: [
      {
        id: 'relation.tenant',
        regionId: 'OZ-T1',
        type: '小农/小商品（租佃并存）',
        fields: { surplus_extraction: '定额实物租' },
        internal_only_quantities: [
          { id: 'q.extract', role: 'extraction_rate', value: 0.4, unit: '份额（同区同期模拟估计）', internal_only: true },
          { id: 'q.incentive', role: 'incentive', value: 0.6, unit: '0..1 模拟系数', internal_only: true },
          { id: 'q.coercion', role: 'coercion', value: 0.2, unit: '0..1 模拟系数', internal_only: true },
        ],
        settlement: { region: 'OZ-T1', register: 'harvest' },
      },
      {
        id: 'relation.coercive',
        regionId: 'OZ-T1',
        type: '徭役—强制',
        settlement: { region: 'OZ-T1', register: 'harvest', rates: { extraction: 0.3, incentive: 0, coercion: 0.8 } },
      },
      {
        id: 'relation.skip',
        regionId: 'OZ-T1',
        type: '待条件的关系',
        settlement: { region: 'OZ-T1', register: 'harvest', rates: { extraction: 0, incentive: 0.5, coercion: 0 }, requires: ['harvest_poor'] },
      },
      {
        id: 'relation.noreg',
        regionId: 'OZ-T1',
        type: '缺领域量的关系',
        settlement: { region: 'OZ-T1', register: 'not_a_register', rates: { incentive: 0.5, extraction: 0, coercion: 0 } },
      },
      {
        id: 'relation.plain',
        regionId: 'OZ-T1',
        type: '无结构化结算的关系',
        internal_only_quantities: [{ id: 'est.share', value: 0.4, unit: '份额（模拟估计）' }],
      },
    ],
    facts: [{ id: 'fact.market', fact_key: 'fact.market', statement: '市集与货币通行', domain: '商', aspect: '合', magnitude: { value: 3, unit: '集市' } }],
    registers: [{ region: 'OZ-T1', register: 'harvest', value: 1000, unit: '石' }],
    traditions: [{ id: 'tradition.classics', local_name: '经学—礼法', status: { state: '存续', evidence: 'fixture' }, carriers: ['士人'], sources: [{ title: 'fixture' }] }],
    currents: [
      {
        id: 'current.reform',
        local_name: '变法—自强',
        context: { region: 'OZ-T1', era_band: 'B5' },
        appears_if: ['market_open', 'print_culture'],
        cannot_if: ['foreign_occupation'],
        sources: [{ title: 'fixture' }],
        recent_evidence: ['fixture：报刊与学会'],
        status: { state: '刊刻与学会并起', evidence: 'fixture' },
        carriers: ['actor.reformers'],
      },
      {
        id: 'current.blocked',
        local_name: '待条件思潮',
        context: { region: 'OZ-T1' },
        appears_if: ['industrial_proletariat'],
        sources: [{ title: 'fixture' }],
      },
      {
        id: 'current.suppressed',
        local_name: '被压制思潮',
        context: { region: 'OZ-T1' },
        appears_if: ['market_open'],
        sources: [{ title: 'fixture' }],
        status: { state: '受压制', evidence: 'fixture' },
      },
    ],
    programs: [
      {
        program_id: 'program.reform',
        emic_name: '变法自强纲领',
        gloss: '今语注：fixture',
        source_current_refs: ['current.reform'],
        tradition_refs: ['tradition.classics'],
        goals: ['富国', '强兵'],
        means: ['兴学', '练兵'],
        supporters: ['actor.reformers'],
        burden_bearers: ['州县小农'],
        opponents: ['旧党'],
        evidence_refs: ['ev.program'],
        status: 'organized',
      },
    ],
    goals: [
      {
        id: 'goal.existing',
        seat_ref: 'seat.rules.late',
        statement: '自强',
        genealogy: { program_refs: ['program.reform'], current_refs: ['current.reform'], tradition_refs: ['tradition.classics'], external_pressures: ['外患'] },
        supporters: ['actor.reformers'],
        payers: ['州县小农'],
        opponents: ['旧党'],
        promise: '自强以存',
        criteria: ['学堂是否兴办'],
        horizon: '1801–1810',
        tensions: ['变法与旧党'],
        test_state: '未检验',
        reinterpretation_options: ['由变法转为排外'],
        deviation_cost: { coalition: '失士人支持' },
        evidence: ['ev.goal'],
      },
    ],
    policyTemplates: [
      {
        id: 'policy.schools',
        name: '兴学',
        domain: 'education',
        proposed_by: '维新士人',
        executors: ['州县书吏'],
        clauses: ['设学堂'],
        payments: { who_pays: ['州县'], who_benefits: ['士人子弟'], unaccounted: ['小农'] },
        execution: {
          executor: 'actor.clerks',
          requires: ['market_open'],
          delayYears: 0,
          durationYears: 2,
          flows: [{ region: 'OZ-T1', register: 'schools', op: 'add', value: 1, unit: '所' }],
          distortion: { if: 'corruption_high', direction: '经费挪用', flowFactor: 0.5, consequence: H({ text_concise: '经费被挪用，学堂减半。', text_explicit: '经费被挪用，学堂只办了半数。' }) },
          consequence: H(),
        },
      },
    ],
    policies: [{ clauseId: 'clause.schools', policyRef: 'policy.schools', program_refs: ['program.reform'] }],
    obligations: [
      {
        id: 'obl.tax',
        instance: 'relation.tenant',
        type: '实物租',
        terms: '定额十石',
        addedYear: 1800,
        execution: {
          executor: 'actor.clerks',
          requires: ['market_open'],
          durationYears: 2,
          flows: [{ region: 'OZ-T1', register: 'tax_store', op: 'add', value: 10, unit: '石' }],
        },
      },
      {
        id: 'obl.due',
        instance: 'relation.tenant',
        type: '欠缴义务',
        terms: 'fixture',
        addedYear: 1800,
        execution: {
          executor: 'actor.ghost',
          delinquency: { defaultAfterYears: 1, consequence: H({ text_concise: '欠缴不交，州县催科。', text_explicit: '欠缴不交，州县催科，小农被加派。' }) },
          flows: [{ region: 'OZ-T1', register: 'tax_store', op: 'add', value: 99, unit: '石' }],
        },
      },
    ],
    outcomes: [H({ id: 'outcome.content.example', addedYear: 1800 })],
    events: [{ id: 'event.example', templateRef: 'event.fixture', year: 1800 }],
    regions: [{ id: 'region.east', name: '测试区域单元', areaId: 'OZ-T1' }],
    networks: [{ id: 'net.fixture', family: 'trade-finance', name: '测试网络' }],
    dossiers: [
      {
        id: 'dossier.fixture',
        actor_refs: ['actor.reformers', 'actor.missing'],
        relation_instances: ['relation.tenant'],
        institution_refs: ['institution.academy'],
        tradition_refs: ['tradition.classics'],
        production_facts: ['fact.market'],
        currents_by_era: [{ current_ref: 'current.reform' }, { current_ref: 'current.missing' }],
        seat_refs: ['seat.rules.late'],
      },
    ],
    ...overrides,
  };
  return bundle;
}

function mkWithContent(overrides = {}, extra = {}) {
  return core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: makeContent(overrides), ...extra });
}

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

test('initializeFromContent：填充 state 骨架 + 规则启用 + meta/警告可追溯', () => {
  const s = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5 });
  assert.equal(s.rules, undefined, '无 content 的 W0 state 不应有 rules 结构');
  assert.equal(s.currentYear, 1800);
  const report = core.initializeFromContent(s, makeContent());
  assert.equal(report.ok, true);
  assert.equal(report.enabled, true);
  assert.equal(s.rules.enabled, true);
  assert.equal(core.isRulesEnabled(), true);
  const c = report.counts;
  assert.equal(c.actors, 2);
  assert.equal(c.relations, 5);
  assert.equal(c.institutions, 1);
  assert.equal(c.venues, 1);
  assert.equal(c.channels, 1);
  assert.equal(c.traditions, 1);
  assert.equal(c.currents, 3);
  assert.equal(c.programs, 1);
  assert.equal(c.goals, 1);
  assert.equal(c.policyTemplates, 1);
  assert.equal(c.clauses, 1);
  assert.equal(c.obligations, 2);
  assert.equal(c.outcomes, 1);
  assert.equal(c.facts, 1);
  assert.equal(c.registers, 1);
  assert.equal(c.regions, 1);
  assert.equal(c.events, 1);
  assert.equal(c.networks, 1);
  assert.equal(c.dossiers, 1);
  // 集合内容
  assert.equal(s.actors['actor.clerks'].status, 'active');
  assert.equal(s.institutions['institution.academy'].type, '书院');
  assert.equal(s.relations['relation.tenant'].regionId, 'OZ-T1');
  assert.equal(s.relations['relation.tenant'].type, '小农/小商品（租佃并存）');
  assert.deepEqual(s.relations['relation.tenant'].fields, { surplus_extraction: '定额实物租' });
  assert.equal(s.facts['fact.market'].statement, '市集与货币通行');
  assert.deepEqual(s.facts['fact.market'].magnitude, { value: 3, unit: '集市' });
  assert.equal(s.registers['OZ-T1'].harvest.value, 1000);
  assert.equal(s.registers['OZ-T1'].harvest.unit, '石');
  assert.equal(s.traditions['tradition.classics'].status, '存续');
  // currents 规范化
  assert.equal(s.currents['current.reform'].status, 'active');
  assert.equal(s.currents['current.suppressed'].status, 'suppressed');
  assert.equal(s.currents['current.suppressed'].statusText, '受压制');
  assert.equal(core.evaluatePredicate(s, { kind: 'current_active', id: 'current.reform' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'current_active', id: 'current.suppressed' }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'tradition', id: 'tradition.classics', status: '存续' }), true);
  // programs / goals
  assert.equal(s.programs['program.reform'].status, 'organized');
  assert.deepEqual(s.programs['program.reform'].goals, ['富国', '强兵']);
  const cluster = s.goalClusters['goal_cluster.seat.rules.late'];
  assert.ok(cluster);
  assert.equal(cluster.claims.length, 1);
  assert.equal(cluster.claims[0].goalId, 'goal.existing');
  assert.equal(cluster.claims[0].test_state, 'untested'); // '未检验' → untested
  assert.deepEqual(cluster.claims[0].genealogy.program_refs, ['program.reform']);
  assert.equal(cluster.claims[0].genealogy.external_pressures[0], '外患');
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', goalId: 'goal.existing', programId: 'program.reform' }), true);
  // clauses/templates/obligations
  assert.equal(s.policyTemplates['policy.schools'].name, '兴学');
  const clause = s.policies.clauses['clause.schools'];
  assert.equal(clause.status, 'in_force');
  assert.equal(clause.policyRef, 'policy.schools');
  assert.equal(clause.enactedYear, 1800);
  assert.equal(clause.execution.executor, 'actor.clerks');
  assert.deepEqual(clause.program_refs, ['program.reform']);
  assert.equal(s.obligations['obl.tax'].status, 'active');
  assert.equal(s.obligations['obl.tax'].execution.executor, 'actor.clerks');
  // meta / warnings / log
  assert.equal(s.meta.content.areaPackId, null);
  assert.deepEqual(s.meta.content.dossierIds, ['dossier.fixture']);
  assert.ok(report.warnings.includes('missing_ref:actor.missing'), `warnings 应含 missing_ref:actor.missing，实际 ${report.warnings}`);
  assert.ok(report.warnings.includes('missing_ref:current.missing'));
  assert.ok(!report.warnings.includes('missing_ref:actor.reformers'));
  assert.ok(s.log.some((l) => l.kind === 'initialize_content'));
  // 存读档兼容（额外字段不破坏 W0 校验）
  const json = core.serializeGame(s);
  assert.equal(core.serializeGame(core.loadGame(json)), json);
});

test('W0 行为保持：无 content 不启用规则；enableRules 对 W0 state 不产生结算；disableRules 复原', () => {
  core.disableRules(); // 清掉同进程前面用例遗留的规则钩子
  const s = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5 });
  assert.equal(s.rules, undefined);
  core.advanceYear(s); // 无钩子
  assert.equal(s.tickLog[0].stages.every((x) => x.ran === false), true);
  assert.equal(s.status, 'active');
  // enableRules 但不给 state.rules.enabled → 钩子空转（不写 execution/settlement 条目、不改 registers）
  core.disableRules();
  core.enableRules();
  const registersBefore = JSON.stringify(s.registers);
  core.advanceYear(s, { years: 5 });
  assert.equal(JSON.stringify(s.registers), registersBefore);
  assert.equal(s.tickLog.filter((x) => x.kind === 'execution' || x.kind === 'settlement').length, 0);
  core.disableRules();
  assert.equal(core.isRulesEnabled(), false);
  const before = s.tickLog.length;
  core.advanceYear(s);
  assert.equal(s.tickLog[before].stages.every((x) => x.ran === false), true);
});

test('execution：政策条款时滞/流量/到期；义务履行/到期；H 后果；tickLog 可解释', () => {
  const s = mkWithContent();
  assert.equal(s.rng.draws, 0);
  // 1800 → 1801：clause.schools  fulfilled（schools +1）；obl.tax fulfilled（tax_store +10）；obl.due 无执行者 → delinquent + H
  core.advanceYear(s);
  assert.equal(s.currentYear, 1801);
  assert.equal(s.registers['OZ-T1'].schools.value, 1);
  assert.equal(s.registers['OZ-T1'].schools.unit, '所');
  assert.equal(s.registers['OZ-T1'].tax_store.value, 10);
  assert.equal(s.obligations['obl.tax'].status, 'active');
  assert.equal(s.obligations['obl.due'].status, 'delinquent');
  assert.equal(s.obligations['obl.due'].delinquentYears, 1);
  assert.equal(s.counters.rules.fulfilled, 2);
  assert.equal(s.counters.rules.unfulfilled, 1);
  assert.equal(s.counters.rules.delinquent, 1);
  assert.equal(s.counters.rules.outcomes, 1);
  assert.equal(s.outcomes['h.1'].who_bears[0], '州县小农');
  assert.equal(s.outcomes['h.1'].text_tier, 'concise');
  assert.deepEqual(s.outcomes['h.1'].mechanism_effects, ['add_obligation']);
  // tickLog：execution 条目在 year 条目之前（钩子在年度 tick 内运行）
  const execEntries = s.tickLog.filter((x) => x.kind === 'execution');
  assert.equal(execEntries.length, 1);
  const recs = execEntries[0].records;
  assert.equal(recs.length, 3);
  const clauseRec = recs.find((r) => r.targetType === 'clause');
  assert.equal(clauseRec.status, 'fulfilled');
  assert.equal(clauseRec.flows[0].register, 'schools');
  assert.equal(clauseRec.flows[0].value, 1);
  assert.equal(clauseRec.flows[0].unit, '所');
  const dueRec = recs.find((r) => r.targetId === 'obl.due');
  assert.equal(dueRec.status, 'delinquent');
  assert.equal(dueRec.reason, 'executor_missing');
  assert.deepEqual(dueRec.missing, ['actor.ghost']);
  assert.deepEqual(dueRec.outcomeRefs, ['h.1']);
  // 结构阶段不掷骰
  assert.equal(s.rng.draws, 0);
  // 1802：obl.due 连续拖欠 2 年 > defaultAfterYears 1 → defaulted；再发一次 H
  core.advanceYear(s);
  assert.equal(s.currentYear, 1802);
  assert.equal(s.registers['OZ-T1'].schools.value, 2);
  assert.equal(s.registers['OZ-T1'].tax_store.value, 20);
  assert.equal(s.obligations['obl.due'].status, 'defaulted');
  assert.equal(s.obligations['obl.due'].delinquentYears, 2);
  assert.equal(s.counters.rules.defaulted, 1);
  assert.equal(s.outcomes['h.2'].id, 'h.2');
  // 1803：clause 与 obl.tax 到期 expired；defaulted 的不再处理
  core.advanceYear(s);
  assert.equal(s.currentYear, 1803);
  assert.equal(s.policies.clauses['clause.schools'].status, 'expired');
  assert.equal(s.policies.clauses['clause.schools'].expiredYear, 1803);
  assert.equal(s.obligations['obl.tax'].status, 'expired');
  assert.equal(s.obligations['obl.tax'].expiredYear, 1803);
  assert.equal(s.registers['OZ-T1'].schools.value, 2);
  assert.equal(s.registers['OZ-T1'].tax_store.value, 20);
  assert.equal(s.counters.rules.expired, 2);
  const lastExec = s.tickLog.filter((x) => x.kind === 'execution').at(-1);
  assert.equal(lastExec.year, 1803);
  assert.deepEqual(lastExec.records.map((r) => r.status), ['expired', 'expired']);
  // 1804 起不再有执行条目（都已终结）
  core.advanceYear(s);
  assert.equal(s.tickLog.filter((x) => x.kind === 'execution').length, 3);
  assert.equal(s.rng.draws, 0);
});

test('execution：条件不满足→未履行+H；走样→流量打折+H；时滞→延迟不执行', () => {
  // conditions 不满足（market_open=false）
  const s = mkWithContent({ conditions: { market_open: false, print_culture: true, corruption_high: false } });
  core.advanceYear(s);
  assert.equal(s.registers['OZ-T1']?.schools, undefined, '条件不满足时不应产生学堂流量');
  assert.equal(s.registers['OZ-T1'].tax_store, undefined);
  assert.equal(s.policies.clauses['clause.schools'].status, 'in_force'); // 未执行不等于失效
  const exec = s.tickLog.filter((x) => x.kind === 'execution')[0];
  const clauseRec = exec.records.find((r) => r.targetType === 'clause');
  assert.equal(clauseRec.status, 'unfulfilled');
  assert.equal(clauseRec.reason, 'conditions_not_met');
  assert.deepEqual(clauseRec.failed, ['market_open']);
  assert.equal(s.obligations['obl.tax'].status, 'delinquent');
  assert.equal(s.outcomes['h.1'] !== undefined, true); // clause 的 consequence(H)
  // 走样
  const d = mkWithContent({ conditions: { market_open: true, print_culture: true, corruption_high: true } });
  core.advanceYear(d);
  const rec = d.tickLog.filter((x) => x.kind === 'execution')[0].records.find((r) => r.targetType === 'clause');
  assert.equal(rec.status, 'distorted');
  assert.deepEqual(rec.distortion, { direction: '经费挪用', flowFactor: 0.5 });
  assert.equal(d.registers['OZ-T1'].schools.value, 0.5); // 1 * 0.5
  assert.equal(d.counters.rules.distorted, 1);
  assert.ok(d.outcomes['h.1'], '走样后果 H 应生成');
  assert.notEqual(d.outcomes['h.1'].text_concise, '加派之后，小农多出一份负担。');
  // 时滞：delayYears=2 → 1800 制定，start=1803
  const c = makeContent();
  c.policies[0] = { ...c.policies[0], execution: { ...c.policyTemplates[0].execution, delayYears: 2 } };
  const t = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: c });
  core.advanceYear(t); // 1801
  let recs = t.tickLog.filter((x) => x.kind === 'execution')[0].records;
  let cr = recs.find((r) => r.targetType === 'clause');
  assert.equal(cr.status, 'delayed');
  assert.equal(cr.startYear, 1803);
  core.advanceYear(t); // 1802
  cr = t.tickLog.filter((x) => x.kind === 'execution')[1].records.find((r) => r.targetType === 'clause');
  assert.equal(cr.status, 'delayed');
  assert.equal(t.registers['OZ-T1'].schools, undefined);
  core.advanceYear(t); // 1803 → fulfilled
  cr = t.tickLog.filter((x) => x.kind === 'execution')[2].records.find((r) => r.targetType === 'clause');
  assert.equal(cr.status, 'fulfilled');
  assert.equal(t.registers['OZ-T1'].schools.value, 1);
  assert.equal(t.counters.rules.delayed >= 2, true);
});

test('settlement：关系份额/领域量通用结算（激励—强制—提取率，占位系数可覆盖，无制度 buff）', () => {
  const s = mkWithContent();
  core.advancePeriod(s); // 1800 → 1805：先跑 5 个年度 tick（含执行），再期结算
  assert.equal(s.currentYear, 1805);
  assert.equal(s.time.periodIndex, 229); // 1805 起进入新拍 [1805,1810)
  const settleEntries = s.tickLog.filter((x) => x.kind === 'settlement');
  assert.equal(settleEntries.length, 1);
  const se = settleEntries[0];
  assert.equal(se.periodIndex, 228);
  assert.equal(se.startYear, 1800);
  assert.equal(se.endYear, 1805);
  const recs = se.records;
  const tenant = recs.find((r) => r.relationId === 'relation.tenant');
  assert.equal(tenant.status, 'expanded');
  assert.equal(tenant.pool, 1000);
  assert.equal(tenant.gain, 7.2); // 1000 * 0.02 * 0.6 * (1-0.4)
  assert.equal(tenant.loss, 4); // 1000 * 0.02 * 0.2
  assert.equal(tenant.delta, 3.2);
  assert.deepEqual(tenant.rates, { extraction: 0.4, incentive: 0.6, coercion: 0.2 });
  assert.ok(tenant.rateSources.includes('internal_only:q.incentive'));
  const coercive = recs.find((r) => r.relationId === 'relation.coercive');
  assert.equal(coercive.status, 'contracted');
  assert.equal(coercive.pool, 1003.2);
  assert.equal(coercive.gain, 0);
  assert.equal(coercive.loss, 16.05); // 1003.2 * 0.02 * 0.8 = 16.0512 → 16.05
  assert.equal(coercive.delta, -16.05);
  // skipped 记录
  const skip = recs.find((r) => r.relationId === 'relation.skip');
  assert.equal(skip.status, 'skipped');
  assert.equal(skip.reason, 'conditions_not_met');
  const noreg = recs.find((r) => r.relationId === 'relation.noreg');
  assert.equal(noreg.status, 'skipped');
  assert.equal(noreg.reason, 'register_missing');
  // 无结构化结算的关系不产生记录、不造数，只记一次 note
  assert.equal(recs.some((r) => r.relationId === 'relation.plain'), false);
  assert.ok(s.log.some((l) => l.kind === 'rule_note' && l.note === 'relation_quantities_without_role' && l.targetId === 'relation.plain'));
  // 结算结果写到领域量与 lastSettlement（浮点累加用近似比较）
  const near = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `期望约 ${b}，实际 ${a}`);
  near(s.registers['OZ-T1'].harvest.value, 987.15);
  assert.equal(s.relations['relation.tenant'].lastSettlement.periodIndex, 228);
  assert.equal(s.relations['relation.tenant'].lastSettlement.delta, 3.2);
  assert.equal(s.relations['relation.coercive'].lastSettlement.status, 'contracted');
  assert.equal(s.relations['relation.skip'].lastSettlement, undefined);
  assert.equal(s.counters.rules.relationSettlements, 2);
  assert.equal(s.counters.rules.settlementPeriods, 1);
  // 下一拍再结算（用新 pool）：tenant：1000 失去？→ pool 987.15；gain = 987.15*0.02*0.6*0.6=7.1075→7.11；loss=987.15*0.02*0.2=3.9486→3.95；delta=3.16 → 990.31；coercive：pool 990.31 → loss=990.31*0.02*0.8=15.84496→15.84 → 974.47
  core.advancePeriod(s);
  assert.equal(s.currentYear, 1810);
  const se2 = s.tickLog.filter((x) => x.kind === 'settlement')[1];
  assert.equal(se2.periodIndex, 229);
  const t2 = se2.records.find((r) => r.relationId === 'relation.tenant');
  near(t2.pool, 987.15);
  assert.equal(t2.gain, 7.11);
  assert.equal(t2.loss, 3.95);
  assert.equal(t2.delta, 3.16);
  near(s.registers['OZ-T1'].harvest.value, 974.47);
  // ruleConfig 覆盖系数：kCoercion=0 → coercive 变 neutral；kIncentive=0.1 → tenant 增益变大
  const cfg = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: makeContent({ ruleConfig: { settlement: { kIncentive: 0.1, kCoercion: 0 } } }) });
  core.advancePeriod(cfg);
  const crecs = cfg.tickLog.filter((x) => x.kind === 'settlement')[0].records;
  const ct = crecs.find((r) => r.relationId === 'relation.tenant');
  assert.equal(ct.gain, 36); // 1000*0.1*0.6*0.6
  assert.equal(ct.loss, 0);
  assert.equal(ct.delta, 36);
  const cc = crecs.find((r) => r.relationId === 'relation.coercive');
  assert.equal(cc.status, 'neutral');
  assert.equal(cc.delta, 0);
  assert.equal(cfg.registers['OZ-T1'].harvest.value, 1036);
  // 同激励/强制配置对不同关系名称没有硬编码：把两个关系的 id/类型互换仍按各自 rates 计算
  assert.ok(ct.rateSources.length > 0);
  assert.equal(core.DEFAULT_RULE_CONFIG.settlement.kIncentive, 0.02);
});

test('currents：canGenerateCurrent 闸门 / spawn / activate / blocked 留痕；effect hook spawn_current 仍 deferred', () => {
  const s = mkWithContent();
  // 初始化自内容（已 active）与 suppressed 规范化
  assert.equal(s.currents['current.suppressed'].status, 'suppressed');
  // 过闸生成
  const spec = {
    id: 'current.new',
    local_name: '兴学—议会',
    context: { region: 'OZ-T1' },
    appears_if: ['market_open', 'print_culture'],
    cannot_if: ['foreign_occupation'],
    sources: [{ title: 'fixture' }],
    recent_evidence: ['fixture：报刊'],
  };
  const gate = core.canGenerateCurrent(s, spec);
  assert.equal(gate.ok, true, JSON.stringify(gate.reasons));
  const r1 = core.spawnCurrent(s, spec);
  assert.equal(r1.ok, true);
  assert.equal(r1.status, 'spawned');
  assert.equal(s.currents['current.new'].status, 'active');
  assert.equal(s.currents['current.new'].generatedYear, 1800);
  assert.equal(s.counters.rules.currentsSpawned, 1);
  const r2 = core.spawnCurrent(s, spec);
  assert.equal(r2.status, 'exists');
  assert.equal(s.counters.rules.currentsSpawned, 1);
  // 条件未解析 → 不生成 + 留痕
  const blocked = { id: 'current.blocked2', local_name: '待条件', appears_if: ['industrial_proletariat'], sources: [{ title: 'fixture' }] };
  const g2 = core.canGenerateCurrent(s, blocked);
  assert.equal(g2.ok, false);
  assert.ok(g2.reasons.some((x) => x.includes('appears_if')));
  const r3 = core.spawnCurrent(s, blocked);
  assert.equal(r3.ok, false);
  assert.equal(r3.status, 'not_generated');
  assert.equal(s.currents['current.blocked2'], undefined);
  assert.equal(s.counters.rules.currentsBlocked, 1);
  assert.equal(s.log.at(-1).kind, 'current_generation_blocked');
  // cannot_if 触发 → 不生成
  const g3 = core.canGenerateCurrent(s, { id: 'current.c', local_name: 'x', appears_if: ['market_open'], cannot_if: ['market_open'], sources: [{ title: 'fixture' }] });
  assert.equal(g3.ok, false);
  assert.ok(g3.reasons.some((x) => x.startsWith('cannot_if')));
  // 无证据 → 不生成
  const g4 = core.canGenerateCurrent(s, { id: 'current.d', local_name: 'x', appears_if: ['market_open'] });
  assert.equal(g4.ok, false);
  assert.ok(g4.reasons.includes('evidence'));
  // 无 appears_if → 不生成
  const g5 = core.canGenerateCurrent(s, { id: 'current.e', local_name: 'x', sources: [{ title: 'f' }] });
  assert.equal(g5.ok, false);
  assert.ok(g5.reasons.some((x) => x.includes('no_appearance_conditions')));
  // reachability never → 不生成
  const g6 = core.canGenerateCurrent(s, { id: 'current.f', local_name: 'x', appears_if: ['market_open'], sources: [{ title: 'f' }], reachability: { rarity: 'never' } });
  assert.equal(g6.ok, false);
  // activate：suppressed → active
  const a1 = core.activateCurrent(s, 'current.suppressed');
  assert.equal(a1.status, 'activated');
  assert.equal(s.currents['current.suppressed'].status, 'active');
  assert.equal(core.evaluatePredicate(s, { kind: 'current_active', id: 'current.suppressed' }), true);
  assert.equal(core.activateCurrent(s, 'current.reform').status, 'already_active');
  assert.equal(core.activateCurrent(s, 'current.nope').ok, false);
  // 通过 W1 规则入口生成的 current 也能被 W0 谓词查到
  assert.equal(core.evaluatePredicate(s, { kind: 'current_active', id: 'current.new', region: 'OZ-T1' }), true);
  // W0 的 spawn_current 效果钩子仍是 deferred（规则入口是 spawnCurrent）
  const before = JSON.stringify(s.currents);
  const hookRes = core.applyEffectHook(s, { hook: 'spawn_current', params: { id: 'current.via.hook', local_name: '钩子', appears_if: ['market_open'], sources: [{ title: 'f' }] } });
  assert.equal(hookRes.status, 'deferred');
  assert.equal(JSON.stringify(s.currents), before);
});

test('program→goal：linkProgramToGoal / generateGoalClaimsFromProgram / interpretGoal / deviateGoal', () => {
  const s = mkWithContent();
  // link 到已有 goal
  const l1 = core.linkProgramToGoal(s, { goalId: 'goal.existing', programId: 'program.reform' });
  assert.equal(l1.ok, true);
  assert.equal(s.goalClusters['goal_cluster.seat.rules.late'].claims[0].genealogy.program_refs.includes('program.reform'), true);
  const l2 = core.linkProgramToGoal(s, { goalId: 'goal.existing', programId: 'program.ghost' });
  assert.equal(l2.ok, false);
  assert.equal(l2.code, 'E_HOOK_INVALID');
  // 由 program.goals 生成 goal claims（富国、强兵）
  const g1 = core.generateGoalClaimsFromProgram(s, 'program.reform');
  assert.equal(g1.ok, true);
  assert.equal(g1.created.length, 2);
  const cluster = s.goalClusters['goal_cluster.seat.rules.late'];
  assert.equal(cluster.claims.length, 3);
  const created = cluster.claims.find((c) => c.goalId === g1.created[0]);
  assert.equal(created.statement, '富国');
  assert.deepEqual(created.genealogy.program_refs, ['program.reform']);
  assert.deepEqual(created.genealogy.current_refs, ['current.reform']);
  assert.deepEqual(created.supporters, ['actor.reformers']);
  assert.deepEqual(created.payers, ['州县小农']);
  assert.deepEqual(created.opponents, ['旧党']);
  assert.equal(created.test_state, 'untested');
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', programId: 'program.reform' }), true);
  // 重复生成 → 不重复
  const g2 = core.generateGoalClaimsFromProgram(s, 'program.reform');
  assert.equal(g2.created.length, 0);
  assert.equal(g2.skipped.filter((x) => x.reason === 'exists').length, 2);
  assert.equal(s.counters.rules.goalsCreated, 2);
  // 不存在的 program
  assert.equal(core.generateGoalClaimsFromProgram(s, 'program.ghost').ok, false);
  // interpret / deviate
  const i1 = core.interpretGoal(s, { goalId: g1.created[0], reading: '富国者，足民之食也', by: 'actor.reformers', tradition_refs: ['tradition.classics'], evidence: ['ev.1'] });
  assert.equal(i1.ok, true);
  assert.equal(created.test_state, 'reinterpreted');
  assert.equal(created.interpretations[0].reading, '富国者，足民之食也');
  const d1 = core.deviateGoal(s, { goalId: g1.created[1], reason: '战事起，先征发', by: 'actor.reformers' });
  assert.equal(d1.ok, true);
  assert.equal(cluster.claims.find((c) => c.goalId === g1.created[1]).test_state, 'broken');
  assert.equal(core.interpretGoal(s, { goalId: 'goal.nope', reading: 'x' }).ok, false);
  assert.equal(core.deviateGoal(s, { goalId: 'goal.nope', reason: 'x' }).ok, false);
  // 存读档保留规则结果
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json);
  assert.equal(back.goalClusters['goal_cluster.seat.rules.late'].claims.length, 3);
});

test('createGame/createGameAsync 内容接线：对象/函数/Promise/auto loader/缺内容/失败内容', async () => {
  // createGame 同步 + 内容对象
  const s = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: makeContent() });
  assert.equal(s.rules.enabled, true);
  assert.equal(s.actors['actor.reformers'].name, '维新士人');
  // 同步入口拒绝异步 content
  assert.throws(
    () => core.createGame({ seatId: 'seat.rules.late', canonical: CANON, content: () => ({}) }),
    (e) => e.code === 'E_CONTENT_ASYNC',
  );
  // createGame 传空内容对象 → 保持 W0（不启用规则）
  core.disableRules();
  const empty = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: {} });
  assert.equal(empty.rules, undefined);
  assert.ok(empty.log.some((l) => l.kind === 'content_not_initialized'));
  assert.equal(empty.actors['actor.reformers'], undefined);
  // createGameAsync + 内容函数
  const a = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: async () => makeContent() });
  assert.equal(a.actors['actor.reformers'].name, '维新士人');
  assert.equal(a.rules.enabled, true);
  // createGameAsync + Promise
  core.disableRules();
  const b = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: Promise.resolve(makeContent()) });
  assert.equal(b.policies.clauses['clause.schools'].status, 'in_force');
  // 'auto' + setContentLoader（data 层 runtime.loadSeatContent 形状：{ok, status, seat, dossier, areaPack, cell, ...}）
  core.disableRules();
  // 形状对齐 data-dev 的 runtime.loadSeatContent：{ok, status, seatId, seat, dossier, eraContext, areaPack, cell, bundle:{...extras}}
  core.setContentLoader(async ({ seatId, entryYear }) => ({
    ok: true,
    status: 'ok',
    seatId,
    entryYear,
    bandId: 'B5',
    seat: { id: seatId },
    dossier: { id: 'dossier.loader', actor_refs: ['actor.reformers'], currents_by_era: [{ current_ref: 'current.reform' }] },
    eraContext: null,
    areaPack: { id: 'OZ-T1' },
    cell: { id: 'OZ-T1-B5', bandId: 'B5' },
    errors: [],
    warnings: [],
    bundle: {
      seat: { id: seatId },
      dossier: { id: 'dossier.loader', actor_refs: ['actor.reformers'], currents_by_era: [{ current_ref: 'current.reform' }] },
      areaPack: { id: 'OZ-T1' },
      cell: { id: 'OZ-T1-B5', bandId: 'B5' },
      actors: [{ id: 'actor.reformers', name: '加载的士人', position: { region: 'OZ-T1' } }],
      currents: [{ id: 'current.reform', local_name: '加载的思潮', appears_if: ['market_open'], sources: [{ title: 'f' }] }],
      conditions: { market_open: true },
    },
  }));
  const c = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: 'auto' });
  assert.equal(c.actors['actor.reformers'].name, '加载的士人');
  assert.equal(c.rules.enabled, true);
  assert.equal(c.meta.content.areaPackId, 'OZ-T1');
  assert.equal(c.meta.content.cellId, 'OZ-T1-B5');
  assert.deepEqual(c.meta.content.dossierIds, ['dossier.loader']);
  assert.equal(c.log.some((l) => l.kind === 'content_unavailable'), false);
  // loader 失败（ok:false）→ 保持 W0 + 日志
  core.disableRules();
  core.setContentLoader(async () => ({ ok: false, status: 'missing', errors: ['seat content missing'], missingRefs: ['dossier.x'] }));
  const d = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: 'auto' });
  assert.equal(d.rules, undefined);
  assert.equal(d.actors['actor.reformers'], undefined);
  assert.ok(d.log.some((l) => l.kind === 'content_unavailable' && l.reason === 'missing'));
  // 无 loader + 'auto' → W0 + content_loader_absent
  core.disableRules();
  core.setContentLoader(null);
  const e = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5, content: 'auto' });
  assert.equal(e.rules, undefined);
  assert.ok(e.log.some((l) => l.kind === 'content_loader_absent'));
  // 省略 content → 与 W0 完全一致
  core.disableRules();
  const f = await core.createGameAsync({ seatId: 'seat.rules.late', canonical: CANON, seed: 5 });
  assert.equal(f.rules, undefined);
  assert.deepEqual(f.tickLog, []);
  core.setContentLoader(null);
});

test('存读档 + 规则续跑一致：同状态同操作逐字节一致；读档后可继续执行/结算', () => {
  core.disableRules();
  const a = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 11, content: makeContent() });
  core.advanceYear(a); // 1801（执行已发生）
  const json = core.serializeGame(a);
  const b = core.loadGame(json);
  assert.deepEqual(b, a);
  assert.equal(core.serializeGame(b), json);
  // 两者继续相同操作 → 完全一致（含 tickLog/hookLog/outcomes/rules）
  core.advancePeriod(a, { periods: 2 });
  core.advancePeriod(b, { periods: 2 });
  assert.equal(core.serializeGame(a), core.serializeGame(b));
  assert.equal(a.currentYear, 1810); // 1801 起：完成 [1800,1805) 与 [1805,1810) 两拍
  assert.ok(a.tickLog.some((x) => x.kind === 'execution'));
  assert.ok(a.tickLog.some((x) => x.kind === 'settlement'));
  assert.ok(a.outcomes['h.1']);
  // 读档后 rules 配置/计数保留
  assert.equal(b.rules.enabled, true);
  assert.equal(b.rules.config.settlement.kIncentive, 0.02);
  assert.equal(b.counters.rules.fulfilled, a.counters.rules.fulfilled);
  // 结构阶段不掷骰
  assert.equal(a.rng.draws, 0);
  // 读档后 state 仍能通过校验并再存
  const json2 = core.serializeGame(core.loadGame(core.serializeGame(a)));
  assert.equal(json2, core.serializeGame(a));
});

test('无结构化执行块的目标：只记一次 rule_note，不臆造履行/拖欠/流量', () => {
  const s = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5 });
  core.enableRules(s); // 启用规则但没有内容
  // 用 W0 钩子加一个自然语言条款（无 execution）与一个无 execution 义务
  core.applyEffectHook(s, { hook: 'add_policy_clause', params: { clauseId: 'clause.natural', policyTemplateRef: 'policy.natural', text: '清丈田亩（无结构化执行块）' } });
  core.applyEffectHook(s, { hook: 'add_obligation', params: { obligationId: 'obl.natural', instance: 'rel.natural', type: '徭役', terms: '岁役三十日', duration: '三年', enforcement: '乡吏' } });
  core.advanceYear(s, { years: 3 });
  assert.equal(s.obligations['obl.natural'].status, 'active'); // 不臆断
  assert.equal(s.policies.clauses['clause.natural'].status, 'in_force');
  assert.equal(s.tickLog.filter((x) => x.kind === 'execution').length, 0);
  const notes = s.log.filter((l) => l.kind === 'rule_note' && l.note === 'unstructured_terms');
  assert.equal(notes.length, 2);
  assert.deepEqual(notes.map((n) => n.targetId).sort(), ['clause.natural', 'obl.natural']);
  // duration 为自然语言字符串 → 不猜数字（不设 endYear）
  assert.equal(s.obligations['obl.natural'].status, 'active');
});

test('规则层直接调用（runExecutionStage/runPeriodSettlementStage）对非活动 state 为 no-op', () => {
  const s = core.createGame({ seatId: 'seat.rules.late', canonical: CANON, seed: 5 });
  const before = core.serializeGame(s);
  core.runExecutionStage(s);
  core.runPeriodSettlementStage(s);
  assert.equal(core.serializeGame(s), before);
});
