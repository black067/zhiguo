// 《执国》v8.1 W6 规则 v6 测试：结构阈值→事件/重要节点 v2 + 内容驱动的自动失败/崩解 v1 + AI v2（ending 后不出招）。
// 夹具（seat.w6.a，内联 events/nodes/failureConditions/registers）+ 真实 pack 自动发现（失败条件入口不误触发；真实节点若有则走一步）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w6-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [{ id: 'seat.w6.a', name: '测试席', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
  OP_ZONES: [{ id: 'OZ-01', name: '测试一区', subregionIds: ['SR-01-01'] }],
  SUBREGIONS: [{ id: 'SR-01-01', name: '测试次区', areaId: 'OZ-01' }],
  WORLD_MODES: [{ id: 'historical_mixed' }, { id: 'fictional_composite' }, { id: 'strict_real' }],
};

const H = (extra = {}) => ({
  who_orders: '执政席',
  who_executes: '书吏',
  who_bears: ['小农'],
  harms: ['失粮'],
  text_concise: '仓廪被减，小农受饥。',
  text_explicit: '仓廪被减，小农受饥，未入册的流民也受波及。',
  mechanism_effects: ['change_register'],
  evidence_refs: ['ev.w6.fixture'],
  ...extra,
});

/** 事件/节点/失败条件夹具；各测试传入所需定义。 */
function makeBundle(opts = {}) {
  const objects = {
    conditions: { crisis: true, calm: false, relief_ready: false },
    actors: [
      { id: 'actor.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } },
      { id: 'actor.people', name: '小农', position: { region: 'OZ-01', role: 'producer' } },
    ],
    venues: [{ id: 'venue.court', name: '朝议堂' }],
    facts: [{ fact_key: 'fact.w6.ready', statement: '仓储已核' }],
    registers: opts.registers ?? [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    events: opts.events ?? [],
    nodes: opts.nodes ?? [],
  };
  if (opts.failures !== undefined) objects.failureConditions = opts.failures;
  return { seat: { id: 'seat.w6.a', name: '测试席', entry_year: -221 }, dossier: { id: 'dossier.w6.a' }, objects };
}

function mkState(opts = {}) {
  core.disableRules();
  return core.createGame({ seatId: 'seat.w6.a', canonical: CANON, seed: opts.seed ?? 7, content: makeBundle(opts) });
}
const wins = (state, defId) => Object.values(state.eventWindows || {}).filter((w) => w.eventDefId === defId);
const nodesOf = (state, defId) => Object.values(state.nodeInstances || {}).filter((n) => n.nodeDefId === defId);
const grain = (state) => state.registers['OZ-01'].grain.value;

/** 标准阈值事件：grain ≤ 90 连续 2 年。 */
const thrEvent = (extra = {}) => ({
  id: 'event.thr_grain', name: '仓储见底之警', summary: 'fixture：grain 连续两年 ≤90 触发', windowYears: 1,
  thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 90, years: 2 }],
  precursor: ['仓储连续告急'],
  options: [{ id: 'open', label: '开仓平粜', effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' } }] }],
  defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'event.thr_grain.default', value: true } }], H: H({ text_concise: '未决而仓储自减。', text_explicit: '未决而仓储自减，小农受饥。' }) },
  ...extra,
});

/** 标准自动失败条件：crisis 且 grain ≤50（阈值持续 1 年）连续 2 年 → 自动 ending（fiscal_collapse）。 */
const FC = () => ({
  id: 'fc.grain_collapse', name: '仓廪崩解', kind: 'fiscal_collapse', description: 'fixture：仓储低于临界且持续 → 自动失败/崩解',
  appears_if: ['crisis'],
  thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 50, years: 1 }],
  yearsToTrigger: 2,
  evidence_refs: ['ev.w6.fixture'],
  whoBears: ['小农', '书吏'],
  consequences: {
    effects: [{ hook: 'set_flag', params: { key: 'fc.triggered', value: true } }],
    H: H({ text_concise: '仓廪崩解，小农失所。', text_explicit: '仓廪崩解，小农失所，书吏亦不得免。' }),
  },
});

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

// ---------------------------------------------------------------------------
// 1) 读入 / 形状
// ---------------------------------------------------------------------------
test('W6 读入：objects.failureConditions → state.failureConditions；events/nodes 阈值定义随事件/节点进 state；无失败定义不建字段', () => {
  const s = mkState({ failures: [FC()], events: [thrEvent()] });
  assert.ok(s.failureConditions && s.failureConditions['fc.grain_collapse'], 'failureConditions 应按 id 读入');
  assert.equal(s.failureConditions['fc.grain_collapse'].name, '仓廪崩解');
  assert.equal(s.failureConditions['fc.grain_collapse'].kind, 'fiscal_collapse');
  assert.equal(s.meta.content.counts.failureConditions, 1);
  assert.equal(s.eventDefs['event.thr_grain'].thresholds[0].register, 'grain');
  // 无 failureConditions 的包：不建 state.failureConditions / failureState / counters.failures
  const s2 = mkState({ events: [thrEvent()] });
  assert.equal(Object.keys(s2.failureConditions ?? {}).length, 0);
  assert.equal(s2.failureState, undefined);
  assert.equal(s2.counters.failures, undefined);
  assert.equal(s2.meta.content.counts.failureConditions, 0);
  // 只读 API 无定义 → no-op
  assert.equal(core.listFailureConditions(s2).status, 'none');
  assert.deepEqual(core.checkFailureConditions(s2).triggered, []);
  // 别名 bundle.failureDefs / failures 也接受；嵌套 objects 也接受
  const b3 = makeBundle({ failures: [FC()] });
  const s3 = core.createGame({ seatId: 'seat.w6.a', canonical: CANON, seed: 7, content: b3 });
  assert.ok(s3.failureConditions['fc.grain_collapse']);
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 2) 阈值持续 years → 触发事件窗口（含阈值依据、视图、tickLog、默认演化）
// ---------------------------------------------------------------------------
test('W6 阈值触发（持续 2 年）：grain≤90 连续 2 年 → 窗口触发；thresholdEvidence/视图/tickLog/log 展示依据；到期默认演化', () => {
  const s = mkState({ events: [thrEvent()] });
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // -220：第 1 年满足（1/2）→ 不触发
  assert.equal(wins(s, 'event.thr_grain').length, 0, '仅满足 1 年不应触发（years=2）');
  let st = core.listThresholdStates(s);
  assert.equal(st.count, 1);
  assert.equal(st.thresholds[0].register, 'grain');
  assert.equal(st.thresholds[0].met, true);
  assert.equal(st.thresholds[0].sinceYear, -220);
  assert.equal(st.thresholds[0].sustainedYears, 1);
  assert.equal(st.thresholds[0].requiredYears, 2);
  assert.equal(st.thresholds[0].satisfied, false);
  // 同一年重复评估不重复计时
  const sameYear = core.evaluateThresholds(s, s.eventDefs['event.thr_grain'], -220, 'event', { commit: true });
  assert.equal(sameYear.details[0].sustainedYears, 1, '同一年重复评估不应把持续年数加成 2');
  assert.equal(sameYear.ok, false);
  assert.equal(wins(s, 'event.thr_grain').length, 0);
  core.advanceYear(s); // -219：第 2 年满足（2/2）→ 触发
  const w = wins(s, 'event.thr_grain');
  assert.equal(w.length, 1, '连续满足 2 年应触发事件窗口');
  assert.equal(w[0].triggeredYear, -219);
  assert.equal(w[0].dueYear, -218);
  assert.equal(w[0].status, 'pending');
  assert.equal(w[0].thresholdEvidence.length, 1);
  const ev = w[0].thresholdEvidence[0];
  assert.equal(ev.register, 'grain');
  assert.equal(ev.region, 'OZ-01');
  assert.equal(ev.op, 'lte');
  assert.equal(ev.value, 90);
  assert.equal(ev.current, 85);
  assert.equal(ev.unit, '石');
  assert.equal(ev.requiredYears, 2);
  assert.equal(ev.sustainedYears, 2);
  assert.equal(ev.sinceYear, -220);
  assert.equal(ev.met, true);
  // 视图
  const view = core.listEventWindows(s).windows[0];
  assert.equal(view.windowId, w[0].windowId);
  assert.equal(view.thresholdEvidence.length, 1);
  assert.equal(view.thresholdEvidence[0].register, 'grain');
  assert.equal(view.thresholdEvidence[0].sustainedYears, 2);
  // tickLog / state.log 依据
  const yearEntry = s.tickLog.filter((x) => x.kind === 'events' && x.year === -219)[0];
  assert.ok(yearEntry, 'events tickLog 应有 -219 条目');
  const trg = yearEntry.records.find((r) => r.type === 'event_triggered' && r.eventDefId === 'event.thr_grain');
  assert.ok(trg, 'events tickLog 应记录 event_triggered');
  assert.equal(trg.thresholds[0].register, 'grain');
  assert.equal(trg.thresholds[0].sustainedYears, 2);
  const logEntry = s.log.find((l) => l.kind === 'event_triggered' && l.eventDefId === 'event.thr_grain');
  assert.ok(logEntry && Array.isArray(logEntry.thresholds) && logEntry.thresholds[0].sinceYear === -220, 'state.log event_triggered 应带阈值依据');
  // 触发后连续年重置：下一年仍 ≤90 → 重新计 1/2，不再触发
  core.advanceYear(s); // -218：窗口 dueYear -218 → 到期自动默认演化
  assert.equal(wins(s, 'event.thr_grain').length, 1);
  assert.equal(wins(s, 'event.thr_grain')[0].status, 'auto');
  assert.equal(s.flags['event.thr_grain.default'], true);
  const auto = s.tickLog.find((x) => x.kind === 'events' && x.year === -218 && x.records.some((r) => r.type === 'event_auto_resolved'));
  assert.ok(auto, '到期默认演化应写 events tickLog');
  // 重置后再计：-218 窗口仍在 pending（到期年）→ 该定义本轮不评估；-217 重新起算（1/2）；-216 → 2/2 再次触发（默认可重复）
  core.advanceYear(s); // -217
  assert.equal(wins(s, 'event.thr_grain').length, 1, '窗口到期解决后的第一年重新起算（1/2），不应立即再次触发');
  assert.equal(core.listThresholdStates(s).thresholds[0].sinceYear, -217);
  core.advanceYear(s); // -216 → 2/2
  assert.equal(wins(s, 'event.thr_grain').length, 2, '重置后连续满足 2 年应可再次触发（默认 repeatable）');
  assert.equal(wins(s, 'event.thr_grain')[1].triggeredYear, -216);
  assert.equal(wins(s, 'event.thr_grain')[1].thresholdEvidence[0].sinceYear, -217);
  // 操作符 gte/lte/gt/lt（只读评估，不写状态）
  const y = s.currentYear;
  const g = grain(s);
  const opDef = (op, value) => ({ id: `op.${op}`, thresholds: [{ register: 'grain', region: 'OZ-01', op, value, years: 1 }] });
  assert.equal(core.evaluateThresholds(s, opDef('gte', g), y, 'event', { commit: false }).ok, true);
  assert.equal(core.evaluateThresholds(s, opDef('lte', g), y, 'event', { commit: false }).ok, true);
  assert.equal(core.evaluateThresholds(s, opDef('gt', g), y, 'event', { commit: false }).ok, false);
  assert.equal(core.evaluateThresholds(s, opDef('lt', g), y, 'event', { commit: false }).ok, false);
  assert.equal(core.evaluateThresholds(s, opDef('gt', g - 1), y, 'event', { commit: false }).ok, true);
  assert.equal(core.evaluateThresholds(s, opDef('lt', g + 1), y, 'event', { commit: false }).ok, true);
});

// ---------------------------------------------------------------------------
// 3) 中断重置
// ---------------------------------------------------------------------------
test('W6 阈值持续年：中断（不满足）→ reset sinceYear；之后重新连续计满才触发', () => {
  const s = mkState({ events: [thrEvent()] });
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // -220：met since -220 (1/2)
  let t = core.listThresholdStates(s).thresholds[0];
  assert.equal(t.sinceYear, -220);
  assert.equal(t.sustainedYears, 1);
  // 中断：-219 回升到 95（>90）
  s.registers['OZ-01'].grain.value = 95;
  core.advanceYear(s); // -219
  t = core.listThresholdStates(s).thresholds[0];
  assert.equal(t.met, false, '不满足 → met=false（中断）');
  assert.equal(t.sinceYear, null, '中断应清 sinceYear');
  assert.equal(t.sustainedYears, 0);
  assert.equal(wins(s, 'event.thr_grain').length, 0);
  // 重新满足：-218 起重新计时
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // -218：met since -218 (1/2)
  t = core.listThresholdStates(s).thresholds[0];
  assert.equal(t.met, true);
  assert.equal(t.sinceYear, -218, '中断后应从重新满足的年份起算，而非沿用旧 sinceYear');
  assert.equal(t.sustainedYears, 1);
  assert.equal(wins(s, 'event.thr_grain').length, 0);
  core.advanceYear(s); // -217：2/2 → 触发
  const w = wins(s, 'event.thr_grain');
  assert.equal(w.length, 1);
  assert.equal(w[0].triggeredYear, -217);
  assert.equal(w[0].dueYear, -216);
  assert.equal(w[0].thresholdEvidence[0].sinceYear, -218);
  assert.equal(w[0].thresholdEvidence[0].sustainedYears, 2);
});

// ---------------------------------------------------------------------------
// 4) 阈值 → 重要节点（pending → 2 步 → resolved + aftermath；阈值依据）
// ---------------------------------------------------------------------------
test('W6 阈值→重要节点：grain≤90 触发节点 → 2 步选项推进 → aftermath；listNodes 带 thresholdEvidence；tickLog 依据', () => {
  const nodeDef = {
    id: 'node.thr_reform', name: '仓制改革', summary: 'fixture：仓储阈值触发的重要节点', deadlineYears: 2,
    thresholds: [{ register: 'grain', region: 'OZ-01', op: 'lte', value: 90, years: 1 }],
    precursor: ['仓储告急', '粮价腾贵'],
    steps: [
      { id: 's1', prompt: '是否改革仓制？', options: [
        { id: 'reform', label: '改革', executor: 'actor.clerks', effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'add', value: 10, unit: '石' } }] },
        { id: 'hold', label: '维持' },
      ], default: 'reform' },
      { id: 's2', prompt: '如何筹粮？', options: [
        { id: 'levy', label: '加征', conditions: ['relief_ready'], effects: [{ hook: 'set_flag', params: { key: 'node.levy', value: true } }] },
        { id: 'donate', label: '劝捐', effects: [{ hook: 'set_flag', params: { key: 'node.donate', value: true } }] },
      ], default: 'levy' },
    ],
    defaultOutcome: { effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 7, unit: '石' } }] },
    aftermath: { effects: [{ hook: 'set_flag', params: { key: 'node.thr_reform.done', value: true } }], H: H({ text_concise: '仓制改定，仓储渐复。', text_explicit: '仓制改定，仓储渐复，小农稍安。' }) },
  };
  const s = mkState({ nodes: [nodeDef] });
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // -220
  const insts = nodesOf(s, 'node.thr_reform');
  assert.equal(insts.length, 1, '阈值满足 → 节点应触发');
  assert.equal(insts[0].status, 'pending');
  assert.equal(insts[0].triggeredYear, -220);
  assert.equal(insts[0].dueYear, -218);
  assert.equal(insts[0].thresholdEvidence[0].register, 'grain');
  assert.equal(insts[0].thresholdEvidence[0].current, 85);
  const nv = core.listNodes(s).nodes[0];
  assert.equal(nv.thresholdEvidence.length, 1);
  assert.equal(nv.thresholdEvidence[0].op, 'lte');
  assert.equal(nv.stepCount, 2);
  assert.equal(nv.currentStep.options.length, 2);
  const tick = s.tickLog.filter((x) => x.kind === 'events' && x.year === -220)[0];
  const rec = tick.records.find((r) => r.type === 'node_triggered' && r.nodeDefId === 'node.thr_reform');
  assert.ok(rec && rec.thresholds && rec.thresholds[0].register === 'grain', 'tickLog node_triggered 应带阈值依据');
  // 步 1：显式选项 reform → grain +10
  const before = grain(s);
  const r1 = core.advanceNodeStep(s, { nodeId: insts[0].nodeId, optionId: 'reform' });
  assert.equal(r1.ok, true);
  assert.equal(r1.status, 'step');
  assert.equal(r1.stepIndex, 0);
  assert.equal(grain(s), before + 10);
  assert.equal(insts[0].status, 'active');
  // 步 2：default 'levy' 条件 relief_ready=false 不可用 → 回退首个可用 'donate'
  const r2 = core.advanceNodeStep(s, { nodeId: insts[0].nodeId });
  assert.equal(r2.ok, true);
  assert.equal(r2.status, 'resolved');
  assert.equal(r2.optionId, 'donate');
  assert.equal(r2.defaulted, true);
  assert.equal(insts[0].status, 'resolved');
  assert.equal(s.flags['node.thr_reform.done'], true, 'aftermath 应生效');
  assert.ok(r2.aftermath && r2.aftermath.outcomes.length >= 1, 'aftermath H 应进入 r2.aftermath.outcomes');
  assert.ok(s.outcomes[r2.aftermath.outcomes[0]], 'aftermath H 的 outcome 应进入 state.outcomes');
  assert.equal(s.flags['node.levy'], undefined, '不可用的默认选项不应被应用');
});

// ---------------------------------------------------------------------------
// 5) 阈值与 appears_if / facts / flags 组合；未解析阈值 → 不触发（不造假）
// ---------------------------------------------------------------------------
test('W6 阈值+条件组合：阈值持续独立计时；appears_if/facts/flags 全满足才触发；缺失 register 阈值不触发并记 note', () => {
  const evCombo = {
    id: 'event.thr_combo', name: '阈值+事实+旗标', windowYears: 0,
    thresholds: [{ register: 'grain', region: 'OZ-01', op: 'gte', value: 70, years: 1 }],
    appears_if: ['crisis'], facts: ['fact.w6.ready'], flags: ['flag.w6.ok'],
    options: [{ id: 'a', label: 'A' }], defaultOutcome: {},
  };
  const evMissing = {
    id: 'event.thr_missing_reg', name: '缺失领域量', windowYears: 0,
    thresholds: [{ register: 'no_such_register', op: 'gte', value: 1, years: 1 }],
    options: [{ id: 'a', label: 'A' }], defaultOutcome: {},
  };
  const evBadOp = {
    id: 'event.thr_bad_op', name: '未知算子', windowYears: 0,
    thresholds: [{ register: 'grain', op: 'between', value: 1 }],
    options: [{ id: 'a', label: 'A' }], defaultOutcome: {},
  };
  const s = mkState({ events: [evCombo, evMissing, evBadOp] });
  s.registers['OZ-01'].grain.value = 75;
  // flags 未置 → appears/facts 满足但 flags 不满足 → 不触发；阈值连续年仍记录
  core.advanceYear(s); // -220
  assert.equal(wins(s, 'event.thr_combo').length, 0, 'flags 未满足不应触发');
  assert.equal(wins(s, 'event.thr_missing_reg').length, 0, '未解析阈值（缺 register）不应触发');
  assert.equal(wins(s, 'event.thr_bad_op').length, 0, '非法 op 不应触发');
  const t0 = core.listThresholdStates(s).thresholds.find((x) => x.key === 'event:event.thr_combo:0');
  assert.equal(t0.met, true);
  assert.equal(t0.sinceYear, -220);
  assert.ok(s.log.some((l) => l.kind === 'rule_note' && String(l.note || '').includes('threshold_unresolved')), '缺失 register 应记 rule_note（不静默）');
  // 置 flags → 下一年触发（阈值连续自 -220 起，sustained=2）
  s.flags['flag.w6.ok'] = true;
  core.advanceYear(s); // -219
  const w = wins(s, 'event.thr_combo');
  assert.equal(w.length, 1, 'appears_if+facts+flags 全满足后应触发');
  assert.equal(w[0].triggeredYear, -219);
  assert.equal(w[0].thresholdEvidence[0].sinceYear, -220);
  assert.equal(w[0].thresholdEvidence[0].sustainedYears, 2);
  // appears_if 不满足（crisis 临时 false）→ 不触发
  const s2 = mkState({ events: [evCombo] });
  s2.registers['OZ-01'].grain.value = 75;
  s2.flags['flag.w6.ok'] = true;
  s2.conditionTable.crisis = false;
  core.advanceYear(s2);
  core.advanceYear(s2);
  assert.equal(wins(s2, 'event.thr_combo').length, 0, 'appears_if 不满足不应触发（即使阈值满足）');
  // 条件未满足期间阈值仍连续计时（文档化语义）：恢复 crisis → 立即触发
  s2.conditionTable.crisis = true;
  core.advanceYear(s2); // -218
  assert.equal(wins(s2, 'event.thr_combo').length, 1);
  assert.equal(wins(s2, 'event.thr_combo')[0].thresholdEvidence[0].sinceYear, -220);
});

// ---------------------------------------------------------------------------
// 6) 自动失败/崩解：条件+阈值+持续年满足 → ending 写入 + 守卫 + 时间/继任
// ---------------------------------------------------------------------------
test('W6 自动失败/崩解：满足（crisis + grain≤50 + 连续 2 年）→ state.ending/state.ended、log/tickLog、whoBears/how/证据/后果；seat_ended 守卫；时间与继继续可用', async (t) => {
  core.disableRules();
  const s = mkState({ failures: [FC()] });
  s.registers['OZ-01'].grain.value = 40;
  // 触发前：列表呈现 not-yet 原因与持续年（只读，不写 ending）
  const l0 = core.listFailureConditions(s);
  assert.equal(l0.ok, true);
  assert.equal(l0.status, 'available');
  assert.equal(l0.count, 1);
  assert.equal(l0.alreadyEnded, false);
  assert.equal(l0.conditions[0].id, 'fc.grain_collapse');
  assert.equal(l0.conditions[0].met, true);
  assert.equal(l0.conditions[0].requiredYears, 2);
  assert.equal(l0.conditions[0].wouldTrigger, false);
  assert.equal(l0.conditions[0].thresholds[0].register, 'grain');
  assert.equal(l0.conditions[0].thresholds[0].current, 40);
  assert.equal(l0.confidence, undefined, '不应有置信度/分数类字段');
  core.advanceYear(s); // -220：连续 1/2 → 不触发
  assert.equal(s.ending ?? null, null, '未满 yearsToTrigger 不得自动 ending');
  assert.equal(s.ended, null);
  let l1 = core.listFailureConditions(s);
  assert.equal(l1.conditions[0].consecutiveYears, 1);
  assert.equal(l1.conditions[0].sinceYear, -220);
  assert.equal(l1.conditions[0].wouldTrigger, false);
  assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false, '未触发不应写 ending tickLog');
  core.advanceYear(s); // -219：连续 2/2 → 自动 ending
  const e = s.ending;
  assert.ok(e, '满足后应写 state.ending');
  assert.equal(e.declared, true);
  assert.equal(e.auto, true);
  assert.equal(e.kind, 'failure', '顶层 kind=failure（ENDING_KINDS 兼容）');
  assert.equal(e.failureKind, 'fiscal_collapse', '内容 kind 保留在 failureKind');
  assert.equal(e.failureConditionId, 'fc.grain_collapse');
  assert.equal(e.title, '仓廪崩解');
  assert.equal(e.year, -219);
  assert.equal(e.triggeredYear, -219);
  assert.equal(e.declaredBy, 'engine-auto');
  assert.equal(e.reason, 'auto_failure:fc.grain_collapse');
  assert.ok(String(e.summary).includes('仓储低于临界'));
  assert.deepEqual(e.evidence_refs, ['ev.w6.fixture']);
  assert.deepEqual(e.whoBears, ['小农', '书吏'], '承担者来自 whoBears + H.who_bears');
  assert.deepEqual(e.unaccounted, []);
  assert.equal(e.how.type, 'auto_failure');
  assert.equal(e.how.requiredYears, 2);
  assert.equal(e.how.consecutiveYears, 2);
  assert.equal(e.how.sinceYear, -220);
  assert.equal(e.how.thresholds[0].register, 'grain');
  assert.equal(e.how.thresholds[0].current, 40);
  assert.equal(e.how.conditions.find((c) => c.cond === 'crisis').ok, true);
  // 后果：effects + H 真实应用
  assert.equal(s.flags['fc.triggered'], true, 'failure consequences effects 应生效');
  assert.ok(Array.isArray(e.outcomes) && e.outcomes.length === 1, 'H 模板应生成 outcome');
  assert.ok(s.outcomes[e.outcomes[0]], 'outcome 应进入 state.outcomes');
  assert.ok(Array.isArray(e.effects) && e.effects.some((x) => x.hook === 'set_flag'), 'ending 应记录已应用 effects');
  assert.deepEqual(e.errors, []);
  // state.ended / log / tickLog / counters
  assert.equal(s.ended.reason, 'failure');
  assert.equal(s.ended.year, -219);
  assert.equal(s.ended.auto, true);
  assert.equal(s.ended.failureConditionId, 'fc.grain_collapse');
  assert.ok(s.log.some((l) => l.kind === 'ending_auto_failure' && l.failureConditionId === 'fc.grain_collapse'));
  const endTicks = s.tickLog.filter((x) => x.kind === 'ending');
  assert.equal(endTicks.length, 1, '触发时写一条 tickLog{kind:ending}');
  assert.equal(endTicks[0].year, -219);
  assert.equal(endTicks[0].records[0].type, 'ending_auto_failure');
  assert.equal(endTicks[0].records[0].failureKind, 'fiscal_collapse');
  assert.equal(endTicks[0].records[0].thresholds[0].register, 'grain');
  assert.equal(s.counters.failures.triggered, 1);
  // year.stages 不新增 ending 阶段（W0–W5 tick 结构不变）
  const yearTick = s.tickLog.find((x) => x.kind === 'year' && x.year === -219);
  assert.deepEqual(yearTick.stages.map((x) => x.stage), ['flow', 'events', 'phi', 'execution']);
  // 不写分数/排名/善良分
  for (const k of ['score', 'rank', 'total', 'goodness', 'good_score', 'moral_score']) assert.equal(k in e, false, `ending 不应含 ${k}`);
  // seat_ended 守卫
  const take = core.takePolicyProposal(s, { templateRef: 'policy.any' });
  assert.equal(take.ok, false);
  assert.equal(take.status, 'not_available');
  assert.equal(take.reason, 'seat_ended');
  assert.equal(core.policyFeasibilityReport(s).status, 'seat_ended');
  assert.deepEqual(core.listAvailablePolicyProposals(s), []);
  assert.equal(core.listGoalActions(s).ended, true, 'listGoalActions 应反映已结束（ended:true）');
  const gi = core.interpretGoalAction(s, { goalId: 'goal.any', reading: 'x' });
  assert.equal(gi.ok, false);
  assert.equal(gi.reason, 'seat_ended');
  // 时间可继续（advanceYear 不被 ending 阻止）
  const yBefore = s.currentYear;
  core.advanceYear(s);
  assert.equal(s.currentYear, yBefore + 1, '自动 ending 后时间仍可推进');
  assert.equal(s.tickLog.some((x) => x.kind === 'ending' && x.year !== -219), false, '后续年份不应重复触发 ending');
  assert.equal(s.ending.year, -219, 'ending 不被覆盖');
  // 显式 retireSeat/declareEnding 不覆盖自动 ending
  assert.equal(core.retireSeat(s, { reason: 'x' }).status, 'already_ended');
  assert.equal(core.declareEnding(s, { kind: 'collapse', reason: 'x' }).status, 'already_ended');
  assert.equal(s.ending.auto, true);
  // 历史/史评：ending 可读；失败触发能力可见；无总分键
  const hist = core.evaluateHistory(s);
  assert.equal(hist.ending.auto, true);
  assert.equal(hist.ending.failureKind, 'fiscal_collapse');
  assert.equal(hist.failureTriggers.available, true);
  assert.equal('totalScore' in hist, false);
  // 继任路径未被 seat_ended 拦住（有 canonical 时 planSuccession 应越过 seat_not_ended 检查）
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (err) {
    canon = null;
  }
  if (canon) {
    const plan = core.planSuccession(s, { canonical: canon });
    assert.notEqual(plan.reason, 'seat_not_ended', '自动 ending 后应视为已结束，继任路径可用');
    assert.notEqual(plan.status, 'invalid');
    const opts = core.listSuccessorOptions(s, { canonical: canon });
    assert.equal(opts.status === 'not_available' && opts.reason === 'invalid_state', false);
  } else {
    t.diagnostic('canonical 不可用：继任路径未验证（不影响 ending 断言）');
  }
});

// ---------------------------------------------------------------------------
// 7) 不误触发：未满足 / 未解析 / 无任何条件 / 缺 register / 非法 op → 永不触发
// ---------------------------------------------------------------------------
test('W6 自动失败不误触发：未解析条件、缺 register、非法 op、无条件定义 → 不写 ending；listFailureConditions 给出 missing 原因与持续年', () => {
  const fcs = [
    { id: 'fc.unresolved', name: '未解析条件', kind: 'collapse', appears_if: ['fact.does.not.exist'], yearsToTrigger: 1 },
    { id: 'fc.noreg', name: '缺失 register', kind: 'collapse', thresholds: [{ register: 'no_such_register', op: 'lte', value: 99 }], yearsToTrigger: 1 },
    { id: 'fc.badop', name: '非法 op', kind: 'collapse', thresholds: [{ register: 'grain', op: 'between', value: 1 }], yearsToTrigger: 1 },
    { id: 'fc.nocond', name: '无条件定义', kind: 'collapse' },
    { id: 'fc.notmet', name: '未满足阈值', kind: 'conquest', thresholds: [{ register: 'grain', op: 'lte', value: 10, years: 1 }], yearsToTrigger: 1 },
  ];
  const s = mkState({ failures: fcs });
  s.registers['OZ-01'].grain.value = 40; // 只有 fc.notmet 之外都不满足；fc.notmet 需 ≤10 → 不满足
  for (let i = 0; i < 3; i++) core.advanceYear(s);
  assert.equal(s.ending ?? null, null, '未满足/未解析/无条件定义均不得触发 ending');
  assert.equal(s.ended, null);
  assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false);
  assert.equal(s.log.some((l) => l.kind === 'ending_auto_failure'), false);
  const l = core.listFailureConditions(s);
  const byId = Object.fromEntries(l.conditions.map((c) => [c.id, c]));
  assert.equal(byId['fc.unresolved'].met, false);
  assert.ok(byId['fc.unresolved'].missing.some((m) => m.startsWith('condition_unresolved:fact.does.not.exist')), '未解析条件应报告 condition_unresolved');
  assert.equal(byId['fc.noreg'].met, false);
  assert.ok(byId['fc.noreg'].missing.some((m) => m.includes('register_missing:no_such_register')), '缺 register 应报告 threshold_unresolved/register_missing');
  assert.equal(byId['fc.badop'].met, false);
  assert.ok(byId['fc.badop'].missing.some((m) => m.includes('threshold_unresolved')), '非法 op 应报告未解析');
  assert.equal(byId['fc.nocond'].met, false);
  assert.ok(byId['fc.nocond'].missing.includes('no_conditions'), '无任何条件定义应报告 no_conditions（永不触发）');
  assert.equal(byId['fc.notmet'].met, false);
  assert.ok(byId['fc.notmet'].missing.some((m) => m.startsWith('threshold_unmet:grain')), '未满足阈值应报告 threshold_unmet');
  assert.equal(byId['fc.notmet'].kind, 'conquest');
  for (const c of l.conditions) assert.equal(c.wouldTrigger, false);
  // 未触发但已评估：持续年 0、sinceYear null
  assert.equal(byId['fc.unresolved'].consecutiveYears, 0);
  assert.equal(byId['fc.unresolved'].sinceYear, null);
  // 显式 check 也是 no-op（不写 ending）
  const chk = core.checkFailureConditions(s);
  assert.equal(chk.ok, true);
  assert.equal(chk.triggered.length, 0);
  assert.equal(s.ending ?? null, null);
  // 缺 register/非法 op 记 rule_note（不静默）
  assert.ok(s.log.some((l2) => l2.kind === 'rule_note' && String(l2.note || '').includes('threshold_unresolved')), '缺失 register 应记 rule_note');
  assert.ok(s.log.some((l2) => l2.kind === 'rule_note' && String(l2.note || '').includes('threshold_invalid')), '非法 op 应记 rule_note');
});

// ---------------------------------------------------------------------------
// 8) 无定义 no-op：W0–W5 tick 结构不变（无 ending 字段/无 tickLog 条目/无新状态字段）
// ---------------------------------------------------------------------------
test('W6 无定义 no-op：W0 无 content state 与 W5 无阈值 events state 的 tick 不变；真实 qin-han 无 failureConditions → 不写 ending/不建字段', async (t) => {
  // (a) W0（无 content，规则未启用）
  core.disableRules();
  const s0 = core.createGame({ seatId: 'seat.w6.a', canonical: CANON, seed: 7 });
  core.advanceYear(s0, { years: 2 });
  assert.equal(s0.tickLog.some((x) => x.kind === 'ending'), false);
  for (const yt of s0.tickLog.filter((x) => x.kind === 'year')) {
    assert.equal(yt.stages.length, 4);
    assert.ok(yt.stages.every((s) => s.ran === false), 'W0 state 无规则钩子运行（ran:false）');
  }
  assert.equal(s0.failureConditions, undefined);
  assert.equal(s0.failureState, undefined);
  assert.equal(s0.structuralThresholds, undefined);
  assert.equal(s0.counters.failures, undefined);
  assert.equal(s0.ending ?? null, null);
  // (b) W5 风格 state：有 events 但无阈值/无 failureConditions
  const plain = {
    id: 'event.plain', name: '普通事件', appears_if: ['crisis'], windowYears: 1, cooldownYears: 0,
    options: [{ id: 'a', label: 'A', effects: [{ hook: 'add_fact', params: { fact_key: 'fact.plain', statement: '已处置' } }] }],
    defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'plain.default', value: true } }] },
  };
  const s5 = mkState({ events: [plain] });
  core.advanceYear(s5);
  const w = wins(s5, 'event.plain');
  assert.equal(w.length, 1, '无阈值事件仍按 W5 条件触发');
  assert.equal('thresholdEvidence' in w[0], false, '无阈值定义的窗口不应新增 thresholdEvidence 字段');
  assert.equal(s5.structuralThresholds, undefined, '无阈值定义不应建 structuralThresholds');
  assert.equal(s5.failureConditions, undefined);
  assert.equal(s5.failureState, undefined);
  assert.equal(s5.counters.failures, undefined);
  assert.equal(s5.tickLog.some((x) => x.kind === 'ending'), false);
  const eventsTick = s5.tickLog.find((x) => x.kind === 'events');
  assert.equal('thresholds' in eventsTick.records.find((r) => r.type === 'event_triggered'), false);
  assert.equal(core.listFailureConditions(s5).status, 'none');
  assert.equal(core.listEventWindows(s5).windows[0].thresholdEvidence.length, 0, '视图为兼容统一给空数组');
  // (c) 真实 qin-han pack：无 failureConditions → no-op
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    packs = null;
    t.diagnostic('content packs 运行时不可用：跳过真实 qin-han no-op：' + (e && e.message));
  }
  if (packs) {
    let canon;
    try {
      canon = await core.ensureCanonical();
    } catch (e) {
      canon = null;
    }
    const seatId = 'seat.east-asia-core.qin-han';
    const seat = canon ? canon.seatById[seatId] : null;
    let r = null;
    try {
      r = seat ? await packs.defaultContentRuntime.loadSeatContent(seatId, seat.entryYear) : null;
    } catch (e) {
      r = null;
    }
    if (seat && r && r.ok && r.bundle) {
      core.disableRules();
      const sr = core.createGame({ seatId, entryYear: seat.entryYear, seed: 1, content: r.bundle });
      const hasRealFc = sr.failureConditions && Object.keys(sr.failureConditions).length > 0;
      const before = JSON.stringify(core.listFailureConditions(sr));
      core.advanceYear(sr);
      assert.equal(sr.tickLog.some((x) => x.kind === 'ending'), false, '真实 qin-han（无 failureConditions）不应出现 ending tickLog');
      if (!hasRealFc) {
        assert.equal(sr.failureState, undefined);
        assert.equal(sr.ending ?? null, null);
        assert.equal(core.listFailureConditions(sr).status, 'none');
        const j1 = core.serializeGame(sr);
        const chk = core.checkFailureConditions(sr);
        assert.equal(chk.status, 'none');
        assert.deepEqual(chk.triggered, []);
        assert.equal(core.serializeGame(sr), j1, '无定义时 checkFailureConditions 必须是 no-op');
        t.diagnostic(`real qin-han no failureConditions: done; before=${before}`);
      } else {
        t.diagnostic(`real qin-han now HAS failureConditions (${Object.keys(sr.failureConditions).length}) — 由真实数据用例覆盖`);
      }
      core.disableRules();
    } else {
      t.diagnostic('qin-han 真实 pack 不可用：跳过真实 no-op 子用例');
    }
  }
});

// ---------------------------------------------------------------------------
// 9) 显式 ending 不冲突（retireSeat / declareEnding 先声明 → 不自动覆盖）
// ---------------------------------------------------------------------------
test('W6 显式 ending 不冲突：retireSeat/declareEnding 先声明 → 条件满足也不自动覆盖、不写 ending_auto_failure', () => {
  const a = mkState({ failures: [FC()] });
  a.registers['OZ-01'].grain.value = 40;
  const ret = core.retireSeat(a, { reason: 'test_retire', title: '主动退席' });
  assert.equal(ret.ok, true);
  assert.equal(ret.status, 'retired');
  core.advanceYear(a, { years: 3 });
  assert.equal(a.ending.kind, 'retire', '显式退席不被自动失败覆盖');
  assert.equal(a.ending.declaredBy, 'player');
  assert.equal(a.ending.declared, true);
  assert.equal('auto' in a.ending && a.ending.auto === true, false);
  assert.equal(a.tickLog.some((x) => x.kind === 'ending'), false, '已显式 ending → ending 阶段 no-op');
  assert.equal(a.log.some((l) => l.kind === 'ending_auto_failure'), false);
  assert.equal(a.counters.failures, undefined, '已 ending → 不建 failure 运行态');
  assert.equal(a.failureState, undefined);
  // declareEnding（非 retire）：kind=collapse 仍保留，不被自动 failure 覆盖
  const b = mkState({ failures: [FC()] });
  b.registers['OZ-01'].grain.value = 40;
  const dec = core.declareEnding(b, { kind: 'collapse', reason: '史评依据：fixture', title: '显式崩解', by: 'lead-review' });
  assert.equal(dec.ok, true);
  assert.equal(dec.status, 'declared');
  core.advanceYear(b, { years: 3 });
  assert.equal(b.ending.kind, 'collapse');
  assert.equal(b.ending.declaredBy, 'lead-review');
  assert.equal(b.tickLog.some((x) => x.kind === 'ending'), false);
  assert.equal(b.ended.reason, 'collapse');
  // 自动 ending 之后显式调用 already_ended（已在第 6 项覆盖）；listFailure 已结束只读
  const l = core.listFailureConditions(b);
  assert.equal(l.alreadyEnded, true);
  assert.equal(l.status, 'already_ended');
  assert.equal(l.ending.kind, 'collapse');
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 10) 存读档 / 确定性（阈值持续年、失败持续年、自动 ending 往返一致）
// ---------------------------------------------------------------------------
test('W6 存读档/确定性：阈值与失败条件的持续年跨存档保留（读档续跑与连续运行逐字节一致）；同 seed 同操作一致；只读列表不改状态', () => {
  // 阈值持续年存读档
  const s = mkState({ events: [thrEvent()] });
  s.registers['OZ-01'].grain.value = 85;
  core.advanceYear(s); // -220：since -220 (1/2)
  assert.equal(core.listThresholdStates(s).thresholds[0].sinceYear, -220);
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.equal(core.serializeGame(back), json, '存读档往返逐字节一致（含 structuralThresholds）');
  assert.equal(back.structuralThresholds['event:event.thr_grain:0'].sinceYear, -220);
  core.enableRules(back);
  assert.equal(back.rules.enabled, true);
  // 只读列表不改状态
  const beforeList = core.serializeGame(back);
  core.listEventWindows(back);
  core.listNodes(back);
  core.listThresholdStates(back);
  core.listFailureConditions(back);
  assert.equal(core.serializeGame(back), beforeList, '只读列表不应改 state');
  // 读档续跑 vs 连续运行
  core.advanceYear(s); // -219 触发
  core.advanceYear(back); // -219 触发
  assert.equal(wins(back, 'event.thr_grain').length, 1);
  assert.equal(wins(back, 'event.thr_grain')[0].triggeredYear, -219);
  assert.equal(wins(back, 'event.thr_grain')[0].thresholdEvidence[0].sinceYear, -220);
  assert.equal(core.serializeGame(back), core.serializeGame(s), '读档续跑应与连续运行逐字节一致');
  // 同 seed 同操作 → 一致
  const sA = mkState({ events: [thrEvent()], seed: 7 });
  const sB = mkState({ events: [thrEvent()], seed: 7 });
  for (const x of [sA, sB]) {
    x.registers['OZ-01'].grain.value = 85;
    core.advanceYear(x, { years: 2 });
  }
  assert.equal(core.serializeGame(sA), core.serializeGame(sB), '同 seed 同操作应逐字节一致');

  // 失败条件持续年存读档 → 自动 ending 一致
  const f = mkState({ failures: [FC()] });
  f.registers['OZ-01'].grain.value = 40;
  core.advanceYear(f); // -220：consecutive 1/2
  assert.equal(core.listFailureConditions(f).conditions[0].consecutiveYears, 1);
  const fj = core.serializeGame(f);
  const fb = core.loadGame(fj);
  assert.equal(core.serializeGame(fb), fj);
  assert.equal(fb.failureState['fc.grain_collapse'].consecutiveYears, 1);
  core.enableRules(fb);
  core.advanceYear(f);
  core.advanceYear(fb);
  assert.equal(f.ending.auto, true);
  assert.equal(fb.ending.auto, true);
  assert.equal(fb.ending.triggeredYear, f.ending.triggeredYear);
  assert.equal(core.serializeGame(fb), core.serializeGame(f), '自动 ending 后读档续跑应与连续运行逐字节一致');
  // 自动 ending 存档往返
  const ej = core.serializeGame(f);
  const eb = core.loadGame(ej);
  assert.equal(core.serializeGame(eb), ej);
  assert.equal(eb.ending.auto, true);
  assert.equal(eb.ending.failureConditionId, 'fc.grain_collapse');
  assert.equal(eb.ended.auto, true);
  // 已 ending 的读档再推进：不重复触发
  core.enableRules(eb);
  core.advanceYear(eb);
  assert.equal(eb.tickLog.filter((x) => x.kind === 'ending').length, 1, '读档后续推不应重复写 ending tickLog');
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 11) AI v2：AI 自动 ending → 后续不出招、log 记录；时间继续
// ---------------------------------------------------------------------------
test('W6 AI v2：AI 政体自动触发 failure ending → autoEnding 记录、ai_auto_ending 日志、计数；此后 aiDecide 返回 pass seat_ended 不再出招；时钟继续', () => {
  const fcFast = {
    id: 'fc.fast', name: '速崩', kind: 'collapse', description: 'fixture：entry 即满足（仅 AI 测试用）',
    appears_if: ['crisis'], yearsToTrigger: 1,
    consequences: { effects: [{ hook: 'set_flag', params: { key: 'fc.fast.flag', value: true } }], H: H({ text_concise: '速崩。', text_explicit: '速崩，小农受饥。' }) },
  };
  const world = core.initializeWorld({ ai: [{ seatId: 'seat.w6.a', content: makeBundle({ failures: [fcFast] }) }], seed: 7, canonical: CANON });
  const entry = world.polities[0];
  assert.equal(entry.status, 'active');
  assert.equal(entry.state.ending ?? null, null);
  // 第 1 步：先决策（未结束 → pass no_available_policy），再推进 → ending 阶段触发自动失败
  const step1 = core.runAiWorldStep(world, { years: 1 });
  const p1 = step1.step.processed[0];
  assert.equal(p1.passed, true, '无政策模板 → pass');
  assert.equal(p1.passReason, 'no_available_policy');
  assert.equal(p1.autoEnded, true, '本次推进中自动 ending 应记录 autoEnded');
  assert.equal(p1.autoEnding.failureConditionId, 'fc.fast');
  assert.equal(p1.autoEnding.failureKind, 'collapse');
  assert.equal(p1.autoEnding.triggeredYear, -220);
  assert.equal(entry.state.ending.auto, true);
  assert.equal(entry.state.ending.failureConditionId, 'fc.fast');
  assert.equal(entry.state.ending.triggeredYear, -220);
  assert.equal(world.counters.autoEndings, 1);
  assert.ok(world.log.some((l) => l.kind === 'ai_auto_ending' && l.seatId === 'seat.w6.a' && l.failureConditionId === 'fc.fast'), 'world.log 应记 ai_auto_ending');
  assert.ok(entry.aiLog[0].autoEnding, 'aiLog 应记录 autoEnding');
  assert.ok(entry.state.flags['fc.fast.flag'], '自动 ending 后果在 AI state 中生效');
  // 第 2 步：AI 已 ending → 不再出招（pass seat_ended），时间仍推进
  const step2 = core.runAiWorldStep(world, { years: 1 });
  const p2 = step2.step.processed[0];
  assert.equal(p2.passed, true);
  assert.equal(p2.passReason, 'seat_ended');
  assert.deepEqual(p2.decisions, [], '已 ending 的 AI 不应再出招');
  assert.deepEqual(p2.responses, []);
  assert.equal(p2.fromYear, -220);
  assert.equal(p2.toYear, -219, '时间仍继续推进');
  assert.equal(entry.state.currentYear, -219);
  assert.equal(entry.aiLog.length, 2);
  assert.equal(entry.aiLog[1].passReason, 'seat_ended');
  assert.equal(entry.lastDecision.passReason, 'seat_ended');
  assert.equal(world.counters.autoEndings, 1, '不应重复触发自动 ending');
  assert.equal(entry.state.ending.triggeredYear, -220, 'ending 不被后续步骤覆盖');
  assert.equal(entry.state.tickLog.filter((x) => x.kind === 'ending').length, 1, 'AI state 只写一次 ending tickLog');
  const aiStepLog = world.log.filter((l) => l.kind === 'ai_step' && l.seatId === 'seat.w6.a');
  assert.equal(aiStepLog.length, 2);
  assert.equal(aiStepLog[1].passReason, 'seat_ended');
  // aiDecide 直接调用：已 ending → pass seat_ended
  const d = core.aiDecide(entry.state);
  assert.equal(d.pass, true);
  assert.equal(d.passReason, 'seat_ended');
  assert.equal(d.ended, true);
  assert.deepEqual(d.decisions, []);
  assert.deepEqual(d.responses, []);
  // snapshot 可读 ending（若实现）；世界存读档往返一致
  const snap = core.snapshotWorld(world);
  assert.ok(snap);
  assert.equal(snap.polities[0].summary.ending.auto, true, '快照应可读自动 ending');
  assert.equal(snap.polities[0].summary.ending.failureConditionId, 'fc.fast');
  assert.equal(snap.counters.autoEndings, 1);
  const wj = core.serializeWorld(world);
  const wb = core.loadWorld(wj);
  assert.equal(core.serializeWorld(wb), wj, '含自动 ending 的 AI 世界存读档往返一致');
  assert.equal(wb.polities[0].state.ending.auto, true);
  assert.equal(wb.counters.autoEndings, 1);
  core.disableRules();
});

// ---------------------------------------------------------------------------
// 12) 真实数据自动发现：failureConditions（入口 1–2 年不误触发）+ 真实节点（若有则走一步）
// ---------------------------------------------------------------------------
test('W6 真实数据（自动发现）：带 failureConditions 的真实 pack → 读入 state.failureConditions、list 可读；入口推进 1–2 年不得自动 ending；带真实 nodes 的 pack → 若触发则真实走一步', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const rt = packs.defaultContentRuntime;
  const candidates = [...new Set([
    ...(Array.isArray(packs.W2_SEAT_IDS) ? packs.W2_SEAT_IDS : []),
    ...(Array.isArray(packs.W3_SEAT_IDS) ? packs.W3_SEAT_IDS : []),
    ...(Array.isArray(packs.W4_SEAT_IDS) ? packs.W4_SEAT_IDS : []),
    ...(Array.isArray(packs.W5_SEAT_IDS) ? packs.W5_SEAT_IDS : []),
    ...(Array.isArray(packs.W6_SEAT_IDS) ? packs.W6_SEAT_IDS : []),
    ...(Array.isArray(packs.W5_REQUIRED_SEAT_IDS) ? packs.W5_REQUIRED_SEAT_IDS : []),
    ...(Array.isArray(packs.W6_REQUIRED_SEAT_IDS) ? packs.W6_REQUIRED_SEAT_IDS : []),
  ])];
  const fcPacks = [];
  const nodePacks = [];
  for (const seatId of candidates) {
    const seat = canon.seatById[seatId];
    if (!seat) continue;
    let r;
    try {
      r = await rt.loadSeatContent(seatId, seat.entryYear);
    } catch (e) {
      continue;
    }
    if (!r || !r.ok || !r.bundle) continue;
    const fc = r.bundle.failureConditions ?? r.bundle.failureDefs ?? r.bundle.failures ?? r.bundle.endings ?? r.bundle.collapseConditions;
    if (Array.isArray(fc) && fc.length > 0) fcPacks.push({ seatId, seat, bundle: r.bundle, count: fc.length });
    const nd = Array.isArray(r.bundle.nodes) ? r.bundle.nodes : [];
    const hasNodeDef = nd.some((x) => x && typeof x === 'object' && (x.steps !== undefined || x.trigger !== undefined || x.appears_if !== undefined || x.deadlineYears !== undefined || (Array.isArray(x.thresholds) && x.thresholds.length > 0)));
    if (hasNodeDef) nodePacks.push({ seatId, seat, bundle: r.bundle });
  }
  t.diagnostic(`W6 real discovery: failureCondition packs=${fcPacks.length} [${fcPacks.map((p) => `${p.seatId}(${p.count})`).join(', ')}]; node packs=${nodePacks.length} [${nodePacks.map((p) => p.seatId).join(', ')}]`);
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    for (const { seatId, seat, bundle, count } of fcPacks) {
      core.disableRules();
      const s = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: bundle });
      assert.ok(s.failureConditions && Object.keys(s.failureConditions).length >= count, `真实 pack ${seatId} 的 failureConditions 应读入 state`);
      const l = core.listFailureConditions(s);
      assert.equal(l.ok, true);
      assert.equal(l.count, Object.keys(s.failureConditions).length);
      const entryTriggers = l.conditions.filter((c) => c.wouldTrigger);
      t.diagnostic(`real failureConditions ${seatId}: count=${l.count} entryWouldTrigger=${entryTriggers.map((c) => c.id).join(',') || 'none'} details=${l.conditions.map((c) => `${c.id}:${c.kind}:met=${c.met}:consec=${c.consecutiveYears}/${c.requiredYears}:miss=${c.missing.join('|') || '-'}`).join(' ; ')}`);
      assert.equal(entryTriggers.length, 0, `真实 pack ${seatId} 的 failureConditions 在入口年不得已满足（否则短推进即自动 ending，误伤入口测试；请 content/writers 调整条件/阈值）`);
      core.advanceYear(s); // +1 年
      assert.equal(s.ending?.auto === true, false, `真实 pack ${seatId} 入口推进 1 年不得自动 ending`);
      core.advanceYear(s); // +2 年
      assert.equal(s.ending?.auto === true, false, `真实 pack ${seatId} 入口推进 2 年不得自动 ending（内容条件应为后期/条件性；见 W6-engine.md）`);
      // 无定义不写 ending tickLog；有定义未触发也不写
      assert.equal(s.tickLog.some((x) => x.kind === 'ending'), false, `真实 pack ${seatId} 入口 2 年不应出现 ending tickLog`);
      const j = core.serializeGame(s);
      assert.equal(core.serializeGame(core.loadGame(j)), j, '真实 pack 存读档往返一致');
    }
    for (const { seatId, seat, bundle } of nodePacks) {
      core.disableRules();
      const s = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: bundle });
      core.advanceYear(s);
      const open = core.listNodes(s, { status: 'open' }).nodes;
      t.diagnostic(`real node pack ${seatId}: nodeDefs=${s.nodeDefs ? Object.keys(s.nodeDefs).length : 0} openAfter1=${open.length}`);
      if (open.length > 0) {
        const n = open[0];
        assert.ok(n.thresholdEvidence !== undefined, '节点视图应含 thresholdEvidence 字段（无阈值为空数组）');
        const r = core.advanceNodeStep(s, { nodeId: n.nodeId });
        t.diagnostic(`real node step: ${n.nodeId} → ok=${r.ok} status=${r.status} option=${r.optionId} errors=${JSON.stringify(r.errors || [])}`);
        assert.equal(r.ok, true);
        assert.deepEqual(r.errors || [], [], '真实节点步不应有内容错误');
        const j = core.serializeGame(s);
        assert.equal(core.serializeGame(core.loadGame(j)), j);
      }
    }
    if (fcPacks.length === 0 && nodePacks.length === 0) {
      t.skip('当前真实 seat packs 尚无 failureConditions 定义、也无真实 nodes 定义（W6 内容未落盘/未加）；W6 语义由夹具覆盖（本文件 11 项夹具+no-op 已通过），真实数据用例待 writers 落盘后自动运行');
    }
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});
