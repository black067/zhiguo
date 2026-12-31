const path = require('path');
const { pathToFileURL } = require('url');
(async () => {
  const m = await import(pathToFileURL(path.resolve(process.argv[2])).href + '?t=' + Date.now());
  const pkg = m.EXT20_SEAT || Object.values(m)[0];
  const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const cnt = (v) => typeof v === 'string' ? han(v) : Array.isArray(v) ? v.reduce((a, x) => a + cnt(x), 0) : v && typeof v === 'object' ? Object.values(v).reduce((a, x) => a + cnt(x), 0) : 0;
  const strs = [];
  function walk(v, pth) { if (typeof v === 'string') strs.push([pth, v]); else if (Array.isArray(v)) v.forEach((x) => walk(x, pth)); else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], pth ? pth + '.' + k : k); }
  walk(pkg, '');
  const types = ['actors', 'relations', 'institutions', 'venues', 'traditions', 'currents', 'currentCandidates', 'programs', 'goalClusters', 'policyTemplates', 'policies', 'obligations', 'outcomes', 'facts', 'registers', 'flows'];
  for (const t of types) {
    const arr = pkg.objects[t];
    if (!Array.isArray(arr)) { console.log(t, '(obj)', Object.keys(arr || {}).length); continue; }
    console.log('##', t, arr.length);
    for (const o of arr) {
      const id = o.id || o.program_id || o.register || JSON.stringify(o).slice(0, 20);
      let refs = 0;
      for (const [pth, s] of strs) { if (s === id) { /* count all */ refs++; } }
      // refs includes its own definition & possibly seat refs; subtract 1 (own id)
      console.log('  ', id, 'han', cnt(o), 'occurrences', refs);
    }
  }
})().catch((e) => console.log('ERR', e && e.stack ? e.stack.slice(0, 400) : e));
