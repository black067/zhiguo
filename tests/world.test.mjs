import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState } from '../src/systems/state.js';
import { applyAction } from '../src/systems/actions.js';
import { endTurn } from '../src/systems/turn.js';
import { canDeclareEnding } from '../src/systems/selectors.js';
import { getMaxCapacity } from '../src/systems/effects.js';
import { checkPeaceTerms } from '../src/systems/war.js';
import { serializeGame } from '../src/systems/save.js';

function fresh(seed = 100) {
  return createInitialState({ seed });
}

function setRelation(game, a, b, value) {
  game.relations[a][b] = value;
  game.relations[b][a] = value;
}

function runTurns(game, n) {
  for (let i = 0; i < n && game.phase === 'playing'; i += 1) endTurn(game);
}

function runProject(game, projectId, maxTurns = 30) {
  let turns = 0;
  while (game.projects.some((p) => p.id === projectId) && turns < maxTurns && game.phase === 'playing') {
    endTurn(game);
    turns += 1;
  }
  return turns;
}

function makePlayerStrong(game) {
  game.polities.heqi.troops = 20000;
  game.polities.heqi.treasury = 2000;
  game.polities.heqi.grain = 600;
}

// 模拟一个已有制度与技术积累的河岐：内附/议盟不再只靠送礼。
function addStatecraft(game) {
  for (const id of ['bianhu', 'kaoke', 'junxian', 'shoutian', 'xueguan', 'keju']) {
    const st = game.ideas[id];
    if (!st) continue;
    st.investigated = true;
    st.status = 'active';
    st.score = 85;
    st.quality = 85;
    st.deviation = 10;
    st.org = { selection: 'exam', structure: 'bureaucracy' };
    st.standingCost = 10;
    st.completedTurn = 1;
    st.firstCompletionDone = true;
    st.everActive = true;
    st.enactedOnce = true;
  }
}

test('修好增长邦交；内附谈判可在条件满足时和平并入', () => {
  const game = fresh(101);
  addStatecraft(game);
  game.polities.heqi.legitimacy = 90;
  game.polities.baize.troops = 800;
  setRelation(game, 'heqi', 'baize', 95);
  const before = game.relations.heqi.baize;
  const g = applyAction(game, { type: 'sendEnvoy', memberId: 'xianshang', targetId: 'baize', purpose: 'goodwill' });
  assert.equal(g.ok, true, g.error);
  endTurn(game);
  assert.ok(game.relations.heqi.baize > before, '修好后邦交应上升');

  const r = applyAction(game, { type: 'sendEnvoy', memberId: 'wenshuo', targetId: 'baize', purpose: 'accession' });
  assert.equal(r.ok, true, r.error);
  endTurn(game);
  assert.equal(game.polities.baize.alive, true, '谈判尚需第二季回朝');
  endTurn(game);
  assert.equal(game.polities.baize.alive, false, '内附成功后对方不再独立');
  assert.equal(game.regions.baize.ownerId, 'heqi');
  assert.ok(game.regions.baize.autonomy >= 65, '和平内附保留较高自治');
  assert.ok(game.stats.regionsGained >= 1);
});

test('盟约合并需要更高互信，成功后保留高自治', () => {
  const game = fresh(102);
  addStatecraft(game);
  game.polities.heqi.legitimacy = 95;
  for (const key of Object.keys(game.polities.heqi.factions)) game.polities.heqi.factions[key] = 80;
  game.polities.xuanpu.troops = 800;
  setRelation(game, 'heqi', 'xuanpu', 100);
  const r = applyAction(game, { type: 'sendEnvoy', memberId: 'xianshang', targetId: 'xuanpu', purpose: 'union' });
  assert.equal(r.ok, true, r.error);
  runTurns(game, 2);
  assert.equal(game.polities.xuanpu.alive, false);
  assert.equal(game.regions.xuanpu.ownerId, 'heqi');
  assert.ok(game.regions.xuanpu.autonomy >= 75);
});

test('主动征服：宣战需官署，战事推进后可按目标并吞', () => {
  const game = fresh(103);
  makePlayerStrong(game);
  game.polities.chiling.troops = 500;
  const d = applyAction(game, { type: 'declareWar', targetId: 'chiling', aim: 'annex', selection: 'recommendation', structure: 'taskforce' });
  assert.equal(d.ok, true, d.error);
  const war = game.wars.find((w) => w.status === 'active' && w.attackerId === 'heqi');
  assert.ok(war);
  assert.ok(game.projects.some((p) => p.kind === 'war' && p.meta.warId === war.id));
  assert.equal(game.projects.find((p) => p.kind === 'war').name, '征伐·赤岭部');
  let ready = false;
  for (let i = 0; i < 8 && !ready; i += 1) {
    endTurn(game);
    ready = checkPeaceTerms(game, war, 'annex').ok;
  }
  assert.equal(ready, true, '强势征伐应在数季内达到并吞条件');
  const p = applyAction(game, { type: 'offerPeace', warId: war.id, terms: 'annex' });
  assert.equal(p.ok, true, p.error);
  assert.equal(game.polities.chiling.alive, false);
  assert.equal(game.regions.chiling.ownerId, 'heqi');
  assert.ok(game.stats.aggressiveWarsWon >= 1);
  assert.ok(game.polities.heqi.threat > 0, '侵略并吞会抬高他国戒心');
  assert.equal(game.projects.some((p2) => p2.kind === 'war'), false, '战后征伐官署释放');
});

test('反侵略：被攻时可组官署应战，战胜后可并吞来犯之敌', () => {
  const game = fresh(109);
  makePlayerStrong(game);
  game.polities.chiling.troops = 500;
  const war = {
    id: 'w_test', attackerId: 'chiling', defenderId: 'heqi', playerIsAttacker: false, aggressorId: 'chiling',
    aim: 'repel', enemyAim: 'raid', playerScore: 0, rounds: 0, playerExhaustion: 0, enemyExhaustion: 0,
    startedTurn: game.turn, status: 'active', history: [], campaignProjectId: null,
  };
  game.wars.push(war);
  const launch = applyAction(game, { type: 'launchCampaign', warId: war.id, selection: 'recommendation', structure: 'taskforce', aim: 'annex' });
  assert.equal(launch.ok, true, launch.error);
  assert.equal(war.aim, 'annex');
  let ready = false;
  for (let i = 0; i < 8 && !ready; i += 1) {
    endTurn(game);
    ready = checkPeaceTerms(game, war, 'annex').ok;
  }
  assert.equal(ready, true, '强势反击应能达成反侵略并吞');
  const p = applyAction(game, { type: 'offerPeace', warId: war.id, terms: 'annex' });
  assert.equal(p.ok, true, p.error);
  assert.equal(game.regions.chiling.ownerId, 'heqi');
  assert.ok(game.stats.defensiveWarsWon >= 1);
});

test('条件不足时和谈失败不改状态', () => {
  const game = fresh(107);
  makePlayerStrong(game);
  const d = applyAction(game, { type: 'declareWar', targetId: 'chiling', aim: 'annex', selection: 'recommendation', structure: 'taskforce' });
  assert.equal(d.ok, true, d.error);
  const war = game.wars.find((w) => w.status === 'active');
  const before = JSON.stringify(game);
  const p = applyAction(game, { type: 'offerPeace', warId: war.id, terms: 'annex' });
  assert.equal(p.ok, false);
  assert.equal(JSON.stringify(game), before);
});

test('边地拓殖需要相邻，完成后成为玩家区域并释放官署', () => {
  const game = fresh(113);
  assert.equal(applyAction(game, { type: 'startColony', regionId: 'dongxi', selection: 'recommendation', structure: 'taskforce' }).ok, false);
  const r = applyAction(game, { type: 'startColony', regionId: 'beiyuan', selection: 'recommendation', structure: 'taskforce' });
  assert.equal(r.ok, true, r.error);
  const project = game.projects.find((p) => p.kind === 'colony');
  runProject(game, project.id);
  assert.equal(game.regions.beiyuan.ownerId, 'heqi');
  assert.equal(game.regions.beiyuan.frontier, false);
  assert.equal(game.projects.length, 0);
  assert.ok(game.regions.beiyuan.autonomy >= 25);
});

test('设治提高归附、降低自治；改制在条件满足后切换国体', () => {
  const game = fresh(127);
  // 直接让白泽并入，测试设治
  game.regions.baize.ownerId = 'heqi';
  game.polities.baize.alive = false;
  game.regions.baize.autonomy = 70;
  game.regions.baize.belonging = 40;
  game.regions.baize.order = 45;
  const s = applyAction(game, { type: 'startIntegration', regionId: 'baize', selection: 'exam', structure: 'council' });
  assert.equal(s.ok, false, '考试尚未解锁');
  game.unlocks.selections.push('exam');
  const s2 = applyAction(game, { type: 'startIntegration', regionId: 'baize', selection: 'exam', structure: 'council' });
  assert.equal(s2.ok, true, s2.error);
  const ip = game.projects.find((p) => p.kind === 'integrate');
  const beforeBelong = game.regions.baize.belonging;
  const beforeAuto = game.regions.baize.autonomy;
  runProject(game, ip.id);
  assert.ok(game.regions.baize.belonging > beforeBelong);
  assert.ok(game.regions.baize.autonomy < beforeAuto);

  const g2 = fresh(131);
  g2.ideas.bianhu.status = 'active';
  g2.ideas.bianhu.investigated = true;
  g2.ideas.bianhu.score = 80;
  g2.ideas.bianhu.quality = 85;
  g2.ideas.bianhu.deviation = 10;
  g2.ideas.bianhu.org = { selection: 'hereditary', structure: 'council' };
  g2.ideas.bianhu.standingCost = 12;
  g2.ideas.bianhu.completedTurn = 1;
  g2.ideas.bianhu.firstCompletionDone = true;
  g2.ideas.bianhu.everActive = true;
  g2.ideas.bianhu.enactedOnce = true;
  g2.polities.heqi.legitimacy = 65;
  g2.polities.heqi.factions.nobles = 60;
  const maxBefore = getMaxCapacity(g2);
  const rf = applyAction(g2, { type: 'startReform', formId: 'monarchy', selection: 'recommendation', structure: 'council' });
  assert.equal(rf.ok, true, rf.error);
  const rp = g2.projects.find((p) => p.kind === 'reform');
  runProject(g2, rp.id);
  assert.equal(g2.polities.heqi.form, 'monarchy');
  assert.ok(getMaxCapacity(g2) >= maxBefore + 1);
  assert.ok(g2.stats.reformsCompleted >= 1);
});

test('全图归一时可自愿宣告终局；宣告后不能再行动', () => {
  const game = fresh(139);
  for (const region of Object.values(game.regions)) {
    region.ownerId = 'heqi';
    region.frontier = false;
    region.order = 65;
    region.belonging = 65;
    region.rebellion = false;
  }
  for (const p of Object.values(game.polities)) {
    if (p.id !== 'heqi') { p.alive = false; p.troops = 0; }
  }
  game.wars = [];
  game.projects = [];
  assert.equal(canDeclareEnding(game), true);
  const r = applyAction(game, { type: 'declareEnding' });
  assert.equal(r.ok, true, r.error);
  assert.equal(game.phase, 'ended');
  assert.equal(game.ending.kind, 'unification');
  assert.ok(game.ending.paragraphs.length >= 2);
  assert.equal(applyAction(game, { type: 'setTaxRate', rate: 2 }).ok, false);
  assert.equal(endTurn(game).ok, false);
});

test('失尽疆土或合法性—凝聚持续崩溃会失败', () => {
  const g1 = fresh(149);
  for (const region of Object.values(g1.regions)) if (region.ownerId === 'heqi') region.ownerId = 'chiling';
  endTurn(g1);
  assert.equal(g1.phase, 'ended');
  assert.equal(g1.ending.kind, 'defeat');
  assert.equal(g1.ending.reason, 'lost_all_regions');

  const g2 = fresh(151);
  for (const p of Object.values(g2.polities)) if (p.id !== 'heqi') { p.troops = 0; p.traits = { ...(p.traits || {}), aggression: 0, expansion: 0 }; }
  g2.polities.heqi.legitimacy = 10;
  for (const key of Object.keys(g2.polities.heqi.factions)) g2.polities.heqi.factions[key] = 0;
  for (const region of Object.values(g2.regions)) {
    if (region.ownerId === 'heqi') { region.order = 0; region.belonging = 0; region.autonomy = 0; }
  }
  runTurns(g2, 4);
  assert.equal(g2.phase, 'ended');
  assert.equal(g2.ending.kind, 'defeat');
  assert.equal(g2.ending.reason, 'collapse');
});

test('长局稳定性：200 季循环无异常、数值有限、可序列化', () => {
  const game = fresh(211);
  // 给玩家足以维持长期存在的兵员，避免测试被随机战事提前终结；仍可能以完整结局自然结束。
  game.polities.heqi.troops = 120000;
  game.polities.heqi.treasury = 200000;
  let played = 0;
  for (let i = 0; i < 200; i += 1) {
    if (game.phase !== 'playing') break;
    const res = endTurn(game);
    assert.equal(res.ok, true, res.error);
    played += 1;
    const json = serializeGame(game);
    assert.equal(/NaN|Infinity/.test(json), false, `第 ${i + 1} 季出现非有限数值`);
  }
  assert.ok(played >= 1);
  assert.ok(game.chronicle.length >= 1);
});
