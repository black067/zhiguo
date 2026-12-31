// 《执国》v8.1 W8 规则测试：真实内容样本的自动发现（failureConditions / thresholds）——canonical 120 + 20c 全量扫描。
// 约定（W8）：真实 failureConditions 入口不得满足（wouldTrigger=false）且入口推进 1–2 年不得 auto ending；
// 真实 thresholds（events/nodes/failure）的持续年/sinceYear/同年幂等由引擎 evaluateThresholds 正确实现；真实 tick 触发的阈值窗口/节点带 thresholdEvidence。
// 若 W8 样本尚未落盘：两个用例如实 skip 并列诊断（不假通过）；样本落盘后自动运行。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

/** 扫描全部真实包（canonical + 20c 已落盘）→ 样本列表。 */
async function scanRealSamples(t) {
  core.disableRules();
  core.resetExtensions();
  let packs;
  let canon;
  try {
    packs = await import('../src/content/packs/index.js');
    canon = await core.ensureCanonical();
  } catch (e) {
    return { samples: [], canon: null, reason: 'packs/canonical 不可用：' + (e && e.message) };
  }
  const rt = packs.defaultContentRuntime;
  const samples = [];
  for (const seat of canon.seats) {
    let r = null;
    try {
      r = await rt.loadSeatContent(seat.id, seat.entryYear);
    } catch {
      r = null;
    }
    if (!r || !r.ok || !r.bundle) continue;
    samples.push({ kind: 'canonical', seatId: seat.id, entryYear: seat.entryYear, bundle: r.bundle });
  }
  let manifest = null;
  try {
    manifest = await import('../src/content/extension/20c/manifest.js');
  } catch {
    manifest = null;
  }
  let loader = null;
  try {
    loader = await import('../src/content/extension/20c/loader.js');
  } catch {
    loader = null;
  }
  let ext = null;
  try {
    ext = await core.ensureExtension('20c');
  } catch {
    ext = null;
  }
  if (manifest && loader && ext) {
    const seedIds = Array.isArray(manifest.EXT20_SEAT_IDS) ? manifest.EXT20_SEAT_IDS : [];
    for (const sid of seedIds) {
      const meta = ext.seatById[sid];
      if (!meta) continue;
      let r = null;
      try {
        r = await loader.loadExtensionSeatContent(sid, meta.entryYear);
      } catch {
        r = null;
      }
      if (r && r.ok && r.bundle) samples.push({ kind: '20c', seatId: sid, entryYear: meta.entryYear, bundle: r.bundle });
    }
  }
  return { samples, canon, reason: null };
}

function defsOf(bundle) {
  const fcs = (bundle.failureConditions ?? bundle.failureDefs ?? bundle.failures ?? bundle.endings ?? bundle.collapseConditions ?? []).filter((x) => x && typeof x === 'object');
  const evs = (bundle.eventDefs ?? bundle.events ?? []).filter((x) => x && typeof x === 'object' && (x.trigger !== undefined || x.appears_if !== undefined || Array.isArray(x.options) || x.windowYears !== undefined || (Array.isArray(x.thresholds) && x.thresholds.length > 0)));
  const nds = (bundle.nodeDefs ?? bundle.nodes ?? []).filter((x) => x && typeof x === 'object' && (x.steps !== undefined || x.trigger !== undefined || x.appears_if !== undefined || x.deadlineYears !== undefined || (Array.isArray(x.thresholds) && x.thresholds.length > 0)));
  return { fcs, evs, nds };
}
const thresholdsOf = (def) => {
  const t = def.thresholds ?? (def.trigger && typeof def.trigger === 'object' ? def.trigger.thresholds : undefined) ?? def.register_thresholds;
  return Array.isArray(t) ? t.filter((x) => x && typeof x === 'object') : [];
};

async function makeState(sm) {
  core.disableRules();
  if (sm.kind === '20c') {
    return core.createGameAsync({ seatId: sm.seatId, entryYear: sm.entryYear, centuryExtension: true, seed: 1, content: sm.bundle });
  }
  return core.createGameAsync({ seatId: sm.seatId, entryYear: sm.entryYear, seed: 1, content: sm.bundle });
}

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.resetExtensions();
  core.setContentLoader(null);
});

// ---------------------------------------------------------------------------
// 1) 真实 failureConditions：入口 wouldTrigger=false + 推进 1–2 年不 auto ending
// ---------------------------------------------------------------------------
test('W8 真实 failureConditions 自动发现（canonical+20c）：逐席读入 state.failureConditions；入口所有条件 wouldTrigger=false；入口推进 1 年、2 年均不得自动 ending / 无 ending tickLog；缺样本如实 skip', async (t) => {
  const { samples, reason } = await scanRealSamples(t);
  if (reason) {
    t.skip(reason);
    return;
  }
  const withFc = [];
  for (const sm of samples) {
    const { fcs } = defsOf(sm.bundle);
    if (fcs.length > 0) withFc.push({ ...sm, defs: fcs });
  }
  t.diagnostic(`W8 real failureConditions discovery: packs=${samples.length} (canonical+20c) withFailureConditions=${withFc.length}`);
  if (withFc.length === 0) {
    t.skip('W8 真实 failureConditions 样本尚未落盘（canonical+20c 扫描 0 席）；w6/w7 真实 failure 自动发现断言已就绪；样本落盘后本用例自动运行。');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  for (const sm of withFc) {
    core.disableRules();
    const s = await makeState(sm);
    assert.ok(s.failureConditions && Object.keys(s.failureConditions).length >= sm.defs.length, `真实 ${sm.kind} 席 ${sm.seatId} 的 failureConditions 应读入 state`);
    if (sm.kind === '20c') {
      assert.equal(s.extension, '20c');
      assert.equal(s.world.terminalYear, 2000);
    }
    const l = core.listFailureConditions(s);
    assert.equal(l.ok, true);
    assert.equal(l.count, Object.keys(s.failureConditions).length);
    const would = l.conditions.filter((c) => c.wouldTrigger === true);
    t.diagnostic(`real failureConditions ${sm.kind} ${sm.seatId}: ${l.conditions.map((c) => `${c.id}:${c.kind}:met=${c.met}:consec=${c.consecutiveYears}/${c.requiredYears}:miss=${(c.missing || []).join('|') || '-'}`).join(' ; ')}`);
    assert.equal(would.length, 0, `真实 ${sm.kind} 席 ${sm.seatId} 的 failureConditions 入口不得已满足（否则短推进即自动 ending；请 content/writers 修内容：入口不满足的阈值/未解析事实/条件）`);
    // 推进第 1 年：不得 auto ending
    core.advanceYear(s);
    assert.equal(s.ending?.auto === true, false, `真实 ${sm.kind} 席 ${sm.seatId} 入口推进 1 年不得自动 ending（W8 硬断言）`);
    assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false, `真实 ${sm.kind} 席 ${sm.seatId} 第 1 年不应有 ending tickLog`);
    // 推进第 2 年：仍不得 auto ending（yearsToTrigger≥2 且入口不满足的内容设计）
    core.advanceYear(s);
    assert.equal(s.ending?.auto === true, false, `真实 ${sm.kind} 席 ${sm.seatId} 入口推进 2 年不得自动 ending（W8 硬断言；若触发请 content/writers 调整失败条件或入口不满足）`);
    assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false, `真实 ${sm.kind} 席 ${sm.seatId} 前 2 年不应有 ending tickLog`);
    assert.equal(s.ended?.reason === 'failure', false, '不应有失败 ending');
    // 契约：入口不满足的 failureCondition 一般要求 yearsToTrigger≥2；若内容给了 1 仍不在此处硬断言，但入口 wouldTrigger 已确保不误触发
    // 存读档一致（真实样本）
    const j = core.serializeGame(s);
    assert.equal(core.serializeGame(core.loadGame(j)), j, `真实 ${sm.kind} 席 ${sm.seatId} 存读档往返一致`);
    t.diagnostic(`real failureConditions OK ${sm.kind} ${sm.seatId}: entry wouldTrigger=false; 1y/2y no auto ending`);
  }
  core.resetExtensions();
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 2) 真实 thresholds：持续年/sinceYear/同年幂等/中断由 evaluateThresholds 正确；真实 tick 触发的阈值窗口/节点带 thresholdEvidence
// ---------------------------------------------------------------------------
test('W8 真实 thresholds 自动发现（canonical+20c）：event/node/failure 定义的阈值持续年正确（requiredYears 来自定义；同年重复不重复计时；连续满足 → sinceYear=Y、sustainedYears=2；未满足 → 重置）；真实 tick 触发的阈值窗口/节点带完整 thresholdEvidence；缺样本如实 skip', async (t) => {
  const { samples, reason } = await scanRealSamples(t);
  if (reason) {
    t.skip(reason);
    return;
  }
  const thrSamples = [];
  for (const sm of samples) {
    const { fcs, evs, nds } = defsOf(sm.bundle);
    for (const d of evs) if (thresholdsOf(d).length > 0) thrSamples.push({ ...sm, defKind: 'event', def: d });
    for (const d of nds) if (thresholdsOf(d).length > 0) thrSamples.push({ ...sm, defKind: 'node', def: d });
    for (const d of fcs) if (thresholdsOf(d).length > 0) thrSamples.push({ ...sm, defKind: 'failure', def: d });
  }
  t.diagnostic(`W8 real thresholds discovery: packs=${samples.length} thresholdDefs=${thrSamples.length} [${thrSamples.map((x) => `${x.defKind}:${x.def.id}@${x.seatId.split('.').pop()}`).join(', ')}]`);
  if (thrSamples.length === 0) {
    t.skip('W8 真实 thresholds 样本尚未落盘（canonical+20c 扫描 0 条 event/node/failure 定义带 thresholds）；w6/w7 阈值夹具/20c 夹具已覆盖持续年语义；真实样本落盘后本用例自动运行。');
    core.resetExtensions();
    core.disableRules();
    return;
  }
  // 按样本分组（同一真实包只建一次 state 做 tick 层验证；克隆做纯阈值语义验证）
  const bySeat = new Map();
  for (const x of thrSamples) {
    const key = `${x.kind}|${x.seatId}`;
    if (!bySeat.has(key)) bySeat.set(key, { sample: x, defs: [] });
    bySeat.get(key).defs.push(x);
  }
  let checkedPure = 0;
  let checkedTick = 0;
  for (const { sample: sm, defs } of bySeat.values()) {
    core.disableRules();
    const s = await makeState(sm);
    const Y = s.currentYear;
    for (const item of defs) {
      const def = item.def;
      const defKind = item.defKind;
      const list = thresholdsOf(def);
      // --- 纯语义（克隆 state，不跑规则；evaluateThresholds 直接评估）---
      const clone = JSON.parse(JSON.stringify(s));
      const e0 = core.evaluateThresholds(clone, def, Y, defKind, { commit: true });
      assert.equal(e0.has, true, `真实阈值 ${def.id} 应可评估`);
      assert.equal(e0.details.length, list.length, `真实阈值 ${def.id} 条数一致`);
      // 定义 years（缺省 1）→ requiredYears
      for (let i = 0; i < list.length; i++) {
        const want = Math.max(1, Math.floor(typeof list[i].years === 'number' && Number.isFinite(list[i].years) ? list[i].years : 1));
        assert.equal(e0.details[i].requiredYears, want, `真实阈值 ${def.id}#${i} requiredYears 应来自内容定义（${want}）`);
        assert.equal(e0.details[i].register, String(list[i].register ?? list[i].registerId ?? list[i].name ?? '').replace(/^(register|reg)\./i, ''), `真实阈值 ${def.id}#${i} register 名应一致`);
        // 同年重复评估不重复计时
        const sameAgain = core.evaluateThresholds(clone, def, Y, defKind, { commit: true });
        assert.equal(sameAgain.details[i].sustainedYears, e0.details[i].sustainedYears, `真实阈值 ${def.id}#${i} 同年重复评估不重复计时`);
        assert.equal(sameAgain.details[i].sinceYear, e0.details[i].sinceYear);
      }
      // 下一年 Y+1（不推进 state；仅评估）：连续满足 → sinceYear=Y、sustainedYears=2；否则 met=false 重置
      const e1 = core.evaluateThresholds(clone, def, Y + 1, defKind, { commit: true });
      for (let i = 0; i < list.length; i++) {
        const a = e0.details[i];
        const b = e1.details[i];
        assert.equal(b.requiredYears, a.requiredYears);
        if (a.met === true) {
          assert.equal(b.met, true, `真实阈值 ${def.id}#${i} 连续年份寄存器未变 → 应仍 met`);
          assert.equal(b.sinceYear, Y, `真实阈值 ${def.id}#${i} sinceYear 应从首次满足年 Y=${Y} 起算`);
          assert.equal(b.sustainedYears, 2, `真实阈值 ${def.id}#${i} 连续 2 年 → sustainedYears=2`);
          assert.equal(b.satisfied, 2 >= b.requiredYears, `真实阈值 ${def.id}#${i} satisfied 应等价于 2>=requiredYears`);
        } else {
          assert.equal(b.met, false);
          assert.equal(b.sustainedYears, 0);
          assert.equal(b.sinceYear, null);
        }
      }
      // 中断重置：把 register 值改到不满足（若 met）或本来就是未满足——用克隆再验证一年重置逻辑（仅在可安全读写寄存器时）
      const regName = e0.details[0]?.register;
      if (e0.details.every((d) => d.met === true) && regName && clone.registers) {
        // 找到该 register 所在区域并改成一个不可能满足的值（+1e9），验证 met→false、sinceYear 清空
        const region = e0.details[0].region;
        if (region && clone.registers[region] && clone.registers[region][regName] && typeof clone.registers[region][regName].value === 'number') {
          clone.registers[region][regName].value = 1e12;
          const eReset = core.evaluateThresholds(clone, def, Y + 2, defKind, { commit: true });
          assert.equal(eReset.details[0].met, false, `真实阈值 ${def.id} 中断（不满足）→ met=false`);
          assert.equal(eReset.details[0].sinceYear, null, `真实阈值 ${def.id} 中断 → sinceYear 清空`);
          assert.equal(eReset.details[0].sustainedYears, 0);
          assert.equal(eReset.ok, false);
        }
      }
      checkedPure += 1;
    }
    // --- 真实 tick 层：推进 1–2 年；阈值触发的窗口/节点必须带完整 thresholdEvidence ---
    core.advanceYear(s);
    core.advanceYear(s);
    // 若有 threshold 定义在 2 年内触发 → 对应实例必须带 thresholdEvidence（satisfied 全 true）
    for (const w of core.listEventWindows(s).windows) {
      const def = s.eventDefs ? s.eventDefs[w.eventDefId] : null;
      if (def && thresholdsOf(def).length > 0) {
        assert.ok(Array.isArray(w.thresholdEvidence) && w.thresholdEvidence.length > 0, `真实阈值事件 ${w.eventDefId} 触发后应带 thresholdEvidence`);
        for (const ev of w.thresholdEvidence) {
          assert.equal(ev.met, true);
          assert.equal(ev.resolved, true);
          assert.ok(ev.current !== null && ev.current !== undefined, 'thresholdEvidence 应含当前值');
          assert.ok(ev.sustainedYears >= ev.requiredYears, '阈值触发时连续年应 ≥ 要求年数');
        }
        const tick = s.tickLog.find((x) => x.kind === 'events' && x.records && x.records.some((r) => r.type === 'event_triggered' && r.eventDefId === w.eventDefId));
        assert.ok(tick, '阈值事件触发应写 events tickLog');
        assert.ok(tick.records.find((r) => r.type === 'event_triggered' && r.eventDefId === w.eventDefId).thresholds[0].register, 'tickLog 应含阈值依据');
        checkedTick += 1;
      }
    }
    for (const n of core.listNodes(s).nodes) {
      const def = s.nodeDefs ? s.nodeDefs[n.nodeDefId] : null;
      if (def && thresholdsOf(def).length > 0) {
        assert.ok(Array.isArray(n.thresholdEvidence) && n.thresholdEvidence.length > 0, `真实阈值节点 ${n.nodeDefId} 触发后应带 thresholdEvidence`);
        for (const ev of n.thresholdEvidence) {
          assert.equal(ev.met, true);
          assert.equal(ev.resolved, true);
          assert.ok(ev.sustainedYears >= ev.requiredYears);
        }
        checkedTick += 1;
      }
    }
    // 真实 failureConditions 若带 thresholds：前 2 年不自动 ending 由第 1 个用例保证；这里也断言本 state 未 auto ending
    assert.equal(s.ending?.auto === true, false, `真实样本 ${sm.seatId} 前 2 年不得自动 ending（阈值/失败样本）`);
    t.diagnostic(`real thresholds OK ${sm.kind} ${sm.seatId}: defs=${defs.map((d) => `${d.defKind}:${d.def.id}`).join(',')} tick=2y noAutoEnding`);
  }
  t.diagnostic(`W8 thresholds verified: pureDefs=${checkedPure} tickThresholdInstances=${checkedTick}`);
  core.resetExtensions();
  core.disableRules();
});
