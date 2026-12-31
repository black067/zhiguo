/**
 * 存档/读档（JSON；版本化；确定性往返）。
 *
 * 存档信封：{ format: 'zhiguo-save', formatVersion: 1, stateSchemaVersion: 1, state }
 *  - 不写时间戳/随机 id → 同一状态序列化结果逐字节一致（可做确定性回放/对拍）。
 *  - state 为纯数据（无 Map/Set/函数/undefined）；JSON 往返后与该状态深度相等。
 *  - 版本不符抛 CoreError：E_SAVE_FORMAT / E_SAVE_VERSION / E_STATE_VERSION / E_STATE_INVALID。
 *  - W0 无旧版本迁移（只支持 formatVersion 1）；旧 v5/C′ 存档不兼容（设计如此）。
 */

import { CoreError } from './errors.js';
import { SAVE_FORMAT, SAVE_FORMAT_VERSION, STATE_FORMAT } from './constants.js';
import { validateState } from './state.js';

/**
 * 状态 → 确定性 JSON 字符串（含信封）。
 * @param {any} state
 * @returns {string}
 */
export function serializeGame(state) {
  validateState(state);
  return JSON.stringify({
    format: SAVE_FORMAT,
    formatVersion: SAVE_FORMAT_VERSION,
    stateSchemaVersion: state.meta.schemaVersion,
    state,
  });
}

/** saveGame 是 serializeGame 的别名（UI 更常用的叫法）。 */
export const saveGame = serializeGame;

/**
 * JSON 字符串（或信封对象）→ state。返回的 state 与读档前深度相等。
 * 也接受裸 state（meta.format===zhiguo-game-state）以方便测试/夹具，但仍做完整校验。
 * @param {string|object} input
 * @returns {any}
 */
export function loadGame(input) {
  let env;
  if (typeof input === 'string') {
    try {
      env = JSON.parse(input);
    } catch (err) {
      throw new CoreError('E_SAVE_FORMAT', `存档不是合法 JSON：${err instanceof Error ? err.message : String(err)}`);
    }
  } else {
    env = input;
  }
  if (!env || typeof env !== 'object' || Array.isArray(env)) {
    throw new CoreError('E_SAVE_FORMAT', '存档必须是 JSON 字符串或对象');
  }
  // 裸 state 也接受（但必须通过 validateState）。
  if (env.meta && env.meta.format === STATE_FORMAT) {
    validateState(env);
    return env;
  }
  if (env.format !== SAVE_FORMAT) {
    throw new CoreError('E_SAVE_FORMAT', `存档 format 应为 ${SAVE_FORMAT}，收到：${String(env.format)}`);
  }
  if (env.formatVersion !== SAVE_FORMAT_VERSION) {
    throw new CoreError('E_SAVE_VERSION', `存档 formatVersion 不支持：${String(env.formatVersion)}（W0 只支持 ${SAVE_FORMAT_VERSION}；旧版不迁移）`, {
      supported: SAVE_FORMAT_VERSION,
    });
  }
  const state = env.state;
  if (!state || typeof state !== 'object') throw new CoreError('E_SAVE_FORMAT', '存档信封缺少 state');
  try {
    validateState(state);
  } catch (err) {
    if (err instanceof CoreError) throw err;
    throw new CoreError('E_STATE_INVALID', `存档 state 校验失败：${err instanceof Error ? err.message : String(err)}`);
  }
  return state;
}

/** deserializeGame 是 loadGame 的别名。 */
export const deserializeGame = loadGame;
