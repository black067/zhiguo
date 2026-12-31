/**
 * 年度执行阶段（W1 规则骨架）：处理在行政策条款与义务的结构化执行块。
 *
 * 每个目标（clause/obligation）可带结构化 `execution`（或 `parameters.execution`）：
 *   {
 *     executor: 'actor.id' | ['actor.id'],   // 执行者（必须存在于 state.actors 且未被移除；缺 → 未执行 no_executor/executor_missing）
 *     requires: predicate | string[] | [...], // 执行条件（谓词/条件表）；不满足 → 未执行 conditions_not_met
 *     delayYears: 2,                          // 时滞：首个年度 tick = 制定年 + 1 + delayYears
 *     durationYears: 3, endYear: 1898,       // 有效期；endYear 不含（到达即到期 expired）。缺省：从 startYear 起 durationYears 年
 *     flows: [{ region?, register, op?:'add'|'sub'|'set', value?: number, valueFrom?: 'register', factor?, unit }],
 *     distortion: { if: predicate|string, direction?, flowFactor?: 0.5, consequence?: H模板 },
 *     consequence: H模板 | [H模板],            // 未履行（无执行者/条件不满足/流量无效）时
 *     consequenceOnExecute: H模板,            // 履行成功时（可选）
 *     consequenceOnExpire: H模板,             // 到期时（可选）
 *     delinquency: { defaultAfterYears?: 3, consequence?: H模板 }  // 仅义务：连续拖欠超过 N 年 → defaulted
 *   }
 * H 模板字段 = emit_consequence 的 params（who_orders/who_executes/who_bears/harms/text_concise/text_explicit/...）。
 *
 * 结果：
 *  - clause 状态：in_force → expired（到期）；不因未执行自动失效（未执行只进日志/后果）。
 *  - obligation 状态：active → delinquent（未履行）→ defaulted（连续拖欠超过阈值）或 expired（到期）；履行则回 active。
 *  - 每年一条 `tickLog {kind:'execution', year, records:[...]}`（仅当当年至少处理了一个带结构化执行块的目标）。
 *  - `state.counters.rules` 计数；所有数字来自领域量/单位流量，无“制度=固定加成”。
 *  - 没有结构化执行块的目标：只在 state.log 记一次 rule_note（unstructured_terms），不臆造履行/拖欠。
 */

import { applyEffectHook } from '../hooks.js';
import { resolveConditions } from './conditions.js';
import { ensureRules, rulesActive, noteOnce, getExecutionSpec, roundTo } from './config.js';

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

/** @param {any} v @param {number} [digits] */
function round(v, digits = 6) {
  return roundTo(v, digits);
}

/**
 * 检查执行者是否在场（全部需存在且未 removed；空/缺失 → 无执行链）。
 * @param {any} state @param {any} spec
 */
export function checkExecutors(state, spec) {
  const raw = spec?.executor ?? spec?.executors;
  if (raw === undefined || raw === null) return { ok: false, reason: 'no_executor', missing: [] };
  const list = arr(raw);
  if (list.length === 0) return { ok: false, reason: 'no_executor', missing: [] };
  const missing = [];
  for (const e of list) {
    if (typeof e !== 'string' || !state.actors || !state.actors[e] || state.actors[e].status === 'removed') missing.push(e);
  }
  if (missing.length > 0) return { ok: false, reason: 'executor_missing', missing };
  return { ok: true, executors: list };
}

/**
 * 计算执行窗口（startYear 含，endYear 不含）。
 * @param {any} obj @param {any} spec @param {'clause'|'obligation'} targetType
 */
export function executionWindow(obj, spec, targetType) {
  const base = targetType === 'clause' ? num(obj.enactedYear) ?? num(obj.addedYear) ?? 0 : num(obj.addedYear) ?? num(obj.enactedYear) ?? 0;
  const delay = num(spec.delayYears) ?? 0;
  const startYear = num(spec.startYear) ?? base + 1 + delay;
  let endYear = num(spec.endYear);
  if (endYear === null) {
    const dur = num(spec.durationYears) ?? (typeof obj.duration === 'number' ? obj.duration : null);
    if (dur !== null) endYear = startYear + dur;
  }
  return { startYear, endYear };
}

/**
 * 把 H 模板变成 state.outcomes 条目（emit_consequence 钩子；两档叙述必填，缺字段只记 note 不崩）。
 * @param {any} state @param {any} template @param {{targetId:string, targetType:string, executor?:string, whoOrders?:string}} ctx
 * @returns {string[]} h.N id 列表
 */
export function emitConsequence(state, template, ctx) {
  if (!template) return [];
  const rules = ensureRules(state);
  const list = Array.isArray(template) ? template : [template];
  const ids = [];
  for (const t of list) {
    if (!t || typeof t !== 'object') continue;
    const who_bears = t.who_bears ?? t.whoBears;
    const harms = t.harms;
    const text_concise = t.text_concise ?? t.textConcise;
    const text_explicit = t.text_explicit ?? t.textExplicit;
    if (!who_bears || !harms || !text_concise || !text_explicit) {
      noteOnce(state, `consequence_incomplete:${ctx.targetType}:${ctx.targetId}`, { note: 'consequence_incomplete', targetId: ctx.targetId, targetType: ctx.targetType });
      continue;
    }
    const who_executes = t.who_executes ?? t.whoExecutes ?? ctx.executor ?? ctx.targetId;
    const who_orders = t.who_orders ?? t.whoOrders ?? ctx.whoOrders ?? null;
    const res = applyEffectHook(state, {
      hook: 'emit_consequence',
      params: {
        who_orders,
        who_executes,
        who_bears,
        harms,
        magnitude: t.magnitude ?? null,
        distribution: t.distribution ?? null,
        text_concise,
        text_explicit,
        text_tier: t.text_tier ?? 'concise',
        mechanism_effects: arr(t.mechanism_effects ?? t.mechanismEffects),
        accounting: t.accounting ?? null,
        evidence_refs: arr(t.evidence_refs ?? t.evidence),
        source_ref: t.source_ref ?? null,
      },
    });
    if (res.status === 'applied' && res.id) {
      ids.push(res.id);
      state.counters.rules.outcomes += 1;
    }
  }
  return ids;
}

/**
 * 应用一个领域量流量（有单位；可引用已有领域量 valueFrom）。走 change_register 钩子（仅记账）。
 * @param {any} state @param {any} flow @param {number} factor @param {string} defaultRegion
 */
export function applyFlow(state, flow, factor = 1, defaultRegion = undefined) {
  if (!flow || typeof flow !== 'object') return { ok: false, reason: 'flow_not_object' };
  const register = flow.register;
  if (typeof register !== 'string' || register.length === 0) return { ok: false, reason: 'missing_register' };
  const region = flow.region ?? flow.regionId ?? defaultRegion ?? state.seat.areaId;
  let value = null;
  let unit = flow.unit ?? null;
  let valueSource = 'literal';
  if (typeof flow.value === 'number' && Number.isFinite(flow.value)) {
    value = flow.value;
  } else {
    const from = typeof flow.valueFrom === 'string' ? { register: flow.valueFrom, region: flow.fromRegion, factor: flow.factor } : flow.value && typeof flow.value === 'object' ? flow.value : null;
    if (from && typeof from.register === 'string') {
      const srcRegion = from.region ?? region;
      const src = state.registers?.[srcRegion]?.[from.register];
      if (!src) return { ok: false, reason: 'source_register_missing', source: `${srcRegion}:${from.register}` };
      value = src.value * (num(from.factor) ?? 1);
      unit = unit ?? src.unit;
      valueSource = `register:${srcRegion}:${from.register}`;
    }
  }
  if (value === null || !Number.isFinite(value)) return { ok: false, reason: 'missing_value' };
  if (typeof unit !== 'string' || unit.length === 0) return { ok: false, reason: 'missing_unit' };
  const op = flow.op ?? 'add';
  if (op !== 'add' && op !== 'sub' && op !== 'set') return { ok: false, reason: 'bad_op' };
  if (op === 'set') {
    if (factor !== 1) return { ok: false, reason: 'cannot_scale_set' };
  }
  const signed = op === 'sub' ? -value : value;
  const amount = round(op === 'set' ? value : signed * factor, 6);
  let res;
  try {
    res = applyEffectHook(state, { hook: 'change_register', params: { region, register, op: op === 'set' ? 'set' : 'add', value: amount, unit } });
  } catch (e) {
    if (e && e.code === 'E_HOOK_INVALID') return { ok: false, reason: 'hook_invalid', message: e.message };
    throw e;
  }
  if (res.status !== 'applied') return { ok: false, reason: `hook_${res.status}` };
  return { ok: true, region, register, op, value: amount, unit, valueSource, factor };
}

/**
 * 处理单个目标（clause/obligation）。返回可解释记录（并改状态）。
 * @param {any} state @param {'clause'|'obligation'} targetType @param {any} obj @param {any} spec @param {number} year
 */
function runTarget(state, targetType, obj, spec, year) {
  const counters = state.counters.rules;
  const rules = state.rules;
  const id = targetType === 'clause' ? obj.clauseId : obj.id;
  counters.targets += 1;
  const { startYear, endYear } = executionWindow(obj, spec, targetType);
  const defaultRegion = (obj.instance && state.relations?.[obj.instance]?.regionId) || state.seat.areaId;
  const execText = typeof spec.executor === 'string' ? spec.executor : Array.isArray(spec.executor) ? spec.executor.join(',') : undefined;

  /** 未履行/拖欠 */
  const unfulfilled = (info) => {
    counters.unfulfilled += 1;
    const outcomeRefs = [];
    if (targetType === 'clause') {
      if (spec.consequence) outcomeRefs.push(...emitConsequence(state, spec.consequence, { targetId: id, targetType, executor: execText, whoOrders: obj.proposedBy ?? null }));
      obj.runtime = { lastYear: year, status: 'unfulfilled', reason: info.reason, startYear, endYear, ...(outcomeRefs.length ? { lastOutcomeRefs: outcomeRefs } : {}) };
      return {
        targetType,
        targetId: id,
        status: 'unfulfilled',
        reason: info.reason,
        ...(info.failed ? { failed: info.failed } : {}),
        ...(info.missing ? { missing: info.missing } : {}),
        ...(outcomeRefs.length ? { outcomeRefs } : {}),
      };
    }
    // obligation：拖欠
    obj.delinquentYears = (obj.delinquentYears | 0) + 1;
    counters.delinquent += 1;
    const d = spec.delinquency && typeof spec.delinquency === 'object' ? spec.delinquency : {};
    const consequence = d.consequence ?? spec.consequence;
    if (consequence) outcomeRefs.push(...emitConsequence(state, consequence, { targetId: id, targetType, executor: execText, whoOrders: null }));
    const maxYears = num(d.defaultAfterYears) ?? num(d.maxYears);
    let status = 'delinquent';
    if (maxYears !== null && obj.delinquentYears > maxYears) {
      status = 'defaulted';
      obj.status = 'defaulted';
      obj.defaultedYear = year;
      counters.defaulted += 1;
    } else if (obj.status !== 'defaulted') {
      obj.status = 'delinquent';
    }
    obj.runtime = { lastYear: year, status, reason: info.reason, outstandingYears: obj.delinquentYears, startYear, endYear, ...(outcomeRefs.length ? { lastOutcomeRefs: outcomeRefs } : {}) };
    return {
      targetType,
      targetId: id,
      status,
      reason: info.reason,
      outstandingYears: obj.delinquentYears,
      ...(info.failed ? { failed: info.failed } : {}),
      ...(info.missing ? { missing: info.missing } : {}),
      ...(outcomeRefs.length ? { outcomeRefs } : {}),
    };
  };

  // 1) 到期（endYear 不含）
  if (endYear !== null && year >= endYear) {
    obj.status = 'expired';
    obj.expiredYear = year;
    counters.expired += 1;
    const outcomeRefs = spec.consequenceOnExpire ? emitConsequence(state, spec.consequenceOnExpire, { targetId: id, targetType, executor: execText, whoOrders: null }) : [];
    obj.runtime = { lastYear: year, status: 'expired', startYear, endYear, ...(outcomeRefs.length ? { lastOutcomeRefs: outcomeRefs } : {}) };
    return { targetType, targetId: id, status: 'expired', startYear, endYear, ...(outcomeRefs.length ? { outcomeRefs } : {}) };
  }
  // 2) 时滞
  if (year < startYear) {
    counters.delayed += 1;
    return { targetType, targetId: id, status: 'delayed', startYear, endYear, yearsUntilStart: startYear - year };
  }
  // 3) 执行者
  const ex = checkExecutors(state, spec);
  if (!ex.ok) return unfulfilled({ reason: ex.reason, ...(ex.missing.length ? { missing: ex.missing } : {}) });
  // 4) 条件（事实/谓词）
  if (spec.requires !== undefined) {
    const c = resolveConditions(state, spec.requires);
    if (!c.ok) return unfulfilled({ reason: 'conditions_not_met', failed: c.details.filter((d) => !d.ok).map((d) => d.cond) });
  }
  // 5) 走样（distortion）
  let flowFactor = 1;
  let distortionRec = null;
  const outcomeRefs = [];
  if (spec.distortion && typeof spec.distortion === 'object') {
    const cond = spec.distortion.if ?? spec.distortion.conditions;
    const triggers = cond !== undefined && resolveConditions(state, cond).ok;
    if (triggers) {
      flowFactor = num(spec.distortion.flowFactor) ?? num(rules.config.execution.defaultDistortionFactor) ?? 0.5;
      flowFactor = Math.min(Math.max(flowFactor, 0), 1);
      distortionRec = { direction: spec.distortion.direction ?? null, flowFactor };
      if (spec.distortion.consequence) outcomeRefs.push(...emitConsequence(state, spec.distortion.consequence, { targetId: id, targetType, executor: execText, whoOrders: null }));
      counters.distorted += 1;
    }
  }
  // 6) 流量
  const flowResults = [];
  for (const flow of arr(spec.flows)) {
    const res = applyFlow(state, flow, flowFactor, defaultRegion);
    if (!res.ok) {
      const rec = unfulfilled({ reason: `flow_invalid:${res.reason}` });
      if (flowResults.length) rec.flows = flowResults;
      return rec;
    }
    flowResults.push(res);
  }
  // 7) 履行成功
  counters.fulfilled += 1;
  if (spec.consequenceOnExecute) outcomeRefs.push(...emitConsequence(state, spec.consequenceOnExecute, { targetId: id, targetType, executor: execText, whoOrders: null }));
  if (targetType === 'obligation') {
    obj.status = 'active';
    obj.delinquentYears = 0;
  }
  obj.runtime = {
    lastYear: year,
    status: distortionRec ? 'distorted' : 'fulfilled',
    startYear,
    endYear,
    lastFlows: flowResults,
    ...(distortionRec ? { lastDistortion: distortionRec } : {}),
    ...(outcomeRefs.length ? { lastOutcomeRefs: outcomeRefs } : {}),
  };
  return {
    targetType,
    targetId: id,
    status: distortionRec ? 'distorted' : 'fulfilled',
    startYear,
    endYear,
    ...(flowResults.length ? { flows: flowResults } : {}),
    ...(distortionRec ? { distortion: distortionRec } : {}),
    ...(outcomeRefs.length ? { outcomeRefs } : {}),
  };
}

/**
 * 年度执行阶段（tick 的 execution 阶段钩子；W1）。直接作为 hook 传给 registerTickHooks。
 * @param {any} state
 * @param {any} [_ctx]
 */
export function runExecutionStage(state, _ctx) {
  if (!rulesActive(state)) return false; // 钩子信号：本 state 规则未启用 → tickLog ran:false
  ensureRules(state);
  const year = state.currentYear;
  const records = [];
  const clauses = Object.values(state.policies?.clauses ?? {}).filter((c) => c && c.status === 'in_force');
  for (const clause of clauses) {
    const spec = getExecutionSpec(clause);
    if (!spec) {
      noteOnce(state, `unstructured:clause:${clause.clauseId}`, { note: 'unstructured_terms', targetType: 'clause', targetId: clause.clauseId });
      continue;
    }
    records.push(runTarget(state, 'clause', clause, spec, year));
  }
  for (const obligation of Object.values(state.obligations ?? {})) {
    if (!obligation || (obligation.status !== 'active' && obligation.status !== 'delinquent')) continue;
    if (year < (obligation.addedYear ?? -Infinity)) continue; // 尚未制定
    const spec = getExecutionSpec(obligation);
    if (!spec) {
      noteOnce(state, `unstructured:obligation:${obligation.id}`, { note: 'unstructured_terms', targetType: 'obligation', targetId: obligation.id });
      continue;
    }
    records.push(runTarget(state, 'obligation', obligation, spec, year));
  }
  if (records.length > 0) {
    state.tickLog.push({
      seq: ++state.counters.seq.tick,
      year,
      kind: 'execution',
      periodIndex: state.time.periodIndex,
      records,
    });
  }
}
