// 领域积木：调查档案、历史档案、方略/科技操作区。供方略、文教、科技、执务等视图复用。

import { h } from './dom.js';
import {
  blockersBlock, capacityFullReason, emptyText, facts, findInvestigationMission,
  hint, memberState, phaseReasons, subhead,
} from './parts.js';
import { num, safeUrl, tagText, textList, turnLabel } from './format.js';
import { TEAM_SEED } from '../content/people.js';
import { INVESTIGATION_GRADES, investigationGradeFor } from '../systems/org.js';
import {
  conversionBlockers, diffusionBlockers, ideaBlockers, ideaStateLabel, studyBlockers, techStateLabel,
} from '../systems/selectors.js';
import { MISSION_DEFS, missionBlockers } from '../systems/diplomacy.js';
import { describeSelectionStructure, getPlayerPolity } from '../systems/effects.js';
import { openIdeaPicker, openTechStagePicker } from './pickers.js';

const SEED_MAP = Object.fromEntries(TEAM_SEED.map((member) => [member.id, member]));

export function seedMember(memberId) {
  return SEED_MAP[memberId] || null;
}

export function memberName(memberId) {
  return SEED_MAP[memberId]?.name || memberId || '—';
}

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
// 调查

export function investigationArchive(state) {
  const inv = state?.investigation;
  if (!inv) return emptyText('尚无调查档案。');
  const grade = INVESTIGATION_GRADES[inv.grade];
  return facts([
    ['档案等级', inv.gradeName || grade?.name || '—'],
    ['调查人', inv.memberName || '—'],
    ['调查于', turnLabel(inv.turn)],
    ['学识所得', grade ? `+${num(grade.knowledge)}` : '—'],
  ]);
}

/**
 * 未调查节点的调查操作区：列出空闲幕僚、其专长标签（与节点标签相同的单独标出）、
 * 预计档案等级与阻断原因。不给出“找谁最好”的排序。
 */
export function investigationBlock(app, { targetType, targetId, tags, state }) {
  const game = app.game;
  const def = MISSION_DEFS.investigate;
  const wrap = h('div', { class: 'action-block' });
  wrap.append(subhead('史料调查'));
  wrap.append(hint(`${def.blurb}（${def.turns} 季 · 费 ${def.cost} 金）`));

  const activeMission = findInvestigationMission(game, targetType, targetId);
  if (activeMission) {
    wrap.append(h('p', { class: 'notice', text: `调查在途：${memberName(activeMission.memberId)}，余 ${num(activeMission.turnsLeft)} 季。` }));
  }

  const free = TEAM_SEED.filter((member) => !memberState(game, member.id).busyMissionId);
  if (!free.length) {
    wrap.append(emptyText('暂无空闲幕僚。'));
    return wrap;
  }

  const nodeTags = Array.isArray(tags) ? tags : [];
  const list = h('ul', { class: 'member-list' });
  for (const member of free) {
    const blockers = missionBlockers(game, member.id, 'investigate', { targetType, targetId });
    const related = (member.tags || []).filter((tag) => nodeTags.includes(tag));
    const grade = investigationGradeFor(game, member, { tags: nodeTags });
    const gradeInfo = INVESTIGATION_GRADES[grade] || { name: '—' };
    const li = h('li', { class: 'member-row' },
      h('div', { class: 'member-main' },
        h('span', { class: 'member-name', text: `${member.name}（${member.title || '幕僚'}）` }),
        h('span', { class: 'member-tags', text: `专长标签：${tagText(member.tags) || '无'}` }),
        h('span', { class: related.length ? 'member-related' : 'member-related is-none', text: related.length ? `与本题相同的标签：${tagText(related)}` : '与本题没有相同的专长标签' }),
        h('span', { class: 'member-grade', text: `按当前条件预计档案等级：${gradeInfo.name}` })),
      h('div', { class: 'member-act' },
        h('button', {
          class: 'btn btn-small', type: 'button', disabled: blockers.length > 0,
          fkey: `investigate-${targetType}-${targetId}-${member.id}`,
          on: { click: () => app.perform({ type: 'startInvestigation', memberId: member.id, targetType, targetId }) },
        }, `派${member.name}调查`),
        blockers.length ? h('span', { class: 'blocker-inline', text: blockers.join('；') }) : null));
    list.append(li);
  }
  wrap.append(list);
  return wrap;
}

// ---------------------------------------------------------------------------
// 方略 / 文教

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

/** 方略/文教条目可用操作。 */
export function ideaActions(app, idea, state) {
  const game = app.game;
  const wrap = h('div', { class: 'action-block' });
  wrap.append(subhead('操作'));
  if (!state) {
    wrap.append(emptyText('此条缺少档案，暂无可用操作。'));
    return wrap;
  }
  const status = state.status;
  const phase = phaseReasons(game);

  if (status === 'enacting') {
    const project = (game.projects || []).find((p) => p.kind === 'policy' && p.targetId === idea.id && p.status === 'active');
    wrap.append(h('p', { text: project
      ? `施行中：${project.name}（进度 ${num(project.progress, 1)}%，每季费用 ${num(project.costPerTurn)} 金，${describeSelectionStructure(project.org)}）。`
      : '施行中：官署在办。' }));
    return wrap;
  }

  if (status === 'active' || status === 'astray') {
    wrap.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn', type: 'button', disabled: phase.length > 0, fkey: `idea-redo-${idea.id}`,
        on: { click: () => openIdeaPicker(app, idea, 'redo') },
      }, '重议…'),
      h('button', {
        class: 'btn', type: 'button', disabled: phase.length > 0, fkey: `idea-suspend-${idea.id}`,
        on: { click: () => app.perform({ type: 'suspendIdea', ideaId: idea.id }) },
      }, '暂撤')));
    wrap.append(blockersBlock(phase, '暂不能操作：'));
    wrap.append(hint('重议：另设官署重办，完成后按新落实分与官署生效。暂撤：效力中止并腾出治理容量，已解锁的选项不收回。'));
    return wrap;
  }

  if (status === 'suspended') {
    const reasons = [...phase];
    const cap = capacityFullReason(game, 1);
    if (cap) reasons.push(cap);
    wrap.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0, fkey: `idea-resume-${idea.id}`,
        on: { click: () => openIdeaPicker(app, idea, 'resume') },
      }, '复行…')));
    wrap.append(blockersBlock(reasons, '暂不能复行：'));
    return wrap;
  }

  if (!state.investigated) {
    wrap.append(emptyText('尚未完成史料调查，暂不能定策。'));
    return wrap;
  }

  const reasons = [...ideaBlockers(game, idea.id), ...phase];
  wrap.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0, fkey: `idea-enact-${idea.id}`,
      on: { click: () => openIdeaPicker(app, idea, 'enact') },
    }, '定策施行…')));
  wrap.append(blockersBlock(reasons, '暂不能定策：'));
  return wrap;
}

// ---------------------------------------------------------------------------
// 科技

export function techStatusText(game, techId) {
  if (!game.techs?.[techId]) return '无档案';
  return techStateLabel(game, techId);
}

function techStageBox(app, tech, state, stage) {
  const game = app.game;
  const isConvert = stage === 'convert';
  const info = isConvert ? state.conversion : state.diffusion;
  const base = isConvert ? tech.convertProject : tech.diffuseProject;
  const box = h('div', { class: 'stage-box' });
  box.append(h('h4', { class: 'stage-title', text: isConvert ? '技术转化' : '技术推广' }));
  if (base) {
    box.append(facts([['基准参数', `历时 ${num(base.duration)} 季 · 基准费用 ${num(base.cost)} 金 · 难度 ${num(base.difficulty)}`]]));
  }
  const status = info?.status || 'none';
  if (status === 'done') {
    box.append(facts([
      ['落实分', num(info.score, 1)],
      ['生效比例', Number.isFinite(Number(info.grade)) ? `${num(Number(info.grade) * 100, 1)}%` : '—'],
      ['完成于', turnLabel(info.completedTurn)],
    ]));
    return box;
  }
  if (status === 'active') {
    const project = (game.projects || []).find((p) => p.id === info.projectId)
      || (game.projects || []).find((p) => p.kind === stage && p.targetId === tech.id && p.status === 'active');
    box.append(h('p', { text: project
      ? `${isConvert ? '转化' : '推广'}中：${project.name}（进度 ${num(project.progress, 1)}%，每季费用 ${num(project.costPerTurn)} 金，${describeSelectionStructure(project.org)}）。`
      : `${isConvert ? '转化' : '推广'}官署在办。` }));
    return box;
  }
  const reasons = [...(isConvert ? conversionBlockers(game, tech.id) : diffusionBlockers(game, tech.id)), ...phaseReasons(game)];
  const cap = capacityFullReason(game, 1);
  if (cap) reasons.push(cap);
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn', type: 'button', disabled: reasons.length > 0, fkey: `tech-${stage}-${tech.id}`,
      on: { click: () => openTechStagePicker(app, tech, stage) },
    }, isConvert ? '设官转化…' : '设官推广…')));
  box.append(blockersBlock(reasons, isConvert ? '暂不能转化：' : '暂不能推广：'));
  return box;
}

/** 科技条目的研习、转化、推广操作区。 */
export function techActions(app, tech, state) {
  const game = app.game;
  const wrap = h('div', { class: 'action-block' });
  wrap.append(subhead('研习与官署'));
  if (!state) {
    wrap.append(emptyText('此条缺少档案，暂无可用操作。'));
    return wrap;
  }
  const phase = phaseReasons(game);

  const studyBox = h('div', { class: 'stage-box' });
  studyBox.append(h('h4', { class: 'stage-title', text: '原理研习' }));
  if (state.studied) {
    studyBox.append(facts([
      ['研习', '原理已研习'],
      ['学识消耗', `${num(tech.studyCost)}（已付）`],
    ]));
  } else {
    const player = getPlayerPolity(game) || {};
    const reasons = [...studyBlockers(game, tech.id), ...phase];
    studyBox.append(facts([
      ['学识消耗', `${num(tech.studyCost)} 学识`],
      ['当前学识', num(player.knowledge, 1)],
    ]));
    studyBox.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn', type: 'button', disabled: reasons.length > 0, fkey: `tech-study-${tech.id}`,
        on: { click: () => app.perform({ type: 'studyTech', techId: tech.id }) },
      }, `研习（耗学识 ${num(tech.studyCost)}）`)));
    studyBox.append(blockersBlock(reasons, '暂不能研习：'));
  }
  wrap.append(studyBox);
  wrap.append(techStageBox(app, tech, state, 'convert'));
  wrap.append(techStageBox(app, tech, state, 'diffuse'));
  return wrap;
}
