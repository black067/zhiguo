import * as core from '../../src/core/index.js';
import { loadExtensionSeatContent } from '../../src/content/extension/20c/loader.js';
const cases = [
  { sid: 'seat.20c.east-asia-core.japan-1945', year: 1945, tpl: 'policy.20c.japan.land-reform', nodeDef: 'node.20c.ww2-end-1945', steps: 2 },
  { sid: 'seat.20c.south-asia.india-1947', year: 1947, tpl: 'policy.20c.india.refugee-rehabilitation', nodeDef: 'node.20c.partition-1947', steps: 3 },
];
for (const c of cases) {
  const r = await loadExtensionSeatContent(c.sid, c.year);
  core.disableRules();
  const s = await core.createGameAsync({ seatId: c.sid, entryYear: c.year, centuryExtension: true, seed: 1, content: r.bundle });
  core.takePolicyProposal(s, { templateRef: c.tpl });
  core.advanceYear(s);
  const ns = core.listNodes(s, { status: 'all' }).nodes;
  const info = ns.map(n => ({ keys: Object.keys(n), nodeId: n.nodeId, defId: n.defId, nodeDefId: n.nodeDefId, status: n.status, iid: n.instanceId }));
  console.log(c.sid, 'nodes', JSON.stringify(info));
  const rec = [];
  for (let i = 0; i < c.steps; i++) {
    const view = core.listNodes(s, { status: 'all' }).nodes[0];
    if (!view || !view.currentStep) { rec.push({ i, noStep: true, status: view?.status }); break; }
    const opt = view.currentStep.options.find(o => o.available) || view.currentStep.options[0];
    const st = core.advanceNodeStep(s, { nodeId: view.nodeId, optionId: opt?.id });
    rec.push({ i, nodeId: view.nodeId, opt: opt?.id, ok: st.ok, status: st.status, optionId: st.optionId, errors: st.errors || [], stepIndex: st.stepIndex });
  }
  const fin = core.listNodes(s, { status: 'all' }).nodes[0];
  console.log(c.sid, 'steps', JSON.stringify(rec), 'final', JSON.stringify({ nodeId: fin?.nodeId, status: fin?.status, stepIndex: fin?.stepIndex }));
  const j = core.serializeGame(s);
  const b = core.loadGame(j); core.enableRules(b);
  console.log(c.sid, 'saveLoadEqual', core.serializeGame(b) === j, 'nodeStatusAfterLoad', core.listNodes(b, { status: 'all' }).nodes[0]?.status);
}
