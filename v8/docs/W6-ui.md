# W6 界面增量说明（v8.3 · 事件/节点真实交互 · AI 世界本机存档 · 失败/崩解条件只读 · 80 席）

> 状态：**W6 工程批次的界面增量**，不是完整游戏、不是可玩交付/原型。W0–W5 全部保留：真实入口、壳、canonical 名录、W1 区域包、W2–W6 席位包、真实 state 账目、受控推进、`#w3-policies` 可议政策采纳 + 在行条款撤销、`#w4-goals` 目标解释/偏离/改派、`#w4-legacy` 六维史评/退席/声明结局/继任换席、`#w5-aiworld` AI 世界试运行、`#w5-events` 事件/节点。本批重点：**`#w5-events`（史评·继任面板内）从只读升级为真实交互**——事件窗口“处置此议 / 忽略（默认演化）”（`resolveEventWindow`）、重要节点逐步推进（`advanceNodeStep`），显示真实结果（status / H 后果文本 / effects / 领域量前后变化 / tickLog / errors）并持久化；**AI 世界增本机存档**（`serializeWorld/loadWorld` → localStorage，明确仅本机、非完整世界持久化）；**失败/崩解条件只读**（`listFailureConditions`；无定义给事实句、不造假、无按钮）；构建纳入 **80 席**。不造假事件/节点/失败、不放假 AI。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W6-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）、根 `package.json`。任务：`tree=tree-bee5b7e1aab351d5` / `task=w6-ui`。

## 1. 打开与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS+CSS；含 canonical、W1 区包、已落盘且校验通过的席位包 bundle、core / 规则层 v6）。双击 `file://` 打开。 |
| `v8/dev.html` | 开发入口（`dist/styles.css` + 未压缩 `dist/dev.js`）。 |
| `v8/dist/build-info.json` | 构建信息；`seatPacks.present` 列出已纳入席位包（W2 8 + W3 12 + W4 16 + W5 20 + W6 24，以实际落盘且校验通过者为准），`skipped` 记未纳入原因（坏包/半成品不拖垮构建，界面显示缺口）。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

构建逻辑沿用 W2–W5、只改标签：扫描 `v8/src/content/packs/seats/seat.*.js` → `validateSeatPack` 准入 → `buildSeatBundle` 生成展平 bundle 内嵌 `src/ui/seat-packs.generated.js` → 坏包/半成品跳过并记 `skipped`。W6 新席落盘即自动纳入；多入局年席一包一年（pack `seat.entry_year` 为准，其他入局年显示缺口）。

## 2. 事件窗口真实交互（`#w5-events`，位于 `#w4-legacy` 史评·继任面板；局面页与“史评·继任”页均可见）

**位置与编号**：沿用容器 `#w5-events`（W6 起内容为真实交互；标题 `事件窗口 · 重要节点（W5/W6 内核接口 · 真实处置）`）。W5-ui.md 中“只读事实”的描述由本文件取代；W5 的“无 events/nodes → 事实句、无按钮、不造假”仍成立。

**事实行**（每次都调真实接口）：`内核接口：listEventWindows 可用（窗口 N：待决 n · 已结束 m）/ 未导出 · resolveEventWindow 已导出/未导出 · listNodes … · advanceNodeStep …`；`事件/节点计数（state.counters.events）：触发窗口 · 已处置 · 自动演化 · 触发节点 · 节点步 · 节点完成 · 节点过期`；席位已结束（`state.ending.declared`）提示“不再处置新的事件/节点（既有窗口/节点仍如实显示）”。

**待决事件窗口**（`listEventWindows(state,{status:'all'})` 中 `status==='pending'`，`.event-item[data-window][data-status="pending"]`）显示：
- 名称、徽标 `待决（pending）`、`可忽略（默认演化）`/`不可忽略（ignorable=false）`、`严重度 …`；
- 字段（`data-ui-scan="skip"` 内容区）：摘要、窗口/事件 ID、**触发年 / 到期年 / 剩余年**（`触发年 → 到期年（余 N 年）`）、严重度/可忽略、前兆（`precursor`，内容有则显示）、**默认演化摘要（defaultOutcome）**（取 `H.text_concise` + 谁承受 + effects 摘要）、阈值依据（`thresholdEvidence`，W6 引擎字段；有则显示）、证据（`evidence_refs`）、可用选项数（`k / n`）。
- **选项**（`.event-option[data-option][data-available]`）：真实 `label`、`text`、可用/不可选徽标；从 `state.eventDefs[defId].options` 读内容原文显示 **条件（conditions/requires）** 与 **执行者（executor）**（只展示，判定仍由引擎）；不可选选项显示引擎真实 `reasons`（`condition_unmet:…`、`executor_missing:…` 等中文化），**无按钮**。
- 可用选项（`available===true`）→ 按钮 **「处置此议」**（`.event-resolve-btn[data-window][data-option]`）→ `resolveEventWindow(state,{windowId, optionId})`；`resolveEventWindow` 未导出时只读 + 事实句（不造假按钮）。
- **忽略**：`ignorable!==false` 时按钮 **「忽略（默认演化）」**（`.event-ignore-btn[data-window]`）→ `resolveEventWindow(state,{windowId, ignore:true, by:'player'})`；`ignorable===false` 时不摆忽略按钮，显示事实句“不可忽略（ignorable=false）：引擎拒绝显式忽略（not_ignorable）；可选择可用选项处置，或到期时按默认演化自动结算”。
- 每窗底部说明：“处置此议”调用 `resolveEventWindow(...)`：应用 effects+H、窗口 → resolved、写 resolvedYear/result/tickLog；不自动保证成功。

**节点（重要节点）**（`listNodes(state,{status:'all'})`；待触发/进行中 `pending/active` 为 `.event-item.node-item[data-node][data-status]`）显示：
- 名称、`待触发（pending）`/`进行中（active）` 徽标、严重度；
- 字段：摘要、节点 ID、触发年/到期年/剩余年、前兆、阈值依据（有则显示）、**步骤进度**（`已走 x 步 / 共 N 步（当前第 x+1 步）· history h 条`）、**当前步骤提示（prompt）**、本步可用选项数、证据；
- 每步选项（`.event-option.node-option[data-option][data-available]`）：label/text、可用徽标、条件/执行者（从 `state.nodeDefs[defId].steps[stepIndex].options` 内容原文）、不可选原因；可用选项 → 按钮 **「推进此步」**（`.node-step-btn[data-node][data-option]`）→ `advanceNodeStep(state,{nodeId, optionId})`；无 `currentStep` 或本步无选项 → 事实句、不摆按钮。
- 说明：`advanceNodeStep` 推进 1 步（首次调用把 pending → active），写 history/tickLog；走完所有步 → resolved 并应用 aftermath，无可用选项/到期 → expired 与应用 defaultOutcome。

**真实结果**（`.events-result.is-ok/.is-error`，按 `ui.lastEventAction` 属于本席显示；“上次操作：…”）：
- 事件成功（选项）：`已处置事件「…」（status=resolved，选项 <id>「<label>」，resolvedYear Y）。 H 后果：h.K（h.K：<text_concise>）。 effects：<effect 短句>；领域量变化：OZ-xx:register 旧值 → 新值 单位（本次未改 register 则如实写“无”）；deferred N 条（如有）。 errors N 条：…（如有）。 tickLog 新增：event_resolved；已写入 state 与日志并持久化。`
- 事件成功（忽略/默认演化）：`已忽略（默认演化）事件「…」（status=ignored，ignored=true，resolvedYear Y）。 H 后果：…；effects：…（如 set_flag）。 tickLog 新增：event_resolved；…`
- 事件失败（如 `not_pending`/`not_found`/`not_available not_ignorable`/`invalid E_EVENT_OPTION`）：`未成功（status=…）：<真实 reasons/code/message 中文化>。事件窗口保持原状态（未改 state）。`
- 节点成功：`已推进节点「…」一步（status=step）：第 k 步 / 共 N 步（选项 id「label」，defaulted?）。 本步 H 后果：…；本步 effects：…；领域量变化：…；tickLog 新增：node_step；…`；走完：`节点「…」已走完（status=resolved，共 N 步）：本步为第 N/N 步…；aftermath（余波）：outcomes …；effects …；领域量变化 …；tickLog 新增：node_step；…`；默认演化：`节点「…」按默认演化结束（status=expired…）`。失败：`未能推进（status=…）：<reasons…>。节点保持原状态（未改 state）。`
- 领域量前后对照由界面在动作前后快照 `state.registers` 计算（`diffRegisters`），H 后果文本来自动作后 `state.outcomes[h.K].text_concise/text_explicit`；tickLog 新增来自 `state.tickLog.slice(beforeLen).map(kind)`；全部为真实字段，不补造。
- 动作无论成败都 `serializeState` + `persistSession`（引擎可能已写 log/计数）；成功后窗口离开待决列表、进入 `<details class="events-done">` 已处置/已忽略/已到期事实列表（含 windowId、status、optionId/ignored、resolvedYear、outcomes），节点进入 `<details class="nodes-done">`（status、resolvedYear、已走步/总步、history 条数）。刷新后 `listEventWindows/listNodes` 反映已处置/已走步（持久化恢复）。
- tickLog：`rule-views.js` 的 `tickLine` 新增可读摘要（`events` 事件/节点阶段记录、`event_resolved` 事件处置（窗口/选项/后果）、`node_step` 节点步进（第 k 步/选项/状态）、`ending` 自动结局记录）；W1 面板“最近 tickLog”真实显示。
- **无事件/节点**：无 events 的席显示“暂无事件窗口：当前 state 没有事件窗口（席位包未带 events，或尚未达到触发条件；引擎不造假事件）。”；无 nodes 的席显示“暂无重要节点：…”；无按钮、不造假。已结束/无 API 情形均给真实原因；不提供“默认选项”按钮（节点只对可用选项给“推进此步”）。

## 3. 真实节点 / 事件数据（W6 落盘；smoke 真实走）

- **事件**：W5 已有 `angkor`（`event.angkor.devaraja_levy_802` → 推进 1 年 tick 触发 `win.event.angkor.devaraja_levy_802.1`，待决）与 `yuan`（`event.yuan.xiangfan-grain-1271` → `win.event.yuan.xiangfan-grain-1271.1`）；W6 新增带 events 的席（如 `swahili-city-states`、`new-spain` 等，最终清单见 §7）。smoke 真实处置：**angkor 处置此议**（选项 `levy_temple_water` → resolved、h.1、`change_register OZ-05:rice_tons` 领域量 668→? 真实变化、tickLog `event_resolved`）与 **yuan 忽略（默认演化）**（ignored、h.3、`set_flag yuan.event.xiangfan-grain-ignored`、tickLog `event_resolved`）。
- **节点**：真实 nodes 落盘于 `taiping`（东乡称天王—永安建制（1851），3 步）、`dai-viet`、`maori` 等（最终清单见 §7）。smoke 自动选第一个带 nodes 的席（当前 `seat.east-asia-core.taiping`）：推进 1 年触发 `node.node.taiping.yongan-1851.1`（pending）→ 逐步点「推进此步」3 步：第 1 步 `five-armies`（`change_register OZ-01:shengku_grain` 420→520 石）、第 2 步 `kings-shengku`（520→600 石）、第 3 步 `levy-shengku` → **resolved**（共 3 步；h.1；`change_register` + `set_flag taiping.node.yongan-done`）；已结束列表 `status=resolved · resolvedYear 1852 · 已走 3 / 共 3 步 · history 3 条`；刷新后恢复（无进行中节点、已结束事实仍在、tickLog 含节点步进）。第 1 步结果断言 `advanceNodeStep` 真实（`推进节点`、步数、选项、`tickLog 新增：node_step`、H/effects）。
- 若最终构建没有带 nodes 的席：smoke 会走 else 分支——断言“暂无重要节点”事实句、无步进按钮/不造假，并在 `info.w6.nodesReal` 注明 `no_node_packs_in_build`（本轮已有真实节点，走的是真实路径）。

## 4. 失败 / 崩解条件（`#w6-failures`，史评面板内 · 只读）

- 调内核 `listFailureConditions(state)`（W6 引擎；无定义时 `status:'none'`）：
  - 无 `failureConditions` 定义（当前 56+ 席中 0 席带；W6 新席若带则自动显示）：事实句“本席没有 failureConditions 定义（status=none，0 条）：不显示失败/崩解条件与按钮；引擎不会自动判定本席失败或崩解（不造假）。”；无按钮、无假事件。
  - 有条件：`内核 listFailureConditions：N 个失败/崩解条件（status=…；只读评估，不写 ending；自动结局由引擎 tick 的 ending 阶段或显式 checkFailureConditions 触发并写入 state.ending，界面不提供假“触发失败”按钮）`；每条显示 name、kind、`已满足（met）/未满足（met=false）`、说明、持续年（已持续 consecutiveYears / 需要 requiredYears / 自 sinceYear 年起）、**将触发 `wouldTrigger`**（true=已满足触发条件；false=尚未满足）、缺失项 `missing`、阈值细节 `thresholds`（引擎 W6 字段：register/region/current/unit/op/value/sustainedYears/requiredYears/是否达/自某年起）、内容所指承受者 `whoBears`、证据 `evidence_refs`；`alreadyEnded` 时附 `endingFacts(ending)`。
- 自动结局显示：`endingFacts` 识别 `ending.auto===true` → “自动判定（auto=true · declaredBy=engine-auto · failureKind=… · failureConditionId=…）”，并照常显示 year/title/summary；史评/退席面板照常显示（退席/声明按钮在已结束后不再出现）。界面不提供“触发失败/崩解”按钮。引擎 W6 形态：`state.ending={declared:true,auto:true,kind:'failure',failureKind,failureConditionId,year,triggeredYear,reason,title,summary,whoBears,outcomes,effects,declaredBy:'engine-auto'…}`；tickLog `ending` 记录由 `tickLine` 显示“自动结局记录”。
- 当前真实数据：`failureConditions` 0 席（W6 终态 0 席 → 所有席显示 status=none 事实句；UI 就绪、只读、不造假）。

## 5. AI 世界本机存档（W6 增强，`#w5-aiworld`；W5 AI 世界断言不回归）

- **保存**（`.aiworld-save-btn`「保存试运行到本机」）：`serializeWorld(world)` 真存档 → `localStorage['zhiguo.v8.w6.aiworld.v1'] = {format:'zhiguo-aiworld-ui-save',version:1,seatId,save}`；成功/失败均以 `.aiworld-save-result.is-ok/.is-error` 真实显示（含序列化大小，实测 late-qing 玩家 + 3 AI：约 501 KB / 559,674 字符）；失败（如配额/被拒）不丢内存世界、如实报原因。
- **读取**（`.aiworld-load-btn`「读取本机存档（AI 世界）」，仅当本机存档的 `seatId` 属于本席且内存无世界时出现）：`loadWorld(save)`（真实读档；先 `ensureCanonical`）→ `ui.aiWorld = {world, loadedFromSave:true, …}`；显示读档说明 `.aiworld-loaded-note`：“当前试运行世界读自本机存档（localStorage；仅本机）。world.player 为存档时的玩家副本：本局玩家 state 的推进不会自动同步进读档世界；点‘重新初始化 AI 试运行世界’可绑定当前玩家 state（本局玩家存档不被读档世界改写）。”；读档世界可继续真实推进（`runAiWorldStep`），AI 年份/条款/计数延续。
- **删除**（`.aiworld-delete-save-btn`「删除本机 AI 世界存档」）：`localStorage.removeItem`；不影响内存世界；消息真实显示。
- 事实行 `.aiworld-save-fact`：本机存档有/无（含 seatId、属于本席/不属于本席）——明确写 **仅本机 localStorage、非完整世界持久化/云存档**；存档只存一条（覆盖写）；不属于本席的存档不显示读取按钮（防止把别的席的世界读进本席）。
- `alive` 判定：`world.player === 当前 state`（直接初始化）或 `loadedFromSave===true` 且 `seatId` 匹配；换席/继任后旧内存世界显示过期事实句并需重新初始化；刷新后内存世界不保留（“尚未初始化 AI 试运行世界”事实句；如有本机存档则提示可读取）。W5 断言（初始化/推进/玩家 state 不变/刷新后不保留并重新初始化/范围标注/候选排除玩家席）全部保留。
- 引擎 W6 的 AI 停手/自动结局显示：`passReasonText` 增 `seat_ended` → “席位已结束（含自动结局/退席）→ AI 停手，时间仍可推进（pass）”；`aiCountersText` 增 `autoEndings → AI 自动结局`；世界日志显示 `ai_auto_ending` 的 failureKind/failureConditionId/title（有则显示）；step 结果行对 `processed[].autoEnded` 追加“本步自动结局：failureKind「title」（触发年）· outcomes …”；各 AI 政体卡对 `snapshot polities[].summary.ending`（仅结束时出现）显示“自动判定结局（ending）：auto=true · kind · failureKind · failureConditionId · title · 年 · 谁承受 · outcomes · declaredBy”；当前 failureConditions 0 席 → 无真实自动结局样本，仅路径就绪、不造假。

## 6. W1–W5 保留与 smoke 调整

- W1–W5 全部断言保留：W1（75 项）、W2（逐包卡随 80 包覆盖 79 席）、W3（可议→采纳→推进→新条款自身 tickLog 执行记录）、W4（目标解释/偏离/改派、六维史评、退席/声明结局、继任候选/真实换席、W4 缺口）、W5（撤销政策、改派、AI 世界、事件只读断言升级）。
- **smoke 调整**：
  - W5“构建 56 席”改为“W2–W5 的 56 席均在列（`>=56` 且 W5 20/20；W6 追加不回归）”；W4“36 席均在列（`>=36` 且 W4 16/16）”；W2 逐包卡动态覆盖 79 席。
  - W5 angkor 事件只读断言（`#w5-events` 按钮数 0）升级为“待决窗口 + 真实处置/忽略按钮（`evResolveBtns>=2`、`evIgnoreBtns===1`）”——W6 交互取代只读；late-qing 无 events 的“事实句 + 0 按钮”断言保留。
- 状态折叠块 `接入状态 · W0–W5` 文案保留（W6 新增事实：事件/节点真实处置、失败条件只读、AI 世界本机存档在 W6 面板内可见；页脚 W0–W6、席位包批次加 W6、缺口标注 W2–W6 —— 见 §8 文件地图）。

## 7. smoke W6 新增断言（`info.w6`）

- **构建**：`packSeatIds.length===80` 且 W6 24 席全部在列（`W6 构建：80 席全部纳入（W2 8 + W3 12 + W4 16 + W5 20 + W6 24）`）。
- **事件（angkor）**：入口无待决窗口 → 事实句、无假按钮；推进一年 → pending 窗口显示名称/待决/触发-到期-剩余年/严重度/可忽略/默认演化摘要/选项（含执行者 `actor.angkor.devaraja_king`）/可用选项数 2/2；2 个“处置此议”按钮 + 1 个“忽略”按钮；点第一个 → `.events-result.is-ok` 含 `已处置事件`、`status=resolved`、选项 id 与 label、`resolvedYear 803`、`H 后果：h.1` + 真实后果文本、`effects：change_register OZ-05:rice_tons`、`领域量变化：OZ-05:rice_tons 旧 → 新`、`tickLog 新增：event_resolved`；待决清零 + 已处置事实（win id / status=resolved / 选项 / resolvedYear / outcomes）；tickLog 面板出现 `事件处置` + 窗口 + 选项 + 后果；刷新后 resolved 状态与 tickLog 从本地存档恢复。
- **事件忽略（yuan）**：推进 1 年 → pending 窗口（襄樊军需…）；点忽略 → `已忽略（默认演化）事件`、`status=ignored`、`ignored=true`、`resolvedYear 1272`、`H 后果：h.3`、`effects：set_flag yuan.event.xiangfan-grain-ignored`、`领域量变化：无（本次未改 register）`、`tickLog 新增：event_resolved`；待决清零 + 已忽略事实（`status=ignored · ignored=true · resolvedYear 1272`）。（未单独做 yuan 刷新断言；与 angkor 同一持久化路径。）
- **失败/崩解条件**：`#w6-failures` 存在；无定义席 → status=none 事实句、按钮 0（或真实条件条目时列出、按钮 0）。
- **真实节点（若构建含带 nodes 包；当前有）**：推进至节点触发（≤12 年，当前 taiping 1 年）；显示名称/状态/期限/步骤进度/当前步骤提示/可用选项（含执行者）；逐步点「推进此步」→ 第一步断言 `advanceNodeStep` 真实结果（推进节点、步数、选项、`tickLog 新增：node_step`、H/effects）；走完 → `.node-item[open]` 0、`.nodes-done` 含 `status=resolved|expired`、已走 x/共 N 步；事件/节点计数含节点步 & 节点完成/过期；刷新后节点状态与 tickLog（`节点步进`）从本地存档恢复。若无带 nodes 席 → 断言“暂无重要节点”事实句、无步进按钮、`info.w6.nodesReal.found=false` 并注明。
- **AI 世界本机存档**：无存档事实句 + 无读取按钮；初始化 → 推进 1 年 → 保存 → `.aiworld-save-result.is-ok` 含 `已保存…到本机存档`/`仅本机`，localStorage 存在记录（seatId=late-qing、save 串 >100 字节、长度 >1000）；刷新 → 尚未初始化 + 本机有存档 + 读取按钮 1；点读取 → 3 个 active 政体 + 读档说明（`读自本机存档（localStorage；仅本机）`、`world.player 为存档时的玩家副本`）；继续推进 1 年 → `推进 AI 1 年` + `按兵不动` + 年份前移（-1248 / 1068 / 332）；保存/读取/推进前后 `zhiguo.v8.w0.session.v1.save` 一致（玩家存档不被改写）；删除存档 → localStorage 键清除、内存世界仍在。
- 总量（最终 340）：W1–W5 既有断言 + W2 逐包卡 79 席 + **W6 块 26 项命名断言**（构建 1、事件 angkor 10、事件忽略 yuan 4、失败条件 1、真实节点 8、AI 本机存档 8，含条件分支）。

## 8. 最终构建与 smoke（2026-12-31 13:21–13:22 本机；80 席包终态）

- **最终构建**（`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 审核大区 / 54 次区域 / 6 年代档 / 10 入局年段 / 14 网络 / 3 世界模式 / 78 覆盖格；W1 区域包 13/13；**席位包纳入 80 席、`skipped=0`、未纳入 0 个文件**（W2 8 + W3 12 + W4 16 + W5 20 + W6 24；全部通过 `validateSeatPack`）；`dist/index.html` **14618.7 KB**（单文件离线）、`dist/dev.js` 15557.3 KB、`dist/styles.css` 50.4 KB。
- **W6 新增 24 席**（均纳入）：`taiping`、`goryeo`、`kamakura-muromachi`、`liao-jin`、`timurid`、`uyghur`、`dai-viet`、`ayutthaya`、`delhi-sultanate`、`seljuk`、`morocco`、`hittite`、`swahili-city-states`、`caral`、`maori`、`british-north-america-usa`、`kongo`、`cahokia`、`new-spain`、`mexico-republic`、`spanish-peru`、`brazil`、`frankish-carolingian`、`venice`。
- **`node v8/src/ui/smoke.mjs`：340/340 断言通过；console error = 0；pageerror = 0；console warning = 0；界面禁词 = 0**（W1 75 项、W2 逐包 79、W3、W4、W5 全部保留通过；W6 块 26 项命名断言）。
- **真实数据盘点（80 席终态）**：events 席 6（`angkor` `event.angkor.devaraja_levy_802`、`yuan` `event.yuan.xiangfan-grain-1271`、`liao-jin` `event.liaojin.khitan-khan-907`、`ayutthaya` `event.ayutthaya.uthong_founds_capital_1351`、`swahili-city-states` `event.sw.kilwa_rise_950`、`new-spain` `event.new-spain.tribute_assignment_1521`）；nodes 席 4（`taiping` `node.taiping.yongan-1851`、`dai-viet` `node.daiviet.thang_long_capital_1010`、`maori` `node.maori.hapu_founding_1300`、`mexico-republic` `node.mexico-republic.independence_settlement_1821`）；`failureConditions` 0 席（全部显示 status=none 事实句）。构建过程：W6 24 席 13:05–13:20 陆续落盘（56→80 席），多次重建 exit 0；半成品/未通过校验者（如 `iranian-empire` 早期等）被跳过并记 `skipped`，最后 `hittite` 13:20:41 落盘后 80/80、`skipped=0`。
- **最终 smoke 证据（`info.w6`）**：
  - 事件 angkor 处置：`已处置事件「devarāja 祭仪与水利劳役征调」（status=resolved，选项 levy_temple_water「王廷按惯例征调稻谷与劳役（祭祀/水利并举）」，resolvedYear 803）。H 后果：h.1（…）。effects：change_register OZ-05:rice_tons；领域量变化：OZ-05:rice_tons 137000 → 137500 吨（稻谷，估算/模拟；W6待核）。tickLog 新增：event_resolved；已写入 state 与日志并持久化。` 已处置事实：`win.event.angkor.devaraja_levy_802.1 · status=resolved · 选项 levy_temple_water · resolvedYear 803 · outcomes h.1`；刷新后 resolved 状态与 tickLog 恢复（persistedAfterReload=true）。
  - 事件 yuan 忽略：`已忽略（默认演化）事件「襄樊军需与至元八年税粮/科差征调（1271）」（status=ignored，ignored=true，resolvedYear 1272）。H 后果：h.3（…）。effects：set_flag yuan.event.xiangfan-grain-ignored；领域量变化：无（本次未改 register）。tickLog 新增：event_resolved；…`；已忽略事实 `status=ignored · ignored=true · resolvedYear 1272`。
  - 真实节点 taiping：进入后推进 1 年触发 `node.node.taiping.yongan-1851.1`（pending）；3 步全部点「推进此步」：第 1 步 `five-armies`（`本步 effects：change_register OZ-01:shengku_grain；领域量变化：OZ-01:shengku_grain 420 → 520 石（圣库钱粮，试点估算）`）、第 2 步 `kings-shengku`（520 → 600 石）、第 3 步 `levy-shengku` → `节点「东乡称天王—永安建制（1851）」已走完（status=resolved，共 3 步）`（h.1；`change_register` + `set_flag taiping.node.yongan-done`）；已结束事实 `status=resolved · resolvedYear 1852 · 已走 3 / 共 3 步 · history 3 条`；刷新后无进行中节点、已结束事实仍在、tickLog 含 `节点步进`（persistedAfterReload=true）。
  - 失败条件：`#w6-failures` 存在；`items=0`、status=none 事实句、按钮 0。
  - AI 世界本机存档：保存 `serializeWorld` → localStorage `zhiguo.v8.w6.aiworld.v1`（记录长 559,714 字符 / 序列化 501 KB，seatId=late-qing）；刷新后“尚未初始化 + 本机有存档 + 读取按钮”；点击读取 → 3 active（商周/英格兰—不列颠/拜占庭）；继续推进 1 年 → pass（`no_available_policy`），年份 -1249→-1248 / 1067→1068 / 331→332；`zhiguo.v8.w0.session.v1.save` 前后一致（playerUnchanged=true）；删除本机存档 → 键清除、内存世界仍在（deleted=true）。
- 截图：`temp/v8-ui-dev/17-w6-event-pending-angkor.png`、`17b-w6-event-resolved.png`、`17c-w6-event-ignored-yuan.png`、`17d-w6-node-active.png`、`17e-w6-node-done.png`、`17f-w6-aiworld-loaded-save.png`；证据 JSON `temp/v8-ui-dev/smoke-result.json`（`info.w6` / `info.w5` / `info.w4` / `info.w3` / `checks`）。

## 9. 文件地图（本批新增/改动）

| 文件 | 说明 |
| --- | --- |
| `src/ui/events-adapter.js` | 新增：`eventsApiInfo` / `snapshotRegisters` / `diffRegisters` / `effectLine` / `resolveEventSafe` / `advanceNodeSafe` / `eventReasonText` / `nodeReasonText` / `eventResultText` / `nodeResultText` / `eventsCountersText`（真实 API 调用与归一化；失败不抛）。 |
| `src/ui/events-views.js` | **重写**为 W6 真实交互：`renderEventsPanel(state,{seat,session,ui,rerender})`——待决事件窗口（字段/选项条件与执行者/处置此议/忽略/ignorable=false 事实）、节点（步骤进度/prompt/选项/推进此步）、真实结果（H 后果文本/effects/领域量前后/tickLog/errors）、已处置与已结束事实列表、持久化与结果条；无内容事实句、无按钮。 |
| `src/ui/legacy-views.js` | `renderEventsPanel(state,{seat,session,ui,rerender})` 传参；新增 `#w6-failures` 失败/崩解条件只读块（`listFailureConditions`；无定义 status=none 事实句、无按钮）；底部说明更新。 |
| `src/ui/legacy-adapter.js` | `endingFacts` 识别 `ending.auto===true` → “自动判定（declaredBy/failureKind/failureConditionId）”。 |
| `src/ui/rule-views.js` | `tickLine` 增 `events` / `event_resolved` / `node_step` / `ending` 可读摘要（真实字段）。 |
| `src/ui/aiworld-adapter.js` | 新增 `AI_WORLD_SAVE_KEY` / `readAiWorldSave` / `saveAiWorldLocal` / `clearAiWorldSaveLocal` / `loadAiWorldLocal`；`PASS_REASONS` 增 `seat_ended`；`aiCountersText` 增 `autoEndings`。 |
| `src/ui/aiworld-views.js` | 本机存档按钮（保存/读取/删除）、`loadedFromSave` 读档说明、`alive` 判定扩展、`.aiworld-save-fact/.aiworld-save-result/.aiworld-loaded-note`；世界日志显示 `ai_auto_ending`；底部持久化说明更新（W6 本机存档，非完整世界持久化）。 |
| `src/ui/styles.css` | 新增事件交互/结果/选项/节点/失败条件/AI 存档样式。 |
| `src/ui/smoke.mjs` | 新增 W6 块（§7，~35 项）；W5 angkor 只读断言升级为交互按钮断言；W4/W5 建筑检查改为“均在列”；`info.w6` 证据。 |
| `src/ui/main.js` / `views/shell.js` / `seat-adapter.js` / `tools/build.mjs` | W0–W6 文案/批次/缺口标注、构建标签（`seatPacks.batches` 含 W6 批次）、title 等（W6 无新增页面；`#w5-events` 沿用）。 |
| `docs/W6-ui.md` | 本文件。 |

## 10. 未做 / 限制（诚实清单）

- **事件/节点**：不提供“默认选项”按钮（只对可用选项给“处置此议/推进此步”；默认/忽略由“忽略（默认演化）”或到期自动结算）；不做节点自动推进（引擎需显式 `advanceNodeStep`）、事件链/阶段推进、AI 事件、跨政体/世界网络事件；当前真实 nodes 数量有限（见 §7），无真实 nodes 时只做事件真实断言并注明；事件/节点选项条件与执行者只展示内容原文，判定以引擎为准。
- **失败/崩解**：只读展示 `listFailureConditions`，不提供触发按钮；自动结局只显示引擎写入的 `state.ending`（auto=true）；当前 failureConditions 0 席 → 无真实样本，不造假；AI 世界自动结局（`ai_auto_ending`/`autoEndings`）仅路径就绪。
- **AI 世界**：本机存档只存一条（localStorage `zhiguo.v8.w6.aiworld.v1`，覆盖写），仅本机、非云存档/非完整世界持久化；读档世界 `world.player` 为存档时副本（本局玩家推进不同步进读档世界；重新初始化绑定当前 state）；不做 120 席 AI/AI 间外交/网络/他席迁移；AI 启发式 `w4-ai-1` 为试运行，非校准。
- **未做**：完整 120 席、20 世纪 UI、完整玩法/教程、完整事件/节点 UI（多事件并行编排/节点自动推进）、失败/崩解校准、历史模拟校准、来源外部核验、性能/5 人实测/W7 QA。
- 不是完整游戏、可玩交付、原型。
