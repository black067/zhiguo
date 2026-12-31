// seat 内容加载骨架（W2/W3 用）。
// - 文件约定（待 W2/W3 内容落盘后填入 manifest.SEAT_PACK_FILES）：`packs/seats/<seatId>.js`，export const SEAT_PACK = { seat, dossier?, eraContext?, objects? } 或 default。
// - 运行时注册：registerSeatPackage(seatId, { seat, dossier?, eraContext?, objects? })；loadSeatPackageFile 先查注册表再查文件表。
// - seat 须为 canonical SEATS 的 id；entry_year 须落在该席 canonical 的 entryYears/availableBands 内。
import * as canonicalModule from '../../canonical/index.js';
import { SEAT_PACK_FILES } from '../manifest.js';
import { validateContent } from '../../validate.js';
import { isPlainObject } from '../../schema/kernel.js';

export const SEAT_FILES = SEAT_PACK_FILES;

const registry = new Map();

/** @param {string} seatId @param {{seat:object, dossier?:object, eraContext?:object, objects?:object}} pkg */
export function registerSeatPackage(seatId, pkg) {
  if (typeof seatId !== 'string' || !seatId) throw new Error('registerSeatPackage: seatId 须为非空字符串');
  if (!isPlainObject(pkg) || !isPlainObject(pkg.seat)) throw new Error('registerSeatPackage: pkg 须为 {seat, dossier?, eraContext?, objects?}');
  registry.set(seatId, pkg);
  return seatId;
}
export function unregisterSeatPackage(seatId) { return registry.delete(seatId); }
export function getSeatPackage(seatId) { return registry.get(seatId) || null; }
export function listSeatPackages() { return [...registry.keys()].sort(); }
export function clearSeatPackages() { registry.clear(); }

export function pickSeatPackageFromModule(mod) {
  if (!mod) return null;
  if (isPlainObject(mod.SEAT_PACK)) return mod.SEAT_PACK;
  if (isPlainObject(mod.seatPackage)) return mod.seatPackage;
  if (isPlainObject(mod.default)) {
    if (isPlainObject(mod.default.SEAT_PACK)) return mod.default.SEAT_PACK;
    if (isPlainObject(mod.default.seat)) return mod.default;
  }
  return null;
}

/** 读取 seat 包文件（不做内容校验）。未登记/未落盘返回 null。 */
export async function loadSeatPackageFile(seatId, opts = {}) {
  const files = opts.files || SEAT_FILES;
  const file = files && files[seatId];
  if (!file) return null;
  const importFn = opts.importFn || ((url) => import(url));
  const base = opts.baseUrl || new URL('./', import.meta.url);
  try {
    const mod = await importFn(new URL(file, base).href);
    const picked = pickSeatPackageFromModule(mod);
    if (picked) return picked;
    return { _loadError: { seatId, file, error: `seat 模块 ${file} 未导出可识别的 SEAT_PACK（需 export const SEAT_PACK = {seat,dossier,objects?} 或 default）`, code: 'E-PACK-EXPORT' } };
  } catch (e) {
    const code = e && e.code;
    const msg = String(e && e.message || e);
    // 文件不存在（席包未落盘）→ 返回 null（由调用方报 missing / E-PACK-031），不是载入失败
    if (code === 'ERR_MODULE_NOT_FOUND' && (msg.includes(file) || msg.includes(seatId))) return null;
    return { _loadError: { seatId, file, error: msg, code: code || null } };
  }
}

/**
 * 校验 seat 内容 + dossier 内容 + 与 canonical 席位的一致性。
 * W7：`opts.extension === '20c'` 时为 20c 扩展席校验路径（不看 canonical SEATS；入局年/期/band 来自扩展 manifest）：
 *   opts.extensionSeat = { entryYears:number[], entryPeriod?:string, bands?:string[] }（缺省则由 seat.entry_year 推断 X 期与 EXT20）；
 *   要求 seat.extension === '20c'；seat.entry_period 必须为 `X<entry_year>`；entry_year ∈ entryYears；band=EXT20。
 * 主盘路径（未传 extension）与之前完全一致（E-PACK-030/033 等不变）。
 * @returns {{ok:boolean, errors:object[], warnings:object[]}}
 */
export function validateSeatPackage(seat, dossier, opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const errors = []; const warnings = [];
  const ext = opts.extension === '20c' ? '20c' : undefined;
  if (!isPlainObject(seat)) {
    errors.push({ rule_id: 'E-PACK-031', severity: 'error', path: '$.seat', message: '缺 seat 内容对象（W2/W3 席位包）' });
    return { ok: false, errors, warnings };
  }
  const sr = validateContent(seat, ext ? { type: 'seat', extension: ext } : { type: 'seat' });
  errors.push(...sr.errors);
  if (ext) {
    // W7：20c 扩展席 —— 不走 canonical SEATS；按扩展 manifest 的 entryYears / X 期 / EXT20 校验
    const extSeat = opts.extensionSeat || null;
    if (!extSeat) {
      errors.push({ rule_id: 'E-EXT20-001', severity: 'error', path: '$.seat.id', message: `seat.id=${JSON.stringify(seat.id)} 未在 20c 扩展 manifest 登记` });
    } else {
      if (seat.extension !== '20c') errors.push({ rule_id: 'E-EXT20-004', severity: 'error', path: '$.seat.extension', message: `20c 扩展席 seat.extension 须为 '20c'（实为 ${JSON.stringify(seat.extension)}）` });
      const entryYears = Array.isArray(extSeat.entryYears) && extSeat.entryYears.length ? extSeat.entryYears : [];
      if (typeof seat.entry_year === 'number' && entryYears.length && !entryYears.includes(seat.entry_year)) {
        errors.push({ rule_id: 'E-EXT20-002', severity: 'error', path: '$.seat.entry_year', message: `seat.entry_year=${seat.entry_year} 不在 20c 扩展席位的入局年 ${JSON.stringify(entryYears)} 内` });
      }
      const wantPeriod = `X${seat.entry_year}`;
      if (typeof seat.entry_year === 'number' && !Number.isInteger(seat.entry_year)) errors.push({ rule_id: 'E-EXT20-002', severity: 'error', path: '$.seat.entry_year', message: `20c 席 seat.entry_year 须为整数：${seat.entry_year}` });
      if (seat.entry_period !== wantPeriod) errors.push({ rule_id: 'E-EXT20-003', severity: 'error', path: '$.seat.entry_period', message: `20c 席 seat.entry_period 须为 ${wantPeriod}（与 entry_year=${seat.entry_year} 对应），实为 ${JSON.stringify(seat.entry_period)}` });
    }
  } else {
    const canonSeat = (canon.SEATS || []).find((s) => s.id === seat.id) || null;
    if (!canonSeat) errors.push({ rule_id: 'E-PACK-030', severity: 'error', path: '$.seat.id', message: `seat.id=${JSON.stringify(seat.id)} 不是 canonical SEATS 中的席位` });
    if (canonSeat) {
      const entryYears = Array.isArray(canonSeat.entryYears) && canonSeat.entryYears.length
        ? canonSeat.entryYears
        : (Array.isArray(canonSeat.entryOptions) && canonSeat.entryOptions.length ? canonSeat.entryOptions.map((o) => o.year) : [canonSeat.entryYear]);
      if (typeof seat.entry_year === 'number' && !entryYears.includes(seat.entry_year)) {
        errors.push({ rule_id: 'E-PACK-033', severity: 'error', path: '$.seat.entry_year', message: `seat.entry_year=${seat.entry_year} 不在 canonical 席位的入局年 ${JSON.stringify(entryYears)} 内（同席可多入局年，但每席须用 canonical 年）` });
      }
      const bands = canonSeat.availableBands || canonSeat.playableBands || [];
      if (typeof seat.entry_year === 'number' && bands.length) {
        const band = bands.find((b) => b === bandIdOfYear(seat.entry_year, canon));
        if (!band) errors.push({ rule_id: 'E-PACK-033', severity: 'error', path: '$.seat.entry_year', message: `seat.entry_year=${seat.entry_year} 所在年代档不在 canonical 席位的 availableBands ${JSON.stringify(bands)} 内` });
      }
    }
  }
  if (dossier !== undefined && dossier !== null) {
    const dr = validateContent(dossier, ext ? { type: 'dossier', extension: ext } : { type: 'dossier' });
    errors.push(...dr.errors);
    if (dossier.id !== seat.dossier_ref) errors.push({ rule_id: 'E-PACK-032', severity: 'error', path: '$.seat.dossier_ref', message: `seat.dossier_ref=${JSON.stringify(seat.dossier_ref)} 与 dossier.id=${JSON.stringify(dossier.id)} 不一致` });
    if (Array.isArray(dossier.seat_refs) && dossier.seat_refs.length && !dossier.seat_refs.includes(seat.id)) {
      warnings.push({ rule_id: 'E-PACK-W33', severity: 'warning', path: '$.dossier.seat_refs', message: `dossier.seat_refs 未列出席位 ${seat.id}（建议列入）` });
    }
  } else {
    errors.push({ rule_id: 'E-PACK-032', severity: 'error', path: '$.dossier', message: `缺 dossier 内容（seat.dossier_ref=${JSON.stringify(seat.dossier_ref)}；W2/W3 档案须先落盘/注册）` });
  }
  return { ok: errors.length === 0, errors, warnings };
}

function bandIdOfYear(year, canon) {
  const bands = canon.ERA_BANDS || [];
  for (const b of bands) {
    const start = b.startYear ?? b.start_year; const end = b.endYear ?? b.end_year;
    if (typeof start === 'number' && typeof end === 'number' && year >= start && year < end) return b.id;
  }
  return null;
}

export default { SEAT_FILES, registerSeatPackage, unregisterSeatPackage, getSeatPackage, listSeatPackages, clearSeatPackages, loadSeatPackageFile, validateSeatPackage, pickSeatPackageFromModule };
