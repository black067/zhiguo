// 幕僚：TEAM_SEED 与 game.team 中的全部成员、任务状态，以及空闲者的调查 / 出使入口。

import { h } from '../dom.js';
import {
  badge, blockersBlock, emptyText, facts, findMemberMission, hint, memberState, missionTargetName, panel, viewHead,
} from '../parts.js';
import { num, tagText } from '../format.js';
import { TEAM_SEED } from '../../content/people.js';
import { ALL_IDEAS } from '../../content/ideas.js';
import { TECHS } from '../../content/techs.js';
import {
  MISSION_DEFS, acceptanceInfo, goodwillGain, missionBlockers,
} from '../../systems/diplomacy.js';

const ENVOY_PURPOSES = ['goodwill', 'accession', 'union'];

function allMembers(game) {
  const list = TEAM_SEED.map((seed) => ({ ...seed }));
  const seen = new Set(list.map((member) => member.id));
  for (const [id, state] of Object.entries(game.team || {})) {
    if (seen.has(id)) continue;
    list.push({
      id,
      name: state?.name || id,
      title: state?.title || '幕僚',
      tags: Array.isArray(state?.tags) ? state.tags : [],
      bias: state?.bias || '',
      bio: state?.bio || '',
    });
  }
  return list;
}

function investigationTargets(game) {
  const targets = [];
  for (const idea of ALL_IDEAS) {
    if (game.ideas?.[idea.id]?.investigated) continue;
    targets.push({
      targetType: 'idea',
      targetId: idea.id,
      name: idea.name,
      group: idea.tree === 'culture' ? '文教' : '方略',
      key: `idea:${idea.id}`,
    });
  }
  for (const tech of TECHS) {
    if (game.techs?.[tech.id]?.investigated) continue;
    targets.push({ targetType: 'tech', targetId: tech.id, name: tech.name, group: '科技', key: `tech:${tech.id}` });
  }
  return targets;
}

function targetByKey(targets, key) {
  return targets.find((target) => target.key === key) || null;
}

function signText(value, digits = 1) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  const abs = num(Math.abs(n), digits);
  return n > 0 ? `+${abs}` : n < 0 ? `−${abs}` : abs;
}

function factorsBox(game, targetId, purpose, memberId) {
  if (purpose === 'goodwill') {
    const info = goodwillGain(game, memberId, targetId);
    return h('div', { class: 'factors' },
      h('p', { class: 'factors-head', text: `修好预计：邦交 +${num(info.gain)}` }),
      h('ul', { class: 'factor-list' }, (info.factors || []).map((factor) => h('li', null,
        h('span', { text: factor.label }), ' ',
        h('span', { class: 'factor-value', text: signText(factor.value, 0) })))));
  }
  const info = acceptanceInfo(game, targetId, purpose, memberId);
  if (!info) return null;
  const label = purpose === 'accession' ? '内附' : '议盟';
  return h('div', { class: 'factors' },
    h('p', { class: 'factors-head' },
      `${label}意向（按当前条件折算）：${num(info.score, 1)} / 所需 ${num(info.threshold)} `,
      badge(info.met ? '已达' : '未达', info.met ? 'ink' : 'accent')),
    h('ul', { class: 'factor-list' }, (info.factors || []).map((factor) => h('li', null,
      h('span', { text: factor.label }), ' ',
      h('span', { class: 'factor-value', text: signText(factor.value, 1) })))),
    h('p', { class: 'hint', text: '使节回朝时按当时条件重算。' }));
}

function targetSelect(app, state, targets, currentKey, memberId) {
  const select = h('select', {
    fkey: `staff-target-${memberId}`, 'aria-label': '调查对象',
    on: { change: (event) => { state.target = event.target.value; app.render(); } },
  });
  const groups = [];
  for (const target of targets) if (!groups.includes(target.group)) groups.push(target.group);
  for (const group of groups) {
    const optgroup = h('optgroup', { label: group });
    for (const target of targets.filter((item) => item.group === group)) {
      optgroup.append(h('option', { value: target.key, selected: target.key === currentKey }, target.name));
    }
    select.append(optgroup);
  }
  return select;
}

function investigateForm(app, game, member, state, targets, targetKey) {
  const target = targetByKey(targets, targetKey);
  const box = h('div', { class: 'staff-action' });
  box.append(h('h4', { class: 'stage-title', text: '发起调查' }));
  if (!target) {
    box.append(emptyText('全部方略、文教与科技条目均已有调查档案。'));
    return box;
  }
  box.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '调查对象' }),
    targetSelect(app, state, targets, targetKey, member.id)));
  const def = MISSION_DEFS.investigate;
  const blockers = missionBlockers(game, member.id, 'investigate', {
    targetType: target.targetType, targetId: target.targetId,
  });
  box.append(facts([
    ['任务', `${def.name}（${target.group}）`],
    ['目标', target.name],
    ['耗时 / 费用', `${def.turns} 季 · ${def.cost} 金`],
    ['说明', def.blurb],
  ]));
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn', type: 'button', disabled: blockers.length > 0, fkey: `staff-investigate-${member.id}`,
      on: {
        click: () => app.perform({
          type: 'startInvestigation', memberId: member.id,
          targetType: target.targetType, targetId: target.targetId,
        }),
      },
    }, '派出调查')));
  box.append(blockersBlock(blockers, '暂不能派出：'));
  return box;
}

function envoyForm(app, game, member, state, polities, targetId, purpose) {
  const box = h('div', { class: 'staff-action' });
  box.append(h('h4', { class: 'stage-title', text: '出使' }));
  if (!polities.length) {
    box.append(emptyText('没有可出使的存续邦国。'));
    return box;
  }
  const targetSelectEl = h('select', {
    fkey: `staff-envoy-target-${member.id}`, 'aria-label': '出使邦国',
    on: { change: (event) => { state.envoyTarget = event.target.value; app.render(); } },
  }, polities.map((polity) => h('option', { value: polity.id, selected: polity.id === targetId }, polity.name || polity.id)));
  const purposeSelect = h('select', {
    fkey: `staff-envoy-purpose-${member.id}`, 'aria-label': '出使目的',
    on: { change: (event) => { state.purpose = event.target.value; app.render(); } },
  }, ENVOY_PURPOSES.map((key) => h('option', {
    value: key, selected: key === purpose,
  }, `${MISSION_DEFS[key]?.name || key}（${MISSION_DEFS[key]?.turns ?? '—'} 季 · ${MISSION_DEFS[key]?.cost ?? '—'} 金）`)));
  box.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '邦国' }), targetSelectEl,
    h('label', { class: 'field-label', text: '目的' }), purposeSelect));
  const def = MISSION_DEFS[purpose];
  const blockers = missionBlockers(game, member.id, purpose, { targetId });
  box.append(facts([
    ['任务', def?.name || purpose],
    ['耗时 / 费用', `${def?.turns ?? '—'} 季 · ${def?.cost ?? '—'} 金`],
    ['说明', def?.blurb || '—'],
  ]));
  if (targetId && def) box.append(factorsBox(game, targetId, purpose, member.id));
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn', type: 'button', disabled: blockers.length > 0, fkey: `staff-envoy-${member.id}`,
      on: { click: () => app.perform({ type: 'sendEnvoy', memberId: member.id, targetId, purpose }) },
    }, '派出使节')));
  box.append(blockersBlock(blockers, '暂不能派出：'));
  return box;
}

function memberCard(app, game, member) {
  const state = memberState(game, member.id);
  const ui = app.uiGet('staff', () => ({}));
  if (!ui[member.id]) ui[member.id] = { mode: null, target: null, envoyTarget: null, purpose: 'goodwill' };
  const selection = ui[member.id];
  const mission = findMemberMission(game, member.id);

  const card = h('article', { class: 'card staff-card', 'aria-label': member.name || '幕僚' });
  card.append(h('div', { class: 'entry-head' },
    h('h3', { class: 'card-title' }, `${member.name || '—'}`, h('span', { class: 'member-title', text: `　${member.title || '幕僚'}` })),
    badge(mission ? `任务中 · 余 ${num(mission.turnsLeft)} 季` : '空闲', mission ? 'quiet' : 'ink')));
  card.append(facts([
    ['专长', tagText(member.tags) || '—'],
    ['成见', member.bias || '—'],
    ['简介', member.bio || '—'],
    ['已办任务', `${num(state.missionsDone || 0)} 次`],
  ]));
  if (mission) {
    card.append(h('p', { class: 'notice', text: `执行中：${MISSION_DEFS[mission.type]?.name || mission.name || mission.type} → ${missionTargetName(game, mission)}，余 ${num(mission.turnsLeft)} 季（共 ${num(mission.totalTurns)} 季）。` }));
    return card;
  }
  if (game.phase !== 'playing') {
    card.append(h('p', { class: 'notice', text: '本局已经结束。' }));
    return card;
  }

  const targets = investigationTargets(game);
  const polities = Object.values(game.polities || {}).filter((polity) => polity.alive && polity.id !== game.playerId);
  let mode = selection.mode === 'investigate' || selection.mode === 'envoy' ? selection.mode : null;
  if (!mode) mode = targets.length ? 'investigate' : (polities.length ? 'envoy' : null);
  if (mode === 'investigate' && !targets.length && polities.length) mode = 'envoy';
  if (mode === 'envoy' && !polities.length && targets.length) mode = 'investigate';
  if (!mode) {
    card.append(emptyText('暂无可派任务。'));
    return card;
  }

  const modeName = `staff-mode-${member.id}`;
  card.append(h('div', { class: 'form-row', role: 'radiogroup', 'aria-label': '任务类型' },
    h('label', { class: 'radio-inline', htmlFor: `${modeName}-investigate` },
      h('input', {
        type: 'radio', id: `${modeName}-investigate`, name: modeName, value: 'investigate', checked: mode === 'investigate',
        fkey: `${modeName}-investigate`,
        on: { change: () => { selection.mode = 'investigate'; app.render(); } },
      }), '调查'),
    h('label', { class: 'radio-inline', htmlFor: `${modeName}-envoy` },
      h('input', {
        type: 'radio', id: `${modeName}-envoy`, name: modeName, value: 'envoy', checked: mode === 'envoy',
        fkey: `${modeName}-envoy`,
        on: { change: () => { selection.mode = 'envoy'; app.render(); } },
      }), '出使')));

  if (mode === 'investigate') {
    const chosen = targetByKey(targets, selection.target) ? selection.target : (targets[0]?.key || null);
    card.append(investigateForm(app, game, member, selection, targets, chosen));
  } else {
    const targetId = polities.some((polity) => polity.id === selection.envoyTarget)
      ? selection.envoyTarget
      : (polities[0]?.id || null);
    const purpose = ENVOY_PURPOSES.includes(selection.purpose) ? selection.purpose : 'goodwill';
    card.append(envoyForm(app, game, member, selection, polities, targetId, purpose));
  }
  return card;
}

export function renderStaff(app) {
  const game = app.game;
  const members = allMembers(game);
  const root = h('div', { class: 'view view-staff' });
  root.append(viewHead('幕僚', '幕僚的专长、成见、简介与任务状态。'));
  const missionFacts = Object.values(MISSION_DEFS)
    .map((def) => `${def.name} ${def.turns} 季、${def.cost} 金`).join('；');
  const box = panel('幕僚', { extra: h('span', { class: 'panel-note', text: `共 ${members.length} 人` }) },
    hint(`任务基准：${missionFacts}。费用在派出时支付，任务于回朝当季结算。`));
  if (!members.length) {
    box.append(emptyText('暂无幕僚。'));
  } else {
    box.append(h('div', { class: 'card-list card-list-2' }, members.map((member) => memberCard(app, game, member))));
  }
  root.append(box);
  return root;
}
