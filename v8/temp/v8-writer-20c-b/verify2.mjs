import * as core from '../../src/core/index.js';
import { loadExtensionSeatContent } from '../../src/content/extension/20c/loader.js';
const out = (label, val) => console.log(label, JSON.stringify(val));

async function runDrv() {
  const sid = 'seat.20c.southeast-asia.drv-1954';
  const r = await loadExtensionSeatContent(sid, 1954);
  out('DRV load', { ok: r.ok, E: r.errors.length, W: r.warnings.length, entry: r.entryPeriod, elig: r.entryPolicy?.eligible || [] });
  core.disableRules();
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1954, centuryExtension: true, seed: 1, content: r.bundle });
  out('DRV state', { ext: s.extension, cent: s.centuryExtension, entry: s.entryPeriod, terminal: s.world.terminalYear, band: s.time.bandId, rules: s.rules?.enabled, cur: Object.values(s.currents).filter(x => x.status === 'active').length, nodes: Object.keys(s.nodeDefs || {}), events: Object.keys(s.eventDefs || {}) });
  out('DRV avail', core.listAvailablePolicyProposals(s).map(p => p.templateRef || p.templateId || p.id));
  const take = core.takePolicyProposal(s, { templateRef: 'policy.20c.drv1954.land-reform' });
  out('DRV take', { ok: take.ok, status: take.status, clauseId: take.clauseId });
  core.advanceYear(s);
  const ex = (s.tickLog || []).filter(t => t.kind === 'execution').flatMap(t => t.records || []).filter(x => x.targetId === take.clauseId);
  out('DRV exec 1955', { year: s.currentYear, recs: ex.map(x => ({ status: x.status, targetId: x.targetId, flows: x.flows })) });
  const w = core.listEventWindows(s).windows;
  out('DRV windows 1955', w.map(x => ({ id: x.windowId, opts: (x.options || []).map(o => o.id || o) })));
  if (w[0]) { const rr = core.resolveEventWindow(s, { windowId: w[0].windowId, optionId: 'implement-geneva' }); out('DRV resolve', { ok: rr.ok, status: rr.status }); }
  let g = 0; while (s.currentYear < 1968 && g < 30) { core.advanceYear(s); g++; }
  const nv = core.listNodes(s, { status: 'all' }).nodes;
  out('DRV nodes 1968', { year: s.currentYear, nodes: nv.map(n => ({ nodeId: n.nodeId, def: n.nodeDefId, status: n.status })) });
  const steps = [];
  for (let i = 0; i < 3; i++) {
    const view = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeDefId === 'node.20c.1968');
    if (!view || !view.currentStep) { steps.push({ i, noStep: true, status: view?.status }); break; }
    const opt = (view.currentStep.options || []).find(o => o.available !== false) || view.currentStep.options[0];
    const res = core.advanceNodeStep(s, { nodeId: view.nodeId, optionId: opt.id });
    steps.push({ i, opt: opt.id, ok: res.ok, status: res.status, errors: res.errors });
  }
  const fin = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeDefId === 'node.20c.1968');
  out('DRV node final', { steps, status: fin?.status, stepIndex: fin?.stepIndex, errors: fin?.errors || [] });
  const j = core.serializeGame(s); const b = core.loadGame(j); core.enableRules(b);
  out('DRV saveLoad', { equal: core.serializeGame(b) === j, node: core.listNodes(b, { status: 'all' }).nodes[0]?.status });
  let gg = 0; while (b.currentYear < 2000 && gg < 60) { core.advanceYear(b); gg++; }
  out('DRV to2000', { year: b.currentYear, status: b.status, ended: b.ended?.reason, auto: b.ending?.auto || false });
}

async function runIndia() {
  const sid = 'seat.20c.south-asia.india-colonial-1919';
  const r = await loadExtensionSeatContent(sid, 1919);
  out('IND load', { ok: r.ok, E: r.errors.length, W: r.warnings.length, elig: r.entryPolicy?.eligible || [], han: r.hanCount });
  core.disableRules();
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1919, centuryExtension: true, seed: 1, content: r.bundle });
  out('IND avail', core.listAvailablePolicyProposals(s).map(p => p.templateRef || p.templateId || p.id));
  const take = core.takePolicyProposal(s, { templateRef: 'policy.20c.india1919.noncooperation' });
  core.advanceYear(s);
  const ex = (s.tickLog || []).filter(t => t.kind === 'execution').flatMap(t => t.records || []).filter(x => x.targetId === take.clauseId);
  out('IND exec 1920', { ok: take.ok, status: take.status, clauseId: take.clauseId, recs: ex.map(x => ({ status: x.status, flows: x.flows })) });
  let g = 0; while (s.currentYear < 1948 && g < 40) { core.advanceYear(s); g++; }
  const nv = core.listNodes(s, { status: 'all' }).nodes;
  out('IND nodes 1948', { year: s.currentYear, nodes: nv.map(n => ({ nodeId: n.nodeId, def: n.nodeDefId, status: n.status })) });
  const steps = [];
  for (let i = 0; i < 3; i++) {
    const view = core.listNodes(s, { status: 'all' }).nodes[0];
    if (!view || !view.currentStep) { steps.push({ i, noStep: true, status: view?.status }); break; }
    const opt = (view.currentStep.options || []).find(o => o.available !== false) || view.currentStep.options[0];
    const res = core.advanceNodeStep(s, { nodeId: view.nodeId, optionId: opt.id });
    steps.push({ i, opt: opt.id, ok: res.ok, status: res.status, errors: res.errors });
  }
  const fin = core.listNodes(s, { status: 'all' }).nodes[0];
  out('IND node final', { steps, status: fin?.status, stepIndex: fin?.stepIndex });
  const j = core.serializeGame(s); const b = core.loadGame(j); core.enableRules(b);
  out('IND saveLoad', core.serializeGame(b) === j);
}

async function runNga() {
  const sid = 'seat.20c.sub-saharan-africa.nigeria-1960';
  const r = await loadExtensionSeatContent(sid, 1960);
  out('NGA load', { ok: r.ok, E: r.errors.length, W: r.warnings.length, entry: r.entryPeriod, elig: r.entryPolicy?.eligible || [] });
  core.disableRules();
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1960, centuryExtension: true, seed: 1, content: r.bundle });
  out('NGA state', { ext: s.extension, entry: s.entryPeriod, terminal: s.world.terminalYear, band: s.time.bandId, rules: s.rules?.enabled, cur: Object.values(s.currents).filter(x => x.status === 'active').length, nodes: Object.keys(s.nodeDefs || {}), events: Object.keys(s.eventDefs || {}), fc: Object.keys(s.failureConditions || {}) });
  const lf0 = core.listFailureConditions(s);
  out('NGA fc entry', lf0.conditions.map(c => ({ id: c.id, wouldTrigger: c.wouldTrigger })));
  out('NGA avail', core.listAvailablePolicyProposals(s).map(p => p.templateRef || p.templateId || p.id));
  // fresh no-adoption: advance 2 years
  const copy = core.loadGame(core.serializeGame(s)); core.enableRules(copy);
  core.advanceYear(copy); core.advanceYear(copy);
  out('NGA fresh 2y', { year: copy.currentYear, ended: copy.ended?.reason || null, auto: copy.ending?.auto || false, fc: core.listFailureConditions(copy).conditions.map(c => ({ id: c.id, wouldTrigger: c.wouldTrigger })), win: core.listEventWindows(copy).windows.map(w => w.windowId), oil: copy.registers['OZ-08']?.nigeria1960_oil?.value });
  // take oil template
  const take = core.takePolicyProposal(s, { templateRef: 'policy.20c.nigeria1960.oil' });
  out('NGA take', { ok: take.ok, status: take.status, clauseId: take.clauseId });
  const log = [];
  for (let y = 1961; y <= 1974; y++) {
    core.advanceYear(s);
    const wins = core.listEventWindows(s).windows;
    log.push({ year: s.currentYear, oil: s.registers['OZ-08']?.nigeria1960_oil?.value, wins: wins.map(w => w.windowId) });
    if (wins.length) {
      for (const w of wins) {
        const opts = (w.options || []).map(o => o.id || o);
        const rr = core.resolveEventWindow(s, { windowId: w.windowId, optionId: opts[0] });
        out('NGA event resolve', { year: s.currentYear, windowId: w.windowId, opts, ok: rr.ok, status: rr.status });
      }
    }
  }
  out('NGA timeline', log.filter(x => x.wins.length || x.year <= 1965 || x.year >= 1973));
  out('NGA fc after', core.listFailureConditions(s).conditions.map(c => ({ id: c.id, wouldTrigger: c.wouldTrigger })));
  const nv = core.listNodes(s, { status: 'all' }).nodes;
  out('NGA nodes', nv.map(n => ({ nodeId: n.nodeId, def: n.nodeDefId, status: n.status })));
  const steps = [];
  for (let i = 0; i < 3; i++) {
    const view = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeDefId === 'node.20c.oil-crisis-1973');
    if (!view || !view.currentStep) { steps.push({ i, noStep: true, status: view?.status }); break; }
    const opt = (view.currentStep.options || []).find(o => o.available !== false) || view.currentStep.options[0];
    const res = core.advanceNodeStep(s, { nodeId: view.nodeId, optionId: opt.id });
    steps.push({ i, opt: opt.id, ok: res.ok, status: res.status, errors: res.errors });
  }
  const fin = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeDefId === 'node.20c.oil-crisis-1973');
  out('NGA node final', { steps, status: fin?.status, stepIndex: fin?.stepIndex });
  const j = core.serializeGame(s); const b = core.loadGame(j); core.enableRules(b);
  out('NGA saveLoad', { equal: core.serializeGame(b) === j, node: core.listNodes(b, { status: 'all' }).nodes.find(n => n.nodeDefId === 'node.20c.oil-crisis-1973')?.status });
  let gg = 0; while (b.currentYear < 2000 && gg < 40) { core.advanceYear(b); gg++; }
  out('NGA to2000', { year: b.currentYear, status: b.status, ended: b.ended?.reason, auto: b.ending?.auto || false });
}

await runDrv();
await runIndia();
await runNga();
