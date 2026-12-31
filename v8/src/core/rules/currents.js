/**
 * 思潮/目标规则入口（W1 最低实现；不是完整生成语法，不设固定家族/支持度/配额）。
 *
 * - canGenerateCurrent(state, spec)：内容级生成闸（W1 基础版）：
 *     id/emic 名（local_name）必填、必须有证据（sources/evidence_refs/recent_evidence/evidence 之一）、
 *     reachability.rarity !== 'never'、appears_if 非空且全部满足、cannot_if 均不触发。
 *     条件经 resolveCondition：条件表 state.conditionTable[name] → 事实（fact_key/statement）→ flags → 谓词对象。
 *     不满足/无证据 → 不生成（可保留为无名怨望/行动，不在本函数内建模）；不按文明配额、不设每代新增。
 * - spawnCurrent(state, spec)：过闸后写入 state.currents[id]（status 规范化为 active/suppressed；保留原始 statusDetail），留 log；
 *   不过闸只记录 current_generation_blocked（不改 state.currents）。
 * - activateCurrent(state, idOrSpec)：激活已有 current（suppressed→active）或按 spec spawn。
 * - linkProgramToGoal(state, {goalId, programId})：目标条目绑定 program_refs（program 必须存在）。
 * - generateGoalClaimsFromProgram(state, programId)：由 program.goals 生成 goal_claim（genealogy.program_refs=[programId]），
 *   同一 statement 不重复；返回 created/skipped。
 * - interpretGoal(state, {goalId, reading|interpretation, by, tradition_refs, current_refs, evidence})：解释/重释目标（test_state→reinterpreted）。
 * - deviateGoal(state, {goalId, reason, by, evidence})：偏离/失信（test_state→broken）。
 * 说明：spawn_current 效果钩子（applyEffectHook）在 W1 仍为 deferred；规则调用方直接用 spawnCurrent（带闸）。
 *   生成闸是“内容条件/证据”校验，不替代术语注册表的四重反错置校验（后者由 data 层 lint/canGenerateCurrent(termRegistry) 负责；
 *   规则层不读取 terms 库，W2 接入时可在 spec.term_refs 上叠加校验）。
 */

import { CoreError } from '../errors.js';
import { applyEffectHook } from '../hooks.js';
import { resolveCondition } from './conditions.js';
import { ensureRules, noteOnce } from './config.js';

/**
 * 把内容 current 的 status（字符串或 {state, evidence} 对象）规范化为谓词可用的状态。
 * @param {any} status
 * @returns {'active'|'suppressed'}
 */
export function normalizeCurrentStatus(status) {
  let s = status;
  if (s && typeof s === 'object') s = s.state ?? s.status ?? '';
  const text = String(s ?? '').toLowerCase();
  if (/压制|禁止|查禁|地下|边缘|流散|衰亡|suppressed|faded|dissolved|ended/.test(text)) return 'suppressed';
  // 其余（含“口传—祭祀集会”“刊刻与学会并起”“常设机构”等事实描述）视为仍在活动
  return 'active';
}

function nonEmptyArr(v) {
  return Array.isArray(v) && v.length > 0;
}

function hasEvidence(spec) {
  return nonEmptyArr(spec.sources) || nonEmptyArr(spec.evidence_refs) || nonEmptyArr(spec.recent_evidence) || nonEmptyArr(spec.evidence);
}

/**
 * @param {any} state
 * @param {any} spec
 */
export function canGenerateCurrent(state, spec) {
  /** @type {Array<{name:string, ok:boolean, detail?:any}>} */
  const checks = [];
  /** @type {string[]} */
  const reasons = [];
  const add = (name, ok, detail) => {
    checks.push(detail === undefined ? { name, ok } : { name, ok, detail });
    if (!ok) reasons.push(detail === undefined ? name : `${name}:${typeof detail === 'string' ? detail : JSON.stringify(detail)}`);
  };
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    return { ok: false, reasons: ['invalid_spec'], checks: [{ name: 'spec', ok: false }] };
  }
  const id = spec.id ?? spec.current_id;
  add('id', typeof id === 'string' && id.length > 0);
  const emic = spec.local_name ?? spec.emic_name;
  add('emic_name', typeof emic === 'string' && emic.length > 0);
  add('evidence', hasEvidence(spec));
  const rarity = spec.reachability?.rarity;
  add('reachability', rarity !== 'never', rarity === undefined ? undefined : rarity);

  const cannot = spec.cannot_if === undefined || spec.cannot_if === null ? [] : Array.isArray(spec.cannot_if) ? spec.cannot_if : [spec.cannot_if];
  for (const c of cannot) {
    const r = resolveCondition(state, c);
    if (r.ok) add('cannot_if', false, typeof c === 'string' ? c : 'predicate');
  }
  const appears = spec.appears_if === undefined || spec.appears_if === null ? [] : Array.isArray(spec.appears_if) ? spec.appears_if : [spec.appears_if];
  if (appears.length === 0) {
    add('appears_if', false, 'no_appearance_conditions');
  } else {
    for (const c of appears) {
      const r = resolveCondition(state, c);
      if (!r.ok) add('appears_if', false, `${r.resolved ? 'false' : 'unresolved'}:${typeof c === 'string' ? c : 'predicate'}`);
    }
  }
  return { ok: reasons.length === 0, reasons, checks };
}

/**
 * 写入一个 current（假定已过闸或来自内容初始化）。不修改传入对象。
 * @param {any} spec @param {number|null} generatedYear
 */
export function normalizeCurrentRecord(spec, generatedYear = null) {
  const id = spec.id ?? spec.current_id;
  const statusDetail = spec.status ?? null;
  const statusText = statusDetail && typeof statusDetail === 'object' ? statusDetail.state ?? statusDetail.status ?? '' : statusDetail;
  /** @type {string[]} */
  const regionRefs = [];
  for (const r of Array.isArray(spec.regionRefs) ? spec.regionRefs : []) if (typeof r === 'string' && !regionRefs.includes(r)) regionRefs.push(r);
  const ctxRegion = spec.context?.region ?? spec.regionId;
  if (typeof ctxRegion === 'string' && !regionRefs.includes(ctxRegion)) regionRefs.push(ctxRegion);
  return {
    ...spec,
    id,
    local_name: spec.local_name ?? spec.emic_name ?? id,
    status: normalizeCurrentStatus(statusDetail),
    statusDetail,
    statusText: typeof statusText === 'string' ? statusText : null,
    regionRefs,
    generatedYear,
  };
}

/**
 * 规则入口：生成当下思潮（过 canGenerateCurrent 闸）。不过闸不改 state.currents。
 * @param {any} state @param {any} spec
 */
export function spawnCurrent(state, spec) {
  ensureRules(state);
  const gate = canGenerateCurrent(state, spec);
  const id = spec && typeof spec === 'object' ? spec.id ?? spec.current_id ?? null : null;
  if (!gate.ok) {
    state.counters.rules.currentsBlocked += 1;
    state.log.push({
      seq: ++state.counters.seq.log,
      year: state.currentYear,
      kind: 'current_generation_blocked',
      currentId: id,
      reasons: gate.reasons,
    });
    return { ok: false, status: 'not_generated', id, reasons: gate.reasons, checks: gate.checks };
  }
  if (state.currents[id]) return { ok: true, status: 'exists', id };
  state.currents[id] = normalizeCurrentRecord(spec, state.currentYear);
  state.counters.rules.currentsSpawned += 1;
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'current_spawned', currentId: id, localName: state.currents[id].local_name });
  return { ok: true, status: 'spawned', id };
}

/**
 * 激活/复兴一个已有 current（suppressed → active），或传入 spec 走 spawnCurrent。
 * @param {any} state @param {string|any} idOrSpec
 */
export function activateCurrent(state, idOrSpec) {
  if (typeof idOrSpec === 'string') {
    const cur = state.currents?.[idOrSpec];
    if (!cur) return { ok: false, status: 'not_found', id: idOrSpec };
    if (cur.status === 'active') return { ok: true, status: 'already_active', id: idOrSpec };
    cur.status = 'active';
    cur.activatedYear = state.currentYear;
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'current_activated', currentId: idOrSpec });
    return { ok: true, status: 'activated', id: idOrSpec };
  }
  if (idOrSpec && typeof idOrSpec === 'object') {
    // 已存在的 current 用激活语义；否则按闸生成
    const id = idOrSpec.id ?? idOrSpec.current_id;
    if (id && state.currents?.[id]) return activateCurrent(state, id);
    return spawnCurrent(state, idOrSpec);
  }
  return { ok: false, status: 'invalid', id: null };
}

/**
 * 目标条目绑定 program（program 必须已存在；goal 必须已存在）。
 * @param {any} state @param {{goalId:string, programId:string}}
 */
export function linkProgramToGoal(state, { goalId, programId } = /** @type {any} */ ({})) {
  try {
    const res = applyEffectHook(state, { hook: 'link_program_goal', params: { goalId, programId } });
    return { ok: res.status === 'applied', status: res.status, id: res.id ?? goalId };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'invalid', code: e.code, message: e.message };
    throw e;
  }
}

/**
 * 由 program.goals 生成 goal_claim（genealogy.program_refs=[programId]）；同 statement 不重复。
 * @param {any} state @param {string} programId @param {{clusterId?:string, limit?:number}} [options]
 */
export function generateGoalClaimsFromProgram(state, programId, options = {}) {
  ensureRules(state);
  const program = state.programs?.[programId];
  if (!program) return { ok: false, status: 'invalid', code: 'E_HOOK_INVALID', message: `找不到 program：${programId}` };
  const goals = Array.isArray(program.goals) ? program.goals : [];
  const clusterId = typeof options.clusterId === 'string' && options.clusterId ? options.clusterId : `goal_cluster.${state.seatId}`;
  const existing = new Set();
  for (const cluster of Object.values(state.goalClusters ?? {})) {
    for (const claim of Array.isArray(cluster?.claims) ? cluster.claims : []) {
      if (claim && typeof claim.statement === 'string') existing.add(claim.statement);
    }
  }
  /** @type {string[]} */
  const created = [];
  /** @type {Array<{statement?:string, reason:string}>} */
  const skipped = [];
  for (const g of goals) {
    const statement = typeof g === 'string' ? g : g && typeof g === 'object' ? g.statement ?? g.text ?? null : null;
    if (typeof statement !== 'string' || statement.length === 0) {
      skipped.push({ reason: 'no_statement' });
      continue;
    }
    if (existing.has(statement)) {
      skipped.push({ statement, reason: 'exists' });
      continue;
    }
    const params = {
      clusterId,
      statement,
      genealogy: {
        program_refs: [programId],
        current_refs: Array.isArray(program.source_current_refs) ? program.source_current_refs : [],
        tradition_refs: Array.isArray(program.tradition_refs) ? program.tradition_refs : [],
        coalition_interests: Array.isArray(program.supporters) ? program.supporters : [],
        external_pressures: [],
        path_dependencies: [],
      },
      supporters: Array.isArray(program.supporters) ? program.supporters : [],
      payers: Array.isArray(program.burden_bearers) ? program.burden_bearers : [],
      opponents: Array.isArray(program.opponents) ? program.opponents : [],
      promise: statement,
      criteria: [],
      horizon: program.timetable && Array.isArray(program.timetable.horizons) ? program.timetable.horizons[0] ?? null : null,
      evidence: Array.isArray(program.evidence_refs) ? program.evidence_refs : [],
    };
    try {
      const res = applyEffectHook(state, { hook: 'add_goal_claim', params });
      if (res.status === 'applied' && res.id) {
        created.push(res.id);
        existing.add(statement);
        state.counters.rules.goalsCreated += 1;
      } else {
        skipped.push({ statement, reason: res.status });
      }
    } catch (e) {
      if (e instanceof CoreError) skipped.push({ statement, reason: e.code, message: e.message });
      else throw e;
    }
    if (typeof options.limit === 'number' && created.length >= options.limit) break;
  }
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'program_goal_materialized', programId, clusterId, created });
  return { ok: true, status: 'done', programId, clusterId, created, skipped };
}

/**
 * 解释/重释目标（test_state → reinterpreted；留 interpretations[]）。
 * @param {any} state @param {any} params
 */
export function interpretGoal(state, params = {}) {
  try {
    const res = applyEffectHook(state, { hook: 'interpret_goal', params });
    return { ok: true, status: res.status, id: res.id };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'invalid', code: e.code, message: e.message };
    throw e;
  }
}

/**
 * 偏离/失信目标（test_state → broken；留 deviations[]）。
 * @param {any} state @param {any} params
 */
export function deviateGoal(state, params = {}) {
  try {
    const res = applyEffectHook(state, { hook: 'deviate_goal', params });
    return { ok: true, status: res.status, id: res.id };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'invalid', code: e.code, message: e.message };
    throw e;
  }
}

export { noteOnce };
