import * as core from '../../src/core/index.js';
import { loadExtensionSeatContent } from '../../src/content/extension/20c/loader.js';

const cases = [
  { sid: 'seat.20c.east-asia-core.japan-1945', year: 1945, tpl: 'policy.20c.japan.land-reform', node: 'node.20c.ww2-end-1945', event: 'event.20c.japan.labor-legislation-1945', nodeSteps: 2 },
  { sid: 'seat.20c.east-asia-core.prc-1949', year: 1949, tpl: 'policy.20c.prc.land-reform', node: null, event: 'event.20c.prc.founding-1949', nodeSteps: 0 },
  { sid: 'seat.20c.south-asia.india-1947', year: 1947, tpl: 'policy.20c.india.refugee-rehabilitation', node: 'node.20c.partition-1947', event: null, nodeSteps: 3 },
];
for (const c of cases) {
  const r = await loadExtensionSeatContent(c.sid, c.year);
  const out = { seat: c.sid, loadOk: r.ok, status: r.status, entryPeriod: r.entryPeriod, ext: r.extension, elig: (r.entryPolicy?.eligible || []).length, E: r.errors.length, W: r.warnings.length };
  core.disableRules();
  const s = await core.createGameAsync({ seatId: c.sid, entryYear: c.year, centuryExtension: true, seed: 1, content: r.bundle });
  out.state = { extension: s.extension, centuryExtension: s.centuryExtension, entryPeriod: s.entryPeriod, terminalYear: s.world.terminalYear, band: s.time.bandId, rules: s.rules?.enabled, currentsActive: Object.values(s.currents).filter(x => x.status === 'active').length, eventDefs: Object.keys(s.eventDefs || {}).length, nodeDefs: Object.keys(s.nodeDefs || {}).length };
  const avail = core.listAvailablePolicyProposals(s).filter(x => x.hasExecution);
  out.avail = avail.map(x => x.templateRef);
  const take = core.takePolicyProposal(s, { templateRef: c.tpl });
  out.take = { ok: take.ok, status: take.status, clauseId: take.clauseId };
  const before = s.currentYear;
  core.advanceYear(s);
  out.advance = { from: before, to: s.currentYear };
  const clauses = Object.values(s.policies.clauses).filter(x => x.clauseId === take.clauseId || x.id === take.clauseId);
  const clauseId = clauses[0]?.clauseId || take.clauseId;
  const execRecs = [];
  for (const t of s.tickLog) if (t.kind === 'execution') for (const rec of (t.records || [])) if (rec.targetId === clauseId) execRecs.push({ year: t.year, targetId: rec.targetId, status: rec.status, flows: rec.flows });
  out.ownExec = execRecs;
  if (c.node) {
    const ns = core.listNodes(s, { status: 'all' }).nodes;
    out.nodeOpen = ns.map(n => ({ nodeId: n.nodeId, status: n.status, hasStep: !!n.currentStep }));
    let steps = [];
    for (let i = 0; i < c.nodeSteps; i++) {
      const view = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeId === c.node);
      if (!view || !view.currentStep) { steps.push({ i, noStep: true }); break; }
      const opt = view.currentStep.options.find(o => o.available) || view.currentStep.options[0];
      const st = core.advanceNodeStep(s, { nodeId: c.node, optionId: opt?.id });
      steps.push({ i, ok: st.ok, status: st.status, optionId: st.optionId, errors: st.errors || [] });
    }
    const fin = core.listNodes(s, { status: 'all' }).nodes.find(n => n.nodeId === c.node);
    out.nodeSteps = steps; out.nodeFinal = fin ? { status: fin.status, stepIndex: fin.stepIndex } : null;
  }
  if (c.event) {
    const ws = core.listEventWindows(s).windows;
    out.eventWindows = ws.map(w => ({ windowId: w.windowId, eventId: w.eventId, options: (w.options || []).filter(o => o.available).map(o => o.id) }));
    const win = ws.find(w => w.eventId === c.event) || ws[0];
    if (win) {
      const opt = (win.options || []).find(o => o.available);
      const res = core.resolveEventWindow(s, { windowId: win.windowId, optionId: opt?.id });
      out.eventResolve = { ok: res.ok, status: res.status, optionId: res.optionId, errors: res.errors || [] };
    }
  }
  const j = core.serializeGame(s);
  const b = core.loadGame(j);
  core.enableRules(b);
  out.saveLoadEqual = core.serializeGame(b) === j;
  // advance to 2000
  let guard = 0;
  while (b.currentYear < 2000 && guard < 70) { core.advanceYear(b); guard++; }
  out.to2000 = { year: b.currentYear, status: b.status, ended: b.ended?.reason || null, terminalYear: b.world.terminalYear };
  console.log(JSON.stringify(out, null, 1));
}
