import * as core from '../../v8/src/core/index.js';
import { loadExtensionSeatContent, validateExtensionSeat } from '../../v8/src/content/extension/20c/loader.js';
import fs from 'node:fs';
import path from 'node:path';
const seats = [
  ['seat.20c.mesoamerica.cuba-1959', 1959],
  ['seat.20c.andes-south-america.brazil-1964', 1964],
  ['seat.20c.west-asia-north-africa.egypt-1952', 1952],
  ['seat.20c.west-asia-north-africa.iran-1979', 1979],
];
const report = {};
const fails = [];
const chk = (cond, msg) => { if (!cond) fails.push(msg); };
for (const [id, year] of seats) {
  core.disableRules(); core.resetTickHooks(); core.resetExtensions(); core.setContentLoader(null);
  const r = await loadExtensionSeatContent(id, year);
  chk(r.ok, `${id} load ok`);
  const s = await core.createGameAsync({ seatId: id, entryYear: year, centuryExtension: true, seed: 1, content: r.bundle });
  chk(s.extension === '20c', `${id} extension 20c`);
  chk(s.entryPeriod === `X${year}`, `${id} entryPeriod X${year} got ${s.entryPeriod}`);
  chk(s.world.terminalYear === 2000, `${id} terminal 2000`);
  chk(s.rules?.enabled === true, `${id} rules enabled`);
  chk(s.bands.some((b) => b.id === 'EXT20'), `${id} band EXT20`);
  const avail = core.listAvailablePolicyProposals(s);
  const elig = r.entryPolicy.eligible;
  const pick = avail.find((a) => a.hasExecution && elig.includes(a.templateRef));
  chk(!!pick, `${id} available hasExecution eligible (avail=${avail.map((a) => a.templateRef + ':' + a.hasExecution).join(',')}; elig=${elig.join(',')})`);
  let take = null, exec = null, clauseId = null;
  if (pick) {
    take = core.takePolicyProposal(s, { templateRef: pick.templateRef });
    chk(take.ok && take.status === 'adopted', `${id} take adopted: ${JSON.stringify(take && take.status)}`);
    clauseId = take.clauseId || take.clause?.clauseId;
    core.advanceYear(s);
    const tick = s.tickLog.filter((x) => x.kind === 'execution').flatMap((x) => x.records || []);
    exec = tick.find((rec) => rec.targetType === 'clause' && rec.targetId === clauseId);
    chk(!!exec, `${id} execution record for own clause ${clauseId} (found ${tick.map((x) => x.targetId + ':' + x.status).join(',')})`);
    if (exec) {
      chk(exec.status === 'fulfilled', `${id} exec fulfilled got ${exec.status} reason=${exec.reason || ''}`);
      chk((exec.errors || []).length === 0, `${id} exec errors empty`);
    }
  }
  // entry 1-2 years no auto ending, failure conditions
  const s2 = await core.createGameAsync({ seatId: id, entryYear: year, centuryExtension: true, seed: 1, content: r.bundle });
  const lf = core.listFailureConditions(s2);
  const fcEntry = (lf.conditions || []).map((c) => ({ id: c.id, wouldTrigger: c.wouldTrigger, met: c.met, consec: c.consecutiveYears, req: c.requiredYears }));
  chk(fcEntry.every((c) => c.wouldTrigger === false), `${id} FC entry wouldTrigger=false`);
  core.advanceYear(s2); core.advanceYear(s2);
  chk(s2.ending?.auto !== true && !s2.ended, `${id} no auto ending after 2y`);
  chk(!s2.tickLog.some((x) => x.kind === 'ending'), `${id} no ending tickLog 2y`);
  // events: advance fresh state and resolve all pending windows
  const s3 = await core.createGameAsync({ seatId: id, entryYear: year, centuryExtension: true, seed: 1, content: r.bundle });
  const evRes = [];
  for (let i = 0; i < 2; i++) {
    core.advanceYear(s3);
    const wins = core.listEventWindows(s3).windows;
    for (const w of wins) {
      const opt = (w.options || []).find((o) => o.available);
      const res = opt ? core.resolveEventWindow(s3, { windowId: w.windowId, optionId: opt.id }) : core.resolveEventWindow(s3, { windowId: w.windowId, ignore: true });
      evRes.push({ windowId: w.windowId, eventDefId: w.eventDefId, triggeredYear: w.triggeredYear, opt: opt ? opt.id : 'ignore', ok: res.ok, status: res.status, errors: res.errors || [], thresholdEvidence: w.thresholdEvidence });
    }
  }
  // save/load
  const j = core.serializeGame(s3);
  const back = core.loadGame(j); core.enableRules(back);
  const roundtrip = core.serializeGame(back) === j;
  chk(roundtrip, `${id} save/load roundtrip`);
  report[id.split('.').pop()] = { han: r.hanCount, errors: r.errors.length, warnings: r.warnings.length, eligible: elig, avail: avail.map((a) => `${a.templateRef}${a.hasExecution ? '*' : ''}`), clauseId, exec: exec ? { status: exec.status, flows: (exec.flows || []).map((f) => `${f.register}:${f.flow ?? f.value ?? ''}`), errors: exec.errors || [] } : null, fc: fcEntry, events: evRes, endingAfter2y: s2.ending || null, roundtrip };
  core.resetExtensions();
}
// Brazil threshold event: fresh state advance 5 years to 1969, check AI-5 triggers at 1968
{
  core.disableRules(); core.resetTickHooks(); core.resetExtensions(); core.setContentLoader(null);
  const id = 'seat.20c.andes-south-america.brazil-1964';
  const r = await loadExtensionSeatContent(id, 1964);
  const s = await core.createGameAsync({ seatId: id, entryYear: 1964, centuryExtension: true, seed: 1, content: r.bundle });
  let found = null;
  for (let i = 0; i < 5; i++) {
    core.advanceYear(s);
    const w = core.listEventWindows(s).windows.find((x) => x.eventDefId === 'event.20c.brazil.ai5-1968');
    if (w) { found = { year: s.currentYear, windowId: w.windowId, thresholdEvidence: w.thresholdEvidence, options: (w.options || []).map((o) => ({ id: o.id, available: o.available })) }; const res = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'ai5' }); found.resolve = { ok: res.ok, status: res.status, errors: res.errors || [] }; break; }
  }
  report.brazilThreshold = found;
  chk(!!found, 'brazil AI-5 threshold event triggered by 1968/69');
  if (found) {
    chk(found.year === 1968, `brazil AI-5 triggered year expected 1968 got ${found.year}`);
    chk(Array.isArray(found.thresholdEvidence) && found.thresholdEvidence.some((e) => e.register === 'protest-actions' && e.met === true && e.sustainedYears >= e.requiredYears), 'brazil AI-5 thresholdEvidence ok');
    chk(found.resolve.ok === true && found.resolve.errors.length === 0, 'brazil AI-5 resolve ok/errors empty');
  }
  core.resetExtensions();
}
console.log(JSON.stringify({ fails, report }, null, 1));
fs.writeFileSync(path.join(process.cwd(), 'temp', 'v8-writer-20c-c', 'verify-result.json'), JSON.stringify({ fails, report }, null, 1));
if (fails.length) process.exit(1);
