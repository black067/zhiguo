import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const f = process.argv[2];
const mod = await import(pathToFileURL(f).href);
const pack = mod.SEAT_PACK || mod.EXT20_SEAT || mod.default || Object.values(mod)[0];
const o = pack.objects || {};
console.log(Object.keys(o).map(k => `${k}:${Array.isArray(o[k]) ? o[k].length : typeof o[k]}`).join('  '));
for (const k of process.argv.slice(3)) {
  let v = o[k];
  if (v === undefined) { console.log('MISSING', k); continue; }
  if (k === 'registers' && !Array.isArray(v)) v = { value: v };
  writeFileSync(`temp/v8-writer-20c-b/${k}.json`, JSON.stringify(Array.isArray(v) ? v.slice(0, 3) : v, null, 1));
}
