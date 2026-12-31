import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, getPlayer } from '../src/systems/state.js';
import { applyAction } from '../src/systems/actions.js';
import { endTurn } from '../src/systems/turn.js';
import { computeModifiers, getCapacityUsed, getMaxCapacity } from '../src/systems/effects.js';
import { computeEconomy } from '../src/systems/economy.js';
import { ideaChecklist, playerCohesion, techStateLabel } from '../src/systems/selectors.js';
import { deserializeGame, serializeGame } from '../src/systems/save.js';
import { addMissingContent } from '../src/systems/save.js';
import { investigationGradeFor } from '../src/systems/org.js';
import { IDEA_MAP } from '../src/content/ideas.js';

function fresh(seed = 42) {
  return createInitialState({ seed });
}

function readyIdea(game, id, status = 'available') {
  const state = game.ideas[id];
  state.investigated = true;
  state.investigation = { grade: 3, gradeName: '详实', turn: game.turn };
  state.status = status;
}

function readyTech(game, id) {
  const state = game.techs[id];
  state.investigated = true;
  state.investigation = { grade: 3, gradeName: '详实', turn: game.turn };
}

function unlockAll(game) {
  game.unlocks.selections = ['hereditary', 'recommendation', 'exam', 'merit', 'sortition'];
  game.unlocks.structures = ['council', 'taskforce', 'bureaucracy', 'franchise'];
}

function runProject(game, projectId, maxTurns = 30) {
  let turns = 0;
  while (game.projects.some((p) => p.id === projectId) && turns < maxTurns && game.phase === 'playing') {
    endTurn(game);
    turns += 1;
  }
  return turns;
}

function runTurns(game, n) {
  for (let i = 0; i < n && game.phase === 'playing'; i += 1) endTurn(game);
}

test('同一政策：好组织比坏组织落实更好；坏组织更易走样', () => {
  function run(selection, structure) {
    const game = fresh(7);
    unlockAll(game);
    readyIdea(game, 'bianhu');
    const r = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection, structure });
    assert.equal(r.ok, true, r.error);
    const project = game.projects[0];
    const turns = runProject(game, project.id);
    const state = game.ideas.bianhu;
    return { turns, status: state.status, score: state.score, deviation: state.deviation, quality: state.quality, org: state.org };
  }
  const good = run('exam', 'council');
  const bad = run('hereditary', 'franchise');
  assert.equal(good.status, 'active');
  assert.equal(bad.status, 'astray');
  assert.ok(good.score - bad.score > 30, `落实分差距应显著：好 ${good.score}，坏 ${bad.score}`);
  assert.ok(bad.deviation > good.deviation + 15, '坏组织应产生显著更高偏差');
  assert.ok(bad.turns <= good.turns, '坏组织（包干）不应比好组织更慢');
});

test('政策未完成前不生效，完成后才占常设官署并产出效果', () => {
  const game = fresh(11);
  readyIdea(game, 'bianhu');
  const before = computeModifiers(game).taxBonus;
  const r = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' });
  assert.equal(r.ok, true, r.error);
  assert.equal(game.ideas.bianhu.status, 'enacting');
  assert.equal(computeModifiers(game).taxBonus, before, '施行中尚无制度效果');
  assert.equal(getCapacityUsed(game), 1);
  const projectId = game.projects[0].id;
  runProject(game, projectId);
  assert.equal(game.ideas.bianhu.status, 'active');
  assert.ok(computeModifiers(game).taxBonus > before + 0.06);
  assert.equal(getCapacityUsed(game), 1, '在行政策仍占一个官署');
  assert.ok(getMaxCapacity(game) >= 4);
});

test('技术三阶段：研习无加成，转化只有部分效果，推广才出现技术红利', () => {
  const game = fresh(23);
  unlockAll(game);
  readyTech(game, 'lunzuo');
  game.polities.heqi.knowledge = 20;
  assert.equal(computeModifiers(game).foodBonus, 0);
  const study = applyAction(game, { type: 'studyTech', techId: 'lunzuo' });
  assert.equal(study.ok, true, study.error);
  assert.equal(computeModifiers(game).foodBonus, 0, '研习原理不应立即给粮产加成');
  assert.equal(computeEconomy(game).income.techRevenue, 0);
  const c = applyAction(game, { type: 'startConversion', techId: 'lunzuo', selection: 'exam', structure: 'taskforce' });
  assert.equal(c.ok, true, c.error);
  const convertProject = c.ok ? game.projects.find((p) => p.kind === 'convert') : null;
  runProject(game, convertProject.id);
  assert.equal(game.techs.lunzuo.conversion.status, 'done');
  assert.equal(game.techs.lunzuo.diffusion.status, 'none');
  assert.ok(computeModifiers(game).foodBonus > 0, '技术应给部分粮产效果');
  assert.equal(computeEconomy(game).income.techRevenue, 0, '未推广前不应有技术红利');
  const d = applyAction(game, { type: 'startDiffusion', techId: 'lunzuo', selection: 'exam', structure: 'bureaucracy' });
  assert.equal(d.ok, true, d.error);
  const diffuseProject = game.projects.find((p) => p.kind === 'diffuse');
  const modsBefore = computeModifiers(game).foodBonus;
  runProject(game, diffuseProject.id);
  assert.equal(game.techs.lunzuo.diffusion.status, 'done');
  assert.ok(computeModifiers(game).foodBonus > modsBefore, '推广应带来完整效果');
  assert.ok(computeEconomy(game).income.techRevenue > 0, '推广后才出现技术红利');
  assert.equal(getCapacityUsed(game), 0, '推广完成后项目官署释放');
});

test('调查：一次派遣扣 8 金、两季回朝、同一目标不可重复、多目标可并行；等级只看制度加成', () => {
  const game = fresh(31);
  assert.equal(applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' }).ok, false);
  assert.equal(applyAction(game, { type: 'studyTech', techId: 'lunzuo' }).ok, false);
  const treasuryBefore = game.polities.heqi.treasury;
  const first = applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' });
  assert.equal(first.ok, true, first.error);
  assert.match(first.message, /已遣人查考/);
  assert.equal(game.polities.heqi.treasury, treasuryBefore - 8);
  assert.equal('team' in game, false, '新局不再有 team');
  const mission = game.missions.find((m) => m.type === 'investigate' && m.targetId === 'bianhu');
  assert.ok(mission);
  assert.equal(mission.targetType, 'idea');
  assert.equal(mission.turnsLeft, 2);
  assert.equal(mission.totalTurns, 2);
  assert.equal(mission.cost, 8);
  assert.equal(mission.name, '调查');
  assert.equal('memberId' in mission, false, '任务不再带人物字段');
  // 同一目标不能重复调查；不同目标可同时调查（不再占人）。
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' }).ok, false);
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'tech', targetId: 'lunzuo' }).ok, true);
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'kaoke' }).ok, true);
  assert.equal(game.missions.length, 3, '多个目标可并行调查');
  // 旧 payload 多传 memberId：忽略、不报错。
  const legacyCall = applyAction(game, { type: 'startInvestigation', memberId: 'wenshuo', targetType: 'idea', targetId: 'shoutian' });
  assert.equal(legacyCall.ok, true, legacyCall.error);
  assert.equal(game.missions.length, 4);
  assert.equal(game.missions.some((m) => 'memberId' in m), false);
  endTurn(game);
  assert.equal(game.ideas.bianhu.investigated, false);
  endTurn(game);
  assert.equal(game.ideas.bianhu.investigated, true);
  assert.equal(game.ideas.bianhu.status, 'available');
  assert.equal(game.ideas.bianhu.investigation.grade, 2, '无制度调查加成时评“可用”');
  assert.equal(game.ideas.bianhu.investigation.gradeName, '可用');
  assert.equal(game.ideas.bianhu.investigation.turn, 2);
  assert.equal('memberId' in game.ideas.bianhu.investigation, false, '调查档案不再写人名');
  assert.equal('memberName' in game.ideas.bianhu.investigation, false);
  assert.equal(game.techs.lunzuo.investigated, true);
  assert.equal(game.ideas.kaoke.investigated, true);
  assert.equal(game.ideas.shoutian.investigated, true);
  assert.equal(game.missions.length, 0, '四个并行调查两季后全部回朝');
  const k = game.polities.heqi.knowledge;
  assert.ok(k >= 6);

  // 制度调查加成达到 0.2：档案评“详实”（不再存在人物专长）。
  const g2 = fresh(32);
  assert.equal(investigationGradeFor(g2, IDEA_MAP.bianhu), 2, '初始制度无加成');
  g2.ideas.xueguan.status = 'active';
  g2.ideas.xueguan.score = 100;
  g2.ideas.xueguan.quality = 100;
  assert.ok(computeModifiers(g2).investigationBonus >= 0.2);
  assert.equal(investigationGradeFor(g2, IDEA_MAP.bianhu), 3, '学馆在行使调查加成达到 0.2');
  assert.equal(investigationGradeFor(g2, { tags: ['law', 'learning'] }, IDEA_MAP.bianhu), 3, '旧三参调用仍按制度定级，不看人物专长');
  assert.equal(investigationGradeFor(g2, null), 2, '节点缺失返回 2，不崩');
  assert.equal(investigationGradeFor(g2, { tags: ['law'] }, null), 2, '旧三参但节点缺失也返回 2');
  assert.equal(applyAction(g2, { type: 'startInvestigation', targetType: 'tech', targetId: 'lunzuo' }).ok, true);
  endTurn(g2); endTurn(g2);
  assert.equal(g2.techs.lunzuo.investigation.grade, 3, '制度调查加成 ≥ 0.2 时评“详实”');
  assert.equal(g2.techs.lunzuo.investigation.gradeName, '详实');
  assert.equal('memberId' in g2.techs.lunzuo.investigation, false);
  // 已有档案的目标不能再查；在途期间也不能重复派。
  assert.equal(applyAction(g2, { type: 'startInvestigation', targetType: 'tech', targetId: 'lunzuo' }).ok, false);
});

test('治理容量限制在办与常设官署数量', () => {
  const game = fresh(19);
  // 人工占满三个官署名额
  for (let i = 0; i < 3; i += 1) {
    game.projects.push({ id: `dummy${i}`, kind: 'war', targetId: 'x', name: '占位', org: { selection: 'hereditary', structure: 'council' }, status: 'active', progress: 0, costPerTurn: 0, qualityTarget: 50, deviationTarget: 20, ratePerTurn: 0, meta: {} });
  }
  readyIdea(game, 'bianhu');
  const blocked = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' });
  assert.equal(blocked.ok, false);
  assert.match(blocked.error, /治理容量/);
  game.projects.pop();
  const ok = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' });
  assert.equal(ok.ok, true, ok.error);
});

test('未解锁的选拔/架构不能使用；解锁后可用', () => {
  const game = fresh(37);
  readyIdea(game, 'bianhu');
  const blocked = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'exam', structure: 'council' });
  assert.equal(blocked.ok, false);
  assert.match(blocked.error, /尚未解锁/);
  game.unlocks.selections.push('exam');
  const ok = applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'exam', structure: 'council' });
  assert.equal(ok.ok, true, ok.error);
});

test('暂撤释放容量、中止重议与原状态恢复', () => {
  const game = fresh(41);
  readyIdea(game, 'bianhu');
  assert.equal(applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' }).ok, true);
  const projectId = game.projects[0].id;
  runProject(game, projectId);
  assert.equal(game.ideas.bianhu.status, 'active');
  assert.equal(getCapacityUsed(game), 1);
  const activeMods = computeModifiers(game).taxBonus;
  assert.equal(applyAction(game, { type: 'suspendIdea', ideaId: 'bianhu' }).ok, true);
  assert.equal(game.ideas.bianhu.status, 'suspended');
  assert.equal(getCapacityUsed(game), 0);
  assert.ok(computeModifiers(game).taxBonus < activeMods, '暂撤后不应再有该政策加成');
  const redo = applyAction(game, { type: 'redoIdea', ideaId: 'bianhu', selection: 'exam', structure: 'council' });
  assert.equal(redo.ok, false, '考试未解锁时不能重议');
  game.unlocks.selections.push('exam');
  const redo2 = applyAction(game, { type: 'redoIdea', ideaId: 'bianhu', selection: 'exam', structure: 'council' });
  assert.equal(redo2.ok, true, redo2.error);
  const redoId = game.projects.find((p) => p.kind === 'policy').id;
  assert.equal(getCapacityUsed(game), 1);
  assert.equal(applyAction(game, { type: 'abortProject', projectId: redoId }).ok, true);
  assert.equal(game.ideas.bianhu.status, 'suspended', '中止重议后回到暂撤状态');
  assert.equal(game.projects.length, 0);
});

test('存档往返与新增内容自动补齐', () => {
  const game = fresh(43);
  readyIdea(game, 'bianhu');
  applyAction(game, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' });
  endTurn(game);
  const text = serializeGame(game);
  const loaded = deserializeGame(text);
  assert.equal(loaded.turn, game.turn);
  assert.equal(loaded.polities.heqi.treasury, game.polities.heqi.treasury);
  assert.equal(loaded.ideas.bianhu.status, 'enacting');
  assert.equal(loaded.projects.length, game.projects.length);
  assert.equal(loaded.rngState, game.rngState);
  const legacy = JSON.parse(text);
  delete legacy.ideas.bianhu;
  delete legacy.techs.lunzuo;
  delete legacy.regions.dongxi;
  const migrated = deserializeGame(JSON.stringify(legacy));
  assert.equal(migrated.ideas.bianhu.status, 'locked');
  assert.equal(migrated.techs.lunzuo.studied, false);
  assert.equal(migrated.regions.dongxi.frontier, true);
  assert.equal('team' in loaded, false);
  assert.equal('team' in migrated, false);
});

test('状态序列化不出现 NaN/Infinity', () => {
  const game = fresh(47);
  endTurn(game);
  const json = serializeGame(game);
  assert.equal(/NaN|Infinity/.test(json), false);
});
