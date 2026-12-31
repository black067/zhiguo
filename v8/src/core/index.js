/**
 * 《执国》v8.1 内核入口（W0 工程地基；完整游戏六环规则尚未实现，W1+ 填充）。
 *
 * 纯 ESM、零 node:* 依赖（可被 esbuild 打包进浏览器 bundle）。canonical 通过
 * `ensureCanonical()` 动态 import `v8/src/content/canonical/index.js`（esbuild 可静态打包）。
 *
 * 快速用法：
 *   import { ensureCanonical, createGame, advancePeriod, serializeGame, loadGame, getSummary } from './v8/src/core/index.js';
 *   await ensureCanonical();
 *   const state = createGame({ seatId: 'seat.<...>', seed: 7 });   // 或 await createGameAsync(...)
 *   advancePeriod(state, { periods: 1 });                          // 推进一拍（W0 只走时钟/边界/日志）
 *   const json = serializeGame(state);
 *   const back = loadGame(json);                                   // 与 state 深度相等、可复现
 *
 * 边界（诚实）：W0 只实现状态模型、确定性 RNG、时钟与 tick 顺序骨架、类型化谓词/效果钩子接口、
 * 存档往返、LOD 占位。六环完整规则、数值、平衡、AI 与 120 席内容均未实现（W1+）。
 */

export { CoreError, isCoreError } from './errors.js';
export * from './constants.js';
export * from './rng.js';
export * from './clock.js';
export * from './canonical.js';
// W7：20c 世纪扩展注册/元数据/内容加载（不改 canonical；主盘行为不变）
export * from './extension.js';
export * from './state.js';
export * from './tick.js';
export * from './hooks.js';
export * from './lod.js';
export * from './save.js';
// W1 规则层（最低可运行骨架；不自动注册 tick 钩子，未 enableRules/无 content 时 W0 行为不变）
export * from './rules/index.js';
