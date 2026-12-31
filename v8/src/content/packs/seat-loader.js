// W2 seat pack 扫描/加载（Node 侧）：按 SEAT_PACK_FILES（试点 10 席）或自定义 files 动态 import，
// 用 validateSeatPack 做完整校验（seat+dossier+objects+引用闭合），产出逐包报告；缺失/载入失败/校验失败均如实记录，不抛。
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readdirSync } from 'node:fs';
import {
  SEAT_PACK_FILES, ALL_SEAT_PACK_FILES,
  W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS, W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W4_SEAT_IDS, W4_REQUIRED_SEAT_IDS, W4_OPTIONAL_SEAT_IDS,
  W5_SEAT_IDS, W5_REQUIRED_SEAT_IDS, W5_OPTIONAL_SEAT_IDS,
  W6_SEAT_IDS, W6_REQUIRED_SEAT_IDS, W6_OPTIONAL_SEAT_IDS,
  W7_SEAT_IDS, W7_REQUIRED_SEAT_IDS, W7_OPTIONAL_SEAT_IDS,
  W8_SEAT_IDS, W8_REQUIRED_SEAT_IDS, W8_OPTIONAL_SEAT_IDS,
} from './manifest.js';
/** W4 起“须有入口可提 execution 模板”的席：W4 16 + W5 20 + W6 24 + W7 20 + W8 20（W2/W3 不强求，不产生 W46；20c 扩展席由 extension loader 单独强制） */
const ENTRY_POLICY_SEAT_IDS = [...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS, ...W8_SEAT_IDS];
import { pickSeatPackageFromModule } from './seats/index.js';
import { validateSeatPack } from './seat-pack.js';
import * as canonicalModule from '../canonical/index.js';
import { LIB_TRADITIONS, LIB_FORMATION } from '../lib/index.js';
// W10：多年入局年变体独立扫描（不混入 base 120 席；opts.skipVariants === true 可跳过）
import { scanSeatVariants } from './variants/loader.js';

/** 列出 packs/seats 目录下已落盘的 seat pack 文件（`seat.*.js`）→ [{seatId,file}]；目录不可读返回 []。 */
export function discoverSeatFiles(opts = {}) {
  try {
    const dir = opts.dir || new URL('./seats/', import.meta.url);
    const names = readdirSync(fileURLToPath(dir)).filter((f) => /^seat\..*\.js$/.test(f));
    return names.sort().map((file) => ({ seatId: file.replace(/\.js$/, ''), file }));
  } catch { return []; }
}

/**
 * 扫描 seat packs：读取模块 → validateSeatPack → 汇总。
 * @param {{files?: Record<string,string>, modules?: Record<string, any>, importFn?: (url:string)=>Promise<any>, baseUrl?: URL, existsCheck?: (file:string)=>boolean, libTraditions?: any, libFormation?: any, canonical?: any, includeDiscovered?: boolean, requiredIds?: string[], optionalIds?: string[]}} [opts]
 *   requiredIds/optionalIds 缺省 = W8 口径：W8_REQUIRED_SEAT_IDS（W2 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 + W8 20 = 119）、W8_OPTIONAL_SEAT_IDS（asante）。
 *   传 W2/W3/W4/W5/W6/W7_REQUIRED_SEAT_IDS 可做各自收尾门。20c 扩展席不在本扫描（见 extension/20c/loader.js scanExtensionSeats）。
 * @returns {Promise<{ok:boolean, expected:number, present:number, valid:number, invalid:number, missing:string[], loadErrors:{seatId:string,file:string,error:string}[], required:number, requiredPresent:number, requiredMissing:string[], optional:number, optionalPresent:number, optionalMissing:string[], w2RequiredPresent:number, w3Present:number, w4Present:number, w5Present:number, w6Present:number, w7Present:number, w8Present:number, w6Han:object, w7Han:object, w8Han:object, errors:object[], warnings:object[], reports:Record<string,object>, discovered: {seatId:string,file:string}[]}>}
 */
export async function scanSeatPackages(opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const baseUrl = opts.baseUrl || new URL('./seats/', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const requiredIds = opts.requiredIds || W8_REQUIRED_SEAT_IDS;
  const optionalIds = opts.optionalIds || W8_OPTIONAL_SEAT_IDS;
  const files = { ...(opts.files || SEAT_PACK_FILES) };
  // 已落盘但不在文件表里的额外 seat 文件（W3+ 席包）：发现并纳入
  const discovered = opts.includeDiscovered === false ? [] : discoverSeatFiles({ dir: baseUrl });
  for (const d of discovered) if (!files[d.seatId]) files[d.seatId] = d.file;
  const existsCheck = opts.existsCheck || ((file) => { try { return existsSync(fileURLToPath(new URL(file, baseUrl))); } catch { return false; } });
  const reports = {}; const errors = []; const warnings = []; const missing = []; const loadErrors = [];
  let valid = 0; let invalid = 0; let present = 0;
  for (const [seatId, file] of Object.entries(files)) {
    let mod; let picked = null;
    if (opts.modules && Object.prototype.hasOwnProperty.call(opts.modules, seatId)) {
      mod = opts.modules[seatId];
      picked = mod && (mod.SEAT_PACK || mod.seatPackage || mod.default) ? pickSeatPackageFromModule(mod) : pickSeatPackageFromModule({ default: mod });
    } else {
      try {
        if (!existsCheck(file)) { missing.push(seatId); reports[seatId] = { seatId, file, status: 'missing', ok: false, errors: [], warnings: [] }; continue; }
        mod = await importFn(new URL(file, baseUrl).href);
        picked = pickSeatPackageFromModule(mod);
      } catch (e) {
        const msg = String(e && e.message || e);
        loadErrors.push({ seatId, file, error: msg, code: (e && e.code) || null });
        reports[seatId] = { seatId, file, status: 'load_error', ok: false, errors: [{ rule_id: 'E-PACK-LOAD', severity: 'error', path: `packs/seats/${file}`, message: `seat 包载入失败（${file}）：${msg}` }], warnings: [] };
        errors.push({ rule_id: 'E-PACK-LOAD', severity: 'error', path: `packs/seats/${file}`, seatId, message: `seat 包载入失败（${file}）：${msg}` });
        continue;
      }
    }
    if (!picked) {
      const msg = `seat 模块 ${file} 未导出可识别的 SEAT_PACK（需 export const SEAT_PACK = {seat,dossier,objects?} 或 default）`;
      loadErrors.push({ seatId, file, error: msg, code: 'E-PACK-EXPORT' });
      reports[seatId] = { seatId, file, status: 'load_error', ok: false, errors: [{ rule_id: 'E-PACK-LOAD', severity: 'error', path: `packs/seats/${file}`, message: msg }], warnings: [] };
      errors.push({ rule_id: 'E-PACK-LOAD', severity: 'error', path: `packs/seats/${file}`, seatId, message: msg });
      continue;
    }
    present += 1;
    // W4/W5/W6 新席：入口可行且带 execution 的 policyTemplate 检查（data 侧静态启发式；报告 + 缺失时 warning E-PACK-W46）
    const vr = validateSeatPack(picked, { seatId, canonical: canon, libTraditions: opts.libTraditions || LIB_TRADITIONS, libFormation: opts.libFormation || LIB_FORMATION, requireEntryPolicy: ENTRY_POLICY_SEAT_IDS.includes(seatId) });
    const packErrors = vr.errors.map((e) => ({ ...e, seatId, file, pack: seatId }));
    errors.push(...packErrors);
    warnings.push(...vr.warnings.map((w) => ({ ...w, seatId, file })));
    reports[seatId] = {
      seatId, file, status: vr.ok ? 'ok' : 'invalid', ok: vr.ok,
      entryYear: vr.entryYear, bandId: vr.bandId, counts: vr.counts, hasObjects: vr.hasObjects,
      hanCount: vr.hanCount,
      entryPolicy: vr.entryPolicy || null,
      errors: packErrors, warnings: vr.warnings,
    };
    if (vr.ok) valid += 1; else invalid += 1;
  }
  const isOk = (id) => !!(reports[id] && reports[id].ok);
  const requiredPresent = requiredIds.filter(isOk);
  const requiredMissing = requiredIds.filter((id) => !isOk(id));
  const optionalPresent = optionalIds.filter(isOk);
  const optionalMissing = optionalIds.filter((id) => !isOk(id));
  const w2RequiredPresent = W2_REQUIRED_SEAT_IDS.filter(isOk).length;
  const w3Present = W3_SEAT_IDS.filter(isOk).length;
  const w4Present = W4_SEAT_IDS.filter(isOk).length;
  const w5Present = W5_SEAT_IDS.filter(isOk).length;
  const w6Present = W6_SEAT_IDS.filter(isOk).length;
  const w7Present = W7_SEAT_IDS.filter(isOk).length;
  const w8Present = W8_SEAT_IDS.filter(isOk).length;
  // entryPolicySeats/Missing 口径：W8 起 = W8_SEAT_IDS（W8 20 目标 20/20）；W7 20 / W6 24 / W5 20 / W4 16 另有历史字段
  const hasEligible = (id) => !!(reports[id] && reports[id].entryPolicy && reports[id].entryPolicy.eligible && reports[id].entryPolicy.eligible.length > 0);
  const entryPolicySeats = W8_SEAT_IDS.filter(hasEligible);
  const entryPolicyMissing = W8_SEAT_IDS.filter((id) => isOk(id) && !hasEligible(id));
  const entryPolicyW7Seats = W7_SEAT_IDS.filter(hasEligible);
  const entryPolicyW7Missing = W7_SEAT_IDS.filter((id) => isOk(id) && !hasEligible(id));
  const entryPolicyW6Seats = W6_SEAT_IDS.filter(hasEligible);
  const entryPolicyW6Missing = W6_SEAT_IDS.filter((id) => isOk(id) && !hasEligible(id));
  const entryPolicyW5Seats = W5_SEAT_IDS.filter(hasEligible);
  const entryPolicyW5Missing = W5_SEAT_IDS.filter((id) => isOk(id) && !hasEligible(id));
  const entryPolicyW4Seats = W4_SEAT_IDS.filter(hasEligible);
  const entryPolicyW4Missing = W4_SEAT_IDS.filter((id) => isOk(id) && !hasEligible(id));
  // 篇幅报告（汉字数；各批口径；不硬阻断）：每席 hanCount + 各批统计
  const hanCounts = {};
  for (const [id, r] of Object.entries(reports)) if (r && typeof r.hanCount === 'number') hanCounts[id] = r.hanCount;
  const hanStats = (ids, targetMax = 12000) => {
    const seats = ids.filter((id) => reports[id] && typeof reports[id].hanCount === 'number').map((id) => ({ seatId: id, hanCount: reports[id].hanCount }));
    const vals = seats.map((x) => x.hanCount);
    return {
      targetMin: 4000, targetMax, count: seats.length,
      min: vals.length ? Math.min(...vals) : 0, max: vals.length ? Math.max(...vals) : 0,
      avg: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0,
      over: seats.filter((x) => x.hanCount > targetMax).map((x) => x.seatId),
      under: seats.filter((x) => x.hanCount < 4000).map((x) => x.seatId),
      seats,
    };
  };
  const w6Han = hanStats(W6_SEAT_IDS, 12000);
  const w7Han = hanStats(W7_SEAT_IDS, 12000);
  // W8 新口径：目标 4–6k / 上限约 10k（超标记名，不硬阻断）
  const w8Han = hanStats(W8_SEAT_IDS, 10000);
  w8Han.idealMax = 6000;
  const expected = Object.keys(files).length;
  // W10：变体段（独立计数；base 120 口径不变）——默认附带扫描结果，opts.skipVariants === true 时为 null
  const variants = opts.skipVariants === true ? null : await scanSeatVariants({
    canonical: canon, libTraditions: opts.libTraditions || LIB_TRADITIONS, libFormation: opts.libFormation || LIB_FORMATION,
    ...(opts.variantFiles ? { files: opts.variantFiles } : {}),
    ...(opts.variantBaseUrl ? { baseUrl: opts.variantBaseUrl } : {}),
    ...(opts.variantExistsCheck ? { existsCheck: opts.variantExistsCheck } : {}),
  });
  return {
    ok: invalid === 0 && loadErrors.length === 0,
    expected, present, valid, invalid, missing, loadErrors,
    variants,
    required: requiredIds.length, requiredPresent: requiredPresent.length, requiredMissing,
    optional: optionalIds.length, optionalPresent: optionalPresent.length, optionalMissing,
    w2Required: W2_REQUIRED_SEAT_IDS.length, w2RequiredPresent,
    w3Required: W3_SEAT_IDS.length, w3Present,
    w4Required: W4_SEAT_IDS.length, w4Present,
    w5Required: W5_SEAT_IDS.length, w5Present,
    w6Required: W6_SEAT_IDS.length, w6Present,
    w7Required: W7_SEAT_IDS.length, w7Present,
    w8Required: W8_SEAT_IDS.length, w8Present,
    entryPolicySeats,
    entryPolicyMissing,
    entryPolicyW7Seats,
    entryPolicyW7Missing,
    entryPolicyW6Seats,
    entryPolicyW6Missing,
    entryPolicyW5Seats,
    entryPolicyW5Missing,
    entryPolicyW4Seats,
    entryPolicyW4Missing,
    hanCounts,
    w6Han,
    w7Han,
    w8Han,
    errors, warnings, reports, discovered, files,
  };
}

/** 单席加载（供 runtime 或工具用；不校验——返回原始 SEAT_PACK 或 null/{_loadError}） */
export async function loadSeatPackById(seatId, opts = {}) {
  const files = { ...(opts.files || ALL_SEAT_PACK_FILES), ...(opts.extraFiles || {}) };
  const file = files[seatId] || null;
  if (!file) return { _loadError: { seatId, file: null, error: `未登记/未发现 seat 文件：${seatId}` } };
  const baseUrl = opts.baseUrl || new URL('./seats/', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  try {
    const mod = await importFn(new URL(file, baseUrl).href);
    const picked = pickSeatPackageFromModule(mod);
    return picked || { _loadError: { seatId, file, error: `seat 模块 ${file} 未导出可识别的 SEAT_PACK` } };
  } catch (e) {
    const msg = String(e && e.message || e);
    if (e && e.code === 'ERR_MODULE_NOT_FOUND' && (msg.includes(file) || msg.includes(seatId))) return null;
    return { _loadError: { seatId, file, error: msg, code: (e && e.code) || null } };
  }
}

export default { scanSeatPackages, discoverSeatFiles, loadSeatPackById };
