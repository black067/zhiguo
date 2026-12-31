import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, SAVE_VERSION } from '../src/systems/state.js';
import { applyAction } from '../src/systems/actions.js';
import { endTurn } from '../src/systems/turn.js';
import { addMissingContent, deserializeGame, serializeGame } from '../src/systems/save.js';
import { MISSION_DEFS, acceptanceInfo, goodwillGain, missionBlockers, missionTargetName } from '../src/systems/diplomacy.js';
import { cleanupMissionsForPolity } from '../src/systems/world.js';
import { INVESTIGATION_GRADES, investigationGradeFor } from '../src/systems/org.js';
import { IDEA_MAP } from '../src/content/ideas.js';
import { TECH_MAP } from '../src/content/techs.js';
import { getUnknownBranches } from '../src/systems/discovery.js';

function fresh(seed = 42) {
  return createInitialState({ seed });
}

function sectionText(report, key) {
  return report.sections.find((section) => section.key === key).lines.map((line) => line.text).join('\n');
}

test('V4：新局不再有 team；存档版本 3；调查/访求/出使的等级与任务常量保留', () => {
  assert.equal(SAVE_VERSION, 3);
  const game = fresh();
  assert.equal('team' in game, false, '新局不创建 team');
  assert.equal(JSON.stringify(game).includes('"team"'), false);
  // 调查等级映射保留 1–3，但引擎只按制度给出 2 或 3
  assert.equal(INVESTIGATION_GRADES[1].name, '粗疏');
  assert.equal(INVESTIGATION_GRADES[2].name, '可用');
  assert.equal(INVESTIGATION_GRADES[2].knowledge, 6);
  assert.equal(INVESTIGATION_GRADES[3].name, '详实');
  assert.equal(INVESTIGATION_GRADES[3].knowledge, 9);
  assert.equal(investigationGradeFor(game, IDEA_MAP.bianhu), 2);
  assert.equal(investigationGradeFor(game, TECH_MAP.lunzuo), 2);
  assert.equal(investigationGradeFor(game, null), 2);
  assert.equal(investigationGradeFor(game), 2);
  // 旧三参 (game, member, node) 仍容忍：取第三参为节点，按制度定级
  assert.equal(investigationGradeFor(game, { id: 'wenshuo', tags: ['law', 'learning'] }, IDEA_MAP.bianhu), 2);
  // 任务定义：数值不变、blurb 不再提人物
  assert.deepEqual({ name: MISSION_DEFS.investigate.name, turns: MISSION_DEFS.investigate.turns, cost: MISSION_DEFS.investigate.cost }, { name: '调查', turns: 2, cost: 8 });
  assert.deepEqual({ name: MISSION_DEFS.goodwill.name, turns: MISSION_DEFS.goodwill.turns, cost: MISSION_DEFS.goodwill.cost }, { name: '修好', turns: 1, cost: 8 });
  assert.deepEqual({ name: MISSION_DEFS.accession.name, turns: MISSION_DEFS.accession.turns, cost: MISSION_DEFS.accession.cost }, { name: '内附谈判', turns: 2, cost: 16 });
  assert.deepEqual({ name: MISSION_DEFS.union.name, turns: MISSION_DEFS.union.turns, cost: MISSION_DEFS.union.cost }, { name: '议盟', turns: 2, cost: 18 });
  assert.deepEqual({ name: MISSION_DEFS.explore.name, turns: MISSION_DEFS.explore.turns, cost: MISSION_DEFS.explore.cost }, { name: '访求', turns: 2, cost: 6 });
  for (const def of Object.values(MISSION_DEFS)) assert.equal(/幕僚/.test(def.blurb), false, `${def.name} 的说明不再出现幕僚`);
});

test('V4：调查、访求、出使都不占人；各类在途上限互不挤占，旧 memberId 载荷被忽略', () => {
  const game = fresh(710);
  // 调查：同目标只能一个在途，不同目标（idea 与 tech）可并行
  const inv1 = applyAction(game, { type: 'startInvestigation', memberId: 'wenshuo', targetType: 'idea', targetId: 'bianhu' });
  assert.equal(inv1.ok, true, inv1.error);
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' }).ok, false, '同目标不可重复');
  const inv2 = applyAction(game, { type: 'startInvestigation', targetType: 'tech', targetId: 'lunzuo' });
  assert.equal(inv2.ok, true, inv2.error);
  const inv3 = applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'kaoke' });
  assert.equal(inv3.ok, true, inv3.error);

  // 访求：同 kind 只能一个在途，不同 kind 可并行
  const ex1 = applyAction(game, { type: 'startExploration', kind: 'policy' });
  assert.equal(ex1.ok, true, ex1.error);
  assert.equal(applyAction(game, { type: 'startExploration', memberId: 'heso', kind: 'policy' }).ok, false, '同 kind 不可重复（旧 memberId 不放行）');
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'tech' }).ok, true);
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'culture' }).ok, true);

  // 出使：同目标只能一个在途，不同目标可并行
  const env1 = applyAction(game, { type: 'sendEnvoy', memberId: 'xianshang', targetId: 'baize', purpose: 'goodwill' });
  assert.equal(env1.ok, true, env1.error);
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: 'baize', purpose: 'goodwill' }).ok, false, '同目标不可重复');
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: 'baize', purpose: 'union' }).ok, false, '不同目的也占同一目标名额');
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: 'xuanpu', purpose: 'goodwill' }).ok, true);

  // 8 项任务同时在途：没有任何“人”被占用/串行化
  assert.equal(game.missions.length, 8);
  assert.equal(game.missions.every((m) => !('memberId' in m) && !('memberName' in m)), true, '所有任务均不带人物字段');
  assert.equal('team' in game, false);
  // 每类任务的 target 形状
  const byType = (type) => game.missions.filter((m) => m.type === type);
  assert.equal(byType('investigate').length, 3);
  assert.deepEqual(byType('investigate').map((m) => `${m.targetType}:${m.targetId}`).sort(), ['idea:bianhu', 'idea:kaoke', 'tech:lunzuo']);
  assert.equal(byType('investigate').every((m) => m.targetId && m.cost === 8 && m.turnsLeft === 2), true);
  assert.equal(byType('explore').length, 3);
  assert.equal(byType('explore').every((m) => m.targetId === null && m.cost === 6 && m.turnsLeft === 2), true);
  assert.deepEqual(byType('explore').map((m) => m.targetType).sort(), ['culture', 'policy', 'tech']);
  assert.equal(byType('goodwill').length, 2);
  assert.equal(byType('goodwill').every((m) => m.targetId && m.cost === 8 && m.turnsLeft === 1), true);
  // 所有任务都有稳定展示名
  for (const m of game.missions) assert.equal(typeof missionTargetName(game, m.type, m), 'string');
  assert.equal(missionTargetName(game, 'explore', { type: 'explore', targetType: 'policy' }), '未闻之制');
  // 任务不阻止再派人：全部派出后同一目标不同类仍可并行（如调查 bianhu 与出使 baize 无关）
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'shoutian' }).ok, true);
  assert.equal(game.missions.length, 9);
});

test('V4：出使与修好去掉人物加成；同目标并行限制；旧参数顺序兼容', () => {
  const game = fresh(711);
  const baize = game.polities.baize;
  assert.ok(baize);
  const baseGain = 10 + (baize.traits?.trade > 0.6 ? 2 : 0) - (baize.traits?.stubborn > 0.7 ? 2 : 0);
  const gain = goodwillGain(game, 'baize');
  assert.equal(gain.gain, baseGain, '修好只含常礼与对方秉性');
  assert.equal(gain.factors.every((f) => !/使节|幕僚|通商情|熟悉/.test(f.label)), true);
  // 旧调用 (game, memberId, targetId) 仍得到同一结果（人物被忽略）
  const legacyGain = goodwillGain(game, 'xianshang', 'baize');
  assert.equal(legacyGain.gain, baseGain);
  assert.deepEqual(legacyGain.factors, gain.factors);

  for (const kind of ['accession', 'union']) {
    const info = acceptanceInfo(game, 'baize', kind);
    assert.ok(info && typeof info.score === 'number');
    assert.equal(info.factors.every((f) => !/使节|幕僚|通商情|熟悉|明盟誓/.test(f.label)), true, `${kind} 因素表不应有使节加成`);
    // 旧调用多传 memberId：数值与因素完全一致
    const legacy = acceptanceInfo(game, 'baize', kind, 'wenshuo');
    assert.equal(legacy.score, info.score);
    assert.equal(legacy.met, info.met);
    assert.deepEqual(legacy.factors, info.factors);
  }

  // 派出与费用：修好 8 / 内附 16 / 议盟 18（按原数值，不含人物折扣）
  const otherIds = Object.keys(game.polities).filter((id) => id !== 'heqi' && id !== 'baize' && game.polities[id].alive);
  assert.ok(otherIds.length >= 2);
  const before = game.polities.heqi.treasury;
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: 'baize', purpose: 'goodwill' }).ok, true);
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: otherIds[0], purpose: 'goodwill' }).ok, true);
  assert.equal(game.polities.heqi.treasury, before - 16);
  // 旧 payload 多传 memberId 被忽略：仍能成功，且任务不带人物
  const legacyCall = applyAction(game, { type: 'sendEnvoy', memberId: 'wenshuo', targetId: otherIds[1], purpose: 'goodwill' });
  assert.equal(legacyCall.ok, true, legacyCall.error);
  assert.equal(game.missions.length, 3);
  assert.equal(game.missions.every((m) => !('memberId' in m)), true);
  // 同目标已有人出使：任何目的都被阻断
  for (const purpose of ['goodwill', 'accession', 'union']) {
    assert.ok(missionBlockers(game, purpose, { targetId: 'baize' }).includes('已有使节在彼处'));
  }
  // 旧签名多传 memberId：type 错位 → 未知任务类型，不崩
  assert.deepEqual(missionBlockers(game, 'wenshuo', 'goodwill', { targetId: 'baize' }), ['未知任务类型']);

  // 回朝文案：使者，无人名
  const res = endTurn(game);
  assert.equal(res.ok, true, res.error);
  const worldText = sectionText(res.report, 'world');
  assert.ok(worldText.includes('使者出使'));
  assert.equal(/闻朔|禾叟|鲁拙|弦商|幕僚/.test(worldText), false, '回朝文案不再出现人名/幕僚');
  // 修好一季即回朝，三项 goodwill 都应结算
  assert.equal(game.missions.filter((m) => m.type === 'goodwill').length, 0);
});

test('V4：v2 旧档迁移到 v3——删 team、清任务与调查人名，旧任务仍可结算、旧档案仍可用', () => {
  const base = fresh(712);
  const v2 = JSON.parse(serializeGame(base));
  v2.version = 2;
  v2.team = {
    wenshuo: { id: 'wenshuo', busyMissionId: 'm1', missionsDone: 3 },
    heso: { id: 'heso', busyMissionId: 'm2', missionsDone: 1 },
    luzhuo: { id: 'luzhuo', busyMissionId: 'm3', missionsDone: 2 },
  };
  v2.missions = [
    { id: 'm1', type: 'investigate', name: '调查', memberId: 'wenshuo', memberName: '闻朔', turnsLeft: 1, totalTurns: 2, startedTurn: 1, cost: 8, targetType: 'idea', targetId: 'bianhu' },
    { id: 'm2', type: 'explore', name: '访求', memberId: 'heso', memberName: '禾叟', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 6, targetType: 'policy', targetId: null },
    { id: 'm3', type: 'goodwill', name: '修好', memberId: 'luzhuo', memberName: '鲁拙', turnsLeft: 1, totalTurns: 1, startedTurn: 1, cost: 8, targetType: null, targetId: 'baize' },
  ];
  v2.ideas.kaoke.investigated = true;
  v2.ideas.kaoke.status = 'available';
  v2.ideas.kaoke.investigation = { grade: 2, gradeName: '可用', memberId: 'wenshuo', memberName: '闻朔', turn: 3 };
  v2.techs.lunzuo.investigated = true;
  v2.techs.lunzuo.investigation = { grade: 3, gradeName: '详实', memberId: 'heso', memberName: '禾叟', turn: 3 };
  v2.stats.missionsCompleted = 5;
  v2.discoveries = { policy: ['governance', 'livelihood'], culture: ['c_writing'], tech: ['farming'] };

  const loaded = deserializeGame(JSON.stringify(v2));
  assert.equal(loaded.version, 3);
  assert.equal('team' in loaded, false, '迁移删除 team');
  assert.equal(JSON.stringify(loaded).includes('"team"'), false);
  assert.equal(loaded.missions.length, 3, '在途任务保留');
  assert.equal(loaded.missions.every((m) => !('memberId' in m) && !('memberName' in m)), true, '任务中的人物字段被清理');
  assert.deepEqual(loaded.ideas.kaoke.investigation, { grade: 2, gradeName: '可用', turn: 3 }, '调查档案只保留制度评级与季次');
  assert.deepEqual(loaded.techs.lunzuo.investigation, { grade: 3, gradeName: '详实', turn: 3 });
  assert.equal(loaded.stats.missionsCompleted, 5, '既有统计保留');
  assert.deepEqual(loaded.discoveries.policy, ['governance', 'livelihood']);

  // 第一季：调查回朝、修好回朝、访求仍在途
  const res1 = endTurn(loaded);
  assert.equal(res1.ok, true, res1.error);
  assert.equal(loaded.ideas.bianhu.investigated, true, '旧调查任务仍能回朝归档');
  assert.equal(loaded.ideas.bianhu.investigation.grade, 2, '无制度加成时按新规则评“可用”');
  assert.equal('memberId' in loaded.ideas.bianhu.investigation, false);
  assert.equal('memberName' in loaded.ideas.bianhu.investigation, false);
  assert.equal(loaded.missions.length, 1);
  assert.equal(loaded.missions[0].type, 'explore');
  assert.equal(loaded.missions[0].turnsLeft, 1);
  assert.equal(loaded.stats.missionsCompleted, 7);
  assert.equal('team' in loaded, false, '结算后也不出现 team');
  // 第二季：访求按未闻流派既定顺序揭示（生计已已知 → 下一路为军旅）
  const res2 = endTurn(loaded);
  assert.equal(res2.ok, true, res2.error);
  assert.deepEqual(loaded.discoveries.policy, ['governance', 'livelihood', 'military']);
  const entry = loaded.chronicle.find((e) => e.discovery && e.discovery.kind === 'policy');
  assert.deepEqual(entry.discovery, { kind: 'policy', branchId: 'military' });
  assert.equal(entry.discovered, true);
  assert.equal(/幕僚|闻朔|禾叟/.test(entry.text), false, '访求文案无人名');
  assert.equal(loaded.missions.length, 0);
  assert.equal(loaded.stats.missionsCompleted, 8);
  // 往返稳定
  const again = deserializeGame(serializeGame(loaded));
  assert.equal(again.version, 3);
  assert.equal('team' in again, false);
  assert.deepEqual(again.discoveries, loaded.discoveries);
});

test('V4：v1→v2→v3 链式迁移仍通过；直接 addMissingContent 也会清理 team 与人物字段', () => {
  const v1 = JSON.parse(serializeGame(fresh(713)));
  v1.version = 1;
  delete v1.discoveries;
  v1.team = { wenshuo: { id: 'wenshuo', busyMissionId: 'm1', missionsDone: 9 } };
  v1.missions = [
    { id: 'm1', type: 'goodwill', name: '修好', memberId: 'wenshuo', memberName: '闻朔', turnsLeft: 1, totalTurns: 1, startedTurn: 1, cost: 8, targetType: null, targetId: 'baize' },
    { id: 'm2', type: 'investigate', name: '调查', memberId: 'heso', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 8, targetType: 'tech', targetId: 'lunzuo' },
  ];
  v1.ideas.kaoke.investigated = true;
  v1.ideas.kaoke.status = 'available';
  v1.ideas.kaoke.investigation = { grade: 2, gradeName: '可用', memberId: 'wenshuo', memberName: '闻朔', turn: 2 };
  const loaded = deserializeGame(JSON.stringify(v1));
  assert.equal(loaded.version, 3);
  assert.equal('team' in loaded, false);
  assert.deepEqual(loaded.discoveries, { policy: ['governance'], culture: ['c_writing'], tech: ['farming'] }, '旧档无进度时只保留初始流派');
  assert.deepEqual(loaded.ideas.kaoke.investigation, { grade: 2, gradeName: '可用', turn: 2 });
  assert.equal(loaded.missions.every((m) => !('memberId' in m) && !('memberName' in m)), true);
  // 旧档仍能 resolve
  assert.doesNotThrow(() => { endTurn(loaded); endTurn(loaded); });
  assert.equal(loaded.techs.lunzuo.investigated, true);
  assert.equal(loaded.stats.missionsCompleted, 2);

  // 手工构造的“版本 3”对象仍残留 team/人名：addMissingContent 一并清理
  const raw = JSON.parse(serializeGame(fresh(714)));
  raw.version = 3;
  raw.team = { wenshuo: { id: 'wenshuo', busyMissionId: null, missionsDone: 0 } };
  raw.missions = [{ id: 'm9', type: 'explore', name: '访求', targetType: 'tech', targetId: null, memberId: 'wenshuo', memberName: '闻朔', turnsLeft: 1, totalTurns: 2, cost: 6, startedTurn: 1 }];
  raw.techs.zaozhi.investigation = { grade: 2, gradeName: '可用', memberId: 'wenshuo', memberName: '闻朔', turn: 1 };
  raw.techs.zaozhi.investigated = true;
  addMissingContent(raw);
  assert.equal(raw.version, 3);
  assert.equal('team' in raw, false);
  assert.equal('memberId' in raw.missions[0], false);
  assert.equal('memberName' in raw.missions[0], false);
  assert.deepEqual(raw.techs.zaozhi.investigation, { grade: 2, gradeName: '可用', turn: 1 });
});

test('V4：邦国并入只取消指向该国的出使任务；调查/访求保留，清理不访问 team、不写人名', () => {
  const game = fresh(715);
  const baizeName = game.polities.baize.name;
  const reportLines = [];
  const report = { line: (section, text) => reportLines.push({ section, text }) };
  game.missions = [
    { id: 'mi', type: 'investigate', name: '调查', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 8, targetType: 'idea', targetId: 'bianhu' },
    { id: 'me', type: 'explore', name: '访求', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 6, targetType: 'policy', targetId: null },
    { id: 'mg', type: 'goodwill', name: '修好', turnsLeft: 1, totalTurns: 1, startedTurn: 1, cost: 8, targetType: null, targetId: 'baize' },
    { id: 'ma', type: 'accession', name: '内附谈判', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 16, targetType: null, targetId: 'baize' },
  ];
  assert.equal('team' in game, false);
  cleanupMissionsForPolity(game, 'baize', 'ma', report);
  assert.deepEqual(game.missions.map((m) => m.id), ['mi', 'me', 'ma'], '保留调查、访求与被指定保留的内附任务');
  assert.equal(reportLines.length, 1);
  assert.equal(reportLines[0].section, 'world');
  assert.ok(reportLines[0].text.includes(baizeName));
  assert.equal(/幕僚|闻朔|禾叟/.test(reportLines[0].text), false, '取消任务的奏报不带人名/幕僚');
  assert.ok(reportLines[0].text.includes('所遣使者'));
  // 不传 report / keepMissionId，且无 team 时不崩
  game.missions = game.missions.filter((m) => m.id !== 'ma');
  assert.doesNotThrow(() => cleanupMissionsForPolity(game, 'baize', null, null));
  assert.deepEqual(game.missions.map((m) => m.id), ['mi', 'me']);
  // 并入成功后：目标国不再 alive，相关出使被清理，调查/访求不受影响
  const g2 = fresh(716);
  g2.missions = [
    { id: 'mi', type: 'investigate', name: '调查', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 8, targetType: 'idea', targetId: 'bianhu' },
    { id: 'me', type: 'explore', name: '访求', turnsLeft: 2, totalTurns: 2, startedTurn: 1, cost: 6, targetType: 'policy', targetId: null },
    { id: 'mg', type: 'goodwill', name: '修好', turnsLeft: 1, totalTurns: 1, startedTurn: 1, cost: 8, targetType: null, targetId: 'baize' },
  ];
  assert.doesNotThrow(() => cleanupMissionsForPolity(g2, 'baize', null, null));
  assert.deepEqual(g2.missions.map((m) => m.id), ['mi', 'me']);
});

test('V4：调查/访求/出使结算后的日志与奏报不含人名的统一回归', () => {
  const game = fresh(717);
  // 先让一个调查与一个访求回朝，再加一个出使拒绝（低邦交内附）
  assert.equal(applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' }).ok, true);
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'policy' }).ok, true);
  game.relations.heqi.baize = 30;
  game.relations.baize.heqi = 30;
  assert.equal(applyAction(game, { type: 'sendEnvoy', targetId: 'baize', purpose: 'accession' }).ok, true);
  let res = endTurn(game);
  assert.equal(res.ok, true, res.error);
  res = endTurn(game);
  assert.equal(res.ok, true, res.error);
  const allLogs = game.chronicle.map((e) => `${e.title} ${e.text}`).join('\n');
  assert.equal(/幕僚|闻朔|禾叟|鲁拙|弦商|岐姑|戈烈|汲川|曲娘|舒言|墨迟|祝蘅|游鹞/.test(allLogs), false, '引擎日志不再出现幕僚/人物名');
  const allReports = res.report.sections.map((s) => s.lines.map((l) => l.text).join('\n')).join('\n');
  assert.equal(/幕僚|闻朔|禾叟|鲁拙|弦商|岐姑|戈烈|汲川|曲娘|舒言|墨迟|祝蘅|游鹞/.test(allReports), false, '奏报不再出现幕僚/人物名');
  // 已调查、已揭示、已拒绝都按新规则发生
  assert.equal(game.ideas.bianhu.investigated, true);
  assert.equal(getUnknownBranches(game, 'policy').some((b) => b.id === 'livelihood'), false);
  assert.equal(game.polities.baize.alive, true, '低邦交内附失败，对方仍在');
  // 全部任务已结算
  assert.equal(game.missions.length, 0);
});
