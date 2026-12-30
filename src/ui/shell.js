// 外壳：标题屏、顶栏、左侧导航、主内容区与终局页。视图在此注册。

import { h } from './dom.js';
import { emptyText, panel } from './parts.js';
import { ENDING_SCORE_LABELS, dateText, formName, num, statLabel } from './format.js';
import { readSave } from '../systems/save.js';
import { playerCohesion } from '../systems/selectors.js';
import { getCapacityUsed, getMaxCapacity, getPlayerPolity } from '../systems/effects.js';
import { renderCourt } from './views/court.js';
import { renderWorld } from './views/world.js';
import { renderIdeasView } from './views/ideas.js';
import { renderTechView } from './views/tech.js';
import { renderOffice } from './views/office.js';
import { renderStaff } from './views/staff.js';
import { renderPolityView } from './views/polity.js';
import { importControls, renderHistory } from './views/history.js';

export const NAV_ITEMS = [
  { route: 'court', label: '朝堂' },
  { route: 'world', label: '天下' },
  { route: 'policy', label: '方略' },
  { route: 'tech', label: '科技' },
  { route: 'culture', label: '文教' },
  { route: 'office', label: '执务' },
  { route: 'staff', label: '幕僚' },
  { route: 'polity', label: '国体' },
  { route: 'history', label: '国史' },
];

const VIEWS = {
  court: renderCourt,
  world: renderWorld,
  policy: (app) => renderIdeasView(app, 'policy'),
  tech: renderTechView,
  culture: (app) => renderIdeasView(app, 'culture'),
  office: renderOffice,
  staff: renderStaff,
  polity: renderPolityView,
  history: renderHistory,
};

/** 错误 / 成功条：可见文本与独立的 aria-live 区域同步（live 区域在 app 根部，持久存在）。 */
export function renderFlash(app) {
  if (!app.flash) return null;
  const isError = app.flash.kind === 'error';
  return h('div', { class: `flash ${isError ? 'flash-error' : 'flash-ok'}`, id: 'flash-bar' },
    h('span', { class: 'flash-mark', text: isError ? '未成' : '已成' }),
    h('span', { class: 'flash-text', text: app.flash.text || '—' }),
    h('button', {
      class: 'btn btn-small btn-quiet', type: 'button', fkey: 'flash-dismiss', 'aria-label': '关闭提示',
      on: { click: () => { app.flash = null; app.render(); } },
    }, '关闭'));
}

function renderTopbar(app) {
  const game = app.game;
  const player = getPlayerPolity(game);
  let cohesion = null;
  let used = null;
  let max = null;
  try { cohesion = playerCohesion(game); } catch { cohesion = null; }
  try {
    used = getCapacityUsed(game);
    max = getMaxCapacity(game);
  } catch {
    used = null;
    max = null;
  }
  const stats = [
    ['府库', player ? `${num(player.treasury, 1)} 金` : '—'],
    ['粮秣', player ? `${num(player.grain, 1)} 石` : '—'],
    ['学识', player ? num(player.knowledge, 1) : '—'],
    ['合法性', player ? num(player.legitimacy, 1) : '—'],
    ['凝聚力', cohesion === null ? '—' : num(cohesion, 1)],
    ['治理容量', used === null ? '—' : `${used} / ${max}`],
  ];
  const ended = game.phase !== 'playing';
  return h('header', { class: 'topbar' },
    h('div', { class: 'topbar-brand' },
      h('span', { class: 'brand-name', text: player?.name || '—' }),
      h('span', { class: 'brand-form', text: formName(player?.form) })),
    h('div', { class: 'topbar-date', text: dateText(game) }),
    h('dl', { class: 'top-stats', 'aria-label': '国势' }, stats.map(([label, value]) => h('div', { class: 'top-stat' },
      h('dt', { text: label }),
      h('dd', { text: value })))),
    h('div', { class: 'topbar-act' },
      h('button', {
        class: 'btn btn-primary end-turn', type: 'button', disabled: ended, fkey: 'end-turn',
        on: { click: () => app.endQuarter() },
      }, '结束本季')));
}

function renderNav(app) {
  return h('nav', { class: 'sidenav', 'aria-label': '主导航' },
    h('ul', { class: 'nav-list' }, NAV_ITEMS.map((item) => h('li', null,
      h('button', {
        class: `nav-btn ${app.route === item.route ? 'is-active' : ''}`.trim(),
        type: 'button',
        'aria-current': app.route === item.route ? 'page' : null,
        fkey: `nav-${item.route}`,
        on: { click: () => app.go(item.route) },
      }, item.label)))));
}

function renderEnding(app) {
  const game = app.game;
  const ending = game.ending || {};
  const section = h('section', { class: 'ending', 'aria-label': '终局评定' });
  section.append(h('p', { class: 'ending-kicker', text: ending.kind === 'unification' ? '终局评定 · 天下混一' : '终局评定 · 本局终了' }));
  section.append(h('h1', { class: 'ending-title', text: `${ending.grade || '—'} · ${ending.title || '—'}` }));
  if (ending.kind === 'unification' && ending.overall !== undefined) {
    section.append(h('p', { class: 'ending-overall', text: `综合 ${num(ending.overall, 1)}` }));
  }
  const scores = ending.scores;
  if (scores && typeof scores === 'object' && Object.keys(scores).length) {
    section.append(h('dl', { class: 'ending-scores' }, Object.entries(scores).map(([key, value]) => h('div', { class: 'ending-score' },
      h('dt', { text: ENDING_SCORE_LABELS[key] || key }),
      h('dd', { text: num(value, 1) })))));
  }
  const paragraphs = Array.isArray(ending.paragraphs) ? ending.paragraphs : [];
  for (const paragraph of paragraphs) section.append(h('p', { class: 'ending-para', text: paragraph }));

  const stats = ending.snapshot?.stats;
  if (stats && typeof stats === 'object' && Object.keys(stats).length) {
    section.append(h('h2', { class: 'subhead', text: '终局统计' }));
    section.append(h('dl', { class: 'ending-stats' }, Object.entries(stats).map(([key, value]) => {
      const n = Number(value);
      return h('div', { class: 'ending-stat' },
        h('dt', { text: statLabel(key) }),
        h('dd', { text: num(value, Number.isFinite(n) && !Number.isInteger(n) ? 1 : 0) }));
    })));
  }

  section.append(h('div', { class: 'form-row ending-actions' },
    h('button', {
      class: 'btn', type: 'button', fkey: 'ending-history',
      on: {
        click: () => {
          if (app.ui) app.ui.endingDismissed = true;
          app.route = 'history';
          app.focusMain = true;
          app.render();
        },
      },
    }, '查看国史'),
    h('button', {
      class: 'btn btn-primary', type: 'button', fkey: 'ending-restart',
      on: { click: () => app.requestRestart() },
    }, '重新开始'),
    h('button', {
      class: 'btn btn-quiet', type: 'button', fkey: 'ending-title',
      on: { click: () => app.toTitle() },
    }, '回到标题')));
  return section;
}

function renderView(app) {
  const item = NAV_ITEMS.find((entry) => entry.route === app.route) || NAV_ITEMS[0];
  try {
    return VIEWS[app.route](app);
  } catch (error) {
    console.error(error);
    return h('div', { class: 'view' },
      h('header', { class: 'view-head' }, h('h1', { class: 'view-title', text: item.label })),
      panel('页面无法显示', null, emptyText(`此页渲染出错：${error?.message || error}`)));
  }
}

function renderMain(app) {
  const game = app.game;
  const main = h('main', { id: 'main', class: 'main', tabindex: '-1' });
  const flash = renderFlash(app);
  if (flash) main.append(flash);
  const showEnding = game.phase === 'ended' && game.ending && app.ui && !app.ui.endingDismissed;
  if (showEnding) main.append(renderEnding(app));
  else main.append(renderView(app));
  return main;
}

function renderTitle(app) {
  let saved = null;
  try { saved = readSave(); } catch { saved = null; }
  const hasSave = Boolean(saved && saved.ok && saved.game);
  const main = h('main', { id: 'main', class: 'title-screen', tabindex: '-1' });
  const flash = renderFlash(app);
  if (flash) main.append(flash);
  const titleChildren = [
    h('p', { class: 'title-kicker', text: '万邦编年' }),
    h('h1', { class: 'title-name', text: '执国' }),
    h('p', { class: 'title-sub', text: '线框与文本的万邦经营游戏' }),
    h('div', { class: 'title-actions' },
      h('button', {
        class: 'btn btn-primary btn-large', type: 'button', fkey: 'title-new',
        on: { click: () => app.requestNewGame() },
      }, '新局'),
      hasSave ? h('button', {
        class: 'btn btn-large', type: 'button', fkey: 'title-continue',
        on: { click: () => app.continueGame() },
      }, '续局') : null),
  ];
  if (hasSave) {
    titleChildren.push(h('p', { class: 'title-save-note', text: `本机存档：${dateText(saved.game)}（${saved.game.polities?.[saved.game.playerId]?.name || '—'}）` }));
  }
  titleChildren.push(
    h('details', { class: 'title-import' },
      h('summary', { text: '导入存档' }),
      h('div', { class: 'title-import-body' }, ...importControls(app))),
    h('p', { class: 'title-colophon', text: '纸白、墨黑与一线朱砂。零外部依赖，存档保存在本机浏览器。' }));
  main.append(...titleChildren);
  return main;
}

export function renderScreen(app) {
  if (app.screen !== 'game' || !app.game) return renderTitle(app);
  const fragment = document.createDocumentFragment();
  fragment.append(renderTopbar(app));
  fragment.append(h('div', { class: 'layout' }, renderNav(app), renderMain(app)));
  return fragment;
}
