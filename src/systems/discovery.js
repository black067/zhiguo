// 「已知流派 / 未闻流派 / 访求」的单一来源。
// 初始已知、旧档迁移、界面可见性与访求方向全部从这里取；视图不自行复制流派清单或可见性规则。
// 本模块只读内容数据与 game（仅 discoverBranch 会写入 game.discoveries），不依赖 state.js，避免循环依赖。

import { POLICY_BRANCHES, CULTURE_BRANCHES, POLICIES, CULTURE, ALL_IDEAS, IDEA_MAP } from '../content/ideas.js';
import { TECH_BRANCHES, TECHS, TECH_MAP } from '../content/techs.js';
import { POLITY_FORMS } from '../content/polities.js';

/** 三类典籍的元信息：中文名、量词、未闻称谓、访求动作与日志分类。 */
export const DISCOVERY_KINDS = {
  policy: {
    id: 'policy',
    name: '方略',
    unit: '卷',
    noun: '制',
    unknownName: '未闻之制',
    exploreAction: '访求未闻之制',
    logCategory: '典籍',
    description: '治道、生计、军旅与邦交诸卷。',
  },
  culture: {
    id: 'culture',
    name: '文教',
    unit: '卷',
    noun: '文',
    unknownName: '未闻之文',
    exploreAction: '访求未闻之文',
    logCategory: '典籍',
    description: '文字、学术、信仰与礼俗诸卷。',
  },
  tech: {
    id: 'tech',
    name: '科技',
    unit: '门',
    noun: '术',
    unknownName: '未闻之术',
    exploreAction: '访求未闻之术',
    logCategory: '典籍',
    description: '农桑、水利、材料、医药与航海诸门。',
  },
};

export const DISCOVERY_KIND_IDS = Object.keys(DISCOVERY_KINDS);

/** 初始已知流派：方略治道、文教文字与传播、科技农桑。未知流派不由此暴露给界面。 */
export const INITIAL_DISCOVERIES = Object.freeze({
  policy: Object.freeze(['governance']),
  culture: Object.freeze(['c_writing']),
  tech: Object.freeze(['farming']),
});

const BRANCH_SOURCES = {
  policy: POLICY_BRANCHES,
  culture: CULTURE_BRANCHES,
  tech: TECH_BRANCHES,
};

const NODE_SOURCES = {
  policy: POLICIES,
  culture: CULTURE,
  tech: TECHS,
};

export function isDiscoveryKind(kind) {
  return Object.prototype.hasOwnProperty.call(DISCOVERY_KINDS, kind);
}

function branchSource(kind) {
  const source = BRANCH_SOURCES[kind];
  return source && typeof source === 'object' ? source : {};
}

function branchExists(kind, branchId) {
  return typeof branchId === 'string' && Object.prototype.hasOwnProperty.call(branchSource(kind), branchId);
}

const BRANCH_LISTS = new Map();

/** 某类典籍的全部分支元信息，按 order 升序、同 order 按内容定义顺序；结果缓存在模块内。 */
function branchList(kind) {
  if (BRANCH_LISTS.has(kind)) return BRANCH_LISTS.get(kind);
  const source = branchSource(kind);
  const list = Object.keys(source)
    .map((key, index) => {
      const branch = source[key] || {};
      const order = Number(branch.order);
      return {
        ...branch,
        id: branch.id || key,
        name: branch.name || branch.id || key,
        order: Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER,
        blurb: branch.blurb || '',
        _index: index,
      };
    })
    .sort((a, b) => a.order - b.order || a._index - b._index)
    .map(({ _index, ...branch }) => Object.freeze(branch));
  BRANCH_LISTS.set(kind, list);
  return list;
}

function cloneBranch(branch) {
  return { ...branch };
}

/** 初始已知流派（返回副本）。注意：这是新局的初始值，不是某局当前已知；判断某局用 isBranchDiscovered / getKnownBranches。 */
export function getDiscoveries() {
  const out = {};
  for (const kind of DISCOVERY_KIND_IDS) out[kind] = [...INITIAL_DISCOVERIES[kind]];
  return out;
}

/** 方略/文教节点是否已有任何进度（调查、定策、施行、走样、暂撤等都算）。可容忍旧档缺字段。 */
export function ideaHasProgress(state) {
  if (!state || typeof state !== 'object') return false;
  if (state.investigated === true) return true;
  if (state.investigation) return true;
  if (typeof state.status === 'string' && state.status && state.status !== 'locked') return true;
  if (Number(state.score) > 0 || Number(state.quality) > 0 || Number(state.deviation) > 0) return true;
  if (state.org) return true;
  if (state.projectId !== null && state.projectId !== undefined) return true;
  if (state.everActive === true || state.enactedOnce === true || state.firstCompletionDone === true) return true;
  if (state.redo === true) return true;
  if (state.completedTurn !== null && state.completedTurn !== undefined) return true;
  if (state.suspendedTurn !== null && state.suspendedTurn !== undefined) return true;
  if (Number(state.standingCost) > 0) return true;
  return false;
}

/** 科技转化/推广阶段是否有进度（在办、已成或留下分数/项目/完成季）。 */
export function techStageHasProgress(stage) {
  if (!stage || typeof stage !== 'object') return false;
  if (typeof stage.status === 'string' && stage.status && stage.status !== 'none') return true;
  if (Number(stage.score) > 0 || Number(stage.grade) > 0) return true;
  if (stage.projectId !== null && stage.projectId !== undefined) return true;
  if (stage.completedTurn !== null && stage.completedTurn !== undefined) return true;
  return false;
}

/** 科技是否已有任何进度（调查、研习、转化或推广）。可容忍旧档缺字段。 */
export function techHasProgress(state) {
  if (!state || typeof state !== 'object') return false;
  if (state.investigated === true) return true;
  if (state.investigation) return true;
  if (state.studied === true) return true;
  if (techStageHasProgress(state.conversion)) return true;
  if (techStageHasProgress(state.diffusion)) return true;
  return false;
}

function resolveIdeaKind(idea) {
  if (idea?.tree === 'culture') return 'culture';
  if (idea?.tree === 'policy') return 'policy';
  if (idea?.branch && Object.prototype.hasOwnProperty.call(CULTURE_BRANCHES, idea.branch)) return 'culture';
  return 'policy';
}

function sortIdsByBranchOrder(kind, ids) {
  const order = new Map(branchList(kind).map((branch, index) => [branch.id, index]));
  return [...new Set(ids)]
    .filter((id) => branchExists(kind, id))
    .sort((a, b) => (order.get(a) ?? Number.MAX_SAFE_INTEGER) - (order.get(b) ?? Number.MAX_SAFE_INTEGER));
}

/** 初始 ∪ 已有调查记录/非 locked 进度所在的流派（供迁移与补齐；容忍旧档缺 discoveries/ideas/techs 字段）。 */
export function deriveDiscoveriesFromProgress(game) {
  const out = getDiscoveries();
  const ideas = game && typeof game === 'object' ? game.ideas : null;
  if (ideas && typeof ideas === 'object') {
    for (const idea of ALL_IDEAS) {
      if (!idea?.branch) continue;
      if (!ideaHasProgress(ideas[idea.id])) continue;
      const kind = resolveIdeaKind(idea);
      if (!out[kind].includes(idea.branch)) out[kind].push(idea.branch);
    }
  }
  const techs = game && typeof game === 'object' ? game.techs : null;
  if (techs && typeof techs === 'object') {
    for (const tech of TECHS) {
      if (!tech?.branch) continue;
      if (!techHasProgress(techs[tech.id])) continue;
      if (!out.tech.includes(tech.branch)) out.tech.push(tech.branch);
    }
  }
  for (const kind of DISCOVERY_KIND_IDS) out[kind] = sortIdsByBranchOrder(kind, out[kind]);
  return out;
}

/** 规范化某局的已知流派：初始 ∪ 存档里合法且去重的记录 ∪ 已有进度所在流派；按分支 order 排序。不修改入参。 */
export function normalizeDiscoveries(game) {
  const out = getDiscoveries();
  const stored = game && typeof game === 'object' ? game.discoveries : null;
  if (stored && typeof stored === 'object') {
    for (const kind of DISCOVERY_KIND_IDS) {
      const list = Array.isArray(stored[kind]) ? stored[kind] : [];
      for (const id of list) {
        if (branchExists(kind, id) && !out[kind].includes(id)) out[kind].push(id);
      }
    }
  }
  const derived = deriveDiscoveriesFromProgress(game);
  for (const kind of DISCOVERY_KIND_IDS) {
    for (const id of derived[kind]) if (!out[kind].includes(id)) out[kind].push(id);
    out[kind] = sortIdsByBranchOrder(kind, out[kind]);
  }
  return out;
}

/** 把某流派写入已知（规范化并去重）。返回是否为本次新得。 */
export function discoverBranch(game, kind, branchId) {
  if (!game || typeof game !== 'object') return false;
  if (!isDiscoveryKind(kind) || !branchExists(kind, branchId)) return false;
  const next = normalizeDiscoveries(game);
  const isNew = !next[kind].includes(branchId);
  if (isNew) next[kind].push(branchId);
  next[kind] = sortIdsByBranchOrder(kind, next[kind]);
  game.discoveries = next;
  return isNew;
}

/** 某局某类典籍的已知流派（分支对象，按 order 升序；至少含 id/name/order/blurb）。 */
export function getKnownBranches(game, kind) {
  if (!isDiscoveryKind(kind)) return [];
  const known = new Set(normalizeDiscoveries(game)[kind]);
  return branchList(kind).filter((branch) => known.has(branch.id)).map(cloneBranch);
}

/** 某局某类典籍的未知流派（分支对象，按 order 升序）。界面只应据此判断“是否还有”，不得展示名称或总数。 */
export function getUnknownBranches(game, kind) {
  if (!isDiscoveryKind(kind)) return [];
  const known = new Set(normalizeDiscoveries(game)[kind]);
  return branchList(kind).filter((branch) => !known.has(branch.id)).map(cloneBranch);
}

export function isBranchDiscovered(game, kind, branchId) {
  if (!isDiscoveryKind(kind) || !branchExists(kind, branchId)) return false;
  return normalizeDiscoveries(game)[kind].includes(branchId);
}

function inEffect(game, ideaId) {
  return game?.ideas?.[ideaId]?.status === 'active';
}

/**
 * 方略/文教节点可见性（纯显示规则，不影响引擎动作）：
 * ① 已调查或有任何进度；② tier<=1；③ conditions.policies 非空且全部在行；
 * ④ conditions.policies 为空且同流派存在更低层节点在行。未知流派下的一律不可见。
 */
export function isIdeaNodeVisible(game, idea) {
  if (typeof idea === 'string') idea = IDEA_MAP[idea];
  if (!idea || typeof idea !== 'object') return false;
  const kind = resolveIdeaKind(idea);
  if (!isBranchDiscovered(game, kind, idea.branch)) return false;
  if (ideaHasProgress(game?.ideas?.[idea.id])) return true;
  const tier = Number(idea.tier) || 0;
  if (tier <= 1) return true;
  const policies = Array.isArray(idea.conditions?.policies) ? idea.conditions.policies : [];
  if (policies.length > 0) return policies.every((id) => inEffect(game, id));
  const nodes = NODE_SOURCES[kind] || [];
  return nodes.some((other) => other.id !== idea.id
    && other.branch === idea.branch
    && (Number(other.tier) || 0) < tier
    && inEffect(game, other.id));
}

/**
 * 科技节点可见性（纯显示规则）：
 * ① 已调查/已研习/转化或推广有进度；② tier<=1；③ prereqs 非空且全部已研习（studied===true）；
 * ④ prereqs 为空且同流派存在更低层节点已研习。未知流派下的一律不可见。
 */
export function isTechNodeVisible(game, tech) {
  if (typeof tech === 'string') tech = TECH_MAP[tech];
  if (!tech || typeof tech !== 'object') return false;
  if (!isBranchDiscovered(game, 'tech', tech.branch)) return false;
  if (techHasProgress(game?.techs?.[tech.id])) return true;
  const tier = Number(tech.tier) || 0;
  if (tier <= 1) return true;
  const studied = (id) => game?.techs?.[id]?.studied === true;
  const prereqs = Array.isArray(tech.prereqs) ? tech.prereqs : [];
  if (prereqs.length > 0) return prereqs.every(studied);
  return TECHS.some((other) => other.id !== tech.id
    && other.branch === tech.branch
    && (Number(other.tier) || 0) < tier
    && studied(other.id));
}

function sortNodes(nodes) {
  return nodes
    .map((node, index) => ({ node, index }))
    .sort((a, b) => (Number(a.node.tier) || 0) - (Number(b.node.tier) || 0)
      || (Number(a.node.order) || 0) - (Number(b.node.order) || 0)
      || a.index - b.index)
    .map((entry) => entry.node);
}

/** 某卷某流派的可见节点（内容节点对象，按 tier、order 升序）。未知流派或未知分支返回空数组。 */
export function visibleIdeaNodes(game, tree, branchId) {
  if (tree !== 'policy' && tree !== 'culture') return [];
  const nodes = NODE_SOURCES[tree] || [];
  return sortNodes(nodes.filter((idea) => idea.branch === branchId && isIdeaNodeVisible(game, idea)));
}

/** 某门科技的可见节点（内容节点对象，按 tier、order 升序）。未知流派或未知分支返回空数组。 */
export function visibleTechNodes(game, branchId) {
  return sortNodes(TECHS.filter((tech) => tech.branch === branchId && isTechNodeVisible(game, tech)));
}

/**
 * 可见国体：当前国体 + requirements.policies 非空且全部在行的非当前国体，保持 POLITY_FORMS 的定义顺序。
 * 不因合法性、派系、府库、科技等其它条件隐藏——那些仍由 formChecklist / formBlockers 在条件清单里显示。
 * 离任的旧制（如部落联盟 requirements 为空）不再作为“可议新制”反复出现，避免改制后的朝堂永久挂回旧制的文书。
 */
export function getVisiblePolityForms(game) {
  const currentForm = game?.polities?.[game?.playerId]?.form;
  return Object.values(POLITY_FORMS).filter((form) => {
    if (!form || !form.id) return false;
    if (form.id === currentForm) return true;
    const policies = Array.isArray(form.requirements?.policies) ? form.requirements.policies : [];
    return policies.length > 0 && policies.every((id) => inEffect(game, id));
  });
}

/**
 * 访求方向：不看人，按该 kind 未知流派的既定顺序（分支 order 最小者）取下一个，确定性、无随机。
 * 返回分支对象；无未知流派返回 null。仅供引擎/测试使用。
 */
export function pickExploreBranch(game, kind) {
  if (!isDiscoveryKind(kind)) return null;
  const unknown = getUnknownBranches(game, kind);
  return unknown.length ? cloneBranch(unknown[0]) : null;
}

/** 访求任务的展示用目标名：「未闻之制 / 未闻之文 / 未闻之术」。 */
export function exploreMissionTargetName(kind) {
  return DISCOVERY_KINDS[kind]?.unknownName || '未闻';
}
