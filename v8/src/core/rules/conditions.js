/**
 * 规则层条件解析：把内容的 appears_if / cannot_if / requires / distortion.if 等
 * 解析成“是否满足”。支持：
 *  - boolean；
 *  - 字符串 → state.conditionTable[cond]（boolean / {value} / predicate）→ 事实（fact_key 或 statement 匹配）→ flags（===true）；
 *  - 谓词对象（kind/all/any/not，走 evaluatePredicate）；
 *  - 以上数组（全部满足）。
 * 未解析的条件：appears_if/requires 视为不满足（保守：无证据不生成/不执行）；cannot_if 不触发。
 * 未知谓词 kind 仍抛 E_PREDICATE_UNKNOWN（内容错误要早暴露）。
 */

import { CoreError } from '../errors.js';
import { evaluatePredicate } from '../hooks.js';

const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/**
 * @param {any} state
 * @param {any} cond
 * @returns {{ok:boolean, resolved:boolean, source:string, reason?:string}}
 */
export function resolveCondition(state, cond) {
  if (typeof cond === 'boolean') return { ok: cond, resolved: true, source: 'literal' };
  if (typeof cond === 'string') {
    const key = cond;
    const table = state.conditionTable;
    if (table && typeof table === 'object' && hasOwn(table, key)) {
      const v = table[key];
      if (typeof v === 'boolean') return { ok: v, resolved: true, source: 'conditionTable' };
      if (typeof v === 'number') return { ok: v !== 0, resolved: true, source: 'conditionTable' };
      if (v && typeof v === 'object') {
        if (v.kind !== undefined || v.all !== undefined || v.any !== undefined || v.not !== undefined) {
          return { ok: !!evaluatePredicate(state, v), resolved: true, source: 'conditionTable.predicate' };
        }
        if (typeof v.value === 'boolean') return { ok: v.value, resolved: true, source: 'conditionTable' };
        if (v.value && typeof v.value === 'object' && (v.value.kind !== undefined || v.value.all !== undefined || v.value.any !== undefined || v.value.not !== undefined)) {
          return { ok: !!evaluatePredicate(state, v.value), resolved: true, source: 'conditionTable.predicate' };
        }
      }
      return { ok: false, resolved: false, source: 'conditionTable', reason: 'invalid_condition' };
    }
    if (state.facts && typeof state.facts === 'object') {
      if (hasOwn(state.facts, key)) return { ok: true, resolved: true, source: 'fact' };
      for (const f of Object.values(state.facts)) {
        if (f && typeof f === 'object' && f.statement === key) return { ok: true, resolved: true, source: 'fact.statement' };
      }
    }
    if (state.flags && typeof state.flags === 'object' && hasOwn(state.flags, key)) {
      const v = state.flags[key];
      return { ok: v === true || v === 1 || v === 'true', resolved: true, source: 'flag' };
    }
    // 条件注册表：state.conditions（W1 内容可用 conditions:{name:true|false|predicate}，初始化时并入 conditionTable）
    return { ok: false, resolved: false, source: 'none', reason: 'unresolved_condition' };
  }
  if (Array.isArray(cond)) {
    const r = resolveConditions(state, cond);
    return { ok: r.ok, resolved: r.unresolved.length === 0, source: 'array' };
  }
  if (cond && typeof cond === 'object') {
    if (cond.kind !== undefined || cond.all !== undefined || cond.any !== undefined || cond.not !== undefined) {
      return { ok: !!evaluatePredicate(state, cond), resolved: true, source: 'predicate' };
    }
  }
  throw new CoreError('E_CONDITION_INVALID', `无法解析的条件：${JSON.stringify(cond)}`);
}

/**
 * 解析一组条件（全部满足才算 ok）。
 * @param {any} state
 * @param {any} conds undefined/null 视为无条件（ok=true）
 */
export function resolveConditions(state, conds) {
  if (conds === undefined || conds === null) return { ok: true, details: [], failed: [], unresolved: [] };
  const list = Array.isArray(conds) ? conds : [conds];
  const details = list.map((c) => {
    const r = resolveCondition(state, c);
    return { cond: typeof c === 'string' || typeof c === 'boolean' ? c : c, ok: r.ok, resolved: r.resolved, source: r.source, ...(r.reason ? { reason: r.reason } : {}) };
  });
  return {
    ok: details.every((d) => d.ok),
    details,
    failed: details.filter((d) => !d.ok),
    unresolved: details.filter((d) => !d.ok && !d.resolved),
  };
}
