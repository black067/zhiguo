import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.south-asia.india-colonial-1919.js';
let s = readFileSync(f, 'utf8');
s = s.replace(/种姓本质化/g, '出身本质化').replace(/种姓本质/g, '出身本质').replace(/种姓歧视/g, '出身歧视').replace(/种姓/g, 'jāti 出身');
s = s.replace(/宗教铁板/g, '信仰铁板').replace(/宗教/g, '信仰');
writeFileSync(f, s);
const han = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;
console.log('han', han(s));
import('./src/content/extension/20c/seats/seat.20c.south-asia.india-colonial-1919.js').then(m => {
  const p = m.EXT20_SEAT;
  console.log('seat', han(JSON.stringify(p.seat)), 'dossier', han(JSON.stringify(p.dossier)));
  for (const [k, v] of Object.entries(p.objects)) console.log(k, han(JSON.stringify(v)), Array.isArray(v) ? v.map(x => han(JSON.stringify(x))).join(',') : '');
});
