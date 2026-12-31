// W2 内容运行时门面：区域包 + seat pack（seat+dossier+objects）完整校验与 bundle 构造 + 共享库 traditions/formation。
// 默认实例 defaultContentRuntime 使用真实区域包（packs/registry.js eager）与真实 seat 文件（按 seatId 约定 `packs/seats/<seatId>.js`，
// 需要时才动态 import，`SEAT_PACK_FILES`/canonical 120 席映射）；缺失/无效通过 status + errors 表达，不抛、不造内容。
import * as canonicalModule from '../canonical/index.js';
import { validateContent, validateBag, bandForYear, issue, isPlainObject } from '../validate.js';
import {
  AREA_PACKS, AREA_PACK_LOAD, validateAreaPack as validateAreaPackBase,
  getAreaCoverageReport as getAreaCoverageReportBase,
} from './registry.js';
import { loadDossier as loadDossierFile, validateDossierContent } from './dossiers/index.js';
import { SEAT_FILES, loadSeatPackageFile, validateSeatPackage as validateSeatPackageBase, pickSeatPackageFromModule } from './seats/index.js';
import { makeAllSeatFiles, SEAT_PACK_FILES, ALL_SEAT_PACK_FILES, W4_SEAT_IDS, W5_SEAT_IDS, W6_SEAT_IDS, W7_SEAT_IDS } from './manifest.js';
/** W4–W7 新席：loadSeatContent 时启用入口可提 execution 模板检查（W46 warning 不阻断 ok） */
const ENTRY_POLICY_SEAT_IDS = new Set([...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS]);
import { validateSeatPack, buildSeatBundle, normalizeSeatObjects, OBJECT_KEYS } from './seat-pack.js';
import { scanSeatPackages } from './seat-loader.js';
import * as lib from '../lib/index.js';

/**
 * 创建一个内容运行时（独立状态；测试可注入 packs/seatPackages/dossiers/lib）。
 * @param {{packs?: object, seatPackages?: Record<string, {seat:object,dossier?:object,eraContext?:object,objects?:object}>, dossiers?: Record<string, object>, canonical?: object, missing?: any[], loadErrors?: any[], reports?: object, seatFiles?: object, dossierFiles?: object, libTraditions?: object, libFormation?: object, importFn?: Function, baseUrl?: URL}} [opts]
 */
export function createContentRuntime(opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const packs = { ...(opts.packs || AREA_PACKS) };
  const seatPackages = new Map(Object.entries(opts.seatPackages || {}));
  const dossierMap = new Map(Object.entries(opts.dossiers || {}));
  const seatFiles = { ...makeAllSeatFiles(canon.SEATS || []), ...SEAT_FILES, ...(opts.seatFiles || {}) };
  const libTraditions = opts.libTraditions || lib.LIB_TRADITIONS;
  const libFormation = opts.libFormation || lib.LIB_FORMATION;
  const missingAreas = opts.missing || AREA_PACK_LOAD.missing;
  const areaLoadErrors = opts.loadErrors || AREA_PACK_LOAD.loadErrors;
  const areaReports = opts.reports || AREA_PACK_LOAD.reports;

  function getAreaPack(areaId) { return packs[areaId] || null; }
  function getAreaCells(areaId) { const p = packs[areaId]; return p ? p.cells : []; }
  function getAreaCell(areaId, bandId) { const p = packs[areaId]; return p ? (p.cells.find((c) => c.bandId === bandId) || null) : null; }
  function validateAreaPack(pack, o = {}) { return validateAreaPackBase(pack, { canonical: canon, ...o }); }
  function getAreaCoverage() { return getAreaCoverageReportBase({ packs, canonical: canon }); }
  function getAreaPackReport(areaId) { return areaReports[areaId] || null; }
  function listAreaIdsWithPacks() { return Object.keys(packs); }

  function registerDossier(dossierRef, dossier) { dossierMap.set(dossierRef, dossier); return dossierRef; }
  function getDossier(dossierRef) { return dossierMap.get(dossierRef) || null; }
  function listDossiers() { return [...dossierMap.keys()].sort(); }

  function registerSeatPackage(seatId, pkg) {
    if (!isPlainObject(pkg) || !isPlainObject(pkg.seat)) throw new Error('registerSeatPackage: pkg 须为 {seat, dossier?, objects?, eraContext?}');
    seatPackages.set(seatId, pkg);
    return seatId;
  }
  function getSeatPackage(seatId) { return seatPackages.get(seatId) || null; }
  function listSeatPackages() { return [...seatPackages.keys()].sort(); }

  /** 加载 dossier（本地注入优先 → 文件表 → 缺失）；返回 {ok,status,id,dossier,errors,warnings} */
  async function loadDossier(dossierRef) {
    if (dossierMap.has(dossierRef)) {
      const dossier = dossierMap.get(dossierRef);
      const r = validateContent(dossier, { type: 'dossier' });
      const errors = r.errors.slice();
      return { ok: errors.length === 0, id: dossier.id || dossierRef, status: errors.length === 0 ? 'ok' : 'invalid', dossier, errors, warnings: r.warnings || [], source: 'memory' };
    }
    return loadDossierFile(dossierRef, { files: opts.dossierFiles || {}, importFn: opts.importFn, baseUrl: opts.baseUrl });
  }

  /**
   * 加载某席位的完整内容（seat pack：seat + dossier + objects）。
   * 不抛异常：缺失/无效通过 status + errors 表达。
   * @param {string} seatId canonical seat id（如 seat.east-asia-core.qin-han）
   * @param {number} [entryYear] 入局年；省略时用 pack 的 seat.entry_year（无 pack 时用 canonical entryYear）。
   *   须 ∈ canonical seat.entryYears 且所在档 ∈ availableBands；与 pack 覆盖的 entry_year 不一致 → E-PACK-036。
   * @returns {Promise<{ok:boolean, status:'ok'|'missing'|'invalid', seatId:string, entryYear:number|null, bandId:string|null, canonicalSeat:object|null, seat:object|null, dossier:object|null, eraContext:object|null, areaPack:object|null, cell:object|null, bundle:object|null, errors:object[], warnings:object[], counts:object, validation:object|null}>}
   */
  async function loadSeatContent(seatId, entryYear) {
    const errors = []; const warnings = [];
    const canonSeat = (canon.SEATS || []).find((s) => s.id === seatId) || null;
    if (!canonSeat) {
      return { ok: false, status: 'invalid', seatId, entryYear: entryYear ?? null, bandId: null, canonicalSeat: null, seat: null, dossier: null, eraContext: null, areaPack: null, cell: null, bundle: null, errors: [issue('E-PACK-030', '$.seatId', `未知席位：${seatId}（不在 canonical SEATS 中）`)], warnings, counts: {}, validation: null };
    }
    const entryYears = Array.isArray(canonSeat.entryYears) && canonSeat.entryYears.length
      ? canonSeat.entryYears
      : (Array.isArray(canonSeat.entryOptions) && canonSeat.entryOptions.length ? canonSeat.entryOptions.map((o) => o.year) : [canonSeat.entryYear]);
    const bands = canonSeat.availableBands || canonSeat.playableBands || [];
    // 1) 找 seat 包：本地注册 → 文件表（按 seatId 约定）
    let pkg = seatPackages.get(seatId) || null;
    if (!pkg && seatFiles[seatId]) {
      const loaded = await loadSeatPackageFile(seatId, { files: seatFiles, importFn: opts.importFn, baseUrl: opts.baseUrl });
      if (loaded && loaded._loadError) errors.push(issue('E-PACK-031', '$.seat', `seat 包载入失败：${loaded._loadError.error}`));
      else if (loaded) pkg = loaded;
    }
    const packYear = pkg && isPlainObject(pkg.seat) && typeof pkg.seat.entry_year === 'number' ? pkg.seat.entry_year : null;
    const year = entryYear === undefined || entryYear === null ? (packYear ?? canonSeat.entryYear) : entryYear;
    const bandId0 = bandForYear(year);
    const baseReturn = { seatId, entryYear: year, bandId: bandId0, canonicalSeat: canonSeat, areaPack: packs[canonSeat.areaId] || null };
    if (!entryYears.includes(year) || (bands.length && !bands.includes(bandId0))) {
      return { ok: false, status: 'invalid', ...baseReturn, bandId: bandId0, seat: null, dossier: null, eraContext: null, cell: null, bundle: null, errors: [...errors, issue('E-PACK-033', '$.entryYear', `入局年 ${year} 不适用于席位 ${seatId}（canonical 入局年 ${JSON.stringify(entryYears)}；可玩档 ${JSON.stringify(bands)}）`)], warnings, counts: {}, validation: null };
    }
    if (!pkg) {
      errors.push(issue('E-PACK-031', '$.seat', `席位内容未落盘/未注册：${seatId}（文件约定 packs/seats/${seatId}.js；W2 仅 10 个试点席，W3+ 继续）`));
      return { ok: false, status: 'missing', ...baseReturn, bandId: bandId0, seat: null, dossier: null, eraContext: null, cell: null, bundle: null, errors, warnings, counts: {}, validation: null };
    }
    // 2) dossier：包内 → 本地/文件加载（拆分时）
    let dossier = pkg.dossier || null;
    if (!dossier && isPlainObject(pkg.seat) && pkg.seat.dossier_ref) {
      const dr = await loadDossier(pkg.seat.dossier_ref);
      if (dr.dossier) dossier = dr.dossier; else errors.push(...dr.errors);
    }
    // 3) 原始 pack（objects 可写在 pkg.objects，也容忍 W1 式 extras 键）
    const rawPack = { seat: pkg.seat ?? null, dossier, objects: pkg.objects !== undefined ? pkg.objects : (pkg.extras !== undefined ? pkg.extras : undefined), eraContext: pkg.eraContext };
    // 4) 完整校验（seat + dossier + objects + 引用闭合；W4 新席另做入口可提 execution 模板的静态检查 → W46 报告/warning）
    const vr = validateSeatPack(rawPack, { seatId, canonical: canon, libTraditions, libFormation, expectedEntryYear: year, requireEntryPolicy: ENTRY_POLICY_SEAT_IDS.has(seatId) });
    for (const e of vr.errors) errors.push(e);
    for (const w of vr.warnings) warnings.push(w);
    // 5) 区域包 / 年代格
    const areaId = canonSeat.areaId;
    const areaPack = packs[areaId] || null;
    if (!areaPack) warnings.push(issue('E-PACK-W34', '$.areaPack', `区域包未加载：${areaId}（W1 区包缺失或校验未通过；见 AREA_PACK_LOAD）`, 'warning'));
    const contentBand = isPlainObject(rawPack.seat) && typeof rawPack.seat.entry_year === 'number' ? bandForYear(rawPack.seat.entry_year) : bandId0;
    const cell = areaPack ? (areaPack.cells.find((c) => c.bandId === contentBand) || null) : null;
    if (areaPack && !cell) warnings.push(issue('E-PACK-W35', '$.cell', `区域包 ${areaId} 缺 ${contentBand} 格`, 'warning'));
    if (areaPack && isPlainObject(rawPack.seat) && typeof rawPack.seat.area_era_ref === 'string' && rawPack.seat.area_era_ref) {
      const cellIds = areaPack.cells.map((c) => c.id);
      if (!cellIds.includes(rawPack.seat.area_era_ref)) {
        warnings.push(issue('E-PACK-W36', '$.seat.area_era_ref', `seat.area_era_ref=${rawPack.seat.area_era_ref} 不是区包 ${areaId} 的格 id（${cellIds.join(', ')}）；W2 约定 'OZ-xx-Bx'（仅 warning）`, 'warning'));
      }
    }
    // 6) bundle（objects 展平 + 共享库 traditions 合并；附 areaPack/cell/eraContext 供 engine/UI 读取）
    let bundle = null;
    if (vr.hasObjects) {
      const br = buildSeatBundle(rawPack, { libTraditions, libFormation });
      bundle = br.bundle;
    } else {
      // W1 式包（无 objects）：仍给出稳定形状的空集合，便于 engine/UI 统一读取；并加 warning 提示
      bundle = {
        seat: rawPack.seat, dossier: rawPack.dossier,
        actors: [], relations: [], institutions: [], venues: [], channels: [], traditions: [], currents: [], programs: [],
        goalClusters: [], policyTemplates: [], policies: [], obligations: [], outcomes: [], facts: [], events: [], networks: [], regions: [],
      };
      warnings.push(issue('E-PACK-W40', '$.objects', 'seat pack 无 objects（W1 式包）：bundle 仅含空集合；W2 试点应带 actors/relations/currents/programs/goals/policies/obligations/outcomes/facts', 'warning'));
    }
    bundle.eraContext = rawPack.eraContext ?? null;
    bundle.areaPack = areaPack;
    bundle.cell = cell ?? null;
    const ok = errors.length === 0;
    return {
      ok, status: ok ? 'ok' : 'invalid', seatId, entryYear: year, bandId: contentBand, canonicalSeat: canonSeat,
      seat: rawPack.seat || null, dossier: rawPack.dossier || null, eraContext: rawPack.eraContext ?? null, areaPack, cell, bundle,
      errors, warnings, counts: vr.counts, hanCount: vr.hanCount,
      entryPolicy: vr.entryPolicy || null,
      validation: { ok: vr.ok, errors: vr.errors, warnings: vr.warnings, counts: vr.counts, ids: vr.ids, hasObjects: vr.hasObjects, reports: vr.reports, entryPolicy: vr.entryPolicy || null },
    };
  }

  /**
   * 批量只读加载多个席位（W4 AI 世界 / 工具用；不写规则）：逐个 loadSeatContent，返回 {results:{seatId:r}, okIds, failed:[{seatId,status,reason}]}。
   * @param {string[]} seatIds
   * @param {{entryYear?: number, entryYearBySeat?: Record<string, number>}} [o]
   */
  async function loadSeatContents(seatIds, o = {}) {
    const idsArr = Array.isArray(seatIds) ? seatIds : Object.keys(seatIds || {});
    const results = {}; const okIds = []; const failed = [];
    for (const id of idsArr) {
      const y = o.entryYearBySeat && Object.prototype.hasOwnProperty.call(o.entryYearBySeat, id) ? o.entryYearBySeat[id] : o.entryYear;
      let r;
      try { r = await loadSeatContent(id, y); } catch (e) { r = { ok: false, status: 'error', seatId: id, errors: [issue('E-PACK-LOAD', '$', `loadSeatContent 抛错：${String(e && e.message || e)}`)] }; }
      results[id] = r;
      if (r.ok) okIds.push(id); else failed.push({ seatId: id, status: r.status, reason: (r.errors && r.errors[0] && r.errors[0].rule_id) || r.status });
    }
    return { ok: failed.length === 0, requested: idsArr.length, okIds, failed, results };
  }

  /** 便捷：校验一个 seat 包（不依赖运行时注册表）。W1 的 validateSeatPackage(seat,dossier) 仍可用。 */
  function validateSeatPackage(seat, dossier) { return validateSeatPackageBase(seat, dossier, { canonical: canon }); }
  /** W2：完整校验 seat pack（seat + dossier + objects + 引用闭合） */
  function validateSeatPackFull(pack, o = {}) { return validateSeatPack(pack, { canonical: canon, libTraditions, libFormation, ...o }); }
  /** W2：纯 bundle 构造（不校验；先 validateSeatPack） */
  function buildBundle(pack, o = {}) { return buildSeatBundle(pack, { libTraditions, libFormation, ...o }); }
  /** W2：扫描试点 seat packs（真实文件 / 自定义 files/modules） */
  function scanSeats(o = {}) { return scanSeatPackages({ canonical: canon, libTraditions, libFormation, ...o }); }

  function getMissingAreas() { return missingAreas.slice(); }
  function getAreaLoadErrors() { return areaLoadErrors.slice(); }

  return {
    canonical: canon, packs, missingAreas, areaLoadErrors, libTraditions, libFormation,
    getAreaPack, getAreaCells, getAreaCell, validateAreaPack, getAreaCoverage, getAreaPackReport, listAreaIdsWithPacks, getMissingAreas, getAreaLoadErrors,
    registerDossier, getDossier, listDossiers, loadDossier,
    registerSeatPackage, getSeatPackage, listSeatPackages,
    loadSeatContent, loadSeatContents, validateSeatPackage, validateSeatPack: validateSeatPackFull, buildSeatBundle: buildBundle, scanSeatPacks: scanSeats,
    validateDossierContent, validateContent, validateBag,
    // 共享库（只读）
    getTradition: (id) => libTraditions[id] || null, getFormationSchema: (id) => libFormation[id] || null,
    get libTraditionsMap() { return libTraditions; },
  };
}

/** 默认运行时（真实区域包 + 真实 seat 文件按需加载 + 共享库种子；缺失时如实 missing） */
export const defaultContentRuntime = createContentRuntime();
export const contentRuntime = defaultContentRuntime;

/** 批量只读加载多席（W4 AI 世界 helper；不写规则）：等价 defaultContentRuntime.loadSeatContents */
export function loadSeatContents(seatIds, opts = {}) {
  return defaultContentRuntime.loadSeatContents(seatIds, opts);
}

/** 给 core.setContentLoader 用的加载器：async ({seatId, entryYear}) => loadSeatContent 结果（含 seat/dossier/eraContext/areaPack/bundle） */
export function createSeatContentLoader(runtime = defaultContentRuntime) {
  return async ({ seatId, entryYear } = {}) => runtime.loadSeatContent(seatId, entryYear);
}

export { validateSeatPack, buildSeatBundle, normalizeSeatObjects, OBJECT_KEYS, pickSeatPackageFromModule, makeAllSeatFiles, SEAT_PACK_FILES, ALL_SEAT_PACK_FILES, scanSeatPackages };
export default createContentRuntime;
