const fs = require('fs');
const f = 'temp/w9/compress.cjs';
let s = fs.readFileSync(f, 'utf8');
// 1) condense signature + first count based on key
s = s.replace('function condense(s, K) {', 'function condense(s, K, key) {');
s = s.replace("    let out = parts.slice(0, K.first).join('。');", "    const nf = (key && K.firstKey) ? K.firstKey : K.first;\n    let out = parts.slice(0, nf).join('。');");
// 2) compressWalk: compute key before condense and pass it
s = s.replace("    let out = condense(v, K);\n    if (K.cutOther && han(out) > K.cutOther) {\n      const key = KEY_RE.test(pth);", "    const key = KEY_RE.test(pth);\n    let out = condense(v, K, key);\n    if (K.cutOther && han(out) > K.cutOther) {");
// 3) knob
s = s.replace("first: +(process.argv.find((a) => a.startsWith('--first=')) || '').split('=')[1] || 0,", "first: +(process.argv.find((a) => a.startsWith('--first=')) || '').split('=')[1] || 0, firstKey: +(process.argv.find((a) => a.startsWith('--firstKey=')) || '').split('=')[1] || 0,");
fs.writeFileSync(f, s, 'utf8');
console.log('patched', s.includes('condense(s, K, key)'), s.includes('firstKey:'));
