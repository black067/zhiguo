/**
 * 每期关系份额/领域量结算（W1 规则骨架；作为 periodSettlement 钩子）。
 *
 * 通用机制（**占位系数、不是历史规律、不是制度 buff**；可被 state.rules.config.settlement 覆盖）：
 *   relation_instance 声明 settlement 块：
 *     {
 *       region: 'OZ-01'（缺省用 relation.regionId/region_id 或席位区）, register: 'harvest'(要结算的领域量),
 *       rates: { extraction: 0..1, incentive: 0..1, coercion: 0..1 },
 *       requires: predicate | string[]（结算条件：事实/谓词；不满足 → skipped conditions_not_met）
 *     }
 *   或 relation.internal_only_quantities: [{ role:'extraction_rate'|'incentive'|'coercion', value:0..1, internal_only:true, ... }]
 *   （internal_only 量只在同区同期模拟用；不显示、不跨文明比较；无 role 的内部量不参与结算，只记一次 note）
 *
 *   delta = pool * ( kIncentive * incentive * (1 - extraction) - kCoercion * coercion )
 *     pool   = 当期该 register 的现有值（领域量，带单位）
 *     gain   = pool * kIncentive * incentive * (1 - extraction)   // 激励：生产者留存/预期改善 → 产出扩张；提取率越高激励越弱
 *     loss   = pool * kCoercion * coercion                         // 强制/监督成本 → 产出收缩
 *   同样“高激励”在提取率极高时可被抵消；同样“强制”在低提取时仍为负；无激励强制 → neutral（不自动增长）；
 *   无制度名硬编码：哪种关系有正向/负向，完全由内容给的 rates 与当期条件（requires）决定。
 *   结算结果经 change_register 写入领域量（add，带单位），并写：
 *     state.relations[id].lastSettlement = {periodIndex, year, region, register, unit, pool, rates, gain, loss, delta, status}
 *     state.tickLog {kind:'settlement', year, periodIndex, startYear, endYear, records:[...]}（含 skipped/neutral 记录）
 *   counters.rules.relationSettlements（发生变化的条数）/ settlementPeriods（有记录的期数）。
 * 非关系型/无结构化信息的关系实例原样保留（不结算、不造数）。
 */

import { applyEffectHook } from '../hooks.js';
import { resolveConditions } from './conditions.js';
import { ensureRules, rulesActive, noteOnce, clampRate, roundTo } from './config.js';

const ROLE_MAP = Object.freeze({
  extraction_rate: 'extraction',
  extraction: 'extraction',
  extract: 'extraction',
  incentive: 'incentive',
  incentives: 'incentive',
  coercion: 'coercion',
  coercive: 'coercion',
  coercive_cost: 'coercion',
});

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/** @param {any} rel @returns {any|null} */
export function getSettlementSpec(rel) {
  if (!rel || typeof rel !== 'object') return null;
  const spec = rel.settlement ?? rel.parameters?.settlement ?? null;
  return spec && typeof spec === 'object' && !Array.isArray(spec) ? spec : null;
}

/**
 * 从 relation.settlement.rates 与 internal_only_quantities[].role 提取 0..1 的比率（后者覆盖前者）。
 * @param {any} rel @param {any} spec
 */
export function extractRates(rel, spec) {
  const rates = { extraction: 0, incentive: 0, coercion: 0 };
  /** @type {string[]} */
  const sources = [];
  const raw = spec?.rates ?? rel?.rates ?? null;
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const key of ['extraction', 'incentive', 'coercion']) {
      const v = clampRate(raw[key]);
      if (v !== null) {
        rates[key] = v;
        sources.push(`rates.${key}`);
      }
    }
  }
  const qs = Array.isArray(rel?.internal_only_quantities) ? rel.internal_only_quantities : [];
  for (const q of qs) {
    if (!q || typeof q !== 'object') continue;
    if (q.internal_only === false) continue; // 非内部量不参与模拟
    const role = ROLE_MAP[String(q.role ?? '').trim().toLowerCase()];
    if (!role) continue;
    const v = clampRate(q.value);
    if (v === null) continue;
    rates[role] = v;
    sources.push(`internal_only:${q.id ?? role}`);
  }
  return { rates, sources };
}

/**
 * 每期结算阶段（tick 的 periodSettlement 阶段钩子；W1）。
 * @param {any} state
 * @param {any} [ctx] {periodIndex, startYear, endYear}
 */
export function runPeriodSettlementStage(state, ctx) {
  if (!rulesActive(state)) return false; // 钩子信号：规则未启用 → ran:false
  const rules = ensureRules(state);
  const year = state.currentYear;
  const counters = state.counters.rules;
  const periodIndex = ctx && ctx.periodIndex !== undefined ? ctx.periodIndex : state.time.periodIndex;
  const startYear = ctx && ctx.startYear !== undefined ? ctx.startYear : state.time.periodStartYear;
  const endYear = ctx && ctx.endYear !== undefined ? ctx.endYear : state.time.periodEndYear;
  const cfg = rules.config.settlement;
  const kIncentive = num(cfg.kIncentive) ?? 0.02;
  const kCoercion = num(cfg.kCoercion) ?? 0.02;
  const digits = num(cfg.round) ?? 2;

  const records = [];
  for (const rel of Object.values(state.relations ?? {})) {
    if (!rel || typeof rel !== 'object') continue;
    const spec = getSettlementSpec(rel);
    if (!spec) {
      // 无结构化结算块：若带无 role 的 internal_only_quantities，只记一次说明（不臆测份额含义）。
      const qs = Array.isArray(rel.internal_only_quantities) ? rel.internal_only_quantities : [];
      if (qs.length > 0 && !qs.some((q) => ROLE_MAP[String(q?.role ?? '').trim().toLowerCase()])) {
        noteOnce(state, `relation_roles_missing:${rel.id}`, { note: 'relation_quantities_without_role', targetId: rel.id });
      }
      continue;
    }
    const { rates, sources } = extractRates(rel, spec);
    if (rates.extraction === 0 && rates.incentive === 0 && rates.coercion === 0) {
      noteOnce(state, `relation_rates_missing:${rel.id}`, { note: 'relation_settlement_without_rates', targetId: rel.id });
      continue;
    }
    const regionId = spec.region ?? spec.regionId ?? rel.regionId ?? rel.region_id ?? state.seat.areaId;
    const register = spec.register ?? spec.register_name;
    if (typeof register !== 'string' || register.length === 0) {
      noteOnce(state, `relation_register_missing:${rel.id}`, { note: 'relation_settlement_without_register', targetId: rel.id });
      continue;
    }
    if (spec.requires !== undefined) {
      const c = resolveConditions(state, spec.requires);
      if (!c.ok) {
        records.push({ relationId: rel.id, status: 'skipped', reason: 'conditions_not_met', failed: c.details.filter((d) => !d.ok).map((d) => d.cond) });
        continue;
      }
    }
    const row = state.registers?.[regionId]?.[register];
    if (!row) {
      records.push({ relationId: rel.id, status: 'skipped', reason: 'register_missing', region: regionId, register });
      continue;
    }
    const pool = row.value;
    const gain = pool * kIncentive * rates.incentive * (1 - rates.extraction);
    const loss = pool * kCoercion * rates.coercion;
    const delta = roundTo(gain - loss, digits);
    if (delta !== 0) {
      let res;
      try {
        res = applyEffectHook(state, { hook: 'change_register', params: { region: regionId, register, op: 'add', value: delta, unit: row.unit } });
      } catch (e) {
        if (e && e.code === 'E_HOOK_INVALID') {
          records.push({ relationId: rel.id, status: 'skipped', reason: 'register_invalid', message: e.message });
          continue;
        }
        throw e;
      }
      if (res.status !== 'applied') {
        records.push({ relationId: rel.id, status: 'skipped', reason: `hook_${res.status}` });
        continue;
      }
      counters.relationSettlements += 1;
    }
    const record = {
      relationId: rel.id,
      region: regionId,
      register,
      unit: row.unit,
      pool,
      rates: { ...rates },
      gain: roundTo(gain, digits),
      loss: roundTo(loss, digits),
      delta,
      status: delta > 0 ? 'expanded' : delta < 0 ? 'contracted' : 'neutral',
      rateSources: sources,
    };
    rel.lastSettlement = { periodIndex, year, ...record };
    records.push(record);
  }
  if (records.length > 0) {
    counters.settlementPeriods += 1;
    state.tickLog.push({
      seq: ++state.counters.seq.tick,
      year,
      kind: 'settlement',
      periodIndex,
      startYear,
      endYear,
      config: { kIncentive, kCoercion, digits },
      records,
    });
  }
}
