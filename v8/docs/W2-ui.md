# W2 界面增量说明（v8.1 · 试点席位包接入 · 真实 state 账目 · 受控推进）

> 状态：**W2 工程地基的界面增量**，不是完整游戏、不是可玩交付/原型。W0/W1 的入口、壳、索引、区域包、六环全谱、看世界、盟约、工程推进入口全部保留；本批在**内容真实可用处**接入 W2 试点席位包（seat pack）与真实初始化后的 state，其它处保持诚实占位。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W2-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）。任务：`tree=tree-ef5a0748c9b18842` / `task=w2-ui`。

## 1. 打开方式与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS + CSS；含 canonical、W1 区包、W2 有效试点席位包 bundle、core/规则层）。双击用浏览器打开（`file://`）。大小随试点包落盘数变化（见 §5 最终构建）。 |
| `v8/dev.html` | 开发入口：`dist/styles.css` + 未压缩 `dist/dev.js`。先构建。 |
| `v8/dist/build-info.json` | 构建信息；新增 `seatPacks{ w2, present:[{file,seatId}], skipped:[{file,seatId?,reason}], generatedModule }`。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（项目根运行）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

**build.mjs 的 W2 变更**
- 构建前扫描 `v8/src/content/packs/seats/*.js`（排除 `index.js`），动态 import 取 `SEAT_PACK`；用 data-dev 的 **`validateSeatPack(pkg, {})`**（seat+dossier+每个 object+引用闭合，与 data runtime 同口径）做准入；再用 **`buildSeatBundle(pkg, {})`** 生成与 data runtime 同形状的展平 bundle（`{seat,dossier,eraContext?,actors,relations,institutions,venues,...,registers,conditions}`），以纯 JSON **内嵌**进 `v8/src/ui/seat-packs.generated.js`（`SEAT_PACK_BUNDLES = {seatId: bundle}`、`SEAT_PACK_FILES_PRESENT`）。
  - 浏览器无需带 node-only loader / `import.meta`（避免了 iife 下 `import.meta` 警告）。
  - 缺失/语法错/校验不通过/不可序列化的包：跳过，不拖垮构建；构建日志给一行原因，`build-info.seatPacks.skipped` 记录；界面在对应席位显示 **W2 缺口** 占位，不造假内容。
  - 校验器/构造器不可用时退回 W1 校验口径（`validateSeatPackage` + 原样 objects 展开），并打印提示（非 warning）。
- 其余同 W1：区域包 13 区照旧生成；canonical/core 缺失仍注入未就绪桩。

## 2. 入口 / 处境卡：真实 seat pack

数据：`v8/src/content/packs/seats/<seatId>.js`（`SEAT_PACK = {seat, dossier, objects, eraContext?}`；一个 pack 只覆盖一个 `seat.entry_year`）。构建期内嵌 bundle → `v8/src/ui/seat-adapter.js` 只读（`seatPackState / getSeatPack / getSeatPackFor / packEntryYears / packCounts / buildSeatContentBundle`）。

**处境卡（`#/card/<seatId>`）**
- 按卡上所选的**入局年**匹配 pack：`getSeatPackFor(seatId, chosenYear)`；切换入局年会即时重绘该槽位。
- 有包 → 左列顶部显示 **“W2 席位包（试点 · 真实内容）”** 面板（`data-ui-scan="skip"`，内容层原文）：
  - 徽标：`W2 席位包已载入` + `入局年 …`；
  - `seat.entry_card` 真实字段：谁在台上 `who_rules`、盟约 `promise`、等你失败的人 `who_waits_for_failure`、场域（`seat.arena` 的 forums/vetoes，格式化为“受理/议事…；否决/阻力…”）、旧债 `debts`、最紧的生产条件 `bottlenecks`、暗流 `undercurrents`、可走的路 `paths`、诸地 `regions`；缺字段标“席位包未写 …”。
  - 真实对象计数（按 `bundle` 数组长度：行动者/关系/机构/场域/传统/当下思潮/纲领/目标簇/政策模板/政策条款/义务/后果/事实/领域量…）。
  - 可折叠 **“展开席位档案摘要（W2 真实 dossier 字段）”**：`names.endonym/exonyms`、`internal_differences`、`conflicts`、`silences`、`must_not_collapse`、`recorded_by`、证据/争议/来源条数（`evidence/disputes/sources`）。
  - 可折叠 **“展开席位包对象清单”**：行动者/关系/传统/当下思潮/纲领/目标簇/政策模板/义务/后果/事实 的行内摘要（每条只列真实字段，最多 4 条 + “… 另有 N 条”）。
  - **隐藏旧 W0/W1 占位块**（你的位置/最紧的生产条件/暗流/可走的路/诸地），避免“真实内容 + W1+ 填入”并存的自相矛盾；底部说明改为“W2 试点席位包已载入…”。
- 无包：
  - 本席无 pack → 占位 **“本席暂无 W2 席位包（试点未覆盖）/ W2 缺口”**（W2 只落盘部分试点，W3+ 继续全量 120 席）；旧 W0/W1 占位块保留（标 W2/W3 填入）。
  - 本席有 pack 但当前所选入局年不匹配 → 占位 **“该入局年暂无 W2 席位包 / W2 缺口”**，并列出包覆盖的入局年；改选该年可载入真实内容。旧占位块保留。
- **进入此席**（`enter-game.js`）：`buildSeatContentBundle(seatId, chosenYear)` 取内嵌 bundle 的深拷贝 → `createGameAsync({seatId, entryYear, worldMode, seed, content: bundle})`。无匹配包 → 不传 content（W1/W0 行为）。
  - 内核内容问题按引擎语义**不抛**：保持 state 并在 `state.log` 写 `content_unavailable/content_not_initialized`；界面据 `state.meta.content` 是否存在判断是否载入，未载入时在 `#w2-content` 显示内核 log 原因。
  - 若内核创局本身抛错且本次带了 content：卡内显示错误与 code/原因，并提供 **“不使用席位包，以 W1 行为进入”** 重试按钮（不会假装成功）。
- 会话（`session.js`）保存 `contentMode: 'seat-pack' | 'none'`（随 localStorage 存档）；刷新后 `loadGame` 恢复含 `meta.content` 的 state（不重新加载/初始化）。

## 3. 壳：真实 state 账目（局面 / 资料）

判定“真实内容已载入”：`state.rules?.enabled === true && state.meta?.content`（引擎契约）。所有展示只读真实 state；无内容 → 占位 + 内核 log 原因。

### 3.1 局面（`#/seat/<id>/overview`）
- 壳头：证据/类型徽标之外新增 **`W2 席位包已载入`**（仅当 `state.meta.content` 存在）。
- **“你的执政席”**：有 W2 内容时显示 `pack.seat.entry_card` 的真实字段（谁在台上/盟约/等你失败的人/旧债/最紧的生产条件，`data-ui-scan="skip"`）；无内容时退回 canonical 字段或 W0/W1 占位（并注明 W2 席位包未载入）。
- 新增 **`#w2-content` “W2 席位包 · 真实内容账目”**（W1 面板之前）：
  - 已载入：`state.meta.content` 信息（seatId、入局年、dossierIds）；`meta.content.counts` 对象计数（行动者/关系/机构/场域/传统/当下思潮/纲领/目标 claim/政策条款/义务/后果/事实/领域量）；`state.rules.enabled/version` 与在行条款数；`state.counters.rules` **非零项**（真实 key 动态枚举；含 W2 新 key 如 flowApplied/phiEvaluations/goalChecks/currentsActivated 等，未识别 key 原样显示）；真实对象清单：在行政策条款（clauseId/policyRef/status/executors/proposedBy/forum/enactedYear）、义务、当下思潮、纲领、执政目标 claims（statement/supporters/payers/opponents/criteria/tensions/test_state）、后果（H，text_concise）、候选思潮、年度流量规则（flowRules）；最多 6 条/类，多余显示“… 另有 N 条”。
  - 未载入：占位 **“本席未载入 W2 试点席位包：真实内容账目为空 / W2 缺口”** + 内核 log（`content_*`）原因 + “推进只走时钟，不造假内容”。
- `#w1-rules` “W1 工程验证 · 规则与推进”保留并升级（见 §4）；`接入状态 · W0 / W1 / W2` 折叠块新增 W2 席位包行（全局已纳入席数 + 本席已初始化/未载入 + 内核 log 原因）。

### 3.2 资料六卷（只读）
每卷顶部新增 **“W2 真实账目 · …”** 块；无内容时显示 **“W2 席位包未载入 · <卷> / W2 缺口”** 占位（原 W0/W1 结构占位与 W1 区域包/网络名录仍在下方）：
- 生产条件：`state.facts`（statement/aspect/domain/trend/carrier/magnitude/unit）+ `state.registers`（region · register：value unit（year；引擎当前值））；注明“领域量是引擎 register 当前值，不是界面评分”。
- 关系账：`state.relations`（type/id、regionId、terms、fields）。
- 论说与思潮：`state.traditions`（local_name/status/gloss…）、`state.currents`（local_name/emic_name/statusText/carriers…）、`state.programs`（emic_name/goals/means/supporters/burden_bearers/status）、`state.currentCandidates`（候选，尚未生成）。
- 执政目标：`state.goalClusters` 的 claims（statement + supporters/payers/opponents/criteria/tensions/test_state）。
- 安排与在办：`state.policies.clauses`（在行条款）、`state.policyTemplates`、`state.obligations`、`state.outcomes`；其下仍是 W1 规则账目与 W0/W1 的结构占位/条件五问/四类风险。
- 世情与沿革：`state.actors`、`state.institutions`、`state.venues`（真实位置/生命周期/程序等字段摘要），其下仍为本席区域处境（W1 区包）、诸地、列国与通道、世界志占位、14 网络名录。
- **不展示**：`state.relations[id].lastSettlement` 的 pool/rates/gain/loss/delta（引擎约定为内部模拟摘要，不是玩家读数）；tickLog 也只给证据性摘要（见下）。

## 4. 受控推进（复用 W1 按钮；接真实 seat 内容）

- 入口仍是局面 `#w1-rules` 里的 **“推进一年（W1 工程验证）” / “推进一拍（W1 工程验证）”**（仅当内核导出 `enableRules + advanceYear + advancePeriod` 且有 state；无内容时行为与 W1 完全一致）。
- 点击：`enableRules(state)`（幂等；刷新后用 `loadGame` 恢复 state 再 `enableRules` 把 W2 钩子挂回本进程）→ `advanceYear(state,{years:1})` 或 `advancePeriod(state,{periods:1})`（世界拍；B0 250 年至 B5 5 年）→ 真实 `tickLog` 增量 / `state.counters.rules` / `state.time` 更新 → `serializeGame` 存回 localStorage。
- **tickLog 渲染**（`rule-views.js` 的 `tickLine`）：
  - `year`：运行的阶段（`流量(F)、思潮(I)、执行(P)` 等，按真实 `stages[].ran`）；`period_settlement`、`generation_check` 同 W1；
  - `execution`：`N 条` + 前 3 条 `targetId status(reason)`（如 `clause.qinhan.junxian distorted；clause.qinhan.bianhu distorted；obligation.qinhan.grain-levy fulfilled`）；
  - `settlement`：`N 条` + 前 3 条 `relationId status`（不显示 gain/loss/delta/rates）；
  - W2 新增 `flow`：`N 条` + `ruleId status@region register op value unit`；`phi`：`N 条` + `currentId status(reasons)`；`goal_check`：`N 条` + `goalId result`；其它未知 kind 用 `kind · 年 · N 条` 兜底。
- 结果条 `.advance-result` 仍用真实差值：`上次操作：推进一年 · 时钟 X → Y · 新增 tickLog N 条 [· 本次起启用规则钩子]`；失败显示 code/原因。`state.status === 'terminal'` 时按钮禁用。
- 没有：选择政策/提案/采纳、目标编辑/改弦、落笔/结束本期/静观/节点/强推/换席等玩法操作按钮（W3+）；没有假交互或编造结果。

## 5. 验证记录（2026-12-31，本机 Node v24.14.0 / esbuild 0.28.2 / Playwright 1.63.0-alpha）

**最终构建**（2026-12-31 11:39 本机；`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 大区 / 54 次区域 / 6 档 / 10 段 / 14 网络 / 3 模式 / 78 格；W1 区域包 13/13；**W2 试点席位包已纳入 8 席**（必选 7 + 可选 1；`skipped=0`，未纳入 0 个文件）：

| # | 席位 id | 包入局年 | 界面效果 |
| --- | --- | --- | --- |
| 1 | `seat.east-asia-core.qin-han`（秦汉 exemplar） | -221 | 处境卡真实包面板；进入→真实初始化 + 推进已验证 |
| 2 | `seat.inner-asia.mongol-empire`（蒙古帝国） | 1206 | 处境卡真实包面板（另有 phi 阶段真实评估） |
| 3 | `seat.northeast-asia.joseon`（朝鲜王朝） | 1392 | 处境卡真实包面板 |
| 4 | `seat.west-asia-north-africa.umayyad-abbasid`（倭马亚—阿拔斯） | 750 | 卡上选入局年 750 显示真实包面板（canonical 默认 661 无包时提示年份缺口） |
| 5 | `seat.europe-mediterranean.prussia-germany`（普鲁士—德意志） | 1871 | 卡上选入局年 1871 显示真实包面板（canonical 默认 1713 无包时提示年份缺口） |
| 6 | `seat.andes-south-america.inca`（印加） | 1438 | 处境卡真实包面板 |
| 7 | `seat.australia-melanesia.aboriginal-australia`（澳大利亚原住民） | -10000 | 处境卡真实包面板 |
| 8 | `seat.sub-saharan-africa.asante`（阿散蒂，可选包） | 1700 | 处境卡真实包面板 |

产物：`dist/index.html` **2006.1 KB**（单文件离线）、`dist/dev.js` 2278.5 KB、`dist/styles.css` 39.0 KB。
> 未落盘的其它席位/入局年仍显示 **W2 缺口**（不是误报）。多入局年席只在其 pack 的 `entry_year` 有内容：卡上按所选年匹配，不匹配时提示“该入局年暂无 W2 席位包”并列出包覆盖的年份（如 prussia-germany@1871、umayyad-abbasid@750）；改选该年即显示真实内容。之后若有新包落盘，重新运行 `npm run v8:build` 会自动纳入（界面代码无需改动；smoke 的 W2 断言按 `SEAT_PACK_BUNDLES` 动态生成）。lead 集成时以当时 `build-info.seatPacks.present` 为准即可。

**冒烟** `node v8/src/ui/smoke.mjs`（`dist/index.html`，`file://`，1440×960 + 390×844）：
- **断言 102/102 通过；console error = 0；pageerror = 0；console warning = 0；界面文案禁词 = 0**。
- **W1 75 项断言全部保留通过**（E0–E9、筛 6 席/展开 27、○ 格、处境卡、进入/刷新、资料六卷、回应、六环、看世界、盟约、索引 120、沿土地、E0、商周前1046、dev.html、390 无溢出、W1 推进 1861→1862→1865 等）。
- **W2 新增断言（当前构建含真实包）**：
  - 非试点席（晚清自强，未含 pack）局面 `#w2-content` 显示 W2 缺口占位（“未载入 W2 试点席位包”）。
  - 秦汉 exemplar（`seat.east-asia-core.qin-han`，入局年 -221）：处境卡显示真实“W2 席位包（试点 · 真实内容）”面板（entry_card + 真实对象计数）；进入后无未就绪横幅；`#w2-content` 显示 `state.meta.content 已载入`（席位/入局年/档案 id）与真实对象计数（行动者 6 / 关系 3 / 机构 3 / 场域 2 / 传统 4 / 当下思潮 3 / 纲领 3 / 目标 claim 1 / 政策条款 2 / 义务 1 / 后果 1 / 事实 6 / 领域量 4）；壳头显示“W2 席位包已载入”；规则账目显示真实对象计数；局面列出 ≥2 组真实 state 对象清单。**推进一年：-221 → -220，新增 tickLog 4 条**——`execution`（clause.qinhan.junxian distorted；clause.qinhan.bianhu distorted；obligation.qinhan.grain-levy fulfilled）、`year`（运行阶段：流量(F)、思潮(I)、执行(P)）、`goal_check`（goal.qinhan.order untested）、`generation_check`；`counters.rules` 非零项真实展示（targets 3 / fulfilled 3 / distorted 2 / outcomes 2 / goalChecks 1 等）。
  - 资料·关系账 / 论说与思潮：显示 W2 真实 `state.relations` 与 `traditions/currents` 对象（计数 > 0）。
  - 刷新后：`state.meta.content` 从本地存档恢复（`#w2-content` 仍显示已载入；非重载空壳）。
  - 其余 7 席已纳入的试点 pack（inca、aboriginal-australia、prussia-germany、mongol-empire、joseon、asante、umayyad-abbasid）：逐个在处境卡（必要时切换入局年，如 prussia-germany→1871、umayyad-abbasid→750）确认显示真实“W2 席位包”面板（含 entry_card 字段与对象计数）；全部通过，已落盘包无 W2 缺口误报。
- 截图：`temp/v8-ui-dev/13-w2-card.png`、`13b-w2-seat-overview.png`、`13c-w2-archive-ideas.png` 等；`smoke-result.json` 含 `info.seatPacksPresent / w2Card / w2Panel / w2Tick / w2Advance / w2Year / otherPacks`。

**降级验证**（`temp/v8-ui-dev/w1shimtest` 副本；canonical + 13 区包 + 8 席包在、core 缺失，同一构建脚本 + W2 UI 复跑，2026-12-31 11:40）：构建成功（“内核：未落盘（已注入未就绪桩）”）；入口 10 门、13 个操作区可展开、13 个年代格真实区包内容正常；进入非试点席（晚清自强）后壳顶横幅“内核尚未接入…E_ENGINE_UNAVAILABLE”，时钟取 canonical 年份/年代档，`#w1-rules` 显示“内核未创建 state / W1 规则未接”，推进按钮 0，console error 0；W2 内容面板同样显示未创建 state 的占位（不造假）。试点席位包的处境卡面板只读内嵌 bundle，不依赖 core（同一构建内可读）。

**Node 侧补充验证（只读调用 data/engine，不改内核；用于确认“界面内嵌 bundle 与 data runtime 同形”可被引擎消费）**：对每个通过 `validateSeatPack` 的 pack 调 `buildSeatBundle(pkg, {libTraditions, libFormation})` → `createGameAsync({seatId, entryYear: seat.entry_year, seed: 7, content: bundle})` → `enableRules` → `advanceYear(1)` → `advancePeriod(1)`，全部 `state.meta.content` 存在、年份推进、tickLog 有真实记录：
- 秦汉：-221 → -200（推进一年再推进一拍后的年份）；全程执行 48 目标（履行 47／走样 42）、后果 42、goalChecks 2、period_settlement。界面单步（只推进一年 -221 → -220）时实测：执行 3 目标（2 条款 distorted + 1 义务 fulfilled）、goal_check 1 条（untested）、tickLog 4 条。
- 印加：1438 → 1440；执行 8 目标（履行 5）、后果 2、goalChecks 3、period_settlement。
- 澳大利亚原住民：-10000 → -9750（深时拍长 250）；执行 604 目标（履行 600）、后果 3、goalChecks 18、period_settlement。
- 蒙古帝国：1206 → 1220；执行 42 目标（履行 42）、后果 14、goalChecks 2、**phi 阶段真实评估 14 次**、period_settlement。
- 倭马亚—阿拔斯：750 → 760；执行 19 目标（履行 11）、后果 3、goalChecks 2、**phi 阶段 30 次**、period_settlement。
- 朝鲜王朝：1392 → 1400；执行 12 目标（履行 0）、后果 12、goalChecks 2、**phi 阶段 16 次**、period_settlement。
- 普鲁士—德意志（1871）：1871 → 1875；执行 4 目标（履行 4）、goalChecks 2、**phi 阶段 12 次**、period_settlement。
- 阿散蒂：1700 → 1710；执行 33 目标（履行 29）、后果 3、goalChecks 1、period_settlement。
（以上计数为引擎真实 `counters.rules`；**8 席全部 loaded=true、tickLog 有真实记录**；界面只把其中“工程验证面板的非零计数 + tickLog 摘要”展示出来。Node 侧没有逐席在浏览器里推进；浏览器 smoke 只对秦汉 exemplar 做“进入+推进一年”，其余 7 席做处境卡真实包面板验证。）

**未运行**：旧 v5 QA（按要求）、5 人实测、性能/史料核验（不属本批）。

## 6. 已知限制 / 说明

- **只覆盖试点**：W2 只落盘部分试点席位包（当前构建已纳入的见 `build-info.seatPacks.present`；writers 仍可能在后续落盘/修订）。未覆盖的席/入局年：处境卡显示 W2 缺口；进入后保持真实时钟 + W1 规则空阶段 + W0 结构占位，不造假内容。
- **一个 pack 只覆盖一个入局年**：多入局年席（如 倭马亚—阿拔斯、普鲁士—德意志）包只写一个 `entry_year`；界面按所选入局年匹配，不匹配时提示包覆盖的年份。
- **共享库 traditions/formation**：构建期已加载 `src/content/lib/registry.js` + `lib/traditions/index.js`（`TRADITIONS`）+ `lib/formation/index.js`（`FORMATION_SCHEMAS`），经 `createLibRegistry` 得到 `traditionsById/formationById` 并传给 `validateSeatPack` / `buildSeatBundle`；被 seat pack 引用的共享库 traditions 会自动并入 bundle.traditions（界面只内嵌该 bundle，不把 `lib/index.js`（含 `node:fs`）带进浏览器）。若共享库/registry 暂缺，构建期按空库处理并打印提示（此时只接受自带 traditions 的包）。
- **W2 规则是骨架 v2**：F 流量需内容里有 flowRules；I 思潮生成需 currentCandidates；G 目标检验用结构化 criteria/test_state（自然语言 criteria 保持 untested，不硬判）；结果是工程验证，不是完整六环/平衡/史实规律。P 的提案/采纳/改弦等 API 存在但界面**不提供**操作按钮（W3+）。
- **内部量不展示**：`lastSettlement` 的 pool/rates/gain/loss/delta、targets/fulfilled 等 `counters.rules` 只出现在明确标注“W1/W2 工程验证 / 规则计数（state.counters.rules）”的工程面板里；不外溢成玩家读数/进度条；资料卷只列对象与真实值带单位。
- **无内容时的推进**：与 W1 相同（只走时钟，执行/结算阶段 ran=true 但 0 条记录，tickLog 只有 year/period_settlement/generation_check），并在面板与结果条明确说明。
- **单文件体积**：随试点包内嵌增大（W2 当前约 1.4–1.8 MB 量级）；离线本地可接受；未做按需加载。
- **负面清单词**：W1 说明的 `forbiddenConcepts`（区域包“此档不生成的概念”）与席位包内可能出现的否定性清单（dossier 的 `must_not_collapse` / `avoid_list` 等）由数据层 lint 把关；界面以 `data-ui-scan="skip"` 标为内容层正文，不按界面文案词表扫描；若验收做整页禁用词 grep，仍需认可内容层否定清单例外（见 W1-ui.md §6）。
- **不改内容**：界面不改写/不补写任何 seat pack；`buildSeatBundle` 输出原样内嵌（仅构建期序列化为 JSON），内核初始化用的是它的深拷贝。

## 7. 文件地图（W2 新增/修改）

| 文件 | 作用 |
| --- | --- |
| `src/ui/seat-adapter.js`（新） | 读内嵌 `SEAT_PACK_BUNDLES`：`seatPackState / getSeatPack / getSeatPackFor / packEntryYears / packCounts / buildSeatContentBundle`（深拷贝）；只读、入局年匹配、无包 → null |
| `src/ui/seat-packs.generated.js`（新，自动生成） | 构建期用 `validateSeatPack` 准入 + `buildSeatBundle` 生成的内嵌 bundle JSON（`SEAT_PACK_BUNDLES`、`SEAT_PACK_FILES_PRESENT`）；勿手改 |
| `src/ui/state-views.js`（新） | W2 只读视图：`renderSeatPackCard`（处境卡 W2 包面板/W2 缺口）、`renderW2ContentPanel`（局面真实账目）、`stateConditionBlock / stateRelationBlock / stateIdeasBlock / stateGoalsBlock / stateArrangementsBlock / stateChronicleBlock`（资料六卷真实账目）；真实字段摘要与 W2 缺口占位 |
| `src/ui/enter-game.js` | `enterSeat`：按所选年 `buildSeatContentBundle` → `content` 传给内核；session 记录 `contentMode`；返回 `usedContent` |
| `src/ui/session.js` | 持久化 `contentMode` |
| `src/ui/views/situation.js` | 处境卡：`packSlotEl` + 入局年切换重绘；有真实包时隐藏旧 W0/W1 占位（`card-legacy`）；进入失败且带 content → 错误 + “不使用席位包，以 W1 行为进入”重试；底部/侧栏说明更新 |
| `src/ui/views/shell.js` | 壳头 W2 徽标；“你的执政席”用真实 `entry_card`；局面新增 `#w2-content`；资料六卷接各 `state*Block`；接入状态增 W2 行与新摘要；区域处境/区域包/W1 账目保留 |
| `src/ui/rule-views.js` | tickLog 支持 W2 `flow/phi/goal_check`（记录摘要，不显示内部量）；`ruleCountersLine` 改真实 key 动态枚举 + 中文标签；W2 新 key 标签；推进结果文案按内容/空阶段切换 |
| `src/ui/format.js` | `itemText` 优先字段加入 `note`（W2 内容对象更可读） |
| `src/ui/main.js` | 页脚改为 W0/W1/W2 分层说明 + W2 席位包席数；状态行更新 |
| `src/ui/styles.css` | 席位包面板/详情、W2 账目网格、对象列表、`card-legacy` 等样式（含 760/640 响应式） |
| `src/ui/smoke.mjs` | 新增 W2：非试点缺口、真实包卡片/进入/对象计数/tickLog/推进/资料卷/刷新恢复/其余包卡片面板；年份解析支持公元前 |
| `tools/build.mjs` | W2 生成 `seat-packs.generated.js`（加载共享库 registry → `validateSeatPack` 准入 + `buildSeatBundle` 内嵌 bundle）；`build-info.seatPacks`；构建日志；坏包跳过不拖垮构建 |
| `dist/index.html`、`dist/dev.js`、`dist/styles.css`、`dist/build-info.json` | 构建产物（最终按当前有效试点包重建） |
