const path = require('path');
const { pathToFileURL } = require('url');
(async () => {
  const m = await import(pathToFileURL(path.resolve(process.argv[2])).href);
  const p = m.EXT20_SEAT || Object.values(m)[0];
  const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
  const out = [];
  function walk(v, pth) {
    if (typeof v === 'string') out.push([han(v), pth, v]);
    else if (Array.isArray(v)) v.forEach((x) => walk(x, pth + '[]'));
    else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], pth ? pth + '.' + k : k);
  }
  walk(p, '');
  out.sort((a, b) => b[0] - a[0]);
  for (const [h, pth, s] of out.slice(0, 14)) console.log('[' + h + '] ' + pth + ' :: ' + s.slice(0, 230));
  console.log('--- samples by field ---');
  for (const pth of ['seat.entry_card.promise', 'objects.actors[0].posture', 'objects.actors[0].demands', 'objects.currents[0].gloss', 'objects.programs[0].diagnosis', 'dossier.must_not_collapse', 'objects.nodes[0].steps[0].options[0].H.text_explicit', 'objects.nodes[0].steps[0].prompt', 'objects.policyTemplates[0].clauses', 'objects.outcomes[0].text_explicit']) {
    const found = out.find((x) => x[1] === pth);
    console.log('##', pth, found ? '(' + found[0] + ') ' + found[2].slice(0, 240) : 'NOTFOUND');
  }
})().catch((e) => console.log('ERR', e && e.stack ? e.stack.slice(0, 400) : e));
