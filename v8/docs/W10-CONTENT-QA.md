# W10 内容 QA（content-architect）

> **范围**：① W10 授权的清理（`packs/seats/**`、`extension/20c/seats/**` 的来源/事实 id/注记字段，仅限下列清理项）；② **36 个多年入局年变体**（`src/content/packs/variants/seat.<slug>@<year>.js`）逐席复核：validate/load/`createGameAsync({seatId, entryYear:变体年, content:'auto'})`→state.entryYear/entryPeriod/band/rules→入口政策闭环→advance→fresh 2 年无 auto ending；时点以变体年为起点；反刻板/多视角/敏感；来源≥3（≥1 一手+≥1 二手）；篇幅 4–6k 目标 ≤10k；位置/ID/导出/`entry_period`/`dossier_ref` 结构；与 base 席长串重合（不复制 base 内容）。**写范围**：`v8/docs/W10-CONTENT-QA.md` + 授权清理文件；不改 canonical/core/data/ui/旧 v5；不改 writers 的变体文件（必改发 writers/lead）。
> **工具**：`temp/v8-content-w10/{cleanup-ab.mjs,cleanup-c.mjs,cleanup-d.mjs,cleanup-d2.mjs,review-variants.mjs}`（临时脚本，非交付）；独立 engine 复核；不依赖 writers 自报。
> **局限**：①变体内容复核为结构/引擎/关键词扫描 + 关键字段人工抽样（entry_card/avoid_list/outcomes/sources），非逐句史学审读；②未对变体做外部来源核验（W11）；③清理只改授权字段，未做全库再压缩；④W10 非完整交付。

## 0. 当前状态（回填用；终态见 §3）

- 清理：已全部完成（§1）；清理后 canonical 120 + 20c 20 逐席 `validate*` **0E0W**；`lint` 通过；`npm run v8:test`：**312 tests / 309 pass / 3 skip / 0 fail**（新增 W10 变体/引擎/数据测试中 3 项因变体未齐 skip；36 变体全落盘后终态复跑见 §3）。
- 变体：见 §2（逐席）。

## 1. 清理记录（W10 授权；只改下列清理项）

### 1.1 (a) Wehler 出版信息更正（实际位置：`seat.20c.europe-mediterranean.weimar-1919`；非 prussia-germany）

- **定位更正**：W10 任务书写 `seat.europe-mediterranean.prussia-germany` 的 Wehler 年份；实测 **prussia-germany 无 Wehler 来源**；W9 抽样判为存疑的是 **`seat.20c.europe-mediterranean.weimar-1919`** 的 `dossier.sources` 条目 `Hans-Ulrich Wehler, Deutsche Gesellschaftsgeschichte (1985)`。因此改在 weimar-1919（20c 席，`extension/20c/seats/**` 属授权范围）。
- **改动**：`label` → `Hans-Ulrich Wehler, Deutsche Gesellschaftsgeschichte (München: C. H. Beck, 1987–1995；Bd. 5: 2008)`；同文件 15 处 `Wehler 1985` 引用行为 `Wehler 1987–1995`（保持引用一致）。依据 W9 抽样：Princeton/Beck 目录与 Oxford Reference 载 **München: C. H. Beck, c1987–<1995> / c1987–c2008**；非编造。
- **未改**：`seat.20c.europe-mediterranean.german-empire-1914` 的 `Wehler 1985` 指 *The German Empire 1871–1918*（Berg, 1985；与原书 *Das deutsche Kaiserreich* 不同著作）——年份正确，保留；`seat.europe-mediterranean.prussia-germany` 本无 Wehler。
- **复验**：weimar `validateExtensionSeat` **0E0W**（han 9,924 不变）；`loadSeatContent`/入口闭环/事件/节点见 §1.5 测试；`Wehler 1985` 在 weimar=0（german-1914 的 9 处保留且为正确著作）。

### 1.2 (b) byzantium 2 处 `*_placeholder` fact id → 正式 id（同步全引用）

- **原状**：`objects.currents[]`（iconoclast_controversy / arab_expansion_frontier 的 `derived_from.triggering_facts`）与 candidate `conditions` 引用伪 id：`fact.byzantium.byzantium_iconoclast_conditions_placeholder（330 未发生）`、`fact.byzantium.byzantium_arab_expansion_conditions_placeholder（330 未发生）`、`fact.byzantium.arab_expansion_conditions（330 未发生）`（带括注）；objects.facts 无对应事实。
- **改动**：① `objects.facts` 新增两个正式事实 `fact.byzantium.iconoclast_conditions`（valid_from 726 / valid_to 843）与 `fact.byzantium.arab_expansion_conditions`（valid_from 636 / valid_to 700），含 region_id/domain/aspect/statement/evidence/carrier/constraint/trend/sources/notes（330 未发生/条件性后续；不写 330 已发生）；facts 5→**7**。② `triggering_facts`（2 处）改为 `fact.byzantium.iconoclast_conditions` / `fact.byzantium.arab_expansion_conditions`；candidate `conditions` 改为 `fact.byzantium.arab_expansion_conditions`（去掉括注）。③ 条件表键 `byzantium_iconoclast_conditions` / `byzantium_arab_expansion_conditions`（`appears_if` 引用）**保留**（与新增事实一一对应：事实为正式 id，条件键为入口 false 的判定键；330 仍不触发）。④ `grep _placeholder`：`src/content/packs` + `extension/20c` + `variants` = **0**；`src/ui/seat-packs.generated.js`（生成物快照，仍含旧串）与 `tests/content-w9-qa.test.mjs`（合成的 `_placeholder` id 回归夹具，故意保留）不在清理范围——**需 UI/build 重新生成**（见 §5）。
- **复验**：byzantium `validateSeatPack` **0E0W**（E0；facts 7；han 36,035→36,396，因 2 条事实/注记 +≈361）；`loadSeatContent` ok、`createGameAsync` 330 正常（entryPeriod E3、band B2、rules enabled、facts#7）；入口闭环 `policy.byzantium.church_privileges`→own fulfilled 3、errors []、fresh 2 年无 ending；无 `_placeholder`、无 `undefined`；W9 真实样本/阈值测试不回归（§1.5）。

### 1.3 (c) `待核` 模板残留清理（W8待核/W7待核/W6/W5/W6 期旧注）

- **改动**：对 57 个 canonical/20c base seat 文件做纯文本替换：`W[2-9]\s*待\s*核` → `W9 校准口径`（447 处）；其余单独 `待核` → `校准口径`（19 处）；合计 **466 处 / 57 文件**。保留“估算/模拟/示意”含义与全部数值/规则/来源/字段，不改 ID、不改数组；不改 events/nodes/FC/thresholds。
- **计数说明**：W9 QA 以字符串扫描记 539 处/59 席；本次以原始文件 `待\s*核` 扫描实修 466 处/57 文件（差为 W9 口径包含重复/字段计数差异），终态 seats 内 `待核` = **0**。
- **残余（合理/非 seats 范围，已记录）**：① `src/content/packs/areas/oz-02.js` 1 处：“琉球三山年代与早期人群来源待核”——**学术存疑表述**（非模板残留；areas 非授权范围）→ W11 可改“年代有争议”；② `src/content/packs/variants/seat.europe-mediterranean.byzantium@476.js`、`seat.europe-mediterranean.rome@-27.js` 各 1 处（writers 新变体文件，非 base 清理范围）→ 已提醒/记 W11 由 writers 统一改；③ `src/ui/variants.generated.js` 2、`src/ui/legacy-adapter.js` 1、`src/ui/legacy-views.js` 1（生成物/旧 UI 文案，非授权范围；UI/build 重建处理）→ 记 W11；④ docs（W9-CONTENT-QA 等）保留“待核”作为历史记录，不计。
- **复验**：canonical 120/20c 20 全部 validate **0E0W**；`grep 待核` seats=0。

### 1.4 (d) canonical 无年份古籍/档案 source 条目标注（不造年份）

- **范围**：canonical 席中 `dossier.sources` 条目标签（+year 字段）不含 4 位年份/“前 N”/“BCE/BC” 等年份字样者：**45 席 / 72 条**（与 W9 抽样 72/45 一致；多为《史记》《清实录》等古籍/档案合集或“c. 575–591”式写法）。
- **改动**：对字符串条目在 label 末尾追加 `（成书/年代待考；W11 书目补全）`；对对象条目：有 `note` 则 note 末尾追加 `；成书/年代待考；W11 书目补全`，否则 label 追加同串。**不编造年份、不改 schema 必填、不改条目数/作者/题名/type/note 原意**；8 条（双引号 JSON 风格）由脚本一注，64 条（单引号 JS 风格）由二注，共 45 席 72 条。示例：byzantium note 追加；chavin label `查文德万塔尔神庙/图像/考古（成书/年代待考；W11 书目补全）`。
- **复验**：45 席 validate 0E0W；未触发 W9 QA 硬占位/截断模式（`待考` 不在 hard patterns）；**W11 做正式年份/版次书目规范化**（本轮仅标注）。

### 1.5 清理后回归

- canonical 120/120、20c 20/20 逐席 validate **0E0W**（脚本全量）；`lint --require-seats --require-areas` **通过**（canonical 120/120、20c 20/20、共享库 100/40；泄漏 0；`_placeholder` idNotes **0**）。
- `npm run v8:test`（清理后、变体未齐时）：**312 tests / 309 pass / 0 fail / 3 skip**（3 skip 为 W10 变体测试等待 36 变体）；W9 306 项不回归；终态见 §3。

## 2. 36 个变体逐席复核（回填中）

（待 writers 落盘后回填；工具 `temp/v8-content-w10/review-variants.mjs`。）

## 3. 汇总（回填中）

## 4. 必改与复验（回填中）

## 5. 未做与不可宣称（回填中）
