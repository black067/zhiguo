# W6 规则 v6（v8-engine-dev）结果：结构阈值→事件/重要节点 v2 + 内容驱动的自动失败/崩解 v1（+ AI v2）

> W6 是**事件/节点 v2 的阈值扩展 + 自动失败 v1**：阈值与失败条件全部由内容声明（`objects.events`/`objects.nodes` 的 `thresholds`、`objects.failureConditions`），引擎不写死“必然崩解”数值、不写死剧本、不写分数/排名/善良分。不是成功条件/失败校准、不是完整规则、不是 120 席 AI、不是交付。W0–W5 全部 API/行为/测试保留（本机实跑引擎侧 **80/80 pass**；其中 W0–W5 68/68 不回归）。**无阈值事件/无 failureConditions 的状态行为与 W5/W0 完全一致**（不新增 tickLog 条目、不建新字段、`year.stages` 仍为 4 阶段）。
> 写范围：新增 `v8/src/core/rules/failure.js`；改 `rules/events.js`（阈值触发 v2）、`rules/content.js`（failureConditions 读入 + counts）、`rules/engine.js`（注册 ending 钩子）、`rules/history.js`（failureTriggers 呈报）、`rules/world.js`（AI v2：ending 后不出招）、`rules/index.js`（导出）、`core/tick.js`（经 lead 同意：`HOOK_NAMES` 加可选 `ending` 钩子，年度四阶段后调用；不新增 TICK_STAGES）、`v8/tests/w6-engine.test.mjs`（12 项）、本文件。未改 canonical / data / ui / 旧 v5；未改 `core/index.js`（`export *` 自动带出）。

## 1. 文件
- `v8/src/core/rules/events.js`：阈值触发 v2（`evaluateThresholds`、`ensureThresholdState`、`listThresholdStates` 导出；`triggerGate(state, def, year, kind)` 支持 `thresholds`/`register_thresholds`；窗口/节点实例记录 `thresholdEvidence`；`listEventWindows`/`listNodes` 视图暴露 `thresholdEvidence`；tickLog/log 的 `event_triggered`/`node_triggered` 带 `thresholds` 依据）。
- `v8/src/core/rules/failure.js`（新增）：`listFailureConditions`、`checkFailureConditions`、`runEndingStage`、`ensureFailureState`、`FAILURE_KINDS`。
- `v8/src/core/rules/content.js`：bundle `failureConditions`/`failure_conditions`/`failureDefs`/`failures`/`endings`/`collapseConditions`/`collapse_conditions`（顶层或嵌套 `objects.*`）→ `state.failureConditions`（keyed by id；无定义不建该字段）；`counts.failureConditions`。
- `v8/src/core/rules/engine.js`：`enableRules` 注册 `ending: runEndingStage`；`disableRules` 移除。
- `v8/src/core/tick.js`：`HOOK_NAMES` 增加可选 `ending`；`advanceYear` 在 `runAnnualTick`（flow→events→phi→execution）之后、`settlePeriod` 之前调用 `hooks.ending`（若注册）。`tickLog` 的 `year.stages` 仍只有 4 个 TICK_STAGES（不新增阶段）；ending 仅在触发时由钩子自己写 `tickLog{kind:'ending'}`。`registerTickHooks` 允许 `ending`；`getTickHooks/resetTickHooks` 行为不变。
- `v8/src/core/rules/history.js`：`evaluateHistory(state).failureTriggers` 在该 state 有 failureConditions 时 `available:true`（含 count/说明）；无定义时保持原 `available:false`（W3 测试口径不变）。
- `v8/src/core/rules/world.js`：AI v2（见 §6）。
- `v8/src/core/rules/index.js`：`export * from './failure.js'`（events 既有导出已带出；core/index.js `export *` 自动暴露）。
- `v8/tests/w6-engine.test.mjs`：12 项（见 §8）。

## 2. 结构阈值触发（事件/节点 v2；内容驱动）
字段（定义顶层，或 `trigger:{...}` 内；trigger 内优先；与 W5 字段并存）：
```js
thresholds: [ { register: 'grain', region: 'OZ-01', op: 'gte'|'lte'|'gt'|'lt', value: 90, years: 2 } ]
// 别名：register_thresholds / registerThresholds / structuralThresholds；register 别名 registerId/name/registerName
// op 别名：>= <= > < （ge/le 也接受）；value 必填有限数；region 可省；years 默认 1（≥1 整数，向下取整）
```
- `register` = `state.registers[region][register]` 的键名（如 `rice_tons`/`grain`；前缀 `register.`/`reg.` 会被去掉，同 content.js 归一）；**不是** `OZ-05:rice_tons` 拼接串。
- `region` 给出 → 读该区；省略 → 扫描所有持有该 register 的区域（任一满足即该阈值满足；记录 values 供复核，current 取首个）。当前值取 `state.registers[region][register].value`（或直接数字）。
- 语义（`years` = **连续满足年数**）：
  - 每年 events 阶段对定义评估（`collectEventWindows`/`triggerNodes` → `triggerGate`）；首次满足该年记 `sinceYear=Y`、`sustainedYears=1`；连续满足到 `Y - sinceYear + 1 >= years` 的那一年该阈值 `satisfied=true`。
  - 不满足 → `met=false, sinceYear=null`（中断重置）；之后重新满足从新年份起算。
  - 同一年重复评估不重复计时；若跨年但中间有未评估年份（显式按年跳调）→ 视为中断重置。
  - 定义整体触发需：**所有** thresholds `satisfied` 且（若给）`appears_if`/`conditions`/`facts`/`flags` 全满足 且 `cannot_if` 不成立 且 once/cooldown 允许 且（若给）probability 通过。
  - 阈值连续年独立计时：`appears_if`/`cannot_if`/facts/flags 不满足的年份不触发，但阈值连续性照常记录（恢复后按 `sinceYear` 判定）；`cannot_if` 成立的年份仍会评估阈值（在 cannot 检查之前）。**同定义存在 pending 窗口/节点时该定义本轮不评估也不触发**（不重复触发）；该窗口到期自动演化/解决后，下一评估年阈值重新起算。
  - 触发成功后该定义阈值连续年重置（`met=false, sinceYear=null`）：默认可重复的定义需重新连续满足 `years` 年才再次触发；once/cooldown 仍按 W5 规则生效。
  - 无 `thresholds`（未给/空数组）→ 完全走 W5 逻辑，不建 `state.structuralThresholds`，窗口/节点实例不新增 `thresholdEvidence` 字段（视图统一给空数组）。
  - 未解析（register 缺失/区域缺失/未知 op/非法 value）→ 视为未满足 → 不触发；`noteOnce` 记 `state.log{kind:'rule_note', note:'threshold_unresolved:...'/'threshold_invalid:...'}`（一次）。
  - 不掷骰、不写死数值；阈值依据来源为内容定义 + state.registers 真实值。
- 记录/视图：
  - `state.structuralThresholds[key]`（key=`${kind}:${defId}:${index}`，kind=`event`|`node`；惰性创建）：`{met, sinceYear, lastYear, current, unit, values, register, region, op, value, requiredYears}` → 普通可序列化字段，存读档/续跑一致。
  - 窗口/节点实例快照 `thresholdEvidence[] = [{register, region, op, value, unit, current, values[], requiredYears, sinceYear, sustainedYears, met, resolved}]`；`listEventWindows(state).windows[].thresholdEvidence`、`listNodes(state).nodes[].thresholdEvidence` 可读。
  - `state.log` `event_triggered`/`node_triggered` 与 `tickLog{kind:'events'}` 的 records（`event_triggered`/`node_triggered`）在带阈值时含 `thresholds:[...]`。
  - `evaluateThresholds(state, def, year, kind='event', {commit?:boolean})` → `{has, ok, details[]}`（导出，可显式评估；`commit:false` 只读）；`listThresholdStates(state)` → `{ok, year, count, thresholds:[{key, register, region, op, value, current, unit, values, requiredYears, met, sinceYear, sustainedYears, lastEvaluatedYear, satisfied}]}`。
  - 例：grain=85、`thresholds:[{register:'grain', region:'OZ-01', op:'lte', value:90, years:2}]`、`windowYears:1`：进入年 Y=-220 → met since -220 (1/2) 不触发；Y=-219 → 2/2 触发 → 窗口 `triggeredYear=-219, dueYear=-218`，`thresholdEvidence[0]={...current:85, sinceYear:-220, sustainedYears:2}`；Y=-218 到期默认演化 `status:'auto'`。

## 3. 自动失败/崩解判定 v1（内容驱动；结局 d 的失败终点）
内容入口：pack `objects.failureConditions`（别名 `failure_conditions`/`failures`/`endings`/`collapseConditions`/`collapse_conditions`/`failureDefs`）→ bundle 同名键 + `failureDefs` 别名 → `state.failureConditions[d.id]`（无定义不建字段）。data-dev 已按此透传/宽松校验（id 唯一、禁键深扫、effects 对象白名单）。
定义字段：
```js
{
  id, name|title, kind: 'collapse'|'conquest'|'revolution'|'deposition'|'fragmentation'|'fiscal_collapse'|'other'|(其它字符串),
  description|summary,
  appears_if|conditions,            // 条件名/事实 key/谓词/数组（同 W5 resolveConditions）
  facts? / flags?,                  // 与 appears_if 并列（全满足）
  thresholds?: [{ register, region?, op:'gte'|'lte'|'gt'|'lt', value, years? }],   // 同 §2
  yearsToTrigger?|graceYears?|sustainYears?|consecutiveYears?,   // 整体连续满足年数；默认 1（≥1 整数）
  evidence_refs?|sources?,
  whoBears?|who?|bearers?,          // 承担者（字符串/数组/对象；H.who_bears 也计入）
  consequences?|effects?, H?|hazard?,   // 后果：hook 对象数组/单对象/{effects,H}；H 模板 → outcomes
  unaccounted?, onTrigger?          // 可选备注（unaccounted 进 ending.unaccounted；onTrigger 仅原样保留，不执行）
}
```
语义：
- 评估时机：**年步 ending 阶段**——`advanceYear` 每年在年度 `flow→events→phi→execution` 之后、拍界 `periodSettlement` 之前调用 `hooks.ending`（由 `enableRules` 注册 `runEndingStage`）。也可显式 `checkFailureConditions(state,{year?})`。`listFailureConditions(state,{year?})` **只读**（不写 ending/不推进持续年）。
- 每条定义：`appears_if/conditions + facts/flags` 全满足 且 `thresholds` 全部满足（含各自 `years` 持续）→ `met=true`；否则 false（未解析条件/缺 register/非法 op/非法 value → 未满足，不触发）。
- 连续年（整体）：`met` 连续为 true 的年数（从首次 met 年起 `sinceYear`）；中断/跳年重置为 0；连续满 `yearsToTrigger`（默认 1）→ **自动写 ending**。
  - 记录在 `state.failureState[defId] = {met, consecutiveYears, sinceYear, lastYear}`（惰性；仅 commit 的评估写；普通可序列化字段）。
  - **无任何条件（无条件/无阈值）→ 永不触发**（missing 报 `no_conditions`），不写“必然崩解”。
  - 已显式 ending（`retireSeat`/`declareEnding`）→ ending 阶段直接返回 false，不覆盖、不写 tickLog、不建运行态。
  - 已自动 ending → 不再重复触发；`checkFailureConditions` 返回 `already_ended` 只读评估。
  - 同年多条定义同时满足 → 只触发第一条（按 state.failureConditions 的键序，确定性）；其余仍在 evaluated 中列 `wouldTrigger`（不会二次 ending）。
- 自动 ending 写入（触发时）：
  ```js
  state.ending = {
    declared:true, auto:true, kind:'failure', failureKind:<内容 kind，如 fiscal_collapse>,
    failureConditionId:id, year, triggeredYear:year, reason:`auto_failure:${id}`,
    title, summary,
    conditions:[...条件解析明细], thresholds:[...阈值明细（含 current/unit/sinceYear/sustainedYears）],
    evidence_refs:[...], whoBears:[...], unaccounted:[...],
    how:{type:'auto_failure', failureConditionId, failureKind, requiredYears, consecutiveYears, sinceYear, conditions, thresholds, note},
    outcomes:[...] /* H → state.outcomes['h.N'] */, effects:[...] /* 已应用 hooks */, deferred:[...], errors:[...],
    declaredBy:'engine-auto'
  }
  state.ended（若空）= { reason:'failure', year, auto:true, failureConditionId:id }
  ```
  - 顶层 `kind` 固定 `'failure'`（∈ W3 `ENDING_KINDS`，兼容 evaluateHistory/UI/守卫）；内容 kind 保留在 `failureKind`。
  - 后果：`effects`/`consequences`（hook 对象，走 `applyEffectHook` 白名单）+ `H` 模板（`emit_consequence` → `state.outcomes`）；字段不全/未知 hook → `state.log{kind:'event_effect_invalid'}` + `ending.errors[]`（不崩；ending 仍写入）。
  - 日志：`state.log{kind:'ending_auto_failure', failureConditionId, failureKind, title, whoBears, outcomes, effects, errors}`；`state.tickLog{kind:'ending', year, periodIndex, records:[{type:'ending_auto_failure', failureConditionId, kind, failureKind, title, summary, whoBears, unaccounted, requiredYears, consecutiveYears, sinceYear, outcomes, effects, deferred, errors, thresholds, conditions}]}`（仅触发时写一条）。`state.counters.failures={evaluated, triggered}`（惰性）。`year.stages` 不新增阶段。
- 失败后：
  - 玩家动作走既有 `seat_ended` 守卫（因 `ending.declared===true`）：`takePolicyProposal`/`proposePolicy`/`adoptPolicy` → `{ok:false,status:'not_available',reason:'seat_ended'}`；`policyFeasibilityReport.status='seat_ended'`；`listAvailablePolicyProposals=[]`；`listGoalActions.ended=true`、解释/偏离动作 `reason:'seat_ended'`。
  - **时间可继续**：`advanceYear` 不受 ending 阻止（会继续跑 flow/events/phi/execution，ending 阶段因已结束返回 false；不会重复写 ending tickLog）。世界/玩家时钟照常。
  - **继任可用**：`state.ending.declared===true` 满足继任前置（`planSuccession` 不再返回 `seat_not_ended`；`listSuccessorOptions` 正常）；`retireSeat`/`declareEnding` → `{ok:false,status:'already_ended'}`（不覆盖自动 ending）。
  - `evaluateHistory(state)`：`ending.auto/failureKind` 可读；`failureTriggers.available=true`（有定义时）并带说明；无总分/排名/善良分（测试断言 ending 无 score/rank/total/goodness 等键、history 无 totalScore）。
- API 返回：
  - `listFailureConditions(state,{year?})` → `{ok, status:'available'|'none'|'already_ended', count, alreadyEnded, ending?, year, conditions:[{id,name,kind,description,conditions[],thresholds[],met,consecutiveYears,sinceYear,requiredYears,wouldTrigger,missing[],evidence_refs,whoBears}]}`（无定义 `status:'none'` 且不触碰 state；只读，不改 state）。
  - `checkFailureConditions(state,{year?})` → `{ok, status:'none'|'evaluated'|'triggered'|'already_ended', year, alreadyEnded, triggered:[endingRecord...], evaluated:[listRecord...], ending?}`；无定义 → `status:'none'`、无副作用（序列化前后一致）。
  - `runEndingStage(state, ctx)`：无定义/规则未启用/已 ending/未触发 → `false`（零状态变化、零日志）；触发 → `undefined`（ending 已写）。

## 4. 与显式 ending 的关系
- 显式 `retireSeat`/`declareEnding` 优先：先声明则自动判定不再运行（不覆盖、不写 ending tickLog、不建 failure 运行态）；自动 ending 后显式调用返回 `already_ended`。`declareEnding` 的合法 kind 集合未改；自动 ending 只写 `kind:'failure'`+`failureKind`。
- W3/W4/W5 的 retire/declare/history/succession 测试口径保持不变；`failureTriggers` 仅在 state 真带 failureConditions 时变为 `available:true`。

## 5. 修改说明 / 兼容性（W0–W5 不变）
- `core/tick.js`：`HOOK_NAMES` 增 `ending`（可选）；`advanceYear` 在 `runAnnualTick` 后若 `hooks.ending` 为函数则调用一次。不注册该钩子（W0/tick 自定义钩子）→ 行为与之前逐字节相同；`year.stages` 仍 4 项；自定义钩子调用顺序测试（flow,events,phi,execution,periodSettlement,generationCheck）不变。
- `enableRules` 现在注册 6 个钩子（flow/events/ending/phi/execution/periodSettlement/generationCheck）；`ending` 对无 failureConditions 的 state（含全部 W1–W5 内容）返回 false → 零变化；`disableRules` 同步移除。
- `rules/events.js`：仅带 `thresholds` 的定义走新逻辑；无阈值定义走原 W5 代码路径（额外条件函数只在无额外字段时返回空数组）；窗口/节点实例仅在带阈值时新增 `thresholdEvidence` 字段；视图的 `thresholdEvidence` 统一为数组（无阈值 = `[]`，新增字段，不影响既有字段）。
- `rules/content.js`：仅在 failureConditions 列表非空时建 `state.failureConditions`；`counts.failureConditions` 新增（不改变既有 counts 键语义）。
- `rules/history.js`：`failureTriggers` 条件式更新（无 failureConditions 时文案恢复为 W3 语义，仅措辞略调，`available` 仍 false、`kinds` 不变）。
- `rules/world.js`：`aiDecide` 对已 ending 的 state 提前返回 pass `seat_ended`（不占 RNG、不改 state 结构）；`runAiWorldStep` 记录 autoEnded/ai_auto_ending/`counters.autoEndings`；其余 W4 行为不变（W4 9 项全过）。
- 未改 canonical / data / ui / 旧 v5；未改 `core/index.js`（auto export \*）。

## 6. AI v2（可选，已做最小闭环）
- `aiDecide(state)`：若 `state.ending.declared===true` → 直接返回 `{pass:true, passReason:'seat_ended', ended:true, decisions:[], responses:[], candidates:[], availableCount:0, ...(auto? autoEnding:{failureConditionId,failureKind,title,triggeredYear})}`，并写 `state.log{kind:'ai_decision', passed:true, passReason:'seat_ended', ended:true, ...(autoFailure:true, failureConditionId)}`；不再评估模板、不采纳、不回应思潮、不掷骰。
- `runAiWorldStep(world, opts)`：
  - 某步推进中 AI 自动 ending → 该步 `processed[].autoEnded=true` + `autoEnding`、`aiLog[]` 记录同名字段、`world.log` 追加 `{kind:'ai_auto_ending', seatId, failureConditionId, failureKind, title, triggeredYear, whoBears}`、`world.counters.autoEndings += 1`；`ai_step` 日志带 `autoEnded:true`。
  - 后续步骤：`aiDecide` 返回 pass `seat_ended`（`processed[].passed=true, passReason:'seat_ended', decisions=[]`）；**时间仍推进**（`advanceYear(years)` 照常，AI 时钟继续）；`world.log` 的 `ai_step` 带 `passReason:'seat_ended'`。不会重复触发/重复写 ending tickLog。
- 未 ending 的 AI 行为与 W4 完全一致。`world.counters.autoEndings` 新增（初始 0；旧世界存档缺失该键时运行中补 0）。`snapshotWorld(world)` 的 `player.summary` / `polities[].summary` 在该 state 已 ending 时带 `ending:{declared,auto,kind,failureKind,failureConditionId,year,triggeredYear,title,summary,whoBears[],outcomes[],evidence_refs[],declaredBy}`（未 ending 的 state 不出现该字段，W4 快照形状不变）。
- 不做：AI 间外交/战争/贸易/网络迁移、目标改派、AI 校准、120 席 AI。

## 7. 真实 vs 夹具（如实）
- **真实数据自动发现（`w6-engine.test.mjs` 第 12 项；本机实跑时）**：
  - `failureConditions`：**W6 终态（80/80 席）真实 seat packs 中 0 席带该定义**（data-dev 报告 80 席 bundle 均无 `failureConditions`/`failureDefs` 键；本机自动发现同样 0 席）→ 该分支无真实断言；**自动发现用例已就绪**：任何真实 pack 带 `failureConditions`（bundle 同名键或 `failureDefs` 别名）会被扫描到 → `createGameAsync` 读入 `state.failureConditions` → `listFailureConditions` 可读 → 断言**入口年不得已满足（wouldTrigger=false）且入口推进 1–2 年不得自动 ending** → tickLog 无 ending → 存读档往返一致。若 writers 落盘了入口即满足的失败条件，该用例会 fail 提醒内容侧调整（不是引擎误报）。data 侧透传/校验由 `content-w6-seats.test.mjs` 的夹具覆盖（别名 → bundle.failureConditions+failureDefs、id 缺失/重复 E-STRUCT-004、禁键 E-QUANT、thresholds 数值参数放行、effects 对象数组、consequences hook/H 模板放行）。
  - **真实 nodes（W6 终态 4 席，本机复跑全部通过）**：`seat.east-asia-core.taiping`（`node.node.taiping.yongan-1851.1`，option `five-armies`）、`seat.southeast-asia.dai-viet`（`node.node.daiviet.thang_long_capital_1010.1`，option `build_at_da_lo`）、`seat.polynesia-micronesia.maori`（`node.node.maori.hapu_founding_1300.1`，option `settle_valley`）、`seat.mesoamerica.mexico-republic`（`node.node.mexico-republic.independence_settlement_1821.1`，option `federal_republic`）→ 各 `advanceYear` 1 年后节点 open → `advanceNodeStep(state,{nodeId})` 真实推进 1 步：`ok=true, status='step', errors=[]` → 存读档往返一致（真实节点步已在 4 个真实 pack 上跑通）。
  - 真实 events：W5 2 席（元 `event.yuan.xiangfan-grain-1271` / 吴哥 `event.angkor.devaraja_levy_802`，`w5-events.test.mjs` 9/9 不回归）+ W6 4 席（liao-jin `event.liaojin.khitan-khan-907`、ayutthaya `event.ayutthaya.uthong_founds_capital_1351`、swahili `event.sw.kilwa_rise_950`、new-spain `event.new-spain.tribute_assignment_1521`；data-dev 终态报告）。当前真实 events/nodes 定义中**尚无 `thresholds`（阈值定义 0 条）** → 阈值语义目前仅夹具覆盖；真实 failureConditions 0 席。
- **夹具**（`w6-engine.test.mjs` 第 1–11 项，seat.w6.a）：阈值持续/中断重置/操作符、阈值→事件窗口（默认演化）、阈值→节点（2 步+aftermath）、阈值+appears_if+facts+flags 组合与未解析、自动 failure ending 全链路（条件+阈值+连续 2 年 → ending/ended/log/tickLog/守卫/时间继续/继任路径/历史）、不误触发（未解析/缺 register/非法 op/无条件/未满足）、无定义 no-op（W0、W5 风格、真实 qin-han）、显式 ending 不冲突、存读档/确定性、AI v2。
- 夹具语义 ≠ 真实内容审核；真实 failureConditions 内容尚无（W6 未落盘/未加）→ 失败/崩解 v1 的**真实内容验证未做**，如实记录。真实节点触发条件由内容决定；本用例只在“1 年内已触发 open”时断言真实走一步。

## 8. 测试（实跑，Node v24.14.0）
- 引擎侧：`node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs v8/tests/w3-rules.test.mjs v8/tests/w4-rules.test.mjs v8/tests/w5-events.test.mjs v8/tests/w6-engine.test.mjs` → **80 tests / 80 pass / 0 fail / 0 skip**（W0 22 + W1 11 + W2 9 + W3 8 + W4 9 + W5 9 + W6 12）。W0–W5 68/68 不回归。
- W6 测试项（`w6-engine.test.mjs` 12 项）：① 读入/形状（failureConditions→state；无定义不建字段；无定义 list/check no-op）② 阈值持续 2 年触发 + 窗口视图/tickLog/log 依据 + 默认演化 + 重置后再触发 + gte/lte/gt/lt ③ 中断重置（sinceYear 重算）④ 阈值→节点（pending→2 步→resolved+aftermath；不可用默认回退首个可用）⑤ 阈值+条件组合（facts/flags 全满足才触发；缺失 register/非法 op 不触发并记 note）⑥ 自动失败全链路（ending 形态/后果/日志/守卫/时间继续/显式不覆盖/继任/历史/无分数键）⑦ 不误触发（未解析/缺 register/非法 op/无条件/未满足）⑧ 无定义 no-op（W0、W5 风格、真实 qin-han）⑨ 显式 ending 不冲突 ⑩ 存读档/确定性/只读不改状态 ⑪ AI v2 ⑫ 真实数据自动发现（真实节点走一步；真实 failureConditions 若落盘自动断言入口不误触发）。
- 全量 `v8/tests/**/*.test.mjs`（W6 终态，本机实跑，80/80 席）：**217 tests / 217 pass / 0 fail / 0 skip**（含 w6-engine 12/12、w5-events 9/9、core*+rules+w2–w6 80/80）；data-dev 独立复跑同样 217/217 pass、80/80 席有效 0 警告、必做 79/79、W6 入口 24/24（W5 20/20、W4 16/16）、共享库 60/27。

## 9. 限制 / 未做（W7+）
- 阈值 v1：仅领域量（state.registers）阈值；不直接支持 flows/关系份额/目标检验结果作为阈值（可经内容 events/effects 改 register 或 facts 间接表达）；多区域省略 region 时按“任一区域满足”，不做跨区加总/加权；`years` 连续年按“定义被评估的年份”计（同定义 pending 窗口期间不评估；显式跳年调用视为中断）。
- 自动失败 v1：只做“条件/阈值/连续年 → ending”；不写成功/胜利条件、不写崩解自动拆分/后继政权/领土变更（继任走既有 succession API，需 canonical 边）；不写“为什么没有更早崩解”的反事实/校准；`onTrigger` 等未知字段仅保留不执行；同年多定义只触发键序第一条；无总分/排名/善良分（有意不写）。
- 真实 failureConditions 内容尚 0 席（截至本文件写作）；真实失败内容审核/校准未做；真实事件/节点内容由 writers/content-architect/lead 负责。
- AI v2 只做“ending 后不再出招 + 日志/计数”；未做 AI 间外交/战争/贸易/网络迁移、AI 目标解释改派、120 席 AI、AI 校准/性能实测。
- 未做完整六环/完整规则/多年变体入口/20 世纪/5 人实测；W6 不是完整规则、不是交付。
