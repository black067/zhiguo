#!/usr/bin/env node
// 《执国》无头参考策略（reference strategy）
// ---------------------------------------------------------------------------
// 用途：只通过合法玩家动作（applyAction + endTurn）自动游玩，验证可通关性、长局稳定性与平衡。
//
// 设计原则：
//   * 全数据驱动：节点、区域、邦国、组织、国体全部从内容/状态读取，不硬编码总数或 id 优先级；
//     效果排序按 effects 的通用权重（capacity / taxBonus / armyStrength / knowledgeFlat …）计算，
//     新增效果 key 会得到保守的默认权重，不会让脚本崩溃。
//   * 只读状态 + 合法动作：从不直接改 game；所有"操作"都走 applyAction，失败即记录并继续。
//   * 像真实玩家：调查匹配专长的节点、研习/转化/推广科技、按预演挑选"选拔+架构"、
//     处理治理容量（先完成、再暂撤低价值制度、重议走样制度）、权衡税负与稳定、
//     修好/内附/议盟、必要时宣战并吞、被侵略时反击或止损、拓殖边地、新附设治、择善改制。
//   * 终局：一旦 canDeclareEnding 为真立刻 declareEnding；在此之前为追求更好的终局评定，
//     会暂缓"完成统一的最后一步"（见 shouldFinish），到回合上限前一定会收官。
//
// 用法：
//   node tools/reference-strategy.mjs
//   node tools/reference-strategy.mjs --seeds 1,2,3,42,2026 --max-turns 150
//   node tools/reference-strategy.mjs --seeds 1,2 --max-turns 200 --json --verbose
//   可选：--aggressive（能打就宣战吞并，用于验证战争/和谈/并吞路径） --ending-target 73
// ---------------------------------------------------------------------------
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createInitialState, getPlayer, playerRegions, seasonName } from '../src/systems/state.js';
import { applyAction } from '../src/systems/actions.js';
import { endTurn } from '../src/systems/turn.js';
import {
  canDeclareEnding, getEndingBlockers, ideaBlockers, ideaChecklist, studyBlockers,
  conversionBlockers, diffusionBlockers, formBlockers, formChecklist, colonizationBlockers,
  playerCohesion, relationOf,
} from '../src/systems/selectors.js';
import { getMaxCapacity, getCapacityUsed } from '../src/systems/effects.js';
import { computeEconomy } from '../src/systems/economy.js';
import { previewOrg } from '../src/systems/preview.js';
import {
  ideaSpec, techSpec, warSpec, colonySpec, colonyUpfront, integrateSpec, reformSpec,
} from '../src/systems/specs.js';
import { acceptanceInfo, goodwillGain, MISSION_DEFS, memberOf } from '../src/systems/diplomacy.js';
import { checkPeaceTerms, validCessionRegions } from '../src/systems/war.js';
import { playerBaseQuality, aiStrength, playerFieldStrength } from '../src/systems/power.js';
import { makeUnificationEnding } from '../src/systems/ending.js';

import { ALL_IDEAS, IDEA_MAP } from '../src/content/ideas.js';
import { TECHS, TECH_MAP } from '../src/content/techs.js';
import { POLITY_FORMS } from '../src/content/polities.js';
import { SELECTION_METHODS, STRUCTURES } from '../src/content/organizations.js';
import { REGIONS, INITIAL_POLITIES } from '../src/content/world.js';

// ===========================================================================
// 常量与调参
// ===========================================================================

export const DEFAULT_SEEDS = ['1', '2', '3', '42', '2026'];
export const DEFAULT_MAX_TURNS = 150;

const CAPACITY_UNIT = 120; // 一格治理容量的主观价值
const UNLOCK_VALUE = 70; // 解锁一个新选拔/架构的主观价值
const COST_WEIGHT = 4; // 每 1 金/季的维护成本折算的主观价值
const ORG_COST_WEIGHT = 0.7; // 预演选组织：成本惩罚
const ORG_TIME_WEIGHT = 1.5; // 预演选组织：耗时惩罚
const ORG_SAFE_ESTIMATE = 62; // 预演落实分达到此值才算"稳妥"
const MIN_ESTIMATE = 61.5; // 低于此落实分的项目不立（避免走样）
const SUSPEND_STALE_GAP = 50; // 暂撤一个成熟制度所需的最小价值差
const SUSPEND_RECENT_GAP = 160; // 刚完成的制度（10 季内）不被轻易暂撤
const SUSPEND_RECENT_TURNS = 10;
const SUSPEND_ASTRAY_GAP = 20;
const OPTIONAL_MISSION_FLOOR = 40; // 调查/推进邦交这类可选任务保留的府库底线
const CRITICAL_MISSION_FLOOR = 10; // 内附/防战这类关键任务保留的府库底线
const ACCEPT_MARGIN = 4; // 发起内附/议盟时要求高于门槛的余量
const PLAN_MARGIN = 5; // 规划"邦交要修到多少"时用的余量
const AT_RISK_RELATION = 10; // 邦交低于此值视为"危险"，优先修好以防被宣战
const MAX_LOG_LINES = 6000;

// 各类效果 key 的主观权重（"未来约 20-30 季的累计收益"近似）。
// 未登记的数值型效果使用 DEFAULT_EFFECT_WEIGHT，保证内容扩展时不崩。
const EFFECT_WEIGHTS = {
  capacity: CAPACITY_UNIT,
  taxBonus: 900,
  tradeBonus: 380,
  foodBonus: 220,
  growthBonus: 220,
  knowledgeFlat: 180,
  armyStrength: 480,
  defenseBonus: 160,
  investigationBonus: 220,
  complianceBonus: 8,
  famineRelief: 1.3,
  healthBonus: 45,
  legitimacyPerTurn: 520,
  cohesionPerTurn: 150,
  orderBonus: 7,
  belongingBonus: 7,
  accessionBonus: 320,
  unionBonus: 240,
  warExhaustionReduction: 100,
  upkeepDiscount: 320,
  projectCostDiscount: 240,
  projectSpeedBonus: 260,
  integrateBonus: 160,
  colonyCostReduction: 130,
  colonySpeedBonus: 50,
  diffusionRevenueBonus: 120,
  revenueFlat: 32,
};
const DEFAULT_EFFECT_WEIGHT = 6;

function clampNum(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
function mean(list) { return list.length ? list.reduce((a, b) => a + b, 0) / list.length : null; }
function avgOrNull(list) { const m = mean(list.filter((v) => typeof v === 'number' && Number.isFinite(v))); return m == null ? null : Math.round(m * 100) / 100; }
function r1(v) { return Number.isFinite(v) ? Math.round(v * 10) / 10 : v; }

// ===========================================================================
// 内容依赖图（用于给"前置/解锁"类节点加权，全数据驱动）
// ===========================================================================

const IDEA_DEPENDENTS = new Map(); // 前置 id -> 直接依赖它的方略/文教 id
for (const idea of ALL_IDEAS) {
  for (const key of ['policies', 'culture']) {
    for (const req of idea.conditions?.[key] || []) {
      if (!IDEA_DEPENDENTS.has(req)) IDEA_DEPENDENTS.set(req, new Set());
      IDEA_DEPENDENTS.get(req).add(idea.id);
    }
  }
}
const IDEA_TRANSITIVE = new Map();
function transitiveIdeaDependents(id) {
  if (IDEA_TRANSITIVE.has(id)) return IDEA_TRANSITIVE.get(id);
  const seen = new Set();
  const stack = [...(IDEA_DEPENDENTS.get(id) || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur) || cur === id) continue;
    seen.add(cur);
    for (const nxt of IDEA_DEPENDENTS.get(cur) || []) if (!seen.has(nxt)) stack.push(nxt);
  }
  IDEA_TRANSITIVE.set(id, seen);
  return seen;
}

const TECH_DEPENDENT_IDEAS = new Map(); // 科技 id -> 需要它"已研习"的方略/文教 id
for (const idea of ALL_IDEAS) {
  for (const req of idea.conditions?.techs || []) {
    if (!TECH_DEPENDENT_IDEAS.has(req)) TECH_DEPENDENT_IDEAS.set(req, new Set());
    TECH_DEPENDENT_IDEAS.get(req).add(idea.id);
  }
}
const TECH_DEPENDENT_TECHS = new Map(); // 科技 id -> 以其为先修的科技 id
for (const tech of TECHS) {
  for (const req of tech.prereqs || []) {
    if (!TECH_DEPENDENT_TECHS.has(req)) TECH_DEPENDENT_TECHS.set(req, new Set());
    TECH_DEPENDENT_TECHS.get(req).add(tech.id);
  }
}
const TECH_DEP_IDEAS_T = new Map();
function transitiveTechIdeas(id) {
  if (TECH_DEP_IDEAS_T.has(id)) return TECH_DEP_IDEAS_T.get(id);
  const seen = new Set();
  const stack = [...(TECH_DEPENDENT_IDEAS.get(id) || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur)) continue;
    seen.add(cur);
    for (const ideaId of IDEA_DEPENDENTS.get(cur) || []) {
      if (!seen.has(ideaId)) stack.push(ideaId);
    }
  }
  TECH_DEP_IDEAS_T.set(id, seen);
  return seen;
}
const TECH_DEP_TECHS_T = new Map();
function transitiveTechTechs(id) {
  if (TECH_DEP_TECHS_T.has(id)) return TECH_DEP_TECHS_T.get(id);
  const seen = new Set();
  const stack = [...(TECH_DEPENDENT_TECHS.get(id) || [])];
  while (stack.length) {
    const cur = stack.pop();
    if (seen.has(cur) || cur === id) continue;
    seen.add(cur);
    for (const nxt of TECH_DEPENDENT_TECHS.get(cur) || []) if (!seen.has(nxt)) stack.push(nxt);
  }
  TECH_DEP_TECHS_T.set(id, seen);
  return seen;
}

// ===========================================================================
// 通用读状态辅助
// ===========================================================================

function aliveRivals(game) {
  return Object.values(game.polities).filter((p) => p.alive && p.id !== game.playerId);
}

function adjacentPolities(game, playerId, targetId) {
  const mine = new Set(playerRegions(game).map((r) => r.id));
  return Object.values(game.regions).some((r) => r.ownerId === targetId
    && (r.neighbors || []).some((n) => mine.has(n)));
}

function atWarWith(game, polityId) {
  return game.wars.some((w) => w.status === 'active'
    && ((w.attackerId === game.playerId && w.defenderId === polityId)
      || (w.defenderId === game.playerId && w.attackerId === polityId)));
}

function hasEnvoyTo(game, targetId) {
  return game.missions.some((m) => m.type !== 'investigate' && m.targetId === targetId);
}

function playerAverageRegion(game) {
  const regions = playerRegions(game);
  const total = regions.reduce((s, r) => s + Math.max(0.1, r.pop), 0) || 1;
  const w = (key) => regions.reduce((s, r) => s + r[key] * Math.max(0.1, r.pop), 0) / total;
  return { order: w('order'), belonging: w('belonging'), autonomy: w('autonomy'), development: w('development') };
}

function regionValue(region) {
  return (region.pop || 0) * 10 + (region.development || 0) * 0.5 + (region.commerce || 0) * 0.2;
}

// ===========================================================================
// 主观估值（effects → 价值分）
// ===========================================================================

function runtimeCtx(game) {
  const player = getPlayer(game);
  let remainingStudy = 0;
  for (const tech of TECHS) {
    const st = game.techs[tech.id];
    if (st && st.investigated && !st.studied) remainingStudy += tech.studyCost || 10;
  }
  return {
    legitRoom: clampNum((86 - (player.legitimacy || 0)) / 28, 0.12, 1.9),
    cohesionRoom: clampNum((90 - playerCohesion(game)) / 28, 0.08, 1),
    // 财政类权重固定（不随税基膨胀）：避免大国时期把"加税"估得过高而牺牲合法性/秩序
    weights: {
      taxBonus: 600,
      tradeBonus: 300,
      knowledgeFlat: 180 * clampNum(remainingStudy / 300, 0.3, 1.4),
    },
  };
}

// 派系支持的价值：离 55 的"安全线"越远，边际价值越高；用来给组织/制度/国体的派系副作用定价
function factionShiftValue(game, shifts, weight = 7) {
  const player = getPlayer(game);
  let v = 0;
  for (const [key, delta] of Object.entries(shifts || {})) {
    if (!delta || !Number.isFinite(delta)) continue;
    const cur = player.factions?.[key] ?? 50;
    const need = clampNum(1 + (55 - cur) / 22, 0.1, 3.4);
    v += delta * weight * need;
  }
  return v;
}

function effectsValue(effects, factor = 1, rt = null, opts = {}) {
  let v = 0;
  if (!effects) return 0;
  for (const [key, raw] of Object.entries(effects)) {
    if (typeof raw !== 'number' || !Number.isFinite(raw)) continue;
    const w = rt?.weights?.[key] ?? EFFECT_WEIGHTS[key] ?? DEFAULT_EFFECT_WEIGHT;
    let val;
    if (key === 'capacity') {
      // 制度容量只在"在行"时提供，不按落实分缩放
      val = opts.capacityActive === false ? 0 : raw * w;
    } else {
      val = raw * w * factor;
      if (key === 'legitimacyPerTurn') val *= rt?.legitRoom ?? 1;
      if (key === 'cohesionPerTurn') val *= rt?.cohesionRoom ?? 1;
    }
    v += val;
  }
  return v;
}

// ===========================================================================
// 会话与单季缓存
// ===========================================================================

function createSession(options) {
  return {
    verbose: Boolean(options.verbose),
    onLog: typeof options.onLog === 'function' ? options.onLog : null,
    logCount: 0,
    failures: [],
    actionCount: {},
    failedKeys: new Set(),
    endTurnErrors: [],
    fatalError: null,
    endTurnCalls: 0,
    lastPlayedTurn: 0,
    lastRegionCount: 0,
    lastExpandTurn: 1,
    lastDevCount: 0,
    lastDevTurn: 1,
    famineQuartersSeen: 0,
    insolvencyQuarters: 0,
    astrayCompletions: 0,
    rebellionsStarted: 0,
    probe: null,
    cache: null,
    suspendCooldown: new Map(),
  };
}

function resetTurnCache(session) {
  session.cache = {
    rt: null,
    org: new Map(),
    rawIdea: new Map(),
    gateIdea: new Map(),
    rawTech: new Map(),
    studyGateTech: new Map(),
    standing: new Map(),
    form: new Map(),
    nodes: null,
    neededR: new Map(),
  };
  session.failedKeys = new Set();
  session.probe = null;
}

function rtOf(session, game) {
  if (!session.cache.rt) session.cache.rt = runtimeCtx(game);
  return session.cache.rt;
}

function logLine(session, text) {
  if (!session.verbose || !session.onLog || session.logCount >= MAX_LOG_LINES) return;
  session.logCount += 1;
  session.onLog(text);
}

function getProbe(session, game) {
  // 注意：game.lastReport 带有报告函数，不能直接 structuredClone；
  // 用 JSON 往返得到一份只含数据的探测副本（只用于预演 acceptanceInfo，不用于游玩）。
  if (!session.probe) {
    const plain = JSON.parse(JSON.stringify({ ...game, lastReport: null }));
    session.probe = plain;
  }
  return session.probe;
}

function setProbeRelation(probe, game, targetId, value) {
  if (!probe.relations?.[game.playerId] || !probe.relations?.[targetId]) return;
  probe.relations[game.playerId][targetId] = value;
  probe.relations[targetId][game.playerId] = value;
}

// ===========================================================================
// 估值：制度（方略/文教）
// ===========================================================================

function rawIdeaValue(session, game, ideaId) {
  if (session.cache.rawIdea.has(ideaId)) return session.cache.rawIdea.get(ideaId);
  const idea = IDEA_MAP[ideaId];
  if (!idea) { session.cache.rawIdea.set(ideaId, 0); return 0; }
  const rt = rtOf(session, game);
  let v = effectsValue(idea.effects, 0.82, rt);
  v -= CAPACITY_UNIT; // 常设官署永久占用一格
  if (typeof idea.onComplete?.legitimacy === 'number') v += idea.onComplete.legitimacy * 55 * rt.legitRoom;
  v += factionShiftValue(game, idea.faction, 7) * 0.85; // 落实时的一次性派系移动
  session.cache.rawIdea.set(ideaId, v);
  return v;
}

function formValue(session, game, formId) {
  const cache = session.cache.form;
  if (cache.has(formId)) return cache.get(formId);
  const form = POLITY_FORMS[formId];
  if (!form) { cache.set(formId, -Infinity); return -Infinity; }
  const rt = rtOf(session, game);
  let v = effectsValue(form.effects, 1, rt) + (form.capacityBonus || 0) * CAPACITY_UNIT;
  const unlocks = form.unlocks || {};
  for (const id of unlocks.selections || []) if (!game.unlocks.selections.includes(id)) v += UNLOCK_VALUE;
  for (const id of unlocks.structures || []) if (!game.unlocks.structures.includes(id)) v += UNLOCK_VALUE;
  v += factionShiftValue(game, form.reformFactions, 5); // 改制时的派系移动
  cache.set(formId, v);
  return v;
}

function ideaGateValue(session, game, ideaId) {
  if (session.cache.gateIdea.has(ideaId)) return session.cache.gateIdea.get(ideaId);
  const idea = IDEA_MAP[ideaId];
  if (!idea) return 0;
  let bonus = 0;

  // 本制度直接解锁的选拔/架构
  for (const u of idea.unlocks || []) {
    if (u.type === 'selection' && SELECTION_METHODS[u.id] && !game.unlocks.selections.includes(u.id)) bonus += UNLOCK_VALUE;
    if (u.type === 'structure' && STRUCTURES[u.id] && !game.unlocks.structures.includes(u.id)) bonus += UNLOCK_VALUE;
  }

  // 以它为前置的后续制度（价值的一部分折算给前置；只累计正价值，避免"后继都亏本"反噬前置）
  const deps = transitiveIdeaDependents(ideaId);
  for (const depId of deps) {
    const st = game.ideas[depId];
    if (!st || st.status === 'active' || st.status === 'astray' || st.status === 'enacting') continue;
    const v = rawIdeaValue(session, game, depId);
    if (v > 0) bonus += v * 0.15;
    // 会带来净容量增益（capacity ≥ 2）的后继：它是扩容链条的一环
    if ((IDEA_MAP[depId]?.effects?.capacity || 0) >= 2) bonus += 45;
  }
  bonus += Math.min(300, deps.size * 6); // 门户型节点：解锁分支本身的价值

  // 它是某个"值得改过去"的国体的前置（国体其他数值门槛已满足，或只差别的制度）
  const player = getPlayer(game);
  const curFormValue = formValue(session, game, player.form);
  for (const form of Object.values(POLITY_FORMS)) {
    if (!form || form.id === player.form) continue;
    const reqIds = [...(form.requirements?.policies || []), ...(form.requirements?.culture || [])];
    if (!reqIds.includes(ideaId)) continue;
    const delta = formValue(session, game, form.id) - curFormValue;
    if (delta <= 25) continue;
    const checks = formChecklist(game, form.id);
    const missing = checks.filter((c) => !c.met
      && !reqIds.some((rid) => c.label === `${IDEA_MAP[rid]?.name || rid} 在行`));
    if (missing.length) continue;
    bonus += delta * 0.3;
  }

  bonus = Math.min(bonus, 560);
  session.cache.gateIdea.set(ideaId, bonus);
  return bonus;
}

function standingIdeaValue(session, game, idea, st) {
  if (session.cache.standing.has(idea.id)) return session.cache.standing.get(idea.id);
  const active = st.status === 'active';
  const factor = active ? (st.score || 0) / 100 : Math.min(0.24, (st.score || 0) / 250);
  let v = effectsValue(idea.effects, factor, rtOf(session, game), { capacityActive: active });
  v -= CAPACITY_UNIT; // 常设官署占格
  v -= (st.standingCost || 0) * COST_WEIGHT;
  v -= (((idea.distortion?.extraCost || 0) * (st.deviation || 0)) / 100) * COST_WEIGHT;
  session.cache.standing.set(idea.id, v);
  return v;
}

// ===========================================================================
// 估值：科技
// ===========================================================================

function rawTechTotalValue(session, game, techId) {
  if (session.cache.rawTech.has(techId)) return session.cache.rawTech.get(techId);
  const tech = TECH_MAP[techId];
  let v = 0;
  if (tech) {
    const rt = rtOf(session, game);
    v = effectsValue(tech.effects?.convert, 0.8, rt) + effectsValue(tech.effects?.diffuse, 0.8, rt);
  }
  session.cache.rawTech.set(techId, v);
  return v;
}

function regionTechGate(game, techId) {
  let g = 0;
  for (const region of Object.values(game.regions)) {
    if (region.ownerId === game.playerId) continue;
    if (region.colony?.requiresTech === techId) g += 420;
  }
  return Math.min(g, 640);
}

function techStudyGate(session, game, techId) {
  if (session.cache.studyGateTech.has(techId)) return session.cache.studyGateTech.get(techId);
  let bonus = 0;
  for (const depIdeaId of transitiveTechIdeas(techId)) {
    const st = game.ideas[depIdeaId];
    if (!st || st.status === 'active' || st.status === 'astray' || st.status === 'enacting') continue;
    const v = rawIdeaValue(session, game, depIdeaId);
    if (v > 0) bonus += v * 0.12;
  }
  for (const depTechId of transitiveTechTechs(techId)) {
    if (!game.techs[depTechId]?.studied) bonus += rawTechTotalValue(session, game, depTechId) * 0.1;
  }
  for (const def of Object.values(SELECTION_METHODS)) {
    if (def.unlock?.type === 'tech' && def.unlock.id === techId && !game.unlocks.selections.includes(def.id)) bonus += 60;
  }
  for (const def of Object.values(STRUCTURES)) {
    if (def.unlock?.type === 'tech' && def.unlock.id === techId && !game.unlocks.structures.includes(def.id)) bonus += 60;
  }
  bonus += regionTechGate(game, techId) * 0.5;
  bonus = Math.min(bonus, 480);
  session.cache.studyGateTech.set(techId, bonus);
  return bonus;
}

// ===========================================================================
// 组织选择：在已解锁的"选拔 × 架构"里，按预演选最稳妥且划算的一组
// ===========================================================================

function bestOrg(session, game, spec, type) {
  const form = getPlayer(game).form;
  const key = [type, spec.difficulty, spec.duration, spec.baseCost, spec.targetRegionId || '', form,
    game.unlocks.selections.join(','), game.unlocks.structures.join(',')].join('|');
  if (session.cache.org.has(key)) return session.cache.org.get(key);
  const list = [];
  for (const sel of game.unlocks.selections) {
    for (const str of game.unlocks.structures) {
      if (!SELECTION_METHODS[sel] || !STRUCTURES[str]) continue;
      let forecast;
      try {
        ({ forecast } = previewOrg(game, spec, sel, str));
      } catch (err) {
        continue;
      }
      if (!forecast || !Number.isFinite(forecast.estimate)) continue;
      // 组织自带派系副作用：不要为了多一两分落实分，把某个派系的支持榨干
      const shifts = { ...(SELECTION_METHODS[sel].factions || {}) };
      for (const [k, val] of Object.entries(STRUCTURES[str].factions || {})) shifts[k] = (shifts[k] || 0) + val;
      const factionScore = factionShiftValue(game, shifts, 7);
      const score = forecast.estimate - ORG_COST_WEIGHT * forecast.costPerTurn - ORG_TIME_WEIGHT * forecast.turnsEstimate + factionScore;
      list.push({ selection: sel, structure: str, forecast, score });
    }
  }
  let best = null;
  if (list.length) {
    const safe = list.filter((x) => x.forecast.estimate >= ORG_SAFE_ESTIMATE);
    const pool = safe.length ? safe : list;
    pool.sort((a, b) => b.score - a.score || b.forecast.estimate - a.forecast.estimate);
    best = pool[0];
  }
  session.cache.org.set(key, best);
  return best;
}

// ===========================================================================
// 动作包装：失败只记录、不抛出
// ===========================================================================

function doAction(session, game, action, label = '') {
  let res;
  try {
    res = applyAction(game, action);
  } catch (err) {
    res = { ok: false, error: `exception: ${err?.message || err}` };
  }
  if (!res || !res.ok) {
    const error = res?.error || '未知错误';
    session.failures.push({ turn: game.turn, type: action?.type || 'unknown', error, label });
    logLine(session, `  [T${game.turn}] ✗ ${action?.type} ${label} → ${error}`);
    return { ok: false, error };
  }
  session.actionCount[action.type] = (session.actionCount[action.type] || 0) + 1;
  logLine(session, `  [T${game.turn}] ✓ ${action.type} ${label}${res.message ? ` → ${res.message}` : ''}`);
  return res;
}

// ===========================================================================
// 财政 / 军事
// ===========================================================================

function manageTax(session, game) {
  const player = getPlayer(game);
  const eco = computeEconomy(game);
  const regions = playerRegions(game);
  const totalPop = regions.reduce((s, r) => s + Math.max(0.1, r.pop), 0) || 1;
  const avgOrder = regions.reduce((s, r) => s + r.order * Math.max(0.1, r.pop), 0) / totalPop;
  const avgBelong = regions.reduce((s, r) => s + r.belonging * Math.max(0.1, r.pop), 0) / totalPop;
  let want = 1;
  if (avgOrder < 45 || player.legitimacy < 34) want = 0;
  else if (player.treasury < 40 || eco.net < -3) want = avgOrder >= 52 ? 2 : 1;
  else if (player.treasury > 190 && avgOrder >= 58 && avgBelong >= 50 && eco.grain.after > 30) want = 2;
  else want = 1;
  if (want === 2 && avgOrder < 51) want = 1;
  if (want === 0 && player.treasury > 220 && eco.net > 10) want = 1;
  if ((player.taxRate ?? 1) !== want) {
    doAction(session, game, { type: 'setTaxRate', rate: want }, `rate ${want}`);
  }
}

function manageArmy(session, game, options) {
  const player = getPlayer(game);
  const eco = computeEconomy(game);
  const q = Math.max(0.4, playerBaseQuality(game, { defending: false }));
  let maxAi = 1;
  for (const r of aliveRivals(game)) maxAi = Math.max(maxAi, aiStrength(game, r));
  let desiredRatio = options.aggressive ? 1.65 : 1.15;
  let desired = Math.ceil((maxAi * desiredRatio) / q / 500) * 500;
  desired = Math.max(4000, desired);
  // 国库长期闲置而天下未定：把死钱换成一支足以压服最大对手的军队，
  // 而不是坐等邦交慢慢变好、把统一拖到回合上限之后。
  const hasRivals = aliveRivals(game).length > 0 || Object.values(game.regions).some((r) => r.ownerId !== game.playerId);
  if (hasRivals && player.treasury > 2500 && game.turn > 30) {
    desired = Math.max(desired, Math.ceil((maxAi * 2.4) / q / 500) * 500);
  }
  for (const war of game.wars) {
    if (war.status !== 'active') continue;
    if (war.attackerId !== game.playerId && war.defenderId !== game.playerId) continue;
    const enemyId = war.attackerId === game.playerId ? war.defenderId : war.attackerId;
    const enemy = game.polities[enemyId];
    if (enemy?.alive) {
      const defending = war.defenderId === game.playerId;
      const enemyStr = aiStrength(game, enemy, { defending: !defending });
      desired = Math.max(desired, Math.ceil((enemyStr * 1.75) / q / 500) * 500);
    }
  }
  // 只养得起多少兵：收入 − 常费 − 官署 − 项目，留一点余量
  const spare = eco.income.total - eco.expenses.courtBase - eco.expenses.standingOrgs - eco.expenses.projects - 8;
  const sustainable = Math.max(3500, Math.floor(spare / 2) * 1000);
  const capDesired = Math.min(desired, sustainable);
  const target = Math.max(4000, capDesired);

  if (player.troops < target - 450) {
    const needUnits = Math.min(5, Math.ceil((target - player.troops) / 1000));
    const ecoAfter = eco.net - 2 * needUnits;
    const cost = 22 * needUnits;
    if (needUnits >= 1 && player.treasury - cost >= 28 && ecoAfter >= -3
      && player.treasury - cost + 4 * ecoAfter >= 10) {
      doAction(session, game, { type: 'recruitTroops', units: needUnits }, `recruit ${needUnits}`);
    }
  }

  // 过度扩军 / 荒年：裁军保命
  const grainRisk = eco.grain.famine > 0 || eco.grain.after < 12;
  let over = 0;
  if (eco.net < -3 || player.treasury < 18) over = Math.max(over, player.troops - Math.max(4000, target - 1000));
  if (grainRisk) over = Math.max(over, player.troops - Math.min(target, 6500));
  if (player.troops > 4000 && over >= 500) {
    const units = Math.min(5, Math.max(1, Math.ceil(over / 1000)));
    doAction(session, game, { type: 'disbandTroops', units }, `disband ${units}`);
  }
}

// ===========================================================================
// 终局节奏：追求较好评定，但不会拖过回合上限
// ===========================================================================

function finishDeadline(options) {
  const maxTurns = options.maxTurns || DEFAULT_MAX_TURNS;
  const byTurn = options.finishByTurn || Math.max(24, Math.min(maxTurns - 22, Math.round(maxTurns * 0.68)));
  return { maxTurns, byTurn };
}

function projectedEndingOverall(game) {
  try {
    const ending = makeUnificationEnding(game);
    return Number.isFinite(ending?.overall) ? ending.overall : 0;
  } catch (err) {
    return 0;
  }
}

function shouldFinish(session, game, options) {
  const { maxTurns, byTurn } = finishDeadline(options);
  if (game.turn >= byTurn) return true;
  if (game.turn >= maxTurns - 8) return true;
  if (game.turn < 14) return false;
  // 尚未并入的区域会拉低归附/民生均值，收官前给预期评定留一点余量
  const remaining = Object.values(game.regions).filter((r) => r.ownerId !== game.playerId).length;
  const target = (options.endingTarget ?? 76) + (remaining > 0 ? 2 : 0);
  return projectedEndingOverall(game) >= target;
}

function wouldCompleteByTarget(game, targetId) {
  const rivalsAfter = Object.values(game.polities)
    .filter((p) => p.alive && p.id !== game.playerId && p.id !== targetId).length;
  if (rivalsAfter > 0) return false;
  return Object.values(game.regions)
    .filter((r) => r.ownerId !== game.playerId && r.ownerId !== targetId).length === 0;
}

function wouldCompleteByColony(game, regionId) {
  if (aliveRivals(game).length > 0) return false;
  return Object.values(game.regions)
    .filter((r) => r.ownerId !== game.playerId && r.id !== regionId).length === 0;
}

// ===========================================================================
// 战争：和谈决策 + 是否主动开战
// ===========================================================================

function manageWars(session, game, options) {
  const player = getPlayer(game);
  for (const war of [...game.wars]) {
    if (war.status !== 'active') continue;
    if (war.attackerId !== game.playerId && war.defenderId !== game.playerId) continue;
    const enemyId = war.attackerId === game.playerId ? war.defenderId : war.attackerId;
    const enemy = game.polities[enemyId];
    if (!enemy || !enemy.alive) continue;
    const defending = war.defenderId === game.playerId;
    const campaign = game.projects.find((p) => p.status === 'active' && p.kind === 'war' && p.meta?.warId === war.id);
    const myStr = playerFieldStrength(game, { defending, campaign });
    const enemyStr = aiStrength(game, enemy, { defending: !defending });
    const ratio = myStr / Math.max(1, enemyStr);
    const rounds = war.rounds || 0;
    const score = war.playerScore || 0;

    // 1) 能并吞就并吞（若这是统一前的最后一步，受终局节奏约束）
    const annexBlocked = wouldCompleteByTarget(game, enemyId) && !shouldFinish(session, game, options);
    if (!annexBlocked && checkPeaceTerms(game, war, 'annex').ok) {
      const r = doAction(session, game, { type: 'offerPeace', warId: war.id, terms: 'annex' }, `peace annex ${enemyId}`);
      if (r.ok) continue;
    }
    // 2) 割地：只在打不动或拖久时收下
    if (ratio < 1.06 || rounds >= 8) {
      const valid = validCessionRegions(game, war).sort((a, b) => regionValue(b) - regionValue(a));
      let done = false;
      for (const region of valid) {
        if (!checkPeaceTerms(game, war, 'cession', region.id).ok) continue;
        const r = doAction(session, game, { type: 'offerPeace', warId: war.id, terms: 'cession', regionId: region.id }, `peace cession ${region.id}`);
        if (r.ok) { done = true; break; }
      }
      if (done) continue;
    }
    // 3) 守土却敌：防御战且优势不大/拖久时落袋为安
    if (defending && ratio < 1.15 && checkPeaceTerms(game, war, 'repel').ok) {
      const r = doAction(session, game, { type: 'offerPeace', warId: war.id, terms: 'repel' }, 'peace repel');
      if (r.ok) continue;
    }
    // 4) 索贡：僵持时收钱了事
    if ((ratio < 1.08 || rounds >= 11) && checkPeaceTerms(game, war, 'tribute').ok) {
      const r = doAction(session, game, { type: 'offerPeace', warId: war.id, terms: 'tribute' }, 'peace tribute');
      if (r.ok) continue;
    }
    // 5) 白和止损：劣势或长期僵持
    const wantWhite = ratio < 0.92 || score <= -30 || rounds >= 14 || game.turn >= (options.maxTurns || DEFAULT_MAX_TURNS) - 6;
    if (wantWhite && checkPeaceTerms(game, war, 'white').ok) {
      const r = doAction(session, game, { type: 'offerPeace', warId: war.id, terms: 'white' }, 'peace white');
      if (r.ok) continue;
    }
  }
}

function computeWarTargets(session, game, options) {
  const map = new Map();
  const player = getPlayer(game);
  if (game.wars.some((w) => w.status === 'active' && (w.attackerId === game.playerId || w.defenderId === game.playerId))) return map;
  if (game.projects.some((p) => p.status === 'active' && p.kind === 'war')) return map;
  if (player.troops < 500) return map;
  const myBase = player.troops * playerBaseQuality(game, { defending: false }) * 0.8;
  for (const target of aliveRivals(game)) {
    if (!adjacentPolities(game, game.playerId, target.id)) continue;
    const ratio = myBase / Math.max(1, aiStrength(game, target, { defending: true }));
    let want = false;
    if (options.aggressive) {
      want = ratio >= 1.42;
    } else if (ratio >= 1.9 || (aliveRivals(game).length <= 2 && ratio >= 1.05)) {
      if (ratio < 1.9) {
        // 天下只剩一两个对手时，对方多半已是多区域强权，礼聘难达，终须以军力做最后清算。
        want = true;
      } else {
      // 只有"即使邦交 100 也几乎不可能和平内附"的顽敌才动武
      const probe = getProbe(session, game);
      let possible = false;
      for (const kind of ['accession', 'union']) {
        setProbeRelation(probe, game, target.id, 100);
        const info = acceptanceInfo(probe, target.id, kind, null);
        if (info && info.score >= info.threshold - 2) { possible = true; break; }
      }
      // 若对方即使修到邦交 100 也极难和平并入，或以压倒性军力仍换不来正常邦交，
      // 有耐心的执政官也会选择以战迫和，而不是把国库存成死钱。
      const R = relationOf(game, game.playerId, target.id);
      const hopeless = !possible;
      const forceFaster = (ratio >= 2.2 && R < 55) || (ratio >= 3.0 && R < 85);
      want = hopeless || forceFaster;
      }
    }
    if (want) map.set(target.id, ratio);
  }
  return map;
}

// ===========================================================================
// 调查 / 研习 / 邦交
// ===========================================================================

function memberTagMatches(memberId, tags) {
  const member = memberOf(memberId);
  if (!member) return 0;
  const set = new Set(tags || []);
  return (member.tags || []).filter((t) => set.has(t)).length;
}

function pickInvestigator(game, free, node) {
  let best = null;
  for (const id of free) {
    const matches = memberTagMatches(id, node.tags);
    const done = game.team[id]?.missionsDone || 0;
    const key = matches * 1000 - done;
    if (!best || key > best.key) best = { id, key };
  }
  return best?.id || null;
}

function investigationCandidates(session, game) {
  if (session.cache.nodes) return session.cache.nodes;
  const nodes = [];
  for (const idea of ALL_IDEAS) {
    const st = game.ideas[idea.id];
    if (!st || st.investigated) continue;
    if (game.missions.some((m) => m.type === 'investigate' && m.targetType === 'idea' && m.targetId === idea.id)) continue;
    let value = rawIdeaValue(session, game, idea.id) + ideaGateValue(session, game, idea.id);
    const missing = ideaChecklist(game, idea.id).filter((c) => !c.met).length;
    if (missing <= 1) value += 80;
    else if (missing <= 2) value += 30;
    if ((idea.tier || 1) <= 1) value += 12;
    nodes.push({ targetType: 'idea', targetId: idea.id, name: idea.name, tags: idea.tags || [], value });
  }
  for (const tech of TECHS) {
    const st = game.techs[tech.id];
    if (!st || st.investigated) continue;
    if (game.missions.some((m) => m.type === 'investigate' && m.targetType === 'tech' && m.targetId === tech.id)) continue;
    // 科技的"账面价值"含技术红利，偏虚高；调查顺序上给制度让路（制度是治理与改制的骨架）。
    let value = (rawTechTotalValue(session, game, tech.id) + techStudyGate(session, game, tech.id)) * 0.72;
    const prereqs = tech.prereqs || [];
    const missingPrereq = prereqs.filter((p) => !game.techs[p]?.studied).length;
    if (missingPrereq === 0) value += 60;
    else value -= missingPrereq * 15;
    value -= (tech.studyCost || 0) * 0.8;
    nodes.push({ targetType: 'tech', targetId: tech.id, name: tech.name, tags: tech.tags || [], value });
  }
  nodes.sort((a, b) => b.value - a.value || String(a.targetId).localeCompare(String(b.targetId)));
  session.cache.nodes = nodes;
  return nodes;
}

function canSpendMission(session, game, cost, floor) {
  const player = getPlayer(game);
  if (player.treasury - cost < floor) return false;
  const eco = computeEconomy(game);
  if (eco.net >= 0) return true;
  return player.treasury - cost + 4 * eco.net >= floor - 10;
}

function bestMemberFor(game, targetId, kind) {
  let best = { id: null, score: -Infinity, threshold: Infinity };
  for (const id of Object.keys(game.team)) {
    const info = acceptanceInfo(game, targetId, kind, id);
    if (info && info.score > best.score) best = { id, score: info.score, threshold: info.threshold };
  }
  return best;
}

function minRelationFor(session, game, targetId, kind, memberId, margin) {
  const probe = getProbe(session, game);
  const minR = kind === 'accession' ? 25 : 45;
  const infoAt = (r) => {
    setProbeRelation(probe, game, targetId, r);
    return acceptanceInfo(probe, targetId, kind, memberId);
  };
  const top = infoAt(100);
  if (!top || top.score - top.threshold < margin) return 101;
  let lo = minR;
  let hi = 100;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const info = infoAt(mid);
    if (info && info.score - info.threshold >= margin) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

// 把一个目标修好到"可以内附/议盟"所需的最低保底邦交（含一点回归余量）
function plannedNeededRelation(session, game, targetId) {
  if (session.cache.neededR.has(targetId)) return session.cache.neededR.get(targetId);
  let best = Infinity;
  for (const kind of ['accession', 'union']) {
    const bm = bestMemberFor(game, targetId, kind);
    if (!bm.id) continue;
    const r = minRelationFor(session, game, targetId, kind, bm.id, PLAN_MARGIN);
    if (r < best) best = r;
  }
  let need = Number.isFinite(best) && best <= 100 ? best + 2 : 100;
  need = Math.min(100, need);
  session.cache.neededR.set(targetId, need);
  return need;
}

function planMissions(session, game, options) {
  const teamIds = Object.keys(game.team);
  // 名分/治理容量/合法性会随制度与科技成长；每季重算“需要修到多少邦交”，
  // 否则早期按弱国算出的过高目标会被永久缓存，使使节空耗在已经不需要的修好上。
  session.cache.neededR.clear();
  let free = teamIds.filter((id) => !game.team[id]?.busyMissionId);
  if (!free.length) return;
  const envoyQuota = Math.max(2, Math.round(teamIds.length / 3));
  let busyEnvoys = game.missions.filter((m) => m.type !== 'investigate').length;
  const warTargets = computeWarTargets(session, game, options);

  // ---- 1) 内附 / 议盟：条件已接近或已满足的目标 ----
  const plans = [];
  for (const target of aliveRivals(game)) {
    if (atWarWith(game, target.id) || hasEnvoyTo(game, target.id) || warTargets.has(target.id)) continue;
    if (wouldCompleteByTarget(game, target.id) && !shouldFinish(session, game, options)) continue;
    const R = relationOf(game, game.playerId, target.id);
    let bestPlan = null;
    for (const kind of ['accession', 'union']) {
      const minR = kind === 'accession' ? 25 : 45;
      if (R < minR) continue;
      for (const id of free) {
        const info = acceptanceInfo(game, target.id, kind, id);
        if (!info) continue;
        const margin = info.score - info.threshold;
        if (margin < ACCEPT_MARGIN) continue;
        if (!bestPlan || margin > bestPlan.margin || (margin === bestPlan.margin && kind === 'accession' && bestPlan.kind !== 'accession')) {
          bestPlan = { targetId: target.id, kind, memberId: id, margin, score: info.score };
        }
      }
    }
    if (bestPlan) plans.push(bestPlan);
  }
  plans.sort((a, b) => b.margin - a.margin);
  for (const plan of plans) {
    if (busyEnvoys >= envoyQuota) break;
    if (!free.includes(plan.memberId)) continue;
    if (hasEnvoyTo(game, plan.targetId) || atWarWith(game, plan.targetId)) continue;
    if (!canSpendMission(session, game, MISSION_DEFS[plan.kind].cost, CRITICAL_MISSION_FLOOR)) continue;
    const r = doAction(session, game, { type: 'sendEnvoy', memberId: plan.memberId, targetId: plan.targetId, purpose: plan.kind }, `${plan.kind} ${plan.targetId}`);
    if (r.ok) {
      free = free.filter((id) => id !== plan.memberId);
      busyEnvoys += 1;
    }
  }

  // ---- 2) 危险邦交：被宣战风险高（邦交过低）的目标优先修好 ----
  const needCache = new Map();
  const neededFor = (targetId) => {
    if (!needCache.has(targetId)) needCache.set(targetId, plannedNeededRelation(session, game, targetId));
    return needCache.get(targetId);
  };
  const goodwillTargets = () => aliveRivals(game).filter((t) => {
    if (atWarWith(game, t.id) || hasEnvoyTo(game, t.id) || warTargets.has(t.id)) return false;
    const R = relationOf(game, game.playerId, t.id);
    return R < 100 && R < neededFor(t.id);
  });

  const sendGoodwill = (target, floor) => {
    if (!free.length) return false;
    if (!canSpendMission(session, game, MISSION_DEFS.goodwill.cost, floor)) return false;
    let best = null;
    for (const id of free) {
      const gain = goodwillGain(game, id, target.id).gain;
      const done = game.team[id]?.missionsDone || 0;
      const key = gain * 1000 - done;
      if (!best || key > best.key) best = { id, key };
    }
    if (!best) return false;
    const r = doAction(session, game, { type: 'sendEnvoy', memberId: best.id, targetId: target.id, purpose: 'goodwill' }, `goodwill ${target.id}`);
    if (!r.ok) return false;
    free = free.filter((id) => id !== best.id);
    return true;
  };

  const atRisk = () => goodwillTargets()
    .filter((t) => relationOf(game, game.playerId, t.id) < AT_RISK_RELATION)
    .sort((a, b) => relationOf(game, game.playerId, a.id) - relationOf(game, game.playerId, b.id));

  for (const target of atRisk()) {
    if (!free.length || busyEnvoys >= envoyQuota) break;
    if (sendGoodwill(target, CRITICAL_MISSION_FLOOR)) busyEnvoys += 1;
  }

  // ---- 3) 调查：空闲幕僚优先调查尚未调查的节点（按价值排序，按专长匹配分配） ----
  const reservedForEnvoy = Math.max(0, Math.min(envoyQuota - busyEnvoys, goodwillTargets().length));
  let nodes = investigationCandidates(session, game);
  let nodeIdx = 0;
  while (free.length > reservedForEnvoy && nodeIdx < nodes.length) {
    const node = nodes[nodeIdx];
    nodeIdx += 1;
    if (node.targetType === 'idea' ? game.ideas[node.targetId]?.investigated : game.techs[node.targetId]?.investigated) continue;
    if (!canSpendMission(session, game, MISSION_DEFS.investigate.cost, OPTIONAL_MISSION_FLOOR)) break;
    const memberId = pickInvestigator(game, free, node);
    if (!memberId) break;
    const r = doAction(session, game, { type: 'startInvestigation', memberId, targetType: node.targetType, targetId: node.targetId }, `${node.targetType} ${node.targetId}`);
    if (r.ok) free = free.filter((id) => id !== memberId);
    else session.failedKeys.add(`investigate:${node.targetType}:${node.targetId}`);
  }

  // ---- 4) 修好：把其余目标逐步修到可内附/议盟的邦交 ----
  const remaining = goodwillTargets()
    .map((t) => ({ t, gap: neededFor(t.id) - relationOf(game, game.playerId, t.id) }))
    .sort((a, b) => a.gap - b.gap);
  for (const { t } of remaining) {
    if (!free.length || busyEnvoys >= envoyQuota) break;
    if (sendGoodwill(t, OPTIONAL_MISSION_FLOOR)) busyEnvoys += 1;
  }
}

// ===========================================================================
// 研习：学识够、前置已研习就研习（不让学识闲置）
// ===========================================================================

function studyPriority(session, game, tech) {
  return rawTechTotalValue(session, game, tech.id) + techStudyGate(session, game, tech.id) - (tech.studyCost || 0) * 0.3;
}

function manageStudies(session, game) {
  for (let guard = 0; guard < 400; guard += 1) {
    const cands = [];
    for (const tech of TECHS) {
      const st = game.techs[tech.id];
      if (!st || !st.investigated || st.studied) continue;
      if (studyBlockers(game, tech.id).length) continue; // 已含学识与前置检查
      cands.push({ tech, value: studyPriority(session, game, tech) });
    }
    if (!cands.length) break;
    cands.sort((a, b) => b.value - a.value);
    const pick = cands[0];
    const r = doAction(session, game, { type: 'studyTech', techId: pick.tech.id }, `study ${pick.tech.id}`);
    if (!r.ok) break; // 理论上不会失败；失败即停，避免死循环
  }
}

// ===========================================================================
// 官署项目：候选、可负担性、暂撤、立项循环
// ===========================================================================

// 常设官署会永久增加每季开支：以"结构性净收入"（剔除临时项目支出）判断能否长期承担
function structuralNetOf(eco) {
  return eco.net + eco.expenses.projects;
}

function canCarryStandingCost(game, costPerTurn) {
  const eco = computeEconomy(game);
  const T = getPlayer(game).treasury;
  const netAfter = structuralNetOf(eco) - costPerTurn;
  if (netAfter >= 0.5) return true;
  return T >= 160 && netAfter >= -4;
}

function isAffordable(session, game, c) {
  const player = getPlayer(game);
  const eco = computeEconomy(game);
  const T = player.treasury;
  const cost = c.costPerTurn || 0;
  const upfront = c.upfront || 0;
  if (T - upfront < cost + 8) return false;
  const netAfter = eco.net - cost;
  if (netAfter >= 0) return true;
  const horizon = Math.max(3, Math.min(12, c.turns || 5));
  return T - upfront + horizon * netAfter >= 12;
}

function buildCandidates(session, game, options) {
  const out = [];
  const player = getPlayer(game);
  const rt = rtOf(session, game);
  const formCur = formValue(session, game, player.form);
  // 府库越富，越愿意为"略亏但有用"的项目/制度花钱（避免抱着几千金库不发展）
  const relax = clampNum((player.treasury - 150) / 10, 0, 70);
  const add = (c) => { if (c && Number.isFinite(c.value)) out.push(c); };

  // ---- 征伐官署（已有战事却没有官署主持 → 最高优先级） ----
  for (const war of game.wars) {
    if (war.status !== 'active') continue;
    if (war.attackerId !== game.playerId && war.defenderId !== game.playerId) continue;
    if (game.projects.some((p) => p.status === 'active' && p.kind === 'war' && p.meta?.warId === war.id)) continue;
    const enemyId = war.attackerId === game.playerId ? war.defenderId : war.attackerId;
    const org = bestOrg(session, game, warSpec(game, { difficulty: 2 }), 'war');
    if (!org) continue;
    add({
      kind: 'campaign', key: `campaign:${war.id}`, label: `征伐官署·${game.polities[enemyId]?.name || enemyId}`,
      value: 5000, costPerTurn: org.forecast.costPerTurn, turns: 1, needsSlot: true,
      start: () => doAction(session, game, { type: 'launchCampaign', warId: war.id, selection: org.selection, structure: org.structure }, `campaign ${war.id}`),
    });
  }

  // ---- 主动开战（默认只打"无法和平吸收的顽敌"；--aggressive 时能打就打） ----
  const warTargets = computeWarTargets(session, game, options);
  if (warTargets.size && player.troops >= 500) {
    const org = bestOrg(session, game, warSpec(game, { difficulty: 2 }), 'war');
    if (org && org.forecast.estimate >= 58) {
      for (const target of aliveRivals(game)) {
        if (!warTargets.has(target.id)) continue;
        const ratio = warTargets.get(target.id) || 1;
        add({
          kind: 'declareWar', key: `declareWar:${target.id}`, label: `宣战·${target.name}`,
          value: 1500 + Math.min(300, 300 / Math.max(0.5, ratio)), costPerTurn: org.forecast.costPerTurn, turns: 1, needsSlot: true,
          start: () => doAction(session, game, { type: 'declareWar', targetId: target.id, aim: 'annex', selection: org.selection, structure: org.structure }, `declareWar ${target.id}`),
        });
      }
    }
  }

  // ---- 拓殖：尚未归属的边地 ----
  for (const region of Object.values(game.regions)) {
    if (!region.colony || region.ownerId) continue;
    if (game.projects.some((p) => p.status === 'active' && p.kind === 'colony' && p.targetId === region.id)) continue;
    if (colonizationBlockers(game, region.id).length) continue;
    if (wouldCompleteByColony(game, region.id) && !shouldFinish(session, game, options)) continue;
    const org = bestOrg(session, game, colonySpec(region), 'colony');
    if (!org || org.forecast.estimate < 60) continue;
    const f = org.forecast;
    const upfront = colonyUpfront(region, f);
    const value = 300 + Math.min(80, (region.pop || 0) * 6) - f.costPerTurn * COST_WEIGHT * 0.5;
    add({
      kind: 'colony', key: `colony:${region.id}`, label: `拓殖·${region.name}`, value,
      costPerTurn: f.costPerTurn, turns: f.turnsEstimate, upfront, needsSlot: true,
      start: () => doAction(session, game, { type: 'startColony', regionId: region.id, selection: org.selection, structure: org.structure }, `colony ${region.id}`),
    });
  }

  // ---- 设治：新附之地 / 秩序崩坏之地 ----
  for (const region of playerRegions(game)) {
    if (game.projects.some((p) => p.status === 'active' && p.kind === 'integrate' && p.targetId === region.id)) continue;
    if (region.belonging >= 96 && region.autonomy <= 4 && region.order >= 88) continue;
    const need = (region.autonomy > 28 ? 2 : 0) + (region.belonging < 58 ? 1 : 0) + (region.order < 52 ? 1 : 0) + (region.rebellion ? 2 : 0);
    if (!need) continue;
    const org = bestOrg(session, game, integrateSpec(region.id), 'integrate');
    if (!org || org.forecast.estimate < 60) continue;
    const f = org.forecast;
    // 设治同时抬高归附/秩序、压低自治（直接增税），对终局评定与财政都重要
    const value = 130 + (region.autonomy > 28 ? 85 : 0) + (region.belonging < 58 ? 55 : 0)
      + (region.order < 52 ? 25 : 0) + (region.rebellion ? 100 : 0) + (region.pop || 0) * 2 - f.costPerTurn * COST_WEIGHT;
    add({
      kind: 'integrate', key: `integrate:${region.id}`, label: `设治·${region.name}`, value,
      costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
      start: () => doAction(session, game, { type: 'startIntegration', regionId: region.id, selection: org.selection, structure: org.structure }, `integrate ${region.id}`),
    });
  }

  // ---- 改制：只在目标国体明显更好时 ----
  if (!game.projects.some((p) => p.status === 'active' && p.kind === 'reform')
    && game.turn >= (player.reformCooldownUntil || 0)) {
    let bestForm = null;
    for (const form of Object.values(POLITY_FORMS)) {
      if (!form || form.id === player.form) continue;
      if (formBlockers(game, form.id).length) continue;
      const fv = formValue(session, game, form.id);
      if (!bestForm || fv > bestForm.value) bestForm = { id: form.id, value: fv };
    }
    if (bestForm && bestForm.value > formCur + 30) {
      const org = bestOrg(session, game, reformSpec(), 'reform');
      if (org && org.forecast.estimate >= 62) {
        const f = org.forecast;
        const value = bestForm.value - formCur - f.costPerTurn * COST_WEIGHT;
        add({
          kind: 'reform', key: `reform:${bestForm.id}`, label: `改制·${POLITY_FORMS[bestForm.id].name}`, value,
          costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
          start: () => doAction(session, game, { type: 'startReform', formId: bestForm.id, selection: org.selection, structure: org.structure }, `reform ${bestForm.id}`),
        });
      }
    }
  }

  // ---- 科技转化 / 推广 ----
  for (const tech of TECHS) {
    const st = game.techs[tech.id];
    if (!st || !st.studied) continue;
    const cv = effectsValue(tech.effects?.convert, 0.8, rt);
    const dv = effectsValue(tech.effects?.diffuse, 0.8, rt);
    if (st.conversion.status === 'none') {
      if (game.projects.some((p) => p.status === 'active' && p.kind === 'convert' && p.targetId === tech.id)) continue;
      if (conversionBlockers(game, tech.id).length) continue;
      const org = bestOrg(session, game, techSpec(tech, 'convert'), 'convert');
      if (!org || org.forecast.estimate < 60) continue;
      const f = org.forecast;
      const regionGate = regionTechGate(game, tech.id);
      const value = cv + 0.8 * dv + regionGate - f.costPerTurn * COST_WEIGHT;
      if (value < 15 - relax) continue;
      add({
        kind: 'convert', key: `convert:${tech.id}`, label: `转化·${tech.name}`, value,
        costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
        start: () => doAction(session, game, { type: 'startConversion', techId: tech.id, selection: org.selection, structure: org.structure }, `convert ${tech.id}`),
      });
    } else if (st.conversion.status === 'done' && st.diffusion.status === 'none') {
      if (game.projects.some((p) => p.status === 'active' && p.kind === 'diffuse' && p.targetId === tech.id)) continue;
      if (diffusionBlockers(game, tech.id).length) continue;
      const org = bestOrg(session, game, techSpec(tech, 'diffuse'), 'diffuse');
      if (!org || org.forecast.estimate < 60) continue;
      const f = org.forecast;
      const value = dv - f.costPerTurn * COST_WEIGHT;
      if (value < 12 - relax) continue;
      add({
        kind: 'diffuse', key: `diffuse:${tech.id}`, label: `推广·${tech.name}`, value,
        costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
        start: () => doAction(session, game, { type: 'startDiffusion', techId: tech.id, selection: org.selection, structure: org.structure }, `diffuse ${tech.id}`),
      });
    }
  }

  // ---- 方略 / 文教 ----
  for (const idea of ALL_IDEAS) {
    const st = game.ideas[idea.id];
    if (!st || !st.investigated) continue;
    if (game.projects.some((p) => p.status === 'active' && p.kind === 'policy' && p.targetId === idea.id)) continue;
    const raw = rawIdeaValue(session, game, idea.id);
    const gate = ideaGateValue(session, game, idea.id);

    if (st.status === 'available') {
      if (ideaBlockers(game, idea.id).length) continue;
      const org = bestOrg(session, game, ideaSpec(idea, { redo: false }), 'policy');
      if (!org || org.forecast.estimate < MIN_ESTIMATE) continue;
      const f = org.forecast;
      if (!canCarryStandingCost(game, f.costPerTurn)) continue; // 不背上养不起的常设官署
      const value = raw + gate - f.costPerTurn * COST_WEIGHT;
      if (value < 8 - relax) continue;
      add({
        kind: 'policy', key: `idea:${idea.id}`, label: `定策·${idea.name}`, value,
        costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
        start: () => doAction(session, game, { type: 'enactIdea', ideaId: idea.id, selection: org.selection, structure: org.structure }, `enact ${idea.id}`),
      });
    } else if (st.status === 'suspended') {
      if (game.turn < (session.suspendCooldown.get(idea.id) || 0)) continue;
      if (ideaBlockers(game, idea.id).length) continue;
      const org = bestOrg(session, game, ideaSpec(idea, { redo: true }), 'policy');
      if (!org || org.forecast.estimate < MIN_ESTIMATE) continue;
      const f = org.forecast;
      if (!canCarryStandingCost(game, f.costPerTurn)) continue;
      const value = raw + gate - f.costPerTurn * COST_WEIGHT - 10;
      if (value < 15 - relax) continue;
      add({
        kind: 'redo', key: `redo:${idea.id}`, label: `复行·${idea.name}`, value,
        costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: true,
        start: () => doAction(session, game, { type: 'redoIdea', ideaId: idea.id, selection: org.selection, structure: org.structure }, `redo ${idea.id}`),
      });
    } else if (st.status === 'astray') {
      const org = bestOrg(session, game, ideaSpec(idea, { redo: true }), 'policy');
      if (!org || org.forecast.estimate < 66) continue;
      if (org.forecast.estimate < (st.score || 0) + 6) continue;
      const f = org.forecast;
      const value = 45 + (raw + gate) * 0.5 - f.costPerTurn * COST_WEIGHT;
      if (value < 20 - relax) continue;
      add({
        kind: 'redo-astray', key: `redo-astray:${idea.id}`, label: `重议·${idea.name}`, value,
        costPerTurn: f.costPerTurn, turns: f.turnsEstimate, needsSlot: false,
        start: () => doAction(session, game, { type: 'redoIdea', ideaId: idea.id, selection: org.selection, structure: org.structure }, `redo astray ${idea.id}`),
      });
    }
  }

  out.sort((a, b) => b.value - a.value || String(a.key).localeCompare(String(b.key)));
  return out;
}

function pickSuspendVictim(session, game, best) {
  const max = getMaxCapacity(game);
  const used = getCapacityUsed(game);
  const activeProjectCount = game.projects.filter((p) => p.status === 'active' && p.kind !== 'war').length;
  // 原则："先完成再做新项目"——已有项目在办、只是想让更多项目并行时，不撤并常设官署。
  // 只有：①战事征伐/宣战这类紧急项目；②容量全被常设官署占满（没有项目在办）；
  // ③财政濒危（pruneStanding 另行处理）时才暂撤制度。
  const urgent = best.kind === 'campaign' || best.kind === 'declareWar';
  if (!urgent && activeProjectCount > 0) return null;

  const standing = [];
  for (const idea of ALL_IDEAS) {
    const st = game.ideas[idea.id];
    if (!st || (st.status !== 'active' && st.status !== 'astray')) continue;
    const cap = st.status === 'active' ? (idea.effects?.capacity || 0) : 0;
    if (used - 1 + 1 > max - cap) continue; // 暂撤后必须还能容下新项目
    standing.push({
      id: idea.id,
      value: standingIdeaValue(session, game, idea, st),
      astray: st.status === 'astray',
      completedTurn: st.completedTurn || 0,
    });
  }
  if (!standing.length) return null;
  standing.sort((a, b) => a.value - b.value);
  const cand = standing[0];
  let need;
  if (urgent) need = 0;
  else if (cand.astray) need = SUSPEND_ASTRAY_GAP;
  else if (game.turn - cand.completedTurn < SUSPEND_RECENT_TURNS) need = SUSPEND_RECENT_GAP;
  else need = SUSPEND_STALE_GAP;
  if (best.value - cand.value < need) return null;
  return cand;
}

function pruneStanding(session, game) {
  // 财政吃紧时，主动暂撤性价比最低的制度（保命；被暂撤的制度日后可重议复行）。
  // 注意只看"结构性净收入"（剔除临时在办项目）：项目导致的暂时赤字不动常设官署。
  for (let guard = 0; guard < 4; guard += 1) {
    const eco = computeEconomy(game);
    const player = getPlayer(game);
    const structural = structuralNetOf(eco);
    if (structural >= 0 && player.treasury >= 20) break;
    if (structural >= 1 && player.treasury >= 8) break;
    const standing = [];
    for (const idea of ALL_IDEAS) {
      const st = game.ideas[idea.id];
      if (!st || (st.status !== 'active' && st.status !== 'astray')) continue;
      standing.push({ id: idea.id, value: standingIdeaValue(session, game, idea, st), astray: st.status === 'astray' });
    }
    standing.sort((a, b) => a.value - b.value);
    const limit = structural < -3 ? 160 : 80;
    const victim = standing.find((x) => x.value < limit);
    if (!victim) break;
    const r = doAction(session, game, { type: 'suspendIdea', ideaId: victim.id }, `prune suspend ${victim.id}`);
    if (!r.ok) break;
    session.suspendCooldown.set(victim.id, game.turn + 6);
    session.cache.org.clear();
    session.cache.standing.clear();
    session.cache.form.clear();
  }
}

function runProjects(session, game, options) {
  for (let iter = 0; iter < 30 && game.phase === 'playing'; iter += 1) {
    const cands = buildCandidates(session, game, options)
      .filter((c) => !session.failedKeys.has(c.key));

    // 不占新格的重议（走样制度原地重议）先行
    let didInPlace = false;
    for (const c of cands) {
      if (c.needsSlot !== false) continue;
      if (!isAffordable(session, game, c)) continue;
      const r = c.start();
      if (r.ok) { didInPlace = true; break; }
      session.failedKeys.add(c.key);
    }
    if (didInPlace) continue;

    const slotCands = cands.filter((c) => c.needsSlot !== false);
    if (!slotCands.length) break;

    let best = null;
    for (const c of slotCands) {
      if (isAffordable(session, game, c)) { best = c; break; }
    }
    if (!best) break;

    const max = getMaxCapacity(game);
    const used = getCapacityUsed(game);
    if (used + 1 <= max) {
      const r = best.start();
      if (r.ok) continue;
      session.failedKeys.add(best.key);
      continue;
    }

    const victim = pickSuspendVictim(session, game, best);
    if (victim) {
      const r = doAction(session, game, { type: 'suspendIdea', ideaId: victim.id }, `suspend ${victim.id}`);
      if (r.ok) {
        session.suspendCooldown.set(victim.id, game.turn + 10); // 刚被让位撤下的制度，10 季内不立即重议复行
        session.cache.org.clear(); // 制度变更会改变预演情境
        session.cache.standing.clear();
        session.cache.form.clear();
        continue;
      }
      session.failedKeys.add(`suspend:${victim.id}`);
    }
    break;
  }
}

// ===========================================================================
// 单季行动
// ===========================================================================

function takeTurnActions(session, game, options) {
  resetTurnCache(session);
  manageTax(session, game);
  manageArmy(session, game, options);
  manageWars(session, game, options);
  manageStudies(session, game);
  pruneStanding(session, game);
  runProjects(session, game, options);
  planMissions(session, game, options);
}

function inspectReport(session, game, report) {
  if (!report?.sections) return;
  for (const section of report.sections) {
    for (const line of section.lines || []) {
      const t = String(line?.text || '');
      if (t.includes('府库亏空')) session.insolvencyQuarters += 1;
      if (t.includes('仓廪不足')) session.famineQuartersSeen += 1;
      if (t.includes('走样了')) session.astrayCompletions += 1;
      if (t.includes('民变蜂起')) session.rebellionsStarted += 1;
      if (/走样了|民变|府库亏空|饥荒|内附|盟誓合并|并吞|罢兵|改土|改制告成|改制走样|技术转化完成|技术推广完成|拒绝/.test(t)) {
        logLine(session, `  [T${game.turn}·奏报] ${t}`);
      }
    }
  }
}

function countDevelopment(game) {
  let n = 0;
  for (const idea of ALL_IDEAS) if (game.ideas[idea.id]?.status === 'active') n += 1;
  for (const tech of TECHS) if (game.techs[tech.id]?.diffusion.status === 'done') n += 1;
  return n;
}

function trackProgress(session, game) {
  const count = playerRegions(game).length;
  if (count > session.lastRegionCount) {
    session.lastRegionCount = count;
    session.lastExpandTurn = game.turn;
  }
  const dev = countDevelopment(game);
  if (dev > session.lastDevCount) {
    session.lastDevCount = dev;
    session.lastDevTurn = game.turn;
  }
}

function playGame(game, options, session) {
  session.lastRegionCount = playerRegions(game).length;
  const { maxTurns } = finishDeadline(options);
  while (game.phase === 'playing' && game.turn <= maxTurns) {
    if (canDeclareEnding(game)) {
      const r = doAction(session, game, { type: 'declareEnding' }, 'declareEnding');
      if (r.ok) break;
    }
    session.lastPlayedTurn = game.turn;
    try {
      takeTurnActions(session, game, options);
    } catch (err) {
      // 策略内部异常不应让脚本崩溃：记录并继续结束本季
      session.failures.push({ turn: game.turn, type: 'strategy', error: String(err?.message || err), label: 'takeTurnActions' });
      logLine(session, `  [T${game.turn}] !! 策略异常：${err?.stack || err}`);
    }
    if (game.phase !== 'playing') break;
    if (game.turn >= maxTurns) break;
    let report = null;
    try {
      session.endTurnCalls += 1;
      const res = endTurn(game);
      if (!res || !res.ok) {
        session.endTurnErrors.push({ turn: game.turn, error: res?.error || 'endTurn 返回失败' });
        break;
      }
      report = res.report;
    } catch (err) {
      session.endTurnErrors.push({ turn: game.turn, error: String(err?.stack || err) });
      break;
    }
    inspectReport(session, game, report);
    trackProgress(session, game);
  }
}

// ===========================================================================
// 结果整理
// ===========================================================================

function findNonFinite(value, base = '', out = [], seen = new WeakSet(), depth = 0) {
  if (out.length >= 6 || depth > 9) return out;
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) out.push(base || '(root)');
    return out;
  }
  if (!value || typeof value !== 'object') return out;
  if (seen.has(value)) return out;
  seen.add(value);
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) findNonFinite(value[i], `${base}[${i}]`, out, seen, depth + 1);
  } else {
    for (const [k, v] of Object.entries(value)) findNonFinite(v, base ? `${base}.${k}` : k, out, seen, depth + 1);
  }
  return out;
}

function tallyPush(bucket, key) {
  if (!key) return;
  bucket[key] = (bucket[key] || 0) + 1;
}

function buildResult(game, seed, options, session, fatalError, durationMs) {
  const player = getPlayer(game);
  const regions = playerRegions(game);
  const allRegions = Object.values(game.regions);

  let investigatedIdeas = 0;
  let investigatedTechs = 0;
  let activeIdeas = 0;
  let astrayIdeas = 0;
  let suspendedIdeas = 0;
  let enactedIdeas = 0;
  let studiedTechs = 0;
  let convertedTechs = 0;
  let diffusedTechs = 0;
  for (const idea of ALL_IDEAS) {
    const st = game.ideas[idea.id];
    if (!st) continue;
    if (st.investigated) investigatedIdeas += 1;
    if (st.status === 'active') activeIdeas += 1;
    else if (st.status === 'astray') astrayIdeas += 1;
    else if (st.status === 'suspended') suspendedIdeas += 1;
    if (st.enactedOnce) enactedIdeas += 1;
  }
  for (const tech of TECHS) {
    const st = game.techs[tech.id];
    if (!st) continue;
    if (st.investigated) investigatedTechs += 1;
    if (st.studied) studiedTechs += 1;
    if (st.conversion.status === 'done') convertedTechs += 1;
    if (st.diffusion.status === 'done') diffusedTechs += 1;
  }

  const ending = game.ending || null;
  let outcome = 'unfinished';
  if (game.phase === 'ended' && ending?.kind === 'unification') outcome = 'unification';
  else if (game.phase === 'ended' && ending?.kind === 'defeat') outcome = 'defeat';

  const { maxTurns } = finishDeadline(options);
  const turns = outcome === 'unfinished' && game.phase === 'playing'
    ? Math.min(game.turn, maxTurns) : game.turn;

  let failureReason = null;
  if (outcome === 'defeat') failureReason = ending?.reason || 'defeat';
  else if (outcome === 'unfinished') failureReason = fatalError ? 'error' : (session.endTurnErrors.length ? 'end_turn_error' : 'turn_limit');

  const warnings = [];
  const addWarning = (code, detail) => warnings.push(detail === undefined ? code : `${code}:${detail}`);

  const nonFinite = findNonFinite(game);
  if (nonFinite.length) addWarning('nonfinite', nonFinite.join(','));
  if (fatalError) addWarning('fatal_error', String(fatalError).split('\n')[0].slice(0, 160));
  if (session.endTurnErrors.length) addWarning('end_turn_error', session.endTurnErrors[0].error.split('\n')[0].slice(0, 160));
  if (outcome === 'defeat') addWarning('defeat', `${ending?.reason || 'defeat'}@T${turns}`);
  if (outcome === 'unfinished') addWarning('turn_limit', getEndingBlockers(game).join('|').slice(0, 120));
  const idleTurns = turns - Math.max(session.lastExpandTurn, session.lastDevTurn);
  if (outcome !== 'unification' && outcome !== 'defeat' && idleTurns >= 45) addWarning('stagnation', `${idleTurns}季无扩张且无新制度`);
  if (outcome === 'unification' && idleTurns >= 60) addWarning('late_stagnation', `${idleTurns}季仅消化未扩张`);
  const famineQuarters = game.stats?.famineQuarters || 0;
  if (famineQuarters > 0) addWarning('famine', `${famineQuarters}季`);
  if (session.insolvencyQuarters > 0) addWarning('insolvency', `${session.insolvencyQuarters}季`);
  if (session.astrayCompletions >= 2) addWarning('astray', `${session.astrayCompletions}次`);
  if (session.rebellionsStarted > 0) addWarning('rebellion', `${session.rebellionsStarted}处`);
  if (session.failures.length >= 8) addWarning('action_failures', `${session.failures.length}次`);
  if (player.legitimacy < 30) addWarning('low_legitimacy', String(r1(player.legitimacy)));
  const avgRegion = playerAverageRegion(game);
  if (avgRegion.order < 35) addWarning('low_order', String(r1(avgRegion.order)));
  if (player.treasury <= 0) addWarning('empty_treasury', '0');

  const failByType = {};
  for (const f of session.failures) failByType[f.type] = (failByType[f.type] || 0) + 1;
  const failSamples = [];
  const seenFail = new Set();
  for (const f of session.failures) {
    const k = `${f.type}|${f.error}`;
    if (seenFail.has(k)) continue;
    seenFail.add(k);
    failSamples.push({ turn: f.turn, type: f.type, error: f.error });
    if (failSamples.length >= 8) break;
  }

  return {
    seed: String(seed),
    turns,
    year: game.year,
    season: seasonName(game.season),
    outcome,
    endingTitle: ending ? `${ending.grade || ''}·${ending.title || ''}`.replace(/^·/, '') : null,
    endingGrade: ending?.grade ?? null,
    endingName: ending?.title ?? null,
    overall: ending && typeof ending.overall === 'number' ? ending.overall : null,
    scores: ending?.scores || null,
    playerForm: player.form,
    regions: regions.length,
    regionsTotal: allRegions.length,
    aliveRivals: aliveRivals(game).length,
    legitimacy: r1(player.legitimacy),
    cohesion: r1(playerCohesion(game)),
    treasury: r1(player.treasury),
    knowledge: r1(player.knowledge),
    grain: r1(player.grain),
    troops: player.troops,
    taxRate: player.taxRate ?? 1,
    avgRegionOrder: r1(avgRegion.order),
    avgRegionBelonging: r1(avgRegion.belonging),
    investigated: investigatedIdeas + investigatedTechs,
    investigatedIdeas,
    investigatedTechs,
    ideasTotal: ALL_IDEAS.length,
    techsTotal: TECHS.length,
    activeIdeas,
    astrayIdeas,
    suspendedIdeas,
    enactedIdeas,
    studiedTechs,
    techsConverted: convertedTechs,
    techsDiffused: diffusedTechs,
    missionsCompleted: game.stats?.missionsCompleted || 0,
    warsStarted: game.stats?.warsStarted || 0,
    defensiveWars: game.stats?.defensiveWars || 0,
    aggressiveWarsWon: game.stats?.aggressiveWarsWon || 0,
    defensiveWarsWon: game.stats?.defensiveWarsWon || 0,
    reformsCompleted: game.stats?.reformsCompleted || 0,
    regionsGained: game.stats?.regionsGained || 0,
    famineQuarters,
    insolvencyQuarters: session.insolvencyQuarters,
    rebellions: session.rebellionsStarted,
    astrayCompletions: session.astrayCompletions,
    casualties: Math.round(game.stats?.casualties || 0),
    failureReason,
    blockers: outcome === 'unfinished' ? getEndingBlockers(game) : [],
    warnings,
    actionFailures: {
      count: session.failures.length,
      byType: failByType,
      samples: failSamples,
    },
    endTurnCalls: session.endTurnCalls,
    durationMs,
  };
}

// ===========================================================================
// 对外接口：对现有存档/状态继续跑参考策略
// ===========================================================================

export function normalizeOptions(options = {}) {
  return {
    seeds: (options.seeds || DEFAULT_SEEDS).map(String),
    maxTurns: Math.max(1, Number(options.maxTurns) || DEFAULT_MAX_TURNS),
    json: Boolean(options.json),
    verbose: Boolean(options.verbose),
    aggressive: Boolean(options.aggressive),
    endingTarget: options.endingTarget ?? null,
    finishByTurn: options.finishByTurn ?? null,
    onLog: typeof options.onLog === 'function' ? options.onLog : null,
    log: options.log || null,
  };
}

/** 在给定的 game 上（只通过 applyAction/endTurn）运行参考策略，返回本局结果记录。 */
export function runReferenceStrategy(game, options = {}) {
  const opts = normalizeOptions(options);
  const session = createSession(opts);
  if (options.log) session.onLog = (line) => options.log(line);
  let fatalError = null;
  const started = Date.now();
  try {
    playGame(game, opts, session);
  } catch (err) {
    fatalError = String(err?.stack || err);
  }
  return buildResult(game, game.seed ?? '', opts, session, fatalError, Date.now() - started);
}

/** 用指定种子开新局并运行参考策略。 */
export function runSeed(seed, options = {}) {
  const opts = normalizeOptions(options);
  let game;
  try {
    game = createInitialState({ seed: String(seed) });
  } catch (err) {
    // 极端情况下创建失败也要返回结果，不让批跑崩溃
    const session = createSession(opts);
    session.fatalError = String(err?.stack || err);
    const fakeGame = { phase: 'playing', turn: 0, year: 0, season: 0, regions: {}, polities: {}, ideas: {}, techs: {}, team: {}, wars: [], projects: [], stats: {}, unlocks: { selections: [], structures: [] } };
    return buildResult(fakeGame, String(seed), opts, session, session.fatalError, 0);
  }
  const session = createSession(opts);
  let fatalError = null;
  const started = Date.now();
  try {
    playGame(game, opts, session);
  } catch (err) {
    fatalError = String(err?.stack || err);
  }
  return buildResult(game, String(seed), opts, session, fatalError, Date.now() - started);
}

/**
 * 诊断：给出"待调查节点"的主观优先级明细，方便平衡调参（只读，不改变存档）。
 * 返回 { ideas:[{id, raw, gate, dependents, ready}], techs:[{id, raw, gate, prereqMissing}] }，均按优先级降序。
 */
export function explainPriorities(game) {
  const session = createSession({});
  resetTurnCache(session);
  const ideas = ALL_IDEAS.filter((i) => game.ideas[i.id] && !game.ideas[i.id].investigated).map((i) => {
    const missing = ideaChecklist(game, i.id).filter((c) => !c.met).length;
    return {
      id: i.id, name: i.name,
      raw: Math.round(rawIdeaValue(session, game, i.id)),
      gate: Math.round(ideaGateValue(session, game, i.id)),
      dependents: transitiveIdeaDependents(i.id).size,
      ready: missing <= 1,
    };
  }).sort((a, b) => (b.raw + b.gate) - (a.raw + a.gate));
  const techs = TECHS.filter((t) => game.techs[t.id] && !game.techs[t.id].investigated).map((t) => ({
    id: t.id, name: t.name,
    raw: Math.round(rawTechTotalValue(session, game, t.id)),
    gate: Math.round(techStudyGate(session, game, t.id)),
    prereqMissing: (t.prereqs || []).filter((p) => !game.techs[p]?.studied).length,
  })).sort((a, b) => (b.raw + b.gate) - (a.raw + a.gate));
  return { ideas, techs };
}

export function contentInfo() {
  return {
    ideas: ALL_IDEAS.length,
    policies: ALL_IDEAS.filter((i) => i.tree === 'policy').length,
    culture: ALL_IDEAS.filter((i) => i.tree === 'culture').length,
    techs: TECHS.length,
    regions: REGIONS.length,
    polities: INITIAL_POLITIES.length,
    forms: Object.keys(POLITY_FORMS).length,
    selections: Object.keys(SELECTION_METHODS).length,
    structures: Object.keys(STRUCTURES).length,
  };
}

// ===========================================================================
// 汇总
// ===========================================================================

export function summarize(results, options = {}) {
  const total = results.length;
  const unified = results.filter((r) => r.outcome === 'unification');
  const defeated = results.filter((r) => r.outcome === 'defeat');
  const unfinished = results.filter((r) => r.outcome === 'unfinished');
  const failureReasons = {};
  const warningCounts = {};
  const actionFailureTypes = {};
  for (const r of results) {
    const key = r.outcome === 'unification' ? null : (r.failureReason || r.outcome);
    tallyPush(failureReasons, key);
    for (const w of r.warnings || []) tallyPush(warningCounts, String(w).split(':')[0]);
    for (const [t, n] of Object.entries(r.actionFailures?.byType || {})) {
      actionFailureTypes[t] = (actionFailureTypes[t] || 0) + n;
    }
  }
  const nums = (key, list = results) => list.map((r) => r[key]).filter((v) => typeof v === 'number' && Number.isFinite(v));
  return {
    games: total,
    unified: unified.length,
    defeated: defeated.length,
    unfinished: unfinished.length,
    winRate: total ? Math.round((unified.length / total) * 1000) / 1000 : 0,
    avgTurnsUnified: avgOrNull(nums('turns', unified)),
    avgTurnsAll: avgOrNull(nums('turns')),
    minTurnsUnified: unified.length ? Math.min(...nums('turns', unified)) : null,
    maxTurnsUnified: unified.length ? Math.max(...nums('turns', unified)) : null,
    avgOverallUnified: avgOrNull(nums('overall', unified)),
    failureReasons,
    warnings: warningCounts,
    actionFailureTypes,
    averages: {
      regions: avgOrNull(nums('regions')),
      regionsTotal: results.length ? results[0].regionsTotal : null,
      legitimacy: avgOrNull(nums('legitimacy')),
      cohesion: avgOrNull(nums('cohesion')),
      treasury: avgOrNull(nums('treasury')),
      knowledge: avgOrNull(nums('knowledge')),
      troops: avgOrNull(nums('troops')),
      investigated: avgOrNull(nums('investigated')),
      investigatedIdeas: avgOrNull(nums('investigatedIdeas')),
      investigatedTechs: avgOrNull(nums('investigatedTechs')),
      activeIdeas: avgOrNull(nums('activeIdeas')),
      astrayIdeas: avgOrNull(nums('astrayIdeas')),
      techsConverted: avgOrNull(nums('techsConverted')),
      techsDiffused: avgOrNull(nums('techsDiffused')),
      missionsCompleted: avgOrNull(nums('missionsCompleted')),
      reformsCompleted: avgOrNull(nums('reformsCompleted')),
    },
  };
}

// ===========================================================================
// 输出
// ===========================================================================

function pad(v, n, right = false) {
  const s = String(v ?? '—');
  const width = [...s].length;
  if (width >= n) return s;
  const fill = ' '.repeat(n - width);
  return right ? fill + s : s + fill;
}

function fmtNum(v, digits = 1) {
  return typeof v === 'number' && Number.isFinite(v) ? v.toFixed(digits) : '—';
}

export function formatResultLine(r) {
  const outcome = r.outcome === 'unification' ? '统一' : r.outcome === 'defeat' ? '败亡' : '未完成';
  const ending = r.endingTitle ? `${r.endingTitle}(${fmtNum(r.overall)})` : '—';
  return [
    pad(r.seed, 6), pad(outcome, 4), pad(r.turns, 4), pad(ending, 22),
    pad(`${r.regions}/${r.regionsTotal}`, 6),
    pad(fmtNum(r.legitimacy), 5), pad(fmtNum(r.cohesion), 5), pad(fmtNum(r.treasury), 6),
    pad(fmtNum(r.knowledge), 5), pad(r.troops, 6),
    pad(`${r.investigated}/${r.ideasTotal + r.techsTotal}`, 8),
    pad(r.activeIdeas, 4), pad(r.astrayIdeas, 4), pad(r.techsConverted, 4), pad(r.techsDiffused, 4),
    r.failureReason ? `失败:${r.failureReason}` : '',
    r.warnings.length ? `警告:${r.warnings.length}` : '',
  ].join(' ').trimEnd();
}

export function formatHeader() {
  return [
    pad('seed', 6), pad('结局', 4), pad('回合', 4), pad('终局评定(overall)', 22),
    pad('区域', 6), pad('合法', 5), pad('凝聚', 5), pad('府库', 6), pad('学识', 5), pad('军队', 6),
    pad('已调查', 8), pad('在行', 4), pad('走样', 4), pad('转化', 4), pad('推广', 4),
  ].join(' ').trimEnd();
}

export function formatSummaryLines(payload) {
  const { summary: s, content: c } = payload;
  const lines = [];
  lines.push('');
  lines.push(`汇总：通关 ${s.unified}/${s.games}（${(s.winRate * 100).toFixed(0)}%）· 败亡 ${s.defeated} · 未完成 ${s.unfinished}`);
  lines.push(`回合：通关平均 ${fmtNum(s.avgTurnsUnified)}（${s.minTurnsUnified ?? '—'}–${s.maxTurnsUnified ?? '—'}）· 全部平均 ${fmtNum(s.avgTurnsAll)} · 通关平均终局 overall ${fmtNum(s.avgOverallUnified)}`);
  const fr = Object.entries(s.failureReasons);
  lines.push(`失败原因分布：${fr.length ? fr.map(([k, v]) => `${k}×${v}`).join('，') : '无'}`);
  const wc = Object.entries(s.warnings);
  lines.push(`警告分布：${wc.length ? wc.map(([k, v]) => `${k}×${v}`).join('，') : '无'}`);
  const af = Object.entries(s.actionFailureTypes);
  lines.push(`动作失败类型：${af.length ? af.map(([k, v]) => `${k}×${v}`).join('，') : '无'}`);
  const a = s.averages;
  lines.push(`均值：区域 ${fmtNum(a.regions)}/${a.regionsTotal} · 合法 ${fmtNum(a.legitimacy)} · 凝聚 ${fmtNum(a.cohesion)} · 府库 ${fmtNum(a.treasury)} · 学识 ${fmtNum(a.knowledge)} · 军队 ${fmtNum(a.troops, 0)}`);
  lines.push(`均值：已调查 ${fmtNum(a.investigated)}（方略/文教 ${fmtNum(a.investigatedIdeas)} + 科技 ${fmtNum(a.investigatedTechs)}）· 在行 ${fmtNum(a.activeIdeas)} · 走样 ${fmtNum(a.astrayIdeas)} · 转化 ${fmtNum(a.techsConverted)} · 推广 ${fmtNum(a.techsDiffused)} · 改制 ${fmtNum(a.reformsCompleted)}`);
  lines.push(`内容快照：方略/文教 ${c.ideas}（方略 ${c.policies}、文教 ${c.culture}）· 科技 ${c.techs} · 区域 ${c.regions} · 邦国 ${c.polities} · 国体 ${c.forms} · 选拔 ${c.selections} · 架构 ${c.structures} · 生成于 ${payload.generatedAt}`);
  return lines;
}

function printHelp() {
  console.log([
    '《执国》无头参考策略',
    '用法：node tools/reference-strategy.mjs [选项]',
    '  --seeds <a,b,c>     种子列表（默认 1,2,3,42,2026）',
    '  --max-turns <n>     每局回合上限（默认 150）',
    '  --json              输出 JSON（含 results 与 summary）',
    '  --verbose           输出每局动作/奏报日志（较长）',
    '  --aggressive        好战模式：对能打过的邻国主动宣战并吞（用于验证战争/和谈路径）',
    '  --ending-target <n> 终局节奏：预期 overall 达到该值后收官（默认 76）',
    '  --finish-by-turn <n> 终局节奏：最迟在该回合后允许完成统一的最后一步',
    '  --help              显示帮助',
  ].join('\n'));
}

export function parseArgs(argv = []) {
  const opts = {
    seeds: [...DEFAULT_SEEDS],
    maxTurns: DEFAULT_MAX_TURNS,
    json: false,
    verbose: false,
    aggressive: false,
    endingTarget: null,
    finishByTurn: null,
    help: false,
  };
  const nextValue = (i, arg) => {
    if (arg.includes('=')) return { value: arg.slice(arg.indexOf('=') + 1), next: i };
    return { value: argv[i + 1], next: i + 1 };
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = String(argv[i] ?? '');
    if (arg === '--json') opts.json = true;
    else if (arg === '--verbose' || arg === '-v') opts.verbose = true;
    else if (arg === '--aggressive') opts.aggressive = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--seeds' || arg === '--seed' || arg.startsWith('--seeds=') || arg.startsWith('--seed=')) {
      const { value, next } = nextValue(i, arg);
      i = next;
      opts.seeds = String(value ?? '').split(',').map((x) => x.trim()).filter(Boolean);
      if (!opts.seeds.length) opts.seeds = [...DEFAULT_SEEDS];
    } else if (arg === '--max-turns' || arg.startsWith('--max-turns=')) {
      const { value, next } = nextValue(i, arg);
      i = next;
      const n = parseInt(value, 10);
      if (Number.isFinite(n) && n > 0) opts.maxTurns = n;
    } else if (arg === '--ending-target' || arg.startsWith('--ending-target=')) {
      const { value, next } = nextValue(i, arg);
      i = next;
      const n = Number(value);
      if (Number.isFinite(n)) opts.endingTarget = n;
    } else if (arg === '--finish-by-turn' || arg.startsWith('--finish-by-turn=')) {
      const { value, next } = nextValue(i, arg);
      i = next;
      const n = parseInt(value, 10);
      if (Number.isFinite(n) && n > 0) opts.finishByTurn = n;
    }
    // 未知参数忽略，避免脚本崩溃
  }
  return opts;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  if (opts.help) { printHelp(); return null; }
  const log = opts.verbose ? (line) => console.log(line) : null;
  const runOptions = { ...opts, onLog: log };
  const results = [];
  if (!opts.json) {
    const c = contentInfo();
    console.log(`《执国》参考策略 · ${opts.seeds.length} 局 · 每局上限 ${opts.maxTurns} 回合${opts.aggressive ? ' · 好战模式' : ''}`);
    console.log(`内容快照：方略/文教 ${c.ideas}（方略 ${c.policies}、文教 ${c.culture}）· 科技 ${c.techs} · 区域 ${c.regions} · 邦国 ${c.polities} · 国体 ${c.forms} · 选拔 ${c.selections} · 架构 ${c.structures}`);
    console.log(formatHeader());
  }
  for (const seed of opts.seeds) {
    const result = runSeed(seed, runOptions);
    results.push(result);
    if (opts.verbose) {
      if (result.warnings.length) console.log(`  警告：${result.warnings.join('；')}`);
      if (result.blockers.length) console.log(`  未完成原因：${result.blockers.join('；')}`);
      if (result.actionFailures.samples.length) {
        console.log(`  动作失败样例：${result.actionFailures.samples.map((f) => `T${f.turn} ${f.type}: ${f.error}`).join(' | ')}`);
      }
    }
    if (!opts.json) console.log(formatResultLine(result));
  }
  const summary = summarize(results, opts);
  const payload = {
    generatedAt: new Date().toISOString(),
    command: `node tools/reference-strategy.mjs${argv.length ? ` ${argv.map((a) => (/\s/.test(a) ? JSON.stringify(a) : a)).join(' ')}` : ''}`,
    options: {
      seeds: opts.seeds, maxTurns: opts.maxTurns, aggressive: opts.aggressive,
      endingTarget: opts.endingTarget, finishByTurn: opts.finishByTurn, verbose: opts.verbose,
    },
    content: contentInfo(),
    results,
    summary,
  };
  if (opts.json) {
    console.log(JSON.stringify(payload, null, 2));
  } else {
    // 逐局警告与失败（非 verbose 也给出简要说明）
    for (const r of results) {
      if (r.warnings.length) console.log(`  seed ${r.seed} 警告：${r.warnings.join('；')}`);
      if (r.blockers.length) console.log(`  seed ${r.seed} 未完成原因：${r.blockers.join('；')}`);
    }
    for (const line of formatSummaryLines(payload)) console.log(line);
  }
  return payload;
}

// ---------------------------------------------------------------------------
// 直接运行检测（被 import 时不自动执行）
// ---------------------------------------------------------------------------
const invoked = process.argv[1] ? path.resolve(process.argv[1]).toLowerCase() : '';
const selfPath = path.resolve(fileURLToPath(import.meta.url)).toLowerCase();
if (invoked && invoked === selfPath) {
  main().catch((err) => {
    console.error('参考策略运行失败：', err?.stack || err);
    process.exitCode = 1;
  });
}
