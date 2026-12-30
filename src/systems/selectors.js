import { clamp, round1 } from '../core/util.js';
import { ALL_IDEAS, IDEA_MAP } from '../content/ideas.js';
import { TECHS, TECH_MAP } from '../content/techs.js';
import { POLITY_FORMS } from '../content/polities.js';
import { TERRAINS } from '../content/world.js';
import { FACTION_KEYS, FACTION_NAMES, factionName } from './glossary.js';
import { conditionsChecklist, conditionsBlockers } from './conditions.js';
import {
  computeModifiers,
  getPlayerPolity,
  getMaxCapacity,
  getCapacityUsed,
} from './effects.js';

export function getIdeaState(game, id) {
  return game.ideas[id];
}

export function ideaStateLabel(state, investigated) {
  if (!investigated) return '未调查';
  if (!state) return '—';
  switch (state.status) {
    case 'active': return '在行';
    case 'astray': return '走样';
    case 'enacting': return '施行中';
    case 'suspended': return '已暂撤';
    case 'locked':
    case 'available':
      return state.enactedOnce ? '已定策·待施行' : '待定策';
    default: return state.status;
  }
}

export function techStateLabel(game, techId) {
  const st = game.techs[techId];
  if (!st) return '—';
  if (!st.investigated) return '未调查';
  if (st.diffusion.status === 'done') return '已推广';
  if (st.diffusion.status === 'active') return '推广中';
  if (st.conversion.status === 'done') return '已成技术';
  if (st.conversion.status === 'active') return '转化中';
  if (st.studied) return '已研习';
  return '待研习';
}

export function relationOf(game, a, b) {
  return game.relations?.[a]?.[b] ?? 0;
}

export function ideaChecklist(game, ideaId) {
  const idea = IDEA_MAP[ideaId];
  const state = game.ideas[ideaId];
  if (!idea || !state) return [];
  const checks = [
    { label: '完成史料调查', met: state.investigated },
    ...conditionsChecklist(game, idea.conditions || {}),
  ];
  return checks;
}

export function ideaBlockers(game, ideaId) {
  return ideaChecklist(game, ideaId).filter((c) => !c.met).map((c) => c.label);
}

export function ideaCanBeLaunched(game, ideaId) {
  const state = game.ideas[ideaId];
  return Boolean(state && state.investigated && ideaBlockers(game, ideaId).length === 0);
}

export function techPrereqState(game, techId) {
  const tech = TECH_MAP[techId];
  return (tech.prereqs || []).map((id) => ({
    id,
    name: TECH_MAP[id]?.name || id,
    met: game.techs[id]?.studied === true,
  }));
}

export function studyChecklist(game, techId) {
  const tech = TECH_MAP[techId];
  const state = game.techs[techId];
  const player = getPlayerPolity(game);
  if (!tech || !state) return [];
  return [
    { label: '完成史料调查', met: state.investigated },
    ...techPrereqState(game, techId).map((p) => ({ label: `${p.name} 已研习`, met: p.met })),
    { label: `学识 ≥ ${tech.studyCost}（当前 ${Math.floor(player.knowledge)}）`, met: player.knowledge >= tech.studyCost },
  ];
}

export function studyBlockers(game, techId) {
  return studyChecklist(game, techId).filter((c) => !c.met).map((c) => c.label);
}

export function conversionBlockers(game, techId) {
  const state = game.techs[techId];
  const tech = TECH_MAP[techId];
  if (!state || !tech) return ['未知科技'];
  const blockers = [];
  if (!state.investigated) blockers.push('尚未完成调查');
  if (!state.studied) blockers.push('尚未研习原理');
  if (state.conversion.status === 'active') blockers.push('技术转化正在进行');
  if (state.conversion.status === 'done') blockers.push('已完成技术转化');
  return blockers;
}

export function diffusionBlockers(game, techId) {
  const state = game.techs[techId];
  if (!state) return ['未知科技'];
  const blockers = [];
  if (state.conversion.status !== 'done') blockers.push('需先完成技术转化');
  if (state.diffusion.status === 'active') blockers.push('技术推广正在进行');
  if (state.diffusion.status === 'done') blockers.push('已完成技术推广');
  return blockers;
}

export function formChecklist(game, formId) {
  const form = POLITY_FORMS[formId];
  const player = getPlayerPolity(game);
  if (!form) return [];
  const checks = [{ label: `国体不得已是${form.name}`, met: player.form !== formId }];
  const req = form.requirements || {};
  checks.push(...conditionsChecklist(game, req));
  return checks;
}

export function formBlockers(game, formId) {
  return formChecklist(game, formId).filter((c) => !c.met).map((c) => c.label);
}

export function colonizationChecklist(game, regionId) {
  const region = game.regions[regionId];
  const player = getPlayerPolity(game);
  if (!region) return [];
  const ownNeighbors = Object.values(game.regions).filter((r) => r.ownerId === player.id && region.neighbors.includes(r.id));
  const checks = [];
  checks.push({ label: '该地是尚未归属的边地', met: Boolean(region.frontier) && !region.ownerId });
  checks.push({ label: '与己方区域相邻', met: ownNeighbors.length > 0 });
  if (region.colony?.requiresTech) {
    const tech = TECH_MAP[region.colony.requiresTech];
    checks.push({
      label: `${tech?.name || region.colony.requiresTech} 已转化为技术`,
      met: game.techs[region.colony.requiresTech]?.conversion.status === 'done',
    });
  }
  const pop = Object.values(game.regions).filter((r) => r.ownerId === player.id).reduce((sum, r) => sum + r.pop, 0);
  checks.push({ label: `人口足以抽调移民（需 ${region.colony?.popCost || 0} 万口）`, met: pop >= (region.colony?.popCost || 0) + 4 });
  return checks;
}

export function colonizationBlockers(game, regionId) {
  return colonizationChecklist(game, regionId).filter((c) => !c.met).map((c) => c.label);
}

export function getPlayerRegionList(game) {
  const playerId = game.playerId;
  return Object.values(game.regions).filter((r) => r.ownerId === playerId);
}

export function getPopWeightedRegionAverages(game, regions = null) {
  const list = regions || getPlayerRegionList(game);
  const total = list.reduce((sum, r) => sum + Math.max(0.1, r.pop), 0) || 1;
  const avg = (key) => list.reduce((sum, r) => sum + r[key] * Math.max(0.1, r.pop), 0) / total;
  return { order: avg('order'), belonging: avg('belonging'), autonomy: avg('autonomy'), development: avg('development') };
}

/** 凝聚力 = 派系支持 + 地区归附与秩序，扣战争疲惫与公开叛乱。 */
export function playerCohesion(game) {
  const player = getPlayerPolity(game);
  const mods = computeModifiers(game);
  const factionAvg = FACTION_KEYS.reduce((sum, key) => sum + (player.factions[key] || 0), 0) / 4;
  const regions = getPlayerRegionList(game);
  const total = regions.reduce((sum, r) => sum + Math.max(0.1, r.pop), 0) || 1;
  const belonging = regions.reduce((sum, r) => sum + r.belonging * Math.max(0.1, r.pop), 0) / total;
  const order = regions.reduce((sum, r) => sum + r.order * Math.max(0.1, r.pop), 0) / total;
  const wars = game.wars.filter((w) => w.status === 'active' && (w.attackerId === player.id || w.defenderId === player.id));
  const exhaustion = wars.reduce((sum, w) => sum + (w.playerExhaustion || 0), 0);
  const rebellions = regions.filter((r) => r.rebellion).length;
  const value = 0.44 * factionAvg + 0.33 * belonging + 0.23 * order
    + (mods.cohesionPerTurn || 0) - Math.min(18, exhaustion * 0.06) - rebellions * 4;
  return round1(clamp(value, 0, 100));
}

export function getAliveRivals(game) {
  return Object.values(game.polities).filter((p) => p.alive && p.id !== game.playerId);
}

export function getEndingBlockers(game) {
  const player = getPlayerPolity(game);
  const blockers = [];
  if (game.phase !== 'playing') blockers.push('本局已经结束');
  const regions = Object.values(game.regions);
  const unowned = regions.filter((r) => r.ownerId !== player.id);
  if (unowned.length > 0) blockers.push(`尚有 ${unowned.length} 个区域不在治下`);
  if (getAliveRivals(game).length > 0) blockers.push('仍有独立政权');
  const wars = game.wars.filter((w) => w.status === 'active' && (w.attackerId === player.id || w.defenderId === player.id));
  if (wars.length > 0) blockers.push('仍有未结束的战争');
  const rebellions = regions.filter((r) => r.rebellion);
  if (rebellions.length > 0) blockers.push(`仍有 ${rebellions.length} 处公开叛乱`);
  return blockers;
}

export function canDeclareEnding(game) {
  return getEndingBlockers(game).length === 0;
}

export function isRegionGoverned(region) {
  return Number(region?.belonging) >= 96 && Number(region?.autonomy) <= 4 && Number(region?.order) >= 88;
}

export function optionUnlocked(game, kind, id) {
  const key = kind === 'selection' ? 'selections' : 'structures';
  return (game.unlocks?.[key] || []).includes(id);
}

export function assertCapacity(game, needed = 1) {
  return getCapacityUsed(game) + needed <= getMaxCapacity(game);
}

export function getIdeaDef(id) {
  return IDEA_MAP[id];
}

export function ownedRegionNames(game, polityId) {
  return Object.values(game.regions).filter((r) => r.ownerId === polityId).map((r) => r.name);
}

export function campaignOfWar(game, warId) {
  return game.projects.find((p) => p.status === 'active' && p.kind === 'war' && p.meta?.warId === warId) || null;
}

export function terrainOf(region) {
  return TERRAINS[region.terrain] || { name: '—', food: 1, commerce: 1, defense: 1 };
}

export { ALL_IDEAS, TECHS, FACTION_KEYS, FACTION_NAMES, factionName, conditionsChecklist, conditionsBlockers };
