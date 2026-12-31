// 《执国》v8.1 W0 内容校验入口。
// 导出：
//   validateContent(obj, {type?, catalog?})         — 单对象：schema + 反时代错置 + 量化/配额/钩子规则
//   validateBag(items, {catalog?})                  — 批量：逐对象校验 + 引用完整性 + ID 冲突
//   validateTermRegistry(entries?)                  — 术语注册表结构与门控字段
//   validateCanonical(canonical)                    — canonical 号表/覆盖矩阵硬结构
//   normalizeCanonical(raw)                         — 兼容 camelCase/snake_case 的读取适配
//   canGenerateCurrent(context, registry?)          — content-arch §2.4 五步闸
//   detectPlayerTextIssues(text)                    — 玩家可见文本禁词（支持度/文明等级/解锁…）
//   lintText(text, {year, band_id, conditions, carriers, fullGate}) — 文本级反时代错置
import { validateValue, isPlainObject, issue, SCHEMA_VERSION } from './schema/kernel.js';
import { OBJECT_SCHEMAS, SCHEMA_ALIASES, EXT20_BAND_ID, EXT20_ENTRY_PERIOD_IDS } from './schema/objects.js';
import { HOOK_IDS, HOOK_ID_SET, FORBIDDEN_HOOK_IDS, HOOK_MIN_PARAMS, HOOK_FORBIDDEN_PARAM_KEYS } from './schema/hooks.js';
import {
  TERMS, TERM_REGISTRY, TERM_TRIGGERS, findTermsInText, PRE_ANNOUNCEMENT_PATTERN,
  UI_FORBIDDEN_DISPLAY_TERMS, TERM_MISUSE_CLASSES,
} from './terms/registry.js';

export { SCHEMA_VERSION, OBJECT_SCHEMAS, HOOK_IDS };
export { PRE_ANNOUNCEMENT_PATTERN, UI_FORBIDDEN_DISPLAY_TERMS, UI_FORBIDDEN_FIELDS, findTermsInText } from './terms/registry.js';
export { isPlainObject, issue } from './schema/kernel.js';
export const BAND_RANGES = Object.freeze([
  { id: 'B0', start: -10000, end: -3500, turnYears: 250 },
  { id: 'B1', start: -3500, end: -1200, turnYears: 50 },
  { id: 'B2', start: -1200, end: 500, turnYears: 25 },
  { id: 'B3', start: 500, end: 1450, turnYears: 20 },
  { id: 'B4', start: 1450, end: 1750, turnYears: 10 },
  { id: 'B5', start: 1750, end: 1900, turnYears: 5 },
]);
export const BAND_IDS = BAND_RANGES.map((b) => b.id);
export const ALLOWED_TURN_YEARS = [250, 50, 25, 20, 10, 5];
export const ENTRY_YEARS = [-10000, -3500, -1200, -500, 500, 1000, 1200, 1450, 1750, 1800];
// W7：20c 扩展入局年/期（独立于主盘 E0–E9；主盘 ENTRY_YEARS/ENTRY_PERIODS 不变）。
// 仅 extension:'20c' 的席与对象可用 X 期 / EXT20 档；主盘仍只允许 E0–E9 / B0–B5（见 checkExtensionScope）。
export const EXT_ENTRY_PERIODS = Object.freeze(EXT20_ENTRY_PERIOD_IDS.map((id) => Object.freeze({ id, year: Number(id.slice(1)) })));
export const EXT_ENTRY_YEARS = Object.freeze(EXT_ENTRY_PERIODS.map((p) => p.year));
/** 所有入局年（主盘 + 20c 扩展；仅用于“扩展是否允许”的查询，canonical 仍用 ENTRY_YEARS） */
export const ALL_ENTRY_YEARS = Object.freeze([...ENTRY_YEARS, ...EXT_ENTRY_YEARS]);
export { EXT20_BAND_ID, EXT20_ENTRY_PERIOD_IDS };

/**
 * W7：扩展作用域门控——EXT20 档 / X 入局期仅允许 extension:'20c' 的对象。
 * 主盘对象（validateContent 未传 {extension:'20c'}）若使用 EXT20 或 X 期 → E-STRUCT-006（主盘 B0–B5/E0–E9 冻结不变）。
 */
function checkExtensionScope(node, path, errors, extension) {
  if (Array.isArray(node)) { node.forEach((x, i) => checkExtensionScope(x, `${path}[${i}]`, errors, extension)); return; }
  if (!isPlainObject(node)) return;
  const isExt = extension === '20c';
  for (const [k, v] of Object.entries(node)) {
    if (!isExt) {
      if (k === 'entry_period' && typeof v === 'string' && EXT20_ENTRY_PERIOD_IDS.includes(v)) {
        errors.push(issue('E-STRUCT-006', `${path}.${k}`, `20c 扩展入局期 ${v} 仅允许 extension:'20c' 对象（主盘 E0–E9 冻结）`));
      }
      if ((k === 'band_id' || k === 'band_ref' || k === 'band' || k === 'era_band' || k === 'id') && v === EXT20_BAND_ID) {
        errors.push(issue('E-STRUCT-006', `${path}.${k}`, `扩展年代档 ${EXT20_BAND_ID} 仅允许 20c 扩展对象（主盘 B0–B5 冻结）`));
      }
      if ((k === 'era_bands' || k === 'allowed_era_bands') && Array.isArray(v) && v.includes(EXT20_BAND_ID)) {
        errors.push(issue('E-STRUCT-006', `${path}.${k}`, `扩展年代档 ${EXT20_BAND_ID} 仅允许 20c 扩展对象（主盘 B0–B5 冻结）`));
      }
    }
    if (v && typeof v === 'object') checkExtensionScope(v, `${path}.${k}`, errors, extension);
  }
}

export function bandForYear(year) {
  if (typeof year !== 'number' || !Number.isFinite(year)) return null;
  for (const b of BAND_RANGES) if (year >= b.start && year < b.end) return b.id;
  if (year === 1900) return 'B5';
  if (year > 1900 && year <= 2000) return 'B5';
  return null;
}

function resolveType(type) {
  if (!type) return null;
  return SCHEMA_ALIASES[type] || (OBJECT_SCHEMAS[type] ? type : null);
}

// ---------------------------------------------------------------------------
// 类型推断（validateContent 不强制对象带类型字段；也可显式传 type）
// ---------------------------------------------------------------------------
export function detectType(obj) {
  if (!isPlainObject(obj)) return null;
  // W1 扩展对象（先判，避免与 era_context/policy/actor 等混淆）
  if (obj.who_enters !== undefined && obj.procedure !== undefined && obj.scope !== undefined) return 'venue';
  if (obj.from !== undefined && obj.to !== undefined && obj.channel !== undefined && obj.carried && obj.family) return 'network_edge';
  if (obj.throughput && obj.controller !== undefined && obj.active_period !== undefined) return 'network_node';
  if (obj.propagation_rules !== undefined && obj.stages !== undefined) return 'world_process';
  if (obj.transmission_mode && obj.content !== undefined && obj.carriers && obj.status !== undefined) return 'knowledge_item';
  if (obj.aspect && obj.statement && obj.trend && obj.carrier && obj.sources) return 'production_fact';
  if (obj.ecology && obj.rollup_fields) return 'region_cell';
  if (obj.area && obj.band && obj.clock && obj.positive_examples && !obj.area_ref && !obj.band_ref) return 'area_era';
  if (obj.term_id) return 'term';
  if (obj.program_id) return 'program';
  if (obj.entry_card && obj.dossier_ref) return 'seat';
  if (obj.internal_differences && obj.silences !== undefined && obj.names) return 'dossier';
  if (obj.derived_from && obj.local_name && obj.claims) return 'current_idea';
  if (obj.linked_currents !== undefined && obj.reinterpretation_evidence !== undefined) return 'tradition';
  if (obj.genealogy || obj.goal_claim) return 'goal_cluster';
  if (Array.isArray(obj.claims) && obj.claims.length > 0 && isPlainObject(obj.claims[0]) && obj.claims[0].genealogy) return 'goal_cluster';
  if ((obj.effect_hooks || obj.applies_if) && obj.domain && obj.clauses) return 'policy';
  if (obj.test_samples && obj.naming_policy) return 'formation_schema';
  if (obj.archetype) return 'actor';
  if (obj.lifecycle) return 'institution';
  if (obj.fields && obj.predominance) return 'relation_instance';
  if (obj.who_orders && obj.who_bears) return 'outcome';
  if (obj.signals && obj.category && obj.trigger) return 'event';
  if (obj.clock && obj.forbidden_concepts) return 'era_context';
  if (obj.years_per_period !== undefined && obj.start_year !== undefined && obj.end_year !== undefined) return 'era_band';
  if (obj.description && ['historical_mixed', 'fictional_composite', 'strict_real'].includes(obj.id)) return 'world_mode';
  return null;
}

// ---------------------------------------------------------------------------
// 量化 / 配额 / 阶段论 / ordinal 规则（深层键扫描）
// ---------------------------------------------------------------------------
const KEY_EXACT = {
  support_score: 'E-QUANT-002',
  organization_score: 'E-QUANT-002',
  organization_degree: 'E-QUANT-002',
  organization_level: 'E-QUANT-002',
  development_level: 'E-QUANT-002',
  development_index: 'E-QUANT-002',
  modernization_index: 'E-QUANT-002',
  support_rate: 'E-QUANT-002',
  support_pct: 'E-QUANT-002',
  civilizational_level: 'E-QUANT-002',
  civilization_level: 'E-QUANT-002',
  nation_power: 'E-QUANT-002',
  effects: 'E-QUANT-001',
  numeric_effects: 'E-QUANT-001',
  effect_values: 'E-QUANT-001',
  add_numeric_effect: 'E-QUANT-001',
  fixed_effects: 'E-QUANT-001',
  tax_bonus: 'E-QUANT-001',
  taxBonus: 'E-QUANT-001',
  stability_bonus: 'E-QUANT-001',
  tier: 'E-STAGE-001',
  unlock: 'E-STAGE-001',
  unlocks: 'E-STAGE-001',
  unlocked_by: 'E-STAGE-001',
  unlock_condition: 'E-STAGE-001',
  tech_tree: 'E-STAGE-001',
  techTree: 'E-STAGE-001',
  era_unlock: 'E-STAGE-001',
  next_tier: 'E-STAGE-001',
  stage_progress: 'E-STAGE-001',
  requires_tier: 'E-STAGE-001',
  family: 'E-QUOTA-001',
  families: 'E-QUOTA-001',
  family_id: 'E-QUOTA-001',
  familyId: 'E-QUOTA-001',
  family_count: 'E-QUOTA-001',
  familyCount: 'E-QUOTA-001',
  fixed_family_count: 'E-QUOTA-001',
  family_quota: 'E-QUOTA-001',
  family_refs: 'E-QUOTA-001',
  quota: 'E-QUOTA-001',
  quotas: 'E-QUOTA-001',
  fixed_count: 'E-QUOTA-001',
  per_seat_count: 'E-QUOTA-001',
  per_civ_count: 'E-QUOTA-001',
  counts_as_family: 'E-QUOTA-002',
  counts_in_quota: 'E-QUOTA-002',
  output_count: 'E-QUOTA-002',
  produces_families: 'E-QUOTA-002',
  max_currents: 'E-QUOTA-003',
  min_currents: 'E-QUOTA-003',
  max_traditions: 'E-QUOTA-003',
  min_traditions: 'E-QUOTA-003',
  max_goals: 'E-QUOTA-003',
  min_goals: 'E-QUOTA-003',
  max_programs: 'E-QUOTA-003',
  min_programs: 'E-QUOTA-003',
  currents_per_seat: 'E-QUOTA-003',
  traditions_per_seat: 'E-QUOTA-003',
  goals_per_seat: 'E-QUOTA-003',
  rank: 'E-ORDINAL-002',
  ranking: 'E-ORDINAL-002',
  rank_order: 'E-ORDINAL-002',
  ordinal: 'E-ORDINAL-002',
  ordinal_scale: 'E-ORDINAL-002',
  strength_order: 'E-ORDINAL-002',
  universal_scale: 'E-QUANT-003',
  scale_0_5: 'E-QUANT-003',
  scale_0_3: 'E-QUANT-003',
  rubric_0_5: 'E-QUANT-003',
  rubric_0_3: 'E-QUANT-003',
};
const NUMERIC_SCORE_KEYS = new Set([
  'score', 'rating', 'level', 'progress', 'progress_pct', 'support', 'organization', 'legitimacy',
  'cohesion', 'stability', 'development', 'modernization', 'civilization', 'power_index',
  'support_delta', 'organization_delta', 'legitimacy_score', 'stability_score', 'cohesion_score',
]);
const ORDINAL_AS_NUMBER_KEYS = new Set(['status', 'evidence_status', 'factions', 'predominance', 'order', 'priority', 'strength']);
const QUOTA_TEXT_PATTERNS = [
  /固定(的)?(家族|思潮|传统|目标簇)(数|数量|个数)/,
  /家族数(量)?\s*(固定|为|=\s*\d)/,
  /每(位|个)?席(位)?\s*(必须|应有|固定|至少|最多)\s*[0-9一二三四五六七八九十N]+\s*个\s*(传统|当下思潮|思潮|目标簇|目标|纲领)/,
  /(传统|思潮|目标簇|目标)\s*(每席|每个文明)\s*(固定|配额)\s*[0-9一二三四五六七八九十N]*/,
  /fixed\s+(family|families|number of (currents|traditions|goals))/i,
];
const NO_TEXT_SCAN_KEYS = new Set(['notes', 'note', 'sources', 'evidence', 'evidence_refs', 'gloss', 'modern_gloss', 'url', 'doi', 'isbn', 'label', 'replacement_terms', 'forbidden_contexts', 'naming_policy', 'anachronism_guard']);

function scanForbidden(node, path, errors, warnings, { skipHooks = false, type = null, key = null } = {}) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => scanForbidden(item, `${path}[${i}]`, errors, warnings, { skipHooks, type, key }));
    return;
  }
  if (!isPlainObject(node)) return;
  // internal_only：须 scope + context_justification；不得可见/玩家可见
  if (node.internal_only === true) {
    const missing = [];
    if (!(typeof node.scope === 'string' && node.scope.trim())) missing.push('scope');
    if (!(typeof node.context_justification === 'string' && node.context_justification.trim())) missing.push('context_justification');
    if (missing.length) {
      errors.push(issue('E-QUANT-004', path, `internal_only 量缺少 ${missing.join('、')}（须写 scope 与 context_justification）`));
    }
    if (node.player_visible === true || node.visible_in_player === true || node.show_in_ui === true) {
      errors.push(issue('E-QUANT-004', path, 'internal_only 量不得 player_visible/visible_in_player/show_in_ui'));
    }
  }
  for (const [k, v] of Object.entries(node)) {
    const p = `${path}.${k}`;
    if (k === 'internal_only' && typeof v !== 'boolean') errors.push(issue('E-STRUCT-005', p, 'internal_only 应为 boolean'));
    const exact = KEY_EXACT[k];
    // network_edge 的顶层 `family` 是“世界网络 6 族”（content-arch §2.7），不是被禁的思潮“固定家族”；
    // 仅对 network_edge 的根级 family 放行，其他对象/嵌套仍按 E-QUOTA-001 处理。
    const allowEdgeFamily = k === 'family' && type === 'network_edge' && p === '$.family';
    if (exact && !allowEdgeFamily && v !== null && v !== undefined) {
      // 某些键仅在“内容层对象”上禁用；普通 notes/source 对象里的同名键也视为违规（内容层不得出现）
      errors.push(issue(exact, p, `禁用字段：${k}（${exact === 'E-QUANT-001' ? '固定数值效果/加成' : exact === 'E-QUANT-002' ? '支持度/组织度类量化' : exact === 'E-STAGE-001' ? 'tier/unlock/科技树/阶段进度' : exact === 'E-QUOTA-001' ? '固定家族/配额' : exact === 'E-QUOTA-002' ? '把形成语法产出计入家族/配额' : exact === 'E-QUOTA-003' ? '目标/思潮/传统固定数量' : '通用 ordinal/排名'}）`));
    }
    if (NUMERIC_SCORE_KEYS.has(k) && (typeof v === 'number' || (Array.isArray(v) && v.some((x) => typeof x === 'number')))) {
      errors.push(issue('E-QUANT-002', p, `键 ${k} 不得为数值/数值数组（支持度/组织度/通用量表禁用）`));
    }
    if (ORDINAL_AS_NUMBER_KEYS.has(k) && (typeof v === 'number' || (Array.isArray(v) && v.some((x) => typeof x === 'number')))) {
      errors.push(issue('E-ORDINAL-001', p, `键 ${k} 被做成数值/先后强弱：状态类字段应为枚举/事实，不是 ordinal`));
    }
    if (typeof v === 'string') {
      if (!NO_TEXT_SCAN_KEYS.has(k)) {
        for (const re of QUOTA_TEXT_PATTERNS) {
          if (re.test(v)) {
            errors.push(issue('E-QUOTA-003', p, `文本含固定数量/配额表述（${re}）：数量随情境不固定`));
            break;
          }
        }
      }
      continue;
    }
    if (typeof v === 'number' || typeof v === 'boolean' || v === null) continue;
    if (Array.isArray(v) || isPlainObject(v)) scanForbidden(v, p, errors, warnings, { skipHooks, type, key: k });
  }
}

// ---------------------------------------------------------------------------
// 类型化钩子校验
// ---------------------------------------------------------------------------
function validateHookList(list, path, errors) {
  if (list === undefined) return;
  const arr = Array.isArray(list) ? list : [list];
  arr.forEach((item, i) => {
    const p = `${path}[${i}]`;
    let id; let params;
    if (typeof item === 'string') id = item;
    else if (isPlainObject(item)) { id = item.hook; params = item.params; } else { errors.push(issue('E-STRUCT-005', p, '钩子应为 string 或 {hook, params}')); return; }
    if (typeof id !== 'string' || !id) { errors.push(issue('E-STRUCT-004', p, '钩子缺少 hook id')); return; }
    if (params !== undefined && !isPlainObject(params)) errors.push(issue('E-STRUCT-005', `${p}.params`, 'params 应为 object'));
    const lower = id.toLowerCase();
    if (FORBIDDEN_HOOK_IDS.includes(id) || lower.includes('numeric_effect') || lower.startsWith('add_numeric') || lower === 'add_bonus' || lower === 'apply_bonus') {
      errors.push(issue('E-QUANT-001', p, `禁用钩子：${id}（内容只声明类型化钩子，不做固定数值效果）`));
      return;
    }
    if (lower === 'unlock' || lower === 'set_tier' || lower.includes('tech_tree')) {
      errors.push(issue('E-STAGE-001', p, `禁用钩子：${id}（无解锁/等级）`));
      return;
    }
    if (lower === 'set_support' || lower === 'set_organization' || lower === 'set_organization_score' || lower === 'set_stability') {
      errors.push(issue('E-QUANT-002', p, `禁用钩子：${id}（无支持度/组织度）`));
      return;
    }
    if (!HOOK_ID_SET.has(id)) { errors.push(issue('E-HOOK-001', p, `未知钩子 id：${id}（须在附录 F.1+G.2 白名单内）`)); return; }
    const need = HOOK_MIN_PARAMS[id] || [];
    // W0 约定：只有“绑定参数”的钩子（对象形式且带 params）才校验最小参数；
    // 纯字符串声明（如 mechanism_effects:['change_register']）只查白名单/禁用项。
    if (need.length && params !== undefined) {
      if (!isPlainObject(params)) {
        errors.push(issue('E-HOOK-002', p, `钩子 ${id} 需要 params，至少含 ${need.join('/')}`));
      } else {
        for (const key of need) {
          if (key === 'program_refs') {
            const ok = params.program_ref || (Array.isArray(params.program_refs) && params.program_refs.length) || (typeof params.program_refs === 'string' && params.program_refs);
            if (!ok) errors.push(issue('E-PROGRAM-001', `${p}.params`, `${id} 需 program_ref 或非空 program_refs[]`));
            continue;
          }
          const v = params[key];
          const ok = Array.isArray(v) ? v.length > 0 : (v !== undefined && v !== null && v !== '');
          if (!ok) errors.push(issue('E-HOOK-002', `${p}.params`, `${id} 参数缺 ${key}`));
        }
        if (id === 'change_register' && params.unit !== undefined && (typeof params.unit !== 'string' || !params.unit.trim())) {
          errors.push(issue('E-HOOK-002', `${p}.params.unit`, 'change_register 的 unit 须为带单位的非空字符串'));
        }
        for (const k of Object.keys(params)) {
          if (HOOK_FORBIDDEN_PARAM_KEYS.includes(k)) {
            const rid = ['tier', 'unlock', 'unlocks'].includes(k) ? 'E-STAGE-001' : 'E-QUANT-001';
            errors.push(issue(rid, `${p}.params.${k}`, `钩子参数禁用键：${k}（参数只给条件/证据/延迟/单位，不给数值效果）`));
          }
        }
        scanForbidden(params, `${p}.params`, errors, [], { skipHooks: true, key: 'params' });
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 反时代错置：术语门控
// ---------------------------------------------------------------------------
function normCtx(ctx = {}) {
  const year = typeof ctx.year === 'number' && Number.isFinite(ctx.year) ? ctx.year : null;
  const band_id = ctx.band_id || (year !== null ? bandForYear(year) : null);
  const toSet = (x) => (x instanceof Set ? new Set(x) : new Set((Array.isArray(x) ? x : []).map((s) => (typeof s === 'string' ? s : s && (s.name || s.id))).filter(Boolean)));
  return {
    year, band_id,
    conditions: toSet(ctx.conditions),
    carriers: toSet(ctx.carriers),
    concept_refs: Array.isArray(ctx.concept_refs) ? ctx.concept_refs : [],
    borrow: isPlainObject(ctx.borrow) ? ctx.borrow : null,
  };
}

function borrowValid(ctx, term) {
  const b = ctx.borrow;
  if (!b) return false;
  if (!(typeof b.network_edge === 'string' && b.network_edge.trim())) return false;
  if (!(typeof b.translation_chain === 'string' && b.translation_chain.trim())) return false;
  if (!(Array.isArray(b.carriers) && b.carriers.length > 0)) return false;
  // 借用也不能绕过语义条件
  for (const c of term.required_conditions || []) if (!ctx.conditions.has(c)) return false;
  return true;
}

/**
 * 检查一个已注册术语在语境中的使用。
 * @param {object} term 注册表条目
 * @param {object} rawCtx {year, band_id, conditions, carriers, borrow}
 * @param {{fullGate?: boolean, field?: string}} opts
 */
export function checkTermUse(term, rawCtx, opts = {}) {
  const ctx = normCtx(rawCtx);
  const fullGate = opts.fullGate !== false;
  const out = [];
  if (!term) return out;
  if (term.misuse_class === 'A') {
    out.push(issue('E-ANACHRON-010', opts.path || '$', `A 类绝对误用词「${term.display_term}」不得作名称/标签（仅可作史料批判对象）`));
    return out;
  }
  if (term.misuse_class === 'C') {
    out.push(issue('E-ANACHRON-009', opts.path || '$', `C 类词「${term.display_term}」须限定语境或改具体词：${(term.replacement_terms || []).join('；')}`, 'warning'));
    return out;
  }
  // B 类
  const period = term.first_plausible_period || {};
  const startYear = period.start_year;
  const forbidden = term.forbidden_contexts || [];
  if (ctx.band_id && forbidden.includes(ctx.band_id)) {
    out.push(issue('E-ANACHRON-001', opts.path || '$', `「${term.display_term}」在本年代档（${ctx.band_id}）禁作标签（first_plausible_period: ${period.label || ''}）`));
    return out;
  }
  if (ctx.year !== null && typeof startYear === 'number' && ctx.year < startYear) {
    if (!borrowValid(ctx, term)) {
      out.push(issue('E-ANACHRON-006', opts.path || '$', `「${term.display_term}」的年代（${ctx.year}）早于其最早可考语境（${startYear}：${period.label || ''}），且无有效翻译链/网络边/载体借用`));
      return out;
    }
  }
  if (!fullGate) return out;
  // W2 座位包口径（opts.provenanceOnly）：已落盘的 W2 内容包（seat pack objects / 区包文案）只做 provenance/band/year 门控；
  // 不要求作者把术语的 required_conditions / carriers token 名单原样写进 context（他们用历史事实键与历史名称）。
  // 反时代错置的核心仍在：早于首见年或处于 forbidden_contexts 的现代范畴照报 E-ANACHRON-001/006；W0 默认（不传该选项）保持 token 门控。
  if (opts.provenanceOnly === true) return out;
  // W2 口径：conditions/carriers 的“token 门控”只对现代范畴（首见年 ≥1500 或 term.modern.*）强制——
  // 这是反时代错置的核心（石器时代没有自由主义）。早期正当性资源（祖先祭祀/互惠/民本/变法/协商—公议…）
  // 只做 band/provenance 校验；否则 W2 正文（以历史名称写 carriers）会被 token 名误杀。
  // （canGenerateCurrent 仍走同一函数：现代范畴的 required_conditions 必须全满足、载体至少命中一个。）
  const modernGated = term.misuse_class === 'B' && ((typeof startYear === 'number' && startYear >= 1500) || /^term\.modern\./.test(term.term_id || ''));
  if (!modernGated) return out;
  const missingCond = (term.required_conditions || []).filter((c) => !ctx.conditions.has(c));
  if (missingCond.length) {
    out.push(issue('E-ANACHRON-005', opts.path || '$', `「${term.display_term}」的语义/物质条件未满足：缺 ${missingCond.join(', ')}`));
  }
  const needCarriers = term.required_carriers_institutions || [];
  if (needCarriers.length) {
    const hit = needCarriers.some((c) => ctx.carriers.has(c));
    if (!hit) out.push(issue('E-ANACHRON-003', opts.path || '$', `「${term.display_term}」无担纲载体/机构（需其一：${needCarriers.join(', ')}）`));
  }
  return out;
}

/**
 * 文本级 lint：A/B/C 术语、预告式命名。
 * @param {string} text
 * @param {object} rawCtx
 * @param {{fullGate?: boolean, path?: string}} opts
 */
export function lintText(text, rawCtx = {}, opts = {}) {
  const out = [];
  if (typeof text !== 'string' || !text) return out;
  const path = opts.path || '$';
  if (PRE_ANNOUNCEMENT_PATTERN.test(text)) {
    out.push(issue('E-ANACHRON-008', path, `禁止“前自由主义/前民族主义/proto-…”式预告：${text.slice(0, 60)}`));
  }
  const seen = new Set();
  for (const hit of findTermsInText(text, { classes: ['A', 'B', 'C'] })) {
    const key = hit.term.term_id;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(...checkTermUse(hit.term, rawCtx, { fullGate: opts.fullGate === true, provenanceOnly: opts.provenanceOnly === true, path: `${path}⟨${hit.term.display_term}⟩` }));
  }
  return out;
}

function strNames(list) {
  if (!Array.isArray(list)) return [];
  return list.map((x) => (typeof x === 'string' ? x : x && (x.name || x.id))).filter(Boolean);
}

function contextForObject(obj, type) {
  if (type === 'current_idea') {
    return {
      year: obj.context?.year ?? null,
      band_id: obj.context?.band_id ?? null,
      conditions: [...(obj.context?.conditions || []), ...(obj.appears_if || []).filter((x) => typeof x === 'string')],
      carriers: [...(obj.context?.carriers || []), ...strNames(obj.carriers), ...(obj.carriers || []).filter((x) => typeof x === 'string')],
      borrow: obj.context?.borrow || null,
      concept_refs: obj.derived_from?.concept_refs || [],
    };
  }
  if (type === 'program') {
    return {
      year: obj.provenance?.year_start ?? null,
      band_id: obj.provenance?.era_band ?? null,
      conditions: [...strNames(obj.supporters), ...strNames(obj.bearers), ...(obj.conditions?.appears_if || [])].filter((x) => typeof x === 'string'),
      carriers: [...strNames(obj.supporters), ...strNames(obj.bearers), ...strNames(obj.organizations)],
      concept_refs: obj.concept_refs || [],
    };
  }
  if (type === 'tradition') return { year: obj.provenance?.year_start ?? null, band_id: obj.provenance?.era_band ?? null, conditions: [], carriers: [], concept_refs: obj.concepts || [] };
  if (type === 'policy') {
    const ai = obj.applies_if || {};
    return { year: Array.isArray(ai.years) ? ai.years[0] : null, band_id: Array.isArray(ai.era_bands) ? ai.era_bands[0] : null, conditions: [], carriers: [], concept_refs: [] };
  }
  return null;
}

/** 当前思潮的反时代错置检查（含 E-ANACHRON-004/007）。opts: {termGate:'provenance', packProfile:true}（W2 已落盘内容包口径） */
function validateCurrentAnachronism(obj, errors, warnings, opts = {}) {
  const ctx = contextForObject(obj, 'current_idea');
  const provOnly = opts.termGate === 'provenance';
  const packProfile = opts.packProfile === true;
  const emicFields = [
    ['local_name', obj.local_name],
    ['gloss', null], // gloss 单独按 007 处理
    ...(Array.isArray(obj.texts_slogans) ? obj.texts_slogans.map((x, i) => [`texts_slogans[${i}]`, typeof x === 'string' ? x : JSON.stringify(x)]) : []),
  ];
  for (const [f, text] of emicFields) {
    if (!text) continue;
    for (const i of lintText(text, ctx, { fullGate: true, provenanceOnly: provOnly, path: `$.${f}` })) {
      if (i.severity === 'error') errors.push(i); else warnings.push(i);
    }
  }
  // claims 是描述/诉求字段（不是名称）：
  //  - 默认（W0 门控）：只查 A 类绝对误用、C 类警告与预告式命名（不对“互惠”“变法”等通用词做 B 类条件门控）；
  //  - W2 已落盘内容包口径（packProfile）：claims 常转述他人/被殖民者视角（如殖民者把被殖民者称作“野蛮”），
  //    只查预告式命名（E-ANACHRON-008），不做 A/B/C 词表命中；命名/标语字段仍做完整门控。
  for (const [k, v] of Object.entries(obj.claims || {})) {
    if (typeof v !== 'string' || !v) continue;
    if (packProfile) {
      if (PRE_ANNOUNCEMENT_PATTERN.test(v)) errors.push(issue('E-ANACHRON-008', `$.claims.${k}`, `claims 含“前自由主义/前民族主义/proto-…”式预告：${v.slice(0, 40)}`));
      continue;
    }
    for (const i of lintText(v, ctx, { fullGate: false, path: `$.claims.${k}` })) {
      if (i.severity === 'error') errors.push(i); else warnings.push(i);
    }
  }
  // E-ANACHRON-007：gloss（今语注）里出现现代范畴，但语境门不满足 → 靠改名/注释绕过
  // W2/W3 已落盘内容包口径（packProfile）：gloss 是“今语注”（现代分析注释），允许出现现代范畴作说明/对照
  //（如“不是现代世俗主义/人权”）；反错置仍由 emic 名/标语/叙述字段承担。W0 默认（不传 packProfile）保持 007 检查。
  if (!packProfile && typeof obj.gloss === 'string' && obj.gloss) {
    for (const hit of findTermsInText(obj.gloss, { classes: ['A', 'B'] })) {
      if (hit.term.misuse_class === 'A') {
        errors.push(issue('E-ANACHRON-007', '$.gloss', `今语注中的 A 类词「${hit.term.display_term}」不得用于指称本思潮`));
        continue;
      }
      const fails = checkTermUse(hit.term, ctx, { fullGate: true, provenanceOnly: provOnly });
      if (fails.some((x) => x.severity === 'error')) {
        errors.push(issue('E-ANACHRON-007', '$.gloss', `今语注使用「${hit.term.display_term}」但该语境不满足其出现条件/载体/年代（不得靠改名或注释放行现代范畴）`));
      }
    }
  }
  // E-ANACHRON-004：concept_refs 中的术语 provenance 晚于语境年份且无有效借用
  for (const ref of ctx.concept_refs || []) {
    const term = TERM_REGISTRY[ref];
    if (!term) continue;
    const startYear = term.first_plausible_period?.start_year;
    if (term.misuse_class === 'A') {
      errors.push(issue('E-ANACHRON-004', '$.derived_from.concept_refs', `援引 A 类词 ${ref}：不可作概念资源`));
    } else if (ctx.year !== null && typeof startYear === 'number' && ctx.year < startYear && !borrowValid(normCtx(ctx), term)) {
      errors.push(issue('E-ANACHRON-004', '$.derived_from.concept_refs', `援引概念 ${ref}（${term.display_term}）首见 ${startYear}，晚于语境年份 ${ctx.year} 且无翻译链借用`));
    }
  }
}

function validateAnachronism(obj, type, errors, warnings, opts = {}) {
  if (type === 'current_idea') { validateCurrentAnachronism(obj, errors, warnings, opts); return; }
  const ctx = contextForObject(obj, type);
  const scan = (field, text, fullGate = false) => {
    if (typeof text !== 'string' || !text) return;
    for (const i of lintText(text, ctx || {}, { fullGate, path: `$.${field}` })) {
      if (i.severity === 'error') errors.push(i); else warnings.push(i);
    }
  };
  if (type === 'program') {
    scan('emic_name', obj.emic_name);
    // W2/W3 已落盘内容包口径：program.gloss 为今语注（现代注释），不做术语门控；W0 默认仍查。
    if (!opts.packProfile) scan('gloss', obj.gloss);
    for (const ref of obj.concept_refs || []) {
      const term = TERM_REGISTRY[ref];
      if (!term) continue;
      const startYear = term.first_plausible_period?.start_year;
      if (ctx && ctx.year !== null && typeof startYear === 'number' && ctx.year < startYear && !borrowValid(normCtx(ctx), term)) {
        errors.push(issue('E-ANACHRON-004', '$.concept_refs', `纲领援引概念 ${ref}（${term.display_term}）首见 ${startYear}，晚于其 provenance 年份 ${ctx.year}`));
      }
    }
  } else if (type === 'tradition') {
    scan('local_name', obj.local_name);
    for (const ref of obj.concepts || []) {
      const term = TERM_REGISTRY[ref];
      if (term && term.misuse_class === 'A') errors.push(issue('E-ANACHRON-004', '$.concepts', `传统概念列表含 A 类词 ${ref}`));
    }
  } else if (type === 'policy') {
    scan('name', obj.name);
  } else if (type === 'event') {
    scan('category', obj.category);
    if (obj.historical_anchor?.deviation_note) scan('historical_anchor.deviation_note', obj.historical_anchor.deviation_note);
  } else if (type === 'outcome') {
    scan('text_concise', obj.text_concise);
    scan('text_explicit', obj.text_explicit);
  } else if (type === 'goal_cluster') {
    scan('statement', obj.statement);
    if (obj.goal_claim?.statement) scan('goal_claim.statement', obj.goal_claim.statement);
  }
  // 通用：预告式命名任何时候都禁止（局部字段 scan 已覆盖；此处兜底对象的 statement/name）
}

// ---------------------------------------------------------------------------
// 玩家可见文本禁词
// ---------------------------------------------------------------------------
export function detectPlayerTextIssues(text, path = '$') {
  const out = [];
  if (typeof text !== 'string' || !text) return out;
  for (const w of UI_FORBIDDEN_DISPLAY_TERMS) {
    if (text.includes(w)) out.push(issue('E-TEXT-002', path, `玩家可见文本含禁用显示词「${w}」（不显示支持度/文明等级/排名/解锁/进度条）`));
  }
  if (PRE_ANNOUNCEMENT_PATTERN.test(text)) out.push(issue('E-ANACHRON-008', path, '玩家可见文本含“前自由主义/前民族主义/proto-…”式预告'));
  return out;
}

function validatePlayerText(obj, type, errors) {
  const scan = (field, text) => {
    for (const i of detectPlayerTextIssues(text, `$.${field}`)) errors.push(i);
  };
  if (type === 'outcome') { scan('text_concise', obj.text_concise); scan('text_explicit', obj.text_explicit); }
  if (type === 'seat' && isPlainObject(obj.entry_card)) {
    for (const [k, v] of Object.entries(obj.entry_card)) {
      if (typeof v === 'string') scan(`entry_card.${k}`, v);
      else if (Array.isArray(v)) v.forEach((x, i) => { if (typeof x === 'string') scan(`entry_card.${k}[${i}]`, x); });
    }
  }
  if (type === 'goal_cluster') scan('statement', obj.statement);
  if (type === 'current_idea') scan('gloss', obj.gloss);
}

// ---------------------------------------------------------------------------
// 专项自定义规则
// ---------------------------------------------------------------------------
function checkCompositeMark(mark, path, errors) {
  if (!isPlainObject(mark)) return;
  const kind = mark.type || mark.kind || mark.mark;
  if (!kind) errors.push(issue('E-EVID-003', path, 'composite_mark 缺少 composite|mixed|none 标记'));
  if (kind !== 'none' && !(typeof mark.composite_part === 'string' && mark.composite_part.trim())) {
    errors.push(issue('E-EVID-003', path, 'composite_mark 为 composite/mixed 时须写明 composite_part（何者复合）'));
  }
  if (kind === 'composite' && !(typeof mark.attested_part === 'string' && mark.attested_part.trim())) {
    errors.push(issue('E-EVID-003', path, 'composite_mark 为 composite 时须写明 attested_part（何者据证）'));
  }
}

function checkSilences(dossier, errors) {
  const silences = dossier.silences;
  if (!Array.isArray(silences) || silences.length === 0) {
    errors.push(issue('E-SILENCE-001', '$.silences', 'silences[] 必填（谁没被记录、为何、证据状态、记录者/视角；无沉默写 "none"＋理由）'));
    return;
  }
  if (silences.some((s) => s === 'none')) {
    if (!(typeof dossier.silences_note === 'string' && dossier.silences_note.trim())) {
      errors.push(issue('E-SILENCE-001', '$.silences_note', 'silences 为 "none" 时须在 silences_note 写明理由'));
    }
  }
  silences.forEach((s, i) => {
    if (s === 'none') return;
    if (isPlainObject(s)) {
      if (!s.evidence_status) errors.push(issue('E-SILENCE-002', `$.silences[${i}]`, '沉默条目缺 evidence_status（记录状态/证据状态）'));
      if (!s.recorded_by || (Array.isArray(s.recorded_by) && s.recorded_by.length === 0)) errors.push(issue('E-SILENCE-002', `$.silences[${i}]`, '沉默条目缺 recorded_by（谁记录/持何视角）'));
    }
  });
}

function checkFormation(fs, errors) {
  const samples = fs.test_samples;
  if (!Array.isArray(samples) || samples.length < 2) {
    errors.push(issue('E-FORMATION-001', '$.test_samples', 'formation_schema 至少 2 个测试样本（不同时代×区域，含非欧）'));
    return;
  }
  const pairs = new Set(samples.map((s) => `${s?.era_band}|${s?.region}`));
  if (pairs.size < 2) errors.push(issue('E-FORMATION-001', '$.test_samples', '测试样本须覆盖 ≥2 个不同时代×区域组合'));
  const europeRegions = new Set(['OZ-07', 'AR-07', 'europe', '欧洲']);
  const hasNonEurope = samples.some((s) => s?.non_europe === true || (typeof s?.region === 'string' && !europeRegions.has(s.region) && !/欧洲|europe/i.test(s.region)));
  if (!hasNonEurope) errors.push(issue('E-FORMATION-001', '$.test_samples', '测试样本须含至少一个非欧语境'));
  const allowedBands = fs.scope?.allowed_era_bands || [];
  const allowedRegions = fs.scope?.allowed_regions || [];
  samples.forEach((s, i) => {
    if (allowedBands.length && s?.era_band && !allowedBands.includes(s.era_band)) {
      errors.push(issue('E-STRUCT-008', `$.test_samples[${i}].era_band`, `样本年代档 ${s.era_band} 不在 scope.allowed_era_bands 内`));
    }
    if (allowedRegions.length && s?.region && !allowedRegions.includes(s.region) && !['global', '*', 'global-early'].includes(s.region)) {
      errors.push(issue('E-STRUCT-008', `$.test_samples[${i}].region`, `样本区域 ${s.region} 不在 scope.allowed_regions 内`));
    }
  });
}

function checkProgramLinks(obj, type, errors) {
  if (type !== 'goal_cluster') return;
  const hasClaims = Array.isArray(obj.claims) && obj.claims.length > 0;
  if (hasClaims) {
    // W2 多 claim 形式：顶层只须 id + seat_ref；每个 claim 的字段由 GOAL_CLAIM schema 校验
    obj.claims.forEach((claim, i) => {
      const g = claim && claim.genealogy;
      if (!g || !Array.isArray(g.program_refs) || g.program_refs.length === 0) {
        errors.push(issue('E-PROGRAM-001', `$.claims[${i}].genealogy.program_refs`, 'claims[].genealogy.program_refs[] 必填且非空'));
      }
    });
    return;
  }
  // W0 单 claim 形式：顶层 statement/genealogy 等必填（kernel 不支持条件必填，在此显式校验）
  const req = {
    statement: typeof obj.statement === 'string' && obj.statement.trim() !== '',
    genealogy: isPlainObject(obj.genealogy),
    supporters: Array.isArray(obj.supporters),
    payers: Array.isArray(obj.payers),
    opponents: Array.isArray(obj.opponents),
    criteria: Array.isArray(obj.criteria) && obj.criteria.length > 0,
    tensions: Array.isArray(obj.tensions),
    test_state: typeof obj.test_state === 'string',
    reinterpretation_options: Array.isArray(obj.reinterpretation_options),
    deviation_cost: obj.deviation_cost !== undefined,
    evidence: Array.isArray(obj.evidence) && obj.evidence.length > 0,
  };
  for (const [k, ok] of Object.entries(req)) {
    if (ok) continue;
    const rule = (k === 'criteria' || k === 'evidence') ? 'E-STRUCT-008' : 'E-STRUCT-004';
    errors.push(issue(rule, `$.${k}`, `goal_cluster 单 claim 形式必填/非空：${k}（或改用 claims[] 多 claim 形式）`));
  }
  const g = obj.genealogy;
  if (!g || !Array.isArray(g.program_refs) || g.program_refs.length === 0) {
    errors.push(issue('E-PROGRAM-001', '$.genealogy.program_refs', 'goal_cluster.genealogy.program_refs[] 必填且非空'));
  }
  if (obj.goal_claim && (!obj.goal_claim.genealogy || !Array.isArray(obj.goal_claim.genealogy.program_refs) || obj.goal_claim.genealogy.program_refs.length === 0)) {
    errors.push(issue('E-PROGRAM-001', '$.goal_claim.genealogy.program_refs', 'goal_claim.genealogy.program_refs[] 必填且非空'));
  }
}

// ---------------------------------------------------------------------------
// validateContent
// ---------------------------------------------------------------------------
/**
 * @param {object} obj
 * @param {{type?: string, catalog?: object}} [options]
 * @returns {{ok:boolean, type:string|null, errors:object[], warnings:object[], issues:object[]}}
 */
export function validateContent(obj, options = {}) {
  const opts = typeof options === 'string' ? { type: options } : options || {};
  const errors = [];
  const warnings = [];
  if (!isPlainObject(obj)) {
    errors.push(issue('E-STRUCT-005', '$', '内容对象须为 plain object'));
    return { ok: false, type: null, errors, warnings, issues: errors };
  }
  let type = opts.type ? resolveType(opts.type) : detectType(obj);
  if (!type) {
    errors.push(issue('E-STRUCT-000', '$', '无法判定内容对象类型；请显式传 {type}（tradition/current_idea/program/goal_cluster/policy/relation_instance/actor/institution/seat/dossier/era_context/event/outcome/formation_schema）'));
    return { ok: false, type: null, errors, warnings, issues: errors };
  }
  const schema = OBJECT_SCHEMAS[type];
  validateValue(obj, schema, '$', errors);
  // W7：扩展作用域门控（EXT20/X 期仅 extension:'20c'；主盘对象用 EXT20/X 期照报 E-STRUCT-006）
  checkExtensionScope(obj, '$', errors, opts.extension === '20c' ? '20c' : undefined);

  // 全局禁字段/量化/配额/internal_only
  scanForbidden(obj, '$', errors, warnings, { type });
  // 钩子
  for (const k of ['interface_hooks', 'effect_hooks', 'mechanism_effects']) {
    if (obj[k] !== undefined) validateHookList(obj[k], `$.${k}`, errors);
  }
  // 反时代错置（opts.termGate='provenance' + opts.packProfile=true → W2 已落盘内容包口径：只做 provenance/band/year 门控）
  validateAnachronism(obj, type, errors, warnings, { termGate: opts.termGate, packProfile: opts.packProfile === true });
  // 玩家可见文本
  validatePlayerText(obj, type, errors);
  // 专项
  if (type === 'seat' || type === 'dossier') {
    if (!obj.evidence || (Array.isArray(obj.evidence) && obj.evidence.length === 0)) errors.push(issue('E-EVID-001', '$.evidence', '必填 evidence[] 不得为空'));
    if (obj.disputes === undefined || !Array.isArray(obj.disputes)) errors.push(issue('E-EVID-001', '$.disputes', '必填 disputes[]（无争议可为空数组）'));
    if (obj.composite_mark === undefined) errors.push(issue('E-EVID-001', '$.composite_mark', '必填 composite_mark'));
    else checkCompositeMark(obj.composite_mark, '$.composite_mark', errors);
    if (obj.source_confidence === undefined) errors.push(issue('E-EVID-001', '$.source_confidence', '必填 source_confidence'));
  }
  if (type === 'dossier') {
    checkSilences(obj, errors);
    if (!Array.isArray(obj.recorded_by) || obj.recorded_by.length === 0) errors.push(issue('E-SILENCE-001', '$.recorded_by', 'dossier 须有 recorded_by[]（谁记录/持何视角）'));
  }
  if (type === 'formation_schema') checkFormation(obj, errors);
  if (type === 'goal_cluster') checkProgramLinks(obj, type, errors);
  if (type === 'program') {
    // program 必填来源/证据/provenance 已由 schema 保证；此处补 E-PROGRAM-001 语义
    if (!Array.isArray(obj.evidence_refs) || obj.evidence_refs.length === 0) errors.push(issue('E-PROGRAM-001', '$.evidence_refs', 'program 缺 evidence_refs/来源'));
    if (!obj.provenance) errors.push(issue('E-PROGRAM-001', '$.provenance', 'program 缺 provenance（反错置）'));
    if (!Array.isArray(obj.source_current_refs) || obj.source_current_refs.length === 0) errors.push(issue('E-PROGRAM-001', '$.source_current_refs', 'program 缺来源 current（source_current_refs）'));
  }
  if (type === 'current_idea') {
    // 五步闸中与对象自身有关的检查（canGenerateCurrent 的可校验子集）
    if (!Array.isArray(obj.carriers) || obj.carriers.length === 0) errors.push(issue('E-ANACHRON-003', '$.carriers', '当下思潮须有担纲群体/机构（carriers 非空）'));
    if (!Array.isArray(obj.derived_from?.tradition_refs) || obj.derived_from.tradition_refs.length === 0) errors.push(issue('E-ANACHRON-003', '$.derived_from.tradition_refs', '当下思潮须援引至少一个 tradition'));
    if (!Array.isArray(obj.recent_evidence) || obj.recent_evidence.length === 0) errors.push(issue('E-ANACHRON-003', '$.recent_evidence', '当下思潮须有近期证据/怨望经验'));
  }
  if (type === 'policy' && obj.effect_hooks === undefined && obj.interface_hooks === undefined) {
    errors.push(issue('E-HOOK-000', '$.effect_hooks', 'policy 须声明类型化钩子 effect_hooks[]（或 interface_hooks[]）'));
  }
  if (type === 'policy_clause' && !(isPlainObject(obj) && (typeof obj.id === 'string' && obj.id || typeof obj.clauseId === 'string' && obj.clauseId || typeof obj.clause_id === 'string' && obj.clause_id))) {
    errors.push(issue('E-STRUCT-004', '$.id', 'policy_clause 须有 id 或 clauseId/clause_id（engine 用 clauseId 或 clause.<id>）'));
  }
  if (type === 'obligation' && !(isPlainObject(obj) && (typeof obj.id === 'string' && obj.id || typeof obj.obligationId === 'string' && obj.obligationId || typeof obj.obligation_id === 'string' && obj.obligation_id))) {
    errors.push(issue('E-STRUCT-004', '$.id', 'obligation 须有 id 或 obligationId/obligation_id（engine 用 id ?? obligationId）'));
  }
  if (type === 'event' && obj.effect_hooks === undefined && obj.interface_hooks === undefined) {
    errors.push(issue('E-HOOK-000', '$.effect_hooks', 'event 须声明类型化钩子 effect_hooks[]（或 interface_hooks[]）'));
  }
  // 可选 catalog：引用完整性
  if (opts.catalog) errors.push(...checkReferences(obj, type, opts.catalog));

  const dedup = dedupe([...errors]);
  return { ok: dedup.length === 0, type, errors: dedup, warnings: dedupe(warnings), issues: [...dedup, ...dedupe(warnings)] };
}

function dedupe(list) {
  const seen = new Set();
  return list.filter((i) => { const k = `${i.rule_id}|${i.path}|${i.message}`; if (seen.has(k)) return false; seen.add(k); return true; });
}

// ---------------------------------------------------------------------------
// 引用完整性
// ---------------------------------------------------------------------------
const COLLECTIONS = {
  tradition: (o) => o.id,
  current_idea: (o) => o.id,
  program: (o) => o.program_id,
  goal_cluster: (o) => o.id,
  policy: (o) => o.id,
  relation_instance: (o) => o.id,
  actor: (o) => o.id,
  institution: (o) => o.id,
  seat: (o) => o.id,
  dossier: (o) => o.id,
  era_context: (o) => o.id,
  era_band: (o) => o.id,
  event: (o) => o.id,
  outcome: (o) => o.id,
  formation_schema: (o) => o.id,
  term: (o) => o.term_id,
  world_mode: (o) => o.id,
  production_fact: (o) => o.id,
  knowledge_item: (o) => o.id,
  region_cell: (o) => o.id,
  venue: (o) => o.id,
  network_node: (o) => o.id,
  network_edge: (o) => o.id,
  world_process: (o) => o.id,
  area_era: (o) => o.id,
  channel: (o) => o.id,
  policy_clause: (o) => o.id ?? o.clauseId,
  obligation: (o) => o.id ?? o.obligationId,
  register_entry: (o) => o.id ?? null,
};

export function makeCatalog(objects) {
  const cat = { ids: {}, list: {} };
  for (const [type, fn] of Object.entries(COLLECTIONS)) { cat.ids[type] = new Set(); cat.list[type] = []; }
  cat.termRegistry = { ...TERM_REGISTRY };
  for (const item of objects) {
    const obj = item && item.data ? item.data : item;
    const type = item && item.type ? resolveType(item.type) : detectType(obj);
    if (!type) continue;
    const id = COLLECTIONS[type] ? COLLECTIONS[type](obj) : undefined;
    if (typeof id === 'string' && id) { cat.ids[type]?.add(id); cat.list[type]?.push(id); }
    if (type === 'term' && obj.term_id) cat.termRegistry[obj.term_id] = obj;
  }
  return cat;
}

function refIssue(errors, path, ref, target, cat, hint) {
  if (typeof ref !== 'string' || !ref) return;
  const set = cat.ids[target];
  if (!set || !set.has(ref)) errors.push(issue('E-STRUCT-002', path, `未解析引用：${ref}（应为 ${target} 集合成员${hint ? '；' + hint : ''}）`));
}

function checkReferences(obj, type, cat) {
  const errors = [];
  const chk = (ref, target, path) => refIssue(errors, path, ref, target, cat);
  const chkTerm = (ref, path) => {
    if (typeof ref !== 'string' || !ref) return;
    if (!cat.termRegistry || !cat.termRegistry[ref]) errors.push(issue('E-STRUCT-002', path, `未解析术语引用：${ref}（应在 term 注册表内）`));
  };
  const chkList = (list, target, path) => { if (Array.isArray(list)) list.forEach((r, i) => chk(r, target, `${path}[${i}]`)); };
  const chkTermList = (list, path) => { if (Array.isArray(list)) list.forEach((r, i) => chkTerm(r, `${path}[${i}]`)); };

  if (type === 'tradition') { chkList(obj.linked_currents, 'current_idea', '$.linked_currents'); chkTermList(obj.concepts, '$.concepts'); }
  if (type === 'current_idea') {
    chkList(obj.derived_from?.tradition_refs, 'tradition', '$.derived_from.tradition_refs');
    chkList(obj.linked_traditions, 'tradition', '$.linked_traditions');
    chkTermList(obj.derived_from?.concept_refs, '$.derived_from.concept_refs');
    if (obj.derived_from?.formation_schema_ref) chk(obj.derived_from.formation_schema_ref, 'formation_schema', '$.derived_from.formation_schema_ref');
    if (obj.context?.seat) chk(obj.context.seat, 'seat', '$.context.seat');
  }
  if (type === 'program') {
    chkList(obj.source_current_refs, 'current_idea', '$.source_current_refs');
    chkList(obj.tradition_refs, 'tradition', '$.tradition_refs');
    chkTermList(obj.concept_refs, '$.concept_refs');
    chkList(obj.parent_refs, 'program', '$.parent_refs');
    chkList(obj.split_refs, 'program', '$.split_refs');
    chkList(obj.merge_refs, 'program', '$.merge_refs');
  }
  if (type === 'goal_cluster') {
    chk(obj.seat_ref, 'seat', '$.seat_ref');
    chkList(obj.genealogy?.program_refs, 'program', '$.genealogy.program_refs');
    chkList(obj.genealogy?.current_refs, 'current_idea', '$.genealogy.current_refs');
    chkList(obj.genealogy?.tradition_refs, 'tradition', '$.genealogy.tradition_refs');
    if (obj.goal_claim?.genealogy) {
      chkList(obj.goal_claim.genealogy.program_refs, 'program', '$.goal_claim.genealogy.program_refs');
      chkList(obj.goal_claim.genealogy.current_refs, 'current_idea', '$.goal_claim.genealogy.current_refs');
      chkList(obj.goal_claim.genealogy.tradition_refs, 'tradition', '$.goal_claim.genealogy.tradition_refs');
    }
    if (Array.isArray(obj.claims)) {
      obj.claims.forEach((cl, i) => {
        const g = cl && cl.genealogy;
        if (!g) return;
        chkList(g.program_refs, 'program', `$.claims[${i}].genealogy.program_refs`);
        chkList(g.current_refs, 'current_idea', `$.claims[${i}].genealogy.current_refs`);
        chkList(g.tradition_refs, 'tradition', `$.claims[${i}].genealogy.tradition_refs`);
      });
    }
  }
  if (type === 'actor') chkList(obj.position?.relation_instance_refs, 'relation_instance', '$.position.relation_instance_refs');
  if (type === 'seat') {
    chk(obj.dossier_ref, 'dossier', '$.dossier_ref');
    chk(obj.area_era_ref, 'era_context', '$.area_era_ref');
    chkList(obj.initial_goal_cluster_refs, 'goal_cluster', '$.initial_goal_cluster_refs');
    chkList(obj.initial_current_refs, 'current_idea', '$.initial_current_refs');
    chkList(obj.in_force_policies, 'policy', '$.in_force_policies');
    chkList(obj.actor_refs, 'actor', '$.actor_refs');
  }
  if (type === 'dossier') {
    chkList(obj.tradition_refs, 'tradition', '$.tradition_refs');
    chkList(obj.relation_instances, 'relation_instance', '$.relation_instances');
    chkList(obj.actor_refs, 'actor', '$.actor_refs');
    chkList(obj.institution_refs, 'institution', '$.institution_refs');
    chkList(obj.seat_refs, 'seat', '$.seat_refs');
  }
  if (type === 'era_context') chkList(obj.society_refs, 'dossier', '$.society_refs');
  if (type === 'event') chkList(obj.consequence_refs, 'outcome', '$.consequence_refs');
  if (type === 'formation_schema') chkTermList(obj.required_concepts, '$.required_concepts');
  return errors;
}

// ---------------------------------------------------------------------------
// validateBag
// ---------------------------------------------------------------------------
/**
 * @param {Array<object|{type:string,data:object}>} items
 * @param {{catalog?: object, checkRefs?: boolean}} [options]
 */
export function validateBag(items, options = {}) {
  const results = [];
  const errors = [];
  const warnings = [];
  const objects = [];
  const norm = [];
  for (const item of items) {
    const isWrapped = isPlainObject(item) && typeof item.type === 'string' && isPlainObject(item.data) && !detectType(item);
    const data = isWrapped ? item.data : item;
    const explicitType = isWrapped ? item.type : undefined;
    objects.push({ type: explicitType || undefined, data });
    norm.push({ type: explicitType || undefined, data });
  }
  const catalog = options.catalog || makeCatalog(objects);
  // 先收集 ID，再校验引用
  const idSeen = new Map();
  for (const { type: t, data } of norm) {
    const type = t ? resolveType(t) : detectType(data);
    const id = type && COLLECTIONS[type] ? COLLECTIONS[type](data) : undefined;
    const r = validateContent(data, { type: type || undefined, catalog: options.checkRefs === false ? undefined : catalog });
    results.push(r);
    for (const e of r.errors) errors.push({ ...e, object: id || type || '?' });
    for (const w of r.warnings) warnings.push({ ...w, object: id || type || '?' });
    if (id) {
      if (idSeen.has(id)) {
        const dup = issue('E-STRUCT-003', '$', `ID 冲突：${id} 在 bag 中重复出现`);
        errors.push({ ...dup, object: id });
        results[results.length - 1].errors.push(dup);
        results[results.length - 1].ok = false;
      } else idSeen.set(id, type);
    }
  }
  return { ok: errors.length === 0, results, errors, warnings, catalog };
}

// ---------------------------------------------------------------------------
// 术语注册表校验
// ---------------------------------------------------------------------------
const REQUIRED_NEGATIVE_TERMS = ['自由主义', '民族主义', '社会主义', '现代人权', '公民社会', '意识形态', '世俗主义'];
const REQUIRED_EARLY_TERMS = ['祖先祭祀', '互惠', '神圣秩序', '亲属伦理'];

/**
 * @param {object[]|Record<string,object>} [entries]
 */
export function validateTermRegistry(entries = TERMS) {
  const errors = [];
  const warnings = [];
  const list = Array.isArray(entries) ? entries : Object.values(entries);
  const seen = new Map();
  const triggers = new Map();
  for (const t of list) {
    if (!isPlainObject(t)) { errors.push(issue('E-STRUCT-005', '$', 'term 条目须为对象')); continue; }
    const found = [];
    validateValue(t, OBJECT_SCHEMAS.term, `term[${t.term_id || '?'}]`, found);
    for (const i of found) errors.push({ ...i, object: t.term_id });
    if (t.term_id) {
      if (seen.has(t.term_id)) errors.push(issue('E-STRUCT-003', `term[${t.term_id}]`, `term_id 重复：${t.term_id}`));
      seen.set(t.term_id, t);
    }
    if (!TERM_MISUSE_CLASSES.includes(t.misuse_class)) continue;
    const start = t.first_plausible_period?.start_year;
    if (t.misuse_class === 'A') {
      if (start !== null && start !== undefined) errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, 'A 类绝对误用词 first_plausible_period.start_year 应为 null（无正当适用期）'));
      if (!(t.forbidden_contexts || []).includes('*')) errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, 'A 类词 forbidden_contexts 应含 "*"'));
    } else {
      if (typeof start !== 'number') errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, `${t.misuse_class} 类词须有数值 first_plausible_period.start_year`));
      if (!t.evidence_refs || t.evidence_refs.length === 0) errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, '缺 evidence_refs（provenance 证据）'));
    }
    if (t.misuse_class === 'B') {
      if (!t.required_conditions || t.required_conditions.length === 0) errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, 'B 类词须有 required_conditions[]'));
      if (!t.required_carriers_institutions || t.required_carriers_institutions.length === 0) errors.push(issue('E-ANACHRON-002', `term[${t.term_id}]`, 'B 类词须有 required_carriers_institutions[]'));
    }
    for (const key of [t.display_term, ...(t.aliases || [])]) {
      if (!key) continue;
      if (!triggers.has(key)) triggers.set(key, new Set());
      triggers.get(key).add(t.term_id);
    }
  }
  for (const [key, ids] of triggers) {
    if (ids.size > 1) warnings.push(issue('E-STRUCT-003', '$', `术语触发词「${key}」被多个条目共用：${[...ids].join(', ')}`, 'warning'));
  }
  const displays = new Set(list.map((t) => t.display_term));
  for (const need of REQUIRED_NEGATIVE_TERMS) {
    if (!displays.has(need)) errors.push(issue('E-ANACHRON-002', '$', `W0 最小注册表缺现代范畴「${need}」（反例门控须可测）`));
  }
  for (const need of REQUIRED_EARLY_TERMS) {
    if (!displays.has(need)) errors.push(issue('E-ANACHRON-002', '$', `W0 最小注册表缺早期正例术语「${need}」`));
  }
  const by_class = { A: 0, B: 0, C: 0 };
  for (const t of list) if (t.misuse_class in by_class) by_class[t.misuse_class] += 1;
  return { ok: errors.length === 0, errors: dedupe(errors), warnings: dedupe(warnings), count: list.length, by_class };
}

// ---------------------------------------------------------------------------
// can_generate_current（五步闸；content-arch §2.4 / systems §5）
// ---------------------------------------------------------------------------
/**
 * @param {object} context {local_name, gloss, year, band_id, region, conditions[], carriers[], tradition_refs[], grievances[], appears_if, borrow?, concept_refs?}
 * @param {Record<string,object>} [registry]
 * @returns {{ok:boolean, failures:{gate:string, rule_id:string, message:string}[], terms:string[]}}
 */
export function canGenerateCurrent(context = {}, registry = TERM_REGISTRY) {
  const failures = [];
  const ctx = normCtx(context);
  const names = [context.local_name, context.gloss].filter((x) => typeof x === 'string' && x);
  if (names.some((t) => PRE_ANNOUNCEMENT_PATTERN.test(t))) {
    failures.push({ gate: 'naming', rule_id: 'E-ANACHRON-008', message: '名称/今语注含“前自由主义/前民族主义/proto-…”式预告，禁止生成' });
  }
  const terms = new Map();
  for (const text of names) for (const hit of findTermsInText(text, { classes: ['A', 'B', 'C'] })) terms.set(hit.term.term_id, hit.term);
  // ① provenance/时代—区域允许 + required_conditions + carriers
  for (const term of terms.values()) {
    const res = checkTermUse(term, ctx, { fullGate: true });
    for (const i of res) {
      if (i.severity !== 'error') continue;
      // 若名称/今语注含现代范畴但条件不满足 → 007（改名/注释不能放行）
      failures.push({ gate: 'provenance_and_conditions', rule_id: i.rule_id, message: `${term.display_term}: ${i.message}` });
    }
  }
  // ② 可援引的 tradition
  if (!Array.isArray(context.tradition_refs) || context.tradition_refs.length === 0) {
    failures.push({ gate: 'tradition_refs', rule_id: 'E-ANACHRON-003', message: '无可援引的 tradition/concept/text/ritual' });
  }
  // ③ 担纲群体/机构/渠道
  if (ctx.carriers.size === 0) failures.push({ gate: 'carriers', rule_id: 'E-ANACHRON-003', message: '无担纲群体/机构/渠道（carriers 为空）' });
  // ④ 怨望/经验与机会
  if (!Array.isArray(context.grievances) || context.grievances.length === 0) {
    failures.push({ gate: 'grievance_opportunity', rule_id: 'E-ANACHRON-003', message: '无怨望/经验与机会（grievances 为空）' });
  }
  // ⑤ appears_if 满足
  const ap = context.appears_if;
  const apOk = ap === true || (Array.isArray(ap) && ap.length > 0) || (isPlainObject(ap) && Object.keys(ap).length > 0);
  if (!apOk) failures.push({ gate: 'appears_if', rule_id: 'E-ANACHRON-003', message: 'appears_if 未满足（缺条件或未评估）' });
  // 时代—区域允许（scope 由术语 applicable_regions 粗检；region 明确不在且非 global 时给 warning 级不阻断，W0 不误杀）
  return { ok: failures.length === 0, failures, terms: [...terms.keys()] };
}

// ---------------------------------------------------------------------------
// canonical 读取适配
// ---------------------------------------------------------------------------
function asArray(x) {
  if (Array.isArray(x)) return x;
  if (isPlainObject(x)) return Object.entries(x).map(([k, v]) => (isPlainObject(v) ? { id: v.id || k, ...v } : { id: k, name: v }));
  return [];
}
const pick = (o, ...keys) => { for (const k of keys) if (o && o[k] !== undefined) return o[k]; return undefined; };
const toNum = (v) => (typeof v === 'number' ? v : (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v)) ? Number(v) : null));

/** 兼容 camelCase（world-architect 实际导出）与 snake_case 的 canonical 规范化 */
export function normalizeCanonical(raw = {}) {
  const worldMeta = pick(raw, 'WORLD_META', 'worldMeta', 'meta') || {};
  const auditRegions = asArray(pick(raw, 'AUDIT_REGIONS', 'auditRegions', 'REVIEW_REGIONS')).map((a) => ({
    id: pick(a, 'id', 'audit_region_id', 'auditRegionId'),
    name: a.name || a.label || '',
    areaIds: asArray(pick(a, 'areaIds', 'area_ids', 'areasIds', 'areas') || []).map((x) => (typeof x === 'string' ? x : x.id)),
  }));
  const areas = asArray(pick(raw, 'AREAS', 'OP_ZONES', 'opZones', 'areas', 'operationalAreas')).map((a) => ({
    id: pick(a, 'id', 'areaId', 'op_zone_id', 'opZoneId'),
    code: pick(a, 'code', 'op_zone_code'),
    name: a.name || '',
    order: toNum(pick(a, 'order')),
    auditRegionId: pick(a, 'auditRegionId', 'audit_region_id', 'auditRegion', 'arId'),
    subregionIds: asArray(pick(a, 'subregionIds', 'subregion_ids') || []).map((x) => (typeof x === 'string' ? x : x.id)),
    seatCounts: pick(a, 'seatCounts', 'seat_counts') || null,
  }));
  const subregions = asArray(pick(raw, 'SUBREGIONS', 'subregions')).map((s) => ({
    id: s.id || s.subregion_id,
    name: s.name || '',
    areaId: pick(s, 'areaId', 'area_id', 'op_zone_id', 'auditRegionId'),
    auditRegionId: pick(s, 'auditRegionId', 'audit_region_id'),
  }));
  const bands = asArray(pick(raw, 'ERA_BANDS', 'eraBands', 'bands')).map((b) => ({
    id: b.id || b.band_id,
    name: b.name || '',
    startYear: toNum(pick(b, 'startYear', 'start_year', 'start')),
    endYear: toNum(pick(b, 'endYear', 'end_year', 'end')),
    turnYears: toNum(pick(b, 'turnYears', 'turn_years', 'years_per_period', 'periodYears')),
    description: b.description || '',
  }));
  const entryPeriods = asArray(pick(raw, 'ENTRY_PERIODS', 'entryPeriods', 'entry_periods')).map((e) => ({
    id: e.id || e.entry_id,
    year: toNum(pick(e, 'year', 'entryYear', 'entry_year')),
    bandId: pick(e, 'bandId', 'band_id'),
    label: e.label || '',
  }));
  const seats = asArray(pick(raw, 'SEATS', 'seats', 'PLAYABLE_SEATS')).map((s) => ({
    id: s.id || s.seat_id,
    name: s.name || '',
    areaId: pick(s, 'areaId', 'area_id', 'op_zone_id', 'opZoneId', 'zoneId'),
    auditRegionId: pick(s, 'auditRegionId', 'audit_region_id'),
    subregionIds: asArray(pick(s, 'subregionIds', 'subregion_ids') || []).map((x) => (typeof x === 'string' ? x : x.id)),
    crossAreaIds: asArray(pick(s, 'crossAreaIds', 'cross_area_ids') || []).map((x) => (typeof x === 'string' ? x : x.id)),
    entryYear: toNum(pick(s, 'entryYear', 'entry_year')),
    entryYearLabel: pick(s, 'entryYearLabel', 'entry_year_label') || '',
    entryBands: asArray(pick(s, 'entryBands', 'entry_bands') || []),
    ongoingBands: asArray(pick(s, 'ongoingBands', 'ongoing_bands') || []),
    availableBands: asArray(pick(s, 'availableBands', 'available_bands') || []),
    entryOptions: asArray(pick(s, 'entryOptions', 'entry_options') || []),
    listGroup: pick(s, 'listGroup', 'list_group', 'roster', 'group', 'batch'),
    type: pick(s, 'polityType', 'polity_type', 'type', 'playable_type'),
    typeLabel: pick(s, 'typeLabel', 'type_label') || '',
    isNonState: pick(s, 'isNonState', 'is_non_state'),
    isColonial: pick(s, 'isColonial', 'is_colonial'),
    isIndustrial: pick(s, 'isIndustrial', 'is_industrial'),
    compositeMark: pick(s, 'compositeMark', 'composite_mark'),
    networkIds: asArray(pick(s, 'networkIds', 'network_ids') || []),
    tags: asArray(pick(s, 'tags') || []),
    summary: s.summary || s.note || '',
  }));
  const networks = asArray(pick(raw, 'NETWORKS', 'networks')).map((n) => ({
    id: n.id || n.network_id,
    name: n.name || '',
    familyId: pick(n, 'familyId', 'family_id', 'family'),
    familyLabel: pick(n, 'familyLabel', 'family_label') || '',
    areaIds: asArray(pick(n, 'areaIds', 'area_ids') || []),
  }));
  let coverage = pick(raw, 'COVERAGE', 'coverage', 'COVERAGE_MATRIX');
  if (isPlainObject(coverage) && !Array.isArray(coverage)) coverage = coverage.matrix || coverage.cells || coverage;
  const coverageCells = asArray(coverage).map((c) => {
    const status = pick(c, 'status', 'marker', 'mark');
    const playable = pick(c, 'playable');
    return {
      areaId: pick(c, 'areaId', 'area_id', 'op_zone_id', 'zoneId'),
      bandId: pick(c, 'bandId', 'band_id', 'band'),
      playable: typeof playable === 'boolean' ? playable : (status === '●' || status === true),
      status: status || (playable === true ? '●' : playable === false ? '○' : undefined),
      seatCount: toNum(pick(c, 'seatCount', 'seat_count')),
      note: c.note || '',
    };
  });
  const modesRaw = pick(raw, 'WORLD_MODES', 'worldModes', 'world_modes');
  const worldModes = asArray(modesRaw).map((m) => (typeof m === 'string' ? { id: m } : { id: m.id, label: m.label || '', isDefault: m.isDefault === true || m.default === true, recommended: m.recommended === true, description: m.description || '' }));
  const aiRaw = pick(raw, 'AI_ENTITIES', 'aiEntities', 'ai_entities');
  let ai = { status: 'missing', entities: [], plannedCount: null };
  if (Array.isArray(aiRaw)) ai = { status: aiRaw.length ? 'present' : 'empty', entities: aiRaw, plannedCount: null };
  else if (isPlainObject(aiRaw)) {
    const ents = asArray(aiRaw.entities || aiRaw.list || []);
    const pc = aiRaw.plannedCount || aiRaw.planned_count || aiRaw.plan
      || (typeof aiRaw.targetCountMin === 'number' || typeof aiRaw.targetCountMax === 'number' ? { min: aiRaw.targetCountMin, max: aiRaw.targetCountMax } : null);
    ai = { status: aiRaw.status || (ents.length ? 'present' : 'planned'), entities: ents, plannedCount: pc };
  }
  const successorEdges = asArray(pick(raw, 'SUCCESSOR_EDGES', 'successorEdges', 'successor_edges'));
  const successorPlan = pick(raw, 'SUCCESSOR_EDGE_PLAN', 'successorEdgePlan') || worldMeta.successorEdgesPlanned || null;
  return { worldMeta, auditRegions, areas, subregions, bands, entryPeriods, seats, networks, coverageCells, worldModes, ai, successorEdges, successorPlan };
}

export function seatBands(seat, bands = BAND_RANGES) {
  let list = [];
  if (seat.availableBands?.length) list = [...seat.availableBands];
  else {
    const set = new Set([...(seat.entryBands || []), ...(seat.ongoingBands || [])]);
    list = [...set];
  }
  if (!list.length && seat.entryYear !== null && seat.entryYear !== undefined) {
    const b = bandForYear(seat.entryYear);
    if (b) list = [b];
  }
  return list.filter((b) => bands.some((x) => x.id === b));
}

/** 由 SEATS 推导覆盖：areaId（primary + crossAreaIds）× 席位可用档 */
export function deriveCoverage(norm) {
  const cells = new Map();
  const key = (a, b) => `${a}|${b}`;
  for (const a of norm.areas) for (const b of norm.bands) cells.set(key(a.id, b.id), { areaId: a.id, bandId: b.id, playable: false, seatCount: 0, seatIds: [] });
  for (const s of norm.seats) {
    const areas = new Set([s.areaId, ...(s.crossAreaIds || [])].filter(Boolean));
    for (const band of seatBands(s, norm.bands)) {
      for (const a of areas) {
        const c = cells.get(key(a, band));
        if (!c) continue;
        c.playable = true;
        c.seatIds.push(s.id);
      }
    }
  }
  for (const c of cells.values()) c.seatCount = c.seatIds.length;
  return cells;
}

function canonicalErr(errors, rule, message, path = '$') { errors.push(issue(rule, path, message)); }

/**
 * canonical 硬结构校验（9/13/54/6/10/120=64+56/14/78=60●+18○/欧洲15/网络6族）。
 * @returns {{ok:boolean, errors:object[], warnings:object[], counts:object, stats:object, norm:object}}
 */
export function validateCanonical(raw) {
  const norm = normalizeCanonical(raw);
  const errors = [];
  const warnings = [];
  const { auditRegions: ars, areas, subregions, bands, entryPeriods, seats, networks, coverageCells } = norm;

  // ---- 总数 ----
  const expect = { auditRegions: 9, areas: 13, subregions: 54, bands: 6, entryPeriods: 10, seats: 120, networks: 14 };
  const actual = { auditRegions: ars.length, areas: areas.length, subregions: subregions.length, bands: bands.length, entryPeriods: entryPeriods.length, seats: seats.length, networks: networks.length };
  for (const [k, v] of Object.entries(expect)) {
    if (actual[k] !== v) canonicalErr(errors, 'E-CANON-001', `硬结构总数错误：${k} 应为 ${v}，实为 ${actual[k]}`);
  }
  // WORLD_META 自报计数（若提供）
  const wm = norm.worldMeta || {};
  const wmMap = { auditRegions: ['auditRegions', 'auditRegionsCount', 'audit_regions'], areas: ['areas', 'areasCount', 'opZones'], subregions: ['subregions', 'subregionsCount'], bands: ['bands', 'eraBands', 'bandsCount'], entryPeriods: ['entryPeriods', 'entryPeriodsCount'], seats: ['seats', 'seatsCount', 'playableSeats'], networks: ['networks', 'networksCount'], mainListSeats: ['mainListSeats', 'main_seats'], sameBatchSeats: ['sameBatchSeats', 'same_batch_seats'], coverageCells: ['coverageCells', 'coverage_cells'], playableCells: ['playableCells', 'playable_cells'], aiCells: ['aiCells', 'ai_cells'] };
  for (const [label, keys] of Object.entries(wmMap)) {
    for (const k of keys) {
      if (typeof wm[k] === 'number') {
        let exp;
        if (label === 'mainListSeats') exp = 64; else if (label === 'sameBatchSeats') exp = 56; else if (label === 'coverageCells') exp = 78; else if (label === 'playableCells') exp = 60; else if (label === 'aiCells') exp = 18; else exp = expect[label];
        if (exp !== undefined && wm[k] !== exp) canonicalErr(errors, 'E-CANON-001', `WORLD_META.${k}=${wm[k]} 应为 ${exp}`);
      }
    }
  }

  // ---- ID 唯一 ----
  const dupCheck = (arr, name, idOf) => {
    const seen = new Set();
    for (const x of arr) {
      const id = idOf(x);
      if (!id) { canonicalErr(errors, 'E-CANON-002', `${name} 存在缺 id 项`); continue; }
      if (seen.has(id)) canonicalErr(errors, 'E-CANON-002', `${name} id 重复：${id}`);
      seen.add(id);
    }
    return seen;
  };
  const arIds = dupCheck(ars, 'AUDIT_REGIONS', (x) => x.id);
  const areaIds = dupCheck(areas, 'AREAS', (x) => x.id);
  const subIds = dupCheck(subregions, 'SUBREGIONS', (x) => x.id);
  const seatIds = dupCheck(seats, 'SEATS', (x) => x.id);
  const netIds = dupCheck(networks, 'NETWORKS', (x) => x.id);

  // ---- 映射 ----
  for (const a of areas) {
    if (!arIds.has(a.auditRegionId)) canonicalErr(errors, 'E-CANON-003', `操作区 ${a.id} 的 auditRegionId 无效：${a.auditRegionId}`);
    if (!a.name) canonicalErr(errors, 'E-CANON-002', `操作区 ${a.id} 缺 name`);
  }
  for (const ar of ars) for (const aid of ar.areaIds) if (!areaIds.has(aid)) canonicalErr(errors, 'E-CANON-003', `审核大区 ${ar.id} 的 areaIds 含未知区 ${aid}`);
  // 每个审核大区至少一个操作区；每个操作区恰属一个审核大区
  const arHasAreas = new Set(areas.map((a) => a.auditRegionId));
  for (const ar of ars) if (!arHasAreas.has(ar.id)) canonicalErr(errors, 'E-CANON-003', `审核大区 ${ar.id}（${ar.name}）没有操作区`);
  for (const s of subregions) {
    if (!areaIds.has(s.areaId)) canonicalErr(errors, 'E-CANON-003', `次区域 ${s.id} 的 areaId 无效：${s.areaId}`);
    if (!s.name) canonicalErr(errors, 'E-CANON-002', `次区域 ${s.id} 缺 name`);
  }
  for (const a of areas) {
    const n = subregions.filter((s) => s.areaId === a.id).length;
    if (n < 2 || n > 6) canonicalErr(errors, 'E-CANON-003', `操作区 ${a.id} 的次区域数 ${n} 不在 2–6（world-scope：⑫为 2，其余 3–6）`);
    if (a.subregionIds.length && a.subregionIds.length !== n) canonicalErr(errors, 'E-CANON-003', `操作区 ${a.id} 的 subregionIds 数 ${a.subregionIds.length} 与 SUBREGIONS 归属数 ${n} 不一致`);
    for (const sid of a.subregionIds) if (!subIds.has(sid)) canonicalErr(errors, 'E-CANON-003', `操作区 ${a.id} 的 subregionIds 含未知 ${sid}`);
  }

  // ---- 年代档 ----
  const bandIds = bands.map((b) => b.id);
  if (JSON.stringify(bandIds) !== JSON.stringify(BAND_IDS)) canonicalErr(errors, 'E-CANON-005', `年代档 id 应为 ${BAND_IDS.join(',')}，实为 ${bandIds.join(',')}`);
  bands.forEach((b, i) => {
    const exp = BAND_RANGES[i];
    if (!exp) return;
    if (b.startYear !== exp.start) canonicalErr(errors, 'E-CANON-005', `年代档 ${b.id} startYear 应为 ${exp.start}，实为 ${b.startYear}`);
    if (b.endYear !== exp.end) canonicalErr(errors, 'E-CANON-005', `年代档 ${b.id} endYear 应为 ${exp.end}，实为 ${b.endYear}`);
    if (!ALLOWED_TURN_YEARS.includes(b.turnYears)) canonicalErr(errors, 'E-CANON-013', `年代档 ${b.id} 拍长 ${b.turnYears} 不在 allowed [250,50,25,20,10,5]`);
    if (b.turnYears !== exp.turnYears) canonicalErr(errors, 'E-CANON-013', `年代档 ${b.id} 拍长应为 ${exp.turnYears}（world-scope 250/50/25/20/10/5），实为 ${b.turnYears}`);
  });

  // ---- 入局年段 ----
  const entryIds = entryPeriods.map((e) => e.id);
  if (JSON.stringify(entryIds) !== JSON.stringify(['E0', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9'])) canonicalErr(errors, 'E-CANON-006', `入局年段 id 应为 E0..E9，实为 ${entryIds.join(',')}`);
  entryPeriods.forEach((e, i) => {
    const expYear = ENTRY_YEARS[i];
    if (e.year !== expYear) canonicalErr(errors, 'E-CANON-006', `入局年段 ${e.id} 入局年应为 ${expYear}，实为 ${e.year}`);
    if (e.bandId !== bandForYear(e.year)) canonicalErr(errors, 'E-CANON-006', `入局年段 ${e.id} 的 bandId=${e.bandId} 与年份 ${e.year} 对应的 ${bandForYear(e.year)} 不符`);
  });

  // ---- 席 ----
  let mainCount = 0; let sameBatchCount = 0;
  const rosterSeen = new Map();
  const seatsByArea = new Map(areas.map((a) => [a.id, []]));
  const primarySeatsByArea = new Map(areas.map((a) => [a.id, []]));
  for (const s of seats) {
    if (!areaIds.has(s.areaId)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} 的 areaId 无效：${s.areaId}`);
    for (const c of s.crossAreaIds) if (!areaIds.has(c)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} 的 crossAreaIds 含未知区 ${c}`);
    for (const sr of s.subregionIds) if (!subIds.has(sr)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} 的 subregionIds 含未知 ${sr}`);
    const g = s.listGroup;
    const isMain = g === 'main' || g === 'main_list' || g === '主名单' || g === 'mainList';
    const isSame = g === 'same_batch' || g === 'sameBatch' || g === 'cohort' || g === '同批';
    if (isMain) mainCount += 1; else if (isSame) sameBatchCount += 1; else canonicalErr(errors, 'E-CANON-004', `席位 ${s.id} 的 listGroup 无效：${JSON.stringify(g)}（应为 main|same_batch）`);
    if (rosterSeen.has(s.listGroup)) rosterSeen.get(s.listGroup).add(s.id); else rosterSeen.set(s.listGroup, new Set([s.id]));
    if (s.entryYear === null) canonicalErr(errors, 'E-CANON-014', `席位 ${s.id} 缺 entryYear`);
    const entryBand = s.entryYear !== null ? bandForYear(s.entryYear) : null;
    if (s.entryYear !== null && !entryBand) canonicalErr(errors, 'E-CANON-014', `席位 ${s.id} 的 entryYear=${s.entryYear} 不在主盘范围（前10000–1900）`);
    for (const b of seatBands(s, bands)) if (!BAND_IDS.includes(b)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} 的可用档含未知 ${b}`);
    if (s.entryBands.length) {
      if (entryBand && !s.entryBands.includes(entryBand)) canonicalErr(errors, 'E-CANON-014', `席位 ${s.id} entryYear=${s.entryYear} 属 ${entryBand}，但 entryBands=${s.entryBands.join(',')} 不含它`);
      for (const b of s.entryBands) if (!BAND_IDS.includes(b)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} entryBands 含未知档 ${b}`);
    }
    if (!s.entryBands.length && !s.availableBands.length && !s.entryOptions.length) canonicalErr(errors, 'E-CANON-014', `席位 ${s.id} 缺 entryBands/availableBands/entryOptions（无法推导覆盖）`);
    if (areaIds.has(s.areaId)) { seatsByArea.get(s.areaId).push(s); primarySeatsByArea.get(s.areaId).push(s); }
    for (const c of s.crossAreaIds) if (seatsByArea.has(c)) seatsByArea.get(c).push(s);
  }
  if (mainCount !== 64) canonicalErr(errors, 'E-CANON-004', `主名单席应为 64，实为 ${mainCount}`);
  if (sameBatchCount !== 56) canonicalErr(errors, 'E-CANON-004', `同批席应为 56，实为 ${sameBatchCount}`);
  for (const a of areas) {
    const n = primarySeatsByArea.get(a.id).length;
    if (n === 0) canonicalErr(errors, 'E-CANON-012', `操作区 ${a.id}（${a.name}）没有可玩席（每区至少 1）`);
    if (a.seatCounts) {
      const t = a.seatCounts.total ?? a.seatCounts;
      const m = a.seatCounts.main;
      const sb = a.seatCounts.sameBatch ?? a.seatCounts.same_batch;
      if (typeof m === 'number' && m !== primarySeatsByArea.get(a.id).filter((x) => ['main', 'main_list', '主名单', 'mainList'].includes(x.listGroup)).length) canonicalErr(errors, 'E-CANON-004', `操作区 ${a.id} seatCounts.main 与 SEATS 不符`);
      if (typeof sb === 'number' && sb !== primarySeatsByArea.get(a.id).filter((x) => ['same_batch', 'sameBatch', 'cohort', '同批'].includes(x.listGroup)).length) canonicalErr(errors, 'E-CANON-004', `操作区 ${a.id} seatCounts.sameBatch 与 SEATS 不符`);
      if (typeof t === 'number' && t !== n) canonicalErr(errors, 'E-CANON-004', `操作区 ${a.id} seatCounts.total=${t} 与 SEATS 主归属数 ${n} 不符`);
    }
  }

  // ---- 网络 ----
  const families = new Map();
  for (const n of networks) {
    if (!n.familyId) canonicalErr(errors, 'E-CANON-010', `网络 ${n.id} 缺 familyId`);
    else families.set(n.familyId, (families.get(n.familyId) || 0) + 1);
    if (!n.name) canonicalErr(errors, 'E-CANON-002', `网络 ${n.id} 缺 name`);
  }
  if (families.size !== 6) canonicalErr(errors, 'E-CANON-010', `世界网络应为 6 族，实为 ${families.size}（${[...families.keys()].join(',')}）`);
  const famCounts = [...families.values()].sort((a, b) => a - b);
  if (JSON.stringify(famCounts) !== JSON.stringify([1, 1, 2, 3, 3, 4])) canonicalErr(errors, 'E-CANON-010', `6 族网络条数应为 3/3/4/1/1/2，实为 ${famCounts.join('/')}`);
  for (const s of seats) for (const nid of s.networkIds) if (!netIds.has(nid)) canonicalErr(errors, 'E-CANON-003', `席位 ${s.id} networkIds 含未知网络 ${nid}`);

  // ---- 覆盖矩阵 ----
  const derived = deriveCoverage(norm);
  const cellKey = (c) => `${c.areaId}|${c.bandId}`;
  const coverageMap = new Map();
  for (const c of coverageCells) {
    const k = cellKey(c);
    if (coverageMap.has(k)) canonicalErr(errors, 'E-CANON-008', `COVERAGE 重复格：${k}`);
    coverageMap.set(k, c);
    if (!areaIds.has(c.areaId)) canonicalErr(errors, 'E-CANON-008', `COVERAGE 含未知操作区 ${c.areaId}`);
    if (!BAND_IDS.includes(c.bandId)) canonicalErr(errors, 'E-CANON-008', `COVERAGE 含未知年代档 ${c.bandId}`);
  }
  if (coverageCells.length !== 78) canonicalErr(errors, 'E-CANON-008', `COVERAGE 格数应为 78（13×6），实为 ${coverageCells.length}`);
  const bandPlayable = Object.fromEntries(BAND_IDS.map((b) => [b, 0]));
  const bandExpected = { B0: 1, B1: 7, B2: 13, B3: 13, B4: 13, B5: 13 };
  let playableTotal = 0;
  for (const a of areas) for (const b of BAND_IDS) {
    const k = `${a.id}|${b}`;
    const c = coverageMap.get(k);
    const d = derived.get(k);
    if (!c) { canonicalErr(errors, 'E-COVERAGE-001', `覆盖矩阵缺格：${k}`); continue; }
    const cPlay = c.playable === true || c.status === '●';
    if (c.status && !['●', '○'].includes(c.status)) canonicalErr(errors, 'E-CANON-008', `COVERAGE ${k} status 非法：${c.status}`);
    if (c.status && ((c.status === '●') !== (c.playable === true))) canonicalErr(errors, 'E-CANON-008', `COVERAGE ${k} status=${c.status} 与 playable=${c.playable} 不一致`);
    if (d && d.playable !== cPlay) canonicalErr(errors, 'E-CANON-007', `COVERAGE ${k} playable=${cPlay} 与 SEATS 推导（${d.playable}，席 ${d.seatIds.join(',') || '无'}）不一致`);
    if (d && typeof c.seatCount === 'number' && c.seatCount !== d.seatCount) canonicalErr(errors, 'E-CANON-007', `COVERAGE ${k} seatCount=${c.seatCount} 与 SEATS 推导 ${d.seatCount} 不一致`);
    if (cPlay) { playableTotal += 1; bandPlayable[b] = (bandPlayable[b] || 0) + 1; }
  }
  if (playableTotal !== 60) canonicalErr(errors, 'E-CANON-008', `● 格应为 60，实为 ${playableTotal}`);
  if (coverageCells.length - playableTotal !== 18) canonicalErr(errors, 'E-CANON-008', `○ 格应为 18，实为 ${coverageCells.length - playableTotal}`);
  for (const b of BAND_IDS) if (bandPlayable[b] !== bandExpected[b]) canonicalErr(errors, 'E-CANON-008', `年代档 ${b} 的 ● 数应为 ${bandExpected[b]}，实为 ${bandPlayable[b]}`);

  // ---- 世界模式 ----
  const modeIds = norm.worldModes.map((m) => m.id);
  for (const m of ['historical_mixed', 'fictional_composite', 'strict_real']) if (!modeIds.includes(m)) canonicalErr(errors, 'E-CANON-011', `WORLD_MODES 缺 ${m}`);
  const def = norm.worldModes.find((m) => m.isDefault);
  if (def && def.id !== 'historical_mixed') canonicalErr(errors, 'E-CANON-011', `默认 world_mode 应为 historical_mixed，实为 ${def.id}`);

  // ---- 缺口（W0 诚实报缺，不作硬失败） ----
  if (!norm.ai.entities.length) warnings.push(issue('E-CANON-W01', '$', `AI_ENTITIES 无实体名单（W0 可缺；目标 60–80，现 status=${norm.ai.status}）`, 'warning'));
  else if (norm.ai.entities.length < 60 || norm.ai.entities.length > 80) warnings.push(issue('E-CANON-W01', '$', `AI_ENTITIES 实体数 ${norm.ai.entities.length} 不在 60–80 目标带`, 'warning'));
  if (norm.successorEdges.length < 450) warnings.push(issue('E-CANON-W02', '$', `SUCCESSOR_EDGES 现有 ${norm.successorEdges.length} 条（目标 450–600，W1+ 补齐）`, 'warning'));

  // ---- 统计 ----
  const europeArea = areas.find((a) => a.id === 'OZ-07') || areas.find((a) => /欧洲|europe/i.test(a.name || ''));
  const europeSeats = europeArea ? primarySeatsByArea.get(europeArea.id).length : null;
  if (europeArea && europeSeats !== 15) canonicalErr(errors, 'E-CANON-009', `欧洲—地中海（${europeArea.id}）可玩席应为 15，实为 ${europeSeats}`);
  if (europeArea && europeSeats !== null && Math.abs(europeSeats / Math.max(1, seats.length) - 0.125) > 1e-9) canonicalErr(errors, 'E-CANON-009', `欧洲—地中海占比应为 15/120=12.5%，实为 ${europeSeats}/${seats.length}`);

  const arSeatCounts = {};
  for (const ar of ars) {
    const myAreas = areas.filter((a) => a.auditRegionId === ar.id).map((a) => a.id);
    arSeatCounts[ar.id] = myAreas.reduce((n, aid) => n + (primarySeatsByArea.get(aid)?.length || 0), 0);
  }
  const perArea = {};
  for (const a of areas) {
    const list = primarySeatsByArea.get(a.id);
    perArea[a.id] = {
      name: a.name, total: list.length,
      main: list.filter((x) => ['main', 'main_list', '主名单', 'mainList'].includes(x.listGroup)).length,
      sameBatch: list.filter((x) => ['same_batch', 'sameBatch', 'cohort', '同批'].includes(x.listGroup)).length,
    };
  }
  const types = {};
  let typeMissing = 0; let nonStateFieldMissing = 0; let nonState = 0; let colonial = 0; let industrial = 0; let compositeSeats = 0;
  for (const s of seats) {
    if (!s.type) typeMissing += 1; else types[s.type] = (types[s.type] || 0) + 1;
    if (typeof s.isNonState !== 'boolean') nonStateFieldMissing += 1; else if (s.isNonState) nonState += 1;
    if (s.isColonial === true) colonial += 1;
    if (s.isIndustrial === true) industrial += 1;
    if (s.compositeMark && s.compositeMark !== 'none') compositeSeats += 1;
  }
  const counts = {
    auditRegions: ars.length, areas: areas.length, subregions: subregions.length, bands: bands.length,
    entryPeriods: entryPeriods.length, seats: seats.length, mainListSeats: mainCount, sameBatchSeats: sameBatchCount,
    networks: networks.length, networkFamilies: families.size,
    coverageCells: coverageCells.length, playableCells: playableTotal, aiCells: coverageCells.length - playableTotal,
    aiEntities: norm.ai.entities.length, aiEntitiesPlanned: norm.ai.plannedCount || null,
    successorEdges: norm.successorEdges.length, europeSeats, europeShare: europeSeats !== null ? europeSeats / (seats.length || 1) : null,
  };
  const stats = {
    perArea, perAuditRegion: arSeatCounts, bandPlayable, types, typeMissing, nonStateFieldMissing, nonState, colonial, industrial, compositeSeats,
    networksByFamily: Object.fromEntries(families), worldModes: modeIds,
    entryPeriods: entryPeriods.map((e) => ({ id: e.id, year: e.year, bandId: e.bandId })),
    aiStatus: norm.ai.status, successorEdgePlan: norm.successorPlan,
  };
  const dedupErrors = dedupe(errors);
  return { ok: dedupErrors.length === 0, errors: dedupErrors, warnings: dedupe(warnings), counts, stats, norm };
}

export default {
  validateContent, validateBag, validateTermRegistry, validateCanonical, normalizeCanonical,
  canGenerateCurrent, detectPlayerTextIssues, lintText, checkTermUse, deriveCoverage, makeCatalog, detectType, bandForYear,
};
