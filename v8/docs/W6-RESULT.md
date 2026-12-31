# W6 集成验收记录（2026-12-31）

> **W6 是完整游戏工程的内容与系统批次，不是可玩交付、不是切片/原型。** 80/120 席（**64 个主名单全部写完** + 16 个同批）；共享库仍 60/27；20 世纪只做了规划（`W6-20C-PLAN.md`），**未写 20c 内容/未接入**；自动失败/阈值仅夹具验证（真实 failureConditions 0 席）；完整游戏远未完成。旧 v5 仍可玩，根 index 未改。

## 1. W6 交付

### A. 席位包扩至 80/120：**主名单 64/64 全部收尾** + 同批 16/56

- W6 新增 24 席（9 主名单 + 15 同批）：
  - **主名单 9**：大越（1010）、斯瓦希里城邦（950）、英属北美—美国（1607）、新西班牙（1521）、墨西哥共和国（1821）、卡拉尔（-2600）、西属秘鲁（1533）、巴西（1500）、毛利（1300）。
  - **同批 15**：太平天国（1851）、高丽（918）、镰仓—室町（1185）、辽—金（907）、帖木儿（1370）、回鹘（744）、阿瑜陀耶（1351）、德里苏丹（1206）、塞尔柱（1037）、摩洛哥（1070）、赫梯（-1650）、刚果（1390）、卡霍基亚/密西西比（1050）、法兰克—加洛林（481）、威尼斯（697）。
- 80/80 席有效、必选 79/79（W2 7 + W3 12 + W4 16 + W5 20 + W6 24）、可选 1/1（阿散蒂）、0 无效/0 缺失/0 载入失败；80 包全部 0 error/0 warning；W4/W5 入口不回归、W3 0E0W 不回归。
- 时点/反刻板/复合/来源：按 W6 口径核对（大越 1010 不写后世朝代/法国已到；英属北美 1607 不写 1776/1789 已发生；新西班牙 1521、墨西哥 1821、西属秘鲁 1533、巴西 1500、毛利约 1300、太平天国 1851 不写天京/天京事变/1864 已发生；高丽 918、镰仓—室町 1185、辽—金 907、帖木儿 1370、回鹘 744、阿瑜陀耶 1351、德里 1206、塞尔柱 1037、摩洛哥 1070、赫梯约 -1650、刚果 1390、卡霍基亚约 1050、法兰克—加洛林 481、威尼斯 697 的后世事件全部条件化/模板/后续；避免“邪教/简单农民起义/原始部落/统一民族/伊斯兰暴政/东方专制/西欧中心/自由渐进必然/野蛮人/封建/专制”等刻板或错置词；实际落盘修正：caral/maori/kongo/uyghur 的“野蛮人”、liangzhu 类旧例、liao-jin“野蛮人”×2/“帝国”×2、kamakura 4W、swahili“部落”、venice tradition.category 枚举等，均由 writers 修完复验）。`W6-CONTENT-REVIEW.md` 记录 24/24 pass 与必改。来源为 writers 自报（每席 ≥3–9 条真实文献/一手材料），**未逐条外部核验（W7+）**。
- **体量**：80 席合计约 **2,801,209 个汉字**；W6 24 席约 **525,276 汉字**，均值约 21,887/席；**≤12k 仅 4 席**（dai-viet 8941、ayutthaya 8767、delhi 8700、maori 11034），**超 12k 20 席**（min 8700、max 32289，taiping 27399/goryeo 24441/kamakura 22035/liao-jin 27199/timurid 31191/uyghur 32289/seljuk 26453/morocco 30098/hittite 30183/swahili 13467/caral 12917/BNA 15685/kongo 13287/cahokia 16180/new-spain 30513/mexico-republic 26494/spanish-peru 26061/brazil 24587/frankish 26727/venice 28704）；已按 lead 口径记为报告项、不返工（W7+ 可只删描述文字不动字段/规则）。另：eurasia-modern 组自述其 W6 生成器对叙述字段做 ≤140 字截断、非结构数组截到 2 项（尾部带“…”），属生成时精简而非字段缺失，已在 `W6-CONTENT-REVIEW.md`/`W6-data.md` 如实记录；W7+ 可补回。总汉字 280.1 万已远超设计 150–190 万估计，后续 W7 必须控篇幅。

### B. 入口政策执行链 W6 24/24（lead 独立验收）

- 每席 ≥1 个**入口即可行且带 `execution`** 的 `policyTemplate`（不与在行 clause 同 policyRef）；lead 脚本 `temp/lead-w6/accept.mjs` 实跑：80 席文件 = 64 主名单 + 16 同批；W6 24/24 load ok（0E0W）/入口 `hasExecution`/`takePolicyProposal` adopted/推进 4 年内出现 `tickLog kind:'execution'` 中 `targetId===clauseId` 自身执行记录（每席聚合 10 条），结果均为 `delayed|fulfilled` 或 `fulfilled`（如大越 `thang_long_capital_works`、阿瑜陀耶 `corvee_river_works`、德里 `iqta_revenue_assessment`、塞尔柱 `iqta_assignment`、摩洛哥 `caravan_security_gold_mint`、赫梯 `hattusa_granary_temple_levy`、太平天国 `juntun`、高丽 `aristocracy`、镰仓 `jito`、辽金 `horse-levy`、帖木儿 `army-appanage`、回鹘 `khan-appanage`、斯瓦希里 `port_entrepot`、卡拉尔 `temple_build`、毛利 `hapu_settle`、英属北美 `jamestown`、刚果 `kingship_consolidation`、卡霍基亚 `mound_build`、新西班牙 `mission_doctrine`、墨西哥共和国 `constitution_1824`、西属秘鲁 `cuzco_settlement`、巴西 `coast_compact`、法兰克 `church_pact`、威尼斯 `trade_pact`）。
- **W3 遗留未变**：`dutch-republic`、`joseon`、`tokugawa` 可提模板仍无 execution（W4 的罗马、拜占庭已补）；W2/W3 其余入口可用 proposal 为 0；记 W7+ 补。

### C. 事件/重要节点：结构阈值 v2 + 内容驱动自动失败/崩解 v1 + AI v2 最小闭环

- 新增 `v8/src/core/rules/failure.js`；改 `rules/events.js`（阈值触发）、`rules/content.js`（`failureConditions` 读入）、`rules/engine.js`（`ending` 钩子）、`core/tick.js`（`HOOK_NAMES` 增可选 `ending`，年度四阶段后调用，`year.stages` 仍 4 项）、`rules/history.js`（`failureTriggers` 条件式呈报）、`rules/world.js`（AI v2：ending 后不再出招 + 日志/计数 + `snapshotWorld` 的 `ending` 摘要）、`rules/index.js`；`tests/w6-engine.test.mjs`（12 项）；`W6-engine.md`。
- **结构阈值（事件/节点 v2）**：事件/节点 `thresholds|register_thresholds:[{register,region?,op:'gte'|'lte'|'gt'|'lt',value,years?:N}]`；`years`=连续满足年数（sinceYear 起算、中断重置、同年不重复计时、跳年视为中断；同定义 pending 期间不评估；触发后重置）；记录在 `state.structuralThresholds`，依据进 `thresholdEvidence`/tickLog/log；满足→沿用 W5 事件窗口/节点流程。无阈值→W5 状态/tick 完全不变；未解析不触发并记 note。
- **自动失败/崩解 v1（结局 d 失败终点）**：pack `objects.failureConditions`（别名单）→ `state.failureConditions`；形状 `{id,name,kind,description,appears_if|conditions,facts?,flags?,thresholds?,yearsToTrigger|graceYears?,evidence_refs,whoBears,consequences|effects,H}`；年步 ending 阶段评估条件+阈值全满足并连续满 `yearsToTrigger` → 写 `state.ending`（`declared:true,auto:true,kind:'failure',failureKind,failureConditionId,year,triggeredYear,reason,title,summary,conditions,thresholds,evidence_refs,whoBears,unaccounted,how,outcomes,effects,errors,declaredBy:'engine-auto'`）与 `state.ended`、log `ending_auto_failure`、tickLog `{kind:'ending'}`；无定义/未解析/缺 register/非法 op → 不触发（`listFailureConditions` 给 met/缺失/当前值/持续年）；无任何条件→不触发；无定义→no-op 零变化；无分数/排名/善良分。
- **ending 后**：玩家动作走既有 `seat_ended` 守卫；`advanceYear` 仍继续；`retireSeat`/`declareEnding` → `already_ended`（不覆盖）；`planSuccession` 不再被 `seat_not_ended` 拦截；显式先声明 ending → 自动不覆盖。API：`listFailureConditions`、`checkFailureConditions`、`runEndingStage`、`evaluateThresholds`、`listThresholdStates`、`FAILURE_KINDS`（core 导出）。
- **AI v2 最小**：某步自动 ending → `processed[].autoEnded/autoEnding`、`aiLog`、`world.log{kind:'ai_auto_ending'}`、`world.counters.autoEndings`；后续步 `passReason:'seat_ended'`、`decisions=[]`，时间仍推进；`snapshotWorld` 的 `summary.ending` 可读。
- **真实数据**：真实 `objects.events` 共 **6 席**（W5 元 `event.yuan.xiangfan-grain-1271`、吴哥 `event.angkor.devaraja_levy_802`；W6 新增 辽—金 `event.liaojin.khitan-khan-907`、阿瑜陀耶 `event.ayutthaya.uthong_founds_capital_1351`、斯瓦希里 `event.sw.kilwa_rise_950`、新西班牙 `event.new-spain.tribute_assignment_1521`）；真实 `objects.nodes` **4 席、2–4 步**：太平天国 `node.taiping.yongan-1851`（3 步）、大越 `node.daiviet.thang_long_capital_1010`（3 步）、毛利 `node.maori.hapu_founding_1300`（2 步）、墨西哥共和国 `node.mexico-republic.independence_settlement_1821`（3 步）。引擎/数据/内容复核均实测：advanceYear 触发 pending/节点 open → `resolveEventWindow`/`advanceNodeStep` 走步 → effects/H/领域量 → 存读档一致；入口政策闭环保持。
- **真实 `failureConditions` 0 席、真实 `thresholds` 0 条**：自动失败/阈值语义目前**仅夹具覆盖**（12 项 W6 引擎测试）；自动发现用例已就绪（真实 pack 带 failureConditions 时断言入口 wouldTrigger=false 且推进 1–2 年不自动 ending）。**不称完整失败判定已实测**。

### D. 界面 W6：事件/节点真实交互 + 失败只读 + AI 世界本机存档

- **事件/节点真实交互**（`#w5-events`，史评·继任面板内）：待决窗口显示名称/触发-到期-剩余年/严重度/可忽略/默认演化摘要/阈值依据（有则）/选项（条件+执行者原文）/可用数；可用选项“处置此议”→`resolveEventWindow(state,{windowId,optionId})`；可忽略时“忽略（默认演化）”→`resolveEventWindow(...,{ignore:true,by})`；`ignorable:false` 不摆忽略并给真实原因；节点（pending/active）显示前兆/期限/步骤进度/当前步骤 prompt/选项/可用数，可用选项“推进此步”→`advanceNodeStep(state,{nodeId,optionId})`；结果条显示真实 status、H 后果（id+文本）、effects、领域量前后变化、tickLog 新增、errors；失败给真实 reasons/code；结果持久化、刷新恢复；无事件/节点给事实句无按钮、不造假。
- 实测：吴哥推进 1 年→处置 `levy_temple_water` → resolved、`h.1`、`OZ-05:rice_tons` 137000→137500 吨；元忽略→ignored、`h.3`、set_flag；太平天国真实节点（1 年触发 `node.node.taiping.yongan-1851.1`）3 步 five-armies→kings-shengku→levy-shengku：`OZ-01:shengku_grain` 420→520→600 石→resolved（1852、`h.1`、set_flag）；刷新恢复。
- **失败/崩解条件只读** `#w6-failures`（`listFailureConditions`）：80 席当前 0 带 → status=none 事实句、无按钮；有条件时显示 met/wouldTrigger/持续年/缺失项/thresholds/whoBears；`ending.auto` 显示自动判定（failureKind/failureConditionId）；不提供触发按钮。
- **AI 世界本机存档**：`serializeWorld`→localStorage `zhiguo.v8.w6.aiworld.v1`（晚清+3 AI 序列化 501 KB；仅本机、单条覆盖、非完整世界持久化）；保存/读取（`loadWorld`）/删除按钮与事实句；实测保存→刷新→读取 3 active→推进 1 年 pass→玩家存档串不变→删除键清除；W5 AI 断言不回归；passReason `seat_ended`/`autoEndings`/`ai_auto_ending`/`snapshot summary.ending` 已显示。
- 80 席纳入构建（56→80 多次重建；赫梯落盘后 80/80、skipped=0）；`dist/index.html` **14,618.7 KB** 单文件离线、dev.js 15,557.3 KB、styles.css 50.4 KB；smoke **340/340**（W5 事件只读升级为交互；W1–W5 不回归；W6 块 26 项；console/pageerror/warning/禁词 0）；`W6-ui.md`；截图/证据在 `temp/v8-ui-dev/`。
- 未做：节点“默认选项”按钮/自动推进、事件链/AI 事件、失败条件真实样本与 UI 触发、完整 120 席/20 世纪 UI/完整玩法/教程。

### E. 20 世纪（1914–2000）完整扩展包：**研究/规划完成，未写内容/未接入**

- `v8/docs/W6-20C-PLAN.md`（v7-hist-modes 起草 §0–§2 后因内容策略中断，lead 汇总补完 §3–§6；草稿 `temp/v7-20c/part1.md`）。
- 口径：同世界/同六环/同规则/同史评/结局 d；主盘 1900 主终年不动；1914/1945 仅包内节点；canonical 120 席/10 段/6 档/78 格/14 网络**冻结数字不改**；20c 放 `v8/src/content/extension/20c/`（独立 manifest/loader/计数），不改 canonical 120 口径。
- **20 个候选扩展席**（多洲）：1914 德意志帝国、1917 俄国、1919 魏玛、1922 意大利、1985 苏联；1933 美国、1959 古巴、1964 巴西；1911 中国、1949 中国、1978 中国、1945 日本；1919 印度、1947 印度/分治；1954 越南民主共和国；1952 埃及、1979 伊朗；1957 加纳、1960 尼日利亚、1994 南非。
- **10 个首批节点**：1914 七月危机、1917 俄国革命、1919 凡尔赛、1929–33 大萧条、1945 二战终结、1947 印巴分治、1948 世界人权宣言、1968、1973 石油危机、1989–91 苏东；后续候选（1994 南非/1997 亚洲金融危机/2000 千禧等）。敏感史实（暴力/迫害/战争）默认简略、可切具体、不设“无”；不作奖励/得分/排名；多视角、不本质化、条件性史例不强制剧本。
- **工程缺口（W7 第一件事）**：schema 的 era_band/band_id 只认 B0–B5、`entry_period` 只认 E0–E9、`validate.js` ENTRY_YEARS 只认 10 段、seat pack 校验要求 canonical SEATS、无 extension 目录/loader、UI 无 20c 入口；`centuryExtension` 目前只把终年推到 2000（且 `clock.js bandsForWorld` 未追加 extension band，需统一）。W7 需先做 schema/entry/seat 校验扩展 + manifest/loader/scan/build + engine 扩展初始化/入局/终年 + UI 入口，再写 6 席种子 + 3 节点。**W7/W8 分批，不把 W7 种子称 20c 完整；当前 20c 未实现、未可玩。**

## 2. 验收结果（lead 实跑）

| 检查 | 结果 |
|---|---|
| `npm run v8:test` | **217 / 217 通过**（目标 200+ 达成；W6 引擎 12 项 + W6 内容 11 项 + W5 不回归；0 skip） |
| 引擎侧 core*+rules+w2–w6 | 80/80（W0 22 + W1 11 + W2 9 + W3 8 + W4 9 + W5 9 + W6 12） |
| `npm run v8:lint` | exit 0；**80/80 有效、必做 79/79、W6 入口 24/24、W5 20/20、W4 16/16**；共享库 60/27；W1 13/13 区包、78 格（●60/○18）、canonical 120 席/13 操作区/54 次区域/10 入段/6 档 不回归；篇幅报告 24/24（超 12k 20 席） |
| `npm run v8:coverage` | exit 0；缺口如实列出 |
| `npm run v8:build` | exit 0，0 warnings；**80/80 席纳入**，0 跳过；dist 14,618.7 KB |
| 界面 smoke | **340 / 340**，console error 0、page error 0、warning 0、界面禁词 0 |
| lead 独立验收脚本 | 80 席文件 = 64 主名单 + 16 同批；W6 24/24 load 0E0W、入口带 execution、采纳→自身执行记录；真实事件/节点计数与 data/engine 一致；W6 汉字统计一致 |
| 旧 v5 | 53/53 通过；根 `index.html` 未变（size 804,719；sha256 前缀 `c515a8acb8a7e12b`） |
| 席位/字数 | 80 席 = 64 主名单 + 16 同批；80 席约 2,801,209 汉字（W6 24 席约 525,276） |

## 3. 如实缺口 / 不可宣称

1. **仅 80/120 席**：主名单 64/64 完成；**同批仅 16/56**，余 **40 席全为同批**（三国—新罗、琉球、准噶尔—哈萨克、丝路绿洲城邦、笈多、维查耶纳伽尔、马拉塔、迈索尔、蒲甘—贡榜、占婆、西属菲律宾、塞琉古—托勒密、穆罕默德·阿里埃及、波兰—立陶宛、哈布斯堡奥地利、米诺斯—迈锡尼、迦太基、贝宁、达荷美、索科托、卡涅姆—博尔努、普韦布洛—查科、大平原骑马文化、西北海岸、特库姆塞联盟、英属加拿大、霍普韦尔—阿德纳、奥尔梅克、特奥蒂瓦坎、后古典玛雅、查文、蒂瓦纳库—瓦里、拉普拉塔—阿根廷、马普切、耶稣会瓜拉尼、拉皮塔—新几内亚、澳大利亚殖民地、拉帕努伊、南马都尔—雅浦、萨摩亚）；同批不得当 DLC。
2. **20 世纪未写、未接入**：仅规划（20 席候选/10 节点/路线）；schema/entry/seat 校验、extension 目录/loader、UI 入口、engine 入局均未做；`centuryExtension` 仅终年 2000 钩子；20c 内容/可玩性为零。**20c 完整扩展仍是硬性目标，W7 必须开工。**
3. **多年入局年变体未做**：canonical 多入口席（如英属北美 1776/1789、辽金 1115、蒲甘—贡榜 1752、法兰克 800、巴西 1822、澳大利亚 1830、英属北美—美国 1776 等）仍只有 W6 的单一入口年；未拆变体。
4. **自动失败/崩解与结构阈值仅夹具验证**：真实 `failureConditions` 0 席、真实 `thresholds` 0 条；阈值只支持领域量（不含 flow/关系份额直接阈值，多区省略 region 按任一满足不顺加总）；同年多定义只触发键序第一条；`onTrigger` 仅保留不执行；不写成功条件/校准/反事实；不称完整失败判定已实测。
5. **共享库仍 60/27（非全量）**：W6 未扩；20c 词表/思潮语法缺；pack 本地 traditions 与库无交集（W7 可挂接）；政策/知识/事件/行动者/H 全量未做。
6. **AI 世界仅试运行 v1+**：不能 120 席全 AI/网络迁移/他席迁移/外交战争贸易；AI v2 仅“自动 ending 后不出招 + 日志/计数/快照”；无校准/平衡；AI 启发式 `w4-ai-1`；世界本机存档仅单条非完整持久化；W3 joseon/dutch/tokugawa 可提模板无自身 execution。
7. **事件/节点仅 v1/v2 框架**：真实 events 6 席、真实 nodes 4 席；无事件链/跨政体事件/结构阈值真实样本/完整事件库；UI 不提供节点“默认选项”按钮/自动推进/AI 事件；失败条件 UI 仅只读（0 真实样本）。
8. **界面仍非完整玩法**：无教程/引导/完整流程实测；无多年入口选择；无 20c；继任世界迁移仅元数据；自动失败只读；无完整 QA。
9. **内容质量/篇幅**：W6 24 席仅 4 席 ≤12k 汉字（20 席超，最大 32,289）；80 席 280.1 万汉字远超设计 150–190 万估计；W4–W6 多席仍超建议篇幅；eurasia-modern 组 W6 生成器对叙述字段做 ≤140 字截断/数组截到 2 项（W7+ 可补回）；来源为 writers 自报、**未逐条外部核验**；估算/模拟数值待校准；人物细节留 W7+；单入口年。
10. **覆盖配额**：4 个审核大区席位占比 <10%（东南亚、南亚、中亚—内亚、大洋洲—太平洋）仍待修复；OZ-02/OZ-06 非国家类席、AI 实体 lite、非欧内部动力字段等旧缺口待 W7/QA。
11. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W7/W8 QA；设计稿评分不是规则/实测验证。**W6 不是完整游戏/交付/原型**。

## 4. 下一批（W7+）

- **W7（重点）**：① 20 世纪扩展**开工**：先做 schema/entry/seat 校验扩展 + `extension/20c/` manifest/loader/scan/build + engine 扩展初始化（20c 席 `centuryExtension:true`、terminal 2000、entryPeriod X…、主盘仍 1900）+ UI 20c 入口；写 **6 席种子**（德意志帝国 1914、日本 1945、美国 1933、中国 1949、印度/分治 1947、加纳 1957）+ **3 节点**（1914 七月、1945 终战、1947 分治）+ 可选事件；每席入口可提带 execution 政策闭环；时点/反错置/多视角/来源≥3 复核；敏感红线（默认简略/可切具体/不设无、不奖惩苦难、不设总分）；② 余 40 同批席分批（W7 可先 20 席→100/120，W8 余 20→120）；③ 补 joseon/dutch/tokugawa execution；④ 控制篇幅（只删描述不动字段）；⑤ 20c 词表/思潮语法、共享库全量扩展与挂接排 W8；⑥ 多年入口变体、失败/阈值真实内容样本、AI 世界扩展、完整玩法/教程/性能/QA 排 W8。
- **W8**：余席与 20c 完整化（14 席 + 7 节点 + 词表/思潮/formation）、多年入口变体、共享库全量、失败/阈值真实内容、AI/网络/继任、完整 UI/玩法/教程、来源外部核验与史学审校、覆盖配额、性能/存档压力、5 人实测、完整 QA；之后才可谈“完整游戏交付”。**绝不退回 C′五文明/切片/原型；不设固定思潮家族/通用量表/善良分/统一胜利。**
