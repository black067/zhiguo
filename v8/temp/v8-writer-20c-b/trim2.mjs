import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.east-asia-core.china-republic-1911.js';
let s = readFileSync(f, 'utf8');
const before = s;
const rules = [
  [/；不写“[^”]*”/g, ''],
  [/，不写“[^”]*”/g, ''],
  [/（后续；[^）]*）/g, ''],
  [/（后续\/[^）]*）/g, ''],
  [/（后续）/g, ''],
  [/（简略[^）]*）/g, ''],
  [/（后续条件）/g, ''],
  [/（条件性；[^）]*）/g, ''],
];
for (const [re, rep] of rules) s = s.replace(re, rep);
s = s.replace(/；；+/g, '；').replace(/；。/g, '。').replace(/，；/g, '；').replace(/；，/g, '，');
writeFileSync(f, s);
const han = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;
console.log('han before', han(before), 'after', han(s));
