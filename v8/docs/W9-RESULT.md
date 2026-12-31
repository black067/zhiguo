# W9 集成验收记录（2026-12-31）

> **W9 是交付前 QA / 完整化轮（不是新内容扩充），仍不是完整游戏交付。** 内容规模不变：canonical 120/120 + 20 世纪 20/20 + 10 节点 + 5 继任边 + 22 事件；但完成并验证了：全流程长跑（E0–E9 代表席→1900、20c→2000）、性能/存档压力实测、终年守卫 BUG 修复、界面「怎么玩」+ 终局流程（smoke 818）、内容/来源/占位/敏感/覆盖 QA、**篇幅压缩两批（总 −59.55 万汉字，−16.1%）**、共享库扩至 **100 traditions / 40 formation**、测试 264→**306**。**W10 仍需**：多年入局年变体（30 多入口席仍只 1 个可加载入口年，3 席 canonical 默认年不可加载）、来源/史学系统外部核验收尾、共享库挂接与 term registry、失败/成功口径复核、5 人实测或替代、再一轮篇幅压缩、最终交付判定。

## 1. W9 交付

### A. 引擎：全流程长跑 + 性能/存档压力 + 终年守卫修复

- **E0–E9 十席长跑**（真实内容，全部到 1900 terminal）：E0 aboriginal-australia、E1 minoan-mycenaean、E2 carthage、E3 qin-han、E4 angkor、E5 postclassic-maya、E6 yuan、E7 tokugawa、E8 british-canada、E9 tecumseh-confederacy。期间周期采纳可用政策（tokugawa 13/13、postclassic-maya 11/11、british-canada 10/10…）、处置事件窗口/节点步（postclassic-maya 节点 58 步/29 闭环 + 435 次到期默认演化；tecumseh 事件 1 真实 resolve + 1 默认演化；E1/E2/E4/E6 事件各 1 默认演化）、E3/E4 目标解释成功；断言无异常、年份单调、state 有限、tickLog/log 有记录、`evaluateHistory` 六维、存读档逐字节一致、同 seed 双跑一致。**E0 最长 248 拍/11900 年 106ms；10 席总耗时 521ms（10/10 terminal）**。
- **退席→继任**：tokugawa@1900 `declareEnding(terminal)` → `SUC-0042` → joseon（真实 bundle，entryYear 1392；新 state 同 seed/worldMode、`meta.continuation`、`ending=null`、旧 state 不变；新席推进+史评六维）。
- **20c 代表席推进到 2000**（全部 EXT20/terminal）：german（july-crisis 3 步 resolved@1915）、japan（ww2-end resolved@1946 + labor-legislation 事件 resolve）、india（partition resolved）、china-reform（采纳 5 政策）、**soviet-1985**（1989–91 节点 resolved@1989；阈值事件 `event.20c.soviet.shortage-crisis` **1991 触发**并 resolve，`thresholdEvidence` consumer_goods lte30/requiredYears2/since1990/sustained2/current25）、**south-africa 无 RDP → 1999 auto failure ending**（`fc.20c.south-africa.housing-crisis`、collapse、engine-auto、whoBears/H/outcomes/errors[]、ending tickLog 仅 1 条@1999、housing 4；2000 terminal；ending 存档/史评/`seat_ended` 保留）；**有 RDP → 不触发**（housing 28、ending null、2000 terminal）。
- **发现的 BUG 并修复（W9-1 终年守卫）**：终年（`status==='terminal'`）后玩家动作原仍被接受 → 现 `takePolicyProposal/proposePolicy/adoptPolicy/revokePolicy/interpretGoalAction/deviateGoalAction/resolveEventWindow/advanceNodeStep` 返回 `{ok:false,status:'not_available',reason:'terminal_year'}` 且不改 state/log/tickLog；pending 窗口/节点保持原状；`seat_ended` 仍优先；`retireSeat/declareEnding/succeedTo/evaluateHistory/只读` 照常可用。增强：`evaluateHistory` 增 `terminal/terminalYear`；`getSummary` 增 `terminal`。回归测试 `w9-fullrun` 第 18 项。
- **性能/存档压力实测**（Node v24.14.0 / win32 x64 / i7-11700K×16 / 32GB；`W9-QA-PERF.md`）：`advancePeriod`（qin-han 137 样本）p50 **164µs** / p95 524µs / max 2.42ms；`advanceYear`（late-qing 39）p50 32µs / p95 184µs。E0 终态 JSON **2,412,240 B（2.30MB）**，serialize 中位 17.90ms / load 16.85ms；qin-han 1.18MB/9.77/8.65ms；20c 0.10MB/0.69/0.62ms；往返逐字节一致；rss 189.86MB、heapUsed 97.20MB（压力循环 rss +19.5MB / heap +35.8MB，未强制 GC）；world（qin-han@1900+AI tokugawa）1.28MB/9.24/12.78ms 往返一致、AI 1 步 2.52ms。tickLog 增长：qin-han 空跑 1795→5069、E0 最坏 12796 条/2.30MB；**不做截断**（承载审计/确定性/W0–W8 断言；规模可控，W10+ 若 >20MB 建议归档分卷）。
- 测试：引擎侧 W0–W9 **122/122**（W9 新增 21 项 = w9-fullrun 19 + w9-perf 2）；`W9-engine.md`、`W9-QA-PERF.md`。**未做**：多席世界联跑/120 席 AI 性能、长时内存泄漏、tickLog 截断、跨体制继任、多年入口变体、校准。**发现数据/内容问题**：tang-song canonical 默认入口年 618 不可加载（pack 仅 960）→ 见 §D。

### B. 界面：新手引导 + 终局流程 + 多年入口事实 + smoke 818

- **「怎么玩（执国）」**：`howto.js` 六步中性说明（选席/看局面/政策→采纳→推进/事件节点/目标·史评·退席·继任/存读档+AI）；含 20c“仅显示已落盘有内容席…不称完整 20 世纪/主盘 1900 终年不动/非下一关”；**首访提示**（localStorage `zhiguo.v8.w9.howto.seen.v1`；可“打开怎么玩/知道了”；不阻断无遮罩；入口+壳内；顶栏 `.howto-open-btn` 随时再开/收起；仅 1 个收起按钮、无假动作）。
- **终局流程**：`terminal-views.js` —— 当 `status==='terminal'` 时局面显示 `#terminal-panel`（主盘 1900/主盘终年 vs 20c·EXT20 2000/扩展终年 标签区分）+ `evaluateHistory` 六维（无总分/评分/排座次）+ 结局事实/未声明说明；`#terminal-label-fact` 在非终年时显示；`rule-views` 推进按钮 disabled + `.terminal-advance-fact`；`policy-views`/`goal-views` 终局只读（无采纳/撤销/目标按钮 + 终局事实句）；`legacy-views` 终线事实行；退席/声明/继任仍走真实 API。
- **多年入口事实**：`entry-years.js` 对 30 个 canonical 多入口席（卡面+局面）显示“当前可玩入口年=主入口（有真实内容）；其余 canonical 变体 W10 待做、不造假”。**不列不可玩按钮**。
- **smoke 818/818**（W9 块 109；W1–W8 709 保留；console/pageerror/warning/禁词 0）：
  - 南非 1994 真实“推进一年”×6 → 1999 真实自动失败（`fc.20c.south-africa.housing-crisis`/collapse/auto）→ 2000 terminal + ending 已声明：终局块/六维/推进禁用/政策·目标只读/无退席按钮/无出边继任事实全绿；
  - 德国 1914“推进一拍”×18 → 2000 terminal（ending 未声明）→ 声明 kind=terminal（真实 `declareEnding`）→ EXT-SUC-01 可选 → `succeedTo` → weimar-1919 active/X1919/continuation `fromYear=2000·fromEnding=terminal·worldContinues=true·inheritsResources=false`、新席无终年块；
  - 晚清 1861：标签 1900/main、无终年块、推进仍可用；30 席 ×2 + usa 变体无真实包 + 3 席局面全绿。
- 产物：build exit 0、0 warnings；`dist/index.html` **17,951.3 KB** 单文件离线、dev.js 19,303.4 KB、styles.css 56.5 KB；`W9-ui.md`（82 行）；截图 `20*` 5 张 + smoke-result。**限制**：怎么玩是静态说明非教程关卡；主盘 1900 未在 UI 走 39 年（引擎长跑另证）；其余席未逐一走终年（同组件/同判定）；跨体制继任、终年 pending 事件/节点点击被拒的 UI 提示未实测。

### C. 内容 QA（`W9-CONTENT-QA.md`）+ 来源抽样 + 压缩复核

- **来源**：canonical 120/120 ≥3（合计 739 条，min 3/max 14/均 6.16）；20c 20/20 ≥5（合计 140 条，min 5/max 11/均 7.00）。修复 5 席 <5 的来源：russian 3→8、weimar 4→11、china-reform 4→8、china-republic 4→8、india-colonial 4→7（拆分组条目/补真实来源，不编造）。**外部抽样 27 条（21 来源 + 6 断言）**：26 可查、**1 存疑**（Wehler *Deutsche Gesellschaftsgeschichte* 标 1985，实为 Beck 1987–1995/2008 → W10 改年）、0 未能核验；抽样内未发现编造迹象。**抽样 ≠ 逐条外部核验**。弱项：canonical 45 席含无年份古籍/档案条目标签（72/739）、条目不结构化（对象 512/字符串 227）；20c 均对象+type。
- **占位/重复**：硬占位/TODO/截断标记 0；**`undefined` 字面量泄漏 33 处 / 4 席（20c-b）已修并复验 0**（china-reform 9、china-republic 6、drv 9、nigeria 9；gloss/diagnosis 生成器插值 bug；修后真实中文文本）；`待核` 59 席 539 处（W8待核 5 席/64、W7待核 6 席/93、其余 W5/W6）→ **W10 清理**；`占位` 102 处为合法“占位系数”模拟注记；“XXX”= FRUS Vol. XXXI 假阳性；单“…”结尾 10 席 1,590–1,613 处为 W5/W6“列举未尽”风格（非截断）；**无跨席大段重复**（7 组 ≤86 字模板句、5 项 avoid 共享）；byzantium 2 处 `*_placeholder` fact id 遗留 → W10。
- **敏感/时点抽样**：30 席（20c 全 20 + canonical 10 压缩席）+ 关键词全扫：分数/胜利词仅见 avoid/sensitivity 否定句；本质化词仅引述反驳/避免；20c 后起词仅“后续/条件/avoid/horizon/cannot_if”，未见误置；**无必改**。
- **覆盖配额（报告项，不阻断）**：9 审核大区 —— 美洲 26（21.7%）、东亚 16（13.3%）、欧洲 15（12.5% OK ≤20%）、撒哈拉以南 13（10.8%）、西亚—北非 12（10%）；**4 区 <10%：中亚—内亚 10（8.3%）、南亚 10（8.3%）、大洋洲—太平洋 9（7.5%）、东南亚 9（7.5%）**。档 B0 1/B1 9/B2 21/B3 48/B4 25/B5 16；20c 缺中亚—内亚/大洋洲—太平洋。**记为 canonical 冻结号表下的结构性缺口**（不改数字；W10 以多年变体/AI/网络补强或明确接受）。
- **压缩复核（`W9-compress`）**：22 席（canonical 16 + 20c 旧 6）全通过：0E0W/load/入口闭环（meiji/prussia 为 W2/W3 旧口径，入口 available=0 压缩前即如此）、fresh 2 年无 ending、存读档一致；来源未减（数量/条目）、events/nodes/FC/thresholds 保留；20c 旧 6 深测 japan node+event、india node、prc/ghana/usa event、german node 均 resolved/errors[]。**总 1,187,695 → 599,644 汉字（−588,051，−49.5%）**：canonical 16 席 1,024,082→549,360（−46.4%，保留 41.7–58.0%）；20c 旧 6 席 163,613→50,284（−69.3%，23–30k→7.3–9.7k）。**W9 目标“降低 ≥80–120 万”未达（−58.8 万/22 席），W10 二轮**。
- 压缩做法：只删/并重复叙述、空泛解释、avoid_list 同义重复、过长场景/例证；不用省略号截断、不裁数组、不删字段/对象/来源；备份在 `temp/*w9-backup`。

### D. 数据 QA（`W9-data-qa.md`）

- **字数（lint 口径）**：canonical **2,922,048**（W8 末 3,403,960 → **−481,912 / −14.2%**；min 6,369 samoa / max 57,506 maritime-srivijaya-majapahit / 均 24,350；>10k **97 席**；<4k 0）；20c **174,542**（W8 末 288,141 → **−113,599 / −39.4%**；min 7,275 india-1947 / max 9,962 nigeria-1960 / 均 8,727；**全部 ≤10k 20/20**）。**两批合计 −595,511 汉字（−16.1%）**；canonical 仍远高于设计 150–190 万估计。
- **来源/对象**：canonical 739 条、20c 140 条；对象 canonical 4373（actors 519/relations 321/institutions 236/venues 242/traditions 322/currents 373/programs 280/goalClusters 125/policyTemplates 345/policies 157/obligations 150/outcomes 169/facts 610/registers 284/events 28/nodes 14/FC 5/flows 193）；20c 761（actors 117/relations 50/institutions 33/venues 38/traditions 45/currents 59/programs 50/goalClusters 20/policyTemplates 70/policies 20/obligations 20/outcomes 20/facts 87/registers 77/events 22/nodes 10/FC 3/flows 20）。
- **多入口 canonical 清单（30 席，entryYears>1）**：如英属北美—美国 [1607,1776,1789]、巴西 [1500,1822]、辽金 [907,1115]、蒲甘—贡榜 [1044,1752]、法兰克—卡洛林 [481,800]、澳大利亚殖民地 [1788,1830]、奥斯曼 [1299,1453,1789]、英格兰—不列颠 [1066,1215,1688]、法兰西 [987,1661,1789]、俄罗斯 [882,1547,1700]、萨法维—恺加 [1501,1789]、明清 [1368,1644]、罗马 [-509,-27]、拜占庭 [330,476] 等；**每席 pack 目前仅 1 个可加载入口年（= pack `seat.entry_year`），其余 canonical entryYears → `E-PACK-036`“仅覆盖入局年…多入局年变体才做”**。**canonical 默认入口年不可加载恰 3 席**：`tang-song` 618→可玩 960、`umayyad-abbasid` 661→可玩 750、`prussia-germany` 1713→可玩 1871（engine 长跑发现；UI 以事实句/主入口处理，**W10 关键修复：多年变体或默认入口年对齐/入口 UI 只列可加载年**）。
- **新测试**：`content-w9-qa.test.mjs` 21 项（来源完整性/占位/泄漏/多入口/覆盖/对象统计等；QA-6 硬断言全席无 undefined/NaN/[object Object]、QA-7 无截断标记、QA-15 共享库动态下限、QA-21 逐席可加载入口年实测）；W9 合计新增 42 项（w9-fullrun 19 + w9-perf 2 + content-w9-qa 21），全量 **306/306**（0 skip）。
- QA 段：lint `sections.qa` / coverage `report.qa`（不阻断 canonical 冻结；`--require-seats`/`--strict-seats` strict exit 0）。并发写作期 QA-18/19 曾瞬时 fail（中间态快照竞态），数据稳定后 306/306 全绿，非代码缺陷。

### E. 共享库扩充（`W9-lib.md`，v7-hist-modes）

- **traditions 60→100（+40：20c 17 + 地区/时代 23）**；**formation 27→40（+13）**；W2/W5 既有条目语义不删。
  - 20c 17：反殖民—民族自决、泛非、泛阿、不结盟—第三世界、发展主义—进口替代、出口导向—加工出口体制、凯恩斯式福利国家、劳工—工会权利、妇女权利—女性主义、民权—反种族隔离、国际人权法、石油主权—资源民族主义、新自由主义（1980s 后）、生态—环境运动、转型正义—记忆与和解、核裁军—和平运动、政治伊斯兰。
  - 地区/时代 23：西北海岸 potlatch、普韦布洛 katsina、海地伏都—解放、拉帕努伊、萨摩亚 faʻamatai、准噶尔、哈萨克、丝路绿洲、贝宁、达荷美、索科托、刚果、拉美实证主义/民众主义/古巴反帝、占婆、阿瑜陀耶、大越、笈多、德里苏丹、维查耶纳伽尔、马拉塔、迈索尔。
  - formation 13：凯恩斯式福利国家、发展型—出口导向、石油租金国家、转型正义—宪政、区域一体化组织、全球治理—国际组织、种植园—契约移民劳工、出口加工区、大众政党—动员、军事—官僚威权、一党—群众组织、国际 NGO—人权网络、民族解放运动（带 scope/appears_if/forbidden_contexts/test_samples，不能产生什么/反例/来源）。
- 校验：100+40 单条 `validateContent` 0E0W、合并 `validateBag` ok、`LIB_STATUS={ok:true,traditions:100,formation:40}`、`validateLibRegistry()` ok、lint 共享库段 PASS（100/40）、共享库测试 6/6、W9 QA-15 动态跟随。与 140 pack 的本地 tradition id 交集 0（**W9 未挂接**）；**term registry 仍 36 未扩**；新增 53 条未独立逐条史学审校；未逐页校核原典/页码。**W10 挂接/条件键/来源复核**。

## 2. 验收结果（lead 实跑）

| 检查 | 结果 |
|---|---|
| `npm run v8:test` | **306 / 306 通过**（0 skip；W9 目标 280+ 达成；W8 264 → +42；引擎侧 W0–W9 122/122） |
| `npm run v8:lint` | exit 0；canonical 120/120、必做 119/119、可选 1/1、120 包 0E0W；20c 20/20 + 10 节点 + 22 事件 + FC 3 + 继任边 5/5；**共享库 100/40**；W8 入口 20/20、W7 20/20 等不回归；QA 段（字数/来源/多入口/覆盖/占位诊断）；canonical 冻结硬结构不回归 |
| `npm run v8:coverage` | exit 0；canonical + 20c 独立段 + QA 段；缺口如实列出 |
| `npm run v8:build` | exit 0、0 warnings；canonical 120/120 + 20c 20/20（10 节点、5 边）；dist **17,951.3 KB**（W9 压缩后）、dev.js 19,303.4 KB、styles.css 56.5 KB |
| 界面 smoke | **818 / 818**（W9 块 109；W1–W8 709 保留），console error 0、page error 0、warning 0、界面禁词 0 |
| 长跑/性能/存档 | E0–E9 十席 1900 terminal（总 521ms，E0 248 拍 106ms）；20c 代表席 2000 terminal；south-africa 无 RDP 1999 auto failure / 有 RDP 不触发；tokugawa→joseon 继任；E0 终态 2.30MB、serialize 17.9ms / load 16.9ms；advancePeriod p50 164µs / p95 524µs；存读档逐字节一致 |
| 来源/QA | canonical 739 条（均 6.16）/20c 140 条（均 7.00）；外部抽样 27 条：26 可查、1 存疑（Wehler 年份 → W10）；硬占位 0、泄漏 0、跨席大段重复无；22 压缩席复核全过 |
| 压缩 | canonical 3,403,960→2,922,048（−481,912）；20c 288,141→174,542（−113,599）；合计 −595,511（−16.1%）；20c 全 ≤10k；canonical 仍 97/120 >10k；**W9 目标 −80–120 万未达** |
| lead 独立复核 | 306/306、lint exit 0（100/40 共享库）、coverage exit 0、build exit 0、smoke 818/818、旧 v5 53/53、根 index 未变（`c515a8acb8a7e12b`） |
| 旧 v5 | 53/53 通过；根 [index.html](E:/Projects/Others/AnyTHING/projects/games/zhiguo/index.html) 未变（804,719 字节；sha256 前缀 `c515a8acb8a7e12b`） |
| 内容规模（不变） | canonical 120 = 64 主名单 + 56 同批；20c 20 席 + 10 节点 + 5 继任边 + 22 事件（独立计数；不混入 120） |

## 3. 如实缺口 / 不可宣称

1. **W9 不是完整游戏交付**；W10 收尾清单：
   - **多年入局年变体**：30 个多入口 canonical 席每席仅 1 个可加载入口年（= pack 年）；**3 席 canonical 默认入口年不可加载**（tang-song 618→960、umayyad-abbasid 661→750、prussia-germany 1713→1871）；W10 需实现多年变体内容或把默认入口年对齐/入口 UI 只列可加载年（并处理入口年与 pack 的映射）；20c 单入口年（19 个 X 期）。
   - **来源/史学收尾**：外部核验仅抽样 27 条（26 可查 + 1 存疑），**未逐条全验**；Wehler 年份需改；canonical 45 席无年份古籍/档案标签（72/739）需规范化；条目结构化（对象 512/字符串 227）；新增共享库 53 条来源未逐条核验/史学审校；term registry 仍 36 未扩（20c 具体词仅在 local_name/texts/notes）。
   - **共享库挂接**：140 pack 本地 tradition id 与共享库 100 交集 0（W9 未挂接）；`linked_currents` 未回填；formation 条件键未接 engine conditionTable。
   - **遗留清理**：`待核` 59 席 539 处（W5–W8 旧注）；byzantium 2 处 `*_placeholder` fact id；单“…”结尾 10 席约 1,600 处（W5/W6 列表风格，非截断）。
   - **篇幅**：canonical 292 万汉字仍远高于设计 150–190 万估计、97/120 席 >10k；W9 目标 −80–120 万未达（−59.55 万）；20c 全 ≤10k 但 7.3–9.9k > 4–6k 理想区间；W10 二轮压缩。
   - **失败/成功口径**：8 席真实 failureConditions、15 条/13 席 thresholds 已验；south-africa 无 RDP 1999 auto ending / 有 RDP 不触发、sokoto 1808 触发已实测；但**失败校准/成功条件/被废/革命/解体/分裂/债务崩溃等多种失败形态未系统覆盖**；阈值仅领域量；`onTrigger` 不执行；跨体制继任（canonical↔20c）不做；20c 世界状态迁移仅元数据。
   - **AI/性能**：AI 世界仍试运行级 + 20c AI（真实 german-1914 采纳执行、混合世界）；无 120 席全 AI、无网络迁移/外交战争贸易/校准；性能为单机单次实测（未做 120 席世界联跑/长时内存泄漏验证/tickLog 截断；E0 终态 2.30MB、序列化 18ms；>20MB 建议归档分卷为 W10+ 建议）。
   - **界面**：怎么玩为静态说明非教程关卡；主盘 1900 未在 UI 走 39 年；其余席未逐一走终年；终年 pending 事件/节点点击被拒 UI 提示未实测；跨体制继任不做；无多年入口实现。
   - **5 人实测未做**：W9 未进行真实 5 人用户测试（仍为自动化走查/长跑）；W10 需做真实/替代性可用性验证并如实记。
   - **覆盖配额**：4 审核大区 <10%（东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%）是 canonical 冻结名单下的结构性缺口（不改数字）；20c 缺中亚—内亚/大洋洲—太平洋；W10 评估（多年变体/AI/网络补充或明确接受）。
2. **未运行**：A 版 harness、5 人实测、完整 W10 交付 QA；设计稿评分不是规则/实测验证。**W9 不是完整游戏/交付/原型**。

## 4. 下一批（W10 — 最终收尾与交付判定）

- **W10（交付收尾）**：① **多年入口变体/入口年对齐**：先修 3 席默认入口年不可加载（可选方案：data/engine 对 canonical entryYear 但 pack 仅覆盖另一 canonical entryOption 的席位做**明确映射/回退**并在 state/log 标注，或 UI/入口只列可加载年并显示说明；再为关键多入口席补多年变体内容，如英属北美 1776/1789、巴西 1822、辽金 1115、蒲甘—贡榜 1752、法兰克 800、澳大利亚 1830 等——控数量/篇幅）；② **来源/史学收尾**：Wehler 年份改；45 席无年份来源标签规范化；新增共享库 53 条来源复核；抽样扩到 40–60 条并记录；term registry 扩展（20c 具体词）；③ **共享库挂接**（可引用/条件键；不改既有 pack 语义可自含）；④ **失败/成功口径**：检查 `failureConditions` 语义覆盖，补 2–3 种失败形态真实样本（被废/革命/解体/债务等）与 `evaluateHistory` 终年/失败/继任一致性；⑤ **再一轮篇幅压缩**（目标总字数接近/≤~250 万或说明接受超配；20c 7.3–9.9k 可降到 ~7–8k）；⑥ **清理** `待核` 539 处/byzantium `*_placeholder`；⑦ **5 人实测（真实或结构化替代）**+ 性能/存档压力复测（世界/长跑）+ 全量测试（目标 320+）/smoke 900+；⑧ **最终交付判定**：诚实评估是否达到“完整游戏交付”，写 `W10-RESULT.md`/交付说明；若仍有硬缺口（多年变体未做、来源未核验等）如实列明，不把批次称完整交付。**不缩全量目标。**
