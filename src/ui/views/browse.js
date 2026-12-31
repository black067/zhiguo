// 查阅：信息界面。这里只放两样东西——
//   1. INFO_GROUPS：信息目录的单一数据源（外壳据此渲染查阅侧页目录，首页据此陈列四组八项）；
//   2. renderBrowseIndex：信息首页（目录页）。它不是仪表盘：目录本身只述类别，不读对局进度；
//      六项国势由外壳在顶栏下常驻显示（见 DESIGN_V6 §2），首页不再重复一折“国情”。
// 每条信息始终可达；有无内容由各自的信息页陈述实情。

import { h } from '../dom.js';
import { viewHead } from '../parts.js';

// 四组，顺序固定：四方 / 典章 / 职官 / 国史。条目数 1 / 4 / 2 / 1。
// route 即 app.go 的信息路由：staff 是职制页（沿用旧路由名），culture 是兼容入口（打开方略页的文教卷）。
// label 与 hint 只述类别，不报数、不催促。
export const INFO_GROUPS = [
  {
    id: 'sifang',
    label: '四方',
    items: [
      { route: 'world', label: '天下', hint: '舆图、邦国、出使与战事' },
    ],
  },
  {
    id: 'dianzhang',
    label: '典章',
    items: [
      { route: 'polity', label: '国体', hint: '当前之制、可议之制与政务' },
      { route: 'policy', label: '方略', hint: '未行之制，案上诸卷' },
      { route: 'culture', label: '文教', hint: '化民成俗，文字与学统' },
      { route: 'tech', label: '科技', hint: '格物致知，案上诸卷' },
    ],
  },
  {
    id: 'zhiguan',
    label: '职官',
    items: [
      { route: 'staff', label: '职制', hint: '选拔机制与组织架构' },
      { route: 'office', label: '执务', hint: '在办官署与在行制度' },
    ],
  },
  {
    id: 'guoshi',
    label: '国史',
    items: [
      { route: 'history', label: '国史', hint: '本局编年与存档' },
    ],
  },
];

/** 信息首页：四组目录，一组一行；组名是左轴（h2），条目共用同一组列位，整块可点。 */
export function renderBrowseIndex(app) {
  const index = h('nav', { class: 'browse-index', 'aria-label': '信息目录' },
    INFO_GROUPS.map((group) => {
      const headingId = `browse-group-${group.id}`;
      return h('section', {
        class: `browse-group browse-group-${group.id}`,
        'aria-labelledby': headingId,
      },
      h('h2', { class: 'browse-group-title', id: headingId, text: group.label }),
      h('ul', { class: 'browse-entries', role: 'list' },
        group.items.map((item) => h('li', { class: 'browse-entry-cell' },
          h('button', {
            class: 'browse-entry',
            type: 'button',
            fkey: `browse-${item.route}`,
            'aria-label': `查阅：${item.label}`,
            'aria-describedby': `browse-hint-${item.route}`,
            on: { click: () => app.go(item.route) },
          },
          h('span', { class: 'browse-entry-name', text: item.label }),
          h('span', { class: 'browse-entry-hint', id: `browse-hint-${item.route}`, text: item.hint }))))));
    }));

  return h('div', { class: 'view view-browse' },
    viewHead('查阅', '四方、典章、职官与国史。'),
    index);
}
