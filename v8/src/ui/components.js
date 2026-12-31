// v8/src/ui/components.js — 可复用界面部件（纯 DOM；内容区可扩展，W1+ 只填数据/组件，不推翻壳）。

import { h } from './dom.js';
import { asList, itemText } from './format.js';

export function badge(text, kind = '') {
  return h('span', { class: `badge ${kind}`.trim() }, text);
}

export function w0Tag(label = 'W0 工程地基') {
  return h('span', { class: 'badge badge-w0', title: 'W0 只搭地基：真实入口与界面壳；六环内容、规则与 AI 世界待 W1+ 填入' }, label);
}

export function pendingTag(label = 'W1+ 填入内容') {
  return h('span', { class: 'tag tag-pending' }, label);
}

/** 页头（入口/索引/处境卡等非壳页面） */
export function pageHead({ eyebrow, title, lede, actions, children }) {
  return h('header', { class: 'page-head' },
    eyebrow ? h('p', { class: 'eyebrow' }, eyebrow) : null,
    h('div', { class: 'page-head-row' },
      h('div', null, h('h1', { class: 'page-title' }, title), lede ? h('p', { class: 'lede' }, lede) : null),
      actions ? h('div', { class: 'page-actions' }, asList(actions)) : null,
    ),
    children ?? null,
  );
}

/** 分区标题 + 内容 */
export function section(title, { aside, id, className = '', level = 2 } = {}, ...children) {
  return h('section', { class: `panel ${className}`.trim(), id: id || null },
    title ? h('div', { class: 'panel-head' },
      h(level === 3 ? 'h3' : 'h2', { class: 'panel-title' }, title),
      aside ? h('div', { class: 'panel-aside' }, aside) : null,
    ) : null,
    h('div', { class: 'panel-body' }, ...children),
  );
}

/**
 * 诚实的 W0 占位块：说明这里将来是什么，但 W0 没有内容/数据。
 * @param {{title?: string, tag?: string, lines?: any[], note?: string}} opts
 */
export function placeholderBlock({ title, tag = 'W1+ 填入内容', lines = [], note } = {}) {
  const list = asList(lines).map((line) => (typeof line === 'string' ? line : itemText(line))).filter(Boolean);
  return h('div', { class: 'placeholder' },
    h('div', { class: 'placeholder-head' }, pendingTag(tag), title ? h('span', { class: 'placeholder-title' }, title) : null),
    list.length ? h('ul', { class: 'placeholder-lines' }, list.map((l) => h('li', null, l))) : null,
    note ? h('p', { class: 'placeholder-note' }, note) : null,
  );
}

/** 键值列表。rows: [{k, v, pending?}]；v 可为字符串/数组/假值（假值显示 pending 文案） */
export function kvList(rows, { pendingText = 'W1+ 填入内容' } = {}) {
  return h('dl', { class: 'kv' }, rows.map((row) => {
    const vals = asList(row.v).map((x) => itemText(x)).filter(Boolean);
    const missing = row.pending || vals.length === 0;
    return h('div', { class: 'kv-row' },
      h('dt', null, row.k),
      h('dd', null, missing ? h('span', { class: 'muted-line' }, row.pendingText || pendingText) : (vals.length === 1 ? vals[0] : h('ul', { class: 'plain' }, vals.map((v) => h('li', null, v))))),
    );
  }));
}

/** 无内容时的引导/空状态（中性说明） */
export function notice(title, ...children) {
  return h('div', { class: 'notice' },
    h('h2', { class: 'notice-title' }, title),
    ...children.map((c) => (typeof c === 'string' ? h('p', null, c) : c)),
  );
}

/** 细注 */
export function fine(...children) {
  return h('p', { class: 'fine' }, ...children);
}

/** 静态“线框行”：标签 + W1+ 说明（不是假数据，只是结构预览） */
export function wireRow(tag, text, { tagClass = '' } = {}) {
  return h('li', { class: 'wire-row' },
    h('span', { class: `ring-tag ${tagClass}`.trim() }, tag),
    h('span', { class: 'wire-text' }, text),
  );
}

/** 事实/问法卡 */
export function factCard(title, desc, { tag = 'W1+ 填入本席事实' } = {}) {
  return h('div', { class: 'fact-card' },
    h('h3', { class: 'fact-title' }, title),
    h('p', { class: 'fact-desc' }, desc),
    h('p', { class: 'muted-line fact-pending' }, tag),
  );
}

/** 锚点按钮 */
export function linkBtn(label, href, { variant = '', title } = {}) {
  return h('a', { class: `btn ${variant}`.trim(), href, title: title || null }, label);
}

/** 普通按钮 */
export function actionBtn(label, onClick, { variant = '', disabled = false, type = 'button', title } = {}) {
  return h('button', { class: `btn ${variant}`.trim(), type, disabled: disabled || false, title: title || null, onClick }, label);
}

/** 小标签组（例如 证据/环名） */
export function tagRow(items) {
  const list = asList(items).filter(Boolean);
  if (!list.length) return null;
  return h('div', { class: 'tag-row' }, list.map((it) => (it instanceof Node ? it : h('span', { class: 'tag' }, String(it)))));
}
