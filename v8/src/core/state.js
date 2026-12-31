/**
 * 状态模型与创建（W0 骨架）。
 *
 * 设计参照：systems-design-v81 附录 B 5.2（world_state / polity_seat / tradition / current / program /
 * goal_cluster / policy / relation_instance / H）、content-architecture §3.1。
 * 这是**状态骨架**：字段/挂点/接口为 W1+ 六环规则留位；W0 不填内容、不实现规则。
 * 禁止：旧 v5 的六资源条/国体/科技树/事件卡/单位分配；0–5/0–3 通用量表；支持度；固定思潮家族。
 */

import { CoreError } from './errors.js';
import {
  STATE_FORMAT,
  STATE_SCHEMA_VERSION,
  ENGINE_VERSION,
  WORLD_MODE_IDS,
  DEFAULT_WORLD_MODE,
  DEFAULT_SEED,
  GENERATION_YEARS,
  STATE_COLLECTIONS,
  W0_SCOPE_NOTE,
  WORLD_START_YEAR,
} from './constants.js';
import { seedToInt, assertValidSeed } from './rng.js';
import { computeClock, bandsForWorld } from './clock.js';
import { resolveCanonical, resolveEntryYear, entryPeriodForYear, ensureCanonical } from './canonical.js';
import { initializeFromContent, loadContentForState } from './rules/content.js';
import {
  isExtensionSeatId,
  getRegisteredExtension,
  normalizeExtension,
  extensionFromBundle,
  ensureExtension,
  loadExtensionContentForState,
} from './extension.js';

/**
 * 递增并返回某类序号（全局唯一 id 生成用）。
 * @param {any} state
 * @param {string} name counters.seq 的键
 * @returns {number}
 */
export function nextSeq(state, name) {
  const seq = state.counters.seq;
  seq[name] = (seq[name] | 0) + 1;
  return seq[name];
}

/**
 * 建一个空集合对象（普通对象，非 Map/Set，可 JSON 序列化）。
 */
function emptyCollections() {
  /** @type {Record<string, any>} */
  const out = {};
  for (const c of STATE_COLLECTIONS) out[c] = {};
  return out;
}

/**
 * 创建一局（同步）。需要 canonical 已加载（await ensureCanonical()）或显式传入/已注册。
 *
 * @param {object} options
 * @param {string} options.seatId canonical 席位 id（必需）
 * @param {number} [options.entryYear] 入局年；省略＝席位 entryYear；若传必须是 seat.entryYear 或 entryOptions[].year
 * @param {'historical_mixed'|'fictional_composite'|'strict_real'} [options.worldMode] 默认 historical_mixed
 * @param {number|string} [options.seed] 默认 DEFAULT_SEED（固定，可复现）
 * @param {boolean} [options.centuryExtension] 是否开启 20 世纪扩展（终年 2000）；默认 false（主盘终年 1900）
 * @param {any} [options.canonical] 显式 canonical 源（夹具/已导入模块）；默认用已注册的
 * @param {any} [options.content] W1：已加载的内容 bundle（对象/数组）→ createGame 成功后调用 initializeFromContent（无内容/W0 不传时行为不变）；
 *   函数/Promise 请用 createGameAsync；'auto' 也仅 createGameAsync
 * @returns {any} state（纯数据，可 JSON 序列化）
 */
export function createGame(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new CoreError('E_OPTIONS_INVALID', 'createGame 需要对象参数：{ seatId, entryYear?, worldMode?, seed? }');
  }
  const {
    seatId,
    entryYear: requestedEntryYear,
    worldMode = DEFAULT_WORLD_MODE,
    seed = DEFAULT_SEED,
    centuryExtension = undefined,
    canonical = undefined,
    content = undefined,
    extension = undefined,
  } = options;
  if (content !== undefined && content !== null && (typeof content === 'function' || typeof content.then === 'function' || content === 'auto' || content === true)) {
    throw new CoreError('E_CONTENT_ASYNC', "createGame 是同步入口：content 只接受已加载的对象/数组；函数、Promise 或 'auto' 请用 createGameAsync");
  }
  if (typeof seatId !== 'string' || seatId.length === 0) {
    throw new CoreError('E_SEAT_ID', 'createGame 需要 seatId（canonical 席位 id 字符串）');
  }
  const canon = resolveCanonical(canonical);
  /** @type {any} */
  let seat = canon.seatById[seatId] ?? null;
  const extIdHint = isExtensionSeatId(seatId) ? '20c' : null;
  let isExtensionSeat = false;
  /** @type {any} */
  let extDesc = null;
  if (!seat && extIdHint) {
    // W7：20c 扩展席位（不在 canonical 120；元数据来自 explicit extension > 已注册扩展 > content.seat 窥视）
    let rawExt = extension ?? getRegisteredExtension('20c');
    if (rawExt) {
      try {
        extDesc = rawExt && rawExt.seatById && rawExt.entryPeriods && rawExt.extension ? rawExt : normalizeExtension(rawExt);
      } catch (err) {
        if (err instanceof CoreError) throw err;
        throw new CoreError('E_EXTENSION_INVALID', `扩展描述无效：${err && err.message ? err.message : String(err)}`);
      }
    }
    if (!extDesc || !extDesc.seatById[seatId]) {
      const peek = extensionFromBundle(content, seatId, '20c');
      if (peek) {
        const bExt = normalizeExtension(peek);
        if (!extDesc) extDesc = bExt;
        else if (bExt.seatById[seatId]) {
          extDesc.seats = [...extDesc.seats, bExt.seatById[seatId]];
          extDesc.seatById = { ...extDesc.seatById, [seatId]: bExt.seatById[seatId] };
        }
      }
    }
    if (!extDesc || !extDesc.seatById[seatId]) {
      const available = extDesc ? Object.keys(extDesc.seatById) : [];
      throw new CoreError(
        'E_EXTENSION_SEAT_UNKNOWN',
        `20 世纪扩展（20c）中不存在席位：${seatId}${extDesc ? `（可用：${available.join(', ') || '无'}）` : '（尚未取得 20c 席位元数据：请传 content:<bundle>（含 seat），或先 registerExtension/ensureExtension(\'20c\')）'}`,
        { extension: '20c', available },
      );
    }
    seat = extDesc.seatById[seatId];
    isExtensionSeat = true;
  }
  if (!seat) {
    throw new CoreError('E_SEAT_UNKNOWN', `canonical 中不存在席位：${seatId}`, { knownSeats: canon.seats.length });
  }
  if (typeof worldMode !== 'string' || !WORLD_MODE_IDS.includes(worldMode) || !canon.worldModes.includes(worldMode)) {
    throw new CoreError('E_WORLD_MODE', `worldMode 必须是 ${canon.worldModes.join(' / ')} 之一，收到：${String(worldMode)}`, {
      allowed: canon.worldModes,
    });
  }
  assertValidSeed(seed);
  if (centuryExtension !== undefined && typeof centuryExtension !== 'boolean') {
    throw new CoreError('E_OPTIONS_INVALID', 'centuryExtension 必须是布尔值');
  }
  // W7：20c 席默认自动开启扩展；显式 false → 可读错误（不静默截到 1900）。主盘席仍默认 false（1900）；显式 true = 既有 opt-in。
  if (isExtensionSeat && centuryExtension === false) {
    throw new CoreError(
      'E_CENTURY_EXTENSION_REQUIRED',
      `20 世纪扩展席位 ${seatId} 需要 centuryExtension:true（显式传 false 不会静默截到主盘终年 1900；省略该字段时自动开启）`,
      { seatId, extension: '20c' },
    );
  }
  const useExtension = isExtensionSeat || centuryExtension === true;
  const autoExtensionEnabled = isExtensionSeat && centuryExtension === undefined;
  const entryYear = resolveEntryYear(seat, requestedEntryYear);

  const extBand = isExtensionSeat && extDesc && extDesc.bands && typeof extDesc.bands === 'object' && !Array.isArray(extDesc.bands)
    ? extDesc.bands
    : canon.extensionBand;
  const bands = useExtension
    ? bandsForWorld(canon.baseBands, {
        mainEndYear: canon.timeline.mainEndYear,
        centuryExtension: true,
        extensionBand: extBand,
        extensionEndYear: (isExtensionSeat && extDesc && typeof extDesc.terminalYear === 'number' ? extDesc.terminalYear : undefined) ?? canon.timeline.extension.endYear,
      })
    : canon.baseBands.map((b) => ({ ...b }));
  if (bands.length === 0) throw new CoreError('E_CANONICAL_INVALID', 'canonical 年代档为空，无法创建局面');
  const terminalYear = bands[bands.length - 1].endYear;
  const time = computeClock(entryYear, bands);
  // 20c 席用扩展入局期（X…，独立于 E0–E9）；主盘席仍用 canonical E0–E9
  const extEntryPeriods = isExtensionSeat && extDesc ? extDesc.entryPeriods : [];
  const entryRow = isExtensionSeat ? entryPeriodForYear(entryYear, extEntryPeriods) : entryPeriodForYear(entryYear, canon.entryPeriods);
  if (!entryRow) {
    throw new CoreError('E_EXTENSION_ENTRY_PERIOD_MISSING', `20c 扩展席位 ${seatId} 缺少入局期元数据（entryPeriods/EXT20_ENTRY_PERIODS），无法确定入局期`);
  }
  const entryPeriod = entryRow.id;
  const entryPeriodIndex = entryRow.index;

  // 区域/次区域引用骨架（全部来自 canonical；没有则只放席位所在区的最小占位）。
  const areaNames = new Map(canon.areas.map((a) => [a.id, a.name]));
  /** @type {Record<string, any>} */
  const areas = {};
  for (const a of canon.areas) {
    areas[a.id] = { id: a.id, name: a.name, subregionIds: [...a.subregionIds], inSeat: a.id === seat.areaId };
  }
  if (seat.areaId && !areas[seat.areaId]) {
    areas[seat.areaId] = {
      id: seat.areaId,
      name: seat.areaName ?? areaNames.get(seat.areaId) ?? seat.areaId,
      subregionIds: [...seat.subregionIds],
      inSeat: true,
    };
  }
  if (seat.areaId && areas[seat.areaId]) {
    for (const sid of seat.subregionIds) {
      if (!areas[seat.areaId].subregionIds.includes(sid)) areas[seat.areaId].subregionIds.push(sid);
    }
  }
  /** @type {Record<string, any>} */
  const subregions = {};
  for (const s of canon.subregions) {
    subregions[s.id] = { id: s.id, name: s.name, areaId: s.areaId ?? null, inSeat: seat.subregionIds.includes(s.id) };
  }
  for (const sid of seat.subregionIds) {
    if (!subregions[sid]) subregions[sid] = { id: sid, name: sid, areaId: seat.areaId ?? null, inSeat: true };
    else {
      subregions[sid].inSeat = true;
      if (subregions[sid].areaId == null) subregions[sid].areaId = seat.areaId ?? null;
    }
  }

  /** @type {any} */
  const state = {
    meta: {
      format: STATE_FORMAT,
      schemaVersion: STATE_SCHEMA_VERSION,
      engineVersion: ENGINE_VERSION,
      canonicalVersion: canon.canonicalVersion ?? null,
      stage: 'W0',
      notes: W0_SCOPE_NOTE,
    },
    version: STATE_SCHEMA_VERSION,
    seed,
    rng: { algorithm: 'mulberry32', seed, state: seedToInt(seed), draws: 0, rolls: [] },
    worldMode,
    // W7：20c 扩展局字段（主盘席不出现 extension；centuryExtension 仅在扩展局出现，主盘非扩展 state 形状不变）
    ...(isExtensionSeat ? { extension: '20c' } : {}),
    ...(useExtension ? { centuryExtension: true } : {}),
    seatId,
    entryYear,
    entryPeriod,
    entryPeriodIndex,
    currentYear: entryYear,
    status: 'active',
    ended: null,
    // 权威时钟快照（getClock(state) 可派生副本）
    time,
    bands,
    terminalYear,
    world: {
      id: 'earth',
      startYear: WORLD_START_YEAR,
      mainEndYear: canon.timeline.mainEndYear,
      terminalYear,
      centuryExtension: useExtension,
      ...(isExtensionSeat ? { extension: '20c' } : {}),
      generationYears: GENERATION_YEARS,
      entryPeriods: (isExtensionSeat ? [...canon.entryPeriods, ...extEntryPeriods] : canon.entryPeriods).map((p) => ({ ...p })),
    },
    seat: {
      id: seat.id,
      name: seat.name,
      areaId: seat.areaId ?? null,
      areaName: seat.areaName ?? (seat.areaId ? areas[seat.areaId]?.name ?? null : null),
      subregionIds: [...seat.subregionIds],
      entryYear,
      entryPeriod,
      bandId: time.bandId,
      entryOptionYears: [...seat.entryOptionsYears],
      listGroup: seat.listGroup ?? null,
      type: seat.type ?? null,
    },
    ...emptyCollections(),
    // 区域/次区域引用骨架（覆盖掉空集合占位；不重复定义）
    areas,
    subregions,
    lod: {
      player: seatId,
      playerLevel: 'L2',
      focus: [],
      detailed: [seatId],
      aggregate: [],
      global: true,
    },
    // 政策：在行条款 + 委员会/执行组织占位（W1+ 由 add_policy_clause 等写入）
    policies: { clauses: {}, commissions: {} },
    // 关系份额/内部量的唯一结算标记（每期只结算一次；W0 只记 lastSettledPeriodIndex）
    settlement: { lastSettledPeriodIndex: null },
    generationChecks: { lastCheckedGeneration: null },
    pending: { delayedHooks: [], decisions: [], eventWindows: [], nodes: [] },
    flags: {},
    counters: {
      seq: {
        log: 0,
        tick: 0,
        hook: 0,
        lod: 0,
        outcome: 0,
        event: 0,
        node: 0,
        goal: 0,
        program: 0,
        clause: 0,
        obligation: 0,
        actor: 0,
        institution: 0,
        channel: 0,
        coalition: 0,
        acknowledgement: 0,
      },
      annualTicks: 0,
      yearsAdvanced: 0,
      periodsSettled: 0,
      generationsChecked: 0,
    },
    log: [],
    tickLog: [],
    hookLog: [],
    lodLog: [],
  };

  state.log.push({
    seq: nextSeq(state, 'log'),
    year: entryYear,
    kind: 'create_game',
    seatId,
    entryYear,
    entryPeriod,
    worldMode,
    seed,
    centuryExtension: useExtension,
    ...(isExtensionSeat ? { extension: '20c' } : {}),
    ...(autoExtensionEnabled ? { extensionAutoEnabled: true } : {}),
  });
  // W1：传入已加载内容 bundle → 初始化 state（失败/空内容时保持 W0 行为；不吞非法参数错误）。
  if (content !== undefined && content !== null) {
    const report = initializeFromContent(state, content);
    if (report && report.ok === false) {
      state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_not_initialized', reason: report.reason ?? 'content_unavailable' });
    }
  }
  return state;
}

/**
 * 异步创建：先确保 canonical 已加载（默认动态 import canonical/index.js），再 createGame。
 * W1：可传 content 加载内容：
 *   - 对象/数组：直接 initializeFromContent；
 *   - Promise：await 后初始化；
 *   - 函数 ({seatId, entryYear, seat}) => bundle|Promise<bundle>：调用后初始化；
 *   - 'auto'（或 true）：用 setContentLoader 注册的 data 层加载器；无加载器时保持 W0 并记 log(content_loader_absent)。
 * UI 推荐入口：`const state = await createGameAsync({ seatId, seed })`（content 省略＝W0 行为）。
 * @param {Parameters<typeof createGame>[0]} options
 * @returns {Promise<any>}
 */
export async function createGameAsync(options = {}) {
  if (!options || typeof options !== 'object' || Array.isArray(options)) {
    throw new CoreError('E_OPTIONS_INVALID', 'createGameAsync 需要对象参数：{ seatId, entryYear?, worldMode?, seed? }');
  }
  const { content, ...rest } = options;
  if (rest.canonical === undefined) await ensureCanonical();
  // ---------------------------------------------------------------------
  // W7：20c 扩展席（seat.20c.*）异步入口
  //   content: <bundle> | Promise<bundle> | function | 'auto' | 'ext20c'/ 'extension'
  //   - 'auto'：20c 席优先扩展 loader（setExtensionContentLoader → 已注册扩展/manifest 的 loadContent），为空再回退通用 contentLoader
  //   - 'ext20c'/'extension'：只走扩展 loader（再回退通用 loader；都无 → log content_loader_absent）
  //   - bundle/Promise/function：直接使用；bundle.seat 可提供席位元数据（无需先注册扩展）
  // ---------------------------------------------------------------------
  if (isExtensionSeatId(rest.seatId)) {
    const seatId = rest.seatId;
    const isAuto = content === 'auto' || content === true;
    const isExtContent = content === 'ext20c' || content === 'extension';
    const pickExtOption = (bundle) => {
      if (rest.extension !== undefined) return rest.extension;
      const peek = extensionFromBundle(bundle, seatId, '20c');
      return peek ?? undefined;
    };
    const makeState = (bundle) => {
      const extOption = pickExtOption(bundle);
      return createGame({ ...rest, ...(extOption !== undefined ? { extension: extOption } : {}) });
    };
    const init = (state, bundle) => {
      const report = initializeFromContent(state, bundle);
      if (report && report.ok === false) {
        state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_not_initialized', reason: report.reason ?? 'content_unavailable' });
      }
    };
    if (isAuto || isExtContent) {
      // 需要席位元数据：先 ensureExtension('20c')（若未注册）——失败则给可读错误
      if (rest.extension === undefined && !getRegisteredExtension('20c')) {
        await ensureExtension('20c');
      }
      const state = createGame(rest);
      let bundle = null;
      try {
        const extRes = await loadExtensionContentForState(state);
        if (extRes && extRes.bundle !== null && extRes.bundle !== undefined) bundle = extRes.bundle;
      } catch (err) {
        if (err instanceof CoreError) throw err;
        throw new CoreError('E_EXTENSION_LOADER', `20c 扩展内容加载失败：${err && err.message ? err.message : String(err)}`);
      }
      if (bundle === null || bundle === undefined) {
        try {
          bundle = await loadContentForState(state);
        } catch (err) {
          if (err instanceof CoreError) throw err;
          throw new CoreError('E_CONTENT_LOADER', `内容加载失败：${err && err.message ? err.message : String(err)}`);
        }
      }
      if (bundle === null || bundle === undefined) {
        state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_loader_absent', ...(isExtContent ? { reason: 'extension_loader_absent' } : {}) });
        return state;
      }
      init(state, bundle);
      return state;
    }
    let bundle = content;
    if (typeof content === 'function') {
      const reg = rest.extension ?? getRegisteredExtension('20c');
      let ext = null;
      if (reg) {
        try {
          ext = reg && reg.seatById && reg.entryPeriods ? reg : normalizeExtension(reg);
        } catch {
          ext = null;
        }
      }
      const seatMeta = (ext && ext.seatById[seatId]) || {
        id: seatId,
        name: seatId,
        entryYear: rest.entryYear ?? null,
        entryOptions: rest.entryYear !== undefined ? [{ year: rest.entryYear }] : [],
        entryOptionsYears: rest.entryYear !== undefined ? [rest.entryYear] : [],
      };
      bundle = await content({ seatId, entryYear: rest.entryYear ?? seatMeta.entryYear ?? null, seat: seatMeta, extension: '20c', centuryExtension: true });
    } else if (bundle && typeof bundle.then === 'function') {
      bundle = await bundle;
    }
    const state = makeState(bundle);
    if (bundle !== null && bundle !== undefined) init(state, bundle);
    return state;
  }
  // ---------------------------------------------------------------------
  // 主盘席（W0–W6 行为不变）
  // ---------------------------------------------------------------------
  const state = createGame(rest);
  if (content !== undefined && content !== null) {
    let bundle = content;
    if (content === 'auto' || content === true) {
      bundle = await loadContentForState(state);
      if (bundle === null || bundle === undefined) {
        state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_loader_absent' });
        return state;
      }
    } else if (typeof content === 'function') {
      bundle = await content({ seatId: state.seatId, entryYear: state.entryYear, seat: state.seat });
    } else if (typeof content.then === 'function') {
      bundle = await content;
    }
    if (bundle !== null && bundle !== undefined) {
      const report = initializeFromContent(state, bundle);
      if (report && report.ok === false) {
        state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_not_initialized', reason: report.reason ?? 'content_unavailable' });
      }
    }
  }
  return state;
}

/**
 * 校验 state 结构与版本（读档/序列化前调用）。
 * @param {any} state
 * @returns {true}
 */
export function validateState(state) {
  const bad = (msg, code = 'E_STATE_INVALID') => {
    throw new CoreError(code, `state 校验失败：${msg}`);
  };
  if (!state || typeof state !== 'object' || Array.isArray(state)) bad('不是对象');
  const meta = state.meta;
  if (!meta || typeof meta !== 'object') bad('缺少 meta');
  if (meta.format !== STATE_FORMAT) throw new CoreError('E_STATE_FORMAT', `state.meta.format 应为 ${STATE_FORMAT}，收到：${String(meta.format)}`);
  if (meta.schemaVersion !== STATE_SCHEMA_VERSION) {
    throw new CoreError('E_STATE_VERSION', `state schemaVersion 不支持：${String(meta.schemaVersion)}（当前 ${STATE_SCHEMA_VERSION}）`);
  }
  if (state.version !== STATE_SCHEMA_VERSION) {
    throw new CoreError('E_STATE_VERSION', `state.version 不支持：${String(state.version)}（当前 ${STATE_SCHEMA_VERSION}）`);
  }
  if (typeof state.seatId !== 'string' || state.seatId.length === 0) bad('seatId');
  if (typeof state.worldMode !== 'string' || !WORLD_MODE_IDS.includes(state.worldMode)) bad('worldMode');
  if (typeof state.seed !== 'number' && typeof state.seed !== 'string') bad('seed');
  if (!Number.isInteger(state.entryYear)) bad('entryYear');
  if (!Number.isInteger(state.currentYear)) bad('currentYear');
  // W7：主盘席仍要求 E×；20c 扩展局（state.extension==='20c'）允许扩展入局期 X×（独立于 E0–E9，不改 canonical）
  if (typeof state.entryPeriod !== 'string') bad('entryPeriod');
  if (state.extension === '20c') {
    if (!/^X\d+$/.test(state.entryPeriod)) bad('entryPeriod');
  } else if (!/^E\d+$/.test(state.entryPeriod)) {
    bad('entryPeriod');
  }
  if (state.status !== 'active' && state.status !== 'terminal') bad('status');
  if (!state.time || typeof state.time !== 'object') bad('time');
  for (const k of ['year', 'bandId', 'bandIndex', 'periodIndex', 'bandPeriodIndex', 'periodStartYear', 'periodEndYear', 'periodYears', 'generation', 'generationStartYear']) {
    if (state.time[k] === undefined) bad(`time.${k}`);
  }
  if (state.time.year !== state.currentYear) bad('currentYear 与 time.year 不一致');
  if (!state.seat || state.seat.id !== state.seatId) bad('seat.id 与 seatId 不一致');
  if (!state.rng || typeof state.rng !== 'object' || typeof state.rng.state !== 'number' || typeof state.rng.draws !== 'number' || !Array.isArray(state.rng.rolls)) {
    bad('rng');
  }
  for (const c of STATE_COLLECTIONS) {
    if (!state[c] || typeof state[c] !== 'object' || Array.isArray(state[c])) bad(`集合 ${c} 必须是对象`);
  }
  if (!state.policies || typeof state.policies.clauses !== 'object') bad('policies.clauses');
  for (const a of ['log', 'tickLog', 'hookLog', 'lodLog']) {
    if (!Array.isArray(state[a])) bad(`${a} 必须是数组`);
  }
  if (!state.lod || typeof state.lod !== 'object' || !Array.isArray(state.lod.focus) || !Array.isArray(state.lod.detailed) || !Array.isArray(state.lod.aggregate)) {
    bad('lod');
  }
  if (!state.counters || typeof state.counters !== 'object' || !state.counters.seq) bad('counters');
  if (!state.settlement || !('lastSettledPeriodIndex' in state.settlement)) bad('settlement');
  if (!state.generationChecks || !('lastCheckedGeneration' in state.generationChecks)) bad('generationChecks');
  if (!Array.isArray(state.bands) || state.bands.length === 0) bad('bands');
  if (!state.world || typeof state.world.terminalYear !== 'number') bad('world.terminalYear');
  if (state.extension !== undefined) {
    if (state.extension !== '20c') bad('extension');
    if (state.centuryExtension !== true || state.world.centuryExtension !== true) bad('centuryExtension');
    if (!state.bands.some((b) => b && b.id === 'EXT20')) bad('bands.EXT20');
    if (state.world.terminalYear !== 2000) bad('world.terminalYear');
  }
  return true;
}

/**
 * 深拷贝（JSON 往返；state 为纯数据）。
 * @param {any} state
 */
export function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

/** 年份显示（天文纪年 → 中文标签；负数=公元前）。 @param {number} year */
export function formatYear(year) {
  return year < 0 ? `前${-year}年` : `${year}年`;
}

/**
 * 给 UI 的只读摘要（不编造内容；只汇总真实 state 字段）。
 * @param {any} state
 */
export function getSummary(state) {
  const t = state.time;
  return {
    seatId: state.seatId,
    seatName: state.seat?.name ?? state.seatId,
    year: state.currentYear,
    yearLabel: formatYear(state.currentYear),
    entryYear: state.entryYear,
    entryPeriod: state.entryPeriod,
    entryPeriodIndex: state.entryPeriodIndex,
    extension: state.extension ?? null,
    centuryExtension: state.centuryExtension === true,
    worldMode: state.worldMode,
    status: state.status,
    bandId: t.bandId,
    bandName: t.bandName,
    periodIndex: t.periodIndex,
    periodStartYear: t.periodStartYear,
    periodEndYear: t.periodEndYear,
    periodYears: t.periodYears,
    generation: t.generation,
    terminalYear: state.world.terminalYear,
    terminal: state.status === 'terminal',
    variantYear: state.meta && state.meta.content && typeof state.meta.content.variantYear === 'number' ? state.meta.content.variantYear : null,
    entryOptionYears: state.seat && Array.isArray(state.seat.entryOptionYears) ? state.seat.entryOptionYears : null,
    yearsSinceEntry: state.currentYear - state.entryYear,
    lodDetailed: state.lod.detailed.length,
  };
}
