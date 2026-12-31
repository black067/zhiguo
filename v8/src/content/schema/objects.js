// W0 核心内容对象 schema（字段对齐 content-architecture-v81 §2.1–2.8 / §5.2 与
// systems-design-v81 附录 G.2）。W0 是“最小但真实”的必填/类型/枚举/约束集合；
// 不要求此时写满内容正文，但顶层对象一律严格（未知字段 E-STRUCT-001）。
import {
  str, nstr, num, int, bool, anyF, en, arr, obj, union, nullable,
  EVIDENCE_STATUS, SOURCE_TYPES, SOURCE_CONFIDENCE, COMPOSITE_MARK_TYPES, REACHABILITY_RARITY,
  TEST_STATES, PROGRAM_STATUS, POLICY_DOMAINS, VISIBILITY, ARCHETYPES, WORLD_MODES,
  SOURCES, SOURCE_ENTRY, EVIDENCE_ITEM, evidenceArray, REF, REFS, CONDITIONS, CONDITION_ITEM, PROVENANCE,
  REACHABILITY, COMPOSITE_MARK, HOOK_LIST, RECORDED_BY, FIRST_PLAUSIBLE_PERIOD,
} from './common.js';

/** 列表项：非空字符串，或至少带 name 的对象（角色/机构/渠道名等） */
const NAME_LIST = (minItems = 0) => arr(union(nstr(), obj({ name: nstr(), note: str() }, ['name'], { extra: true })), { minItems });
const STR_LIST = (minItems = 0) => arr(nstr(), { minItems });
const STR_LIST_EMPTY_OK = arr(str());

const SEAT_ID = nstr();
const CURRENT_ID = nstr();
const TRADITION_ID = nstr();
const PROGRAM_ID = nstr();

const TEXT_BLOCK = obj({ oral: arr('string'), written: arr('string'), note: str() }, ['oral', 'written'], { extra: true });

const STATUS_FACT = union(nstr(), obj({ state: nstr(), evidence: nstr(), note: str() }, ['state', 'evidence'], { extra: true }));

const PRESENT_OR_NULL = anyF({ nullable: true });

// ---------------------------------------------------------------------------
// W7：20 世纪扩展（extension/20c）白名单叠加。
// 主盘 canonical 仍冻结 B0–B5 / E0–E9；EXT20 与 X 期只对带 extension:'20c' 的对象放行
// （validate.js 的 checkExtensionScope 对主盘对象强制拒绝 EXT20/X 期，主盘行为不变）。
// ---------------------------------------------------------------------------
export const BASE_BANDS = Object.freeze(['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
export const EXT20_BAND_ID = 'EXT20';
/** 年代档枚举（schema 层）：主盘 B0–B5 + 扩展档 EXT20；由 validate.js 按 extension 作用域门控 */
export const BANDS_ENUM = Object.freeze([...BASE_BANDS, EXT20_BAND_ID]);
export const BASE_ENTRY_PERIOD_IDS = Object.freeze(['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9']);
/** 20c 扩展入局期 id（X+年份；独立于 E0–E9，仅 20c 席可用） */
export const EXT20_ENTRY_PERIOD_IDS = Object.freeze([
  'X1911', 'X1914', 'X1917', 'X1919', 'X1922', 'X1933', 'X1945', 'X1947', 'X1949',
  'X1952', 'X1954', 'X1957', 'X1959', 'X1960', 'X1964', 'X1978', 'X1979', 'X1985', 'X1994',
]);
/** 入局期枚举（schema 层）：E0–E9 + X 期；由 validate.js 按 extension 作用域门控 */
export const ENTRY_PERIOD_IDS_ENUM = Object.freeze([...BASE_ENTRY_PERIOD_IDS, ...EXT20_ENTRY_PERIOD_IDS]);

// ---------------------------------------------------------------------------
// I. tradition（长期思想资源/传统）
// ---------------------------------------------------------------------------
const tradition = obj(
  {
    id: nstr(),
    local_name: nstr(),
    category: en(['religion', 'ritual_law', 'kinship_ethics', 'classics', 'philosophy', 'law', 'custom', 'foreign', '宗教', '礼法', '亲属伦理', '经典', '哲学', '法律', '习俗', '外来']),
    provenance: PROVENANCE,
    texts: TEXT_BLOCK,
    symbols: arr(anyF()),
    concepts: arr(nstr()),
    carriers: NAME_LIST(1),
    institutions: NAME_LIST(1),
    status: STATUS_FACT,
    reinterpretation_evidence: arr(anyF(), { minItems: 1 }),
    translation_chain: arr(anyF()),
    sources: SOURCES,
    linked_currents: arr(CURRENT_ID),
    misreadings: arr(anyF()),
    reachability: REACHABILITY,
    notes: str(),
  },
  ['id', 'local_name', 'category', 'provenance', 'texts', 'concepts', 'carriers', 'institutions', 'status', 'reinterpretation_evidence', 'translation_chain', 'sources', 'linked_currents', 'misreadings', 'reachability'],
);

// ---------------------------------------------------------------------------
// I. current_idea（当下思潮/运动；emic 名 + 出现条件 + 载体机构 + 证据）
// ---------------------------------------------------------------------------
const currentContext = obj(
  {
    region: nstr(),
    era: nstr(),
    year: num(),
    band_id: en(BANDS_ENUM),
    seat: str(),
    society: str(),
    conditions: arr('string'),
    carriers: arr('string'),
    borrow: obj({ network_edge: nstr(), translation_chain: nstr(), carriers: arr(nstr(), { minItems: 1 }), note: str() }, ['network_edge', 'translation_chain', 'carriers']),
  },
  ['region', 'era', 'year', 'band_id'],
);

const CLAIMS = obj(
  { authority: PRESENT_OR_NULL, obligation: PRESENT_OR_NULL, wealth_labor: PRESENT_OR_NULL, family_gender: PRESENT_OR_NULL, sacred_ritual: PRESENT_OR_NULL, membership: PRESENT_OR_NULL },
  ['authority', 'obligation', 'wealth_labor', 'family_gender', 'sacred_ritual', 'membership'],
);

const current_idea = obj(
  {
    id: nstr(),
    context: currentContext,
    local_name: nstr(),
    gloss: nstr(),
    claims: CLAIMS,
    derived_from: obj(
      {
        tradition_refs: arr(TRADITION_ID, { minItems: 1 }),
        concept_refs: arr(nstr()),
        text_refs: arr('string'),
        formation_schema_ref: str(),
        triggering_facts: arr('string'),
      },
      ['tradition_refs', 'concept_refs', 'text_refs', 'formation_schema_ref', 'triggering_facts'],
    ),
    linked_traditions: arr(TRADITION_ID, { minItems: 1 }),
    interface_hooks: HOOK_LIST,
    carriers: NAME_LIST(1),
    organizations: NAME_LIST(),
    institutions: NAME_LIST(),
    channels: NAME_LIST(),
    patrons: NAME_LIST(),
    actions: NAME_LIST(),
    texts_slogans: arr(anyF()),
    stance_to: obj({ relation: str(), goal: str(), policy: str() }, [], { extra: true }),
    allies: NAME_LIST(),
    opponents: NAME_LIST(),
    repression: arr(anyF()),
    co_optation: arr(anyF()),
    factions: NAME_LIST(),
    recent_evidence: arr(anyF(), { minItems: 1 }),
    appears_if: CONDITIONS,
    cannot_if: CONDITIONS,
    status: STATUS_FACT,
    sources: SOURCES,
    reachability: REACHABILITY,
    notes: str(),
  },
  [
    'id', 'context', 'local_name', 'gloss', 'claims', 'derived_from', 'linked_traditions', 'interface_hooks',
    'carriers', 'organizations', 'institutions', 'channels', 'patrons', 'actions', 'texts_slogans', 'stance_to',
    'allies', 'opponents', 'repression', 'co_optation', 'factions', 'recent_evidence', 'appears_if', 'cannot_if',
    'status', 'sources', 'reachability',
  ],
);

// ---------------------------------------------------------------------------
// I. program（纲领：current → program → G 的中间层；一级 schema）
// ---------------------------------------------------------------------------
const program = obj(
  {
    program_id: nstr(),
    emic_name: nstr(),
    gloss: nstr(),
    source_current_refs: arr(CURRENT_ID, { minItems: 1 }),
    tradition_refs: arr(TRADITION_ID, { minItems: 1 }),
    concept_refs: arr(nstr(), { minItems: 1 }),
    diagnosis: PRESENT_OR_NULL,
    claims: arr(anyF()),
    goals: arr(union(nstr(), obj({ claim: nstr(), priority: str(), note: str() }, ['claim'], { extra: true })), { minItems: 1 }),
    means: arr(union(nstr(), obj({ means: nstr(), conditions: CONDITIONS, note: str() }, ['means'], { extra: true })), { minItems: 1 }),
    timetable: union(nstr(), arr(anyF()), obj({ order: arr(nstr()), horizons: arr(anyF()), note: str() }, ['order'], { extra: true }), { nullable: true }),
    supporters: NAME_LIST(1),
    bearers: NAME_LIST(1),
    organizations: NAME_LIST(),
    patrons: NAME_LIST(),
    beneficiaries: NAME_LIST(),
    burden_bearers: NAME_LIST(1),
    opponents: NAME_LIST(),
    rivals: NAME_LIST(),
    relations_to_RGP: obj({ R: arr('string'), G: arr('string'), P: arr('string') }, ['R', 'G', 'P'], { extra: true }),
    conditions: obj({ appears_if: CONDITIONS, cannot_if: CONDITIONS, note: str() }, ['appears_if'], { extra: true }),
    evidence_refs: arr(EVIDENCE_ITEM, { minItems: 1 }),
    parent_refs: arr(PROGRAM_ID),
    split_refs: arr(PROGRAM_ID),
    merge_refs: arr(PROGRAM_ID),
    status: en(PROGRAM_STATUS),
    provenance: PROVENANCE,
    interface_hooks: HOOK_LIST,
    notes: str(),
  },
  [
    'program_id', 'emic_name', 'gloss', 'source_current_refs', 'tradition_refs', 'concept_refs', 'diagnosis', 'claims',
    'goals', 'means', 'timetable', 'supporters', 'bearers', 'organizations', 'patrons', 'beneficiaries', 'burden_bearers',
    'opponents', 'rivals', 'relations_to_RGP', 'conditions', 'evidence_refs', 'parent_refs', 'split_refs', 'merge_refs',
    'status', 'provenance', 'interface_hooks',
  ],
);

// ---------------------------------------------------------------------------
// G. goal_cluster（目标簇；goal_claim.genealogy.program_refs[] 必填）
// ---------------------------------------------------------------------------
const GENEALOGY = obj(
  {
    program_refs: arr(PROGRAM_ID, { minItems: 1 }),
    current_refs: arr(CURRENT_ID),
    tradition_refs: arr(TRADITION_ID),
    coalition_interests: arr(anyF()),
    dependencies: arr(anyF()),
    external_pressures: arr(anyF()),
    path_dependencies: arr(anyF()),
    historical_commitments: arr(anyF()),
  },
  ['program_refs'],
  { extra: true },
);

const GOAL_CLAIM = obj(
  {
    statement: nstr(),
    genealogy: GENEALOGY,
    supporters: NAME_LIST(),
    payers: NAME_LIST(),
    opponents: NAME_LIST(),
    promise: str(),
    criteria: arr(anyF()),
    horizon: str(),
    tensions: arr(anyF()),
    test_state: en(TEST_STATES),
    reinterpretation_options: arr(anyF()),
    deviation_cost: anyF(),
    evidence: arr(EVIDENCE_ITEM, { minItems: 1 }),
  },
  ['statement', 'genealogy', 'supporters', 'payers', 'opponents', 'criteria', 'tensions', 'test_state', 'reinterpretation_options', 'deviation_cost', 'evidence'],
  { extra: true },
);

const goal_cluster = obj(
  {
    id: nstr(),
    seat_ref: SEAT_ID,
    statement: nstr(),
    genealogy: GENEALOGY,
    supporters: NAME_LIST(1),
    payers: NAME_LIST(1),
    opponents: NAME_LIST(),
    promise: str(),
    criteria: arr(anyF(), { minItems: 1 }),
    horizon: str(),
    tensions: arr(anyF()),
    test_state: en(TEST_STATES),
    reinterpretation_options: arr(anyF()),
    deviation_cost: anyF(),
    evidence: arr(EVIDENCE_ITEM, { minItems: 1 }),
    goal_claim: GOAL_CLAIM,
    // W2：多 claim 形式（core/rules/content.js 的 goalClusters[].claims[] 读取）；有 claims 时顶层 statement/genealogy 可省
    claims: arr(GOAL_CLAIM, { minItems: 1 }),
    // W2 engine 读取字段（可选）：clusterId/seatRef
    clusterId: str(),
    seatRef: str(),
    notes: str(),
  },
  // 注意：statement/genealogy 的“必填”在 validate.js 的 checkProgramLinks 中按“单 claim 形式 / claims[] 形式”分别校验
  //（kernel 不支持条件必填，故不在此处列 required）。
  ['id', 'seat_ref'],
);

// ---------------------------------------------------------------------------
// P. policy（政策/改革模板；条件事实 + 类型化钩子；禁 effects/tier/unlock/support_score）
// ---------------------------------------------------------------------------
const policy = obj(
  {
    id: nstr(),
    domain: en(POLICY_DOMAINS),
    name: nstr(),
    proposed_by: union(nstr(), arr(nstr(), { minItems: 1 })),
    forum_requirements: arr(anyF()),
    vetoes: arr(anyF()),
    executors: STATE_NAMES(),
    clauses: arr(union(nstr(), obj({ clause: nstr(), right_or_obligation: str(), note: str() }, ['clause'], { extra: true })), { minItems: 1 }),
    payments: obj({ who_pays: NAME_LIST(1), who_benefits: NAME_LIST(1), unaccounted: NAME_LIST() }, ['who_pays', 'who_benefits', 'unaccounted'], { extra: true }),
    delays: arr(anyF()),
    distortion_directions: arr(anyF()),
    conditions: CONDITIONS,
    if_no_action: nstr(),
    reversibility: nstr(),
    variants: arr(anyF()),
    cross_context_examples: arr(obj({ context: nstr(), outcome: nstr(), outcome_class: str(), sources: arr('string'), note: str() }, ['context', 'outcome'], { extra: true }), { minItems: 1 }),
    effect_hooks: HOOK_LIST,
    interface_hooks: HOOK_LIST,
    applies_if: union(CONDITION_ITEM, obj({ regions: arr('string'), era_bands: arr(en(BANDS_ENUM)), years: arr(num()), facts: CONDITIONS, note: str() }, [], { extra: true })),
    // W2：政策模板/在行条款共用的执行面（core/rules/content.js 读取 obj.execution / status / inForce / policyRef）
    execution: anyF(),
    parameters: anyF(),
    rule: anyF(),
    status: str(),
    inForce: bool(),
    in_force: bool(),
    policyRef: str(),
    program_refs: arr('string'),
    program_ref: anyF(),
    clauseId: str(),
    clause_id: str(),
    enactedYear: num(),
    addedYear: num(),
    distortion: anyF(),
    sources: SOURCES,
    notes: str(),
  },
  [
    'id', 'domain', 'name', 'proposed_by', 'forum_requirements', 'vetoes', 'executors', 'clauses', 'payments', 'delays',
    'distortion_directions', 'conditions', 'if_no_action', 'reversibility', 'variants', 'cross_context_examples',
    'effect_hooks', 'applies_if', 'sources',
  ],
);

function STATE_NAMES() {
  return arr(union(nstr(), obj({ name: nstr(), role: str(), note: str() }, ['name'], { extra: true })), { minItems: 1 });
}

// ---------------------------------------------------------------------------
// R. relation_instance
// ---------------------------------------------------------------------------
const relation_instance = obj(
  {
    id: nstr(),
    region_id: nstr(),
    sector: nstr(),
    type: nstr(),
    fields: obj(
      {
        possession_control: nstr(),
        labor_coercion_consent: nstr(),
        surplus_extraction: nstr(),
        exchange_credit_redistribution: nstr(),
        membership_exit: nstr(),
        legitimation_opposition: nstr(),
      },
      ['possession_control', 'labor_coercion_consent', 'surplus_extraction', 'exchange_credit_redistribution', 'membership_exit', 'legitimation_opposition'],
      { extra: true },
    ),
    terms: arr(union(nstr(), obj({ term: nstr(), note: str() }, ['term'], { extra: true })), { minItems: 1 }),
    predominance: obj({ status: nstr(), basis: nstr() }, ['status', 'basis'], { extra: true }),
    coexistence: union(nstr(), arr(anyF()), obj({ with: str(), mode: str(), note: str() }, ['mode'], { extra: true })),
    reversal_paths: arr(anyF()),
    recent_changes: arr(anyF()),
    // W2：engine 读 relation.settlement{region,register,rates{extraction,incentive,coercion},requires}（或 internal_only_quantities 的 role）
    settlement: anyF(),
    regionId: str(),
    notes: str(),
    sources: SOURCES,
  },
  ['id', 'region_id', 'sector', 'type', 'fields', 'terms', 'predominance', 'coexistence', 'reversal_paths', 'recent_changes', 'sources'],
);

// ---------------------------------------------------------------------------
// 行动者 / 机构
// ---------------------------------------------------------------------------
const actor = obj(
  {
    id: nstr(),
    name: nstr(),
    archetype: union(en(ARCHETYPES), arr(en(ARCHETYPES), { minItems: 1 })),
    position: obj({ region: nstr(), relation_instance_refs: arr('string'), identity: nstr(), org: str() }, ['region', 'relation_instance_refs', 'identity'], { extra: true }),
    resources: arr(anyF(), { minItems: 1 }),
    organization: obj({ type: nstr(), reach: nstr(), note: str() }, ['type', 'reach'], { extra: true }),
    org: anyF(), // W3 容错：作者常把所属组织/机构名写顶层 org（等价于 position.org / organization）；宽松接受
    channels: NAME_LIST(),
    exit_options: arr(anyF()),
    venues: arr('string'),
    demands: arr(anyF()),
    red_lines: arr(anyF()),
    posture: nstr(),
    alliances: arr('string'),
    rivals: arr('string'),
    evidence: arr(EVIDENCE_ITEM, { minItems: 1 }),
    notes: str(),
  },
  ['id', 'name', 'archetype', 'position', 'resources', 'organization', 'channels', 'exit_options', 'venues', 'demands', 'red_lines', 'posture', 'alliances', 'rivals', 'evidence'],
);

const LIFECYCLE_ITEM = obj(
  { trigger: str(), who_benefits: str(), who_bears: str(), evidence: str(), consequence: str(), note: str() },
  ['trigger', 'consequence'],
  { extra: true },
);

const institution = obj(
  {
    id: nstr(),
    type: nstr(),
    carrier: nstr(),
    rules: arr(anyF(), { minItems: 1 }),
    resources: arr(anyF()),
    venue_refs: arr('string'),
    creation_conditions: CONDITIONS,
    evidence: arr(EVIDENCE_ITEM, { minItems: 1 }),
    lifecycle: obj(
      { capture: arr(LIFECYCLE_ITEM), co_optation: arr(LIFECYCLE_ITEM), reinterpretation: arr(LIFECYCLE_ITEM), corruption: arr(LIFECYCLE_ITEM) },
      ['capture', 'co_optation', 'reinterpretation', 'corruption'],
    ),
    notes: str(),
  },
  ['id', 'type', 'carrier', 'rules', 'resources', 'venue_refs', 'creation_conditions', 'evidence', 'lifecycle'],
);

// ---------------------------------------------------------------------------
// seat / dossier（W0 开工门：evidence[]/disputes[]/composite_mark/source_confidence 必填）
// ---------------------------------------------------------------------------
const ENTRY_CARD = obj(
  {
    who_rules: nstr(),
    promise: nstr(),
    who_waits_for_failure: nstr(),
    debts: NAME_LIST(1),
    bottlenecks: arr(anyF(), { minItems: 2 }),
    undercurrents: NAME_LIST(1),
    paths: NAME_LIST(1),
    regions: arr('string', { minItems: 1 }),
    world_mode: en(WORLD_MODES),
  },
  ['who_rules', 'promise', 'who_waits_for_failure', 'debts', 'bottlenecks', 'undercurrents', 'paths', 'regions', 'world_mode'],
);

const seat = obj(
  {
    id: nstr(),
    dossier_ref: nstr(),
    area_era_ref: nstr(),
    start_year: num(),
    entry_year: num(),
    entry_period: en(ENTRY_PERIOD_IDS_ENUM),
    arena: obj({ forums: arr(anyF(), { minItems: 1 }), vetoes: arr(anyF()) }, ['forums', 'vetoes']),
    ruling_coalition: union(nstr(), arr(anyF(), { minItems: 1 })),
    initial_goal_cluster_refs: arr(nstr()),
    initial_current_refs: arr(CURRENT_ID),
    in_force_policies: arr(nstr()),
    actor_refs: arr('string'),
    entry_card: ENTRY_CARD,
    horizon: anyF(),
    visibility: anyF(),
    composite_note: str(),
    evidence: evidenceArray(1),
    disputes: arr(anyF()), // 键必填；可为空数组（无争议时不需要编造）
    composite_mark: COMPOSITE_MARK,
    source_confidence: en(SOURCE_CONFIDENCE),
    // W7 扩展可选项（20c 席）：extension:'20c' + 敏感度/暴力分级/来源备注/争议标注（主盘席不写）
    extension: en(['20c']),
    sensitivity: str(),
    violence_grade: str(),
    sources_note: str(),
    contested: anyF(),
    // W10：多年入局年变体可选的带年标注名（如“唐（618）”“罗马（前27）”；不改 canonical seat 名；base 席不写）
    name: str(),
    notes: str(),
  },
  [
    'id', 'dossier_ref', 'area_era_ref', 'start_year', 'entry_year', 'arena', 'ruling_coalition',
    'initial_goal_cluster_refs', 'initial_current_refs', 'in_force_policies', 'actor_refs', 'entry_card',
    'horizon', 'visibility', 'composite_note', 'evidence', 'disputes', 'composite_mark', 'source_confidence',
  ],
);

const SILENCE_ITEM = union(
  en(['none']),
  obj({ who: nstr(), what: str(), why: nstr(), evidence_status: en(EVIDENCE_STATUS), recorded_by: RECORDED_BY, perspective: str(), note: str() }, ['who', 'why', 'evidence_status'], { extra: true }),
);

const dossier = obj(
  {
    id: nstr(),
    names: obj({ endonym: nstr(), exonyms: arr('string'), period: nstr() }, ['endonym', 'exonyms', 'period'], { extra: true }),
    composite_mark: COMPOSITE_MARK,
    real_name_status: en(['attested', 'debated', 'archaeological', 'composite_fictional']),
    composite_provenance: nstr(),
    prototype_refs: arr('string'),
    basis: en(['earth-historical', 'earth-grounded-composite', 'fictional-composite', 'composite-fixture']),
    fictionalization_note: nstr(),
    region_refs: arr('string', { minItems: 1 }),
    production_facts: arr(anyF(), { minItems: 1 }),
    relation_instances: arr('string', { minItems: 1 }),
    tradition_refs: arr(TRADITION_ID),
    actor_refs: arr('string'),
    institution_refs: arr('string'),
    internal_differences: arr(anyF(), { minItems: 2 }),
    conflicts: arr(anyF(), { minItems: 1 }),
    external_links: arr(anyF()),
    succession_graph: arr(anyF()),
    seat_refs: arr('string'),
    currents_by_era: arr(anyF()),
    sources: SOURCES,
    evidence: evidenceArray(1),
    disputes: arr(anyF()),
    source_confidence: en(SOURCE_CONFIDENCE),
    recorded_by: arr(union(nstr(), obj({ who: nstr(), perspective: str(), note: str() }, ['who'], { extra: true })), { minItems: 1 }),
    silences: arr(SILENCE_ITEM, { minItems: 1 }),
    silences_note: str(),
    counterfactual_marks: arr(anyF()),
    must_not_collapse: arr(anyF(), { minItems: 1 }),
    key_debates: arr(anyF()),
    sensitivity_notes: arr(anyF()),
    avoid_list: arr(anyF()),
    notes: str(),
  },
  [
    'id', 'names', 'composite_mark', 'real_name_status', 'composite_provenance', 'basis', 'fictionalization_note',
    'region_refs', 'production_facts', 'relation_instances', 'tradition_refs', 'actor_refs', 'institution_refs',
    'internal_differences', 'conflicts', 'external_links', 'succession_graph', 'seat_refs', 'currents_by_era',
    'sources', 'evidence', 'disputes', 'source_confidence', 'recorded_by', 'silences', 'counterfactual_marks',
    'must_not_collapse', 'key_debates', 'sensitivity_notes', 'avoid_list',
  ],
);

// ---------------------------------------------------------------------------
// era_context / era_band
// ---------------------------------------------------------------------------
const era_context = obj(
  {
    id: nstr(),
    area_ref: nstr(),
    band_ref: en(BANDS_ENUM),
    years: obj({ start_year: num(), end_year: num() }, ['start_year', 'end_year'], { extra: true }),
    clock: obj({ years_per_period: en([5, 10, 20, 25, 50, 250]), years_per_generation: num(), node_cadence: int({ min: 1 }) }, ['years_per_period', 'years_per_generation', 'node_cadence'], { extra: true }),
    active_conditions: arr(anyF(), { minItems: 1 }),
    forbidden_concepts: arr('string'),
    positive_examples: arr(anyF(), { minItems: 2 }),
    composite: obj({ is: bool(), note: str() }, ['is', 'note'], { extra: true }),
    transition_conditions: arr(anyF()),
    society_refs: arr('string'),
    thin: obj({ reason: nstr() }, ['reason'], { extra: true }),
    notes: str(),
  },
  ['id', 'area_ref', 'band_ref', 'years', 'clock', 'active_conditions', 'forbidden_concepts', 'positive_examples', 'composite', 'transition_conditions', 'society_refs'],
);

const era_band = obj(
  {
    id: en(BANDS_ENUM),
    name: nstr(),
    start_year: num(),
    end_year: num(),
    years_per_period: en([5, 10, 20, 25, 50, 250]),
    description: str(),
    notes: str(),
  },
  ['id', 'name', 'start_year', 'end_year', 'years_per_period'],
);

// ---------------------------------------------------------------------------
// event / outcome(H)
// ---------------------------------------------------------------------------
const event = obj(
  {
    id: nstr(),
    category: nstr(),
    trigger: union(CONDITIONS, obj({ all: CONDITIONS, any: CONDITIONS, not: CONDITIONS, note: str() }, ['all'], { extra: true })),
    signals: arr(anyF(), { minItems: 1 }),
    horizon: anyF(),
    scope: nstr(),
    effect_hooks: HOOK_LIST,
    interface_hooks: HOOK_LIST,
    consequence_refs: arr(nstr(), { minItems: 1 }),
    memory: anyF(),
    repeatability: anyF(),
    variants: arr(anyF()),
    historical_anchor: obj({ year: num(), place: nstr(), fidelity: en(['likely', 'contested', 'counterfactual']), apply_if: CONDITIONS, deviation_note: str(), note: str() }, ['year', 'place', 'fidelity'], { extra: true }),
    sources: SOURCES,
    notes: str(),
  },
  ['id', 'category', 'trigger', 'signals', 'horizon', 'scope', 'effect_hooks', 'consequence_refs', 'memory', 'repeatability', 'variants', 'sources'],
);

const outcome = obj(
  {
    id: nstr(),
    who_orders: arr(anyF(), { minItems: 1 }),
    who_executes: arr(anyF(), { minItems: 1 }),
    who_bears: arr(anyF(), { minItems: 1 }),
    harms: arr(anyF(), { minItems: 1 }),
    magnitude: obj({ value: num(), range: arr(num(), { minItems: 2 }), unit: str(), basis: nstr() }, ['basis'], { extra: true }),
    distribution: union(nstr(), arr(anyF())),
    text_concise: nstr(),
    text_explicit: nstr(),
    mechanism_effects: HOOK_LIST,
    sources: SOURCES,
    contestation: arr(anyF()),
    memory: anyF(),
    accounting: obj({ counted: arr(anyF()), uncounted: arr(anyF()), note: str() }, ['counted', 'uncounted'], { extra: true }),
    notes: str(),
  },
  ['id', 'who_orders', 'who_executes', 'who_bears', 'harms', 'magnitude', 'distribution', 'text_concise', 'text_explicit', 'mechanism_effects', 'sources', 'contestation', 'memory', 'accounting'],
);

// ---------------------------------------------------------------------------
// formation_schema（生成语法候选库；非家族/非配额）
// ---------------------------------------------------------------------------
const formation_schema = obj(
  {
    id: nstr(),
    scope: obj({ allowed_era_bands: arr(en(BANDS_ENUM), { minItems: 1 }), allowed_regions: arr('string') }, ['allowed_era_bands', 'allowed_regions'], { extra: true }),
    origin_cases: arr(anyF(), { minItems: 1 }),
    required_concepts: arr(nstr()),
    appears_if: CONDITIONS,
    cannot_if: CONDITIONS,
    forbidden_contexts: arr(anyF()),
    carrier_roles: NAME_LIST(1),
    institution_types: NAME_LIST(),
    channel_types: NAME_LIST(),
    claim_slots: arr(anyF(), { minItems: 1 }),
    naming_policy: nstr(),
    split_if: CONDITIONS,
    fuse_if: CONDITIONS,
    decline_if: CONDITIONS,
    anachronism_guard: nstr(),
    test_samples: arr(obj({ era_band: en(BANDS_ENUM), region: nstr(), non_europe: bool(), note: str() }, ['era_band', 'region'], { extra: true }), { minItems: 2 }),
    notes: str(),
  },
  [
    'id', 'scope', 'origin_cases', 'required_concepts', 'appears_if', 'cannot_if', 'forbidden_contexts', 'carrier_roles',
    'institution_types', 'channel_types', 'claim_slots', 'naming_policy', 'split_if', 'fuse_if', 'decline_if',
    'anachronism_guard', 'test_samples',
  ],
);

// ---------------------------------------------------------------------------
// term（注册表条目）/ world_mode
// ---------------------------------------------------------------------------
const term = obj(
  {
    term_id: nstr(),
    display_term: nstr(),
    aliases: arr('string'),
    kind: en(['concept', 'institution', 'name', 'technology']),
    misuse_class: en(['A', 'B', 'C']),
    modern_gloss: str(),
    first_plausible_period: FIRST_PLAUSIBLE_PERIOD,
    applicable_regions: arr('string'),
    required_conditions: arr('string'),
    required_carriers_institutions: arr('string'),
    forbidden_contexts: arr('string'),
    replacement_terms: arr('string'),
    translation_chain: arr(obj({ chain_id: nstr(), locale: nstr(), original: nstr(), translated: nstr(), period: obj({ start_year: num(), end_year: num() }, ['start_year'], { extra: true }), carriers: arr(nstr(), { minItems: 1 }), note: str() }, ['chain_id', 'locale', 'original', 'translated', 'period', 'carriers'], { extra: true })),
    evidence_refs: arr(EVIDENCE_ITEM, { minItems: 1 }),
    notes: str(),
  },
  ['term_id', 'display_term', 'misuse_class', 'first_plausible_period', 'applicable_regions', 'required_conditions', 'required_carriers_institutions', 'forbidden_contexts', 'replacement_terms', 'translation_chain', 'evidence_refs'],
);

const world_mode = obj(
  {
    id: en(WORLD_MODES),
    label: nstr(),
    isDefault: bool(),
    recommended: bool(),
    description: nstr(),
    naming_policy: str(),
  },
  ['id', 'label', 'description'],
);

// ---------------------------------------------------------------------------
// W1 扩展对象：F 生产条件/领域量/知识/区域单元、venue、世界网络、世界进程、area_era
// （字段对齐 content-architecture-v81 §2.1/§2.2/§2.6/§2.7；W1 可为空/样例，不要求全量内容）
// ---------------------------------------------------------------------------
const EVIDENCE_TEXT = union(nstr(), evidenceArray(1));

const production_fact = obj(
  {
    id: nstr(),
    region_id: nstr(),
    domain: nstr(),
    aspect: en(['people', 'tools', 'knowledge', 'organization', 'land', 'security', '人', '器', '知', '合', '地', '安']),
    statement: nstr(),
    evidence: EVIDENCE_TEXT,
    magnitude: obj({ value: num(), range: arr(num(), { minItems: 2 }), unit: str(), basis: str(), note: str() }, [], { extra: true }),
    carrier: NAME_LIST(1),
    constraint: str(),
    trend: obj({ direction: en(['improving', 'worsening', 'stable', '改善', '恶化', '持稳']), evidence: nstr(), note: str() }, ['direction', 'evidence'], { extra: true }),
    valid_from: num({ nullable: true }),
    valid_to: num({ nullable: true }),
    sources: SOURCES,
    notes: str(),
  },
  ['id', 'region_id', 'domain', 'aspect', 'statement', 'evidence', 'carrier', 'trend', 'sources'],
);

const knowledge_item = obj(
  {
    id: nstr(),
    domain: nstr(),
    content: union(nstr(), obj({ statement: nstr(), detail: str() }, ['statement'], { extra: true })),
    carriers: NAME_LIST(1),
    transmission_mode: en(['oral', 'manuscript', 'print', 'standard', 'practice', '口传', '抄本', '印刷', '标准', '实践']),
    status: en(['transmitted', 'monopolized', 'suppressed', 'lost', 'revived', '传播', '垄断', '压制', '失传', '复兴']),
    conditions: CONDITIONS,
    sources: SOURCES,
    notes: str(),
  },
  ['id', 'domain', 'content', 'carriers', 'transmission_mode', 'status', 'conditions', 'sources'],
);

const region_cell = obj(
  {
    id: nstr(),
    area: nstr(),
    subregion: nstr(),
    ecology: obj({ terrain: anyF(), climate: anyF(), water: anyF(), soil: anyF(), minerals: anyF(), routes: anyF() }, [], { extra: true }),
    population: obj({ estimate: anyF(), range: anyF(), year: num(), source: anyF(), note: str() }, [], { extra: true }),
    settlements: arr(anyF()),
    production_fact_refs: arr(nstr()),
    carrying_constraints: arr(anyF()),
    network_node_refs: arr('string'),
    neighbor_refs: arr('string'),
    rollup_fields: arr(anyF()),
    notes: str(),
  },
  ['id', 'area', 'subregion', 'ecology', 'production_fact_refs', 'carrying_constraints', 'network_node_refs', 'rollup_fields'],
);

const venue = obj(
  {
    id: nstr(),
    name: nstr(),
    who_enters: union(nstr(), arr(anyF(), { minItems: 1 })),
    procedure: union(nstr(), arr(anyF(), { minItems: 1 })),
    veto_points: arr(anyF()),
    scope: nstr(),
    records_leakage: union(nstr(), obj({ records: anyF(), leakage: anyF() }, [], { extra: true })),
    active_when: CONDITIONS,
    evidence: evidenceArray(1),
    notes: str(),
  },
  ['id', 'name', 'who_enters', 'procedure', 'veto_points', 'scope', 'records_leakage', 'active_when', 'evidence'],
);

const network_node = obj(
  {
    id: nstr(),
    type: nstr(),
    area: nstr(),
    region: nstr(),
    throughput: obj({ goods: anyF(), people: anyF(), ideas: anyF(), knowledge: anyF(), disease: anyF() }, [], { extra: true }),
    controller: union(nstr(), arr(anyF())),
    reachability_visibility: union(nstr(), obj({ reachability: anyF(), visibility: anyF() }, [], { extra: true })),
    active_period: anyF(),
    evidence: evidenceArray(1),
    notes: str(),
  },
  ['id', 'type', 'area', 'region', 'throughput', 'controller', 'reachability_visibility', 'active_period', 'evidence'],
);

const network_edge = obj(
  {
    id: nstr(),
    family: nstr(),
    channel: nstr(),
    from: nstr(),
    to: nstr(),
    carried: obj({ goods: anyF(), people: anyF(), knowledge: anyF(), ideas: anyF(), disease: anyF(), coercion: anyF() }, [], { extra: true }),
    direction: union(nstr(), obj({ forward: anyF(), backward: anyF(), note: str() }, [], { extra: true })),
    travel_time: anyF(),
    tolls: anyF(),
    chokepoints: arr(anyF()),
    controllers: arr(anyF()),
    risks: arr(anyF()),
    active_from: num({ nullable: true }),
    active_to: num({ nullable: true }),
    change_conditions: CONDITIONS,
    variants: arr(anyF()),
    sources: SOURCES,
    notes: str(),
  },
  ['id', 'family', 'channel', 'from', 'to', 'carried', 'direction', 'travel_time', 'controllers', 'risks', 'active_from', 'active_to', 'change_conditions', 'sources'],
);

const world_process = obj(
  {
    id: nstr(),
    scope: nstr(),
    conditions: CONDITIONS,
    stages: arr(anyF(), { minItems: 1 }),
    propagation_rules: union(nstr(), arr(anyF(), { minItems: 1 }), obj({ rule: nstr(), note: str() }, ['rule'], { extra: true })),
    anchor_refs: arr('string'),
    evidence: evidenceArray(1),
    notes: str(),
  },
  ['id', 'scope', 'conditions', 'stages', 'propagation_rules', 'evidence'],
);

const area_era = obj(
  {
    id: nstr(),
    area: nstr(),
    band: en(BANDS_ENUM),
    years: obj({ start: num(), end: num(), start_year: num(), end_year: num() }, [], { extra: true }),
    clock: obj({ years_per_period: en([5, 10, 20, 25, 50, 250]), years_per_generation: num(), node_cadence: int({ min: 1 }) }, ['years_per_period', 'years_per_generation', 'node_cadence'], { extra: true }),
    active_conditions: arr(anyF(), { minItems: 1 }),
    forbidden_concepts: arr('string'),
    positive_examples: arr(anyF(), { minItems: 2 }),
    composite: obj({ is: bool(), note: str(), attested: str(), composite: str() }, ['is', 'note'], { extra: true }),
    transition_conditions: arr(anyF()),
    society_refs: arr('string'),
    thin: obj({ reason: nstr() }, ['reason'], { extra: true }),
    sources: arr(union(nstr(), SOURCE_ENTRY), { minItems: 1 }),
    gaps: arr(anyF()),
    notes: str(),
  },
  ['id', 'area', 'band', 'years', 'clock', 'active_conditions', 'forbidden_concepts', 'positive_examples', 'composite', 'transition_conditions', 'society_refs'],
);

// ---------------------------------------------------------------------------
// W2 扩展对象：channel / policy_clause / obligation / register_entry
// （seat pack 的 objects 校验用；宽松字段——engine 读取结构化执行面，内容层不写固定加成）
// ---------------------------------------------------------------------------
const channel = obj(
  {
    id: nstr(),
    name: nstr(),
    type: nstr(),
    carriers: NAME_LIST(),
    scope: str(),
    status: str(),
    active_when: CONDITIONS,
    evidence: arr(anyF()),
    notes: str(),
  },
  ['id', 'name'],
  { extra: true },
);

/** 在行政策条款（W2）：engine 读 id/clauseId/policyRef/execution/status/enactedYear/program_refs…；宽松允许执行面结构字段 */
const policy_clause = obj(
  {
    id: nstr(),
    clauseId: str(),
    clause_id: str(),
    policyRef: str(),
    policy_ref: str(),
    templateRef: str(),
    template_ref: str(),
    policyTemplateRef: str(),
    execution: anyF(),
    parameters: anyF(),
    rule: anyF(),
    status: anyF(),
    inForce: bool(),
    in_force: bool(),
    enactedYear: num(),
    addedYear: num(),
    proposedBy: anyF(),
    proposed_by: anyF(),
    forum: anyF(),
    executors: arr(anyF()),
    executorsNote: str(),
    payments: anyF(),
    delays: anyF(),
    distortion_directions: arr(anyF()),
    distortion: anyF(),
    program_refs: arr('string'),
    program_ref: anyF(),
    evidence_refs: arr(anyF()),
    evidence: arr(anyF()),
    region_refs: arr('string'),
    text: str(),
    terms: anyF(),
    notes: str(),
  },
  [], // id 或 clauseId 至少其一由 validate.js 的 E-STRUCT-004 检查（engine 两者都认）
  { extra: true },
);

/** 义务（W2）：engine 读 id/obligationId/instance/type/terms/execution/status/addedYear；宽松允许执行面与拖欠字段 */
const obligation = obj(
  {
    id: nstr(),
    obligationId: str(),
    obligation_id: str(),
    instance: str(),
    relationId: str(),
    relation_id: str(),
    type: str(),
    terms: anyF(),
    execution: anyF(),
    parameters: anyF(),
    rule: anyF(),
    status: anyF(),
    addedYear: num(),
    added_year: num(),
    dueYear: num(),
    endYear: num(),
    durationYears: num(),
    executor: anyF(),
    executors: arr(anyF()),
    owedBy: anyF(),
    owed_by: anyF(),
    owedTo: anyF(),
    owed_to: anyF(),
    amount: num(),
    unit: str(),
    consequence: anyF(),
    consequence_refs: arr('string'),
    evidence_refs: arr(anyF()),
    evidence: arr(anyF()),
    sources: arr(anyF()),
    regionId: str(),
    region_id: str(),
    notes: str(),
  },
  [], // id 或 obligationId 至少其一由 validate.js 的 E-STRUCT-004 检查
  { extra: true },
);

/** 领域量初值（W2 registers 数组条目；engine collectRegisters 读 region/register/value/unit） */
const register_entry = obj(
  {
    id: str(),
    region: nstr(),
    regionId: str(),
    register: nstr(),
    value: num(),
    unit: nstr(),
    year: num(),
    source: anyF(),
    basis: str(),
    note: str(),
  },
  ['region', 'register', 'value', 'unit'],
  { extra: true },
);

// ---------------------------------------------------------------------------
// 导出
// ---------------------------------------------------------------------------
const _schemas = {
  tradition, current_idea, program, goal_cluster, policy, relation_instance, actor, institution, seat, dossier,
  era_context, era_band, event, outcome, formation_schema, term, world_mode,
  production_fact, knowledge_item, region_cell, venue, network_node, network_edge, world_process, area_era,
  channel, policy_clause, obligation, register_entry,
};
// 所有顶层对象共有的可选扩展位：
//   notes                     作者备注（不显示）
//   internal_only_quantities  仅内部模拟估计（每项须 internal_only:true + scope + context_justification；见 E-QUANT-004）
//   _extensions               预留给后续 schema 小版本的命名空间对象（不含禁用字段）
//   schema_version            schema 主版本标记
for (const s of Object.values(_schemas)) {
  if (s && s.type === 'object' && s.fields) {
    if (!s.fields.notes) s.fields.notes = str();
    if (!s.fields.internal_only_quantities) s.fields.internal_only_quantities = arr(anyF());
    if (!s.fields._extensions) s.fields._extensions = anyF();
    if (!s.fields.schema_version) s.fields.schema_version = str();
  }
}
export const OBJECT_SCHEMAS = Object.freeze(_schemas);

export const SCHEMA_ALIASES = Object.freeze({
  current: 'current_idea',
  currents: 'current_idea',
  current_idea: 'current_idea',
  'current-idea': 'current_idea',
  tradition: 'tradition',
  traditions: 'tradition',
  program: 'program',
  programs: 'program',
  goal: 'goal_cluster',
  goals: 'goal_cluster',
  goal_cluster: 'goal_cluster',
  'goal-cluster': 'goal_cluster',
  goal_claim: 'goal_cluster',
  policy: 'policy',
  policy_template: 'policy',
  'policy-template': 'policy',
  relation: 'relation_instance',
  relation_instance: 'relation_instance',
  'relation-instance': 'relation_instance',
  actor: 'actor',
  institution: 'institution',
  seat: 'seat',
  dossier: 'dossier',
  era_context: 'era_context',
  'era-context': 'era_context',
  era_band: 'era_band',
  'era-band': 'era_band',
  event: 'event',
  event_template: 'event',
  'event-template': 'event',
  outcome: 'outcome',
  consequence: 'outcome',
  consequence_template: 'outcome',
  h: 'outcome',
  formation_schema: 'formation_schema',
  'formation-schema': 'formation_schema',
  formation: 'formation_schema',
  term: 'term',
  world_mode: 'world_mode',
  production_fact: 'production_fact',
  'production-fact': 'production_fact',
  production: 'production_fact',
  knowledge_item: 'knowledge_item',
  'knowledge-item': 'knowledge_item',
  knowledge: 'knowledge_item',
  region_cell: 'region_cell',
  'region-cell': 'region_cell',
  region: 'region_cell',
  venue: 'venue',
  network_node: 'network_node',
  'network-node': 'network_node',
  network_edge: 'network_edge',
  'network-edge': 'network_edge',
  world_process: 'world_process',
  'world-process': 'world_process',
  area_era: 'area_era',
  'area-era': 'area_era',
  area_era_context: 'area_era',
  channel: 'channel',
  channels: 'channel',
  policy_clause: 'policy_clause',
  'policy-clause': 'policy_clause',
  clause: 'policy_clause',
  clauses: 'policy_clause',
  obligation: 'obligation',
  obligations: 'obligation',
  register_entry: 'register_entry',
  'register-entry': 'register_entry',
  register: 'register_entry',
  registers: 'register_entry',
});

/** 需要当前语境（year/band_id）才能过反时代错置 lint 的对象类型 */
export const CONTEXTUAL_TYPES = Object.freeze(['current_idea', 'program', 'goal_cluster', 'policy', 'event', 'tradition']);
