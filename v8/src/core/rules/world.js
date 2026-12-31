/**
 * W4 AI 世界 v1（同规则、无脚本、无隐藏加成、结构层不掷骰）。
 *
 * 概念：
 *  - `world`：独立于玩家 state 的世界对象（不修改玩家 state 结构；W0–W3 state 原样）：
 *      {format:'zhiguo-world', worldVersion:1, worldId, seed, worldMode, heuristic:'w4-ai-1',
 *       player:<game state|null>, polities:[AiPolity], log:[...], counters:{aiSteps, policiesAdopted, passes, responses, log}, lastStep}
 *    `AiPolity` = {id, role:'ai', seatId, seatName, entryYear, status:'active'|'no_content', state:<game state|null>, reason,
 *                  aiLog:[{year, advancedTo, decisions[], responses[], passed, candidates[], ...}], lastDecision, lastStepYear}
 *  - 每个 AI 政体都是一个**普通游戏 state**（createGame + initializeFromContent 的同一套初始化；规则同 W1–W3：
 *    flow/phi/execution/settlement/goal_check 全由同一份内容字段驱动），并各自独立存读档（serializeWorld 包整包）。
 *  - AI 决策启发式（显式、可复核；无随机、无固定脚本、无隐藏加成；仅用内容与 state 真实字段）：
 *      `aiDecide(state)`：
 *      1) 取 `listAvailablePolicyProposals(state)`（已按内容条件/场域/否决/适用域过滤的可行模板）；
 *      2) 对每个候选按以下**可审计权重**打分（AI_HEURISTIC_DEFAULTS.weights，可在 options.weights 覆盖）：
 *           goal_alignment  = 3 × (纲领 program_refs 与本候选模板 program_refs 相交、且当前需要关注的目标条目数)
 *                              “需要关注”= criteria 有 failed/unresolved 或 test_state ∈ {untested, partially_fulfilled, broken}
 *           executors_present = +1 若模板有执行者（executors 非空；含 execution.executor）
 *           programme_tied  = +1 若模板自带 program_refs（内容声明的纲领链接）
 *           burden_bearers  = -0.5 若模板有明确承担者/付款者（burdenBearers 非空：burden_bearers ∪ who_pays ∪ unaccounted）
 *           distortion_flags= -0.5 × min(1, 风险标志数)（distortion_directions 或 execution.distortion 存在）
 *           （未解析的场域/否决不参与打分——那是无法证明的 advisory，不是已证风险；不具有执行块/执行者不额外扣分，只在 reasons 里标注 execution_block:no）
 *      3) 排序：score 降序；同分按 `listAvailablePolicyProposals` 返回顺序（内容模板表插入序）——确定性 tie-break；
 *      4) 仅当最高分 ≥ `minScore`（默认 0）→ `takePolicyProposal` 采纳（默认每步最多 1 个 = maxProposalsPerStep）；采纳后重新评估候选；
 *         没有任何候选 ≥ minScore 或没有可行模板 → 保守“按兵不动”（pass），并在决策记录写明原因（no_available_policy / no_candidate_reached_min_score）。
 *      5) 回应：对**当年新生/新激活**的 active 当下思潮（generatedYear/activatedYear === 当前年）且未回应过者：
 *           以内容 `carriers[0]`（或 organizations[0]）为 actor、以 `claims` 中首个非空文本（否则 local_name）为 basis，
 *           调 `recordCurrentResponse` 记“承认”入 acknowledgements/current.responses（不是支持度）；无载体 → 记 skipped no_carrier。
 *      6) 决策结果写入：AI state 的 `log{kind:'ai_decision'}`；world 的 `entry.aiLog/lastDecision`、`world.log{kind:'ai_step'}`、`world.counters`。
 *         每一步的候选分数/组成/理由/阈值都在 `decision.candidates[]` 里可复核。
 *      7) 不掷骰：AI 决策不调用 rollEvent；同 seed 同内容同步数 → 序列化完全一致；换 seed 只改各 state 的 rng 种子，不改结构决策。
 *  - 无内容（未传 content / loader 无此席 / ok:false / 空内容未初始化 / seat 不在 canonical）→ 该 AI 项 status:'no_content' + reason，state:null；
 *    runAiWorldStep 跳过并记录 skipped；**不编造档案/数值**；可稍后用 setWorldPolities 补齐。
 *  - 玩家 state：与 AI 状态独立；`runAiWorldStep` 只推进 AI 政体（playerTouched:false）；玩家时钟由调用方用 advanceYear/advancePeriod 自行推进。
 *  - 不写：AI 间外交/战争/网络迁移、AI 目标解释/改派、事件/短事件窗、失败自动判定、120 席全 AI（W5+）。
 */

import { CoreError } from '../errors.js';
import { createGame, validateState } from '../state.js';
import { advanceYear, advancePeriod } from '../tick.js';
import { getRegisteredCanonical, normalizeCanonical } from '../canonical.js';
import { isExtensionSeatId, getRegisteredExtension, normalizeExtension, extensionFromBundle, ensureExtension, loadExtensionContentForSeat } from '../extension.js';
import { getContentLoader } from './content.js';
import { ensureRules } from './config.js';
import { listAvailablePolicyProposals, takePolicyProposal } from './decisions.js';
import { evaluateClaimCriteria } from './goals.js';
import { recordCurrentResponse } from './phi.js';

export const WORLD_FORMAT = 'zhiguo-world';
export const WORLD_VERSION = 1;
export const WORLD_SAVE_FORMAT = 'zhiguo-world-save';
export const WORLD_SAVE_VERSION = 1;
export const AI_HEURISTIC_VERSION = 'w4-ai-1';

/** AI 启发式默认参数（可被 aiDecide/runAiWorldStep 的 options 覆盖）。 */
export const AI_HEURISTIC_DEFAULTS = Object.freeze({
  minScore: 0,
  maxProposalsPerStep: 1,
  respondToCurrents: true,
  weights: Object.freeze({
    goalAlignment: 3,
    executorsPresent: 1,
    programmeTied: 1,
    burdenBearers: 0.5,
    distortionFlags: 0.5,
  }),
});

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

function canonicalFor(options = {}, info = {}) {
  if (options.canonical !== undefined && options.canonical !== null) {
    const c = options.canonical;
    return c.seatById && c.baseBands && c.entryPeriods ? c : normalizeCanonical(c);
  }
  if (info.canonical) return info.canonical;
  return getRegisteredCanonical();
}

function isStateLike(x) {
  return !!(x && typeof x === 'object' && x.meta && x.meta.format === 'zhiguo-game-state' && x.policies && x.time && x.counters);
}

function heapMergeWeights(overrides) {
  const base = { ...AI_HEURISTIC_DEFAULTS.weights };
  if (overrides && typeof overrides === 'object') {
    for (const k of Object.keys(base)) if (typeof overrides[k] === 'number' && Number.isFinite(overrides[k])) base[k] = overrides[k];
  }
  return base;
}

/**
 * AI 启发式打分（只读；不改变 state）。供测试/审计/UI 展示“为什么选这个模板”。
 * @param {any} state
 * @param {any} [options] {weights?}
 */
export function aiScoreAvailableProposals(state, options = {}) {
  const weights = heapMergeWeights(options.weights);
  const claims = [];
  for (const cluster of Object.values(state.goalClusters && typeof state.goalClusters === 'object' ? state.goalClusters : {})) {
    for (const claim of arr(cluster && cluster.claims)) {
      if (!claim || typeof claim !== 'object') continue;
      const e = evaluateClaimCriteria(state, claim);
      const ts = claim.test_state ?? 'untested';
      const needsAttention = e.failed > 0 || e.unresolved > 0 || ts === 'untested' || ts === 'partially_fulfilled' || ts === 'broken';
      claims.push({ goalId: claim.goalId ?? claim.id ?? null, test_state: ts, programRefs: arr(claim.genealogy && claim.genealogy.program_refs), needsAttention, metadata: { failed: e.failed, unresolved: e.unresolved, tested: e.tested, total: e.total } });
    }
  }
  const available = listAvailablePolicyProposals(state);
  const scored = available.map((cand) => {
    const tpl = state.policyTemplates && state.policyTemplates[cand.templateRef] ? state.policyTemplates[cand.templateRef] : {};
    const tplPrograms = arr(tpl.program_refs ?? cand.program_refs);
    const alignedClaims = tplPrograms.length > 0 ? claims.filter((c) => c.needsAttention && c.programRefs.some((p) => tplPrograms.includes(p))) : [];
    const distortionFlags = (arr(tpl.distortion_directions).length > 0 ? 1 : 0) + (tpl.execution && tpl.execution.distortion ? 1 : 0);
    const components = {
      goal_alignment: weights.goalAlignment * alignedClaims.length,
      executors_present: cand.executors.length > 0 ? weights.executorsPresent : 0,
      programme_tied: tplPrograms.length > 0 ? weights.programmeTied : 0,
      burden_bearers: cand.burdenBearers.length > 0 ? -weights.burdenBearers : 0,
      distortion_flags: distortionFlags > 0 ? -weights.distortionFlags * Math.min(1, distortionFlags) : 0,
    };
    let score = 0;
    for (const v of Object.values(components)) score += v;
    score = Math.round(score * 100) / 100;
    const reasons = [
      `goal_alignment:${alignedClaims.length}${alignedClaims.length ? '(' + alignedClaims.map((c) => c.goalId).join(',') + ')' : ''}`,
      `executors:${cand.executors.length}`,
      `programme_tied:${tplPrograms.length > 0 ? 'yes' : 'no'}`,
      `burden_bearers:${cand.burdenBearers.length}`,
      `distortion_flags:${distortionFlags}`,
      `execution_block:${cand.hasExecution || (tpl.execution ?? tpl.parameters?.execution) ? 'yes' : 'no'}`,
    ];
    return { templateRef: cand.templateRef, templateId: cand.templateId, name: cand.name, score, components, reasons, alignedClaims: alignedClaims.map((c) => c.goalId) };
  });
  // score 降序；同分保持原数组顺序（Array.prototype.sort 稳定）→ 内容模板表插入序作为 tie-break
  scored.sort((a, b) => b.score - a.score);
  return { heuristic: AI_HEURISTIC_VERSION, year: state.currentYear ?? null, weights, minScore: null, claims, scored, availableCount: available.length };
}

/**
 * AI 一步决策（不推进时间）：选政策 + 回应新生思潮。返回可复核决策记录；变更写入 state（clause/proposals/acknowledgements/log）。
 * @param {any} state
 * @param {{minScore?:number, maxProposalsPerStep?:number, respondToCurrents?:boolean, weights?:any}} [options]
 */
export function aiDecide(state, options = {}) {
  ensureRules(state);
  const minScore = typeof options.minScore === 'number' && Number.isFinite(options.minScore) ? options.minScore : AI_HEURISTIC_DEFAULTS.minScore;
  const maxProps = typeof options.maxProposalsPerStep === 'number' && Number.isFinite(options.maxProposalsPerStep) ? Math.max(0, Math.floor(options.maxProposalsPerStep)) : AI_HEURISTIC_DEFAULTS.maxProposalsPerStep;
  const respondToCurrents = options.respondToCurrents !== false;
  // W6 AI v2：AI 已结束（显式/自动 ending）→ 不再出招，记录真实原因 seat_ended（时间仍可推进）
  if (state.ending && state.ending.declared === true) {
    const endedRecord = {
      heuristic: AI_HEURISTIC_VERSION,
      year: state.currentYear ?? null,
      seatId: state.seatId ?? null,
      pass: true,
      passReason: 'seat_ended',
      ended: true,
      minScore,
      maxProposalsPerStep: maxProps,
      weights: { ...AI_HEURISTIC_DEFAULTS.weights, ...(options.weights && typeof options.weights === 'object' ? options.weights : {}) },
      availableCount: 0,
      candidates: [],
      decisions: [],
      responses: [],
      goalClaims: [],
      ...(state.ending.auto === true ? { autoEnding: { failureConditionId: state.ending.failureConditionId ?? null, failureKind: state.ending.failureKind ?? null, title: state.ending.title ?? null, triggeredYear: state.ending.triggeredYear ?? state.ending.year ?? null } } : {}),
    };
    state.log.push({
      seq: ++state.counters.seq.log,
      year: state.currentYear,
      kind: 'ai_decision',
      heuristic: AI_HEURISTIC_VERSION,
      passed: true,
      passReason: 'seat_ended',
      ended: true,
      minScore,
      decisions: [],
      responses: [],
      candidates: [],
      ...(state.ending.auto === true ? { autoFailure: true, failureConditionId: state.ending.failureConditionId ?? null } : {}),
    });
    return endedRecord;
  }
  const initial = aiScoreAvailableProposals(state, { weights: options.weights });
  /** @type {any[]} */
  const decisions = [];
  let candidates = initial.scored;
  const availableCount = initial.availableCount;
  let adopted = 0;
  while (adopted < maxProps && candidates.length > 0) {
    const best = candidates[0];
    if (best.score < minScore) break;
    const res = takePolicyProposal(state, { templateRef: best.templateRef });
    const adoptedOk = res.ok === true && res.status === 'adopted';
    decisions.push({
      kind: adoptedOk ? 'adopt_policy' : 'adopt_attempt_failed',
      templateRef: best.templateRef,
      templateName: best.name,
      score: best.score,
      components: best.components,
      reasons: best.reasons,
      result: res.status ?? null,
      clauseId: res.clauseId ?? null,
      proposalId: res.proposalId ?? null,
      ...(res.reasons && res.reasons.length ? { resultReasons: res.reasons } : {}),
    });
    if (!adoptedOk) break;
    adopted += 1;
    // 采纳后重新评估剩余可行模板（避免同一模板重复；新可行项可能因条件变化出现）
    candidates = aiScoreAvailableProposals(state, { weights: options.weights }).scored;
  }
  /** @type {any[]} */
  const responses = [];
  if (respondToCurrents) {
    for (const cur of Object.values(state.currents && typeof state.currents === 'object' ? state.currents : {})) {
      if (!cur || typeof cur !== 'object' || cur.latent === true) continue;
      const fresh = cur.generatedYear === state.currentYear || cur.activatedYear === state.currentYear;
      if (!fresh) continue;
      const already = arr(cur.responses).some((r) => r && r.year === state.currentYear && r.kind !== 'skipped');
      if (already) continue;
      const actorRaw = arr(cur.carriers)[0] ?? arr(cur.organizations)[0] ?? null;
      if (typeof actorRaw !== 'string' || actorRaw.length === 0) {
        responses.push({ currentId: cur.id ?? null, status: 'skipped', ok: false, reason: 'no_carrier' });
        continue;
      }
      let basis = null;
      if (cur.claims && typeof cur.claims === 'object') {
        for (const v of Object.values(cur.claims)) {
          if (typeof v === 'string' && v.trim().length > 0) {
            basis = v;
            break;
          }
        }
      }
      if (!basis) basis = cur.local_name ?? cur.id ?? null;
      const r = recordCurrentResponse(state, cur.id, { actor: actorRaw, basis, acknowledged: true, evidence_refs: arr(cur.recent_evidence).slice(0, 2) });
      responses.push({ currentId: cur.id ?? null, status: r.ok ? 'recorded' : 'skipped', ok: r.ok === true, actor: actorRaw, basis, acknowledgementId: r.id ?? null, ...(r.ok ? {} : { reason: r.message ?? r.status ?? 'not_recorded' }) });
    }
  }
  const pass = decisions.length === 0;
  const passReason = pass
    ? availableCount === 0
      ? 'no_available_policy'
      : initial.scored.every((s) => s.score < minScore)
        ? `no_candidate_reached_min_score:${minScore}`
        : 'no_adoption'
    : null;
  const record = {
    heuristic: AI_HEURISTIC_VERSION,
    year: state.currentYear ?? null,
    seatId: state.seatId ?? null,
    pass,
    ...(passReason ? { passReason } : {}),
    minScore,
    maxProposalsPerStep: maxProps,
    weights: initial.weights,
    availableCount,
    candidates: initial.scored, // 初始候选及分数（采纳前）
    decisions,
    responses,
    goalClaims: initial.claims.map((c) => ({ goalId: c.goalId, test_state: c.test_state, needsAttention: c.needsAttention, programRefs: c.programRefs })),
  };
  // 写入 AI state 的 log（可追溯）
  state.log.push({
    seq: ++state.counters.seq.log,
    year: state.currentYear,
    kind: 'ai_decision',
    heuristic: AI_HEURISTIC_VERSION,
    passed: pass,
    ...(passReason ? { passReason } : {}),
    minScore,
    decisions: decisions.map((d) => ({ kind: d.kind, templateRef: d.templateRef, score: d.score, components: d.components, result: d.result, clauseId: d.clauseId })),
    responses: responses.map((r) => ({ currentId: r.currentId, status: r.status, actor: r.actor ?? null, basis: r.basis ?? null, acknowledgementId: r.acknowledgementId ?? null, reason: r.reason ?? undefined })),
    candidates: initial.scored.map((c) => ({ templateRef: c.templateRef, score: c.score, reasons: c.reasons })),
  });
  return record;
}

/**
 * 解析一个 AI/玩家 spec 的 content（异步；'auto'/函数/Promise → 注册的 contentLoader 或函数）。
 * 返回 {content, reason}；content 为 null 时 reason 说明。
 * @param {any} spec @param {any} canon
 */
async function resolveSpecContent(spec, canon) {
  const c = spec ? spec.content : undefined;
  const is20c = !!(spec && isExtensionSeatId(spec.seatId));
  // 20c 扩展席：扩展 loader / 扩展元数据（不是 canonical seatById）
  const extSeat = (() => {
    if (!is20c) return null;
    try {
      let ext = spec.extension !== undefined ? spec.extension : getRegisteredExtension('20c');
      if (ext && !(ext.seatById && ext.entryPeriods)) ext = normalizeExtension(ext);
      if (ext && ext.seatById && ext.seatById[spec.seatId]) return ext.seatById[spec.seatId];
    } catch {
      /* ignore */
    }
    return null;
  })();
  if (c && typeof c === 'object' && !Array.isArray(c) || Array.isArray(c)) {
    return { content: c, reason: null };
  }
  if (c && typeof c === 'object' && typeof c.then === 'function') {
    try {
      const r = await c;
      if (!r) return { content: null, reason: 'content_not_loaded' };
      if (r.ok === false) return { content: null, reason: `loader_${r.status ?? r.reason ?? 'unavailable'}` };
      return { content: r.bundle && typeof r.bundle === 'object' ? r.bundle : r, reason: null };
    } catch (e) {
      return { content: null, reason: 'loader_error' };
    }
  }
  if (typeof c === 'function') {
    try {
      const seat = extSeat ?? (canon && canon.seatById ? canon.seatById[spec.seatId] ?? null : null);
      const r = await c({ seatId: spec.seatId, entryYear: spec.entryYear ?? (seat && typeof seat.entryYear === 'number' ? seat.entryYear : undefined), seat, ...(is20c ? { extension: '20c', centuryExtension: true } : {}) });
      if (!r) return { content: null, reason: 'loader_unavailable' };
      if (r.ok === false) return { content: null, reason: `loader_${r.status ?? 'unavailable'}` };
      return { content: r.bundle && typeof r.bundle === 'object' ? r.bundle : r, reason: null };
    } catch (e) {
      return { content: null, reason: 'loader_error' };
    }
  }
  if (c === 'auto' || c === true || c === undefined || c === null) {
    if (c === undefined || c === null) return { content: null, reason: 'no_content_provided' };
    if (is20c) {
      // 20c：ensureExtension('20c') + 扩展 loader（loadExtensionContentForSeat）；为空可回退通用 contentLoader（若调用方注册了能处理 20c 的通用 loader）
      let ext = spec.extension !== undefined ? spec.extension : getRegisteredExtension('20c');
      if (!ext) {
        try {
          ext = await ensureExtension('20c');
        } catch (e) {
          return { content: null, reason: e instanceof CoreError && e.code === 'E_EXTENSION_UNAVAILABLE' ? 'extension_unavailable' : 'extension_not_loaded' };
        }
      }
      try {
        if (ext && !(ext.seatById && ext.entryPeriods)) ext = normalizeExtension(ext);
      } catch {
        return { content: null, reason: 'extension_invalid' };
      }
      const year = spec.entryYear ?? (ext && ext.seatById && ext.seatById[spec.seatId] ? ext.seatById[spec.seatId].entryYear : undefined);
      try {
        const loaded = await loadExtensionContentForSeat(spec.seatId, year, ext);
        if (loaded && loaded.bundle !== null && loaded.bundle !== undefined) {
          if (loaded.bundle.ok === false) return { content: null, reason: `loader_${loaded.bundle.status ?? loaded.bundle.reason ?? 'unavailable'}` };
          return { content: loaded.bundle, reason: null };
        }
      } catch {
        /* 回退通用 loader */
      }
      const generic = getContentLoader();
      if (typeof generic !== 'function') return { content: null, reason: 'loader_unavailable' };
      try {
        const r = await generic({ seatId: spec.seatId, entryYear: year, seat: ext && ext.seatById ? ext.seatById[spec.seatId] ?? null : null });
        if (!r) return { content: null, reason: 'loader_unavailable' };
        if (r.ok === false) return { content: null, reason: `loader_${r.status ?? 'unavailable'}` };
        return { content: r.bundle && typeof r.bundle === 'object' ? r.bundle : r, reason: null };
      } catch {
        return { content: null, reason: 'loader_error' };
      }
    }
    const loader = getContentLoader();
    if (typeof loader !== 'function') return { content: null, reason: 'content_loader_absent' };
    try {
      const seat = canon && canon.seatById ? canon.seatById[spec.seatId] ?? null : null;
      const r = await loader({ seatId: spec.seatId, entryYear: spec.entryYear ?? (seat ? seat.entryYear : undefined), seat });
      if (!r) return { content: null, reason: 'loader_unavailable' };
      if (r.ok === false) return { content: null, reason: `loader_${r.status ?? 'unavailable'}` };
      return { content: r.bundle && typeof r.bundle === 'object' ? r.bundle : r, reason: null };
    } catch (e) {
      return { content: null, reason: 'loader_error' };
    }
  }
  return { content: null, reason: 'content_invalid' };
}

/**
 * 建一个 AI 政体项（同步；content 须为已加载对象）。
 * @param {any} spec @param {{seed:any, worldMode:string, canonical:any, index:number}} ctx
 */
function makeAiEntry(spec, ctx) {
  const seatId = typeof spec.seatId === 'string' ? spec.seatId : typeof spec.id === 'string' && !spec.id.startsWith('ai:') ? spec.id : null;
  const canon = ctx.canonical;
  const is20c = !!(seatId && isExtensionSeatId(seatId));
  // 20c：席位元数据来自 spec.extension / 已注册扩展 / content.seat 窥视
  let ext = null;
  if (is20c) {
    try {
      let raw = spec.extension !== undefined ? spec.extension : getRegisteredExtension('20c');
      if (raw) ext = raw.seatById && raw.entryPeriods ? raw : normalizeExtension(raw);
      if ((!ext || !ext.seatById[seatId]) && spec.content && typeof spec.content === 'object' && !Array.isArray(spec.content)) {
        const peek = extensionFromBundle(spec.content, seatId, '20c');
        if (peek) {
          const bExt = normalizeExtension(peek);
          if (!ext) ext = bExt;
          else if (bExt.seatById[seatId]) {
            ext = { ...ext, seats: [...ext.seats, bExt.seatById[seatId]], seatById: { ...ext.seatById, [seatId]: bExt.seatById[seatId] } };
          }
        }
      }
    } catch {
      ext = null;
    }
  }
  const seat = is20c ? (ext && ext.seatById ? ext.seatById[seatId] ?? null : null) : seatId && canon && canon.seatById ? canon.seatById[seatId] ?? null : null;
  const entry = {
    id: spec.id ?? (seatId ? `ai:${seatId}` : `ai:${ctx.index}`),
    role: 'ai',
    seatId: seatId ?? null,
    seatName: seat ? seat.name : spec.name ?? seatId ?? null,
    entryYear: typeof spec.entryYear === 'number' ? spec.entryYear : seat ? seat.entryYear ?? null : null,
    status: 'no_content',
    state: null,
    reason: null,
    aiLog: [],
    lastDecision: null,
    lastStepYear: null,
    ...(is20c ? { extension: '20c', centuryExtension: true } : {}),
  };
  if (!seat) {
    entry.reason = is20c ? 'seat_not_in_extension' : 'seat_not_in_canonical';
    return entry;
  }
  const content = spec.content;
  const notLoaded = content === undefined || content === null || content === 'auto' || content === true || typeof content === 'function' || (content && typeof content === 'object' && typeof content.then === 'function');
  if (notLoaded) {
    entry.reason = spec.noContentReason ?? (content === undefined || content === null ? 'no_content_provided' : 'content_not_loaded');
    return entry;
  }
  let state;
  try {
    state = createGame({
      seatId,
      entryYear: entry.entryYear,
      worldMode: ctx.worldMode,
      seed: spec.seed ?? ctx.seed,
      canonical: ctx.canonical ?? undefined,
      content,
      ...(is20c ? { centuryExtension: true, extension: ext ?? undefined } : {}),
    });
  } catch (e) {
    if (e instanceof CoreError) {
      entry.reason = `state_init_failed:${e.code}`;
      entry.error = e.message;
      return entry;
    }
    throw e;
  }
  if (!state.meta || !state.meta.content || state.rules?.enabled !== true) {
    entry.reason = 'content_not_initialized';
    return entry;
  }
  entry.status = 'active';
  entry.state = state;
  entry.entryYear = state.entryYear;
  entry.seatName = state.seat && state.seat.name ? state.seat.name : entry.seatName;
  if (is20c) {
    entry.extension = '20c';
    entry.centuryExtension = true;
    entry.entryPeriod = state.entryPeriod ?? null;
    entry.terminalYear = state.world && typeof state.world.terminalYear === 'number' ? state.world.terminalYear : null;
  }
  return entry;
}

function makePlayerState(player, ctx) {
  if (player === undefined || player === null) return { state: null, reason: null };
  if (isStateLike(player)) {
    validateState(player);
    return { state: player, reason: null };
  }
  if (typeof player !== 'object') throw new CoreError('E_WORLD_INVALID', 'initializeWorld 的 player 须为 game state 或 {seatId, content,...}');
  const content = player.content;
  if (content === 'auto' || content === true || typeof content === 'function' || (content && typeof content === 'object' && typeof content.then === 'function')) {
    throw new CoreError('E_CONTENT_ASYNC', 'initializeWorld 同步入口的 player.content 仅接受已加载对象/数组；异步请用 initializeWorldAsync');
  }
  const seed = player.seed ?? ctx.seed;
  const wm = player.worldMode ?? ctx.worldMode;
  const is20cPlayer = isExtensionSeatId(player.seatId);
  let extPlayer = null;
  if (is20cPlayer) {
    try {
      let raw = player.extension !== undefined ? player.extension : getRegisteredExtension('20c');
      if (raw) extPlayer = raw.seatById && raw.entryPeriods ? raw : normalizeExtension(raw);
      if ((!extPlayer || !extPlayer.seatById[player.seatId]) && content && typeof content === 'object' && !Array.isArray(content)) {
        const peek = extensionFromBundle(content, player.seatId, '20c');
        if (peek) extPlayer = normalizeExtension(peek);
      }
    } catch {
      extPlayer = null;
    }
  }
  const state = createGame({
    seatId: player.seatId,
    entryYear: player.entryYear,
    worldMode: wm,
    seed,
    canonical: ctx.canonical ?? undefined,
    content: content ?? undefined,
    ...(player.centuryExtension !== undefined ? { centuryExtension: player.centuryExtension } : {}),
    ...(is20cPlayer && extPlayer ? { extension: extPlayer } : {}),
  });
  if (player.requireContent === true && (!state.meta || !state.meta.content)) {
    throw new CoreError('E_CONTENT_INVALID', 'player.requireContent=true 但内容未初始化');
  }
  return { state, reason: null };
}

/**
 * 初始化世界（同步；AI/玩家 content 须为已加载对象）。不改变传入的 player state 对象以外的任何外部状态。
 * @param {{player?:any, ai?:any[], seed?:number|string, worldMode?:string, canonical?:any}} [options]
 */
export function initializeWorld(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) throw new CoreError('E_WORLD_INVALID', 'initializeWorld 需要对象参数：{player?, ai:[{seatId, content?, entryYear?}], seed?, worldMode?, canonical?}');
  const canon = canonicalFor(options);
  const playerInfo = makePlayerState(options.player, { seed: options.seed, worldMode: options.worldMode, canonical: canon });
  const player = playerInfo.state;
  const seed = options.seed ?? (player ? player.seed : 20261231);
  const worldMode = options.worldMode ?? (player ? player.worldMode : 'historical_mixed');
  const ctx = { seed, worldMode, canonical: canon, index: 0 };
  const aiSpecs = Array.isArray(options.ai) ? options.ai : [];
  const polities = [];
  aiSpecs.forEach((spec, i) => {
    if (!spec || typeof spec !== 'object') return;
    const entry = makeAiEntry(spec, { ...ctx, index: i });
    polities.push(entry);
  });
  const world = {
    format: WORLD_FORMAT,
    worldVersion: WORLD_VERSION,
    worldId: options.worldId ?? `world.${String(seed)}`,
    seed,
    worldMode,
    heuristic: AI_HEURISTIC_VERSION,
    player,
    polities,
    log: [],
    counters: { aiSteps: 0, policiesAdopted: 0, passes: 0, responses: 0, log: 0, skipped: 0, autoEndings: 0 },
    lastStep: null,
  };
  world.log.push({ seq: ++world.counters.log, year: player ? player.currentYear : polities.find((p) => p.state) ? polities.find((p) => p.state).state.currentYear : null, kind: 'world_initialized', playerSeatId: player ? player.seatId ?? null : null, ai: polities.map((p) => ({ seatId: p.seatId, status: p.status, ...(p.reason ? { reason: p.reason } : {}) })) });
  // 非枚举：记住初始化时的 canonical 引用（不序列化；读档后由调用方在 setWorldPolities 传 {canonical} 或 ensureCanonical）。
  if (canon) {
    try {
      Object.defineProperty(world, '_canonical', { value: canon, enumerable: false, writable: true, configurable: true });
    } catch {
      /* ignore */
    }
  }
  return world;
}

/**
 * 异步初始化世界：对没有显式 content 的玩家/AI spec，用已注册 contentLoader 或函数/Promise 解析内容；缺内容 → no_content（不造假）。
 * @param {{player?:any, ai?:any[], seed?:number|string, worldMode?:string, canonical?:any}} [options]
 */
export async function initializeWorldAsync(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) throw new CoreError('E_WORLD_INVALID', 'initializeWorldAsync 需要对象参数');
  const canon = canonicalFor(options);
  const aiSpecs = Array.isArray(options.ai) ? options.ai : [];
  const resolvedAi = [];
  for (const spec of aiSpecs) {
    if (!spec || typeof spec !== 'object') continue;
    const r = await resolveSpecContent(spec, canon);
    resolvedAi.push({ ...spec, content: r.content ?? undefined, noContentReason: r.content ? undefined : r.reason });
  }
  let player = options.player;
  const playerReason = null;
  if (player && typeof player === 'object' && !isStateLike(player)) {
    const c = player.content;
    if (c === 'auto' || c === true || typeof c === 'function' || (c && typeof c === 'object' && typeof c.then === 'function')) {
      const r = await resolveSpecContent(player, canon);
      if (r.content) player = { ...player, content: r.content };
      else {
        // 玩家内容不可用：仍建玩家 state（无 content → W0 行为），并记录
        player = { ...player, content: undefined, _noContentReason: r.reason ?? playerReason };
      }
    }
  }
  const world = initializeWorld({ ...options, player, ai: resolvedAi });
  if (player && typeof player === 'object' && player._noContentReason && world.player) {
    world.player.log.push({ seq: ++world.player.counters.seq.log, year: world.player.currentYear, kind: 'content_unavailable', reason: player._noContentReason });
  }
  return world;
}

/**
 * 追加/替换 AI 政体（同步；content 须已加载对象；缺内容 → no_content 项）。不存在的 seat 也记 no_content（seat_not_in_canonical）。
 * @param {any} world @param {any[]} specs @param {{replace?:boolean}} [options]
 */
export function setWorldPolities(world, specs, options = {}) {
  assertWorld(world);
  const canon = options.canonical ? canonicalFor({ canonical: options.canonical }) : world._canonical ?? getRegisteredCanonical();
  const ctx = { seed: world.seed, worldMode: world.worldMode, canonical: canon, index: 0 };
  const list = (Array.isArray(specs) ? specs : []).filter((s) => s && typeof s === 'object').map((spec, i) => makeAiEntry(spec, { ...ctx, index: i }));
  if (options.replace === true) world.polities = list;
  else {
    for (const entry of list) {
      const idx = world.polities.findIndex((p) => p.id === entry.id || (entry.seatId && p.seatId === entry.seatId));
      if (idx >= 0) world.polities[idx] = entry;
      else world.polities.push(entry);
    }
  }
  world.log.push({ seq: ++world.counters.log, year: world.player ? world.player.currentYear : null, kind: 'world_polities_set', replace: options.replace === true, entries: world.polities.map((p) => ({ seatId: p.seatId, status: p.status })) });
  return world;
}

/** addAiPolity = setWorldPolities 单条追加。 @param {any} world @param {any} spec @param {{canonical?:any}} [options] */
export function addAiPolity(world, spec, options = {}) {
  return setWorldPolities(world, [spec], { replace: false, ...options });
}

/**
 * 运行一步 AI 世界（只推进 AI 政体；玩家 state 不受影响）。
 * 每个 active AI 政体：aiDecide（选政策/回应新生思潮）→ advanceYear(years) 或 advancePeriod(periods)。
 * @param {any} world
 * @param {{years?:number, periods?:number, seatIds?:string[], minScore?:number, maxProposalsPerStep?:number, respondToCurrents?:boolean, weights?:any}} [options]
 * @returns {{ok:boolean, step:{atYear:any, processed:any[], skipped:any[], playerTouched:false}}}
 */
export function runAiWorldStep(world, options = {}) {
  assertWorld(world);
  const years = options.years === undefined ? 1 : options.years;
  const periods = options.periods === undefined ? 0 : options.periods;
  if (!Number.isInteger(years) || years < 0) throw new CoreError('E_WORLD_OPTIONS', 'runAiWorldStep 的 years 必须是非负整数');
  if (!Number.isInteger(periods) || periods < 0) throw new CoreError('E_WORLD_OPTIONS', 'runAiWorldStep 的 periods 必须是非负整数');
  if (years === 0 && periods === 0) throw new CoreError('E_WORLD_OPTIONS', 'runAiWorldStep 需要 years>0 或 periods>0（避免空转）');
  const only = Array.isArray(options.seatIds) ? new Set(options.seatIds) : null;
  /** @type {any[]} */
  const processed = [];
  /** @type {any[]} */
  const skipped = [];
  for (const entry of world.polities) {
    if (!entry || entry.role !== 'ai') continue;
    if (only && !only.has(entry.seatId)) continue;
    if (entry.status !== 'active' || !entry.state) {
      skipped.push({ seatId: entry.seatId, seatName: entry.seatName, status: entry.status, reason: entry.reason ?? null });
      world.counters.skipped += 1;
      world.log.push({ seq: ++world.counters.log, year: world.player ? world.player.currentYear : null, seatId: entry.seatId, kind: 'ai_step_skipped', status: entry.status, reason: entry.reason ?? null });
      continue;
    }
    const state = entry.state;
    ensureRules(state);
    if (typeof world.counters.autoEndings !== 'number') world.counters.autoEndings = 0;
    const decision = aiDecide(state, { minScore: options.minScore, maxProposalsPerStep: options.maxProposalsPerStep, respondToCurrents: options.respondToCurrents, weights: options.weights });
    const from = state.currentYear;
    if (periods > 0) advancePeriod(state, { periods });
    else advanceYear(state, { years });
    const to = state.currentYear;
    const logEntry = { year: from, advancedTo: to, heuristic: decision.heuristic, passed: decision.pass, ...(decision.passReason ? { passReason: decision.passReason } : {}), minScore: decision.minScore, decisions: decision.decisions, responses: decision.responses, candidates: decision.candidates };
    // W6 AI v2：本次推进中自动触发了失败/崩解 → 记录；此后 aiDecide 返回 pass seat_ended（时间继续、不再出招）
    const autoEndedNow = !!(state.ending && state.ending.declared === true && state.ending.auto === true && decision.passReason !== 'seat_ended');
    if (autoEndedNow) {
      const e = state.ending;
      logEntry.autoEnding = { failureConditionId: e.failureConditionId ?? null, failureKind: e.failureKind ?? null, title: e.title ?? null, triggeredYear: e.triggeredYear ?? to, whoBears: e.whoBears ?? [], outcomes: e.outcomes ?? [], effects: e.effects ?? [] };
      world.counters.autoEndings += 1;
      world.log.push({ seq: ++world.counters.log, year: to, seatId: entry.seatId, seatName: entry.seatName, kind: 'ai_auto_ending', failureConditionId: e.failureConditionId ?? null, failureKind: e.failureKind ?? null, title: e.title ?? null, triggeredYear: e.triggeredYear ?? to, whoBears: e.whoBears ?? [] });
    }
    entry.aiLog.push(logEntry);
    entry.lastDecision = logEntry;
    entry.lastStepYear = to;
    world.counters.aiSteps += 1;
    world.counters.policiesAdopted += decision.decisions.filter((d) => d.result === 'adopted').length;
    if (decision.pass) world.counters.passes += 1;
    world.counters.responses += decision.responses.filter((r) => r.ok === true).length;
    world.log.push({ seq: ++world.counters.log, year: from, seatId: entry.seatId, seatName: entry.seatName, kind: 'ai_step', advancedFrom: from, advancedTo: to, passed: decision.pass, ...(decision.passReason ? { passReason: decision.passReason } : {}), ...(autoEndedNow ? { autoEnded: true } : {}), decided: decision.decisions.map((d) => ({ kind: d.kind, templateRef: d.templateRef, score: d.score, result: d.result, clauseId: d.clauseId ?? null })), responses: decision.responses.map((r) => ({ currentId: r.currentId, status: r.status, actor: r.actor ?? null })) });
    processed.push({ seatId: entry.seatId, seatName: entry.seatName, fromYear: from, toYear: to, passed: decision.pass, ...(decision.passReason ? { passReason: decision.passReason } : {}), decisions: decision.decisions, responses: decision.responses, ...(autoEndedNow ? { autoEnded: true, autoEnding: logEntry.autoEnding } : {}) });
  }
  const step = { atYear: world.player ? world.player.currentYear : null, processed, skipped, playerTouched: false };
  world.lastStep = step;
  return { ok: true, step };
}

/**
 * 世界快照（纯数据、确定性、可复核）：玩家 + 各 AI 政体当前状态摘要与最近决策；不含函数/时间戳。
 * @param {any} world
 */
export function snapshotWorld(world) {
  assertWorld(world);
  const sum = (state) => {
    if (!state) return null;
    const rules = state.counters && state.counters.rules ? state.counters.rules : {};
    const clauses = Object.values(state.policies && state.policies.clauses ? state.policies.clauses : {});
    const proposals = Object.values(state.policyProposals && typeof state.policyProposals === 'object' ? state.policyProposals : {});
    return {
      seatId: state.seatId ?? null,
      seatName: state.seat && state.seat.name ? state.seat.name : state.seatId ?? null,
      currentYear: state.currentYear ?? null,
      entryYear: state.entryYear ?? null,
      entryPeriod: state.entryPeriod ?? null,
      extension: state.extension ?? null,
      centuryExtension: state.centuryExtension === true,
      terminalYear: state.world && typeof state.world.terminalYear === 'number' ? state.world.terminalYear : null,
      bandId: state.time && state.time.bandId ? state.time.bandId : null,
      rulesEnabled: !!(state.rules && state.rules.enabled === true),
      clausesInForce: clauses.filter((c) => c && c.status === 'in_force').map((c) => c.clauseId),
      clausesExpired: clauses.filter((c) => c && c.status === 'expired').map((c) => c.clauseId),
      clausesRevoked: clauses.filter((c) => c && c.status === 'revoked').map((c) => c.clauseId),
      adoptedProposals: proposals.filter((p) => p && p.status === 'adopted').map((p) => ({ proposalId: p.proposalId, templateRef: p.templateRef, adoptedYear: p.adoptedYear ?? null, clauseId: p.clauseId ?? null })),
      goalClaims: Object.values(state.goalClusters && typeof state.goalClusters === 'object' ? state.goalClusters : {}).flatMap((cl) => arr(cl && cl.claims).map((c) => ({ goalId: c.goalId ?? null, statement: c.statement ?? null, test_state: c.test_state ?? null }))),
      currents: Object.values(state.currents && typeof state.currents === 'object' ? state.currents : {}).map((c) => ({ id: c.id ?? null, local_name: c.local_name ?? null, status: c.status ?? null, latent: c.latent === true, responses: arr(c.responses).length })),
      registers: Object.entries(state.registers && typeof state.registers === 'object' ? state.registers : {}).map(([region, regs]) => ({ region, registers: Object.fromEntries(Object.entries(regs || {}).map(([k, v]) => [k, v && typeof v === 'object' ? { value: v.value ?? null, unit: v.unit ?? null } : v])) })),
      ruleCounters: { targets: rules.targets ?? 0, fulfilled: rules.fulfilled ?? 0, unfulfilled: rules.unfulfilled ?? 0, distorted: rules.distorted ?? 0, expired: rules.expired ?? 0, delinquent: rules.delinquent ?? 0, defaulted: rules.defaulted ?? 0, outcomes: rules.outcomes ?? 0, flowApplied: rules.flowApplied ?? 0, flowSkipped: rules.flowSkipped ?? 0, phiEvaluations: rules.phiEvaluations ?? 0, currentsSpawned: rules.currentsSpawned ?? 0, currentsActivated: rules.currentsActivated ?? 0, goalChecks: rules.goalChecks ?? 0, goalResultChanges: rules.goalResultChanges ?? 0, proposals: rules.proposals ?? 0, adopted: rules.adopted ?? 0, blocked: rules.blocked ?? 0, rejected: rules.rejected ?? 0 },
      outcomesCount: Object.keys(state.outcomes && typeof state.outcomes === 'object' ? state.outcomes : {}).length,
      // W6 AI v2：已结束（显式/自动 ending）→ 快照可读真实 ending（无则字段不出现，W4 快照形状不变）
      ...(state.ending && state.ending.declared === true ? { ending: { declared: true, auto: state.ending.auto === true, kind: state.ending.kind ?? null, failureKind: state.ending.failureKind ?? null, failureConditionId: state.ending.failureConditionId ?? null, year: state.ending.year ?? null, triggeredYear: state.ending.triggeredYear ?? null, title: state.ending.title ?? null, summary: state.ending.summary ?? null, whoBears: arr(state.ending.whoBears), outcomes: arr(state.ending.outcomes), evidence_refs: arr(state.ending.evidence_refs), declaredBy: state.ending.declaredBy ?? null } } : {}),
    };
  };
  return {
    format: 'zhiguo-world-snapshot',
    version: 1,
    worldId: world.worldId,
    seed: world.seed,
    worldMode: world.worldMode,
    heuristic: world.heuristic,
    counters: { ...world.counters },
    player: world.player ? { role: 'player', status: 'active', summary: sum(world.player) } : { role: 'player', status: 'none', summary: null },
    polities: world.polities.map((p) => ({
      id: p.id,
      role: 'ai',
      seatId: p.seatId,
      seatName: p.seatName,
      entryYear: p.entryYear ?? null,
      status: p.status,
      ...(p.reason ? { reason: p.reason } : {}),
      summary: p.status === 'active' && p.state ? sum(p.state) : null,
      lastDecision: p.lastDecision ?? null,
      lastStepYear: p.lastStepYear ?? null,
      aiLogEntries: arr(p.aiLog).length,
    })),
    worldLogTail: world.log.slice(-20).map((l) => ({ seq: l.seq, kind: l.kind, year: l.year ?? null, seatId: l.seatId ?? null, passed: l.passed ?? undefined, decided: l.decided ?? undefined })),
  };
}

function assertWorld(world) {
  if (!world || typeof world !== 'object' || world.format !== WORLD_FORMAT || !Array.isArray(world.polities) || !world.counters) {
    throw new CoreError('E_WORLD_INVALID', `不是合法的世界对象（format 应为 ${WORLD_FORMAT}）；请用 initializeWorld/initializeWorldAsync 创建`);
  }
}

/** 校验世界结构（读档/序列化前）；失败抛 CoreError。 @param {any} world */
export function validateWorld(world) {
  assertWorld(world);
  if (world.worldVersion !== WORLD_VERSION) throw new CoreError('E_WORLD_VERSION', `worldVersion 不支持：${String(world.worldVersion)}（当前 ${WORLD_VERSION}）`);
  if (typeof world.seed !== 'number' && typeof world.seed !== 'string') throw new CoreError('E_WORLD_INVALID', 'world.seed 缺失');
  if (world.player) {
    validateState(world.player);
    if (world.player.seatId !== undefined && world.player.seatId !== null && typeof world.player.seatId !== 'string') throw new CoreError('E_WORLD_INVALID', 'world.player.seatId 无效');
  }
  for (const p of world.polities) {
    if (!p || typeof p !== 'object' || p.role !== 'ai') throw new CoreError('E_WORLD_INVALID', 'world.polities 含非法项');
    if (p.status === 'active') {
      if (!p.state) throw new CoreError('E_WORLD_INVALID', `AI 政体 ${p.seatId} 标为 active 但缺少 state`);
      validateState(p.state);
    }
  }
  return true;
}

/**
 * 世界存档（确定性 JSON；含玩家 state 与各 AI state）。players/AI 的 state 均通过 W0 validateState。
 * @param {any} world
 * @returns {string}
 */
export function serializeWorld(world) {
  validateWorld(world);
  return JSON.stringify({ format: WORLD_SAVE_FORMAT, formatVersion: WORLD_SAVE_VERSION, world });
}

/** saveWorld 别名。 */
export const saveWorld = serializeWorld;

/**
 * 读世界存档（字符串或信封对象）。返回 world；版本/格式不符抛 CoreError。
 * @param {string|object} input
 */
export function loadWorld(input) {
  let env;
  if (typeof input === 'string') {
    try {
      env = JSON.parse(input);
    } catch (e) {
      throw new CoreError('E_WORLD_SAVE_FORMAT', `世界存档不是合法 JSON：${e instanceof Error ? e.message : String(e)}`);
    }
  } else env = input;
  if (!env || typeof env !== 'object' || Array.isArray(env)) throw new CoreError('E_WORLD_SAVE_FORMAT', '世界存档必须是 JSON 字符串或对象');
  if (env.format === WORLD_FORMAT) {
    validateWorld(env);
    return env;
  }
  if (env.format !== WORLD_SAVE_FORMAT) throw new CoreError('E_WORLD_SAVE_FORMAT', `世界存档 format 应为 ${WORLD_SAVE_FORMAT}，收到：${String(env.format)}`);
  if (env.formatVersion !== WORLD_SAVE_VERSION) throw new CoreError('E_WORLD_SAVE_VERSION', `世界存档 formatVersion 不支持：${String(env.formatVersion)}（当前 ${WORLD_SAVE_VERSION}）`);
  if (!env.world || typeof env.world !== 'object') throw new CoreError('E_WORLD_SAVE_FORMAT', '世界存档信封缺少 world');
  validateWorld(env.world);
  return env.world;
}

/** deserializeWorld 别名。 */
export const deserializeWorld = loadWorld;
