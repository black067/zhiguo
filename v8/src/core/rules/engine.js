/**
 * 规则层开关：把 W1/W2 规则挂到 W0 tick 钩子上。
 * W2 注册五个阶段：
 *   flow             runFlowStage（内容 flowRules 的年度领域量流量）
 *   phi              runPhiStage（候选思潮过闸生成）
 *   execution        runExecutionStage（W1：条款/义务执行）
 *   periodSettlement 关系/领域量结算（W1）+ 目标期检验（W2 goals，phase='period'）
 *   generationCheck  目标代检验（W2 goals，phase='generation'）
 * 钩子只对 state.rules.enabled===true 的 state 生效（未 enable/无 content 的 W0 state 保持 W0 行为；
 * 但 tickLog 的 ran 标记会显示钩子已挂载）。enableRules 幂等；disableRules 移除全部五个钩子。
 */

import { registerTickHooks } from '../tick.js';
import { runExecutionStage } from './execution.js';
import { runPeriodSettlementStage } from './settlement.js';
import { runFlowStage } from './flow.js';
import { runPhiStage } from './phi.js';
import { runGoalCheckStage } from './goals.js';
import { runEventsStage } from './events.js';
import { runEndingStage } from './failure.js';
import { ensureRules } from './config.js';

let rulesEnabled = false;

/** 期边界：先关系/领域量结算，再目标检验（phase='period'）。规则未启用的 state 返回 false（ran:false）。 */
export function runPeriodBoundary(state, ctx) {
  if (!(state && state.rules && state.rules.enabled === true)) return false;
  runPeriodSettlementStage(state, ctx);
  runGoalCheckStage(state, { ...(ctx && typeof ctx === 'object' ? ctx : {}), phase: 'period' });
  return undefined;
}

/** 代边界：目标检验（phase='generation'）。规则未启用的 state 返回 false（ran:false）。 */
export function runGenerationBoundary(state, ctx) {
  if (!(state && state.rules && state.rules.enabled === true)) return false;
  runGoalCheckStage(state, { ...(ctx && typeof ctx === 'object' ? ctx : {}), phase: 'generation' });
  return undefined;
}

/**
 * @param {any} [state]
 * @returns {boolean}
 */
export function enableRules(state = undefined) {
  registerTickHooks({
    flow: runFlowStage,
    events: runEventsStage, // W5：事件/年步短事件窗/节点（无 eventDefs/nodeDefs 且无 pending → 返回 false，不改 tickLog/状态）
    ending: runEndingStage, // W6：自动失败/崩解判定（无 failureConditions/已 ending → 返回 false，不改 tickLog/状态）
    phi: runPhiStage,
    execution: runExecutionStage,
    periodSettlement: runPeriodBoundary,
    generationCheck: runGenerationBoundary,
  });
  rulesEnabled = true;
  if (state) {
    ensureRules(state);
    state.rules.enabled = true;
    if (state.rules.installedAtYear === null || state.rules.installedAtYear === undefined) state.rules.installedAtYear = state.currentYear;
  }
  return true;
}

/** 注销 W1/W2 规则钩子（测试/切回 W0 行为）。 */
export function disableRules() {
  registerTickHooks({ flow: null, events: null, ending: null, phi: null, execution: null, periodSettlement: null, generationCheck: null });
  rulesEnabled = false;
}

/** 进程内是否已 enableRules。 */
export function isRulesEnabled() {
  return rulesEnabled === true;
}
