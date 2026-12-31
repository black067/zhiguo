// W7：20c 扩展 loader / scan / validate / bundle（Node 侧只读；不混入 canonical SEAT_PACK_FILES / 80–120 计数）。
// 20c 席包与主盘同一 `SEAT_PACK` 合同：`{ seat, dossier, objects }`，文件 `extension/20c/seats/seat.20c.*.js`，
// export `EXT20_SEAT` 或 `SEAT_PACK` 或 default。校验复用 packs/seat-pack.js（validateSeatPack(..., {extension:'20c'})），
// 构包复用 buildSeatBundle（bundle.extension='20c'）；5 对象/事件/节点/失败条件/e 入口模板规则与主盘一致。
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  EXT20_META, EXT20_SEAT_IDS, EXT20_RESERVED_SEAT_IDS, EXT20_ALL_SEAT_IDS, EXT20_SEATS_BY_ID, EXT20_SEAT_PACK_FILES,
  EXT20_NODE_IDS, EXT20_NODE_SPECS, EXT20_EVENT_ID_PREFIX, EXT20_BANDS, EXT20_TERMINAL_YEAR, EXT20_ENTRY_PERIODS,
  EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges,
} from './manifest.js';
import { validateSeatPack, buildSeatBundle } from '../../packs/seat-pack.js';
import { pickSeatPackageFromModule } from '../../packs/seats/index.js';
import * as canonicalModule from '../../canonical/index.js';
import { LIB_TRADITIONS, LIB_FORMATION } from '../../lib/index.js';
import { issue } from '../../validate.js';

const EXT = '20c';

/** 列出 `extension/20c/seats/` 下已落盘的 20c 席包文件 → [{seatId, file}] */
export function discoverExtensionSeatFiles(opts = {}) {
  try {
    const dir = opts.dir || new URL('./seats/', import.meta.url);
    const names = readdirSync(fileURLToPath(dir)).filter((f) => /^seat\.20c\..*\.js$/.test(f));
    return names.sort().map((file) => ({ seatId: file.replace(/\.js$/, ''), file }));
  } catch { return []; }
}

/**
 * 校验一个 20c 扩展席包（纯校验，不落盘）。等价 validateSeatPack(pkg, {...extension:'20c'})。
 * - seat.id 须在扩展 manifest；seat.extension 须为 '20c'；seat.entry_year ∈ 该席 entryYears（整数）；seat.entry_period 须为 `X<entry_year>`；
 * - objects 可使用 band EXT20 / X 期；其余对象规则、引用闭合、entryPolicy（严格 eligible，W46 warning）、events/nodes/failureConditions 透传与主盘一致。
 * @param {{seat:object,dossier:object,objects?:object}} pkg
 * @param {{seatId?:string, expectedEntryYear?:number, requireEntryPolicy?:boolean, canonical?:object, libTraditions?:any, libFormation?:any}} [opts]
 */
export function validateExtensionSeat(pkg, opts = {}) {
  const seatId = opts.seatId || (pkg && pkg.seat && pkg.seat.id) || null;
  const spec = seatId ? (EXT20_SEATS_BY_ID[seatId] || null) : null;
  const base = { canonical: opts.canonical || canonicalModule, libTraditions: opts.libTraditions || LIB_TRADITIONS, libFormation: opts.libFormation || LIB_FORMATION };
  const vr = validateSeatPack(pkg, { ...base, seatId, extension: EXT, expectedEntryYear: opts.expectedEntryYear, requireEntryPolicy: opts.requireEntryPolicy !== false });
  // 扩展 manifest 登记（不在 manifest 的 seat.20c.* → 可读错误；validateSeatPack 已按扩展路径校验，但 manifest 登记单列）
  if (seatId && !spec) vr.errors.push(issue('E-EXT20-001', '$.seat.id', `seat.id=${JSON.stringify(seatId)} 未在 20c 扩展 manifest 登记（EXT20_ALL_SEAT_IDS）`));
  vr.ok = vr.errors.length === 0;
  return { ...vr, extension: EXT, seatId, seatSpec: spec };
}

/**
 * 扫描 20c 扩展席（独立于 canonical scanSeatPackages）：读 seats/ 文件 → 模块 → validateExtensionSeat → 汇总；缺失/载入失败/校验失败均如实记录，不抛。
 * @param {{canonical?:object, libTraditions?:any, libFormation?:any, files?:Record<string,string>, modules?:Record<string,any>, importFn?:Function, baseUrl?:URL, dir?:URL, includeDiscovered?:boolean, requiredIds?:string[]}} [opts]
 */
export async function scanExtensionSeats(opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const libTraditions = opts.libTraditions || LIB_TRADITIONS;
  const libFormation = opts.libFormation || LIB_FORMATION;
  const baseUrl = opts.baseUrl || new URL('./seats/', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const files = { ...(opts.files || EXT20_SEAT_PACK_FILES) };
  const discovered = opts.includeDiscovered === false ? [] : discoverExtensionSeatFiles({ dir: opts.dir || baseUrl });
  for (const d of discovered) if (!files[d.seatId]) files[d.seatId] = d.file;
  const existsCheck = opts.existsCheck || ((file) => { try { return existsSync(fileURLToPath(new URL(file, baseUrl))); } catch { return false; } });
  const reports = {}; const errors = []; const warnings = []; const missing = []; const loadErrors = [];
  const nodeIds = []; const eventIds = []; const failureConditionIds = [];
  let valid = 0; let invalid = 0; let present = 0;
  for (const [seatId, file] of Object.entries(files)) {
    let mod; let picked = null;
    if (opts.modules && Object.prototype.hasOwnProperty.call(opts.modules, seatId)) {
      mod = opts.modules[seatId];
      picked = mod && (mod.EXT20_SEAT || mod.SEAT_PACK || mod.seatPackage || mod.default) ? pickSeatPackageFromModule(mod) : pickSeatPackageFromModule({ default: mod });
      if (!picked && mod && mod.seat) picked = mod;
    } else {
      try {
        if (!existsCheck(file)) { missing.push(seatId); reports[seatId] = { seatId, file: `extension/20c/seats/${file}`, status: 'missing', ok: false, extension: EXT, errors: [], warnings: [] }; continue; }
        mod = await importFn(new URL(file, baseUrl).href);
        // 支持 EXT20_SEAT / SEAT_PACK / default
        picked = mod && mod.EXT20_SEAT ? pickSeatPackageFromModule({ SEAT_PACK: mod.EXT20_SEAT }) : pickSeatPackageFromModule(mod);
      } catch (e) {
        const msg = String((e && e.message) || e);
        loadErrors.push({ seatId, file, error: msg, code: (e && e.code) || null });
        reports[seatId] = { seatId, file: `extension/20c/seats/${file}`, status: 'load_error', ok: false, extension: EXT, errors: [{ rule_id: 'E-PACK-LOAD', severity: 'error', path: `extension/20c/seats/${file}`, message: `20c seat 包载入失败（${file}）：${msg}` }], warnings: [] };
        errors.push({ rule_id: 'E-PACK-LOAD', severity: 'error', path: `extension/20c/seats/${file}`, seatId, message: `20c seat 包载入失败（${file}）：${msg}` });
        continue;
      }
    }
    if (!picked) {
      const msg = `20c seat 模块 ${file} 未导出可识别的 EXT20_SEAT/SEAT_PACK/default（需 {seat,dossier,objects?}）`;
      loadErrors.push({ seatId, file, error: msg, code: 'E-PACK-EXPORT' });
      reports[seatId] = { seatId, file: `extension/20c/seats/${file}`, status: 'load_error', ok: false, extension: EXT, errors: [{ rule_id: 'E-PACK-LOAD', severity: 'error', path: `extension/20c/seats/${file}`, message: msg }], warnings: [] };
      errors.push({ rule_id: 'E-PACK-LOAD', severity: 'error', path: `extension/20c/seats/${file}`, seatId, message: msg });
      continue;
    }
    present += 1;
    const vr = validateSeatPack(picked, { seatId, canonical: canon, libTraditions, libFormation, extension: EXT, requireEntryPolicy: true });
    const packErrors = vr.errors.map((e) => ({ ...e, seatId, file, pack: seatId, extension: EXT }));
    errors.push(...packErrors);
    warnings.push(...vr.warnings.map((w) => ({ ...w, seatId, file, extension: EXT })));
    const objs = (picked && picked.objects && typeof picked.objects === 'object') ? picked.objects : {};
    const idsOf = (v) => (Array.isArray(v) ? v : (v && typeof v === 'object' ? [v] : [])).map((x) => x && typeof x.id === 'string' ? x.id : null).filter(Boolean);
    for (const id of idsOf(objs.nodes)) nodeIds.push({ seatId, id });
    for (const id of idsOf(objs.events)) eventIds.push({ seatId, id });
    for (const id of idsOf(objs.failureConditions)) failureConditionIds.push({ seatId, id });
    reports[seatId] = {
      seatId, file: `extension/20c/seats/${file}`, status: vr.ok ? 'ok' : 'invalid', ok: vr.ok, extension: EXT,
      entryYear: vr.entryYear, entryPeriod: (picked && picked.seat && picked.seat.entry_period) || null, bandId: 'EXT20',
      counts: vr.counts, hanCount: vr.hanCount, entryPolicy: vr.entryPolicy || null, errors: packErrors, warnings: vr.warnings,
    };
    if (vr.ok) valid += 1; else invalid += 1;
  }
  const isOk = (id) => !!(reports[id] && reports[id].ok);
  const requiredIds = opts.requiredIds || EXT20_SEAT_IDS;
  const requiredPresent = requiredIds.filter(isOk);
  const requiredMissing = requiredIds.filter((id) => !isOk(id));
  const presentNodeIds = [...new Set(nodeIds.map((n) => n.id))];
  const presentEventIds = [...new Set(eventIds.map((e) => e.id))];
  const presentFailureIds = [...new Set(failureConditionIds.map((f) => f.id))];
  const missingNodeIds = EXT20_NODE_IDS.filter((id) => !presentNodeIds.includes(id));
  // W8：20c 继任/换席边（独立于 canonical 480 边；与 engine 对齐的 EXT20_SUCCESSOR_EDGES）
  const edgeValidation = validateExtensionEdges();
  const edgeErrors = edgeValidation.errors.map((e) => ({ ...e, rule_id: e.rule_id || 'E-EXT20-EDGE-001', severity: 'error' }));
  for (const e of edgeErrors) errors.push(e);
  for (const w of edgeValidation.warnings) warnings.push(w);
  return {
    ok: invalid === 0 && loadErrors.length === 0 && edgeValidation.ok,
    extension: EXT,
    meta: EXT20_META,
    expected: Object.keys(files).length, present, valid, invalid, missing, loadErrors,
    required: requiredIds.length, requiredPresent: requiredPresent.length, requiredMissing,
    seedCount: EXT20_SEAT_IDS.length, plannedCount: EXT20_META.plannedCount,
    reservedMissing: (EXT20_RESERVED_SEAT_IDS || []).filter((id) => !isOk(id)),
    nodeSpecs: EXT20_NODE_SPECS, nodeIds: presentNodeIds, missingNodeIds, nodeCount: presentNodeIds.length, requiredNodeCount: EXT20_NODE_IDS.length,
    eventIds: presentEventIds, eventIdPrefix: EXT20_EVENT_ID_PREFIX,
    failureConditionIds: presentFailureIds,
    edges: EXT20_SUCCESSOR_EDGES, edgeIds: EXT20_EDGE_IDS, edgeCount: EXT20_EDGE_IDS.length, invalidEdges: edgeErrors, edgeValidation,
    errors, warnings, reports, discovered, files,
  };
}

/**
 * 加载单个 20c 扩展席并构造 bundle（只读，不写规则）。
 * @param {string} seatId e.g. 'seat.20c.europe-mediterranean.german-empire-1914'
 * @param {number} [entryYear] 省略用扩展 manifest 的 entryYear；须 ∈ 该席 entryYears，否则 invalid E-EXT20-002
 * @param {{importFn?:Function, baseUrl?:URL, canonical?:object, libTraditions?:any, libFormation?:any, seatPackages?:Record<string,any>}} [opts]
 * @returns {Promise<{ok:boolean,status:'ok'|'missing'|'invalid',seatId:string,entryYear:number|null,entryPeriod:string|null,bandId:'EXT20'|null,extension:'20c',centuryExtension:true,seat:object|null,dossier:object|null,eraContext:any,bundle:object|null,errors:object[],warnings:object[],counts:object,hanCount?:number,entryPolicy:object|null,validation:object|null}>}
 */
export async function loadExtensionSeatContent(seatId, entryYear, opts = {}) {
  const errors = []; const warnings = [];
  const libTraditions = opts.libTraditions || LIB_TRADITIONS;
  const libFormation = opts.libFormation || LIB_FORMATION;
  const canon = opts.canonical || canonicalModule;
  const spec = EXT20_SEATS_BY_ID[seatId] || null;
  const baseReturn = { seatId, entryYear: entryYear === undefined || entryYear === null ? (spec ? spec.entryYear : null) : entryYear, entryPeriod: spec ? spec.entryPeriod : null, bandId: 'EXT20', extension: EXT, centuryExtension: true, seat: null, dossier: null, eraContext: null, bundle: null, errors, warnings, counts: {}, validation: null };
  if (!spec) {
    errors.push(issue('E-EXT20-001', '$.seatId', `未知 20c 席位：${seatId}（不在 extension/20c manifest EXT20_ALL_SEAT_IDS）`));
    return { ok: false, status: 'invalid', ...baseReturn, entryPeriod: null, entryPolicy: null };
  }
  const year = (entryYear === undefined || entryYear === null) ? spec.entryYear : entryYear;
  if (!Number.isInteger(year) || !spec.entryYears.includes(year)) {
    errors.push(issue('E-EXT20-002', '$.entryYear', `入局年 ${year} 不适用于 20c 席位 ${seatId}（允许 ${JSON.stringify(spec.entryYears)}；20c 扩展入局期 X 期独立于主盘 E0–E9）`));
    return { ok: false, status: 'invalid', ...baseReturn, entryYear: year, entryPolicy: null };
  }
  const baseUrl = opts.baseUrl || new URL('./seats/', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  let pkg = (opts.seatPackages && opts.seatPackages[seatId]) || null;
  if (!pkg) {
    const relFile = EXT20_SEAT_PACK_FILES[seatId] || `${seatId}.js`;
    const fileUrl = new URL(relFile, baseUrl);
    try {
      if (!existsSync(fileURLToPath(fileUrl))) {
        errors.push(issue('E-PACK-031', '$.seat', `20c 席位内容未落盘/未注册：${seatId}（文件约定 extension/20c/seats/${seatId}.js；W7 仅种子 6 席，预留 14 席 W8+）`));
        return { ok: false, status: 'missing', ...baseReturn, entryYear: year, entryPolicy: null };
      }
      const mod = await importFn(fileUrl.href);
      pkg = mod && mod.EXT20_SEAT ? mod.EXT20_SEAT : (mod && (mod.SEAT_PACK || mod.default) ? pickSeatPackageFromModule(mod) : null);
    } catch (e) {
      errors.push(issue('E-PACK-031', '$.seat', `20c seat 包载入失败：${String((e && e.message) || e)}`));
      return { ok: false, status: 'invalid', ...baseReturn, entryYear: year, entryPolicy: null };
    }
  }
  if (!pkg || typeof pkg !== 'object' || !pkg.seat) {
    errors.push(issue('E-PACK-031', '$.seat', `20c seat 模块未导出可识别的 EXT20_SEAT/SEAT_PACK/default（${seatId}）`));
    return { ok: false, status: 'invalid', ...baseReturn, entryYear: year, entryPolicy: null };
  }
  const rawPack = { seat: pkg.seat ?? null, dossier: pkg.dossier ?? null, objects: pkg.objects !== undefined ? pkg.objects : undefined, eraContext: pkg.eraContext };
  const vr = validateSeatPack(rawPack, { seatId, canonical: canon, libTraditions, libFormation, extension: EXT, expectedEntryYear: year, requireEntryPolicy: true });
  for (const e of vr.errors) errors.push(e);
  for (const w of vr.warnings) warnings.push(w);
  let bundle = null;
  if (vr.hasObjects) {
    const br = buildSeatBundle(rawPack, { libTraditions, libFormation });
    bundle = br.bundle;
  } else {
    bundle = { seat: rawPack.seat, dossier: rawPack.dossier, actors: [], relations: [], institutions: [], venues: [], channels: [], traditions: [], currents: [], programs: [], goalClusters: [], policyTemplates: [], policies: [], obligations: [], outcomes: [], facts: [], events: [], networks: [], regions: [] };
  }
  bundle.extension = EXT;
  // bundle.seat 附扩展元数据副本（name/areaId/entryPeriod/bandId/entryYears；不修改 pack 原对象）——engine 从 content.seat 窥视席位元数据用
  if (rawPack.seat && typeof rawPack.seat === 'object') {
    const seatCopy = { ...rawPack.seat, name: spec.name, areaId: spec.areaId, entryPeriod: spec.entryPeriod, entryPeriods: spec.entryPeriods, bandId: 'EXT20', entryYears: spec.entryYears };
    if (Array.isArray(spec.subregionIds)) seatCopy.subregionIds = spec.subregionIds;
    bundle.seat = seatCopy;
  }
  bundle.extensionMeta = { id: EXT20_META.id, name: spec.name, areaId: spec.areaId, entryPeriod: spec.entryPeriod, bandId: 'EXT20', terminalYear: EXT20_TERMINAL_YEAR };
  bundle.eraContext = rawPack.eraContext ?? null;
  bundle.areaPack = null;
  bundle.cell = null;
  const ok = errors.length === 0;
  return {
    ok, status: ok ? 'ok' : 'invalid', seatId, entryYear: year, entryPeriod: spec.entryPeriod, bandId: 'EXT20', extension: EXT, centuryExtension: true,
    seat: rawPack.seat || null, dossier: rawPack.dossier || null, eraContext: rawPack.eraContext ?? null, bundle,
    errors, warnings, counts: vr.counts, hanCount: vr.hanCount, entryPolicy: vr.entryPolicy || null,
    validation: { ok: vr.ok, errors: vr.errors, warnings: vr.warnings, counts: vr.counts, ids: vr.ids, hasObjects: vr.hasObjects, reports: vr.reports, entryPolicy: vr.entryPolicy || null, extension: EXT },
  };
}

/** 只读构建 20c bundle（不校验；校验请先 validateExtensionSeat）；加 extension:'20c' 标记 */
export function buildExtensionBundle(pkg, opts = {}) {
  const br = buildSeatBundle(pkg, { libTraditions: opts.libTraditions || LIB_TRADITIONS, libFormation: opts.libFormation || LIB_FORMATION });
  br.bundle.extension = EXT;
  if (br.bundle.seat && typeof br.bundle.seat === 'object') {
    const spec = EXT20_SEATS_BY_ID[br.bundle.seat.id] || null;
    br.bundle.seat = { ...br.bundle.seat, ...(spec ? { name: spec.name, areaId: spec.areaId, entryPeriod: spec.entryPeriod, entryPeriods: spec.entryPeriods, bandId: 'EXT20', entryYears: spec.entryYears } : {}) };
    br.bundle.extensionMeta = { id: EXT20_META.id, name: spec ? spec.name : null, areaId: spec ? spec.areaId : null, entryPeriod: spec ? spec.entryPeriod : null, bandId: 'EXT20', terminalYear: EXT20_TERMINAL_YEAR };
  }
  return br;
}

/** 批量加载 20c 席（只读；同 loadSeatContents 形状） */
export async function loadExtensionSeatContents(seatIds, o = {}) {
  const idsArr = Array.isArray(seatIds) ? seatIds : Object.keys(seatIds || {});
  const results = {}; const okIds = []; const failed = [];
  for (const id of idsArr) {
    let r;
    try { r = await loadExtensionSeatContent(id, o.entryYearBySeat && Object.prototype.hasOwnProperty.call(o.entryYearBySeat, id) ? o.entryYearBySeat[id] : o.entryYear, o); }
    catch (e) { r = { ok: false, status: 'error', seatId: id, errors: [issue('E-PACK-LOAD', '$', `loadExtensionSeatContent 抛错：${String((e && e.message) || e)}`)] }; }
    results[id] = r;
    if (r.ok) okIds.push(id); else failed.push({ seatId: id, status: r.status, reason: (r.errors && r.errors[0] && r.errors[0].rule_id) || r.status });
  }
  return { ok: failed.length === 0, requested: idsArr.length, okIds, failed, results };
}

/** 列出 20c 席位元数据（engine/UI 只读） */
export function listExtensionSeats() { return Object.values(EXT20_SEATS_BY_ID); }
/** 扩展元信息（engine ensureExtension('20c') / UI 入口） */
export function loadExtensionManifest() { return { meta: EXT20_META, seats: Object.values(EXT20_SEATS_BY_ID), seatIds: EXT20_SEAT_IDS, reservedSeatIds: EXT20_RESERVED_SEAT_IDS, entryPeriods: EXT20_ENTRY_PERIODS, nodeIds: EXT20_NODE_IDS, nodeSpecs: EXT20_NODE_SPECS, bands: EXT20_BANDS, terminalYear: EXT20_TERMINAL_YEAR }; }

export const defaultExtensionContentRuntime = { loadSeatContent: loadExtensionSeatContent, loadSeatContents: loadExtensionSeatContents, scanSeatPackages: scanExtensionSeats, validateSeatPack: validateExtensionSeat, buildBundle: buildExtensionBundle, listSeats: listExtensionSeats };
/** 别名（engine/UI 约定） */
export const loadExtensionContent = loadExtensionSeatContent;
export { EXT20_META, EXT20_SEAT_IDS, EXT20_RESERVED_SEAT_IDS, EXT20_ALL_SEAT_IDS, EXT20_SEATS_BY_ID, EXT20_ENTRY_PERIODS, EXT20_NODE_IDS, EXT20_NODE_SPECS, EXT20_BANDS, EXT20_TERMINAL_YEAR, EXT20_SUCCESSOR_EDGES, EXT20_EDGE_IDS, validateExtensionEdges };

export default defaultExtensionContentRuntime;
