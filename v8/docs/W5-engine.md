# W5 规则 v5（v8-engine-dev）结果：事件 / 年步短事件窗 / 重要节点 v1

> W5 事件/节点是**内容驱动的 v1 框架**：定义来自 seat pack（`objects.events`/`objects.nodes` → `state.eventDefs`/`state.nodeDefs`）；不写死剧本；**无定义 → no-op（不造事件、不写 events tickLog、不掷骰）**。不是完整事件库、不是平衡、不是 120 席 AI、不是交付。W0–W4 全部 API/行为/测试保留（本机实跑 67/67 通过 + 1 skip=真实 events pack 尚未落盘；W0–W4 59 项全绿）。
> 写范围：`v8/src/core/rules/events.js`（新增）、`rules/content.js`（事件/节点定义识别与载入）、`rules/engine.js`（events 阶段挂接）、`rules/index.js`（导出）、`core/hooks.js`（`change_register` 增加 `op:'sub'` 兼容；核心小改，见 §7）、`v8/tests/w5-events.test.mjs`、本文件。未改 canonical / data / ui / 旧 v5。

## 1. 文件
- `v8/src/core/rules/events.js`：`runEventsStage`、`collectEventWindows`、`autoResolveDueWindows`、`resolveEventWindow`、`listEventWindows`、`triggerNodes`、`advanceNodeStep`、`listNodes`、`autoResolveDueNodes`、`ensureEventState`。
- `rules/content.js`：bundle `eventDefs|event_defs|events`/`nodeDefs|node_defs|nodes` → `state.eventDefs`/`state.nodeDefs`（按形状识别；旧式事件实例仍进 `state.events`/`state.nodes`）；`counts.eventDefs/nodeDefs`。
- `rules/engine.js`：`enableRules` 增加 `events: runEventsStage`（tick 顺序：flow → **events** → phi → execution → 拍界结算/期目标检验 → 代界检验）；`disableRules` 移除 `events`。
- `core/hooks.js`：`change_register` 现在接受 `op:'add'|'sub'|'set'`（`sub` = 减；W0–W4 的 add/set 行为不变；原先 sub 会 E_HOOK_INVALID）。
- `v8/tests/w5-events.test.mjs`：9 项（8 pass + 1 skip：真实 events/nodes pack 尚未落盘）。

## 2. 内容入口 / 字段（W5 与 data-dev 对齐，已定稿）

data-dev：pack `objects.events` → `bundle.events` + 别名 `bundle.eventDefs`；`objects.nodes` → `bundle.nodes` + 别名 `bundle.nodeDefs`；引擎两套键都读（同 id 去重），**按形状识别定义**：
- 事件定义形状（任一：`trigger`/`appears_if`/`conditions`/`options`/`defaultOutcome`/`default_outcome`/`defaultEvolution`/`default_evolution`/`windowYears`/`window_years`/`cooldownYears`/`cooldown_years`/`once`/`repeatable`/`precursor`/`precursors`/`portent`/`portents`/`severity`/`importance`/`ignorable`/`probability`/`chance`）→ `state.eventDefs[id]`；否则为旧式实例 → `state.events`（W1 测试 `{id,templateRef,year}` 不回归）。
- 节点定义形状（任一：`trigger`/`appears_if`/`conditions`/`steps`/`deadlineYears`/`deadline_years`/`precursorYears`/`precursor_years`/`windowYears`/`window_years`/`precursor`/`precursors`/`portent`/`portents`/`aftermath`/`defaultOutcome`/`probability`/`chance`/`once`/`repeatable`/`cooldownYears`/`cooldown_years`/`severity`/`ignorable`）→ `state.nodeDefs[id]`；否则 `state.nodes`。
- `objects.events: []`（现 data 默认）→ 无定义、no-op。W1–W4 现有 packs 无 events/nodes → 行为完全不变（已实跑）。

### 事件定义（state.eventDefs[id]）
`id`（必填）、`name/title`、`summary/description/text`、触发/期限字段（顶层或 `trigger:{...}` 内，trigger 内优先）：
`appears_if|conditions`（条件名数组/单个：`state.conditionTable[name]` → 事实 key/statement → flags → 谓词对象；数组全满足）、`cannot_if`（满足则否决）、`probability`（0..1；**仅当给出才** 用 `chanceEvent(state, p, 'event.<id>')` 事件层掷骰；不给=条件满足即确定触发）、`once:true`/`repeatable:false`（只触发一次；默认可重复）、`cooldownYears`（自上次**解决**年计；默认 0）、`windowYears`（期限年数；默认 1 → `dueYear = triggeredYear + windowYears`；0=触发当 tick 即自动默认演化）、`precursor`/`portent`（前兆文本；窗口展示）、`severity/importance`（展示）、`ignorable`（默认 true；false 时 `resolveEventWindow ignore:true` 被拒 `not_ignorable`，但**到期仍自动默认演化**）。
`options:[{id, label, text?, conditions?/requires?, executor?（actor id 需在 state.actors 且未 removed）, effects?（HOOK_IDS 钩子数组/单个）, H?/hazard?（H 模板）}]`；
`defaultOutcome?/defaultEvolution?/default?`：忽略/到期时的默认演化（`{effects?[], H?}` 或效果/H 数组）；
`effects?[], H?`：触发当刻立即结算（可选）；`evidence_refs?/sources?`。

### 节点定义（state.nodeDefs[id]）
`id`、`name/title`、`summary`、触发字段同事件 + `deadlineYears|precursorYears|windowYears`（默认 1；`dueYear = triggeredYear + deadlineYears`）、
`steps:[{id?, prompt/title/text?, options:[{id, label, text?, conditions?/requires?, executor?, effects?, H?/hazard?}], default?: optionId}]`（2–4 步为宜，引擎接受 ≥1）、
`defaultOutcome?`（到期未开始/无可用选项 → 默认演化 → status 'expired'）、`aftermath?`（走完所有步后的余波 → status 'resolved'）、`effects?[], H?`（触发当刻）、`evidence_refs?`。

### effects / H 口径
- `effects` 仅 `HOOK_IDS` 白名单（经 `applyEffectHook`，不执行自由代码）。可用：`change_register`（`{region, register, op:'add'|'sub'|'set', value, unit}`；add/sub 单位须与已有 register 一致；新 register 以 add/sub 从 0 起）、`add_fact`（fact_key, statement, evidence_refs）、`set_flag`（key, value 标量）、`emit_consequence`（H params）、`add_obligation`、`add_policy_clause`（需 policyTemplateRef）、`modify_acknowledgement`（actor, basis）、`create_institution`、`add_channel`、`add_coalition`、`trigger_event`、`create_node` 等已实现记账钩子；规则型 deferred 钩子（`spawn_current` 等）会记 deferred 不改状态。
- `H` = H 模板（`emit_consequence` 的 params；必填 `who_bears[]/harms[]/text_concise/text_explicit`；可选 magnitude/distribution/mechanism_effects/accounting/evidence_refs；两档叙述共用 mechanism_effects）。引擎把 `H` 转成 `emit_consequence` → `state.outcomes['h.N']`。
- 字段不全/未知钩子 → 记 `state.log{kind:'event_effect_invalid', error}` 并继续（不崩、不造假）；`event_effect_invalid` 亦出现在返回的 `errors[]`。

## 3. API（全部从 `v8/src/core/index.js` 导出；同步）

```js
runEventsStage(state, ctx?)                       // tick events 阶段本体（enableRules 已挂；无 defs/pending → 返回 false、不改 state/tickLog）
collectEventWindows(state, {year?}) -> {ok, year, triggered:[{windowId, eventId, eventDefId, name, triggeredYear, dueYear, immediate?}]}
autoResolveDueWindows(state, {year?}) -> {ok, year, resolved:[{windowId, eventId, eventDefId, dueYear, resolvedYear, outcomes[], effects[], deferred[], errors[]}]}
resolveEventWindow(state, {windowId, optionId?, ignore?, by?}) -> {ok, status:'resolved'|'ignored'|'not_found'|'not_pending'|'not_available'|'invalid', windowId, eventId, optionId, ignored, resolvedYear, outcomes[], effects[], deferred[], errors[], reasons?, code?}
listEventWindows(state, {status?:'pending'|'all'|具体状态}) -> {ok, status:'available', count, windows:[{windowId, eventId, eventDefId, name, summary, triggeredYear, dueYear, yearsLeft, status, severity, ignorable, precursor[], options:[{id,label,text,available,reasons[]}], defaultOutcome, evidence_refs, ...(resolved/ignored: resolvedYear, optionId, ignored, result)}]}
triggerNodes(state, {year?}) -> {ok, year, triggered:[{nodeId, nodeDefId, name, triggeredYear, dueYear, immediate?}]}
advanceNodeStep(state, {nodeId, optionId?, by?}) -> {ok, status:'step'|'resolved'|'expired'|'not_found'|'not_active'|'not_available'|'invalid', nodeId, nodeDefId, stepIndex, stepIndexTotal, optionId, defaulted, outcomes[], effects[], deferred[], skipped[], errors[], aftermath?, reasons?, code?}
listNodes(state, {status?:'all'|'pending'|'active'|'resolved'|'expired'|'open'}) -> {ok, status:'available', count, nodes:[{nodeId, nodeDefId, name, summary, status, triggeredYear, dueYear, yearsLeft, stepIndex, stepCount, severity, precursor[], currentStep:null|{prompt, options:[{id,label,text,available,reasons[]}]}, historyLength, resolvedYear?, evidence_refs}]}
autoResolveDueNodes(state, {year?}) -> {ok, year, expired:[{nodeId, nodeDefId, dueYear, resolvedYear, outcomes[], effects[], errors[]}]}
```

## 4. 事件/节点语义与 tick 挂接

- **events 阶段**（进入年 Y 的年步；在 flow 之后、phi 之前；仅 `state.rules.enabled===true` 的 state）：
  1. 触发新事件：每个定义（未 pending 重复、once 未用、cooldown 未到、cannot_if 未触发、appears_if 全满足；给了 probability 则事件层掷骰）→ 新 `state.eventWindows[windowId='win.<defId>.<n>']`，`status:'pending'`，`dueYear=Y+windowYears`；触发当刻 effects/H 结算；写 `state.log{kind:'event_triggered'}`、`counters.events.windowsTriggered++`。
  2. 触发新节点：同条件判断（同定义已有 pending/active 节点则跳过）→ `state.nodeInstances[nodeId='node.<defId>.<n>']`，`status:'pending'`，`dueYear=Y+deadlineYears`；写 `node_triggered`/`nodesTriggered++`。
  3. 到期自动默认演化：pending 窗口 `dueYear<=Y` → `defaultOutcome` → `status:'auto'`（`resolvedYear=Y`、`ignored=true`、`resolvedBy:'auto_due'`、`lastResolvedYear=Y`）；pending 节点 `dueYear<=Y` → `defaultOutcome` → `status:'expired'`（`resolvedYear=Y`、`lastResolvedYear=Y`）。顺序为“先触发、后到期”：因此 `windowYears/deadlineYears:0` 的新窗口/节点在同 tick 立即默认演化。
  4. 若有任何记录 → `state.tickLog.push({kind:'events', year:Y, periodIndex, records:[{type:'event_triggered'|'event_auto_resolved'|'node_triggered'|'node_expired', ...}]})`；无记录不写。
- **显式解决事件** `resolveEventWindow`：`optionId` 需存在且可用（conditions 经 resolveConditions；executor 存在于 state.actors 且未 removed）否则 `invalid E_EVENT_OPTION` / `not_available` + `reasons`（`conditions` 失败 → `condition_unmet:<name>`；执行者缺失 → `executor_missing:<id>`）；成功 → 应用选项 effects+H → 窗口 `status:'resolved'`、`resolvedYear`、`optionId`、`resolvedBy`、`result`；`lastResolvedYear=Y`；`windowsResolved++`；`state.log{kind:'event_resolved'}` + `tickLog{kind:'event_resolved'}`。`ignore:true` 或省略 `optionId` → 默认演化 → `status:'ignored'`（`ignorable:false` 时 `ignore:true` → `not_available 'not_ignorable'`；省略 optionId 仍按默认演化）。已解决再调 → `not_pending`；不存在 → `not_found`。
- **节点步** `advanceNodeStep`：pending→首次调用转 active（`startedYear=Y`）；每调用推进 1 步：指定 `optionId` 需存在且可用；省略 → 用 `step.default`（若可用）否则首个可用选项（`defaulted:true`）；无可用选项 → `defaultOutcome` → `status:'expired'`；应用选项 effects+H → `history.push({year, stepIndex, optionId, defaulted, effects, outcomes, errors})`、`stepIndex++`、`nodeSteps++`；走完所有 steps → 应用 `aftermath` → `status:'resolved'`、`nodesResolved++`、`lastResolvedYear=Y`；`state.log{node_step}` + `tickLog{kind:'node_step', stepIndex, optionId, defaulted, status, outcomes, effects, errors, aftermath?}` + 完成时 `state.log{node_resolved}`。已完成/过期 → `not_active`；不存在 → `not_found`。
- **可忽略/默认演化**：`ignorable` 仅限制显式 `ignore:true`；**到期未决总是自动默认演化**。无选项可用（节点）→ 默认演化。
- **冷却/一次性**：`once:true` 或 `repeatable:false` → 以触发计数 `_runtime.count` 判一次；`cooldownYears` 以 `_runtime.lastResolvedYear` 计（`year - lastResolvedYear >= cooldownYears` 才可再触发；0 → 次年即可）；同定义 pending/active 期间不重复触发；即时到期（windowYears/deadlineYears 0）也在触发年即设 lastResolvedYear。
- **RNG/确定性**：仅定义给 `probability`（0<p<1）时调用 `chanceEvent(state, p, 'event.<id>', {eventId})`（事件层；写 `rng.rolls` 与 `state.log{kind:'event_roll'}`）；其余结构性（不掷骰）。无 probability 的事件/节点组合 `rng.draws===0`。同 seed 同操作 → `serializeGame` 逐字节一致（测试 4 年含概率 roll 一致）。
- **log/tickLog/counters**：`state.log` kinds：`event_triggered`, `event_resolved`, `event_auto_resolved`, `node_triggered`, `node_step`, `node_resolved`, `node_expired`, `event_effect_invalid`, `event_roll`（chanceEvent）；`state.tickLog` kinds：`events`（tick 汇总）、`event_resolved`、`node_step`。`state.counters.events = {windowsTriggered, windowsResolved, windowsAuto, nodesTriggered, nodeSteps, nodesResolved, nodesExpired}`。
- **存读档**：`state.eventDefs/nodeDefs/eventWindows/nodeInstances/counters.events/seq.{windows,nodes,events}` 均为普通可序列化字段；W0 `validateState` 不拒绝额外字段 → `serializeGame/loadGame` 往返一致、读档后续跑一致（测试）；世界存档 `serializeWorld` 含玩家/AI state（事件字段在内）亦往返一致（测试验世界链路）。

## 5. 无定义 / no-op（W0–W4 不回归）

- `runEventsStage` 在 `state.eventDefs/nodeDefs` 均空且无 pending 窗口/节点时**在 ensure 之前即返回 false**：不创建任何运行态字段、不写 tickLog、不掷骰、`year` 条目 `stages[events].ran=false`（与 W1–W4 完全一致）。
- 真实 pack（qin-han 等当前无 events/nodes）已测：`state.eventDefs` 不存在/空、`state.eventWindows===undefined`、advanceYear 后 tickLog 无 `events` 条目、`rng.draws===0`、列表 API 返回 `[]`、显式触发/到期 API 空结果（不造假）。
- 旧式事件实例（`{id,templateRef,year}`）仍进 `state.events`（W1 测试 `counts.events===1` 不回归）；`state.nodes` 旧式实例仍可被 `create_node` 钩子写入。

## 6. 真实 vs 夹具

- **夹具**（`w5-events.test.mjs`，seat.w5.a，-221）：7 个事件定义 + 3 个节点定义，覆盖触发条件（appears_if/cannot_if/conditions 表）、否决（cannot_if）、一次/冷却/可重复、即时到期（windowYears 0）、概率事件（0.5，chanceEvent 留痕）、选项（可用/执行者缺失/条件未满足/不存在）、effects（change_register sub/add、add_fact、set_flag）+ H（两档叙述进 `state.outcomes`）、默认演化（忽略/到期/无可用选项/节点到期）、节点 2 步（默认选项/显式选项/默认不可用回退首个可用/aftermath）、节点 pending 到期 expired、存读档/续跑、确定性、世界存档链路。
- **真实数据**：`w5-events.test.mjs` 真实 no-op 用例（qin-han，真实 runtime）通过；真实 events/nodes pack 自动发现用例**已实跑通过（W5 56/56 席终态复跑，覆盖全部 2 个带定义的真实 pack）**：
  - `seat.east-asia-core.yuan`（元，W5 新席）：`bundle.events` 1 条（`event.yuan.xiangfan-grain-1271`）→ `createGameAsync({content:'auto'})` 读入 `state.eventDefs[...]` → `advanceYear`：`tickLog` 有 `events` 条目、`pendingWindows=1`（`win.event.yuan.xiangfan-grain-1271.1`）、`counters.events.windowsTriggered=1` → 真实解决（可用选项）→ `ok:true, status:'resolved'`、`outcomes:['h.3']`、`effects:[{hook:'change_register', id:'OZ-01:tax_grain'}]`、`errors:[]` → 存读档往返一致。
  - `seat.southeast-asia.angkor`（吴哥，W5 新席）：`bundle.events` 1 条（`event.angkor.devaraja_levy_802`）→ `createGameAsync({content:'auto'})` 读入 `state.eventDefs[...]` → `advanceYear`：`tickLog` 有 `events` 条目、`pendingWindows=1`（`win.event.angkor.devaraja_levy_802.1`）→ 真实解决（可用选项）→ `ok:true, status:'resolved'`、`outcomes:['h.1']`、`effects:[{hook:'change_register', id:'OZ-05:rice_tons'}]`、`errors:[]` → 存读档往返一致。
  - 两个真实 pack 的 `nodeDefs=0`（真实节点定义 0 席）→ 节点语义仅由夹具覆盖；若后续 pack 提供会由同一用例自动发现并推进真实节点步（用例现已遍历所有带定义的真实 pack，不只第一个）。真实事件内容审核/单位与史实依据由 content-architect/writers/lead 负责；夹具语义不等同真实内容审核。

## 7. 修改说明（W0–W4 兼容性）

- `core/hooks.js`：`change_register` 新增 `op:'sub'`（=减），add/set 行为不变；W0–W4 全部测试通过（W1 测试中原本对非法 op 的断言？无；只有 add/set 用例）。此改动让事件/内容可自然写“减仓/减员”，无需负值 add。
- `rules/content.js`：`events` 键从“全进 state.events”改为按形状分派（定义 → eventDefs，旧式实例 → events）；W1 夹具实例 `{id,templateRef,year}` 形状不含定义键 → 仍进 state.events（W1 测试 59/59 通过验证）。新增 `counts.eventDefs/nodeDefs/nodes`（不改变既有 counts 键语义）。
- `rules/engine.js`：enableRules 增 events 钩子（无 defs → false）；disableRules 增 events:null。对无 defs 的 state（W1–W4 全部内容）零影响。
- `rules/index.js`：追加 events 导出（core/index.js 自动带出）。

## 8. 测试（实跑，Node v24.14.0）

- `node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs v8/tests/w3-rules.test.mjs v8/tests/w4-rules.test.mjs v8/tests/w5-events.test.mjs` → **68 tests / 68 pass / 0 fail / 0 skip**（W0 22 + W1 11 + W2 9 + W3 8 + W4 9 + W5 9；真实元/吴哥 event 用例已实跑通过，见 §6）。W0–W4 既有 59 项全绿，无回归。
- W5 测试项：① 初始化/触发/条件/否决/一次/即时到期/概率 roll/tickLog/counters/list 视图/选项可用性；② 事件解决（选项 effects+H/领域量、执行者缺失/不存在选项、not_pending、列表更新）；③ 忽略/默认演化/ignorable:false；④ 到期自动默认演化（事件+节点）、cooldown 从解决年计、once 不再触发、重复定义再触发（grain_crisis -218；cooldown_event -217；node.grain_reform -216）；⑤ 节点默认路径（default→不可用回退首个可用→aftermath；真实 effects）；⑥ 节点显式选项（条件不可用/执行者缺失）、无可用选项→默认演化 expired；⑦ 存读档/续跑/同 seed 逐字节一致/概率 roll 留痕/无 probability 时 rng.draws=0/世界存档链路；⑧ 真实 qin-han no-op；⑨ 真实 events/nodes pack 自动发现（遍历全部带定义的真实 pack：元 + 吴哥，各解决一条真实事件，见 §6）。
- 全量 `v8/tests/**/*.test.mjs`（W5 56/56 席终态，本机实跑）：**194 tests / 194 pass / 0 fail / 0 skip**（含 W5 9/9 与 core*+rules+w2–w5 68/68）；data-dev 独立复跑同样 194/194 pass、56/56 席有效 0 警告、必做 55/55、W5 入口 20/20。

## 9. 未做 / 限制（W6+）

- 事件/节点为 v1：无事件链/阶段推进器、无跨政体/世界网络事件、无内容包中的事件模板/史例锚点/前兆自动生成；`probability` 仅简单独立概率（无条件概率分布/前兆贝叶斯）；无自动“结构阈值→节点”检测（节点由内容定义直接触发）；节点 active 状态不会自动推进（需 `advanceNodeStep` 调用；到期仅对 pending 生效）；短事件窗的“拍内 5–10 年逐年事件窗/默认演化”未做（events 阶段按年运行，不改变拍长/拍内摘要）；`events` 阶段在校验上依赖 `state.rules.enabled`（W0 state 不跑事件）。
- 未做 AI v2/网络迁移/失败自动判定/120 席 AI/完整六环/校准/平衡/性能实测；不称完整事件系统/完整规则已验证。
- `H`/effects 只认已实现记账钩子；`spawn_current` 等 deferred 钩子在事件里会记 deferred（不改状态）；内容字段错误记 note 不崩（事件效果可能部分未应用，`errors[]` 可查）。
- 未写 `W5-engine.md` 之外文档；未改 canonical/data/ui；真实事件内容审核由 content-architect/writers/lead 负责。
