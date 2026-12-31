// W2 共享库入口（Node 侧 eager 加载；浏览器请静态 import 两个种子文件 + `createLibRegistry` 纯函数）。
// 导出：LIB_TRADITIONS（id→tradition 映射）、LIB_TRADITION_LIST、LIB_FORMATION（id→formation_schema 映射）、LIB_FORMATION_LIST、
//       getTradition(id)、getFormationSchema(id)、listTraditionIds()、listFormationSchemaIds()、validateLibRegistry()、
//       LIB_LOAD（加载报告：missing/loadErrors/traditions/formation）、createLibRegistry/validateLib/pickTraditions/pickFormation。
// 注意：种子模块自身导出 `LIB_TRADITIONS`=数组（v7-hist-modes 约定）；本入口的 `LIB_TRADITIONS` 是 id→对象 映射（已归一）。
import { loadLibModules } from './loader.js';
import { createLibRegistry, validateLib, pickTraditions, pickFormation } from './registry.js';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const LIB_DIR = new URL('./', import.meta.url);
/** 完整加载报告：{traditions[], formation[], modules, missing[], loadErrors[], files} */
export const LIB_LOAD = await loadLibModules({
  baseUrl: LIB_DIR,
  existsCheck: (file) => { try { return existsSync(fileURLToPath(new URL(file, LIB_DIR))); } catch { return true; } },
});

export const LIB_TRADITION_LIST = LIB_LOAD.traditions;
export const LIB_FORMATION_LIST = LIB_LOAD.formation;
export const LIB_TRADITIONS = Object.freeze(Object.fromEntries(LIB_TRADITION_LIST.filter((t) => typeof t.id === 'string').map((t) => [t.id, t])));
export const LIB_FORMATION = Object.freeze(Object.fromEntries(LIB_FORMATION_LIST.filter((f) => typeof f.id === 'string').map((f) => [f.id, f])));
export const LIB_TRADITION_IDS = Object.freeze(Object.keys(LIB_TRADITIONS));
export const LIB_FORMATION_IDS = Object.freeze(Object.keys(LIB_FORMATION));
export const LIB_STATUS = Object.freeze({
  ok: LIB_LOAD.loadErrors.length === 0,
  traditions: LIB_TRADITION_LIST.length, formation: LIB_FORMATION_LIST.length,
  missing: LIB_LOAD.missing.slice(), loadErrors: LIB_LOAD.loadErrors.slice(), version: 'w2-seed',
});

export function getTradition(id) { return LIB_TRADITIONS[id] || null; }
export function getFormationSchema(id) { return LIB_FORMATION[id] || null; }
export function listTraditionIds() { return LIB_TRADITION_IDS.slice(); }
export function listFormationSchemaIds() { return LIB_FORMATION_IDS.slice(); }
export function validateLibRegistry() { return validateLib({ traditions: LIB_TRADITION_LIST, formation: LIB_FORMATION_LIST }); }
export function getLibRegistry() { return createLibRegistry({ traditions: LIB_TRADITION_LIST, formation: LIB_FORMATION_LIST }); }

export { createLibRegistry, validateLib, pickTraditions, pickFormation, loadLibModules };
export { LIB_FILES } from './loader.js';
export default { LIB_TRADITIONS, LIB_TRADITION_LIST, LIB_FORMATION, LIB_FORMATION_LIST, getTradition, getFormationSchema, LIB_STATUS, validateLibRegistry };
