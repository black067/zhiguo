// 第二轮：压缩长枚举/删可选字段与子项；保留必填字段、对象、真实 events/FC/来源。
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2];
const files = process.argv.slice(3);
const LIST = /([\u4e00-\u9fffA-Za-z0-9（）\-\.]{1,14})(?:\/([\u4e00-\u9fffA-Za-z0-9（）\-\.]{1,14})){3,}/g;

function cstr(s, pathStr) {
  let t = s;
  t = t.replace(LIST, (m) => { const parts = m.split('/'); return parts.slice(0, 2).join('/') + '/等'; });
  t = t.replace(/条件性受益\/承担/g, '受益/承担').replace(/条件性受益/g, '受益').replace(/条件性承担/g, '承担');
  if (!/^\.(seat|dossier)/.test(pathStr)) t = t.replace(/条件性/g, '');
  t = t.replace(/（估算）/g, '');
  t = t.replace(/；+/g, '；').replace(/，+/g, '，').replace(/；。/g, '。').replace(/，。/g, '。').replace(/（）/g, '');
  t = t.replace(/^[；，]/, '').replace(/[；，]$/, '');
  return t;
}
function walk(node, pathStr) {
  if (typeof node === 'string') return cstr(node, pathStr);
  if (Array.isArray(node)) return node.map((x, i) => walk(x, `${pathStr}[${i}]`));
  if (!node || typeof node !== 'object') return node;
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    const p = `${pathStr}.${k}`;
    // 删可选字段
    if (['provenance'].includes(k) && out && typeof v === 'object' && !Array.isArray(v)) { /* handled below */ }
    out[k] = walk(v, p);
  }
  const isSeat = /^\.seat$/.test(pathStr);
  const isDossier = /^\.dossier$/.test(pathStr);
  if (isDossier) {
    if (Array.isArray(out.sources)) out.sources = out.sources.map((s) => ({ label: s.label, type: s.type }));
  }
  if (/^\.objects\.actors\[\d+\]$/.test(pathStr) || /^\.objects\.institutions\[\d+\]$/.test(pathStr) || /^\.objects\.venues\[\d+\]$/.test(pathStr)) {
    if (Array.isArray(out.evidence)) out.evidence = out.evidence.map((e) => ({ id: e.id, ...(e.evidence_status ? { evidence_status: e.evidence_status } : {}), ...(e.source_refs ? { source_refs: e.source_refs } : {}) }));
  }
  if (/^\.objects\.traditions\[\d+\]$/.test(pathStr)) {
    if (out.provenance && typeof out.provenance === 'object') delete out.provenance.note;
    if (out.texts && Array.isArray(out.texts.oral)) out.texts.oral = out.texts.oral.slice(0, 1);
    if (out.texts && Array.isArray(out.texts.written)) out.texts.written = out.texts.written.slice(0, 1);
    if (Array.isArray(out.sources)) out.sources = out.sources.slice(0, 1).map((s) => ({ label: s.label }));
  }
  if (/^\.objects\.currents\[\d+\]$/.test(pathStr)) {
    for (const k of ['organizations', 'institutions', 'channels', 'patrons', 'actions']) if (Array.isArray(out[k])) out[k] = [];
    if (Array.isArray(out.texts_slogans)) out.texts_slogans = out.texts_slogans.slice(0, 1);
    if (Array.isArray(out.allies)) out.allies = out.allies.slice(0, 1);
    if (Array.isArray(out.opponents)) out.opponents = out.opponents.slice(0, 1);
    if (Array.isArray(out.factions)) out.factions = out.factions.slice(0, 1);
    if (Array.isArray(out.recent_evidence)) out.recent_evidence = out.recent_evidence.slice(0, 1);
    if (Array.isArray(out.carriers)) out.carriers = out.carriers.slice(0, 1);
    if (out.derived_from && Array.isArray(out.derived_from.text_refs)) out.derived_from.text_refs = out.derived_from.text_refs.slice(0, 1);
    if (Array.isArray(out.sources)) out.sources = out.sources.slice(0, 1).map((s) => ({ label: s.label }));
    if (out.reachability) delete out.reachability.basis;
  }
  if (/^\.objects\.programs\[\d+\]$/.test(pathStr)) {
    for (const k of ['organizations', 'patrons', 'beneficiaries', 'opponents', 'rivals']) if (Array.isArray(out[k])) out[k] = [];
    for (const k of ['claims', 'goals', 'means']) if (Array.isArray(out[k])) out[k] = out[k].slice(0, 1);
    if (Array.isArray(out.evidence_refs)) out.evidence_refs = out.evidence_refs.slice(0, 1);
    if (out.provenance && typeof out.provenance === 'object') delete out.provenance.note;
  }
  if (/^\.objects\.goalClusters\[\d+\]$/.test(pathStr)) {
    if (Array.isArray(out.claims)) out.claims = out.claims.slice(0, 1);
    for (const cl of out.claims || []) {
      if (cl.genealogy) {
        for (const [k, n] of [['coalition_interests', 2], ['dependencies', 2], ['external_pressures', 1], ['historical_commitments', 1], ['path_dependencies', 1], ['current_refs', 2], ['tradition_refs', 2], ['program_refs', 4]]) if (Array.isArray(cl.genealogy[k])) cl.genealogy[k] = cl.genealogy[k].slice(0, n);
      }
      for (const [k, n] of [['supporters', 1], ['payers', 1], ['opponents', 1], ['criteria', 2], ['tensions', 1], ['reinterpretation_options', 1]]) if (Array.isArray(cl[k])) cl[k] = cl[k].slice(0, n);
    }
  }
  if (/^\.objects\.policyTemplates\[\d+\]$/.test(pathStr)) {
    for (const k of ['clauses', 'vetoes', 'distortion_directions', 'variants', 'cross_context_examples', 'sources', 'delays']) if (Array.isArray(out[k])) out[k] = out[k].slice(0, 1);
    if (out.payments) for (const k of Object.keys(out.payments)) if (Array.isArray(out.payments[k])) out.payments[k] = out.payments[k].slice(0, 1);
    if (out.forum_requirements) out.forum_requirements = out.forum_requirements.slice(0, 1);
    if (out.sources) out.sources = out.sources.slice(0, 1).map((s) => ({ label: s.label }));
    if (out.delays) out.delays = out.delays.slice(0, 1).map((d) => ({ years: d.years }));
  }
  if (/^\.objects\.outcomes\[\d+\]$/.test(pathStr)) {
    for (const [k, n] of [['who_bears', 2], ['harms', 2], ['sources', 1]]) if (Array.isArray(out[k])) out[k] = out[k].slice(0, n);
    if (Array.isArray(out.sources)) out.sources = out.sources.map((s) => ({ label: s.label }));
    if (out.accounting) for (const k of ['counted', 'uncounted']) if (Array.isArray(out.accounting[k])) out.accounting[k] = out.accounting[k].slice(0, 1);
    if (Array.isArray(out.contestation)) out.contestation = out.contestation.slice(0, 1);
  }
  if (/^\.objects\.relations\[\d+\]$/.test(pathStr)) {
    if (Array.isArray(out.sources)) out.sources = out.sources.slice(0, 1).map((s) => ({ label: s.label }));
  }
  if (/^\.objects\.events\[\d+\]$/.test(pathStr)) {
    if (Array.isArray(out.evidence_refs)) out.evidence_refs = out.evidence_refs.slice(0, 1);
    if (out.trigger && Array.isArray(out.trigger.precursor)) out.trigger.precursor = out.trigger.precursor.slice(0, 1);
    for (const o of out.options || []) {
      if (o.H) {
        delete o.H.who_orders; delete o.H.who_executes;
        if (Array.isArray(o.H.who_bears)) o.H.who_bears = o.H.who_bears.slice(0, 1);
        if (Array.isArray(o.H.harms)) o.H.harms = o.H.harms.slice(0, 1);
      }
    }
    if (out.defaultOutcome && out.defaultOutcome.H) {
      delete out.defaultOutcome.H.who_orders; delete out.defaultOutcome.H.who_executes;
      if (Array.isArray(out.defaultOutcome.H.who_bears)) out.defaultOutcome.H.who_bears = out.defaultOutcome.H.who_bears.slice(0, 1);
      if (Array.isArray(out.defaultOutcome.H.harms)) out.defaultOutcome.H.harms = out.defaultOutcome.H.harms.slice(0, 1);
    }
    delete out.notes;
  }
  if (/^\.objects\.failureConditions\[\d+\]$/.test(pathStr)) {
    if (out.consequences && out.consequences.H) {
      delete out.consequences.H.who_orders; delete out.consequences.H.who_executes;
      if (Array.isArray(out.consequences.H.who_bears)) out.consequences.H.who_bears = out.consequences.H.who_bears.slice(0, 1);
      if (Array.isArray(out.consequences.H.harms)) out.consequences.H.harms = out.consequences.H.harms.slice(0, 1);
    }
    if (Array.isArray(out.whoBears)) out.whoBears = out.whoBears.slice(0, 1);
    if (out.description) out.description = out.description.split('，')[0];
  }
  return out;
}
for (const f of files) {
  const src = path.join(dir, f);
  const mod = await import('file:///' + src.replace(/\\/g, '/') + '?v=' + Date.now());
  let out = walk(mod.default, '.seat'.slice(1));
  out = walk(out, '');
  const text = '// 《执国》v8.1 20c 扩展席（W8 精简版）。\nexport const EXT20_SEAT = ' + JSON.stringify(out, null, 1) + ';\nexport default EXT20_SEAT;\n';
  fs.writeFileSync(src, text, 'utf8');
  console.log('wrote', f);
}
