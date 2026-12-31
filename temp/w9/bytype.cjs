const path = require('path');
const { pathToFileURL } = require('url');
(async () => {
  const m = await import(pathToFileURL(path.resolve(process.argv[2])).href);
  const p = m.EXT20_SEAT || Object.values(m)[0];
  const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const out = {};
  function walk(v, key) {
    if (typeof v === 'string') out[key] = (out[key] || 0) + han(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], key);
  }
  for (const k of Object.keys(p.seat)) walk(p.seat[k], 'seat');
  for (const k of Object.keys(p.dossier)) walk(p.dossier[k], 'dossier');
  for (const k of Object.keys(p.objects)) walk(p.objects[k], 'objects.' + k);
  const arr = Object.entries(out).sort((a, b) => b[1] - a[1]);
  console.log('total', arr.reduce((a, b) => a + b[1], 0));
  for (const [k, v] of arr) console.log(String(v).padStart(6), k);
})().catch((e) => console.log('ERR', e && e.stack ? e.stack.slice(0, 400) : e));
