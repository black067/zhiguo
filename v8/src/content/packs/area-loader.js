// 区域包加载器：按 manifest 动态 import `packs/areas/oz-XX.js`；缺失/语法错/导出缺失均记录为可读报告，不抛。
// 可在测试/工具中注入 modules 或自定义 importFn；真实加载走默认。
import { AREA_IDS, AREA_PACK_FILES, BAND_IDS } from './manifest.js';
import { normalizeAreaPack, validateAreaPack } from './area-pack.js';

/** 从模块命名空间取出 AREA_PACK（export const AREA_PACK / export default / areaPack / pack） */
export function pickAreaPackFromModule(mod) {
  if (!mod) return null;
  if (mod.AREA_PACK && typeof mod.AREA_PACK === 'object') return mod.AREA_PACK;
  if (mod.areaPack && typeof mod.areaPack === 'object') return mod.areaPack;
  if (mod.pack && typeof mod.pack === 'object') return mod.pack;
  if (mod.default && typeof mod.default === 'object') {
    if (mod.default.AREA_PACK && typeof mod.default.AREA_PACK === 'object') return mod.default.AREA_PACK;
    if (Array.isArray(mod.default.cells)) return mod.default;
  }
  return null;
}

/**
 * 加载区域包模块（不校验内容）。
 * @param {{areaIds?: string[], modules?: Record<string, any>, importFn?: (url:string)=>Promise<any>, baseUrl?: URL}} [opts]
 * @returns {Promise<{modules: Record<string, any>, raw: Record<string, any>, missing: {areaId:string,file:string}[], loadErrors: {areaId:string,file:string,error:string,code?:string}[]}>}
 */
export async function loadAreaPackModules(opts = {}) {
  const areaIds = opts.areaIds || AREA_IDS;
  const baseUrl = opts.baseUrl || new URL('./areas/', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const modules = {};
  const raw = {};
  const missing = [];
  const loadErrors = [];
  for (const areaId of areaIds) {
    const file = AREA_PACK_FILES[areaId];
    if (!file) continue;
    let mod;
    if (opts.modules && Object.prototype.hasOwnProperty.call(opts.modules, areaId)) {
      mod = opts.modules[areaId];
    } else if (opts.modules && Object.prototype.hasOwnProperty.call(opts.modules, file)) {
      mod = opts.modules[file];
    } else {
      try {
        const url = new URL(file, baseUrl).href;
        mod = await importFn(url);
      } catch (e) {
        const code = e && e.code;
        const msg = String(e && e.message || e);
        const isNotFound = code === 'ERR_MODULE_NOT_FOUND' && (msg.includes(file) || msg.includes(areaId));
        if (isNotFound) missing.push({ areaId, file });
        else loadErrors.push({ areaId, file, error: msg, code: code || null });
        continue;
      }
    }
    const packRaw = pickAreaPackFromModule(mod);
    if (!packRaw) {
      loadErrors.push({ areaId, file, error: `模块 ${file} 未导出可识别的区域包（需 export const AREA_PACK 或 export default {id,name,cells,...}）`, code: 'E-PACK-EXPORT' });
      continue;
    }
    modules[areaId] = mod;
    raw[areaId] = packRaw;
  }
  return { modules, raw, missing, loadErrors };
}

/**
 * 由原始区域包构造注册表（纯函数，供加载器与测试用）。
 * @param {Record<string, any>|any[]} rawPacks areaId→raw pack 或数组
 * @param {{canonical?: object, expectedAreaIds?: string[]}} [opts]
 */
export function buildAreaRegistry(rawPacks, opts = {}) {
  const entries = Array.isArray(rawPacks)
    ? rawPacks.map((p, i) => [((p && p.id) || `OZ-??-${i}`), p])
    : Object.entries(rawPacks || {});
  const packs = {};
  const reports = {};
  const cellsByArea = {};
  const cellsByKey = {};
  for (const [areaId, rawPack] of entries) {
    const rep = validateAreaPack(rawPack, { canonical: opts.canonical, expectedAreaId: areaId });
    reports[areaId] = rep;
    if (rep.pack) {
      cellsByArea[areaId] = rep.pack.cells.slice().sort((a, b) => BAND_IDS.indexOf(a.bandId) - BAND_IDS.indexOf(b.bandId));
      for (const c of rep.pack.cells) if (c && c.bandId) cellsByKey[`${areaId}|${c.bandId}`] = c;
    }
    if (rep.ok) packs[areaId] = rep.pack;
  }
  return { packs, reports, cellsByArea, cellsByKey };
}

/**
 * 加载 + 校验全部区域包。返回：
 *  { packs(仅有效包), rawPacks, reports(含无效包报告), cellsByArea, cellsByKey, missing, loadErrors, invalid, order, summary }
 */
export async function loadAreaPacks(opts = {}) {
  const loaded = opts.modules || opts.raw
    ? { raw: opts.raw || modulesToRaw(opts.modules), missing: [], loadErrors: [], modules: opts.modules || {} }
    : await loadAreaPackModules({ areaIds: opts.areaIds, importFn: opts.importFn, baseUrl: opts.baseUrl });
  const built = buildAreaRegistry(loaded.raw, { canonical: opts.canonical });
  const expected = opts.areaIds || AREA_IDS;
  const missing = (loaded.missing || []).slice();
  // 未出现在 raw、也未报 missing/loadError 的登记区 → 记为缺失（如 modules 注入不全时）
  for (const id of expected) {
    if (!(id in loaded.raw) && !missing.some((m) => m.areaId === id) && !(loaded.loadErrors || []).some((e) => e.areaId === id)) missing.push({ areaId: id, file: AREA_PACK_FILES[id] || '?' });
  }
  const invalid = Object.entries(built.reports).filter(([, r]) => !r.ok).map(([areaId]) => areaId);
  const order = expected.filter((id) => built.packs[id]);
  const summary = {
    expected: expected.length, loaded: Object.keys(loaded.raw || {}).length, valid: Object.keys(built.packs).length,
    invalid: invalid.length, missing: missing.length, loadErrors: (loaded.loadErrors || []).length,
    cells: Object.values(built.packs).reduce((n, p) => n + p.cells.length, 0),
    playableCells: Object.values(built.packs).reduce((n, p) => n + p.cells.filter((c) => c.playable === true).length, 0),
    nonPlayableCells: Object.values(built.packs).reduce((n, p) => n + p.cells.filter((c) => c.playable === false).length, 0),
  };
  return { ...built, rawPacks: loaded.raw || {}, missing, loadErrors: loaded.loadErrors || [], invalid, order, summary };
}

function modulesToRaw(modules) {
  const raw = {};
  for (const [k, mod] of Object.entries(modules || {})) {
    const p = pickAreaPackFromModule(mod) || (typeof mod === 'object' && Array.isArray(mod.cells) ? mod : null);
    if (p) raw[k] = p;
  }
  return raw;
}

export { normalizeAreaPack, validateAreaPack };
