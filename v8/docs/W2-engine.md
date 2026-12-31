# W2 规则 v2（v8-engine-dev）结果：真实席包初始化 · F flow · I phi · G 目标检验 · P 提案/采纳

> W2 仍是**规则骨架**（不是完整六环、不是平衡、不是 AI、不是交付）。W0/W1 行为与测试保持（W1 的 `execution/settlement/currents/goals 入口`不变）；无 content 的 state 仍为 W0 行为。
> 写范围：`v8/src/core/rules/**`（新增 `flow.js`、`phi.js`、`goals.js`、`policy.js`；改 `content.js`、`engine.js`、`config.js`、`index.js`）、`v8/tests/w2-rules.test.mjs`、本文件。未改 canonical / data / ui / 旧 v5；未改 `core/index.js`（规则经 `rules/index.js` 已有的 `export *` 自动导出）。

## 1. 文件

| 文件 | 内容 |
| --- | --- |
| `rules/flow.js` | `runFlowStage`（tick flow 阶段）、`normalizeFlowRule`：内容 `flows` 的通用年度领域量流量 |
| `rules/phi.js` | `runPhiStage`（tick phi 阶段）：候选思潮过闸生成 + latent current 逐年重试激活；`recordCurrentResponse` 回应账 |
| `rules/goals.js` | `runGoalCheckStage`（期/代目标检验）、`evaluateClaimCriteria`、`deriveGoalState`、`setGoalTestState`、`reassignGoal`、`findGoalClaim`、`setCondition(s)`、`GOAL_TEST_STATES_V2`、`normalizeGoalStateValue` |
| `rules/policy.js` | `evaluatePolicyFeasibility`、`proposePolicy`、`adoptPolicy`、`revokePolicy`、`isInForcePolicy` |
| `rules/content.js` | W2 初始化：嵌套 `objects`（集合映射 / 对象数组）、`policies` 混装拆分（in-force→条款，其余→模板）、`flows`、`currentCandidates`、`registers` 多形状、带 `appears_if` 的 current 按闸定初态（未满足→latent） |
| `rules/engine.js` | `enableRules` 注册五个阶段：flow / phi / execution / periodSettlement（结算+期目标检验）/ generationCheck（代目标检验）；`disableRules` 移除五个 |
| `rules/config.js` | `RULES_VERSION='w2-rules-2'`；配置新增 `goals.maxChecksPerClaim=8`、`phi.maxCandidatesPerPeriod=64`；counters 新增 `flowApplied/flowSkipped/phiEvaluations/currentsActivated/goalChecks/goalResultChanges/proposals/adopted/rejected/blocked` |
| `tests/w2-rules.test.mjs` | 8 项（7 项内联秦汉式夹具 + 1 项真实秦汉 pack 集成，pack 未落盘时诚实 skip） |

## 2. API 增量（从 `v8/src/core/index.js` 导出）

```js
// F
runFlowStage(state, ctx?) ; normalizeFlowRule(f, fallbackId)
// I
runPhiStage(state, ctx?) ; recordCurrentResponse(state, currentId, {actor, basis, acknowledged?, evidence_refs?})
// G
runGoalCheckStage(state, {phase?:'period'|'generation'})
evaluateClaimCriteria(state, claim) -> {criteria[], tested, met, failed, unresolved, total}
deriveGoalState(previous, evalResult) -> 'untested'|'partially_fulfilled'|'fulfilled'|'broken'|'reinterpreted'|'captured'
setGoalTestState(state, {goalId, test_state, reason?, evidence?, by?})
reassignGoal(state, {goalId, statement?, promise?, criteria?, horizon?, genealogy?, reason?, by?})
setCondition(state, name, value) ; setConditions(state, table)
// P
evaluatePolicyFeasibility(state, template) -> {ok, reasons[], applies[], conditions{ok,details}, forum{ok,details}, vetoes{active[],unresolved[]}}
proposePolicy(state, {templateRef?|template?, proposalId?, clauseId?, text?, program_refs?, evidence_refs?, by?}) -> {ok, status:'proposed'|'blocked', proposalId, feasibility, reasons}
adoptPolicy(state, {proposalId?|templateRef?|template?, approve?, clauseId?, by?}) -> {ok, status:'adopted'|'blocked'|'rejected'|'already_in_force', clauseId?, reasons?, feasibility}
revokePolicy(state, {clauseId, reason?}) -> {ok, status, clauseId}
```

## 3. 初始化（W2）

- `initializeFromContent` 现在识别：
  - 嵌套 `objects`：`{objects:{actors:[...], relations:[...], ...}}` 集合映射（seat pack 形状）或内容对象数组；`objects` 里的 `registers`、`conditions`、`ruleConfig`、`policies`、`policyTemplates` 也按对应规则处理。
  - `policies` / `policyTemplates` 混装：`inForce:true`、`in_force:true`、`status:'in_force'`、`clauseId`、`policyRef` 的条目 → 在行条款 `state.policies.clauses`；其余 → `state.policyTemplates`。
  - `flows` / `flowRules` / `flow_rules` / `annualFlows` → `state.flowRules`（`normalizeFlowRule` 补 id）。
  - `currentCandidates` / `currentTemplates` / `potentialCurrents` → `state.currentCandidates`（phi 候选；**不会**直接出现在 `state.currents`）。
  - `registers` 多形状：数组 `[{region|regionId|areaId?, register?|name?|id?, value|amount?, unit?}]`、映射 `{region:{register:{value,unit}}}`、映射 `{registerName:{region?, value, unit}}`；`region` 缺省→席位所在区；缺 value/unit → warning 跳过（不臆造）；register 名前缀 `register.`/`reg.` 会剥掉。
  - `goalClusters[].claims[]` 的 `test_state` 中文别名（未检验/部分兑现/已兑现/兑现/失信/被重新解释/被夺）与英文状态（含 `fulfilled`）。
  - `meta.content.counts` 新增 `flows`、`currentCandidates`。
- **currents 初态（W2 语义）**：内容 `currents` 带 `appears_if` 且在初始化时闸门不通过（条件未满足/未解析）→ 存为 `status:'suppressed'` + `latent:true` + `latentReasons`（**不自动 active**）；条件满足 → active；内容显式“受压制/被禁”的保持 suppressed（非 latent，可由 `activateCurrent` 激活）；无 `appears_if` 的按内容 status 规范（W1 语义不变）。
  - W1 夹具兼容性：W1 的 `current.reform` 条件满足仍为 active；`current.blocked`（条件未解析）变 latent；W1 测试仅断言 counts 与 reform/suppressed，不回归（已实跑）。
- 无内容/空内容/loader ok:false → W0 行为不变（`state.rules` 不建立）。

## 4. F：flow 阶段（`runFlowStage`）

内容 `flowRules[]` 每条：`{id?, region?, register, op?:'add'|'sub'|'set', value?|valueFrom?|factor?, unit, requires?, startYear?, endYear?(不含), note?, evidence_refs?}`。
- 每年（进入新年后的 flow 阶段）：窗口外静默跳过；`requires` 不满足 → `skipped`（conditions_not_met）；否则经 `applyFlow`（`change_register`，带单位）改领域量 → `applied`。
- **无硬编码文明/朝代数值**；没声明 flowRules → 不增不减，只记一次 `rule_note{note:'flow_rules_absent'}`（不臆造自然增长率）。
- `tickLog.push({kind:'flow', year, periodIndex, records:[{ruleId, status:'applied'|'skipped', region, register, op, value, unit, reason?, failed?, note?}]})`（仅当有记录）；`counters.rules.flowApplied/flowSkipped`。
- 缺单位/缺源领域量/值非法 → skipped（`missing_unit` / `source_register_missing` / `missing_value` 等），不造值（W2 测试覆盖）。

## 5. I：phi 阶段（`runPhiStage`）

- 候选 `state.currentCandidates`：逐年 `canGenerateCurrent`（emic 名/证据/`appears_if` 全满足/`cannot_if` 不触发/`reachability!=='never'`）；通过 → `spawnCurrent`（`state.currents[id]`、log `current_spawned`、`counters.currentsSpawned`）；未通过 → 只写 tickLog `blocked` + reasons（**不写 state.currents、不调 spawnCurrent 的 blocked 日志、不按年刷 log**）；已存在 → 跳过。
- latent currents（`state.currents[id].latent===true`，见 §3）：逐年重试；通过 → `status:'active'`、`latent:false`、`activatedYear`、log `current_activated{source:'phi'}`、`counters.currentsActivated`；未通过 → tickLog `blocked`。
- `tickLog.push({kind:'phi', year, periodIndex, records:[{currentId, status:'spawned'|'exists'|'activated'|'blocked', reasons?}]})`；`counters.rules.phiEvaluations`。无候选且无 latent → 只记一次 `rule_note{note:'current_candidates_absent'}`。
- 不写支持度/固定家族/配额；条件由 `state.conditionTable`（内容 `conditions`，含嵌套 `objects.conditions`）/事实 key 或 statement / flags / 谓词解析；未解析视为不满足（保守）。
- 合法性/回应：`recordCurrentResponse(state, currentId, {actor, basis, acknowledged=true, evidence_refs})` → 写 `state.acknowledgements['resp.<id>.<n>']`（带 `currentRef`；W0 `acknowledged_by` 谓词可查）+ `current.responses[]` + log `current_response`；**不是支持度/合法性总分**；`acknowledged:false` 表反对。`activateCurrent`(W1)/`spawnCurrent`(W1) 仍是激活/生成入口。

## 6. G：目标检验与改派

- `criteria` 每条：字符串（条件名 → `resolveCondition`）、对象 `{criterion|text|statement|id?, test|predicate|when|condition|appears_if?, met?}`、或 `{criterion, met:true|false}` 的显式证据结论。未解析的 criteria 不计入 tested。
- 推导（`deriveGoalState`，无硬编码结果）：`failed>0 && met==0 → broken`；`failed>0 && met>0 → partially_fulfilled`；全部解析且全真 → `fulfilled`；部分解析且 met>0 → `partially_fulfilled`；tested==0 → 保持原 test_state（不因未解析判失信；`reinterpreted/captured` 等手工状态在无新证据时保持）。
- 时机：`periodSettlement` 末尾（phase='period'）与 `generationCheck`（phase='generation'）；同年同 phase 不重复追加 checks。
  - `claim.lastCheck={year, periodIndex, phase, tested, met, failed, unresolved, result, previous}`；`claim.checks[]` 最近 N 条（`rules.config.goals.maxChecksPerClaim=8`）。
  - 结果变化时：写 `claim.test_state`、`counters.rules.goalResultChanges`、`state.log{kind:'goal_check_result'}`、`tickLog{kind:'goal_check', phase, records:[{goalId, result, previous, met, failed, unresolved}]}`；首次检验也写一条 goal_check（result 可为 untested），之后仅变化/新 goal 时写。
- `program_refs` 链保持：`reassignGoal` 不提供 `genealogy.program_refs` 时保持；显式空数组不清空已有链（须给新链）；显式新链则替换；同时可改 `current_refs/tradition_refs/coalition_interests/external_pressures/path_dependencies`。改派留 `claim.revisions[]`（最近 8 条）与 log `goal_reassigned`；不重置 `test_state`（下期按新 criteria 复检）。
- `setGoalTestState`（人工/史评证据判 `fulfilled/partially_fulfilled/broken/reinterpreted/captured`，支持中文别名）留 `checks[]`（phase='manual'）与 log `goal_test_state_set`；不是分数。
- W1 的 `linkProgramToGoal`/`generateGoalClaimsFromProgram`/`interpretGoal`/`deviateGoal` 全部保留。

## 7. P：提案 / 采纳

- 模板取 `state.policyTemplates[templateRef]` 或直接传 `template`；`evaluatePolicyFeasibility`（**无随机、无成功率、无固定加成**）：
  - `applies_if.{regions, era_bands, years, facts}`：regions 须含 `state.seat.areaId`；era_bands 须含 `state.time.bandId`；years 为 `[start,end]`（含端点）、单年或年份表；facts 逐条满足；不符 → `not_applicable`。
  - `conditions[]`：逐条 `resolveCondition`；未解析=不满足 → `condition_unmet:<name>`。
  - `forum_requirements[]`：同上 → `forum_unmet:<name>`（条件化的场域要求；是否可开议由内容条件/事实/谓词给出）。
  - `vetoes[]`：逐条 `resolveCondition`；**解析为 true 的否决者** → `vetoed:<name>`；未解析的否决者不当作否决（记 `vetoes.unresolved`，不臆断）；否决者条件可随 `setCondition`/事实变化解除。
- `proposePolicy`：记录 `state.policyProposals[proposalId]={proposalId, templateRef, template(快照), clauseId?, text, program_refs, evidence_refs, proposedBy, proposedYear, status:'proposed'|'blocked', feasibility}`；`counters.rules.proposals++`；log `policy_proposed`；blocked 的提案也留档（可等条件变化后 `adoptPolicy` 重评）。
- `adoptPolicy`：在**采纳年重新评估**可行性；blocked → `{ok:false,status:'blocked',reasons}`（不建条款；`counters.blocked`）；`approve:false` → 提案 `rejected`（`counters.rejected`）；通过 → `add_policy_clause` 钩子建条款（`enactedYear=currentYear`、`execution` 取模板、`templateRef/proposalId/adoptedYear` 写入条款），从**下一年**起按 W1 execution 规则（时滞/执行者/条件/走样/后果）执行；同 clauseId 已在行 → `already_in_force`；`counters.adopted++`；log `policy_adopted`。
- **采纳 ≠ 成功**：可行性只决定可否提出/通过；执行仍可能未履行（无执行者/条件不满足 → `unfulfilled` + 可选 H）、走样（`distorted` + flowFactor + H）、或代价落到承担者。无执行链的模板照样可被采纳，但 execution 阶段记录 `no_executor` 且不改领域量（W2 测试覆盖）。`revokePolicy` 包装 `revoke_policy_clause`。
- 已有 in-force 条款（pack 里 `inForce:true`/`status:'in_force'`/`clauseId`）不经过 propose/adopt，直接由 execution 阶段执行（W1 保留）。

## 8. tickLog 新 kind / counters（供 UI 按真实 key 显示）

- `flow`：`{seq, year, kind:'flow', periodIndex, records:[{ruleId, status, region, register, op, value, unit, reason?, failed?, note?, evidence_refs?}]}`
- `phi`：`{seq, year, kind:'phi', periodIndex, records:[{currentId, status:'spawned'|'exists'|'activated'|'blocked', reasons?}]}`
- `execution`（W1 同）、`settlement`（W1 同）、`period_settlement`/`generation_check`/`year`（W0 同）
- `goal_check`：`{seq, year, kind:'goal_check', phase:'period'|'generation', periodIndex, records:[{goalId, result, previous, met, failed, unresolved}]}`
- `state.counters.rules` 新增：`flowApplied, flowSkipped, phiEvaluations, currentsActivated, goalChecks, goalResultChanges, proposals, adopted, rejected, blocked`（W1 字段保留）。`state.log` 新 kind：`policy_proposed/policy_adopted/policy_adoption_blocked/policy_rejected/goal_check_result/goal_test_state_set/goal_reassigned/current_response/current_activated`。
- 新 state 结构（可序列化，存读档确定往返）：`state.flowRules[]`、`state.currentCandidates{}`、`state.policyProposals{}`、`state.rules.config.{goals,phi}`；claim 上 `checks/lastCheck/lastLoggedResult/revisions/interpretations/deviations`；current 上 `responses/latent/latentReasons/lastCheck/generatedYear/activatedYear`。

## 9. 测试（实跑）

- `node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs` → **42 pass / 0 skip / 0 fail**（W0 22 + W1 rules 11 + W2 9；真实秦汉 pack 集成 2 项均已实跑通过，见下）。
- W2 测试覆盖（inline 秦汉式 `{seat,dossier,objects}` 夹具）：嵌套 objects 初始化/计数/policies 混装拆分/registers 三形状；advancePeriod(-221→-200) 跑出 `flow/phi/execution/period_settlement/settlement/generation_check/goal_check` 且状态可解释（flow 21 次 applied；条款 3 年 +15 后 -217 到期；义务 2 年 labor_days=60 后 -218 到期；phi 首年生成满足条件候选、press_public/未解析者 blocked 不生成；关系结算 smallholder expanded、corvee contracted；目标 granary fulfilled / press broken / partial partially_fulfilled；program_refs 保持；rng.draws=0；存读档续跑逐字节一致）；phi 条件变化后生成、cannot_if、不重复；G setGoalTestState/reassignGoal/保链/改派后复检；recordCurrentResponse（含否定）；P 全部路径（可行→采纳→执行；条件不满足 blocked；否决→解除后可提；适用域不符；直接 adopt；approve:false→rejected；already_in_force；无执行链→unfulfilled no_executor 不改领域量；走样→flowFactor 0.4 流量 10 + H；revoke）；缺 flowRules/候选 → no-op + note；坏 flow → skipped 不造值。
- **真实秦汉 exemplar 集成（已实跑通过，2026-12-31 本轮）**：`w2-rules.test.mjs` 两项——
  1. 官方链路：`runtime.loadSeatContent('seat.east-asia-core.qin-han', -221)` → `ok:true,status:'ok'` → `setContentLoader` → `createGameAsync({seatId, entryYear:-221, seed:1, content:'auto'})` → 断言 `state.rules.enabled`、`meta.content.counts`（实测 **actors 6 / relations 3 / institutions 3 / venues 2 / traditions 4 / currents 3 / programs 3 / goals 1 / policyTemplates 3 / clauses 2 / obligations 1 / outcomes 1 / facts 6 / registers 4 / conditions 6**）→ `advanceYear`（-221→-220：tickLog kinds=`execution,year,goal_check,generation_check`；clauses 2 条 `distorted`（由内容 distortion.if 条件触发）+ obligation 1 条 `fulfilled`；H 2 条；H 由 emit_consequence 生成）→ 再推进 5 年 → 存读档往返一致。
  2. 引擎侧 bundle 兼容：直接把 `res.bundle` 传给 `createGame({content})` → 同一计数 → `advanceYear` ×2 + `advancePeriod`（到 -200）：tickLog kinds=`execution,year,goal_check,generation_check,period_settlement`；counters.rules：targets 48 / fulfilled 47 / distorted 42 / expired 1 / outcomes 42 / goalChecks 2（目标 `goal.qinhan.order` 的 4 条 criteria 为自然语言 → 未解析 → 保持 untested，未硬判）；结构阶段 rng.draws=0；读档后续跑逐字节一致。
  说明：秦汉 pack 当前 **没有** `flows`、`currentCandidates`、relation `settlement.rates`、structured criteria → engine 对 F 年度 flow 记 `rule_note(flow_rules_absent)`、phi 记 `current_candidates_absent`、settlement 无记录（无关系结算块，不造数）、目标未解析保持未检验；其 `currents` 的 appears_if 指向 `conditions` 表键（均为 true）→ 初始化即 active（`current.qinhan.ru-li` 显式“受压制”→ suppressed，非 latent）。这是**内容未声明结构化字段时的诚实 no-op**，不是引擎失败。另：`seat.inner-asia.mongol-empire` 的 bundle 也已用 `createGame({content: bundle})` 走通 `advanceYear`×2（phi/execution/year，actors 6/relations 4/traditions 4/currents 3/programs 3/goals 2/clauses 2/obligations 1/registers 4；其中 `clergy-protection` suppressed+latent 由 phi 逐年重试）——非本测试文件断言项，仅诊断记录。
- 全量 `v8:test`：本文件负责的 core/rules/w2-rules 全绿；全量受其他成员并行落盘影响，以 lead 实跑为准。

## 10. 与 data/content 的对接（W2）

- 真实 `defaultContentRuntime.loadSeatContent` 返回 `{ok, status, seatId, entryYear, bandId, canonicalSeat, seat, dossier, eraContext, areaPack, cell, bundle, errors, warnings}`；`bundle = {seat, dossier, eraContext, areaPack, cell, ...pkg.objects}`（若 data 改为嵌套 `objects`，本内核两种都识别）。接线：`setContentLoader(async ({seatId, entryYear}) => defaultContentRuntime.loadSeatContent(seatId, entryYear))` 后 `createGameAsync({seatId, entryYear, content:'auto'})`；或直接传 `res.bundle` / `{seat,dossier,objects}` / 内容数组。
- 内容契约（W2 pack 想驱动规则时）：
  - F：`objects.flows`（或 `flows`）：`{id, region?, register, op, value|valueFrom, unit, requires?, startYear?, endYear?, note?, evidence_refs?}`；`objects.registers` 形状见 §3。
  - I：要“条件满足才出现”的当下思潮放 `objects.currentCandidates`（或 `currents` 带 `appears_if` → 初始化未满足则 latent、phi 逐年重试）；条件名写进 `objects.conditions` 或与 `facts[].fact_key/statement` 同名；`cannot_if` 触发则不入。
  - G：`goalClusters[].claims[].criteria[]` 用条件名/谓词对象/`{criterion, test|met}` 才能被自动检验；纯自然语言 criteria 不会被硬判（保持原 test_state，只记 unresolved）。
  - P：`policyTemplates[].{applies_if, conditions, forum_requirements, vetoes, executors, execution}`；`objects.policies` 里 `inForce:true`/`status:'in_force'`/`clauseId` 的条目 → 在行条款；其余 → 模板。
  - `objects.conditions` 支持 boolean / `{value}` / 谓词对象；`setCondition` 可在运行时由事件/证据改。
- 失败语义：`createGameAsync` 对 loader `ok:false`/空内容**不抛**，保持 W0 state 并写 `state.log{kind:'content_unavailable'|'content_not_initialized'|'content_loader_absent'}`；真正参数错误才抛 `CoreError`。UI 以 `state.rules?.enabled` + `state.meta.content` 判断内容是否加载。

## 11. 未做 / 已知边界（W3+）

- 未做：事件模板/前摇/年步短事件窗/节点、AI 与 LOD 同规则运行、时代切换、人口迁移/网络传播、完整生成语法（分裂/融合/衰亡/复兴）、继任与史评、多席；完整六环规则/平衡/性能/史料核验均未声称。
- 规则仍是**通用机制 + 占位系数**：settlement 的 `kIncentive/kCoercion`（默认 0.02）未校准；flow 数量完全由内容给；goal 检验只认可解析证据；policy 可行性只认上述内容字段（没有议会/联盟投票过程模型，场域/否决以条件形式表达）。
- latent current 的激活只写 `currents`/`alternatives` 与 log，不改其他环；`spawnCurrent`/`canGenerateCurrent` 的术语四重校验仍归 data 层（规则层不读 terms 库）。
- 增删 `enableRules` 是全局钩子；读档后需进程内 `enableRules()`（W1 已知）。
- 真实秦汉 pack 在“data runtime ok + 引擎初始化 + 一年/一期推进 + 存读档”层面已实跑通过（见 §9）；但六环规则完整语义、平衡、AI、事件、120 席、完整内容与史料核验均未完成/未验证，不称完整规则已验证。
