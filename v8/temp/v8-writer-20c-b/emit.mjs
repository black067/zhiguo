// W8 20c 紧凑席生成器：从精简 spec 生成完整 SEAT_PACK 字面量（不截断字段；默认补齐 schema 必填骨架）。
import { writeFileSync } from 'node:fs';

const arr = (x) => (x === undefined || x === null ? [] : Array.isArray(x) ? x : [x]);
const nm = (x) => (typeof x === 'string' ? { name: x } : x);
const act = (x) => (x.startsWith('actor.') ? x : 'actor.' + x);

export function build(s) {
  const S = s.short;
  const sourcesShort = s.sources.map((x) => x.short || x.label.split(',')[0].slice(0, 24));
  // actors
  const actors = s.actors.map((a) => {
    const A = {
      id: a.id, name: a.name, archetype: [a.arch || 'producer'],
      position: { region: s.region, relation_instance_refs: a.rel || [s.relations[0].id], identity: a.identity || a.name, org: a.org || a.name.split('—')[0] },
      resources: a.res || ['组织/人力/资源（条件性）'],
      organization: { type: a.orgType || a.org || a.name.split('—')[0], reach: a.reach || '本区域/全国（条件性）', note: a.note || '条件性/评价争议。' },
      channels: arr(a.channels).length ? arr(a.channels).map(nm) : [{ name: (a.org || a.name.split('—')[0]) + '—组织/行动（条件性）' }],
      exit_options: a.exits || ['体制/外部变化（条件性）'],
      venues: a.venues || [s.venues[0].id],
      demands: a.demands || ['利益/诉求（条件性）'],
      red_lines: a.redlines || ['核心利益/生存（条件性）'],
      posture: a.posture || (a.name.split('—')[0] + '—立场/行动；条件性；非单一。'),
      alliances: a.allies || [], rivals: a.rivals || [],
      evidence: [{ id: 'ev.' + a.id, statement: a.ev || (a.identity || a.name), evidence_status: 'attested', source_refs: [sourcesShort[0]] }],
    };
    if (a.evidence) A.evidence = a.evidence;
    return A;
  });
  // relations
  const relations = s.relations.map((r) => ({
    id: r.id, region_id: s.region, sector: r.sector, type: r.type,
    fields: r.fields || {
      possession_control: '土地/资源/组织—占有/控制（条件性）；非“现代产权/已定型”。',
      labor_coercion_consent: '民众/基层—劳动/义务/合作/抵抗（条件性）。',
      surplus_extraction: '租税/提取/再分配—承担/条件性；非固定加成。',
      exchange_credit_redistribution: '交换/信贷/再分配—条件性。',
      membership_exit: '身份/成员/退出—条件性；非“现代公民”。',
      legitimation_opposition: '正当性/反对—条件性；评价争议。',
    },
    terms: r.terms || ['关系/制度/身份', '资源/劳动/义务'],
    predominance: { status: r.status || '主导/并存（入场即具）', basis: (r.basis || (r.sources && r.sources[0]) || '档案/研究') + '。' },
    coexistence: { with: r.with || s.relations.find((x) => x.id !== r.id).id, mode: r.mode || '并存/交叉' },
    reversal_paths: r.reversals || ['制度/条件变化（条件性）'],
    recent_changes: r.changes || ['入场局势：' + r.sector],
    settlement: r.reg ? { region: s.region, register: r.reg.register, rates: r.reg.rates || { extraction: 0.3, incentive: 0.35, coercion: 0.35 }, requires: r.reg.requires || [], note: r.reg.note || '期结算示意；内部示意，非固定加成。' } : undefined,
    sources: r.sources || [sourcesShort[0]],
  }));
  // institutions
  const institutions = s.institutions.map((i) => ({
    id: i.id, type: i.type, carrier: i.carrier,
    rules: i.rules, resources: i.resources || ['组织/人力/资源（条件性）'],
    venue_refs: i.venues || [s.venues[0].id], creation_conditions: i.cond || [],
    evidence: [{ id: 'ev.' + i.id, statement: i.ev || i.rules[0], evidence_status: 'attested', source_refs: [sourcesShort[0]] }],
    lifecycle: { capture: i.capture || [{ trigger: i.rules[0], who_benefits: '统治/组织/上层（条件性）', who_bears: '民众/基层/被排除者（条件性）', evidence: sourcesShort[0], consequence: '制度/关系/代价并存；条件性。' }], co_optation: [], reinterpretation: [], corruption: [] },
    notes: i.notes || '非“单一/已完成/必然”；条件性/评价争议。',
  }));
  // venues
  const venues = s.venues.map((v) => ({
    id: v.id, name: v.name, who_enters: v.who || ['相关行动者/民众（条件性）'], procedure: v.proc || ['会商/决策/执行（条件性）'],
    veto_points: v.veto || ['上层/外部/条件性'], scope: v.scope || v.name,
    records_leakage: { records: v.records || (sourcesShort[0] + '/档案/报刊/研究'), leakage: v.leakage || '民众/基层/妇女/被排除者多无自述；经后世研究/口述重构' },
    active_when: v.active || ['入场即具（' + s.year + '）'],
    evidence: [{ id: 'ev.' + v.id, statement: v.ev || v.name, evidence_status: 'attested', source_refs: [sourcesShort[0]] }],
    notes: v.notes || '多行动者/代价/争议并写。',
  }));
  // traditions
  const traditions = s.traditions.map((t) => ({
    id: t.id, local_name: t.local, category: t.category || 'custom',
    provenance: { period: t.period || (s.year + ' 前—' + s.year + '（本席入局 ' + s.year + '）'), era_band: 'EXT20', year_start: t.start || s.year - 30, year_end: t.end || s.year, region: s.region },
    texts: { oral: t.oral || [t.local + '（口传/仪式/条件性）'], written: t.written || [sourcesShort[0]] },
    symbols: t.symbols || [t.local],
    concepts: t.concepts || ['term.early.reciprocity', 'term.early.minben', t.local.split('—')[0]],
    carriers: t.carriers || [t.local.split('—')[0] + '—群体/机构（条件性）'],
    institutions: (t.insts || [t.local.split('—')[0] + '—组织（条件性）']).map(nm),
    status: { state: t.state || (t.local + '：入场即具；条件性/评价争议。'), evidence: t.evidence || (sourcesShort[0] + '。') },
    reinterpretation_evidence: t.reinterp || ['后世/研究重释（条件性）；评价争议。'],
    translation_chain: [],
    sources: t.sources || [sourcesShort[0]],
    linked_currents: t.currents || [],
    misreadings: t.misread || ['单一化/本质化/必然化读法（须避免）'],
    reachability: { rarity: 'common', basis: s.year + ' 年入场即具', path: s.id + ' ' + s.year + ' 初始传统', seat_refs: [s.id], year_window: [s.year, 2000] },
  }));
  // currents
  const currents = s.currents.map((c) => {
    const tr = c.tradition || [s.traditions[0].id];
    const claim = c.claims || {};
    return {
      id: c.id,
      context: { region: s.region, era: '20c', year: c.year || s.year, band_id: 'EXT20', seat: s.id, society: c.society || s.short, conditions: c.cond || [], carriers: c.carriers || [s.actors[0].id] },
      local_name: c.local, gloss: c.gloss || ('今语注：' + c.local + '；' + s.year + ' 入场即具；条件性/评价争议。'),
      claims: {
        authority: claim.authority || (c.local.split('—')[0] + '—权威/主导（条件性）；非“单一/已完成”。'),
        obligation: claim.obligation || '民众/基层/被排除者—承担/义务/抵抗（条件性）。',
        wealth_labor: claim.wealth_labor || '土地/劳动/资源/分配—条件性；非固定加成。',
        family_gender: claim.family_gender || '家庭/性别/照护—分工/权利（条件性）。',
        sacred_ritual: claim.sacred_ritual || '信仰/礼俗/仪式—秩序/条件性。',
        membership: claim.membership || '身份/成员/边界—条件性；非“现代公民/单一民族”。',
      },
      derived_from: { tradition_refs: tr, concept_refs: c.conceptors || ['term.early.minben'], text_refs: c.texts || [sourcesShort[0]], formation_schema_ref: '', triggering_facts: c.cond || [] },
      linked_traditions: tr, interface_hooks: [],
      carriers: c.carriers || [s.actors[0].id],
      organizations: (c.orgs || []).map(nm), institutions: (c.insts || []).map(nm),
      channels: (c.channels || []).map(nm), patrons: (c.patrons || []).map(nm),
      actions: (c.actions || []).map(nm), texts_slogans: c.slogans || [c.local],
      stance_to: { relation: c.relation || s.relations[0].sector, goal: c.goal || '支持“' + c.local + '”（条件性）', policy: c.policy || '' },
      allies: (c.allies || []).map(nm), opponents: (c.opponents || []).map(nm),
      repression: [{ note: c.repression || '动员/强制/代价—民众/基层/被排除者承受（条件性；简略可切具体）。' }],
      co_optation: [{ note: c.cooptation || '以制度/资源/身份吸纳部分群体；被排除者/抵抗者—条件性。' }],
      factions: (c.factions || []).map(nm),
      recent_evidence: c.recent || [c.local + '：入场即具（条件性）。'],
      appears_if: c.cond || [], cannot_if: [],
      status: { state: c.state || (c.local + '：入场即具；条件性/评价争议；非“已完成/必然”）。'), evidence: c.evidence || (sourcesShort[0] + '。') },
      sources: [{ label: c.sources || sourcesShort[0], type: 'secondary', note: '多视角；评价争议。' }],
      reachability: { rarity: 'common', basis: s.year + ' 年入场即具', path: s.id + ' ' + s.year + ' 初始思潮', seat_refs: [s.id], year_window: [c.year || s.year, 2000] },
    };
  });
  // programs
  const programs = s.programs.map((p) => ({
    program_id: p.id, emic_name: p.emic, gloss: p.gloss || ('今语注：' + p.emic + '；条件性/评价争议。'),
    source_current_refs: p.currents || [s.currents[0].id], tradition_refs: p.tradition || [s.traditions[0].id], concept_refs: p.conceptors || ['term.early.minben'],
    diagnosis: p.diagnosis || (p.emic + '：多方互动/条件性/代价/争议。'),
    claims: p.claims || [p.emic.split('—')[0] + '—主张/动员'],
    goals: (p.goals || [p.emic.split('—')[0] + '—目标（条件性）']).map((g) => (typeof g === 'string' ? { claim: g, priority: '首要', note: '条件性/争议。' } : g)),
    means: (p.means || [p.emic.split('—')[0] + '—组织/政策/动员（条件性）']).map((m) => (typeof m === 'string' ? { means: m, conditions: p.cond || [], note: '条件性。' } : m)),
    timetable: p.timetable || { order: [s.year + ' 入场'], horizons: [{ year: s.year, note: '入场' }], note: '条件性/争议；不写“必然”。' },
    supporters: (p.supporters || [s.actors[0].id]).map(nm), bearers: p.bearers || [s.actors[0].id],
    organizations: (p.orgs || []).map(nm), patrons: (p.patrons || []).map(nm),
    beneficiaries: p.beneficiaries || ['支持群体/上层（条件性）'], burden_bearers: p.burden || ['民众/基层/被排除者（条件性）'],
    opponents: (p.opponents || []).map(nm), rivals: (p.rivals || []).map(nm),
    relations_to_RGP: { R: p.R || s.relations.map((r) => r.id), G: [s.goal.id], P: p.P || [] },
    conditions: { appears_if: p.cond || [], cannot_if: [], note: '入场即具；条件性/后续。' },
    evidence_refs: p.evidenceRefs || ['ev.' + p.id, 'ev.' + s.actors[0].id], parent_refs: [], split_refs: [], merge_refs: [], status: p.status || 'organized',
    provenance: { period: p.period || (s.year + '—（本席入局 ' + s.year + '）'), era_band: 'EXT20', year_start: s.year, year_end: 2000, region: s.region }, interface_hooks: [],
    notes: p.notes || '条件性/多行动者/代价/争议并写。',
  }));
  // goal
  const g = s.goal;
  const goalClusters = [{
    id: g.id, seat_ref: s.id, statement: g.statement,
    genealogy: {
      program_refs: g.programs || s.programs.map((p) => p.id), current_refs: g.currents || s.currents.map((c) => c.id), tradition_refs: g.tradition || s.traditions.map((t) => t.id),
      coalition_interests: g.interests || [], dependencies: g.dependencies || [], external_pressures: g.pressures || [], path_dependencies: g.paths || [], historical_commitments: g.commitments || [],
    },
    supporters: (g.supporters || [s.actors[0].id]).map(nm), payers: (g.payers || ['民众/基层（条件性）']).map(nm), opponents: (g.opponents || []).map(nm),
    promise: g.promise, criteria: g.criteria, horizon: g.horizon || (s.year + '—2000；后续为条件性。'),
    tensions: g.tensions || ['主导联盟/民众/外部—条件性张力。'], test_state: 'untested',
    reinterpretation_options: g.reinterpret || ['多视角重释；反对单一定性/必然化。'],
    deviation_cost: { coalition: '支持/合作受损（条件性）', current: '正当性/信任受损（条件性）', note: '不必为固定惩罚数值。' },
    evidence: [{ id: 'ev.' + g.id, statement: g.ev || g.statement, evidence_status: 'attested', source_refs: sourcesShort }],
    notes: g.notes || '多行动者/代价/争议并写；不写“必然/唯一/本质”。',
  }];
  // templates
  const mkExec = (x, ex) => ({ executor: ex, requires: x.requires || [], delayYears: x.delay ?? 0, durationYears: x.duration ?? 5, flows: (x.flows || []).map((f) => ({ region: s.region, register: f.register, op: f.op || 'add', value: f.value, unit: f.unit, note: f.note || '条件性/示意估算；非固定加成。' })) });
  const policyTemplates = s.templates.map((t) => {
    const ex = t.executor || t.executors[0];
    const clauseId = 'clause.' + t.id;
    return {
      id: t.id, domain: t.domain || 'trade', name: t.name, proposed_by: t.by || [t.executors[0]], forum_requirements: t.forum || [s.venues[0].id], vetoes: t.vetoes || [],
      executors: t.executors, clauses: t.clauses, payments: t.payments || { who_pays: ['民众/基层（条件性）'], who_benefits: t.executors.map((x) => x), unaccounted: ['被排除者/妇女/儿童（条件性）'] },
      delays: t.delays || [{ years: t.delay ?? 0, note: '入场可提/条件性。' }], distortion_directions: t.distort || ['执行/资源/条件性偏差。'],
      conditions: t.conditions || [], if_no_action: t.ifno || '不推进则问题延续/恶化（条件性）；不写“必然”。', reversibility: t.rev || '中等；可调整/后续。',
      variants: t.variants || ['入口（' + s.year + '）'], cross_context_examples: t.cross || [{ context: t.name, outcome: t.clauses[0].slice(0, 48), outcome_class: 'A（条件具备）', sources: [sourcesShort[0]] }],
      effect_hooks: [{ hook: 'add_policy_clause', params: { clause_ref: clauseId } }], interface_hooks: [],
      applies_if: { regions: [s.region], era_bands: ['EXT20'], years: t.years || [s.year, s.year + 4], facts: t.conditions || [], note: '入口可提（' + s.year + '）。' },
      execution: mkExec(t, ex), sources: t.sources || [sourcesShort[0]], notes: t.notes || '入口可提模板（executor∈actors；flows 带 unit；conditions 注册 true；applies_if.years 含入口年；无在行 clause 指向）。',
    };
  });
  const policies = s.clauses.map((c) => ({
    id: c.id, clauseId: c.id, policyRef: c.policyRef, status: 'in_force', inForce: true, enactedYear: s.year,
    proposedBy: c.by || c.executors[0], forum: c.forum || s.venues[0].id, executors: c.executors, program_refs: c.program || [s.programs[0].id], evidence_refs: ['ev.' + c.id],
    text: c.text, execution: mkExec(c, c.executor || c.executors[0]), notes: c.notes || '在行 clause；引用框架模板；不与入口模板同 policyRef。',
  }));
  const obligations = s.obligations.map((o) => ({
    id: o.id, instance: o.instance, type: o.type, terms: o.terms, status: 'active', addedYear: s.year, executor: o.executor,
    execution: mkExec(o, o.executor), consequence: { note: o.consequence || '拖欠/逃避→义务/负担/秩序问题；条件性；无固定数值。' },
    evidence_refs: ['ev.' + o.id], notes: o.notes || '义务；入场即具；非“已完成/单一”。',
  }));
  const outcomes = s.outcomes.map((o) => ({
    id: o.id,
    who_orders: (o.orders || ['主导 coalition/上层（条件性）']).map(nm), who_executes: (o.executes || ['组织/执行者（条件性）']).map(nm), who_bears: (o.bears || ['民众/基层/被排除者（条件性）']).map(nm),
    harms: o.harms, magnitude: { basis: o.basis || '无单一确数；统计有争议；本席不写精确数字；以示意/估算标注。', note: o.magNote || '不写具体数字；不写“必然/唯一”。' },
    distribution: o.distribution || '上层/支持群体—获益/条件性；民众/基层/被排除者—承担/代价（条件性）。',
    text_concise: o.textConcise, text_explicit: o.textExplicit, mechanism_effects: o.mech || ['emit_consequence', 'set_flag', 'change_register'],
    sources: o.sources || sourcesShort, contestation: [{ note: o.contest || '多视角/史料立场不同；本席不写单一结论/精确数字。' }],
    memory: { note: o.memory || (sourcesShort.join('；') + ' 记本席事件/制度/人物；民众/基层/被排除者多经他者/后世记录。') },
    accounting: { counted: o.counted || ['主导 coalition/制度—行动/获益（条件性）'], uncounted: o.uncounted || ['民众/基层/妇女/儿童/被排除者—代价/承担'], note: '上记为内部/对照用；不设总分/善良分/统一胜利/排名。' },
  }));
  const facts = s.facts.map((f) => ({
    id: f.id, region_id: s.region, domain: f.domain, aspect: f.aspect || '合', statement: f.statement, evidence: f.evidence || sourcesShort[0],
    carrier: f.carrier || [s.actors[0].id], constraint: f.constraint || '入场即具；后续为条件；评价争议。',
    trend: { direction: f.trend || 'stable', evidence: f.trendEv || (f.domain + '：入场即具/条件性。') }, valid_from: f.from || s.year, valid_to: f.to || 2000, sources: f.sources || sourcesShort,
  }));
  const registers = s.registers.map((r) => ({ id: 'register.' + r.register, region: s.region, register: r.register, value: r.value, unit: r.unit, year: s.year, basis: r.basis || '示意估算', note: r.note || '登记量；非精确统计/非固定加成。' }));
  const flows = (s.flows || []).map((f) => ({ id: f.id || ('flow.' + f.register), region: s.region, register: f.register, op: f.op || 'add', value: f.value, unit: f.unit, requires: f.requires || [], startYear: f.startYear || s.year + 1, endYear: f.endYear || s.year + 6, note: f.note || '年度领域量流量；条件性；试点估算，待校准。', evidence_refs: f.evidence_refs || [sourcesShort[0]] }));
  const nodes = (s.nodes || []).map((n) => ({
    id: n.id, name: n.name, summary: n.summary,
    trigger: { appears_if: n.appears || [], deadlineYears: n.deadline || 2, precursorYears: 1, windowYears: 1, once: true, precursor: n.precursor || [] },
    evidence_refs: n.evidence_refs || sourcesShort,
    steps: n.steps.map((st) => ({ id: st.id, prompt: st.prompt, options: st.options.map((op) => ({ id: op.id, label: op.label, executor: op.executor, conditions: op.conditions || [], effects: op.effects || [], H: op.H })), default: st.default || st.options[0].id })),
    defaultOutcome: n.defaultOutcome || { effects: [{ hook: 'set_flag', params: { key: n.id + '.default', value: true } }], H: n.defaultH },
    aftermath: n.aftermath || { effects: [{ hook: 'set_flag', params: { key: n.id + '.done', value: true } }], H: n.aftermathH || n.defaultH },
  }));
  const events = (s.events || []).map((e) => ({
    id: e.id, name: e.name, summary: e.summary, trigger: Object.assign({ appears_if: e.appears || [], windowYears: 1, once: true, severity: 'major', ignorable: true }, e.thresholds ? { thresholds: e.thresholds } : {}),
    options: e.options.map((op) => ({ id: op.id, label: op.label, executor: op.executor, conditions: op.conditions || [], effects: op.effects || [], H: op.H })),
    defaultOutcome: e.defaultOutcome || { effects: [{ hook: 'set_flag', params: { key: e.id + '.default', value: true } }], H: e.defaultH },
    evidence_refs: e.evidence_refs || sourcesShort,
  }));
  const failureConditions = (s.failureConditions || []);
  const objects = {
    conditions: s.conditions || {},
    actors, relations, institutions, venues, traditions, currents, programs, goalClusters, policyTemplates, policies, obligations, outcomes, facts, registers,
    ...(flows.length ? { flows } : {}),
    ...(nodes.length ? { nodes } : {}),
    ...(events.length ? { events } : {}),
    ...(failureConditions.length ? { failureConditions } : {}),
  };
  // dossier
  const dossier = {
    id: s.dossierId,
    names: s.names,
    composite_mark: s.compMark,
    real_name_status: 'attested',
    composite_provenance: s.prov,
    prototype_refs: [], basis: 'earth-historical',
    fictionalization_note: '不使用虚构人物；不写未核定的个人伤亡细节；集体行动者与位置按史，边缘经验以复合标注；暴力/冲突细节简略可切具体，不设“无”。',
    region_refs: [s.region], production_facts: s.facts.map((f) => f.id), relation_instances: s.relations.map((r) => r.id), tradition_refs: s.traditions.map((t) => t.id),
    actor_refs: s.actors.map((a) => a.id), institution_refs: s.institutions.map((i) => i.id),
    internal_differences: s.diffs, conflicts: s.conflicts, external_links: s.links, succession_graph: s.succ, seat_refs: [s.id],
    currents_by_era: s.currents.map((c) => ({ era: 'EXT20', year_start: s.year, year_end: 2000, current_ref: c.id, note: c.eraNote || '入场即具。' })),
    sources: s.sources, evidence: s.dossierEvidence, disputes: s.dossierDisputes, source_confidence: s.conf || 'medium',
    recorded_by: s.recordedBy, silences: s.silences, silences_note: s.silencesNote,
    counterfactual_marks: s.counterfactuals, must_not_collapse: s.mustNot, key_debates: s.keyDebates, sensitivity_notes: s.sensNotes, avoid_list: s.avoid,
    notes: s.dossierNotes || s.notes,
  };
  const seat = {
    id: s.id, extension: '20c', dossier_ref: s.dossierId, area_era_ref: s.region + '-EXT20',
    start_year: s.year, entry_year: s.year, entry_period: 'X' + s.year,
    arena: { forums: s.forums, vetoes: s.vetoes }, ruling_coalition: s.coalition,
    initial_goal_cluster_refs: [s.goal.id], initial_current_refs: s.currents.map((c) => c.id), in_force_policies: [s.clauses[0].id], actor_refs: s.actors.map((a) => a.id),
    entry_card: { who_rules: s.card.who, promise: s.card.promise, who_waits_for_failure: s.card.waits, debts: s.card.debts, bottlenecks: s.card.blocks, undercurrents: s.card.under, paths: s.card.paths, regions: [s.region], world_mode: 'historical_mixed' },
    horizon: s.horizon, visibility: s.visibility, composite_note: s.composite,
    evidence: s.evidence, disputes: s.disputes, composite_mark: s.compMark, source_confidence: s.conf || 'medium',
    sensitivity: s.sens, violence_grade: s.violence, sources_note: s.sourcesNote, notes: s.notes,
  };
  return { seat, dossier, objects };
}

export function emit(file, spec) {
  const pack = build(spec);
  const head = spec.header || ('// ' + spec.title + '\n// W8 20c 席：' + spec.short + '（' + spec.year + '/X' + spec.year + '/' + spec.region + '）\n');
  writeFileSync(file, head + 'export const EXT20_SEAT = ' + JSON.stringify(pack, null, 1) + ';\nexport default EXT20_SEAT;\n');
}
