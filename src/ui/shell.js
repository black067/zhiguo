// 外壳：标题屏、顶栏（国体印署 + 议所/查阅切换 + 日期）、查阅目录、主内容区与终局页。视图在此注册。
// 两界模型：议所（mode='council'，route='court'）只放当下要裁断的事；查阅（mode='browse'）放全部信息页。

import { h } from './dom.js';
import { emptyText, panel } from './parts.js';
import { ENDING_SCORE_LABELS, dateText, formName, num, statLabel } from './format.js';
import { readSave } from '../systems/save.js';
import { getPlayerPolity } from '../systems/effects.js';
import { unseenPolityForms } from './courtDocs.js';
import { venueForForm } from './venues.js';
import { INFO_GROUPS, renderBrowseIndex } from './views/browse.js';
import { renderCourt } from './views/court.js';
import { renderWorld } from './views/world.js';
import { renderIdeasView } from './views/ideas.js';
import { renderTechView } from './views/tech.js';
import { renderOffice } from './views/office.js';
import { renderStaff } from './views/staff.js';
import { renderPolityView } from './views/polity.js';
import { importControls, renderHistory } from './views/history.js';

const VIEW_LABELS = {
  court: '议所', browse: '查阅', world: '天下', policy: '方略', tech: '科技', culture: '文教',
  office: '执务', staff: '职制', polity: '国体', history: '国史',
};

// 查阅里的信息页。议所（court）不在这里：它由 renderView 按 app.mode 直接交给 renderCourt。
const VIEWS = {
  browse: renderBrowseIndex,
  world: renderWorld,
  policy: (app) => renderIdeasView(app, app.ui?.lexicon?.tab === 'culture' ? 'culture' : 'policy'),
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

// ---------------------------------------------------------------------------
// 顶栏：左=国名·国体（整块一个入口，未阅新制旁浮“议”）/ 中=议所·场所 / 查阅 / 右=日期。
// 不放六项国势，也不放退朝按钮（退朝在议所页内）。

function renderTopbar(app) {
  const game = app.game;
  const player = getPlayerPolity(game);
  const polityName = player?.name || '—';
  const form = formName(player?.form);
  const venue = venueForForm(player?.form);
  const browsing = app.mode === 'browse';
  // 有尚未看过的新制时，国体入口旁才浮出一个细朱砂“议”字；点开该新制（或改制）后即消，误入国体页不消。
  let notice = false;
  if (app.ui) {
    try { notice = unseenPolityForms(game, app.ui).length > 0; } catch { notice = false; }
  }
  return h('header', { class: 'topbar v3-topbar' },
    h('div', { class: 'topbar-brand' },
      h('button', {
        class: 'topbar-seal', type: 'button', fkey: 'topbar-polity',
        'aria-label': `国体：${polityName} · ${form}${notice ? '，有新制可议' : ''}，前往查阅·国体`,
        title: '国体',
        on: { click: () => app.go('polity') },
      },
      h('span', { class: 'brand-name', text: polityName }),
      h('span', { class: 'brand-form', text: form }),
      h('span', { class: 'topbar-polity-word', text: '国体' }),
      notice ? h('span', { class: 'topbar-polity-note', text: '议' }) : null)),
    h('div', { class: 'topbar-modes', role: 'group', 'aria-label': '界面切换' },
      h('button', {
        class: `mode-btn ${browsing ? '' : 'is-active'}`.trim(), type: 'button', fkey: 'mode-council',
        'aria-pressed': browsing ? 'false' : 'true', 'aria-label': `议政：${venue}`,
        title: `回议所：${venue}`,
        on: { click: () => app.go('court') },
      }, h('span', { class: 'mode-btn-lead', text: '议所 · ' }), h('span', { class: 'mode-btn-label', text: venue })),
      h('span', { class: 'mode-sep', 'aria-hidden': 'true' }),
      h('button', {
        class: `mode-btn ${browsing ? 'is-active' : ''}`.trim(), type: 'button', fkey: 'mode-browse',
        'aria-pressed': browsing ? 'true' : 'false', 'aria-label': '查阅：信息目录',
        title: '查阅：信息目录',
        on: { click: () => app.go('browse') },
      }, h('span', { class: 'mode-btn-label', text: '查阅' }))),
    h('div', { class: 'topbar-date', text: dateText(game) }));
}

// ---------------------------------------------------------------------------
// 查阅左侧目录：四组八项，来自 browse.js 的 INFO_GROUPS（不另抄一份数据）。

function renderInfoNav(app) {
  const current = app.ui?.infoRoute || null;
  const homeActive = current === 'browse';
  return h('nav', { class: 'sidenav v3-sidenav v3-info-nav', 'aria-label': '查阅目录' },
    h('button', {
      class: `v3-info-home ${homeActive ? 'is-active' : ''}`.trim(), type: 'button', fkey: 'info-nav-browse',
      'aria-current': homeActive ? 'page' : null,
      title: '查阅首页：四组目录',
      on: { click: () => app.go('browse') },
    }, '查阅'),
    h('div', { class: 'v3-info-groups' }, INFO_GROUPS.map((group) => h('div', { class: 'v3-info-group' },
      h('p', { class: 'v3-info-group-title', text: group.label }),
      h('ul', { class: 'v3-info-list' }, (group.items || []).map((item) => {
        const active = current === item.route;
        return h('li', null,
          h('button', {
            class: `v3-info-btn ${active ? 'is-active' : ''}`.trim(), type: 'button',
            'aria-current': active ? 'page' : null,
            fkey: `info-nav-${item.route}`,
            title: item.hint || null,
            on: { click: () => app.go(item.route) },
          }, item.label));
      }))))));
}

// ---------------------------------------------------------------------------
// 终局页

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
          app.go('history');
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

// ---------------------------------------------------------------------------
// 主内容区

function renderView(app) {
  const browsing = app.mode === 'browse';
  const route = browsing ? (VIEWS[app.route] ? app.route : 'browse') : 'court';
  try {
    return browsing ? VIEWS[route](app) : renderCourt(app);
  } catch (error) {
    console.error(error);
    return h('div', { class: 'view' },
      h('header', { class: 'view-head' }, h('h1', { class: 'view-title', text: VIEW_LABELS[route] || '查阅' })),
      panel('页面无法显示', null, emptyText(`此页渲染出错：${error?.message || error}`)));
  }
}

function renderMain(app) {
  const game = app.game;
  const browsing = app.mode === 'browse';
  const index = browsing && app.route === 'browse';
  const main = h('main', {
    id: 'main',
    class: `main v3-main ${browsing ? 'v3-browse-main' : 'v3-council-main'}${index ? ' v3-browse-index-main' : ''}`,
    tabindex: '-1',
  });
  const flash = renderFlash(app);
  if (flash) main.append(flash);
  // 终局页优先于议所与查阅。
  const showEnding = game.phase === 'ended' && game.ending && app.ui && !app.ui.endingDismissed;
  if (showEnding) main.append(renderEnding(app));
  else main.append(renderView(app));
  return main;
}

// ---------------------------------------------------------------------------
// 标题屏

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
  const browsing = app.mode === 'browse';
  const fragment = document.createDocumentFragment();
  fragment.append(renderTopbar(app));
  if (browsing && app.route !== 'browse') {
    // 查阅子页：左侧固定信息目录 + 右侧正文。
    fragment.append(h('div', { class: 'layout v3-layout v3-info-layout' }, renderInfoNav(app), renderMain(app)));
  } else {
    // 议所（无侧栏）与查阅首页（首页自带四组目录，不再叠一份侧栏）。
    fragment.append(renderMain(app));
  }
  return fragment;
}
