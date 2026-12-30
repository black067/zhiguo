import { clamp, round1 } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { TECH_MAP } from '../content/techs.js';
import { addLog, addStat } from './state.js';
import { investigationGradeFor, INVESTIGATION_GRADES } from './org.js';
import { getPlayerPolity } from './effects.js';
import { acceptanceInfo, goodwillGain, memberOf, missionTargetName } from './diplomacy.js';
import { mergePolities } from './world.js';
import { applyFactionShifts, changeLegitimacy } from './social.js';
import { relationOf } from './selectors.js';
import { realmName } from '../core/util.js';

function addRelation(game, a, b, delta) {
  if (!game.relations[a] || !(b in game.relations[a])) return 0;
  const before = game.relations[a][b];
  const next = clamp(before + delta, -100, 100);
  game.relations[a][b] = next;
  game.relations[b][a] = next;
  return next - before;
}

function freeMember(game, mission) {
  const memberState = game.team[mission.memberId];
  if (memberState && memberState.busyMissionId === mission.id) memberState.busyMissionId = null;
  if (memberState) memberState.missionsDone = (memberState.missionsDone || 0) + 1;
}

function resolveInvestigation(game, mission, report) {
  const member = memberOf(mission.memberId);
  const isTech = mission.targetType === 'tech';
  const node = isTech ? TECH_MAP[mission.targetId] : IDEA_MAP[mission.targetId];
  const state = isTech ? game.techs[mission.targetId] : game.ideas[mission.targetId];
  if (!node || !state) return;
  const grade = investigationGradeFor(game, member, node);
  const gradeInfo = INVESTIGATION_GRADES[grade];
  state.investigated = true;
  state.investigation = {
    grade,
    gradeName: gradeInfo.name,
    memberId: mission.memberId,
    memberName: member?.name || '幕僚',
    turn: game.turn,
  };
  if (!isTech && state.status === 'locked') state.status = 'available';
  const player = getPlayerPolity(game);
  player.knowledge = round1(player.knowledge + gradeInfo.knowledge);
  const title = `${node.name}·调查`;
  const text = `${member?.name || '幕僚'}回朝，呈上${title}档案，评为“${gradeInfo.name}”；得学识 ${gradeInfo.knowledge}。`;
  addLog(game, '调查', title, text);
  report.line('world', text);
}

function resolveGoodwill(game, mission, report) {
  const member = memberOf(mission.memberId);
  const target = game.polities[mission.targetId];
  if (!target || !target.alive) return;
  const { gain, factors } = goodwillGain(game, mission.memberId, mission.targetId);
  const actual = addRelation(game, game.playerId, target.id, gain);
  const text = `${member?.name || '使节'}出使${target.name}，修好而归：邦交 ${actual >= 0 ? '+' : '−'}${Math.abs(actual)}（${factors.map((f) => `${f.label}${f.value >= 0 ? '+' : '−'}${Math.abs(f.value)}`).join('、')}）。`;
  addLog(game, '外交', `出使${target.name}`, text);
  report.line('world', text);
}

function resolveNegotiation(game, mission, report) {
  const member = memberOf(mission.memberId);
  const target = game.polities[mission.targetId];
  if (!target || !target.alive) return;
  const kind = mission.type === 'accession' ? 'accession' : 'union';
  const info = acceptanceInfo(game, target.id, kind, mission.memberId);
  const label = kind === 'accession' ? '内附' : '议盟';
  if (!info.met) {
    const penalty = kind === 'accession' ? 6 : 4;
    const actual = addRelation(game, game.playerId, target.id, -penalty);
    const text = `${target.name}拒绝了${label}之议（${member?.name || '使节'}所陈，对方意向 ${info.score}，所需 ${info.threshold}；邦交 ${actual}）。`;
    addLog(game, '外交', `${label}未成`, text);
    report.line('world', text);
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
  report.line('world', text);
}

/**
 * 推进所有幕僚任务。每个任务在回朝当季结算；任务成本在派出时支付。
 */
export function resolveMissions(game, report) {
  if (game.missions.length === 0) return;
  const resolved = new Set();
  const snapshot = [...game.missions];
  for (const mission of snapshot) {
    if (!game.missions.some((m) => m.id === mission.id)) continue;
    mission.turnsLeft -= 1;
    const member = memberOf(mission.memberId);
    const targetName = missionTargetName(game, mission.type, mission);
    if (mission.turnsLeft > 0) {
      report.line('world', `${member?.name || '幕僚'}仍在为“${targetName}”奔走，约余 ${mission.turnsLeft} 季。`);
      continue;
    }
    if (mission.type === 'investigate') resolveInvestigation(game, mission, report);
    else if (mission.type === 'goodwill') resolveGoodwill(game, mission, report);
    else if (mission.type === 'accession' || mission.type === 'union') resolveNegotiation(game, mission, report);
    freeMember(game, mission);
    addStat(game, 'missionsCompleted', 1);
    resolved.add(mission.id);
  }
  if (resolved.size > 0) game.missions = game.missions.filter((m) => !resolved.has(m.id));
}
