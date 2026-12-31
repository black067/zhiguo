// W10：多年入局年变体 loader / scan（Node 侧；只读；独立于 canonical base 120 席与 20c 扩展）。
// 文件：packs/variants/seat.<canonical-slug>@<entryYear>.js；导出 SEAT_VARIANT（也接受 SEAT_PACK / default）。
// 不改 SEAT_PACK_FILES（仍 120 base）；变体计数独立（36）。
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as canonicalModule from '../../canonical/index.js';
import { LIB_TRADITIONS, LIB_FORMATION } from '../../lib/index.js';
import { pickSeatPackageFromModule } from '../seats/index.js';
import { VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, getVariantSpec } from './manifest.js';
import { validateSeatVariant } from './validate.js';

/** 列出 variants/ 下已落盘的变体文件 → [{id, file}]（id = `seat.<slug>@<year>`）；规范格式之外的文件不纳入（在 scan 里报 unknownFiles） */
export function discoverVariantFiles(opts = {}) {
  try {
    const dir = opts.dir || new URL('./', import.meta.url);
    const names = readdirSync(fileURLToPath(dir)).filter((f) => /^seat\..+@-?\d+\.js$/.test(f));
    return names.sort().map((file) => ({ id: file.replace(/\.js$/, ''), file }));
  } catch { return []; }
}

/** 读取并 pick 一个变体包（不校验）；缺失返回 null；导出不可识别/载入失败返回 {_loadError} */
export async function loadVariantById(variantId, opts = {}) {
  const files = { ...(opts.files || SEAT_VARIANT_FILES) };
  const file = files[variantId] || null;
  if (!file) return null;
  const baseUrl = opts.baseUrl || new URL('./', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const existsCheck = opts.existsCheck || ((f) => { try { return existsSync(fileURLToPath(new URL(f, baseUrl))); } catch { return false; } });
  if (!existsCheck(file)) return null;
  try {
    const mod = await importFn(new URL(file, baseUrl).href);
    const picked = mod && mod.SEAT_VARIANT ? pickSeatPackageFromModule({ SEAT_PACK: mod.SEAT_VARIANT }) : (mod && mod.SEAT_PACK ? pickSeatPackageFromModule({ SEAT_PACK: mod.SEAT_PACK }) : pickSeatPackageFromModule(mod));
    if (!picked) return { _loadError: { id: variantId, file, error: `变体模块未导出可识别的 SEAT_VARIANT / SEAT_PACK / default（需 {seat,dossier,objects?}）` } };
    return picked;
  } catch (e) {
    return { _loadError: { id: variantId, file, error: String((e && e.message) || e) } };
  }
}

/**
 * 扫描 W10 变体（独立于 scanSeatPackages base 120）：expected/required = 36。
 * @param {{files?:object, requiredIds?:string[], canonical?:object, libTraditions?:any, libFormation?:any, baseUrl?:URL, importFn?:Function, existsCheck?:Function, dir?:URL, requireEntryPolicy?:boolean, includeDiscovered?:boolean}} [opts]
 * @returns {{ok, expected, present, valid, invalid, missing, loadErrors, required, requiredPresent, requiredMissing, ids, reports, han, sources, unknownFiles, discovered, errors, warnings}}
 */
export async function scanSeatVariants(opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const libTraditions = opts.libTraditions || LIB_TRADITIONS;
  const libFormation = opts.libFormation || LIB_FORMATION;
  const baseUrl = opts.baseUrl || new URL('./', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const files = { ...(opts.files || SEAT_VARIANT_FILES) };
  const existsCheck = opts.existsCheck || ((f) => { try { return existsSync(fileURLToPath(new URL(f, baseUrl))); } catch { return false; } });
  const requiredIds = opts.requiredIds || W10_REQUIRED_VARIANTS;
  const reports = {}; const errors = []; const warnings = []; const missing = []; const loadErrors = [];
  let present = 0; let valid = 0; let invalid = 0;
  // 规范 id 顺序：W10_VARIANT_IDS（36）∪ opts.files 额外键（用于负例/部分落盘测试）
  const ids = [...new Set([...W10_VARIANT_IDS, ...Object.keys(files)])];
  for (const id of ids) {
    const spec = getVariantSpecByIdSafe(id);
    const file = files[id];
    const baseMeta = { id, seatId: spec ? spec.seatId : null, year: spec ? spec.year : null, baseEntryYear: spec ? spec.baseEntryYear : null, entryPeriod: spec ? spec.entryPeriod : null, band: spec ? spec.band : null, areaEraRef: spec ? spec.areaEraRef : null, file: file || null };
    if (!spec) { reports[id] = { ...baseMeta, status: 'unknown', ok: false, errors: [], warnings: [{ rule_id: 'E-PACK-V-W01', severity: 'warning', path: `packs/variants/${file || '?'}`, message: `变体文件 ${id} 不在 W10 manifest（36 个）；已忽略（请核对文件名/年）` }] }; warnings.push(...reports[id].warnings); continue; }
    if (!file) { missing.push(id); reports[id] = { ...baseMeta, status: 'missing', ok: false, errors: [], warnings: [] }; continue; }
    if (!existsCheck(file)) { missing.push(id); reports[id] = { ...baseMeta, status: 'missing', ok: false, errors: [], warnings: [] }; continue; }
    let picked = null;
    try {
      const mod = await importFn(new URL(file, baseUrl).href);
      picked = mod && mod.SEAT_VARIANT ? pickSeatPackageFromModule({ SEAT_PACK: mod.SEAT_VARIANT }) : (mod && mod.SEAT_PACK ? pickSeatPackageFromModule({ SEAT_PACK: mod.SEAT_PACK }) : pickSeatPackageFromModule(mod));
    } catch (e) {
      const msg = String((e && e.message) || e);
      loadErrors.push({ id, file, error: msg });
      reports[id] = { ...baseMeta, status: 'load_error', ok: false, errors: [{ rule_id: 'E-PACK-V-LOAD', severity: 'error', path: `packs/variants/${file}`, message: `变体包载入失败（${file}）：${msg}` }], warnings: [] };
      errors.push(...reports[id].errors);
      continue;
    }
    if (!picked) {
      const msg = `变体模块 ${file} 未导出可识别的 SEAT_VARIANT / SEAT_PACK / default（需 {seat,dossier,objects?}）`;
      loadErrors.push({ id, file, error: msg });
      reports[id] = { ...baseMeta, status: 'load_error', ok: false, errors: [{ rule_id: 'E-PACK-V-LOAD', severity: 'error', path: `packs/variants/${file}`, message: msg }], warnings: [] };
      errors.push(...reports[id].errors);
      continue;
    }
    present += 1;
    const vr = validateSeatVariant(picked, { canonical: canon, seatId: spec.seatId, year: spec.year, baseYear: spec.baseEntryYear, libTraditions, libFormation, requireEntryPolicy: opts.requireEntryPolicy !== false });
    const errs = vr.errors.map((e) => ({ ...e, variantId: id, file, path: e.path }));
    const warns = vr.warnings.map((w) => ({ ...w, variantId: id, file }));
    errors.push(...errs); warnings.push(...warns);
    const sources = picked && picked.dossier && Array.isArray(picked.dossier.sources) ? picked.dossier.sources.length : 0;
    reports[id] = { ...baseMeta, status: vr.ok ? 'ok' : 'invalid', ok: vr.ok, entryYear: vr.entryYear, counts: vr.counts, hanCount: vr.hanCount, sources, entryPolicy: vr.entryPolicy || null, errors: errs, warnings: warns };
    if (vr.ok) valid += 1; else invalid += 1;
  }
  // 已落盘但不在 manifest 的变体文件（命名错/多余）
  const discovered = opts.includeDiscovered === false ? [] : discoverVariantFiles({ dir: opts.dir || baseUrl });
  const known = new Set([...W10_VARIANT_IDS, ...Object.keys(files)]);
  const unknownFiles = discovered.filter((d) => !known.has(d.id));
  for (const u of unknownFiles) warnings.push({ rule_id: 'E-PACK-V-W01', severity: 'warning', path: `packs/variants/${u.file}`, message: `发现未登记变体文件 ${u.file}（不在 W10 manifest 36 个；已忽略）` });
  const okReports = Object.values(reports).filter((r) => r && r.status === 'ok');
  const hc = okReports.map((r) => r.hanCount).filter((n) => typeof n === 'number');
  const sc = okReports.map((r) => r.sources).filter((n) => typeof n === 'number');
  const sumUp = (a) => a.reduce((x, y) => x + y, 0);
  const requiredPresent = requiredIds.filter((id) => reports[id] && reports[id].ok);
  const requiredMissing = requiredIds.filter((id) => !(reports[id] && reports[id].ok));
  return {
    ok: invalid === 0 && loadErrors.length === 0,
    kind: 'w10-variants', expected: Object.keys(SEAT_VARIANT_FILES).length, present, valid, invalid, missing, loadErrors,
    required: requiredIds.length, requiredPresent: requiredPresent.length, requiredMissing,
    ids: W10_VARIANT_IDS.slice(),
    han: { count: hc.length, min: hc.length ? Math.min(...hc) : 0, max: hc.length ? Math.max(...hc) : 0, avg: hc.length ? Math.round(sumUp(hc) / hc.length) : 0, over10k: okReports.filter((r) => r.hanCount > 10000).map((r) => r.id) },
    sources: { count: sc.length, total: sumUp(sc), min: sc.length ? Math.min(...sc) : 0, max: sc.length ? Math.max(...sc) : 0, below3: okReports.filter((r) => r.sources < 3).map((r) => r.id) },
    unknownFiles, discovered, reports, errors, warnings,
  };
}
function getVariantSpecByIdSafe(id) {
  const i = id.lastIndexOf('@');
  if (i <= 0) return null;
  return getVariantSpec(id.slice(0, i), Number(id.slice(i + 1)));
}

export default { discoverVariantFiles, loadVariantById, scanSeatVariants };
