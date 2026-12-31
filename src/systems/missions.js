import { clamp, round1 } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { addLog, addStat } from './state.js';
import { investigationGradeFor, INVESTIGATION_GRADES } from './org.js';
import { getPlayerPolity } from './effects.js';
import { acceptanceInfo, goodwillGain, missionTargetName } from './diplomacy.js';
import { mergePolities } from './world.js';
import { applyFactionShifts, changeLegitimacy } from './social.js';
import { relationOf } from './selectors.js';
import { realmName } from '../core/util.js';
import { DISCOVERY_KINDS, pickExploreBranch, discoverBranch } from './discovery.js';

function addRelation(game, a, b, delta) {
  if (!game.relations[a] || !(b in game.relations[a])) return 0;
  const before = game.relations[a][b];
  const next = clamp(before + delta, -100, 100);
  game.relations[a][b] = next;
  game.relations[b][a] = next;
  return next - before;
}

function resolveInvestigation(game, mission, report) {
  const isTech = mission.targetType === 'tech';
  const node = isTech ? TECH_MAP[mission.targetId] : IDEA_MAP[mission.targetId];
  const state = isTech ? game.techs[mission.targetId] : game.ideas[mission.targetId];
  if (!node || !state) return;
  // v3：档案等级只看制度（investigationBonus），不再有幕僚专长；档案不再写人名。
  const grade = investigationGradeFor(game, node);
  const gradeInfo = INVESTIGATION_GRADES[grade];
  state.investigated = true;
  state.investigation = {
    grade,
    gradeName: gradeInfo.name,
    turn: game.turn,
  };
  if (!isTech && state.status === 'locked') state.status = 'available';
  const player = getPlayerPolity(game);
  player.knowledge = round1(player.knowledge + gradeInfo.knowledge);
  const title = `${node.name}·调查`;
  const text = `所遣之人回朝，呈上${title}档案，评为“${gradeInfo.name}”；得学识 ${gradeInfo.knowledge}。`;
  addLog(game, '调查', title, text);
  report.line('world', text, { important: true });
}

function resolveGoodwill(game, mission, report) {
  const target = game.polities[mission.targetId];
  if (!target || !target.alive) return;
  const { gain, factors } = goodwillGain(game, mission.targetId);
  const actual = addRelation(game, game.playerId, target.id, gain);
  const text = `使者出使${target.name}，修好而归：邦交 ${actual >= 0 ? '+' : '−'}${Math.abs(actual)}（${factors.map((f) => `${f.label}${f.value >= 0 ? '+' : '−'}${Math.abs(f.value)}`).join('、')}）。`;
  addLog(game, '外交', `出使${target.name}`, text);
  report.line('world', text);
}

function resolveExplore(game, mission, report) {
  const kind = mission.targetType;
  const info = DISCOVERY_KINDS[kind];
  if (!info) {
    // 旧档或手工构造的 mission 可能缺少/写错方向：不崩，只记一条说明。
    const text = '所遣之人负笈归来，此行未访得任何典籍。';
    addLog(game, '典籍', '访求·无所得', text);
    report.line('world', text, { important: true });
    return;
  }
  // v3：不看人，按未闻流派的既定顺序（分支 order 最小者）得下一路。
  const branch = pickExploreBranch(game, kind);
  if (!branch) {
    // 边界：出发时还有未知流派，回朝时已无未闻（正常流程会被 blocker 挡住）。
    const text = `所遣之人负笈归来：${info.name}一途已无未闻之流派，此行空返。`;
    addLog(game, '典籍', '访求·空返', text);
    report.line('world', text, { important: true });
    return;
  }
  discoverBranch(game, kind, branch.id);
  const title = `访求·新得《${branch.name}》`;
  const text = `所遣之人负笈归来，访得《${branch.name}》一${info.unit}（${info.unknownName}）。${branch.blurb || ''}此后可于${info.name}中查阅。`;
  addLog(game, '典籍', title, text, { discovery: { kind, branchId: branch.id }, discovered: true });
  report.line('world', text, { important: true });
}

function resolveNegotiation(game, mission, report) {
  const target = game.polities[mission.targetId];
  if (!target || !target.alive) return;
  const kind = mission.type === 'accession' ? 'accession' : 'union';
  const info = acceptanceInfo(game, target.id, kind);
  const label = kind === 'accession' ? '内附' : '议盟';
  if (!info.met) {
    const penalty = kind === 'accession' ? 6 : 4;
    const actual = addRelation(game, game.playerId, target.id, -penalty);
    const text = `${target.name}拒绝了${label}之议（使者所陈，对方意向 ${info.score}，所需 ${info.threshold}；邦交 ${actual}）。`;
    addLog(game, '外交', `${label}未成`, text);
    report.line('world', text, { important: true });
    return;
  }
  const targetName = target.name;
  const priorRelation = relationOf(game, game.playerId, target.id);
  mergePolities(game, target.id, game.playerId, kind, { keepMissionId: mission.id, report });
  // 主动归附与盟约合并都会带来一点名分收益，但后者更依赖精英合作。
  const legit = kind === 'accession' ? 1.5 : 1;
  changeLegitimacy(game, game.playerId, legit);
  const factionParts = kind === 'accession'
    ? applyFactionShifts(game, game.playerId, { commoners: 1, nobles: 1 }, 1)
    : applyFactionShifts(game, game.playerId, { nobles: 1, scholars: 2, commoners: 1 }, 1);
  const realm = realmName(game);
  const text = `${targetName}${kind === 'accession' ? '举部内附' : `与${realm}盟誓合并`}：其地并入${realm}，原有自治与旧族体面得以保留（原邦交 ${priorRelation}）。${factionParts.length ? `派系：${factionParts.join('，')}。` : ''}`;
  addLog(game, '外交', `${targetName}${kind === 'accession' ? '内附' : '合并'}`, text);
  report.line('world', text, { important: true });
}

/**
 * 推进所有任务。每个任务在回朝当季结算；任务成本在派出时支付。
 * v3：任务不占人、没有 memberId；完成后只计 missionsCompleted 并移出列表。
 */
export function resolveMissions(game, report) {
  if (game.missions.length === 0) return;
  const resolved = new Set();
  const snapshot = [...game.missions];
  for (const mission of snapshot) {
    if (!game.missions.some((m) => m.id === mission.id)) continue;
    mission.turnsLeft -= 1;
    const targetName = missionTargetName(game, mission.type, mission);
    if (mission.turnsLeft > 0) {
      report.line('world', `所遣之人仍在为“${targetName}”奔走，约余 ${mission.turnsLeft} 季。`);
      continue;
    }
    if (mission.type === 'investigate') resolveInvestigation(game, mission, report);
    else if (mission.type === 'explore') resolveExplore(game, mission, report);
    else if (mission.type === 'goodwill') resolveGoodwill(game, mission, report);
    else if (mission.type === 'accession' || mission.type === 'union') resolveNegotiation(game, mission, report);
    addStat(game, 'missionsCompleted', 1);
    resolved.add(mission.id);
  }
  if (resolved.size > 0) game.missions = game.missions.filter((m) => !resolved.has(m.id));
}
