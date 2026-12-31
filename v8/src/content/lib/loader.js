// W2 共享库加载器（Node 侧）：动态 import `lib/traditions/index.js` 与 `lib/formation/index.js`。
// 种子未落盘/语法错 → missing/loadErrors 可读记录，不抛；不依赖 packs/validate 之外的内容。
import { pickTraditions, pickFormation } from './registry.js';

export const LIB_FILES = Object.freeze({ traditions: 'traditions/index.js', formation: 'formation/index.js' });

/**
 * @param {{importFn?: (url:string)=>Promise<any>, baseUrl?: URL, existsCheck?: (file:string)=>boolean}} [opts]
 * @returns {Promise<{traditions:object[], formation:object[], modules:{traditions:any, formation:any}, missing:string[], loadErrors:{file:string,error:string,code?:string}[], files:object}>}
 */
export async function loadLibModules(opts = {}) {
  const baseUrl = opts.baseUrl || new URL('./', import.meta.url);
  const importFn = opts.importFn || ((url) => import(url));
  const files = opts.files || LIB_FILES;
  const result = { traditions: [], formation: [], modules: { traditions: null, formation: null }, missing: [], loadErrors: [], files };
  for (const kind of ['traditions', 'formation']) {
    const file = files[kind];
    if (!file) { result.missing.push(kind); continue; }
    let mod;
    try {
      const url = new URL(file, baseUrl).href;
      if (typeof opts.existsCheck === 'function' && opts.existsCheck(file) === false) { result.missing.push(kind); continue; }
      mod = await importFn(url);
    } catch (e) {
      const code = e && e.code;
      const msg = String(e && e.message || e);
      const isMissing = code === 'ERR_MODULE_NOT_FOUND' && (msg.includes(file) || msg.includes(kind) || msg.includes(`lib/${file}`));
      if (isMissing) result.missing.push(kind);
      else result.loadErrors.push({ file, error: msg, code: code || null });
      continue;
    }
    result.modules[kind] = mod;
    if (kind === 'traditions') result.traditions = pickTraditions(mod);
    else result.formation = pickFormation(mod);
  }
  return result;
}

export default loadLibModules;
