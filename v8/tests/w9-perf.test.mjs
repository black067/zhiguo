// 《执国》v8.1 W9 性能/存档压力实测：长跑终态体积、序列化/反序列化耗时、内存、tick 耗时分位（p50/p95/max）、tickLog/log 增长观察。
// 断言一律宽松（避免 CI 抖动）；实测数字用 t.diagnostic 记录，并写入 W9-QA-PERF.md。
import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import * as core from '../src/core/index.js';

const SIX_DIMS = ['production', 'policies', 'ideas', 'goals', 'consequences', 'accountability'];

function percentile(sortedAsc, p) {
  if (sortedAsc.length === 0) return null;
  const idx = Math.min(sortedAsc.length - 1, Math.max(0, Math.ceil((p / 100) * sortedAsc.length) - 1));
  return sortedAsc[idx];
}
function fmt(n) {
  if (n === null || n === undefined) return '-';
  if (n >= 1000) return `${(n / 1000).toFixed(2)}ms`;
  if (n >= 1) return `${n.toFixed(2)}ms`;
  return `${(n * 1000).toFixed(1)}µs`;
}
function mb(n) {
  return `${(n / 1024 / 1024).toFixed(2)}MB`;
}
function machineInfo() {
  const cpus = os.cpus() || [];
  return {
    platform: process.platform,
    arch: process.arch,
    node: process.version,
    cpu: cpus[0] ? `${cpus[0].model} ×${cpus.length}` : 'unknown',
    totalMem: mb(os.totalmem()),
    ts: new Date().toISOString(),
  };
}
const elapsed = (t0) => performance.now() - t0;

let packs = null, rt = null, canon = null, loaderMod = null;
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

/** 简化驱动：逐拍（canonical）/逐年（20c）推进到终年；周期采纳 1 个政策、处置事件/节点（与 w9-fullrun 同口径）。 */
function drive(state, { yearly = false, policyEvery = 2 } = {}) {
  let periods = 0, actions = 0, safety = 0;
  while (state.currentYear < state.world.terminalYear && state.status !== 'terminal') {
    if (++safety > 800) throw new Error('loop guard');
    if (yearly) core.advanceYear(state);
    else core.advancePeriod(state, { periods: 1 });
    periods += 1;
    if (state.status === 'terminal' || state.currentYear >= state.world.terminalYear) break;
    const doPolicy = yearly ? true : periods % policyEvery === 0;
    if (doPolicy) {
      const avail = core.listAvailablePolicyProposals(state);
      for (const p of yearly ? avail.slice(0, 2) : avail.slice(0, 1)) {
        const r = core.takePolicyProposal(state, { templateRef: p.templateRef });
        if (r.ok && r.status === 'adopted') actions += 1;
      }
    }
    for (const w of core.listEventWindows(state, { status: 'pending' }).windows) {
      const opt = w.options.find((o) => o.available);
      if (opt) core.resolveEventWindow(state, { windowId: w.windowId, optionId: opt.id });
      else core.resolveEventWindow(state, { windowId: w.windowId, ignore: true });
    }
    for (const n0 of core.listNodes(state, { status: 'open' }).nodes) {
      for (let g = 0; g < 6; g++) {
        const cur = core.listNodes(state, { status: 'open' }).nodes.find((x) => x.nodeId === n0.nodeId);
        if (!cur) break;
        const r = core.advanceNodeStep(state, { nodeId: n0.nodeId });
        if (!r.ok || r.status === 'resolved' || r.status === 'expired') break;
      }
    }
  }
  return { periods, actions };
}

async function pickValid20c(candidates) {
  for (const sid of candidates) {
    const meta = core.getRegisteredExtension('20c').seatById[sid];
    if (!meta) continue;
    let r = null;
    try {
      r = await loaderMod.loadExtensionSeatContent(sid, meta.entryYear);
    } catch {
      r = null;
    }
    if (r && r.ok && r.bundle) return { seatId: sid, entryYear: meta.entryYear, bundle: r.bundle };
  }
  return null;
}

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
  core.setExtensionContentLoader(null);
});

// ---------------------------------------------------------------------------
// 1) 基准：tick 耗时分位 + 单席长跑耗时
// ---------------------------------------------------------------------------
test('W9 性能基准：advancePeriod/advanceYear 耗时分位（p50/p95/max）与单席长跑耗时（canonical E0/E3/E7 + 20c）；宽松断言 + 实测诊断', async (t) => {
  await ensureSetup();
  const info = machineInfo();
  t.diagnostic(`machine: node=${info.node} platform=${info.platform}/${info.arch} cpu=${info.cpu} totalMem=${info.totalMem} ts=${info.ts}`);
  const run = async (label, seat, content, { yearly }) => {
    const t0 = performance.now();
    const s = content === 'ext20c'
      ? await core.createGameAsync({ seatId: seat.id, entryYear: seat.entryYear, centuryExtension: true, seed: 7, content: 'ext20c' })
      : await core.createGameAsync({ seatId: seat.id, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    const tCreate = elapsed(t0);
    assert.equal(s.rules?.enabled, true, `${label}: 内容有效、规则启用`);
    const rec = drive(s, { yearly });
    const tRun = elapsed(t0) - tCreate;
    assert.equal(s.currentYear, s.world.terminalYear);
    assert.equal(s.status, 'terminal');
    const j = core.serializeGame(s);
    return { s, rec, tCreate, tRun, bytes: j.length };
  };
  // canonical E0 / E3 / E7
  const runs = [];
  for (const [label, seatId] of [['E0 aboriginal', 'seat.australia-melanesia.aboriginal-australia'], ['E3 qin-han', 'seat.east-asia-core.qin-han'], ['E7 tokugawa', 'seat.northeast-asia.tokugawa']]) {
    const seat = canon.seatById[seatId];
    assert.ok(seat, `canonical 应含 ${seatId}`);
    const r = await run(label, seat, 'auto', { yearly: false });
    runs.push({ label, ...r });
    t.diagnostic(`longrun ${label} (${seatId}): entry=${seat.entryYear} → ${r.s.currentYear} periods=${r.rec.periods} adopted=${r.rec.actions} create=${fmt(r.tCreate)} run=${fmt(r.tRun)} json=${mb(r.bytes)} tickLog=${r.s.tickLog.length} log=${r.s.log.length}`);
    // 宽松阈值（避免机器抖动）：单席长跑 < 10s
    assert.ok(r.tRun < 10000, `${label}: 单席长跑应在 10s 内（实际 ${fmt(r.tRun)}）`);
  }
  // 20c 长跑（选当前内容有效的一席；内容压缩并发中时自动跳过而不假通过）
  const c20 = await pickValid20c(['seat.20c.andes-south-america.brazil-1964', 'seat.20c.east-asia-core.china-reform-1978', 'seat.20c.sub-saharan-africa.south-africa-1994', 'seat.20c.europe-mediterranean.soviet-1985']);
  if (c20) {
    const r = await run('20c ' + c20.seatId.split('.').pop(), { id: c20.seatId, entryYear: c20.entryYear }, 'ext20c', { yearly: true });
    runs.push({ label: '20c', ...r });
    t.diagnostic(`longrun 20c ${c20.seatId}: entry=${c20.entryYear} → ${r.s.currentYear} years=${r.rec.periods} adopted=${r.rec.actions} create=${fmt(r.tCreate)} run=${fmt(r.tRun)} json=${mb(r.bytes)} tickLog=${r.s.tickLog.length} log=${r.s.log.length} band=${r.s.time.bandId} terminal=${r.s.world.terminalYear}`);
    assert.ok(r.tRun < 10000, '20c 单席长跑应在 10s 内');
  } else {
    t.diagnostic('20c 当前无有效可加载代表席（内容压缩落盘中）→ 20c 长跑基准跳过（不假通过）');
  }

  // tick 耗时分位：fresh E3 qin-han 逐拍（137 拍）；fresh late-qing 逐年（39 年）；均只测 tick 本身（不做玩家动作）
  const s3 = await core.createGameAsync({ seatId: 'seat.east-asia-core.qin-han', entryYear: -221, seed: 7, content: 'auto' });
  const periodTimes = [];
  while (s3.currentYear < s3.world.terminalYear && s3.status !== 'terminal') {
    const t0 = performance.now();
    core.advancePeriod(s3, { periods: 1 });
    periodTimes.push(elapsed(t0));
  }
  const psorted = [...periodTimes].sort((a, b) => a - b);
  const pP50 = percentile(psorted, 50), pP95 = percentile(psorted, 95), pMax = psorted[psorted.length - 1];
  t.diagnostic(`advancePeriod (qin-han, ${periodTimes.length} calls): p50=${fmt(pP50)} p95=${fmt(pP95)} max=${fmt(pMax)} total=${fmt(periodTimes.reduce((a, b) => a + b, 0))}`);
  assert.ok(periodTimes.length >= 100, 'qin-han 应有 ≥100 拍样本');
  assert.ok(pP95 < 200, `advancePeriod p95 应在 200ms 内（实际 ${fmt(pP95)}）`);
  assert.ok(pP50 < 50, `advancePeriod p50 应在 50ms 内（实际 ${fmt(pP50)}）`);

  const s9 = await core.createGameAsync({ seatId: 'seat.east-asia-core.late-qing', entryYear: 1861, seed: 7, content: 'auto' });
  const yearTimes = [];
  while (s9.currentYear < s9.world.terminalYear && s9.status !== 'terminal') {
    const t0 = performance.now();
    core.advanceYear(s9);
    yearTimes.push(elapsed(t0));
  }
  const ysorted = [...yearTimes].sort((a, b) => a - b);
  const yP50 = percentile(ysorted, 50), yP95 = percentile(ysorted, 95), yMax = ysorted[ysorted.length - 1];
  t.diagnostic(`advanceYear (late-qing, ${yearTimes.length} calls): p50=${fmt(yP50)} p95=${fmt(yP95)} max=${fmt(yMax)} total=${fmt(yearTimes.reduce((a, b) => a + b, 0))}`);
  assert.ok(yearTimes.length >= 30, 'late-qing 应有 ≥30 年样本');
  assert.ok(yP95 < 100, `advanceYear p95 应在 100ms 内（实际 ${fmt(yP95)}）`);
  assert.ok(yP50 < 20, `advanceYear p50 应在 20ms 内（实际 ${fmt(yP50)}）`);

  // 10 席长跑总耗时（E0–E9 代表；轻量：只 tick + 周期政策/事件/节点）——这里复用 w9-fullrun 的 10 席名单做一次总耗时测量
  const reps = ['seat.australia-melanesia.aboriginal-australia', 'seat.europe-mediterranean.minoan-mycenaean', 'seat.europe-mediterranean.carthage', 'seat.east-asia-core.qin-han', 'seat.southeast-asia.angkor', 'seat.mesoamerica.postclassic-maya', 'seat.east-asia-core.yuan', 'seat.northeast-asia.tokugawa', 'seat.north-america.british-canada', 'seat.north-america.tecumseh-confederacy'];
  const tAll0 = performance.now();
  let ok10 = 0;
  const per = [];
  for (const sid of reps) {
    const seat = canon.seatById[sid];
    const t0 = performance.now();
    let st;
    try {
      st = await core.createGameAsync({ seatId: sid, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    } catch {
      continue;
    }
    if (!st.rules?.enabled) continue;
    drive(st, { yearly: false });
    if (st.currentYear === 1900 && st.status === 'terminal') ok10 += 1;
    per.push(`${sid.split('.').pop()}:${Math.round(elapsed(t0))}ms`);
  }
  const tAll = elapsed(tAll0);
  t.diagnostic(`10-seat canonical long-run total: ${fmt(tAll)} (${ok10}/10 reached 1900 terminal) per-seat: ${per.join(' ')}`);
  assert.equal(ok10 >= 8, true, `至少 8/10 席成功跑到 1900（内容有效时；实际 ${ok10}/10）`);
  assert.ok(tAll < 60000, `10 席总耗时应 < 60s（实际 ${fmt(tAll)}）`);
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 2) 存档压力：终态体积/序列化/反序列化耗时/内存/往返一致/world/tickLog 增长
// ---------------------------------------------------------------------------
test('W9 存档压力：长跑终态 serializeGame/loadGame 大小与耗时、内存占用、往返逐字节一致；world 存档往返；tickLog/log 增长观察（不截断，记录评估）', async (t) => {
  await ensureSetup();
  // 长跑终态：E0（最长 11900 年）+ E3 qin-han；20c（若可用）
  const states = [];
  {
    const seat = canon.seatById['seat.australia-melanesia.aboriginal-australia'];
    const s = await core.createGameAsync({ seatId: seat.id, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    const rec = drive(s, { yearly: false });
    assert.equal(s.currentYear, 1900); assert.equal(s.status, 'terminal');
    states.push({ label: 'E0 aboriginal-australia', s, rec });
  }
  {
    const seat = canon.seatById['seat.east-asia-core.qin-han'];
    const s = await core.createGameAsync({ seatId: seat.id, entryYear: seat.entryYear, seed: 7, content: 'auto' });
    const rec = drive(s, { yearly: false });
    assert.equal(s.currentYear, 1900); assert.equal(s.status, 'terminal');
    states.push({ label: 'E3 qin-han', s, rec });
  }
  const c20 = await pickValid20c(['seat.20c.andes-south-america.brazil-1964', 'seat.20c.east-asia-core.china-reform-1978', 'seat.20c.sub-saharan-africa.south-africa-1994', 'seat.20c.europe-mediterranean.soviet-1985']);
  if (c20) {
    const s = await core.createGameAsync({ seatId: c20.seatId, entryYear: c20.entryYear, centuryExtension: true, seed: 7, content: 'ext20c' });
    const rec = drive(s, { yearly: true });
    assert.equal(s.currentYear, 2000); assert.equal(s.status, 'terminal');
    states.push({ label: '20c ' + c20.seatId.split('.').pop(), s, rec });
  }
  const before = process.memoryUsage();
  for (const { label, s, rec } of states) {
    // 序列化耗时（多次取中位数）
    const serTimes = [];
    let json = '';
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      json = core.serializeGame(s);
      serTimes.push(elapsed(t0));
    }
    serTimes.sort((a, b) => a - b);
    const serMed = serTimes[2];
    const loadTimes = [];
    let back = null;
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      back = core.loadGame(json);
      loadTimes.push(elapsed(t0));
    }
    loadTimes.sort((a, b) => a - b);
    const loadMed = loadTimes[2];
    // 往返逐字节一致
    assert.equal(core.serializeGame(back), json, `${label}: serialize→load→serialize 应逐字节一致`);
    // 状态关键事实保留
    assert.equal(back.currentYear, s.world.terminalYear);
    assert.equal(back.status, 'terminal');
    assert.equal(back.tickLog.length, s.tickLog.length);
    assert.equal(back.log.length, s.log.length);
    const h = core.evaluateHistory(back);
    assert.equal(h.ok, true);
    assert.equal(SIX_DIMS.every((k) => h.dimensions[k]), true);
    // 宽松阈值：E0 类长跑终态 JSON < 20MB；序列化/反序列化 < 3s
    assert.ok(json.length < 20 * 1024 * 1024, `${label}: 终态存档应 < 20MB（实际 ${mb(json.length)}）`);
    assert.ok(serMed < 3000, `${label}: serializeGame 中位耗时应 < 3s（实际 ${fmt(serMed)}）`);
    assert.ok(loadMed < 3000, `${label}: loadGame 中位耗时应 < 3s（实际 ${fmt(loadMed)}）`);
    const tickEvents = s.tickLog.filter((x) => x.kind === 'events').length;
    const tickPolicy = s.tickLog.filter((x) => x.kind === 'execution').length;
    t.diagnostic(`save ${label}: json=${mb(json.length)} (${json.length} bytes) serialize(median of 5)=${fmt(serMed)} load(median of 5)=${fmt(loadMed)} tickLog=${s.tickLog.length} (events=${tickEvents}, execution=${tickPolicy}) log=${s.log.length} adopted=${rec.actions} ending=${s.ending ? s.ending.kind : 'none'} roundtrip=identical`);
  }
  const after = process.memoryUsage();
  const delta = (k) => after[k] - before[k];
  t.diagnostic(`memory during save-stress: rss=${mb(after.rss)} heapUsed=${mb(after.heapUsed)} heapTotal=${mb(after.heapTotal)} external=${mb(after.external)} | delta rss=${delta('rss')} heapUsed=${delta('heapUsed')}`);
  assert.ok(after.heapUsed < 1500 * 1024 * 1024, '堆占用应 < 1.5GB（宽松）');

  // world 存读档（长跑玩家 state + 1 个真实 AI 席）
  const player = states[1].s; // qin-han terminal
  const aiSeat = canon.seatById['seat.northeast-asia.tokugawa'];
  const aiContent = await rt.loadSeatContent(aiSeat.id, aiSeat.entryYear);
  assert.equal(aiContent.ok, true, 'AI 席内容应可加载（tokugawa）');
  const world = core.initializeWorld({ player, ai: [{ seatId: aiSeat.id, entryYear: aiSeat.entryYear, content: aiContent.bundle }], seed: 7, canonical: canon });
  const w0 = performance.now();
  const wjson = core.serializeWorld(world);
  const wSer = elapsed(w0);
  const w1 = performance.now();
  const wback = core.loadWorld(wjson);
  const wLoad = elapsed(w1);
  assert.equal(core.serializeWorld(wback), wjson, 'world 存读档往返逐字节一致');
  assert.equal(wback.player.seatId, 'seat.east-asia-core.qin-han');
  assert.equal(wback.player.currentYear, 1900);
  assert.ok(wback.polities.length === 1);
  assert.ok(wjson.length > 0);
  t.diagnostic(`world save: json=${mb(wjson.length)} serialize=${fmt(wSer)} load=${fmt(wLoad)} player(qin-han@1900)+1 AI(tokugawa) roundtrip=identical`);
  // AI step 耗时（1 步，tokugawa 逐年）
  const s0 = performance.now();
  const step = core.runAiWorldStep(wback, { years: 1 });
  const aiStep = elapsed(s0);
  assert.equal(step.ok, true);
  t.diagnostic(`runAiWorldStep 1 year: ${fmt(aiStep)} processed=${step.step.processed.length} skipped=${step.step.skipped.length}`);
  assert.ok(aiStep < 3000, 'AI 单步耗时应 < 3s');

  // tickLog/log 增长观察：fresh qin-han 逐拍跑完全程，记录每 25 拍 tickLog/log 长度（不截断；评估见 W9-QA-PERF.md）
  const g = await core.createGameAsync({ seatId: 'seat.east-asia-core.qin-han', entryYear: -221, seed: 7, content: 'auto' });
  const growth = [];
  let calls = 0;
  while (g.currentYear < g.world.terminalYear && g.status !== 'terminal') {
    core.advancePeriod(g, { periods: 1 });
    calls += 1;
    if (calls % 25 === 0 || g.currentYear >= g.world.terminalYear) growth.push({ year: g.currentYear, periods: calls, tickLog: g.tickLog.length, log: g.log.length, bytes: JSON.stringify(g).length });
  }
  assert.ok(growth.length >= 3);
  const first = growth[0], last = growth[growth.length - 1];
  t.diagnostic(`tickLog/log growth (qin-han dry run, no actions): ${growth.map((x) => `y${x.year}:tick=${x.tickLog},log=${x.log},json=${Math.round(x.bytes / 1024)}KB`).join(' | ')}`);
  t.diagnostic(`growth summary: tickLog ${first.tickLog}→${last.tickLog} (+${last.tickLog - first.tickLog}), log ${first.log}→${last.log} (+${last.log - first.log}), json ${Math.round(first.bytes / 1024)}KB→${Math.round(last.bytes / 1024)}KB`);
  assert.ok(last.tickLog - first.tickLog > 0, 'tickLog 随年份增长（不截断：保留年度/边界/事件记录语义）');
  core.disableRules();
});
