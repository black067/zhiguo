// schema 字段构造器与共享子结构（W0）。
// 约定：对象 spec = { type:'object', fields:{...}, required:[...], extra?:true }。
// extra:true 仅用于证据/来源/钩子参数等“作者可扩展但结构宽松”的记录；顶层内容对象一律严格（未知字段报 E-STRUCT-001）。

export const str = (o = {}) => ({ type: 'string', ...o });
export const nstr = (o = {}) => ({ type: 'string', nonEmpty: true, ...o });
export const num = (o = {}) => ({ type: 'number', ...o });
export const int = (o = {}) => ({ type: 'integer', ...o });
export const bool = (o = {}) => ({ type: 'boolean', ...o });
export const anyF = (o = {}) => ({ type: 'any', ...o });
export const en = (values, o = {}) => ({ type: 'enum', values: [...values], ...o });
export const arr = (of = 'any', o = {}) => ({ type: 'array', of, ...o });
export const nstrArr = (o = {}) => arr(nstr(), o);
export const obj = (fields, required = [], o = {}) => ({ type: 'object', fields, required, ...o });
export const union = (...of) => ({ type: 'union', of });
export const nullable = (spec) => ({ ...spec, nullable: true });

export const EVIDENCE_STATUS = ['attested', 'debated', 'inferred', 'composite', 'fictional-fixture'];
export const SOURCE_TYPES = ['primary', 'secondary', 'archaeology', 'linguistic', 'oral', 'research', 'other'];
export const SOURCE_CONFIDENCE = ['high', 'medium', 'low', 'contested', 'composite'];
export const COMPOSITE_MARK_TYPES = ['composite', 'mixed', 'none'];
export const REACHABILITY_RARITY = ['common', 'rare', 'high_threshold', 'counterfactual', 'never'];
export const TEST_STATES = ['untested', 'partly_fulfilled', 'broken_trust', 'reinterpreted', 'seized', '未检验', '部分兑现', '失信', '被重新解释', '被夺'];
export const PROGRAM_STATUS = ['emergent', 'organized', 'co-opted', 'suppressed', 'faded', 'revived'];
export const POLICY_DOMAINS = ['property', 'labour', 'obligation', 'tax_corvee', 'education', 'religion', 'military', 'trade', 'land', 'membership', 'knowledge', 'foreign', 'money_credit', 'infrastructure'];
export const VISIBILITY = ['public', 'court', 'rumor', 'secret'];
export const ARCHETYPES = ['ruling_coalition', 'intermediary_executor', 'producer', 'subordinated_excluded', 'idea_knowledge_actor'];
export const WORLD_MODES = ['historical_mixed', 'fictional_composite', 'strict_real'];
export const RECORDED_BY = arr(union(nstr(), obj({ who: nstr(), perspective: str(), note: str() }, ['who'], { extra: true })));

/** 来源账目（宽松字段；至少 id+label） */
export const SOURCE_ENTRY = obj(
  {
    id: nstr(),
    source_id: str(),
    label: nstr(),
    type: str(),
    url: str(),
    doi: str(),
    isbn: str(),
    access: str(),
    language: str(),
    reliability: str(),
    note: str(),
    used_for: arr('string'),
    recorded_by: arr('string'),
    silences: arr('any'),
    verified_by: str(),
    verified_at: str(),
  },
  ['label'],
  { extra: true },
);
export const SOURCES = arr(union(nstr(), SOURCE_ENTRY), { minItems: 1 });

/** 证据条目：字符串 id 或对象（id + statement 必填；evidence_status 若给须合法） */
export const EVIDENCE_ITEM = union(nstr(), obj(
  {
    id: nstr(),
    label: nstr(),
    statement: str(),
    status: en(EVIDENCE_STATUS),
    evidence_status: en(EVIDENCE_STATUS),
    source_refs: arr('string'),
    sources: arr('any'),
    date: str(),
    place: str(),
    kind: str(),
    reliability: str(),
    perspective: str(),
    detail: str(),
    uncertain: str(),
    note: str(),
  },
  ['id'],
  { extra: true },
));
export const evidenceArray = (minItems = 1) => arr(EVIDENCE_ITEM, { minItems });

export const REF = nstr();
export const REFS = arr(nstr());

/** 条件/谓词条目：字符串事实键，或 {fact, ...} 对象（宽松） */
export const CONDITION_ITEM = union(nstr(), obj({ fact: nstr(), key: str(), op: str(), value: anyF(), note: str() }, [], { extra: true }));
export const CONDITIONS = arr(CONDITION_ITEM);

/** 来源陈述 provenance：period + region 必填 */
export const PROVENANCE = obj(
  {
    period: nstr(),
    era_band: str(),
    year_start: num(),
    year_end: num(),
    region: nstr(),
    note: str(),
  },
  ['period', 'region'],
);

/** 术语首见期：start_year 可空（A 类绝对误用无正当适用期） */
export const FIRST_PLAUSIBLE_PERIOD = obj(
  {
    start_year: { type: 'number', nullable: true },
    label: nstr(),
    region: str(),
  },
  ['start_year', 'label'],
);

export const REACHABILITY = obj(
  {
    rarity: en(REACHABILITY_RARITY),
    basis: nstr(),
    path: str(),
    seat_refs: arr('string'),
    year_window: arr(num()),
    note: str(),
  },
  ['rarity', 'basis'],
  { extra: true },
);

/** 复合标记：kind/mark/type 三选一（composite|mixed|none）+ 理由 */
export const COMPOSITE_MARK = obj(
  {
    type: en(COMPOSITE_MARK_TYPES),
    kind: en(COMPOSITE_MARK_TYPES),
    mark: en(COMPOSITE_MARK_TYPES),
    reason: nstr(),
    attested_part: str(),
    composite_part: str(),
    note: str(),
  },
  ['reason'],
  { extra: true },
);

export const HOOK_ITEM = union(
  nstr(),
  obj({ hook: nstr(), params: anyF(), note: str() }, ['hook'], { extra: true }),
);
export const HOOK_LIST = arr(HOOK_ITEM);

export const SEAT_REF = nstr();
export const TERM_REF = nstr();
