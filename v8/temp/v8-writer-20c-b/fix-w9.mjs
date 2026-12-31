import { readFileSync, writeFileSync } from 'node:fs';
const DIR = 'src/content/extension/20c/seats/';
const FILES = {
  'reform': 'seat.20c.east-asia-core.china-reform-1978.js',
  '1911': 'seat.20c.east-asia-core.china-republic-1911.js',
  'india': 'seat.20c.south-asia.india-colonial-1919.js',
  'drv': 'seat.20c.southeast-asia.drv-1954.js',
  'nga': 'seat.20c.sub-saharan-africa.nigeria-1960.js',
};
const src1978 = [
  { label: '《三中全会以来重要文献选编》（北京：人民出版社，1982）', short: '三中全会以来重要文献选编', type: 'primary', note: '三中全会/实事求是/农业/开放—文献。' },
  { label: '《邓小平文选》第二卷（北京：人民出版社，1994）', short: '邓小平文选', type: 'primary', note: '改革/开放/中央/地方—文献。' },
  { label: '《实践是检验真理的唯一标准》（《光明日报》1978.5.11）', short: '《实践是检验真理的唯一标准》', type: 'primary', note: '真理标准讨论/思想解放—报刊文献。' },
  { label: '《中共中央关于加快农业发展若干问题的决定（草案）》（1978.12）', short: '《中共中央关于加快农业发展若干问题的决定（草案）》', type: 'primary', note: '农业/包产到户—文献（1978.12）。' },
  { label: 'Ezra F. Vogel, Deng Xiaoping and the Transformation of China (Cambridge, MA: Harvard University Press, 2011)', short: 'Vogel 2011', type: 'secondary', note: '邓小平/改革/开放/中央/地方；多视角。' },
  { label: 'Barry Naughton, Growing Out of the Plan: Chinese Economic Reform, 1978–1993 (Cambridge: Cambridge University Press, 1995)', short: 'Naughton 1995', type: 'secondary', note: '计划/价格双轨/国企/农业/财政；多视角。' },
  { label: 'Andrew G. Walder, China Under Mao: A Revolution Derailed (Cambridge, MA: Harvard University Press, 2015)', short: 'Walder 2015', type: 'secondary', note: '1949—76/文革后/农村—研究。' },
  { label: 'Gail Hershatter, The Gender of Memory (Berkeley: University of California Press, 2011)', short: 'Hershatter 2011', type: 'secondary', note: '农村妇女/记忆/性别—研究。' },
];
const src1911 = [
  { label: '《孙中山全集》（北京：中华书局，1981—1986）', short: '孙中山全集', type: 'primary', note: '共和/党人/临时政府—文献。' },
  { label: '《临时政府公报》（1912，后续文献）', short: '《临时政府公报》', type: 'primary', note: '临时政府/共和—文献（1912 后续）。' },
  { label: '《宣统政纪》/清廷档案', short: '清廷档案', type: 'primary', note: '清廷/立宪/赔款—档案。' },
  { label: '《辛丑条约》（1901）', short: '《辛丑条约》', type: 'primary', note: '赔款/列强—条约文献。' },
  { label: 'Mary Clabaugh Wright, ed., China in Revolution: The First Phase, 1900–1913 (New Haven: Yale University Press, 1968)', short: 'Wright 1968', type: 'secondary', note: '清末民初/同盟会/立宪派/新军；多视角。' },
  { label: '金冲及、胡绳武《辛亥革命史稿》1—4卷（上海：上海人民出版社，1980—1991）', short: '金冲及/胡绳武 1980', type: 'secondary', note: '武昌起义/各省独立/南北议和；多视角。' },
  { label: 'Pamela Kyle Crossley, The Wobbling Pivot: China since 1800 (Malden, MA: Wiley-Blackwell, 2010)', short: 'Crossley 2010', type: 'secondary', note: '晚清/共和/民族/列强；多视角。' },
  { label: 'Jonathan D. Spence, The Search for Modern China (New York: W. W. Norton, 1990)', short: 'Spence 1990', type: 'secondary', note: '晚清/共和/民族/立宪；多视角。' },
];
const srcIndia = [
  { label: 'Report of the Committee on the Rowlatt Bills (1919); Report of the Disorders Inquiry Committee (Hunter Committee, 1920); Indian National Congress / All-India Muslim League records', short: 'Rowlatt/Hunter 1920', type: 'primary', note: '罗拉特法/阿姆利则/亨特调查—一手文献；殖民官方/各方立场。' },
  { label: 'Government of India Act 1919 (United Kingdom Parliament)', short: 'Government of India Act 1919', type: 'primary', note: '1919 政府法/双头政制/省议会—一手文献。' },
  { label: 'Bipan Chandra et al., India’s Struggle for Independence, 1857–1947 (New Delhi: Penguin, 1988)', short: 'Chandra 1988', type: 'secondary', note: '民族运动/不合作/基拉法特/国大党；多视角。' },
  { label: 'Judith M. Brown, Gandhi: Prisoner of Hope (New Haven: Yale University Press, 1989)', short: 'Brown 1989', type: 'secondary', note: '甘地/不合作/非暴力/群众。' },
  { label: 'Ramachandra Guha, Gandhi: The Years That Changed the World (New York: Knopf, 2018)', short: 'Guha 2018', type: 'secondary', note: '甘地/不合作/非暴力/群众（后期研究）。' },
  { label: 'Sumit Sarkar, Modern India: 1885–1947 (Delhi: Macmillan, 1983)', short: 'Sarkar 1983', type: 'secondary', note: '殖民/民族/达利特/农民/土邦；多视角。' },
  { label: 'Gail Omvedt, Dalits and the Democratic Revolution (New Delhi: Sage, 1994)', short: 'Omvedt 1994', type: 'secondary', note: '达利特/农民/土邦；多视角。' },
];
const report = [];
for (const [key, fn] of Object.entries(FILES)) {
  const f = DIR + fn;
  const raw = readFileSync(f, 'utf8');
  const head = raw.split('export const EXT20_SEAT')[0];
  const p = JSON.parse(raw.match(/export const EXT20_SEAT = ([\s\S]*);\nexport default EXT20_SEAT;/)[1]);
  let fixed = 0;
  for (const c of p.objects.currents) {
    if (typeof c.gloss === 'string' && c.gloss.startsWith('undefined')) { c.gloss = (c.local_name || c.id) + '；入场即具。'; fixed++; }
  }
  for (const g of p.objects.programs) {
    if (typeof g.gloss === 'string' && g.gloss.startsWith('undefined')) { g.gloss = (g.emic_name || g.program_id) + '；条件性。'; fixed++; }
    if (typeof g.diagnosis === 'string' && g.diagnosis.startsWith('undefined')) { g.diagnosis = (g.emic_name || g.program_id) + '：多行动者/条件性/代价/争议。'; fixed++; }
  }
  const before = p.dossier.sources.length;
  if (key === 'reform') p.dossier.sources = src1978;
  if (key === '1911') p.dossier.sources = src1911;
  if (key === 'india') p.dossier.sources = srcIndia;
  // recursive scan for remaining 'undefined'/'NaN'/'[object Object]' in values
  const bad = [];
  const walk = (v, path) => {
    if (typeof v === 'string') { if (v.includes('undefined') || v.includes('NaN') || v.includes('[object Object]')) bad.push(path + ' => ' + v.slice(0, 50)); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, path + '[' + i + ']'));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path + '.' + k);
  };
  walk(p, '$');
  writeFileSync(f, head + 'export const EXT20_SEAT = ' + JSON.stringify(p, null, 1) + ';\nexport default EXT20_SEAT;\n');
  report.push({ key, fixed, sourcesBefore: before, sourcesAfter: p.dossier.sources.length, bad });
}
console.log(JSON.stringify(report, null, 1));
