import { clamp, round1, round2 } from '../core/util.js';
import { computeModifiers, getPlayerPolity } from './effects.js';
import { computeEconomy } from './economy.js';
import { createReport } from './report.js';
import { advanceDate, addLog, addStat } from './state.js';
import { FACTION_KEYS, FACTION_NAMES, playerCohesion } from './selectors.js';
import { shiftFaction, changeLegitimacy, applyFactionShifts } from './social.js';
import { resolveMissions } from './missions.js';
import { resolveWars } from './war.js';
import { runAiPhase } from './ai.js';
import { runEvents } from './events.js';
import { completeProject, PROJECT_KIND_REGISTRY } from './projects.js';
import { makeDefeatEnding } from './ending.js';
import { regionsOf } from './world.js';

/**
 * 回合流水线。新玩法（如“外交会盟”“宗教会议”“财政预算案”）可注册为新步骤，
 * 不必改动 endTurn。order 越小越先执行；同名步骤会替换，便于扩展或覆盖。
 */
export const TURN_PIPELINE = [];

export function registerTurnStep(name, order, run) {
  if (typeof run !== 'function') throw new Error(`回合步骤必须是函数：${name}`);
  const existing = TURN_PIPELINE.findIndex((s) => s.name === name);
  const step = { name, order, run };
  if (existing >= 0) TURN_PIPELINE[existing] = step;
  else TURN_PIPELINE.push(step);
  TURN_PIPELINE.sort((a, b) => a.order - b.order);
  return TURN_PIPELINE;
}

function fmt(value, digits = 0) {
  return Number(value).toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// 10 遣人任务回朝（调查/访求/出使；先回朝，才能在本季奏报及后续条件中使用成果）
registerTurnStep('missions', 10, (game, ctx) => resolveMissions(game, ctx.report));

// 20 财政、粮秣与学识：统一在此收支；在办项目成本也含在内，项目步只推进进度
registerTurnStep('economy', 20, (game, ctx) => {
  const report = ctx.report;
  const player = getPlayerPolity(game);
  const economy = computeEconomy(game);
  ctx.economy = economy;
  const beforeTreasury = player.treasury;
  player.treasury = round1(player.treasury + economy.income.total - economy.expenses.total);
  const beforeGrain = player.grain;
  player.grain = Math.max(0, round1(economy.grain.afterClamped));
  const knowledgeGain = Math.max(0, 1 + (economy.mods.knowledgeFlat || 0));
  player.knowledge = round1(player.knowledge + knowledgeGain);
  ctx.famine = economy.grain.famine || 0;
  ctx.insolvent = false;

  report.line(
    'treasury',
    `岁入 ${fmt(economy.income.total, 1)} 金：田赋 ${fmt(economy.income.landTax, 1)}、商贸 ${fmt(economy.income.trade, 1)}、技术红利 ${fmt(economy.income.techRevenue, 1)}；`
    + `岁出 ${fmt(economy.expenses.total, 1)} 金：朝廷常费 ${fmt(economy.expenses.courtBase, 1)}、在行官署 ${fmt(economy.expenses.standingOrgs, 1)}、在办项目 ${fmt(economy.expenses.projects, 1)}、军饷 ${fmt(economy.expenses.army, 1)}。`,
  );
  report.line('treasury', `府库 ${fmt(beforeTreasury, 1)} → ${fmt(Math.max(0, player.treasury), 1)} 金（若按账面净额 ${economy.net >= 0 ? '+' : '−'}${fmt(Math.abs(economy.net), 1)}）。`);
  if (player.treasury < 0) {
    const short = -player.treasury;
    player.treasury = 0;
    ctx.insolvent = true;
    changeLegitimacy(game, game.playerId, -3);
    const parts = applyFactionShifts(game, game.playerId, { commoners: -1, military: -1 }, 1);
    report.line('treasury', `府库亏空 ${fmt(short, 1)} 金，俸饷拖欠，合法性 −3；${parts.length ? `派系：${parts.join('，')}。` : ''}`);
  }
  const grain = economy.grain;
  const grainDelta = player.grain - beforeGrain;
  report.line(
    'treasury',
    `粮产 ${fmt(grain.production, 1)} 石，口粮与军粮 ${fmt(grain.consumption, 1)} 石，仓廪 ${fmt(beforeGrain, 1)} → ${fmt(player.grain, 1)} 石（${grainDelta >= 0 ? '+' : '−'}${fmt(Math.abs(grainDelta), 1)}）。`,
  );
  if (grain.famine > 0.01) {
    report.line('treasury', `仓廪不足，缺粮 ${fmt(grain.famine, 1)} 石；${grain.relief > 0 ? `常平之政救补 ${fmt(grain.relief, 1)} 石，` : ''}饥荒将伤民力与人心。`);
  }
  report.line('treasury', `本季得学识 +${fmt(knowledgeGain, 1)}（现有 ${fmt(player.knowledge, 1)}）。`);
});

// 30 官署推进：只推进进度与质量、偏差，不重复扣费；完成即调用项目类型注册的处理器
registerTurnStep('projects', 30, (game, ctx) => {
  const report = ctx.report;
  const snapshot = [...game.projects];
  const doneIds = new Set();
  for (const project of snapshot) {
    if (project.status !== 'active') continue;
    const handler = PROJECT_KIND_REGISTRY.get(project.kind);
    if (!handler) throw new Error(`项目类型未注册：${project.kind}`);
    if (handler.openEnded || project.kind === 'war') continue;
    const before = project.progress;
    project.progress = round1(Math.min(100, project.progress + (project.ratePerTurn || 0)));
    project.quality = round1(project.quality + (project.qualityTarget - project.quality) * 0.25);
    project.deviation = round1(project.deviation + (project.deviationTarget - project.deviation) * 0.25);
    project.history = [...(project.history || []), {
      turn: game.turn, season: game.season, progress: project.progress, quality: project.quality, deviation: project.deviation,
    }].slice(-24);
    report.line(
      'projects',
      `【${project.name}】进度 ${fmt(before, 1)}% → ${fmt(project.progress, 1)}%，质量 ${fmt(project.quality, 1)}，偏差 ${fmt(project.deviation, 1)}（${project.progress >= 100 ? '本季告成' : '在办'}）。`,
    );
    if (project.progress >= 100) {
      completeProject(game, project, report);
      doneIds.add(project.id);
    }
  }
  if (doneIds.size > 0) game.projects = game.projects.filter((p) => !doneIds.has(p.id));
});

// 40 战事
registerTurnStep('wars', 40, (game, ctx) => resolveWars(game, ctx.report));

// 50 人心、地方与人口
registerTurnStep('society', 50, (game, ctx) => {
  const report = ctx.report;
  const player = getPlayerPolity(game);
  const mods = ctx.economy.mods;
  const famine = ctx.famine || 0;
  const rate = player.taxRate ?? 1;
  const owned = regionsOf(game, game.playerId);

  // 派系：先缓慢回归中位，再受税制、战事与饥荒影响。
  for (const key of FACTION_KEYS) {
    shiftFaction(game, game.playerId, key, (50 - (player.factions[key] ?? 50)) * 0.012);
  }
  if (rate === 0) shiftFaction(game, game.playerId, 'commoners', 0.5);
  if (rate === 2) shiftFaction(game, game.playerId, 'commoners', -0.8);
  const activeWars = game.wars.filter((w) => w.status === 'active'
    && (w.attackerId === game.playerId || w.defenderId === game.playerId));
  for (const _ of activeWars) {
    shiftFaction(game, game.playerId, 'military', 0.2);
    shiftFaction(game, game.playerId, 'commoners', -0.12);
  }
  if (mods.legitimacyPerTurn) changeLegitimacy(game, game.playerId, mods.legitimacyPerTurn);

  let famineOrder = 0;
  if (famine > 0.05) {
    addStat(game, 'famineQuarters', 1);
    const legLoss = Math.min(4, 0.5 + famine / 25);
    changeLegitimacy(game, game.playerId, -legLoss);
    applyFactionShifts(game, game.playerId, { commoners: -Math.min(2, 0.3 + famine / 30) }, 1);
    famineOrder = Math.min(8, Math.round(famine / 12) + 1);
    report.line('society', `饥荒：缺粮 ${fmt(famine, 1)} 石，合法性 −${fmt(legLoss, 1)}，民心动摇。`, { important: true });
  }

  const taxOrder = rate === 2 ? -3 : rate === 0 ? 2 : 0;
  const popBefore = owned.reduce((sum, r) => sum + r.pop, 0);
  const rebellionsStarted = [];
  const rebellionsEnded = [];
  for (const region of owned) {
    const targetOrder = 56 + (region.belonging - 50) * 0.28 + (mods.orderBonus || 0) + taxOrder
      - (activeWars.length > 0 ? 1 : 0) - (region.autonomy > 55 ? 2 : 0) - (region.rebellion ? 8 : 0) - famineOrder;
    region.order = clamp(round1(region.order + (targetOrder - region.order) * 0.08), 0, 100);
    const targetBelonging = Math.max(58, region.belonging) + (mods.belongingBonus || 0)
      - (region.rebellion ? 20 : 0) - (player.form === 'stratocracy' ? 2 : 0);
    region.belonging = clamp(round1(region.belonging + (targetBelonging - region.belonging) * 0.04), 0, 100);
    if (!region.rebellion && region.order >= 55) region.development = clamp(round1(region.development + 0.1), 0, 100);
    if (region.rebellion) region.development = clamp(round1(region.development - 0.1), 0, 100);
    let growth = 0.0035 * (1 + (mods.growthBonus || 0)) * (0.6 + region.order / 200);
    if (famine > 0.05) growth -= Math.min(0.012, 0.003 + famine / 300);
    if (region.rebellion) growth -= 0.003;
    if (region.order < 25) growth -= 0.002;
    region.pop = Math.max(0.3, round2(region.pop * (1 + growth)));

    if (region.order < 20) {
      region.rebellionTurns = (region.rebellionTurns || 0) + 1;
      if (region.rebellionTurns >= 2 && !region.rebellion) {
        region.rebellion = true;
        rebellionsStarted.push(region.name);
      }
    }
    if (region.rebellion && region.order >= 35) {
      region.rebellion = false;
      region.rebellionTurns = 0;
      rebellionsEnded.push(region.name);
    }
  }
  const popAfter = owned.reduce((sum, r) => sum + r.pop, 0);
  const avgOrder = owned.length ? owned.reduce((sum, r) => sum + r.order * r.pop, 0) / Math.max(0.1, popAfter) : 0;
  const avgBelong = owned.length ? owned.reduce((sum, r) => sum + r.belonging * r.pop, 0) / Math.max(0.1, popAfter) : 0;
  report.line('society', `地方：加权秩序 ${fmt(avgOrder, 1)}，加权归附 ${fmt(avgBelong, 1)}；人口 ${fmt(popBefore, 2)} 万 → ${fmt(popAfter, 2)} 万。`);
  report.line('society', `人心：凝聚力 ${fmt(playerCohesion(game), 1)}；合法性 ${fmt(player.legitimacy, 1)}。诸派 ${FACTION_KEYS.map((k) => `${FACTION_NAMES[k]} ${Math.round(player.factions[k])}`).join('、')}。`);
  for (const name of rebellionsStarted) {
    const text = `${name}民变蜂起，公开叛乱：赋役不通，秩序崩坏。`;
    addLog(game, '地方', `${name}民变`, text);
    report.line('society', text, { important: true });
  }
  for (const name of rebellionsEnded) {
    const text = `${name}秩序渐复，公开叛乱平息。`;
    addLog(game, '地方', `${name}乱平`, text);
    report.line('society', text, { important: true });
  }
});

// 60 AI 行动
registerTurnStep('ai', 60, (game, ctx) => runAiPhase(game, ctx.report));

// 70 随机/阈值事件
registerTurnStep('events', 70, (game, ctx) => runEvents(game, ctx));

// 80 失败检查。统一终局由玩家在“天下”页主动宣告，不会自动触发。
registerTurnStep('endingCheck', 80, (game, ctx) => {
  if (game.phase !== 'playing') return;
  const player = getPlayerPolity(game);
  let reason = null;
  if (regionsOf(game, game.playerId).length === 0) reason = 'lost_all_regions';
  else {
    const cohesion = playerCohesion(game);
    if (player.legitimacy < 15 && cohesion < 20) player.collapseTurns = (player.collapseTurns || 0) + 1;
    else player.collapseTurns = 0;
    if (player.collapseTurns >= 2) reason = 'collapse';
  }
  if (reason) {
    const ending = makeDefeatEnding(game, reason);
    game.ending = ending;
    game.phase = 'ended';
    addLog(game, '朝堂', `国亡·${ending.title}`, ending.paragraphs.join(' '));
    ctx.report.line('events', `本局终了：${ending.title}。${ending.paragraphs[0]}`, { important: true });
  }
});

export function endTurn(game) {
  if (game.phase !== 'playing') return { ok: false, error: '本局已经结束。' };
  const report = createReport(game);
  const ctx = { report, economy: null };
  for (const step of TURN_PIPELINE) {
    step.run(game, ctx);
  }
  game.lastReport = report;
  if (game.phase === 'playing') advanceDate(game);
  return { ok: true, report };
}
