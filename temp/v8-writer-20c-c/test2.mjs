import path from 'node:path';
const dir = process.argv[2];
const cnt = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
const LIST = /([\u4e00-\u9fffA-Za-z0-9（）\-\.]{1,14})(?:\/([\u4e00-\u9fffA-Za-z0-9（）\-\.]{1,14})){4,}/g;
const transform = (s) => {
  let t = s.replace(LIST, (m) => { const parts = m.split('/'); return parts.slice(0, 3).join('/') + '/等'; });
  t = t.replace(/[；，]?不写“[^”]*”/g, '');
  return t;
};
for (const f of process.argv.slice(3)) {
  const p = (await import('file:///' + path.join(dir, f).replace(/\\/g, '/') + '?v=' + Date.now())).default;
  let total = 0, after = 0, listSavings = 0;
  const walk = (v) => {
    if (typeof v === 'string') { total += cnt(v); const t = transform(v); after += cnt(t); }
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') for (const x of Object.values(v)) walk(x);
  };
  walk(p);
  console.log(f, 'total', total, 'afterList', after, 'saved', total - after);
}
