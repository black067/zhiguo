# W5 界面增量说明（v8.2 · AI 世界试运行 v1 · 撤销政策 · 目标改派 · 事件/节点只读 · 56 席）

> 状态：**W5 工程批次的界面增量**，不是完整游戏、不是可玩交付/原型。W0–W4 全部保留：真实入口、壳、canonical 名录、W1 区域包、W2/W3/W4/W5 席位包、真实 state 账目、受控推进、`#w3-policies` 可议政策采纳 + 在行条款撤销、`#w4-goals` 目标解释/偏离/改派、`#w4-legacy` 六维史评/退席/声明结局/继任换席、`#w5-events` 事件/节点只读。本批重点：**AI 世界试运行 v1 面板**（真实 `initializeWorld` / `runAiWorldStep` / `snapshotWorld` + 已纳入构建的 seat 内容），并接 `revokePolicy` 真实撤销、`reassignGoal` 真实改派（改表述）、事件/节点只读事实。不造假 AI、不造假世界、不放假事件/假按钮、不写推荐/最优/成功率。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W5-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）、根 `package.json`。任务：`tree=tree-9dbab2e7f25c4415` / `task=w5-ui-ai-world`。

## 1. 打开与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS+CSS；含 canonical、W1 区包、已落盘且校验通过的席位包 bundle、core / 规则层 v5）。双击 `file://` 打开。 |
| `v8/dev.html` | 开发入口（`dist/styles.css` + 未压缩 `dist/dev.js`）。 |
| `v8/dist/build-info.json` | 构建信息；`seatPacks.present` 列出已纳入席位包（W2 8 + W3 12 + W4 16 + W5 20，以实际落盘且校验通过者为准），`seatPacks.skipped` 记未纳入原因（坏包/半成品不拖垮构建，界面显示缺口）。`seatPacks.batches/w2/w4/w5` 为批次标签与说明。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

构建逻辑沿用 W2–W4、只改标签/构建信息：扫描 `v8/src/content/packs/seats/seat.*.js` → `validateSeatPack(pkg,{seatId,libTraditions,libFormation})` 准入 → `buildSeatBundle(...)` 生成展平 bundle 内嵌 `src/ui/seat-packs.generated.js` → 坏包/未落盘跳过并记 `skipped`。W5 新席**落盘即自动纳入**（界面/构建代码无需逐席改动）；多入局年席一包一年（以 pack 的 `seat.entry_year` 为准，其他入局年显示缺口，不造假）。

## 2. 可玩动作（重点）：AI 世界试运行 v1（`#w5-aiworld`）

**入口**：局面页 quick-link「AI 世界试运行 →」；subnav 新增「AI 世界」（`#/seat/<seatId>/aiworld`）；「看世界」页顶部同一面板；状态折叠块新增 `W5 AI 世界试运行` 事实行。编号 `#w5-aiworld`，标题「世界 · AI 试运行（W5 · 同规则、有内容 AI 政体）」。

**数据与接口**：只调用内核真实接口 `initializeWorld / runAiWorldStep / snapshotWorld`（以及 `aiDecide` 由引擎在 step 内调用）；AI 席内容来自构建内嵌的 `SEAT_PACK_BUNDLES`（`buildSeatContentBundle(seatId, packEntryYear)`，与 data `loadSeatContents` 同形状展平 bundle；浏览器无 node loader）。玩家 `state` 作为 `player` 传入 `world.player`（同一对象引用）；引擎保证 `runAiWorldStep` 只推进 AI 政体、`playerTouched:false`，界面也不写玩家存档。

**可作 AI 的席位**：`aiSeatCandidates(playerSeatId)` = 已纳入当前构建的 seat pack 且 `seatId !== 玩家席`；**无内容席不在可选列**（引擎若遇到无内容会标 `no_content` + `reason` 且不运行；UI 对 `no_content` 项只显示事实，不造假档案）。偏好顺序以带入口 `execution` 可行模板的席为先（`late-qing`、`shang-zhou`、`england-britain`、`byzantium`、`france`、`greek-poleis`、`russia`、`rome`、`ganden-phodrang`、`ancient-egypt`、`mesopotamia`、`safavid-qajar`、`malacca`、`mali-songhai`、`zulu`、`haitian-revolution`、`maya-classic`、`yamato-ritsuryo-heian`… 其余按 pack 顺序）。默认**自动挑 3 席**；`<details>` 中可勾选更换（列出全部可作 AI 的已落盘席，不含玩家席；统计“已勾选 N 席”）；空则回退自动 3 席。

**显式范围标注**（面板必显，`.aiworld-scope-note`）：`W5 AI 世界试运行：仅 N 个有内容 AI 政体，不是 120 席完整世界。`（N = 初始化后 `active` AI 数；未初始化时为选中数）。事实行还显示接口可用性、启发式版本（`AI_HEURISTIC_VERSION`）、玩家席与当前年、“玩家席不作 AI；AI 步只推进 AI 政体（引擎 playerTouched=false），不改玩家 state、不重写玩家存档”。

**动作（真实）**：
- **初始化 AI 试运行世界**（`.aiworld-init-btn`）：`await ensureCanonical()` → `initializeWorld({player, ai:[{seatId, entryYear, content}], seed, worldMode})`；成功则 `ui.aiWorld = {world, seatId, picked}` 并重渲染；失败显示 `.aiworld-result.is-error`（真实 reason/code/message，不建假世界）。重复点击 = 重新初始化（丢弃旧内存世界）。
- **推进 AI 1 年** / **推进 AI 3 年**（`.aiworld-step-btn[data-years="1"|"3"]`）：`runAiWorldStep(world, {years})` → 结果写入 `world.lastStep`、各 `polity.aiLog/lastDecision`、`world.log`、`world.counters`；界面显示 `.aiworld-result.is-ok`（上次操作：每个 AI 的年份前移、决策短句、结果、在行条款；跳过项；`玩家 state 未被改动（playerTouched=false；玩家存档未重写）`）。失败显示真实错误、世界保持操作前状态。
- **重置试运行（丢弃内存世界）**（`.aiworld-reset-btn`）：清空 `ui.aiWorld`，回到未初始化事实句。

**实时展示（初始化后，来自 `snapshotWorld(world)` + `world.log`/`p.aiLog` 真实字段）**：
- 世界事实行：`worldId · seed · worldMode · heuristic · 计数器（AI 步 / AI 采纳政策 / 按兵不动 / 思潮回应 / 世界日志 / 跳过）`。
- 每个 AI 政体 `.aiworld-polity[data-seat][data-status]`：席位名+seatId、状态徽标（`AI 运行中（有内容）` / `no_content（原因）不运行`）、入局年；字段：当前年、最近推进到（lastStepYear）、在行条款（clausesInForce）、已采纳提案（adoptedProposals → clauseId/年）、规则计数（ruleCounters）、**朝向/取向**：目标取向（goalClaims：test_state + statement）、当下思潮（currents：local_name/status/latent/回应数）、领域量（registers 带单位实际值）、后果计数、aiLog 条数、规则启用。
- **最近决策**（`.aiworld-decision`）：`最近决策 · 年份 → 推进后年份`；采纳 → `采纳政策「真实模板名」· 模板 id · score · 结果 adopted · 在行条款 clause.…`；pass → `按兵不动（pass）：原因 → passReasonText（含原码，如 no_available_policy）`；思潮回应（如有）。明细：`分数组成：goal_alignment +0 · executors_present +1 · programme_tied +0 · burden_bearers −0.5 · distortion_flags −0.5`、`理由：goal_alignment:0、executors:2、…`；候选评分：`引擎给 N 个可行模板评分（score 降序，确定性 tie-break）：…；最低分阈值 minScore 0`；启发式版本。未推进时显示“尚未决策：点‘推进 AI 1 年’，引擎会先调 aiDecide…”（不虚构决策）。
- **aiLog 最近 3 条**（`<details>`，真实记录）；**最近一步** `world.lastStep`（atYear/processed/skipped/playerTouched）；**世界日志** `world.log` 最近 8 条（`world_initialized`、`ai_step`（年份前移/pass/决策数）、`ai_step_skipped`）。
- **持久化（诚实）**：试运行世界只保存在本页面内存（`ui.aiWorld`）；**刷新后不保留**，面板显示“尚未初始化 AI 试运行世界”事实句并可重新初始化；本批**未接** `serializeWorld/loadWorld` 的世界存读档持久化（引擎提供但界面未接），不冒充持久世界。若 `ui.aiWorld.world.player !== 当前 state`（继任换席等替换了玩家 state）→ 显示“试运行世界已过期，不继续用旧世界；请重新初始化”。
- **玩家 state 不被改动**：`runAiWorldStep` 返回 `playerTouched:false`；界面在 AI 步不调用 `persistSession`、不改 `session.state`；smoke 以“玩家时钟文本 + 本地存档串（`zhiguo.v8.w0.session.v1.save`）在初始化/1 年/3 年/刷新重初始化前后一致”验证。
- **未做**：AI 间外交/战争/网络传播/他席迁移、AI 目标解释/改派、120 席全 AI、世界存读档 UI、AI 已校准（W6+）。

## 3. 撤销政策（`#w5-inforce`，位于 `#w3-policies` 面板内）

- 事实行：`在行条款 N 条 · 已撤销 X 条 · 已到期 Y 条 · 内核 revokePolicy：已导出（可撤销在行条款）/未导出（只读，不提供撤销按钮）`。
- 在行条款列表（`state.policies.clauses` 中 `status==='in_force'`，`.clause-item[data-clause][data-status]`）：`clauseId`、徽标 `在行（in_force）`、是否带 execution 块；policyRef/templateRef、状态、采纳/颁布年、执行者、条款文本摘录、history 最近 2 条。
- **撤销动作**：仅当 `revokePolicy` 已导出且席位未结束时出现「撤销此条款…」（`.clause-revoke-btn[data-clause]`）；点击先展开确认块 `.revoke-confirm[data-clause]`（确认前不改 state），确认（`.revoke-confirm-yes`）→ `revokePolicy(state,{clauseId})` → 真实结果写入 `ui.lastRevokeResult` → `.revoke-result`（`.is-ok/.is-error`）：
  - 成功：`已撤销条款 <clauseId>（status=applied）：条款状态 → revoked，revokedYear 写入当前年，history 留一条 revoked 记录；不删除历史。该模板若再次满足可行性，会重新出现在“可议政策”。`
  - 失败：`撤销未成功（status=…）：<真实原因/代码>`（如 `E_HOOK_INVALID`）；条款状态未变。
  - 无论成败都 `serializeState`+`persistSession`；刷新后 revoked 状态保留。
- 已撤销 / 已到期条款（`<details class="clauses-inactive">` 事实列表）：clauseId · status · 撤销年/到期年 · history 最近事件。
- 结束后（`state.ending.declared`）：不给撤销按钮，显示“当前不能撤销：席位已结束（seat_ended）…”。`revokePolicy` 未导出：只读 + “内核未导出 revokePolicy…不造假撤销”。不提供“悄悄恢复/假撤销”；撤销后模板重新可议是引擎真实行为（可再次采纳）。
- smoke 实测：`late-qing`（1861）→ 采纳 `policy.lateqing.self-strengthening`（带 execution）→ 在行 2 条 → 对 `clause.policy.lateqing.self-strengthening` 点撤销 → 确认 → `applied`、条款离开在行并进入已撤销（revoked + 撤销年）→ 可议列表重新出现该模板 → 刷新后仍为已撤销。

## 4. 目标改派 / 改弦（`reassignGoal`，位于 `#w4-goals` 面板目标卡内）

- 仅当 `listGoalActions(...).actions.reassign.available === true`（即席位未结束）时出现「公开改派 · 输入新表述」+ 输入框（`.goal-reassign-input`）+ 按钮「公开改派（改表述）」（`.goal-reassign-btn`）；不可用显示真实原因（`seat_ended` 等），无按钮。
- 动作：`reassignGoal(state, {goalId, statement})` → 真实结果（`.goal-result.is-ok/.is-error`）：
  - 成功：`已公开改派「旧表述…」（status=reassigned）：目标表述已更新为「新表述」；留一条 revisions 记录（可被检验与史评看到），program_refs 链保持，test_state 不变（下一期检验按新表述复检）。`
  - 空表述 → 引擎真实拒绝（`invalid / E_GOAL_NO_CHANGE`）；失败不改 state。
  - 成功后目标卡 `data-test-state` 不变、目标条目显示新表述与「改派记录」（`before → after`）；持久化后刷新保留。
- 本批只开放“改表述（statement）”；判准/承诺/期限/谱系改派、目标重选/主线选择未接（W6+）；界面注明“公开改派，不是悄悄改口；留 revisions，可被检验与史评看到”。
- smoke 实测：joseon `goal.joseon.order`：`untested` → 解释 `reinterpreted` → 改派（新表述生效、revisions 1 条、test_state 仍 `reinterpreted`）→ 偏离 `broken` → 刷新后重释/改派/偏离记录全部恢复。

## 5. 事件窗口 / 重要节点（`#w5-events`，只读事实）

- 位置：史评·继任面板（`#w4-legacy`）末尾；`renderEventsPanel(state)` 调内核 `listEventWindows(state,{status:'all'})` 与 `listNodes(state,{status:'all'})`（W5 引擎 v1，已落盘）。
- 事实行：`内核 listEventWindows：N 个窗口 · listNodes：M 个节点`（API 未导出/不可用时如实写原因）。
- **当前真实数据（56 席）**：带 `events` 的席为 **angkor（吴哥）** 与 **yuan（元）**（各 1 个 `eventDef`）；其余席无 `events/nodes`；**当前无 `nodes`**。入口时两席 `windows=[]`（事件由 tick 触发，不预触发）→ 显示事实句“暂无事件窗口…引擎不造假事件”；**推进 1 年**后 tick 触发 pending 窗口 → 面板只读显示真实窗口（实测 angkor：`devarāja 祭仪与水利劳役征调`，待决 pending，触发年 803 → 到期年 804（余 1 年），严重度 minor、可忽略、两个可用选项、默认演化结果取 `defaultOutcome.H.text_concise`）。`nodes=[]` 的席显示“暂无重要节点…”。不放假事件、不摆假按钮（`#w5-events` 内无 `button`/`a`）。
- 若未来 pack 带 nodes（`objects.nodes` → engine `nodeDefs`），无需改代码：节点显示 name/summary/状态/触发年-到期年/步骤（第 i 步/共 n 步）/当前步骤 prompt/选项（附真实 reasons）。事件窗口显示 name/summary/状态/触发年-到期年（余年）/严重度/可忽略/defaultOutcome/选项（available=false 时附真实 reasons）/precursor。
- **未接**：`resolveEventWindow` / `advanceNodeStep` 动作按钮（W5 只读展示；完整事件 UI 与真实内容待 W6+；当前无真实事件内容，不造假）。
- smoke 断言：`#w5-events` 存在、含事件窗口/节点事实、当前为事实句（无真实内容）或真实条目、按钮数 0、禁词 0。

## 6. W1–W4 保留与强化

- `#w3-policies`：可议政策仅列可行模板、真实 `takePolicyProposal`（或 `proposePolicy→adoptPolicy`）；新增在行条款/撤销（§3）；W3 的“可议→采纳→推进→新条款自身 tickLog 执行记录”强断言仍在（当前构建 `late-qing`：`policy.lateqing.self-strengthening` → 1862 tickLog `clause.policy.lateqing.self-strengthening distorted`）。
- `#w4-goals`：目标事实 + 解释/偏离/改派（W5 增）；`#w4-legacy`：六维史评、退席/声明结局（确认）、继任候选/真实换席、事件/节点只读（W5 增）；`#w4-goals/#w4-legacy` 在无包席仍给 W4 缺口、无假按钮。
- 状态折叠块改为 `接入状态 · W0–W5`，新增 `W5 AI 世界试运行` / `W5 撤销 · 改派 · 事件/节点` 事实行；页脚 W0–W5、席位包批次（W2 试点 + W3 批次 + W4 批次 + W5 批次）、缺口标注 W2/W3/W4/W5。
- subnav：六环全谱 / 看世界 / **AI 世界** / 执政盟约·议程 / 史评·继任 + 退出此席；局面 quick-links 增「AI 世界试运行」。标题 `#/seat/<id>/aiworld` → `AI 世界试运行 — 执国`。

## 7. smoke 新增断言（W5）

- **构建**：`packSeatIds.length===56` 且 W5 20 席全部在列（`W5 构建：56 席全部纳入（W2 8 + W3 12 + W4 16 + W5 20）`）；W4 的 36 席检查改为“W2–W4 36 席均在列（`>=36` 且 W4 16/16，W5 追加不回归）”。W5 块共 30 项命名断言（撤销 8、事件/节点 3（含 angkor 推进后真实 pending 窗口只读显示）、AI 世界 15、其余为可达/存读/范围标注/重初始化等）；总量 270 项（含 W1–W4 既有与 W2 逐包 55 项）。
- **目标改派**（在 W4 目标流程内）：`reassignGoal` 已导出 → 改表述 → `.goal-result.is-ok` 含 `已公开改派`+`reassigned`+`revisions 记录`；目标条目含新表述 + `改派记录`；`data-test-state` 保持 `reinterpreted`；后续偏离 → `broken`；刷新后重释/改派/偏离记录全部恢复。
- **撤销政策**（late-qing）：在行条款 ≥1 且每条有撤销按钮 → 先采纳带 execution 模板（在行 +1）→ 点撤销出现确认块（无结果/未改）→ 确认 → `.revoke-result.is-ok` 含 `已撤销条款`+`applied`+`revoked`+clauseId → 条款离开在行、进入已撤销事实（revoked + 撤销年）→ 该模板重新出现在可议列表 → 刷新后仍为已撤销。
- **事件/节点**（late-qing 无 events）：`#w5-events` 只读块存在，含事实行与“暂无事件窗口/暂无重要节点”事实句；无按钮；禁词审计。
- **事件（真实内容席 angkor）**：入口 `#w5-events .event-item` 0 个 + `暂无事件窗口` 事实句 + 无按钮 → 点“推进一年”→ `#w5-events .event-item[data-status="pending"]` ≥1，文本含 `devarāja|祭仪与水利劳役征调`、`待决（pending）`、`触发年 / 到期年`、`默认演化结果`、`选项（options`、`稻谷与劳役|村社自筹`，且 `#w5-events` 内按钮/链接数 0（只读）。
- **AI 世界**：入口（quick-link + subnav）可达；范围标注 `W5 AI 世界试运行：仅 3 个有内容 AI 政体，不是 120 席完整世界。`；可选 AI 复选框数 = 已落盘席 −1（排除玩家席，玩家席不在列表）；玩家席不作 AI 文案；初始化 → 3 个 `active` `.aiworld-polity`（不含玩家席）；显示目标取向/当下思潮/领域量/规则计数（初始全部为 0）/尚未决策；世界日志含 `world_initialized`；推进 AI 1 年 → `.aiworld-result.is-ok` 含 `推进 AI 1 年`+`处理 3 个政体`+`采纳政策`+`adopted`，决策行 ≥3，含 `最近决策`+`分数组成`+`理由：`+`score`，AI 年份前移（-1249 / 1067 / 331），在行条款含 `clause.policy.shangzhou.rites`、`clause.policy.england.domesday`，规则计数非零，领域量 3 项带单位非空，世界日志含 `ai_step`；推进 AI 3 年 → `按兵不动`+`no_available_policy`，年份 -1246/1070/334，`AI 步 6`+`按兵不动 3`；三处（init 后 / 1 年后 / 3 年后）玩家时钟与本地存档串一致、`playerTouched=false`；刷新后 → 回到“尚未初始化 AI 试运行世界”事实句（`.aiworld-polity` 0）+ `刷新后不保留`，再点初始化 → 3 个 active 且玩家存档仍一致；看世界页也带同一面板与范围标注。

## 8. 实测（2026-12-31 12:58 最终构建，56 席包终态；数字见 §9）

- **AI 世界**（玩家 `late-qing`）：自动 AI = 商周 `shang-zhou`、英格兰—不列颠 `england-britain`、拜占庭 `byzantium`（排除玩家）；可选复选框 55 席 = 56 包 −1。初始化后 3 个 active；`AI 步 0`、规则计数“全部为 0（尚未推进）”、`world_initialized`。
  - 推进 AI 1 年：商周 -1250→-1249 采纳 `policy.shangzhou.rites` → `clause.policy.shangzhou.rites`（score 0；`goal_alignment +0 · executors_present +1 · programme_tied +0 · burden_bearers −0.5 · distortion_flags −0.5`）；英格兰 1066→1067 采纳 `policy.england.domesday` → `clause.policy.england.domesday`；拜占庭 330→331 采纳 `policy.byzantium.church_privileges` → `clause.policy.byzantium.church_privileges`；计数器 `AI 步 3 · AI 采纳政策 3 · 按兵不动 0 · 世界日志 4`；领域量实际值（如 OZ-01 `oracle_bones=150600 片（甲骨，试点估算）`、`ritual_bronzes=80 件` 等）。玩家席仍 1861 公元、存档串不变、`playerTouched=false`。
  - 推进 AI 3 年：三个 AI 均 `按兵不动（pass）· no_available_policy`（采纳后再无可议政策）；年份 -1246 / 1070 / 334；计数器 `AI 步 6 · 按兵不动 3`；玩家仍未被改动。
  - 刷新：`#w5-aiworld` 回到“尚未初始化 AI 试运行世界”（事实句 + 初始化按钮，`刷新后不保留`）；重新初始化 → 3 active；玩家存档串仍一致。
  - 「看世界」页同一面板、范围标注明示。
- **撤销**：`late-qing` 在行 1 条 → 采纳 `policy.lateqing.self-strengthening`（在行 2 条）→ 撤销 `clause.policy.lateqing.self-strengthening` → `applied`、`revoked`、`revokedYear 1861`、history 记录；在行回到 1 条；已撤销列表含该条；可议政策重新出现 `policy.lateqing.self-strengthening`；刷新后仍为已撤销。
- **改派**：joseon `goal.joseon.order`：`untested` → 解释 `reinterpreted`（`interpretations` 1）→ 改派（新表述生效，`revisions` 1 条，`test_state` 仍 `reinterpreted`）→ 偏离 `broken`（`deviations` 1）；刷新后重释/改派/偏离记录全部恢复。
- **事件/节点**：late-qing → `listEventWindows` 0 窗口、`listNodes` 0 节点 → 事实句、`#w5-events` 按钮 0；**angkor** 入口 0 窗口 → 推进 1 年后 `listEventWindows` 1 个 pending 窗口 `devarāja 祭仪与水利劳役征调`（触发年 803→到期年 804，余 1 年，minor，可忽略，2 个可用选项）→ 只读显示（无 resolve 按钮）；`nodes` 当前 0。

## 9. 最终构建与 smoke（2026-12-31 12:59–13:00 本机；56 席包终态）

- **最终构建**（`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 审核大区 / 54 次区域 / 6 年代档 / 10 入局年段 / 14 网络 / 3 世界模式 / 78 覆盖格；W1 区域包 13/13；**席位包纳入 56 席、`skipped=0`、未纳入 0 个文件**（W2 8 + W3 12 + W4 16 + W5 20；全部通过 `validateSeatPack`）；`dist/index.html` **11831.6 KB**（单文件离线）、`dist/dev.js` 12596.0 KB、`dist/styles.css` 48.1 KB。
- **W5 新增 20 席**（均纳入、20/20）：`liangzhu-longshan`、`xiongnu-turks`、`northern-wei`、`tibet`、`yuan`、`harappa`、`vedic-states-maurya`、`chola`、`british-india`、`angkor`、`kush-aksum`、`ethiopia`、`great-zimbabwe`、`cape-colony`、`hawaii`、`iranian-empire`、`mamluk`、`iberia`、`maritime-srivijaya-majapahit`、`dutch-east-indies`。
- **`node v8/src/ui/smoke.mjs`：270/270 断言通过；console error = 0；pageerror = 0；console warning = 0；界面禁词 = 0**（W1 75 项、W2、W3、W4 全部保留通过；W5 新增 30 项命名断言；W2 逐包卡检查覆盖 55 席）。最终 smoke 在 12:59 构建上重跑（新增 angkor 真实事件只读断言后）：270/270、console/page/warning/禁词均 0。
- 构建过程留档：W5 writers 陆续落盘期间（38→41→44→47→50→52→54→55→56 席）多次重建均 exit 0；半成品/未通过校验的包（如 `iranian-empire`、`yuan`、`vedic-states-maurya` 写入中）被跳过并记 `skipped`、界面显示缺口，不拖垮构建；最后 `dutch-east-indies` 于 12:57:54 完整落盘（390 KB）后重建为 **56/56 纳入、`skipped=0`、w5 20/20**。`W5-CONTENT-REVIEW.md` 在 12:53 时仍标荷属东印度“待落盘/复核”，界面/构建不依赖该标记，只认实际文件与校验。
- **最终 smoke 关键结果**：W3 闭环 `late-qing`（1861，玩家侧新会话）→ `policy.lateqing.self-strengthening` → 采纳 → 推进 1 年（1862）→ tickLog `clause.policy.lateqing.self-strengthening distorted`；W4 36 席检查（改为 W2–W4 均在列）通过、W4 全部动作通过；W5 撤销/改派/事件只读/AI 世界全部通过（§8 数值与 56 席终态一致：AI 可选复选框 55 = 56 包 −1；玩家 `late-qing`；AI = 商周/英格兰—不列颠/拜占庭）。
- 截图：`temp/v8-ui-dev/16-w5-revoke-policy.png`、`16b-w5-events.png`、`16c-w5-aiworld-initialized.png`、`16d-w5-aiworld-after-step1.png`、`16e-w5-aiworld-after-step2.png`、`16f-w5-aiworld-reinit.png`、`16g-w5-events-real-angkor.png`（以及 W4 的 15*.png、W3 的 14*.png）；证据 JSON `temp/v8-ui-dev/smoke-result.json`（`info.w5` / `info.w4` / `info.w3` / `checks`）。

## 10. 文件地图（本批新增/改动）

| 文件 | 说明 |
| --- | --- |
| `src/ui/aiworld-adapter.js` | 新增：`aiWorldApiInfo` / `aiSeatCandidates` / `autoPickAiSeats` / `normalizePickedAiSeats` / `initAiWorldSafe` / `runAiStepSafe` / `snapshotAiWorldSafe` / `passReasonText` / `aiDecisionLine` / `aiComponentsText` / `aiCountersText` / `aiRuleCountersText` / `polityTitle`。 |
| `src/ui/aiworld-views.js` | 新增：`renderAiWorldPanel`（选席/初始化/推进 1 年/3 年/重置/结果/范围标注/各 AI 政体事实+最近决策+分数来源+候选评分+aiLog+世界日志+持久化说明）与 `renderAiWorldView`（独立 AI 世界页）。 |
| `src/ui/events-views.js` | 新增：`renderEventsPanel`（事件窗口/重要节点只读事实；无内容/接口未就绪给事实句；无按钮）。 |
| `src/ui/policy-adapter.js` | 新增 `revokeApiAvailable` / `inForceClauses` / `inactiveClauses` / `revokePolicySafe` / `revokeReasonText` / `revokeResultText`。 |
| `src/ui/policy-views.js` | 新增 `#w5-inforce` 在行条款与撤销（确认块/真实结果/已撤销列表/结束后与无 API 的事实句）；底部说明更新。 |
| `src/ui/goal-adapter.js` | 新增 `reassignGoalSafe` 与 `goalResultText('reassign')` 分支、`E_GOAL_NO_CHANGE`/`reassign_api_unavailable` 文案。 |
| `src/ui/goal-views.js` | 新增「公开改派（改表述）」输入 + 按钮 + `handleReassign`；改派记录显示 `before → after`；标题/底部说明更新。 |
| `src/ui/legacy-views.js` | 史评面板末尾追加 `renderEventsPanel(state)`；底部说明更新。 |
| `src/ui/views/shell.js` | subnav 增「AI 世界」（`view==='aiworld'`）；局面 quick-link 增「AI 世界试运行」；`renderWorld` 顶部加 AI 试运行面板；状态折叠块 W0–W5 + 新增 W5 两行；席位包标签含 W5 批次。 |
| `src/ui/main.js` | 页脚 W0–W5 说明、席位包批次与缺口标注、title `aiworld` → AI 世界试运行。 |
| `src/ui/seat-adapter.js` | `seatPackStatusText()` 文案加 W5 批次。 |
| `src/ui/styles.css` | W5 AI 世界面板/选席/结果条/AI 政体卡/决策块/日志；在行条款/撤销确认/撤销结果；事件/节点只读卡（含 760px 响应式）。 |
| `src/ui/smoke.mjs` | 新增 W5 断言块（§7）；W4 目标流程加改派断言；W4 36 席检查改为“W2–W4 36 席均在列”；构建规模检查更新为 56。 |
| `tools/build.mjs` | 席位包日志/构建信息标签改 W2/W3/W4/W5（`seatPacks.batches/w2/w4/w5`；`present/skipped` 保留）。 |
| `docs/W5-ui.md` | 本文件。 |

## 11. 未做 / 限制（诚实清单）

- **未做**：完整 120 席 AI（只选已落盘有内容席；当前 56 席中除去玩家席最多 55 席可选，默认 3 席）；AI 间外交/战争/网络传播/他席状态迁移；AI 目标解释/改派；世界存读档 UI（`serializeWorld/loadWorld` 引擎有、界面未接；刷新后需重新初始化，不冒充持久世界）；`resolveEventWindow` / `advanceNodeStep` 动作按钮与完整事件/节点 UI（当前 `angkor`/`yuan` 带 events 已只读显示、`nodes` 当前 0；不提供 resolve/忽略按钮）；判准/承诺/期限/谱系改派与目标重选/主线选择；撤销后的“恢复/反撤销”按钮（撤销后可重新采纳是引擎行为，不另设恢复按钮）；AI 世界跨页共享（试运行世界绑定当前玩家 state，换席/继任后提示过期并需重新初始化）；完整六环玩法（落笔/观/结束本期/节点/安排单/回应/世界志）；失败/崩解自动判定；20 世纪与其余 64 席。
- **AI 决策不是“AI 已校准”**：启发式为 `AI_HEURISTIC_VERSION`（`w4-ai-1`）的显式权重（goal_alignment / executors_present / programme_tied / burden_bearers / distortion_flags），score 0 表示各项相抵；界面只展示引擎返回的分数/组成/理由/候选评分，不替 AI 选、不隐藏 pass 原因。AI 采纳政策≠成功：执行/走样/后果以各 AI state 的规则计数与 tickLog 为准（例如同一 build 的玩家侧 `late-qing` 采纳后首年执行记录为 `distorted`）。
- **撤销**只对在行条款、席位未结束时可用；`revokePolicy` 缺 API 时只读；不删除历史。
- **事件/节点**：当前仅 `angkor`、`yuan` 带 events（各 1 个 eventDef；入口 0 窗口，推进 1 年 tick 触发 pending 窗口后只读显示）；`nodes` 当前 0；其余席无 events/nodes → 事实句；接口未导出时也如实说明；不放假事件。`resolveEventWindow` / `advanceNodeStep` 动作按钮未接（只读事实）。
- **不是**：完整游戏、可玩交付、原型、校准后的历史模拟、120 席完整世界、来源核验完成。
