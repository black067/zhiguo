// v8/src/ui/session.js — 当前一局的会话（localStorage 持久化，离线 file:// 可用）。
// 只存：席位、入局年、世界模式、种子、内核存档字符串、以及进入时的内核错误。
// 不存/不造任何六环内容或数值。

import { engineStatus, serializeState, deserializeState } from './engine-adapter.js';

const KEY = 'zhiguo.v8.w0.session.v1';
const MODE_KEY = 'zhiguo.v8.w0.mode.v1';

/** @type {null | {seatId:string, entryYear:number|null, worldMode:string|null, seed:number, save:string|null, state:object|null, engineError:{code?:string, reason?:string}|null}} */
let current = null;
let loaded = false;

function storageGet(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch { return false; }
}
function storageRemove(key) {
  try { window.localStorage.removeItem(key); } catch { /* ignore */ }
}

function load() {
  if (loaded) return;
  loaded = true;
  const raw = storageGet(KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    if (data && typeof data.seatId === 'string') current = data;
  } catch { /* ignore broken session */ }
}

export function getSession() {
  load();
  if (!current) return null;
  // 刷新后只剩存档字符串：用内核 loadGame 还原 state（还原失败则视为无 state，壳显示未就绪原因）
  if (!current.state && current.save) {
    const st = deserializeState(current.save);
    if (st) current.state = st;
  }
  return current;
}

/** 只恢复与席位匹配的会话（不同席位 → 视为未进入）。 */
export function getSessionFor(seatId) {
  const s = getSession();
  if (!s || String(s.seatId) !== String(seatId)) return null;
  return s;
}

export function setSession(session) {
  loaded = true;
  current = session;
}

export function persistSession() {
  if (!current) return;
  if (current.state) {
    const save = serializeState(current.state);
    if (save) current.save = save;
  }
  const copy = {
    seatId: current.seatId,
    entryYear: current.entryYear,
    worldMode: current.worldMode,
    seed: current.seed,
    save: current.save ?? null,
    engineError: current.engineError ?? null,
    contentMode: current.contentMode ?? 'none',
    extension: current.extension ?? null,
  };
  // 存档过大或存储被禁用时，退回只存会话身份（刷新后可用同一 seed 经内核重建 state）
  if (!storageSet(KEY, JSON.stringify(copy))) {
    storageSet(KEY, JSON.stringify({ ...copy, save: null }));
  }
}

export function clearSession() {
  current = null;
  loaded = true;
  storageRemove(KEY);
}

export function getChosenMode() {
  return storageGet(MODE_KEY);
}
export function setChosenMode(mode) {
  if (mode) storageSet(MODE_KEY, String(mode)); else storageRemove(MODE_KEY);
}

/** 生成会话种子：优先 crypto 随机，退回时间；确定性由内核负责。 */
export function makeSeed() {
  try {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] > 0 ? buf[0] : 1;
    }
  } catch { /* ignore */ }
  return (Date.now() % 2147483647) || 1;
}

export function engineBrief() {
  return engineStatus();
}
