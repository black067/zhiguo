/**
 * 年度 phi 阶段（W2，I 思潮生成闸）：对内容提供的**候选思潮** `state.currentCandidates` 逐年过闸。
 *
 * 候选来源：seat pack `objects.currentCandidates`（或 bundle `currentCandidates|currentTemplates|potentialCurrents`）；
 * 另有**初始化时条件未备的 current**（内容 appears_if 未满足/未解析 → init 置 suppressed + latent=true，不自动 active）也在
 * phi 阶段逐年重试，条件满足后激活（status active、latent=false、log current_activated、counters.currentsActivated）。
 * 候选不是“家族”，只是“该时地可能出现的当下思潮”的内容条目；
 * 是否出现完全由 canGenerateCurrent 的闸门（emic 名/证据/appears_if/cannot_if/条件表/事实/flags/谓词）决定：
 *   - 条件未满足/未解析 → 不生成（记录 blocked + reasons，只写 tickLog，不写 state.currents、不改状态）；
 *   - 过闸 → spawnCurrent（写 state.currents、log current_spawned、counters.rules.currentsSpawned）→ 记录 spawned；
 *   - 已存在 → 跳过。
 * 不自动生成未满足者；不按文明配额；不设固定家族/支持度/组织度；不写“自由主义必然出现”。
 * 结果：state.tickLog {kind:'phi', year, periodIndex, records:[{currentId, status:'spawned'|'exists'|'blocked', reasons?}]}
 * 计数：counters.rules.phiEvaluations（每年对未存在候选的尝试次数）。
 * 候选对象上写 lastCheck {year, ok, reasons?}（内部调试）。
 *
 * 另：recordCurrentResponse —— 记录“谁以何名义承认/反对某当下思潮”的回应账（写 acknowledgements，带 currentRef；
 * 不是支持率/合法性总分）。当前激活则复用 activateCurrent / spawnCurrent。
 */

import { ensureRules, rulesActive, noteOnce } from './config.js';
import { canGenerateCurrent, spawnCurrent } from './currents.js';

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

/**
 * phi 阶段钩子。
 * @param {any} state
 * @param {any} [_ctx]
 */
export function runPhiStage(state, _ctx) {
  if (!rulesActive(state)) return false; // 钩子信号：规则未启用 → ran:false
  const rules = ensureRules(state);
  const all = state.currentCandidates && typeof state.currentCandidates === 'object' ? Object.values(state.currentCandidates) : [];
  // W2：初始化时条件未备的 latent current 也在 phi 阶段逐年重试（不自动生成未满足者；条件变化后才激活）
  const latent = Object.values(state.currents ?? {}).filter((c) => c && c.latent === true);
  if (all.length === 0 && latent.length === 0) {
    noteOnce(state, 'phi_no_candidates', { note: 'current_candidates_absent' });
    return;
  }
  const year = state.currentYear;
  const counters = state.counters.rules;
  const maxPer = typeof rules.config.phi?.maxCandidatesPerPeriod === 'number' ? rules.config.phi.maxCandidatesPerPeriod : 64;
  /** @type {any[]} */
  const records = [];
  let tried = 0;
  for (const spec of all) {
    if (!spec || typeof spec !== 'object') continue;
    const id = spec.id ?? spec.current_id;
    if (typeof id !== 'string' || id.length === 0) continue;
    if (state.currents && state.currents[id]) {
      if (!spec.lastCheck || spec.lastCheck.ok !== true) spec.lastCheck = { year, ok: true, reasons: [] };
      continue;
    }
    if (tried >= maxPer) break;
    tried += 1;
    counters.phiEvaluations += 1;
    const gate = canGenerateCurrent(state, spec);
    spec.lastCheck = { year, ok: gate.ok, reasons: gate.reasons };
    if (gate.ok) {
      const r = spawnCurrent(state, spec);
      records.push({ currentId: id, status: r.status, ...(r.reasons ? { reasons: r.reasons } : {}) });
    } else {
      records.push({ currentId: id, status: 'blocked', reasons: gate.reasons });
    }
  }
  for (const cur of latent) {
    if (tried >= maxPer) break;
    tried += 1;
    counters.phiEvaluations += 1;
    const gate = canGenerateCurrent(state, cur);
    cur.lastCheck = { year, ok: gate.ok, reasons: gate.reasons };
    if (gate.ok) {
      cur.status = 'active';
      cur.latent = false;
      cur.activatedYear = year;
      cur.latentReasons = [];
      counters.currentsActivated += 1;
      state.log.push({ seq: ++state.counters.seq.log, year, kind: 'current_activated', currentId: cur.id, source: 'phi' });
      records.push({ currentId: cur.id, status: 'activated' });
    } else {
      records.push({ currentId: cur.id, status: 'blocked', reasons: gate.reasons });
    }
  }
  if (records.length > 0) {
    state.tickLog.push({ seq: ++state.counters.seq.tick, year, kind: 'phi', periodIndex: state.time.periodIndex, records });
  }
}

/**
 * 记录某当下思潮的回应：谁（actor）以何名义（basis）承认/反对（acknowledged false）。
 * 写 state.acknowledgements[id]（带 currentRef；W0 的 acknowledged_by 谓词可查）与 current.responses[]。
 * 不是支持度/合法性总分的分量；只是“谁承认/以何名义”的账。
 * @param {any} state @param {string} currentId
 * @param {{actor?:string, basis?:string, acknowledged?:boolean, evidence_refs?:any[]}} [params]
 */
export function recordCurrentResponse(state, currentId, params = {}) {
  ensureRules(state);
  const cur = state.currents?.[currentId];
  if (!cur) return { ok: false, status: 'not_found', id: currentId };
  const actor = params.actor;
  const basis = params.basis;
  if (typeof actor !== 'string' || actor.length === 0) return { ok: false, status: 'invalid', message: 'actor 必填（谁承认/反对）' };
  if (typeof basis !== 'string' || basis.length === 0) return { ok: false, status: 'invalid', message: 'basis 必填（以何名义：文本/传统/机构/神祇/绩效）' };
  const acknowledged = params.acknowledged !== false;
  state.counters.seq.acknowledgement = (state.counters.seq.acknowledgement | 0) + 1;
  const id = `resp.${currentId}.${state.counters.seq.acknowledgement}`;
  state.acknowledgements[id] = {
    id,
    polity: state.seatId,
    actor,
    basis,
    acknowledged,
    currentRef: currentId,
    evidence_refs: arr(params.evidence_refs),
    addedYear: state.currentYear,
  };
  if (!Array.isArray(cur.responses)) cur.responses = [];
  cur.responses.push({ id, year: state.currentYear, actor, basis, acknowledged });
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'current_response', currentId, actor, basis, acknowledged });
  return { ok: true, status: 'recorded', id };
}
