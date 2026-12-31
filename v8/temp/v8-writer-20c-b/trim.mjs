import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.east-asia-core.china-republic-1911.js';
let s = readFileSync(f, 'utf8');
const before = s;
const rules = [
  [/（条件性[^）]*）/g, ''],
  [/（后续\/条件性）/g, '（后续）'],
  [/（简略；可切具体）/g, ''],
  [/；简略可切具体/g, ''],
  [/；非“[^”]*”/g, ''],
  [/；评价争议/g, ''],
  [/；多行动者\/代价\/争议并写/g, ''],
  [/；条件性；/g, '；'],
  [/；条件性。/g, '。'],
  [/；条件性，/g, '，'],
  [/（条件性）/g, ''],
];
for (const [re, rep] of rules) s = s.replace(re, rep);
writeFileSync(f, s);
const han = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;
console.log('han before', han(before), 'after', han(s));
