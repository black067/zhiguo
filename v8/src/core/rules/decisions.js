/**
 * W3 玩家政策决策 API（只读列表 + 一键“提出并采纳”便捷封装）。
 *
 * - `listAvailablePolicyProposals(state)` → **数组**：只含 `evaluatePolicyFeasibility(state, template).ok===true`、
 *   尚未在行、且席位未结束（state.ending.declared）的模板。**blocked 模板不在数组内**（UI 不应摆灰按钮）。
 *   每项：{templateRef, templateId, name, domain, summary, feasibility, advisories[], executors:[{id,name}], executorsRaw[],
 *          delays, delayYears, durationYears, hasExecution, burdenBearers[], beneficiaries[], unaccounted[]? (在 payments 里),
 *          payments, conditions[], appliesIf, forum[], vetoes[], program_refs[], evidence_refs[], clauses[]}
 * - `policyFeasibilityReport(state)` → {ok, status:'available'|'none'|'seat_ended', ended, seatId, year,
 *      available:[同上], blocked:[{templateRef, templateId, name, reasons[], feasibility}], alreadyInForce:[templateRef...], advisories[]}
 *   blocked 只用于“事实说明/诊断”，不是按钮。
 * - `takePolicyProposal(state, {templateRef|templateId|template?})` → 内部 proposePolicy + adoptPolicy（一个动作）：
 *     返回 {ok, status:'adopted'|'blocked'|'already_in_force'|'not_available'|'invalid', templateRef, templateId,
 *           proposalId, clauseId?, reasons[], feasibility, clause?, readopted?}
 *     采纳后写真实 clause（enactedYear=currentYear；execution 取自模板，下一年起由 execution 阶段按执行者/条件/时滞/走样/后果结算）；
 *     采纳≠成功；blocked 时 reasons 可读；席位已结束 → not_available reason 'seat_ended'。
 * - `getPolicyProposalStatus(state, proposalId)` → {ok, status, proposal:{proposalId, templateRef, status, proposedYear, adoptedYear, clauseId, reasons}}
 *
 * 不造模板、不造收益、无成功率/正确按钮；模板来源仅为 state.policyTemplates（内容 pack）。
 */

import { ensureRules } from './config.js';
import { evaluatePolicyFeasibility, proposePolicy, adoptPolicy } from './policy.js';

const asList = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

function actorName(state, id) {
  if (typeof id !== 'string') return String(id?.name ?? id);
  const a = state.actors ? state.actors[id] : null;
  return a && typeof a.name === 'string' ? a.name : id;
}

/**
 * 查找某模板是否已有在行条款（同 templateRef/templateId 或 policyRef 命中）。返回 clause 或 null。
 * @param {any} state @param {string|null} templateRef @param {any} template
 */
export function templateAlreadyInForce(state, templateRef, template) {
  const tplId = template?.id ?? templateRef;
  const clauses = state.policies && state.policies.clauses ? state.policies.clauses : {};
  for (const c of Object.values(clauses)) {
    if (!c || c.status !== 'in_force') continue;
    if (c.templateRef === tplId || (templateRef && c.templateRef === templateRef) || c.policyRef === tplId || (templateRef && c.policyRef === templateRef)) return c;
  }
  return null;
}

/**
 * 把模板描述成 UI 可读的可行项（只读、真实字段；缺字段为 null/[]）。
 * @param {any} state @param {string|null} templateRef @param {any} template @param {any} feasibility
 */
export function describePolicyTemplate(state, templateRef, template, feasibility) {
  const tplId = template?.id ?? templateRef;
  const execIds = asList(template?.executors ?? template?.executor ?? template?.execution?.executor);
  const executors = execIds.map((id) => ({ id: typeof id === 'string' ? id : String(id?.id ?? id), name: actorName(state, id) }));
  const payments = template?.payments && typeof template.payments === 'object' ? template.payments : null;
  /** @type {any[]} */
  const burdenBearers = [];
  for (const x of [...asList(template?.burden_bearers), ...asList(payments?.who_pays), ...asList(payments?.unaccounted)]) if (!burdenBearers.includes(x)) burdenBearers.push(x);
  /** @type {any[]} */
  const beneficiaries = [];
  for (const x of [...asList(template?.beneficiaries), ...asList(payments?.who_benefits)]) if (!beneficiaries.includes(x)) beneficiaries.push(x);
  return {
    templateRef: templateRef ?? tplId,
    templateId: tplId,
    name: template?.name ?? tplId,
    domain: template?.domain ?? null,
    summary: template?.summary ?? template?.description ?? template?.gloss ?? null,
    feasibility,
    advisories: Array.isArray(feasibility?.advisories) ? feasibility.advisories : [],
    executors,
    executorsRaw: execIds,
    delays: template?.delays ?? null,
    delayYears: typeof template?.execution?.delayYears === 'number' ? template.execution.delayYears : null,
    durationYears: typeof template?.execution?.durationYears === 'number' ? template.execution.durationYears : null,
    hasExecution: !!(template?.execution ?? template?.parameters?.execution),
    burdenBearers,
    beneficiaries,
    payments,
    conditions: asList(template?.conditions),
    appliesIf: template?.applies_if ?? null,
    forum: asList(template?.forum_requirements ?? template?.forumRequirements),
    vetoes: asList(template?.vetoes),
    program_refs: asList(template?.program_refs),
    evidence_refs: asList(template?.evidence_refs ?? template?.sources),
    clauses: asList(template?.clauses),
  };
}

/**
 * 可行性报告（含 blocked 诊断；UI 只用 available 列表做按钮，blocked 用于事实说明）。
 * @param {any} state
 */
export function policyFeasibilityReport(state) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', available: [], blocked: [], alreadyInForce: [], advisories: [] };
  const templates = state.policyTemplates && typeof state.policyTemplates === 'object' ? state.policyTemplates : {};
  const ended = !!(state.ending && state.ending.declared === true);
  /** @type {any[]} */
  const available = [];
  /** @type {any[]} */
  const blocked = [];
  /** @type {string[]} */
  const alreadyInForce = [];
  /** @type {string[]} */
  const advisories = [];
  for (const [templateRef, template] of Object.entries(templates)) {
    if (!template || typeof template !== 'object') continue;
    const existing = templateAlreadyInForce(state, templateRef, template);
    if (existing) {
      alreadyInForce.push(templateRef);
      continue;
    }
    const feasibility = evaluatePolicyFeasibility(state, template);
    if (feasibility.ok) {
      if (!ended) available.push(describePolicyTemplate(state, templateRef, template, feasibility));
    } else {
      blocked.push({ templateRef, templateId: template.id ?? templateRef, name: template.name ?? templateRef, reasons: feasibility.reasons, feasibility });
    }
    for (const a of feasibility.advisories ?? []) if (!advisories.includes(a)) advisories.push(a);
  }
  return {
    ok: true,
    status: ended ? 'seat_ended' : available.length > 0 ? 'available' : 'none',
    ended,
    seatId: state.seatId ?? null,
    year: state.currentYear ?? null,
    available,
    blocked,
    alreadyInForce,
    advisories,
  };
}

/**
 * 可提（可行且未在行）政策模板列表（数组；无可行项 → []）。
 * @param {any} state
 */
export function listAvailablePolicyProposals(state) {
  const report = policyFeasibilityReport(state);
  return Array.isArray(report.available) ? report.available : [];
}

/**
 * 一步“提出并采纳”（内部 proposePolicy + adoptPolicy；在采纳年重新评估可行性）。
 * @param {any} state
 * @param {{templateRef?:string, templateId?:string, template?:any, clauseId?:string, text?:string, program_refs?:any[], evidence_refs?:any[], by?:string}} [params]
 */
export function takePolicyProposal(state, params = {}) {
  ensureRules(state);
  if (state.ending && state.ending.declared === true) return { ok: false, status: 'not_available', reason: 'seat_ended' };
  // W9：终年（status==='terminal'）后玩家动作被拒（时间轴终点；退席/声明结局/继任仍可用）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null };
  const templates = state.policyTemplates && typeof state.policyTemplates === 'object' ? state.policyTemplates : {};
  const ref =
    typeof params.templateRef === 'string'
      ? params.templateRef
      : typeof params.templateId === 'string'
        ? params.templateId
        : typeof params.template === 'string'
          ? params.template
          : params.template && typeof params.template === 'object' && typeof params.template.id === 'string'
            ? params.template.id
            : null;
  const template = ref && templates[ref] ? templates[ref] : params.template && typeof params.template === 'object' ? params.template : null;
  if (!template) return { ok: false, status: 'invalid', code: 'E_POLICY_TEMPLATE_MISSING', message: `找不到政策模板：${String(ref)}` };
  const existing = templateAlreadyInForce(state, ref, template);
  if (existing) {
    return { ok: true, status: 'already_in_force', templateRef: ref ?? template.id, templateId: template.id ?? ref, clauseId: existing.clauseId, feasibility: evaluatePolicyFeasibility(state, template) };
  }
  const proposal = proposePolicy(state, {
    templateRef: ref ?? template.id,
    template: ref && templates[ref] ? undefined : template,
    clauseId: params.clauseId,
    text: params.text,
    program_refs: params.program_refs,
    evidence_refs: params.evidence_refs,
    by: params.by,
  });
  if (!proposal.ok) {
    return {
      ok: false,
      status: proposal.status ?? 'blocked',
      templateRef: ref ?? template.id,
      templateId: template.id ?? ref,
      proposalId: proposal.proposalId ?? null,
      reasons: proposal.reasons ?? (proposal.message ? [proposal.message] : []),
      feasibility: proposal.feasibility ?? null,
      ...(proposal.code ? { code: proposal.code } : {}),
      ...(proposal.message ? { message: proposal.message } : {}),
    };
  }
  const adoption = adoptPolicy(state, { proposalId: proposal.proposalId, clauseId: params.clauseId, by: params.by });
  if (adoption.ok) {
    return {
      ok: true,
      status: 'adopted',
      templateRef: ref ?? template.id,
      templateId: template.id ?? ref,
      proposalId: proposal.proposalId,
      clauseId: adoption.clauseId,
      feasibility: adoption.feasibility ?? proposal.feasibility,
      clause: state.policies.clauses[adoption.clauseId] ?? null,
      ...(adoption.readopted ? { readopted: true } : {}),
    };
  }
  return {
    ok: false,
    status: adoption.status ?? 'blocked',
    templateRef: ref ?? template.id,
    templateId: template.id ?? ref,
    proposalId: proposal.proposalId,
    reasons: adoption.reasons ?? [],
    feasibility: adoption.feasibility ?? proposal.feasibility,
    ...(adoption.code ? { code: adoption.code } : {}),
    ...(adoption.message ? { message: adoption.message } : {}),
  };
}

/**
 * 提案状态查询。
 * @param {any} state @param {string} proposalId
 */
export function getPolicyProposalStatus(state, proposalId) {
  const p = state && state.policyProposals ? state.policyProposals[proposalId] : undefined;
  if (!p) return { ok: false, status: 'not_found', proposalId };
  return {
    ok: true,
    status: p.status,
    proposal: {
      proposalId: p.proposalId,
      templateRef: p.templateRef,
      status: p.status,
      proposedYear: p.proposedYear ?? null,
      adoptedYear: p.adoptedYear ?? null,
      clauseId: p.clauseId ?? null,
      reasons: p.feasibility && Array.isArray(p.feasibility.reasons) ? p.feasibility.reasons : [],
    },
  };
}
