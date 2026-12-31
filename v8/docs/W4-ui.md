# W4 界面增量说明（v8.1 · 目标解释/偏离 · 六维史评/退席 · 继任/换席 · 36 席）

> 状态：**W4 工程批次的界面增量**，不是完整游戏、不是可玩交付/原型。W0–W3 全部保留：真实入口、壳、canonical 名录、W1 区域包、W2/W3/W4 席位包、真实 state 账目、受控推进、`#w3-policies` 可议政策采纳闭环。本批在已纳入 seat pack 的席位中接入 W3/W4 内核真实接口：**目标解释/偏离**、**六维史评 + 退席/声明结局**、**继任候选 + 真实换席**；并把 W3 政策闭环推进到“**可议 → 采纳 → 推进 → 该新条款自身执行记录**”的真实闭环。无内容/无可行项处保持诚实事实句或缺口占位，不摆灰按钮、不造假选项、不写推荐/最优/成功率。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W4-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）、根 `package.json`。任务：`tree=tree-9d0e6f78064ed47e` / `task=w4-ui`。

## 1. 打开与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS+CSS；含 canonical、W1 区包、已落盘且校验通过的席位包 bundle、core / 规则层 v4）。双击 `file://` 打开。 |
| `v8/dev.html` | 开发入口（`dist/styles.css` + 未压缩 `dist/dev.js`）。 |
| `v8/dist/build-info.json` | 构建信息；`seatPacks.present` 列出已纳入席位包（W2 8 + W3 12 + W4 16，以实际落盘且校验通过者为准），`seatPacks.skipped` 记未纳入原因（坏包/半成品不拖垮构建，界面显示缺口）。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

构建逻辑沿用 W2/W3、只改标签与构建信息：扫描 `v8/src/content/packs/seats/seat.*.js` → `validateSeatPack(pkg,{seatId,libTraditions,libFormation})` 准入 → `buildSeatBundle(...)` 生成展平 bundle 内嵌 `src/ui/seat-packs.generated.js` → 坏包/未落盘跳过并记 `skipped`。W4 新席**落盘即自动纳入**（界面/构建代码无需逐席改动）；多入局年席一包一年（以 pack 的 `seat.entry_year` 为准，其他入局年显示缺口，不造假）。

## 2. 可玩动作：W4 目标（`#w4-goals`）

入口：局面页、**执政盟约·议程**页（subnav）、**资料·目标卷**（同一组件 `renderW4GoalsPanel`）。
数据：`state.goalClusters` 的真实 claims（`statement / promise / genealogy / horizon / supporters / payers / opponents / criteria / tensions / reinterpretation_options / deviation_cost / evidence / addedYear / interpretations / deviations / revisions / lastCheck`）＋内核 `listGoalActions(state)`（可做性、判准计数、检验 details、动作可用性与真实原因）。

面板事实行：`内核 listGoalActions：可用 / 席位已结束（seat_ended）/ 不可用（原因）`；每个目标条目显示：
- 名称/表述（`data-ui-scan="skip"` 内容区）、test_state 徽标（`untested 未检验 / reinterpreted 已重释 / broken 已破约 / fulfilled 已兑现 / partially_fulfilled 部分兑现 / captured 被收编(captured)`，未知值原样显示）；
- 承诺、谱系/纲领、期限、支持者、承担者、反对者、判准（谁·标准）、判准计数（达/未达/未解析/已检验/共）、张力、可重释方向、偏离代价、最近检验（`lastCheck`；无则如实写“尚无检验记录”）、已做解释记录、已做偏离记录、改派记录、证据、入 state 年份。

**真实动作**（仅当 `listGoalActions` 返回该目标且动作 `available===true` 时出现；不可用只写原因，不摆按钮）：
- **公开解释**：输入 `reading`（必填）→ `interpretGoalAction(state,{goalId,reading})`；真实结果如 `已公开解释「…」：test_state → 已重释（reinterpreted）（该目标 interpretations 共 N 条）`；空 reading → 引擎真实拒绝 `E_GOAL_READING`，面板显示“未成功…state 未接受”。写入 `state`/`log` 后持久化；重释会改变后续检验口径（不是无代价重写）。
- **标记偏离**：输入 `reason`（必填）→ `deviateGoalAction(state,{goalId,reason})`；真实结果 `已标记偏离「…」：test_state → 已破约（broken）（deviations 共 N 条）`；展示内容给出的 `deviation_cost`（引擎不自动做数值结算；内容未给则明示不臆造）；已 broken 再点 → 引擎 `already_broken`，界面不再给偏离按钮并显示原因。
- 结束后（`state.ending.declared`）：引擎对动作返回 `seat_ended`，面板顶部给已结束说明，各动作位置显示“当前不能解释/偏离：席位已结束（seat_ended）…”，无按钮。
- 未接：公开改派（`reassignGoal`）、目标重选/主线选择（W5+）；面板注明。

## 3. 可玩动作：六维史评 · 退席/声明结局 · 继任/换席（`#w4-legacy`）

入口：局面页与独立 subnav 页 **史评·继任**（`#/seat/<seatId>/legacy`）；两者共用 `renderW4LegacyPanel`。事实行显示席位状态（`state.ending` 已声明/未声明 + 真实字段）、内核接口是否导出（`evaluateHistory / retireSeat / declareEnding / listSuccessorOptions / succeedTo(changeSeat)`）；无内容席位显示 W4 缺口占位，无假按钮。

### 3.1 六维史评（`evaluateHistory`，只读）
- 显示 `seatName / year / entryYear / yearsSinceEntry / worldMode / status`，以及六个维度（每维 `data-dim`，内容区 `data-ui-scan="skip"`）：
  1. **生产（production）**：领域量记录 `registers`、生产事实 `productionFacts`、关系 `relations`、可用性、`unknown`；
  2. **政策（policies）**：已采纳提案/在行条款/到期/撤销/提案记录计数、在行条款列表（无 execution 块者标注）、执行记录计数（目标/履行/未履行/走样/延迟/到期/拖欠/违约/后果）、谁得利/谁承担/未入账；
  3. **思潮（ideas）**：思想资源·传统、当下思潮·运动、回应计数、unknown；
  4. **目标（goals）**：claims 与 test_state、检验状态分布（已兑现/部分兑现/已破约/未检验/已重释/被收编）、失信承诺、未解析判准；
  5. **后果（consequences）**：记录数、H 后果 `text_concise`、unknown；
  6. **问责（accountability）**：谁承受/谁下令/谁执行/谁得利/谁承担/未入账、silences（恒 `unknown`，说明 state 不含 dossier 的 silences/recorded_by）、unknown。
- 缺失数据进 `unknown` 并如实列出；**不合成单一评分/单一结论/座次**，不把某一结局写成必然；`failureTriggers` 如实显示（W3/W4 不自动判定失败/崩解/被征服）。
- 未接：多视角史评文本、`silences/recorded_by` 进 state（W5+）。

### 3.2 退席 / 声明结局（`retireSeat` / `declareEnding`）
- 在席时提供两个按钮（都要**先确认**，确认块出现前不改 state）：
  - **主动退席…** → 确认块 → 调 `retireSeat(state,{})`（kind=retire、reason=active_retirement）；真实结果显示 `已主动退席（status=retired）…`；`state.ending` 写入、持久化；按钮消失，改显 `本席已结束：…` 事实句。
  - **按已有事实声明其他结局…** → 确认块含种类下拉（`retire / failure / collapse / conquest / terminal / other`，与内核 `ENDING_KINDS` 对应）与理由输入（非 retire 必填）→ `declareEnding(state,{kind,reason})`；空理由被引擎真实拒绝 `E_ENDING_REASON` 并显示；成功显示 `已声明结局（status=declared）：kind=…`。界面注明：内核不自动判定，由调用方按已有事实显式声明，不提供统一胜负。
- 结束后：不再提供退席/声明按钮；目标动作/政策采纳不可用（引擎返回 `seat_ended`，见 §2/§4）；世界时钟仍可推进。
- 未接：失败/崩解自动判定与触发条件、终局流程（W5+）。

### 3.3 继任 / 换席（`listSuccessorOptions` / `succeedTo`）
- 调用 `listSuccessorOptions(state)`（canonical `SUCCESSOR_EDGES` 工作图谱 480 条 / 每席若干条 / `status w1_working`），显示**全部**候选；事实句：`可用 · 返回 N 条候选（可选 M 条）` / `不可用（原因）` / 无候选给事实。
- 每条候选 `data-to / data-selectable / data-to-type`，显示：toName + toId、目标类型（席位 / AI·世界体系实体）、继任边 id/标签/edgeKind、边年（格式化为公元/公元前）、时机（未来/当期/已过期 · 距当前年 · 边年/当前年）、确定性 `certainty`、证据状态 `evidenceStatus`、边状态 `status`、条件、证据、争议、权重、说明、是否需目标内容（`requiresContent`）及本构建是否已纳入目标包。
- **只有当** `selectableNow===true` **且** 目标席内容包已纳入当前构建且与其某个允许入局年匹配时，才显示“**继任到此席**”按钮（`data-to / data-edge / data-entry-year`）→ 调 `succeedTo(state,{toId,edgeId,entryYear,content})`（content 来自内嵌 seat bundle 的深拷贝；`changeSeat` 为等价别名）。不可用候选**没有按钮**，只显示真实原因：`seat_not_ended`（尚未结束）、`edge_year_in_future`（边年未到）、`target_ai_entity_not_playable_w3`（AI/世界体系实体）、`target_content_missing`（目标内容未纳入本构建）、`target_seat_not_in_canonical` 等。
- 成功时：新 state 取代当前局（`setSession` 到目标席 + 持久化），跳到目标席的 `史评·继任` 页，显示 `已继任：从「…」换席到 <目标>（…）· 继任边「…」；新席从入局年 … 开新局（世界参数 seed/worldMode 延续；不继承旧席资源、不读档回溯；世界级 AI / 他席 / 网络状态本批未迁移）`。新 state 的 `meta.continuation` 记录 `fromSeatId/fromYear/edgeId/toSeatId/entryYear/worldContinues:true/inheritsResources:false`（smoke 从本地存档解析验证）。
- 界面明确注明：canonical 继任图谱是 W1 工作图谱，**不是唯一正史**，不写成必然；AI 目标只列事实与原因。

## 4. W3 政策闭环保留与强化（`#w3-policies`）

- 只列 `policyFeasibilityReport` / `listAvailablePolicyProposals` 判定 `ok:true` 且未在行的模板（回退 `evaluatePolicyFeasibility`）；不可行模板不列、无灰按钮；每条真实名称/领域/摘要/执行者/时延/条件/承担者/执行块提示；「采纳此政策」走 `takePolicyProposal`（回退 `proposePolicy→adoptPolicy`），真实显示 adopted / already_in_force / blocked / rejected / not_available 与原因；采纳后条款进在办、刷新持久化、推进后看 tickLog。无可行项/无内容/已结束均给事实句。
- W3 遗留限制在 W4 的改善：W4 新席（`shang-zhou`、`mali-songhai` 等）入口即有带 `execution` 的可行模板 → smoke 实际走通 **可议 → 采纳 → 推进 → 该政策自身 tickLog 执行记录**（实测 `policy.shangzhou.rites` → `clause.policy.shangzhou.rites fulfilled`）。若未来内容又无可执行模板，smoke 自动回退到诚实的 no-execution 分支（界面标注“模板未写 execution 执行块…”），不造假。
- 政策条目新增 `data-delay-years / data-duration-years`，smoke 按真实时延决定最多推进年数（≤15）。
- 撤销政策 `revokePolicy` 仍未接（W5+）；目标解释/偏离、史评、退席/继任已移到 W4 面板，不再写“未做”。

## 5. 构建 / 测试（实跑，最终数字见 §9）

- `node --check`：`src/ui` 新增/修改 `.js` 全部通过。
- `npm run v8:build`：exit 0；W1 区包 13/13；席位包以 `build-info.json` 的 `seatPacks.present` 为准（脚本会自动纳入 W4 落盘且通过 `validateSeatPack` 的包；写入中的半成品/未通过者进 `skipped`，界面显示缺口，不拖垮构建）。
- `node v8/src/ui/smoke.mjs`：W1（75 项）与 W2/W3 全部断言保留通过；新增 W4 断言（见 §6）；console error=0、pageerror=0、warning=0、界面禁词=0。

## 6. smoke 新增断言（W4）

- **构建**：`packSeatIds.length===36` 且 W4 16 席全部在列（`W4 构建：36 席全部纳入`）；缺失名单写进 detail。
- **目标（joseon，`goal.joseon.order`）**：
  - 显示真实目标与“支持者/反对者/判准/最近检验/test_state”；`listGoalActions` 可用时解释/偏离按钮真实存在；
  - 空 `reading` → 引擎真实拒绝 `E_GOAL_READING`（`.goal-result.is-error`）；
  - 填 reading → `已公开解释…test_state → 已重释（reinterpreted）`；`data-test-state=reinterpreted` 且条目含重释记录；
  - 填 reason → `已标记偏离…test_state → 已破约（broken）`；`data-test-state=broken`、偏离按钮消失、显示 `already_broken`；
  - 刷新后 `broken` 与重释/偏离记录从本地存档恢复；
  - 资料·目标卷显示同一真实面板；执政盟约·议程页显示真实目标与动作状态。
- **史评（tokugawa）**：`#w4-legacy .history-dim` 六维（production/policies/ideas/goals/consequences/accountability）全部显示；含“检验状态分布”“执行记录计数”“谁承受”等事实且文本无总分式读数；禁词审计 0。
- **退席（tokugawa）**：点“主动退席…”先出现确认块（未结束）；确认后 `retireSeat` 真实结果 `已主动退席…kind=retire…active_retirement`；结束后显示 `已结束` 事实句、退席/声明按钮消失；目标动作无按钮且文本含 `seat_ended`；政策面板无可用采纳按钮并给已结束/无可行事实。
- **继任候选与真实换席（tokugawa → joseon@1607）**：
  - 退席前：显示 4 条候选，含确定性/证据状态/条件/时机；无任何“继任到此席”按钮；joseon 候选文本含 `本席尚未结束` 与 `尚未到达`；
  - 退席后推进到 1607：joseon 候选 `data-selectable="1"` 且出现“继任到此席”按钮（`data-entry-year=1392`）；AI 候选只列事实与原因、无按钮；
  - 点击 → `succeedTo` 成功：hash 切到 `seat.northeast-asia.joseon`，显示 `已继任…joseon…1392`；壳头标题“朝鲜王朝”，钟表 1392，`.shell-head` 含“W2 席位包已载入”，史评 goals 维含 `goal.joseon.order`；新席候选为新 state 的（含明清@1637，不含 joseon 自己）；
  - 本地存档解析：`seatId=joseon`、`entryYear=1392`、`save` 存在；`save.state.meta.continuation` = `{fromSeatId: tokugawa, toSeatId: joseon, edgeId: SUC-0042, worldContinues:true, inheritsResources:false}`。
- **声明结局（继任后的 joseon）**：种类选 `other`、理由留空 → 引擎真实拒绝 `E_ENDING_REASON`；填理由 → `已声明结局（status=declared）…kind=other…`，显示已结束，目标动作按钮为 0。
- **缺口（无包席 venice）**：`#w4-goals` / `#w4-legacy` 均显示 `W4 缺口`，两面板按钮数 0；禁词审计 0。
- **W3 闭环**：`W3 政策：推进后真实 tickLog 出现新采纳条款的执行记录` 通过——当前构建 `shang-zhou` 采纳 `policy.shangzhou.rites`（`hasExecution=true`）→ 推进 1 年 → tickLog `clause.policy.shangzhou.rites fulfilled`。

## 7. 实测（2026-12-31 12:27–12:28 最终构建，36 席包；最终数字见 §9）

- **目标**：joseon `goal.joseon.order`：`untested` → 解释后 `reinterpreted`（`interpretations` 1 条）→ 偏离后 `broken`（`deviations` 1 条，偏离按钮消失，`already_broken`）；刷新恢复；空 reading 被拒（`E_GOAL_READING`）。结果文案带内容给出的偏离代价（联盟离心/思潮正当性受损/说明；引擎不做数值结算）。
- **史评**：tokugawa `evaluateHistory` 六维均 `available=true`（production：领域量 2、生产事实、关系；policies：在行 1、执行计数；ideas：传统/思潮/回应；goals：1 claim untested；consequences：3；accountability：谁承受/谁下令/谁执行/谁得利/谁承担/未入账，silences unknown）。
- **退席**：tokugawa 1603 `retireSeat` → `ending={declared:true,kind:'retire',year:1603,reason:'active_retirement',title:'主动退席',declaredBy:'player'}`；目标/政策按钮失效（seat_ended）。
- **继任**：tokugawa 4 条候选（大越@1400、明治日本@1868、AI 对马—博多—宁波商人@1500、朝鲜王朝@1607）；退席后推进 4 年至 1607 → 朝鲜王朝@1607 候选可选（目标包已纳入，`entryYear=1392`）→ `succeedTo` 成功：新 state 朝鲜王朝 1392、自身内容、`meta.continuation` 记录齐全（from=tokugawa / to=joseon / edgeId=SUC-0042 / worldContinues=true / inheritsResources=false）；新席候选为新 state 的（含明清@1637，不含 joseon 自己）；AI 候选仍不可入（无按钮、原因 target_ai_entity_not_playable_w3）。
- **声明结局**：新 joseon 席 `declareEnding({kind:'other',reason})`：空理由 `E_ENDING_REASON`，填理由 `status=declared`、`kind=other`、标题“其他结局”；结束后无动作按钮。
- **W3 政策**（真实闭环）：smoke 在 `late-qing`（1861）选 `policy.lateqing.self-strengthening`（入口可行、`hasExecution=true`、delay 0、duration 15）→ 采纳 `clause.policy.lateqing.self-strengthening` → 推进 1 年（1862）tickLog 的“执行阶段记录”真实出现 `clause.policy.lateqing.self-strengthening distorted`（走样，不是“成功”；同记录 `clause.lateqing.lijin-customs distorted`、`obligation.lateqing.indemnity distorted`）。较早 24 席中间构建曾选到 `shang-zhou` → `clause.policy.shangzhou.rites fulfilled`。

## 8. 文件地图（本批新增/改动）

| 文件 | 说明 |
| --- | --- |
| `src/ui/goal-adapter.js` | 新增：`listGoalActionsSafe` / `rawGoalEntries` / `interpretGoalSafe` / `deviateGoalSafe` / `nameOf` / `namesOf` / `testStateLabel` / `goalReasonText` / `goalResultText` / `deviationCostText` / `goalActionApiInfo`。 |
| `src/ui/goal-views.js` | 新增：`renderW4GoalsPanel`（目标事实 + 输入 reading/reason + 真实解释/偏离按钮 + 结果 + 不可用原因）。 |
| `src/ui/legacy-adapter.js` | 新增：`historySnapshot` / `retireSeatSafe` / `declareEndingSafe` / `listSuccessorsSafe` / `targetContentFor` / `succeedToSafe` / `endingFacts` / `endingKindLabel` / `endingKindOptions` / `endingReasonText` / `endingResultText` / `successorReasonText` / `successionResultText` / `certaintyLabel` / `evidenceStatusLabel` / `timingLabel` / `legacyApiInfo`。 |
| `src/ui/legacy-views.js` | 新增：`renderW4LegacyPanel`（六维史评 + 退席/声明结局确认与结果 + 继任候选/真实换席）与 `renderW4LegacyView`（独立史评·继任页）。 |
| `src/ui/views/shell.js` | 局面页加 `#w4-goals` / `#w4-legacy` 与 quick-links（目标动作、史评·继任）；subnav 加“史评·继任”（`view==='legacy'`）；执政盟约页、资料·目标卷、局面页共用 W4 目标面板；状态折叠块改为 W0–W4，新增 W4 目标动作 / 史评·退席·继任事实行；席位包标签含 W4 批次。 |
| `src/ui/main.js` | 页脚 W0–W4 说明、席位包计数（W2 试点 + W3 批次 + W4 批次）、title `legacy` → 史评·继任、错误页文案。 |
| `src/ui/seat-adapter.js` | `seatPackStatusText()` 文案改为“席位包（W2 试点 + W3 批次 + W4 批次）”。 |
| `src/ui/state-views.js` | 修复 `stateGoalsBlock` 的 `objectListEx is not defined`（→ `objectList`，此前资料·目标卷在真实内容下会渲染出错）；`claimLine` 现显示字符串 `test_state`；目标卷 aside 指向 W4 面板。 |
| `src/ui/policy-views.js` | 底部说明更新（撤销未接；目标/史评/退席/继任见 W4 面板）；缺口文案改“已纳入的席位包”；政策条目加 `data-delay-years/data-duration-years`。 |
| `src/ui/styles.css` | 新增 W4 面板/目标卡/字段网格/动作行/输入框/结果条/确认块/候选卡/六维史评网格样式（含 760px 响应式）。 |
| `src/ui/smoke.mjs` | 新增 W4 断言块（§6，33 项）；W3 块按 `data-delay-years` 动态决定推进年数；修正 W0–W4 状态文案匹配；修正 `.card-view .badge-line` strict-mode 冲突（late-qing 现为已纳入席位包 → 卡上出现第二个 `.badge-line.seat-pack-badges`，取 `.first()`）。 |
| `tools/build.mjs` | 席位包日志/构建信息标签改 W2/W3/W4（`seatPacks.batches`、`seatPacks.w4` 增量字段；`present/skipped/w2` 保留）；缺口提示改 W2/W3/W4。 |
| `docs/W4-ui.md` | 本文件。 |

## 9. 最终构建与 smoke（2026-12-31 12:27–12:28 本机；36 席包终态）

- **最终构建**（`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、0 warnings；canonical 120 席 / 13 操作区 / 9 审核大区 / 54 次区域 / 6 年代档 / 10 入局年段 / 14 网络 / 3 世界模式 / 78 覆盖格；W1 区域包 13/13；**席位包纳入 36 席、`skipped=0`、未纳入 0 个文件**（W2 8 + W3 12 + W4 16）；`dist/index.html` **7563.3 KB**（单文件离线）、`dist/dev.js` 8142.3 KB、`dist/styles.css` 43.8 KB。
- **36 席清单**（`build-info.seatPacks.present` 同）：`inca`、`aboriginal-australia`、`late-qing`、`ming-qing`、`qin-han`、`shang-zhou`、`tang-song`、`byzantium`、`dutch-republic`、`england-britain`、`france`、`greek-poleis`、`prussia-germany`、`rome`、`russia`、`ganden-phodrang`、`mongol-empire`、`aztec`、`maya-classic`、`haitian-revolution`、`iroquois`、`joseon`、`meiji`、`tokugawa`、`yamato-ritsuryo-heian`、`tonga`、`mughal`、`malacca`、`asante`、`mali-songhai`、`zulu`、`ancient-egypt`、`mesopotamia`、`ottoman`、`safavid-qajar`、`umayyad-abbasid`。
- **`node v8/src/ui/smoke.mjs`：197/197 断言通过；console error = 0；pageerror = 0；console warning = 0；界面禁词 = 0**（W1 75 项、W2、W3 全部保留通过；W4 新增 33 项命名断言；W2 逐包卡检查随 36 包覆盖 35 席）。
- 构建过程留档：W4 writers 陆续落盘期间（24→28→32→35→36 席）多次重建均 exit 0、坏/半成品包（如 `safavid-qajar` 写入中）被跳过并记 `skipped`、界面显示缺口不拖垮构建；写完后重建为 **36/36 纳入、`skipped=0`**。`safavid-qajar` 写入中一度截断（12:22–12:26），最终 12:27 完整落盘（371 KB）后通过 `validateSeatPack`。
- **W3 政策入口盘点（Node 侧只读扫描，36 席全 `validateSeatPack ok`；与浏览器一致）**：21 席入口有可行政策；其中 **18 席的可行模板带 execution**（W4 16 席全部至少有 1 个入口可行且带 execution 的模板）；3 席仅无 execution 可行模板：`dutch-republic`（2 个，无 execution）、`joseon`、`tokugawa`。其余 15 席入口 0 可提（如 qin-han 的 junxian/bianhu 已在行、meiji 等 0 可提）→ 事实句 + 真实在行条款。清单：late-qing `policy.lateqing.self-strengthening`[exec d=0]、shang-zhou `policy.shangzhou.rites`[exec d=0]、byzantium `policy.byzantium.church_privileges`[exec d=1]、england-britain `policy.england.domesday`[exec d=2]、france `policy.france.capetian_consolidation`[exec d=1]、greek-poleis `policy.greek.apoikia_foundation`[exec d=1]、rome `policy.rome.nexum_relief`[exec d=1]、russia `policy.rus.varyag_route`[exec d=1]、ganden-phodrang `policy.ganden.endowment`[exec d=0]、maya-classic `policy.maya.royal_tribute`[exec d=0]、haitian-revolution `policy.haiti.uprising`[exec d=0]、yamato-ritsuryo-heian `policy.yamato.buddhism`[exec d=0]、malacca `policy.malacca.shahbandar_harbour_dues`[exec d=1]、mali-songhai `policy.mali.caravan_protect`[exec d=1]、zulu `policy.zulu.regiment_reform`[exec d=0]、ancient-egypt `policy.egypt.basin_corvee_campaign`[exec d=1]、mesopotamia `policy.mesopotamia.canal_corvee`[exec d=1]、safavid-qajar `policy.safavid.qizilbash_land`[exec d=1]。
- **最终 smoke 的 W3 闭环**：选 `late-qing`（1861）→ `policy.lateqing.self-strengthening` → 采纳 → 推进 1 年（1862）→ tickLog `clause.policy.lateqing.self-strengthening distorted`（带 execution 的强断言通过）。
- **最终 smoke 的 W4 结果**：目标（joseon）interpret→reinterpreted、deviate→broken、空 reading 被拒、刷新恢复；史评六维（tokugawa）；退席确认→retired；退席后推进 4 年至 1607 → joseon 候选可选 → `succeedTo` 成功切到朝鲜王朝 1392（`meta.continuation` 齐全）；`declareEnding` 空理由被拒、填理由 declared；venice 缺口无按钮。截图：`temp/v8-ui-dev/15-w4-goals-before.png`、`15b-w4-goals-after-interpret.png`、`15c-w4-goals-after-deviate.png`、`15d-w4-goals-page.png`、`15e-w4-legacy-before.png`、`15f-w4-legacy-after-retire.png`、`15g-w4-legacy-selectable.png`、`15h-w4-after-succession.png`、`15i-w4-declare-ending.png`、`15j-w4-gap-seat.png`；证据 JSON `temp/v8-ui-dev/smoke-result.json`（`info.w4` / `info.w3` / `checks`）。

## 10. 未做 / 限制（诚实清单）

- **未做**：AI 世界界面（W4 引擎已提供 `initializeWorld/runAiWorldStep/snapshotWorld`，W4 任务书允许 UI 不显示；本批不展示/不操作 AI 世界）、事件/年步短事件窗、完整六环玩法（落笔/观/结束本期/节点/安排单/回应/世界志）、公开改派 `reassignGoal` 与目标重选、撤销政策 `revokePolicy`、失败/崩解自动判定、继任后世界级 AI/网络/他席迁移、多视角史评文本、`silences/recorded_by` 进 state、20 世纪与剩余 84 席。
- **候选图谱**：`SUCCESSOR_EDGES` 是 W1 工作图谱（480 条、每席 4 条、`status w1_working`、证据/确定性/条件待核），界面明确标“非唯一正史”；只有满足引擎条件 + 目标内容包已纳入 + 入局年匹配才出现换席按钮。当前 36 席中真实可换席的示例：tokugawa→joseon@1607（推进 4 年）、meiji→prussia-germany@1871（推进 3 年）、prussia-germany→france@1870（若 france 包已落盘且已退席）、qin-han→tang-song@618（需推进 839 年，不作为冒烟路径）等；其余候选因未结束/边年未来/AI 目标/目标无内容只列事实与原因。
- **不是**：完整游戏、可玩交付、原型、校准后的历史模拟、AI 世界校准、来源核验完成。W4 只是同一完整游戏工程批次中的界面增量。
