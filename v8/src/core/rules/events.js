/**
 * W5 事件 / 年步短事件窗 / 重要节点 v1（内容驱动；不写死剧本；无定义 → no-op 不造假）。
 *
 * 内容入口：pack `objects.events`/`objects.nodes`（→ bundle `events`/`nodes` 或 `eventDefs`/`nodeDefs`）→ 初始化时按形状识别为
 *   `state.eventDefs`（keyed by id）/ `state.nodeDefs`（keyed by id）；旧式事件实例（{id,templateRef,year}，无 trigger/options…）仍进 `state.events`。
 * 运行态（引擎自建，均可序列化）：`state.eventWindows{}`（事件窗）、`state.nodeInstances{}`（节点实例）、`state.counters.events{...}`、def._runtime。
 *
 * ── 事件定义（state.eventDefs[id]）──（字段可放顶层，或放 `trigger:{...}` 内；trigger 内优先）
 * { id, name/title, summary/description/text,
 *   appears_if|conditions（条件：条件名 → state.conditionTable/事实 key/statement/flags；或谓词对象；数组全满足）,
 *   cannot_if（满足则否决）, probability?（0..1；仅当给出才用 chanceEvent 事件层掷骰；不给=条件满足即确定触发）,
 *   once?/repeatable?（once:true 或 repeatable:false → 只触发一次；默认可重复）,
 *   cooldownYears?（自上次解决年起算；默认 0 → 次年即可再触发）, windowYears?（期限年数，默认 1；到期年未解决→默认演化）,
 *   precursor?/portent?（前兆文本/数组，供窗口展示）, severity?/importance?（'low'|'normal'|'major'…仅展示）, ignorable?（默认 true；false 时 resolveEventWindow ignore 被拒）,
 *   options:[{ id, label, text?, conditions?/requires?, executor?（actor id 必须存在于 state.actors 且未移除）, effects?（HOOK_IDS 钩子数组/单个）, H?/hazard?（H 模板） }],
 *   defaultOutcome?/defaultEvolution?/default?（{effects?[], H?} 或效果/H 数组）——忽略/到期时的默认演化,
 *   effects?[], H?（触发当刻立即效果，可选）, evidence_refs?/sources? }
 * 语义：进入年 Y 的 events 阶段（flow 之后、phi 之前；只对 rules.enabled 的 state）：
 *   ① 触发：条件满足（且未 pending 重复、once 未用、cooldown 未到）→ 建 pending 窗口 windowId=`win.<defId>.<n>`，dueYear = Y + windowYears（默认1）；
 *      触发当刻的 effects/H 立即结算；② 到期：pending 且 dueYear <= Y → 应用 defaultOutcome → status 'auto'（log event_auto_resolved）。
 *   显式：collectEventWindows(state,{year?}) 只触发；autoResolveDueWindows(state,{year?}) 只自动到期；
 *         resolveEventWindow(state,{windowId, optionId?, ignore?, by?})：用选项 → 需可用（conditions+executor）；不传 optionId 或 ignore:true → 默认演化（可忽略；ignorable:false 时 ignore:true 被拒）；
 *         listEventWindows(state,{status?})。
 * ── 节点定义（state.nodeDefs[id]）──
 * { id, name/title, summary, trigger 字段同事件（+ deadlineYears?/precursorYears?/windowYears?：默认 1 = 前兆/可拖期限）,
 *   steps:[ { id?, prompt/title/text?, options:[{id,label,text?,conditions?/requires?,executor?,effects?,H?/hazard?}], default?:optionId }, … ]（2–4 步；引擎接受 ≥1）,
 *   defaultOutcome?（到期未开始→默认演化 → status 'expired'）, aftermath?（走完所有步后的余波 → status 'resolved'）,
 *   effects?[], H?, evidence_refs? }
 * 语义：触发 → pending（dueYear = Y + deadlineYears(默认1)）；到期仍 pending → defaultOutcome → 'expired'；
 *   advanceNodeStep(state,{nodeId, optionId?}) 每调用推进一步：首次调用使 pending→active；无 optionId → step.default 或首个可用选项；无可用选项 → defaultOutcome + 'expired'；
 *   走完所有步 → 应用 aftermath → 'resolved'。
 * ── 效果 ──
 *   effects 仅接受 HOOK_IDS 白名单（applyEffectHook；不执行内容自由代码）；H 模板 = emit_consequence 的 params（who_bears/harms/text_concise/text_explicit 必填）；
 *   字段不全/未知钩子 → 记 state.log{kind:'event_effect_invalid', ...} 并继续（不崩、不造假）。已实现的记账钩子见 IMPLEMENTED_HOOK_IDS。
 * ── tickLog / log / counters ──
 *   tick 的 events 阶段：state.tickLog.push({kind:'events', year, periodIndex, records:[{type:'event_triggered'|'event_auto_resolved'|'node_triggered'|'node_expired', ...}]})（仅当有记录）；
 *   显式解决：tickLog {kind:'event_resolved', windowId, eventId, optionId, ignored, outcomes, effects, errors}；节点步：{kind:'node_step', nodeId, nodeDefId, stepIndex, optionId, defaulted, status, outcomes, effects, errors, aftermath?}。
 *   state.log kinds：event_triggered / event_resolved / event_auto_resolved / node_triggered / node_step / node_resolved / node_expired / event_effect_invalid / event_roll（chanceEvent）。
 *   state.counters.events = {windowsTriggered, windowsResolved, windowsAuto, nodesTriggered, nodeSteps, nodesResolved, nodesExpired}。
 * ── 无定义/无 pending → events 阶段返回 false（ran:false），W0–W4 tickLog 与状态完全不变。结构层不掷骰；仅定义给 probability(<1) 时事件层 chanceEvent 掷骰（同 seed 可复现）。
 */

import { CoreError } from '../errors.js';
import { applyEffectHook } from '../hooks.js';
import { chanceEvent } from '../rng.js';
import { resolveConditions } from './conditions.js';
import { ensureRules, rulesActive, noteOnce } from './config.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

const APPEARS_KEYS = ['appears_if', 'conditions', 'when', 'trigger_conditions'];
const CANNOT_KEYS = ['cannot_if', 'forbid_if', 'forbidden_if'];
const PROB_KEYS = ['probability', 'chance', 'p'];
const ONCE_KEYS = ['once', 'oneShot', 'one_shot'];
const REPEATABLE_KEYS = ['repeatable'];
const COOLDOWN_KEYS = ['cooldownYears', 'cooldown_years', 'cooldown'];
const WINDOW_KEYS = ['windowYears', 'window_years', 'window', 'durationYears', 'duration_years'];
const DEADLINE_KEYS = ['deadlineYears', 'deadline_years', 'precursorYears', 'precursor_years', 'windowYears', 'window_years', 'durationYears', 'duration_years'];
const PRECURSOR_KEYS = ['precursor', 'precursors', 'portent', 'portents', 'omen', 'omens'];
const SEVERITY_KEYS = ['severity', 'importance', 'weight', 'priority'];
const IGNORABLE_KEYS = ['ignorable', 'canIgnore', 'can_ignore'];
const EFFECTS_KEYS = ['effects'];
const H_KEYS = ['H', 'h', 'hazard'];
// W6：结构阈值（领域量）与 facts/flags 复用
const THRESHOLD_KEYS = ['thresholds', 'register_thresholds', 'registerThresholds', 'structuralThresholds', 'structural_thresholds'];
const THRESHOLD_OPS = ['gte', 'lte', 'gt', 'lt'];
const THRESHOLD_OP_ALIAS = { '>=': 'gte', '<=': 'lte', '>': 'gt', '<': 'lt', ge: 'gte', le: 'lte' };

/** 取定义字段（trigger 内优先于顶层）。 */
function field(def, keys) {
  if (!isObj(def)) return undefined;
  if (isObj(def.trigger)) {
    for (const k of keys) if (def.trigger[k] !== undefined && def.trigger[k] !== null) return def.trigger[k];
  }
  for (const k of keys) if (def[k] !== undefined && def[k] !== null) return def[k];
  return undefined;
}

/** 确保事件运行态字段存在（惰性；旧 state 不被 tick 触碰除非有 defs/pending）。 */
export function ensureEventState(state) {
  if (!state || typeof state !== 'object') return state;
  if (!state.eventDefs || typeof state.eventDefs !== 'object') state.eventDefs = {};
  if (!state.nodeDefs || typeof state.nodeDefs !== 'object') state.nodeDefs = {};
  if (!state.eventWindows || typeof state.eventWindows !== 'object') state.eventWindows = {};
  if (!state.nodeInstances || typeof state.nodeInstances !== 'object') state.nodeInstances = {};
  if (!state.counters) state.counters = {};
  if (!state.counters.events || typeof state.counters.events !== 'object') {
    state.counters.events = { windowsTriggered: 0, windowsResolved: 0, windowsAuto: 0, nodesTriggered: 0, nodeSteps: 0, nodesResolved: 0, nodesExpired: 0 };
  } else {
    for (const k of ['windowsTriggered', 'windowsResolved', 'windowsAuto', 'nodesTriggered', 'nodeSteps', 'nodesResolved', 'nodesExpired']) {
      if (typeof state.counters.events[k] !== 'number') state.counters.events[k] = 0;
    }
  }
  if (state.counters.seq && typeof state.counters.seq === 'object') {
    for (const k of ['windows', 'nodes', 'events']) if (typeof state.counters.seq[k] !== 'number') state.counters.seq[k] = 0;
  }
  return state;
}

function logEvent(state, kind, extra) {
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind, ...extra });
}
function tickEvent(state, kind, extra) {
  state.tickLog.push({ seq: ++state.counters.seq.tick, year: state.currentYear, kind, ...extra });
}

function isHTemplateLike(v) {
  return isObj(v) && (v.who_bears !== undefined || v.harms !== undefined || v.text_concise !== undefined || v.text_explicit !== undefined);
}

/** 归一化“结果块”：{effects:[hook...], H:[H模板...]}；接受数组/单个 hook/{effects,H}。 */
export function normalizeOutcome(outcome) {
  /** @type {any[]} */ const effects = [];
  /** @type {any[]} */ const H = [];
  if (outcome === undefined || outcome === null) return { effects, H };
  if (Array.isArray(outcome)) {
    for (const x of outcome) {
      if (!isObj(x)) continue;
      if (typeof x.hook === 'string') effects.push(x);
      else if (isHTemplateLike(x)) H.push(x);
      else if (Array.isArray(x.effects) || x.H !== undefined) {
        const n = normalizeOutcome(x);
        effects.push(...n.effects);
        H.push(...n.H);
      }
    }
    return { effects, H };
  }
  if (isObj(outcome)) {
    if (typeof outcome.hook === 'string') {
      effects.push(outcome);
      return { effects, H };
    }
    if (isHTemplateLike(outcome)) {
      H.push(outcome);
      return { effects, H };
    }
    for (const e of arr(outcome.effects)) if (isObj(e)) effects.push(e);
    for (const key of ['H', 'h', 'hazard', 'consequence', 'consequences']) {
      const v = outcome[key];
      for (const t of arr(v)) if (isHTemplateLike(t)) H.push(t);
    }
    return { effects, H };
  }
  return { effects, H };
}

/** 选项/步骤的结果块：option.effects / option.H / option.hazard（不把 option.outcome 文本当 H）。 */
function outcomeFromOption(option) {
  if (!isObj(option)) return { effects: [], H: [] };
  const effects = [];
  for (const e of arr(option.effects)) if (isObj(e)) effects.push(e);
  if (isObj(option.effects) && typeof option.effects.hook === 'string') effects.push(option.effects);
  const H = [];
  for (const key of ['H', 'h', 'hazard']) for (const t of arr(option[key])) if (isHTemplateLike(t)) H.push(t);
  return { effects, H };
}

/** 应用结果块（typed hooks + H templates）。返回 {effects, outcomes, deferred, skipped, errors}；不抛（内容错误记日志）。 */
export function applyOutcome(state, source, ctx = {}) {
  const { effects, H } = normalizeOutcome(source);
  /** @type {any[]} */ const appliedEffects = [];
  /** @type {string[]} */ const outcomes = [];
  /** @type {string[]} */ const deferred = [];
  /** @type {string[]} */ const skipped = [];
  /** @type {string[]} */ const errors = [];
  for (const eff of effects) {
    try {
      const r = applyEffectHook(state, eff);
      if (r.status === 'applied') appliedEffects.push({ hook: eff.hook, ...(r.id !== undefined ? { id: r.id } : {}) });
      else if (r.status === 'deferred') deferred.push(eff.hook);
      else skipped.push(eff.hook);
    } catch (e) {
      if (e instanceof CoreError) errors.push(`${e.code}: ${e.message}`);
      else throw e;
    }
  }
  for (const tpl of H) {
    try {
      const params = { ...tpl };
      delete params.hook;
      const r = applyEffectHook(state, { hook: 'emit_consequence', params });
      if (r.status === 'applied' && r.id) outcomes.push(r.id);
      else if (r.status === 'deferred') deferred.push('emit_consequence');
      else if (r.status === 'skipped') skipped.push('emit_consequence');
    } catch (e) {
      if (e instanceof CoreError) errors.push(`${e.code}: ${e.message}`);
      else throw e;
    }
  }
  for (const err of errors) {
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'event_effect_invalid', ...(ctx.windowId ? { windowId: ctx.windowId } : {}), ...(ctx.nodeId ? { nodeId: ctx.nodeId } : {}), ...(ctx.eventId ? { eventId: ctx.eventId } : {}), error: err });
  }
  return { effects: appliedEffects, outcomes, deferred, skipped, errors };
}

/** 选项是否可用（conditions + executor）。 */
function evaluateOption(state, option) {
  const reasons = [];
  const cond = option.conditions ?? option.requires ?? option.requires_if ?? option.appears_if;
  if (cond !== undefined && cond !== null) {
    const c = resolveConditions(state, cond);
    if (!c.ok) {
      const failed = c.details.filter((d) => !d.ok).map((d) => d.cond);
      reasons.push(...failed.map((f) => `condition_unmet:${typeof f === 'string' ? f : 'predicate'}`));
    }
  }
  const exec = option.executor ?? option.executors ?? null;
  if (exec !== undefined && exec !== null) {
    const list = arr(exec);
    for (const e of list) {
      if (typeof e !== 'string' || !state.actors || !state.actors[e] || state.actors[e].status === 'removed') reasons.push(`executor_missing:${String(e)}`);
    }
    if (list.length === 0) reasons.push('executor_missing');
  }
  return { available: reasons.length === 0, reasons };
}

function isOnce(def) {
  return field(def, ONCE_KEYS) === true || field(def, REPEATABLE_KEYS) === false;
}
function cooldownOf(def) {
  return Math.max(0, num(field(def, COOLDOWN_KEYS)) ?? 0);
}
function runtimeOf(def) {
  if (!def._runtime || typeof def._runtime !== 'object') def._runtime = { count: 0, lastTriggerYear: null, lastResolvedYear: null };
  return def._runtime;
}

// ---------------------------------------------------------------------------
// W6：结构阈值（领域量）触发 — 内容驱动，不写死数值
//   thresholds / register_thresholds: [{ register|registerId|name, region?, op:'gte'|'lte'|'gt'|'lt', value, years? }]
//   - register = state.registers[region][register] 的键名（如 rice_tons）；region 省略 → 扫描所有持有该 register 的区域（任一满足）
//   - years = 该阈值「连续满足」的年数（默认 1；sinceYear 起算，含当年；中断重置；同一年不重复计时；跳年不连续 → 重置）
//   - 连续性记录在 state.structuralThresholds[key]（惰性创建；仅带 thresholds 的定义才会建该字段 → 无阈值时 W5 状态/tickLog 完全不变）
//   - 未解析（register 缺失/区域缺失/未知 op/非法 value）→ 视为未满足（不触发，不造假），noteOnce 记录
// ---------------------------------------------------------------------------
/** @param {any} state */
export function ensureThresholdState(state) {
  if (!state.structuralThresholds || typeof state.structuralThresholds !== 'object') state.structuralThresholds = {};
  return state.structuralThresholds;
}

/** 阈值原始列表；无阈值（未给/空数组）→ null。 */
function thresholdList(def) {
  let raw = field(def, THRESHOLD_KEYS);
  if (raw === undefined || raw === null) return null;
  const list = arr(raw).filter(isObj);
  return list.length > 0 ? list : null;
}

/** 归一化单条阈值。 */
function normThreshold(t) {
  if (!isObj(t)) return { ok: false, reason: 'threshold_invalid' };
  const registerRaw = t.register ?? t.registerId ?? t.register_id ?? t.name ?? t.registerName ?? t.register_name;
  const register = typeof registerRaw === 'string' ? registerRaw.trim().replace(/^(register|reg)\./i, '') : '';
  let op = t.op ?? t.operator ?? t.cmp ?? 'gte';
  if (typeof op === 'string') op = op.trim();
  op = THRESHOLD_OP_ALIAS[op] ?? op;
  const value = num(t.value ?? t.threshold ?? t.target);
  const yearsRaw = num(t.years ?? t.sustainYears ?? t.sustain_years ?? t.consecutiveYears ?? t.consecutive_years);
  const years = Math.max(1, Math.floor(yearsRaw ?? 1));
  const regionRaw = t.region ?? t.regionId ?? t.region_id ?? null;
  const region = typeof regionRaw === 'string' && regionRaw ? regionRaw : isObj(regionRaw) && typeof (regionRaw.id ?? regionRaw.regionId ?? regionRaw.name) === 'string' ? (regionRaw.id ?? regionRaw.regionId ?? regionRaw.name) : null;
  if (!register) return { ok: false, reason: 'threshold_missing_register' };
  if (!THRESHOLD_OPS.includes(op)) return { ok: false, reason: 'threshold_bad_op', register };
  if (value === null) return { ok: false, reason: 'threshold_bad_value', register, op };
  return { ok: true, register, region, op, value, years };
}

function cmpValue(op, current, value) {
  if (op === 'gte') return current >= value;
  if (op === 'lte') return current <= value;
  if (op === 'gt') return current > value;
  return current < value;
}

/** 读取阈值当前值：指定 region → 该区；否则扫描所有持有该 register 的区域（任一满足即满足）。 */
function readThreshold(state, t) {
  /** @type {Array<{region:string|null, value:number, unit:string|null}>} */
  const candidates = [];
  /** @type {Array<{region:string|null, value:number, unit:string|null, satisfied:boolean}>} */
  const values = [];
  const regs = state.registers && typeof state.registers === 'object' ? state.registers : {};
  const regions = t.region ? [t.region] : Object.keys(regs);
  for (const regionId of regions) {
    const row = regs[regionId] && typeof regs[regionId] === 'object' ? regs[regionId][t.register] : undefined;
    if (row === undefined || row === null) continue;
    const v = typeof row === 'number' ? row : row.value;
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    const unit = typeof row === 'object' && row && typeof row.unit === 'string' ? row.unit : null;
    const sat = cmpValue(t.op, v, t.value);
    candidates.push({ region: regionId, value: v, unit });
    values.push({ region: regionId, value: v, unit, satisfied: sat });
  }
  if (candidates.length === 0) return { resolved: false, reason: t.region ? `register_missing:${t.region}:${t.register}` : `register_missing:${t.register}`, satisfied: false, candidates: [], values: [], current: null, unit: null, region: t.region };
  return {
    resolved: true,
    reason: null,
    satisfied: candidates.some((c) => cmpValue(t.op, c.value, t.value)),
    candidates,
    values,
    current: candidates[0].value,
    unit: candidates[0].unit ?? null,
    region: candidates[0].region ?? null,
  };
}

/**
 * 评估一个定义的阈值（更新持续年状态；除非 options.commit===false 只读）。
 * @param {any} state @param {any} def @param {number} year @param {string} [kind] @param {{commit?:boolean}} [options]
 * @returns {{has:boolean, ok:boolean, details:any[]}}
 */
export function evaluateThresholds(state, def, year, kind = 'event', options = {}) {
  const list = thresholdList(def);
  if (!list) return { has: false, ok: true, details: [] };
  const commit = options.commit !== false;
  const defId = isObj(def) && typeof def.id === 'string' && def.id ? def.id : '?';
  const tracker = state.structuralThresholds && typeof state.structuralThresholds === 'object' ? state.structuralThresholds : null;
  /** @type {any[]} */
  const details = [];
  for (let i = 0; i < list.length; i++) {
    const t = normThreshold(list[i]);
    const key = `${kind}:${defId}:${i}`;
    if (!t.ok) {
      details.push({ key, index: i, resolved: false, reason: t.reason, met: false, satisfied: false, sinceYear: null, sustainedYears: 0, requiredYears: 1, register: t.register ?? null, region: null, op: t.op ?? null, value: t.value ?? null, current: null, unit: null, values: [] });
      if (commit) noteOnce(state, `threshold_invalid:${key}:${t.reason}`, { targetId: defId, targetType: kind === 'node' ? 'nodeDef' : kind === 'failure' ? 'failureCondition' : 'eventDef', note: `threshold_invalid:${t.reason}` });
      continue;
    }
    const read = readThreshold(state, t);
    if (commit && !read.resolved) noteOnce(state, `threshold_unresolved:${key}:${read.reason}`, { targetId: defId, targetType: kind === 'node' ? 'nodeDef' : kind === 'failure' ? 'failureCondition' : 'eventDef', note: `threshold_unresolved:${read.reason}` });
    let st = tracker && tracker[key] && typeof tracker[key] === 'object' ? tracker[key] : null;
    let met;
    let sinceYear;
    const fresh = !st || typeof st.lastYear !== 'number' || year < st.lastYear;
    if (fresh) {
      met = read.satisfied;
      sinceYear = met ? year : null;
      if (commit && (!st || year >= st.lastYear || typeof st.lastYear !== 'number')) {
        if (!tracker) {
          // commit 时才建 tracker
          state.structuralThresholds = state.structuralThresholds && typeof state.structuralThresholds === 'object' ? state.structuralThresholds : {};
        }
        state.structuralThresholds[key] = { met, sinceYear, lastYear: year, current: read.current, unit: read.unit, values: read.values, register: t.register, region: read.region, op: t.op, value: t.value, requiredYears: t.years };
      }
    } else if (st.lastYear === year) {
      met = st.met === true;
      sinceYear = met ? st.sinceYear ?? year : null;
    } else {
      // st.lastYear < year：跨年推进；若中间跳过年份 → 连续性重置
      let prevMet = st.met === true;
      let prevSince = prevMet ? st.sinceYear ?? null : null;
      if (prevMet && st.lastYear !== year - 1) {
        prevMet = false;
        prevSince = null;
      }
      if (read.satisfied) {
        if (!prevMet || prevSince === null) prevSince = year;
        met = true;
        sinceYear = prevSince;
      } else {
        met = false;
        sinceYear = null;
      }
      if (commit) {
        st.met = met;
        st.sinceYear = sinceYear;
        st.lastYear = year;
        st.current = read.current;
        st.unit = read.unit;
        st.values = read.values;
        st.register = t.register;
        st.region = read.region;
        st.op = t.op;
        st.value = t.value;
        st.requiredYears = t.years;
      }
    }
    const sustainedYears = met ? year - sinceYear + 1 : 0;
    details.push({
      key,
      index: i,
      register: t.register,
      region: read.region,
      op: t.op,
      value: t.value,
      years: t.years,
      requiredYears: t.years,
      current: read.current,
      unit: read.unit,
      resolved: read.resolved,
      reason: read.reason,
      met,
      sinceYear: met ? sinceYear : null,
      sustainedYears,
      satisfied: met === true && sustainedYears >= t.years,
      values: read.values,
    });
  }
  const ok = details.length > 0 && details.every((d) => d.satisfied === true);
  return { has: true, ok, details };
}

/** 触发成功后重置该定义的阈值连续年（下次再触发需重新连续满足 years 年；同一年因 met=false 不重复触发）。 */
function resetThresholdProgress(state, def, kind) {
  const list = thresholdList(def);
  if (!list) return;
  const tracker = state.structuralThresholds && typeof state.structuralThresholds === 'object' ? state.structuralThresholds : null;
  if (!tracker) return;
  const defId = isObj(def) && typeof def.id === 'string' && def.id ? def.id : '?';
  for (let i = 0; i < list.length; i++) {
    const st = tracker[`${kind}:${defId}:${i}`];
    if (st && typeof st === 'object') {
      st.met = false;
      st.sinceYear = null;
    }
  }
}

/** 列出阈值连续状态（只读；供检查/测试/UI；未评估过的定义不出现）。 */
export function listThresholdStates(state) {
  const tracker = state && state.structuralThresholds && typeof state.structuralThresholds === 'object' ? state.structuralThresholds : {};
  const year = state && typeof state.currentYear === 'number' ? state.currentYear : null;
  const list = Object.entries(tracker).map(([key, st]) => {
    if (!isObj(st)) return null;
    const sustainedYears = st.met === true && typeof st.sinceYear === 'number' && typeof year === 'number' ? year - st.sinceYear + 1 : st.met === true ? 1 : 0;
    return {
      key,
      register: st.register ?? null,
      region: st.region ?? null,
      op: st.op ?? null,
      value: st.value ?? null,
      current: st.current ?? null,
      unit: st.unit ?? null,
      values: arr(st.values),
      requiredYears: st.requiredYears ?? 1,
      met: st.met === true,
      sinceYear: st.met === true ? st.sinceYear ?? null : null,
      sustainedYears,
      lastEvaluatedYear: st.lastYear ?? null,
      satisfied: st.met === true && sustainedYears >= (st.requiredYears ?? 1),
    };
  }).filter(Boolean);
  return { ok: true, year, count: list.length, thresholds: list };
}

/** facts/flags（W6：与 appears_if 并列，全部满足才触发）。数组或单值；字符串/谓词对象/条件名。 */
function extraTriggerConditions(def) {
  const out = [];
  for (const key of ['facts', 'flags']) {
    const v = field(def, [key]);
    if (v === undefined || v === null) continue;
    if (isObj(v) && !Array.isArray(v) && v.kind === undefined) {
      for (const [k, val] of Object.entries(v)) if (val === true || val === 1 || val === 'true' || isObj(val) || Array.isArray(val)) out.push(k);
      continue;
    }
    for (const x of arr(v)) {
      if (typeof x === 'string' && x) out.push(x);
      else if (isObj(x) || typeof x === 'boolean') out.push(x);
    }
  }
  return out;
}

function triggerGate(state, def, year, kind = 'event') {
  const rt = runtimeOf(def);
  if (isOnce(def) && rt.count > 0) return { ok: false, reason: 'once_used' };
  const cd = cooldownOf(def);
  if (rt.lastResolvedYear !== null && rt.lastResolvedYear !== undefined && year - rt.lastResolvedYear < cd) return { ok: false, reason: 'cooldown' };
  // W6：阈值（先评估以持续计数；无阈值 → 不触碰 state）
  const thr = evaluateThresholds(state, def, year, kind, { commit: true });
  const appears = field(def, APPEARS_KEYS);
  const hasAppears = appears !== undefined && appears !== null && !(Array.isArray(appears) && appears.length === 0);
  const cannot = field(def, CANNOT_KEYS);
  if (cannot !== undefined && cannot !== null) {
    const c = resolveConditions(state, cannot);
    if (c.ok) return { ok: false, reason: 'cannot_if' };
  }
  if (hasAppears) {
    const c = resolveConditions(state, appears);
    if (!c.ok) return { ok: false, reason: 'conditions_not_met' };
  }
  const extra = extraTriggerConditions(def);
  if (extra.length > 0) {
    let c;
    try {
      c = resolveConditions(state, extra);
    } catch (e) {
      if (e instanceof CoreError) c = { ok: false, details: [], failed: extra, unresolved: extra };
      else throw e;
    }
    if (!c.ok) return { ok: false, reason: 'conditions_not_met', details: c.details };
  }
  if (thr.has && !thr.ok) {
    return { ok: false, reason: thr.details.some((d) => d.met === true) ? 'threshold_years_not_sustained' : 'thresholds_not_met', thresholds: thr.details };
  }
  const prob = field(def, PROB_KEYS);
  if (prob !== undefined && prob !== null) {
    if (typeof prob !== 'number' || !Number.isFinite(prob) || prob < 0 || prob > 1) {
      noteOnce(state, `event_bad_probability:${def.id}`, { targetId: def.id, note: 'event_bad_probability' });
      return { ok: false, reason: 'bad_probability' };
    }
    if (prob <= 0) return { ok: false, reason: 'probability_zero' };
    if (prob < 1) {
      if (!chanceEvent(state, prob, `event.${def.id}`, { eventId: def.id })) return { ok: false, reason: 'probability_roll' };
    }
  } else if (!hasAppears && !thr.has && extra.length === 0) {
    noteOnce(state, `event_no_trigger_conditions:${def.id}`, { targetId: def.id, targetType: 'eventOrNodeDef', note: 'trigger_conditions_absent' });
    return { ok: false, reason: 'no_trigger_conditions' };
  }
  return { ok: true, ...(thr.has ? { thresholds: thr.details } : {}) };
}

/** 阈值依据快照（供窗口/节点实例与视图；只保留可复核字段）。 */
function thresholdEvidenceOf(gate) {
  if (!gate || !Array.isArray(gate.thresholds)) return [];
  return gate.thresholds.map((t) => ({
    register: t.register ?? null,
    region: t.region ?? null,
    op: t.op ?? null,
    value: t.value ?? null,
    unit: t.unit ?? null,
    current: t.current ?? null,
    values: arr(t.values),
    requiredYears: t.requiredYears ?? t.years ?? 1,
    sinceYear: t.sinceYear ?? null,
    sustainedYears: t.sustainedYears ?? 0,
    met: t.met === true,
    resolved: t.resolved === true,
  }));
}

function precursorList(def) {
  return arr(field(def, PRECURSOR_KEYS)).map((p) => (typeof p === 'string' ? p : JSON.stringify(p)));
}

/**
 * 触发满足条件的事件定义 → 新建 pending 窗口（写 state.log / counters；不改 tickLog）。
 * @param {any} state @param {{year?:number}} [options]
 */
export function collectEventWindows(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', triggered: [] };
  ensureEventState(state);
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  const defs = state.eventDefs && typeof state.eventDefs === 'object' ? state.eventDefs : {};
  /** @type {any[]} */
  const triggered = [];
  for (const [defId, rawDef] of Object.entries(defs)) {
    if (!isObj(rawDef)) continue;
    const def = rawDef;
    const id = typeof def.id === 'string' && def.id ? def.id : defId;
    if (def.id === undefined) def.id = id;
    // 同定义已有 pending 窗口 → 不重复触发
    if (Object.values(state.eventWindows).some((w) => w && w.eventDefId === id && w.status === 'pending')) continue;
    const gate = triggerGate(state, def, year);
    if (!gate.ok) continue;
    const rt = runtimeOf(def);
    const thresholdEvidence = thresholdEvidenceOf(gate);
    state.counters.seq.windows = (state.counters.seq.windows | 0) + 1;
    const windowId = `win.${id}.${state.counters.seq.windows}`;
    const winYears = Math.max(0, num(field(def, WINDOW_KEYS)) ?? 1);
    const dueYear = year + winYears;
    const window = {
      windowId,
      eventDefId: id,
      eventId: typeof def.eventId === 'string' ? def.eventId : id,
      seatId: state.seatId ?? null,
      name: def.name ?? def.title ?? id,
      summary: def.summary ?? def.description ?? def.text ?? null,
      triggeredYear: year,
      dueYear,
      status: 'pending',
      severity: field(def, SEVERITY_KEYS) ?? 'normal',
      ignorable: field(def, IGNORABLE_KEYS) !== false,
      precursor: precursorList(def),
      optionIds: arr(def.options).filter(isObj).map((o) => o.id).filter((x) => typeof x === 'string'),
      evidence_refs: arr(def.evidence_refs ?? def.sources),
      ...(thresholdEvidence.length > 0 ? { thresholdEvidence } : {}),
    };
    state.eventWindows[windowId] = window;
    rt.count = (rt.count | 0) + 1;
    rt.lastTriggerYear = year;
    state.counters.events.windowsTriggered += 1;
    if (thresholdEvidence.length > 0) resetThresholdProgress(state, def, 'event');
    logEvent(state, 'event_triggered', { windowId, eventId: window.eventId, eventDefId: id, dueYear, name: window.name, ...(thresholdEvidence.length > 0 ? { thresholds: thresholdEvidence } : {}) });
    // 触发当刻的立即效果（可选）
    const immediate = applyOutcome(state, { effects: field(def, EFFECTS_KEYS), H: field(def, H_KEYS) }, { windowId, eventId: window.eventId, eventIdDef: id });
    triggered.push({ windowId, eventId: window.eventId, eventDefId: id, name: window.name, triggeredYear: year, dueYear, ...(thresholdEvidence.length > 0 ? { thresholds: thresholdEvidence } : {}), ...(immediate.effects.length + immediate.outcomes.length > 0 ? { immediate: { effects: immediate.effects, outcomes: immediate.outcomes, deferred: immediate.deferred, errors: immediate.errors } } : {}) });
  }
  return { ok: true, year, triggered };
}

/** 事件窗口对外的只读视图（含实时选项可用性）。 */
function windowView(state, w) {
  const def = state.eventDefs && state.eventDefs[w.eventDefId] ? state.eventDefs[w.eventDefId] : null;
  const options = def ? arr(def.options).filter(isObj).map((o) => {
    const av = evaluateOption(state, o);
    return { id: o.id ?? null, label: o.label ?? o.text ?? o.id ?? null, text: o.text ?? null, available: av.available, reasons: av.reasons };
  }) : [];
  return {
    windowId: w.windowId,
    eventId: w.eventId ?? null,
    eventDefId: w.eventDefId ?? null,
    name: w.name ?? null,
    summary: w.summary ?? null,
    triggeredYear: w.triggeredYear ?? null,
    dueYear: w.dueYear ?? null,
    yearsLeft: typeof state.currentYear === 'number' && typeof w.dueYear === 'number' ? w.dueYear - state.currentYear : null,
    status: w.status,
    severity: w.severity ?? null,
    ignorable: w.ignorable !== false,
    precursor: arr(w.precursor),
    options,
    defaultOutcome: def ? (def.defaultOutcome ?? def.defaultEvolution ?? def.default ?? null) : null,
    evidence_refs: arr(w.evidence_refs),
    thresholdEvidence: arr(w.thresholdEvidence),
    ...(w.status !== 'pending' ? { resolvedYear: w.resolvedYear ?? null, optionId: w.optionId ?? null, ignored: w.ignored === true, result: w.result ?? null } : {}),
  };
}

/**
 * 列出事件窗口（默认仅 pending；status:'all' 或具体状态）。
 * @param {any} state @param {{status?:string}} [options]
 */
export function listEventWindows(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', windows: [] };
  ensureEventState(state);
  const want = options.status ?? 'pending';
  const list = Object.values(state.eventWindows).filter((w) => w && (want === 'all' || w.status === want));
  return { ok: true, status: 'available', count: list.length, windows: list.map((w) => windowView(state, w)) };
}

/**
 * 解决/忽略一个 pending 事件窗口（真实改变 state）。
 * @param {any} state @param {{windowId:string, optionId?:string, ignore?:boolean, by?:string}} [params]
 */
export function resolveEventWindow(state, params = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state' };
  ensureEventState(state);
  // W9：终年后玩家动作被拒（时间轴终点；已 pending 的窗口保持原状，不再可处置）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null, windowId: typeof params.windowId === 'string' ? params.windowId : null, reasons: ['terminal_year'] };
  const windowId = typeof params.windowId === 'string' ? params.windowId : null;
  if (!windowId) return { ok: false, status: 'invalid', code: 'E_EVENT_WINDOW', message: 'windowId 必填', reasons: ['windowId_required'] };
  const w = state.eventWindows[windowId];
  if (!w) return { ok: false, status: 'not_found', windowId, reasons: ['window_not_found'] };
  if (w.status !== 'pending') return { ok: false, status: 'not_pending', windowId, windowStatus: w.status, reasons: ['window_not_pending'] };
  const def = state.eventDefs && state.eventDefs[w.eventDefId] ? state.eventDefs[w.eventDefId] : null;
  const year = state.currentYear;
  const ignore = params.ignore === true || params.optionId === undefined || params.optionId === null;
  let option = null;
  if (ignore) {
    if (params.ignore === true && w.ignorable === false) return { ok: false, status: 'not_available', windowId, reasons: ['not_ignorable'] };
  } else {
    const options = def ? arr(def.options).filter(isObj) : [];
    option = options.find((o) => o.id === params.optionId) ?? null;
    if (!option) return { ok: false, status: 'invalid', code: 'E_EVENT_OPTION', windowId, reasons: ['option_not_found'] };
    const av = evaluateOption(state, option);
    if (!av.available) return { ok: false, status: 'not_available', windowId, optionId: params.optionId, reasons: av.reasons };
  }
  const source = ignore ? (def ? { effects: field(def, EFFECTS_KEYS), H: field(def, H_KEYS) } : null) : outcomeFromOption(option);
  // 忽略时用默认演化；注意 defaultOutcome 里可能含 effects/H；没有则无效果
  const sourceIgnore = ignore ? (def ? (def.defaultOutcome ?? def.defaultEvolution ?? def.default ?? null) : null) : source;
  const applied = applyOutcome(state, ignore ? sourceIgnore : source, { windowId, eventId: w.eventId, optionId: ignore ? null : params.optionId });
  w.status = ignore ? 'ignored' : 'resolved';
  w.resolvedYear = year;
  w.optionId = ignore ? null : params.optionId;
  w.ignored = ignore;
  w.resolvedBy = typeof params.by === 'string' ? params.by : ignore ? 'ignored' : 'option';
  w.result = { effects: applied.effects, outcomes: applied.outcomes, errors: applied.errors };
  if (def) runtimeOf(def).lastResolvedYear = year;
  state.counters.events.windowsResolved += 1;
  const rec = { windowId, eventId: w.eventId ?? null, optionId: ignore ? null : params.optionId, ignored: ignore, resolvedYear: year, outcomes: applied.outcomes, effects: applied.effects, deferred: applied.deferred, errors: applied.errors };
  logEvent(state, 'event_resolved', rec);
  tickEvent(state, 'event_resolved', rec);
  return { ok: true, status: ignore ? 'ignored' : 'resolved', ...rec };
}

/**
 * 到期未解决的 pending 事件窗口 → 应用默认演化（status 'auto'）。由 events 阶段或显式调用。
 * @param {any} state @param {{year?:number}} [options]
 */
export function autoResolveDueWindows(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', resolved: [] };
  ensureEventState(state);
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  /** @type {any[]} */
  const resolved = [];
  for (const w of Object.values(state.eventWindows)) {
    if (!w || w.status !== 'pending') continue;
    if (typeof w.dueYear !== 'number' || w.dueYear > year) continue;
    const def = state.eventDefs && state.eventDefs[w.eventDefId] ? state.eventDefs[w.eventDefId] : null;
    const source = def ? (def.defaultOutcome ?? def.defaultEvolution ?? def.default ?? null) : null;
    const applied = applyOutcome(state, source, { windowId: w.windowId, eventId: w.eventId });
    w.status = 'auto';
    w.resolvedYear = year;
    w.optionId = null;
    w.ignored = true;
    w.resolvedBy = 'auto_due';
    w.result = { effects: applied.effects, outcomes: applied.outcomes, errors: applied.errors };
    if (def) runtimeOf(def).lastResolvedYear = year;
    state.counters.events.windowsAuto += 1;
    const rec = { windowId: w.windowId, eventId: w.eventId ?? null, eventDefId: w.eventDefId ?? null, dueYear: w.dueYear, resolvedYear: year, outcomes: applied.outcomes, effects: applied.effects, deferred: applied.deferred, errors: applied.errors };
    logEvent(state, 'event_auto_resolved', rec);
    resolved.push(rec);
  }
  return { ok: true, year, resolved };
}

// ---------------------------------------------------------------------------
// 重要节点
// ---------------------------------------------------------------------------

function hasOpenNode(state, defId) {
  return Object.values(state.nodeInstances).some((n) => n && n.nodeDefId === defId && (n.status === 'pending' || n.status === 'active'));
}

/**
 * 触发满足条件的重要节点定义 → 新建 pending 节点实例（写 state.log/counters）。
 * @param {any} state @param {{year?:number}} [options]
 */
export function triggerNodes(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', triggered: [] };
  ensureEventState(state);
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  const defs = state.nodeDefs && typeof state.nodeDefs === 'object' ? state.nodeDefs : {};
  /** @type {any[]} */
  const triggered = [];
  for (const [defId, rawDef] of Object.entries(defs)) {
    if (!isObj(rawDef)) continue;
    const def = rawDef;
    const id = typeof def.id === 'string' && def.id ? def.id : defId;
    if (def.id === undefined) def.id = id;
    if (hasOpenNode(state, id)) continue;
    const gate = triggerGate(state, def, year, 'node');
    if (!gate.ok) continue;
    const rt = runtimeOf(def);
    const thresholdEvidence = thresholdEvidenceOf(gate);
    state.counters.seq.nodes = (state.counters.seq.nodes | 0) + 1;
    const nodeId = `node.${id}.${state.counters.seq.nodes}`;
    const deadlineYears = Math.max(0, num(field(def, DEADLINE_KEYS)) ?? 1);
    const dueYear = year + deadlineYears;
    const inst = {
      nodeId,
      nodeDefId: id,
      seatId: state.seatId ?? null,
      name: def.name ?? def.title ?? id,
      summary: def.summary ?? def.description ?? def.text ?? null,
      triggeredYear: year,
      dueYear,
      status: 'pending',
      stepIndex: 0,
      stepCount: arr(def.steps).length,
      startedYear: null,
      lastStepYear: null,
      resolvedYear: null,
      severity: field(def, SEVERITY_KEYS) ?? 'major',
      precursor: precursorList(def),
      history: [],
      evidence_refs: arr(def.evidence_refs ?? def.sources),
      ...(thresholdEvidence.length > 0 ? { thresholdEvidence } : {}),
    };
    state.nodeInstances[nodeId] = inst;
    rt.count = (rt.count | 0) + 1;
    rt.lastTriggerYear = year;
    state.counters.events.nodesTriggered += 1;
    if (thresholdEvidence.length > 0) resetThresholdProgress(state, def, 'node');
    logEvent(state, 'node_triggered', { nodeId, nodeDefId: id, dueYear, name: inst.name, ...(thresholdEvidence.length > 0 ? { thresholds: thresholdEvidence } : {}) });
    const immediate = applyOutcome(state, { effects: field(def, EFFECTS_KEYS), H: field(def, H_KEYS) }, { nodeId, nodeDefId: id });
    triggered.push({ nodeId, nodeDefId: id, name: inst.name, triggeredYear: year, dueYear, ...(thresholdEvidence.length > 0 ? { thresholds: thresholdEvidence } : {}), ...(immediate.effects.length + immediate.outcomes.length > 0 ? { immediate: { effects: immediate.effects, outcomes: immediate.outcomes, errors: immediate.errors } } : {}) });
  }
  return { ok: true, year, triggered };
}

function currentStepView(state, inst, def) {
  if (!def) return null;
  if (inst.status !== 'pending' && inst.status !== 'active') return null;
  const steps = arr(def.steps);
  const step = steps[inst.stepIndex];
  if (!isObj(step)) return null;
  return {
    prompt: step.prompt ?? step.title ?? step.text ?? step.summary ?? null,
    options: arr(step.options).filter(isObj).map((o) => {
      const av = evaluateOption(state, o);
      return { id: o.id ?? null, label: o.label ?? o.text ?? o.id ?? null, text: o.text ?? null, available: av.available, reasons: av.reasons };
    }),
  };
}

/** 节点实例只读视图。 */
function nodeView(state, n) {
  const def = state.nodeDefs && state.nodeDefs[n.nodeDefId] ? state.nodeDefs[n.nodeDefId] : null;
  return {
    nodeId: n.nodeId,
    nodeDefId: n.nodeDefId ?? null,
    name: n.name ?? null,
    summary: n.summary ?? null,
    status: n.status,
    triggeredYear: n.triggeredYear ?? null,
    dueYear: n.dueYear ?? null,
    yearsLeft: typeof state.currentYear === 'number' && typeof n.dueYear === 'number' ? n.dueYear - state.currentYear : null,
    stepIndex: n.stepIndex ?? 0,
    stepCount: n.stepCount ?? (def ? arr(def.steps).length : 0),
    severity: n.severity ?? null,
    precursor: arr(n.precursor),
    currentStep: currentStepView(state, n, def),
    historyLength: arr(n.history).length,
    ...(n.status === 'resolved' || n.status === 'expired' ? { resolvedYear: n.resolvedYear ?? null } : {}),
    evidence_refs: arr(n.evidence_refs),
    thresholdEvidence: arr(n.thresholdEvidence),
  };
}

/**
 * 列出节点实例（默认全部；status: 'pending'|'active'|'resolved'|'expired'|'open'（pending+active））。
 * @param {any} state @param {{status?:string}} [options]
 */
export function listNodes(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', nodes: [] };
  ensureEventState(state);
  const want = options.status ?? 'all';
  const list = Object.values(state.nodeInstances).filter((n) => {
    if (!n) return false;
    if (want === 'all') return true;
    if (want === 'open') return n.status === 'pending' || n.status === 'active';
    return n.status === want;
  });
  return { ok: true, status: 'available', count: list.length, nodes: list.map((n) => nodeView(state, n)) };
}

/**
 * 推进一个节点实例一步（默认/指定选项）。首次调用使 pending→active；走完所有步 → aftermath → resolved；无可用选项 → defaultOutcome → expired。
 * @param {any} state @param {{nodeId:string, optionId?:string, by?:string}} [params]
 */
export function advanceNodeStep(state, params = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state' };
  ensureEventState(state);
  // W9：终年后玩家动作被拒（时间轴终点；未决节点保持原状，不再可走步）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null, nodeId: typeof params.nodeId === 'string' ? params.nodeId : null, reasons: ['terminal_year'] };
  const nodeId = typeof params.nodeId === 'string' ? params.nodeId : null;
  if (!nodeId) return { ok: false, status: 'invalid', code: 'E_NODE_ID', message: 'nodeId 必填', reasons: ['nodeId_required'] };
  const inst = state.nodeInstances[nodeId];
  if (!inst) return { ok: false, status: 'not_found', nodeId, reasons: ['node_not_found'] };
  if (inst.status !== 'pending' && inst.status !== 'active') return { ok: false, status: 'not_active', nodeId, nodeStatus: inst.status, reasons: ['node_not_active'] };
  const def = state.nodeDefs && state.nodeDefs[inst.nodeDefId] ? state.nodeDefs[inst.nodeDefId] : null;
  const steps = def ? arr(def.steps) : [];
  if (!def || steps.length === 0) {
    inst.status = 'expired';
    inst.resolvedYear = state.currentYear;
    state.counters.events.nodesExpired += 1;
    logEvent(state, 'node_expired', { nodeId, nodeDefId: inst.nodeDefId ?? null, reason: 'node_def_missing_or_no_steps' });
    tickEvent(state, 'node_step', { nodeId, nodeDefId: inst.nodeDefId ?? null, stepIndex: inst.stepIndex ?? 0, optionId: null, defaulted: true, status: 'expired', reason: 'node_def_missing_or_no_steps', outcomes: [], effects: [], errors: [] });
    return { ok: true, status: 'expired', nodeId, nodeDefId: inst.nodeDefId ?? null, reasons: ['node_def_missing_or_no_steps'], outcomes: [], effects: [] };
  }
  if (inst.status === 'pending') {
    inst.status = 'active';
    inst.startedYear = state.currentYear;
  }
  const step = steps[inst.stepIndex];
  if (!isObj(step)) {
    inst.stepIndex = steps.length;
    inst.status = 'resolved';
    inst.resolvedYear = state.currentYear;
    state.counters.events.nodesResolved += 1;
    return { ok: true, status: 'resolved', nodeId, stepIndex: inst.stepIndex, stepIndexTotal: steps.length, outcomes: [], effects: [], defaulted: true };
  }
  const options = arr(step.options).filter(isObj);
  let chosen = null;
  let defaulted = false;
  if (params.optionId !== undefined && params.optionId !== null) {
    chosen = options.find((o) => o.id === params.optionId) ?? null;
    if (!chosen) return { ok: false, status: 'invalid', code: 'E_NODE_OPTION', nodeId, stepIndex: inst.stepIndex, reasons: ['option_not_found'] };
    const av = evaluateOption(state, chosen);
    if (!av.available) return { ok: false, status: 'not_available', nodeId, stepIndex: inst.stepIndex, optionId: params.optionId, reasons: av.reasons };
  } else {
    defaulted = true;
    const defOpt = step.default ?? step.defaultOption ?? step.default_option ?? null;
    if (defOpt !== null && defOpt !== undefined) {
      const cand = options.find((o) => o.id === defOpt);
      if (cand && evaluateOption(state, cand).available) chosen = cand;
    }
    if (!chosen) {
      for (const o of options) {
        if (evaluateOption(state, o).available) {
          chosen = o;
          break;
        }
      }
    }
  }
  const year = state.currentYear;
  const prevStep = inst.stepIndex;
  if (!chosen) {
    // 无可用选项 → 默认演化 → expired
    const source = def.defaultOutcome ?? def.defaultEvolution ?? def.default ?? null;
    const applied = applyOutcome(state, source, { nodeId, nodeDefId: inst.nodeDefId });
    inst.status = 'expired';
    inst.resolvedYear = year;
    inst.history = arr(inst.history);
    inst.history.push({ year, stepIndex: prevStep, optionId: null, defaulted: true, expired: true, effects: applied.effects, outcomes: applied.outcomes, errors: applied.errors });
    runtimeOf(def).lastResolvedYear = year;
    state.counters.events.nodesExpired += 1;
    const rec = { nodeId, nodeDefId: inst.nodeDefId ?? null, stepIndex: prevStep, optionId: null, defaulted: true, status: 'expired', outcomes: applied.outcomes, effects: applied.effects, errors: applied.errors, reason: 'no_available_option' };
    logEvent(state, 'node_expired', { nodeId, nodeDefId: inst.nodeDefId ?? null, reason: 'no_available_option', outcomes: applied.outcomes, effects: applied.effects });
    tickEvent(state, 'node_step', rec);
    return { ok: true, ...rec, message: '无可用选项：已应用默认演化并结束节点' };
  }
  const applied = applyOutcome(state, outcomeFromOption(chosen), { nodeId, nodeDefId: inst.nodeDefId, optionId: chosen.id, stepIndex: prevStep });
  inst.history = arr(inst.history);
  inst.history.push({ year, stepIndex: prevStep, optionId: chosen.id ?? null, defaulted, effects: applied.effects, outcomes: applied.outcomes, errors: applied.errors });
  inst.stepIndex = prevStep + 1;
  inst.lastStepYear = year;
  state.counters.events.nodeSteps += 1;
  let status = 'step';
  let aftermath = null;
  if (inst.stepIndex >= steps.length) {
    inst.status = 'resolved';
    inst.resolvedYear = year;
    inst.stepIndex = steps.length;
    state.counters.events.nodesResolved += 1;
    runtimeOf(def).lastResolvedYear = year;
    if (def.aftermath !== undefined && def.aftermath !== null) {
      const aft = applyOutcome(state, def.aftermath, { nodeId, nodeDefId: inst.nodeDefId });
      aftermath = { outcomes: aft.outcomes, effects: aft.effects, deferred: aft.deferred, skipped: aft.skipped, errors: aft.errors };
    }
    status = 'resolved';
    logEvent(state, 'node_resolved', { nodeId, nodeDefId: inst.nodeDefId ?? null, outcomes: [...applied.outcomes, ...(aftermath ? aftermath.outcomes : [])], effects: [...applied.effects, ...(aftermath ? aftermath.effects : [])] });
  }
  const rec = {
    nodeId,
    nodeDefId: inst.nodeDefId ?? null,
    stepIndex: prevStep,
    stepIndexTotal: steps.length,
    optionId: chosen.id ?? null,
    defaulted,
    status,
    outcomes: applied.outcomes,
    effects: applied.effects,
    deferred: applied.deferred,
    skipped: applied.skipped,
    errors: applied.errors,
    ...(aftermath ? { aftermath } : {}),
  };
  logEvent(state, 'node_step', { nodeId, nodeDefId: inst.nodeDefId ?? null, stepIndex: prevStep, optionId: chosen.id ?? null, defaulted, status, outcomes: applied.outcomes, effects: applied.effects });
  tickEvent(state, 'node_step', rec);
  return { ok: true, ...rec };
}

/**
 * 到期仍未开始（pending 且 dueYear <= year）的节点 → 应用默认演化 → 'expired'。
 * @param {any} state @param {{year?:number}} [options]
 */
export function autoResolveDueNodes(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', expired: [] };
  ensureEventState(state);
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  /** @type {any[]} */
  const expired = [];
  for (const inst of Object.values(state.nodeInstances)) {
    if (!inst || inst.status !== 'pending') continue;
    if (typeof inst.dueYear !== 'number' || inst.dueYear > year) continue;
    const def = state.nodeDefs && state.nodeDefs[inst.nodeDefId] ? state.nodeDefs[inst.nodeDefId] : null;
    const source = def ? (def.defaultOutcome ?? def.defaultEvolution ?? def.default ?? null) : null;
    const applied = applyOutcome(state, source, { nodeId: inst.nodeId, nodeDefId: inst.nodeDefId });
    inst.status = 'expired';
    inst.resolvedYear = year;
    inst.history = arr(inst.history);
    inst.history.push({ year, stepIndex: inst.stepIndex ?? 0, optionId: null, defaulted: true, expired: true, effects: applied.effects, outcomes: applied.outcomes, errors: applied.errors });
    if (def) runtimeOf(def).lastResolvedYear = year;
    state.counters.events.nodesExpired += 1;
    const rec = { nodeId: inst.nodeId, nodeDefId: inst.nodeDefId ?? null, dueYear: inst.dueYear, resolvedYear: year, outcomes: applied.outcomes, effects: applied.effects, errors: applied.errors };
    logEvent(state, 'node_expired', rec);
    expired.push(rec);
  }
  return { ok: true, year, expired };
}

/**
 * 年步 events 阶段（tick 钩子；enableRules 注册；位于 flow 之后、phi 之前）。
 * 无 eventDefs/nodeDefs 且无 pending 窗口/节点 → 返回 false（ran:false）且不改 state（W0–W4 tickLog 不变）。
 * 顺序：触发新事件/节点 → 到期自动默认演化（含同 tick 新触发且 windowYears/deadlineYears=0 的即时默认）。
 * @param {any} state @param {any} [_ctx]
 */
export function runEventsStage(state, _ctx) {
  if (!rulesActive(state)) return false;
  const hasDefs =
    (state.eventDefs && typeof state.eventDefs === 'object' && Object.keys(state.eventDefs).length > 0) ||
    (state.nodeDefs && typeof state.nodeDefs === 'object' && Object.keys(state.nodeDefs).length > 0) ||
    (state.eventWindows && typeof state.eventWindows === 'object' && Object.values(state.eventWindows).some((w) => w && w.status === 'pending')) ||
    (state.nodeInstances && typeof state.nodeInstances === 'object' && Object.values(state.nodeInstances).some((n) => n && n.status === 'pending'));
  if (!hasDefs) return false;
  ensureRules(state);
  ensureEventState(state);
  const year = state.currentYear;
  /** @type {any[]} */
  const records = [];
    const t = collectEventWindows(state, { year });
    for (const x of t.triggered) records.push({ type: 'event_triggered', windowId: x.windowId, eventId: x.eventId, eventDefId: x.eventDefId, name: x.name, dueYear: x.dueYear, ...(x.thresholds && x.thresholds.length ? { thresholds: x.thresholds } : {}) });
  const a = autoResolveDueWindows(state, { year });
  for (const x of a.resolved) records.push({ type: 'event_auto_resolved', windowId: x.windowId, eventId: x.eventId, eventDefId: x.eventDefId, dueYear: x.dueYear, outcomes: x.outcomes, effects: x.effects });
  const tn = triggerNodes(state, { year });
    for (const x of tn.triggered) records.push({ type: 'node_triggered', nodeId: x.nodeId, nodeDefId: x.nodeDefId, name: x.name, dueYear: x.dueYear, ...(x.thresholds && x.thresholds.length ? { thresholds: x.thresholds } : {}) });
  const an = autoResolveDueNodes(state, { year });
  for (const x of an.expired) records.push({ type: 'node_expired', nodeId: x.nodeId, nodeDefId: x.nodeDefId, dueYear: x.dueYear, outcomes: x.outcomes, effects: x.effects });
  if (records.length > 0) state.tickLog.push({ seq: ++state.counters.seq.tick, year, kind: 'events', periodIndex: state.time.periodIndex, records });
  return undefined;
}
