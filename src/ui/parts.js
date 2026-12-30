// 界面通用零件：标题、面板、事实表、条件清单、阻断原因、进度条。
// 这里只把引擎给出的数据排成文本与线框，不生成任何建议或优先级。

import { h } from './dom.js';
import { barWidth, num } from './format.js';
import { TEAM_SEED } from '../content/people.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { getCapacityUsed, getMaxCapacity } from '../systems/effects.js';

export function viewHead(title, lead) {
  return h('header', { class: 'view-head' },
    h('h1', { class: 'view-title', text: title }),
    lead ? h('p', { class: 'view-lead', text: lead }) : null);
}

export function panel(title, options = null, ...children) {
  const opts = options || {};
  return h('section', { class: `panel ${opts.className || ''}`.trim(), 'aria-label': opts.ariaLabel || null },
    title ? h('div', { class: 'panel-head' },
      h('h2', { class: 'panel-title', text: title }),
      opts.extra || null) : null,
    ...children);
}

export function subhead(value) {
  return h('h3', { class: 'subhead', text: value });
}

export function emptyText(value) {
  return h('p', { class: 'empty', text: value });
}

export function hint(value) {
  return h('p', { class: 'hint', text: value });
}

export function badge(value, tone = 'quiet') {
  return h('span', { class: `badge badge-${tone}`, text: value });
}

/** 事实表：rows 为 [标签, 值] 二元组；值为空时跳过该行。 */
export function facts(rows) {
  const dl = h('dl', { class: 'facts' });
  for (const row of rows || []) {
    if (!row) continue;
    const [label, value] = Array.isArray(row) ? row : [row.label, row.value];
    if (value === null || value === undefined || value === '') continue;
    dl.append(h('div', { class: 'fact-row' },
      h('dt', { text: label }),
      h('dd', null, value instanceof Node ? value : String(value))));
  }
  return dl;
}

/** 条件清单：met 用文字“已备 / 未备”标识，不只靠颜色。 */
export function checklist(items, emptyValue = '无附加条件。') {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return h('p', { class: 'empty', text: emptyValue });
  return h('ul', { class: 'checklist' },
    list.map((item) => h('li', { class: `check ${item.met ? 'is-met' : 'is-unmet'}` },
      h('span', { class: 'check-mark', text: item.met ? '已备' : '未备' }),
      h('span', { class: 'check-label', text: item.label || '—' }))));
}

/** 阻断原因清单。reasons 为空时返回空文档片段，便于直接 append 到容器而不产生多余节点。 */
export function blockersBlock(reasons, title = '暂不能执行：') {
  const list = Array.isArray(reasons) ? reasons.filter(Boolean) : [];
  if (!list.length) return document.createDocumentFragment();
  return h('div', { class: 'blockers' },
    h('p', { class: 'blockers-title', text: title }),
    h('ul', { class: 'blockers-list' }, list.map((reason) => h('li', { text: reason }))));
}

/** 细线使用条：只用作数量示意，旁边始终有数字文本。 */
export function meter(value, max, label) {
  return h('div', { class: 'meter', role: 'img', 'aria-label': label || `${num(value)} / ${num(max)}` },
    h('span', { class: 'meter-fill', style: { width: barWidth(value, max) } }));
}

// ---------------------------------------------------------------------------
// 幕僚与任务的小查询（只读）

export function memberState(game, memberId) {
  return game?.team?.[memberId] || { id: memberId, busyMissionId: null, missionsDone: 0 };
}

export function isMemberFree(game, memberId) {
  return !memberState(game, memberId).busyMissionId;
}

export function findMemberMission(game, memberId) {
  const state = memberState(game, memberId);
  if (!state.busyMissionId) return null;
  return (game.missions || []).find((mission) => mission.id === state.busyMissionId) || null;
}

export function findInvestigationMission(game, targetType, targetId) {
  return (game.missions || []).find((mission) => mission.type === 'investigate'
    && mission.targetType === targetType && mission.targetId === targetId) || null;
}

/** 幕僚任务的目标名称（存档里的 mission 可能缺少 targetName 等展示字段）。 */
export function missionTargetName(game, mission) {
  if (!mission) return '—';
  if (mission.type === 'investigate') {
    const node = mission.targetType === 'tech' ? TECH_MAP[mission.targetId] : IDEA_MAP[mission.targetId];
    return node?.name || mission.targetId || '—';
  }
  return game.polities?.[mission.targetId]?.name || mission.targetId || '—';
}

export function phaseReasons(game) {
  return game?.phase === 'playing' ? [] : ['本局已经结束。'];
}

/** 新建官署所需的治理容量；不足时返回与引擎同口径的事实说明。 */
export function capacityFullReason(game, needed = 1) {
  const used = getCapacityUsed(game);
  const max = getMaxCapacity(game);
  if (used + needed <= max) return null;
  return `治理容量已满（已用 ${used} / 上限 ${max}）。`;
}
