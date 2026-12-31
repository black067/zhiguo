# W7 界面增量说明（v8.x · 20 世纪扩展 EXT20 入口/壳 · 主盘 canonical 100 席 · 20c 种子独立清单）

> 状态：**W7 工程批次的界面/构建增量**，不是完整游戏、不是可玩交付/原型。W0–W6 全部保留：真实入口（E0–E9 → 年段页/处境卡 → 进入）、壳、canonical 120 名录与 120 索引、W1 区域包、W2–W7 主盘席位包、真实 state 账目、受控推进、`#w3-policies` 可议政策采纳 + 在行条款撤销、`#w4-goals` 目标解释/偏离/改派、`#w4-legacy` 六维史评/退席/声明结局/继任换席、`#w5-aiworld` AI 世界试运行与本机存档、`#w5-events` 事件/节点真实交互、`#w6-failures` 失败/崩解条件只读。本批重点：**20 世纪扩展（EXT20 · 1914–2000）独立入口分区与独立清单**——入口新增 `#ext20-section`（标签“20 世纪（1914–2000）· 完整设计扩展包；主盘 1900 终年不动；1914/1945 为包内节点”），列 `EXT20_ENTRY_PERIODS`（19 个入口节点）与 **真实已落盘的 20c 种子席**（W7 目标 6 席）；点“进入此席（20 世纪扩展）”真实调用 `createGameAsync({seatId, entryYear, centuryExtension:true, content: <extension bundle>})` 并进入**同一壳/同一批真实 API**；壳/顶栏显示“20 世纪扩展 · EXT20 · 1914–2000”，不把 EXT20 当 B6/等级/进度；构建纳入主盘 **canonical 100 席（W2–W7，不含 20c）** + **20c 种子独立清单**（`build-info.json` 的 `ext20`、日志 `20c 扩展（独立清单，不混入主盘 100/120）：种子席 n/6`）；W2–W6 路径、主盘 120 名录与主盘终年 1900 不回归。**未写的 20c 席（W8 预留 14 席 + 种子中尚未落盘/未通过校验者）不列假卡、不提供假入口、不造假对象；不称 20 世纪/20c 完整。**
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W7-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / extension / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）、根 `package.json`、`v8/docs/W6-ui.md` 等历史快照。任务：`tree=tree-3a8c0ee07c97eaa3` / `task=w7-ui-20c`。

## 1. 打开与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS+CSS；含 canonical、W1 区包、已落盘且校验通过的 W2–W7 主盘席位包 bundle、**20c 种子 extension bundle（独立清单，构建期生成 `src/ui/ext20-packs.generated.js`）**、core / 规则层）。双击 `file://` 打开。 |
| `v8/dev.html` | 开发入口（`dist/styles.css` + 未压缩 `dist/dev.js`）。 |
| `v8/dist/build-info.json` | 构建信息。`seatPacks.present` 列主盘已纳入席位（W2–W7，canonical 100 口径 / SEATS 120；不含 20c）；`ext20` 为 20c 独立清单：`{ independent:true, seedExpected, planned, present[{file,seatId,seatName,entryYear,entryPeriod}], skipped[{file,seatId,reason}], entryPeriods[19], seatIds[6], nodeIds[3], nodeSpecs[3], eventIds[], generatedModule }`。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

构建分两套扫描，互不混入：
- **主盘**（W2–W7）：`v8/src/content/packs/seats/seat.*.js` → `validateSeatPack` 准入 → `buildSeatBundle` 展平内嵌 `src/ui/seat-packs.generated.js`；坏包/半成品跳过并记 `seatPacks.skipped`。canonical `SEATS`=120、`SEAT_PACK_FILES`=100 不变；W7 20 席落盘即自动纳入；多入局年席一包一年（pack `seat.entry_year` 为准）。
- **20c 扩展**：`v8/src/content/extension/20c/manifest.js`（`EXT20_META`/`EXT20_ENTRY_PERIODS`/`EXT20_SEATS`/`EXT20_SEAT_IDS`/`EXT20_NODE_IDS`/`EXT20_NODE_SPECS`/`EXT20_EVENT_IDS`）+ `v8/src/content/extension/20c/seats/seat.20c.*.js` → 优先 data 的 `loadExtensionSeatContent(seatId, entryYear)`（返回 `{ok,bundle,…}`；bundle 含 `extension:'20c'`、`extensionMeta`、`seat` 名称/`entryYear`/`entryPeriod` 副本）→ 校验/加载失败记 `ext20.skipped`（含原因）→ 通过者 JSON 内嵌 `src/ui/ext20-packs.generated.js` 的 `EXT20_PACK_BUNDLES`。loader 不可用时回退 `validateExtensionSeat/buildExtensionBundle` 或 `packs/seat-pack.js` 的 `validateSeatPack/buildSeatBundle`。`seat.id` 非 `seat.20c.` 前缀者不入 20c 清单。未落盘/未通过者不列假卡、不拖垮构建。

## 2. 20 世纪扩展独立入口分区（入口页 `#ext20-section`）

**位置**：`v8/src/ui/views/entry.js` 的 `renderEntry` 在 `return wrap` 前恒追加 `renderExt20Section({ui, rerender})`——根入口 `#/` 与任一主盘年段页 `#/e/E*` 都可见；20c **不是第 11 扇年代门**（`.doors .door[data-period^="E"]` 仍 10 扇、无 `X` 门；顶栏“全部 120 席 · 索引”仍是主盘 120 名录）。首屏 hero-note 说明“主盘终点 1900；20 世纪（1914–2000）在下方独立分区进入；EXT20 是扩展年代档，不是 B0–B5 之后的等级或‘下一关’”。

**分区结构**：
- `<section class="panel ext20-section" id="ext20-section" aria-label="20 世纪扩展">`；`h2.panel-title` = `20 世纪（1914–2000）· 完整设计扩展包`；`p.panel-sub` 以任务书标签 `EXT20_LABEL` 开头：`20 世纪（1914–2000）· 完整设计扩展包；主盘 1900 终年不动；1914/1945 为包内节点`，并写明“EXT20 是扩展年代档（1914–2000），不是 B0–B5 之后的等级或‘下一关’；20c 席与主盘同一壳、同一规则、同一批真实 API”；aside `EXT20`。
- **事实句** `.ext20-scope`：`20c 种子席：已落盘并纳入构建 n/6（规划 20 席；其余 14 席 W8 续写——未写的不列假卡、不提供假入口）。入口节点（EXT20_ENTRY_PERIODS）：19 个：1911（辛亥革命）（X1911） · 1914（一战爆发/七月危机）（X1914） · …`（n 与入口节点取自构建内嵌清单，不写死）。若 manifest 缺失则显示“入口节点清单 EXT20_ENTRY_PERIODS 尚未落盘”。
- `.ext20-where`：`EXT20_SHORT`（`20 世纪扩展 · EXT20 · 1914–2000`）标签 + “这一分区是独立清单（不计入主盘席位包与 canonical 100/120 计数）；进入后仍是同一局面/资料/政策/目标/史评/事件节点界面。”
- **入口节点**：`ext20-adapter.js` 的 `ext20EntryPeriods()` 由 manifest `EXT20_ENTRY_PERIODS` × `EXT20_SEATS` 归组：有已落盘席**或**有种子席（`status:'seed'`，即使尚未落盘）者 → `.ext20-period[data-period]` 展开（`h3.ext20-period-title` 标签 + `mono-id` 节点 id + note）：有已落盘席 → `.ext20-seat-grid` 卡片；无已落盘席 → `.ext20-empty` 事实句“此入口节点的 20c 种子席尚未落盘（种子 k 席待写/未通过构建校验）：不列假卡、不提供假入口；落盘后重建自动出现。”（**不写预留 14 席名字/卡**）。其余节点折叠进 `<details class="ext20-other-periods">`（summary `其余 20c 入口节点（EXT20_ENTRY_PERIODS，共 13 个；W8 续写/预留，不列可玩卡）`；`ul.ext20-other-list` 只列标签/id/规划预留席数，`data-ui-scan="skip"`）。19 个入口节点全部可见于分区文本；若 periods 空且 present 0 → 单一 `.ext20-empty`“20c 种子席与入口节点清单尚未落盘（0/6）…”。
- **20c 种子席卡**（`.ext20-seat-card[data-seat]`，**仅真实已落盘且通过构建校验的 bundle**）：名称（`h4.ext20-seat-name`，bundle/`EXT20_SEATS` 真实名，`data-ui-scan="skip"`）、入局年 `year-chip`、`EXT20` 徽标、`地区 · seatId`、摘要、`真实对象计数（extension bundle）：actors/relations/institutions/venues/traditions/currents/program/policyTemplates/goals/events/nodes/failureConditions…`（来自 bundle 真实数组/对象计数；`data-ui-scan="skip"`）、foot `1914–2000 · 同壳同规则` + 按钮 `.ext20-enter-btn[data-seat]`（文字 `进入此席（20 世纪扩展）`；点击时禁用并显示 `正在创建 20c 局…`）。
- **进入失败**：真实错误写入 `ui.ext20Error` → `.ext20-enter-error[role=status]`：`进入未成功：「<席名>」<code> · <reason>。未创建假局、未进入假席；…`（不替换当前会话、不造假局；`enterExt20Seat` 仅 `applyOnFail` 用于直接路由保障）。
- **区块 fine**：`20 世纪扩展是完整设计扩展包（EXT20 · 1914–2000）：W7 起接入 6 席种子；其余 14 席 W8 续写；不称 20c 完整。进入 20c 席调用内核 createGameAsync({seatId, entryYear, centuryExtension:true, content: extension bundle})（真实引擎 20c 支持；失败显示真实错误，不创建假局）。主盘入口/W1–W6 路径、主盘终年 1900 与 120 名录不回归；20c 不进 AI 世界/继任边（W8+）。`
- **无 20c 落盘时（缺口态）**：入口仍完整显示分区标签/事实句/19 个入口节点与 6 个种子期 `.ext20-empty` 事实句；`.ext20-seat-card`=0、`.ext20-enter-btn`=0、`#ext20-section button`=0；无假对象计数。落盘并重建后卡片/按钮自动出现（无需改代码）。

## 3. 进入流程（真实 `createGameAsync` · 扩展 bundle）

`src/ui/ext20-adapter.js`：`isExt20SeatId(id)`；`ext20PresentSeatIds()/ext20PresentCount()`；`getExt20Pack(seatId)` → `{seatId, seat, dossier, objects: bundle, bundle, extension:'20c'}`；`ext20SeatMeta(seatId)` → 视图用伪 seat（`isExt20:true, extension:'20c', entryYear, entryPeriod, bandId:'EXT20', zoneName/auditRegion/summary` 取 bundle/`EXT20_SEATS`/`model.zones`，`cardHasContent:false`）；`ext20EntryPeriods()`；`ext20StatusInfo()`；`isExt20Session(session, seat)`；`enterExt20Seat(seatId, opts)`。

`enterExt20Seat`：
1. 无真实 bundle → `{ok:false, code:'E_EXT20_NOT_LANDED', reason:'20c 种子席未落盘或未通过构建校验：不创建假局、不进入'}`（不调用内核、不建假局）。
2. `entryYear` 取 bundle seat 的 `entry_year/entryYear`（或 manifest meta）；缺失 → `E_EXT20_ENTRY_YEAR`。
3. 深拷贝 bundle → `createGameSafe({ seatId, entryYear, seed, centuryExtension:true, content, worldMode })`（`engine-adapter.js` 内部走真实 `createGameAsync`；`seed` 来自 `makeSeed()` 或 opts；`worldMode` 取当前选择/默认）。
4. 成功 session：`{seatId, entryYear, worldMode, seed, state, engineError:null, contentMode:'ext20-pack', extension:'20c', save:serializeState(state)}`；失败：`state:null, engineError:{code,reason}`（真实错误）；`opts.applyOnFail===true` 才替换当前会话并持久化（直接打开 `#/seat/seat.20c.…/overview` 时由 `ensureSessionFor` 传 `applyOnFail:true`，壳内显示 20c 版“内核尚未接入：20c 局未创建成功（不显示假局）”横幅）。
5. `session.js` 的 `persistSession` 复制字段新增 `extension`；刷新后 `getSessionFor(seatId)` 从本机会话存档恢复 20c 局（`extension/centuryExtension/entryPeriod/EXT20/终年 2000/年份/tickLog` 一致）。

**入口点击**：`ext20-enter-btn` 的 async onClick → `enterExt20Seat(st.id, {})` → 成功置 `location.hash = '#/seat/<seatId>/overview'` → `main.js` 路由到壳（`ensureSessionFor` 复用刚创建的会话）；失败 → `ui.ext20Error` + rerender 显示真实错误。

**真实引擎返回的 20c state**（由 engine-dev 落盘接口；UI 不做特判）：`extension:'20c'`、`centuryExtension:true`、`entryPeriod:'X1914'|'X1933'|'X1957'|'X1945'|'X1949'|'X1947'`、`entryPeriodIndex`、`bands` 含 `{id:'EXT20', startYear:1900, endYear:2000, periodYears:5, extension:true}`、`world.terminalYear:2000`、顶层 `terminalYear:2000`、`time.bandId:'EXT20'`、`state.seat`（name/areaId/subregionIds/entryYear/entryPeriod/bandId）、`state.meta.content`（有内容时同主盘：counts/objects）。`advanceYear/advancePeriod` 可推进到 2000（到 2000 → `status:'terminal'`、`ended.reason:'terminal_year'`）；`serializeGame/loadGame` 保留全部字段。

## 4. 壳/顶栏 EXT20 标识与 1900/2000 区分

- **顶栏**（`main.js` 的 `paintTopbar`）：`inShell && isExt20SeatId(route.seatId)` → `span.top-ext20-tag` = `20 世纪扩展 · EXT20 · 1914–2000`（title 说明主盘 1900 不动/1914、1945 为包内节点/不是 B6 或等级刻度）。主盘席不渲染该标签。
- **路由**（`main.js` 的 `render` shell 分支）：seat 先查 canonical `model.seatById`，否则 `isExt20SeatId(route.seatId)` → `ext20SeatMeta(route.seatId)`；loading 文案 20c 区分（“正在准备 20c 扩展席（createGameAsync · centuryExtension:true）…”）；`ensureSessionFor(seat)`（`enter-game.js`：seat.isExt20 → `enterExt20Seat(seat.id,{applyOnFail:true})`；主盘席走原 `enterSeat`）。
- **壳头**（`views/shell.js` 的 `renderShell`）：`ext20Mode = isExt20Session(session, seat)`；eyebrow 尾加 `· 20 世纪扩展（EXT20 · 1914–2000）`；badge-line 显示 `20 世纪扩展 · EXT20 · 1914–2000`（`.ext20-badge`，取代“W2 席位包已载入”徽标）；`h1.shell-title` 为该 20c 席名。
- **壳时钟** `.shell-clock`：`年代档（扩展）` → `EXT20 · 20 世纪（完整设计扩展包）` + `.dd-sub` ` · 1914–2000（包内节点；主盘终年 1900 不动）`；年份为公元纪年（如 `公元 1914 年`），由内核时钟给出；不使用“B6/等级/进度/排名”之类表述。
- **壳内横幅** `.ext20-banner`：`20 世纪扩展 · EXT20 · 1914–2000 · 20 世纪扩展独立清单（不计入主盘席位包与 canonical 100/120 计数）；同一壳、同一规则、同一批真实 API；终年 2000。主盘 1900 终年不动；1914/1945 为包内节点；EXT20 是扩展年代档，不是 B6，也不是等级或刻度。`
- **引擎未就绪横幅**（仅 20c 失败时）：`内核尚未接入：20c 局未创建成功（不显示假局）` + 真实 `code · reason` + “20c 席需要引擎 createGameAsync(centuryExtension:true) 与真实 extension bundle；未创建不补造数值。”
- **AI 世界页**：`view==='aiworld'` 且 `ext20Mode` → `notice('20c 的 AI 世界待 W8+', …)`，不渲染 AI 面板（20c 不进 AI 世界试运行；主盘 AI 世界不变）。W7 不做 20c AI 席/AI 事件/继任边。
- **局面页** `renderOverview`：`loadedPack = getSeatPackFor(...) || getExt20Pack(seat.id)`（20c 的 entry_card 身份字段用真实 extension bundle）；W3 政策/W4 目标与史评/W6 事件节点/失败条件/W1 规则面板全部原样复用（依赖 `state.meta.content` 与真实 state）；`#w2-content` 账目亦读真实 state 对象计数。
- **接入状态折叠块** `details.w0-status`：title `接入状态 · W0–W7`；brief 与“席位包（W2 试点 + … + W7 批次；主盘 canonical 100 口径）”行；新增 kv 行 `W7 20 世纪扩展（EXT20 · 1914–2000 · 独立清单）`：`20c 种子席 n/6 已落盘（规划 20 席；W8 续写其余 14 席）；入口节点 N 个（X…）；清单来源：extension/20c manifest（构建内嵌）/ manifest 未落盘（仅已落盘 20c 包按 entry_year 归组；未落盘不列假卡）；本席：20c 局（extension=20c · centuryExtension=true · entryPeriod=X… · 终年 2000；主盘 1900 终年不动）或 主盘席（非 20c 局；主盘终年 1900）；20c 不进 AI 世界/继任边（W8+）`。
- **页脚**（`main.js`）：W0–W7 批次说明（“20 世纪扩展（EXT20 · 1914–2000）独立入口”“20c 种子席（6/20）真实创建与同壳复用”“其余…20c 其余 14 席待 W8+ 填入…这不是完整游戏界面，也不是产品交付”）；meta 行含 `canonical：120 席（主盘 120 名录；已纳入主盘席位包 n 席）`、`主盘席位包（W2–W7 批次）：已纳入 n 席（canonical 100 口径，不含 20c）`、`20c 扩展（独立清单）：种子席 n/6（规划 20 席）`。
- **主盘席**：`ext20Mode=false`，无 `.top-ext20-tag`/`.ext20-badge`/`.ext20-banner`/`#ext20-section`；年代档仍 B0–B5、入口年段 E*、终年 1900；W1–W6 文案/面板未改路径（仅 W0–W6 标题改 W0–W7、批次标签补 W7）。

## 5. 20c 复用现有真实 API（W3 政策 / W4 目标·史评 / W5 在行条款 / W6 事件节点·失败条件）

20c 局创建成功后 `state.meta.content` 同主盘设置，所有面板**零特判**复用：
- `#w3-policies`：`listPolicyOptions(state)`（`listAvailablePolicyProposals`/`policyFeasibilityReport`/`evaluatePolicyFeasibility`）→ 可行项 `.policy-item[data-template][data-execution][data-delay-years]` + `.policy-adopt-btn` → `takePolicyAction`（`takePolicyProposal`）；结果 `.policy-result.is-ok`（`已采纳「…」→ 在行条款 clause.…` / `已经在行…`）。无可行项 → 事实句、无按钮。
- `#w5-inforce`：在行条款 `.clause-item[data-status="in_force"][data-clause]` + “撤销此条款…”确认块 → `revokePolicy`；已撤销/已到期事实折叠。
- `#w4-goals`：目标 `.goal-item`（解释 `.goal-interpret-btn` / 偏离 `.goal-deviate-btn` / 改派 `.goal-reassign-*`）→ `interpretGoal/deviateGoal/reassignGoal`；`#w4-legacy .history-dim` 六维史评（`evaluateHistory`）、退席、声明结局、继任候选（`listSuccessors`，真实引擎返回；20c 不进继任边，候选为空/无则事实句）。
- `#w5-events`（位于 `#w4-legacy` 内）：`listEventWindows/resolveEventWindow`（处置/忽略/默认演化）、`listNodes/advanceNodeStep`（步骤进度/选项/推进），真实结果（status/H 后果/effects/领域量前后/tickLog/errors）与持久化同 W6；无事件/节点 → `暂无事件窗口` / `暂无重要节点` 事实句、无按钮。
- `#w6-failures`：`listFailureConditions` 只读（有定义列出 met/wouldTrigger/阈值依据；无定义 `status=none` 事实句；无按钮、不造假）。
- `#w1-rules`：规则状态 + `advanceYear/advancePeriod`（到 2000 → `terminal`）；`#w2-content` 真实对象账目。
- **不做**：20c AI 世界（`#w5-aiworld` 20c 局显示待 W8+ 事实句）、20c 继任边/网络、20c 完整事件链/自动推进、其余 14 席。

## 6. 构建：主盘 100 + 20c 独立清单（不混入 100/120）

- `v8/tools/build.mjs` 新增常量 `ext20Root = v8/src/content/extension/20c`、`generatedExt20File = v8/src/ui/ext20-packs.generated.js`；新增 `generateExt20Module()`，在 `main()` 中紧随 `generateSeatPacksModule()` 调用（`const ext20Info = await generateExt20Module();`）。
- 生成 `ext20-packs.generated.js`（构建期重写，勿手改）导出：`EXT20_META`、`EXT20_ENTRY_PERIODS`、`EXT20_SEAT_IDS`（manifest 种子 6 ∪ 已落盘）、`EXT20_SEATS`（20 条元数据：6 种子 + 14 预留；`id/name/entryYear/entryPeriod/status/listGroup/region/areaId/summary`）、`EXT20_NODE_IDS`、`EXT20_NODE_SPECS`、`EXT20_EVENT_IDS`、`EXT20_SEED_EXPECTED`(6)、`EXT20_PLANNED`(20)、`EXT20_PACK_FILES_PRESENT`（实际落盘 seatId 列表）、`EXT20_PACK_FILES`、`EXT20_PACK_BUNDLES`（`{seatId: bundle}`，仅通过校验者）。
- `build-info.json`：`seatPacks` 标签更新为 W2–W7 / canonical 100 / 不含 20c；新增 `ext20` 段（见 §1）。日志：
  - `[v8:build] 席位包（W2–W7 主盘，canonical 100 口径 / SEATS 120）：已纳入 N 席…；未纳入 s 个文件（…不含 20c 扩展）`
  - `[v8:build] 20c 扩展（独立清单，不混入主盘 100/120）：种子席 n/6 已纳入（规划 20 席）；entry periods：X1911、X1914…；未纳入 s 个文件（入口显示“未落盘/未通过”事实句，不列假卡）`
  - `ext20.skipped` 逐条 `[v8:build] 注意：20c 包 <file> 未纳入（…原因）`（未通过校验/不可读/半成品时如实记录；不拖垮构建）。
- 主盘 canonical 100（W7 20 席 = silla、ryukyu、dzungar-kazakh、silk-road-oasis、gupta、vijayanagara、maratha、mysore、champa、spanish-philippines、benin、kanem-bornu、olmec、teotihuacan、mapuche、poland-lithuania、habsburg-austria、minoan-mycenaean、carthage、british-canada）；canonical 120 名录/13 区/9 大区/54 次区域/6 档/10 年段/14 网络/3 模式/78 覆盖格不动；20c 不进 `packs/manifest.js` 的 `SEAT_PACK_FILES`/canonical 100/120。
- 容错：manifest 缺失 → 空清单（入口事实句“入口节点清单尚未落盘”）；20c 目录/席位缺失 → 0/n；loader 未通过/异常 → skipped + 原因；坏 bundle 不内嵌。build 不因 20c 未落盘而失败；界面始终诚实（缺口态/落盘态自动切换）。

## 7. 样式（`v8/src/ui/styles.css`，W7 追加）

`.ext20-section`（accent 边框）、`.ext20-scope`、`.ext20-where`、`.ext20-periods`、`.ext20-period`、`.ext20-period-head`、`.ext20-period-title`、`.ext20-seat-grid`（`auto-fit minmax(280px,1fr)`）、`.ext20-seat-card`、`.ext20-seat-top`、`.ext20-seat-name`、`.ext20-seat-meta`、`.ext20-seat-summary`、`.ext20-seat-counts`、`.ext20-seat-foot`、`.ext20-empty`、`.ext20-enter-error`、`.ext20-banner`、`.top-ext20-tag`、`.ext20-badge`、`.ext20-other-periods`、`.ext20-other-list`。沿用既有 CSS 变量与移动端断点（`prefers-reduced-motion` 块保留在末尾之前）。

## 8. smoke W7 块（`v8/src/ui/smoke.mjs`，插在 W6 之后、`context.close()` 之前；`info.w7`）

- **构建**：`W7 构建：主盘 canonical 100 席纳入（W2 8 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20；不含 20c）`（`packSeatIds.length===100 && w7Present===20 && 无 seat.20c.`）；`W7 构建：20c 独立清单（EXT20）present 与生成模块一致、种子预期 6 / 规划 20、不混入主盘 100/120`（读 `dist/build-info.json` 的 `ext20` 与 `ext20-packs.generated.js` 双比对；`EXT20_SEAT_IDS` 6 种子；预留 14 席来自 `EXT20_SEATS` 中 `status!=='seed'` 者）。
- **入口**：分区标题/标签（`20 世纪（1914–2000）· 完整设计扩展包`、`主盘 1900 终年不动`、`1914/1945 为包内节点`、`EXT20 是扩展年代档（1914–2000），不是 B0–B5 之后的等级或“下一关”`、`独立清单`）；事实句 `已落盘并纳入构建 n/6`、`规划 20 席`、`其余 14 席 W8 续写`、`不称 20c 完整`；19 个入口节点（id + label 全部列出；6 种子周期 X1914/X1933/X1957/X1945/X1949/X1947）；种子席卡/按钮数 === 已落盘数、仅 `seat.20c.` 种子、预留 14 席无卡无按钮；卡显示 manifest 名称/入局年/EXT20/真实对象计数；E8 年段页：E 门 10、X 门 0、`全部 120 席` 在顶栏、20c 分区仍可见；`auditText('entry-w7-ext20')`、截图 `18-w7-entry-ext20.png`。
- **缺口态**（20c 落盘 0 时）：`.ext20-empty` ≥1 含 `尚未落盘`/`未通过构建校验`；无卡、无按钮、分区内无 button、预留 14 席 id 不出现在分区文本；`info.w7.ext20.gap` 记录；截图同 `18-w7-entry-ext20.png`（缺口态）。
- **每席 20c（仅已落盘 bundle，循环 `ext20BuildPresent`）**：
  1. 入口有真实 `.ext20-enter-btn[data-seat]`（`进入此席`）；
  2. 点击 → `.shell-head` + `#w3-policies`（+ `#w4-legacy`）出现；hash=`#/seat/<seatId>/overview`；`.engine-banner`=0；壳头含 `20 世纪扩展`/`EXT20`；
  3. `.top-ext20-tag` === `20 世纪扩展 · EXT20 · 1914–2000`；`.shell-head .ext20-badge`=1；壳头含同串；`.ext20-banner` 含 `终年 2000`/`主盘 1900 终年不动`/`不是 B6`/`不是等级或刻度`；
  4. 时钟：`EXT20 · 20 世纪（完整设计扩展包）`、`年代档（扩展）`、`1914–2000（包内节点；主盘终年 1900 不动）`、公元年与 state 年份一致；
  5. 读 localStorage `zhiguo.v8.w0.session.v1` → `save` → `state`：`extension==='20c'`、`centuryExtension===true`、`entryPeriod===X…`（按 manifest 期望）、`time.bandId==='EXT20'`、`terminalYear===2000`、`world.terminalYear===2000`、`meta.content` 存在、`seat.id===seatId`、会话 `extension==='20c'`、`contentMode==='ext20-pack'`、save 非空；
  6. 复用面板：`#w4-legacy .history-dim`=6、`#w4-goals .goal-item`≥1、`#w5-inforce` 存在、`#w5-events` 事件窗口/重要节点区存在、`#w6-failures` 只读且有事实句或项、无按钮/链接；
  7. 政策：`#w3-policies .policy-item` 可行项 → 点 `.policy-adopt-btn` → `.policy-result.is-ok` 含 `已采纳|已经在行` 与 `clause.`，`#w5-inforce .clause-item[data-status="in_force"]`≥1（无可行项 → 事实句 + 无按钮断言）；
  8. 推进一年：`#w1-rules` “推进一年” → `.advance-result` 含 `推进一年`、`新增 tickLog [1-9]… 条`，state 年份 +1、`tickLog` 长度增加、壳时钟同步、仍 `extension=20c`/`bandId=EXT20`；
  9. 事件：推进（最多 3 年；本席 manifest 有节点者最多 6 年）后若有待决窗口（`.event-item[data-status="pending"]:not(.node-item)`）→ 点首个 `.event-resolve-btn` → `.events-result.is-ok` 含 `已处置事件`/`status=resolved`/选项/`H 后果：h.K`/`tickLog 新增：event_resolved`；否则事实句 `暂无事件窗口|当前没有待决事件窗口` 且无 `.event-resolve-btn/.event-ignore-btn`；
  10. 节点：若有 `pending/active` `.node-item` → 逐步点 `.node-step-btn`（至多 10 步）→ 首步结果含节点/第 n 步或共 N 步/选项/`tickLog 新增：node_step`/`H 后果：|effects：|aftermath`；走完 `.nodes-done` 有 `status=(resolved|expired)` 与步数；否则事实句 `暂无重要节点|当前没有待触发` 且无 `.node-step-btn`；
  11. 首个 20c 席额外刷新断言：reload 后 `.top-ext20-tag`=1、`extension=20c`、`centuryExtension=true`、`entryPeriod` 同、年份与 `tickLog` 长度同刷新前、`bandId=EXT20`、时钟年份一致；
  12. 每席 `auditText('w7-ext20-<slug>-entered' / '-after')`；截图 `18b-w7-ext20-<slug>-overview.png`、`18c-w7-ext20-<slug>-after.png`；`info.w7.ext20.entered[]` 记 seatId/entryYear/entryPeriod/advCount/policy{options,picked,result,inforceAfter}/events/nodes/steps/state0/labels/panels。
- **主盘 1900 不回归**（`enterPackSeat('seat.east-asia-core.late-qing')`）：无 `.top-ext20-tag`/`.ext20-badge`/`.ext20-banner`/`#ext20-section`；壳时钟无 EXT20、无 `年代档（扩展）`、有 `年代档`；state：`extension!=='20c'`、`centuryExtension!==true`、`entryPeriod` 为 `E*`、`world.terminalYear===1900`、`terminalYear===1900`、`bandId!=='EXT20'`、`meta.content` 存在；`#w3-policies .policy-item`≥1、`#w4-legacy .history-dim`=6；`auditText('w7-main-1900')`；`info.w7.main1900` 记 UI/状态/SMOKE 值。
- W6 构建检查改 `packSeatIds.length >= 80 && w6Present===24`（W7 追加不回归）；W2 逐包卡循环随主盘席位数自动增长；W3–W6 断言全部保留。

@@SECTION8@@
