/**
 * 确定性 RNG（单 PRNG 种子/局）。
 *
 * 设计口径（systems v81 附录 B 5.4 / G.6）：
 *  - 随机**只**发生在事件层（气候/收成/疫病/战役/继承/发现/外部冲击等，有条件概率与前兆）；
 *  - 结构层（关系/人口/传播/思潮生成条件/目标检验/走样方向）由规则/状态/证据决定，**不掷骰**；
 *  - 同种子 + 同操作 → 可复现；改种子 → 分布。
 *
 * W0 实现：mulberry32（32 位状态，纯函数式步进，状态存入 state.rng 以便存档复现）。
 * 事件层入口：rollEvent / chanceEvent（会留痕到 state.rng.rolls 与 state.log）；
 * 结构层代码不得调用它们。advanceYear 等默认路径不碰 RNG（由测试断言 draws 不变）。
 */

import { CoreError } from './errors.js';

/** @param {number} s 内部 32 位状态 @returns {number} [0,1) */
function step(s) {
  let a = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return { next: a, value: ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
}

/**
 * 把 seed（安全整数或字符串）转为 32 位内部状态。纯函数、确定性。
 * @param {number|string} seed
 * @returns {number} 有符号 32 位整数
 */
export function seedToInt(seed) {
  if (typeof seed === 'number') {
    if (!Number.isSafeInteger(seed)) throw new CoreError('E_SEED_INVALID', `seed 必须是安全整数或字符串，收到：${seed}`);
    return seed | 0;
  }
  if (typeof seed === 'string') {
    if (seed.length === 0) throw new CoreError('E_SEED_INVALID', 'seed 字符串不能为空');
    // FNV-1a 32-bit
    let h = 0x811c9dc5;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h | 0;
  }
  throw new CoreError('E_SEED_INVALID', `seed 必须是安全整数或字符串，收到：${typeof seed}`);
}

/**
 * 校验 seed 类型（不转状态）。
 * @param {unknown} seed
 */
export function assertValidSeed(seed) {
  seedToInt(/** @type {number|string} */ (seed));
}

/**
 * 创建独立的 RNG 对象（不绑定 state；用于纯函数测试/事件层）。
 * @param {number|string} seed
 */
export function createRng(seed) {
  const state = seedToInt(seed);
  let s = state;
  return {
    seed,
    get state() {
      return s;
    },
    get draws() {
      return 0;
    },
    next() {
      const r = step(s);
      s = r.next;
      return r.value;
    },
  };
}

/**
 * 取下一个 [0,1) 随机数（事件层）。
 * @param {{rng:{state:number,draws:number}}} state
 * @returns {number}
 */
export function nextRandom(state) {
  const r = step(state.rng.state | 0);
  state.rng.state = r.next;
  state.rng.draws = (state.rng.draws | 0) + 1;
  return r.value;
}

/**
 * 事件层掷骰并留痕（唯一推荐的事件层随机入口）。
 * 会记录到 state.rng.rolls 与 state.log；返回 [0,1)。
 * @param {any} state
 * @param {string} label 事件/判定名称（可追溯）
 * @param {Record<string, unknown>} [meta] 附加诊断（如概率/条件）
 * @returns {number}
 */
export function rollEvent(state, label, meta = undefined) {
  if (typeof label !== 'string' || label.length === 0) {
    throw new CoreError('E_RNG_LABEL', 'rollEvent 需要非空 label（可追溯）');
  }
  const value = nextRandom(state);
  const roll = { year: state.currentYear, label, value };
  if (meta && typeof meta === 'object') roll.meta = meta;
  state.rng.rolls.push(roll);
  state.log.push({
    seq: ++state.counters.seq.log,
    year: state.currentYear,
    kind: 'event_roll',
    label,
    value,
  });
  return value;
}

/**
 * 事件层条件概率判定：以 [0,1) 掷骰，< probability 为真。同样留痕。
 * @param {any} state
 * @param {number} probability 0..1
 * @param {string} label
 * @param {Record<string, unknown>} [meta]
 * @returns {boolean}
 */
export function chanceEvent(state, probability, label, meta = undefined) {
  if (typeof probability !== 'number' || !Number.isFinite(probability) || probability < 0 || probability > 1) {
    throw new CoreError('E_RNG_PROBABILITY', `chanceEvent 的 probability 必须在 [0,1]，收到：${probability}`);
  }
  const value = rollEvent(state, label, { ...(meta || {}), probability });
  return value < probability;
}
