// 职制（route 沿用 staff）：选拔机制 × 组织架构两轴参考。
// 只陈列制度本身——已可用的选项与未行之选；不做选择、不列人物、不推荐搭配。
// 组织选择器只在议所（方略/科技/国体的新立决定）里出现，本页仅供查阅。

import { h } from '../dom.js';
import { panel, viewHead } from '../parts.js';
import { signedNum } from '../format.js';
import {
  DIMENSIONS, INITIAL_OPTIONS, SELECTION_METHODS, STRUCTURES, describeUnlock,
} from '../../content/organizations.js';

const AXES = [
  {
    key: 'selections',
    title: '选拔机制',
    lead: '选拔决定谁入局：由谁出任、凭何而进。',
    defs: SELECTION_METHODS,
  },
  {
    key: 'structures',
    title: '组织架构',
    lead: '架构决定权责如何分布：如何分工、如何署名、向谁负责。',
    defs: STRUCTURES,
  },
];

/** 已解锁的选项 id；旧档或异常缺少 unlocks 时退回初始选项。 */
function unlockedIds(game, axis) {
  const raw = game.unlocks?.[axis.key];
  if (Array.isArray(raw)) return new Set(raw);
  return new Set(INITIAL_OPTIONS[axis.key] || []);
}

/** 维度短语：沿用组织选择器同一口径（维度名 + 带符号刻度）。 */
function attrText(attrs) {
  return Object.entries(DIMENSIONS)
    .map(([key, dim]) => `${dim.name} ${signedNum(attrs?.[key] ?? 0, 0)}`)
    .join(' · ');
}

function optionRow(id, def) {
  return h('li', { class: 'annex-posts-item' },
    h('div', { class: 'annex-posts-head' },
      h('h3', { class: 'annex-posts-name', text: def.name || id }),
      def.subtitle ? h('span', { class: 'annex-posts-sub', text: def.subtitle }) : null),
    def.desc ? h('p', { class: 'annex-posts-desc', text: def.desc }) : null,
    h('p', { class: 'annex-posts-attrs' },
      h('span', { class: 'annex-posts-label', text: '维度' }),
      h('span', { class: 'annex-posts-attr-text', text: attrText(def.attrs) })),
    def.prototype ? h('p', { class: 'annex-posts-proto', text: `原型：${def.prototype}` }) : null);
}

function lockedRow(id, def) {
  return h('li', { class: 'annex-posts-locked' },
    h('span', { class: 'annex-posts-locked-name', text: def.name || id }),
    h('span', { class: 'annex-posts-locked-cond', text: def.unlock ? describeUnlock(def.unlock) : '条件未满足' }));
}

function axisSection(game, axis) {
  const unlocked = unlockedIds(game, axis);
  const entries = Object.entries(axis.defs || {});
  const available = entries.filter(([id]) => unlocked.has(id));
  const locked = entries.filter(([id]) => !unlocked.has(id));
  return h('section', { class: 'panel annex-posts-panel annex-posts-axis', 'aria-label': axis.title },
    h('div', { class: 'panel-head' },
      h('h2', { class: 'panel-title', text: axis.title }),
      h('span', { class: 'panel-note', text: `可用 ${available.length} 种` })),
    h('p', { class: 'annex-posts-lead', text: axis.lead }),
    available.length
      ? h('ul', { class: 'annex-posts-list' }, available.map(([id, def]) => optionRow(id, def)))
      : h('p', { class: 'empty', text: '尚无可用之选。' }),
    locked.length
      ? h('details', { class: 'annex-details annex-posts-locked-fold' },
        h('summary', { class: 'annex-posts-locked-summary', text: `未行之选（${locked.length}）` }),
        h('ul', { class: 'annex-posts-locked-list' }, locked.map(([id, def]) => lockedRow(id, def))))
      : null);
}

export function renderStaff(app) {
  const game = app.game;
  const root = h('div', { class: 'view view-staff view-posts' });
  root.append(viewHead('职制', '为每一项事业，择选拔机制与组织架构各一。'));
  root.append(h('p', {
    class: 'annex-posts-note',
    text: '每设一官署，两轴各选其一；维度取 −2 至 +2，快慢、质量、偏差由二者与事务性质共同决定。',
  }));
  root.append(h('div', { class: 'annex-posts-grid' }, AXES.map((axis) => axisSection(game, axis))));
  return root;
}
