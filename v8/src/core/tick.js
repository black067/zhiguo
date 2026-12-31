/**
 * 时钟推进与 tick 骨架（W0 只固定顺序/边界/日志；规则由 W1+ 的钩子接入）。
 *
 * 固定顺序（每进入一年执行一次）：
 *   1) flow        结构流量：人口/生产条件/领域量/关系结构（结构层，不掷骰；W1+）
 *   2) events      事件层：条件性事件/短事件窗（可掷骰：rollEvent/chanceEvent；W1+）
 *   3) phi         观念层 φ：传统/当下思潮生成闸门（can_generate_current 五步闸）与合法性账（W1+）
 *   4) execution   执行层：在行政策条款/义务/承担者/执行走样（W1+）
 *   4b) ending      W6 可选钩子：内容驱动的自动失败/崩解判定（年度四阶段之后、拍界结算之前；只在触发时由钩子自己写
 *                   tickLog{kind:'ending'}；无 failureConditions/未触发 → 不写任何日志、year.stages 不变）
 *   然后若刚跨过拍界（进入年 === 上一拍的 periodEndYear）：
 *      periodSettlement 关系份额唯一结算（每期一次；lastSettledPeriodIndex 防重；W1+）
 *   然后若刚跨过代界（generation 变化）：
 *      generationCheck 结构检查（每代一次；W1+）
 * 跨拍界/代界都发生在该年的年度 tick 之后，顺序固定且写入 state.tickLog 可追溯。
 *
 * W0 默认所有阶段为空实现（不改变状态、不掷骰），只写 tickLog 的 `stages[{stage, ran}]`；
 * 通过 registerTickHooks({ flow, events, phi, execution, periodSettlement, generationCheck })
 * 或 advanceYear(state, {hooks}) 挂真实规则。钩子抛错会向上传播（不吞错）。
 */

import { CoreError } from './errors.js';
import { TICK_STAGES } from './constants.js';
import { computeClock } from './clock.js';

/** @typedef {(state:any, ctx:any)=>void} TickHook */

const HOOK_NAMES = [...TICK_STAGES, 'ending', 'periodSettlement', 'generationCheck'];

/** @type {Record<string, TickHook>} */
let registeredHooks = {};

function validateHookBag(hooks, label, { includeNulls = false } = {}) {
  if (hooks === undefined || hooks === null) return {};
  if (typeof hooks !== 'object' || Array.isArray(hooks)) {
    throw new CoreError('E_OPTIONS_INVALID', `${label} 必须是对象：{ flow?, events?, phi?, execution?, ending?, periodSettlement?, generationCheck? }`);
  }
  /** @type {Record<string, TickHook|null>} */
  const out = {};
  for (const [k, v] of Object.entries(hooks)) {
    if (!HOOK_NAMES.includes(k)) throw new CoreError('E_HOOK_UNKNOWN', `未知 tick 阶段名：${k}（允许：${HOOK_NAMES.join(', ')}）`);
    if (v === null || v === undefined) {
      if (includeNulls) out[k] = null;
      continue;
    }
    if (typeof v !== 'function') throw new CoreError('E_OPTIONS_INVALID', `tick 钩子 ${k} 必须是函数`);
    out[k] = v;
  }
  return out;
}

/**
 * 注册全局 tick 钩子（W1+ 规则模块使用）。传入 null/undefined 的键视为移除；其余合并。
 * @param {Record<string, TickHook|null|undefined>} hooks
 */
export function registerTickHooks(hooks) {
  const bag = validateHookBag(hooks, 'tick 钩子', { includeNulls: true });
  for (const [k, v] of Object.entries(bag)) {
    if (v === null) delete registeredHooks[k];
    else registeredHooks[k] = /** @type {TickHook} */ (v);
  }
  return getTickHooks();
}

/** 重置全局 tick 钩子（测试/重开）。 */
export function resetTickHooks() {
  registeredHooks = {};
}

/** @returns {Record<string, TickHook>} 当前全局 tick 钩子的浅拷贝 */
export function getTickHooks() {
  return { ...registeredHooks };
}

/** @param {any} state @param {any} [options] @returns {Record<string, TickHook>} */
function effectiveHooks(state, options) {
  const perCallRaw = options && options.hooks ? validateHookBag(options.hooks, 'advance hooks', { includeNulls: true }) : {};
  /** @type {Record<string, TickHook>} */
  const perCall = {};
  for (const [k, v] of Object.entries(perCallRaw)) if (typeof v === 'function') perCall[k] = v;
  return { ...registeredHooks, ...perCall };
}

/** 是否还能推进（未到终年）。 @param {any} state */
export function canAdvance(state) {
  return state.status !== 'terminal' && state.currentYear < state.world.terminalYear;
}

/**
 * 年度 tick（进入 year 后调用一次）。固定四阶段；每阶段即使无钩子也记日志（ran:false）。
 * @param {any} state
 * @param {number} year
 * @param {Record<string, TickHook>} hooks
 */
function runAnnualTick(state, year, hooks) {
  state.counters.annualTicks = (state.counters.annualTicks | 0) + 1;
  /** @type {Array<{stage:string, ran:boolean}>} */
  const stages = [];
  for (const stage of TICK_STAGES) {
    const fn = hooks[stage];
    let ran = false;
    if (typeof fn === 'function') {
      // 钩子返回 false 表示“本 state 不适用/未运行”（如规则未启用）；ran 记 false。
      // 这样全局注册的规则钩子不会改变 W0 state 的 tickLog 语义（跨测试/多局共存安全）。
      const ret = fn(state, { year, stage, clock: state.time, entryYear: state.entryYear });
      ran = ret !== false;
    }
    stages.push({ stage, ran });
  }
  state.tickLog.push({
    seq: ++state.counters.seq.tick,
    year,
    kind: 'year',
    stages,
  });
}

/**
 * 期结算：关系份额唯一结算（W0 仅标记 + 可选钩子；不结算任何份额）。
 * @param {any} state
 * @param {any} prevClock 跨拍前（上一拍）的时钟快照
 * @param {Record<string, TickHook>} hooks
 */
function settlePeriod(state, prevClock, hooks) {
  const periodIndex = prevClock.periodIndex;
  const last = state.settlement.lastSettledPeriodIndex;
  // 唯一性：同一个全局拍序号绝不结算两次；乱序/回退同样拒绝（读档/回放安全）。
  if (last !== null && last !== undefined && periodIndex <= last) return;
  let ran = false;
  const fn = hooks.periodSettlement;
  if (typeof fn === 'function') {
    const ret = fn(state, {
      year: state.currentYear,
      stage: 'period_settlement',
      periodIndex,
      startYear: prevClock.periodStartYear,
      endYear: prevClock.periodEndYear,
      clock: state.time,
    });
    ran = ret !== false;
  }
  state.settlement.lastSettledPeriodIndex = periodIndex;
  state.counters.periodsSettled = (state.counters.periodsSettled | 0) + 1;
  state.tickLog.push({
    seq: ++state.counters.seq.tick,
    year: state.currentYear,
    kind: 'period_settlement',
    periodIndex,
    startYear: prevClock.periodStartYear,
    endYear: prevClock.periodEndYear,
    stages: [{ stage: 'period_settlement', ran }],
  });
}

/**
 * 代检查：结构检查（W0 仅标记 + 可选钩子）。
 * @param {any} state
 * @param {any} nextClock
 * @param {Record<string, TickHook>} hooks
 */
function runGenerationCheck(state, nextClock, hooks) {
  const generation = nextClock.generation;
  const last = state.generationChecks.lastCheckedGeneration;
  if (last !== null && last !== undefined && generation <= last) return;
  let ran = false;
  const fn = hooks.generationCheck;
  if (typeof fn === 'function') {
    const ret = fn(state, {
      year: nextClock.year,
      stage: 'generation_check',
      generation,
      generationStartYear: nextClock.generationStartYear,
      clock: nextClock,
    });
    ran = ret !== false;
  }
  state.generationChecks.lastCheckedGeneration = generation;
  state.counters.generationsChecked = (state.counters.generationsChecked | 0) + 1;
  state.tickLog.push({
    seq: ++state.counters.seq.tick,
    year: state.currentYear,
    kind: 'generation_check',
    generation,
    stages: [{ stage: 'generation_check', ran }],
  });
}

/**
 * 推进若干年（原地修改并返回同一 state）。可推进到终年；终年后继续调用为 no-op（不抛错）。
 * @param {any} state
 * @param {{years?:number, hooks?:Record<string, TickHook>}} [options]
 * @returns {any} state
 */
export function advanceYear(state, options = {}) {
  const years = options.years === undefined ? 1 : options.years;
  if (!Number.isInteger(years) || years < 0) {
    throw new CoreError('E_YEAR_COUNT', `advanceYear 的 years 必须是非负整数，收到：${String(options.years)}`);
  }
  const hooks = effectiveHooks(state, options);
  const terminalYear = state.world.terminalYear;
  for (let i = 0; i < years; i++) {
    if (state.currentYear >= terminalYear) {
      if (state.status !== 'terminal') {
        state.status = 'terminal';
        if (!state.ended) state.ended = { reason: 'terminal_year', year: state.currentYear };
      }
      break;
    }
    const prev = state.time;
    const nextYear = state.currentYear + 1;
    state.currentYear = nextYear;
    const nextTime = computeClock(nextYear, state.bands);
    state.time = nextTime;
    state.counters.yearsAdvanced = (state.counters.yearsAdvanced | 0) + 1;

    // 1) 年度 tick：flow → events → phi → execution
    runAnnualTick(state, nextYear, hooks);
    // 1b) W6 年步 ending 阶段（可选钩子；仅触发自动 ending 时由钩子写 tickLog{kind:'ending'}；否则零变化）
    const endingFn = hooks.ending;
    if (typeof endingFn === 'function') {
      endingFn(state, { year: nextYear, stage: 'ending', clock: state.time, entryYear: state.entryYear });
    }
    // 2) 每期关系份额唯一结算（仅当进入年正好是上一拍结束年）
    if (nextYear === prev.periodEndYear) settlePeriod(state, prev, hooks);
    // 3) 每代结构检查（仅当跨过代界）
    if (nextTime.generation !== prev.generation) runGenerationCheck(state, nextTime, hooks);

    if (nextYear >= terminalYear) {
      state.status = 'terminal';
      state.ended = { reason: 'terminal_year', year: nextYear };
      state.log.push({ seq: ++state.counters.seq.log, year: nextYear, kind: 'terminal', reason: 'terminal_year' });
    }
  }
  return state;
}

/**
 * 推进若干拍（完成当前拍并继续，直到 periods 拍结束或到达终年）。原地修改并返回 state。
 * @param {any} state
 * @param {{periods?:number, hooks?:Record<string, TickHook>}} [options]
 * @returns {any} state
 */
export function advancePeriod(state, options = {}) {
  const periods = options.periods === undefined ? 1 : options.periods;
  if (!Number.isInteger(periods) || periods < 0) {
    throw new CoreError('E_PERIOD_COUNT', `advancePeriod 的 periods 必须是非负整数，收到：${String(options.periods)}`);
  }
  const terminalYear = state.world.terminalYear;
  for (let k = 0; k < periods; k++) {
    if (state.currentYear >= terminalYear) {
      if (state.status !== 'terminal') state.status = 'terminal';
      break;
    }
    const target = Math.min(state.time.periodEndYear, terminalYear);
    advanceToYear(state, target, { hooks: options.hooks });
  }
  return state;
}

/**
 * 推进到指定年份（不倒退；超过终年则截到终年）。原地修改并返回 state。
 * @param {any} state
 * @param {number} targetYear
 * @param {{hooks?:Record<string, TickHook>}} [options]
 * @returns {any} state
 */
export function advanceToYear(state, targetYear, options = {}) {
  if (!Number.isInteger(targetYear)) {
    throw new CoreError('E_TARGET_YEAR', `advanceToYear 的 targetYear 必须是整数，收到：${String(targetYear)}`);
  }
  if (targetYear <= state.currentYear) return state;
  const limit = Math.min(targetYear, state.world.terminalYear);
  return advanceYear(state, { years: limit - state.currentYear, hooks: options.hooks });
}

/**
 * 统一推进入口：advance(state, { years | periods | toYear })，三者互斥；都省略＝推进 1 年。
 * @param {any} state
 * @param {{years?:number, periods?:number, toYear?:number, hooks?:Record<string, TickHook>}} [options]
 * @returns {any} state
 */
export function advance(state, options = {}) {
  if (!options || typeof options !== 'object') throw new CoreError('E_OPTIONS_INVALID', 'advance 需要对象参数：{ years | periods | toYear }');
  const given = ['years', 'periods', 'toYear'].filter((k) => options[k] !== undefined);
  if (given.length > 1) throw new CoreError('E_ADVANCE_OPTIONS', 'advance 的 years / periods / toYear 只能给一个');
  if (given.length === 0) return advanceYear(state, { years: 1, hooks: options.hooks });
  if (options.years !== undefined) return advanceYear(state, { years: options.years, hooks: options.hooks });
  if (options.periods !== undefined) return advancePeriod(state, { periods: options.periods, hooks: options.hooks });
  return advanceToYear(state, options.toYear, { hooks: options.hooks });
}

/** advance 的别名（统一 tick 入口；注意与 tickLog 无直接关系）。 */
export const tick = advance;

/** advanceBeat = advancePeriod（世界拍＝决策拍）。 */
export const advanceBeat = advancePeriod;
