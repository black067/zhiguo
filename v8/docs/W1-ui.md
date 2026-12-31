# W1 界面增量说明（v8.1 · 区域包接入 · 规则状态 · 工程验证推进）

> 状态：**W1 工程地基的界面增量**，不是完整界面、不是产品交付/原型。W0 的入口/壳/索引/沿土地全部保留且未回归；本批把 **W1 区域包** 与 **W1 规则骨架的真实 state/tickLog** 接进壳，并加了一个**受控的“推进一年/推进一拍（W1 工程验证）”**入口。席位档案、六环完整内容与玩法操作、安排单、回应、世界志、AI 世界仍待后续批次。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W1-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）。任务：`tree=tree-3aae04c0d5578fa1` / `task=w1-ui`。

## 1. 打开方式与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS + CSS；含 canonical、W1 区域包（随落盘数变化）、core、规则层、禁词表）。双击用浏览器打开（`file://`），无需服务。 |
| `v8/dev.html` | 开发入口：`dist/styles.css` + 未压缩 `dist/dev.js`。先构建。 |
| `v8/dist/build-info.json` | 构建信息；W1 起新增 `areaPacks{expected,present,missing,skipped}`（`skipped` 记录存在但未通过校验/不可读而未纳入的包）。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根运行）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟；截图与 smoke-result.json 在 temp/v8-ui-dev/
```

**build.mjs 的 W1 变更**：
- 构建前生成 `v8/src/ui/area-packs.generated.js`（自动生成，勿手改）：只静态导入 `v8/src/content/packs/areas/oz-XX.js` 中**存在、能成功 import 并导出区域包、且通过 data-dev `validateAreaPack` 校验**的文件（与 registry 的“有效包”口径一致）。缺失/语法错/校验不通过的包跳过（构建日志给出提示，**不拖垮整套构建**），界面在对应区显示 “W1 区域包未落盘” 缺口占位，不造假内容，也避免含禁用显示词的 invalid 包漏进界面。
- `dist/build-info.json` 记录区域包落盘/缺失情况；构建 stdout 打印 `区域包（W1）：已落盘 x/13 区…`。
- 其余同 W0：esbuild `iife`，单文件内联；`canonical`/`core` 缺失时仍注入未就绪桩。

## 2. 计划 1：入口“年代画卷”接入 13 区包（只读）

数据：`v8/src/content/packs/areas/oz-XX.js`（writers 产出）→ 构建期静态导入 → `v8/src/ui/area-adapter.js` 用 data-dev 的 `normalizeAreaPack()`（`v8/src/content/packs/area-pack.js`，纯 ESM）归一化。**不执行** data-dev 的 `area-loader.js`/`registry.js`（它们依赖 `node:url` 与动态路径 import，不能进浏览器 bundle；校验/加载报告仍以 data-dev 的 `npm run v8:lint`/registry 为准）。界面只读，不改包。

### 2.1 入口：`#/e/<E段>` → 面板“本年段 · 区域处境（W1 区域包）” `#region-cells`
- 标题：`{年段名} · 区域处境（W1 区域包）`；副题注明年代档与“按 13 个操作区读该档年代表”。
- 汇总行：`W1 区域包：已落盘 x/13 区；本档 Bn 已写 y 区；本档未落盘：…`。
- 13 个 `<details>`（操作区，按 canonical 顺序），`<summary>` 显示：操作区名（+审核大区）· **覆盖徽标** · 该格标题（或“W1 区域包未落盘”+ `W1 缺口` 标签）。
  - 覆盖徽标来自 canonical `COVERAGE`：`● 本档有起始席` / `○ 本档无起始席 · AI/复合内容`；○ 格展开时再显示 canonical 的 `note`（“该档无起始席：仅有完整 AI 世界/世界网络/复合处境内容”）。**不写成可玩、不写成“未解锁”**。
- 展开后（`areaCellBody`）只显示包里真实写了的字段，缺字段显示“该格未写…（W1 作者稿待补）”，缺包显示“该操作区此档的区域包未落盘 / W1 缺口”：
  - 标题、年代范围、复合徽标（`composite.is`：true 复合处境 / false 史实骨架 / 缺失→“复合标注待补（W1）”）
  - `summary`
  - `composite.note / attested / composite_part`
  - **当时条件**（`activeConditions`）
  - **当时可出现的观念 / 思潮实例（本地命名）**（`positiveExamples`：name — context；载体 carriers）
  - **此档不生成的概念（反时代错置）**（`forbiddenConcepts`）
  - **过渡条件（到下一档要满足什么；不是自动升级）**（`transitionConditions`）
  - **来源**（`sources`：title — note）
  - `gap`（若包声明了缺口）
- 入口世界画卷面板内新增“看本年段的区域处境（W1 区域包）↓”按钮（滚动到 `#region-cells`）。
- 席位卡、大区筛选、展开全部、○ 格说明、索引、沿土地、处境卡等 W0 行为不变。

### 2.2 壳内：资料 · 六卷 → 世情与沿革
- 新增面板 **“区域处境 · {操作区名} · {当前年代档}（W1 区域包）”**：席位所在操作区 × 当前年代档（`state.time.bandId`；无 state 时用席位入局档）的同一套 `areaCellBody`；缺包 → W1 缺口占位；○/● 徽标与覆盖说明同入口。
- 由 `seatRegionBlock(seat, bandId)`（`v8/src/ui/area-views.js`）渲染；随内核实钟推进（band 变化）自动换档。

## 3. 计划 2：壳内显示 W1 规则状态与真实账目

只读 state 字段（引擎 `v8/docs/W1-engine.md` 约定）：`state.rules{enabled, version, installedAtYear}`、`state.counters.rules{...}`、`state.tickLog`（`year` / `period_settlement` / `generation_check` / `execution` / `settlement`）、`state.policies{clauses,commissions}`、`state.obligations`、`state.relations`、`state.outcomes`、`state.status`、`state.log`。**不展示** `state.relations[id].lastSettlement` 的 pool/rates/gain/loss/delta（引擎注明是内部模拟摘要，不是玩家读数；界面不把它当读数/进度条）；只在 `tickLog` 中显示证据性摘要（如“执行阶段记录 · N 条”“结算阶段记录 · N 条”）。`state.outcomes['h.N']` 若存在，显示其 `text_concise || text_explicit`（真实文本，最多 5 条）。

### 3.1 局面：`#w1-rules` 面板“W1 工程验证 · 规则与推进”
- 规则层：`已启用 · w1-rules-1` / `未启用（W0 行为）· 可用版本 …`。
- 规则计数（`state.counters.rules` 原样只读）：执行目标/履行/未履行/走样/到期、义务拖欠/违约、关系结算段数/期结算数、结果数、今潮受阻等。
- 账目：政策条款（执行组织）· 义务 · 关系 · 结果；`tickLog N 条（年度 / 期结算 / 执行记录 / 结算记录）`。
- 无内容时明确写：政策条款、义务、关系、结果均为 0；推进时执行/结算阶段会运行（`ran=true`）但不产生记录，**界面不会为此展示任何“六环结果”**。
- 可折叠 `最近 tickLog（真实记录，共 N 条）`：每条一行中文摘要（年度 tick 运行了哪些阶段；期结算的拍范围；执行/结算记录条数；代检查）。
- 内核未就绪/无 state：显示“内核未创建 state：W1 规则账目与推进不可用 / W1 规则未接”，不提供推进。
- 内核未导出 `enableRules`/`advanceYear`/`advancePeriod` 时：显示“W1 规则 API 未接”，不提供推进。

### 3.2 资料 · 安排与在办：新增“W1 规则账目（只读 · 真实 state）”面板
- 同一 `renderRuleLedger(state)`：规则层、规则计数、政策/义务/关系/结果数量、tickLog 统计、H 后果文本（若有）、可折叠最近 tickLog；无 state → W1 规则未接占位。
- 其后的“可走的路 / 安排单 / 条件五问 / 四类文字风险”仍是 W0/W1 占位（**没有**安排/强推按钮）。

### 3.3 接入状态（局面底部 `<details>`）
- 摘要行：`canonical 120 席 · 内核已接入/未就绪 · W1 区域包 x/13 区 · 六环完整内容与玩法操作待后续批次填入`。
- 展开含：canonical 计数、内核、W1 区域包接入文本（`areaStatusText()`：已落盘/缺失/不可读）、W1 规则层（启用与否、tickLog 条数、政策/义务/关系/结果数、或 API 未接）、六环完整内容仍占位说明、W0 已实现清单。

## 4. 计划 3：受控“推进一年 / 推进一拍（W1 工程验证）”

- **前提**：内核同时导出 `enableRules` + `advanceYear` + `advancePeriod`（`engineStatus().rulesApi === true`），且有 state；否则**不渲染**推进按钮，只显示“W1 规则 API 未接 / 内核未创建 state”占位。W1 已满足，所以当前按钮出现。
- 点击行为（`advanceGameSafe(state, kind)`）：
  1. 调用 `enableRules(state)`（幂等；首次会注册 execution/periodSettlement 钩子并置 `state.rules.enabled=true`、`installedAtYear`；刷新后模块态丢失也会重新注册）。
  2. 调用内核确定性 tick：`advanceYear(state,{years:1})` 或 `advancePeriod(state,{periods:1})`（＝世界拍；B0 250 年至 B5 5 年）。
  3. 仅接受真实返回值：`state.currentYear`、`state.time`（年代档/世代/世界拍）、`state.tickLog` 增量、`state.counters.rules`；把新 state 重新序列化进本会话 localStorage（`serializeGame`），刷新后 `loadGame` 恢复（含推进后的年份与 tickLog）。
- 结果条（`.advance-result`）用**实际数值**显示：`上次操作：推进一年/一拍 · 时钟 X → Y · 新增 tickLog N 条 [· 本次起启用 W1 规则钩子]`；无内容时追加“本席无内容包：无政策/义务/关系记录（骨架真实结果）”。失败显示错误 code/原因，不伪造成功。
- `state.status === 'terminal'`（终年 1900）：按钮 disabled，并显示“已到终年，不再推进”。
- **没有**：落笔/结束本期/静观/节点/安排/强推/盟约操作/假按钮；没有历史模拟“结果”文本或政策/义务/关系的编造条目。
- 备注：`advancePeriod` 在 B5 会一次推进到下一世界拍边界（例如 1862 → 1865，含中间年度 tick），这是内核 W0 时钟语义；按钮文案写“推进一拍”、面板写清“世界拍”。

## 5. 验证记录（2026-12-31，本机 Node v24.14.0 / esbuild 0.28.2 / Playwright 1.63.0-alpha）

**最终构建**（以 `v8/dist/build-info.json` 为准）：`npm run v8:build` exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 大区 / 54 次区域 / 6 档 / 10 段 / 14 网络 / 3 模式 / 78 格；W1 区域包 **13/13 区纳入**（`OZ-01`…`OZ-13`，78 个年代格＝60 ●／18 ○；build-info `skipped=0`；data-dev registry 同口径 13 valid / 78 对齐）。产物：`dist/index.html` **896.7 KB**（918,191 字节，单文件离线）、`dist/dev.js` 1073.1 KB、`dist/styles.css` 37.5 KB。
> 准入过程留档：构建期用 `validateAreaPack` 检查时，`oz-13.js` 曾因 B0 文案含“解锁/未解锁”被跳过（界面显示 W1 缺口，未把该词漏进界面）；writer 修复后重建，13/13 纳入、`skipped=0`。

**冒烟** `node v8/src/ui/smoke.mjs`（对 `dist/index.html`，`file://`，1440×960 + 390×844）：
- **断言 75/75 通过；console error = 0；pageerror = 0；console warning = 0；界面文案禁词（合并 data-dev `UI_FORBIDDEN_DISPLAY_TERMS` + 界面扩展）= 0**。
- W0 断言全部保留并通过：E0–E9 门与席数（E0=1、E8=27、E9=27）、9 审核大区筛选、展开 27 席、○ 格说明（E0 的 12 个操作区）、处境卡/3 世界模式/证据复合标注、进入此席（真实 state 年份/年代档/世代/世界拍/世界模式）、资料六卷切换、回应三栏、六环 6 项、看世界、盟约、索引 120 席/搜索/大区筛选/“显示其余”到 120 行、沿土地 9 大区、E0 入局、商周选“前1046（周）”入局、dev.html、390 窄屏无横向溢出、刷新恢复。
- W1 新增断言：
  - 年代画卷含 `#region-cells` 区域处境面板，13 个操作区可展开；已落盘区数＝构建导入的包数（最终 13/13）、本档 B5 已写 13 区＝实际渲染 `.area-cell` 数 13；E0 的 13 个摘要中 12 个 ○ 操作区显示“本档无起始席 · AI/复合内容”；真实包格子含摘要/当时条件/观念实例/不生成概念/过渡条件/来源（样例取自 `OZ-01` B5）；缺包分支的占位文案（“W1 区域包未落盘 / W1 缺口 / 尚未落盘或不可读取”）在 12/13 阶段实测通过，13/13 后该分支不触发（缺包时仍生效）；区域包正文按数据层显示禁词表无命中（否定清单 `此档不生成的概念` 除外，见 §6）；窄屏 390 展开区域格无横向溢出。
  - 资料·世情与沿革含 `.seat-region-panel`（真实内容或 W1 缺口占位）；`资料·安排与在办` 含“W1 规则账目（只读 · 真实 state）”。
  - 局面含 `#w1-rules` 面板、规则账目字段齐全、无 `null/undefined` 字样；点击“推进一年（W1 工程验证）”：年份 1861→1862（+1）、`state.rules` 启用（`已启用 · w1-rules-1`）、tickLog 条数增加、结果条显示真实“新增 tickLog N 条”；再点击“推进一拍（W1 工程验证）”：年份 1862→1865（世界拍边界），tickLog 继续增加；刷新后推进后的年份从本地存档恢复（年份保持 1865）。
  - 无内容时推进结果与面板明确“无政策/义务/关系记录（骨架真实结果）”；未出现任何虚构六环内容。
- 截图与 `smoke-result.json`：`temp/v8-ui-dev/`（`02c-region-cells.png`、`04b-overview-w1-advance.png`、`05b-archive-arrangements.png` 等）。

**降级验证**（`temp/v8-ui-dev/w1shimtest` 的界面副本、同一构建脚本；canonical + 13 区包在、core 缺失）：构建成功（日志：“内核：未落盘（已注入未就绪桩）”）；入口 10 门、13 个操作区可展开、13 个年代格真实区包内容正常渲染（最终 13/13 区）；进入此席后壳顶显示“内核尚未接入…E_ENGINE_UNAVAILABLE”，时钟显示 canonical 年份/年代档，世代/世界拍为“—（内核待接入）”；`#w1-rules` 显示“内核未创建 state / W1 规则未接”，**推进按钮数 = 0**；console error = 0。
（W0 的 canonical+core 双缺失路径沿用 W0 逻辑：显示“canonical 数据层尚未就绪”，0 假席位；本次未重复跑。）

**未运行**：旧 v5 QA（按要求）；5 人可读性实测（W1 内容仍在生产，不作为校准结论）。

## 6. 已知限制 / 需要 lead 知道的点

- **区域包正文与界面禁词**：writers 的 `forbiddenConcepts`（“此档不生成的概念（反时代错置）”）里**必然出现**“文明等级、自由主义、民族主义…”等词作为否定清单；数据层 `validateAreaPack` 按设计**不扫** `forbiddenConcepts` 字段，界面把该清单原样展示在“此档不生成的概念”下并加 `tag-outline` 样式。若验收用“整页 innerText 禁用词 grep”，会命中这些否定清单词（如“文明等级”）；建议要么**认可否定清单为例外**，要么让 writers 改写为不含禁用词的表述（如“以等级排列文明”）——界面不改包内容。冒烟的界面禁词审计按组件口径排除 `[data-ui-scan="skip"]`（`.area-cell` 正文），区域包正文另按数据层 `UI_FORBIDDEN_DISPLAY_TERMS` 审计且排除 `.area-forbidden` 否定清单。
- **无内容时规则只走时钟**：W1 席包/档案未落盘，真实席位进入后 `policies/obligations/relations/outcomes` 全空；受控推进只验证时钟 + 钩子 + tickLog，**不产生**六环结果。W1 规则是骨架（通用占位系数，不是平衡/史实规律）；未接 AI/完整六环。
- **内容/关系内部量不展示**：`lastSettlement` 的 pool/rates/gain/loss/delta 未作为玩家读数展示；`counters.rules` 仅在明确标注“W1 工程验证 / 规则计数（state.counters.rules）”的工程面板里作为原始计数出现。
- **规则启用范围**：仅对点击过推进的当前会话 state 置 `rules.enabled=true`；其他 state 若未启用仍是 W0 行为。`enableRules` 是进程级注册钩子，但钩子只对 `rules.enabled` 的 state 生效（引擎设计）。
- **`advancePeriod` 语义**：推进“一拍”＝世界拍（按档 250/50/25/20/10/5 年），不是“本席一期/落笔”；不是完整玩法。
- **区域包校验**：构建期按 data-dev `validateAreaPack` 准入（校验不通过的包不纳入 bundle，界面显示 W1 缺口，`build-info.skipped` 记录原因）；运行时 UI 只做 `normalizeAreaPack` 归一化展示，不在浏览器里重复跑校验。最终以 data-dev 的 `v8:lint`/registry 为准（当前 13 valid / 78 对齐）。
- **AI 实体 / 继任图谱**：canonical W1 已有 `AI_ENTITIES` 72 个、`SUCCESSOR_EDGES` 480 条；本界面任务只接区域包与规则状态，**未**在世界志/列国/退席界面呈现（属 W4 界面范围）；未伪造任何 AI/继任条目。
- **单文件体积**：区包与规则层内联后 `dist/index.html` 约 1 MB（离线本地文件，可接受）；若需减体积可把区域包拆为按需加载（W1 不做）。
- **W0 文档**：[W0-ui.md](W0-ui.md) 是 W0 时点快照（不含 W1 的区域包/规则面板与最新文件计数）；本文件为 W1 增量说明。

## 7. 文件地图（W1 新增/修改）

| 文件 | 作用 |
| --- | --- |
| `src/ui/area-adapter.js`（新） | 读 `area-packs.generated.js` → `normalizeAreaPack` → `areaState / getAreaCell / getAreaPack / coverageOf / zoneNameOf / areaStatusText`；只读、缺失记录 |
| `src/ui/area-views.js`（新） | `coverageBadge / areaCellBody / renderYearRegions / seatRegionBlock`（区域包只读视图；缺包/缺字段 W1 缺口占位） |
| `src/ui/area-packs.generated.js`（新，自动生成） | 构建时按已落盘 writer 区包重写的静态导入表；勿手改 |
| `src/ui/rule-views.js`（新） | `ruleSnapshot / tickLine / renderRuleLedger / renderW1Panel`（W1 规则账目 + 受控推进） |
| `src/ui/engine-adapter.js` | 合并镜像内核新导出；`engineStatus` 增 `rulesApi/rulesVersion/hasEnableRules/hasContentInit/hasAdvanceYear`；新增 `advanceGameSafe(state, kind)`（enableRules + advanceYear/advancePeriod，返回真实 tick 增量） |
| `src/ui/views/entry.js` | 年代画卷追加 `renderYearRegions(period)`（`#region-cells`）与“看本年段的区域处境”按钮 |
| `src/ui/views/shell.js` | 局面追加 W1 面板与 W1 接入状态行；资料·世情与沿革追加 `seatRegionBlock`；安排与在办追加 W1 规则账目；`renderArchive/renderOverview` 传入 state/bandId/ui/rerender |
| `src/ui/main.js` | `renderShell` 传入 `ui` 与 `rerender`；页脚/状态改为 W0/W1 分层说明并显示区域包落盘数 |
| `src/ui/forbidden.js` | 合并 data-dev `UI_FORBIDDEN_DISPLAY_TERMS` + 界面扩展；`scanElementText` 跳过 `[data-ui-scan="skip"]`（区域包正文由数据层 lint 把关） |
| `src/ui/styles.css` | 区域包面板/年代格/详情、W1 规则面板/账目/tickLog/推进结果条样式（响应式含 640px） |
| `src/ui/smoke.mjs` | 新增 W1 断言（区域包真实内容/缺口、○ 格、规则账目、推进一年/一拍、tickLog 增量、刷新持久化、W1 降级） |
| `tools/build.mjs` | 构建前生成区域包导入表（坏包跳过）；build-info 增 `areaPacks`；日志打印区域包落盘情况 |
| `src/content/packs/areas/oz-XX.js`（writers；不属于本角色） | 区包正文由 writers 写入；本角色只读（构建期静态导入、运行时 `normalizeAreaPack`） |
| `dist/index.html`、`dist/dev.js`、`dist/styles.css`、`dist/build-info.json` | 构建产物（已按最终 13 区包重建） |
