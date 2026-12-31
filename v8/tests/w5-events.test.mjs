// 《执国》v8.1 W5 规则 v5 测试：事件 / 年步短事件窗 / 重要节点 v1（内容驱动；不写死剧本；无定义 no-op）。
// 夹具（seat.w5.a，eventDefs/nodeDefs 内联）+ 真实 pack：qin-han 无 events → 正常 tick 且无 'events' 条目；若任一 W5 pack 落盘了 events/nodes → 真实数据用例（否则 skip 并注明）。
import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from '../src/core/index.js';

const CANON = {
  WORLD_META: { version: 'w5-fixture', timeline: { startYear: -10000, mainEndYear: 1900, extension: { startYear: 1914, endYear: 2000 } } },
  SEATS: [{ id: 'seat.w5.a', name: '测试席', entryYear: -221, areaId: 'OZ-01', subregionIds: ['SR-01-01'] }],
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
  evidence_refs: ['ev.w5.fixture'],
  ...extra,
});

function makeBundle(opts = {}) {
  const objects = {
    conditions: { crisis: true, relief_ok: true, blocked_cond: false, calm: false },
    actors: [
      { id: 'actor.clerks', name: '书吏', position: { region: 'OZ-01', role: 'intermediary_executor' } },
      { id: 'actor.people', name: '小农', position: { region: 'OZ-01', role: 'producer' } },
    ],
    venues: [{ id: 'venue.court', name: '朝议堂' }],
    registers: [{ region: 'OZ-01', register: 'grain', value: 100, unit: '石' }],
    events: [
      {
        id: 'event.grain_crisis', name: '粮价腾贵', summary: 'fixture：灾荒之年粮价腾贵', appears_if: ['crisis'], cannot_if: ['calm'], windowYears: 1, severity: 'major', ignorable: true, precursor: ['仓储见底'],
        options: [
          { id: 'open_granary', label: '开仓平粜', text: '发仓廪以平粮价', executor: 'actor.clerks', conditions: ['relief_ok'], effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 10, unit: '石' } }], H: H({ text_concise: '开仓之后，粮价稍平。', text_explicit: '开仓之后，粮价稍平，小农得以籴粮。' }) },
          { id: 'do_nothing', label: '暂不处置', text: '观望' },
          { id: 'ghost_option', label: '无执行者之议', executor: 'actor.ghost', effects: [{ hook: 'set_flag', params: { key: 'ghost.option', value: true } }] },
        ],
        defaultOutcome: { effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 5, unit: '石' } }], H: H({ text_concise: '未决而粮价自平，仓廪暗中耗减。', text_explicit: '未决而粮价自平，仓廪暗中耗减，小农仍然受饥。' }) },
      },
      {
        id: 'event.once_omen', name: '一次性天象', appears_if: ['crisis'], once: true, windowYears: 0,
        options: [{ id: 'note', label: '记之', effects: [{ hook: 'set_flag', params: { key: 'omen.recorded', value: true } }] }],
        defaultOutcome: { effects: [{ hook: 'add_fact', params: { fact_key: 'fact.omen', statement: '天象已录' } }] },
      },
      {
        id: 'event.cooldown_event', name: '周期性饥荒', appears_if: ['crisis'], cooldownYears: 2, windowYears: 1,
        options: [{ id: 'a', label: 'A' }],
        defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'cooldown.default', value: true } }] },
      },
      {
        id: 'event.must', name: '必须处置之变', appears_if: ['crisis'], windowYears: 1, ignorable: false,
        options: [{ id: 'a', label: '处置', effects: [{ hook: 'set_flag', params: { key: 'must.a', value: true } }] }],
        defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'must.default', value: true } }] },
      },
      {
        id: 'event.prevented', name: '被否决之兆', appears_if: ['crisis'], cannot_if: ['relief_ok'],
        options: [{ id: 'a', label: 'A' }],
        defaultOutcome: {},
      },
      {
        id: 'event.value_disabled', name: '条件未满足之兆', appears_if: ['blocked_cond'],
        options: [{ id: 'a', label: 'A' }],
        defaultOutcome: {},
      },
      {
        id: 'event.raid', name: '边警（概率事件）', appears_if: ['crisis'], probability: 0.5, windowYears: 0,
        options: [{ id: 'x', label: 'X' }],
        defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'raid.auto', value: true } }] },
      },
    ],
    nodes: [
      {
        id: 'node.grain_reform', name: '漕运—海运之议', summary: 'fixture：重要节点（2 步）', appears_if: ['crisis'], deadlineYears: 1, cooldownYears: 3, precursor: ['边警—粮道受阻'],
        steps: [
          { id: 'step1', prompt: '廷议：漕运或海运？', options: [
            { id: 'sea', label: '试办海运', executor: 'actor.clerks', conditions: ['relief_ok'], effects: [{ hook: 'add_fact', params: { fact_key: 'fact.sea_trial', statement: '试办海运' } }] },
            { id: 'canal', label: '修治漕河', effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'add', value: 5, unit: '石' } }] },
            { id: 'ghost', label: '无执行者之步', executor: 'actor.ghost', effects: [{ hook: 'set_flag', params: { key: 'ghost.node', value: true } }] },
          ], default: 'sea' },
          { id: 'step2', prompt: '第二步：如何筹费？', options: [
            { id: 'levy', label: '加赋', conditions: ['blocked_cond'], effects: [{ hook: 'set_flag', params: { key: 'levy', value: true } }] },
            { id: 'donate', label: '劝捐', executor: 'actor.clerks', effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'add', value: 2, unit: '石' } }] },
          ], default: 'levy' },
        ],
        defaultOutcome: { effects: [{ hook: 'change_register', params: { region: 'OZ-01', register: 'grain', op: 'sub', value: 7, unit: '石' } }], H: H({ text_concise: '节点到期未议，仓廪被减。', text_explicit: '节点到期未议，仓廪被减，小农承担。' }) },
        aftermath: { effects: [{ hook: 'set_flag', params: { key: 'node.grain_reform.done', value: true } }] },
      },
      {
        id: 'node.impossible', name: '无可用选项节点', appears_if: ['crisis'], deadlineYears: 1, once: true,
        steps: [{ id: 's', prompt: '无人可任', options: [{ id: 'x', label: 'x', executor: 'actor.ghost', effects: [{ hook: 'set_flag', params: { key: 'impossible.opt', value: true } }] }] }],
        defaultOutcome: { effects: [{ hook: 'set_flag', params: { key: 'impossible.default', value: true } }] },
      },
      {
        id: 'node.disabled', name: '条件未满足节点', appears_if: ['blocked_cond'], deadlineYears: 1,
        steps: [{ id: 's', prompt: 's', options: [{ id: 'x', label: 'x' }] }],
        defaultOutcome: {},
      },
    ],
  };
  if (opts.noProbability) objects.events = objects.events.filter((e) => e.id !== 'event.raid');
  return { seat: { id: 'seat.w5.a', name: '测试席', entry_year: -221 }, dossier: { id: 'dossier.w5.a' }, objects };
}

function mkState(opts = {}) {
  return core.createGame({ seatId: 'seat.w5.a', canonical: CANON, seed: opts.seed ?? 7, content: makeBundle(opts) });
}
const win = (state, defId) => Object.values(state.eventWindows).filter((w) => w.eventDefId === defId);
const nodeInst = (state, defId) => Object.values(state.nodeInstances).filter((n) => n.nodeDefId === defId);
const T0 = -221;
const tickTo = (state, years) => core.advanceYear(state, { years });

test.after(() => {
  core.disableRules();
  core.resetTickHooks();
  core.setContentLoader(null);
  core.resetEffectHandlers();
});

test('W5 初始化/触发：objects.events/nodes 按形状进 state.eventDefs/nodeDefs；tick events 阶段触发 pending 窗口/节点并写 tickLog；条件/否决/一次/即时到期', () => {
  core.disableRules();
  const s = mkState();
  assert.equal(Object.keys(s.eventDefs).length, 7);
  assert.equal(Object.keys(s.nodeDefs).length, 3);
  assert.deepEqual(s.events, {}, 'W5 定义不应进旧 state.events');
  assert.equal(s.meta.content.counts.eventDefs, 7);
  assert.equal(s.meta.content.counts.nodeDefs, 3);
  assert.equal(s.meta.content.counts.events, 0);
  // 触发前：无窗口/节点
  assert.deepEqual(core.listEventWindows(s).windows, []);
  assert.deepEqual(core.listNodes(s).nodes, []);
  // 推进一年：-221 → -220 进入 events 阶段
  tickTo(s, 1);
  assert.equal(s.currentYear, -220);
  // 被否决/条件不满足/禁用节点：不触发
  assert.equal(win(s, 'event.prevented').length, 0);
  assert.equal(win(s, 'event.value_disabled').length, 0);
  assert.equal(nodeInst(s, 'node.disabled').length, 0);
  // 事件窗口
  const gc = win(s, 'event.grain_crisis');
  assert.equal(gc.length, 1);
  assert.equal(gc[0].status, 'pending');
  assert.equal(gc[0].triggeredYear, -220);
  assert.equal(gc[0].dueYear, -219); // windowYears 1
  assert.equal(gc[0].name, '粮价腾贵');
  assert.equal(gc[0].severity, 'major');
  assert.equal(gc[0].ignorable, true);
  assert.deepEqual(gc[0].precursor, ['仓储见底']);
  assert.equal(win(s, 'event.cooldown_event')[0].status, 'pending');
  assert.equal(win(s, 'event.must')[0].status, 'pending');
  assert.equal(win(s, 'event.must')[0].ignorable, false);
  // once + windowYears:0 → 同 tick 触发并自动默认演化（defaultOutcome add_fact）
  const oo = win(s, 'event.once_omen');
  assert.equal(oo.length, 1);
  assert.equal(oo[0].status, 'auto');
  assert.equal(oo[0].resolvedYear, -220);
  assert.ok(s.facts['fact.omen'], 'once_omen 的默认演化 add_fact 应生效');
  assert.equal(s.facts['fact.omen'].statement, '天象已录');
  // 概率事件：仅它掷骰（事件层）；同 seed 可复现
  assert.ok(s.rng.rolls.some((r) => r.label === 'event.event.raid'), '有 probability 的定义应走 chanceEvent 事件层掷骰并留痕');
  assert.equal(s.rng.draws, s.rng.rolls.length);
  const raidWin = win(s, 'event.raid');
  assert.ok(raidWin.length <= 1);
  if (raidWin.length === 1) {
    assert.equal(raidWin[0].status, 'auto');
    assert.equal(s.flags['raid.auto'], true);
  }
  // 节点
  const gr = nodeInst(s, 'node.grain_reform');
  assert.equal(gr.length, 1);
  assert.equal(gr[0].status, 'pending');
  assert.equal(gr[0].triggeredYear, -220);
  assert.equal(gr[0].dueYear, -219); // deadlineYears 1
  assert.equal(gr[0].stepIndex, 0);
  assert.equal(gr[0].stepCount, 2);
  assert.deepEqual(gr[0].precursor, ['边警—粮道受阻']);
  assert.equal(nodeInst(s, 'node.impossible').length, 1);
  // tickLog 'events' 汇总记录
  const evEntry = s.tickLog.filter((x) => x.kind === 'events');
  assert.equal(evEntry.length, 1);
  assert.equal(evEntry[0].year, -220);
  const types = evEntry[0].records.map((r) => r.type);
  assert.ok(types.includes('event_triggered'));
  assert.ok(types.includes('event_auto_resolved'));
  assert.ok(types.includes('node_triggered'));
  assert.ok(evEntry[0].records.some((r) => r.type === 'event_triggered' && r.eventDefId === 'event.grain_crisis' && r.dueYear === -219));
  assert.ok(evEntry[0].records.some((r) => r.type === 'node_triggered' && r.nodeDefId === 'node.grain_reform' && r.dueYear === -219));
  assert.ok(!evEntry[0].records.some((r) => r.eventDefId === 'event.prevented' || r.eventDefId === 'event.value_disabled'));
  // state.log 记录
  assert.ok(s.log.some((l) => l.kind === 'event_triggered' && l.eventDefId === 'event.grain_crisis'));
  assert.ok(s.log.some((l) => l.kind === 'node_triggered' && l.nodeDefId === 'node.grain_reform'));
  // counters
  assert.equal(s.counters.events.windowsTriggered, evEntry[0].records.filter((r) => r.type === 'event_triggered').length);
  assert.equal(s.counters.events.nodesTriggered, 2);
  // listEventWindows（pending）视图：真实选项可用性 + 期限
  const pend = core.listEventWindows(s);
  assert.ok(pend.windows.length >= 3);
  const gcv = pend.windows.find((w) => w.eventDefId === 'event.grain_crisis');
  assert.equal(gcv.yearsLeft, 1);
  assert.equal(gcv.options.length, 3);
  const opt = Object.fromEntries(gcv.options.map((o) => [o.id, o]));
  assert.equal(opt.open_granary.available, true);
  assert.equal(opt.do_nothing.available, true);
  assert.equal(opt.ghost_option.available, false);
  assert.deepEqual(opt.ghost_option.reasons, ['executor_missing:actor.ghost']);
  assert.ok(gcv.defaultOutcome && gcv.defaultOutcome.H, 'listEventWindows 应回传 defaultOutcome（供 UI 展示默认演化）');
  // listNodes 视图
  const nodes = core.listNodes(s);
  assert.equal(nodes.count, 2);
  const grv = nodes.nodes.find((n) => n.nodeDefId === 'node.grain_reform');
  assert.equal(grv.status, 'pending');
  assert.equal(grv.stepIndex, 0);
  assert.equal(grv.stepCount, 2);
  assert.ok(grv.currentStep && grv.currentStep.options.length === 3);
  assert.equal(grv.currentStep.options.find((o) => o.id === 'sea').available, true);
  assert.equal(grv.currentStep.options.find((o) => o.id === 'ghost').available, false);
  assert.deepEqual(grv.currentStep.options.find((o) => o.id === 'ghost').reasons, ['executor_missing:actor.ghost']);
  assert.equal(s.registers['OZ-01'].grain.value, 100, '触发阶段不改领域量（无触发立即效果）');
  core.disableRules();
});

test('W5 事件解决：选项（条件/执行者/后果 effects+H/领域量/H）；不可用/不存在选项返回真实原因；not_pending；列表更新', () => {
  core.disableRules();
  const s = mkState();
  tickTo(s, 1); // -220
  const w = win(s, 'event.grain_crisis')[0];
  // 不可用选项：执行者缺失（真实原因，不改状态/窗口仍 pending）
  const g1 = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'ghost_option' });
  assert.equal(g1.ok, false);
  assert.equal(g1.status, 'not_available');
  assert.deepEqual(g1.reasons, ['executor_missing:actor.ghost']);
  assert.equal(s.eventWindows[w.windowId].status, 'pending');
  // 不存在选项
  const g2 = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'nope' });
  assert.equal(g2.ok, false);
  assert.equal(g2.status, 'invalid');
  assert.equal(g2.code, 'E_EVENT_OPTION');
  // 不存在窗口
  assert.equal(core.resolveEventWindow(s, { windowId: 'win.nope' }).status, 'not_found');
  assert.equal(core.resolveEventWindow(s, {}).status, 'invalid');
  // 用可行选项 open_granary：effects(change_register −10) + H 条目
  const r = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'open_granary' });
  assert.equal(r.ok, true);
  assert.equal(r.status, 'resolved');
  assert.equal(r.optionId, 'open_granary');
  assert.equal(r.ignored, false);
  assert.equal(s.registers['OZ-01'].grain.value, 90);
  assert.ok(Array.isArray(r.effects) && r.effects.some((e) => e.hook === 'change_register' && e.id === 'OZ-01:grain'));
  assert.equal(r.outcomes.length, 1);
  const h = s.outcomes[r.outcomes[0]];
  assert.ok(h, 'option H 应生成 state.outcomes 条目');
  assert.equal(h.who_bears[0], '小农');
  assert.equal(h.harms[0], '失粮');
  assert.equal(h.text_concise, '开仓之后，粮价稍平。');
  assert.equal(h.text_explicit, '开仓之后，粮价稍平，小农得以籴粮。');
  assert.deepEqual(h.mechanism_effects, ['change_register']);
  assert.ok(h.text_concise && h.text_explicit, 'H 两档叙述');
  // 窗口状态 + tickLog/log
  assert.equal(s.eventWindows[w.windowId].status, 'resolved');
  assert.equal(s.eventWindows[w.windowId].resolvedYear, -220);
  assert.equal(s.eventWindows[w.windowId].optionId, 'open_granary');
  assert.ok(s.tickLog.some((x) => x.kind === 'event_resolved' && x.windowId === w.windowId && x.optionId === 'open_granary' && x.ignored === false));
  assert.ok(s.log.some((l) => l.kind === 'event_resolved' && l.windowId === w.windowId));
  assert.equal(s.counters.events.windowsResolved, 1);
  // 再解决 → not_pending
  const again = core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'do_nothing' });
  assert.equal(again.ok, false);
  assert.equal(again.status, 'not_pending');
  // 列表：pending 不含它；all 含 resolved 详情
  assert.ok(!core.listEventWindows(s).windows.some((x) => x.windowId === w.windowId));
  const allView = core.listEventWindows(s, { status: 'all' }).windows.find((x) => x.windowId === w.windowId);
  assert.equal(allView.status, 'resolved');
  assert.equal(allView.optionId, 'open_granary');
  // 无 effects 的选项：do_nothing 可选（不产生 H/领域量变化）
  const w2 = win(s, 'event.must')[0];
  const r2 = core.resolveEventWindow(s, { windowId: w2.windowId, optionId: 'a' });
  assert.equal(r2.ok, true);
  assert.equal(s.flags['must.a'], true);
  assert.equal(r2.outcomes.length, 0);
  core.disableRules();
});

test('W5 忽略/默认演化：ignore:true 或省略 optionId → defaultOutcome（effects+H）；ignorable:false 拒绝 ignore 但仍可选项/到期默认演化', () => {
  core.disableRules();
  const s = mkState();
  tickTo(s, 1); // -220
  const w = win(s, 'event.grain_crisis')[0];
  const r = core.resolveEventWindow(s, { windowId: w.windowId, ignore: true });
  assert.equal(r.ok, true);
  assert.equal(r.status, 'ignored');
  assert.equal(r.ignored, true);
  assert.equal(r.optionId, null);
  assert.equal(s.registers['OZ-01'].grain.value, 95); // default: −5
  assert.equal(r.outcomes.length, 1);
  const h = s.outcomes[r.outcomes[0]];
  assert.equal(h.text_concise, '未决而粮价自平，仓廪暗中耗减。');
  assert.equal(s.eventWindows[w.windowId].status, 'ignored');
  assert.equal(s.eventWindows[w.windowId].ignored, true);
  // 省略 optionId → 同样走默认演化
  const cw = win(s, 'event.cooldown_event')[0];
  const r2 = core.resolveEventWindow(s, { windowId: cw.windowId });
  assert.equal(r2.ok, true);
  assert.equal(r2.status, 'ignored');
  assert.equal(s.flags['cooldown.default'], true);
  assert.equal(s.eventWindows[cw.windowId].status, 'ignored');
  // ignorable:false：ignore:true 被拒（真实原因），窗口仍 pending；用选项可解决
  const mw = win(s, 'event.must')[0];
  const g = core.resolveEventWindow(s, { windowId: mw.windowId, ignore: true });
  assert.equal(g.ok, false);
  assert.equal(g.status, 'not_available');
  assert.deepEqual(g.reasons, ['not_ignorable']);
  assert.equal(s.eventWindows[mw.windowId].status, 'pending');
  const ok = core.resolveEventWindow(s, { windowId: mw.windowId, optionId: 'a' });
  assert.equal(ok.ok, true);
  assert.equal(s.flags['must.a'], true);
  // ignorable:false 的事件到期未决时仍自动默认演化（到期必须演化）
  const s2 = mkState();
  tickTo(s2, 2); // -220 触发；-219 到期
  assert.equal(win(s2, 'event.must')[0].status, 'auto');
  assert.equal(s2.flags['must.default'], true);
  core.disableRules();
});

test('W5 到期/期限/冷却/一次性：到期自动默认演化（事件+节点）；cooldownYears 从解决年计；once 不再触发；重复定义可再触发', () => {
  core.disableRules();
  const s = mkState();
  tickTo(s, 1); // -220 触发
  tickTo(s, 1); // -219 到期自动默认演化
  assert.equal(s.currentYear, -219);
  // 事件：grain_crisis (−5) / must / cooldown 到期 auto
  const gcw = win(s, 'event.grain_crisis');
  assert.equal(gcw.length, 1);
  assert.equal(gcw[0].status, 'auto');
  assert.equal(gcw[0].resolvedYear, -219);
  assert.equal(gcw[0].ignored, true);
  assert.equal(gcw[0].optionId, null);
  assert.equal(win(s, 'event.must')[0].status, 'auto');
  assert.equal(s.flags['must.default'], true);
  assert.equal(win(s, 'event.cooldown_event')[0].status, 'auto');
  assert.equal(s.flags['cooldown.default'], true);
  // 节点：pending 到期未开始 → defaultOutcome → expired（grain −7 + H；impossible → flag）
  const gr = nodeInst(s, 'node.grain_reform');
  assert.equal(gr.length, 1);
  assert.equal(gr[0].status, 'expired');
  assert.equal(gr[0].resolvedYear, -219);
  assert.equal(gr[0].history.length, 1);
  assert.equal(gr[0].history[0].expired, true);
  assert.equal(nodeInst(s, 'node.impossible')[0].status, 'expired');
  assert.equal(s.flags['impossible.default'], true);
  assert.equal(s.registers['OZ-01'].grain.value, 88); // 100 − 5（事件默认）− 7（节点默认）
  // H：两个到期默认演化都产出 H（两档叙述）
  const autoOutcomes = Object.values(s.outcomes).filter((o) => o.text_concise === '未决而粮价自平，仓廪暗中耗减。' || o.text_concise === '节点到期未议，仓廪被减。');
  assert.equal(autoOutcomes.length, 2);
  assert.ok(autoOutcomes.every((o) => o.text_concise && o.text_explicit));
  // tickLog 'events' 的自动到期记录
  const autoEntry = s.tickLog.filter((x) => x.kind === 'events').at(-1);
  assert.equal(autoEntry.year, -219);
  assert.ok(autoEntry.records.some((r) => r.type === 'event_auto_resolved' && r.eventDefId === 'event.grain_crisis'));
  assert.ok(autoEntry.records.some((r) => r.type === 'node_expired' && r.nodeDefId === 'node.grain_reform'));
  // 冷却：cooldown_event cooldownYears 2，自解决年 -219 起：-218 (1) 不触发；-217 (2) 可再次触发
  tickTo(s, 1); // -218
  assert.equal(win(s, 'event.cooldown_event').length, 1, '-218 仍在冷却（−218−(−219)=1 < 2）');
  assert.equal(win(s, 'event.grain_crisis').length, 2, 'grain_crisis 可重复（默认 cooldown 0）→ -218 再次触发 pending');
  assert.equal(nodeInst(s, 'node.grain_reform').length, 1, '节点 cooldown 3：-218 不触发');
  tickTo(s, 1); // -217
  assert.equal(win(s, 'event.cooldown_event').length, 2, '-217 冷却满 2 年 → 再次触发');
  assert.equal(win(s, 'event.cooldown_event')[1].status, 'pending');
  assert.equal(nodeInst(s, 'node.grain_reform').length, 1, '节点 -217 仍冷却（2 < 3）');
  tickTo(s, 1); // -216
  assert.equal(nodeInst(s, 'node.grain_reform').length, 2, '节点 -216 冷却满 3 年 → 再次触发');
  // once：once_omen 全程只触发 1 次
  assert.equal(win(s, 'event.once_omen').length, 1);
  // 计数
  assert.ok(s.counters.events.windowsAuto >= 3);
  assert.ok(s.counters.events.nodesExpired >= 2);
  core.disableRules();
});

test('W5 节点步（默认路径）：advanceNodeStep 默认选项（step.default）→ 下一步默认不可用则取首个可用 → 完成 aftermath；真实 effects/H/领域量', () => {
  core.disableRules();
  const s = mkState();
  tickTo(s, 1); // -220：节点 pending
  const inst = nodeInst(s, 'node.grain_reform')[0];
  // 不可用选项 / 不存在选项：真实原因，节点不前进
  const bad = core.advanceNodeStep(s, { nodeId: inst.nodeId, optionId: 'ghost' });
  assert.equal(bad.ok, false);
  assert.equal(bad.status, 'not_available');
  assert.deepEqual(bad.reasons, ['executor_missing:actor.ghost']);
  const bad2 = core.advanceNodeStep(s, { nodeId: inst.nodeId, optionId: 'nope' });
  assert.equal(bad2.ok, false);
  assert.equal(bad2.status, 'invalid');
  assert.equal(bad2.code, 'E_NODE_OPTION');
  assert.equal(s.nodeInstances[inst.nodeId].stepIndex, 0);
  assert.equal(core.advanceNodeStep(s, { nodeId: 'node.nope' }).status, 'not_found');
  assert.equal(core.advanceNodeStep(s, {}).status, 'invalid');
  // 第 1 步：无 optionId → step.default 'sea'（可用：executor actor.clerks + relief_ok）→ add_fact
  const r1 = core.advanceNodeStep(s, { nodeId: inst.nodeId });
  assert.equal(r1.ok, true);
  assert.equal(r1.status, 'step');
  assert.equal(r1.stepIndex, 0);
  assert.equal(r1.stepIndexTotal, 2);
  assert.equal(r1.optionId, 'sea');
  assert.equal(r1.defaulted, true);
  assert.ok(r1.effects.some((e) => e.hook === 'add_fact' && e.id === 'fact.sea_trial'));
  assert.ok(s.facts['fact.sea_trial'] && s.facts['fact.sea_trial'].statement === '试办海运');
  assert.equal(s.nodeInstances[inst.nodeId].status, 'active');
  assert.equal(s.nodeInstances[inst.nodeId].startedYear, -220);
  assert.equal(s.nodeInstances[inst.nodeId].stepIndex, 1);
  // 第 2 步：无 optionId → step.default 'levy' 不可用（blocked_cond=false）→ 取首个可用 'donate'（+2 grain）
  const r2 = core.advanceNodeStep(s, { nodeId: inst.nodeId });
  assert.equal(r2.ok, true);
  assert.equal(r2.status, 'resolved');
  assert.equal(r2.stepIndex, 1);
  assert.equal(r2.optionId, 'donate');
  assert.equal(r2.defaulted, true);
  assert.equal(s.registers['OZ-01'].grain.value, 102);
  assert.equal(s.flags['node.grain_reform.done'], true, 'aftermath 应生效');
  assert.ok(r2.aftermath && r2.aftermath.effects.some((e) => e.hook === 'set_flag' && e.id === 'node.grain_reform.done'));
  assert.equal(s.nodeInstances[inst.nodeId].status, 'resolved');
  assert.equal(s.nodeInstances[inst.nodeId].resolvedYear, -220);
  assert.equal(s.nodeInstances[inst.nodeId].history.length, 2);
  assert.equal(s.counters.events.nodeSteps, 2);
  assert.equal(s.counters.events.nodesResolved, 1);
  // tickLog / log
  const stepEntries = s.tickLog.filter((x) => x.kind === 'node_step');
  assert.equal(stepEntries.length, 2);
  assert.equal(stepEntries[0].optionId, 'sea');
  assert.equal(stepEntries[0].status, 'step');
  assert.equal(stepEntries[1].optionId, 'donate');
  assert.equal(stepEntries[1].status, 'resolved');
  assert.ok(s.log.some((l) => l.kind === 'node_resolved' && l.nodeDefId === 'node.grain_reform'));
  // 已完成再推进 → not_active
  assert.equal(core.advanceNodeStep(s, { nodeId: inst.nodeId }).status, 'not_active');
  // 列表：status 过滤
  assert.ok(core.listNodes(s, { status: 'resolved' }).nodes.some((n) => n.nodeId === inst.nodeId));
  assert.ok(!core.listNodes(s, { status: 'open' }).nodes.some((n) => n.nodeId === inst.nodeId));
  core.disableRules();
});

test('W5 节点显式选项：显式选项后果（领域量/条件不可用）；无可用选项 → 默认演化 expired（不造假选项）', () => {
  core.disableRules();
  const s = mkState();
  tickTo(s, 1); // -220
  const inst = nodeInst(s, 'node.grain_reform')[0];
  // 显式选项 canal（+5 grain，无 executor 需求）
  const r1 = core.advanceNodeStep(s, { nodeId: inst.nodeId, optionId: 'canal' });
  assert.equal(r1.ok, true);
  assert.equal(r1.status, 'step');
  assert.equal(r1.optionId, 'canal');
  assert.equal(r1.defaulted, false);
  assert.equal(s.registers['OZ-01'].grain.value, 105);
  assert.ok(r1.effects.some((e) => e.hook === 'change_register' && e.id === 'OZ-01:grain'));
  // 第 2 步：levy 条件 blocked_cond=false → not_available；节点不前进
  const bad = core.advanceNodeStep(s, { nodeId: inst.nodeId, optionId: 'levy' });
  assert.equal(bad.ok, false);
  assert.equal(bad.status, 'not_available');
  assert.deepEqual(bad.reasons, ['condition_unmet:blocked_cond']);
  assert.equal(s.nodeInstances[inst.nodeId].stepIndex, 1);
  // 显式 donate → +2 grain，完成 + aftermath
  const r2 = core.advanceNodeStep(s, { nodeId: inst.nodeId, optionId: 'donate' });
  assert.equal(r2.ok, true);
  assert.equal(r2.status, 'resolved');
  assert.equal(r2.defaulted, false);
  assert.equal(s.registers['OZ-01'].grain.value, 107);
  assert.equal(s.flags['node.grain_reform.done'], true);
  // node.impossible：唯一选项执行者缺失 → 无可用选项 → 默认演化 expired
  const imp = nodeInst(s, 'node.impossible')[0];
  const r3 = core.advanceNodeStep(s, { nodeId: imp.nodeId });
  assert.equal(r3.ok, true);
  assert.equal(r3.status, 'expired');
  assert.equal(r3.defaulted, true);
  assert.equal(s.nodeInstances[imp.nodeId].status, 'expired');
  assert.equal(s.flags['impossible.default'], true);
  assert.equal(s.counters.events.nodesExpired, 1);
  const lastStep = s.tickLog.filter((x) => x.kind === 'node_step').at(-1);
  assert.equal(lastStep.status, 'expired');
  assert.equal(lastStep.nodeId, imp.nodeId);
  core.disableRules();
});

test('W5 存读档/确定性：pending 窗口+节点往返一致、读档续跑一致；同 seed 同操作逐字节一致（含概率事件 roll 留痕）；结构事件不掷骰', () => {
  core.disableRules();
  const s = mkState({ seed: 11 });
  tickTo(s, 1); // -220：pending 窗口/节点
  const json = core.serializeGame(s);
  const back = core.loadGame(json);
  assert.deepEqual(back, s);
  assert.equal(core.serializeGame(back), json);
  // 读档后：解决窗口 + 推进一步，两侧结果一致
  const w = win(s, 'event.grain_crisis')[0];
  const inst = nodeInst(s, 'node.grain_reform')[0];
  core.resolveEventWindow(s, { windowId: w.windowId, optionId: 'open_granary' });
  core.advanceNodeStep(s, { nodeId: inst.nodeId });
  core.resolveEventWindow(back, { windowId: w.windowId, optionId: 'open_granary' });
  core.advanceNodeStep(back, { nodeId: inst.nodeId });
  assert.equal(core.serializeGame(back), core.serializeGame(s));
  tickTo(s, 2);
  tickTo(back, 2);
  assert.equal(core.serializeGame(back), core.serializeGame(s));
  // 同 seed 同操作 → 逐字节一致（两个独立 state，含概率事件掷骰）
  const a = mkState({ seed: 11 });
  const b = mkState({ seed: 11 });
  tickTo(a, 4);
  tickTo(b, 4);
  assert.equal(core.serializeGame(a), core.serializeGame(b));
  const rollsA = a.rng.rolls.filter((r) => r.label === 'event.event.raid');
  const rollsB = b.rng.rolls.filter((r) => r.label === 'event.event.raid');
  assert.deepEqual(rollsA, rollsB);
  assert.ok(rollsA.length >= 1, '3 年内概率事件应至少掷骰一次（0.5 概率；若极少见用 seed 11 仍应≥1）');
  // 无 probability 的事件/节点：结构层不掷骰（rng.draws 恒 0）
  const c = mkState({ seed: 11, noProbability: true });
  const d = mkState({ seed: 11, noProbability: true });
  tickTo(c, 3);
  tickTo(d, 3);
  assert.equal(c.rng.draws, 0, '无 probability 定义时事件/节点不掷骰');
  assert.equal(core.serializeGame(c), core.serializeGame(d));
  // world loadGame 仍可用（世界存档含事件字段）
  const world = core.initializeWorld({ player: s, ai: [], seed: 11, canonical: CANON });
  const wj = core.serializeWorld(world);
  assert.equal(core.serializeWorld(core.loadWorld(wj)), wj);
  core.disableRules();
});

test('W5 真实数据：无 events/nodes 的真实 pack（qin-han）正常 tick 且无 events 条目/无额外字段改动（no-op 不造假）；事件 API 返回空', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  const rt = packs.defaultContentRuntime;
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const seatId = 'seat.east-asia-core.qin-han';
  const seat = canon.seatById[seatId];
  let res;
  try {
    res = seat ? await rt.loadSeatContent(seatId, seat.entryYear) : null;
  } catch (e) {
    res = null;
  }
  if (!seat || !res || !res.ok || !res.bundle) {
    t.skip('qin-han pack 不可用');
    core.disableRules();
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    const state = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: 'auto' });
    assert.equal(state.rules?.enabled, true);
    // 该 pack 无 events/nodes 定义 → state.eventDefs 不存在或空
    assert.ok(!state.eventDefs || Object.keys(state.eventDefs).length === 0, 'qin-han 不应被造出事件定义');
    assert.ok(!state.nodeDefs || Object.keys(state.nodeDefs).length === 0);
    assert.equal(state.eventWindows, undefined, '无 defs 时 events 阶段不应创建运行态字段');
    core.advanceYear(state);
    assert.equal(state.currentYear, seat.entryYear + 1);
    // 与 W4 相同：tickLog 不应出现 'events' 条目（无 defs → 阶段返回 false，ran:false）
    assert.equal(state.tickLog.some((x) => x.kind === 'events'), false, '无事件定义的真实 pack 不应写 events tickLog');
    const yearEntry = state.tickLog.find((x) => x.kind === 'year');
    assert.ok(yearEntry, '年度 tick 仍正常');
    assert.equal(yearEntry.stages.find((s) => s.stage === 'events').ran, false, '无 defs → events 阶段 ran:false（不影响既有 tickLog）');
    assert.equal(state.rng.draws, 0, '无事件/无概率定义 → 不掷骰');
    // 显式事件 API：空列表，不造假
    assert.deepEqual(core.listEventWindows(state).windows, []);
    assert.deepEqual(core.listNodes(state).nodes, []);
    // 显式调用触发/到期：无定义 → 空结果，不改状态
    const before = core.serializeGame(state);
    assert.deepEqual(core.collectEventWindows(state).triggered, []);
    assert.deepEqual(core.autoResolveDueWindows(state).resolved, []);
    assert.deepEqual(core.triggerNodes(state).triggered, []);
    assert.deepEqual(core.autoResolveDueNodes(state).expired, []);
    assert.equal(core.serializeGame(state), before, '无定义时显式事件 API 不应改 state（除 ensure 空容器？——本断言允许 ensure 字段：见下）');
    // 存读档
    const json = core.serializeGame(state);
    assert.equal(core.serializeGame(core.loadGame(json)), json);
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});

test('W5 真实数据（若无 pack 带 events/nodes 则 skip）：带事件/节点定义的真实 seat pack → 初始化读入 eventDefs/nodeDefs、tick 有 events 或 pending 窗口/节点', async (t) => {
  core.disableRules();
  let packs;
  try {
    packs = await import('../src/content/packs/index.js');
  } catch (e) {
    t.skip('content packs 运行时不可用：' + (e && e.message));
    return;
  }
  const rt = packs.defaultContentRuntime;
  let canon;
  try {
    canon = await core.ensureCanonical();
  } catch (e) {
    t.skip('canonical 不可用：' + (e && e.code));
    return;
  }
  const candidates = Array.isArray(packs.W5_SEAT_IDS) && packs.W5_SEAT_IDS.length > 0 ? packs.W5_SEAT_IDS : canon.seats.map((s) => s.id);
  const foundAll = [];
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
    const ev = Array.isArray(r.bundle.events) ? r.bundle.events : [];
    const nd = Array.isArray(r.bundle.nodes) ? r.bundle.nodes : [];
    const hasEvDef = ev.some((x) => x && typeof x === 'object' && (x.trigger !== undefined || x.appears_if !== undefined || Array.isArray(x.options) || x.windowYears !== undefined || x.cooldownYears !== undefined || x.once !== undefined));
    const hasNdDef = nd.some((x) => x && typeof x === 'object' && (x.steps !== undefined || x.trigger !== undefined || x.appears_if !== undefined || x.deadlineYears !== undefined || x.precursorYears !== undefined));
    if (hasEvDef || hasNdDef) {
      foundAll.push({ seatId, seat, r });
    }
  }
  if (foundAll.length === 0) {
    t.skip('当前真实 seat packs 尚无 events/nodes 定义（W5 内容未落盘/未加）；本文件以夹具覆盖事件/节点语义 + 真实 pack no-op 用例');
    core.disableRules();
    return;
  }
  core.setContentLoader(async ({ seatId: sid, entryYear }) => rt.loadSeatContent(sid, entryYear));
  try {
    // 覆盖所有带定义的真实 pack（不只第一个）
    for (const { seatId, seat, r } of foundAll) {
      const state = await core.createGameAsync({ seatId, entryYear: seat.entryYear, seed: 1, content: r.bundle });
      assert.equal(state.rules?.enabled, true);
      const evCount = state.eventDefs ? Object.keys(state.eventDefs).length : 0;
      const ndCount = state.nodeDefs ? Object.keys(state.nodeDefs).length : 0;
      t.diagnostic(`real events/nodes pack: ${seatId} eventDefs=${evCount} nodeDefs=${ndCount}`);
      assert.ok(evCount + ndCount >= 1, '真实 pack 的 events/nodes 定义应读入 state.eventDefs/nodeDefs');
      core.advanceYear(state);
      const hasEventsTick = state.tickLog.some((x) => x.kind === 'events');
      const pendingWindows = Object.values(state.eventWindows || {}).filter((w) => w && w.status === 'pending').length;
      const pendingNodes = Object.values(state.nodeInstances || {}).filter((n) => n && (n.status === 'pending' || n.status === 'active')).length;
      t.diagnostic(`real events tick: tickLogEvents=${hasEventsTick} pendingWindows=${pendingWindows} pendingNodes=${pendingNodes} counters=${JSON.stringify(state.counters.events)}`);
      assert.ok(hasEventsTick || pendingWindows > 0 || pendingNodes > 0, '带定义的真实 pack 推进一年后应触发事件窗口/节点（或在到期后产生 events tickLog）');
      // 若存在 pending 窗口 → 真实解决一个（选可用选项或默认演化）
      const pending = core.listEventWindows(state).windows;
      if (pending.length > 0) {
        const w = pending[0];
        const avail = w.options.find((o) => o.available);
        const res = avail ? core.resolveEventWindow(state, { windowId: w.windowId, optionId: avail.id }) : core.resolveEventWindow(state, { windowId: w.windowId, ignore: true });
        t.diagnostic(`real event resolve: ${w.windowId} → ok=${res.ok} status=${res.status} outcomes=${JSON.stringify(res.outcomes)} effects=${JSON.stringify(res.effects)} errors=${JSON.stringify(res.errors || [])}`);
        assert.ok(res.ok === true || res.status === 'not_available', '真实事件窗口解决应成功或给出真实不可用原因');
        assert.deepEqual(res.errors || [], [], '真实事件解决不应有内容错误（事件定义字段应合法）');
      }
      // 若存在 open 节点 → 推进一真实节点步
      const openNodes = core.listNodes(state, { status: 'open' }).nodes;
      if (openNodes.length > 0) {
        const n = openNodes[0];
        const stepRes = core.advanceNodeStep(state, { nodeId: n.nodeId });
        t.diagnostic(`real node step: ${n.nodeId} → ok=${stepRes.ok} status=${stepRes.status} option=${stepRes.optionId} errors=${JSON.stringify(stepRes.errors || [])}`);
        assert.equal(stepRes.ok, true);
        assert.deepEqual(stepRes.errors || [], [], '真实节点步不应有内容错误');
      }
      const json = core.serializeGame(state);
      assert.equal(core.serializeGame(core.loadGame(json)), json);
    }
  } finally {
    core.setContentLoader(null);
    core.disableRules();
  }
});
