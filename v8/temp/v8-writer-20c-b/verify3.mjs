import * as core from '../../src/core/index.js';
import { loadExtensionSeatContent } from '../../src/content/extension/20c/loader.js';
const out = (label, val) => console.log(label, JSON.stringify(val));
async function one(sid, year, tpl, eventId) {
  const r = await loadExtensionSeatContent(sid, year);
  out(sid.split('.').pop() + ' load', { ok: r.ok, E: r.errors.length, W: r.warnings.length, entry: r.entryPeriod, han: r.hanCount, elig: r.entryPolicy?.eligible || [] });
  core.disableRules();
  const s = await core.createGameAsync({ seatId: sid, entryYear: year, centuryExtension: true, seed: 1, content: r.bundle });
  out(sid.split('.').pop() + ' state', { ext: s.extension, cent: s.centuryExtension, entry: s.entryPeriod, terminal: s.world.terminalYear, band: s.time.bandId, rules: s.rules?.enabled, cur: Object.values(s.currents).filter(x => x.status === 'active').length });
  // fresh no-adoption 2y
  const c0 = core.loadGame(core.serializeGame(s)); core.enableRules(c0);
  core.advanceYear(c0); core.advanceYear(c0);
  out(sid.split('.').pop() + ' fresh2y', { year: c0.currentYear, ended: c0.ended?.reason || null, auto: c0.ending?.auto || false, wins: core.listEventWindows(c0).windows.map(w => w.windowId) });
  out(sid.split('.').pop() + ' avail', core.listAvailablePolicyProposals(s).map(p => p.templateRef || p.templateId || p.id));
  const take = core.takePolicyProposal(s, { templateRef: tpl });
  out(sid.split('.').pop() + ' take', { ok: take.ok, status: take.status, clauseId: take.clauseId });
  core.advanceYear(s);
  const ex = (s.tickLog || []).filter(t => t.kind === 'execution').flatMap(t => t.records || []).filter(x => x.targetId === take.clauseId);
  out(sid.split('.').pop() + ' exec', { year: s.currentYear, fulfilled: ex.filter(x => x.status === 'fulfilled').length, statuses: ex.map(x => x.status), flows: ex.flatMap(x => (x.flows || []).map(f => ({ register: f.register, op: f.op, value: f.value }))) });
  let wins = core.listEventWindows(s).windows;
  const resolved = [];
  if (wins.length) {
    for (const w of wins) {
      const opt = (w.options || [])[0];
      const rr = core.resolveEventWindow(s, { windowId: w.windowId, optionId: opt.id || opt });
      resolved.push({ windowId: w.windowId, eventId: w.eventId, option: opt.id || opt, ok: rr.ok, status: rr.status });
    }
  }
  out(sid.split('.').pop() + ' events', resolved);
  core.advanceYear(s);
  out(sid.split('.').pop() + ' after', { year: s.currentYear, pendingWins: core.listEventWindows(s).windows.length, errors: (s.tickLog || []).flatMap(t => t.errors || []).length });
  const j = core.serializeGame(s); const b = core.loadGame(j); core.enableRules(b);
  out(sid.split('.').pop() + ' saveLoad', core.serializeGame(b) === j);
  let gg = 0; while (b.currentYear < 2000 && gg < 40) { core.advanceYear(b); gg++; }
  out(sid.split('.').pop() + ' to2000', { year: b.currentYear, status: b.status, ended: b.ended?.reason, auto: b.ending?.auto || false });
}
await one('seat.20c.east-asia-core.china-republic-1911', 1911, 'policy.20c.china1911.republic', 'event.20c.china1911.republic-1911');
await one('seat.20c.east-asia-core.china-reform-1978', 1978, 'policy.20c.china1978.household-contract', 'event.20c.china1978.third-plenum');
