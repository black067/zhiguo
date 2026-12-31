const path = require('path');
const { pathToFileURL } = require('url');
const root = path.resolve('v8/src');
(async () => {
  const core = await import(pathToFileURL(path.join(root, 'core/index.js')).href);
  const L = await import(pathToFileURL(path.join(root, 'content/extension/20c/loader.js')).href);
  const seats = [
    ['seat.20c.east-asia-core.japan-1945', 1945, ['policy.20c.japan.land-reform', 'policy.20c.japan.labor-legislation']],
    ['seat.20c.south-asia.india-1947', 1947, ['policy.20c.india.refugee-rehabilitation', 'policy.20c.india.constitutional-secular']],
    ['seat.20c.east-asia-core.prc-1949', 1949, ['policy.20c.prc.land-reform', 'policy.20c.prc.recovery']],
    ['seat.20c.europe-mediterranean.german-empire-1914', 1914, ['policy.20c.german.kriegsanleihe', 'policy.20c.german.sozialversicherung']],
    ['seat.20c.sub-saharan-africa.ghana-1957', 1957, ['policy.20c.ghana.public-works', 'policy.20c.ghana.education-expansion']],
    ['seat.20c.north-america.usa-1933', 1933, ['policy.20c.usa.federal-relief', 'policy.20c.usa.industrial-labor']],
  ];
  for (const [id, year, candidates] of seats) {
    console.log('##', id);
    const lr = await L.loadExtensionSeatContent(id, year);
    console.log(' load', lr.ok, 'bundle', !!lr.bundle, 'errors', (lr.errors || []).length);
    const s = await core.createGameAsync({ seatId: id, entryYear: year, centuryExtension: true, content: lr.bundle, seed: 1 });
    const av = core.listAvailablePolicyProposals(s).map((x) => ({ t: x.templateRef || x.templateId || x.id, hasExec: !!x.hasExecution }));
    console.log(' available', JSON.stringify(av.map((x) => x.t + (x.hasExec ? '' : '(noExec)'))));
    const pick = candidates.find((c) => av.some((x) => x.t === c && x.hasExec)) || (av.find((x) => x.hasExec) || {}).t;
    const res = core.takePolicyProposal(s, { templateRef: pick });
    console.log(' take', pick, res.ok, res.status, res.clauseId);
    for (let i = 0; i < 6; i++) core.advanceYear(s);
    let n = 0, flowSample = null;
    for (const e of (s.tickLog || [])) if (e.kind === 'execution') for (const rr of (e.records || [])) if (rr.targetId === res.clauseId) { n++; if (!flowSample) flowSample = JSON.stringify(rr).slice(0, 150); }
    console.log(' after6y year', s.currentYear, 'ownExec', n, 'goal', JSON.stringify(Object.values(s.goalClusters || {}).flatMap((g) => (g.claims || []).map((x) => x.test_state))), 'ending', !!(s.ending && s.ending.declared));
    // nodes
    if (typeof core.listNodes === 'function') {
      const defs = Object.values(s.nodeDefs || {});
      for (let attempt = 0; attempt < 8; attempt++) {
        const ln = core.listNodes(s, { status: 'pending' });
        const nodes = (ln && ln.nodes) || [];
        if (nodes.length) {
          for (const nd of nodes) {
            let nid = nd.nodeId; let inf = await import(pathToFileURL(path.join(root, 'content/extension/20c/seats/' + id + '.js')).href); let def = (inf.EXT20_SEAT.objects.nodes || []).find((d) => nid.indexOf(d.id) >= 0) || defs.find((d) => nid.indexOf(d.id) >= 0);
            const steps = def ? def.steps : [];
            for (let k = 0; k < steps.length; k++) {
              const opt = (steps[k].options || [])[0] || {};
              const r = core.advanceNodeStep(s, { nodeId: nid, optionId: opt.id });
              console.log('  node step', k + 1, opt.id, 'ok', r.ok, 'status', r.status, 'errs', JSON.stringify(r.errors || []).slice(0, 80));
              if (r.status === 'resolved' || !r.ok) break;
            }
            const all = core.listNodes(s, { status: 'all' });
            console.log('  node final', JSON.stringify(((all && all.nodes) || []).map((x) => x.nodeId + ':' + x.status)).slice(0, 100));
          }
        }
        // events
        if (typeof core.listEventWindows === 'function') {
          const ws = core.listEventWindows(s, { status: 'pending' });
          if (ws.count) {
            for (const w of ws.windows) {
              const optId = w.options && w.options[0] ? (w.options[0].optionId || w.options[0].id) : null;
              const evr = core.resolveEventWindow(s, { windowId: w.windowId, optionId: optId });
              console.log('  event', (w.eventDefId || w.eventId), 'opt', optId, 'ok', evr.ok, 'status', evr.status, 'errs', JSON.stringify(evr.errors || []).slice(0, 80));
            }
          }
        }
        if ((!core.listNodes || core.listNodes(s, { status: 'pending' }).count === 0) && (!core.listEventWindows || core.listEventWindows(s, { status: 'pending' }).count === 0) && attempt > 0) break;
        core.advanceYear(s);
      }
      const nodeAll = core.listNodes ? core.listNodes(s, { status: 'all' }) : { count: 0, nodes: [] };
      const evAll = core.listEventWindows ? core.listEventWindows(s, { status: 'all' }) : { count: 0, windows: [] };
      console.log(' samples year', s.currentYear, 'nodes', JSON.stringify((nodeAll.nodes || []).map((x) => x.nodeId + ':' + x.status)), 'events', JSON.stringify((evAll.windows || []).map((x) => (x.eventDefId || x.eventId) + ':' + x.status)), 'invalid', (s.log || []).filter((e) => e.kind === 'event_effect_invalid').length);
    }
    const raw = core.serializeGame(s); const s2 = core.deserializeGame(raw);
    console.log(' roundtrip year', s2.currentYear, 'eventDefs', Object.keys(s2.eventDefs || {}).length, 'nodeDefs', Object.keys(s2.nodeDefs || {}).length);
  }
})().catch((e) => { console.log('ERR', e && e.stack ? e.stack.slice(0, 900) : e); process.exit(1); });
