/**
 * W3 目标动作接口（可选供 UI）：在 W1/W2 的 interpretGoal/deviateGoal/reassignGoal 之上包一层“真实可否 + 原因 + 代价字段”。
 *
 * - listGoalActions(state) → {ok, status:'available'|'not_available', reason?, ended, count, goals:[...]}
 *   每个 goal：{goalId, clusterId, statement, promise, horizon, test_state, criteria:{met,failed,unresolved,tested,total,details},
 *     program_refs, supporters, payers, opponents, deviationCost, costAvailable, interpretations, deviations, revisions,
 *     actions:{interpret:{available,requires,reasons}, deviate:{available,requires,reasons,costAvailable,cost}, reassign:{available,requires,reasons}}}
 *   reasons 是真实不可做原因（'seat_ended' / 'already_broken'）；无 goalClusters/goals → status 'not_available' + reason（不臆造）。
 * - interpretGoalAction(state, {goalId, reading, by?, tradition_refs?, current_refs?, evidence?})
 *     → {ok, status:'interpreted'|'not_available'|'invalid', goalId, test_state, interpretation, interpretations, criteria?, program_refs?, reasons?, code?, message?}
 *     调用 W1 interpretGoal（test_state='reinterpreted'，留 interpretations[] 与 log）；reading 必填。
 * - deviateGoalAction(state, {goalId, reason, by?, evidence?})
 *     → {ok, status:'deviated'|'not_available'|'invalid', goalId, test_state:'broken', deviation, deviation_cost, costAvailable, deviations, reasons?, code?, message?}
 *     调用 W1 deviateGoal（test_state='broken'，留 deviations[] 与 log）；reason 必填；已 broken → not_available 'already_broken'；代价字段仅回传内容给的
 *     `deviation_cost`（不自动结算数值；内容未给则 costAvailable=false 并明说，不臆造）。
 * - 改派（改表述/判准/承诺/期限/谱系）直接用 `reassignGoal(state, {...})`（W2，已导出；保 program_refs 链）。
 * - 席位已结束（state.ending.declared）→ actions 不可用 / 动作返回 not_available 'seat_ended'。
 */

import { ensureRules } from './config.js';
import { findGoalClaim, evaluateClaimCriteria, reassignGoal } from './goals.js';
import { interpretGoal, deviateGoal } from './currents.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const ended = (state) => !!(state && state.ending && state.ending.declared === true);

/**
 * 列出当前目标簇各 claim 的状态与可做动作（只读）。
 * @param {any} state
 */
export function listGoalActions(state) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'not_available', reason: 'invalid_state', ended: false, count: 0, goals: [] };
  const clusters = state.goalClusters && typeof state.goalClusters === 'object' ? Object.values(state.goalClusters) : [];
  const pairs = [];
  for (const cluster of clusters) for (const claim of arr(cluster?.claims)) if (claim && typeof claim === 'object') pairs.push({ cluster, claim });
  const isEnded = ended(state);
  if (clusters.length === 0) return { ok: false, status: 'not_available', reason: 'no_goal_clusters', ended: isEnded, count: 0, goals: [] };
  if (pairs.length === 0) return { ok: false, status: 'not_available', reason: 'no_goal_claims', ended: isEnded, count: 0, goals: [] };
  const goals = pairs.map(({ cluster, claim }) => {
    const e = evaluateClaimCriteria(state, claim);
    const broken = claim.test_state === 'broken';
    const cost = claim.deviation_cost && typeof claim.deviation_cost === 'object' && Object.keys(claim.deviation_cost).length > 0 ? claim.deviation_cost : null;
    const costAvailable = cost !== null;
    const endReasons = isEnded ? ['seat_ended'] : [];
    return {
      goalId: claim.goalId ?? claim.id ?? null,
      clusterId: claim.clusterId ?? cluster.id ?? null,
      statement: claim.statement ?? null,
      promise: claim.promise ?? null,
      horizon: claim.horizon ?? null,
      test_state: claim.test_state ?? 'untested',
      criteria: { met: e.met, failed: e.failed, unresolved: e.unresolved, tested: e.tested, total: e.total, details: e.criteria },
      program_refs: arr(claim.genealogy?.program_refs),
      supporters: arr(claim.supporters),
      payers: arr(claim.payers),
      opponents: arr(claim.opponents),
      deviationCost: cost,
      costAvailable,
      interpretations: arr(claim.interpretations).length,
      deviations: arr(claim.deviations).length,
      revisions: arr(claim.revisions).length,
      actions: {
        interpret: { available: !isEnded, requires: ['reading'], reasons: [...endReasons] },
        deviate: { available: !isEnded && !broken, requires: ['reason'], reasons: [...endReasons, ...(broken ? ['already_broken'] : [])], costAvailable, cost },
        reassign: { available: !isEnded, requires: ['statement|criteria|promise|horizon|genealogy'], reasons: [...endReasons] },
      },
    };
  });
  return { ok: true, status: isEnded ? 'seat_ended' : 'available', ...(isEnded ? { reason: 'seat_ended' } : {}), ended: isEnded, count: goals.length, goals };
}

/**
 * 解释/重释目标（W1 interpretGoal 包装）。
 * @param {any} state
 * @param {{goalId:string, reading?:string, interpretation?:string, by?:string, tradition_refs?:any[], current_refs?:any[], evidence?:any[], evidence_refs?:any[]}} [params]
 */
export function interpretGoalAction(state, params = {}) {
  ensureRules(state);
  const goalId = typeof params.goalId === 'string' ? params.goalId : null;
  if (ended(state)) return { ok: false, status: 'not_available', reason: 'seat_ended', goalId, reasons: ['seat_ended'] };
  // W9：终年后玩家动作被拒（时间轴终点）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', goalId, reasons: ['terminal_year'] };
  if (!goalId) return { ok: false, status: 'invalid', code: 'E_GOAL_ID', message: 'goalId 必填', reasons: ['goalId_required'] };
  const found = findGoalClaim(state, goalId);
  if (!found) return { ok: false, status: 'not_available', reason: 'goal_not_found', goalId, reasons: ['goal_not_found'] };
  const reading = params.reading ?? params.interpretation;
  if (typeof reading !== 'string' || reading.trim().length === 0) return { ok: false, status: 'invalid', code: 'E_GOAL_READING', message: 'reading（解释/重释文本）必填', goalId, reasons: ['reading_required'] };
  const res = interpretGoal(state, { goalId, reading, by: params.by ?? null, tradition_refs: params.tradition_refs, current_refs: params.current_refs, evidence: params.evidence ?? params.evidence_refs });
  if (!res.ok) return { ok: false, status: 'not_available', reason: 'interpret_failed', goalId, reasons: [res.code ?? 'interpret_failed'], code: res.code, message: res.message };
  const claim = found.claim;
  const interps = arr(claim.interpretations);
  const e = evaluateClaimCriteria(state, claim);
  return {
    ok: true,
    status: 'interpreted',
    goalId,
    test_state: claim.test_state,
    interpretation: interps.length > 0 ? interps[interps.length - 1] : null,
    interpretations: interps.length,
    criteria: { met: e.met, failed: e.failed, unresolved: e.unresolved, tested: e.tested, total: e.total },
    program_refs: arr(claim.genealogy?.program_refs),
  };
}

/**
 * 偏离/失信目标（W1 deviateGoal 包装；回传真实代价字段）。
 * @param {any} state
 * @param {{goalId:string, reason?:string, by?:string, evidence?:any[], evidence_refs?:any[]}} [params]
 */
export function deviateGoalAction(state, params = {}) {
  ensureRules(state);
  const goalId = typeof params.goalId === 'string' ? params.goalId : null;
  if (ended(state)) return { ok: false, status: 'not_available', reason: 'seat_ended', goalId, reasons: ['seat_ended'] };
  // W9：终年后玩家动作被拒（时间轴终点）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', goalId, reasons: ['terminal_year'] };
  if (!goalId) return { ok: false, status: 'invalid', code: 'E_GOAL_ID', message: 'goalId 必填', reasons: ['goalId_required'] };
  const found = findGoalClaim(state, goalId);
  if (!found) return { ok: false, status: 'not_available', reason: 'goal_not_found', goalId, reasons: ['goal_not_found'] };
  const claim = found.claim;
  if (claim.test_state === 'broken') return { ok: false, status: 'not_available', reason: 'already_broken', goalId, test_state: 'broken', reasons: ['already_broken'] };
  if (typeof params.reason !== 'string' || params.reason.trim().length === 0) return { ok: false, status: 'invalid', code: 'E_GOAL_REASON', message: 'reason（偏离/失信理由）必填', goalId, reasons: ['reason_required'] };
  const res = deviateGoal(state, { goalId, reason: params.reason, by: params.by ?? null, evidence: params.evidence ?? params.evidence_refs });
  if (!res.ok) return { ok: false, status: 'not_available', reason: 'deviate_failed', goalId, reasons: [res.code ?? 'deviate_failed'], code: res.code, message: res.message };
  const cost = claim.deviation_cost && typeof claim.deviation_cost === 'object' && Object.keys(claim.deviation_cost).length > 0 ? claim.deviation_cost : null;
  const devs = arr(claim.deviations);
  return {
    ok: true,
    status: 'deviated',
    goalId,
    test_state: claim.test_state,
    deviation: devs.length > 0 ? devs[devs.length - 1] : null,
    deviations: devs.length,
    deviation_cost: cost,
    costAvailable: cost !== null,
    supporters: arr(claim.supporters),
    payers: arr(claim.payers),
    opponents: arr(claim.opponents),
    program_refs: arr(claim.genealogy?.program_refs),
    note: cost !== null ? 'deviation_cost 为内容给出的代价字段；W3 不自动做数值结算（支持/联盟代价由内容或后续规则处理）' : '内容未提供 deviation_cost；引擎不臆造代价',
  };
}

// 注：reassignGoal 由 goals.js 导出（不改名再导出，避免 * 导出歧义）。
