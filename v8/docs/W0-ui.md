# W0 界面壳说明（v8.1 完整游戏 · 工程地基）

> 状态：**W0 工程地基界面壳**，不是完整界面，不是产品交付/原型/第一版。只搭真实入口、壳结构、canonical 真实名录与构建；六环数据、变化句、安排单、回应、世界志与 AI 世界待 W1+ 填入。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dev.html`、`v8/dist/**`、`v8/docs/W0-ui.md`。只读 `v8/src/core/**`、`v8/src/content/canonical/**`，未改它们，未动旧 v5（root `src/`、`index.html`、`tools/`、`tests/`）。

## 1. 产物与打开方式

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | **单文件离线壳**（约 277 KB；内联 JS + CSS 与 canonical、内核、禁词表 bundle）。可直接双击用浏览器打开（`file://`），无需本地服务、无外部资源。 |
| `v8/dev.html` | 开发入口：`<link href="./dist/styles.css">` + `<script src="./dist/dev.js">`（未压缩 bundle，约 348 KB）。先构建再打开。 |
| `v8/dist/build-info.json` | 构建信息：时间、产物大小、canonical/core 是否就绪、canonical 计数。 |
| `v8/src/ui/smoke.mjs` | **可选** Playwright 冒烟脚本（不参与打包；找全局 `@playwright/mcp` 的 Playwright 或 `PLAYWRIGHT_PATH`，找不到时打印 SKIP 且退出码 0）。 |

构建命令（从项目根 `projects/games/zhiguo` 运行）：

```powershell
npm run v8:build            # 等价于 node v8/tools/build.mjs
node v8/tools/build.mjs
```

可选冒烟（写出截图与 `smoke-result.json` 到 `temp/v8-ui-dev/`）：

```powershell
node v8/src/ui/smoke.mjs
# 或指定：node v8/src/ui/smoke.mjs --out <目录> --file <html>
```

## 2. 中性视觉与文风

- 中性灰白（`#f3f3f0` 底 / 白面板 / 墨色文字 / 灰蓝强调 `#1f4e63`）、无衬线系统字体、克制留白；**无古风官场词、无宋体、无朱砂**。
- 保留并呈现“**局面 / 资料 / 回应**”三界；不用框架，纯原生 ESM + DOM/CSS。
- 不做仪表盘、文明等级、支持度、组织度、进度条、科技树/未解锁树、排名、分数条、成功率。
- 禁止性显示词由 `v8/src/ui/forbidden.js` 兜底：直接导入 data-dev 的 `UI_FORBIDDEN_DISPLAY_TERMS`（`v8/src/content/terms/registry.js`，只读、纯 ESM），并追加界面侧扩展（文明等级、科技等级、时代进度、国力、民心、成功率、推荐、最优、胜利条件、发展度等）。开发调试时 `window.__ZHIGUO_DEBUG__ = true` 会扫描并 `console.warn`；Playwright 冒烟也会扫描全文并断言 0 命中。
- 未就绪/未填入一律标 **`W1+ 填入内容` / `W1+ 接入` / `W0 占位`** 的诚实标签；没有假按钮：禁用/未接入的能力用带说明的静态文本或 `<div aria-disabled>` 呈现，不伪装成可点控件。
- 页面常驻页脚声明 W0 边界；顶部有“W0 工程地基”徽标。

## 3. 入口流程（真实 canonical 驱动）

数据来自 `v8/src/content/canonical/index.js`（`SEATS` 120、`ENTRY_PERIODS` 10、`AREAS` 13、`AUDIT_REGIONS` 9、`SUBREGIONS` 54、`ERA_BANDS` 6、`WORLD_MODES` 3、`NETWORKS` 14、`COVERAGE` 78 格、`seatsForEntry()`），经 `v8/src/ui/data-adapter.js` 归一化；**未写死任何席位/名单**。

1. **年代门**：首页显示 E0–E9 十扇门（id、名称、约年、年代档、拍长）。十扇门都可直接进入，无先后与门槛；`#/e/E0`…`#/e/E9` 可深链。
2. **大区 / 年代画卷**：`#/e/E8` 等。显示当前年段标题、年代档、拍长（canonical `turnYears`）、`此年段共 N 席可入局，跨 R 个大区`，按**审核大区**（9 个）给筛选 chips；首屏默认从各大区轮流取 6 张处境卡（E0 仅 1 席时显示 1 张），可“展开全部 N 席”。年段没有入局席时诚实说明“以 AI 世界/复合内容存在”。
3. **○ 格说明**：按 canonical `COVERAGE`，把该年代档 `playable:false/status:'○'` 的操作区列出并注明“该档无起始席，以 AI 世界 / 复合内容存在，不是空缺”（如 E0/B0 的 12 个操作区、E1/B1 的 6 个）。不冒充可玩、不写成空白。
4. **处境卡** `#/card/<seatId>`：真实字段——姓名、一句话定位、入局年标签、大区/操作区/次区域、类型、**证据/复合标注**（`compositeMark`：none→史实骨架、mixed→复合处境（混合）、composite→复合处境）、`compositeProvenance`（有则显示）、来源/证据(`evidence`)、争议(`disputes`)、来源置信(`sourceConfidence`)；W0 这些数组/字段为空或 null 时显示“W1+ 填入 / 待 W1 填入”，不编造。  
   卡片正文（谁在台上、场域、盟约、等你失败的人、旧债、最紧的生产条件、暗流、可走的路、诸地）来自 `entry_card` 平铺或嵌套字段；**W0 canonical 未提供时显示 W1+ 占位**。  
   **入局年**：多入局年席（30 席有 `entryOptions`，如 商周：约前1250（商）/ 前1046（周））可在卡上选年；只有一个选项时只读显示。  
   **世界模式**：3 案（`historical_mixed` 默认、`fictional_composite`、`strict_real`），显示各自的 canonical 说明；点“进入此席”把所选入局年、世界模式与随机种子传给内核 `createGameAsync`（回退 `ensureCanonical` + `createGame`）。
5. **全部 120 席 · 索引** `#/index`：工具而非入口。按入局年段、审核大区、类型、关键词筛选；先列 60 行，“显示其余 N 席”可到 120 行；行点开进处境卡。不显示主名单/同批工程分组。
6. **沿一块土地 / 文明** `#/land`：按 9 个审核大区列出各自席位（数量、操作区、年份），点入后按年代档分组列出席位，再进处境卡。只按时间先后排列，不表示阶段高低。
7. **W1+ 才接入的入口**（以静态占位说明呈现，不提供假按钮）：从一道难处（需要“难处—席位”内容映射）、世界长卷（从最早入口的长时段压缩）。

当前数据实测（canonical w0-2026-12-31）：`seatsForEntry` E0=1、E1=10、E2/E3=25、E4/E5/E6=51、E7=33、E8/E9=27；120 席中 composite 6、mixed 26、none 88；多入局年席 30。

## 4. 进入后的壳

壳路由：`#/seat/<seatId>/<view>`，view ∈ `overview | archive/<vol> | response | rings | world | goals`。

### 4.1 壳头与导航
- 席位身份：姓名、一句话定位、审核大区/操作区/次区域、类型、证据标注。
- 世界状态（读内核 state；缺字段时写“—（内核待接入）”，不编造）：**当前年份、年代档（含拍长）、世代、世界拍（本档第 n 拍）、世界模式**。
- 内核未就绪时显示横幅：`内核尚未接入：本页只显示 canonical 的席位信息与 W0 壳` + 错误 code/原因 + 不编造数值的说明。
- 三界导航 **局面 / 资料 / 回应**；次级常驻 **六环全谱 / 看世界 / 执政盟约·议程**；“退出此席”清本地会话回入口（有确认框）。

### 4.2 局面（首屏骨架）
按 `experience-design-v81.md` 首屏结构搭骨架，**只列将有什么、W0 不编造**：
- **你的执政席**：谁在台上/场域/盟约/等你失败的人/旧债；`entry_card` 有真实字段则显示，否则 W1+ 占位。
- **本期在动**：4 条结构线框（生产/关系/思潮/目标 环标签 + “W1+ 填入：…事实、来源、谁在支撑/承受”），注明只列有变化的环、2–4 句、可点看“谁在动 · 来路 · 何时回账”（W1+ 接入）。
- **暗流**（2 条线框，已动多年不指本期）、**待定**（≤1 行线框）、**可走的路**（2–3 条线框；注明“暂不安排”是正式选项、W0 不提供安排/强推/落笔操作）。
- 常驻入口：六环全谱 / 关系账 / 执政盟约 / 看世界。
- **W0 接入状态**（可折叠 `<details>`，摘要行常显）：canonical 计数、内核是否接入及 state 字段、六环/变化句/安排单/回应占位说明、W0 已实现清单、适配提示（如有）。

### 4.3 资料（六卷，只读）
`生产条件`（人/器/知/合/地/安 六项问法与“本席事实 W1+”） · `关系账`（八列账表骨架 + 互养/互蚀 + 改约看最小差异） · `论说与思潮`（**三层：思想资源/传统、当下思潮/运动、纲领 program** + 文本与行旅） · `执政目标`（盟约/议程结构，链接到盟约页） · `安排与在办`（可走的路、安排单字段、条件五问、四类文字风险） · `世情与沿革`（诸地、列国与通道、世界志四层、**世界网络名录：canonical 14 条 · 6 族**真实数据）。

### 4.4 回应（反馈栏）
`因你 / 结构在动 / 另有他因` 三栏 + `未入账`；明确“回应是反馈栏，不是六环之一；事件/冲击（E）也不是环”。内容全部 W1+ 占位。

### 4.5 六环全谱
固定六项：①生产条件（F）②关系账（R）③思潮（I）④执政目标（G）⑤政策·安排（P）⑥行动者/回返（A）；每项写“记录什么”的结构说明 + “本席账目 W1+ 填入”。副标题与注：`F→I→G→P→R→F；行动者 A 连接并见证回返`、`A 不是第六因`、`E 与回应不是环`、`全谱常驻含未变之环`。

### 4.6 看世界 / 执政盟约·议程
- **看世界**：本政体诸地 / 列国关系（reach 四档）/ 世间在动（`[外生][传播][远方][战和][迁徙][疫病]` 标签）/ 未闻·不可通；注明只在所知范围内展开、不能操作远方。
- **执政盟约·议程**：盟约（拥戴你的是/你答应/等你失败的人/期限·判准/张力）、议程（每项字段结构，2–4 项 W1+）、可做的四类动作（选主线·组合 / 公开解释 / 偏离 / 公开改弦，W1+ 接入，无按钮）；注明无“达成目标即通关”。

## 5. 接口对接（只读；未改他人文件）

### canonical（实际落盘字段，经 `data-adapter.js` 适配）
- 消费：`SEATS`（id、name、areaId、subregionIds、entryYear、entryYearLabel、entryOptions[{year,label,bandId}]、entryPeriods、availableBands、type、typeLabel、summary、compositeMark、compositeProvenance、realNameStatus、evidence、disputes、sourceConfidence）、`ENTRY_PERIODS`（id/year/bandId/label）、`ERA_BANDS`（startYear/endYear/turnYears/name）、`AREAS`（id/name/auditRegionId/auditRegionName）、`AUDIT_REGIONS`、`SUBREGIONS`、`WORLD_MODES`、`NETWORKS`（familyName/name）、`WORLD_META`、`COVERAGE`、`seatsForEntry()`。
- 兼容别名与缺失检测：字段名变了/缺了会尽量回退，并在 `model.issues` / “W0 接入状态”里显示提示；canonical 未落盘时显示“canonical 数据层尚未就绪”，**不写死假席位**。
- 玩家呈现**不使用** `listGroup`/`roster`（主名单/同批仅工程分组，界面任何位置都不显示）。
- 未消费（W1+）：完整 `entry_card` 之外的目标/思潮/关系/政策/行动者/事件对象、AI 实体明细、successor edges、动态世界网络。

### 核心（`v8/src/core/index.js`）
- 只读调用：`createGameAsync({seatId, entryYear?, worldMode?, seed?})`（失败回退 `ensureCanonical()` + 同步 `createGame`）、`serializeGame(state)`、`loadGame(json)`；读取 `state.currentYear/time{year, bandId, bandName, generation, periodIndex, bandPeriodIndex}/worldMode/seatId/entryYear/entryPeriod/status/seed/meta.engineVersion/meta.schemaVersion`。
- 会话：localStorage（`zhiguo.v8.w0.session.v1`）存 seatId、入局年、世界模式、seed 与内核存档字符串；刷新后 `loadGame` 还原 state；存储不可用/过大时退回仅存身份（刷新时同 seed 重建）。世界模式选择存 `zhiguo.v8.w0.mode.v1`。
- 未调用（W1+ 接入）：`advanceYear/advancePeriod/advanceToYear/advanceBeat`、`getClock/getSummary/canAdvance`、LOD、钩子/查询。W0 **无**“结束本期/静观/安排/强推”等操作按钮，等待 W1+ 规则接入后再做。
- 多入局年席：UI 传所选年；若内核抛 `E_ENTRY_YEAR_MISMATCH` 且所选年≠基准入局年，卡片内显示错误并提供“改用基准入局年重试”。

### 构建（`v8/tools/build.mjs`）
- esbuild（根 `node_modules`，未新增依赖）→ `dist/index.html`（`iife`，压缩，JS + CSS 内联；`</script`、`<!--` 做安全转义）+ `dist/dev.js`（未压缩）+ `dist/styles.css` + `dist/build-info.json`。
- 可选源插件：`src/content/canonical/index.js`、`src/core/index.js` 缺失时注入 `{__missing,__reason}` 桩；canonical 落盘后重新构建即接上（内核里对 canonical 的动态 import 也走同一解析）。
- 构建时打印 canonical 计数并校验 `SEATS=120`（不符只告警）；实测 bundle **0 warnings、0 errors**。

## 6. 已验证 / 已做 / 未做

### 已验证（2026-12-31，本机 Node v24.14.0 / esbuild 0.28.2 / Playwright 1.63.0-alpha）
- `node --check`：`src/ui` 下 13 个 `.js` 全部通过；`node v8/tools/build.mjs` 成功（0 warnings），产物见上。
- `node v8/src/ui/smoke.mjs`（对 `dist/index.html`，1440×960 + 390×844，`file://`）：**51/51 断言通过；console error = 0；pageerror = 0；显示禁词命中 = 0**。覆盖：E0–E9 门与席数（E0=1、E8=27）、大区筛选、展开 27 席、○ 格说明、处境卡/3 世界模式/多入局年、进入此席（内核真实 state：年份/年代档/世代/世界拍/世界模式）、刷新恢复、资料六卷切换、回应三栏、六环 6 项、看世界、盟约、索引 120 席/搜索/大区筛选/“显示其余”、沿土地 9 大区、E0 入局、商周选“前1046（周）”入局得到公元前 1046 年、dev.html 打开、窄屏无横向溢出。
- 适配层 Node 直读：`model.ok=true`，120/13/9/54/6/10/14/3/78，`issues=[]`。
- 降级（在 `temp/v8-ui-dev/shimtest` 的界面副本上，用同一构建脚本）：
  - 缺 core（canonical 在）：构建成功；入口 10 门/6 卡正常；进入后壳顶显示“内核尚未接入…E_ENGINE_UNAVAILABLE”，时钟显示 canonical 年份与年代档，世代/世界拍为“—（内核待接入）”，占位诚实，console error = 0。
  - 缺 canonical 与 core：构建成功；首页显示“canonical 数据层尚未就绪”，doors=0、seatCards=0、indexRows=0（无假席位），console error = 0。
- 未运行旧 v5 QA（按要求）。未做 5 人可读性/首屏字数实测（W0 数据未填，测的是占位，不作为校准结论）。

### 已做
- 入口：E0–E9 → 年代画卷（大区筛/6 席平衡/展开全部/○ 格说明）→ 处境卡（真实字段 + 复合标注 + 来源/证据/争议字段占位 + 入局年/世界模式选择）→ 进入此席。
- 工具：全部 120 席索引（筛选/搜索/分页加载全部）、沿一块土地（9 大区 → 按年代档列席）。
- 壳：壳头真实时钟字段（来自内核 state）、局面首屏骨架、资料六卷、回应三栏+未入账、六环全谱、看世界、执政盟约·议程、退出此席、会话持久化、内核未就绪横幅。
- 构建：单文件离线 `dist/index.html`、开发入口 `dev.html`、降级桩、构建信息；可选 Playwright 冒烟。
- 文档：本文件。

### 未做（W1+）
- 六环真实账目/数据、变化句/暗流/待定/可走的路内容、安排单与四类风险判定、强推、回应/来路/去向、世界志、思潮三层/关系账/生产条件/目标/政策的真实内容与交互。
- 时间推进类操作（结束本期、静观、拍内摘要、年步事件窗、节点）、盟约的解释/偏离/改弦、继任/换席、退席/失败史评、20 世纪扩展。
- “从一道难处”入口、世界长卷、真正的 AI 世界与按可见性过滤的世界网络、LOD、史料校对与真实人物文本、120 席完整档案。
- 多语言、打印/导出、更细的无障碍审计（仅做了语义标签、焦点样式、对比与窄屏冒烟）、真机/广浏览器矩阵。

## 7. 文件地图（新增/修改）

| 文件 | 作用 |
| --- | --- |
| `src/ui/main.js` | 启动、hash 路由分发、顶栏/页脚、加载与错误兜底 |
| `src/ui/router.js` | `parseHash/hashFor/navigate`（file:// 可用） |
| `src/ui/session.js` | 会话（localStorage）、种子、模式、内核错误 |
| `src/ui/enter-game.js` | 进入席位：调用内核、落会话、基准年重建 |
| `src/ui/data-adapter.js` | canonical 只读适配（别名/计数/缺失检测/○ 格） |
| `src/ui/engine-adapter.js` | 内核只读适配（createGameAsync→回退；序列化；state 描述） |
| `src/ui/format.js` / `dom.js` / `components.js` / `forbidden.js` | 格式化、DOM 工具、部件、禁词自查（forbidden 导入 data-dev 的 `UI_FORBIDDEN_DISPLAY_TERMS` 并追加界面兜底词） |
| `src/ui/views/entry.js` | 年代门、年代画卷、索引、沿土地 |
| `src/ui/views/situation.js` | 处境卡 |
| `src/ui/views/shell.js` | 壳头/导航与 局面/资料/回应/六环全谱/看世界/执政盟约·议程 |
| `src/ui/styles.css` | 中性样式（内联进单文件；dev.html 用副本） |
| `src/ui/smoke.mjs` | 可选 Playwright 冒烟（主 bundle 中不引用） |
| `tools/build.mjs` | esbuild 构建 + 可选源桩 + build-info |
| `dev.html` | 开发入口 |
| `dist/index.html`、`dist/dev.js`、`dist/styles.css`、`dist/build-info.json` | 构建产物 |

## 8. 已知限制（诚实）

- W0 canonical 的 `entry_card` 正文、`evidence/disputes/sourceConfidence` 为空，所以入口卡与壳内六环/资料区绝大多数是**结构占位**；这不是内容缺失的借口，只是 W0 边界。
- 世界模式 `fictional_composite` / `strict_real` 在 W0 只作为参数传给内核并在壳头显示模式名；席位名称/史料与内容并未按模式切换（W1+）。
- `entryPeriods` 语义按 canonical：入局年段可选席＝`availableBands` 含该段年代档的席位（含仍在位的席）；所以同一席会出现在多个年代门；实际起始年用该席 `entryOptions` 中的入局年，而不是做“年代门→强制改年”。
- 索引/沿土地/壳内数据依赖 canonical 的现有字段；若字段改动，适配层可能回退为占位并在“W0 接入状态/适配提示”与 console 中可见，需要 W1+ 前对齐。
- 单文件 `dist/index.html` 为压缩产物；调试请用 `dev.html` + `dist/dev.js`。
- 冒烟脚本依赖本机全局 Playwright，不是 CI 必过测试；未加入 `v8/tests`（不在本角色写范围）。
- 未对 5 人可读性/首屏字数预算做实测；W1+ 填入内容后需按 `experience-design-v81.md` §4.5 校准。
