import { readFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.east-asia-core.china-republic-1911.js';
const s = readFileSync(f, 'utf8');
const re = /'([^'\n]{40,})'/g; let m; const arr=[];
while ((m = re.exec(s))) { const t=m[1]; const h=(t.match(/[\u4e00-\u9fff]/g)||[]).length; if (h>=50) arr.push({h, i:m.index, t}); }
arr.sort((a,b)=>b.h-a.h);
console.log('count',arr.length,'totalHan',arr.reduce((x,y)=>x+y.h,0));
for (const x of arr.slice(0,22)) console.log(x.h, '|', x.t.slice(0,36));
