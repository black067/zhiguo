import { clamp, round1, round2, sanitizeName } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { POLITY_FORMS, REFORM_BASE } from '../content/polities.js';
import { SELECTION_METHODS, STRUCTURES } from '../content/organizations.js';
import { buildProjectContext, evaluateOrg } from './org.js';
import { getCapacityUsed, getMaxCapacity, getPlayerPolity } from './effects.js';
import {
  canDeclareEnding,
  colonizationBlockers,
  conversionBlockers,
  diffusionBlockers,
  formBlockers,
  ideaBlockers,
  relationOf,
  studyBlockers,
  isRegionGoverned,
} from './selectors.js';
import { MISSION_DEFS, makeMission, missionBlockers } from './diplomacy.js';
import { DISCOVERY_KINDS, isDiscoveryKind } from './discovery.js';
import { WAR_AIM_LABELS, offerPeace, playerAimsFor, activeWarsFor, validCessionRegions } from './war.js';
import { addLog, addStat, makeId } from './state.js';
import { applyFactionShifts, changeLegitimacy, shiftFaction, syncOptionUnlocks } from './social.js';
import { makeUnificationEnding } from './ending.js';
import { RECRUIT_RULES, campaignBaseCost, colonySpec, colonyUpfront, integrateSpec, reformSpec } from './specs.js';

const ACTION_HANDLERS = new Map();

export function registerAction(type, handler) {
  if (typeof handler !== 'function') throw new Error(`动作处理器必须是函数：${type}`);
  ACTION_HANDLERS.set(type, handler);
}

export function registeredActionTypes() {
  return [...ACTION_HANDLERS.keys()];
}

export function applyAction(game, action) {
  const handler = ACTION_HANDLERS.get(action?.type);
  if (!handler) return { ok: false, error: `未知动作：${action?.type}` };
  if (game.phase !== 'playing' && action.type !== 'renamePolity' && action.type !== 'renameRegion') {
    return { ok: false, error: '本局已经结束。' };
  }
  return handler(game, action);
}

const fail = (error) => ({ ok: false, error });
const done = (message = '') => ({ ok: true, message });

function playerOf(game) {
  return getPlayerPolity(game);
}

function orgError(game, selection, structure) {
  if (!SELECTION_METHODS[selection]) return '未知的选拔机制。';
  if (!STRUCTURES[structure]) return '未知的组织架构。';
  if (!game.unlocks.selections.includes(selection)) return `选拔机制“${SELECTION_METHODS[selection].name}”尚未解锁。`;
  if (!game.unlocks.structures.includes(structure)) return `组织架构“${STRUCTURES[structure].name}”尚未解锁。`;
  return null;
}

function capacityBlocked(game, needed = 1) {
  const used = getCapacityUsed(game);
  const max = getMaxCapacity(game);
  return used + needed > max ? `治理容量已满（已用 ${used} / 上限 ${max}）。先完成、撤并或暂撤一项官署。` : null;
}

function forecastFor(game, { type, selection, structure, difficulty, duration, baseCost, targetRegionId = null }) {
  const context = buildProjectContext(game, { type, targetRegionId });
  const forecast = evaluateOrg({
    type, selection, structure, difficulty, duration, baseCost, context, form: playerOf(game).form,
  });
  return { context, forecast };
}

function makeProject(game, {
  kind, targetId, name, selection, structure, forecast, meta, openEnded = false,
}) {
  return {
    id: makeId(game, 'p'),
    kind,
    targetId,
    name,
    org: { selection, structure },
    status: 'active',
    progress: 0,
    baseDuration: forecast.duration,
    costPerTurn: forecast.costPerTurn,
    quality: openEnded ? forecast.qualityTarget : 50,
    deviation: openEnded ? forecast.deviationTarget : 15,
    qualityTarget: forecast.qualityTarget,
    deviationTarget: forecast.deviationTarget,
    ratePerTurn: openEnded ? 0 : forecast.ratePerTurn,
    forecast,
    meta,
    startedTurn: game.turn,
    history: [],
  };
}

function drainPopulation(game, amount) {
  const regions = Object.values(game.regions).filter((r) => r.ownerId === game.playerId);
  const total = regions.reduce((sum, r) => sum + r.pop, 0);
  if (total <= 0) return 0;
  let drained = 0;
  for (const region of regions) {
    const cut = Math.min(region.pop - 0.4, (region.pop / total) * amount);
    if (cut > 0) {
      const before = region.pop;
      region.pop = round2(Math.max(0.4, region.pop - cut));
      drained += before - region.pop;
    }
  }
  return drained;
}

function restorePopulation(game, amount) {
  const regions = Object.values(game.regions).filter((r) => r.ownerId === game.playerId);
  const total = regions.reduce((sum, r) => sum + r.pop, 0);
  if (total <= 0) return;
  for (const region of regions) region.pop = round2(region.pop + (region.pop / total) * amount);
}

function requireFreshProjectSlot(game) {
  return capacityBlocked(game, 1);
}

// ---------------------------------------------------------------------------
// 命名与税率

registerAction('renamePolity', (game, { name }) => {
  const clean = sanitizeName(name);
  if (!clean) return fail('国名不能为空，且不得超过 16 个字。');
  game.polities[game.playerId].name = clean;
  return done(`国名改为“${clean}”。`);
});

registerAction('renameRegion', (game, { regionId, name }) => {
  const region = game.regions[regionId];
  if (!region || region.ownerId !== game.playerId) return fail('只能给治下区域改名。');
  const clean = sanitizeName(name);
  if (!clean) return fail('地名不能为空，且不得超过 16 个字。');
  region.name = clean;
  return done(`地名改为“${clean}”。`);
});

registerAction('setTaxRate', (game, { rate }) => {
  const r = Number(rate);
  if (![0, 1, 2].includes(r)) return fail('税率只能取轻赋、常赋、重敛之一。');
  game.polities[game.playerId].taxRate = r;
  return done();
});

// ---------------------------------------------------------------------------
// 遣人任务（调查 / 访求 / 出使；v3 起不选人、不占人）

// v3：调查/访求/出使都不再选人，也不占人；旧 payload 若还带 memberId 会被忽略。
registerAction('startInvestigation', (game, { targetType = 'idea', targetId } = {}) => {
  const blockers = missionBlockers(game, 'investigate', { targetType, targetId });
  if (blockers.length) return fail(blockers[0]);
  const mission = makeMission(game, 'investigate', { targetType, targetId });
  mission.id = makeId(game, 'm');
  game.missions.push(mission);
  game.polities[game.playerId].treasury -= MISSION_DEFS.investigate.cost;
  return done('已遣人查考。');
});

registerAction('startExploration', (game, { kind } = {}) => {
  if (!isDiscoveryKind(kind)) return fail('未知的访求方向。');
  const blockers = missionBlockers(game, 'explore', { kind });
  if (blockers.length) return fail(blockers[0]);
  const def = MISSION_DEFS.explore;
  const info = DISCOVERY_KINDS[kind];
  const mission = makeMission(game, 'explore', { kind });
  mission.id = makeId(game, 'm');
  game.missions.push(mission);
  game.polities[game.playerId].treasury -= def.cost;
  addLog(game, info.logCategory, `访求·${info.unknownName}`, `已遣人负笈乡野，访求${info.unknownName}（${info.name}），费 ${def.cost} 金，约 ${def.turns} 季回朝。`);
  return done(`已遣人负笈访求${info.unknownName}，费 ${def.cost} 金，约 ${def.turns} 季回朝。`);
});

registerAction('sendEnvoy', (game, { targetId, purpose } = {}) => {
  if (!['goodwill', 'accession', 'union'].includes(purpose)) return fail('未知的出使目的。');
  const blockers = missionBlockers(game, purpose, { targetId });
  if (blockers.length) return fail(blockers[0]);
  const mission = makeMission(game, purpose, { targetId });
  mission.id = makeId(game, 'm');
  game.missions.push(mission);
  game.polities[game.playerId].treasury -= MISSION_DEFS[purpose].cost;
  return done('使节已出发。');
});

// ---------------------------------------------------------------------------
// 科技：研习只给原理，不给加成

registerAction('studyTech', (game, { techId }) => {
  const tech = TECH_MAP[techId];
  const state = game.techs[techId];
  if (!tech || !state) return fail('未知科技。');
  if (state.studied) return fail(`《${tech.name}》的原理已经研习。`);
  const blockers = studyBlockers(game, techId);
  if (blockers.length) return fail(blockers[0]);
  const player = playerOf(game);
  player.knowledge = round1(player.knowledge - tech.studyCost);
  state.studied = true;
  const newlyUnlocked = syncOptionUnlocks(game);
  addLog(game, '科技', `研习《${tech.name}》`, `河岐研习《${tech.name}》原理，耗学识 ${tech.studyCost}。原理不等于技术，尚须官署转化与推广。`);
  return done(`已研习《${tech.name}》原理。${newlyUnlocked.length ? `新制可用：${newlyUnlocked.join('、')}。` : ''}`);
});

// ---------------------------------------------------------------------------
// 方略/文化项目的立项与重议

registerAction('enactIdea', (game, { ideaId, selection, structure }) => {
  const idea = IDEA_MAP[ideaId];
  const state = game.ideas[ideaId];
  if (!idea || !state) return fail('未知方略。');
  if (state.status === 'enacting') return fail(`《${idea.name}》正在施行中。`);
  if (state.status === 'active' || state.status === 'astray') return fail(`《${idea.name}》已经施行，须“重议”或“暂撤”后再动。`);
  if (state.status === 'suspended') return fail(`《${idea.name}》已暂撤，请用“复行”。`);
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  if (!state.investigated) return fail('尚未完成史料调查。');
  const blockers = ideaBlockers(game, ideaId);
  if (blockers.length) return fail(blockers[0]);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const baseCost = idea.project.cost;
  const { forecast } = forecastFor(game, {
    type: 'policy', selection, structure, difficulty: idea.project.difficulty,
    duration: idea.project.duration, baseCost, targetRegionId: null,
  });
  const project = makeProject(game, {
    kind: 'policy', targetId: ideaId, name: `${idea.tree === 'culture' ? '文教' : '方略'}·${idea.name}`,
    selection, structure, forecast,
    meta: { type: 'policy', baseCost, duration: idea.project.duration, difficulty: idea.project.difficulty, targetRegionId: null, tree: idea.tree, redo: false, previous: null },
  });
  game.projects.push(project);
  state.status = 'enacting';
  state.projectId = project.id;
  state.redo = false;
  addLog(game, '官署', `立项·${idea.name}`, `河岐为《${idea.name}》设${SELECTION_METHODS[selection].name}选拔、${STRUCTURES[structure].name}架构之官署，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已为《${idea.name}》设立官署。`);
});

registerAction('redoIdea', (game, { ideaId, selection, structure }) => {
  const idea = IDEA_MAP[ideaId];
  const state = game.ideas[ideaId];
  if (!idea || !state) return fail('未知方略。');
  if (state.status === 'enacting') return fail(`《${idea.name}》正在施行中。`);
  if (!['active', 'astray', 'suspended'].includes(state.status)) return fail('尚未施行，无需重议；可直接“定策施行”。');
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const hadStanding = state.status === 'active' || state.status === 'astray';
  if (!hadStanding) {
    const capMsg = requireFreshProjectSlot(game);
    if (capMsg) return fail(capMsg);
  }
  const evidence = state.investigated ? '' : '尚未调查的记录不会保留。';
  const baseCost = Math.max(4, Math.round(idea.project.cost * 0.7));
  const duration = 2;
  const difficulty = Math.max(1, idea.project.difficulty - 1);
  const { forecast } = forecastFor(game, { type: 'policy', selection, structure, difficulty, duration, baseCost, targetRegionId: null });
  const previous = {
    status: state.status,
    score: state.score,
    quality: state.quality,
    deviation: state.deviation,
    org: state.org,
    standingCost: state.standingCost,
    completedTurn: state.completedTurn,
    everActive: state.everActive,
    enactedOnce: state.enactedOnce,
  };
  const project = makeProject(game, {
    kind: 'policy', targetId: ideaId, name: `${idea.tree === 'culture' ? '文教' : '方略'}·${idea.name}（重议）`,
    selection, structure, forecast,
    meta: { type: 'policy', baseCost, duration, difficulty, targetRegionId: null, tree: idea.tree, redo: true, previous, applyOrgFactions: false },
  });
  game.projects.push(project);
  state.status = 'enacting';
  state.projectId = project.id;
  state.redo = true;
  state.standingCost = 0;
  addLog(game, '官署', `重议·${idea.name}`, `《${idea.name}》${evidence}改以${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}重议施行，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已重议《${idea.name}》。`);
});

registerAction('suspendIdea', (game, { ideaId }) => {
  const idea = IDEA_MAP[ideaId];
  const state = game.ideas[ideaId];
  if (!idea || !state) return fail('未知方略。');
  if (!['active', 'astray'].includes(state.status)) return fail('只有在行或走样的制度才能暂撤。');
  state.status = 'suspended';
  state.projectId = null;
  state.redo = false;
  state.standingCost = 0;
  state.suspendedTurn = game.turn;
  addLog(game, '官署', `暂撤·${idea.name}`, `《${idea.name}》的常设官署暂撤，效力中止，治理容量已腾出；已解锁的选项不收回。`);
  return done(`已暂撤《${idea.name}》。`);
});

// ---------------------------------------------------------------------------
// 科技转化与推广

function startTechStage(game, techId, stage, selection, structure) {
  const tech = TECH_MAP[techId];
  const state = game.techs[techId];
  if (!tech || !state) return fail('未知科技。');
  const blockers = stage === 'convert' ? conversionBlockers(game, techId) : diffusionBlockers(game, techId);
  if (blockers.length) return fail(blockers[0]);
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const base = stage === 'convert' ? tech.convertProject : tech.diffuseProject;
  const kind = stage === 'convert' ? 'convert' : 'diffuse';
  const { forecast } = forecastFor(game, {
    type: kind, selection, structure, difficulty: base.difficulty, duration: base.duration, baseCost: base.cost, targetRegionId: null,
  });
  const project = makeProject(game, {
    kind, targetId: techId, name: `${kind === 'convert' ? '转化' : '推广'}·${tech.name}`,
    selection, structure, forecast,
    meta: { type: kind, baseCost: base.cost, duration: base.duration, difficulty: base.difficulty, targetRegionId: null, tech, stage },
  });
  game.projects.push(project);
  state[stage === 'convert' ? 'conversion' : 'diffusion'].status = 'active';
  state[stage === 'convert' ? 'conversion' : 'diffusion'].projectId = project.id;
  addLog(game, '官署', `${kind === 'convert' ? '转化' : '推广'}·${tech.name}`, `河岐为《${tech.name}》${kind === 'convert' ? '技术转化' : '技术推广'}设${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}官署，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已设立《${tech.name}》${kind === 'convert' ? '转化' : '推广'}官署。`);
}

registerAction('startConversion', (game, { techId, selection, structure }) => startTechStage(game, techId, 'convert', selection, structure));
registerAction('startDiffusion', (game, { techId, selection, structure }) => startTechStage(game, techId, 'diffuse', selection, structure));

// ---------------------------------------------------------------------------
// 改制

registerAction('startReform', (game, { formId, selection, structure }) => {
  const form = POLITY_FORMS[formId];
  const player = playerOf(game);
  if (!form) return fail('未知国体。');
  if (player.form === formId) return fail(`国体已是${form.name}。`);
  if (game.turn < (player.reformCooldownUntil || 0)) return fail('改制未久，须待冷却后再议。');
  if (game.projects.some((p) => p.status === 'active' && p.kind === 'reform')) return fail('已有改制正在进行。');
  const blockers = formBlockers(game, formId);
  if (blockers.length) return fail(blockers[0]);
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const spec = reformSpec();
  const { forecast } = forecastFor(game, {
    type: 'reform', selection, structure, difficulty: spec.difficulty, duration: spec.duration, baseCost: spec.baseCost, targetRegionId: null,
  });
  const project = makeProject(game, {
    kind: 'reform', targetId: formId, name: `改制·${form.name}`, selection, structure, forecast,
    meta: { type: 'reform', baseCost: spec.baseCost, duration: spec.duration, difficulty: spec.difficulty, targetRegionId: null, previousForm: player.form },
  });
  game.projects.push(project);
  addLog(game, '官署', `改制·${form.name}`, `河岐启动改制为${form.name}，以${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}推进，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已启动改制为${form.name}。`);
});

// ---------------------------------------------------------------------------
// 拓殖与设治

registerAction('startColony', (game, { regionId, selection, structure }) => {
  const region = game.regions[regionId];
  if (!region?.colony) return fail('此地不是可拓殖的边地。');
  const blockers = colonizationBlockers(game, regionId);
  if (blockers.length) return fail(blockers[0]);
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const spec = colonySpec(region);
  const baseCost = spec.baseCost;
  const { forecast } = forecastFor(game, {
    type: 'colony', selection, structure, difficulty: spec.difficulty, duration: spec.duration, baseCost, targetRegionId: regionId,
  });
  const upfront = colonyUpfront(region, forecast);
  const player = playerOf(game);
  if (player.treasury < upfront + forecast.costPerTurn) {
    return fail(`府库不足（需先付 ${upfront} 金，并备首季官署费 ${forecast.costPerTurn} 金）。`);
  }
  player.treasury -= upfront;
  const settlers = region.colony.popCost;
  drainPopulation(game, settlers);
  const project = makeProject(game, {
    kind: 'colony', targetId: regionId, name: region.colony.name, selection, structure, forecast,
    meta: { type: 'colony', baseCost, duration: spec.duration, difficulty: spec.difficulty, targetRegionId: regionId, regionId, settlers, upfront },
  });
  game.projects.push(project);
  addLog(game, '官署', `拓殖·${region.name}`, `河岐向${region.name}移民拓殖，先付 ${upfront} 金，抽调 ${settlers} 万口，设${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}官署，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已启动${region.colony.name}。`);
});

registerAction('startIntegration', (game, { regionId, selection, structure }) => {
  const region = game.regions[regionId];
  if (!region || region.ownerId !== game.playerId) return fail('只能对治下区域设治。');
  if (game.projects.some((p) => p.status === 'active' && p.kind === 'integrate' && p.targetId === regionId)) return fail('此地已有设治官署在办。');
  if (isRegionGoverned(region)) return fail('此地已治，无须再设治。');
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const spec = integrateSpec(regionId);
  const baseCost = spec.baseCost;
  const duration = spec.duration;
  const difficulty = spec.difficulty;
  const { forecast } = forecastFor(game, { type: 'integrate', selection, structure, difficulty, duration, baseCost, targetRegionId: regionId });
  const project = makeProject(game, {
    kind: 'integrate', targetId: regionId, name: `设治·${region.name}`, selection, structure, forecast,
    meta: { type: 'integrate', baseCost, duration, difficulty, targetRegionId: regionId, regionId },
  });
  game.projects.push(project);
  addLog(game, '官署', `设治·${region.name}`, `河岐为${region.name}设${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}官署，清理田户、编定里甲、兴学置吏，预计 ${forecast.turnsEstimate} 季。`);
  return done(`已为${region.name}设治。`);
});

// ---------------------------------------------------------------------------
// 项目改组与中止

registerAction('reorganizeProject', (game, { projectId, selection, structure }) => {
  const project = game.projects.find((p) => p.id === projectId && p.status === 'active');
  if (!project) return fail('没有这个在办项目。');
  if (project.kind === 'war') return fail('征伐官署不能原地改组；只能班师后另组。');
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  if (project.org.selection === selection && project.org.structure === structure) return fail('新官署与当前相同，无须改组。');
  const fee = Math.max(3, Math.round(project.costPerTurn * 0.5));
  const player = playerOf(game);
  if (player.treasury < fee) return fail(`府库不足（改组需 ${fee} 金）。`);
  const meta = project.meta;
  const { forecast } = forecastFor(game, {
    type: meta.type, selection, structure, difficulty: meta.difficulty, duration: meta.duration, baseCost: meta.baseCost, targetRegionId: meta.targetRegionId || null,
  });
  player.treasury -= fee;
  project.org = { selection, structure };
  project.progress = Math.max(0, project.progress - 12);
  project.qualityTarget = forecast.qualityTarget;
  project.deviationTarget = forecast.deviationTarget;
  project.costPerTurn = forecast.costPerTurn;
  project.ratePerTurn = forecast.ratePerTurn;
  project.forecast = forecast;
  addLog(game, '官署', `改组·${project.name}`, `《${project.name}》改以${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}续办，费 ${fee} 金，进度损失 12。`);
  return done(`已改组《${project.name}》，费 ${fee} 金，进度损失 12。`);
});

registerAction('abortProject', (game, { projectId }) => {
  const project = game.projects.find((p) => p.id === projectId && p.status === 'active');
  if (!project) return fail('没有这个在办项目。');
  const name = project.name;
  if (project.kind === 'war') {
    const war = game.wars.find((w) => w.id === project.meta.warId);
    if (war) war.campaignProjectId = null;
    game.projects = game.projects.filter((p) => p.id !== projectId);
    addLog(game, '军事', `班师·${name}`, `河岐将征伐官署撤回，${war ? '战事并未结束，前线仅余守备。' : '战事已毕。'}`);
    return done(`已撤回${name}。战事尚未结束。`);
  }
  if (project.kind === 'policy') {
    const state = game.ideas[project.targetId];
    const prev = project.meta.previous;
    if (prev) {
      Object.assign(state, {
        status: prev.status, score: prev.score, quality: prev.quality, deviation: prev.deviation,
        org: prev.org, standingCost: prev.standingCost, completedTurn: prev.completedTurn,
        everActive: prev.everActive, enactedOnce: prev.enactedOnce, projectId: null, redo: false,
      });
    } else {
      state.status = 'available';
      state.projectId = null;
      state.redo = false;
      state.standingCost = 0;
    }
  } else if (project.kind === 'convert' || project.kind === 'diffuse') {
    const state = game.techs[project.targetId];
    const stage = project.kind === 'convert' ? 'conversion' : 'diffusion';
    state[stage].status = 'none';
    state[stage].projectId = null;
  } else if (project.kind === 'colony') {
    restorePopulation(game, project.meta.settlers || 0);
  }
  game.projects = game.projects.filter((p) => p.id !== projectId);
  addLog(game, '官署', `中止·${name}`, `河岐中止“${name}”，已耗费用不退；${project.kind === 'colony' ? '已抽调的移民返回原籍。' : '未竟之功留待来日。'}`);
  return done(`已中止《${name}》。`);
});

// ---------------------------------------------------------------------------
// 战争

function findActiveWar(game, warId) {
  return game.wars.find((w) => w.id === warId && w.status === 'active');
}

function activeWarBetween(game, a, b) {
  return game.wars.find((w) => w.status === 'active'
    && ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a)));
}

function adjacentPolities(game, a, b) {
  const aRegions = Object.values(game.regions).filter((r) => r.ownerId === a);
  const bRegions = new Set(Object.values(game.regions).filter((r) => r.ownerId === b).map((r) => r.id));
  return aRegions.some((r) => r.neighbors.some((n) => bRegions.has(n)));
}

function attachCampaign(game, war, { selection, structure, difficulty = 2, targetRegionId = null }) {
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return { error: orgMsg };
  const player = playerOf(game);
  if (player.troops < 500) return { error: '兵不足 500，无可战之师。' };
  const baseCost = campaignBaseCost(game);
  const { forecast } = forecastFor(game, { type: 'war', selection, structure, difficulty, duration: 1, baseCost, targetRegionId });
  if (player.treasury < forecast.costPerTurn) return { error: `府库不足以支撑首季军费（需 ${forecast.costPerTurn} 金）。` };
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return { error: capMsg };
  const military = { quality: forecast.qualityTarget, deviation: forecast.deviationTarget };
  const project = makeProject(game, {
    kind: 'war', targetId: war.id, name: `征伐·${game.polities[war.defenderId === game.playerId ? war.attackerId : war.defenderId].name}`,
    selection, structure, forecast, openEnded: true,
    meta: { type: 'war', baseCost, duration: 1, difficulty, targetRegionId, warId: war.id, military },
  });
  project.quality = military.quality;
  project.deviation = military.deviation;
  game.projects.push(project);
  war.campaignProjectId = project.id;
  return { project };
}

registerAction('declareWar', (game, { targetId, aim, selection, structure }) => {
  const target = game.polities[targetId];
  const player = playerOf(game);
  if (!target || !target.alive || target.id === game.playerId) return fail('没有这个邦国。');
  if (!['tribute', 'cession', 'annex'].includes(aim)) return fail('主动开战时，战争目标只能是索贡、割地或并吞。');
  if (activeWarBetween(game, game.playerId, targetId)) return fail('已经与此国交战。');
  if (!adjacentPolities(game, game.playerId, targetId)) return fail('未与其接壤，无法进兵。');
  const orgMsg = orgError(game, selection, structure);
  if (orgMsg) return fail(orgMsg);
  const baseCost = campaignBaseCost(game);
  const { forecast } = forecastFor(game, { type: 'war', selection, structure, difficulty: 2, duration: 1, baseCost, targetRegionId: null });
  if (player.troops < 500) return fail('兵不足 500，无可战之师。');
  if (player.treasury < forecast.costPerTurn) return fail(`府库不足以支撑首季军费（需 ${forecast.costPerTurn} 金）。`);
  const capMsg = requireFreshProjectSlot(game);
  if (capMsg) return fail(capMsg);
  const war = {
    id: makeId(game, 'w'), attackerId: game.playerId, defenderId: targetId, playerIsAttacker: true,
    aggressorId: game.playerId, aim, enemyAim: null, playerScore: 0, rounds: 0,
    playerExhaustion: 0, enemyExhaustion: 0, startedTurn: game.turn, status: 'active', history: [], campaignProjectId: null,
  };
  game.wars.push(war);
  const attached = attachCampaign(game, war, { selection, structure });
  if (attached.error) {
    game.wars = game.wars.filter((w) => w.id !== war.id);
    return fail(attached.error);
  }
  const before = relationOf(game, game.playerId, targetId);
  const next = Math.min(before, -65);
  game.relations[game.playerId][targetId] = next;
  game.relations[targetId][game.playerId] = next;
  for (const p of Object.values(game.polities)) {
    if (!p.alive || p.id === game.playerId || p.id === targetId) continue;
    const cur = relationOf(game, game.playerId, p.id);
    const nv = clamp(cur - 4, -100, 100);
    game.relations[game.playerId][p.id] = nv;
    game.relations[p.id][game.playerId] = nv;
  }
  player.threat = clamp((player.threat || 0) + 5, 0, 100);
  if (player.form === 'republic') {
    changeLegitimacy(game, game.playerId, -4);
    applyFactionShifts(game, game.playerId, { commoners: -3 }, 1);
  }
  applyFactionShifts(game, game.playerId, { military: 1 }, 1);
  addStat(game, 'warsStarted', 1);
  addLog(game, '军事', `宣战·${target.name}`, `河岐以“${WAR_AIM_LABELS[aim]}”为目标对${target.name}兴师，以${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}组建征伐官署。`);
  return done(`已对${target.name}宣战，目标：${WAR_AIM_LABELS[aim]}。`);
});

registerAction('launchCampaign', (game, { warId, selection, structure, aim = null }) => {
  const war = findActiveWar(game, warId);
  if (!war || (war.attackerId !== game.playerId && war.defenderId !== game.playerId)) return fail('没有这场战事。');
  if (war.campaignProjectId && game.projects.some((p) => p.id === war.campaignProjectId && p.status === 'active')) return fail('已有征伐官署在主持此战。');
  if (aim !== null && aim !== undefined) {
    if (!playerAimsFor(war).includes(aim)) return fail('此战不能以该目标收场。');
  }
  const attached = attachCampaign(game, war, { selection, structure });
  if (attached.error) return fail(attached.error);
  if (aim) war.aim = aim;
  addLog(game, '军事', `出师·${war.id}`, `河岐为战事设征伐官署，以${SELECTION_METHODS[selection].name}/${STRUCTURES[structure].name}主持战局。`);
  return done('征伐官署已组建。');
});

registerAction('setWarAim', (game, { warId, aim }) => {
  const war = findActiveWar(game, warId);
  if (!war || (war.attackerId !== game.playerId && war.defenderId !== game.playerId)) return fail('没有这场战事。');
  if (!playerAimsFor(war).includes(aim)) return fail('此战不能以该目标收场。');
  war.aim = aim;
  return done(`战争目标改为：${WAR_AIM_LABELS[aim]}。`);
});

registerAction('offerPeace', (game, { warId, terms, regionId = null }) => {
  const war = findActiveWar(game, warId);
  if (!war || (war.attackerId !== game.playerId && war.defenderId !== game.playerId)) return fail('没有这场战事。');
  const collected = [];
  const result = offerPeace(game, warId, terms, regionId, { line: (_section, text) => collected.push(text) });
  if (!result.ok) return fail(result.error);
  return done(collected.join(' ') || '和议已成。');
});

// ---------------------------------------------------------------------------
// 征募与遣散

registerAction('recruitTroops', (game, { units = 1 }) => {
  const n = Number(units);
  if (!Number.isInteger(n) || n < RECRUIT_RULES.minUnits || n > RECRUIT_RULES.maxUnits) return fail(`每次征募 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千兵。`);
  const player = playerOf(game);
  const cost = RECRUIT_RULES.costPerThousand * n;
  const popCost = RECRUIT_RULES.popPerThousand * n;
  const pop = Object.values(game.regions).filter((r) => r.ownerId === game.playerId).reduce((sum, r) => sum + r.pop, 0);
  if (player.treasury < cost) return fail(`府库不足（需 ${cost} 金）。`);
  if (pop < popCost + 4) return fail('人口不足，无法再征。');
  player.treasury -= cost;
  drainPopulation(game, popCost);
  player.troops += n * 1000;
  applyFactionShifts(game, game.playerId, { military: 1 * n, commoners: -1 * n }, 1);
  addLog(game, '军事', '征募', `河岐征募 ${n} 千兵，费 ${cost} 金，抽丁 ${popCost} 万口。`);
  return done(`已征募 ${n} 千兵。`);
});

registerAction('disbandTroops', (game, { units = 1 }) => {
  const n = Number(units);
  if (!Number.isInteger(n) || n < RECRUIT_RULES.minUnits || n > RECRUIT_RULES.maxUnits) return fail(`每次遣散 ${RECRUIT_RULES.minUnits}–${RECRUIT_RULES.maxUnits} 千兵。`);
  const player = playerOf(game);
  if (player.troops < n * 1000) return fail('兵不足数。');
  player.troops -= n * 1000;
  restorePopulation(game, RECRUIT_RULES.popPerThousand * n);
  applyFactionShifts(game, game.playerId, { military: -0.5 * n, commoners: 1 * n }, 1);
  addLog(game, '军事', '遣散', `河岐遣散 ${n} 千兵，丁壮归里。`);
  return done(`已遣散 ${n} 千兵。`);
});

// ---------------------------------------------------------------------------
// 终局

registerAction('declareEnding', (game) => {
  if (game.phase !== 'playing') return fail('本局已经结束。');
  if (!canDeclareEnding(game)) return fail('尚未满足“天下混一”的条件。');
  const ending = makeUnificationEnding(game);
  game.ending = ending;
  game.phase = 'ended';
  addLog(game, '朝堂', '宣告天下混一', `第 ${game.year} 年，河岐宣告天下混一。评定：${ending.grade}·${ending.title}（综合 ${ending.overall}）。`);
  return done(`已宣告天下混一：${ending.grade}·${ending.title}。`);
});

export { ACTION_HANDLERS };
