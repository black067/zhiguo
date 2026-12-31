const path = require('path');
const { pathToFileURL } = require('url');
const root = path.resolve('v8/src');
(async () => {
  const core = await import(pathToFileURL(path.join(root, 'core/index.js')).href);
  const L = await import(pathToFileURL(path.join(root, 'content/extension/20c/loader.js')).href);
  const seats = [
    ['seat.20c.east-asia-core.japan-1945', 1945, 'policy.20c.japan.land-reform'],
    ['seat.20c.south-asia.india-1947', 1947, 'policy.20c.india.refugee-rehabilitation'],
    ['seat.20c.east-asia-core.prc-1949', 1949, 'policy.20c.prc.land-reform'],
    ['seat.20c.europe-mediterranean.german-empire-1914', 1914, 'policy.20c.german.kriegsanleihe'],
    ['seat.20c.sub-saharan-africa.ghana-1957', 1957, 'policy.20c.ghana.public-works'],
    ['seat.20c.north-america.usa-1933', 1933, 'policy.20c.usa.federal-relief'],
  ];
  for (const [id, year, pick] of seats) {
    const mod = await import(pathToFileURL(path.join(root, 'content/extension/20c/seats/' + id + '.js')).href);
    const defs = mod.EXT20_SEAT.objects;
    const lr = await L.loadExtensionSeatContent(id, year);
    const s = await core.createGameAsync({ seatId: id, entryYear: year, centuryExtension: true, content: lr.bundle, seed: 1 });
    const res = core.takePolicyProposal(s, { templateRef: pick });
    console.log('##', id.split('.').pop(), 'take', res.status, res.clauseId);
    let done = false;
    for (let y = 0; y < 10 && !done; y++) {
      core.advanceYear(s);
      const ln = core.listNodes(s, { status: 'pending' });
      for (const nd of (ln.nodes || [])) {
        const nid = nd.nodeId;
        const def = (defs.nodes || []).find((d) => nid.indexOf(d.id) >= 0);
        console.log('  node pending', nid, 'triggered', nd.triggeredYear, 'steps', (def.steps || []).length);
        let nidCur = nid;
        for (let k = 0; k < (def.steps || []).length; k++) {
          const opt = def.steps[k].options[0];
          const r = core.advanceNodeStep(s, { nodeId: nidCur, optionId: opt.id });
          console.log('   step', k + 1, opt.id, 'ok', r.ok, 'status', r.status, 'errs', JSON.stringify(r.errors || []).length, 'stepIndex', r.stepIndex);
        }
        const all = core.listNodes(s, { status: 'all' });
        console.log('   node', (all.nodes || []).map((x) => x.nodeId + ':' + x.status).join(','));
      }
      const ws = core.listEventWindows(s, { status: 'pending' });
      for (const w of (ws.windows || [])) {
        const evId = w.eventDefId || w.eventId;
        const edef = (defs.events || []).find((d) => evId === d.id || (w.eventId || '').indexOf(d.id) >= 0 || evId.indexOf(d.id) >= 0);
        const opt = (edef && edef.options && edef.options[0]) || { id: (w.options && w.options[0] && (w.options[0].optionId || w.options[0].id)) };
        const r = core.resolveEventWindow(s, { windowId: w.windowId, optionId: opt.id });
        console.log('  event', evId, 'year', s.currentYear, 'opt', opt.id, 'ok', r.ok, 'status', r.status, 'errs', JSON.stringify(r.errors || []).length, 'effects', (r.effects || []).length || (r.outcomes || []).length);
      }
      const na = core.listNodes(s, { status: 'all' }); const ea = core.listEventWindows(s, { status: 'all' });
      const pendN = core.listNodes(s, { status: 'pending' }).count; const pendE = core.listEventWindows(s, { status: 'pending' }).count;
      if (na.count > 0 && ea.count > 0) done = true;
      if ((defs.nodes || []).length === 0 && (defs.events || []).length === 0) done = true;
      if (y >= 9) console.log('  end-of-loop pendingN', pendN, 'pendingE', pendE);
    }
    const na = core.listNodes(s, { status: 'all' }); const ea = core.listEventWindows(s, { status: 'all' });
    console.log('  final', JSON.stringify({ year: s.currentYear, nodes: (na.nodes || []).map((x) => x.nodeId + ':' + x.status), events: (ea.windows || []).map((x) => (x.eventDefId || x.eventId) + ':' + x.status), invalid: (s.log || []).filter((e) => e.kind === 'event_effect_invalid').length }));
    const raw = core.serializeGame(s); const s2 = core.deserializeGame(raw);
    console.log('  roundtrip', { year: s2.currentYear, evDefs: Object.keys(s2.eventDefs || {}).length, nodeDefs: Object.keys(s2.nodeDefs || {}).length });
  }
})().catch((e) => { console.log('ERR', e && e.stack ? e.stack.slice(0, 800) : e); process.exit(1); });
