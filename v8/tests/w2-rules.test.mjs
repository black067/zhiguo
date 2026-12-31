// 《执国》v8.1 W2 规则 v2 测试：seat pack 初始化（嵌套 objects）/ F flow / I phi / G 目标检验 / P 提案采纳。
// 用秦汉式**内联夹具**（形状对齐 W2 seat pack：{seat, dossier, objects:{...}}）；真实秦汉 pack 集成测试在文件末尾（未落盘则诚实 skip）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w2-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [{ id: 'seat.qin.fixture', name: '秦汉（规则夹具）', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
  OP_ZONES: [{ id: 'OZ-01', name: '东亚核心', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '关中—中原', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
};

const H = (extra = {}) => ({
  who_orders: '郡县官署',
  who_executes: '郡县书吏',
  who_bears: ['编户小农'],
  harms: ['加派', '失时'],
  text_concise: '加派之后，编户小农多出一份负担。',
  text_explicit: '加派之后，编户小农多出一份负担，未入册的佃户也承担。',
  mechanism_effects: ['add_obligation'],
  evidence_refs: ['ev.w2.fixture'],
  ...extra,
});

/** 构造秦汉式 seat pack（W2 形状：{seat, dossier, objects:{...}}；objects 用集合映射）。 */
function makeQinPack(overrides = {}) {
  const objects = {
    conditions: {
      county_administration: true,
      registered_households: true,
      court_assembly: true,
      press_public: false,
      powerful_clans: false,
      local_obstruction: false,
      clan_resistance: true,
    },
    actors: [
      { id: 'actor.commandery-clerks', name: '郡县书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } },
      { id: 'actor.smallholders', name: '编户小农', position: { region: 'OZ-01', role: 'producer' } },
      { id: 'actor.merchants', name: '商贾', position: { region: 'OZ-01', role: 'producer' } },
    ],
    relations: [
      {
        id: 'relation.registered-smallholder',
        regionId: 'OZ-01',
        type: '编户小农—贡赋',
        fields: { possession_control: '名田—编户', surplus_extraction: '田租—口赋—徭役' },
        internal_only_quantities: [
          { id: 'q.extract', role: 'extraction_rate', value: 0.35, unit: '份额（同区同期模拟估计）', internal_only: true },
          { id: 'q.incentive', role: 'incentive', value: 0.45, unit: '0..1 模拟系数', internal_only: true },
          { id: 'q.coercion', role: 'coercion', value: 0.15, unit: '0..1 模拟系数', internal_only: true },
        ],
        settlement: { region: 'OZ-01', register: 'grain_reserve' },
      },
      {
        id: 'relation.corvee',
        regionId: 'OZ-01',
        type: '徭役—更卒',
        settlement: { region: 'OZ-01', register: 'grain_reserve', rates: { extraction: 0.2, incentive: 0, coercion: 0.45 } },
      },
    ],
    institutions: [{ id: 'institution.commandery', type: '郡县官署', carrier: '郡县书吏', rules: ['上计—考课'], status: 'active' }],
    venues: [{ id: 'venue.court', name: '朝议' }],
    channels: [{ id: 'channel.registers', type: '上计簿册' }],
    traditions: [
      { id: 'tradition.legalist', local_name: '法家—律令', status: { state: '官学', evidence: 'fixture' }, carriers: ['郡县书吏'], sources: [{ title: 'fixture' }] },
      { id: 'tradition.agrarian', local_name: '农本—编户', status: { state: '官学', evidence: 'fixture' }, carriers: ['士人'], sources: [{ title: 'fixture' }] },
    ],
    currents: [
      {
        id: 'current.qin.legalist-order',
        local_name: '律令—考课秩序',
        context: { region: 'OZ-01', era_band: 'B2' },
        appears_if: ['county_administration'],
        sources: [{ title: 'fixture' }],
        status: { state: '官方', evidence: 'fixture' },
        carriers: ['actor.commandery-clerks'],
      },
    ],
    // 候选思潮：phi 阶段逐年过闸（不预置为 active；未满足者不生成）
    currentCandidates: [
      {
        id: 'current.qin.agrarian-order',
        local_name: '农本—编户秩序',
        context: { region: 'OZ-01', era_band: 'B2' },
        appears_if: ['county_administration', 'registered_households'],
        cannot_if: ['registered_households_collapse'],
        sources: [{ title: 'fixture' }],
        carriers: ['actor.commandery-clerks'],
      },
      {
        id: 'current.qin.press-reform',
        local_name: '报刊—议院',
        context: { region: 'OZ-01', era_band: 'B2' },
        appears_if: ['press_public', 'registered_households'],
        sources: [{ title: 'fixture' }],
      },
      {
        id: 'current.qin.unresolved',
        local_name: '待条件思潮',
        context: { region: 'OZ-01' },
        appears_if: ['industrial_proletariat'],
        sources: [{ title: 'fixture' }],
      },
    ],
    programs: [
      {
        program_id: 'program.qin.agrarian',
        emic_name: '重农—抑商纲领',
        gloss: '今语注：fixture',
        source_current_refs: ['current.qin.agrarian-order'],
        tradition_refs: ['tradition.agrarian'],
        goals: ['务耕织', '足仓廪'],
        means: ['课农桑', '均赋役'],
        supporters: ['actor.commandery-clerks'],
        burden_bearers: ['actor.smallholders'],
        opponents: ['actor.merchants'],
        evidence_refs: ['ev.program.agrarian'],
        status: 'organized',
      },
    ],
    goalClusters: [
      {
        id: 'goal_cluster.seat.qin.fixture',
        seat_ref: 'seat.qin.fixture',
        claims: [
          {
            goalId: 'goal.qin.granary',
            statement: '仓廪实',
            genealogy: { program_refs: ['program.qin.agrarian'], current_refs: ['current.qin.agrarian-order'], tradition_refs: ['tradition.agrarian'] },
            supporters: ['actor.commandery-clerks'],
            payers: ['actor.smallholders'],
            opponents: ['actor.merchants'],
            promise: '仓廪实而兵可用',
            criteria: [{ criterion: '仓廪达到阈值', test: { kind: 'quantity', region: 'OZ-01', register: 'grain_reserve', op: 'gte', value: 1200 } }],
            horizon: '十年',
            test_state: '未检验',
          },
          {
            goalId: 'goal.qin.press',
            statement: '开报馆—设议院',
            genealogy: { program_refs: ['program.qin.agrarian'] },
            criteria: ['press_public'],
            test_state: '未检验',
          },
          {
            goalId: 'goal.qin.partial',
            statement: '兼足食货',
            genealogy: { program_refs: ['program.qin.agrarian'] },
            criteria: ['registered_households', 'press_public'],
            test_state: '未检验',
          },
        ],
      },
    ],
    policyTemplates: [
      {
        id: 'policy.qin.land-survey',
        name: '度田—上计',
        domain: 'land',
        proposed_by: '郡县书吏',
        executors: ['actor.commandery-clerks'],
        forum_requirements: ['court_assembly'],
        vetoes: ['powerful_clans'],
        conditions: ['county_administration', 'registered_households'],
        applies_if: { regions: ['OZ-01'], era_bands: ['B2'], years: [-230, -180] },
        execution: {
          executor: 'actor.commandery-clerks',
          requires: ['county_administration'],
          delayYears: 0,
          durationYears: 2,
          flows: [{ region: 'OZ-01', register: 'grain_reserve', op: 'add', value: 25, unit: '石' }],
          distortion: { if: 'local_obstruction', direction: '豪强隐匿田亩', flowFactor: 0.4, consequence: H({ text_concise: '度田走样，田亩被隐匿。', text_explicit: '度田走样，豪强隐匿田亩，小农代纳。' }) },
          consequence: H(),
        },
        evidence_refs: ['ev.policy.landSurvey'],
      },
      {
        id: 'policy.qin.press',
        name: '开报馆—议院',
        domain: 'knowledge',
        executors: ['actor.commandery-clerks'],
        forum_requirements: ['court_assembly'],
        conditions: ['press_public'],
        applies_if: { regions: ['OZ-01'] },
        execution: { executor: 'actor.commandery-clerks', durationYears: 1, flows: [{ register: 'press_rooms', op: 'add', value: 1, unit: '所' }] },
      },
      {
        id: 'policy.qin.abolish-corvee',
        name: '废更卒',
        domain: 'obligation',
        executors: ['actor.commandery-clerks'],
        vetoes: ['clan_resistance'],
        conditions: ['county_administration'],
        applies_if: { regions: ['OZ-01'] },
        execution: { executor: 'actor.commandery-clerks', durationYears: 1, flows: [{ register: 'grain_reserve', op: 'add', value: 1, unit: '石' }] },
      },
      {
        id: 'policy.qin.naval',
        name: '海贸—水师',
        executors: ['actor.commandery-clerks'],
        conditions: ['county_administration'],
        applies_if: { regions: ['OZ-07'], era_bands: ['B5'] },
      },
      {
        id: 'policy.qin.orphan',
        name: '无执行链之令',
        conditions: ['county_administration'],
        applies_if: { regions: ['OZ-01'] },
        executors: [],
        execution: { requires: ['county_administration'], durationYears: 1, flows: [{ register: 'orphan_store', op: 'add', value: 1, unit: '所' }] },
      },
    ],
    // policies 混装：inForce 条款 + 普通模板
    policies: [
      {
        clauseId: 'clause.qin.granary',
        policyRef: 'policy.qin.granary-edict',
        enactedYear: -221,
        text: '入粟拜爵—仓廪令',
        execution: {
          executor: 'actor.commandery-clerks',
          requires: ['county_administration'],
          delayYears: 0,
          durationYears: 3,
          flows: [{ region: 'OZ-01', register: 'grain_reserve', op: 'add', value: 15, unit: '石' }],
          consequence: H({ text_concise: '仓廪令未行，小农仍出粟。', text_explicit: '仓廪令未行，小农仍出粟，仓廪不增。' }),
        },
        program_refs: ['program.qin.agrarian'],
      },
      { id: 'policy.qin.optional-trade', name: '关市之征', conditions: ['county_administration'], applies_if: { regions: ['OZ-01'] } },
    ],
    obligations: [
      {
        id: 'obl.qin.corvee',
        instance: 'relation.corvee',
        type: '徭役',
        terms: '岁役三十日',
        addedYear: -221,
        execution: {
          executor: 'actor.commandery-clerks',
          requires: ['registered_households'],
          durationYears: 2,
          flows: [{ region: 'OZ-01', register: 'labor_days', op: 'add', value: 30, unit: '日' }],
          delinquency: { defaultAfterYears: 0, consequence: H({ text_concise: '徭役拖欠，乡吏催科。', text_explicit: '徭役拖欠，乡吏催科，编户小农被加派。' }) },
        },
      },
    ],
    outcomes: [H({ id: 'outcome.qin.example', addedYear: -221 })],
    facts: [
      { id: 'fact.qin.commandery', fact_key: 'county_administration', statement: '郡县制推行', domain: '政', aspect: '合', magnitude: { value: 36, unit: '郡' }, evidence_refs: ['ev.fact.commandery'] },
      { id: 'fact.qin.households', fact_key: 'registered_households', statement: '编户齐民在册', domain: '政', aspect: '合', magnitude: { value: 120, unit: '万户（fixture 示意）' }, evidence_refs: ['ev.fact.households'] },
    ],
    registers: [{ id: 'register.grain', region: 'OZ-01', register: 'grain_reserve', value: 500, unit: '石', year: -221 }],
    flows: [{ id: 'flow.harvest', region: 'OZ-01', register: 'grain_reserve', op: 'add', value: 60, unit: '石', requires: ['county_administration'], note: 'fixture 年度入仓' }],
    ...overrides,
  };
  return {
    seat: { id: 'seat.qin.fixture', name: '秦汉（规则夹具）', entry_year: -221, area_ref: 'OZ-01' },
    dossier: {
      id: 'dossier.qin.fixture',
      actor_refs: ['actor.commandery-clerks', 'actor.smallholders'],
      relation_instances: ['relation.registered-smallholder', 'relation.corvee'],
      institution_refs: ['institution.commandery'],
      tradition_refs: ['tradition.legalist', 'tradition.agrarian'],
      production_facts: ['fact.qin.commandery', 'fact.qin.households'],
      currents_by_era: [{ current_ref: 'current.qin.legalist-order' }],
    },
    objects,
  };
}

function mkQin(overrides = {}) {
  return core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: makeQinPack(overrides) });
}

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

test('W2 初始化：seat pack {seat,dossier,objects:{...}} 嵌套形状 + policies 拆分 + flows/candidates/registers 多形状', () => {
  core.disableRules();
  const s = mkQin();
  assert.equal(s.rules.enabled, true);
  const c = s.meta.content.counts;
  assert.equal(c.actors, 3);
  assert.equal(c.relations, 2);
  assert.equal(c.institutions, 1);
  assert.equal(c.venues, 1);
  assert.equal(c.channels, 1);
  assert.equal(c.traditions, 2);
  assert.equal(c.currents, 1);
  assert.equal(c.currentCandidates, 3);
  assert.equal(c.programs, 1);
  assert.equal(c.goals, 3);
  assert.equal(c.obligations, 1);
  assert.equal(c.outcomes, 1);
  assert.equal(c.facts, 2);
  assert.equal(c.registers, 1);
  assert.equal(c.flows, 1);
  // policyTemplates：5 模板 + policies 里 1 个普通模板（'policy.qin.optional-trade'）= 6；policies 里 inForce 条款 → 1
  assert.equal(c.policyTemplates, 6);
  assert.equal(c.clauses, 1);
  assert.ok(s.policyTemplates['policy.qin.land-survey']);
  assert.ok(s.policyTemplates['policy.qin.optional-trade']);
  assert.equal(s.policies.clauses['clause.qin.granary'].status, 'in_force');
  assert.equal(s.policies.clauses['clause.qin.granary'].execution.executor, 'actor.commandery-clerks');
  assert.equal(s.policyTemplates['policy.qin.optional-trade'].clauses, undefined);
  // 内容对象
  assert.equal(s.actors['actor.commandery-clerks'].name, '郡县书吏');
  assert.equal(s.relations['relation.registered-smallholder'].regionId, 'OZ-01');
  assert.equal(s.traditions['tradition.legalist'].status, '官学');
  assert.equal(s.currents['current.qin.legalist-order'].status, 'active');
  assert.equal(s.currentCandidates['current.qin.agrarian-order'].candidate, true);
  assert.equal(s.currents['current.qin.agrarian-order'], undefined, '候选不应在初始化时直接成为 active current');
  assert.equal(s.registers['OZ-01'].grain_reserve.value, 500);
  assert.equal(s.registers['OZ-01'].grain_reserve.unit, '石');
  assert.equal(s.flowRules.length, 1);
  assert.equal(s.flowRules[0].id, 'flow.harvest');
  assert.equal(s.facts['county_administration'].magnitude.value, 36);
  assert.equal(s.goalClusters['goal_cluster.seat.qin.fixture'].claims.length, 3);
  assert.equal(s.goalClusters['goal_cluster.seat.qin.fixture'].claims[0].test_state, 'untested');
  assert.deepEqual(s.goalClusters['goal_cluster.seat.qin.fixture'].claims[0].genealogy.program_refs, ['program.qin.agrarian']);
  // dossier refs 都能解析 → 无 missing_ref warning（fixture 内闭环）
  assert.equal(s.log.some((l) => l.kind === 'rule_note' && l.note === 'flow_rules_absent'), false);
  // 存读档兼容
  const json = core.serializeGame(s);
  assert.equal(core.serializeGame(core.loadGame(json)), json);
  // registers 多形状：{registerName:{region, value, unit}} 与 {region:{register:{value,unit}}}
  const pk = makeQinPack();
  pk.objects.registers = { grain_reserve: { region: 'OZ-01', value: 700, unit: '石' }, 'OZ-01': { salt_reserve: { value: 40, unit: '石' } } };
  core.disableRules();
  const s2 = core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: pk });
  assert.equal(s2.registers['OZ-01'].grain_reserve.value, 700);
  assert.equal(s2.registers['OZ-01'].salt_reserve.value, 40);
});

test('W2 一年/一期：flow + phi + execution + settlement + goal_check 都由真实内容字段驱动并写 tickLog', () => {
  core.disableRules();
  const s = mkQin();
  assert.equal(s.currentYear, -221);
  core.advancePeriod(s); // -221 → -200（B2 的 25 年拍 [-225,-200)）
  assert.equal(s.currentYear, -200);
  assert.equal(s.time.bandId, 'B2');
  assert.equal(s.time.periodIndex, 112); // -200 ∈ B2，72 + floor(1000/25)=40
  const kinds = s.tickLog.map((x) => x.kind);
  for (const k of ['year', 'flow', 'phi', 'execution', 'period_settlement', 'settlement', 'generation_check', 'goal_check']) {
    assert.ok(kinds.includes(k), `tickLog 应含 kind=${k}；实际 kinds=${[...new Set(kinds)].join(',')}`);
  }
  // F：年度 flow 每年 +60（county_administration 为真）→ 21 年；条款 3 年 +15；义务 2 年 labor_days +30
  const flowEntries = s.tickLog.filter((x) => x.kind === 'flow');
  assert.equal(flowEntries.length, 21);
  assert.equal(flowEntries[0].records[0].ruleId, 'flow.harvest');
  assert.equal(flowEntries[0].records[0].status, 'applied');
  assert.equal(flowEntries[0].records[0].register, 'grain_reserve');
  assert.equal(flowEntries[0].records[0].value, 60);
  assert.equal(flowEntries[0].records[0].unit, '石');
  assert.equal(s.counters.rules.flowApplied, 21);
  assert.equal(s.counters.rules.flowSkipped, 0);
  assert.equal(s.registers['OZ-01'].labor_days.value, 60);
  assert.equal(s.registers['OZ-01'].labor_days.unit, '日');
  // 条款执行 3 年（-220..-218）后于 -217 到期；义务 2 年（-220..-219）后于 -218 到期
  const execEntries = s.tickLog.filter((x) => x.kind === 'execution');
  assert.equal(execEntries.length, 4); // -220/-219 履行；-218 义务到期、-217 条款到期
  assert.equal(execEntries[0].year, -220);
  assert.ok(execEntries[0].records.some((r) => r.targetType === 'clause' && r.targetId === 'clause.qin.granary' && r.status === 'fulfilled'));
  assert.equal(s.policies.clauses['clause.qin.granary'].status, 'expired');
  assert.equal(s.policies.clauses['clause.qin.granary'].expiredYear, -217);
  assert.equal(s.obligations['obl.qin.corvee'].status, 'expired');
  assert.equal(s.obligations['obl.qin.corvee'].expiredYear, -218);
  // I：phi 过闸：满足条件的候选生成；未满足/未解析不生成
  assert.equal(s.currents['current.qin.agrarian-order'].status, 'active');
  assert.equal(s.currents['current.qin.agrarian-order'].generatedYear, -220);
  assert.equal(s.currents['current.qin.press-reform'], undefined);
  assert.equal(s.currents['current.qin.unresolved'], undefined);
  const phiEntries = s.tickLog.filter((x) => x.kind === 'phi');
  assert.ok(phiEntries.length >= 1);
  const firstPhi = phiEntries[0];
  assert.equal(firstPhi.year, -220);
  const spawnRec = firstPhi.records.find((r) => r.currentId === 'current.qin.agrarian-order');
  assert.equal(spawnRec.status, 'spawned');
  const blockedRec = firstPhi.records.find((r) => r.currentId === 'current.qin.press-reform');
  assert.equal(blockedRec.status, 'blocked');
  assert.ok(blockedRec.reasons.some((r) => r.includes('appears_if') && r.includes('press_public')));
  const blockedRec2 = firstPhi.records.find((r) => r.currentId === 'current.qin.unresolved');
  assert.ok(blockedRec2.reasons.some((r) => r.includes('unresolved')));
  // 未满足者每年被评估但不生成（不写 state.currents、不调 spawnCurrent 的 blocked 日志）
  assert.ok(s.counters.rules.phiEvaluations > 3);
  assert.equal(s.log.filter((l) => l.kind === 'current_generation_blocked').length, 0);
  // 关系结算（用更新后的领域量；顺序确定）
  const settle = s.tickLog.filter((x) => x.kind === 'settlement').at(-1);
  assert.equal(settle.periodIndex, 111); // 刚结束的拍 [-225,-200)：72 + 39
  assert.equal(settle.startYear, -225);
  assert.equal(settle.endYear, -200);
  const sm = settle.records.find((r) => r.relationId === 'relation.registered-smallholder');
  const cv = settle.records.find((r) => r.relationId === 'relation.corvee');
  assert.equal(sm.status, 'expanded'); // 激励 0.45、提取 0.35、强制 0.15 → 正
  assert.ok(sm.delta > 0);
  assert.equal(cv.status, 'contracted'); // 强制 0.45 → 负
  assert.ok(cv.delta < 0);
  assert.equal(s.relations['relation.registered-smallholder'].lastSettlement.periodIndex, 111);
  assert.ok(s.registers['OZ-01'].grain_reserve.value > 1700 && s.registers['OZ-01'].grain_reserve.value < 1900, `grain_reserve 应约 1790–1810，实际 ${s.registers['OZ-01'].grain_reserve.value}`);
  // G：期/代目标检验（由 criteria 证据推出，不硬编码）
  assert.equal(s.goalClusters['goal_cluster.seat.qin.fixture'].claims.find((c) => c.goalId === 'goal.qin.granary').test_state, 'fulfilled'); // 领域量 ≥ 1200
  assert.equal(s.goalClusters['goal_cluster.seat.qin.fixture'].claims.find((c) => c.goalId === 'goal.qin.press').test_state, 'broken'); // press_public=false
  assert.equal(s.goalClusters['goal_cluster.seat.qin.fixture'].claims.find((c) => c.goalId === 'goal.qin.partial').test_state, 'partially_fulfilled'); // 1 真 1 假
  const goalCheckEntries = s.tickLog.filter((x) => x.kind === 'goal_check');
  assert.ok(goalCheckEntries.length >= 2);
  assert.deepEqual(new Set(goalCheckEntries.map((x) => x.phase)), new Set(['generation', 'period']));
  const granary = s.goalClusters['goal_cluster.seat.qin.fixture'].claims.find((c) => c.goalId === 'goal.qin.granary');
  assert.ok(Array.isArray(granary.checks) && granary.checks.length >= 2);
  assert.equal(granary.lastCheck.result, 'fulfilled');
  // program_refs 链保持
  assert.deepEqual(granary.genealogy.program_refs, ['program.qin.agrarian']);
  // 结构阶段不掷骰
  assert.equal(s.rng.draws, 0);
  // 结果已写 counters.rules（真实 key）
  assert.equal(typeof s.counters.rules.goalChecks, 'number');
  assert.ok(s.counters.rules.goalChecks >= 6);
  assert.ok(s.counters.rules.goalResultChanges >= 3);
  // 存读档确定性 + 续跑一致
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json);
  const s2 = mkQin();
  core.advancePeriod(s2);
  core.advancePeriod(back);
  core.advancePeriod(s2);
  assert.equal(core.serializeGame(back), core.serializeGame(s2));
});

test('W2 phi：条件变化后候选才生成；cannot_if 触发则不生成；已存在不重复', () => {
  core.disableRules();
  const pk = makeQinPack();
  pk.objects.conditions = { ...pk.objects.conditions, press_public: true };
  const s = core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: pk });
  core.advanceYear(s); // -220
  assert.equal(s.currents['current.qin.press-reform']?.status, 'active', 'press_public=true 后应过闸生成');
  const firstRecords = s.tickLog.filter((x) => x.kind === 'phi')[0].records;
  assert.equal(firstRecords.filter((r) => r.currentId === 'current.qin.press-reform')[0].status, 'spawned');
  const spawnedYear = s.currents['current.qin.press-reform'].generatedYear;
  assert.equal(spawnedYear, -220);
  // 已存在后在后续 phi 不再重复生成；counters 不重复计
  const before = s.counters.rules.currentsSpawned;
  core.advanceYear(s);
  assert.equal(s.counters.rules.currentsSpawned, before);
  // cannot_if 触发：即使 appears_if 满足也不生成
  const pk2 = makeQinPack();
  pk2.objects.conditions = { ...pk2.objects.conditions, press_public: true, registered_households_collapse: true };
  const c = core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: pk2 });
  core.advanceYear(c);
  assert.equal(c.currents['current.qin.agrarian-order'], undefined);
  const rec = c.tickLog.filter((x) => x.kind === 'phi')[0].records.find((r) => r.currentId === 'current.qin.agrarian-order');
  assert.equal(rec.status, 'blocked');
  assert.ok(rec.reasons.some((r) => r.startsWith('cannot_if')));
});

test('W2 G：setGoalTestState / reassignGoal（改派保 program_refs 链、留历史）；interpret/deviate 仍可用', () => {
  core.disableRules();
  const s = mkQin();
  const cluster = s.goalClusters['goal_cluster.seat.qin.fixture'];
  const press = cluster.claims.find((c) => c.goalId === 'goal.qin.press');
  // 人工/史评证据改判
  const r1 = core.setGoalTestState(s, { goalId: 'goal.qin.press', test_state: '被重新解释', reason: '朝廷改称“广言路”', by: '史评', evidence: ['ev.x'] });
  assert.equal(r1.ok, true);
  assert.equal(press.test_state, 'reinterpreted');
  assert.equal(core.setGoalTestState(s, { goalId: 'goal.qin.press', test_state: 'not-a-state' }).ok, false);
  assert.equal(core.setGoalTestState(s, { goalId: 'goal.ghost', test_state: 'fulfilled' }).status, 'not_found');
  // 改派：改表述/判准/承诺（不重置 test_state；下期检验按新判准）
  const r2 = core.reassignGoal(s, { goalId: 'goal.qin.press', statement: '广言路—纳谏', criteria: ['registered_households'], promise: '下情上达', reason: '改弦', by: '执政席' });
  assert.equal(r2.ok, true);
  assert.equal(press.statement, '广言路—纳谏');
  assert.deepEqual(press.criteria, ['registered_households']);
  assert.equal(press.revisions.length, 1);
  assert.equal(press.revisions[0].before.statement, '开报馆—设议院');
  assert.deepEqual(press.genealogy.program_refs, ['program.qin.agrarian'], 'program_refs 链必须保持');
  // 显式给空 program_refs 不允许清空已有链
  core.reassignGoal(s, { goalId: 'goal.qin.press', genealogy: { program_refs: [] }, reason: 'x' });
  assert.deepEqual(press.genealogy.program_refs, ['program.qin.agrarian']);
  // 显式给新链则替换
  core.reassignGoal(s, { goalId: 'goal.qin.press', genealogy: { program_refs: ['program.qin.other'] } });
  assert.deepEqual(press.genealogy.program_refs, ['program.qin.other']);
  // 无字段可改 → 无效
  assert.equal(core.reassignGoal(s, { goalId: 'goal.qin.press' }).ok, false);
  assert.equal(core.reassignGoal(s, { goalId: 'goal.ghost', statement: 'x' }).status, 'not_found');
  // interpret/deviate 仍可用（W1 接口）
  assert.equal(core.interpretGoal(s, { goalId: 'goal.qin.granary', reading: '仓廪实者，民食足也', by: '士人' }).ok, true);
  assert.equal(cluster.claims.find((c) => c.goalId === 'goal.qin.granary').test_state, 'reinterpreted');
  assert.equal(core.deviateGoal(s, { goalId: 'goal.qin.granary', reason: '战事起，先征发' }).ok, true);
  assert.equal(cluster.claims.find((c) => c.goalId === 'goal.qin.granary').test_state, 'broken');
  // 改派后下期检验按新 criteria：press 的 criteria=['registered_households'] → fulfilled
  core.advancePeriod(s);
  assert.equal(press.test_state, 'fulfilled');
  assert.equal(press.genealogy.program_refs.includes('program.qin.other'), true);
  // 存读档
  const json = core.serializeGame(s);
  assert.equal(core.serializeGame(core.loadGame(json)), json);
});

test('W2 currents 回应账：recordCurrentResponse 写 acknowledgements（带 currentRef）/responses，不是支持度', () => {
  core.disableRules();
  const s = mkQin();
  const r = core.recordCurrentResponse(s, 'current.qin.legalist-order', { actor: 'actor.commandery-clerks', basis: '律令—考课', evidence_refs: ['ev.x'] });
  assert.equal(r.ok, true);
  assert.equal(s.currents['current.qin.legalist-order'].responses.length, 1);
  assert.equal(s.currents['current.qin.legalist-order'].responses[0].acknowledged, true);
  assert.equal(core.evaluatePredicate(s, { kind: 'acknowledged_by', polity: s.seatId, actor: 'actor.commandery-clerks', basis: '律令—考课' }), true);
  const ack = s.acknowledgements[r.id];
  assert.equal(ack.currentRef, 'current.qin.legalist-order');
  assert.equal(ack.acknowledged, true);
  // 反对：acknowledged=false → 谓词不认
  const r2 = core.recordCurrentResponse(s, 'current.qin.legalist-order', { actor: 'actor.merchants', basis: '市易之利', acknowledged: false });
  assert.equal(r2.ok, true);
  assert.equal(core.evaluatePredicate(s, { kind: 'acknowledged_by', actor: 'actor.merchants' }), false);
  assert.equal(core.recordCurrentResponse(s, 'current.ghost', { actor: 'a', basis: 'b' }).status, 'not_found');
  assert.equal(core.recordCurrentResponse(s, 'current.qin.legalist-order', { actor: '', basis: 'b' }).ok, false);
  // 合法性不是分数：acknowledgements 只是账，不产生支持度字段
  assert.equal(s.currents['current.qin.legalist-order'].support, undefined);
  assert.equal(s.currents['current.qin.legalist-order'].support_score, undefined);
});

test('W2 P：proposePolicy/adoptPolicy —— 条件/场域/否决/适用域决定可否；采纳≠成功（执行可未履行/走样）；无固定加成', () => {
  core.disableRules();
  const s = mkQin();
  // 1) 可行提案 → 采纳 → 下一年执行
  const p1 = core.proposePolicy(s, { templateRef: 'policy.qin.land-survey' });
  assert.equal(p1.ok, true, JSON.stringify(p1.reasons));
  assert.equal(p1.status, 'proposed');
  const proposalId = p1.proposalId;
  assert.equal(s.policyProposals[proposalId].status, 'proposed');
  assert.equal(s.counters.rules.proposals, 1);
  const a1 = core.adoptPolicy(s, { proposalId });
  assert.equal(a1.ok, true);
  assert.equal(a1.status, 'adopted');
  assert.equal(a1.clauseId, 'clause.policy.qin.land-survey');
  const clause = s.policies.clauses[a1.clauseId];
  assert.equal(clause.status, 'in_force');
  assert.equal(clause.execution.executor, 'actor.commandery-clerks');
  assert.equal(clause.proposalId, proposalId);
  assert.equal(s.policyProposals[proposalId].status, 'adopted');
  assert.equal(s.counters.rules.adopted, 1);
  const grainBefore = s.registers['OZ-01'].grain_reserve.value;
  core.advanceYear(s); // -220：flow +60、新条款执行 +25、grain 令 +15；obligation 不增 grain
  assert.equal(s.currentYear, -220);
  assert.equal(s.registers['OZ-01'].grain_reserve.value, grainBefore + 60 + 25 + 15);
  const exec = s.tickLog.filter((x) => x.kind === 'execution')[0].records;
  assert.ok(exec.some((r) => r.targetId === 'clause.policy.qin.land-survey' && r.status === 'fulfilled' && r.flows[0].value === 25));
  // 2) 条件不满足（press_public=false）→ 提案 blocked；adopt 也 blocked（不改条款）
  const clausesBefore = Object.keys(s.policies.clauses).length;
  const p2 = core.proposePolicy(s, { templateRef: 'policy.qin.press' });
  assert.equal(p2.ok, false);
  assert.equal(p2.status, 'blocked');
  assert.ok(p2.reasons.some((r) => r.startsWith('condition_unmet:press_public')));
  const a2 = core.adoptPolicy(s, { proposalId: p2.proposalId });
  assert.equal(a2.ok, false);
  assert.equal(a2.status, 'blocked');
  assert.equal(Object.keys(s.policies.clauses).length, clausesBefore);
  // 3) 否决者存在（clan_resistance=true）→ vetoed
  const p3 = core.proposePolicy(s, { templateRef: 'policy.qin.abolish-corvee' });
  assert.equal(p3.ok, false);
  assert.ok(p3.reasons.includes('vetoed:clan_resistance'), JSON.stringify(p3.reasons));
  // 否决者条件变为 false 后可再提（不永久锁死）
  core.setCondition(s, 'clan_resistance', false);
  const p3b = core.proposePolicy(s, { templateRef: 'policy.qin.abolish-corvee' });
  assert.equal(p3b.ok, true, JSON.stringify(p3b.reasons));
  // 4) 适用域不符（regions OZ-07 / era B5）→ not_applicable
  const p4 = core.proposePolicy(s, { templateRef: 'policy.qin.naval' });
  assert.equal(p4.ok, false);
  assert.ok(p4.reasons.includes('not_applicable'));
  // 5) 直接 adopt（无提案）+ 自定义 clauseId
  const a5 = core.adoptPolicy(s, { templateRef: 'policy.qin.land-survey', clauseId: 'clause.direct.adopt' });
  assert.equal(a5.ok, true);
  assert.equal(a5.status, 'adopted');
  assert.equal(s.policies.clauses['clause.direct.adopt'].status, 'in_force');
  // 6) approve=false → rejected（不建条款）
  const p6 = core.proposePolicy(s, { templateRef: 'policy.qin.abolish-corvee' });
  assert.equal(p6.ok, true);
  const a6 = core.adoptPolicy(s, { proposalId: p6.proposalId, approve: false });
  assert.equal(a6.ok, false);
  assert.equal(a6.status, 'rejected');
  assert.equal(s.policyProposals[p6.proposalId].status, 'rejected');
  assert.equal(s.policies.clauses['clause.policy.qin.abolish-corvee'], undefined);
  assert.equal(s.counters.rules.rejected, 1);
  // 7) 重复采纳同 clause → already_in_force
  const a7 = core.adoptPolicy(s, { templateRef: 'policy.qin.land-survey' });
  assert.equal(a7.status, 'already_in_force');
  // 8) 无执行链的令：可以提出/采纳（可行性不等于执行），但执行阶段不履行、不改领域量、只留未执行记录
  const p8 = core.proposePolicy(s, { templateRef: 'policy.qin.orphan' });
  assert.equal(p8.ok, true);
  const a8 = core.adoptPolicy(s, { proposalId: p8.proposalId });
  assert.equal(a8.ok, true);
  core.advanceYear(s); // -219
  const rec = s.tickLog.filter((x) => x.kind === 'execution').at(-1).records.find((r) => r.targetId === 'clause.policy.qin.orphan');
  assert.equal(rec.status, 'unfulfilled');
  assert.equal(rec.reason, 'no_executor');
  assert.equal(s.registers['OZ-01'].orphan_store, undefined);
  assert.equal(s.policies.clauses['clause.policy.qin.orphan'].status, 'in_force');
  // 9) 走样：local_obstruction=true 后新采纳条款的流量打折 + H 后果（不硬编码，条件驱动）
  core.setCondition(s, 'local_obstruction', true);
  const a9 = core.adoptPolicy(s, { templateRef: 'policy.qin.land-survey', clauseId: 'clause.distorted' });
  assert.equal(a9.ok, true);
  const g0 = s.registers['OZ-01'].grain_reserve.value;
  core.advanceYear(s); // -218
  // 该年（-218）：flow +60；clause.distorted 新执行 +25*0.4=10；另有在行条款的领域量流量（由执行记录给出，不硬编码）
  const lastExec = s.tickLog.filter((x) => x.kind === 'execution').at(-1);
  const dr = lastExec.records.find((r) => r.targetId === 'clause.distorted');
  assert.equal(dr.status, 'distorted');
  assert.deepEqual(dr.distortion, { direction: '豪强隐匿田亩', flowFactor: 0.4 });
  assert.equal(dr.flows[0].value, 10);
  assert.ok(dr.outcomeRefs && dr.outcomeRefs.length === 1);
  const hOutcome = s.outcomes[dr.outcomeRefs[0]];
  assert.equal(hOutcome.text_concise, '度田走样，田亩被隐匿。');
  assert.deepEqual(hOutcome.mechanism_effects, ['add_obligation']);
  const grainFlows = lastExec.records.flatMap((r) => (r.flows ?? []).filter((f) => f.register === 'grain_reserve' && f.region === 'OZ-01').map((f) => f.value));
  assert.ok(grainFlows.includes(10));
  // 领域量变化 = flow(+60) + 当年所有已履行/走样条款的 grain_reserve 流量（可解释、无暗改）
  assert.equal(s.registers['OZ-01'].grain_reserve.value, g0 + 60 + grainFlows.reduce((a, b) => a + b, 0));
  // 10) revokePolicy 包装
  const rv = core.revokePolicy(s, { clauseId: 'clause.distorted', reason: '罢度田' });
  assert.equal(rv.ok, true);
  assert.equal(s.policies.clauses['clause.distorted'].status, 'revoked');
  assert.equal(core.revokePolicy(s, { clauseId: 'clause.none' }).ok, false);
  // 提案/采纳不掷骰
  assert.equal(s.rng.draws, 0);
  // 11) 模板不存在
  const bad = core.proposePolicy(s, { templateRef: 'policy.nope' });
  assert.equal(bad.ok, false);
  assert.equal(bad.code, 'E_POLICY_TEMPLATE_MISSING');
});

test('W2 缺内容/缺字段：无 flowRules → no-op + rule_note；flow 缺单位/缺 register → skipped；不臆造', () => {
  core.disableRules();
  const pk = makeQinPack();
  delete pk.objects.flows;
  delete pk.objects.currentCandidates;
  const s = core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: pk });
  core.advanceYear(s); // -220
  assert.equal(s.log.some((l) => l.kind === 'rule_note' && l.note === 'flow_rules_absent'), true);
  assert.equal(s.log.some((l) => l.kind === 'rule_note' && l.note === 'current_candidates_absent'), true);
  assert.equal(s.tickLog.some((x) => x.kind === 'flow'), false);
  assert.equal(s.tickLog.some((x) => x.kind === 'phi'), false);
  // 无 flow → 不增；makeQinPack 仍有 clause.qin.granary → 在 -220 执行 +15
  assert.equal(s.registers['OZ-01'].grain_reserve.value, 515);
  // 坏 flow 规则：缺 unit → skipped，不造值
  const pk2 = makeQinPack();
  pk2.objects.flows = [
    { id: 'flow.bad', region: 'OZ-01', register: 'grain_reserve', op: 'add', value: 10 },
    { id: 'flow.missing-src', region: 'OZ-01', register: 'grain_reserve', op: 'add', valueFrom: 'no_such_register' },
  ];
  const c = core.createGame({ seatId: 'seat.qin.fixture', canonical: CANON, seed: 3, content: pk2 });
  const before = c.registers['OZ-01'].grain_reserve.value;
  core.advanceYear(c);
  const fr = c.tickLog.filter((x) => x.kind === 'flow')[0].records;
  assert.equal(fr[0].status, 'skipped');
  assert.equal(fr[0].reason, 'missing_unit');
  assert.equal(fr[1].status, 'skipped');
  assert.equal(fr[1].reason, 'source_register_missing');
  assert.equal(c.counters.rules.flowApplied, 0);
  assert.equal(c.counters.rules.flowSkipped, 2);
  assert.equal(c.registers['OZ-01'].grain_reserve.value, before + 15); // 只有条款的 +15
});

test('真实秦汉 exemplar 集成：runtime.loadSeatContent → createGameAsync({content:"auto"}) → advance（pack 未落盘/未通过 data 校验则 skip）', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  const rt = packs.defaultContentRuntime;
  if (!rt || typeof rt.loadSeatContent !== 'function') {
    t.skip('runtime.loadSeatContent 不可用');
    return;
  }
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const seatId = 'seat.east-asia-core.qin-han';
  const canonSeat = canon.seatById[seatId];
  assert.ok(canonSeat, 'canonical 应有秦汉席');
  let res;
  try {
    res = await rt.loadSeatContent(seatId, canonSeat.entryYear);
  } catch (e) {
    t.skip('loadSeatContent 抛错（data 过渡期）：' + (e && e.message));
    return;
  }
  if (!res || !res.ok) {
    t.skip('秦汉 seat pack 尚未落盘/未通过 data 校验：' + (res && res.errors ? res.errors.slice(0, 2).map((e) => `${e.code ?? e.rule_id ?? ''} ${String(e.message ?? '').slice(0, 80)}`).join(' | ') : 'missing'));
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    const state = await core.createGameAsync({ seatId, entryYear: canonSeat.entryYear, seed: 1, content: 'auto' });
    assert.equal(state.rules?.enabled, true, '秦汉 pack 应初始化成功并启用规则');
    assert.ok(state.meta.content, '应有 meta.content');
    const c = state.meta.content.counts;
    t.diagnostic('qin-han counts ' + JSON.stringify(c));
    assert.ok(c.actors >= 2, `秦汉 pack actors 应 ≥2，实际 ${c.actors}`);
    assert.ok(c.relations >= 2, `秦汉 pack relations 应 ≥2，实际 ${c.relations}`);
    assert.ok(c.traditions >= 2, `秦汉 pack traditions 应 ≥2，实际 ${c.traditions}`);
    assert.ok(c.currents + c.currentCandidates >= 2, `秦汉 pack currents/candidates 应 ≥2，实际 ${c.currents}+${c.currentCandidates}`);
    assert.ok(c.programs >= 2, `秦汉 pack programs 应 ≥2，实际 ${c.programs}`);
    assert.ok(c.goals >= 1, `秦汉 pack 目标应 ≥1，实际 ${c.goals}`);
    assert.ok(c.clauses >= 1 || c.policyTemplates >= 1, '秦汉 pack 应有政策');
    assert.ok(c.obligations >= 1, `秦汉 pack obligations 应 ≥1，实际 ${c.obligations}`);
    // 推进一年
    core.advanceYear(state);
    assert.equal(state.currentYear, canonSeat.entryYear + 1);
    assert.ok(state.tickLog.length > 0);
    t.diagnostic('after advanceYear: kinds=' + [...new Set(state.tickLog.map((x) => x.kind))].join(',') + ' rules=' + JSON.stringify(state.counters.rules));
    t.diagnostic('registers=' + JSON.stringify(Object.fromEntries(Object.entries(state.registers).map(([r, m]) => [r, Object.keys(m)]))));
    // 再推进 5 年（覆盖一个 5 年拍；B2 为 25 年拍）
    core.advanceYear(state, { years: 5 });
    if (c.clauses >= 1) {
      assert.ok(state.policies.clauses && Object.values(state.policies.clauses).length >= 1, '应有在行条款');
      // 有条款但内容可能未给 execution 块 → 至少 tickLog 有 year 条目；若给了 execution 则应有 execution 记录
      assert.ok(state.tickLog.filter((x) => x.kind === 'execution').length >= 1 || state.log.some((l) => l.kind === 'rule_note' && l.note === 'unstructured_terms'), '有在行条款时应有执行记录或明确 unstructured note');
    }
    // 存读档
    const json = core.serializeGame(state);
    assert.equal(core.serializeGame(core.loadGame(json)), json);
    t.diagnostic('qin-han final year=' + state.currentYear + ' rules=' + JSON.stringify(state.counters.rules));
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});

test('真实秦汉 bundle 的引擎侧兼容（data runtime 校验 pending 时也验证 initializeFromContent/advance；无 bundle 则 skip）', async (t) => {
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
  const seat = canon.seatById['seat.east-asia-core.qin-han'];
  const seatId = 'seat.east-asia-core.qin-han';
  if (!seat) {
    t.skip('canonical 无秦汉席');
    return;
  }
  let res;
  try {
    res = await rt.loadSeatContent(seatId, seat.entryYear);
  } catch (e) {
    t.skip('loadSeatContent 抛错：' + (e && e.message));
    return;
  }
  if (!res || !res.bundle || typeof res.bundle !== 'object' || Object.keys(res.bundle).length === 0) {
    t.skip('秦汉 bundle 尚不可用');
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    // 即使 data runtime 的 ok 为 false（校验错误由 data/content 侧修复），bundle 本身若已产出则验证引擎侧兼容。
    const state = core.createGame({ seatId, entryYear: seat.entryYear, seed: 1, content: res.bundle });
    assert.equal(state.rules?.enabled, true, '秦汉 bundle 应由引擎初始化成功并启用规则');
    const c = state.meta.content.counts;
    t.diagnostic(`qin-han bundle (data ok=${res.ok}, status=${res.status}) counts ${JSON.stringify(c)}`);
    assert.ok(c.actors >= 2, `actors 应 ≥2，实际 ${c.actors}`);
    assert.ok(c.relations >= 2, `relations 应 ≥2，实际 ${c.relations}`);
    assert.ok(c.traditions >= 2, `traditions 应 ≥2，实际 ${c.traditions}`);
    assert.ok(c.currents + c.currentCandidates >= 2, `currents/candidates 应 ≥2，实际 ${c.currents}+${c.currentCandidates}`);
    assert.ok(c.programs >= 2, `programs 应 ≥2，实际 ${c.programs}`);
    assert.ok(c.goals >= 1, `goals 应 ≥1，实际 ${c.goals}`);
    assert.ok(c.clauses + c.policyTemplates >= 1, '应有政策');
    assert.ok(c.obligations >= 1, `obligations 应 ≥1，实际 ${c.obligations}`);
    core.advanceYear(state);
    assert.equal(state.currentYear, seat.entryYear + 1);
    assert.ok(state.tickLog.some((x) => x.kind === 'year'), '年度 tick 应写 tickLog');
    core.advanceYear(state);
    core.advancePeriod(state); // 到下一个拍界（B2 25 年拍）
    const kinds = [...new Set(state.tickLog.map((x) => x.kind))].join(',');
    t.diagnostic(`after advance: year=${state.currentYear} kinds=${kinds} rules=${JSON.stringify(state.counters.rules)}`);
    assert.ok(state.tickLog.some((x) => x.kind === 'period_settlement'), '推进一拍后应有拍界结算条目');
    assert.equal(state.rng.draws, 0, '结构阶段不掷骰');
    // 存读档确定性
    const json = core.serializeGame(state);
    assert.equal(core.serializeGame(core.loadGame(json)), json);
    // 读档后续跑一致
    const back = core.loadGame(json);
    core.advanceYear(state);
    core.advanceYear(back);
    assert.equal(core.serializeGame(back), core.serializeGame(state));
    t.diagnostic(`qin-han final year=${state.currentYear}`);
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});
