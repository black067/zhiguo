import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { POLITY_FORMS } from '../content/polities.js';
import { getPlayerPolity } from './effects.js';
import { FACTION_NAMES, factionName } from './glossary.js';

/**
 * 条件注册表。新增一种条件只需 registerCondition(key, handler)，
 * handler(game, value, allConditions) 返回 [{label, met}]。
 * 内容包只写数据，不需要改引擎。
 */
const CONDITION_HANDLERS = new Map();

export function registerCondition(key, handler) {
  if (typeof handler !== 'function') throw new Error(`条件处理器必须是函数：${key}`);
  CONDITION_HANDLERS.set(key, handler);
}

export function isRegisteredCondition(key) {
  return CONDITION_HANDLERS.has(key);
}

export function registeredConditionKeys() {
  return [...CONDITION_HANDLERS.keys()];
}

export function conditionsChecklist(game, conditions = {}) {
  const checks = [];
  for (const [key, handler] of CONDITION_HANDLERS) {
    if (!Object.prototype.hasOwnProperty.call(conditions, key)) continue;
    const result = handler(game, conditions[key], conditions);
    if (Array.isArray(result)) checks.push(...result);
    else if (result) checks.push(result);
  }
  return checks;
}

export function conditionsBlockers(game, conditions = {}) {
  return conditionsChecklist(game, conditions).filter((c) => !c.met).map((c) => c.label);
}

function countPlayerRegions(game) {
  return Object.values(game.regions).filter((r) => r.ownerId === game.playerId).length;
}

registerCondition('policies', (game, ids) => (ids || []).map((id) => ({
  label: `${IDEA_MAP[id]?.name || id} 在行`,
  met: game.ideas[id]?.status === 'active',
})));

registerCondition('culture', (game, ids) => (ids || []).map((id) => ({
  label: `${IDEA_MAP[id]?.name || id} 在行`,
  met: game.ideas[id]?.status === 'active',
})));

registerCondition('techs', (game, ids) => (ids || []).map((id) => ({
  label: `${TECH_MAP[id]?.name || id} 已研习`,
  met: game.techs[id]?.studied === true,
})));

registerCondition('minLegitimacy', (game, required) => {
  const value = getPlayerPolity(game).legitimacy;
  return { label: `合法性 ≥ ${required}（当前 ${Math.round(value)}）`, met: value >= required };
});

registerCondition('minTreasury', (game, required) => {
  const value = getPlayerPolity(game).treasury;
  return { label: `府库 ≥ ${required}（当前 ${Math.round(value)}）`, met: value >= required };
});

registerCondition('minGrain', (game, required) => {
  const value = getPlayerPolity(game).grain;
  return { label: `粮秣 ≥ ${required}（当前 ${Math.round(value)}）`, met: value >= required };
});

registerCondition('minControl', (game, required) => {
  const value = countPlayerRegions(game);
  return { label: `控制区域 ≥ ${required}（当前 ${value}）`, met: value >= required };
});

registerCondition('minFaction', (game, required) => {
  const player = getPlayerPolity(game);
  return Object.entries(required || {}).map(([key, value]) => ({
    label: `${factionName(key)}支持 ≥ ${value}（当前 ${Math.round(player.factions[key] ?? 0)}）`,
    met: (player.factions[key] ?? 0) >= value,
  }));
});

registerCondition('excludeForms', (game, forms) => {
  const player = getPlayerPolity(game);
  const names = (forms || []).map((f) => POLITY_FORMS[f]?.name || f).join('、');
  return { label: `国体不得为：${names}`, met: !(forms || []).includes(player.form) };
});

registerCondition('allowedForms', (game, forms) => {
  const player = getPlayerPolity(game);
  const names = (forms || []).map((f) => POLITY_FORMS[f]?.name || f).join('、');
  return { label: `国体须为：${names}`, met: (forms || []).includes(player.form) };
});

export { FACTION_NAMES };
