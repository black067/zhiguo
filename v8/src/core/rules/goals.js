/**
 * G 执政目标的期/代检验与改派接口（W2 规则 v2；不硬编码结果、不设分数/正确路线）。
 *
 * `criteria` 每条可为：
 *  - 字符串：视作条件名（resolveCondition：state.conditionTable[name] → 事实 key/statement → flags）；
 *  - 对象：{criterion|text|statement|id?, test|predicate|when|condition|appears_if?: predicate|条件名, met?: boolean}；
 *  - 纯 {criterion, met:true|false} 的显式结果（内容/史评给的证据结论）。
 * 检验规则（全部由证据推出，无“必然兑现/必然失信”）：
 *  - tested = 已解析的 criteria 数（resolved）；unresolved 的不算（不因未解析而判失信）；
 *  - failed>0 且 met==0 → 'broken'（失信）；failed>0 且 met>0 → 'partially_fulfilled'；
 *  - failed==0 且 unresolved==0 且 met==total>0 → 'fulfilled'；只有部分解析且 met>0 → 'partially_fulfilled'；
 *  - tested==0 或仅 met==0 且无 failed → 保持原 test_state（不擅自判失信）。
 *  手工/史评设定的 test_state（reinterpreted/captured 等）在 criteria 全未解析时保持；若 later criteria 解析出结果则以检验为准。
 *
 * 调用时机（由 engine 注册）：
 *  - 每拍 periodSettlement 末尾：runGoalCheckStage(state, {...ctx, phase:'period'})
 *  - 每代 generationCheck：runGoalCheckStage(state, {...ctx, phase:'generation'})（同年同 phase 不重复记 checks）
 * 记录：
 *  - claim.lastCheck = {year, periodIndex, phase, tested, met, failed, unresolved, result, previous}
 *  - claim.checks[] 追加（最多 rules.config.goals.maxChecksPerClaim 条，默认 8）
 *  - claim.test_state 更新为 result；结果变化时 state.log {kind:'goal_check_result'} 与 tickLog {kind:'goal_check', phase, records:[{goalId, result, previous, met, failed, unresolved}]}
 *    首次检验也会记一条 goal_check（result 可为 untested）；之后只有结果变化才记 tickLog。
 * 计数：counters.rules.goalChecks / goalResultChanges。
 * 改派/人工证据：setGoalTestState(state, {goalId, test_state, reason, evidence, by})、reassignGoal(state, {goalId, statement?, criteria?, promise?, horizon?, genealogy?, reason, by})。
 */

import { CoreError } from '../errors.js';
import { resolveCondition } from './conditions.js';
import { ensureRules, rulesActive } from './config.js';

export const GOAL_TEST_STATES_V2 = Object.freeze(['untested', 'partially_fulfilled', 'fulfilled', 'broken', 'reinterpreted', 'captured']);

const ALIAS = Object.freeze({
  未检验: 'untested',
  部分兑现: 'partially_fulfilled',
  部分实现: 'partially_fulfilled',
  已兑现: 'fulfilled',
  兑现: 'fulfilled',
  实现: 'fulfilled',
  失信: 'broken',
  未兑现: 'broken',
  被重新解释: 'reinterpreted',
  被夺: 'captured',
});

/** @param {any} v @returns {string} */
export function normalizeGoalStateValue(v) {
  if (typeof v !== 'string') return 'untested';
  const t = v.trim();
  if (GOAL_TEST_STATES_V2.includes(t)) return t;
  return ALIAS[t] ?? 'untested';
}

/**
 * 在 state.goalClusters 中按 goalId 找 claim。
 * @param {any} state @param {string} goalId
 * @returns {{cluster:any, claim:any}|null}
 */
export function findGoalClaim(state, goalId) {
  for (const cluster of Object.values(state.goalClusters ?? {})) {
    for (const claim of Array.isArray(cluster?.claims) ? cluster.claims : []) {
      if (claim && (claim.goalId === goalId || claim.id === goalId)) return { cluster, claim };
    }
  }
  return null;
}

/**
 * 评估一个 claim 的 criteria（不修改 state）。
 * @param {any} state @param {any} claim
 */
export function evaluateClaimCriteria(state, claim) {
  const criteria = Array.isArray(claim?.criteria) ? claim.criteria : [];
  /** @type {Array<{criterion:any, resolved:boolean, ok:boolean, source?:string}>} */
  const details = [];
  for (const c of criteria) {
    let label = null;
    /** @type {any} */
    let test;
    if (typeof c === 'string') {
      label = c;
      test = c;
    } else if (c && typeof c === 'object' && !Array.isArray(c)) {
      label = c.criterion ?? c.text ?? c.statement ?? c.id ?? c.name ?? null;
      if (c.test !== undefined) test = c.test;
      else if (c.predicate !== undefined) test = c.predicate;
      else if (c.when !== undefined) test = c.when;
      else if (c.condition !== undefined) test = c.condition;
      else if (c.appears_if !== undefined) test = c.appears_if;
      else if (typeof c.met === 'boolean') test = c.met;
      else test = null;
    } else {
      continue;
    }
    if (test === null || test === undefined) {
      details.push({ criterion: label, resolved: false, ok: false });
      continue;
    }
    const r = resolveCondition(state, test);
    details.push({ criterion: label, resolved: r.resolved, ok: r.ok, source: r.source });
  }
  const tested = details.filter((d) => d.resolved).length;
  const met = details.filter((d) => d.resolved && d.ok).length;
  const failed = details.filter((d) => d.resolved && !d.ok).length;
  const unresolved = details.filter((d) => !d.resolved).length;
  return { criteria: details, tested, met, failed, unresolved, total: details.length };
}

/**
 * 由 criteria 检验结果推出 test_state（纯函数；不硬编码结果）。
 * @param {string} previous @param {{tested:number, met:number, failed:number, unresolved:number, total:number}} e
 */
export function deriveGoalState(previous, e) {
  if (e.tested <= 0) return previous;
  if (e.failed > 0 && e.met === 0) return 'broken';
  if (e.failed > 0 && e.met > 0) return 'partially_fulfilled';
  if (e.failed === 0 && e.unresolved === 0 && e.total > 0 && e.met === e.total) return 'fulfilled';
  if (e.met > 0) return 'partially_fulfilled';
  return previous;
}

/**
 * 目标检验阶段（在 periodSettlement / generationCheck 末尾调用；也可直接调用）。
 * @param {any} state
 * @param {{phase?:'period'|'generation'}} [ctx]
 */
export function runGoalCheckStage(state, ctx = {}) {
  if (!rulesActive(state)) return false; // 钩子信号：规则未启用 → ran:false
  const rules = ensureRules(state);
  const phase = ctx && ctx.phase === 'generation' ? 'generation' : 'period';
  const year = state.currentYear;
  const counters = state.counters.rules;
  const maxChecks = typeof rules.config.goals?.maxChecksPerClaim === 'number' ? rules.config.goals.maxChecksPerClaim : 8;
  /** @type {any[]} */
  const records = [];
  for (const cluster of Object.values(state.goalClusters ?? {})) {
    for (const claim of Array.isArray(cluster?.claims) ? cluster.claims : []) {
      if (!claim || typeof claim !== 'object') continue;
      const goalId = claim.goalId ?? claim.id;
      if (typeof goalId !== 'string' || goalId.length === 0) continue;
      counters.goalChecks += 1;
      const previous = claim.test_state ?? 'untested';
      const e = evaluateClaimCriteria(state, claim);
      const next = deriveGoalState(previous, e);
      claim.lastCheck = {
        year,
        periodIndex: state.time.periodIndex,
        phase,
        tested: e.tested,
        met: e.met,
        failed: e.failed,
        unresolved: e.unresolved,
        result: next,
        previous,
      };
      const prior = Array.isArray(claim.checks) ? claim.checks : [];
      const last = prior[prior.length - 1];
      if (!(last && last.year === year && last.phase === phase)) {
        prior.push({ year, periodIndex: state.time.periodIndex, phase, tested: e.tested, met: e.met, failed: e.failed, unresolved: e.unresolved, result: next });
        claim.checks = prior.slice(-maxChecks);
      }
      const changed = next !== previous;
      if (changed) {
        claim.test_state = next;
        counters.goalResultChanges += 1;
        state.log.push({
          seq: ++state.counters.seq.log,
          year,
          kind: 'goal_check_result',
          goalId,
          previous,
          result: next,
          met: e.met,
          failed: e.failed,
          unresolved: e.unresolved,
          phase,
        });
      }
      // tickLog：首次检验或结果变化时记录（避免每期重复刷同结果）
      if (changed || claim.lastLoggedResult === undefined) {
        claim.lastLoggedResult = next;
        records.push({ goalId, result: next, previous, met: e.met, failed: e.failed, unresolved: e.unresolved });
      }
    }
  }
  if (records.length > 0) {
    state.tickLog.push({ seq: ++state.counters.seq.tick, year, kind: 'goal_check', phase, periodIndex: state.time.periodIndex, records });
  }
}

/**
 * 手工/证据设定 test_state（如史评以证据判“被夺/被重新解释/失信”；不是分数）。
 * @param {any} state
 * @param {{goalId:string, test_state:string, reason?:string, evidence?:any[], by?:string}} params
 */
export function setGoalTestState(state, params = /** @type {any} */ ({})) {
  ensureRules(state);
  const goalId = params.goalId;
  if (typeof goalId !== 'string' || goalId.length === 0) return { ok: false, status: 'invalid', code: 'E_GOAL_ID', message: 'goalId 必填' };
  const found = findGoalClaim(state, goalId);
  if (!found) return { ok: false, status: 'not_found', id: goalId };
  const raw = params.test_state;
  if (typeof raw !== 'string' || !(GOAL_TEST_STATES_V2.includes(raw) || ALIAS[raw])) {
    return { ok: false, status: 'invalid', code: 'E_GOAL_STATE', message: `test_state 必须是 ${GOAL_TEST_STATES_V2.join('/')} 之一（或中文别名）`, allowed: GOAL_TEST_STATES_V2 };
  }
  const next = normalizeGoalStateValue(raw);
  const previous = found.claim.test_state ?? 'untested';
  found.claim.test_state = next;
  found.claim.lastLoggedResult = next;
  const prior = Array.isArray(found.claim.checks) ? found.claim.checks : [];
  prior.push({ year: state.currentYear, periodIndex: state.time.periodIndex, phase: 'manual', result: next, previous, reason: params.reason ?? null, by: params.by ?? null });
  const maxChecks = ensureRules(state).config.goals?.maxChecksPerClaim ?? 8;
  found.claim.checks = prior.slice(-maxChecks);
  if (next !== previous) state.counters.rules.goalResultChanges += 1;
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'goal_test_state_set', goalId, previous, result: next, reason: params.reason ?? null, by: params.by ?? null, evidence: Array.isArray(params.evidence) ? params.evidence : [] });
  return { ok: true, status: 'set', id: goalId, previous, result: next };
}

/**
 * 改派/改弦：改目标的表述/判准/承诺/期限（可改 genealogy 的支持/外部压力字段；program_refs 链保持或显式替换）。
 * 不改 test_state（下一期检验会按新 criteria 重新评估）；留 claim.revisions[] 历史。
 * @param {any} state
 * @param {{goalId:string, statement?:string, promise?:string, criteria?:any[], horizon?:any, genealogy?:any, reason?:string, by?:string}} params
 */
export function reassignGoal(state, params = /** @type {any} */ ({})) {
  ensureRules(state);
  const goalId = params.goalId;
  if (typeof goalId !== 'string' || goalId.length === 0) return { ok: false, status: 'invalid', code: 'E_GOAL_ID', message: 'goalId 必填' };
  const found = findGoalClaim(state, goalId);
  if (!found) return { ok: false, status: 'not_found', id: goalId };
  const claim = found.claim;
  const before = { statement: claim.statement ?? null, promise: claim.promise ?? null, criteria: Array.isArray(claim.criteria) ? claim.criteria : [], horizon: claim.horizon ?? null };
  let touched = false;
  if (typeof params.statement === 'string' && params.statement.length > 0) {
    claim.statement = params.statement;
    touched = true;
  }
  if (params.promise !== undefined) {
    claim.promise = params.promise;
    touched = true;
  }
  if (Array.isArray(params.criteria)) {
    claim.criteria = [...params.criteria];
    touched = true;
  }
  if (params.horizon !== undefined) {
    claim.horizon = params.horizon;
    touched = true;
  }
  if (params.genealogy && typeof params.genealogy === 'object') {
    const g = params.genealogy;
    if (Array.isArray(g.program_refs)) {
      if (g.program_refs.length === 0 && claim.genealogy && Array.isArray(claim.genealogy.program_refs) && claim.genealogy.program_refs.length > 0) {
        // 保留 program_refs 链：空数组不允许清空已建立的谱系（改派须显式给新链）
      } else {
        claim.genealogy = claim.genealogy ?? {};
        claim.genealogy.program_refs = [...g.program_refs];
      }
      touched = true;
    }
    for (const k of ['current_refs', 'tradition_refs', 'coalition_interests', 'external_pressures', 'path_dependencies']) {
      if (Array.isArray(g[k])) {
        claim.genealogy = claim.genealogy ?? {};
        claim.genealogy[k] = [...g[k]];
        touched = true;
      }
    }
  }
  if (!touched) return { ok: false, status: 'invalid', code: 'E_GOAL_NO_CHANGE', message: '未提供可改派字段（statement/promise/criteria/horizon/genealogy）' };
  const after = { statement: claim.statement ?? null, promise: claim.promise ?? null, criteria: Array.isArray(claim.criteria) ? claim.criteria : [], horizon: claim.horizon ?? null };
  const revisions = Array.isArray(claim.revisions) ? claim.revisions : [];
  revisions.push({ year: state.currentYear, by: params.by ?? null, reason: params.reason ?? null, before, after });
  claim.revisions = revisions.slice(-8);
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'goal_reassigned', goalId, reason: params.reason ?? null, by: params.by ?? null });
  return { ok: true, status: 'reassigned', id: goalId, before, after };
}

/** 设置/覆盖条件表条目（内容/事件/证据驱动；不是分数）。 @param {any} state @param {string} name @param {any} value */
export function setCondition(state, name, value) {
  if (typeof name !== 'string' || name.length === 0) throw new CoreError('E_CONDITION_INVALID', 'setCondition 需要非空 name');
  if (!state.conditionTable || typeof state.conditionTable !== 'object') state.conditionTable = {};
  state.conditionTable[name] = value;
  return { ok: true, name, value };
}

/** 批量设置条件表。 @param {any} state @param {Record<string, any>} table */
export function setConditions(state, table) {
  if (!table || typeof table !== 'object') throw new CoreError('E_CONDITION_INVALID', 'setConditions 需要对象');
  if (!state.conditionTable || typeof state.conditionTable !== 'object') state.conditionTable = {};
  Object.assign(state.conditionTable, table);
  return { ok: true, count: Object.keys(table).length };
}
