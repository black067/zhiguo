/**
 * P 政策：提案 / 采纳（W2 规则 v2）。保留 W1 的条款执行（execution 阶段）。
 *
 * 设计口径：**没有正确按钮、没有成功率、没有固定加成**；提出/通过只由“内容条件/场域/联盟否决/适用域”决定，
 * 通过 ≠ 成功：采纳后仍按 execution 块的执行者/条件/时滞/走样/后果结算（可能未履行、走样、代价落到承担者）。
 *
 * 模板字段（state.policyTemplates[templateRef]；W2 seat pack 的 policyTemplates/policies）：
 *   { id, name, proposed_by, executors, forum_requirements[], vetoes[], conditions[], applies_if{regions?,era_bands?,years?,facts?},
 *     execution{...见 W1-engine.md}, program_refs[], payments{}, delays[], distortion_directions[], evidence_refs[], ... }
 * 可行性 evaluatePolicyFeasibility(state, template)：
 *   - applies_if.regions 须含 state.seat.areaId；era_bands 须含 state.time.bandId；years 为 [start,end]（含）或年份表须含 currentYear；facts 逐条满足；
 *   - conditions[]：逐条 resolveCondition（条件表/事实/flags/谓词）→ 必须全部 resolved 且 ok（未解析=不满足：不能证明条件成熟）；
 *   - forum_requirements[]：同上（条件化的场域要求）；未满足 → forum_unmet；
 *   - vetoes[]：逐条 resolveCondition；**ok===true 的否决者存在** → vetoed:<name>（unresolved 的否决者不当作否决，记入 unresolvedVetoes）；
 *   - 任一不满足 → ok:false（不阻止记录提案为 blocked；可等条件变化后再 adopt）。
 * proposePolicy(state, {templateRef?, template?, proposalId?, text?, program_refs?, evidence_refs?})
 *   → 记 state.policyProposals[proposalId] {proposalId, templateRef, template(快照，可序列化), status:'proposed'|'blocked', proposedYear, feasibility, ...}
 *     counters.rules.proposals++，log policy_proposed；返回 {ok, status, proposalId, feasibility, reasons}。
 * adoptPolicy(state, {proposalId?|templateRef?|template?, approve?:boolean, clauseId?, by?})
 *   → 在采纳年**重新评估**可行性：不通过 → {ok:false, status:'blocked', reasons}（若来自提案则 proposal.status='blocked'；不改变条款）；
 *     approve===false → proposal.status='rejected'（不建立条款）；
 *     通过 → 经 add_policy_clause 钩子建立在行条款（enactedYear=currentYear；execution 取自模板，下一年的 execution 阶段开始按时滞/条件执行），
 *     并在条款上记 proposalId/templateRef；proposal.status='adopted'；counters.rules.adopted++；log policy_adopted。
 *     同 clauseId 已在行 → {ok:true, status:'already_in_force', clauseId}。
 * revokePolicy(state, {clauseId, reason?}) → revoke_policy_clause 钩子包装。
 * 计数：proposals / adopted / rejected / blocked。
 */

import { CoreError } from '../errors.js';
import { applyEffectHook } from '../hooks.js';
import { resolveCondition, resolveConditions } from './conditions.js';
import { ensureRules } from './config.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

/** 条件项是否“可判定”（布尔/字符串/谓词对象）；非谓词对象（如 {name:'忽里台'}）只作 advisory，不当条件解析。 */
function isPredicateLike(v) {
  return (
    typeof v === 'boolean' ||
    typeof v === 'string' ||
    (v && typeof v === 'object' && !Array.isArray(v) && (v.kind !== undefined || v.all !== undefined || v.any !== undefined || v.not !== undefined))
  );
}

/** 安全解析单个条件项：非谓词对象/非法对象 → unresolved（advisory），不抛错。 */
function safeResolve(state, item) {
  try {
    if (isPredicateLike(item)) return resolveCondition(state, item);
    return { ok: false, resolved: false, source: 'advisory', reason: 'non_condition_descriptor' };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, resolved: false, source: 'advisory', reason: e.code };
    throw e;
  }
}

/** 场域/机构匹配：字符串或对象（id/name）若指向 state.venues/institutions/channels 中已存在的实体 → 视为满足。 */
function matchVenueOrInstitution(state, item) {
  const ids = [];
  const names = [];
  if (typeof item === 'string') {
    ids.push(item);
    names.push(item);
  } else if (item && typeof item === 'object') {
    for (const k of ['venue', 'venueRef', 'venue_id', 'id', 'ref', 'institution', 'institutionRef', 'channel', 'channelRef']) {
      if (typeof item[k] === 'string') ids.push(item[k]);
    }
    for (const k of ['name', 'label', 'title', 'venueName', 'institutionName']) if (typeof item[k] === 'string') names.push(item[k]);
  }
  for (const [coll, label] of [
    ['venues', 'venue'],
    ['institutions', 'institution'],
    ['channels', 'channel'],
  ]) {
    const c = state[coll];
    if (!c || typeof c !== 'object') continue;
    for (const id of ids) if (c[id]) return { matched: `${label}:${id}` };
    for (const name of names) {
      for (const o of Object.values(c)) {
        if (o && typeof o === 'object' && (o.name === name || o.title === name || o.id === name)) return { matched: `${label}:${o.id ?? name}` };
      }
    }
  }
  return null;
}

/** 条件项显示名。 */
function conditionName(x) {
  if (typeof x === 'string') return x;
  if (x && typeof x === 'object') return String(x.name ?? x.label ?? x.title ?? x.id ?? 'predicate');
  return String(x);
}

/** 模板是否可以“已在行”资源（W2 pack 用 inForce/status 标记）→ 初始化时归为条款。 @param {any} p */
export function isInForcePolicy(p) {
  return !!(p && typeof p === 'object' && (p.inForce === true || p.in_force === true || p.status === 'in_force'));
}

/**
 * 评估政策可行性（不修改 state；无随机、无固定加成）。
 * @param {any} state @param {any} template
 */
export function evaluatePolicyFeasibility(state, template) {
  /** @type {string[]} */
  const reasons = [];
  /** @type {string[]} */
  const advisories = [];
  if (!template || typeof template !== 'object') {
    return { ok: false, reasons: ['invalid_template'], advisories: [], applies: [], conditions: { ok: false, details: [] }, forum: { ok: false, details: [], unmet: [], advisories: [] }, vetoes: { active: [], unresolved: [] } };
  }
  /** @type {Array<{check:string, ok:boolean, expected?:any, failed?:any[], actual?:any}>} */
  const applies = [];
  const ai = template.applies_if && typeof template.applies_if === 'object' && !Array.isArray(template.applies_if) ? template.applies_if : null;
  if (ai) {
    const region = state.seat?.areaId;
    if (Array.isArray(ai.regions) && ai.regions.length > 0 && !ai.regions.includes(region)) applies.push({ check: 'regions', ok: false, expected: ai.regions, actual: region });
    if (Array.isArray(ai.era_bands) && ai.era_bands.length > 0 && !ai.era_bands.includes(state.time.bandId)) applies.push({ check: 'era_bands', ok: false, expected: ai.era_bands, actual: state.time.bandId });
    if (Array.isArray(ai.years) && ai.years.length > 0) {
      const ys = ai.years.map(Number).filter(Number.isFinite);
      let okYear = false;
      if (ys.length === 2) okYear = state.currentYear >= ys[0] && state.currentYear <= ys[1];
      else if (ys.length === 1) okYear = state.currentYear === ys[0];
      else if (ys.length > 2) okYear = ys.includes(state.currentYear);
      if (!okYear) applies.push({ check: 'years', ok: false, expected: ai.years, actual: state.currentYear });
    }
    if (Array.isArray(ai.facts) && ai.facts.length > 0) {
      const failed = [];
      for (const f of ai.facts) {
        const r = safeResolve(state, f);
        if (!(r.resolved && r.ok)) failed.push(conditionName(f));
      }
      if (failed.length > 0) applies.push({ check: 'facts', ok: false, failed });
    }
  }
  // conditions：未解析/未满足 → 严格阻断（不能证明条件成熟）；非谓词对象不抛错，记为未解析。
  const condItems = arr(template.conditions);
  const condDetails = condItems.map((c) => ({ cond: c, ...safeResolve(state, c) }));
  const conditions = { ok: condDetails.every((d) => d.ok), details: condDetails };
  // forum_requirements：命中 state.venues/institutions/channels（id 或 name）→ 满足；解析为 true → 满足；解析为 false → forum_unmet；
  //   无法解析的自然语言/描述性对象 → advisory（不阻断；引擎不能据此判定场域不存在，也不当已满足）。
  const forumReq = arr(template.forum_requirements ?? template.forumRequirements);
  const forumDetails = forumReq.map((f) => {
    const m = matchVenueOrInstitution(state, f);
    if (m) return { req: f, ok: true, resolved: true, source: 'venue', matched: m.matched };
    const r = safeResolve(state, f);
    return { req: f, ok: r.ok, resolved: r.resolved, source: r.source, ...(r.reason ? { reason: r.reason } : {}) };
  });
  const forumUnmet = forumDetails.filter((d) => d.resolved && !d.ok);
  const forumAdvisory = forumDetails.filter((d) => !d.resolved);
  const forum = { ok: forumUnmet.length === 0, details: forumDetails, unmet: forumUnmet.map((d) => d.req), advisories: forumAdvisory.map((d) => d.req) };
  // vetoes：解析为 true 的否决者 → 阻断；命中 venue/机构 → 视为否决在场；未解析 → advisory（不阻断、不臆断）。
  const vetoList = arr(template.vetoes);
  const vetoDetails = vetoList.map((v) => {
    const m = matchVenueOrInstitution(state, v);
    if (m) return { veto: v, ok: true, resolved: true, source: 'venue', matched: m.matched };
    const r = safeResolve(state, v);
    return { veto: v, ok: r.ok, resolved: r.resolved, source: r.source };
  });
  const active = vetoDetails.filter((v) => v.resolved && v.ok);
  const unresolved = vetoDetails.filter((v) => !v.resolved).map((v) => v.veto);

  if (applies.some((a) => !a.ok)) reasons.push('not_applicable');
  if (!conditions.ok) reasons.push(...conditions.details.filter((d) => !d.ok).map((d) => `condition_unmet:${conditionName(d.cond)}`));
  if (!forum.ok) reasons.push(...forumUnmet.map((d) => `forum_unmet:${conditionName(d.req)}`));
  for (const v of active) reasons.push(`vetoed:${conditionName(v.veto)}`);
  for (const v of forumAdvisory) advisories.push(`forum_advisory:${conditionName(v.req)}`);
  for (const v of unresolved) advisories.push(`veto_advisory:${conditionName(v)}`);
  return {
    ok: reasons.length === 0,
    reasons,
    advisories,
    applies,
    conditions,
    forum,
    vetoes: { active: active.map((v) => v.veto), unresolved },
  };
}

/**
 * 提案。
 * @param {any} state
 * @param {{templateRef?:string, template?:any, proposalId?:string, text?:string, program_refs?:any[], evidence_refs?:any[], by?:string}} [params]
 */
export function proposePolicy(state, params = {}) {
  ensureRules(state);
  if (state.ending && state.ending.declared === true) return { ok: false, status: 'not_available', reason: 'seat_ended' };
  // W9：终年后玩家动作被拒（时间轴终点）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null };
  const templateRef = typeof params.templateRef === 'string' ? params.templateRef : params.template && typeof params.template.id === 'string' ? params.template.id : null;
  const template = params.template && typeof params.template === 'object' ? params.template : templateRef && state.policyTemplates ? state.policyTemplates[templateRef] : null;
  if (!template || typeof template !== 'object') {
    return { ok: false, status: 'invalid', code: 'E_POLICY_TEMPLATE_MISSING', message: `找不到政策模板：${String(templateRef)}` };
  }
  const feasibility = evaluatePolicyFeasibility(state, template);
  state.policyProposals = state.policyProposals && typeof state.policyProposals === 'object' ? state.policyProposals : {};
  state.counters.seq.policyProposal = (state.counters.seq.policyProposal | 0) + 1;
  const proposalId = typeof params.proposalId === 'string' && params.proposalId ? params.proposalId : `proposal.${template.id ?? templateRef ?? 'ad-hoc'}.${state.counters.seq.policyProposal}`;
  const proposal = {
    proposalId,
    templateRef: templateRef ?? template.id ?? null,
    template: JSON.parse(JSON.stringify(template)),
    clauseId: typeof params.clauseId === 'string' ? params.clauseId : undefined,
    text: typeof params.text === 'string' ? params.text : template.name ?? null,
    program_refs: arr(params.program_refs ?? template.program_refs),
    evidence_refs: arr(params.evidence_refs ?? template.evidence_refs),
    proposedBy: params.by ?? template.proposed_by ?? null,
    proposedYear: state.currentYear,
    status: feasibility.ok ? 'proposed' : 'blocked',
    feasibility,
  };
  state.policyProposals[proposalId] = proposal;
  state.counters.rules.proposals += 1;
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'policy_proposed', proposalId, templateRef: proposal.templateRef, ok: feasibility.ok, reasons: feasibility.reasons });
  return { ok: feasibility.ok, status: proposal.status, proposalId, feasibility, reasons: feasibility.reasons };
}

/**
 * 采纳（在采纳年重新评估可行性；无正确按钮、无成功率）。
 * @param {any} state
 * @param {{proposalId?:string, templateRef?:string, template?:any, approve?:boolean, clauseId?:string, by?:string}} [params]
 */
export function adoptPolicy(state, params = {}) {
  ensureRules(state);
  if (state.ending && state.ending.declared === true) return { ok: false, status: 'not_available', reason: 'seat_ended' };
  // W9：终年后玩家动作被拒（时间轴终点）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null };
  state.policyProposals = state.policyProposals && typeof state.policyProposals === 'object' ? state.policyProposals : {};
  const proposal = typeof params.proposalId === 'string' ? state.policyProposals[params.proposalId] ?? null : null;
  if (typeof params.proposalId === 'string' && !proposal) {
    return { ok: false, status: 'invalid', code: 'E_POLICY_PROPOSAL_MISSING', message: `找不到提案：${params.proposalId}` };
  }
  const templateRef = params.templateRef ?? proposal?.templateRef ?? null;
  const template = params.template && typeof params.template === 'object' ? params.template : proposal?.template ?? (templateRef && state.policyTemplates ? state.policyTemplates[templateRef] : null);
  if (!template || typeof template !== 'object') {
    return { ok: false, status: 'invalid', code: 'E_POLICY_TEMPLATE_MISSING', message: `找不到政策模板：${String(templateRef)}` };
  }
  const feasibility = evaluatePolicyFeasibility(state, template);
  if (!feasibility.ok) {
    if (proposal) proposal.status = 'blocked';
    state.counters.rules.blocked += 1;
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'policy_adoption_blocked', proposalId: proposal?.proposalId ?? null, templateRef: templateRef ?? template.id ?? null, reasons: feasibility.reasons });
    return { ok: false, status: 'blocked', reasons: feasibility.reasons, feasibility, proposalId: proposal?.proposalId ?? null };
  }
  if (params.approve === false) {
    if (proposal) proposal.status = 'rejected';
    state.counters.rules.rejected += 1;
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'policy_rejected', proposalId: proposal?.proposalId ?? null, templateRef: templateRef ?? template.id ?? null });
    return { ok: false, status: 'rejected', reasons: ['rejected_by_decision'], feasibility, proposalId: proposal?.proposalId ?? null };
  }
  const tplId = template.id ?? templateRef ?? 'policy.ad-hoc';
  const clauseId = typeof params.clauseId === 'string' && params.clauseId ? params.clauseId : typeof proposal?.clauseId === 'string' ? proposal.clauseId : `clause.${tplId}`;
  const existing = state.policies.clauses[clauseId];
  const execution = template.execution ?? template.parameters?.execution ?? template.rule ?? null;
  const executors = arr(template.executors ?? template.executor);
  if (existing && existing.status === 'in_force') {
    return { ok: true, status: 'already_in_force', clauseId, feasibility, proposalId: proposal?.proposalId ?? null };
  }
  // 重新采纳（曾被撤销/到期的同 clauseId 条款）：复用记录，保留 history，不重复 add_policy_clause（避免 id 冲突）。
  if (existing && (existing.status === 'revoked' || existing.status === 'expired')) {
    existing.status = 'in_force';
    existing.policyRef = tplId;
    existing.execution = execution;
    existing.templateRef = tplId;
    existing.proposalId = proposal?.proposalId ?? null;
    existing.adoptedYear = state.currentYear;
    existing.enactedYear = state.currentYear;
    delete existing.revokedYear;
    delete existing.expiredYear;
    existing.history = Array.isArray(existing.history) ? existing.history : [];
    existing.history.push({ year: state.currentYear, event: 're-adopted' });
    if (proposal) {
      proposal.status = 'adopted';
      proposal.adoptedYear = state.currentYear;
      proposal.clauseId = clauseId;
    }
    state.counters.rules.adopted += 1;
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'policy_adopted', clauseId, templateRef: tplId, proposalId: proposal?.proposalId ?? null, hasExecution: !!execution, readopted: true });
    return { ok: true, status: 'adopted', clauseId, templateRef: tplId, feasibility, proposalId: proposal?.proposalId ?? null, readopted: true };
  }
  try {
    const res = applyEffectHook(state, {
      hook: 'add_policy_clause',
      params: {
        clauseId,
        policyTemplateRef: tplId,
        proposedBy: proposal?.proposedBy ?? params.by ?? template.proposed_by ?? null,
        forum: Array.isArray(template.forum_requirements) ? template.forum_requirements.join(' / ') : null,
        executors,
        text: proposal?.text ?? template.name ?? tplId,
        parameters: { ...(template.parameters && typeof template.parameters === 'object' ? template.parameters : {}) },
        payments: template.payments ?? null,
        delays: template.delays ?? null,
        distortion_directions: template.distortion_directions ?? [],
        program_refs: arr(proposal?.program_refs ?? template.program_refs),
        conditions: template.conditions ?? null,
        ifNoAction: template.if_no_action ?? template.ifNoAction ?? null,
        reversibility: template.reversibility ?? null,
        evidence_refs: arr(proposal?.evidence_refs ?? template.evidence_refs ?? template.sources),
      },
    });
    if (res.status !== 'applied') return { ok: false, status: 'invalid', code: 'E_POLICY_ADOPT_FAILED', message: `add_policy_clause 返回 ${res.status}` };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'invalid', code: e.code, message: e.message };
    throw e;
  }
  const clause = state.policies.clauses[clauseId];
  clause.execution = execution;
  clause.templateRef = tplId;
  clause.proposalId = proposal?.proposalId ?? null;
  clause.adoptedYear = state.currentYear;
  clause.enactedYear = state.currentYear;
  if (proposal) {
    proposal.status = 'adopted';
    proposal.adoptedYear = state.currentYear;
    proposal.clauseId = clauseId;
  }
  state.counters.rules.adopted += 1;
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'policy_adopted', clauseId, templateRef: tplId, proposalId: proposal?.proposalId ?? null, hasExecution: !!execution });
  return { ok: true, status: 'adopted', clauseId, templateRef: tplId, feasibility, proposalId: proposal?.proposalId ?? null };
}

/**
 * 撤销在行条款（revoke_policy_clause 包装）。
 * @param {any} state @param {{clauseId:string, reason?:string}} params
 */
export function revokePolicy(state, params = /** @type {any} */ ({})) {
  if (state.ending && state.ending.declared === true) return { ok: false, status: 'not_available', reason: 'seat_ended', clauseId: params.clauseId };
  // W9：终年后玩家动作被拒（时间轴终点）
  if (state.status === 'terminal') return { ok: false, status: 'not_available', reason: 'terminal_year', year: state.currentYear ?? null, clauseId: params.clauseId };
  try {
    const res = applyEffectHook(state, { hook: 'revoke_policy_clause', params: { clauseId: params.clauseId, reason: params.reason ?? null } });
    return { ok: res.status === 'applied', status: res.status, clauseId: params.clauseId };
  } catch (e) {
    if (e instanceof CoreError) return { ok: false, status: 'invalid', code: e.code, message: e.message };
    throw e;
  }
}
