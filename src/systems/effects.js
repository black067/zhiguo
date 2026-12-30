import { ALL_IDEAS, IDEA_MAP } from '../content/ideas.js';
import { TECHS, TECH_MAP } from '../content/techs.js';
import { POLITY_FORMS } from '../content/polities.js';
import { SELECTION_METHODS, STRUCTURES } from '../content/organizations.js';

export const BASE_CAPACITY = 3;

/**
 * 效果注册表。内容包里的 effects 只允许使用已注册的 key：
 * - 数值型效果：registerNumericEffect(key)，自动进入 mods[key]；
 * - 特殊效果：registerEffect(key, (mods, value, factor, ctx) => {})；
 * - 内容校验器会拒绝未注册 key。
 * 数值型 key 只是把数值汇总进 mods；要让它在玩法中生效，还需有系统消费这个 mods[key]。
 */
const EFFECT_APPLIERS = new Map();
export const NUMERIC_EFFECT_KEYS = [];
export const MOD_KEYS = NUMERIC_EFFECT_KEYS;

export function registerEffect(key, apply) {
  if (typeof apply !== 'function') throw new Error(`效果处理器必须是函数：${key}`);
  EFFECT_APPLIERS.set(key, apply);
}

export function registerNumericEffect(key) {
  if (!NUMERIC_EFFECT_KEYS.includes(key)) NUMERIC_EFFECT_KEYS.push(key);
  EFFECT_APPLIERS.set(key, (mods, value, factor) => {
    mods[key] = (mods[key] || 0) + value * factor;
  });
}

export function isRegisteredEffect(key) {
  return EFFECT_APPLIERS.has(key);
}

export function registeredEffectKeys() {
  return [...EFFECT_APPLIERS.keys()];
}

for (const key of [
  'taxBonus', 'foodBonus', 'growthBonus', 'knowledgeFlat', 'tradeBonus',
  'armyStrength', 'defenseBonus', 'colonyCostReduction', 'colonySpeedBonus',
  'integrateBonus', 'investigationBonus', 'diffusionRevenueBonus',
  'projectSpeedBonus', 'complianceBonus', 'famineRelief', 'healthBonus',
  'legitimacyPerTurn', 'orderBonus', 'belongingBonus', 'cohesionPerTurn',
  'accessionBonus', 'unionBonus', 'warExhaustionReduction', 'upkeepDiscount',
  'projectCostDiscount',
]) {
  registerNumericEffect(key);
}

// 制度类效果：容量只在制度“在行”时提供，不按落实分缩水。
registerEffect('capacity', (mods, value, _factor, ctx) => {
  if (ctx?.mode === 'idea' && ctx.active) mods.capacityBonus += value;
});

// 技术推广的固定收益：只在技术效果对象里使用；随转化/推广等级缩放。
registerEffect('revenueFlat', (mods, value, factor) => {
  mods.techRevenueBase += value * factor;
});

// 能力标记（例如 seaColony）。读方通过 mods.grants[key] 判断。
registerEffect('grants', (mods, value) => {
  for (const grant of value || []) mods.grants[grant] = true;
});

export function emptyMods() {
  const mods = {};
  for (const key of NUMERIC_EFFECT_KEYS) mods[key] = 0;
  mods.capacityBonus = 0;
  mods.techRevenueBase = 0;
  mods.extraUpkeep = 0;
  mods.grants = {};
  mods.activePolicyIds = [];
  mods.astrayPolicyIds = [];
  return mods;
}

export function applyEffectObject(mods, effects, factor, ctx = {}) {
  if (!effects || factor <= 0) return;
  for (const [key, value] of Object.entries(effects)) {
    const applier = EFFECT_APPLIERS.get(key);
    if (!applier) throw new Error(`未注册的效果：${key}`);
    applier(mods, value, factor, ctx);
  }
}

export function getPlayerPolity(game) {
  return game.polities[game.playerId];
}

export function ideaStanding(game, ideaId) {
  const state = game.ideas[ideaId];
  return state && (state.status === 'active' || state.status === 'astray');
}

/**
 * 汇总玩家当前真正生效的政体、制度/文化、技术效果。
 * 在行制度按落实分缩放收益；走样制度只剩很弱收益并产生走样维护费；
 * 科技原理不给任何加成，转化与推广分别按等级生效。
 */
export function computeModifiers(game) {
  const player = getPlayerPolity(game);
  const form = POLITY_FORMS[player.form];
  const mods = emptyMods();

  if (form?.effects) applyEffectObject(mods, form.effects, 1, { mode: 'form' });
  if (form?.capacityBonus) mods.capacityBonus += form.capacityBonus;

  for (const idea of ALL_IDEAS) {
    const state = game.ideas[idea.id];
    if (!state || !ideaStanding(game, idea.id)) continue;
    const active = state.status === 'active';
    const factor = active ? state.score / 100 : Math.min(0.24, state.score / 250);
    if (active) mods.activePolicyIds.push(idea.id);
    else mods.astrayPolicyIds.push(idea.id);
    if (idea.effects) applyEffectObject(mods, idea.effects, factor, { mode: 'idea', active });
    mods.extraUpkeep += ((idea.distortion?.extraCost || 0) * (state.deviation || 0)) / 100;
  }

  for (const tech of TECHS) {
    const state = game.techs[tech.id];
    if (!state) continue;
    if (state.conversion.status === 'done' && tech.effects?.convert) {
      applyEffectObject(mods, tech.effects.convert, state.conversion.grade || 0, { mode: 'tech', stage: 'convert' });
    }
    if (state.diffusion.status === 'done' && tech.effects?.diffuse) {
      applyEffectObject(mods, tech.effects.diffuse, state.diffusion.grade || 0, { mode: 'tech', stage: 'diffuse' });
    }
  }
  return mods;
}

export function getMaxCapacity(game) {
  return BASE_CAPACITY + computeModifiers(game).capacityBonus;
}

export function getCapacityUsed(game) {
  const activeProjects = game.projects.filter((p) => p.status === 'active').length;
  const standing = Object.values(game.ideas).filter((p) => p.status === 'active' || p.status === 'astray').length;
  return activeProjects + standing;
}

export function getStandingPolicyCost(game) {
  let cost = 0;
  for (const idea of ALL_IDEAS) {
    const state = game.ideas[idea.id];
    if (!state) continue;
    if (state.status === 'active' || state.status === 'astray') {
      cost += state.standingCost || 0;
      cost += ((idea.distortion?.extraCost || 0) * (state.deviation || 0)) / 100;
    }
  }
  return cost;
}

export function getPolicyEffects(game, id) {
  return IDEA_MAP[id]?.effects || {};
}

export function getTechEffects(game, id) {
  return TECH_MAP[id]?.effects || {};
}

export function describeSelectionStructure(org) {
  if (!org) return '未定';
  return `${SELECTION_METHODS[org.selection]?.name || org.selection} / ${STRUCTURES[org.structure]?.name || org.structure}`;
}
