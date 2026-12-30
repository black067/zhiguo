import { ALL_IDEAS, IDEA_MAP, POLICY_BRANCHES, CULTURE_BRANCHES } from '../content/ideas.js';
import { TECHS, TECH_MAP, TECH_BRANCHES } from '../content/techs.js';
import { SELECTION_METHODS, STRUCTURES, PROJECT_TYPES, INITIAL_OPTIONS } from '../content/organizations.js';
import { POLITY_FORMS, FORM_ORDER } from '../content/polities.js';
import { REGIONS, INITIAL_POLITIES } from '../content/world.js';
import { TEAM_SEED, KNOWLEDGE_TAGS } from '../content/people.js';
import { EVENTS } from '../content/events.js';
import { isRegisteredEffect, registeredEffectKeys } from './effects.js';
import { isRegisteredCondition, registeredConditionKeys } from './conditions.js';
import { PROJECT_KIND_REGISTRY } from './projects.js';

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function checkSourceList(sources, where, errors) {
  if (!Array.isArray(sources) || sources.length === 0) {
    errors.push(`${where}：缺少历史来源（sources 至少一条）。`);
    return;
  }
  for (const s of sources) {
    if (typeof s === 'string') {
      if (!/^https?:\/\//.test(s)) errors.push(`${where}：来源须为链接（${s.slice(0, 30)}）。`);
    } else if (s && typeof s === 'object') {
      if (!isNonEmptyString(s.label) && !isNonEmptyString(s.url)) errors.push(`${where}：来源缺少标题或链接。`);
    } else {
      errors.push(`${where}：来源格式无效。`);
    }
  }
}

function checkHistory(history, where, errors, { requireSources = true } = {}) {
  if (!history || typeof history !== 'object') {
    errors.push(`${where}：缺少 history 档案。`);
    return;
  }
  for (const key of ['cases', 'borrow', 'limits']) {
    if (!isNonEmptyString(history[key])) errors.push(`${where}：history.${key} 不能为空。`);
  }
  if (requireSources) checkSourceList(history.sources, where, errors);
}

function checkEffects(effects, where, errors, { allowGrants = false } = {}) {
  if (effects == null) return;
  if (typeof effects !== 'object' || Array.isArray(effects)) {
    errors.push(`${where}：effects 必须是对象。`);
    return;
  }
  for (const [key, value] of Object.entries(effects)) {
    if (!isRegisteredEffect(key)) {
      errors.push(`${where}：未注册的效果 key “${key}”。已注册：${registeredEffectKeys().join(', ')}`);
      continue;
    }
    if (key === 'grants') {
      if (!allowGrants) errors.push(`${where}：grants 只应出现在科技转化效果中。`);
      if (!Array.isArray(value) || value.some((v) => typeof v !== 'string')) errors.push(`${where}：grants 必须是字符串数组。`);
    } else if (typeof value !== 'number' || !Number.isFinite(value)) {
      errors.push(`${where}：效果 ${key} 必须是有限数字。`);
    }
  }
}

function checkConditionKeys(conditions, where, errors) {
  if (conditions == null) return;
  if (typeof conditions !== 'object') { errors.push(`${where}：conditions 必须是对象。`); return; }
  for (const key of Object.keys(conditions)) {
    if (!isRegisteredCondition(key)) {
      errors.push(`${where}：未注册的条件 key “${key}”。已注册：${registeredConditionKeys().join(', ')}`);
    }
  }
}

function checkReferences(conditions, where, errors) {
  if (!conditions) return;
  for (const id of conditions.policies || []) {
    if (!IDEA_MAP[id] || IDEA_MAP[id].tree !== 'policy') errors.push(`${where}：条件引用了不存在的方略 ${id}。`);
  }
  for (const id of conditions.culture || []) {
    if (!IDEA_MAP[id] || IDEA_MAP[id].tree !== 'culture') errors.push(`${where}：条件引用了不存在的文教 ${id}。`);
  }
  for (const id of conditions.techs || []) if (!TECH_MAP[id]) errors.push(`${where}：条件引用了不存在的科技 ${id}。`);
  for (const key of ['excludeForms', 'allowedForms']) {
    for (const id of conditions[key] || []) if (!POLITY_FORMS[id]) errors.push(`${where}：条件引用了不存在的国体 ${id}。`);
  }
}

function checkUnlocks(unlocks, where, errors, { allowPolity = false } = {}) {
  for (const unlock of unlocks || []) {
    if (unlock.type === 'selection' && !SELECTION_METHODS[unlock.id]) errors.push(`${where}：解锁了不存在的选拔机制 ${unlock.id}。`);
    else if (unlock.type === 'structure' && !STRUCTURES[unlock.id]) errors.push(`${where}：解锁了不存在的组织架构 ${unlock.id}。`);
    else if (unlock.type === 'policy' || unlock.type === 'culture') {
      const node = IDEA_MAP[unlock.id];
      if (!node || node.tree !== unlock.type) errors.push(`${where}：解锁条件引用了不存在的${unlock.type === 'policy' ? '方略' : '文教'} ${unlock.id}。`);
    } else if (unlock.type === 'polity' && !POLITY_FORMS[unlock.id]) {
      errors.push(`${where}：解锁条件引用了不存在的国体 ${unlock.id}。`);
    } else if (unlock.type === 'tech') {
      if (!TECH_MAP[unlock.id]) errors.push(`${where}：解锁条件引用了不存在的科技 ${unlock.id}。`);
    } else if (!['selection', 'structure', 'policy', 'culture', 'polity', 'tech'].includes(unlock.type)) {
      errors.push(`${where}：未知解锁类型 ${unlock.type}。`);
    }
  }
}

function hasCycle(graph) {
  const state = new Map();
  const visit = (node) => {
    if (state.get(node) === 1) return true;
    if (state.get(node) === 2) return false;
    state.set(node, 1);
    for (const next of graph.get(node) || []) if (visit(next)) return true;
    state.set(node, 2);
    return false;
  };
  for (const node of graph.keys()) if (visit(node)) return true;
  return false;
}

/**
 * 内容契约校验。返回错误与提示数组，不抛异常。
 * 这是新增内容时最先运行的一关：结构、引用、效果 key、注册表、来源与地图完整性。
 */
export function validateContent({ requireSources = true } = {}) {
  const errors = [];
  const warnings = [];
  const seen = new Set();

  for (const idea of ALL_IDEAS) {
    const where = `方略/文教「${idea.name || idea.id}」`;
    if (!isNonEmptyString(idea.id)) errors.push(`${where}：缺少 id。`);
    if (seen.has(idea.id)) errors.push(`${where}：id 重复 ${idea.id}。`);
    seen.add(idea.id);
    if (!['policy', 'culture'].includes(idea.tree)) errors.push(`${where}：tree 必须为 policy 或 culture。`);
    if (!['policy', 'culture'].includes(idea.tree) === false) {
      const branches = idea.tree === 'culture' ? CULTURE_BRANCHES : POLICY_BRANCHES;
      if (!branches[idea.branch]) errors.push(`${where}：未知分支 ${idea.branch}。`);
    }
    if (!Number.isInteger(idea.tier) || idea.tier < 1) errors.push(`${where}：tier 必须为正整数。`);
    if (!isNonEmptyString(idea.name) || !isNonEmptyString(idea.summary) || !isNonEmptyString(idea.prototype)) errors.push(`${where}：name/summary/prototype 不能为空。`);
    if (!idea.project || !Number.isFinite(idea.project.cost) || !Number.isFinite(idea.project.duration) || !Number.isFinite(idea.project.difficulty)) errors.push(`${where}：project 缺少 cost/duration/difficulty。`);
    if (!Array.isArray(idea.tags) || idea.tags.some((tag) => !KNOWLEDGE_TAGS[tag])) errors.push(`${where}：tags 含有未知专长。`);
    checkHistory(idea.history, where, errors, { requireSources });
    checkConditionKeys(idea.conditions || {}, where, errors);
    checkReferences(idea.conditions || {}, where, errors);
    checkEffects(idea.effects || {}, where, errors);
    checkUnlocks(idea.unlocks, where, errors);
    if (!Array.isArray(idea.effectsText) || idea.effectsText.length === 0) warnings.push(`${where}：建议填写 effectsText 供界面展示。`);
  }

  for (const tech of TECHS) {
    const where = `科技「${tech.name || tech.id}」`;
    if (!isNonEmptyString(tech.id)) errors.push(`${where}：缺少 id。`);
    if (seen.has(tech.id)) errors.push(`${where}：id 重复 ${tech.id}。`);
    seen.add(tech.id);
    if (!TECH_BRANCHES[tech.branch]) errors.push(`${where}：未知分支 ${tech.branch}。`);
    if (!Number.isInteger(tech.tier) || tech.tier < 1) errors.push(`${where}：tier 必须为正整数。`);
    if (!isNonEmptyString(tech.name) || !isNonEmptyString(tech.summary) || !isNonEmptyString(tech.prototype)) errors.push(`${where}：name/summary/prototype 不能为空。`);
    if (!Number.isFinite(tech.studyCost) || tech.studyCost < 0) errors.push(`${where}：studyCost 无效。`);
    if (!Array.isArray(tech.tags) || tech.tags.some((tag) => !KNOWLEDGE_TAGS[tag])) errors.push(`${where}：tags 含有未知专长。`);
    for (const id of tech.prereqs || []) if (!TECH_MAP[id]) errors.push(`${where}：前置科技不存在 ${id}。`);
    for (const stage of ['convert', 'diffuse']) {
      const p = stage === 'convert' ? tech.convertProject : tech.diffuseProject;
      if (!p || !Number.isFinite(p.cost) || !Number.isFinite(p.duration) || !Number.isFinite(p.difficulty)) errors.push(`${where}：${stage}Project 缺少参数。`);
      if (!tech.effects || !tech.effects[stage]) errors.push(`${where}：缺少 effects.${stage}。`);
      checkEffects(tech.effects?.[stage] || {}, `${where}.${stage}`, errors, { allowGrants: stage === 'convert' });
    }
    checkHistory(tech.history, where, errors, { requireSources });
  }

  // 条件依赖环（方略/文教之间）
  const ideaGraph = new Map();
  for (const idea of ALL_IDEAS) {
    ideaGraph.set(idea.id, [...(idea.conditions?.policies || []), ...(idea.conditions?.culture || [])]);
  }
  if (hasCycle(ideaGraph)) errors.push('方略/文教的先行条件存在环，相关制度将永远无法启动。');
  const techGraph = new Map(TECHS.map((t) => [t.id, t.prereqs || []]));
  if (hasCycle(techGraph)) errors.push('科技前置存在环。');

  for (const [group, defs, kindName] of [['选拔机制', SELECTION_METHODS, 'selection'], ['组织架构', STRUCTURES, 'structure']]) {
    for (const [id, def] of Object.entries(defs)) {
      const where = `${group}「${def.name || id}」`;
      if (def.id !== id) errors.push(`${where}：id 与索引不一致。`);
      for (const dim of ['speed', 'quality', 'compliance', 'innovation', 'cost']) if (typeof def.attrs?.[dim] !== 'number') errors.push(`${where}：attrs.${dim} 缺失。`);
      if (def.unlock) checkUnlockObject(def.unlock, where, errors);
    }
  }
  for (const id of [...INITIAL_OPTIONS.selections, ...INITIAL_OPTIONS.structures]) {
    if (!SELECTION_METHODS[id] && !STRUCTURES[id]) errors.push(`INITIAL_OPTIONS 引用了不存在的选项 ${id}。`);
  }
  for (const id of FORM_ORDER) if (!POLITY_FORMS[id]) errors.push(`FORM_ORDER 引用了不存在的国体 ${id}。`);
  for (const [id, form] of Object.entries(POLITY_FORMS)) {
    const where = `国体「${form.name || id}」`;
    if (form.requirements) {
      checkConditionKeys(form.requirements, where, errors);
      checkReferences(form.requirements, where, errors);
    }
    checkUnlocks(form.unlocks ? [{ type: 'selection', id: '__never__' }].slice(0, 0) : [], where, errors);
    for (const selId of form.unlocks?.selections || []) if (!SELECTION_METHODS[selId]) errors.push(`${where}：解锁了不存在的选拔机制 ${selId}。`);
    for (const stId of form.unlocks?.structures || []) if (!STRUCTURES[stId]) errors.push(`${where}：解锁了不存在的组织架构 ${stId}。`);
    checkEffects(form.effects || {}, where, errors);
  }

  // 世界
  const regionIds = new Set();
  for (const region of REGIONS) {
    const where = `区域「${region.name || region.id}」`;
    if (regionIds.has(region.id)) errors.push(`${where}：区域 id 重复。`);
    regionIds.add(region.id);
    if (!Array.isArray(region.neighbors)) errors.push(`${where}：缺少 neighbors。`);
    for (const n of region.neighbors || []) if (!REGIONS.some((r) => r.id === n)) errors.push(`${where}：邻居不存在 ${n}。`);
    for (const key of ['pop', 'development', 'order', 'belonging', 'autonomy', 'commerce']) if (!Number.isFinite(region[key])) errors.push(`${where}：${key} 不是数字。`);
  }
  for (const region of REGIONS) {
    for (const n of region.neighbors || []) {
      const other = REGIONS.find((r) => r.id === n);
      if (other && !other.neighbors.includes(region.id)) errors.push(`地图邻接不对称：${region.id} → ${n}。`);
    }
  }
  const adjacency = new Map(REGIONS.map((r) => [r.id, r.neighbors]));
  const visited = new Set();
  const stack = [REGIONS[0]?.id].filter(Boolean);
  while (stack.length) {
    const id = stack.pop();
    if (visited.has(id)) continue;
    visited.add(id);
    for (const n of adjacency.get(id) || []) stack.push(n);
  }
  if (REGIONS.length && visited.size !== REGIONS.length) errors.push('世界地图不连通。');

  const polityIds = new Set();
  for (const p of INITIAL_POLITIES) {
    if (polityIds.has(p.id)) errors.push(`邦国 id 重复：${p.id}。`);
    polityIds.add(p.id);
    if (!REGIONS.some((r) => r.id === p.capitalId)) errors.push(`邦国「${p.name || p.id}」的首都不在地图中。`);
  }
  if (INITIAL_POLITIES.filter((p) => p.isPlayer).length !== 1) errors.push('初始邦国必须且只能有一个玩家邦国。');
  if (REGIONS.some((r) => r.ownerId && !polityIds.has(r.ownerId))) errors.push('区域归属了不存在的邦国。');
  for (const region of REGIONS) {
    if (region.frontier && region.ownerId) errors.push(`边地 ${region.id} 不应有初始所有者。`);
  }

  // 幕僚
  const memberIds = new Set();
  for (const m of TEAM_SEED) {
    if (memberIds.has(m.id)) errors.push(`幕僚 id 重复：${m.id}。`);
    memberIds.add(m.id);
    if (!Array.isArray(m.tags) || m.tags.some((t) => !KNOWLEDGE_TAGS[t])) errors.push(`幕僚「${m.name || m.id}」含有未知专长。`);
  }

  // 事件
  const eventIds = new Set();
  for (const e of EVENTS) {
    if (eventIds.has(e.id)) errors.push(`事件 id 重复：${e.id}。`);
    eventIds.add(e.id);
    if (typeof e.apply !== 'function') errors.push(`事件 ${e.id} 缺少 apply 函数。`);
    if (e.when && typeof e.when !== 'function') errors.push(`事件 ${e.id} 的 when 必须是函数。`);
  }

  // 项目类型
  for (const [kind, handler] of Object.entries(PROJECT_TYPES)) {
    if (!PROJECT_KIND_REGISTRY.has(kind)) errors.push(`项目类型 ${kind} 已定义但未注册处理器。`);
  }
  for (const kind of PROJECT_KIND_REGISTRY.keys()) {
    if (!PROJECT_TYPES[kind]) errors.push(`项目类型 ${kind} 已注册处理器但缺少 PROJECT_TYPES 权重定义。`);
  }

  if (CULTURE_BRANCHES && Object.keys(CULTURE_BRANCHES).length === 0) warnings.push('文教树目前为空（内容包尚未接入）。');

  return { errors, warnings };
}

function checkUnlockObject(unlock, where, errors) {
  if (!unlock) return;
  if (unlock.type === 'policy' || unlock.type === 'culture') {
    const node = IDEA_MAP[unlock.id];
    if (!node || node.tree !== unlock.type) errors.push(`${where}：解锁条件引用了不存在的 ${unlock.type === 'policy' ? '方略' : '文教'} ${unlock.id}。`);
  } else if (unlock.type === 'polity') {
    if (!POLITY_FORMS[unlock.id]) errors.push(`${where}：解锁条件引用了不存在的国体 ${unlock.id}。`);
  } else if (unlock.type === 'tech') {
    if (!TECH_MAP[unlock.id]) errors.push(`${where}：解锁条件引用了不存在的科技 ${unlock.id}。`);
  } else {
    errors.push(`${where}：未知解锁条件类型 ${unlock.type}。`);
  }
}
