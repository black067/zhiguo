// 天下：SVG 线框示意图、邦国/区域列表、选中对象的事实与操作、战事面板。

import { h } from '../dom.js';
import {
  badge, blockersBlock, checklist, emptyText, facts, hint, isMemberFree, phaseReasons, panel, viewHead,
} from '../parts.js';
import { factorsList, seedMember } from '../blocks.js';
import { renderMap } from '../map.js';
import {
  openCampaignPicker, openColonyPicker, openIntegratePicker, openWarPicker,
} from '../pickers.js';
import {
  TRAIT_LABELS, formName, num, round1, signedNum, tagText, turnLabel,
} from '../format.js';
import { TEAM_SEED } from '../../content/people.js';
import {
  MISSION_DEFS, acceptanceInfo, goodwillGain, missionBlockers,
} from '../../systems/diplomacy.js';
import {
  WAR_AIM_LABELS, activeWarsFor, checkPeaceTerms, opponentOf, peaceThresholds, playerAimsFor,
  validCessionRegions,
} from '../../systems/war.js';
import {
  campaignOfWar, colonizationBlockers, colonizationChecklist, isRegionGoverned, relationOf, terrainOf,
} from '../../systems/selectors.js';
import { describeSelectionStructure, getPlayerPolity } from '../../systems/effects.js';

const ENVOY_PURPOSES = ['goodwill', 'accession', 'union'];
const DECLARE_AIMS = ['tribute', 'cession', 'annex'];
const PEACE_TERMS = ['white', 'repel', 'tribute', 'cession', 'annex'];

function worldUi(app) {
  const ui = app.uiGet('world', () => ({ sel: null, targetAims: {}, war: {} }));
  if (!ui.targetAims || typeof ui.targetAims !== 'object') ui.targetAims = {};
  if (!ui.war || typeof ui.war !== 'object') ui.war = {};
  return ui;
}

function politiesAdjacent(game, a, b) {
  const bRegions = new Set(Object.values(game.regions || {}).filter((region) => region.ownerId === b).map((region) => region.id));
  return Object.values(game.regions || {}).some((region) => region.ownerId === a
    && (region.neighbors || []).some((neighborId) => bRegions.has(neighborId)));
}

function warBetween(game, a, b) {
  return (game.wars || []).some((war) => war.status === 'active'
    && ((war.attackerId === a && war.defenderId === b) || (war.attackerId === b && war.defenderId === a)));
}

function playerPop(game) {
  return Object.values(game.regions || {})
    .filter((region) => region.ownerId === game.playerId)
    .reduce((sum, region) => sum + (Number(region.pop) || 0), 0);
}

// ---------------------------------------------------------------------------
// 区域详情

function ownRegionActions(app, region) {
  const game = app.game;
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '治下事务' }));

  const project = (game.projects || []).find((item) => item.status === 'active' && item.kind === 'integrate' && item.targetId === region.id);
  const governed = isRegionGoverned(region);
  const reasons = [...phaseReasons(game)];
  let stateText;
  if (project) {
    stateText = `设治在办：${project.name}（进度 ${num(project.progress, 1)}%）`;
    reasons.push('此地已有设治官署在办。');
  } else if (governed) {
    stateText = '已治（归附 ≥ 96、自治 ≤ 4、秩序 ≥ 88）';
    reasons.push('此地已治，无须再设治。');
  } else if (region.integratedTurn === null || region.integratedTurn === undefined) {
    stateText = '未设治';
  } else if (Number(region.integratedTurn) === 0) {
    stateText = '旧疆（未另设治）';
  } else {
    stateText = `上次设治完成于 ${turnLabel(region.integratedTurn)}`;
  }
  box.append(facts([['设治状态', stateText]]));
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn', type: 'button', disabled: reasons.length > 0, fkey: `region-integrate-${region.id}`,
      on: { click: () => openIntegratePicker(app, region) },
    }, '设治…')));
  box.append(blockersBlock(reasons, '暂不能设治：'));

  const inputId = `region-name-${region.id}`;
  const input = h('input', {
    type: 'text', id: inputId, value: region.name || '', maxlength: '16', autocomplete: 'off',
    fkey: `region-name-input-${region.id}`, 'aria-label': '区域新名',
  });
  box.append(h('form', {
    class: 'form-row rename-form',
    on: {
      submit: (event) => {
        event.preventDefault();
        app.perform({ type: 'renameRegion', regionId: region.id, name: input.value });
      },
    },
  },
  h('label', { class: 'field-label', htmlFor: inputId, text: '改名（不超过 16 字）' }),
  input,
  h('button', { class: 'btn btn-small', type: 'submit', fkey: `region-rename-${region.id}` }, '确认改名')));
  return box;
}

function frontierActions(app, region) {
  const game = app.game;
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '边地拓殖' }));
  const colony = region.colony;
  if (!colony) {
    box.append(emptyText('此地没有可用的拓殖条目。'));
    return box;
  }
  box.append(facts([
    ['拓殖条目', colony.name || '—'],
    ['费用', `${num(colony.cost)} 金（立项先付一部分，其余为每季官署费；官署组织影响实际数额）`],
    ['抽调人口', `${num(colony.popCost, 2)} 万口`],
    ['基准历时', `${num(colony.duration)} 季`],
    ['难度', num(colony.difficulty)],
    ['条件', colony.requirement || '—'],
    ['我方人口', `${num(playerPop(game), 2)} 万口`],
  ]));
  box.append(h('h4', { class: 'stage-title', text: '拓殖条件' }));
  box.append(checklist(colonizationChecklist(game, region.id), '无附加条件。'));
  const reasons = [...colonizationBlockers(game, region.id), ...phaseReasons(game)];
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0, fkey: `region-colonize-${region.id}`,
      on: { click: () => openColonyPicker(app, region) },
    }, '拓殖…')));
  box.append(blockersBlock(reasons, '暂不能拓殖：'));
  return box;
}

function renderRegionDetail(app, wu, region) {
  const game = app.game;
  const owner = region.ownerId ? game.polities?.[region.ownerId] : null;
  const terrain = terrainOf(region);
  const isOwn = region.ownerId === game.playerId;
  const isFrontier = Boolean(region.frontier) && !region.ownerId;
  const statusText = isOwn ? '我方治下' : owner ? `${owner.name || owner.id}治下` : (isFrontier ? '边地' : '无主');
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${region.name || region.id}详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: region.name || region.id || '—' }),
    badge(statusText, isOwn ? 'ink' : 'quiet')));
  const neighbors = (region.neighbors || []).map((id) => game.regions?.[id]?.name || id);
  box.append(facts([
    ['归属', isOwn ? `${game.polities?.[game.playerId]?.name || '我方'}（治下）` : owner ? (owner.alive ? owner.name : `${owner.name}（已亡）`) : (isFrontier ? '边地，尚未归属' : '无主之地')],
    ['地形', terrain?.name || region.terrain || '—'],
    ['人口', `${num(region.pop, 2)} 万`],
    ['发展', `${num(region.development, 1)} / 100`],
    ['秩序', `${num(region.order, 1)} / 100`],
    ['归附', `${num(region.belonging, 1)} / 100`],
    ['自治', `${num(region.autonomy, 1)} / 100`],
    ['商贸', `${num(region.commerce, 1)} / 100`],
    ['相邻', neighbors.length ? neighbors.join('、') : '—'],
    ['民变', region.rebellion ? '民变中' : '无'],
  ]));
  if (isOwn) box.append(ownRegionActions(app, region));
  else if (isFrontier) box.append(frontierActions(app, region));
  else if (owner) {
    box.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-small', type: 'button', fkey: `region-to-owner-${region.id}`,
        on: { click: () => { wu.sel = { type: 'polity', id: owner.id }; app.render(); } },
      }, `查看${owner.name || owner.id}${owner.alive ? '' : '（已亡）'}`)));
  }
  return box;
}

// ---------------------------------------------------------------------------
// 邦国详情：使节、宣战

function emissaryBlock(app, wu, target) {
  const game = app.game;
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '使节' }));
  const free = TEAM_SEED.filter((member) => isMemberFree(game, member.id));
  if (!free.length) {
    box.append(emptyText('暂无空闲幕僚。'));
    return box;
  }
  if (!wu.envoy || typeof wu.envoy !== 'object') wu.envoy = {};
  if (!wu.envoy[target.id]) wu.envoy[target.id] = { memberId: null, purpose: 'goodwill' };
  const state = wu.envoy[target.id];
  const memberId = free.some((member) => member.id === state.memberId) ? state.memberId : free[0].id;
  const purpose = ENVOY_PURPOSES.includes(state.purpose) ? state.purpose : 'goodwill';

  const memberSelect = h('select', {
    fkey: `envoy-member-${target.id}`, 'aria-label': '出使幕僚',
    on: { change: (event) => { state.memberId = event.target.value; app.render(); } },
  }, free.map((member) => h('option', {
    value: member.id, selected: member.id === memberId,
  }, `${member.name}（${member.title || '幕僚'}）· ${tagText(member.tags) || '无专长标签'}`)));

  const purposeSelect = h('select', {
    fkey: `envoy-purpose-${target.id}`, 'aria-label': '出使目的',
    on: { change: (event) => { state.purpose = event.target.value; app.render(); } },
  }, ENVOY_PURPOSES.map((key) => h('option', {
    value: key, selected: key === purpose,
  }, `${MISSION_DEFS[key]?.name || key}（${MISSION_DEFS[key]?.turns ?? '—'} 季 · ${MISSION_DEFS[key]?.cost ?? '—'} 金）`)));

  box.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '幕僚' }), memberSelect,
    h('label', { class: 'field-label', text: '目的' }), purposeSelect));

  const def = MISSION_DEFS[purpose];
  box.append(facts([
    ['任务', def?.name || purpose],
    ['耗时 / 费用', `${def?.turns ?? '—'} 季 · ${def?.cost ?? '—'} 金`],
    ['说明', def?.blurb || '—'],
  ]));

  const inTransit = (game.missions || []).find((mission) => mission.type !== 'investigate' && mission.targetId === target.id);
  if (inTransit) {
    box.append(h('p', { class: 'notice', text: `已有使节在途：${seedMember(inTransit.memberId)?.name || inTransit.memberId}，${MISSION_DEFS[inTransit.type]?.name || inTransit.type}，余 ${num(inTransit.turnsLeft)} 季。` }));
  }

  if (purpose === 'goodwill') {
    const info = goodwillGain(game, memberId, target.id);
    box.append(h('div', { class: 'factors' },
      h('p', { class: 'factors-head', text: `修好预计：邦交 +${num(info.gain)}` }),
      factorsList(info.factors, 0)));
  } else {
    const info = acceptanceInfo(game, target.id, purpose, memberId);
    if (info) {
      const label = purpose === 'accession' ? '内附' : '议盟';
      box.append(h('div', { class: 'factors' },
        h('p', { class: 'factors-head' },
          `${label}意向（按当前条件折算）：${num(info.score, 1)} / 所需 ${num(info.threshold)} `,
          badge(info.met ? '已达' : '未达', info.met ? 'ink' : 'accent')),
        factorsList(info.factors, 1),
        h('p', { class: 'hint', text: '使节回朝时按当时条件重算。' })));
    }
  }

  const blockers = missionBlockers(game, memberId, purpose, { targetId: target.id });
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: blockers.length > 0, fkey: `envoy-send-${target.id}`,
      on: { click: () => app.perform({ type: 'sendEnvoy', memberId, targetId: target.id, purpose }) },
    }, '派使')));
  box.append(blockersBlock(blockers, '暂不能派出：'));
  return box;
}

function declareWarBlock(app, wu, target) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '宣战' }));
  const aim = DECLARE_AIMS.includes(wu.targetAims[target.id]) ? wu.targetAims[target.id] : 'tribute';
  const aimSelect = h('select', {
    fkey: `war-target-aim-${target.id}`, 'aria-label': '战争目标',
    on: { change: (event) => { wu.targetAims[target.id] = event.target.value; app.render(); } },
  }, DECLARE_AIMS.map((key) => h('option', { value: key, selected: key === aim }, WAR_AIM_LABELS[key] || key)));
  box.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '战争目标' }), aimSelect));
  box.append(hint('战争目标决定和谈时可索取的终点：索贡（对方纳贡求和，仍为独立之邦）、割地（割让相邻非都城地区）、并吞（其地尽归版图）。主动兴兵会改变邦交与战事走向。'));

  const reasons = [...phaseReasons(game)];
  if (warBetween(game, game.playerId, target.id)) reasons.push('已经与此国交战。');
  if (!politiesAdjacent(game, game.playerId, target.id)) reasons.push('未与其接壤，无法进兵。');
  if (Number(player.troops) < 500) reasons.push(`兵不足 500，无可战之师（现有 ${num(player.troops)} 人）。`);
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn', type: 'button', disabled: reasons.length > 0, fkey: `war-declare-${target.id}`,
      on: { click: () => openWarPicker(app, target, aim) },
    }, '组建征伐官署并宣战…')));
  box.append(blockersBlock(reasons, '暂不能宣战：'));
  return box;
}

function renderPolityDetail(app, wu, polity) {
  const game = app.game;
  const isPlayer = polity.id === game.playerId;
  const regions = Object.values(game.regions || {}).filter((region) => region.ownerId === polity.id);
  const capital = polity.capitalId ? game.regions?.[polity.capitalId] : null;
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${polity.name || polity.id}详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: polity.name || polity.id || '—' }),
    badge(isPlayer ? '我方' : (polity.alive ? '存续' : '已亡'), polity.alive ? (isPlayer ? 'ink' : 'quiet') : 'quiet')));
  if (polity.motto) box.append(h('p', { class: 'detail-summary', text: `“${polity.motto}”` }));

  let stateValue = null;
  if (!isPlayer) {
    if (!polity.alive) {
      const into = polity.mergedInto ? (game.polities?.[polity.mergedInto]?.name || polity.mergedInto) : null;
      stateValue = `已亡${into ? `（并入${into}）` : ''}${polity.mergedTurn ? `，${turnLabel(polity.mergedTurn)}` : ''}`;
    } else if (warBetween(game, game.playerId, polity.id)) {
      stateValue = '交战中';
    } else if (Number(polity.truceUntil) > Number(game.turn)) {
      stateValue = `停战至 ${turnLabel(polity.truceUntil)}`;
    } else {
      stateValue = '和平';
    }
  }
  const traitRows = Object.entries(polity.traits || {}).map(([key, value]) => [TRAIT_LABELS[key] || key, num(value, 2)]);
  box.append(facts([
    ['国体', formName(polity.form)],
    [isPlayer ? '国情' : '秉性', polity.archetype || '—'],
    ['首都', capital ? capital.name : '—'],
    ['军队', `${num(polity.troops)} 人`],
    ['统治地区', regions.length ? regions.map((region) => region.name).join('、') : '无'],
    ['与我国邦交', isPlayer ? null : signedNum(relationOf(game, game.playerId, polity.id))],
    ['状态', stateValue],
    ...traitRows,
  ]));

  if (isPlayer) {
    box.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-small', type: 'button', fkey: 'polity-to-self',
        on: { click: () => app.go('polity') },
      }, '前往国体')));
    return box;
  }
  if (!polity.alive) {
    box.append(emptyText('此邦已亡，无使节与战事可议。'));
    return box;
  }
  box.append(emissaryBlock(app, wu, polity));
  box.append(declareWarBlock(app, wu, polity));
  return box;
}

function renderDetail(app, wu, sel) {
  if (!sel) {
    return h('aside', { class: 'panel detail-panel' },
      h('h2', { class: 'detail-title', text: '区域与邦国' }),
      emptyText('从图中或列表中选择一个区域或邦国，查看其事实与可用操作。'));
  }
  if (sel.type === 'region' && app.game.regions?.[sel.id]) return renderRegionDetail(app, wu, app.game.regions[sel.id]);
  if (sel.type === 'polity' && app.game.polities?.[sel.id]) return renderPolityDetail(app, wu, app.game.polities[sel.id]);
  return h('aside', { class: 'panel detail-panel' }, emptyText('所选对象已不存在。'));
}

// ---------------------------------------------------------------------------
// 战事面板

function warCard(app, wu, war) {
  const game = app.game;
  const enemy = opponentOf(game, war);
  const enemyName = enemy?.name || '未知之邦';
  const player = getPlayerPolity(game) || {};
  if (!wu.war[war.id] || typeof wu.war[war.id] !== 'object') wu.war[war.id] = {};
  const state = wu.war[war.id];
  const aims = playerAimsFor(war);
  const currentAim = aims.includes(war.aim) ? war.aim : (aims[0] || '');
  const campaign = campaignOfWar(game, war.id);
  const phase = phaseReasons(game);

  const card = h('article', { class: 'card war-card', 'aria-label': `对${enemyName}的战事` });
  card.append(h('div', { class: 'entry-head' },
    h('h3', { class: 'card-title', text: `对${enemyName}的战事` }),
    badge(war.playerIsAttacker ? '我方兴兵' : '我方应战', 'quiet')));
  card.append(facts([
    ['当前目标', WAR_AIM_LABELS[war.aim] || war.aim || '未定'],
    ['战果', num(war.playerScore, 1)],
    ['回合', num(war.rounds)],
    ['我方疲惫', `${num(round1(war.playerExhaustion), 1)} / 100`],
    ['对方疲惫', `${num(round1(war.enemyExhaustion), 1)} / 100`],
    ['开战于', turnLabel(war.startedTurn)],
    ['征伐官署', campaign ? `${campaign.name}（进度 ${num(campaign.progress, 1)}%，质量 ${num(campaign.quality, 1)}，偏差 ${num(campaign.deviation, 1)}，${describeSelectionStructure(campaign.org)}）` : '无'],
    ['我方兵力', `${num(player.troops)} 人`],
    ['对方兵力', enemy ? `${num(enemy.troops)} 人` : '—'],
  ]));

  // 改目标
  const aimChoice = aims.includes(state.aimChoice) ? state.aimChoice : currentAim;
  const aimSelect = h('select', {
    fkey: `war-aim-${war.id}`, 'aria-label': '改战争目标',
    on: { change: (event) => { state.aimChoice = event.target.value; app.render(); } },
  }, aims.map((key) => h('option', { value: key, selected: key === aimChoice }, WAR_AIM_LABELS[key] || key)));
  card.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '战争目标' }), aimSelect,
    h('button', {
      class: 'btn btn-small', type: 'button', disabled: phase.length > 0 || !aimChoice, fkey: `war-aim-set-${war.id}`,
      on: { click: () => app.perform({ type: 'setWarAim', warId: war.id, aim: aimChoice }) },
    }, '改目标')));

  // 征伐官署
  const campaignBox = h('div', { class: 'action-block' });
  campaignBox.append(h('h4', { class: 'stage-title', text: '征伐官署' }));
  if (campaign) {
    campaignBox.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-small', type: 'button', disabled: phase.length > 0, fkey: `war-abort-${war.id}`,
        on: { click: () => app.perform({ type: 'abortProject', projectId: campaign.id }) },
      }, '撤回征伐官署'),
      h('span', { class: 'entry-meta', text: '撤回后战事并未结束，前线仅余守备；该官署可于执务查看。' })));
  } else {
    const campAim = aims.includes(state.campaignAim) ? state.campaignAim : '';
    const campAimSelect = h('select', {
      fkey: `war-campaign-aim-${war.id}`, 'aria-label': '出师目标',
      on: { change: (event) => { state.campaignAim = event.target.value; app.render(); } },
    }, [''].concat(aims).map((key) => h('option', { value: key, selected: key === campAim }, key === '' ? '保持当前目标' : (WAR_AIM_LABELS[key] || key))));
    const reasons = [...phase];
    if (Number(player.troops) < 500) reasons.push(`兵不足 500，无可战之师（现有 ${num(player.troops)} 人）。`);
    campaignBox.append(h('div', { class: 'form-row' },
      h('label', { class: 'field-label', text: '出师目标' }), campAimSelect,
      h('button', {
        class: 'btn btn-small', type: 'button', disabled: reasons.length > 0, fkey: `war-campaign-${war.id}`,
        on: { click: () => openCampaignPicker(app, war, campAim || null) },
      }, '组建征伐官署…')));
    campaignBox.append(blockersBlock(reasons, '暂不能组建：'));
  }
  card.append(campaignBox);

  // 和谈
  const peaceBox = h('div', { class: 'action-block' });
  peaceBox.append(h('h4', { class: 'stage-title', text: '和谈' }));
  const preferred = PEACE_TERMS.includes(state.peaceTerms)
    ? state.peaceTerms
    : (aims.includes(war.aim) ? war.aim : 'white');
  const peaceTerms = (preferred === 'repel' && war.playerIsAttacker) ? 'white' : preferred;
  const cessions = validCessionRegions(game, war);
  const regionId = cessions.some((region) => region.id === state.peaceRegionId) ? state.peaceRegionId : (cessions[0]?.id || '');

  const termsSelect = h('select', {
    fkey: `war-peace-terms-${war.id}`, 'aria-label': '和谈条件',
    on: { change: (event) => { state.peaceTerms = event.target.value; app.render(); } },
  }, PEACE_TERMS.map((key) => {
    const blocked = key === 'repel' && war.playerIsAttacker;
    return h('option', {
      value: key, selected: key === peaceTerms, disabled: blocked,
    }, blocked ? `${WAR_AIM_LABELS[key]}（主动兴兵者不能以此收场）` : (WAR_AIM_LABELS[key] || key));
  }));
  peaceBox.append(h('div', { class: 'form-row' },
    h('label', { class: 'field-label', text: '和谈条件' }), termsSelect));

  if (peaceTerms === 'cession') {
    if (cessions.length) {
      const regionSelect = h('select', {
        fkey: `war-peace-region-${war.id}`, 'aria-label': '要求割让的地区',
        on: { change: (event) => { state.peaceRegionId = event.target.value; app.render(); } },
      }, cessions.map((region) => h('option', { value: region.id, selected: region.id === regionId }, region.name || region.id)));
      peaceBox.append(h('div', { class: 'form-row' },
        h('label', { class: 'field-label', text: '要求割让' }), regionSelect));
    } else {
      peaceBox.append(h('p', { class: 'notice', text: '对方没有可割让的相邻非都城地区。' }));
    }
  }

  let thresholds = null;
  try { thresholds = peaceThresholds(war); } catch { thresholds = null; }
  const allowedTerms = PEACE_TERMS.filter((key) => key !== 'repel' || !war.playerIsAttacker);
  if (thresholds) {
    peaceBox.append(h('h5', { class: 'mini-title', text: '各条件的门槛（战果 / 对方疲惫）' }));
    peaceBox.append(h('div', { class: 'table-wrap' },
      h('table', { class: 'table thresholds-table' },
        h('thead', null, h('tr', null,
          h('th', { text: '和谈条件' }), h('th', { text: '所需战果' }), h('th', { text: '所需对方疲惫' }))),
        h('tbody', null, allowedTerms.map((key) => {
          const need = thresholds[key];
          if (!need) return null;
          const isWhite = key === 'white';
          return h('tr', { class: key === peaceTerms ? 'is-current' : '' },
            h('td', null, WAR_AIM_LABELS[key] || key, key === peaceTerms ? h('span', { class: 'row-mark', text: '　当前所选' }) : null),
            h('td', { text: isWhite ? `≥ ${need.score}（或对方疲惫 ≥ 55）` : `≥ ${need.score}` }),
            h('td', { text: isWhite ? '—（或 ≥ 55）' : `≥ ${need.exhaustion}` }));
        })))));
  }

  let check = { ok: false, error: '无法核对和谈条件。' };
  try {
    check = checkPeaceTerms(game, war, peaceTerms, peaceTerms === 'cession' ? (regionId || null) : null);
  } catch (error) {
    check = { ok: false, error: `无法核对和谈条件：${error?.message || error}` };
  }
  peaceBox.append(h('p', { class: `check-line ${check.ok ? 'is-ok' : 'is-blocked'}`, text: check.ok ? `当前条件：已满足“${WAR_AIM_LABELS[peaceTerms] || peaceTerms}”。` : `当前条件：${check.error || '未满足。'}` }));
  peaceBox.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: !check.ok || phase.length > 0, fkey: `war-peace-${war.id}`,
      on: {
        click: () => app.perform({
          type: 'offerPeace', warId: war.id, terms: peaceTerms,
          regionId: peaceTerms === 'cession' ? (regionId || null) : null,
        }),
      },
    }, `遣使议和（${WAR_AIM_LABELS[peaceTerms] || peaceTerms}）`)));
  peaceBox.append(blockersBlock(phase, '暂不能和谈：'));
  card.append(peaceBox);
  return card;
}

function renderWarsPanel(app, wu) {
  const game = app.game;
  const wars = activeWarsFor(game, game.playerId);
  const box = panel('战事', { extra: h('span', { class: 'panel-note', text: `进行中 ${wars.length} 场` }) });
  if (!wars.length) {
    box.append(emptyText('暂无进行中的战事。'));
    return box;
  }
  box.append(h('div', { class: 'card-list' }, wars.map((war) => warCard(app, wu, war))));
  return box;
}

// ---------------------------------------------------------------------------
// 视图入口

export function renderWorld(app) {
  const game = app.game;
  const wu = worldUi(app);
  const root = h('div', { class: 'view view-world' });
  root.append(viewHead('天下', '区域、邦国、使节与战事。'));

  let sel = wu.sel;
  if (sel && sel.type === 'region' && !game.regions?.[sel.id]) sel = null;
  if (sel && sel.type === 'polity' && !game.polities?.[sel.id]) sel = null;
  const selectedRegionId = sel?.type === 'region' ? sel.id : null;
  const selectRegion = (id) => { wu.sel = { type: 'region', id }; app.render(); };
  const selectPolity = (id) => { wu.sel = { type: 'polity', id }; app.render(); };

  const legend = h('div', { class: 'map-legend', 'aria-label': '图例' },
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-own', 'aria-hidden': 'true' }), '圆形：我方治下'),
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-foreign', 'aria-hidden': 'true' }), '方形：他邦治下'),
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-frontier', 'aria-hidden': 'true' }), '菱形：边地（尚未归属）'));
  root.append(panel('天下全图', { extra: legend, className: 'panel-map' }, renderMap(game, selectedRegionId, selectRegion)));

  root.append(renderWarsPanel(app, wu));

  const polityList = h('div', { class: 'list-block' },
    h('h3', { class: 'subhead', text: '邦国' }),
    h('ul', { class: 'pick-list' }, Object.values(game.polities || {}).map((polity) => {
      const isPlayer = polity.id === game.playerId;
      const relation = !isPlayer && polity.alive ? `邦交 ${signedNum(relationOf(game, game.playerId, polity.id))}` : null;
      const isSel = sel?.type === 'polity' && sel.id === polity.id;
      return h('li', null, h('button', {
        class: `pick-btn ${isSel ? 'is-selected' : ''}`.trim(), type: 'button',
        'aria-pressed': isSel ? 'true' : 'false', fkey: `polity-${polity.id}`,
        on: { click: () => selectPolity(polity.id) },
      },
      h('span', { class: 'pick-name', text: polity.name || polity.id }),
      h('span', { class: 'pick-meta', text: [isPlayer ? '我方' : (polity.alive ? '存续' : '已亡'), formName(polity.form), relation].filter(Boolean).join(' · ') })));
    })));

  const regionList = h('div', { class: 'list-block' },
    h('h3', { class: 'subhead', text: '区域' }),
    h('ul', { class: 'pick-list' }, Object.values(game.regions || {}).map((region) => {
      const owner = region.ownerId ? game.polities?.[region.ownerId] : null;
      const stateText = region.ownerId === game.playerId ? '我方治下' : owner ? `${owner.name || owner.id}治下` : (region.frontier ? '边地' : '无主');
      const isSel = sel?.type === 'region' && sel.id === region.id;
      return h('li', null, h('button', {
        class: `pick-btn ${isSel ? 'is-selected' : ''}`.trim(), type: 'button',
        'aria-pressed': isSel ? 'true' : 'false', fkey: `region-${region.id}`,
        on: { click: () => selectRegion(region.id) },
      },
      h('span', { class: 'pick-name', text: region.name || region.id }),
      h('span', { class: 'pick-meta', text: `${stateText}${region.rebellion ? ' · 民变中' : ''}` })));
    })));

  root.append(h('div', { class: 'split split-world' },
    h('div', { class: 'world-lists' }, polityList, regionList),
    renderDetail(app, wu, sel)));
  return root;
}
