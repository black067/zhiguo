# W10 引擎结果（v8-engine-dev）：多年入局年变体（canonical entryYears）引擎支持

> W10 引擎目标：让 canonical 多入口席的**任意 `entryYears`** 都能真实开局——`createGameAsync({seatId, entryYear:<变体年>, content:'auto'|bundle})` 成功；`state.entryYear`=变体年、`state.entryPeriod`=该年 canonical E 期、`state.time.bandId`=该年 canonical B 档、规则随内容启用、`meta.content` 可带变体标识；**base 120 席原年与 20c 不回归**。**不改 canonical/data/ui/旧 v5/根 index/package.json**。W10 非完整交付。
> 写范围：`v8/src/core/rules/content.js`（`initializeFromContent` 变体标识写入 `meta.content`/log）、`v8/src/core/state.js`（`getSummary` 增 `variantYear`/`entryOptionYears`）、新增 `v8/tests/w10-variants-engine.test.mjs`（6 项）、本文件。**引擎其余部分无需改**：`resolveEntryYear` 早已接受 canonical `entryYears`（`seat.entryYear ∪ entryOptions[].year`），`createGame` 按请求年计算 `entryPeriod/entryPeriodIndex/band/time`；变体 bundle 路由由 data 的 `loadSeatContent(seatId, entryYear)` 提供（`createGameAsync content:'auto'` 经 `setContentLoader` 调用）。

## 1. 关键结论：引擎对“变体年”本已按请求年初始化（W10 仅补标记/摘要/验证）
- `resolveEntryYear(seat, requested)`：允许 = `seat.entryYear ∪ entryOptions[].year`；canonical 30 个多入口席共 36 个额外入局年全部在 `entryOptionsYears` 中（测试逐席断言 `entryOptionsYears == base ∪ variants`）。非允许年 → `E_ENTRY_YEAR_MISMATCH`（`details.allowed`）；非整数 → `E_ENTRY_YEAR_INVALID`。
- `createGame({seatId, entryYear: y})`：`state.entryYear=y`、`state.currentYear=y`、`state.entryPeriod=entryPeriodForYear(y, canon.entryPeriods)`（canonical E 期，按年映射）、`state.entryPeriodIndex`=该 E 期序号、`state.time` 由 `computeClock(y, bands)` 计算 → `time.bandId=bandForYear(y, canon.baseBands)`（canonical B 档）、`time.periodYears` 为该档拍长、`world.terminalYear=1900`（主盘终年不变）、`state.seat.entryYear=y`、`seat.bandId=time.bandId`、`seat.entryOptionYears`=全部允许年、`extension` 不出现（变体仍是主盘席）。
- 例（夹具实测）：`tang-song@618` → `entryPeriod` 为该年 canonical E 期（618 ∈ E4 锚点区间）、`bandId` 为该年 canonical B 档；`rome@-27` → 公元前 27 年随 canonical 期/档映射（不写死）；`kush-aksum@1`、`span@…` 等同理（36 年逐一年/期/档断言）。
- `createGameAsync({seatId, entryYear: y, content:'auto'})`：canonical 路径用 `setContentLoader` 的 data loader（`({seatId, entryYear, seat}) => rt.loadSeatContent(seatId, entryYear)`）；**data 的 `loadSeatContent` 路由负责在变体年返回变体 bundle**（`{ok:true,bundle}` 或 bundle 本身由 `initializeFromContent` 解包）；引擎不依赖文件名/路径。
- 不传 `entryYear` 的 base 默认行为不变；`content:<bundle>` 直接传变体 bundle 亦可（引擎按请求年初始化 + 初始化内容）。

## 2. 变体标识（W10 新增，最小改）
- **data 变体 bundle 顶层带 `variant: true` + `variantYear: <变体年（数字）>`**（推荐；引擎也接受别名：`variant: <year 数字/数字字符串>`、`variant: {year|variantYear|entryYear}`、`variant: 'true'/'variant'`、仅 `variantYear`、`isVariant: true`、`seat.variant/is_variant/isVariant === true`）。**base bundle 与 20c 不要带 `variant`**（显式 `variant:false` 亦可）。→ 已发 data-dev 对齐（`loadSeatContent` 路由时在变体 bundle 加标记）。
- **引擎不猜 base/variant**：canonical 默认年 ≠ data base pack 年的 3 席（`tang-song` 默认 618/base 960、`umayyad-abbasid` 661/750、`prussia-germany` 1713/1871）无法只凭 canonical 判断谁是变体；因此仅当 bundle 带标记时写入字段。无标记 → `meta.content` 仍带既有 `entryYear`，但不出现 `variant*`（不臆造）。
- 写入（`initializeFromContent`；仅带标记时出现）：
  ```js
  state.meta.content = { seatId, entryYear, loadedYear, dossierIds, areaPackId, cellId, counts,
    // W10：仅变体 bundle（带标记）出现；base 120/20c 保持原形状
    variant: true, variantYear: <y>, variantKey: '<seatId>@<y>',
    variantName: '<bundle.seat.name 若为字符串>'  // 可选
  };
  state.log{kind:'initialize_content', counts, variantYear: <y>}   // 变体时带
  ```
  - 不修改 `state.seat.name`（保留 canonical 席名，避免破坏既有字段/测试）；变体显示名可读 `meta.content.variantName`；`state.entryYear` 即所玩年份。
  - `getSummary(state)` 新增 `variantYear`（无标记时 `null`）与 `entryOptionYears`（席位的全部允许入局年，供入口/局面 UI 列可玩年）；原 `entryYear/entryPeriod/bandId/terminalYear` 等不变。
  - `validateState`/`serializeGame/loadGame` 不变（`meta.content` 为普通可序列化对象；往返保留 variant 字段）；`evaluateHistory` 不依赖变体标记、照常六维。
- 20c / 扩展：`state.extension:'20c'` 路径不受影响（20c 用 X 期/EXT20/2000；bundle 不带 `variant` → `meta.content` 无变体字段）。

## 3. 测试（`v8/tests/w10-variants-engine.test.mjs`，6 项）
1. **变体清单**：canonical 30 个多入口席 / 36 个额外入局年；逐席 `entryOptionsYears == base ∪ variants`；`resolveEntryYear` 接受全部 36 变体年、拒绝非允许年（`E_ENTRY_YEAR_MISMATCH`/`E_ENTRY_YEAR_INVALID`）；三席默认年 `tang-song@618`、`umayyad-abbasid@661`、`prussia-germany@1713` 可解析。（夹具/静态计划表见测试内 `VARIANT_PLAN`。）
2. **夹具 36 变体年引擎初始化**：`createGame({seatId, entryYear:<变体年>, content: variantFixtureBundle})` → 逐年断言 `entryYear/currentYear`、`entryPeriod`=该年 canonical E 期、`entryPeriodIndex`、`time.bandId`=该年 canonical B 档、`time.periodYears`、`world.terminalYear===1900`、`extension===undefined`、`rules.enabled`、`seat.entryYear/bandId/entryOptionYears`、`meta.content.variant/variantYear/variantKey/variantName`、`initialize_content.variantYear`、`getSummary.variantYear`、存读档往返一致、推 1 年时钟一致；**base 夹具 bundle（无标记）不出现 variant 字段**；变体标记别名（`variant` 数字/字符串/对象、仅 `variantYear`、`isVariant`、`seat.variant`）均被识别（以 `rome@-27` 为例，含公元前年 E 期/B 档映射）。36 变体年覆盖 ≥4 个年代档。
3. **真实变体自动发现**（落盘后自动运行；未落盘如实 skip + 诊断）：36 变体年逐个 `rt.loadSeatContent(seatId, y)` → 已落盘者 `createGameAsync({seatId, entryYear:y, content:'auto'})` → 断言 `entryYear=变体年`、`entryPeriod`=该年 E 期、`entryPeriodIndex`、`time.bandId`=该年 B 档、`world.terminalYear=1900`、`extension` 不出现、`rules.enabled=true`、`meta.content` 存在且 `seatId/entryYear/counts` 正确；bundle 带标记则 `meta.content.variant===true/variantYear===y/variantKey/getSummary.variantYear===y`，无标记则不得臆造 `variantYear`；存读档一致；evaluateHistory 六维；诊断 landed/missing 列表。**当前状态：`landed=0/36 missing=36`（`packs/variants/` 未落盘、loader 仍返回 invalid）→ 该用例如实 skip；data 落盘后自动运行。**
4. **三席默认入口年关键验证**（落盘后自动运行；缺任一如实 skip）：`tang-song@618`、`umayyad-abbasid@661`、`prussia-germany@1713` → `content:'auto'` 成功 → 年/E 期/B 档/规则；`listAvailablePolicyProposals` 中 `hasExecution===true` 的入口模板 ≥1 → `takePolicyProposal` 返回 `adopted` + `clauseId` → `advanceYear` 2 年 → `tickLog{kind:'execution'}` 中出现该 clause 记录（`targetType:'clause', targetId:clauseId, status, flows[]`；若首年 `fulfilled` 则 flows 全 ok 且 `registers` 变化；非 fulfilled 仅诊断不强制）→ `evaluateHistory` 六维 → 存读档一致 → **同 seed 双跑逐字节一致** → fresh state `advancePeriod` 1 拍到该拍结束年。**当前 skip（三席变体未落盘）。**
5. **全部已落盘变体入口政策闭环**（落盘后自动运行）：每个已落盘变体年 → `createGameAsync content:'auto'` → 必须有 ≥1 个 `hasExecution===true` 可提模板（否则断言失败，符合 W10 契约“每个变体 ≥1 入口可提带 execution 模板”）→ take adopted → advanceYear 2 年 → 自身 execution 记录（clauseId、status、flows[]）→ 存读档一致。**当前 skip（landed=0/36）。**
6. **base 120 席原年 & 20c 不回归**：多入口席 base 年（`tang-song@960`、`umayyad-abbasid@750`、`prussia-germany@1871`、`ottoman@1299`）`content:'auto'` 成功：`entryYear=base`、对应 E 期/B 档、`terminal 1900`、`rules.enabled`、`meta.content` **不带** `variant/variantYear`、`getSummary.variantYear=null`、存读档一致；20c `german-1914` 仍 `extension:'20c'`、`X1914`、`EXT20`、`2000`、`rules.enabled`、`meta.content` 无 variant。

### 测试结果（实跑，数据变体尚未落盘时）
- `node --test --test-isolation=none v8/tests/w10-variants-engine.test.mjs` → **6 tests / 3 pass / 0 fail / 3 skip**（skip = 真实变体 36 年尚未落盘：自动发现/三席默认年/全部变体闭环；诊断 `W10 real variants: landed=0/36 missing=36`）。
- 引擎侧 W0–W10：`core*`+`rules`+`w2`–`w6`+`w7-20c-engine`+`w8-*`(3)+`w9-*`(2)+`w10-variants-engine` → **128 tests / 125 pass / 0 fail / 3 skip**（W0–W9 既有 122/122 不回归；W10 新增 6 项 3 pass + 3 skip）。
- 全量 `v8/tests/**/*.test.mjs`（数据变体落盘前）：**312 tests / 309 pass / 0 fail / 3 skip**（= W9 306 + W10 引擎 6；3 skip 为 W10 真实变体用例；data 侧 W10 变体测试落盘后另计）。**待 data 落盘 36 变体 + 运行 data 路由后，真实 3 个用例自动运行；届时本文件更新终态数字**（以 lead/data-dev 终态复跑为准）。
- W0–W9 不回归：既有 122 项引擎测试与 306 项全量全部通过（除上述 W10 新增 skip 外无 fail）。

## 4. 限制 / 未做
- **真实 36 变体尚未落盘**：`packs/variants/` 未出现、data loader 无变体路由、`W10-VARIANT-CONTRACT.md` 未见 → 本引擎当前只完成“夹具 36 变体年 + 清单/解析 + 标记支持 + base/20c 不回归”；**真实 `content:'auto'` 变体开局/入口闭环/三席默认年用例为自动发现、当前如实 skip**。data 落盘后需复跑确认（预计零/极少引擎改动；若 data bundle 字段/标记不同，按别名/兼容调整）。
- 变体标识为**可选**：若 data 不给变体 bundle 加 `variant/variantYear` 标记，`state.meta.content` 不会出现 `variant*`（UI 仍可用 `state.entryYear` + `entryOptionsYears` 判断所玩年份）；建议 data 加标记以便 UI/测试识别。
- 不改 canonical（30 席/36 年冻结映射不变）、不改 data（`packs/variants`、loader 路由、契约由 data-dev 落盘）、不改 UI（入口年选择由 ui-dev 接 `createGameAsync({entryYear})`/`getSummary.entryOptionYears`）。
- 不做：多年变体内容本身（writers）、变体专属 events/nodes（可选，不强求）、20c 多入局年变体（20c 仍单年/席；W10 不涉及）、跨体制继任、失败/成功口径补样本、5 人实测；不称完整交付。
- 真实变体内容若在入口年或 1 年内有 events/nodes/thresholds/failureConditions：引擎复用 W5/W6/W8 规则（无需特判）；W10 只要求入口政策闭环，不强制变体 events/nodes。
