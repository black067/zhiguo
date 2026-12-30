// 国史：按分类筛选的编年记载，以及存档导出、导入、重开与回到标题。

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
    h('div', { class: 'form-row' },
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

export function renderHistory(app) {
  const game = app.game;
  const hu = app.uiGet('history', () => ({ category: '全部' }));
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
  root.append(viewHead('国史', '本局编年记载与存档。'));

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
  const chronPanel = panel('编年', { extra: h('span', { class: 'panel-note', text: `共 ${list.length} 条（新近在前）` }) });
  if (!list.length) {
    chronPanel.append(emptyText('暂无记载。'));
  } else {
    chronPanel.append(h('ol', { class: 'chronicle-list' }, list.map((entry) => h('li', { class: 'chronicle-entry' },
      h('div', { class: 'chronicle-head' },
        h('span', { class: 'chronicle-date', text: entryDate(entry) }),
        badge(entryCategory(entry), 'quiet'),
        h('span', { class: 'chronicle-title', text: entry?.title || '—' })),
      h('p', { class: 'chronicle-text', text: entry?.text || '' })))));
  }
  root.append(chronPanel);

  const savePanel = panel('存档');
  savePanel.append(...archiveTools(app));
  if (game.phase === 'ended') {
    savePanel.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-quiet', type: 'button', fkey: 'history-show-ending',
        on: { click: () => app.showEnding() },
      }, '查看终局评定')));
  }
  root.append(savePanel);
  return root;
}
