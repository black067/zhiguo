import { pathToFileURL } from 'node:url';
const f = process.argv[2];
const mod = await import(pathToFileURL(f).href);
const pack = mod.SEAT_PACK || mod.EXT20_SEAT || mod.default || Object.values(mod)[0];
const out = { seat: pack.seat, dossier: pack.dossier };
console.log(JSON.stringify(out, null, 1));
