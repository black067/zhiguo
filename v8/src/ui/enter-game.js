// v8/src/ui/enter-game.js — 进入一个席位：创建会话（尝试内核 createGame；失败则记录原因，壳仍可展示真实席位信息）。
// 不编造任何状态数值；种子只用于内核的确定性 RNG。

import { model } from './data-adapter.js';
import { createGameSafe, serializeState } from './engine-adapter.js';
import { setSession, persistSession, makeSeed, getChosenMode, getSession } from './session.js';
import { toNumber } from './format.js';
import { buildSeatContentBundle } from './seat-adapter.js';
import { enterExt20Seat } from './ext20-adapter.js';
import { isVariantYear } from './variant-store.js';

/**
 * @param {any} seat 规范化后的席位
 * @param {{year?: number, mode?: string, seed?: number, reuse?: boolean, noContent?: boolean}} [opts]
 */
export async function enterSeat(seat, opts = {}) {
  const chosenYear = toNumber(opts.year) ?? (Number.isFinite(seat.entryYear) ? seat.entryYear : undefined);
  const modeIds = model.worldModes.map((m) => m.id);
  const chosenMode = opts.mode || getChosenMode() || model.defaultWorldMode || (modeIds.length ? modeIds[0] : undefined);
  const chosenSeed = Number.isFinite(opts.seed) ? opts.seed : makeSeed();

  // W2：若该席/该入局年有试点席位包（且未被要求不使用），构造 data runtime 展平 bundle 传给内核 content。
  const bundle = opts.noContent ? null : buildSeatContentBundle(seat.id, chosenYear);
  const callOpts = { seatId: seat.id, seed: chosenSeed };
  if (Number.isFinite(chosenYear)) callOpts.entryYear = chosenYear;
  if (chosenMode) callOpts.worldMode = chosenMode;
  if (bundle) callOpts.content = bundle;

  const result = await createGameSafe(callOpts);
  const session = {
    seatId: seat.id,
    entryYear: Number.isFinite(chosenYear) ? chosenYear : null,
    worldMode: chosenMode ?? null,
    seed: chosenSeed,
    state: result.ok ? result.state : null,
    engineError: result.ok ? null : { code: result.code ?? null, reason: result.reason ?? '内核未就绪' },
    contentMode: bundle ? (isVariantYear(seat.id, chosenYear) ? 'variant-pack' : 'seat-pack') : 'none',
    save: null,
  };
  if (result.ok) {
    try { session.save = serializeState(result.state); } catch { /* 保存失败不影响内存会话 */ }
  }
  setSession(session);
  persistSession();
  return { session, ok: result.ok, error: session.engineError, usedContent: Boolean(bundle) };
}

/**
 * 直接打开壳路由时的会话保障：已有匹配会话则复用，否则重建。
 * 主盘席按席位基准年 enterSeat（W0–W6 原路径）；20c 扩展席走 enterExt20Seat（centuryExtension:true + extension bundle；独立清单）。
 */
export async function ensureSessionFor(seat) {
  const existing = getSession();
  if (existing && String(existing.seatId) === String(seat.id)) return { session: existing, reused: true };
  if (seat && seat.isExt20) {
    const res = await enterExt20Seat(seat.id, { applyOnFail: true });
    return { session: res.session, reused: false };
  }
  const res = await enterSeat(seat, {});
  return { session: res.session, reused: false };
}
