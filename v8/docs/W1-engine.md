# W1 规则层（v8-engine-dev）结果：内容初始化 · 执行/结算最小骨架 · 思潮/目标入口

> W1 是**最低可运行规则骨架**，不是完整六环/AI/平衡，也不是交付或原型。W0 的时钟/RNG/谓词/钩子/存读档/LOD 全部保留；**不传 content 时 W0 行为不变**（已由 W0 22 项测试回归）。
> 写范围：`v8/src/core/rules/**`（新增）、`v8/src/core/index.js`（加 1 行 `export * from './rules/index.js'`）、`v8/src/core/state.js`（createGame/createGameAsync 接受 content）、`v8/src/core/tick.js`（修一个 W0 小 bug：`registerTickHooks({key:null})` 原本不真正移除钩子）、`v8/tests/rules.test.mjs`、本文件。未改 canonical / data / ui / 旧 v5。

## 1. 文件

| 文件 | 内容 |
| --- | --- |
| `v8/src/core/rules/config.js` | `RULES_VERSION='w1-rules-1'`、`DEFAULT_RULE_CONFIG`（通用占位系数，可覆盖）、`makeRuleConfig`、`ensureRules`、`rulesActive`、`noteOnce`、`clampRate/roundTo`、`getExecutionSpec` |
| `v8/src/core/rules/conditions.js` | `resolveCondition/resolveConditions`：条件表 `state.conditionTable[name]` → 事实（`facts` 的 key 或 statement）→ `flags` → 谓词对象（`evaluatePredicate`）→ 布尔；数组=全满足。未解析：appears_if/requires 视为不满足（保守），cannot_if 不触发 |
| `v8/src/core/rules/execution.js` | `runExecutionStage`（tick 的 execution 阶段钩子）、`checkExecutors`、`executionWindow`、`emitConsequence`、`applyFlow` |
| `v8/src/core/rules/settlement.js` | `runPeriodSettlementStage`（tick 的 periodSettlement 阶段钩子）、`getSettlementSpec`、`extractRates` |
| `v8/src/core/rules/currents.js` | `canGenerateCurrent`、`spawnCurrent`、`activateCurrent`、`normalizeCurrentStatus`、`normalizeCurrentRecord`、`linkProgramToGoal`、`generateGoalClaimsFromProgram`、`interpretGoal`、`deviateGoal` |
| `v8/src/core/rules/content.js` | `initializeFromContent`、`setContentLoader/getContentLoader/loadContentForState`、`detectContentKind`、`normalizeGoalTestState` |
| `v8/src/core/rules/engine.js` | `enableRules(state?)`、`disableRules()`、`isRulesEnabled()` |
| `v8/src/core/rules/index.js` | 汇总导出（经 `core/index.js` 统一导出；无 Node 内置依赖、无动态 import） |
| `v8/tests/rules.test.mjs` | 11 项（内联夹具；不依赖 canonical 文件内容） |

## 2. 对外 API（全部从 `v8/src/core/index.js` 导出）

```js
// 内容初始化
initializeFromContent(state, content, {autoEnable?:boolean, ruleConfig?}) -> {ok, counts, warnings, enabled, dossierIds}
createGame({ seatId, ..., content })        // 同步：content 仅对象/数组（函数/Promise/'auto' 抛 E_CONTENT_ASYNC）
createGameAsync({ seatId, ..., content })   // content: 对象 | Promise | ({seatId,entryYear,seat}) -> bundle | 'auto'（用 setContentLoader 的加载器）
setContentLoader(fn|null)  getContentLoader()  loadContentForState(state)
// 规则开关（全局挂 W0 tick 钩子；只有 state.rules.enabled===true 的 state 才被规则处理）
enableRules(state?)  disableRules()  isRulesEnabled()
runExecutionStage  runPeriodSettlementStage      // 两个 tick 钩子本体（也可直接调用；非活动 state 为 no-op）
// 思潮 / 目标
canGenerateCurrent(state, spec) -> {ok, reasons[], checks[]}
spawnCurrent(state, spec) -> {ok, status:'spawned'|'exists'|'not_generated', id, reasons?}
activateCurrent(state, idOrSpec) -> {ok, status:'activated'|'already_active'|'not_found'|...}
linkProgramToGoal(state, {goalId, programId}) -> {ok,...}
generateGoalClaimsFromProgram(state, programId, {clusterId?, limit?}) -> {ok, created[], skipped[]}
interpretGoal(state, {goalId, reading|interpretation, by?, tradition_refs?, current_refs?, evidence?}) -> {ok,...}
deviateGoal(state, {goalId, reason?, by?, evidence?}) -> {ok,...}
// 常量
DEFAULT_RULE_CONFIG  RULES_VERSION  RULE... (makeRuleConfig/ensureRules/noteOnce 等见上)
```

## 3. 内容初始化 `initializeFromContent(state, content, opts)`

- `content` 可为：bundle 对象、内容对象数组（按 `type|kind` 或 id 前缀分派）、或 data 层 loader 返回值（data-dev `runtime.loadSeatContent` 实际形状：`{ok, status, seatId, entryYear, bandId, canonicalSeat, seat, dossier, eraContext, areaPack, cell, bundle:{seat,dossier,eraContext,areaPack,cell,...extras}, errors, warnings}`）。`content.content` 与 `content.bundle` 内嵌 bundle 都会解包（保留 loader 外壳并并入 bundle 集合）。已用真实 `v8/src/content/packs` 的 `defaultContentRuntime.loadSeatContent` 实测：当前 W1 席位包未落盘 → `ok:false,status:'missing'` → createGameAsync({content:'auto'}) 得 W0 state + `content_unavailable`/`content_not_initialized` 日志（不崩、不造内容）；seat 包落盘后（`ok:true` + `bundle`）即按本函数初始化。
  - `ok:false` → 只写 `state.log{kind:'content_unavailable'}`、返回 `{ok:false, reason}`、**不改 state、不启用规则**（createGameAsync 保持 W0 state，并另记 `content_not_initialized`）。
  - 空内容（无可识别对象且无 areaPack/cell/seat 外壳）→ `{ok:false, reason:'empty_content'}`，**不建 `state.rules`**（W0 state 形状不变）。
- 识别的 bundle 键：`actors, relations|relationInstances, institutions, venues, channels, traditions, currents, programs, goals|goalClusters, policyTemplates, policies|clauses, obligations, outcomes, facts|productionFacts, registers, regions, events, networks, dossiers|dossier, conditions, ruleConfig`；也识别 `objects[]`。
- 填充：`state.actors/institutions/venues/channels/traditions/currents/programs/goalClusters/policies.clauses/policies`（另有 `state.policyTemplates`、`state.regions`、`state.conditionTable`）、`obligations/outcomes/events/networks/facts/registers`。
  - `currents`：`status` 规范化为 `active|suppressed`（`statusDetail/statusText` 保留原文，如“口传—祭祀集会”→active，“受压制”→suppressed）；`regionRefs` 从 `context.region`/`regionRefs` 补。
  - `traditions.status`：对象 `{state,evidence}` → 取 `state` 字符串，原文存 `statusDetail`。
  - `goal_cluster`：既接受带 `claims[]` 的簇，也接受单条 `goal_claim`（按 `genealogy.program_refs[]` 保留，`test_state` 中文→枚举：未检验→untested / 部分兑现→partially_fulfilled / 失信→broken / 被重新解释→reinterpreted / 被夺→captured）。默认簇 id `goal_cluster.<seatId>`。
  - `policies`/`clauses` → 在行条款（`policyRef` 缺省取 `policyTemplateRef/templateRef/id`；`execution` 可从同 id 模板继承；缺省 `enactedYear=currentYear`、`status='in_force'`）；`policyTemplates` → `state.policyTemplates`。
  - `facts`：`fact_key`、`statement`、`evidence_refs`、`magnitude`、`aspect/domain/constraint/regionId/carrier/trend` 等保留。
  - `registers`：数组 `[{region,register,value,unit}]` 或 `{region:{register:{value,unit}}}`；缺单位/值非数字 → warning 跳过。
- `dossier` 的 `actor_refs/relation_instances/institution_refs/tradition_refs/production_facts/currents_by_era[].current_ref`：能解析到并返回 `warnings:['missing_ref:<id>']`（不造内容；最多 100 条去重）。
- 成功：`state.meta.content = {seatId, entryYear, loadedYear, dossierIds, areaPackId, cellId, counts}`，`state.log{kind:'initialize_content', counts}`；默认 `enableRules(state)`（`state.rules.enabled=true`，并注册 W1 tick 钩子）。`options.autoEnable===false` 可跳过；之后可手动 `enableRules(state)`。
- `setContentLoader(async ({seatId, entryYear, seat}) => bundle)` 是 data 层 `runtime.loadSeatContent` 的接线点；`createGameAsync({content:'auto'})` 调它；无加载器 → 保持 W0 + `state.log{kind:'content_loader_absent'}`。

## 4. 年度执行（`execution` 阶段；`runExecutionStage`）

处理 `state.policies.clauses[*]`（`status==='in_force'`）与 `state.obligations[*]`（`status==='active'|'delinquent'`）。每个目标的执行块取 `obj.execution`（或 `obj.rule|mechanics|parameters.execution|parameters.rule`）：

```js
execution: {
  executor: 'actor.id' | ['actor.id'],      // 全部须在 state.actors 且未 removed；缺 → unfulfilled no_executor/executor_missing
  requires: predicate | '条件名' | [...],     // 条件不满足 → unfulfilled conditions_not_met
  delayYears: 2,                            // 首个年度 tick = 制定年 + 1 + delayYears（制定年：clause.enactedYear / obligation.addedYear）
  durationYears: 3, endYear: 1898,          // 有效期 [startYear, endYear)；endYear 不含。缺省：startYear+durationYears
  flows: [{ region?, register, op?:'add'|'sub'|'set', value?: number, valueFrom?: 'register', factor?, unit }],
  distortion: { if: predicate|'条件名', direction: '经费挪用', flowFactor: 0.5, consequence: H模板 },  // 触发 → 流量×flowFactor + H
  consequence: H模板 | [H模板],              // 未履行时（clause 与 obligation 均可用）
  consequenceOnExecute / consequenceOnExpire: H模板,
  delinquency: { defaultAfterYears: 3, consequence: H模板 }   // 仅义务：连续拖欠超过 N 年 → defaulted
}
```

- 流程顺序：到期（`year >= endYear` → `expired`）→ 时滞（`year < startYear` → `delayed`）→ 执行者 → 条件 → 走样 → 流量（`change_register` 钩子：带单位领域量，`valueFrom` 读取已有领域量×factor）→ 履行成功。
- clause：`in_force → expired`（到期）；未履行**不自动失效**，只记录 + 可选 H。`obligation`：`active → delinquent → defaulted`（超过 `defaultAfterYears`）或 `expired`；履行后回 `active` 且 `delinquentYears=0`。
- 目标对象上写 `runtime: {lastYear, status, reason?, startYear, endYear, lastFlows?, lastDistortion?, lastOutcomeRefs?}`（内部/调试试读；非玩家读数）。义务另写 `delinquentYears/defaultedYear/expiredYear`。
- H 模板字段 = `emit_consequence` 的 params（`who_orders, who_executes, who_bears[], harms[], text_concise, text_explicit, text_tier?, mechanism_effects[], evidence_refs[], magnitude?, ...`），经 W0 `emit_consequence` 钩子进 `state.outcomes['h.N']`（两档叙述必填、共用 mechanism_effects）。缺必填字段 → `state.log{kind:'rule_note', note:'consequence_incomplete'}`（不崩、不编造）。
- 记录：每年一条 `state.tickLog.push({seq, year, kind:'execution', periodIndex, records:[{targetType, targetId, status:'fulfilled'|'distorted'|'unfulfilled'|'delayed'|'expired'|'delinquent'|'defaulted', reason?, failed?, missing?, flows?, distortion?, outcomeRefs?}]})`（仅当当年至少处理一个带结构化块的目标；`kind:'execution'` 条目在同年 `kind:'year'` 摘要之前，因为它在年度 tick 内运行）。
- 计数：`state.counters.rules = {targets, fulfilled, unfulfilled, delayed, distorted, expired, delinquent, defaulted, outcomes, relationSettlements, settlementPeriods, currentsBlocked, currentsSpawned, goalsCreated}`（惰性建立，`ensureRules`）。
- 无执行块的目标：只在 `state.log` 记一次 `rule_note{note:'unstructured_terms', targetType, targetId}`；**不臆造** duration 数字/履行/拖欠/流量（自然语言 `duration:'三年'` 不解析）。
- 不掷骰（execution 属结构阶段；`rng.draws` 不变）。

## 5. 每期关系/领域量结算（`periodSettlement` 阶段；`runPeriodSettlementStage`）

- 关系实例声明：`relation.settlement = { region, register, rates:{extraction, incentive, coercion}（0..1）, requires? }` 和/或 `relation.internal_only_quantities:[{role:'extraction_rate'|'incentive'|'coercion', value:0..1, internal_only:true}]`（后者覆盖前者）。
- 通用公式（**占位系数、非历史规律、非制度 buff**；`ruleConfig.settlement.{kIncentive,kCoercion,round}` 可覆盖，默认 0.02/0.02/2）：
  `delta = pool * ( kIncentive * incentive * (1 - extraction) - kCoercion * coercion )`
  - `pool` = 当期该 `register` 的现有值（带单位领域量）；gain 项=激励（提取越高激励越弱），loss 项=强制/监督成本；激励=强制=0 → neutral（不自动增长）；无制度名硬编码。
  - `requires` 不满足 → 记录 `skipped conditions_not_met`；register 不存在 → `skipped register_missing`；无 rates → 只记一次 `rule_note{note:'relation_settlement_without_rates'}`；无 role 的 `internal_only_quantities` → 只记一次 `rule_note{note:'relation_quantities_without_role'}`（不猜含义）。
  - 结算按 `state.relations` 插入顺序**顺序**进行（后一关系读到前一关系更新后的 pool；确定性、可复现）。
  - 结果：经 `change_register`（add，带单位）写入 register；`relation.lastSettlement = {periodIndex, year, region, register, unit, pool, rates, gain, loss, delta, status:'expanded'|'contracted'|'neutral', rateSources}`。
- 记录：`state.tickLog.push({seq, year, kind:'settlement', periodIndex, startYear, endYear, config:{kIncentive,kCoercion,digits}, records:[...]})`（有记录才写）；`periodIndex/startYear/endYear` 取 W0 `periodSettlement` 的 ctx（**刚结束的拍**，不是进入的新拍）。
- 计数：`relationSettlements`（发生变化的条数）、`settlementPeriods`。
- W0 唯一结算标记（`settlement.lastSettledPeriodIndex`）仍生效：每拍只调用一次钩子，读档/长跳不重复。

## 6. 思潮 / 目标入口

- `canGenerateCurrent(state, spec)`（W1 内容级闸，非完整四重校验；不读术语库）：必填 `id`、`local_name`（emic 名）；必须有证据（`sources|evidence_refs|recent_evidence|evidence` 之一非空）；`reachability.rarity !== 'never'`；`appears_if` 非空且全部满足；`cannot_if` 均不触发。条件通过 `resolveCondition`（`state.conditionTable` → 事实 key/statement → flags → 谓词）。不满足 → `{ok:false, reasons[], checks[]}`；不按文明配额、不设固定家族/支持度/组织度。
- `spawnCurrent(state, spec)`：过闸 → 写 `state.currents[id]`（`normalizeCurrentRecord`：状态 active/suppressed、`generatedYear`、`regionRefs`）+ `state.log{kind:'current_spawned'}` + `counters.rules.currentsSpawned`；不过闸 → 只写 `state.log{kind:'current_generation_blocked', currentId, reasons}` + `currentsBlocked`，**不改 state.currents**；已存在 → `{status:'exists'}`。返回 `{ok, status, id, reasons?, checks?}`。
- `activateCurrent(state, idOrSpec)`：id → suppressed→active（`current_activated`）/already_active/not_found；对象 → 已有则激活，否则 `spawnCurrent`。
- 说明：W0 效果钩子 `spawn_current` 仍为 **deferred**（不改状态）；规则调用方用 `spawnCurrent`（过闸）。W2 可在 spec.term_refs 上叠加术语注册表 `canGenerateCurrent(termRegistry)` 校验。
- `linkProgramToGoal` → `link_program_goal`（program 必须存在）；`generateGoalClaimsFromProgram` → 用 `program.goals` 经 `add_goal_claim` 生成 claim（`genealogy.program_refs=[programId]`、`current_refs=program.source_current_refs`、`supporters/payers/opponents/evidence` 取自 program；同 statement 不重复；簇默认 `goal_cluster.<seatId>`；只创建一次）；`interpretGoal`/`deviateGoal` → `interpret_goal`（test_state='reinterpreted'、interpretations[]）/`deviate_goal`（test_state='broken'、deviations[]）。参数非法返回 `{ok:false, code, message}`（不抛）；`generatedGoals` 计入 `counters.rules.goalsCreated`。

## 7. 测试（实跑）

- `node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs` → **33/33 通过**（W0 22 项 + W1 规则 11 项；Node v24.14.0）。真实 canonical 集成（core-canonical）在 canonical 可用时 2 项通过（120/120 席）；canonical 被并行编辑期间会自动 skip（诚实）。
- rules.test.mjs 覆盖：内容初始化各集合计数/电流状态/目标簇/test_state 映射/dossier 引用 warning/meta/日志/存读档；W0 无 content 行为保持与 enable/disable；execution 履行→到期、义务履行→到期、拖欠→defaulted→H、suppress/走样/时滞/条件不满足；settlement 精确数值（tenant gain 7.2 loss 4 delta 3.2；coercive 以更新后 pool 1003.2 计 loss 16.05；下一拍 7.11/3.95/3.16；kIncentive=0.1/kCoercion=0 → +36/neutral）、skipped/neutral/note；currents 闸门（过闸/条件未解析/cannot_if/无证据/无 appears_if/never/已有/被压制→激活）与 effect-hook deferred；program→goal 生成/重复/解释/偏离/错误；createGame/Async 对象/函数/Promise/'auto' loader/ok:false/无 loader/省略；存读档续跑逐字节一致；无结构化块只记 note；非活动 state no-op。
- 全量 `npm run v8:test`：本文件负责的 core/rules 全绿；全量运行中 content-cli/content-coverage 少数用例会因并行成员正在写 `v8/src/content/packs/**`、`tools/lint-content.mjs|coverage.mjs` 或区域包而产生失败/波动（与内核/规则无关，根因在 data/writers 侧；单跑同样失败时请见 `v8:lint` 输出）。**内核不宣称全量绿**。

## 8. 未做（W2+）与已知边界

- 未实现（W2+）：完整六环规则（F 生产函数/承载者、I 完整生成语法与分裂融合衰亡、G 每拍检验与改派代价、P 四型结果/走样全规则、E 事件模板/前摇/短事件窗/节点）、AI 与 LOD 同规则运行、时代切换、人口迁移/网络传播、继任与史评、性能/平衡实测。
- **规则是骨架**：`execution`/`settlement` 的数量机制是“通用占位系数”，不是史实规律、未经校准、不显示为读数、不跨文明比较；内容必须通过结构化块显式声明，规则不做制度名硬编码。
- `enableRules` 是**全局**注册 tick 钩子；只有 `state.rules.enabled===true`（由 initializeFromContent/enableRules(state) 设置）的 state 才会被规则处理，其他 state 不结算（但 `tickLog` 的 `ran` 标记会显示钩子已挂）。W0 测试/无 content 路径不调用 enableRules，行为不变。
- 读档后的 state 需要进程内 `enableRules()`（或再次 `enableRules(state)`）才会继续跑规则；`state.rules.config` 随存档保留。
- `execution` 的目标状态/记录写在 state（`runtime`, `lastSettlement`, `delinquentYears` 等）为内部/调试试读，不是 PlayerView 字段；UI 读取时应只展示 tickLog 摘要/证据类文本，不要把 pool/delta/rates 当玩家读数呈现（设计：内部量不显示、不跨文明比较）。
- `spawn_current` effect hook 仍 deferred（见 §6）；`update_program/modify_relation_field/set_era_context/...` 等 W0 已 deferred 的钩子仍未实现。
- 内容 bundle 与数据层 `runtime.loadSeatContent` 返回形状的兼容以真实形状（`bundle` 载荷，见 §3）为准；areaPack 仅记录 `areaPackId/cellId` 到 `meta.content`，不展开 cells 到 state（W2 再接）。数据层 loader 需由调用方 `setContentLoader(async ({seatId, entryYear}) => defaultContentRuntime.loadSeatContent(seatId, entryYear))` 注册（core 不 import data 模块，避免打包/循环依赖）。W1 当前真实 runtime 因席位包未落盘只会返回 `missing`，故“auto”真实路径目前等于 W0 state + 日志；`ok:true` 的 `bundle` 形状已用与 runtime 同形的 mock 在 rules.test.mjs 验证。
- `registerTickHooks({key:null})` 现在真正移除钩子（W0 注释早已承诺；修复后 `disableRules()` 才能复原 W0 的 `ran:false`）。
