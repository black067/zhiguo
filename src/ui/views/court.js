// 朝堂：在办项目、幕僚任务、战事、最近奏报、在行制度、本局统计、天下混一条件的事实总览。

import { h } from '../dom.js';
import { badge, emptyText, facts, missionTargetName, panel, viewHead } from '../parts.js';
import { memberName } from '../blocks.js';
import { kindName, num, round1, statLabel, dateText } from '../format.js';
import { MISSION_DEFS } from '../../systems/diplomacy.js';
import { WAR_AIM_LABELS, activeWarsFor, opponentOf } from '../../systems/war.js';
import { IDEA_MAP } from '../../content/ideas.js';
import { TECHS } from '../../content/techs.js';
import { describeSelectionStructure } from '../../systems/effects.js';
import { canDeclareEnding, getEndingBlockers } from '../../systems/selectors.js';

function projectsPanel(app) {
  const game = app.game;
  const projects = (game.projects || []).filter((project) => project.status === 'active');
  const box = panel('在办项目', {
    extra: h('button', {
      class: 'btn btn-small btn-quiet', type: 'button', fkey: 'court-to-office',
      on: { click: () => app.go('office') },
    }, '前往执务'),
  });
  if (!projects.length) {
    box.append(emptyText('暂无在办项目。'));
    return box;
  }
  const list = h('ul', { class: 'entry-list' });
  for (const project of projects) {
    const isWar = project.kind === 'war';
    const meta = [];
    if (isWar) meta.push('进度：无固定进度（征伐官署以质量与偏差影响战局）');
    else meta.push(`进度 ${num(project.progress, 1)}%`);
    meta.push(`质量 ${num(project.quality, 1)}${project.qualityTarget !== undefined ? `（目标 ${num(project.qualityTarget, 1)}）` : ''}`);
    meta.push(`偏差 ${num(project.deviation, 1)}${project.deviationTarget !== undefined ? `（目标 ${num(project.deviationTarget, 1)}）` : ''}`);
    meta.push(`每季费用 ${num(project.costPerTurn)} 金`);
    meta.push(`主持官署 ${describeSelectionStructure(project.org)}`);
    list.append(h('li', { class: 'entry' },
      h('div', { class: 'entry-head' },
        h('span', { class: 'entry-name', text: project.name || '—' }),
        badge(kindName(project.kind), 'quiet')),
      h('p', { class: 'entry-meta', text: meta.join(' · ') })));
  }
  box.append(list);
  return box;
}

function missionsPanel(app) {
  const game = app.game;
  const missions = Array.isArray(game.missions) ? game.missions : [];
  const box = panel('幕僚任务');
  if (!missions.length) {
    box.append(emptyText('暂无进行中的幕僚任务。'));
    return box;
  }
  box.append(h('ul', { class: 'entry-list' }, missions.map((mission) => h('li', { class: 'entry' },
    h('div', { class: 'entry-head' },
      h('span', { class: 'entry-name', text: `${memberName(mission.memberId)} · ${MISSION_DEFS[mission.type]?.name || mission.name || mission.type || '任务'}` }),
      badge(`余 ${num(mission.turnsLeft)} 季`, 'quiet')),
    h('p', { class: 'entry-meta', text: `目标：${missionTargetName(game, mission)} · 共 ${num(mission.totalTurns)} 季 · 已付 ${num(mission.cost)} 金` })))));
  return box;
}

function warsPanel(app) {
  const game = app.game;
  const wars = activeWarsFor(game, game.playerId);
  const box = panel('当前战事');
  if (!wars.length) {
    box.append(emptyText('暂无进行中的战事。'));
    return box;
  }
  box.append(h('ul', { class: 'entry-list' }, wars.map((war) => {
    const enemy = opponentOf(game, war);
    return h('li', { class: 'entry' },
      h('div', { class: 'entry-head' },
        h('span', { class: 'entry-name', text: `对${enemy?.name || '未知之邦'}的战事` }),
        badge(war.playerIsAttacker ? '我方兴兵' : '我方应战', 'quiet')),
      h('p', { class: 'entry-meta', text: `当前目标 ${WAR_AIM_LABELS[war.aim] || war.aim || '未定'} · 战果 ${num(war.playerScore, 1)} · 回合 ${num(war.rounds)} · 疲惫 我 ${num(round1(war.playerExhaustion), 1)} / 彼 ${num(round1(war.enemyExhaustion), 1)}` }));
  })));
  return box;
}

function reportPanel(app) {
  const report = app.game.lastReport;
  const box = panel('最近奏报');
  if (!report) {
    box.append(emptyText('暂无奏报。'));
    return box;
  }
  box.append(h('div', { class: 'form-row' },
    h('span', { class: 'entry-meta', text: `奏报日期：${report.date?.label || '—'}` }),
    h('button', {
      class: 'btn btn-small', type: 'button', fkey: 'court-open-report',
      on: { click: () => app.openReport() },
    }, '查看最近奏报')));
  return box;
}

function standingPanel(app) {
  const game = app.game;
  const box = panel('在行制度与已成技术');
  const rows = [];
  for (const idea of Object.values(IDEA_MAP)) {
    const state = game.ideas?.[idea.id];
    if (state && (state.status === 'active' || state.status === 'astray')) {
      rows.push(h('li', null,
        h('span', { class: 'entry-name', text: idea.name }),
        ' ',
        badge(state.status === 'active' ? '在行' : '走样', state.status === 'active' ? 'ink' : 'accent'),
        h('span', { class: 'entry-meta', text: ` 落实分 ${num(state.score, 1)} · 常设维护 ${num(state.standingCost, 1)} 金/季` })));
    }
  }
  for (const tech of TECHS) {
    const state = game.techs?.[tech.id];
    if (!state) continue;
    if (state.conversion?.status === 'done') {
      rows.push(h('li', null,
        h('span', { class: 'entry-name', text: tech.name }),
        ' ',
        badge('已成技术', 'ink'),
        h('span', { class: 'entry-meta', text: ` 转化落实分 ${num(state.conversion.score, 1)}` })));
    }
    if (state.diffusion?.status === 'done') {
      rows.push(h('li', null,
        h('span', { class: 'entry-name', text: tech.name }),
        ' ',
        badge('已推广', 'ink'),
        h('span', { class: 'entry-meta', text: ` 推广落实分 ${num(state.diffusion.score, 1)}` })));
    }
  }
  if (!rows.length) box.append(emptyText('暂无在行制度或已成技术。'));
  else box.append(h('ul', { class: 'plain-list' }, rows));
  return box;
}

function statsPanel(app) {
  const game = app.game;
  const stats = game.stats && typeof game.stats === 'object' ? game.stats : {};
  const box = panel('本局统计');
  const entries = Object.entries(stats);
  if (!entries.length) {
    box.append(emptyText('暂无统计。'));
    return box;
  }
  box.append(facts(entries.map(([key, value]) => {
    const n = Number(value);
    const digits = Number.isFinite(n) && !Number.isInteger(n) ? 1 : 0;
    return [statLabel(key), num(value, digits)];
  })));
  return box;
}

function endingPanel(app) {
  const game = app.game;
  const box = panel('天下混一');
  if (game.phase === 'ended') {
    box.append(h('div', { class: 'form-row' },
      h('span', { class: 'entry-meta', text: '本局已终。' }),
      h('button', {
        class: 'btn btn-small', type: 'button', fkey: 'court-show-ending',
        on: { click: () => app.showEnding() },
      }, '查看终局评定')));
    return box;
  }
  let blockers = [];
  let ready = false;
  try {
    blockers = getEndingBlockers(game) || [];
    ready = canDeclareEnding(game);
  } catch (error) {
    box.append(emptyText(`无法读取终局条件：${error?.message || error}`));
    return box;
  }
  box.append(h('p', { class: 'entry-meta', text: `日期：${dateText(game)}` }));
  if (blockers.length) {
    box.append(h('p', { class: 'entry-meta', text: `尚未满足的条件（${blockers.length} 项）：` }));
    box.append(h('ul', { class: 'plain-list' }, blockers.map((item) => h('li', { text: item }))));
  } else {
    box.append(h('p', { class: 'entry-meta', text: '条件已备。' }));
  }
  box.append(h('div', { class: 'form-row' },
    h('button', {
      class: 'btn btn-primary', type: 'button', disabled: !ready, fkey: 'court-declare-ending',
      on: {
        click: () => {
          if (!ready) return;
          app.openConfirm({
            title: '宣告天下混一',
            body: '将依当前国情生成终局评定并结束本局。存档保留，仍可查看国史。',
            confirmLabel: '宣告',
            onConfirm: () => app.perform({ type: 'declareEnding' }),
          });
        },
      },
    }, '宣告天下混一')));
  return box;
}

export function renderCourt(app) {
  const root = h('div', { class: 'view view-court' });
  root.append(viewHead('朝堂', '在办项目、幕僚任务、战事、最近奏报与本局统计。'));
  root.append(h('div', { class: 'grid-2' },
    projectsPanel(app),
    missionsPanel(app),
    warsPanel(app),
    reportPanel(app),
    standingPanel(app),
    statsPanel(app)));
  root.append(endingPanel(app));
  return root;
}
