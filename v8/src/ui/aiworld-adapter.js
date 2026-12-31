// v8/src/ui/aiworld-adapter.js — W5 AI 世界试运行 v1 适配（initializeWorld / runAiWorldStep / snapshotWorld）。
// 只用内核真实接口 + 已纳入构建的 seat 内容 bundle；不造假 AI、不造假世界、不改玩家 state。
// 试运行世界保存在页面内存（ui.aiWorld）；刷新后不保留、需重新初始化（未接 serializeWorld/loadWorld 持久化）。

import { engineApi } from './engine-adapter.js';
import { model } from './data-adapter.js';
import { seatPackIds, getSeatPack, packEntryYears, packEntryYearOf, buildSeatContentBundle } from './seat-adapter.js';
import { ext20PresentSeatIds, getExt20Pack, ext20SeatMeta, isExt20SeatId, ensureExt20Registered } from './ext20-adapter.js';

/** 引擎 W4/W5 世界接口可用性。 */
export function aiWorldApiInfo() {
  const api = engineApi();
  return {
    initializeWorld: typeof api.initializeWorld === 'function',
    initializeWorldAsync: typeof api.initializeWorldAsync === 'function',
    runAiWorldStep: typeof api.runAiWorldStep === 'function',
    snapshotWorld: typeof api.snapshotWorld === 'function',
    serializeWorld: typeof api.serializeWorld === 'function',
    loadWorld: typeof api.loadWorld === 'function',
    aiDecide: typeof api.aiDecide === 'function',
    aiScoreAvailableProposals: typeof api.aiScoreAvailableProposals === 'function',
    heuristic: typeof api.AI_HEURISTIC_VERSION === 'string' ? api.AI_HEURISTIC_VERSION : null,
    ext20AiSupported: probeExt20AiSupport().ok,
  };
}

// ---------------------------------------------------------------------------
// W8：20c 扩展 AI 席（EXT20 · 终年 2000）——内核 W8 initializeWorld 支持 `ai:[{seatId:'seat.20c…', entryYear, content:<bundle>}]`。
// 能力探测：用首个已落盘 20c bundle 真实 initializeWorld 一个只有 1 个 20c AI 政体的小世界，检查 status==='active' 且 extension==='20c'；
// 缓存结果。内核未就绪 → 不把 20c 列作 AI 候选、不造假（事实句由面板显示）。
// ---------------------------------------------------------------------------
let ext20AiProbeCache = null;
export function probeExt20AiSupport() {
  if (ext20AiProbeCache) return ext20AiProbeCache;
  const api = engineApi();
  if (typeof api.initializeWorld !== 'function') { ext20AiProbeCache = { ok: false, reason: 'initialize_world_unavailable' }; return ext20AiProbeCache; }
  const ids = ext20PresentSeatIds();
  if (!ids.length) { ext20AiProbeCache = { ok: false, reason: 'no_ext20_content' }; return ext20AiProbeCache; }
  const sid = ids[0]; const pack = getExt20Pack(sid); const meta = ext20SeatMeta(sid) || {};
  if (!pack || !pack.bundle) { ext20AiProbeCache = { ok: false, reason: 'no_ext20_content' }; return ext20AiProbeCache; }
  ensureExt20Registered();
  try {
    const w = api.initializeWorld({ ai: [{ seatId: sid, entryYear: Number.isFinite(Number(meta.entryYear)) ? Number(meta.entryYear) : undefined, content: JSON.parse(JSON.stringify(pack.bundle)) }], seed: 20261231, worldMode: 'historical_mixed' });
    const p = w && Array.isArray(w.polities) ? w.polities[0] : null;
    const ok = Boolean(p && p.status === 'active' && p.extension === '20c');
    ext20AiProbeCache = { ok, reason: ok ? null : `probe_${p ? (p.reason || p.status) : 'no_polity'}`, seatId: sid };
  } catch (e) {
    ext20AiProbeCache = { ok: false, reason: 'probe_error', code: e && e.code ? String(e.code) : null, message: String(e && e.message ? e.message : e) };
  }
  return ext20AiProbeCache;
}

/** 20c 扩展 AI 候选（仅已落盘且有真实内容 bundle 的 20c 席；需内核 20c AI 探测通过）。 */
export function ext20AiSeatCandidates() {
  if (!probeExt20AiSupport().ok) return [];
  return ext20PresentSeatIds().map((id) => {
    const meta = ext20SeatMeta(id) || {};
    return { seatId: String(id), name: String(meta.name || id), entryYear: Number.isFinite(Number(meta.entryYear)) ? Number(meta.entryYear) : null, preferred: false, extension: '20c', entryPeriod: meta.entryPeriod || null, terminalYear: 2000 };
  });
}

/** 自动挑选 AI 政体时的偏好顺序（输入含 execution 可行模板的席；真正的采纳仍由引擎启发式决定）。 */
const AI_PREFERRED = [
  'seat.east-asia-core.late-qing',
  'seat.east-asia-core.shang-zhou',
  'seat.europe-mediterranean.england-britain',
  'seat.europe-mediterranean.byzantium',
  'seat.europe-mediterranean.france',
  'seat.europe-mediterranean.greek-poleis',
  'seat.europe-mediterranean.russia',
  'seat.europe-mediterranean.rome',
  'seat.inner-asia.ganden-phodrang',
  'seat.west-asia-north-africa.ancient-egypt',
  'seat.west-asia-north-africa.mesopotamia',
  'seat.west-asia-north-africa.safavid-qajar',
  'seat.southeast-asia.malacca',
  'seat.sub-saharan-africa.mali-songhai',
  'seat.sub-saharan-africa.zulu',
  'seat.north-america.haitian-revolution',
  'seat.mesoamerica.maya-classic',
  'seat.northeast-asia.yamato-ritsuryo-heian',
];

/**
 * 可作 AI 的席位：已纳入当前构建的 seat pack（有真实内容）且不是玩家自己的席。
 * 无内容席不进入可选列表（引擎对无内容会标 no_content，不造假）。
 * 返回偏好优先的 [{ seatId, name, entryYear, preferred }]。
 */
export function aiSeatCandidates(playerSeatId) {
  const player = playerSeatId === undefined || playerSeatId === null ? '' : String(playerSeatId);
  const packed = seatPackIds().filter((id) => String(id) !== player);
  const set = new Set(packed);
  const ordered = [];
  for (const id of AI_PREFERRED) if (set.has(id)) { ordered.push(id); set.delete(id); }
  for (const id of packed) if (set.has(id)) { ordered.push(id); set.delete(id); }
  const mainCands = ordered.map((id) => {
    const pack = getSeatPack(id);
    const canon = model.seatById ? model.seatById.get(String(id)) : null;
    const years = pack ? packEntryYears(pack) : [];
    const ey = years.length ? years[0] : (canon && Number.isFinite(canon.entryYear) ? canon.entryYear : null);
    const nm = (pack && pack.seat && (pack.seat.name || pack.seat.local_name)) || (canon && canon.name) || id;
    return { seatId: id, name: String(nm), entryYear: ey, preferred: AI_PREFERRED.includes(id), extension: null };
  });
  // W8：20c 扩展 AI 席追加在候选末尾（默认自动 3 席仍取主盘偏好席；20c 席可显式勾选；内核未就绪时为空）。
  const extCands = ext20AiSeatCandidates().filter((c) => String(c.seatId) !== player);
  return [...mainCands, ...extCands];
}

/** 自动挑选：默认 3 个有内容 AI 政体（永不包含玩家自己席）。 */
export function autoPickAiSeats(playerSeatId, count = 3) {
  const cands = aiSeatCandidates(playerSeatId);
  return cands.slice(0, Math.max(0, count)).map((c) => c.seatId);
}

/** 归一化用户勾选：只保留仍可选的席；空则回退自动挑选；保持候选顺序。 */
export function normalizePickedAiSeats(playerSeatId, picked, fallbackCount = 3) {
  const cands = aiSeatCandidates(playerSeatId);
  const allow = new Set(cands.map((c) => c.seatId));
  const list = Array.isArray(picked) ? picked.filter((id) => allow.has(id)) : [];
  const uniq = [...new Set(list)];
  if (!uniq.length) return autoPickAiSeats(playerSeatId, fallbackCount);
  return cands.map((c) => c.seatId).filter((id) => uniq.includes(id));
}

/**
 * 初始化 AI 试运行世界（真实 initializeWorld）。
 * player 传当前会话 state（同一对象引用，世界只读它；runAiWorldStep 不推进玩家）。
 * @param {{player:any, playerSeatId:string, aiSeatIds:string[], seed?:any, worldMode?:string}} opts
 * @returns {Promise<{ok:boolean, source:string, reason:string|null, code:string|null, message:string|null, world:any|null, ai:any[]}>}
 */
export async function initAiWorldSafe(opts = {}) {
  const out = { ok: false, source: 'engine', reason: null, code: null, message: null, world: null, ai: [] };
  const player = opts.player;
  const playerSeatId = opts.playerSeatId ? String(opts.playerSeatId) : '';
  if (!player || typeof player !== 'object') { out.reason = 'no_player_state'; return out; }
  const api = engineApi();
  if (typeof api.initializeWorld !== 'function') { out.source = 'missing'; out.reason = 'world_api_unavailable'; return out; }
  const ids = Array.isArray(opts.aiSeatIds) ? opts.aiSeatIds.filter((id) => typeof id === 'string' && id && id !== playerSeatId) : [];
  if (!ids.length) { out.reason = 'no_ai_seats_selected'; return out; }
  // 确保 canonical 已注册（createGameAsync 已注册；ensureCanonical 兜底）
  if (typeof api.ensureCanonical === 'function') { try { await api.ensureCanonical(); } catch { /* 由 engine 报错 */ } }
  const specs = [];
  for (const sid of ids) {
    if (isExt20SeatId(sid)) {
      // W8：20c 扩展 AI 席——content 由构建内嵌 bundle 直接提供（单文件离线，不依赖动态 import manifest/loader）。
      const extPack = getExt20Pack(sid);
      if (!extPack || !extPack.bundle) { specs.push({ seatId: sid }); continue; } // 无内容 → 引擎标 no_content，不造假
      const extMeta = ext20SeatMeta(sid) || {};
      // 注意：spec.extension 不能传字符串 '20c'（引擎把它当扩展描述对象）；留空 → 引擎用已注册扩展（ensureExt20Registered）或窥视 content.seat。
      const spec = { seatId: sid };
      if (Number.isFinite(Number(extMeta.entryYear))) spec.entryYear = Number(extMeta.entryYear);
      try { spec.content = JSON.parse(JSON.stringify(extPack.bundle)); } catch { specs.push({ seatId: sid }); continue; }
      specs.push(spec);
      continue;
    }
    const pack = getSeatPack(sid);
    if (!pack) { specs.push({ seatId: sid }); continue; } // 无内容 → 由引擎标 no_content，不造假
    const ey = packEntryYearOf(pack);
    const content = ey !== null && ey !== undefined ? buildSeatContentBundle(sid, ey) : null;
    const spec = { seatId: sid };
    if (ey !== null && ey !== undefined) spec.entryYear = ey;
    if (content) spec.content = content;
    specs.push(spec);
  }
  if (ids.some((sid) => isExt20SeatId(sid))) ensureExt20Registered();
  try {
    const world = api.initializeWorld({ player, ai: specs, seed: opts.seed !== undefined ? opts.seed : (player.seed ?? undefined), worldMode: opts.worldMode !== undefined ? opts.worldMode : (player.worldMode ?? undefined) });
    if (!world || typeof world !== 'object') { out.reason = 'invalid_engine_return'; out.source = 'error'; return out; }
    out.ok = true;
    out.world = world;
    out.ai = (world.polities || []).map((p) => ({ seatId: p.seatId, seatName: p.seatName, status: p.status, reason: p.reason || null, entryYear: p.entryYear ?? null, extension: p.extension || null, entryPeriod: p.entryPeriod || null, terminalYear: p.terminalYear ?? null }));
    return out;
  } catch (e) {
    out.source = 'error';
    out.reason = 'engine_error';
    out.code = e && e.code ? String(e.code) : null;
    out.message = String(e && e.message ? e.message : e);
    return out;
  }
}

/** 受控推进 AI 若干年（真实 runAiWorldStep；只推进 AI 政体；玩家 state 不被改动）。 */
export function runAiStepSafe(world, years = 1) {
  const out = { ok: false, source: 'engine', years: 1, step: null, reason: null, code: null, message: null };
  if (!world || typeof world !== 'object') { out.reason = 'no_world'; return out; }
  const api = engineApi();
  if (typeof api.runAiWorldStep !== 'function') { out.source = 'missing'; out.reason = 'world_api_unavailable'; return out; }
  const yRaw = Number(years);
  const y = Number.isFinite(yRaw) && yRaw > 0 ? Math.min(10, Math.max(1, Math.floor(yRaw))) : 1;
  out.years = y;
  try {
    const r = api.runAiWorldStep(world, { years: y });
    if (r && r.ok === true) {
      out.ok = true;
      out.step = r.step && typeof r.step === 'object' ? r.step : null;
      return out;
    }
    out.reason = 'step_not_ok';
    return out;
  } catch (e) {
    out.source = 'error';
    out.reason = 'engine_error';
    out.code = e && e.code ? String(e.code) : null;
    out.message = String(e && e.message ? e.message : e);
    return out;
  }
}

/** 世界快照（真实 snapshotWorld；纯数据）。 */
export function snapshotAiWorldSafe(world) {
  const out = { ok: false, source: 'engine', snapshot: null, reason: null, message: null };
  if (!world || typeof world !== 'object') { out.reason = 'no_world'; return out; }
  const api = engineApi();
  if (typeof api.snapshotWorld !== 'function') { out.source = 'missing'; out.reason = 'world_api_unavailable'; return out; }
  try {
    const s = api.snapshotWorld(world);
    if (s && typeof s === 'object') { out.ok = true; out.snapshot = s; return out; }
    out.reason = 'invalid_engine_return'; out.source = 'error';
    return out;
  } catch (e) {
    out.source = 'error';
    out.reason = 'engine_error';
    out.message = String(e && e.message ? e.message : e);
    return out;
  }
}

const PASS_REASONS = {
  no_available_policy: '没有当前可行（可议）的政策模板 → 按兵不动（pass）',
  no_candidate_reached_min_score: '没有候选达到最低分阈值 → 按兵不动（pass）',
  max_proposals_reached: '本步采纳已达上限 → 按兵不动',
  seat_ended: '席位已结束（含自动结局/退席）→ AI 停手，时间仍可推进（pass）',
  no_content: '无内容 → 不运行',
};

/** AI passReason（引擎真实原因）→ 事实句；未知原因原样显示。 */
export function passReasonText(reason) {
  if (!reason) return '';
  const k = String(reason);
  if (PASS_REASONS[k]) return `${PASS_REASONS[k]}（${k}）`;
  return k;
}

const AI_KIND_LABELS = {
  adopt_policy: '采纳政策',
  adopt_attempt_failed: '尝试采纳未成功',
  pass: '按兵不动',
};

/** 一条 AI 决策的短句（不补造；字段缺失则省略）。 */
export function aiDecisionLine(d) {
  if (!d || typeof d !== 'object') return '';
  const kind = AI_KIND_LABELS[d.kind] || d.kind || '决策';
  const nm = d.templateName || d.templateRef || '';
  const bits = [`${kind}${nm ? `「${nm}」` : ''}`];
  if (d.templateRef && d.templateName) bits.push(`模板 ${d.templateRef}`);
  if (d.score !== undefined && d.score !== null) bits.push(`score ${d.score}`);
  if (d.result) bits.push(`结果 ${d.result}`);
  if (d.clauseId) bits.push(`在行条款 ${d.clauseId}`);
  if (Array.isArray(d.resultReasons) && d.resultReasons.length) bits.push(`结果原因 ${d.resultReasons.join('、')}`);
  return bits.join(' · ');
}

/** 分数组成（aiDecide 的 components 对象）→ 文本。 */
export function aiComponentsText(c) {
  if (!c || typeof c !== 'object') return '';
  const parts = [];
  for (const [k, v] of Object.entries(c)) if (typeof v === 'number') parts.push(`${k} ${v >= 0 ? '+' : ''}${v}`);
  return parts.join(' · ');
}

/** 世界计数器的中文摘要（仅展示真实字段）。 */
export function aiCountersText(counters) {
  if (!counters || typeof counters !== 'object') return '';
  const map = { aiSteps: 'AI 步', policiesAdopted: 'AI 采纳政策', passes: '按兵不动', responses: '思潮回应', autoEndings: 'AI 自动结局', log: '世界日志', skipped: '跳过' };
  return Object.entries(map).filter(([k]) => counters[k] !== undefined).map(([k, label]) => `${label} ${counters[k]}`).join(' · ');
}

/** AI 政体规则计数摘要（snapshot ruleCounters 的真实字段）。 */
export function aiRuleCountersText(rc) {
  if (!rc || typeof rc !== 'object') return '';
  const map = { targets: '执行目标', fulfilled: '已履行', unfulfilled: '未履行', distorted: '走样', expired: '到期', delinquent: '拖欠', defaulted: '违约', outcomes: '后果', flowApplied: '流量应用', flowSkipped: '流量跳过', phiEvaluations: '思潮评估', currentsSpawned: '思潮生成', currentsActivated: '思潮激活', goalChecks: '目标检验', goalResultChanges: '目标结果变化', proposals: '提案', adopted: '已采纳', blocked: '被阻断', rejected: '未采纳' };
  const bits = [];
  for (const [k, label] of Object.entries(map)) if (typeof rc[k] === 'number' && rc[k] !== 0) bits.push(`${label} ${rc[k]}`);
  return bits.length ? bits.join(' · ') : '全部为 0（尚未推进）';
}

// ---------------------------------------------------------------------------
// W6：AI 世界本机存档（serializeWorld / loadWorld → localStorage；仅本机，不是完整世界持久化）
// ---------------------------------------------------------------------------

export const AI_WORLD_SAVE_KEY = 'zhiguo.v8.w6.aiworld.v1';

/** 读取本机 AI 世界存档记录 {format,version,seatId,savedAt,save}（无/坏返回 null）。 */
export function readAiWorldSave() {
  try {
    const raw = window.localStorage.getItem(AI_WORLD_SAVE_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (!o || typeof o !== 'object' || typeof o.save !== 'string') return null;
    return o;
  } catch { return null; }
}

/** 保存 AI 试运行世界到本机 localStorage（serializeWorld 真存档；失败返回原因，不抛）。 */
export function saveAiWorldLocal(world, seatId) {
  const api = engineApi();
  if (typeof api.serializeWorld !== 'function') return { ok: false, reason: 'serialize_api_unavailable' };
  try {
    const save = api.serializeWorld(world);
    const rec = { format: 'zhiguo-aiworld-ui-save', version: 1, seatId: String(seatId || ''), savedAt: null, save };
    window.localStorage.setItem(AI_WORLD_SAVE_KEY, JSON.stringify(rec));
    return { ok: true, bytes: save.length, seatId: rec.seatId };
  } catch (e) {
    const msg = String(e && e.message ? e.message : e);
    const denied = /quota|exceeded|空间|denied|denied|Storage/i.test(msg);
    return { ok: false, reason: denied ? 'storage_quota_or_denied' : 'save_failed', message: msg };
  }
}

/** 删除本机 AI 世界存档（不影响内存世界）。 */
export function clearAiWorldSaveLocal() {
  try { window.localStorage.removeItem(AI_WORLD_SAVE_KEY); return true; } catch { return false; }
}

/** 读取本机 AI 世界存档并 loadWorld（真实 loadWorld；失败返回原因，不抛）。 */
export async function loadAiWorldLocal() {
  const api = engineApi();
  const rec = readAiWorldSave();
  if (!rec) return { ok: false, reason: 'no_local_save' };
  if (typeof api.loadWorld !== 'function') return { ok: false, reason: 'load_api_unavailable' };
  if (typeof api.ensureCanonical === 'function') { try { await api.ensureCanonical(); } catch { /* ignore */ } }
  try {
    const world = api.loadWorld(rec.save);
    if (!world || typeof world !== 'object') return { ok: false, reason: 'invalid_save' };
    return { ok: true, world, seatId: rec.seatId || null, savedAt: rec.savedAt || null };
  } catch (e) {
    return { ok: false, reason: 'save_corrupt', message: String(e && e.message ? e.message : e) };
  }
}

/** AI 政体条目展示名（seatName（seatId））。 */
export function polityTitle(p) {
  if (!p) return '';
  const nm = p.seatName || p.seatId || p.id || '';
  return p.seatId && p.seatName && p.seatName !== p.seatId ? `${p.seatName}（${p.seatId}）` : String(nm);
}
