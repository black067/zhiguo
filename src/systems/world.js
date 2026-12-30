import { clamp, round1 } from '../core/util.js';
import { addLog, addStat } from './state.js';

const ACQUIRE_MODE = {
  accession: { autonomy: 70, belonging: 40, order: 50 },
  union: { autonomy: 80, belonging: 55, order: 55 },
  cession: { autonomy: 60, belonging: 30, order: 45 },
  conquest: { autonomy: 65, belonging: 25, order: 40 },
  ai: { autonomy: 0, belonging: 40, order: 50 },
};

export function regionsOf(game, polityId) {
  return Object.values(game.regions).filter((r) => r.ownerId === polityId);
}

export function ensureCapital(game, polityId) {
  const polity = game.polities[polityId];
  if (!polity) return;
  const regions = regionsOf(game, polityId);
  if (regions.length === 0) {
    polity.capitalId = null;
    return;
  }
  if (!polity.capitalId || !regions.some((r) => r.id === polity.capitalId)) {
    polity.capitalId = regions[0].id;
  }
}

/**
 * 把一个区域转给新主。玩家取得时按合并方式设置自治、归附与秩序。
 * 财政、人口、发展度等既有存量不因易主自动清空。
 */
export function acquireRegion(game, regionId, newOwnerId, mode = 'ai') {
  const region = game.regions[regionId];
  if (!region) return false;
  const previousOwner = region.ownerId;
  if (previousOwner === newOwnerId) return false;
  region.ownerId = newOwnerId;
  region.frontier = false;
  region.rebellion = false;
  region.rebellionTurns = 0;
  region.integratedTurn = null;
  region.integrationNeeded = true;
  if (newOwnerId === game.playerId) {
    const settings = ACQUIRE_MODE[mode] || ACQUIRE_MODE.ai;
    region.autonomy = settings.autonomy;
    region.belonging = clamp(settings.belonging + (region.belonging > 60 ? 6 : 0), 0, 100);
    region.order = clamp(Math.min(region.order, settings.order) + 4, 0, 100);
    addStat(game, 'regionsGained', 1);
  } else {
    region.autonomy = 0;
  }
  if (previousOwner) ensureCapital(game, previousOwner);
  ensureCapital(game, newOwnerId);
  return true;
}

export function cancelWarProjects(game, warId) {
  let removed = 0;
  game.projects = game.projects.filter((p) => {
    if (p.status === 'active' && p.kind === 'war' && p.meta?.warId === warId) {
      removed += 1;
      return false;
    }
    return true;
  });
  return removed;
}

export function endWar(game, war, reason, outcome = {}) {
  if (war.status !== 'active') return;
  war.status = 'ended';
  war.endReason = reason;
  war.endedTurn = game.turn;
  war.outcome = outcome;
  cancelWarProjects(game, war.id);
}

export function cleanupMissionsForPolity(game, targetId, keepMissionId = null, report = null) {
  const remaining = [];
  for (const mission of game.missions) {
    if (mission.type !== 'investigate' && mission.targetId === targetId && mission.id !== keepMissionId) {
      const member = game.team[mission.memberId];
      if (member && member.busyMissionId === mission.id) member.busyMissionId = null;
      report?.line('world', `因${game.polities[targetId]?.name || targetId}并入，幕僚${member ? `（${mission.memberId}）` : ''}的出使任务提前结束。`);
    } else {
      remaining.push(mission);
    }
  }
  game.missions = remaining;
}

/**
 * 和平并入或并吞。target 失去独立地位，所有区域归入 intoId。
 */
export function mergePolities(game, targetId, intoId, mode, opts = {}) {
  const target = game.polities[targetId];
  const into = game.polities[intoId];
  if (!target || !into || !target.alive || !into.alive || targetId === intoId) return [];
  const targetRegions = regionsOf(game, targetId);
  const moved = [];
  for (const region of targetRegions) {
    if (acquireRegion(game, region.id, intoId, mode)) moved.push(region.id);
  }
  target.alive = false;
  target.troops = 0;
  target.mergedInto = intoId;
  target.mergedTurn = game.turn;
  target.mergeMode = mode;
  target.capitalId = null;

  let endedWars = 0;
  for (const war of game.wars) {
    if (war.status !== 'active') continue;
    if (war.attackerId === targetId || war.defenderId === targetId) {
      endWar(game, war, '并入', { mergedInto: intoId, mode });
      endedWars += 1;
    }
  }
  cleanupMissionsForPolity(game, targetId, opts.keepMissionId || null, opts.report || null);
  return moved;
}

export function transferOneRegionByForce(game, regionId, newOwnerId, mode = 'cession') {
  return acquireRegion(game, regionId, newOwnerId, mode);
}

export function normalizeRegion(region) {
  region.order = clamp(round1(region.order), 0, 100);
  region.belonging = clamp(round1(region.belonging), 0, 100);
  region.autonomy = clamp(round1(region.autonomy), 0, 100);
  region.development = clamp(round1(region.development), 0, 100);
  region.pop = Math.max(0.1, round1(region.pop));
  region.commerce = clamp(round1(region.commerce), 0, 100);
  return region;
}
