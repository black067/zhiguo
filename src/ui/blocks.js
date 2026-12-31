// 领域积木：调查档案、历史档案、方略/科技条目的只读事实。供方略、文教、科技、执务等视图复用。
// V5：查阅彻底只读——这里不生成任何动作按钮、表单或组织选择器；
// 查考、定策、研习、转化、推广、改制都在议所办理，本文件只述事实。

import { h } from './dom.js';
import { emptyText, facts, findInvestigationMission, hint, subhead } from './parts.js';
import { num, safeUrl, textList, turnLabel } from './format.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { INVESTIGATION_GRADES, investigationGradeFor } from '../systems/org.js';
import { ideaStateLabel, techStateLabel } from '../systems/selectors.js';
import { MISSION_DEFS } from '../systems/diplomacy.js';
import { describeSelectionStructure } from '../systems/effects.js';

/** 接受度 / 修好等因素分解列表：label 与带符号数值。 */
export function factorsList(factors, digits = 1) {
  const list = Array.isArray(factors) ? factors : [];
  if (!list.length) return null;
  return h('ul', { class: 'factor-list' }, list.map((factor) => {
    const value = Number(factor?.value);
    const abs = Number.isFinite(value) ? num(Math.abs(value), digits) : '—';
    const sign = value > 0 ? '+' : value < 0 ? '−' : '';
    return h('li', null,
      h('span', { text: factor?.label ?? '—' }), ' ',
      h('span', { class: 'factor-value', text: `${sign}${abs}` }));
  }));
}

// ---------------------------------------------------------------------------
// 历史档案与史料来源

function paragraphs(value) {
  const list = textList(value);
  if (!list.length) return null;
  return h('div', { class: 'archive-texts' }, list.map((item) => h('p', { text: item })));
}

function sourceItem(item) {
  let label = '';
  let url = null;
  if (item && typeof item === 'object') {
    label = item.label ?? item.title ?? item.url ?? '';
    url = item.url ?? item.href ?? null;
  } else if (item !== null && item !== undefined) {
    label = String(item);
    if (/^https?:\/\//i.test(label.trim())) url = label.trim();
  }
  const href = safeUrl(url);
  if (href) {
    return h('li', null, h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, label || href));
  }
  return h('li', { text: label || '—' });
}

/** 历史档案：cases / borrow / limits / sources。全部用文本节点渲染。 */
export function historyArchive(history) {
  if (!history || typeof history !== 'object') return emptyText('暂无历史档案。');
  const parts = [];
  const cases = paragraphs(history.cases);
  const borrow = paragraphs(history.borrow);
  const limits = paragraphs(history.limits);
  if (cases) parts.push(h('div', { class: 'archive-section' }, h('h4', { class: 'archive-title', text: '史例' }), cases));
  if (borrow) parts.push(h('div', { class: 'archive-section' }, h('h4', { class: 'archive-title', text: '可鉴之处' }), borrow));
  if (limits) parts.push(h('div', { class: 'archive-section' }, h('h4', { class: 'archive-title', text: '局限与代价' }), limits));
  const sources = Array.isArray(history.sources) ? history.sources : [];
  if (sources.length) {
    parts.push(h('div', { class: 'archive-section' },
      h('h4', { class: 'archive-title', text: '史料来源' }),
      h('ul', { class: 'source-list' }, sources.map(sourceItem))));
  }
  if (!parts.length) return emptyText('暂无历史档案。');
  return h('div', { class: 'archive' }, ...parts);
}

export function prototypeRow(prototype) {
  const list = textList(prototype);
  if (!list.length) return null;
  return h('p', { class: 'prototype', text: `历史原型：${list.join('；')}` });
}

// ---------------------------------------------------------------------------
// 调查档案与只读的史料调查事实（查考在议所办理）

export function investigationArchive(state) {
  const inv = state?.investigation;
  if (!inv) return emptyText('尚无调查档案。');
  const grade = INVESTIGATION_GRADES[inv.grade];
  return facts([
    ['档案等级', inv.gradeName || grade?.name || '—'],
    ['调查于', turnLabel(inv.turn)],
    ['学识所得', grade ? `+${num(grade.knowledge)}` : '—'],
  ]);
}

/**
 * 未调查节点的史料调查区：只读事实——耗时、费用、按当前制度预计的档案等级，以及一句
 * “查考在议所办理”。没有任何按钮、链接或派员行为；在途只报在途，有档案后由
 * investigationArchive 呈现。
 */
export function investigationBlock(app, { targetType, targetId }) {
  const game = app.game;
  const def = MISSION_DEFS.investigate || { turns: 2, cost: 8, blurb: '' };
  const wrap = h('div', { class: 'action-block' });
  wrap.append(subhead('史料调查'));

  const activeMission = findInvestigationMission(game, targetType, targetId);
  if (activeMission) {
    wrap.append(h('p', { class: 'notice', text: `卷宗在途：已遣人查考，尚余 ${num(activeMission.turnsLeft)} 季回朝。` }));
    return wrap;
  }

  const node = targetType === 'tech' ? TECH_MAP[targetId] : IDEA_MAP[targetId];
  const grade = node ? investigationGradeFor(game, node) : 2;
  const gradeInfo = INVESTIGATION_GRADES[grade] || { name: '—' };
  if (def.blurb) wrap.append(hint(def.blurb));
  wrap.append(h('div', { class: 'lexicon-investigation-facts' },
    facts([
      ['查考耗时', `${num(def.turns)} 季`],
      ['查考费用', `${num(def.cost)} 金`],
      ['按当前制度预计档案等级', gradeInfo.name || '—'],
    ])));
  wrap.append(hint('查考在议所办理。'));
  return wrap;
}

// ---------------------------------------------------------------------------
// 方略 / 文教（只读状态文案与在行事实；没有操作区）

export function ideaStatusText(game, ideaId) {
  const state = game.ideas?.[ideaId];
  if (!state) return '无档案';
  return ideaStateLabel(state, Boolean(state.investigated));
}

/** 在行/走样/暂撤制度的事实：落实分、质量、偏差、官署、维护费。 */
export function ideaStandingFacts(state) {
  if (!state) return null;
  const standing = state.status === 'active' || state.status === 'astray' || state.status === 'suspended'
    || state.completedTurn !== null && state.completedTurn !== undefined;
  if (!standing) return null;
  return facts([
    ['落实分', num(state.score, 1)],
    ['质量', num(state.quality, 1)],
    ['偏差', num(state.deviation, 1)],
    ['官署', describeSelectionStructure(state.org)],
    ['常设维护', `${num(state.standingCost, 1)} 金/季`],
    ['完成于', state.completedTurn !== null && state.completedTurn !== undefined ? turnLabel(state.completedTurn) : '—'],
    ['暂撤于', state.status === 'suspended' ? turnLabel(state.suspendedTurn) : null],
  ]);
}

// ---------------------------------------------------------------------------
// 科技（只读状态文案）

export function techStatusText(game, techId) {
  if (!game.techs?.[techId]) return '无档案';
  return techStateLabel(game, techId);
}
