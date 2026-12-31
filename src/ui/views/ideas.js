// 典籍 · 方略 / 文教：先见案上诸卷（只列已知流派）；入卷后是一卷谱系——
// 已行的父制下面长出继起之制，未到可见时机的条目连名字都不出现。
// 档案随史料调查渐次展开；未调查不泄露条件、效果、走样之弊、项目基准与史档。

import { h } from '../dom.js';
import { capacityFullReason, checklist, emptyText, facts, viewHead } from '../parts.js';
import {
  historyArchive, ideaStandingFacts, investigationArchive, investigationBlock, prototypeRow,
} from '../blocks.js';
import { describeSelectionStructure } from '../../systems/effects.js';
import { ideaChecklist, ideaStateLabel } from '../../systems/selectors.js';
import { IDEA_BRANCHES } from '../../content/ideas.js';
import { TREE_LABELS, num, tagText, textList } from '../format.js';
import {
  blankVolumeCard, branchChip, branchExploreNote, detailSection, emptyDetail, fold, genealogyOrder,
  hasHiddenPages, investigationInTransit, knownBranchEntries, lexiconUi, markBranchRead, nodeCard, nodeReasonText,
  openLexiconOverview, switchLexiconTab, visibleNodes,
} from './lexicon-blocks.js';

function listBlock(lines, emptyValue) {
  const list = textList(lines);
  if (!list.length) return emptyText(emptyValue);
  return h('ul', { class: 'lexicon-list' }, list.map((line) => h('li', { text: line })));
}

function renderOverview(app, kind, branches) {
  const section = h('section', { class: 'lexicon-overview', 'aria-labelledby': 'lexicon-overview-title' });
  section.append(h('h2', { class: 'lexicon-section-title', id: 'lexicon-overview-title', text: '案上诸卷' }));
  const items = branches.map((branch) => h('li', { class: 'lexicon-chip-slot' }, branchChip(app, kind, branch)));
  // 书架上那册没有题签的“外篇”：只在还有未闻流派时出现。
  const blank = blankVolumeCard(app, kind);
  if (blank) items.push(blank);
  if (!items.length) {
    section.append(h('p', { class: 'lexicon-quiet', text: '此卷尚无可阅之流派。' }));
    return section;
  }
  section.append(h('ul', { class: 'lexicon-chips' }, items));
  return section;
}

function renderIdeaDetail(app, idea, state) {
  const game = app.game;
  const investigated = Boolean(state && state.investigated);
  const inTransit = investigated ? null : investigationInTransit(game, 'idea', idea.id);
  const statusText = investigated ? ideaStateLabel(state, true) : (inTransit ? '调查中' : '未调查');
  const statusTone = !investigated ? (inTransit ? 'is-ink' : 'is-quiet') : (state.status === 'astray' ? 'is-alert' : 'is-ink');
  const box = h('aside', { class: 'lexicon-detail', 'aria-label': `${idea.name || '条目'}档案` });
  box.append(h('div', { class: 'lexicon-detail-head' },
    h('h2', { class: 'lexicon-detail-title', text: idea.name || '—' }),
    h('span', { class: `lexicon-status ${statusTone}`, text: statusText })));
  box.append(h('p', { class: 'lexicon-detail-summary', text: idea.summary || '尚待查考' }));

  // 未调查：只有名称、状态、卷面摘要（若有来由则述明）与调查操作。
  if (!investigated) {
    const reason = nodeReasonText(idea.tree || 'policy', game, idea);
    if (reason) box.append(h('p', { class: 'lexicon-reason', text: reason }));
    if (!inTransit) box.append(h('p', { class: 'lexicon-quiet', text: '尚无调查档案。' }));
    box.append(h('section', { class: 'lexicon-detail-section' },
      investigationBlock(app, { targetType: 'idea', targetId: idea.id, tags: idea.tags, state })));
    return box;
  }

  // 已调查：条件、在办/在行事实、效果、走样、调查档案依次展开。
  // 查阅只读：定策、重议、暂撤、复行都在议所办理，这里没有任何动作按钮。
  box.append(detailSection('条件清单', checklist(ideaChecklist(game, idea.id))));
  const status = state.status;
  if (status === 'enacting') {
    const project = (game.projects || []).find((p) => p.kind === 'policy' && p.targetId === idea.id && p.status === 'active');
    box.append(detailSection('施行在办',
      project
        ? facts([
          ['官署', describeSelectionStructure(project.org)],
          ['进度', `${num(project.progress, 1)}%`],
          ['每季费用', `${num(project.costPerTurn)} 金`],
        ])
        : h('p', { class: 'lexicon-detail-text', text: '官署在办。' }),
      h('p', { class: 'lexicon-quiet', text: '官署调度在议所办理。' })));
  } else if (status === 'active' || status === 'astray' || status === 'suspended') {
    box.append(detailSection('施行记录', ideaStandingFacts(state) || emptyText('尚未施行。')));
    box.append(detailSection('官署调度', h('p', { class: 'lexicon-quiet', text: '重议、暂撤与复行在议所办理。' })));
  } else {
    // 已调查、尚未定策：定策是议所的决定，本页不设定策按钮或组织选择器。
    // 条件未备时只列条件清单，不催促；条件全备时述明它会在议所自呈案上。
    const checks = ideaChecklist(game, idea.id);
    if (checks.length && checks.every((check) => check.met)) {
      const cap = capacityFullReason(game, 1);
      box.append(detailSection('定策',
        h('p', { class: 'lexicon-detail-text', text: '定策在议所：若条件与容量皆备，此策自呈案上。' }),
        cap ? h('p', { class: 'lexicon-quiet', text: cap }) : null));
    }
  }
  box.append(detailSection('施行后效果', listBlock(idea.effectsText, '未列明效果。')));

  const distortionText = idea.distortionText || idea.distortion?.text || '';
  const extraCost = idea.distortion?.extraCost;
  box.append(detailSection('走样之弊',
    distortionText ? h('p', { class: 'lexicon-detail-text', text: distortionText }) : emptyText('未列明。'),
    Number(extraCost) > 0
      ? h('p', { class: 'lexicon-quiet', text: `走样时每季额外维护：${num(extraCost)} × 偏差/100 金。` })
      : null));
  box.append(detailSection('调查档案', investigationArchive(state)));

  // 历史原型、史例、可鉴、局限与来源一律收入默认收起的 <details>。
  box.append(fold(app, `idea-history-${idea.id}`, '历史档案与来源',
    prototypeRow(idea.prototype),
    historyArchive(idea.history)));

  const branchName = IDEA_BRANCHES[idea.branch]?.name || idea.branch || '—';
  box.append(fold(app, `idea-baseline-${idea.id}`, '条目基准', facts([
    ['所属', `${TREE_LABELS[idea.tree] || idea.tree || '—'} · ${branchName}`],
    ['层级', `第 ${num(idea.tier)} 层`],
    ['标签', tagText(idea.tags) || '—'],
    ['项目基准', `历时 ${num(idea.project?.duration)} 季 · 基准费用 ${num(idea.project?.cost)} 金 · 难度 ${num(idea.project?.difficulty)}`],
  ])));
  return box;
}

function renderBranch(app, kind, branch, sectionState) {
  const game = app.game;
  markBranchRead(app, kind, branch.id);
  const nodes = visibleNodes(game, kind, branch.id);
  const ordered = genealogyOrder(kind, game, nodes);
  // 入卷即见第一条的档案，不让右栏空着；玩家仍可点其他条目。
  const selectedId = nodes.some((node) => node.id === sectionState.selected)
    ? sectionState.selected
    : (ordered[0]?.node.id || null);
  const selectedNode = selectedId ? nodes.find((node) => node.id === selectedId) : null;

  const wrap = h('div', { class: 'lexicon-branch' });
  wrap.append(h('div', { class: 'lexicon-branch-head' },
    h('button', {
      class: 'lexicon-back', type: 'button', fkey: 'lexicon-back-overview',
      on: { click: () => openLexiconOverview(app, kind) },
    }, '← 案上诸卷'),
    h('div', { class: 'lexicon-branch-titlebox' },
      h('h2', { class: 'lexicon-branch-name', text: branch.name || branch.id }),
      branch.blurb ? h('p', { class: 'lexicon-branch-blurb', text: branch.blurb }) : null)));

  const nodesEl = h('div', { class: 'lexicon-nodes', role: 'region', 'aria-label': `${branch.name || '本卷'}条目` });
  if (!nodes.length) {
    nodesEl.append(h('p', { class: 'lexicon-quiet', text: '此卷暂无可阅之条目。' }));
  } else {
    // 谱系：已行的父制下面长出继起之制；“承 X”与缩进细线说明它从何而来。
    nodesEl.append(h('ol', { class: 'lexicon-genealogy', 'aria-label': `${branch.name || '本卷'}谱系` },
      ordered.map((entry) => h('li', {
        class: `lexicon-branch-line ${entry.depth > 0 ? 'is-child' : 'is-root'}`,
        style: { '--lex-depth': String(entry.depth) },
      }, nodeCard(app, kind, entry.node, entry.node.id === selectedId)))));
  }
  // 还有到不了可见时机的条目：只留一句页边小注，不报数、不列名。
  if (hasHiddenPages(game, kind, branch.id, nodes.length)) {
    nodesEl.append(h('p', { class: 'lexicon-quiet lexicon-more', text: '此卷尚有未启之页。' }));
  }
  // 卷内不摆求遗大块，只在页边留一处很轻的“求遗”。
  const margin = branchExploreNote(app, kind);
  if (margin) nodesEl.append(margin);

  const detail = selectedNode
    ? renderIdeaDetail(app, selectedNode, game.ideas?.[selectedNode.id])
    : emptyDetail();
  wrap.append(h('div', { class: 'lexicon-split' }, nodesEl, detail));
  return wrap;
}

/**
 * 方略 / 文教共用视图。tree 仅作兼容兜底；卷别以 app.ui.lexicon.tab 为准。
 */
export function renderIdeasView(app, tree) {
  const game = app.game;
  const fallback = tree === 'culture' ? 'culture' : 'policy';
  const ui = lexiconUi(app, fallback);

  const knownPolicy = knownBranchEntries(game, 'policy');
  const knownCulture = knownBranchEntries(game, 'culture');
  let tab = ui.tab === 'culture' ? 'culture' : 'policy';
  // 文教卷只在已有已知文教流派时存在；否则回落方略卷。
  if (tab === 'culture' && !knownCulture.length) tab = 'policy';
  if (ui.tab !== tab) ui.tab = tab;

  const root = h('div', { class: `view view-ideas lexicon-view lexicon-ideas lexicon-${tab}` });
  root.append(viewHead(tab === 'culture' ? '文教' : '方略',
    tab === 'culture' ? '化民成俗，案上诸卷。' : '未行之制，案上诸卷。'));

  const hasCulture = knownCulture.length > 0;
  if (hasCulture) {
    root.append(h('div', { class: 'lexicon-tabs', role: 'tablist', 'aria-label': '卷别' },
      [['policy', '方略'], ['culture', '文教']].map(([id, label]) => h('button', {
        class: `lexicon-tab ${tab === id ? 'is-active' : ''}`.trim(),
        type: 'button',
        role: 'tab',
        id: `lexicon-tab-${id}`,
        'aria-selected': tab === id ? 'true' : 'false',
        'aria-controls': 'lexicon-body',
        fkey: `lexicon-tab-${id}`,
        on: { click: () => { if (tab !== id) switchLexiconTab(app, id); } },
      }, label))));
  }

  const branches = tab === 'culture' ? knownCulture : knownPolicy;
  const sectionState = ui[tab];
  const branchId = sectionState.branch && branches.some((branch) => branch.id === sectionState.branch)
    ? sectionState.branch
    : null;
  const overview = sectionState.overview !== false || !branchId;

  const body = h('div', {
    class: 'lexicon-body', role: 'tabpanel', id: 'lexicon-body',
    'aria-labelledby': hasCulture ? `lexicon-tab-${tab}` : null,
  });
  if (overview) {
    body.append(renderOverview(app, tab, branches));
  } else {
    body.append(renderBranch(app, tab, branches.find((branch) => branch.id === branchId), sectionState));
  }
  root.append(body);
  return root;
}
