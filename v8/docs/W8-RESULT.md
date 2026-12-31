# W8 集成验收记录（2026-12-31）

> **W8 完成了按规划的全部内容：canonical 120/120 席 + 20 世纪扩展 20/20 席 + 10 节点 + 5 条 20c 继任边 + 22 条 20c 事件。** 但 **W8 仍不是完整游戏交付**：来源未外部核验、多年入局年变体未拆、共享库仅 60/27（20c 词表/思潮未建）、失败校准/成功条件未做、无完整玩法/教程、无性能/5 人实测/完整 QA；且总字数 340 万远超设计估计。W9 做完整化与全量 QA 后才谈交付。

## 1. W8 交付

### A. canonical 120/120 席内容完整（64 主名单 + 56 同批）

- W8 新增 20 个同批席：**蒲甘—贡榜**（1044）、**后古典玛雅**（约1000）、**查文**（约-900）、**蒂瓦纳库—瓦里**（约500）、**拉皮塔—新几内亚**（约-1500）；**塞琉古—托勒密**（约-305）、**穆罕默德·阿里埃及**（1805）、**澳大利亚殖民地**（1788）、**拉帕努伊**（1200）、**南马都尔—雅浦**（1200）；**达荷美**（1600）、**索科托**（1804）、**普韦布洛—查科**（约850）、**大平原骑马文化**（约1700）、**霍普韦尔—阿德纳**（约-200）；**西北海岸**（约1700）、**特库姆塞联盟**（1808）、**拉普拉塔—阿根廷**（1810）、**耶稣会瓜拉尼**（1609）、**萨摩亚**（约1800）。
- **120/120 有效、必做 119/119（W2 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 + W8 20）、可选 1/1（阿散蒂）、0 无效/0 缺失/0 载入失败、120 包全部 0 error/0 warning**；W4–W8 入口不回归；W1 13 区包、78 格（●60/○18）、共享库 60/27、canonical 120 席/10 入段/6 档/13 区/54 次区域/14 网络 不回归。
- **W8 入口政策执行链 20/20**（lead 独立脚本复验：load 0E0W、入口 `hasExecution`、采纳→4 年内每席 10 条自身 execution 记录；`fulfilled` 或 `delayed|fulfilled`；W8 全部 `fulfilled`/`delayed|fulfilled`）。
- **真实 events/nodes**：W8 20 席中真实 `objects.events` **10 席 12 条**（蒲甘 2、塞琉古 1、穆罕默德·阿里 1、拉帕努伊 1、普韦布洛 1、大平原 1、西北海岸 1、特库姆塞 2、耶稣会瓜拉尼 1、萨摩亚 1；其中 **5 条为阈值事件**）与真实 `objects.nodes` **5 席 5 个**（后古典玛雅 2 步、澳大利亚殖民地 3 步、拉普拉塔—阿根廷 3 步、萨摩亚 2 步、霍普韦尔—阿德纳 2 步）。全部 120 席累计 **26 席 28 条真实事件**（W5 2 席/2 条 + W6 4 席/4 条 + W7 10 席/10 条 + W8 10 席/12 条）与 **14 席 14 个真实节点**（W6 4、W7 5、W8 5）。均经 engine/内容复核实测触发/走步/解决/默认演化/存读档一致且不破坏入口闭环。
- **真实失败/阈值样本（W8 重点，已在真内容上验证）**：
  - **真实 `objects.failureConditions`**：W8 5 席（穆罕默德·阿里埃及 `failure.egyptma.british_conquest_1882`、索科托 `failure.sokoto.british_conquest`、后古典玛雅 `failure.maya.spanish-conquest`、特库姆塞联盟 `failure.tec.confederacy_fragmentation`、耶稣会瓜拉尼 `failure.gua.mission_expelled`）；全部入口 `wouldTrigger=false`、`yearsToTrigger≥2`、推进 1–2 年不 auto ending；索科托条件/阈值成熟后 1807–1808 实测 `ending.declared=true`（kind conquest）。
  - **真实 `thresholds`**：W8 5 席事件阈值（蒲甘 `event.pagan.sangha-patronage-1044` 1047 触发、特库姆塞 `event.tec.land_pressure` 1810 触发、拉帕努伊 `event.rapanui.kumara_surplus_feast` 1204 触发、萨摩亚 `event.samoa.harbor_pressure` 1803 触发、大平原 `event.pl.bison_hunt` 1702 触发；均带 `thresholdEvidence`/tickLog 依据、持续年正确、入口不触发）+ FC 内阈值 4 条。
  - **engine 口径**：全部 137 包（120 canonical + 20c 20）扫描 —— 真实 `failureConditions` **8 席**（canonical 5 + 20c 3：iran-1979、nigeria-1960、south-africa-1994）、真实 `thresholds` **15 条定义 / 13 席**（canonical 9 + 20c 6）；`w8-real-samples` 2/2 pass；真实样本入口 `wouldTrigger=false`、1 年/2 年无 auto ending、存读档一致；**南非 1994 席实测：不采取 RDP 住房政策时 1999 自动崩解 ending（policy 可改变失败路径）、采取 rdp-housing 则 2000 前不触发**。
- 时点/反刻板/复合/来源：`W8-CONTENT-REVIEW.md` 20/20 pass；必改修后复验 0E0W（domain 枚举、TPL null/payments、relation 引用、execution.requires fact id、initialRefs、C 类词、篇幅）。来源为 writers 自报（每席 ≥4–5 条真实；20c ≥5 条），**未逐条外部核验（W9）**。
- **体量**：canonical 120 席约 **3,403,960 个汉字**；W8 20 席 **183,690 汉字**（lead 口径；data hanCount 口径 6,369–9,990、均值 9,146；**20/20 ≤10k**，但均 >6k 目标，4–6k 未达，报告项；较 W7 22–35k 明显收紧）。**总汉字 340 万已远超设计 150–190 万估计；W9 必须做压缩**。

### B. 20 世纪扩展（1914–2000）内容完成 20/20 席 + 10 节点 + 5 继任边

- **20c 20/20 席**：W7 6 席（德意志帝国 1914、美国 1933、加纳 1957、日本 1945、中国 1949、印度/分治 1947）+ W8 14 席（**俄国 1917、魏玛德国 1919、意大利 1922、苏联 1985、南非 1994；中国 1911、中国 1978、印度 1919、越南民主共和国 1954、尼日利亚 1960；古巴 1959、巴西 1964、埃及 1952、伊朗 1979**）。**20/20 有效、0E0W、load ok；每席严格 eligible ≥1；入口闭环 20/20；state：`extension:'20c'`、`entryPeriod:'X…'`、EXT20 档、终年 2000、rules enabled、rules enabled**。
- **真实节点 10/10**：W7 3（`node.20c.july-crisis-1914` 3 步、`node.20c.ww2-end-1945` 2 步、`node.20c.partition-1947` 3 步）+ W8 7（`node.20c.russian-revolution-1917` 3 步、`node.20c.versailles-1919` 2 步、`node.20c.great-depression-1929` 3 步（year≥1929 延迟，实测 1923–1928 不触发、1929 触发）、`node.20c.udhr-1948` 2 步（1948 触发）、`node.20c.1968` 2 步（1968 触发）、`node.20c.oil-crisis-1973` 2 步（1973 触发）、`node.20c.1989-91` 3 步（1989 触发））。全部实测触发→走步→resolved（或默认演化）→存读档一致、不破坏入口闭环。
- **真实事件 22 条 / 17 席**：W7 4（usa bank-holiday、ghana independence、japan labor-legislation、prc founding）+ W8 18（俄、魏玛、意、苏、南非 ×2、中国 1911、中国 1978、DRV、尼日利亚、古巴 ×2、巴西 ×2、埃及 ×2、伊朗 ×2 等）；全部 resolved/errors []。
- **真实失败/阈值（20c）**：真实 failureConditions **3 席**（南非 1994 `fc.20c.south-africa.housing-crisis`（1999 实测自动崩解，可被住房政策改变）、尼日利亚 1960 `failure.20c.nigeria1960.federal-crisis`、伊朗 1979 `fc.20c.iran.oil-fiscal-collapse`）；真实 thresholds 事件 3 席（苏联 `event.20c.soviet.shortage-crisis` 1991 触发、巴西 `event.20c.brazil.ai5-1968` 1968 触发、尼日利亚 `event.20c.nigeria1960.oil-accord` 1964 触发）+ FC 内阈值 3 条。入口 `wouldTrigger=false`、1–2 年无 auto ending。
- **20c 继任/换席边 v1**：`extension/20c/edges.js` `EXT20_SUCCESSOR_EDGES` 5 条（EXT-SUC-01 german-1914→weimar-1919@1919；02 china-republic-1911→prc-1949@1949；03 prc-1949→china-reform-1978@1978；04 india-colonial-1919→india-1947@1947；05 russian-1917→soviet-1985@1985 长期/条件性）；`validateExtensionEdges` 通过；engine `listSuccessorOptions`/`planSuccession`/`succeedTo`/`succeedToAsync`/`changeSeatAsync` 20c 分支；**实测 german-1914 →（退席/推进至 1919）→ EXT-SUC-01 → `succeedToAsync` → weimar-1919 新 state（extension 20c/X1919/EXT20/2000、`meta.continuation{from,fromYear,ending,edgeId,toSeatId,entryYear,extension:'20c',worldContinues:true,inheritsResources:false}`、ending=null、不继承资源、旧 state 不变）**；主盘 canonical 480 边/继任行为不变；跨体制 canonical↔20c 不做；世界不重置 v1 仅元数据（AI/他席/网络未迁移）。
- **20c AI 世界**：`initializeWorld/Async` 支持 20c 席（bundle/自动 loader）；玩家可 canonical/20c/null；同规则 `runAiWorldStep`；AI ending 后停手；snapshot 含 extension/entryPeriod/terminalYear；**真实 20c AI 实跑**：german-1914 采纳 `policy.20c.german.kriegsanleihe` → 次年 execution `fulfilled`、flow `kriegsanleihe +400 百万马克`、领域量变化；混合世界（玩家 canonical + 20c AI；玩家 20c + 2 个 20c AI + 1 主盘 AI）UI 实测 active/推进/玩家不变。
- **20c 体量**：20 席约 **288,141 汉字**（min 7,517 south-africa / max 30,477 japan；均值约 14,363）；**W8 新 14 席全部 ≤10k（7,517–9,938）**；W7 旧 6 席 23–30k 超 10k（报告项，W9 压缩）；全部 >6k 目标。

### C. 界面 W8：canonical 120 + 20c 20/20 + 10 节点 + 20c AI/继任

- 构建：canonical **120/120** + 20c 独立清单 **20/20**（0 预留、10 节点、5 继任边、skipped 0）；`dist/index.html` **20,111.1 KB** 单文件离线、dev.js 21,459.5 KB、styles.css 53.2 KB；build exit 0、0 warnings。
- **20c 全 20 席可玩**：入口 20c 分区 20 卡/20 按钮、19 个 X 期全展开无折叠无预留；进入同壳、EXT20/2000、推进、政策（20/20 政策采纳真跑）、真实事件处置（16 窗/16 席）、节点 10/10 触发并 resolved（25 步）、failureConditions 3 席只读（无按钮无误触发）、刷新恢复；不称“完整 20 世纪”。
- **20c AI 世界**：AI 世界面板真实选 20c AI 席（20c 玩家+2 个 20c AI+1 主盘 AI=3 active；主盘玩家+2 个 20c AI=2 active；推进 1 年真实决策、玩家 state 不变）。
- **20c 继任 UI**：EXT-SUC-01..05 只读事实/原因；german-1914 推进到 1919+retireSeat → 可选 → succeedTo → weimar-1919（20c/X1919/2000/continuation/worldContinues=true/inheritsResources=false/刷新恢复）。
- smoke **709/709**（W7 块 72 + W8 块 217；W1–W7 不回归；W5/W6 AI 默认 3 主盘不变；console/pageerror/warning/禁词 0）；`W8-ui.md`（125 行）。证据/截图在 `temp/v8-ui-dev/`。
- 限制：smoke 20c 仅入局+1 年（节点席至触发年）、事件 16/22、继任只实测 EXT-SUC-01、AI 仅 3 个 20c 席 + 1 主盘 AI 组合；canonical↔20c 跨体制不做；无教程/完整玩法。

### D. 引擎/数据/复核

- 引擎：`core/extension.js`（edges 归一化 + `loadExtensionContentForSeat`）、`rules/succession.js`（20c 分支 + `succeedToAsync/changeSeatAsync`）、`rules/world.js`（20c AI/玩家）；测试 `w8-20c-succession`(5)、`w8-20c-aiworld`(7)、`w8-real-samples`(2)；`W8-engine.md`。**引擎侧 W0–W8 101/101 pass**。
- 数据：`extension/20c/manifest.js`（20 seed、0 预留、10 节点、20c edges）、`edges.js`；`packs/manifest.js`（120 席、W8_REQUIRED 119、可选 asante）；`schema/validate` 20c overlay（主盘拒 EXT20/X 期）；`tests/content-w8-seats`(10)、`content-20c-seats`(7)、W7/W6/W5/W4/seat-pack 适配；`W8-data.md`；lint/coverage 输出 `canonical n/120` + `20c 20/20 + 节点 10/10 + 事件 22 + FC 3 + 继任边 5` 两段 + 篇幅。
- 复核：`W8-CONTENT-REVIEW.md` 定稿 —— canonical 20/20 pass + 20c 14/14 pass（全 20/20）；入口闭环 20/20 + 20/20；真实 samples 已由 engine 自动发现硬验（8 FC 席、15 thresholds/13 席）；必改均复验 0E0W。精简副作用如实记：russian 删 april-theses event/land-peace current、actors 6→4；weimar currents 3→2、node 3→2 步；其余保留。

## 2. 验收结果（lead 实跑）

| 检查 | 结果 |
|---|---|
| `npm run v8:test` | **264 / 264 通过**（0 skip；W8 目标 280+ **未达**，如实记；引擎侧 W0–W8 101/101） |
| `npm run v8:lint` | exit 0；**canonical 120/120 有效、必做 119/119、可选 1/1、120 包 0E0W**；W8 入口 20/20、W7 20/20、W6 24/24、W5 20/20、W4 16/16；**20c seed 20/20、真实节点 10/10、真实事件 22、failureConditions 3、继任边 5/5**；共享库 60/27；W1 13/13、78 格、canonical 120 席/10 段/6 档/13 区/54 次区域/14 网络 冻结不回归；篇幅报告（W8 20/20 ≤10k；20c 6 旧席超 10k 已列名） |
| `npm run v8:coverage` | exit 0；`canonical 120/120` + 20c 独立段；缺口如实列出 |
| `npm run v8:build` | exit 0、**0 warnings**；canonical 120/120 + 20c 20/20（10 节点、5 边）纳入、0 跳过；dist 20,111.1 KB |
| 界面 smoke | **709 / 709**，console error 0、page error 0、warning 0、界面禁词 0 |
| lead 独立验收脚本（W8 canonical） | 120 文件 = 64 主名单 + 56 同批、缺 0；W8 20/20 load 0E0W/入口/采纳→自身执行记录（每席 10 条聚合）；events 10 席、nodes 5 席、failureConditions 5 席、thresholds 8 席（含 FC 内）；W8 汉字 183,690 |
| lead 独立验收脚本（20c） | scan 20/20、节点 10、events 22；20/20 load 0E0W、state ext/X/EXT20/2000/rules、入口闭环 20/20；events 17 席、nodes 10 席、FC 3 席、thresholds 5 席（含 FC 内）；20c 汉字 288,141 |
| 旧 v5 | 53/53 通过；根 `index.html` 未变（size 804,719；sha256 前缀 `c515a8acb8a7e12b`） |
| 席位/字数 | canonical 120 = 64 主名单 + 56 同批；约 **3,403,960 汉字**；20c 20 席约 **288,141 汉字**（独立） |

## 3. 如实缺口 / 不可宣称

1. **W8 完成了规划内容，但不是完整游戏交付**：W9 仍需 —— 来源逐条外部核验与史学审校、多年入局年变体（canonical 多入口席如英属北美 1776/1789、巴西 1822、辽金 1115、蒲甘—贡榜 1752、法兰克 800、澳大利亚 1830 等未拆）、共享库全量（仍 60/27；20c 词表/思潮/formation 未建）、失败校准/成功条件、完整玩法/教程、性能/存档压力、5 人实测、完整 QA、覆盖配额修复。
2. **来源未外部核验**：writers 自报真实一手/二手文献（canonical 各 ≥4–5、20c 各 ≥5–7），未逐条查证 URL/页码/版本；W9 做来源与史学复核。
3. **篇幅**：canonical 120 席 **340 万汉字**（设计估计 150–190 万，远超）；20c 20 席 28.8 万（W7 旧 6 席 23–30k 超 10k；W8 新 14 席 7.5–9.9k 均 >6k 目标）；W4–W7 多席 20–35k。W8 20 席均 ≤10k 但 4–6k 目标未达。W9 需压缩描述（不动字段/规则/样本）。
4. **失败/阈值**：W8 8 席真实 failureConditions、15 条/13 席 thresholds 已由 engine 自动发现硬验；但自动失败仅测试了条件成熟后触发（sokoto 1808、south-africa 1999），**失败校准/成功条件/多种失败形态（被废/革命/解体/分裂/债务崩溃等）未系统覆盖**；阈值仅领域量；`onTrigger` 不执行。
5. **20c 完整扩展仍有缺口**：20/20 席 + 10 节点按规划完成，但 20c 专属词表/思潮/formation/共享库未建、20c 失败校准/完整 AI 世界（仅 20c AI 可进 AI 世界，无 20c 网络迁移/他席迁移）、20c 继任边仅 5 条条件性史例、跨体制 canonical↔20c 继任未做、20c 世界不重置仍仅元数据；20c 席多入口年未做；20c 内容中俄国 1917/魏玛 1919 为守 ≤10k 删减过对象/事件（如实记，W9 可补回）。
6. **AI 世界**：仅试运行级 + 20c AI（german-1914 采纳/执行真跑；UI 混合 3 active）；无 120 席全 AI、无 AI 间外交/战争/贸易/网络迁移/他席迁移/校准/平衡；AI 启发式 `w4-ai-1`；世界本机存档仅单条非完整持久化。
7. **界面**：20c 全 20 席可玩、10/10 节点 resolved、16/22 事件窗已处置、继任只实测 EXT-SUC-01、AI 仅组合 3 个 20c AI + 1 主盘 AI；canonical↔20c 跨体制不做；无完整玩法/教程/多年入口选择/主盘 1900→2000 续观；无完整 QA。
8. **事件/节点/失败 UI**：20c 余 6 条事件未进 UI 深测；failureConditions UI 仅只读（0 触发按钮，按设计不提供触发）；节点“默认选项”按钮/自动推进未接；无事件链。
9. **测试数**：264（W8 目标 280+ 未达）；smoke 709；W9 可补测试（来源/多年/完整局走查等）。
10. **覆盖配额**：4 个审核大区席位占比 <10%（东南亚、南亚、中亚—内亚、大洋洲—太平洋）仍待修复/说明；AI 实体 lite、非欧内部动力字段等旧缺口待 W9/QA。
11. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W9 QA；设计稿评分不是规则/实测验证。**W8 不是完整游戏/交付/原型。**

## 4. 下一批（W9）

- **W9（QA/完整化，交付前最后大轮）**：① 来源外部核验/史学审校（canonical 120 + 20c 20，逐席来源/可疑断言/反刻板/时点/敏感；产出 `W9-SOURCE-QA.md`）；② 多年入局年变体（关键席：英属北美—美国 1776/1789、巴西 1822、辽金 1115、蒲甘—贡榜 1752、法兰克 800、澳大利亚 1830、蒲甘等，按 engine `entryOptions`/`entryYears` 支持与 pack 变体，控数量/篇幅）；③ 篇幅压缩（canonical 340 万→目标控制，只删描述/重复不动字段/规则/样本；20c 旧 6 席 23–30k 压到 ≤10k）；④ 共享库全量扩展（traditions/formation/policy 词表/20c 词表/思潮语法）与 pack 挂接（canonical/20c 可引用可自含）；⑤ 失败校准/更多真实 failure 形态与成功条件/结局口径检查；⑥ 完整玩法/教程/引导、主盘 1900→2000 续观与跨体制继任评估（或明确不做口径）、全流程走查（E0–E9 各至少一席入局→推进→事件/节点→政策→退席/继任→史评；20c 1914/1945 → 2000）；⑦ 性能/存档压力/5 人实测（如能做）/完整测试与 smoke 加量（280+/800+）；⑧ 报告与交付判定（是否达到“完整游戏交付”的诚实评估；不达标继续 W10）。**不缩目标、不把当前批次称完整交付。**
