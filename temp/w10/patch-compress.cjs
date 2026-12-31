const fs = require('fs');
const f = 'temp/w9/compress.cjs';
let s = fs.readFileSync(f, 'utf8');
s = s.replace('function limitTo(s, cap) {', 'function limitTo(s, cap, allowList) {');
s = s.replace("    if ('，；：'.includes(ch)) cut = i;", "    if ((allowList ? '，；：、' : '，；：').includes(ch)) cut = i;");
s = s.replace("      if (h > cap && '，；：'.includes(ch)) { fallback = i; break; }", "      if (h > cap && (allowList ? '，；：、' : '，；：').includes(ch)) { fallback = i; break; }");
s = s.replace("      const cap = KEY_RE.test(pth) ? (K.cutKey || K.cutOther) : K.cutOther;\n      out = limitTo(out, cap);", "      const key = KEY_RE.test(pth);\n      const cap = key ? (K.cutKey || K.cutOther) : K.cutOther;\n      out = limitTo(out, cap, !key);");
fs.writeFileSync(f, s, 'utf8');
console.log('patched', s.includes('allowList) {'), s.includes('!key'));
