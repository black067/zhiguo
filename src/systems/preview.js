import { buildProjectContext, evaluateOrg } from './org.js';
import { getPlayerPolity } from './effects.js';

/**
 * 界面用的立项预演：与结算使用同一个 evaluateOrg 与同一份项目基准参数。
 * 返回 { context, forecast }；不修改游戏状态。
 */
export function previewOrg(game, spec, selection, structure) {
  const context = buildProjectContext(game, { type: spec.type, targetRegionId: spec.targetRegionId || null });
  const forecast = evaluateOrg({
    type: spec.type,
    selection,
    structure,
    difficulty: spec.difficulty,
    duration: spec.duration,
    baseCost: spec.baseCost,
    context,
    form: getPlayerPolity(game).form,
  });
  return { context, forecast };
}

export function previewIdea(game, idea, selection, structure, { redo = false } = {}) {
  const base = idea.project;
  const spec = redo
    ? { type: 'policy', difficulty: Math.max(1, base.difficulty - 1), duration: 2, baseCost: Math.max(4, Math.round(base.cost * 0.7)), targetRegionId: null }
    : { type: 'policy', difficulty: base.difficulty, duration: base.duration, baseCost: base.cost, targetRegionId: null };
  return previewOrg(game, spec, selection, structure);
}
