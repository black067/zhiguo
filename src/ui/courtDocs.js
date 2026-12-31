// 议所：由对局状态推导的“案上文书”（含每件文书旁的必要事实）、季候短句与邸报摘要。
// 这里不保存任何玩家维护的清单：案上只上“此刻真能裁断”的事，局面一变就自动撤下。

import { ALL_IDEAS, IDEA_MAP } from '../content/ideas.js';
import { TECHS, TECH_MAP } from '../content/techs.js';
import { getCapacityUsed, getMaxCapacity, getPlayerPolity } from '../systems/effects.js';
import {
  canDeclareEnding, conversionBlockers, diffusionBlockers, formBlockers, ideaBlockers, playerCohesion,
} from '../systems/selectors.js';
import { reformSpec } from '../systems/specs.js';
import { DISCOVERY_KINDS, getVisiblePolityForms } from '../systems/discovery.js';
import { MISSION_DEFS } from '../systems/diplomacy.js';
import { getAgendaOptions } from './decisions.js';
import { dateText, num } from './format.js';

/** 案上最多同时展示的文书数。 */
export const DOC_LIMIT = 3;

/**
 * V6 起不再截断、也不再使用溢出句（待批与旁议全部显示，其余可循“另有他议…”）。
 * 仅保留导出以兼容旧引用；请勿在新代码中使用。
 */
export const OVERFLOW_LINE = '另有可议之事，可循『另有他议…』。';

/** 空案时唯一的一句。 */
export const EMPTY_CASE_LINE = '案上无书，四野如常。';

const SEASON_PHRASES = ['东风解冻', '温风始至', '凉风既至', '水始成冰'];

function seasonIndex(game) {
  const n = Number(game?.season);
  return Number.isInteger(n) ? ((n % 4) + 4) % 4 : 0;
}

/** 下一季的名字（不含“入”字），用于「退朝 · 入夏」。 */
export function nextSeasonName(game) {
  return ['春', '夏', '秋', '冬'][(seasonIndex(game) + 1) % 4];
}

export function seasonPhrase(game) {
  return SEASON_PHRASES[seasonIndex(game)];
}

export function seasonGreeting(game) {
  return `${dateText(game)} · ${seasonPhrase(game)}`;
}

/** 国势六项：当前值（与旧顶栏同一套格式化）。 */
export function nationalStats(game) {
  const player = getPlayerPolity(game);
  let cohesion = null;
  let used = null;
  let max = null;
  try { cohesion = playerCohesion(game); } catch { cohesion = null; }
  try {
    used = getCapacityUsed(game);
    max = getMaxCapacity(game);
  } catch {
    used = null;
    max = null;
  }
  return [
    { label: '府库', value: player ? `${num(player.treasury, 1)} 金` : '—' },
    { label: '粮秣', value: player ? `${num(player.grain, 1)} 石` : '—' },
    { label: '学识', value: player ? num(player.knowledge, 1) : '—' },
    { label: '合法性', value: player ? num(player.legitimacy, 1) : '—' },
    { label: '凝聚力', value: cohesion === null ? '—' : num(cohesion, 1) },
    { label: '治理容量', value: used === null ? '—' : `${used} / ${max}` },
  ];
}

/** 最近 n 条有标题的编年（新近在前）。 */
export function recentChronicle(game, limit = 4) {
  const list = Array.isArray(game?.chronicle) ? game.chronicle : [];
  const out = [];
  for (let i = list.length - 1; i >= 0 && out.length < limit; i -= 1) {
    const entry = list[i];
    if (!entry) continue;
    const title = typeof entry.title === 'string' ? entry.title.trim() : '';
    if (!title) continue;
    out.push(entry);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 可裁断的预检：与引擎动作同口径（阻断条件 + 空余治理容量），保证案上按钮点了不会必败

/** 治理容量是否还容得下一所新官署。 */
export function hasCapacityForOne(game) {
  try {
    return getCapacityUsed(game) + 1 <= getMaxCapacity(game);
  } catch {
    return false;
  }
}

function hasActiveProject(game, kind, targetId) {
  return (game.projects || []).some((project) => project && project.status === 'active'
    && project.kind === kind && project.targetId === targetId);
}

/** 方略/文教此刻能否定策：已调查、未在行/走样/施行中/暂撤、条件全备、容量有余。 */
export function ideaReady(game, ideaId) {
  if (!game || game.phase !== 'playing') return false;
  const idea = IDEA_MAP[ideaId];
  const state = game.ideas?.[ideaId];
  if (!idea || !state || !state.investigated) return false;
  if (state.status !== 'locked' && state.status !== 'available') return false;
  if (hasActiveProject(game, 'policy', ideaId)) return false;
  try {
    if (ideaBlockers(game, ideaId).length) return false;
  } catch {
    return false;
  }
  return hasCapacityForOne(game);
}

/**
 * 科技此刻能否设官：已研习未转化（且转化无阻断），或已转化未推广（且推广无阻断）；
 * 对应阶段没有在办项目、容量有余。返回 'convert' | 'diffuse' | null。
 */
export function techReadyStage(game, techId) {
  if (!game || game.phase !== 'playing') return null;
  const state = game.techs?.[techId];
  if (!state || !state.investigated || !state.studied) return null;
  const conversion = state.conversion || { status: 'none' };
  const diffusion = state.diffusion || { status: 'none' };
  let stage = null;
  if (conversion.status === 'none') stage = 'convert';
  else if (conversion.status === 'done' && diffusion.status === 'none') stage = 'diffuse';
  else return null;
  const projectKind = stage === 'convert' ? 'convert' : 'diffuse';
  if (hasActiveProject(game, projectKind, techId)) return null;
  try {
    const blockers = stage === 'convert' ? conversionBlockers(game, techId) : diffusionBlockers(game, techId);
    if (blockers.length) return null;
  } catch {
    return null;
  }
  return hasCapacityForOne(game) ? stage : null;
}

/** 国体此刻能否改制：非当前、条件全备、无改制在办、不在冷却、容量有余。 */
export function formReady(game, form) {
  if (!game || game.phase !== 'playing' || !form || !form.id) return false;
  const player = getPlayerPolity(game) || {};
  if (form.id === player.form) return false;
  if ((game.projects || []).some((project) => project && project.status === 'active' && project.kind === 'reform')) return false;
  if (Number(game.turn) < Number(player.reformCooldownUntil || 0)) return false;
  try {
    if (formBlockers(game, form.id).length) return false;
  } catch {
    return false;
  }
  return hasCapacityForOne(game);
}

/**
 * 尚未看过的非当前新制 id（可见集内、未记入 app.ui.politySeen）。
 * 顶栏国体入口据此浮出细朱砂“议”字；玩家真正点开某个新制条目（或改制动作）后才记入 seen。
 */
export function unseenPolityForms(game, ui) {
  if (!game || game.phase !== 'playing') return [];
  const player = getPlayerPolity(game) || {};
  const seen = Array.isArray(ui?.politySeen) ? ui.politySeen : [];
  let forms = [];
  try { forms = getVisiblePolityForms(game) || []; } catch { return []; }
  return forms
    .filter((form) => form && form.id && form.id !== player.form && !seen.includes(form.id))
    .map((form) => form.id);
}

/** 一件文书动作按钮的 data-fkey（朝堂与退朝确认后的焦点恢复共用同一口径）。 */
export function docActionKey(doc, action) {
  if (action && typeof action.fkey === 'string' && action.fkey) return action.fkey;
  return `doc-${doc?.id || ''}-${action?.key || ''}`;
}

/** 当前空余治理容量（格）；读不到返回 null。 */
export function freeCapacity(game) {
  try {
    return Math.max(0, getMaxCapacity(game) - getCapacityUsed(game));
  } catch {
    return null;
  }
}

function capacityClause(free, subject = '官署') {
  return free === null || free === undefined ? `${subject}占 1 格` : `${subject}占 1 格（现余 ${num(free)} 格）`;
}

// ---------------------------------------------------------------------------
// 必要事实：夹签式的小字——每行一句，取真实内容/预检；完整效果、条件、走样与史档留给“先阅档/阅卷/览其制”。

/** 取内容的第一个文本（字符串或字符串数组的第一条）。 */
function firstText(value) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const text = String(item ?? '').trim();
      if (text) return text;
    }
    return '';
  }
  return String(value ?? '').trim();
}

/** 短引：过长时截到一行内（以…收尾），不把大段原文搬上案。 */
function clipPhrase(text, max = 38) {
  const raw = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!raw) return '';
  const chars = [...raw];
  if (chars.length <= max) return raw;
  return `${chars.slice(0, max - 1).join('')}…`;
}

function joinFacts(parts) {
  return parts.filter(Boolean).join(' · ');
}

/** 方略/文教：预计历时、每季基准费（随官署定）、占 1 格容量；所得一条、若走样之失一条。 */
function ideaFacts(idea, free) {
  const project = idea.project || {};
  const facts = [];
  const line = joinFacts([
    Number.isFinite(Number(project.duration)) ? `预计历时 ${num(project.duration)} 季` : '',
    Number.isFinite(Number(project.cost)) ? `每季基准费 ${num(project.cost)} 金（随官署定）` : '',
    capacityClause(free),
  ]);
  if (line) facts.push(line);
  const gain = clipPhrase(firstText(idea.effectsText));
  if (gain) facts.push(`所得：${gain}`);
  const loss = clipPhrase(firstText(idea.distortionText) || firstText(idea.distortion?.text));
  if (loss) facts.push(`若走样：${loss}`);
  return facts;
}

/** 科技转化/推广：该阶段的基准历时、每季基准费（随官署定）、难度；占 1 格容量；所得一条。 */
function techFacts(tech, stage, free) {
  const base = stage === 'convert' ? tech.convertProject : tech.diffuseProject;
  const facts = [];
  const line = joinFacts([
    base && Number.isFinite(Number(base.duration)) ? `基准历时 ${num(base.duration)} 季` : '',
    base && Number.isFinite(Number(base.cost)) ? `每季基准费 ${num(base.cost)} 金（随官署定）` : '',
    base && Number.isFinite(Number(base.difficulty)) ? `难度 ${num(base.difficulty)}` : '',
    capacityClause(free),
  ]);
  if (line) facts.push(line);
  const rawGain = firstText(stage === 'convert' ? tech.convertText : tech.diffuseText)
    .replace(/^转化为技术后[：:]\s*/, '')
    .replace(/^推广后[：:]\s*/, '');
  const gain = clipPhrase(rawGain);
  if (gain) facts.push(`所得：${gain}`);
  return facts;
}

/** 国体：承何制而来、改制基准历时/每季基准费（与 reformSpec 同源）、占 1 格容量、form.special 原文（得失一句）。 */
function polityFacts(form, free) {
  const facts = [];
  const policies = (Array.isArray(form.requirements?.policies) ? form.requirements.policies : [])
    .map((id) => IDEA_MAP[id]?.name || id)
    .filter(Boolean);
  if (policies.length) facts.push(`承 ${policies.join('、')} 制`);
  let spec = {};
  try { spec = reformSpec() || {}; } catch { spec = {}; }
  const line = joinFacts([
    Number.isFinite(Number(spec.duration)) ? `预计历时 ${num(spec.duration)} 季` : '',
    Number.isFinite(Number(spec.baseCost)) ? `每季基准费 ${num(spec.baseCost)} 金（随官署定）` : '',
    capacityClause(free, '改制'),
  ]);
  if (line) facts.push(line);
  const special = clipPhrase(firstText(form.special));
  if (special) facts.push(`其得失：${special}`);
  return facts;
}

// ---------------------------------------------------------------------------
// 案上文书

function investigationLead(game, idea, state) {
  const inv = state.investigation || {};
  const turn = Number(game.turn);
  const invTurn = Number(inv.turn);
  const fresh = Number.isFinite(turn) && Number.isFinite(invTurn) && turn - invTurn >= 0 && turn - invTurn <= 1;
  if (fresh) return `有司呈《${idea.name}》考订一册。`;
  return `有司检《${idea.name}》旧档，谓施行之资已具。`;
}

// ---------------------------------------------------------------------------
// 常设事务（standing，requiresDecision=false）：研习 / 查考旧例 / 访求遗篇 / 通问邻部。
// 只取 decisions.js 的议程（getAgendaOptions）里“此刻真能办”的项；不占退朝确认、不催办。

function pushStudyDoc(game, agenda, push) {
  const candidates = Array.isArray(agenda?.study?.candidates) ? agenda.study.candidates : [];
  const study = candidates.find((item) => item && item.techId);
  if (!study) return;
  const tech = TECH_MAP[study.techId] || null;
  const name = study.name || tech?.name || study.techId;
  const cost = Number.isFinite(Number(study.cost)) ? Number(study.cost) : Number(tech?.studyCost ?? 0);
  const knowledge = Number.isFinite(Number(study.knowledge))
    ? Number(study.knowledge)
    : Number(getPlayerPolity(game)?.knowledge ?? 0);
  push({
    id: `study-${study.techId}`,
    kind: 'study',
    domain: '科技',
    title: `研习《${name}》`,
    lead: `有司呈《${name}》考订一册，可研习其原理。`,
    facts: [`耗学识 ${num(cost)} · 现有 ${num(knowledge, 1)}`],
    standing: true,
    requiresDecision: false,
    actions: [
      {
        key: 'study', type: 'study', techId: study.techId, label: `研习（耗学识 ${num(cost)}）`, main: true,
        fkey: `doc-study-${study.techId}`,
      },
      {
        key: 'archive', type: 'lexicon', tab: 'tech', branch: tech?.branch || null, selected: study.techId,
        label: '先阅档', fkey: `doc-study-${study.techId}-archive`,
      },
    ],
  });
}

function pushInvestigateDoc(agenda, push) {
  const candidates = Array.isArray(agenda?.investigate?.candidates)
    ? agenda.investigate.candidates.filter((item) => item && item.name)
    : [];
  if (!candidates.length) return;
  const examples = candidates.slice(0, 2).map((item) => `《${item.name}》`).join('');
  const grades = [...new Set(candidates
    .map((item) => item.gradeName || (Number(item.grade) === 3 ? '详实' : '可用'))
    .filter(Boolean))];
  const gradeText = grades.length <= 1 ? (grades[0] || '可用') : '可用/详实';
  const def = MISSION_DEFS.investigate || { turns: 2, cost: 8 };
  push({
    id: 'investigate',
    kind: 'investigate',
    domain: '问学',
    title: '查考旧例',
    lead: `部中旧例，多凭口传——如${examples}，可遣人查考成文。`,
    facts: [`查考 ${num(def.turns)} 季 · ${num(def.cost)} 金 · 按当前制度预计档案等级：${gradeText}`],
    standing: true,
    requiresDecision: false,
    actions: [{ key: 'open', type: 'hub', panel: 'investigate', label: '查考典籍…', main: true }],
  });
}

function pushExploreDoc(agenda, push) {
  const kinds = Array.isArray(agenda?.explore?.kinds) ? agenda.explore.kinds.filter((item) => item && item.kind) : [];
  if (!kinds.length) return;
  const labels = kinds.map((item) => item.label || DISCOVERY_KINDS[item.kind]?.name || item.kind);
  const def = MISSION_DEFS.explore || { turns: 2, cost: 6 };
  push({
    id: 'explore',
    kind: 'explore',
    domain: '问学',
    title: '访求遗篇',
    lead: '山外尚有未闻的典籍，可遣人负笈求遗。',
    facts: [`访求 ${num(def.turns)} 季 · ${num(def.cost)} 金 · 可访：${labels.join('、')}`],
    standing: true,
    requiresDecision: false,
    actions: [{ key: 'open', type: 'hub', panel: 'explore', label: '遣人求遗…', main: true }],
  });
}

function pushEnvoyDoc(agenda, push) {
  const targets = Array.isArray(agenda?.envoy?.targets) ? agenda.envoy.targets.filter(Boolean) : [];
  if (!targets.length) return;
  const goodwill = MISSION_DEFS.goodwill || { turns: 1, cost: 8 };
  const accession = MISSION_DEFS.accession || { turns: 2, cost: 16 };
  const union = MISSION_DEFS.union || { turns: 2, cost: 18 };
  push({
    id: 'envoy',
    kind: 'envoy',
    domain: '四方',
    title: '通问邻部',
    lead: '诸部未通，可遣使修好、议附或议盟。',
    facts: [`修好 ${num(goodwill.turns)} 季·${num(goodwill.cost)} 金；内附 ${num(accession.turns)} 季·${num(accession.cost)} 金；议盟 ${num(union.turns)} 季·${num(union.cost)} 金`],
    standing: true,
    requiresDecision: false,
    actions: [{ key: 'open', type: 'hub', panel: 'envoy', label: '遣使…', main: true }],
  });
}

/**
 * 生成此刻案上的文书（V6 §3：待批与旁议分区、全部显示、不再截断）。
 *   pendingDocs  = 待批重事（requiresDecision=true）：天下混一（案首）+ 呈档定策 + 设官转化/推广 + 可改制；
 *   standingDocs = 旁议（standing，requiresDecision=false，并行等权）：研习 → 查考旧例 → 访求遗篇 → 通问邻部。
 * 返回 { pendingDocs, standingDocs, docs, overflow, allDocs }：
 *   docs = [...pendingDocs, ...standingDocs]（兼容字段，不含任何隐藏项）；overflow 恒为 false；allDocs = docs。
 */
export function buildCourtDocs(app) {
  const game = app?.game;
  if (!game || game.phase !== 'playing') {
    return { pendingDocs: [], standingDocs: [], docs: [], overflow: false, allDocs: [] };
  }
  const pendingDocs = [];
  const standingDocs = [];
  const free = freeCapacity(game);

  // 1) 待批 · 天下混一：条件齐备才上案（不列条件表）。列于待批之首。
  let endingReady = false;
  try { endingReady = canDeclareEnding(game); } catch { endingReady = false; }
  if (endingReady) {
    pendingDocs.push({
      id: 'ending',
      kind: 'ending',
      domain: '',
      title: '天下混一',
      noteTitle: '天下混一之议',
      lead: '有司言：海内诸地皆入版图，天下混一可告。',
      facts: [],
      requiresDecision: true,
      actions: [{ key: 'declare', type: 'declare-ending', label: '宣告天下混一', main: true, fkey: 'court-declare-ending' }],
    });
  }

  // 2) 待批 · 重事（requiresDecision=true）：呈上档案、可设官转化/推广、可改制（全部显示，不截断）。
  for (const idea of ALL_IDEAS) {
    if (!idea || !idea.id || !ideaReady(game, idea.id)) continue;
    const tree = idea.tree === 'culture' ? 'culture' : 'policy';
    const state = game.ideas[idea.id];
    pendingDocs.push({
      id: `idea-${idea.id}`,
      kind: 'idea',
      domain: tree === 'culture' ? '文教' : '方略',
      title: `《${idea.name}》`,
      noteTitle: `《${idea.name}》`,
      lead: investigationLead(game, idea, state),
      facts: ideaFacts(idea, free),
      requiresDecision: true,
      actions: [
        { key: 'enact', type: 'idea-picker', mode: 'enact', ideaId: idea.id, label: '议其策', main: true },
        { key: 'archive', type: 'lexicon', tab: tree, branch: idea.branch, selected: idea.id, label: '先阅档' },
      ],
    });
  }

  // 可设官转化 / 可设官推广。
  for (const tech of TECHS) {
    if (!tech || !tech.id) continue;
    const stage = techReadyStage(game, tech.id);
    if (!stage) continue;
    const book = `《${tech.name}》`;
    pendingDocs.push({
      id: `tech-${stage}-${tech.id}`,
      kind: 'tech',
      domain: '科技',
      title: stage === 'convert' ? `${book}转化` : `${book}推广`,
      noteTitle: stage === 'convert' ? `${book}转化` : `${book}推广`,
      lead: stage === 'convert'
        ? `有司言：${book}原理既明，可设官转化。`
        : `有司言：${book}已著为技术，可设官推广。`,
      facts: techFacts(tech, stage, free),
      requiresDecision: true,
      actions: [
        {
          key: stage, type: 'tech-picker', techId: tech.id, stage,
          label: stage === 'convert' ? '设官转化…' : '设官推广…', main: true,
        },
        { key: 'archive', type: 'lexicon', tab: 'tech', branch: tech.branch, selected: tech.id, label: '阅卷' },
      ],
    });
  }

  // 可改制：formChecklist 全备、容量足够、非当前国体。
  const player = getPlayerPolity(game) || {};
  let forms = [];
  try { forms = getVisiblePolityForms(game) || []; } catch { forms = []; }
  for (const form of forms) {
    if (!form || !form.id || form.id === player.form) continue;
    if (!formReady(game, form)) continue;
    const policies = (Array.isArray(form.requirements?.policies) ? form.requirements.policies : [])
      .map((id) => IDEA_MAP[id]?.name || id)
      .filter(Boolean);
    pendingDocs.push({
      id: `polity-${form.id}`,
      kind: 'polity',
      domain: '国体',
      title: `改制为${form.name || form.id}`,
      noteTitle: `改制为${form.name || form.id}之议`,
      lead: policies.length
        ? `有司言：${policies.join('、')}既行，${form.name || form.id}之制可议。`
        : `有司言：${form.name || form.id}之制可议。`,
      facts: polityFacts(form, free),
      requiresDecision: true,
      actions: [
        { key: 'reform', type: 'reform-picker', formId: form.id, label: '改制…', main: true },
        { key: 'view', type: 'go', route: 'polity', formId: form.id, label: '览其制' },
      ],
    });
  }

  // 3) 旁议 · 常设事务（standing / requiresDecision=false）：与“另有他议…”面板同一份议程，只上此刻真能办的。
  let agenda = {};
  try { agenda = getAgendaOptions(game) || {}; } catch (error) { console.error(error); agenda = {}; }
  try {
    pushStudyDoc(game, agenda, (doc) => standingDocs.push(doc));
    pushInvestigateDoc(agenda, (doc) => standingDocs.push(doc));
    pushExploreDoc(agenda, (doc) => standingDocs.push(doc));
    pushEnvoyDoc(agenda, (doc) => standingDocs.push(doc));
  } catch (error) {
    console.error(error);
  }

  const allDocs = [...pendingDocs, ...standingDocs];
  return { pendingDocs, standingDocs, docs: allDocs, overflow: false, allDocs };
}

/** 退朝确认只针对“待批重事”（pendingDocs，含终局，全部）；常设事务不催办、不计件。 */
export function pendingDocTitles(app) {
  return buildCourtDocs(app).pendingDocs.map((doc) => doc.title);
}

/** 退朝确认里带过书名的那一句（一件写“一册未批”，两三件以顿号并入句中）。 */
export function pendingNote(app) {
  const docs = buildCourtDocs(app).pendingDocs;
  if (!docs.length) return '';
  const titles = docs.map((doc) => doc.noteTitle || doc.title);
  if (docs.length === 1 && docs[0].kind === 'idea') return `案上${titles[0]}一册未批。`;
  return `案上${titles.join('、')}未批。`;
}

// ---------------------------------------------------------------------------
// 邸报

/** 把长句按分号/句号拆成几行短句（不改一字，只断行）。 */
export function clauseList(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return [];
  const parts = raw.match(/[^；。]+[；。]?/g);
  if (!parts) return [raw];
  return parts.map((part) => part.trim()).filter(Boolean);
}

/**
 * 奏报的界面层组织：要略只收引擎标记 important: true 的行（至多 3 条）；
 * 没有标记就没有要略（绝不拿例行岁计冒充重点）。其余各节保留全部原文。原报告数据形状不变。
 * 传入 game 时，为要略里的“某事告成/已在行”行附一句很轻的回响（report-echo）：
 * 从真实内容取“由此”而来的新制可议 / 效果短句 / 科技所得，不臆造；对应不上就不加。
 */
function echoForIdea(idea, game, player) {
  const phrases = [];
  try {
    const forms = (getVisiblePolityForms(game) || [])
      .filter((form) => form && form.id && form.id !== player?.form
        && (Array.isArray(form.requirements?.policies) ? form.requirements.policies : []).includes(idea.id))
      .map((form) => form.name || form.id);
    if (forms.length) phrases.push(`新制可议 · ${forms.join('/')}`);
  } catch { /* 读不到就不提新制 */ }
  const effects = Array.isArray(idea.effectsText) ? idea.effectsText : [];
  for (const effect of effects) {
    if (phrases.length >= 3) break;
    const text = clipPhrase(effect, 24);
    if (text && !phrases.includes(text)) phrases.push(text);
  }
  return phrases.length ? `由此：${phrases.join('；')}` : '';
}

function echoForTech(tech, stage) {
  const raw = firstText(stage === 'convert' ? tech.convertText : tech.diffuseText)
    .replace(/^转化为技术后[：:]\s*/, '')
    .replace(/^推广后[：:]\s*/, '');
  const phrases = [];
  const text = clipPhrase(raw, 40);
  if (text) phrases.push(text);
  if (stage === 'diffuse') {
    const revenue = Number(tech.effects?.diffuse?.revenueFlat) || 0;
    if (revenue > 0 && !text.includes('技术红利')) phrases.push(`技术红利 +${num(revenue)} 金/季`);
  }
  return phrases.length ? `由此：${phrases.join('；')}` : '';
}

/** 只按内容里的准确书名匹配（方略/文教“已在行”、科技“转化完成/推广完成”），认不出就返回空。 */
function echoForLine(text, game, player) {
  if (!game || typeof text !== 'string') return '';
  for (const idea of ALL_IDEAS) {
    if (idea && idea.name && text.includes(`《${idea.name}》已在行`)) return echoForIdea(idea, game, player);
  }
  for (const tech of TECHS) {
    if (!tech || !tech.name) continue;
    if (text.includes(`技术转化完成：《${tech.name}》`)) return echoForTech(tech, 'convert');
    if (text.includes(`技术推广完成：《${tech.name}》`)) return echoForTech(tech, 'diffuse');
  }
  return '';
}

export function reportView(report, game = null) {
  const sections = Array.isArray(report?.sections) ? report.sections : [];
  // “world” 分节承载遣人回朝（调查/访求）、出使与战事；给出与内容相称的界面标题，不改引擎数据。
  const sectionTitle = (section) => {
    const key = section.key || '';
    if (key === 'world') return '遣人、邦交与战事';
    return section.title || key || '—';
  };
  const details = [];
  const brief = [];
  for (const section of sections) {
    const lines = (Array.isArray(section?.lines) ? section.lines : [])
      .map((line) => ({ text: String(line?.text ?? ''), important: line?.important === true }))
      .filter((line) => line.text.trim() !== '');
    if (!lines.length) continue;
    const view = {
      key: section.key || '',
      title: sectionTitle(section),
      lines,
      count: lines.length,
    };
    details.push(view);
    for (const line of lines) {
      if (line.important && brief.length < 3) {
        const item = { key: view.key, title: view.title, text: line.text };
        if (game) {
          let player = null;
          try { player = getPlayerPolity(game); } catch { player = null; }
          const echo = echoForLine(line.text, game, player);
          if (echo) item.echo = echo;
        }
        brief.push(item);
      }
    }
  }
  return {
    headline: typeof report?.headline === 'string' ? report.headline : '',
    details,
    brief,
    total: details.reduce((sum, section) => sum + section.count, 0),
  };
}
