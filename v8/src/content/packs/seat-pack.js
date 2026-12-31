// W2：seat pack（seat + dossier + objects）完整校验与 bundle 构造。
// 纯函数、浏览器安全（不引用 node:* / 动态 import / 不读文件）：UI 与 Node 运行时都可调用。
//   SEAT_PACK = { seat, dossier, objects?, eraContext? }
//   objects 键按 engine core/rules/content.js 的 KEY_KINDS 归一化：
//     actors, relations|relationInstances, institutions, venues, channels, traditions, currents|current_ideas,
//     programs, goalClusters|goals, policyTemplates, policies|clauses, obligations, outcomes, facts|productionFacts,
//     events, networks, regions, registers, conditions, ruleConfig …
// W7：20c 扩展席复用本文件（validateSeatPack(..., {extension:'20c'}) / buildSeatBundle → bundle.extension='20c'）；
// 扩展 manifest 见 ../../extension/20c/manifest.js（纯数据）；扩展 loader/scan 见 ../../extension/20c/loader.js。
// 校验：seat/dossier（validateSeatPackage）+ 每个 object 的 validateContent（对应类型）+ 引用闭合（pack 内 / 共享库 traditions / 术语注册表）。
import * as canonicalModule from '../canonical/index.js';
import { validateContent, isPlainObject, issue, bandForYear } from '../validate.js';
import { TERM_REGISTRY } from '../terms/registry.js';
import { validateSeatPackage } from './seats/index.js';
import { EXT20_SEATS_BY_ID } from '../extension/20c/manifest.js';
// W10：多年入局年变体（opts.variant === true | {year, seatId, baseYear}）：纯数据 helper（无 node:*，浏览器安全）
import { getVariantSpec, entryPeriodForYear } from './variants/manifest.js';

const arr = (x) => (x === undefined || x === null ? [] : Array.isArray(x) ? x : [x]);
const isStr = (x) => typeof x === 'string' && x.trim() !== '';
const asList = (v) => {
  if (v === undefined || v === null) return [];
  if (Array.isArray(v)) return v;
  if (isPlainObject(v)) {
    if (v.id !== undefined || v.program_id !== undefined || v.obligationId !== undefined || v.clauseId !== undefined) return [v];
    return Object.values(v).filter((x) => isPlainObject(x));
  }
  return [];
};
const idMapFrom = (x, listKeys = []) => {
  if (!x) return {};
  if (Array.isArray(x)) return Object.fromEntries(x.filter(isPlainObject).map((o) => [o.id ?? o.program_id ?? o.term_id, o]).filter(([k]) => isStr(k)));
  if (isPlainObject(x)) {
    for (const k of listKeys) if (x[k] !== undefined) return idMapFrom(x[k]);
    return x;
  }
  return {};
};

/** objects 键 → 输出桶 / 校验类型。`auto_policy` 逐项判模板或条款；`network` 逐项判边/节点。 */
export const OBJECT_KEYS = Object.freeze({
  actors: { out: 'actors', type: 'actor' },
  relations: { out: 'relations', type: 'relation_instance' },
  relationInstances: { out: 'relations', type: 'relation_instance' },
  relation_instances: { out: 'relations', type: 'relation_instance' },
  institutions: { out: 'institutions', type: 'institution' },
  venues: { out: 'venues', type: 'venue' },
  channels: { out: 'channels', type: 'channel' },
  traditions: { out: 'traditions', type: 'tradition' },
  currents: { out: 'currents', type: 'current_idea' },
  current_ideas: { out: 'currents', type: 'current_idea' },
  programs: { out: 'programs', type: 'program' },
  goalClusters: { out: 'goalClusters', type: 'goal_cluster' },
  goal_clusters: { out: 'goalClusters', type: 'goal_cluster' },
  goals: { out: 'goalClusters', type: 'goal_cluster' },
  policyTemplates: { out: 'policyTemplates', type: 'policy' },
  policy_templates: { out: 'policyTemplates', type: 'policy' },
  policies: { out: 'auto', type: 'auto_policy' },
  clauses: { out: 'policies', type: 'policy_clause' },
  obligations: { out: 'obligations', type: 'obligation' },
  outcomes: { out: 'outcomes', type: 'outcome' },
  consequences: { out: 'outcomes', type: 'outcome' },
  facts: { out: 'facts', type: 'production_fact' },
  productionFacts: { out: 'facts', type: 'production_fact' },
  production_facts: { out: 'facts', type: 'production_fact' },
  // W5：引擎事件定义 / 重要节点定义（宽松对象：id 必填、禁用键深扫；语义由 engine 定，data 只透传 bundle.events/nodes + eventDefs/nodeDefs）。
  // 注：W0 严格 event schema（validateContent type:'event'）保持不变；seat pack 的 objects.events 是 engine W5 事件定义口径。
  events: { out: 'events', type: 'loose_object' },
  eventDefs: { out: 'events', type: 'loose_object' },
  event_defs: { out: 'events', type: 'loose_object' },
  // W6：内容驱动的自动失败/崩解定义（宽松对象：id 唯一必填、禁用键深扫；语义由 engine 定，data 只透传 bundle.failureConditions/failureDefs）
  failureConditions: { out: 'failureConditions', type: 'loose_object' },
  failure_conditions: { out: 'failureConditions', type: 'loose_object' },
  failures: { out: 'failureConditions', type: 'loose_object' },
  endings: { out: 'failureConditions', type: 'loose_object' },
  collapseConditions: { out: 'failureConditions', type: 'loose_object' },
  collapse_conditions: { out: 'failureConditions', type: 'loose_object' },
  failureDefs: { out: 'failureConditions', type: 'loose_object' },
  nodes: { out: 'nodes', type: 'loose_object' },
  eventNodes: { out: 'nodes', type: 'loose_object' },
  event_nodes: { out: 'nodes', type: 'loose_object' },
  importantNodes: { out: 'nodes', type: 'loose_object' },
  important_nodes: { out: 'nodes', type: 'loose_object' },
  nodeDefs: { out: 'nodes', type: 'loose_object' },
  node_defs: { out: 'nodes', type: 'loose_object' },
  networks: { out: 'networks', type: 'network' },
  regions: { out: 'regions', type: 'region_cell' },
  regionCells: { out: 'regions', type: 'region_cell' },
  knowledge: { out: 'knowledgeItems', type: 'knowledge_item' },
  knowledgeItems: { out: 'knowledgeItems', type: 'knowledge_item' },
  worldProcesses: { out: 'worldProcesses', type: 'world_process' },
  registers: { out: 'registers', type: 'register_entry' },
  // W3：engine 年度 flow 规则（state.flowRules）与 phi 阶段候选（currentCandidates）；宽松对象，不套 current_idea 全 schema
  flows: { out: 'flows', type: 'loose_object' },
  flowRules: { out: 'flows', type: 'loose_object' },
  flow_rules: { out: 'flows', type: 'loose_object' },
  annualFlows: { out: 'flows', type: 'loose_object' },
  annual_flows: { out: 'flows', type: 'loose_object' },
  currentCandidates: { out: 'currentCandidates', type: 'loose_object' },
  current_candidates: { out: 'currentCandidates', type: 'loose_object' },
  currentTemplates: { out: 'currentCandidates', type: 'loose_object' },
  current_templates: { out: 'currentCandidates', type: 'loose_object' },
  potentialCurrents: { out: 'currentCandidates', type: 'loose_object' },
  conditions: { kind: 'conditions' },
  ruleConfig: { kind: 'ruleConfig' },
});

/** policies 数组逐项：有在行/条款特征 → policy_clause；否则 policy 模板 */
export function isPolicyClause(obj) {
  if (!isPlainObject(obj)) return false;
  return obj.status === 'in_force' || obj.inForce === true || obj.in_force === true || isStr(obj.clauseId) || isStr(obj.clause_id)
    || isStr(obj.policyRef) || isStr(obj.policy_ref) || obj.execution !== undefined || isStr(obj.templateRef) || isStr(obj.template_ref);
}

function normalizeRegisters(v) {
  const out = [];
  if (Array.isArray(v)) return v.filter(isPlainObject);
  if (isPlainObject(v)) {
    for (const [region, regs] of Object.entries(v)) {
      if (Array.isArray(regs)) { for (const x of regs) if (isPlainObject(x)) out.push({ region, ...x }); }
      else if (isPlainObject(regs)) {
        for (const [register, spec] of Object.entries(regs)) {
          if (isPlainObject(spec)) out.push({ region, register, ...spec });
        }
      }
    }
  }
  return out;
}

/** 对象 id（按输出桶） */
export function objectId(out, obj) {
  if (!isPlainObject(obj)) return null;
  switch (out) {
    case 'programs': return obj.program_id ?? obj.id ?? null;
    case 'policies': return obj.id ?? obj.clauseId ?? obj.clause_id ?? null;
    case 'obligations': return obj.id ?? obj.obligationId ?? obj.obligation_id ?? null;
    case 'facts': return obj.id ?? obj.fact_key ?? null;
    case 'registers': return obj.id ?? (isStr(obj.region) && isStr(obj.register) ? `register:${obj.region}:${obj.register}` : null);
    default: return obj.id ?? null;
  }
}

/**
 * 归一化 seat pack 的 objects（不校验）。
 * @returns {{items:{key:string,index:number,out:string,type:string,obj:any,id:string|null}[], conditions:object|undefined, ruleConfig:any, unknownKeys:string[], badConditions:any[], hasObjects:boolean, srcHadObjects:boolean}}
 */
export function normalizeSeatObjects(rawPack) {
  const pack = isPlainObject(rawPack) ? rawPack : {};
  const objectsRaw = isPlainObject(pack.objects) ? pack.objects : null;
  const src = objectsRaw || pack;
  const items = [];
  const unknownKeys = [];
  const badConditions = [];
  let conditions; let ruleConfig;
  let srcHadObjects = objectsRaw !== null;
  for (const [k, v] of Object.entries(src)) {
    if (!objectsRaw) {
      if (['seat', 'dossier', 'eraContext', 'objects', 'notes', 'note', 'gaps', '$schema', 'schema_version'].includes(k)) continue;
      if (OBJECT_KEYS[k]) srcHadObjects = true;
    }
    const alias = OBJECT_KEYS[k];
    if (!alias) { unknownKeys.push(k); continue; }
    if (alias.kind === 'conditions') {
      if (isPlainObject(v) && !Array.isArray(v)) conditions = { ...(conditions || {}), ...v };
      else badConditions.push({ key: k, value: v });
      continue;
    }
    if (alias.kind === 'ruleConfig') { ruleConfig = v; continue; }
    if (k === 'registers') {
      normalizeRegisters(v).forEach((obj, i) => items.push({ key: k, index: i, out: 'registers', type: 'register_entry', obj, id: objectId('registers', obj) }));
      continue;
    }
    const list = asList(v);
    list.forEach((obj, i) => {
      let type = alias.type; let out = alias.out;
      if (type === 'auto_policy') { if (isPolicyClause(obj)) { type = 'policy_clause'; out = 'policies'; } else { type = 'policy'; out = 'policyTemplates'; } }
      if (type === 'network') { type = (isPlainObject(obj) && (obj.from !== undefined || obj.to !== undefined || obj.carried !== undefined || obj.channel !== undefined)) ? 'network_edge' : 'network_node'; out = 'networks'; }
      items.push({ key: k, index: i, out, type, obj, id: objectId(out, obj) });
    });
  }
  const hasObjects = items.length > 0 || Object.keys(conditions || {}).length > 0 || ruleConfig !== undefined;
  return { items, conditions, ruleConfig, unknownKeys, badConditions, hasObjects, srcHadObjects };
}

// 宽松 ruleConfig/conditions 的禁用键深扫（内容层不得写死支持度/组织度/固定数值效果/量表/配额/解锁）
const FORBIDDEN_KEYS = {
  support_score: 'E-QUANT-002', organization_score: 'E-QUANT-002', organization_level: 'E-QUANT-002', organization_degree: 'E-QUANT-002', development_level: 'E-QUANT-002', support_rate: 'E-QUANT-002', support_pct: 'E-QUANT-002',
  effects: 'E-QUANT-001', numeric_effects: 'E-QUANT-001', add_numeric_effect: 'E-QUANT-001', tax_bonus: 'E-QUANT-001', stability_bonus: 'E-QUANT-001', fixed_effects: 'E-QUANT-001',
  tier: 'E-STAGE-001', unlock: 'E-STAGE-001', unlocks: 'E-STAGE-001', tech_tree: 'E-STAGE-001', era_unlock: 'E-STAGE-001',
  family_count: 'E-QUOTA-001', fixed_family_count: 'E-QUOTA-001', family_quota: 'E-QUOTA-001', family_id: 'E-QUOTA-001', family_refs: 'E-QUOTA-001', quota: 'E-QUOTA-001',
  scale_0_5: 'E-QUANT-003', scale_0_3: 'E-QUANT-003', rubric_0_5: 'E-QUANT-003', rubric_0_3: 'E-QUANT-003', universal_scale: 'E-QUANT-003',
  rank: 'E-ORDINAL-002', ranking: 'E-ORDINAL-002', ordinal: 'E-ORDINAL-002',
};
// W5 events/nodes：engine `applyEffectHook` 的 HOOK_IDS 白名单（静态副本，避免 data 层 import core；与 core/constants.js HOOK_IDS 对齐）。
// events/nodes 内 `effects` 的合法形态：字符串数组（钩子 id）/ 引擎约定对象数组或单对象 `{hook, params}`（hook ∈ 本白名单、params 为普通对象）。
const EVENT_HOOK_IDS = new Set([
  'change_register', 'add_fact', 'remove_fact', 'add_obligation', 'modify_relation_field', 'add_actor', 'remove_actor',
  'create_institution', 'add_channel', 'spawn_current', 'propagate_tradition', 'open_route', 'close_route', 'migrate_population',
  'add_program', 'update_program', 'dissolve_program', 'link_program_goal', 'add_goal_claim', 'interpret_goal', 'deviate_goal',
  'add_policy_clause', 'revoke_policy_clause', 'add_coalition', 'exit_coalition', 'modify_acknowledgement', 'create_node',
  'trigger_event', 'emit_consequence', 'set_era_context', 'set_flag',
]);
/** events/nodes 的 `effects` 形态判定：返回 {ok} 或 {ok:false, rule, msg}。嵌套 params 仍由 deepForbiddenKeys 深扫（禁止 stability_bonus/tax_bonus 等固定加成键）。 */
function hookEffectsVerdict(v) {
  const entries = Array.isArray(v) ? v : [v];
  if (entries.length === 0) return { ok: true };
  for (const x of entries) {
    if (typeof x === 'string') {
      if (!x.trim()) return { ok: false, rule: 'E-STRUCT-004', msg: 'effects 钩子 id 须为非空字符串' };
      if (!EVENT_HOOK_IDS.has(x)) return { ok: false, rule: 'E-STRUCT-004', msg: `effects 钩子 ${x} 不在 engine HOOK_IDS 白名单` };
      continue;
    }
    if (!isPlainObject(x) || typeof x.hook !== 'string') {
      return { ok: false, rule: 'E-QUANT-001', msg: 'seat pack 禁用字段 effects（内容层不写固定数值效果）：events/nodes 仅允许 HOOK_IDS 钩子字符串数组，或引擎约定 {hook, params} 对象' };
    }
    if (!EVENT_HOOK_IDS.has(x.hook)) return { ok: false, rule: 'E-STRUCT-004', msg: `effects 钩子 ${x.hook} 不在 engine HOOK_IDS 白名单（change_register/add_fact/set_flag/add_obligation/emit_consequence/…）` };
    if (x.params !== undefined && !isPlainObject(x.params)) return { ok: false, rule: 'E-STRUCT-004', msg: 'effects[].params 须为对象' };
  }
  return { ok: true };
}
function deepForbiddenKeys(node, path, errors, opts = {}) {
  if (Array.isArray(node)) { node.forEach((x, i) => deepForbiddenKeys(x, `${path}[${i}]`, errors, opts)); return; }
  if (!isPlainObject(node)) return;
  for (const [k, v] of Object.entries(node)) {
    if (k === 'effects' && opts.allowHookEffects === true) {
      // W5 events/nodes：放行 HOOK_IDS 钩子（字符串数组 / {hook, params} 对象数组或单对象）；其它形态按禁键报 E-QUANT-001；
      // 无论放行与否都继续深扫（params 里的 stability_bonus/tax_bonus/support_score 等仍报 E-QUANT-001/002）。
      const verdict = hookEffectsVerdict(v);
      if (!verdict.ok) errors.push(issue(verdict.rule, `${path}.${k}`, verdict.msg));
      if (v && typeof v === 'object') deepForbiddenKeys(v, `${path}.${k}`, errors, opts);
      continue;
    }
    if (FORBIDDEN_KEYS[k]) errors.push(issue(FORBIDDEN_KEYS[k], `${path}.${k}`, `seat pack 禁用字段 ${k}（内容层不写固定数值效果/支持度/组织度/量表/配额/解锁）`));
    if (v && typeof v === 'object') deepForbiddenKeys(v, `${path}.${k}`, errors, opts);
  }
}

/** 汉字数统计（CJK 统一表意文字 \u4e00-\u9fff；对 pack 全部字符串内容 JSON 序列化后计数）——W6 篇幅报告用，不阻断。 */
export function countHanChars(v) {
  let s;
  try { s = typeof v === 'string' ? v : JSON.stringify(v); } catch { s = ''; }
  const m = String(s).match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

function dedupe(list) {
  const seen = new Set();
  return list.filter((i) => { const k = `${i.rule_id}|${i.path}|${i.message}`; if (seen.has(k)) return false; seen.add(k); return true; });
}

/**
 * 完整校验 seat pack（seat + dossier + objects + 引用闭合）。
 * @param {any} rawPack {seat, dossier, objects?, eraContext?}
 * @param {{seatId?:string, canonical?:object, libTraditions?:object|any[], libFormation?:object|any[]}} [opts]
 *   libTraditions/libFormation：共享库（id→对象 的映射或数组；缺省为空）。Node 运行时由 lib 注册表传入；UI 用静态导入的库传入。
 * @returns {{ok:boolean, seatId:string|null, entryYear:number|null, bandId:string|null, errors:object[], warnings:object[], counts:object, ids:object, reports:object[], normalized:object, hasObjects:boolean}}
 */
export function validateSeatPack(rawPack, opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const pack = isPlainObject(rawPack) ? rawPack : {};
  const errors = []; const warnings = [];
  if (!isPlainObject(pack)) {
    errors.push(issue('E-PACK-040', '$', 'seat pack 须为 { seat, dossier, objects? } 对象'));
    return { ok: false, seatId: null, entryYear: null, bandId: null, errors, warnings, counts: {}, ids: {}, reports: [], normalized: null, hasObjects: false };
  }
  const seat = pack.seat; const dossier = pack.dossier;
  const seatId = (isPlainObject(seat) && isStr(seat.id)) ? seat.id : (opts.seatId || null);
  // W7：20c 扩展席（seat.20c.* / seat.extension:'20c' / opts.extension:'20c'）→ 按扩展 manifest 校验；主盘路径不变
  const extDetected = opts.extension === '20c'
    || (isPlainObject(seat) && seat.extension === '20c')
    || (isStr(seatId) && seatId.startsWith('seat.20c.'))
    || (isPlainObject(seat) && isStr(seat.id) && seat.id.startsWith('seat.20c.'));
  const ext = extDetected ? '20c' : undefined;
  const extSpec = ext ? (EXT20_SEATS_BY_ID[seatId] || null) : null;
  // 1) seat + dossier（W1 接口：schema + canonical 一致性；20c 扩展席按扩展 manifest）
  const base = validateSeatPackage(seat, dossier, ext ? { canonical: canon, extension: '20c', extensionSeat: extSpec } : { canonical: canon });
  for (const e of base.errors) errors.push(e);
  for (const w of base.warnings) warnings.push(w);
  if (opts.seatId && isPlainObject(seat) && isStr(seat.id) && seat.id !== opts.seatId) {
    errors.push(issue('E-PACK-041', '$.seat.id', `seat.id=${seat.id} 与请求/文件登记的 ${opts.seatId} 不一致`));
  }
  if (opts.expectedEntryYear !== undefined && opts.expectedEntryYear !== null && isPlainObject(seat) && seat.entry_year !== opts.expectedEntryYear) {
    errors.push(issue('E-PACK-036', '$.seat.entry_year', `该 seat pack 仅覆盖入局年 ${seat.entry_year}，请求的 entryYear=${opts.expectedEntryYear}（该年变体未落盘/未登记；W10 变体见 packs/variants/seat.<slug>@<year>.js）`));
  }
  // W10：多年入局年变体路径（opts.variant === true | {year, seatId, baseYear}）——在 base 校验之上追加变体专属规则；
  //   base 路径（未传 variant）完全不变；20c 扩展（ext）不走变体。
  const variantOpt = (opts.variant === true || opts.variant === 'w10') ? {} : (isPlainObject(opts.variant) ? opts.variant : null);
  if (variantOpt) {
    const vSeat = isPlainObject(seat) ? seat : {};
    const vYear = typeof vSeat.entry_year === 'number' ? vSeat.entry_year : null;
    const vId = isStr(vSeat.id) ? vSeat.id : null;
    const vSpec = vId !== null && vYear !== null ? getVariantSpec(vId, vYear) : null;
    const wantYear = typeof variantOpt.year === 'number' ? variantOpt.year : null;
    if (ext || vSeat.extension === '20c' || (vId && vId.startsWith('seat.20c.'))) {
      errors.push(issue('E-PACK-V06', '$.seat.extension', 'W10 多年入局年变体仅用于 canonical 120 席；20c 扩展席不走变体（请用 extension/20c/seats/ 的 20c 席与 X 期）'));
    }
    if (!vSpec) {
      errors.push(issue('E-PACK-V01', '$.seat', `变体未在 W10 manifest 登记：seat.id=${JSON.stringify(vId)} entry_year=${JSON.stringify(vYear)}（合法变体见 packs/variants/manifest.js VARIANT_SPECS；文件命名 seat.<slug>@<entryYear>.js，36 个）`));
    } else {
      if (wantYear !== null && vYear !== wantYear) errors.push(issue('E-PACK-V02', '$.seat.entry_year', `变体年与期望不一致：spec=${wantYear}，seat.entry_year=${vYear}`));
      if (isStr(variantOpt.seatId) && vId !== variantOpt.seatId) errors.push(issue('E-PACK-V02', '$.seat.id', `变体 seat.id=${vId} 与期望 ${variantOpt.seatId} 不一致`));
    }
    if (vYear !== null) {
      const baseYear = vSpec ? vSpec.baseEntryYear : (typeof variantOpt.baseYear === 'number' ? variantOpt.baseYear : null);
      if (baseYear !== null && vYear === baseYear) errors.push(issue('E-PACK-V02', '$.seat.entry_year', `变体年 ${vYear} 等于 base pack 年 ${baseYear}（base 年由 packs/seats/<seatId>.js 的 base pack 承载，不得重复为变体）`));
      const wantP = entryPeriodForYear(vYear);
      if (vSeat.entry_period !== wantP) errors.push(issue('E-PACK-V03', '$.seat.entry_period', `变体 seat.entry_period 应为 ${wantP}（年 ${vYear} 的 canonical E 期：锚点年 ≤ 年 的最后 E 期 = core entryPeriodForYear；E0 -10000 / E1 -3500 / E2 -1200 / E3 -500 / E4 500 / E5 1000 / E6 1200 / E7 1450 / E8 1750 / E9 1800），实为 ${JSON.stringify(vSeat.entry_period)}`));
      if (vSpec && vSpec.areaEraRef && vSeat.area_era_ref !== vSpec.areaEraRef) errors.push(issue('E-PACK-V04', '$.seat.area_era_ref', `变体 seat.area_era_ref 应为 ${vSpec.areaEraRef}（年 ${vYear} 的 B 档 + 席所属区；= canonical areaId-B档），实为 ${JSON.stringify(vSeat.area_era_ref)}`));
      const srefs = isPlainObject(dossier) && Array.isArray(dossier.seat_refs) ? dossier.seat_refs : null;
      if (!srefs || !isStr(vId) || !srefs.includes(vId)) errors.push(issue('E-PACK-V05', '$.dossier.seat_refs', `变体 dossier.seat_refs 须含 canonical seatId ${JSON.stringify(vId)}（实为 ${JSON.stringify(srefs)}）`));
      if (vSeat.start_year !== vYear) errors.push(issue('E-PACK-V07', '$.seat.start_year', `变体 seat.start_year 应等于变体年 ${vYear}（实为 ${JSON.stringify(vSeat.start_year)}）`));
    }
  }
  // 2) objects 归一化与逐对象校验
  const normalized = normalizeSeatObjects(pack);
  const reports = [];
  const ids = { actors: new Set(), relations: new Set(), institutions: new Set(), venues: new Set(), channels: new Set(), traditions: new Set(), currents: new Set(), programs: new Set(), goalClusters: new Set(), policyTemplates: new Set(), policies: new Set(), obligations: new Set(), outcomes: new Set(), facts: new Set(), events: new Set(), nodes: new Set(), failureConditions: new Set(), networks: new Set(), regions: new Set(), knowledgeItems: new Set(), worldProcesses: new Set(), flows: new Set(), currentCandidates: new Set() };
  for (const u of normalized.unknownKeys) warnings.push(issue('E-PACK-W40', `$.objects.${u}`, `objects 未识别键 ${u}（已忽略；如为 W2 新字段请通知 data-dev）`, 'warning'));
  if (!normalized.hasObjects) {
    warnings.push(issue('E-PACK-W40', '$.objects', 'objects 为空/缺失：仅按 W1 式 seat+dossier 包校验（不做对象引用闭合；W2 试点 seat pack 应带 objects）', 'warning'));
  }
  for (const bad of normalized.badConditions) errors.push(issue('E-STRUCT-005', '$.objects.conditions', `conditions 须为对象映射 {name: boolean|predicate|string}，实为 ${Array.isArray(bad.value) ? 'array' : typeof bad.value}`));
  if (normalized.conditions) {
    for (const [k, v] of Object.entries(normalized.conditions)) {
      if (!isStr(k)) errors.push(issue('E-STRUCT-008', '$.objects.conditions', 'conditions 键须为非空字符串'));
      if (!(typeof v === 'boolean' || typeof v === 'string' || isPlainObject(v))) errors.push(issue('E-STRUCT-005', `$.objects.conditions.${k}`, 'conditions 值须为 boolean / 谓词对象 / 字符串'));
      if (isPlainObject(v)) deepForbiddenKeys(v, `$.objects.conditions.${k}`, errors);
    }
  }
  if (normalized.ruleConfig !== undefined) {
    if (!isPlainObject(normalized.ruleConfig)) errors.push(issue('E-STRUCT-005', '$.objects.ruleConfig', 'ruleConfig 须为对象'));
    else deepForbiddenKeys(normalized.ruleConfig, '$.objects.ruleConfig', errors);
  }
  const counts = {};
  for (const item of normalized.items) {
    const path = `$.objects.${item.key}[${item.index}]`;
    counts[item.out] = (counts[item.out] || 0) + 1;
    let v = { ok: true, errors: [], warnings: [] };
    // W2/W3 已落盘内容包口径：术语只做 provenance/band/year 门控（不要求 registry token 名单）；claims 不做 A/B/C 词表命中；
    // 早档现代范畴（E-ANACHRON-001/006）、预告（008）、量化/配额/解锁禁字段等规则不变。
    const packOpts = { termGate: 'provenance', packProfile: true, ...(ext ? { extension: '20c' } : {}) };
    if (item.type === 'loose_object') {
      // W3 flows / currentCandidates：宽松对象（engine 侧 normalize）；只做基本结构与禁用键深扫。
      if (!isPlainObject(item.obj)) v.errors.push(issue('E-STRUCT-005', `${path}`, `${item.out} 条目须为对象`));
      else {
        // W5/W6 events/nodes/failureConditions：`effects` 允许 engine HOOK_IDS 钩子（对象数组/单对象/字符串数组）；其余宽松对象按原禁键深扫
        deepForbiddenKeys(item.obj, path, v.errors, (item.out === 'events' || item.out === 'nodes' || item.out === 'failureConditions') ? { allowHookEffects: true } : {});
        if (item.out === 'currentCandidates' && !isStr(item.obj.id)) v.errors.push(issue('E-STRUCT-004', `${path}.id`, 'currentCandidate 须有 id（engine 按 id 归一）'));
        if (item.out === 'flows' && !isStr(item.obj.register ?? item.obj.name ?? item.obj.flow_key)) v.errors.push(issue('E-STRUCT-004', `${path}.register`, 'flow 规则须有 register（或 name/flow_key）'));
        const DEF_OUT_LABEL = { events: '事件定义 event', nodes: '重要节点定义 node', failureConditions: '自动失败/崩解定义 failureCondition' };
        if (DEF_OUT_LABEL[item.out]) {
          if (!isStr(item.obj.id)) v.errors.push(issue('E-STRUCT-004', `${path}.id`, `${DEF_OUT_LABEL[item.out]} 须有 id（字符串；engine 按 id 归一；其余字段语义由 engine 定）`));
          else if (ids[item.out] && ids[item.out].has(item.obj.id)) v.errors.push(issue('E-STRUCT-004', `${path}.id`, `${DEF_OUT_LABEL[item.out]} id 重复：${item.obj.id}`));
        }
      }
    } else if (item.type === 'network') v = validateContent(item.obj, packOpts); // auto-detect edge/node
    else v = validateContent(item.obj, { type: item.type, ...packOpts });
    const errs = v.errors.map((e) => ({ ...e, path: `${path}${e.path === '$' ? '' : e.path.replace(/^\$/, '')}`, object: item.id || item.type }));
    const warns = (v.warnings || []).map((e) => ({ ...e, path: `${path}${e.path === '$' ? '' : e.path.replace(/^\$/, '')}`, object: item.id || item.type }));
    errors.push(...errs); warnings.push(...warns);
    reports.push({ key: item.key, out: item.out, index: item.index, id: item.id, type: item.type, ok: (v.errors || []).length === 0, errors: errs, warnings: warns });
    if (item.id && ids[item.out]) ids[item.out].add(String(item.id));
    // fact_key 兼容：facts 也可用 fact_key 作 id（objectId 已处理 id??fact_key => fact_key? 否：id??fact_key 仅两者；fact_key 单独时取 fact_key）
    if (item.out === 'facts' && !item.id && isStr(item.obj?.fact_key)) ids.facts.add(item.obj.fact_key);
  }
  const hasObjects = normalized.hasObjects;
  // 3) 引用闭合（仅当 objects 非空；W1 式空包跳过）
  if (hasObjects) {
    const libTrads = idMapFrom(opts.libTraditions || {});
    const libForms = idMapFrom(opts.libFormation || {});
    const libTradIds = new Set(Object.keys(libTrads));
    const libFormIds = new Set(Object.keys(libForms));
    for (const id of ids.traditions) if (libTradIds.has(id)) warnings.push(issue('E-PACK-W44', '$.objects.traditions', `traditions 同时存在于 pack 与共享库：${id}（pack 自带优先）`, 'warning'));
    const tradSet = new Set([...ids.traditions, ...libTradIds]);
    const clauseAndTemplate = new Set([...ids.policies, ...ids.policyTemplates]);
    const need = (refs, set, path, label, rule = 'E-PACK-043') => {
      for (const r of arr(refs)) {
        if (!isStr(r)) continue;
        if (!set.has(r)) errors.push(issue(rule, path, `${label} 未解析：${r}`));
      }
    };
    const needObj = (refs, set, path, label, rule = 'E-PACK-043') => {
      for (const r of arr(refs)) {
        const id = typeof r === 'string' ? r : (isPlainObject(r) ? (r.id ?? r.ref ?? r.program_id ?? null) : null);
        if (isStr(id) && !set.has(id)) errors.push(issue(rule, path, `${label} 未解析：${id}`));
      }
    };
    const terms = TERM_REGISTRY;
    const needTerms = (refs, path, label) => {
      for (const r of arr(refs)) if (isStr(r) && !terms[r]) warnings.push(issue('E-PACK-W43', path, `${label} 术语 ${r} 不在 W0 术语注册表（仅 warning；W3+ 可扩充注册表）`, 'warning'));
    };
    const checkExecutor = (obj, path) => {
      const ex = obj && isPlainObject(obj.execution) ? obj.execution : (obj && isPlainObject(obj.parameters) && isPlainObject(obj.parameters.execution) ? obj.parameters.execution : null);
      if (!ex || ex.executor === undefined) return;
      for (const exId of arr(ex.executor)) {
        if (isStr(exId) && !ids.actors.has(exId)) errors.push(issue('E-PACK-045', `${path}.execution.executor`, `execution.executor 未解析（须为 pack 内 actor id）：${exId}`));
      }
    };
    // 3.1 seat
    if (isPlainObject(seat)) {
      need(seat.initial_current_refs, ids.currents, '$.seat.initial_current_refs', 'initial_current_refs');
      need(seat.initial_goal_cluster_refs, ids.goalClusters, '$.seat.initial_goal_cluster_refs', 'initial_goal_cluster_refs');
      need(seat.actor_refs, ids.actors, '$.seat.actor_refs', 'seat.actor_refs');
      need(seat.in_force_policies, clauseAndTemplate, '$.seat.in_force_policies', 'in_force_policies（须为 pack 内 clause/policy id）');
    }
    // 3.2 dossier
    if (isPlainObject(dossier)) {
      need(dossier.actor_refs, ids.actors, '$.dossier.actor_refs', 'dossier.actor_refs');
      need(dossier.relation_instances, ids.relations, '$.dossier.relation_instances', 'dossier.relation_instances');
      need(dossier.institution_refs, ids.institutions, '$.dossier.institution_refs', 'dossier.institution_refs');
      need(dossier.tradition_refs, tradSet, '$.dossier.tradition_refs', 'dossier.tradition_refs（pack 或共享库）');
      needObj(dossier.production_facts, ids.facts, '$.dossier.production_facts', 'dossier.production_facts（须为 pack 内 fact id）');
      for (const [i, cy] of arr(dossier.currents_by_era).entries()) {
        const ref = isPlainObject(cy) ? (cy.current_ref ?? cy.currentRef) : cy;
        if (isStr(ref) && !ids.currents.has(ref)) errors.push(issue('E-PACK-043', `$.dossier.currents_by_era[${i}].current_ref`, `currents_by_era 引用未解析：${ref}`));
      }
      need(dossier.seat_refs, new Set(seatId ? [seatId] : []), '$.dossier.seat_refs', 'dossier.seat_refs（W2 单席包只应含本 seat id）');
    }
    // 3.3 objects
    for (const item of normalized.items) {
      const o = item.obj; if (!isPlainObject(o)) continue;
      const path = `$.objects.${item.key}[${item.index}]`;
      if (item.out === 'tradition') {
        need(o.linked_currents, ids.currents, `${path}.linked_currents`, 'tradition.linked_currents');
        needTerms(o.concepts, `${path}.concepts`, 'tradition.concepts');
      } else if (item.out === 'currents') {
        need(o.derived_from?.tradition_refs, tradSet, `${path}.derived_from.tradition_refs`, 'current.tradition_refs（pack 或共享库）');
        need(o.linked_traditions, tradSet, `${path}.linked_traditions`, 'current.linked_traditions（pack 或共享库）');
        needTerms(o.derived_from?.concept_refs, `${path}.derived_from.concept_refs`, 'current.concept_refs');
        if (isStr(o.derived_from?.formation_schema_ref) && o.derived_from.formation_schema_ref) {
          if (libFormIds.size > 0 && !libFormIds.has(o.derived_from.formation_schema_ref)) errors.push(issue('E-PACK-043', `${path}.derived_from.formation_schema_ref`, `formation_schema_ref 未解析（共享库 formation）：${o.derived_from.formation_schema_ref}`));
          else if (libFormIds.size === 0) warnings.push(issue('E-PACK-W45', `${path}.derived_from.formation_schema_ref`, `共享库 formation 为空，暂无法解析 formation_schema_ref=${o.derived_from.formation_schema_ref}（W2 warning）`, 'warning'));
        }
        if (isStr(o.context?.seat) && o.context.seat) {
          const okSeat = o.context.seat === seatId || (canon.SEATS || []).some((s) => s.id === o.context.seat);
          if (!okSeat) errors.push(issue('E-PACK-043', `${path}.context.seat`, `current.context.seat 未解析：${o.context.seat}`));
        }
      } else if (item.out === 'programs') {
        need(o.source_current_refs, ids.currents, `${path}.source_current_refs`, 'program.source_current_refs');
        need(o.tradition_refs, tradSet, `${path}.tradition_refs`, 'program.tradition_refs（pack 或共享库）');
        need(o.parent_refs, ids.programs, `${path}.parent_refs`, 'program.parent_refs');
        need(o.split_refs, ids.programs, `${path}.split_refs`, 'program.split_refs');
        need(o.merge_refs, ids.programs, `${path}.merge_refs`, 'program.merge_refs');
        needTerms(o.concept_refs, `${path}.concept_refs`, 'program.concept_refs');
        need(o.relations_to_RGP?.R, ids.relations, `${path}.relations_to_RGP.R`, 'program.relations_to_RGP.R', 'E-PACK-W42');
        need(o.relations_to_RGP?.G, ids.goalClusters, `${path}.relations_to_RGP.G`, 'program.relations_to_RGP.G', 'E-PACK-W42');
        need(o.relations_to_RGP?.P, clauseAndTemplate, `${path}.relations_to_RGP.P`, 'program.relations_to_RGP.P', 'E-PACK-W42');
        checkExecutor(o, path);
      } else if (item.out === 'goalClusters') {
        const claims = [];
        if (Array.isArray(o.claims) && o.claims.length) o.claims.forEach((cl, i) => claims.push([`${path}.claims[${i}]`, cl]));
        else claims.push([path, o]);
        if (isPlainObject(o.goal_claim)) claims.push([`${path}.goal_claim`, o.goal_claim]);
        for (const [p, cl] of claims) {
          if (!isPlainObject(cl)) continue;
          const g = isPlainObject(cl.genealogy) ? cl.genealogy : null;
          if (!g) { errors.push(issue('E-PROGRAM-001', `${p}.genealogy`, 'goal claim 缺 genealogy（program_refs[] 必填）')); continue; }
          const prefs = arr(g.program_refs);
          if (prefs.length === 0) errors.push(issue('E-PROGRAM-001', `${p}.genealogy.program_refs`, 'goal claim 的 genealogy.program_refs[] 必填且非空'));
          need(prefs, ids.programs, `${p}.genealogy.program_refs`, 'goal genealogy.program_refs');
          need(g.current_refs, ids.currents, `${p}.genealogy.current_refs`, 'goal genealogy.current_refs');
          need(g.tradition_refs, tradSet, `${p}.genealogy.tradition_refs`, 'goal genealogy.tradition_refs（pack 或共享库）');
        }
      } else if (item.out === 'policyTemplates') {
        need(o.program_refs, ids.programs, `${path}.program_refs`, 'policy.program_refs');
        if (o.program_ref !== undefined) needObj(o.program_ref, ids.programs, `${path}.program_ref`, 'policy.program_ref');
        checkExecutor(o, path);
        need(o.consequence_refs, ids.outcomes, `${path}.consequence_refs`, 'policy.consequence_refs');
      } else if (item.out === 'policies') {
        const pref = o.policyRef ?? o.policy_ref ?? o.templateRef ?? o.template_ref ?? null;
        if (isStr(pref)) need([pref], ids.policyTemplates, `${path}.policyRef`, 'clause.policyRef（须为 pack 内 policyTemplate id）');
        need(o.program_refs, ids.programs, `${path}.program_refs`, 'clause.program_refs');
        if (o.program_ref !== undefined) needObj(o.program_ref, ids.programs, `${path}.program_ref`, 'clause.program_ref');
        checkExecutor(o, path);
        need(o.consequence_refs, ids.outcomes, `${path}.consequence_refs`, 'clause.consequence_refs');
      } else if (item.out === 'obligations') {
        if (isStr(o.instance)) need([o.instance], ids.relations, `${path}.instance`, 'obligation.instance（须为 pack 内 relation id）');
        if (isStr(o.relationId)) need([o.relationId], ids.relations, `${path}.relationId`, 'obligation.relationId');
        checkExecutor(o, path);
        need(o.consequence_refs, ids.outcomes, `${path}.consequence_refs`, 'obligation.consequence_refs');
      } else if (item.out === 'events') {
        need(o.consequence_refs, ids.outcomes, `${path}.consequence_refs`, 'event.consequence_refs');
      }
    }
    // evidence_refs 内若为 outcome id 之外不检查（自由 evidence 文本/对象）
  }
  // 4) W4：入口可提且带 execution 的 policyTemplate（data 侧静态启发式报告；engine/内容复核做硬验）
  //    - hasExecution：template.execution（或 parameters.execution）有 executor（∈pack actors）、flows≥1 且每条有 unit 字符串
  //    - staticallyBlocked：conditions / applies_if.facts 中在 pack conditions 映射里为 false 的键
  //    - unverifiedConditions：未在 pack conditions 映射登记的条件键（engine 严格解析时通常判未满足 → 不算“入口可提”的硬证据）
  //    - yearBlocked：applies_if.years 不含入口年；alreadyInForce：在行 clause 的 policyRef/templateRef 已指向该模板（engine 视为已在行）
  //    - eligible（严格静态）：hasExecution && 无静态阻断 && 无未登记条件 && 未年阻断 && 未已在行
  //    - candidates（乐观）：hasExecution && 无静态阻断 && 未年阻断（可能含未登记条件/已在行；仅供 engine 硬验）
  const entryYearNum = isPlainObject(seat) && typeof seat.entry_year === 'number' ? seat.entry_year : null;
  const condMap = normalized.conditions || {};
  const templateItems = normalized.items.filter((it) => it.out === 'policyTemplates' && it.type === 'policy');
  const inForceTemplateRefs = new Set();
  for (const it of normalized.items) {
    if (it.out !== 'policies') continue;
    const o = isPlainObject(it.obj) ? it.obj : {};
    for (const k of ['policyRef', 'policy_ref', 'templateRef', 'template_ref', 'policyTemplateRef']) if (isStr(o[k])) inForceTemplateRefs.add(o[k]);
  }
  const entryPolicyDetails = [];
  for (const it of templateItems) {
    const o = isPlainObject(it.obj) ? it.obj : {};
    const ex = isPlainObject(o.execution) ? o.execution : (isPlainObject(o.parameters) && isPlainObject(o.parameters.execution) ? o.parameters.execution : null);
    const execIds = ex ? arr(ex.executor).filter(isStr) : [];
    const hasExecutor = execIds.length > 0 && execIds.every((x) => ids.actors.has(x));
    const flows = ex && Array.isArray(ex.flows) ? ex.flows : [];
    const flowsOk = flows.length >= 1 && flows.every((f) => f && typeof f.unit === 'string' && f.unit.trim() !== '');
    const hasExecution = !!ex && hasExecutor && flowsOk;
    const reqFacts = [...arr(o.conditions).filter(isStr), ...arr(o.applies_if && o.applies_if.facts).filter(isStr)];
    const staticallyBlocked = reqFacts.filter((k) => Object.prototype.hasOwnProperty.call(condMap, k) && !condMap[k]);
    const unverifiedConditions = reqFacts.filter((k) => !Object.prototype.hasOwnProperty.call(condMap, k));
    const years = o.applies_if && Array.isArray(o.applies_if.years) ? o.applies_if.years.filter((y) => typeof y === 'number') : [];
    const yearBlocked = years.length > 0 && entryYearNum !== null && !years.includes(entryYearNum);
    const hasConsequence = !!(ex && (ex.consequence || ex.consequenceOnExecute || ex.consequenceOnExpire || ex.distortion));
    const tplId = it.id || objectId('policyTemplates', o) || `policyTemplates[${it.index}]`;
    const alreadyInForce = inForceTemplateRefs.has(tplId) || (isStr(o.id) && inForceTemplateRefs.has(o.id));
    const executionOk = hasExecution && staticallyBlocked.length === 0 && !yearBlocked;
    const eligible = executionOk && unverifiedConditions.length === 0 && !alreadyInForce;
    entryPolicyDetails.push({ id: tplId, hasExecution, hasExecutor, flowsOk, hasConsequence, requiredFacts: reqFacts, staticallyBlocked, unverifiedConditions, unresolvedFacts: unverifiedConditions, yearBlocked, alreadyInForce, executionOk, eligible, engineMustVerify: executionOk });
  }
  const entryPolicy = {
    heuristic: 'data-side static only (executor/flows/unit + pack conditions true/false + applies_if.years + in-force templateRef)；engine listAvailablePolicyProposals 为硬判',
    templateCount: templateItems.length,
    eligible: entryPolicyDetails.filter((d) => d.eligible).map((d) => d.id),
    candidates: entryPolicyDetails.filter((d) => d.executionOk).map((d) => d.id),
    withExecution: entryPolicyDetails.filter((d) => d.hasExecution).map((d) => d.id),
    alreadyInForceTemplates: [...inForceTemplateRefs],
    details: entryPolicyDetails,
  };
  const requireEP = ext ? opts.requireEntryPolicy !== false : opts.requireEntryPolicy === true;
  if (requireEP && entryPolicy.eligible.length === 0) {
    const cands = entryPolicy.candidates;
    warnings.push(issue('E-PACK-W46', '$.objects.policyTemplates', `缺“入口可提且带 execution 的 policyTemplate”（executor∈pack actors、flows≥1 每条带 unit、conditions 须在 objects.conditions 为 true 或省略〔未登记条件 engine 通常判未满足〕、applies_if.years 含入口年、且未被在行 clause 的 policyRef 指向）${cands.length ? `；乐观候选 ${cands.join(', ')} 需补 conditions 真值/解除已在行` : ''}——W4–W7 新席/20c 席要求；data 侧启发式，engine/内容复核硬验`, 'warning'));
  }

  const e = dedupe(errors); const w = dedupe(warnings);
  const idsOut = Object.fromEntries(Object.entries(ids).map(([k, set]) => [k, [...set]]));
  const hanCount = countHanChars(pack);
  return {
    ok: e.length === 0,
    seatId,
    entryYear: isPlainObject(seat) && typeof seat.entry_year === 'number' ? seat.entry_year : null,
    bandId: isPlainObject(seat) && typeof seat.entry_year === 'number' ? bandForYear(seat.entry_year) : null,
    errors: e, warnings: w, counts, ids: idsOut, reports, normalized, hasObjects, entryPolicy, hanCount,
    extension: ext || null,
  };
}

/** 收集 pack 中引用到的共享库 tradition id（bundle 合并用） */
export function collectReferencedTraditionIds(rawPack) {
  const pack = isPlainObject(rawPack) ? rawPack : {};
  const norm = normalizeSeatObjects(pack);
  const out = new Set();
  const add = (refs) => { for (const r of arr(refs)) if (isStr(r)) out.add(r); };
  const d = pack.dossier;
  if (isPlainObject(d)) add(d.tradition_refs);
  for (const it of norm.items) {
    const o = it.obj; if (!isPlainObject(o)) continue;
    if (it.out === 'currents') { add(o.derived_from?.tradition_refs); add(o.linked_traditions); }
    else if (it.out === 'programs') add(o.tradition_refs);
    else if (it.out === 'goalClusters') {
      if (Array.isArray(o.claims)) for (const cl of o.claims) add(cl?.genealogy?.tradition_refs);
      add(o.genealogy?.tradition_refs);
      if (isPlainObject(o.goal_claim)) add(o.goal_claim.genealogy?.tradition_refs);
    } else if (it.out === 'traditions') { /* local ids */ }
  }
  return [...out];
}

/**
 * 构造给 core.initializeFromContent 的 bundle（纯函数；不校验——校验请先调 validateSeatPack）。
 * bundle = { seat, dossier, eraContext?, ...objects 展平：actors, relations, institutions, venues, channels, traditions,
 *            currents, programs, goalClusters, policyTemplates, policies, obligations, outcomes, facts, events, networks,
 *            regions, registers, conditions?, ruleConfig? }；并合并 pack 引用到的共享库 traditions（libTraditions）。
 * W5 追加：`nodes`（非空时）、`eventDefs`/`nodeDefs`（events/nodes 的非空别名，供 engine 事件/节点 v1 读取；
 * pack `objects.events` = engine 事件定义口径，`objects.nodes` = 重要节点定义口径）。
 * @param {any} rawPack
 * @param {{libTraditions?:object|any[], libFormation?:object|any[]}} [opts]
 */
export function buildSeatBundle(rawPack, opts = {}) {
  const pack = isPlainObject(rawPack) ? rawPack : {};
  const norm = normalizeSeatObjects(pack);
  const libTrads = idMapFrom(opts.libTraditions || {});
  const bucket = (out) => norm.items.filter((it) => it.out === out).map((it) => it.obj);
  const localTrads = bucket('traditions');
  const localTradIds = new Set(localTrads.map((t) => t && t.id).filter(isStr));
  const referenced = collectReferencedTraditionIds(pack);
  const traditions = [...localTrads];
  const fromLib = [];
  for (const id of referenced) {
    if (localTradIds.has(id)) continue;
    if (libTrads[id]) { traditions.push(libTrads[id]); fromLib.push(id); }
  }
  const bundle = { seat: pack.seat ?? null, dossier: pack.dossier ?? null };
  // W7：20c 扩展席 bundle 带 extension:'20c'（主盘席无此键，行为不变；engine 据此识别扩展局）
  if (isPlainObject(pack.seat) && (pack.seat.extension === '20c' || (isStr(pack.seat.id) && pack.seat.id.startsWith('seat.20c.')))) bundle.extension = '20c';
  if (pack.eraContext !== undefined) bundle.eraContext = pack.eraContext;
  bundle.actors = bucket('actors');
  bundle.relations = bucket('relations');
  bundle.institutions = bucket('institutions');
  bundle.venues = bucket('venues');
  bundle.channels = bucket('channels');
  bundle.traditions = traditions;
  bundle.currents = bucket('currents');
  bundle.programs = bucket('programs');
  bundle.goalClusters = bucket('goalClusters');
  bundle.policyTemplates = bucket('policyTemplates');
  bundle.policies = bucket('policies');
  bundle.obligations = bucket('obligations');
  bundle.outcomes = bucket('outcomes');
  bundle.facts = bucket('facts');
  bundle.events = bucket('events');
  // W5：events/nodes 透传（events 沿用 bundle.events 数组；nodes 仅非空时输出；另给 eventDefs/nodeDefs 同内容别名，engine 任选其一读取）
  const eventDefs = bundle.events;
  if (eventDefs.length) bundle.eventDefs = eventDefs;
  const nodes = bucket('nodes');
  if (nodes.length) { bundle.nodes = nodes; bundle.nodeDefs = nodes; }
  // W6：内容驱动的自动失败/崩解定义（非空时输出；engine 读 bundle.failureConditions/failureDefs → state.failureConditions）
  const failureConditions = bucket('failureConditions');
  if (failureConditions.length) { bundle.failureConditions = failureConditions; bundle.failureDefs = failureConditions; }
  bundle.networks = bucket('networks');
  bundle.regions = bucket('regions');
  const knowledgeItems = bucket('knowledgeItems');
  if (knowledgeItems.length) bundle.knowledgeItems = knowledgeItems;
  const worldProcesses = bucket('worldProcesses');
  if (worldProcesses.length) bundle.worldProcesses = worldProcesses;
  const registers = bucket('registers');
  if (registers.length) bundle.registers = registers;
  // W3：engine 年度 flow 规则与 phi 候选（仅非空时进 bundle；engine 读 flows/currentCandidates）
  const flows = bucket('flows');
  if (flows.length) bundle.flows = flows;
  const currentCandidates = bucket('currentCandidates');
  if (currentCandidates.length) bundle.currentCandidates = currentCandidates;
  if (norm.conditions !== undefined) bundle.conditions = norm.conditions;
  if (norm.ruleConfig !== undefined) bundle.ruleConfig = norm.ruleConfig;
  return { ok: true, bundle, traditionsFromLib: fromLib, counts: Object.fromEntries(Object.entries(norm.items.reduce((m, it) => { m[it.out] = (m[it.out] || 0) + 1; return m; }, {})).map(([k, v]) => [k, v])) };
}

export default { validateSeatPack, buildSeatBundle, normalizeSeatObjects, collectReferencedTraditionIds, countHanChars, OBJECT_KEYS };
