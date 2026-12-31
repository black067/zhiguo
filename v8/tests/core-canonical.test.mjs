// 《执国》v8.1 内核 W0 集成测试：真实 canonical（v8/src/content/canonical/index.js）。
// canonical 未落盘时诚实 skip（不假装通过）；落盘后必须通过。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

test('真实 canonical：ensureCanonical/registerCanonical 归一化 + 默认 createGame（canonical 未落盘则 skip）', async (t) => {
  core.resetCanonical();
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    if (e && e.code === 'E_CANONICAL_UNAVAILABLE') {
      t.skip('canonical 尚未落盘（E_CANONICAL_UNAVAILABLE）');
      return;
    }
    throw e;
  }
  assert.ok(canon.seats.length >= 1, 'canonical 应可枚举席位');
  t.diagnostic(`canonical seats=${canon.seats.length} areas=${canon.areas.length} subregions=${canon.subregions.length} entryPeriods=${canon.entryPeriods.length}`);
  assert.equal(canon.entryPeriods.length, 10);
  assert.equal(canon.baseBands.length, 6);
  assert.deepEqual(canon.baseBands.map((b) => b.periodYears), [250, 50, 25, 20, 10, 5]);
  assert.deepEqual(canon.baseBands.map((b) => b.id), ['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);
  assert.equal(canon.timeline.mainEndYear, 1900);
  assert.equal(canon.extensionBand.endYear, 2000);
  assert.equal(canon.areas.length, 13);
  assert.equal(canon.subregions.length, 54);
  // 不强制 canonical 完成度（120 席属 canonical/coverage 测试的职责），但若已是完整号表则顺带断言。
  if (canon.seats.length === 120) {
    t.diagnostic('canonical 席位 120：通过枚举');
  }
  // 取第一个席位：createGame 默认路径（不传 canonical）应工作
  const seat = canon.seats[0];
  const state = core.createGame({ seatId: seat.id, seed: 11 });
  assert.equal(state.seatId, seat.id);
  assert.equal(state.entryYear, seat.entryYear);
  assert.equal(state.currentYear, seat.entryYear);
  assert.equal(state.worldMode, 'historical_mixed');
  const clock = core.getClock(state);
  assert.equal(clock.year, seat.entryYear);
  assert.equal(state.time.terminal, false);
  // 推进一拍并往返存读档
  core.advancePeriod(state);
  const json = core.serializeGame(state);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json);
  assert.deepEqual(back, state);
  t.diagnostic(`seat=${seat.id} entryYear=${seat.entryYear} → ${state.currentYear} periodIndex=${state.time.periodIndex}`);
});

test('真实 canonical：全部席位 createGame 可创建 + 多入局年 entryOptions 可用（canonical 未落盘则 skip）', async (t) => {
  core.resetCanonical();
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    if (e && e.code === 'E_CANONICAL_UNAVAILABLE') {
      t.skip('canonical 尚未落盘');
      return;
    }
    throw e;
  }
  let ok = 0;
  const multi = [];
  for (const seat of canon.seats) {
    const state = core.createGame({ seatId: seat.id, seed: 7 });
    assert.equal(state.entryYear, seat.entryYear, `席位 ${seat.id} 入局年应来自 canonical`);
    assert.equal(state.entryPeriodIndex >= 0, true);
    ok += 1;
    if (seat.entryOptionsYears.length > 1) multi.push(seat);
  }
  t.diagnostic(`可创建席位：${ok}/${canon.seats.length}；多入局年席：${multi.length}`);
  assert.equal(ok, canon.seats.length);
  // 多入局年席：逐个 entryOption 都应可开局
  for (const seat of multi.slice(0, 12)) {
    for (const year of seat.entryOptionsYears) {
      const st = core.createGame({ seatId: seat.id, entryYear: year, seed: 1 });
      assert.equal(st.entryYear, year);
      assert.equal(st.seat.entryYear, year);
    }
  }
  // race: 世界模式三案可传
  for (const mode of core.WORLD_MODE_IDS) {
    const st = core.createGame({ seatId: canon.seats[0].id, worldMode: mode, seed: 1 });
    assert.equal(st.worldMode, mode);
  }
});
