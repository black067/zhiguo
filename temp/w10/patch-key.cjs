const fs = require('fs');
const f = 'temp/w9/compress.cjs';
let s = fs.readFileSync(f, 'utf8');
const old = 'goalClusters\\.statement|';
const neu = 'goalClusters\\.(statement|criteria)|programs\\.(emic_name|gloss|diagnosis|goals|claims)|';
if (s.includes(old)) { s = s.replace(old, neu); fs.writeFileSync(f, s, 'utf8'); console.log('patched KEY_RE'); } else console.log('KEY_RE pattern not found');
