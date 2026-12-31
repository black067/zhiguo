// 《执国》v8.1 W9 全流程长跑测试：E0–E9 十席代表推进到 1900；20c 代表席推进到 2000（含自动失败/不触发、节点/事件/阈值）；
// 终年行为（terminal 后玩家动作被拒、时间不再前进）；退席→继任；存读档一致；同 seed 确定性。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

// 十个入局年段 E0–E9 各 1 个代表席（真实 canonical 席；以 data 落盘为准）
const REPS = [
  { E: 'E0', seatId: 'seat.australia-melanesia.aboriginal-australia' },
  // E1–E9：真实可加载且有 events/nodes/failureConditions/thresholds 的席优先纳入（长跑覆盖 W5–W8 规则真实路径）
  { E: 'E1', seatId: 'seat.europe-mediterranean.minoan-mycenaean' },
  { E: 'E2', seatId: 'seat.europe-mediterranean.carthage' },
  { E: 'E3', seatId: 'seat.east-asia-core.qin-han' },
  { E: 'E4', seatId: 'seat.southeast-asia.angkor' },
  { E: 'E5', seatId: 'seat.mesoamerica.postclassic-maya' },
  { E: 'E6', seatId: 'seat.east-asia-core.yuan' },
  { E: 'E7', seatId: 'seat.northeast-asia.tokugawa' },
  { E: 'E8', seatId: 'seat.north-america.british-canada' },
  { E: 'E9', seatId: 'seat.north-america.tecumseh-confederacy' },
];
const SIX_DIMS = ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability'];

// ---- setup（进程内共享；--test-isolation=none 下与其它测试文件同进程，因此每次按需重设） ----
let packs = null;
let rt = null;
let canon = null;
let loaderMod = null;
async function ensureSetup() {
  if (!canon) canon = await core.ensureCanonical();
  if (!packs) packs = await import('../src/content/packs/index.js');
  rt = packs.defaultContentRuntime;
  if (!loaderMod) loaderMod = await import('../src/content/extension/20c/loader.js');
  core.disableRules();
  core.resetExtensions();
  core.setContentLoader(async ({ seatId, entryYear }) => rt.loadSeatContent(seatId, entryYear));
  core.setExtensionContentLoader(async ({ seatId, entryYear }) => loaderMod.loadExtensionSeatContent(seatId, entryYear));
  await core.ensureExtension('20c');
}

// ---- 通用工具 ----
function assertFiniteDeep(root, label) {
  const seen = new Set();
  const stack = [root];
  while (stack.length) {
    const v = stack.pop();
    if (v === null || v === undefined) continue;
    if (typeof v === 'number') {
      assert.ok(Number.isFinite(v), `${label}: 发现非有限数字（NaN/Infinity）`);
      continue;
    }
    if (typeof v !== 'object') continue;
    if (seen.has(v)) continue;
    seen.add(v);
    if (Array.isArray(v)) {
      for (const x of v) stack.push(x);
    } else {
      for (const k of Object.keys(v)) stack.push(v[k]);
    }
  }
}

/** 一次“可行动窗口”内的玩家动作：采政策（可选数量）、处置事件（首个可用选项或忽略）、节点步（至 resolved/expired）。 */
function runActions(state, rec, opts = {}) {
  if (opts.adoptPolicies !== false) {
    const avail = core.listAvailablePolicyProposals(state);
    if (avail.length > 0) {
      const picks = opts.adoptAll ? avail : [avail[0]];
      for (const p of picks) {
        if (opts.skipTemplate && opts.skipTemplate(p)) continue;
        if (opts.preferTemplate) {
          // 仅影响顺序：优先模板先采纳（其余仍按 adoptAll 处理）
          picks.sort((a, b) => (b.templateRef === opts.preferTemplate ? 1 : 0) - (a.templateRef === opts.preferTemplate ? 1 : 0));
        }
        const r = core.takePolicyProposal(state, { templateRef: p.templateRef });
        rec.policyTried += 1;
        if (r.ok && r.status === 'adopted') {
          rec.policyAdopted += 1;
          rec.adopted.push(`${p.templateRef}@${state.currentYear}`);
        } else if (r.ok !== true && r.status !== 'not_available') {
          rec.actionProblems.push(`policy:${p.templateRef}:${r.status}:${r.reason ?? r.code ?? ''}`);
        }
      }
    }
  }
  // 事件窗口：首个可用选项；否则忽略（默认演化）；ignorable:false 且无可用选项 → 留给到期默认演化
  for (const w of core.listEventWindows(state, { status: 'pending' }).windows) {
    const opt = w.options.find((o) => o.available);
    let r;
    if (opt) {
      r = core.resolveEventWindow(state, { windowId: w.windowId, optionId: opt.id });
      if (r.ok) rec.eventsResolved += 1;
    } else {
      r = core.resolveEventWindow(state, { windowId: w.windowId, ignore: true });
      if (r.ok) rec.eventsIgnored += 1;
      else rec.eventsNotResolved += 1;
    }
    if (r.ok !== true && r.status !== 'not_available') rec.actionProblems.push(`event:${w.windowId}:${r.status}:${r.reason ?? r.code ?? ''}`);
    if (r.ok && r.errors && r.errors.length) rec.actionProblems.push(`event:${w.windowId}:errors:${r.errors.length}`);
  }
  // 节点：逐节点推进至 resolved/expired（每节点至多 6 步）
  for (const n0 of core.listNodes(state, { status: 'open' }).nodes) {
    for (let g = 0; g < 6; g++) {
      const cur = core.listNodes(state, { status: 'open' }).nodes.find((x) => x.nodeId === n0.nodeId);
      if (!cur) break;
      const r = core.advanceNodeStep(state, { nodeId: n0.nodeId });
      rec.nodeSteps += 1;
      if (!r.ok) {
        rec.nodeStepErrors += 1;
        break;
      }
      if (r.status === 'resolved' || r.status === 'expired') {
        rec.nodesClosed += 1;
        break;
      }
    }
  }
}

function newRec() {
  return {
    periods: 0, years: 0, yearsAdvanced: 0, policyTried: 0, policyAdopted: 0, adopted: [],
    eventsResolved: 0, eventsIgnored: 0, eventsNotResolved: 0, nodeSteps: 0, nodesClosed: 0, nodeStepErrors: 0,
    actionProblems: [], goalInterpreted: false,
  };
}

/** canonical 主盘长跑：advancePeriod 逐拍（内部逐年 tick）；每 policyEvery 拍采纳 1 个可用政策；每拍处置事件/节点。 */
function driveCanonical(state, opts = {}) {
  const rec = newRec();
  const policyEvery = opts.policyEveryPeriods ?? 2;
  let safety = 0;
  while (state.currentYear < state.world.terminalYear && state.status !== 'terminal') {
    if (++safety > 700) throw new Error(`canonical 长跑循环保护触发 @${state.currentYear}`);
    const before = state.currentYear;
    core.advancePeriod(state, { periods: 1 });
    rec.periods += 1;
    rec.years += state.currentYear - before;
    assert.ok(state.currentYear > before, '每拍年份必须单调推进');
    if (state.status === 'terminal' || state.currentYear >= state.world.terminalYear) break; // 终年不再行动（终年行为另测）
    if (opts.interpretGoal && !rec.goalInterpreted) {
      const ga = core.listGoalActions(state);
      const g = ga.ok && Array.isArray(ga.goals) ? ga.goals[0] : null;
      if (g) {
        const gi = core.interpretGoalAction(state, { goalId: g.goalId, reading: '长跑重释：兼顾仓储与岁入', by: 'w9-longrun' });
        rec.goalInterpreted = gi.ok === true;
      }
    }
    runActions(state, rec, { adoptPolicies: rec.periods % policyEvery === 0 });
  }
  return rec;
}

/** 20c 长跑：advanceYear 逐年（短周期；事件在触发当年即可处置）；每年采纳全部可用政策（至多 3 个）；每步处置事件/节点。 */
function drive20c(state, opts = {}) {
  const rec = newRec();
  let safety = 0;
  while (state.currentYear < state.world.terminalYear && state.status !== 'terminal') {
    if (++safety > 400) throw new Error(`20c 长跑循环保护触发 @${state.currentYear}`);
    const before = state.currentYear;
    core.advanceYear(state);
    rec.years += 1;
    rec.yearsAdvanced += state.currentYear - before;
    assert.ok(state.currentYear > before, '每步年份必须单调推进');
    if (state.status === 'terminal' || state.currentYear >= state.world.terminalYear) break;
    runActions(state, rec, { adoptPolicies: true, adoptAll: true, skipTemplate: opts.skipTemplate, preferTemplate: opts.preferTemplate });
  }
  return rec;
}

/** 终态断言：到 terminalYear、状态有限、tickLog/log 有记录、evaluateHistory 六维、终年后推进不再变化、存读档逐字节一致。 */
function assertSaneTerminal(state, label) {
  assert.equal(state.currentYear, state.world.terminalYear, `${label}: 应到终年 ${state.world.terminalYear}`);
  assert.equal(state.status, 'terminal', `${label}: status 应为 terminal`);
  assert.equal(state.time.terminal, true);
  assert.equal(state.time.year, state.world.terminalYear);
  assert.equal(state.time.terminalYear, state.world.terminalYear);
  assert.ok(Number.isInteger(state.entryYear) && Number.isInteger(state.currentYear));
  assert.ok(state.currentYear >= state.entryYear, 'currentYear 不得早于 entryYear');
  assert.ok(state.ended && state.ended.year === state.world.terminalYear, 'ended 应记录终年');
  assert.equal(state.ended.reason, 'terminal_year');
  assert.ok(Array.isArray(state.tickLog) && state.tickLog.length > 0, 'tickLog 应有记录');
  assert.ok(Array.isArray(state.log) && state.log.length > 0, 'log 应有记录');
  assert.ok(state.tickLog.some((x) => x.kind === 'year'), 'tickLog 应有年度条目');
  assert.ok(state.log.some((l) => l.kind === 'create_game'), 'log 应有 create_game');
  assert.ok(state.log.some((l) => l.kind === 'terminal'), 'log 应有 terminal（终年）条目');
  assertFiniteDeep(state, label);
  // 史评（evaluateHistory）在终年可用：六维，无总分/排名
  const h = core.evaluateHistory(state);
  assert.equal(h.ok, true);
  assert.equal(h.terminal, true);
  assert.equal(h.terminalYear, state.world.terminalYear);
  assert.equal(h.year, state.world.terminalYear);
  for (const k of SIX_DIMS) assert.ok(h.dimensions[k] && typeof h.dimensions[k] === 'object', `${label}: history.dimensions.${k} 应存在`);
  assert.equal('totalScore' in h, false);
  // 存读档一致（终态）
  const j = core.serializeGame(state);
  const back = core.loadGame(j);
  assert.equal(core.serializeGame(back), j, `${label}: 终态 serialize/loadGame 往返逐字节一致`);
  assert.equal(back.currentYear, state.world.terminalYear);
  assert.equal(back.status, 'terminal');
  assert.equal(back.world.terminalYear, state.world.terminalYear);
  // 终年行为：时间不再前进、tickLog/log 不再增长
  const y0 = state.currentYear;
  const tl0 = state.tickLog.length;
  const lg0 = state.log.length;
  core.advanceYear(state);
  core.advancePeriod(state, { periods: 2 });
  core.advanceYear(state, { years: 5 });
  assert.equal(state.currentYear, y0, `${label}: 终年后 advanceYear/advancePeriod 不推进时间`);
  assert.equal(state.tickLog.length, tl0, `${label}: 终年后 tickLog 不增长`);
  assert.equal(state.log.length, lg0, `${label}: 终年后 log 不增长`);
  return { json: j, history: h, dims: SIX_DIMS.length };
}
const autoResolvedCount = (state) => state.tickLog.filter((x) => x.kind === 'events' && Array.isArray(x.records)).reduce((n, x) => n + x.records.filter((r) => r.type === 'event_auto_resolved' || r.type === 'node_expired').length, 0);

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
  core.setExtensionContentLoader(null);
});

// ---------------------------------------------------------------------------
// 1) E0–E9 十席长跑至 1900
// ---------------------------------------------------------------------------
for (const rep of REPS) {
  test(`W9 长跑 ${rep.E} ${rep.seatId}：同规则推进至 1900；周期采纳/事件/节点；无异常/有限/史评六维/存读档/同 seed 确定`, async (t) => {
    await ensureSetup();
    const seat = canon.seatById[rep.seatId];
    assert.ok(seat, `canonical 应含席位 ${rep.seatId}`);
    const t0 = performance.now();
    const s = await core.createGameAsync({ seatId: rep.seatId, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    assert.equal(s.rules?.enabled, true, `${rep.seatId}: 规则应启用`);
    assert.equal(s.currentYear, seat.entryYear);
    assert.ok(s.world.terminalYear === 1900, '主盘终年 1900');
    // 可选：目标解释（真实 goal-actions 路径；E3 在入局时做一次，确定性双跑必须同样执行 → 包成幂等函数）
    const interpretEntryGoal = (st) => {
      if (rep.E !== 'E3') return { done: false };
      const ga = core.listGoalActions(st);
      if (ga.ok && ga.goals.length > 0) {
        const gi = core.interpretGoalAction(st, { goalId: ga.goals[0].goalId, reading: '重释：仓储与岁入并重', by: 'w9-longrun' });
        return { done: gi.ok === true, status: gi.status };
      }
      return { done: false };
    };
    const goalEntry = interpretEntryGoal(s);
    if (goalEntry.done) t.diagnostic(`E3 goal interpret at entry: ok=${goalEntry.done} status=${goalEntry.status}`);
    const msCreate = Math.round(performance.now() - t0);
    const t1 = performance.now();
    const rec = driveCanonical(s, { policyEveryPeriods: 2, interpretGoal: rep.E === 'E4' });
    const msRun = Math.round(performance.now() - t1);
    assert.equal(rec.nodeStepErrors, 0, '节点步不应有 not_ok 错误');
    assert.deepEqual(rec.actionProblems, [], '动作不应出现意外失败/内容错误');
    const { json, history } = assertSaneTerminal(s, `${rep.E} ${rep.seatId}`);
    // 同 seed 同操作确定性
    const s2 = await core.createGameAsync({ seatId: rep.seatId, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    interpretEntryGoal(s2);
    const rec2 = driveCanonical(s2, { policyEveryPeriods: 2, interpretGoal: rep.E === 'E4' });
    assert.equal(rec2.periods, rec.periods);
    assert.equal(core.serializeGame(s2), json, `${rep.seatId}: 同 seed 同操作应逐字节一致`);
    const kb = Math.round(json.length / 1024);
    const endingDesc = s.ending ? `${s.ending.kind}:${s.ending.failureKind ?? ''}@${s.ending.triggeredYear ?? s.ending.year}` : 'none';
    t.diagnostic(`${rep.E} ${rep.seatId} entry=${s.entryYear} → ${s.currentYear} periods=${rec.periods} years=${rec.years} create=${msCreate}ms run=${msRun}ms adopted=${rec.policyAdopted}/${rec.policyTried} events(resolved=${rec.eventsResolved},ignored=${rec.eventsIgnored},notResolved=${rec.eventsNotResolved},autoOrExpired=${autoResolvedCount(s)}) nodes(stepped=${rec.nodeSteps},closed=${rec.nodesClosed},defs=${Object.keys(s.nodeDefs || {}).length}) ending=${endingDesc} goalInterpreted=${rec.goalInterpreted} tickLog=${s.tickLog.length} log=${s.log.length} historyDims=${Object.keys(history.dimensions).length} json=${kb}KB`);
  });
}

// ---------------------------------------------------------------------------
// 2) 20c 代表席推进到 2000
// ---------------------------------------------------------------------------
for (const rep of [
  { seatId: 'seat.20c.europe-mediterranean.german-empire-1914', note: 'july-crisis 节点；无 failureConditions（不自动 ending）' },
  { seatId: 'seat.20c.east-asia-core.japan-1945', note: 'ww2-end-1945 节点；labor-legislation 事件' },
  { seatId: 'seat.20c.south-asia.india-1947', note: 'partition-1947 节点' },
  { seatId: 'seat.20c.east-asia-core.china-reform-1978', note: '改革开放席（无自动失败）' },
]) {
  test(`W9 20c 长跑 ${rep.seatId}：推进至 2000（EXT20/终年 2000/节点与事件真实处置/史评/存读档/同 seed 确定）— ${rep.note}`, async (t) => {
    await ensureSetup();
    const meta = core.getRegisteredExtension('20c').seatById[rep.seatId];
    assert.ok(meta, `20c 扩展元数据应含 ${rep.seatId}`);
    const t0 = performance.now();
    const s = await core.createGameAsync({ seatId: rep.seatId, entryYear: meta.entryYear, centuryExtension: true, seed: 7, content: 'ext20c' });
    assert.equal(s.extension, '20c');
    assert.equal(s.entryPeriod, `X${meta.entryYear}`);
    assert.equal(s.world.terminalYear, 2000);
    assert.equal(s.rules?.enabled, true);
    const rec = drive20c(s);
    const ms = Math.round(performance.now() - t0);
    assert.equal(rec.nodeStepErrors, 0, '节点步不应有 not_ok 错误');
    assert.deepEqual(rec.actionProblems, [], '动作不应出现意外失败/内容错误');
    const { json, history } = assertSaneTerminal(s, rep.seatId);
    assert.equal(s.world.terminalYear, 2000);
    assert.equal(s.bands.some((b) => b.id === 'EXT20'), true);
    assert.equal(s.time.bandId, 'EXT20');
    // 节点/事件真实处置
    const nodes = core.listNodes(s).nodes;
    const wins = core.listEventWindows(s, { status: 'all' }).windows;
    if (rep.seatId.includes('german')) {
      const n = nodes.find((x) => x.nodeDefId === 'node.20c.july-crisis-1914');
      assert.ok(n, 'german: july-crisis 节点应触发');
      assert.ok(n.status === 'resolved' || n.status === 'expired', `german: july-crisis 应已闭环（实际 ${n.status}）`);
      assert.equal(s.ending ?? null, null, 'german: 无 failureConditions → 不自动 ending');
    }
    if (rep.seatId.includes('japan-1945')) {
      const n = nodes.find((x) => x.nodeDefId === 'node.20c.ww2-end-1945');
      assert.ok(n, 'japan: ww2-end-1945 节点应触发');
      assert.ok(n.status === 'resolved' || n.status === 'expired');
      assert.ok(wins.some((w) => w.eventDefId === 'event.20c.japan.labor-legislation-1945'), 'japan: labor-legislation 事件窗口应出现');
    }
    if (rep.seatId.includes('india-1947')) {
      const n = nodes.find((x) => x.nodeDefId === 'node.20c.partition-1947');
      assert.ok(n, 'india: partition-1947 节点应触发');
      assert.ok(n.status === 'resolved' || n.status === 'expired');
    }
    if (rep.seatId.includes('china-reform-1978')) {
      assert.ok(rec.policyAdopted >= 1, 'china-reform: 应至少采纳 1 个可用政策');
      assert.equal(s.ending ?? null, null);
    }
    // 同 seed 同操作确定性（german 与 japan 双跑对比；其余单跑以控制时长）
    if (rep.seatId.includes('german') || rep.seatId.includes('japan-1945')) {
      const s2 = await core.createGameAsync({ seatId: rep.seatId, entryYear: meta.entryYear, centuryExtension: true, seed: 7, content: 'ext20c' });
      drive20c(s2);
      assert.equal(core.serializeGame(s2), json, `${rep.seatId}: 同 seed 同操作应逐字节一致`);
    }
    t.diagnostic(`20c ${rep.seatId} entry=${meta.entryYear} → ${s.currentYear} years=${rec.years} ms=${ms} adopted=${rec.policyAdopted}/${rec.policyTried} [${rec.adopted.slice(0, 5).join(',')}] events(resolved=${rec.eventsResolved},ignored=${rec.eventsIgnored},autoOrExpired=${autoResolvedCount(s)}) nodes(stepped=${rec.nodeSteps},closed=${rec.nodesClosed}) ending=${s.ending ? s.ending.kind + ':' + (s.ending.failureKind || '') : 'none'} tickLog=${s.tickLog.length} log=${s.log.length} historyDims=${Object.keys(history.dimensions).length} json=${Math.round(json.length / 1024)}KB`);
  });
}

// ---------------------------------------------------------------------------
// 3) south-africa-1994：无 RDP → 1999 自动失败 ending；有 RDP → 不触发
// ---------------------------------------------------------------------------
test('W9 20c south-africa-1994 无 RDP：不采纳 rdp-housing → 1999 自动 failure ending（fc.20c.south-africa.housing-crisis，collapse）；推进到 2000 terminal；ending 保留/存读档/史评', async (t) => {
  await ensureSetup();
  const sid = 'seat.20c.sub-saharan-africa.south-africa-1994';
  const meta = core.getRegisteredExtension('20c').seatById[sid];
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1994, centuryExtension: true, seed: 7, content: 'ext20c' });
  const rec = drive20c(s, { skipTemplate: (p) => p.templateRef === 'policy.20c.south-africa.rdp-housing' });
  assert.equal(rec.adopted.some((x) => x.includes('rdp-housing')), false, '无 RDP 路径不得采纳 rdp-housing');
  const { json, history } = assertSaneTerminal(s, sid);
  // 自动失败发生在 1999（housing_delivery 持续 ≤20 且 year≥1996 连续 2 年）
  assert.ok(s.ending, '无 RDP 应触发自动 failure ending');
  assert.equal(s.ending.auto, true);
  assert.equal(s.ending.kind, 'failure');
  assert.equal(s.ending.failureKind, 'collapse');
  assert.equal(s.ending.failureConditionId, 'fc.20c.south-africa.housing-crisis');
  assert.equal(s.ending.triggeredYear, 1999, '按内容 1999 触发（1998 触及 16、1999 持续）');
  assert.equal(s.ending.declaredBy, 'engine-auto');
  assert.ok(Array.isArray(s.ending.whoBears) && s.ending.whoBears.length > 0);
  assert.ok(s.ending.outcomes && s.ending.outcomes.length >= 1, 'ending H 应生成 outcome');
  assert.ok(s.log.some((l) => l.kind === 'ending_auto_failure' && l.failureConditionId === 'fc.20c.south-africa.housing-crisis'));
  assert.equal(s.tickLog.filter((x) => x.kind === 'ending').length, 1, 'ending tickLog 只写一次（1999）');
  assert.equal(s.tickLog.find((x) => x.kind === 'ending').year, 1999);
  assert.ok(s.registers['OZ-08'].housing_delivery.value <= 20, '触发时 housing_delivery 应 ≤20');
  // 终年处 ended 记录 terminal（tick 终年覆盖 ended；ending 仍保留自动失败）
  assert.equal(s.ended.reason, 'terminal_year');
  assert.equal(history.ending.auto, true);
  assert.equal(history.ending.failureConditionId, 'fc.20c.south-africa.housing-crisis');
  assert.equal(history.ending.triggeredYear, 1999);
  // 存读档保留 ending
  const back = core.loadGame(json);
  assert.equal(back.ending.auto, true);
  assert.equal(back.ending.triggeredYear, 1999);
  assert.equal(back.extension, '20c');
  assert.equal(back.world.terminalYear, 2000);
  // 自动 ending 后玩家动作走 seat_ended（ending 守卫优先于 terminal）
  const take = core.takePolicyProposal(s, { templateRef: 'policy.any' });
  assert.equal(take.ok, false);
  assert.equal(take.reason, 'seat_ended');
  // 时间在 1999→2000 仍可继续（终年前）
  t.diagnostic(`south-africa noRDP: adopted=[${rec.adopted.join(',')}] housing_delivery=${s.registers['OZ-08'].housing_delivery.value} ending=auto:collapse@1999 (fc.20c.south-africa.housing-crisis) year=${s.currentYear} terminal=${s.status} endingLog=1 json=${Math.round(json.length / 1024)}KB`);
});

test('W9 20c south-africa-1994 有 RDP：采纳 rdp-housing → 不触发自动失败；推进到 2000 terminal；housing_delivery 保持高位；存读档/史评', async (t) => {
  await ensureSetup();
  const sid = 'seat.20c.sub-saharan-africa.south-africa-1994';
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1994, centuryExtension: true, seed: 7, content: 'ext20c' });
  const rec = drive20c(s, { preferTemplate: 'policy.20c.south-africa.rdp-housing' });
  assert.equal(rec.adopted.some((x) => x.includes('rdp-housing')), true, '有 RDP 路径应采纳 rdp-housing');
  const { history } = assertSaneTerminal(s, sid);
  assert.equal(s.ending ?? null, null, '有 RDP → 不触发自动失败（无 ending）');
  assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false);
  assert.equal(s.log.some((l) => l.kind === 'ending_auto_failure'), false);
  assert.equal(history.ending ?? null, null);
  assert.ok(s.registers['OZ-08'].housing_delivery.value > 20, `有 RDP 时 housing_delivery 应保持 >20（实际 ${s.registers['OZ-08'].housing_delivery.value}）`);
  assert.equal(s.ended.reason, 'terminal_year');
  t.diagnostic(`south-africa RDP: adopted=[${rec.adopted.join(',')}] housing_delivery=${s.registers['OZ-08'].housing_delivery.value} ending=none year=${s.currentYear} terminal=${s.status} events(resolved=${rec.eventsResolved},ignored=${rec.eventsIgnored}) json=${Math.round(core.serializeGame(s).length / 1024)}KB`);
});

// ---------------------------------------------------------------------------
// 4) soviet-1985：1989–91 节点 + 1991 阈值事件（consumer_goods lte 30 / 连续 2 年）
// ---------------------------------------------------------------------------
test('W9 20c soviet-1985：采纳 acceleration/enterprise-autonomy → 1989 节点触发走步；1991 阈值事件 shortage-crisis（consumer_goods lte30/2y）触发并处置；推进到 2000 terminal', async (t) => {
  await ensureSetup();
  const sid = 'seat.20c.europe-mediterranean.soviet-1985';
  const meta = core.getRegisteredExtension('20c').seatById[sid];
  const s = await core.createGameAsync({ seatId: sid, entryYear: 1985, centuryExtension: true, seed: 7, content: 'ext20c' });
  const rec = drive20c(s);
  assert.ok(rec.policyAdopted >= 2, `soviet: 应采纳 acceleration 与 enterprise-autonomy（实际 ${rec.policyAdopted}）`);
  assert.ok(rec.adopted.some((x) => x.includes('policy.20c.soviet.acceleration')));
  const { history } = assertSaneTerminal(s, sid);
  const nodes = core.listNodes(s).nodes;
  const n = nodes.find((x) => x.nodeDefId === 'node.20c.1989-91');
  assert.ok(n, 'soviet: 1989–91 节点应触发');
  assert.equal(n.status, 'resolved', 'soviet: 1989–91 节点应被走完至 resolved（driver 选默认/首个可用选项）');
  assert.equal(n.triggeredYear, 1989, '1989–91 节点应在 1989 触发');
  const wins = core.listEventWindows(s, { status: 'all' }).windows;
  const w = wins.find((x) => x.eventDefId === 'event.20c.soviet.shortage-crisis');
  assert.ok(w, 'soviet: 阈值事件 shortage-crisis 应触发');
  assert.equal(w.triggeredYear, 1991, '阈值事件应在 1991 触发（consumer_goods 1990/1991 连续满足 ≤30 两年）');
  assert.ok(w.status === 'resolved' || w.status === 'auto' || w.status === 'ignored', `soviet: 事件窗口应已闭环（实际 ${w.status}）`);
  assert.ok(w.thresholdEvidence && w.thresholdEvidence.length === 1, '阈值事件窗口应带 thresholdEvidence');
  assert.equal(w.thresholdEvidence[0].register, 'consumer_goods');
  assert.equal(w.thresholdEvidence[0].op, 'lte');
  assert.equal(w.thresholdEvidence[0].value, 30);
  assert.equal(w.thresholdEvidence[0].requiredYears, 2);
  assert.equal(w.thresholdEvidence[0].sustainedYears, 2);
  assert.equal(w.thresholdEvidence[0].sinceYear, 1990);
  const thr = Object.values(s.structuralThresholds || {}).find((t) => t.register === 'consumer_goods');
  assert.ok(thr, '应记录 consumer_goods 阈值连续年状态');
  assert.equal(thr.requiredYears, 2);
  assert.ok(s.tickLog.some((x) => x.kind === 'events' && Array.isArray(x.records) && x.records.some((r) => r.type === 'event_triggered' && r.eventDefId === 'event.20c.soviet.shortage-crisis' && Array.isArray(r.thresholds))), 'tickLog 应记录阈值事件触发及依据');
  assert.ok(s.log.some((l) => l.kind === 'event_triggered' && l.eventDefId === 'event.20c.soviet.shortage-crisis' && l.year === 1991));
  assert.equal(s.ending ?? null, null, 'soviet: 无 failureConditions → 不自动 ending');
  assert.equal(history.ending ?? null, null);
  t.diagnostic(`soviet-1985: adopted=[${rec.adopted.join(',')}] node1989=${n.status}@${n.triggeredYear} event1991=${w.status}@${w.triggeredYear} thr=${JSON.stringify(w.thresholdEvidence[0] && { register: w.thresholdEvidence[0].register, current: w.thresholdEvidence[0].current, since: w.thresholdEvidence[0].sinceYear, sustained: w.thresholdEvidence[0].sustainedYears })} consumer_goods=${s.registers['OZ-07'].consumer_goods.value} year=${s.currentYear} terminal=${s.status} events(resolved=${rec.eventsResolved},ignored=${rec.eventsIgnored},autoOrExpired=${autoResolvedCount(s)}) json=${Math.round(core.serializeGame(s).length / 1024)}KB`);
});

// ---------------------------------------------------------------------------
// 5) 终年行为：terminal 后玩家动作被拒（terminal_year），退席/声明结局仍可用；pending 窗口/节点保持原状
// ---------------------------------------------------------------------------
test('W9 终年行为：terminal 后 takePolicyProposal/proposePolicy/adoptPolicy/revokePolicy/interpretGoalAction/deviateGoalAction/resolveEventWindow/advanceNodeStep 均 not_available reason=terminal_year 且不改状态；declareEnding/retireSeat 仍可用；时间不再前进', () => {
  core.disableRules();
  const FCAN = {
    WORLD_META: { version: 'w9-term-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
    SEATS: [{ id: 'seat.w9.term', name: '终年夹具席', entryYear: 1800, areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
    OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
    SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
    WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
    ERA_BANDS: [{ id: 'B5', name: '测试近档', startYear: 1800, endYear: 1900, periodYears: 10 }],
  };
  const bundle = {
    seat: { id: 'seat.w9.term', name: '终年夹具席', entry_year: 1800 },
    dossier: { id: 'dossier.w9.term' },
    objects: {
      conditions: { crisis: true, calm: false },
      actors: [{ id: 'actor.w9', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } }],
      registers: [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
      programs: [{ id: 'program.w9', name: '纲领W9' }],
      goalClusters: [{ id: 'goal.w9', claims: [{ goalId: 'goal.w9', statement: '仓储充实', test_state: 'untested' }] }],
      policyTemplates: [{
        id: 'policy.w9.term', name: '终年待议政策', summary: 'fixture', program_refs: ['program.w9'], executors: ['actor.w9'], burden_bearers: ['小农'], distortion_risks: ['走样'],
        execution: { executors: ['actor.w9'], flows: [{ region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' }] },
      }],
      events: [{ id: 'event.w9.term', name: '终年之变', appears_if: ['crisis'], windowYears: 2, ignorable: true, options: [{ id: 'a', label: '处置' }], defaultOutcome: {} }],
      nodes: [{
        id: 'node.w9.term', name: '终年节点', appears_if: [{ kind: 'year', op: 'gte', value: 1900 }], deadlineYears: 3,
        steps: [{ id: 's1', prompt: '第一步', options: [{ id: 'x', label: 'X' }] }, { id: 's2', prompt: '第二步', options: [{ id: 'y', label: 'Y' }] }],
        defaultOutcome: {},
      }],
    },
  };
  const s = core.createGame({ seatId: 'seat.w9.term', entryYear: 1800, seed: 7, canonical: FCAN, content: bundle });
  assert.equal(s.rules?.enabled, true);
  while (s.currentYear < s.world.terminalYear && s.status !== 'terminal') core.advancePeriod(s, { periods: 1 });
  assert.equal(s.currentYear, 1900);
  assert.equal(s.status, 'terminal');
  assert.equal(s.ending ?? null, null, '主盘终年不自动 declared ending（ended 记录 terminal_year）');
  assert.equal(s.ended.reason, 'terminal_year');
  // 终年时应有：可列出的政策（未采纳）、pending 事件窗口（1900 触发、due 1902）、pending 节点（1900 触发、due 1903）
  const avail = core.listAvailablePolicyProposals(s);
  assert.ok(avail.length >= 1, '终年仍可列出（历史）可提政策（列表只读；动作会被拒）');
  assert.ok(avail.some((p) => p.templateRef === 'policy.w9.term'));
  const wins = core.listEventWindows(s, { status: 'pending' }).windows;
  assert.ok(wins.length >= 1, '终年应有 pending 事件窗口（1900 触发，期限 2 年）');
  const openNodes = core.listNodes(s, { status: 'open' }).nodes;
  assert.ok(openNodes.length >= 1, '终年应有 pending 节点（1900 触发，期限 3 年）');
  const tl0 = s.tickLog.length;
  const lg0 = s.log.length;
  const y0 = s.currentYear;
  // 1) takePolicyProposal
  let r = core.takePolicyProposal(s, { templateRef: 'policy.w9.term' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  assert.equal(r.year, 1900);
  assert.deepEqual(Object.keys(s.policies.clauses), [], '终年被拒后不得写入 clause');
  // 2) proposePolicy / adoptPolicy / revokePolicy
  r = core.proposePolicy(s, { templateRef: 'policy.w9.term' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  r = core.adoptPolicy(s, { proposalId: 'p.any' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  r = core.revokePolicy(s, { clauseId: 'clause.any' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  // 3) goal actions
  r = core.interpretGoalAction(s, { goalId: 'goal.w9', reading: '终年重释' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  assert.deepEqual(r.reasons, ['terminal_year']);
  r = core.deviateGoalAction(s, { goalId: 'goal.w9', reason: '终年偏离' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  // 4) event / node actions
  const w = wins[0];
  r = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'a' });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  assert.deepEqual(r.reasons, ['terminal_year']);
  assert.equal(s.eventWindows[w.windowId].status, 'pending', '终年被拒后窗口保持 pending 原状');
  const nd = openNodes[0];
  r = core.advanceNodeStep(s, { nodeId: nd.nodeId });
  assert.equal(r.ok, false);
  assert.equal(r.status, 'not_available');
  assert.equal(r.reason, 'terminal_year');
  assert.deepEqual(r.reasons, ['terminal_year']);
  assert.equal(s.nodeInstances[nd.nodeId].status, 'pending', '终年被拒后节点保持 pending 原状');
  assert.equal(s.nodeInstances[nd.nodeId].stepIndex, 0);
  // 被拒动作不写日志、不改状态
  assert.equal(s.tickLog.length, tl0, '被拒动作不应写 tickLog');
  assert.equal(s.log.length, lg0, '被拒动作不应写 log');
  assert.equal(s.currentYear, y0);
  // 时间不再前进
  core.advanceYear(s);
  core.advancePeriod(s, { periods: 2 });
  assert.equal(s.currentYear, 1900);
  assert.equal(s.tickLog.length, tl0);
  assert.equal(s.log.length, lg0);
  // 退席/声明结局仍可用（终局流程）：declareEnding 在终年可用
  const dec = core.declareEnding(s, { kind: 'terminal', reason: '终年 1900（W9 夹具）', by: 'w9-test' });
  assert.equal(dec.ok, true);
  assert.equal(dec.status, 'declared');
  assert.equal(s.ending.kind, 'terminal');
  const h = core.evaluateHistory(s);
  assert.equal(h.ok, true);
  assert.equal(h.terminal, true);
  assert.equal(h.ending.kind, 'terminal');
  assert.equal(SIX_DIMS.every((k) => h.dimensions[k]), true);
  // 已声明 ending 后：政策动作走 seat_ended（ending 守卫优先）
  r = core.takePolicyProposal(s, { templateRef: 'policy.w9.term' });
  assert.equal(r.ok, false);
  assert.equal(r.reason, 'seat_ended');
  // retireSeat 在另一个未声明 ending 的终年 state 仍可用
  core.disableRules();
  const s2 = core.createGame({ seatId: 'seat.w9.term', entryYear: 1800, seed: 7, canonical: FCAN, content: bundle });
  while (s2.currentYear < s2.world.terminalYear && s2.status !== 'terminal') core.advancePeriod(s2, { periods: 1 });
  const ret = core.retireSeat(s2, { reason: '终年退席' });
  assert.equal(ret.ok, true);
  assert.equal(ret.status, 'retired');
  assert.equal(s2.ending.kind, 'retire');
  const hj = core.evaluateHistory(s2);
  assert.equal(hj.ok, true);
  assert.equal(hj.terminal, true);
  assert.equal(hj.ending.kind, 'retire');
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 6) 退席 → 继任（canonical 真实边：tokugawa → joseon/meiji 等；新席自身内容与入局年；旧 state 不变）
// ---------------------------------------------------------------------------
test('W9 退席→继任（canonical 真实）：tokugawa 长跑到 1900 → declareEnding(terminal) → listSuccessorOptions 有可选边 → succeedTo(真实目标 bundle) → 新 state 从目标入局年开局（同 seed/worldMode、meta.continuation、ending=null）；旧 state 不变；新席可推进/史评可读', async (t) => {
  await ensureSetup();
  const seatId = 'seat.northeast-asia.tokugawa';
  const seat = canon.seatById[seatId];
  const s = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 7, content: 'auto' });
  driveCanonical(s, { policyEveryPeriods: 2 });
  assertSaneTerminal(s, seatId);
  const dec = core.declareEnding(s, { kind: 'terminal', reason: '终年 1900（长跑结束）', title: '德川幕府·终年' });
  assert.equal(dec.ok, true);
  assert.equal(s.ending.kind, 'terminal');
  const oldJson = core.serializeGame(s);
  const oldEnding = JSON.stringify(s.ending);
  const list = core.listSuccessorOptions(s);
  assert.equal(list.ok, true);
  const sel = list.options.filter((o) => o.selectableNow);
  assert.ok(sel.length >= 1, '终年退席后应有可选继任边');
  const edge = sel.find((o) => /joseon/.test(o.toSeatId || '')) ?? sel[0];
  assert.ok(edge.toSeatId, '继任边应有 toSeatId');
  const targetSeat = canon.seatById[edge.toSeatId];
  assert.ok(targetSeat, '目标席应在 canonical');
  const tr = await rt.loadSeatContent(targetSeat.id, targetSeat.entryYear);
  assert.equal(tr.ok, true, '目标席内容应可加载');
  const res = core.succeedTo(s, { edgeId: edge.edgeId, content: tr.bundle });
  assert.equal(res.ok, true, `succeedTo 应成功（reason=${res.reason ?? ''}）`);
  assert.equal(res.status, 'succeeded');
  const n = res.state;
  assert.equal(n.seatId, targetSeat.id);
  assert.equal(n.currentYear, n.entryYear, '新席从目标入局年开局');
  assert.equal(n.entryYear, targetSeat.entryYear);
  assert.equal(n.rules?.enabled, true, '目标席内容启用规则');
  assert.equal(n.extension, undefined, 'canonical 继任仍是主盘席（非 20c）');
  assert.equal(n.world.terminalYear, 1900);
  assert.equal(n.seed, s.seed, '同 seed');
  assert.equal(n.worldMode, s.worldMode);
  assert.equal(n.ending, null, '新席 ending 清空');
  assert.equal(n.ended, null);
  const c = n.meta.continuation;
  assert.equal(c.fromSeatId, seatId);
  assert.equal(c.edgeId, edge.edgeId);
  assert.equal(c.fromEnding.kind, 'terminal');
  assert.equal(c.worldContinues, true);
  assert.equal(c.inheritsResources, false);
  // 旧 state 完全不变
  assert.equal(core.serializeGame(s), oldJson, '旧 state 必须保持不变');
  assert.equal(JSON.stringify(s.ending), oldEnding);
  // 新席可推进、史评六维、存读档
  core.advanceYear(n, { years: 2 });
  assert.equal(n.currentYear, targetSeat.entryYear + 2);
  assert.equal(n.status, 'active');
  const h = core.evaluateHistory(n);
  assert.equal(h.ok, true);
  for (const k of SIX_DIMS) assert.ok(h.dimensions[k], `继任新席 history.dimensions.${k}`);
  const jn = core.serializeGame(n);
  assert.equal(core.serializeGame(core.loadGame(jn)), jn);
  t.diagnostic(`succession: ${seatId}@1900 → edge ${edge.edgeId} → ${targetSeat.id}（entryYear=${n.entryYear}, new currentYear=${n.currentYear}, terminal=1900, seed 同、旧 state 不变、新席 history 六维）`);
  core.disableRules();
});
