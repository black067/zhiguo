// 方略（idea.tree === 'policy'）与文教（idea.tree === 'culture'）共用的分支树视图。
// 条目、分支、层级全部来自 ALL_IDEAS 与 IDEA_BRANCHES，不假设条目数量。

import { h } from '../dom.js';
import { badge, checklist, emptyText, facts, panel, viewHead } from '../parts.js';
import {
  historyArchive, ideaActions, ideaStandingFacts, investigationArchive, investigationBlock, prototypeRow,
} from '../blocks.js';
import { ideaChecklist, ideaStateLabel } from '../../systems/selectors.js';
import { ALL_IDEAS, IDEA_BRANCHES } from '../../content/ideas.js';
import { TREE_LABELS, num, tagText, textList } from '../format.js';

function sortedIdeas(tree) {
  return ALL_IDEAS
    .map((idea, index) => ({ idea, index }))
    .filter((entry) => entry.idea.tree === tree)
    .sort((a, b) => (Number(a.idea.tier) || 0) - (Number(b.idea.tier) || 0)
      || (Number(a.idea.order) || 0) - (Number(b.idea.order) || 0)
      || a.index - b.index)
    .map((entry) => entry.idea);
}

function renderIdeaDetail(app, idea, state) {
  const game = app.game;
  const branchMeta = IDEA_BRANCHES[idea.branch];
  const statusText = state ? ideaStateLabel(state, Boolean(state.investigated)) : '无档案';
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${idea.name}条目详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: idea.name || '—' }),
    badge(statusText, state?.status === 'astray' ? 'accent' : 'quiet')));
  if (idea.summary) box.append(h('p', { class: 'detail-summary', text: idea.summary }));
  box.append(facts([
    ['所属', `${TREE_LABELS[idea.tree] || idea.tree || '—'} · ${branchMeta?.name || idea.branch || '—'}`],
    ['层级', `第 ${num(idea.tier)} 层`],
    ['标签', tagText(idea.tags) || '—'],
    ['项目基准', `历时 ${num(idea.project?.duration)} 季 · 基准费用 ${num(idea.project?.cost)} 金 · 难度 ${num(idea.project?.difficulty)}`],
  ]));

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '条件清单' }),
    checklist(ideaChecklist(game, idea.id))));

  box.append(h('section', { class: 'detail-section' }, ideaActions(app, idea, state)));

  if (state && !state.investigated) {
    box.append(h('section', { class: 'detail-section' },
      investigationBlock(app, { targetType: 'idea', targetId: idea.id, tags: idea.tags, state })));
  }

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '调查档案' }),
    investigationArchive(state)));

  const standing = ideaStandingFacts(state);
  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '施行记录' }),
    standing || emptyText('尚未施行。')));

  const effects = textList(idea.effectsText);
  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '施行后效果' }),
    effects.length ? h('ul', { class: 'plain-list' }, effects.map((line) => h('li', { text: line }))) : emptyText('未列明效果。')));

  const distortionText = idea.distortionText || idea.distortion?.text || '';
  const extraCost = idea.distortion?.extraCost;
  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '走样之弊' }),
    distortionText ? h('p', { text: distortionText }) : emptyText('未列明。'),
    Number(extraCost) > 0
      ? h('p', { class: 'hint', text: `走样时每季额外维护：${num(extraCost)} × 偏差/100 金。` })
      : null));

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '历史档案' }),
    prototypeRow(idea.prototype),
    historyArchive(idea.history)));
  return box;
}

export function renderIdeasView(app, tree) {
  const game = app.game;
  const title = TREE_LABELS[tree] || tree;
  const root = h('div', { class: `view view-ideas view-ideas-${tree}` });
  root.append(viewHead(title, tree === 'culture' ? '文教条目、条件与施行档案。' : '方略条目、条件与施行档案。'));

  const ideas = sortedIdeas(tree);
  if (!ideas.length) {
    root.append(panel(`${title}条目`, null, emptyText(`暂无${title}条目。`)));
    return root;
  }

  const branchIds = [];
  for (const idea of ideas) {
    const branch = idea.branch || '其他';
    if (!branchIds.includes(branch)) branchIds.push(branch);
  }
  branchIds.sort((a, b) => (Number(IDEA_BRANCHES[a]?.order) || 99) - (Number(IDEA_BRANCHES[b]?.order) || 99));

  const trees = app.uiGet('ideas', () => ({
    policy: { branch: null, selected: null },
    culture: { branch: null, selected: null },
  }));
  if (!trees[tree]) trees[tree] = { branch: null, selected: null };
  const stateUi = trees[tree];
  const branch = branchIds.includes(stateUi.branch) ? stateUi.branch : branchIds[0];
  const branchIdeas = ideas.filter((idea) => (idea.branch || '其他') === branch);
  const tiers = [...new Set(branchIdeas.map((idea) => Number(idea.tier) || 0))].sort((a, b) => a - b);
  const selectedId = branchIdeas.some((idea) => idea.id === stateUi.selected) ? stateUi.selected : (branchIdeas[0]?.id || null);

  root.append(h('div', { class: 'tabs', role: 'tablist', 'aria-label': `${title}分支` },
    branchIds.map((branchId) => h('button', {
      class: `tab ${branchId === branch ? 'is-active' : ''}`.trim(),
      type: 'button',
      role: 'tab',
      'aria-selected': branchId === branch ? 'true' : 'false',
      fkey: `idea-branch-${tree}-${branchId}`,
      on: {
        click: () => {
          stateUi.branch = branchId;
          stateUi.selected = null;
          app.render();
        },
      },
    }, IDEA_BRANCHES[branchId]?.name || branchId))));

  const branchMeta = IDEA_BRANCHES[branch];
  if (branchMeta?.blurb) root.append(h('p', { class: 'branch-blurb', text: branchMeta.blurb }));

  const treeEl = h('div', { class: 'tree-scroll', role: 'tabpanel', 'aria-label': `${branchMeta?.name || branch}分支条目` },
    h('div', { class: 'tree-columns' }, tiers.map((tier) => h('div', { class: 'tier-col' },
      h('h3', { class: 'tier-title', text: `第 ${tier} 层` }),
      h('div', { class: 'tier-nodes' }, branchIdeas
        .filter((idea) => (Number(idea.tier) || 0) === tier)
        .map((idea) => {
          const state = game.ideas?.[idea.id];
          const statusText = state ? ideaStateLabel(state, Boolean(state.investigated)) : '无档案';
          const selected = idea.id === selectedId;
          return h('button', {
            class: `tree-node ${selected ? 'is-selected' : ''} ${state?.status ? `status-${state.status}` : ''}`.trim(),
            type: 'button',
            'aria-pressed': selected ? 'true' : 'false',
            fkey: `idea-node-${idea.id}`,
            on: { click: () => { stateUi.selected = idea.id; app.render(); } },
          },
          h('span', { class: 'tree-node-name', text: idea.name || '—' }),
          h('span', { class: 'tree-node-state', text: statusText }));
        }))))));

  const selectedIdea = branchIdeas.find((idea) => idea.id === selectedId) || null;
  const detail = selectedIdea
    ? renderIdeaDetail(app, selectedIdea, game.ideas?.[selectedIdea.id])
    : h('aside', { class: 'panel detail-panel' }, emptyText('请选择条目。'));
  root.append(h('div', { class: 'split split-tree' }, treeEl, detail));
  return root;
}
