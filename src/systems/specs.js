import { REFORM_BASE } from '../content/polities.js';

export const RECRUIT_RULES = {
  costPerThousand: 22,
  popPerThousand: 0.35,
  minUnits: 1,
  maxUnits: 5,
};

/**
 * 各类立项的基准参数。引擎立项与界面预演都从这里取，
 * 避免“界面显示一套、实际结算另一套”。新项目类型请在各自模块中给出同类 spec。
 */
export function ideaSpec(idea, { redo = false } = {}) {
  if (!redo) {
    return {
      type: 'policy',
      difficulty: idea.project.difficulty,
      duration: idea.project.duration,
      baseCost: idea.project.cost,
      targetRegionId: null,
    };
  }
  return {
    type: 'policy',
    difficulty: Math.max(1, idea.project.difficulty - 1),
    duration: 2,
    baseCost: Math.max(4, Math.round(idea.project.cost * 0.7)),
    targetRegionId: null,
  };
}

export function techSpec(tech, stage) {
  const base = stage === 'convert' ? tech.convertProject : tech.diffuseProject;
  return {
    type: stage === 'convert' ? 'convert' : 'diffuse',
    difficulty: base.difficulty,
    duration: base.duration,
    baseCost: base.cost,
    targetRegionId: null,
  };
}

export function campaignBaseCost(game) {
  return 10 + Math.round((game.polities[game.playerId].troops || 0) / 1000);
}

export function warSpec(game, { difficulty = 2, targetRegionId = null } = {}) {
  return {
    type: 'war',
    difficulty,
    duration: 1,
    baseCost: campaignBaseCost(game),
    targetRegionId,
  };
}

export function colonySpec(region, { type = 'colony' } = {}) {
  return {
    type,
    difficulty: region.colony.difficulty,
    duration: region.colony.duration,
    baseCost: Math.max(4, Math.round(region.colony.cost * 0.28)),
    targetRegionId: region.id,
  };
}

export function colonyUpfront(region, forecast) {
  return Math.round(region.colony.cost * 0.6 * (1 - forecast.costReduction));
}

export function integrateSpec(regionId) {
  return { type: 'integrate', difficulty: 2, duration: 3, baseCost: 9, targetRegionId: regionId };
}

export function reformSpec() {
  return {
    type: 'reform',
    difficulty: REFORM_BASE.difficulty,
    duration: REFORM_BASE.duration,
    baseCost: REFORM_BASE.cost,
    targetRegionId: null,
  };
}

export function reformCooldownUntil(game) {
  return game.polities[game.playerId].reformCooldownUntil || 0;
}
