# W7 集成验收记录（2026-12-31）

> **W7 是完整游戏工程的内容与系统批次，不是可玩交付、不是切片/原型。** canonical **100/120**（64 主名单全部完成 + 36 同批，余 20 同批）；**20 世纪扩展已开工但仅为种子**：接入（数据/校验/loader、engine、UI 入口）+ 6 席种子 + 3 节点 + 4 事件，20c 独立计数（不计入 canonical 120）；20c 余 14 席 + 余 7 节点 + 词表/思潮/失败校准/AI 世界/继任边/完整化未做。旧 v5 仍可玩，根 index 未改。

## 1. W7 交付

### A. canonical 席位扩至 100/120：新增 20 个同批席

- W7 新增 20 席（全部同批）：**三国—新罗**（-57）、**琉球**（1429）、**准噶尔—哈萨克**（约1635）、**丝路绿洲城邦**（约-200）；**笈多**（320）、**维查耶纳伽尔**（1336）、**马拉塔**（1674）、**迈索尔**（1761）、**占婆**（192）、**西属菲律宾**（1565）；**贝宁**（1440）、**卡涅姆—博尔努**（约800）、**奥尔梅克**（约-1200）、**特奥蒂瓦坎**（约-100）、**马普切**（约1700）；**波兰—立陶宛**（1569）、**哈布斯堡奥地利**（1526）、**米诺斯—迈锡尼**（约-1600）、**迦太基**（约-814）、**英属加拿大**（1763）。
- **100/100 席有效、必做 99/99（W2 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20）、可选 1/1（阿散蒂）、0 无效/0 缺失/0 载入失败；100 包全部 0 error/0 warning**；W4/W5/W6 入口/席位不回归；W1 13 区包、78 格（●60/○18）、共享库 60/27、canonical 120 冻结数字不回归。
- 时点/反刻板/复合/来源：逐席核对并修必改（`W7-CONTENT-REVIEW.md` 20/20 pass；如 ryukyu“帝国”、dzungar-kazakh/olmec/teotihuacan“野蛮人”、gupta/vijayanagara/maratha `if_no_action`/“种姓”、silk-road 字段、poland/habsburg 字段等；silla/ryukyu/teotihuacan C 类“帝国”、benin A/C 类等由 writers 修后复验 0E0W）；避免“部落/野蛮/帝国/封建/专制/统一民族/黄金时代/母文明/神秘消失/殖民恩赐”等刻板/错置。来源为 writers 自报真实文献（每席 ≥4–6 条），**未逐条外部核验（W8+）**。
- **真实事件/节点**：W7 20 席中真实 `objects.events` **10 席**（丝路绿洲 `event.oasis.caravan-200`、马拉塔 `event.maratha.shivaji_coronation_1674`、西属菲律宾 `event.spainph.legazpi_settlement_1565`、贝宁 `event.benin.ewuare_1440`、卡涅姆 `event.kb.sayfawa_800`、奥尔梅克 `event.olmec.sanlorenzo_1200`、特奥蒂瓦坎 `event.teo.moon_pyramid_100`、波兰 `event.poland.lublin_union_1569`、米诺斯 `event.minoan.tribute_registry_1600`、迦太基 `event.carthage.harbor_temple_814`）；真实 `objects.nodes` **5 席**（琉球 3 步、维查耶纳伽尔 3 步、马普切 2 步、哈布斯堡 3 步、英属加拿大 2 步）。全部 100 席共 **16 真实 events / 9 真实 nodes**；均经 engine/内容复核实测触发/走步/解决/默认演化/存读档一致且不破坏入口闭环。
- **体量**：100 canonical 席合计约 **3,220,270 个汉字**；W7 20 席约 **418,675 汉字**，均值约 20,934/席；**≤12k 仅 2 席**（西属菲律宾 10,087、笈多 11,087），**超 12k 18 席**（min 10,030–max 35,177，如英属加拿大 35,177、琉球 34,183、准噶尔 32,135、丝路 29,838、迦太基 28,262、哈布斯堡 26,819、新罗 26,145、波兰 25,031…）；按 lead 口径记为报告项、不返工（W8+ 可只删描述文字不动字段/规则指）。总汉字 322 万已远超设计 150–190 万估计，**W8 必须控篇幅**。

### B. W3 遗留清完：joseon / tokugawa / dutch-republic 入口模板补 execution

- `policy.joseon.civil-exam`（executor `actor.joseon.literati`，land_tax_grain +3000 石/年，delay0/dur15，W7 示意/待校准）、`policy.tokugawa.bakufu`（annual_tribute_rice +3 万石/年）、`policy.dutch.toleration`（holland_fiscal_base +1 万盾/年；applies_if.years 调为 [1581,1650] 含入口年）。三席 validate 0E0W、load ok、entryPolicy eligible 仍含入口模板；实测 hasExecution→take adopted→advanceYear 出现该 clause 自身 execution 记录（joseon/tokugawa 各 16 条、dutch delayed→fulfilled）；W4 AI 小世界测试仍通过（joseon 采纳→自身执行）。**W2/W3 其余入口可用 proposal 为 0（模板 blocked/在行），未变。**

### C. 20 世纪扩展（1914–2000）开工：接入 + 6 席种子 + 3 节点 + 4 事件

**独立口径**：canonical 冻结的 120 席/10 入局年段 E0–E9/6 档 B0–B5/54 次区域/78 格/14 网络**一个不改**；20c 放 `v8/src/content/extension/20c/`，独立 manifest/loader/计数（`canonical 100/120` 与 `20c seed 6/6` 分开打印）；20c 不是第 121 席、不是 E10、不是 B6；预留 14 席为 `planned` 元数据，**未落盘 → missing，不列假卡、不造假**。

- **数据/校验/loader**（data-dev）：`extension/20c/{manifest.js,entries.js,loader.js,seats/,README.md}` + 契约 `W7-20C-CONTRACT.md`；`EXT20_META`/`EXT20_SEATS`（6 seed + 14 planned）/`EXT20_ENTRY_PERIODS`（19 个 X 期 X1911…X1994）/`EXT20_NODE_IDS`(3)/`EXT20_TERMINAL_YEAR=2000` 等；`validateExtensionSeat`/`scanExtensionSeats`/`loadExtensionSeatContent`/`loadExtensionSeatContents`/`buildExtensionBundle`/`listExtensionSeats`/`loadExtensionManifest`；错误码 E-EXT20-001（未知席）/002（非法年）/003（entry_period 不匹配）/004（缺 seat.extension）/E-PACK-031（未落盘 missing）。**schema/validate overlay**：band 枚举 +`EXT20`、`seat.entry_period` +X 期，但 `checkExtensionScope` **对主盘对象/席强制拒绝 EXT20/X 期（E-STRUCT-006）**，仅 `{extension:'20c'}` 放行；`validateSeatPack`/`buildSeatBundle` 增 20c 路径；主盘 100 席路径/结果不变；canonical 120/B0–B5/E0–E9 冻结（测试断言）。
- **引擎**（engine-dev）：新增 `core/extension.js`（`registerExtension/ensureExtension('20c')/getRegisteredExtension/resetExtensions/setExtensionContentLoader`）；改 `core/state.js`（`seat.20c.*` 识别、`createGameAsync({seatId, entryYear, centuryExtension:true, content: bundle|'auto'|'ext20c'|fn})`；`content:bundle` 自动窥视 `content.seat`；20c state：`extension:'20c'`、`centuryExtension:true`、`entryPeriod:'X…'`、`bands` 含 EXT20、终年 2000、`time.bandId:'EXT20'`；显式 `centuryExtension:false`→`E_CENTURY_EXTENSION_REQUIRED`；未知 20c 席→`E_EXTENSION_SEAT_UNKNOWN`；非法 entryYear→`E_ENTRY_YEAR_MISMATCH/INVALID`）、`core/clock.js`（`bandsForWorld` 扩展模式追加 EXT20）、`core/index.js`、`rules/world.js`（仅 snapshot 摘要加 extension/entryPeriod/terminalYear）；`tests/w7-20c-engine.test.mjs`（7 项）；`W7-engine.md`。**主盘席默认仍 1900/B0–B5，不新增 extension/centuryExtension 字段**；W5/W6 events/nodes（含 thresholds）/failureConditions/seat_ended/存读档在 20c 局原样复用。`advanceYear` 到 2000→terminal；`advancePeriod` 按 EXT20 5 年拍；存读档/同 seed 确定性。
- **6 席种子**（2 位 20c 写手，全 0E0W、load ok、入口可提+execution 闭环 6/6、全部 4–12k 目标**未达**、均超 12k 记报告项）：
  | 席 | 入局/期 | 区 | 入口 eligible（hasExecution=true） | 真实事件/节点 | hanCount |
  |---|---|---|---|---|---|
  | 德意志帝国 1914 `seat.20c.europe-mediterranean.german-empire-1914` | 1914 / X1914 | OZ-07 | kriegsanleihe、sozialversicherung（2） | 节点 `node.20c.july-crisis-1914`（3 步） | 26,455 |
  | 美国 1933 `seat.20c.north-america.usa-1933` | 1933 / X1933 | OZ-09 | federal-relief、industrial-labor（2） | 事件 `event.20c.usa.bank-holiday-1933` | 23,633 |
  | 加纳 1957 `seat.20c.sub-saharan-africa.ghana-1957` | 1957 / X1957 | OZ-08 | public-works、education-expansion（2） | 事件 `event.20c.ghana.independence-1957` | 25,582 |
  | 日本 1945 `seat.20c.east-asia-core.japan-1945` | 1945 / X1945 | OZ-02 | land-reform、zaibatsu-dissolution、labor-legislation、constitution-direction、livelihood-recovery（5） | 节点 `node.20c.ww2-end-1945`（2 步）、事件 `event.20c.japan.labor-legislation-1945` | 30,477 |
  | 中国 1949 `seat.20c.east-asia-core.prc-1949` | 1949 / X1949 | OZ-01 | land-reform、recovery、cooperation、industry-commerce、education-health（5） | 事件 `event.20c.prc.founding-1949` | 27,562 |
  | 印度/分治 1947 `seat.20c.south-asia.india-1947` | 1947 / X1947 | OZ-04 | refugee-rehabilitation、food-relief、princes-integration、constitutional-secular、land-tenure（5） | 节点 `node.20c.partition-1947`（3 步） | 29,904 |
- **20c 真实数据**：`scanExtensionSeats` seed **6/6**、0 invalid/missing；真实节点 **3/3**（`node.20c.july-crisis-1914` 3 步、`node.20c.ww2-end-1945` 2 步、`node.20c.partition-1947` 3 步）；真实事件 **4**（美国/加纳/日本/中国）。engine/内容复核均实测触发→走步/resolve→resolved/默认演化→存读档一致、入口政策闭环保持；**真实 failureConditions 0、真实 thresholds 0**（阈值/自动失败在 20c 局仅夹具验证）；**20c 真实事件/节点不破坏入口 1–4 年推进**（lead 脚本：入口闭环 6/6，4 年内每席 10 条自身 execution，`ended` 均无）。
- **20c 口径/复核**：`W7-CONTENT-REVIEW.md` §4/§4.1——20c 6/6 pass；时点红线（1914 不写 1918/1919/1933、USA 1933 不写 1941/1945/冷战已到、Ghana 1957 不写 1960/1964/1966、Japan 1945 不写 1951/1955/1960s、China 1949 不写 1950 土改法/1958/1966/1978、India 1947 不写 1950 宪法/1952 大选）；反刻板/多视角/争议（德国不写战争唯一罪责/必然法西斯、美国新政不写必然成败、加纳不写恩克鲁玛圣人或暴君/独立必然失败、日本战争责任与受害并写/不把军国当文化本质、中国多行动者与代价并写/不写胜利必然或灾难必然、印度分治不写宗教宿命/双方刻板、难民/妇女/达利特/少数社群多视角）；敏感红线（战争/暴力/分治/土改细节默认简略、可切具体、不设“无”，不奖惩苦难，不设总分/善良分/统一胜利/排名，不写必然/唯一罪责/文化本质）；来源≥3 真实（每席 ≥5，一手/档案+二手）；20c 术语不倒投（无 1945 后词前置；中文“阶级”“宗教”等 C 类词改具体词至 0E0W）。
- **20c 体量**：6 席约 **164,170 汉字**（23,633–30,477，均 >12k 目标，报告项不返工；W8 可压缩描述不动字段/规则/节点）。

### D. 界面 W7：20c 独立入口/壳 + 100 席 + 20c 交互

- **20c 入口分区**（`#ext20-section`）：标题/标签“20 世纪（1914–2000）· 完整设计扩展包；主盘 1900 终年不动；1914/1945 为包内节点”；列 19 个 `EXT20_ENTRY_PERIODS`、6 个种子席卡（真实 manifest 名称/入局年/EXT20/对象计数），预留 14 席不列卡不设假按钮；事实句“已落盘并纳入构建 n/6”“规划 20 席”“其余 14 席 W8 续写”“不称 20c 完整”；`enterExt20Seat` 真实 `createGameAsync({seatId, entryYear, centuryExtension:true, content: bundle})`。
- **20c 壳/局面**：顶栏/徽标/横幅“20 世纪扩展 · EXT20 · 1914–2000”、时钟 `EXT20 · 20 世纪（完整设计扩展包）`/`1914–2000（包内节点；主盘终年 1900 不动）`、终年 2000；不把 EXT20 当 B6/等级/进度；复用现有政策/事件/节点/目标/史评/W6 真实交互（无特判、无假按钮）；主盘席（晚清）无 EXT20 标签/字段、仍 1900/B0–B5（不回归）。
- **构建**：`dist/index.html` **17,821.7 KB** 单文件离线、dev.js 18,951.7 KB、styles.css 53.0 KB；canonical **100/100** + **20c 独立清单 seed 6/6（规划 20）**、未纳入 0；`build-info.json` 分 canonical 与 ext20 两段。smoke **452/452**（W7 块新增：20c 入口/标签/6 席真实创建/推进/政策/事件·节点交互/刷新恢复/主盘 1900 不回归；W1–W6 不回归；console/pageerror/warning/禁词 0）；`W7-ui.md`。
- 未做：20c 余 14 席、20c AI 世界、20c 继任边、20c 词表/思潮、完整玩法/教程。

## 2. 验收结果（lead 实跑）

| 检查 | 结果 |
|---|---|
| `npm run v8:test` | **240 / 240 通过**（目标 240+ 达成；0 skip；240 = W7 20 席 + 20c 6 席 + W7 引擎 7 项等 + W0–W6 不回归） |
| 引擎侧 core*+rules+w2–w7 | 87/87（W0–W6 80/80 不回归；W7 7/7） |
| `npm run v8:lint` | exit 0；**canonical 100/100 有效、必做 99/99、W7 入口 20/20、W6 24/24、W5 20/20、W4 16/16**；**20c seed 6/6、节点 3/3、事件 4**（独立段）；共享库 60/27；W1 13/13 区包、78 格（●60/○18）、canonical 120 席/13 操作区/54 次区域/10 入段/6 档 不回归；篇幅报告（20c 6/6、W7 18/20 >12k） |
| `npm run v8:coverage` | exit 0；`canonical n/100 of 120` + 20c 独立段；缺口如实列出 |
| `npm run v8:build` | exit 0，0 warnings；**canonical 100/100 + 20c seed 6/6** 纳入，未纳入 0；dist 17,821.7 KB |
| 界面 smoke | **452 / 452**，console error 0、page error 0、warning 0、界面禁词 0 |
| lead 独立验收脚本（canonical W7） | 100 席文件 = 64 主名单 + 36 同批（余 20 同批）；W7 20/20 load 0E0W、入口 `hasExecution`、采纳→自身执行记录（4 年内每席 10 条聚合），`fulfilled`/`delayed|fulfilled`；W7 20 席 418,675 汉字 |
| lead 独立验收脚本（20c） | scan expected/present/valid=6/6；6/6 load 0E0W、`extension=20c`/`entryPeriod=X…`/bands 含 EXT20/`terminalYear=2000`/rules enabled；入口 hasExecution 6/6、adopted→自身 execution 6/6（每席 10 条）；节点 3、事件 4；6 席 164,170 汉字 |
| 旧 v5 | 53/53 通过；根 `index.html` 未变（size 804,719；sha256 前缀 `c515a8acb8a7e12b`） |
| 席位/字数 | canonical 100 = 64 主名单 + 36 同批；100 席约 3,220,270 汉字；20c 6 席约 164,170 汉字（独立） |

## 3. 如实缺口 / 不可宣称

1. **canonical 仅 100/120**：余 **20 席全为同批**：蒲甘—贡榜、塞琉古—托勒密、穆罕默德·阿里埃及、达荷美、索科托、普韦布洛—查科、大平原骑马文化、西北海岸、特库姆塞联盟、霍普韦尔—阿德纳、后古典玛雅、查文、蒂瓦纳库—瓦里、拉普拉塔—阿根廷、耶稣会瓜拉尼、拉皮塔—新几内亚、澳大利亚殖民地、拉帕努伊、南马都尔—雅浦、萨摩亚。
2. **20 世纪仅种子 6/20**：接入/校验/loader/engine/UI 入口已通，但 20c 余 **14 席**（俄国 1917、魏玛 1919、意大利 1922、苏联 1985、古巴 1959、巴西 1964、中国 1911、中国 1978、印度 1919、越南 1954、埃及 1952、伊朗 1979、尼日利亚 1960、南非 1994；manifest 中已预留为 planned、未落盘→missing）与余 **7 节点**、20c 词表/思潮/formation/共享库、20c AI 世界、20c 继任边、20c 失败/崩解真实样本、20c 完整化/QA 均未做；**不称 20 世纪/20c 完整或可玩**。
3. **W8 20c 余 14 席研究纲要未产出**：v7-hist-modes 尝试 `W7-20C-REMAINING.md` 时两次因内容策略中断（无产出）；W8 可直接按 `W6-20C-PLAN.md` §3、`extension/20c/manifest.js` 预留 id 与 `W7-20C-CONTRACT.md` 开工。W7 不依赖该文档。
4. **多年入局年变体未拆**（canonical 多入口席如英属北美—美国 1776/1789、巴西 1822、辽金 1115、蒲甘—贡榜 1752、法兰克 800、澳大利亚 1830 等；20c 预留多 entry 工具已备但未用）；**主盘多年变体、20 世纪 20c 之后续观（主盘席 1900→2000 续观）未做**。
5. **自动失败/崩解与结构阈值仍仅夹具验证**：真实 `failureConditions` 0 席（W6/W7 20 席 + 20c 6 席均 0）、真实 `thresholds` 0 条；阈值仅领域量。**不称自动失败/阈值已用真实内容验证**。
6. **共享库仍 60/27 非全量**；20c 词表/思潮未建；pack 本地 traditions 与库无交集；政策/知识/事件/行动者/H 全量未做。
7. **AI 世界仅试运行 v1+**：不能 120 席全 AI、无 20c AI、无网络迁移/他席迁移/外交战争贸易；AI v2 仅 ending 后停手 + 日志/计数/快照；无校准/平衡；AI 启发式 `w4-ai-1`；世界本机存档仅单条非完整持久化。
8. **内容篇幅**：W7 20 席仅 2 席 ≤12k（18 席超，最大 35,177）；20c 6/6 均 >12k（最大 30,477）；canonical 100 席 322 万汉字、加上 20c 16.4 万，**远超设计 150–190 万估计**；W8 必须压缩描述（不动字段/规则）并控制新席篇幅；来源为 writers 自报、**未逐条外部核验**；估算/模拟数值待校准；人物细节留 W8+；单入口年。
9. **界面**：20c 余 14 席无卡（诚实 missing）；无 20c AI 世界/继任 UI/完整玩法/教程；无多年入口选择；主盘 1900 续观未做；无完整 QA。
10. **覆盖配额**：4 个审核大区席位占比 <10%（东南亚、南亚、中亚—内亚、大洋洲—太平洋）仍待修复；AI 实体 lite、非欧内部动力字段等旧缺口待 W8/QA。
11. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W8 QA；设计稿评分不是规则/实测验证。**W7 不是完整游戏/交付/原型。**

## 4. 下一批（W8+）

- **W8（重点）**：① canonical 余 **20 同批席** → **120/120 席完成**（按区分配；控篇幅，4–8k 目标）；② 20 世纪扩展余 **14 席 + 7 节点** 写完并接入（沿用 W7 的 extension/20c/engine/UI 通路；20c 席 4–8k 目标、控篇幅；时点/反错置/多视角/敏感红线/来源≥3；入口可提 execution 模板；真实节点/events）；③ 20c 词表/思潮/formation 扩展、20c AI 世界/继任边（条件性）视预算；④ 失败/阈值真实内容样本（W8 至少 1–2 席带真实 `failureConditions`/`thresholds` 并实测不误触发）；⑤ 多年入口变体（关键席）；⑥ 共享库全量扩展与 pack 挂接；⑦ 篇幅压缩（只删描述文字不动字段/规则）；⑧ 来源外部核验/史学审校、覆盖配额修复；⑨ 完整玩法/教程/撤销政策等界面的完整性、性能/存档压力、5 人实测、完整 QA。
- 之后才可谈“完整游戏交付”。**绝不退回 C′五文明/切片/原型；不设固定思潮家族/通用量表/善良分/统一胜利。**
