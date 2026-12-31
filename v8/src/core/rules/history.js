/**
 * W3 结局 / 史评 v1（多维事实；**无总分/排名/善良分/解放得分/单一进步尺度**）。
 *
 * `evaluateHistory(state)`：只读，从 state 的真实数据拼多维事实清单；state 中没有的维度写入 `unknown`（不编造）：
 *   dimensions: {
 *     production: { registers[], productionFacts[], relations[], available, unknown[] },
 *     policies:   { adopted[], inForce[], expired[], revoked[], proposals[], execution{counters}, whoBenefits[], whoPays[], unaccounted[], available, unknown[] },
 *     ideas:      { traditions[], currents[], responses[](谁承认/反对及依据), available, unknown[] },
 *     goals:      { claims[], fulfilled[], partiallyFulfilled[], broken[], untested[], reinterpreted[], captured[], promisesBroken[], unresolvedCriteria[], available, unknown[] },
 *     consequences: { count, items[]（H：谁下令/执行/承受、harms、两档叙述、机制效果）, available, unknown[] },
 *     accountability: { whoBears（承受者计数）, whoOrders[], whoExecutes[], unaccounted[]（政策 payments.unaccounted）, whoBenefits[], available, unknown[] },
 *   }
 *   ending: null | {declared, kind, year, reason, title, summary, conditions[], declaredBy}
 *   unknown[]（全部缺失维度键）、notes[]（口径说明）。
 * 多视角/内在标准：这里只列事实与谁得利/承担/未入账/失信承诺；不做历史判词、不排序、不合成分数。
 *
 * `retireSeat(state, {reason?, title?, summary?, by?})`：主动退席（v1）。写 state.ending{kind:'retire',...} 与 state.ended（若空）；
 *   log seat_retired；世界继续（时钟可继续推进；玩家动作 API 对已结束席位返回 not_available 'seat_ended'）。返回 {ok, status:'retired'|'already_ended', ending, history}。
 * `declareEnding(state, {kind, reason, title?, summary?, conditions?, evidence_refs?, by?})`：声明结局（kind ∈ ENDING_KINDS）。
 *   非 'retire' 的结局**必须给 reason**（按证据声明）。W3 **不自动判定失败/崩解/被征服**（无自动触发条件；留 W4+ 扩展点）；
 *   不要凭空调用——这是给 lead/史评/内容脚本的显式声明入口。返回 {ok, status:'declared'|'already_ended'|'invalid', ending, history?}。
 * 已声明结局后再次调用 → {ok:false, status:'already_ended', ending}（不覆盖）。
 */

import { ensureRules } from './config.js';

export const ENDING_KINDS = Object.freeze(['retire', 'failure', 'collapse', 'conquest', 'terminal', 'other']);

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);
const uniq = (xs) => {
  const out = [];
  for (const x of xs) if (x !== undefined && x !== null && !out.includes(x)) out.push(x);
  return out;
};
const has = (o, k) => !!o && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);

const DEFAULT_TITLES = Object.freeze({
  retire: '主动退席',
  failure: '失势/失败',
  collapse: '崩解',
  conquest: '被征服',
  terminal: '时间轴终点',
  other: '其他结局',
});

/**
 * 多维史评事实（只读；无总分/排名）。
 * @param {any} state
 */
export function evaluateHistory(state) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', reason: 'invalid_state' };
  /** @type {string[]} */
  const unknown = [];

  // --- 生产条件 / 领域量 / 关系 ---
  const registers = [];
  for (const [regionId, regs] of Object.entries(state.registers && typeof state.registers === 'object' ? state.registers : {})) {
    for (const [register, row] of Object.entries(regs && typeof regs === 'object' ? regs : {})) {
      if (!row || typeof row !== 'object') continue;
      registers.push({ region: regionId, register, value: row.value ?? null, unit: row.unit ?? null, year: row.year ?? null });
    }
  }
  const productionFacts = Object.values(state.facts && typeof state.facts === 'object' ? state.facts : {})
    .filter((f) => f && typeof f === 'object')
    .map((f) => ({ fact_key: f.fact_key ?? f.id ?? null, statement: f.statement ?? null, domain: f.domain ?? null, aspect: f.aspect ?? null, magnitude: f.magnitude ?? null, constraint: f.constraint ?? null, trend: f.trend ?? null, evidence_refs: arr(f.evidence_refs), carrier: f.carrier ?? null }));
  const relations = Object.values(state.relations && typeof state.relations === 'object' ? state.relations : {})
    .filter((r) => r && typeof r === 'object')
    .map((r) => ({ id: r.id ?? null, type: r.type ?? null, regionId: r.regionId ?? r.region_id ?? null, fields: r.fields ?? {}, terms: arr(r.terms), predominance: r.predominance ?? null, lastSettlement: r.lastSettlement ?? null, internalOnlyQuantities: (arr(r.internal_only_quantities)).map((q) => ({ id: q?.id ?? null, role: q?.role ?? null, value: q?.value ?? null, unit: q?.unit ?? null, scope: q?.scope ?? null, context_justification: q?.context_justification ?? null })) }));
  const prodUnknown = [];
  if (registers.length === 0) prodUnknown.push('registers_absent');
  if (productionFacts.length === 0) prodUnknown.push('production_facts_absent');
  if (relations.length === 0) prodUnknown.push('relations_absent');
  unknown.push(...prodUnknown);

  // --- 政策 ---
  const clauses = Object.values(state.policies && state.policies.clauses && typeof state.policies.clauses === 'object' ? state.policies.clauses : {}).filter((c) => c && typeof c === 'object');
  const clauseView = (c) => ({
    clauseId: c.clauseId ?? null,
    policyRef: c.policyRef ?? null,
    templateRef: c.templateRef ?? c.policyRef ?? null,
    text: c.text ?? null,
    proposedBy: c.proposedBy ?? null,
    executors: arr(c.executors),
    enactedYear: c.enactedYear ?? null,
    adoptedYear: c.adoptedYear ?? null,
    expiredYear: c.expiredYear ?? null,
    revokedYear: c.revokedYear ?? null,
    program_refs: arr(c.program_refs),
    hasExecution: !!(c.execution ?? c.parameters?.execution),
  });
  const inForce = clauses.filter((c) => c.status === 'in_force').map(clauseView);
  const expired = clauses.filter((c) => c.status === 'expired').map(clauseView);
  const revoked = clauses.filter((c) => c.status === 'revoked').map(clauseView);
  const proposals = Object.values(state.policyProposals && typeof state.policyProposals === 'object' ? state.policyProposals : {})
    .filter((p) => p && typeof p === 'object')
    .map((p) => ({ proposalId: p.proposalId ?? null, templateRef: p.templateRef ?? null, status: p.status ?? null, proposedYear: p.proposedYear ?? null, adoptedYear: p.adoptedYear ?? null, clauseId: p.clauseId ?? null, reasons: arr(p.feasibility?.reasons) }));
  const adopted = proposals.filter((p) => p.status === 'adopted').map((p) => ({ proposalId: p.proposalId, templateRef: p.templateRef, adoptedYear: p.adoptedYear, clauseId: p.clauseId }));
  const whoBenefits = [];
  const whoPays = [];
  const unaccounted = [];
  for (const c of clauses) {
    const pay = c.payments && typeof c.payments === 'object' ? c.payments : null;
    if (!pay) continue;
    for (const x of arr(pay.who_benefits)) if (!whoBenefits.includes(x)) whoBenefits.push(x);
    for (const x of arr(pay.who_pays)) if (!whoPays.includes(x)) whoPays.push(x);
    for (const x of arr(pay.unaccounted)) if (!unaccounted.includes(x)) unaccounted.push(x);
  }
  const rc = state.counters && state.counters.rules ? state.counters.rules : {};
  const execution = {
    targets: rc.targets ?? null,
    fulfilled: rc.fulfilled ?? null,
    unfulfilled: rc.unfulfilled ?? null,
    distorted: rc.distorted ?? null,
    delayed: rc.delayed ?? null,
    expired: rc.expired ?? null,
    delinquent: rc.delinquent ?? null,
    defaulted: rc.defaulted ?? null,
    outcomes: rc.outcomes ?? null,
    flowApplied: rc.flowApplied ?? null,
    relationSettlements: rc.relationSettlements ?? null,
  };
  const polUnknown = [];
  if (clauses.length === 0) polUnknown.push('policies_absent');
  if (proposals.length === 0) polUnknown.push('policyProposals_absent');
  if (whoBenefits.length === 0 && whoPays.length === 0 && unaccounted.length === 0) polUnknown.push('payments_who_benefits_who_pays_unaccounted_absent');
  unknown.push(...polUnknown);

  // --- 思潮 ---
  const traditions = Object.values(state.traditions && typeof state.traditions === 'object' ? state.traditions : {})
    .filter((t) => t && typeof t === 'object')
    .map((t) => ({ id: t.id ?? null, local_name: t.local_name ?? t.name ?? null, status: t.status ?? null, carriers: arr(t.carriers), institutions: arr(t.institutions), category: t.category ?? null }));
  const currents = Object.values(state.currents && typeof state.currents === 'object' ? state.currents : {})
    .filter((c) => c && typeof c === 'object')
    .map((c) => ({ id: c.id ?? null, local_name: c.local_name ?? c.emic_name ?? null, status: c.status ?? null, statusText: c.statusText ?? null, latent: c.latent === true, generatedYear: c.generatedYear ?? null, activatedYear: c.activatedYear ?? null, carriers: arr(c.carriers), institutions: arr(c.institutions), recent_evidence: arr(c.recent_evidence), responses: arr(c.responses).length }));
  const responses = Object.values(state.acknowledgements && typeof state.acknowledgements === 'object' ? state.acknowledgements : {})
    .filter((a) => a && typeof a === 'object')
    .map((a) => ({ id: a.id ?? null, actor: a.actor ?? null, basis: a.basis ?? null, acknowledged: a.acknowledged !== false, currentRef: a.currentRef ?? null, year: a.addedYear ?? null }));
  const ideaUnknown = [];
  if (traditions.length === 0) ideaUnknown.push('traditions_absent');
  if (currents.length === 0) ideaUnknown.push('currents_absent');
  if (responses.length === 0) ideaUnknown.push('responses_absent');
  unknown.push(...ideaUnknown);

  // --- 目标 ---
  const claims = [];
  for (const cluster of Object.values(state.goalClusters && typeof state.goalClusters === 'object' ? state.goalClusters : {})) {
    for (const c of arr(cluster?.claims)) {
      if (!c || typeof c !== 'object') continue;
      claims.push({
        goalId: c.goalId ?? c.id ?? null,
        statement: c.statement ?? null,
        promise: c.promise ?? null,
        test_state: c.test_state ?? 'untested',
        program_refs: arr(c.genealogy?.program_refs),
        supporters: arr(c.supporters),
        payers: arr(c.payers),
        opponents: arr(c.opponents),
        deviation_cost: c.deviation_cost ?? null,
        lastCheck: c.lastCheck ? { year: c.lastCheck.year ?? null, phase: c.lastCheck.phase ?? null, tested: c.lastCheck.tested ?? null, met: c.lastCheck.met ?? null, failed: c.lastCheck.failed ?? null, unresolved: c.lastCheck.unresolved ?? null, result: c.lastCheck.result ?? null } : null,
        interpretations: arr(c.interpretations).length,
        deviations: arr(c.deviations).length,
        revisions: arr(c.revisions).length,
      });
    }
  }
  const goals = {
    claims,
    fulfilled: claims.filter((g) => g.test_state === 'fulfilled').map((g) => g.goalId),
    partiallyFulfilled: claims.filter((g) => g.test_state === 'partially_fulfilled').map((g) => g.goalId),
    broken: claims.filter((g) => g.test_state === 'broken').map((g) => g.goalId),
    untested: claims.filter((g) => g.test_state === 'untested').map((g) => g.goalId),
    reinterpreted: claims.filter((g) => g.test_state === 'reinterpreted').map((g) => g.goalId),
    captured: claims.filter((g) => g.test_state === 'captured').map((g) => g.goalId),
    promisesBroken: claims.filter((g) => g.test_state === 'broken').map((g) => ({ goalId: g.goalId, promise: g.promise, statement: g.statement })),
    unresolvedCriteria: claims.filter((g) => g.lastCheck && g.lastCheck.unresolved > 0).map((g) => g.goalId),
  };
  const goalUnknown = [];
  if (claims.length === 0) goalUnknown.push('goals_absent');
  unknown.push(...goalUnknown);

  // --- H 后果 ---
  const items = Object.values(state.outcomes && typeof state.outcomes === 'object' ? state.outcomes : {})
    .filter((h) => h && typeof h === 'object')
    .map((h) => ({ id: h.id ?? null, who_orders: h.who_orders ?? null, who_executes: h.who_executes ?? null, who_bears: arr(h.who_bears), harms: arr(h.harms), magnitude: h.magnitude ?? null, distribution: h.distribution ?? null, text_concise: h.text_concise ?? null, text_explicit: h.text_explicit ?? null, text_tier: h.text_tier ?? null, mechanism_effects: arr(h.mechanism_effects), accounting: h.accounting ?? null, addedYear: h.addedYear ?? null }));
  const whoBears = {};
  for (const h of items) {
    for (const b of h.who_bears) {
      const k = typeof b === 'string' ? b : JSON.stringify(b);
      whoBears[k] = (whoBears[k] | 0) + 1;
    }
  }
  const conUnknown = [];
  if (items.length === 0) conUnknown.push('H_consequences_absent');
  unknown.push(...conUnknown);

  // --- 承认/排除/未入账（只列可得的；silences/recorded_by 未进 state → unknown）---
  const accountability = {
    whoBears,
    whoOrders: uniq(items.map((h) => h.who_orders).filter((x) => x !== null && x !== undefined)),
    whoExecutes: uniq(items.map((h) => h.who_executes).filter((x) => x !== null && x !== undefined)),
    whoBenefits: [...whoBenefits],
    whoPays: [...whoPays],
    unaccounted: [...unaccounted],
    silences: 'unknown',
    available: items.length > 0 || whoBenefits.length > 0 || whoPays.length > 0 || unaccounted.length > 0,
    unknown: ['silences_and_recorded_by_not_in_state'],
  };
  unknown.push('silences_not_in_state');

  const ending = state.ending && typeof state.ending === 'object' ? { ...state.ending, conditions: arr(state.ending.conditions) } : null;

  return {
    ok: true,
    seatId: state.seatId ?? null,
    seatName: state.seat && state.seat.name ? state.seat.name : state.seatId ?? null,
    worldMode: state.worldMode ?? null,
    year: state.currentYear ?? null,
    entryYear: state.entryYear ?? null,
    entryPeriod: state.entryPeriod ?? null,
    yearsSinceEntry: typeof state.currentYear === 'number' && typeof state.entryYear === 'number' ? state.currentYear - state.entryYear : null,
    status: state.status ?? null,
    terminal: state.status === 'terminal',
    terminalYear: state.world && typeof state.world.terminalYear === 'number' ? state.world.terminalYear : null,
    ending,
    dimensions: {
      production: { registers, productionFacts, relations, available: registers.length + productionFacts.length + relations.length > 0, unknown: prodUnknown },
      policies: { adopted, inForce, expired, revoked, proposals, execution, whoBenefits, whoPays, unaccounted, available: clauses.length + proposals.length > 0, unknown: polUnknown },
      ideas: { traditions, currents, responses, available: traditions.length + currents.length + responses.length > 0, unknown: ideaUnknown },
      goals: { ...goals, available: claims.length > 0, unknown: goalUnknown },
      consequences: { count: items.length, items, available: items.length > 0, unknown: conUnknown },
      accountability,
    },
    unknown,
    notes: [
      '多维史评事实（W3 v1）：无总分/排名/善良分/解放得分/单一进步尺度；维度只列 state 中真实存在的数据。',
      'unknown 列出 state 中缺失/未接入的维度（如 silences/recorded_by 属 dossier 内容，未进 state）；缺失不等于“没有问题”。',
      '谁得利/承担/未入账来自政策 payments 与 H 条目的内容字段；内容未写则 unknown/空，不补造。',
    ],
    failureTriggers: state.failureConditions && typeof state.failureConditions === 'object' && Object.keys(state.failureConditions).length > 0
      ? { available: true, count: Object.keys(state.failureConditions).length, note: 'W6 自动失败/崩解 v1：内容声明的 failureConditions（条件/阈值/持续年）满足时由年步 ending 阶段自动写 state.ending（kind:\'failure\' + failureKind=内容 kind）；无总分/排名/善良分；未满足/未解析不触发。显式 retireSeat/declareEnding 仍可用且不被自动覆盖。', kinds: ENDING_KINDS }
      : { available: false, note: 'W3 起可用 declareEnding(state,{kind,reason,...}) 按证据显式声明结局；W6 自动失败/崩解需内容声明 failureConditions（本 state 无定义 → 不自动判定）。', kinds: ENDING_KINDS },
  };
}

/**
 * 主动退席（v1）：席位结束，世界继续（时钟可继续推进；玩家动作对已结束席位不可用）。
 * @param {any} state
 * @param {{reason?:string, title?:string, summary?:string, by?:string}} [params]
 */
export function retireSeat(state, params = {}) {
  return declareEnding(state, { kind: 'retire', reason: params.reason ?? 'active_retirement', title: params.title ?? DEFAULT_TITLES.retire, summary: params.summary ?? null, by: params.by ?? 'player', retire: true });
}

/**
 * 声明结局（显式、按证据；不自动判定失败/崩解）。kind ∈ ENDING_KINDS；非 retire 必须给 reason。
 * @param {any} state
 * @param {{kind?:string, reason?:string, title?:string, summary?:string, conditions?:any[], evidence_refs?:any[], evidence?:any[], by?:string}} [params]
 */
export function declareEnding(state, params = {}) {
  if (!state || typeof state !== 'object') return { ok: false, status: 'invalid', code: 'E_STATE_INVALID', message: 'state 无效' };
  ensureRules(state);
  if (state.ending && state.ending.declared === true) {
    return { ok: false, status: 'already_ended', ending: { ...state.ending }, reasons: ['already_ended'] };
  }
  const kind = params.kind ?? 'retire';
  if (!ENDING_KINDS.includes(kind)) {
    return { ok: false, status: 'invalid', code: 'E_ENDING_KIND', message: `kind 必须是 ${ENDING_KINDS.join(' / ')} 之一`, allowed: ENDING_KINDS };
  }
  const isRetire = kind === 'retire';
  const reason = typeof params.reason === 'string' && params.reason.trim().length > 0 ? params.reason : isRetire ? 'active_retirement' : null;
  if (!reason) {
    return { ok: false, status: 'invalid', code: 'E_ENDING_REASON', message: '非主动退席的结局必须给出 reason（按证据声明；W3 不自动判定失败/崩解）' };
  }
  const ending = {
    declared: true,
    kind,
    year: typeof state.currentYear === 'number' ? state.currentYear : null,
    reason,
    title: typeof params.title === 'string' && params.title ? params.title : DEFAULT_TITLES[kind] ?? kind,
    summary: typeof params.summary === 'string' ? params.summary : null,
    conditions: arr(params.conditions),
    evidence_refs: arr(params.evidence_refs ?? params.evidence),
    declaredBy: typeof params.by === 'string' ? params.by : isRetire ? 'player' : 'engine-end',
  };
  state.ending = ending;
  if (!state.ended) state.ended = { reason: kind, year: ending.year };
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: isRetire ? 'seat_retired' : 'ending_declared', endingKind: kind, reason: ending.reason, title: ending.title });
  return { ok: true, status: isRetire ? 'retired' : 'declared', ending, history: evaluateHistory(state) };
}
