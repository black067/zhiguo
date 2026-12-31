// v8/src/ui/state-views.js — W2：真实 seat pack（试点席位包）与初始化后 state 的只读视图。
// 只展示数据里真实写了的字段/对象；无包、无内容、字段缺失处一律标 W2 缺口，不编造。
// 标注 data-ui-scan="skip" 的容器是内容层正文（由数据层 lint 把关，不按界面文案词表扫描）。

import { h } from './dom.js';
import { badge, pendingTag, placeholderBlock, section, kvList, fine } from './components.js';
import { itemText, asList, clampText, formatYear } from './format.js';
import { model } from './data-adapter.js';
import { getSeatPack, getSeatPackFor, packEntryYearOf, packEntryYears, packCounts, seatPackState } from './seat-adapter.js';

// ---------------------------------------------------------------------------
// 小工具
// ---------------------------------------------------------------------------

function objs(coll) {
  if (!coll) return [];
  if (Array.isArray(coll)) return coll.filter((x) => x && typeof x === 'object');
  if (typeof coll === 'object') return Object.values(coll).filter((x) => x && typeof x === 'object');
  return [];
}

function txt(v, max = 160) {
  const t = itemText(v).replace(/\s+/g, ' ').trim();
  return clampText(t, max);
}

function read(obj, keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
  }
  return undefined;
}

function contentCounts(state) {
  const c = state && state.meta && state.meta.content ? state.meta.content.counts : null;
  return c && typeof c === 'object' ? c : null;
}

/** 最近一条内核 content_* 日志（未载入内容时的诚实原因）。 */
export function contentLogReason(state) {
  if (!state || !Array.isArray(state.log)) return null;
  for (let i = state.log.length - 1; i >= 0; i -= 1) {
    const e = state.log[i];
    if (e && typeof e.kind === 'string' && e.kind.startsWith('content_')) return { kind: e.kind, reason: e.reason ?? null };
  }
  return null;
}

const SPECS = {
  actors: { title: ['name', 'id'], fields: ['archetype', 'position', 'status'], fallback: '行动者', label: '行动者' },
  relations: { title: ['type', 'id'], fields: ['regionId', 'terms'], fallback: '关系', label: '关系实例' },
  institutions: { title: ['name', 'id'], fields: ['type', 'status', 'lifecycle'], fallback: '机构', label: '机构' },
  venues: { title: ['name', 'id'], fields: ['who_enters', 'procedure', 'scope'], fallback: '场域', label: '场域' },
  traditions: { title: ['local_name', 'name', 'id'], fields: ['status', 'category', 'kind', 'gloss', 'summary'], fallback: '传统', label: '思想资源 / 传统' },
  currents: { title: ['local_name', 'emic_name', 'name', 'id'], fields: ['statusText', 'status', 'carriers', 'organizations', 'gloss', 'summary'], fallback: '当下思潮', label: '当下思潮 / 运动' },
  programs: { title: ['emic_name', 'name', 'program_id', 'id'], fields: ['status', 'goals', 'means', 'supporters', 'burden_bearers'], fallback: '纲领', label: '纲领（program）' },
  policyTemplates: { title: ['name', 'title', 'id'], fields: ['domain', 'summary', 'description'], fallback: '政策模板', label: '可选政策模板' },
  obligations: { title: ['id', 'obligationId', 'obligation_id'], fields: ['type', 'terms', 'status', 'due_year', 'dueYear', 'executor', 'executors'], fallback: '义务', label: '义务' },
  outcomes: { title: ['text_concise', 'text_explicit', 'id'], fields: ['who_bears', 'who_orders', 'id'], fallback: '后果', label: '后果（H）' },
  facts: { title: ['statement', 'id'], fields: ['aspect', 'domain', 'trend', 'carrier', 'magnitude', 'unit'], fallback: '事实', label: '事实 / 生产条件' },
  flowRules: { title: ['ruleId', 'id', 'name'], fields: ['register', 'region', 'op', 'value', 'unit', 'status', 'requires', 'note'], fallback: '流量规则', label: '年度流量规则' },
  policyProposals: { title: ['proposalId', 'id'], fields: ['templateRef', 'status', 'proposedYear', 'proposedBy', 'clauseId', 'adoptedYear', 'text'], fallback: '提案', label: '提案记录' },
};

function objectLine(obj, spec) {
  let titleVal;
  for (const k of spec.title) { if (typeof obj[k] === 'string' && obj[k].trim()) { titleVal = obj[k]; break; } }
  if (titleVal === undefined) titleVal = spec.fallback;
  const bits = [];
  for (const k of spec.fields) {
    const v = obj[k];
    if (v === undefined || v === null || v === '') continue;
    const t = txt(v, 110);
    if (t) bits.push(`${k}：${t}`);
  }
  if (spec === SPECS.relations && obj.fields && typeof obj.fields === 'object') {
    const t = txt(obj.fields, 110);
    if (t) bits.push(`fields：${t}`);
  }
  return h('li', null, h('strong', { class: 'state-obj-title' }, clampText(titleVal, 90)), bits.length ? h('span', { class: 'state-obj-meta' }, ` — ${bits.join(' · ')}`) : null);
}

/** 真实 state 集合 → 列表（limit 条；空则 null）。special kinds：policyClauses / goalClaims / goalClusters。 */
export function objectList(coll, kind, { limit = 6 } = {}) {
  const items = objs(coll);
  const fallbackSpec = { title: ['name', 'id'], fields: ['status', 'type', 'summary'], fallback: kind, label: kind };
  let render = (o) => objectLine(o, SPECS[kind] || fallbackSpec);
  if (kind === 'policyClauses') render = clauseLine;
  else if (kind === 'goalClaims') render = claimLine;
  else if (kind === 'goalClusters') {
    const claims = [];
    for (const g of items) for (const c of (Array.isArray(g.claims) ? g.claims : [])) claims.push(c);
    items.length = 0;
    items.push(...claims);
    render = claimLine;
  }
  if (!items.length) return null;
  const list = h('ul', { class: 'plain spaced state-object-list', 'data-ui-scan': 'skip' }, items.slice(0, limit).map(render));
  if (items.length > limit) list.append(h('li', { class: 'state-obj-more' }, `… 另有 ${items.length - limit} 条`));
  return list;
}

/** 无内容时统一的 W2 缺口说明（资料各卷） */
function noContentBlock(state, where) {
  const reason = state ? contentLogReason(state) : null;
  const lines = ['本席未载入 W2 试点席位包（或该入局年无包）：本卷保持 W0/W1 结构占位，不编造内容。'];
  if (reason) lines.push(`内核 log：${reason.kind}${reason.reason ? `（${reason.reason}）` : ''}`);
  return placeholderBlock({ title: `W2 席位包未载入 · ${where}`, tag: 'W2 缺口', lines, note: 'W2 只落盘部分试点席位包；W3+ 继续全量 120 席。' });
}

// ---------------------------------------------------------------------------
// 处境卡：W2 试点席位包（真实 seat / dossier / objects 概要）
// ---------------------------------------------------------------------------

/**
 * 处境卡里的“W2 席位包”块。按所选入局年匹配 pack；无包/年份不符 → W2 缺口占位。
 * @param {any} seat 规范化后的 canonical 席位
 * @param {number|null} entryYear 当前在卡上选中的入局年
 */
export function renderSeatPackCard(seat, entryYear) {
  const pack = getSeatPackFor(seat.id, entryYear);
  if (!pack) {
    const all = getSeatPack(seat.id);
    const ys = all ? packEntryYears(all) : [];
    if (all && ys.length && entryYear !== null && entryYear !== undefined && !ys.includes(Number(entryYear))) {
      return placeholderBlock({
        title: '该入局年暂无 W2 席位包',
        tag: 'W2 缺口',
        lines: [`本席的试点席位包只覆盖入局年 ${ys.map((y) => formatYear(y, { approx: true })).join('、')}；当前所选入局年 ${formatYear(entryYear, { approx: true })} 没有包。改选该入局年可载入真实内容，否则以 W1/W0 行为进入。`],
      });
    }
    return placeholderBlock({
      title: '本席暂无 W2 席位包（试点未覆盖）',
      tag: 'W2 缺口',
      lines: ['W2 只落盘部分试点席位包（秦汉 exemplar 等）；本席在后续批次补齐。进入后保持真实时钟 + W1 规则空阶段 + W0 结构占位，不造假内容。'],
    });
  }
  const seatObj = pack.seat || {};
  const card = seatObj.entry_card && typeof seatObj.entry_card === 'object' ? seatObj.entry_card : {};
  const dossier = pack.dossier && typeof pack.dossier === 'object' ? pack.dossier : null;
  const counts = packCounts(pack);
  const COUNT_LABELS = { actors: '行动者', relations: '关系', institutions: '机构', venues: '场域', channels: '通道', traditions: '传统', currents: '当下思潮', currentCandidates: '候选思潮', programs: '纲领', goalClusters: '目标簇', policyTemplates: '政策模板', policies: '政策条款', obligations: '义务', outcomes: '后果', facts: '事实', registers: '领域量', flowRules: '流量规则' };
  const countText = Object.entries(counts).filter(([, v]) => v > 0).map(([k, v]) => `${COUNT_LABELS[k] || k} ${v}`).join(' · ') || '（包内 objects 为空）';
  // 场域：seat.arena = {forums:[...], vetoes:[...]}（forum 可能是对象/字符串）
  const arena = card.arena && typeof card.arena === 'object' ? card.arena : (seatObj.arena && typeof seatObj.arena === 'object' ? seatObj.arena : null);
  const nameOf = (x) => (typeof x === 'string' ? x : (x && typeof x === 'object' ? (x.name || x.label || x.title || x.forum || x.venue_ref || x.id || '') : ''));
  const arenaParts = [];
  if (arena) {
    const forums = asList(arena.forums).map(nameOf).filter(Boolean);
    const vetoes = asList(arena.vetoes).map(nameOf).filter(Boolean);
    if (forums.length) arenaParts.push(`受理/议事：${forums.join('、')}`);
    if (vetoes.length) arenaParts.push(`否决/阻力：${vetoes.join('、')}`);
  }
  const arenaText = arenaParts.length ? arenaParts.join('；') : null;

  const body = h('div', { class: 'seat-pack-body', 'data-ui-scan': 'skip' });

  body.append(kvList([
    { k: '谁在台上', v: card.who_rules ?? null, pendingText: '席位包未写 who_rules' },
    { k: '盟约', v: card.promise ?? null, pendingText: '席位包未写 promise' },
    { k: '等你失败的人', v: card.who_waits_for_failure ?? card.opponents ?? null, pendingText: '席位包未写 who_waits_for_failure' },
    { k: '场域', v: arenaText, pendingText: '席位包未写 arena' },
    { k: '旧债', v: card.debts ?? null, pendingText: '席位包未写 debts' },
    { k: '最紧的生产条件', v: card.bottlenecks ?? null, pendingText: '席位包未写 bottlenecks' },
    { k: '暗流', v: card.undercurrents ?? null, pendingText: '席位包未写 undercurrents' },
    { k: '可走的路', v: card.paths ?? null, pendingText: '席位包未写 paths' },
    { k: '诸地', v: card.regions ?? null, pendingText: '席位包未写 regions' },
  ]));
  body.append(h('p', { class: 'fine' }, `席位包对象（真实 objects 计数）：${countText}。`));

  // 档案摘要
  const dossierParts = [];
  if (dossier) {
    const nm = dossier.names && typeof dossier.names === 'object' ? dossier.names : null;
    dossierParts.push(h('dl', { class: 'kv compact' },
      h('div', { class: 'kv-row' }, h('dt', null, '自称 / 他称'), h('dd', null, nm ? [nm.endonym, ...(Array.isArray(nm.exonyms) ? nm.exonyms : [])].filter(Boolean).join('；') || '未写' : '档案未写 names')),
      h('div', { class: 'kv-row' }, h('dt', null, '内部差异'), h('dd', null, txt(dossier.internal_differences, 300) || '未写')),
      h('div', { class: 'kv-row' }, h('dt', null, '冲突'), h('dd', null, txt(dossier.conflicts, 300) || '未写')),
      h('div', { class: 'kv-row' }, h('dt', null, '沉默 / 未记'), h('dd', null, txt(dossier.silences, 200) || '未写')),
      h('div', { class: 'kv-row' }, h('dt', null, '不可压平'), h('dd', null, txt(dossier.must_not_collapse, 240) || '未写')),
      h('div', { class: 'kv-row' }, h('dt', null, '依据谁记录'), h('dd', null, txt(dossier.recorded_by, 200) || '未写')),
      h('div', { class: 'kv-row' }, h('dt', null, '证据 / 争议'), h('dd', null, `${Array.isArray(dossier.evidence) ? dossier.evidence.length : 0} 条证据 · ${Array.isArray(dossier.disputes) ? dossier.disputes.length : 0} 条争议 · ${Array.isArray(dossier.sources) ? dossier.sources.length : 0} 条来源`)),
    ));
  } else {
    dossierParts.push(placeholderBlock({ title: '席位包未含 dossier', tag: 'W2 缺口' }));
  }
  body.append(h('details', { class: 'seat-pack-details' }, h('summary', null, '展开席位档案摘要（W2 真实 dossier 字段）'), ...dossierParts));

  // 对象计数 + 关键清单
  const objDetails = h('details', { class: 'seat-pack-details' },
    h('summary', null, `展开席位包对象清单（${Object.values(pack.objects || {}).reduce((n, v) => n + (Array.isArray(v) ? v.length : (v && typeof v === 'object' ? Object.keys(v).length : 0)), 0)} 项）`),
    listBlock('行动者', pack.objects?.actors, 'actors', { limit: 4 }),
    listBlock('关系实例', pack.objects?.relations ?? pack.objects?.relationInstances, 'relations', { limit: 4 }),
    listBlock('思想资源 / 传统', pack.objects?.traditions, 'traditions', { limit: 4 }),
    listBlock('当下思潮 / 运动', pack.objects?.currents, 'currents', { limit: 4 }),
    listBlock('纲领', pack.objects?.programs, 'programs', { limit: 4 }),
    listBlock('执政目标簇', pack.objects?.goalClusters ?? pack.objects?.goal_clusters, 'goalClusters', { limit: 4 }),
    listBlock('政策模板', pack.objects?.policyTemplates, 'policyTemplates', { limit: 4 }),
    listBlock('义务', pack.objects?.obligations, 'obligations', { limit: 4 }),
    listBlock('后果（H）', pack.objects?.outcomes ?? pack.objects?.consequences, 'outcomes', { limit: 4 }),
    listBlock('事实 / 生产条件', pack.objects?.facts ?? pack.objects?.productionFacts, 'facts', { limit: 4 }),
  );
  body.append(objDetails);

const _isVarPack = pack.isVariant === true;
const _varY = _isVarPack ? Number(pack.variantYear ?? pack.entryYear) : null;
const _varLabel = _varY === null || !Number.isFinite(_varY) ? '' : (_varY < 0 ? `前${-_varY}` : String(_varY));
return section(_isVarPack ? `多年入口变体席位包（真实内容 · 入局年 ${_varLabel}）` : 'W2 席位包（试点 · 真实内容）', {
level: 3, className: 'seat-pack-panel',
aside: h('div', { class: 'badge-line seat-pack-badges' },
badge(_isVarPack ? `多年入口变体 · 入局年 ${_varLabel}` : 'W2 席位包已载入', 'badge-evidence'),
badge(`入局年 ${formatYear(packEntryYearOf(pack), { approx: true })}`, 'badge-plain'),
),
}, body);
}

// ---------------------------------------------------------------------------
// 局面：W2 内容账目面板
// ---------------------------------------------------------------------------

export function renderW2ContentPanel(seat, session) {
  const state = session && session.state ? session.state : null;
  const panel = h('section', { class: 'panel w2-panel', id: 'w2-content' });
  panel.append(h('div', { class: 'panel-head' },
    h('div', null,
      h('h2', { class: 'panel-title' }, 'W2 席位包 · 真实内容账目'),
      h('p', { class: 'panel-sub' }, '只展示内核 state 里真实初始化出的对象与日志；无包/未初始化处标 W2 缺口，不编造。W2 只覆盖部分试点席位，不是完整游戏。'),
    ),
    h('div', { class: 'panel-aside' }, h('span', { class: 'mono-id' }, 'W2')),
  ));
  const body = h('div', { class: 'panel-body' });
  panel.append(body);

  if (!state) {
    body.append(placeholderBlock({ title: '内核未创建 state：W2 内容账目不可用', tag: 'W1 规则未接', lines: ['无 state；本席的席位包状态无法读取。'] }));
    return panel;
  }
  const counts = contentCounts(state);
  if (!counts) {
    const reason = contentLogReason(state);
    body.append(placeholderBlock({
      title: '本席未载入 W2 试点席位包：真实内容账目为空',
      tag: 'W2 缺口',
      lines: [
        '当前席位/入局年没有可用的试点席位包（W2 只落盘部分试点）；局面保持 W1 规则空阶段 + W0 结构占位，推进只走时钟，不造假内容。',
        reason ? `内核 log：${reason.kind}${reason.reason ? `（${reason.reason}）` : ''}` : null,
      ].filter(Boolean),
      note: 'W3+ 继续全量 120 席；届时本面板会自动显示真实对象账目。',
    }));
    return panel;
  }

  const c = counts;
  const countPairs = [['行动者', c.actors], ['关系', c.relations], ['机构', c.institutions], ['场域', c.venues], ['传统', c.traditions], ['当下思潮', c.currents], ['纲领', c.programs], ['目标 claim', c.goals], ['政策条款', c.clauses], ['义务', c.obligations], ['后果', c.outcomes], ['事实', c.facts], ['领域量 register', c.registers]];
  const inForce = Object.values(state.policies?.clauses || {}).filter((x) => x && x.status === 'in_force');
  const counters = state.counters && state.counters.rules ? state.counters.rules : null;
  const COUNTER_LABELS = { targets: '执行目标', fulfilled: '履行', unfulfilled: '未履行', delayed: '延迟', distorted: '走样', expired: '到期', delinquent: '义务拖欠', defaulted: '义务违约', outcomes: '后果', relationSettlements: '关系结算段', settlementPeriods: '期结算', currentsBlocked: '思潮未生成', currentsSpawned: '思潮生成', currentsActivated: '思潮激活', goalsCreated: '目标建立', flowApplied: '流量应用', flowSkipped: '流量跳过', phiEvaluations: '思潮评估', goalChecks: '目标检验', goalResultChanges: '目标结果变化', proposals: '政策提案', adopted: '政策采纳', rejected: '政策未采纳', vetoed: '政策被否决', blocked: '被阻断' };
  const counterBits = counters ? Object.entries(counters).filter(([, v]) => typeof v === 'number' && v !== 0).map(([k, v]) => `${COUNTER_LABELS[k] || k} ${v}`) : [];

  body.append(h('dl', { class: 'kv compact' },
    h('div', { class: 'kv-row' }, h('dt', null, '初始化'), h('dd', null, `state.meta.content 已载入（席位 ${state.meta.content.seatId} · 入局年 ${formatYear(state.meta.content.entryYear, { approx: true })} · 档案 ${(state.meta.content.dossierIds || []).join('、') || '—'}）`)),
    h('div', { class: 'kv-row' }, h('dt', null, '对象计数（meta.content.counts）'), h('dd', null, countPairs.filter(([, v]) => typeof v === 'number').map(([k, v]) => `${k} ${v}`).join(' · '))),
    h('div', { class: 'kv-row' }, h('dt', null, '规则层'), h('dd', null, `${state.rules?.enabled ? `已启用 · ${state.rules.version || 'w1'}` : '未启用'}；在行政策条款 ${inForce.length} 条`)),
    h('div', { class: 'kv-row' }, h('dt', null, '规则计数（非零）'), h('dd', null, counterBits.length ? counterBits.join(' · ') : '全部为 0（尚未产生规则记录）')),
  ));

  body.append(h('div', { class: 'w2-object-grid' },
    listBlock('政策条款（在行）', state.policies?.clauses, 'policyClauses', { limit: 6 }),
    listBlock('义务', state.obligations, 'obligations', { limit: 6 }),
    listBlock('当下思潮', state.currents, 'currents', { limit: 6 }),
    listBlock('纲领', state.programs, 'programs', { limit: 6 }),
    listBlock('执政目标 claims', collectClaims(state), 'goalClaims', { limit: 6 }),
    listBlock('后果（H）', state.outcomes, 'outcomes', { limit: 6 }),
    listBlock('候选思潮（尚未生成）', state.currentCandidates, 'currents', { limit: 4 }),
    listBlock('年度流量规则（flowRules）', state.flowRules, 'flowRules', { limit: 4 }),
  ));
  return panel;
}

function collectClaims(state) {
  const out = [];
  for (const cluster of Object.values(state.goalClusters || {})) {
    if (!cluster || !Array.isArray(cluster.claims)) continue;
    for (const c of cluster.claims) out.push(c);
  }
  return out;
}

// clause / claim 的专门规格（不进 SPECS 以保持通用）
function clauseLine(c) {
  const bits = [];
  for (const k of ['policyRef', 'status', 'executors', 'proposedBy', 'forum', 'enactedYear']) {
    const v = c[k];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) continue;
    bits.push(`${k}：${txt(v, 80)}`);
  }
  return h('li', null, h('strong', { class: 'state-obj-title' }, c.clauseId || c.id || '条款'), bits.length ? h('span', { class: 'state-obj-meta' }, ` — ${bits.join(' · ')}`) : null);
}
function claimLine(c) {
  const bits = [];
  if (c.goalId) bits.push(`goalId：${c.goalId}`);
  for (const k of ['supporters', 'payers', 'opponents', 'criteria', 'tensions']) {
    const v = c[k];
    if (Array.isArray(v) ? v.length : (v !== undefined && v !== null && v !== '')) bits.push(`${k}：${txt(v, 70)}`);
  }
  if (c.test_state !== undefined && c.test_state !== null && c.test_state !== '') bits.push(`test_state：${txt(c.test_state, 70)}`);
  return h('li', null, h('strong', { class: 'state-obj-title' }, c.statement || c.promise || c.goalId || 'claim'), bits.length ? h('span', { class: 'state-obj-meta' }, ` — ${bits.join(' · ')}`) : null);
}

function listBlock(label, coll, kind, opts = {}) {
  const items = objs(coll);
  return h('div', { class: 'state-list-block' },
    h('h4', null, `${label}（${items.length}）`),
    objectList(coll, kind, opts) || h('p', { class: 'muted-line' }, '（无）'),
  );
}

// ---------------------------------------------------------------------------
// 资料各卷：真实 state 账目块（无内容 → W2 缺口占位）
// ---------------------------------------------------------------------------

export function stateConditionBlock(state) {
  if (!state) return noContentBlock(null, '生产条件');
  if (!contentCounts(state)) return noContentBlock(state, '生产条件');
  const registers = [];
  for (const [region, regs] of Object.entries(state.registers || {})) {
    if (!regs || typeof regs !== 'object') continue;
    for (const [name, r] of Object.entries(regs)) {
      if (!r || typeof r !== 'object') continue;
      registers.push({ id: `${region} · ${name}`, region, register: name, value: r.value, unit: r.unit, year: r.year });
    }
  }
  return section('W2 真实账目 · 生产条件（state.facts / state.registers）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '事实与领域量带来源/单位；不做 0–5 分') },
    h('div', { class: 'state-two-col' },
      listBlock('事实 / 生产条件', state.facts, 'facts', { limit: 10 }),
      h('div', { class: 'state-list-block' },
        h('h4', null, `领域量 registers（${registers.length}）`),
        registers.length
          ? h('ul', { class: 'plain spaced state-object-list', 'data-ui-scan': 'skip' }, registers.slice(0, 10).map((r) => h('li', null, h('strong', null, r.region), ` · ${r.register}：${r.value ?? '—'} ${r.unit ?? ''}（${r.year ?? '—'}；引擎当前值）`)))
          : h('p', { class: 'muted-line' }, '（无）'),
      ),
    ),
    h('p', { class: 'fine' }, '领域量是内核 register 的当前值（带单位/年份），不是界面评分；分配/结算的来由见 tickLog 与各条款/义务。'),
  );
}

export function stateRelationBlock(state) {
  if (!state) return noContentBlock(null, '关系账');
  if (!contentCounts(state)) return noContentBlock(state, '关系账');
  return section('W2 真实账目 · 关系实例（state.relations）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '只列本席真实关系对象；内部结算量不展示') },
    listBlock('关系实例', state.relations, 'relations', { limit: 12 }) || h('p', { class: 'muted-line' }, '（无）'),
    h('p', { class: 'fine' }, '关系实例的 fields/terms 是内容层描述；内核的 lastSettlement（pool/rates/gain/loss/delta）是内部模拟摘要，按引擎约定不作为玩家读数展示。'),
  );
}

export function stateIdeasBlock(state) {
  if (!state) return noContentBlock(null, '论说与思潮');
  if (!contentCounts(state)) return noContentBlock(state, '论说与思潮');
  return section('W2 真实账目 · 思想资源与当下思潮（state.traditions / state.currents / state.programs）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '本地命名；不设单一量化读数') },
    h('div', { class: 'state-two-col' },
      listBlock('思想资源 / 传统', state.traditions, 'traditions', { limit: 8 }),
      listBlock('当下思潮 / 运动', state.currents, 'currents', { limit: 8 }),
    ),
    listBlock('纲领（program）', state.programs, 'programs', { limit: 8 }),
    listBlock('候选思潮（currentCandidates，尚未生成）', state.currentCandidates, 'currents', { limit: 4 }),
  );
}

export function stateGoalsBlock(state) {
  if (!state) return noContentBlock(null, '执政目标');
  if (!contentCounts(state)) return noContentBlock(state, '执政目标');
  const claims = collectClaims(state);
  return section('W2 真实账目 · 执政目标簇（state.goalClusters）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '目标是结构生成的；真实动作（解释/偏离）见 W4 目标面板，改派/重选未接') },
    claims.length ? objectList(claims, 'goalClaims', { limit: 10 }) : h('p', { class: 'muted-line' }, '（无 claim）'),
    h('p', { class: 'fine' }, `目标簇 ${Object.keys(state.goalClusters || {}).length} 个 · claim ${claims.length} 条；supporters/opponents 是具体的人与机构，不是分数。`),
  );
}

export function stateArrangementsBlock(state) {
  if (!state) return noContentBlock(null, '安排与在办');
  if (!contentCounts(state)) return noContentBlock(state, '安排与在办');
  return section('W2 真实账目 · 政策 / 义务 / 后果（state.policies / obligations / outcomes）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '只读；W2 不提供提案/采纳/强推按钮') },
    h('div', { class: 'state-two-col' },
      listBlock('在行政策条款', state.policies?.clauses, 'policyClauses', { limit: 8 }),
      // W3：不可行模板不列；可行未采纳的模板只在下方“可议政策”面板列出（可操作）。这里只列真实提案记录。
      listBlock('提案记录（policyProposals）', state.policyProposals, 'policyProposals', { limit: 6 }),
    ),
    h('div', { class: 'state-two-col' },
      listBlock('义务', state.obligations, 'obligations', { limit: 8 }),
      listBlock('后果（H）', state.outcomes, 'outcomes', { limit: 8 }),
    ),
    h('p', { class: 'fine' }, '条款条款状态（in_force/expired/revoked）与义务状态（active/delinquent/defaulted/expired）来自引擎真实 state；推进一年/一拍后在这里与 tickLog 里看变化。'),
  );
}

export function stateChronicleBlock(state) {
  if (!state) return noContentBlock(null, '世情与沿革');
  if (!contentCounts(state)) return noContentBlock(state, '世情与沿革');
  return section('W2 真实账目 · 行动者 / 机构 / 场域（state.actors / institutions / venues）', { level: 3, aside: h('span', { class: 'panel-aside-note' }, '内容层对象；不含 AI 世界/网络模拟') },
    h('div', { class: 'state-two-col' },
      listBlock('行动者', state.actors, 'actors', { limit: 10 }),
      listBlock('机构', state.institutions, 'institutions', { limit: 8 }),
    ),
    listBlock('场域', state.venues, 'venues', { limit: 8 }),
  );
}
