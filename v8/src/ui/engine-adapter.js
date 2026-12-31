// v8/src/ui/engine-adapter.js — 内核只读适配层（v8-engine-dev 的 src/core/index.js）。
// 内核未落盘/未就绪时返回明确原因，界面显示诚实的 W0 占位；绝不编造状态数值。

import * as engineNs from '../core/index.js';
import { parseYear, toNumber } from './format.js';

// 复制为普通对象再读：构建期 core 缺失时由 esbuild 插件注入 {__missing,__reason}；
// 直接读 namespace 属性会触发 esbuild 的 import-is-undefined 警告（真实构建里这些字段不存在）。
const engineModule = Object.assign({}, engineNs);

let cachedApi = null;

function resolveEngine() {
  if (cachedApi) return cachedApi;
  if (!engineModule || engineModule.__missing === true) {
    cachedApi = { available: false, reason: (engineModule && engineModule.__reason) || '内核尚未落盘' };
    return cachedApi;
  }
  // 合并 namespace 与 default（若有）
  const merged = {};
  for (const src of [engineModule.default, engineModule]) {
    if (src && typeof src === 'object') {
      for (const key of Object.keys(src)) {
        try { merged[key] = src[key]; } catch { /* ignore getter errors */ }
      }
    }
  }
  const hasCreate = typeof merged.createGame === 'function' || typeof merged.createGameAsync === 'function';
  cachedApi = {
    available: hasCreate,
    reason: hasCreate ? '' : '内核未导出 createGame/createGameAsync',
    createGame: typeof merged.createGame === 'function' ? merged.createGame : null,
    createGameAsync: typeof merged.createGameAsync === 'function' ? merged.createGameAsync : null,
    ensureCanonical: typeof merged.ensureCanonical === 'function' ? merged.ensureCanonical : null,
    serializeGame: typeof merged.serializeGame === 'function' ? merged.serializeGame : (typeof merged.saveGame === 'function' ? merged.saveGame : null),
    loadGame: typeof merged.loadGame === 'function' ? merged.loadGame : (typeof merged.deserializeGame === 'function' ? merged.deserializeGame : null),
    advancePeriod: typeof merged.advancePeriod === 'function' ? merged.advancePeriod : (typeof merged.advanceBeat === 'function' ? merged.advanceBeat : null),
    advanceYear: typeof merged.advanceYear === 'function' ? merged.advanceYear : null,
    // W1 规则层（内核未导出时均为 null；界面据此显示“W1 规则未接”占位）
    enableRules: typeof merged.enableRules === 'function' ? merged.enableRules : null,
    disableRules: typeof merged.disableRules === 'function' ? merged.disableRules : null,
    isRulesEnabled: typeof merged.isRulesEnabled === 'function' ? merged.isRulesEnabled : null,
    initializeFromContent: typeof merged.initializeFromContent === 'function' ? merged.initializeFromContent : null,
    setContentLoader: typeof merged.setContentLoader === 'function' ? merged.setContentLoader : null,
    rulesVersion: typeof merged.RULES_VERSION === 'string' ? merged.RULES_VERSION : null,
    api: merged,
  };
  return cachedApi;
}

/** 合并后的内核导出（供 W3 policy-adapter 只读调用 listAvailablePolicyProposals / takePolicyProposal 等新 API；未导出即 undefined）。 */
export function engineApi() {
  const api = resolveEngine();
  return api && api.api ? api.api : {};
}

export function engineStatus() {
  const api = resolveEngine();
  return {
    available: api.available,
    reason: api.reason,
    hasCreate: Boolean(api.createGame),
    hasCreateAsync: Boolean(api.createGameAsync),
    hasSerialize: Boolean(api.serializeGame),
    hasAdvance: Boolean(api.advancePeriod),
    hasAdvanceYear: Boolean(api.advanceYear),
    hasEnableRules: Boolean(api.enableRules),
    hasContentInit: Boolean(api.initializeFromContent),
    rulesVersion: api.rulesVersion || null,
    // W1 工程验证入口的前提：规则开关 + 年度/拍推进 API 都在
    rulesApi: Boolean(api.enableRules && api.advancePeriod && api.advanceYear),
  };
}

/**
 * W1 受控推进（仅用于工程验证）：先 enableRules(state)（幂等，注册 execution/periodSettlement 钩子），
 * 再调用内核的确定性 advanceYear/advancePeriod。返回真实 tickLog 增量；不伪造任何六环结果。
 * @param {any} state
 * @param {'year'|'beat'} kind
 */
export function advanceGameSafe(state, kind = 'beat') {
  const api = resolveEngine();
  if (!api.available || !state || typeof state !== 'object') {
    return { ok: false, code: 'E_ENGINE_UNAVAILABLE', reason: api.reason || '内核未就绪或没有 state' };
  }
  const fn = kind === 'year' ? api.advanceYear : api.advancePeriod;
  if (typeof fn !== 'function') {
    return { ok: false, code: 'E_ADVANCE_UNAVAILABLE', reason: kind === 'year' ? '内核未导出 advanceYear' : '内核未导出 advancePeriod/advanceBeat' };
  }
  const beforeYear = state.currentYear ?? null;
  const beforeTickCount = Array.isArray(state.tickLog) ? state.tickLog.length : 0;
  const wasEnabled = !!(state.rules && state.rules.enabled === true);
  try {
    if (api.enableRules) api.enableRules(state); // 幂等：每次推进前确保钩子已注册（刷新后模块态会丢）
    const ret = kind === 'year' ? fn(state, { years: 1 }) : fn(state, { periods: 1 });
    const next = ret && typeof ret === 'object' ? ret : state;
    const tickLog = Array.isArray(next.tickLog) ? next.tickLog : [];
    return {
      ok: true,
      state: next,
      kind,
      rulesStarted: !wasEnabled,
      beforeYear,
      afterYear: next.currentYear ?? null,
      newTicks: tickLog.slice(beforeTickCount),
      tickCountBefore: beforeTickCount,
      tickCountAfter: tickLog.length,
      status: next.status ?? null,
      countersRules: next.counters && next.counters.rules ? next.counters.rules : null,
    };
  } catch (e) {
    return { ok: false, code: e && e.code ? String(e.code) : null, reason: e && e.message ? String(e.message) : String(e) };
  }
}

function cleanOptions(opts) {
  const out = {};
  for (const [k, v] of Object.entries(opts || {})) {
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  }
  return out;
}

function describeError(e) {
  return {
    code: e && e.code ? String(e.code) : null,
    reason: e && e.message ? String(e.message) : String(e),
  };
}

/**
 * 创建一局。优先 createGameAsync（内核自行加载 canonical）；
 * 若失败，尝试 ensureCanonical + createGame。返回 { ok, state?, reason?, code? }。
 */
export async function createGameSafe(opts) {
  const api = resolveEngine();
  if (!api.available) {
    return { ok: false, code: 'E_ENGINE_UNAVAILABLE', reason: api.reason };
  }
  const clean = cleanOptions(opts);
  const errors = [];
  if (api.createGameAsync) {
    try {
      const state = await api.createGameAsync(clean);
      return { ok: true, state };
    } catch (e) {
      errors.push(describeError(e));
    }
  }
  if (api.createGame) {
    try {
      if (api.ensureCanonical) await api.ensureCanonical();
      const state = api.createGame(clean);
      return { ok: true, state };
    } catch (e) {
      errors.push(describeError(e));
    }
  }
  const last = errors[errors.length - 1] ?? { code: null, reason: '内核未就绪' };
  return { ok: false, code: last.code ?? 'E_ENGINE_FAILED', reason: last.reason, errors };
}

/** 保存为字符串（拿不到序列化函数时退回 JSON.stringify）。 */
export function serializeState(state) {
  if (!state) return null;
  const api = resolveEngine();
  try {
    if (api.serializeGame) return api.serializeGame(state);
    return JSON.stringify(state);
  } catch {
    return null;
  }
}

/** 从存档字符串还原（失败返回 null）。 */
export function deserializeState(save) {
  if (!save) return null;
  const api = resolveEngine();
  try {
    if (api.loadGame) return api.loadGame(save);
    const parsed = JSON.parse(save);
    return parsed && parsed.state ? parsed.state : parsed;
  } catch {
    return null;
  }
}

/** 只读提取 shell 顶栏需要的稳定字段；取不到就返回 null（不编造）。 */
export function describeState(state) {
  if (!state || typeof state !== 'object') return null;
  const time = state.time && typeof state.time === 'object' ? state.time : {};
  const year = parseYear(state.currentYear ?? time.year ?? null);
  return {
    year,
    bandId: time.bandId ?? null,
    bandName: time.bandName ?? null,
    bandPeriodIndex: toNumber(time.bandPeriodIndex ?? state.bandPeriodIndex ?? null),
    periodIndex: toNumber(time.periodIndex ?? state.periodIndex ?? null),
    generation: toNumber(time.generation ?? state.generation ?? null),
    worldMode: state.worldMode ?? state.meta?.worldMode ?? null,
    seatId: state.seatId ?? state.seat?.id ?? null,
    entryYear: parseYear(state.entryYear ?? null),
    entryPeriod: state.entryPeriod ?? null,
    status: state.status ?? null,
    seed: state.seed ?? null,
    engineVersion: state.meta?.engineVersion ?? null,
    schemaVersion: state.meta?.schemaVersion ?? null,
  };
}
