// 天下（查阅）：只读的 SVG 线框舆图、邦国/区域名录、选中对象的只读事实、使团在途与战事事实。
// 遣使、战和、拓殖、设治等会改变局势的动作只在议所办理；本页不出现任何动作控件或表单。

import { h } from '../dom.js';
import {
  badge, blockersBlock, checklist, emptyText, facts, hint, panel, viewHead,
} from '../parts.js';
import { factorsList } from '../blocks.js';
import { renderMap } from '../map.js';
import {
  TRAIT_LABELS, formName, num, round1, signedNum, turnLabel,
} from '../format.js';
import {
  MISSION_DEFS, acceptanceInfo, goodwillGain, missionBlockers,
} from '../../systems/diplomacy.js';
import {
  WAR_AIM_LABELS, activeWarsFor, checkPeaceTerms, opponentOf, peaceThresholds, playerAimsFor,
  validCessionRegions,
} from '../../systems/war.js';
import {
  campaignOfWar, colonizationChecklist, isRegionGoverned, relationOf, terrainOf,
} from '../../systems/selectors.js';
import { describeSelectionStructure, getPlayerPolity } from '../../systems/effects.js';

const ENVOY_PURPOSES = ['goodwill', 'accession', 'union'];
// 只有修好/内附/议盟算使团；调查、访求不算。
const ENVOY_MISSION_TYPES = ['goodwill', 'accession', 'union'];
const PEACE_TERMS = ['white', 'repel', 'tribute', 'cession', 'annex'];
const READONLY_NOTE = '遣使、战和、拓殖、设治在议所办理。';

function worldUi(app) {
  const ui = app.uiGet('world', () => ({ sel: null }));
  if (!ui.open || typeof ui.open !== 'object') ui.open = {};
  return ui;
}

/** 记住名录折叠状态，选人/重绘后仍保持展开。 */
function rememberDisclosure(el, store, key) {
  const sync = () => { if (el.open) store[key] = true; else delete store[key]; };
  el.addEventListener('toggle', sync);
  el.addEventListener('click', sync, true);
  return el;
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
// 区域详情（只读）

function ownRegionInfo(game, region) {
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '治下事务' }));

  const project = (game.projects || []).find((item) => item.status === 'active' && item.kind === 'integrate' && item.targetId === region.id);
  const governed = isRegionGoverned(region);
  let stateText;
  if (project) {
    stateText = `设治在办：${project.name}（进度 ${num(project.progress, 1)}%）`;
  } else if (governed) {
    stateText = '已治（归附 ≥ 96、自治 ≤ 4、秩序 ≥ 88）';
  } else if (region.integratedTurn === null || region.integratedTurn === undefined) {
    stateText = '未设治';
  } else if (Number(region.integratedTurn) === 0) {
    stateText = '旧疆（未另设治）';
  } else {
    stateText = `上次设治完成于 ${turnLabel(region.integratedTurn)}`;
  }
  box.append(facts([['设治状态', stateText]]));
  return box;
}

function frontierInfo(game, region) {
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
  return box;
}

function renderRegionDetail(app, wu, region, onClose) {
  const game = app.game;
  const owner = region.ownerId ? game.polities?.[region.ownerId] : null;
  const terrain = terrainOf(region);
  const isOwn = region.ownerId === game.playerId;
  const isFrontier = Boolean(region.frontier) && !region.ownerId;
  const statusText = isOwn ? '我方治下' : owner ? `${owner.name || owner.id}治下` : (isFrontier ? '边地' : '无主');
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${region.name || region.id}详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: region.name || region.id || '—' }),
    badge(statusText, isOwn ? 'ink' : 'quiet'),
    closeDetailButton(onClose)));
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
  if (isOwn) box.append(ownRegionInfo(game, region));
  else if (isFrontier) box.append(frontierInfo(game, region));
  else if (owner) {
    // 仅跳转查看其归属之邦，属阅读导航。
    box.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-small', type: 'button', fkey: `region-to-owner-${region.id}`,
        on: { click: () => { wu.sel = { type: 'polity', id: owner.id }; app.render(); } },
      }, `查看${owner.name || owner.id}${owner.alive ? '' : '（已亡）'}`)));
  }
  return box;
}

// ---------------------------------------------------------------------------
// 邦国详情：出使与宣战的只读事实

function envoyInfo(game, target) {
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '出使' }));
  const inTransit = (game.missions || []).find((mission) => ENVOY_MISSION_TYPES.includes(mission.type) && mission.targetId === target.id);
  if (inTransit) {
    box.append(h('p', { class: 'notice', text: `已有使者在途：${MISSION_DEFS[inTransit.type]?.name || inTransit.type}，余 ${num(inTransit.turnsLeft)} 季。` }));
  }
  for (const purpose of ENVOY_PURPOSES) {
    const def = MISSION_DEFS[purpose];
    const blockers = missionBlockers(game, purpose, { targetId: target.id });
    let figure;
    let factorRows = null;
    let note = null;
    if (purpose === 'goodwill') {
      const info = goodwillGain(game, target.id);
      figure = `预计邦交 +${num(info.gain)}`;
      factorRows = factorsList(info.factors, 0);
    } else {
      const info = acceptanceInfo(game, target.id, purpose);
      const label = purpose === 'accession' ? '内附' : '议盟';
      if (info) {
        figure = `${label}意向 ${num(info.score, 1)} / 所需 ${num(info.threshold)} · ${info.met ? '已达' : '未达'}`;
        factorRows = factorsList(info.factors, 1);
      } else {
        figure = `${label}意向 —`;
      }
      note = '使节回朝时按当时条件重算。';
    }
    box.append(h('details', { class: 'annex-details annex-envoy-option' },
      h('summary', { class: 'annex-envoy-summary' },
        h('span', { class: 'annex-envoy-name', text: def?.name || purpose }),
        h('span', { class: 'annex-envoy-meta', text: `${def?.turns ?? '—'} 季 · ${def?.cost ?? '—'} 金` }),
        h('span', { class: 'annex-envoy-figure', text: figure }),
        blockers.length ? h('span', { class: 'annex-envoy-state', text: '目下有阻断' }) : null),
      h('div', { class: 'annex-envoy-body' },
        def?.blurb ? h('p', { class: 'hint', text: def.blurb }) : null,
        factorRows,
        note ? h('p', { class: 'hint', text: note }) : null,
        blockersBlock(blockers, '暂不能派出：'))));
  }
  return box;
}

function warDeclarationInfo(game, target) {
  const player = getPlayerPolity(game) || {};
  const box = h('div', { class: 'action-block' });
  box.append(h('h3', { class: 'subhead', text: '宣战' }));
  box.append(facts([['战争目标', '索贡 · 割地 · 并吞']]));
  box.append(hint('索贡：对方纳贡求和，仍为独立之邦；割地：割让相邻非都城地区；并吞：其地尽归版图。'));
  const reasons = [];
  if (warBetween(game, game.playerId, target.id)) reasons.push('已经与此国交战。');
  if (!politiesAdjacent(game, game.playerId, target.id)) reasons.push('未与其接壤，无法进兵。');
  if (Number(player.troops) < 500) reasons.push(`兵不足 500，无可战之师（现有 ${num(player.troops)} 人）。`);
  box.append(blockersBlock(reasons, '目下未能兴兵：'));
  return box;
}

function renderPolityDetail(app, wu, polity, onClose) {
  const game = app.game;
  const isPlayer = polity.id === game.playerId;
  const regions = Object.values(game.regions || {}).filter((region) => region.ownerId === polity.id);
  const capital = polity.capitalId ? game.regions?.[polity.capitalId] : null;
  const box = h('aside', { class: 'panel detail-panel', 'aria-label': `${polity.name || polity.id}详情` });
  box.append(h('div', { class: 'detail-head' },
    h('h2', { class: 'detail-title', text: polity.name || polity.id || '—' }),
    badge(isPlayer ? '我方' : (polity.alive ? '存续' : '已亡'), polity.alive ? (isPlayer ? 'ink' : 'quiet') : 'quiet'),
    closeDetailButton(onClose)));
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
    // 跳转到查阅·国体，属阅读导航。
    box.append(h('div', { class: 'form-row' },
      h('button', {
        class: 'btn btn-small', type: 'button', fkey: 'polity-to-self',
        on: { click: () => app.go('polity') },
      }, '前往国体')));
    return box;
  }
  if (!polity.alive) {
    box.append(emptyText('此邦已亡，无出使与战事可议。'));
    return box;
  }
  box.append(envoyInfo(game, polity));
  box.append(warDeclarationInfo(game, polity));
  return box;
}

function closeDetailButton(onClose) {
  if (typeof onClose !== 'function') return null;
  return h('button', {
    class: 'btn btn-small btn-quiet annex-detail-close', type: 'button', fkey: 'world-clear-detail',
    'aria-label': '收起详情，回到天下全图', on: { click: onClose },
  }, '收起');
}

function renderDetail(app, wu, sel, onClose) {
  if (!sel) return null;
  if (sel.type === 'region' && app.game.regions?.[sel.id]) return renderRegionDetail(app, wu, app.game.regions[sel.id], onClose);
  if (sel.type === 'polity' && app.game.polities?.[sel.id]) return renderPolityDetail(app, wu, app.game.polities[sel.id], onClose);
  return h('aside', { class: 'panel detail-panel' }, emptyText('所选对象已不存在。'));
}

// ---------------------------------------------------------------------------
// 战事面板（只读事实与和谈门槛）

function warCard(app, war) {
  const game = app.game;
  const enemy = opponentOf(game, war);
  const enemyName = enemy?.name || '未知之邦';
  const player = getPlayerPolity(game) || {};
  const aims = playerAimsFor(war);
  const campaign = campaignOfWar(game, war.id);

  const card = h('article', { class: 'card war-card', 'aria-label': `对${enemyName}的战事` });
  card.append(h('div', { class: 'entry-head' },
    h('h3', { class: 'card-title', text: `对${enemyName}的战事` }),
    badge(war.playerIsAttacker ? '我方兴兵' : '我方应战', 'quiet')));
  card.append(facts([
    ['当前目标', WAR_AIM_LABELS[war.aim] || war.aim || '未定'],
    ['可议目标', aims.map((key) => WAR_AIM_LABELS[key] || key).join('、')],
    ['战果', num(war.playerScore, 1)],
    ['回合', num(war.rounds)],
    ['我方疲惫', `${num(round1(war.playerExhaustion), 1)} / 100`],
    ['对方疲惫', `${num(round1(war.enemyExhaustion), 1)} / 100`],
    ['开战于', turnLabel(war.startedTurn)],
    ['征伐官署', campaign ? `${campaign.name}（进度 ${num(campaign.progress, 1)}%，质量 ${num(campaign.quality, 1)}，偏差 ${num(campaign.deviation, 1)}，${describeSelectionStructure(campaign.org)}）` : '无'],
    ['我方兵力', `${num(player.troops)} 人`],
    ['对方兵力', enemy ? `${num(enemy.troops)} 人` : '—'],
  ]));

  // 和谈门槛与眼下条件：只读对照表，没有可选项与按钮。
  const peaceBox = h('div', { class: 'action-block' });
  peaceBox.append(h('h4', { class: 'stage-title', text: '和谈门槛' }));
  let thresholds = null;
  try { thresholds = peaceThresholds(war); } catch { thresholds = null; }
  const allowedTerms = PEACE_TERMS.filter((key) => key !== 'repel' || !war.playerIsAttacker);
  const cessions = validCessionRegions(game, war);
  const cessionRegionId = cessions[0]?.id || null;
  if (thresholds) {
    peaceBox.append(h('div', { class: 'table-wrap' },
      h('table', { class: 'table thresholds-table' },
        h('thead', null, h('tr', null,
          h('th', { text: '和谈条件' }), h('th', { text: '所需战果' }), h('th', { text: '所需对方疲惫' }), h('th', { text: '眼下' }))),
        h('tbody', null, allowedTerms.map((key) => {
          const need = thresholds[key];
          if (!need) return null;
          const isWhite = key === 'white';
          let check = { ok: false };
          try {
            check = checkPeaceTerms(game, war, key, key === 'cession' ? cessionRegionId : null);
          } catch {
            check = { ok: false };
          }
          const isCurrent = key === war.aim;
          return h('tr', { class: isCurrent ? 'is-current' : '' },
            h('td', null, WAR_AIM_LABELS[key] || key, isCurrent ? h('span', { class: 'row-mark', text: '　当前目标' }) : null),
            h('td', { text: isWhite ? `≥ ${need.score}（或对方疲惫 ≥ 55）` : `≥ ${need.score}` }),
            h('td', { text: isWhite ? '—（或 ≥ 55）' : `≥ ${need.exhaustion}` }),
            h('td', { text: check.ok ? '已达' : '未达' }));
        })))));
  }
  peaceBox.append(facts([
    ['可割之地', cessions.length ? cessions.map((region) => region.name || region.id).join('、') : '无'],
  ]));
  card.append(peaceBox);
  return card;
}

function renderWarsPanel(app) {
  const game = app.game;
  const wars = activeWarsFor(game, game.playerId);
  if (!wars.length) return null;
  const box = panel('战事', { extra: h('span', { class: 'panel-note', text: `进行中 ${wars.length} 场` }), className: 'annex-wars' });
  box.append(h('div', { class: 'card-list' }, wars.map((war) => warCard(app, war))));
  return box;
}

// ---------------------------------------------------------------------------
// 视图入口

export function renderWorld(app) {
  const game = app.game;
  const wu = worldUi(app);
  const root = h('div', { class: 'view view-world' });
  root.append(viewHead('天下', '舆图、邦交与战事。'));

  let sel = wu.sel;
  if (sel && sel.type === 'region' && !game.regions?.[sel.id]) sel = null;
  if (sel && sel.type === 'polity' && !game.polities?.[sel.id]) sel = null;

  const revealDetail = () => {
    if (typeof document === 'undefined') return;
    const detail = document.querySelector('.view-world .detail-panel');
    if (detail && typeof detail.scrollIntoView === 'function') {
      try { detail.scrollIntoView({ block: 'nearest' }); } catch { /* 无滚动环境 */ }
    }
  };
  const selectedRegionId = sel?.type === 'region' ? sel.id : null;
  const selectRegion = (id) => { wu.sel = { type: 'region', id }; app.render(); revealDetail(); };
  const selectPolity = (id) => { wu.sel = { type: 'polity', id }; app.render(); revealDetail(); };
  const clearSelection = () => {
    wu.sel = null;
    app.render();
    if (typeof document === 'undefined') return;
    const mapPanel = document.querySelector('.view-world .panel-map');
    if (mapPanel && typeof mapPanel.scrollIntoView === 'function') {
      try { mapPanel.scrollIntoView({ block: 'nearest' }); } catch { /* 无滚动环境 */ }
    }
  };

  const legend = h('div', { class: 'map-legend', 'aria-label': '图例' },
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-own', 'aria-hidden': 'true' }), '圆形：我方治下'),
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-foreign', 'aria-hidden': 'true' }), '方形：他邦治下'),
    h('span', { class: 'legend-item' }, h('span', { class: 'legend-shape is-frontier', 'aria-hidden': 'true' }), '菱形：边地（尚未归属）'));
  // 页边小注只报图上之势；另以一句短注说明动作都在议所。
  const regionsAll = Object.values(game.regions || {});
  const ownCount = regionsAll.filter((region) => region.ownerId === game.playerId).length;
  const foreignCount = regionsAll.filter((region) => region.ownerId && region.ownerId !== game.playerId).length;
  const frontierCount = regionsAll.filter((region) => !region.ownerId && region.frontier).length;
  const neutralCount = regionsAll.filter((region) => !region.ownerId && !region.frontier).length;
  const mapNote = `图中所见：治下 ${ownCount} 区 · 他邦 ${foreignCount} 区 · 边地 ${frontierCount} 区${neutralCount ? ` · 无主 ${neutralCount} 区` : ''}`;
  const mapPanel = panel('天下全图', { extra: legend, className: 'panel-map' },
    renderMap(game, selectedRegionId, selectRegion),
    h('p', { class: 'annex-world-hint', text: mapNote }),
    h('p', { class: 'annex-readonly-note', text: READONLY_NOTE }));
  const detail = renderDetail(app, wu, sel, clearSelection);
  root.append(h('div', { class: `annex-world-layout ${detail ? 'has-detail' : 'is-bare'}`.trim() }, mapPanel, detail));

  const warsPanel = renderWarsPanel(app);
  if (warsPanel) root.append(warsPanel);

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

  const roster = rememberDisclosure(h('details', { class: 'annex-roster', open: Boolean(wu.open.roster) },
    h('summary', { class: 'annex-roster-head' },
      h('span', { class: 'annex-roster-title', text: '天下名录' }),
      h('span', { class: 'annex-roster-note', text: `邦国 ${Object.values(game.polities || {}).length} · 区域 ${Object.values(game.regions || {}).length}` })),
    h('div', { class: 'annex-roster-body' }, polityList, regionList)), wu.open, 'roster');
  root.append(roster);
  return root;
}
