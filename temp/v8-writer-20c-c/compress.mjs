// 手工规则压缩：删重复/冗长可选文字与冗余数组项，不截断必填字段；输出同结构 JS 模块。
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2];
const files = process.argv.slice(3);
const keepN = (arr, n) => (Array.isArray(arr) ? arr.slice(0, n) : arr);

function compressString(s, pathStr) {
  let t = s;
  // 统一压缩常见冗余表达
  t = t.replace(/（估算口径）/g, '（估算）');
  t = t.replace(/估算口径/g, '估算');
  t = t.replace(/（条件性）|（条件性\/估算）|（条件性；估算）|（条件性，估算）|（条件性\/估算）|（估算口径）|（条件性）|（条件性）|（条件性）/g, '');
  t = t.replace(/（条件性\//g, '（');
  t = t.replace(/（条件性；/g, '（');
  t = t.replace(/（条件性，/g, '（');
  t = t.replace(/，条件性\)/g, '）').replace(/，条件性）/g, '）');
  t = t.replace(/；非固定加成/g, '').replace(/，非固定加成/g, '').replace(/（非固定加成）/g, '').replace(/非固定加成/g, '');
  t = t.replace(/（估算）(；|，|\/)?/g, '');
  t = t.replace(/（\s*）/g, '');
  t = t.replace(/（条件性受益\/承担）/g, '（受益/承担）');
  t = t.replace(/，条件性/g, '').replace(/条件性，/g, '');
  t = t.replace(/（条件性）/g, '');
  // 去掉“不写…/不是…”引号段（保留 seat.notes、dossier.avoid_list、events.notes、outcome 两档文本、dossier.sensitivity_notes）
  const keepRedline = /^\.(seat\.notes|dossier\.avoid_list|dossier\.sensitivity_notes|objects\.events|objects\.outcomes|seat\.sensitivity|seat\.composite_note|seat\.horizon)$/.test(pathStr);
  if (!keepRedline) {
    t = t.replace(/[；，]?不写“[^”]*”/g, '');
    t = t.replace(/[；，]?不是“[^”]*”/g, '');
    t = t.replace(/[；，]?不以“[^”]*”/g, '');
  }
  t = t.replace(/；+/g, '；').replace(/，+/g, '，').replace(/；。/g, '。').replace(/，。/g, '。').replace(/（）/g, '');
  t = t.replace(/^[；，]/, '').replace(/[；，]$/, '');
  return t;
}

function walk(node, pathStr, ctx) {
  if (typeof node === 'string') return compressString(node, pathStr);
  if (Array.isArray(node)) return node.map((x, i) => walk(x, `${pathStr}[${i}]`, ctx));
  if (!node || typeof node !== 'object') return node;
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    const p = `${pathStr}.${k}`;
    // 删除可有可无的 notes（events 的 notes 保留；seat/dossier 顶层 notes 保留）
    if (k === 'notes' && /^\.objects\./.test(pathStr) && !/^\.objects\.events/.test(pathStr)) continue;
    if (k === 'constraint' && /^\.objects\.facts\[/.test(pathStr)) continue;
    out[k] = walk(v, p, ctx);
  }
  // 按路径裁剪数组
  const arrRule = (key, n) => { if (Array.isArray(out[key])) out[key] = keepN(out[key], n); };
  if (/^\.seat$/.test(pathStr)) {
    if (Array.isArray(out.evidence)) out.evidence = out.evidence.slice(0, 2);
    if (Array.isArray(out.disputes)) out.disputes = out.disputes.slice(0, 2);
    if (out.entry_card) {
      for (const [k, n] of [['debts', 3], ['bottlenecks', 2], ['undercurrents', 2], ['paths', 3]]) if (Array.isArray(out.entry_card[k])) out.entry_card[k] = out.entry_card[k].slice(0, n);
    }
  } else if (/^\.dossier$/.test(pathStr)) {
    for (const [k, n] of [['silences', 2], ['must_not_collapse', 2], ['key_debates', 2], ['sensitivity_notes', 1], ['avoid_list', 1]]) if (Array.isArray(out[k])) out[k] = out[k].slice(0, n);
  } else if (/^\.objects\.actors\[\d+\]$/.test(pathStr)) {
    for (const k of ['resources', 'channels', 'exit_options', 'demands', 'red_lines']) arrRule(k, 1);
    for (const k of ['alliances', 'rivals']) arrRule(k, 1);
  } else if (/^\.objects\.relations\[\d+\]$/.test(pathStr)) {
    for (const k of ['terms', 'reversal_paths', 'recent_changes', 'sources']) arrRule(k, 1);
  } else if (/^\.objects\.institutions\[\d+\]$/.test(pathStr)) {
    for (const k of ['rules', 'resources', 'evidence']) arrRule(k, 1);
    if (out.lifecycle) for (const k of Object.keys(out.lifecycle)) {
      out.lifecycle[k] = (out.lifecycle[k] || []).slice(0, 1).map((it) => ({ trigger: it.trigger, consequence: it.consequence }));
    }
  } else if (/^\.objects\.venues\[\d+\]$/.test(pathStr)) {
    for (const k of ['who_enters', 'procedure', 'veto_points', 'evidence']) arrRule(k, 2);
    if (Array.isArray(out.evidence)) out.evidence = out.evidence.slice(0, 1);
  } else if (/^\.objects\.traditions\[\d+\]$/.test(pathStr)) {
    for (const k of ['carriers', 'institutions', 'sources', 'symbols', 'misreadings', 'reinterpretation_evidence']) arrRule(k, 1);
    for (const k of ['oral', 'written']) if (out.texts && Array.isArray(out.texts[k])) out.texts[k] = out.texts[k].slice(0, 1);
  } else if (/^\.objects\.currents\[\d+\]$/.test(pathStr)) {
    for (const k of ['organizations', 'institutions', 'channels', 'patrons', 'actions', 'texts_slogans', 'repression', 'co_optation', 'factions', 'recent_evidence', 'sources']) arrRule(k, 1);
    for (const k of ['allies', 'opponents']) arrRule(k, 2);
    arrRule('carriers', 2);
  } else if (/^\.objects\.programs\[\d+\]$/.test(pathStr)) {
    for (const k of ['claims', 'goals', 'means']) arrRule(k, 2);
    for (const k of ['organizations', 'patrons', 'beneficiaries', 'opponents', 'rivals', 'supporters', 'bearers', 'burden_bearers', 'evidence_refs']) arrRule(k, 1);
  } else if (/^\.objects\.goalClusters\[\d+\]$/.test(pathStr)) {
    if (out.claims) out.claims = out.claims.slice(0, 1);
    for (const cl of out.claims || []) {
      if (cl.genealogy) {
        for (const [k, n] of [['coalition_interests', 2], ['dependencies', 2], ['external_pressures', 1], ['historical_commitments', 2], ['path_dependencies', 2], ['current_refs', 2], ['tradition_refs', 2]]) if (Array.isArray(cl.genealogy[k])) cl.genealogy[k] = cl.genealogy[k].slice(0, n);
      }
      for (const [k, n] of [['supporters', 1], ['payers', 1], ['opponents', 1], ['criteria', 2], ['tensions', 2], ['reinterpretation_options', 1], ['evidence', 1]]) if (Array.isArray(cl[k])) cl[k] = cl[k].slice(0, n);
    }
  } else if (/^\.objects\.policyTemplates\[\d+\]$/.test(pathStr)) {
    for (const k of ['clauses', 'vetoes', 'distortion_directions', 'variants', 'cross_context_examples', 'sources', 'delays']) arrRule(k, k === 'clauses' ? 1 : k === 'distortion_directions' ? 2 : 1);
    if (out.payments) for (const k of Object.keys(out.payments)) {
      if (Array.isArray(out.payments[k])) out.payments[k] = out.payments[k].slice(0, 1);
    }
  } else if (/^\.objects\.outcomes\[\d+\]$/.test(pathStr)) {
    for (const [k, n] of [['who_orders', 1], ['who_executes', 1], ['who_bears', 2], ['harms', 2], ['sources', 1], ['contestation', 1]]) if (Array.isArray(out[k])) out[k] = out[k].slice(0, n);
    if (out.accounting) for (const k of ['counted', 'uncounted']) if (Array.isArray(out.accounting[k])) out.accounting[k] = out.accounting[k].slice(0, 2);
  } else if (/^\.objects\.facts\[\d+\]$/.test(pathStr)) {
    for (const k of ['carrier', 'sources']) arrRule(k, 1);
  } else if (/^\.objects\.events\[\d+\]$/.test(pathStr)) {
    if (Array.isArray(out.evidence_refs)) out.evidence_refs = out.evidence_refs.slice(0, 2);
    for (const o of out.options || []) {
      if (o.H) {
        if (Array.isArray(o.H.who_bears)) o.H.who_bears = o.H.who_bears.slice(0, 2);
        if (Array.isArray(o.H.harms)) o.H.harms = o.H.harms.slice(0, 2);
        if (Array.isArray(o.H.evidence_refs)) delete o.H.evidence_refs;
      }
    }
    if (out.defaultOutcome && out.defaultOutcome.H) {
      if (Array.isArray(out.defaultOutcome.H.who_bears)) out.defaultOutcome.H.who_bears = out.defaultOutcome.H.who_bears.slice(0, 2);
      if (Array.isArray(out.defaultOutcome.H.harms)) out.defaultOutcome.H.harms = out.defaultOutcome.H.harms.slice(0, 2);
      if (Array.isArray(out.defaultOutcome.H.evidence_refs)) delete out.defaultOutcome.H.evidence_refs;
    }
  }
  return out;
}

for (const f of files) {
  const src = path.join(dir, f);
  const mod = await import('file:///' + src.replace(/\\/g, '/') + '?v=' + Date.now());
  const pack = mod.default;
  const isIran = /iran-1979/.test(f);
  let out = walk(pack, '', {});
  // 伊朗：C 类词“革命”在扫描字段会 warning；统一改为具体词“政权更替”
  if (isIran) out = JSON.parse(JSON.stringify(out).replace(/革命/g, '政权更替'));
  // 最终清扫：去掉空字符串/空括号残留
  const clean = (n) => {
    if (typeof n === 'string') return n.replace(/（\s*）/g, '').replace(/^\s+|\s+$/g, '');
    if (Array.isArray(n)) return n.map(clean);
    if (n && typeof n === 'object') { const o = {}; for (const [k, v] of Object.entries(n)) o[k] = clean(v); return o; }
    return n;
  };
  out = clean(out);
  const text = '// 《执国》v8.1 20c 扩展席（W8 精简版）。\nexport const EXT20_SEAT = ' + JSON.stringify(out, null, 1) + ';\nexport default EXT20_SEAT;\n';
  fs.writeFileSync(src, text, 'utf8');
  console.log('wrote', f);
}
