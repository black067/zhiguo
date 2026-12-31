// 类型化效果钩子 ID 白名单（systems-design-v81 附录 F.1 + G.2 最终 ID 表）。
// 内容层只声明 hook + 条件/证据/延迟/参数语义；数值/份额/义务计算由内核按关系与执行结算。
export const HOOK_IDS = Object.freeze([
  'change_register',
  'add_fact', 'remove_fact',
  'add_obligation', 'modify_relation_field',
  'add_actor', 'remove_actor', 'create_institution', 'add_channel',
  'spawn_current', 'propagate_tradition',
  'open_route', 'close_route', 'migrate_population',
  'add_program', 'update_program', 'dissolve_program', 'link_program_goal',
  'add_goal_claim', 'interpret_goal', 'deviate_goal',
  'add_policy_clause', 'revoke_policy_clause',
  'add_coalition', 'exit_coalition', 'modify_acknowledgement',
  'create_node', 'trigger_event', 'emit_consequence',
  'set_era_context', 'set_flag',
]);

export const HOOK_ID_SET = new Set(HOOK_IDS);

/** 明确禁用的“数值效果/解锁”类钩子（出现即 E-QUANT-001 / E-STAGE-001） */
export const FORBIDDEN_HOOK_IDS = Object.freeze([
  'add_numeric_effect', 'set_numeric_effect', 'apply_bonus', 'add_bonus',
  'set_support', 'set_organization_score', 'set_organization', 'set_stability',
  'unlock', 'unlock_content', 'set_tier', 'advance_tier', 'add_support_score',
  'set_development_level', 'set_progress',
]);

/** 各钩子的最小参数语义（W0 只查最关键的几项；完整参数 schema 由内容/内核共同在 W1+ 冻结） */
export const HOOK_MIN_PARAMS = Object.freeze({
  change_register: ['unit'],          // 只改单位/条件明确的领域量
  spawn_current: ['evidence_refs'],   // 必须过 can_generate_current；证据必填
  add_program: ['evidence_refs'],     // 须条件/证据/emic 名/来源
  add_goal_claim: ['program_refs'],   // 用 program_ref 或 program_refs[]
  emit_consequence: ['consequence_ref'],
  set_flag: ['flag'],                 // 仅注册的局部状态，非通用分数
});

/** 参数里绝不允许出现的数值/量表键（深层扫描见 validate.js） */
export const HOOK_FORBIDDEN_PARAM_KEYS = Object.freeze([
  'effects', 'numeric_effects', 'support_score', 'organization_score', 'tier', 'unlock',
  'unlocks', 'bonus', 'modifier', 'modifiers', 'support', 'support_delta',
  'organization_delta', 'score', 'rating', 'rank', 'level', 'progress',
]);
