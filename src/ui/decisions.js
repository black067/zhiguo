// 议所案下“尚有他议…”决策面板（问学 / 四方 / 官署 / 国政 四组十二面）。
// 这里只做两件事：① getAgendaOptions 为议所案上文书提供“此刻真能办”的候选（纯函数）；
// ② renderHubBody 把每件事的对象、关键事实、阻断与操作排成 DOM。
// 所有数值、阻断、预计都取自引擎同源 helper；面板只放决策所需的信息与控件，不写长说明、不给推荐。

import { h } from './dom.js';
import {
  badge, blockersBlock, checklist, facts, findInvestigationMission, phaseReasons,
} from './parts.js';
import {
  openCampaignPicker, openColonyPicker, openIdeaPicker, openIntegratePicker, openReorgPicker, openWarPicker,
} from './pickers.js';
import { formName, kindName, num, round1, signedNum, turnLabel } from './format.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECHS } from '../content/techs.js';
import { INVESTIGATION_GRADES, investigationGradeFor } from '../systems/org.js';
import {
  DISCOVERY_KINDS, getKnownBranches, getUnknownBranches, visibleIdeaNodes, visibleTechNodes,
} from '../systems/discovery.js';
import {
  MISSION_DEFS, acceptanceInfo, goodwillGain, missionBlockers,
} from '../systems/diplomacy.js';
import {
  WAR_AIM_LABELS, activeWarsFor, checkPeaceTerms, opponentOf, peaceThresholds, playerAimsFor, validCessionRegions,
} from '../systems/war.js';
import {
  campaignOfWar, colonizationBlockers, colonizationChecklist, isRegionGoverned, relationOf, studyBlockers,
} from '../systems/selectors.js';
import {
  describeSelectionStructure, getCapacityUsed, getMaxCapacity, getPlayerPolity,
} from '../systems/effects.js';
import { computeEconomy, TAX_MULT, TAX_NAMES } from '../systems/economy.js';
import { RECRUIT_RULES } from '../systems/specs.js';

/** 四组决策面板：顺序与面板 id 固定（V5 §5/§7）。 */
export const HUB_GROUPS = [
  {
    id: 'learning',
    label: '问学',
    panels: [
      { id: 'investigate', label: '查考' },
      { id: 'study', label: '研习' },
      { id: 'explore', label: '访求' },
    ],
  },
  {
    id: 'four',
    label: '四方',
    panels: [
      { id: 'envoy', label: '遣使' },
      { id: 'war', label: '战和' },
      { id: 'colony', label: '拓殖' },
      { id: 'integrate', label: '设治' },
    ],
  },
  {
    id: 'office',
    label: '官署',
    panels: [
      { id: 'projects', label: '在办项目' },
      { id: 'standing', label: '常设官署' },
    ],
  },
  {
    id: 'state',
    label: '国政',
    panels: [
      { id: 'tax', label: '税率' },
      { id: 'army', label: '兵员' },
      { id: 'names', label: '名号' },
    ],
  },
];

/** 总览：四组可用面板并置的全景目录（不是具体面板，不写 data-panel 为具体 id）。 */
export const OVERVIEW_PANEL = 'overview';

/**
 * 旧兼容：v5 时无参打开默认进“查考”。v6 起无参打开由 store 明确传 `'overview'`，
 * `renderHubBody` 对 falsy / `'overview'` 一律渲染总览；这里保留常量只为不破坏既有 import。
 */
export const DEFAULT_HUB_PANEL = 'investigate';

const DECLARE_AIMS = ['tribute', 'cession', 'annex'];
const PEACE_TERMS = ['white', 'repel', 'tribute', 'cession', 'annex'];
const ENVOY_PURPOSES = ['goodwill', 'accession', 'union'];
const DISCOVERY_ORDER = ['policy', 'culture', 'tech'];

function findPanel(panelId) {
  for (const group of HUB_GROUPS) {
    for (const panel of group.panels) {
      if (panel.id === panelId) return { group, panel };
    }
  }
  return null;
}

function clearError(app) {
  if (app.modal && typeof app.modal === 'object') app.modal.error = null;
}

/** 面板里的直接动作：失败时把原因写进 app.modal.error（由弹层外壳显示），再重绘保留面板。 */
function hubPerform(app, action, okText) {
  clearError(app);
  const result = app.perform(action, okText);
  if (!result || !result.ok) {
    if (app.modal && typeof app.modal === 'object') {
      app.modal.error = (result && result.error) || '动作未能执行。';
    }
    app.render();
    return { ok: false, error: app.modal?.error || '动作未能执行。' };
  }
  return result;
}

/** 记在 app.ui.hub 里的界面选择（不写入存档）。 */
function hubUi(app) {
  const ui = app.uiGet('hub', () => ({}));
  if (!ui || typeof ui !== 'object') return {};
  if (!ui.envoy || typeof ui.envoy !== 'object') ui.envoy = {};
  if (!ui.war || typeof ui.war !== 'object') ui.war = {};
  if (!ui.war.aims || typeof ui.war.aims !== 'object') ui.war.aims = {};
  if (!ui.war.wars || typeof ui.war.wars !== 'object') ui.war.wars = {};
  if (!ui.names || typeof ui.names !== 'object') ui.names = {};
  if (!ui.names.regionDrafts || typeof ui.names.regionDrafts !== 'object') ui.names.regionDrafts = {};
  const max = RECRUIT_RULES.maxUnits;
  const min = RECRUIT_RULES.minUnits;
  if (!Number.isInteger(ui.units) || ui.units < min || ui.units > max) ui.units = min;
  return ui;
}

function ownRegions(game) {
  return Object.values(game.regions || {}).filter((region) => region && region.ownerId === game.playerId);
}

function playerPop(game) {
  return ownRegions(game).reduce((sum, region) => sum + (Number(region.pop) || 0), 0);
}

function politiesAdjacent(game, a, b) {
  const bRegions = new Set(Object.values(game.regions || {})
    .filter((region) => region && region.ownerId === b)
    .map((region) => region.id));
  return Object.values(game.regions || {}).some((region) => region && region.ownerId === a
    && (region.neighbors || []).some((neighborId) => bRegions.has(neighborId)));
}

function warBetween(game, a, b) {
  return (game.wars || []).some((war) => war && war.status === 'active'
    && ((war.attackerId === a && war.defenderId === b) || (war.attackerId === b && war.defenderId === a)));
}

function remainingQuarters(project) {
  const rate = Number(project.ratePerTurn);
  const progress = Number(project.progress) || 0;
  if (!Number.isFinite(rate) || rate <= 0) return null;
  return `约 ${Math.max(0, Math.ceil((100 - progress) / rate))} 季`;
}

// ---------------------------------------------------------------------------
// getAgendaOptions 的候选来源（与面板共用，保证同口径）

/**
 * 可见、未调查、未在途的方略/文教/科技节点（含被阻断者；顺序：方略→文教→科技，卷内按分支 order、tier/order）。
 */
function investigationEntries(game) {
  const out = [];
  for (const kind of DISCOVERY_ORDER) {
    const targetType = kind === 'tech' ? 'tech' : 'idea';
    const domain = DISCOVERY_KINDS[kind]?.name || kind;
    for (const branch of getKnownBranches(game, kind)) {
      const nodes = kind === 'tech'
        ? visibleTechNodes(game, branch.id)
        : visibleIdeaNodes(game, kind, branch.id);
      for (const node of nodes) {
        if (!node || !node.id) continue;
        const state = targetType === 'tech' ? game.techs?.[node.id] : game.ideas?.[node.id];
        if (!state || state.investigated) continue;
        if (findInvestigationMission(game, targetType, node.id)) continue;
        const blockers = missionBlockers(game, 'investigate', { targetType, targetId: node.id }) || [];
        const grade = investigationGradeFor(game, node);
        out.push({
          targetType,
          targetId: node.id,
          name: node.name || node.id,
          summary: node.summary || '',
          kind,
          domain,
          branchId: branch.id,
          branchName: branch.name || branch.id,
          grade,
          gradeName: INVESTIGATION_GRADES[grade]?.name || '',
          blockers,
        });
      }
    }
  }
  return out;
}

/** 已调查、未研习的科技（含学识不足等阻断者）。 */
function studyEntries(game) {
  const player = getPlayerPolity(game) || {};
  const out = [];
  for (const tech of TECHS) {
    if (!tech || !tech.id) continue;
    const state = game.techs?.[tech.id];
    if (!state || !state.investigated || state.studied) continue;
    const blockers = [...(studyBlockers(game, tech.id) || []), ...phaseReasons(game)];
    out.push({
      techId: tech.id,
      name: tech.name || tech.id,
      summary: tech.summary || '',
      cost: Number(tech.studyCost) || 0,
      knowledge: Number(player.knowledge) || 0,
      blockers,
    });
  }
  return out;
}

/**
 * 议所案上四类常设事务的候选：只含此刻真能执行（无阻断）的项。纯函数，不改 game。
 * 返回 { investigate:{candidates}, study:{candidates}, explore:{kinds}, envoy:{targets} }。
 */
export function getAgendaOptions(game) {
  const out = {
    investigate: { candidates: [] },
    study: { candidates: [] },
    explore: { kinds: [] },
    envoy: { targets: [] },
  };
  if (!game || typeof game !== 'object') return out;
  const playing = game.phase === 'playing';

  for (const entry of investigationEntries(game)) {
    if (entry.blockers.length > 0) continue;
    out.investigate.candidates.push({
      targetType: entry.targetType,
      targetId: entry.targetId,
      name: entry.name,
      summary: entry.summary,
      domain: entry.domain,
      grade: entry.grade,
      gradeName: entry.gradeName,
    });
  }

  if (playing) {
    for (const entry of studyEntries(game)) {
      if (entry.blockers.length > 0) continue;
      out.study.candidates.push({
        techId: entry.techId,
        name: entry.name,
        summary: entry.summary,
        cost: entry.cost,
        knowledge: entry.knowledge,
      });
    }
  }

  for (const kind of DISCOVERY_ORDER) {
    if (getUnknownBranches(game, kind).length === 0) continue;
    const blockers = missionBlockers(game, 'explore', { kind }) || [];
    if (blockers.length > 0) continue;
    out.explore.kinds.push({ kind, label: DISCOVERY_KINDS[kind]?.name || kind });
  }

  const playerId = game.playerId;
  for (const polity of Object.values(game.polities || {})) {
    if (!polity || !polity.alive || polity.id === playerId) continue;
    const target = {
      targetId: polity.id,
      name: polity.name || polity.id,
      relation: relationOf(game, playerId, polity.id),
      purposes: [],
    };
    for (const purpose of ENVOY_PURPOSES) {
      const blockers = missionBlockers(game, purpose, { targetId: polity.id }) || [];
      if (blockers.length > 0) continue;
      target.purposes.push({ purpose, label: MISSION_DEFS[purpose]?.name || purpose });
    }
    if (target.purposes.length > 0) out.envoy.targets.push(target);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 阶段 / 情境相关的面板可见性：HUB_GROUPS 仍是完整目录；只按现有状态决定此刻摊开哪些。
// 不新造规则：每条都对应引擎“此刻有没有这件事”的前提。

/** 是否存在与己方区域相邻、可拓殖的无主边地（startColony 的基本前提：边地、有拓殖条目、相邻）。 */
function hasAdjacentFrontier(game) {
  const ownIds = new Set(ownRegions(game).map((region) => region.id));
  return Object.values(game.regions || {}).some((region) => region && region.frontier && !region.ownerId
    && region.colony && (region.neighbors || []).some((id) => ownIds.has(id)));
}

/** 是否存在新附、尚待设治的治下区域（integratedTurn 为空）。旧疆（0/已设治）不算。 */
function hasRegionNeedingIntegration(game) {
  return ownRegions(game).some((region) => region
    && (region.integratedTurn === null || region.integratedTurn === undefined));
}

function hubPanelVisible(panelId, game) {
  if (!game || typeof game !== 'object') return panelId === 'names';
  const player = getPlayerPolity(game) || {};
  const playing = game.phase === 'playing';
  const aliveRivals = Object.values(game.polities || {})
    .filter((polity) => polity && polity.alive && polity.id !== game.playerId);
  switch (panelId) {
    case 'investigate':
      // 有可见、未调查、未在途的节点即显示（不论府库；阻断在面板内如实禁用）。
      return investigationEntries(game).length > 0;
    case 'study':
      // 有已调查未研习的科技即显示（不论学识；不足者禁用并列出原因）。
      return studyEntries(game).length > 0;
    case 'explore':
      // 仍有未闻流派的卷即显示（不论是否在途）。
      return DISCOVERY_ORDER.some((kind) => getUnknownBranches(game, kind).length > 0);
    case 'envoy':
      return playing && aliveRivals.length > 0;
    case 'war': {
      if (activeWarsFor(game, game.playerId).length > 0) return true;
      return playing && aliveRivals.some((polity) => !warBetween(game, game.playerId, polity.id));
    }
    case 'colony':
      // 部落阶段不显拓殖；改制建立正式政权后，且存在相邻边地时才进入议所。
      return player.form !== 'tribal' && hasAdjacentFrontier(game);
    case 'integrate':
      return hasRegionNeedingIntegration(game);
    case 'projects':
      return (game.projects || []).some((project) => project && project.status === 'active' && project.kind !== 'war');
    case 'standing':
      return Object.values(IDEA_MAP).some((idea) => {
        const state = game.ideas?.[idea?.id];
        return Boolean(state) && (state.status === 'active' || state.status === 'astray' || state.status === 'suspended');
      });
    case 'tax':
    case 'army':
      // 部落阶段不摊开赋役与常备兵；改制离开部落后才出现（引擎规则不动）。
      return player.form !== 'tribal';
    case 'names':
      return true;
    default:
      return false;
  }
}

/** 此刻可见的面板 id（按 HUB_GROUPS 顺序），供面板回落与自查使用。 */
export function getVisibleHubPanels(game) {
  const out = [];
  for (const group of HUB_GROUPS) {
    for (const panel of group.panels) {
      if (hubPanelVisible(panel.id, game)) out.push(panel.id);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// 通用小零件

function panelBox(className) {
  return h('div', { class: `decisions-panel ${className || ''}`.trim() });
}

function subhead(text) {
  return h('h3', { class: 'subhead decisions-subhead', text });
}

function blockTitle(text) {
  return h('h4', { class: 'decisions-block-title', text });
}

function emptyLine(text) {
  return h('p', { class: 'decisions-empty quiet', text });
}

function metaLine(text) {
  return h('p', { class: 'decisions-meta', text });
}

function itemHead(name, extra) {
  return h('div', { class: 'decisions-item-head' },
    h('h3', { class: 'decisions-item-name', text: name }),
    extra || null);
}

/** 关键几项因素：按绝对值取最大的几项，压缩成一行（不复制整页因素表）。 */
function keyFactorsText(factors, limit = 3) {
  const list = (Array.isArray(factors) ? factors : [])
    .map((factor) => ({ label: String(factor?.label ?? '—'), value: Number(factor?.value) }))
    .filter((factor) => Number.isFinite(factor.value) && Math.abs(factor.value) > 0.05)
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
    .slice(0, limit);
  return list.map((factor) => {
    const digits = Number.isInteger(factor.value) || Math.abs(factor.value) >= 10 ? 0 : 1;
    return `${factor.label} ${signedNum(factor.value, digits)}`;
  }).join('、');
}

// ---------------------------------------------------------------------------
// 问学 · 查考

function investigatePanel(app) {
  const game = app.game;
  const box = panelBox('decisions-investigate');
  const entries = investigationEntries(game);
  if (!entries.length) {
    box.append(emptyLine('当前没有可查考的新条目。'));
    return box;
  }
  const def = MISSION_DEFS.investigate || { turns: 2, cost: 8 };
  for (const kind of DISCOVERY_ORDER) {
    const list = entries.filter((entry) => entry.kind === kind);
    if (!list.length) continue;
    box.append(subhead(DISCOVERY_KINDS[kind]?.name || kind));
    for (const entry of list) {
      const card = h('article', { class: 'decisions-item', 'aria-label': entry.name });
      card.append(h('div', { class: 'decisions-item-head' },
        h('h4', { class: 'decisions-item-name', text: entry.name }),
        h('span', { class: 'decisions-item-sub', text: `所属：${entry.domain} · ${entry.branchName}` })));
      if (entry.summary) card.append(h('p', { class: 'decisions-item-summary', text: entry.summary }));
      card.append(metaLine(`${num(def.turns)} 季 · ${num(def.cost)} 金 · 按当前制度预计等级：${entry.gradeName || '—'}`));
      card.append(blockersBlock(entry.blockers, '暂不能查考：'));
      card.append(h('div', { class: 'form-row decisions-actions' },
        h('button', {
          class: 'btn btn-primary btn-small', type: 'button', disabled: entry.blockers.length > 0,
          fkey: `hub-investigate-${entry.targetType}-${entry.targetId}`,
          'aria-label': `遣人查考《${entry.name}》`,
          on: {
            click: () => {
              if (entry.blockers.length > 0) return;
              hubPerform(app, { type: 'startInvestigation', targetType: entry.targetType, targetId: entry.targetId });
            },
          },
        }, '遣人查考')));
      box.append(card);
    }
  }
  return box;
}

// ---------------------------------------------------------------------------
// 问学 · 研习

function studyPanel(app) {
  const game = app.game;
  const box = panelBox('decisions-study');
  const entries = studyEntries(game);
  if (!entries.length) {
    box.append(emptyLine('当前没有已调查而未研习的科技。'));
    return box;
  }
  for (const entry of entries) {
    const card = h('article', { class: 'decisions-item', 'aria-label': entry.name });
    card.append(h('h4', { class: 'decisions-item-name', text: entry.name }));
    if (entry.summary) card.append(h('p', { class: 'decisions-item-summary', text: entry.summary }));
    card.append(metaLine(`耗学识 ${num(entry.cost)} · 现有学识 ${num(entry.knowledge, 1)}`));
    card.append(blockersBlock(entry.blockers, '暂不能研习：'));
    card.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-primary btn-small', type: 'button', disabled: entry.blockers.length > 0,
        fkey: `hub-study-${entry.techId}`,
        'aria-label': `研习《${entry.name}》原理（耗学识 ${num(entry.cost)}）`,
        on: {
          click: () => {
            if (entry.blockers.length > 0) return;
            hubPerform(app, { type: 'studyTech', techId: entry.techId });
          },
        },
      }, '研习')));
    box.append(card);
  }
  return box;
}

// ---------------------------------------------------------------------------
// 问学 · 访求

function explorePanel(app) {
  const game = app.game;
  const box = panelBox('decisions-explore');
  const def = MISSION_DEFS.explore || { turns: 2, cost: 6 };
  let shown = 0;
  for (const kind of DISCOVERY_ORDER) {
    if (getUnknownBranches(game, kind).length === 0) continue;
    shown += 1;
    const label = DISCOVERY_KINDS[kind]?.name || kind;
    const inFlight = (game.missions || []).find((mission) => mission && mission.type === 'explore'
      && (mission.targetType === kind || mission.kind === kind)) || null;
    const blockers = missionBlockers(game, 'explore', { kind }) || [];
    // 在途原因用一句“已遣人求遗，余 N 季”呈现，其余阻断（府库、终局）照列。
    const reasons = inFlight ? blockers.filter((reason) => reason !== '此卷已有访求在途') : blockers;
    const card = h('article', { class: 'decisions-item', 'aria-label': `${label}卷` });
    card.append(h('h4', { class: 'decisions-item-name', text: label }));
    card.append(metaLine(`${num(def.turns)} 季 · ${num(def.cost)} 金`));
    if (inFlight) card.append(h('p', { class: 'notice', text: `已遣人求遗，余 ${num(inFlight.turnsLeft)} 季。` }));
    card.append(blockersBlock(reasons, '暂不能遣人：'));
    card.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-primary btn-small', type: 'button', disabled: blockers.length > 0,
        fkey: `hub-explore-${kind}`,
        'aria-label': `遣人求遗（${label}）`,
        on: {
          click: () => {
            if (blockers.length > 0) return;
            hubPerform(app, { type: 'startExploration', kind });
          },
        },
      }, '遣人求遗')));
    box.append(card);
  }
  if (!shown) box.append(emptyLine('当前已无未闻之流派可访。'));
  return box;
}

// ---------------------------------------------------------------------------
// 四方 · 遣使

function envoyActionLabel(purpose) {
  if (purpose === 'accession') return '遣人议附';
  if (purpose === 'union') return '遣使议盟';
  return '遣使修好';
}

function envoyPanel(app, ui) {
  const game = app.game;
  const box = panelBox('decisions-envoy');
  const targets = Object.values(game.polities || {}).filter((polity) => polity && polity.alive && polity.id !== game.playerId);
  if (!targets.length) {
    box.append(emptyLine('当前没有可遣使的邦国。'));
    return box;
  }
  const state = ui.envoy;
  let target = targets.find((polity) => polity.id === state.targetId) || null;
  if (!target) {
    // 默认停在第一个此刻真可遣使的邦国；没有则停在第一个存续之邦（如实列出阻断）。
    const agendaTargets = getAgendaOptions(game).envoy.targets;
    target = (agendaTargets.length && targets.find((polity) => polity.id === agendaTargets[0].targetId)) || targets[0];
  }
  state.targetId = target.id;
  const targetId = target.id;
  let purpose = ENVOY_PURPOSES.includes(state.purpose) ? state.purpose : null;
  if (!purpose) {
    const openPurpose = ENVOY_PURPOSES.find((key) => (missionBlockers(game, key, { targetId }) || []).length === 0);
    purpose = openPurpose || 'goodwill';
  }
  state.purpose = purpose;

  const targetSelect = h('select', {
    id: 'hub-envoy-target', fkey: 'hub-envoy-target', 'aria-label': '遣使邦国',
    on: { change: (event) => { state.targetId = event.target.value; clearError(app); app.render(); } },
  }, targets.map((polity) => h('option', {
    value: polity.id, selected: polity.id === targetId,
  }, `${polity.name || polity.id}（邦交 ${signedNum(relationOf(game, game.playerId, polity.id))}）`)));

  const def = MISSION_DEFS[purpose] || {};
  const purposeSelect = h('select', {
    id: 'hub-envoy-purpose', fkey: 'hub-envoy-purpose', 'aria-label': '出使目的',
    on: {
      change: (event) => {
        if (!ENVOY_PURPOSES.includes(event.target.value)) return;
        state.purpose = event.target.value;
        clearError(app);
        app.render();
      },
    },
  }, ENVOY_PURPOSES.map((key) => {
    const item = MISSION_DEFS[key] || {};
    return h('option', { value: key, selected: key === purpose }, `${item.name || key}（${num(item.turns)} 季 · ${num(item.cost)} 金）`);
  }));

  box.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: 'hub-envoy-target', text: '邦国' }), targetSelect));
  box.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: 'hub-envoy-purpose', text: '目的' }), purposeSelect));
  box.append(facts([
    ['任务', def.name || purpose],
    ['耗时 / 费用', `${num(def.turns)} 季 · ${num(def.cost)} 金`],
  ]));

  if (purpose === 'goodwill') {
    const info = goodwillGain(game, targetId);
    const factorLine = keyFactorsText(info?.factors);
    box.append(h('div', { class: 'decisions-estimate' },
      h('p', { class: 'decisions-meta decisions-estimate-head', text: `修好预计：邦交 +${num(info?.gain)}` }),
      factorLine ? metaLine(`主要因素：${factorLine}`) : null));
  } else {
    const info = acceptanceInfo(game, targetId, purpose);
    if (info) {
      const factorLine = keyFactorsText(info.factors);
      box.append(h('div', { class: 'decisions-estimate' },
        h('p', { class: 'decisions-meta decisions-estimate-head' },
          `${purpose === 'accession' ? '内附' : '议盟'}意向：${num(info.score, 1)} / 所需 ${num(info.threshold)} `,
          badge(info.met ? '已达' : '未达', info.met ? 'ink' : 'accent')),
        factorLine ? metaLine(`主要因素：${factorLine}`) : null,
        metaLine('使节回朝时按当时条件重算。')));
    }
  }

  const blockers = missionBlockers(game, purpose, { targetId }) || [];
  box.append(blockersBlock(blockers, '暂不能派出：'));
  box.append(h('div', { class: 'form-row decisions-actions' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: blockers.length > 0,
      fkey: 'hub-envoy-send', 'aria-label': envoyActionLabel(purpose),
      on: {
        click: () => {
          if (blockers.length > 0) return;
          hubPerform(app, { type: 'sendEnvoy', targetId, purpose });
        },
      },
    }, envoyActionLabel(purpose))));
  return box;
}

// ---------------------------------------------------------------------------
// 四方 · 战和

function declareWarSection(app, warUi, targets) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  let target = targets.find((polity) => polity.id === warUi.targetId) || null;
  if (!target) {
    target = targets.find((polity) => politiesAdjacent(game, game.playerId, polity.id)) || targets[0];
  }
  warUi.targetId = target.id;
  const aims = DECLARE_AIMS;
  const aim = aims.includes(warUi.aims[target.id]) ? warUi.aims[target.id] : 'tribute';

  const section = h('section', { class: 'decisions-section decisions-war-declare', 'aria-label': '宣战' });
  section.append(subhead('宣战'));

  const targetSelect = h('select', {
    id: 'hub-war-target', fkey: 'hub-war-target', 'aria-label': '宣战对象',
    on: { change: (event) => { warUi.targetId = event.target.value; clearError(app); app.render(); } },
  }, targets.map((polity) => h('option', {
    value: polity.id, selected: polity.id === target.id,
  }, `${polity.name || polity.id}（${politiesAdjacent(game, game.playerId, polity.id) ? '接壤' : '不接壤'}）`)));

  const aimSelect = h('select', {
    id: 'hub-war-declare-aim', fkey: 'hub-war-declare-aim', 'aria-label': '战争目标',
    on: {
      change: (event) => {
        if (!aims.includes(event.target.value)) return;
        warUi.aims[target.id] = event.target.value;
        clearError(app);
        app.render();
      },
    },
  }, aims.map((key) => h('option', { value: key, selected: key === aim }, WAR_AIM_LABELS[key] || key)));

  section.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: 'hub-war-target', text: '邦国' }), targetSelect));
  section.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: 'hub-war-declare-aim', text: '战争目标' }), aimSelect));

  section.append(facts([
    ['现有兵力', `${num(player.troops)} 人`],
    ['府库', `${num(player.treasury, 1)} 金`],
    ['治理容量', `已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}`],
  ]));

  const reasons = [...phaseReasons(game)];
  if (warBetween(game, game.playerId, target.id)) reasons.push('已经与此国交战。');
  if (!politiesAdjacent(game, game.playerId, target.id)) reasons.push('未与其接壤，无法进兵。');
  if (Number(player.troops) < 500) reasons.push(`兵不足 500，无可战之师（现有 ${num(player.troops)} 人）。`);
  if (getCapacityUsed(game) + 1 > getMaxCapacity(game)) {
    reasons.push(`治理容量已满（已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}）。`);
  }
  section.append(blockersBlock(reasons, '暂不能宣战：'));
  section.append(h('div', { class: 'form-row decisions-actions' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0,
      fkey: 'hub-war-declare', 'aria-label': `宣战并组建征伐官署（对${target.name || target.id}）`,
      on: {
        click: () => {
          if (reasons.length > 0) return;
          openWarPicker(app, target, aim);
        },
      },
    }, '宣战并组建征伐官署…')));
  return section;
}

function warPeaceBlock(app, state, war, aims, phase) {
  const game = app.game;
  const box = h('div', { class: 'decisions-block decisions-peace' });
  box.append(blockTitle('和谈'));

  const preferred = PEACE_TERMS.includes(state.peaceTerms)
    ? state.peaceTerms
    : (aims.includes(war.aim) ? war.aim : 'white');
  const peaceTerms = (preferred === 'repel' && war.playerIsAttacker) ? 'white' : preferred;
  const cessions = validCessionRegions(game, war) || [];
  const regionId = cessions.some((region) => region.id === state.peaceRegionId)
    ? state.peaceRegionId
    : (cessions[0]?.id || '');

  const termsSelect = h('select', {
    id: `hub-war-peace-terms-${war.id}`, fkey: `hub-war-peace-terms-${war.id}`, 'aria-label': '和谈条件',
    on: {
      change: (event) => {
        state.peaceTerms = event.target.value;
        clearError(app);
        app.render();
      },
    },
  }, PEACE_TERMS.map((key) => {
    const blocked = key === 'repel' && war.playerIsAttacker;
    return h('option', {
      value: key, selected: key === peaceTerms, disabled: blocked,
    }, blocked ? `${WAR_AIM_LABELS[key]}（主动兴兵者不能以此收场）` : (WAR_AIM_LABELS[key] || key));
  }));
  box.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: `hub-war-peace-terms-${war.id}`, text: '和谈条件' }), termsSelect));

  if (peaceTerms === 'cession') {
    if (cessions.length) {
      const regionSelect = h('select', {
        id: `hub-war-peace-region-${war.id}`, fkey: `hub-war-peace-region-${war.id}`, 'aria-label': '要求割让的地区',
        on: { change: (event) => { state.peaceRegionId = event.target.value; clearError(app); app.render(); } },
      }, cessions.map((region) => h('option', { value: region.id, selected: region.id === regionId }, region.name || region.id)));
      box.append(h('div', { class: 'decisions-field' },
        h('label', { class: 'field-label', htmlFor: `hub-war-peace-region-${war.id}`, text: '要求割让' }), regionSelect));
    } else {
      box.append(h('p', { class: 'notice', text: '对方没有可割让的相邻非都城地区。' }));
    }
  }

  let thresholds = null;
  try { thresholds = peaceThresholds(war); } catch { thresholds = null; }
  const allowedTerms = PEACE_TERMS.filter((key) => key !== 'repel' || !war.playerIsAttacker);
  if (thresholds) {
    box.append(h('h5', { class: 'mini-title', text: '各条件的门槛（战果 / 对方疲惫）' }));
    box.append(h('div', { class: 'table-wrap' },
      h('table', { class: 'table thresholds-table decisions-thresholds' },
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
  box.append(h('p', {
    class: `check-line ${check.ok ? 'is-ok' : 'is-blocked'}`,
    text: check.ok
      ? `当前条件：已满足“${WAR_AIM_LABELS[peaceTerms] || peaceTerms}”。`
      : `当前条件：${check.error || '未满足。'}`,
  }));
  box.append(blockersBlock(phase, '暂不能和谈：'));
  box.append(h('div', { class: 'form-row decisions-actions' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: !check.ok || phase.length > 0,
      fkey: `hub-war-peace-${war.id}`, 'aria-label': `遣使议和（${WAR_AIM_LABELS[peaceTerms] || peaceTerms}）`,
      on: {
        click: () => {
          if (!check.ok || phase.length > 0) return;
          hubPerform(app, {
            type: 'offerPeace', warId: war.id, terms: peaceTerms,
            regionId: peaceTerms === 'cession' ? (regionId || null) : null,
          });
        },
      },
    }, `遣使议和（${WAR_AIM_LABELS[peaceTerms] || peaceTerms}）`)));
  return box;
}

function warSection(app, warUi, war) {
  const game = app.game;
  const enemy = opponentOf(game, war);
  const enemyName = enemy?.name || '未知之邦';
  const player = getPlayerPolity(game) || {};
  if (!warUi.wars[war.id] || typeof warUi.wars[war.id] !== 'object') warUi.wars[war.id] = {};
  const state = warUi.wars[war.id];
  const aims = playerAimsFor(war);
  const currentAim = aims.includes(war.aim) ? war.aim : (aims[0] || '');
  const campaign = campaignOfWar(game, war.id);
  const phase = phaseReasons(game);

  const card = h('article', { class: 'decisions-item decisions-war-card', 'aria-label': `对${enemyName}的战事` });
  card.append(h('div', { class: 'decisions-item-head' },
    h('h3', { class: 'decisions-item-name', text: `对${enemyName}的战事` }),
    badge(war.playerIsAttacker ? '我方兴兵' : '我方应战', 'quiet')));

  card.append(facts([
    ['当前目标', WAR_AIM_LABELS[war.aim] || war.aim || '未定'],
    ['战果', num(war.playerScore, 1)],
    ['回合', num(war.rounds)],
    ['我方疲惫', `${num(round1(war.playerExhaustion), 1)} / 100`],
    ['对方疲惫', `${num(round1(war.enemyExhaustion), 1)} / 100`],
    ['开战于', turnLabel(war.startedTurn)],
    ['征伐官署', campaign
      ? `${campaign.name}（进度 ${num(campaign.progress, 1)}%，质量 ${num(campaign.quality, 1)}，偏差 ${num(campaign.deviation, 1)}，${describeSelectionStructure(campaign.org)}）`
      : '无'],
    ['我方兵力', `${num(player.troops)} 人`],
    ['对方兵力', enemy ? `${num(enemy.troops)} 人` : '—'],
  ]));

  // 改目标
  const aimChoice = aims.includes(state.aimChoice) ? state.aimChoice : currentAim;
  const aimSelect = h('select', {
    id: `hub-war-aim-select-${war.id}`, fkey: `hub-war-aim-select-${war.id}`, 'aria-label': '改战争目标',
    on: { change: (event) => { state.aimChoice = event.target.value; clearError(app); app.render(); } },
  }, aims.map((key) => h('option', { value: key, selected: key === aimChoice }, WAR_AIM_LABELS[key] || key)));
  card.append(h('div', { class: 'form-row decisions-field' },
    h('label', { class: 'field-label', htmlFor: `hub-war-aim-select-${war.id}`, text: '战争目标' }),
    aimSelect,
    h('button', {
      class: 'btn btn-small', type: 'button', disabled: phase.length > 0 || !aimChoice,
      fkey: `hub-war-aim-${war.id}`, 'aria-label': `改战争目标为${WAR_AIM_LABELS[aimChoice] || aimChoice || '—'}`,
      on: {
        click: () => {
          if (phase.length > 0 || !aimChoice) return;
          hubPerform(app, { type: 'setWarAim', warId: war.id, aim: aimChoice });
        },
      },
    }, '改目标')));

  // 征伐官署
  const campaignBox = h('div', { class: 'decisions-block decisions-campaign' });
  campaignBox.append(blockTitle('征伐官署'));
  if (campaign) {
    campaignBox.append(metaLine(`在办：${campaign.name}（进度 ${num(campaign.progress, 1)}%）`));
    campaignBox.append(blockersBlock(phase, '暂不能撤回：'));
    campaignBox.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-small', type: 'button', disabled: phase.length > 0,
        fkey: `hub-war-abort-${war.id}`, 'aria-label': '撤回征伐官署',
        on: {
          click: () => {
            if (phase.length > 0) return;
            hubPerform(app, { type: 'abortProject', projectId: campaign.id });
          },
        },
      }, '撤回征伐官署')));
  } else {
    const campAim = aims.includes(state.campaignAim) ? state.campaignAim : '';
    const campAimId = `hub-war-campaign-aim-${war.id}`;
    const campAimSelect = h('select', {
      id: campAimId, fkey: campAimId, 'aria-label': '出师目标',
      on: { change: (event) => { state.campaignAim = event.target.value; clearError(app); app.render(); } },
    }, [''].concat(aims).map((key) => h('option', {
      value: key, selected: key === campAim,
    }, key === '' ? '保持当前目标' : (WAR_AIM_LABELS[key] || key))));
    const reasons = [...phase];
    if (Number(player.troops) < 500) reasons.push(`兵不足 500，无可战之师（现有 ${num(player.troops)} 人）。`);
    if (getCapacityUsed(game) + 1 > getMaxCapacity(game)) {
      reasons.push(`治理容量已满（已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}）。`);
    }
    campaignBox.append(h('div', { class: 'decisions-field' },
      h('label', { class: 'field-label', htmlFor: campAimId, text: '出师目标' }), campAimSelect));
    campaignBox.append(blockersBlock(reasons, '暂不能组建：'));
    campaignBox.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-primary btn-small', type: 'button', disabled: reasons.length > 0,
        fkey: `hub-war-campaign-${war.id}`, 'aria-label': '组建征伐官署',
        on: {
          click: () => {
            if (reasons.length > 0) return;
            openCampaignPicker(app, war, campAim || null);
          },
        },
      }, '组建征伐官署…')));
  }
  card.append(campaignBox);

  // 和谈
  card.append(warPeaceBlock(app, state, war, aims, phase));
  return card;
}

function warPanel(app, ui) {
  const game = app.game;
  const box = panelBox('decisions-war');
  const warUi = ui.war;
  const wars = activeWarsFor(game, game.playerId);
  for (const war of wars) box.append(warSection(app, warUi, war));
  const targets = Object.values(game.polities || {}).filter((polity) => polity && polity.alive
    && polity.id !== game.playerId && !warBetween(game, game.playerId, polity.id));
  if (targets.length) box.append(declareWarSection(app, warUi, targets));
  if (!wars.length && !targets.length) box.append(emptyLine('四境无战事，亦无邻邦可兴兵。'));
  return box;
}

// ---------------------------------------------------------------------------
// 四方 · 拓殖

function colonyPanel(app) {
  const game = app.game;
  const box = panelBox('decisions-colony');
  const regions = Object.values(game.regions || {})
    .filter((region) => region && region.frontier && !region.ownerId && region.colony);
  if (!regions.length) {
    box.append(emptyLine('当前没有可拓殖的边地。'));
    return box;
  }
  for (const region of regions) {
    const neighborNames = (region.neighbors || []).map((id) => game.regions?.[id]?.name || id);
    const card = h('article', { class: 'decisions-item', 'aria-label': region.name || region.id });
    card.append(h('div', { class: 'decisions-item-head' },
      h('h3', { class: 'decisions-item-name', text: region.name || region.id }),
      region.colony?.name && region.colony.name !== region.name
        ? h('span', { class: 'decisions-item-sub', text: region.colony.name })
        : null));
    card.append(facts([
      ['归属', '边地，尚未归属'],
      ['相邻', neighborNames.length ? neighborNames.join('、') : '—'],
      ['我方人口', `${num(playerPop(game), 2)} 万口`],
    ]));
    card.append(blockTitle('拓殖条件'));
    card.append(checklist(colonizationChecklist(game, region.id), '无附加条件。'));
    const reasons = [...(colonizationBlockers(game, region.id) || []), ...phaseReasons(game)];
    if (getCapacityUsed(game) + 1 > getMaxCapacity(game)) {
      const cap = `治理容量已满（已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}）。`;
      if (!reasons.includes(cap)) reasons.push(cap);
    }
    card.append(blockersBlock(reasons, '暂不能拓殖：'));
    card.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0,
        fkey: `hub-colony-${region.id}`, 'aria-label': `拓殖${region.name || region.id}`,
        on: {
          click: () => {
            if (reasons.length > 0) return;
            openColonyPicker(app, region);
          },
        },
      }, '拓殖…')));
    box.append(card);
  }
  return box;
}

// ---------------------------------------------------------------------------
// 四方 · 设治

function integratePanel(app) {
  const game = app.game;
  const box = panelBox('decisions-integrate');
  const items = [];
  for (const region of ownRegions(game)) {
    // 只为新附之地（integratedTurn 为空）提供设治；旧疆/已治区域不在此列。
    if (!(region.integratedTurn === null || region.integratedTurn === undefined)) continue;
    const project = (game.projects || []).find((item) => item && item.status === 'active'
      && item.kind === 'integrate' && item.targetId === region.id) || null;
    const governed = isRegionGoverned(region);
    if (governed && !project) continue; // 已治：无须再设治，不再列入
    items.push({ region, project });
  }
  if (!items.length) {
    box.append(emptyLine('当前没有待设治的治下区域。'));
    return box;
  }
  for (const { region, project } of items) {
    const card = h('article', { class: 'decisions-item', 'aria-label': region.name || region.id });
    card.append(h('h3', { class: 'decisions-item-name', text: region.name || region.id }));
    const reasons = [...phaseReasons(game)];
    let stateText;
    if (project) {
      stateText = `设治在办：${project.name}（进度 ${num(project.progress, 1)}%）`;
      reasons.push('此地已有设治官署在办。');
    } else if (region.integratedTurn === null || region.integratedTurn === undefined) {
      stateText = '未设治';
    } else if (Number(region.integratedTurn) === 0) {
      stateText = '旧疆（未另设治）';
    } else {
      stateText = `上次设治完成于 ${turnLabel(region.integratedTurn)}`;
    }
    card.append(facts([
      ['归附', `${num(region.belonging, 1)} / 100`],
      ['自治', `${num(region.autonomy, 1)} / 100`],
      ['秩序', `${num(region.order, 1)} / 100`],
      ['设治状态', stateText],
    ]));
    if (project) {
      card.append(blockersBlock(reasons, '暂不能设治：'));
    } else {
      if (getCapacityUsed(game) + 1 > getMaxCapacity(game)) {
        reasons.push(`治理容量已满（已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}）。`);
      }
      card.append(blockersBlock(reasons, '暂不能设治：'));
      card.append(h('div', { class: 'form-row decisions-actions' },
        h('button', {
          class: 'btn btn-primary', type: 'button', disabled: reasons.length > 0,
          fkey: `hub-integrate-${region.id}`, 'aria-label': `设治${region.name || region.id}`,
          on: {
            click: () => {
              if (reasons.length > 0) return;
              openIntegratePicker(app, region);
            },
          },
        }, '设治…')));
    }
    box.append(card);
  }
  return box;
}

// ---------------------------------------------------------------------------
// 官署 · 在办项目

function projectsPanel(app) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  const box = panelBox('decisions-projects');
  const phase = phaseReasons(game);
  const projects = (game.projects || []).filter((project) => project && project.status === 'active' && project.kind !== 'war');
  if (!projects.length) {
    box.append(emptyLine('当前没有在办项目。'));
    return box;
  }
  for (const project of projects) {
    const card = h('article', { class: 'decisions-item', 'aria-label': project.name || '在办项目' });
    card.append(h('div', { class: 'decisions-item-head' },
      h('h3', { class: 'decisions-item-name', text: project.name || '—' }),
      h('span', { class: 'decisions-item-sub', text: kindName(project.kind) })));
    const remaining = remainingQuarters(project);
    card.append(facts([
      ['进度', `${num(project.progress, 1)}%${remaining ? `（${remaining}）` : ''}`],
      ['每季费用', `${num(project.costPerTurn)} 金`],
      ['主持官署', describeSelectionStructure(project.org)],
      ['质量', `当前 ${num(project.quality, 1)} · 目标 ${num(project.qualityTarget, 1)}`],
      ['偏差', `当前 ${num(project.deviation, 1)} · 目标 ${num(project.deviationTarget, 1)}`],
      ['开始于', turnLabel(project.startedTurn)],
    ]));
    const reorgFee = Math.max(3, Math.round(Number(project.costPerTurn || 0) * 0.5));
    const reorgReasons = [...phase];
    if (Number(player.treasury) < reorgFee) reorgReasons.push(`府库不足（改组需 ${reorgFee} 金）。`);
    const blockers = [...phase];
    for (const reason of reorgReasons) if (!blockers.includes(reason)) blockers.push(reason);
    card.append(blockersBlock(blockers, '暂不能操作：'));
    card.append(h('div', { class: 'form-row decisions-actions' },
      h('button', {
        class: 'btn btn-small', type: 'button', disabled: reorgReasons.length > 0,
        fkey: `hub-reorg-${project.id}`, 'aria-label': `改组《${project.name || '在办项目'}》官署`,
        on: {
          click: () => {
            if (reorgReasons.length > 0) return;
            openReorgPicker(app, project);
          },
        },
      }, '改组…'),
      h('button', {
        class: 'btn btn-small', type: 'button', disabled: phase.length > 0,
        fkey: `hub-abort-${project.id}`, 'aria-label': `中止《${project.name || '在办项目'}》`,
        on: {
          click: () => {
            if (phase.length > 0) return;
            hubPerform(app, { type: 'abortProject', projectId: project.id });
          },
        },
      }, '中止')));
    box.append(card);
  }
  return box;
}

// ---------------------------------------------------------------------------
// 官署 · 常设官署

function standingPanel(app) {
  const game = app.game;
  const box = panelBox('decisions-standing');
  const phase = phaseReasons(game);
  const entries = [];
  for (const idea of Object.values(IDEA_MAP)) {
    if (!idea || !idea.id) continue;
    const state = game.ideas?.[idea.id];
    if (!state) continue;
    if (state.status === 'active' || state.status === 'astray' || state.status === 'suspended') {
      entries.push({ idea, state });
    }
  }
  if (!entries.length) {
    box.append(emptyLine('尚无在行、走样或暂撤的常设官署。'));
    return box;
  }
  for (const { idea, state } of entries) {
    const suspended = state.status === 'suspended';
    const statusLabel = suspended ? '暂撤' : (state.status === 'astray' ? '走样' : '在行');
    const card = h('article', { class: 'decisions-item', 'aria-label': idea.name || idea.id });
    card.append(h('div', { class: 'decisions-item-head' },
      h('h3', { class: 'decisions-item-name', text: idea.name || idea.id }),
      h('span', { class: 'decisions-item-badges' },
        badge(idea.tree === 'culture' ? '文教' : '方略', 'quiet'), ' ',
        badge(statusLabel, state.status === 'astray' ? 'accent' : (suspended ? 'quiet' : 'ink')))));
    card.append(facts([
      ['落实分', num(state.score, 1)],
      ['官署', describeSelectionStructure(state.org)],
      ['常设维护', `${num(state.standingCost, 1)} 金/季`],
    ]));
    if (suspended) {
      const reasons = [...phase];
      if (getCapacityUsed(game) + 1 > getMaxCapacity(game)) {
        reasons.push(`治理容量已满（已用 ${num(getCapacityUsed(game))} / 上限 ${num(getMaxCapacity(game))}）。`);
      }
      card.append(blockersBlock(reasons, '暂不能复行：'));
      card.append(h('div', { class: 'form-row decisions-actions' },
        h('button', {
          class: 'btn btn-primary btn-small', type: 'button', disabled: reasons.length > 0,
          fkey: `hub-resume-${idea.id}`, 'aria-label': `复行《${idea.name}》（另立官署）`,
          on: {
            click: () => {
              if (reasons.length > 0) return;
              openIdeaPicker(app, idea, 'resume');
            },
          },
        }, '复行…')));
    } else {
      card.append(blockersBlock(phase, '暂不能操作：'));
      card.append(h('div', { class: 'form-row decisions-actions' },
        h('button', {
          class: 'btn btn-small', type: 'button', disabled: phase.length > 0,
          fkey: `hub-redo-${idea.id}`, 'aria-label': `重议《${idea.name}》`,
          on: {
            click: () => {
              if (phase.length > 0) return;
              openIdeaPicker(app, idea, 'redo');
            },
          },
        }, '重议…'),
        h('button', {
          class: 'btn btn-small', type: 'button', disabled: phase.length > 0,
          fkey: `hub-suspend-${idea.id}`, 'aria-label': `暂撤《${idea.name}》`,
          on: {
            click: () => {
              if (phase.length > 0) return;
              hubPerform(app, { type: 'suspendIdea', ideaId: idea.id });
            },
          },
        }, '暂撤')));
    }
    box.append(card);
  }
  return box;
}

// ---------------------------------------------------------------------------
// 国政 · 税率

/** 只改变税率时的田赋预估（与国体页同一算法：在副本上改税率后走 computeEconomy）。 */
function landTaxAt(game, rate) {
  try {
    const draft = structuredClone(game);
    draft.polities[draft.playerId].taxRate = rate;
    return computeEconomy(draft).income.landTax;
  } catch {
    return null;
  }
}

function taxPanel(app) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  const phase = phaseReasons(game);
  const current = [0, 1, 2].includes(Number(player.taxRate)) ? Number(player.taxRate) : 1;
  const box = panelBox('decisions-tax');
  box.append(metaLine(`当前税率：${TAX_NAMES[current]}。下表为按当前国情、仅改变税率时的田赋预估。`));
  const list = h('div', { class: 'tax-options decisions-tax-options' });
  for (let rate = 0; rate < 3; rate += 1) {
    const inputId = `hub-tax-rate-${rate}`;
    const checked = rate === current;
    const tax = landTaxAt(game, rate);
    const taxText = tax === null ? '—' : `${num(tax, 1)} 金/季`;
    list.append(h('label', { class: `tax-option decisions-tax-option${checked ? ' is-chosen' : ''}`.trim(), htmlFor: inputId },
      h('input', {
        type: 'radio', id: inputId, name: 'hub-tax-rate', value: String(rate), checked, disabled: phase.length > 0,
        fkey: `hub-tax-${rate}`, 'aria-label': `${TAX_NAMES[rate]}，田赋预估 ${taxText}`,
        on: {
          change: (event) => {
            if (!event.target.checked) return;
            hubPerform(app, { type: 'setTaxRate', rate }, `税率改为${TAX_NAMES[rate]}。`);
          },
        },
      }),
      h('span', { class: 'tax-name', text: TAX_NAMES[rate] }),
      h('span', { class: 'tax-facts', text: `田赋倍率 ×${num(TAX_MULT[rate], 2)} · 田赋预估 ${taxText}${checked ? ' · 当前' : ''}` })));
  }
  box.append(list);
  box.append(metaLine('轻赋减轻民力而田赋减少；重敛增加田赋而伤民力。'));
  box.append(blockersBlock(phase, '本局已结束，不能改税：'));
  return box;
}

// ---------------------------------------------------------------------------
// 国政 · 兵员

function armyPanel(app, ui) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  const phase = phaseReasons(game);
  const troops = Number(player.troops) || 0;
  const min = RECRUIT_RULES.minUnits;
  const max = RECRUIT_RULES.maxUnits;
  const units = Number.isInteger(ui.units) && ui.units >= min && ui.units <= max ? ui.units : min;
  const box = panelBox('decisions-army');
  box.append(facts([
    ['现有兵员', `${num(troops)} 人（${num(troops / 1000, 1)} 千）`],
    ['府库', `${num(player.treasury, 1)} 金`],
    ['征募', `每千兵：费 ${num(RECRUIT_RULES.costPerThousand)} 金，抽丁 ${num(RECRUIT_RULES.popPerThousand, 2)} 万口；每次 ${min}–${max} 千`],
    ['遣散', `每千兵：丁壮归里 ${num(RECRUIT_RULES.popPerThousand, 2)} 万口，不返金；每次 ${min}–${max} 千`],
  ]));
  const options = [];
  for (let n = min; n <= max; n += 1) options.push(n);
  const unitsSelect = h('select', {
    id: 'hub-army-units', fkey: 'hub-army-units', 'aria-label': '每次千人数',
    on: {
      change: (event) => {
        const n = Number(event.target.value);
        ui.units = Number.isInteger(n) && n >= min && n <= max ? n : min;
        clearError(app);
        app.render();
      },
    },
  }, options.map((n) => h('option', { value: String(n), selected: n === units }, `${n} 千`)));
  box.append(h('div', { class: 'decisions-field' },
    h('label', { class: 'field-label', htmlFor: 'hub-army-units', text: '每次' }), unitsSelect));

  const cost = RECRUIT_RULES.costPerThousand * units;
  const popCost = RECRUIT_RULES.popPerThousand * units;
  const pop = playerPop(game);
  const recruitReasons = [...phase];
  if (Number(player.treasury) < cost) recruitReasons.push(`府库不足（需 ${num(cost)} 金）。`);
  if (pop < popCost + 4) recruitReasons.push('人口不足，无法再征。');
  const disbandReasons = [...phase];
  if (troops < units * 1000) disbandReasons.push('兵不足数。');
  box.append(blockersBlock(recruitReasons, '暂不能征募：'));
  box.append(blockersBlock(disbandReasons, '暂不能遣散：'));
  box.append(h('div', { class: 'form-row decisions-actions' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: recruitReasons.length > 0,
      fkey: 'hub-army-recruit', 'aria-label': `征募 ${units} 千兵（费 ${num(cost)} 金）`,
      on: {
        click: () => {
          if (recruitReasons.length > 0) return;
          hubPerform(app, { type: 'recruitTroops', units });
        },
      },
    }, '征募'),
    h('button', {
      class: 'btn', type: 'button', disabled: disbandReasons.length > 0,
      fkey: 'hub-army-disband', 'aria-label': `遣散 ${units} 千兵`,
      on: {
        click: () => {
          if (disbandReasons.length > 0) return;
          hubPerform(app, { type: 'disbandTroops', units });
        },
      },
    }, '遣散')));
  return box;
}

// ---------------------------------------------------------------------------
// 国政 · 名号

function namesPanel(app, ui) {
  const game = app.game;
  const player = getPlayerPolity(game) || {};
  const names = ui.names;
  const box = panelBox('decisions-names');

  // 改国号
  const polityInputId = 'hub-polity-name-input';
  const polityValue = typeof names.polityDraft === 'string' ? names.polityDraft : (player.name || '');
  const polityInput = h('input', {
    type: 'text', id: polityInputId, value: polityValue, maxlength: '16', autocomplete: 'off',
    fkey: 'hub-polity-name', 'aria-label': '国号新名',
    on: { input: (event) => { names.polityDraft = event.target.value; } },
  });
  box.append(h('section', { class: 'decisions-block', 'aria-label': '改国号' },
    subhead('改国号'),
    facts([['现国号', player.name || '—']]),
    h('form', {
      class: 'decisions-form',
      on: {
        submit: (event) => {
          event.preventDefault();
          names.polityDraft = polityInput.value;
          const result = hubPerform(app, { type: 'renamePolity', name: polityInput.value });
          if (result.ok) {
            delete names.polityDraft;
            app.render();
          }
        },
      },
    },
    h('label', { class: 'field-label', htmlFor: polityInputId, text: '新国号（不超过 16 字）' }),
    polityInput,
    h('button', { class: 'btn btn-small', type: 'submit', fkey: 'hub-rename-polity' }, '确认改名'))));

  // 改治下地名
  const regions = ownRegions(game);
  if (!regions.length) {
    box.append(h('section', { class: 'decisions-block', 'aria-label': '改治下地名' },
      subhead('改治下地名'),
      emptyLine('当前没有治下区域。')));
    return box;
  }
  const region = regions.find((item) => item.id === names.regionId) || regions[0];
  names.regionId = region.id;
  const regionSelectId = 'hub-region-target';
  const regionInputId = 'hub-region-name-input';
  const draft = typeof names.regionDrafts[region.id] === 'string' ? names.regionDrafts[region.id] : (region.name || '');
  const regionSelect = h('select', {
    id: regionSelectId, fkey: 'hub-region-target', 'aria-label': '治下区域',
    on: { change: (event) => { names.regionId = event.target.value; clearError(app); app.render(); } },
  }, regions.map((item) => h('option', { value: item.id, selected: item.id === region.id }, item.name || item.id)));
  const regionInput = h('input', {
    type: 'text', id: regionInputId, value: draft, maxlength: '16', autocomplete: 'off',
    fkey: 'hub-region-name', 'aria-label': '地名新名',
    on: { input: (event) => { names.regionDrafts[region.id] = event.target.value; } },
  });
  box.append(h('section', { class: 'decisions-block', 'aria-label': '改治下地名' },
    subhead('改治下地名'),
    h('div', { class: 'decisions-field' },
      h('label', { class: 'field-label', htmlFor: regionSelectId, text: '区域' }), regionSelect),
    h('form', {
      class: 'decisions-form',
      on: {
        submit: (event) => {
          event.preventDefault();
          names.regionDrafts[region.id] = regionInput.value;
          const result = hubPerform(app, { type: 'renameRegion', regionId: region.id, name: regionInput.value });
          if (result.ok) {
            delete names.regionDrafts[region.id];
            app.render();
          }
        },
      },
    },
    h('label', { class: 'field-label', htmlFor: regionInputId, text: '新地名（不超过 16 字）' }),
    regionInput,
    h('button', { class: 'btn btn-small', type: 'submit', fkey: 'hub-rename-region' }, '确认改名'))));
  return box;
}

// ---------------------------------------------------------------------------
// 导航与入口

const PANEL_RENDERERS = {
  investigate: investigatePanel,
  study: studyPanel,
  explore: explorePanel,
  envoy: envoyPanel,
  war: warPanel,
  colony: colonyPanel,
  integrate: integratePanel,
  projects: projectsPanel,
  standing: standingPanel,
  tax: taxPanel,
  army: armyPanel,
  names: namesPanel,
};

function switchPanel(app, panelId) {
  const isOverview = panelId === OVERVIEW_PANEL;
  if (!isOverview) {
    if (!findPanel(panelId)) return;
    // 只切到此刻可见的具体面板（隐藏的面板不提供入口）；总览任何时刻都可回。
    if (!getVisibleHubPanels(app.game).includes(panelId)) return;
  }
  if (app.modal && typeof app.modal === 'object' && app.modal.kind === 'hub') {
    app.modal.panel = isOverview ? OVERVIEW_PANEL : panelId;
    app.modal.error = null;
  }
  app.render();
}

function renderHead(title, game) {
  const player = getPlayerPolity(game) || {};
  return h('div', { class: 'decisions-head' },
    h('p', { class: 'decisions-title', text: title }),
    h('p', { class: 'decisions-stage', text: `现行国体：${formName(player.form)}` }));
}

/** 具体面板顶部的四组导航：先“总览”入口，再四组条目（只含此刻可见的面板）。 */
function renderNav(app, activeId, groups) {
  const nav = h('nav', { class: 'decisions-nav', 'aria-label': '决策面板' });
  const overviewCurrent = activeId === OVERVIEW_PANEL;
  nav.append(h('button', {
    class: `decisions-nav-btn decisions-nav-overview${overviewCurrent ? ' is-current' : ''}`.trim(),
    type: 'button',
    fkey: `hub-panel-${OVERVIEW_PANEL}`,
    'aria-current': overviewCurrent ? 'page' : null,
    on: { click: () => switchPanel(app, OVERVIEW_PANEL) },
  }, '总览'));
  for (const group of groups) {
    const items = group.panels.map((panel) => {
      const current = panel.id === activeId;
      return h('button', {
        class: `decisions-nav-btn${current ? ' is-current' : ''}`.trim(),
        type: 'button',
        fkey: `hub-panel-${panel.id}`,
        'aria-current': current ? 'page' : null,
        on: { click: () => switchPanel(app, panel.id) },
      }, panel.label);
    });
    nav.append(h('div', { class: 'decisions-nav-group', role: 'group', 'aria-label': group.label },
      h('span', { class: 'decisions-nav-label', text: group.label }),
      h('span', { class: 'decisions-nav-items' }, items)));
  }
  return nav;
}

/**
 * 总览：当前可用的四组面板并置、等权、不编号、不分先后。
 * 每项是进入该面板的按钮（hub-overview-{id}），总览本身不显示任何面板内容。
 */
function renderOverview(app, groups) {
  const grid = h('div', { class: 'decisions-overview', role: 'group', 'aria-label': '四组议事' });
  for (const group of groups) {
    const block = h('section', { class: 'decisions-overview-group', 'aria-label': group.label });
    block.append(h('h3', { class: 'decisions-overview-title', text: group.label }));
    block.append(h('ul', { class: 'decisions-overview-list' }, group.panels.map((panel) => h('li', {
      class: 'decisions-overview-item',
    }, h('button', {
      class: 'decisions-overview-btn',
      type: 'button',
      fkey: `hub-overview-${panel.id}`,
      'aria-label': `${group.label} · ${panel.label}`,
      on: { click: () => switchPanel(app, panel.id) },
    }, panel.label)))));
    grid.append(block);
  }
  return grid;
}

/**
 * “另有他议…”弹层正文。返回一个 DOM 节点。
 * - panelId 为空或 'overview' → 渲染总览（四组可用面板并置；不回落、不选具体面板）；
 * - 具体面板 → 顶部四组导航（含“总览”）+ 当前面板内容；传入隐藏/失效 id 回落到第一个可用面板；
 * - 一个可用面板都没有 → 只有一句「此刻没有旁的事要议。」，不显示导航。
 * 弹层外壳（标题、页脚、失败原因）由 overlays.js 负责；这里不渲染 modal.error。
 */
export function renderHubBody(app, panelId) {
  const game = app.game;
  const root = h('div', { class: 'decisions-hub' });
  // 只摊开此刻有事情可议的门类；整组无面板时连组带标题一并隐去。
  const visibleIds = new Set(getVisibleHubPanels(game));
  const groups = HUB_GROUPS
    .map((group) => ({ id: group.id, label: group.label, panels: group.panels.filter((panel) => visibleIds.has(panel.id)) }))
    .filter((group) => group.panels.length > 0);
  const available = groups.flatMap((group) => group.panels.map((panel) => ({
    id: panel.id, label: panel.label, groupLabel: group.label,
  })));
  if (!available.length) {
    root.setAttribute('data-panel', OVERVIEW_PANEL);
    root.append(renderHead('四组议事', game));
    root.append(h('p', { class: 'decisions-empty quiet', text: '此刻没有旁的事要议。' }));
    return root;
  }
  // 总览：空 / 'overview' 一律进全景，不回落具体面板。
  if (panelId === null || panelId === undefined || panelId === '' || panelId === OVERVIEW_PANEL) {
    root.setAttribute('data-panel', OVERVIEW_PANEL);
    root.append(renderHead('四组议事', game));
    root.append(renderOverview(app, groups));
    return root;
  }
  // 传入已隐藏/失效的具体面板 id 时，回落到当前可用的第一个面板（HUB_GROUPS 顺序）。
  const active = available.find((panel) => panel.id === panelId) || available[0];
  const activeId = active.id;
  root.setAttribute('data-panel', activeId);
  root.append(renderNav(app, activeId, groups));
  root.append(renderHead(`${active.groupLabel} · ${active.label}`, game));
  const ui = hubUi(app);
  let body;
  try {
    body = PANEL_RENDERERS[activeId](app, ui);
  } catch (error) {
    body = h('p', { class: 'decisions-empty quiet', role: 'alert', text: `无法读取此面板：${error?.message || error}` });
  }
  root.append(body);
  return root;
}
