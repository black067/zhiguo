import { clamp, round1 } from '../core/util.js';
import { computeModifiers } from './effects.js';
import { aiStrength, playerFieldStrength } from './power.js';
import { relationOf, campaignOfWar } from './selectors.js';
import { addLog, addStat } from './state.js';
import { applyFactionShifts, changeLegitimacy } from './social.js';
import { acquireRegion, endWar, mergePolities, regionsOf } from './world.js';
import { realmName } from '../core/util.js';

export const WAR_AIM_LABELS = {
  repel: '守土却敌',
  white: '罢兵如初',
  tribute: '索贡',
  cession: '割地',
  annex: '并吞',
};

export const AI_WAR_AIM_LABELS = {
  raid: '劫掠边地',
  tribute: '索取贡纳',
  cession: '割占土地',
  conquest: '并吞我国',
};

export function playerAimsFor(war) {
  return war.playerIsAttacker ? ['tribute', 'cession', 'annex'] : ['repel', 'tribute', 'cession', 'annex'];
}

export function activeWarsFor(game, polityId) {
  return game.wars.filter((w) => w.status === 'active' && (w.attackerId === polityId || w.defenderId === polityId));
}

export function opponentOf(game, war, polityId = game.playerId) {
  const otherId = war.attackerId === polityId ? war.defenderId : war.attackerId;
  return game.polities[otherId];
}

export function validCessionRegions(game, war) {
  const enemy = opponentOf(game, war);
  if (!enemy) return [];
  const enemyRegions = regionsOf(game, enemy.id);
  if (enemyRegions.length < 2) return [];
  const playerRegions = regionsOf(game, game.playerId);
  const adjacent = new Set();
  for (const r of playerRegions) for (const n of r.neighbors) adjacent.add(n);
  return enemyRegions.filter((r) => r.id !== enemy.capitalId && adjacent.has(r.id));
}

export function peaceThresholds(war) {
  const defending = !war.playerIsAttacker;
  return {
    white: { score: -45, exhaustion: 0 },
    repel: { score: 25, exhaustion: 10 },
    tribute: { score: 38, exhaustion: 15 },
    cession: { score: 52, exhaustion: 20 },
    annex: { score: defending ? 68 : 76, exhaustion: defending ? 30 : 38 },
  };
}

export function checkPeaceTerms(game, war, terms, regionId = null) {
  if (!war || war.status !== 'active') return { ok: false, error: '此战已经结束。' };
  const th = peaceThresholds(war);
  const score = war.playerScore || 0;
  const exhaustion = war.enemyExhaustion || 0;
  if (terms === 'white') {
    const ok = score >= th.white.score || exhaustion >= 55;
    return ok ? { ok: true } : { ok: false, error: `对方尚不愿罢兵（需战果 ≥ ${th.white.score} 或对方疲惫 ≥ 55；当前战果 ${score}、疲惫 ${Math.round(exhaustion)}）。` };
  }
  if (terms === 'repel' && war.playerIsAttacker) return { ok: false, error: '主动兴兵者不能以“守土却敌”收场。' };
  const need = th[terms];
  if (!need) return { ok: false, error: '未知的和谈条件。' };
  if (score < need.score) return { ok: false, error: `战果不足（${WAR_AIM_LABELS[terms]}需 ${need.score}，当前 ${score}）。` };
  if (exhaustion < need.exhaustion) return { ok: false, error: `对方尚未疲惫到肯接受（需 ${need.exhaustion}，当前 ${Math.round(exhaustion)}）。` };
  if (terms === 'cession') {
    const valid = validCessionRegions(game, war);
    if (valid.length === 0) return { ok: false, error: '对方没有可割让的相邻非都城地区。' };
    if (!regionId || !valid.some((r) => r.id === regionId)) return { ok: false, error: '请选择一个可割让的相邻非都城地区。' };
  }
  return { ok: true };
}

function finishWarWithAim(game, war, terms, regionId, report) {
  const enemy = opponentOf(game, war);
  const defending = !war.playerIsAttacker;
  const score = war.playerScore || 0;
  const realm = realmName(game);
  let text = '';
  if (terms === 'white') {
    endWar(game, war, 'white', { summary: '双方罢兵' });
    if (enemy.alive) enemy.truceUntil = game.turn + 6;
    text = `${realm}与${enemy.name}罢兵，各守旧界（战果 ${score}）。`;
  } else if (terms === 'repel') {
    endWar(game, war, 'repel', { summary: '却敌守土' });
    enemy.truceUntil = game.turn + 6;
    addStat(game, 'defensiveWarsWon', 1);
    changeLegitimacy(game, game.playerId, 3);
    const parts = applyFactionShifts(game, game.playerId, { military: 2, commoners: 1 }, 1);
    const reparation = 12 + Math.round((enemy.troops || 0) / 800);
    game.polities[game.playerId].treasury += reparation;
    text = `${realm}却敌守土，${enemy.name}退兵并纳补偿 ${reparation} 金；威望上升。${parts.length ? `派系：${parts.join('，')}。` : ''}`;
  } else if (terms === 'tribute') {
    endWar(game, war, 'tribute', { summary: '索贡而还' });
    enemy.truceUntil = game.turn + 6;
    const payment = clamp(Math.round(18 + (enemy.troops || 0) / 250 + regionsOf(game, enemy.id).length * 6), 20, 140);
    game.polities[game.playerId].treasury += payment;
    if (war.playerIsAttacker) addStat(game, 'aggressiveWarsWon', 1);
    else addStat(game, 'defensiveWarsWon', 1);
    const parts = applyFactionShifts(game, game.playerId, { military: 1 }, 1);
    text = `${enemy.name}纳贡 ${payment} 金求和；其仍为独立之邦，未入${realm}版图。${parts.length ? `派系：${parts.join('，')}。` : ''}`;
  } else if (terms === 'cession') {
    const region = game.regions[regionId];
    acquireRegion(game, regionId, game.playerId, 'cession');
    endWar(game, war, 'cession', { summary: '割地求和', regionId });
    if (enemy.alive) enemy.truceUntil = game.turn + 6;
    if (war.playerIsAttacker) addStat(game, 'aggressiveWarsWon', 1);
    else addStat(game, 'defensiveWarsWon', 1);
    changeLegitimacy(game, game.playerId, 1);
    text = `${enemy.name}割让 ${region.name} 求和；该地归附未固，尚须设治。`;
  } else if (terms === 'annex') {
    const enemyName = enemy.name;
    const enemyId = enemy.id;
    mergePolities(game, enemyId, game.playerId, 'conquest', { report });
    if (war.status === 'active') endWar(game, war, 'annex', { summary: '并吞其国' });
    if (defending) {
      addStat(game, 'defensiveWarsWon', 1);
      changeLegitimacy(game, game.playerId, 3);
      applyFactionShifts(game, game.playerId, { military: 2, commoners: 1 }, 1);
    } else {
      addStat(game, 'aggressiveWarsWon', 1);
      changeLegitimacy(game, game.playerId, -1);
      applyFactionShifts(game, game.playerId, { military: 2, commoners: -1 }, 1);
    }
    const player = game.polities[game.playerId];
    player.threat = clamp((player.threat || 0) + (defending ? 4 : 12), 0, 100);
    for (const p of Object.values(game.polities)) {
      if (!p.alive || p.id === game.playerId) continue;
      const delta = defending ? -3 : -9;
      const before = relationOf(game, game.playerId, p.id);
      const next = clamp(before + delta, -100, 100);
      game.relations[game.playerId][p.id] = next;
      game.relations[p.id][game.playerId] = next;
    }
    text = `${enemyName}社稷并入${realm}，其地尽归版图（${defending ? '反侵略之胜' : '征服之胜'}）；诸国震惧，须以设治安辑新附。`;
  }
  addLog(game, '军事', `${enemy.name}·和议`, text);
  report.line('world', text, { important: true });
}

/** 结算和谈提议。不满足条件时不改任何状态。 */
export function offerPeace(game, warId, terms, regionId = null, report = null) {
  const war = game.wars.find((w) => w.id === warId);
  if (!war) return { ok: false, error: '没有这场战事。' };
  const check = checkPeaceTerms(game, war, terms, regionId);
  if (!check.ok) return check;
  finishWarWithAim(game, war, terms, regionId, report || { line: () => {} });
  return { ok: true, war, terms };
}

/** 战败被勒索：失地、合法性下挫，或丢尽疆土。 */
function forcedPeaceLoss(game, war, report) {
  const enemy = opponentOf(game, war);
  const player = game.polities[game.playerId];
  const owned = regionsOf(game, game.playerId);
  if (owned.length <= 1) {
    const last = owned[0];
    if (last) acquireRegion(game, last.id, enemy.id, 'ai');
    endWar(game, war, 'defeat', { summary: '尽失疆土' });
    const capitalName = game.regions[player.capitalId]?.name || '都城';
    const text = `${enemy.name}攻破${capitalName}，${realmName(game)}尽失疆土。`;
    addLog(game, '军事', `${realmName(game)}失国`, text);
    report.line('world', text, { important: true });
    return;
  }
  const candidates = owned.filter((r) => r.id !== player.capitalId);
  const adjacentToEnemy = new Set();
  for (const r of regionsOf(game, enemy.id)) for (const n of r.neighbors) adjacentToEnemy.add(n);
  const ceded = candidates.find((r) => adjacentToEnemy.has(r.id)) || candidates[0];
  acquireRegion(game, ceded.id, enemy.id, 'ai');
  enemy.truceUntil = game.turn + 6;
  changeLegitimacy(game, game.playerId, -7);
  applyFactionShifts(game, game.playerId, { commoners: -2, military: -2 }, 1);
  endWar(game, war, 'defeat', { summary: '战败割地', regionId: ceded.id });
  const text = `战局崩坏：${enemy.name}迫${realmName(game)}割让 ${ceded.name}，举国蒙羞，合法性大损。`;
  addLog(game, '军事', `${enemy.name}·城下之盟`, text);
  report.line('world', text, { important: true });
}

/**
 * 每季推进所有涉及玩家的战事。每场战事独立结算；
 * 玩家没有在办“征伐”官署时只以守备力量应战。
 */
export function resolveWars(game, report) {
  const mods = computeModifiers(game);
  const player = game.polities[game.playerId];
  for (const war of game.wars) {
    if (war.status !== 'active') continue;
    if (war.attackerId !== game.playerId && war.defenderId !== game.playerId) continue;
    const enemy = opponentOf(game, war);
    if (!enemy || !enemy.alive) {
      endWar(game, war, 'enemy_gone', { summary: '敌国已亡' });
      continue;
    }
    if (regionsOf(game, game.playerId).length === 0) break;

    const campaign = campaignOfWar(game, war.id);
    const defending = !war.playerIsAttacker;
    const pStrength = playerFieldStrength(game, { defending, campaign });
    const eStrength = aiStrength(game, enemy, { defending: war.playerIsAttacker });
    const ratio = pStrength / Math.max(1, eStrength);
    let delta = clamp(Math.round(30 * Math.log2(ratio)), -26, 26) + (campaign ? 3 : 0);
    war.playerScore = clamp((war.playerScore || 0) + delta, -120, 120);
    war.rounds = (war.rounds || 0) + 1;

    let playerLoss;
    let enemyLoss;
    if (delta >= 0) {
      enemyLoss = Math.round((enemy.troops || 0) * clamp(0.018 + delta * 0.0008, 0.018, 0.05));
      playerLoss = Math.round((player.troops || 0) * clamp(0.012 - delta * 0.00025, 0.004, 0.014));
    } else {
      playerLoss = Math.round((player.troops || 0) * clamp(0.018 + Math.abs(delta) * 0.0009, 0.018, 0.05));
      enemyLoss = Math.round((enemy.troops || 0) * clamp(0.012 - Math.abs(delta) * 0.0002, 0.005, 0.012));
    }
    playerLoss = Math.min(Math.max(0, player.troops), playerLoss);
    enemyLoss = Math.min(Math.max(0, enemy.troops), enemyLoss);
    player.troops = Math.max(0, player.troops - playerLoss);
    enemy.troops = Math.max(0, enemy.troops - enemyLoss);
    addStat(game, 'casualties', playerLoss);
    const reduction = clamp(mods.warExhaustionReduction || 0, 0, 0.7);
    const pEx = (5 + (delta < 0 ? Math.abs(delta) * 0.3 : 0)) * (1 - reduction);
    war.playerExhaustion = clamp((war.playerExhaustion || 0) + pEx, 0, 100);
    war.enemyExhaustion = clamp((war.enemyExhaustion || 0) + 5 + (delta > 0 ? delta * 0.3 : 0), 0, 100);
    war.lastDelta = delta;
    war.history = [...(war.history || []), { turn: game.turn, delta, playerScore: war.playerScore, playerLoss, enemyLoss }].slice(-20);

    const tone = delta > 5 ? '我军占优' : delta < -5 ? '我军失利' : '两军相持';
    report.line(
      'world',
      `【${enemy.name}战事】${tone}：战果 ${delta >= 0 ? '+' : '−'}${Math.abs(delta)}（累计 ${war.playerScore}）；`
      + `我军减员 ${playerLoss}，对方减员 ${enemyLoss}；疲惫 我 ${Math.round(war.playerExhaustion)} / 彼 ${Math.round(war.enemyExhaustion)}。`
      + `${campaign ? `征伐官署“${campaign.name}”主持战事。` : '未有征伐官署主持，仅以守备应战。'}`,
      // 每季鏖兵只记常行；单季战果达到 ±20 才算重大战果，进入“本季要略”。
      { important: Math.abs(delta) >= 20 },
    );

    if (war.playerScore <= -95) {
      forcedPeaceLoss(game, war, report);
    }
  }
}
