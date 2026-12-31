import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const f = process.argv[2]; const keys = process.argv.slice(3);
const mod = await import(pathToFileURL(f).href);
const pack = mod.SEAT_PACK || mod.EXT20_SEAT || mod.default || Object.values(mod)[0];
const o = pack.objects;
for (const k of keys) {
  const v = o[k];
  writeFileSync(`temp/v8-writer-20c-b/${k}.json`, JSON.stringify(v, null, 1));
  console.log(k, Array.isArray(v) ? v.length : typeof v, Array.isArray(v) ? v.map(x=>x.id||x.program_id||x.fact_key||'').join(', ') : Object.keys(v||{}).join(', '));
}
