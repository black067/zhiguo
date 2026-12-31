/**
 * 类型化条件谓词与效果钩子（W0 接口骨架）。
 *
 * 设计（systems v81 附录 B 5.3、F.1、G.2）：
 *  - 内容层只引用谓词、只声明类型化效果钩子（HOOK_IDS）；不写内容自带自由代码、不写固定数值 effects；
 *  - 谓词是事实/关系/具体量/条件组合，不是 0–5/0–3 通用量表、不是 support_score/development_level；
 *  - 效果只声明“改哪条关系字段/给什么义务/开哪条网络/生成何类思潮条件/加行动者或机构/建政策条款/节点/事件/H”，
 *    数值/份额/义务由引擎按条件/延迟/走样结算（W1+ 规则；W0 只做最基础的结构记账）。
 *
 * W0 已实现的结构记账钩子见 IMPLEMENTED_HOOK_IDS；其余白名单钩子（spawn_current / update_program /
 * modify_relation_field / propagate_tradition / open_route / close_route / migrate_population /
 * set_era_context 等规则型）调用时**只记 deferred 日志、不改状态**，W1+ 实现。
 * 禁用钩子（add_numeric_effect 等）与未知钩子直接抛 CoreError。
 */

import { CoreError } from './errors.js';
import {
  HOOK_IDS,
  FORBIDDEN_HOOK_IDS,
  PREDICATE_KINDS,
  PROGRAM_STATUSES,
  PROGRAM_ACTIVE_STATUSES,
} from './constants.js';

// ---------------------------------------------------------------------------
// 小工具
// ---------------------------------------------------------------------------

const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/** @param {any} v @returns {any[]} */
function arr(v) {
  if (v === undefined || v === null) return [];
  return Array.isArray(v) ? [...v] : [v];
}

/** @param {any} a @param {string[]} keys @returns {any} */
function pick(a, keys) {
  if (!a || typeof a !== 'object') return undefined;
  for (const k of keys) {
    if (a[k] !== undefined && a[k] !== null) return a[k];
  }
  return undefined;
}

function same(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a === 'object' && typeof b === 'object' && a !== null && b !== null) {
    try {
      return JSON.stringify(a) === JSON.stringify(b);
    } catch {
      return false;
    }
  }
  return false;
}

const CMP_OPS = ['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'in', 'not_in'];

/** @param {string} op @param {any} left @param {any} right @param {string} where */
function compare(op, left, right, where) {
  if (!CMP_OPS.includes(op)) {
    throw new CoreError('E_PREDICATE_INVALID', `谓词 ${where} 的比较符无效：${String(op)}（允许 ${CMP_OPS.join('/')}）`);
  }
  switch (op) {
    case 'eq':
      return same(left, right);
    case 'ne':
      return !same(left, right);
    case 'gt':
      return typeof left === 'number' && typeof right === 'number' && left > right;
    case 'gte':
      return typeof left === 'number' && typeof right === 'number' && left >= right;
    case 'lt':
      return typeof left === 'number' && typeof right === 'number' && left < right;
    case 'lte':
      return typeof left === 'number' && typeof right === 'number' && left <= right;
    case 'in':
      return Array.isArray(right) && right.some((r) => same(r, left));
    case 'not_in':
      return Array.isArray(right) && !right.some((r) => same(r, left));
    default:
      return false;
  }
}

// ---------------------------------------------------------------------------
// 谓词（evaluatePredicate）
// ---------------------------------------------------------------------------

/**
 * 求值一个类型化谓词（W0 已实现子集，见 PREDICATE_KINDS）。
 * 支持布尔字面量、谓词数组（全部为真）、{all:[...]}/{any:[...]}/{not: pred} 组合。
 * 未知 kind → 抛 E_PREDICATE_UNKNOWN（内容错误要在 lint/运行早暴露，不静默 false）。
 * @param {any} state
 * @param {any} predicate
 * @returns {boolean}
 */
export function evaluatePredicate(state, predicate) {
  if (typeof predicate === 'boolean') return predicate;
  if (Array.isArray(predicate)) return predicate.every((p) => evaluatePredicate(state, p));
  if (!predicate || typeof predicate !== 'object') {
    throw new CoreError('E_PREDICATE_INVALID', `谓词必须是对象/布尔/数组，收到：${typeof predicate}`);
  }
  if (predicate.all !== undefined) return arr(predicate.all).every((p) => evaluatePredicate(state, p));
  if (predicate.any !== undefined) return arr(predicate.any).some((p) => evaluatePredicate(state, p));
  if (predicate.not !== undefined) return !evaluatePredicate(state, predicate.not);
  const kind = predicate.kind;
  if (typeof kind !== 'string' || !PREDICATE_KINDS.includes(kind)) {
    throw new CoreError('E_PREDICATE_UNKNOWN', `未知谓词 kind：${String(kind)}（W0 已实现：${PREDICATE_KINDS.join(', ')}）`);
  }
  return evalKind(state, kind, predicate);
}

/**
 * 求值别名（语义化：条件查询）。
 * @param {any} state
 * @param {any} predicate
 */
export const query = evaluatePredicate;
export const checkPredicate = evaluatePredicate;

/** @param {any} state @param {string} kind @param {any} p @returns {boolean} */
function evalKind(state, kind, p) {
  switch (kind) {
    case 'and':
      return arr(p.of ?? p.items ?? p.all).every((q) => evaluatePredicate(state, q));
    case 'or':
      return arr(p.of ?? p.items ?? p.any).some((q) => evaluatePredicate(state, q));
    case 'not':
      return !evaluatePredicate(state, p.of ?? p.not);
    case 'year': {
      const op = p.op ?? 'eq';
      const expected = p.value ?? p.year;
      return compare(op, state.currentYear, expected, 'year');
    }
    case 'band': {
      const id = p.id ?? p.bandId ?? p.value;
      return state.time.bandId === id;
    }
    case 'entry_period': {
      const id = p.id ?? p.entryPeriod ?? p.value;
      return state.entryPeriod === id;
    }
    case 'world_mode': {
      const id = p.id ?? p.value;
      return state.worldMode === id;
    }
    case 'flag': {
      const key = p.key ?? p.flag;
      if (typeof key !== 'string') throw new CoreError('E_PREDICATE_INVALID', 'flag 谓词需要 key');
      if (!hasOwn(state.flags, key)) return false;
      if (p.value === undefined) return true;
      return same(state.flags[key], p.value);
    }
    case 'fact': {
      const key = p.key ?? p.fact_key ?? p.factKey;
      if (typeof key !== 'string') throw new CoreError('E_PREDICATE_INVALID', 'fact 谓词需要 key');
      if (!hasOwn(state.facts, key)) return false;
      if (p.statement !== undefined) return same(state.facts[key].statement, p.statement);
      return true;
    }
    case 'quantity': {
      const regionId = p.region ?? p.regionId;
      const register = p.register;
      if (typeof regionId !== 'string' || typeof register !== 'string') {
        throw new CoreError('E_PREDICATE_INVALID', 'quantity 谓词需要 region 与 register');
      }
      const row = state.registers[regionId]?.[register];
      if (!row) return false;
      if (p.unit !== undefined && row.unit !== p.unit) return false;
      return compare(p.op ?? 'eq', row.value, p.value, 'quantity');
    }
    case 'has': {
      const regionId = p.region ?? p.regionId;
      const feature = p.feature;
      if (typeof regionId !== 'string' || typeof feature !== 'string') {
        throw new CoreError('E_PREDICATE_INVALID', 'has 谓词需要 region 与 feature');
      }
      const row = state.features[regionId];
      if (!row) return false;
      if (Array.isArray(row)) return row.includes(feature);
      return row[feature] === true || row[feature] === 1;
    }
    case 'relation_present': {
      const list = Object.values(state.relations);
      return list.some((r) => {
        if (p.instance !== undefined && r.id !== p.instance) return false;
        const regionId = p.region ?? p.regionId;
        if (regionId !== undefined && r.regionId !== regionId) return false;
        if (p.activity !== undefined && r.activity !== p.activity) return false;
        if (p.type !== undefined && r.type !== p.type && r.type !== p.relationType) return false;
        return true;
      });
    }
    case 'relation_field': {
      const r = state.relations[p.instance ?? p.id];
      if (!r) return false;
      if (p.field === undefined) throw new CoreError('E_PREDICATE_INVALID', 'relation_field 谓词需要 field');
      const value = r.fields ? r.fields[p.field] : r[p.field];
      if (p.value === undefined) return value !== undefined;
      return same(value, p.value);
    }
    case 'obligation': {
      const list = Object.values(state.obligations).filter((o) => o.status !== 'closed' && o.status !== 'revoked');
      return list.some((o) => {
        if (p.instance !== undefined && o.instance !== p.instance) return false;
        if (p.type !== undefined && o.type !== p.type) return false;
        if (p.terms !== undefined && !same(o.terms, p.terms)) return false;
        return true;
      });
    }
    case 'actor_position': {
      const actor = state.actors[p.actor];
      if (!actor || actor.status === 'removed') return false;
      const pos = actor.position ?? {};
      const regionId = p.region ?? p.regionId;
      if (regionId !== undefined && pos.region !== regionId && pos.regionId !== regionId) return false;
      if (p.activity !== undefined && pos.activity !== p.activity) return false;
      if (p.role !== undefined && pos.role !== p.role && actor.role !== p.role) return false;
      return true;
    }
    case 'program_active': {
      const program = state.programs[p.programId ?? p.program_id ?? p.id];
      if (!program) return false;
      if (!PROGRAM_ACTIVE_STATUSES.includes(program.status)) return false;
      const regionId = p.region ?? p.regionId;
      if (regionId !== undefined) {
        const refs = arr(program.regionRefs ?? program.region_refs);
        if (!refs.includes(regionId)) return false;
      }
      return true;
    }
    case 'program_backed_by': {
      const program = state.programs[p.programId ?? p.program_id ?? p.id];
      if (!program) return false;
      const actor = p.actor ?? p.actorId;
      return [...arr(program.supporters), ...arr(program.bearers), ...arr(program.organizations), ...arr(program.patrons)].some((x) => same(x, actor));
    }
    case 'goal_program_refs': {
      const programId = p.programId ?? p.program_id;
      if (typeof programId !== 'string') throw new CoreError('E_PREDICATE_INVALID', 'goal_program_refs 谓词需要 programId');
      // goalId 可给 cluster id 或 claim 的 goalId（两者都匹配）；省略则查全部目标簇。
      const clusters =
        p.goalId !== undefined
          ? Object.values(state.goalClusters).filter((c) => c.id === p.goalId || arr(c.claims).some((claim) => claim.goalId === p.goalId))
          : Object.values(state.goalClusters);
      return clusters.some((c) => arr(c.claims).some((claim) => arr(claim.genealogy?.program_refs).includes(programId)));
    }
    case 'current_active': {
      const cur = state.currents[p.id ?? p.currentId];
      if (!cur) return false;
      if (['faded', 'dissolved', 'ended', 'suppressed'].includes(cur.status)) return false;
      const regionId = p.region ?? p.regionId;
      if (regionId !== undefined) {
        const regionRef = cur.context?.region ?? cur.regionId;
        const refs = arr(cur.regionRefs);
        if (regionRef !== regionId && !refs.includes(regionId)) return false;
      }
      return true;
    }
    case 'tradition': {
      const tr = state.traditions[p.id ?? p.traditionId];
      if (!tr) return false;
      if (p.status !== undefined && tr.status !== p.status) return false;
      return true;
    }
    case 'acknowledged_by': {
      const list = Object.values(state.acknowledgements);
      return list.some((a) => {
        if (a.acknowledged === false) return false;
        if (p.polity !== undefined && a.polity !== p.polity) return false;
        if (p.actor !== undefined && a.actor !== p.actor) return false;
        if (p.basis !== undefined && a.basis !== p.basis) return false;
        return true;
      });
    }
    case 'exists': {
      const coll = state[p.collection];
      if (!coll || typeof coll !== 'object') return false;
      if (Array.isArray(coll)) return coll.some((x) => x && x.id === p.id);
      return hasOwn(coll, p.id);
    }
    default:
      throw new CoreError('E_PREDICATE_UNKNOWN', `未知谓词 kind：${kind}`);
  }
}

// ---------------------------------------------------------------------------
// 效果钩子（applyEffectHook）
// ---------------------------------------------------------------------------

/** @param {any} p @param {string[]} keys @param {string} hook @returns {string} */
function reqStr(p, keys, hook) {
  const v = pick(p, keys);
  if (typeof v !== 'string' || v.length === 0) {
    throw new CoreError('E_HOOK_INVALID', `${hook} 缺少必填字符串字段：${keys[0]}`);
  }
  return v;
}

function invalid(hook, msg) {
  throw new CoreError('E_HOOK_INVALID', `${hook}：${msg}`);
}

/** 在 state.goalClusters 中找某 goalId 的 claim。 */
function findClaim(state, goalId) {
  for (const cluster of Object.values(state.goalClusters)) {
    for (const claim of arr(cluster.claims)) {
      if (claim.goalId === goalId) return { cluster, claim };
    }
  }
  return null;
}

/**
 * 内置结构记账处理器（W0）。规则型钩子不在其中（调用时记 deferred）。
 * 约定：handler(state, params, ctx) → { id? }。
 */
const BUILTIN_HANDLERS = {
  add_fact(state, p) {
    const key = reqStr(p, ['fact_key', 'factKey', 'key'], 'add_fact');
    state.facts[key] = {
      fact_key: key,
      statement: typeof p.statement === 'string' ? p.statement : key,
      aspect: p.aspect ?? null,
      domain: p.domain ?? null,
      evidence_refs: arr(p.evidence_refs),
      visibility: p.visibility ?? 'public',
      source_ref: p.source_ref ?? null,
      addedYear: state.currentYear,
    };
    return { id: key };
  },
  remove_fact(state, p) {
    const key = reqStr(p, ['fact_key', 'factKey', 'key'], 'remove_fact');
    if (hasOwn(state.facts, key)) delete state.facts[key];
    return { id: key };
  },
  set_flag(state, p) {
    const key = reqStr(p, ['key', 'flag', 'flag_key'], 'set_flag');
    const value = p.value === undefined ? true : p.value;
    if (value !== null && typeof value === 'object') invalid('set_flag', '仅限注册的局部状态标量（字符串/数字/布尔/null），不是通用分数对象');
    state.flags[key] = value;
    return { id: key };
  },
  change_register(state, p) {
    const regionId = reqStr(p, ['region', 'regionId'], 'change_register');
    const register = reqStr(p, ['register'], 'change_register');
    const op = p.op;
    // W5：兼容 sub（= add 负值），方便内容/事件直接写“减仓/减员”；仍只做结构记账（条件/延迟/走样由规则层/调用方处理）。
    if (op !== 'add' && op !== 'sub' && op !== 'set') invalid('change_register', 'op 只能是 add、sub 或 set');
    if (typeof p.value !== 'number' || !Number.isFinite(p.value)) invalid('change_register', 'value 必须是有限数字');
    if (typeof p.unit !== 'string' || p.unit.length === 0) invalid('change_register', '必须带单位 unit（领域量有单位才有意义）');
    state.registers[regionId] = state.registers[regionId] ?? {};
    const cur = state.registers[regionId][register];
    if ((op === 'add' || op === 'sub') && cur && cur.unit && cur.unit !== p.unit) {
      invalid('change_register', `单位不一致：已有 ${cur.unit}，收到 ${p.unit}`);
    }
    const value = op === 'add' ? (cur?.value ?? 0) + p.value : op === 'sub' ? (cur?.value ?? 0) - p.value : p.value;
    state.registers[regionId][register] = { region: regionId, register, value, unit: p.unit, year: state.currentYear };
    return { id: `${regionId}:${register}` };
  },
  emit_consequence(state, p) {
    const whoBears = arr(p.who_bears);
    if (whoBears.length === 0) invalid('emit_consequence', 'H 条目必须写谁承受（who_bears，含被排除者/未入账者）');
    const harms = arr(p.harms);
    if (harms.length === 0) invalid('emit_consequence', 'H 条目必须写 harms（死亡/伤残/失地/迁徙/饥荒/家庭分离/强制劳动等）');
    for (const k of ['text_concise', 'text_explicit']) {
      if (typeof p[k] !== 'string' || p[k].length === 0) invalid('emit_consequence', `两档叙述都必填：${k}（简略/具体只改叙述，不改机制后果）`);
    }
    const textTier = p.text_tier ?? 'concise';
    if (textTier !== 'concise' && textTier !== 'explicit') invalid('emit_consequence', 'text_tier 只能是 concise 或 explicit');
    const id = `h.${++state.counters.seq.outcome}`;
    state.outcomes[id] = {
      id,
      who_orders: p.who_orders ?? null,
      who_executes: p.who_executes ?? null,
      who_bears: whoBears,
      harms,
      magnitude: p.magnitude ?? null,
      distribution: p.distribution ?? null,
      text_tier: textTier,
      text_concise: p.text_concise,
      text_explicit: p.text_explicit,
      mechanism_effects: arr(p.mechanism_effects),
      accounting: p.accounting ?? null,
      evidence_refs: arr(p.evidence_refs),
      source_ref: p.source_ref ?? null,
      addedYear: state.currentYear,
    };
    return { id };
  },
  add_goal_claim(state, p) {
    const statement = reqStr(p, ['statement'], 'add_goal_claim');
    const genealogy = p.genealogy;
    if (!genealogy || typeof genealogy !== 'object' || !Array.isArray(genealogy.program_refs)) {
      invalid('add_goal_claim', 'genealogy.program_refs 必填（数组；可为空数组但字段必须存在）。目标簇由 current→program→G 生成，不能自由填写。');
    }
    const clusterId = typeof p.clusterId === 'string' ? p.clusterId : `goal_cluster.${state.seatId}`;
    if (!state.goalClusters[clusterId]) {
      state.goalClusters[clusterId] = { id: clusterId, seatRef: state.seatId, claims: [] };
    }
    const cluster = state.goalClusters[clusterId];
    const goalId = typeof p.goalId === 'string' && p.goalId ? p.goalId : `goal.${++state.counters.seq.goal}`;
    if (findClaim(state, goalId)) invalid('add_goal_claim', `goalId 重复：${goalId}`);
    const claim = {
      goalId,
      clusterId,
      statement,
      genealogy: {
        program_refs: arr(genealogy.program_refs),
        current_refs: arr(genealogy.current_refs),
        tradition_refs: arr(genealogy.tradition_refs),
        coalition_interests: arr(genealogy.coalition_interests),
        external_pressures: arr(genealogy.external_pressures),
        path_dependencies: arr(genealogy.path_dependencies),
      },
      supporters: arr(p.supporters),
      payers: arr(p.payers),
      opponents: arr(p.opponents),
      promise: p.promise ?? null,
      criteria: arr(p.criteria),
      horizon: p.horizon ?? null,
      tensions: arr(p.tensions),
      test_state: 'untested', // 未检验；后续由 interpret/deviate/检验写入（W1+ 每拍检验）
      reinterpretation_options: arr(p.reinterpretation_options),
      deviation_cost: p.deviation_cost ?? {},
      evidence: arr(p.evidence ?? p.evidence_refs),
      addedYear: state.currentYear,
    };
    cluster.claims.push(claim);
    return { id: goalId, clusterId };
  },
  interpret_goal(state, p) {
    const goalId = reqStr(p, ['goalId', 'goal_id'], 'interpret_goal');
    const found = findClaim(state, goalId);
    if (!found) invalid('interpret_goal', `找不到目标条目：${goalId}`);
    const reading = reqStr(p, ['reading', 'interpretation', 'statement'], 'interpret_goal');
    found.claim.test_state = 'reinterpreted';
    found.claim.interpretations = arr(found.claim.interpretations);
    found.claim.interpretations.push({
      year: state.currentYear,
      reading,
      by: p.by ?? null,
      tradition_refs: arr(p.tradition_refs),
      current_refs: arr(p.current_refs),
      evidence: arr(p.evidence ?? p.evidence_refs),
    });
    return { id: goalId };
  },
  deviate_goal(state, p) {
    const goalId = reqStr(p, ['goalId', 'goal_id'], 'deviate_goal');
    const found = findClaim(state, goalId);
    if (!found) invalid('deviate_goal', `找不到目标条目：${goalId}`);
    found.claim.test_state = 'broken'; // 失信
    found.claim.deviations = arr(found.claim.deviations);
    found.claim.deviations.push({
      year: state.currentYear,
      reason: p.reason ?? null,
      by: p.by ?? null,
      evidence: arr(p.evidence ?? p.evidence_refs),
    });
    return { id: goalId };
  },
  add_program(state, p) {
    const programId = reqStr(p, ['program_id', 'programId', 'id'], 'add_program');
    const emicName = reqStr(p, ['emic_name', 'emicName'], 'add_program');
    if (!Array.isArray(p.evidence_refs) || p.evidence_refs.length === 0) {
      invalid('add_program', '无证据/无 emic 名不生成：必须给非空 evidence_refs[]（反时代错置随之校验，W1+ 五步闸）');
    }
    if (hasOwn(state.programs, programId)) invalid('add_program', `program 已存在：${programId}`);
    const status = p.status ?? 'emergent';
    if (!PROGRAM_STATUSES.includes(status)) invalid('add_program', `status 必须是 ${PROGRAM_STATUSES.join('/')}，收到：${String(status)}`);
    state.programs[programId] = {
      program_id: programId,
      emic_name: emicName,
      gloss: p.gloss ?? '',
      source_current_refs: arr(p.source_current_refs),
      tradition_refs: arr(p.tradition_refs),
      concept_refs: arr(p.concept_refs),
      claims: p.claims ?? p.diagnosis ?? null,
      goals: arr(p.goals),
      means: arr(p.means),
      timetable: p.timetable ?? null,
      supporters: arr(p.supporters),
      bearers: arr(p.bearers),
      organizations: arr(p.organizations),
      patrons: arr(p.patrons),
      beneficiaries: arr(p.beneficiaries),
      burden_bearers: arr(p.burden_bearers),
      opponents: arr(p.opponents),
      rivals: arr(p.rivals),
      relations_to_R: p.relations_to_R ?? null,
      relations_to_G: p.relations_to_G ?? null,
      relations_to_P: p.relations_to_P ?? null,
      conditions: p.conditions ?? {},
      evidence_refs: arr(p.evidence_refs),
      parent_refs: arr(p.parent_refs),
      split_refs: arr(p.split_refs),
      merge_refs: arr(p.merge_refs),
      status,
      provenance: p.provenance ?? null,
      regionRefs: arr(p.regionRefs ?? p.region_refs),
      addedYear: state.currentYear,
    };
    return { id: programId };
  },
  dissolve_program(state, p) {
    const programId = reqStr(p, ['programId', 'program_id'], 'dissolve_program');
    const program = state.programs[programId];
    if (!program) invalid('dissolve_program', `找不到 program：${programId}`);
    program.status = 'dissolved';
    program.dissolvedYear = state.currentYear;
    program.dissolvedReason = p.reason ?? null;
    return { id: programId };
  },
  link_program_goal(state, p) {
    const goalId = reqStr(p, ['goalId', 'goal_id'], 'link_program_goal');
    const programId = reqStr(p, ['programId', 'program_id', 'program_ref'], 'link_program_goal');
    const found = findClaim(state, goalId);
    if (!found) invalid('link_program_goal', `找不到目标条目：${goalId}`);
    if (!hasOwn(state.programs, programId)) invalid('link_program_goal', `找不到 program：${programId}`);
    if (!found.claim.genealogy.program_refs.includes(programId)) found.claim.genealogy.program_refs.push(programId);
    return { id: goalId };
  },
  add_policy_clause(state, p) {
    const policyRef = reqStr(p, ['policyTemplateRef', 'templateRef', 'policyRef', 'policy_ref', 'template_ref'], 'add_policy_clause');
    const clauseId = typeof p.clauseId === 'string' && p.clauseId ? p.clauseId : `clause.${++state.counters.seq.clause}`;
    if (hasOwn(state.policies.clauses, clauseId)) invalid('add_policy_clause', `clause 已存在：${clauseId}`);
    state.policies.clauses[clauseId] = {
      clauseId,
      policyRef,
      proposedBy: p.proposedBy ?? null,
      forum: p.forum ?? null,
      executors: arr(p.executors),
      text: p.text ?? null,
      parameters: p.parameters ?? {},
      payments: p.payments ?? null,
      delays: p.delays ?? null,
      distortion_directions: arr(p.distortion_directions),
      program_refs: arr(p.program_refs ?? p.program_ref),
      conditions: p.conditions ?? null,
      ifNoAction: p.ifNoAction ?? null,
      reversibility: p.reversibility ?? null,
      evidence_refs: arr(p.evidence_refs),
      status: 'in_force',
      enactedYear: state.currentYear,
      history: [{ year: state.currentYear, event: 'enacted' }],
    };
    return { id: clauseId };
  },
  revoke_policy_clause(state, p) {
    const clauseId = reqStr(p, ['clauseId', 'clause_id'], 'revoke_policy_clause');
    const clause = state.policies.clauses[clauseId];
    if (!clause) invalid('revoke_policy_clause', `找不到条款：${clauseId}`);
    if (clause.status !== 'revoked') {
      clause.status = 'revoked';
      clause.revokedYear = state.currentYear;
      clause.history.push({ year: state.currentYear, event: 'revoked', reason: p.reason ?? null });
    }
    return { id: clauseId };
  },
  add_obligation(state, p) {
    const instance = reqStr(p, ['instance'], 'add_obligation');
    const type = reqStr(p, ['type'], 'add_obligation');
    const obligationId = typeof p.obligationId === 'string' && p.obligationId ? p.obligationId : `obl.${++state.counters.seq.obligation}`;
    if (hasOwn(state.obligations, obligationId)) invalid('add_obligation', `obligation 已存在：${obligationId}`);
    state.obligations[obligationId] = {
      id: obligationId,
      instance,
      type,
      terms: p.terms ?? null,
      duration: p.duration ?? null,
      enforcement: p.enforcement ?? null,
      evidence_refs: arr(p.evidence_refs),
      status: 'active',
      addedYear: state.currentYear,
    };
    return { id: obligationId };
  },
  add_actor(state, p) {
    const actorId = typeof p.actorId === 'string' && p.actorId ? p.actorId : typeof p.id === 'string' && p.id ? p.id : `actor.${++state.counters.seq.actor}`;
    if (hasOwn(state.actors, actorId)) invalid('add_actor', `actor 已存在：${actorId}`);
    state.actors[actorId] = {
      ...p,
      id: actorId,
      name: p.name ?? actorId,
      position: p.position ?? {},
      status: 'active',
      addedYear: state.currentYear,
    };
    return { id: actorId };
  },
  remove_actor(state, p) {
    const actorId = reqStr(p, ['actorId', 'actor_id', 'id'], 'remove_actor');
    const actor = state.actors[actorId];
    if (!actor) invalid('remove_actor', `找不到 actor：${actorId}`);
    actor.status = 'removed';
    actor.removedYear = state.currentYear;
    return { id: actorId };
  },
  create_institution(state, p) {
    const id = typeof p.institutionId === 'string' && p.institutionId ? p.institutionId : typeof p.id === 'string' && p.id ? p.id : `inst.${++state.counters.seq.institution}`;
    if (hasOwn(state.institutions, id)) invalid('create_institution', `institution 已存在：${id}`);
    state.institutions[id] = { ...p, id, type: p.type ?? null, status: 'active', addedYear: state.currentYear };
    return { id };
  },
  add_channel(state, p) {
    const id = typeof p.channelId === 'string' && p.channelId ? p.channelId : typeof p.id === 'string' && p.id ? p.id : `chan.${++state.counters.seq.channel}`;
    if (hasOwn(state.channels, id)) invalid('add_channel', `channel 已存在：${id}`);
    state.channels[id] = { ...p, id, type: p.type ?? null, status: 'active', addedYear: state.currentYear };
    return { id };
  },
  add_coalition(state, p) {
    const id = typeof p.coalitionId === 'string' && p.coalitionId ? p.coalitionId : typeof p.id === 'string' && p.id ? p.id : `coal.${++state.counters.seq.coalition}`;
    if (hasOwn(state.coalitions, id)) invalid('add_coalition', `coalition 已存在：${id}`);
    state.coalitions[id] = {
      ...p,
      id,
      actors: arr(p.actors),
      basis: p.basis ?? null,
      program_refs: arr(p.program_refs ?? p.program_ref),
      status: 'active',
      addedYear: state.currentYear,
    };
    return { id };
  },
  exit_coalition(state, p) {
    const coalitionId = reqStr(p, ['coalitionId', 'coalition_id', 'id'], 'exit_coalition');
    const coalition = state.coalitions[coalitionId];
    if (!coalition) invalid('exit_coalition', `找不到 coalition：${coalitionId}`);
    coalition.status = 'left';
    coalition.leftYear = state.currentYear;
    coalition.exitReason = p.reason ?? null;
    return { id: coalitionId };
  },
  modify_acknowledgement(state, p) {
    const actor = reqStr(p, ['actor'], 'modify_acknowledgement');
    const basis = reqStr(p, ['basis'], 'modify_acknowledgement');
    const acknowledged = p.acknowledged !== false;
    const id = typeof p.ackId === 'string' && p.ackId ? p.ackId : `ack.${++state.counters.seq.acknowledgement}`;
    state.acknowledgements[id] = {
      id,
      polity: p.polity ?? state.seatId,
      actor,
      basis,
      acknowledged,
      evidence_refs: arr(p.evidence_refs),
      addedYear: state.currentYear,
    };
    return { id };
  },
  create_node(state, p) {
    const id = typeof p.nodeId === 'string' && p.nodeId ? p.nodeId : typeof p.id === 'string' && p.id ? p.id : `node.${++state.counters.seq.node}`;
    if (hasOwn(state.nodes, id)) invalid('create_node', `node 已存在：${id}`);
    state.nodes[id] = { ...p, id, kind: p.kind ?? 'node', year: p.year ?? state.currentYear, addedYear: state.currentYear };
    return { id };
  },
  trigger_event(state, p) {
    const id = typeof p.eventId === 'string' && p.eventId ? p.eventId : typeof p.id === 'string' && p.id ? p.id : `event.${++state.counters.seq.event}`;
    if (hasOwn(state.events, id)) invalid('trigger_event', `event 已存在：${id}`);
    state.events[id] = { ...p, id, year: p.year ?? state.currentYear, addedYear: state.currentYear };
    return { id };
  },
};

/** @type {Map<string, (state:any, params:any, ctx:any)=>any>} */
let effectHandlers = new Map(Object.entries(BUILTIN_HANDLERS));

/**
 * 注册/覆盖一个效果钩子处理器（W1+ 规则模块）。仅允许 HOOK_IDS 内；禁用/未知抛错。
 * @param {string} hookId
 * @param {(state:any, params:any, ctx:any)=>any} fn
 */
export function registerEffectHandler(hookId, fn) {
  if (typeof hookId !== 'string') throw new CoreError('E_HOOK_INVALID', 'hookId 必须是字符串');
  if (FORBIDDEN_HOOK_IDS.includes(hookId)) throw new CoreError('E_HOOK_FORBIDDEN', `禁用钩子：${hookId}（不做固定数值效果/量表）`);
  if (!HOOK_IDS.includes(hookId)) throw new CoreError('E_HOOK_UNKNOWN', `未知钩子：${hookId}`);
  if (typeof fn !== 'function') throw new CoreError('E_HOOK_INVALID', `钩子处理器 ${hookId} 必须是函数`);
  effectHandlers.set(hookId, fn);
}

/** 恢复内置处理器（测试/重开）。 */
export function resetEffectHandlers() {
  effectHandlers = new Map(Object.entries(BUILTIN_HANDLERS));
}

/** 某钩子是否已实现结构记账（非 deferred）。 @param {string} hookId */
export function isHookImplemented(hookId) {
  return effectHandlers.has(hookId) && HOOK_IDS.includes(hookId);
}

/**
 * 应用一个类型化效果钩子。钩子对象：{ hook, params, conditions?, evidence_refs?, ... }。
 * - 禁用钩子（add_numeric_effect 等）→ E_HOOK_FORBIDDEN；
 * - 未知钩子 → E_HOOK_UNKNOWN；
 * - conditions 求值为假 → status 'skipped'（不改状态，留痕）；
 * - 白名单内但 W0 未实现的规则型钩子 → status 'deferred'（不改状态，留痕）；
 * - 已实现 → status 'applied'。
 * 每个钩子调用都追加到 state.hookLog。
 * @param {any} state
 * @param {any} hook
 * @returns {{hook:string, status:'applied'|'deferred'|'skipped', id?:string}}
 */
export function applyEffectHook(state, hook) {
  if (!hook || typeof hook !== 'object' || Array.isArray(hook)) {
    throw new CoreError('E_HOOK_INVALID', '效果钩子必须是对象：{ hook, params }');
  }
  const hookId = hook.hook ?? hook.hookId ?? hook.hook_id;
  if (typeof hookId !== 'string' || hookId.length === 0) {
    throw new CoreError('E_HOOK_INVALID', '效果钩子缺少 hook 字段（类型化钩子 ID）');
  }
  if (FORBIDDEN_HOOK_IDS.includes(hookId)) {
    throw new CoreError('E_HOOK_FORBIDDEN', `禁用钩子：${hookId}（内容层不得写固定数值效果/量表；数值由引擎按条件结算）`);
  }
  if (!HOOK_IDS.includes(hookId)) {
    throw new CoreError('E_HOOK_UNKNOWN', `未知效果钩子：${hookId}`);
  }
  const params = hook.params ?? hook.args ?? {};
  if (params === null || typeof params !== 'object' || Array.isArray(params)) {
    throw new CoreError('E_HOOK_INVALID', `钩子 ${hookId} 的 params 必须是对象`);
  }
  const year = state.currentYear;
  const finish = (status, id, note, extra = undefined) => {
    const entry = { seq: ++state.counters.seq.hook, year, hook: hookId, status };
    if (id !== undefined) entry.id = id;
    if (note !== undefined) entry.note = note;
    state.hookLog.push(entry);
    /** @type {any} */
    const out = { ...(extra || {}), hook: hookId, status };
    if (id !== undefined) out.id = id;
    return out;
  };
  if (hook.conditions !== undefined) {
    const ok = evaluatePredicate(state, hook.conditions);
    if (!ok) return finish('skipped', undefined, 'conditions 未满足');
  }
  const handler = effectHandlers.get(hookId);
  if (!handler) {
    // W0：规则型钩子未实现；只留痕。不得静默改状态。
    return finish('deferred', undefined, 'W0：规则型钩子未实现（仅记录）；W1+ 接入条件/延迟/走样结算');
  }
  const result = handler(state, params, { hook, hookId }) ?? {};
  return finish('applied', result.id, undefined, result);
}
