import { readFileSync } from 'node:fs';
const s = readFileSync('src/content/extension/20c/seats/seat.20c.south-asia.india-colonial-1919.js', 'utf8');
const p = JSON.parse(s.match(/export const EXT20_SEAT = ([\s\S]*);\nexport default/)[1]);
const han = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;
const out = [];
const walk = (v, path) => {
  if (typeof v === 'string') { const h = han(v); if (h >= 20) out.push({ h, path, t: v }); }
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, path + '[' + i + ']'));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path + '.' + k);
};
walk(p, '$');
out.sort((a, b) => b.h - a.h);
console.log('n', out.length, 'sumHan', out.reduce((a, b) => a + b.h, 0));
for (const x of out.slice(0, 55)) console.log(x.h, x.path, '|', x.t.slice(0, 46));
