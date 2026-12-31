// v8/src/ui/policy-adapter.js — W3 真实政策决策的只读评估 + 采纳动作适配（仅调用内核真实 API，不改 core）。
// 优先用内核 W3 便捷 API（listAvailablePolicyProposals / takePolicyProposal）；未提供时回退 W2 API：
//   evaluatePolicyFeasibility(state, template) 遍历 state.policyTemplates + proposePolicy → adoptPolicy。
// 只返回 ok:true 的模板；不可行模板不进入可操作列表。不造内容、不造成功率/推荐/最优。

import { engineApi } from './engine-adapter.js';

const DOMAIN_LABELS = {
  property: '土地/产权', labour: '劳动', obligation: '义务', tax_corvee: '税役', education: '教育', religion: '宗教',
  military: '军事', trade: '贸易/商业', land: '土地', membership: '身份/成员', knowledge: '知识', foreign: '对外',
  money_credit: '货币/信用', infrastructure: '工程/基建',
};

export function domainLabel(d) {
  const k = String(d ?? '');
  if (!k) return '';
  return DOMAIN_LABELS[k] || k;
}

function api() {
  try { return engineApi() || {}; } catch { return {}; }
}

/** 某个政策模板当前是否已有在行条款（命中即不再列为“可议”）。 */
export function inForceClauseFor(state, tplId) {
  const clauses = state && state.policies && state.policies.clauses && typeof state.policies.clauses === 'object'
    ? Object.values(state.policies.clauses) : [];
  const id = String(tplId);
  return clauses.find((c) => c && c.status === 'in_force' && (
    c.policyRef === id || c.templateRef === id ||
    c.clauseId === `clause.${id}` || c.clauseId === id || c.id === id
  )) || null;
}

/** 安全评估一个模板（内核 evaluatePolicyFeasibility；异常/未解析条件 → 不可行并带原因，不抛出）。 */
export function evaluateTemplateFeasibility(state, template) {
  const a = api();
  if (typeof a.evaluatePolicyFeasibility !== 'function') return { ok: false, reasons: ['evaluator_unavailable'] };
  try {
    const r = a.evaluatePolicyFeasibility(state, template);
    if (r && typeof r === 'object') return r;
    return { ok: false, reasons: ['evaluator_invalid_result'] };
  } catch (e) {
    return { ok: false, reasons: ['condition_unresolved'], error: String(e && e.message ? e.message : e) };
  }
}

/** 原因分类（用于“事实句”的原因分布，不展示模板名/灰按钮）。 */
export function reasonKind(r) {
  const s = String(r ?? '');
  if (s === 'not_applicable') return '不适用于本席/本年代';
  if (s.startsWith('condition_unmet')) return '条件未满足';
  if (s.startsWith('forum_unmet')) return '场域/受理未满足';
  if (s.startsWith('vetoed')) return '否决/阻力生效';
  if (s === 'condition_unresolved') return '条件未解析';
  if (s === 'evaluator_unavailable' || s === 'evaluator_invalid_result') return '评估器不可用';
  return '其他';
}

/** 把引擎的 reason 字符串翻成中性中文（保留原代码）。 */
export function reasonText(r) {
  const s = String(r ?? '');
  const strip = (p, label) => `${label}（${s.slice(p.length)}）`;
  if (s === 'not_applicable') return '不适用于本席（地区/年代档/年份/当时事实不满足）';
  if (s.startsWith('condition_unmet:')) return strip('condition_unmet:', '条件未满足');
  if (s.startsWith('condition_unmet')) return '条件未满足';
  if (s.startsWith('forum_unmet:')) return strip('forum_unmet:', '场域/受理条件未满足');
  if (s.startsWith('forum_unmet')) return '场域/受理条件未满足';
  if (s.startsWith('vetoed:')) return strip('vetoed:', '被否决/阻力生效');
  if (s === 'condition_unresolved') return '条件未解析（引擎无法判定，按不满足处理）';
  if (s === 'rejected_by_decision') return '决定不采纳（approve=false）';
  return s || '未知原因';
}

export function reasonsText(reasons) {
  const list = Array.isArray(reasons) ? reasons : (reasons ? [reasons] : []);
  if (!list.length) return '';
  return list.slice(0, 4).map(reasonText).join('；') + (list.length > 4 ? `；…另有 ${list.length - 4} 条` : '');
}

function normalizeEngineProposalItem(it, state, templates) {
  if (!it || typeof it !== 'object') return null;
  const rawTemplate = it.template && typeof it.template === 'object' ? it.template : null;
  const id = String(it.templateRef ?? it.templateId ?? it.id ?? (rawTemplate && rawTemplate.id) ?? '');
  if (!id) return null;
  const template = rawTemplate || templates.get(id) || null;
  if (!template) return null;
  const fe = it.feasibility && typeof it.feasibility === 'object' ? it.feasibility : (it.ok === false ? { ok: false, reasons: it.reasons || [] } : { ok: true, reasons: it.reasons || [] });
  return { id, name: it.name || template.name || template.title || id, template, feasibility: fe, meta: it, raw: it };
}

/**
 * 列出当前可议政策（只含可行且尚未在行者），并给出事实计数。
 * @returns {{source:'engine'|'local'|'none', available:any[], total:number, inForce:number, blocked:number, reasonKinds:Record<string,number>, templatesKnown:boolean, error:string|null}}
 */
export function listPolicyOptions(state) {
  const out = { source: 'local', available: [], total: 0, inForce: 0, blocked: 0, reasonKinds: {}, templatesKnown: false, error: null, ended: false };
  if (!state || typeof state !== 'object') { out.source = 'none'; return out; }
  const templates = state.policyTemplates && typeof state.policyTemplates === 'object' ? state.policyTemplates : {};
  const byId = new Map(Object.entries(templates).filter(([, t]) => t && typeof t === 'object'));
  out.total = byId.size;
  out.templatesKnown = byId.size > 0;
  out.ended = !!(state.ending && state.ending.declared);
  const a = api();

  // 1a) 内核 W3 policyFeasibilityReport（available + blocked + alreadyInForce + ended）；最完整，优先使用
  if (typeof a.policyFeasibilityReport === 'function') {
    try {
      const rep = a.policyFeasibilityReport(state);
      if (rep && typeof rep === 'object' && (Array.isArray(rep.available) || Array.isArray(rep.blocked) || Array.isArray(rep.alreadyInForce))) {
        out.source = 'engine-report';
        out.ended = rep.ended === true || out.ended;
        for (const it of rep.available || []) {
          const item = normalizeEngineProposalItem(it, state, byId);
          if (!item) continue;
          if (item.feasibility && item.feasibility.ok === false) continue;
          if (inForceClauseFor(state, item.id)) continue;
          if (out.available.some((x) => x.id === item.id)) continue;
          out.available.push(item);
        }
        out.inForce = Array.isArray(rep.alreadyInForce) ? rep.alreadyInForce.length : 0;
        if (!out.inForce) for (const [id] of byId) if (inForceClauseFor(state, id)) out.inForce += 1;
        out.blocked = Array.isArray(rep.blocked) ? rep.blocked.length : 0;
        for (const b of rep.blocked || []) for (const r of (b && Array.isArray(b.reasons) ? b.reasons : [])) { const k = reasonKind(r); out.reasonKinds[k] = (out.reasonKinds[k] || 0) + 1; }
        return out;
      }
    } catch (e) {
      out.error = String(e && e.message ? e.message : e);
      out.source = 'local';
      out.available = []; out.inForce = 0; out.blocked = 0; out.reasonKinds = {};
    }
  }

  // 1b) 内核 listAvailablePolicyProposals（数组；只返回 ok:true 的可提模板）
  if (typeof a.listAvailablePolicyProposals === 'function') {
    try {
      const raw = a.listAvailablePolicyProposals(state);
      let items = null;
      if (Array.isArray(raw)) items = raw;
      else if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.proposals)) items = raw.proposals;
        else if (Array.isArray(raw.available)) items = raw.available;
        else if (Array.isArray(raw.items)) items = raw.items;
        else if (Array.isArray(raw.templates)) items = raw.templates;
      }
      if (items) {
        out.source = 'engine';
        for (const it of items) {
          const item = normalizeEngineProposalItem(it, state, byId);
          if (!item) continue;
          if (item.feasibility && item.feasibility.ok === false) continue;
          if (inForceClauseFor(state, item.id)) { continue; }
          if (out.available.some((x) => x.id === item.id)) continue;
          out.available.push(item);
        }
        // 计数：在行 / 其余不可行
        for (const [id] of byId) {
          if (inForceClauseFor(state, id)) out.inForce += 1;
          else if (!out.available.some((x) => x.id === id)) out.blocked += 1;
        }
        if (out.available.length > 0 || raw && typeof raw === 'object' && (raw.total !== undefined || raw.blocked !== undefined)) {
          // 引擎列表可用且结果可信（非空，或引擎给了总计数/明确空列表）：直接返回
          return out;
        }
        // 引擎返回空但没有总数信息：再用本地评估交叉确认（防止 API 形状不同导致漏项）
        out.available = [];
        out.inForce = 0;
        out.blocked = 0;
      }
    } catch (e) {
      out.error = String(e && e.message ? e.message : e);
      out.source = 'local';
      out.available = []; out.inForce = 0; out.blocked = 0;
    }
  }

  // 2) 回退：对 state.policyTemplates 逐个 evaluatePolicyFeasibility
  for (const [id, template] of byId) {
    if (inForceClauseFor(state, id)) { out.inForce += 1; continue; }
    const fe = evaluateTemplateFeasibility(state, template);
    if (fe && fe.ok === true) out.available.push({ id, name: template.name || template.title || id, template, feasibility: fe, raw: null });
    else {
      out.blocked += 1;
      for (const r of (fe.reasons || ['unknown'])) { const k = reasonKind(r); out.reasonKinds[k] = (out.reasonKinds[k] || 0) + 1; }
    }
  }
  return out;
}

function normalizeTakeResult(res, templateId, name, source) {
  const r = res && typeof res === 'object' ? res : {};
  const status = r.status || (r.ok === true ? 'adopted' : 'blocked');
  return {
    ok: r.ok === true,
    status,
    clauseId: r.clauseId || (r.clause && r.clause.clauseId) || null,
    proposalId: r.proposalId || (r.proposal && r.proposal.proposalId) || null,
    reasons: Array.isArray(r.reasons) ? r.reasons : [],
    code: r.code || null,
    message: r.message || null,
    templateId,
    name,
    source,
    raw: r,
  };
}

/**
 * 真实采纳动作：优先内核 takePolicyProposal(state, {templateRef, templateId})；
 * 否则 proposePolicy(state, {templateRef}) → adoptPolicy(state, {proposalId})。
 * 返回统一形状 {ok,status,clauseId,proposalId,reasons,code,message,templateId,name,source}。
 */
export function takePolicyAction(state, templateId) {
  const a = api();
  const template = state && state.policyTemplates ? state.policyTemplates[templateId] : null;
  const name = (template && (template.name || template.title)) || templateId;
  try {
    if (typeof a.takePolicyProposal === 'function') {
      const res = a.takePolicyProposal(state, { templateRef: templateId, templateId });
      return normalizeTakeResult(res, templateId, name, 'engine');
    }
    if (typeof a.proposePolicy !== 'function' || typeof a.adoptPolicy !== 'function') {
      return { ok: false, status: 'invalid', code: 'E_POLICY_API_UNAVAILABLE', message: '内核未导出 takePolicyProposal / proposePolicy / adoptPolicy', reasons: [], clauseId: null, proposalId: null, templateId, name, source: 'none' };
    }
    const proposal = a.proposePolicy(state, { templateRef: templateId }) || {};
    if (proposal.ok !== true) {
      return { ok: false, status: proposal.status || 'blocked', code: proposal.code || null, message: proposal.message || null, reasons: proposal.reasons || [], clauseId: null, proposalId: proposal.proposalId || null, templateId, name, source: 'propose+adopt' };
    }
    const adopt = a.adoptPolicy(state, { proposalId: proposal.proposalId }) || {};
    return normalizeTakeResult({ ...adopt, proposalId: adopt.proposalId ?? proposal.proposalId, reasons: adopt.reasons ?? proposal.reasons ?? [] }, templateId, name, 'propose+adopt');
  } catch (e) {
    return { ok: false, status: 'invalid', code: e && e.code ? String(e.code) : null, message: e && e.message ? String(e.message) : String(e), reasons: [], clauseId: null, proposalId: null, templateId, name, source: 'error' };
  }
}

// ---------------------------------------------------------------------------
// W5：在行条款撤销（revokePolicy；仅在真实接口可用时出现按钮）
// ---------------------------------------------------------------------------

/** 内核 revokePolicy 是否可用。 */
export function revokeApiAvailable() {
  return typeof api().revokePolicy === 'function';
}

/** 在行条款（state.policies.clauses 中 status==='in_force'）。 */
export function inForceClauses(state) {
  const clauses = state && state.policies && state.policies.clauses && typeof state.policies.clauses === 'object'
    ? Object.values(state.policies.clauses) : [];
  return clauses.filter((c) => c && c.status === 'in_force');
}

/** 已撤销 / 已到期条款（事实列表；只读）。 */
export function inactiveClauses(state) {
  const clauses = state && state.policies && state.policies.clauses && typeof state.policies.clauses === 'object'
    ? Object.values(state.policies.clauses) : [];
  return clauses.filter((c) => c && (c.status === 'revoked' || c.status === 'expired'));
}

/**
 * 真实撤销动作：revokePolicy(state, {clauseId, reason?})。
 * 返回 {ok,status,clauseId,reason,code,message,source}；失败不抛、不伪造成功。
 */
export function revokePolicySafe(state, clauseId, reason) {
  const out = { ok: false, status: 'not_available', clauseId: clauseId || null, reason: null, code: null, message: null, source: 'engine' };
  if (!state || typeof state !== 'object') { out.reason = 'no_state'; out.source = 'none'; return out; }
  if (!clauseId) { out.status = 'invalid'; out.code = 'E_CLAUSE_ID'; out.message = '缺少 clauseId'; return out; }
  const a = api();
  if (typeof a.revokePolicy !== 'function') { out.source = 'missing'; out.reason = 'revoke_api_unavailable'; return out; }
  try {
    const p = { clauseId };
    if (reason !== undefined && reason !== null) p.reason = String(reason);
    const r = a.revokePolicy(state, p);
    if (r && typeof r === 'object') {
      out.ok = r.ok === true;
      out.status = r.status || (r.ok === true ? 'applied' : 'not_available');
      out.clauseId = r.clauseId || clauseId;
      out.reason = r.reason || null;
      out.code = r.code || null;
      out.message = r.message || null;
    } else { out.reason = 'invalid_engine_return'; out.source = 'error'; }
  } catch (e) {
    out.source = 'error';
    out.reason = 'engine_error';
    out.code = e && e.code ? String(e.code) : null;
    out.message = e && e.message ? String(e.message) : String(e);
  }
  return out;
}

const REVOKE_REASONS = {
  no_state: '没有 state',
  seat_ended: '席位已结束（seat_ended）：不再提供撤销条款动作',
  revoke_api_unavailable: '内核未导出 revokePolicy（撤销接口不可用）',
  E_CLAUSE_ID: '缺少 clauseId',
  E_HOOK_INVALID: 'revoke_policy_clause 钩子拒绝（E_HOOK_INVALID：找不到该条款等）',
  invalid_state: 'state 无效',
  invalid_engine_return: '内核返回了无法识别的结果',
  engine_error: '内核调用异常',
};

export function revokeReasonText(reason) {
  if (!reason) return '';
  const k = String(reason);
  if (REVOKE_REASONS[k]) return REVOKE_REASONS[k];
  if (k.startsWith('E_')) return `内核拒绝：${k}`;
  return k;
}

/** 撤销结果一行中文（真实结果；不隐藏失败原因）。 */
export function revokeResultText(res) {
  if (!res) return '';
  if (res.ok) {
    return `已撤销条款 ${res.clauseId || '—'}（status=${res.status || 'applied'}）：条款状态 → revoked，revokedYear 写入当前年，history 留一条 revoked 记录；不删除历史。该模板若再次满足可行性，会重新出现在“可议政策”。`;
  }
  const why = [res.reason ? revokeReasonText(res.reason) : '', res.code ? revokeReasonText(res.code) : '', res.message && !res.code ? String(res.message) : ''].filter(Boolean).join('；');
  return `撤销未成功（status=${res.status || 'not_available'}）：${why || '引擎未接受'}。条款状态未变。`;
}

/** 采纳结果的一行中文（不隐藏失败原因）。 */
export function takeResultText(res) {
  if (!res) return '';
  const nm = res.name || res.templateId || '';
  if (res.ok) {
    if (res.status === 'already_in_force') return `「${nm}」已经在行（条款 ${res.clauseId || '—'}），未重复采纳。`;
    return `已采纳「${nm}」→ 在行条款 ${res.clauseId || '（引擎未返回 clauseId）'}${res.proposalId ? `（提案 ${res.proposalId}）` : ''}`;
  }
  const why = res.reasons && res.reasons.length ? reasonsText(res.reasons) : '';
  const codeBits = [res.code, res.message].filter(Boolean).join(' · ');
  return `未采纳「${nm}」（${res.status || '未成功'}）${why ? `：${why}` : ''}${codeBits ? `${why ? '；' : '：'}${codeBits}` : ''}`;
}
