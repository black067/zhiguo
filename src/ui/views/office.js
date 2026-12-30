// 执务：治理容量、在办项目（改组/中止或撤回）、在行与走样制度（重议/暂撤）。

import { h } from '../dom.js';
import { badge, blockersBlock, emptyText, facts, meter, panel, phaseReasons, viewHead } from '../parts.js';
import { ideaStatusText } from '../blocks.js';
import { openIdeaPicker, openReorgPicker } from '../pickers.js';
import { kindName, num, turnLabel } from '../format.js';
import { IDEA_MAP } from '../../content/ideas.js';
import { PROJECT_TYPES } from '../../content/organizations.js';
import { describeSelectionStructure, getCapacityUsed, getMaxCapacity } from '../../systems/effects.js';

function capacityPanel(app) {
  const game = app.game;
  const box = panel('治理容量');
  let used;
  let max;
  try {
    used = getCapacityUsed(game);
    max = getMaxCapacity(game);
  } catch (error) {
    box.append(emptyText(`无法读取治理容量：${error?.message || error}`));
    return box;
  }
  const projects = (game.projects || []).filter((project) => project.status === 'active').length;
  const standing = Object.values(game.ideas || {}).filter((state) => state.status === 'active' || state.status === 'astray').length;
  box.append(h('p', { class: 'capacity-line' },
    h('strong', { text: `已用 ${used} / 上限 ${max}` }),
    `　在办项目 ${projects} 项；在行或走样制度 ${standing} 项。`));
  box.append(meter(used, max, `治理容量：已用 ${used} / 上限 ${max}`));
  box.append(h('p', { class: 'hint', text: '在办项目每项占 1 格（含征伐官署）；在行或走样制度每项占 1 格。' }));
  return box;
}

function projectCard(app, project) {
  const game = app.game;
  const isWar = project.kind === 'war';
  const forecast = project.forecast || {};
  const reasons = Array.isArray(forecast.reasons) ? forecast.reasons : [];
  const phase = phaseReasons(game);
  const typeDef = PROJECT_TYPES[project.kind];

  const card = h('article', { class: 'card project-card', 'aria-label': project.name || '在办项目' });
  card.append(h('div', { class: 'entry-head' },
    h('h3', { class: 'card-title', text: project.name || '—' }),
    h('span', { class: 'card-badges' },
      badge(kindName(project.kind), 'quiet'), ' ',
      badge(`开始于 ${turnLabel(project.startedTurn)}`, 'quiet'))));

  let remaining = '—';
  if (!isWar) {
    const rate = Number(project.ratePerTurn);
    const progress = Number(project.progress) || 0;
    if (Number.isFinite(rate) && rate > 0) remaining = `约 ${Math.max(0, Math.ceil((100 - progress) / rate))} 季`;
  }
  const rows = [
    ['进度', isWar ? '无固定进度（征伐官署以质量与偏差影响战局）' : `${num(project.progress, 1)}% / 100%`],
    ['每季进度', isWar ? '—' : `约 +${num(project.ratePerTurn, 1)}%`],
    ['预计还需', remaining],
    ['质量', `当前 ${num(project.quality, 1)} · 目标 ${num(project.qualityTarget, 1)}`],
    ['偏差', `当前 ${num(project.deviation, 1)} · 目标 ${num(project.deviationTarget, 1)}`],
    ['每季费用', `${num(project.costPerTurn)} 金`],
    ['主持官署', describeSelectionStructure(project.org)],
    ['立项预估', forecast.estimate !== undefined
      ? `落实分 ${num(forecast.estimate, 1)} · 评级 ${forecast.rating || '—'} · 判定 ${forecast.verdict || '—'}`
      : '—'],
    ['基准参数', `历时 ${num(project.meta?.duration ?? project.baseDuration)} 季 · 基准费用 ${num(project.meta?.baseCost)} 金 · 难度 ${num(project.meta?.difficulty)}`],
  ];
  card.append(facts(rows));
  if (!isWar) {
    card.append(h('div', { class: 'progress-wrap' }, meter(project.progress, 100, `进度 ${num(project.progress, 1)}%`)));
  }
  if (typeDef?.blurb) card.append(h('p', { class: 'hint', text: `${typeDef.name}：${typeDef.blurb}` }));
  if (reasons.length) {
    card.append(h('div', { class: 'reasons' },
      h('h4', { class: 'reasons-title', text: '立项预估原因' }),
      h('ul', { class: 'reason-list' }, reasons.map((reason) => h('li', { text: reason })))));
  }

  const actions = h('div', { class: 'form-row' });
  if (isWar) {
    actions.append(h('button', {
      class: 'btn', type: 'button', disabled: phase.length > 0, fkey: `abort-${project.id}`,
      on: { click: () => app.perform({ type: 'abortProject', projectId: project.id }) },
    }, '撤回征伐官署'));
    actions.append(h('span', { class: 'entry-meta', text: '征伐官署不能原地改组；撤回后战事并未结束，前线仅余守备。' }));
  } else {
    actions.append(h('button', {
      class: 'btn', type: 'button', disabled: phase.length > 0, fkey: `reorg-${project.id}`,
      on: { click: () => openReorgPicker(app, project) },
    }, '改组…'));
    actions.append(h('button', {
      class: 'btn', type: 'button', disabled: phase.length > 0, fkey: `abort-${project.id}`,
      on: { click: () => app.perform({ type: 'abortProject', projectId: project.id }) },
    }, '中止'));
  }
  card.append(actions);
  card.append(blockersBlock(phase, '暂不能操作：'));
  return card;
}

function standingList(app) {
  const game = app.game;
  const phase = phaseReasons(game);
  const rows = [];
  for (const idea of Object.values(IDEA_MAP)) {
    const state = game.ideas?.[idea.id];
    if (!state || (state.status !== 'active' && state.status !== 'astray')) continue;
    rows.push(h('li', { class: 'entry' },
      h('div', { class: 'entry-head' },
        h('span', { class: 'entry-name', text: idea.name }),
        badge(ideaStatusText(game, idea.id), state.status === 'astray' ? 'accent' : 'ink')),
      h('p', { class: 'entry-meta', text: `${idea.tree === 'culture' ? '文教' : '方略'} · 落实分 ${num(state.score, 1)} · 质量 ${num(state.quality, 1)} · 偏差 ${num(state.deviation, 1)} · 官署 ${describeSelectionStructure(state.org)} · 常设维护 ${num(state.standingCost, 1)} 金/季 · 完成于 ${turnLabel(state.completedTurn)}` }),
      h('div', { class: 'form-row' },
        h('button', {
          class: 'btn btn-small', type: 'button', disabled: phase.length > 0, fkey: `office-redo-${idea.id}`,
          on: { click: () => openIdeaPicker(app, idea, 'redo') },
        }, '重议…'),
        h('button', {
          class: 'btn btn-small', type: 'button', disabled: phase.length > 0, fkey: `office-suspend-${idea.id}`,
          on: { click: () => app.perform({ type: 'suspendIdea', ideaId: idea.id }) },
        }, '暂撤'))));
  }
  return rows;
}

export function renderOffice(app) {
  const game = app.game;
  const root = h('div', { class: 'view view-office' });
  root.append(viewHead('执务', '治理容量、在办项目与在行制度。'));

  const projects = (game.projects || []).filter((project) => project.status === 'active');
  const projectPanel = panel('在办项目', { extra: h('span', { class: 'panel-note', text: `共 ${projects.length} 项` }) });
  if (!projects.length) projectPanel.append(emptyText('暂无在办项目。'));
  else projectPanel.append(h('div', { class: 'card-list' }, projects.map((project) => projectCard(app, project))));

  const rows = standingList(app);
  const standingPanel = panel('在行 / 走样制度', { extra: h('span', { class: 'panel-note', text: `共 ${rows.length} 项` }) });
  if (!rows.length) standingPanel.append(emptyText('暂无在行或走样制度。'));
  else standingPanel.append(h('ul', { class: 'entry-list' }, rows));

  root.append(capacityPanel(app), projectPanel, standingPanel);
  return root;
}
