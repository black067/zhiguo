// 执务（查阅）：只读的治理容量、在办项目、在行/走样制度的事实。
// 改组、中止、重议、暂撤、复行等官署调度只在议所办理；本页不出现任何动作控件或表单。

import { h } from '../dom.js';
import { badge, emptyText, facts, meter, panel, viewHead } from '../parts.js';
import { ideaStandingFacts, ideaStatusText } from '../blocks.js';
import { kindName, num, turnLabel } from '../format.js';
import { IDEA_MAP } from '../../content/ideas.js';
import { PROJECT_TYPES } from '../../content/organizations.js';
import { describeSelectionStructure, getCapacityUsed, getMaxCapacity } from '../../systems/effects.js';

const READONLY_NOTE = '官署调度在议所办理。';

function capacityLine(app) {
  const game = app.game;
  let used;
  let max;
  try {
    used = getCapacityUsed(game);
    max = getMaxCapacity(game);
  } catch (error) {
    return h('p', { class: 'annex-capacity annex-capacity-error empty', text: `无法读取治理容量：${error?.message || error}` });
  }
  const projects = (game.projects || []).filter((project) => project.status === 'active').length;
  const standing = Object.values(game.ideas || {}).filter((state) => state.status === 'active' || state.status === 'astray').length;
  return h('div', { class: 'annex-capacity', role: 'group', 'aria-label': '治理容量' },
    h('p', { class: 'annex-capacity-value' },
      h('span', { class: 'annex-capacity-label', text: '治理容量' }),
      ' ',
      h('strong', { text: `已用 ${used} / 上限 ${max}` })),
    meter(used, max, `治理容量：已用 ${used} / 上限 ${max}`),
    h('p', { class: 'annex-capacity-note', text: `在办项目 ${projects} 项 · 在行或走样制度 ${standing} 项 · 每项各占 1 格` }));
}

function remainingText(project) {
  if (project.kind === 'war') return null;
  const rate = Number(project.ratePerTurn);
  const progress = Number(project.progress) || 0;
  if (!Number.isFinite(rate) || rate <= 0) return null;
  return `约 ${Math.max(0, Math.ceil((100 - progress) / rate))} 季`;
}

function projectItem(project) {
  const isWar = project.kind === 'war';
  const forecast = project.forecast || {};
  const reasons = Array.isArray(forecast.reasons) ? forecast.reasons : [];
  const typeDef = PROJECT_TYPES[project.kind];
  const remaining = remainingText(project);
  const figure = isWar
    ? '以质量与偏差影响战局'
    : [`进度 ${num(project.progress, 1)}%`, remaining].filter(Boolean).join(' · ');

  const rows = [
    ['开始于', turnLabel(project.startedTurn)],
    ['进度', isWar ? '无固定进度（征伐官署以质量与偏差影响战局）' : `${num(project.progress, 1)}% / 100%`],
    ['每季进度', isWar ? '—' : `约 +${num(project.ratePerTurn, 1)}%`],
    ['预计还需', remaining || '—'],
    ['质量', `当前 ${num(project.quality, 1)} · 目标 ${num(project.qualityTarget, 1)}`],
    ['偏差', `当前 ${num(project.deviation, 1)} · 目标 ${num(project.deviationTarget, 1)}`],
    ['每季费用', `${num(project.costPerTurn)} 金`],
    ['主持官署', describeSelectionStructure(project.org)],
    ['立项预估', forecast.estimate !== undefined
      ? `落实分 ${num(forecast.estimate, 1)} · 评级 ${forecast.rating || '—'} · 判定 ${forecast.verdict || '—'}`
      : '—'],
    ['基准参数', `历时 ${num(project.meta?.duration ?? project.baseDuration)} 季 · 基准费用 ${num(project.meta?.baseCost)} 金 · 难度 ${num(project.meta?.difficulty)}`],
  ];

  const body = h('div', { class: 'annex-item-body' },
    facts(rows),
    isWar ? null : h('div', { class: 'progress-wrap' }, meter(project.progress, 100, `进度 ${num(project.progress, 1)}%`)),
    typeDef?.blurb ? h('p', { class: 'hint', text: `${typeDef.name}：${typeDef.blurb}` }) : null,
    reasons.length
      ? h('div', { class: 'reasons' },
        h('h4', { class: 'reasons-title', text: '立项预估原因' }),
        h('ul', { class: 'reason-list' }, reasons.map((reason) => h('li', { text: reason }))))
      : null);

  return h('article', { class: 'annex-item project-card', 'aria-label': project.name || '在办项目' },
    h('details', { class: 'annex-details' },
      h('summary', { class: 'annex-item-summary' },
        h('span', { class: 'annex-item-main' },
          h('span', { class: 'annex-item-name', text: project.name || '—' }),
          h('span', { class: 'annex-item-meta' },
            badge(kindName(project.kind), 'quiet'), ' ',
            badge('在办', 'ink'), ' ',
            h('span', { class: 'annex-item-figure', text: figure })))),
      body));
}

function standingItems(game) {
  const rows = [];
  for (const idea of Object.values(IDEA_MAP)) {
    const state = game.ideas?.[idea.id];
    if (!state || (state.status !== 'active' && state.status !== 'astray')) continue;
    const meta = h('span', { class: 'annex-item-meta' },
      badge(idea.tree === 'culture' ? '文教' : '方略', 'quiet'), ' ',
      badge(ideaStatusText(game, idea.id), state.status === 'astray' ? 'accent' : 'ink'), ' ',
      h('span', { class: 'annex-item-figure', text: `落实分 ${num(state.score, 1)}` }));
    const summary = h('summary', { class: 'annex-item-summary' },
      h('span', { class: 'annex-item-main' },
        h('span', { class: 'annex-item-name', text: idea.name }),
        meta));
    rows.push(h('li', { class: 'annex-item annex-standing' },
      h('details', { class: 'annex-details' }, summary,
        h('div', { class: 'annex-item-body' }, ideaStandingFacts(state)))));
  }
  return rows;
}

export function renderOffice(app) {
  const game = app.game;
  const root = h('div', { class: 'view view-office' });
  root.append(viewHead('执务', '在办官署与在行制度。'), capacityLine(app));

  const projects = (game.projects || []).filter((project) => project.status === 'active');
  const rows = standingItems(game);

  // 空态只留一句事实与两处安静去处（跳转查阅的导航，不是动作）。
  const emptyProjects = () => h('div', { class: 'annex-empty' },
    emptyText('尚无在办官署。'),
    h('div', { class: 'form-row annex-empty-actions' },
      h('button', {
        class: 'btn btn-small btn-quiet', type: 'button', fkey: 'annex-go-policy',
        on: { click: () => app.go('policy') },
      }, '往方略'),
      h('button', {
        class: 'btn btn-small btn-quiet', type: 'button', fkey: 'annex-go-tech',
        on: { click: () => app.go('tech') },
      }, '往科技')));

  if (!projects.length && !rows.length) {
    root.append(emptyProjects());
    return root;
  }

  if (!projects.length) {
    root.append(emptyProjects());
  } else {
    const projectPanel = panel('在办项目', { extra: h('span', { class: 'panel-note', text: `共 ${projects.length} 项` }), className: 'annex-office-panel' });
    projectPanel.append(h('div', { class: 'card-list annex-item-list' }, projects.map((project) => projectItem(project))));
    root.append(projectPanel);
  }

  if (!rows.length) {
    root.append(h('p', { class: 'empty annex-office-line', text: '尚无在行或走样制度。' }));
  } else {
    const standingPanel = panel('在行 / 走样制度', { extra: h('span', { class: 'panel-note', text: `共 ${rows.length} 项` }), className: 'annex-office-panel' });
    standingPanel.append(h('ul', { class: 'entry-list annex-item-list' }, rows));
    root.append(standingPanel);
  }

  root.append(h('p', { class: 'annex-readonly-note', text: READONLY_NOTE }));
  return root;
}
