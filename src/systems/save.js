import { createInitialState, SAVE_VERSION, createIdeaState, createTechState, createRegionState, createPolityState } from './state.js';
import { ALL_IDEAS } from '../content/ideas.js';
import { TECHS } from '../content/techs.js';
import { REGIONS, INITIAL_POLITIES } from '../content/world.js';
import { deepClone } from '../core/util.js';
import { deriveDiscoveriesFromProgress, normalizeDiscoveries } from './discovery.js';

export { SAVE_VERSION };
export const STORAGE_KEY = 'zhiguo.save.v1';

/**
 * 存档迁移注册表。以后改动状态结构时，在这里注册 fromVersion → 新版本，
 * 而不是丢弃旧存档。内容扩充（新增政策/科技/区域）则由 addMissingContent 自动补齐。
 */
const SAVE_MIGRATIONS = new Map();

export function registerSaveMigration(fromVersion, migrate) {
  if (typeof migrate !== 'function') throw new Error('存档迁移必须是函数');
  SAVE_MIGRATIONS.set(fromVersion, migrate);
}

// v1 → v2：新增「已知流派」discoveries。
// 旧档只保留初始流派与已有调查记录/非 locked 进度所在的流派，不把全部流派一次性暴露给界面。
registerSaveMigration(1, (old) => {
  const next = old && typeof old === 'object' ? old : {};
  next.discoveries = deriveDiscoveriesFromProgress(next);
  next.version = 2;
  return next;
});

/** 清掉任务与调查记录中的人物字段（v3 起不再有幕僚/团队）。容忍缺字段与非法结构。 */
function stripPeopleFields(game) {
  if (!game || typeof game !== 'object') return game;
  delete game.team;
  if (Array.isArray(game.missions)) {
    for (const mission of game.missions) {
      if (!mission || typeof mission !== 'object') continue;
      delete mission.memberId;
      delete mission.memberName;
    }
  }
  for (const bucket of [game.ideas, game.techs]) {
    if (!bucket || typeof bucket !== 'object') continue;
    for (const state of Object.values(bucket)) {
      const inv = state && typeof state === 'object' ? state.investigation : null;
      if (inv && typeof inv === 'object') {
        delete inv.memberId;
        delete inv.memberName;
      }
    }
  }
  return game;
}

// v2 → v3：取消幕僚/团队成员。存档不再有 game.team；在途任务不再带 memberId；
// 旧调查记录只留下制度评级（grade/gradeName/turn）作为档案，不再保留人名。
registerSaveMigration(2, (old) => {
  const next = old && typeof old === 'object' ? old : {};
  stripPeopleFields(next);
  next.version = 3;
  return next;
});

function applyMigrations(data) {
  let current = data;
  let version = current.version ?? 1;
  if (!Number.isInteger(version)) throw new Error('存档版本号无效。');
  if (version > SAVE_VERSION) throw new Error('此存档来自更新的版本，当前程序无法读取。');
  let guard = 0;
  while (version < SAVE_VERSION) {
    const migrate = SAVE_MIGRATIONS.get(version);
    if (!migrate) throw new Error(`缺少从版本 ${version} 升级的迁移。`);
    current = migrate(current);
    version = current.version;
    guard += 1;
    if (guard > 100) throw new Error('存档迁移出现循环。');
  }
  return current;
}

/**
 * 让旧存档兼容新增内容：新政策/科技默认未调查，新区域/邦国按初始数据补入，
 * 新关系补零或沿用初始值。这样数据包扩容不需要作废旧档。
 */
export function addMissingContent(raw) {
  const game = raw;
  const baseline = createInitialState({ seed: game.seed ?? 1 });
  game.version = SAVE_VERSION;
  for (const key of ['polities', 'regions', 'relations', 'wars', 'projects', 'missions', 'ideas', 'techs', 'unlocks', 'flags']) {
    if (!game[key] || typeof game[key] !== 'object') {
      game[key] = Array.isArray(baseline[key]) ? [] : deepClone(baseline[key]);
    }
  }
  if (!Array.isArray(game.wars)) game.wars = [];
  if (!Array.isArray(game.projects)) game.projects = [];
  if (!Array.isArray(game.missions)) game.missions = [];
  if (!Array.isArray(game.chronicle)) game.chronicle = [];
  if (typeof game.nextId !== 'number') game.nextId = 1;
  if (typeof game.turn !== 'number') game.turn = 1;
  if (typeof game.season !== 'number') game.season = 0;
  if (typeof game.year !== 'number') game.year = 1;
  if (!game.playerId || !game.polities[game.playerId]) {
    for (const [id, p] of Object.entries(baseline.polities)) {
      if (p.isPlayer) {
        game.playerId = id;
        game.polities[id] = deepClone(p);
        break;
      }
    }
  }
  for (const regionSeed of REGIONS) {
    const region = game.regions[regionSeed.id];
    if (!region) {
      game.regions[regionSeed.id] = createRegionState(regionSeed);
    } else {
      region.rebellion = Boolean(region.rebellion);
      region.rebellionTurns = region.rebellionTurns || 0;
      if (!('integratedTurn' in region)) region.integratedTurn = region.ownerId ? 0 : null;
      // 旧档没有地图坐标时，用当前内容的布局回填（不改归属与数值）。
      if (!Number.isFinite(region.x) && Number.isFinite(regionSeed.x)) region.x = regionSeed.x;
      if (!Number.isFinite(region.y) && Number.isFinite(regionSeed.y)) region.y = regionSeed.y;
    }
  }
  for (const politySeed of INITIAL_POLITIES) {
    if (!game.polities[politySeed.id]) game.polities[politySeed.id] = createPolityState(politySeed);
  }
  for (const polity of Object.values(game.polities)) {
    if (!polity.factions) polity.factions = { nobles: 50, commoners: 50, scholars: 45, military: 45 };
    if (polity.isPlayer) {
      if (!('threat' in polity)) polity.threat = 0;
      if (!('collapseTurns' in polity)) polity.collapseTurns = 0;
      if (!('reformCooldownUntil' in polity)) polity.reformCooldownUntil = 0;
    }
  }
  const ids = Object.keys(game.polities);
  for (const id of ids) {
    if (!game.relations[id]) game.relations[id] = {};
  }
  for (const a of ids) {
    for (const b of ids) {
      if (a === b) continue;
      if (!(b in game.relations[a])) {
        const fallback = baseline.relations?.[a]?.[b] ?? 0;
        game.relations[a][b] = fallback;
      }
    }
  }
  for (const idea of ALL_IDEAS) {
    if (!game.ideas[idea.id]) game.ideas[idea.id] = createIdeaState();
    else {
      const st = game.ideas[idea.id];
      if (!('firstCompletionDone' in st)) st.firstCompletionDone = Boolean(st.completedTurn) || st.everActive;
      if (!('enactedOnce' in st)) st.enactedOnce = Boolean(st.completedTurn) || st.everActive;
      if (!('suspendedTurn' in st)) st.suspendedTurn = null;
    }
  }
  for (const tech of TECHS) {
    if (!game.techs[tech.id]) game.techs[tech.id] = createTechState();
    else {
      for (const stage of ['conversion', 'diffusion']) {
        if (!game.techs[tech.id][stage]) {
          game.techs[tech.id][stage] = { status: 'none', score: 0, grade: 0, projectId: null, completedTurn: null };
        }
      }
    }
  }
  // 已知流派：初始 ∪ 原有记录 ∪ 已有进度所在流派，去重并按分支 order 排序。
  // 这样无论是旧格式直接反序列化，还是手动构造、缺 discoveries 的对象，都不会泄露未知流派，也不会丢失已有进度。
  game.discoveries = normalizeDiscoveries(game);
  // v3：团队/幕僚彻底退出引擎；旧对象残留的 team 与任务/调查人物字段在此一并清理。
  stripPeopleFields(game);
  game.unlocks = game.unlocks || {};
  for (const key of ['selections', 'structures']) {
    if (!Array.isArray(game.unlocks[key])) game.unlocks[key] = [];
  }
  for (const id of baseline.unlocks.selections) if (!game.unlocks.selections.includes(id)) game.unlocks.selections.push(id);
  for (const id of baseline.unlocks.structures) if (!game.unlocks.structures.includes(id)) game.unlocks.structures.push(id);
  game.flags = game.flags || {};
  if (!game.flags.eventCooldowns) game.flags.eventCooldowns = {};
  if (!game.stats) game.stats = deepClone(baseline.stats);
  else for (const [key, value] of Object.entries(baseline.stats)) if (!(key in game.stats)) game.stats[key] = value;
  if (!('ending' in game)) game.ending = null;
  if (game.phase !== 'ended') game.phase = 'playing';
  return game;
}

export function validateSave(data) {
  const errors = [];
  if (!data || typeof data !== 'object') return ['存档不是对象。'];
  if (!data.polities || typeof data.polities !== 'object') errors.push('缺少邦国数据。');
  if (!data.regions || typeof data.regions !== 'object') errors.push('缺少区域数据。');
  if (!data.playerId) errors.push('缺少玩家邦国标识。');
  return errors;
}

export function serializeGame(game) {
  return JSON.stringify(game);
}

export function deserializeGame(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('存档不是合法的 JSON。');
  }
  const errors = validateSave(data);
  if (errors.length) throw new Error(errors.join(' '));
  data = applyMigrations(data);
  data = addMissingContent(data);
  return data;
}

export function writeSave(game, storage = globalThis.localStorage) {
  if (!storage) return { ok: false, error: '当前环境没有本地存档。' };
  try {
    storage.setItem(STORAGE_KEY, serializeGame(game));
    return { ok: true };
  } catch (error) {
    return { ok: false, error: `写入存档失败：${error.message}` };
  }
}

export function readSave(storage = globalThis.localStorage) {
  if (!storage) return { ok: false, game: null, error: '当前环境没有本地存档。' };
  try {
    const text = storage.getItem(STORAGE_KEY);
    if (!text) return { ok: false, game: null, error: '' };
    return { ok: true, game: deserializeGame(text) };
  } catch (error) {
    return { ok: false, game: null, error: `读取存档失败：${error.message}` };
  }
}

export function clearSave(storage = globalThis.localStorage) {
  if (!storage) return;
  storage.removeItem(STORAGE_KEY);
}

export { SAVE_MIGRATIONS };
