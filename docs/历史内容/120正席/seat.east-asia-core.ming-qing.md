# 明清 · seat.east-asia-core.ming-qing

- 编号：seat.east-asia-core.ming-qing
- 入局年：1368
- 起始年：1368；主盘终年 1900
- 该席全部可入局年（号表）：1368 / 1644（本文件为其中 1368 年）
- 来源条数：7
- 原文字数（汉字，含全部字段）：约 29,936
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.ming-qing
- **dossier_ref**: dossier.east-asia-core.ming-qing
- **area_era_ref**: OZ-01-B3
- **start_year**: 1368
- **entry_year**: 1368
- **entry_period**: E6

## arena
- **forums**（3 项）

### venue.mingqing.court
- **id**: venue.mingqing.court
- **name**: 朝堂/中书省—六部—御史台（南京/应天）
- **note**: 1368年明初：皇帝/中书省/大都督府/御史台；1380年废中书省/丞相、六部直属皇帝等为后续。

### venue.mingqing.garrison
- **id**: venue.mingqing.garrison
- **name**: 卫所—屯田（军户/军屯/民屯）
- **note**: 卫所/军户/屯田；明初兵农合一/屯田；军户逃亡/占役为条件性。

### venue.mingqing.county
- **id**: venue.mingqing.county
- **name**: 州县—乡里（守令/粮长/里甲—黄册为后续）
- **note**: 1368年州县/乡里；粮长（1371后）/里甲—黄册（1381）为条件性；田税/徭役/垦荒。
- **vetoes**（2 项）

### vetoes
- **who**: 皇帝/中书省/六部/御史台/功臣
- **note**: 明初皇权/功臣/文臣/武将；1380后废丞相/锦衣卫/厂卫为后续；士大夫/台谏/言路。

### vetoes
- **who**: 卫所/军户/地方/农民（逃亡/抵抗）
- **note**: 卫所/屯田/垦荒/田税/徭役依赖军户/农民/地方；隐占/逃亡/转嫁可拖延/走样。
- **ruling_coalition**（5 项）

## 朱元璋（明太祖）与开国功臣/皇帝—中书省—六部—御史台
- **name**: 朱元璋（明太祖）与开国功臣/皇帝—中书省—六部—御史台
- **role**: 1368年称帝/北伐；复汉官威仪；重典治吏/垦荒/卫所

## 开国功臣/武将—卫所
- **name**: 开国功臣/武将—卫所
- **role**: 北伐/统一/卫所/军户/屯田；后功臣被清算（胡惟庸/蓝玉案，后续条件）

## 儒生/士大夫
- **name**: 儒生/士大夫
- **role**: 科举/国子学/州县学；程朱理学/礼法；重典/文治/谏诤

## 守令—地方官府/乡里
- **name**: 守令—地方官府/乡里
- **role**: 垦荒/屯田/田税/徭役/户籍；粮长/里甲—黄册为后续

## 小农/佃农/流民/军户
- **name**: 小农/佃农/流民/军户
- **role**: 垦荒/屯田/田税/徭役/军役；流亡/逃亡/抵抗
- **initial_goal_cluster_refs**: goal.mingqing.order
- **initial_current_refs**: current.mingqing.restoration；current.mingqing.heavy-law；current.mingqing.recovery
- **in_force_policies**: clause.mingqing.land-recovery；clause.mingqing.garrison
- **actor_refs**: actor.mingqing.crown；actor.mingqing.literati；actor.mingqing.military；actor.mingqing.local-officials；actor.mingqing.peasants；actor.mingqing.merchants

## entry_card
- **who_rules**: 朱元璋（1368年称帝，明太祖）与开国功臣/中书省/六部/御史台；以复汉官威仪/重典治吏/垦荒/卫所/屯田重建；元廷北迁/北元、各地割据/红巾残部仍在。
- **promise**: 驱逐胡虏/恢复中华/立纲陈纪/救济斯民；复汉官威仪/礼法/衣冠；重典治吏/惩贪；招抚流亡/垦荒/屯田/卫所；轻徭薄赋（实际田税/徭役/军役/重典/迁徙并存）。
- **who_waits_for_failure**: 元廷/北元/蒙古诸部；各地割据/红巾残部/陈友谅/张士诚余部（已平/条件性）；功臣/武将/豪强/贪吏；被迁徙/屯田/重典的农民/军户/民众；倭寇/海疆（后续条件）。
- **debts**: 开国功臣/武将的官爵/庄田/世袭回报（后经胡惟庸/蓝玉案被清算，条件性）；农民/流民“安民/轻徭/垦荒”的承诺（实际田税/徭役/迁民/屯田）；军户/卫所屯田/军役的负担；儒生/士大夫的科举/礼制/文治安排（1370开科，后续）
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.mingqing.land-recovery
- **note**: 元末战乱/人口流亡/土地荒芜/水利失修；明初须招抚流亡/垦荒/屯田/复业；豪强/隐占/包荒/田税不均；垦荒/屯田需耕牛/种子/水利/时间。

### bottlenecks
- **fact**: fact.mingqing.garrison
- **note**: 卫所/军户/屯田：兵农合一/军户世袭/屯田自给；军户逃亡/占役/屯田被侵/军饷/边防；北伐/北元/蒙古/女真/倭寇压力。

### bottlenecks
- **fact**: fact.mingqing.heavy-law
- **note**: 明初重典治吏/大诰/大明律/锦衣卫（后）；官员/豪强/民众/家属受严刑/连坐/迁徙；士大夫/谏诤/皇权/功臣冲突；不是现代法治。
- **undercurrents**: 驱逐胡虏—恢复中华（复汉官威仪）；明刑弼教—重典治吏；安民—垦荒—复业—屯田—卫所；程朱理学/礼法/科举；佛教/道教/民间教门（白莲/明尊/弥勒）；海禁/朝贡—商贸（条件性）
- **paths**: 北伐/统一：1368大都/元廷北迁/北元；平定各地/割据（条件性）；垦荒/屯田/招抚流亡/卫所/军户；水利/农桑；重典治吏/大明律/大诰/监察/废丞相（1380后）/锦衣卫（后）；科举/国子学/州县学/程朱理学/礼法；里甲—黄册（1381后）/粮长（1371后）；海禁/朝贡/市舶/广州（1371/1757等为后续条件）；清/后金（1616/1644）为后续
- **regions**: OZ-01；SR-01-01；SR-01-02
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1368
- **end_year**: 1912
- **label**: 明清（1368—1912；本 pack 仅1368入局）
- **note**: W3 入场为1368年明初；明中后期（一条鞭1581/白银/士绅/宗族）/清（1644/摊丁入亩1712/广州一口1757）/晚清（1840/1861后）为条件性发展；本包不写成1368已发生。

## visibility
- **default**: court
- **note**: 皇帝/中书省/六部/御史台/朝议；明初重典/大诰/里甲—黄册（后）；士大夫/文书；农民/军户/佃农/流民多经官府/士大夫记录，自述少。
- **composite_note**: 真实政体/人物/制度为主：1368年朱元璋称帝/北伐/元廷北迁、复汉官威仪、重典治吏、垦荒/卫所/屯田均有据。入场卡的“承诺/瓶颈/潜流”为据史料重建的处境复合，不是当事人原话；明初户口/田亩/军户/税粮数字无确数，以估算/争议标注。
- **evidence**（4 项）

## ev.mingqing.1368
- **id**: ev.mingqing.1368
- **statement**: 1368年朱元璋称帝、国号大明；明军北伐、攻克大都、元顺帝北逃（元廷北迁/北元）；明初复汉官威仪/重典/垦荒/卫所/屯田；1370开科；1380废中书省/丞相（后续）。
- **evidence_status**: attested
- **source_refs**: 《明史》《明太祖实录》；《大明律》/《大诰》；Mote, Imperial China 900–1800
- **date**: 1368
- **place**: 应天（南京）/大都（北京）
- **uncertain**: 明初户口/田亩/军户数字无确数；功臣/重典/屯田/卫所细节有争议；本包不写具体人物。

## ev.mingqing.land
- **id**: ev.mingqing.land
- **statement**: 明初招抚流亡/垦荒/屯田/复业；卫所—军户—屯田；里甲—黄册（1381）/粮长（1371后）/鱼鳞图册（后）；一条鞭（1581）/白银/摊丁入亩（1712/1723）为后续；清（1644）/后金（1616）为后续。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》/《明太祖实录》；《明史·兵志》；Brook, The Confusions of Pleasure；von Glahn 2016
- **uncertain**: 制度时间/数字/评价差异；本包以条件化表述，1368不写已发生。

## ev.mingqing.law
- **id**: ev.mingqing.law
- **statement**: 明初重典治吏/《大明律》/《大诰》（1385）/监察/锦衣卫（后）；复汉官威仪/华夷正统/北伐檄文（1367）；程朱理学/科举/礼法；佛教/道教/民间教门/海禁（1371后）。
- **evidence_status**: attested
- **source_refs**: 《明史·刑法志》/《明太祖实录》；《御制大诰》；Mote 1999
- **uncertain**: 重典/大诰/锦衣卫/海禁时间/程度/评价有争议。

## ev.mingqing.composite
- **id**: ev.mingqing.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据史料重建的复合处境；非朱元璋/开国功臣原话。
- **evidence_status**: composite
- **source_refs**: 《明太祖实录》；Mote 1999；Brook 1998
- **disputes**（3 项）

## dispute.mingqing.heavy
- **id**: dispute.mingqing.heavy
- **question**: 明初重典/大诰/皇权如何评价？
- **positions**: 惩贪/恢复秩序/重典治乱世 vs 严刑/连坐/皇权扩张/士大夫恐怖；有争议。
- **note**: 本包写具体制度/条件/承担者，不写“专制本质/儒家专制”。

## dispute.mingqing.land
- **id**: dispute.mingqing.land
- **question**: 明初垦荒/屯田/卫所/里甲—黄册的效果？
- **positions**: 恢复农业/财政/兵源/户籍；也带来迁徙/屯田/军户/里甲/赋役负担/逃亡；数字/效果有争议。
- **note**: 本包不写具体数字/不写“盛世”单线。

## dispute.mingqing.silver
- **id**: dispute.mingqing.silver
- **question**: 一条鞭/白银/摊丁入亩/清如何评价？
- **positions**: 财政/市场/白银/税制简化；也有白银依赖/农民负担/区域差异/清朝征服/民族压迫等；均为1368后条件性发展，本包不写成1368已发生。
- **note**: 清/一条鞭/摊丁入亩放模板/候选/后续。

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物为主；入场处境、部分行动者边界与“小农/军户/士绅/商人”概括为据证复合；不虚构统治者。
- **attested_part**: 1368年明初、北伐/元廷北迁、复汉官威仪、重典治吏、垦荒/卫所/屯田、科举/礼法/程朱理学、里甲/黄册/一条鞭/清/摊丁入亩（后）。
- **composite_part**: 入场卡；明初户口/田亩/军户/税粮数估算；部分基层/女性/军户/民众表述为推断。
- **source_confidence**: high
- **notes**: W3 席位包；本 pack 取1368年明初；1644清/明中后期/晚清为条件性后续；goalClusters 用 W0 单 claim 顶层；criteria 含结构化 test；objects.flows/currentCandidates 供 W3 规则。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.ming-qing

## names
- **endonym**: 明（大明；1368年朱元璋称帝）；清（1644年入关/1644后；本席跨明清）
- **exonyms**: Ming；Qing；明朝/清朝；明/清（后世分期）；满洲/清（1636国号大清；1644入关）
- **period**: 1368—1912（明1368—1644；清1644—1912；本 pack 入场1368，dossier 跨明清至1912）

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物为主；入场处境、部分行动者边界与“士绅/小农/军户/商人”概括为据证复合；不虚构统治者。
- **attested_part**: 1368年明初、北伐/元廷北迁、复汉官威仪、重典、垦荒/卫所/屯田、科举/礼法、里甲—黄册/一条鞭/白银/士绅/宗族、1644清/八旗/藩部/摊丁入亩/晚清。
- **composite_part**: 入场卡；明初户口/田亩/军户/税粮数估算；部分基层/女性/军户/民众表述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《明史》《明太祖实录》《大明律》《大诰》《清史稿》《清实录》及现代研究（Mote、Brook、von Glahn、Rawski、Elliott、Kuhn）；入场处境复合由这些史料重建；数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体人物细节（如开国功臣/胡惟庸/蓝玉/张居正/晚清人物名单），以集体行动者/职务/群体为主；军户/农民/佃农/女性/商人以制度/史料推断与承担者方式写入。
- **region_refs**: OZ-01；SR-01-01；SR-01-02
- **production_facts**: fact.mingqing.ming-founded；fact.mingqing.han-restoration；fact.mingqing.heavy-law；fact.mingqing.land-recovery；fact.mingqing.garrison；fact.mingqing.census；fact.mingqing.silver-reform；fact.mingqing.qing-conquest；fact.mingqing.yangming；fact.mingqing.kaozheng；fact.mingqing.gentry-evasion；fact.mingqing.military-abuse
- **relation_instances**: relation.mingqing.land-tax；relation.mingqing.garrison；relation.mingqing.shenshi
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi；tradition.mingqing.buddhism-popular
- **actor_refs**: actor.mingqing.crown；actor.mingqing.literati；actor.mingqing.military；actor.mingqing.local-officials；actor.mingqing.peasants；actor.mingqing.merchants
- **institution_refs**: institution.mingqing.garrison；institution.mingqing.bureaucracy；institution.mingqing.exam
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 皇帝/皇权 vs 开国功臣/武将/士大夫/官僚
- **note**: 1368开国依赖功臣/武将；朱元璋重典/废丞相（1380）/锦衣卫（后）/胡惟庸（1380）/蓝玉（1393）案（后续条件）；士大夫/科举/台谏/言路与皇权冲突；不是“儒家专制”单线。
- **evidence**: 《明史》/《明太祖实录》；Mote。

## internal_differences
- **cleavage**: 军户/卫所/屯田 vs 民户/小农/佃农/流民
- **note**: 卫所—军户—屯田（兵农合一/军户世袭/屯田自给/军役）；民户/佃农/流民承担田税/徭役/迁民/垦荒；军户逃亡/占役/屯田被侵；身份/地区差异。
- **evidence**: 《明史·兵志》/《食货志》；Mote；于志嘉等（W4+）。

## internal_differences
- **cleavage**: 江南/中原/北方/西南/边疆；士绅/宗族/乡约 vs 小农/佃农/商人/女性
- **note**: 江南重赋/士绅/宗族/市镇/商业；北方/中原/西南/边疆/卫所/移民；里甲—黄册/粮长/一条鞭/摊丁入亩/白银/广州一口（后续）；士绅/宗族/科举/乡约；小农/佃农/商人/女性/奴婢/佃仆。
- **evidence**: 《明史》/《清史稿》；Brook/von Glahn。

## internal_differences
- **cleavage**: 明/清/蒙古/女真/倭寇/西方/日本/列强
- **note**: 1368北元/蒙古；女真/后金1616/清1636/1644；倭寇/海禁/朝贡/广州一口；1840/1861晚清；不是单一“朝贡体系/闭关锁国”。
- **evidence**: 《明史》/《清史稿》；Mote；Cumings。
- **conflicts**（4 项）

## conflict.mingqing.1368
- **id**: conflict.mingqing.1368
- **when**: 1368—1398
- **between**: 明（朱元璋/明军/功臣） vs 元廷/北元/各地割据/功臣
- **issue**: 1368北伐/攻克大都/元廷北迁；统一/平定各地；重典/废丞相/胡惟庸/蓝玉案（1380/1393）；军户/屯田/垦荒。
- **outcome**: 明朝建立/中央集权/重典/卫所/屯田/科举；功臣/武将/士大夫/民众承受不同代价；不是“无代价盛世”。
- **evidence_status**: attested
- **note**: 《明史》/《明太祖实录》；功臣案/重典评价有争议；本包不写名单/细节。

## conflict.mingqing.tumu
- **id**: conflict.mingqing.tumu
- **when**: 1449—1450s
- **between**: 明 vs 瓦剌/蒙古
- **issue**: 土木堡之变（1449）/瓦剌也先/北京保卫战/朝贡/互市；英宗被俘/于谦/景泰/夺门之变（后续）。
- **outcome**: 明朝军事/财政/宦官/文官/边防问题；与蒙古和战/互市；不是“游牧=野蛮”。
- **evidence_status**: attested
- **note**: 《明史》；评价有争议；土木堡为1368后条件性发展（本包不写成1368已发生）。

## conflict.mingqing.imjin
- **id**: conflict.mingqing.imjin
- **when**: 1592—1598
- **between**: 明/朝鲜 vs 日本（丰臣秀吉）；女真/后金兴起
- **issue**: 壬辰援朝/明军/辽东；后金1616/1618抚顺/萨尔浒1619/辽沈/明清战争（1644）。
- **outcome**: 明朝消耗/辽东危机/女真/后金/清兴起；朝鲜/日本/明/清东北亚秩序；不是“文明/民族优劣”。
- **evidence_status**: attested
- **note**: 《明史》/《清史稿》/朝鲜实录；评价争议。

## conflict.mingqing.qing
- **id**: conflict.mingqing.qing
- **when**: 1644—1683/1912
- **between**: 清（满洲/八旗/汉官僚） vs 明/大顺/大西/南明/台湾明郑/三藩/准噶尔/太平天国/列强
- **issue**: 1644入关/扬州/嘉定?（不细写）/剃发易服/南明/三藩（1673—1681）/台湾（1683）/准噶尔/西藏/新疆/摊丁入亩/闭关/鸦片战争（1840）/太平天国（1851—64）/近代化。
- **outcome**: 清多元帝国（满蒙藏/汉官僚/藩部）/人口/白银/边疆；也有征服暴力/剃发/文字狱/迁界/近代危机；评价争议。
- **evidence_status**: attested
- **note**: 《清史稿》/《清实录》；本包不写成1368已发生；不写“满洲=野蛮/汉=文明”本质。
- **external_links**（7 项）

## 大西洋—太平洋贸易圈
- **ref**: NET-03
- **name**: 大西洋—太平洋贸易圈
- **note**: 明/清—马尼拉/日本/澳门/广州；白银/丝/瓷/茶/贸易；16—19世纪。

## 儒教—汉字圈—科举
- **ref**: NET-10
- **name**: 儒教—汉字圈—科举
- **note**: 明/清—朝鲜/日本/越南/琉球；册封/朝贡/儒学/科举/汉字。

## 印度洋—地中海航运圈
- **ref**: NET-01
- **name**: 印度洋—地中海航运圈
- **note**: 广州/泉州/月港/澳门/广州一口；海禁/朝贡/市舶/海商。

## 欧亚丝路—草原商道
- **ref**: NET-02
- **name**: 欧亚丝路—草原商道
- **note**: 明—蒙古/瓦剌/鞑靼/西域；茶马/互市/朝贡；清—蒙古/新疆/中亚。

## 蒙古/女真/满洲/西藏/新疆
- **ref**: OZ-03
- **name**: 蒙古/女真/满洲/西藏/新疆
- **note**: 北元/瓦剌/鞑靼/后金/清/蒙古盟旗/甘丹颇章/准噶尔/新疆；满蒙藏多元帝国。

## 朝鲜/日本/琉球
- **ref**: OZ-02
- **name**: 朝鲜/日本/琉球
- **note**: 壬辰援朝/通信使/贸易/锁国/清—朝鲜/日本；东北亚。

## 殖民—帝国体系
- **ref**: NET-14
- **name**: 殖民—帝国体系
- **note**: 1840/1856/1860/1894/1900；条约/通商口岸/列强/晚清；不是1368已发生。
- **succession_graph**（3 项）

## succession_graph
- **from**: 元
- **to**: 明
- **year**: 1368
- **type**: 易姓/北伐
- **note**: 1368年朱元璋称帝/明军攻克大都/元廷北迁；北元/蒙古诸部；明初重建。
- **condition**: 元末战争/红巾/农民/士大夫/功臣；明朝开国。

## succession_graph
- **from**: 明
- **to**: 清
- **year**: 1644
- **type**: 征服/入关
- **note**: 1644年李自成入北京/崇祯自缢/吴三桂/清军入关；南明/农民军/台湾明郑；1683台湾；清多元帝国。
- **condition**: 明末财政/农民起义/辽东/后金/清/八旗/汉官僚/吴三桂；征服/暴力/合作/抵抗。

## succession_graph
- **from**: 清
- **to**: 中华民国
- **year**: 1912
- **type**: 革命/退位
- **note**: 1911辛亥革命/1912清帝退位；晚清（1840/1861后）条约/通商口岸/太平天国/自强/维新/新政/革命。
- **condition**: 列强/条约/财政/新军/学生/革命党/立宪派；本包主盘至1900，1911后属扩展。
- **seat_refs**: seat.east-asia-core.ming-qing
- **currents_by_era**（5 项）

## currents_by_era
- **era**: B3（1368起）
- **current_ref**: current.mingqing.restoration
- **note**: 驱逐胡虏—恢复中华/复汉官威仪：1368开国即具条件；后经洪武/永乐/明中后期/清初“华夷”/反清/近代民族论述。

## currents_by_era
- **era**: B3（1368起）
- **current_ref**: current.mingqing.heavy-law
- **note**: 明刑弼教—重典治吏：1368明初；大诰/大明律/废丞相/锦衣卫（后）；后经仁宣宽政/士大夫/言官/党争。

## currents_by_era
- **era**: B3（1368起）
- **current_ref**: current.mingqing.recovery
- **note**: 安民—垦荒—复业—屯田—卫所：1368明初；后经里甲—黄册/粮长/一条鞭/清/摊丁入亩。

## currents_by_era
- **era**: B3（16世纪）
- **candidate_ref**: current.mingqing.yangming
- **note**: 阳明心学—致良知：候选；条件 fact.mingqing.yangming=false（1368入场不生成）；王阳明/心学/讲学/泰州学派。

## currents_by_era
- **era**: B4—B5（17—19世纪）
- **candidate_ref**: current.mingqing.kaozheng
- **note**: 考据—经世致用（明清之际—清）：候选；条件 fact.mingqing.kaozheng=false/silver-reform=false（1368入场不生成）；顾炎武/黄宗羲/王夫之/乾嘉考据/经世/晚清。
- **sources**（7 项）

## 《明史》（清张廷玉等修）；《明太祖实录》
- **label**: 《明史》（清张廷玉等修）；《明太祖实录》
- **type**: primary
- **note**: 明朝正史/实录；制度/人物/重典/卫所/田制/对外；清/明史臣立场。；成书/年代待考；W11 书目补全

## 《大明律》；《御制大诰》（1385）；《明会典》
- **label**: 《大明律》；《御制大诰》（1385）；《明会典》
- **type**: primary
- **note**: 明律/大诰/典章；皇帝/官僚视角；重典/连坐/皇权。；成书/年代待考；W11 书目补全

## 《清史稿》；《清实录》；《清会典》
- **label**: 《清史稿》；《清实录》；《清会典》
- **type**: primary
- **note**: 清朝正史/实录/典章；八旗/藩部/摊丁入亩/晚清；清/民国史臣立场。；成书/年代待考；W11 书目补全

## Frederick W. Mote, Imperial China 900–1800 (Harvard University Press, 1999)
- **label**: Frederick W. Mote, Imperial China 900–1800 (Harvard University Press, 1999)
- **type**: secondary
- **note**: 明/清通史；制度/社会/文化/对外。

## Timothy Brook, The Confusions of Pleasure: Commerce and Culture in Ming China (University of California Press, 1998)
- **label**: Timothy Brook, The Confusions of Pleasure: Commerce and Culture in Ming China (University of California Press, 1998)
- **type**: secondary
- **note**: 明代商业/消费/社会/文化；明中后期。

## Richard von Glahn, The Economic History of China (Cambridge University Press, 2016)
- **label**: Richard von Glahn, The Economic History of China (Cambridge University Press, 2016)
- **type**: secondary
- **note**: 明清经济/白银/财政/市场；反对“停滞/资本主义萌芽”目的论。

## Philip A. Kuhn, Origins of the Modern Chinese State (Stanford University Press, 2002); Evelyn S. Rawski, The Last Emperors (University of California Press, 1998)
- **label**: Philip A. Kuhn, Origins of the Modern Chinese State (Stanford University Press, 2002); Evelyn S. Rawski, The Last Emperors (University of California Press, 1998)
- **type**: secondary
- **note**: 明清国家/满洲/八旗/清代政治；晚清/近代国家。
- **evidence**（4 项）

## ev.mingqing.dossier.1368
- **id**: ev.mingqing.dossier.1368
- **statement**: 1368年朱元璋称帝/明军北伐/元廷北迁；复汉官威仪/重典/垦荒/卫所/屯田；1370开科；1380废丞相/胡惟庸/1393蓝玉（后续）；永乐/迁都/郑和（后续）。
- **evidence_status**: attested
- **source_refs**: 《明史》/《明太祖实录》；Mote 1999
- **uncertain**: 明初制度/人物/数字细节有争议；本包不写死人物。

## ev.mingqing.dossier.econ
- **id**: ev.mingqing.dossier.econ
- **statement**: 里甲—黄册（1381）/粮长（1371后）/鱼鳞图册（后）；田税/徭役/军户/屯田；一条鞭（1581）/白银/士绅/宗族/市镇；清摊丁入亩（1712/1723）/广州一口（1757）；这是1368后的条件性发展。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》/《明会典》；Brook 1998；von Glahn 2016
- **uncertain**: 制度时间/数字/效果差异；本包以条件化表述，1368不写已发生。

## ev.mingqing.dossier.late
- **id**: ev.mingqing.dossier.late
- **statement**: 明中后期党争/宦官/张居正/一条鞭/白银；女真/后金（1616）/清（1636/1644）；太平天国（1851—64）/自强/甲午/维新/义和团/新政；1840/1861后晚清。
- **evidence_status**: attested
- **source_refs**: 《明史》/《清史稿》；Kuhn 2002；Cumings 1997（W1 来源）
- **uncertain**: 明清/晚清评价争议；本包主盘至1900；1911后属扩展。

## ev.mingqing.dossier.composite
- **id**: ev.mingqing.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据史料的分析概括；部分基层数字/女性/军户/民众表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: 《明史》/《清史稿》；Brook 1998；Mote 1999
- **disputes**（3 项）

## dispute.mingqing.dossier.heavy
- **id**: dispute.mingqing.dossier.heavy
- **question**: 明初重典/皇权/士大夫如何评价？
- **positions**: 惩贪/秩序/重典治乱世 vs 严刑/连坐/皇权扩张/功臣/士大夫恐怖；有争议。
- **note**: 本包写制度/条件/承担者，不写“专制本质”。

## dispute.mingqing.dossier.silver
- **id**: dispute.mingqing.dossier.silver
- **question**: 一条鞭/白银/摊丁入亩/清如何评价？
- **positions**: 财政/市场/税制简化；白银依赖/农民负担/区域差异/清朝征服/民族压迫；均1368后条件性发展。
- **note**: 本包放模板/候选/后续，不写成1368已发生。

## dispute.mingqing.dossier.qing
- **id**: dispute.mingqing.dossier.qing
- **question**: 清/满蒙藏多元帝国/晚清如何评价？
- **positions**: 疆域/人口/多民族帝国 vs 征服暴力/剃发/文字狱/近代危机；评价争议。
- **note**: 本包避免“满洲=野蛮/汉=文明”“盛世/停滞”本质化；清为1644后条件性。
- **source_confidence**: high
- **recorded_by**（4 项）

## recorded_by
- **who**: 《明史》/《明太祖实录》/《明会典》编纂者；《清史稿》/《清实录》/《清会典》编纂者
- **perspective**: 明清史官/官僚/皇帝/士大夫视角；对农民/军户/女性/商人/被征服者/被处死者有立场。

## recorded_by
- **who**: 明清士大夫文集/笔记/方志/契约/商书
- **perspective**: 士大夫/官员/商人；关注制度/政治/文化/地方/商业；基层/女性/佃农自述少。

## recorded_by
- **who**: 朝鲜/日本/蒙古/西藏/西方传教士/商人/使节记录
- **perspective**: 外部观察；对明清/战争/朝贡/贸易/宗教有不同利益/立场。

## recorded_by
- **who**: 现代研究者（Mote、Brook、von Glahn、Kuhn、Rawski 等）
- **perspective**: 多语史料/社会科学/经济史/清史/满洲研究；对明清/白银/士绅/晚清有争论。
- **silences**（3 项）

## silences
- **who**: 军户/屯田农民/佃农/流民/女性/儿童/奴婢/佃仆
- **what**: 军役/屯田/迁徙/租税/徭役/家内劳动/逃亡/抗争的亲历
- **why**: 多经官府/士大夫/地主记录；军户/农民/女性/儿童自述极少；统计为估算。
- **evidence_status**: inferred
- **recorded_by**: 《明史·食货志》/《兵志》；《明太祖实录》；士大夫文集
- **perspective**: 国家/士大夫/地主
- **note**: 本包以 relation/outcome/actor 保留其承担与逃亡/抗争，不写成单纯受害者。

## silences
- **who**: 被重典/大诰/胡惟庸/蓝玉案/文字狱/迁界/剃发令波及的官吏/士人/民众/家属
- **what**: 处死/连坐/流放/迁徙/财产没收/家属/门生连带
- **why**: 多经官修实录/史书；被处死者/家属/被迁者自述少；评价有立场。
- **evidence_status**: debated
- **recorded_by**: 《明史》/《明太祖实录》/《清史稿》
- **perspective**: 皇帝/官修史书/士大夫
- **note**: 本包以冲突/敏感提示保留，不细写名单/细节。

## silences
- **who**: 蒙古/女真/满洲/西藏/新疆/回民/苗族/台湾原住民等被征服/边疆/少数民族；明清女性/商人/教门/海商
- **what**: 战争/征服/迁徙/赋役/宗教/身份/记忆
- **why**: 多经明/清官方/士大夫/满洲/汉文记录；被征服者/少数民族/女性/教门/海商自述少。
- **evidence_status**: debated
- **recorded_by**: 《明史》/《清史稿》/方志/档案
- **perspective**: 明/清官方/士大夫
- **note**: 本包避免“文明/野蛮”“民族优劣”本质化；清/满蒙藏/边疆为多面。
- **silences_note**: 沉默源于史料结构与记录者立场，非“无历史”；本包用制度/推断/承担者方式补足。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“必然清朝/一条鞭/白银/摊丁入亩/晚清近代化”：这些是1368后的条件性发展；若明初/中期/辽东/财政/农民/列强条件不同，可能不同。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“明=专制/停滞”“清=野蛮/盛世”本质化：明清有皇权/士绅/宗族/商业/白银/边疆/农民/党争/改革/近代化/危机；须写条件/承担者/争议。
- **status**: counterfactual
- **must_not_collapse**: 不能把明清写成“专制/停滞/超稳定”或“盛世”单线：皇权/功臣/士绅/宗族/商业/白银/军户/农民/党争/边疆/改革/危机/晚清近代化显示内部张力与变化。；不能把1368写成里甲—黄册（1381）/一条鞭（1581）/摊丁入亩（1712/1723）/清（1644）/海禁/广州一口（1757）已发生；它们是条件性后续/模板。；不能把军户/屯田农民/佃农/流民/女性/奴婢/佃仆只写成受害者：有逃亡/抗争/诉讼/流动/家族/市场；也不能浪漫化。；不能把清/满洲/蒙古/西藏/新疆/回民/苗族/台湾原住民等写成“野蛮/外族打断/化外”；满蒙藏多元帝国/征服/合作/抵抗/边疆/近代列强并存。；不能把“一条鞭/白银/市镇/商业/宗族/士绅”写成“资本主义萌芽/近代化/公民社会”；是具体财政/市场/社会条件。；不能把“驱逐胡虏/恢复中华/华夷/复汉”写成现代民族主义/种族主义；是14世纪华夷/正统/反元/复汉官威仪话语。；不能把“重典/大诰/皇权/文字狱/剃发/迁界/征服暴力”浪漫化/猎奇化；须写承担者/两档叙述/争议。
- **key_debates**（4 项）

## key_debates
- **debate**: 明初重典/皇权/功臣/士大夫
- **positions**: 惩贪/秩序/重典治乱世 vs 严刑/连坐/皇权扩张/恐怖；有争议。

## key_debates
- **debate**: 明中后期白银/一条鞭/士绅/宗族/商业
- **positions**: 财政/市场/税制简化/社会流动；白银依赖/农民负担/区域差异/“资本主义萌芽”目的论批评（Brook/von Glahn）。

## key_debates
- **debate**: 清/满蒙藏多元帝国/晚清
- **positions**: 疆域/人口/多民族帝国 vs 征服暴力/剃发/文字狱/近代危机；评价争议。

## key_debates
- **debate**: 明清女性/军户/佃农/商人/教门
- **positions**: 礼教/宗族/身份 vs 女性/军户/佃农/商人/教门的能动性/抵抗；史料/视角有限。
- **sensitivity_notes**: 军户/屯田/佃农/流民/女性/奴婢/佃仆的军役/迁徙/租税/徭役/家内劳动/逃亡/抗争：史料多经官府/士大夫，本包保留承担者/两档叙述，不猎奇/不浪漫化。；重典/大诰/胡惟庸/蓝玉案/文字狱/迁界/剃发/征服暴力中的处死/连坐/流放/迁徙/家庭分离：以冲突/概括处理，不细写名单/暴行；避免“满洲=野蛮/汉=文明”本质化。；明清战争（北伐/土木堡/壬辰/明清/三藩/太平天国/列强）中的屠杀/掳掠/饥荒/迁徙：以承担者/两档叙述保留，不细写暴行；避免“文明/民族优劣”本质化。；女性/儿童/军户/农民/佃农/奴婢/教门/海商/边疆民族自述少；本包标明沉默/视角。；避免“明=专制/停滞”“清=野蛮/盛世”“一条鞭/白银=资本主义萌芽/近代化”等刻板/目的论。
- **avoid_list**: “明=专制/停滞/超稳定”“清=野蛮/盛世/闭关锁国”本质化；“一条鞭/白银/商业/宗族/士绅=资本主义萌芽/近代化/公民社会”目的论；“满洲/蒙古/西藏/新疆/回民/苗族=野蛮/外族打断/化外”；“重典/大诰/文字狱/剃发/迁界/征服暴力”浪漫化/猎奇化；“驱逐胡虏/恢复中华/华夷=现代民族主义/种族主义”倒投；把1368写成里甲—黄册/一条鞭/摊丁入亩/清/晚清已发生；把军户/农民/佃农/女性/奴婢/商人只当受害者或数字
- **notes**: W3 席位档案；真实为主、复合标注；人物细节与史实核验留 W4/W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.mingqing.ming-founded**: 是
- **fact.mingqing.han-restoration**: 是
- **fact.mingqing.heavy-law**: 是
- **fact.mingqing.land-recovery**: 是
- **fact.mingqing.garrison**: 是
- **fact.mingqing.census**: 否
- **fact.mingqing.silver-reform**: 否
- **fact.mingqing.qing-conquest**: 否
- **fact.mingqing.yangming**: 否
- **fact.mingqing.kaozheng**: 否
- **fact.mingqing.gentry-evasion**: 否
- **fact.mingqing.military-abuse**: 否
- **actors**（6 项）

## actor.mingqing.crown
- **id**: actor.mingqing.crown
- **name**: 朱元璋/明太祖—皇帝—中书省—六部—御史台
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.land-tax；relation.mingqing.garrison
- **identity**: 皇帝/开国功臣/中书省/六部/御史台；1368明太祖
- **org**: 皇权—中书省—六部—御史台/大都督府（1380后废中书/丞相、锦衣卫为后续）
- **resources**: 皇权/军队/卫所；田税/徭役/屯田/垦荒；科举/官职/礼制/重典；开国功臣/武将/儒生；北伐/统一/边防/朝贡

### organization
- **type**: 皇权—功臣—官僚—卫所
- **reach**: 中原/江南/北方/西南/边疆；1368后统一/北伐/卫所
- **note**: 明初皇权/功臣/文臣/武将；非现代国家；1380后废丞相/锦衣卫/厂卫为后续。
- **channels**（4 项）

### 朝议/诏令/大诰/大明律
- **name**: 朝议/诏令/大诰/大明律

### 中书省/六部/御史台/地方官
- **name**: 中书省/六部/御史台/地方官

### 卫所/军户/屯田
- **name**: 卫所/军户/屯田

### 科举/国子学/礼制
- **name**: 科举/国子学/礼制
- **exit_options**: 皇位继承/政变/靖难（后续）；功臣被清算/胡惟庸/蓝玉案（后续）；北元/蒙古/女真/后金/清/列强（后续）
- **venues**: venue.mingqing.court；venue.mingqing.garrison
- **demands**: 皇权/统一/北伐/边防；重典/惩贪/监察/大诰；垦荒/屯田/卫所/军户/田税；科举/礼制/程朱理学/士大夫支持；复汉官威仪/华夷正统
- **red_lines**: 挑战皇权/功臣/武将/丞相/结党；贪腐/豪强/隐占/逃税/逃亡；北元/蒙古/倭寇/女真/后金/清/列强威胁；士大夫/言官/民众/军户反抗/逃亡
- **posture**: 复汉—重典—垦荒—卫所—集权；皇权/功臣/文臣/武将/士绅/农民博弈
- **alliances**: actor.mingqing.literati（科举/礼制/文治）；actor.mingqing.military（卫所/北伐/功臣，条件性）；actor.mingqing.local-officials
- **rivals**: actor.mingqing.military（功臣/武将/兵权，条件性）；actor.mingqing.literati（士大夫/言路/谏诤，条件性）；actor.mingqing.peasants（逃亡/抵抗/负担）；北元/蒙古/女真/后金/清/倭寇/列强
- **evidence**（1 项）

### ev.actor.mingqing.crown
- **id**: ev.actor.mingqing.crown
- **statement**: 1368年朱元璋称帝/国号大明；北伐/大都/元廷北迁；复汉官威仪/重典/垦荒/卫所/屯田；1370开科；1380废中书/丞相/胡惟庸；1393蓝玉；后永乐/迁都/郑和/土木堡/明中后期/清/晚清。
- **evidence_status**: attested
- **source_refs**: 《明史》/《明太祖实录》；Mote 1999；Kuhn 2002

## actor.mingqing.literati
- **id**: actor.mingqing.literati
- **name**: 儒生/士大夫（科举—国子学—州县学—礼法）
- **archetype**: ruling_coalition；idea_knowledge_actor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.shenshi；relation.mingqing.land-tax
- **identity**: 儒生/士大夫/科举/国子学/州县学/言官；后士绅/宗族/乡约
- **org**: 科举—国子学—州县学—士大夫/言官
- **resources**: 程朱理学/经学/礼法/科举；官职/俸禄/言路/清议；国子学/州县学/书院（后）；土地/家族/宗族/乡约（后）；文书/史书/文集

### organization
- **type**: 士大夫/官僚—士绅网络
- **reach**: 中央—州县—乡里；1368后科举/礼法/士绅/宗族
- **note**: 非现代知识分子/政党；皇权/重典/文字狱/党争/言官/士绅/宗族。
- **channels**（4 项）

### 科举/国子学/州县学/书院（后）
- **name**: 科举/国子学/州县学/书院（后）

### 朝议/奏议/言官/经筵
- **name**: 朝议/奏议/言官/经筵

### 礼法/程朱理学/乡约/宗族
- **name**: 礼法/程朱理学/乡约/宗族

### 文集/史书/方志
- **name**: 文集/史书/方志
- **exit_options**: 重典/文字狱/党争/贬谪/处死；隐退/书院/著述；士绅/宗族/乡约/商业/启蒙（后）
- **venues**: venue.mingqing.court；venue.mingqing.county
- **demands**: 程朱理学/礼法/科举/文治；言路/谏诤/士大夫/清议；士绅/宗族/乡约/地方秩序；轻徭/安民/吏治/反贪（话语）
- **red_lines**: 皇权/重典/文字狱/廷杖/宦官/厂卫（后）；贪腐/豪强/宦官/权臣/党争；科举/礼法/士大夫受辱；佛/道/民间教门/异端（部分）
- **posture**: 文治/礼法/言路—与皇权/功臣/宦官/党争/重典博弈
- **alliances**: actor.mingqing.crown（科举/礼制/文治）；actor.mingqing.local-officials（守令/州县学）；actor.mingqing.peasants（安民/轻徭话语，条件性）
- **rivals**: actor.mingqing.crown（皇权/重典/文字狱）；宦官/厂卫/权臣（后）；士大夫内部党争/道学/心学/考据（后）；豪强/商人/佛教/教门（部分）
- **evidence**（1 项）

### ev.actor.mingqing.literati
- **id**: ev.actor.mingqing.literati
- **statement**: 明初儒生/士大夫/科举（1370开科）/国子学/州县学/程朱理学/礼法；重典/文字狱/廷杖/皇权；后士绅/宗族/乡约/阳明学/考据/经世/晚清。
- **evidence_status**: attested
- **source_refs**: 《明史》/《明太祖实录》；Mote 1999；Brook 1998

## actor.mingqing.military
- **id**: actor.mingqing.military
- **name**: 开国功臣/武将—卫所/军户/屯田
- **archetype**: ruling_coalition；intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.garrison
- **identity**: 开国功臣/武将/卫所军官/军户/屯田军
- **org**: 大都督府—卫所—军户—屯田（兵农合一）
- **resources**: 军队/卫所/军户；屯田/军粮/军饷；北伐/统一/边防/战功；功臣/官爵/庄田/世袭；军户/军役/屯田

### organization
- **type**: 卫所—军户—屯田
- **reach**: 京师/地方/边疆；1368北伐/统一/卫所/屯田
- **note**: 明初兵农合一/军户世袭/屯田；军户逃亡/占役/屯田被侵/军饷；非现代军队。
- **channels**（3 项）

### 大都督府—卫所—千户/百户
- **name**: 大都督府—卫所—千户/百户

### 军户/军役/屯田
- **name**: 军户/军役/屯田

### 北伐/统一/边防/战功
- **name**: 北伐/统一/边防/战功
- **exit_options**: 功臣被清算/胡惟庸/蓝玉案（后续）；军户逃亡/占役/屯田被侵；战死/贬谪/调任
- **venues**: venue.mingqing.garrison；venue.mingqing.court
- **demands**: 军饷/屯田/军户；功臣/官爵/庄田/世袭；北伐/统一/边防/战功；卫所/军户/军役/屯田自主
- **red_lines**: 裁军/夺军权/清算功臣；军饷/屯田不足/军户逃亡；文臣/皇权/宦官/监军压制（后）；北元/蒙古/倭寇/女真/后金/清
- **posture**: 功臣/卫所—服从皇权—条件性被清算/逃亡/抵抗
- **alliances**: actor.mingqing.crown（北伐/卫所/军户，条件性）
- **rivals**: actor.mingqing.crown（皇权/重典/清算功臣）；actor.mingqing.literati（文臣/言官/兵权）；北元/蒙古/女真/后金/清/倭寇
- **evidence**（1 项）

### ev.actor.mingqing.military
- **id**: ev.actor.mingqing.military
- **statement**: 明初开国功臣/武将/卫所/军户/屯田；北伐/统一/边防；胡惟庸（1380）/蓝玉（1393）/功臣被清算；军户逃亡/占役/屯田被侵；土木堡（1449）/后金/清。
- **evidence_status**: attested
- **source_refs**: 《明史·兵志》/《明太祖实录》；Mote 1999
- **uncertain**: 卫所/军户/屯田/军饷数字/功臣案细节有争议；本包不写具体数字/名单。

## actor.mingqing.local-officials
- **id**: actor.mingqing.local-officials
- **name**: 守令—地方官府—乡里（粮长/里甲—黄册为后续）
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.land-tax；relation.mingqing.shenshi
- **identity**: 守令/知县/府州县官/乡里/粮长（1371后）/里甲—黄册（1381后）
- **org**: 州县—乡里—粮长/里甲—黄册
- **resources**: 垦荒/屯田/田税/徭役/户籍；地方知识/文书/司法/治安；乡里/粮长/里甲/老人（后）；守令/上级/御史台/按察司

### organization
- **type**: 地方官府—乡里—粮长/里甲（后）
- **reach**: 州县—乡里；受中央/士绅/豪强/农民制约
- **note**: 明初粮长/里甲—黄册为后续；隐占/包荒/转嫁/逃亡/执行走样。
- **channels**（3 项）

### 垦荒/屯田/田税/徭役
- **name**: 垦荒/屯田/田税/徭役

### 户籍/田籍/听讼/治安
- **name**: 户籍/田籍/听讼/治安

### 粮长/里甲—黄册（后）
- **name**: 粮长/里甲—黄册（后）
- **exit_options**: 被重典/治罪/贬谪；与豪强/士绅合流；升迁/科举
- **venues**: venue.mingqing.county
- **demands**: 完成垦荒/屯田/田税/徭役/户籍；地方秩序/听讼/治安；乡里/粮长/里甲/豪强利益/惯例
- **red_lines**: 田税/徭役失额/被追赔；隐占/包荒/漏籍被查出；重典/大诰/皇权/御史/士绅弹劾
- **posture**: 国家代理—地方利益掮客；双重性
- **alliances**: actor.mingqing.crown；actor.mingqing.literati/士绅（地方合作/侵蚀）
- **rivals**: 士绅/豪强/寺院/隐占（条件性）；农民/军户/流民（拖欠/逃亡/抵抗）；御史/言官/重典
- **evidence**（1 项）

### ev.actor.mingqing.local
- **id**: ev.actor.mingqing.local
- **statement**: 明初守令/州县/乡里执行垦荒/屯田/田税/徭役/户籍；粮长（1371后）/里甲—黄册（1381）/鱼鳞图册（后）；豪强/隐占/包荒/转嫁见实录/方志。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》/《明太祖实录》；《明会典》；Brook 1998
- **uncertain**: 明初制度时间/数字/地方差异大；本包以条件性表述。

## actor.mingqing.peasants
- **id**: actor.mingqing.peasants
- **name**: 小农/佃农/流民/军户（民户/军户）
- **archetype**: producer

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.land-tax；relation.mingqing.garrison
- **identity**: 民户/小农/佃农/流民/军户/屯田军；主户/佃农/奴婢/佃仆
- **org**: 乡里/里甲—户；军户/屯田；佃农/地主
- **resources**: 田/佃耕/劳力；稻/麦/桑/棉（后）/茶/副业；乡里/家族/宗族（后）/水利；户籍/田籍/军户/屯田

### organization
- **type**: 小农/佃农/军户—乡里/家族
- **reach**: 江南/中原/北方/西南；受官府/地主/军户/屯田/高利贷/重典约束
- **note**: 不是统一“农民阶级”；民户/军户/佃农/流民/奴婢/佃仆差异。
- **channels**（4 项）

### 守令/州县/乡里/粮长/里甲（后）
- **name**: 守令/州县/乡里/粮长/里甲（后）

### 地主/佃租/高利贷
- **name**: 地主/佃租/高利贷

### 军户/屯田/军役
- **name**: 军户/屯田/军役

### 家族/宗族/乡约（后）
- **name**: 家族/宗族/乡约（后）
- **exit_options**: 逃亡/流移/流民；佃农/奴婢/佃仆/军户化；起义/抗争（条件性）；科举/经商/军功（少数）
- **venues**: venue.mingqing.county；venue.mingqing.garrison
- **demands**: 田土/佃耕/水利；轻田税/徭役/军役；免于重典/迁徙/高利贷/地主/官府侵渔；治安/免于战争
- **red_lines**: 夺田/加税/苛役/军役/迁徙；重典/大诰/连坐/廷杖/家族/邻里连带；战争/饥荒/流离；军户/屯田/佃农/奴婢身份压迫
- **posture**: 承担—拖欠/逃亡/抗争/请愿
- **alliances**: 乡里/家族/宗族（互助）；部分士大夫/安民话语（条件性）
- **rivals**: actor.mingqing.local-officials（征收）；士绅/地主/豪强/高利贷；军户/屯田/重典/战争/灾荒
- **evidence**（1 项）

### ev.actor.mingqing.peasants
- **id**: ev.actor.mingqing.peasants
- **statement**: 明初小农/佃农/流民/军户：垦荒/屯田/田税/徭役/军役；里甲—黄册（1381后）/粮长（1371后）；重典/迁徙/连坐；逃亡/流民/起义；自述少。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》/《兵志》；《明太祖实录》；Brook 1998
- **uncertain**: 户口/田亩/租佃/军户/流民数字有争议；农民/女性/军户自述少；本包不写具体数字。

## actor.mingqing.merchants
- **id**: actor.mingqing.merchants
- **name**: 商人/市镇/海商/朝贡贸易（后：白银/一条鞭）
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.mingqing.land-tax；relation.mingqing.shenshi
- **identity**: 行商/坐贾/市镇/海商/朝贡贸易/白银（后）
- **org**: 市镇—行会/牙行—海商/朝贡/白银网络（后）
- **resources**: 丝/瓷/茶/棉/布/粮/银（后）；市镇/墟市/牙行/商路；海商/朝贡/市舶/白银（后）；商业/信用/契约（后）；与官府/士绅/地主/宗族联系

### organization
- **type**: 商人/市镇/海商/朝贡网络
- **reach**: 江南—中原—北方—海疆/海外（后）；1368后海禁/朝贡/一条鞭/白银
- **note**: 非现代公司/资本主义；受海禁/朝贡/专卖/商税/白银（后）限制；1368海禁未行/朝贡未全定。
- **channels**（4 项）

### 市镇/墟市/牙行
- **name**: 市镇/墟市/牙行

### 朝贡/市舶/海商（条件性）
- **name**: 朝贡/市舶/海商（条件性）

### 白银/信用/一条鞭（后）
- **name**: 白银/信用/一条鞭（后）

### 商路/运河/海路
- **name**: 商路/运河/海路
- **exit_options**: 海禁/重税/破产/走私；依附官府/士绅/宗族；海商/海外/移民（后）
- **venues**: venue.mingqing.county（市镇，间接）；venue.mingqing.court（朝贡/市舶，间接）
- **demands**: 市场/贸易安全；海禁/朝贡/市舶/商税/白银/信用（后）；商路/运河/海路/商队；与官府/士绅/宗族合作
- **red_lines**: 海禁/重税/没收/专卖/勒索；战乱/倭寇/盗匪/海难；白银/信用/市场崩溃（后）；官府/权贵/宦官盘剥（后）
- **posture**: 求利—与官府/市场/海路/朝贡/白银互动；条件性走私/官商
- **alliances**: actor.mingqing.crown（朝贡/市舶/商税，条件性）；actor.mingqing.literati（士绅/士大夫/消费/商业）
- **rivals**: 海禁/重税/专卖/官府盘剥；同行/海商/朝贡/走私竞争；倭寇/战乱/海难
- **evidence**（1 项）

### ev.actor.mingqing.merchants
- **id**: ev.actor.mingqing.merchants
- **statement**: 明初市镇/商业/朝贡/市舶/海商（条件性）；明中后期商业/白银/市镇/海商/走私/一条鞭（后）；清广州一口/行商（后）；1368海禁（1371）/一条鞭（1581）未成。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》；《明会典》；Brook 1998；von Glahn 2016
- **uncertain**: 商业/白银/海贸规模/时间有争议；1368明初以朝贡/海禁后为主；本包条件化。
- **relations**（3 项）

## relation.mingqing.land-tax
- **id**: relation.mingqing.land-tax
- **region_id**: OZ-01
- **sector**: 农业/田税—徭役—垦荒
- **type**: 国家/守令—小农/佃农（田税—徭役—垦荒—屯田并存）

### fields
- **possession_control**: 田土私有/官田/屯田/荒田/地主/寺院/小农占有并存；国家以垦荒/屯田/田籍/田税介入；豪强/隐占/包荒。
- **labor_coercion_consent**: 小农/佃农承担田税/徭役/军役/迁徙/屯田；佃租/高利贷；里甲—黄册/粮长（后）；强制与乡里/家族/习俗并用。
- **surplus_extraction**: 田税（夏税/秋粮）/徭役/军役/租/高利贷；屯田/军粮；国家/地主/士绅/宗族/军户分配；一条鞭/白银（后）。
- **exchange_credit_redistribution**: 市场/市镇/墟市/布/米/盐/茶/丝/瓷/银（后）；国家再分配（俸禄/军饷/赈济/水利）；高利贷/典当/土地买卖。
- **membership_exit**: 民户/军户/佃农/流民/奴婢/佃仆身份；可迁徙/逃亡/流民/经商/科举（少数）；里甲—黄册/粮长（后）控制；女性/奴婢受限。
- **legitimation_opposition**: “安民/轻徭/垦荒/复业”话语与田税/徭役/迁徙/重典事实；反对来自逃亡/拖欠/抗争/士大夫批评。
- **terms**: 田税（夏税/秋粮）/徭役/军役；垦荒/屯田/民屯/军屯/复业；佃租/高利贷/土地买卖；里甲—黄册（1381后）/粮长（1371后）；一条鞭（1581后）/白银（后）/摊丁入亩（1712/1723后）

### predominance
- **status**: 主导（农业/田税）；垦荒/屯田/军户/佃农/流民并存；1368明初以垦荒/屯田/田税为主；里甲—黄册/一条鞭为后续
- **basis**: 《明史·食货志》/《明太祖实录》/《明会典》；Brook/von Glahn。

### coexistence
- **with**: relation.mingqing.garrison / relation.mingqing.shenshi
- **mode**: 并存/互嵌（军户/屯田/士绅/宗族/商业）
- **reversal_paths**: 豪强/隐占/包荒/高利贷/逃亡→流民/佃农化/军户逃亡；一条鞭/摊丁入亩/改革可调整（后，条件性）；明末/清/近代土地/税制变化
- **recent_changes**: 1368明初垦荒/屯田/田税；1381里甲—黄册；1581一条鞭；1712/1723摊丁入亩（清）；1840后晚清

### settlement
- **region**: OZ-01
- **register**: grain_tax

#### rates
- **extraction**: 0.3
- **incentive**: 0.5
- **coercion**: 0.2
- **requires**: fact.mingqing.land-recovery
- **note**: 期结算示意：田税/佃租/徭役的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（2 项）

### 《明史·食货志》/《明太祖实录》/《明会典》
- **label**: 《明史·食货志》/《明太祖实录》/《明会典》
- **note**: 田税/徭役/垦荒/屯田/里甲—黄册/一条鞭；国家/士大夫视角。

### Brook 1998; von Glahn 2016; Mote 1999
- **label**: Brook 1998; von Glahn 2016; Mote 1999
- **note**: 明代经济/商业/财政/社会；估算/争议。

## relation.mingqing.garrison
- **id**: relation.mingqing.garrison
- **region_id**: OZ-01
- **sector**: 军事—军户—屯田
- **type**: 卫所—军户—屯田（兵农合一/军役世袭）

### fields
- **possession_control**: 卫所/军户/屯田由大都督府/卫所/军官/国家控制；军户世袭/屯田；屯田/军饷/军役；军官/占役/屯田被侵。
- **labor_coercion_consent**: 军户世袭/军役/屯田/操练/戍边/征伐；强制/世袭/逃亡/占役/抵抗并存；军户/军官/国家/文臣/皇权。
- **surplus_extraction**: 屯田/军粮/军饷/军役/军户；国家/军官/卫所/军户；屯田/军饷/财政/北伐/边防。
- **exchange_credit_redistribution**: 屯田/军粮/军饷/盐引（后）/开中法（后）/粮草/马匹/兵器；国家/商人/军户/卫所。
- **membership_exit**: 军户世袭/军役/屯田；可逃亡/占役/升军官/科举（少数）；军户/民户/军官/国家控制；女性/家属受限。
- **legitimation_opposition**: “兵农合一/卫所/屯田/自给/卫国/北伐”话语；反对来自军户逃亡/占役/屯田被侵/军饷不足/军官/文臣/皇权。
- **terms**: 卫所/军户/军役/世袭；屯田/军屯/军粮/军饷；北伐/统一/边防/戍边；军官/占役/屯田被侵/军户逃亡；开中法/盐引（后）

### predominance
- **status**: 明初主导（军事—军户—屯田）；1368后卫所/军户/屯田；明中后期募兵/军饷/卫所败坏（后）
- **basis**: 《明史·兵志》/《明太祖实录》；Mote。

### coexistence
- **with**: relation.mingqing.land-tax
- **mode**: 并存（军户/民户；屯田/民田；军役/田税）
- **reversal_paths**: 军户逃亡/占役/屯田被侵/军饷不足→卫所败坏/募兵（后）；北伐/边防/土木堡/后金/清压力→军制/财政危机；清/绿营/八旗（后）
- **recent_changes**: 1368卫所/军户/屯田；北伐/统一/边防；1449土木堡；明中后期募兵/军饷；清八旗/绿营（后）
- **sources**（2 项）

### 《明史·兵志》/《明太祖实录》
- **label**: 《明史·兵志》/《明太祖实录》
- **note**: 卫所/军户/屯田/军役/北伐/边防；国家/士大夫视角。

### Mote 1999; von Glahn 2016
- **label**: Mote 1999; von Glahn 2016
- **note**: 明代军事/财政/国家；估算/争议。

## relation.mingqing.shenshi
- **id**: relation.mingqing.shenshi
- **region_id**: OZ-01
- **sector**: 士绅—宗族—乡约—地方
- **type**: 士绅/宗族—小农/佃农/乡里（地方秩序—隐占/转嫁并存）

### fields
- **possession_control**: 士绅/宗族/地主/乡约/祠堂/族田/书院/地方控制；国家/守令/里甲—黄册（后）/粮长（后）；1368士绅/宗族尚未如明中后期发达（条件性）。
- **labor_coercion_consent**: 佃农/奴婢/佃仆/宗族成员/乡约/礼教；租/役/债/庇护/宗族；士绅/宗族/国家/地方。
- **surplus_extraction**: 地租/高利贷/宗族/族田/书院/乡约/隐占/转嫁；国家田税/徭役/里甲—黄册（后）/粮长（后）。
- **exchange_credit_redistribution**: 宗族/族田/义庄/书院/乡约/地方市场/高利贷；国家/士绅/宗族/小农/佃农。
- **membership_exit**: 士绅/宗族/乡约/科举/功名/官职；小农/佃农/奴婢/佃仆/宗族成员；可科举/经商/迁徙/逃亡（受限）；女性/奴婢受限。
- **legitimation_opposition**: “礼法/宗族/乡约/孝悌/教化/安民”与隐占/转嫁/高利贷/身份压迫；反对来自农民/佃农/奴婢/流民/士大夫批评。
- **terms**: 士绅/宗族/祠堂/族谱/族田/义庄（后）；乡约/礼教/孝悌/教化（后）；佃农/奴婢/佃仆/租/高利贷；隐占/转嫁/包荒/里甲—黄册/粮长（后）；科举/功名/官绅

### predominance
- **status**: 1368明初尚在形成（士绅/宗族/乡约为明中后期—清发展）；作为条件性关系；国家/守令/乡里/士大夫已存
- **basis**: 《明史》/《明会典》；Brook；Mote。

### coexistence
- **with**: relation.mingqing.land-tax
- **mode**: 互嵌（士绅/宗族/乡约—田税/徭役/地方秩序与隐占）
- **reversal_paths**: 士绅/宗族/乡约扩张→地方秩序/礼教/隐占/转嫁；国家/改革/战乱可削弱；清/近代/革命/土地改革（后）
- **recent_changes**: 1368明初士大夫/乡里；15—16世纪士绅/宗族/乡约/书院；明中后期—清；晚清/近代
- **sources**（2 项）

### 《明史》/《明会典》/方志/族谱
- **label**: 《明史》/《明会典》/方志/族谱
- **note**: 士绅/宗族/乡约/地方；士大夫/宗族视角。

### Brook 1998; Mote 1999
- **label**: Brook 1998; Mote 1999
- **note**: 明代社会/地方/士绅/商业；地方/农民/女性视角有限。
- **institutions**（3 项）

## institution.mingqing.garrison
- **id**: institution.mingqing.garrison
- **type**: 卫所—军户—屯田（兵农合一）
- **carrier**: 皇帝/大都督府/卫所军官/军户
- **rules**: 卫所/千户/百户/军户；军户世袭/军役/屯田/操练/戍边/征伐。；军屯/民屯/屯田/军粮/军饷；兵农合一/自给；军官/占役/屯田被侵/军户逃亡（条件性）。；明初北伐/统一/边防；后土木堡（1449）/募兵/军饷/卫所败坏（后）；清八旗/绿营（后）。
- **resources**: 卫所/军户/军役；屯田/军粮/军饷；军官/军职/世袭；北伐/边防/战功
- **venue_refs**: venue.mingqing.garrison
- **creation_conditions**: fact.mingqing.ming-founded；fact.mingqing.garrison
- **evidence**（1 项）

### ev.inst.mingqing.garrison
- **id**: ev.inst.mingqing.garrison
- **statement**: 明初卫所/军户/屯田；兵农合一/军户世袭/屯田自给；北伐/统一/边防；军户逃亡/占役/屯田被侵；1449土木堡；明中后期募兵/军饷。
- **evidence_status**: attested
- **source_refs**: 《明史·兵志》/《明太祖实录》；Mote 1999
- **uncertain**: 卫所/军户/屯田/军饷数字/时间有争议；本包不写具体数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 军官/勋贵/卫所把军户/屯田当私属/占役/侵吞
- **who_benefits**: 军官/勋贵/卫所
- **who_bears**: 军户/屯田军/国家
- **evidence**: 《明史·兵志》/实录；屯田被侵/占役
- **consequence**: 军户逃亡/屯田败坏/军饷不足/卫所败坏；募兵/军饷改革（后）。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家以军户世袭/屯田/军职/战功回报军户/军官
- **who_benefits**: 国家/军官/军户（条件性）
- **who_bears**: 军户/军户家属/民户
- **evidence**: 卫所/屯田/军役
- **consequence**: 兵源/屯田/边防；军户世袭/逃亡/负担。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 明中后期/清以募兵/营兵/八旗/绿营取代/改造卫所
- **who_benefits**: 国家/将领/募兵/八旗
- **who_bears**: 军户/旧卫所/农民
- **evidence**: 《明史·兵志》/《清史稿》
- **consequence**: 卫所名存实亡/募兵/军饷/财政；清八旗/绿营。
- **corruption**（1 项）

#### corruption
- **trigger**: 军户逃亡/占役/屯田被侵/军饷不足/军官腐败
- **who_benefits**: 军官/勋贵/豪强
- **who_bears**: 军户/士兵/国家
- **evidence**: 《明史·兵志》/实录
- **consequence**: 卫所败坏/战斗力/边防/财政危机；土木堡/辽东/后金/清。

## institution.mingqing.bureaucracy
- **id**: institution.mingqing.bureaucracy
- **type**: 皇帝—中书省—六部—御史台—地方官（明初；1380后废丞相/锦衣卫为后续）
- **carrier**: 皇帝/中书省/六部/御史台/地方官
- **rules**: 明初承元/宋制：皇帝—中书省—六部—御史台/大都督府/地方官；1380年废中书省/丞相、六部直属皇帝（后续）。；重典/大明律/大诰/监察/御史台/按察司；锦衣卫（1382后）/厂卫（后）；皇权/官僚/士大夫/言官。；科举/国子学/州县学/礼法/程朱理学；士大夫/文官/言路/党争（后）；锦衣卫/宦官（后）。
- **resources**: 皇帝/中书省/六部/御史台；律令/大诰/监察/锦衣卫（后）；科举/官职/俸禄；地方官/守令/乡里
- **venue_refs**: venue.mingqing.court；venue.mingqing.county
- **creation_conditions**: fact.mingqing.ming-founded；fact.mingqing.heavy-law
- **evidence**（1 项）

### ev.inst.mingqing.bureau
- **id**: ev.inst.mingqing.bureau
- **statement**: 明初皇帝—中书省—六部—御史台—地方官；1380废中书/丞相；大明律/大诰/重典/监察/锦衣卫（后）；科举/国子学/程朱理学/礼法。
- **evidence_status**: attested
- **source_refs**: 《明史·职官志》/《刑法志》/《明太祖实录》；《大明律》/《大诰》；Mote 1999
- **uncertain**: 明初官制/时间/重典/锦衣卫细节有争议；本包以条件性表述。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 皇权/宦官/厂卫/权臣/内阁（后）把持官僚/监察/言路
- **who_benefits**: 皇帝/宦官/权臣/厂卫
- **who_bears**: 士大夫/官僚/民众/国家
- **evidence**: 《明史》/实录；宦官/厂卫/党争
- **consequence**: 官僚/监察/言路败坏；士大夫/党争/文字狱；政治恐怖/腐败。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 皇权以科举/官职/礼制/宽政吸纳士大夫/官僚；以重典/监察/锦衣卫震慑
- **who_benefits**: 皇帝/士大夫/官僚（条件性）
- **who_bears**: 农民/军户/被重典者/士大夫
- **evidence**: 科举/国子学/大明律/大诰
- **consequence**: 文治/官僚/科举/礼法；皇权/重典/士大夫冲突；党争（后）。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 阳明学/考据/经世/晚清变法重新解释官僚/科举/礼法/皇权
- **who_benefits**: 阳明学者/考据/经世/改革派
- **who_bears**: 科举/官僚/皇权/旧学
- **evidence**: 阳明学/考据/经世/晚清
- **consequence**: 科举/礼法/皇权受批评/改革（后）；1905废科举属20世纪扩展（W4+）。
- **corruption**（1 项）

#### corruption
- **trigger**: 重典/大诰/皇权/宦官/厂卫/党争/贪腐
- **who_benefits**: 皇权/宦官/权臣/贪吏/告发者
- **who_bears**: 士大夫/官僚/民众/家属
- **evidence**: 《明史》/实录；重典/大诰/党争
- **consequence**: 政治恐怖/士大夫离心/官僚腐败/言路堵塞；明中后期危机。

## institution.mingqing.exam
- **id**: institution.mingqing.exam
- **type**: 科举—国子学—州县学（1370开科；程朱理学/礼法）
- **carrier**: 皇帝/儒生/士大夫/国子学/州县学
- **rules**: 科举（1370开科）/国子学/州县学/书院（后）；进士/举人/生员；程朱理学/四书五经/八股（后）；1368明初尚未全定。；士大夫/文官/言路/礼法；科举/荐举/门荫/学校；士绅/宗族/乡约（后）；不是现代文官考试/平等。；斥佛/道/教门（部分）；程朱理学/礼法/忠孝/华夷；阳明学（后）/考据（后）。
- **resources**: 科举/官职/俸禄；程朱理学/经学/礼法；国子学/州县学/书院（后）/书籍
- **venue_refs**: venue.mingqing.court；venue.mingqing.county
- **creation_conditions**: fact.mingqing.ming-founded；fact.mingqing.han-restoration
- **evidence**（1 项）

### ev.inst.mingqing.exam
- **id**: ev.inst.mingqing.exam
- **statement**: 1370年明开科；国子学/州县学；程朱理学/四书五经/礼法；八股（后）；士大夫/文官/言路/士绅/宗族；1380后/永乐后继续。
- **evidence_status**: attested
- **source_refs**: 《明史·选举志》/《明太祖实录》；Mote 1999；Elman 2000（W1 来源）
- **uncertain**: 科举/国子学/州县学/八股时间/规模有争议；本包以条件性表述。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 士绅/宗族/官绅/党争把持科举/学校/乡约
- **who_benefits**: 士绅/宗族/官绅/党争派别
- **who_bears**: 平民/军户/佃农/女性/奴婢/商人
- **evidence**: 《明史·选举志》/方志/族谱
- **consequence**: 科举/学校/士绅/宗族成为身份/派别再生产；社会流动受限。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家以科举/国子学/礼制/程朱理学吸纳士大夫/士绅/地方
- **who_benefits**: 皇帝/士大夫/士绅/宗族
- **who_bears**: 农民/军户/女性/奴婢/教门
- **evidence**: 科举/学校/礼教/乡约
- **consequence**: 文治/士大夫/士绅/宗族/乡约；地方秩序/礼教；排除/压迫。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 阳明学/考据/经世/晚清改革重新解释科举/程朱/礼法
- **who_benefits**: 阳明学者/考据/经世/改革派
- **who_bears**: 科举/程朱/旧学/士绅
- **evidence**: 阳明学/考据/经世/晚清
- **consequence**: 科举/程朱/礼法受批评/改革；1905废科举（W4+扩展）；不是“儒家静态”。
- **corruption**（1 项）

#### corruption
- **trigger**: 科举舞弊/官绅/党争/文字狱/八股/脱离实务
- **who_benefits**: 官绅/派别/权臣
- **who_bears**: 寒门/平民/军户/国家
- **evidence**: 《明史》/《清史稿》；科举/党争/文字狱
- **consequence**: 选官/士大夫/文治失真；实学/经世/改革/废科举（后）。
- **venues**（3 项）

## venue.mingqing.court
- **id**: venue.mingqing.court
- **name**: 朝堂/中书省—六部—御史台—地方官（明初应天/南京）
- **who_enters**: 皇帝/皇太子；中书省/丞相/六部/御史台/大都督府；开国功臣/武将/士大夫/言官；地方官/守令（间接）
- **procedure**: 朝议/诏令/中书省—六部—御史台—皇帝裁断；重典/大诰/监察/锦衣卫（后）；科举/礼制/文治/谏诤/党争（后）
- **veto_points**: 皇帝/皇权；中书省/六部/御史台/功臣/士大夫；北元/蒙古/女真/后金/清/列强；重典/皇权/士大夫/民众冲突
- **scope**: 立法/官制/财政/军事/外交/科举/礼制/人事/司法

### records_leakage
- **records**: 《明史》/《明太祖实录》/《明会典》/奏议/大诰
- **leakage**: 宫廷秘事/重典/文字狱/党争/宦官/厂卫经传闻/文集；军户/农民/女性少
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.mingqing.court
- **id**: ev.venue.mingqing.court
- **statement**: 明初中书省/六部/御史台/皇帝；1380废中书/丞相；重典/大诰；《明史》/《明太祖实录》记载。
- **evidence_status**: attested
- **source_refs**: 《明史》/《明太祖实录》；Mote 1999
- **notes**: 不是现代议会/公共舆论；言官/清议不是现代公民社会；重典/廷杖/文字狱。

## venue.mingqing.garrison
- **id**: venue.mingqing.garrison
- **name**: 卫所—屯田（军户/军官/屯田军）
- **who_enters**: 大都督府/卫所军官/千户/百户；军户/屯田军/军余；地方官/文臣/监军（条件性）；军粮/军饷/屯田/民屯/军屯
- **procedure**: 军户世袭/军役/屯田/操练/戍边/征伐；屯田/军粮/军饷/开中法（后）/盐引（后）；卫所/军官/军户/国家
- **veto_points**: 军户逃亡/占役/屯田被侵；军官/勋贵/卫所侵吞；军饷/屯田不足/战争/土木堡/后金/清
- **scope**: 军事/军户/屯田/军饷/边防/北伐

### records_leakage
- **records**: 《明史·兵志》/《明太祖实录》/卫所文书/军籍
- **leakage**: 占役/屯田被侵/军户逃亡/军饷不足；军户/士兵自述少
- **active_when**: fact.mingqing.garrison
- **evidence**（1 项）

### ev.venue.mingqing.garrison
- **id**: ev.venue.mingqing.garrison
- **statement**: 明初卫所/军户/屯田；兵农合一/军户世袭/屯田自给；北伐/统一/边防；军户逃亡/占役/屯田被侵。
- **evidence_status**: attested
- **source_refs**: 《明史·兵志》/《明太祖实录》；Mote 1999

## venue.mingqing.county
- **id**: venue.mingqing.county
- **name**: 州县—乡里—粮长/里甲—黄册（1381后为后续）
- **who_enters**: 守令/知县/府州县官；乡里/里老/粮长（1371后）/里甲（1381后）；土绅/地主/豪强/寺院（交涉/隐占）；小农/佃农/流民/军户（纳税/徭役/诉讼/逃亡）
- **procedure**: 垦荒/屯田/田税/徭役/户籍；里甲—黄册（1381后）/粮长（1371后）/鱼鳞图册（后）；听讼/治安/赈济/水利/礼教/乡约（后）
- **veto_points**: 豪强/士绅/隐占/包荒/转嫁；农民/军户/流民逃亡/拖欠/抗争；重典/御史/皇权/战争/灾荒
- **scope**: 田税/徭役/垦荒/屯田/户籍/司法/治安/礼教

### records_leakage
- **records**: 田籍/户籍/黄册（后）/鱼鳞图册（后）/州县文书/实录/方志
- **leakage**: 隐占/漏籍/包荒/包税/私弊；农民/军户/女性多经官府/士大夫记录
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.mingqing.county
- **id**: ev.venue.mingqing.county
- **statement**: 明初州县/守令/乡里；垦荒/屯田/田税/徭役；粮长（1371后）/里甲—黄册（1381后）/鱼鳞图册（后）；豪强/隐占/包荒/转嫁。
- **evidence_status**: attested
- **source_refs**: 《明史·食货志》/《明太祖实录》/《明会典》；Brook 1998
- **traditions**（3 项）

## tradition.mingqing.ru-law
- **id**: tradition.mingqing.ru-law
- **local_name**: 程朱理学—礼法/明刑弼教（四书五经/家礼/宗族）
- **category**: classics

### provenance
- **period**: 宋元—明清（14—20世纪）
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01

### texts
- **oral**: 经筵/州县学/书院/乡约/礼教
- **written**: 《四书章句集注》/《五经》；《朱子家礼》/《大明律》/《大诰》；《性理大全》（后）/《明会典》
- **symbols**: 文庙/国子学/州县学/书院；礼法/明刑弼教/孝悌/忠君；宗族/祠堂/乡约/族谱（后）
- **concepts**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law；term.early.minben；程朱理学/礼法/明刑弼教
- **carriers**: 皇帝/士大夫；国子学/州县学/书院儒者；家族/宗族/乡约/乡绅（后）；科举考生
- **institutions**（2 项）

### 科举/国子学/州县学/书院（后）
- **name**: 科举/国子学/州县学/书院（后）

### 礼部/礼法/宗族/乡约（后）
- **name**: 礼部/礼法/宗族/乡约（后）

### status
- **state**: 官学/科举/礼法/士大夫/宗族；阳明学/考据/经世/晚清改革/近代批评并存；不是“儒家静态/专制”
- **evidence**: 《明史》/《明会典》/《大明律》；Mote/Brook/Elman（W1 来源）。
- **reinterpretation_evidence**: 明初程朱理学/科举/国子学/州县学/礼法/明刑弼教；朱元璋/大诰/大明律/礼制；士大夫/言官。；明中后期阳明心学（王阳明 1472—1529）/讲学/泰州学派；明清之际/清考据/经世/乾嘉/晚清改革/近代批评。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: mingqing.ru
- **locale**: 明清
- **original**: 程朱理学/宋学
- **translated**: 明初官学/礼法/科举/宗族/乡约

#### period
- **start_year**: 1368
- **end_year**: 1912
- **carriers**: 皇帝/士大夫/宗族
- **note**: 明代/清代本土制度/礼法/科举/宗族；非简单“宋学复刻”。
- **sources**（2 项）

### 《明史》/《明会典》/《大明律》/《大诰》
- **label**: 《明史》/《明会典》/《大明律》/《大诰》
- **note**: 程朱理学/科举/礼法/重典；国家/士大夫视角。

### Mote 1999; Brook 1998; Elman 2000
- **label**: Mote 1999; Brook 1998; Elman 2000
- **note**: 明清士大夫/科举/经学/社会；批判“儒家静态”。
- **linked_currents**: current.mingqing.restoration；current.mingqing.heavy-law；current.mingqing.yangming；current.mingqing.kaozheng
- **misreadings**（2 项）

### misreadings
- **note**: 不能把程朱理学/明清礼法写成静态/铁板/“儒家专制”；阳明学/考据/经世/实学/晚清改革/近代批评并存。

### misreadings
- **note**: 不能把“明刑弼教/重典/礼法”当现代法治/人权；皇权/连坐/严刑/身份/家族/性别不平等。

### reachability
- **rarity**: common
- **basis**: 1368年明初即具条件（明开国/程朱理学/科举/礼法）；后经阳明学/考据/经世/晚清
- **path**: seat.east-asia-core.ming-qing 1368 初始传统
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1912

## tradition.mingqing.huayi
- **id**: tradition.mingqing.huayi
- **local_name**: 华夷—正统/复汉（《春秋》/北伐檄文/复汉官威仪）
- **category**: philosophy

### provenance
- **period**: 宋元—明清（14—20世纪）
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01

### texts
- **oral**: 朝议/诏令/讲学/民间
- **written**: 《春秋》/《春秋胡传》；朱元璋北伐檄文（1367：“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”）；《明太祖实录》/明清“华夷”/“正统”论述
- **symbols**: 华夷/正统/复汉官威仪/衣冠/礼乐；北伐/恢复中华/立纲陈纪；明/清/民国“中国”/民族论述（后）
- **concepts**: 华夷/正统/天命；驱逐胡虏/恢复中华（1367）；复汉官威仪/衣冠/礼乐；宗藩/朝贡/封贡（后）；中国/中华/民族（近代转型）
- **carriers**: 皇帝/士大夫；北伐军/红巾/明初士人；朝鲜/越南/日本/琉球（汉字/华夷/册封）；近代知识人/革命派（后）
- **institutions**（2 项）

### 皇帝/朝廷/礼部/宗藩/朝贡
- **name**: 皇帝/朝廷/礼部/宗藩/朝贡

### 科举/士大夫/书院/史书
- **name**: 科举/士大夫/书院/史书

### status
- **state**: 明初以“驱逐胡虏/恢复中华/复汉官威仪”开国；后经明/清“华夷/正统/小中华/反清/近代民族”变化；不是现代民族主义/种族主义
- **evidence**: 北伐檄文/《明太祖实录》/《明史》；Mote。
- **reinterpretation_evidence**: 1367年朱元璋北伐檄文“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”；1368开国/复汉官威仪/衣冠/礼乐/礼法。；明/清：华夷/正统/朝贡/宗藩/封贡；朝鲜/越南/日本/琉球“小中华/华夷”；清“满蒙藏/中国”/晚清“民族/中国”/革命/反满（后）。；近代：孙中山/革命派“驱除鞑虏，恢复中华”（1905? 1905同盟会; 1911/1912）与“五族共和”；不是1368已有现代民族主义。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: mingqing.huayi
- **locale**: 明清
- **original**: 华夷/春秋/正统
- **translated**: 复汉官威仪/恢复中华/小中华/近代民族

#### period
- **start_year**: 1368
- **end_year**: 1912
- **carriers**: 皇帝/士大夫/朝鲜/越南/日本/近代知识人
- **note**: 从华夷/正统到近代“民族/中国”的转型；不是现代民族主义自古。
- **sources**（2 项）

### 《明太祖实录》/北伐檄文（1367）/《明史》
- **label**: 《明太祖实录》/北伐檄文（1367）/《明史》
- **note**: 华夷/正统/复汉/北伐；皇帝/士大夫视角。

### Mote 1999; Seth/Cumings（W1 来源，朝鲜/东北亚比较）
- **label**: Mote 1999; Seth/Cumings（W1 来源，朝鲜/东北亚比较）
- **note**: 华夷/小中华/朝贡/明清；评价/转型争议。
- **linked_currents**: current.mingqing.restoration
- **misreadings**（2 项）

### misreadings
- **note**: 不能把“驱逐胡虏/恢复中华/华夷”当现代民族主义/种族主义；是14世纪华夷/正统/反元/复汉官威仪话语；近代“民族”经翻译/转型。

### misreadings
- **note**: 不能把明/清“中国/华夷/朝贡”当单一/静态；有地域/阶层/朝鲜/越南/日本/满洲/蒙古/藏/回/近代民族等不同立场。

### reachability
- **rarity**: common
- **basis**: 1368年明初开国/北伐/复汉官威仪；后经明清/近代
- **path**: seat.east-asia-core.ming-qing 1368 初始传统
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1912

## tradition.mingqing.buddhism-popular
- **id**: tradition.mingqing.buddhism-popular
- **local_name**: 佛教—道教—民间教门（白莲/明尊/弥勒下生）
- **category**: religion

### provenance
- **period**: 宋元—明清（14—20世纪）
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01

### texts
- **oral**: 寺院/道观/教门/宝卷/口传
- **written**: 佛/道藏/宝卷/教门经卷/白莲/明尊/弥勒
- **symbols**: 佛/道/白莲/明尊/弥勒/宝卷；寺院/道观/教门/香会；弥勒下生/明王/救劫
- **concepts**: 因果/业/报应/轮回；白莲/明尊/弥勒/救劫/末劫；寺院/道观/教门/香会/信众
- **carriers**: 僧/道/教门/信众；红巾/明初/民间/女性/农民；国家/士大夫（护持/限制/镇压）
- **institutions**（2 项）

### 寺院/道观/教门/香会
- **name**: 寺院/道观/教门/香会

### 度牒/僧道司/禁令/镇压（国家）
- **name**: 度牒/僧道司/禁令/镇压（国家）

### status
- **state**: 佛/道/民间教门广存；明初护持/限制/禁令（白莲/明尊/弥勒等被禁? 条件性）；红巾/明初/民间/女性/农民；士大夫/国家批评/镇压；不是“宗教”铁板
- **evidence**: 《明太祖实录》/《明史》；Mote；白莲/明尊/弥勒/宝卷研究。
- **reinterpretation_evidence**: 元末红巾/白莲/明尊/弥勒下生/“明王出世”；朱元璋/明初与红巾/明教/白莲关系复杂；明初禁令/限制/护持佛道。；明/清：佛/道/民间教门/宝卷/香会/女性/农民；国家/士大夫批评/镇压（如明末/清教门起事，条件性）；晚清/近代。
- **sources**（2 项）

### 《明太祖实录》/《明史》/白莲/明尊/弥勒/宝卷研究
- **label**: 《明太祖实录》/《明史》/白莲/明尊/弥勒/宝卷研究
- **note**: 佛/道/教门/红巾/明初/禁令；国家/士大夫/教门视角。

### Mote 1999; Brook 1998
- **label**: Mote 1999; Brook 1998
- **note**: 明清宗教/民间/社会/文化。
- **misreadings**（2 项）

### misreadings
- **note**: 不能把佛/道/民间教门写成“宗教”铁板/“迷信/邪教”；有宗派/地区/阶层/性别/国家/民间差异；白莲/明尊/弥勒/宝卷/香会。

### misreadings
- **note**: 不能把明初写成“儒家统一/无宗教”；佛道/教门/民间/女性/农民/国家/士大夫互动；斥佛/禁令/镇压与护持并存。

### reachability
- **rarity**: common
- **basis**: 1368年明初佛/道/教门/民间广存；红巾/明尊/白莲/弥勒/宝卷
- **path**: seat.east-asia-core.ming-qing 1368 初始传统
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1912
- **currents**（3 项）

## current.mingqing.restoration
- **id**: current.mingqing.restoration

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1368
- **band_id**: B3
- **seat**: seat.east-asia-core.ming-qing
- **society**: 明初皇帝/北伐军/红巾/士人/民众
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.han-restoration
- **carriers**: actor.mingqing.crown；actor.mingqing.literati；北伐军/红巾/明初士人
- **local_name**: 驱逐胡虏—恢复中华（复汉官威仪）
- **gloss**: 今语注：1367年北伐檄文/1368年明开国以“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”/复汉官威仪/衣冠/礼乐/华夷正统号召反元/开国；是14世纪华夷/正统/复汉话语，不是现代民族主义/种族主义。

### claims
- **authority**: 天命/华夷/正统/复汉官威仪；皇帝/明太祖/士大夫/北伐军；不是现代国家/民族主权。
- **obligation**: 北伐/恢复中华/立纲陈纪/救济斯民；复汉衣冠/礼乐/礼法；士大夫/军民/民众服从/支持；对蒙古/色目/降附者/汉人/南人政策（条件性/复杂）。
- **wealth_labor**: 复汉/安民/垦荒/屯田/田税/徭役；汉地/士大夫/农民/军户；蒙古/色目/元旧制/贵族/寺院/豪强（条件性）；不是现代经济/民族。
- **family_gender**: 复汉礼法/衣冠/家族/宗族/礼教；女性/妻/母/女受礼教/家族/身份约束；蒙古/色目/汉人/南人/女性政策复杂；不是现代性别平等。
- **sacred_ritual**: 天命/华夷/正统/复汉礼乐/祭祀/文庙/佛道/民间；元/蒙古/色目宗教/礼俗（条件性）；不是现代世俗/民族。
- **membership**: 中华/汉人/南人/士大夫/军民；蒙古/色目/元遗民/降附/被征服/边疆；复汉/同化/排斥/合作并存；不是现代民族/公民。

### derived_from
- **tradition_refs**: tradition.mingqing.huayi；tradition.mingqing.ru-law
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **text_refs**: 北伐檄文（1367，“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”）；《明太祖实录》/《明史》；《春秋》/《春秋胡传》
- **triggering_facts**: 元末红巾/民族/阶级/灾荒/元廷腐败；1367北伐檄文/1368明开国；复汉官威仪/衣冠/礼乐/礼法
- **linked_traditions**: tradition.mingqing.huayi；tradition.mingqing.ru-law
- **carriers**: actor.mingqing.crown；actor.mingqing.literati；北伐军/红巾/明初士人
- **organizations**（3 项）

### 皇帝/朝廷/中书省/六部/礼部
- **name**: 皇帝/朝廷/中书省/六部/礼部

### 北伐军/卫所
- **name**: 北伐军/卫所

### 士大夫/科举/书院
- **name**: 士大夫/科举/书院
- **institutions**（3 项）

### 皇帝—六部—礼部
- **name**: 皇帝—六部—礼部

### 卫所/北伐军
- **name**: 卫所/北伐军

### 科举/礼法/文庙
- **name**: 科举/礼法/文庙
- **channels**（4 项）

### 檄文/诏令/朝议
- **name**: 檄文/诏令/朝议

### 北伐/军事/统一
- **name**: 北伐/军事/统一

### 礼法/衣冠/祭祀/文庙/科举
- **name**: 礼法/衣冠/祭祀/文庙/科举

### 史书/文集/民间
- **name**: 史书/文集/民间
- **patrons**（2 项）

### 皇帝/朱元璋/明太祖
- **name**: 皇帝/朱元璋/明太祖

### 士大夫/北伐军/红巾/民众
- **name**: 士大夫/北伐军/红巾/民众
- **actions**（4 项）

### 北伐/驱逐胡虏/恢复中华
- **name**: 北伐/驱逐胡虏/恢复中华

### 复汉官威仪/衣冠/礼乐/礼法
- **name**: 复汉官威仪/衣冠/礼乐/礼法

### 立纲陈纪/救济斯民/垦荒/安民
- **name**: 立纲陈纪/救济斯民/垦荒/安民

### 华夷/正统/朝贡/宗藩（后）
- **name**: 华夷/正统/朝贡/宗藩（后）
- **texts_slogans**: 驱逐胡虏，恢复中华，立纲陈纪，救济斯民；复汉官威仪；华夷/正统/天命；立纲陈纪/救济斯民

### stance_to
- **relation**: 复汉/礼法/士大夫/农民/军户；蒙古/色目/元旧制（条件性）；华夷/正统
- **goal**: 支持“复汉—安民—重典—垦荒”目标
- **policy**: 支持北伐/复汉/礼法/科举/垦荒；条件性支持对蒙古/色目/边疆政策
- **allies**（3 项）

### actor.mingqing.crown
- **name**: actor.mingqing.crown

### actor.mingqing.literati
- **name**: actor.mingqing.literati

### 北伐军/红巾/民众（条件性）
- **name**: 北伐军/红巾/民众（条件性）
- **opponents**（3 项）

### 元廷/北元/蒙古诸部
- **name**: 元廷/北元/蒙古诸部

### 元旧贵族/色目/蒙古/寺院/豪强（部分）
- **name**: 元旧贵族/色目/蒙古/寺院/豪强（部分）

### 士大夫/民众/被征服/边疆（条件性/复杂）
- **name**: 士大夫/民众/被征服/边疆（条件性/复杂）
- **repression**（1 项）

### repression
- **note**: 北伐/反元/复汉；对蒙古/色目/元遗民/降附/边疆/被征服者/异端（条件性）；华夷/正统/同化/排斥；不是现代种族主义。
- **co_optation**（1 项）

### co_optation
- **note**: 以“复汉官威仪/礼乐/礼法/科举/华夷/正统”吸纳士大夫/汉人/南人/红巾/民众；以朝贡/宗藩/册封吸纳朝鲜/越南/琉球/日本（后）；蒙古/色目/降附者合作（条件性）。
- **factions**（4 项）

### 皇帝/明太祖/开国功臣
- **name**: 皇帝/明太祖/开国功臣

### 士大夫/汉人/南人
- **name**: 士大夫/汉人/南人

### 红巾/北伐军/民众（条件性）
- **name**: 红巾/北伐军/民众（条件性）

### 蒙古/色目/元遗民/降附/边疆（条件性）
- **name**: 蒙古/色目/元遗民/降附/边疆（条件性）
- **recent_evidence**: 1367北伐檄文“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”；1368明开国/北伐/大都/元廷北迁。；明初复汉官威仪/衣冠/礼乐/礼法/科举/程朱理学；华夷/正统/朝贡/宗藩（后）。；明/清“华夷/正统/小中华/反清/近代民族”变化；不是现代民族主义自古。
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.han-restoration
- **cannot_if**: fact.mingqing.ming-founded.absent

### status
- **state**: 有组织/国家主导：明初开国/北伐/复汉官威仪/礼法/华夷/正统；后经明清/近代；非现代民族主义/全社会一致
- **evidence**: 北伐檄文/《明太祖实录》/《明史》；Mote。
- **sources**（2 项）

### 北伐檄文（1367）/《明太祖实录》/《明史》
- **label**: 北伐檄文（1367）/《明太祖实录》/《明史》
- **type**: primary
- **note**: 复汉/华夷/正统/开国；皇帝/士大夫视角。

### Mote 1999; Seth/Cumings（W1 来源，朝鲜/东北亚比较）
- **label**: Mote 1999; Seth/Cumings（W1 来源，朝鲜/东北亚比较）
- **type**: secondary
- **note**: 华夷/小中华/朝贡/明清；转型/评价争议。

### reachability
- **rarity**: common
- **basis**: 1368年明初即具条件（ming-founded/han-restoration）
- **path**: seat.east-asia-core.ming-qing 1368 初始思潮
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1912

## current.mingqing.heavy-law
- **id**: current.mingqing.heavy-law

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1368
- **band_id**: B3
- **seat**: seat.east-asia-core.ming-qing
- **society**: 明初皇帝/官僚/功臣/豪强/民众
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.heavy-law
- **carriers**: actor.mingqing.crown；御史台/刑部/大理寺/地方官；士大夫/言官
- **local_name**: 明刑弼教—重典治吏
- **gloss**: 今语注：明初以重典/严刑/《大明律》/《大诰》/监察/廷杖/连坐/族诛等惩贪/治吏/治乱世/立纲陈纪；也带来皇权扩张/恐怖/士大夫/民众/家属代价；不是现代法治/人权。

### claims
- **authority**: 皇帝/皇权/明太祖/御史台/刑部/大理寺；重典/严刑/大诰/皇权；不是现代法治/分权。
- **obligation**: 官吏/豪强/民众/军户/家属服从律令/大诰/里甲/赋役；重典/连坐/族诛/迁徙/廷杖；士大夫/言官/谏诤（条件性）。
- **wealth_labor**: 惩贪/追赃/籍没/抄家/迁民/垦荒/屯田/田税/徭役；皇帝/官僚/豪强/民众/军户；重典/大诰/监控。
- **family_gender**: 家族/宗族/连坐/族诛/籍没/迁徙；女性/妻/母/女/家属受连带/礼教/身份；不是现代个人/性别权利。
- **sacred_ritual**: 礼法/明刑弼教/天命/祖宗/文庙/祭祀；佛/道/民间/教门（护持/限制）；不是现代世俗/宗教。
- **membership**: 官吏/功臣/豪强/民众/军户/士大夫/言官；重典/大诰/连坐/迁徙/籍没；蒙古/色目/汉人/南人/降附/边疆（条件性）；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites；term.early.kinship-ethics
- **text_refs**: 《大明律》/《御制大诰》（1385）/《明太祖实录》；《明史·刑法志》；《大诰》三编/续编/三编（1385—1387）
- **triggering_facts**: 元末吏治/豪强/战乱/腐败；1368明开国/重典/大诰/监察；皇权/功臣/士大夫/农民/军户
- **linked_traditions**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **carriers**: actor.mingqing.crown；御史台/刑部/大理寺/地方官；士大夫/言官/乡里
- **organizations**（3 项）

### 皇帝/中书省/六部/御史台
- **name**: 皇帝/中书省/六部/御史台

### 刑部/大理寺/都察院（后）
- **name**: 刑部/大理寺/都察院（后）

### 锦衣卫/厂卫（后）
- **name**: 锦衣卫/厂卫（后）
- **institutions**（2 项）

### 大明律/大诰/监察
- **name**: 大明律/大诰/监察

### 皇权—六部—御史台/地方官
- **name**: 皇权—六部—御史台/地方官
- **channels**（3 项）

### 律令/大诰/诏令/廷杖/连坐
- **name**: 律令/大诰/诏令/廷杖/连坐

### 监察/御史台/按察司/锦衣卫（后）
- **name**: 监察/御史台/按察司/锦衣卫（后）

### 里甲/乡里/告发/连坐
- **name**: 里甲/乡里/告发/连坐
- **patrons**（1 项）

### 皇帝/明太祖/皇权
- **name**: 皇帝/明太祖/皇权
- **actions**（3 项）

### 重典/严刑/惩贪/大诰/连坐/族诛/迁徙
- **name**: 重典/严刑/惩贪/大诰/连坐/族诛/迁徙

### 废丞相（1380）/锦衣卫（后）/监察
- **name**: 废丞相（1380）/锦衣卫（后）/监察

### 明刑弼教/礼法/教化
- **name**: 明刑弼教/礼法/教化
- **texts_slogans**: 明刑弼教；重典治吏/重典治乱世；《大诰》/《大明律》；立纲陈纪/惩贪

### stance_to
- **relation**: 重典/大诰/监察/连坐/籍没/迁徙；官吏/豪强/民众/军户/家族
- **goal**: 支持“重典—皇权—复汉—安民”目标
- **policy**: 支持重典/大诰/监察/废丞相/锦衣卫（后）；条件性支持宽政/礼教
- **allies**（2 项）

### actor.mingqing.crown
- **name**: actor.mingqing.crown

### 部分士大夫/言官/御史（条件性）
- **name**: 部分士大夫/言官/御史（条件性）
- **opponents**（3 项）

### 贪吏/豪强/功臣/武将（被惩/被清算）
- **name**: 贪吏/豪强/功臣/武将（被惩/被清算）

### 士大夫/言官/民众/家属（被重典/连坐）
- **name**: 士大夫/言官/民众/家属（被重典/连坐）

### 佛/道/教门/异端（部分）
- **name**: 佛/道/教门/异端（部分）
- **repression**（1 项）

### repression
- **note**: 重典/大诰/严刑/连坐/族诛/籍没/迁徙/廷杖/文字狱/锦衣卫（后）；功臣/胡惟庸/蓝玉案（后）；民众/军户/士大夫/家属连带。
- **co_optation**（1 项）

### co_optation
- **note**: 以重典/大诰/监察/皇权震慑/吸纳官吏/士大夫（条件性）；以“明刑弼教/礼法/教化”正当化；以宽政/仁宣（后）调整。
- **factions**（3 项）

### 皇帝/皇权/重典派
- **name**: 皇帝/皇权/重典派

### 士大夫/言官/宽政/礼教（条件性）
- **name**: 士大夫/言官/宽政/礼教（条件性）

### 贪吏/豪强/功臣/武将（被惩/被清算）
- **name**: 贪吏/豪强/功臣/武将（被惩/被清算）
- **recent_evidence**: 1368明开国/重典/大明律；《大诰》（1385）/续编/三编；1380废丞相/胡惟庸；1393蓝玉案；锦衣卫（后）。；仁宣宽政（后）/士大夫/言官/党争；明中后期宦官/厂卫/文字狱；不是“儒家专制”单线。；明/清评价：惩贪/秩序 vs 严刑/连坐/恐怖；有争议。
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.heavy-law
- **cannot_if**: fact.mingqing.ming-founded.absent

### status
- **state**: 有组织/国家主导：皇帝/律令/大诰/监察/重典；后经宽政/宦官/厂卫/党争/士大夫；非现代法治
- **evidence**: 《大明律》/《大诰》/《明史·刑法志》；Mote。
- **sources**（2 项）

### 《大明律》/《御制大诰》/《明太祖实录》/《明史·刑法志》
- **label**: 《大明律》/《御制大诰》/《明太祖实录》/《明史·刑法志》
- **type**: primary
- **note**: 重典/大诰/律令/监察/皇权；皇帝/官僚视角。

### Mote 1999; Brook 1998
- **label**: Mote 1999; Brook 1998
- **type**: secondary
- **note**: 明初政治/制度/社会/文化；评价争议。

### reachability
- **rarity**: common
- **basis**: 1368年明初即具条件（ming-founded/heavy-law）
- **path**: seat.east-asia-core.ming-qing 1368 初始思潮
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1644
- **notes**: 重典/大诰/皇权/连坐/恐怖；不写“专制本质/儒家专制”；写条件/承担者/争议。

## current.mingqing.recovery
- **id**: current.mingqing.recovery

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1368
- **band_id**: B3
- **seat**: seat.east-asia-core.ming-qing
- **society**: 明初皇帝/地方官/小农/流民/军户
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.land-recovery；fact.mingqing.garrison
- **carriers**: actor.mingqing.crown；actor.mingqing.local-officials；actor.mingqing.peasants；actor.mingqing.military
- **local_name**: 安民—垦荒—复业—屯田—卫所
- **gloss**: 今语注：明初招抚流亡/垦荒/复业/民屯/军屯/卫所/军户/水利/农桑，以恢复农业/财政/兵源/户籍/安民；实际有迁徙/屯田/军役/田税/徭役/重典/负担；不是现代“土地改革/发展”。

### claims
- **authority**: 皇帝/朝廷/守令/卫所；垦荒/屯田/卫所/军户/田税/里甲—黄册（后）；不是现代国家/产权。
- **obligation**: 流民/小农/佃农/军户承担垦荒/屯田/田税/徭役/军役/迁徙；地主/士绅/豪强/寺院隐占/包荒；国家/守令/卫所。
- **wealth_labor**: 垦荒/屯田/民屯/军屯/水利/农桑/田税/徭役/军役；小农/流民/军户/佃农；地主/士绅/豪强/寺院；商业/白银（后）。
- **family_gender**: 家族/宗族/户/里甲—黄册（后）；女性/妻/母/女/家属受礼教/家族/身份/迁徙/连坐约束；不是现代性别平等。
- **sacred_ritual**: 礼法/祖先/文庙/佛道/民间/教门；垦荒/屯田/社稷/祭祀/农桑；不是现代世俗/宗教。
- **membership**: 民户/军户/佃农/流民/奴婢/佃仆；里甲—黄册（后）/粮长（后）/卫所/军户；蒙古/色目/降附/边疆（条件性）；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.minben；term.early.customary-law；term.early.ancestor-rites
- **text_refs**: 《明太祖实录》垦荒/屯田/卫所；《明史·食货志》/《兵志》；《明会典》/《教民榜文》
- **triggering_facts**: 元末战乱/流亡/荒田/水利失修；1368明初/垦荒/屯田/卫所/安民；卫所/军户/里甲—黄册（后）/粮长（后）
- **linked_traditions**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **carriers**: actor.mingqing.crown；actor.mingqing.local-officials；actor.mingqing.peasants；actor.mingqing.military
- **organizations**（3 项）

### 皇帝/中书省/六部/户部
- **name**: 皇帝/中书省/六部/户部

### 州县/乡里/粮长（后）/里甲（后）
- **name**: 州县/乡里/粮长（后）/里甲（后）

### 卫所/军户/屯田
- **name**: 卫所/军户/屯田
- **institutions**（2 项）

### 户部—守令—乡里
- **name**: 户部—守令—乡里

### 卫所—军户—屯田
- **name**: 卫所—军户—屯田
- **channels**（3 项）

### 诏令/垦荒/屯田/复业
- **name**: 诏令/垦荒/屯田/复业

### 里甲—黄册（后）/粮长（后）/田籍
- **name**: 里甲—黄册（后）/粮长（后）/田籍

### 卫所/军户/屯田/军粮
- **name**: 卫所/军户/屯田/军粮
- **patrons**（2 项）

### 皇帝/朝廷/户部
- **name**: 皇帝/朝廷/户部

### 地方官/守令/卫所/军户/农民
- **name**: 地方官/守令/卫所/军户/农民
- **actions**（3 项）

### 招抚流亡/垦荒/复业/屯田/民屯/军屯
- **name**: 招抚流亡/垦荒/复业/屯田/民屯/军屯

### 卫所/军户/军役/军粮
- **name**: 卫所/军户/军役/军粮

### 里甲—黄册（后）/粮长（后）/田税/徭役
- **name**: 里甲—黄册（后）/粮长（后）/田税/徭役
- **texts_slogans**: 安民/复业/垦荒；屯田/卫所/军户；轻徭薄赋（话语）/救济斯民；里甲—黄册（后）/粮长（后）

### stance_to
- **relation**: 垦荒/屯田/卫所/军户/田税/徭役/里甲—黄册（后）
- **goal**: 支持“安民—垦荒—屯田—卫所”目标
- **policy**: 支持垦荒/屯田/卫所/军户；条件性支持里甲—黄册/一条鞭/摊丁入亩（后）
- **allies**（3 项）

### actor.mingqing.local-officials
- **name**: actor.mingqing.local-officials

### actor.mingqing.peasants（条件性）
- **name**: actor.mingqing.peasants（条件性）

### actor.mingqing.military（卫所/屯田）
- **name**: actor.mingqing.military（卫所/屯田）
- **opponents**（3 项）

### 豪强/士绅/寺院/隐占（条件性）
- **name**: 豪强/士绅/寺院/隐占（条件性）

### 流民/农民/军户（逃亡/抵抗，部分）
- **name**: 流民/农民/军户（逃亡/抵抗，部分）

### 北元/蒙古/倭寇/女真/后金/清/列强
- **name**: 北元/蒙古/倭寇/女真/后金/清/列强
- **co_optation**（1 项）

### co_optation
- **note**: 以垦荒/屯田/复业/卫所/安民吸纳流民/农民/军户/守令/卫所；以田税/徭役/军役/里甲—黄册（后）征发；豪强/寺院/隐占受抑/合作。
- **factions**（3 项）

### 皇帝/朝廷/户部/守令
- **name**: 皇帝/朝廷/户部/守令

### 小农/流民/军户/佃农
- **name**: 小农/流民/军户/佃农

### 豪强/士绅/寺院/隐占（条件性）
- **name**: 豪强/士绅/寺院/隐占（条件性）
- **recent_evidence**: 1368明初招抚流亡/垦荒/复业/屯田/卫所/军户；水利/农桑/田税/徭役。；1371粮长/1381里甲—黄册/鱼鳞图册（后）；一条鞭（1581）/摊丁入亩（1712/1723）/清（后）；不是1368已发生。；明初/明中后期/清：人口/田亩/田税/屯田/军户/流民/隐占/逃亡；评价争议。
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.land-recovery；fact.mingqing.garrison
- **cannot_if**: fact.mingqing.land-recovery.absent

### status
- **state**: 有组织/国家主导：垦荒/屯田/卫所/军户/田税；后经里甲—黄册/一条鞭/清/摊丁入亩；非现代土地改革/发展
- **evidence**: 《明史·食货志》/《兵志》/《明太祖实录》；Mote/Brook/von Glahn。
- **sources**（2 项）

### 《明太祖实录》/《明史·食货志》/《兵志》/《明会典》
- **label**: 《明太祖实录》/《明史·食货志》/《兵志》/《明会典》
- **type**: primary
- **note**: 垦荒/屯田/卫所/军户/田税/里甲—黄册（后）；国家/士大夫视角。

### Mote 1999; Brook 1998; von Glahn 2016
- **label**: Mote 1999; Brook 1998; von Glahn 2016
- **type**: secondary
- **note**: 明代经济/社会/国家；估算/争议。

### reachability
- **rarity**: common
- **basis**: 1368年明初即具条件（ming-founded/land-recovery/garrison）
- **path**: seat.east-asia-core.ming-qing 1368 初始思潮
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1368；1644
- **currentCandidates**（2 项）

## current.mingqing.yangming
- **id**: current.mingqing.yangming

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1508
- **band_id**: B3
- **seat**: seat.east-asia-core.ming-qing
- **society**: 明中后期士大夫/讲学/书院
- **conditions**: fact.mingqing.yangming
- **carriers**: 王阳明/心学学者/讲学/书院；士大夫/商人/地方/泰州学派（后）
- **local_name**: 阳明心学—致良知
- **gloss**: 今语注：明中后期王阳明（1472—1529）以心即理/致良知/知行合一/满街都是圣人等重释程朱学，讲学/书院/士大夫/商人/地方/泰州学派；不是现代个人主义/自由主义/宗教；也不是1368已存在。

### claims
- **authority**: 心/良知/圣人之学/孔子/孟子/王阳明/讲学；士大夫/书院/地方；不是现代个人/民主。
- **obligation**: 致良知/知行合一/成圣/修身/齐家/讲学/乡约/礼教；士大夫/商人/地方/民众（条件性）；女性/身份/家族受限。
- **wealth_labor**: 重义轻利/良知/职业/商人/士大夫；部分肯定商人/地方/职业/“四民异业而同道”；不反私有土地总体；商业/白银/士绅（后）。
- **family_gender**: 家族/宗族/礼教/女性/身份约束；阳明学/泰州学派/女性/地方（条件性/有限）；不是现代性别平等。
- **sacred_ritual**: 心/良知/圣贤/文庙/书院/讲学/祭祀/礼法；吸收佛/道（心性）但斥异端；不是现代宗教/世俗。
- **membership**: 士大夫/心学学者/书院/商人/地方/泰州学派；佛/道/程朱/异端/女性/农民（条件性/受限）；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics
- **text_refs**: 王阳明《传习录》/《大学问》；《明史·王守仁传》/《明儒学案》
- **formation_schema_ref**: formation.classical.ritual-scholar-reform
- **triggering_facts**: 明中后期程朱/科举/士大夫僵化/商业/白银/士绅/地方；王阳明/讲学/书院/泰州学派
- **linked_traditions**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **carriers**: 王阳明/心学学者/讲学/书院；士大夫/商人/地方/泰州学派（后）
- **organizations**（3 项）

### 书院/讲学/讲会
- **name**: 书院/讲学/讲会

### 心学学者/泰州学派
- **name**: 心学学者/泰州学派

### 士大夫/地方政府/商人
- **name**: 士大夫/地方政府/商人
- **institutions**（2 项）

### 书院/讲学/科举（批评/利用）
- **name**: 书院/讲学/科举（批评/利用）

### 士大夫/家族/乡约
- **name**: 士大夫/家族/乡约
- **channels**（3 项）

### 讲学/书院/讲会/语录/文集
- **name**: 讲学/书院/讲会/语录/文集

### 科举/士大夫/书坊/印刷
- **name**: 科举/士大夫/书坊/印刷

### 商人/地方/家族/乡约
- **name**: 商人/地方/家族/乡约
- **patrons**（2 项）

### 士大夫/心学学者/书院
- **name**: 士大夫/心学学者/书院

### 商人/地方/家族（条件性）
- **name**: 商人/地方/家族（条件性）
- **actions**（3 项）

### 讲学/书院/讲会/致良知
- **name**: 讲学/书院/讲会/致良知

### 批评程朱/科举/空谈
- **name**: 批评程朱/科举/空谈

### 肯定商人/职业/地方/泰州学派（后）
- **name**: 肯定商人/职业/地方/泰州学派（后）
- **texts_slogans**: 心即理/致良知/知行合一；满街都是圣人；四民异业而同道（部分）；讲学/书院

### stance_to
- **relation**: 士大夫/书院/科举/商人/地方/宗族/礼教；批评程朱/空谈
- **goal**: 支持“心学—讲学—士大夫/地方”目标（条件性）
- **policy**: 支持书院/讲学/乡约；条件性批评科举/程朱
- **allies**（2 项）

### 士大夫/心学学者/书院
- **name**: 士大夫/心学学者/书院

### 商人/地方/家族（条件性）
- **name**: 商人/地方/家族（条件性）
- **opponents**（3 项）

### 程朱/官学/科举/保守士大夫
- **name**: 程朱/官学/科举/保守士大夫

### 朝廷/张居正/禁讲学（后，条件性）
- **name**: 朝廷/张居正/禁讲学（后，条件性）

### 佛/道/异端（部分）
- **name**: 佛/道/异端（部分）
- **repression**（1 项）

### repression
- **note**: 明中后期/张居正禁讲学/书院（条件性）；程朱/官学批评；士大夫/心学/泰州学派争议；不是现代政治迫害。
- **co_optation**（1 项）

### co_optation
- **note**: 士大夫/书院/科举/官学吸纳/批评阳明学；阳明学影响明中后期士大夫/商人/地方/泰州学派/日本/朝鲜（后）；不是官学正统。
- **factions**（3 项）

### 阳明心学
- **name**: 阳明心学

### 程朱理学/官学
- **name**: 程朱理学/官学

### 泰州学派/左派（后）
- **name**: 泰州学派/左派（后）
- **recent_evidence**: 王阳明（1472—1529）《传习录》/《大学问》；心即理/致良知/知行合一/满街都是圣人；讲学/书院/泰州学派。；明中后期程朱/科举/士大夫/商业/白银/士绅/地方；阳明学/讲学/书院/商人/地方/泰州学派。
- **appears_if**: fact.mingqing.yangming
- **cannot_if**: fact.mingqing.yangming.absent

### status
- **state**: 候选（1368入场不生成）：明中后期王阳明/心学/讲学/书院/泰州学派；非官学正统；后清/日本/朝鲜影响
- **evidence**: 《传习录》/《明儒学案》/《明史》；Mote/Brook。
- **sources**（2 项）

### 王阳明《传习录》/《大学问》；《明儒学案》/《明史·王守仁传》
- **label**: 王阳明《传习录》/《大学问》；《明儒学案》/《明史·王守仁传》
- **type**: primary
- **note**: 心学/讲学/士大夫；士大夫视角。

### Mote 1999; Brook 1998
- **label**: Mote 1999; Brook 1998
- **type**: secondary
- **note**: 明中后期思想/社会/文化/商业。

### reachability
- **rarity**: rare
- **basis**: 16世纪；1368入场条件 fact.mingqing.yangming=false，不自动生成
- **path**: 需后期条件（yangming）置真；seat year_window [1508,1644]
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1508；1644
- **notes**: 候选思潮（currentCandidates）；不是1368年既有；不写“个人主义/自由主义”。

## current.mingqing.kaozheng
- **id**: current.mingqing.kaozheng

### context
- **region**: OZ-01
- **era**: B4
- **year**: 1700
- **band_id**: B4
- **seat**: seat.east-asia-core.ming-qing
- **society**: 明清之际/清士大夫/考据/经世
- **conditions**: fact.mingqing.kaozheng；fact.mingqing.silver-reform
- **carriers**: 顾炎武/黄宗羲/王夫之/乾嘉学者/经世派（后世追述/学派）；士大夫/书院/书坊/印刷
- **local_name**: 考据—经世致用（明清之际—清）
- **gloss**: 今语注：明清之际顾炎武/黄宗羲/王夫之等与清乾嘉考据/经世学派，以训诂/音韵/考据/经世/天下兴亡/田制/财政回应空谈心性/明亡/清统治；不是现代“科学/启蒙/民族主义/资本主义”，也不是1368已存在。

### claims
- **authority**: 经典/圣人之道/天下/经世/考据/士大夫；皇帝/清廷（条件性）；不是现代民主/科学/民族。
- **obligation**: 经世/考据/实学/天下兴亡/匹夫有责/田制/财政/吏治/边防；士大夫/学者/书院/地方；不是现代公民/民族义务。
- **wealth_labor**: 田制/均田/限田/财政/白银/商业/水利/边防/吏治；地主/士绅/农民/商人/国家；不反君主/私有土地总体；考据/经世。
- **family_gender**: 家族/宗族/礼教/女性/身份约束；明清之际/乾嘉学者/女性（条件性）；不是现代性别平等。
- **sacred_ritual**: 经学/考据/礼学/经世/文庙/书院/祭祀；批评空谈心性/佛道（部分）；不涉现代宗教/世俗。
- **membership**: 士大夫/学者/书院/乾嘉/经世/清官员/地方；满/汉/蒙古/藏/回/边疆（条件性/复杂）；女性/农民/商人/奴婢受限；不是现代民族/公民。

### derived_from
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.minben；term.early.customary-law
- **text_refs**: 顾炎武《日知录》/黄宗羲《明夷待访录》/王夫之《读通鉴论》；乾嘉考据/《四库全书》/经世文编
- **formation_schema_ref**: formation.classical.ritual-scholar-reform
- **triggering_facts**: 明亡/清初/遗民/士大夫反思；程朱/阳明/空谈/科举/八股/明末党争/宦官/农民起义；清乾嘉考据/经世/白银/人口/边疆/晚清危机
- **linked_traditions**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **carriers**: 明清之际/乾嘉/经世学者/士大夫；士大夫/书院/书坊/印刷/官员
- **organizations**（2 项）

### 书院/书坊/士大夫/学派
- **name**: 书院/书坊/士大夫/学派

### 清廷/四库馆/经世/幕府（条件性）
- **name**: 清廷/四库馆/经世/幕府（条件性）
- **institutions**（2 项）

### 书院/科举/四库全书（后）
- **name**: 书院/科举/四库全书（后）

### 士大夫/经世/幕府/地方
- **name**: 士大夫/经世/幕府/地方
- **channels**（3 项）

### 著作/考据/经世书/文集/书坊/印刷
- **name**: 著作/考据/经世书/文集/书坊/印刷

### 书院/讲学/士大夫网络
- **name**: 书院/讲学/士大夫网络

### 幕府/清官员/经世/边疆/财政
- **name**: 幕府/清官员/经世/边疆/财政
- **patrons**（2 项）

### 士大夫/书院/书坊
- **name**: 士大夫/书院/书坊

### 清廷/官员/幕府（条件性）
- **name**: 清廷/官员/幕府（条件性）
- **actions**（3 项）

### 考据/训诂/音韵/经学/史地
- **name**: 考据/训诂/音韵/经学/史地

### 经世/田制/财政/边防/吏治
- **name**: 经世/田制/财政/边防/吏治

### 批评空谈心性/八股/君主/明末党争（部分）
- **name**: 批评空谈心性/八股/君主/明末党争（部分）
- **texts_slogans**: 经世致用/天下兴亡匹夫有责；考据/训诂/实事求是；明夷待访录/日知录/读通鉴论；田制/财政/边防/吏治

### stance_to
- **relation**: 田制/财政/白银/商业/土地/士绅/农民/国家；经世/考据
- **goal**: 支持“考据—经世—改革”目标（条件性）
- **policy**: 支持考据/经世/田制/财政/吏治；条件性支持改革/近代化（后）
- **allies**（2 项）

### 士大夫/学者/书院
- **name**: 士大夫/学者/书院

### 经世派/改革派/清官员（条件性）
- **name**: 经世派/改革派/清官员（条件性）
- **opponents**（3 项）

### 程朱/阳明/空谈心性/八股/旧学（部分）
- **name**: 程朱/阳明/空谈心性/八股/旧学（部分）

### 文字狱/清廷/保守（条件性）
- **name**: 文字狱/清廷/保守（条件性）

### 党争/宦官/明末弊政（批评）
- **name**: 党争/宦官/明末弊政（批评）
- **repression**（1 项）

### repression
- **note**: 清文字狱/禁书/四库禁毁（条件性）；考据/经世多经著作/书院/幕府；不是现代言论自由/科学共同体。
- **co_optation**（1 项）

### co_optation
- **note**: 清廷以四库全书/乾嘉考据/科举/书院吸纳士大夫；经世/今文/晚清改革/近代化（后）；不是现代启蒙/民族主义。
- **factions**（3 项）

### 明清之际遗民/经世（顾/黄/王）
- **name**: 明清之际遗民/经世（顾/黄/王）

### 乾嘉考据
- **name**: 乾嘉考据

### 经世/今文/晚清改革（后）
- **name**: 经世/今文/晚清改革（后）
- **recent_evidence**: 明清之际顾炎武《日知录》/黄宗羲《明夷待访录》/王夫之《读通鉴论》；经世/天下兴亡/田制/财政/君主批评。；清乾嘉考据/训诂/音韵/四库全书；经世/今文/晚清（龚自珍/魏源/康有为等，后）；不是1368已存在。
- **appears_if**: fact.mingqing.kaozheng；fact.mingqing.silver-reform
- **cannot_if**: fact.mingqing.kaozheng.absent

### status
- **state**: 候选（1368入场不生成）：明清之际—清；乾嘉考据/经世；后晚清/近代；非现代科学/启蒙
- **evidence**: 《日知录》/《明夷待访录》/《读通鉴论》/《四库全书》；Mote/von Glahn。
- **sources**（2 项）

### 顾炎武《日知录》/黄宗羲《明夷待访录》/王夫之《读通鉴论》；《四库全书》
- **label**: 顾炎武《日知录》/黄宗羲《明夷待访录》/王夫之《读通鉴论》；《四库全书》
- **type**: primary
- **note**: 考据/经世/明亡反思/清；士大夫视角。

### Mote 1999; von Glahn 2016; Elman 2000（W1 来源）
- **label**: Mote 1999; von Glahn 2016; Elman 2000（W1 来源）
- **type**: secondary
- **note**: 明清之际/清考据/经世/思想/社会；批判“现代化/启蒙”目的论。

### reachability
- **rarity**: rare
- **basis**: 17—18世纪；1368入场条件 fact.mingqing.kaozheng/silver-reform=false，不自动生成
- **path**: 需后期条件（kaozheng/silver-reform）置真；seat year_window [1650,1912]
- **seat_refs**: seat.east-asia-core.ming-qing
- **year_window**: 1650；1912
- **notes**: 候选思潮（currentCandidates）；不是1368年既有；不写“科学/启蒙/民族主义/资本主义”。
- **programs**（3 项）

## programs
- **program_id**: program.mingqing.restoration
- **emic_name**: 驱逐胡虏—恢复中华（复汉官威仪）
- **gloss**: 今语注：1367北伐檄文/1368明开国以“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”/复汉官威仪/衣冠/礼乐/华夷正统号召/建国；是14世纪华夷/正统/复汉话语，不是现代民族主义/种族主义。
- **source_current_refs**: current.mingqing.restoration
- **tradition_refs**: tradition.mingqing.huayi；tradition.mingqing.ru-law
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **diagnosis**: 元末红巾/民族/阶级/灾荒/元廷/豪强/腐败；朱元璋/北伐军/士人/民众以“驱逐胡虏/恢复中华/立纲陈纪/救济斯民”/复汉官威仪开国；元廷北迁/北元。
- **claims**: 北伐/驱逐胡虏/恢复中华/立纲陈纪/救济斯民；复汉官威仪/衣冠/礼乐/礼法/程朱理学；复汉/华夷/正统/天命/朝贡/宗藩（后）；安民/垦荒/重典/卫所/屯田（与重典/安民纲领互补）
- **goals**（3 项）

### goals
- **claim**: 北伐/驱逐胡虏/恢复中华/统一/元廷北迁
- **priority**: 首要
- **note**: 1367北伐檄文/1368明军/大都/元廷北迁；北元/蒙古/各地割据（条件性）。

### goals
- **claim**: 复汉官威仪/衣冠/礼乐/礼法/程朱理学/科举
- **priority**: 首要
- **note**: 1368—；1370开科/国子学/州县学/礼法/文庙。

### goals
- **claim**: 华夷/正统/朝贡/宗藩/册封（后：朝鲜/越南/琉球/日本）
- **priority**: 中
- **note**: 明初/永乐/后；不是现代民族/主权。
- **means**（3 项）

### means
- **means**: 北伐/军事/红巾/士人/民众
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.han-restoration
- **note**: 1368北伐/大都；条件性。

### means
- **means**: 复汉官威仪/礼乐/礼法/程朱理学/科举
- **conditions**: fact.mingqing.han-restoration
- **note**: 礼部/国子学/州县学/科举/文庙。

### means
- **means**: 华夷/正统/朝贡/宗藩/册封（后）
- **conditions**: fact.mingqing.han-restoration
- **note**: 礼部/朝鲜/越南/琉球/日本；朝贡/贸易/战争。

### timetable
- **order**: 1367北伐檄文；1368明开国/北伐/大都/元廷北迁；1370开科/国子学；永乐/迁都/郑和/朝贡（后）；明中后期/清/近代华夷/民族（后）
- **horizons**（3 项）

#### horizons
- **year**: 1367
- **note**: 北伐檄文

#### horizons
- **year**: 1368
- **note**: 明开国

#### horizons
- **year**: 1370
- **note**: 开科
- **note**: 非自动/非现代民族主义；条件/战争/边疆/清朝/近代改变。
- **supporters**: actor.mingqing.crown；actor.mingqing.literati；北伐军/红巾/明初士人
- **bearers**: actor.mingqing.crown；actor.mingqing.literati；礼部/国子学/州县学/士大夫
- **organizations**（3 项）

### 皇帝/中书省/六部/礼部
- **name**: 皇帝/中书省/六部/礼部

### 北伐军/卫所
- **name**: 北伐军/卫所

### 士大夫/科举/书院
- **name**: 士大夫/科举/书院
- **patrons**（2 项）

### 皇帝/朱元璋/明太祖
- **name**: 皇帝/朱元璋/明太祖

### 士大夫/北伐军/红巾/民众
- **name**: 士大夫/北伐军/红巾/民众
- **beneficiaries**: 皇帝/皇权；士大夫/汉人/南人；复汉/礼法/科举/文治；明初国家/卫所/军户/农民（条件性）
- **burden_bearers**: 元廷/北元/蒙古/色目/元遗民（条件性/复杂）；actor.mingqing.peasants（北伐/田税/徭役）；actor.mingqing.military（战争/卫所）；被征服/边疆/异端（条件性）
- **opponents**: 元廷/北元/蒙古诸部；元旧贵族/色目/蒙古/寺院/豪强（部分）；士大夫/民众/被征服/边疆（条件性/复杂）
- **rivals**: 元廷/北元/蒙古/女真/后金/清；士大夫/民众/边疆/近代民族（条件性）

### relations_to_RGP
- **R**: relation.mingqing.land-tax；relation.mingqing.garrison；relation.mingqing.shenshi
- **G**: goal.mingqing.order
- **P**: policy.mingqing.land-recovery；policy.mingqing.garrison；policy.mingqing.census

### conditions
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.han-restoration
- **note**: 1368年条件满足。
- **evidence_refs**（1 项）

### ev.program.mingqing.restoration
- **id**: ev.program.mingqing.restoration
- **statement**: 1367北伐檄文/1368明开国/元廷北迁；复汉官威仪/衣冠/礼乐/礼法/程朱/科举；华夷/正统/朝贡/宗藩（后）；近代民族转型（后）。
- **evidence_status**: attested
- **source_refs**: 《明太祖实录》/北伐檄文/《明史》；Mote 1999
- **status**: organized

### provenance
- **period**: 1368—1912
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01
- **notes**: 不写“现代民族主义/种族主义”；写14世纪华夷/正统/复汉/朝贡/近代转型。

## programs
- **program_id**: program.mingqing.heavy-law
- **emic_name**: 明刑弼教—重典治吏
- **gloss**: 今语注：明初以重典/严刑/《大明律》/《大诰》/监察/连坐/族诛/廷杖/锦衣卫（后）惩贪/治吏/治乱世/立纲陈纪；也带来皇权扩张/恐怖/士大夫/民众/家属代价；不是现代法治/人权。
- **source_current_refs**: current.mingqing.heavy-law
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites；term.early.kinship-ethics
- **diagnosis**: 元末吏治/豪强/战乱/腐败/红巾；明初须重典/惩贪/监察/皇权/立纲陈纪/礼法/程朱；功臣/武将/士大夫/民众/军户。
- **claims**: 重典/严刑/《大明律》/《大诰》/惩贪/治吏/治乱世；监察/御史台/按察司/锦衣卫（后）/废丞相（1380）；明刑弼教/礼法/程朱/教化/士大夫/言官；皇权/连坐/族诛/籍没/迁徙/廷杖（代价）
- **goals**（3 项）

### goals
- **claim**: 重典/严刑/《大明律》/《大诰》/惩贪/治吏
- **priority**: 首要
- **note**: 1368后；1385大诰；重典/连坐/族诛/籍没/迁徙。

### goals
- **claim**: 废丞相（1380）/监察/锦衣卫（后）/皇权集权
- **priority**: 高
- **note**: 1380胡惟庸/废中书省/丞相；锦衣卫（1382后）；厂卫（后）。

### goals
- **claim**: 明刑弼教/礼法/程朱/教化；后仁宣宽政/士大夫/言官
- **priority**: 高
- **note**: 礼法/程朱/士大夫；宽政/党争（后）。
- **means**（3 项）

### means
- **means**: 《大明律》/《大诰》/严刑/连坐/族诛/籍没/迁徙
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.heavy-law
- **note**: 皇帝/刑部/大理寺/御史台/地方官。

### means
- **means**: 监察/御史台/按察司/锦衣卫（后）/废丞相
- **conditions**: fact.mingqing.heavy-law
- **note**: 皇权/监察/厂卫（后）。

### means
- **means**: 明刑弼教/礼法/程朱/教化/士大夫/言官
- **conditions**: fact.mingqing.heavy-law
- **note**: 礼部/国子学/州县学/礼法。

### timetable
- **order**: 1368明开国/重典/大明律；1380胡惟庸/废丞相；1385大诰；1393蓝玉案；仁宣宽政/宦官/厂卫/党争（后）
- **horizons**（3 项）

#### horizons
- **year**: 1368
- **note**: 明初

#### horizons
- **year**: 1380
- **note**: 废丞相

#### horizons
- **year**: 1385
- **note**: 大诰
- **note**: 非自动/非“专制本质”；条件/皇权/士大夫/民众/后世评价改变。
- **supporters**: actor.mingqing.crown；部分士大夫/言官/御史（条件性）
- **bearers**: actor.mingqing.crown；御史台/刑部/大理寺/地方官；士大夫/言官/乡里
- **organizations**（3 项）

### 皇帝/中书省/六部/御史台
- **name**: 皇帝/中书省/六部/御史台

### 刑部/大理寺/都察院（后）
- **name**: 刑部/大理寺/都察院（后）

### 锦衣卫/厂卫（后）
- **name**: 锦衣卫/厂卫（后）
- **patrons**（1 项）

### 皇帝/明太祖/皇权
- **name**: 皇帝/明太祖/皇权
- **beneficiaries**: 皇帝/皇权；明初国家/秩序（条件性）；告发者/御史/新官僚（条件性）
- **burden_bearers**: 贪吏/豪强/功臣/武将（被惩/被清算）；actor.mingqing.literati（士大夫/言官/被廷杖/处死）；actor.mingqing.peasants（连坐/迁徙/重典/家属）；actor.mingqing.military（功臣/武将，条件性）
- **opponents**: 贪吏/豪强/功臣/武将（被惩/被清算）；士大夫/言官/民众/家属（被重典/连坐）；佛/道/教门/异端（部分）
- **rivals**: 士大夫/言官/宽政/礼教（条件性）；宦官/厂卫/权臣（后）

### relations_to_RGP
- **R**: relation.mingqing.land-tax；relation.mingqing.garrison
- **G**: goal.mingqing.order
- **P**: policy.mingqing.land-recovery；policy.mingqing.garrison；policy.mingqing.census

### conditions
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.heavy-law
- **note**: 1368年条件满足。
- **evidence_refs**（1 项）

### ev.program.mingqing.heavy
- **id**: ev.program.mingqing.heavy
- **statement**: 1368明初重典/大明律/大诰（1385）/监察/1380废丞相/胡惟庸/1393蓝玉/锦衣卫（后）；仁宣宽政/宦官/厂卫/党争；评价争议。
- **evidence_status**: attested
- **source_refs**: 《大明律》/《大诰》/《明太祖实录》/《明史》；Mote 1999
- **status**: organized

### provenance
- **period**: 1368—1644/1912
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01
- **notes**: 不写“专制本质/儒家专制”；写重典/皇权/连坐/士大夫/民众/家属代价与争议。

## programs
- **program_id**: program.mingqing.recovery
- **emic_name**: 安民—垦荒—复业—屯田—卫所
- **gloss**: 今语注：明初招抚流亡/垦荒/复业/民屯/军屯/卫所/军户/水利/农桑，恢复农业/财政/兵源/户籍；实际有迁徙/屯田/军役/田税/徭役/重典/负担；不是现代土地改革/发展。
- **source_current_refs**: current.mingqing.recovery
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **concept_refs**: term.early.minben；term.early.customary-law；term.early.ancestor-rites
- **diagnosis**: 元末战乱/流亡/荒田/水利失修/户口/田亩/财政/兵源/卫所；明初须垦荒/屯田/复业/卫所/军户/安民/户籍/田税/徭役。
- **claims**: 招抚流亡/垦荒/复业/民屯/军屯/水利/农桑；卫所—军户—屯田/兵农合一/军役/军粮；田税/徭役/户籍/里甲—黄册（后）/粮长（后）/田籍；安民/轻徭/复业（话语）与实际迁徙/屯田/军役/田税/重典
- **goals**（3 项）

### goals
- **claim**: 招抚流亡/垦荒/复业/屯田/水利/农桑
- **priority**: 首要
- **note**: 1368后；民屯/军屯/垦荒/复业；条件性。

### goals
- **claim**: 卫所—军户—屯田/军役/军粮/北伐/边防
- **priority**: 首要
- **note**: 1368后；卫所/军户/屯田/军粮；土木堡/募兵（后）。

### goals
- **claim**: 田税/徭役/户籍/里甲—黄册（1381）/粮长（1371）/一条鞭（1581）/摊丁入亩（1712/1723）
- **priority**: 高
- **note**: 1368后；里甲—黄册/粮长/一条鞭/清/摊丁入亩为后续条件。
- **means**（3 项）

### means
- **means**: 垦荒/屯田/复业/水利/农桑/招抚流亡
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.land-recovery
- **note**: 皇帝/户部/守令/乡里；条件性。

### means
- **means**: 卫所/军户/屯田/军役/军粮
- **conditions**: fact.mingqing.garrison
- **note**: 大都督府/卫所/军户；条件性。

### means
- **means**: 田税/徭役/户籍/里甲—黄册/粮长/一条鞭/摊丁入亩（后）
- **conditions**: fact.mingqing.land-recovery
- **note**: 户部/守令/乡里；后续条件。

### timetable
- **order**: 1368垦荒/屯田/卫所/复业；1370开科；1371粮长；1381里甲—黄册/鱼鳞图册（后）；1581一条鞭（后）；1644清/1712摊丁入亩（后）
- **horizons**（3 项）

#### horizons
- **year**: 1368
- **note**: 明初

#### horizons
- **year**: 1381
- **note**: 里甲—黄册

#### horizons
- **year**: 1581
- **note**: 一条鞭
- **note**: 非自动/非“盛世”单线；条件/战争/隐占/逃亡/改革/清朝改变。
- **supporters**: actor.mingqing.crown；actor.mingqing.local-officials；actor.mingqing.peasants（条件性）；actor.mingqing.military（卫所/屯田）
- **bearers**: actor.mingqing.local-officials；actor.mingqing.peasants；actor.mingqing.military
- **organizations**（3 项）

### 皇帝/中书省/六部/户部
- **name**: 皇帝/中书省/六部/户部

### 州县/乡里/粮长（后）/里甲（后）
- **name**: 州县/乡里/粮长（后）/里甲（后）

### 卫所/军户/屯田
- **name**: 卫所/军户/屯田
- **patrons**（2 项）

### 皇帝/朝廷/户部
- **name**: 皇帝/朝廷/户部

### 地方官/守令/卫所/军户/农民
- **name**: 地方官/守令/卫所/军户/农民
- **beneficiaries**: actor.mingqing.crown（财政/兵源/户籍）；明初国家/卫所/军户（条件性）；守令/士绅/地主（条件性）；小农/流民/复业者（田土/安全，条件性）
- **burden_bearers**: actor.mingqing.peasants（垦荒/屯田/田税/徭役/迁徙/军役）；actor.mingqing.military（军户/屯田/军役/逃亡）；豪强/寺院/隐占（被抑，条件性）
- **opponents**: 豪强/士绅/寺院/隐占（条件性）；流民/农民/军户（逃亡/抵抗，部分）；北元/蒙古/倭寇/女真/后金/清/列强
- **rivals**: 豪强/士绅/寺院/隐占；流民/军户/逃亡/抵抗

### relations_to_RGP
- **R**: relation.mingqing.land-tax；relation.mingqing.garrison；relation.mingqing.shenshi
- **G**: goal.mingqing.order
- **P**: policy.mingqing.land-recovery；policy.mingqing.garrison；policy.mingqing.census；policy.mingqing.single-whip；policy.mingqing.ding-silver

### conditions
- **appears_if**: fact.mingqing.ming-founded；fact.mingqing.land-recovery；fact.mingqing.garrison
- **note**: 1368年条件满足。
- **evidence_refs**（1 项）

### ev.program.mingqing.recovery
- **id**: ev.program.mingqing.recovery
- **statement**: 1368明初垦荒/屯田/卫所/军户/复业/水利/农桑；1371粮长/1381里甲—黄册/鱼鳞图册（后）；一条鞭（1581）/清/摊丁入亩（后）；评价争议。
- **evidence_status**: attested
- **source_refs**: 《明太祖实录》/《明史·食货志》/《兵志》；Brook 1998；von Glahn 2016
- **status**: organized

### provenance
- **period**: 1368—1912
- **era_band**: B3
- **year_start**: 1368
- **year_end**: 1912
- **region**: OZ-01
- **notes**: 不写“盛世/发展/土地改革”；写垦荒/屯田/卫所/田税/迁徙/军户/隐占/逃役/条件。
- **goalClusters**（1 项）

## goal.mingqing.order
- **id**: goal.mingqing.order
- **seat_ref**: seat.east-asia-core.ming-qing
- **statement**: 驱逐胡虏/恢复中华/复汉官威仪以开国；以重典/大明律/大诰/监察/皇权治吏；以垦荒/屯田/卫所/军户/复业安民；以程朱理学/科举/礼法/士大夫/华夷正统重建秩序；1368后里甲—黄册/一条鞭/白银/士绅/宗族/清/摊丁入亩/近代为条件性发展。

### genealogy
- **program_refs**: program.mingqing.restoration；program.mingqing.heavy-law；program.mingqing.recovery
- **current_refs**: current.mingqing.restoration；current.mingqing.heavy-law；current.mingqing.recovery
- **tradition_refs**: tradition.mingqing.ru-law；tradition.mingqing.huayi
- **coalition_interests**: 皇帝/皇权：开国/统一/皇权/正统；开国功臣/武将/卫所：官爵/庄田/军权/军户（后经清算，条件性）；士大夫/儒生：科举/礼法/文治/言路；守令/地方：垦荒/田税/徭役/户籍；小农/流民/军户：田土/安民/轻徭（有限）；军役/屯田/迁徙
- **dependencies**: 北伐/统一/卫所/军户/屯田；垦荒/复业/田税/徭役/户籍；重典/大诰/监察/皇权/士大夫/官僚；程朱理学/科举/礼法/华夷正统；里甲—黄册（1381后）/粮长（1371后）/一条鞭（1581后）/清（1644后）
- **external_pressures**: 北元/蒙古/女真/后金/清/倭寇/列强（后）；元末战乱/流民/土地荒芜/财政/军户；功臣/武将/豪强/贪吏/士大夫/言官/农民/军户反抗/逃亡；明中后期宦官/厂卫/党争/农民起义/晚清列强
- **path_dependencies**: 1368明开国/北伐/元廷北迁；1368重典/垦荒/卫所/屯田；1370开科/1371粮长/1381里甲—黄册（后）；1581一条鞭（后）/1644清（后）/1712摊丁入亩（后）/1840晚清（后）
- **supporters**（5 项）

### actor.mingqing.crown
- **name**: actor.mingqing.crown

### actor.mingqing.literati
- **name**: actor.mingqing.literati

### actor.mingqing.local-officials
- **name**: actor.mingqing.local-officials

### actor.mingqing.military（条件性/后被清算）
- **name**: actor.mingqing.military（条件性/后被清算）

### actor.mingqing.peasants（安民/垦荒期待，条件性）
- **name**: actor.mingqing.peasants（安民/垦荒期待，条件性）
- **payers**（5 项）

### actor.mingqing.peasants
- **name**: actor.mingqing.peasants

### 军户/屯田农民/佃农/流民
- **name**: 军户/屯田农民/佃农/流民

### 贪吏/豪强/功臣/武将（被惩/被清算）
- **name**: 贪吏/豪强/功臣/武将（被惩/被清算）

### 蒙古/色目/元遗民/边疆（条件性）
- **name**: 蒙古/色目/元遗民/边疆（条件性）

### 士大夫/言官/民众/家属（重典/连坐）
- **name**: 士大夫/言官/民众/家属（重典/连坐）
- **opponents**（4 项）

### 元廷/北元/蒙古/女真/后金/清/倭寇/列强
- **name**: 元廷/北元/蒙古/女真/后金/清/倭寇/列强

### 豪强/士绅/寺院/隐占（条件性）
- **name**: 豪强/士绅/寺院/隐占（条件性）

### 士大夫/言官/农民/军户/流民（批评/逃亡/抵抗，部分）
- **name**: 士大夫/言官/农民/军户/流民（批评/逃亡/抵抗，部分）

### 宦官/厂卫/权臣/党争（后）
- **name**: 宦官/厂卫/权臣/党争（后）
- **promise**: 驱逐胡虏/恢复中华/复汉官威仪；重典治吏/惩贪；垦荒/屯田/卫所/复业/安民；程朱理学/科举/礼法/华夷正统；实际有重典/连坐/皇权/迁徙/军役/田税/徭役/功臣清算/士大夫/民众/军户/蒙古/色目/边疆代价。
- **criteria**（6 项）

### criteria
- **criterion**: 明开国/北伐/元廷北迁/复汉是否成立
- **test**: fact.mingqing.ming-founded

### criteria
- **criterion**: 重典/大诰/监察/皇权是否推行
- **test**: fact.mingqing.heavy-law

### criteria
- **criterion**: 垦荒/屯田/卫所/安民是否推进
- **test**: fact.mingqing.land-recovery；fact.mingqing.garrison

### criteria
- **who**: 小农/流民/军户
- **standard**: 田土/安民/轻徭/军役/屯田/迁徙

### criteria
- **who**: 士大夫/言官
- **standard**: 礼法/科举/言路/重典/文字狱

### criteria
- **who**: 元廷/蒙古/色目/边疆
- **standard**: 战争/降附/朝贡/同化/排斥/合作
- **horizon**: 1368—1912（明清；1368明初入场）；1911后属扩展
- **tensions**: 皇权/重典/大诰/皇权扩张 vs 士大夫/言官/宽政/礼教；垦荒/屯田/卫所/军户 vs 迁徙/军役/田税/徭役/逃亡/隐占；安民/轻徭话语 vs 重典/连坐/田税/徭役/军役/迁民；复汉/华夷/正统 vs 蒙古/色目/元遗民/边疆/朝贡/同化/排斥；里甲—黄册/一条鞭/白银/士绅/宗族/商业/清/摊丁入亩（条件性）；明中后期党争/宦官/厂卫/农民起义/辽东/后金/清/晚清列强（条件性）；军户/农民/佃农/女性/奴婢/教门/边疆民族被排除 vs 其逃亡/抗争/流动
- **test_state**: untested
- **reinterpretation_options**: “驱逐胡虏/恢复中华/华夷”可被明/清/朝鲜/越南/日本/近代民族重释；“重典/明刑弼教”可被宽政/礼教/士大夫/言官/近代法治重释；“安民/垦荒/屯田”可被里甲—黄册/一条鞭/清/摊丁入亩/近代改革重释；“祖制/大明律”可被明中后期/清/近代改革援引/批评

### deviation_cost
- **coalition**: 皇权/功臣/武将/士大夫/言官/地方/农民/军户离心/党争/逃亡/起义
- **current**: 复汉/华夷/正统/重典/垦荒/程朱/礼法正当性受损
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.mingqing.order
- **id**: ev.goal.mingqing.order
- **statement**: 1368明初/北伐/元廷北迁/复汉官威仪/重典/大诰/垦荒/卫所/屯田/科举/程朱；里甲—黄册（1381）/一条鞭（1581）/清（1644）/摊丁入亩（1712/1723）/晚清（1840后）；评价争议。
- **evidence_status**: attested
- **source_refs**: 《明史》/《明太祖实录》/《明会典》；《清史稿》/《清实录》；Mote 1999；Brook 1998；von Glahn 2016
- **notes**: W0 单 claim 顶层形式；criteria 含结构化 test（条件/谓词）；不写固定支持度；1368明初、清/中后期为条件性后续。
- **policyTemplates**（5 项）

## policy.mingqing.land-recovery
- **id**: policy.mingqing.land-recovery
- **domain**: land
- **name**: 垦荒—屯田—复业（民屯/军屯/水利/农桑）
- **proposed_by**: actor.mingqing.crown
- **forum_requirements**: venue.mingqing.court
- **vetoes**: 流民/小农/军户（迁徙/屯田/军役/田税/徭役/逃亡）；豪强/士绅/寺院/隐占/包荒（条件性）；战争/灾荒/财政/执行能力
- **executors**: actor.mingqing.crown；actor.mingqing.local-officials
- **clauses**: 招抚流亡/垦荒/复业/民屯/军屯/水利/农桑；1368后；屯田/垦荒/复业；条件性阻力/隐占/包荒。；田税/徭役/户籍/里甲—黄册（1381后）/粮长（1371后）/鱼鳞图册（后）；一条鞭（1581后）/摊丁入亩（1712/1723后）为后续条件。

### payments
- **who_pays**: actor.mingqing.peasants（垦荒/屯田/田税/徭役/迁徙）；actor.mingqing.military（军户/屯田/军役）
- **who_benefits**: actor.mingqing.crown；actor.mingqing.local-officials；守令/士绅/地主（条件性）
- **unaccounted**: 流民/逃亡/隐匿者；军户家属/女性/儿童；奴婢/佃仆
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 垦荒/屯田/水利/复业/户籍需时间；战乱/灾荒/隐占/逃亡/军役会拖延。
- **distortion_directions**: 豪强/士绅/寺院隐占/包荒/转嫁（条件性）；流民/农民/军户逃亡/拖欠/抵抗；屯田/军户被侵/占役/军饷不足; 里甲—黄册/一条鞭/摊丁入亩执行走样（后）
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.land-recovery
- **if_no_action**: 元末战乱/荒田/流民/水利失修/财政/兵源/户籍难以恢复；明初国家/卫所/田税/徭役/安民/正统受损；北元/蒙古/割据/农民/流民/军户压力。
- **reversibility**: 可逆性中等：垦荒/屯田/田税/里甲—黄册/一条鞭/摊丁入亩可调整/改革；土地/人口/军户/士绅/宗族/财政/市场结构难完全逆转。
- **variants**: 1368明初垦荒/屯田/复业；1371粮长/1381里甲—黄册/鱼鳞图册（后）；1581一条鞭（后）；清/1712摊丁入亩（后）；晚清/近代（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1368—1381明初
- **outcome**: 垦荒/屯田/卫所/复业/田税/徭役/里甲—黄册（1381后）/粮长（1371后）；小农/流民/军户/豪强/士绅承担/得利不同；隐占/逃亡/包荒仍存。
- **outcome_class**: A（条件具备）
- **sources**: 《明太祖实录》/《明史·食货志》；Mote 1999；Brook 1998

### cross_context_examples
- **context**: 1581一条鞭/1644清/1712摊丁入亩/1840晚清
- **outcome**: 一条鞭/白银/士绅/宗族/清/摊丁入亩/晚清条约/近代化/危机；不是1368已发生；不写“资本主义萌芽/盛世/停滞”。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《明史》/《清史稿》；Brook 1998；von Glahn 2016
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.mingqing.land-recovery
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3；B4；B5
- **years**: 1368；1912
- **facts**: fact.mingqing.ming-founded；fact.mingqing.land-recovery
- **note**: 1368—1912；1368明初在行；里甲—黄册/一条鞭/清/摊丁入亩为后续条件。
- **sources**（2 项）

### 《明太祖实录》/《明史·食货志》/《明会典》
- **label**: 《明太祖实录》/《明史·食货志》/《明会典》
- **note**: 垦荒/屯田/田税/里甲—黄册/一条鞭；国家/士大夫视角。

### Mote 1999; Brook 1998; von Glahn 2016
- **label**: Mote 1999; Brook 1998; von Glahn 2016
- **note**: 明代经济/社会/财政；估算/争议。
- **notes**: W3 模板；execution 放 in-force clause（clause.mingqing.land-recovery）；1368入场在行。

## policy.mingqing.garrison
- **id**: policy.mingqing.garrison
- **domain**: military
- **name**: 卫所—军户—屯田（兵农合一）
- **proposed_by**: actor.mingqing.crown
- **forum_requirements**: venue.mingqing.court；venue.mingqing.garrison
- **vetoes**: 军户/屯田军（世袭/军役/屯田/逃亡）；军官/勋贵/卫所（占役/屯田被侵）；文臣/皇权/军饷/战争（后）
- **executors**: actor.mingqing.crown；actor.mingqing.military
- **clauses**: 卫所/千户/百户/军户；军户世袭/军役/屯田/操练/戍边/征伐；兵农合一/自给。；军屯/民屯/屯田/军粮/军饷；军官/占役/屯田被侵/军户逃亡（条件性）；明中后期募兵/军饷/清八旗/绿营（后）。

### payments
- **who_pays**: actor.mingqing.military（军户/屯田/军役）；actor.mingqing.peasants（军屯/民屯/田税）
- **who_benefits**: actor.mingqing.crown；actor.mingqing.military（军官/军户，条件性）；国家/卫所
- **unaccounted**: 军户家属/女性/儿童；军余/逃军；屯田被侵/占役/佃农/奴婢
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 卫所/军户/屯田/军役/军粮需时间；北伐/统一/边防/军户逃亡/占役/屯田被侵。
- **distortion_directions**: 军户逃亡/占役/屯田被侵/军饷不足（fact.mingqing.military-abuse）；军官/勋贵/卫所侵吞/屯田/军役；明中后期募兵/军饷/卫所败坏/土木堡/后金/清（后）
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.garrison
- **if_no_action**: 明初北伐/统一/边防/兵源/军粮/屯田无保障；军户/民户/田税/徭役负担/财政/边防/北元/蒙古/倭寇/女真/后金/清压力；明初国家/皇权/复汉/统一受损。
- **reversibility**: 可逆性中等：卫所/军户/屯田可调整/募兵/军饷/清八旗/绿营（后）；军户/屯田/卫所结构难完全恢复。
- **variants**: 1368明初卫所/军户/屯田；明中后期募兵/军饷（后）；清八旗/绿营（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1368明初
- **outcome**: 卫所/军户/屯田/军役/北伐/统一/边防；军户/屯田/军粮/军饷；军户逃亡/占役/屯田被侵仍存。
- **outcome_class**: A（条件具备）
- **sources**: 《明史·兵志》/《明太祖实录》；Mote 1999

### cross_context_examples
- **context**: 1449土木堡/明中后期/后金/清
- **outcome**: 卫所败坏/募兵/军饷/财政/宦官/文臣/辽东/后金/清；不是“卫所=永恒/文明天性”。
- **outcome_class**: D（条件变化/反噬）
- **sources**: 《明史》/《清史稿》；Mote 1999
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.mingqing.garrison
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3；B4；B5
- **years**: 1368；1912
- **facts**: fact.mingqing.ming-founded；fact.mingqing.garrison
- **note**: 1368—1912；1368明初在行；明中后期募兵/清八旗为后续条件。
- **sources**（2 项）

### 《明史·兵志》/《明太祖实录》
- **label**: 《明史·兵志》/《明太祖实录》
- **note**: 卫所/军户/屯田/军役/北伐/边防；国家/士大夫视角。

### Mote 1999; von Glahn 2016
- **label**: Mote 1999; von Glahn 2016
- **note**: 明代军事/财政/国家；估算/争议。
- **notes**: W3 模板；execution 放 in-force clause（clause.mingqing.garrison）；1368入场在行。

## policy.mingqing.census
- **id**: policy.mingqing.census
- **domain**: obligation
- **name**: 里甲—黄册—粮长（1381后；户籍—赋役）
- **proposed_by**: actor.mingqing.crown
- **forum_requirements**: venue.mingqing.court；venue.mingqing.county
- **vetoes**: 豪强/士绅/寺院隐占/包荒/转嫁（条件性）；农民/军户/流民逃亡/拖欠/抵抗；里甲/粮长/乡里执行走样/腐败
- **executors**: actor.mingqing.crown；actor.mingqing.local-officials
- **clauses**: 里甲—黄册（1381）/粮长（1371后）/鱼鳞图册（后）；户籍/田籍/赋役；110户为里/里长/甲首/黄册/鱼鳞图册。；田税/徭役/户等/里甲/粮长；粮长征收/解运/里甲催征；一条鞭（1581后）/摊丁入亩（1712/1723后）为后续。

### payments
- **who_pays**: actor.mingqing.peasants；军户/佃农/流民
- **who_benefits**: actor.mingqing.crown；actor.mingqing.local-officials；士绅/地主（条件性）
- **unaccounted**: 隐占/漏籍/逃亡者；军户/佃农/女性/奴婢；里甲/粮长负担/赔累
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 1381里甲—黄册/1371粮长/鱼鳞图册（后）为1368后条件；户籍/田籍/赋役执行需时间。
- **distortion_directions**: 豪强/士绅/寺院隐占/漏籍/包荒/转嫁；里甲/粮长/乡里包征/赔累/腐败/逃亡；一条鞭/白银/摊丁入亩/清（后）调整
- **conditions**: fact.mingqing.ming-founded；fact.mingqing.census
- **if_no_action**: 户籍/田籍/赋役/里甲—黄册不立：国家田税/徭役/财政/兵源/治理受损；豪强/士绅/寺院隐占/漏籍/包荒/转嫁/农民逃亡；明初“安民/垦荒/田税”目标难持续。
- **reversibility**: 可逆性中等：里甲—黄册/粮长可调整/一条鞭/摊丁入亩；户籍/田籍/赋役/士绅/宗族/财政结构难完全逆转。
- **variants**: 1381里甲—黄册/1371粮长；明中后期一条鞭（1581）；清摊丁入亩（1712/1723）；晚清/近代（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1381明初/15世纪
- **outcome**: 里甲—黄册/粮长/鱼鳞图册/田税/徭役；户籍/田籍/赋役/里甲/粮长；隐占/漏籍/转嫁/逃亡仍存；不是“完美户籍/盛世”。
- **outcome_class**: A（条件具备，1381后）
- **sources**: 《明史·食货志》/《明会典》；Mote 1999

### cross_context_examples
- **context**: 1581一条鞭/1644清/1712摊丁入亩
- **outcome**: 一条鞭/白银/摊丁入亩/清；户籍/田税/徭役/士绅/宗族/商业变化；不是1368已发生。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《明史》/《清史稿》；von Glahn 2016
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.mingqing.census
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3；B4；B5
- **years**: 1381；1912
- **facts**: fact.mingqing.census
- **note**: 1381后；1368入场为未来模板（census=false），不在 in_force。
- **sources**（2 项）

### 《明史·食货志》/《明会典》/方志
- **label**: 《明史·食货志》/《明会典》/方志
- **note**: 里甲—黄册/粮长/鱼鳞图册/赋役；国家/士大夫视角。

### Mote 1999; Brook 1998; von Glahn 2016
- **label**: Mote 1999; Brook 1998; von Glahn 2016
- **note**: 明代户籍/赋役/社会/经济；估算/争议。
- **notes**: W3 模板；1368入场为未来选项（1381后）；不在 in_force。

## policy.mingqing.single-whip
- **id**: policy.mingqing.single-whip
- **domain**: tax_corvee
- **name**: 一条鞭法—白银（1581后；明中后期）
- **proposed_by**: actor.mingqing.crown
- **forum_requirements**: venue.mingqing.court
- **vetoes**: 士绅/地主/官僚/既得利益（条件性）；白银/市场/区域差异/农民负担；财政/战争/执行能力/晚明危机
- **executors**: actor.mingqing.crown；actor.mingqing.local-officials
- **clauses**: 1581年（万历九年）一条鞭法：赋役合并/折银/按亩/里甲/粮长调整；张居正/明中后期；白银/市场/田亩/户籍。；白银货币/田税/徭役/商税/市场/区域差异；农民/士绅/地主/商人/国家；1644清/摊丁入亩（后）。

### payments
- **who_pays**: actor.mingqing.peasants；actor.mingqing.merchants（商税/白银，部分）
- **who_benefits**: actor.mingqing.crown；士绅/地主/商人（条件性）
- **unaccounted**: 佃农/军户/流民/女性/奴婢/佃仆；白银依赖/区域差异/农民负担
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 1581一条鞭/白银/市场/田亩/户籍；1368入场为未来模板（silver-reform=false）。
- **distortion_directions**: 白银/米价/市场/区域差异/农民负担/加派（辽饷/剿饷/练饷，后）；士绅/地主/官僚转嫁/隐占/逃税；晚明财政/战争/农民起义/清（后）
- **conditions**: fact.mingqing.silver-reform
- **if_no_action**: 明中后期白银/财政/赋役/里甲/粮长/农民负担问题延续；一条鞭/改革不推行；晚明财政/农民起义/清压力（后）。
- **reversibility**: 可逆性中等：一条鞭/白银/田税/徭役可调整/摊丁入亩（后）；白银/市场/财政/士绅/宗族结构难完全逆转。
- **variants**: 一条鞭（1581）；清摊丁入亩（1712/1723）；晚清/近代（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1581明中后期
- **outcome**: 一条鞭/白银/赋役合并/按亩/商税/市场；农民/士绅/地主/商人/国家；晚明财政/加派/农民起义/清（后）；不是1368已发生。
- **outcome_class**: A（1581后条件具备）
- **sources**: 《明史·食货志》；Brook 1998；von Glahn 2016

### cross_context_examples
- **context**: 1368明初/1712清
- **outcome**: 1368条件未满足（silver-reform=false），不采用；清摊丁入亩（1712/1723）为后续；不是“资本主义萌芽”。
- **outcome_class**: C（条件不足）/D（后续）
- **sources**: 《明史》/《清史稿》；von Glahn 2016
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.mingqing.single-whip
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3；B4
- **years**: 1581；1912
- **facts**: fact.mingqing.silver-reform
- **note**: 1581后；1368入场为未来模板，不在 in_force。
- **sources**（2 项）

### 《明史·食货志》/《明会典》/《明神宗实录》
- **label**: 《明史·食货志》/《明会典》/《明神宗实录》
- **note**: 一条鞭/白银/赋役；国家/士大夫视角。

### Brook 1998; von Glahn 2016
- **label**: Brook 1998; von Glahn 2016
- **note**: 明代白银/财政/商业/社会；反对“资本主义萌芽”目的论。
- **notes**: W3 模板；1368入场为未来选项（1581后）；不在 in_force；不写“资本主义萌芽/近代化”。

## policy.mingqing.ding-silver
- **id**: policy.mingqing.ding-silver
- **domain**: tax_corvee
- **name**: 摊丁入亩—地丁银（1712/1723后；清）
- **proposed_by**: actor.mingqing.crown
- **forum_requirements**: venue.mingqing.court
- **vetoes**: 士绅/地主/官僚/既得利益（条件性）；区域差异/田亩/户籍/白银/财政；农民/佃农/无地/流民/晚清危机
- **executors**: actor.mingqing.crown；actor.mingqing.local-officials
- **clauses**: 1712年（康熙五十一年）“滋生人丁永不加赋”/1723年（雍正）摊丁入亩/地丁银；丁税摊入田亩/户籍/田亩/白银；清。；田税/地丁银/户籍/人口/财政；农民/士绅/地主/国家；晚清/近代（后）；不是1368已发生。

### payments
- **who_pays**: actor.mingqing.peasants；士绅/地主（田亩，条件性）
- **who_benefits**: actor.mingqing.crown；无地/少地农民（相对减轻，条件性）；士绅/地主（条件性）
- **unaccounted**: 佃农/流民/女性/奴婢/佃仆；区域差异/隐占/田亩/白银/晚清加派
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 1712/1723清；1368入场为未来模板（qing-conquest=false）。
- **distortion_directions**: 士绅/地主/隐占/田亩/转嫁/区域差异；白银/米价/人口/财政/晚清加派/太平天国/列强（后）；农民/佃农/流民/晚清危机
- **conditions**: fact.mingqing.qing-conquest
- **if_no_action**: 清初丁税/田亩/户籍/财政问题延续；摊丁入亩/改革不推行；人口/农民负担/财政/晚清危机（后）。
- **reversibility**: 可逆性中等：摊丁入亩/地丁银可调整/晚清/近代；田亩/户籍/财政/白银/人口结构难完全逆转。
- **variants**: 1712滋生人丁永不加赋；1723摊丁入亩；晚清/近代（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1712/1723清
- **outcome**: 摊丁入亩/地丁银/田亩/户籍/人口/财政；农民/士绅/地主/国家；清朝/人口/白银/晚清；不是1368已发生。
- **outcome_class**: A（清条件具备）
- **sources**: 《清史稿》/《清实录》；Mote 1999；von Glahn 2016

### cross_context_examples
- **context**: 1368明初
- **outcome**: 条件未满足（qing-conquest=false），不采用；明初垦荒/卫所/里甲—黄册为条件性后续。
- **outcome_class**: C（条件不足）
- **sources**: 《明史》/《明太祖实录》
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.mingqing.ding-silver
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B4；B5
- **years**: 1712；1912
- **facts**: fact.mingqing.qing-conquest
- **note**: 1712/1723后；1368入场为未来模板，不在 in_force。
- **sources**（2 项）

### 《清史稿》/《清实录》/《清会典》
- **label**: 《清史稿》/《清实录》/《清会典》
- **note**: 摊丁入亩/地丁银/户籍/田亩；清官方视角。

### Mote 1999; von Glahn 2016; Rawski 1998
- **label**: Mote 1999; von Glahn 2016; Rawski 1998
- **note**: 清代财政/人口/社会；估算/争议。
- **notes**: W3 模板；1368入场为未来选项（清1712/1723）；不在 in_force。
- **policies**（2 项）

## clause.mingqing.land-recovery
- **id**: clause.mingqing.land-recovery
- **clauseId**: clause.mingqing.land-recovery
- **policyRef**: policy.mingqing.land-recovery
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1368
- **proposedBy**: actor.mingqing.crown
- **forum**: venue.mingqing.court
- **executors**: actor.mingqing.crown；actor.mingqing.local-officials
- **program_refs**: program.mingqing.recovery
- **evidence_refs**: ev.clause.mingqing.land-recovery

### execution
- **executor**: actor.mingqing.local-officials
- **requires**: fact.mingqing.ming-founded；fact.mingqing.land-recovery
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: reclaimed_land
- **op**: add
- **value**: 5000
- **unit**: 顷（试点估算）
- **note**: 明初垦荒/屯田/复业田亩无确数；按年度垦荒/屯田估算，待校准。

#### distortion
- **if**: fact.mingqing.gentry-evasion
- **direction**: 豪强/士绅/寺院隐占/包荒/转嫁；流民/农民/军户逃亡/拖欠
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里
- **who_bears**: actor.mingqing.peasants；流民/佃农/军户
- **harms**: 垦荒/屯田/田税/徭役；隐占/包荒/转嫁；流民/逃亡/抗争

###### magnitude
- **basis**: 条件性失真（fact.mingqing.gentry-evasion=false at 1368）；不写具体数值
- **text_concise**: 豪强/士绅/寺院隐占/包荒/转嫁：流民/小农/军户失地/逃亡/抗争；国家垦荒/田税/财政受损。
- **text_explicit**: 豪强/士绅/寺院/乡里隐占/包荒/漏籍/转嫁，把垦荒/屯田/田税/徭役压给小农/流民/军户；小农/流民/军户或逃亡/抗争/佃农化/奴婢化；国家田税/财政/军役/垦荒/屯田目标受损。
- **distribution**: 小农/流民/军户/国家承担；豪强/士绅/寺院/乡里得利

###### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

#### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里/卫所
- **who_bears**: actor.mingqing.peasants；流民/军户/佃农；actor.mingqing.military（军户/屯田）
- **harms**: 垦荒/屯田/田税/徭役/迁徙；军役/屯田/军粮；隐占/包荒/转嫁/逃亡

##### magnitude
- **basis**: 明初垦荒/屯田/田税/人口无确数；不写固定加成
- **text_concise**: 明初招抚流亡/垦荒/复业/屯田；田税/徭役/军役；小农/流民/军户/士绅/地主承担/得利不同。
- **text_explicit**: 明初招抚流亡/垦荒/复业/民屯/军屯/水利/农桑；守令/乡里执行田税/徭役/户籍；卫所/军户/屯田/军粮。小农/流民/军户承担迁徙/屯田/田税/徭役/军役；豪强/士绅/寺院/隐占/包荒/转嫁/逃亡/流民并存；国家财政/兵源/户籍/垦荒/安民目标推进。
- **distribution**: 国家/守令/卫所/士绅/地主得利；小农/流民/军户/佃农/奴婢承担

##### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里；卫所/军户
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

#### consequenceOnExecute
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里/卫所
- **who_bears**: actor.mingqing.peasants；流民/军户/佃农
- **harms**: 垦荒/屯田/田税/徭役/迁徙；军役/屯田/军粮；隐占/包荒/转嫁/逃亡

##### magnitude
- **basis**: 明初垦荒/屯田/田税/人口无确数；试点估算
- **text_concise**: 垦荒/屯田/复业初见成效：田亩/田税/军粮/户籍增加；小农/流民/军户承担迁徙/屯田/田税/徭役/军役。
- **text_explicit**: 招抚流亡/垦荒/复业/民屯/军屯使荒田/人口/田税/军粮/户籍有所恢复；守令/乡里/卫所执行田税/徭役/军役；小农/流民/军户承担迁徙/屯田/田税/徭役/军役；豪强/士绅/寺院/隐占/包荒/转嫁/逃亡/流民仍存；国家财政/兵源/安民目标推进但非“盛世”。
- **distribution**: 国家/守令/卫所/士绅/地主得利；小农/流民/军户/佃农/奴婢承担

##### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里；卫所/军户
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里/卫所
- **who_bears**: actor.mingqing.peasants；流民/军户/佃农；actor.mingqing.crown
- **harms**: 垦荒/屯田/田税不足；流民/逃亡/抗争；财政/兵源/军户/边防危机

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 垦荒/屯田/田税长期不足：流民/逃亡/隐匿/抗争；国家财政/兵源/军户/边防受损。
- **text_explicit**: 若垦荒/屯田/田税/徭役长期不足/不执行，国家追征/加税/差役/迁徙/军役加重；小农/流民/军户/佃农或逃亡/抗争/奴婢化；田亩/人口/财政/兵源/军户/边防受损；北元/蒙古/倭寇/女真/后金/清压力下明初“安民/垦荒/卫所/复汉”目标失败；需改革/宽政/里甲—黄册（后）。
- **distribution**: 小农/流民/军户/佃农/国家/皇权

###### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里；卫所/军户
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

## clause.mingqing.garrison
- **id**: clause.mingqing.garrison
- **clauseId**: clause.mingqing.garrison
- **policyRef**: policy.mingqing.garrison
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1368
- **proposedBy**: actor.mingqing.crown
- **forum**: venue.mingqing.garrison
- **executors**: actor.mingqing.crown；actor.mingqing.military
- **program_refs**: program.mingqing.recovery
- **evidence_refs**: ev.clause.mingqing.garrison

### execution
- **executor**: actor.mingqing.military
- **requires**: fact.mingqing.ming-founded；fact.mingqing.garrison
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: garrison_households
- **op**: add
- **value**: 20000
- **unit**: 户（军户，试点估算）
- **note**: 明初军户/卫所数无确数；年度军户/军屯估算，待校准。

#### distortion
- **if**: fact.mingqing.military-abuse
- **direction**: 军官/勋贵/卫所占役/屯田被侵/军饷不足 → 军户逃亡/卫所败坏
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/大都督府
- **who_executes**: 军官/卫所
- **who_bears**: 军户/屯田军/士兵；国家
- **harms**: 占役/屯田被侵/军饷不足；军户逃亡/卫所败坏；军役/边防/财政

###### magnitude
- **basis**: 条件性失真（fact.mingqing.military-abuse=false at 1368）；不写具体数值
- **text_concise**: 军官/勋贵/卫所占役/屯田被侵/军饷不足：军户逃亡、卫所败坏、边防/财政受损。
- **text_explicit**: 军官/勋贵/卫所把军户/屯田当私属/占役/侵吞屯田/军饷不足；军户逃亡/隐匿/抗争；卫所/军役/兵源/军粮/边防败坏；国家财政/军事/北伐/统一/边防受挫；明中后期募兵/军饷（后）。
- **distribution**: 军户/士兵/国家承担；军官/勋贵/卫所得利

###### accounting
- **counted**: 卫所/军户/屯田；军官/军职
- **uncounted**: 军户家属/女性/儿童；逃军/军余；屯田被侵/佃农/奴婢

#### consequence
- **who_orders**: 皇帝/大都督府
- **who_executes**: 卫所/军官/军户
- **who_bears**: actor.mingqing.military（军户/屯田/军役）；actor.mingqing.peasants（军屯/民屯/田税）
- **harms**: 军役/世袭/屯田/戍边/征伐；军粮/军饷/军户；占役/屯田被侵/军户逃亡

##### magnitude
- **basis**: 明初卫所/军户/屯田/军粮无确数；不写固定加成
- **text_concise**: 卫所/军户/屯田：军户世袭/军役/屯田/军粮；军官/占役/屯田被侵/军户逃亡并存。
- **text_explicit**: 卫所/千户/百户/军户：军户世袭/军役/屯田/操练/戍边/征伐；屯田/军粮/军饷/开中法（后）；军官/勋贵/卫所占役/屯田被侵/军户逃亡/军饷不足；国家/卫所/军官/军户/民户承担/得利不同；北伐/统一/边防。
- **distribution**: 国家/卫所/军官得利；军户/屯田军/民户/奴婢承担

##### accounting
- **counted**: 卫所/军户/屯田；军官/军职
- **uncounted**: 军户家属/女性/儿童；逃军/军余；屯田被侵/佃农/奴婢

#### consequenceOnExecute
- **who_orders**: 皇帝/大都督府
- **who_executes**: 卫所/军官/军户
- **who_bears**: actor.mingqing.military（军户/屯田/军役）；actor.mingqing.peasants（军屯/民屯/田税）
- **harms**: 军役/世袭/屯田/戍边/征伐；军粮/军饷/军户；占役/屯田被侵/军户逃亡

##### magnitude
- **basis**: 明初卫所/军户/屯田/军粮无确数；试点估算
- **text_concise**: 卫所/军户/屯田初见成效：兵源/军粮/边防/北伐推进；军户承担世袭/军役/屯田/逃亡/占役。
- **text_explicit**: 卫所/军户/屯田使兵源/军粮/北伐/统一/边防推进；军户世袭/军役/屯田/戍边/征伐；屯田/军粮/军饷；军官/勋贵/卫所占役/屯田被侵/军户逃亡/军饷不足仍存；明中后期募兵/军饷/清八旗/绿营（后）。
- **distribution**: 国家/卫所/军官得利；军户/屯田军/民户/奴婢承担

##### accounting
- **counted**: 卫所/军户/屯田；军官/军职
- **uncounted**: 军户家属/女性/儿童；逃军/军余；屯田被侵/佃农/奴婢

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/大都督府
- **who_executes**: 卫所/军官/军户
- **who_bears**: 军户/屯田军/士兵；国家/边防
- **harms**: 军户逃亡/占役/屯田被侵/军饷不足；卫所败坏/兵源/军粮/边防危机；募兵/财政/战争

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 卫所/军户/屯田长期败坏：军户逃亡、兵源/军粮/边防危机；国家财政/战争/边防受损。
- **text_explicit**: 若卫所/军户/屯田长期不能维持，军官/勋贵占役/屯田被侵/军户逃亡/军饷不足；兵源/军粮/边防/北伐/统一/国家财政受损；明中后期募兵/军饷/财政/辽东/后金/清压力；明初“卫所/兵农合一/复汉”目标失败。
- **distribution**: 军户/士兵/国家/边防

###### accounting
- **counted**: 卫所/军户/屯田；军官/军职
- **uncounted**: 军户家属/女性/儿童；逃军/军余；屯田被侵/佃农/奴婢
- **obligations**（1 项）

## obligation.mingqing.grain-tax
- **id**: obligation.mingqing.grain-tax
- **instance**: relation.mingqing.land-tax
- **type**: 田税—徭役—军役（小农/佃农/军户）
- **terms**: 田税（夏税/秋粮）/徭役/军役；佃租/高利贷；小农/佃农/军户/流民；垦荒/屯田/复业；里甲—黄册（1381后）/粮长（1371后）/一条鞭（1581后）/摊丁入亩（1712/1723后）为后续条件。
- **status**: active
- **addedYear**: 1368
- **executor**: actor.mingqing.local-officials

### execution
- **executor**: actor.mingqing.local-officials
- **requires**: fact.mingqing.land-recovery
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: grain_tax
- **op**: add
- **value**: 30000
- **unit**: 石（明初田税，试点估算）
- **note**: 明初田税/税粮无确数；年度增量取试点估算，待校准。

#### distortion
- **if**: fact.mingqing.gentry-evasion
- **direction**: 豪强/士绅/寺院隐占/包荒/转嫁；小农/佃农/军户逃亡
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里
- **who_bears**: actor.mingqing.peasants；佃农/军户/流民
- **harms**: 田税/徭役/军役转嫁；隐占/包荒/漏籍；流亡/抗争/奴婢化

###### magnitude
- **basis**: 条件性失真；不写具体数值
- **text_concise**: 豪强/士绅/寺院隐占/包荒/转嫁：小农/佃农/军户失地/逃亡/抗争；国家田税/财政受损。
- **text_explicit**: 豪强/士绅/寺院/乡里隐占/包荒/漏籍/转嫁，把田税/徭役/军役/租/高利贷压给小农/佃农/军户；小农/佃农/军户或失地/逃亡/抗争/奴婢化；国家田税/财政/军役/垦荒/屯田目标受损。
- **distribution**: 小农/佃农/军户/国家承担；豪强/士绅/寺院/乡里得利

###### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

#### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里/卫所
- **who_bears**: actor.mingqing.peasants；佃农/军户/流民
- **harms**: 田税/徭役/军役；佃租/高利贷；迁徙/屯田/流亡/家庭分离

##### magnitude
- **basis**: 明初田税/户口/田亩无确数；不写精确数字
- **text_concise**: 小农/佃农/军户承担田税/徭役/军役/租/高利贷；国家/地主/士绅/卫所得利不同；逃亡/流民/抗争并存。
- **text_explicit**: 小农/佃农/军户按田/户/丁/军户承担田税（夏税/秋粮）/徭役/军役/租/高利贷；里甲—黄册（1381后）/粮长（1371后）/卫所/军户（后）；豪强/士绅/寺院/隐占/包荒/转嫁；国家/地主/士绅/卫所/军官分得税/租/军粮/劳役；小农/佃农/军户/奴婢/佃仆/女性/儿童承担，逃亡/流民/抗争并存。
- **distribution**: 小农/佃农/军户/奴婢承担；国家/地主/士绅/卫所/军官分得；女性/儿童/家内劳动不计

##### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里；卫所/军户
- **uncounted**: 隐占/漏籍；流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/户部
- **who_executes**: 守令/乡里/卫所/粮长（后）
- **who_bears**: actor.mingqing.peasants；佃农/军户/流民；邻里/亲族
- **harms**: 追征/加税/徭役/军役；夺田/夺畜/奴婢化/流亡；高利贷/债务/家庭分离/连坐

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 田税/徭役/军役长期拖欠：追征/加税/夺田/差役/军役；小农/佃农/军户流亡/奴婢化/抗争，邻里/亲族连带。
- **text_explicit**: 若田税/徭役/军役长期拖欠，守令/乡里/卫所/粮长（后）追征/加税/差役/军役/夺田/夺畜/追索邻里亲族；小农/佃农/军户或流亡/抗争/奴婢化/佃农化；国家财政/军役/田地/人口/里甲—黄册（后）/田税受损；一条鞭/摊丁入亩/改革（后）。
- **distribution**: 小农/佃农/军户/家族邻里/国家

###### accounting
- **counted**: 田籍/户籍/屯田；守令/乡里；卫所/军户
- **uncounted**: 流民/逃亡；军户家属/女性/儿童；奴婢/佃仆

### consequence
- **note**: 拖欠→追征/加税/夺田/追索；条件性，无固定数值。
- **evidence_refs**: ev.obligation.mingqing.grain-tax
- **outcomes**（2 项）

## outcome.mingqing.heavy-law
- **id**: outcome.mingqing.heavy-law
- **who_orders**（1 项）

### 皇帝/明太祖/皇权
- **name**: 皇帝/明太祖/皇权
- **who_executes**（3 项）

### 刑部/大理寺/御史台/地方官
- **name**: 刑部/大理寺/御史台/地方官

### 锦衣卫/厂卫（后）
- **name**: 锦衣卫/厂卫（后）

### 里甲/乡里/告发者（条件性）
- **name**: 里甲/乡里/告发者（条件性）
- **who_bears**（4 项）

### 官吏/贪吏/豪强
- **name**: 官吏/贪吏/豪强

### 功臣/武将（被清算，条件性）
- **name**: 功臣/武将（被清算，条件性）

### 民众/军户/家属/邻里/亲族
- **name**: 民众/军户/家属/邻里/亲族

### 士大夫/言官（被廷杖/处死/贬谪）
- **name**: 士大夫/言官（被廷杖/处死/贬谪）
- **harms**: 处死/赐死/族诛；廷杖/连坐/籍没/迁徙；士大夫/言官/家属/门生/邻里连带；政治恐怖/告发/皇权扩张

### magnitude
- **basis**: 《大明律》《大诰》（1385）《明史·刑法志》《明太祖实录》载重典/连坐/族诛/籍没/迁徙/廷杖；具体人数/案件/评价有争议；本包不写名单/数字。
- **note**: 不猎奇/不浪漫化；不写“专制本质/儒家专制”。
- **distribution**: 贪吏/豪强/功臣/武将/民众/军户/家属/邻里/亲族承担；皇权/告发者/新官僚/国家（条件性）得利；士大夫/言官受挫。
- **text_concise**: 重典/大诰/严刑/连坐：贪吏/豪强/功臣/民众/家属被处死/流放/籍没/迁徙；皇权/秩序/告发/恐怖并存。
- **text_explicit**: 明初以重典/严刑/《大明律》/《大诰》/监察/连坐/族诛/廷杖/籍没/迁徙惩贪/治吏/治乱世；贪吏/豪强/功臣/武将/民众/军户/家属/邻里/亲族被处死/流放/籍没/迁徙/连坐；皇权/告发/新官僚/秩序（条件性）得利；士大夫/言官/民众/家属承担政治恐怖；明中后期宽政/宦官/厂卫/党争/文字狱（后）；不是现代法治/人权。
- **mechanism_effects**: emit_consequence；add_obligation
- **sources**（2 项）

### 《大明律》/《御制大诰》（1385）/《明史·刑法志》/《明太祖实录》
- **label**: 《大明律》/《御制大诰》（1385）/《明史·刑法志》/《明太祖实录》
- **note**: 重典/大诰/连坐/族诛/籍没/迁徙/廷杖；皇帝/官僚视角。

### Mote 1999; Brook 1998
- **label**: Mote 1999; Brook 1998
- **note**: 明初政治/制度/社会/文化；评价争议。
- **contestation**（1 项）

### contestation
- **note**: 重典/大诰/功臣案/廷杖/连坐/族诛的规模/人数/评价有争议；本包不写名单/数字。

### memory
- **note**: 官修实录/《明史》多记皇帝/制度/案件；被处死者/家属/门生/邻里/民众自述少；本包标明沉默/视角。

### accounting
- **counted**: 贪吏/豪强/功臣/武将/民众/军户；大诰/大明律/监察
- **uncounted**: 家属/门生/邻里/亲族连带；女性/儿童；被处死者/被迁者自述；民众/军户的恐惧/抵抗

## outcome.mingqing.garrison-colonization
- **id**: outcome.mingqing.garrison-colonization
- **who_orders**（1 项）

### 皇帝/大都督府/户部
- **name**: 皇帝/大都督府/户部
- **who_executes**（2 项）

### 卫所/军官/守令/乡里
- **name**: 卫所/军官/守令/乡里

### 军户/屯田军/民屯农民
- **name**: 军户/屯田军/民屯农民
- **who_bears**（5 项）

### 军户/屯田军/军余
- **name**: 军户/屯田军/军余

### 流民/小农/佃农
- **name**: 流民/小农/佃农

### 军户家属/女性/儿童
- **name**: 军户家属/女性/儿童

### 被迁徙/屯田/民屯者
- **name**: 被迁徙/屯田/民屯者

### 屯田被侵/占役者/奴婢/佃仆
- **name**: 屯田被侵/占役者/奴婢/佃仆
- **harms**: 军户世袭/军役/戍边/征伐；屯田/军粮/军饷/占役/屯田被侵；迁徙/屯田/民屯/家庭分离；军户逃亡/被追索/奴婢化；战争/北伐/统一/边防/死亡

### magnitude
- **basis**: 《明史·兵志》《明史·食货志》《明太祖实录》载卫所/军户/屯田/军役/垦荒/迁徙；军户/田亩/人口无确数；本包不写精确数字；试点估算。
- **note**: 不写具体兵力/屯田数/伤亡；不猎奇。
- **distribution**: 军户/屯田军/流民/小农/佃农/奴婢承担军役/屯田/迁徙/田税/徭役；国家/卫所/军官/士绅/地主得利；女性/儿童/家内劳动未入账。
- **text_concise**: 卫所/军户/屯田/垦荒：军户世袭/军役/屯田/戍边；流民/小农/佃农承担迁徙/屯田/田税/徭役；军户逃亡/占役/屯田被侵/战争并存。
- **text_explicit**: 明初以北伐/卫所/军户/屯田/垦荒/复业重建兵源/军粮/农业/户籍；军户世袭/军役/屯田/戍边/征伐，屯田/军粮/军饷/开中法（后）；流民/小农/佃农承担迁徙/屯田/田税/徭役/军役；军官/勋贵/卫所占役/屯田被侵/军饷不足使军户逃亡/被追索/奴婢化；北伐/统一/边防/战争/土木堡（后）/后金/清（后）；国家/卫所/军官/士绅/地主得利，军户/农民/佃农/奴婢/女性/儿童承担。
- **mechanism_effects**: add_obligation；change_register；migrate_population
- **sources**（2 项）

### 《明史·兵志》/《食货志》/《明太祖实录》
- **label**: 《明史·兵志》/《食货志》/《明太祖实录》
- **note**: 卫所/军户/屯田/军役/垦荒/迁徙；国家/士大夫视角。

### Mote 1999; von Glahn 2016; Brook 1998
- **label**: Mote 1999; von Glahn 2016; Brook 1998
- **note**: 明代军事/财政/经济/社会；估算/争议。
- **contestation**（1 项）

### contestation
- **note**: 卫所/军户/屯田/垦荒/迁徙的数字/效果/评价有争议；军户/农民/女性/儿童自述少；本包不写具体数字。

### memory
- **note**: 官修实录/《明史》多记国家/制度/战事；军户/农民/佃农/女性/儿童/奴婢少自述；逃亡/流民/抗争有零星记录。

### accounting
- **counted**: 卫所/军户/屯田；守令/乡里；田税/徭役/军粮
- **uncounted**: 军户家属/女性/儿童；逃军/军余；屯田被侵/佃农/奴婢；战争/迁徙/死亡者；军民自述
- **facts**（12 项）

## fact.mingqing.ming-founded
- **id**: fact.mingqing.ming-founded
- **region_id**: OZ-01
- **domain**: 政
- **aspect**: 合
- **statement**: 1368年朱元璋称帝/国号大明；明军北伐/攻克大都/元顺帝北逃/元廷北迁；北元/蒙古/各地割据/红巾残部（条件性）；明初皇权/功臣/中书省/六部/御史台。
- **evidence**: 《明史》/《明太祖实录》；Mote；1368/北伐细节有争议。
- **carrier**: actor.mingqing.crown；开国功臣/武将/儒生/民众
- **constraint**: 元末战争/红巾/灾荒/财政/割据/北元；明初统一/重建/重典/卫所/垦荒；不是“无代价盛世”。

### trend
- **direction**: improving
- **evidence**: 1368明开国/北伐/大都/元廷北迁；后统一/永乐/明中后期/清/晚清。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 《明史》/《明太祖实录》；Mote 1999
- **label**: 《明史》/《明太祖实录》；Mote 1999
- **note**: 明开国/北伐/元廷北迁；国家/士大夫视角。

## fact.mingqing.han-restoration
- **id**: fact.mingqing.han-restoration
- **region_id**: OZ-01
- **domain**: 政/文
- **aspect**: 知
- **statement**: 1367北伐檄文“驱逐胡虏，恢复中华，立纲陈纪，救济斯民”；1368明开国/复汉官威仪/衣冠/礼乐/礼法/程朱理学/科举（1370开科）；华夷/正统/朝贡/宗藩（后）；14世纪华夷/正统/复汉话语，不是现代民族主义。
- **evidence**: 北伐檄文（1367）/《明太祖实录》/《明史》；Mote；评价/转型争议。
- **carrier**: actor.mingqing.crown；actor.mingqing.literati；北伐军/红巾/士人/民众
- **constraint**: 华夷/正统/复汉/礼乐/礼法/程朱/科举/朝贡；蒙古/色目/元遗民/降附/边疆/近代民族（条件性/复杂）；不是现代民族主义/种族主义。

### trend
- **direction**: improving
- **evidence**: 1368明开国/复汉官威仪/礼法/科举；明/清华夷/正统/小中华/近代民族；不是单线。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 北伐檄文（1367）/《明太祖实录》/《明史》；Mote 1999
- **label**: 北伐檄文（1367）/《明太祖实录》/《明史》；Mote 1999
- **note**: 华夷/正统/复汉/礼法/科举；皇帝/士大夫视角。

## fact.mingqing.heavy-law
- **id**: fact.mingqing.heavy-law
- **region_id**: OZ-01
- **domain**: 政/法
- **aspect**: 安
- **statement**: 明初重典/严刑/《大明律》/《大诰》（1385）/监察/连坐/族诛/廷杖/籍没/迁徙；1380废丞相/胡惟庸；1393蓝玉；锦衣卫（后）；仁宣宽政/宦官/厂卫/党争（后）；不是现代法治。
- **evidence**: 《大明律》/《大诰》/《明史·刑法志》/《明太祖实录》；Mote；重典/功臣案/评价有争议。
- **carrier**: actor.mingqing.crown；御史台/刑部/大理寺/地方官；士大夫/言官/民众/军户
- **constraint**: 重典/大诰/皇权/监察/连坐/族诛/籍没/迁徙/廷杖；士大夫/言官/民众/军户/家属/邻里/亲族；后宽政/宦官/厂卫/党争。

### trend
- **direction**: stable
- **evidence**: 1368—1385重典/大诰/废丞相/胡惟庸/蓝玉；仁宣宽政/宦官/厂卫/党争（后）；起伏。
- **valid_from**: 1368
- **valid_to**: 1644
- **sources**（1 项）

### 《大明律》/《大诰》/《明史·刑法志》/《明太祖实录》；Mote 1999
- **label**: 《大明律》/《大诰》/《明史·刑法志》/《明太祖实录》；Mote 1999
- **note**: 重典/大诰/律令/监察/皇权；评价争议。

## fact.mingqing.land-recovery
- **id**: fact.mingqing.land-recovery
- **region_id**: OZ-01
- **domain**: 农/税
- **aspect**: 地
- **statement**: 明初招抚流亡/垦荒/复业/民屯/军屯/水利/农桑；田税/徭役/户籍/里甲—黄册（1381后）/粮长（1371后）/鱼鳞图册（后）；豪强/士绅/寺院隐占/包荒/转嫁（条件性）；一条鞭（1581后）/摊丁入亩（1712/1723后）。
- **evidence**: 《明史·食货志》/《明太祖实录》/《明会典》；Brook/von Glahn；户口/田亩/数字无确数。
- **carrier**: actor.mingqing.crown；actor.mingqing.local-officials；actor.mingqing.peasants
- **constraint**: 战乱/荒田/流民/水利/豪强/隐占/包荒/转嫁/逃亡；里甲—黄册/粮长/一条鞭/摊丁入亩为后续；不是1368已发生。

### trend
- **direction**: improving
- **evidence**: 1368明初垦荒/屯田/复业；1381里甲—黄册；1581一条鞭；1712/1723摊丁入亩（后）；不是单线。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·食货志》/《明太祖实录》/《明会典》；Brook 1998; von Glahn 2016
- **label**: 《明史·食货志》/《明太祖实录》/《明会典》；Brook 1998; von Glahn 2016
- **note**: 垦荒/屯田/田税/里甲—黄册/一条鞭；估算/争议。

## fact.mingqing.garrison
- **id**: fact.mingqing.garrison
- **region_id**: OZ-01
- **domain**: 军
- **aspect**: 合
- **statement**: 明初卫所/军户/屯田/兵农合一/军户世袭/军役/军粮/军饷；北伐/统一/边防；军官/占役/屯田被侵/军户逃亡（条件性）；1449土木堡；明中后期募兵/军饷；清八旗/绿营（后）。
- **evidence**: 《明史·兵志》/《明太祖实录》；Mote；卫所/军户/屯田数字/时间有争议。
- **carrier**: actor.mingqing.military；卫所/军户/军官；国家/都督府/户部
- **constraint**: 卫所/军户/军役/屯田/军粮/军饷；军官/占役/屯田被侵/军户逃亡/军饷不足；北伐/统一/边防/土木堡/后金/清。

### trend
- **direction**: stable
- **evidence**: 1368卫所/军户/屯田；1449土木堡；明中后期募兵/军饷；清八旗/绿营（后）。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·兵志》/《明太祖实录》；Mote 1999
- **label**: 《明史·兵志》/《明太祖实录》；Mote 1999
- **note**: 卫所/军户/屯田/军役/边防；估算/争议。

## fact.mingqing.census
- **id**: fact.mingqing.census
- **region_id**: OZ-01
- **domain**: 政/税
- **aspect**: 知
- **statement**: 里甲—黄册（1381）/粮长（1371后）/鱼鳞图册（后）/户籍/田籍/赋役；110户为里/里长/甲首；1368入场未发生（条件性）。
- **evidence**: 《明史·食货志》/《明会典》/方志；Mote；时间/数字/效果有争议。
- **carrier**: actor.mingqing.local-officials；里甲/粮长/乡里；户部/守令
- **constraint**: 户籍/田籍/赋役/里甲/粮长；豪强/士绅/寺院隐占/漏籍/包荒/转嫁；农民/军户逃亡/拖欠；执行走样。

### trend
- **direction**: stable
- **evidence**: 1381里甲—黄册；1371粮长；15—16世纪里甲/粮长/一条鞭（后）；不是完美户籍。
- **valid_from**: 1381
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·食货志》/《明会典》；Mote 1999; Brook 1998
- **label**: 《明史·食货志》/《明会典》；Mote 1999; Brook 1998
- **note**: 里甲—黄册/粮长/鱼鳞图册/赋役。

## fact.mingqing.silver-reform
- **id**: fact.mingqing.silver-reform
- **region_id**: OZ-01
- **domain**: 财/税
- **aspect**: 合
- **statement**: 明中后期白银/一条鞭（1581）/赋役合并/折银/按亩/商税/市场/士绅/宗族/市镇；1368入场未发生（条件性）；清摊丁入亩（1712/1723后）；不是“资本主义萌芽/近代化”。
- **evidence**: 《明史·食货志》/《明会典》/《明神宗实录》；Brook/von Glahn；白银/一条鞭/规模/评价有争议。
- **carrier**: actor.mingqing.merchants；士绅/地主/官僚/商人；国家/户部/地方官
- **constraint**: 白银/市场/田亩/户籍/赋役/商税/士绅/宗族/市镇；农民/佃农/军户/流民/女性/奴婢/区域差异；晚明加派/农民起义/清（后）。

### trend
- **direction**: improving
- **evidence**: 1581一条鞭/白银/市场/士绅/宗族；1712/1723摊丁入亩（后）；晚清/近代。
- **valid_from**: 1581
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·食货志》/《明会典》；Brook 1998; von Glahn 2016
- **label**: 《明史·食货志》/《明会典》；Brook 1998; von Glahn 2016
- **note**: 白银/一条鞭/商业/财政；反对“资本主义萌芽”目的论。

## fact.mingqing.qing-conquest
- **id**: fact.mingqing.qing-conquest
- **region_id**: OZ-01
- **domain**: 政/军
- **aspect**: 安
- **statement**: 后金1616/清1636/1644入关/南明/台湾明郑1683/三藩1673—81/准噶尔/西藏/新疆/摊丁入亩（1712/1723）/广州一口（1757）/晚清（1840后）；满蒙藏多元帝国；1368入场未发生（条件性）。
- **evidence**: 《清史稿》/《清实录》/《清会典》；Mote/Rawski/Kuhn；征服/评价争议。
- **carrier**: 清/满洲/八旗/汉官僚/蒙古/藏/新疆；明/南明/农民军/台湾/三藩；列强/晚清
- **constraint**: 征服/战争/剃发/迁界/文字狱/南明/台湾/三藩/准噶尔/西藏/新疆/摊丁入亩/广州一口/晚清列强；评价争议；不是1368已发生。

### trend
- **direction**: stable
- **evidence**: 1644清入关/1683台湾/1723摊丁入亩/1757广州一口/1840晚清；评价争议。
- **valid_from**: 1644
- **valid_to**: 1912
- **sources**（1 项）

### 《清史稿》/《清实录》/《清会典》；Mote 1999; Rawski 1998; Kuhn 2002
- **label**: 《清史稿》/《清实录》/《清会典》；Mote 1999; Rawski 1998; Kuhn 2002
- **note**: 清/满蒙藏/八旗/晚清；评价争议。

## fact.mingqing.yangming
- **id**: fact.mingqing.yangming
- **region_id**: OZ-01
- **domain**: 文/学
- **aspect**: 知
- **statement**: 明中后期王阳明（1472—1529）/心即理/致良知/知行合一/满街都是圣人/讲学/书院/泰州学派；批评程朱/科举/空谈；1368入场未发生（条件性）；不是现代个人主义/自由主义/宗教。
- **evidence**: 王阳明《传习录》/《大学问》/《明儒学案》/《明史》；Mote/Brook；评价有争议。
- **carrier**: 王阳明/心学学者/讲学/书院；士大夫/商人/地方/泰州学派（后）
- **constraint**: 心学/讲学/书院/士大夫/商人/地方/泰州学派；程朱/官学/科举批评；张居正禁讲学（条件性）；不是现代个人主义/自由主义。

### trend
- **direction**: improving
- **evidence**: 16世纪王阳明/心学/讲学/书院/泰州学派；明末/清/日本/朝鲜影响；有争议。
- **valid_from**: 1508
- **valid_to**: 1644
- **sources**（1 项）

### 王阳明《传习录》/《大学问》；《明儒学案》/《明史》；Mote 1999; Brook 1998
- **label**: 王阳明《传习录》/《大学问》；《明儒学案》/《明史》；Mote 1999; Brook 1998
- **note**: 阳明心学/讲学/士大夫/社会；评价争议。

## fact.mingqing.kaozheng
- **id**: fact.mingqing.kaozheng
- **region_id**: OZ-01
- **domain**: 文/学
- **aspect**: 知
- **statement**: 明清之际顾炎武/黄宗羲/王夫之与清乾嘉考据/经世；训诂/音韵/考据/经世/天下兴亡/田制/财政/君主批评；1368入场未发生（条件性）；不是现代科学/启蒙/民族主义/资本主义。
- **evidence**: 《日知录》/《明夷待访录》/《读通鉴论》/《四库全书》；Mote/von Glahn；评价有争议。
- **carrier**: 顾炎武/黄宗羲/王夫之/乾嘉学者/经世派；士大夫/书院/书坊/印刷/清官员
- **constraint**: 考据/经世/乾嘉/四库/文字狱；程朱/阳明/八股/空谈批评；清/晚清/近代；不是现代科学/启蒙/民族主义。

### trend
- **direction**: improving
- **evidence**: 明清之际/乾嘉考据/经世；晚清/近代；评价有争议。
- **valid_from**: 1650
- **valid_to**: 1912
- **sources**（1 项）

### 《日知录》/《明夷待访录》/《读通鉴论》；《四库全书》；Mote 1999; von Glahn 2016
- **label**: 《日知录》/《明夷待访录》/《读通鉴论》；《四库全书》；Mote 1999; von Glahn 2016
- **note**: 考据/经世/明清之际/清；评价争议。

## fact.mingqing.gentry-evasion
- **id**: fact.mingqing.gentry-evasion
- **region_id**: OZ-01
- **domain**: 地/税
- **aspect**: 地
- **statement**: 豪强/士绅/寺院隐占/包荒/漏籍/转嫁/高利贷是垦荒/屯田/田税/徭役的条件性阻力；1368入场未必然/程度因地区/时期而异；可经里甲—黄册（1381后）/一条鞭（1581后）/清改革变化。
- **evidence**: 《明史·食货志》/《明太祖实录》/《明会典》；Brook/von Glahn；条件性。
- **carrier**: actor.mingqing.literati（士绅）；豪强/寺院/乡里；actor.mingqing.peasants
- **constraint**: 隐占/包荒/漏籍/转嫁/高利贷规模/程度地区/时期差异大；本包以条件性（初始 false）表示，不预设1368已严重。

### trend
- **direction**: stable
- **evidence**: 1368初始false（不预设已严重）；随垦荒/屯田/田税/士绅/宗族/战争/党争可恶化/缓解（条件性）。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·食货志》/《明太祖实录》；Brook 1998; von Glahn 2016
- **label**: 《明史·食货志》/《明太祖实录》；Brook 1998; von Glahn 2016
- **note**: 豪强/士绅/寺院/隐占/包荒/转嫁；国家/士大夫视角。

## fact.mingqing.military-abuse
- **id**: fact.mingqing.military-abuse
- **region_id**: OZ-01
- **domain**: 军
- **aspect**: 安
- **statement**: 军官/勋贵/卫所占役/侵吞屯田/军饷不足/军户逃亡是卫所—军户—屯田的条件性阻力；1368入场未必然/程度因地区/时期而异；可经整顿/募兵/军饷/清改革（后）。
- **evidence**: 《明史·兵志》/《明太祖实录》；Mote；条件性/地区差异。
- **carrier**: 军官/勋贵/卫所；军户/屯田军/国家
- **constraint**: 占役/屯田被侵/军饷不足/军户逃亡规模/程度地区/时期差异大；本包以条件性（初始 false）表示。

### trend
- **direction**: stable
- **evidence**: 1368初始false；随军饷/屯田/军官/战争/土木堡/后金/清可恶化/整顿（条件性）。
- **valid_from**: 1368
- **valid_to**: 1912
- **sources**（1 项）

### 《明史·兵志》/《明太祖实录》；Mote 1999
- **label**: 《明史·兵志》/《明太祖实录》；Mote 1999
- **note**: 卫所/军户/占役/屯田被侵/军户逃亡；国家/士大夫视角。
- **registers**（4 项）

## registers
- **region**: OZ-01
- **register**: reclaimed_land
- **value**: 0
- **unit**: 顷（试点估算）
- **year**: 1368
- **basis**: 明初垦荒/屯田/复业田亩无确数；初始0，规则执行后按试点估算增加，待校准。
- **note**: 规则用领域量；不显示为排名/分数。

## registers
- **region**: OZ-01
- **register**: garrison_households
- **value**: 0
- **unit**: 户（军户，试点估算）
- **year**: 1368
- **basis**: 明初军户/卫所数无确数；初始0，规则执行后按试点估算增加，待校准。
- **note**: 规则用领域量；不代表精确军户/人口。

## registers
- **region**: OZ-01
- **register**: grain_tax
- **value**: 500000
- **unit**: 石（明初田税，试点估算）
- **year**: 1368
- **basis**: 明初税粮/田税无确数；据《明史·食货志》/研究估算，取50万石为试点估算（争议），待校准。
- **note**: 试点估算；不把册籍数当总人口/总田亩。

## registers
- **region**: OZ-01
- **register**: registered_households
- **value**: 6000000
- **unit**: 户（试点估算）
- **year**: 1368
- **basis**: 明初战后户口无确数；据《明史·食货志》/后世研究估算约600万户（争议），待校准。
- **note**: 试点估算；不代表精确人口。
- **flows**（2 项）

## flow.mingqing.land
- **id**: flow.mingqing.land
- **region**: OZ-01
- **register**: reclaimed_land
- **op**: add
- **value**: 2000
- **unit**: 顷（试点估算）
- **requires**: fact.mingqing.land-recovery
- **startYear**: 1368
- **endYear**: 1398
- **note**: 明初垦荒/屯田/复业的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《明太祖实录》/《明史·食货志》

## flow.mingqing.grain
- **id**: flow.mingqing.grain
- **region**: OZ-01
- **register**: grain_tax
- **op**: add
- **value**: 20000
- **unit**: 石（明初田税，试点估算）
- **requires**: fact.mingqing.land-recovery
- **startYear**: 1368
- **endYear**: 1398
- **note**: 以垦荒/屯田/田税为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《明史·食货志》；von Glahn 2016
