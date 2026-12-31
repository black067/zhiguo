const path = require('path');
const { pathToFileURL } = require('url');
const file = process.argv[2];
(async () => {
  const m = await import(pathToFileURL(path.resolve(file)).href);
  const p = m.EXT20_SEAT || Object.values(m)[0];
  const strs = [];
  const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const cnt = {};
  const freq = {};
  function walk(v, pth) {
    if (typeof v === 'string') {
      const k = pth.split('.').slice(0, 3).join('.');
      cnt[k] = (cnt[k] || 0) + han(v);
      strs.push(v);
    } else if (Array.isArray(v)) v.forEach((x) => walk(x, pth));
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], pth ? pth + '.' + k : k);
  }
  walk(p, '');
  console.log('totalHan', strs.reduce((a, s) => a + han(s), 0), 'strings', strs.length, 'chars', strs.reduce((a, s) => a + s.length, 0));
  const arr = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
  for (const [k, v] of arr.slice(0, 18)) console.log(v, k);
  for (const pat of ['（条件性）', '（后续）', '（后续/条件性）', '条件性', '评价争议', '示意估算', '示意/估算', '不写“', '入口可提', '（条件性；）', '／']) {
    let n = 0;
    for (const s of strs) n += s.split(pat).length - 1;
    console.log('pattern', pat, n);
  }
  // exact repeated strings
  const exact = new Map();
  for (const s of strs) exact.set(s, (exact.get(s) || 0) + 1);
  const ex = [...exact.entries()].filter(([s, c]) => c >= 2 && han(s) >= 6).map(([s, c]) => [s, c, (han(s) - 1) * (c - 1)]).sort((a, b) => b[2] - a[2]);
  for (const [s, c, g] of ex.slice(0, 8)) console.log('exact', g, 'x' + c, JSON.stringify(s).slice(0, 90));
  // object counts
  const o = p.objects || {};
  for (const k of Object.keys(o)) console.log('count', k, Array.isArray(o[k]) ? o[k].length : 'obj');
  console.log('nodes', (o.nodes || []).map((x) => x.id).join(','), '| events', (o.events || []).map((x) => x.id).join(','));
})().catch((e) => console.log('ERR', e && e.stack ? e.stack.slice(0, 500) : e));
