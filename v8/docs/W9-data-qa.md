# W9 数据 QA + 测试扩充（280+）—— 全量统计 / 来源完整性 / 占位与截断扫描 / 多入口清单 / 覆盖配额 / QA 段

> 范围：W9 批次（交付前 QA/完整化轮，**非完整交付**；W10 仍需多年入局年变体、来源/史学收尾、共享库挂接、失败/成功口径复核、5 人实测/替代与最终判定）。
> data-dev 写作用域：`v8/tools/lint-content.mjs`（W9 数据 QA 段：`buildQaSection/scanQaText/scanQaPack/qaSummaryLines` 等）、`v8/tools/coverage.mjs`（QA 段文本/JSON 与 `report.qa`）、`v8/tests/content-w9-qa.test.mjs`（新 20 项）、本文件。**未改** seats（压缩/内容归 writers 与 content-architect）、canonical、core、ui、旧 v5、根 index、package.json、共享库（v7-hist-modes 第二波负责扩充）；既有 `tests/content-*.test.mjs` 无需适配（W9 未改 0E0W/来源数/对象口径；既有 W0–W8 测试保持通过）。
> 数据均为**落盘态实测**（writers 压缩完成、20c-b 修 undefined 后）：数字随压缩/共享库扩充而变；测试不硬编码总字数与共享库数（仅按“来源数不减少”记下限 739/117，按对象最低要求抽检）。

## 0. 结论摘要

- **canonical 120/120 有效**（必做 119/119、0 无效/0 缺失/0 警告、W46=0）；**20c 20/20 有效**（0 警告）；20c **节点 10/10、事件 22、failureConditions 3、事件阈值 3、继任边 5（EXT-SUC-01…05）校验通过、入口 eligible 20/20**。
- **来源完整性**：canonical **739 条**（120 席全部 ≥3；min 3/max 14/均 6.2；形状：纯字符串 227 + 对象 {label,note,type} 151 + {label,note} 361）；20c **140 条**（20 席全部 ≥3；min 5/max 11/均 7.0；对象形状 {label,note,type} 73 + {label,type} 34 + {label,note,short,type} 33）。**每条均有实质文本、无占位/无泄漏**。判定口径：≥4 字符、非硬占位标记、非 undefined/NaN/[object Object]；来源内部小省略号（如 “The History of Ashanti Kings…” 书名缩写）不判截断。
- **硬占位/模板残留 = 0**（canonical 120 + 20c 20 全席）；**JS 泄漏 undefined/NaN/[object Object] = 0**（W9 QA 发现 20c 4 席 33 处 `gloss`/`diagnosis` 字面量 `undefined`，已由 writer-20c-b 修复并复扫为 0；详见 §4）；**双省略号/截断标记 = 0**；单 `…` 结尾 1613 处 / 10 席（canonical W2–W4 旧席的“列举未尽”风格，仅诊断输出、不判占位）；id 引用键 `*_placeholder` 遗留 2 处（byzantium，canonical 冻结，记 idNotes 不硬阻断）。
- **多入口 canonical 席 30 席**（entryYears>1；完整清单 §2）；**可加载入口年运行时实测：每席仅 1 个 = pack `seat.entry_year`**（其余 canonical entryYears 调 `loadSeatContent` → `ok:false invalid` + `E-PACK-036`“仅覆盖入局年…多入局年变体才做”）；**canonical 默认入口年不可加载恰 3 席：tang-song（默认 618→可玩 960）、umayyad-abbasid（661→750）、prussia-germany（1713→1871）**（engine 在 W9 长跑中发现 tang-song@618 → content_unavailable:invalid，E4 代表改用 `angkor@802`；已并入 QA 段/测试/本文件 §2，W10 多年变体或入口年对齐）。
- **覆盖配额统计输出**：9 审核大区（4 个 <10%：东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%；欧洲 12.5% ≤20% 达标；美洲 21.7% 最高）、13 操作区（3–15 席）；报告项、不阻断、不改 canonical 冻结名单。
- **lint/coverage 新增 W9 数据 QA 段**（文本 + JSON；`--require-seats --require-areas` / `--strict-areas --strict-seats` 均 **exit 0**；QA 不参与 exit code；`--no-seats` 时 skipped）。
- **共享库（动态）**：W9 落盘 **tradition 100 / formation_schema 40**（W2 种子 60/27 + v7-hist-modes 扩充 40/13；`validateLibRegistry()` ok/0E0W）；QA 段/门禁/测试自动跟随，不硬编码。
- **测试**：新增 `content-w9-qa.test.mjs` **21 项**；全量 `v8:test` **306/306 pass、0 fail、0 skip**（含 engine W9 长跑/性能与 ui W9 测试；W0–W8 不回归；共享库 100/40 后复跑同）。

## 1. 全量统计（落盘态实测）

### 1.1 字数（汉字数；`countHanChars`，CJK 统一表意文字启发式，含全部字符串字段）

| 范围 | 席数 | 合计 | min | max | 均值 | >10k 席 | <4k 席 |
|---|---|---|---|---|---|---|---|
| canonical（W2–W8） | 120 | **2,922,048** | 6369（samoa） | 57506（maritime-srivijaya-majapahit） | 24350 | 97 | 0 |
| 20c 扩展（独立计数） | 20 | **174,542** | 7275（india-1947） | 9962（nigeria-1960） | 8727 | **0** | 0 |

- **W9 压缩实测**：canonical 基线（W9.md）3,403,960 → 现 **2,922,048（−481,912，约 −14.2%）**；20c 基线 288,141 → 现 **174,542（−113,599，约 −39.4%）**。W9 压缩计划 16 canonical 席 + 20c 旧 6 席均落盘（west-south 6：safavid-qajar 45050、dutch-east-indies 43821、malacca 35410、iranian-empire 33380、dutch-republic 26077、greek-poleis 27458；eurasia-modern 6：iberia 28273、russia 33875、byzantium 36035、meiji 35886、prussia-germany 29379、mamluk 28630；afr-am-oceania 4：cape-colony 49324、great-zimbabwe 33759、ethiopia 32645、maya-classic 30358；eastasia 20c 旧 6：german-empire-1914 7998、usa-1933 8872、ghana-1957 8851、japan-1945 9658、prc-1949 7630、india-1947 7275）。
- **如实记**：W9.md §4 目标“降低 ≥80–120 万”**未达**（实测 −48.2 万）；canonical 仍 **97/120 席 >10k**、最大 57506（maritime-srivijaya-majapahit 等 W2–W3 旧席 W9 未强制压缩），仍高于设计估计 150–190 万（现 292 万）；**20c 20 席已全部 ≤10k（7275–9962）**，旧 6 席 23–30k 问题已解决。压缩/总字数收口归 W9-RESULT/W10，不阻断数据 QA（篇幅不硬阻断）。
- canonical 最大 5 席：maritime-srivijaya-majapahit 57506、cape-colony 49324、ganden-phodrang 46780、harappa 45135、safavid-qajar 45050。20c 逐席：german-empire-1914 7998、usa-1933 8872、ghana-1957 8851、japan-1945 9658、prc-1949 7630、india-1947 7275、russian-revolution-1917 7590、weimar-1919 9924、italy-1922 7780、soviet-1985 8538、cuba-1959 8335、brazil-1964 8099、china-republic-1911 9487、china-reform-1978 9925、india-colonial-1919 9742、drv-1954 9689、egypt-1952 8550、iran-1979 9120、nigeria-1960 9962、south-africa-1994 7517。

### 1.2 来源（`dossier.sources` 条数）

| 范围 | 合计 | min | max | 均值 | 每席 ≥3 | 缺/弱/占位 |
|---|---|---|---|---|---|---|
| canonical 120 | **739** | 3 | 14 | 6.2 | 120/120 | 0 |
| 20c 20 | **140** | 5 | 11 | 7.0 | 20/20 | 0 |

- 20c 来源 117（W8 终态）→ 128 → 140：writer-20c-b 把分组条目（一源多书）拆成单条（china-reform 4→8、china-republic 4→8、india-colonial 4→7 等，**只拆不删不编造**）；writer-20c-a 为 russian-revolution-1917 补 3→8 条、weimar-1919 补 4→11 条（一手报刊/文件 + 二手研究）。W9 规则“来源数量不减少”满足（canonical 739 不变）；逐席现为 5–11 条。
- 来源形状：canonical 字符串 227 条（《史记》/《汉书》类中文文献串）+ 对象 512 条（`{label, note, type}` 151、`{label, note}` 361）；20c 全为对象（`{label, note, type}` 73、`{label, type}` 34、`{label, note, short, type}` 33）。QA 最小检查把对象各字符串字段拼合后判定（label/note 须有实质内容）。

### 1.3 对象计数（`normalizeSeatObjects` 归一后按 out 桶计数）

| 对象 | canonical 120 合计 | 20c 20 合计 |
|---|---|---|
| actors | 519 | 117 |
| relations | 321 | 50 |
| institutions | 236 | 33 |
| venues | 242 | 38 |
| traditions | 322 | 45 |
| currents | 373 | 59 |
| programs | 280 | 50 |
| goalClusters | 125 | 20 |
| policyTemplates | 345 | 70 |
| policies | 157 | 20 |
| obligations | 150 | 20 |
| outcomes | 169 | 20 |
| facts | 610 | 87 |
| registers | 284 | 77 |
| events | 28 | 22 |
| nodes | 14 | 10 |
| failureConditions | 5 | 3 |
| flows | 193 | 20 |
| channels / networks / regions | 0 / 0 / 0 | 0 / 0 / 0 |
| **合计（21 键）** | **4373** | **761** |

- 每席最低要求（W9 汇总抽检、实测最低值）：canonical actors≥3、relations≥2、institutions≥1、venues≥1、traditions≥2、currents≥2、programs≥2、goalClusters≥1、policyTemplates≥2、policies≥1、obligations≥1、outcomes≥1、facts≥3、registers≥1（events/nodes/failureConditions/flows 可 0）；20c 同前但 facts≥2、registers≥2。压缩后对象数/引用不变（writers 报告 + 测试抽检一致）。

### 1.4 20c 结构（独立计数，不混入 canonical）

- **节点 10/10**（= `EXT20_NODE_IDS`）：german-empire-1914 `node.20c.july-crisis-1914`、japan-1945 `node.20c.ww2-end-1945`、india-1947 `node.20c.partition-1947`、russian-revolution-1917 `node.20c.russian-revolution-1917`、weimar-1919 `node.20c.versailles-1919`、italy-1922 `node.20c.great-depression-1929`、soviet-1985 `node.20c.1989-91`、india-colonial-1919 `node.20c.udhr-1948`、drv-1954 `node.20c.1968`、nigeria-1960 `node.20c.oil-crisis-1973`。10 节点各 2–3 步（共 20 步、50 个选项；每步 ≥2 选项，均带 id/label/effects/H；trigger 含 appears_if + deadlineYears；defaultOutcome/aftermath 齐）。
- **事件 22 条 / 17 席**（`event.20c.*`，唯一）：usa-1933 `bank-holiday-1933`、ghana-1957 `independence-1957`、japan-1945 `labor-legislation-1945`、prc-1949 `founding-1949`、russian-revolution-1917 `event.20c.russian.february-1917`、weimar-1919 `event.20c.weimar.national-assembly-1919`、italy-1922 `event.20c.italy.march-on-rome-1922`、soviet-1985 `event.20c.soviet.shortage-crisis`、cuba-1959 `agrarian-reform-1959`/`nationalization-1960`、brazil-1964 `coup-1964`/`ai5-1968`、china-republic-1911 `event.20c.china1911.republic-1911`、china-reform-1978 `event.20c.china1978.third-plenum`、drv-1954 `event.20c.drv1954.geneva-accords`、egypt-1952 `land-reform-1952`/`anglo-egyptian-1954`、iran-1979 `republic-1979`/`embassy-1979`、nigeria-1960 `event.20c.nigeria1960.oil-accord`、south-africa-1994 `elections-1994`/`truth-commission-1995`。22 事件共 43 个选项（均 id/label/effects/H）；每事件有 name/options≥1/trigger（appears_if 或 thresholds）/defaultOutcome。
- **failureConditions 3 席**：iran-1979 `fc.20c.iran.oil-fiscal-collapse`（fiscal_collapse，years 2）、nigeria-1960 `failure.20c.nigeria1960.federal-crisis`（fragmentation，years 2）、south-africa-1994 `fc.20c.south-africa.housing-crisis`（collapse，years 2）。均 appears_if≥1 + thresholds≥1 + yearsToTrigger≥2。
- **事件阈值 3 条**：soviet-1985 `event.20c.soviet.shortage-crisis`（consumer_goods lte 30 / 2y）、brazil-1964 `event.20c.brazil.ai5-1968`（protest-actions gte 20 / 2y）、nigeria-1960 `event.20c.nigeria1960.oil-accord`（nigeria1960_oil gte 60 / 2y）。
- **继任边 5 条**（`EXT-SUC-01…05`）：german-1914→weimar-1919@1919、china-republic-1911→prc-1949@1949、prc-1949→china-reform-1978@1978、india-colonial-1919→india-1947@1947、russian-revolution-1917→soviet-1985@1985；`validateExtensionEdges().ok=true`、`certainty:'conditional'`、from/to 均为 20c 席、year 整数。
- 入口：20 席每席严格 `entryPolicy.eligible` ≥1（german 2、usa 2、ghana 2、japan 5、prc 5、india-1947 5；新 14 席 1–3 个）。

### 1.5 共享库（动态读取，不硬编码）

- **W9 落盘态（v7-hist-modes 第二波扩充后）**：**tradition 100 / formation_schema 40**（W2 种子 60/27 + W9 新增 40/13：traditions `w9-20c.js` 17 + `w9-regions.js` 23；formation `w9.js` 13；`LIB_STATUS={ok:true,traditions:100,formation:40,missing:[],loadErrors:[]}`；`validateLibRegistry()` ok、errors 0、warnings 0；120 本地 tradition id 与库 100 交集 0；详见 `W9-lib.md`）。
- **动态兼容已验证**：`QA.lib`、lint/coverage 文本（`共享库 tradition 100 / formation_schema 40（动态）`、`共享库种子（W2）：tradition 100，formation_schema 40`）与 `content-w9-qa.test.mjs` QA-15（只断言 ≥60/≥27 与列表长度/去重/validateLibRegistry 一致、QA.lib 同步）**自动跟随**，无需改断言/硬编码；W9 未做 packs 挂接（W10）。

## 2. 多入口 canonical 席清单（entryYears>1；30 席，动态 = `canonical.SEATS.filter(entryYears.length>1)`）

格式：`slug[entryYears]→当前 pack 的 seat.entry_year`（canonical `entryOptions` 数量与 `entryYears` 一一对齐；每项含 year/label/bandId）。

| # | 席 | entryYears → pack | # | 席 | entryYears → pack |
|---|---|---|---|---|---|
| 1 | umayyad-abbasid | [661,750]→**750** | 16 | xiongnu-turks | [-209,552]→-209 |
| 2 | prussia-germany | [1713,1871]→**1871** | 17 | vedic-states-maurya | [-600,-322]→-600 |
| 3 | tang-song | [618,960]→**960** | 18 | british-india | [1757,1858]→1757 |
| 4 | ming-qing | [1368,1644]→1368 | 19 | kush-aksum | [-800,1]→-800 |
| 5 | rome | [-509,-27]→-509 | 20 | cape-colony | [1652,1806]→1652 |
| 6 | byzantium | [330,476]→330 | 21 | hawaii | [1600,1795]→1600 |
| 7 | ottoman | [1299,1453,1789]→1299 | 22 | iranian-empire | [-550,224]→-550 |
| 8 | shang-zhou | [-1250,-1046]→-1250 | 23 | maritime-srivijaya-majapahit | [700,1293]→700 |
| 9 | yamato-ritsuryo-heian | [538,710]→538 | 24 | dutch-east-indies | [1602,1800]→1602 |
| 10 | mesopotamia | [-3200,-1792,-934]→-3200 | 25 | liao-jin | [907,1115]→907 |
| 11 | mali-songhai | [1235,1464]→1235 | 26 | british-north-america-usa | [1607,1776,1789]→1607 |
| 12 | england-britain | [1066,1215,1688]→1066 | 27 | brazil | [1500,1822]→1500 |
| 13 | france | [987,1661,1789]→987 | 28 | frankish-carolingian | [481,800]→481 |
| 14 | russia | [882,1547,1700]→882 | 29 | pagan-konbaung | [1044,1752]→1044 |
| 15 | safavid-qajar | [1501,1789]→1501 | 30 | australia-colony | [1788,1830]→1788 |

- **3 席 pack 入口年 ≠ canonical 默认入口年**：umayyad-abbasid（canonical entryYear 661 → pack 750）、prussia-germany（1713→1871）、tang-song（618→960）；其余 27 席 pack 入口年 = canonical 入口年（= entryYears 首项）。30 席 pack 入口年均为该席合法 `entryYears` 之一（`entryYears.includes(packYear)`），`entryOptions` 数量与 `entryYears` 对齐（2 或 3 个）。
- **W9 不作多年入口变体**：当前 pack 只支持单一 `seat.entry_year`（上表）；多年变体 W10 待做；UI 只显示“本席当前可玩入口年”事实句（见 W9-ui）。
- **可加载入口年（W9 运行时实测，QA-21；engine `tang-song` 发现）**：30 个多入口席 `loadableEntryYears` 均为 1 个 = `[packEntryYear]`（`loadableCounts {1:30}`）；其余 canonical entryYears 调 `loadSeatContent(id, year)` 返回 `ok:false / status:'invalid'`，错误 `E-PACK-036`（“该 seat pack 仅覆盖入局年 960，请求的 entryYear=618（多入局年变体 W3+ 才做）”）。**canonical 默认入口年（`entryYear`）不可加载 3 席**：`tang-song`（canonical 默认 618 → 可玩 960）、`umayyad-abbasid`（661→750）、`prussia-germany`（1713→1871）——`Q.multiEntry.defaultEntryYearUnloadable`、lint/coverage QA 文本行 `可加载入口年（W9 实测）…` 均列出。engine 在 W9 长跑中据此把 E4 代表改为 `seat.southeast-asia.angkor@802`（可加载；见 `W9-engine.md` §1/§3）；W10 处理：多年变体或默认入口年对齐/入口 UI 仅列可加载年（W9 UI 已按“当前可玩入口年事实句”处理）。

## 3. 覆盖配额统计（报告项·不阻断·不擅改冻结名单）

| 审核大区 | 席数/120 | 占比 | 目标 ≥10% |  | 操作区 | 席数 |
|---|---|---|---|---|---|---|
| 东亚 | 16 | 13.3% | 通过 |  | 东亚核心 OZ-01 | 8 |
| 东南亚 | 9 | 7.5% | **缺口** |  | 东北亚 OZ-02 | 8 |
| 南亚 | 10 | 8.3% | **缺口** |  | 内亚—草原—青藏 OZ-03 | 10 |
| 中亚—内亚 | 10 | 8.3% | **缺口** |  | 南亚 OZ-04 | 10 |
| 西亚—北非 | 12 | 10.0% | 通过 |  | 东南亚 OZ-05 | 9 |
| 欧洲 | 15 | 12.5% | 通过（且 ≤20% 达标） |  | 西亚—北非 OZ-06 | 12 |
| 撒哈拉以南非洲 | 13 | 10.8% | 通过 |  | 欧洲—地中海 OZ-07 | 15 |
| 美洲 | 26 | 21.7% | 通过 |  | 撒哈拉以南非洲 OZ-08 | 13 |
| 大洋洲—太平洋 | 9 | 7.5% | **缺口** |  | 北美洲 OZ-09 | 10 |
|  |  |  |  |  | 中美洲 OZ-10 | 7 |
|  |  |  |  |  | 安第斯—南美 OZ-11 | 9 |
|  |  |  |  |  | 澳大利亚—美拉尼西亚 OZ-12 | 3 |
|  |  |  |  |  | 波利尼西亚—密克罗尼西亚 OZ-13 | 6 |

- 合计 120（9 区/13 区各 120）；**<10% 审核大区 4 个：东南亚、南亚、中亚—内亚、大洋洲—太平洋**——canonical 冻结名单下的结构性缺口（W9 不改冻结数字，记报告项；W10 评估）。
- 配额/覆盖目标完整检查仍由 `coverage.mjs` 的 `quotaChecks` 输出（W0 起既有；欧洲 ≤20%、每区类型数、非国家比例、6 档可玩、AI 实体、继任边等）；W9 QA 段只补充“统计输出”，不替代 `quotaChecks`，不改变其结论。

## 4. W9 QA 规则、误报控制与发现

**占位/模板残留（硬占位，5 类；出现即失败）**

1. `TODO/FIXME/TBD/XXX`（`\b` 词边界；`Vol. XXXI` 等罗马数字不误报）；
2. `placeholder`（大小写不敏感；**仅正文**；id 引用键 `triggering_facts`/`required_facts`/`blocking_facts`/`blocked_facts`/`fact_refs`/`source_fact_refs` 豁免）；
3. `待补/待填/待写/待完善/待替换/占位符/此处省略/模板待`；
4. 模板标记 `@@SECTION`/`@@TAG`/`{{…}}`/`${…}`/`<ALLCAPS>`/`[insert`；
5. `lorem ipsum`。
- **不误报**的合法方法论词（内容中大量存在，已由测试固定）：`占位`（“W3 规则试点占位系数（非历史规律）”“100 为 W2 规则占位，不作史实读数”）、`模板`（“后果模板为规则示例”）、`待核/待校/待定/待考/未定/略`、`省略`（“常被省略者”）、`null`（terra nullius）、罗马数字 `XXXI`。
- **实测**：canonical 硬占位 0 / 20c 硬占位 0。

**JS 泄漏（任意字符串；出现即失败）**：`undefined`（词边界）/`NaN`/[object Object]。
- **发现**：20c 4 席 33 处 `gloss`/`diagnosis` 字面量 `undefined`（`china-republic-1911` 6、`china-reform-1978` 9、`drv-1954` 9、`nigeria-1960` 9；路径 `objects.currents[].gloss` 11、`objects.programs[].gloss` 11、`objects.programs[].diagnosis` 11；形如 `"gloss": "undefined；入场即具。"` / `"diagnosis": "undefined：多行动者/条件性/代价/争议。"`）。**已由 writer-20c-b 修复**（改为真实中文短句）并复扫 canonical 0 / 20c 0；`content-w9-qa.test.mjs` QA-6 硬断言 0 处（修复前该测试失败，修复后全绿）。
- canonical 120 席无泄漏（仅 `packs/seats/index.js` 注释含 `undefined` 2 处，非 pack 文本，不扫）。

**截断痕迹**：`……`/四点以上省略号、`（下略/从略/余略/未列/此处省略/以下省略）`/`（略）` 出现即失败（实测 canonical 0/0、20c 0/0）。单 `…`/`...` 结尾 **不判占位**：canonical 1613 处 / 10 席（spanish-philippines 325、delhi-sultanate 292、ayutthaya 275、dai-viet 254、venice 102、frankish-carolingian 85、brazil 78、mexico-republic 72、spanish-peru 66、new-spain 64），属 W2–W4 旧席“列举未尽/长枚举省略”风格，按席输出诊断（`placeholders.ellipsisEndSeats`），不阻断；20c 0 处。压缩后的 16 canonical 席 + 20c 20 席无新增 `…` 结尾（compress 报告）。
- **idNotes（不阻断，canonical 冻结）**：byzantium `objects.currents[].derived_from.triggering_facts[]` 2 处引用 `fact.byzantium.byzantium_iconoclast_conditions_placeholder（330 未发生）` / `..._arab_expansion_conditions_placeholder（330 未发生）`——是 fact id 命名遗留（id 字段，非正文占位），数据 QA 豁免并单列；请内容 QA（`W9-CONTENT-QA.md`）评估是否 W10 处理。

## 5. lint / coverage 的 W9 QA 段

- **lint**：`runLint` 增 `sections.qa = await buildQaSection({skip:noSeats})`（不参与 `report.ok`/exit code）。JSON 字段：`{ok, skipped, nonBlocking, kind:'w9-data-qa', note, canonical:{seats, han:{count,total,min,max,avg,avg1,over10k,top5}, sources:{total,avg1,min,max,count,below3,bad}, objects:{totals}, objectsTotal, placeholders:{hard,hardHits,leaks,leakSeats,leakDetails,ellipsisEnd,ellipsisEndSeats,doubleEllipsis,truncMarkers,idNotes}, perSeat:[{seatId,han,sources,badSources,counts}]}, ext20c:{同结构}, multiEntry:{count, seats:[{seatId,slug,name,entryYears,entryOptionCount,entryOptions,canonicalEntryYear,packEntryYear,packEntryYearIsCanonicalDefault,packEntryYearIsFirstEntryYear,packEntryYearInEntryYears,loadableEntryYears}], loadableCounts:{1:30}, defaultEntryYearUnloadable:[{seatId,slug,canonicalEntryYear,packEntryYear,loadableEntryYears}], note}, lib:{traditions,formation,ok,missing,loadErrors}, quotas:{totalSeats,auditRegions:[{id,name,seats,sharePct,below10}],areas:[{id,name,seats,sharePct}],auditRegionCount,areaCount,below10Regions,europeSharePct,note}}`。
  文本行（`--quiet` 也输出）：
  - `PASS 数据 QA（W9：统计/诊断，不阻断 canonical 冻结）：canonical 120/120 席（有效 120）、20c 20/20 + 10 节点；来源 canonical 739 条（120/120 席 ≥3；min 3/max 14/均 6.2）、20c 140 条（20/20 席 ≥3；min 5/max 11/均 7.0）；字数 canonical 2922048（min 6369/max 57506/均 24350）、20c 174542（min 7275/max 9962/均 8727，超 10k 0 席）；多入口 canonical 30 席；共享库 tradition 100 / formation_schema 40（动态）；覆盖审核大区 9/9 · 操作区 13/13`
  - `多入口 canonical 席（…）：…→pack …` 清单行
  - `可加载入口年（W9 实测）：每席可加载年仅 1 个 = pack entry_year（1 个/席 ×30）；canonical 默认入口年不可加载 3 席：umayyad-abbasid 默认 661→可玩 750、prussia-germany 默认 1713→可玩 1871、tang-song 默认 618→可玩 960（E-PACK-036“仅覆盖入局年”；多年变体 W10）`
  - `占位/残留扫描…` 行（含 20c 泄漏为 0；若有泄漏则逐席 `! 泄漏：…`）
  - `覆盖配额（报告项）：…` 行（含 4 个 <10% 审核大区为结构性缺口说明）
  - 非 quiet 另有 `objects 合计：canonical …；20c …` 行。
  - `--no-seats`：`SKIP 数据 QA 段（--no-seats）`，`sections.qa={ok:true,skipped:true,nonBlocking:true}`。
- **coverage**：`main()` 增 `report.qa = await buildQaSection({skip:noSeats})`（异常时降级 `{ok:true,error}`，不影响 exit code）；文本在 20c 段后输出 `— 数据 QA（W9；统计/诊断，不阻断 canonical 冻结） —` + 与 lint 同口径的 `qaSummaryLines`。`--no-seats` → `SKIP（--no-seats）`。
- **门禁不回归**：`node v8/tools/lint-content.mjs --require-seats --require-areas --quiet` → exit 0（seat packs canonical 120/120、必做 119/119、W8 入口 20/20；20c seed 20/20、真实节点 10/10、真实事件 22、FC 3、继任边 5；共享库 100/40（W9 扩充后；W2 种子 60/27）；canonical 硬结构 PASS）；`node v8/tools/coverage.mjs --strict-areas --strict-seats` → exit 0（区包 13/13、对账 78/78；extension20c 字段齐、invalidEdges 0）。QA 段不改变任何既有门禁语义。

## 6. 测试（`v8/tests/content-w9-qa.test.mjs`，新 21 项；全量 306/306）

| # | 测试 | 断言要点 |
|---|---|---|
| 1 | canonical 120 清单/0E0W/QA 加载 | scan 120/120 有效、必做 119、W8 20/20、入口 20/20、warning 0、W46=0；每席 loadSeatPackById 非空且 han=countHanChars；QA canonical.seats=120、han.total=逐席和 |
| 2 | 20c 20 席清单/0E0W/独立计数 | scanExtensionSeats ok、seed 20/20、invalid 0、missing 0、warning 0、节点 10、事件 22、FC 3、边 5 校验通过；QA ext20c.seats=20、独立计数不混入 canonical；每席 eligible≥1 |
| 3 | canonical 来源完整性 | 每席 sources 数组 ≥3、每条 ≥4 字符、无硬占位/泄漏；合计与 QA 一致；≥739（不减少）；min≥3 |
| 4 | 20c 来源完整性 | 每席 ≥3、实质非占位/非泄漏；合计与 QA 一致；≥117（不减少；现 140）；min≥3 |
| 5 | 硬占位/模板残留 0 | canonical/20c hard=0、hardHits 空；20c 独立重扫 0；规则 5 类；合法方法论词不误报 |
| 6 | JS 泄漏 0 | canonical/20c leaks=0、leakSeats/leakDetails 空（失败消息列出 seat:fields） |
| 7 | 截断痕迹 | 双省略号 0、截断标记 0；单…结尾仅诊断、按席降序、合计自洽 |
| 8 | 扫描器自检 | 硬占位/泄漏/双省略号/截断标记正例命中；`占位系数/待校准/后果模板/Vol. XXXI/Vol. XXVII` 不误报；`triggering_facts` 豁免 placeholder、正文不豁免；路径归一化 |
| 9 | 多入口清单存在 | 动态=canonical entryYears>1（≥30、实为 30）；点名 6 席在列；每条 entryYears≥2、整数、不重复；典型席入口年（英属北美 [1607,1776,1789] 等） |
| 10 | 多入口条目结构 | entryOptions 数量=entryYears 数量；option.year ∈ entryYears；label 非空；bandId 形如 Bn；canonical entryYear ∈ entryYears |
| 11 | 多入口 pack 入口年 | packEntryYear 整数且 ∈ entryYears、与 raw `seat.entry_year` 一致；与 canonical 默认不同的恰为 3 席（prussia-germany 1871、tang-song 960、umayyad-abbasid 750） |
| 12 | 20c 结构 | 节点=EXT20_NODE_IDS 10 且 EXT20_NODE_SPECS 10 对齐；事件 22 唯一且 `event.20c.` 前缀；FC 3 唯一；edges 5=EXT-SUC-01..05、validateExtensionEdges ok、from/to ∈ 20c 席、year 整数、certainty conditional；eligible 总数 ≥20 |
| 13 | 20c 事件/节点/FC/thresholds 结构 | 读 20 席 raw pack：22 事件×43 选项、10 节点（2–3 步、每步 ≥1 选项、共 50 选项）均 id/label/effects/H 齐；节点 trigger.appears_if+deadlineYears、defaultOutcome/aftermath；3 FC id/kind/yearsToTrigger≥2/thresholds/appears_if；事件阈值恰为 3 条（soviet/brazil/nigeria 精确口径） |
| 14 | 对象最低要求抽检 | canonical 120 与 20c 20 逐席满足最低表；perSeat 求和=objects.totals；20c raw 独立重算 events/nodes/FC=22/10/3 |
| 15 | 共享库动态 | traditions≥60、formation≥27（**W9 实测 100/40**，W2 种子 60/27 为下限）；列表长度/去重/validateLibRegistry 一致；QA.lib 与 LIB_STATUS 同步（扩充自动跟随） |
| 16 | 覆盖配额统计 | 9 审核大区/13 操作区/合计 120；below10 与计算一致；欧洲 ≤20%（12.5%）；<10% 清单=东南亚/南亚/中亚—内亚/大洋洲—太平洋；note 含结构性缺口 |
| 17 | QA 统计自洽 | perSeat 求和=han/sources/objects；min/max/avg 重算；over10k 集合/数量；top5 降序；二次 buildQaSection 结果稳定（无 time/random） |
| 18 | lint QA 段 | `--json --require-seats --require-areas` exit 0；sections.qa 与 buildQaSection 一致（120/20/10 节点/22 事件/3 FC、来源、字数、30 多入口、lib、9/13 配额）；`--quiet` 文本匹配 QA 行（canonical 120/120 席、20c 20/20 + 10 节点、来源、多入口 30 席、覆盖配额、共享库动态数、占位/残留扫描）；seatPacks/ext20c/lib 门禁不回归 |
| 19 | coverage QA 段 | `--json --strict-areas --strict-seats` exit 0；report.qa 同口径；既有 counts/seatPacks/extension20c 不回归；文本含 `— 数据 QA（W9…） —` 与 PASS 行 |
| 20 | --no-seats 跳过 & 只读 | buildQaSection({skip:true})、qaSummaryLines → SKIP；runLint({noSeats,noAreas,noCanonical}) qa.skipped、ok=true；runLint({noAreas,noCanonical}) qa 仍统计 120 席、ok=true |
| 21 | 多入口席「可加载入口年」运行时实测（engine 发现 tang-song） | `createContentRuntime({}).loadSeatContent(id, year)` 逐席逐 entryYear 实测：30 席每席可加载年恰 1 个 = `[packEntryYear]`（loadableCounts `{1:30}`）；其它 canonical entryYears → `ok:false / status:'invalid'` + `E-PACK-036`“仅覆盖入局年…（多入局年变体 W3+ 才做）”；canonical 默认入口年不可加载恰 3 席：tang-song（默认 618→可玩 960）、umayyad-abbasid（661→750）、prussia-germany（1713→1871）；点验 tang-song@618 拒绝（E-PACK-036 含“仅覆盖入局年 960”）、@960 ok；每席 ≥1 可加载年 |

- **适配**：**未改任何既有测试**（W9 未改 0E0W/来源/对象/入口口径；W8 测试的固定文本不涉及 QA 段新增行）。`content-w9-qa.test.mjs` 全量中 21/21 pass（修复 undefined 前 QA-6 曾失败，修复后通过；QA-21 为 engine 发现 tang-song 后追加）。
- **全量实测**（`node --test --test-isolation=none "v8/tests/**/*.test.mjs"`）：**306 tests / 306 pass / 0 fail / 0 skip / exit 0**（W0–W8 不回归；含 `w9-fullrun.test.mjs`、`w9-perf.test.mjs`（engine）与 ui 的 W9 测试；data 新增 21 项）。各 writer 在不同时点报的 283/285、engine 报的 305 为当时并入的 W9 测试数（W9 新增测试陆续并入；QA-21 追加入 data 后为 306），最终以本机全量实测 **306** 为准。
- **共享库扩充后复跑（v7-hist-modes 落盘 100/40 后）**：本机全量仍 **306/306 pass、0 fail、0 skip（exit 0）**；`lint --require-seats --require-areas --quiet` exit 0（`PASS 共享库种子（W2）：tradition 100，formation_schema 40`；QA 行 `共享库 tradition 100 / formation_schema 40（动态）`）；`coverage --strict-areas --strict-seats` exit 0；`LIB_STATUS={ok:true,traditions:100,formation:40,missing:[],loadErrors:[]}`、`validateLibRegistry()` ok/0E0W。QA-15 动态下限断言自动跟随，无需改测试/硬编码。
- **并发写作期偶发（已消解，仅供 CI 知悉）**：writers/共享库落盘进行时，`scanExtensionSeats` 曾见 `valid 14/invalid 6` 中间态（20c 旧 6 席正在压缩），`QA-18 lint W9 QA 段`/`QA-19 coverage 段` 在 `--test-isolation=none` 全量并发下偶发瞬时 fail（子进程读到的 `LIB_STATUS`/20c 落盘态与父进程内存快照瞬时不一致；单跑 `content-w9-qa.test.mjs` 21/21 pass）；数据/共享库稳定后复跑 306/306 全绿（engine 也见同型瞬时态并复跑确认 306/306）。非引擎/数据代码缺陷；最终验收以落盘稳定后的全量复跑为准。
- **engine 交叉验证（W9 终态）**：engine 本机全量 305/305（data 加 QA-21 后 306/306）、引擎侧 W0–W9 **122/122**（w9-fullrun 19/19、w9-perf 2/2）；E0–E9 长跑代表：aboriginal-australia、minoan-mycenaean、carthage、qin-han、angkor@802（可加载；原 tang-song@618 不可加载故改）、postclassic-maya、yuan、tokugawa、british-canada、tecumseh-confederacy——真实 W5–W8 路径在长跑中跑通（E5 节点 58 步/29 闭环+435 次到期演化；E8 节点 2 步/1 闭环；E9 事件 1 resolve+1 默认；E1/E2/E4/E6 事件各 1 默认）；20c 长跑 german/japan/india/china-reform/soviet/south-africa（RDP/无 RDP）全部到 2000 terminal；soviet 阈值事件 1991 触发（consumer_goods lte30/2y、since1990、sustained2）；south-africa 无 RDP 1999 auto failure ending；german kriegsanleihe/sozialversicherung 真实采纳。engine W9 修复：终年后玩家动作返回 `not_available reason='terminal_year'`、`evaluateHistory` 增 `terminal/terminalYear`——data 测试未在终年状态调这些动作，不受影响。engine 未改 canonical/data/ui/旧 v5/根 index/package.json。
- 说明：引擎 `w8-real-samples`/`w7-20c-engine`/`w8-20c-*` 在 20c 压缩后仍通过（writers 各自复测入口闭环/事件/节点/阈值/FC；压后对象/引用/数值不变）。

## 7. 命令

```powershell
# 全量测试（W9 验收口径；目标 280+，实测 306/306）
node --test --test-isolation=none "v8/tests/**/*.test.mjs"
# 仅数据 QA 测试（21 项）
node --test --test-isolation=none "v8/tests/content-w9-qa.test.mjs"
# lint（JSON；sections.qa 为 W9 数据 QA 段）+ 严格门（exit 0）
node v8/tools/lint-content.mjs --json --require-seats --require-areas
node v8/tools/lint-content.mjs --require-seats --require-areas --quiet
# coverage（JSON report.qa + 文本 QA 段）+ 严格门（exit 0）
node v8/tools/coverage.mjs --json --strict-areas --strict-seats
node v8/tools/coverage.mjs --strict-areas --strict-seats
# 只读 QA 统计（编程调用）
#   import { buildQaSection } from './v8/tools/lint-content.mjs'; const qa = await buildQaSection();
```

## 8. 已做 / 未做（W9 边界）

**已做**：`buildQaSection/scanQaText/scanQaPack/qaSummaryLines`（lint 导出、coverage 复用）；lint/coverage JSON+文本 QA 段（`--no-seats` 跳过、不阻断、exit 0）；全量统计（字数/来源/对象/结构/多入口/配额/共享库动态）；来源完整性测试（120+20 全席 ≥3、非占位/非泄漏）；硬占位与 JS 泄漏扫描（误报控制+自检）；截断痕迹扫描（双省略号/截断标记 0；单…诊断）；多入口清单 30 席（3 席 pack 入口年差异）；20c 结构断言（10 节点/22 事件/3 FC/5 边/43+50 选项/3 条事件阈值）；对象最低要求抽检；共享库动态计数（60/27→扩充自动跟随）；覆盖配额统计（4 个 <10% 结构性缺口如实列出）；`content-w9-qa.test.mjs` 21 项；本文件。发现并推动修复 20c-b 4 席 33 处 `undefined` 泄漏（已修、已复扫 0）；纳入 engine 发现的多入口席“可加载入口年”事实（每席仅 pack 年 1 个；3 席 canonical 默认入口年不可加载，tang-song 618→960、umayyad-abbasid 661→750、prussia-germany 1713→1871）到 QA 段/测试/文档。

**未做 / 边界**：
- **不做内容/来源的史学审校与外部核验**（来源抽样外部核验、断言核验、反刻板/敏感/时点红线复核归 content-architect 的 `W9-CONTENT-QA.md`；本文件只做结构/最小检查/扫描/统计，不宣称来源真实或已外部核验）。
- **不改 seats/canonical/core/ui/旧 v5/根 index/package.json/共享库**；压缩与总字数收口归 writers/W9-RESULT；共享库扩充已由 v7-hist-modes 完成 **60/27 → 100/40**（W9 落盘，QA/测试/门禁自动跟随；W9 不强制 packs 挂接，挂接归 W10）。
- **W9 非完整交付**：多年入局年变体（30 多入口席目前仅单入口年可玩；**3 席 canonical 默认入口年不可加载**：tang-song 618→960、umayyad-abbasid 661→750、prussia-germany 1713→1871，`E-PACK-036`；engine 长跑已改用可加载代表 angkor@802；W10 多年变体或入口年对齐）、来源系统外部核验/史学审校收尾、共享库挂接、失败校准/成功条件复核、5 人实测或替代、最终交付判定 → W10。
- **如实记**：压缩总量 −48.2 万未达 W9 计划“降低 ≥80–120 万”；canonical 仍 97/120 席 >10k（最大 57506）、总字数 2,922,048 仍高于设计估计；20c 20 席全部 ≤10k（7275–9962）但多数 7.5–9.9k 未达 4–6k 理想区间；单 `…` 结尾 1613 处/10 席为旧席风格（诊断项）；byzantium 2 处 `*_placeholder` fact id 为冻结名单遗留（idNotes）；`undefined` 修复前数据 QA 曾红（修复后全绿）。

## 9. 关键文件

- `v8/tools/lint-content.mjs`：W9 数据 QA 段（`buildQaSection`、`scanQaText`、`scanQaPack`、`qaSummaryLines`、`QA_OBJECT_KEYS/QA_HARD_PATTERNS/QA_ID_KEYS/QA_LEAK_RE`）。
- `v8/tools/coverage.mjs`：引入 QA 段（`report.qa` + 文本 `— 数据 QA（W9…） —`）。
- `v8/tests/content-w9-qa.test.mjs`：W9 数据 QA 21 项测试。
- `v8/docs/W9-data-qa.md`：本文件（统计表/测试/命令/边界）。
