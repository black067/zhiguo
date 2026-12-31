// W0 反例夹具：每个条目必须让 lint 产出 expect_rules 中至少一个 error。
// 原则：尽量只改一处，使“期望规则”是唯一/主要失败原因；schema 缺字段的连带错误允许存在。
import { POSITIVE_DATA } from '../positive/objects.js';

export const RISK_SRC = 'W0 夹具：示意来源（非正文）';
const clone = (x) => JSON.parse(JSON.stringify(x));
const EV = { id: 'ev:neg-w0', statement: 'W0 反例夹具证据示例', status: 'attested' };

/** 一个 schema 合法、可按需替换本地名/语境/条件的 current_idea 壳 */
function currentShell({ local_name, gloss, year, band_id, conditions = [], carriers = ['bourgeois_publicists'], concept_refs = [], borrow, texts_slogans = [] }) {
  return {
    id: `current.neg.${Math.abs(year)}.${encodeURIComponent(local_name).slice(0, 18)}`,
    context: { region: '测试语境', era: 'W0 反例夹具', year, band_id, conditions, carriers, ...(borrow ? { borrow } : {}) },
    local_name,
    gloss,
    claims: { authority: '（反例夹具）', obligation: null, wealth_labor: null, family_gender: null, sacred_ritual: null, membership: null },
    derived_from: {
      tradition_refs: ['tradition.east-asia.classics-w0'],
      concept_refs,
      text_refs: [], formation_schema_ref: '', triggering_facts: [],
    },
    linked_traditions: ['tradition.east-asia.classics-w0'],
    interface_hooks: [],
    carriers,
    organizations: [], institutions: [], channels: [], patrons: [], actions: [],
    texts_slogans,
    stance_to: {},
    allies: [], opponents: [], repression: [], co_optation: [], factions: [],
    recent_evidence: ['（反例夹具：近期证据占位）'],
    appears_if: [], cannot_if: [],
    status: { state: '（反例夹具）', evidence: '（占位）' },
    sources: [RISK_SRC],
    reachability: { rarity: 'never', basis: '（反例夹具）' },
  };
}

const modernConditions = ['individual_legal_subject', 'contract_market', 'print_or_public_discussion', 'representative_institutions', 'separation_of_state_church_or_lordly_power', 'commercial_cities_literate_network', 'reformation_or_enlightenment'];
const modernCarriers = ['bourgeois_publicists', 'lawyers_publishers_network', 'representative_assembly', 'commercial_city_publics'];
const EARLY_CONCEPTS = ['term.early.ancestor-rites', 'term.early.reciprocity', 'term.early.sacred-order'];

function withExtra(obj, extra) { return { ...clone(obj), ...extra }; }
function without(obj, key) { const c = clone(obj); delete c[key]; return c; }

export const NEGATIVE_FIXTURES = [
  // -------------------------------------------------------------------------
  // 反时代错置：早档现代范畴（B0/B1/旧石器/新石器/早期国家）
  // -------------------------------------------------------------------------
  { id: 'neg-anachron-b0-liberalism', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B0/旧石器 → 自由主义', data: currentShell({ local_name: '自由主义', gloss: '今语注：以个人自由与代议为纲（反例）', year: -9000, band_id: 'B0', concept_refs: ['term.modern.liberalism'] }) },
  { id: 'neg-anachron-b1-nationalism', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B1/新石器 → 民族主义', data: currentShell({ local_name: '民族主义', gloss: '今语注：以民族为政治共同体（反例）', year: -3000, band_id: 'B1' }) },
  { id: 'neg-anachron-b1-socialism', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B1/新石器 → 社会主义', data: currentShell({ local_name: '社会主义', gloss: '今语注：以劳动阶级解放为纲（反例）', year: -3000, band_id: 'B1' }) },
  { id: 'neg-anachron-b0-human-rights', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B0/旧石器 → 现代人权', data: currentShell({ local_name: '现代人权', gloss: '今语注：个体普遍权利（反例）', year: -9000, band_id: 'B0' }) },
  { id: 'neg-anachron-b0-civil-society', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B0 → 公民社会', data: currentShell({ local_name: '公民社会', gloss: '今语注：独立结社与公共讨论（反例）', year: -9000, band_id: 'B0' }) },
  { id: 'neg-anachron-b1-ideology', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B1/早期国家 → 意识形态', data: currentShell({ local_name: '意识形态', gloss: '今语注：系统化观念（反例）', year: -3000, band_id: 'B1' }) },
  { id: 'neg-anachron-b1-secularism', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B1/早期国家 → 世俗主义', data: currentShell({ local_name: '世俗主义', gloss: '今语注：公共秩序脱离宗教权威（反例）', year: -3000, band_id: 'B1' }) },
  { id: 'neg-anachron-b2-liberalism-band', type: 'current_idea', expect_rules: ['E-ANACHRON-001'], note: 'B2 铁器—古典 → 自由主义（forbidden_contexts）', data: currentShell({ local_name: '自由主义', gloss: '今语注：个体权利与代议（反例）', year: -800, band_id: 'B2', conditions: modernConditions, carriers: modernCarriers }) },

  // -------------------------------------------------------------------------
  // 反时代错置：预告式命名 / 改名绕过 / 借用不退条件 / 条件或载体缺
  // -------------------------------------------------------------------------
  { id: 'neg-anachron-preannounce', type: 'current_idea', expect_rules: ['E-ANACHRON-008'], note: '禁止“前自由主义”式预告', data: currentShell({ local_name: '前自由主义伦理', gloss: '今语注：尚无自由主义之名而有其萌芽（反例）', year: -3000, band_id: 'B1', concept_refs: EARLY_CONCEPTS }) },
  { id: 'neg-anachron-preannounce-proto', type: 'current_idea', expect_rules: ['E-ANACHRON-008'], note: '禁止 proto-liberal 式预告', data: currentShell({ local_name: 'proto-liberal 乡约', gloss: '今语注：早期民间规约（反例）', year: -3000, band_id: 'B1', concept_refs: EARLY_CONCEPTS }) },
  { id: 'neg-anachron-rename-bypass', type: 'current_idea', expect_rules: ['E-ANACHRON-007'], note: 'emic 用祖先之道、今语注写自由主义（B0，改名/注释绕过）', data: currentShell({ local_name: '祖先之道', gloss: '今语注：实为自由主义在远古的对应物（反例）', year: -9000, band_id: 'B0', conditions: [], concept_refs: EARLY_CONCEPTS }) },
  { id: 'neg-anachron-borrow-conditions', type: 'current_idea', expect_rules: ['E-ANACHRON-006'], note: '1790（B5）声称经翻译链借用自由主义，但 semantic_requires 不满足 → 借用不能绕过条件', data: currentShell({ local_name: '自由主义', gloss: '今语注：经译介引入（反例）', year: 1790, band_id: 'B5', conditions: [], carriers: ['bourgeois_publicists'], borrow: { network_edge: 'net.w0.neg', translation_chain: 'zh-late-qing', carriers: ['译介者'] }, concept_refs: ['term.modern.liberalism'] }) },
  { id: 'neg-anachron-condition-missing', type: 'current_idea', expect_rules: ['E-ANACHRON-005'], note: '1895 年用自由主义，但缺 print_or_public_discussion 等条件', data: currentShell({ local_name: '自由主义', gloss: '今语注：晚清语境（反例）', year: 1895, band_id: 'B5', conditions: ['individual_legal_subject', 'contract_market'], carriers: modernCarriers, concept_refs: ['term.modern.liberalism'] }) },
  { id: 'neg-anachron-carrier-missing', type: 'current_idea', expect_rules: ['E-ANACHRON-003'], note: '1895 年条件齐但无任何担纲载体', data: currentShell({ local_name: '自由主义', gloss: '今语注：晚清语境（反例）', year: 1895, band_id: 'B5', conditions: modernConditions, carriers: ['无涉群体'], concept_refs: ['term.modern.liberalism'] }) },
  { id: 'neg-anachron-concept-too-early', type: 'current_idea', expect_rules: ['E-ANACHRON-004'], note: 'B2 语境援引 1812 年才出现的 concept', data: currentShell({ local_name: '敬天法祖', gloss: '今语注：早期祭祀秩序（反例）', year: -800, band_id: 'B2', conditions: ['ancestor_ritual', 'lineage_order'], carriers: ['lineage_elders'], concept_refs: ['term.modern.liberalism', 'term.early.ancestor-rites'] }) },

  // -------------------------------------------------------------------------
  // 量化/阶段论/ordinal 禁字段（E-QUANT / E-ORDINAL / E-STAGE）
  // -------------------------------------------------------------------------
  { id: 'neg-quant-support-score', type: 'actor', expect_rules: ['E-QUANT-002'], note: 'support_score 禁用', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { support_score: 72 }) },
  { id: 'neg-quant-organization-score', type: 'actor', expect_rules: ['E-QUANT-002'], note: 'organization_score 禁用', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { organization_score: 3 }) },
  { id: 'neg-quant-support-number', type: 'current_idea', expect_rules: ['E-QUANT-002'], note: 'support 为数值/数值数组时禁用', data: withExtra(POSITIVE_DATA['current.east-asia.minquan-1895'], { support: 0.6 }) },
  { id: 'neg-quant-effects', type: 'policy', expect_rules: ['E-QUANT-001'], note: '固定 effects 数值表禁用', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effects: { tax_revenue: 3, stability: -1 } }) },
  { id: 'neg-quant-add-numeric-effect', type: 'policy', expect_rules: ['E-QUANT-001'], note: 'add_numeric_effect 钩子禁用', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effect_hooks: ['add_numeric_effect'] }) },
  { id: 'neg-quant-hook-params-score', type: 'policy', expect_rules: ['E-QUANT-001'], note: '钩子参数里塞 support_score', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effect_hooks: [{ hook: 'change_register', params: { register: 'schools', unit: '所', support_score: 5 } }] }) },
  { id: 'neg-quant-scale-0-5', type: 'actor', expect_rules: ['E-QUANT-003'], note: '通用 0–5 量表字段禁用', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { scale_0_5: 4 }) },
  { id: 'neg-quant-scale-rubric', type: 'institution', expect_rules: ['E-QUANT-003'], note: 'universal_scale / rubric_0_3 禁用', data: withExtra(POSITIVE_DATA['institution.east-asia.academy-w0'], { universal_scale: 'institutional_capacity', rubric_0_3: 2 }) },
  { id: 'neg-quant-internal-only-missing', type: 'relation_instance', expect_rules: ['E-QUANT-004'], note: 'internal_only 缺 scope/context_justification', data: withExtra(POSITIVE_DATA['relation.east-asia.tenant-smallholder-w0'], { internal_only_quantities: [{ id: 'est.bad_w0', internal_only: true, value: 0.4 }] }) },
  { id: 'neg-quant-internal-only-visible', type: 'relation_instance', expect_rules: ['E-QUANT-004'], note: 'internal_only 却 player_visible', data: withExtra(POSITIVE_DATA['relation.east-asia.tenant-smallholder-w0'], { internal_only_quantities: [{ id: 'est.bad2_w0', internal_only: true, value: 0.4, scope: '同区同期', context_justification: '内部估计', player_visible: true }] }) },
  { id: 'neg-stage-tier', type: 'policy', expect_rules: ['E-STAGE-001'], note: 'tier 禁用', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { tier: 2 }) },
  { id: 'neg-stage-unlock', type: 'actor', expect_rules: ['E-STAGE-001'], note: 'unlock/unlocks 禁用', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { unlock: 'modernization_era', unlocks: ['parliament'] }) },
  { id: 'neg-ordinal-rank', type: 'actor', expect_rules: ['E-ORDINAL-002'], note: '通用 rank/排名禁用', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { rank: 2 }) },
  { id: 'neg-ordinal-status-number', type: 'current_idea', expect_rules: ['E-ORDINAL-001'], note: 'status 被做成数值 ordinal', data: withExtra(POSITIVE_DATA['current.east-asia.minquan-1895'], { status: 3 }) },

  // -------------------------------------------------------------------------
  // 配额/固定家族（E-QUOTA）
  // -------------------------------------------------------------------------
  { id: 'neg-quota-family-count', type: 'policy', expect_rules: ['E-QUOTA-001'], note: '固定 family_count 禁用', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { family_count: 6 }) },
  { id: 'neg-quota-family-id', type: 'current_idea', expect_rules: ['E-QUOTA-001'], note: 'current 归入固定家族 family_id 禁用', data: withExtra(POSITIVE_DATA['current.east-asia.minquan-1895'], { family_id: 'liberalism-family' }) },
  { id: 'neg-quota-formation-counts', type: 'formation_schema', expect_rules: ['E-QUOTA-002'], note: 'formation_schema 产出计入家族/配额', data: withExtra(POSITIVE_DATA['formation.early.ancestral-order-w0'], { counts_as_family: true, output_count: 3 }) },
  { id: 'neg-quota-per-seat-text', type: 'goal_cluster', expect_rules: ['E-QUOTA-003'], note: '文本写“每席必须 4 个传统”', data: withExtra(POSITIVE_DATA['goal.east-asia.zijiang-1895-w0'], { statement: '每席必须 4 个传统，再谈变法自强' }) },
  { id: 'neg-quota-max-currents', type: 'current_idea', expect_rules: ['E-QUOTA-003'], note: 'max_currents 固定上限', data: withExtra(POSITIVE_DATA['current.east-asia.minquan-1895'], { max_currents: 3 }) },

  // -------------------------------------------------------------------------
  // 纲领/目标链（E-PROGRAM）
  // -------------------------------------------------------------------------
  { id: 'neg-program-missing-refs', type: 'goal_cluster', expect_rules: ['E-PROGRAM-001'], note: 'genealogy.program_refs[] 缺失/为空', data: (() => { const c = clone(POSITIVE_DATA['goal.east-asia.zijiang-1895-w0']); c.genealogy.program_refs = []; return c; })() },
  { id: 'neg-program-unresolved-ref', type: 'goal_cluster', useCatalog: true, expect_rules: ['E-STRUCT-002'], note: 'program_refs 指向不存在的 program', data: (() => { const c = clone(POSITIVE_DATA['goal.east-asia.zijiang-1895-w0']); c.genealogy.program_refs = ['program.does.not.exist']; return c; })() },
  { id: 'neg-program-missing-emNod', type: 'program', expect_rules: ['E-STRUCT-004'], note: 'program 缺 emic_name（不能以主义标签替代）', data: (() => { const c = clone(POSITIVE_DATA['program.east-asia.gongche-zijiang-1895']); delete c.emic_name; return c; })() },

  // -------------------------------------------------------------------------
  // 证据/沉默/seat 必填（E-EVID / E-SILENCE）
  // -------------------------------------------------------------------------
  { id: 'neg-seat-missing-evidence', type: 'seat', expect_rules: ['E-EVID-001'], note: 'seat 缺 evidence[]', data: without(POSITIVE_DATA['seat.oz01.w0-fixture'], 'evidence') },
  { id: 'neg-seat-missing-disputes', type: 'seat', expect_rules: ['E-EVID-001'], note: 'seat 缺 disputes[]', data: without(POSITIVE_DATA['seat.oz01.w0-fixture'], 'disputes') },
  { id: 'neg-seat-missing-composite-mark', type: 'seat', expect_rules: ['E-EVID-001'], note: 'seat 缺 composite_mark', data: without(POSITIVE_DATA['seat.oz01.w0-fixture'], 'composite_mark') },
  { id: 'neg-seat-missing-source-confidence', type: 'seat', expect_rules: ['E-EVID-001'], note: 'seat 缺 source_confidence', data: without(POSITIVE_DATA['seat.oz01.w0-fixture'], 'source_confidence') },
  { id: 'neg-seat-composite-no-parts', type: 'seat', expect_rules: ['E-EVID-003'], note: 'composite_mark=composite 却无 attested_part/composite_part', data: withExtra(POSITIVE_DATA['seat.oz01.w0-fixture'], { composite_mark: { type: 'composite', reason: '复合处境但未写边界' } }) },
  { id: 'neg-dossier-silence-none-no-reason', type: 'dossier', expect_rules: ['E-SILENCE-001'], note: 'silences 为 none 却无 silences_note 理由', data: (() => { const c = clone(POSITIVE_DATA['dossier.east-asia.late-qing-w0']); c.silences = ['none']; delete c.silences_note; return c; })() },
  { id: 'neg-dossier-silence-missing-recorded-by', type: 'dossier', expect_rules: ['E-SILENCE-002'], note: '沉默条目缺 recorded_by', data: (() => { const c = clone(POSITIVE_DATA['dossier.east-asia.late-qing-w0']); c.silences = [{ who: '被排除者', why: '无记录', evidence_status: 'inferred' }]; return c; })() },
  { id: 'neg-dossier-recorded-by-empty', type: 'dossier', expect_rules: ['E-SILENCE-001'], note: 'dossier 缺 recorded_by[]', data: (() => { const c = clone(POSITIVE_DATA['dossier.east-asia.late-qing-w0']); c.recorded_by = []; return c; })() },

  // -------------------------------------------------------------------------
  // 钩子（E-HOOK）
  // -------------------------------------------------------------------------
  { id: 'neg-hook-unknown', type: 'policy', expect_rules: ['E-HOOK-001'], note: '未知钩子 id', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effect_hooks: ['summon_dragon'] }) },
  { id: 'neg-hook-change-register-no-unit', type: 'policy', expect_rules: ['E-HOOK-002'], note: 'change_register 缺 unit', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effect_hooks: [{ hook: 'change_register', params: { register: 'schools', op: 'add' } }] }) },
  { id: 'neg-hook-add-goal-claim-no-program', type: 'policy', expect_rules: ['E-PROGRAM-001'], note: 'add_goal_claim 参数缺 program_ref/program_refs', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { effect_hooks: [{ hook: 'add_goal_claim', params: { statement: '无纲领的目标' } }] }) },

  // -------------------------------------------------------------------------
  // 玩家可见文本（E-TEXT）
  // -------------------------------------------------------------------------
  { id: 'neg-text-support-score', type: 'outcome', expect_rules: ['E-TEXT-002'], note: 'H 玩家文本含“支持度”', data: withExtra(POSITIVE_DATA['outcome.east-asia.jiawu-indemnity-w0'], { text_concise: '百姓支持度上升，朝廷得分增加。' }) },
  { id: 'neg-text-civilization-level', type: 'seat', expect_rules: ['E-TEXT-002'], note: 'entry_card 含“文明等级/未解锁”', data: (() => { const c = clone(POSITIVE_DATA['seat.oz01.w0-fixture']); c.entry_card.promise = '提升文明等级，解锁新内容。'; return c; })() },

  // -------------------------------------------------------------------------
  // schema：未知字段 / 枚举 / 必填 / formation 测试样本
  // -------------------------------------------------------------------------
  { id: 'neg-schema-unknown-field', type: 'actor', expect_rules: ['E-STRUCT-001'], note: '未知字段（拼写错误）', data: withExtra(POSITIVE_DATA['actor.east-asia.reform-scholars-w0'], { power_rank_typo: 9 }) },
  { id: 'neg-schema-enum', type: 'policy', expect_rules: ['E-STRUCT-006'], note: 'policy.domain 非 14 类枚举', data: withExtra(POSITIVE_DATA['policy.east-asia.zijiang-1895-w0'], { domain: 'culture' }) },
  { id: 'neg-schema-required', type: 'current_idea', expect_rules: ['E-STRUCT-004'], note: 'current_idea 缺 local_name', data: without(POSITIVE_DATA['current.east-asia.minquan-1895'], 'local_name') },
  { id: 'neg-schema-goal-refs-required', type: 'program', expect_rules: ['E-STRUCT-004'], note: 'program 缺 provenance', data: without(POSITIVE_DATA['program.east-asia.gongche-zijiang-1895'], 'provenance') },
  { id: 'neg-formation-one-sample', type: 'formation_schema', expect_rules: ['E-FORMATION-001'], note: 'formation_schema 样本不足 2 个时代×区域', data: (() => { const c = clone(POSITIVE_DATA['formation.early.ancestral-order-w0']); c.test_samples = [c.test_samples[0]]; return c; })() },
  { id: 'neg-formation-no-non-europe', type: 'formation_schema', expect_rules: ['E-FORMATION-001'], note: 'formation_schema 样本全在欧洲', data: (() => { const c = clone(POSITIVE_DATA['formation.early.ancestral-order-w0']); c.test_samples = [{ era_band: 'B0', region: 'OZ-07', non_europe: false, note: 'x' }, { era_band: 'B1', region: 'OZ-07', non_europe: false, note: 'y' }]; c.scope.allowed_regions = ['OZ-07']; return c; })() },
  { id: 'neg-schema-composite-mark-string', type: 'seat', expect_rules: ['E-STRUCT-005'], note: 'composite_mark 写成裸字符串（须 +理由/据证分界）', data: withExtra(POSITIVE_DATA['seat.oz01.w0-fixture'], { composite_mark: 'mixed' }) },
  { id: 'neg-schema-relation-missing-field', type: 'relation_instance', expect_rules: ['E-STRUCT-004'], note: 'relation_instance.fields 缺 membership_exit', data: (() => { const c = clone(POSITIVE_DATA['relation.east-asia.tenant-smallholder-w0']); delete c.fields.membership_exit; return c; })() },
  { id: 'neg-institution-no-lifecycle', type: 'institution', expect_rules: ['E-STRUCT-004'], note: 'institution 缺 lifecycle（机构≠静态功能）', data: without(POSITIVE_DATA['institution.east-asia.academy-w0'], 'lifecycle') },
  { id: 'neg-era-context-one-positive-example', type: 'era_context', expect_rules: ['E-STRUCT-008'], note: 'era_context.positive_examples 少于 2 个', data: (() => { const c = clone(POSITIVE_DATA['era-context.oz01.b5-w0']); c.positive_examples = ['current.east-asia.minquan-1895']; return c; })() },
];
