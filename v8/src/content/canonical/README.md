# canonical（W0 · 机器可读号表与名单）

**唯一来源**：`temp/zhiguo-v8-design/world-scope-v81.md`（v8.1 终稿 2026-12-31）。本目录只做号表/机器数据；不改名单、不改数字，不写 dossier、六环初值、全量继任、AI 实体档案（W1+）。

## 文件

- `index.js` — 唯一入口（纯 ESM，无 JSON import assertion）。导出全部 canonical 常量与查询、`validateCanonical()`、default。
- `areas.js` — `AUDIT_REGIONS`(9)、`AREAS`(13)、`SUBREGIONS`(54)。
- `timeline.js` — `ERA_BANDS`(6)、`ENTRY_PERIODS`(10)、`WORLD_TIMELINE`、`getBandForYear(year)`。
- `networks.js` — `NETWORK_FAMILIES`(6)、`NETWORKS`(14)。
- `modes.js` — `WORLD_MODES`(3，默认 `historical_mixed`)、`WORLD_MODES_BY_ID`、`DEFAULT_WORLD_MODE`。
- `ai-entities.js` — `AI_ENTITIES`（W0 `entities: []`，只给计划/类别/schema）、`AI_ENTITIES_PLAN`、`AI_ENTITY_CATEGORIES`、`AI_ENTITY_SCHEMA`。
- `successor-edges.js` — `SUCCESSOR_EDGES`（W0 仅 5 条样例）、`SUCCESSOR_EDGE_SCHEMA`、`SUCCESSOR_EDGE_PLAN`（450–600 待 W1+）。
- `coverage.js` — `deriveCoverage(seats, areas, bands)`、`coverageSummary`；由 `SEATS.availableBands` 推导 78 格。
- `seats/oz-01.js` … `seats/oz-13.js` — 每区一个文件，导出该区席数组；`index.js` 汇总为 `SEATS`。
- `_seat.js` — 席位工厂（输入缩写展开为 canonical 席对象、camel/snake 别名、类型标签、入局档推导）。

## 最终数字（W0 冻结；与终稿一致）

| 项 | 数 |
|---|---|
| 审核大区 `AUDIT_REGIONS` | 9（AR-01…AR-09） |
| 操作区 `AREAS`/`OP_ZONES` | 13（OZ-01…OZ-13） |
| 次区域 `SUBREGIONS` | 54（每区 2–6；⑫为 2，其余 3–6） |
| 年代档 `ERA_BANDS` | 6（B0…B5；拍长 250/50/25/20/10/5 年） |
| 入局年段 `ENTRY_PERIODS` | 10（E0…E9） |
| 可玩席 `SEATS` | **120＝64 主名单 + 56 同批**（同规格、同批首发、无扩展/DLC；`listGroup` 仅工程字段） |
| 网络 `NETWORKS` | 14 条 / 6 族 |
| 覆盖矩阵 `COVERAGE` | 78 格 = **60● / 18○**（B0 1/13、B1 7/13、B2–B5 13/13） |
| 世界模式 `WORLD_MODES` | 3（`historical_mixed` 默认/推荐、`fictional_composite`、`strict_real`） |
| AI-only | 计划 60–80（W0 不编造，`AI_ENTITIES.entities=[]`） |
| 继任边 | 计划 450–600（W0 仅 5 样例） |

每区主名单/同批/合计（64/56/120）：①6/2/8 ②4/4/8 ③5/5/10 ④5/5/10 ⑤5/4/9 ⑥7/5/12 ⑦9/6/15 ⑧8/5/13 ⑨3/7/10 ⑩4/3/7 ⑪4/5/9 ⑫1/2/3 ⑬3/3/6。欧洲—地中海 15/120＝12.5%。

## 字段约定

- **年份**：整数；负数＝公元前（`-3000`＝前3000）；**无公元 0 年**。年代档区间 `[startYear, endYear)` 左闭右开（B0 `-10000..-3500`、B1 `-3500..-1200`、B2 `-1200..500`、B3 `500..1450`、B4 `1450..1750`、B5 `1750..1900`）。主盘终点 1900；20 世纪 1914–2000 为完整设计扩展包（`WORLD_TIMELINE.extension`，1914/1945 仅包内节点）。
- **入局**：`ENTRY_PERIODS` 是 10 个推荐入局年段（年＝推荐切片）；**实际起始年＝席位的 `entryYear`**；多入局年席看 `entryOptions[{year,label,bandId}]`（用其中之一）。
- **席对象 `SEATS[i]`**（camel + snake 别名）：`id`（`seat.<opzoneCode>.<slug>`）、`name`、`areaId/op_zone_id/opZone`、`opZoneCode`、`auditRegionId/audit_region_id/auditRegionName`、`subregionIds/subregionId/subregion_id`、`crossAreaIds`、`entryYear/entry_year`、`entryYearLabel`、`entryOptions`、`entryYears`、`entryBands`、`band/bandId`、`ongoingBands`、`availableBands/playableBands`、`entryPeriods`、`type`、`typeLabel`、`polityType/polity_type`、`summary/positioning`、`roster`（`main`|`cohort`）、`listGroup`（`main`|`same_batch`，仅工程）、`isNonState/is_non_state`、`isColonial`、`isIndustrial`、`tags`、`compositeMark`（`none`|`mixed`|`composite`）、`compositeProvenance`、`realNameStatus`（`historical_draft`|`mixed`|`composite`）、`evidence[]`、`disputes[]`、`sourceConfidence`、`networkIds[]`、`notes`、`w0Status`。
- **`availableBands`** = `entryBands`（入局年所在档）∪ `ongoingBands`（本档无入局年但席位在位的档，仅少数长席：澳原住民 B1–B5、拉皮塔 B2、甘丹颇章 B5、荷属东印度 B5）。覆盖矩阵由 `availableBands` 推导。
- **`COVERAGE`**：78 格平铺数组，每格 `{areaId, areaName, op_zone_id, bandId, band_id, playable, status:'●'|'○', marker, seatCount, entrySeatCount, ongoingSeatCount, seatIds[], note}`；`COVERAGE_MATRIX={matrix, byArea, summary}`、`COVERAGE_BY_AREA`。○ 格（18）＝B0 除 ⑫ 外 12 格 + B1 的 ②③⑤⑧⑨⑩；**○ 不是可玩入口**，是完整 AI/世界/网络/复合内容的档位（不是薄档/占位）。
- **`WORLD_MODES`**：3 案对象 `{id,label,isDefault,recommended,description,appliesTo}`；`historical_mixed` 为默认推荐（用户 Q4 已拍板：真实为主干＋明确标注复合处境），三案仍可切；结构不依赖 `world_mode`。W0 不写死未核定的真实人物细节：`evidence=[]`、`disputes=[]`、`sourceConfidence=null`。

## 查询（`index.js`）

`getSeatById(id)`、`getSeatsByName(name)`、`getSeatsByArea(areaId)`、`getSeatsByBand(bandId)`、`seatsForEntry(entryIdOrYear)`（返回 `entryPeriods` 含该段、即 `availableBands` 含该段 band 的席）、`getArea(idOrName)`、`getAuditRegion(idOrName)`、`getSubregion(id)`、`getBand(bandId)`、`getEntryPeriod(idOrYear)`、`getBandForYear(year)`、`getNetwork(id)`、`getNetworkFamily(id)`、`getCoverageCell(areaId,bandId)`、`getSuccessorEdgesFrom(seatId)`、`getSeatsWithCrossArea(areaId)`、`deriveCoverage`、`coverageSummary`、`validateCanonical()`（返回 `{ok, errors, stats}`）。

## 跨区挂靠与数据口径（读此避免"diff"）

1. **拉皮塔—新几内亚**：`areaId=OZ-12`（主区，⑫ 席数 3），`crossAreaIds=['OZ-13']`。终稿 §2.3 把它列在 ⑫，但 §1.4 与矩阵 ⑬ B1● 需要它计入 ⑬；本数据用 cross 区挂靠，使矩阵 ⑬ B1●/B2● 由该席承载，**区席数仍按 primary 计（⑫3、⑬6）**，总数 120 不变。覆盖推导（`deriveCoverage`）对 primary+cross 计；若实现另写推导，请同样计入 `crossAreaIds`。
2. **迦太基**：`areaId=OZ-07`，`crossAreaIds=['OZ-06']`（仅双挂提示，不改矩阵；⑥ B2 已由其他席为 ●）。
3. **次区域名称**：终稿 §1.2 只给示例；W0 按 54 数补全：OZ-01 第 5 项「巴蜀—汉中」；OZ-13 第 1 项「西波利尼西亚—密克罗尼西亚」（容纳南马都尔—雅浦）；OZ-08 采用「萨赫勒—西非／几内亚湾—中非／东非—之角·斯瓦希里／南部非洲」。
4. **终稿文字小出入（不改数字）**：终稿 §2.2 标题写「⑫澳大利亚—美拉尼西亚（2）」但主名单仅列 1 席（澳原住民；澳殖民地已入同批），canonical 按 **⑫主名单 1＋同批 2＝3**；⑬主名单 3＋同批 3＝6。一切以本数据与 `validateCanonical()` 为准。
5. **主名单/同批**：`roster`/`listGroup` 是 W0 工程分组（64+56），**不是 DLC、不是解锁、不是质量/范围差**；同规格、同批首发。玩家呈现不显示这两个字段。

## 自检

```bash
# 从项目根（projects/games/zhiguo）
node -e "import('./v8/src/content/canonical/index.js').then(m=>{const r=m.validateCanonical();console.log(r.ok,r.errors,r.stats.counts)})"
```
期望：`true [] { auditRegions:9, areas:13, subregions:54, bands:6, entryPeriods:10, seats:120, mainListSeats:64, sameBatchSeats:56, networks:14, networkFamilies:6, coverageCells:78, playableCells:60, aiCells:18, ... }`，`bandPlayableOrder: [1,7,13,13,13,13]`。
