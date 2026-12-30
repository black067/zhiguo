import { clamp, round1, round2 } from '../core/util.js';
import { nextRandom } from '../core/rng.js';
import { aiStrength, playerDiplomaticPower } from './power.js';
import { relationOf } from './selectors.js';
import { addLog, addStat, makeId } from './state.js';
import { acquireRegion, mergePolities, regionsOf } from './world.js';
import { AI_WAR_AIM_LABELS } from './war.js';
import { realmName } from '../core/util.js';

function setRelation(game, a, b, value) {
  const v = clamp(value, -100, 100);
  game.relations[a][b] = v;
  game.relations[b][a] = v;
  return v;
}

function shiftRelation(game, a, b, delta) {
  return setRelation(game, a, b, relationOf(game, a, b) + delta);
}

function isAtWarWith(game, a, b) {
  return game.wars.some((w) => w.status === 'active'
    && ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a)));
}

function adjacentAi(game, polityId, { excludeIds = [], onlyNotAtWarWithPlayer = false } = {}) {
  const owned = regionsOf(game, polityId);
  const neighborIds = new Set();
  for (const region of owned) {
    for (const nid of region.neighbors) {
      const other = game.regions[nid];
      if (other?.ownerId && other.ownerId !== polityId) neighborIds.add(other.ownerId);
    }
  }
  return [...neighborIds]
    .map((id) => game.polities[id])
    .filter((p) => p && p.alive && p.id !== game.playerId && !excludeIds.includes(p.id))
    .filter((p) => !onlyNotAtWarWithPlayer || !isAtWarWith(game, p.id, game.playerId));
}

function growRivals(game) {
  for (const polity of Object.values(game.polities)) {
    if (!polity.alive || polity.isPlayer) continue;
    const regions = regionsOf(game, polity.id);
    if (regions.length === 0) continue;
    const traits = polity.traits || {};
    const pop = regions.reduce((sum, r) => sum + r.pop, 0);
    const targetTroops = Math.max(800, Math.round(pop * 320 * (0.85 + (traits.aggression || 0) * 0.35) + regions.length * 180));
    const gap = targetTroops - polity.troops;
    polity.troops = Math.max(0, Math.round(polity.troops + gap * 0.07));
    for (const region of regions) {
      region.pop = round2(region.pop * (1 + 0.0025 + (traits.trade || 0) * 0.0006));
      region.development = clamp(round1(region.development + 0.12 + (traits.trade || 0) * 0.1), 0, 100);
      region.commerce = clamp(round1(region.commerce + 0.06 + (traits.trade || 0) * 0.1), 0, 100);
    }
    // 邦交向秉性所决定的基线缓慢回归。
    const baseline = Math.round((traits.trade - 0.45) * 18 - (traits.aggression - 0.3) * 20);
    const current = relationOf(game, game.playerId, polity.id);
    if (Math.abs(current - baseline) > 0.5) {
      const next = current + (baseline - current) * 0.025;
      setRelation(game, game.playerId, polity.id, next);
    }
  }
}

function declareAiWar(game, ai, report, ratio) {
  const player = game.polities[game.playerId];
  const traits = ai.traits || {};
  let enemyAim = 'tribute';
  if ((traits.expansion || 0) > 0.55 && ratio > 1.3) enemyAim = 'conquest';
  else if ((traits.aggression || 0) > 0.52) enemyAim = ratio > 1.25 ? 'cession' : 'raid';
  const war = {
    id: makeId(game, 'w'), attackerId: ai.id, defenderId: game.playerId, playerIsAttacker: false,
    aggressorId: ai.id, aim: 'repel', enemyAim, playerScore: 0, rounds: 0,
    playerExhaustion: 0, enemyExhaustion: 0, startedTurn: game.turn, status: 'active', history: [], campaignProjectId: null,
  };
  game.wars.push(war);
  setRelation(game, game.playerId, ai.id, -80);
  addStat(game, 'defensiveWars', 1);
  const text = `${ai.name}以“${AI_WAR_AIM_LABELS[enemyAim]}”为号兴兵来犯；${realmName(game)}边境告急。`;
  addLog(game, '军事', `来犯·${ai.name}`, text);
  report.line('world', text);
  // 其他邦国对河岐的态度也会因战云而略紧。
  for (const p of Object.values(game.polities)) {
    if (!p.alive || p.id === game.playerId || p.id === ai.id) continue;
    shiftRelation(game, game.playerId, p.id, -1.5);
  }
  return war;
}

function maybeCoalition(game, report) {
  const player = game.polities[game.playerId];
  const threat = player.threat || 0;
  if (threat < 35) return;
  const candidates = Object.values(game.polities).filter((p) => p.alive && !p.isPlayer && !isAtWarWith(game, p.id, game.playerId));
  if (candidates.length < 3) return;
  const chance = clamp((threat - 25) / 300, 0.01, 0.2);
  if (nextRandom(game) >= chance) return;
  // 找一对接壤、彼此尚能对话的强邻，促成一个较大的对抗性政权。
  const pairs = [];
  for (let i = 0; i < candidates.length; i += 1) {
    for (let j = i + 1; j < candidates.length; j += 1) {
      const a = candidates[i];
      const b = candidates[j];
      if (!adjacentAi(game, a.id, { onlyNotAtWarWithPlayer: true }).some((p) => p.id === b.id)) continue;
      if (relationOf(game, a.id, b.id) < -45) continue;
      pairs.push([a, b]);
    }
  }
  if (pairs.length === 0) return;
  const [a, b] = pairs[Math.floor(nextRandom(game) * pairs.length)];
  const winner = aiStrength(game, a) >= aiStrength(game, b) ? a : b;
  const loser = winner.id === a.id ? b : a;
  const winnerName = winner.name;
  const loserName = loser.name;
  mergePolities(game, loser.id, winner.id, 'ai', { report });
  setRelation(game, game.playerId, winner.id, Math.min(relationOf(game, game.playerId, winner.id), -30));
  const text = `合纵：${loserName}与${winnerName}合为一邦，共防${realmName(game)}；天下又少一弱国，多一强邻。`;
  addLog(game, '天下', `合纵·${winnerName}`, text);
  report.line('world', text);
}

function maybeAiWar(game, report) {
  if (game.turn < 7) return;
  const scored = Object.values(game.polities)
    .filter((p) => p.alive && !p.isPlayer && !isAtWarWith(game, p.id, game.playerId))
    .map((p) => ({ p, score: ((p.traits?.expansion || 0) + (p.traits?.aggression || 0)) + nextRandom(game) * 0.2 }))
    .sort((a, b) => b.score - a.score);
  const candidates = scored.map((x) => x.p);
  for (const ai of candidates) {
    const traits = ai.traits || {};
    const chance = 0.025 + (traits.expansion || 0) * 0.045 + (traits.aggression || 0) * 0.02;
    if (nextRandom(game) >= chance) continue;
    const neighbors = adjacentAi(game, ai.id, { onlyNotAtWarWithPlayer: true });
    const targets = neighbors
      .filter((t) => t.id !== ai.id && aiStrength(game, ai) / Math.max(1, aiStrength(game, t, { defending: true })) > 1.22)
      .sort((a, b) => aiStrength(game, a) - aiStrength(game, b));
    if (targets.length === 0) continue;
    const target = targets[0];
    const ratio = aiStrength(game, ai) / Math.max(1, aiStrength(game, target, { defending: true }));
    if (ratio < 1.3) continue;
    const targetRegions = regionsOf(game, target.id);
    if (targetRegions.length <= 1) {
      const attackerName = ai.name;
      const victimName = target.name;
      mergePolities(game, target.id, ai.id, 'ai', { report });
      const text = `${attackerName}并吞${victimName}，尽有其地；一方部族自此绝祀。`;
      addLog(game, '天下', `${attackerName}并${victimName}`, text);
      report.line('world', text);
    } else {
      const attackerRegionIds = new Set(regionsOf(game, ai.id).flatMap((r) => r.neighbors));
      const region = targetRegions.find((r) => r.id !== target.capitalId && attackerRegionIds.has(r.id))
        || targetRegions.find((r) => r.id !== target.capitalId)
        || targetRegions[0];
      if (!region || region.id === target.capitalId) continue;
      acquireRegion(game, region.id, ai.id, 'ai');
      const text = `${ai.name}攻取${target.name}的${region.name}，两国结怨更深。`;
      addLog(game, '天下', `${ai.name}取${region.name}`, text);
      report.line('world', text);
    }
    shiftRelation(game, ai.id, target.id, -35);
    return;
  }
}

/**
 * AI 阶段：九部各自生长、互有攻伐与合纵，也会伺机对河岐用兵。
 * 只通过注册在其后的“事件”“终局”步骤交接；不直接操作玩家官署。
 */
export function runAiPhase(game, report) {
  if (regionsOf(game, game.playerId).length === 0) return;
  const player = game.polities[game.playerId];
  player.threat = clamp((player.threat || 0) - 0.5, 0, 100);
  growRivals(game);
  maybeAiWar(game, report);
  if (game.turn >= 8) maybeCoalition(game, report);
  if (game.turn < 10) return;

  for (const ai of Object.values(game.polities)) {
    if (!ai.alive || ai.isPlayer) continue;
    if (isAtWarWith(game, ai.id, game.playerId)) continue;
    if (game.turn < (ai.truceUntil || 0)) continue;
    if ((ai.troops || 0) < 700) continue;
    const traits = ai.traits || {};
    const relation = relationOf(game, game.playerId, ai.id);
    const ratio = aiStrength(game, ai) / playerDiplomaticPower(game);
    const hostile = relation < -22 || (player.threat || 0) >= 20 || (ratio > 1.35 && relation < 0);
    if (!hostile) continue;
    const mood = (ratio - 1.18) * 0.8
      + (player.threat || 0) / 150
      + (traits.aggression || 0) * 0.2
      - (relation + 30) / 120;
    const chance = clamp(0.008 + Math.max(0, mood) * 0.07, 0, 0.16);
    if (mood > 0.08 && nextRandom(game) < chance) {
      declareAiWar(game, ai, report, ratio);
      break;
    }
  }
}
