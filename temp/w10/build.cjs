// W10 变体生成器：把精炼 spec 展开为完整 SEAT_VARIANT（字段/对象齐、无截断）。生成物为独立 JS 文件。
const fs = require('fs');
const path = require('path');

function build(sp) {
  const slug = sp.slug;
  const seatId = 'seat.' + slug;
  const Y = sp.year, NN = sp.endYear, B = sp.band, R = sp.area, P = sp.period;
  const dossierRef = sp.dossierRef || ('dossier.' + slug + '@' + Y);
  const hz = sp.horizon || [Y, NN];
  const src = sp.sources;
  const facts = sp.facts;
  const tf = facts.filter((f) => f.init !== false).map((f) => f.id);
  const ff = facts.filter((f) => f.init === false).map((f) => f.id);
  const conditions = {}; facts.forEach((f) => { conditions[f.id] = f.init !== false; });
  const actors = sp.actors, A = actors.map((a) => a.id);
  const fids = facts.map((f) => f.id);
  const regs = sp.registers;
  const T1 = sp.entry, T2 = sp.inforce;
  const D = sp.dossier || {};
  const goal = sp.goal;
  const currents = [sp.cur1, sp.cur2];
  const cand = sp.cand;
  const curIds = currents.map((c) => c.id);
  const tradIds = [sp.trad1.id, sp.trad2.id];
  const progIds = sp.programs.map((p) => p.id);
  const ev = (id, stmt, status, refs) => ({ id, statement: stmt, evidence_status: status || 'debated', source_refs: refs || [src[0].label, src[1].label] });
  const src0 = [src[0].label, src[1].label];
  const simple = (s, n) => s; // 保留：不截断

  const fTemplate = (t, inForce) => ({
    id: t.id, domain: t.domain, name: t.name, proposed_by: t.proposed_by, forum_requirements: [t.forum], vetoes: t.vetoes || [], executors: t.executors,
    clauses: [t.clauseText || (typeof t.clause === 'string' ? t.clause : (t.name + '。'))], payments: { who_pays: t.who_pays || [actors[0].name], who_benefits: t.who_benefits || [t.name], unaccounted: t.unaccounted || [actors[actors.length - 1].name] },
    delays: [{ years: 0, note: t.delayNote || (Y + ' 即具条件；入口可行。') }], distortion_directions: t.distort || [actors[0].name + '—旧势力抵抗/走样', actors[actors.length - 1].name + '—承担/逃徙/抵抗'], conditions: t.conditions,
    if_no_action: t.noAction || (t.name + '不立：秩序/财政/民生弱化；' + actors[0].name + '受损；非“必然”。'), reversibility: t.rev || '可逆性中等；' + Y + '后条件变化。',
    variants: [t.name + '（' + Y + '）'], cross_context_examples: [{ context: t.name + '（' + Y + '）', outcome: t.outcome || ('维持/条件性/' + actors[0].name + '与' + actors[1].name + '互动；评价争议'), outcome_class: 'mixed', sources: src0 }],
    effect_hooks: [{ hook: 'change_register', params: { region: R, register: t.flow.register, op: 'add', value: t.flow.value, unit: t.flow.unit } }], interface_hooks: [],
    applies_if: { regions: [R], era_bands: [B], years: t.years, facts: t.conditions, note: t.appliesNote || (Y + '—' + NN + '；' + (inForce ? '在行模板（不与入口同 policyRef）。' : '入口 ' + Y + ' 即可行。')) },
    sources: [{ label: src0.join('；'), note: t.name + '；' + Y + '；评价争议。' }],
    execution: { executor: t.execution.executor, requires: t.execution.requires, delayYears: 0, durationYears: t.execution.durationYears || 15, flows: [{ region: R, register: t.flow.register, op: 'add', value: t.flow.value, unit: t.flow.unit, note: t.flow.note }] },
    notes: t.notes || '变体模板；ID/数值/条件/来源不改。',
  });

  const seat = {
    id: seatId, dossier_ref: dossierRef, area_era_ref: sp.eraRef,
    start_year: Y, entry_year: Y, entry_period: P,
    arena: { forums: [{ id: sp.venue.id, name: sp.venue.name, note: sp.venue.scope }], vetoes: sp.arenaVetoes || [{ who: actors[0].name, note: actors[0].posture }, { who: actors[actors.length - 1].name, note: actors[actors.length - 1].posture }] },
    ruling_coalition: [{ name: sp.venue.name.split('—')[0], role: sp.card.who }, { name: actors[actors.length - 1].name.split('—')[0], role: actors[actors.length - 1].posture }],
    initial_goal_cluster_refs: [goal.id], initial_current_refs: curIds, in_force_policies: [T2.clause.id], actor_refs: A,
    entry_card: { who_rules: sp.card.who, promise: sp.card.promise, who_waits_for_failure: sp.card.waits, debts: sp.card.debts, bottlenecks: sp.card.bottlenecks.map(([f, n]) => ({ fact: f, note: n })), undercurrents: sp.card.under, paths: sp.card.paths, regions: [R, sp.eraRef], world_mode: 'historical_mixed' },
    horizon: { start_year: hz[0], end_year: hz[1], label: sp.label + '（' + Y + '—' + NN + '）', note: sp.horizonNote || (Y + sp.label + '；不写后起已发生或必然；反刻板/争议并写。') },
    visibility: { default: 'court', note: sp.visibility || (actors[0].name + '/精英；' + actors[actors.length - 1].name + '多经考古/文献/研究推断。') },
    composite_note: D.composite || ('真实事件/制度/人物为主；下层/执行者为据证复合；数字为约数/争议/试点估算。'),
    evidence: [ev('ev.' + slug + '.' + Y, sp.card.promise, 'debated', src0)],
    disputes: [{ id: 'dispute.' + slug + '.' + Y, question: D.dispute.q, positions: D.dispute.positions, note: D.dispute.note }],
    composite_mark: { type: 'mixed', reason: D.composite || '真实事件/制度为主；下层为据证复合；数字为约数/估算。', composite_part: D.compositePart || '下层/执行者/户/口/数值为约数/估算' },
    source_confidence: 'medium', notes: 'W10 变体（' + Y + '）；只写该年处境；4–6k 汉字口径；无 events/nodes。',
  };

  const dossier = {
    id: dossierRef, names: { endonym: D.endonym || sp.seatName, exonyms: D.exonyms || [sp.seatName, D.endonym || sp.seatName], period: D.namesPeriod || (Y + '—' + NN + '（本变体取 ' + Y + '）') },
    composite_mark: { type: 'mixed', reason: D.composite || '真实事件/制度为主；下层为据证复合；数字为约数/估算。', composite_part: D.compositePart || '下层/执行者/户/口/数值为约数/估算' },
    real_name_status: D.realName || 'attested', composite_provenance: D.provenance || ('据 ' + src0.join('、') + ' 等一手/二手重构；年代/规模有争议。'), prototype_refs: [], basis: 'earth-historical',
    fictionalization_note: D.fictional || '不虚构对话/心理；人物/事件按变体年与史料；不写后起已发生或必然。', region_refs: [R, ...(sp.subregions || [])], production_facts: fids,
    relation_instances: sp.relations.map((r) => r.id), tradition_refs: tradIds, actor_refs: A, institution_refs: [sp.inst.id],
    internal_differences: D.diffs || [[actors[0].name + ' vs ' + actors[1].name, actors[0].posture, src0.join('/')], [actors[1].name + ' vs ' + actors[A.length - 1].name, actors[2].posture, src0.join('/')]],
    conflicts: [{ id: 'conflict.' + slug + '.' + Y, when: D.conflict.when || (Y + '—' + NN), between: D.conflict.between, issue: D.conflict.issue, outcome: D.conflict.outcome, evidence_status: 'debated', note: D.conflict.note || src0.join('/') }],
    external_links: [{ ref: D.link.ref || 'NET-W10', name: D.link.name, note: D.link.note }],
    succession_graph: [{ from: D.succ.from, to: D.succ.to, year: D.succ.year, type: D.succ.type || '后条件/多向演化', note: D.succ.note, condition: D.succ.condition || '后起/条件性。' }],
    seat_refs: [seatId],
    currents_by_era: [...currents.map((c, i) => ({ era: B + '/' + P + '（' + Y + '入局）', current_ref: c.id, note: c.local + '：' + Y + '即具。' })), { era: B + '（' + (sp.candEra || '后') + '）', candidate_ref: cand.id, note: cand.local + '；' + cand.cond[0] + '=false at ' + Y + '。' }],
    sources: src.map((s) => ({ label: s.label, type: s.type || 'secondary', note: s.note || (s.label + '；' + Y + '；评价争议。') })),
    evidence: [ev('ev.dossier.' + slug + '.' + Y, sp.card.promise, 'debated', src.map((s) => s.label).slice(0, 4))],
    disputes: [{ id: 'dispute.dossier.' + slug + '.' + Y, question: D.dispute.q, positions: D.dispute.positions, note: D.dispute.note }],
    source_confidence: 'medium', recorded_by: [{ who: D.recordedBy || (src[0].label + '/' + src[1].label), perspective: D.recordedPersp || '一手/后世/研究视角；对下层有选择性记录。' }],
    silences: [{ who: D.silences ? D.silences.who : actors[A.length - 1].name, what: D.silences ? D.silences.what : '生计/贡赋/劳役/家庭/疾病/逃亡的亲历', why: D.silences ? D.silences.why : '多无自述；经文献/考古/研究推断。', evidence_status: 'inferred', recorded_by: [src[0].label, '研究'], perspective: '后世/研究视角；本包以制度/推断补足。' }],
    silences_note: '沉默源于下层多无自述、经文献/考古结构，非“无历史”；本包以制度/推断补足，不虚构对话。',
    counterfactual_marks: [{ mark: D.counterfactual || ('不写“必然/单一/后起已到”：' + Y + ' 后的发展条件性。'), status: 'counterfactual' }],
    must_not_collapse: D.mustNot, key_debates: D.debates.map(([debate, positions]) => ({ debate, positions })),
    sensitivity_notes: D.sensitivity, avoid_list: D.avoid, notes: 'W10 变体（' + Y + '）；时点以变体年为起点；不复制 base 内容。',
  };

  const o = {};
  o.conditions = conditions;
  o.actors = actors.map((a, i) => ({
    id: a.id, name: a.name, archetype: [a.archetype || (i === 0 ? 'ruling_coalition' : i === 1 ? 'intermediary_executor' : 'producer')],
    position: { region: R, relation_instance_refs: sp.relations.map((r) => r.id), identity: a.identity, org: a.org },
    resources: a.resources || [a.name], organization: { type: a.org, reach: a.reach, note: a.note }, channels: (a.channels || [a.name]).map((x) => ({ name: x })), exit_options: a.exit || ['条件性/后起'], venues: [sp.venue.id], demands: a.demands || [a.name], red_lines: a.redlines || [a.name], posture: a.posture, alliances: (a.allies || []).map((x) => ({ name: x })), rivals: (a.rivals || []).map((x) => ({ name: x })),
    evidence: [ev('ev.actor.' + a.id.split('.').slice(1).join('.') + '.' + Y, a.evid || a.identity, 'debated', src0)],
  }));
  o.relations = sp.relations.map((r) => ({
    id: r.id, region_id: R, sector: r.sector, type: r.type,
    fields: { possession_control: r.fields[0], labor_coercion_consent: r.fields[1], surplus_extraction: r.fields[2], exchange_credit_redistribution: r.fields[3], membership_exit: r.fields[4], legitimation_opposition: r.fields[5] },
    terms: r.terms, predominance: { status: r.predom || ('共存/条件性（' + Y + '）'), basis: r.basis || src0.join('；') }, coexistence: { with: sp.relations.find((x) => x.id !== r.id).id, mode: r.coex }, reversal_paths: r.reversals, recent_changes: [r.recent || (Y + r.sector + '；')],
    settlement: { region: R, register: r.register, rates: { extraction: 0.3, incentive: 0.35, coercion: 0.35 }, requires: r.requires, note: r.note }, sources: [{ label: r.source || src0.join('；'), note: r.sector + '；评价争议。' }],
  }));
  const inst = sp.inst;
  o.institutions = [{
    id: inst.id, type: inst.type, carrier: inst.carrier, rules: inst.rules, resources: inst.resources, venue_refs: [sp.venue.id], creation_conditions: inst.creation,
    evidence: [ev('ev.inst.' + inst.id.split('.').slice(1).join('.') + '.' + Y, inst.evid || inst.type, 'debated', src0)],
    lifecycle: {
      capture: [{ trigger: inst.rules[0], who_benefits: actors[0].name, who_bears: actors[A.length - 1].name, evidence: src0.join('/'), consequence: inst.rules[1] || inst.type }],
      co_optation: [{ trigger: inst.rules[1] || inst.type, who_benefits: actors[1].name, who_bears: actors[A.length - 1].name, evidence: src0.join('/'), consequence: inst.type + '；条件性。' }],
      reinterpretation: [{ trigger: src[0].label + '/研究重释' + inst.type, who_benefits: '后世/研究', who_bears: actors[A.length - 1].name, evidence: src0.join('/'), consequence: inst.type + '被重释；评价争议；不写单一/必然。' }],
      corruption: [{ trigger: actors[0].name + '/旧势力/后起压力', who_benefits: actors[0].name + '（条件性）', who_bears: actors[A.length - 1].name, evidence: src0.join('/'), consequence: inst.type + '走样/条件性；评价争议。' }],
    }, notes: inst.notes || (inst.type + '；非“单一/铁板/必然”。'),
  }];
  const v = sp.venue;
  o.venues = [{ id: v.id, name: v.name, who_enters: v.who, procedure: v.proc, veto_points: v.veto, scope: v.scope, records_leakage: { records: v.records, leakage: v.leakage }, active_when: v.active, evidence: [ev('ev.venue.' + v.id.split('.').slice(1).join('.') + '.' + Y, v.scope, 'debated', src0)], notes: v.notes }];
  const mkTrad = (t, extraTerm) => ({
    id: t.id, local_name: t.local, category: t.category, provenance: { period: t.period || (Y + '—' + NN + '（本变体取 ' + Y + '）'), era_band: B, year_start: Y, year_end: NN, region: R },
    texts: { oral: [t.local + '；口传/仪式。'], written: [src[0].label + '；' + src[1].label + '；研究。'] }, symbols: t.symbols, concepts: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity', extraTerm],
    carriers: t.carriers, institutions: [{ name: t.id.replace('tradition.', '') }], status: { state: t.status, evidence: src0.join('；') },
    reinterpretation_evidence: [t.local + '；' + Y + '。', '后世/研究重释' + t.local + '；评价争议；不写“单一/原始/铁板”。'], translation_chain: [{ chain_id: t.id, locale: t.locale || '口传/仪式/文献（条件性）', original: t.local, translated: t.carriers.join('/') + '；条件性', period: Y + '—' + NN, carriers: t.carriers, note: '研究重释；条件性。' }],
    sources: [{ label: src0.join('；'), note: t.local + '；评价争议。' }], linked_currents: [t.link || curIds[0]], misreadings: [t.misread], reachability: { rarity: 'common', basis: Y + '年已具；入场即具', path: seatId + ' ' + Y + ' 初始传统', seat_refs: [seatId], year_window: t.window || [Y, NN] },
  });
  o.traditions = [mkTrad(sp.trad1, sp.trad1.term || '传统/条件性'), mkTrad(sp.trad2, sp.trad2.term || '传统/条件性')];
  const mkCur = (c, i) => ({
    id: c.id, context: { region: R, era: B, year: c.year || Y, band_id: B, seat: seatId, society: c.society || (actors[0].name + '/' + actors[1].name + '/' + actors[A.length - 1].name), conditions: c.cond, carriers: c.carriers },
    local_name: c.local, gloss: c.gloss,
    claims: { authority: c.claims[0], obligation: c.claims[1], wealth_labor: c.claims[2], family_gender: c.claims[3], sacred_ritual: c.claims[4], membership: c.claims[5] },
    derived_from: { tradition_refs: tradIds, concept_refs: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity'], text_refs: [src[0].label, src[1].label], formation_schema_ref: '', triggering_facts: c.cond },
    linked_traditions: tradIds, interface_hooks: [], carriers: c.carriers, organizations: (c.orgs || [c.local.split('—')[0]]).map((x) => ({ name: x })), institutions: [{ name: c.local.split('—')[0] }], channels: (c.channels || [c.local]).map((x) => ({ name: x })), patrons: (c.patrons || [actors[0].name]).map((x) => ({ name: x })), actions: (c.actions || [c.local]).map((x) => ({ name: x })), texts_slogans: c.texts || [c.local],
    stance_to: { relation: sp.relations[i % 2].type, goal: '支持“' + sp.label + '/' + Y + '”目标（条件性）', policy: '支持 ' + T1.id + '（入口）/ ' + T2.id + '（在行）' }, allies: (c.allies || []).map((x) => ({ name: x })), opponents: (c.opponents || []).map((x) => ({ name: x })),
    repression: [{ note: c.repress || (c.local + '；条件性。') }], co_optation: [{ note: c.coopt || (c.local + '；条件性。') }], factions: (c.factions || []).map((x) => ({ name: x })), recent_evidence: [c.local + '；' + Y + '；条件性。', '后起/条件性（见 horizon）。'], appears_if: c.cond, cannot_if: [], status: { state: c.status, evidence: src0.join('；') },
    sources: [{ label: src0.join('；'), type: 'secondary', note: c.local + '；评价争议。' }], reachability: { rarity: 'common', basis: Y + '年入场即具（' + c.cond.join('/') + '）', path: seatId + ' ' + Y + ' 初始思潮', seat_refs: [seatId], year_window: c.window || [Y, NN] },
  });
  o.currents = [mkCur(sp.cur1, 0), mkCur(sp.cur2, 1)];
  const c = cand;
  o.currentCandidates = [{ ...mkCur({ ...c, allies: c.allies || [actors[0].name], opponents: c.opponents || [actors[A.length - 1].name], texts: c.texts || [c.local], actions: c.actions || [c.local], factions: c.factions || [actors[0].name], orgs: [c.local.split('—')[0]], channels: [c.local], repress: c.repress || (c.local + '；条件性；非“必然/单一”。'), coopt: c.coopt || (c.local + '；条件性。'), status: c.status, window: c.window || [c.year || (Y + 10), NN] }, 2), year: c.year || (Y + 10), appears_if: c.cond, cannot_if: c.cannot || [], notes: '候选；' + Y + '不主动/不可用；' + c.cond[0] + '=false at ' + Y + '。' }];
  o.programs = sp.programs.map((p, i) => ({
    program_id: p.id, emic_name: p.emic, gloss: p.gloss, source_current_refs: [curIds[i]], tradition_refs: tradIds, concept_refs: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity'], diagnosis: p.gloss, status: 'organized', claims: p.claims, goals: [{ claim: p.claims[0], priority: 'high', note: '现实目标；非“单一/铁板/必然”。' }, { claim: p.claims[1], priority: 'medium', note: '条件性/评价争议。' }], means: p.means,
    timetable: { order: [p.emic, Y + '—' + NN + ' 后续条件性'], horizons: [{ year: Y, note: '变体入场' }, { year: Math.round((Y + NN) / 2), note: '后续/条件性' }, { year: NN, note: '后起/争议' }], note: '非自动/非“单一/必然”。' },
    supporters: (p.supporters || [actors[0].name]).map((x) => ({ name: x })), bearers: p.bearers || [actors[A.length - 1].name], organizations: [{ name: p.emic.split('—')[0] }], patrons: [{ name: actors[0].name }], beneficiaries: [(p.supporters || [actors[0].name])[0] + '（条件性）'], burden_bearers: p.bearers || [actors[A.length - 1].name],
    opponents: (p.opponents || [actors[A.length - 1].name]).map((x) => ({ name: x })), rivals: (p.opponents || [actors[A.length - 1].name]).slice(0, 1).map((x) => ({ name: x })), relations_to_RGP: { R: sp.relations.map((r) => r.id), G: [goal.id], P: [T1.id, T2.id] }, conditions: { appears_if: p.cond || tf.slice(0, 2), cannot_if: [], note: Y + '即具条件；后起/条件性。' }, evidence_refs: [src[0].label, src[1].label], parent_refs: [], split_refs: [], merge_refs: [], provenance: { period: Y + '—' + NN + '（本变体取 ' + Y + '）', era_band: B, year_start: Y, year_end: NN, region: R }, interface_hooks: [], notes: p.notes || ('非“单一/铁板/必然”；写具体' + p.emic + '。'),
  }));
  o.goalClusters = [{
    id: goal.id, seat_ref: seatId, statement: goal.statement,
    genealogy: { program_refs: progIds, current_refs: curIds, tradition_refs: tradIds, coalition_interests: goal.interests, dependencies: goal.deps, external_pressures: goal.pressures, path_dependencies: goal.paths },
    supporters: goal.supporters.map((x) => ({ name: x })), payers: goal.payers.map((x) => ({ name: x })), opponents: goal.opponents.map((x) => ({ name: x })), promise: goal.promise,
    criteria: goal.criteria.map(([criterion, test]) => ({ criterion, test })), horizon: Y + '—' + NN + '；后起/条件性/争议', tensions: goal.tensions, test_state: 'untested', reinterpretation_options: goal.reinterp, deviation_cost: { coalition: goal.devc, current: goal.devc2 || goal.devc, note: goal.devnote || '失信/偏离会削弱目标；不必为固定惩罚数值。' },
    evidence: [ev('ev.goal.' + slug + '.' + Y, goal.statement, 'debated', src0)], notes: goal.notes || ('W10 变体单 claim 顶层；criteria 含结构化 test；' + Y + ' 入场。'),
  }];
  const t1 = fTemplate(T1, false), t2 = fTemplate(T2, true);
  o.policyTemplates = [t1, t2];
  const exT2 = { executor: t2.execution.executor, requires: t2.execution.requires, delayYears: 0, durationYears: 15, flows: [{ region: R, register: T2.flow.register, op: 'add', value: T2.clause.value, unit: T2.flow.unit, note: T2.clause.note }] };
  o.policies = [{ id: T2.clause.id, clauseId: T2.clause.id, policyRef: T2.id, status: 'in_force', inForce: true, enactedYear: Y, proposedBy: T2.proposed_by, forum: T2.forum, executors: [T2.execution.executor], program_refs: progIds, evidence_refs: [src0[0]], execution: exT2 }];
  const ob = sp.obligation;
  o.obligations = [{ id: ob.id, instance: sp.relations[ob.rel || 0].id, type: ob.type, terms: ob.terms, status: 'active', addedYear: Y, executor: ob.executor, execution: { executor: ob.executor, requires: [ob.requires[0], ob.requires[1]], delayYears: 0, durationYears: 15, flows: [{ region: R, register: ob.register, op: 'add', value: ob.value, unit: ob.unit, note: ob.note }] }, consequence: { note: ob.consequence }, evidence_refs: ['ev.obligation.' + slug + '.' + Y] }];
  const oc = sp.outcome;
  o.outcomes = [{ id: oc.id, who_orders: oc.who_orders.map((x) => ({ name: x })), who_executes: oc.who_executes.map((x) => ({ name: x })), who_bears: oc.who_bears.map((x) => ({ name: x })), harms: oc.harms, magnitude: { basis: oc.magnitude, note: '数字为约数/争议/试点估算。' }, distribution: oc.distribution, text_concise: oc.concise, text_explicit: oc.explicit, mechanism_effects: ['change_register', 'set_flag'], sources: [{ label: src0.join('；'), note: oc.id + '；评价争议。' }], contestation: [{ note: oc.contestation }], memory: { note: oc.memory }, accounting: { counted: oc.counted, uncounted: oc.uncounted } }];
  o.facts = facts.map((f) => ({ id: f.id, region_id: R, domain: f.domain, aspect: f.aspect, statement: f.statement, evidence: f.evidence || src0.join('；'), carrier: f.carrier || [actors[0].id, actors[1].id], constraint: f.constraint, trend: { direction: 'stable', evidence: f.constraint }, valid_from: f.from || Y, valid_to: f.to || NN, sources: [{ label: f.source || src0.join('；'), note: f.domain + '；' + Y + '。' }] }));
  o.registers = regs.map((r) => ({ region: R, register: r.register, value: 0, unit: r.unit, year: Y, basis: r.basis, note: r.note }));
  o.flows = [
    { id: 'flow.' + slug + '.' + (regs[0].register), region: R, register: regs[0].register, op: 'add', value: sp.flows[0].value, unit: regs[0].unit, requires: sp.flows[0].requires, startYear: Y, endYear: NN, note: sp.flows[0].note, evidence_refs: src0 },
    { id: 'flow.' + slug + '.' + (regs[1].register), region: R, register: regs[1].register, op: 'add', value: sp.flows[1].value, unit: regs[1].unit, requires: sp.flows[1].requires, startYear: Y, endYear: NN, note: sp.flows[1].note, evidence_refs: src0 },
  ];
  return { seat, dossier, objects: o };
}

function emit(sp, outDir) {
  const pkg = build(sp);
  const fname = 'seat.' + sp.slug + '@' + sp.year + '.js';
  const src = '// 执国 v8.1 · W10 多年入局变体：' + sp.slug + '@' + sp.year + '（' + sp.label + '）\n// 独立变体：seat.id=canonical id；entry_year=' + sp.year + '；时点以变体年为起点；不改 base。\nexport const SEAT_VARIANT = ' + JSON.stringify(pkg, null, 2) + ';\nexport default SEAT_VARIANT;\n';
  fs.writeFileSync(path.join(outDir, fname), src, 'utf8');
  const han = (src.match(/[\u4e00-\u9fff]/g) || []).length;
  console.log(fname, 'chars', src.length, 'han', han);
  return { fname, han };
}
module.exports = { build, emit };
