// W10 变体生成器 v2（正文优先）：spec 提供实质叙述；结构字段自动填充为完整短语（不使用“等”短桩/不截断）。
const fs = require('fs');
const path = require('path');
function build(sp) {
  const slug = sp.slug, seatId = 'seat.' + slug, Y = sp.year, NN = sp.endYear, B = sp.band, R = sp.area, P = sp.period;
  const dossierRef = sp.dossierRef || ('dossier.' + slug + '@' + Y);
  const hz = sp.horizon || [Y, NN];
  const facts = sp.facts;
  const conditions = {}; facts.forEach((f) => { conditions[f.id] = f.init !== false; });
  const tf = facts.filter((f) => f.init !== false).map((f) => f.id);
  const actors = sp.actors, A = actors.map((a) => a.id);
  const src = sp.sources, src0 = [src[0].label, src[1].label];
  const D = sp.dossier, goal = sp.goal, T1 = sp.entry, T2 = sp.inforce;
  const ev = (id, stmt) => ({ id, statement: stmt, evidence_status: 'debated', source_refs: src.slice(0, 3).map((s) => s.label) });
  const terms = { trad: [sp.trad1.id, sp.trad2.id], cur: [sp.cur1.id, sp.cur2.id] };

  const tpl = (t, inForce) => ({
    id: t.id, domain: t.domain, name: t.name, proposed_by: t.proposed_by, forum_requirements: [t.forum], vetoes: t.vetoes || [],
    executors: t.executors, clauses: [t.clauseText || (typeof t.clause === 'string' ? t.clause : (t.name + '：' + (t.clause && t.clause.note ? t.clause.note : '')).trim())], payments: { who_pays: t.who_pays, who_benefits: t.who_benefits, unaccounted: t.unaccounted },
    delays: [{ years: 0, note: Y + '年即具条件，入口即可提出与采纳。' }], distortion_directions: t.distort || [t.name + '推行时受旧有利益与执行能力限制，出现走样或延宕。'],
    conditions: t.conditions, if_no_action: t.noAction, reversibility: t.rev, variants: [t.name],
    cross_context_examples: [{ context: Y + '年' + sp.label, outcome: t.outcome, outcome_class: 'mixed', sources: src0 }],
    effect_hooks: [{ hook: 'change_register', params: { region: R, register: t.flow.register, op: 'add', value: t.flow.value, unit: t.flow.unit } }], interface_hooks: [],
    applies_if: { regions: [R], era_bands: [B], years: t.years, facts: t.conditions, note: Y + '—' + NN + '；' + (inForce ? '在行背景条款，单独列示。' : '入口 ' + Y + ' 年即可行。') },
    sources: [{ label: src0.join('；'), note: '变体 ' + Y + '；制度与执行情况参见对应史料与研究。' }],
    execution: { executor: t.execution.executor, requires: t.execution.requires, delayYears: 0, durationYears: 15, flows: [{ region: R, register: t.flow.register, op: 'add', value: t.flow.value, unit: t.flow.unit, note: t.flow.note }] },
    notes: t.notes || 'W10 变体模板；执行者、条件与数值为变体年设定。',
  });

  const seat = {
    id: seatId, dossier_ref: dossierRef, area_era_ref: sp.eraRef, start_year: Y, entry_year: Y, entry_period: P,
    arena: { forums: [{ id: sp.venue.id, name: sp.venue.name, note: sp.venue.scope }], vetoes: sp.arenaVetoes || [{ who: actors[0].name, note: actors[0].posture }, { who: actors[2].name, note: actors[2].posture }] },
    ruling_coalition: [{ name: sp.coalition[0], role: sp.coalitionRole[0] }, { name: sp.coalition[1], role: sp.coalitionRole[1] }],
    initial_goal_cluster_refs: [goal.id], initial_current_refs: terms.cur, in_force_policies: [T2.clause.id], actor_refs: A,
    entry_card: { who_rules: sp.card.who, promise: sp.card.promise, who_waits_for_failure: sp.card.waits, debts: sp.card.debts, bottlenecks: sp.card.bottlenecks.map(([f, n]) => ({ fact: f, note: n })), undercurrents: sp.card.under, paths: sp.card.paths, regions: [R, sp.eraRef], world_mode: 'historical_mixed' },
    horizon: { start_year: hz[0], end_year: hz[1], label: sp.label + '（' + (Y < 0 ? '前' + (-Y) : Y) + '—' + (NN < 0 ? '前' + (-NN) : NN) + '）', note: sp.horizonNote },
    visibility: { default: 'court', note: sp.visibility },
    composite_note: D.composite, evidence: [ev('ev.' + slug + '.' + Y, sp.evidenceSummary || (Y + '年' + sp.label + '的基本史实，参见所引一手与二手文献。'))],
    disputes: [{ id: 'dispute.' + slug + '.' + Y, question: D.dispute.q, positions: D.dispute.positions, note: D.dispute.note }],
    composite_mark: { type: 'mixed', reason: D.composite, composite_part: D.compositePart }, source_confidence: 'medium',
    notes: 'W10 多年入局变体（' + Y + '）；只写该年实际处境，后续事件仅作条件性/后起标注；不改 base pack。',
  };

  const dossier = {
    id: dossierRef, names: { endonym: D.endonym, exonyms: D.exonyms, period: D.namesPeriod },
    composite_mark: { type: 'mixed', reason: D.composite, composite_part: D.compositePart },
    real_name_status: D.realName || 'attested', composite_provenance: D.provenance, prototype_refs: [], basis: 'earth-historical',
    fictionalization_note: D.fictional, region_refs: [R, ...(sp.subregions || [])], production_facts: facts.map((f) => f.id),
    relation_instances: sp.relations.map((r) => r.id), tradition_refs: terms.trad, actor_refs: A, institution_refs: [sp.inst.id],
    internal_differences: D.diffs.map(([c, n, e]) => ({ cleavage: c, note: n, evidence: e })),
    conflicts: [{ id: 'conflict.' + slug + '.' + Y, when: D.conflict.when || (Y + '—' + NN), between: D.conflict.between, issue: D.conflict.issue, outcome: D.conflict.outcome, evidence_status: 'debated', note: D.conflict.note }],
    external_links: [{ ref: D.link.ref, name: D.link.name, note: D.link.note }],
    succession_graph: [{ from: D.succ.from, to: D.succ.to, year: D.succ.year, type: D.succ.type, note: D.succ.note, condition: D.succ.condition }],
    seat_refs: [seatId],
    currents_by_era: [...[sp.cur1, sp.cur2].map((c) => ({ era: sp.eraLabel || (B + '/' + P + '（' + Y + '入局）'), current_ref: c.id, note: c.local_name + '：' + Y + '年即已具备。' })), ...(sp.cand ? [{ era: B + '（后续/条件性）', candidate_ref: sp.cand.id, note: sp.cand.local_name + '：入口时尚为条件性可能，未成现实。' }] : [])],
    sources: src.map((s) => ({ label: s.label, type: s.type, note: s.note })),
    evidence: [ev('ev.dossier.' + slug + '.' + Y, D.provenance)],
    disputes: [{ id: 'dispute.dossier.' + slug + '.' + Y, question: D.dispute.q, positions: D.dispute.positions, note: D.dispute.note }],
    source_confidence: 'medium', recorded_by: [{ who: D.recordedBy, perspective: D.recordedPersp }],
    silences: [{ who: D.silence.who, what: D.silence.what, why: D.silence.why, evidence_status: 'inferred', recorded_by: [src[0].label, '现代研究'], perspective: '史料与后世研究视角；本变体以制度与承担者分析补足，不虚构人物言语。' }],
    silences_note: D.silencesNote, counterfactual_marks: [{ mark: D.counterfactual, status: 'counterfactual' }],
    must_not_collapse: D.mustNot, key_debates: D.debates.map(([debate, positions]) => ({ debate, positions })),
    sensitivity_notes: D.sensitivity, avoid_list: D.avoid, notes: 'W10 变体（' + Y + '）；篇幅 4–9k 汉字；时点以变体年为起点；不复制 base 文本。',
  };

  const o = {};
  o.conditions = conditions;
  o.actors = actors.map((a, i) => ({
    id: a.id, name: a.name, archetype: [a.archetype || (i === 0 ? 'ruling_coalition' : i === 1 ? 'intermediary_executor' : 'producer')],
    position: { region: R, relation_instance_refs: sp.relations.map((r) => r.id), identity: a.identity, org: a.org },
    resources: a.resources || [a.name], organization: { type: a.org, reach: a.reach, note: a.note }, channels: (a.channels || [a.name]).map((x) => ({ name: x })), exit_options: a.exit || ['条件性变化'], venues: [sp.venue.id], demands: a.demands || [a.name], red_lines: a.redlines || [a.name], posture: a.posture, alliances: (a.allies || []).map((x) => ({ name: x })), rivals: (a.rivals || []).map((x) => ({ name: x })),
    evidence: [ev('ev.actor.' + a.id.split('.').slice(1).join('.') + '.' + Y, a.name)],
  }));
  o.relations = sp.relations.map((r) => ({
    id: r.id, region_id: R, sector: r.sector, type: r.type,
    fields: { possession_control: r.fields[0], labor_coercion_consent: r.fields[1], surplus_extraction: r.fields[2], exchange_credit_redistribution: r.fields[3], membership_exit: r.fields[4], legitimation_opposition: r.fields[5] },
    terms: r.terms, predominance: { status: r.predom, basis: r.basis }, coexistence: { with: sp.relations.find((x) => x.id !== r.id).id, mode: r.coex }, reversal_paths: r.reversals, recent_changes: [r.recent],
    settlement: { region: R, register: r.register, rates: { extraction: 0.3, incentive: 0.35, coercion: 0.35 }, requires: r.requires, note: r.note }, sources: [{ label: r.source, note: r.sector + '；评价与史实争议并存。' }],
  }));
  const inst = sp.inst;
  o.institutions = [{
    id: inst.id, type: inst.type, carrier: inst.carrier, rules: inst.rules, resources: inst.resources, venue_refs: [sp.venue.id], creation_conditions: inst.creation,
    evidence: [ev('ev.inst.' + inst.id.split('.').slice(1).join('.') + '.' + Y, inst.type)],
    lifecycle: {
      capture: [{ trigger: inst.capture[0], who_benefits: inst.capture[1], who_bears: inst.capture[2], evidence: src0.join('；'), consequence: inst.capture[3] }],
      co_optation: [{ trigger: inst.coopt[0], who_benefits: inst.coopt[1], who_bears: inst.coopt[2], evidence: src0.join('；'), consequence: inst.coopt[3] }],
      reinterpretation: [{ trigger: inst.reinterp[0], who_benefits: inst.reinterp[1], who_bears: inst.reinterp[2], evidence: src0.join('；'), consequence: inst.reinterp[3] }],
      corruption: [{ trigger: inst.corrupt[0], who_benefits: inst.corrupt[1], who_bears: inst.corrupt[2], evidence: src0.join('；'), consequence: inst.corrupt[3] }],
    }, notes: inst.notes,
  }];
  const v = sp.venue;
  o.venues = [{ id: v.id, name: v.name, who_enters: v.who, procedure: v.proc, veto_points: v.veto, scope: v.scope, records_leakage: { records: v.records, leakage: v.leakage }, active_when: v.active, evidence: [ev('ev.venue.' + v.id.split('.').slice(1).join('.') + '.' + Y, v.scope)], notes: v.notes }];
  const mkTrad = (t) => ({
    id: t.id, local_name: t.local_name, category: t.category, provenance: { period: t.period || (Y + '—' + NN + '（变体取 ' + Y + '）'), era_band: B, year_start: Y, year_end: NN, region: R },
    texts: { oral: t.oral, written: t.written }, symbols: t.symbols, concepts: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity', t.term],
    carriers: t.carriers, institutions: [{ name: t.inst }], status: { state: t.status, evidence: t.local_name + '；史料与研究解读不一。' },
    reinterpretation_evidence: t.reinterp, translation_chain: [{ chain_id: t.id.replace('tradition.', 'w10.'), locale: t.locale, original: t.local_name, translated: t.translated, period: Y + '—' + NN, carriers: t.carriers, note: t.chainNote }],
    sources: [{ label: t.source || src0.join('；'), note: t.local_name + '：后世与研究者有不同解读。' }], linked_currents: [t.link], misreadings: Array.isArray(t.misread) ? t.misread : [t.misread],
    reachability: { rarity: 'common', basis: Y + '年已具，作为该年的既存传统与观念资源。', path: seatId + ' ' + Y + ' 初始传统', seat_refs: [seatId], year_window: t.window || [Y, NN] },
  });
  o.traditions = [mkTrad(sp.trad1), mkTrad(sp.trad2)];
  const mkCur = (c) => ({
    id: c.id, context: { region: R, era: B, year: c.year || Y, band_id: B, seat: seatId, society: c.society, conditions: c.cond, carriers: c.carriers },
    local_name: c.local_name, gloss: c.gloss,
    claims: { authority: c.claims[0], obligation: c.claims[1], wealth_labor: c.claims[2], family_gender: c.claims[3], sacred_ritual: c.claims[4], membership: c.claims[5] },
    derived_from: { tradition_refs: terms.trad, concept_refs: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity'], text_refs: c.textRefs || [src[0].label, src[1].label], formation_schema_ref: '', triggering_facts: c.cond },
    linked_traditions: terms.trad, interface_hooks: [], carriers: c.carriers, organizations: c.orgs.map((x) => ({ name: x })), institutions: c.insts.map((x) => ({ name: x })), channels: c.channels.map((x) => ({ name: x })), patrons: c.patrons.map((x) => ({ name: x })), actions: c.actions.map((x) => ({ name: x })), texts_slogans: c.texts,
    stance_to: { relation: sp.relations[0].type, goal: '支持“' + sp.label + '”目标中关于秩序与民生的承诺，但对代价如何分担存在分歧。', policy: '支持入口模板 ' + T1.id + ' 与在行条款 ' + T2.id + ' 的方向，具体执行条件性。' },
    allies: (c.allies || []).map((x) => ({ name: x })), opponents: (c.opponents || []).map((x) => ({ name: x })),
    repression: [{ note: c.repress }], co_optation: [{ note: c.coopt }], factions: (c.factions || []).map((x) => ({ name: x })), recent_evidence: c.recent,
    appears_if: c.cond, cannot_if: [], status: { state: c.status, evidence: c.local_name + '；参见所引研究。' },
    sources: [{ label: src0.join('；'), type: 'secondary', note: c.local_name + '：史料与研究的解读存在差异。' }],
    reachability: { rarity: 'common', basis: Y + '年入场即具条件（' + c.cond.join('、') + '）。', path: seatId + ' ' + Y + ' 初始思潮', seat_refs: [seatId], year_window: c.window || [Y, NN] },
  });
  o.currents = [mkCur(sp.cur1), mkCur(sp.cur2)];
  const c = sp.cand;
  if (c) {
    const candFull = { ...c, allies: c.allies || [actors[0].name], opponents: c.opponents || [actors[2].name], factions: c.factions || [actors[0].name], orgs: c.orgs || [c.local_name], insts: c.insts || [c.local_name], channels: c.channels || [c.local_name], patrons: c.patrons || [actors[0].name], actions: c.actions || [c.local_name], texts: c.texts || [c.local_name], repress: c.repress || c.local_name, coopt: c.coopt || c.local_name, status: c.status, evidence: c.evidence, recent: c.recent || [c.local_name], window: c.window || [c.year, NN], society: c.society || sp.cur1.society };
    o.currentCandidates = [{ ...mkCur(candFull), year: c.year, appears_if: c.cond, cannot_if: c.cannot || [], notes: c.notes || '条件性后起，入口时未成现实。' }];
  } else {
    o.currentCandidates = [];
  }
  o.programs = sp.programs.map((p) => ({
    program_id: p.id, emic_name: p.emic_name, gloss: p.gloss, source_current_refs: [p.srcCur || terms.cur[0]], tradition_refs: terms.trad, concept_refs: ['term.early.ancestor-rites', 'term.early.sacred-order', 'term.early.customary-law', 'term.early.reciprocity'], diagnosis: p.diagnosis, status: 'organized',
    claims: p.claims, goals: p.goals.map(([claim, priority, note]) => ({ claim, priority, note })), means: p.means,
    timetable: { order: p.order, horizons: p.horizons, note: p.timetableNote }, supporters: p.supporters.map((x) => ({ name: x })), bearers: p.bearers, organizations: p.orgs.map((x) => ({ name: x })), patrons: p.patrons.map((x) => ({ name: x })), beneficiaries: p.beneficiaries, burden_bearers: p.burden_bearers,
    opponents: p.opponents.map((x) => ({ name: x })), rivals: p.rivals.map((x) => ({ name: x })), relations_to_RGP: { R: sp.relations.map((r) => r.id), G: [goal.id], P: [T1.id, T2.id] },
    conditions: { appears_if: p.cond || tf.slice(0, 2), cannot_if: [], note: p.condNote },
    evidence_refs: p.evidence_refs, parent_refs: [], split_refs: [], merge_refs: [], provenance: { period: Y + '—' + NN + '（变体取 ' + Y + '）', era_band: B, year_start: Y, year_end: NN, region: R }, interface_hooks: [], notes: p.notes,
  }));
  o.goalClusters = [{
    id: goal.id, seat_ref: seatId, statement: goal.statement,
    genealogy: { program_refs: goal.genealogy.program_refs, current_refs: goal.genealogy.current_refs, tradition_refs: terms.trad, coalition_interests: goal.genealogy.interests, dependencies: goal.genealogy.dependencies, external_pressures: goal.genealogy.pressures, path_dependencies: goal.genealogy.paths },
    supporters: goal.supporters.map((x) => ({ name: x })), payers: goal.payers.map((x) => ({ name: x })), opponents: goal.opponents.map((x) => ({ name: x })), promise: goal.promise,
    criteria: goal.criteria.map(([criterion, test]) => ({ criterion, test })), horizon: goal.horizon, tensions: goal.tensions, test_state: 'untested', reinterpretation_options: goal.reinterpretation, deviation_cost: { coalition: goal.devc, current: goal.devc2 || goal.devc, note: goal.devnote },
    evidence: [ev('ev.goal.' + slug + '.' + Y, goal.promise)], notes: goal.notes,
  }];
  o.policyTemplates = [tpl(T1, false), tpl(T2, true)];
  o.policies = [{ id: T2.clause.id, clauseId: T2.clause.id, policyRef: T2.id, status: 'in_force', inForce: true, enactedYear: Y, proposedBy: T2.proposed_by, forum: T2.forum, executors: [T2.execution.executor], program_refs: goal.genealogy.program_refs, evidence_refs: [T2.evid || src0[0]], execution: { executor: T2.execution.executor, requires: T2.execution.requires, delayYears: 0, durationYears: 15, flows: [{ region: R, register: T2.clause.register, op: 'add', value: T2.clause.value, unit: T2.flow.unit, note: T2.clause.note }] } }];
  const ob = sp.obligation;
  o.obligations = [{ id: ob.id, instance: sp.relations[ob.rel || 0].id, type: ob.type, terms: ob.terms, status: 'active', addedYear: Y, executor: ob.executor, execution: { executor: ob.executor, requires: ob.requires, delayYears: 0, durationYears: 15, flows: [{ region: R, register: ob.register, op: 'add', value: ob.value, unit: sp.registers.find((r) => r.register === ob.register).unit, note: ob.note }] }, consequence: { note: ob.consequence }, evidence_refs: ['ev.obligation.' + slug + '.' + Y] }];
  o.outcomes = [{ id: sp.outcome.id, who_orders: sp.outcome.who_orders.map((x) => ({ name: x })), who_executes: sp.outcome.who_executes.map((x) => ({ name: x })), who_bears: sp.outcome.who_bears.map((x) => ({ name: x })), harms: sp.outcome.harms, magnitude: { basis: sp.outcome.magnitude, note: '数字为约数、争议或试点估算，不作精确统计。' }, distribution: sp.outcome.distribution, text_concise: sp.outcome.concise, text_explicit: sp.outcome.explicit, mechanism_effects: ['change_register', 'set_flag'], sources: [{ label: src0.join('；'), note: sp.outcome.id + '：评价与史实争议并存。' }], contestation: [{ note: sp.outcome.contestation }], memory: { note: sp.outcome.memory }, accounting: { counted: sp.outcome.counted, uncounted: sp.outcome.uncounted } }];
  o.facts = facts.map((f) => ({ id: f.id, region_id: R, domain: f.domain, aspect: f.aspect, statement: f.statement, evidence: f.evidence || src0.join('；'), carrier: f.carrier || [actors[0].id, actors[1].id, actors[2].id], constraint: f.constraint, trend: { direction: 'stable', evidence: f.constraint }, valid_from: f.from || Y, valid_to: f.to || NN, sources: [{ label: f.source || src0.join('；'), note: f.domain }] }));
  o.registers = sp.registers.map((r) => ({ region: R, register: r.register, value: 0, unit: r.unit, year: Y, basis: r.basis, note: r.note }));
  o.flows = sp.flows.map((f, i) => ({ id: 'flow.' + slug + '.' + f.register, region: R, register: f.register, op: 'add', value: f.value, unit: sp.registers.find((r) => r.register === f.register).unit, requires: f.requires, startYear: Y, endYear: NN, note: f.note, evidence_refs: src0 }));
  return { seat, dossier, objects: o };
}
function emit(sp, outDir) {
  const pkg = build(sp);
  const fname = 'seat.' + sp.slug + '@' + sp.year + '.js';
  const src = '// 执国 v8.1 · W10 多年入局变体：' + sp.slug + '@' + sp.year + '（' + sp.label + '）\n// 独立变体：seat.id 为 canonical id；entry_year=' + sp.year + '；时点以变体年为起点；不改 base。\nexport const SEAT_VARIANT = ' + JSON.stringify(pkg, null, 2) + ';\nexport default SEAT_VARIANT;\n';
  fs.writeFileSync(path.join(outDir, fname), src, 'utf8');
  const han = (src.match(/[\u4e00-\u9fff]/g) || []).length;
  console.log(fname, 'chars', src.length, 'han', han);
  return { fname, han };
}
module.exports = { build, emit };
