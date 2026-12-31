// 《执国》v8.1 内核 W0 测试：时钟推进 / 拍长 / 拍界 / 代界 / 终年 / tick 顺序 / 唯一结算。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const FIXTURE = {
  WORLD_META: { version: 'fixture-clock', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [
    { id: 'seat.t.origin', name: '源起', entryYear: -10000, areaId: 'OZ-A', subregionIds: ['SR-A'] },
    { id: 'seat.t.early', name: '早期', entryYear: -3000, areaId: 'OZ-A', subregionIds: ['SR-A'] },
    { id: 'seat.t.mid', name: '中段', entryYear: 1000, areaId: 'OZ-B', subregionIds: ['SR-B'] },
    { id: 'seat.t.edge', name: 'B3尾', entryYear: 1440, areaId: 'OZ-B', subregionIds: ['SR-B'] },
    { id: 'seat.t.late', name: '晚近', entryYear: 1800, areaId: 'OZ-B', subregionIds: ['SR-B'] },
  ],
};

function mk(seatId, extra = {}) {
  return core.createGame({ seatId, canonical: FIXTURE, ...extra });
}

test('advanceYear：推进一年，时钟/计数/tickLog 正确', () => {
  const s = mk('seat.t.early');
  assert.equal(s.currentYear, -3000);
  core.advanceYear(s);
  assert.equal(s.currentYear, -2999);
  assert.equal(s.time.year, -2999);
  assert.equal(s.time.bandId, 'B1');
  assert.equal(s.time.periodStartYear, -3000);
  assert.equal(s.time.periodEndYear, -2950);
  assert.equal(s.counters.annualTicks, 1);
  assert.equal(s.counters.yearsAdvanced, 1);
  assert.equal(s.status, 'active');
  assert.equal(s.tickLog.length, 1);
  assert.deepEqual(s.tickLog[0], {
    seq: 1,
    year: -2999,
    kind: 'year',
    stages: [
      { stage: 'flow', ran: false },
      { stage: 'events', ran: false },
      { stage: 'phi', ran: false },
      { stage: 'execution', ran: false },
    ],
  });
  core.advanceYear(s, { years: 3 });
  assert.equal(s.currentYear, -2996);
  assert.equal(s.counters.annualTicks, 4);
  assert.equal(s.tickLog.length, 4);
});

test('advancePeriod：完成当前拍（多档拍长 250/50/25/20/10/5），拍界结算一次', () => {
  // -3000 在 B1（50 年拍），拍 [−3000, −2950)
  const s = mk('seat.t.early');
  core.advancePeriod(s);
  assert.equal(s.currentYear, -2950);
  assert.equal(s.time.periodStartYear, -2950);
  assert.equal(s.time.periodEndYear, -2900);
  assert.equal(s.counters.periodsSettled, 1);
  assert.equal(s.settlement.lastSettledPeriodIndex, 36);
  assert.equal(s.tickLog.filter((x) => x.kind === 'period_settlement').length, 1);
  const settleEntry = s.tickLog.find((x) => x.kind === 'period_settlement');
  assert.equal(settleEntry.periodIndex, 36);
  assert.equal(settleEntry.startYear, -3000);
  assert.equal(settleEntry.endYear, -2950);
  assert.equal(settleEntry.year, -2950);
  // 拍界结算发生在 -2950 的年度 tick 之后
  const idx = s.tickLog.indexOf(settleEntry);
  assert.equal(s.tickLog[idx - 1].kind, 'year');
  assert.equal(s.tickLog[idx - 1].year, -2950);
  // 跨代界：-3000(gen233) → -2950(gen235)，应检查 gen 234、235 两次
  assert.equal(s.time.generation, 235);
  assert.equal(s.counters.generationsChecked, 2);
  assert.equal(s.tickLog.filter((x) => x.kind === 'generation_check').length, 2);
  assert.deepEqual(s.tickLog.filter((x) => x.kind === 'generation_check').map((x) => x.generation), [234, 235]);
  // 再推进一拍
  core.advancePeriod(s);
  assert.equal(s.currentYear, -2900);
  assert.equal(s.counters.periodsSettled, 2);
  assert.equal(s.settlement.lastSettledPeriodIndex, 37);
});

test('档尾部分拍：B3 500–1450 的 20 年拍从档起点对齐，1440–1450 为 10 年拍；跨档后拍长切换', () => {
  // 1000 ∈ B3（拍长 20）：[1000, 1020)
  const mid = mk('seat.t.mid');
  assert.equal(mid.time.bandId, 'B3');
  assert.equal(mid.time.periodYears, 20);
  assert.equal(mid.time.periodStartYear, 1000);
  assert.equal(mid.time.periodEndYear, 1020);
  assert.equal(mid.time.periodIndex, 165); // 26 + 46 + 68 + (1000-500)/20=25
  // 1440 ∈ B3 最后一拍 [1440, 1450)：实际拍长 10
  const edge = mk('seat.t.edge');
  assert.equal(edge.entryYear, 1440);
  assert.equal(edge.time.bandId, 'B3');
  assert.equal(edge.time.periodYears, 20);
  assert.equal(edge.time.periodStartYear, 1440);
  assert.equal(edge.time.periodEndYear, 1450);
  assert.equal(edge.time.periodLength, 10);
  assert.equal(edge.time.periodIndex, 187); // 140 + (1440-500)/20 = 140+47
  assert.equal(edge.entryPeriod, 'E6'); // 入局年段按锚点：1440 ∈ [1200,1450) → E6
  core.advancePeriod(edge);
  assert.equal(edge.currentYear, 1450);
  assert.equal(edge.time.bandId, 'B4');
  assert.equal(edge.time.periodYears, 10);
  assert.equal(edge.time.periodStartYear, 1450);
  assert.equal(edge.time.periodEndYear, 1460);
  assert.equal(edge.time.periodIndex, 188); // 26+46+68+48
  assert.equal(edge.counters.periodsSettled, 1);
  assert.equal(edge.tickLog.find((x) => x.kind === 'period_settlement').periodIndex, 187);
  // B4/B5 边界 1750
  core.advanceToYear(edge, 1750);
  assert.equal(edge.time.bandId, 'B5');
  assert.equal(edge.time.periodYears, 5);
  assert.equal(edge.time.periodStartYear, 1750);
  assert.equal(edge.time.periodEndYear, 1755);
  assert.equal(edge.time.periodIndex, 218); // 188 + 30
  // 每个 5 年拍都结算：1450→1750 30 拍 + 140→1450 1 拍 + 1750 边界拍不算
  assert.equal(edge.counters.periodsSettled, 31);
  assert.equal(edge.settlement.lastSettledPeriodIndex, 217);
});

test('全时间轴：E0 源起走完主盘 = 248 拍、11900 年步，1900 终年停住', () => {
  const s = mk('seat.t.origin', { seed: 1 });
  assert.equal(s.entryPeriod, 'E0');
  assert.equal(s.time.bandId, 'B0');
  assert.equal(s.time.periodYears, 250);
  assert.equal(s.time.periodIndex, 0);
  assert.equal(s.time.totalPeriods, 248);
  assert.equal(s.world.terminalYear, 1900);
  assert.equal(s.rng.draws, 0);
  core.advancePeriod(s, { periods: 999 }); // 超过：截到终年
  assert.equal(s.currentYear, 1900);
  assert.equal(s.status, 'terminal');
  assert.equal(s.ended.reason, 'terminal_year');
  assert.equal(s.time.bandId, 'B5');
  assert.equal(s.time.periodIndex, 247);
  assert.equal(s.time.periodStartYear, 1895);
  assert.equal(s.time.periodEndYear, 1900);
  assert.equal(s.time.terminal, true);
  assert.equal(s.counters.periodsSettled, 248);
  assert.equal(s.counters.annualTicks, 11900);
  assert.equal(s.counters.yearsAdvanced, 11900);
  assert.equal(s.tickLog.filter((x) => x.kind === 'year').length, 11900);
  assert.equal(s.tickLog.filter((x) => x.kind === 'period_settlement').length, 248);
  // 每个结算拍序号唯一（每期关系份额唯一结算）
  const settled = s.tickLog.filter((x) => x.kind === 'period_settlement').map((x) => x.periodIndex);
  assert.equal(new Set(settled).size, 248);
  assert.equal(settled[0], 0);
  assert.equal(settled[247], 247);
  // 终年后不再推进（no-op，不抛错）
  const before = core.serializeGame(s);
  core.advanceYear(s, { years: 10 });
  core.advancePeriod(s);
  core.advance(s, { years: 5 });
  assert.equal(core.serializeGame(s), before);
  assert.equal(core.canAdvance(s), false);
  // 结构层推进不掷骰
  assert.equal(s.rng.draws, 0);
  assert.ok(s.rng.rolls.length === 0);
  // 日志里有终局记录
  assert.ok(s.log.some((l) => l.kind === 'terminal'));
});

test('advance/advanceToYear/advanceBeat/tick 入口与参数校验', () => {
  const s = mk('seat.t.late');
  assert.equal(s.time.periodIndex, 228); // 1800: 26+46+68+48+30+10
  core.advance(s); // 默认 1 年
  assert.equal(s.currentYear, 1801);
  core.advance(s, { years: 2 });
  assert.equal(s.currentYear, 1803);
  core.advanceBeat(s); // = advancePeriod
  assert.equal(s.currentYear, 1805);
  assert.equal(s.time.periodStartYear, 1805);
  core.tick(s, { periods: 2 });
  assert.equal(s.currentYear, 1815);
  core.advanceToYear(s, 1820);
  assert.equal(s.currentYear, 1820);
  // 不倒退
  core.advanceToYear(s, 1800);
  assert.equal(s.currentYear, 1820);
  // 超过终年截到终年
  core.advanceToYear(s, 9999);
  assert.equal(s.currentYear, 1900);
  assert.equal(s.status, 'terminal');
  assert.throws(() => core.advanceYear(s, { years: -1 }), (e) => e.code === 'E_YEAR_COUNT');
  assert.throws(() => core.advanceYear(s, { years: 1.5 }), (e) => e.code === 'E_YEAR_COUNT');
  assert.throws(() => core.advancePeriod(s, { periods: -1 }), (e) => e.code === 'E_PERIOD_COUNT');
  assert.throws(() => core.advanceToYear(s, 1900.5), (e) => e.code === 'E_TARGET_YEAR');
  assert.throws(() => core.advance(s, { years: 1, periods: 1 }), (e) => e.code === 'E_ADVANCE_OPTIONS');
  assert.throws(() => core.advance(s, { toYear: 'x' }), (e) => e.code === 'E_TARGET_YEAR');
  // 零步：no-op
  const t = mk('seat.t.late');
  core.advanceYear(t, { years: 0 });
  assert.equal(t.currentYear, 1800);
  assert.equal(t.tickLog.length, 0);
});

test('tick 顺序固定：年度 flow→events→phi→execution，然后 periodSettlement，然后 generationCheck', () => {
  const s = mk('seat.t.early'); // -3000：拍 [−3000,−2950)；代界在 -2980、-2950
  const calls = [];
  const hooks = {
    flow: () => calls.push('flow'),
    events: () => calls.push('events'),
    phi: () => calls.push('phi'),
    execution: () => calls.push('execution'),
    periodSettlement: (st, ctx) => calls.push(`periodSettlement:${ctx.periodIndex}`),
    generationCheck: (st, ctx) => calls.push(`generationCheck:${ctx.generation}`),
  };
  core.registerTickHooks(hooks);
  try {
    core.advanceToYear(s, -2949); // 先推进到 -2950 并结算拍 36，再推进 1 年到 -2949
  } finally {
    core.resetTickHooks();
  }
  // -2950 那一年的顺序：flow,events,phi,execution,periodSettlement,generationCheck（gen 235）
  const lastSettle = calls.lastIndexOf('periodSettlement:36');
  assert.ok(lastSettle > 0);
  assert.deepEqual(calls.slice(lastSettle - 4, lastSettle + 2), ['flow', 'events', 'phi', 'execution', 'periodSettlement:36', 'generationCheck:235']);
  // 代界 -2980（gen 234）也应触发一次
  assert.ok(calls.includes('generationCheck:234'));
  assert.ok(calls.includes('periodSettlement:36'));
  // tickLog 记录 ran:true
  const yearAtMinus2950 = s.tickLog.find((x) => x.kind === 'year' && x.year === -2950);
  assert.deepEqual(yearAtMinus2950.stages, [
    { stage: 'flow', ran: true },
    { stage: 'events', ran: true },
    { stage: 'phi', ran: true },
    { stage: 'execution', ran: true },
  ]);
  const settleEntry = s.tickLog.find((x) => x.kind === 'period_settlement');
  assert.equal(settleEntry.stages[0].ran, true);
  const genEntry = s.tickLog.find((x) => x.kind === 'generation_check' && x.generation === 235);
  assert.equal(genEntry.stages[0].ran, true);
  // 重置后 ran:false
  core.advanceYear(s, { years: 1 });
  const afterReset = s.tickLog[s.tickLog.length - 1];
  assert.equal(afterReset.kind, 'year');
  assert.equal(afterReset.stages[0].ran, false);
});

test('唯一结算：periodSettlement 钩子每期只跑一次（跨拍/长跳/读档后均不重复）', () => {
  const s = mk('seat.t.mid'); // 1000, B3, 20 年拍
  let count = 0;
  const seen = [];
  core.registerTickHooks({
    periodSettlement: (st, ctx) => {
      count += 1;
      seen.push(ctx.periodIndex);
    },
  });
  try {
    core.advancePeriod(s, { periods: 3 });
    assert.equal(count, 3);
    assert.deepEqual(seen, [165, 166, 167]);
    // 读档后继续：不重复结算已结算的拍
    const back = core.loadGame(core.serializeGame(s));
    core.advancePeriod(back, { periods: 2 });
    assert.equal(count, 5);
    assert.deepEqual(seen, [165, 166, 167, 168, 169]);
    // 每拍的 settle 条目不重复
    const settled = back.tickLog.filter((x) => x.kind === 'period_settlement').map((x) => x.periodIndex);
    assert.equal(new Set(settled).size, settled.length);
    assert.equal(settled.length, 5);
  } finally {
    core.resetTickHooks();
  }
});

test('事件层可掷骰：events 钩子内 rollEvent 消耗 RNG 并留痕；结构阶段默认不掷骰', () => {
  const s = mk('seat.t.origin', { seed: 'clock-test' });
  let rolls = 0;
  core.registerTickHooks({
    events: (st) => {
      const v = core.rollEvent(st, 'annual.probe');
      if (v >= 0) rolls += 1;
    },
  });
  try {
    core.advanceYear(s, { years: 10 });
  } finally {
    core.resetTickHooks();
  }
  assert.equal(rolls, 10);
  assert.equal(s.rng.draws, 10);
  assert.equal(s.rng.rolls.length, 10);
  assert.equal(s.tickLog.filter((x) => x.kind === 'year').length, 10);
  assert.equal(s.tickLog[s.tickLog.length - 1].stages[1].ran, true);
  // 同种子同操作可复现
  const a = mk('seat.t.origin', { seed: 'clock-test' });
  const b = mk('seat.t.origin', { seed: 'clock-test' });
  core.registerTickHooks({ events: (st) => core.rollEvent(st, 'annual.probe') });
  try {
    core.advancePeriod(a, { periods: 2 });
    core.advancePeriod(b, { periods: 2 });
  } finally {
    core.resetTickHooks();
  }
  assert.equal(core.serializeGame(a), core.serializeGame(b));
  // registerTickHooks 校验
  assert.throws(() => core.registerTickHooks({ bogus: () => {} }), (e) => e.code === 'E_HOOK_UNKNOWN');
  assert.throws(() => core.registerTickHooks({ flow: 123 }), (e) => e.code === 'E_OPTIONS_INVALID');
  assert.throws(() => core.registerTickHooks('nope'), (e) => e.code === 'E_OPTIONS_INVALID');
});

test('钩子抛错向上传播（不吞错、不静默）；reset 后可恢复', () => {
  const s = mk('seat.t.late');
  core.registerTickHooks({
    flow: () => {
      throw new Error('boom');
    },
  });
  try {
    assert.throws(() => core.advanceYear(s), /boom/);
  } finally {
    core.resetTickHooks();
  }
  const y = s.currentYear;
  core.advanceYear(s);
  assert.equal(s.currentYear, y + 1);
});
