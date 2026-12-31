// W9 篇幅压缩脚本：仅压缩叙述性字符串；保护 sources/execution/flows/trigger/effects/conditions/registers/facts/thresholds 等路径。
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const PROTECT_SEG = new Set([
  'sources', 'source_refs', 'evidence_refs', 'conditions', 'execution', 'flows', 'trigger', 'effects', 'applies_if',
  'failureConditions', 'thresholds', 'recorded_by', 'edges', 'successor_edges', 'regions', 'era_bands',
  'id', 'ref', 'policyRef', 'clauseId', 'clause_ref', 'templateRef', 'executor', 'executors', 'proposed_by', 'proposedBy', 'requires',
  'forum_requirements', 'venue_refs', 'actor_refs', 'institution_refs', 'tradition_refs', 'program_refs', 'current_refs', 'region_refs',
  'seat_refs', 'region', 'region_id', 'area_era_ref', 'dossier_ref', 'seat_ref', 'entry_period', 'extension', 'domain', 'kind', 'aspect',
  'direction', 'category', 'status', 'type', 'archetype', 'op', 'register', 'unit', 'year', 'years', 'startYear', 'endYear', 'valid_from', 'valid_to',
  'delayYears', 'durationYears', 'flowFactor', 'severity', 'ignorable', 'once', 'windowYears', 'deadlineYears', 'requiredYears',
  'optionId', 'eventId', 'nodeId', 'windowId', 'provenance', 'reachability',
]);
const PROTECT_RE = /(sources|source_refs|evidence_refs|conditions|execution|flows|trigger|effects|applies_if|failureConditions|thresholds|recorded_by|edges|successor)/;

const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
function condense(s, K, key) {
  if (han(s) <= 3) return s;
  if (K.first) {
    const parts = s.split(/[。；;]/).map((x) => x.trim()).filter(Boolean);
    if (!parts.length) return s;
    const nf = (key && K.firstKey) ? K.firstKey : K.first;
    let out = parts.slice(0, nf).join('。');
    if (K.cap && han(out) > K.cap) {
      // 在 cap 汉字以内最后一个逗号/顿号处收束，保留完整分句，不加省略号
      let h = 0, cut = -1;
      for (let i = 0; i < out.length; i++) {
        const ch = out[i];
        if (/[\u4e00-\u9fff]/.test(ch)) h++;
        if (h > K.cap) break;
        if ('，、；：'.includes(ch)) cut = i;
      }
      if (cut > 0) out = out.slice(0, cut);
    }
    out = out.replace(/[，、；：\s]+$/u, '') + '。';
    return han(out) >= 4 ? out : s;
  }
  if (K.gentle) {
    let g = s;
    for (let i = 0; i < 3; i++) g = g.replace(/（[^（）]*）/g, '').replace(/\([^()]*\)/g, '');
    g = g.replace(/条件性/g, '条件').replace(/评价争议/g, '争议').replace(/示意估算/g, '估算');
    g = g.replace(/\s+/g, ' ').trim();
    return g || s;
  }
  let t = s;
  // 删除括号补充（重复限定语）
  for (let i = 0; i < 3; i++) t = t.replace(/（[^（）]*）/g, '').replace(/\([^()]*\)/g, '');
  // 删除重复的否定免责套话
  t = t.replace(/[；，]?(?:不是|不写|非)“[^”]*”/g, '');
  t = t.replace(/[；，]?(?:不设|不奖惩)[^；。]*/g, '');
  t = t.replace(/[；，]?(?:不写|不是|非)[^；。]*?(?:必然|单一|铁板)[^；。]*/g, '');
  // 高频词缩写
  t = t.replace(/条件性/g, '条件').replace(/评价争议/g, '争议').replace(/示意估算/g, '估算').replace(/示意\/估算/g, '估算').replace(/评价争议/g, '争议');
  // 分句
  let clauses = t.split(/[；;。]/).map((x) => x.trim().replace(/^[，,、\s]+/, '').replace(/[，,、\s]+$/, '')).filter((x) => han(x) > 0);
  if (!clauses.length) return s;
  clauses = clauses.slice(0, K.sentences);
  const kept = clauses.map((c) => {
    let parts = c.split(/[，,]/).map((x) => x.trim()).filter(Boolean);
    if (parts.length > K.parts) parts = parts.slice(0, K.parts);
    return parts.map((part) => {
      let segs = part.split('—').map((x) => x.trim()).filter(Boolean);
      if (segs.length > K.dash) segs = segs.slice(0, K.dash);
      const seg = segs.join('—');
      let toks = seg.split('/').map((x) => x.trim()).filter(Boolean);
      if (toks.length > K.slashes) return toks.slice(0, K.slashes).join('/') + '等';
      return seg;
    }).join('，');
  }).filter(Boolean);
  let out = kept.join('；').replace(/[；，、：\s]+$/u, '');
  if (K.lean) {
    out = out.replace(/后续/g, '').replace(/条件/g, '').replace(/争议/g, '').replace(/估算/g, '').replace(/示意/g, '').replace(/[（）()]/g, '').replace(/评价/g, '');
    out = out.replace(/[；，、：\s]+$/u, '').replace(/^[；，、：\s]+/u, '');
  }
  if (!out || !out.trim()) return s;
  return out;
}

function limitTo(s, cap, allowList) {
  if (!cap || han(s) <= cap) return s;
  let h = 0, cut = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (/[\u4e00-\u9fff]/.test(ch)) h++;
    if (h > cap) break;
    if ((allowList ? '，；：、' : '，；：').includes(ch)) cut = i;
  }
  let fallback = -1;
  if (cut <= 0) {
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (h > cap && (allowList ? '，；：、' : '，；：').includes(ch)) { fallback = i; break; }
      if (/[\u4e00-\u9fff]/.test(ch)) h++;
    }
  }
  if (cut > 0) s = s.slice(0, cut);
  else if (fallback > 0 && han(s.slice(0, fallback)) >= 8) s = s.slice(0, fallback);
  s = s.replace(/[，、；：\s。]+$/u, '');
  return han(s) >= 4 ? s + '。' : s;
}
const KEY_RE = /(entry_card\.(who_rules|promise|who_waits_for_failure)|goalClusters\.(statement|criteria)|programs\.(emic_name|gloss|diagnosis|goals|claims)|outcomes\.text_(explicit|concise)|facts\.statement|actors\.(name|posture|identity|note)|currents\.(local_name|gloss)|programs\.(emic_name|gloss|diagnosis)|institutions\.rules|traditions\.local_name|policyTemplates\.(name|clauses|if_no_action)|dossier\.(must_not_collapse|key_debates)|relations\.type|venue\.name)/;
function compressWalk(v, pth, K) {
  if (typeof v === 'string') {
    if (!han(v)) return v;
    if (PROTECT_RE.test(pth)) return v;
    const segs = pth.split('.');
    if (segs.some((x) => PROTECT_SEG.has(x))) return v;
    const key = KEY_RE.test(pth);
    let out = condense(v, K, key);
    if (K.cutOther && han(out) > K.cutOther) {
      const cap = key ? (K.cutKey || K.cutOther) : K.cutOther;
      out = limitTo(out, cap, !key);
    }
    return out;
  }
  if (Array.isArray(v)) return v.map((x, i) => compressWalk(x, pth, K));
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = compressWalk(v[k], pth ? pth + '.' + k : k, K);
    return o;
  }
  return v;
}

function countHan(v) {
  if (typeof v === 'string') return han(v);
  if (Array.isArray(v)) return v.reduce((a, x) => a + countHan(x), 0);
  if (v && typeof v === 'object') return Object.values(v).reduce((a, x) => a + countHan(x), 0);
  return 0;
}

(async () => {
  const file = process.argv[2];
  const write = process.argv.includes('--write');
  const kv = {};
  for (const a of process.argv.slice(3)) { const m = a.match(/^--(sentences|parts|dash|slashes)=(\d+)$/); if (m) kv[m[1]] = +m[2]; }
  const K = { sentences: 2, parts: 1, dash: 2, slashes: 4, ...kv, lean: process.argv.includes('--lean'), gentle: process.argv.includes('--gentle'), first: +(process.argv.find((a) => a.startsWith('--first=')) || '').split('=')[1] || 0, firstKey: +(process.argv.find((a) => a.startsWith('--firstKey=')) || '').split('=')[1] || 0, cap: +(process.argv.find((a) => a.startsWith('--cap=')) || '').split('=')[1] || 0, cutKey: +(process.argv.find((a) => a.startsWith('--cutKey=')) || '').split('=')[1] || 0, cutOther: +(process.argv.find((a) => a.startsWith('--cutOther=')) || '').split('=')[1] || 0 };
  const abs = path.resolve(file);
  const m = await import(pathToFileURL(abs).href + '?t=' + Date.now());
  const isVariant = !!m.SEAT_VARIANT;
  const pkg = m.SEAT_VARIANT || m.EXT20_SEAT || Object.values(m)[0];
  const before = countHan(pkg);
  const out = compressWalk(pkg, '', K);
  const after = countHan(out);
  console.log(file.split('/').pop(), 'han', before, '->', after, 'knobs', JSON.stringify(K));
  if (process.argv.includes('--fields')) {
    const f = {};
    const addF = (s, pth) => { const k = pth.replace(/\[\]/g, ''); f[k] = (f[k] || 0) + han(s); };
    const wf = (v, pth) => { if (typeof v === 'string') addF(v, pth); else if (Array.isArray(v)) v.forEach((x) => wf(x, pth + '[]')); else if (v && typeof v === 'object') for (const k of Object.keys(v)) wf(v[k], pth ? pth + '.' + k : k); };
    wf(out, '');
    for (const [k, v] of Object.entries(f).sort((a, b) => b[1] - a[1]).slice(0, 34)) console.log(String(v).padStart(5), k);
  }
  if (process.argv.includes('--profile')) {
    const grp = {};
    const add = (v, key) => { grp[key] = (grp[key] || 0) + v; };
    const walkCount = (v, key) => {
      if (typeof v === 'string') add(han(v), key);
      else if (Array.isArray(v)) v.forEach((x) => walkCount(x, key));
      else if (v && typeof v === 'object') for (const k of Object.keys(v)) {
        const nk = key.includes('.') ? key : key ? key + '.' + k : k;
        walkCount(v[k], (key && (key.startsWith('seat.') || key.startsWith('dossier.'))) ? key : (key === 'seat' || key === 'dossier') ? key + '.' + k : key === '' ? k : key);
      }
    };
    for (const k of Object.keys(out.seat || {})) add(countHan(out.seat[k]), 'seat');
    for (const k of Object.keys(out.dossier || {})) add(countHan(out.dossier[k]), 'dossier');
    for (const k of Object.keys(out.objects || {})) add(countHan(out.objects[k]), 'objects.' + k);
    console.log('--- profile ---');
    for (const [k, v] of Object.entries(grp).sort((a, b) => b[1] - a[1])) console.log(String(v).padStart(6), k);
  }
  if (write) {
    const src = isVariant
      ? '// W10 变体（' + (out.seat && out.seat.entry_year) + '）；只删/并描述与重复，字段/规则/数值/来源保留。\nexport const SEAT_VARIANT = ' + JSON.stringify(out, null, 2) + ';\nexport default SEAT_VARIANT;\n'
      : 'export const EXT20_SEAT = ' + JSON.stringify(out, null, 2) + ';\nexport default EXT20_SEAT;\n';
    fs.writeFileSync(abs, src, 'utf8');
    console.log('written chars', src.length, 'hanCount(file)', han(src));
  }
})().catch((e) => { console.log('ERR', e && e.stack ? e.stack.slice(0, 600) : e); process.exit(1); });
