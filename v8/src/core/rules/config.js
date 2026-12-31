/**
 * W1 规则层配置与公共状态（`state.rules` / `state.counters.rules`）。
 *
 * 说明：W1 是**最低可运行规则骨架**：执行/结算的通用机制、明确写死为“通用占位系数”的
 * 数量关系（可被 ruleConfig 覆盖），不是历史规律、不是平衡、不是制度增益表。
 * 所有数值结果必须由条件/输入推出并写入 tickLog（可解释），不允许按内容 id 硬编码 buff。
 */

import { CoreError } from '../errors.js';

export const RULES_VERSION = 'w2-rules-2';

/** 默认规则配置（通用占位系数；仅同处境模拟用，不显示为读数，不跨文明比较）。 */
export const DEFAULT_RULE_CONFIG = Object.freeze({
  execution: Object.freeze({
    /** 走样时流量按此系数缩放（未在 distortion 中指定 flowFactor 时）。 */
    defaultDistortionFactor: 0.5,
  }),
  settlement: Object.freeze({
    /** 激励对领域量的正向系数（每拍、按份额计）。通用占位，不是史料规律。 */
    kIncentive: 0.02,
    /** 强制/监督成本对领域量的负向系数（每拍、按份额计）。通用占位，不是史料规律。 */
    kCoercion: 0.02,
    /** 结果四舍五入小数位。 */
    round: 2,
  }),
  goals: Object.freeze({
    /** 每个目标条目保留的检验历史条数（最近 N 次）。 */
    maxChecksPerClaim: 8,
  }),
  phi: Object.freeze({
    /** 每期 phi 阶段最多尝试生成的候选思潮数（仅计算预算；不设家族数上限）。 */
    maxCandidatesPerPeriod: 64,
  }),
});

/**
 * 合并规则配置（两层深拷贝；未知键忽略并保留在 extra 中，便于 W2+ 扩展）。
 * @param {any} [overrides]
 */
export function makeRuleConfig(overrides = undefined) {
  /** @type {any} */
  const base = {
    execution: { ...DEFAULT_RULE_CONFIG.execution },
    settlement: { ...DEFAULT_RULE_CONFIG.settlement },
    goals: { ...DEFAULT_RULE_CONFIG.goals },
    phi: { ...DEFAULT_RULE_CONFIG.phi },
  };
  if (overrides && typeof overrides === 'object' && !Array.isArray(overrides)) {
    for (const section of ['execution', 'settlement', 'goals', 'phi']) {
      const v = overrides[section];
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        for (const [k, val] of Object.entries(v)) {
          if (typeof val === 'number' && Number.isFinite(val)) base[section][k] = val;
          else if (typeof val === 'boolean') base[section][k] = val;
        }
      }
    }
    for (const [k, val] of Object.entries(overrides)) {
      if (!['execution', 'settlement', 'goals', 'phi'].includes(k)) base[k] = val;
    }
  }
  return base;
}

/** 空计数骨架。 */
export function emptyRuleCounters() {
  return {
    targets: 0,
    fulfilled: 0,
    unfulfilled: 0,
    delayed: 0,
    distorted: 0,
    expired: 0,
    delinquent: 0,
    defaulted: 0,
    outcomes: 0,
    relationSettlements: 0,
    settlementPeriods: 0,
    currentsBlocked: 0,
    currentsSpawned: 0,
    currentsActivated: 0,
    goalsCreated: 0,
    // W2
    flowApplied: 0,
    flowSkipped: 0,
    phiEvaluations: 0,
    goalChecks: 0,
    goalResultChanges: 0,
    proposals: 0,
    adopted: 0,
    rejected: 0,
    blocked: 0,
  };
}

/**
 * 确保 state 上有 rules 结构（惰性；W0 的 createGame 不调用它，因此 W0 state 形状不变）。
 * @param {any} state
 * @param {any} [configOverrides]
 */
export function ensureRules(state, configOverrides = undefined) {
  if (!state.rules || typeof state.rules !== 'object') {
    state.rules = {
      enabled: false,
      version: RULES_VERSION,
      config: makeRuleConfig(configOverrides),
      notes: {},
      installedAtYear: null,
    };
  } else if (configOverrides !== undefined) {
    state.rules.config = makeRuleConfig({ ...state.rules.config, ...(configOverrides || {}) });
  }
  if (!state.counters) state.counters = {};
  if (!state.counters.rules || typeof state.counters.rules !== 'object') {
    state.counters.rules = emptyRuleCounters();
  } else {
    const base = emptyRuleCounters();
    for (const k of Object.keys(base)) {
      if (typeof state.counters.rules[k] !== 'number') state.counters.rules[k] = 0;
    }
  }
  if (!state.rules.notes || typeof state.rules.notes !== 'object') state.rules.notes = {};
  return state.rules;
}

/** 规则是否对该 state 生效（enableRules 且 state.rules.enabled）。 @param {any} state */
export function rulesActive(state) {
  return !!(state && state.rules && state.rules.enabled === true);
}

/**
 * 一次性说明（同一 key 只写一次 state.log，避免长时段 tick 日志爆炸）。
 * @param {any} state
 * @param {string} key
 * @param {Record<string, unknown>} entry
 * @returns {boolean} 本次是否写入
 */
export function noteOnce(state, key, entry) {
  const rules = ensureRules(state);
  if (rules.notes[key]) return false;
  rules.notes[key] = true;
  state.log.push({
    seq: ++state.counters.seq.log,
    year: state.currentYear,
    kind: 'rule_note',
    ...entry,
  });
  return true;
}

/**
 * 校验/规整 0..1 的比率（越界记 warning 并截断；非数字返回 null）。
 * @param {any} v
 */
export function clampRate(v) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  if (v < 0) return 0;
  if (v > 1) return 1;
  return v;
}

/** 数值四舍五入。 @param {number} v @param {number} digits */
export function roundTo(v, digits = 2) {
  const f = 10 ** digits;
  return Math.round((v + Number.EPSILON) * f) / f;
}

/**
 * 取结构化执行块（policy clause / obligation 通用；不接受数组）。
 * 约定字段名：obj.execution | obj.rule | obj.mechanics | obj.parameters.execution | obj.parameters.rule。
 * @param {any} obj
 */
export function getExecutionSpec(obj) {
  if (!obj || typeof obj !== 'object') return null;
  const candidates = [obj.execution, obj.rule, obj.mechanics, obj.parameters?.execution, obj.parameters?.rule, obj.parameters?.mechanics];
  for (const c of candidates) {
    if (c && typeof c === 'object' && !Array.isArray(c)) return c;
  }
  return null;
}

/** @param {any} v */
export function assertRuleOptions(v, name) {
  if (v === undefined || v === null) return;
  if (typeof v !== 'object' || Array.isArray(v)) throw new CoreError('E_RULE_OPTIONS', `${name} 必须是对象`);
}
