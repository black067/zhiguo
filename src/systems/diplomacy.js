import { clamp, round1 } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { computeModifiers, getMaxCapacity, getPlayerPolity } from './effects.js';
import { aiStrength, playerDiplomaticPower } from './power.js';
import { playerCohesion, relationOf } from './selectors.js';
import { getUnknownBranches, isDiscoveryKind, exploreMissionTargetName } from './discovery.js';

export const MISSION_DEFS = {
  investigate: { name: '调查', turns: 2, cost: 8, blurb: '查阅旧档、走访遗老、比勘案例，带回史料与执行关窍。' },
  explore: { name: '访求', turns: 2, cost: 6, blurb: '遣人负笈乡野，访求未载之典籍；历 2 季，费 6 金。' },
  goodwill: { name: '修好', turns: 1, cost: 8, blurb: '携礼出使，增进邦交。' },
  accession: { name: '内附谈判', turns: 2, cost: 16, blurb: '劝说对方和平并入本国，保留其地方体面与自治。' },
  union: { name: '议盟', turns: 2, cost: 18, blurb: '商议以盟约合成一国，对方保留高度自治。' },
};

export function missionTargetName(game, type, entry) {
  if (type === 'explore' || entry?.type === 'explore') {
    return exploreMissionTargetName(entry?.targetType || entry?.kind);
  }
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
export function acceptanceInfo(game, targetId, kind) {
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
  score = round1(clamp(score, 0, 100));
  return { kind, targetId, targetName: target.name, score, threshold, met: score >= threshold, factors, R, fear, cohesion };
}

/**
 * 修好所得。只有常礼与对方秉性，不再有人物加成。
 * 旧调用 (game, memberId, targetId) 仍兼容：检测到第三参时以第三参为目标。
 */
export function goodwillGain(game, targetId, legacyTargetId) {
  if (legacyTargetId !== undefined && legacyTargetId !== null) targetId = legacyTargetId;
  const target = game.polities[targetId];
  let raw = 10;
  const factors = [{ label: '常礼', value: 10 }];
  if (target?.traits?.trade > 0.6) { raw += 2; factors.push({ label: '对方重商', value: 2 }); }
  if (target?.traits?.stubborn > 0.7) { raw -= 2; factors.push({ label: '对方固执', value: -2 }); }
  return { gain: raw, factors };
}

/**
 * 可派任务校验（v3：不再有幕僚，也不占人）；返回未满足的原因列表。
 * 新签名 (game, type, payload)；payload：investigate { targetType, targetId }、
 * explore { kind }、出使 { targetId }。旧调用若还多传 memberId 会因 type 错位得到“未知任务类型”，不会崩溃。
 */
export function missionBlockers(game, type, payload = {}) {
  const def = MISSION_DEFS[type];
  const blockers = [];
  if (!def) return ['未知任务类型'];
  const data = payload && typeof payload === 'object' ? payload : {};
  const player = getPlayerPolity(game);
  if (game.phase !== 'playing') blockers.push('本局已结束');
  if (player.treasury < def.cost) blockers.push(`府库不足（需 ${def.cost}）`);
  if (type === 'explore') {
    // 访求没有邦国目标：kind 必传；同一卷（kind）同时只允许一项访求在途。
    const kind = data.kind ?? data.targetType;
    if (!isDiscoveryKind(kind)) {
      blockers.push('未知的访求方向');
    } else {
      if (getUnknownBranches(game, kind).length === 0) blockers.push('此卷已无未闻之流派');
      if (game.missions.some((m) => m.type === 'explore' && m.targetType === kind)) blockers.push('此卷已有访求在途');
    }
  } else if (type === 'investigate') {
    // 调查无人物：同一目标同时只允许一个在途调查。
    const targetType = data.targetType === 'tech' ? 'tech' : 'idea';
    const node = targetType === 'tech' ? TECH_MAP[data.targetId] : IDEA_MAP[data.targetId];
    const nodeState = targetType === 'tech' ? game.techs[data.targetId] : game.ideas[data.targetId];
    if (!node || !nodeState) blockers.push('未知调查对象');
    else if (nodeState.investigated) blockers.push('此条已有调查档案');
    if (game.missions.some((m) => m.type === 'investigate' && m.targetType === targetType && m.targetId === data.targetId)) {
      blockers.push('已有人正在调查此条');
    }
  } else {
    // 出使：同一邦国同时只允许一项出使任务在途（调查/访求不占使团）。
    const target = game.polities[data.targetId];
    if (!target || !target.alive || target.id === game.playerId) blockers.push('没有这个邦国');
    else {
      if (isAtWar(game, game.playerId, target.id)) blockers.push('正在交战，使节无法前往');
      if (game.missions.some((m) => m.type !== 'investigate' && m.type !== 'explore' && m.targetId === target.id)) blockers.push('已有使节在彼处');
      const R = relationOf(game, game.playerId, target.id);
      if (type === 'accession' && R < 25) blockers.push(`邦交过疏（内附谈判需邦交 ≥ 25，当前 ${R}）`);
      if (type === 'union' && R < 45) blockers.push(`互信不足（议盟需邦交 ≥ 45，当前 ${R}）`);
    }
  }
  return blockers;
}

/** 构造任务对象（不写入 game；调用方自行 makeId / push / 扣费）。v3 任务没有任何人物字段。 */
export function makeMission(game, type, payload = {}) {
  const def = MISSION_DEFS[type];
  if (!def) throw new Error(`未知任务类型：${type}`);
  const data = payload && typeof payload === 'object' ? payload : {};
  const isExplore = type === 'explore';
  const mission = {
    id: `_mission_${game.nextId}`,
    type,
    name: def.name,
    turnsLeft: def.turns,
    totalTurns: def.turns,
    startedTurn: game.turn,
    cost: def.cost,
    targetType: isExplore ? (data.kind || data.targetType || null) : (data.targetType || null),
    targetId: isExplore ? null : (data.targetId ?? null),
  };
  return mission;
}
