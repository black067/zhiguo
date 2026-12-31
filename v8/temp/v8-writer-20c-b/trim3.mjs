import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.east-asia-core.china-republic-1911.js';
let s = readFileSync(f, 'utf8');
const before = (s.match(/[\u4e00-\u9fff]/g) || []).length;
// remove two actor objects
for (const slug of ['foreign-powers', 'women']) {
  const re = new RegExp("\\n      \\{\\n        id: 'actor\\.20c\\.china1911\\." + slug + "',[\\s\\S]*?\\n      \\},", 'g');
  s = s.replace(re, '');
}
s = s.replace(/, 'actor\.20c\.china1911\.foreign-powers', 'actor\.20c\.china1911\.women'/g, '');
s = s.replace(/, 'actor\.20c\.china1911\.foreign-powers'/g, '');
s = s.replace(/, 'actor\.20c\.china1911\.women'/g, '');
s = s.replace(/'actor\.20c\.china1911\.foreign-powers', /g, '');
s = s.replace(/'actor\.20c\.china1911\.women', /g, '');
// remove fact.finance line
s = s.replace(/\n      \{ id: 'fact\.20c\.china1911\.finance'[^\n]*\n/, '\n');
// dossier trims: remove selected single-quoted list items
const dropLine = (needle) => { s = s.replace(new RegExp("\\n      '" + needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "[^\\n]*'[,]?", 'g'), ''); };
// must_not_collapse: drop 2 items (containing '立宪派/士绅/商会/满人' and '列强/银行团/海关/赔款/借款/承认写成')
s = s.replace(/\n      '不能把立宪派\/士绅\/商会\/满人[^\n]*/, '');
s = s.replace(/\n      '不能把列强\/银行团\/海关\/赔款\/借款\/承认写成[^\n]*/, '');
// key_debates: drop 2
s = s.replace(/\n      '袁世凯\/北洋\/清廷\/立宪派[^\n]*/, '');
s = s.replace(/\n      '列强\/银行团\/海关\/赔款\/借款\/承认\/租界[^\n]*/, '');
// sensitivity: drop 2
s = s.replace(/\n      '会党\/士兵\/农民\/妇女\/少数民族\/满人：不写[^\n]*/, '');
s = s.replace(/\n      '1911 时点：不把[^\n]*/, '');
// avoid_list: drop 2
s = s.replace(/\n      '列强＝西方恩赐[^\n]*/, '');
s = s.replace(/\n      '会党\/士兵\/农民\/妇女\/少数民族＝愚昧[^\n]*/, '');
// seat undercurrents: drop 2
s = s.replace(/\n        '共和\/独立—同盟会\/党人[^\n]*/, '');
s = s.replace(/\n        '列强\/银行团\/海关\/赔款\/借款\/承认（条件性）；农民[^\n]*/, '');
// seat paths: drop 2
s = s.replace(/\n        '立宪派\/士绅\/商会—保路\/自治\/议会；列强[^\n]*/, '');
s = s.replace(/\n        '共和不必然\/不单向[^\n]*/, '');
s = s.replace(/；；+/g, '；').replace(/；。/g, '。').replace(/，；/g, '；').replace(/；，/g, '，').replace(/,,/g, ',').replace(/\[, /g, '[');
writeFileSync(f, s);
const han = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;
console.log('han before', before, 'after', han(s));
