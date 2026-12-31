// 典籍 · 科技：先见案上诸卷（只列已知流派）；入卷后是一卷谱系——
// 已习的前术下面长出继起之术。档案按阶段披露：未调查→调查与条件；已调查→研习；
// 已习→转化阶段事实；已成→推广阶段事实；已行→完整效果。尚未到达的阶段不提前出现。
// 查阅彻底只读：研习、转化、推广都在议所办理；这里只述条件、阶段事实与效果，不设任何动作按钮。

import { h } from '../dom.js';
import {
  blockersBlock, capacityFullReason, checklist, emptyText, facts, phaseReasons, viewHead,
} from '../parts.js';
import {
  historyArchive, investigationArchive, investigationBlock, prototypeRow,
} from '../blocks.js';
import { getPlayerPolity, describeSelectionStructure } from '../../systems/effects.js';
import {
  conversionBlockers, diffusionBlockers, studyBlockers, studyChecklist,
} from '../../systems/selectors.js';
import { TECH_BRANCHES } from '../../content/techs.js';
import { num, tagText, textList, turnLabel } from '../format.js';
import {
  blankVolumeCard, branchChip, branchExploreNote, detailSection, emptyDetail, fold, genealogyOrder,
  hasHiddenPages, investigationInTransit, knownBranchEntries, lexiconUi, markBranchRead, nodeCard, nodeReasonText,
  openLexiconOverview, techStatusOf, visibleNodes,
} from './lexicon-blocks.js';

function listBlock(lines, emptyValue) {
  const list = textList(lines);
  if (!list.length) return emptyText(emptyValue);
  return h('ul', { class: 'lexicon-list' }, list.map((line) => h('li', { text: line })));
}

function gradePercent(grade) {
  return Number.isFinite(Number(grade)) ? `${num(Number(grade) * 100, 1)}%` : '—';
}

function projectForStage(game, techId, stage, info) {
  const projects = game.projects || [];
  return projects.find((project) => project.id === info?.projectId)
    || projects.find((project) => project.kind === stage && project.targetId === techId && project.status === 'active')
    || null;
}

function stageProgressText(game, tech, state, stage) {
  const info = stage === 'convert' ? state.conversion : state.diffusion;
  const label = stage === 'convert' ? '转化' : '推广';
  const project = projectForStage(game, tech.id, stage, info);
  if (project) {
    return `${label}中：${project.name}（进度 ${num(project.progress, 1)}%，每季费用 ${num(project.costPerTurn)} 金，${describeSelectionStructure(project.org)}）。`;
  }
  return `${label}官署在办。`;
}

function diffuseNote(tech) {
  const hasBonus = Number(tech.effects?.diffuse?.revenueFlat) > 0
    || textList(tech.diffuseText).some((line) => line.includes('技术红利'));
  return hasBonus ? h('p', { class: 'lexicon-quiet', text: '技术红利随推广等级与生效比例折算，计入岁入。' }) : null;
}

function renderTechOverview(app, branches) {
  const section = h('section', { class: 'lexicon-overview', 'aria-labelledby': 'lexicon-overview-title' });
  section.append(h('h2', { class: 'lexicon-section-title', id: 'lexicon-overview-title', text: '案上诸卷' }));
  const items = branches.map((branch) => h('li', { class: 'lexicon-chip-slot' }, branchChip(app, 'tech', branch)));
  const blank = blankVolumeCard(app, 'tech');
  if (blank) items.push(blank);
  if (!items.length) {
    section.append(h('p', { class: 'lexicon-quiet', text: '此卷尚无可阅之流派。' }));
    return section;
  }
  section.append(h('ul', { class: 'lexicon-chips' }, items));
  return section;
}

function renderTechDetail(app, tech, state) {
  const game = app.game;
  const investigated = Boolean(state && state.investigated);
  const inTransit = investigated ? null : investigationInTransit(game, 'tech', tech.id);
  const box = h('aside', { class: 'lexicon-detail', 'aria-label': `${tech.name || '条目'}档案` });
  box.append(h('div', { class: 'lexicon-detail-head' },
    h('h2', { class: 'lexicon-detail-title', text: tech.name || '—' }),
    h('span', { class: `lexicon-status ${investigated || inTransit ? 'is-ink' : 'is-quiet'}`, text: investigated ? techStatusOf(game, tech.id) : (inTransit ? '调查中' : '未调查') })));
  box.append(h('p', { class: 'lexicon-detail-summary', text: tech.summary || '尚待查考' }));

  // 未调查：名称、状态、摘要与调查操作；不泄露研习条件、耗学识、阶段、效果与史档。
  if (!investigated) {
    const reason = nodeReasonText('tech', game, tech);
    if (reason) box.append(h('p', { class: 'lexicon-reason', text: reason }));
    if (!inTransit) box.append(h('p', { class: 'lexicon-quiet', text: '尚无调查档案。' }));
    box.append(h('section', { class: 'lexicon-detail-section' },
      investigationBlock(app, { targetType: 'tech', targetId: tech.id, tags: tech.tags, state })));
    return box;
  }

  const phase = phaseReasons(game);
  const conv = state.conversion || { status: 'none' };
  const diff = state.diffusion || { status: 'none' };

  // —— 原理研习 ——
  if (!state.studied) {
    const player = getPlayerPolity(game) || {};
    const reasons = [...studyBlockers(game, tech.id), ...phase];
    box.append(detailSection('研习条件',
      checklist(studyChecklist(game, tech.id)),
      facts([
        ['学识消耗', `${num(tech.studyCost)} 学识`],
        ['当前学识', num(player.knowledge, 1)],
      ]),
      h('p', { class: 'lexicon-quiet', text: '原理研习本身不直接生效；须由官署转化为技术，再经推广，方有实效。' }),
      h('p', { class: 'lexicon-quiet', text: '研习在议所办理。' }),
      blockersBlock(reasons, '暂不能研习：')));
  } else {
    box.append(detailSection('原理研习', facts([
      ['原理', '已习'],
      ['学识消耗', `${num(tech.studyCost)}（已付）`],
    ])));
  }

  if (state.studied) {
    // —— 技术转化：已习之后才出现；只述阶段事实与效果，设官之议在议所 ——
    if (conv.status === 'none') {
      const reasons = [...conversionBlockers(game, tech.id), ...phase];
      const cap = capacityFullReason(game, 1);
      if (cap) reasons.push(cap);
      box.append(detailSection('技术转化',
        h('p', { class: 'lexicon-detail-text', text: '转化在议所设官办理。' }),
        blockersBlock(reasons, '暂不能转化：')));
      box.append(detailSection('转化为技术后的效果', listBlock(tech.convertText, '未列明。')));
    } else if (conv.status === 'active') {
      box.append(detailSection('技术转化',
        h('p', { class: 'lexicon-detail-text', text: stageProgressText(game, tech, state, 'convert') })));
      box.append(detailSection('转化为技术后的效果', listBlock(tech.convertText, '未列明。')));
    } else if (conv.status === 'done') {
      box.append(detailSection('技术转化', facts([
        ['落实分', num(conv.score, 1)],
        ['生效比例', gradePercent(conv.grade)],
        ['完成于', turnLabel(conv.completedTurn)],
      ])));
      box.append(detailSection('转化为技术后的效果', listBlock(tech.convertText, '未列明。')));
    }

    // —— 技术推广：只在转化告成后出现 ——
    if (conv.status === 'done') {
      if (diff.status === 'none') {
        const reasons = [...diffusionBlockers(game, tech.id), ...phase];
        const cap = capacityFullReason(game, 1);
        if (cap) reasons.push(cap);
        box.append(detailSection('技术推广',
          h('p', { class: 'lexicon-detail-text', text: '推广在议所设官办理。' }),
          blockersBlock(reasons, '暂不能推广：')));
        box.append(detailSection('推广后的效果', listBlock(tech.diffuseText, '未列明。'), diffuseNote(tech)));
      } else if (diff.status === 'active') {
        box.append(detailSection('技术推广',
          h('p', { class: 'lexicon-detail-text', text: stageProgressText(game, tech, state, 'diffuse') })));
        box.append(detailSection('推广后的效果', listBlock(tech.diffuseText, '未列明。'), diffuseNote(tech)));
      } else if (diff.status === 'done') {
        box.append(detailSection('技术推广', facts([
          ['落实分', num(diff.score, 1)],
          ['生效比例', gradePercent(diff.grade)],
          ['完成于', turnLabel(diff.completedTurn)],
        ])));
        box.append(detailSection('推广后的效果', listBlock(tech.diffuseText, '未列明。'), diffuseNote(tech)));
      }
    }
  }

  box.append(detailSection('调查档案', investigationArchive(state)));

  // 历史原型、史例、可鉴、局限与来源收在默认收起的 <details>。
  box.append(fold(app, `tech-history-${tech.id}`, '历史档案与来源',
    prototypeRow(tech.prototype),
    historyArchive(tech.history)));

  const branchName = TECH_BRANCHES[tech.branch]?.name || tech.branch || '—';
  const projectBase = (base) => (base
    ? `历时 ${num(base.duration)} 季 · 基准费用 ${num(base.cost)} 金 · 难度 ${num(base.difficulty)}`
    : null);
  box.append(fold(app, `tech-baseline-${tech.id}`, '条目基准', facts([
    ['所属', `科技 · ${branchName}`],
    ['层级', `第 ${num(tech.tier)} 层`],
    ['标签', tagText(tech.tags) || '—'],
    ['研习耗学识', num(tech.studyCost)],
    ['转化基准', projectBase(tech.convertProject)],
    ['推广基准', projectBase(tech.diffuseProject)],
  ])));
  return box;
}

function renderTechBranch(app, branch, sectionState) {
  const game = app.game;
  markBranchRead(app, 'tech', branch.id);
  const nodes = visibleNodes(game, 'tech', branch.id);
  const ordered = genealogyOrder('tech', game, nodes);
  // 入卷即见第一条的档案，不让右栏空着；玩家仍可点其他条目。
  const selectedId = nodes.some((node) => node.id === sectionState.selected)
    ? sectionState.selected
    : (ordered[0]?.node.id || null);
  const selectedNode = selectedId ? nodes.find((node) => node.id === selectedId) : null;

  const wrap = h('div', { class: 'lexicon-branch' });
  wrap.append(h('div', { class: 'lexicon-branch-head' },
    h('button', {
      class: 'lexicon-back', type: 'button', fkey: 'lexicon-back-overview',
      on: { click: () => openLexiconOverview(app, 'tech') },
    }, '← 案上诸卷'),
    h('div', { class: 'lexicon-branch-titlebox' },
      h('h2', { class: 'lexicon-branch-name', text: branch.name || branch.id }),
      branch.blurb ? h('p', { class: 'lexicon-branch-blurb', text: branch.blurb }) : null)));

  const nodesEl = h('div', { class: 'lexicon-nodes', role: 'region', 'aria-label': `${branch.name || '本卷'}条目` });
  if (!nodes.length) {
    nodesEl.append(h('p', { class: 'lexicon-quiet', text: '此卷暂无可阅之条目。' }));
  } else {
    nodesEl.append(h('ol', { class: 'lexicon-genealogy', 'aria-label': `${branch.name || '本卷'}谱系` },
      ordered.map((entry) => h('li', {
        class: `lexicon-branch-line ${entry.depth > 0 ? 'is-child' : 'is-root'}`,
        style: { '--lex-depth': String(entry.depth) },
      }, nodeCard(app, 'tech', entry.node, entry.node.id === selectedId)))));
  }
  if (hasHiddenPages(game, 'tech', branch.id, nodes.length)) {
    nodesEl.append(h('p', { class: 'lexicon-quiet lexicon-more', text: '此卷尚有未启之页。' }));
  }
  const margin = branchExploreNote(app, 'tech');
  if (margin) nodesEl.append(margin);

  const detail = selectedNode
    ? renderTechDetail(app, selectedNode, game.techs?.[selectedNode.id])
    : emptyDetail();
  wrap.append(h('div', { class: 'lexicon-split' }, nodesEl, detail));
  return wrap;
}

export function renderTechView(app) {
  const game = app.game;
  const ui = lexiconUi(app, 'policy');
  const branches = knownBranchEntries(game, 'tech');
  const root = h('div', { class: 'view view-tech lexicon-view lexicon-tech' });
  root.append(viewHead('科技', '格物致知，案上诸卷。'));

  const sectionState = ui.tech;
  const branchId = sectionState.branch && branches.some((branch) => branch.id === sectionState.branch)
    ? sectionState.branch
    : null;
  const overview = sectionState.overview !== false || !branchId;
  if (overview) {
    root.append(renderTechOverview(app, branches));
  } else {
    root.append(renderTechBranch(app, branches.find((branch) => branch.id === branchId), sectionState));
  }
  return root;
}
