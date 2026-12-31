// 应用状态与动作派发。所有状态变更都在 structuredClone 的副本上调用引擎，
// 失败时只播报错误、不替换状态；成功则替换状态并自动 writeSave。

import { applyAction } from '../systems/actions.js';
import { endTurn } from '../systems/turn.js';
import { createInitialState } from '../systems/state.js';
import { deserializeGame, readSave, serializeGame, writeSave } from '../systems/save.js';
import { SELECTION_METHODS, STRUCTURES } from '../content/organizations.js';
import { h } from './dom.js';
import { renderOverlay, orgPickerState } from './overlays.js';
import { renderScreen } from './shell.js';
import { buildCourtDocs, docActionKey, pendingNote } from './courtDocs.js';
import { DEFAULT_HUB_PANEL } from './decisions.js';

export const ROUTES = ['court', 'browse', 'world', 'policy', 'tech', 'culture', 'office', 'staff', 'polity', 'history'];

function freshUi() {
  return {
    endingDismissed: false,
    world: { sel: null, targetAims: {}, war: {} },
    // 典籍三卷的界面状态：新局先停在卷签总览（overview=true），此后各卷各自记住所选。
    lexicon: {
      tab: 'policy',
      policy: { overview: true, branch: null, selected: null },
      culture: { overview: true, branch: null, selected: null },
      tech: { overview: true, branch: null, selected: null },
    },
    staff: {},
    history: { category: '全部' },
    // 查阅里当前所在的信息条目（只作侧栏高亮；culture 别名与 policy 路由分开记）。
    infoRoute: 'browse',
    // 已看过（点开条目/发起改制）的新制 id；顶栏国体入口的“议”字据此显示或隐去。
    politySeen: [],
  };
}

/** 确保 app.ui.lexicon 具备完整形状（旧存档迁移出的 ui、兜底调用都走这里）。 */
function ensureLexicon(app) {
  if (!app.ui) app.ui = freshUi();
  const ui = app.ui;
  if (!ui.lexicon || typeof ui.lexicon !== 'object') ui.lexicon = {};
  const lex = ui.lexicon;
  if (lex.tab !== 'culture') lex.tab = 'policy';
  for (const tree of ['policy', 'culture', 'tech']) {
    const state = lex[tree];
    if (!state || typeof state !== 'object') {
      lex[tree] = { overview: true, branch: null, selected: null };
    } else {
      if (typeof state.overview !== 'boolean') state.overview = true;
      if (state.branch === undefined) state.branch = null;
      if (state.selected === undefined) state.selected = null;
    }
  }
  if (!Array.isArray(ui.politySeen)) ui.politySeen = [];
  if (typeof ui.infoRoute !== 'string' || !ui.infoRoute) ui.infoRoute = 'browse';
  return lex;
}

function activeFkey() {
  const el = typeof document !== 'undefined' ? document.activeElement : null;
  if (!el || typeof el.getAttribute !== 'function') return null;
  return el.getAttribute('data-fkey');
}

function escapeSelector(value) {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') return CSS.escape(value);
  return String(value).replace(/["\\]/g, '\\$&');
}

function findByKey(container, key) {
  if (!container || !key) return null;
  try {
    return container.querySelector(`[data-fkey="${escapeSelector(key)}"]`);
  } catch {
    return null;
  }
}

function focusableIn(container) {
  if (!container) return [];
  const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return [...container.querySelectorAll(selector)].filter((el) => {
    if (el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
    return el.getClientRects().length > 0 || el.offsetWidth > 0 || el.offsetHeight > 0;
  });
}

function captureFields(container) {
  const map = new Map();
  if (!container) return map;
  for (const el of container.querySelectorAll('input[data-fkey], textarea[data-fkey]')) {
    if (['checkbox', 'radio', 'file'].includes(el.type)) continue;
    map.set(el.getAttribute('data-fkey'), el.value);
  }
  return map;
}

/** 只保留奏报里可序列化、可克隆的字段。 */
function plainReport(report) {
  if (!report || typeof report !== 'object') return null;
  return {
    date: report.date && typeof report.date === 'object' ? { ...report.date } : null,
    headline: typeof report.headline === 'string' ? report.headline : '',
    sections: (Array.isArray(report.sections) ? report.sections : []).map((section) => ({
      key: section?.key || '',
      title: section?.title || '',
      lines: (Array.isArray(section?.lines) ? section.lines : []).map((line) => ({
        text: String(line?.text ?? ''),
        // 引擎的“要事”标记必须随存档保留，邸报“本季要略”只认它。
        ...(line?.important === true ? { important: true } : {}),
      })),
    })),
  };
}

export function createApp(root) {
  if (!root) throw new Error('缺少应用根节点。');
  root.replaceChildren();

  const liveOk = h('div', { id: 'live-ok', class: 'sr-only', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
  const liveErr = h('div', { id: 'live-err', class: 'sr-only', role: 'alert', 'aria-live': 'assertive', 'aria-atomic': 'true' });
  const screenEl = h('div', { id: 'screen', class: 'screen' });
  const overlayEl = h('div', { id: 'overlay' });
  root.append(liveOk, liveErr, screenEl, overlayEl);

  const app = {
    root, liveOk, liveErr, screenEl, overlayEl,
    screen: 'title',
    game: null,
    route: 'court',
    // 两界：'council'（议所，只放当下要裁断的事）/ 'browse'（查阅，全部信息页）。
    mode: 'council',
    ui: null,
    modal: null,
    flash: null,
    focusMain: false,
    returningFocus: null,
    _flashId: 0,
    _announcedId: 0,
    _lastModal: null,
    _lastRoute: null,
  };

  function updateLive() {
    if (!app.flash) {
      app.liveOk.textContent = '';
      app.liveErr.textContent = '';
      return;
    }
    if (app.flash.id === app._announcedId) return;
    app._announcedId = app.flash.id;
    const node = app.flash.kind === 'error' ? app.liveErr : app.liveOk;
    const other = app.flash.kind === 'error' ? app.liveOk : app.liveErr;
    other.textContent = '';
    node.textContent = '';
    const id = app.flash.id;
    setTimeout(() => {
      if (app.flash && app.flash.id === id) node.textContent = app.flash.text;
    }, 30);
  }

  app.flashNow = function flashNow(kind, message) {
    app.flash = { kind: kind === 'error' ? 'error' : 'ok', text: String(message ?? ''), id: ++app._flashId };
  };

  app.uiGet = function uiGet(key, fallback) {
    if (!app.ui) app.ui = freshUi();
    if (app.ui[key] === undefined || app.ui[key] === null) {
      app.ui[key] = typeof fallback === 'function' ? fallback() : fallback;
    }
    return app.ui[key];
  };

  app.render = function render() {
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    const fkey = active && typeof active.getAttribute === 'function' ? active.getAttribute('data-fkey') : null;
    let selection = null;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') && typeof active.selectionStart === 'number') {
      try { selection = { start: active.selectionStart, end: active.selectionEnd }; } catch { selection = null; }
    }
    const fields = captureFields(app.screenEl);
    const modalOpened = Boolean(app.modal) && app.modal !== app._lastModal;
    const modalClosed = !app.modal && Boolean(app._lastModal);
    const hadFocusInOverlay = Boolean(active && app.overlayEl.contains(active));

    app.screenEl.replaceChildren(renderScreen(app));
    if (app.modal) app.overlayEl.replaceChildren(renderOverlay(app));
    else app.overlayEl.replaceChildren();
    if (app.modal) {
      app.screenEl.setAttribute('inert', '');
      app.screenEl.setAttribute('aria-hidden', 'true');
    } else {
      app.screenEl.removeAttribute('inert');
      app.screenEl.removeAttribute('aria-hidden');
    }

    for (const [key, value] of fields) {
      if (key == null) continue;
      const el = findByKey(app.screenEl, key);
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.type !== 'file') el.value = value;
    }
    updateLive();

    let target = null;
    let resetScroll = false;
    if (app.focusMain) {
      app.focusMain = false;
      resetScroll = true;
      target = app.screenEl.querySelector('#main');
    } else if (modalOpened) {
      target = app.overlayEl.querySelector('[data-autofocus]') || focusableIn(app.overlayEl)[0] || null;
    } else if (modalClosed) {
      target = findByKey(app.screenEl, app.returningFocus) || app.screenEl.querySelector('#main');
      app.returningFocus = null;
    } else if (app.modal) {
      target = findByKey(app.overlayEl, fkey);
      if (!target) {
        const lostFocus = !active || active === document.body || hadFocusInOverlay;
        if (lostFocus) target = app.overlayEl.querySelector('[data-autofocus]') || focusableIn(app.overlayEl)[0] || null;
      }
    } else if (fkey) {
      target = findByKey(app.screenEl, fkey);
      if (!target && active && active !== document.body) target = app.screenEl.querySelector('#main');
    }

    if (target && typeof target.focus === 'function') {
      // 聚焦主内容时不要让浏览器把页面滚到 #main 顶部，否则粘性顶栏会盖住左侧第一项导航。
      if (resetScroll && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try { window.scrollTo(0, 0); } catch { /* 忽略无滚动环境 */ }
      }
      // 换页时滚到页顶；同页内焦点回到被点控件时把它滚进视野；回落到主区时不改变阅读位置。
      const toMain = target === app.screenEl.querySelector('#main');
      try { target.focus({ preventScroll: resetScroll || toMain }); } catch { try { target.focus(); } catch { /* 无法聚焦时保持现状 */ } }
      if (selection && target === findByKey(app.screenEl, fkey) && typeof target.setSelectionRange === 'function') {
        try { target.setSelectionRange(selection.start, selection.end); } catch { /* 非文本输入不支持选区 */ }
      }
    }
    app._lastModal = app.modal;
    app._lastRoute = app.route;
  };

  app.trapFocus = function trapFocus(event) {
    if (!app.modal) return;
    const dialog = app.overlayEl.querySelector('.dialog');
    const list = focusableIn(app.overlayEl);
    if (!list.length) {
      event.preventDefault();
      if (dialog) dialog.focus();
      return;
    }
    const first = list[0];
    const last = list[list.length - 1];
    const current = document.activeElement;
    if (!current || !app.overlayEl.contains(current)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }
    if (event.shiftKey && (current === first || current === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  overlayEl.addEventListener('click', (event) => {
    if (event.target === overlayEl && app.modal) app.closeModal();
  });

  // -------------------------------------------------------------------------
  // 开局、存档与界面流转

  app.enterGame = function enterGame(game) {
    app.game = game;
    app.screen = 'game';
    app.route = 'court';
    app.mode = 'council';
    app.ui = freshUi();
    app.modal = null;
    app.flash = null;
    app.returningFocus = null;
    app.focusMain = true;
    app.render();
  };

  app.start = function start() {
    let result;
    try { result = readSave(); } catch (error) { result = { ok: false, game: null, error: `读取存档失败：${error?.message || error}` }; }
    if (result && result.ok && result.game) {
      app.game = result.game;
      app.screen = 'game';
      app.route = 'court';
      app.mode = 'council';
      app.ui = freshUi();
      app.modal = null;
      app.flash = null;
      app.focusMain = true;
      app.render();
      return;
    }
    app.screen = 'title';
    app.game = null;
    app.ui = null;
    app.modal = null;
    if (result?.error) app.flashNow('error', result.error);
    else app.flash = null;
    app.render();
  };

  app.newGame = function newGame() {
    let game;
    try { game = createInitialState({ seed: Date.now() }); } catch (error) {
      app.flashNow('error', `无法创建新局：${error?.message || error}`);
      app.render();
      return;
    }
    let saved;
    try { saved = writeSave(game); } catch (error) { saved = { ok: false, error: `写入存档失败：${error?.message || error}` }; }
    app.enterGame(game);
    if (!saved?.ok) {
      app.flashNow('error', `新局已开始，但自动存档失败：${saved?.error || '未知原因'}`);
      app.render();
    }
  };

  app.continueGame = function continueGame() {
    let result;
    try { result = readSave(); } catch (error) { result = { ok: false, game: null, error: `读取存档失败：${error?.message || error}` }; }
    if (result && result.ok && result.game) {
      app.enterGame(result.game);
      return;
    }
    app.flashNow('error', result?.error || '没有可继续的存档。');
    app.render();
  };

  app.requestNewGame = function requestNewGame() {
    let existing = null;
    try { existing = readSave(); } catch { existing = null; }
    if (existing && existing.ok && existing.game) {
      app.openConfirm({
        title: '新局',
        body: '本机已有存档。开新局将以新的对局覆盖原存档，原有进度不再保留。',
        confirmLabel: '开新局',
        onConfirm: () => app.newGame(),
      });
    } else {
      app.newGame();
    }
  };

  app.restart = function restart() {
    let game;
    try { game = createInitialState({ seed: Date.now() }); } catch (error) {
      app.modal = null;
      app.flashNow('error', `无法创建新局：${error?.message || error}`);
      app.render();
      return;
    }
    let saved;
    try { saved = writeSave(game); } catch (error) { saved = { ok: false, error: `写入存档失败：${error?.message || error}` }; }
    app.enterGame(game);
    app.flashNow(saved?.ok ? 'ok' : 'error', saved?.ok ? '已重开新局。' : `新局已开始，但自动存档失败：${saved?.error || '未知原因'}`);
    app.render();
  };

  app.requestRestart = function requestRestart() {
    app.openConfirm({
      title: '重开本局',
      body: '当前对局将被新的一局取代，原存档会被覆盖。',
      confirmLabel: '重开',
      onConfirm: () => app.restart(),
    });
  };

  app.toTitle = function toTitle() {
    app.screen = 'title';
    app.game = null;
    app.ui = null;
    app.modal = null;
    app.flash = null;
    app.route = 'court';
    app.mode = 'council';
    app.returningFocus = null;
    app.focusMain = true;
    app.render();
  };

  /**
   * 双界路由。court → 议所（route='court'，mode='council'）；
   * browse 与全部信息路由（world/polity/policy/tech/staff/office/history）→ 查阅（mode='browse'），
   * 并记 app.ui.infoRoute 供查阅目录高亮。culture 是 policy 的旧别名：进查阅、route='policy'、切文教卷。
   * 未知路由回议所。国体不在侧栏但始终可达。
   */
  app.go = function go(route) {
    if (!app.game) return;
    const lexicon = ensureLexicon(app);
    let target = ROUTES.includes(route) ? route : 'court';
    if (target === 'court') {
      app.mode = 'council';
      app.route = 'court';
    } else if (target === 'culture') {
      app.mode = 'browse';
      lexicon.tab = 'culture';
      app.route = 'policy';
      app.ui.infoRoute = 'culture';
    } else if (target === 'policy') {
      app.mode = 'browse';
      lexicon.tab = 'policy';
      app.route = 'policy';
      app.ui.infoRoute = 'policy';
    } else {
      app.mode = 'browse';
      app.route = target;
      app.ui.infoRoute = target;
    }
    if (app.ui && app.game?.phase === 'ended') app.ui.endingDismissed = true;
    app.focusMain = true;
    app.render();
  };

  /**
   * 记下“已看过的新制”：顶栏国体“议”字只在玩家真正点开某个新制条目或发起改制后隐去，
   * 误入国体页不会抹掉线索。可传一个 id 或 id 数组；不负责重绘，调用方自行 render。
   */
  app.markPolitySeen = function markPolitySeen(ids) {
    if (!app.ui) app.ui = freshUi();
    if (!Array.isArray(app.ui.politySeen)) app.ui.politySeen = [];
    const list = Array.isArray(ids) ? ids : [ids];
    for (const id of list) {
      if (typeof id === 'string' && id && !app.ui.politySeen.includes(id)) app.ui.politySeen.push(id);
    }
    return app.ui.politySeen;
  };

  /**
   * 打开典籍某卷的指定位置（朝堂文书、访求回朝后的“往其卷”都走这里）。
   * tab: 'policy' | 'culture' → policy 路由并按 tab 切卷；'tech' → tech 路由。
   * branch / selected 只在显式传入非空值时覆盖；overview 只在显式传入时修改，
   * 否则传了 branch 或 selected 就离开总览，都没传则保留该卷原有状态。
   */
  app.openLexicon = function openLexicon(options = {}) {
    if (!app.game) return;
    const opts = options && typeof options === 'object' ? options : {};
    const lexicon = ensureLexicon(app);
    const previousRoute = app.route;
    const requested = opts.tab === 'culture' ? 'culture' : opts.tab === 'tech' ? 'tech' : 'policy';
    const state = lexicon[requested];
    const has = (key) => Object.prototype.hasOwnProperty.call(opts, key);
    if (has('branch') && opts.branch !== null && opts.branch !== undefined && opts.branch !== '') {
      state.branch = opts.branch;
    }
    if (has('selected') && opts.selected !== null && opts.selected !== undefined && opts.selected !== '') {
      state.selected = opts.selected;
    }
    if (requested === 'tech') {
      app.route = 'tech';
    } else {
      lexicon.tab = requested;
      app.route = 'policy';
    }
    app.mode = 'browse';
    app.ui.infoRoute = requested;
    if (has('overview')) state.overview = Boolean(opts.overview);
    else if ((has('branch') && opts.branch) || (has('selected') && opts.selected)) state.overview = false;
    if (app.ui && app.game?.phase === 'ended') app.ui.endingDismissed = true;
    // 只有换页（或调用方明确要求）才把焦点移到正文并回到页顶；
    // 同一路由内切卷、选节点、返回总览等留给 render 按 data-fkey 恢复焦点，保持阅读位置。
    if (app.route !== previousRoute || opts.focusMain === true) app.focusMain = true;
    app.render();
  };

  app.showEnding = function showEnding() {
    if (!app.ui) return;
    app.ui.endingDismissed = false;
    app.route = 'court';
    app.mode = 'council';
    app.focusMain = true;
    app.render();
  };

  app.exportSave = function exportSave() {
    const game = app.game;
    if (!game) return;
    try {
      const text = serializeGame(game);
      const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = h('a', {
        href: url,
        download: `zhiguo-save-${Number(game.year) || 1}-${String(Number(game.turn) || 1).padStart(2, '0')}.json`,
      });
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => { try { URL.revokeObjectURL(url); } catch { /* 已释放 */ } }, 4000);
      app.flashNow('ok', '存档已导出为 JSON 文件。');
    } catch (error) {
      app.flashNow('error', `导出失败：${error?.message || error}`);
    }
    app.render();
  };

  app.importSaveText = function importSaveText(raw) {
    let data;
    try {
      data = deserializeGame(String(raw ?? ''));
    } catch (error) {
      app.flashNow('error', `导入失败：${error?.message || error}`);
      app.render();
      return false;
    }
    let saved;
    try { saved = writeSave(data); } catch (error) { saved = { ok: false, error: `写入存档失败：${error?.message || error}` }; }
    app.enterGame(data);
    app.flashNow(saved?.ok ? 'ok' : 'error', saved?.ok ? '存档已导入。' : `存档已导入，但自动存档失败：${saved?.error || '未知原因'}`);
    app.render();
    return true;
  };

  // -------------------------------------------------------------------------
  // 动作与回合

  app.dispatch = function dispatch(action, okText) {
    const game = app.game;
    if (!game) return { ok: false, error: '没有进行中的对局。' };
    let draft;
    try {
      draft = structuredClone(game);
    } catch (error) {
      const message = `无法复制当前状态：${error?.message || error}`;
      app.flashNow('error', message);
      return { ok: false, error: message };
    }
    let result;
    try {
      result = applyAction(draft, action);
    } catch (error) {
      result = { ok: false, error: `动作执行出错：${error?.message || error}` };
    }
    if (!result || !result.ok) {
      const message = result?.error || '动作未能执行。';
      app.flashNow('error', message);
      return { ok: false, error: message };
    }
    app.game = draft;
    let saved;
    try { saved = writeSave(draft); } catch (error) { saved = { ok: false, error: `写入存档失败：${error?.message || error}` }; }
    const text = okText || result.message || '已完成。';
    if (saved?.ok) app.flashNow('ok', text);
    else app.flashNow('error', `${text}（但自动存档失败：${saved?.error || '未知原因'}）`);
    return { ok: true, message: text, saved: Boolean(saved?.ok), saveError: saved?.ok ? null : saved?.error };
  };

  app.perform = function perform(action, okText) {
    const result = app.dispatch(action, okText);
    app.render();
    return result;
  };

  app.endQuarter = function endQuarter(triggerKey = activeFkey()) {
    const game = app.game;
    if (!game) return;
    if (game.phase !== 'playing') {
      app.flashNow('error', '本局已经结束。');
      app.render();
      return;
    }
    let draft;
    try {
      draft = structuredClone(game);
    } catch (error) {
      app.flashNow('error', `无法复制当前状态：${error?.message || error}`);
      app.render();
      return;
    }
    let result;
    try {
      result = endTurn(draft);
    } catch (error) {
      result = { ok: false, error: `结束本季时出错：${error?.message || error}` };
    }
    if (!result || !result.ok) {
      app.flashNow('error', result?.error || '无法结束本季。');
      app.render();
      return;
    }
    // endTurn 返回的 report 带有 line()/addHeadline() 方法；存档与后续 structuredClone 只接受纯数据，
    // 因此结算后立刻把奏报规范化为 { date, headline, sections[].lines[].text }（与从存档载入后的形状一致）。
    draft.lastReport = plainReport(draft.lastReport);
    app.game = draft;
    let saved;
    try { saved = writeSave(draft); } catch (error) { saved = { ok: false, error: `写入存档失败：${error?.message || error}` }; }
    if (saved?.ok) app.flash = null;
    else app.flashNow('error', `本季已结算，但自动存档失败：${saved?.error || '未知原因'}`);
    app.modal = { kind: 'report', triggerKey };
    app.render();
  };

  /**
   * 退朝：案上没有可裁断的文书就直接结算；有则只弹一次如实提醒（列题目，不排序、不建议），
   * 确认后再结算，奏报自动呈上。
   */
  app.requestEndTurn = function requestEndTurn() {
    const game = app.game;
    if (!game) return;
    if (game.phase !== 'playing') {
      app.flashNow('error', '本局已经结束。');
      app.render();
      return;
    }
    let note = '';
    try { note = pendingNote(app); } catch (error) { console.error(error); note = ''; }
    if (!note) {
      app.endQuarter('end-turn');
      return;
    }
    // 点“回案”时焦点回到第一件待批重事（requiresDecision）的主操作按钮；点“留待来季”则照常结算。
    let focusKey = 'end-turn';
    try {
      const first = buildCourtDocs(app).docs.find((doc) => doc.requiresDecision === true);
      const action = first?.actions?.find((item) => item.main) || first?.actions?.[0];
      if (first && action) focusKey = docActionKey(first, action);
    } catch { focusKey = 'end-turn'; }
    app.openConfirm({
      title: '退朝',
      kicker: '尚有文书未批',
      body: '案上文书未批。此刻退朝，留待来季再览。',
      note,
      cancelLabel: '回案',
      confirmLabel: '留待来季',
      // 触发按钮仍是退朝按钮：Esc / 遮罩 / 关闭回它；“回案”另用 cancelFocusKey 回第一件文书主操作。
      triggerKey: 'end-turn',
      cancelFocusKey: focusKey,
      onConfirm: () => app.endQuarter('end-turn'),
    });
  };

  // -------------------------------------------------------------------------
  // 弹层

  app.openConfirm = function openConfirm(config) {
    app.modal = {
      kind: 'confirm',
      title: config.title || '请确认',
      kicker: config.kicker || '确认',
      body: config.body || '',
      items: Array.isArray(config.items) ? config.items.map((item) => String(item ?? '')) : null,
      note: typeof config.note === 'string' ? config.note : '',
      confirmLabel: config.confirmLabel || '确认',
      cancelLabel: config.cancelLabel || '取消',
      onConfirm: config.onConfirm,
      triggerKey: config.triggerKey || activeFkey(),
      cancelFocusKey: typeof config.cancelFocusKey === 'string' ? config.cancelFocusKey : '',
    };
    app.render();
  };

  /** 确认框的“取消/回案”路径：与 Esc 不同，焦点回到调用方指定的控件（如第一件文书的主操作）。 */
  app.dismissConfirm = function dismissConfirm() {
    const modal = app.modal;
    if (!modal || modal.kind !== 'confirm') return;
    app.returningFocus = modal.cancelFocusKey || modal.triggerKey || null;
    app.modal = null;
    app.render();
  };

  app.confirmModal = function confirmModal() {
    const modal = app.modal;
    if (!modal || modal.kind !== 'confirm') return;
    const onConfirm = modal.onConfirm;
    app.returningFocus = modal.triggerKey || null;
    app.modal = null;
    if (typeof onConfirm === 'function') onConfirm();
    else app.render();
  };

  app.closeModal = function closeModal() {
    if (!app.modal) return;
    app.returningFocus = app.modal.triggerKey || null;
    app.modal = null;
    app.render();
  };

  app.openReport = function openReport() {
    if (!app.game?.lastReport) {
      app.flashNow('error', '暂无奏报。');
      app.render();
      return;
    }
    app.modal = { kind: 'report', triggerKey: activeFkey() };
    app.render();
  };

  /**
   * “尚有他议…”：打开议所的四组决策面板（问学/四方/官署/国政）。
   * 面板名与面板内容由 decisions.js 负责；这里只挂弹层状态，导航/动作都在 renderHubBody 内完成。
   */
  app.openHub = function openHub(panelId = null) {
    if (!app.game) return;
    app.modal = {
      kind: 'hub',
      panel: typeof panelId === 'string' && panelId ? panelId : DEFAULT_HUB_PANEL,
      triggerKey: activeFkey(),
    };
    app.render();
  };

  /** 「求遗」：遣人负笈访求某类未闻典籍（不选人，只有简短确认）。 */
  app.openExplorePicker = function openExplorePicker(kind) {
    if (!app.game) return;
    const domain = ['policy', 'culture', 'tech'].includes(kind) ? kind : 'policy';
    app.modal = { kind: 'explore', domain, triggerKey: activeFkey(), error: null };
    app.render();
  };

  /** 求遗确认里点“遣人求遗”：成功则关层回到原卷，失败就地写明原因。 */
  app.submitExplore = function submitExplore() {
    const modal = app.modal;
    if (!modal || modal.kind !== 'explore') return;
    const result = app.dispatch({ type: 'startExploration', kind: modal.domain });
    if (result.ok) {
      app.returningFocus = modal.triggerKey || null;
      app.modal = null;
      if (app.ui && app.game?.phase === 'ended') app.ui.endingDismissed = false;
      app.render();
    } else {
      modal.error = result.error || '未能派出。';
      app.render();
    }
  };

  app.openOrgPicker = function openOrgPicker(config) {
    const game = app.game;
    if (!game) return;
    const selIds = Object.keys(SELECTION_METHODS || {});
    const strIds = Object.keys(STRUCTURES || {});
    const unlockedSel = game.unlocks?.selections || [];
    const unlockedStr = game.unlocks?.structures || [];
    const selection = selIds.find((id) => unlockedSel.includes(id)) || selIds[0] || null;
    const structure = strIds.find((id) => unlockedStr.includes(id)) || strIds[0] || null;
    app.modal = { kind: 'org', config, selection, structure, error: null, triggerKey: activeFkey() };
    app.render();
  };

  app.confirmOrg = function confirmOrg() {
    const modal = app.modal;
    if (!modal || modal.kind !== 'org') return;
    const config = modal.config || {};
    const state = orgPickerState(app, modal);
    if (state.reasons.length) {
      modal.error = state.reasons[0];
      app.render();
      return;
    }
    let action;
    try {
      action = config.action(modal.selection, modal.structure);
    } catch (error) {
      modal.error = `无法构建动作：${error?.message || error}`;
      app.render();
      return;
    }
    const result = app.dispatch(action);
    if (result.ok) {
      app.returningFocus = modal.triggerKey || null;
      app.modal = null;
      if (app.ui && app.game?.phase === 'ended') app.ui.endingDismissed = false;
    } else {
      modal.error = result.error || '未能执行。';
    }
    app.render();
  };

  return app;
}
