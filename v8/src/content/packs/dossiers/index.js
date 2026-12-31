// dossier 内容加载骨架（W2/W3 用）。
// - 文件约定（待 W2/W3 内容落盘后填入 manifest.DOSSIER_PACK_FILES）：`packs/dossiers/<dossierRef>.js`，export const DOSSIER / default。
// - 运行时可直接 registerDossier(id, dossier) 注入（测试/引擎 fixture）；loadDossier 先查文件再查注入表。
import { DOSSIER_PACK_FILES } from '../manifest.js';
import { validateContent } from '../../validate.js';
import { isPlainObject } from '../../schema/kernel.js';

/** dossierRef → 文件（相对本目录）；W1 为空骨架 */
export const DOSSIER_FILES = DOSSIER_PACK_FILES;

const registry = new Map();

export function registerDossier(dossierRef, dossier) {
  if (typeof dossierRef !== 'string' || !dossierRef) throw new Error('registerDossier: dossierRef 须为非空字符串');
  registry.set(dossierRef, dossier);
  return dossierRef;
}
export function unregisterDossier(dossierRef) { return registry.delete(dossierRef); }
export function listDossiers() { return [...registry.keys()].sort(); }
export function getDossier(dossierRef) { return registry.get(dossierRef) || null; }
export function clearDossiers() { registry.clear(); }

/** 只校验 dossier 内容（不加载）：返回 validateContent 结果 */
export function validateDossierContent(dossier, opts = {}) {
  return validateContent(dossier, { type: 'dossier', catalog: opts.catalog });
}

export function pickDossierFromModule(mod) {
  if (!mod) return null;
  if (isPlainObject(mod.DOSSIER)) return mod.DOSSIER;
  if (isPlainObject(mod.dossier)) return mod.dossier;
  if (isPlainObject(mod.default)) return mod.default;
  return null;
}

/**
 * 加载并校验一个 dossier。
 * @param {string} dossierRef
 * @param {{files?: Record<string,string>, importFn?: (url:string)=>Promise<any>, baseUrl?: URL, catalog?: object}} [opts]
 * @returns {Promise<{ok:boolean, id:string, status:'ok'|'missing'|'invalid', dossier:object|null, errors:object[], warnings:object[], source:'registry'|'file'|null}>}
 */
export async function loadDossier(dossierRef, opts = {}) {
  const errors = [];
  let dossier = registry.get(dossierRef) || null;
  let source = dossier ? 'registry' : null;
  if (!dossier) {
    const files = opts.files || DOSSIER_FILES;
    const file = files && files[dossierRef];
    if (file) {
      const importFn = opts.importFn || ((url) => import(url));
      try {
        const base = opts.baseUrl || new URL('./', import.meta.url);
        const mod = await importFn(new URL(file, base).href);
        dossier = pickDossierFromModule(mod);
        if (dossier) source = 'file';
        else errors.push({ rule_id: 'E-PACK-020', severity: 'error', path: '$', message: `dossier 模块 ${file} 未导出可识别的 dossier（export const DOSSIER 或 default）` });
      } catch (e) {
        errors.push({ rule_id: 'E-PACK-020', severity: 'error', path: '$', message: `dossier 模块载入失败（${file}）：${String(e && e.message || e)}` });
      }
    }
  }
  if (!dossier) {
    if (errors.length === 0) errors.push({ rule_id: 'E-PACK-021', severity: 'error', path: '$', message: `dossier 未落盘/未注册：${dossierRef}（W2/W3 内容到位后经 registerDossier 或 files 表加载；W1 为骨架）` });
    return { ok: false, id: dossierRef, status: errors.some((e) => e.rule_id === 'E-PACK-020') ? 'invalid' : 'missing', dossier: null, errors, warnings: [], source: null };
  }
  const r = validateContent(dossier, { type: 'dossier', catalog: opts.catalog });
  for (const e of r.errors) errors.push(e);
  const id = dossier.id || dossierRef;
  return { ok: errors.length === 0, id, status: errors.length === 0 ? 'ok' : 'invalid', dossier, errors, warnings: r.warnings || [], source };
}

export default { DOSSIER_FILES, registerDossier, unregisterDossier, listDossiers, getDossier, clearDossiers, loadDossier, pickDossierFromModule, validateDossierContent };
