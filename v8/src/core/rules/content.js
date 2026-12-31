/**
 * 内容初始化（W1）：把 seat content / dossier 内容填进 W0 state 骨架。
 *
 * `initializeFromContent(state, content, options?)`：
 *  - content 可以是：
 *    (a) bundle 对象：{ actors, relations|relationInstances, institutions, venues, channels, traditions, currents,
 *        programs, goals|goalClusters, policyTemplates, policies|clauses, obligations, outcomes, facts|productionFacts,
 *        registers, regions, events, networks, dossiers|dossier, conditions, ruleConfig, ... }；
 *    (b) 内容对象数组（按 `type|kind` 或 id 前缀分派：'actor.' 'relation.' 'institution.' 'venue.' 'channel.'
 *        'tradition.' 'current.' 'program.' 'goal.' 'policy.' 'fact.' 'event.' 'outcome.' 'dossier.' 等）；
 *    (c) data 层 loader 的返回值（{ok, status, seat, dossier, areaPack, cell, bundle, errors, missingRefs, ...}）：
 *        ok:false 时只记日志、不改 state、不启用规则；ok:true 时与 bundle 同等处理。
 *    `content.content` 或 `content.bundle`（data runtime.loadSeatContent 的载荷）内嵌 bundle 也会解包。
 *  - 被引用的 dossier refs（actor_refs/relation_instances/institution_refs/tradition_refs/production_facts/
 *    currents_by_era[].current_ref）若指向未加载对象，只记 warning（不造内容）。
 *  - 没有可识别内容（空对象）→ 返回 {ok:false, reason:'empty_content'}，state 保持 W0 行为（不启用规则）。
 *  - 成功 → 默认 enableRules(state)（state.rules.enabled=true，W1 execution/periodSettlement 生效）；
 *    options.autoEnable === false 可跳过。
 *  - 返回 {ok, counts, warnings, enabled, dossierIds}；同时写 state.meta.content 与 state.log(kind:'initialize_content')。
 *
 * 不修改 canonical / data 层文件；不 import data 层（避免打包/循环依赖）。与 data loader 的接线：
 *   setContentLoader(async ({seatId, entryYear}) => runtime.loadSeatContent(seatId, entryYear))
 *   createGameAsync({ seatId, content: 'auto' }) 或 createGameAsync({ seatId, content: () => loader(...) })
 */

import { CoreError } from '../errors.js';
import { ensureRules } from './config.js';
import { normalizeCurrentRecord, normalizeCurrentStatus, canGenerateCurrent } from './currents.js';
import { enableRules } from './engine.js';
import { normalizeFlowRule } from './flow.js';
import { isInForcePolicy } from './policy.js';

const GOAL_STATE_MAP = Object.freeze({
  未检验: 'untested',
  部分兑现: 'partially_fulfilled',
  已兑现: 'fulfilled',
  兑现: 'fulfilled',
  实现: 'fulfilled',
  失信: 'broken',
  被重新解释: 'reinterpreted',
  被夺: 'captured',
});
const GOAL_STATES = ['untested', 'partially_fulfilled', 'fulfilled', 'broken', 'reinterpreted', 'captured'];

/** @param {any} v */
export function normalizeGoalTestState(v) {
  if (typeof v !== 'string') return 'untested';
  const t = v.trim();
  if (GOAL_STATES.includes(t)) return t;
  return GOAL_STATE_MAP[t] ?? 'untested';
}

const arr = (v) => (v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]);

const PREFIX_KINDS = [
  ['tradition.', 'traditions'],
  ['current.', 'currents'],
  ['program.', 'programs'],
  ['goal_cluster.', 'goals'],
  ['goal.', 'goals'],
  ['policy.', 'policyTemplates'],
  ['relation.', 'relations'],
  ['actor.', 'actors'],
  ['institution.', 'institutions'],
  ['venue.', 'venues'],
  ['channel.', 'channels'],
  ['event.', 'events'],
  ['outcome.', 'outcomes'],
  ['consequence.', 'outcomes'],
  ['fact.', 'facts'],
  ['production_fact.', 'facts'],
  ['dossier.', 'dossiers'],
  ['region.', 'regions'],
  ['region_cell.', 'regions'],
  ['network.', 'networks'],
  ['net.', 'networks'],
];

const TYPE_KIND_MAP = Object.freeze({
  tradition: 'traditions',
  current_idea: 'currents',
  current: 'currents',
  program: 'programs',
  goal_cluster: 'goals',
  goal: 'goals',
  goal_claim: 'goals',
  policy: 'policyTemplates',
  policy_template: 'policyTemplates',
  relation_instance: 'relations',
  relation: 'relations',
  actor: 'actors',
  institution: 'institutions',
  venue: 'venues',
  channel: 'channels',
  event: 'events',
  outcome: 'outcomes',
  consequence: 'outcomes',
  production_fact: 'facts',
  fact: 'facts',
  dossier: 'dossiers',
  region_cell: 'regions',
  region_unit: 'regions',
  network_edge: 'networks',
  network: 'networks',
});

/** 显式 bundle 键 → 内部 kind（值为对象/数组/映射均可）。 */
const KEY_KINDS = Object.freeze({
  actors: 'actors',
  relations: 'relations',
  relationInstances: 'relations',
  relation_instances: 'relations',
  institutions: 'institutions',
  venues: 'venues',
  channels: 'channels',
  traditions: 'traditions',
  currents: 'currents',
  current_ideas: 'currents',
  programs: 'programs',
  goals: 'goals',
  goalClusters: 'goals',
  goal_clusters: 'goals',
  goalClaims: 'goals',
  goal_claims: 'goals',
  clauses: 'clauses',
  policy_clauses: 'clauses',
  in_force_policies: 'clauses',
  flows: 'flows',
  flowRules: 'flows',
  flow_rules: 'flows',
  annualFlows: 'flows',
  annual_flows: 'flows',
  currentCandidates: 'currentCandidates',
  current_candidates: 'currentCandidates',
  currentTemplates: 'currentCandidates',
  current_templates: 'currentCandidates',
  potentialCurrents: 'currentCandidates',
  obligations: 'obligations',
  outcomes: 'outcomes',
  consequences: 'outcomes',
  facts: 'facts',
  productionFacts: 'facts',
  production_facts: 'facts',
  regions: 'regions',
  regionCells: 'regions',
  region_cells: 'regions',
  networks: 'networks',
  dossiers: 'dossiers',
});

/** W5：事件定义形状判定（有 trigger/options/defaultOutcome/windowYears/cooldownYears/once… 之一 → 定义；旧式实例 {id,templateRef,year} 仍进 state.events）。 */
const EVENT_DEF_KEYS = ['trigger', 'appears_if', 'conditions', 'options', 'defaultOutcome', 'default_outcome', 'defaultEvolution', 'default_evolution', 'windowYears', 'window_years', 'cooldownYears', 'cooldown_years', 'once', 'repeatable', 'precursor', 'precursors', 'portent', 'portents', 'severity', 'importance', 'ignorable', 'probability', 'chance'];
/** W5：节点定义形状判定（trigger/steps/deadlineYears/aftermath… → 定义；否则进 state.nodes）。 */
const NODE_DEF_KEYS = ['trigger', 'appears_if', 'conditions', 'steps', 'deadlineYears', 'deadline_years', 'precursorYears', 'precursor_years', 'windowYears', 'window_years', 'precursor', 'precursors', 'portent', 'portents', 'aftermath', 'defaultOutcome', 'probability', 'chance', 'once', 'repeatable', 'cooldownYears', 'cooldown_years', 'severity', 'ignorable'];
/** @param {any} o */
export function isEventDefLike(o) {
  return !!o && typeof o === 'object' && !Array.isArray(o) && EVENT_DEF_KEYS.some((k) => o[k] !== undefined);
}
/** @param {any} o */
export function isNodeDefLike(o) {
  return !!o && typeof o === 'object' && !Array.isArray(o) && NODE_DEF_KEYS.some((k) => o[k] !== undefined);
}

const SHELL_KEYS = ['seat', 'dossier', 'dossiers', 'areaPack', 'cell', 'eraContext', 'ok', 'status', 'errors', 'missingRefs', 'reason', 'seed', 'worldMode', 'entryYear'];

/** 对象数组项 → 内部 kind。 */
export function detectContentKind(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  const t = obj.type ?? obj.kind ?? obj.objectType ?? obj.object_type;
  if (typeof t === 'string' && TYPE_KIND_MAP[t]) return TYPE_KIND_MAP[t];
  if (obj.program_id) return 'programs';
  if (obj.genealogy && (obj.statement || obj.promise)) return 'goals';
  if (obj.clauseId || obj.policyRef) return 'clauses';
  if (obj.fact_key) return 'facts';
  const id = obj.id ?? obj.program_id ?? obj.fact_key ?? obj.obligationId;
  if (typeof id === 'string') {
    for (const [prefix, kind] of PREFIX_KINDS) {
      if (id.startsWith(prefix)) {
        // policy. 且有 in_force 标记 → 在行条款；否则 policy. 是模板
        if (kind === 'policyTemplates' && (obj.inForce === true || obj.status === 'in_force')) return 'clauses';
        return kind;
      }
    }
  }
  if (obj.obligationId || (obj.instance !== undefined && obj.type !== undefined && obj.terms !== undefined)) return 'obligations';
  return null;
}

function isSingleObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v) && (v.id !== undefined || v.program_id !== undefined || v.fact_key !== undefined || v.statement !== undefined || v.clauseId !== undefined || v.obligationId !== undefined || v.goalId !== undefined);
}

/** 数组 / 对象映射 / 单对象 → 列表。 */
function toList(v) {
  if (v === undefined || v === null) return [];
  if (Array.isArray(v)) return v;
  if (typeof v !== 'object') return [];
  if (isSingleObject(v)) return [v];
  return Object.values(v).filter((x) => x && typeof x === 'object');
}

/** 归一化一条 goal_claim（id、genealogy、test_state 等）。 */
function normalizeClaim(g, clusterId, state, index = 0) {
  const gen = g.genealogy && typeof g.genealogy === 'object' ? g.genealogy : {};
  const goalId = typeof g.goalId === 'string' && g.goalId ? g.goalId : typeof g.id === 'string' && g.id ? g.id : `goal.${clusterId}.${index}`;
  /** @type {any} */
  const claim = {
    goalId,
    clusterId,
    statement: typeof g.statement === 'string' ? g.statement : g.promise ?? goalId,
    genealogy: {
      program_refs: arr(gen.program_refs),
      current_refs: arr(gen.current_refs),
      tradition_refs: arr(gen.tradition_refs),
      coalition_interests: arr(gen.coalition_interests ?? gen.interests),
      external_pressures: arr(gen.external_pressures),
      path_dependencies: arr(gen.path_dependencies),
    },
    supporters: arr(g.supporters),
    payers: arr(g.payers),
    opponents: arr(g.opponents),
    promise: g.promise ?? null,
    criteria: arr(g.criteria),
    horizon: g.horizon ?? null,
    tensions: arr(g.tensions),
    test_state: normalizeGoalTestState(g.test_state),
    reinterpretation_options: arr(g.reinterpretation_options),
    deviation_cost: g.deviation_cost ?? {},
    evidence: arr(g.evidence ?? g.evidence_refs),
    addedYear: state.currentYear,
  };
  if (gen.dependencies !== undefined) claim.genealogy.dependencies = arr(gen.dependencies);
  if (gen.historical_commitments !== undefined) claim.genealogy.historical_commitments = arr(gen.historical_commitments);
  if (Array.isArray(g.interpretations)) claim.interpretations = [...g.interpretations];
  if (Array.isArray(g.deviations)) claim.deviations = [...g.deviations];
  return claim;
}

/** 领域量名称规范化：去掉常见前缀 'register.'/'reg.'。 */
function normRegisterName(v) {
  if (typeof v !== 'string' || v.length === 0) return null;
  return v.replace(/^(register|reg)\./i, '');
}
function normRegisterRegion(v) {
  if (typeof v === 'string' && v.length > 0) return v;
  if (v && typeof v === 'object') {
    const inner = v.id ?? v.regionId ?? v.areaId ?? v.name;
    if (typeof inner === 'string' && inner.length > 0) return inner;
  }
  return null;
}

/**
 * 归一化 registers 输入。支持：
 *  - 数组：[{region|regionId|areaId|area?, register?|registerId?|name?|id?, value|amount?, unit?}]
 *  - 映射：{regionId: {registerName: {value, unit}}} 或 {regionId: [{...}]}
 *  - 映射：{registerName: {region?, value, unit}}（键即领域量名）
 *  - 缺 region 时用席位所在区（defaultRegion）；缺 value/unit → warning 跳过（不臆造）。
 */
function collectRegisters(input, warnings, defaultRegion) {
  const out = [];
  const take = (regionRaw, registerRaw, spec) => {
    const region = normRegisterRegion(regionRaw) ?? normRegisterRegion(spec?.region ?? spec?.regionId ?? spec?.areaId) ?? defaultRegion;
    const register = normRegisterName(registerRaw ?? spec?.register ?? spec?.registerId ?? spec?.key ?? spec?.name ?? spec?.id);
    if (!(typeof region === 'string' && region) || !(typeof register === 'string' && register)) {
      warnings.push(`register_invalid:${String(region)}:${String(register)}`);
      return;
    }
    if (!spec || typeof spec !== 'object') {
      warnings.push(`register_invalid:${region}:${register}`);
      return;
    }
    const value = typeof spec.value === 'number' && Number.isFinite(spec.value) ? spec.value : typeof spec.amount === 'number' && Number.isFinite(spec.amount) ? spec.amount : typeof spec.magnitude?.value === 'number' ? spec.magnitude.value : null;
    const unit = typeof spec.unit === 'string' && spec.unit.length > 0 ? spec.unit : typeof spec.magnitude?.unit === 'string' ? spec.magnitude.unit : null;
    if (value === null || !unit) {
      warnings.push(`register_invalid:${region}:${register}`);
      return;
    }
    out.push({ region, register, value, unit });
  };
  if (Array.isArray(input)) {
    for (const x of input) {
      if (x && typeof x === 'object') take(x.region ?? x.regionId ?? x.areaId ?? x.area, x.register ?? x.registerId ?? x.name ?? x.key ?? x.id, x);
    }
  } else if (input && typeof input === 'object') {
    for (const [k, v] of Object.entries(input)) {
      if (Array.isArray(v)) {
        for (const x of v) if (x && typeof x === 'object') take(x.region ?? k, x.register ?? x.registerId ?? x.name ?? x.key ?? x.id, x);
      } else if (v && typeof v === 'object') {
        const looksLikeRegister = (typeof v.value === 'number' || typeof v.amount === 'number') && (typeof v.unit === 'string' || typeof v.magnitude?.unit === 'string');
        if (looksLikeRegister) {
          take(v.region ?? v.regionId ?? v.areaId ?? defaultRegion, k, v); // {registerName: {region?, value, unit}}
        } else {
          for (const [register, spec] of Object.entries(v)) take(k, register, spec); // {region: {register: {value,unit}}}
        }
      }
    }
  }
  return out;
}

/**
 * 内容初始化入口（同步）。见文件头说明。
 * @param {any} state
 * @param {any} content
 * @param {{autoEnable?:boolean, ruleConfig?:any, loaderResult?:boolean}} [options]
 */
export function initializeFromContent(state, content, options = {}) {
  if (!state || typeof state !== 'object' || !state.policies || !state.counters) {
    throw new CoreError('E_CONTENT_INVALID', 'initializeFromContent 需要 createGame 产生的 state');
  }
  if (content === undefined || content === null) throw new CoreError('E_CONTENT_INVALID', 'initializeFromContent 需要 content（对象/数组/bundle）');
  const warnings = [];
  /** @type {any} */
  let raw = content;
  // loader 结果：ok:false → 不初始化
  if (!Array.isArray(raw) && typeof raw === 'object' && (raw.ok === false || raw.__ok === false)) {
    const reason = raw.reason ?? raw.status ?? 'content_unavailable';
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_unavailable', reason });
    return { ok: false, reason, counts: {}, warnings: [], errors: arr(raw.errors), enabled: false, dossierIds: [] };
  }
  // 解包内嵌 bundle
  if (!Array.isArray(raw) && raw && typeof raw === 'object' && raw.content && typeof raw.content === 'object' && !Array.isArray(raw.content)) {
    const hasShell = SHELL_KEYS.some((k) => raw[k] !== undefined);
    const inner = raw.content;
    if (hasShell) {
      raw = { ...raw, ...inner }; // 保留 loader 外壳（seat/dossier/areaPack/cell），并入内层集合
    } else {
      raw = inner;
    }
  }
  // data 层 runtime.loadSeatContent 形状：{ok, status, seat, dossier, eraContext, areaPack, cell, bundle:{seat,dossier,areaPack,cell,...extras}}。
  // bundle 是给 initializeFromContent 的载荷（extras = actors/currents/... 或 objects）；保留 loader 外壳并并入 bundle。
  if (!Array.isArray(raw) && raw && typeof raw === 'object' && raw.bundle && typeof raw.bundle === 'object' && !Array.isArray(raw.bundle)) {
    raw = { ...raw, ...raw.bundle };
  }
  if (raw === null || typeof raw !== 'object') throw new CoreError('E_CONTENT_INVALID', 'content 必须是对象或数组');

  const ruleConfigOverrides = options.ruleConfig ?? raw.ruleConfig ?? raw.rules?.config;
  // 条件表（仅在内容提供时才建，空内容保持 W0 state 形状）
  const condIn = raw.conditions && typeof raw.conditions === 'object' && !Array.isArray(raw.conditions) ? raw.conditions : null;
  const condIn2 = raw.conditionTable && typeof raw.conditionTable === 'object' && !Array.isArray(raw.conditionTable) ? raw.conditionTable : null;
  if (condIn || condIn2) {
    state.conditionTable = state.conditionTable && typeof state.conditionTable === 'object' ? state.conditionTable : {};
    if (condIn) for (const [k, v] of Object.entries(condIn)) state.conditionTable[k] = v;
    if (condIn2) for (const [k, v] of Object.entries(condIn2)) state.conditionTable[k] = v;
  }

  /** @type {Map<string, Map<string, any>>} */
  const pieces = new Map();
  let anon = 0;
  const push = (kind, obj) => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    let m = pieces.get(kind);
    if (!m) {
      m = new Map();
      pieces.set(kind, m);
    }
    const id = obj.id ?? obj.program_id ?? obj.fact_key ?? obj.clauseId ?? obj.obligationId ?? `anon.${kind}.${anon++}`;
    m.set(String(id), obj);
  };
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const kind = detectContentKind(item);
      if (kind) push(kind, item);
      else warnings.push(`unrecognized_item:${item && typeof item === 'object' ? item.id ?? '?' : String(item)}`);
    }
  } else {
    for (const [key, kind] of Object.entries(KEY_KINDS)) {
      if (raw[key] === undefined) continue;
      for (const item of toList(raw[key])) push(kind, item);
    }
    // W5：eventDefs/nodeDefs 优先；`events`/`nodes` 按形状识别（定义 → eventDefs/nodeDefs；旧式实例 → events/nodes）。
    for (const key of ['eventDefs', 'event_defs']) {
      if (raw[key] === undefined) continue;
      for (const item of toList(raw[key])) push('eventDefs', item);
    }
    if (raw.events !== undefined) {
      for (const item of toList(raw.events)) {
        if (!item || typeof item !== 'object') continue;
        if (isEventDefLike(item)) push('eventDefs', item);
        else push('events', item);
      }
    }
    for (const key of ['nodeDefs', 'node_defs']) {
      if (raw[key] === undefined) continue;
      for (const item of toList(raw[key])) push('nodeDefs', item);
    }
    if (raw.nodes !== undefined) {
      for (const item of toList(raw.nodes)) {
        if (!item || typeof item !== 'object') continue;
        if (isNodeDefLike(item)) push('nodeDefs', item);
        else push('nodes', item);
      }
    }
    // W6：自动失败/崩解条件（内容驱动；无定义 → state.failureConditions 不建/空，ending 阶段 no-op）
    for (const key of ['failureConditions', 'failure_conditions', 'failureDefs', 'failures', 'endings', 'collapseConditions', 'collapse_conditions']) {
      if (raw[key] === undefined) continue;
      for (const item of toList(raw[key])) if (item && typeof item === 'object') push('failureConditions', item);
    }
    // policies / policyTemplates：`inForce:true` / `status:'in_force'` / `clauseId` 的进在行条款，其余当模板。
    for (const key of ['policies', 'policyTemplates', 'policy_templates']) {
      if (raw[key] === undefined) continue;
      for (const item of toList(raw[key])) {
        if (isInForcePolicy(item) || item.clauseId || item.policyRef) push('clauses', item);
        else push('policyTemplates', item);
      }
    }
    for (const key of ['dossier', 'eraContext']) {
      const v = raw[key];
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        if (key === 'dossier') push('dossiers', v);
      }
    }
    // 嵌套 objects：既可是内容对象数组，也可是 {actors:[...], relations:[...], ...} 集合映射（seat pack 常见）
    if (raw.objects !== undefined && raw.objects !== null && typeof raw.objects === 'object') {
      if (!Array.isArray(raw.objects)) {
        let matchedCollection = false;
        for (const [k, v] of Object.entries(raw.objects)) {
          if (k === 'conditions' || k === 'conditionTable' || k === 'condition_table') {
            if (v && typeof v === 'object' && !Array.isArray(v)) {
              state.conditionTable = state.conditionTable && typeof state.conditionTable === 'object' ? state.conditionTable : {};
              Object.assign(state.conditionTable, v);
            }
            matchedCollection = true;
            continue;
          }
          if (k === 'registers') {
            raw.registers = raw.registers === undefined ? v : raw.registers; // 交由下方按区域/领域量多形状解析
            matchedCollection = true;
            continue;
          }
          if (k === 'ruleConfig' || k === 'rule_config') {
            if (raw.ruleConfig === undefined) raw.ruleConfig = v;
            matchedCollection = true;
            continue;
          }
          if (k === 'policies' || k === 'policyTemplates' || k === 'policy_templates') {
            for (const item of toList(v)) {
              if (isInForcePolicy(item) || item.clauseId || item.policyRef) push('clauses', item);
              else push('policyTemplates', item);
            }
            matchedCollection = true;
            continue;
          }
          // W5：嵌套 objects 里的 events/nodes/eventDefs/nodeDefs（定义 vs 旧式实例按形状）
          if (k === 'events' || k === 'eventDefs' || k === 'event_defs') {
            for (const item of toList(v)) {
              if (!item || typeof item !== 'object') continue;
              if (k !== 'events') push('eventDefs', item);
              else if (isEventDefLike(item)) push('eventDefs', item);
              else push('events', item);
            }
            matchedCollection = true;
            continue;
          }
          if (k === 'nodes' || k === 'nodeDefs' || k === 'node_defs') {
            for (const item of toList(v)) {
              if (!item || typeof item !== 'object') continue;
              if (k !== 'nodes') push('nodeDefs', item);
              else if (isNodeDefLike(item)) push('nodeDefs', item);
              else push('nodes', item);
            }
            matchedCollection = true;
            continue;
          }
          // W6：嵌套 objects 里的 failureConditions（别名 failures/endings/collapseConditions/failureDefs）
          if (k === 'failureConditions' || k === 'failure_conditions' || k === 'failureDefs' || k === 'failures' || k === 'endings' || k === 'collapseConditions' || k === 'collapse_conditions') {
            for (const item of toList(v)) if (item && typeof item === 'object') push('failureConditions', item);
            matchedCollection = true;
            continue;
          }
          const kind = KEY_KINDS[k];
          if (kind) {
            for (const item of toList(v)) push(kind, item);
            matchedCollection = true;
          }
        }
        if (!matchedCollection && raw.objects.id === undefined) {
          for (const item of toList(raw.objects)) {
            const kind = detectContentKind(item);
            if (kind) push(kind, item);
            else if (item && typeof item === 'object' && item.id) warnings.push(`unrecognized_item:${item.id}`);
          }
        }
      } else {
        for (const item of toList(raw.objects)) {
          const kind = detectContentKind(item);
          if (kind) push(kind, item);
          else if (item && typeof item === 'object' && item.id) warnings.push(`unrecognized_item:${item.id}`);
        }
      }
    }
  }
  const get = (kind) => pieces.get(kind) ?? new Map();

  /** count 统计 */
  const counts = {
    actors: 0,
    relations: 0,
    institutions: 0,
    venues: 0,
    channels: 0,
    traditions: 0,
    currents: 0,
    programs: 0,
    goals: 0,
    policyTemplates: 0,
    clauses: 0,
    obligations: 0,
    outcomes: 0,
    facts: 0,
    registers: 0,
    regions: 0,
    events: 0,
    eventDefs: 0,
    nodes: 0,
    nodeDefs: 0,
    failureConditions: 0,
    networks: 0,
    dossiers: 0,
    flows: 0,
    currentCandidates: 0,
    conditions: state.conditionTable && typeof state.conditionTable === 'object' ? Object.keys(state.conditionTable).length : 0,
  };

  // 1) regions / venues / channels / institutions / actors
  state.regions = state.regions && typeof state.regions === 'object' ? state.regions : {};
  for (const [id, r] of get('regions')) {
    state.regions[id] = { ...r, id };
    counts.regions += 1;
  }
  for (const [id, v] of get('venues')) {
    state.venues[id] = { ...v, id };
    counts.venues += 1;
  }
  for (const [id, v] of get('channels')) {
    state.channels[id] = { ...v, id, status: v.status ?? 'active' };
    counts.channels += 1;
  }
  for (const [id, v] of get('institutions')) {
    state.institutions[id] = { ...v, id, type: v.type ?? null, status: v.status ?? 'active' };
    counts.institutions += 1;
  }
  for (const [id, v] of get('actors')) {
    state.actors[id] = { ...v, id, name: v.name ?? id, position: v.position && typeof v.position === 'object' ? v.position : {}, status: v.status ?? 'active' };
    counts.actors += 1;
  }
  // 2) relations（保留原始字段；补 regionId/type/fields/terms 供谓词/结算用）
  for (const [id, r] of get('relations')) {
    state.relations[id] = {
      ...r,
      id,
      regionId: r.regionId ?? r.region_id ?? state.seat.areaId,
      type: r.type ?? r.relationType ?? null,
      fields: r.fields && typeof r.fields === 'object' ? r.fields : {},
      terms: r.terms ?? [],
    };
    counts.relations += 1;
  }
  // 3) facts（production_fact 与普通事实）
  for (const [id, f] of get('facts')) {
    const key = f.fact_key ?? f.id ?? id;
    state.facts[key] = {
      ...f,
      fact_key: key,
      id: f.id ?? key,
      statement: f.statement ?? key,
      evidence_refs: arr(f.evidence_refs ?? f.evidence ?? f.sources),
      visibility: f.visibility ?? 'public',
      magnitude: f.magnitude ?? null,
      aspect: f.aspect ?? null,
      domain: f.domain ?? null,
      constraint: f.constraint ?? null,
      regionId: f.regionId ?? f.region_id ?? null,
      carrier: f.carrier ?? null,
      trend: f.trend ?? null,
      addedYear: state.currentYear,
    };
    counts.facts += 1;
  }
  // 4) registers
  if (raw.registers !== undefined) {
    for (const item of collectRegisters(raw.registers, warnings, state.seat.areaId)) {
      state.registers[item.region] = state.registers[item.region] ?? {};
      state.registers[item.region][item.register] = { region: item.region, register: item.register, value: item.value, unit: item.unit, year: state.currentYear };
      counts.registers += 1;
    }
  }
  // 5) traditions
  for (const [id, t] of get('traditions')) {
    const statusText = t.status && typeof t.status === 'object' ? t.status.state ?? null : t.status ?? null;
    state.traditions[id] = { ...t, id, local_name: t.local_name ?? t.name ?? id, status: statusText, statusDetail: t.status ?? null };
    counts.traditions += 1;
  }
  // 6) currents
  // W2：带 appears_if 的 current 初始化时按生成闸定初态——条件未满足/未解析者不自动成为 active（latent=true，phi 阶段逐年重试）；
  //     内容显式标“受压制/被禁”的保持 suppressed（非 latent，可由 activateCurrent 激活）；无 appears_if 的按内容 status 规范（W1 语义）。
  for (const [id, c] of get('currents')) {
    const cid = c.id ?? id;
    const rec = normalizeCurrentRecord({ ...c, id: cid }, null);
    const explicitSuppressed = normalizeCurrentStatus(c.status) === 'suppressed';
    if (!explicitSuppressed && Array.isArray(c.appears_if) && c.appears_if.length > 0) {
      const gate = canGenerateCurrent(state, rec);
      if (!gate.ok) {
        rec.status = 'suppressed';
        rec.latent = true;
        rec.latentReasons = gate.reasons;
        rec.latentSinceYear = state.currentYear;
      }
    }
    state.currents[cid] = rec;
    counts.currents += 1;
  }
  // 6b) currentCandidates（phi 阶段过闸的候选；不是“家族”，不自动生成）
  state.currentCandidates = state.currentCandidates && typeof state.currentCandidates === 'object' ? state.currentCandidates : {};
  for (const [id, c] of get('currentCandidates')) {
    const cid = c.id ?? c.current_id ?? id;
    state.currentCandidates[cid] = { ...normalizeCurrentRecord({ ...c, id: cid }, null), candidate: true };
    counts.currentCandidates += 1;
  }
  // 6c) flowRules（年度 flow 阶段的领域量流量规则；无则不臆造自然增长率）
  state.flowRules = Array.isArray(state.flowRules) ? state.flowRules : [];
  {
    let fi = 0;
    for (const [id, f] of get('flows')) {
      fi += 1;
      state.flowRules.push(normalizeFlowRule(f, `flow.${id || fi}`));
      counts.flows += 1;
    }
  }
  // 7) programs
  for (const [id, p] of get('programs')) {
    const pid = p.program_id ?? p.id ?? id;
    state.programs[pid] = {
      ...p,
      program_id: pid,
      emic_name: p.emic_name ?? p.name ?? pid,
      gloss: p.gloss ?? '',
      source_current_refs: arr(p.source_current_refs),
      tradition_refs: arr(p.tradition_refs),
      concept_refs: arr(p.concept_refs),
      goals: arr(p.goals),
      means: arr(p.means),
      supporters: arr(p.supporters),
      bearers: arr(p.bearers),
      organizations: arr(p.organizations),
      patrons: arr(p.patrons),
      beneficiaries: arr(p.beneficiaries),
      burden_bearers: arr(p.burden_bearers),
      opponents: arr(p.opponents),
      rivals: arr(p.rivals),
      evidence_refs: arr(p.evidence_refs ?? p.evidence),
      conditions: p.conditions && typeof p.conditions === 'object' ? p.conditions : {},
      regionRefs: arr(p.regionRefs ?? p.region_refs),
      status: p.status ?? 'emergent',
    };
    counts.programs += 1;
  }
  // 8) goal clusters / claims
  for (const [id, g] of get('goals')) {
    const clusters = [];
    if (Array.isArray(g.claims)) {
      const cid = typeof g.id === 'string' && g.id ? g.id : `goal_cluster.${state.seatId}`;
      clusters.push({ clusterId: cid, seatRef: g.seatRef ?? g.seat_ref ?? state.seatId, claims: g.claims.map((c, i) => normalizeClaim(c, cid, state, i)) });
    } else {
      const cid = g.clusterId ?? g.cluster_id ?? `goal_cluster.${state.seatId}`;
      clusters.push({ clusterId: cid, seatRef: g.seat_ref ?? g.seatRef ?? state.seatId, claims: [normalizeClaim(g, cid, state, 0)] });
    }
    for (const cl of clusters) {
      if (!state.goalClusters[cl.clusterId]) state.goalClusters[cl.clusterId] = { id: cl.clusterId, seatRef: cl.seatRef, claims: [] };
      for (const claim of cl.claims) {
        const existing = state.goalClusters[cl.clusterId].claims.find((x) => x.goalId === claim.goalId);
        if (existing) {
          warnings.push(`duplicate_goal:${claim.goalId}`);
          continue;
        }
        state.goalClusters[cl.clusterId].claims.push(claim);
        counts.goals += 1;
      }
    }
  }
  // 9) policy templates
  state.policyTemplates = state.policyTemplates && typeof state.policyTemplates === 'object' ? state.policyTemplates : {};
  for (const [id, t] of get('policyTemplates')) {
    const tid = t.id ?? t.templateId ?? id;
    state.policyTemplates[tid] = { ...t, id: tid };
    counts.policyTemplates += 1;
  }
  // 10) in-force clauses
  for (const [id, c] of get('clauses')) {
    const clauseId = c.clauseId ?? c.clause_id ?? (typeof c.id === 'string' ? `clause.${c.id}` : `clause.${id}`);
    const policyRef = c.policyRef ?? c.policy_ref ?? c.policyTemplateRef ?? c.templateRef ?? c.template_ref ?? (typeof c.id === 'string' ? c.id : null);
    const template = policyRef ? state.policyTemplates[policyRef] ?? null : null;
    const execution = c.execution ?? c.parameters?.execution ?? c.rule ?? template?.execution ?? template?.parameters?.execution ?? template?.rule ?? null;
    state.policies.clauses[clauseId] = {
      ...c,
      clauseId,
      policyRef,
      execution,
      proposedBy: c.proposedBy ?? c.proposed_by ?? template?.proposed_by ?? null,
      forum: c.forum ?? null,
      executors: arr(c.executors ?? template?.executors),
      executorsNote: c.executorsNote ?? null,
      payments: c.payments ?? template?.payments ?? null,
      delays: c.delays ?? template?.delays ?? null,
      distortion_directions: arr(c.distortion_directions ?? template?.distortion_directions),
      program_refs: arr(c.program_refs ?? c.program_ref ?? template?.program_refs),
      evidence_refs: arr(c.evidence_refs ?? c.evidence),
      status: c.status === 'revoked' ? 'revoked' : c.status === 'expired' ? 'expired' : 'in_force',
      enactedYear: c.enactedYear ?? c.addedYear ?? state.currentYear,
      history: Array.isArray(c.history) ? [...c.history] : [{ year: c.enactedYear ?? c.addedYear ?? state.currentYear, event: 'enacted' }],
    };
    counts.clauses += 1;
  }
  // 11) obligations
  for (const [id, o] of get('obligations')) {
    const oid = o.id ?? o.obligationId ?? o.obligation_id ?? `obl.${id}`;
    state.obligations[oid] = {
      ...o,
      id: oid,
      instance: o.instance ?? o.relationId ?? o.relation_id ?? null,
      type: o.type ?? null,
      terms: o.terms ?? null,
      execution: o.execution ?? o.parameters?.execution ?? o.rule ?? null,
      status: o.status ?? 'active',
      addedYear: o.addedYear ?? o.added_year ?? state.currentYear,
    };
    counts.obligations += 1;
  }
  // 12) outcomes / events / networks
  for (const [id, o] of get('outcomes')) {
    const oid = o.id ?? `h.content.${id}`;
    state.outcomes[oid] = { ...o, id: oid, addedYear: o.addedYear ?? state.currentYear };
    counts.outcomes += 1;
  }
  for (const [id, e] of get('events')) {
    state.events[id] = { ...e, id, year: e.year ?? state.currentYear };
    counts.events += 1;
  }
  // W5：事件/节点定义（内容驱动；无则 no-op）
  state.eventDefs = state.eventDefs && typeof state.eventDefs === 'object' ? state.eventDefs : {};
  for (const [id, d] of get('eventDefs')) {
    const did = typeof d.id === 'string' && d.id ? d.id : id;
    state.eventDefs[did] = { ...d, id: did };
    counts.eventDefs += 1;
  }
  state.nodeDefs = state.nodeDefs && typeof state.nodeDefs === 'object' ? state.nodeDefs : {};
  for (const [id, d] of get('nodeDefs')) {
    const did = typeof d.id === 'string' && d.id ? d.id : id;
    state.nodeDefs[did] = { ...d, id: did };
    counts.nodeDefs += 1;
  }
  // W6：自动失败/崩解条件（内容驱动；无定义则不建 state.failureConditions → ending 阶段 no-op）
  const failureList = [...get('failureConditions').values()];
  if (failureList.length > 0) {
    state.failureConditions = state.failureConditions && typeof state.failureConditions === 'object' ? state.failureConditions : {};
    for (const d of failureList) {
      const did = typeof d.id === 'string' && d.id ? d.id : `failure.${counts.failureConditions}`;
      state.failureConditions[did] = { ...d, id: did };
      counts.failureConditions += 1;
    }
  }
  for (const [id, n] of get('networks')) {
    state.networks[id] = { ...n, id };
    counts.networks += 1;
  }

  // 13) dossiers：计数 + 引用可解析性检查（未加载的 ref 只记 warning；不造内容）
  const dossierList = [...get('dossiers').values()];
  counts.dossiers = dossierList.length;
  const refCollections = [
    ['actor_refs', 'actors'],
    ['relation_instances', 'relations'],
    ['institution_refs', 'institutions'],
    ['tradition_refs', 'traditions'],
    ['production_facts', 'facts'],
  ];
  const seenWarn = new Set(warnings);
  const warn = (w) => {
    if (!seenWarn.has(w) && warnings.length < 100) {
      seenWarn.add(w);
      warnings.push(w);
    }
  };
  for (const d of dossierList) {
    for (const [refKey, coll] of refCollections) {
      for (const ref of arr(d[refKey])) {
        if (typeof ref === 'string' && !(coll === 'facts' ? state.facts[ref] !== undefined || Object.values(state.facts).some((f) => f && f.statement === ref) : state[coll] && state[coll][ref])) warn(`missing_ref:${ref}`);
      }
    }
    for (const cy of arr(d.currents_by_era)) {
      const ref = cy && typeof cy === 'object' ? cy.current_ref ?? cy.currentRef : cy;
      if (typeof ref === 'string' && !state.currents[ref]) warn(`missing_ref:${ref}`);
    }
    for (const ref of arr(d.program_refs)) if (typeof ref === 'string' && !state.programs[ref]) warn(`missing_ref:${ref}`);
  }

  const total = Object.entries(counts).reduce((n, [k, v]) => (k === 'conditions' ? n : n + v), 0);
  const hasShellContent = raw.areaPack !== undefined || raw.cell !== undefined || raw.seat !== undefined;
  if (total === 0 && !hasShellContent) {
    state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'content_empty' });
    return { ok: false, reason: 'empty_content', counts, warnings, enabled: false, dossierIds: [] };
  }

  // 有内容才建立规则状态（空内容保持 W0 state 形状）
  ensureRules(state, ruleConfigOverrides);
  // W10：多年入局年变体标识（data 变体 bundle 可带 variant/variantYear；base/20c 不带则不出现这些字段）。
  // 引擎不猜 base/variant（canonical 默认年≠data base pack 年的 3 席无法从 canonical 判断）——只认 bundle 标记。
  // 接受：raw.variantYear（数字/数字字符串）、raw.variant === true / 'true' / 'variant' / 数字 / 数字字符串 / {year|variantYear|entryYear}、
  //       raw.isVariant === true、raw.seat.variant/is_variant/isVariant === true。
  let variantYear = null;
  const vRaw = raw.variant;
  const toVariantYear = (v) => {
    if (v === undefined || v === null || v === false) return null;
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string' && v.trim() !== '' && v !== 'false') {
      if (Number.isFinite(Number(v))) return Number(v);
      if (v === 'true' || v === 'variant') return typeof state.entryYear === 'number' ? state.entryYear : null;
      return null;
    }
    if (typeof v === 'object' && !Array.isArray(v)) {
      const inner = v.year ?? v.variantYear ?? v.entryYear ?? v.entry_year;
      if (typeof inner === 'number' && Number.isFinite(inner)) return inner;
      if (typeof inner === 'string' && inner.trim() !== '' && Number.isFinite(Number(inner))) return Number(inner);
      return typeof state.entryYear === 'number' ? state.entryYear : null;
    }
    if (v === true) return typeof state.entryYear === 'number' ? state.entryYear : null;
    return null;
  };
  variantYear = toVariantYear(raw.variantYear);
  if (variantYear === null) variantYear = toVariantYear(vRaw);
  const seatMetaIsVariant = raw.seat && typeof raw.seat === 'object' && !Array.isArray(raw.seat) && (raw.seat.variant === true || raw.seat.is_variant === true || raw.seat.isVariant === true);
  if (variantYear === null && (raw.isVariant === true || seatMetaIsVariant)) {
    variantYear = typeof state.entryYear === 'number' ? state.entryYear : null;
  }
  const variantName = variantYear !== null && raw.seat && typeof raw.seat === 'object' && typeof raw.seat.name === 'string' && raw.seat.name ? raw.seat.name : null;
  // 元数据（可追溯但不保存整份内容包正文）
  state.meta.content = {
    seatId: state.seatId,
    entryYear: state.entryYear,
    loadedYear: state.currentYear,
    dossierIds: dossierList.map((d) => d.id ?? null).filter(Boolean),
    areaPackId: raw.areaPack && typeof raw.areaPack === 'object' ? raw.areaPack.id ?? null : null,
    cellId: raw.cell && typeof raw.cell === 'object' ? raw.cell.id ?? null : null,
    // W10：仅当 bundle 带变体标记时出现（base 120 席与 20c 保持原形状，不新增字段）
    ...(variantYear !== null ? { variant: true, variantYear, variantKey: `${state.seatId}@${variantYear}`, ...(variantName ? { variantName } : {}) } : {}),
    counts,
  };
  state.log.push({ seq: ++state.counters.seq.log, year: state.currentYear, kind: 'initialize_content', counts, ...(variantYear !== null ? { variantYear } : {}) });

  if (options.autoEnable !== false) {
    enableRules(state);
  }
  return { ok: true, counts, warnings, enabled: state.rules.enabled === true, dossierIds: state.meta.content.dossierIds };
}

// ---------------------------------------------------------------------------
// data 层 loader 接线（不 import data 模块，避免打包/循环依赖）
// ---------------------------------------------------------------------------

/** @type {null | ((info:{seatId:string, entryYear:number, seat:any})=>Promise<any>|any)} */
let contentLoader = null;

/**
 * 注册内容加载器（data-dev 的 runtime.loadSeatContent / 测试夹具）。
 * loader 形状：async ({seatId, entryYear, seat}) => bundle | {ok:false,...} | null
 * @param {null | Function} fn
 */
export function setContentLoader(fn) {
  if (fn !== null && fn !== undefined && typeof fn !== 'function') {
    throw new CoreError('E_CONTENT_LOADER', 'setContentLoader 需要函数或 null');
  }
  contentLoader = fn ?? null;
}

/** @returns {null | Function} */
export function getContentLoader() {
  return contentLoader;
}

/**
 * 用已注册 loader 为一局加载内容（createGameAsync content:'auto' 调用）。
 * @param {any} state
 * @returns {Promise<any|null>}
 */
export async function loadContentForState(state) {
  if (typeof contentLoader !== 'function') return null;
  const res = await contentLoader({ seatId: state.seatId, entryYear: state.entryYear, seat: state.seat });
  return res ?? null;
}
