import path from 'node:path';
const base = process.argv[2];
const cnt = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
async function stat(file) {
  const p = (await import('file:///' + path.join(base, file).replace(/\\/g, '/') + '?v=' + Date.now())).default;
  let total = 0, cond = 0, condOutside = 0, notwrite = 0, paren = 0, nCond = 0;
  const walk = (v, pathStr) => {
    if (typeof v === 'string') {
      total += cnt(v);
      const c = (v.match(/（条件性）/g) || []).length;
      cond += c * 5; nCond += c;
      if (!/^\.(seat|dossier|objects\.(outcomes|events))/.test(pathStr)) condOutside += c * 5;
      let q = 0; v.replace(/不写“([^”]*)”/g, (a, b) => { q += cnt(b); return a; }); notwrite += q;
      v.replace(/（[^）]*）/g, (a) => { paren += cnt(a); return a; });
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, pathStr + '[' + i + ']'));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, pathStr + '.' + k);
  };
  walk(p, '');
  console.log(file, 'total', total, 'condOccurrences', nCond, 'condHan', cond, 'condOutside', condOutside, 'notwriteQuoted', notwrite, 'allParen', paren);
}
for (const f of process.argv.slice(3)) await stat(f);
