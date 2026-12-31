import { clamp, round1 } from '../core/util.js';
import { IDEA_MAP } from '../content/ideas.js';
import { POLITY_FORMS } from '../content/polities.js';
import { addLog, addStat } from './state.js';
import { realmName } from '../core/util.js';
import { applyFactionShifts, changeLegitimacy, grantFormUnlocks, grantUnlocks, orgFactionShifts, syncOptionUnlocks } from './social.js';

/**
 * 项目类型注册表。新增一种执行项目（例如“修路”“传教”“设驿站”）只需：
 *   registerProjectKind('road', { complete(game, project, report) { ... }, abort(game, project) { ... } })
 * 并让 actions/turn 用同一套立项/推进机制创建它。无需修改本项目分发器。
 */
export const PROJECT_KIND_REGISTRY = new Map();

export function registerProjectKind(kind, handler) {
  if (!handler || typeof handler !== 'object') throw new Error(`项目处理器必须是对象：${kind}`);
  PROJECT_KIND_REGISTRY.set(kind, handler);
}

export function projectScore(project) {
  return clamp(0.55 * project.quality + 0.45 * (100 - project.deviation), 0, 100);
}

function firstCompletionOfIdea(state) {
  return !state.firstCompletionDone;
}

function applyFirstCompletionConsequences(game, idea, state, project, report) {
  if (!firstCompletionOfIdea(state)) return [];
  state.firstCompletionDone = true;
  const score = project.finalScore ?? projectScore(project);
  const lines = [];
  const factor = 0.5 + 0.5 * (score / 100);
  const distFactor = clamp(project.deviation / 100, 0, 1);
  const factionParts = applyFactionShifts(game, game.playerId, idea.faction || {}, factor, idea.distortion?.faction || null, distFactor);
  if (factionParts.length) lines.push(`派系：${factionParts.join('，')}`);
  if (project.org && project.meta?.applyOrgFactions !== false) {
    const orgParts = applyFactionShifts(game, game.playerId, orgFactionShifts(project.org), 1);
    if (orgParts.length) lines.push(`官署：${orgParts.join('，')}`);
  }
  if (idea.onComplete && typeof idea.onComplete.legitimacy === 'number') {
    const delta = changeLegitimacy(game, game.playerId, idea.onComplete.legitimacy * factor);
    lines.push(`合法性 ${delta >= 0 ? '+' : '−'}${Math.abs(delta).toFixed(1)}`);
  }
  return lines;
}

function completeIdeaProject(game, project, report) {
  const score = projectScore(project);
  project.finalScore = score;
  const line = (text, flags) => report.line('projects', text, flags);
  const idea = IDEA_MAP[project.targetId];
  const state = game.ideas[project.targetId];
  const treeName = idea.tree === 'culture' ? '文教' : '方略';
  state.status = score >= 60 ? 'active' : 'astray';
  state.score = round1(score);
  state.quality = round1(project.quality);
  state.deviation = round1(project.deviation);
  state.org = { selection: project.org.selection, structure: project.org.structure };
  state.projectId = null;
  state.redo = false;
  state.completedTurn = game.turn;
  state.standingCost = project.costPerTurn;
  state.everActive = state.status === 'active';
  state.enactedOnce = true;

  const consequences = applyFirstCompletionConsequences(game, idea, state, project, report);
  let granted = [];
  if (state.status === 'active') {
    granted = grantUnlocks(game, idea.unlocks || []);
    addStat(game, 'ideasInEffect', 1);
    if (idea.tree === 'policy') addStat(game, 'policiesInEffect', 1);
  } else {
    addStat(game, 'ideasAstray', 1);
  }
  const head = state.status === 'active'
    ? `${treeName}《${idea.name}》已在行（落实分 ${Math.round(score)}，质量 ${Math.round(project.quality)}，偏差 ${Math.round(project.deviation)}）。`
    : `${treeName}《${idea.name}》走样了（落实分 ${Math.round(score)}）：名义已立，实效打折，须整顿或重议。`;
  const detail = consequences.length ? ` ${consequences.join('；')}。` : '';
  const unlocked = granted.length ? ` 解锁：${granted.join('、')}。` : '';
  addLog(game, '官署', `${idea.name}·${state.status === 'active' ? '在行' : '走样'}`, `${head}${detail}${unlocked}`);
  line(`${head}${detail}${unlocked}`, { important: true });
  if (state.status === 'astray') {
    const dtext = idea.distortion?.text || idea.distortionText;
    if (dtext) line(`走样之弊：${dtext}`);
  }
}

function completeTechStage(game, project, report) {
  const score = projectScore(project);
  project.finalScore = score;
  const line = (text, flags) => report.line('projects', text, flags);
  const tech = project.meta.tech;
  const techId = project.targetId;
  const state = game.techs[techId];
  const stage = project.kind === 'convert' ? 'conversion' : 'diffusion';
  state[stage] = { status: 'done', score: round1(score), grade: round1(score) / 100, projectId: null, completedTurn: game.turn };
  if (project.kind === 'convert') addStat(game, 'techsConverted', 1);
  else addStat(game, 'techsDiffused', 1);
  const orgParts = applyFactionShifts(game, game.playerId, orgFactionShifts(project.org), 1);
  const name = tech.name;
  if (project.kind === 'convert') {
    const grade = score >= 75 ? '精良' : score >= 60 ? '可用' : '粗劣';
    const text = `技术转化完成：《${name}》成为${grade}可用的技术（落实分 ${Math.round(score)}）。`;
    const extra = orgParts.length ? ` 官署派系：${orgParts.join('，')}。` : '';
    addLog(game, '官署', `${name}·技术`, text + extra);
    line(text + extra, { important: true });
    if (score < 60) line(`技术走样：${name}虽已可用，却远低于原理所许。`);
  } else {
    const grade = score >= 75 ? '普行' : score >= 60 ? '初行' : '壅滞';
    const text = `技术推广完成：《${name}》${grade}于世（落实分 ${Math.round(score)}）；其完整效用与技术红利开始生效。`;
    const extra = orgParts.length ? ` 官署派系：${orgParts.join('，')}。` : '';
    addLog(game, '官署', `${name}·推广`, text + extra);
    line(text + extra, { important: true });
    if (score < 60) line(`推广走样：${name}多停留在工坊与官署，远未成为生民日用。`);
  }
}

function completeIntegration(game, project, report) {
  const score = projectScore(project);
  project.finalScore = score;
  const line = (text, flags) => report.line('projects', text, flags);
  const region = game.regions[project.targetId];
  if (!region) return;
  const before = { belonging: region.belonging, autonomy: region.autonomy, order: region.order };
  const dBelong = clamp(Math.round((score - 30) * 0.3), -2, 24);
  const dAuto = clamp(Math.round((score - 25) * 0.4), 2, 30);
  const dOrder = clamp(Math.round((score - 30) * 0.2), -1, 12);
  const dDev = score >= 60 ? Math.max(1, Math.round((score - 40) / 25)) : 0;
  region.belonging = clamp(region.belonging + dBelong, 0, 100);
  region.autonomy = clamp(region.autonomy - dAuto, 0, 100);
  region.order = clamp(region.order + dOrder, 0, 100);
  region.development = clamp(region.development + dDev, 0, 100);
  region.integratedTurn = game.turn;
  if (region.rebellion && region.order >= 35) {
    region.rebellion = false;
    region.rebellionTurns = 0;
  }
  if (score < 45) {
    changeLegitimacy(game, game.playerId, -2);
    applyFactionShifts(game, game.playerId, { commoners: -1 }, 1);
  }
  const parts = applyFactionShifts(game, game.playerId, orgFactionShifts(project.org), 1);
  const text = `设治${score >= 60 ? '有成' : '勉强'}：${region.name} 归附 ${Math.round(before.belonging)}→${Math.round(region.belonging)}、自治 ${Math.round(before.autonomy)}→${Math.round(region.autonomy)}、秩序 ${Math.round(before.order)}→${Math.round(region.order)}（落实分 ${Math.round(score)}）。`;
  const extra = parts.length ? ` 官署派系：${parts.join('，')}。` : '';
  addLog(game, '官署', `${region.name}·设治`, text + extra);
  line(text + extra, { important: true });
  if (score < 60) line('设治走样：新附之地的旧豪强改换门庭，编户与清丈多成了空文。');
}

function completeColony(game, project, report) {
  const score = projectScore(project);
  project.finalScore = score;
  const line = (text, flags) => report.line('projects', text, flags);
  const region = game.regions[project.targetId];
  if (!region) return;
  const settlers = project.meta.settlers || region.colony?.popCost || 0.5;
  region.ownerId = game.playerId;
  region.frontier = false;
  region.pop = round1(region.pop + settlers);
  region.autonomy = 25;
  region.belonging = clamp(Math.round(18 + score * 0.25), 15, 48);
  region.order = clamp(Math.round(35 + (score - 50) * 0.35), 20, 62);
  region.development = clamp(region.development + Math.max(1, Math.round(score / 25)), 0, 100);
  region.integrationNeeded = true;
  region.integratedTurn = null;
  region.rebellion = false;
  region.rebellionTurns = 0;
  addStat(game, 'regionsGained', 1);
  let extra = '';
  if (score < 50) {
    changeLegitimacy(game, game.playerId, -3);
    applyFactionShifts(game, game.playerId, { commoners: -1 }, 1);
    extra = ' 拓殖过程驱人夺地，边民怨起，合法性受损。';
  }
  const parts = applyFactionShifts(game, game.playerId, orgFactionShifts(project.org), 1);
  const text = `拓殖${score >= 60 ? '立定' : '勉强'}：${region.name} 成为${realmName(game)}新土，移入 ${settlers} 万口；归附 ${region.belonging}、秩序 ${region.order}（落实分 ${Math.round(score)}）。${parts.length ? ` 官署派系：${parts.join('，')}。` : ''}`;
  addLog(game, '官署', `${region.name}·拓殖`, text + extra);
  line(text + extra, { important: true });
  if (score < 60) line('拓殖走样：新拓之地边民未服，聚落零散，赋役难行。');
}

function completeReform(game, project, report) {
  const score = projectScore(project);
  project.finalScore = score;
  const line = (text, flags) => report.line('projects', text, flags);
  const form = POLITY_FORMS[project.targetId];
  const player = game.polities[game.playerId];
  if (!form) return;
  const oldForm = player.form;
  player.form = form.id;
  player.reformCooldownUntil = game.turn + 2;
  addStat(game, 'reformsCompleted', 1);
  const factor = 0.5 + 0.5 * (score / 100);
  const parts = applyFactionShifts(game, game.playerId, form.reformFactions || {}, factor);
  const granted = grantFormUnlocks(game, form);
  if (score < 60) {
    changeLegitimacy(game, game.playerId, -6);
    applyFactionShifts(game, game.playerId, { commoners: -1, scholars: -1 }, 1);
  }
  const orgParts = applyFactionShifts(game, game.playerId, orgFactionShifts(project.org), 1);
  const text = `改制${score >= 60 ? '告成' : '走样'}：${POLITY_FORMS[oldForm]?.name || oldForm} → ${form.name}（落实分 ${Math.round(score)}）。${parts.length ? ` 派系：${parts.join('，')}。` : ''}${granted.length ? ` 解锁：${granted.join('、')}。` : ''}${score < 60 ? ' 名器已换而实权未移，合法性受损。' : ''}`;
  const extra = orgParts.length ? ` 官署派系：${orgParts.join('，')}。` : '';
  addLog(game, '官署', `改制·${form.name}`, text + extra);
  line(text + extra, { important: true });
}

registerProjectKind('policy', { complete: completeIdeaProject });
registerProjectKind('convert', { complete: completeTechStage });
registerProjectKind('diffuse', { complete: completeTechStage });
registerProjectKind('integrate', { complete: completeIntegration });
registerProjectKind('colony', { complete: completeColony });
registerProjectKind('reform', { complete: completeReform });
registerProjectKind('war', { complete: null, openEnded: true });

export function completeProject(game, project, report) {
  const handler = PROJECT_KIND_REGISTRY.get(project.kind);
  if (!handler || typeof handler.complete !== 'function') {
    throw new Error(`项目类型未注册或缺少完成处理器：${project.kind}`);
  }
  handler.complete(game, project, report);
  const autoGranted = syncOptionUnlocks(game);
  if (autoGranted.length && report) {
    report.line('projects', `新制可用：${autoGranted.join('、')}。`, { important: true });
  }
}
