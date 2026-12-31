# W9 引擎结果（v8-engine-dev）：全流程长跑 · 性能/存档压力 · 修复

> W9 引擎做三件事：① **全流程长跑自动化**（10 个入局年段 E0–E9 代表席推进到 1900；20c 代表席推进到 2000，含自动失败/不触发、节点/事件/阈值、继任）；② **性能/存档压力实测**（见 `W9-QA-PERF.md`，实数不美化）；③ **发现并修复核心 bug + 回归测试**。**不改 canonical/data/ui/旧 v5/根 index/package.json**。W9 非完整交付。
> 写范围：`v8/src/core/rules/decisions.js`、`policy.js`、`goal-actions.js`、`events.js`（终年守卫）、`rules/history.js`（终年事实字段）、`state.js`（getSummary `terminal`）——均为最小改动；新增 `v8/tests/w9-fullrun.test.mjs`（19 项）、`v8/tests/w9-perf.test.mjs`（2 项）、`v8/docs/W9-QA-PERF.md`、本文件。

## 1. 全流程长跑（`v8/tests/w9-fullrun.test.mjs`，19/19 pass）

### 驱动规则（与真实玩法同 API；无隐藏加成/无脚本注入）
- **canonical（主盘）**：`advancePeriod(state,{periods:1})` 逐拍到 `terminalYear=1900`（内部逐年 tick）；每 **2 拍** 调 `listAvailablePolicyProposals → takePolicyProposal` 采纳 1 个可用政策；**每拍** 处置 pending 事件窗口（首个可用选项，否则 `ignore:true` 默认演化；`ignorable:false` 且无可用选项则留给到期默认演化）与节点（`advanceNodeStep` 至 resolved/expired，每节点至多 6 步）。
- **20c**：`advanceYear(state)` 逐年到 2000（EXT20 5 年拍；逐年便于在触发当年处置事件）；**每年** 采纳全部可用政策（至多 3 个）；每步处置事件/节点。
- 终年不做玩家动作（见 §3 终年守卫）；终年行为另行断言。
- 断言（每席）：无异常/无 NaN/状态有限（递归扫描 `Number.isFinite`）；`advancePeriod` 年份严格单调、`currentYear>=entryYear`、整数；终年 `currentYear===world.terminalYear`、`status==='terminal'`、`time.terminal===true`、`ended.reason==='terminal_year'`、`log` 有 `terminal`、`tickLog` 有年度条目；终年后 `advanceYear/advancePeriod` 不再推进时间、`tickLog/log` 不再增长；`evaluateHistory` 六维齐（production/policies/ideas/goals/consequences/accountability）+ 新增 `terminal:true`/`terminalYear`，无 `totalScore`；`serializeGame→loadGame→serializeGame` 逐字节一致；**同 seed 同操作二次运行逐字节一致**；动作 `actionProblems` 为空、`nodeStepErrors===0`。

### E0–E9 代表席（真实内容；已实跑，数字为本机实测）
| E | 代表席（entryYear） | 终年 | 拍数 / 年数 | 创建 | 长跑 | 采纳政策 | 事件/节点（真实触发） | ending | tickLog | log | 终态 JSON |
|---|---|---|---|---|---|---|---|---|---|---|---|
| E0 | seat.australia-melanesia.aboriginal-australia（-10000） | 1900 | 248 拍 / 11900 年 | 21ms | 106ms | 0（无政策模板/不可提） | 无定义 | none | 12796 | 5 | 2.30MB |
| E1 | seat.europe-mediterranean.minoan-mycenaean（-1600） | 1900 | 184 拍 / 3500 年 | 11ms | 52ms | 6/6 | 事件 1 个（到期默认演化 autoOrExpired=1） | none | 4351 | 21 | 0.92MB |
| E2 | seat.europe-mediterranean.carthage（-814） | 1900 | 161 拍 / 2714 年 | 7ms | 33ms | 11/11 | 事件 1 个（到期默认演化） | none | 3719 | 31 | 0.91MB |
| E3 | seat.east-asia-core.qin-han（-221） | 1900 | 137 拍 / 2121 年 | 11ms | 28ms | 3/3 | 无定义；入局时 `interpretGoalAction` 成功（goal-actions 真实路径） | none | 5069 | 13 | 1.18MB |
| E4 | seat.southeast-asia.angkor（802） | 1900 | 93 拍 / 1098 年 | 7ms | 20ms | 1/1 | 事件 devaraja 类 1 个（到期默认演化）；中途目标解释 `interpretGoalAction` 成功 | none | 2528 | 9 | 0.98MB |
| E5 | seat.mesoamerica.postclassic-maya（1000） | 1900 | 83 拍 / 900 年 | 5ms | 133ms | 11/11 | 节点 1 def：**58 步 / 29 节点闭环**；事件/节点到期默认演化 **435** 次（内容本身高触发、可重复；真实 rules/wip 路径） | none | 3693 | 1013 | 2.02MB |
| E6 | seat.east-asia-core.yuan（1271） | 1900 | 70 拍 / 629 年 | 11ms | 12ms | 0（可提模板条件未满足） | 事件 1 个（到期默认演化） | none | 1445 | 6 | 0.61MB |
| E7 | seat.northeast-asia.tokugawa（1603） | 1900 | 45 拍 / 297 年 | 23ms | 13ms | 13/13 | 无定义 | none | 1168 | 31 | 0.56MB |
| E8 | seat.north-america.british-canada（1763） | 1900 | 28 拍 / 137 年 | 7ms | 5ms | 10/10 | 节点 1 def：2 步 / 1 节点闭环 | none | 353 | 31 | 0.25MB |
| E9 | seat.north-america.tecumseh-confederacy（1808） | 1900 | 19 拍 / 92 年 | 7ms | 8ms | 2/2 | 事件 2 个（1 个真实 resolve；1 个到期默认演化） | none | 252 | 14 | 0.12MB |

- 10 席全部 **1900 terminal**、无异常/无非有限数、存读档逐字节一致、同 seed 双跑逐字节一致（每席双跑均通过）；`evaluateHistory` 六维均可读。
- 长跑代表席选择：E1–E9 优先选真实带 `events/nodes/failureConditions/thresholds` 的席（覆盖 W5–W8 真实规则路径）；E0 仅 1 席（aboriginal-australia）。
- 事件/节点处置明细：E1/E2/E4/E6 各 1 事件在长拍内触发并到期默认演化（driver 在拍末看到 pending 时才会显式处置；拍内到期的由 W5 既有 `autoResolveDueWindows/Nodes` 默认演化，符合规则）；E5 节点 58 步 29 闭环 + 435 次事件/节点到期默认演化；E8 节点 2 步 1 闭环；E9 事件 1 真实 resolve + 1 默认演化。**真实 failureConditions 的 5 个 canonical 席未选入 E0–E9 代表名单（A/B 长跑重点为流程），其不误触发由 w8-real-samples 与 W8 真实样本用例硬断言。**
- 目标解释/偏离：E3 入局解释 1 次成功；E4 长跑中途解释 1 次成功（`by:'w9-longrun'`）；未做偏离（可选）。
- **发现/备注（数据侧，不属 engine 写范围；data-dev 已并入 W9 数据 QA 复核）**：`seat.east-asia-core.tang-song` 的 canonical `entryYear=618` / `entryOptions [618,960]`，但当前 pack 仅覆盖入局年 **960**（`loadSeatContent(tang-song, 618)` → `invalid`“该 seat pack 仅覆盖入局年 960”）；`createGameAsync({content:'auto'})` 在默认入局年 618 会得到 `content_unavailable:invalid`、规则未启用。E4 代表席因此改用 `angkor@802`（tang-song@960 可加载）。data-dev 复核：30 个多入口席各自只有 1 个可加载年（= pack `seat.entry_year`），其它 entryYears → `E-PACK-036`；canonical 默认入口年不可加载恰 3 席：`tang-song`（默认 618→可玩 960）、`umayyad-abbasid`（661→750）、`prussia-germany`（1713→1871）；已入 QA 段 `sections.qa.multiEntry` + 测试 QA-21，记为 **W10 待办**（多年变体或默认入口年对齐/入口 UI 只列可加载年）。W9 未改 data/canonical。

### 20c 代表席（推进到 2000；EXT20/terminal 断言 + 自动失败路径）
| 席（entryYear） | 年数 | 采纳政策 | 节点/事件/阈值 | ending | 终态 | 关键证据 |
|---|---|---|---|---|---|---|
| seat.20c.europe-mediterranean.german-empire-1914（1914） | 86 年（1914→2000） | 2/2（kriegsanleihe、sozialversicherung @1915） | node `node.20c.july-crisis-1914`：3 步 → **resolved**（triggeredYear 1915）；无 events；无 FC | none | 2000 terminal，EXT20 | JSON 141KB；同 seed 双跑逐字节一致 |
| seat.20c.east-asia-core.japan-1945（1945） | 55 年 | 5/5（land-reform、zaibatsu-dissolution、labor-legislation、constitution-direction、livelihood-recovery @1946） | node `ww2-end-1945`：2 步 → resolved@1946；event `event.20c.japan.labor-legislation-1945` 触发@1946 并真实 resolve（1） | none | 2000 terminal | 同 seed 双跑一致 |
| seat.20c.south-asia.india-1947（1947） | 53 年 | 6/6（refugee-rehabilitation、food-relief、princes-integration、constitutional-secular、land-tenure @1948…） | node `partition-1947`：3 步 → resolved | none | 2000 terminal | JSON 159KB |
| seat.20c.east-asia-core.china-reform-1978（1978） | 22 年 | 5/5（household-contract、soe-pricing、sez、soe-pricing@1985、sez@1986） | event 1 个真实 resolve | none | 2000 terminal | — |
| seat.20c.europe-mediterranean.soviet-1985（1985） | 15 年 | 2/2（acceleration、enterprise-autonomy @1986） | node `node.20c.1989-91`：3 步 → **resolved@1989**；event `event.20c.soviet.shortage-crisis`（threshold consumer_goods lte 30 / 2 年）：**触发@1991** → resolve@1991；`thresholdEvidence`：register consumer_goods、op lte、value 30、requiredYears 2、sustainedYears 2、sinceYear 1990、current 25；`structuralThresholds` 记录 `requiredYears=2`；tickLog 含 `event_triggered` 阈值依据@1991；consumer_goods 最终 5 | none | 2000 terminal | 真实阈值事件样本在长跑中触发并处置成功 |
| seat.20c.sub-saharan-africa.south-africa-1994（1994）**无 RDP** | 6 年 | 1/1（land-restitution@1995；未采纳 rdp-housing） | 事件 2 个（TRC 等）真实 resolve；housing_delivery 持续下降至 **4** | **auto failure ending @1999**：`kind:'failure'`、`failureKind:'collapse'`、`failureConditionId:'fc.20c.south-africa.housing-crisis'`、`declaredBy:'engine-auto'`、`whoBears`/`outcomes`（H）/effects 齐；log `ending_auto_failure`；tickLog `ending` 仅 1 条@1999 | 2000 terminal（ended=terminal_year；ending 保留自动失败）；存读档保留 ending | 断言 ending 仅 1 条、triggeredYear 1999、housing_delivery ≤20、history.ending.auto=true；ending 后 `takePolicyProposal` → `seat_ended`（ending 守卫优先于 terminal） |
| seat.20c.sub-saharan-africa.south-africa-1994（1994）**有 RDP** | 6 年 | rdp-housing@1995 + land-restitution@1995/1999 | 事件 2 个真实 resolve；housing_delivery 保持 **28** | **none（不触发自动失败）**；无 ending tickLog/log `ending_auto_failure` | 2000 terminal | 断言 ending null、housing_delivery>20、history.ending null |

- 20c 全部 6 席断言 `extension='20c'`、`bands` 含 EXT20、`time.bandId='EXT20'`（2000 终年仍归 EXT20）、`world.terminalYear=2000`、status terminal、终年后时间不再前进、存读档一致；german/japan 另做同 seed 双跑逐字节一致。
- 20c 长跑中使用 `content:'ext20c'`（扩展 loader：ensureExtension('20c') + loader.js）；真实内容由 data 提供，本引擎未改 data。

### 退席→继任（canonical 真实，w9-fullrun 第 19 项）
- `seat.northeast-asia.tokugawa` 长跑到 1900 → `declareEnding({kind:'terminal', reason:'终年 1900（长跑结束）', title:'德川幕府·终年'})` → `listSuccessorOptions` 4 条边（`selectableNow` 含 SUC-0041→meiji@1868、**SUC-0042→joseon@1607**）→ 选 `SUC-0042`（目标 `seat.northeast-asia.joseon`，真实 `loadSeatContent(joseon, 1392)` bundle）→ **`succeedTo(s,{edgeId:'SUC-0042', content})` 成功**：
  - 新 state：`seatId=seat.northeast-asia.joseon`、`entryYear=1392`（目标席入局年，非边年 1607）、`currentYear=1392`、`rules.enabled=true`、`extension=undefined`（主盘席）、`world.terminalYear=1900`、同 seed/worldMode、`ending=null`、`ended=null`、`meta.continuation.fromSeatId=tokugawa/edgeId=SUC-0042/fromEnding.kind='terminal'/worldContinues=true/inheritsResources=false`；不继承旧席资源；**旧 state 逐字节不变**；旧 state ending 保持 `terminal`。
  - 新席 `advanceYear(n,{years:2})` → 1394 active；`evaluateHistory(n)` 六维齐；存读档往返一致。
  - 记录：`tokugawa@1900 → edge SUC-0042 → joseon（entryYear=1392, new currentYear=1394, terminal=1900, 同 seed、旧 state 不变、新席 history 六维）`。
- 20c german→weimar 真实继任由 W8 用例覆盖（`succeedToAsync(EXT-SUC-01)` → weimar-1919 X1919/EXT20/2000；W8 终态 264/264 时已实跑）；W9 长跑不再重复（跨体制继任不做）。
- 退席后/继任后契约、`declareEnding` 在终年可用、`succeedToAsync` 对 20c 的 loader 路径均已覆盖。

### 终年行为（发现并修复，见 §3）
- 终年后：`advanceYear/advancePeriod/advanceToYear` 不推进时间/tickLog/log（既有行为，W9 断言固化）；**玩家动作被拒**（新增）：`takePolicyProposal`、`proposePolicy`、`adoptPolicy`、`revokePolicy`、`interpretGoalAction`、`deviateGoalAction`、`resolveEventWindow`、`advanceNodeStep` → `{ok:false, status:'not_available', reason:'terminal_year', year: terminalYear, ...(reasons:['terminal_year'])}`，且**不写 state/log/tickLog**；pending 事件窗口/节点保持原状（不再可处置/走步）；`ending` 已声明的终年 state 仍先走既有 `seat_ended`（`takePolicyProposal` → `seat_ended`）。
- 仍允许（终局流程）：`retireSeat` / `declareEnding`（终年退席/声明结局）、`succeedTo`（已声明 ending 后）、`evaluateHistory`、`serializeGame/loadGame`、`listEventWindows/listNodes/listAvailablePolicyProposals`（只读列表仍可查；动作会被拒）。`listAvailablePolicyProposals` 在终年只读返回仍可列（UI 若显示按钮，点击得到 `terminal_year` 真实原因；不造假）。

## 2. 性能 / 存档压力（数字见 `W9-QA-PERF.md`；摘要）
- 机器：Node v24.14.0 / win32 x64 / Intel i7-11700K ×16 / 32GB。测试进程 `node --test --test-isolation=none`。
- 单席长跑：E0 aboriginal（11900 年、248 拍）**104.22ms**（含创建 23.80ms）；E3 qin-han 39.90ms；E7 tokugawa 14.93ms；20c brazil-1964（36 年）8.98ms；**10 席 canonical 总耗时 521.32ms（10/10 terminal）**。
- tick 分位：`advancePeriod`（qin-han 137 样本）p50 **164.2µs**、p95 **524.3µs**、max 2.42ms；`advanceYear`（late-qing 39 样本）p50 31.8µs、p95 183.9µs、max 187.5µs。
- 存档压力：E0 终态 JSON **2,412,240 bytes（2.30MB）**、`serializeGame` 中位 17.90ms、`loadGame` 中位 16.85ms；qin-han 1.18MB / 9.77ms / 8.65ms；20c brazil 0.10MB / 0.69ms / 0.62ms；**往返逐字节一致**；内存：存档压力循环前后 rss 189.86MB、heapUsed 97.20MB，增量 rss +19.5MB / heapUsed +35.8MB（含 5×序列化+5×反序列化临时对象；未强制 GC；未做长时泄漏测试）。
- world 存档（玩家 qin-han@1900 terminal + 1 AI tokugawa）：1.28MB、serialize 9.24ms、load 12.78ms、往返一致；`runAiWorldStep {years:1}` 2.52ms。
- **tickLog/log 增长与截断评估**：qin-han 空跑 tickLog 1795（y400）→5069（y1900）、log 3→4；E0 最坏 tickLog 12796、JSON 2.30MB；E5 带大量动作 log 1013/JSON 2.02MB。规模可控（<3MB/席）；**W9 不做截断**（tickLog 是审计/确定性回放/W0–W8 结构断言与 W5/W6 事件阈值记录载体；截断会破坏确定性逐字节一致与既有测试）。若未来 120 席全 AI/多年回放使单档 >20MB，建议 W10+ 做“旧年份归档分卷 + 近期保留 + 摘要计数”的追加式归档并同步调整回放语义，而不是就地丢弃。

## 3. 发现与修复（核心；不放松断言）
### BUG W9-1：终年（status==='terminal'）后玩家动作仍被接受
- 现象：主盘 1900 / 20c 2000 终年后，`advanceYear/advancePeriod` 正确不再推进；但 `takePolicyProposal`（在还有可提模板时）仍可采纳、`interpretGoalAction/deviateGoalAction` 仍可重释/偏离、`resolveEventWindow`/`advanceNodeStep` 对终年仍在 pending 的窗口/节点仍可处置（终年当年新触发且期限跨过终年的窗口/节点会留在 pending 并可在其后被处置）。与 W9“终年行为：`terminal` 后动作被拒/时间不再前进”不符。
- 修复（最小改）：`core/rules/decisions.js`（takePolicyProposal）、`policy.js`（proposePolicy/adoptPolicy/revokePolicy）、`goal-actions.js`（interpretGoalAction/deviateGoalAction）、`events.js`（resolveEventWindow/advanceNodeStep）在既有 `ending` 守卫之后增加 `state.status==='terminal'` 守卫 → 返回 `{ok:false, status:'not_available', reason:'terminal_year', year: currentYear}`（goal/event/node 另带 `reasons:['terminal_year']`，event/node 带 windowId/nodeId）；不改 state/log/tickLog。`ending` 守卫仍优先（已声明 ending → `seat_ended`）。`retireSeat`/`declareEnding`/`succeedTo`/`evaluateHistory`/只读列表不受影响。`WORLD_FORMAT/VERSION`、`STATE_SCHEMA_VERSION` 未改。
- 回归测试：`w9-fullrun.test.mjs` 第 18 项（终年行为）：自定义夹具 run 到 1900（终年时留 pending 窗口 + pending 节点 + 可提政策 + 目标），逐一断言 8 个动作 `not_available/terminal_year`、不改 clauses/window/node 状态、不写 tickLog/log；`declareEnding`/`retireSeat` 仍可用；已声明 ending 时动作走 `seat_ended`；advance 不前进。数据侧 264 项既有测试全部保持通过（W0–W8 引擎 101/101 不回归）。
### 增强 W9-2：终年/史评事实字段（可选，已做）
- `evaluateHistory(state)` 返回新增 `terminal: state.status==='terminal'`、`terminalYear: state.world.terminalYear`（W3 既有字段/维度/无总分不变）；`getSummary(state)` 新增 `terminal`（`terminalYear` 原有）。用于 UI 终局流程显示“时间轴终点 1900/2000 · 史评六维已备”。
### 备注 W9-3（非 engine bug，转 data/content）
- `seat.east-asia-core.tang-song` canonical 默认 `entryYear=618` 但 pack 仅覆盖入局年 960（`loadSeatContent(...,618)` → invalid；`createGameAsync({content:'auto'})` 默认入口得到 `content_unavailable:invalid`、规则未启用）；`entryOptions` 有 [618,960]。W9 未改 data；E4 代表席改用 `angkor@802`。建议 data/content 处理多入局年可加载性（W10 变体）或默认入口年对齐。
- 运行期（writers 并发压缩数据/共享库扩充时）曾观察到个别 20c 旧 6 席/大席包瞬时 invalid（`scanExtensionSeats valid 14/invalid 6`），随后恢复 20/20 valid；全量 --test-isolation=none 并行文件运行时数据侧 QA-18/19（lint/coverage QA 段）偶发瞬时 fail（数据/共享库落盘中），单独复跑 `content-w9-qa.test.mjs` 21/21 通过、数据稳定后全量复跑 306/306。W9 引擎未因此改动逻辑；数据/共享库最终状态由 data-dev/lead 终态为准。

## 4. 测试（实跑，Node v24.14.0）
- 引擎侧（W0–W9）：`core*`+`rules`+`w2`–`w6`+`w7-20c-engine`+`w8-20c-succession`+`w8-20c-aiworld`+`w8-real-samples`+`w9-fullrun`+`w9-perf` → **122 tests / 122 pass / 0 fail / 0 skip**（W0–W8 既有 101/101 不回归；W9 新增 21 项 = 19 fullrun + 2 perf）。
- W9 测试项：
  - `w9-fullrun.test.mjs`（19）：E0–E9 十席长跑（10 项，逐席断言/诊断/同 seed 双跑）；20c 长跑 4 项（german/japan/india/china-reform，逐席节点/事件/终态断言 + german/japan 同 seed 双跑）；south-africa 无 RDP（1999 auto failure ending + 2000 terminal + ending 存档/史评）+ 有 RDP（不触发）2 项；soviet-1985（1989–91 节点 + 1991 阈值事件 + thresholdEvidence + 2000 terminal）1 项；终年行为夹具 1 项；tokugawa→joseon 退席/继任 1 项。
  - `w9-perf.test.mjs`（2）：基准（tick 分位 + 单席长跑 + 10 席总耗时；宽松阈值）；存档压力（终态大小/序列化/反序列化/内存/world/往返一致/tickLog 增长）。数字用 `t.diagnostic` 记录。
- **全量** `v8/tests/**/*.test.mjs`（W9，数据终态，含 data-dev 的 QA-21）：**306 tests / 306 pass / 0 fail / 0 skip**（含 W9 引擎 21 项 + data 侧 W9 QA 21 项等；writers 并发压缩数据/共享库扩充过程中曾瞬时 fail data 侧 QA-18/19（content-w9-qa），单文件复跑 21/21 通过、数据稳定后全量 306/306 全绿；以 lead/data-dev 终态复跑为准）。
- 未改 W0–W8 断言；终年守卫是新增拒绝路径，不改变任何未终年/未 ending 行为。

## 5. 限制 / 未做
- 长跑是**单席玩家 + 同规则动作**（非多席世界联跑；AI 世界仅 perf 中 1 席 1 步计时）；不模拟 AI 间交互/网络迁移/120 席 AI（W4–W8 已有声明）。
- 自动失败只在 20c south-africa 无 RDP 路径真实触发验证（1999）；canonical 真实 5 个 failureConditions 席未纳入 E0–E9 长跑代表（其入口不误触发由 w8-real-samples 硬断言；长跑触发路径仅夹具 w7/w8/w9 已验证）。真实 20c 长跑中仅 south-africa 触发自动失败；其余 20c 席无 FC 或未触发（如实记录）。
- 性能/内存为单机单次测量（i7-11700K/32GB/Node 24.14.0，无绑核/无温控/无 GC 强制）；非 CI 稳定性/多机基准；tick 分位样本小（137/39）。未做长时（>分钟/小时）内存泄漏/压力循环；未做 120 席全 AI 世界性能。
- **未做 tickLog/log 截断/归档**（评估见 `W9-QA-PERF.md` §5；现状规模可控，不破坏语义）。
- 未做跨体制继任（W10 评估）、多年入口变体（W10）、20c 完整 AI/网络、失败校准/成功条件、共享库/词表扩展（其他 owner）；未改 data/canonical/ui/旧 v5/根 index/package.json。
- 不称完整游戏/交付/原型；W9 仅为 QA/长跑/性能/修复。
