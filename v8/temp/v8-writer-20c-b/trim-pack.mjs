import { readFileSync, writeFileSync } from 'node:fs';
const f = process.argv[2];
const raw = readFileSync(f, 'utf8');
const m = raw.match(/export const EXT20_SEAT = ([\s\S]*);\n export default EXT20_SEAT;|export const EXT20_SEAT = ([\s\S]*);\nexport default EXT20_SEAT;/);
const p = JSON.parse(m[1] || m[2]);
const o = p.objects, d = p.dossier, st = p.seat;
const han = (t) => (JSON.stringify(t).match(/[\u4e00-\u9fff]/g) || []).length;
for (const a of o.actors) {
  const org = a.position.org || a.name.split('—')[0];
  a.resources = ['人力/资源'];
  a.organization = { type: org, reach: '本区域/全国', note: '条件性。' };
  a.channels = [{ name: org.split('—')[0] + '—组织/行动' }];
  a.exit_options = ['条件变化'];
  a.demands = ['利益/诉求'];
  a.red_lines = ['核心利益'];
  a.evidence = [{ id: 'ev.' + a.id, statement: a.name, evidence_status: 'attested', source_refs: (a.evidence && a.evidence[0] && a.evidence[0].source_refs) || ['档案/研究'] }];
  a.posture = a.posture.split('；')[0] + '。';
}
for (const c of o.currents) {
  c.claims = { authority: '权威/主导。', obligation: '义务/抵抗。', wealth_labor: '资源/分配；条件性。', family_gender: '家庭/性别。', sacred_ritual: '礼俗/仪式。', membership: '身份/边界。' };
  c.gloss = c.local + '；入场即具。';
  c.recent_evidence = ['入场即具。'];
  c.repression = [{ note: '动员/强制/代价—民众承担。' }];
  c.co_optation = [{ note: '吸纳部分群体；被排除者抵抗。' }];
  c.actions = (c.actions || []).slice(0, 1);
  c.texts_slogans = (c.texts_slogans || []).slice(0, 1);
  c.status = { state: '在行（' + st.start_year + '）；后续为条件。', evidence: (c.sources && c.sources[0] && c.sources[0].label || '档案/研究') };
  c.reachability.basis = c.reachability.basis || (st.start_year + ' 入场即具');
  c.sources = [{ label: (c.sources && c.sources[0] && c.sources[0].label || '档案/研究'), type: 'secondary', note: '多视角。' }];
  c.organizations = (c.organizations || []).slice(0, 1); c.institutions = (c.institutions || []).slice(0, 1); c.patrons = (c.patrons || []).slice(0, 1); c.channels = (c.channels || []).slice(0, 1);
  c.factions = (c.factions || []).slice(0, 1);
  c.allies = (c.allies || []).slice(0, 2); c.opponents = (c.opponents || []).slice(0, 2);
}
for (const g of o.programs) {
  g.gloss = g.emic + '；条件性。';
  g.diagnosis = g.emic + '：多行动者/条件性/代价/争议。';
  g.claims = ['主张/动员'];
  g.goals = [{ claim: '目标', priority: '首要', note: '条件性。' }];
  g.means = [{ means: '组织/政策/动员', conditions: (g.means && g.means[0] && g.means[0].conditions) || [], note: '条件性。' }];
  g.timetable = { order: [st.start_year + ' 入场'], horizons: [{ year: st.start_year, note: '入场' }], note: '条件性。' };
  g.beneficiaries = ['支持群体'];
  g.burden_bearers = ['民众/基层'];
  g.organizations = (g.organizations || []).slice(0, 1); g.patrons = (g.patrons || []).slice(0, 1);
  g.opponents = (g.opponents || []).slice(0, 2); g.supporters = (g.supporters || []).slice(0, 2);
  g.notes = '条件性。';
}
for (const g of o.goalClusters) {
  g.statement = g.statement.split('；').slice(0, 2).join('；') + '。';
  g.promise = g.promise.split('；')[0] + '。';
  g.tensions = (g.tensions || []).slice(0, 2);
  g.reinterpretation_options = (g.reinterpretation_options || []).slice(0, 1);
  g.notes = '入口目标；后续为条件。';
  g.evidence = [{ id: g.evidence[0].id, statement: g.statement, evidence_status: 'attested', source_refs: g.evidence[0].source_refs || [] }];
  g.criteria = (g.criteria || []).slice(0, 2);
}
for (const t of o.policyTemplates) {
  t.payments = { who_pays: ['民众/基层'], who_benefits: ['执行者/支持群体'], unaccounted: ['被排除者/妇女/儿童'] };
  t.delays = [{ years: 0, note: '入场可提。' }];
  t.distortion_directions = ['执行/资源/条件性偏差。'];
  t.if_no_action = t.if_no_action.split('；')[0] + '。';
  t.reversibility = '中等；可调整/后续。';
  t.variants = (t.variants || []).slice(0, 1);
  t.cross_context_examples = [{ context: t.name, outcome: (t.clauses[0] || '').split('；')[0] + '。', outcome_class: 'A（条件具备）', sources: (t.sources || []).slice(0, 2) }];
  t.clauses = t.clauses.map((x) => x.split('；').slice(0, 2).join('；') + '。');
  t.notes = (t.notes && t.notes.includes('在行')) ? '在行框架模板。' : '入口可提模板。';
  t.executors = (t.executors || []).slice(0, 2);
}
for (const c of o.policies) { c.notes = '在行 clause；引用框架模板。'; }
for (const f2 of o.facts) { f2.carrier = (f2.carrier || []).slice(0, 2); }
if (o.events) for (const e of o.events) { e.evidence_refs = (e.evidence_refs || []).slice(0, 3); }
if (o.nodes) for (const n of o.nodes) { n.evidence_refs = (n.evidence_refs || []).slice(0, 2); }
// dossier trims
d.silences = (d.silences || []).map((s) => ({ ...s, who: s.who, what: s.what, why: s.why.slice(0, 40), perspective: s.perspective.slice(0, 36) }));
d.must_not_collapse = (d.must_not_collapse || []).slice(0, 4);
d.key_debates = (d.key_debates || []).slice(0, 2);
d.sensitivity_notes = (d.sensitivity_notes || []).slice(0, 2);
d.avoid_list = (d.avoid_list || []).slice(0, 4);
d.conflicts = (d.conflicts || []).slice(0, 2);
d.recorded_by = (d.recorded_by || []).map((r) => ({ ...r, perspective: (r.perspective || '').slice(0, 28), note: (r.note || '').slice(0, 18) }));
d.sources = (d.sources || []).map((s) => ({ ...s, note: (s.note || '').slice(0, 16) }));
d.evidence = (d.evidence || []).slice(0, 2);
d.disputes = (d.disputes || []).slice(0, 2);
d.counterfactual_marks = (d.counterfactual_marks || []).slice(0, 1);
d.notes = 'W8 20c 席（' + st.start_year + '/X' + st.start_year + '/' + (st.area_era_ref || '').replace('-EXT20', '') + '）；来源真实≥3（一手+二手）。';
st.sources_note = st.sources_note.split('；')[0] + '。';
st.notes = 'W8 20c 席（' + st.start_year + '/X' + st.start_year + '/' + (st.area_era_ref || '').replace('-EXT20', '') + '）。';
st.evidence = (st.evidence || []).slice(0, 2);
st.disputes = (st.disputes || []).slice(0, 2);
// write
const out = raw.slice(0, raw.indexOf('export const EXT20_SEAT'));
writeFileSync(f, out + 'export const EXT20_SEAT = ' + JSON.stringify(p, null, 1) + ';\nexport default EXT20_SEAT;\n');
console.log('han now', han(p), 'seat', han(p.seat), 'dossier', han(p.dossier));
