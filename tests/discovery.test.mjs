import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, SAVE_VERSION } from '../src/systems/state.js';
import { applyAction } from '../src/systems/actions.js';
import { endTurn } from '../src/systems/turn.js';
import { addMissingContent, deserializeGame, serializeGame } from '../src/systems/save.js';
import { MISSION_DEFS, missionBlockers, missionTargetName } from '../src/systems/diplomacy.js';
import { missionTargetName as partsMissionTargetName } from '../src/ui/parts.js';
import { createReport } from '../src/systems/report.js';
import { offerPeace } from '../src/systems/war.js';
import {
  DISCOVERY_KINDS,
  deriveDiscoveriesFromProgress,
  exploreMissionTargetName,
  getDiscoveries,
  getKnownBranches,
  getUnknownBranches,
  getVisiblePolityForms,
  isBranchDiscovered,
  isIdeaNodeVisible,
  isTechNodeVisible,
  pickExploreBranch,
  visibleIdeaNodes,
  visibleTechNodes,
} from '../src/systems/discovery.js';
import { ALL_IDEAS, CULTURE_BRANCHES, IDEA_MAP, POLICY_BRANCHES } from '../src/content/ideas.js';
import { TECHS, TECH_MAP, TECH_BRANCHES } from '../src/content/techs.js';
import { POLITY_FORMS } from '../src/content/polities.js';

const INITIAL = { policy: ['governance'], culture: ['c_writing'], tech: ['farming'] };

function fresh(seed = 42) {
  return createInitialState({ seed });
}

function branchSource(kind) {
  if (kind === 'policy') return POLICY_BRANCHES;
  if (kind === 'culture') return CULTURE_BRANCHES;
  return TECH_BRANCHES;
}

function sectionText(report, key) {
  return report.sections.find((section) => section.key === key).lines.map((line) => line.text).join('\n');
}

function linesOf(report, key) {
  return report.sections.find((section) => section.key === key).lines;
}

test('新局初始已知流派恰好为三项；SAVE_VERSION 升为 3；元信息与初始值副本稳定', () => {
  assert.equal(SAVE_VERSION, 3);
  const game = fresh();
  assert.deepEqual(game.discoveries, INITIAL);
  assert.deepEqual(getDiscoveries(), INITIAL);

  const copy = getDiscoveries();
  copy.policy.push('military');
  copy.culture = [];
  copy.tech.length = 0;
  assert.deepEqual(getDiscoveries(), INITIAL, 'getDiscoveries 必须返回副本');
  assert.deepEqual(game.discoveries, INITIAL, '修改副本不得影响已写入的状态');

  assert.equal(DISCOVERY_KINDS.policy.name, '方略');
  assert.equal(DISCOVERY_KINDS.culture.name, '文教');
  assert.equal(DISCOVERY_KINDS.tech.name, '科技');
  assert.equal(DISCOVERY_KINDS.policy.unknownName, '未闻之制');
  assert.equal(DISCOVERY_KINDS.culture.unknownName, '未闻之文');
  assert.equal(DISCOVERY_KINDS.tech.unknownName, '未闻之术');
  assert.equal(typeof DISCOVERY_KINDS.policy.unit, 'string');
  assert.equal(typeof DISCOVERY_KINDS.tech.unit, 'string');

  for (const kind of ['policy', 'culture', 'tech']) {
    const known = getKnownBranches(game, kind);
    const unknown = getUnknownBranches(game, kind);
    assert.deepEqual(known.map((b) => b.id), INITIAL[kind]);
    for (const branch of known) {
      assert.equal(typeof branch.id, 'string');
      assert.equal(typeof branch.name, 'string');
      assert.equal(typeof branch.order, 'number');
      assert.equal(typeof branch.blurb, 'string');
      assert.ok(branch.name.length > 0);
    }
    // 已知与未知互补、不重叠；两者各自按 order 升序
    assert.equal(known.length + unknown.length, Object.keys(branchSource(kind)).length);
    assert.equal(unknown.some((u) => known.some((k) => k.id === u.id)), false);
    const knownOrders = known.map((b) => b.order);
    assert.deepEqual(knownOrders, [...knownOrders].sort((a, b) => a - b));
    const unknownOrders = unknown.map((b) => b.order);
    assert.deepEqual(unknownOrders, [...unknownOrders].sort((a, b) => a - b));
    // 未知流派的名字不出现在已知列表里
    for (const hidden of unknown) assert.equal(known.some((k) => k.id === hidden.id || k.name === hidden.name), false);
    assert.equal(isBranchDiscovered(game, kind, INITIAL[kind][0]), true);
    assert.equal(isBranchDiscovered(game, kind, '不存在的流派'), false);
    assert.deepEqual(getKnownBranches(game, '不是kind'), []);
    assert.deepEqual(getUnknownBranches(game, '不是kind'), []);
    assert.equal(isBranchDiscovered(game, '不是kind', 'governance'), false);
  }
  // 新局未闻流派远多于已知：未知流派没有被一次性写入状态
  assert.equal(getUnknownBranches(game, 'policy').length, Object.keys(POLICY_BRANCHES).length - 1);
  assert.equal(getUnknownBranches(game, 'culture').length, Object.keys(CULTURE_BRANCHES).length - 1);
  assert.equal(getUnknownBranches(game, 'tech').length, Object.keys(TECH_BRANCHES).length - 1);
});

test('未知流派下的节点与未及节点不被列出；已知流派只显示第 1 层', () => {
  const game = fresh();
  // 生计流派尚未得闻：第 1 层的授田安民也不可见、不出现在可见列表
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.shoutian), false);
  assert.deepEqual(visibleIdeaNodes(game, 'policy', 'livelihood'), []);
  // 未知文教流派
  const learningNode = ALL_IDEAS.find((idea) => idea.tree === 'culture' && idea.branch === 'c_learning');
  assert.ok(learningNode);
  assert.equal(isIdeaNodeVisible(game, learningNode), false);
  assert.deepEqual(visibleIdeaNodes(game, 'culture', 'c_learning'), []);
  // 未知科技流派：水利第 1 层也不可见
  const waterTier1 = TECHS.find((tech) => tech.branch === 'water' && (Number(tech.tier) || 0) <= 1);
  assert.ok(waterTier1);
  assert.equal(isTechNodeVisible(game, waterTier1), false);
  assert.deepEqual(visibleTechNodes(game, 'water'), []);

  // 已知流派：初始只有第 1 层
  const gov = visibleIdeaNodes(game, 'policy', 'governance');
  assert.deepEqual(gov.map((n) => n.id), ['bianhu', 'gov_yinxin']);
  assert.equal(gov.every((n) => (Number(n.tier) || 0) <= 1), true);
  for (const hiddenId of ['kaoke', 'junxian', 'gov_yushi', 'gov_mizhe']) {
    assert.equal(isIdeaNodeVisible(game, IDEA_MAP[hiddenId]), false, `${hiddenId} 未及条件不应可见`);
    assert.equal(gov.some((n) => n.id === hiddenId), false);
  }
  assert.equal(isIdeaNodeVisible(game, 'kaoke'), false, '支持传节点 id 字符串');

  const writing = visibleIdeaNodes(game, 'culture', 'c_writing');
  assert.deepEqual(writing.map((n) => n.id), ['culta_scribal_school']);
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.culta_translation_bureau), false);

  const farming = visibleTechNodes(game, 'farming');
  assert.deepEqual(farming.map((n) => n.id), ['lunzuo', 'techa_domestication']);
  assert.equal(farming.every((n) => (Number(n.tier) || 0) <= 1), true);
  assert.equal(isTechNodeVisible(game, TECH_MAP.zhongli), false, '蓄力重犁第 2 层，前置未研习');
  assert.equal(isTechNodeVisible(game, 'zhongli'), false, '支持传科技 id 字符串');
  // 空分支/未知分支
  assert.deepEqual(visibleIdeaNodes(game, 'policy', '没有这个分支'), []);
  assert.deepEqual(visibleTechNodes(game, '没有这个分支'), []);
  assert.equal(isIdeaNodeVisible(game, '没有这个节点'), false);
  assert.equal(isTechNodeVisible(game, '没有这个节点'), false);

  // 可见节点按 (tier, order) 升序
  for (const list of [gov, writing, farming]) {
    for (let i = 1; i < list.length; i += 1) {
      const prev = list[i - 1];
      const cur = list[i];
      const prevKey = [(Number(prev.tier) || 0), (Number(prev.order) || 0)];
      const curKey = [(Number(cur.tier) || 0), (Number(cur.order) || 0)];
      assert.ok(prevKey[0] < curKey[0] || (prevKey[0] === curKey[0] && prevKey[1] <= curKey[1]), '应按 tier、order 升序');
    }
  }
  // visibleIdeaNodes 只返回该分支的节点
  assert.equal(gov.every((n) => n.branch === 'governance'), true);
});

test('在行推进后节点与流派按规则可见（含进度、状态与未知流派揭示）', () => {
  // 方略规则 ③：全部 conditions.policies 在行
  const game = fresh();
  game.ideas.bianhu.status = 'active';
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.kaoke), true, '编户在行后考课可见');
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.junxian), false, '郡县还需考课在行');
  game.ideas.kaoke.status = 'active';
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.junxian), true);
  assert.ok(visibleIdeaNodes(game, 'policy', 'governance').some((n) => n.id === 'junxian'));

  // 文教规则 ④：无 conditions.policies，同流派有更低层节点在行
  const culture = fresh();
  assert.equal(isIdeaNodeVisible(culture, IDEA_MAP.culta_translation_bureau), false);
  culture.ideas.culta_scribal_school.status = 'active';
  assert.equal(isIdeaNodeVisible(culture, IDEA_MAP.culta_translation_bureau), true, '书吏学校在行后第 2 层无政策前置节点可见');
  assert.ok(visibleIdeaNodes(culture, 'culture', 'c_writing').some((n) => n.id === 'culta_translation_bureau'));

  // 已调查、施行中、走样、暂撤、遗留进度都算可见，不要求政策条件已备
  for (const [label, mutate] of [
    ['investigated', (s) => { s.investigated = true; }],
    ['enacting', (s) => { s.status = 'enacting'; }],
    ['astray', (s) => { s.status = 'astray'; }],
    ['suspended', (s) => { s.status = 'suspended'; }],
    ['completedTurn', (s) => { s.completedTurn = 2; }],
  ]) {
    const g = fresh();
    assert.equal(isIdeaNodeVisible(g, IDEA_MAP.gov_yushi), false, '初始隐藏');
    mutate(g.ideas.gov_yushi);
    assert.equal(isIdeaNodeVisible(g, IDEA_MAP.gov_yushi), true, `${label} 进度应可见`);
  }
  // 未知流派里的节点一旦有进度，其流派随之得闻并可见
  const progressed = fresh();
  assert.equal(isBranchDiscovered(progressed, 'policy', 'livelihood'), false);
  progressed.ideas.shoutian.investigated = true;
  progressed.ideas.shoutian.status = 'available';
  assert.equal(isBranchDiscovered(progressed, 'policy', 'livelihood'), true);
  assert.ok(getKnownBranches(progressed, 'policy').some((b) => b.id === 'livelihood'));
  assert.equal(getUnknownBranches(progressed, 'policy').some((b) => b.id === 'livelihood'), false);
  assert.ok(visibleIdeaNodes(progressed, 'policy', 'livelihood').some((n) => n.id === 'shoutian'));
  assert.ok(visibleIdeaNodes(progressed, 'policy', 'livelihood').length < ALL_IDEAS.filter((n) => n.branch === 'livelihood').length, '不会整条支路一次性露出');

  // 科技规则 ③：prereqs 全部已研习（以 studied===true 为准）
  const tech = fresh();
  assert.equal(isTechNodeVisible(tech, TECH_MAP.zhongli), false);
  tech.techs.lunzuo.investigated = true;
  assert.equal(isTechNodeVisible(tech, TECH_MAP.zhongli), false, '仅调查而未研习不算“已研习”');
  tech.techs.lunzuo.studied = true;
  assert.equal(isTechNodeVisible(tech, TECH_MAP.zhongli), true, '轮作研习后重犁可见');
  assert.equal(isTechNodeVisible(tech, TECH_MAP.shuilun), false, '水轮还需重犁研习');
  tech.techs.zhongli.studied = true;
  assert.equal(isTechNodeVisible(tech, TECH_MAP.shuilun), true);
  assert.ok(visibleTechNodes(tech, 'farming').some((n) => n.id === 'shuilun'));

  // 科技规则 ④：prereqs 为空且同流派有更低层节点已研习；进度使未知流派得闻
  const water = fresh();
  water.techs.techa_dujiangyan.studied = true;
  assert.equal(isBranchDiscovered(water, 'tech', 'water'), true);
  assert.equal(isTechNodeVisible(water, TECH_MAP.techa_qanat), true, '都江堰研习后无 prereqs 的坎儿井可见');
  assert.equal(isTechNodeVisible(water, TECH_MAP.techa_aqueduct), false, '罗马引水渠前置未全备仍不可见');
  assert.ok(visibleTechNodes(water, 'water').some((n) => n.id === 'techa_qanat'));
  assert.equal(visibleTechNodes(water, 'water').some((n) => n.id === 'techa_aqueduct'), false);
  // 转化在办也算进度
  const converting = fresh();
  converting.techs.zaozhi.conversion.status = 'active';
  assert.equal(isBranchDiscovered(converting, 'tech', 'learning'), true);
  assert.equal(isTechNodeVisible(converting, TECH_MAP.zaozhi), true);
});

test('国体可见集：新局只有当前国体；政策在行后按其条件出现新制，不被其它未备条件隐藏', () => {
  const game = fresh();
  const initial = getVisiblePolityForms(game);
  assert.deepEqual(initial.map((form) => form.id), ['tribal']);
  assert.equal(initial[0], POLITY_FORMS.tribal, '返回的是国体对象，不是 id');
  assert.equal(typeof initial[0].name, 'string');

  game.ideas.bianhu.status = 'active';
  game.polities.heqi.legitimacy = 1;
  game.polities.heqi.factions.nobles = 0;
  game.polities.heqi.factions.scholars = 0;
  game.polities.heqi.treasury = 0;
  const forms = getVisiblePolityForms(game);
  assert.deepEqual(forms.map((form) => form.id), ['tribal', 'monarchy', 'chiefdom'], '保持 POLITY_FORMS 的定义顺序，且非政策条件未备不隐藏');
  for (const form of forms) assert.equal(form, POLITY_FORMS[form.id]);
  assert.equal(forms.some((form) => form.id === 'republic'), false, '贵族共和国所需政策未全在行，不应出现');
  assert.equal(forms.some((form) => form.id === 'bureaucracy'), false);

  game.ideas.kaoke.status = 'active';
  const more = getVisiblePolityForms(game).map((form) => form.id);
  assert.ok(more.includes('elective_monarchy'), 'bianhu+kaoke 应使选举君主制出现');
  assert.ok(more.includes('bureaucracy') === false, '官僚帝国还需郡县在行');

  // 仅暂撤/走样不算“在行”：君主国不应因暂撤的编户而出现
  game.ideas.bianhu.status = 'suspended';
  game.ideas.kaoke.status = 'astray';
  const suspended = getVisiblePolityForms(game).map((form) => form.id);
  assert.equal(suspended.includes('monarchy'), false);
  assert.equal(suspended.includes('chiefdom'), false);
  assert.equal(suspended.includes('elective_monarchy'), false);
  assert.ok(suspended.includes('tribal'));
});

test('国体可见集：离任的旧制（无政策前置）不再作为可议新制反复出现', () => {
  const game = fresh();
  game.ideas.bianhu.status = 'active';
  game.ideas.kaoke.status = 'active';
  game.polities.heqi.form = 'monarchy';
  const forms = getVisiblePolityForms(game).map((form) => form.id);
  assert.equal(forms.includes('tribal'), false, '已离任的部落联盟不应再成为可议之制');
  assert.equal(forms[0], 'monarchy', '当前国体始终在可见集内');
  assert.ok(forms.includes('chiefdom'), '编户齐民在行仍让具有真实政策前置的新制出现');

  game.polities.heqi.form = 'chiefdom';
  const next = getVisiblePolityForms(game).map((form) => form.id);
  assert.equal(next.includes('tribal'), false);
  assert.ok(next.includes('chiefdom'), '当前国体始终在可见集内');
  assert.deepEqual(next.filter((id) => id === 'monarchy' || id === 'chiefdom').sort(), ['chiefdom', 'monarchy']);
});

test('访求：无人物、同 kind 只能一个在途、不同 kind 可并行、按顺序揭示、日志与奏报写明新得流派', () => {
  assert.equal(MISSION_DEFS.explore.name, '访求');
  assert.equal(MISSION_DEFS.explore.turns, 2);
  assert.equal(MISSION_DEFS.explore.cost, 6);
  assert.match(MISSION_DEFS.explore.blurb, /负笈乡野/);
  assert.equal(/幕僚|专长/.test(MISSION_DEFS.explore.blurb), false, '访求说明不再提幕僚/专长');
  // 既有任务数值不变
  assert.deepEqual({ turns: MISSION_DEFS.investigate.turns, cost: MISSION_DEFS.investigate.cost }, { turns: 2, cost: 8 });
  assert.deepEqual({ turns: MISSION_DEFS.goodwill.turns, cost: MISSION_DEFS.goodwill.cost }, { turns: 1, cost: 8 });
  assert.deepEqual({ turns: MISSION_DEFS.accession.turns, cost: MISSION_DEFS.accession.cost }, { turns: 2, cost: 16 });
  assert.deepEqual({ turns: MISSION_DEFS.union.turns, cost: MISSION_DEFS.union.cost }, { turns: 2, cost: 18 });

  const game = fresh(42);
  const expected = pickExploreBranch(game, 'policy');
  assert.ok(expected);
  assert.equal(expected.id, 'livelihood', '按未闻流派既定顺序取 order 最小者');

  const treasuryBefore = game.polities.heqi.treasury;
  const res = applyAction(game, { type: 'startExploration', kind: 'policy' });
  assert.equal(res.ok, true, res.error);
  assert.equal(typeof res.message, 'string');
  assert.match(res.message, /未闻之制/);
  assert.match(res.message, /已遣人/);
  assert.equal(/闻朔|禾叟|幕僚/.test(res.message), false, '派出消息无人名/幕僚');
  assert.equal('team' in game, false, '新局不再有 team');
  assert.equal(game.missions.length, 1);
  const mission = game.missions[0];
  assert.equal(mission.type, 'explore');
  assert.equal(mission.name, '访求');
  assert.equal('memberId' in mission, false, '任务不带 memberId');
  assert.equal('memberName' in mission, false);
  assert.equal(mission.targetType, 'policy');
  assert.equal(mission.targetId, null);
  assert.equal(mission.turnsLeft, 2);
  assert.equal(mission.totalTurns, 2);
  assert.equal(mission.cost, 6);
  assert.equal(game.polities.heqi.treasury, treasuryBefore - 6);
  assert.deepEqual(game.discoveries, INITIAL, '出发时尚未揭示新流派');
  // 出发日志：分类「典籍」，不带 discovery 新得标记，无人名
  const departure = game.chronicle.find((entry) => entry.category === '典籍' && entry.title.includes('未闻之制'));
  assert.ok(departure);
  assert.equal(departure.discovery, undefined);
  assert.equal(departure.discovered, undefined);
  assert.equal(/闻朔|幕僚/.test(departure.text), false);

  // 同 kind 在途时不能再派（即使旧 payload 传了 memberId 也不放行）；不同 kind 可并行
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'policy' }).ok, false);
  assert.equal(applyAction(game, { type: 'startExploration', memberId: 'wenshuo', kind: 'policy' }).ok, false);
  const second = applyAction(game, { type: 'startExploration', kind: 'tech' });
  assert.equal(second.ok, true, second.error);
  const third = applyAction(game, { type: 'startExploration', kind: 'culture' });
  assert.equal(third.ok, true, third.error);
  assert.equal(game.missions.length, 3);
  assert.deepEqual(game.missions.map((m) => m.targetType).sort(), ['culture', 'policy', 'tech']);
  assert.equal(game.missions.every((m) => m.targetId === null), true);
  assert.equal(game.missions.every((m) => !('memberId' in m)), true);

  // 第一季退朝：三项都仍在途
  assert.equal(endTurn(game).ok, true);
  assert.equal(game.missions.length, 3);
  assert.equal(game.missions.every((m) => m.turnsLeft === 1), true);
  assert.deepEqual(game.discoveries, INITIAL, '在途期间尚未揭示');

  // 第二季退朝：同时回朝，各按顺序得下一路
  const statsBefore = game.stats.missionsCompleted;
  assert.equal(endTurn(game).ok, true);
  assert.equal(game.missions.length, 0);
  assert.equal(game.stats.missionsCompleted, statsBefore + 3);
  assert.deepEqual(game.discoveries.policy, ['governance', 'livelihood']);
  assert.deepEqual(game.discoveries.tech, ['farming', 'learning']);
  assert.deepEqual(game.discoveries.culture, ['c_writing', 'c_learning']);
  assert.equal(new Set(game.discoveries.policy).size, game.discoveries.policy.length, 'discoveries 不应重复');
  assert.equal(getUnknownBranches(game, 'policy').some((b) => b.id === 'livelihood'), false);
  assert.ok(getUnknownBranches(game, 'policy').length > 0);

  // 日志：新得条目带 discovery 与 discovered 标记，文案无人名
  const entry = game.chronicle.find((item) => item.discovery && item.discovery.kind === 'policy');
  assert.ok(entry, '新得流派应写入编年');
  assert.deepEqual(entry.discovery, { kind: 'policy', branchId: 'livelihood' });
  assert.equal(entry.discovered, true);
  assert.equal(entry.category, '典籍');
  assert.match(entry.title, /访求/);
  assert.ok(entry.title.includes(expected.name));
  assert.equal(/闻朔|禾叟|幕僚/.test(entry.text), false, '编年不再写人名');
  assert.equal(entry.text.includes('所遣之人'), true);
  assert.ok(entry.text.includes(expected.name));
  assert.ok(entry.text.includes(expected.blurb), '应写明卷首语');
  assert.ok(entry.text.includes('未闻之制'));
  // 只有到回朝那一季才出现标记（新局 turn=1，两季后退朝结算于 turn=2）
  assert.equal(entry.turn, 2);

  // 奏报写明所得流派名称/卷首语，无人名
  const worldText = sectionText(game.lastReport, 'world');
  assert.ok(worldText.includes(expected.name));
  assert.ok(worldText.includes(expected.blurb));
  assert.ok(worldText.includes('所遣之人'));
  assert.equal(/闻朔|禾叟|幕僚/.test(worldText), false);
  // 三类各有一条新得
  assert.equal(game.chronicle.filter((e) => e.discovery).length, 3);
});

test('访求不看人：按未闻流派既定顺序逐一揭示，返回分支对象或 null', () => {
  const game = fresh();
  // 顺序 = 分支 order 最小者；初始已知流派被跳过
  assert.equal(pickExploreBranch(game, 'policy').id, 'livelihood');
  assert.equal(pickExploreBranch(game, 'tech').id, 'learning');
  assert.equal(pickExploreBranch(game, 'culture').id, 'c_learning');
  // 多次调用同结果，不随机、不改状态
  const before = JSON.stringify(game);
  assert.equal(pickExploreBranch(game, 'policy').id, pickExploreBranch(game, 'policy').id);
  assert.equal(JSON.stringify(game), before, 'pickExploreBranch 不应改动状态');
  // 返回分支对象
  const picked = pickExploreBranch(game, 'policy');
  assert.equal(typeof picked, 'object');
  assert.equal(picked.id, 'livelihood');
  assert.equal(typeof picked.name, 'string');
  assert.equal(typeof picked.order, 'number');
  assert.equal(typeof picked.blurb, 'string');
  assert.equal(pickExploreBranch(game, '不是kind'), null);
  assert.equal(pickExploreBranch(game, { tags: ['law'] }, 'policy'), null, '旧带人物的调用不会抛错');

  // 逐一揭示：同 kind 连续访求，依次得到 order 递增的未闻流派
  const order = getUnknownBranches(game, 'policy').map((b) => b.id);
  const g = fresh(43);
  g.polities.heqi.treasury = 500;
  for (let i = 0; i < 3; i += 1) {
    assert.equal(applyAction(g, { type: 'startExploration', kind: 'policy' }).ok, true);
    endTurn(g);
    endTurn(g);
  }
  assert.deepEqual(g.discoveries.policy, ['governance', ...order.slice(0, 3)]);
  const reveals = g.chronicle.filter((e) => e.discovery?.kind === 'policy').map((e) => e.discovery.branchId);
  assert.deepEqual(reveals, order.slice(0, 3));
  // 其它类不受影响
  assert.deepEqual(g.discoveries.culture, ['c_writing']);
  assert.deepEqual(g.discoveries.tech, ['farming']);

  // 无未知流派返回 null
  const full = fresh();
  full.discoveries.policy = Object.keys(POLICY_BRANCHES);
  assert.equal(pickExploreBranch(full, 'policy'), null);
});

test('missionBlockers 新签名：访求阻断（无未闻/同 kind 在途/未知 kind）、失败不改状态、既有出使与调查阻断', () => {
  const game = fresh();
  game.discoveries.policy = Object.keys(POLICY_BRANCHES);
  const blockers = missionBlockers(game, 'explore', { kind: 'policy' });
  assert.ok(blockers.length > 0);
  assert.match(blockers.join('；'), /已无未闻之流派/);
  // 失败不改状态
  const before = JSON.stringify(game);
  const res = applyAction(game, { type: 'startExploration', kind: 'policy' });
  assert.equal(res.ok, false);
  assert.match(res.error, /已无未闻之流派/);
  assert.equal(JSON.stringify(game), before, '无未知流派时失败不得改动状态');

  // 其它 kind 仍可访求；派出后同 kind 在途被阻断，其它 kind 仍可派
  assert.deepEqual(missionBlockers(game, 'explore', { kind: 'tech' }), []);
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'tech' }).ok, true);
  const inFlight = missionBlockers(game, 'explore', { kind: 'tech' });
  assert.ok(inFlight.some((reason) => /在途/.test(reason)), `应提示同 kind 已有访求在途：${inFlight.join('；')}`);
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'tech' }).ok, false);
  assert.deepEqual(missionBlockers(game, 'explore', { kind: 'culture' }), []);

  // kind 必传且必须合法（新规则不再接受缺省 kind）
  assert.ok(missionBlockers(game, 'explore', {}).join('；').includes('未知的访求方向'));
  assert.ok(missionBlockers(game, 'explore', { kind: '不是kind' }).join('；').includes('未知的访求方向'));

  // 全部访尽 + 未知 kind 仍阻断
  const g2 = fresh();
  g2.discoveries.policy = Object.keys(POLICY_BRANCHES);
  g2.discoveries.culture = Object.keys(CULTURE_BRANCHES);
  g2.discoveries.tech = Object.keys(TECH_BRANCHES);
  for (const kind of ['policy', 'culture', 'tech']) {
    assert.ok(missionBlockers(g2, 'explore', { kind }).some((reason) => /已无未闻之流派/.test(reason)));
    assert.equal(applyAction(g2, { type: 'startExploration', kind }).ok, false);
  }
  assert.equal(missionBlockers(g2, 'explore', { kind: '不是kind' }).join('；').includes('未知的访求方向'), true);

  // 访求特判不得把 targetId 当邦国：既有出使逻辑保持
  const g3 = fresh();
  assert.ok(missionBlockers(g3, 'goodwill', { targetId: '不存在的邦国' }).includes('没有这个邦国'));
  assert.deepEqual(missionBlockers(g3, 'goodwill', { targetId: 'baize' }), []);
  // 调查检查未知对象、已有档案、在途
  assert.ok(missionBlockers(g3, 'investigate', { targetType: 'idea', targetId: '不存在的节点' }).includes('未知调查对象'));
  assert.deepEqual(missionBlockers(g3, 'investigate', { targetType: 'idea', targetId: 'kaoke' }), []);
  assert.equal(applyAction(g3, { type: 'startInvestigation', targetType: 'idea', targetId: 'kaoke' }).ok, true);
  assert.ok(missionBlockers(g3, 'investigate', { targetType: 'idea', targetId: 'kaoke' }).some((reason) => /正在调查此条/.test(reason)));
  g3.ideas.kaoke.investigated = true;
  assert.ok(missionBlockers(g3, 'investigate', { targetType: 'idea', targetId: 'kaoke' }).includes('此条已有调查档案'));
  // 旧签名多传 memberId：type 错位得到“未知任务类型”，不崩
  assert.deepEqual(missionBlockers(g3, 'wenshuo', 'explore', { kind: 'policy' }), ['未知任务类型']);
});

test('访求失败（方向非法/缺失、府库不足、同 kind 在途、已终局、无未闻）时不改状态；旧 memberId 不影响成败', () => {
  const cases = [];
  { const g = fresh(); cases.push(['未知方向', g, { type: 'startExploration', kind: 'magic' }]); }
  { const g = fresh(); cases.push(['缺少方向', g, { type: 'startExploration' }]); }
  { const g = fresh(); g.polities.heqi.treasury = 5; cases.push(['府库不足', g, { type: 'startExploration', kind: 'policy' }]); }
  {
    const g = fresh();
    g.missions.push({ id: 'm_exist', type: 'explore', name: '访求', targetType: 'policy', targetId: null, turnsLeft: 1, totalTurns: 2, cost: 6, startedTurn: 1 });
    cases.push(['同 kind 在途', g, { type: 'startExploration', kind: 'policy' }]);
  }
  { const g = fresh(); g.phase = 'ended'; cases.push(['已终局', g, { type: 'startExploration', kind: 'policy' }]); }
  { const g = fresh(); g.discoveries.tech = Object.keys(TECH_BRANCHES); cases.push(['科技已无未闻', g, { type: 'startExploration', kind: 'tech' }]); }
  for (const [label, g, action] of cases) {
    const before = JSON.stringify(g);
    const res = applyAction(g, action);
    assert.equal(res.ok, false, `${label} 应失败`);
    assert.equal(typeof res.error, 'string', label);
    assert.ok(res.error.length > 0, label);
    assert.equal(JSON.stringify(g), before, `${label}：失败不得改动状态`);
  }
  // 旧 payload 多传 memberId 且值已不存在：忽略之，是否成功只看新规则
  const g = fresh();
  const res = applyAction(g, { type: 'startExploration', memberId: '不存在的人', kind: 'policy' });
  assert.equal(res.ok, true, res.error);
  assert.equal(g.missions.length, 1);
  assert.equal('memberId' in g.missions[0], false);

  // 出使/调查失败同样不改状态（不再有人物因素）
  const g2 = fresh();
  g2.polities.heqi.treasury = 1;
  const before = JSON.stringify(g2);
  for (const action of [
    { type: 'sendEnvoy', targetId: 'baize', purpose: 'goodwill' },
    { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' },
    { type: 'startExploration', kind: 'policy' },
  ]) {
    const r = applyAction(g2, action);
    assert.equal(r.ok, false, action.type);
    assert.match(r.error, /府库不足/);
    assert.equal(JSON.stringify(g2), before, `${action.type} 府库不足失败不得改状态`);
  }
});

test('旧档 v1 迁移：已知流派 = 初始 ∪ 已有调查/非 locked 进度所在流派，不泄露全树', () => {
  const game = fresh(77);
  const legacy = JSON.parse(serializeGame(game));
  delete legacy.discoveries;
  legacy.version = 1;
  // 方略：生计的授田已调查；既非初始流派也不在初始已知里
  legacy.ideas.shoutian.investigated = true;
  legacy.ideas.shoutian.status = 'available';
  legacy.ideas.shoutian.investigation = { grade: 2, gradeName: '可用', memberId: 'heso', memberName: '禾叟', turn: 3 };
  // 文教：乡塾已调查；罗马法仅有非 locked 进度（无 investigated）
  legacy.ideas.culta_terakoya.investigated = true;
  legacy.ideas.culta_terakoya.investigation = { grade: 2, gradeName: '可用', memberId: 'qigu', memberName: '岐姑', turn: 3 };
  legacy.ideas.culta_roman_law.status = 'active';
  legacy.ideas.culta_roman_law.investigated = false;
  // 科技：都江堰已调查；造纸术转化在办（阶段进度）；轮作研习（初始流派，不新增）
  legacy.techs.techa_dujiangyan.investigated = true;
  legacy.techs.techa_dujiangyan.investigation = { grade: 2, gradeName: '可用', memberId: 'jichuan', memberName: '汲川', turn: 3 };
  legacy.techs.zaozhi.conversion.status = 'active';
  legacy.techs.lunzuo.studied = true;

  const loaded = deserializeGame(JSON.stringify(legacy));
  assert.equal(loaded.version, SAVE_VERSION);
  assert.equal(loaded.version, 3);
  assert.deepEqual(loaded.discoveries.policy, ['governance', 'livelihood']);
  assert.deepEqual(loaded.discoveries.culture, ['c_writing', 'c_learning', 'c_lawthought']);
  assert.deepEqual(loaded.discoveries.tech, ['farming', 'learning', 'water']);

  // 不把全树一次性暴露
  const exposed = [...loaded.discoveries.policy, ...loaded.discoveries.culture, ...loaded.discoveries.tech];
  for (const hidden of ['military', 'diplomacy', 'finance', 'c_belief', 'c_arts', 'medicine', 'materials', 'crafts']) {
    assert.equal(exposed.includes(hidden), false, `旧档迁移不应暴露 ${hidden}`);
  }
  assert.equal(loaded.discoveries.policy.length, 2);
  assert.equal(loaded.discoveries.culture.length, 3);
  assert.equal(loaded.discoveries.tech.length, 3);

  // 进度保留，且按规则可见
  assert.equal(loaded.ideas.shoutian.investigated, true);
  assert.equal(loaded.ideas.shoutian.status, 'available');
  assert.equal(loaded.ideas.culta_roman_law.status, 'active');
  assert.equal(loaded.ideas.culta_roman_law.investigated, false);
  assert.equal(loaded.techs.zaozhi.conversion.status, 'active');
  // v1→2→3：team 与调查记录中的人物字段被清掉，档案评级/进度保留
  assert.equal('team' in loaded, false, '迁移后不再有 team');
  assert.deepEqual(loaded.ideas.shoutian.investigation, { grade: 2, gradeName: '可用', turn: 3 });
  assert.equal('memberId' in loaded.ideas.shoutian.investigation, false);
  assert.equal('memberName' in loaded.ideas.shoutian.investigation, false);
  assert.deepEqual(loaded.techs.techa_dujiangyan.investigation, { grade: 2, gradeName: '可用', turn: 3 });
  assert.equal('memberId' in loaded.techs.techa_dujiangyan.investigation, false);
  assert.equal(isBranchDiscovered(loaded, 'culture', 'c_lawthought'), true);
  assert.ok(visibleIdeaNodes(loaded, 'culture', 'c_lawthought').some((n) => n.id === 'culta_roman_law'), '仅有非 locked 进度的节点也应可见');
  assert.ok(visibleIdeaNodes(loaded, 'policy', 'livelihood').some((n) => n.id === 'shoutian'));
  assert.ok(visibleIdeaNodes(loaded, 'culture', 'c_learning').some((n) => n.id === 'culta_terakoya'));
  assert.ok(getUnknownBranches(loaded, 'policy').some((b) => b.id === 'military'), '未涉及的流派仍应未知');
  // 迁移后再次往返稳定
  const again = deserializeGame(serializeGame(loaded));
  assert.deepEqual(again.discoveries, loaded.discoveries);
  assert.equal(again.version, 3);
  assert.equal('team' in again, false);

  // 无任何进度的旧档：只保留初始流派
  const bare = JSON.parse(serializeGame(fresh(78)));
  delete bare.discoveries;
  bare.version = 1;
  const migratedBare = deserializeGame(JSON.stringify(bare));
  assert.equal(migratedBare.version, 3);
  assert.deepEqual(migratedBare.discoveries, INITIAL);

  // 派生函数容忍缺字段
  assert.deepEqual(deriveDiscoveriesFromProgress({}), INITIAL);
  assert.deepEqual(deriveDiscoveriesFromProgress(null), INITIAL);
  assert.deepEqual(deriveDiscoveriesFromProgress(undefined), INITIAL);
  assert.deepEqual(deriveDiscoveriesFromProgress({ ideas: null, techs: null }), INITIAL);
});

test('直接反序列化缺少 discoveries 的新格式对象、手动构造对象与 addMissingContent 都稳健', () => {
  // (a) 当前版本但缺 discoveries、无进度 → 初始值
  const raw1 = JSON.parse(serializeGame(fresh(88)));
  delete raw1.discoveries;
  assert.equal(raw1.version, 3);
  const loaded1 = deserializeGame(JSON.stringify(raw1));
  assert.equal(loaded1.version, 3);
  assert.deepEqual(loaded1.discoveries, INITIAL);

  // (b) v2 旧档、缺 discoveries、带进度 → 迁移 2→3 后再补齐为 初始 ∪ 进度所在流派
  const g2 = fresh(89);
  g2.ideas.shoutian.investigated = true;
  g2.ideas.shoutian.status = 'available';
  g2.techs.techa_dujiangyan.studied = true;
  g2.ideas.culta_terakoya.status = 'enacting';
  const raw2 = JSON.parse(serializeGame(g2));
  delete raw2.discoveries;
  raw2.version = 2;
  const loaded2 = deserializeGame(JSON.stringify(raw2));
  assert.equal(loaded2.version, 3);
  assert.equal('team' in loaded2, false);
  assert.deepEqual(loaded2.discoveries.policy, ['governance', 'livelihood']);
  assert.deepEqual(loaded2.discoveries.culture, ['c_writing', 'c_learning']);
  assert.deepEqual(loaded2.discoveries.tech, ['farming', 'water']);

  // (c) 手动构造的新对象缺 discoveries：读取 API 本身也稳健（不依赖反序列化）
  const hand = fresh(90);
  delete hand.discoveries;
  assert.deepEqual(getKnownBranches(hand, 'policy').map((b) => b.id), ['governance']);
  assert.equal(isBranchDiscovered(hand, 'tech', 'farming'), true);
  assert.equal(isBranchDiscovered(hand, 'tech', 'water'), false);
  assert.equal(getUnknownBranches(hand, 'tech').some((b) => b.id === 'water'), true);
  assert.deepEqual(getVisiblePolityForms(hand).map((f) => f.id), ['tribal']);
  // 缺失 discoveries 时启动访求与正常揭示也工作
  assert.equal(applyAction(hand, { type: 'startExploration', kind: 'policy' }).ok, true);
  endTurn(hand);
  endTurn(hand);
  assert.equal(isBranchDiscovered(hand, 'policy', 'livelihood'), true, '按未闻流派既定顺序揭示');
  assert.ok(Array.isArray(hand.discoveries.policy));

  // (d) addMissingContent 补齐、去重、剔除非法项并排序
  const dirty = fresh(91);
  delete dirty.discoveries;
  dirty.ideas.shoutian.investigated = true;
  dirty.ideas.shoutian.status = 'available';
  dirty.discoveries = {
    policy: ['governance', 'governance', 'livelihood', 'not-a-branch', 42, null],
    culture: 'oops',
    tech: ['farming', 'farming', null, ''],
  };
  dirty.team = { wenshuo: { id: 'wenshuo', busyMissionId: 'm1', missionsDone: 2 } };
  dirty.missions = [{ id: 'm1', type: 'investigate', name: '调查', targetType: 'idea', targetId: 'kaoke', memberId: 'wenshuo', memberName: '闻朔', turnsLeft: 1, totalTurns: 2, cost: 8, startedTurn: 1 }];
  dirty.ideas.kaoke.investigation = { grade: 2, gradeName: '可用', memberId: 'wenshuo', memberName: '闻朔', turn: 1 };
  addMissingContent(dirty);
  assert.equal(dirty.version, 3);
  assert.equal('team' in dirty, false, 'addMissingContent 会删除残留 team');
  assert.equal('memberId' in dirty.missions[0], false);
  assert.equal('memberName' in dirty.missions[0], false);
  assert.equal('memberId' in dirty.ideas.kaoke.investigation, false);
  assert.equal('memberName' in dirty.ideas.kaoke.investigation, false);
  assert.deepEqual(dirty.discoveries.policy, ['governance', 'livelihood']);
  assert.deepEqual(dirty.discoveries.culture, ['c_writing']);
  assert.deepEqual(dirty.discoveries.tech, ['farming']);
  // 幂等
  const once = JSON.stringify(dirty.discoveries);
  addMissingContent(dirty);
  assert.equal(JSON.stringify(dirty.discoveries), once);

  // (e) addMissingContent 对 v1 旧对象（无 discoveries）直接调用也派生且升版
  const oldRaw = JSON.parse(serializeGame(fresh(92)));
  delete oldRaw.discoveries;
  oldRaw.version = 1;
  oldRaw.techs.techa_dujiangyan.studied = true;
  oldRaw.ideas.culta_terakoya.status = 'active';
  addMissingContent(oldRaw);
  assert.equal(oldRaw.version, 3);
  assert.deepEqual(oldRaw.discoveries.tech, ['farming', 'water']);
  assert.deepEqual(oldRaw.discoveries.culture, ['c_writing', 'c_learning']);
  assert.deepEqual(oldRaw.discoveries.policy, ['governance']);
});

test('访求任务展示名在 discovery、diplomacy 与 ui/parts 中一致，且不影响既有任务命名', () => {
  const game = fresh();
  for (const [kind, expected] of [['policy', '未闻之制'], ['culture', '未闻之文'], ['tech', '未闻之术']]) {
    assert.equal(exploreMissionTargetName(kind), expected);
    const mission = { type: 'explore', name: '访求', targetType: kind, targetId: null };
    assert.equal(missionTargetName(game, 'explore', mission), expected);
    assert.equal(partsMissionTargetName(game, mission), expected);
  }
  // 在途访求：奏报提示也使用同一文案
  const g = fresh();
  assert.equal(applyAction(g, { type: 'startExploration', kind: 'culture' }).ok, true);
  endTurn(g);
  const worldText = sectionText(g.lastReport, 'world');
  assert.ok(worldText.includes('未闻之文'));
  assert.ok(worldText.includes('所遣之人'));
  assert.ok(worldText.includes('仍在为'));
  assert.equal(/闻朔|幕僚/.test(worldText), false, '在途提示不再有幕僚/人名');
  // 既有任务目标名不变
  const investigate = { type: 'investigate', targetType: 'idea', targetId: 'bianhu' };
  assert.equal(missionTargetName(game, 'investigate', investigate), IDEA_MAP.bianhu.name);
  assert.equal(partsMissionTargetName(game, investigate), IDEA_MAP.bianhu.name);
  const investigateTech = { type: 'investigate', targetType: 'tech', targetId: 'lunzuo' };
  assert.equal(missionTargetName(game, 'investigate', investigateTech), TECH_MAP.lunzuo.name);
  assert.equal(partsMissionTargetName(game, investigateTech), TECH_MAP.lunzuo.name);
  const envoy = { type: 'goodwill', targetId: 'baize' };
  assert.equal(missionTargetName(game, 'goodwill', envoy), game.polities.baize.name);
  assert.equal(partsMissionTargetName(game, envoy), game.polities.baize.name);
  assert.equal(partsMissionTargetName(game, null), '—');
});

test('访求到期时已无未知流派：优雅空返、不崩、不写 discovery 标记', () => {
  const game = fresh(61);
  const allPolicy = Object.keys(POLICY_BRANCHES);
  // 只留生计一个未知流派
  game.discoveries.policy = allPolicy.filter((id) => id !== 'livelihood');
  assert.deepEqual(getUnknownBranches(game, 'policy').map((b) => b.id), ['livelihood']);
  assert.equal(applyAction(game, { type: 'startExploration', kind: 'policy' }).ok, true);
  // 出发后、回朝前，该流派已由别的途径补齐
  game.discoveries.policy = [...allPolicy];
  const before = game.chronicle.length;
  assert.doesNotThrow(() => { endTurn(game); endTurn(game); });
  assert.equal(game.missions.length, 0);
  assert.equal('team' in game, false);
  assert.equal(game.stats.missionsCompleted >= 1, true);
  const since = game.chronicle.slice(before);
  assert.equal(since.some((entry) => entry.discovery), false, '空返不得写新得流派标记');
  const emptyLog = since.find((entry) => entry.category === '典籍' && /空返/.test(entry.title));
  assert.ok(emptyLog, '应留下一条说明性日志');
  assert.ok(emptyLog.text.includes('所遣之人'));
  assert.equal(/闻朔|幕僚/.test(emptyLog.text), false);
  assert.match(emptyLog.text, /已无未闻之流派/);
  const worldText = sectionText(game.lastReport, 'world');
  assert.match(worldText, /空返/);
  assert.match(worldText, /已无未闻之流派/);
  // 已知列表读取时始终按分支 order 排序，且不丢流派
  const knownIds = getKnownBranches(game, 'policy').map((b) => b.id);
  assert.equal(knownIds.length, allPolicy.length);
  assert.deepEqual([...knownIds].sort(), [...allPolicy].sort());
  const knownOrders = knownIds.map((id) => Number(POLICY_BRANCHES[id].order));
  assert.deepEqual(knownOrders, [...knownOrders].sort((a, b) => a - b));
});

test('可见性只是显示规则：隐藏节点的既有调查/研习动作照常可走，既有调查/出使行为不被访求改动', () => {
  const game = fresh(52);
  // 考课上计：第 2 层且编户尚未在行 → 隐藏
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.kaoke), false);
  const inv = applyAction(game, { type: 'startInvestigation', targetType: 'idea', targetId: 'kaoke' });
  assert.equal(inv.ok, true, inv.error);
  endTurn(game);
  endTurn(game);
  assert.equal(game.ideas.kaoke.investigated, true, '隐藏节点仍能由既有调查动作查得');
  assert.equal(game.ideas.kaoke.status, 'available');
  assert.equal(isIdeaNodeVisible(game, IDEA_MAP.kaoke), true, '调查后节点因进度可见');

  // 科技：第 2 层隐藏节点仍可调查；研习仍按既有前置规则（不因可见性放行或新增阻断）
  const g2 = fresh(53);
  assert.equal(isTechNodeVisible(g2, TECH_MAP.zhongli), false);
  assert.equal(applyAction(g2, { type: 'startInvestigation', targetType: 'tech', targetId: 'zhongli' }).ok, true);
  endTurn(g2);
  endTurn(g2);
  assert.equal(g2.techs.zhongli.investigated, true, '隐藏科技仍能由既有调查动作查得');
  g2.polities.heqi.knowledge = 999;
  const blocked = applyAction(g2, { type: 'studyTech', techId: 'zhongli' });
  assert.equal(blocked.ok, false);
  assert.match(blocked.error, /轮作休耕/, '前置未研习仍按原规则阻断');
  g2.techs.lunzuo.studied = true;
  const studied = applyAction(g2, { type: 'studyTech', techId: 'zhongli' });
  assert.equal(studied.ok, true, studied.error);
  assert.equal(g2.techs.zhongli.studied, true);
  assert.equal(isTechNodeVisible(g2, TECH_MAP.shuilun), true, '重犁研习后水轮按规则可见');

  // 访求动作存在后，调查与出使的阻断/通过逻辑不变
  const g3 = fresh(54);
  assert.deepEqual(missionBlockers(g3, 'investigate', { targetType: 'idea', targetId: 'shoutian' }), []);
  assert.deepEqual(missionBlockers(g3, 'goodwill', { targetId: 'baize' }), []);
  assert.equal(applyAction(g3, { type: 'startInvestigation', targetType: 'idea', targetId: 'shoutian' }).ok, true);
  endTurn(g3);
  endTurn(g3);
  assert.equal(g3.ideas.shoutian.investigated, true);
  assert.equal(g3.ideas.shoutian.investigation.grade, 2, '无制度调查加成时评“可用”，不再看任何人物');
});

test('奏报 line 第三参：显式标要事才带 important:true，未标记/important:false 行保持原样', () => {
  const report = createReport(fresh(300));
  report.line('projects', '例行进度 50%');
  report.line('projects', '要事', { important: true });
  report.line('world', '不重要', { important: false });
  report.line('world', '空标记', {});
  report.line('events', 2026);
  report.line('society', '再要事', { important: true });

  const projects = linesOf(report, 'projects');
  assert.deepEqual(projects[0], { text: '例行进度 50%' }, '不传 flags 时保持 { text } 原样');
  assert.equal(Boolean(projects[0].important), false);
  assert.deepEqual(projects[1], { text: '要事', important: true });
  assert.deepEqual(linesOf(report, 'world'), [{ text: '不重要' }, { text: '空标记' }], 'important:false 不写入标记');
  assert.deepEqual(linesOf(report, 'events')[0], { text: '2026' }, 'text 仍转为字符串');
  assert.equal(linesOf(report, 'society')[0].important, true);

  // 存档/派发前的纯数据 JSON 往返仍保留 important
  const round = JSON.parse(JSON.stringify(report));
  assert.equal(linesOf(round, 'society')[0].important, true);
  assert.equal('important' in linesOf(round, 'projects')[0], false);
  assert.throws(() => report.line('不存在的分节', 'x'), /未知奏报分节/);
});

test('结算奏报：调查/访求回朝、项目告成与和议结果标要事；例行岁计与在途进度不标', () => {
  // 调查：在途提示不标，回朝行标要事；财政例行数字不标
  const g1 = fresh(301);
  assert.equal(applyAction(g1, { type: 'startInvestigation', targetType: 'idea', targetId: 'bianhu' }).ok, true);
  let res = endTurn(g1);
  const invProgress = linesOf(res.report, 'world').find((line) => line.text.includes('仍在为'));
  assert.ok(invProgress);
  assert.equal(Boolean(invProgress.important), false, '调查在途提示不算要事');
  res = endTurn(g1);
  const invBack = linesOf(res.report, 'world').find((line) => line.text.includes('回朝，呈上'));
  assert.ok(invBack);
  assert.equal(invBack.important, true, '调查回朝应标要事');
  for (const line of linesOf(res.report, 'treasury')) assert.equal(Boolean(line.important), false, `例行岁计不得标要事：${line.text}`);
  for (const line of linesOf(res.report, 'society').filter((l) => /^(地方|人心)：/.test(l.text))) {
    assert.equal(Boolean(line.important), false, `常规人心/地方数值不得标要事：${line.text}`);
  }

  // 访求：在途不标，所得标要事
  const g2 = fresh(302);
  assert.equal(applyAction(g2, { type: 'startExploration', kind: 'policy' }).ok, true);
  let r2 = endTurn(g2);
  const exploreProgress = linesOf(r2.report, 'world').find((line) => line.text.includes('仍在为') && line.text.includes('未闻之制'));
  assert.ok(exploreProgress);
  assert.equal(Boolean(exploreProgress.important), false, '访求在途提示不算要事');
  r2 = endTurn(g2);
  const exploreBack = linesOf(r2.report, 'world').find((line) => line.text.includes('访得'));
  assert.ok(exploreBack);
  assert.equal(exploreBack.important, true, '访求所得应标要事');
  for (const line of linesOf(r2.report, 'treasury')) assert.equal(Boolean(line.important), false);
  for (const line of linesOf(r2.report, 'projects')) assert.equal(Boolean(line.important), false, '无项目告成时项目节无要事');

  // 项目告成：每季进度行不标；告成行标要事
  const g3 = fresh(303);
  g3.ideas.bianhu.investigated = true;
  g3.ideas.bianhu.status = 'available';
  assert.equal(applyAction(g3, { type: 'enactIdea', ideaId: 'bianhu', selection: 'hereditary', structure: 'council' }).ok, true);
  let completed = false;
  for (let i = 0; i < 30 && g3.projects.length > 0; i += 1) {
    const rr = endTurn(g3);
    const projectLines = linesOf(rr.report, 'projects');
    for (const line of projectLines.filter((l) => l.text.includes('进度'))) {
      assert.equal(Boolean(line.important), false, `每季进度不得标要事：${line.text}`);
    }
    const doneLine = projectLines.find((l) => l.text.includes('已在行') || l.text.includes('走样了'));
    if (doneLine) {
      assert.equal(doneLine.important, true, '政策告成/走样应标要事');
      completed = true;
      break;
    }
  }
  assert.equal(completed, true, '编户齐民应能在 30 季内告成');

  // 和议结果：成功行标要事（offerPeace 传入的 report 也遵守同一契约）
  const g4 = fresh(304);
  g4.wars.push({
    id: 'w_test', attackerId: 'heqi', defenderId: 'chiling', playerIsAttacker: true, aggressorId: 'heqi', aim: 'tribute',
    enemyAim: null, playerScore: 100, rounds: 3, playerExhaustion: 10, enemyExhaustion: 100, startedTurn: 1,
    status: 'active', history: [], campaignProjectId: null,
  });
  const peaceReport = createReport(g4);
  const peace = offerPeace(g4, 'w_test', 'tribute', null, peaceReport);
  assert.equal(peace.ok, true, peace.error);
  const peaceLine = linesOf(peaceReport, 'world').find((line) => line.text.includes('纳贡'));
  assert.ok(peaceLine);
  assert.equal(peaceLine.important, true, '和战结果应标要事');
});
