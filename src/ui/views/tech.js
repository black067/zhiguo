// 科技：按分支与层级展示 TECHS，选中条目显示条件、研习/转化/推广、历史档案。

import { h } from '../dom.js';
import { badge, checklist, emptyText, facts, panel, viewHead } from '../parts.js';
import {
  historyArchive, investigationArchive, investigationBlock, techActions, techStatusText,
} from '../blocks.js';
import { studyChecklist } from '../../systems/selectors.js';
import { TECHS, TECH_BRANCHES } from '../../content/techs.js';
import { num, tagText, textList } from '../format.js';

function sortedTechs() {
  return TECHS
    .map((tech, index) => ({ tech, index }))
    .sort((a, b) => (Number(a.tech.tier) || 0) - (Number(b.tech.tier) || 0)
      || (Number(a.tech.order) || 0) - (Number(b.tech.order) || 0)
      || a.index - b.index)
    .map((entry) => entry.tech);
}

function textSection(title, lines, emptyValue) {
  const list = textList(lines);
  return h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: title }),
    list.length ? h('ul', { class: 'plain-list' }, list.map((line) => h('li', { text: line }))) : emptyText(emptyValue));
}

function renderTechDetail(app, tech, state) {
  const game = app.game;
  const branchMeta = TECH_BRANCHES[tech.branch];
  const statusText = techStatusText(game, tech.id);
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${tech.name}条目详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: tech.name || '—' }),
    badge(statusText, 'quiet')));
  if (tech.summary) box.append(h('p', { class: 'detail-summary', text: tech.summary }));
  box.append(facts([
    ['所属', `科技 · ${branchMeta?.name || tech.branch || '—'}`],
    ['层级', `第 ${num(tech.tier)} 层`],
    ['标签', tagText(tech.tags) || '—'],
    ['研习耗学识', num(tech.studyCost)],
    ['历史原型', textList(tech.prototype).join('；') || '—'],
  ]));

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '研习条件' }),
    checklist(studyChecklist(game, tech.id))));

  box.append(h('section', { class: 'detail-section' }, techActions(app, tech, state)));

  if (state && !state.investigated) {
    box.append(h('section', { class: 'detail-section' },
      investigationBlock(app, { targetType: 'tech', targetId: tech.id, tags: tech.tags, state })));
  }

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '调查档案' }),
    investigationArchive(state)));

  box.append(textSection('转化为技术后的效果', tech.convertText, '未列明。'));
  box.append(textSection('推广后的效果', tech.diffuseText, '未列明。'));

  box.append(h('section', { class: 'detail-section' },
    h('h3', { class: 'subhead', text: '历史档案' }),
    historyArchive(tech.history)));
  return box;
}

export function renderTechView(app) {
  const game = app.game;
  const root = h('div', { class: 'view view-tech' });
  root.append(viewHead('科技', '科技条目、研习条件与官署转化、推广。'));

  const techs = sortedTechs();
  if (!techs.length) {
    root.append(panel('科技条目', null, emptyText('暂无科技条目。')));
    return root;
  }

  const branchIds = [];
  for (const tech of techs) {
    const branch = tech.branch || '其他';
    if (!branchIds.includes(branch)) branchIds.push(branch);
  }
  branchIds.sort((a, b) => (Number(TECH_BRANCHES[a]?.order) || 99) - (Number(TECH_BRANCHES[b]?.order) || 99));

  const techUi = app.uiGet('tech', () => ({ branch: null, selected: null }));
  const branch = branchIds.includes(techUi.branch) ? techUi.branch : branchIds[0];
  const branchTechs = techs.filter((tech) => (tech.branch || '其他') === branch);
  const tiers = [...new Set(branchTechs.map((tech) => Number(tech.tier) || 0))].sort((a, b) => a - b);
  const selectedId = branchTechs.some((tech) => tech.id === techUi.selected) ? techUi.selected : (branchTechs[0]?.id || null);

  root.append(h('div', { class: 'tabs', role: 'tablist', 'aria-label': '科技分支' },
    branchIds.map((branchId) => h('button', {
      class: `tab ${branchId === branch ? 'is-active' : ''}`.trim(),
      type: 'button',
      role: 'tab',
      'aria-selected': branchId === branch ? 'true' : 'false',
      fkey: `tech-branch-${branchId}`,
      on: {
        click: () => {
          techUi.branch = branchId;
          techUi.selected = null;
          app.render();
        },
      },
    }, TECH_BRANCHES[branchId]?.name || branchId))));

  const branchMeta = TECH_BRANCHES[branch];
  if (branchMeta?.blurb) root.append(h('p', { class: 'branch-blurb', text: branchMeta.blurb }));

  const treeEl = h('div', { class: 'tree-scroll', role: 'tabpanel', 'aria-label': `${branchMeta?.name || branch}分支条目` },
    h('div', { class: 'tree-columns' }, tiers.map((tier) => h('div', { class: 'tier-col' },
      h('h3', { class: 'tier-title', text: `第 ${tier} 层` }),
      h('div', { class: 'tier-nodes' }, branchTechs
        .filter((tech) => (Number(tech.tier) || 0) === tier)
        .map((tech) => {
          const state = game.techs?.[tech.id];
          const statusText = state ? techStatusText(game, tech.id) : '无档案';
          const selected = tech.id === selectedId;
          return h('button', {
            class: `tree-node ${selected ? 'is-selected' : ''} ${state?.diffusion?.status === 'done' ? 'status-done' : ''}`.trim(),
            type: 'button',
            'aria-pressed': selected ? 'true' : 'false',
            fkey: `tech-node-${tech.id}`,
            on: { click: () => { techUi.selected = tech.id; app.render(); } },
          },
          h('span', { class: 'tree-node-name', text: tech.name || '—' }),
          h('span', { class: 'tree-node-state', text: statusText }));
        }))))));

  const selectedTech = branchTechs.find((tech) => tech.id === selectedId) || null;
  const detail = selectedTech
    ? renderTechDetail(app, selectedTech, game.techs?.[selectedTech.id])
    : h('aside', { class: 'panel detail-panel' }, emptyText('请选择条目。'));
  root.append(h('div', { class: 'split split-tree' }, treeEl, detail));
  return root;
}
