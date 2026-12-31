// 《执国》v8.1 内核 W0 测试（状态/确定性/谓词/钩子/存档/LOD）。
// 用内联夹具（不依赖 canonical 文件内容）；真实 canonical 的集成测试在 core-canonical.test.mjs。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const FIXTURE = {
  WORLD_META: {
    version: 'fixture-w0',
    timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } },
  },
  SEATS: [
    { id: 'seat.test.origin', name: '测试·源起', entryYear: -10000, areaId: 'OZ-T1', subregionIds: ['SR-T1-A'] },
    { id: 'seat.test.early', name: '测试·早期', entryYear: -3000, areaId: 'OZ-T1', subregionIds: ['SR-T1-B'] },
    { id: 'seat.test.mid', name: '测试·中段', entryYear: 1000, areaId: 'OZ-T2', subregionIds: ['SR-T2-A'] },
    { id: 'seat.test.late', name: '测试·晚近', entryYear: 1800, areaId: 'OZ-T2', subregionIds: ['SR-T2-B'] },
    {
      id: 'seat.test.multi',
      name: '测试·多入局',
      entryYear: -1250,
      entryOptions: [{ year: -1250, bandId: 'B2' }, { year: -1046, bandId: 'B2' }],
      areaId: 'OZ-T1',
      subregionIds: ['SR-T1-A'],
    },
    { id: 'seat.test.edge', name: '测试·B3尾', entryYear: 1440, areaId: 'OZ-T2', subregionIds: ['SR-T2-A'] },
  ],
  OP_ZONES: [
    { id: 'OZ-T1', name: '测试一区', subregionIds: ['SR-T1-A', 'SR-T1-B'] },
    { id: 'OZ-T2', name: '测试二区', subregionIds: ['SR-T2-A', 'SR-T2-B'] },
  ],
  SUBREGIONS: [
    { id: 'SR-T1-A', name: '次区一甲', areaId: 'OZ-T1' },
    { id: 'SR-T1-B', name: '次区一乙', areaId: 'OZ-T1' },
    { id: 'SR-T2-A', name: '次区二甲', areaId: 'OZ-T2' },
    { id: 'SR-T2-B', name: '次区二乙', areaId: 'OZ-T2' },
  ],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
};

/** 新建一局（夹具 canonical）。 */
function mk(seatId = 'seat.test.early', extra = {}) {
  return core.createGame({ seatId, canonical: FIXTURE, ...extra });
}

test('createGame：状态骨架/默认值/入局年段/时钟快照', () => {
  const state = mk();
  assert.equal(state.meta.format, 'zhiguo-game-state');
  assert.equal(state.meta.schemaVersion, 1);
  assert.equal(state.meta.stage, 'W0');
  assert.equal(state.version, 1);
  assert.equal(state.seed, core.DEFAULT_SEED);
  assert.equal(state.worldMode, 'historical_mixed');
  assert.equal(state.seatId, 'seat.test.early');
  assert.equal(state.seat.name, '测试·早期');
  assert.equal(state.entryYear, -3000);
  assert.equal(state.entryPeriod, 'E1');
  assert.equal(state.currentYear, -3000);
  assert.equal(state.status, 'active');
  assert.equal(state.ended, null);
  assert.equal(state.time.year, -3000);
  assert.equal(state.time.bandId, 'B1');
  assert.equal(state.time.bandName, '早期国家');
  assert.equal(state.time.periodIndex, 36);
  assert.equal(state.time.periodStartYear, -3000);
  assert.equal(state.time.periodEndYear, -2950);
  assert.equal(state.time.periodYears, 50);
  assert.equal(state.time.generation, 233);
  assert.equal(state.world.terminalYear, 1900);
  assert.equal(state.world.centuryExtension, false);
  assert.deepEqual(state.lod.detailed, ['seat.test.early']);
  assert.equal(state.lod.playerLevel, 'L2');
  assert.equal(state.rng.draws, 0);
  assert.equal(state.rng.algorithm, 'mulberry32');
  // 集合骨架存在且为空
  for (const c of ['facts', 'registers', 'actors', 'relations', 'traditions', 'currents', 'programs', 'goalClusters', 'obligations', 'outcomes', 'events', 'networks', 'acknowledgements', 'coalitions', 'institutions', 'channels', 'venues', 'features']) {
    assert.deepEqual(state[c], {}, `集合 ${c} 应为空对象`);
  }
  assert.deepEqual(state.policies.clauses, {});
  assert.equal(state.settlement.lastSettledPeriodIndex, null);
  assert.equal(state.generationChecks.lastCheckedGeneration, null);
  assert.equal(state.log[0].kind, 'create_game');
  assert.deepEqual(state.tickLog, []);
  // 区域/次区域引用骨架
  assert.equal(state.areas['OZ-T1'].inSeat, true);
  assert.equal(state.areas['OZ-T2'].inSeat, false);
  assert.equal(state.subregions['SR-T1-B'].inSeat, true);
  assert.equal(state.subregions['SR-T2-A'].inSeat, false);
  assert.equal(state.seat.areaName, '测试一区');
  // getClock 派生
  const clock = core.getClock(state);
  assert.equal(clock.year, state.currentYear);
  assert.deepEqual(clock.worldBeat, { index: 36, startYear: -3000, endYear: -2950 });
  // getSummary（UI 只读摘要）
  const sum = core.getSummary(state);
  assert.equal(sum.yearLabel, '前3000年');
  assert.equal(sum.bandId, 'B1');
});

test('createGame：worldMode 三案 + 默认 + centuryExtension 终年', () => {
  for (const mode of ['historical_mixed', 'fictional_composite', 'strict_real']) {
    const s = mk('seat.test.early', { worldMode: mode });
    assert.equal(s.worldMode, mode);
  }
  const ext = mk('seat.test.late', { centuryExtension: true });
  assert.equal(ext.world.terminalYear, 2000);
  assert.equal(ext.bands.length, 7);
  assert.equal(ext.bands[6].id, 'EXT20');
  assert.equal(ext.time.totalPeriods, 268);
  core.advancePeriod(ext, { periods: 999 });
  assert.equal(ext.currentYear, 2000);
  assert.equal(ext.status, 'terminal');
  assert.equal(ext.time.bandId, 'EXT20');
  assert.equal(ext.counters.periodsSettled, 40); // 1800-1900 20 拍 + 1900-2000 20 拍
  assert.equal(ext.counters.annualTicks, 200);
});

test('createGame：非法输入抛 CoreError + 稳定 code', async () => {
  const bad = (fn) => {
    try {
      fn();
    } catch (e) {
      assert.ok(e instanceof core.CoreError, '应为 CoreError');
      assert.ok(typeof e.code === 'string' && e.code.startsWith('E_'), '应有 E_* code');
      return e;
    }
    assert.fail('应抛错');
  };
  assert.equal(bad(() => core.createGame({ canonical: FIXTURE })).code, 'E_SEAT_ID');
  assert.equal(bad(() => core.createGame({ seatId: 'seat.nope', canonical: FIXTURE })).code, 'E_SEAT_UNKNOWN');
  assert.equal(bad(() => mk('seat.test.early', { entryYear: -2999 })).code, 'E_ENTRY_YEAR_MISMATCH');
  assert.equal(bad(() => mk('seat.test.early', { entryYear: 1.5 })).code, 'E_ENTRY_YEAR_INVALID');
  assert.equal(bad(() => mk('seat.test.early', { worldMode: 'utopia' })).code, 'E_WORLD_MODE');
  assert.equal(bad(() => mk('seat.test.early', { seed: 1.5 })).code, 'E_SEED_INVALID');
  assert.equal(bad(() => mk('seat.test.early', { seed: NaN })).code, 'E_SEED_INVALID');
  assert.equal(bad(() => mk('seat.test.early', { seed: '' })).code, 'E_SEED_INVALID');
  assert.equal(bad(() => mk('seat.test.early', { seed: {} })).code, 'E_SEED_INVALID');
  assert.equal(bad(() => mk('seat.test.early', { centuryExtension: 'yes' })).code, 'E_OPTIONS_INVALID');
  // canonical 未加载（可能被其它测试文件注册过 → 先清空）
  core.resetCanonical();
  assert.equal(bad(() => core.createGame({ seatId: 'seat.test.early' })).code, 'E_CANONICAL_UNAVAILABLE');
  // 恢复默认 canonical 注册，避免影响同进程的其它测试文件（若 canonical 尚未落盘则保持未注册）
  try {
    await core.ensureCanonical();
  } catch (e) {
    if (!e || e.code !== 'E_CANONICAL_UNAVAILABLE') throw e;
  }
});

test('多入局年席：省略 entryYear 用席位默认；可传 entryOptions 之一', () => {
  const a = mk('seat.test.multi');
  assert.equal(a.entryYear, -1250);
  assert.equal(a.entryPeriod, 'E1'); // 入局年段按锚点：-1250 ∈ [-3500,-1200)
  assert.equal(a.time.bandId, 'B1'); // 年代档按年份：-1250 ∈ B1 [-3500,-1200)
  const b = mk('seat.test.multi', { entryYear: -1046 });
  assert.equal(b.entryYear, -1046);
  assert.equal(b.entryPeriod, 'E2');
  assert.equal(b.seat.entryYear, -1046);
  assert.deepEqual(b.seat.entryOptionYears, [-1250, -1046]);
});

test('确定性 RNG：同种子同结果；事件层可掷骰且留痕；结构推进不掷骰', () => {
  const a = mk('seat.test.early', { seed: 424242 });
  const b = mk('seat.test.early', { seed: 424242 });
  assert.equal(core.serializeGame(a), core.serializeGame(b));
  assert.equal(a.rng.state, b.rng.state);
  // 结构推进（无事件钩子）不消耗随机数
  core.advancePeriod(a);
  core.advancePeriod(b);
  assert.equal(a.rng.draws, 0);
  assert.equal(core.serializeGame(a), core.serializeGame(b));
  // 事件层掷骰：同种子同序列
  const va = [core.rollEvent(a, 'harvest'), core.rollEvent(a, 'plague'), core.rollEvent(a, 'discovery')];
  const vb = [core.rollEvent(b, 'harvest'), core.rollEvent(b, 'plague'), core.rollEvent(b, 'discovery')];
  assert.deepEqual(va, vb);
  assert.equal(a.rng.draws, 3);
  assert.equal(a.rng.rolls.length, 3);
  assert.equal(a.rng.rolls[0].label, 'harvest');
  assert.ok(va.every((v) => v >= 0 && v < 1));
  assert.equal(a.log.filter((l) => l.kind === 'event_roll').length, 3);
  // 改种子 → 序列不同（分布；不保证每个值都不同，但状态/序列整体应不同）
  const c = mk('seat.test.early', { seed: 424243 });
  const vc = [core.rollEvent(c, 'harvest'), core.rollEvent(c, 'plague'), core.rollEvent(c, 'discovery')];
  assert.notDeepEqual(va, vc);
  // 字符串种子确定性
  const s1 = mk('seat.test.early', { seed: 'zhiguo' });
  const s2 = mk('seat.test.early', { seed: 'zhiguo' });
  assert.equal(s1.rng.state, s2.rng.state);
  assert.equal(core.rollEvent(s1, 'x'), core.rollEvent(s2, 'x'));
  // chanceEvent
  const d = mk('seat.test.early', { seed: 9 });
  const ev = core.chanceEvent(d, 0.5, 'plague');
  assert.equal(typeof ev, 'boolean');
  assert.equal(core.chanceEvent(d, 0, 'never'), false);
  assert.equal(core.chanceEvent(d, 1, 'always'), true);
  assert.throws(() => core.chanceEvent(d, 1.5, 'bad'), (e) => e.code === 'E_RNG_PROBABILITY');
  assert.throws(() => core.rollEvent(d, ''), (e) => e.code === 'E_RNG_LABEL');
  // 独立 PRNG 对象
  const r1 = core.createRng(5);
  const r2 = core.createRng(5);
  assert.deepEqual([r1.next(), r1.next(), r1.next()], [r2.next(), r2.next(), r2.next()]);
});

test('存档/读档：确定性往返一致 + 版本/格式校验', () => {
  const state = mk('seat.test.early', { seed: 77 });
  core.advancePeriod(state, { periods: 2 });
  core.applyEffectHook(state, { hook: 'add_fact', params: { fact_key: 'f.1', statement: '有仓储', evidence_refs: ['ev.1'] } });
  const json = core.serializeGame(state);
  assert.equal(json, core.saveGame(state));
  const env = JSON.parse(json);
  assert.equal(env.format, 'zhiguo-save');
  assert.equal(env.formatVersion, 1);
  assert.equal(env.stateSchemaVersion, 1);
  const back = core.loadGame(json);
  assert.deepEqual(back, state);
  assert.equal(core.serializeGame(back), json);
  assert.equal(core.deserializeGame(json).currentYear, state.currentYear);
  // 读档后继续推进 ≡ 原状态继续推进（可复现）
  const back2 = core.loadGame(json);
  core.advanceYear(back2, { years: 30 });
  core.advanceYear(state, { years: 30 });
  assert.equal(core.serializeGame(back2), core.serializeGame(state));
  // 信封对象也可读；裸 state 也可读（env 是推进前解析的，对应 back）
  assert.deepEqual(core.loadGame(env), back);
  assert.deepEqual(core.loadGame({ ...state }), state);
  // 版本/格式
  assert.equal((() => { try { core.loadGame({ ...env, formatVersion: 99 }); } catch (e) { return e.code; } })(), 'E_SAVE_VERSION');
  assert.equal((() => { try { core.loadGame({ ...env, format: 'v5-save' }); } catch (e) { return e.code; } })(), 'E_SAVE_FORMAT');
  assert.equal((() => { try { core.loadGame('{not json'); } catch (e) { return e.code; } })(), 'E_SAVE_FORMAT');
  assert.equal((() => { try { core.loadGame(null); } catch (e) { return e.code; } })(), 'E_SAVE_FORMAT');
  const broken = JSON.parse(json);
  delete broken.state.time;
  assert.equal((() => { try { core.loadGame(broken); } catch (e) { return e.code; } })(), 'E_STATE_INVALID');
  const v99 = JSON.parse(json);
  v99.state.meta.schemaVersion = 99;
  assert.equal((() => { try { core.loadGame(v99); } catch (e) { return e.code; } })(), 'E_STATE_VERSION');
  // cloneState 独立性
  const clone = core.cloneState(state);
  core.advanceYear(clone, { years: 5 });
  assert.notEqual(clone.currentYear, state.currentYear);
});

test('效果钩子：add_fact/remove_fact/set_flag/change_register + 谓词', () => {
  const s = mk();
  let r = core.applyEffectHook(s, { hook: 'add_fact', params: { fact_key: 'f.store', statement: '有粮仓', evidence_refs: ['ev.1'] } });
  assert.equal(r.status, 'applied');
  assert.equal(r.id, 'f.store');
  assert.equal(s.facts['f.store'].statement, '有粮仓');
  assert.equal(core.evaluatePredicate(s, { kind: 'fact', key: 'f.store' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'fact', key: 'f.none' }), false);
  core.applyEffectHook(s, { hook: 'remove_fact', params: { fact_key: 'f.store' } });
  assert.equal(core.evaluatePredicate(s, { kind: 'fact', key: 'f.store' }), false);
  // set_flag
  core.applyEffectHook(s, { hook: 'set_flag', params: { key: 'reform.education', value: 'enacted' } });
  assert.equal(core.evaluatePredicate(s, { kind: 'flag', key: 'reform.education', value: 'enacted' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'flag', key: 'reform.education' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'flag', key: 'reform.education', value: 'other' }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'flag', key: 'missing' }), false);
  assert.throws(() => core.applyEffectHook(s, { hook: 'set_flag', params: { key: 'x', value: { a: 1 } } }), (e) => e.code === 'E_HOOK_INVALID');
  // change_register（带单位领域量）
  r = core.applyEffectHook(s, { hook: 'change_register', params: { region: 'OZ-T1', register: 'food_stock', op: 'add', value: 100, unit: '月粮' } });
  assert.equal(r.status, 'applied');
  assert.equal(s.registers['OZ-T1'].food_stock.value, 100);
  core.applyEffectHook(s, { hook: 'change_register', params: { region: 'OZ-T1', register: 'food_stock', op: 'add', value: 20, unit: '月粮' } });
  assert.equal(s.registers['OZ-T1'].food_stock.value, 120);
  assert.equal(core.evaluatePredicate(s, { kind: 'quantity', region: 'OZ-T1', register: 'food_stock', op: 'gte', value: 120, unit: '月粮' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'quantity', region: 'OZ-T1', register: 'food_stock', op: 'gte', value: 120, unit: '吨' }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'quantity', region: 'OZ-T1', register: 'food_stock', op: 'lt', value: 120 }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'quantity', region: 'OZ-T2', register: 'food_stock', op: 'gte', value: 0 }), false);
  // 缺单位/单位不一致报错
  assert.throws(() => core.applyEffectHook(s, { hook: 'change_register', params: { region: 'OZ-T1', register: 'troops', op: 'add', value: 5 } }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, { hook: 'change_register', params: { region: 'OZ-T1', register: 'food_stock', op: 'add', value: 5, unit: '石' } }), (e) => e.code === 'E_HOOK_INVALID');
  // 复合谓词
  assert.equal(core.evaluatePredicate(s, { all: [{ kind: 'fact', key: 'nope' }, { kind: 'flag', key: 'reform.education' }] }), false);
  assert.equal(core.evaluatePredicate(s, { any: [{ kind: 'fact', key: 'nope' }, { kind: 'flag', key: 'reform.education' }] }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'not', of: { kind: 'fact', key: 'nope' } }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'and', of: [{ kind: 'year', op: 'eq', value: -3000 }, { kind: 'band', id: 'B1' }] }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'or', of: [{ kind: 'year', op: 'gt', value: 0 }, { kind: 'entry_period', id: 'E1' }] }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'world_mode', id: 'historical_mixed' }), true);
  assert.equal(core.evaluatePredicate(s, [{ kind: 'band', id: 'B1' }, true]), true);
  assert.equal(core.query(s, { kind: 'year', op: 'gte', value: -3000 }), true);
  // 未知谓词 → 抛错（不静默 false）
  assert.throws(() => core.evaluatePredicate(s, { kind: 'mystery' }), (e) => e.code === 'E_PREDICATE_UNKNOWN');
  assert.throws(() => core.evaluatePredicate(s, null), (e) => e.code === 'E_PREDICATE_INVALID');
  assert.throws(() => core.evaluatePredicate(s, { kind: 'year', op: 'approx', value: 0 }), (e) => e.code === 'E_PREDICATE_INVALID');
});

test('效果钩子：program → goal_claim(genealogy.program_refs) → link/interpret/deviate 挂点', () => {
  const s = mk();
  // add_program 必须带 emic_name + 非空 evidence_refs
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_program', params: { programId: 'prog.p1', evidence_refs: ['ev.1'] } }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_program', params: { programId: 'prog.p1', emic_name: '变法', evidence_refs: [] } }), (e) => e.code === 'E_HOOK_INVALID');
  let r = core.applyEffectHook(s, {
    hook: 'add_program',
    params: {
      programId: 'prog.p1',
      emic_name: '变法',
      gloss: '当时人自称的变法主张',
      source_current_refs: ['cur.1'],
      tradition_refs: ['trad.1'],
      goals: ['富国', '强兵'],
      means: ['整军', '课税'],
      timetable: '十年',
      supporters: ['actor.a'],
      bearers: ['士人'],
      regionRefs: ['OZ-T1'],
      evidence_refs: ['ev.1'],
      provenance: 'fixture',
    },
  });
  assert.equal(r.status, 'applied');
  assert.equal(r.id, 'prog.p1');
  const prog = s.programs['prog.p1'];
  assert.equal(prog.emic_name, '变法');
  assert.equal(prog.status, 'emergent');
  assert.equal(prog.program_id, 'prog.p1');
  assert.deepEqual(prog.goals, ['富国', '强兵']);
  assert.equal(core.evaluatePredicate(s, { kind: 'program_active', programId: 'prog.p1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'program_active', programId: 'prog.p1', region: 'OZ-T1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'program_active', programId: 'prog.p1', region: 'OZ-T2' }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'program_backed_by', programId: 'prog.p1', actor: 'actor.a' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'program_backed_by', programId: 'prog.p1', actor: 'actor.b' }), false);
  // goal_claim 必须带 genealogy.program_refs（数组）
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_goal_claim', params: { goalId: 'goal.1', statement: '保民' } }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_goal_claim', params: { goalId: 'goal.1', statement: '保民', genealogy: {} } }), (e) => e.code === 'E_HOOK_INVALID');
  r = core.applyEffectHook(s, {
    hook: 'add_goal_claim',
    params: {
      goalId: 'goal.1',
      statement: '足食足兵而民信之',
      genealogy: { program_refs: ['prog.p1'], current_refs: ['cur.1'], coalition_interests: ['士人'], external_pressures: ['邻国'] },
      supporters: ['actor.a'],
      payers: ['小农'],
      criteria: ['仓廪实', '兵可用'],
      evidence: ['ev.2'],
    },
  });
  assert.equal(r.status, 'applied');
  assert.equal(r.id, 'goal.1');
  const clusterId = r.clusterId;
  assert.equal(s.goalClusters[clusterId].claims[0].goalId, 'goal.1');
  assert.equal(s.goalClusters[clusterId].claims[0].test_state, 'untested');
  assert.deepEqual(s.goalClusters[clusterId].claims[0].genealogy.program_refs, ['prog.p1']);
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', programId: 'prog.p1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', programId: 'prog.other' }), false);
  // 重复 goalId
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_goal_claim', params: { goalId: 'goal.1', statement: 'x', genealogy: { program_refs: [] } } }), (e) => e.code === 'E_HOOK_INVALID');
  // 空 program_refs 是允许的（字段必填但可为空数组：无命名思潮/无纲领的社会）
  r = core.applyEffectHook(s, { hook: 'add_goal_claim', params: { goalId: 'goal.0', statement: '守祖灵之祀', genealogy: { program_refs: [] } } });
  assert.equal(r.status, 'applied');
  // link_program_goal：program 必须存在
  assert.throws(() => core.applyEffectHook(s, { hook: 'link_program_goal', params: { goalId: 'goal.0', programId: 'prog.nope' } }), (e) => e.code === 'E_HOOK_INVALID');
  r = core.applyEffectHook(s, { hook: 'link_program_goal', params: { goalId: 'goal.0', programId: 'prog.p1' } });
  assert.equal(r.status, 'applied');
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', goalId: 'goal.0', programId: 'prog.p1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'goal_program_refs', goalId: 'goal.0', programId: 'prog.other' }), false);
  assert.deepEqual(s.goalClusters[clusterId].claims[1].genealogy.program_refs, ['prog.p1']);
  // interpret / deviate：改检验状态并留痕
  r = core.applyEffectHook(s, { hook: 'interpret_goal', params: { goalId: 'goal.1', reading: '足食者，足其民之食也', by: 'actor.a', tradition_refs: ['trad.1'] } });
  assert.equal(r.status, 'applied');
  assert.equal(s.goalClusters[clusterId].claims[0].test_state, 'reinterpreted');
  assert.equal(s.goalClusters[clusterId].claims[0].interpretations[0].reading, '足食者，足其民之食也');
  r = core.applyEffectHook(s, { hook: 'deviate_goal', params: { goalId: 'goal.1', reason: '战事起，先征发' } });
  assert.equal(s.goalClusters[clusterId].claims[0].test_state, 'broken');
  assert.equal(core.evaluatePredicate(s, { kind: 'exists', collection: 'programs', id: 'prog.p1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'exists', collection: 'programs', id: 'prog.nope' }), false);
  // dissolve_program
  core.applyEffectHook(s, { hook: 'dissolve_program', params: { programId: 'prog.p1', reason: '被收编' } });
  assert.equal(s.programs['prog.p1'].status, 'dissolved');
  assert.equal(core.evaluatePredicate(s, { kind: 'program_active', programId: 'prog.p1' }), false);
});

test('效果钩子：H 后果条目（两档叙述同源）/政策条款/义务/行动者/承认/联盟/节点事件', () => {
  const s = mk();
  // H：谁承受、harms、两档叙述必填
  assert.throws(
    () => core.applyEffectHook(s, { hook: 'emit_consequence', params: { harms: ['失地'], text_concise: 'a', text_explicit: 'b' } }),
    (e) => e.code === 'E_HOOK_INVALID',
  );
  assert.throws(
    () => core.applyEffectHook(s, { hook: 'emit_consequence', params: { who_bears: ['民'], harms: ['失地'], text_concise: 'a' } }),
    (e) => e.code === 'E_HOOK_INVALID',
  );
  let r = core.applyEffectHook(s, {
    hook: 'emit_consequence',
    params: {
      who_orders: '执政席',
      who_executes: '地方吏',
      who_bears: ['失地小农', '未被计入的佃户'],
      harms: ['失地', '迁徙'],
      magnitude: { value: '约三千户', basis: 'fixture' },
      text_concise: '圈地之后，三千户失去土地。',
      text_explicit: '圈地之后，三千户失去土地，其中佃户未入册。',
      text_tier: 'concise',
      mechanism_effects: ['add_obligation'],
      evidence_refs: ['ev.h1'],
    },
  });
  assert.equal(r.status, 'applied');
  assert.equal(r.id, 'h.1');
  const h = s.outcomes['h.1'];
  assert.equal(h.text_tier, 'concise');
  assert.equal(h.text_concise, '圈地之后，三千户失去土地。');
  assert.equal(h.text_explicit, '圈地之后，三千户失去土地，其中佃户未入册。');
  assert.deepEqual(h.mechanism_effects, ['add_obligation']); // 两档叙述共用同一机制效果
  assert.deepEqual(h.who_bears, ['失地小农', '未被计入的佃户']);
  assert.equal(h.who_orders, '执政席');
  assert.equal(h.who_executes, '地方吏');
  assert.equal(h.addedYear, s.currentYear);
  assert.throws(
    () => core.applyEffectHook(s, { hook: 'emit_consequence', params: { who_bears: ['民'], harms: ['x'], text_concise: 'a', text_explicit: 'b', text_tier: 'graphic' } }),
    (e) => e.code === 'E_HOOK_INVALID',
  );

  // 政策条款：在行 → 撤销（保留历史）
  r = core.applyEffectHook(s, {
    hook: 'add_policy_clause',
    params: { clauseId: 'clause.land.1', policyTemplateRef: 'policy.land.clearance', executors: ['actor.a'], program_refs: ['prog.p1'], text: '清丈田亩' },
  });
  assert.equal(r.status, 'applied');
  assert.equal(r.id, 'clause.land.1');
  const clause = s.policies.clauses['clause.land.1'];
  assert.equal(clause.status, 'in_force');
  assert.equal(clause.policyRef, 'policy.land.clearance');
  assert.equal(clause.enactedYear, -3000);
  assert.equal(clause.history.length, 1);
  core.applyEffectHook(s, { hook: 'revoke_policy_clause', params: { clauseId: 'clause.land.1', reason: '执行受阻' } });
  assert.equal(clause.status, 'revoked');
  assert.equal(clause.history.length, 2);
  core.applyEffectHook(s, { hook: 'revoke_policy_clause', params: { clauseId: 'clause.land.1' } });
  assert.equal(clause.history.length, 2); // 重复撤销不重复记账
  assert.throws(() => core.applyEffectHook(s, { hook: 'revoke_policy_clause', params: { clauseId: 'clause.none' } }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_policy_clause', params: { text: '无模板引用' } }), (e) => e.code === 'E_HOOK_INVALID');

  // 义务
  r = core.applyEffectHook(s, { hook: 'add_obligation', params: { obligationId: 'obl.1', instance: 'rel.1', type: '徭役', terms: '岁役三十日', duration: '三年', enforcement: '乡吏' } });
  assert.equal(r.status, 'applied');
  assert.equal(s.obligations['obl.1'].status, 'active');
  assert.equal(core.evaluatePredicate(s, { kind: 'obligation', type: '徭役' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'obligation', type: '徭役', instance: 'rel.1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'obligation', type: '徭役', instance: 'rel.2' }), false);

  // 行动者 + 位置谓词
  core.applyEffectHook(s, { hook: 'add_actor', params: { actorId: 'actor.1', name: '士绅', position: { region: 'OZ-T1', activity: 'agri', role: 'middleman' }, resources: ['土地', '文字'] } });
  assert.equal(core.evaluatePredicate(s, { kind: 'actor_position', actor: 'actor.1', region: 'OZ-T1' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'actor_position', actor: 'actor.1', role: 'middleman' }), true);
  assert.equal(core.evaluatePredicate(s, { kind: 'actor_position', actor: 'actor.1', region: 'OZ-T2' }), false);
  assert.equal(core.evaluatePredicate(s, { kind: 'actor_position', actor: 'actor.none' }), false);

  // 承认账（谁承认/否认，依据；不是支持率）
  r = core.applyEffectHook(s, { hook: 'modify_acknowledgement', params: { actor: '士人', basis: '天命', acknowledged: true } });
  assert.equal(r.status, 'applied');
  assert.equal(core.evaluatePredicate(s, { kind: 'acknowledged_by', polity: s.seatId, actor: '士人', basis: '天命' }), true);
  core.applyEffectHook(s, { hook: 'modify_acknowledgement', params: { actor: '僧人', basis: '戒律', acknowledged: false } });
  assert.equal(core.evaluatePredicate(s, { kind: 'acknowledged_by', actor: '僧人' }), false);
  assert.equal(s.acknowledgements['ack.2'].acknowledged, false);

  // 机构/渠道/联盟
  core.applyEffectHook(s, { hook: 'create_institution', params: { institutionId: 'inst.1', type: '书院', carrier: '士人', rules: '讲学' } });
  assert.equal(s.institutions['inst.1'].status, 'active');
  core.applyEffectHook(s, { hook: 'add_channel', params: { channelId: 'chan.1', type: '讲道', carrier: '僧团' } });
  assert.equal(s.channels['chan.1'].type, '讲道');
  core.applyEffectHook(s, { hook: 'add_coalition', params: { coalitionId: 'coal.1', actors: ['actor.1', 'actor.2'], basis: '共同反对清丈', program_refs: ['prog.p1'] } });
  assert.equal(s.coalitions['coal.1'].status, 'active');
  core.applyEffectHook(s, { hook: 'exit_coalition', params: { coalitionId: 'coal.1', reason: '被收买' } });
  assert.equal(s.coalitions['coal.1'].status, 'left');

  // 节点/事件
  core.applyEffectHook(s, { hook: 'create_node', params: { nodeId: 'node.1', title: '清丈之议', year: -2990 } });
  assert.equal(s.nodes['node.1'].year, -2990);
  core.applyEffectHook(s, { hook: 'trigger_event', params: { eventId: 'event.1', templateRef: 'event.harvest_failure' } });
  assert.equal(s.events['event.1'].year, s.currentYear);
  assert.equal(core.evaluatePredicate(s, { kind: 'exists', collection: 'nodes', id: 'node.1' }), true);
  // 新增 actor 后 remove：保留历史但不再计入位置
  core.applyEffectHook(s, { hook: 'remove_actor', params: { actorId: 'actor.1' } });
  assert.equal(s.actors['actor.1'].status, 'removed');
  assert.equal(core.evaluatePredicate(s, { kind: 'actor_position', actor: 'actor.1' }), false);
  // 每个已应用钩子都在 hookLog 留痕
  assert.ok(s.hookLog.length > 10);
  assert.ok(s.hookLog.some((x) => x.hook === 'emit_consequence' && x.status === 'applied' && x.id === 'h.1'));
});

test('效果钩子：禁用/未知/deferred/conditions/自定义注册', () => {
  const s = mk();
  // 禁用钩子
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_numeric_effect', params: { a: 1 } }), (e) => e.code === 'E_HOOK_FORBIDDEN');
  assert.throws(() => core.applyEffectHook(s, { hook: 'set_support_score', params: {} }), (e) => e.code === 'E_HOOK_FORBIDDEN');
  assert.throws(() => core.registerEffectHandler('add_numeric_effect', () => {}), (e) => e.code === 'E_HOOK_FORBIDDEN');
  // 未知/非法
  assert.throws(() => core.applyEffectHook(s, { hook: 'do_magic', params: {} }), (e) => e.code === 'E_HOOK_UNKNOWN');
  assert.throws(() => core.applyEffectHook(s, { hook: 'add_fact', params: [] }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, { params: {} }), (e) => e.code === 'E_HOOK_INVALID');
  assert.throws(() => core.applyEffectHook(s, null), (e) => e.code === 'E_HOOK_INVALID');
  // W0 未实现的规则型钩子：记 deferred，不改状态
  const snapshot = (st) =>
    JSON.stringify({
      currents: st.currents,
      programs: st.programs,
      actors: st.actors,
      goalClusters: st.goalClusters,
      policies: st.policies,
      obligations: st.obligations,
      outcomes: st.outcomes,
      events: st.events,
      nodes: st.nodes,
      traditions: st.traditions,
      flags: st.flags,
      relations: st.relations,
      registers: st.registers,
      facts: st.facts,
      acknowledgements: st.acknowledgements,
      coalitions: st.coalitions,
    });
  const before = snapshot(s);
  const r = core.applyEffectHook(s, { hook: 'spawn_current', params: { emic_name: '新学' } });
  assert.equal(r.status, 'deferred');
  assert.equal(s.currents['新学'], undefined);
  assert.deepEqual(s.currents, {});
  assert.equal(s.hookLog[s.hookLog.length - 1].status, 'deferred');
  assert.equal(core.isHookImplemented('add_fact'), true);
  assert.equal(core.isHookImplemented('spawn_current'), false);
  // 未实现的钩子不应改状态（只有 hookLog 留痕）
  assert.equal(snapshot(s), before);
  // conditions 为假 → skipped
  const skipped = core.applyEffectHook(s, { hook: 'set_flag', params: { key: 'late.only' }, conditions: { kind: 'year', op: 'gte', value: 1900 } });
  assert.equal(skipped.status, 'skipped');
  assert.equal(s.flags['late.only'], undefined);
  // conditions 为真 → applied
  const applied = core.applyEffectHook(s, { hook: 'set_flag', params: { key: 'early.only' }, conditions: { kind: 'year', op: 'lte', value: -3000 } });
  assert.equal(applied.status, 'applied');
  assert.equal(s.flags['early.only'], true);
  // 自定义注册（W1+ 规则模块的挂载点）；reset 后恢复 deferred
  core.registerEffectHandler('propagate_tradition', (st, p) => {
    st.flags[`tradition:${p.traditionRef}`] = 'translated';
    return { id: p.traditionRef };
  });
  assert.equal(core.isHookImplemented('propagate_tradition'), true);
  const custom = core.applyEffectHook(s, { hook: 'propagate_tradition', params: { traditionRef: 'trad.1' } });
  assert.equal(custom.status, 'applied');
  assert.equal(s.flags['tradition:trad.1'], 'translated');
  core.resetEffectHandlers();
  assert.equal(core.isHookImplemented('propagate_tradition'), false);
  const again = core.applyEffectHook(s, { hook: 'propagate_tradition', params: { traditionRef: 'trad.2' } });
  assert.equal(again.status, 'deferred');
  // 白名单常量导出
  assert.ok(core.HOOK_IDS.includes('add_program'));
  assert.ok(core.HOOK_IDS.includes('link_program_goal'));
  assert.ok(core.HOOK_IDS.includes('emit_consequence'));
  assert.equal(core.HOOK_IDS.length, 31);
  for (const id of core.IMPLEMENTED_HOOK_IDS) assert.ok(core.HOOK_IDS.includes(id), `IMPLEMENTED ${id} 应在 HOOK_IDS`);
});

test('LOD 占位：层级/选择/上限/玩家恒 L2', () => {
  const s = mk();
  let lod = core.getLod(s);
  assert.equal(lod.player, 'seat.test.early');
  assert.equal(lod.playerLevel, 'L2');
  assert.equal(lod.global, true);
  assert.deepEqual(lod.detailed, ['seat.test.early']);
  assert.equal(lod.levels.length, 4);
  assert.deepEqual(lod.levels.map((l) => l.id), ['L0', 'L1', 'L2', 'L3']);
  assert.equal(lod.limits.l2Max, 8);
  assert.equal(lod.limits.l1Max, 80);
  // 玩家席位自动补入 detailed
  lod = core.setLod(s, { detailed: ['peer.a', 'peer.b'], aggregate: ['far.a'], focus: ['site.x'] });
  assert.deepEqual(lod.detailed, ['seat.test.early', 'peer.a', 'peer.b']);
  assert.deepEqual(lod.aggregate, ['far.a']);
  assert.deepEqual(lod.focus, ['site.x']);
  // 上限
  assert.throws(() => core.setLod(s, { detailed: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] }), (e) => e.code === 'E_LOD_LIMIT'); // +玩家=9
  assert.throws(() => core.setLod(s, { aggregate: Array.from({ length: 81 }, (_, i) => `agg.${i}`) }), (e) => e.code === 'E_LOD_LIMIT');
  // 同一实体不能同时在 L2/L1
  assert.throws(() => core.setLod(s, { detailed: ['peer.a'], aggregate: ['peer.a'] }), (e) => e.code === 'E_LOD_INVALID');
  assert.throws(() => core.setLod(s, { detailed: 'nope' }), (e) => e.code === 'E_LOD_INVALID');
  assert.throws(() => core.setLod(s, { bogus: [] }), (e) => e.code === 'E_LOD_INVALID');
  assert.throws(() => core.setLod(s, { detailed: [1] }), (e) => e.code === 'E_LOD_INVALID');
  // 提升/降级占位
  lod = core.promoteToDetail(s, 'far.a');
  assert.ok(lod.detailed.includes('far.a'));
  assert.ok(!lod.aggregate.includes('far.a'));
  lod = core.demoteToAggregate(s, 'far.a');
  assert.ok(lod.aggregate.includes('far.a'));
  assert.throws(() => core.demoteToAggregate(s, s.seatId), (e) => e.code === 'E_LOD_PLAYER');
  assert.ok(core.getLod(s).focus.length === 1); // setLod 未覆盖 focus 时保留
  assert.ok(s.lodLog.length >= 3);
  assert.equal(s.lodLog[0].action, 'set');
});
