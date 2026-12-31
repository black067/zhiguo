// 典籍谱系共用零件：卷别与卷内状态、卷签、谱系节点卡、外篇求遗、折叠档案。
// 只负责排版与界面状态；流派已知与否、节点可见与否一律来自 systems/discovery.js，
// 不在此处复制任何流派初始值或可见性规则。谱系次序与“承 X”只是把引擎已判可见的条目读起来更顺。

import { h } from '../dom.js';
import { num } from '../format.js';
import { findInvestigationMission } from '../parts.js';
import { ideaStateLabel } from '../../systems/selectors.js';
import {
  getKnownBranches, getUnknownBranches, visibleIdeaNodes, visibleTechNodes,
} from '../../systems/discovery.js';
import { ALL_IDEAS, IDEA_BRANCHES, IDEA_MAP } from '../../content/ideas.js';
import { TECH_BRANCHES, TECHS, TECH_MAP } from '../../content/techs.js';

function newSection() {
  return { overview: true, branch: null, selected: null };
}

/**
 * 取得（并在缺少时补齐）app.ui.lexicon 结构：
 * { tab, policy:{overview,branch,selected}, culture:{...}, tech:{...}, folds, readBranches }。
 * folds / readBranches 只是本视图自用的小状态（折叠开合、“新到”已阅），不参与朝堂流转，也不写入存档。
 */
export function lexiconUi(app, fallbackTab = 'policy') {
  let ui = app.ui && app.ui.lexicon;
  if (!ui) {
    if (typeof app.uiGet === 'function') {
      ui = app.uiGet('lexicon', () => ({}));
    } else {
      if (!app.ui) app.ui = {};
      if (!app.ui.lexicon) app.ui.lexicon = {};
      ui = app.ui.lexicon;
    }
  }
  if (ui.tab !== 'policy' && ui.tab !== 'culture') ui.tab = fallbackTab === 'culture' ? 'culture' : 'policy';
  for (const key of ['policy', 'culture', 'tech']) {
    if (!ui[key] || typeof ui[key] !== 'object') ui[key] = newSection();
    const section = ui[key];
    if (typeof section.overview !== 'boolean') section.overview = !section.branch;
    if (section.branch === undefined) section.branch = null;
    if (section.selected === undefined) section.selected = null;
  }
  if (!ui.folds || typeof ui.folds !== 'object') ui.folds = {};
  if (!ui.readBranches || typeof ui.readBranches !== 'object') ui.readBranches = {};
  return ui;
}

/**
 * 兼容两种外壳：store 提供 openLexicon 时全交给它（它负责 route / focus）；
 * 尚未提供时在本地按同一契约修改 app.ui.lexicon 并重绘。
 */
export function lexiconGo(app, patch) {
  if (typeof app.openLexicon === 'function') {
    app.openLexicon(patch);
    return;
  }
  const requested = patch && (patch.tab === 'policy' || patch.tab === 'culture' || patch.tab === 'tech') ? patch.tab : null;
  const baseTab = requested === 'culture' ? 'culture' : (requested === 'tech' ? 'policy' : (requested || 'policy'));
  const ui = lexiconUi(app, baseTab);
  if (requested === 'policy' || requested === 'culture') ui.tab = requested;
  const kind = requested || (ui.tab === 'culture' ? 'culture' : 'policy');
  const section = kind === 'tech' ? ui.tech : ui[kind];
  const has = (key) => Boolean(patch) && Object.prototype.hasOwnProperty.call(patch, key);
  if (has('branch')) section.branch = patch.branch;
  if (has('selected')) section.selected = patch.selected;
  if (has('overview')) section.overview = Boolean(patch.overview);
  else if (has('branch') || has('selected')) section.overview = false;
  if (kind === 'tech' && app.route !== 'tech') {
    app.route = 'tech';
    app.focusMain = true;
  } else if (kind !== 'tech' && app.route !== 'policy') {
    app.route = 'policy';
    app.focusMain = true;
  }
  app.render();
}

export function switchLexiconTab(app, tab) {
  lexiconGo(app, { tab: tab === 'culture' ? 'culture' : 'policy' });
}

export function openLexiconOverview(app, kind) {
  lexiconGo(app, { tab: kind, branch: null, selected: null, overview: true });
}

export function enterLexiconBranch(app, kind, branchId) {
  // 新到流派点入即消：入卷之前记下已阅。
  markBranchRead(app, kind, branchId);
  lexiconGo(app, { tab: kind, branch: branchId, selected: null, overview: false });
}

export function selectLexiconNode(app, kind, nodeId) {
  lexiconGo(app, { tab: kind, selected: nodeId });
}

function branchReadKey(kind, branchId) {
  return `${kind}:${branchId}`;
}

/** 记下某卷已阅（只活在本次 app.ui）。 */
export function markBranchRead(app, kind, branchId) {
  if (!branchId) return;
  const ui = lexiconUi(app, kind === 'culture' ? 'culture' : 'policy');
  ui.readBranches[branchReadKey(kind, branchId)] = true;
}

/**
 * 新到：该流派是访求带回的（编年里有 discovered 记录），且本次会话尚未点入过。
 * 初始流派没有这种编年记录，所以不会误标。
 */
export function branchIsNew(app, kind, branchId) {
  const ui = lexiconUi(app, kind === 'culture' ? 'culture' : 'policy');
  if (ui.readBranches[branchReadKey(kind, branchId)]) return false;
  const game = app.game;
  const chronicle = Array.isArray(game.chronicle) ? game.chronicle : [];
  return chronicle.some((entry) => entry && entry.discovered === true && entry.discovery
    && entry.discovery.kind === kind && entry.discovery.branchId === branchId);
}

function branchFallback(kind, id) {
  const map = kind === 'tech' ? TECH_BRANCHES : IDEA_BRANCHES;
  return map[id] || {};
}

/** 已知流派（元信息对象数组，按引擎给出的顺序）。只来自 discovery。 */
export function knownBranchEntries(game, kind) {
  const raw = getKnownBranches(game, kind);
  const list = Array.isArray(raw) ? raw : [];
  return list.map((entry) => {
    if (typeof entry === 'string') {
      const meta = branchFallback(kind, entry);
      return { ...meta, id: entry, name: meta.name || entry };
    }
    return entry;
  }).filter((entry) => entry && typeof entry === 'object' && entry.id);
}

/** 该卷可见节点（对象数组）。只来自 discovery，保持引擎排好的顺序。 */
export function visibleNodes(game, kind, branchId) {
  if (kind === 'tech') {
    const raw = visibleTechNodes(game, branchId);
    return (Array.isArray(raw) ? raw : [])
      .map((entry) => (typeof entry === 'string' ? TECH_MAP[entry] : entry))
      .filter(Boolean);
  }
  const raw = visibleIdeaNodes(game, kind, branchId);
  return (Array.isArray(raw) ? raw : [])
    .map((entry) => (typeof entry === 'string' ? IDEA_MAP[entry] : entry))
    .filter(Boolean);
}

export function ideaStatusOf(game, ideaId) {
  const state = game.ideas && game.ideas[ideaId];
  if ((!state || !state.investigated) && findInvestigationMission(game, 'idea', ideaId)) return '调查中';
  if (!state) return '未调查';
  return ideaStateLabel(state, Boolean(state.investigated));
}

export function techStatusOf(game, techId) {
  const state = game.techs && game.techs[techId];
  if ((!state || !state.investigated) && findInvestigationMission(game, 'tech', techId)) return '调查中';
  if (!state) return '未调查';
  if (!state.investigated) return '未调查';
  // 克制短词：未习 / 已习 / 转化中 / 已成 / 推广中 / 已行。
  if (state.diffusion && state.diffusion.status === 'done') return '已行';
  if (state.diffusion && state.diffusion.status === 'active') return '推广中';
  if (state.conversion && state.conversion.status === 'done') return '已成';
  if (state.conversion && state.conversion.status === 'active') return '转化中';
  if (state.studied) return '已习';
  return '未习';
}

/** 该条目是否正有调查在途（状态短词、档案栏与在途说明共用的同一口径）。 */
export function investigationInTransit(game, targetType, targetId) {
  return findInvestigationMission(game, targetType, targetId);
}

/**
 * 已有着落：方略/文教为在行、走样、施行中、暂撤；科技为已研习或已进入转化/推广。
 * 其余可见节点（未调查、待定策、未习）还在谱系的前沿。只用于印章与排版，不决定可见性。
 */
export function isSettled(kind, game, node) {
  if (kind === 'tech') {
    const state = game.techs && game.techs[node.id];
    if (!state || !state.investigated) return false;
    return Boolean(state.studied
      || (state.conversion && state.conversion.status !== 'none')
      || (state.diffusion && state.diffusion.status !== 'none'));
  }
  const state = game.ideas && game.ideas[node.id];
  if (!state || !state.investigated) return false;
  return ['active', 'astray', 'enacting', 'suspended'].includes(state.status);
}

/** 卷签上的极简状态：只说正在发生的事，不显示任何总数或进度。 */
function branchMiniStatus(kind, game, branchId) {
  const parts = [];
  if (kind === 'tech') {
    const diffs = TECHS.filter((tech) => tech.branch === branchId && game.techs?.[tech.id]?.diffusion?.status === 'done').length;
    const converts = TECHS.filter((tech) => {
      const state = game.techs?.[tech.id];
      if (!state || tech.branch !== branchId) return false;
      return state.conversion?.status === 'done' && state.diffusion?.status !== 'done';
    }).length;
    const transit = (game.missions || []).filter((mission) => mission?.type === 'investigate'
      && mission.targetType === 'tech' && TECH_MAP[mission.targetId]?.branch === branchId).length;
    if (diffs) parts.push(`已行 ${diffs}`);
    if (converts) parts.push(`已成 ${converts}`);
    if (transit) parts.push(`在途 ${transit}`);
    return parts.join(' · ');
  }
  const ideas = ALL_IDEAS.filter((idea) => idea.tree === kind && idea.branch === branchId);
  const running = ideas.filter((idea) => {
    const status = game.ideas?.[idea.id]?.status;
    return status === 'active' || status === 'enacting';
  }).length;
  const astray = ideas.filter((idea) => game.ideas?.[idea.id]?.status === 'astray').length;
  const transit = (game.missions || []).filter((mission) => mission?.type === 'investigate'
    && mission.targetType !== 'tech' && IDEA_MAP[mission.targetId]?.tree === kind
    && IDEA_MAP[mission.targetId]?.branch === branchId).length;
  if (running) parts.push(`在行 ${running}`);
  if (astray) parts.push(`走样 ${astray}`);
  if (transit) parts.push(`在途 ${transit}`);
  return parts.join(' · ');
}

export function branchChip(app, kind, branch) {
  const status = branchMiniStatus(kind, app.game, branch.id);
  const isNew = branchIsNew(app, kind, branch.id);
  const fkey = kind === 'tech' ? `tech-branch-${branch.id}` : `idea-branch-${kind}-${branch.id}`;
  return h('button', {
    class: 'lexicon-chip',
    type: 'button',
    fkey,
    on: { click: () => enterLexiconBranch(app, kind, branch.id) },
  },
  h('span', { class: 'lexicon-chip-top' },
    h('span', { class: 'lexicon-chip-name', text: branch.name || branch.id }),
    isNew ? h('span', { class: 'lexicon-chip-new', text: '新到' }) : null),
  branch.blurb ? h('span', { class: 'lexicon-chip-blurb', text: branch.blurb }) : null,
  status ? h('span', { class: 'lexicon-chip-state', text: status }) : null);
}

export function clipText(value, max = 44) {
  const chars = [...String(value ?? '')];
  if (chars.length <= max) return chars.join('');
  return `${chars.slice(0, max).join('')}…`;
}

// ---------------------------------------------------------------------------
// 谱系：谁从谁下面长出来

/**
 * 该条目当前的“父制”（只列已在行/已习的前置）。
 * 仅用于谱系排布与“承 X”文字，不是可见性判断——可见与否只认 discovery。
 */
export function nodeParents(kind, game, node) {
  if (kind === 'tech') {
    const prereqs = Array.isArray(node.prereqs) ? node.prereqs : [];
    // 只认内容里写明的真实前置。没有前置的可见节点独立成根，不为了排版硬安一个“承”。
    return prereqs.length && prereqs.every((id) => game.techs?.[id]?.studied === true) ? prereqs.slice() : [];
  }
  const policies = Array.isArray(node.conditions?.policies) ? node.conditions.policies : [];
  // 同上：仅列明 policy 前置。可见性规则对“无前置的高层条目”的放宽由 discovery 负责，
  // 不意味着它在内容上从属于某个更低层条目。
  return policies.length && policies.every((id) => game.ideas?.[id]?.status === 'active') ? policies.slice() : [];
}

export function nodeParentNames(kind, game, node) {
  const map = kind === 'tech' ? TECH_MAP : IDEA_MAP;
  return nodeParents(kind, game, node).map((id) => map[id]?.name || id);
}

/**
 * 把已判可见的节点排成一条可读的谱系：根在前，子条紧随其父，返回 [{ node, depth }]。
 * 子条带 depth（缩进层级）；多父的条目只出现一次。
 */
export function genealogyOrder(kind, game, nodes) {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const parentIds = new Map(nodes.map((node) => [
    node.id,
    nodeParents(kind, game, node).filter((id) => byId.has(id) && id !== node.id),
  ]));
  const childrenOf = new Map(nodes.map((node) => [node.id, []]));
  const roots = [];
  for (const node of nodes) {
    const parents = parentIds.get(node.id) || [];
    if (!parents.length) {
      roots.push(node);
      continue;
    }
    for (const id of parents) childrenOf.get(id).push(node);
  }
  const depthMemo = new Map();
  const depthOf = (id, stack) => {
    if (depthMemo.has(id)) return depthMemo.get(id);
    if (stack.has(id)) return 0;
    stack.add(id);
    const parents = parentIds.get(id) || [];
    const depth = parents.length ? 1 + Math.max(...parents.map((parent) => depthOf(parent, stack))) : 0;
    stack.delete(id);
    depthMemo.set(id, depth);
    return depth;
  };
  const ordered = [];
  const seen = new Set();
  const visit = (node) => {
    if (seen.has(node.id)) return;
    seen.add(node.id);
    ordered.push({ node, depth: Math.min(depthOf(node.id, new Set()), 4) });
    for (const child of childrenOf.get(node.id) || []) visit(child);
  };
  for (const root of roots) visit(root);
  for (const node of nodes) visit(node); // 兜底：环或孤儿
  return ordered;
}

/** 未调查条目的来由短句（已调查后条件清单自会说明，不再重复）。 */
export function nodeReasonText(kind, game, node) {
  if (kind === 'tech') {
    const state = game.techs?.[node.id];
    if (state && state.investigated) return '';
    const parents = nodeParentNames(kind, game, node);
    return parents.length ? `${parents.join('、')}已习，此术可习。` : '';
  }
  const state = game.ideas?.[node.id];
  if (state && state.investigated) return '';
  const parents = nodeParentNames(kind, game, node);
  return parents.length ? `${parents.join('、')}既行，此条可议。` : '';
}

/** 节点卡：名称、状态短词、已调查后的一句摘要；“承 X”小字只在有已行/已习前置时出现。 */
export function nodeCard(app, kind, node, selected) {
  const game = app.game;
  const state = kind === 'tech' ? game.techs?.[node.id] : game.ideas?.[node.id];
  const investigated = Boolean(state && state.investigated);
  const status = kind === 'tech' ? techStatusOf(game, node.id) : ideaStatusOf(game, node.id);
  const summary = investigated ? clipText(node.summary || '', 44) : '';
  const parents = nodeParentNames(kind, game, node);
  const settled = isSettled(kind, game, node);
  const alertSeal = kind !== 'tech' && state && state.status === 'astray';
  const stateClass = settled
    ? `lexicon-node-state is-seal${alertSeal ? ' is-alert' : ''}`
    : 'lexicon-node-state';
  const classes = ['lexicon-node'];
  if (selected) classes.push('is-selected');
  if (!investigated) classes.push('is-uninvestigated');
  const fkey = kind === 'tech' ? `tech-node-${node.id}` : `idea-node-${node.id}`;
  return h('button', {
    class: classes.join(' '),
    type: 'button',
    'aria-pressed': selected ? 'true' : 'false',
    fkey,
    on: { click: () => selectLexiconNode(app, kind, node.id) },
  },
  parents.length ? h('span', { class: 'lexicon-node-lineage', text: `承 ${parents.join('、')}` }) : null,
  h('span', { class: 'lexicon-node-name', text: node.name || '—' }),
  h('span', { class: stateClass, text: status }),
  summary ? h('span', { class: 'lexicon-node-summary', text: summary }) : null);
}

// ---------------------------------------------------------------------------
// 求遗：总览里的一册“外篇”，卷内页边的一行小字

const EXPLORE_HINT = {
  policy: '尚有未闻之制，可在议所遣人访求。',
  culture: '尚有未闻之文，可在议所遣人访求。',
  tech: '尚有未闻之术，可在议所遣人访求。',
};

const UNKNOWN_NOUN = { policy: '制', culture: '文', tech: '术' };

function unknownRemains(game, kind) {
  const unknown = getUnknownBranches(game, kind);
  return Array.isArray(unknown) && unknown.length > 0;
}

function inTransitLines(game, kind) {
  return (game.missions || [])
    .filter((mission) => mission && mission.type === 'explore' && mission.targetType === kind)
    .map((mission) => `已遣人求遗，尚余 ${num(mission.turnsLeft)} 季。`);
}

/**
 * 总览书架上的“外篇 · 未录之卷”：只在还有未闻流派时出现；
 * 查阅只读——这里只是一条不可点的存在提示，访求在议所办理；在途时只记一行。
 */
export function blankVolumeCard(app, kind) {
  const game = app.game;
  if (!unknownRemains(game, kind)) return null;
  const lines = inTransitLines(game, kind);
  if (lines.length) {
    return h('li', { class: 'lexicon-chip-slot' },
      h('div', { class: 'lexicon-chip lexicon-chip-blank is-readonly is-transit' },
        h('span', { class: 'lexicon-chip-top' },
          h('span', { class: 'lexicon-chip-name', text: '外篇' }),
          h('span', { class: 'lexicon-chip-unrecorded', text: '未录之卷' })),
        h('span', { class: 'lexicon-chip-blurb', text: lines.join(' ') })));
  }
  return h('li', { class: 'lexicon-chip-slot' },
    h('div', { class: 'lexicon-chip lexicon-chip-blank is-readonly' },
    h('span', { class: 'lexicon-chip-top' },
      h('span', { class: 'lexicon-chip-name', text: '外篇' }),
      h('span', { class: 'lexicon-chip-unrecorded', text: '未录之卷' })),
    h('span', { class: 'lexicon-chip-blank-line', text: `尚有未闻之${UNKNOWN_NOUN[kind] || '制'}。` })));
}

/** 卷内的页边小注：只有“求遗”二字与一句短句，不可点；在途时只记在途。 */
export function branchExploreNote(app, kind) {
  const game = app.game;
  if (!unknownRemains(game, kind)) return null;
  const lines = inTransitLines(game, kind);
  if (lines.length) {
    return h('p', { class: 'lexicon-margin-note' },
      h('span', { class: 'lexicon-margin-mark', text: '求遗' }),
      h('span', { class: 'lexicon-margin-text', text: lines.join(' ') }));
  }
  return h('p', { class: 'lexicon-margin-note' },
    h('span', { class: 'lexicon-margin-mark', text: '求遗' }),
    h('span', { class: 'lexicon-margin-text', text: EXPLORE_HINT[kind] || EXPLORE_HINT.policy }));
}

// ---------------------------------------------------------------------------
// 档案与页边

/** 卷内是否还有未到可见时机的条目：只比较数量，不推断、不列出、不显示数量。 */
export function hasHiddenPages(game, kind, branchId, visibleCount) {
  const total = kind === 'tech'
    ? TECHS.filter((tech) => tech.branch === branchId).length
    : ALL_IDEAS.filter((idea) => idea.tree === kind && idea.branch === branchId).length;
  return total > visibleCount;
}

/** 带标题的档案小节（纯文字标题，不用可点击的折叠）。 */
export function detailSection(title, ...children) {
  return h('section', { class: 'lexicon-detail-section' },
    title ? h('h3', { class: 'lexicon-detail-subhead', text: title }) : null,
    ...children);
}

export function emptyDetail() {
  return h('aside', { class: 'lexicon-detail is-empty', 'aria-label': '条目档案' },
    h('p', { class: 'lexicon-quiet', text: '未选条目。' }));
}

/**
 * 默认收起的档案折叠区（<details>/<summary> 原生可键盘操作）。
 * 开合状态按 key 记在 ui.lexicon.folds，重绘后仍保持；首次一律收起。
 */
export function fold(app, key, summaryText, ...children) {
  const ui = lexiconUi(app, 'policy');
  const startOpen = Boolean(ui.folds[key]);
  const details = h('details', { class: 'lexicon-fold', open: startOpen ? true : null },
    h('summary', { class: 'lexicon-fold-summary', text: summaryText }),
    h('div', { class: 'lexicon-fold-body' }, ...children));
  details.addEventListener('toggle', () => {
    const state = app.ui && app.ui.lexicon;
    if (!state) return;
    if (!state.folds || typeof state.folds !== 'object') state.folds = {};
    state.folds[key] = details.open;
  });
  return details;
}
