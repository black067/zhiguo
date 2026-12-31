# W0 集成验收记录（2026-12-31）

> **W0 是完整游戏工程的地基，不是产品交付、不是切片/原型。** 旧 v5 仍在仓库根，可玩成品未变。完整游戏（W1–W6）尚未完成；本记录只证明 W0 的代码、数据与工具已落盘并跑通。
> 用户已拍板：真实历史为主干＋明确标注复合处境；多完整起始＋同一世界时间轴＋单席继任/换席；主盘约前10000–1900＋20 世纪 1914–2000 完整设计扩展包；真实条件＋反事实分叉。A 全景、目标 b、结局 d、思潮情境化（反固定家族/反严格量化）不变。

## 1. 交付物（均在 `v8/`）

- **canonical 机器数据**：`v8/src/content/canonical/**`（`index.js`+areas/timeline/networks/modes/ai-entities/successor-edges/coverage/_seat+13 个区席文件）；`v8/docs/W0-canonical.md`。
  - 计数实测：9 审核大区 / 13 操作区 / 54 次区域 / 6 年代档 / 10 入局年段 / **120 可玩席（64 主名单＋56 同批）** / 14 网络（6 族） / 78 格 **60●/18○**（每档 1,7,13,13,13,13）；欧洲—地中海 15/120＝12.5%；每区席数 8,8,10,10,9,12,15,13,10,7,9,3,6；`validateCanonical()` ok。
  - `world_mode` 三案；真实/复合字段 `compositeMark`、`compositeProvenance`、`evidence[]`、`disputes[]`、`sourceConfidence` 为 W0 占位（W1 填）；`AI_ENTITIES` 仅计划/空清单（60–80，W1+），`SUCCESSOR_EDGES` 5 样例（450–600，W1+）。
  - 真实条目：seat 全 120 可枚举、多处入口年（如唐—宋 960、英格兰 1688）；已知口径：拉皮塔—新几内亚 primary OZ-12、跨挂 OZ-13，覆盖统计计入 cross；W0 未做完整 dossier/六环初值/18 个○格 full 内容。
- **schema / 反例 / 覆盖工具**：`v8/src/content/schema/**`（kernel/common/hooks/objects/index；17 对象）、`v8/src/content/validate.js`、`v8/src/content/terms/registry.js`（36 术语：A3/B17/C16）、`v8/content-fixtures/**`（正例 18、反例 60、canonical-test）、`v8/tools/lint-content.mjs`、`v8/tools/coverage.mjs`、`v8/tests/content-*.test.mjs`（4 文件 60 测试）、`v8/docs/W0-data.md`。
  - `tradition`（长期思想资源）/`current_idea`（当下思潮）/`program`（纲领）/`goal_cluster`（含 `program_refs`）等最小 schema；`canGenerateCurrent` 五步闸；反时代错置（石器/早期→自由主义等）、量化禁词、阶段/配额等 lint 规则（E-ANACHRON/E-QUANT/E-ORDINAL/E-QUOTA/E-FORMATION 等）；`E-PROGRAM`/`E-EVID`/`E-SILENCE` 等。
  - **反例实测**：正例 18/18 通过；反例 60/60 按期望报错；单文件 `single-anachron-b0-liberalism.mjs` → exit 1 `E-ANACHRON-001`。合法历史数字（年份/户数/亩数/带 unit+basis 的赔款）与 formation 候选库有测试不误伤。
  - coverage 实测：硬结构 PASS；`AI_ENTITIES`、继任边、部分审核大区席位占比 <10%、若干非国家/内部动力/AI-only 平衡缺口均如实列出（见 §3），未篡改名单/未宣称全达标。
- **六环内核骨架**：`v8/src/core/**`（errors/constants/rng/clock/canonical/state/tick/hooks/lod/save/index 等 11 模块，纯 ESM 无 `node:*`，esbuild 0 warnings）；`v8/tests/core*.test.mjs`（3 文件 22 测试）；`v8/docs/W0-engine.md`。
  - API：`ensureCanonical/createGameAsync/createGame({seatId,entryYear?,worldMode?,seed?,centuryExtension?,canonical?})`、`advanceYear/advancePeriod/advanceBeat/advanceToYear/advance/tick/getClock/canAdvance`、`serializeGame/saveGame/loadGame/deserializeGame`、`evaluatePredicate/query`、`applyEffectHook/registerEffectHandler`、`getLod/setLod/promoteToDetail/demoteToAggregate`、`getSummary`；`HOOK_IDS` 31（23 基础结构记账 + 8 规则型 deferred，禁用钩子抛 `E_HOOK_FORBIDDEN`）。
  - state：meta/version/seed/rng/worldMode/seatId/entryYear/entryPeriod/currentYear/time{band,period,generation}/seat/areas/subregions/lod/actors/relations/institutions/traditions/currents/programs/goalClusters/policies/obligations/outcomes/events/nodes/networks/facts/registers/acknowledgements/coalitions/log/tickLog/hookLog/lodLog。
  - 时钟：E0 全程 248 拍/11900 年步到 1900 停住，6 档拍长切换（250/50/25/20/10/5）、档尾部分拍 1440–1450 正确；每进入一年 flow→events→phi→execution，拍界 periodSettlement（`lastSettledPeriodIndex` 防重），代界 generationCheck（30 年）；存读档逐字节往返、读档续推一致；RNG 确定性/结构层 0 draws；120/120 席可建局。
  - **W0 内核只是空实现/骨架**：完整六环规则/数值/关系份额结算、思潮生成闸门、目标检验、AI、事件模板、继任/史评在 W1+；不可当规则已验证。
- **中性界面壳**：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dev.html`、`v8/dist/**`（单文件离线 `dist/index.html` 约 283KB；另有 dev.js/styles.css）；`v8/docs/W0-ui.md`。
  - 入口：E0–E9 十门→年代画卷（9 大区筛选、6 席/展开、○ 格明示 AI/复合内容）→处境卡（真实字段+复合标注、证据/争议 W1+ 占位、多入局年、3 世界模式）→进入；120 席索引（筛选/搜索/展全）。
  - 进入后：真实时钟（年/档/世代/世界拍/模式）、局面骨架、资料六卷（思潮三层、14 网络名录）、回应三栏+未入账、六环全谱、看世界、盟约·议程、退出、刷新恢复；W1+ 占位明确标注；无假按钮/仪表盘/支持度/进度条；缺 canonical→“尚未就绪”0 假席位，缺 core→横幅，console 0。
  - 浏览器 smoke（Playwright，`v8/src/ui/smoke.mjs`）：**51/51** 断言，console error 0、pageerror 0、禁词 0；含窄屏与 dev.html。产品仍非可玩完整界面（六环内容、变化句、安排单、回应、世界志、AI 世界、推进操作 W1+）。
- **旧 v5 未动**：根 `index.html` 804,719 字节、mtime 2026-12-30 18:21:02、sha256 前缀 `c515a8acb8a7e12b`；旧 `tests/` 文件 mtime 2026-12-30、未改；旧 v5 测试通过；旧根 index 与新 v8 构建互不影响。
- **根 `package.json`**：新增 `v8:test`（glob `"v8/tests/**/*.test.mjs"`）、`v8:lint`、`v8:coverage`、`v8:build`；新增 `imports["#canonical"]` 映射（`./v8/src/content/canonical/index.js`）。旧脚本保留。

## 2. 实跑验收（2026-12-31，Node v24.14.0）

| 命令 | 结果 |
| --- | --- |
| `npm run v8:test` | **82/82 通过**（核心 22 + 内容 60），0 失败 |
| `npm run v8:lint` | exit 0；术语 36/36、canGenerateCurrent 40/40、正例 18/18、反例 60/60 按期望报错；canonical 硬结构 PASS；单文件反例 exit 1 `E-ANACHRON-001` |
| `npm run v8:coverage` | exit 0；9/13/54/6/10/120（64+56）/14/78 格 60●18○；欧洲 15/120；缺口如实输出 |
| `npm run v8:build` | exit 0，0 warnings；`v8/dist/index.html` 单文件离线写出 |
| `node v8/src/ui/smoke.mjs` | 51/51 检查；console errors=0；page errors=0；禁词 0 |
| `npm test`（根，含旧 v5 + v8） | 135/135 通过（旧 v5 与 v8 合计；`tests/*.test.mjs` 单独 53/53 通过） |
| 根 `index.html` | 未变：804,719 bytes，2026-12-30 18:21:02，`c515a8acb8a7e12b` |

## 3. W0 已知缺口 / 不可宣称

1. **不是完整游戏**：120 席的完整 dossier（F/R/I/G/A/P 六环初值、内部地区剖面、思潮/目标/行动者/政策候选）未写；78 格区域—年代包（含 18 个○格 full 内容）未写；6 跨区体系包、共享库（政策/知识/事件/传统/形成语法/行动者/H）、AI 实体档案、450–600 继任边全量、真实证据内容均 W1+。
2. **内核是骨架**：六环真实规则、思潮生成五步闸、目标检验、AI 同规则世界、关系份额结算、条件/时滞/走样、事件模板、继任/史评、完整 UI 操作与流程均在 W1+；W0 的“测试通过”不等于规则/平衡验证。
3. **覆盖缺口**（W0 观察，未改冻结名单）：审核大区席位占比 <10% 的有东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%；`AI_ENTITIES` 未枚举（计划 60–80）；`SUCCESSOR_EDGES` 仅 5 样例；`non-europe-internal`/`ai-only-balance` 字段缺数据；OZ-02/OZ-06 无非国家席。终稿名单已冻结，W1+ 需在内容/审核层面处理或按实说明，不擅改 canonical 数字。
4. **未运行/未实测**：W0 无 A 版 harness 规则/性能/覆盖配额实跑（lint/coverage/smoke 只是工程检查）；无 5 人可读性/点击/时长实测；无 W1+ 内容的时代错置与史料审校全量。任何“已验证/已实现”只限本记录所列命令和范围。
5. **不称 W0 为交付/第一版/原型**：它是完整游戏工程开工的第一步；旧 v5 仍是当前唯一可玩成品。

## 4. W1+ 下一步（按设计继续，不缩范围）

- W1 区域史底座与 120 席 dossier/资料（含真实证据、复合边界、争议）；先补 AI 实体与继任边样例/全量规划。
- W2 共享库：政策/知识/事件/传统/形成语法/行动者/H；与 schema/linter 对接。
- W3 50–80 dossier + 78 格区域—年代包（18 个○格 full 内容）；W4 120 席与约 450–600 继任边；W5 6 跨区体系包/14 网络/条件性全球事件；W6 全面 QA/性能/可读性实测/完整界面装配。
- 内核 W1+：填六环规则、年度/期/代结算、思潮生成闸门、目标 b、政策四型、AI 同规则、LOD、世界志/史评、存档迁移、继任/换席。
- A 版 harness 与覆盖统计/性能/5 人实测；结果公开，不调成偏好路线；不得退回 C′ 五文明/切片/原型。
