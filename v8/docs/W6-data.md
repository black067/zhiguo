# W6 数据层：24 新席至 80/120（主名单收尾）、failureConditions 透传、篇幅（汉字数）报告

> 范围：W6 批次（完整游戏工程的内容与系统批次，不是交付/切片/原型）。本文件记录 data-dev 的 W6 写作用域：`v8/src/content/packs/{manifest,seat-loader,seat-pack,runtime,index}.js`、`v8/tools/{lint-content,coverage}.mjs` 的 W6 口径、`v8/tests/content-w6-seats.test.mjs`、`v8/tests/content-{seat-pack,w3,w4,w5}*.test.mjs` 适配、本文件。**未改** canonical 冻结名单（只读 120 席）、core、ui、旧 v5、根 package.json、共享库（W6 仍 60 traditions / 27 formation_schema，不强制再扩，见 `W5-lib.md`；data loader/测试动态兼容）。
> W5 文档见 `W5-data.md`（W5 时点口径：56 席 / 55 必做 / 事件节点透传 / 真实 event 2 席）；W6 起 `--require-seats` / `coverage --strict-seats` 的 required 口径是 **79 席**（W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20 + W6 新 24），可选 `[asante]`，合计 **80/120**（64 主名单 + 16 同批，以 canonical `SEAT` 为准）。

## 1. W6 清单（`packs/manifest.js`）

| 常量 | 值 |
| --- | --- |
| `W6_SEAT_IDS`（新 24；9 主名单 + 15 同批） | 主名单 9：`seat.southeast-asia.dai-viet`、`seat.sub-saharan-africa.swahili-city-states`、`seat.north-america.british-north-america-usa`、`seat.mesoamerica.new-spain`、`seat.mesoamerica.mexico-republic`、`seat.andes-south-america.caral`、`seat.andes-south-america.spanish-peru`、`seat.andes-south-america.brazil`、`seat.polynesia-micronesia.maori`；同批 15：`seat.east-asia-core.taiping`、`seat.northeast-asia.goryeo`、`seat.northeast-asia.kamakura-muromachi`、`seat.inner-asia.liao-jin`、`seat.inner-asia.timurid`、`seat.inner-asia.uyghur`、`seat.southeast-asia.ayutthaya`、`seat.south-asia.delhi-sultanate`、`seat.west-asia-north-africa.seljuk`、`seat.west-asia-north-africa.morocco`、`seat.west-asia-north-africa.hittite`、`seat.sub-saharan-africa.kongo`、`seat.north-america.cahokia`、`seat.europe-mediterranean.frankish-carolingian`、`seat.europe-mediterranean.venice` |
| `W6_REQUIRED_SEAT_IDS`（必做 79） | `W2_REQUIRED_SEAT_IDS`（7）＋`W3_SEAT_IDS`（12）＋`W4_SEAT_IDS`（16）＋`W5_SEAT_IDS`（20）＋`W6_SEAT_IDS`（24） |
| `W6_OPTIONAL_SEAT_IDS`（可选 1） | `['seat.sub-saharan-africa.asante']`（W2 可选已落盘） |
| `SEAT_PACK_FILES`（80 席） | W2 10 + W3 12 + W4 16 + W5 20 + W6 24 去重（每席 → `<seatId>.js`，`packs/seats/`） |
| 历史常量 | `W2_*`（10/7/3）、`W3_*`（12/19/[asante]）、`W4_*`（16/35/[asante]）、`W5_*`（20/55/[asante]）保留不变 |

- 多入局年席本批只取 canonical 一个入局年（`seat.entry_year`）：liao-jin 907|1115 → 907、british-north-america-usa 1607|1776|1789 → 1607、brazil 1500|1822 → 1500、frankish-carolingian 481|800 → 481；其余单年（taiping 1851、goryeo 918、kamakura-muromachi 1185、timurid 1370、uyghur 744、dai-viet 1010、ayutthaya 1351、delhi-sultanate 1206、seljuk 1037、morocco 1070、hittite -1650、swahili-city-states 950、caral -2600、maori 1300、kongo 1390、cahokia 1050、new-spain 1521、mexico-republic 1821、spanish-peru 1533、venice 697）；多年入口（1776/1789、1115、800、1822 等）为后续条件化或 W7+ 多年变体。省略 `entryYear` 用 pack 的 `seat.entry_year`；与 pack 不一致 → `E-PACK-036`；canonical 不适用 → `E-PACK-033`。
- `scanSeatPackages` 缺省 `requiredIds = W6_REQUIRED_SEAT_IDS`、`optionalIds = W6_OPTIONAL_SEAT_IDS`；传 `requiredIds: W2/W3/W4/W5_REQUIRED_SEAT_IDS` 可做各自收尾门（7 / 19 / 35 / 55）；新增 `w6Required:24`、`w6Present`、`w6Han`、`hanCounts`；`entryPolicySeats` / `entryPolicyMissing` 自 W6 起口径 = **W6_SEAT_IDS**（W6 24 席），另给 `entryPolicyW5Seats` / `entryPolicyW5Missing`（W5 20 席）、`entryPolicyW4Seats` / `entryPolicyW4Missing`（W4 16 席）。
- 落盘自动发现不变（`discoverSeatFiles`）：W6 24 席文件写入 `packs/seats/` 即被 scan/load 发现；W7+ 余 40 同批席不在文件表 → missing（不造假）。

## 2. 入口可提执行模板检查（`seat-pack.js` `entryPolicy`；W6 沿用，W4+W5+W6 启用）

`validateSeatPack(pack, {..., requireEntryPolicy})` 产出 `entryPolicy`（所有席都有报告；`requireEntryPolicy` 对 **W4 16 + W5 20 + W6 24** 席由 `scanSeatPackages`/`runtime.loadSeatContent` 传 true；W2/W3 不强求、不产生 W46）。规则同 W5（见 `W5-data.md` §2）：

- `hasExecution`：template 自己的 `execution`（或 `parameters.execution`）有 `executor`（每个 id ∈ pack `actors`）、`flows` ≥1 且每条 `unit` 为非空字符串。
- `staticallyBlocked`（pack `objects.conditions` 中为 false 的条件键）/ `unverifiedConditions`（未登记条件键）/ `yearBlocked`（`applies_if.years` 不含入口年）/ `alreadyInForce`（在行 clause 的 `policyRef|templateRef` 指向该模板）→ 均不算严格 eligible。
- **`eligible`（严格静态）** = `hasExecution && !staticallyBlocked && !unverifiedConditions && !yearBlocked && !alreadyInForce`；`candidates` = `executionOk`；`E-PACK-W46`（warning，不阻断 ok）= `requireEntryPolicy && eligible.length === 0`。
- **W6 目标：24 席每席至少 1 个严格 eligible 入口模板（24/24）**；W5 20/20、W4 16/16 不回归。测试逐席硬断言并在 W6 收尾门断言 `entryPolicySeats.length === 24`、`entryPolicyW5Seats === 20`、`entryPolicyW4Seats === 16`；content-architect/engine 用 `createGameAsync→listAvailablePolicyProposals→takePolicyProposal→advanceYear→tickLog execution` 真跑复核。
- 报告出口：`loadSeatContent(...).entryPolicy`；`scanSeatPackages().reports[id].entryPolicy`、`entryPolicySeats/Missing`（W6 口径）、`entryPolicyW5Seats/W5Missing`、`entryPolicyW4Seats/W4Missing`；lint/coverage JSON + 文本行（W6 入口 n/24、W5 历史 k/20、W4 历史 k/16）。

## 3. failureConditions 透传（W6 新增；与 engine-dev 对齐定稿）

`objects.failureConditions`（别名 `failure_conditions` / `failures` / `endings` / `collapseConditions` / `collapse_conditions` / `failureDefs`）是 **engine W6 内容驱动的自动失败/崩解定义**口径。

- **归一化/校验（宽松）**：每条须为对象；`id` 必填且唯一字符串（缺失/重复报 `E-STRUCT-004`）；禁用键深扫（`support_score`/`organization_level`/`tier`/`unlock`/`family_count`/`quota`/`rank`/`scale_0_5`/`tax_bonus`/`stability_bonus`/`numeric_effects`/`effects` 数值或非钩子形态… 报 `E-QUANT/E-STAGE/E-ORDINAL/E-QUOTA`）。
  - **`effects`**（含嵌套在 `consequences` 对象内的 `effects`）按 events/nodes 相同口径放行引擎对象形态 `[{hook, params}]`/单对象/白名单字符串（`HOOK_IDS` 静态 31 个）；嵌套 `params` 仍禁固定加成键（`stability_bonus`/`tax_bonus` 等照报 `E-QUANT-001`）；未知 hook/`params` 非对象 → `E-STRUCT-004`。
  - **`consequences`** 无需特判：`[{hook, params}]` 数组、`{effects:[...], H:[...]}`、单 hook 对象、H 模板对象（`who_orders`/`who_executes`/`who_bears`/`harms`/`text_concise`/`text_explicit`/`mechanism_effects`/`evidence_refs`）均被深层扫描且无禁键、自然放行；`H`/`hazard` 可为 H 模板对象或数组，原样透传。
  - **`thresholds` / `register_thresholds`**：元素 `{register|registerId|name, region?, op:'gte'|'lte'|'gt'|'lt', value, years?}` —— 这些键均非禁键，原样透传（data 不解释阈值）；`yearsToTrigger`/`graceYears`/`precursorYears`/`windowYears` 等同样放行。`register` 是 `state.registers[region][register]` 的**名称**（如 `tax_grain`，不是 `OZ-01:tax_grain`）。
  - `appears_if|conditions` 宽松（字符串/数组/对象均可），data 不解释语义；`facts`/`flags`/`evidence_refs`/`sources`/`whoBears`/`who`/`onTrigger` 等原样透传。
- **数据约定（避免误触发）**：真实 `failureConditions` **入口不得已满足**（用入口为真的条件/阈值不满足的阈值/未解析事实，或 `yearsToTrigger≥2`/`graceYears≥2`）——engine 的 `w6-*.test.mjs` 会自动发现带定义的真实 pack 并硬验（初始化→ending 阶段不误触发→后续年/阈值满足→自动 ending 写入→守卫/存读档）；阈值/条件未解析→不触发（不造假）。
- **bundle 输出**：`bundle.failureConditions` = 全部定义（**仅非空时**输出）；非空时另给 `bundle.failureDefs`（同内容别名）。**无定义**的包：bundle 没有 `failureConditions`/`failureDefs` 键 → 老包行为与字节不变（测试保证）。engine 读取顺序 `failureConditions`→`failure_conditions`→`failureDefs`→`failures`→`endings`→`collapseConditions`→`collapse_conditions`（任一非空即可），存入 `state.failureConditions`（keyed by id）；无定义 → ending 阶段 no-op。
- **engine 约定字段**：`{id, name|title, kind:'collapse'|'conquest'|'revolution'|'deposition'|'fragmentation'|'fiscal_collapse'|'other', description|summary, appears_if|conditions, facts?/flags?, thresholds|register_thresholds?:[{register, region?, op, value, years?}], yearsToTrigger|graceYears?, evidence_refs?|sources?, whoBears?|who?, consequences?, effects?, H?|hazard?, onTrigger?}`。

## 4. 篇幅（汉字数）报告（W6 新增；不硬阻断）

- `validateSeatPack(pack, ...).hanCount`：pack 全部字符串内容（JSON 序列化）中 CJK 统一表意文字 `\u4e00-\u9fff` 计数（`countHanChars`）；`loadSeatContent(...).hanCount` 同。
- `scanSeatPackages()`：`reports[id].hanCount`（每席）、`hanCounts`（id→汉字数，全部已落盘席）；`w6Han = { targetMin:4000, targetMax:12000, count, min, max, avg, over:[超 12k 席], under:[<4k 席], seats:[{seatId, hanCount}] }`（W6 24 席范围）。
- lint 文本（always，含 `--quiet`）：
  - `W6 篇幅（汉字数，目标 4–12k/席，不硬阻断）：n/24 席；范围 min–max，均值 avg；超 12k：…；<4k：…`
  - `W6 汉字数：seat=nn …`（逐席）
  - 非 quiet 每席行 `- <seatId> OK entryYear=… 汉字 n：actor …`
- lint/coverage JSON：`sections.seatPacks.w6Han`、`hanCounts`、`reports[id].hanCount`；coverage 文本同样输出篇幅行与每席 `汉字 n`；`coverage` JSON `seatPacks.w6Han/hanCounts/reports[id].hanCount`。
- W6.md 目标 **4–8k 汉字/席、硬上限约 12k**；报告**不硬阻断**（不因超 12k 判失败），超 12k / <4k 在 lint/coverage/`W6-data.md` 如实列出，由 content-architect/lead 复核裁量。

## 5. 批量只读 helper（沿用；W6 80 席任意子集可用）

```js
import { loadSeatContents } from '../src/content/packs/index.js';
const { ok, requested, okIds, failed, results } = await loadSeatContents(seatIds, { entryYear?, entryYearBySeat? });
// results[seatId] = loadSeatContent(seatId, entryYear) 的结果（含 bundle/errors/status/entryPolicy/hanCount）
```
- 带 events/nodes 的席：`bundle.events`/`bundle.eventDefs`/`bundle.nodes`/`bundle.nodeDefs` 透出；带失败条件的席：`bundle.failureConditions`/`bundle.failureDefs` 透出；`results[id].bundle` 可直接给 engine `initializeFromContent` / `initializeWorld`。未落盘/未知/无效席按 `loadSeatContent` 语义返回 `status:'missing'|'invalid'`（`failed` 带 reason 如 `E-PACK-031`/`E-PACK-030`），不抛、不造假。

## 6. 命令/输出（W6 口径）

```powershell
npm run v8:lint                       # seat packs 段：W2/W3/W4/W5/W6 批次，有效 X/80，必做 n/79（W2 7 + W3 12 + W4 16 + W5 20 + W6 24），可选 c/1；W6 入口 m/24；W5 历史 k/20；W4 历史 k/16；W6 篇幅（汉字数）统计+逐席
node v8/tools/lint-content.mjs --require-seats --require-areas --quiet   # W6 收尾：79 必做齐全有效才 exit 0（缺失 → E-PACK-MISSING；W46 仍只是 warning；篇幅不阻断）
node v8/tools/lint-content.mjs --no-seats --quiet       # 跳过 seat packs 与共享库段（W0/W1 段）
npm run v8:coverage                   # 硬结构 + 配额 + 区包段 + seat packs（80 席、79 必做、w6Present、entryPolicySeats/Missing=W6 24 口径、entryPolicyW5/W4、w6Han/hanCounts）+ 共享库 60/27
node v8/tools/coverage.mjs --strict-areas --strict-seats   # W6 收尾：区包 13/13 且 79 必做有效才 exit 0
```
- `lint` 的 `sections.seatPacks` 新增 `w6Required:24`、`w6Present`、`entryPolicyW5Seats/W5Missing`、`w6Han`、`hanCounts`、`reports[id].hanCount`（`entryPolicySeats/Missing` 口径转为 W6 24 席）；`reports[id].entryPolicy`；退出码：present 但校验失败/载入失败 → error；缺失默认 warning，`--require-seats` 下 79 必做缺失/未通过 → error；W46 不影响退出码；篇幅不影响退出码。`coverage` 同字段。
- `--no-seats` 行为不变。

## 7. 最终实测状态（W6 24 席全部落盘后）

- seat packs：**有效 80/80、无效 0、缺失 0、载入失败 0**；必做 **79/79**（W2 必选 7/7 + W3 新 12/12 + W4 新 16/16 + W5 新 20/20 + W6 新 24/24）；可选 1/1（asante）；全部 80 包 **0 error / 0 warning**（E-PACK-W46 = 0）。**80/120 席不是完整内容**；W7+ 其余 40 席（全为同批）。
- W6 24 席全部通过 `loadSeatContent`（0E0W、对象最低要求、advance）且**各有 ≥1 个严格 `entryPolicy.eligible` 入口 execution 模板（24/24）**：
  - taiping `policy.taiping.juntun`；goryeo `policy.goryeo.aristocracy`；kamakura-muromachi `policy.kamakura.jito`；liao-jin `policy.liaojin.horse-levy`；timurid `policy.timurid.army-appanage`；uyghur `policy.uyghur.khan-appanage`。
  - dai-viet `policy.daiviet.thang_long_capital_works`；ayutthaya `policy.ayutthaya.corvee_river_works`；delhi-sultanate `policy.delhi.iqta_revenue_assessment`；seljuk `policy.seljuk.iqta_assignment`；morocco `policy.morocco.caravan_security_gold_mint`；hittite `policy.hittite.hattusa_granary_temple_levy`。
  - swahili-city-states `policy.sw.port_entrepot`；caral `policy.caral.temple_build`；maori `policy.maori.hapu_settle`；british-north-america-usa `policy.bna.jamestown`；kongo `policy.kongo.kingship_consolidation`；cahokia `policy.cahokia.mound_build`。
  - new-spain `policy.new-spain.mission_doctrine`；mexico-republic `policy.mexico.constitution_1824`；spanish-peru `policy.peru.cusco_settlement`；brazil `policy.brazil.coast_compact`；frankish-carolingian `policy.frank.church_pact`；venice `policy.venice.trade_pact`。
  - W5 入口 20/20、W4 入口 16/16 不回归。
- **真实 events（W6）4 席**：`seat.inner-asia.liao-jin` → `event.liaojin.khitan-khan-907`；`seat.southeast-asia.ayutthaya` → `event.ayutthaya.uthong_founds_capital_1351`；`seat.sub-saharan-africa.swahili-city-states` → `event.sw.kilwa_rise_950`；`seat.mesoamerica.new-spain` → `event.new-spain.tribute_assignment_1521`。
- **真实 nodes（W6）4 席（均 2–4 步）**：`seat.east-asia-core.taiping` → `node.taiping.yongan-1851`（3 步）；`seat.southeast-asia.dai-viet` → `node.daiviet.thang_long_capital_1010`；`seat.polynesia-micronesia.maori` → `node.maori.hapu_founding_1300`（2 步）；`seat.mesoamerica.mexico-republic` → `node.mexico-republic.independence_settlement_1821`（3 步）。
  - 合计 W6 真实 event **4 席**、node **4 席**（W6.md 目标 ≥4 / ≥2 均达）；W5 真实事件 2 席（angkor `event.angkor.devaraja_levy_802`、yuan `event.yuan.xiangfan-grain-1271`）不回归。engine `w5-events.test.mjs` / `w6-engine.test.mjs` 自动发现并实跑通过（event：advanceYear→pending 窗口→resolveEventWindow→effects/H→存读档；node：advanceYear→open→advanceNodeStep→step/resolved→存读档一致）；`objects.events`/`objects.nodes` 透传/宽松校验/对象 effects 沿用 W5。
- **真实 failureConditions（W6）0 席**：W6 24 席均未写 `objects.failureConditions`（可选；writers 时间/内容取舍），80 席 `bundle` 中均不出现 `failureConditions`/`failureDefs`（老包行为不变）；failureConditions 透传/校验由 `content-w6-seats.test.mjs` 夹具覆盖（别名、id 缺失/重复、禁键深扫、thresholds 数值参数、effects 对象数组、consequences hook/H 模板、嵌套 params 禁键）；自动失败/崩解 v1 语义由 engine `w6-engine.test.mjs` 夹具覆盖（真实 pack 自动发现用例 0 席如实记录/不误触发）。**未做真实 failureConditions 数据，不造假**。
- **W6 篇幅（汉字数）报告**（CJK 计数，含 pack 全部字符串字段；不硬阻断；W6.md 目标 4–8k/席、上限约 12k；lead 定为报告项不返工）：24/24 席统计：**min 8700（delhi-sultanate）/ max 32289（uyghur）/ 均值 21806**；<4k：无；**超 12k：20 席** —— taiping 27399、goryeo 24441、kamakura-muromachi 22035、liao-jin 27199、timurid 31191、uyghur 32289、seljuk 26453、morocco 30098、hittite 30183、swahili-city-states 13467、caral 12917、british-north-america-usa 15685、kongo 13287、cahokia 16180、new-spain 30513、mexico-republic 26494、spanish-peru 26061、brazil 24587、frankish-carolingian 26727、venice 28704；≤12k：dai-viet 8941、ayutthaya 8767、delhi-sultanate 8700、maori 11034。备注：W6 生成器对叙述字符串做 ≤140 字截断、非结构数组截到 2 项（writers 报告），篇幅/内容质量裁量归 content-architect/lead。
- 落盘期修正记录（均已由 writers 修复，最终 0E0W）：caral `outcomes[0].text_concise`「野蛮人」、maori `outcomes[0].text_explicit`「野蛮人」、kongo `outcomes[0].text_explicit`「野蛮人」、uyghur `goalClusters[0].statement`「野蛮人」（均为 `E-ANACHRON-010`，A 类词在叙述字段）；venice `traditions[1].category` 枚举（`E-STRUCT-006`）；west-south 组重写时短暂出现 `entry_card.bottlenecks`（`E-STRUCT-008`：dai-viet/ayutthaya/delhi-sultanate）→ 修；uyghur/venice 落盘写入过程中曾短暂载入失败/枚举未定 → 最终通过。与 W5 相同，A 类词「野蛮人」在叙述字段仍最高频（4 席）。
- 门禁（写完本文件时实测）：全量 `node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **217 tests / 217 pass / 0 fail / 0 skipped**（含 W6 收尾门激活：80 席有效、79 必做、w6Present=24、entryPolicySeats=24、W5 20/20、W4 16/16；真实 events 4 席/node 4 席；failureConditions 夹具；篇幅报告；engine 侧 core*+rules+w2–w6 = 80/80）；`npm run v8:test` 同为 **217/217 / 0 fail / 0 skipped**；`lint-content --quiet` exit 0（seat packs 有效 80/80、必做 79/79〔W2 7/7 + W3 12/12 + W4 16/16 + W5 20/20 + W6 24/24〕、可选 1/1、W6 入口 24/24、W5 入口 20/20、W4 入口 16/16、W6 篇幅 24/24 席 范围 8700–32289 均值 21806 超 12k 20 席；共享库 tradition 60、formation_schema 27；区包 13/13、78 格●60/○18、对账 78/78）；`lint-content --require-seats --require-areas --quiet` exit 0；`coverage --strict-areas --strict-seats` exit 0（硬结构 PASS、区包 13/13 对账 78/78、seat packs 80/80、必做 79/79、W6 入口 24/24、W5 20/20、W4 16/16、共享库 60/27、篇幅统计与逐席汉字数）。
- 不回归：W2 8 席、W3 12 席、W4 16 席、W5 20 席（56 席）全部仍有效 0E0W；W5 入口 20/20、W4 入口 16/16；W5 真实事件 2 席；W1 区包 13/13、78 格（●60/○18）；W0 正例/反例按期望；共享库 60/27；canonical 未动。
- 入口可行性硬验：writers 各自实跑 engine `createGameAsync→listAvailablePolicyProposals(hasExecution=true)→takePolicyProposal→advanceYear→tickLog execution targetId=clauseId`（W6 24 席入口模板均可采纳并自身执行 fulfilled/delayed→fulfilled；入口外模板 blocked 如实）；content-architect 的 `W6-CONTENT-REVIEW` 以真实 engine 复核为准，§2 的 `entryPolicy` 只是 data 侧静态预筛。

## 8. 已做 / 未做（W6 边界）

**已做**：W6 24 席清单与 80 席 `SEAT_PACK_FILES`；`W6_REQUIRED_SEAT_IDS`=79、`W6_OPTIONAL_SEAT_IDS`=[asante]；`scanSeatPackages` W6 缺省口径 + `w6Required/w6Present/entryPolicyW5Seats/W5Missing/w6Han/hanCounts`、`reports[id].hanCount`；`entryPolicy` 对 W4+W5+W6 启用（W46 warning；W6 24/24 目标）；**failureConditions 透传**（别名 → bundle.failureConditions/failureDefs；宽松校验：id 唯一必填、禁键深扫、effects 对象数组、thresholds/H/consequences 放行；无定义 bundle 不变）；**篇幅（汉字数）报告**（validate/load/scan/lint/coverage）；lint/coverage W6 文案与 required 79；`tests/content-w6-seats.test.mjs`（11）；W5/W4/W3/W2 测试适配；`W6-data.md`。落盘自动发现；`loadSeatContents` 沿用。**最终：80/80 有效、79/79 必做、W6 入口 24/24、0 警告、217/217 测试、lint/coverage strict exit 0；真实 W6 event 4 席（liao-jin/ayutthaya/swahili/new-spain）、node 4 席（taiping/dai-viet/maori/mexico-republic）、failureConditions 0 席（夹具覆盖，不造假）；W6 篇幅 min 8700 / max 32289 / avg 21806，超 12k 20 席（报告项，不阻断）。**

**未做 / 边界**：
- 不写 W6 席包内容（writers + content-architect 复核）；不替史实/反时点/反错置审校；W6 仅 80/120 席（64 主名单 + 16 同批），其余 40 席（全为同批）W7+；20 世纪为规划（`W6-20C-PLAN.md`，v7-hist-modes），不在 data scope。
- `entryPolicy` 是 data 侧静态启发式，不完整评估 engine 可行性；W6 验收“每席入口可行/真实闭环”以 engine `listAvailablePolicyProposals`/`takePolicyProposal`/`advanceYear` 真跑与 `W6-CONTENT-REVIEW` 为准；data 测试的 24/24 是静态预筛断言；W46 为 warning。
- `failureConditions`：data 只做宽松校验 + 透传（不解释阈值/条件语义、不评估触发）；自动失败/崩解判定 v1（ending 阶段、`state.ending`、守卫、`listFailureConditions`/`checkFailureConditions`）属 engine；真实 failureConditions 数据可选（1–2 席，若做须入口不误触发）；无真实数据时 engine fixture 覆盖并在 review 如实记录。
- events/nodes：沿用 W5 宽松透传（id 唯一必填、禁键深扫、effects 对象数组）；真实 events/nodes 由 writers 提供（W6 目标 ≥4 席 event、≥2 席 node 2–4 步），data 测试自动发现并断言；不足时如实记录，不造假。
- 篇幅报告为汉字数启发式（CJK 计数，含所有字符串字段），不等同于人工审校字数；不硬阻断，超 12k / <4k 如实列出由内容复核裁量。
- `loadSeatContents` 只读加载（不注册引擎 state、不写规则、不跑 AI）；AI 世界、事件/节点规则、自动失败/崩解、UI 属 engine/ui。
- 共享库仍 60/27（W6 不强制再扩）；不硬编码计数断言；未改 canonical/core/ui/旧 v5/根 package.json；W6 不能称完整游戏/可玩交付/原型；20 世纪/多年入口变体/共享库全量/AI 全量/失败校准/完整 QA 未做。
