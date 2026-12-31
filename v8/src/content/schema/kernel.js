// 最小 schema 校验内核（无依赖、ESM）。只做声明式字段/类型/必填/枚举/数组约束。
// 规则 ID 对齐 content-architecture-v81 §4.6 的结构类：
//   E-STRUCT-001 未知字段；E-STRUCT-004 必填缺失；E-STRUCT-005 类型/约束不符；
//   E-STRUCT-006 枚举非法；E-STRUCT-008 数组/字符串约束（minItems/minLength/pattern）。
// 引用完整性 E-STRUCT-002 / ID 冲突 E-STRUCT-003 在 validate.js 的批量校验里做。

export const SCHEMA_VERSION = 'v8.1-w0.1';

export function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

export function issue(rule_id, path, message, severity = 'error') {
  return { rule_id, severity, path: path || '$', message };
}

function describe(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  return typeof v;
}

function matchesType(value, spec, path, issues, ctx) {
  const t = spec.type || 'any';
  switch (t) {
    case 'any':
      return true;
    case 'string': {
      if (typeof value !== 'string') {
        issues.push(issue('E-STRUCT-005', path, `应为 string，实为 ${describe(value)}`));
        return false;
      }
      if (spec.nonEmpty && value.trim() === '') {
        issues.push(issue('E-STRUCT-008', path, '不得为空字符串'));
      }
      if (typeof spec.minLength === 'number' && value.length < spec.minLength) {
        issues.push(issue('E-STRUCT-008', path, `字符串长度 ${value.length} < ${spec.minLength}`));
      }
      if (spec.pattern instanceof RegExp && !spec.pattern.test(value)) {
        issues.push(issue('E-STRUCT-008', path, `不匹配模式 ${spec.pattern}`));
      }
      return true;
    }
    case 'number':
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        issues.push(issue('E-STRUCT-005', path, `应为 number，实为 ${describe(value)}`));
        return false;
      }
      if (typeof spec.min === 'number' && value < spec.min) issues.push(issue('E-STRUCT-008', path, `数值 ${value} < ${spec.min}`));
      if (typeof spec.max === 'number' && value > spec.max) issues.push(issue('E-STRUCT-008', path, `数值 ${value} > ${spec.max}`));
      return true;
    case 'integer':
      if (!Number.isInteger(value)) {
        issues.push(issue('E-STRUCT-005', path, `应为 integer，实为 ${describe(value)}`));
        return false;
      }
      return true;
    case 'boolean':
      if (typeof value !== 'boolean') {
        issues.push(issue('E-STRUCT-005', path, `应为 boolean，实为 ${describe(value)}`));
        return false;
      }
      return true;
    case 'enum':
      if (!(spec.values || []).includes(value)) {
        issues.push(issue('E-STRUCT-006', path, `应为枚举之一：${(spec.values || []).join(' | ')}；实为 ${JSON.stringify(value)}`));
        return false;
      }
      return true;
    case 'array': {
      if (!Array.isArray(value)) {
        issues.push(issue('E-STRUCT-005', path, `应为 array，实为 ${describe(value)}`));
        return false;
      }
      if (typeof spec.minItems === 'number' && value.length < spec.minItems) {
        issues.push(issue('E-STRUCT-008', path, `数组长度 ${value.length} < ${spec.minItems}`));
      }
      const of = spec.of;
      if (of && of !== 'any') {
        value.forEach((item, i) => validateValue(item, of, `${path}[${i}]`, issues, ctx));
      }
      return true;
    }
    case 'object': {
      if (!isPlainObject(value)) {
        issues.push(issue('E-STRUCT-005', path, `应为 object，实为 ${describe(value)}`));
        return false;
      }
      const fields = spec.fields || {};
      const required = spec.required || [];
      for (const key of required) {
        if (value[key] === undefined) {
          issues.push(issue('E-STRUCT-004', `${path}.${key}`, `必填字段缺失：${key}`));
        } else if (value[key] === null && !fields[key]?.nullable) {
          issues.push(issue('E-STRUCT-005', `${path}.${key}`, `必填字段不得为 null：${key}`));
        }
      }
      for (const [key, fieldSpec] of Object.entries(fields)) {
        const v = value[key];
        if (v === undefined) {
          if (fieldSpec.required === true && !required.includes(key)) {
            issues.push(issue('E-STRUCT-004', `${path}.${key}`, `必填字段缺失：${key}`));
          }
          continue;
        }
        if (v === null) {
          if (fieldSpec.nullable) continue;
          issues.push(issue('E-STRUCT-005', `${path}.${key}`, `字段 ${key} 不得为 null` + (fieldSpec.required === true ? '（必填）' : '')));
          continue;
        }
        validateValue(v, fieldSpec, `${path}.${key}`, issues, ctx);
      }
      if (!spec.extra) {
        for (const key of Object.keys(value)) {
          if (!(key in fields)) {
            issues.push(issue('E-STRUCT-001', `${path}.${key}`, `未知字段：${key}`));
          }
        }
      }
      return true;
    }
    case 'union': {
      const candidates = spec.of || [];
      for (const cand of candidates) {
        const trial = [];
        matchesType(value, cand, path, trial, ctx);
        // 递归校验候选的完整内容
        const full = [];
        validateValue(value, cand, path, full, ctx);
        if (full.length === 0) return true;
      }
      issues.push(issue('E-STRUCT-005', path, `不符合任一允许形状（${candidates.map((c) => c.type || (c.hook ? 'hook-object' : 'shape')).join(' | ')}）`));
      return false;
    }
    default:
      issues.push(issue('E-STRUCT-005', path, `未知 schema 类型 ${t}`));
      return false;
  }
}

/**
 * 校验一个值对 spec。
 * @param {any} value
 * @param {object} spec
 * @param {string} path
 * @param {object[]} issues
 * @param {object} [ctx]
 */
export function validateValue(value, spec, path, issues, ctx = {}) {
  if (!spec) return issues;
  if (value === undefined) {
    if (spec.required) issues.push(issue('E-STRUCT-004', path, '必填值缺失'));
    return issues;
  }
  if (value === null) {
    if (spec.nullable) return issues;
    issues.push(issue('E-STRUCT-005', path, '不得为 null'));
    return issues;
  }
  matchesType(value, spec, path, issues, ctx);
  return issues;
}

/** 对数组项中对象的未知字段做“允许额外字段”的宽松处理：直接 validateValue 即可。 */
export function collectIssues(fn) {
  const issues = [];
  fn(issues);
  return issues;
}
