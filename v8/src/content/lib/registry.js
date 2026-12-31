// W2 共享库注册表（纯函数、浏览器安全）：把 traditions / formation 种子整理成 id→对象 映射并校验。
// 种子由 v7-hist-modes 产出：`lib/traditions/index.js`（TRADITIONS / LIB_TRADITIONS 数组）与
// `lib/formation/index.js`（FORMATION_SCHEMAS / LIB_FORMATION 数组）；字段以 schema 为准。
// Node 侧入口见 `lib/index.js`（动态加载 + LIB_TRADITIONS/LIB_FORMATION 映射）；浏览器侧可静态 import 两个种子文件后
// 调 `createLibRegistry({ traditions, formation })`。
import { validateContent, isPlainObject } from '../validate.js';
import { TERM_REGISTRY } from '../terms/registry.js';

export const LIB_VERSION = 'w2-seed';
export const TRADITION_MODULE_KEYS = ['TRADITIONS', 'LIB_TRADITIONS', 'traditions', 'traditionList', 'list', 'default'];
export const FORMATION_MODULE_KEYS = ['FORMATION_SCHEMAS', 'LIB_FORMATION', 'formationSchemas', 'formation', 'list', 'default'];

function looksLikeMapOfObjects(x) {
  return isPlainObject(x) && Object.values(x).every((v) => isPlainObject(v) && (v.id !== undefined || v.term_id !== undefined));
}

/** 从数组 / {id:obj} 映射 / 种子模块命名空间里取出 tradition 列表 */
export function pickTraditions(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input.filter(isPlainObject);
  if (isPlainObject(input)) {
    for (const k of TRADITION_MODULE_KEYS) {
      if (input[k] !== undefined && input[k] !== input) {
        const r = pickTraditions(input[k]);
        if (r.length) return r;
      }
    }
    if (looksLikeMapOfObjects(input)) return Object.values(input);
    if (input.tradition_id !== undefined) return [input];
  }
  return [];
}

/** 从数组 / {id:obj} 映射 / 种子模块命名空间里取出 formation_schema 列表 */
export function pickFormation(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input.filter(isPlainObject);
  if (isPlainObject(input)) {
    for (const k of FORMATION_MODULE_KEYS) {
      if (input[k] !== undefined && input[k] !== input) {
        const r = pickFormation(input[k]);
        if (r.length) return r;
      }
    }
    if (looksLikeMapOfObjects(input)) return Object.values(input);
    if (input.scope !== undefined && input.test_samples !== undefined) return [input];
  }
  return [];
}

function dedupe(list) { const s = new Set(); return list.filter((i) => { const k = `${i.rule_id}|${i.path}|${i.message}`; if (s.has(k)) return false; s.add(k); return true; }); }

/**
 * 校验共享库种子：逐条 tradition / formation_schema 过 validateContent；父 id 唯一；概念引用可解（term 注册表）。
 * 不要求行条款/目标引用（库是种子；linked_currents 等可空）。
 * @returns {{ok:boolean, errors:object[], warnings:object[], counts:{traditions:number, formation:number}, items:{type:string,id:string,ok:boolean,errors:object[]}[]}}
 */
export function validateLib({ traditions, formation } = {}) {
  const tList = pickTraditions(traditions);
  const fList = pickFormation(formation);
  const errors = []; const warnings = []; const items = [];
  const termIds = new Set(Object.keys(TERM_REGISTRY));
  const seen = new Map();
  const checkOne = (type, obj, idx) => {
    const id = obj && (obj.id ?? obj.term_id) ? String(obj.id ?? obj.term_id) : `${type}[${idx}]`;
    const v = validateContent(obj, { type });
    const errs = v.errors.slice();
    if (!(typeof obj?.id === 'string' && obj.id)) errs.push({ rule_id: 'E-STRUCT-004', severity: 'error', path: '$.id', message: `${type} 缺 id` });
    if (seen.has(id)) errs.push({ rule_id: 'E-STRUCT-003', severity: 'error', path: '$.id', message: `共享库 id 重复：${id}` });
    seen.set(id, type);
    // 概念引用：只允许注册表 term id（hist-modes 约定）；未注册 → warning（注册表是 W0 种子，W3+ 可扩）
    const conceptRefs = [];
    if (type === 'tradition') for (const c of obj?.concepts || []) conceptRefs.push(c);
    if (type === 'formation_schema') for (const c of obj?.required_concepts || []) conceptRefs.push(c);
    for (const c of conceptRefs) {
      if (typeof c !== 'string' || !c) continue;
      if (!termIds.has(c)) warnings.push({ rule_id: 'E-LIB-W01', severity: 'warning', path: `$.${id}.concepts`, message: `概念引用 ${c} 不在 W0 术语注册表（仅 warning；请确认是已注册 term id 或 W3 扩表）` });
    }
    // 库内交叉引用：tradition.linked_currents 若填了，只提示（W2 种子可以是空）
    if (type === 'tradition' && Array.isArray(obj?.linked_currents) && obj.linked_currents.length) {
      warnings.push({ rule_id: 'E-LIB-W02', severity: 'warning', path: `$.${id}.linked_currents`, message: `种子 tradition 带 linked_currents（${obj.linked_currents.length} 个）；W2 无 currents 库，运行期由 seat pack 解析` });
    }
    for (const e of errs) errors.push({ ...e, object: id, type });
    for (const w of v.warnings || []) warnings.push({ ...w, object: id, type });
    items.push({ type, id, ok: errs.length === 0, errors: errs });
  };
  tList.forEach((o, i) => checkOne('tradition', o, i));
  fList.forEach((o, i) => checkOne('formation_schema', o, i));
  const e = dedupe(errors); const w = dedupe(warnings);
  return { ok: e.length === 0, errors: e, warnings: w, counts: { traditions: tList.length, formation: fList.length }, items };
}

/**
 * 创建共享库注册表（纯函数）。
 * @param {{traditions?: any, formation?: any}} [inputs] 数组 / 映射 / 种子模块命名空间
 * @returns {{traditions:object[], formation:object[], traditionsById:Record<string,object>, formationById:Record<string,object>, getTradition:Function, getFormationSchema:Function, listTraditionIds:Function, listFormationSchemaIds:Function, validate:Function}}
 */
export function createLibRegistry(inputs = {}) {
  const tList = pickTraditions(inputs.traditions);
  const fList = pickFormation(inputs.formation);
  const traditionsById = Object.fromEntries(tList.filter((t) => typeof t.id === 'string').map((t) => [t.id, t]));
  const formationById = Object.fromEntries(fList.filter((f) => typeof f.id === 'string').map((f) => [f.id, f]));
  return {
    traditions: tList, formation: fList, traditionsById, formationById,
    getTradition: (id) => traditionsById[id] || null,
    getFormationSchema: (id) => formationById[id] || null,
    listTraditionIds: () => Object.keys(traditionsById),
    listFormationSchemaIds: () => Object.keys(formationById),
    validate: () => validateLib({ traditions: tList, formation: fList }),
  };
}

export default { LIB_VERSION, pickTraditions, pickFormation, validateLib, createLibRegistry };
