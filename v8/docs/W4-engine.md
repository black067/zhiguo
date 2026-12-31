# W4 规则 v4（v8-engine-dev）结果：AI 世界 v1（同规则 AI 政体）

> W4 是**AI 世界 v1 小世界**：用与玩家完全相同的 state/初始化/规则/决策 API 运行若干 AI 政体；不是完整 AI、未校准、不是 120 席 AI 世界、不是交付。W0–W3 全部 API/行为/测试保留（本轮实跑 58/58）。**不称完整 AI/完整六环已验证。**
> 写范围：`v8/src/core/rules/world.js`（新增）、`rules/index.js`（加 `export * from './world.js'`）、`v8/tests/w4-rules.test.mjs`、本文件。未改 canonical / data / ui / 旧 v5 / core 其余文件；未加事件/短事件窗（未做，见 §7）。

## 1. 文件
- `v8/src/core/rules/world.js`：AI 世界 v1（`initializeWorld/initializeWorldAsync/setWorldPolities/addAiPolity/runAiWorldStep/snapshotWorld/serializeWorld/saveWorld/loadWorld/deserializeWorld/validateWorld/aiDecide/aiScoreAvailableProposals/AI_HEURISTIC_VERSION/AI_HEURISTIC_DEFAULTS/WORLD_*` 常量）。
- `v8/src/core/rules/index.js`：追加 world 导出（经 `v8/src/core/index.js` 统一导出；无 Node 内置依赖、无动态 import data 层）。
- `v8/tests/w4-rules.test.mjs`：8 项（7 项内联夹具 + 1 项真实 pack 小世界）。

## 2. API（全部同步；仅 `initializeWorldAsync` 为 async）

```js
initializeWorld({ player?, ai?:[{seatId, entryYear?, content?, id?, seed?}], seed?, worldMode?, canonical?, worldId? }) -> world
initializeWorldAsync({ ...同上 })  // ai/player 的 content 可省略/'auto'/函数/Promise：用 setContentLoader 注册的加载器（或函数返回）解析；缺内容 → no_content
setWorldPolities(world, specs, {replace?:boolean, canonical?}) -> world   // replace:true 整表替换；否则按 id/seatId 覆盖或追加
addAiPolity(world, spec, {canonical?}) -> world                          // 单条追加（可把 no_content 补成 active）
runAiWorldStep(world, {years?:1, periods?:0, seatIds?:string[], minScore?, maxProposalsPerStep?, respondToCurrents?, weights?}) -> {ok, step}
snapshotWorld(world) -> 纯数据快照（确定性）
serializeWorld(world) / saveWorld(world) -> 确定性 JSON 字符串（含玩家 state + 各 AI state）
loadWorld(jsonOrEnvelope) / deserializeWorld -> world（格式/版本/state 校验；错误 E_WORLD_SAVE_FORMAT / E_WORLD_SAVE_VERSION / E_STATE_INVALID / E_WORLD_INVALID）
validateWorld(world) -> true（失败抛 CoreError）
aiDecide(state, options?) -> 决策记录（也可直接对任意 state 用；不推进时间）
aiScoreAvailableProposals(state, options?) -> {heuristic, year, weights, claims[], scored[{templateRef, templateId, name, score, components, reasons, alignedClaims}], availableCount}
AI_HEURISTIC_VERSION = 'w4-ai-1' ; AI_HEURISTIC_DEFAULTS = {minScore:0, maxProposalsPerStep:1, respondToCurrents:true, weights:{goalAlignment:3, executorsPresent:1, programmeTied:1, burdenBearers:0.5, distortionFlags:0.5}}
```

### world 形状
```
{format:'zhiguo-world', worldVersion:1, worldId, seed, worldMode, heuristic:'w4-ai-1',
 player:<game state|null>,                         // 与传入 player state 同一对象（不复制/不改其结构）
 polities:[{id:'ai:<seatId>'|spec.id, role:'ai', seatId, seatName, entryYear,
            status:'active'|'no_content', state:<game state|null>, reason?,
            aiLog:[{year, advancedTo, heuristic, passed, passReason?, minScore, decisions[], responses[], candidates[]}],
            lastDecision, lastStepYear}],
 log:[{seq, kind:'world_initialized'|'world_polities_set'|'ai_step'|'ai_step_skipped', year, seatId?, ...}],
 counters:{aiSteps, policiesAdopted, passes, responses, log, skipped}, lastStep}
```
- 玩家 state 与每个 AI state 都是**普通游戏 state**：同一 `createGame({seatId, entryYear, seed, worldMode, content})`（content → initializeFromContent，规则启用）；同一 `advanceYear/advancePeriod`；同一内容字段驱动 flow/phi/execution/settlement/goal_check。**无隐藏加成/无固定脚本**：AI 只通过 public API（`listAvailablePolicyProposals`→`takePolicyProposal`→`recordCurrentResponse`→`advance*`）行动，变更真实写入其 state（clauses/proposals/acknowledgements/tickLog/log）。
- `no_content` 原因（如实记录，不造假）：`no_content_provided`、`content_not_loaded`（传了函数/Promise/'auto' 给同步入口）、`content_loader_absent`/`loader_unavailable`/`loader_missing`/`loader_invalid`/`loader_error`（async）、`seat_not_in_canonical`、`content_not_initialized`（空内容）、`state_init_failed:<code>`。`state:null`；`runAiWorldStep` 跳过并写入 `step.skipped` + `world.log{kind:'ai_step_skipped'}`。

## 3. AI 决策启发式（`w4-ai-1`，显式/可复核/无随机）

`aiDecide(state, options)`：
1. `available = listAvailablePolicyProposals(state)`（W3：可行性已由内容条件/场域/否决/适用域/已在行/未结束判定）。
2. 对每个候选 `cand` 打分（`aiScoreAvailableProposals`；权重可用 `options.weights` 覆盖）：
   - `goal_alignment = 3 × (#claims)`：claim 的 `genealogy.program_refs` ∩ 模板 `program_refs` 非空，且该 claim **需要关注**（criteria 有 failed/unresolved，或 test_state ∈ untested/partially_fulfilled/broken）。
   - `executors_present = +1` 若候选有执行者（`executors` 非空）。
   - `programme_tied = +1` 若模板自带 `program_refs`（内容声明的纲领链接）。
   - `burden_bearers = -0.5` 若候选有明确承担者/付款者（`burden_bearers ∪ payments.who_pays ∪ payments.unaccounted` 非空）。
   - `distortion_flags = -0.5 × min(1, 标志数)`：`distortion_directions` 非空或 `execution.distortion` 存在。
   - **不计入**：未解析的场域/否决（advisory，不是已证风险）；`hasExecution` 仅作 reasons 标注（`execution_block:yes/no`）。
   - `score = 各分量之和`（四舍五入 2 位）；`components` 与 `reasons[]`（如 `goal_alignment:2(goal.a.g1,goal.a.g2)`, `executors:2`, `programme_tied:yes`, `burden_bearers:5`, `distortion_flags:1`, `execution_block:no`）逐项写入决策/日志。
3. 排序：score 降序；同分按 `listAvailablePolicyProposals` 顺序（内容模板表插入序）→ 确定性 tie-break。
4. 若最高分 `>= minScore`（默认 0）→ `takePolicyProposal(state,{templateRef})`（真实 propose+adopt；采纳后重新评估剩余候选）；默认每步最多 1 个（`maxProposalsPerStep` 可调）。**无可行模板或全部低于阈值 → 保守“按兵不动”（pass）**，`passReason` = `no_available_policy` 或 `no_candidate_reached_min_score:<minScore>`。
5. **回应**（`respondToCurrents` 默认 true）：对当前年**新生/新激活**（`generatedYear/activatedYear === state.currentYear`）且当年未回应过的 active 思潮：以内容 `carriers[0]`（缺则 `organizations[0]`）为 actor；以 `claims` 中首个非空文本（否则 `local_name`）为 basis；调用 W3 `recordCurrentResponse` 记“承认”（写 `acknowledgements[id]{currentRef,basis,...}` 与 `current.responses[]`）——**只是回应账，不是支持度**；无载体 → 记录 `skipped no_carrier`。
6. 记录（可复核）：
   - `aiDecide` 返回 `{heuristic, year, seatId, pass, passReason?, minScore, maxProposalsPerStep, weights, availableCount, candidates:[(采纳前) {templateRef, templateId, name, score, components, reasons, alignedClaims}], decisions:[{kind:'adopt_policy'|'adopt_attempt_failed', templateRef, templateName, score, components, reasons, result:'adopted'|..., clauseId, proposalId, resultReasons?}], responses:[{currentId, status:'recorded'|'skipped', ok, actor, basis, acknowledgementId, reason?}], goalClaims:[{goalId, test_state, needsAttention, programRefs}]}`；
   - 写入 AI state `log{kind:'ai_decision', heuristic, passed, passReason?, minScore, decisions[], responses[], candidates[]}`；
   - `runAiWorldStep` 写入 `entry.aiLog/lastDecision/lastStepYear`、`world.log{kind:'ai_step', seatId, advancedFrom, advancedTo, passed, passReason?, decided[], responses[]}`、`world.counters`；`step = {atYear: 玩家当前年|null, processed:[{seatId, seatName, fromYear, toYear, passed, passReason?, decisions[], responses[]}], skipped:[{seatId, seatName, status, reason}], playerTouched:false}`。

## 4. `runAiWorldStep` 语义
- 只处理 `world.polities` 中 `role==='ai'`；`seatIds` 过滤（只处理列出的；未列出的不算 skipped）；`status!=='active'` → `skipped`。
- 对每个 active AI：`aiDecide`（在**旧年**做决策，即先选政策/回应，再推进）→ `advanceYear(state, {years})` 或 `advancePeriod(state, {periods})`（`periods>0` 优先；都>0 不报错，periods 生效；都=0 或负数 → `E_WORLD_OPTIONS`）。
- **玩家 state 完全不被触碰**（`step.playerTouched=false`；测试断言 serializeGame(player) 前后逐字节一致）。玩家推进由调用方 `advanceYear(world.player,...)` 自行做；玩家与 AI 时钟独立（各自入局年/当前年）。
- 结构层不掷骰：AI 决策与推进不调用 `rollEvent`；AI state `rng.draws` 恒 0（测试）；同 seed 同内容同步数 → `serializeWorld` 逐字节一致；换 seed 只改 rng 种子（存档不同），**AI 结构决策（选什么模板/pass/回应）完全相同**（测试）。
- 每步最多每 AI 一个决策轮（`maxProposalsPerStep` 默认 1）；`periods` 模式下一步可跨多年（如 B2 一拍 25 年）。

## 5. 快照 / 存档

- `snapshotWorld(world)`：纯数据、确定性：`{format:'zhiguo-world-snapshot', version:1, worldId, seed, worldMode, heuristic, counters, player:{role:'player', status:'active'|'none', summary}, polities:[{id, role:'ai', seatId, seatName, entryYear, status, reason?, summary, lastDecision, lastStepYear, aiLogEntries}], worldLogTail}`；`summary` = 各政体 state 摘要：`{seatId, seatName, currentYear, bandId, rulesEnabled, clausesInForce[], clausesExpired[], clausesRevoked[], adoptedProposals[{proposalId, templateRef, adoptedYear, clauseId}], goalClaims[{goalId, statement, test_state}], currents[{id, local_name, status, latent, responses}], registers[{region, registers:{name:{value, unit}}}], ruleCounters{...}, outcomesCount}`。`no_content` 项 `summary:null` + reason。**不含函数/时间戳**，可 JSON.stringify 比较。
- `serializeWorld(world)` → `JSON.stringify({format:'zhiguo-world-save', formatVersion:1, world})`；确定性：同 world 同样序列化。`loadWorld(json)` → world（并 `validateState` 玩家 state 与所有 active AI state；`formatVersion` 不符 → `E_WORLD_SAVE_VERSION`；格式/缺 state → `E_WORLD_SAVE_FORMAT`/`E_WORLD_INVALID`；损坏 state → `E_STATE_INVALID`/`E_WORLD_INVALID`）。读档后可继续 `runAiWorldStep`，结果与原世界逐字节一致（测试）。
- 玩家 state 仍可单独 `serializeGame/loadGame`（W0–W3 不变）；世界存档含玩家 state 的副本引用（序列化内联）。旧 W0–W3 存档/接口不受影响。
- 读档后 `world._canonical` 非枚举缓存丢失：`setWorldPolities/addAiPolity` 读档后请传 `{canonical}`（或 `ensureCanonical()` 重新注册）；`runAiWorldStep` 不需要 canonical。

## 6. 真实 pack 小世界（本轮实跑）

`w4-rules.test.mjs` 末项（真实数据，依赖已落盘 pack；缺任一 → 诚实 skip，不假通过）：
- 玩家：`seat.east-asia-core.qin-han`（-221，真实 bundle）；AI：`seat.northeast-asia.joseon`（1392）+ `seat.europe-mediterranean.byzantium`（330）+ `seat.east-asia-core.shang-zhou` 不传 content（→ `no_content` / `no_content_provided`，不造假）。
- 初始化：joseon/byzantium `status:'active'`、`rules.enabled=true`、各自 state 独立；shang-zhou `no_content`、`state:null`。
- 启发式评分（真实内容）：joseon `policy.joseon.civil-exam: 0`（executors +1、burden −0.5、distortion −0.5；无 program_refs/无 execution 块）；byzantium `policy.byzantium.church_privileges: 0`（同构）。
- step1：两 AI 均 `passed:false` → `adopt_policy`（`clause.policy.joseon.civil-exam`、`clause.policy.byzantium.church_privileges`，各 `proposalId` 留档、clause 在行），各推进 1 年；shang-zhou skipped；`playerTouched:false`；玩家 qin-han 序列化前后一致。world counters（2 步后）：aiSteps 4、policiesAdopted 2、passes 2（step2 无新可提 → pass `no_available_policy`）、responses 0、skipped 2。快照/世界存读档往返一致。
- 说明：这两个 pack 的当前可提模板**没有 execution 块**（`execution_block:no`）→ 采纳后条款在行但 execution 阶段记 `unstructured_terms` note、不产生流量/H（不假装执行）；AI 采纳依据是“可提（条件/场域/否决通过）+ 有执行者（可承担）+ 承担者/走样风险已计分”的保守启发式；有 execution 的模板在夹具世界里完整跑通（采纳→执行→流量→到期，见 §8）。真实 pack 有 execution 的可提模板由 W4 内容补齐后即可复用同一规则路径。
- 其他真实 pack 诊断（非断言）：qin-han/mongol 当前 available 0 → AI pass `no_available_policy`；qin-han 有 flows/currentCandidates（phi/flow tickLog 真实出现）。
- **W4 真实可执行政策（本轮补测，已通过）**：`w4-rules.test.mjs` 第 9 项——AI-only 世界 `seat.east-asia-core.shang-zhou`（W4 新席，-1250）：`aiScoreAvailableProposals` → `policy.shangzhou.rites: 0`（`executors:2` +1、`burden_bearers:5` −0.5、`distortion_flags:2` −0.5、`execution_block:yes`）；`runAiWorldStep({years:1})` → `adopt_policy`（`clause.policy.shangzhou.rites`，在行，带 `execution`）；再推 1 年 → `tickLog{kind:'execution'}` 中 `clause.policy.shangzhou.rites: fulfilled`，flows 真实：`oracle_bones +100 片（甲骨）`、`ritual_bronzes +20 件（青铜礼器）`（内容原始单位），`state.registers` 随之变化；AI 决策/执行/存读档全部与玩家同规则。→ “AI 采纳带 execution 的可行模板 → 下一年真实履行并改领域量”在真实 W4 内容上跑通（非夹具）。

## 7. 未做（W5+）
- 未做：AI 间外交/战争/贸易/传播/网络迁移；AI 目标解释、改派、失信代价；AI 回应其他行动者（仅新生思潮的承认回应）；事件/年步短事件窗 v0（本轮未做，接口不阻塞）；失败/崩解自动判定；继任后他席/网络迁移；120 席全 AI；AI 行为校准/平衡/性能/实测；AI 使用 league/coalition 模型（仅用内容 program_refs/payments/executors 等既有字段）。
- AI 决策是**显式启发式**（启发式版本 `w4-ai-1`），不是“智能”或史实模拟：分数权重为固定公开参数（可覆盖），选择只依赖内容模板字段与目标检验状态；不读取玩家私有信息；不修改玩家 state。
- `initializeWorld` 同步只接受已加载 content bundle；异步加载请 `initializeWorldAsync` + `setContentLoader`（或 `content: () => Promise<bundle>` / `'auto'` + data loader；`loadSeatContents` 可批量取 bundle 后传 content）。core 不 import data/浏览器模块。
- 真实 pack 的可提模板若缺 execution 块：AI 采纳后条款不会自动产生领域量变化（execution 阶段记 unstructured note，诚实）；这是内容缺口不是引擎隐藏行为。

## 8. 测试（实跑，Node v24.14.0）
- `node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs v8/tests/w3-rules.test.mjs v8/tests/w4-rules.test.mjs` → **59 tests / 59 pass / 0 fail / 0 skip**（W0 22 + W1 11 + W2 9 + W3 8 + W4 9）。
- W4 测试覆盖：初始化（player state 原样、AI 独立 state/同规则启用、no_content 原因：无 content/未知席/'auto' 未加载、AI-only world、E_CONTENT_ASYNC）；启发式评分（aligned 6+1+1−0.5=7.5、unaligned 1.0；components/reasons；只读；aiDecide 依次采纳 aligned→unaligned→pass no_available_policy；minScore=100 → pass no_candidate_reached_min_score:100；weights 覆盖 goalAlignment 0/−1 改变排序；blocked-only pass；rng.draws=0）；runAiWorldStep 3 步（采纳→execution 流量 +10 → phi 生成候选思潮 → 第二步采纳 unaligned + 以 carriers[0]/claims 文本回应新生思潮 → acknowledgements/responses；第三步 pass 且不重复回应；条款到期；grain 100→111→123→124；AI乙 100→101→102→103；player 三步前后逐字节不变；aiLog/world.log/counters/snapshot 断言；skipped c）；确定性（同 seed 逐字节一致；换 seed 序列化不同但 AI 决策完全一致；rng.draws 0）；世界存读档（往返、读档续跑与原世界一致；坏 JSON/格式/版本/坏 AI state/active 缺 state/裸 world；玩家 state 仍可 loadGame）；setWorldPolities/addAiPolity（补内容替换 no_content → active；replace 整表；seatIds 过滤仅推进指定；periods 模式 -221→-200；both years+periods → periods 优先；E_WORLD_INVALID/E_WORLD_OPTIONS）；initializeWorldAsync（无 loader→content_loader_absent；函数返回 null→loader_unavailable；loader ok:false→loader_missing；ok:true bundle→active；loader 抛错→loader_error；玩家 spec 'auto' 无 loader→W0 玩家 state + content_unavailable log）；真实 pack 小世界（见 §6）。
- 全量 `v8/tests/**/*.test.mjs`：W4 终态（data-dev 36/36 席全部落盘且有效后）——`175 tests / 175 pass / 0 fail / 0 skip` 已由 data-dev 实跑确认；本机随后复跑全量亦通过（加第 9 项 W4 测试后为 **176 tests / 176 pass / 0 fail / 0 skip**，由 lead 验收复跑为准）。core/rules/w2/w3/w4 全绿；W0–W3 无回归。
