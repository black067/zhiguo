// 国史：按分类筛选的编年记载，以及藏在页面末尾“藏”抽屉里的存档事务。
// 编年按季分组，像一册书：先见最近一季，往季收在「展开更早」里；分类筛选后列出该类全部。

import { h } from '../dom.js';
import { badge, emptyText, hint, panel, viewHead } from '../parts.js';
import { turnLabel } from '../format.js';
import { seasonName } from '../../systems/state.js';

function entryDate(entry) {
  if (Number.isInteger(entry?.year) && Number.isInteger(entry?.season)) {
    return `第 ${entry.year} 年 · ${seasonName(entry.season)}`;
  }
  return turnLabel(entry?.turn);
}

function entryCategory(entry) {
  return entry?.category || '其他';
}

function readFile(app, event) {
  const input = event.target;
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => app.importSaveText(String(reader.result ?? ''));
  reader.onerror = () => {
    app.flashNow('error', `读取文件失败：${reader.error?.message || '未知错误'}`);
    app.render();
  };
  reader.readAsText(file);
}

/** 导入控件：文件选择与文本粘贴。标题屏与国史页共用。 */
export function importControls(app) {
  const textarea = h('textarea', {
    class: 'import-text', rows: '3', spellcheck: 'false', autocomplete: 'off',
    'aria-label': '粘贴存档文本', placeholder: '在此粘贴存档 JSON 文本', fkey: 'import-text',
  });
  return [
    h('div', { class: 'import-block' },
      h('label', { class: 'field-label', htmlFor: 'import-file', text: '导入存档文件（.json）' }),
      h('input', {
        type: 'file', id: 'import-file', accept: '.json,application/json', fkey: 'import-file',
        on: { change: (event) => readFile(app, event) },
      }),
      h('label', { class: 'field-label', htmlFor: 'import-text', text: '或粘贴存档文本' }),
      textarea,
      h('div', { class: 'form-row' },
        h('button', {
          class: 'btn', type: 'button', fkey: 'import-text-apply',
          on: { click: () => app.importSaveText(textarea.value) },
        }, '导入文本'))),
  ];
}

export function archiveTools(app) {
  return [
    hint('每次成功动作与结束回合后自动写入本机存档。'),
    h('div', { class: 'form-row annex-save-actions' },
      h('button', {
        class: 'btn', type: 'button', fkey: 'save-export',
        on: { click: () => app.exportSave() },
      }, '导出 JSON'),
      h('button', {
        class: 'btn', type: 'button', fkey: 'save-restart',
        on: { click: () => app.requestRestart() },
      }, '重开（需确认）'),
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'save-title',
        on: { click: () => app.toTitle() },
      }, '回到标题')),
    ...importControls(app),
  ];
}

/** 折叠块：打开状态即时记入 store，点内部按钮触发重绘后仍保持展开。 */
function disclosure(openState, key, options, ...children) {
  const el = h('details', {
    class: `annex-details ${options.className || ''}`.trim(),
    open: Boolean(openState[key]),
  },
  h('summary', { class: options.summaryClass || 'annex-chron-summary', text: options.summary }),
  ...children);
  const sync = () => { if (el.open) openState[key] = true; else delete openState[key]; };
  el.addEventListener('toggle', sync);
  el.addEventListener('click', sync, true);
  return el;
}

/** 把新近在前的条目按“季”连续分组。 */
function groupByDate(list) {
  const groups = [];
  for (const entry of list) {
    const date = entryDate(entry);
    const last = groups[groups.length - 1];
    if (last && last.date === date) last.entries.push(entry);
    else groups.push({ date, entries: [entry] });
  }
  return groups;
}

/** 最近一季与往季。 */
function splitLatest(groups) {
  if (!groups.length) return { recent: [], earlier: [] };
  return { recent: [groups[0]], earlier: groups.slice(1) };
}

function countEntries(groups) {
  return groups.reduce((sum, group) => sum + group.entries.length, 0);
}

function chronicleEntries(entries) {
  return h('ol', { class: 'chronicle-list annex-chron-entries' }, entries.map((entry) => h('li', { class: 'chronicle-entry' },
    h('div', { class: 'chronicle-head' },
      badge(entryCategory(entry), 'quiet'),
      h('span', { class: 'chronicle-title', text: entry?.title || '—' })),
    h('p', { class: 'chronicle-text', text: entry?.text || '' }))));
}

function chronicleGroups(groups) {
  return h('ol', { class: 'annex-chron-groups' }, groups.map((group) => h('li', { class: 'annex-chron-group' },
    h('h3', { class: 'chronicle-date annex-chron-date', text: group.date }),
    chronicleEntries(group.entries))));
}

export function renderHistory(app) {
  const game = app.game;
  const hu = app.uiGet('history', () => ({ category: '全部' }));
  if (!hu.earlierOpen || typeof hu.earlierOpen !== 'object') hu.earlierOpen = {};
  const chronicle = Array.isArray(game.chronicle) ? game.chronicle : [];
  const categories = ['全部'];
  for (const entry of chronicle) {
    const category = entryCategory(entry);
    if (!categories.includes(category)) categories.push(category);
  }
  const active = categories.includes(hu.category) ? hu.category : '全部';
  const countOf = (category) => (category === '全部'
    ? chronicle.length
    : chronicle.filter((entry) => entryCategory(entry) === category).length);

  const root = h('div', { class: 'view view-history' });
  root.append(viewHead('国史', '本局编年与存档。'));

  const tabs = h('div', { class: 'tabs', role: 'group', 'aria-label': '国史分类' },
    categories.map((category, index) => h('button', {
      class: `tab ${category === active ? 'is-active' : ''}`.trim(),
      type: 'button',
      'aria-pressed': category === active ? 'true' : 'false',
      fkey: `history-cat-${index}`,
      on: { click: () => { hu.category = category; app.render(); } },
    }, `${category} ${countOf(category)}`)));
  root.append(tabs);

  const list = [...chronicle].reverse().filter((entry) => active === '全部' || entryCategory(entry) === active);
  const chronPanel = panel('编年', { extra: h('span', { class: 'panel-note', text: `共 ${list.length} 条（新近在前）` }), className: 'annex-history-panel' });
  if (!list.length) {
    chronPanel.append(emptyText('暂无记载。'));
  } else {
    const groups = groupByDate(list);
    if (active !== '全部') {
      chronPanel.append(chronicleGroups(groups));
    } else {
      const { recent, earlier } = splitLatest(groups);
      chronPanel.append(chronicleGroups(recent));
      if (earlier.length) {
        chronPanel.append(disclosure(hu.earlierOpen, active, {
          className: 'annex-chron-earlier',
          summaryClass: 'annex-chron-earlier-summary',
          summary: `展开更早 · 往季 ${countEntries(earlier)} 条`,
        }, chronicleGroups(earlier)));
      }
    }
  }
  root.append(chronPanel);

  // 存档不是仪表盘：卷末一只“藏”的抽屉，合着只见一行名目，展开才是导出、导入、重开与回标题。
  const saveDrawer = h('details', {
    class: 'annex-details annex-save-drawer', open: Boolean(hu.saveOpen),
  },
  h('summary', { class: 'annex-save-summary' },
    h('span', { class: 'annex-save-title', text: '藏 · 存档' }),
    h('span', { class: 'annex-save-note', text: '导出 · 导入 · 重开 · 回标题' })),
  h('div', { class: 'annex-save-body' },
    ...archiveTools(app),
    game.phase === 'ended'
      ? h('div', { class: 'form-row' },
        h('button', {
          class: 'btn btn-quiet', type: 'button', fkey: 'history-show-ending',
          on: { click: () => app.showEnding() },
        }, '查看终局评定'))
      : null));
  const syncSave = () => { hu.saveOpen = saveDrawer.open; };
  saveDrawer.addEventListener('toggle', syncSave);
  saveDrawer.addEventListener('click', syncSave, true);
  root.append(saveDrawer);
  return root;
}
