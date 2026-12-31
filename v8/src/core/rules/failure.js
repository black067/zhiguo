/**
 * W6 自动失败/崩解判定 v1（结局 d 的失败终点；内容驱动；不写死剧本；无定义 → no-op）。
 *
 * 内容入口：pack `objects.failureConditions`（别名 failures/endings/collapseConditions/...）→ bundle 同名键 → 初始化时
 *   归一到 `state.failureConditions`（keyed by id）。无定义时不建 state.failureConditions / state.failureState。
 *
 * 定义（state.failureConditions[id]）：
 *   { id, name|title, kind:'collapse'|'conquest'|'revolution'|'deposition'|'fragmentation'|'fiscal_collapse'|'other',
 *     description|summary,
 *     appears_if|conditions（条件：字符串→conditionTable/事实/flag；谓词对象；数组全满足）, facts?/flags?（同 appears_if 并列，全满足）,
 *     thresholds?|register_thresholds?: [{ register|registerId|name, region?, op:'gte'|'lte'|'gt'|'lt', value, years? }],
 *     yearsToTrigger?|graceYears?（连续满足年数，默认 1）,
 *     evidence_refs?|sources?, whoBears?|who?, consequences?/effects?, H?|hazard? }
 *   语义：每年年步 ending 阶段（年度 flow→events→phi→execution 之后、periodSettlement 之前；由 core/tick.js 的可选 ending 钩子调用）
 *   评估：appears_if/conditions/facts/flags 全满足 且 thresholds 全满足（各自持续 years 年；见 events.js 阈值语义）
 *   → 该 failureCondition 的「连续满足年数」+1（中断重置，跳年视为中断）→ 连续满 yearsToTrigger 年
 *   → 自动写 state.ending（失败终点）；state.ended（若空）；state.log `ending_auto_failure`；state.tickLog `{kind:'ending', records:[{type:'ending_auto_failure',...}]}`。
 *   无定义 → runEndingStage 返回 false：不建字段、不写 tickLog、不改 tickLog/year.stages（W0–W5 行为完全不变）。
 *   已显式声明 ending（retireSeat/declareEnding）→ 不再自动覆盖；已自动 ending → 后续不再重复触发。
 *   无任何条件（无条件/无阈值）→ 永不触发（不写“必然崩解”）。未解析条件/缺失 register/未知 op/非法 value → 视为未满足 → 不触发（noteOnce 记录，不造假）。
 *   不写分数/排名/善良分/固定剧本；结构层不掷骰（确定性/存读档安全：全部为 state 普通可序列化字段）。
 *
 * 自动 ending 形态：
 *   state.ending = { declared:true, auto:true, kind:'failure', failureKind:<内容 kind>, failureConditionId,
 *                    year, triggeredYear, reason, title, summary, conditions[], thresholds[],
 *                    evidence_refs[], whoBears[], unaccounted[], how{...}, outcomes[], effects[], deferred[], errors[], declaredBy:'engine-auto' }
 *   state.ended（若空）= { reason:'failure', year, auto:true, failureConditionId }
 *   之后玩家动作走既有 seat_ended 守卫（decisions/goal-actions/policy 等返回 not_available reason 'seat_ended'）；
 *   时间可继续（advanceYear）；继任可用（state.ending.declared === true）；retireSeat/declareEnding → already_ended（不覆盖）。
 */

import { CoreError } from '../errors.js';
import { resolveConditions } from './conditions.js';
import { rulesActive, noteOnce } from './config.js';
import { evaluateThresholds, normalizeOutcome, applyOutcome } from './events.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const uniq = (xs) => [...new Set(xs)];

/** 内容 kind 允许值（其它字符串仍按内容原样记为 failureKind；空则 collapse）。 */
export const FAILURE_KINDS = Object.freeze(['collapse', 'conquest', 'revolution', 'deposition', 'fragmentation', 'fiscal_collapse', 'other']);

const APPEARS_KEYS = ['appears_if', 'conditions', 'when', 'trigger_conditions'];
const YEARS_KEYS = ['yearsToTrigger', 'years_to_trigger', 'graceYears', 'grace_years', 'sustainYears', 'sustain_years', 'consecutiveYears', 'consecutive_years', 'years'];
const EVIDENCE_KEYS = ['evidence_refs', 'sources', 'evidence'];
const WHO_KEYS = ['whoBears', 'who_bears', 'who', 'bearers'];
const H_KEYS = ['H', 'h', 'hazard'];
const CONSEQ_KEYS = ['consequences', 'consequence'];

/** 取定义字段（trigger 内优先于顶层；W5 事件/节点同口径）。 */
function ff(def, keys) {
  if (!isObj(def)) return undefined;
  if (isObj(def.trigger)) {
    for (const k of keys) if (def.trigger[k] !== undefined && def.trigger[k] !== null) return def.trigger[k];
  }
  for (const k of keys) if (def[k] !== undefined && def[k] !== null) return def[k];
  return undefined;
}

/** 惰性建 failure 运行态（只在有 failureConditions 且需要 commit/计时时调用 → 无定义状态不被触碰）。 */
export function ensureFailureState(state) {
  if (!state || typeof state !== 'object') return state;
  if (!state.failureState || typeof state.failureState !== 'object') state.failureState = {};
  if (!state.counters) state.counters = {};
  if (!state.counters.failures || typeof state.counters.failures !== 'object') {
    state.counters.failures = { evaluated: 0, triggered: 0 };
  } else {
    for (const k of ['evaluated', 'triggered']) if (typeof state.counters.failures[k] !== 'number') state.counters.failures[k] = 0;
  }
  return state;
}

function extraConditions(def) {
  const out = [];
  for (const key of ['facts', 'flags']) {
    const v = ff(def, [key]);
    if (v === undefined || v === null) continue;
    if (isObj(v) && v.kind === undefined) {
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

function normWhoBears(def) {
  const out = [];
  const raw = ff(def, WHO_KEYS);
  for (const x of arr(raw)) {
    if (typeof x === 'string' && x.trim()) out.push(x);
    else if (isObj(x)) {
      if (Array.isArray(x.who_bears)) for (const y of x.who_bears) if (typeof y === 'string') out.push(y);
      else if (typeof x.name === 'string') out.push(x.name);
    }
  }
  // H 模板的 who_bears 也计入承担者（真实内容字段）
  for (const key of H_KEYS) for (const t of arr(ff(def, [key]))) if (isObj(t) && Array.isArray(t.who_bears)) for (const y of t.who_bears) if (typeof y === 'string') out.push(y);
  for (const key of CONSEQ_KEYS) {
    const c = ff(def, [key]);
    for (const t of arr(c)) if (isObj(t) && Array.isArray(t.who_bears)) for (const y of t.who_bears) if (typeof y === 'string') out.push(y);
    if (isObj(c)) for (const t of arr(c.H ?? c.h ?? c.hazard)) if (isObj(t) && Array.isArray(t.who_bears)) for (const y of t.who_bears) if (typeof y === 'string') out.push(y);
  }
  return uniq(out);
}

function unaccountedOf(def) {
  const out = [];
  const push = (v) => {
    if (typeof v === 'string' && v) out.push(v);
    else if (Array.isArray(v)) for (const x of v) if (typeof x === 'string' && x) out.push(x);
  };
  push(def.unaccounted ?? def.unaccounted_harms ?? null);
  for (const key of H_KEYS) for (const t of arr(ff(def, [key]))) if (isObj(t)) push(t.unaccounted ?? t.unaccounted_harms ?? null);
  for (const key of CONSEQ_KEYS) {
    const c = ff(def, [key]);
    for (const t of arr(c)) if (isObj(t)) push(t.unaccounted ?? t.unaccounted_harms ?? null);
  }
  return uniq(out);
}

/** 汇总 consequences/effects/H → normalizeOutcome 输入。 */
function outcomeSourceOf(def) {
  /** @type {any[]} */ const effects = [];
  /** @type {any[]} */ const H = [];
  const add = (v) => {
    const n = normalizeOutcome(v);
    for (const e of n.effects) effects.push(e);
    for (const t of n.H) H.push(t);
  };
  const eff = def.effects;
  if (eff !== undefined && eff !== null) add(eff);
  for (const key of CONSEQ_KEYS) {
    const c = def[key];
    if (c !== undefined && c !== null) add(c);
  }
  for (const key of H_KEYS) {
    const v = ff(def, [key]);
    if (v !== undefined && v !== null) {
      // 顶层 H/hazard 只接受 H 模板（避免与 effects 重复）
      for (const t of arr(v)) if (isObj(t) && (t.who_bears !== undefined || t.harms !== undefined || t.text_concise !== undefined || t.text_explicit !== undefined)) H.push(t);
    }
  }
  return { effects, H };
}

function requiredYearsOf(def) {
  const n = num(ff(def, YEARS_KEYS));
  return Math.max(1, Math.floor(n ?? 1));
}

function failureKindOf(def) {
  const k = typeof def.kind === 'string' && def.kind.trim() ? def.kind.trim() : 'collapse';
  return k;
}

function evidenceOf(def) {
  return uniq(arr(ff(def, EVIDENCE_KEYS)).filter((x) => typeof x === 'string' || isObj(x)));
}

/**
 * 评估一条 failureCondition（commit=false 只读：不写 tracker/counters/ending）。
 * @returns {any} 评估记录（含 met / consecutiveYears / sinceYear / requiredYears / trigger / missing / conditions / thresholds）
 */
function evaluateFailureDef(state, def, year, options = {}) {
  const commit = options.commit !== false;
  const id = typeof def.id === 'string' && def.id ? def.id : 'failure.unknown';
  const requiredYears = requiredYearsOf(def);

  // 1) 条件（appears_if/conditions + facts/flags）
  const condList = [];
  const appears = ff(def, APPEARS_KEYS);
  if (appears !== undefined && appears !== null && !(Array.isArray(appears) && appears.length === 0)) {
    if (Array.isArray(appears)) condList.push(...appears);
    else condList.push(appears);
  }
  const extra = extraConditions(def);
  condList.push(...extra);
  let condDetails = [];
  let condMet = condList.length === 0;
  if (condList.length > 0) {
    try {
      const r = resolveConditions(state, condList);
      condDetails = r.details;
      condMet = r.ok === true;
    } catch (e) {
      if (e instanceof CoreError) {
        condMet = false;
        condDetails = condList.map((c) => ({ cond: c, ok: false, resolved: false, reason: e.code }));
        if (commit) noteOnce(state, `failure_bad_condition:${id}`, { targetId: id, targetType: 'failureCondition', note: `failure_bad_condition:${e.code}` });
      } else throw e;
    }
  }

  // 2) 阈值（结构阈值；各自 years 持续；commit 透传）
  const thr = evaluateThresholds(state, def, year, 'failure', { commit });

  const hasAny = condList.length > 0 || thr.has;
  const met = hasAny && condMet && thr.ok;

  // 3) 连续满足年数（整体；中断重置；跳年视为中断）
  const tracker = state.failureState && typeof state.failureState === 'object' ? state.failureState : null;
  const st = tracker && tracker[id] && typeof tracker[id] === 'object' ? tracker[id] : null;
  let consecutiveYears;
  let sinceYear;
  const fresh = !st || typeof st.lastYear !== 'number' || year < st.lastYear;
  if (!hasAny) {
    consecutiveYears = 0;
    sinceYear = null;
  } else if (fresh) {
    consecutiveYears = met ? 1 : 0;
    sinceYear = met ? year : null;
    if (commit) {
      ensureFailureState(state);
      if (!state.failureState[id] || year >= (typeof state.failureState[id].lastYear === 'number' ? state.failureState[id].lastYear : year)) {
        state.failureState[id] = { met, consecutiveYears, sinceYear, lastYear: year };
      }
    }
  } else if (st.lastYear === year) {
    consecutiveYears = st.met === true ? st.consecutiveYears | 0 : 0;
    sinceYear = st.met === true ? st.sinceYear ?? year : null;
  } else {
    let prev = st.met === true ? st.consecutiveYears | 0 : 0;
    let prevSince = st.met === true ? st.sinceYear ?? null : null;
    if (st.lastYear !== year - 1) {
      // 中间有没有评估的年份 → 连续性中断
      prev = 0;
      prevSince = null;
    }
    consecutiveYears = met ? prev + 1 : 0;
    sinceYear = met ? (prev > 0 && prevSince !== null ? prevSince : year) : null;
    if (commit) {
      ensureFailureState(state);
      st.met = met;
      st.consecutiveYears = consecutiveYears;
      st.sinceYear = sinceYear;
      st.lastYear = year;
    }
  }
  const trigger = hasAny && met && consecutiveYears >= requiredYears;

  // 4) 缺失/未达原因（可复核）
  const missing = [];
  for (const d of condDetails) {
    if (d.ok) continue;
    const label = typeof d.cond === 'string' ? d.cond : 'predicate';
    if (d.resolved === false) missing.push(`condition_unresolved:${label}${d.reason ? `:${d.reason}` : ''}`);
    else missing.push(`condition_unmet:${label}`);
  }
  for (const t of thr.details) {
    if (t.satisfied) continue;
    if (!t.resolved) missing.push(`threshold_unresolved:${t.reason ?? `register_missing:${t.register}`}`);
    else if (!t.met) missing.push(`threshold_unmet:${t.register}(${t.op} ${t.value}; current ${t.current}${t.unit ? ' ' + t.unit : ''})`);
    else missing.push(`threshold_years_short:${t.register}(${t.sustainedYears}/${t.requiredYears})`);
  }
  if (!hasAny) missing.push('no_conditions');

  return {
    id,
    name: def.name ?? def.title ?? id,
    kind: failureKindOf(def),
    description: def.description ?? def.summary ?? def.text ?? null,
    conditions: condDetails,
    thresholds: thr.details,
    hasAny,
    // 条件（不含阈值持续年）是否“当下满足”
    conditionsMet: condMet,
    thresholdsMet: !thr.has || thr.ok,
    met,
    consecutiveYears: hasAny ? consecutiveYears : 0,
    sinceYear: hasAny ? sinceYear : null,
    requiredYears,
    trigger: trigger === true,
    missing,
    evidence_refs: evidenceOf(def),
    whoBears: normWhoBears(def),
  };
}

/** 列表视图（供 UI/测试）：去掉内部字段，加 wouldTrigger。 */
function listRecordOf(ev) {
  return {
    id: ev.id,
    name: ev.name,
    kind: ev.kind,
    description: ev.description,
    conditions: ev.conditions,
    thresholds: ev.thresholds.map((t) => ({ ...t })),
    met: ev.met,
    consecutiveYears: ev.consecutiveYears,
    sinceYear: ev.sinceYear,
    requiredYears: ev.requiredYears,
    wouldTrigger: ev.trigger === true,
    missing: ev.missing,
    evidence_refs: ev.evidence_refs,
    whoBears: ev.whoBears,
  };
}

/**
 * 自动写 ending（内部；只由 checkFailureConditions 在满足时调用一次）。
 * @returns {any} 触发记录（供 check/ending 阶段日志）
 */
function applyAutoEnding(state, def, ev, year) {
  const id = ev.id;
  const failureKind = ev.kind;
  const title = ev.name;
  const summary = ev.description;
  const whoBears = uniq([...ev.whoBears, ...normWhoBears(def)]);
  const unaccounted = unaccountedOf(def);
  const evidence_refs = ev.evidence_refs;
  // 后果（effects + H）——结构记账；内容错误记 event_effect_invalid + errors（不崩）
  const applied = applyOutcome(state, outcomeSourceOf(def), { failureId: id, eventId: id });
  const conditionDetails = ev.conditions.map((d) => ({ ...d }));
  const thresholdDetails = ev.thresholds.map((t) => ({ ...t }));
  const how = {
    type: 'auto_failure',
    failureConditionId: id,
    failureKind,
    requiredYears: ev.requiredYears,
    consecutiveYears: ev.consecutiveYears,
    sinceYear: ev.sinceYear,
    conditions: conditionDetails,
    thresholds: thresholdDetails,
    note: '内容驱动自动判定（W6 failureConditions v1）：条件/阈值/持续年全部满足；无总分/排名/善良分。',
  };
  const ending = {
    declared: true,
    auto: true,
    kind: 'failure',
    failureKind,
    failureConditionId: id,
    year,
    triggeredYear: year,
    reason: `auto_failure:${id}`,
    title,
    summary,
    conditions: conditionDetails,
    thresholds: thresholdDetails,
    evidence_refs,
    whoBears,
    unaccounted,
    how,
    outcomes: applied.outcomes,
    effects: applied.effects,
    deferred: applied.deferred,
    errors: applied.errors,
    declaredBy: 'engine-auto',
  };
  state.ending = ending;
  if (!state.ended) state.ended = { reason: 'failure', year, auto: true, failureConditionId: id };
  ensureFailureState(state);
  state.counters.failures.triggered += 1;
  const record = {
    type: 'ending_auto_failure',
    failureConditionId: id,
    kind: failureKind,
    failureKind,
    title,
    summary,
    whoBears,
    unaccounted,
    requiredYears: ev.requiredYears,
    consecutiveYears: ev.consecutiveYears,
    sinceYear: ev.sinceYear,
    outcomes: applied.outcomes,
    effects: applied.effects,
    deferred: applied.deferred,
    errors: applied.errors,
    thresholds: thresholdDetails,
    conditions: conditionDetails,
  };
  state.log.push({
    seq: ++state.counters.seq.log,
    year,
    kind: 'ending_auto_failure',
    failureConditionId: id,
    failureKind,
    title,
    whoBears,
    outcomes: applied.outcomes,
    effects: applied.effects,
    errors: applied.errors,
  });
  state.tickLog.push({
    seq: ++state.counters.seq.tick,
    year,
    kind: 'ending',
    periodIndex: isObj(state.time) ? state.time.periodIndex ?? null : null,
    records: [record],
  });
  return record;
}

/**
 * 列出失败条件（只读：不写 ending/不推进持续年）。
 * @param {any} state @param {{year?:number}} [options]
 * @returns {{ok:boolean, status:string, count?:number, alreadyEnded?:boolean, ending?:any, conditions?:any[], year?:number}}
 */
export function listFailureConditions(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', count: 0, conditions: [] };
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  const defs = isObj(state.failureConditions) ? state.failureConditions : {};
  const ids = Object.keys(defs);
  const alreadyEnded = !!(state.ending && state.ending.declared === true);
  if (ids.length === 0) return { ok: true, status: 'none', count: 0, alreadyEnded, conditions: [], ...(alreadyEnded ? { ending: state.ending } : {}) };
  const conditions = [];
  for (const id of ids) {
    const raw = defs[id];
    if (!isObj(raw)) continue;
    const def = raw.id === undefined ? { ...raw, id } : raw;
    const ev = evaluateFailureDef(state, def, year, { commit: false });
    conditions.push(listRecordOf(ev));
  }
  return { ok: true, status: alreadyEnded ? 'already_ended' : 'available', count: conditions.length, alreadyEnded, ...(alreadyEnded ? { ending: state.ending } : {}), conditions, year };
}

/**
 * 显式评估失败条件并触发满足者（写 ending/日志；tick 的 ending 阶段自动调用）。
 * 已 ended → 不覆盖、不再触发（仅只读评估呈报）；无定义 → status:'none' no-op。
 * @param {any} state @param {{year?:number}} [options]
 */
export function checkFailureConditions(state, options = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state', triggered: [], evaluated: [] };
  const year = typeof options.year === 'number' ? options.year : state.currentYear;
  const defs = isObj(state.failureConditions) ? state.failureConditions : {};
  const ids = Object.keys(defs);
  const ended = !!(state.ending && state.ending.declared === true);
  if (ids.length === 0) return { ok: true, status: 'none', year, alreadyEnded: ended, triggered: [], evaluated: [] };
  if (ended) {
    const evaluated = [];
    for (const id of ids) {
      const raw = defs[id];
      if (!isObj(raw)) continue;
      const def = raw.id === undefined ? { ...raw, id } : raw;
      evaluated.push(listRecordOf(evaluateFailureDef(state, def, year, { commit: false })));
    }
    return { ok: true, status: 'already_ended', year, alreadyEnded: true, triggered: [], evaluated, ending: state.ending };
  }
  ensureFailureState(state);
  const evaluated = [];
  const triggered = [];
  for (const id of ids) {
    const raw = defs[id];
    if (!isObj(raw)) continue;
    const def = raw.id === undefined ? { ...raw, id } : raw;
    const ev = evaluateFailureDef(state, def, year, { commit: true });
    state.counters.failures.evaluated += 1;
    evaluated.push(listRecordOf({ ...ev, trigger: false }));
    const alreadyTriggered = !!(state.ending && state.ending.declared === true);
    if (ev.trigger && !alreadyTriggered) {
      triggered.push(applyAutoEnding(state, def, ev, year));
    }
  }
  return {
    ok: true,
    status: triggered.length > 0 ? 'triggered' : 'evaluated',
    year,
    alreadyEnded: !!(state.ending && state.ending.declared === true),
    triggered,
    evaluated,
    ...(state.ending && state.ending.declared === true ? { ending: state.ending } : {}),
  };
}

/**
 * 年步 ending 阶段（tick 钩子；enableRules 注册；位于年度 flow→events→phi→execution 之后、periodSettlement 之前）。
 * 无 failureConditions / 规则未启用 / 已 ending → 返回 false（不改 state、不写 tickLog；W0–W5 完全不变）。
 * 仅当触发自动 ending 时写 tickLog{kind:'ending', records:[...]}（applyAutoEnding 内）。
 * @param {any} state @param {any} [_ctx]
 */
export function runEndingStage(state, _ctx) {
  if (!rulesActive(state)) return false;
  const defs = state.failureConditions;
  if (!isObj(defs) || Object.keys(defs).length === 0) return false;
  if (state.ending && state.ending.declared === true) return false;
  const year = state.currentYear;
  const res = checkFailureConditions(state, { year });
  if (!res.triggered || res.triggered.length === 0) return false;
  return undefined;
}
