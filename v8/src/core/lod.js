/**
 * LOD 分层占位接口（W0 只有结构/列表/上限校验；不实现 AI 与升降级数值一致性，W1+）。
 *
 * L0 世界体系/全球 → L1 大区/政体聚合（约 60–80，预算）→ L2 活跃政体/区域（3–8，含玩家；玩家固定 L2）
 * → L3 焦点/地方（按需）。同本体：L1↔L2 可展开（不凭空造值）、降级留合计/证据（W1+ 规则）。
 * AI 同谓词/同规则/无隐藏加成（W1+ 由 AI 模块实现）；LOD 变更入 lodLog 可回放。
 */

import { CoreError } from './errors.js';
import { LOD_LEVELS, LOD_LIMITS } from './constants.js';

/**
 * 读取 LOD 快照（副本）。
 * @param {any} state
 */
export function getLod(state) {
  return {
    player: state.lod.player,
    playerLevel: 'L2',
    focus: [...state.lod.focus],
    detailed: [...state.lod.detailed],
    aggregate: [...state.lod.aggregate],
    global: state.lod.global === true,
    levels: LOD_LEVELS.map((l) => ({ ...l })),
    limits: { ...LOD_LIMITS },
  };
}

/**
 * 归一化 id 列表（去空、去重、保序）。
 * @param {any} value @param {string} field
 */
function idList(value, field) {
  if (!Array.isArray(value)) throw new CoreError('E_LOD_INVALID', `lod.${field} 必须是字符串数组`);
  const out = [];
  for (const v of value) {
    if (typeof v !== 'string' || v.length === 0) throw new CoreError('E_LOD_INVALID', `lod.${field} 只能含非空字符串 id`);
    if (!out.includes(v)) out.push(v);
  }
  return out;
}

/**
 * 设置 LOD 列表（W0 占位）：focus(L3) / detailed(L2) / aggregate(L1)。
 * 玩家席位恒在 detailed（自动补入）；detailed ≤ 8、aggregate ≤ 80（设计预算上限）。
 * 下限（L2 3–8 / L1 60–80）W0 不强制（无内容实体）；不凭空造值。
 * @param {any} state
 * @param {{focus?:string[], detailed?:string[], aggregate?:string[]}} changes
 */
export function setLod(state, changes = {}) {
  if (!changes || typeof changes !== 'object' || Array.isArray(changes)) {
    throw new CoreError('E_LOD_INVALID', 'setLod 需要对象：{ focus?, detailed?, aggregate? }');
  }
  const allowedKeys = ['focus', 'detailed', 'aggregate'];
  for (const k of Object.keys(changes)) {
    if (!allowedKeys.includes(k)) throw new CoreError('E_LOD_INVALID', `setLod 未知字段：${k}（允许 ${allowedKeys.join(', ')}）`);
  }
  /** @type {any} */
  const next = {
    focus: changes.focus !== undefined ? idList(changes.focus, 'focus') : [...state.lod.focus],
    detailed: changes.detailed !== undefined ? idList(changes.detailed, 'detailed') : [...state.lod.detailed],
    aggregate: changes.aggregate !== undefined ? idList(changes.aggregate, 'aggregate') : [...state.lod.aggregate],
  };
  if (!next.detailed.includes(state.seatId)) next.detailed.unshift(state.seatId);
  if (next.detailed.length > LOD_LIMITS.l2Max) {
    throw new CoreError('E_LOD_LIMIT', `L2 详细政体最多 ${LOD_LIMITS.l2Max} 个（含玩家），收到 ${next.detailed.length} 个`);
  }
  if (next.aggregate.length > LOD_LIMITS.l1Max) {
    throw new CoreError('E_LOD_LIMIT', `L1 聚合实体最多 ${LOD_LIMITS.l1Max} 个，收到 ${next.aggregate.length} 个`);
  }
  // 一个实体不能同时在 L2 与 L1（避免双重计数/造值）。
  const overlap = next.detailed.filter((id) => next.aggregate.includes(id));
  if (overlap.length) throw new CoreError('E_LOD_INVALID', `同一实体不能同时在 detailed(L2) 与 aggregate(L1)：${overlap.join(', ')}`);
  state.lod.focus = next.focus;
  state.lod.detailed = next.detailed;
  state.lod.aggregate = next.aggregate;
  state.lodLog.push({
    seq: ++state.counters.seq.lod,
    year: state.currentYear,
    kind: 'lod',
    action: 'set',
    detailCount: next.detailed.length,
    aggregateCount: next.aggregate.length,
    focusCount: next.focus.length,
  });
  return getLod(state);
}

/**
 * L1 → L2 提升（占位：取消聚合、加入详细；超上限抛 E_LOD_LIMIT）。
 * 真实展开（合计/证据/引用）由 W1+ 内容与规则实现，W0 不造值。
 * @param {any} state @param {string} id
 */
export function promoteToDetail(state, id) {
  if (typeof id !== 'string' || id.length === 0) throw new CoreError('E_LOD_INVALID', 'promoteToDetail 需要非空 id');
  const detailed = state.lod.detailed.includes(id) ? [...state.lod.detailed] : [...state.lod.detailed, id];
  const aggregate = state.lod.aggregate.filter((x) => x !== id);
  return setLod(state, { detailed, aggregate });
}

/**
 * L2 → L1 降级（占位：移出详细、加入聚合；玩家席位不可降级）。W1+ 降级须保留合计/证据。
 * @param {any} state @param {string} id
 */
export function demoteToAggregate(state, id) {
  if (typeof id !== 'string' || id.length === 0) throw new CoreError('E_LOD_INVALID', 'demoteToAggregate 需要非空 id');
  if (id === state.seatId) throw new CoreError('E_LOD_PLAYER', '玩家席位固定 L2，不可降级为聚合');
  const detailed = state.lod.detailed.filter((x) => x !== id);
  const aggregate = state.lod.aggregate.includes(id) ? [...state.lod.aggregate] : [...state.lod.aggregate, id];
  return setLod(state, { detailed, aggregate });
}
