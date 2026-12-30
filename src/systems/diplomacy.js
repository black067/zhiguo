import { clamp, round1 } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { TEAM_SEED } from '../content/people.js';
import { computeModifiers, getMaxCapacity, getPlayerPolity } from './effects.js';
import { aiStrength, playerDiplomaticPower } from './power.js';
import { playerCohesion, relationOf } from './selectors.js';

export const MISSION_DEFS = {
  investigate: { name: '调查', turns: 2, cost: 8, blurb: '查阅旧档、走访遗老、比勘案例，带回史料与执行关窍。' },
  goodwill: { name: '修好', turns: 1, cost: 8, blurb: '携礼出使，增进邦交。' },
  accession: { name: '内附谈判', turns: 2, cost: 16, blurb: '劝说对方和平并入本国，保留其地方体面与自治。' },
  union: { name: '议盟', turns: 2, cost: 18, blurb: '商议以盟约合成一国，对方保留高度自治。' },
};

const MEMBER_MAP = Object.fromEntries(TEAM_SEED.map((m) => [m.id, m]));

export function memberOf(id) {
  return MEMBER_MAP[id];
}

export function missionTargetName(game, type, entry) {
  if (type === 'investigate') {
    return IDEA_MAP[entry.targetId]?.name || TECH_MAP[entry.targetId]?.name || entry.targetId;
  }
  return game.polities[entry.targetId]?.name || entry.targetId;
}

function isAtWar(game, a, b) {
  return game.wars.some((w) => w.status === 'active'
    && ((w.attackerId === a && w.defenderId === b) || (w.attackerId === b && w.defenderId === a)));
}

export function fearFactor(game, targetId) {
  const target = game.polities[targetId];
  if (!target) return 0;
  const owned = Object.values(game.regions).filter((r) => r.ownerId === targetId);
  const neighborOwners = new Set();
  for (const region of owned) {
    for (const nid of region.neighbors) {
      const other = game.regions[nid];
      if (other?.ownerId && other.ownerId !== targetId && other.ownerId !== game.playerId) {
        neighborOwners.add(other.ownerId);
      }
    }
  }
  let fear = 0;
  for (const ownerId of neighborOwners) {
    const owner = game.polities[ownerId];
    if (!owner?.alive) continue;
    fear += Math.max(0, (owner.traits?.aggression || 0) - 0.25) * 22;
  }
  return clamp(Math.round(fear), 0, 16);
}

/**
 * 内附/议盟的接受度。它只是把当前条件折算成 0–100 分，
 * 最终是否成功在使节回朝时按当时条件重算；玩家可从因素表自行判断。
 */
export function acceptanceInfo(game, targetId, kind, memberId = null) {
  const target = game.polities[targetId];
  const player = getPlayerPolity(game);
  if (!target) return null;
  const mods = computeModifiers(game);
  const R = relationOf(game, game.playerId, targetId);
  const stubborn = target.traits?.stubborn || 0;
  const pPower = playerDiplomaticPower(game);
  const tPower = aiStrength(game, target);
  const ratio = pPower / Math.max(1, tPower);
  const fear = fearFactor(game, targetId);
  const cohesion = playerCohesion(game);
  // 名分不是空话：已在行的制度、已推广的技术与可用的治理容量，决定别邦是否相信
  // 并入后能“安其田里、保其衣冠”。没有这些，仅靠送礼修好很难换来一国之附。
  const activeIdeas = Object.values(game.ideas || {}).filter((s) => s.status === 'active').length;
  const diffusedTechs = Object.values(game.techs || {}).filter((t) => t.diffusion?.status === 'done').length;
  const statecraft = clamp(0.8 * activeIdeas + 0.5 * diffusedTechs + Math.max(0, getMaxCapacity(game) - 3) * 2, 0, 14);
  const targetRegionCount = Object.values(game.regions).filter((r) => r.ownerId === targetId).length;
  const sizePenalty = Math.max(0, targetRegionCount - 1) * 4;
  const minStatecraft = kind === 'accession' ? 6 : 7;
  const statecraftGap = Math.max(0, minStatecraft - statecraft);
  const factors = [];
  let score;
  let threshold;
  if (kind === 'accession') {
    const strength = clamp((ratio - 1) * 14, -10, 10);
    score = 24
      + 0.42 * R
      + 0.2 * (player.legitimacy - 50)
      + strength
      - 20 * stubborn
      + fear
      + mods.accessionBonus * 100
      + (player.form === 'tribal' ? 3 : 0)
      + (target.traits?.trade > 0.6 ? 2 : 0)
      + statecraft * 0.8
      - sizePenalty
      - statecraftGap * 10;
    threshold = 64;
    factors.push({ label: '邦交', value: 0.42 * R });
    factors.push({ label: '执政合法性', value: 0.2 * (player.legitimacy - 50) });
    factors.push({ label: '实力对比', value: strength });
    factors.push({ label: '对方秉性', value: -20 * stubborn });
    factors.push({ label: '外患压力', value: fear });
    factors.push({ label: '名分与制度', value: mods.accessionBonus * 100 + (player.form === 'tribal' ? 3 : 0) + (target.traits?.trade > 0.6 ? 2 : 0) });
    factors.push({ label: '在行制度、推广技术与治理容量', value: statecraft * 0.8 });
    factors.push({ label: '对方邦国规模', value: -sizePenalty });
    if (statecraftGap > 0) factors.push({ label: `名分未立（至少需 ${minStatecraft} 分名分，缺 ${statecraftGap}）`, value: -statecraftGap * 10 });
  } else {
    const strength = clamp((ratio - 1) * 6, -6, 6);
    score = 20
      + 0.5 * R
      + 0.18 * (player.legitimacy - 50)
      + 0.12 * (cohesion - 50)
      + strength
      - 18 * stubborn
      + fear * 0.8
      + mods.unionBonus * 100
      + (player.form === target.form ? 5 : 0)
      + (player.form === 'republic' ? 4 : 0)
      + statecraft * 0.6
      - Math.max(0, targetRegionCount - 1) * 3
      - statecraftGap * 10;
    threshold = 68;
    factors.push({ label: '邦交', value: 0.5 * R });
    factors.push({ label: '执政合法性', value: 0.18 * (player.legitimacy - 50) });
    factors.push({ label: '内部凝聚', value: 0.12 * (cohesion - 50) });
    factors.push({ label: '实力对比', value: strength });
    factors.push({ label: '对方秉性', value: -18 * stubborn });
    factors.push({ label: '外患压力', value: fear * 0.8 });
    factors.push({ label: '制度相近', value: mods.unionBonus * 100 + (player.form === target.form ? 5 : 0) + (player.form === 'republic' ? 4 : 0) });
    factors.push({ label: '在行制度、推广技术与治理容量', value: statecraft * 0.6 });
    factors.push({ label: '对方邦国规模', value: -Math.max(0, targetRegionCount - 1) * 3 });
    if (statecraftGap > 0) factors.push({ label: `名分未立（至少需 ${minStatecraft} 分名分，缺 ${statecraftGap}）`, value: -statecraftGap * 10 });
  }
  if (memberId) {
    const member = MEMBER_MAP[memberId];
    if (member?.tags?.includes('law')) { score += 4; factors.push({ label: '使节熟悉盟誓律令', value: 4 }); }
    if (member?.tags?.includes('commerce') && target.traits?.trade > 0.5) { score += 3; factors.push({ label: '使节通商情', value: 3 }); }
  }
  score = round1(clamp(score, 0, 100));
  return { kind, targetId, targetName: target.name, score, threshold, met: score >= threshold, factors, R, fear, cohesion };
}

export function goodwillGain(game, memberId, targetId) {
  const member = MEMBER_MAP[memberId];
  const target = game.polities[targetId];
  let raw = 10;
  const factors = [{ label: '常礼', value: 10 }];
  if (member?.tags?.includes('commerce')) { raw += 3; factors.push({ label: '使节通商情', value: 3 }); }
  if (member?.tags?.includes('law')) { raw += 2; factors.push({ label: '使节明盟誓', value: 2 }); }
  if (target?.traits?.trade > 0.6) { raw += 2; factors.push({ label: '对方重商', value: 2 }); }
  if (target?.traits?.stubborn > 0.7) { raw -= 2; factors.push({ label: '对方固执', value: -2 }); }
  return { gain: raw, factors };
}

/** 可派任务校验；返回未满足的原因列表。 */
export function missionBlockers(game, memberId, type, payload = {}) {
  const def = MISSION_DEFS[type];
  const blockers = [];
  const player = getPlayerPolity(game);
  const member = MEMBER_MAP[memberId];
  const state = game.team[memberId];
  if (!def || !member || !state) return ['未知任务或幕僚'];
  if (game.phase !== 'playing') blockers.push('本局已结束');
  if (state.busyMissionId) blockers.push(`${member.name}正在执行其他任务`);
  if (player.treasury < def.cost) blockers.push(`府库不足（需 ${def.cost}）`);
  if (type === 'investigate') {
    const node = payload.targetType === 'tech' ? TECH_MAP[payload.targetId] : IDEA_MAP[payload.targetId];
    const nodeState = payload.targetType === 'tech' ? game.techs[payload.targetId] : game.ideas[payload.targetId];
    if (!node || !nodeState) blockers.push('未知调查对象');
    else if (nodeState.investigated) blockers.push('此条已有调查档案');
    if (game.missions.some((m) => m.type === 'investigate' && m.targetType === payload.targetType && m.targetId === payload.targetId)) {
      blockers.push('已有人正在调查此条');
    }
  } else {
    const target = game.polities[payload.targetId];
    if (!target || !target.alive || target.id === game.playerId) blockers.push('没有这个邦国');
    else {
      if (isAtWar(game, game.playerId, target.id)) blockers.push('正在交战，使节无法前往');
      if (game.missions.some((m) => m.type !== 'investigate' && m.targetId === target.id)) blockers.push('已有使节在彼处');
      const R = relationOf(game, game.playerId, target.id);
      if (type === 'accession' && R < 25) blockers.push(`邦交过疏（内附谈判需邦交 ≥ 25，当前 ${R}）`);
      if (type === 'union' && R < 45) blockers.push(`互信不足（议盟需邦交 ≥ 45，当前 ${R}）`);
    }
  }
  return blockers;
}

export function makeMission(game, memberId, type, payload) {
  const def = MISSION_DEFS[type];
  const mission = {
    id: `_mission_${game.nextId}`,
    type,
    name: def.name,
    memberId,
    turnsLeft: def.turns,
    totalTurns: def.turns,
    startedTurn: game.turn,
    cost: def.cost,
    targetType: payload.targetType || null,
    targetId: payload.targetId,
  };
  return mission;
}
