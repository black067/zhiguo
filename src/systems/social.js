import { clamp } from '../core/util.js';
import { SELECTION_METHODS, STRUCTURES } from '../content/organizations.js';
import { FACTION_NAMES } from './glossary.js';

export function shiftFaction(game, polityId, key, delta) {
  const polity = game.polities[polityId];
  if (!polity?.factions || !(key in polity.factions)) return 0;
  const before = polity.factions[key];
  polity.factions[key] = clamp(before + delta, 0, 100);
  return polity.factions[key] - before;
}

/**
 * 按 faction 对象移动派系支持。正负都按 factor 缩放，返回可读的变化列表。
 * factor 通常来自落实分；负面效果不会被压缩为 0。
 */
export function applyFactionShifts(game, polityId, factions, factor = 1, distortionFactions = null, distortionFactor = 0) {
  const parts = [];
  const all = { ...(factions || {}) };
  for (const [key, value] of Object.entries(distortionFactions || {})) {
    all[key] = (all[key] || 0) + value * distortionFactor;
  }
  for (const [key, value] of Object.entries(all)) {
    if (!value) continue;
    const delta = shiftFaction(game, polityId, key, value * factor);
    if (Math.abs(delta) >= 0.05) {
      parts.push(`${FACTION_NAMES[key] || key}${delta > 0 ? '+' : '−'}${Math.abs(delta).toFixed(1)}`);
    }
  }
  return parts;
}

export function orgFactionShifts(org) {
  const merged = {};
  const sel = SELECTION_METHODS[org?.selection];
  const str = STRUCTURES[org?.structure];
  for (const [key, value] of Object.entries(sel?.factions || {})) merged[key] = (merged[key] || 0) + value;
  for (const [key, value] of Object.entries(str?.factions || {})) merged[key] = (merged[key] || 0) + value;
  return merged;
}

export function grantUnlocks(game, unlocks) {
  const granted = [];
  for (const unlock of unlocks || []) {
    if (unlock.type === 'selection' && !game.unlocks.selections.includes(unlock.id)) {
      game.unlocks.selections.push(unlock.id);
      granted.push(`选拔机制·${SELECTION_METHODS[unlock.id]?.name || unlock.id}`);
    } else if (unlock.type === 'structure' && !game.unlocks.structures.includes(unlock.id)) {
      game.unlocks.structures.push(unlock.id);
      granted.push(`组织架构·${STRUCTURES[unlock.id]?.name || unlock.id}`);
    }
  }
  return granted;
}

export function grantFormUnlocks(game, form) {
  const granted = [];
  for (const id of form?.unlocks?.selections || []) {
    if (!game.unlocks.selections.includes(id)) {
      game.unlocks.selections.push(id);
      granted.push(`选拔机制·${SELECTION_METHODS[id]?.name || id}`);
    }
  }
  for (const id of form?.unlocks?.structures || []) {
    if (!game.unlocks.structures.includes(id)) {
      game.unlocks.structures.push(id);
      granted.push(`组织架构·${STRUCTURES[id]?.name || id}`);
    }
  }
  return granted;
}

function optionUnlockMet(game, unlock) {
  if (!unlock) return false;
  const player = game.polities[game.playerId];
  if (unlock.type === 'policy' || unlock.type === 'culture') return game.ideas[unlock.id]?.status === 'active';
  if (unlock.type === 'tech') return game.techs[unlock.id]?.studied === true;
  if (unlock.type === 'polity') return player.form === unlock.id;
  return false;
}

/**
 * 选项自身声明的解锁条件（unlock: {type, id}）达到时自动入库，永久保留。
 * 这样新增选拔机制/组织架构时，只需在选项数据里写条件，不必改引擎或别的政策文件。
 */
export function syncOptionUnlocks(game) {
  const granted = [];
  for (const [bucket, defs, label] of [
    ['selections', SELECTION_METHODS, '选拔机制'],
    ['structures', STRUCTURES, '组织架构'],
  ]) {
    for (const [id, def] of Object.entries(defs)) {
      if (game.unlocks[bucket].includes(id)) continue;
      if (!optionUnlockMet(game, def.unlock)) continue;
      game.unlocks[bucket].push(id);
      granted.push(`${label}·${def.name}`);
    }
  }
  return granted;
}

export function changeLegitimacy(game, polityId, delta) {
  const polity = game.polities[polityId];
  if (!polity) return 0;
  const before = polity.legitimacy;
  polity.legitimacy = clamp(before + delta, 0, 100);
  return polity.legitimacy - before;
}

export function changeGoodwill(game, polityId, key, delta) {
  const polity = game.polities[polityId];
  if (!polity) return 0;
  const before = polity[key] ?? 0;
  polity[key] = clamp(before + delta, 0, 100);
  return polity[key] - before;
}
