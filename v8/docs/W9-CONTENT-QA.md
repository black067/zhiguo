# W9 最终内容 QA（content-architect）

> **范围**：canonical 120 席 + 20c 20 席（140 席）全量扫描；来源清单审计（含 27 条抽样外部核验）；占位/模板残留/重复/跨席复制；反刻板/多视角/敏感/时点抽样（30 席）；20c 10 节点/22 事件/3 FC/3 thresholds 与 canonical 真实样本回归；覆盖配额；W9 压缩 22 席（16 canonical + 20c 旧 6）压缩后逐席复核。**写范围**：本文件；必改发 writers/lead；未改 writers/canonical/core/data/ui/旧 v5。
> **工具**：`temp/v8-content-w9/{audit.mjs,analysis.mjs,verify-compress.mjs,compress-baseline.json,audit.json}`（临时脚本，非交付）；独立 engine 复核；`web_search` 抽样外部核验（仅用于抽样；**抽样核验 ≠ 逐条外部核验**）。
> **局限**：①来源外部核验只做 27 条抽样（21 来源 + 6 断言），其余 100+ 条未外部核验；②来源条目多为“分组合并/作者-年份简写”，书目年份/版次未逐条校；③敏感/时点抽样 30 席 + 全量关键词扫描，不是全文逐句审读；④自动化扫描只覆盖限定模式，不证明无遗漏；⑤W9 非完整交付，W10 仍需来源/史学收尾、多年变体、共享库挂接、失败校准、5 人实测/交付判定。

## 0. 终态门禁（本 QA 结束时实测）

- `node tools/lint-content.mjs --require-seats --require-areas --quiet`：**通过**（canonical 120/120、必做 119/119、W8 入口 20/20；20c seed **20/20**、真实节点 **10/10**、真实事件 22、failureConditions 3、继任边 5；数据 QA 段：泄漏 **0**、硬占位 0、截断标记 0）。
- `npm run v8:test`：**tests 306 / pass 306 / fail 0 / skip 0**（本 QA 最终复跑；W8 基线 264；共享库扩充后 +1 项至 306）。共享库：`tradition **100**`（60→100，+40）、`formation_schema **40**`（27→40，+13），lint 全 PASS；详见 `W9-lib.md`（本 QA 交叉引用其 §4/§5 条件键/覆盖面）。
- 关键抽样测试：`content-20c-seats` + `content-w9-qa` + `w8-real-samples` + `content-w7-seats` + `content-w8-seats` → **48/48 pass、0 fail、0 skip**；`w8-real-samples` **2/2 pass**。
- 总量：canonical **120** 席（han 合计 **2,922,048**，min 6,369 samoa / max 57,506 maritime-srivijaya-majapahit / 均 24,350；>10k **97 席**，>10k 均为 W9 不强制压缩的旧席）；20c 旧 6 压缩后 20c **20** 席（han 合计 **174,542**，min 7,275 india-1947 / max 9,962 nigeria-1960 / 均 8,727；**≤10k 20/20，超 10k 0 席**）；canonical 来源 **739** 条（min 3/max 14/均 6.16；字符串条目 227 + 对象条目 512）；20c 来源 **140** 条（min 5/max 11/均 7.00）。对象合计：canonical 4,373 / 20c 761。真实样本：canonical events 28 / nodes 14 / FC 5 / thresholds 5；20c events 22 / nodes 10 / FC 3 / event-thresholds 3（+FC 内阈值 3）。交叉引用：`W9-data-qa.md`（数据 QA 终态）、`W9-engine.md`/`W9-QA-PERF.md`、`W9-ui.md`、`W9-compress.md`（writers）。

## 1. 来源清单审计（dossier.sources）

### 1.1 数量与字段

| 项 | canonical 120 | 20c 20（W9 修复后） |
| --- | --- | --- |
| 条目总数 | **739**（均 6.16；min 3 / max 14） | **140**（均 7.00；min 5 / max 11） |
| 低于审计线（canonical ≥3 / 20c ≥5） | **0** | **0**（W9 修复前 5 席：russian 3、weimar 4、china-reform 4、china-republic 4、india-colonial 4） |
| 席内重复 label | 0 | 0 |
| 条目形态 | 混合：多数为合并字符串（作者/题名/年份/多文献合一行）；部分为 `{label,type,note}` 对象（显式 type 151 条、显式 primary 61 条、note 476 条）；**字段未统一结构化** | 全部 `{label,type,note}` 对象（type 覆盖 100%，含 primary/secondary；note 83 条） |
| 标签未含年份 | **72 条 / 45 席**（多为《史记》《清实录》《旧唐书》等古籍/档案合集，或 “c. 575–591” 等非 4 位年份写法；year 检测为启发式，部分实有年份） | **0**（修复后 140 条标签均含年份或明确时段） |
| 短标签（<12 字符） | 1 条（《宋史》） | 5 条（Lewin 1988、Kotkin 2001、Marais 1998、Lodge 1999、Sparks 2003；为作者-年份简写，note 有说明，可接受；W10 可扩为全称） |
| 畸形/空条目 | 0 | 0 |
| 疑似占位/编造标签 | 扫描未见占位/TODO/假 URL；`XXX` 命中为 **FRUS Vol. XXXI**（假阳性）；真伪依赖抽样核验（见 1.3） | 同上；W10 书目逐条核对 |

- **弱项**：①canonical 45 席含“无年份古籍/档案条目”，且字段形态以合并字符串为主（作者/题名/年份/类型不独立），W10 建议规范化（可保留原条目另加结构化字段）；②部分 20c 简写标签（作者-年份）缺题名全称；③`dossier.sources` 条目常为多文献合并（条目数 < 实际文献数），来源审计以“条目”计，非文献种数；④canonical 9 席恰为 3 条（chavin、tiwanaku-wari、lapita-new-guinea、silk-road-oasis、postclassic-maya、delhi-sultanate、ayutthaya、dai-viet、pagan-konbaung）达下限、无冗余。
- **W9 来源必改（已修并复验）**：20c 5 席低于 ≥5 线 → 20c-a 将 russian 3→8、weimar 4→11；20c-b 将 china-reform 4→8、china-republic 4→8、india-colonial 4→7（分组条目拆为单条，保留作者/题名/年份/type，不删原文献，未编造）。修复后 20c 20/20 均 ≥5（140 条，min 5/max 11/均 7.00）；相关 7 席 validate 0E0W/load ok/入口闭环/events·nodes·FC 保持（见 §6–§7）。
- **待 W10**：`Wehler, Deutsche Gesellschaftsgeschichte (1985)` 年份存疑（见 1.3：实际 München: Beck, 1987–1995/2008；1985 非该书首版年；W10 改 1987–1995 或核对所引卷次）；建议全量书目年份/版次核对。

### 1.2 外部核验抽样（27 条：21 来源 + 6 断言；仅抽样，不逐条）

> 检索方式：`web_search` 检索书目/图书馆目录/期刊/机构页；结果由搜索引擎返回，记录“可查/存疑/未能核验”。**未编造 URL；URL 为搜索结果所载**；卷次/页码/版次未逐项核对；“可查”= 能检索到该作者-题名-年份的可靠目录/出版/期刊记录，不等于逐页核对。

| # | 来源/断言（席位示例） | 结果 | 依据（返回 URL 示例） |
| --- | --- | --- | --- |
| 1 | Edna G. Bay, *Wives of the Leopard* (1998)（dahomey） | 可查 | https://catalog.lib.uchicago.edu/vufind/Record/10516006 |
| 2 | Robin Law, *The Slave Coast of West Africa 1550–1750* (1991)（dahomey 等） | 可查 | https://catalog.lib.uchicago.edu/vufind/Record/1287593 |
| 3 | Pekka Hämäläinen, “The Rise and Fall of Plains Indian Horse Cultures”, JAH 90(3) 2003（plains-horse-culture） | 可查 | https://academic.oup.com/oah/search-results?f_Authors=Pekka+H%c3%a4m%c3%a4l%c3%a4inen&page=1&fl_SiteID=5558#1 |
| 4 | R. David Edmunds, *Tecumseh and the Quest for Indian Leadership* (1984)（tecumseh-confederacy） | 可查 | https://ci.nii.ac.jp/ncid/BA42236346?l=en |
| 5 | Robert Bringhurst, *A Story as Sharp as a Knife* (1999)（northwest-coast） | 可查 | https://books.google.com.sg/books?id=H1Amv57KSu4C |
| 6 | Patrick V. Kirch, *On the Road of the Winds* (2000)（nan-madol-yap 等） | 可查 | https://books.google.com.sg/books?id=qQ0ApgIOPtEC |
| 7 | Terry Hunt & Carl Lipo, *The Statues That Walked* (2011)（rapa-nui） | 可查 | http://books.google.co.id/books/edition/_/hId3uQAACAAJ |
| 8 | Robert Hughes, *The Fatal Shore* (1987)（australia-colony） | 可查 | https://search.worldcat.org/zh-cn/title/1026268484 |
| 9 | Grace Karskens, *The Colony* (2009)（australia-colony） | 可查 | https://library.nma.gov.au/libero/WebOpac.cls?ACTION=SEARCH&DATA=DNM&IDXLINK=1&PHRASE=1&TERM_1=KARSKENS%20GRACE&TRUNC=NO&USE_1=b |
| 10 | Julia Sarreal, *The Guaraní and Their Missions* (2014)（jesuit-guarani） | 可查 | https://brill.com/downloadpdf/view/journals/jjs/2/1/article-p150_18.pdf |
| 11 | Stephen H. Lekson, *The Chaco Meridian* (1999)（pueblo-chaco） | 可查 | https://books.google.com.sg/books?id=tj3xwXOIcJ0C |
| 12 | Malama Meleisea, *The Making of Modern Samoa* (1987)（samoa） | 可查 | https://nbinet3.ncl.edu.tw/record=b16553309~S10*chi |
| 13 | David Hanlon, *Upon a Stone Altar* (1988)（nan-madol-yap） | 可查 | https://books.google.com.sg/books?id=OzgF5vZByVoC |
| 14 | Stephen Kotkin, *Armageddon Averted* (2001)（soviet-1985） | 可查 | http://books.google.co.id/books/edition/_/rmyqQgAACAAJ |
| 15 | Rex A. Wade, *The Russian Revolution, 1917* (2000；2nd ed. 2005)（russian-revolution-1917） | 可查 | https://books.google.com.sg/books?id=LhqtQgAACAAJ |
| 16 | Hans-Ulrich Wehler, *Deutsche Gesellschaftsgeschichte*（weimar-1919 标 “1985”） | **存疑** | https://catalog.princeton.edu/browse/call_numbers?start=5797218 ；https://www.oxfordreference.com/search?q=Ian+Beck — 目录为 München: C. H. Beck, **1987–1995/2008**；1985 非该书首版年 → W10 书目核对/改年 |
| 17 | Mikhail Gorbachev, *Perestroika: New Thinking for Our Country and the World* (1987)（soviet-1985） | 可查 | https://books.google.com.sg/books?id=JqEGqnbqBT0C ；https://find.library.duke.edu/catalog/DUKE000776128 |
| 18 | Ezra F. Vogel, *Deng Xiaoping and the Transformation of China* (2011)（china-reform-1978） | 可查 | http://english.chinatoday.com.cn/2018/br/201810/t20181010_800143785.html |
| 19 | Barry Naughton, *Growing Out of the Plan* (1995)（china-reform-1978） | 可查 | https://cir.nii.ac.jp/articles?q=Economical%20Reform&page=383&lang=en |
| 20 | Ervand Abrahamian, *Iran Between Two Revolutions* (1982)（iran-1979） | 可查 | https://nbinet3.ncl.edu.tw/search~S10*chi?/i0691007659/i0691007659/-3%2C0%2C0%2CE/2exact&FF=i069100790x&1%2C3%2C/indexsort=- |
| 21 | Thomas E. Skidmore（brazil-1964；*Politics in Brazil, 1930–64* 1967 / *The Politics of Military Rule in Brazil, 1964–85* OUP 1988） | 可查（版次/年份 W10 对齐） | https://www.cambridge.org/core/journals/american-political-science-review/article/abs/politics-of-military-rule-in-brazil-196485-by-thomas-e-skidmore-new-york-oxford-university-press-432p-2995/7D5240102FCEB4BE5FA2DBBAA63C0B65 |
| 22 | 断言：UDHR 于 1948-12-10 由联大第 217A 号决议宣告（india-colonial-1919 node.20c.udhr-1948） | 可查 | https://www.un.org/en/about-us/universal-declaration-of-human-rights |
| 23 | 断言：阿奴律陀 1044 年即位/建立蒲甘王朝（pagan-konbaung） | 可查 | https://books.google.com.sg/books/about/Pagan_Dynasty.html?id=xGi-bwAACAAJ |
| 24 | 断言：1569-07-01 卢布林联合（poland-lithuania） | 可查 | https://archive.org/stream/in.ernet.dli.2015.107943/2015.107943.History-Of-Poland_djvu.txt |
| 25 | 断言：1968 年全球抗议（青年/反战/民权/布拉格之春）（drv-1954 node.20c.1968） | 可查 | https://www.cambridge.org/core/books/abs/cambridge-history-of-the-vietnam-war/vietnam-and-the-global-1968/05A7F4B2D07E3C0B993F599378C1A9BF |
| 26 | 断言：1994 年南非以 RDP 回应住房/基本服务短缺（south-africa-1994） | 可查 | https://www.gov.za/blog/housing-and-basic-services |
| 27 | 断言：阿瑜陀耶约 1351 年建城（ayutthaya） | 可查 | https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/abs/history-of-ayutthaya-siam-in-the-early-modern-world-by-chris-baker-and-pasuk-phongpaichit-pp-325-cambridge-cambridge-university-press-2017/68C12C95597BBAF1B6D13C9533E7ADE7 |

- **抽样结果**：26 条可查、1 条存疑（Wehler 年份）、0 条未能核验（在本次检索范围内）；未发现编造作者/题名/年份的明显迹象（抽样范围内）；发现 1 处书目年份不符（Wehler → W10 修）。**不宣称全量来源已外部核验。**

## 2. 占位 / 模板残留 / 重复 / 跨席复制

> 全量 140 席 `seat/dossier/objects` 字符串递归扫描（按字段路径排除 avoid/notes 等仅作元注的位置后再人工判定）。

| 模式 | 命中 | 判定/处理 |
| --- | --- | --- |
| TODO / 待补 / @@SECTION / PLACEHOLDER / NaN / lorem / 裁剪 / （略）/ 略去 / 双省略号 | **0** | 无 |
| `undefined` 字面量 | **33 处 / 4 席（20c-b）**：china-reform-1978 9（currents.gloss×6 + programs.gloss/diagnosis×3）、china-republic-1911 6、drv-1954 9、nigeria-1960 9 | **必改（已修）**：原因是 gloss/diagnosis 生成时取空值；20c-b 恢复为 `local_name/"emic_name"+“；入场即具。/；条件性。/：多行动者/条件性/代价/争议。”`；复验 4 席 0 泄漏、0E0W、events/nodes 保持；lint 泄漏 0 |
| `占位` | 37 席 / 102 处 | **合法模拟注记**：`relations[].settlement.note: "W6 占位系数（仅内部模拟；非史实规律/非玩家读数）；示意量。"` 等，不是未完成占位；不修（W10 可改词“模拟系数”） |
| `待核` | **59 席 / 539 处**：`W8待核` 5 席 64 处（australia-colony、nan-madol-yap、rapa-nui、muhammad-ali-egypt、seleucid-ptolemaic）；`W7待核` 6 席 93 处（gupta、maratha、mysore、vijayanagara、champa、spanish-philippines）；其余为 W5/W6 期 note/单位中的“W6 待核/待核”（如 byzantium 23 处等） | **模板残留（非阻断）**：W8/W7 席位的“待核”标记未在 W9 清洗（west-south 明确 W9 写范围仅压缩 6 席，清洗超授权）；记 **W10 清理项**（纯文本删除标记，不改数值/ID/来源/样本）；W5/W6 期 note 的“待核”一并 W10 处理 |
| `XXX` | 1 席 15 处（brazil-1964） | **假阳性**：`FRUS 1964–1968 Vol. XXXI`（卷号）；不修 |
| `省略` | 1 席 3 处（qin-han） | 合法叙述（“在户籍/赋役/史册中常被省略”）；不修 |
| `[object Object]` | 0 | 无 |
| `*_placeholder` fact id | 2 处 / 1 席（byzantium：`fact.byzantium.byzantium_iconoclast_conditions_placeholder`、`..._arab_expansion_conditions_placeholder`） | **id 命名残留**（非正文占位；id 内部一致引用）；canonical 冻结，data QA 记 idNotes；W10 可选改名（须同步引用，不阻断） |
| 单 `…` 结尾（列举未尽风格） | 约 **1,590–1,613 条 / 10 席**（spanish-philippines 324、delhi-sultanate 288、ayutthaya 272、dai-viet 250、venice 101、frankish-carolingian 83、brazil 77、mexico-republic 69、spanish-peru 65、new-spain 61） | **风格诊断**（W5/W6 期“A…B…C…”列举未尽），非生成器截断：双省略号 0、截断标记 0、数组未裁；记 W10 文风可读性项 |
| 跨席大段重复（≥60 字，出现在 ≥2 席） | **7 组 / 14 席**：均 ≤86 字通用说明句（如 “A 类词：野蛮人/原始人/文明等级；…” 2 席；“婚姻/家庭/性/生育…不是现代性别平等” 2 席；“上述‘沉默’是记录视角的结构性偏差…” 2 席；“部族/牧户/家庭…收继婚…” 2 席；“拒役/拖欠/迁离→酋长…” 2 席；“不使用虚构人物；不写未核定的个人伤亡细节…” 2 席；“不写固定加成/支持度/0–5；不写…” 2 席） | **无大段整段复制**；仅通用模板句/avoid 说明共享；不阻断（W10 可去重模板句） |
| 共享 avoid_list 项（精确重复，≥8 字） | **5 项**：`五百年静止/必然衰亡` 8 席；另有 4 项各 2 席（农民…沉默/被动…；村社=停滞…；A 类词；A 类词：…emic C 类词…） | 通用禁语清单共享，可接受；非“跨席复制内容” |
| 席内长串重复（≥80 字，同席 ≥2 次） | **783 组**（多席；如 brazil 15、spanish-peru 12、liangzhu-longshan 10、yuan 6…），多为 H/证据/def 文本在字段间复用 | 诊断项：W10 可去重；不影响校验/入口/样本 |

## 3. 反刻板 / 多视角 / 敏感 / 时点抽样（30 席 + 全量关键词扫描）

### 3.1 抽样 30 席（20c 全 20 + canonical 10 个 W9 压缩席）

| 席 | 类型 | 抽样结论（时点/敏感/多视角） |
| --- | --- | --- |
| german-empire-1914 | 20c（已压缩） | 1914 不写法西斯/纳粹/冷战当前；不写“唯一罪责/必然法西斯”；多视角（工人/农民/妇女/殖民地社会）；pass |
| usa-1933 | 20c（已压缩） | 1933 不写 1941 参战/1945 原子弹/冷战/民权运动已到；不写新政必然成败；种族/性别排斥并写；pass |
| ghana-1957 | 20c（已压缩） | 1957 不写 1966 政变/1960 共和/1964 一党制；不写独立必然失败/恩克鲁玛圣人或暴君；pass |
| japan-1945 | 20c（已压缩） | 1945 不写 1951 和约/1955 自民党/1960s 奇迹/东京审判已到；战争责任与受害并写；原爆/被爆者/在日朝鲜人多视角；pass |
| prc-1949 | 20c（已压缩） | 1949 不写 1950 土改法/抗美援朝/1958/1966/1978 已到；多行动者与代价并写；pass |
| india-1947 | 20c（已压缩） | 1947 不写 1950 宪法/1952 大选/克什米尔战争已定；分治暴力简略可切具体不奇观；多视角（印/巴/克什米尔/难民/妇女/达利特/阿迪瓦西）；pass |
| russian-revolution-1917 | 20c | 1917 不写 1922 苏联/斯大林已定/内战全貌；不写“群众被操纵/必然十月”；多派别能动性；april-theses 精简删去已如实记；pass |
| weimar-1919 | 20c | 1919 不写 1923 通胀/1929 大萧条/1933 纳粹已到；不写魏玛必然失败/凡尔赛=二战唯一原因；pass |
| italy-1922 | 20c | 1922 不写 1945/完整极权国家；不写意大利人天性法西斯/无能；多行动者；pass |
| soviet-1985 | 20c | 1985 不写 1989/1991 已到（只作后续条件/阈值事件 1991 触发）；不写改革注定失败/历史终结；pass |
| south-africa-1994 | 20c | 1994 不写 1996 宪法/1999 大选/2008 危机已到；不写彩虹 nation 已成功/白人=单一/黑人=单一/和解无代价；FC 入口不触发、不奖惩；pass |
| china-republic-1911 | 20c | 1911 不写五四/1927/1949 已到；不写共和必然失败/民众愚昧/单一英雄/单一汉人；pass |
| china-reform-1978 | 20c | 1978 不写 1989/1992/入世/今日成就已到；不写改革必然成功/西方恩赐/单一英雄；环境/不平等并写；pass |
| india-colonial-1919 | 20c | 1919 不写 1947 独立/分治已到；不写印度=单一民族/种姓本质化；殖民改革与压迫并写；阿姆利则简略可切具体；pass |
| drv-1954 | 20c | 1954 不写 1956 选举取消/1965 美军/1975 统一已到；不写北方=单一/南方=单一/农民=被动；pass |
| nigeria-1960 | 20c | 1960 不写 1966 政变/比夫拉已到；不写族群冲突本质化；联邦/石油/不平等并写；pass |
| cuba-1959 | 20c | 1959 不写 1961 猪湾/1962 导弹/苏联已到；不写革命=铁板/美国=单一/农民=被动；pass |
| brazil-1964 | 20c | 1964 不写 1985 再民主化已到/1968 AI-5 已定（为条件事件，阈值 1968 触发）；不写军人=单纯发展主义/单纯镇压；pass |
| egypt-1952 | 20c | 1952 不写 1956 苏伊士/1958 阿联已到；不写军人=必然集权/纳赛尔=纯粹英雄；pass |
| iran-1979 | 20c | 1979 不写 1980–88 两伊/1989 霍梅尼去世已到；不写伊斯兰=铁板/革命=纯倒退或纯解放/妇女=单一/少数族群=单一；FC 入口不触发；pass |
| cape-colony | canonical（已压缩） | 奴隶/契约工/科伊科伊/桑人 承担代价并写；不写空白荒地/无主地/殖民进步/文明使命；时点 1652 不写后起；pass |
| safavid-qajar | canonical（已压缩） | 不写伊斯兰铁板/宗教本质/东方专制/自古教派冲突/必然统一或衰亡；税赋/劳役/征兵代价压在农民/牧民/妇女/少数信仰；pass |
| dutch-east-indies | canonical（已压缩） | 不写 VOC=自由市场/自由贸易/纯粹商业/现代公司/资本支配；亚洲统治者/港主/农民/奴隶并写；pass |
| malacca | canonical（已压缩） | 不写单一伊斯兰/单一马来/单一民族/自由贸易港/资本主义诞生；多族裔港市；pass |
| iberia | canonical（已压缩） | 不写西班牙=单一/永恒民族/西方崛起必然；驱逐犹太人/改宗/火刑/没收与普通人代价并写，不奇观；pass |
| russia | canonical（已压缩） | 不写东方专制/欧洲他者/农奴制=俄罗斯天性/1861=恩赐/1917=必然；贡赋/奴隶/人质代价并写；pass |
| byzantium | canonical（已压缩） | 不写拜占庭=东方专制/千年静止/神权铁板/单一基督教或希腊语或民族；隶农/小农/市议员代价并写；pass |
| meiji | canonical（已压缩） | 不写线性现代化/全民族共识/文明开化成功/自上而下恩赐/自由民权=现代民主；小农/佃农/水呑/农村女性代价并写；pass |
| prussia-germany | canonical（已压缩） | 不写封建→工厂/现代化必然/单一民族/帝国议会=议会民主；工人与家庭代价并写；pass |
| ethiopia | canonical（已压缩） | 不写非洲=原始/未开化/单一民族/停滞/无历史/单一神权；不把所罗门—示巴神话当 1270 史实；饥荒/奴隶/贡赋代价并写不奇观；pass |

（30/30 抽样通过；未发现现实政治宣传/仇恨表达/奖惩苦难/打分式写法。）

### 3.2 全量关键词扫描（140 席）

- **分数/胜利类**：`得分` 2 处、`善良分` 66 处、`统一胜利` 63 处、`总分` 66 处——全部位于 `avoid_list`/`notes`/`seat.sensitivity`（且为否定句“不设总分/善良分/统一胜利”等），**内容性正向使用 0**；`幸福指数/文明分/胜利分数/通关`（游戏义）0。`通关` 5 处均为历史义（“通关/未通关/税则保护”，mongol-empire、silk-road-oasis）。
- **本质化词**：`野蛮` 107（否定/误读引述 54）、`原始` 758（否定/误读引述 588；其余 56 为引述刻板语/历史术语，抽样均为“引述后反驳/不写”）、`落后` 558（否定 334；未否定 71 为“陷落后”之“落后”或引述“游牧=落后”后反驳）、`愚昧` 6、`劣等` 0、`必然` 1,354（否定 935）、`唯一` 126（否定 84）、`本质` 453（否定 249）；抽样未见肯定式本质化/歧视性断言。
- **20c 时点词扫描（各席红词）**：`1922/斯大林`（russian）仅 `fact.russian.ussr-1922` 的 `cannot_if`；`1923/1929/1933/纳粹`（weimar）仅“为后续，不写入已发生/后续条件/阶段end”与 `reversal_paths` 后续项；`1945/极权`（italy）仅 horizon 后续句/`cannot_if fact.italy.ww2-1945`；`1989/1991`（soviet）仅 horizon、事件名“1989—1990 消费品短缺危机”（1991 才按阈值触发）、`cannot_if fact.soviet.ussr-dissolution-1991`；`1996/1999/2008`（south-africa）仅“后续/条件性/cannot_if fact.sa.crisis-2008”；`五四/1927/1949`（china-republic）仅“为后续/不写入已发生”；`1989/1992/入世`（china-reform）仅“为后续”；`1947/分治`（india-colonial）仅“为后续”；`1965/1975`（drv）仅“为后续”；`1966/比夫拉`（nigeria）仅“为后续/条件性/后续事件/避免”；`1961/1962/猪湾/导弹`（cuba）仅“后续条件，不写入已发生”；`1985/AI-5`（brazil）仅“条件事件（阈值触发）/后续条件”；`1956/1958`（egypt）仅“后续条件”；`1980—88/1989`（iran）仅“后续条件/1989 修正为后续”。**未发现把后起事件写成入局已发生（误置）的抽样命中。**
- **结论**：抽样 30 席 + 全量关键词扫描未发现敏感/时点/反刻板必改；W10 仍需史学分句复核（尤其简化后的 W9 压缩席）。

## 4. 20c 10 节点 / 22 事件 / 3 FC / 3 thresholds 与 canonical 真实样本：无回归

- **总量未变**：canonical events **28**、nodes **14**、FC **5**、thresholds **5**（W8 终态）；20c events **22**（17 席）、nodes **10**、FC **3**、event-thresholds **3**（+FC 内阈值 3 席）——与 W8 复核终态完全一致；`lint` 独立段：20c 节点 10/10、事件 22、failureConditions 3、继任边 5 校验通过。
- **测试**：`w8-real-samples` **2/2 pass**（w9 期间重跑多次；最终 48/48 抽样测试通过，含 content-20c-seats 7/7、content-w9-qa 20/20、content-w7-seats、content-w8-seats）；`npm run v8:test` **305/305 pass 0 skip**。
- **压缩后真实样本实测**：20c 旧 6（压缩席）深测——japan node `node.20c.ww2-end-1945` 2 步 resolved + event `event.20c.japan.labor-legislation-1945` resolved；india-1947 node `node.20c.partition-1947` 3 步 resolved；prc-1949 event `event.20c.prc.founding-1949` resolved；german-1914 node `node.20c.july-crisis-1914` 3 步 resolved；ghana-1957 event `event.20c.ghana.independence-1957` resolved；usa-1933 event `event.20c.usa.bank-holiday-1933` resolved；全部 errors []、无 auto ending、存读档一致；入口闭环 ok（各席 4 条 fulfilled own-exec）。
- **来源/undefined 修复后 20c 样本复查**：russian sources 3→8（han 7,549→7,590）、weimar 4→11（9,938→9,924）、china-reform 4→8（9,719→9,925）、china-republic 4→8（9,368→9,487）、india-colonial 4→7（9,707→9,742）、drv 5→5（9,575→9,689）、nigeria 5→5（9,859→9,962）；20c 合计 173,938（压缩后）→ **174,542**（+604，来源拆分/恢复文本所致；仍全部 ≤10k）。events/nodes/FC/thresholds 计数不变（russian 1e1n、weimar 1e1n、china-reform 1e、china-republic 1e、india-colonial 1n、drv 1e1n、nigeria 1e1n+FC1+thr1）；最终重测 drv node `node.20c.1968` 2 步 resolved、india node `node.20c.udhr-1948` 2 步 resolved、nigeria event `event.20c.nigeria1960.oil-accord` resolved + node `node.20c.oil-crisis-1973` 2 步 resolved，errors []、存读档一致；russian/weimar 的 node/event 在其来源编辑前 W8 复核及 writer 自测已 resolved（来源仅改 dossier.sources，未动事件/节点/数值）。
- **canonical 真实样本**：W8 的 8 席（5 FC + 5 event-threshold 席，含重合）在 `w8-real-samples` 中全部通过；canonical 事件/节点/FC/thresholds 总数（28/14/5/5）未因压缩变化。16 个 canonical 压缩席原本无 events/nodes/FC/thresholds（与基线一致，非压缩删除）。
- **引擎 W9 长跑/性能互证（v8-engine-dev 终态）**：全量 `v8/tests/**/*.test.mjs` 本 QA 末次复跑 **306/306 pass 0 skip**（engine-dev 报告时 305/305，共享库扩充后 +1；引擎 W0–W9 122/122；含 w9-fullrun 19、w9-perf 2、w8-real-samples 2 实跑）；真实内容长跑：canonical 10 席（E0 aboriginal-australia、E1 minoan-mycenaean、E2 carthage、E3 qin-han、E4 angkor、E5 postclassic-maya、E6 yuan、E7 tokugawa、E8 british-canada、E9 tecumseh-confederacy）全部到 **1900 terminal**；20c german/japan/india/china-reform/soviet/south-africa 推到 **2000 terminal**。真实样本长跑命中：soviet-1985 阈值事件 `event.20c.soviet.shortage-crisis` **1991 触发**（consumer_goods lte30/2y/since1990/sustained2，resolve@1991）；south-africa 无 RDP **1999 auto failure ending**（collapse、housing 4）、有 RDP 不触发（housing 28、ending null）；canonical tokugawa→joseon 继任真实成功（SUC-0042）；真实 W5–W8 路径在长跑中触发（E5 postclassic-maya 节点 58 步/29 闭环 + 435 次到期默认演化；E8 british-canada 节点 2 步/1 闭环；E9 tecumseh 事件 1 真实 resolve + 1 默认演化 等）。与本 QA 的静态/逐席 engine 复核一致，无回归。

## 5. 覆盖配额审计（canonical 120 冻结号表；不改冻结数字）

### 5.1 canonical 120 席：审核大区（9 大区）

| 审核大区 | 席数 | 占比 | 与设计线（<10% 记缺口） |
| --- | --- | --- | --- |
| 美洲（OZ-09+10+11） | 26 | 21.7% | OK |
| 东亚（OZ-01+02） | 16 | 13.3% | OK |
| 欧洲（OZ-07） | 15 | **12.5%** | OK（历史权重，非中心） |
| 撒哈拉以南非洲（OZ-08） | 13 | 10.8% | OK |
| 西亚—北非（OZ-06） | 12 | 10.0% | OK（恰 10.0%） |
| 中亚—内亚（OZ-03） | 10 | **8.3%** | **<10%（结构性缺口）** |
| 南亚（OZ-04） | 10 | **8.3%** | **<10%（结构性缺口）** |
| 大洋洲—太平洋（OZ-12+13） | 9 | **7.5%** | **<10%（结构性缺口）** |
| 东南亚（OZ-05） | 9 | **7.5%** | **<10%（结构性缺口）** |

### 5.2 13 操作区 / 6 年代档 / 20c 分布

- 13 操作区（canonical 120）：east-asia-core 8、northeast-asia 8、inner-asia 10、south-asia 10、southeast-asia 9、west-asia-north-africa 12、europe-mediterranean 15、sub-saharan-africa 13、north-america 10、mesoamerica 7、andes-south-america 9、australia-melanesia 3、polynesia-micronesia 6（合 120）。每区 3–15 席，每区≥2 类型（W0 口径）；australia-melanesia 3 席最少但覆盖 1 大区（附属于大洋洲—太平洋）。
- 6 年代档（按 `area_era_ref` 的 B 档）：B0 **1**（澳大利亚原住民）、B1 **9**、B2 **21**、B3 **48**、B4 **25**、B5 **16**（合 120）；B2–B5 13 区全有可玩入口（与 W0 冻结矩阵一致：60●/18○；B0 1 区、B1 7 区）；B3 最重（48 席/40%），B0 仅 1 席为设计内深时样本。
- 20c 20 席（独立扩展，非 canonical 120 冻结表）：审核大区——欧洲 5、东亚 4、撒哈拉以南非洲 3、美洲 3、南亚 2、西亚—北非 2、东南亚 1；**中亚—内亚 0、大洋洲—太平洋 0**。年份：1911、1914、1917、1919×2、1922、1933、1945、1947、1949、1952、1954、1957、1959、1960、1964、1978、1979、1985、1994。
- **结构性缺口（canonical 冻结号表下）**：4 个审核大区 <10%：中亚—内亚 10（8.3%）、南亚 10（8.3%）、大洋洲—太平洋 9（7.5%）、东南亚 9（7.5%）；20c 亦缺中亚—内亚与大洋洲—太平洋。**影响**：小区域以更少席位承载同等跨度/类型多样性，单席负载高、AI 世界/网络权重偏欧洲—美洲；不改变 120 席冻结数字（W0 冻结：120 席/9 区/13 区/54 次区/6 档/78 格/14 网络）。**W10 评估建议（不改冻结号表）**：①以“多年入口变体/更多复合档案/共享库/网络与 AI 世界加权”补强 4 个小区域的可玩深度，而非新增 canonical 席；②20c 扩展（不属 canonical 冻结表）可由 W10 评估补 1–2 席（中亚—内亚/大洋洲—太平洋）；③对大区配额的口径说明写入 W10 报告，不在本 QA 调整名单。**本 QA 未改任何覆盖号表/冻结数字。**
- **多年入口（W10 交叉发现）**：多入口 canonical **30 席**（data 口径）；其中 3 席 pack 入口年 ≠ canonical 默认（umayyad-abbasid 661→750、prussia-germany 1713→1871、tang-song 618→960）。engine-dev 长跑发现：`seat.east-asia-core.tang-song` canonical entryYear=618/entryOptions[618,960]，但当前 pack 仅覆盖入局年 **960**（`loadSeatContent@618` → invalid；`createGameAsync({content:'auto'})` 默认入口得 content_unavailable:invalid）→ **W10 需做多年变体或默认入口年对齐**（本 QA 记入 W10；W9 不改 canonical 入局年/号表）。其余 10 席长跑抽样均可加载有效。

## 6. 压缩后复核（W9-compress 汇总）

> 对象：W9 §4 的 22 席（16 canonical + 20c 旧 6）。基线 = 本 QA 14:45 采集（validateSeatPack/validateExtensionSeat 的 hanCount；与 W9.md 所载 before 有 ±1,984 计入口径差，W9.md 合计 1,189,679 vs 本 QA 合计 1,187,695）。逐席 engine 复核：validate 0E0W → load → create → 入口 available hasExec→take→advanceYear 自身 execution fulfilled → fresh 2 年无 ending → 存读档一致 → sources/events/nodes/FC/thresholds 条数不减少。

### 6.1 逐席 before→after

| 席 | 归属 | before | after | 变化 | 保留% | 0E0W/load/入口闭环 | 来源数 | 样本（ev/nd/FC/thr） | 判定 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| safavid-qajar | west-south | 80,479 | 45,050 | −35,429 | 56.0% | E0W0/ok/未压缩前入口 fulfilled(4) | 10→10 | 0/0/0/0 | pass |
| dutch-east-indies | west-south | 78,273 | 43,821 | −34,452 | 56.0% | E0W0/ok/入口 ok | 8→8 | 0/0/0/0 | pass |
| malacca | west-south | 63,285 | 35,410 | −27,875 | 56.0% | E0W0/ok/入口 ok | 7→7 | 0/0/0/0 | pass |
| iranian-empire | west-south | 59,624 | 33,380 | −26,244 | 56.0% | E0W0/ok/入口 ok | 7→7 | 0/0/0/0 | pass |
| dutch-republic | west-south | 46,588 | 26,077 | −20,511 | 56.0% | E0W0/ok/入口 ok | 12→12 | 0/0/0/0 | pass |
| greek-poleis | west-south | 49,085 | 27,458 | −21,627 | 55.9% | E0W0/ok/入口 ok | 7→7 | 0/0/0/0 | pass |
| iberia | eurasia-modern | 67,748 | 28,273 | −39,475 | 41.7% | E0W0/ok/入口 ok | 6→6 | 0/0/0/0 | pass |
| russia | eurasia-modern | 64,434 | 33,875 | −30,559 | 52.6% | E0W0/ok/入口 ok | 5→5 | 0/0/0/0 | pass |
| byzantium | eurasia-modern | 63,626 | 36,035 | −27,591 | 56.6% | E0W0/ok/入口 ok | 10→10 | 0/0/0/0 | pass |
| meiji | eurasia-modern | 63,410 | 35,886 | −27,524 | 56.6% | E0W0/ok/**W2/W3 旧口径**（入口 available 0，压缩前即如此；currents active） | 14→14 | 0/0/0/0 | pass |
| prussia-germany | eurasia-modern | 52,246 | 29,379 | −22,867 | 56.2% | E0W0/ok/**W2/W3 旧口径**（同 meiji） | 10→10 | 0/0/0/0 | pass |
| mamluk | eurasia-modern | 63,709 | 28,630 | −35,079 | 44.9% | E0W0/ok/入口 ok | 6→6 | 0/0/0/0 | pass |
| cape-colony | afr-am-oceania | 102,779 | 49,324 | −53,455 | 48.0% | E0W0/ok/入口 ok | 6→6 | 0/0/0/0 | pass |
| great-zimbabwe | afr-am-oceania | 59,024 | 33,759 | −25,265 | 57.2% | E0W0/ok/入口 ok | 6→6 | 0/0/0/0 | pass |
| ethiopia | afr-am-oceania | 57,424 | 32,645 | −24,779 | 56.8% | E0W0/ok/入口 ok | 6→6 | 0/0/0/0 | pass |
| maya-classic | afr-am-oceania | 52,348 | 30,358 | −21,990 | 58.0% | E0W0/ok/入口 ok | 10→10 | 0/0/0/0 | pass |
| japan-1945 | 20c 旧 6 | 30,477 | 9,658 | −20,819 | 31.7% | E0W0/ok/入口 ok；node ww2-end 2 步 + event 均 resolved | 8→8 | 1/1/0/0 保留 | pass |
| india-1947 | 20c 旧 6 | 29,904 | 7,275 | −22,629 | 24.3% | E0W0/ok/入口 ok；node partition-1947 3 步 resolved | 7→7 | 0/1/0/0 保留 | pass |
| prc-1949 | 20c 旧 6 | 27,562 | 7,630 | −19,932 | 27.7% | E0W0/ok/入口 ok；event founding-1949 resolved | 7→7 | 1/0/0/0 保留 | pass |
| german-empire-1914 | 20c 旧 6 | 26,455 | 7,998 | −18,457 | 30.2% | E0W0/ok/入口 ok；node july-crisis 3 步 resolved | 6→6 | 0/1/0/0 保留 | pass |
| ghana-1957 | 20c 旧 6 | 25,582 | 8,851 | −16,731 | 34.6% | E0W0/ok/入口 ok；event independence-1957 resolved | 5→5 | 1/0/0/0 保留 | pass |
| usa-1933 | 20c 旧 6 | 23,633 | 8,872 | −14,761 | 37.5% | E0W0/ok/入口 ok；event bank-holiday-1933 resolved | 5→5 | 1/0/0/0 保留 | pass |

### 6.2 汇总（W9-compress）

- **22 席合计**：before **1,187,695** → after **599,644**，减少 **588,051**（**−49.5%**；按 W9.md before 1,189,679 计 −590,035 / −49.6%，差为计入口径）。
  - **canonical 16 席**：1,024,082 → **549,360**（−474,722，−46.4%）；保留 41.7%–58.0%（cape 48.0%、iberia 41.7%、mamluk 44.9% 等；全部 ≤58% ≤ 目标 55–60% 线内，cape 达 ≤45–50% 目标边缘 48.0%）。
  - **20c 旧 6 席**：163,613 → **50,284**（−113,329，−69.3%）；全部 ≤10k（7,275–9,658）；W9 前旧席 23.6–30.5k → 现 7.3–9.7k。
- **全库篇幅终态**：canonical 120 席合计 **2,922,048**（W8 基线 3,396,770 → −474,722；W9.md 基线 3,403,960 口径）；20c 20 席合计 **174,542**（W8 基线 287,267 → −112,725；含 20c 旧 6 −113,329 与来源修复等 +604）；20c **20/20 全部 ≤10k**（min 7,275 / max 9,962 / 均 8,727）；canonical 仍 >10k 的为 W9 不强制压缩的 W4–W8 长席（max 57,506），**W10 视总字数再评估**。
- **不变量核对**：22 席 sources 条数未减（10/8/7/7/12/7/6/5/10/14/10/6/6/6/6/10 与 8/7/7/6/5/5）；events/nodes/FC/thresholds 计数与基线逐一相同（canonical 16 席原本 0/0/0/0；20c 6 席 ev1nd1/nd1/ev1/nd1/ev1/ev1）；**无数组截断/无“…”截尾/无生成器截断**（lint 双省略号 0、截断标记 0；各 writer 审计投影：ID/引用/数值/conditions/execution/flows 不变；eurasia 另删/并 7–14 条同义 avoid/must_not_collapse/sensitivity_notes/key_debates 项并封顶，afr-am 删免责套话分句/去重枚举，west-south 仅句/子句边界合并、sources/evidence/execution 逐字未动，eastasia 20c 6 仅删/并叙述）。
- **压缩过程缺陷与修复**：eastasia 首轮压缩时压缩函数对“只剩日期/括号→分句为空”提前返回空串，导致 20c 旧 6 出现 E3–E12（`names.period/endonym` 空串、`venues[].active_when[0]`/`currents[].opponents[0]` 等数组元素非法、`facts[].evidence` 空），被本 QA `verify-compress.mjs` 首轮捕获并退修；writer 改为“回退保留原值”后重压，终版 6 席 0E0W、load ok、入口/样本全通（见 §6.1）。**已Closed。**
- **W9.md 所述“压缩后总字数目标降低 ≥80–120 万”**：本次实测 22 席减少 58.8 万（canonical 16 席 47.5 万 + 20c 旧 6 11.3 万）；未达 80–120 万目标（因为只压了 22 席；其余 canonical 未压），如实记录，W10 评估。

## 7. 必改汇总与复验状态

| # | 问题 | 定位 | 处理 | 状态 |
| --- | --- | --- | --- | --- |
| 1 | `undefined` 字面量泄漏 33 处 | 20c-b 4 席：china-reform-1978(9)、china-republic-1911(6)、drv-1954(9)、nigeria-1960(9) | 发 20c-b（data-dev 亦通知）：恢复 gloss/diagnosis 实际文本 | **已修+复验**（undef 0、0E0W、load ok、events/nodes 不变、lint 泄漏 0） |
| 2 | 20c sources <5 条（W9 审计线） | russian 3、weimar 4（20c-a）；china-reform 4、china-republic 4、india-colonial 4（20c-b） | 发 20c-a/20c-b（并抄 lead）：拆分组条目/补真实来源至 ≥5 | **已修+复验**（russian 8、weimar 11、china-reform 8、china-republic 8、india-colonial 7；20c 全席 ≥5，140 条 min5/max11/均7.00；0E0W/load/入口/样本复验通过） |
| 3 | 20c 旧 6 压缩后 E3–E12（空串/非法数组元素/空 evidence） | eastasia 6 席 | 本 QA 首轮 verify 捕获，退 writer 修（回退保留原值重压） | **已修+复验**（6 席 0E0W、load、入口、events/nodes、≤10k 全通；见 §6） |
| 4 | `待核` 模板残留 59 席 539 处（W8待核 5/64、W7待核 6/93、其余 W5/W6 期） | 见 §2 | 通知 west-south（答复：W7/W8 席超出 W9 压缩授权，建议 W10）；其余记 W10 | **未修（W10 清理项，非阻断）** 已如实记录 |
| 5 | `Wehler, Deutsche Gesellschaftsgeschichte (1985)` 年份存疑 | weimar-1919 sources[7] | 抽样核验发现（实际 1987–1995/2008） | **待 W10 书目核对/改年**（不影响其它来源抽样结论） |
| 6 | `*_placeholder` fact id 2 处 | byzantium | canonical 冻结 id；data QA 记 idNotes | **W10 可选改名**（非正文占位；不阻断） |
| 7 | 单 `…` 结尾 1,590–1,613 条/10 席（W5/W6 期列举未尽风格） | 见 §2 | 非截断；W10 文风规范化 | **W10 可选** |
| 8 | 席内长串重复 783 组 / 跨席通用模板句 7 组 | 见 §2 | 非跨席大段复制；W10 可去重 | **W10 可选** |

> 本 QA 期间发出的全部**必改**（#1/#2/#3）均已由 writers 修复并经本 QA 复验通过；**无未关闭必改**；#4–#8 为记录/W10 项。

## 7.1 共享库扩充（W9-lib；v7-hist-modes，外部门，本 QA 交叉引用）

- **规模**：`tradition` 60→**100**（+40：`src/content/lib/traditions/w9-20c.js` 17、`w9-regions.js` 23；W2/W5 既有条目语义不删）、`formation_schema` 27→**40**（+13：`src/content/lib/formation/w9.js`）；index 仅追加；`W9-lib.md` 已落盘（全表/新增条件键/覆盖/反错置与中性口径/校验/边界）。
- **覆盖**：20c 17 条（反殖民—自决、泛非、泛阿、不结盟/第三世界、发展主义/进口替代、出口导向、凯恩斯福利国家、劳工—工会、妇女权利/女性主义、民权/反种族隔离、国际人权法、石油主权/资源民族主义、新自由主义、生态/环境、转型正义/记忆和解、核裁军/和平、政治伊斯兰）；地区 23 条（西北海岸 potlatch、普韦布洛 katsina、海地伏都、拉帕努伊、萨摩亚 faʻamatai、准噶尔、哈萨克、丝路绿洲、贝宁、达荷美、索科托、刚果、拉美实证主义/民众主义/古巴反帝、占婆、阿瑜陀耶、大越、笈多、德里苏丹、维查耶纳伽尔、马拉塔、迈索尔）；formation 13（凯恩斯福利国家、发展型出口、石油租金、转型正义—宪政、区域一体化、全球治理、契约移民劳工、出口加工区、大众政党、军事—官僚威权、一党—群众组织、NGO—人权网络、民族解放运动；含 scope/origin_cases/required_concepts/appears_if/forbidden_contexts/test_samples/notes）。
- **校验（v7 报告 + 本 QA 门禁复跑）**：100+40 单条 0E0W；validateBag ok 0E；LIB_STATUS 100/40；validateLibRegistry ok 0W；`lint-content --quiet` 全 PASS（共享库 100/40）；共享库相关测试 6/6 pass；**140 pack 本地 tradition id 与库交集 0**（W9 不做 pack 挂接，W10 统一）；未新增 term registry（concepts 仍 36 个现有 term_id）；不改 tests/canonical/core/ui/seats/旧 v5。本 QA 只做门禁/交叉引用，不对新增共享库条目逐条史学审校（W10 来源核验）。

## 8. 遗留与不可宣称

- **W9 内容 QA 结论**：140 席（canonical 120 + 20c 20）0E0W、load ok；20c 10 节点/22 事件/3 FC/3 event-thresholds 与 canonical 真实样本（28 events / 14 nodes / 5 FC / 5 thresholds）无回归；22 个压缩席全部复核通过（0E0W/load/入口闭环/样本保留/来源未减/字数 before→after 见 §6）；必改全部关闭；W9 门禁：lint 通过（共享库 tradition 100 / formation 40）、`v8:test` **306/306 pass 0 skip**（共享库扩充后末次复跑）。
- **未做/不可宣称**：①来源只做了 21 条+6 断言抽样外部核验，**不等于逐条外部核验**，更不等于史学审校完成；canonical 45 席含无年份古籍/档案条目、条目结构未统一、20c 5 条简写标签，Wehler 年份存疑待 W10；②W9 只压缩 22 席（减少 58.8 万汉字），未达 80–120 万目标；W7/W8 旧长席及 W4–W8 其它长席 W10 视总字数再评估；③“待核”残留 59 席 539 处、单省略号文风 10 席、席内重复 783 组、`*_placeholder` 2 处、`占位系数` 措辞留 W10；④覆盖结构性缺口（4 大区 <10%；20c 缺中亚—内亚/大洋洲—太平洋）为 canonical 冻结号表下的记录，未改冻结数字，补强/评估留 W10；⑤W9 非完整交付：多年入局年变体、来源/史学收尾、共享库挂接、失败/成功口径复核、5 人实测/替代、最终交付判定留 W10；⑥本 QA 的敏感/时点抽样 30 席 + 关键词扫描，不是逐句全文审读，压缩后 W10 仍需史学复核。
- **W10 建议清单（内容侧）**：书目规范化与年份/版次核对（含 Wehler 1987–1995/2008、Skidmore 版次、20c 简写标签全称）；W7/W8/W5/W6 “待核”标记清理；20c 两缺区评估；canonical 长席二轮压缩（>10k 97 席、max 57,506）；`*_placeholder` 改名（`fact.byzantium.*_conditions_placeholder` 2 处）；单省略号文风（10 席 1,590–1,613 条）与席内重复（783 组）整理；来源逐条外部核验 + 史学审校（含共享库新增 40+13 条）；**共享库挂接/条件键与 term registry 扩展**（W9 未做：tradition 100 / formation 40 与 140 pack 本地 id 交集 0；36 term_id 未扩）；多年变体（30 个多入口 canonical 席，含 **tang-song 默认入口 618 当前 pack 仅支持 960**、umayyad-abbasid/prussia-germany 入口年对齐）；失败/成功口径与史评六维复核。
