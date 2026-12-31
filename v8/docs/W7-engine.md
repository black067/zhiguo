# W7 规则 v7（v8-engine-dev）结果：20 世纪扩展局（20c）引擎支持

> W7 引擎只做**20c 扩展局的开局/时钟/状态/规则复用/存读档**：`seat.20c.*` 席位（不在 canonical 120/100 中）、`centuryExtension` 扩展档 EXT20、终年 2000、扩展入局期 X×；W5/W6 的 events/nodes/thresholds/failureConditions 在 20c 局内**原样复用**，不造第二套。**不改 canonical 冻结数据**（SEATS / ERA_BANDS / ENTRY_PERIODS / 120 等），不改 data 层、ui、旧 v5。**W7 终态：20c 种子 6/6 已落盘**（data 报告 + 本机复跑真实发现 `seeds=6 landed=6`）；`w7-20c-engine.test.mjs` 真实 20c 用例已对 6 席真实包全部通过：3 个真实节点真实走 1 步（`errors=[]`）、4 个真实事件真实 resolve（`errors=[]`）、`failureConditions` 真实 0 席（0 席分支）；阈值/自动失败语义在 20c 局内由夹具验证（真实 20c 无阈值/失败条件样本）。**W7 不是完整 20c（6/20 种子）、不是完整交付**。
> 写范围：新增 `v8/src/core/extension.js`；改 `v8/src/core/state.js`、`clock.js`、`index.js`、`rules/world.js`（仅 snapshotWorld 摘要）/ `rules/content.js` 未改（复用既有 bundle 读取）；新增 `v8/tests/w7-20c-engine.test.mjs`（7 项）、本文件。**未改 canonical 内容/数据（`v8/src/content/**` 除读取外未写）、data/ui/旧 v5**；未改 W0–W6 规则语义。

## 1. 文件
- `v8/src/core/extension.js`（新增）：`registerExtension`、`ensureExtension('20c')`、`getRegisteredExtension`、`resetExtensions`、`listExtensions`、`setExtensionContentLoader`、`getExtensionContentLoader`、`normalizeExtension`、`extensionFromBundle`、`isExtensionSeatId`、`loadExtensionContentForState`、`EXTENSION_SEAT_PREFIX`（`seat.20c.`）。
- `v8/src/core/state.js`：`createGame/createGameAsync` 支持 20c 席（见 §2–§4）；`validateState` 放行 20c 的 `entryPeriod /^X\d+$/` 并要求 `extension==='20c'`、`centuryExtension:true`、`bands` 含 `EXT20`、`world.terminalYear===2000`（主盘席仍要求 `^E\d+$`）；`getSummary` 增加 `entryPeriodIndex/extension/centuryExtension`；所有新 state 增顶层 `terminalYear`（= `world.terminalYear` 的便捷别名；主盘仍 1900）。
- `v8/src/core/clock.js`：`bandsForWorld(baseBands, opts)` W7 起 `centuryExtension:true`（或 `extension:'20c'`）才追加 EXT20（默认仍只回 base B0–B5）；state.bands 与它用同一函数构建 → clock/state 一致。
- `v8/src/core/index.js`：`export * from './extension.js'`（core 导出自动带出）。
- `v8/src/core/rules/world.js`：仅 `snapshotWorld` 的 `player.summary`/`polities[].summary` 增加 `entryYear/entryPeriod/extension/centuryExtension/terminalYear`（无 20c 字段的 state 为 null/false，W4 快照确定性不变）；**AI 世界/继任边/网络不接 20c（W8+）**。
- `v8/tests/w7-20c-engine.test.mjs`：7 项（6 pass + 1 skip（真实 20c 种子包未落盘时））。
- `v8/docs/W7-20c-engine.md`：本文件。

## 2. 创建 20c 局（API）
```js
// 方式 A：直接传 bundle（UI 构建/离线单文件推荐；引擎从 content.seat 窥视席位元数据，无需先注册扩展）
await createGameAsync({ seatId:'seat.20c.europe-mediterranean.german-empire-1914', entryYear:1914, centuryExtension:true, seed:7, content: bundle });
// 方式 B：让引擎走 data 的 20c loader（Node 路径/测试）
await createGameAsync({ seatId, entryYear, centuryExtension:true, content: 'auto' });   // 20c 席：先 ensureExtension('20c')（manifest+loader.js），扩展 loader 为空时回退通用 contentLoader
await createGameAsync({ seatId, entryYear, centuryExtension:true, content: 'ext20c' }); // 只走扩展 loader（再回退通用；都无 → log content_loader_absent）
// 方式 C：函数 / Promise 内容
await createGameAsync({ seatId, entryYear, centuryExtension:true, content: async ({seatId, entryYear, seat, extension}) => bundle });
// 方式 D：同步 createGame（已注册扩展 或 传 extension 描述符）
registerExtension({ id:'20c', seats:[...], entryPeriods:[...], bands?, terminalYear?, loadContent? });
createGame({ seatId, entryYear, centuryExtension:true, content: bundle }); // 也支持从 content.seat 窥视
```
- **席位识别**：`seatId.startsWith('seat.20c.')` → 扩展席（**不走 canonical 120 校验**；canonical 中不存在亦可）；其余 seatId 仍只走 canonical `seatById`（未知 → 既有 `E_SEAT_UNKNOWN`，行为不变）。
- **席位元数据来源优先级**：`options.extension`（描述符）＞ 已注册扩展（`registerExtension` / `ensureExtension('20c')`）＞ `content.seat`（bundle 的 seat 字段，自动窥视；`content.bundle.seat` 亦可）。`ensureExtension('20c')` 动态 import `../content/extension/20c/manifest.js` 并合并 `loader.js`；manifest 导出按 data 约定：`EXT20_SEATS`（元数据数组：id/name/entryYear/entryYears/entryPeriod(s)/areaId/subregionIds/status…）、`EXT20_ENTRY_PERIODS`/`EXT_ENTRY_PERIODS`、`EXT20_BANDS`（数组，取首个 band）、`EXT20_TERMINAL_YEAR`；loader 导出 `loadExtensionSeatContent(seatId, entryYear, opts)`（按 arity 适配：≥2 位置参数；≤1 info 对象）。`EXT20_SEATS` 含种子 + 预留（planned）席位元数据；预留席未落盘 → loader `ok:false` → state 建但 rules 未启用 + `content_unavailable` 日志（不造假）。
- **centuryExtension 语义**：
  - 20c 席：`centuryExtension:true` 或**省略** → 扩展局（省略时自动开启，`log{kind:'create_game', extensionAutoEnabled:true}`）；**显式 `false` → 抛 `E_CENTURY_EXTENSION_REQUIRED`**（消息含“需要 centuryExtension:true / 不会静默截到 1900”；不创建 state）。
  - 主盘席：省略/`false` → 仍是 1900、bands 仍 B0–B5、state 不出现 `extension`/`centuryExtension` 字段（W0–W6 行为/测试不变）；显式 `centuryExtension:true` → **既有 W0 opt-in 行为保留**（bands base+EXT20、终年 2000、`state.centuryExtension:true`、`state.extension` 仍 undefined，entryPeriod 仍 E×）。
  - 非布尔 `centuryExtension` → `E_OPTIONS_INVALID`。
- **entryYear 校验**（`resolveEntryYear`，扩展席）：允许 = `seat.entryYear ∪ seat.entryOptions[].year`（扩展元数据 `entryYears` 由 `normalizeSeat` 归一为 entryOptions）。非整数 → `E_ENTRY_YEAR_INVALID`；不在允许列表 → `E_ENTRY_YEAR_MISMATCH`（消息含可用年，`details.allowed`）。`seat.entryYears` 多入局年（如 `[1914,1933]`）均可用，`entryPeriod` 随 entryYear 变。
- **错误码**：`E_EXTENSION_SEAT_UNKNOWN`（未知 20c 席；已注册时 `details.available` 列可用席；未注册且无 bundle 时提示需元数据）、`E_CENTURY_EXTENSION_REQUIRED`（20c 席显式 false）、`E_ENTRY_YEAR_MISMATCH` / `E_ENTRY_YEAR_INVALID`、`E_EXTENSION_UNAVAILABLE`（`content:'auto'` 且 manifest/loader 不可用）、`E_EXTENSION_SEAT_UNKNOWN` 之外未知主盘席仍 `E_SEAT_UNKNOWN`。**不静默截到 1900**。
- **未知扩展 id**：`ensureExtension('30c')` → `E_EXTENSION_UNKNOWN`（当前仅 20c）。

## 3. 20c state 字段（成功创建后）
```js
state.extension = '20c'                    // 仅 20c 扩展席出现；主盘席无此字段
state.centuryExtension = true              // 扩展局出现（主盘席非扩展局无此字段；主盘 opt-in true 时 = true）
state.entryPeriod = 'X1914'|'X1933'|'X1957'|'X1945'|'X1949'|'X1947'|…  // 来自扩展入局期（独立于 E0–E9）
state.entryPeriodIndex = <扩展期内序号>     // 按扩展 entryPeriods 升序 0 基（显式 index 优先）；不与 E 序号混排
state.entryYear = 1914…                    // 校验后的入局年
state.bands = [...baseBands, { id:'EXT20', name, startYear:1900, endYear:2000, periodYears:5, extension:true }]  // 主盘 base（B0–B5）仍在
state.terminalYear = 2000                  // 顶层便捷别名（= world.terminalYear；所有新 state 都有）
state.world.terminalYear = 2000
state.world.centuryExtension = true
state.world.extension = '20c'
state.world.entryPeriods = [...canonical E 期, ...扩展 X 期]        // 仅 20c 席合并；E 期数据不改
state.time.bandId = 'EXT20'（1914–1999；2000 也归 EXT20）           // computeClock 结果
state.time.periodYears = 5（EXT20 名义拍长）
state.seat = { id, name, areaId, areaName, subregionIds, entryYear, entryPeriod, bandId:'EXT20', entryOptionYears, listGroup, type }
state.meta.* = 同主盘（W0 结构）；有 content 时 state.meta.content 由 initializeFromContent 正常设置（counts/objects）
```
- 20c 席的 `seat.name` 取扩展元数据（manifest `EXT20_SEATS[].name` 或 bundle.seat.name）；`seat.entryPeriod` = X×。
- `validateState(state)`：`state.extension === '20c'` 时要求 `entryPeriod /^X\d+$/`、`centuryExtension===true`、`world.centuryExtension===true`、`bands` 含 `EXT20`、`world.terminalYear===2000`；状态带 `extension` 但不是 `'20c'`或其它不一致 → `E_STATE_INVALID`。`extension` 未定义（主盘席/主盘 opt-in）→ `entryPeriod` 必须 `^E\d+$`（主盘席写入 X× → 校验失败）。`world.entryPeriods` 等普通字段不限制。
- **推进**：`advanceYear(state,{years|toYear})` 每年照常 1 年，可越过 1900 至 2000（终年 → `status:'terminal'`、`ended={reason:'terminal_year',year:2000}`、`log{kind:'terminal'}`；2000 年年度 tick 仍执行一次；之后不再推进）。`advancePeriod(state,{periods})` 按档拍推进：EXT20 为 5 年拍、按档内对齐（如 1933 所在拍 1930–1935 → `advancePeriod 1` 到 1935；1945 所在拍 1945–1950）。**主盘席默认 1900 封顶不变**。
- **规则**：20c 席的 bundle `objects.events/nodes/failureConditions`（别名 `events/nodes/eventDefs/nodeDefs/failureDefs/...`）→ `state.eventDefs/nodeDefs/failureConditions`（与主盘同一 `initializeFromContent`）；W5 events/nodes（含 `thresholds` 持续年、前兆/期限、默认演化、2–4 步/aftermath）与 W6 自动失败/崩解（`listFailureConditions/checkFailureConditions`/年步 ending 钩子/`seat_ended` 守卫/`advanceYear` 继续/时间继续）**全部照常工作**，无 20c 特判。`takePolicyProposal/listAvailablePolicyProposals/listEventWindows/resolveEventWindow/listNodes/advanceNodeStep/evaluateHistory/serializeGame/loadGame` 同一 API。
- **存读档/确定性**：`serializeGame/loadGame`（validateState 已放行 20c）往返逐字节一致；跨存档保留 `extension/centuryExtension/entryPeriod/X 期/bands(EXT20)/terminalYear 2000`、阈值持续年/失败持续年/ending；读档 `enableRules(state)` 后续跑与连续运行逐字节一致。同 seed 同操作逐字节一致。**`snapshotWorld`**：`player.summary`/`polities[].summary` 增 `entryYear/entryPeriod/extension/centuryExtension/terminalYear`；含 20c 玩家 state 的世界存档 `serializeWorld/loadWorld` 往返一致（`validateWorld` 走新版 `validateState`）。
- **Canonical 冻结**：`v8/src/content/canonical/**` 未改；真实 canonical 仍 120 席、baseBands 不含 EXT20、ENTRY_PERIODS 不含 X；`core.ERA_BANDS/ENTRY_PERIODS` 未改（测试断言）。

## 4. 内容入口（与 data-dev 对齐）
- data 侧已落盘 `v8/src/content/extension/20c/manifest.js`（`EXT20_META`、`EXT20_SEATS` 元数据、`EXT20_SEATS_BY_ID`、`EXT20_SEAT_IDS`、`EXT20_RESERVED_SEAT_IDS`、`EXT20_ENTRY_PERIODS`（19 个 X 期）/`EXT_ENTRY_PERIODS`、`EXT20_BANDS`、`EXT20_TERMINAL_YEAR` 等）、`loader.js`（`loadExtensionSeatContent`/`loadExtensionSeatContents`/`scanExtensionSeats`/`validateExtensionSeat`/`buildExtensionBundle`/`defaultExtensionContentRuntime`）、`entries.js`、`seats/`。
- 引擎对接方式：`ensureExtension('20c')` = 动态 import manifest + loader（变量说明符，避免打包器在 manifest 未落盘时静态解析失败），归一化注册（合并 loader 导出，剥掉 default 防止 runtime 混入元数据）。
- bundle 形状（data `buildSeatBundle`）：`{seat:{id,extension:'20c',entry_year,entry_period,…,name?}, dossier, extension:'20c', extensionMeta:{…}, objects/展平集合事件节点失败条件}`；`initializeFromContent` 直接吃（`{ok:true,bundle}` 的 loader 外壳也解包；`ok:false` 只记日志不启用规则）。
- `content:'auto'`/`'ext20c'` 的 20c 分支：`loadExtensionContentForState(state)` 顺序 = `setExtensionContentLoader(fn)` → 已注册扩展/`ensureExtension` 的 `loadContent`（manifest loader）→ 为空再回退通用 `setContentLoader`（`loadContentForState`）。都无 → `log{kind:'content_loader_absent'}`。主盘席 `content:'auto'` 路径**完全未改**。
- 预留（planned）20c 席：manifest 有元数据但无包 → loader `ok:false`/missing → state 建（extension 字段/EXT20/2000 正常）但 rules 不启用 + `content_unavailable`/`content_not_initialized` 日志（不造假）；不会伪造内容。
- **UI 构建建议**：把 20c 包内嵌为 bundle，`createGameAsync({seatId, entryYear, centuryExtension:true, content:<bundle>})` 或 `content: async()=>bundle`；或 `core.registerExtension({id:'20c', seats:[…], entryPeriods:[…], loadContent})` / `core.setExtensionContentLoader(fn)`。引擎的 `ensureExtension` 动态 import 主要服务 Node/测试。

## 5. 真实 vs 夹具（如实）
- **真实 data（W7 终态，本机实跑）**：`ensureExtension('20c')` 对接 data manifest/loader：`seats=20`（6 seed + 14 planned 元数据）、`entryPeriods=19`（X1911…X1994）、`terminalYear=2000`、loader 函数可用；`createGameAsync({seatId:种子席, entryYear, content:'auto'|'ext20c'})` 可建 state（extension:'20c'、entryPeriod:'X1914'…、bands 含 EXT20、world.terminalYear 2000、seat.name 来自 manifest）。**20c 种子 6/6 已落盘（0E0W）**；`w7-20c-engine.test.mjs` 真实发现用例实跑 `seeds=6 landed=6 missing=0`，逐席：`createGameAsync(content:bundle)` → 断言 `extension/centuryExtension/entryPeriod X×/EXT20/terminalYear 2000/rules enabled/meta.content` → `advanceYear 1` 无自动 ending → 真实 `failureConditions` 0 席（0 席分支）→ 若 open 节点则 `advanceNodeStep` 真走 1 步断言 `ok=true, errors=[]` → 若 pending 窗口则真实 `resolveEventWindow`（可用选项或 ignore）断言 `errors=[]` → `content:'auto'` 与 bundle 路径读到相同 defs 数 → 存读档往返。实跑结果：`availableProposals` 6 席 = 2/2/2/5/5/5（入口政策可行列表）；真实事件：`seat.20c.north-america.usa-1933` → `win.event.20c.usa.bank-holiday-1933.1` resolved；`seat.20c.sub-saharan-africa.ghana-1957` → `win.event.20c.ghana.independence-1957.1` resolved；`seat.20c.east-asia-core.japan-1945` → `win.event.20c.japan.labor-legislation-1945.1` resolved；`seat.20c.east-asia-core.prc-1949` → `win.event.20c.prc.founding-1949.1` resolved（均 `errors=[]`）；真实节点：`seat.20c.europe-mediterranean.german-empire-1914` → `node.node.20c.july-crisis-1914.1`（option `support-vienna`）、`seat.20c.east-asia-core.japan-1945` → `node.node.20c.ww2-end-1945.1`（option `accept-potsdam`）、`seat.20c.south-asia.india-1947` → `node.node.20c.partition-1947.1`（option `accept-mountbatten`）→ 均 `ok=true, status='step', errors=[]`。`failureConditions` 真实 0 席（bundle 无 failureDefs 键）→ 失败/阈值语义仅在夹具验证（20c 局内夹具已跑通阈值事件/节点/自动 ending）。真实 20c 节点步为「第 1 步」验证（resolved 全程/默认演化由内容与玩家继续走；不强制在入口 1 年内 resolve）。20c 入口政策闭环（采纳→execution）由 data/UI/lead 验收脚本负责，本引擎测试只验证 API 可用与 rules enabled。
- **夹具**（`w7-20c-engine.test.mjs` 第 1–5、7 项；registerExtension 夹具）：6 席 init/state 字段/自动开启/主盘默认不回归；advancePeriod/advanceYear 到 2000（terminal）；非法 entryYear/未知席/false/未知主盘席/多入局年/bundle 窥视；20c 局内 W5/W6 规则全链路（阈值事件持续 2 年触发+resolve、节点 2 步+aftermath、failureConditions 阈值+连续 2 年→自动 ending+seat_ended 守卫+时间继续+存读档）；存读档/确定性/validateState 负例/bandsForWorld/snapshotWorld/serializeWorld/canonical 冻结断言；扩展元数据健壮性（只有 entryYears 自动派生 X×、默认 EXT20 档）。
- 夹具语义 ≠ 真实 20c 内容审核；**真实 20c 席/节点的 6/20 种子内容与来源审核由 20c writers/content-architect/lead 负责**；本引擎不声称 20c 完整。

## 6. 测试（实跑，Node v24.14.0）
- 引擎侧：`node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs v8/tests/w3-rules.test.mjs v8/tests/w4-rules.test.mjs v8/tests/w5-events.test.mjs v8/tests/w6-engine.test.mjs v8/tests/w7-20c-engine.test.mjs` → **87 tests / 87 pass / 0 fail / 0 skip**（W0–W6 既有 80/80 不回归；W7 7/7，含 6 真实 20c 席）。
- 全量 `v8/tests/**/*.test.mjs`（W7 终态，本机实跑，20c 种子 6/6 落盘、canonical 100/100）：**240 tests / 240 pass / 0 fail / 0 skip**（含 w7-20c-engine 7/7、content-20c-seats、content-w7-seats）；data-dev 独立复跑同样 240/240 pass、canonical 100/100、W7 入口 20/20、lint/coverage strict exit 0。
- W7 测试项：① 20c 六席 init + 自动开启 + 主盘默认 1900/B0–B5/无新字段 + 主盘 opt-in 保留；② advancePeriod（EXT20 5 年拍）/advanceYear 到 2000 terminal + 主盘 1900/opt-in；③ entryYear/未知席/显式 false 错误/多入局年/bundle 元数据窥视；④ 20c 局规则复用全链路（阈值事件+节点 2 步+自动 failure ending+守卫+存读档）；⑤ 存读档/确定性/validateState 负例/bandsForWorld 一致性/snapshotWorld/serializeWorld/canonical 冻结；⑥ 真实 20c data 自动发现（manifest/loader 对接；种子落盘后真跑，否则如实 skip）；⑦ 扩展元数据健壮性（仅 entryYears 自动派生 X×、默认 EXT20 档）。

## 7. 限制 / 未做（W8+）
- **20c 种子内容**：终态 6/6 已落盘并通过本机真实发现用例（6 席建局/推进/规则 enabled/4 真实事件 resolve/3 真实节点走 1 步/auto 与 bundle 同 defs/存读档）；真实 `failureConditions` 0 席、真实 `thresholds` 0 条 → 阈值/自动失败语义在 20c 局内仅夹具验证。**不称 20c 完整（6/20 种子）**；真实 20c 内容审核/来源由 content-architect/writers/lead 负责。
- 不做：20c 完整 AI 世界（`initializeWorld` AI 席不接 20c；W8+）、20c 继任边/换席（canonical 480 边不改，`planSuccession` 对 20c 席按无 canonical 边处理）、20c 网络/共享库全量/词表扩展、20c 失败校准/成功条件、20c 多年入口变体、20c 14 席预留；20c 专属条件/数值条不做（失败/阈值复用 W6 内容字段）。
- `centuryExtension` 对主盘席显式 true 仍是既有 opt-in 到 2000（W0 测试语义）；**默认不延**（主盘仍 1900）。20c 席省略自动 true、显式 false 报错（不静默截）。
- `bandsForWorld` 仅加 `centuryExtension/extension/extensionBand/extensionEndYear` 选项；默认不变。
- 未做真实 20c 性能/内存实测；未改 data/ui/旧 v5；不称完整 20c/完整游戏/交付。
