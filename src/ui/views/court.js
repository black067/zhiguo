// 议所（mode='council'）：随国体而变的决策场，也是唯一能改变局势的地方。
// 版面：场所名 / 季候 / 页内退朝 → 「待批」（要拍板的呈档、设官、改制、终局；竖排奏牍，全部显示）
// → 「旁议」（此刻可办的研习、查考、访求、通使；等权并置的事签，不分先后）→ 案下「另有他议…」。
// 不摆国势总账（六项国势在顶栏下常驻）、在办清单、四野近闻、全量树、统计。

import { h } from '../dom.js';
import { IDEA_MAP } from '../../content/ideas.js';
import { TECH_MAP } from '../../content/techs.js';
import { POLITY_FORMS } from '../../content/polities.js';
import { getPlayerPolity } from '../../systems/effects.js';
import { openIdeaPicker, openReformPicker, openTechStagePicker } from '../pickers.js';
import {
  EMPTY_CASE_LINE, buildCourtDocs, docActionKey, nextSeasonName, seasonGreeting,
} from '../courtDocs.js';
import { venueForForm, venueNoteForForm } from '../venues.js';

function runDocAction(app, action) {
  if (!action) return;
  try {
    // 新制文书：点开条目或发起改制即算看过，顶栏国体“议”字随之隐去。
    if (action.formId && typeof app.markPolitySeen === 'function') app.markPolitySeen(action.formId);
    if (action.type === 'idea-picker') {
      const idea = IDEA_MAP[action.ideaId];
      if (idea) openIdeaPicker(app, idea, action.mode || 'enact');
    } else if (action.type === 'tech-picker') {
      const tech = TECH_MAP[action.techId];
      if (tech) openTechStagePicker(app, tech, action.stage);
    } else if (action.type === 'reform-picker') {
      const form = POLITY_FORMS[action.formId];
      if (form) openReformPicker(app, form);
    } else if (action.type === 'lexicon') {
      app.openLexicon({ tab: action.tab, branch: action.branch, selected: action.selected, overview: false });
    } else if (action.type === 'go') {
      app.go(action.route);
    } else if (action.type === 'study') {
      // 研习是常设事务：直接执行（耗学识），成功与否由提示条如实给出。
      app.perform({ type: 'studyTech', techId: action.techId });
    } else if (action.type === 'hub') {
      // 其余一切决策都在“另有他议…”的四组面板里办理（这里直达对应面板）。
      app.openHub(action.panel);
    } else if (action.type === 'declare-ending') {
      app.openConfirm({
        title: '宣告天下混一',
        kicker: '终局',
        body: '将依当前国情生成终局评定并结束本局。存档保留，仍可查看国史。',
        confirmLabel: '宣告',
        cancelLabel: '再议',
        onConfirm: () => app.perform({ type: 'declareEnding' }),
      });
    }
  } catch (error) {
    app.flashNow('error', `无法打开：${error?.message || error}`);
    app.render();
  }
}

function factList(doc, className) {
  const facts = Array.isArray(doc.facts) ? doc.facts.filter(Boolean) : [];
  return facts.length ? h('ul', { class: className }, facts.map((fact) => h('li', { text: fact }))) : null;
}

function actionButtons(app, doc, onlyMain = false) {
  const actions = (Array.isArray(doc.actions) ? doc.actions : [])
    .filter((action) => !onlyMain || action.main === true);
  return actions.map((action) => h('button', {
    class: `court-act ${action.main ? 'court-act-main' : ''}`.trim(),
    type: 'button',
    fkey: docActionKey(doc, action),
    on: { click: () => runDocAction(app, action) },
  }, action.label));
}

/** 待批 · 奏牍：由头是一句完整的事，其下是必要事实与主次动作（竖排全宽，读起来是文书）。 */
function renderDoc(app, doc) {
  return h('article', { class: 'court-doc', 'aria-label': doc.title },
    h('p', { class: 'court-doc-lead', text: doc.lead }),
    factList(doc, 'court-doc-facts'),
    h('div', { class: 'court-doc-acts' }, actionButtons(app, doc)));
}

/** 旁议 · 事签：等权、并置、无先后；顶部一条细线，由头 + 小字事实 + 一个主动作。 */
function renderMotion(app, doc) {
  return h('article', { class: 'court-motion', 'aria-label': doc.title },
    h('p', { class: 'court-motion-lead', text: doc.lead }),
    factList(doc, 'court-motion-facts'),
    h('div', { class: 'court-motion-acts' }, actionButtons(app, doc, true)));
}

export function renderCourt(app) {
  const game = app.game;
  const player = getPlayerPolity(game);
  const formId = player?.form;
  const root = h('div', { class: 'view v3-court' });

  // 页眉：场所名（随当前国体）+ 季候短句 + 退朝主按钮。改制在办时国体未变，场所也不变；
  // 改制告成后的下一季，这个位置自然换成新场所名。
  root.append(h('header', { class: 'venue-head' },
    h('div', { class: 'venue-head-main' },
      h('p', { class: 'venue-note', text: venueNoteForForm(formId) }),
      h('h1', { class: 'venue-title', text: venueForForm(formId) }),
      h('p', { class: 'venue-date', text: seasonGreeting(game) })),
    h('button', {
      class: 'btn btn-primary end-turn', type: 'button', disabled: game.phase !== 'playing', fkey: 'end-turn',
      on: { click: () => app.requestEndTurn() },
    }, `退朝 · 入${nextSeasonName(game)}`)));

  const { pendingDocs, standingDocs } = buildCourtDocs(app);
  const section = h('section', { class: 'court-case', 'aria-label': '案上' });

  // 待批：只有确实等执政官拍板的事才出现（没有就不摆空标题），全部显示。
  if (pendingDocs.length) {
    section.append(h('div', { class: 'court-pending' },
      h('h2', { class: 'court-sec-title', text: '待批' }),
      h('div', { class: 'court-doc-stack' }, pendingDocs.map((doc) => renderDoc(app, doc)))));
  }

  // 旁议：此刻可办的常设事务，并行、等权、不分先后，全部显示（不因待批占位而消失）。
  if (standingDocs.length) {
    section.append(h('div', { class: 'court-standing' },
      h('div', { class: 'court-standing-head' },
        h('h2', { class: 'court-sec-title court-standing-title', text: '旁议' }),
        h('span', { class: 'court-standing-note', text: '并陈，不分先后' })),
      h('div', { class: 'court-standing-grid' }, standingDocs.map((doc) => renderMotion(app, doc)))));
  }

  // 两区都空：只留一句。
  if (!pendingDocs.length && !standingDocs.length) {
    section.append(h('div', { class: 'court-empty' },
      h('p', { class: 'court-empty-line', text: EMPTY_CASE_LINE })));
  }
  root.append(section);

  // 案下一条很轻的入口：先给全景（总览），再进具体面板；空案、正常都在。
  root.append(h('div', { class: 'court-hub' },
    h('button', {
      class: 'court-hub-open', type: 'button', fkey: 'hub-open',
      'aria-label': '另有他议：打开议所决策面板',
      on: { click: () => app.openHub() },
    }, '另有他议…')));

  // 终局已定、评定被收起后回到议所：只留一个回看入口。
  if (game.phase === 'ended') {
    root.append(h('section', { class: 'court-ending', 'aria-label': '终局' },
      h('p', { class: 'court-ending-line', text: '本局已终。' }),
      h('button', {
        class: 'court-link', type: 'button', fkey: 'court-show-ending',
        on: { click: () => app.showEnding() },
      }, '查看终局评定')));
  }
  return root;
}
