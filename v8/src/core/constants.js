/**
 * 内核常量（W0 冻结的骨架口径，对齐 world-scope-v81 / systems-design-v81 附录 G.1）。
 *
 * 注意：canonical 数据（v8/src/content/canonical/index.js）是号表的唯一权威；
 * 这里的 ERA_BANDS / ENTRY_PERIODS / WORLD_MODE_IDS 是**内建兜底**（数值与终稿一致），
 * 仅在 canonical 尚未提供可解析的对应数据时使用。canonical 提供时以 canonical 为准。
 */

export const STATE_FORMAT = 'zhiguo-game-state';
export const SAVE_FORMAT = 'zhiguo-save';
export const STATE_SCHEMA_VERSION = 1;
export const SAVE_FORMAT_VERSION = 1;
export const ENGINE_VERSION = '0.1.0-w0';

/** 主盘起点（约前 10000）。年份用天文纪年：负数 = 公元前。 */
export const WORLD_START_YEAR = -10000;
/** 主盘终年（工业—帝国门槛，完整游戏主盘终点）。 */
export const MAIN_END_YEAR = 1900;
/** 20 世纪扩展包终点（同一世界/系统/史评；需显式开启 centuryExtension）。 */
export const EXTENSION_END_YEAR = 2000;
/** “代”约 25–30 年；W0 固定为 30 年，从世界起点对齐（仅作结构检查的节拍）。 */
export const GENERATION_YEARS = 30;
/** 20 世纪扩展档内起点（1914/1945 只作包内节点，W1+ 内容；W0 不建节点）。 */
export const EXTENSION_PACK_START_YEAR = 1914;
/** 引擎最小记账步长：1 年。 */
export const MIN_TIME_STEP_YEARS = 1;

/**
 * 6 个年代档：只作日历、拍长与情境库标签，不是等级/解锁/进度。
 * @type {ReadonlyArray<{id:string,name:string,startYear:number,endYear:number,periodYears:number}>}
 */
export const ERA_BANDS = Object.freeze([
  Object.freeze({ id: 'B0', name: '深时', startYear: -10000, endYear: -3500, periodYears: 250 }),
  Object.freeze({ id: 'B1', name: '早期国家', startYear: -3500, endYear: -1200, periodYears: 50 }),
  Object.freeze({ id: 'B2', name: '铁器—古典', startYear: -1200, endYear: 500, periodYears: 25 }),
  Object.freeze({ id: 'B3', name: '后古典—区域整合', startYear: 500, endYear: 1450, periodYears: 20 }),
  Object.freeze({ id: 'B4', name: '跨洋连接', startYear: 1450, endYear: 1750, periodYears: 10 }),
  Object.freeze({ id: 'B5', name: '工业—帝国门槛', startYear: 1750, endYear: 1900, periodYears: 5 }),
]);

/**
 * 20 世纪扩展包年代档（仅 centuryExtension=true 时追加在 bands 末尾）。
 * 连续覆盖 1900–2000；名义拍长 5 年。1914/1945 仅为包内节点，W0 不落节点内容。
 */
export const EXTENSION_BAND = Object.freeze({
  id: 'EXT20',
  name: '20 世纪（完整设计扩展包）',
  startYear: 1900,
  endYear: 2000,
  periodYears: 5,
  extension: true,
});

/**
 * 10 个入局年段 E0–E9（anchor year；席位自带实际入局年，实际起始年＝席位入局年）。
 * @type {ReadonlyArray<{id:string,index:number,year:number}>}
 */
export const ENTRY_PERIODS = Object.freeze([
  Object.freeze({ id: 'E0', index: 0, year: -10000 }),
  Object.freeze({ id: 'E1', index: 1, year: -3500 }),
  Object.freeze({ id: 'E2', index: 2, year: -1200 }),
  Object.freeze({ id: 'E3', index: 3, year: -500 }),
  Object.freeze({ id: 'E4', index: 4, year: 500 }),
  Object.freeze({ id: 'E5', index: 5, year: 1000 }),
  Object.freeze({ id: 'E6', index: 6, year: 1200 }),
  Object.freeze({ id: 'E7', index: 7, year: 1450 }),
  Object.freeze({ id: 'E8', index: 8, year: 1750 }),
  Object.freeze({ id: 'E9', index: 9, year: 1800 }),
]);

/** world_mode 三案（用户 Q4：真实为主干＋明确标注复合处境；schema 可切）。 */
export const WORLD_MODES = Object.freeze([
  Object.freeze({
    id: 'historical_mixed',
    label: '历史为主干＋明确标注复合处境',
    default: true,
    recommended: true,
    note: '真实地球历史与历史名称为主干；史料稀薄/无国家/局部处用明确标注的“复合处境”补足。',
  }),
  Object.freeze({
    id: 'fictional_composite',
    label: '虚构复合',
    default: false,
    recommended: false,
    note: '以虚构复合政体/社会承载；不冒充真实历史名称。',
  }),
  Object.freeze({
    id: 'strict_real',
    label: '严格真实（不留复合）',
    default: false,
    recommended: false,
    note: '只用可考真实名称与史实；史料稀薄处不补复合内容（覆盖缺口如实标注）。',
  }),
]);
export const WORLD_MODE_IDS = Object.freeze(WORLD_MODES.map((m) => m.id));
export const DEFAULT_WORLD_MODE = 'historical_mixed';

/** 未指定 seed 时的固定默认种子（保证可复现；UI 想随机可显式传 seed）。 */
export const DEFAULT_SEED = 20261231;

/**
 * 年度 tick 的固定阶段顺序（W0 只固定顺序与日志；规则在 W1+ 通过 registerTickHooks 接入）：
 *  flow（结构流量：人口/生产条件/领域量等结构更新）
 *  events（事件层：可掷骰；条件概率/前兆/短事件窗）
 *  phi（观念层 φ：传统/当下思潮生成闸门与合法性账）
 *  execution（执行层：在行政策条款/义务/承担者/执行走样）
 * 之后（若跨拍界）periodSettlement：关系份额唯一结算；
 * 之后（若跨代界）generationCheck：结构检查。
 * 结构阶段（flow/phi/execution/periodSettlement/generationCheck）不得掷骰。
 */
export const TICK_STAGES = Object.freeze(['flow', 'events', 'phi', 'execution']);
export const BOUNDARY_STAGES = Object.freeze(['periodSettlement', 'generationCheck']);

/**
 * 类型化效果钩子白名单 = 附录 F.1 + G.2 最终 ID（内核只执行注册的钩子，不执行内容自带代码）。
 * 数值/份额/义务由引擎按条件/延迟/走样结算；内容只声明“改什么”。
 */
export const HOOK_IDS = Object.freeze([
  'change_register',
  'add_fact',
  'remove_fact',
  'add_obligation',
  'modify_relation_field',
  'add_actor',
  'remove_actor',
  'create_institution',
  'add_channel',
  'spawn_current',
  'propagate_tradition',
  'open_route',
  'close_route',
  'migrate_population',
  'add_program',
  'update_program',
  'dissolve_program',
  'link_program_goal',
  'add_goal_claim',
  'interpret_goal',
  'deviate_goal',
  'add_policy_clause',
  'revoke_policy_clause',
  'add_coalition',
  'exit_coalition',
  'modify_acknowledgement',
  'create_node',
  'trigger_event',
  'emit_consequence',
  'set_era_context',
  'set_flag',
]);

/** 设计明令禁用的“数值效果/量表”类钩子名（内容层出现即拒）。 */
export const FORBIDDEN_HOOK_IDS = Object.freeze([
  'add_numeric_effect',
  'set_support',
  'set_support_score',
  'set_organization_score',
  'set_development_level',
  'add_tier',
  'unlock',
  'add_fixed_bonus',
  'modify_legitimacy_score',
]);

/** 已实现结构记账的钩子；其余白名单钩子 W0 记为 deferred（规则型，W1+）。 */
export const IMPLEMENTED_HOOK_IDS = Object.freeze([
  'change_register',
  'add_fact',
  'remove_fact',
  'add_obligation',
  'add_actor',
  'remove_actor',
  'create_institution',
  'add_channel',
  'add_program',
  'dissolve_program',
  'link_program_goal',
  'add_goal_claim',
  'interpret_goal',
  'deviate_goal',
  'add_policy_clause',
  'revoke_policy_clause',
  'add_coalition',
  'exit_coalition',
  'modify_acknowledgement',
  'create_node',
  'trigger_event',
  'emit_consequence',
  'set_flag',
]);

/** 谓词种类（W0 已实现子集；完整谓词族见附录 B.5.3，W1+ 扩充）。 */
export const PREDICATE_KINDS = Object.freeze([
  'and',
  'or',
  'not',
  'year',
  'band',
  'entry_period',
  'world_mode',
  'flag',
  'fact',
  'quantity',
  'has',
  'relation_present',
  'relation_field',
  'obligation',
  'actor_position',
  'program_active',
  'program_backed_by',
  'goal_program_refs',
  'current_active',
  'tradition',
  'acknowledged_by',
  'exists',
]);

/** program 的“活跃”状态集合（设计：emergent/organized/co-opted/suppressed/faded/revived）。 */
export const PROGRAM_ACTIVE_STATUSES = Object.freeze(['emergent', 'organized', 'revived']);
export const PROGRAM_STATUSES = Object.freeze(['emergent', 'organized', 'co-opted', 'suppressed', 'faded', 'revived']);

/** 目标检验状态（设计：未检验/部分兑现/失信/被重新解释/被夺）。 */
export const GOAL_TEST_STATES = Object.freeze(['untested', 'partially_fulfilled', 'broken', 'reinterpreted', 'captured']);

/** LOD 四层（同本体；AI 同谓词/同规则/无隐藏加成）。 */
export const LOD_LEVELS = Object.freeze([
  Object.freeze({ id: 'L0', name: '世界体系/全球', scope: '洲/气候生态带/主干网络/全球场与传播队列，不逐政体' }),
  Object.freeze({ id: 'L1', name: '大区/政体聚合', scope: '60–80 个聚合实体：人口队列/领域量合计/关系与思潮摘要' }),
  Object.freeze({ id: 'L2', name: '活跃政体/区域（详细）', scope: '3–8 个：生产条件事实/关系实例/联盟/当下思潮全字段/政策执行' }),
  Object.freeze({ id: 'L3', name: '焦点/地方', scope: '玩家处境、节点现场、具体人物/组织者/事件/H/证据（按需）' }),
]);

/**
 * LOD 预算（设计目标，仅运行/呈现预算，不是历史规则）：
 * L2 同时 3–8 个详细政体（含玩家）；L1 约 60–80 个聚合实体；玩家政体固定 L2。
 * W0 只做列表占位与上限校验，不强制下限（W0 没有内容实体）。
 */
export const LOD_LIMITS = Object.freeze({
  l2Min: 3,
  l2Max: 8,
  l2MinEnforced: false,
  l1Min: 60,
  l1Max: 80,
  l1MinEnforced: false,
});

/** 状态的集合字段（全部为普通对象/数组，可 JSON 序列化；不用 Map/Set）。 */
export const STATE_COLLECTIONS = Object.freeze([
  'areas',
  'subregions',
  'facts',
  'registers',
  'features',
  'actors',
  'relations',
  'institutions',
  'venues',
  'channels',
  'traditions',
  'currents',
  'programs',
  'goalClusters',
  'policies',
  'obligations',
  'outcomes',
  'events',
  'nodes',
  'networks',
  'acknowledgements',
  'coalitions',
]);

/** 明确说明 W0 边界的版本说明（写入 state.meta.notes 与 W0-engine.md）。 */
export const W0_SCOPE_NOTE =
  'W0 内核骨架：只含状态模型/确定性 RNG/时钟与 tick 顺序/类型化谓词与效果钩子接口/存档往返/LOD 占位。' +
  '六环完整规则、数值、平衡、AI、120 席内容均未实现（W1+）。';
