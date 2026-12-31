/**
 * 年度 flow 阶段（W2，F 生产条件/领域量）：按内容声明的 flowRules 做通用年度领域量流量。
 *
 * 内容在 seat pack `objects.flows`（或 bundle `flows|flowRules|annualFlows`）里声明（可多条）：
 *   {
 *     id?: 'flow.grain.harvest', region?: 'OZ-01'(缺省席位区), register: 'grain_reserve'(要变的领域量),
 *     op?: 'add'|'sub'|'set', value?: 120, valueFrom?: 'harvest_output'(引用已有领域量), factor?: 0.1,
 *     unit: '石', requires?: predicate|'条件名'|[...], startYear?: -200, endYear?: 1(不含),
 *     note?: '说明/证据', evidence_refs?: []
 *   }
 * 每年（进入新年后的 flow 阶段）对每条规则：
 *  - 不在 [startYear, endYear) 窗口 → 静默跳过（不记记录）；
 *  - requires 不满足 → 记录 skipped conditions_not_met（不改领域量）；
 *  - 否则经 applyFlow（change_register 钩子，带单位）改领域量 → 记录 applied。
 * 只按内容给的规则/已有领域量计算；**没有硬编码任何文明/朝代的数值**；没声明 flowRules 时
 * 只记一次 rule_note(flow_rules_absent) 并 no-op，不臆造“自然增长率”。
 * 结果：state.tickLog {kind:'flow', year, periodIndex, records:[{ruleId, status, region, register, op, value, unit, reason?, note?}]}
 * 计数：counters.rules.flowApplied / flowSkipped。
 */

import { applyFlow } from './execution.js';
import { resolveConditions } from './conditions.js';
import { ensureRules, rulesActive, noteOnce } from './config.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

/**
 * 归一化一条 flow 规则（初始化时用；保留原字段，补 id）。
 * @param {any} f @param {string} fallbackId
 */
export function normalizeFlowRule(f, fallbackId) {
  return { ...f, id: f.id ?? f.ruleId ?? f.rule_id ?? fallbackId };
}

/**
 * 年度 flow 阶段（tick 的 flow 阶段钩子；W2）。
 * @param {any} state
 * @param {any} [_ctx]
 */
export function runFlowStage(state, _ctx) {
  if (!rulesActive(state)) return false; // 钩子信号：规则未启用 → ran:false
  ensureRules(state);
  const year = state.currentYear;
  const rules = Array.isArray(state.flowRules) ? state.flowRules : [];
  if (rules.length === 0) {
    noteOnce(state, 'flow_no_rules', { note: 'flow_rules_absent' });
    return;
  }
  const counters = state.counters.rules;
  /** @type {any[]} */
  const records = [];
  for (const raw of rules) {
    if (!raw || typeof raw !== 'object') continue;
    const rule = raw;
    const id = rule.id ?? rule.ruleId ?? 'flow';
    if (typeof rule.startYear === 'number' && year < rule.startYear) continue;
    if (typeof rule.endYear === 'number' && year >= rule.endYear) continue;
    if (rule.requires !== undefined) {
      const c = resolveConditions(state, rule.requires);
      if (!c.ok) {
        counters.flowSkipped += 1;
        records.push({ ruleId: id, status: 'skipped', reason: 'conditions_not_met', failed: c.details.filter((d) => !d.ok).map((d) => d.cond) });
        continue;
      }
    }
    const res = applyFlow(state, rule, 1, rule.region ?? rule.regionId ?? state.seat.areaId);
    if (!res.ok) {
      counters.flowSkipped += 1;
      records.push({ ruleId: id, status: 'skipped', reason: res.reason, ...(res.message ? { message: res.message } : {}) });
      continue;
    }
    counters.flowApplied += 1;
    records.push({
      ruleId: id,
      status: 'applied',
      region: res.region,
      register: res.register,
      op: res.op,
      value: res.value,
      unit: res.unit,
      ...(res.valueSource !== 'literal' ? { valueSource: res.valueSource } : {}),
      ...(rule.note ? { note: rule.note } : {}),
      ...(arr(rule.evidence_refs).length ? { evidence_refs: arr(rule.evidence_refs) } : {}),
    });
  }
  if (records.length > 0) {
    state.tickLog.push({ seq: ++state.counters.seq.tick, year, kind: 'flow', periodIndex: state.time.periodIndex, records });
  }
}
