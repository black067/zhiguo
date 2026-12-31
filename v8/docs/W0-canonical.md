# W0-canonical：canonical 号表与机器可读数据（交付记录）

> v8-world-architect · W0（task=impl-w0-canonical）· 2026-12-31
> 写作用域：`v8/src/content/canonical/**` ＋ 本文件。旧 v5 未改；不写产品功能；W0 只落号表，不宣称完整内容已完成。

## 1. 来源与依据

- 唯一权威：`temp/zhiguo-v8-design/world-scope-v81.md`（v8.1 终稿 2026-12-31；文首"最终数字（canonical，W0 冻结）"）——9 审核大区｜13 操作区｜54 次区域｜6 年代档｜10 入局年段｜120 可玩席＝64 主名单＋56 同批｜14 网络 6 族｜78 格 60●/18○｜拍长 250/50/25/20/10/5 年｜主盘约前10000–1900＋20 世纪 1914–2000 完整扩展包。
- 辅：`content-architecture-v81.md` / `systems-design-v81.md`（字段与 ID 约定）、`W0.md`（交付要求）、`docs/DESIGN_V8_1.md`（Q4 已定：真实为主干＋明确复合处境；`world_mode` 三案保留可切）。
- 未改终稿名单/数字；仅把文字表结构化为 JS 数据并补全几处终稿只给示例的次区域名称（见 §5）。

## 2. 落盘文件

| 文件 | 内容 |
|---|---|
| `v8/src/content/canonical/index.js` | 唯一入口：全部导出＋查询＋`validateCanonical()`＋default |
| `v8/src/content/canonical/areas.js` | `AUDIT_REGIONS`(9)、`AREAS`(13)、`SUBREGIONS`(54) |
| `v8/src/content/canonical/timeline.js` | `ERA_BANDS`(6，起止年/拍长/描述)、`ENTRY_PERIODS`(10)、`WORLD_TIMELINE`、`getBandForYear` |
| `v8/src/content/canonical/networks.js` | `NETWORK_FAMILIES`(6)、`NETWORKS`(14) |
| `v8/src/content/canonical/modes.js` | `WORLD_MODES`(3)＋默认/ID |
| `v8/src/content/canonical/ai-entities.js` | `AI_ENTITIES` 空名单＋计划/类别/schema（不编造） |
| `v8/src/content/canonical/successor-edges.js` | `SUCCESSOR_EDGES` 5 条样例＋schema＋450–600 计划 |
| `v8/src/content/canonical/coverage.js` | `deriveCoverage` / `coverageSummary`（78 格由 `availableBands` 推导） |
| `v8/src/content/canonical/seats/oz-01.js` … `oz-13.js` | 13 个操作区各一文件；`index.js` 汇总为 `SEATS` |
| `v8/src/content/canonical/_seat.js` | 席位工厂（入局年→档、别名、类型标签、polityType） |
| `v8/src/content/canonical/README.md` | 字段/查询/口径说明（给 data/engine/ui） |

## 3. 导出形状（for data-dev / engine-dev / ui-dev）

顶层命名导出：`WORLD_META`、`AUDIT_REGIONS`、`AREAS`、`OP_ZONES`（=AREAS）、`SUBREGIONS`、`ERA_BANDS`、`ENTRY_PERIODS`、`SEATS`、`SEATS_BY_ID`、`NETWORKS`、`NETWORK_FAMILIES`、`COVERAGE`、`COVERAGE_MATRIX`、`COVERAGE_BY_AREA`、`WORLD_MODES`、`WORLD_MODES_BY_ID`、`DEFAULT_WORLD_MODE`、`WORLD_MODE_IDS`、`AI_ENTITIES`、`AI_ENTITIES_PLAN`、`SUCCESSOR_EDGES`、`SUCCESSOR_EDGE_SCHEMA`、`SUCCESSOR_EDGE_PLAN`、`SUCCESSOR_EDGE_KINDS`、`WORLD_TIMELINE`、`getSeatById`、`getSeatsByName`、`getSeatsByArea`、`getSeatsByBand`、`seatsForEntry`、`getArea`、`getAuditRegion`、`getSubregion`、`getBand`、`getEntryPeriod`、`getBandForYear`、`getNetwork`、`getNetworkFamily`、`getCoverageCell`、`getSuccessorEdgesFrom`、`getSeatsWithCrossArea`、`deriveCoverage`、`coverageSummary`、`validateCanonical`。另有 default export（对象含主要常量/查询）。

**兼容别名**：对象同时含 camelCase 与 snake_case（`areaId`/`area_id`/`op_zone_id`、`entryYear`/`entry_year`、`startYear`/`start_year`/`endYear`/`end_year`/`turnYears`/`years_per_period`、`entryPeriods`、`subregionIds`/`subregion_id` 等）。`COVERAGE` 为 78 格平铺数组；`COVERAGE_MATRIX.matrix` 同数组，另 `byArea`、`summary`。

**SEATS 核心字段**：`id`（`seat.<opzoneCode>.<slug>`）、`name`、`areaId`/`opZone`/`op_zone_id`、`opZoneCode`、`auditRegionId`/`auditRegionName`、`subregionIds`/`subregionId`、`crossAreaIds`、`entryYear`、`entryYearLabel`、`entryOptions[{year,label,bandId}]`、`entryYears`、`entryBands`、`band`/`bandId`、`ongoingBands`、`availableBands`/`playableBands`、`entryPeriods`、`type`、`typeLabel`、`polityType`、`summary`、`roster`（`main`|`cohort`）、`listGroup`（`main`|`same_batch`，仅工程）、`isNonState`/`isColonial`/`isIndustrial`、`tags`、`compositeMark`、`compositeProvenance`、`realNameStatus`、`evidence`、`disputes`、`sourceConfidence`、`networkIds`、`notes`、`w0Status`。

**年代/入局**：`ERA_BANDS[i] = {id:'B0'..'B5', name, order, startYear, endYear, turnYears, turnsTo1900, summary, isLadderLevel:false, isUnlock:false}`，区间 `[startYear,endYear)`；`ENTRY_PERIODS[i] = {id:'E0'..'E9', year, bandId, order, label, allowedSeatLogic}`。`WORLD_META.timeline = {startYear:-10000, mainEndYear:1900, mainEndLabel, extension:{id:'EXT-20C', startYear:1914, endYear:2000, status:'complete_extension_design', internalNodes:[1914,1945], note}}`。

**AI/继任**：`AI_ENTITIES = {status:'planned_not_enumerated_w0', targetCountMin:60, targetCountMax:80, categories[6], entitySchema, entities:[], batchPlan}`；`SUCCESSOR_EDGES` 为 5 条样例（`status:'sample'`），`SUCCESSOR_EDGE_PLAN` 记 450–600、每席 3–6、W1+ 补齐。

## 4. 统计（`validateCanonical()` 实测，W0 落盘时）

- 通过：`ok=true`，`errors=[]`。
- 9 审核大区 / 13 操作区 / 54 次区域 / 6 年代档 / 10 入局年段 / **120 席（main 64、cohort 56）** / 14 网络（6 族）/ 78 格 **60●、18○**。
- 每档●数（B0→B5）：**[1, 7, 13, 13, 13, 13]**；B0●＝OZ-12；B1○＝OZ-02、03、05、08、09、10。
- 每区席数：OZ-01 8｜02 8｜03 10｜04 10｜05 9｜06 12｜07 15｜08 13｜09 10｜10 7｜11 9｜12 3｜13 6；欧洲 15/120＝12.5%。
- 每区主名单/同批：①6/2 ②4/4 ③5/5 ④5/5 ⑤5/4 ⑥7/5 ⑦9/6 ⑧8/5 ⑨3/7 ⑩4/3 ⑪4/5 ⑫1/2 ⑬3/3。
- `seatsForEntry` 示例：E0=1（澳原住民）、E4=51、E8=27。
- 命令：`node -e "import('./v8/src/content/canonical/index.js').then(m=>{const r=m.validateCanonical();console.log(r.ok,r.errors,r.stats)})"`（从项目根运行）。
- **data-dev 的 `tools/coverage.mjs` 已跑通并交叉核对**（2026-12-31）：ok=true，9/13/54/6/10/120（main 64、same_batch 56）/14 网络（6 族 3/3/4/1/1/2）/78 格 60●18○（每档 1/7/13/13/13/13）/OZ-07 15/120=12.5%；crossAreaIds 计入推导（⑬ B1●，⑫/⑬ primary 席数 3/6 不重复计），COVERAGE 的 playable/status/seatCount 与 SEATS 逐格一致。仅 2 个 warning（非错误）：AI_ENTITIES.entities 空（planned，60–80 待 W1+）、SUCCESSOR_EDGES 仅 5 样例（450–600 待 W1+）。
- **W0 配额/覆盖缺口记录（不改名单，W1+ 复核）**：按审核大区席位占比，4 个大区 <10%——东南亚 9/120=7.5%、南亚 10/120=8.3%、中亚—内亚 10/120=8.3%、大洋洲—太平洋 9/120=7.5%；欧洲—地中海 12.5%≤20%；每区≥2 类型；非国家/联盟/城市网络类 37/120=30.8%。这些是覆盖审计的观察项，终稿 120 名单与数字冻结，不因此增删。

## 5. 口径/勘误（不改 120/56/60●18○ 总数；W1+ 复核）

1. **矩阵推导**：`●` 当且仅当该区（primary 或 cross）有席 `availableBands` 含该档。`availableBands = entryBands ∪ ongoingBands`；`ongoingBands` 只给 4 席：澳原住民 B1–B5（深时—1788 持续；附殖民—现代档案）、拉皮塔—新几内亚 B2、甘丹颇章 B5、荷属东印度 B5。
2. **跨区挂靠**：`拉皮塔—新几内亚` primary=OZ-12、`crossAreaIds=['OZ-13']`。终稿 §2.3 将其列于 ⑫，但 §1.4 与矩阵 ⑬ B1●（且 B1 共 7 区）需它计入 ⑬；本数据用 cross 挂靠，使 **⑬ B1●/B2●** 由该席承载，同时 **⑫ seat 数仍 3、⑬ 6**（按 primary 计）。覆盖推导须计入 `crossAreaIds`；`seatCount` 同步计入（⑬ B1 seatCount=1、B2 seatCount=2）。`迦太基` primary=OZ-07、cross=['OZ-06'] 仅双挂提示，不改矩阵。
3. **次区域名称补全**（终稿 §1.2 只给示例）：OZ-01 第 5 项「巴蜀—汉中」；OZ-13 第 1 项「西波利尼西亚—密克罗尼西亚」（容纳南马都尔—雅浦）；OZ-08 采用「萨赫勒—西非／几内亚湾—中非／东非—之角·斯瓦希里／南部非洲」；其余按终稿示例逐项落为 SR-xx-01…。⑫ 为 2 个次区域（终稿表列 2），其余 3–6，合计 54。
4. **终稿文字小出入**：§2.2 标题写「⑫澳大利亚—美拉尼西亚（2）」，但主名单仅列 1 席（澳原住民；澳殖民地已入同批）；canonical 按主名单 1＋同批 2（拉皮塔—新几内亚、澳大利亚殖民地）＝3，与 §1.4「⑫ canonical … 3」与内容/系统稿一致。`world-scope-v81.md` 属设计稿，本 W0 不改它；在此记录，待 W1 文本勘误。
5. **W0 补的入局年（终稿同批只列名）**：同批 56 席按史料/终稿年代给出 `entryYear` 草案（如 元 1271、太平天国 1851、三国—新罗 −57、高丽 918、镰仓—室町 1185、琉球 1429、回鹘 744、辽—金 907/1115、帖木儿 1370、准噶尔—哈萨克 约1635、丝路绿洲城邦 约−200、笈多 320、德里苏丹 1206、维查耶纳伽尔 1336、马拉塔 1674、迈索尔 1761、阿瑜陀耶 1351、蒲甘—贡榜 1044/1752、占婆 192、西属菲律宾 1565、赫梯 约−1650、塞琉古—托勒密 −305、塞尔柱 1037、穆罕默德·阿里埃及 1805、摩洛哥 约1070、法兰克—加洛林 481/800、威尼斯 697、波兰—立陶宛 1569、哈布斯堡奥地利 1526、米诺斯—迈锡尼 约−1600、迦太基 约−814、刚果 1390、贝宁 约1440、达荷美 约1600、索科托 1804、卡涅姆—博尔努 约800、卡霍基亚 约1050、普韦布洛—查科 约850、大平原骑马文化 约1700、西北海岸 约1700、特库姆塞联盟 1808、英属加拿大 1763、霍普韦尔—阿德纳 约−200、奥尔梅克 约−1200、特奥蒂瓦坎 约−100、后古典玛雅 约1000、查文 约−900、蒂瓦纳库—瓦里 约500、拉普拉塔—阿根廷 1810、马普切 约1700、耶稣会瓜拉尼 1609、拉皮塔—新几内亚 约−1500、澳大利亚殖民地 1788/1830、拉帕努伊 约1200、南马都尔—雅浦 约1200、萨摩亚 约1800），均为约数/草案，W1+ 史料核定后可改 `entryOptions`，不改席名/归属/计数。个别终稿未给年代的额外入局年（如都铎? 无）不新增。
6. **类型/标签**：`type` 为描述性政体/社会类型（不是阶段/等级）；`polityType` 为粗类（non_state/chiefdom/city_state/kingdom/empire/league/confederation/republic/colonial_state/company…），供覆盖统计；`isNonState`、`isColonial`、`isIndustrial` 为方便配额的布尔标记（W0 初标，W1+ 可按 schema 修正）。
7. **真实/复合**：`compositeMark='composite'` 用于明确复合处境（澳大利亚原住民、大平原骑马文化、西北海岸、拉皮塔—新几内亚、霍普韦尔—阿德纳、查文、南马都尔—雅浦等）；`'mixed'` 用于两个历史政体/考古学文化合成一席（良渚—龙山、匈奴—突厥、米诺斯—迈锡尼、两河? 两河为 none（历史多入局年）、库施—阿克苏姆、群岛海权、奥尔梅克、特奥蒂瓦坎、蒂瓦纳库—瓦里、马普切 none 等）。`evidence=[]`、`disputes=[]`、`sourceConfidence=null` 为 W0 占位（W1 填）；名称/定位为终稿草案（`realNameStatus='historical_draft'`），W0 不写死未核定的真实人物细节。
8. **`listGroup`/`roster`**：仅工程分组（64 主名单、56 同批）；同规格同批首发，**不是** DLC/解锁/质量/范围差；玩家呈现不显示。

## 6. W0 未做（W1+；诚实清单）

> **W1 更新（2026-12-31）**：`ai-entities.js` 已补 **72 个 AI-only/世界体系实体**（13 操作区覆盖，含城邦/商业共和国/汗国/土邦/修会领/教团/公司/海盗/逃奴/商团/部落/游群；lite 档案、证据占位）；`successor-edges.js` 已补 **480 条继任边**（120 席各 4 条，3–6 带内；工作图谱、certainty 标注、证据待 W4 核）。`index.js` 增导出/校验。详见 `docs/W1-canonical.md`。本节以下条目除 AI 名单/继任全量外仍未做（dossier/六环初值/78 格 full 内容/共享库/证据实际内容）。

- 120 席的完整 dossier（11 字段全量）：F/R/I/G/A/P 初值、内部地区×群体 3–6 个的详细剖面、思想资源 5–8 与当下思潮/载体/机构、目标簇、行动者 8–12、政策/改革候选、网络接口、证据/争议/复合理由全文——**W0 只填了 canonical 骨架字段（id/名称/区/次区域/入局年/档/类型/一句定位/标签/复合标记占位）**。
- 区域×年代包（78 格 full 内容，含 18 个 ○ 格的完整 AI/网络/复合内容）、6 跨区体系包、共享库（政策/知识/事件/节点/传统/思潮条件）。
- AI 实体（60–80）档案：W0 `entities=[]`，只给类别/计数计划/schema。
- 继任图谱全量（450–600 边）：W0 仅 5 条样例与 schema；每席 3–6 条待 W1+。
- `evidence[]`、`disputes[]`、`sourceConfidence` 的实际内容；`world_mode` 另两案（fictional_composite/strict_real）的名称/史料替换表。
- 六环规则/初值/平衡、LOD 实现、界面、测试夹具（由 data/engine/ui 组负责，不属本目录）。

## 7. 接口给各组的提醒

- **data-dev**：`COVERAGE` 用 `deriveCoverage(SEATS, AREAS, ERA_BANDS)` 推导；交叉核对时请把 `seat.crossAreaIds` 计入（仅拉皮塔—新几内亚→OZ-13 影响矩阵；迦太基→OZ-06 不影响）。若你按"仅 primary"推导会得 ⑬ B1○ 而总数 59●/19○——请用 cross 口径（或直接读 `COVERAGE`）。`WORLD_MODES` 为数组；`AI_ENTITIES` 为对象（`entities:[]`）；`SUCCESSOR_EDGES` 5 样例。
- **engine-dev**：`createGame({seatId, entryYear})` 的允许年＝`seat.entryYear` 或 `seat.entryOptions[].year`；年代档用 `getBandForYear` 或 `ERA_BANDS`；`WORLD_META.timeline` 给主盘/扩展边界；`entryPeriod` 按年份落在 `ENTRY_PERIODS` 的推荐段推导（E0..E9 锚点年，1861 等落最近段/按 `getEntryPeriod` 精确年匹配，W0 无逐段区间，可按最近锚点或 band）。
- **ui-dev**：入口用 `ENTRY_PERIODS`→`seatsForEntry(entryId)`→`AREAS`/`SUBREGIONS`→席卡（`name/summary/entryYearLabel/typeLabel/compositeMark`）；不显示 `roster/listGroup`；○ 档写"该档无起始席，以 AI 世界/复合内容存在"；真实/复合占位显示 `compositeMark`/`compositeProvenance`，证据/争议显示"待 W1"。
