# 德川日本 · seat.northeast-asia.tokugawa

- 编号：seat.northeast-asia.tokugawa
- 入局年：1603
- 起始年：1603；主盘终年 1900
- 该席全部可入局年（号表）：1603（本文件为其中 1603 年）
- 来源条数：8
- 原文字数（汉字，含全部字段）：约 32,435
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.northeast-asia.tokugawa
- **dossier_ref**: dossier.northeast-asia.tokugawa
- **area_era_ref**: OZ-02-B4
- **start_year**: 1603
- **entry_year**: 1603
- **entry_period**: E7

## arena
- **forums**（3 项）

### venue.tokugawa.bakufu
- **id**: venue.tokugawa.bakufu
- **name**: 江户城/幕阁（将军—大老/老中/若年寄/奉行）
- **note**: 1603年德川家康任征夷大将军；幕府/大名/旗本/御家人；武家诸法度（1615）/参勤交代（1635）为后续条件。

### venue.tokugawa.village
- **id**: venue.tokugawa.village
- **name**: 村—名主/本百姓/村请（年贡/夫役）
- **note**: 太阁检地（1580s—1590s）/石高/村高/名主/本百姓/村请；年贡/夫役/五人组（后）/村请。

### venue.tokugawa.han
- **id**: venue.tokugawa.han
- **name**: 藩—大名/藩士/城下町
- **note**: 大名/藩/藩士/家禄/城下町；亲藩/谱代/外样；改易/转封/参勤（后）。
- **vetoes**（2 项）

### vetoes
- **who**: 将军/幕阁/大老/老中/若年寄
- **note**: 幕府/将军权威；大名/旗本/御家人/朝廷/寺社；武家诸法度（1615）/参勤（1635）为后续。

### vetoes
- **who**: 大名/藩/武士/村/町人/寺社（抵抗/条件性）
- **note**: 大名/藩/家臣/农民/町人/寺社；改易/转封/年贡/村请/一揆/逃散/町人/寺社（条件性）。
- **ruling_coalition**（6 项）

## 德川家康/将军—幕阁（大老/老中/若年寄/奉行）
- **name**: 德川家康/将军—幕阁（大老/老中/若年寄/奉行）
- **role**: 1603年征夷大将军/江户幕府；幕藩/大名/旗本/御家人；武家诸法度（后）

## 大名—藩（亲藩/谱代/外样）
- **name**: 大名—藩（亲藩/谱代/外样）
- **role**: 知行/石高/军役/普请/参勤（后）；改易/转封

## 旗本/御家人/藩士（武士）
- **name**: 旗本/御家人/藩士（武士）
- **role**: 家禄/俸禄米/主从/武艺/文治；兵农分离/城下町

## 村—名主/本百姓/小作/村请
- **name**: 村—名主/本百姓/小作/村请
- **role**: 年贡/夫役/村请/五人组（后）；本百姓/水吞/名子

## 町人/两替/问屋/株仲间（后）
- **name**: 町人/两替/问屋/株仲间（后）
- **role**: 城下町/市场/商/金融；株仲间（后）

## 寺社/僧侣/神职
- **name**: 寺社/僧侣/神职
- **role**: 寺社/神佛/禁教/寺请（后）；檀家/信众
- **initial_goal_cluster_refs**: goal.tokugawa.order
- **initial_current_refs**: current.tokugawa.bakufu-order；current.tokugawa.kokudaka；current.tokugawa.neoconfucian
- **in_force_policies**: clause.tokugawa.kokudaka
- **actor_refs**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；actor.tokugawa.peasants；actor.tokugawa.merchants；actor.tokugawa.temples

## entry_card
- **who_rules**: 德川家康（1603年任征夷大将军，江户幕府）与幕阁/大名/旗本/御家人；以幕藩/石高/兵农分离/主从/朱子学名分重建秩序。
- **promise**: 以幕藩/大名知行/军役/普请/石高/兵农分离/年贡/村请/朱子学名分稳定战后秩序；实际有年贡/夫役/村请/改易/转封/主从/家禄/町人/寺社负担/代价。
- **who_waits_for_failure**: 丰臣氏/大坂（1615灭，后续条件）/未服大名/外样/浪人/朝廷/寺社；农民/村/町人/武士/家臣；基督教/寺社/外国（锁国后）；萨摩/长州等外样（幕末，后）。
- **debts**: 大名/旗本/御家人的知行/家禄/主从/军役回报；村/名主/本百姓的村请/年贡/夫役/治安安排；寺社/神佛/禁教/寺请（后）；对丰臣/大坂/朝廷/天皇/公家的处理（1603后/1615后）
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.tokugawa.kokudaka
- **note**: 太阁检地/石高/村高/名主/本百姓/村请；年贡/夫役/凶作/逃散/村请；石高/米/年贡无确数；兵农分离/城下町。

### bottlenecks
- **fact**: fact.tokugawa.bakufu-order
- **note**: 1603年幕府初立；丰臣/大坂/未服大名/外样/朝廷/寺社/浪人尚在；武家诸法度（1615）/参勤（1635）/改易/转封为后续；不是已稳固的“太平”。

### bottlenecks
- **fact**: fact.tokugawa.neoconfucian
- **note**: 朱子学/名分/主从/礼法/武家/藩校/寺子屋；林罗山/藤原惺窝等；朱子学/名分/武家/町人/农民；不是“自古武士道/神国”本质。
- **undercurrents**: 公仪—武家诸法度/幕藩（后：1615/1635）；兵农分离—石高—村请—年贡；朱子学—名分/主从/礼法；神祇/寺社/神佛习合/禁教（后）；町人/市场/两替/株仲间（后）；国学/兰学/开国（后：18—19世纪）
- **paths**: 大坂/丰臣（1615）/大名改易/转封/武家诸法度（1615）/参勤（1635）；石高/兵农分离/村请/年贡/夫役/五人组（后）；朱子学/名分/礼法/武家/藩校/寺子屋；锁国/禁教/寺请（1630s后）；町人/株仲间/两替（后）；国学/兰学（后）；开国（1853后）
- **regions**: OZ-02；SR-02-02
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1603
- **end_year**: 1868
- **label**: 江户幕府（1603—1868）
- **note**: W3 入场为1603年江户开幕；大坂（1615）/武家诸法度（1615）/参勤（1635）/锁国（1630s）/町人/国学/兰学/开国（1853）/明治（1868）为条件性后续；具体人物细节留 W4/W6。

## visibility
- **default**: court
- **note**: 将军/幕阁/大名/旗本/藩士；村/名主/本百姓；町人/寺社；农民/町人/女性/被差別/アイヌ/琉球多经武士/官府/寺社记录，自述少。
- **composite_note**: 真实政体/人物/制度为主：1603年德川家康任征夷大将军、江户幕府、幕藩/石高/兵农分离/主从/朱子学均有据。入场卡的“承诺/瓶颈/潜流”为据史料重建的处境复合，不是当事人原话；石高/人口/年贡/武士家禄数字无确数，以估算/争议标注。
- **evidence**（4 项）

## ev.tokugawa.1603
- **id**: ev.tokugawa.1603
- **statement**: 1603年德川家康任征夷大将军、开江户幕府；1605年秀忠继任；1615年大坂之阵/武家诸法度；1635年参勤交代；1630s锁国；18c町人/国学/兰学；1853开国；1868明治。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman, Early Modern Japan；Jansen, The Making of Modern Japan
- **date**: 1603
- **place**: 江户（武藏）
- **uncertain**: 1603年幕府/大名配置/石高/家禄数字无确数；武家诸法度/参勤/锁国时间/程度有差异；本包不写具体人物。

## ev.tokugawa.kokudaka
- **id**: ev.tokugawa.kokudaka
- **statement**: 太阁检地（1580s—1590s）/石高/村高/名主/本百姓/村请/年贡/夫役；兵农分离/刀狩（1588）/城下町；幕藩/大名/旗本/御家人/藩士/家禄；全国石高约1,800万石（庆长年间，约数/争议）。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《宽政重修诸家谱》；Totman, Early Modern Japan；Thomas C. Smith, The Agrarian Origins of Modern Japan；John W. Hall (ed.), The Cambridge History of Japan, Vol. 4
- **uncertain**: 石高/村高/人口/年贡/家禄数字/时间有争议；本包不写精确数字。

## ev.tokugawa.ideology
- **id**: ev.tokugawa.ideology
- **statement**: 朱子学（藤原惺窝/林罗山等）/名分/主从/礼法/武家/藩校/寺子屋；神祇/寺社/神佛习合/禁教/寺请（后）；不是“自古武士道/神国”本质。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/林罗山文集；Herman Ooms, Tokugawa Ideology；Eiko Ikegami, The Taming of the Samurai
- **uncertain**: 朱子学/官学/武士道/神道/国学分期/影响有争议；本包以条件性表述。

## ev.tokugawa.composite
- **id**: ev.tokugawa.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据史料重建的复合处境；非德川家康/幕阁原话。
- **evidence_status**: composite
- **source_refs**: 《德川实纪》；Totman 1993；Jansen 2000
- **disputes**（3 项）

## dispute.tokugawa.bakufu
- **id**: dispute.tokugawa.bakufu
- **question**: 幕藩体制/幕府/大名控制如何评价？
- **positions**: 1603年幕府初立/大名/丰臣/朝廷/寺社尚在；武家诸法度/参勤/改易为后续；有“稳定/和平” vs “统制/改易/负担”之争。
- **note**: 本包不写“德川=太平/封建”单线；写条件/后续/代价。

## dispute.tokugawa.kokudaka
- **id**: dispute.tokugawa.kokudaka
- **question**: 石高/村请/年贡/兵农分离如何评价？
- **positions**: 检地/石高/村请/年贡/兵农分离稳定税收/兵源/农业；也有农民负担/村请/逃散/一揆/身份/差別；数字/效果有争议。
- **note**: 本包不写具体数字/不写“农奴制”本质。

## dispute.tokugawa.seclusion
- **id**: dispute.tokugawa.seclusion
- **question**: 锁国/禁教/寺请/町人/国学/兰学/开国如何评价？
- **positions**: 锁国（1630s）/禁教/寺请；町人/市场/两替/株仲间（后）/国学（后）/兰学（后）/开国（1853后）；有“闭关/停滞” vs “有限交流/内部发展”之争。
- **note**: 本包不写“锁国=完全封闭/停滞”；均为1603后条件性发展。

## composite_mark
- **type**: mixed
- **reason**: 真实政体/人物/制度为主；入场处境、部分行动者边界与“武士/农民/町人”概括为据证复合；不虚构统治者。
- **attested_part**: 1603江户开幕、幕藩/石高/兵农分离/村请/年贡、朱子学/名分、武家诸法度/参勤/锁国/町人/国学/兰学/开国（后）。
- **composite_part**: 入场卡；石高/人口/年贡/家禄数估算；部分基层/女性/被差別/アイヌ/琉球表述为推断。
- **source_confidence**: high
- **notes**: W3 席位包；本 pack 取1603；锁国/参勤/町人/国学/兰学/开国为条件性后续；goalClusters 用 W0 单 claim 顶层；criteria 含结构化 test；objects.flows/currentCandidates 供 W3 规则。

## 档案与史料说明（dossier）

- **id**: dossier.northeast-asia.tokugawa

## names
- **endonym**: 江户幕府（徳川幕府；1603年德川家康任征夷大将军）
- **exonyms**: Tokugawa shogunate；Edo bakufu；德川幕府/江户时代（后世分期）；日本/Japan（外部）
- **period**: 1603—1868（江户幕府）；1868明治维新/1869版籍奉还/1871废藩置县（后续/扩展）

## composite_mark
- **type**: mixed
- **reason**: 真实政体/制度/人物为主；入场处境、部分行动者边界与“武士/农民/町人”概括为据证复合；不虚构统治者。
- **attested_part**: 1603江户开幕、幕藩/石高/兵农分离/村请/年贡、朱子学/名分、武家诸法度/参勤/锁国/町人/国学/兰学/开国（后）。
- **composite_part**: 入场卡；石高/人口/年贡/家禄数估算；部分基层/女性/被差別/アイヌ/琉球表述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《德川实纪》《武家诸法度》及现代研究（Totman、Jansen、Hall、Ooms、Smith、Ikegami、Walker）；入场处境复合由这些史料重建；数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体人物细节（如家康/秀忠/家光/吉宗/田沼/本居宣长/杉田玄白等名单），以集体行动者/职务/群体为主；农民/町人/女性/被差別/アイヌ/琉球以制度/史料推断与承担者方式写入。
- **region_refs**: OZ-02；SR-02-02
- **production_facts**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka；fact.tokugawa.neoconfucian；fact.tokugawa.daimyo-control；fact.tokugawa.seclusion；fact.tokugawa.chonin-market；fact.tokugawa.kokugaku；fact.tokugawa.lanxue；fact.tokugawa.opening；fact.tokugawa.famine；fact.tokugawa.samurai-hardship
- **relation_instances**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant；relation.tokugawa.chonin
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai；tradition.tokugawa.shinto-temples
- **actor_refs**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；actor.tokugawa.peasants；actor.tokugawa.merchants；actor.tokugawa.temples
- **institution_refs**: institution.tokugawa.bakuhan；institution.tokugawa.kokudaka；institution.tokugawa.samurai
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 将军/幕阁 vs 大名（亲藩/谱代/外样）/旗本/御家人/藩士
- **note**: 1603幕府初立；大名/丰臣/外样/旗本/御家人/藩士；武家诸法度（1615）/参勤（1635）/改易/转封；亲藩/谱代/外样差异/幕末。
- **evidence**: 《德川实纪》；Totman/Jansen。

## internal_differences
- **cleavage**: 武士/城下町 vs 村—名主/本百姓/小作/水吞/名子
- **note**: 兵农分离/石高/村请/年贡/夫役；本百姓/名主/小作/水吞/名子；年贡/凶作/逃散/一揆/村方三役；不是“农奴制”单线。
- **evidence**: 《德川实纪》；Smith/Totman。

## internal_differences
- **cleavage**: 町人—两替/问屋/株仲间（后） vs 武士/藩/农民；被差別/アイヌ/琉球/女性
- **note**: 城下町/市场/两替/问屋/株仲间（18c后）/心学；武士/藩/农民/町人；被差別部落/アイヌ/琉球/女性/孩子/老人；身份/差別/役负；不是“单一日本”。
- **evidence**: Totman/Jansen；Walker（アイヌ）；被差別/琉球研究（W4+）。

## internal_differences
- **cleavage**: 锁国/禁教/寺请/神佛 vs 兰学/国学/町人/开国（后）；幕府/朝廷/寺社/各藩
- **note**: 锁国（1630s）/禁教/寺请（后）/长崎/荷兰/中国/朝鲜/琉球/アイヌ；国学（18c后）/兰学（1774后）/町人/心学；开国（1853后）/幕末/明治；不是“完全封闭/停滞”。
- **evidence**: Totman 1993; Jansen 2000; Ooms 1985。
- **conflicts**（3 项）

## conflict.tokugawa.osaka
- **id**: conflict.tokugawa.osaka
- **when**: 1603—1615
- **between**: 德川/幕府 vs 丰臣/大坂/未服大名/浪人/朝廷/寺社
- **issue**: 1603江户开幕；1605秀忠；1614—1615大坂冬/夏之阵；1615武家诸法度/禁中并公家诸法度/寺社统制；改易/转封/浪人。
- **outcome**: 德川/幕府控制大名/朝廷/寺社/丰臣灭；浪人/大名/丰臣/朝廷/寺社/农民承担；不是“自然和平”。
- **evidence_status**: attested
- **note**: 《德川实纪》；评价争议；本包不写具体人物/战斗细节。

## conflict.tokugawa.shimabara
- **id**: conflict.tokugawa.shimabara
- **when**: 1630s—1638
- **between**: 幕府/藩 vs 天主教徒/农民/浪人/岛原·天草
- **issue**: 禁教/锁国（1633—39）/寺请/宗门改/岛原之乱（1637—38）/天草四郎；幕府/藩/荷兰/中国/朝鲜/琉球/アイヌ。
- **outcome**: 禁教/锁国/寺请/宗门改/长崎/荷兰/中国/朝鲜/琉球/アイヌ；天主教徒/农民/浪人/女性的抵抗/迫害；不是“宗教自由/宽容”。
- **evidence_status**: attested
- **note**: 《德川实纪》；评价争议；本包不写成1603已发生；不细写暴行。

## conflict.tokugawa.reform
- **id**: conflict.tokugawa.reform
- **when**: 18世纪—1850s
- **between**: 幕府/藩 vs 町人/农民/武士/国学/兰学/开国
- **issue**: 享保/宽政/天保改革（1716/1787/1841等，后续）；町人/两替/株仲间/心学；国学/兰学；天明/天保饥荒/一揆/打毁；1853黑船/1858安政条约/开国；幕末/明治。
- **outcome**: 幕府/藩/武士/町人/农民/国学/兰学/开国；幕府权威/财政/身份/锁国危机；不是“锁国=停滞/开国=进步”单线。
- **evidence_status**: attested
- **note**: 《德川实纪》；Totman/Jansen；评价争议。
- **external_links**（7 项）

## 印度洋—地中海航运圈
- **ref**: NET-01
- **name**: 印度洋—地中海航运圈
- **note**: 长崎/荷兰/中国/朝鲜/琉球/对马/虾夷/アイヌ；锁国后有限交流；银/铜/丝/瓷/书籍/兰学。

## 佛教网络
- **ref**: NET-07
- **name**: 佛教网络
- **note**: 日本佛教/寺请/檀家/葬祭/寺子屋；朝鲜/中国/印度/东南亚；神佛习合/神道。

## 儒教—汉字圈—科举
- **ref**: NET-10
- **name**: 儒教—汉字圈—科举
- **note**: 朱子学/汉字/儒学/朝鲜/中国/琉球/兰学/国学；日本无科举，以汉字/儒学/藩校/寺子屋为主。

## 知识—技术传播带
- **ref**: NET-11
- **name**: 知识—技术传播带
- **note**: 兰学/医学/天文/地理/测量/炮术/造船；长崎/荷兰/中国/朝鲜；18—19世纪。

## 明/清—朝贡/贸易/文字/儒学/佛教
- **ref**: OZ-01
- **name**: 明/清—朝贡/贸易/文字/儒学/佛教
- **note**: 长崎/中国/朝鲜/琉球/对马；锁国后有限交流；朱子学/汉学/佛教/医药/书籍。

## 朝鲜/琉球/对马/虾夷/アイヌ/萨摩
- **ref**: OZ-02
- **name**: 朝鲜/琉球/对马/虾夷/アイヌ/萨摩
- **note**: 朝鲜通信使/对马/琉球（萨摩）/アイヌ（虾夷）/萨摩（冲绳）；不是单一“日本”。

## 荷兰/欧洲/兰学/开国
- **ref**: OZ-07
- **name**: 荷兰/欧洲/兰学/开国
- **note**: 长崎出岛/荷兰商馆；兰学；1853黑船/1858安政条约/开国；明治。
- **succession_graph**（2 项）

## succession_graph
- **from**: 安土桃山/丰臣
- **to**: 江户幕府
- **year**: 1603
- **type**: 开幕/将军
- **note**: 1603年德川家康任征夷大将军/江户幕府；1605秀忠继任；1615大坂之阵/丰臣灭；武家诸法度/禁中并公家诸法度。
- **condition**: 关原（1600）/丰臣/大名/朝廷/寺社；德川/松平/亲藩/谱代/外样；不是“自然和平”。

## succession_graph
- **from**: 江户幕府
- **to**: 幕末/明治
- **year**: 1868
- **type**: 开国/维新/王政复古
- **note**: 1853黑船/1858安政条约/开国；幕末/尊王攘夷/大政奉还（1867）；1868明治维新/1869版籍奉还/1871废藩置县/1873地税/征兵/殖产兴业。
- **condition**: 列强/开国/幕府权威/财政/武士/农民/町人/国学/兰学/尊王攘夷/维新；不是“必然现代化”。
- **seat_refs**: seat.northeast-asia.tokugawa
- **currents_by_era**（6 项）

## currents_by_era
- **era**: B4（1603起）
- **current_ref**: current.tokugawa.bakufu-order
- **note**: 公仪—武家诸法度/幕藩：1603开幕即具条件；武家诸法度（1615）/参勤（1635）/改易/转封为后续；后幕末/明治。

## currents_by_era
- **era**: B4（1603起）
- **current_ref**: current.tokugawa.kokudaka
- **note**: 兵农分离—石高—村请—年贡：1603年已具条件（太阁检地/刀狩/兵农分离）；后享保/宽政/天保改革/村请/一揆。

## currents_by_era
- **era**: B4（1603起）
- **current_ref**: current.tokugawa.neoconfucian
- **note**: 朱子学—名分/主从/礼法：1603年条件（幕府/武家/朱子学）；后林罗山/藩校/寺子屋/国学/兰学/阳明学/古学。

## currents_by_era
- **era**: B4（1700前后）
- **candidate_ref**: current.tokugawa.chonin
- **note**: 町人—株仲间/两替/心学：候选；条件 fact.tokugawa.chonin-market=false（1603入场不生成）；城下町/市场/两替/问屋/株仲间/石田梅岩。

## currents_by_era
- **era**: B4—B5（18世纪）
- **candidate_ref**: current.tokugawa.kokugaku
- **note**: 国学—古道（本居宣长等）：候选；条件 fact.tokugawa.kokugaku=false（1603入场不生成）；古事记/万叶/古道/神道/大和心；不是现代民族主义。

## currents_by_era
- **era**: B4—B5（1774后）
- **candidate_ref**: current.tokugawa.lanxue
- **note**: 兰学—穷理（杉田玄白《解体新书》1774等）：候选；条件 fact.tokugawa.lanxue=false（1603入场不生成）；长崎/荷兰/医学/天文/地理；不是现代科学/启蒙。
- **sources**（8 项）

## 《德川实纪》（徳川実紀；江户幕府编年史料，19世纪编纂）
- **label**: 《德川实纪》（徳川実紀；江户幕府编年史料，19世纪编纂）
- **type**: primary
- **note**: 江户幕府/将军/大名/制度/事件编年；幕府/武士视角。；成书/年代待考；W11 书目补全

## 《武家诸法度》（1615等）/《禁中并公家诸法度》（1615）/《寺社诸法度》
- **label**: 《武家诸法度》（1615等）/《禁中并公家诸法度》（1615）/《寺社诸法度》
- **type**: primary
- **note**: 幕府对大名/朝廷/寺社的规范；将军/幕阁视角。

## Conrad Totman, Early Modern Japan (University of California Press, 1993)
- **label**: Conrad Totman, Early Modern Japan (University of California Press, 1993)
- **type**: secondary
- **note**: 江户/德川社会/政治/经济/环境；总论。

## Marius B. Jansen, The Making of Modern Japan (Harvard University Press, 2000)
- **label**: Marius B. Jansen, The Making of Modern Japan (Harvard University Press, 2000)
- **type**: secondary
- **note**: 德川—明治—近代日本；幕藩/开国/维新。

## John Whitney Hall (ed.), The Cambridge History of Japan, Vol. 4: Early Modern Japan (Cambridge University Press, 1991)
- **label**: John Whitney Hall (ed.), The Cambridge History of Japan, Vol. 4: Early Modern Japan (Cambridge University Press, 1991)
- **type**: secondary
- **note**: 德川幕藩/经济/社会/思想。

## Herman Ooms, Tokugawa Ideology: Early Constructs, 1570–1680 (Princeton University Press, 1985)
- **label**: Herman Ooms, Tokugawa Ideology: Early Constructs, 1570–1680 (Princeton University Press, 1985)
- **type**: secondary
- **note**: 朱子学/名分/幕府意识形态/宗教；批判“自古武士道/神国”。

## Thomas C. Smith, The Agrarian Origins of Modern Japan (Stanford University Press, 1959)
- **label**: Thomas C. Smith, The Agrarian Origins of Modern Japan (Stanford University Press, 1959)
- **type**: secondary
- **note**: 村落/名主/本百姓/小作/年贡/农业；近代起源论（有争议）。

## Eiko Ikegami, The Taming of the Samurai: Honorific Individualism and the Making of Modern Japan (Harvard University Press, 1995)
- **label**: Eiko Ikegami, The Taming of the Samurai: Honorific Individualism and the Making of Modern Japan (Harvard University Press, 1995)
- **type**: secondary
- **note**: 武士/主从/名分/荣誉/国家形成；非“武士道”本质化。
- **evidence**（4 项）

## ev.tokugawa.dossier.1603
- **id**: ev.tokugawa.dossier.1603
- **statement**: 1603年德川家康任征夷大将军/江户幕府；1605秀忠；1615大坂之阵/丰臣灭/武家诸法度/禁中并公家诸法度；1635参勤交代；1630s锁国。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000
- **uncertain**: 1603/1615/1635年细节/评价有争议；本包不写死人物。

## ev.tokugawa.dossier.kokudaka
- **id**: ev.tokugawa.dossier.kokudaka
- **statement**: 太阁检地（1580s—1590s）/石高/村高/名主/本百姓/小作/村请/年贡/夫役；兵农分离/刀狩（1588）/城下町；全国石高约1,800万石（约数）；家禄/武士/町人/寺社。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Smith 1959；Hall 1991；Totman 1993
- **uncertain**: 石高/人口/年贡/家禄/村请数字/时间有争议；本包不写精确数字。

## ev.tokugawa.dossier.later
- **id**: ev.tokugawa.dossier.later
- **statement**: 18世纪町人/两替/问屋/株仲间/心学；国学（本居宣长）/兰学（杉田玄白《解体新书》1774）；天明/天保饥荒/一揆/打毁；1853黑船/1858安政条约/开国/幕末/1868明治；这是1603后的条件性发展。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Jansen 2000；Totman 1993
- **uncertain**: 町人/国学/兰学/开国/明治分期/评价有争议；本包以条件化表述。

## ev.tokugawa.dossier.composite
- **id**: ev.tokugawa.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据史料的分析概括；部分基层/石高/年贡/女性/被差別/アイヌ/琉球表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: 《德川实纪》；Totman 1993；Jansen 2000
- **disputes**（3 项）

## dispute.tokugawa.dossier.bakufu
- **id**: dispute.tokugawa.dossier.bakufu
- **question**: 幕藩体制/幕府/大名控制如何评价？
- **positions**: 1603幕府初立；武家诸法度/参勤/改易/转封；稳定/和平 vs 统制/改易/负担；有争议。
- **note**: 本包不写“德川=太平/封建”单线。

## dispute.tokugawa.dossier.kokudaka
- **id**: dispute.tokugawa.dossier.kokudaka
- **question**: 石高/村请/年贡/兵农分离如何评价？
- **positions**: 检地/石高/村请/年贡/兵农分离稳定税收/兵源/农业；农民负担/村请/逃散/一揆/身份/差別；数字/效果有争议。
- **note**: 本包不写具体数字/不写“农奴制”本质。

## dispute.tokugawa.dossier.seclusion
- **id**: dispute.tokugawa.dossier.seclusion
- **question**: 锁国/禁教/寺请/町人/国学/兰学/开国如何评价？
- **positions**: 锁国（1630s）/禁教/寺请；町人/市场/两替/株仲间（后）/国学（后）/兰学（后）/开国（1853后）；“闭关/停滞” vs “有限交流/内部发展”之争。
- **note**: 本包不写“锁国=完全封闭/停滞”；均为1603后条件性发展。
- **source_confidence**: high
- **recorded_by**（4 项）

## recorded_by
- **who**: 《德川实纪》/幕府/藩/武士记录者
- **perspective**: 将军/幕府/大名/武士视角；对农民/町人/女性/被差別/アイヌ/琉球/天主教徒有立场。

## recorded_by
- **who**: 儒者/国学者/兰学者/町人/寺社记录者
- **perspective**: 朱子学/国学/兰学/町人/寺社；对幕府/藩/农民/外国有不同立场。

## recorded_by
- **who**: 朝鲜通信使/中国/荷兰/琉球/アイヌ/西方记录
- **perspective**: 外部观察；对日本/锁国/贸易/文化/アイヌ/琉球有不同利益/立场。

## recorded_by
- **who**: 现代研究者（Totman、Jansen、Hall、Ooms、Smith、Ikegami、Walker 等）
- **perspective**: 多语史料/社会科学/环境/性别/少数群体研究；对幕藩/石高/锁国/开国/近代化有争论。
- **silences**（3 项）

## silences
- **who**: 本百姓/小作/水吞/名子/女性/儿童/老人
- **what**: 年贡/夫役/村请/凶作/逃散/一揆/家内劳动/养子/家庭分离的亲历
- **why**: 多经村/名主/武士/藩/幕府记录；农民/小作/女性/儿童自述少；统计为估算。
- **evidence_status**: inferred
- **recorded_by**: 《德川实纪》/村方文书/名主记录
- **perspective**: 幕府/藩/武士/村役人
- **note**: 本包以 relation/outcome/actor 保留其承担与逃散/一揆/村请，不写成单纯受害者。

## silences
- **who**: 町人/两替/问屋/株仲间/心学/女性/孩子；被差別部落/アイヌ/琉球/朝鮮/在日外国人
- **what**: 市场/金融/株仲间/心学/差別/役负/土地/语言/文化/抵抗
- **why**: 多经武士/官府/寺社/町人男性记录；被差別/アイヌ/琉球/女性/儿童自述少；史料/视角有限。
- **evidence_status**: debated
- **recorded_by**: 《德川实纪》/町人记录/寺社/アイヌ/琉球记录
- **perspective**: 幕府/藩/武士/町人男性/和人
- **note**: 本包避免“单一日本/无差別”叙述；以条件性/沉默/视角标注。

## silences
- **who**: 天主教徒/农民/浪人/岛原·天草参与者；幕末/明治被维新/开国/战争波及者
- **what**: 禁教/迫害/岛原/开国/维新/战争/迁徙/身份
- **why**: 多经幕府/藩/明治政府/胜利者记录；天主教徒/农民/浪人/女性/失败者自述少。
- **evidence_status**: debated
- **recorded_by**: 《德川实纪》/藩/明治政府记录
- **perspective**: 幕府/藩/明治政府
- **note**: 本包在冲突/敏感提示保留，不细写暴行/名单。
- **silences_note**: 沉默源于史料结构与记录者立场，非“无历史”；本包用制度/推断/承担者方式补足。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“必然锁国/参勤/町人/国学/兰学/开国/明治维新”：均为1603后条件性发展；若幕府/大名/锁国/开国/列强/农民/町人/武士条件不同，可能不同。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“日本=单一民族/自古武士道/神国/锁国停滞/开国=进步”：列岛有阿伊努/琉球/被差別/朝鮮/中国/荷兰/女性/农民/町人/各藩差异；须写条件/承担者/争议。
- **status**: counterfactual
- **must_not_collapse**: 不能把德川日本写成“锁国=完全封闭/停滞”或“开国/明治=必然进步/现代化”：锁国（1630s）是有限交流/长崎/荷兰/中国/朝鲜/琉球/アイヌ；内部有町人/市场/国学/兰学/改革；开国/明治有条件/代价/列强/内战/农民/武士/女性/被差別。；不能把1603写成武家诸法度（1615）/参勤（1635）/锁国（1630s）/町人株仲间/国学/兰学/开国已发生；它们是条件性后续/模板/候选。；不能把“幕藩/石高/年贡/村请”写成“封建/农奴制”本质或“太平盛世”单线：有年贡/夫役/村请/凶作/逃散/一揆/改易/转封/身份/差別/负担。；不能把“武士道/神国/天皇”写成自古本质/单一：武士有主从/家禄/名分/贫困/浪人/文武/各藩差异；天皇/朝廷/公家/寺社/幕府关系复杂；武士道/国学/神道分期有争议。；不能把日本写成单一民族：アイヌ/琉球/被差別/朝鮮/中国/荷兰/女性/农民/町人/各藩差异；有差別/役负/抵抗。；不能把“锁国/开国/明治/近代化”写成“西方冲击/日本反应”单线：内部町人/国学/兰学/改革/农民/武士/财政/危机/维新；也不是“亚洲例外/文明天性”。
- **key_debates**（4 项）

## key_debates
- **debate**: 幕藩/幕府/武家诸法度/参勤/改易
- **positions**: 稳定/和平 vs 统制/改易/负担；1603/1615/1635分期与评价有争议。

## key_debates
- **debate**: 石高/村请/年贡/兵农分离/农业
- **positions**: 检地/石高/村请/年贡/兵农分离；农民负担/村请/逃散/一揆/身份/差別；数字/效果有争议。

## key_debates
- **debate**: 锁国/禁教/寺请/町人/国学/兰学/开国/明治
- **positions**: “闭关/停滞” vs “有限交流/内部发展/町人/国学/兰学”；开国/明治评价有争议。

## key_debates
- **debate**: 武士道/神国/天皇/单一民族
- **positions**: 自古本质/单一 vs 分期/建构/差异；阿伊努/琉球/被差別/朝鮮/女性/农民/町人。
- **sensitivity_notes**: 农民/小作/水吞/名子/女性/儿童/老人的年贡/夫役/村请/凶作/逃散/一揆/家内劳动：史料多经村役人/武士/官府，本包保留承担者/两档叙述，不猎奇/不浪漫化。；禁教/迫害/岛原·天草/开国/维新/战争中的处死/迫害/迁徙/家庭分离：以冲突/概括处理，不细写暴行/名单；避免“天主教=邪教/日本=神国”本质化。；被差別部落/アイヌ/琉球/朝鮮/女性/儿童/外国人：差別/役负/土地/语言/文化/抵抗；史料/自述少；本包避免“单一日本/无差別”，标明沉默/视角。；武士/町人/农民/女性/被差別/アイヌ/琉球自述少；本包标明沉默/视角。；避免“锁国=停滞/开国=进步/明治=奇迹”“日本=自古单一民族/武士道/神国”等刻板/目的论。
- **avoid_list**: “锁国=完全封闭/停滞/闭关锁国”“开国/明治=必然进步/现代化”；“日本=单一民族/自古武士道/神国/天皇万世一系”本质化；“幕藩/石高/年贡/村请=封建/农奴制/太平盛世”单线；“德川=专制/停滞”“开国=西方恩赐/明治=奇迹”；把1603写成武家诸法度/参勤/锁国/町人/国学/兰学/开国已发生；把农民/小作/町人/女性/被差別/アイヌ/琉球/朝鮮只当背景/数字；把现代“民族主义/自由主义/资本主义/现代化/科学/启蒙”倒投到1603—1868
- **notes**: W3 席位档案；真实为主、复合标注；人物细节与史实核验留 W4/W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.tokugawa.bakufu-order**: 是
- **fact.tokugawa.kokudaka**: 是
- **fact.tokugawa.neoconfucian**: 是
- **fact.tokugawa.daimyo-control**: 否
- **fact.tokugawa.seclusion**: 否
- **fact.tokugawa.chonin-market**: 否
- **fact.tokugawa.kokugaku**: 否
- **fact.tokugawa.lanxue**: 否
- **fact.tokugawa.opening**: 否
- **fact.tokugawa.famine**: 否
- **fact.tokugawa.samurai-hardship**: 否
- **actors**（6 项）

## actor.tokugawa.bakufu
- **id**: actor.tokugawa.bakufu
- **name**: 德川家康/将军—幕阁（大老/老中/若年寄/奉行）
- **archetype**: ruling_coalition

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant
- **identity**: 将军/幕阁/大老/老中/若年寄/奉行；德川/松平/亲藩/谱代/外样
- **org**: 江户幕府—幕阁—大名家—旗本/御家人
- **resources**: 将军权威/幕府/旗本/御家人；大名/改易/转封/知行/军役/普请；石高/年贡/租税/金银/丁银/铜/米；武家诸法度/朱子学/名分/朝廷/寺社；长崎/锁国/贸易/兰学/开国（后）

### organization
- **type**: 将军—幕阁—大名/旗本/御家人
- **reach**: 本州/四国/九州/蝦夷/琉球/朝鲜/长崎；1603后大坂/大名/锁国
- **note**: 1603幕府初立；武家诸法度（1615）/参勤（1635）/锁国（1630s）为后续；非现代国家。
- **channels**（4 项）

### 将军/幕阁/老中/若年寄/奉行
- **name**: 将军/幕阁/老中/若年寄/奉行

### 武家诸法度/参勤（后）/改易/转封
- **name**: 武家诸法度/参勤（后）/改易/转封

### 石高/年贡/村请/夫役
- **name**: 石高/年贡/村请/夫役

### 长崎/锁国/荷兰/中国/朝鲜/琉球（后）
- **name**: 长崎/锁国/荷兰/中国/朝鲜/琉球（后）
- **exit_options**: 将军继承/幕阁/大名/朝廷/寺社/大坂/丰臣（条件性）；幕末/开国/维新/大政奉还（后）
- **venues**: venue.tokugawa.bakufu；venue.tokugawa.han
- **demands**: 大名/旗本/御家人忠诚/军役/普请/参勤（后）；石高/年贡/村请/夫役/财政；将军/幕府权威/武家诸法度/朱子学；锁国/禁教/寺请（后）/长崎/对外
- **red_lines**: 大名/丰臣/朝廷/寺社/浪人挑战幕府；农民/村/一揆/逃散/欠贡/打毁；天主教/禁教/外国/开国（后）；幕府/将军继承/财政危机/幕末
- **posture**: 开幕—幕藩—公仪—朱子学—锁国（后）；将军/幕阁/大名/武士/村/町人/寺社博弈
- **alliances**: actor.tokugawa.daimyo（亲藩/谱代，条件性）；actor.tokugawa.samurai（旗本/御家人/藩士）；actor.tokugawa.temples（寺社/寺请，后）
- **rivals**: actor.tokugawa.daimyo（外样/未服/丰臣/大坂，条件性）；朝廷/公家/寺社/浪人/农民/一揆（条件性）；列强/开国/维新（后）
- **evidence**（1 项）

### ev.actor.tokugawa.bakufu
- **id**: ev.actor.tokugawa.bakufu
- **statement**: 1603年德川家康/征夷大将军/江户幕府；1605秀忠；1615大坂之阵/武家诸法度/禁中并公家诸法度；1635参勤；1630s锁国；18c町人/国学/兰学；1853开国；1868明治。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000

## actor.tokugawa.daimyo
- **id**: actor.tokugawa.daimyo
- **name**: 大名—藩（亲藩/谱代/外样）
- **archetype**: ruling_coalition；intermediary_executor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant
- **identity**: 大名/藩主/亲藩/谱代/外样；藩/城下町/藩士/家臣
- **org**: 藩—城下町—藩士/家臣—村
- **resources**: 知行/石高/領国/城下町；藩士/家臣/军役/普请；年贡/夫役/村请/专売/商业；藩校/朱子学/武艺/家禄；幕府/将军/朝廷/寺社/他の大名

### organization
- **type**: 大名—藩—家臣—村
- **reach**: 全国诸藩；亲藩/谱代/外样；改易/转封/参勤（后）
- **note**: 1603幕府初立；外样/未服/丰臣/大坂/朝廷/寺社；武家诸法度/参勤/改易为后续；非现代地方自治。
- **channels**（4 项）

### 幕府/将军/老中/若年寄/奉行
- **name**: 幕府/将军/老中/若年寄/奉行

### 藩厅/家老/藩士/城下町
- **name**: 藩厅/家老/藩士/城下町

### 知行/石高/年贡/村请/夫役
- **name**: 知行/石高/年贡/村请/夫役

### 参勤（后）/武家诸法度（后）
- **name**: 参勤（后）/武家诸法度（后）
- **exit_options**: 改易/転封/减封/绝嗣（后）；幕末/倒幕/维新/废藩置县（后）
- **venues**: venue.tokugawa.han；venue.tokugawa.bakufu
- **demands**: 知行/家名/領国/石高/藩士；幕府/将军的安堵/军役/普请/参勤（后）；年贡/村请/夫役/财政；朝廷/寺社/家臣/农民/町人（条件性）
- **red_lines**: 改易/転封/减封/绝嗣；幕府/将军/老中/若年寄干预/参勤/军役/普请（后）；农民/一揆/逃散/欠贡/打毁；外样/丰臣/浪人/倒幕（后）
- **posture**: 幕藩—服从/被统制/条件性合作/抵抗—幕末/倒幕
- **alliances**: actor.tokugawa.bakufu（亲藩/谱代，条件性）；actor.tokugawa.samurai（藩士/家臣）
- **rivals**: actor.tokugawa.bakufu（统制/改易/转封）；其他大名/亲藩/谱代/外样；农民/村/一揆（条件性）；倒幕/维新/列强（后）
- **evidence**（1 项）

### ev.actor.tokugawa.daimyo
- **id**: ev.actor.tokugawa.daimyo
- **statement**: 1603后大名/藩/亲藩/谱代/外样/改易/转封/武家诸法度（1615）/参勤（1635）；藩士/家臣/城下町/年贡/村请；幕末/倒幕/废藩置县（后）。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000
- **uncertain**: 大名配置/石高/改易/转封/评价有争议；本包不写具体大名/数字。

## actor.tokugawa.samurai
- **id**: actor.tokugawa.samurai
- **name**: 旗本/御家人/藩士（武士）
- **archetype**: intermediary_executor；ruling_coalition

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant
- **identity**: 旗本/御家人/藩士/家臣/浪人；家禄/俸禄米/主从/武艺/文治
- **org**: 幕府—旗本/御家人；藩—藩士/家臣
- **resources**: 家禄/俸禄米/知行/屋敷；主从/名分/武艺/军役/普请；文武/朱子学/藩校/寺子屋；格式/礼仪/家格/婚姻；幕府/藩/将军/大名/家名

### organization
- **type**: 旗本/御家人/藩士—主从—家禄
- **reach**: 江户/藩/城下町；幕府/藩/家臣団
- **note**: 兵农分离/城下町/家禄/俸禄米/主从；旗本/御家人/藩士/浪人；非现代军队/官僚。
- **channels**（4 项）

### 将军/幕府/老中/若年寄/奉行
- **name**: 将军/幕府/老中/若年寄/奉行

### 大名/藩/家老/家臣
- **name**: 大名/藩/家老/家臣

### 家禄/俸禄米/军役/普请/参勤（后）
- **name**: 家禄/俸禄米/军役/普请/参勤（后）

### 朱子学/武艺/藩校/寺子屋/文武
- **name**: 朱子学/武艺/藩校/寺子屋/文武
- **exit_options**: 改易/转封/减封/绝嗣/浪人（后）；贫困/借金/兼业/穷乏（后）；幕末/倒幕/维新/士族（后）
- **venues**: venue.tokugawa.bakufu；venue.tokugawa.han
- **demands**: 家禄/俸禄米/知行/屋敷；主从/名分/家格/格式/军役/普请；文武/武艺/朱子学/晋升；免于贫困/减封/浪人/改易
- **red_lines**: 减封/改易/绝嗣/浪人/贫困；主从/名分/家格受辱；农民/町人/一揆/欠贡/打毁；开国/维新/废藩/武士解体（后）
- **posture**: 主从/名分—服从/贫困/条件性不满/浪人/维新
- **alliances**: actor.tokugawa.bakufu（旗本/御家人）；actor.tokugawa.daimyo（藩士/家臣，条件性）
- **rivals**: actor.tokugawa.bakufu/daimyo（减封/改易/贫困）；农民/町人（年贡/市场/借金，条件性）；浪人/倒幕/维新（后）
- **evidence**（1 项）

### ev.actor.tokugawa.samurai
- **id**: ev.actor.tokugawa.samurai
- **statement**: 1603后旗本/御家人/藩士/家禄/俸禄米/主从/名分/武艺/朱子学/藩校/寺子屋；贫困/借金/浪人/减封（后）；幕末/维新/士族（后）；不是“自古武士道”本质。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Ikegami 1995；Hall 1991；Totman 1993
- **uncertain**: 家禄/俸禄米/武士数/贫困/浪人/评价有争议；本包不写具体数字。

## actor.tokugawa.peasants
- **id**: actor.tokugawa.peasants
- **name**: 村—名主/本百姓/小作/水吞/名子
- **archetype**: producer

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.samurai-peasant
- **identity**: 本百姓/名主/村役人/小作/水吞/名子；年贡/夫役/村请
- **org**: 村—名主/村役人—本百姓/小作/水吞/名子
- **resources**: 田/畑/石高/村高/年贡/夫役；稻/麦/杂谷/棉/菜种/蚕/茶；村请/名主/村役人/五人组（后）；山/林/水利/入会/村落；市场/货币/借金/出稼（后）

### organization
- **type**: 村—名主/本百姓—小作/水吞/名子
- **reach**: 全国村落；石高/村高/村请/年贡；受武士/藩/幕府/地主/年贡/村请约束
- **note**: 不是统一“农民阶级”；本百姓/名主/小作/水吞/名子/村役人差异；村请/年贡/夫役。
- **channels**（4 项）

### 村/名主/村役人/五人组（后）
- **name**: 村/名主/村役人/五人组（后）

### 年贡/夫役/村请/夫食
- **name**: 年贡/夫役/村请/夫食

### 藩/代官/幕府/武士
- **name**: 藩/代官/幕府/武士

### 村方三役/寄合/一揆/逃散/越诉（条件性）
- **name**: 村方三役/寄合/一揆/逃散/越诉（条件性）
- **exit_options**: 逃散/欠落/出稼/奉公（后）；小作/水吞/名子/借金；一揆/打毁/越诉（条件性）；町人/武士/神官/僧侣（少数）
- **venues**: venue.tokugawa.village
- **demands**: 田/水/山林/入会/村请；减年贡/免夫役/村请公正/凶作/赈济；免于武士/代官/村役人/地主/借金侵渔；治安/免于战争/一揆/逃散
- **red_lines**: 加年贡/苛役/村请不公/凶作/饥饿；夺田/水/山林/入会/差別；武士/代官/村役人/地主/借金压迫；战争/一揆/逃散/家内分离
- **posture**: 承担—村请/名主/村役人—拖欠/逃散/一揆/越诉（条件性）
- **alliances**: 村/名主/村役人/五人组（后）；小作/水吞/名子/亲属/村落（互助，条件性）
- **rivals**: actor.tokugawa.samurai/藩/代官（年贡/夫役）；actor.tokugawa.daimyo/村役人/地主/借金（条件性）；凶作/饥荒/战争/一揆/逃散
- **evidence**（1 项）

### ev.actor.tokugawa.peasants
- **id**: ev.actor.tokugawa.peasants
- **statement**: 1603后村/名主/本百姓/小作/水吞/名子；太阁检地/石高/村高/村请/年贡/夫役；凶作/逃散/一揆/打毁/越诉；天明/天保饥荒（后）；自述少。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Smith 1959；Totman 1993
- **uncertain**: 石高/村高/人口/年贡/小作/水吞/数字有争议；农民/女性/儿童自述少；本包不写具体数字。

## actor.tokugawa.merchants
- **id**: actor.tokugawa.merchants
- **name**: 町人—两替/问屋/株仲间（后）；城下町/市场
- **archetype**: intermediary_executor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.chonin；relation.tokugawa.samurai-peasant
- **identity**: 町人/两替商/问屋/吴服/酒/米/株仲间（后）；城下町/大坂/江户
- **org**: 城下町—町/问屋/两替/株仲间（后）
- **resources**: 米/金银/铜/钱/两替/贷金/为替；吴服/酒/油/盐/鱼/木/纸/书籍；城下町/大坂/江户/问屋/株仲间（后）；商业/信用/株/仲间/心学（后）；与武士/藩/幕府/村/市場联系

### organization
- **type**: 町人/两替/问屋/株仲间（后）
- **reach**: 城下町/大坂/江户/全国市场；1603后（株仲间/两替/心学为18c后）
- **note**: 非现代市民/资本主义；1603町人/市场已存；株仲间/两替/心学为后续条件；受身分/株/商业/货币/幕府/藩限制。
- **channels**（4 项）

### 城下町/市场/问屋/两替
- **name**: 城下町/市场/问屋/两替

### 株仲间（后）/心学（后）
- **name**: 株仲间（后）/心学（后）

### 米/金银/钱/为替/贷金
- **name**: 米/金银/钱/为替/贷金

### 幕府/藩/武士/村/市場
- **name**: 幕府/藩/武士/村/市場
- **exit_options**: 破产/借金/株废止（后）；奉公/兼业/武士化（少数）；心学/学问/町人文化（后）
- **venues**: venue.tokugawa.han（城下町，间接）；venue.tokugawa.village（市场，间接）
- **demands**: 市场/商业/株/仲间/信用/货币（后）；武士/藩/幕府/村/市場交易；身分/町人/心学/学问/文化（后）；免于借金/破产/株废止/重税
- **red_lines**: 借金/破产/株废止/重税/幕府/藩干涉；身分/町人差別/武士/村；凶作/饥荒/一揆/打毁/幕末/开国
- **posture**: 求利—町人/两替/问屋/株仲间—心学/学问（后）；条件性抵抗/借金
- **alliances**: actor.tokugawa.daimyo/藩（札差/借金/专売，条件性）；actor.tokugawa.samurai（借金/俸禄米/市场，条件性）；actor.tokugawa.peasants（市场/商品作物，条件性）
- **rivals**: actor.tokugawa.bakufu（株/重税/干涉/借金）；actor.tokugawa.samurai（借金/武士的傲慢/差別）；同行/问屋/株仲间竞争/破产
- **evidence**（1 项）

### ev.actor.tokugawa.merchants
- **id**: ev.actor.tokugawa.merchants
- **statement**: 1603后城下町/町人/市场/两替/问屋；18c株仲间/两替/心学/町人文化；大坂/江户；武士/藩/幕府/村/市場；借金/破产/株废止（后）；不是现代资本主义/市民社会。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Totman 1993；Jansen 2000；Hall 1991
- **uncertain**: 町人/两替/株仲间/市场/金融规模/时间有争议；本包不写具体数字；株仲间/心学为后续条件。

## actor.tokugawa.temples
- **id**: actor.tokugawa.temples
- **name**: 寺社—僧侣/神职（神佛习合/禁教/寺请为后）
- **archetype**: intermediary_executor；idea_knowledge_actor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.tokugawa.samurai-peasant
- **identity**: 佛寺/神社/僧侣/神职/檀家/信众；寺社领/祭礼/葬祭/寺子屋
- **org**: 寺院/神社—檀家/信众/寺社领—幕府/藩/寺社统制
- **resources**: 寺院/神社/寺社领/朱印/栋札/祭礼；檀家/信众/葬祭/墓地/寺请（后）；知识/学问/寺子屋/书籍/医疗/祈祷；幕府/藩/寺社奉行/神祇/佛教/神道/民间

### organization
- **type**: 寺院/神社—僧侣/神职—檀家
- **reach**: 全国；幕府/藩/寺社奉行；禁教/寺请/宗门改（后）
- **note**: 神佛习合/神道/佛教/民间；1603寺社/僧侣/神职/寺社领；禁教/寺请/宗门改（后）；非“自古单一神道/国家神道”。
- **channels**（4 项）

### 寺院/神社/祭礼/葬祭/法会
- **name**: 寺院/神社/祭礼/葬祭/法会

### 檀家/信众/寺请（后）/宗门改（后）
- **name**: 檀家/信众/寺请（后）/宗门改（后）

### 寺子屋/学问/书籍/医疗
- **name**: 寺子屋/学问/书籍/医疗

### 幕府/藩/寺社奉行/神祇/佛教
- **name**: 幕府/藩/寺社奉行/神祇/佛教
- **exit_options**: 寺社领/朱印/特权被削/禁教/寺请（后）；废佛毁释/神道/近代（后）；民间/新宗教/国学（后）
- **venues**: venue.tokugawa.village（寺社/村落，间接）；venue.tokugawa.bakufu（寺社奉行，间接）
- **demands**: 寺社领/朱印/特权/祭礼/信众；檀家/葬祭/寺请（后）/禁教（后）；神佛/神道/佛教/民间/学问/寺子屋；幕府/藩/寺社奉行/保护/统制
- **red_lines**: 寺社领/特权被削/废佛毁释/禁教/寺请（后）；天主教/异端/新宗教（后）；国家/幕府/藩/神祇/国学/近代干预
- **posture**: 寺社/神佛—幕府/藩/檀家—条件性合作/抵抗；禁教/寺请（后）
- **alliances**: actor.tokugawa.bakufu（寺社统制/寺请，后）；actor.tokugawa.peasants（檀家/村落/祭礼/寺子屋）
- **rivals**: 天主教/异端/新宗教（后）；幕府/藩/寺社奉行/国学/近代（条件性）
- **evidence**（1 项）

### ev.actor.tokugawa.temples
- **id**: ev.actor.tokugawa.temples
- **statement**: 1603后寺院/神社/僧侣/神职/寺社领/檀家/神佛习合/神道；禁教/寺请/宗门改（1630s后）；寺子屋/学问/祭礼；废佛毁释/国家神道/近代（后）；不是“自古单一神道/国家神道”。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《寺社诸法度》；Ooms 1985；Totman 1993；Jansen 2000
- **uncertain**: 寺社/神道/佛教/禁教/寺请/宗门改/寺社领/时间/规模有争议；本包不写具体数字。
- **relations**（3 项）

## relation.tokugawa.bakufu-daimyo
- **id**: relation.tokugawa.bakufu-daimyo
- **region_id**: OZ-02
- **sector**: 政治—军事—幕藩
- **type**: 将军/幕府—大名（幕藩—知行/军役/普请/参勤[后]）

### fields
- **possession_control**: 大名知行/領国/石高；幕府/将军安堵/改易/転封/减封；亲藩/谱代/外样差异；旗本/御家人/藩士/家臣；1603幕府初立/丰臣/大坂/未服（条件性）。
- **labor_coercion_consent**: 大名/藩士/家臣/农民承担军役/普请/参勤（后）/年贡/夫役；幕府/将军统制与大名/藩合作/抵抗；强制/主从/名分/利益并用。
- **surplus_extraction**: 石高/年贡/村请/夫役/军役/普请；幕府/将军/大名/藩士/家臣/村；改易/转封/减封/没収；商业/货币（后）。
- **exchange_credit_redistribution**: 米/年贡/俸禄米/金银/货币；大坂/江户/市场/两替（后）；幕府/藩/武士/町人/村；参勤（后）/行列/消费/経済。
- **membership_exit**: 大名/藩/家臣/旗本/御家人/藩士身份/家格/主从；改易/転封/绝嗣/浪人（后）；外样/亲藩/谱代/幕末/倒幕/废藩（后）；不是现代公民。
- **legitimation_opposition**: 将军/幕府/武家诸法度（后）/朱子学/名分/主从/公仪；反对来自外样/未服/丰臣/朝廷/寺社/浪人/改易/减封/幕末/倒幕（条件性）。
- **terms**: 知行/領国/石高/安堵；军役/普请/参勤（1635后）/武家诸法度（1615后）；改易/転封/减封/绝嗣/浪人；亲藩/谱代/外样/旗本/御家人/藩士；主从/名分/家格/格式

### predominance
- **status**: 1603幕府初立；大坂/丰臣/外样/未服/朝廷/寺社尚在（条件性）；武家诸法度/参勤为后续；后幕藩体制
- **basis**: 《德川实纪》/《武家诸法度》；Totman/Jansen。

### coexistence
- **with**: relation.tokugawa.samurai-peasant / relation.tokugawa.chonin
- **mode**: 并存/互嵌（石高/年贡/市场/主从）
- **reversal_paths**: 改易/转封/减封/绝嗣/浪人→大名/藩士不满/浪人/幕末/倒幕；幕府/将军权威/财政/锁国/开国/列强→幕末/大政奉还/废藩（后）
- **recent_changes**: 1603江户开幕；1605秀忠；1615大坂/武家诸法度；1635参勤；18c町人/国学/兰学；1853开国；1868明治
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **label**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **note**: 幕藩/大名/将军/参勤/武家诸法度；幕府/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川政治/幕藩/大名/社会；估算/争议。

## relation.tokugawa.samurai-peasant
- **id**: relation.tokugawa.samurai-peasant
- **region_id**: OZ-02
- **sector**: 农业—年贡—村请
- **type**: 武士/藩—村（名主/本百姓/小作）—年贡/夫役/村请（兵农分离—石高）

### fields
- **possession_control**: 田/畑/山林/入会/村高/石高；本百姓/名主/小作/水吞/名子；藩/代官/村役人；年贡/夫役/村请；兵农分离/城下町。
- **labor_coercion_consent**: 本百姓/名主/小作/村请/年贡/夫役/夫食；村请/五人组（后）/村役人；强制与村请/名主/村落/习俗/协商并用；逃散/一揆/越诉（条件性）。
- **surplus_extraction**: 年贡（米/麦/杂谷）/夫役/夫食/村请/小作料/借金/出稼（后）；藩/武士/名主/地主/村役人/幕府；石高/村高。
- **exchange_credit_redistribution**: 米/年贡/市场/货币/借金/出稼（后）/商品作物（棉/菜种/蚕/茶）；藩/武士/町人/村/市場；年贡米/俸禄米/大坂/江户市场（后）。
- **membership_exit**: 本百姓/名主/小作/水吞/名子/村役人；逃散/欠落/出稼/奉公（后）；一揆/打毁/越诉（条件性）；身份/差別/女性/儿童受限；不是现代公民。
- **legitimation_opposition**: “御恩/奉公/村请/名主/年贡/村役人/仁政/劝农”与年贡/夫役/村请/小作/借金/差別；反对来自逃散/一揆/打毁/越诉/欠贡（条件性）。
- **terms**: 石高/村高/年贡/夫役/夫食；村请/名主/本百姓/小作/水吞/名子/村役人；五人组（后）/村方三役/寄合；逃散/欠落/一揆/打毁/越诉；小作料/借金/出稼（后）/商品作物

### predominance
- **status**: 主导（农业/年贡/村请）；本百姓/名主/小作/水吞/名子；兵农分离/石高；后町人/市场/商品作物/出稼
- **basis**: 《德川实纪》；Smith 1959；Totman 1993；石高/村请。

### coexistence
- **with**: relation.tokugawa.bakufu-daimyo / relation.tokugawa.chonin
- **mode**: 并存/互嵌（武士—农民—町人/市场）
- **reversal_paths**: 凶作/年贡/村请/小作/借金/差別→逃散/一揆/打毁/欠贡；享保/宽政/天保改革（后）/村请/年贡/商品作物/出稼/町人；幕末/开国/维新/地租改正/寄生地主（后）
- **recent_changes**: 1603太阁检地/石高/村请/年贡；17—18c村请/名主/小作/商品作物/町人/市场；天明/天保饥荒；1868明治

### settlement
- **region**: OZ-02
- **register**: annual_tribute_rice

#### rates
- **extraction**: 0.4
- **incentive**: 0.3
- **coercion**: 0.3
- **requires**: fact.tokugawa.kokudaka
- **note**: 期结算示意：年贡/村请/夫役的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（2 项）

### 《德川实纪》/村方文书/名主记录
- **label**: 《德川实纪》/村方文书/名主记录
- **note**: 石高/村高/年贡/村请/夫役/小作；幕府/藩/村役人视角。

### Smith 1959; Totman 1993; Hall 1991
- **label**: Smith 1959; Totman 1993; Hall 1991
- **note**: 村落/名主/本百姓/小作/年贡/农业；估算/争议。

## relation.tokugawa.chonin
- **id**: relation.tokugawa.chonin
- **region_id**: OZ-02
- **sector**: 町人—市场—金融（后：株仲间/两替/心学）
- **type**: 町人/两替/问屋—武士/藩/村（市场/金融/株仲间[后]）

### fields
- **possession_control**: 町/屋敷/店铺/株/仲间（后）/两替/问屋/贷金；城下町/大坂/江户；1603町人/市场已存；株仲间/两替/心学为18c后（条件性）。
- **labor_coercion_consent**: 町人/使用人/奉公/丁稚/借金/为替；武士/藩/村/町人交易/借金；强制/身分/株/商业/信用；町人/女性/被差別（条件性）。
- **surplus_extraction**: 商売/两替/为替/贷金/利息/株/株银（后）/问屋/吴服/酒/米/油/盐/鱼/木/纸；武士/藩/幕府/村/町人。
- **exchange_credit_redistribution**: 米/金银/铜/钱/两替/为替/贷金/信用/株/市场/大坂/江户/城下町；武士俸禄米/藩/村/町人；心学/职分/俭约（后）。
- **membership_exit**: 町人/株/仲间/问屋/两替/借金/破产（后）；奉公/兼业/武士化（少数）；身分/差別/女性/儿童受限；不是现代市民/资本家。
- **legitimation_opposition**: “町人/职分/俭约/心学/商売/株/仲间/公仪”（后）与“借金/破产/株废止/重税/武士/差別/一揆/打毁”；反对来自破产/借金/打毁/株废止/幕末/开国（条件性）。
- **terms**: 町/城下町/大坂/江户/问屋/两替/吴服/酒/米；株/仲间/株银（后）/心学（后）/石田梅岩；贷金/为替/利息/借金/破产；武士/藩/幕府/村/市場/年贡米/俸禄米；打毁/一揆/株废止（后）

### predominance
- **status**: 1603町人/城下町/市场已存；株仲间/两替/问屋/心学为18c后（条件性）；非现代资本主义/市民社会
- **basis**: 《德川实纪》；Totman/Jansen/Hall；町人研究。

### coexistence
- **with**: relation.tokugawa.samurai-peasant / relation.tokugawa.bakufu-daimyo
- **mode**: 并存/互嵌（米/俸禄/市场/借金/株）
- **reversal_paths**: 借金/破产/株废止/重税/一揆/打毁/幕末/开国→町人/市场/株/两替危机；明治/殖产兴业/银行/公司/株（后：不是1603已发生）
- **recent_changes**: 1603城下町/町人/市场；17—18c两替/问屋/株仲间/心学/町人文化；天明/天保饥荒/打毁；1853开国/1868明治
- **sources**（2 项）

### 《德川实纪》；町人记录/心学/株仲间/两替研究
- **label**: 《德川实纪》；町人记录/心学/株仲间/两替研究
- **note**: 町人/市场/两替/问屋/株仲间/心学；町人/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川经济/町人/市场/金融；估算/争议。
- **notes**: 1603町人/市场已存；株仲间/两替/心学为后续条件；不写“现代市民/资本主义”。
- **institutions**（3 项）

## institution.tokugawa.bakuhan
- **id**: institution.tokugawa.bakuhan
- **type**: 幕藩体制（将军—幕阁—大名/藩—旗本/御家人/藩士）
- **carrier**: 将军/幕阁/大名/旗本/御家人/藩士
- **rules**: 将军/幕府—大老/老中/若年寄/奉行—大名（亲藩/谱代/外样）—藩；武家诸法度（1615）/参勤（1635）/改易/転封/军役/普请（后）。；旗本/御家人/藩士/家臣/家禄/俸禄米/主从/名分；兵农分离/城下町/文武；不是现代官僚/军队。；朝廷/天皇/公家/寺社/禁中并公家诸法度/寺社诸法度（1615后）；锁国/长崎/荷兰/中国/朝鲜/琉球/アイヌ（后）。
- **resources**: 将军权威/幕府/幕阁/奉行；大名/藩/知行/石高/军役；旗本/御家人/藩士/家禄/主从；石高/年贡/货币/金银/米/朱子学/名分
- **venue_refs**: venue.tokugawa.bakufu；venue.tokugawa.han
- **creation_conditions**: fact.tokugawa.bakufu-order
- **evidence**（1 项）

### ev.inst.tokugawa.bakuhan
- **id**: ev.inst.tokugawa.bakuhan
- **statement**: 1603江户幕府；将军—幕阁—大名（亲藩/谱代/外样）—旗本/御家人/藩士；武家诸法度（1615）/参勤（1635）/改易/转封；朝廷/寺社/锁国（后）。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000
- **uncertain**: 幕府/武家诸法度/参勤/改易/时间/评价有争议；本包不写具体人物/数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 将军/幕阁/老中/若年寄/大名/外样/旗本/藩士/家格把持/僵化
- **who_benefits**: 幕府/大名/旗本/上級武士/亲藩/谱代
- **who_bears**: 外样/下级武士/浪人/农民/町人/被差別
- **evidence**: 《德川实纪》；幕藩/参勤/改易/浪人
- **consequence**: 幕府/藩/武士/身份僵化/财政/贫困/浪人/幕末/倒幕；不是“太平”。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 幕府以安堵/知行/军役/参勤/朱子学/名分吸纳大名/旗本/藩士
- **who_benefits**: 将军/幕府/亲藩/谱代/旗本/藩士
- **who_bears**: 外样/农民/町人/被差別
- **evidence**: 《德川实纪》/《武家诸法度》
- **consequence**: 幕藩/主从/名分/秩序；外样/农民/町人/被差別/アイヌ/琉球承担/被排除。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 国学/兰学/阳明学/古学/幕末/维新/明治重新解释幕府/天皇/武士/日本
- **who_benefits**: 国学者/兰学者/维新/明治/士族
- **who_bears**: 幕府/旧大名/武士/农民/被差別
- **evidence**: 国学/兰学/幕末/明治
- **consequence**: 幕府/幕藩解体/天皇/明治国家/废藩置县/士族/地租/征兵；不是“必然现代化”。
- **corruption**（1 项）

#### corruption
- **trigger**: 幕府/大名/旗本/藩士/町人/财政/借金/贫困/享保宽政天保改革失败
- **who_benefits**: 町人/两替/借金/上級武士/大名/幕府
- **who_bears**: 农民/下级武士/浪人/町人/被差別
- **evidence**: 《德川实纪》；享保/宽政/天保改革
- **consequence**: 财政/贫困/浪人/一揆/打毁/开国/幕末/倒幕。

## institution.tokugawa.kokudaka
- **id**: institution.tokugawa.kokudaka
- **type**: 石高—村請—名主—本百姓（太阁检地/兵农分离）
- **carrier**: 村—名主/村役人/本百姓；藩/代官/幕府
- **rules**: 太阁检地（1580s—1590s）/石高/村高/名主/本百姓/小作/水吞/名子；村请/年贡/夫役/夫食/五人组（后）。；兵农分离/刀狩（1588）/城下町；武士/村/農民分离；石高/年贡/军役/普请。；年贡（米/麦/杂谷）/小作料/借金/出稼（后）/商品作物（棉/菜种/蚕/茶）；凶作/逃散/一揆/越诉（条件性）。
- **resources**: 石高/村高/田/畑/山林/入会；年贡/夫役/夫食/村请；名主/村役人/本百姓/小作/水吞/名子；米/金银/货币/市场/借金（后）
- **venue_refs**: venue.tokugawa.village；venue.tokugawa.han
- **creation_conditions**: fact.tokugawa.kokudaka
- **evidence**（1 项）

### ev.inst.tokugawa.kokudaka
- **id**: ev.inst.tokugawa.kokudaka
- **statement**: 太阁检地/石高/村高/名主/本百姓/小作/水吞/名子；村请/年贡/夫役/夫食/五人组（后）/村方三役；兵农分离/城下町；凶作/逃散/一揆/越诉；全国石高约1,800万石（约数/争议）。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Smith 1959；Totman 1993；Hall 1991
- **uncertain**: 石高/村高/人口/年贡/小作/数字/时间有争议；本包不写具体数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 名主/村役人/地主/小作/借金/村请/年贡/差別/高持/無高把持
- **who_benefits**: 名主/村役人/地主/富農/借金
- **who_bears**: 小作/水吞/名子/貧農/女性/儿童/被差別
- **evidence**: 村方文书/《德川实纪》；Smith/Totman
- **consequence**: 村内格差/小作/水吞/名子/貧農/逃散/出稼/借金/一揆/打毁；不是“平等村共同体”。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 藩/幕府以名主/村役人/村请/年贡/五人组/村方三役/仁政/劝农吸纳村/名主/本百姓
- **who_benefits**: 藩/幕府/名主/村役人/本百姓（条件性）
- **who_bears**: 小作/水吞/名子/貧農/女性/被差別
- **evidence**: 《德川实纪》/村方文书
- **consequence**: 村请/年贡/夫役/秩序/治安；小作/水吞/名子/貧農/女性/被差別被排除；凶作/一揆/逃散。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 享保/宽政/天保改革/村请/年贡/小作/商品作物/出稼/町人/明治地租改正
- **who_benefits**: 藩/幕府/地主/富農/町人/明治国家
- **who_bears**: 小作/水吞/名子/貧農/女性/被差別
- **evidence**: 《德川实纪》；明治地租改正（后）
- **consequence**: 村请/年贡/小作/出稼/商品作物/寄生地主/地租改正；不是“农奴制解放/现代化”单线。
- **corruption**（1 项）

#### corruption
- **trigger**: 凶作/饥荒/年贡/村请/小作/借金/税/打毁/一揆/逃散
- **who_benefits**: 藩/幕府/名主/村役人/地主/借金/米商
- **who_bears**: 小作/水吞/名子/貧農/女性/儿童/被差別
- **evidence**: 《德川实纪》；天明/天保饥荒（后）
- **consequence**: 饥荒/逃散/欠落/一揆/打毁/村請崩壊/人口減；幕府/藩/村/地主/町人危机。

## institution.tokugawa.samurai
- **id**: institution.tokugawa.samurai
- **type**: 兵农分离—武士—家禄/主从/城下町（旗本/御家人/藩士）
- **carrier**: 将军/幕府/大名/旗本/御家人/藩士
- **rules**: 刀狩（1588）/太阁检地/兵农分离/城下町；武士/村/農民分离；旗本/御家人/藩士/家臣/家禄/俸禄米/主从/名分。；武艺/文武/朱子学/礼法/家格/格式/婚姻/参勤（后）；藩校/寺子屋/文武；武士/町人/农民身份。；改易/转封/减封/绝嗣/浪人（后）；借金/贫困/兼业/武士の窮乏（后）；幕末/倒幕/维新/士族（后）。
- **resources**: 家禄/俸禄米/知行/屋敷；主从/名分/家格/格式/武艺/文武；旗本/御家人/藩士/家臣/浪人；城下町/藩校/寺子屋/朱子学
- **venue_refs**: venue.tokugawa.bakufu；venue.tokugawa.han
- **creation_conditions**: fact.tokugawa.kokudaka；fact.tokugawa.bakufu-order
- **evidence**（1 项）

### ev.inst.tokugawa.samurai
- **id**: ev.inst.tokugawa.samurai
- **statement**: 兵农分离/刀狩（1588）/城下町/旗本/御家人/藩士/家禄/俸禄米/主从/名分/武艺/朱子学/藩校/寺子屋；改易/浪人/贫困/借金（后）；幕末/维新/士族；不是“自古武士道”本质。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》；Ikegami 1995；Hall 1991；Totman 1993
- **uncertain**: 武士数/家禄/俸禄/贫困/浪人/时间/评价有争议；本包不写具体数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 旗本/御家人/藩士/家格/格式/上級武士/文武/朱子学/家禄把持；浪人/下級武士/贫困
- **who_benefits**: 上級武士/旗本/御家人/藩士/家格/藩
- **who_bears**: 下級武士/浪人/足軽/中間/农民/町人
- **evidence**: 《德川实纪》；Ikegami/Totman
- **consequence**: 武士/身份/家格/贫富差/浪人/下級武士不满/幕末/倒幕；不是“武士道=平等/忠诚”单线。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 幕府/藩以家禄/知行/主从/名分/朱子学/文武/军役/普请吸纳武士/藩士/旗本
- **who_benefits**: 将军/幕府/大名/旗本/藩士（条件性）
- **who_bears**: 农民/町人/下級武士/浪人/被差別
- **evidence**: 《德川实纪》/《武家诸法度》
- **consequence**: 主从/名分/军役/普请/文武/朱子学；下級武士/浪人/农民/町人/被差別承担/被排除。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 古学/国学/阳明学/兰学/幕末/维新/明治重新解释武士/主从/名分/武艺
- **who_benefits**: 古学者/国学者/兰学者/维新/明治/士族
- **who_bears**: 幕府/旧武士/农民/被差別
- **evidence**: 古学/国学/兰学/幕末/明治
- **consequence**: 武士/主从/名分/武艺被重释/解体；废藩置县/征兵/士族/明治国家；不是“必然现代化”。
- **corruption**（1 项）

#### corruption
- **trigger**: 改易/转封/减封/绝嗣/浪人/借金/贫困/享保宽政天保改革/幕末
- **who_benefits**: 町人/两替/借金/上級武士/大名/幕府
- **who_bears**: 下級武士/浪人/足軽/中間/农民/町人
- **evidence**: 《德川实纪》；Ikegami/Totman
- **consequence**: 浪人/下級武士/贫困/借金/不满/幕末/倒幕/维新。
- **venues**（3 项）

## venue.tokugawa.bakufu
- **id**: venue.tokugawa.bakufu
- **name**: 江户城/幕阁（将军—大老/老中/若年寄/奉行—大名/旗本）
- **who_enters**: 将军/世子/御三家（条件性）；大老/老中/若年寄/奉行/目付；大名（亲藩/谱代/外样，参觐/登城/参勤后）；旗本/御家人/藩士（登城/奉公）；朝廷/公家/寺社（条件性/1615后）
- **procedure**: 将军/老中/若年寄/奉行合议/奏请/裁断；武家诸法度（1615后）/参勤（1635后）/改易/转封/军役/普请；朱子学/名分/礼法/格式/登城/参勤（后）
- **veto_points**: 将军/幕阁/老中/若年寄；大名/外样/朝廷/寺社/浪人（条件性）；农民/一揆/町人/开国/列强/幕末（后）
- **scope**: 幕藩/大名/旗本/御家人/朝廷/寺社/对外/锁国/开国（后）

### records_leakage
- **records**: 《德川实纪》/《武家诸法度》/幕府文书/大名记录；幕府/武士视角
- **leakage**: 幕阁/大名/幕末/开国经传闻/日记/外国记录；农民/町人/女性/被差別少
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.tokugawa.bakufu
- **id**: ev.venue.tokugawa.bakufu
- **statement**: 1603江户幕府/将军/大老/老中/若年寄/奉行；大名/旗本/御家人；武家诸法度（1615）/参勤（1635）/改易/转封/锁国（后）；《德川实纪》。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000
- **notes**: 不是现代议会/官僚制；幕府/将军/大名/旗本/武士/家格/名分；农民/町人/女性/被差別/アイヌ/琉球不在内。

## venue.tokugawa.village
- **id**: venue.tokugawa.village
- **name**: 村—名主/村役人/本百姓/小作/水吞/名子（年贡/村请/夫役）
- **who_enters**: 名主/村役人/組頭/百姓代（村方三役）；本百姓/高持/小作/水吞/名子；藩/代官/幕府/武士（年贡/夫役/村请/巡查）；五人组（后）/寺社/町人（条件性）
- **procedure**: 年贡/夫役/夫食/村请/小作料；石高/村高/检地/名寄账（后）；村方三役/寄合/五人组（后）/村掟/年贡請負/夫役；凶作/逃散/欠落/一揆/打毁/越诉（条件性）
- **veto_points**: 名主/村役人/地主/富農/借金；小作/水吞/名子/貧農/女性/儿童（拖欠/逃散/一揆/越诉）；藩/代官/幕府/年贡/夫役/村请/凶作
- **scope**: 年贡/夫役/村请/小作/村方三役/五人组/寄合/治安/水利/山林/入会

### records_leakage
- **records**: 村方文书/名寄账/年贡账/五人组帐/《德川实纪》/方志
- **leakage**: 名主/村役人/藩/代官记录；小作/水吞/名子/貧農/女性/儿童/被差別自述少
- **active_when**: fact.tokugawa.kokudaka
- **evidence**（1 项）

### ev.venue.tokugawa.village
- **id**: ev.venue.tokugawa.village
- **statement**: 1603后村/名主/村役人/本百姓/小作/水吞/名子；石高/村高/年贡/夫役/村请/小作料；五人组（后）/村方三役/寄合；凶作/逃散/一揆/打毁/越诉。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/村方文书；Smith 1959；Totman 1993
- **uncertain**: 村/名主/本百姓/小作/水吞/名子/年贡/数字/地区差异大；被差別/女性/儿童史料少。

## venue.tokugawa.han
- **id**: venue.tokugawa.han
- **name**: 藩—大名/藩士/城下町/町人（后：株仲间/两替）
- **who_enters**: 大名/藩主/世子/家老/用人/藩士；城下町/町人/问屋/两替（后）/株仲间（后）；村/名主/村役人/农民（年贡/夫役/村请）；幕府/将军/老中/若年寄/奉行（改易/转封/参勤后）
- **procedure**: 藩政/家老/藩士/知行/家禄/军役/普请/参勤（后）；城下町/市场/两替/问屋/株仲间（后）；藩札/专売/借金/财政改革（后）
- **veto_points**: 大名/家老/藩士/家格；幕府/将军/改易/转封/减封/参勤（后）；农民/一揆/打毁/町人/借金/株废止（后）
- **scope**: 藩政/藩士/知行/城下町/市场/财政/军役/普请/参勤（后）

### records_leakage
- **records**: 《德川实纪》/藩史/藩士记录/町人记录
- **leakage**: 藩/武士/町人上层视角；农民/小作/女性/被差別自述少
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.tokugawa.han
- **id**: ev.venue.tokugawa.han
- **statement**: 1603后大名/藩/藩士/城下町/町人/问屋/两替/株仲间（后）；藩政/家老/知行/家禄/财政；改易/转封/参勤；市场/借金；《德川实纪》。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/藩史；Totman 1993；Jansen 2000
- **traditions**（3 项）

## tradition.tokugawa.neoconfucian
- **id**: tradition.tokugawa.neoconfucian
- **local_name**: 朱子学—名分/主从/礼法（藤原惺窝/林罗山等）
- **category**: philosophy

### provenance
- **period**: 16世纪末—江户（17—19世纪）
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02

### texts
- **oral**: 讲学/藩校/寺子屋/经筵/寺子屋
- **written**: 四书五经/朱子学注/《性理大全》；林罗山文集/藩校教科书/武家诸法度（后）
- **symbols**: 文庙/藩校/寺子屋/圣贤；名分/主从/礼法/孝悌/忠；公仪/将军/武士/家格
- **concepts**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law；名分/主从/礼法/忠孝/公仪
- **carriers**: 儒者/林罗山/藤原惺窝/藩校儒者；武士/藩士/寺子屋师匠/町人/农民（后）；幕府/藩/将军/大名
- **institutions**（2 项）

### 藩校/寺子屋/幕府学问所（后）/林家（后）
- **name**: 藩校/寺子屋/幕府学问所（后）/林家（后）

### 幕府/藩/朱子学/名分/礼法
- **name**: 幕府/藩/朱子学/名分/礼法

### status
- **state**: 1603后朱子学/名分/礼法/主从/藩校/寺子屋；后古学/国学/阳明学/兰学/町人心学/国学/兰学/开国批评/并存；不是“自古武士道/神国/单一朱子学”
- **evidence**: 林罗山文集/《德川实纪》/《武家诸法度》；Ooms/Hall/Totman。
- **reinterpretation_evidence**: 16世纪末—17世纪初藤原惺窝/林罗山等朱子学；幕府/藩/武家诸法度（1615）/名分/主从/礼法/藩校/寺子屋。；17—18世纪古学（伊藤仁斋/荻生徂徕）/国学（本居宣长）/阳明学/兰学（杉田玄白）/町人心学（石田梅岩）/享保/宽政/天保改革；幕末/明治。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tokugawa.shushigaku
- **locale**: 日本
- **original**: 宋明朱子学/程朱学
- **translated**: 朱子学/名分/主从/礼法/武士/藩校/寺子屋

#### period
- **start_year**: 1603
- **end_year**: 1868
- **carriers**: 儒者/林罗山/藩校/武士
- **note**: 日本本土化：幕府/武家/藩校/寺子屋/武士/町人/农民；非简单“中国输入/自古武士道”。
- **sources**（2 项）

### 《德川实纪》；林罗山文集；《武家诸法度》
- **label**: 《德川实纪》；林罗山文集；《武家诸法度》
- **note**: 朱子学/名分/武家/礼法；幕府/武士/儒者视角。

### Ooms 1985; Hall 1991; Totman 1993
- **label**: Ooms 1985; Hall 1991; Totman 1993
- **note**: 德川意识形态/朱子学/武士/社会；批判“自古武士道/神国”。
- **linked_currents**: current.tokugawa.neoconfucian；current.tokugawa.bakufu-order
- **misreadings**（2 项）

### misreadings
- **note**: 不能把德川日本写成“朱子学/武士道/神国自古单一/铁板”；有古学/国学/阳明学/兰学/町人心学/国学/兰学/开国/各藩/农民/町人/被差別/アイヌ/琉球差异。

### misreadings
- **note**: 不能把朱子学/名分/主从/礼法当现代“意识形态/宗教”；是幕府/武家/藩校/名分/礼法/主从/身份；有建构/争议。

### reachability
- **rarity**: common
- **basis**: 1603年江户开幕/朱子学/武家/名分即具条件；后藩校/寺子屋
- **path**: seat.northeast-asia.tokugawa 1603 初始传统
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868

## tradition.tokugawa.samurai
- **id**: tradition.tokugawa.samurai
- **local_name**: 武士—主从/名分/家职/武艺（兵农分离/城下町）
- **category**: ritual_law

### provenance
- **period**: 16世纪末—江户（17—19世纪）
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02

### texts
- **oral**: 武艺/主从/家训/口传/藩士教育
- **written**: 《武家诸法度》（1615后）/家训/军记物/《叶隐》（18世纪，后）/武士道论（近代，后）
- **symbols**: 主从/家禄/名分/家格/格式/武艺/刀；城下町/藩校/武家屋敷/参勤（后）；御恩/奉公/忠/耻/荣誉
- **concepts**: 主从/御恩/奉公/名分/家格/格式；武艺/文武/忠/耻/荣誉；兵农分离/城下町/家禄/俸禄米；浪人/贫困/借金（后）
- **carriers**: 将军/幕府/大名/旗本/御家人/藩士/家臣；藩校/武术场/寺子屋/家；女性/家内（武家女性，条件性）
- **institutions**（2 项）

### 幕府/藩/旗本/御家人/藩士/家禄
- **name**: 幕府/藩/旗本/御家人/藩士/家禄

### 藩校/武术场/城下町/主从/家格
- **name**: 藩校/武术场/城下町/主从/家格

### status
- **state**: 1603后兵农分离/城下町/旗本/御家人/藩士/家禄/主从/名分/武艺/文武；后浪人/贫困/借金/古学/国学/阳明学/幕末/维新/士族；不是“自古武士道”本质
- **evidence**: 《德川实纪》；Ikegami 1995；Ooms/Hall。
- **reinterpretation_evidence**: 16世纪末—17世纪兵农分离/刀狩（1588）/太阁检地/城下町/旗本/御家人/藩士/家禄/主从/名分/武艺。；17—18世纪古学/国学/阳明学/山鹿素行/山本常朝《叶隐》（18世纪，后）/文武/藩校；19世纪武士道论/幕末/维新/士族；不是“自古武士道/近代国民道德”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tokugawa.bushi
- **locale**: 日本
- **original**: 主从/武家/名分/武艺
- **translated**: 武士—主从/名分/家职/武艺/武士道（后）

#### period
- **start_year**: 1603
- **end_year**: 1868
- **carriers**: 将军/大名/旗本/藩士/儒者
- **note**: 江户武士/主从/家禄/武艺/名分；近代“武士道”为再建构；非自古本质。
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》/家训/军记物
- **label**: 《德川实纪》/《武家诸法度》/家训/军记物
- **note**: 武士/主从/家禄/武艺/名分；武士/幕府视角。

### Ikegami 1995; Ooms 1985; Hall 1991
- **label**: Ikegami 1995; Ooms 1985; Hall 1991
- **note**: 武士/主从/名分/荣誉/国家形成；批判“武士道”本质化。
- **linked_currents**: current.tokugawa.bakufu-order；current.tokugawa.neoconfucian
- **misreadings**（2 项）

### misreadings
- **note**: 不能把“武士道/武士/主从/忠”当自古本质/单一/“日本精神”；有主从/家禄/名分/贫困/浪人/文武/各藩/近代建构/争议。

### misreadings
- **note**: 不能把武士只写成“忠诚/荣誉”；有改易/转封/减封/浪人/贫困/借金/兼业/不满/维新；农民/町人/被差別被排除。

### reachability
- **rarity**: common
- **basis**: 1603年江户开幕/兵农分离/武士/旗本/御家人/藩士即具条件
- **path**: seat.northeast-asia.tokugawa 1603 初始传统
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868

## tradition.tokugawa.shinto-temples
- **id**: tradition.tokugawa.shinto-temples
- **local_name**: 神祇—寺社/神佛习合/民间信仰（禁教/寺请为后）
- **category**: religion

### provenance
- **period**: 中世—江户（16—19世纪）
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02

### texts
- **oral**: 祭礼/神乐/法会/讲/民间信仰/寺子屋
- **written**: 神道/佛教/寺社/缘起/《古事记》《万叶集》（国学后）/寺社诸法度（后）
- **symbols**: 神社/佛寺/鸟居/佛像/祭礼/法会；神佛习合/神祇/檀家/寺请（后）/宗门改（后）；民间/村落/家/祖先/氏神
- **concepts**: 神佛习合/神祇/佛教/民间信仰；祖先/氏神/祭礼/法会/檀家；禁教/寺请/宗门改（后）/天主教（后）；国学/古道/神道（后）/国家神道（近代，后）
- **carriers**: 僧侣/神职/寺社/檀家/信众；村/家/祖先/氏神/祭礼/女性（条件性）；幕府/藩/寺社奉行/朝廷（条件性）
- **institutions**（2 项）

### 寺院/神社/檀家/寺社领
- **name**: 寺院/神社/檀家/寺社领

### 寺社奉行/寺请/宗门改（后）/禁教（后）
- **name**: 寺社奉行/寺请/宗门改（后）/禁教（后）

### status
- **state**: 中世—1603后神佛习合/神祇/佛教/民间/寺社/祖先/氏神；禁教/寺请/宗门改（1630s后）；国学/神道（后）；国家神道/废佛毁释（近代，后）；不是“自古单一神道/国家神道”
- **evidence**: 《德川实纪》/《寺社诸法度》；Ooms/Hall；禁教/寺请研究。
- **reinterpretation_evidence**: 中世—1603后神佛习合/神祇/佛教/寺社/民间/祖先/氏神/祭礼；幕府/藩/寺社奉行/寺社领。；禁教/寺请/宗门改（1630s后）/岛原（1637—38）；国学/古道/神道（本居宣长，后）；明治国家神道/废佛毁释（后，1868后）。
- **sources**（2 项）

### 《德川实纪》/《寺社诸法度》/寺社缘起
- **label**: 《德川实纪》/《寺社诸法度》/寺社缘起
- **note**: 寺社/神佛/祭礼/禁教/寺请；幕府/寺社/武士视角。

### Ooms 1985; Hall 1991; Totman 1993
- **label**: Ooms 1985; Hall 1991; Totman 1993
- **note**: 德川宗教/寺社/神道/佛教/禁教；评价争议。
- **misreadings**（2 项）

### misreadings
- **note**: 不能把日本宗教写成“自古单一神道/国家神道/宗教铁板”；神佛习合/神祇/佛教/民间/新宗教/国学/禁教/寺请/国家神道（近代）分期/差异。

### misreadings
- **note**: 不能把禁教/寺请/宗门改/岛原浪漫化/猎奇化；天主教徒/农民/浪人/女性/儿童的迫害/抵抗/牺牲；不写“天主教=邪教”。

### reachability
- **rarity**: common
- **basis**: 1603年寺社/神佛/民间/神祇广存；禁教/寺请为后
- **path**: seat.northeast-asia.tokugawa 1603 初始传统
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868
- **currents**（3 项）

## current.tokugawa.bakufu-order
- **id**: current.tokugawa.bakufu-order

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1603
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 江户幕府/将军/幕阁/大名/旗本/御家人
- **conditions**: fact.tokugawa.bakufu-order
- **carriers**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai
- **local_name**: 公仪—武家诸法度/幕藩（后：1615/1635）
- **gloss**: 今语注：1603年江户幕府以将军/幕阁/公仪/武家诸法度（1615后）/参勤（1635后）/改易/转封/主从/朱子学名分统制大名/旗本/御家人/朝廷/寺社；不是现代国家/主权/官僚制。

### claims
- **authority**: 将军/幕府/公仪/武家诸法度（后）/朱子学名分/主从/家格；天皇/朝廷/公家（1615后禁中并公家诸法度）；不是现代国家/民主。
- **obligation**: 大名/旗本/御家人/藩士/家臣/村/町人/寺社服从幕府/将军/公仪/武家诸法度/参勤（后）/军役/普请/年贡/夫役；不是现代公民义务。
- **wealth_labor**: 石高/年贡/村请/夫役/军役/普请/金银/米/町人/市场（后）；幕府/将军/大名/旗本/武士/村/町人；改易/转封/减封/没收；不是现代财政/经济。
- **family_gender**: 家格/家名/主从/婚姻/格式/武家/女性/妻/母/女/家内；町人/农民/被差別/女性/儿童受限；不是现代性别平等。
- **sacred_ritual**: 将军/幕府/公仪/朱子学/名分/礼法/寺社/神佛/朝廷/禁教/寺请（后）；不是现代世俗/国家神道。
- **membership**: 将军/幕府/大名/旗本/御家人/藩士/家臣/村/町人/寺社/朝廷/公家/被差別/アイヌ/琉球/朝鮮/外国；不是现代国民/民族/公民。

### derived_from
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites；term.early.kinship-ethics
- **text_refs**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》；林罗山文集
- **triggering_facts**: 1603江户开幕/德川家康；关原（1600）/丰臣/大名/朝廷/寺社/浪人；武家诸法度（1615）/参勤（1635）/改易/转封/朱子学
- **linked_traditions**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **carriers**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；幕阁/老中/若年寄/奉行
- **organizations**（3 项）

### 江户幕府/幕阁
- **name**: 江户幕府/幕阁

### 大名/藩
- **name**: 大名/藩

### 旗本/御家人/藩士
- **name**: 旗本/御家人/藩士
- **institutions**（3 项）

### 幕藩体制
- **name**: 幕藩体制

### 武家诸法度/参勤/改易（后）
- **name**: 武家诸法度/参勤/改易（后）

### 兵农分离/石高
- **name**: 兵农分离/石高
- **channels**（4 项）

### 将军/老中/若年寄/奉行/奉行
- **name**: 将军/老中/若年寄/奉行/奉行

### 武家诸法度/参勤/改易/转封（后）
- **name**: 武家诸法度/参勤/改易/转封（后）

### 石高/年贡/军役/普请
- **name**: 石高/年贡/军役/普请

### 朱子学/名分/礼法/藩校
- **name**: 朱子学/名分/礼法/藩校
- **patrons**（2 项）

### 将军/德川/幕府
- **name**: 将军/德川/幕府

### 大名/旗本/御家人/藩士（条件性）
- **name**: 大名/旗本/御家人/藩士（条件性）
- **actions**（4 项）

### 开幕/将军/幕府/公仪
- **name**: 开幕/将军/幕府/公仪

### 武家诸法度（1615）/参勤（1635）/改易/转封
- **name**: 武家诸法度（1615）/参勤（1635）/改易/转封

### 朱子学/名分/主从/礼法/藩校
- **name**: 朱子学/名分/主从/礼法/藩校

### 锁国/禁教/寺请/长崎（后）
- **name**: 锁国/禁教/寺请/长崎（后）
- **texts_slogans**: 公仪/御威光；武家诸法度（后）；参勤交代（后）；名分/主从/忠孝；锁国/禁教/寺请（后）

### stance_to
- **relation**: 幕藩/大名/旗本/御家人/藩士/村/町人/寺社；改易/转封/参勤
- **goal**: 支持“公仪—幕藩—朱子学—石高”目标
- **policy**: 支持幕藩/武家诸法度/参勤/锁国（后）/石高；条件性支持改革/开国
- **allies**（3 项）

### actor.tokugawa.bakufu
- **name**: actor.tokugawa.bakufu

### actor.tokugawa.daimyo（亲藩/谱代，条件性）
- **name**: actor.tokugawa.daimyo（亲藩/谱代，条件性）

### actor.tokugawa.samurai
- **name**: actor.tokugawa.samurai
- **opponents**（3 项）

### 丰臣/大坂/未服/外样/浪人（条件性）
- **name**: 丰臣/大坂/未服/外样/浪人（条件性）

### 朝廷/公家/寺社（条件性）
- **name**: 朝廷/公家/寺社（条件性）

### 农民/村/一揆/町人/开国/列强/幕末（后）
- **name**: 农民/村/一揆/町人/开国/列强/幕末（后）
- **repression**（1 项）

### repression
- **note**: 改易/转封/减封/绝嗣/浪人；大坂（1615）/禁教/迫害/岛原（后）/锁国/寺请/宗门改（后）；农民/一揆/打毁/町人/株/出版统制（后）；不是现代极权。
- **co_optation**（1 项）

### co_optation
- **note**: 以安堵/知行/军役/参勤/朱子学/名分/家格/主从吸纳大名/旗本/御家人/藩士；以村请/名主/本百姓/年贡/夫役吸纳村；以株/两替/心学（后）吸纳町人；寺社/寺请（后）。
- **factions**（4 项）

### 将军/幕阁/亲藩/谱代
- **name**: 将军/幕阁/亲藩/谱代

### 外样/未服/丰臣/大坂/浪人（条件性）
- **name**: 外样/未服/丰臣/大坂/浪人（条件性）

### 朝廷/公家/寺社
- **name**: 朝廷/公家/寺社

### 村/町人/农民/幕末（后）
- **name**: 村/町人/农民/幕末（后）
- **recent_evidence**: 1603江户开幕/德川家康任征夷大将军；1605秀忠；1615大坂之阵/丰臣灭/武家诸法度/禁中并公家诸法度。；1635参勤交代；1630s锁国/禁教/寺请/宗门改/岛原（1637—38）；18c町人/国学/兰学；1853开国；1868明治。
- **appears_if**: fact.tokugawa.bakufu-order
- **cannot_if**: fact.tokugawa.bakufu-order.absent

### status
- **state**: 有组织/幕府主导：将军/幕阁/公仪/武家诸法度/参勤/改易/转封/朱子学；后幕末/明治；非现代国家/全民一致
- **evidence**: 《德川实纪》/《武家诸法度》；Totman/Jansen。
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **label**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **type**: primary
- **note**: 幕府/将军/大名/武家诸法度/参勤；幕府/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **type**: secondary
- **note**: 德川政治/幕藩/大名/社会；评价争议。

### reachability
- **rarity**: common
- **basis**: 1603年入场即具条件（bakufu-order）
- **path**: seat.northeast-asia.tokugawa 1603 初始思潮
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868

## current.tokugawa.kokudaka
- **id**: current.tokugawa.kokudaka

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1603
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 江户幕府/大名/武士/村/农民
- **conditions**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **carriers**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.peasants
- **local_name**: 兵农分离—石高—村请—年贡
- **gloss**: 今语注：以刀狩（1588）/太阁检地（1580s—1590s）/石高/村高/名主/本百姓/村请/年贡/夫役/兵农分离/城下町重编武士—村—农民关系；不是现代土地制度/农奴制/阶级社会。

### claims
- **authority**: 将军/幕府/大名/藩/代官/村役人/名主；石高/村高/年贡/村请；不是现代国家/产权。
- **obligation**: 本百姓/名主/小作/水吞/名子承担年贡/夫役/村请/小作料/借金；武士/村役人/地主/富農/藩/幕府；不是现代公民/阶级。
- **wealth_labor**: 石高/村高/田/畑/年贡（米/麦/杂谷）/夫役/小作料/借金/出稼（后）/商品作物（棉/菜种/蚕/茶）；农民/武士/町人/市场/藩；不是现代农业/资本主义。
- **family_gender**: 家/村/名主/本百姓/小作/水吞/名子/村役人；女性/妻/母/女/家内/孩子/老人受年贡/夫役/村请/家/身份/差別约束；不是现代性别平等。
- **sacred_ritual**: 村/名主/寺社/祭礼/祖先/氏神/佛/神佛/年贡/村请/仁政/劝农；不是现代宗教/世俗。
- **membership**: 本百姓/名主/小作/水吞/名子/村役人/武士/大名/町人/被差別/アイヌ/琉球；村请/名主/五人组（后）；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.tokugawa.samurai；tradition.tokugawa.neoconfucian
- **concept_refs**: term.early.customary-law；term.early.minben；term.early.ancestor-rites
- **text_refs**: 《德川实纪》/太阁检地/石高/村请/年贡；村方文书/名主记录；《武家诸法度》
- **triggering_facts**: 太阁检地/刀狩（1588）/兵农分离/石高；1603江户幕府/村请/年贡/夫役；村/名主/本百姓/小作/水吞/名子
- **linked_traditions**: tradition.tokugawa.samurai；tradition.tokugawa.neoconfucian
- **carriers**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；actor.tokugawa.peasants
- **organizations**（3 项）

### 村/名主/村役人/本百姓
- **name**: 村/名主/村役人/本百姓

### 藩/代官/幕府/大名
- **name**: 藩/代官/幕府/大名

### 城下町/武士/家禄
- **name**: 城下町/武士/家禄
- **institutions**（2 项）

### 石高—村请—年贡/夫役
- **name**: 石高—村请—年贡/夫役

### 兵农分离—武士/家禄/城下町
- **name**: 兵农分离—武士/家禄/城下町
- **channels**（3 项）

### 检地/石高/村高/名寄账
- **name**: 检地/石高/村高/名寄账

### 村请/年贡/夫役/夫食/小作料
- **name**: 村请/年贡/夫役/夫食/小作料

### 村方三役/寄合/五人组（后）
- **name**: 村方三役/寄合/五人组（后）
- **patrons**（2 项）

### 将军/幕府/大名/藩
- **name**: 将军/幕府/大名/藩

### 村/名主/本百姓（条件性）
- **name**: 村/名主/本百姓（条件性）
- **actions**（3 项）

### 检地/石高/村高/刀狩/兵农分离
- **name**: 检地/石高/村高/刀狩/兵农分离

### 村请/年贡/夫役/小作料/夫食
- **name**: 村请/年贡/夫役/小作料/夫食

### 村方三役/寄合/五人组（后）/一揆/逃散（条件性）
- **name**: 村方三役/寄合/五人组（后）/一揆/逃散（条件性）
- **texts_slogans**: 石高/村高；村请/年贡/夫役；兵农分离/刀狩；御恩/奉公/村请/名主

### stance_to
- **relation**: 武士/藩/村/名主/本百姓/小作/水吞/名子；年贡/夫役/村请；兵农分离/城下町
- **goal**: 支持“兵农分离—石高—年贡—村请”目标
- **policy**: 支持石高/村请/年贡/兵农分离；条件性支持改革/税制/商品作物
- **allies**（3 项）

### actor.tokugawa.daimyo
- **name**: actor.tokugawa.daimyo

### actor.tokugawa.samurai
- **name**: actor.tokugawa.samurai

### actor.tokugawa.peasants（村请/名主/本百姓，条件性）
- **name**: actor.tokugawa.peasants（村请/名主/本百姓，条件性）
- **opponents**（3 项）

### 小作/水吞/名子/貧農/农民（年贡/夫役/村请/小作/逃散/一揆，条件性）
- **name**: 小作/水吞/名子/貧農/农民（年贡/夫役/村请/小作/逃散/一揆，条件性）

### 凶作/饥荒/借金/村请崩壊
- **name**: 凶作/饥荒/借金/村请崩壊

### 町人/市场/商品作物/出稼（条件性）
- **name**: 町人/市场/商品作物/出稼（条件性）
- **repression**（1 项）

### repression
- **note**: 年贡/夫役/村请/小作料/借金；欠贡/逃散/一揆/打毁/越诉的镇压/处罚；村役人/名主/地主/富農对小作/水吞/名子的差別/支配。
- **co_optation**（1 项）

### co_optation
- **note**: 以名主/村役人/村请/年贡/夫役/五人组（后）/仁政/劝农/村方三役吸纳村/名主/本百姓；以石高/知行/家禄吸纳武士/大名/藩；小作/水吞/名子/貧農/女性/被差別承担/被排除。
- **factions**（3 项）

### 幕府/藩/武士/名主/村役人/本百姓
- **name**: 幕府/藩/武士/名主/村役人/本百姓

### 小作/水吞/名子/貧農/女性/被差別
- **name**: 小作/水吞/名子/貧農/女性/被差別

### 町人/市场/商品作物/出稼（后）
- **name**: 町人/市场/商品作物/出稼（后）
- **recent_evidence**: 太阁检地（1580s—1590s）/刀狩（1588）/石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役；兵农分离/城下町。；1603江户幕府；17—18世纪村请/名主/小作/商品作物/町人/市场；享保/宽政/天保改革；天明/天保饥荒/一揆/打毁（后）。；全国石高约1,800万石（庆长年间，约数/争议）；年贡/家禄/人口/村高无确数。
- **appears_if**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **cannot_if**: fact.tokugawa.kokudaka.absent

### status
- **state**: 有组织/幕府—藩—村：石高/村请/年贡/夫役/兵农分离/名主/本百姓/小作；后町人/市场/商品作物/改革/饥荒/一揆；非现代土地制度/农奴制
- **evidence**: 《德川实纪》/村方文书；Smith/Totman/Hall。
- **sources**（2 项）

### 《德川实纪》/村方文书/名主记录
- **label**: 《德川实纪》/村方文书/名主记录
- **type**: primary
- **note**: 石高/村高/年贡/夫役/村请/小作；幕府/藩/村役人视角。

### Smith 1959; Totman 1993; Hall 1991
- **label**: Smith 1959; Totman 1993; Hall 1991
- **type**: secondary
- **note**: 村落/名主/本百姓/小作/年贡/农业；估算/争议。

### reachability
- **rarity**: common
- **basis**: 1603年入场即具条件（bakufu-order/kokudaka）
- **path**: seat.northeast-asia.tokugawa 1603 初始思潮
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868

## current.tokugawa.neoconfucian
- **id**: current.tokugawa.neoconfucian

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1603
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 江户幕府/儒者/武士/藩校
- **conditions**: fact.tokugawa.bakufu-order；fact.tokugawa.neoconfucian
- **carriers**: actor.tokugawa.bakufu；actor.tokugawa.samurai；儒者/林罗山/藤原惺窝/藩校
- **local_name**: 朱子学—名分/主从/礼法
- **gloss**: 今语注：以朱子学（性理/天理/人伦/名分/主从/忠孝/礼法）为幕府/武家/藩校/武士/町人/农民提供秩序/名分/教化/修养；后古学/国学/阳明学/兰学/町人心学并存/批评；不是现代“意识形态/宗教/自古武士道”。

### claims
- **authority**: 天理/名分/圣贤/将军/幕府/公仪/主从/家格；朱子学/林罗山/藩校/儒者；不是现代国家/民主。
- **obligation**: 忠孝/主从/名分/礼法/家格/格式/修身/齐家/武士/町人/农民/村；女性/家内/被差別/アイヌ/琉球/朝鮮受限/被排除；不是现代公民/人权。
- **wealth_labor**: 义利之辨/重义轻利/俭约/职分/家业/武士/町人/农民/村；商业/两替/株（后）受批评/正名/心学（后）；不反私有土地/身份总体。
- **family_gender**: 家/家族/父系/主从/名分/礼法/孝/忠/贞/顺；女性/妻/母/女/家内/武士/町人/农民/被差別受礼教/身份/差別约束；不是现代性别平等。
- **sacred_ritual**: 天理/性理/人伦/名分/文庙/藩校/礼法/祭祀/祖先；神佛/寺社/神道/国学（后）并存/竞合；不是现代世俗/国家神道。
- **membership**: 将军/幕府/大名/旗本/御家人/藩士/家臣/村/町人/寺社/儒者；被差別/アイヌ/琉球/朝鮮/女性/儿童受限；不是现代国民/民族/公民。

### derived_from
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **text_refs**: 四书五经/朱子学注/《性理大全》；林罗山文集/藤原惺窝/《武家诸法度》（后）/藩校教科书
- **triggering_facts**: 1603江户开幕/幕府/武家/大名/武士；藤原惺窝/林罗山/朱子学/名分/礼法/藩校；武家诸法度（1615）/参勤（1635）/士农工商/身份
- **linked_traditions**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **carriers**: 儒者/林罗山/藤原惺窝/藩校儒者；actor.tokugawa.bakufu；actor.tokugawa.samurai；幕府/藩/寺子屋/町人/农民（后）
- **organizations**（3 项）

### 幕府/藩/藩校/寺子屋/林家（后）
- **name**: 幕府/藩/藩校/寺子屋/林家（后）

### 儒者/武士/藩士
- **name**: 儒者/武士/藩士

### 村/町人/寺子屋（后）
- **name**: 村/町人/寺子屋（后）
- **institutions**（2 项）

### 藩校/寺子屋/幕府学问所（后）
- **name**: 藩校/寺子屋/幕府学问所（后）

### 幕府/藩/朱子学/名分/礼法
- **name**: 幕府/藩/朱子学/名分/礼法
- **channels**（3 项）

### 讲学/藩校/寺子屋/经筵
- **name**: 讲学/藩校/寺子屋/经筵

### 武家诸法度/名分/礼法/家格
- **name**: 武家诸法度/名分/礼法/家格

### 书籍/印刷/诗文/町人/农民（后）
- **name**: 书籍/印刷/诗文/町人/农民（后）
- **patrons**（2 项）

### 将军/幕府/大名/藩
- **name**: 将军/幕府/大名/藩

### 儒者/林罗山/藩校/武士
- **name**: 儒者/林罗山/藩校/武士
- **actions**（3 项）

### 朱子学/名分/主从/礼法/忠孝
- **name**: 朱子学/名分/主从/礼法/忠孝

### 藩校/寺子屋/教化/文武
- **name**: 藩校/寺子屋/教化/文武

### 武家诸法度（后）/参勤（后）/身份/家格
- **name**: 武家诸法度（后）/参勤（后）/身份/家格
- **texts_slogans**: 天理/名分/主从/忠孝；朱子学/性理/礼法；公仪/御威光；文武/俭约/职分

### stance_to
- **relation**: 主从/名分/家格/礼法/村/町人/农民；名分/身份/家业
- **goal**: 支持“公仪—幕藩—朱子学”目标
- **policy**: 支持藩校/朱子学/武家诸法度/名分；条件性支持古学/国学/兰学/町人心学/改革
- **allies**（3 项）

### actor.tokugawa.bakufu
- **name**: actor.tokugawa.bakufu

### actor.tokugawa.samurai
- **name**: actor.tokugawa.samurai

### 儒者/林罗山/藩校
- **name**: 儒者/林罗山/藩校
- **opponents**（3 项）

### 佛/道/异端/天主教（后）/国学/古学/阳明学/兰学（后批评/并存）
- **name**: 佛/道/异端/天主教（后）/国学/古学/阳明学/兰学（后批评/并存）

### 町人/市场/心学/农民/一揆（条件性/部分）
- **name**: 町人/市场/心学/农民/一揆（条件性/部分）

### 幕末/开国/维新（后）
- **name**: 幕末/开国/维新（后）
- **repression**（1 项）

### repression
- **note**: 禁教/迫害（天主教，1630s后）/岛原（1637—38）；思想统制/出版统制/异学之禁（宽政，后）；不是现代极权/意识形态。
- **co_optation**（1 项）

### co_optation
- **note**: 幕府/藩以朱子学/名分/礼法/藩校/寺子屋/武家诸法度/参勤/家格吸纳武士/大名/藩士/町人/农民（后）；古学/国学/阳明学/兰学/心学/开国（后）并存/批评。
- **factions**（3 项）

### 朱子学/幕府/藩学/林罗山
- **name**: 朱子学/幕府/藩学/林罗山

### 古学/国学/阳明学/兰学（后）
- **name**: 古学/国学/阳明学/兰学（后）

### 町人心学/农民/被差別（条件性）
- **name**: 町人心学/农民/被差別（条件性）
- **recent_evidence**: 16世纪末—17世纪初藤原惺窝/林罗山等朱子学；幕府/武家/藩校/寺子屋/名分/主从/礼法。；17—18世纪古学（伊藤仁斋/荻生徂徕）/国学（本居宣长）/阳明学/兰学（杉田玄白《解体新书》1774）/町人心学（石田梅岩）；幕末/明治。；不是“自古武士道/神国/单一朱子学”；有建构/分期/差异/批评。
- **appears_if**: fact.tokugawa.bakufu-order；fact.tokugawa.neoconfucian
- **cannot_if**: fact.tokugawa.neoconfucian.absent

### status
- **state**: 有组织/幕府—藩—藩校：朱子学/名分/礼法/主从/身份；后古学/国学/阳明学/兰学/町人心学并存/批评；非现代意识形态/宗教
- **evidence**: 林罗山文集/《德川实纪》/《武家诸法度》；Ooms/Hall/Totman。
- **sources**（2 项）

### 林罗山文集/《德川实纪》/《武家诸法度》
- **label**: 林罗山文集/《德川实纪》/《武家诸法度》
- **type**: primary
- **note**: 朱子学/名分/主从/礼法/武家；儒者/幕府/武士视角。

### Ooms 1985; Hall 1991; Totman 1993; Ikegami 1995
- **label**: Ooms 1985; Hall 1991; Totman 1993; Ikegami 1995
- **type**: secondary
- **note**: 德川意识形态/朱子学/武士/社会；评价争议。

### reachability
- **rarity**: common
- **basis**: 1603年入场即具条件（bakufu-order/neoconfucian）
- **path**: seat.northeast-asia.tokugawa 1603 初始思潮
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1603；1868
- **currentCandidates**（3 项）

## current.tokugawa.chonin
- **id**: current.tokugawa.chonin

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1700
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 城下町/大坂/江户町人/两替/问屋
- **conditions**: fact.tokugawa.chonin-market
- **carriers**: 町人/两替/问屋/株仲间（后）；石田梅岩/心学（后）/町人文化
- **local_name**: 町人—株仲间/两替/心学（后）
- **gloss**: 今语注：17—18世纪城下町/大坂/江户町人/两替/问屋/株仲间（后）/町人心学（石田梅岩等）/职分/俭约/商売/货币/信用；不是现代市民/资本主义/市民社会；1603入场未发生（条件性）。

### claims
- **authority**: 町人/株/仲间/两替/问屋/心学/幕府/藩/公仪；市井/商売/职分/俭约；不是现代市民/民主。
- **obligation**: 町人/奉公/丁稚/借金/为替/株/仲间/心学/职分/俭约；武士/藩/村/幕府；女性/被差別/使用人受限；不是现代公民/契约社会。
- **wealth_labor**: 商売/两替/为替/贷金/利息/株/株银/问屋/吴服/酒/米/油/盐/鱼/木/纸；武士/藩/幕府/村/町人；心学/职分/俭约/商売正当化（部分）；不是现代资本主义。
- **family_gender**: 町人/家/店/奉公/丁稚/女性/妻/母/女/家内/被差別；心学/职分/俭约/家业；女性/儿童/使用人受限；不是现代性别/家庭平等。
- **sacred_ritual**: 町人/心学/寺社/神佛/祭礼/祖先/氏神/商売/职分/俭约；不是现代世俗/宗教。
- **membership**: 町人/两替/问屋/株仲间/心学/奉公/丁稚/女性/被差別；武士/藩/村/幕府；不是现代市民/国民/公民。

### derived_from
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.shinto-temples
- **concept_refs**: term.early.customary-law；term.early.kinship-ethics
- **text_refs**: 石田梅岩《都鄙问答》/心学/町人记录；《德川实纪》/町人/株仲间/两替研究
- **triggering_facts**: 17—18世纪城下町/大坂/江户/市场/货币/两替/问屋/株仲间；町人/心学/石田梅岩/职分/俭约；武士/藩/借金/财政/享保/宽政/天保改革
- **linked_traditions**: tradition.tokugawa.neoconfucian；tradition.tokugawa.shinto-temples
- **carriers**: 町人/两替/问屋/株仲间（后）；石田梅岩/心学（后）/町人文化；大坂/江户/城下町
- **organizations**（2 项）

### 町/问屋/两替/株仲间（后）
- **name**: 町/问屋/两替/株仲间（后）

### 心学/町人文化/寺子屋（后）
- **name**: 心学/町人文化/寺子屋（后）
- **institutions**（2 项）

### 株仲间/两替/问屋（后）
- **name**: 株仲间/两替/问屋（后）

### 心学/町人/寺社/家业
- **name**: 心学/町人/寺社/家业
- **channels**（3 项）

### 城下町/市场/株/两替/为替/贷金
- **name**: 城下町/市场/株/两替/为替/贷金

### 心学/讲/町人文化/出版（后）
- **name**: 心学/讲/町人文化/出版（后）

### 武士/藩/村/幕府（借金/札差/专売）
- **name**: 武士/藩/村/幕府（借金/札差/专売）
- **patrons**（2 项）

### 町人/两替/问屋/株仲间/商人
- **name**: 町人/两替/问屋/株仲间/商人

### 武士/藩/幕府（借金/专売/株，条件性）
- **name**: 武士/藩/幕府（借金/专売/株，条件性）
- **actions**（3 项）

### 商売/两替/为替/贷金/株/问屋
- **name**: 商売/两替/为替/贷金/株/问屋

### 心学/职分/俭约/商売正当化
- **name**: 心学/职分/俭约/商売正当化

### 株仲间（后）/町人文化/出版（后）
- **name**: 株仲间（后）/町人文化/出版（后）
- **texts_slogans**: 职分/俭约/商売；心学/都鄙问答（后）；株仲间（后）/両替/为替；町人文化/浮世绘/歌舞伎/出版（后）

### stance_to
- **relation**: 町人/两替/问屋/株仲间/武士/藩/村/市场/借金
- **goal**: 支持“町人—市场—株仲间/心学”目标（条件性）
- **policy**: 支持株仲间/市场/两替（后）；条件性支持町人文化/心学/出版
- **allies**（3 项）

### 町人/两替/问屋/株仲间
- **name**: 町人/两替/问屋/株仲间

### 武士/藩/幕府（借金/专売，条件性）
- **name**: 武士/藩/幕府（借金/专売，条件性）

### 村/商品作物/市场（条件性）
- **name**: 村/商品作物/市场（条件性）
- **opponents**（3 项）

### 幕府/藩（株废止/重税/干涉/借金）
- **name**: 幕府/藩（株废止/重税/干涉/借金）

### 武士/上級武士（差別/借金/傲慢）
- **name**: 武士/上級武士（差別/借金/傲慢）

### 打毁/一揆/破产/株废止（后）
- **name**: 打毁/一揆/破产/株废止（后）
- **repression**（1 项）

### repression
- **note**: 株仲间废止（1841天保改革，后）/重税/借金/幕府/藩干涉；打毁/一揆；町人/女性/被差別/使用人受限；不是现代市民权。
- **co_optation**（1 项）

### co_optation
- **note**: 幕府/藩以株/两替/问屋/专売/借金/町人文化/心学吸纳町人；武士/藩/村/市場；株仲间/心学（后）；不是现代资本主义/市民社会。
- **factions**（3 项）

### 町人/两替/问屋/株仲间
- **name**: 町人/两替/问屋/株仲间

### 心学/町人文化/出版
- **name**: 心学/町人文化/出版

### 武士/藩/幕府（借金/株/专売）
- **name**: 武士/藩/幕府（借金/株/专売）
- **recent_evidence**: 17—18世纪城下町/大坂/江户町人/两替/问屋/株仲间/心学（石田梅岩）/町人文化（浮世绘/歌舞伎/出版）；株仲间（后）/株银。；幕府/藩财政/借金/札差/专売/享保/宽政/天保改革/株废止（后）；打毁/一揆；开国/明治（后）。
- **appears_if**: fact.tokugawa.chonin-market
- **cannot_if**: fact.tokugawa.chonin-market.absent

### status
- **state**: 候选（1603入场不生成）：17—18世纪町人/两替/问屋/株仲间/心学/町人文化；后株废止/打毁/开国/明治；非现代市民/资本主义
- **evidence**: 《德川实纪》；町人/心学/株仲间/两替研究；Totman/Jansen/Hall。
- **sources**（2 项）

### 石田梅岩《都鄙问答》/心学；町人记录；《德川实纪》
- **label**: 石田梅岩《都鄙问答》/心学；町人记录；《德川实纪》
- **type**: primary
- **note**: 町人/心学/职分/俭约/商売；町人/儒者视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **type**: secondary
- **note**: 德川町人/市场/两替/株仲间/心学；估算/争议。

### reachability
- **rarity**: rare
- **basis**: 17—18世纪；1603入场条件 fact.tokugawa.chonin-market=false，不自动生成
- **path**: 需后期条件（chonin-market）置真；seat year_window [1680,1868]
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1680；1868
- **notes**: 候选思潮（currentCandidates）；不是1603年既有；不写“现代市民/资本主义”。

## current.tokugawa.kokugaku
- **id**: current.tokugawa.kokugaku

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1750
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 国学者/神职/町人/武士
- **conditions**: fact.tokugawa.kokugaku
- **carriers**: 本居宣长/国学者/神职/町人/武士（后世追述/学派）；《古事记》《万叶集》/古道/大和心
- **local_name**: 国学—古道（《古事记》/《万叶集》/大和心）
- **gloss**: 今语注：18世纪本居宣长等国学以《古事记》《万叶集》/古道/大和心/物哀/神道重释日本古典/神祇，批评儒学/汉意；后神道/国体/近代国家神道；不是现代民族主义/国粹主义/自古神国；1603入场未发生（条件性）。

### claims
- **authority**: 古道/神祇/天皇/古典（《古事记》《万叶集》）/本居宣长/国学者；幕府/藩/神社；不是现代国家/民族。
- **obligation**: 古道/神道/祖先/氏神/天皇/和歌/古典/物哀/大和心；国学者/神职/町人/武士/女性（条件性）；不是现代公民/民族义务。
- **wealth_labor**: 古道/神道/和歌/古典/物哀/大和心/国学/出版/町人；儒学/汉意/商业/奢侈（批评，部分）；不反私有土地/身份总体。
- **family_gender**: 家/祖先/氏神/天皇/古道/女性/妻/母/女/和歌/物哀（部分）；儒学/汉意/礼教（批评）；不是现代性别平等。
- **sacred_ritual**: 神道/神祇/氏神/祖先/古道/《古事记》/《万叶集》/神社/祭礼；佛教/儒学/汉意（批评/并存）；不是现代国家神道（近代后）。
- **membership**: 国学者/神职/町人/武士/天皇/朝廷/神社；儒学/汉意/佛教/被差別/アイヌ/琉球/朝鮮/女性受限/被排除；不是现代民族/国民。

### derived_from
- **tradition_refs**: tradition.tokugawa.shinto-temples；tradition.tokugawa.neoconfucian
- **concept_refs**: term.early.ancestor-rites；term.early.customary-law
- **text_refs**: 《古事记》/《万叶集》/《古事记传》（本居宣长）/《直毘灵》；国学/神道/古道/物哀/大和心
- **triggering_facts**: 18世纪国学（本居宣长）/古道/神道/古典/物哀/大和心；町人/出版/寺子屋；儒学/汉意/佛教/国学批评；幕府/藩/神社/朝廷
- **linked_traditions**: tradition.tokugawa.shinto-temples；tradition.tokugawa.neoconfucian
- **carriers**: 本居宣长/国学者/神职/町人/武士（后世追述/学派）；神社/国学者/出版/寺子屋（后）
- **organizations**（2 项）

### 国学者/神社/神职/私塾（后）
- **name**: 国学者/神社/神职/私塾（后）

### 出版/町人/武士/朝廷（条件性）
- **name**: 出版/町人/武士/朝廷（条件性）
- **institutions**（2 项）

### 神社/神祇/国学/私塾（后）
- **name**: 神社/神祇/国学/私塾（后）

### 出版/町人/寺子屋（后）
- **name**: 出版/町人/寺子屋（后）
- **channels**（3 项）

### 国学/古道/《古事记》《万叶集》/物哀/大和心
- **name**: 国学/古道/《古事记》《万叶集》/物哀/大和心

### 神社/神道/祭礼/祖先/氏神
- **name**: 神社/神道/祭礼/祖先/氏神

### 出版/私塾/町人/武士/朝廷（后）
- **name**: 出版/私塾/町人/武士/朝廷（后）
- **patrons**（2 项）

### 国学者/神职/町人/武士（条件性）
- **name**: 国学者/神职/町人/武士（条件性）

### 神社/朝廷（条件性）
- **name**: 神社/朝廷（条件性）
- **actions**（3 项）

### 国学/古道/古典/注释/物哀/大和心
- **name**: 国学/古道/古典/注释/物哀/大和心

### 神道/神祇/氏神/祖先/祭礼
- **name**: 神道/神祇/氏神/祖先/祭礼

### 批评儒学/汉意/佛教（部分）；町人/出版/私塾
- **name**: 批评儒学/汉意/佛教（部分）；町人/出版/私塾
- **texts_slogans**: 古道/大和心/物哀；《古事记》《万叶集》；神道/神祇/氏神；排佛/排儒（部分）/国学

### stance_to
- **relation**: 神道/神祇/祖先/氏神/家/村/町人/武士/天皇/朝廷；儒学/汉意/佛教（批评）
- **goal**: 支持“国学—古道—神道”目标（条件性）
- **policy**: 支持国学/神道/神社/古典；批评儒学/汉意/佛教（部分）；条件性支持神道/国体（后）
- **allies**（2 项）

### 国学者/神职/神社
- **name**: 国学者/神职/神社

### 町人/武士/朝廷（条件性）
- **name**: 町人/武士/朝廷（条件性）
- **opponents**（3 项）

### 儒学/汉意/朱子学/古学（部分批评）
- **name**: 儒学/汉意/朱子学/古学（部分批评）

### 佛教/寺社（部分）/被差別/アイヌ/琉球/女性（排除/受限）
- **name**: 佛教/寺社（部分）/被差別/アイヌ/琉球/女性（排除/受限）

### 幕府/藩（思想统制，条件性）
- **name**: 幕府/藩（思想统制，条件性）
- **repression**（1 项）

### repression
- **note**: 幕府/藩思想统制/出版统制/异学之禁（宽政，后）；国学/神道/国体（后）/国家神道（近代，后）；不是现代民族主义/国粹主义。
- **co_optation**（1 项）

### co_optation
- **note**: 国学/神道/国体（后）/国家神道（近代，后）被幕府/藩/朝廷/明治国家吸纳/利用；不是“自古神国/民族主义”。
- **factions**（3 项）

### 国学者/本居宣长/神职
- **name**: 国学者/本居宣长/神职

### 儒学/汉意/古学/朱子学（批评/并存）
- **name**: 儒学/汉意/古学/朱子学（批评/并存）

### 神道/国体/近代国家神道（后）
- **name**: 神道/国体/近代国家神道（后）
- **recent_evidence**: 18世纪本居宣长《古事记传》/《直毘灵》/古道/大和心/物哀/国学；神道/神祇/《古事记》《万叶集》。；国学/神道/国体/近代国家神道（后）；儒学/汉意/佛教批评；不是1603已存在。
- **appears_if**: fact.tokugawa.kokugaku
- **cannot_if**: fact.tokugawa.kokugaku.absent

### status
- **state**: 候选（1603入场不生成）：18世纪国学/本居宣长/古道/神道/物哀；后神道/国体/近代国家神道；非现代民族主义
- **evidence**: 《古事记传》/《直毘灵》；Totman/Jansen；评价争议。
- **sources**（2 项）

### 《古事记》《万叶集》；本居宣长《古事记传》/《直毘灵》
- **label**: 《古事记》《万叶集》；本居宣长《古事记传》/《直毘灵》
- **type**: primary
- **note**: 国学/古道/神道/大和心/物哀；国学者视角。

### Totman 1993; Jansen 2000
- **label**: Totman 1993; Jansen 2000
- **type**: secondary
- **note**: 德川思想/国学/神道/町人/社会；评价争议。

### reachability
- **rarity**: rare
- **basis**: 18世纪；1603入场条件 fact.tokugawa.kokugaku=false，不自动生成
- **path**: 需后期条件（kokugaku）置真；seat year_window [1750,1868]
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1750；1868
- **notes**: 候选思潮（currentCandidates）；不是1603年既有；不写“现代民族主义/自古神国”。

## current.tokugawa.lanxue
- **id**: current.tokugawa.lanxue

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1774
- **band_id**: B4
- **seat**: seat.northeast-asia.tokugawa
- **society**: 兰学者/医家/武士/长崎
- **conditions**: fact.tokugawa.lanxue
- **carriers**: 杉田玄白/前野良泽/兰学者/长崎/荷兰商馆；医家/武士/藩/寺子屋/出版（后世追述/学派）
- **local_name**: 兰学—穷理（医学/天文/地理/测量）
- **gloss**: 今语注：18世纪兰学者经长崎/荷兰商馆/荷兰语学习医学（杉田玄白《解体新书》1774）/天文/地理/测量/炮术/造船等，以“穷理”/实证/实验重释知识；后扩展到幕末/开国/明治；不是现代科学/启蒙/西方化；1603入场未发生（条件性）。

### claims
- **authority**: 兰学/荷兰语/实验/穷理/自然/医学/天文/地理/测量；长崎/荷兰商馆/兰学者/医家/武士/藩；不是现代科学/国家/民主。
- **obligation**: 兰学/医学/天文/地理/测量/炮术/造船/荷兰语/穷理/实验；兰学者/医家/武士/藩/幕府（条件性）；不是现代公民/科学家。
- **wealth_labor**: 兰学/医学/天文/地理/测量/炮术/造船/荷兰语/书籍/器具/长崎/荷兰；医家/武士/藩/幕府；商业/奢侈品/锁国（部分批评/利用）；不是现代资本主义。
- **family_gender**: 兰学者/医家/武士/藩/家/门人；女性/妻/母/女/家内受限；不是现代性别平等。
- **sacred_ritual**: 医学/天文/地理/穷理/自然/实验/儒学/朱子学/神道/佛教（部分）；不是现代世俗/科学主义。
- **membership**: 兰学者/医家/武士/藩/长崎/荷兰商馆/幕府；女性/被差別/アイヌ/琉球/朝鮮/农民受限；不是现代公民/民族/科学家。

### derived_from
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.shinto-temples
- **concept_refs**: term.early.customary-law；term.early.minben
- **text_refs**: 杉田玄白《解体新书》（1774）/《兰学事始》；长崎/荷兰商馆/兰学/医学/天文/地理/测量
- **triggering_facts**: 18世纪长崎/荷兰商馆/荷兰语/医学/天文/地理/测量；杉田玄白《解体新书》1774；锁国/长崎/有限交流；兰学者/医家/武士/藩/幕府；幕末/开国/明治（后）
- **linked_traditions**: tradition.tokugawa.neoconfucian；tradition.tokugawa.shinto-temples
- **carriers**: 杉田玄白/前野良泽/兰学者/长崎/荷兰商馆；医家/武士/藩/寺子屋/出版（后世追述/学派）
- **organizations**（2 项）

### 兰学者/医家/长崎/荷兰商馆
- **name**: 兰学者/医家/长崎/荷兰商馆

### 藩/幕府/医学馆/蕃书调所（后）
- **name**: 藩/幕府/医学馆/蕃书调所（后）
- **institutions**（2 项）

### 兰学/医学/长崎/荷兰商馆
- **name**: 兰学/医学/长崎/荷兰商馆

### 藩/幕府/医学馆/蕃书调所（后）
- **name**: 藩/幕府/医学馆/蕃书调所（后）
- **channels**（3 项）

### 长崎/荷兰商馆/荷兰语/书籍/器具
- **name**: 长崎/荷兰商馆/荷兰语/书籍/器具

### 兰学/医学/天文/地理/测量/炮术/造船
- **name**: 兰学/医学/天文/地理/测量/炮术/造船

### 医家/武士/藩/幕府/出版/兰学塾（后）
- **name**: 医家/武士/藩/幕府/出版/兰学塾（后）
- **patrons**（2 项）

### 兰学者/医家/长崎/荷兰商馆
- **name**: 兰学者/医家/长崎/荷兰商馆

### 藩/幕府/武士（条件性）
- **name**: 藩/幕府/武士（条件性）
- **actions**（3 项）

### 兰学/医学/天文/地理/测量/炮术/造船
- **name**: 兰学/医学/天文/地理/测量/炮术/造船

### 翻译/解剖/实验/穷理/兰学塾
- **name**: 翻译/解剖/实验/穷理/兰学塾

### 长崎/荷兰商馆/书籍/器具/幕府/藩（条件性）
- **name**: 长崎/荷兰商馆/书籍/器具/幕府/藩（条件性）
- **texts_slogans**: 兰学/穷理/实验；《解体新书》（1774）；医学/天文/地理/测量/炮术；兰学/长崎/荷兰商馆

### stance_to
- **relation**: 兰学/医学/天文/地理/测量/炮术/造船；长崎/荷兰/幕府/藩/武士/医家
- **goal**: 支持“兰学—穷理—实用/医学/海防”目标（条件性）
- **policy**: 支持兰学/医学/天文/地理/测量/炮术/造船；条件性支持开国/幕府/藩改革（后）
- **allies**（2 项）

### 兰学者/医家/长崎/荷兰商馆
- **name**: 兰学者/医家/长崎/荷兰商馆

### 藩/幕府/武士/医家（条件性）
- **name**: 藩/幕府/武士/医家（条件性）
- **opponents**（3 项）

### 锁国/禁教/保守/朱子学/国学（部分批评）
- **name**: 锁国/禁教/保守/朱子学/国学（部分批评）

### 幕府/藩思想统制/异学之禁（条件性）
- **name**: 幕府/藩思想统制/异学之禁（条件性）

### 开国/列强（后）
- **name**: 开国/列强（后）
- **repression**（1 项）

### repression
- **note**: 幕府/藩思想统制/异学之禁/兰学统制（条件性）；锁国/长崎/有限交流；兰学/医家/武士/藩；不是现代科学/启蒙。
- **co_optation**（1 项）

### co_optation
- **note**: 幕府/藩以兰学/医学/天文/地理/测量/炮术/造船/医学馆/蕃书调所（后）吸纳兰学者/医家/武士；幕末/开国/明治（后）；不是现代科学/西方化。
- **factions**（3 项）

### 兰学者/医家/长崎/荷兰商馆
- **name**: 兰学者/医家/长崎/荷兰商馆

### 朱子学/国学/保守（部分批评）
- **name**: 朱子学/国学/保守（部分批评）

### 幕府/藩/医学馆/蕃书调所（后）
- **name**: 幕府/藩/医学馆/蕃书调所（后）
- **recent_evidence**: 18世纪长崎/荷兰商馆/荷兰语/兰学；杉田玄白/前野良泽《解体新书》（1774）/《兰学事始》；医学/天文/地理/测量/炮术/造船。；兰学塾/藩/幕府/医学馆/蕃书调所（后）；幕末/开国/明治；不是1603已存在。
- **appears_if**: fact.tokugawa.lanxue
- **cannot_if**: fact.tokugawa.lanxue.absent

### status
- **state**: 候选（1603入场不生成）：18世纪兰学/医学/天文/地理/测量/炮术/造船；后幕末/开国/明治；非现代科学/启蒙
- **evidence**: 《解体新书》/《兰学事始》；Totman/Jansen；评价争议。
- **sources**（2 项）

### 杉田玄白《解体新书》（1774）/《兰学事始》；兰学/长崎/荷兰商馆记录
- **label**: 杉田玄白《解体新书》（1774）/《兰学事始》；兰学/长崎/荷兰商馆记录
- **type**: primary
- **note**: 兰学/医学/天文/地理/测量/翻译/解剖；兰学者/医家视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **type**: secondary
- **note**: 德川兰学/医学/科学/长崎/开国；评价争议。

### reachability
- **rarity**: rare
- **basis**: 1774后；1603入场条件 fact.tokugawa.lanxue=false，不自动生成
- **path**: 需后期条件（lanxue）置真；seat year_window [1774,1868]
- **seat_refs**: seat.northeast-asia.tokugawa
- **year_window**: 1774；1868
- **notes**: 候选思潮（currentCandidates）；不是1603年既有；不写“现代科学/启蒙/西方化”。
- **programs**（3 项）

## programs
- **program_id**: program.tokugawa.bakufu
- **emic_name**: 公仪—武家诸法度/幕藩
- **gloss**: 今语注：以将军/幕阁/公仪/武家诸法度（1615后）/参勤（1635后）/改易/转封/主从/朱子学名分统制大名/旗本/御家人/朝廷/寺社；不是现代国家/主权/官僚制。
- **source_current_refs**: current.tokugawa.bakufu-order；current.tokugawa.neoconfucian
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites；term.early.kinship-ethics
- **diagnosis**: 1603幕府初立/丰臣/大坂/未服/外样/朝廷/寺社/浪人；须以将军/幕阁/公仪/武家诸法度/参勤/改易/转封/主从/朱子学名分统制大名/旗本/御家人/朝廷/寺社。
- **claims**: 将军/幕府/公仪/武家诸法度（1615）/参勤（1635）/改易/转封/减封；朱子学/名分/主从/礼法/家格/格式/藩校/寺子屋；朝廷/天皇/公家/寺社/禁中并公家诸法度/寺社诸法度（1615后）；锁国/禁教/寺请（1630s后）/长崎/荷兰/中国/朝鲜/琉球/アイヌ
- **goals**（3 项）

### goals
- **claim**: 确立将军/幕府/公仪/武家诸法度/参勤/改易/转封；统制大名/旗本/御家人
- **priority**: 首要
- **note**: 1603开幕/1615大坂/武家诸法度/1635参勤；丰臣/大坂/未服/外样。

### goals
- **claim**: 以朱子学/名分/主从/礼法/家格/格式/藩校/寺子屋奠定秩序
- **priority**: 首要
- **note**: 藤原惺窝/林罗山/藩校/寺子屋/武士/町人/农民。

### goals
- **claim**: 统制朝廷/公家/寺社；锁国/禁教/寺请（后）/长崎/对外
- **priority**: 高
- **note**: 1615禁中并公家诸法度/寺社诸法度；1630s锁国/禁教/寺请/岛原；长崎/荷兰/中国/朝鲜/琉球/アイヌ。
- **means**（3 项）

### means
- **means**: 将军/幕阁/老中/若年寄/奉行/改易/转封/参勤
- **conditions**: fact.tokugawa.bakufu-order
- **note**: 幕府/将军/大名/旗本/御家人。

### means
- **means**: 朱子学/名分/主从/礼法/藩校/寺子屋
- **conditions**: fact.tokugawa.neoconfucian
- **note**: 儒者/林罗山/藩校/武士/町人/农民。

### means
- **means**: 武家诸法度（1615）/参勤（1635）/锁国（1630s）/禁教/寺请
- **conditions**: fact.tokugawa.daimyo-control；fact.tokugawa.seclusion
- **note**: 1603入场条件未满足（false）；后续条件。

### timetable
- **order**: 1603江户开幕；1605秀忠；1615大坂/武家诸法度/禁中并公家诸法度/寺社诸法度；1635参勤；1630s锁国/禁教/寺请/岛原（1637—38）；18c町人/国学/兰学；1853开国/1868明治
- **horizons**（3 项）

#### horizons
- **year**: 1603
- **note**: 开幕

#### horizons
- **year**: 1615
- **note**: 大坂/武家诸法度

#### horizons
- **year**: 1635
- **note**: 参勤
- **note**: 非自动/非“太平/封建”单线；条件/丰臣/朝廷/寺社/农民/町人/开国/列强改变。
- **supporters**: actor.tokugawa.bakufu；actor.tokugawa.daimyo（亲藩/谱代，条件性）；actor.tokugawa.samurai；actor.tokugawa.temples（寺请，后）
- **bearers**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；幕阁/老中/若年寄/奉行/藩主/家老
- **organizations**（4 项）

### 江户幕府/幕阁
- **name**: 江户幕府/幕阁

### 大名/藩
- **name**: 大名/藩

### 旗本/御家人/藩士
- **name**: 旗本/御家人/藩士

### 寺社/寺请（后）
- **name**: 寺社/寺请（后）
- **patrons**（2 项）

### 将军/德川/幕府
- **name**: 将军/德川/幕府

### 大名/旗本/御家人/藩士（条件性）
- **name**: 大名/旗本/御家人/藩士（条件性）
- **beneficiaries**: 将军/幕府/亲藩/谱代；旗本/御家人/藩士（条件性）；寺社（寺请后，条件性）；町人/株/两替（后，条件性）
- **burden_bearers**: actor.tokugawa.peasants（年贡/夫役/村请）；外样/未服/丰臣/大坂/浪人（条件性）；朝廷/公家/寺社（条件性）；天主教徒/农民/浪人（后）；被差別/アイヌ/琉球/朝鮮/女性/儿童
- **opponents**: 丰臣/大坂/未服/外样/浪人（条件性）；朝廷/公家/寺社（条件性）；农民/村/一揆/町人/打毁/幕末/开国/列强（后）
- **rivals**: 丰臣/大坂/外样/未服；朝廷/寺社/浪人；幕末/倒幕/维新/列强（后）

### relations_to_RGP
- **R**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant；relation.tokugawa.chonin
- **G**: goal.tokugawa.order
- **P**: policy.tokugawa.bakufu；policy.tokugawa.buke-shohatto；policy.tokugawa.seclusion；policy.tokugawa.kokudaka

### conditions
- **appears_if**: fact.tokugawa.bakufu-order
- **note**: 1603年条件满足。
- **evidence_refs**（1 项）

### ev.program.tokugawa.bakufu
- **id**: ev.program.tokugawa.bakufu
- **statement**: 1603江户开幕；1605秀忠；1615大坂/武家诸法度/禁中并公家诸法度/寺社诸法度；1635参勤；1630s锁国/禁教/寺请/岛原；18c町人/国学/兰学；1853开国；1868明治。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000
- **status**: organized

### provenance
- **period**: 1603—1868
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02
- **notes**: 不写“德川=太平/封建/专制/单一民族”；写幕藩/武家诸法度/参勤/改易/朝廷/寺社/农民/町人/被差別/アイヌ/琉球/条件。

## programs
- **program_id**: program.tokugawa.kokudaka
- **emic_name**: 兵农分离—石高—村请—年贡
- **gloss**: 今语注：以刀狩（1588）/太阁检地/石高/村高/名主/本百姓/村请/年贡/夫役/兵农分离/城下町重编武士—村—农民；不是现代土地制度/农奴制/阶级社会。
- **source_current_refs**: current.tokugawa.kokudaka
- **tradition_refs**: tradition.tokugawa.samurai；tradition.tokugawa.neoconfucian
- **concept_refs**: term.early.customary-law；term.early.minben；term.early.ancestor-rites
- **diagnosis**: 太阁检地/刀狩/兵农分离/石高/村请/年贡/夫役；武士/村/名主/本百姓/小作/水吞/名子；幕府/藩/武士/村；1603后村请/年贡/夫役/年貢。
- **claims**: 石高/村高/名主/本百姓/村请/年贡/夫役/小作料；兵农分离/刀狩/城下町/旗本/御家人/藩士/家禄/主从；村方三役/寄合/五人组（后）/村请/年贡/夫役；凶作/逃散/一揆/打毁/越诉/欠贡（条件性）
- **goals**（3 项）

### goals
- **claim**: 检地/石高/村高/名主/本百姓/村请/年贡/夫役
- **priority**: 首要
- **note**: 太阁检地/1603后；村请/年贡/夫役；石高约1,800万石（约数）。

### goals
- **claim**: 兵农分离/刀狩/城下町/旗本/御家人/藩士/家禄/主从
- **priority**: 首要
- **note**: 武士/村/農民分离；家禄/俸禄米/主从/名分。

### goals
- **claim**: 村方三役/五人组（后）/凶作/逃散/一揆/越诉；改革（享保/宽政/天保，后）
- **priority**: 高
- **note**: 村/名主/本百姓/小作/水吞/名子；农民负担/抵抗。
- **means**（3 项）

### means
- **means**: 检地/石高/村高/名主/本百姓/村请/年贡/夫役
- **conditions**: fact.tokugawa.kokudaka
- **note**: 藩/代官/村役人/名主。

### means
- **means**: 兵农分离/刀狩/城下町/旗本/御家人/藩士/家禄/主从
- **conditions**: fact.tokugawa.kokudaka；fact.tokugawa.bakufu-order
- **note**: 幕府/藩/武士/家臣。

### means
- **means**: 村方三役/五人组（后）/村请/年贡/夫役/小作料/借金/出稼（后）
- **conditions**: fact.tokugawa.kokudaka
- **note**: 村/名主/村役人/本百姓；后续条件。

### timetable
- **order**: 1580s—1590s太阁检地/刀狩（1588）；1603江户开幕/石高/村请/年贡/兵农分离；17—18c村方三役/五人组/小作/商品作物/町人/市场；享保/宽政/天保改革/天明/天保饥荒（后）；1868明治/地租改正（后）
- **horizons**（3 项）

#### horizons
- **year**: 1603
- **note**: 江户开幕

#### horizons
- **year**: 1700
- **note**: 村请/町人/市场

#### horizons
- **year**: 1868
- **note**: 明治
- **note**: 非自动/非“太平/盛世”；凶作/一揆/逃散/改革/开国/列强改变。
- **supporters**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；actor.tokugawa.peasants（村请/名主/本百姓，条件性）
- **bearers**: actor.tokugawa.peasants；名主/村役人/本百姓/小作/水吞/名子；藩/代官/幕府
- **organizations**（3 项）

### 村/名主/村役人/本百姓
- **name**: 村/名主/村役人/本百姓

### 藩/代官/幕府
- **name**: 藩/代官/幕府

### 城下町/武士/家禄/町人（后）
- **name**: 城下町/武士/家禄/町人（后）
- **patrons**（2 项）

### 将军/幕府/大名/藩
- **name**: 将军/幕府/大名/藩

### 村/名主/本百姓（条件性）
- **name**: 村/名主/本百姓（条件性）
- **beneficiaries**: 幕府/藩/武士/名主/村役人/本百姓（条件性）；町人/市场/两替（后，条件性）
- **burden_bearers**: 小作/水吞/名子/貧農/农民（年贡/夫役/村请/小作/借金）；女性/儿童/老人/被差別/アイヌ/琉球；武士/浪人/下級武士（贫困/借金，后）
- **opponents**: 小作/水吞/名子/貧農/农民（年贡/夫役/村请/小作/逃散/一揆，条件性）；凶作/饥荒/借金/村请崩壊；町人/市场/商品作物/出稼（条件性）
- **rivals**: 村方/名主/小作/一揆/逃散；町人/市场/商品作物/出稼（后）；开国/列强/明治（后）

### relations_to_RGP
- **R**: relation.tokugawa.samurai-peasant；relation.tokugawa.bakufu-daimyo；relation.tokugawa.chonin
- **G**: goal.tokugawa.order
- **P**: policy.tokugawa.kokudaka；policy.tokugawa.chonin

### conditions
- **appears_if**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **note**: 1603年条件满足。
- **evidence_refs**（1 项）

### ev.program.tokugawa.kokudaka
- **id**: ev.program.tokugawa.kokudaka
- **statement**: 太阁检地/刀狩/兵农分离/石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役；全国石高约1,800万石（约数）；1603后村请/年贡/夫役/五人组（后）/改革/饥荒（后）。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/村方文书；Smith 1959；Totman 1993；Hall 1991
- **status**: organized

### provenance
- **period**: 1603—1868
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02
- **notes**: 不写“农奴制/阶级社会/太平盛世”；写石高/村请/年贡/小作/水吞/名子/差別/逃散/一揆/条件。

## programs
- **program_id**: program.tokugawa.neoconfucian
- **emic_name**: 朱子学—名分/主从/礼法
- **gloss**: 今语注：以朱子学/名分/主从/礼法/家格/格式/藩校/寺子屋/文武为幕府/武家/武士/町人/农民提供秩序/教化/修养；后古学/国学/阳明学/兰学/町人心学并存/批评；不是现代“意识形态/宗教/自古武士道”。
- **source_current_refs**: current.tokugawa.neoconfucian
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **diagnosis**: 1603幕府/武家/大名/武士/村/町人/寺社/朝廷；须以朱子学/名分/主从/礼法/家格/格式/藩校/寺子屋/文武稳定秩序/教化/修养；古学/国学/阳明学/兰学/町人心学（后）。
- **claims**: 朱子学/性理/天理/名分/主从/忠孝/礼法；藩校/寺子屋/文武/教化/儒者/武士/町人/农民；家格/格式/身份/主从/家禄/礼仪；“士农工商”身份/职分（部分）；古学/国学/阳明学/兰学/町人心学/开国（后批评/并存）
- **goals**（3 项）

### goals
- **claim**: 以朱子学/名分/主从/礼法/家格/格式奠定幕府/武家/武士/社会秩序
- **priority**: 首要
- **note**: 藤原惺窝/林罗山/藩校/寺子屋/武家诸法度（后）。

### goals
- **claim**: 藩校/寺子屋/文武/教化/经典/礼法；武士/町人/农民（后）
- **priority**: 高
- **note**: 藩校/寺子屋/儒者/武士/町人/农民。

### goals
- **claim**: 古学/国学/阳明学/兰学/町人心学/开国（后）批评/并存
- **priority**: 中
- **note**: 17—19世纪；不是1603已发生。
- **means**（3 项）

### means
- **means**: 朱子学/名分/礼法/藩校/寺子屋/儒者/林罗山
- **conditions**: fact.tokugawa.neoconfucian
- **note**: 幕府/藩/儒者/武士/町人/农民。

### means
- **means**: 武家诸法度（1615）/参勤（1635）/家格/格式/主从/名分
- **conditions**: fact.tokugawa.daimyo-control
- **note**: 1603入场条件未满足；后续。

### means
- **means**: 古学/国学/阳明学/兰学/町人心学/开国（后）
- **conditions**: fact.tokugawa.kokugaku；fact.tokugawa.lanxue；fact.tokugawa.opening
- **note**: 1603入场未满足；后续/候选。

### timetable
- **order**: 1603江户开幕/朱子学/林罗山/藤原惺窝；17c藩校/寺子屋/武家诸法度/参勤；17—18c古学/国学/阳明学/兰学/町人心学；幕末/开国/明治（后）
- **horizons**（3 项）

#### horizons
- **year**: 1603
- **note**: 开幕/朱子学

#### horizons
- **year**: 1750
- **note**: 国学/兰学

#### horizons
- **year**: 1868
- **note**: 明治
- **note**: 非自动/非“自古武士道/神国”；古学/国学/阳明学/兰学/町人心学/开国/列强改变。
- **supporters**: actor.tokugawa.bakufu；actor.tokugawa.samurai；儒者/林罗山/藤原惺窝/藩校
- **bearers**: 儒者/林罗山/藤原惺窝/藩校儒者；actor.tokugawa.samurai；actor.tokugawa.bakufu
- **organizations**（2 项）

### 幕府/藩/藩校/寺子屋/林家（后）
- **name**: 幕府/藩/藩校/寺子屋/林家（后）

### 儒者/武士/藩士
- **name**: 儒者/武士/藩士
- **patrons**（2 项）

### 将军/幕府/大名/藩
- **name**: 将军/幕府/大名/藩

### 儒者/林罗山/藩校/武士
- **name**: 儒者/林罗山/藩校/武士
- **beneficiaries**: 将军/幕府/大名/藩；武士/藩士/家格/上級武士；儒者/藩校/寺子屋/町人/农民（后，条件性）
- **burden_bearers**: 女性/妻/母/女/家内；町人/农民/被差別/アイヌ/琉球/朝鮮（身份/差別/排除）；下級武士/浪人（贫困/借金，后）
- **opponents**: 佛/道/异端/天主教（后）/国学/古学/阳明学/兰学（后批评/并存）；町人/市场/心学/农民/一揆（条件性/部分）；幕末/开国/维新（后）
- **rivals**: 古学/国学/阳明学/兰学/町人心学（后）；佛/道/天主教（后）；开国/维新/明治（后）

### relations_to_RGP
- **R**: relation.tokugawa.bakufu-daimyo；relation.tokugawa.samurai-peasant；relation.tokugawa.chonin
- **G**: goal.tokugawa.order
- **P**: policy.tokugawa.bakufu；policy.tokugawa.buke-shohatto；policy.tokugawa.seclusion；policy.tokugawa.chonin

### conditions
- **appears_if**: fact.tokugawa.bakufu-order；fact.tokugawa.neoconfucian
- **note**: 1603年条件满足。
- **evidence_refs**（1 项）

### ev.program.tokugawa.neoconfucian
- **id**: ev.program.tokugawa.neoconfucian
- **statement**: 1603后藤原惺窝/林罗山/朱子学/名分/主从/礼法/藩校/寺子屋/武家诸法度（后）；古学/国学/阳明学/兰学/町人心学/开国（后）；不是“自古武士道/神国”。
- **evidence_status**: attested
- **source_refs**: 林罗山文集/《德川实纪》/《武家诸法度》；Ooms 1985；Ikegami 1995
- **status**: organized

### provenance
- **period**: 1603—1868
- **era_band**: B4
- **year_start**: 1603
- **year_end**: 1868
- **region**: OZ-02
- **notes**: 不写“自古武士道/神国/单一朱子学”；写建构/分期/差异/批评。
- **goalClusters**（1 项）

## goal.tokugawa.order
- **id**: goal.tokugawa.order
- **seat_ref**: seat.northeast-asia.tokugawa
- **statement**: 以将军/幕府/公仪/武家诸法度（后）/参勤（后）统制大名/旗本/御家人/朝廷/寺社；以兵农分离/石高/村请/年贡/夫役稳定村/农民；以朱子学/名分/主从/礼法/藩校/寺子屋确立秩序；锁国/町人/国学/兰学/开国为1603后条件性发展。

### genealogy
- **program_refs**: program.tokugawa.bakufu；program.tokugawa.kokudaka；program.tokugawa.neoconfucian
- **current_refs**: current.tokugawa.bakufu-order；current.tokugawa.kokudaka；current.tokugawa.neoconfucian
- **tradition_refs**: tradition.tokugawa.neoconfucian；tradition.tokugawa.samurai；tradition.tokugawa.shinto-temples
- **coalition_interests**: 将军/幕府/亲藩/谱代：权威/领国/石高；大名/藩：安堵/知行/家名/参勤（后）/条件性；旗本/御家人/藩士：家禄/主从/名分/格式；村/名主/本百姓：村请/年贡/夫役/治安（有限）；町人/两替/问屋：市场/株/两替/心学（后）
- **dependencies**: 石高/年贡/村请/夫役；大名/旗本/御家人/藩士/主从/军役；朱子学/名分/礼法/藩校/寺子屋；锁国/长崎/荷兰/中国/朝鲜/琉球/アイヌ（后）；町人/市场/两替/株仲间（后）
- **external_pressures**: 丰臣/大坂/未服/外样/浪人（条件性）；朝廷/公家/寺社/天主教（后）；农民/村/一揆/逃散/欠贡/打毁；列强/开国/幕末/维新（后）
- **path_dependencies**: 1603江户开幕/1605秀忠；1615大坂/武家诸法度/禁中并公家诸法度/寺社诸法度；1635参勤/1630s锁国/禁教/寺请/岛原（1637—38）；18c町人/国学/兰学/改革/饥荒；1853开国/1858安政条约/1868明治
- **supporters**（5 项）

### actor.tokugawa.bakufu
- **name**: actor.tokugawa.bakufu

### actor.tokugawa.daimyo（亲藩/谱代，条件性）
- **name**: actor.tokugawa.daimyo（亲藩/谱代，条件性）

### actor.tokugawa.samurai
- **name**: actor.tokugawa.samurai

### actor.tokugawa.temples（寺请后，条件性）
- **name**: actor.tokugawa.temples（寺请后，条件性）

### actor.tokugawa.merchants（株/两替后，条件性）
- **name**: actor.tokugawa.merchants（株/两替后，条件性）
- **payers**（5 项）

### actor.tokugawa.peasants
- **name**: actor.tokugawa.peasants

### 小作/水吞/名子/貧農
- **name**: 小作/水吞/名子/貧農

### 外样/未服/丰臣/大坂/浪人（条件性）
- **name**: 外样/未服/丰臣/大坂/浪人（条件性）

### 朝廷/公家/寺社/天主教徒（后）
- **name**: 朝廷/公家/寺社/天主教徒（后）

### 被差別/アイヌ/琉球/朝鮮/女性/儿童
- **name**: 被差別/アイヌ/琉球/朝鮮/女性/儿童
- **opponents**（3 项）

### 丰臣/大坂/未服/外样/浪人（条件性）
- **name**: 丰臣/大坂/未服/外样/浪人（条件性）

### 朝廷/公家/寺社/天主教（后）
- **name**: 朝廷/公家/寺社/天主教（后）

### 农民/村/一揆/町人/打毁/幕末/开国/列强（后）
- **name**: 农民/村/一揆/町人/打毁/幕末/开国/列强（后）
- **promise**: 以将军/幕府/公仪/武家诸法度/参勤/改易/转封/主从/朱子学名分稳定大名/旗本/御家人/朝廷/寺社；以兵农分离/石高/村请/年贡/夫役稳定村/农民；实际有年贡/夫役/村请/小作/借金/改易/转封/减封/丰臣/大坂/朝廷/寺社/农民/町人/被差別/アイヌ/琉球/女性/儿童代价。
- **criteria**（7 项）

### criteria
- **criterion**: 将军/幕府/公仪/幕藩/大名/旗本/御家人是否成立
- **test**: fact.tokugawa.bakufu-order

### criteria
- **criterion**: 石高/村请/年贡/兵农分离/村/农民是否成立
- **test**: fact.tokugawa.kokudaka

### criteria
- **criterion**: 朱子学/名分/主从/礼法/藩校是否确立
- **test**: fact.tokugawa.neoconfucian

### criteria
- **who**: 小作/水吞/名子/貧農/女性/儿童
- **standard**: 年贡/夫役/村请/小作/借金/差別/逃散/一揆

### criteria
- **who**: 大名/旗本/御家人/藩士
- **standard**: 家禄/主从/名分/改易/转封/参勤/格式

### criteria
- **who**: 町人/两替/问屋
- **standard**: 市场/株/两替/心学/借金/株废止

### criteria
- **who**: 朝廷/寺社/天主教/被差別/アイヌ/琉球
- **standard**: 统制/寺请/禁教/差別/役负/抵抗
- **horizon**: 1603—1868（江户幕府）；1868后明治/近代属扩展
- **tensions**: 将军/幕府/公仪 vs 大名/外样/朝廷/寺社/浪人/丰臣（条件性）；石高/年贡/村请/夫役 vs 小作/水吞/名子/貧農/逃散/一揆/打毁；朱子学/名分/礼法 vs 古学/国学/阳明学/兰学/町人心学（后）；锁国/禁教/寺请 vs 长崎/荷兰/中国/朝鲜/琉球/アイヌ/兰学/开国（后）；町人/市场/两替/株仲间 vs 武士/藩/借金/株废止/打毁（后）；兵农分离/城下町/武士/家禄 vs 下級武士/浪人/贫困/借金（后）；单一“日本” vs アイヌ/琉球/被差別/朝鮮/女性/儿童/各藩差异；幕末/开国/列强/维新/明治（后）
- **test_state**: untested
- **reinterpretation_options**: “公仪/武家诸法度/参勤”可被幕府/藩/朝廷/国学/维新重释；“石高/村请/年贡”可被享保/宽政/天保改革/明治地租改正重释；“朱子学/名分/主从”可被古学/国学/阳明学/兰学/町人心学/近代武士道重释；“锁国/禁教/寺请”可被兰学/开国/明治/对外关系重释

### deviation_cost
- **coalition**: 幕府/大名/旗本/武士/村/町人/寺社离心/改易/转封/一揆/逃散/倒幕/维新
- **current**: 公仪/幕藩/朱子学/石高/锁国正当性受损
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.tokugawa.order
- **id**: ev.goal.tokugawa.order
- **statement**: 1603江户开幕/1605秀忠/1615大坂/武家诸法度；1635参勤/1630s锁国/禁教/寺请/岛原；石高/村请/年贡/兵农分离；朱子学/名分/主从/礼法/藩校；18c町人/国学/兰学/改革/饥荒；1853开国/1868明治。
- **evidence_status**: attested
- **source_refs**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000；Smith 1959；Ooms 1985
- **notes**: W0 单 claim 顶层形式；criteria 含结构化 test（条件/谓词）；不写固定支持度；1603入场仅公仪/石高/朱子学，锁国/参勤/町人/国学/兰学/开国为后续。
- **policyTemplates**（5 项）

## policy.tokugawa.kokudaka
- **id**: policy.tokugawa.kokudaka
- **domain**: land
- **name**: 兵农分离—石高—村请—年贡
- **proposed_by**: actor.tokugawa.bakufu
- **forum_requirements**: venue.tokugawa.bakufu；venue.tokugawa.village
- **vetoes**: 小作/水吞/名子/貧農（年贡/夫役/村请/小作/逃散/一揆）；名主/村役人/地主/富農（村请/年贡/小作/差別）；凶作/饥荒/借金/村请崩壊/改革
- **executors**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai
- **clauses**: 太阁检地（1580s—1590s）/石高/村高/名主/本百姓/小作/水吞/名子；村请/年贡/夫役/夫食；兵农分离/刀狩（1588）/城下町。；石高/年贡/村请/夫役/小作料/借金/出稼（后）/商品作物；五人组（后）/村方三役/寄合；凶作/逃散/一揆/打毁/越诉（条件性）。

### payments
- **who_pays**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **who_benefits**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai；名主/村役人/地主/富農（条件性）
- **unaccounted**: 小作/水吞/名子/貧農；女性/儿童/老人；被差別/アイヌ/琉球
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 检地/石高/村请/年贡/夫役/兵农分离需时间；1603已具条件（太阁检地/刀狩）；村请/年贡/夫役年度执行。
- **distortion_directions**: 凶作/饥荒/年贡/村请/小作/借金→逃散/欠落/一揆/打毁（fact.tokugawa.famine）；名主/村役人/地主/富農/小作/差別→村内格差/村请不公；享保/宽政/天保改革/株/商品作物/出稼/町人/市场（后）
- **conditions**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **if_no_action**: 太阁检地/石高/村请/年贡/夫役/兵农分离不成立：幕府/藩/武士/村/农民关系不明；年贡/军粮/财政/兵源/军役/主从/村请/治安不稳；丰臣/大坂/外样/农民/一揆/浪人/幕府权威受损。
- **reversibility**: 可逆性中等：石高/村请/年贡/兵农分离可调整/改革/地租改正（后）；村/名主/小作/身份/土地/年贡结构难完全逆转。
- **variants**: 太阁检地/石高/村请（1580s—1603）；江户幕府/村方三役/五人组（后）；享保/宽政/天保改革（后）；明治地租改正（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1603江户开幕/17世纪
- **outcome**: 石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役/兵农分离/城下町；幕府/藩/武士/村/农民；凶作/逃散/一揆/差別。
- **outcome_class**: A（条件具备）
- **sources**: 《德川实纪》/村方文书；Smith 1959；Totman 1993

### cross_context_examples
- **context**: 18—19世纪改革/开国/明治
- **outcome**: 町人/市场/两替/株仲间/国学/兰学/享保/宽政/天保改革/天明/天保饥荒/一揆/打毁；1853开国/1868明治/地租改正；不是1603已发生；不是“锁国停滞/开国进步”。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《德川实纪》；Jansen 2000；Totman 1993
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tokugawa.kokudaka
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1603；1868
- **facts**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **note**: 1603—1868；1603在行；町人/国学/兰学/开国为后续条件。
- **sources**（2 项）

### 《德川实纪》/村方文书
- **label**: 《德川实纪》/村方文书
- **note**: 石高/村高/年贡/村请/小作/夫役；幕府/藩/村役人视角。

### Smith 1959; Totman 1993; Hall 1991
- **label**: Smith 1959; Totman 1993; Hall 1991
- **note**: 村落/名主/本百姓/小作/年贡/农业；估算/争议。
- **notes**: W3 模板；execution 放 in-force clause（clause.tokugawa.kokudaka）；1603在行；不写“农奴制/封建”。

## policy.tokugawa.bakufu
- **id**: policy.tokugawa.bakufu
- **domain**: military
- **name**: 幕藩—大名知行/军役/普请（1603）
- **proposed_by**: actor.tokugawa.bakufu
- **forum_requirements**: venue.tokugawa.bakufu
- **vetoes**: 丰臣/大坂/未服/外样/浪人（条件性）；朝廷/公家/寺社（条件性）；大名/旗本/御家人/藩士（改易/转封/减封/参勤）
- **executors**: actor.tokugawa.bakufu；actor.tokugawa.daimyo
- **clauses**: 将军/幕府—大名（亲藩/谱代/外样）—知行/安堵/军役/普请；改易/转封/减封/绝嗣；旗本/御家人/藩士/家禄/主从。；武家诸法度（1615后）/参勤（1635后）/禁中并公家诸法度/寺社诸法度（1615后）；朝廷/公家/寺社/锁国（后）。

### payments
- **who_pays**: actor.tokugawa.peasants（年贡/夫役/军役）；actor.tokugawa.daimyo（军役/普请/参勤）
- **who_benefits**: actor.tokugawa.bakufu；actor.tokugawa.samurai；亲藩/谱代/旗本/御家人（条件性）
- **unaccounted**: 外样/未服/丰臣/大坂/浪人；农民/小作/女性/被差別/アイヌ/琉球
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 1603幕府初立；丰臣/大坂/外样/未服/朝廷/寺社尚在；武家诸法度（1615）/参勤（1635）为后续条件。
- **distortion_directions**: 丰臣/大坂/未服/外样/浪人/朝廷/寺社挑战（条件性）；改易/转封/减封/绝嗣/浪人→大名/藩士不满/贫困；参勤/军役/普请→大名/藩/农民负担（后）
- **conditions**: fact.tokugawa.bakufu-order
- **if_no_action**: 幕府/将军/公仪/大名/旗本/御家人/主从/军役/普请不立：丰臣/大坂/外样/未服/朝廷/寺社/浪人/农民/一揆/幕府权威受损；1603开幕/德川/亲藩/谱代/旗本/御家人/藩士/家禄/主从不稳。
- **reversibility**: 可逆性中等：幕府/大名/旗本/御家人/武家诸法度/参勤可调整/幕末/倒幕/废藩（后）；幕府/将军/大名/武士/身份/家格/主从结构难完全逆转。
- **variants**: 1603开幕/幕藩/大名知行/军役；1615武家诸法度/禁中并公家诸法度/寺社诸法度；1635参勤/1630s锁国；幕末/倒幕/维新（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1603—1615
- **outcome**: 江户幕府/将军/大名/旗本/御家人/藩士；丰臣/大坂/未服/外样/朝廷/寺社/浪人；武家诸法度（1615）/参勤（1635）为后续；不是“自然和平”。
- **outcome_class**: A（条件具备；1603/1615）
- **sources**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000

### cross_context_examples
- **context**: 1635参勤/1630s锁国/幕末/明治
- **outcome**: 参勤/锁国/禁教/寺请/町人/国学/兰学/开国/幕末/倒幕/废藩/明治；不是“锁国停滞/开国进步”。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《德川实纪》；Jansen 2000；Totman 1993
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tokugawa.bakufu
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1603；1868
- **facts**: fact.tokugawa.bakufu-order
- **note**: 1603—1868；1603在行（未作 in-force clause；本 pack in_force 只作 kokudaka）。
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **label**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》
- **note**: 幕藩/大名/将军/武家诸法度/参勤；幕府/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川政治/幕藩/大名/社会；评价争议。

### execution
- **executor**: actor.tokugawa.bakufu
- **requires**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: annual_tribute_rice
- **op**: add
- **value**: 3
- **unit**: 万石（年度年贡，试点估算）
- **note**: W7 示意/待校准：幕藩/大名知行/军役/普请→年贡/夫役征收小幅改善；1603实收无确数，非固定加成。
- **notes**: W3 模板；W7 补入口 execution（executor actor.tokugawa.bakufu；requires bakufu-order/kokudaka；delayYears 0/durationYears 15；flows annual_tribute_rice +3 万石/年，试点估算，待校准）；1603幕藩/知行/军役为背景；武家诸法度/参勤为后续；不在 in_force（in-force 只作 clause.tokugawa.kokudaka）。

## policy.tokugawa.buke-shohatto
- **id**: policy.tokugawa.buke-shohatto
- **domain**: membership
- **name**: 武家诸法度—参勤交代（1615/1635后）
- **proposed_by**: actor.tokugawa.bakufu
- **forum_requirements**: venue.tokugawa.bakufu
- **vetoes**: 外样/未服/大名/藩（抵抗/负担/条件性）；丰臣/大坂/浪人/朝廷/寺社（条件性）；参勤/军役/普请/财政/大名负担
- **executors**: actor.tokugawa.bakufu；actor.tokugawa.daimyo
- **clauses**: 1615年武家诸法度/参勤交代（1635）/改易/转封/减封/绝嗣/浪人；大名/藩/家臣/军役/普请/参勤。；禁中并公家诸法度（1615）/寺社诸法度（1615）/朝廷/公家/寺社统制；锁国/禁教/寺请（1630s后）；参勤/行列/消费/江户/国元。

### payments
- **who_pays**: actor.tokugawa.daimyo（参勤/军役/普请/行列/江户屋敷）；actor.tokugawa.peasants（年贡/夫役/助力）
- **who_benefits**: actor.tokugawa.bakufu；actor.tokugawa.merchants（参勤/消费/市场，后）
- **unaccounted**: 外样/未服/丰臣/大坂/浪人；农民/小作/女性/被差別/アイヌ/琉球
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 武家诸法度（1615）/参勤（1635）为1603后条件；1603入场条件 fact.tokugawa.daimyo-control=false，不采用。
- **distortion_directions**: 参勤/军役/普请/行列/江户屋敷→大名/藩/农民负担/财政/借金（后）；改易/转封/减封/绝嗣/浪人→大名/藩士不满/幕末/倒幕（后）；外样/未服/朝廷/寺社/浪人（条件性）
- **conditions**: fact.tokugawa.daimyo-control
- **if_no_action**: 大名/外样/未服/丰臣/大坂/朝廷/寺社/浪人难统制；参勤/军役/普请/改易/转封/武家诸法度不立；幕府/将军/公仪/藩/武士/村/农民/财政/治安不稳；幕末/倒幕（后）。
- **reversibility**: 可逆性中等：武家诸法度/参勤/改易/转封可调整/幕末/废藩（后）；幕府/大名/武士/身份/家格结构难完全逆转。
- **variants**: 1615武家诸法度；1635参勤交代；17—18c改易/转封/参勤；幕末/倒幕/维新（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1615/1635后
- **outcome**: 武家诸法度/参勤/改易/转封/禁中并公家诸法度/寺社诸法度/锁国（1630s）；幕府/将军/大名/藩/武士/朝廷/寺社；大名/藩/农民负担/财政/借金；不是“太平/封建”。
- **outcome_class**: A（1615/1635后条件具备）
- **sources**: 《德川实纪》/《武家诸法度》；Totman 1993；Jansen 2000

### cross_context_examples
- **context**: 1603江户开幕
- **outcome**: 条件未满足（daimyo-control=false），不采用武家诸法度/参勤；1603仅开幕/幕藩/知行/军役/朱子学/石高。
- **outcome_class**: C（条件不足）
- **sources**: 《德川实纪》；Totman 1993
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tokugawa.buke-shohatto
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1615；1868
- **facts**: fact.tokugawa.daimyo-control
- **note**: 1615/1635后；1603入场为未来模板，不在 in_force。
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》/《寺社诸法度》
- **label**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》/《寺社诸法度》
- **note**: 武家诸法度/参勤/改易/转封/朝廷/寺社；幕府/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川政治/幕藩/大名/参勤/社会；评价争议。
- **notes**: W3 模板；1603入场为未来选项（1615/1635后）；不在 in_force；不写成1603已发生。

## policy.tokugawa.seclusion
- **id**: policy.tokugawa.seclusion
- **domain**: foreign
- **name**: 锁国—禁教—寺请/宗门改（1630s后）
- **proposed_by**: actor.tokugawa.bakufu
- **forum_requirements**: venue.tokugawa.bakufu；venue.tokugawa.han
- **vetoes**: 天主教徒/农民/浪人/キリシタン（迫害/抵抗/岛原）；长崎/荷兰/中国/朝鲜/琉球/アイヌ/贸易/交流；幕府/藩/寺请/宗门改/差別/负担
- **executors**: actor.tokugawa.bakufu；actor.tokugawa.temples
- **clauses**: 禁教（1610s—1630s）/锁国（1633—39）/寺请/宗门改/寺社奉行/长崎/荷兰/中国/朝鲜/琉球/アイヌ/対馬/薩摩。；天主教徒/农民/浪人/岛原（1637—38）/天草/迫害/抵抗；长崎/出島/荷兰商馆/中国/朝鲜通信使/琉球/アイヌ；不是“完全封闭/停滞”。

### payments
- **who_pays**: 天主教徒/农民/浪人（迫害/处死/抵抗）；长崎/対馬/薩摩/琉球/アイヌ/贸易/交流；actor.tokugawa.peasants（年贡/夫役/寺请/宗门改）
- **who_benefits**: actor.tokugawa.bakufu；actor.tokugawa.temples（寺请/檀家/寺社领）；actor.tokugawa.merchants（长崎/荷兰/中国/贸易，条件性）
- **unaccounted**: 天主教徒/女性/儿童/农民/浪人；被差別/アイヌ/琉球/朝鮮
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 禁教/锁国（1630s）/寺请/宗门改为1603后条件；1603入场条件 fact.tokugawa.seclusion=false，不采用。
- **distortion_directions**: 禁教/迫害/岛原（1637—38）/天草→天主教徒/农民/浪人/女性/儿童迫害/抵抗；锁国/长崎/荷兰/中国/朝鲜/琉球/アイヌ→有限交流/贸易/兰学/开国（后）；寺请/宗门改/檀家/差別/负担
- **conditions**: fact.tokugawa.seclusion
- **if_no_action**: 禁教/锁国/寺请/宗门改不立：天主教/西方/荷兰/中国/朝鲜/琉球/アイヌ/贸易/交流/幕府/藩/寺社/村/农民；幕府/将军/寺社/檀家/宗门改/统治/贸易/财政/对外不稳（条件性）；丰臣/大坂/浪人/天主教/农民。
- **reversibility**: 可逆性中等：禁教/锁国/寺请/宗门改可调整/开国（1853后）；长崎/荷兰/中国/朝鲜/琉球/アイヌ/有限交流/寺社/檀家/禁教/差別结构难完全逆转。
- **variants**: 禁教/锁国（1630s）；寺请/宗门改/寺社奉行；长崎/荷兰/中国/朝鲜/琉球/アイヌ；1853开国/1858安政条约（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1630s锁国/禁教/寺请/岛原（1637—38）
- **outcome**: 禁教/锁国/寺请/宗门改/寺社奉行/长崎/荷兰/中国/朝鲜/琉球/アイヌ；天主教徒/农民/浪人/女性/儿童迫害/抵抗；不是“宗教自由/完全封闭”。
- **outcome_class**: A（1630s后条件具备）
- **sources**: 《德川实纪》；Totman 1993；Jansen 2000

### cross_context_examples
- **context**: 1603江户开幕
- **outcome**: 条件未满足（seclusion=false），不禁教/锁国；1603仅幕府/幕藩/石高/朱子学；丰臣/大坂/外样/朝廷/寺社尚在。
- **outcome_class**: C（条件不足）
- **sources**: 《德川实纪》；Totman 1993
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tokugawa.seclusion
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1633；1868
- **facts**: fact.tokugawa.seclusion
- **note**: 1630s后；1603入场为未来模板，不在 in_force。
- **sources**（2 项）

### 《德川实纪》/《寺社诸法度》/禁教/锁国/岛原记录
- **label**: 《德川实纪》/《寺社诸法度》/禁教/锁国/岛原记录
- **note**: 禁教/锁国/寺请/宗门改/岛原；幕府/寺社/武士视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川对外/禁教/锁国/寺请/长崎；评价争议。
- **notes**: W3 模板；1603入场为未来选项（1630s后）；不在 in_force；不写“锁国=完全封闭/停滞”。

## policy.tokugawa.chonin
- **id**: policy.tokugawa.chonin
- **domain**: trade
- **name**: 町人—株仲间/两替/心学（18世纪后）
- **proposed_by**: actor.tokugawa.daimyo
- **forum_requirements**: venue.tokugawa.han；venue.tokugawa.bakufu
- **vetoes**: 幕府/藩（株废止/重税/干涉/借金）；武士/上級武士（差別/借金/傲慢）；打毁/一揆/破产/株废止（后）
- **executors**: actor.tokugawa.merchants；actor.tokugawa.bakufu
- **clauses**: 株仲间（后）/两替/问屋/吴服/酒/米/油/盐/鱼/木/纸/銀/銭/為替/貸金；町人/市场/城下町/大坂/江户。；町人心学（石田梅岩）/职分/俭约/商売正当化；株/仲间/株银；打毁/一揆/破产/株废止（后）；不是现代市场经济/资本主义/市民社会。

### payments
- **who_pays**: actor.tokugawa.merchants（株/重税/借金/破产）；actor.tokugawa.peasants（商品作物/市场/借金/年贡）
- **who_benefits**: actor.tokugawa.merchants（株/问屋/两替/心学，条件性）；actor.tokugawa.bakufu/daimyo（专売/借金/株/税，条件性）
- **unaccounted**: 小作/水吞/名子/貧農；女性/儿童/被差別；幕末/开国/破产
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 町人/市场/株仲间/两替/心学为17—18世纪后条件；1603入场条件 fact.tokugawa.chonin-market=false，不采用。
- **distortion_directions**: 株/仲间/两替/问屋/借金/专売/株银→幕府/藩/武士/町人/农民/借金/破产/打毁；株废止/重税/幕府/藩干涉/打毁/一揆（后）；开国/列强/明治（后）
- **conditions**: fact.tokugawa.chonin-market
- **if_no_action**: 町人/市场/株/两替/问屋/心学/町人文化不发展：城下町/大坂/江户/武士/藩/村/年贡米/通货/市场/财政/借金/消费/文化受限；幕府/藩/武士/农民/市场/町人（条件性）。
- **reversibility**: 可逆性中等：株仲间/两替/问屋/心学可调整/株废止/开国/明治；町人/市场/货币/信用/株/城下町结构难完全逆转。
- **variants**: 町人/市场/两替/问屋（17—18世纪）；株仲间（后）；心学/町人文化（后）；株废止/开国/明治（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 17—18世纪城下町/大坂/江户
- **outcome**: 町人/两替/问屋/株仲间（后）/心学/町人文化；武士/藩/村/市场/借金；株废止/打毁（后）；不是现代资本主义/市民社会。
- **outcome_class**: A（17—18世纪后条件具备）
- **sources**: 《德川实纪》/町人/心学记录；Totman 1993；Jansen 2000

### cross_context_examples
- **context**: 1603江户开幕
- **outcome**: 条件未满足（chonin-market=false），不作株仲间/两替/心学；1603仅幕府/石高/朱子学。
- **outcome_class**: C（条件不足）
- **sources**: 《德川实纪》；Totman 1993
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tokugawa.chonin
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1680；1868
- **facts**: fact.tokugawa.chonin-market
- **note**: 17—18世纪后；1603入场为未来模板，不在 in_force。
- **sources**（2 项）

### 《德川实纪》/町人/心学/株仲间/两替记录
- **label**: 《德川实纪》/町人/心学/株仲间/两替记录
- **note**: 町人/两替/问屋/株仲间/心学/町人文化；町人/儒者视角。

### Totman 1993; Jansen 2000; Hall 1991
- **label**: Totman 1993; Jansen 2000; Hall 1991
- **note**: 德川町人/市场/两替/株仲间；估算/争议。
- **notes**: W3 模板；1603入场为未来选项（17—18世纪后）；不在 in_force；不写“现代市民/资本主义”。
- **policies**（1 项）

## clause.tokugawa.kokudaka
- **id**: clause.tokugawa.kokudaka
- **clauseId**: clause.tokugawa.kokudaka
- **policyRef**: policy.tokugawa.kokudaka
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1603
- **proposedBy**: actor.tokugawa.bakufu
- **forum**: venue.tokugawa.village
- **executors**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai
- **program_refs**: program.tokugawa.kokudaka
- **evidence_refs**: ev.clause.tokugawa.kokudaka

### execution
- **executor**: actor.tokugawa.daimyo
- **requires**: fact.tokugawa.bakufu-order；fact.tokugawa.kokudaka
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: national_kokudaka
- **op**: set
- **value**: 1800
- **unit**: 万石（约数，庆长年间，试点估算）
- **note**: 全国石高约1,800万石（庆长年间，约数/争议）；太阁检地/大名石高合计；不写精确。

#### distortion
- **if**: fact.tokugawa.famine
- **direction**: 凶作/饥荒/年贡/村请/小作/借金 → 逃散/欠落/一揆/打毁
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **harms**: 年贡/夫役/村请/小作料；凶作/饥荒/逃散/欠落；借金/土地/家/家庭分离

###### magnitude
- **basis**: 条件性失真（fact.tokugawa.famine=false at 1603）；不写具体数值
- **text_concise**: 凶作/饥荒/年贡/村请/小作：农民逃散/欠落/一揆/打毁；村请/年贡/藩/幕府财政受损。
- **text_explicit**: 凶作/饥荒/年贡/夫役/村请/小作/借金使农民/小作/水吞/名子/貧農难以维持；逃散/欠落/一揆/打毁/越诉；村请/年贡/藩/幕府财政/年贡米/市场/消费受损；享保/宽政/天保改革/赈济/村请调整（后）。
- **distribution**: 小作/水吞/名子/貧農/农民/村/藩/幕府承担；名主/村役人/地主/富農/米商/借金得利/受损不同

###### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

#### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 大名/代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **harms**: 年贡/夫役/村请/小作料/借金；年贡/夫役/家庭分离/逃散/一揆；兵农分离/身份/差別

##### magnitude
- **basis**: 石高/年贡/村高/人口无确数；不写固定加成
- **text_concise**: 兵农分离/石高/村请/年贡/夫役：武士/村/名主/本百姓/小作；年贡/村请/小作/差別/逃散并存。
- **text_explicit**: 太阁检地（1580s—1590s）/刀狩（1588）/兵农分离/石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役；武士/村/農民分离；幕府/藩/代官/村役人/名主执行；小作/水吞/名子/貧農承担年贡/夫役/小作/借金；凶作/逃散/一揆/打毁/差別；国家/幕府/藩/武士/名主/地主/富農得利不同。
- **distribution**: 幕府/藩/武士/名主/村役人/地主/富農得利；小作/水吞/名子/貧農/农民/女性/儿童/被差別承担

##### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

#### consequenceOnExecute
- **who_orders**: 将军/幕府/藩
- **who_executes**: 大名/代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **harms**: 年贡/夫役/村请/小作料/借金；年贡/夫役/家庭分离/逃散/一揆；兵农分离/身份/差別

##### magnitude
- **basis**: 石高/年贡/村高/人口无确数；试点估算
- **text_concise**: 兵农分离/石高/村请初见成效：石高/年贡/村请/武士/村/名主/本百姓成立；小作/水吞/名子/貧農承担年贡/夫役/小作/差別。
- **text_explicit**: 石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役/兵农分离/城下町使幕府/藩/武士/村/年贡/军粮/身份秩序成立；全国石高约1,800万石（约数/争议）；小作/水吞/名子/貧農承担年贡/夫役/小作/借金/差別；凶作/逃散/一揆/打毁/村请不公/年贡不足仍存。
- **distribution**: 幕府/藩/武士/名主/村役人/地主/富農得利；小作/水吞/名子/貧農/农民/女性/儿童/被差別承担

##### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農；藩/幕府
- **harms**: 年贡/村请/小作不足；逃散/欠落/一揆/打毁/越诉；村请崩壊/藩/幕府财政/年贡米/市场危机

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 年贡/村请/小作长期不足：追征/村请不公/逃散/一揆/打毁；村请/藩/幕府财政/年贡米/市场受损。
- **text_explicit**: 若年贡/夫役/村请/小作长期不足/不执行，藩/代官/村役人追征/村请不公/处罚；小作/水吞/名子/貧農/农民或逃散/欠落/一揆/打毁/越诉；村请崩壊/石高/年贡/军粮/藩/幕府财政/年贡米/市场/消费受损；享保/宽政/天保改革/赈济/株/开国（后）；幕府/将军/公仪/幕藩/朱子学/石高目标受挫。
- **distribution**: 小作/水吞/名子/貧農/农民/村/藩/幕府

###### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述
- **obligations**（1 项）

## obligation.tokugawa.nengu
- **id**: obligation.tokugawa.nengu
- **instance**: relation.tokugawa.samurai-peasant
- **type**: 年贡—夫役—村请（本百姓/名主/小作）
- **terms**: 年贡（米/麦/杂谷）/夫役/夫食/村请/小作料/借金；本百姓/名主/小作/水吞/名子/村役人；石高/村高/检地；五人组（后）/村方三役/寄合；凶作/逃散/一揆/打毁/越诉为条件性。
- **status**: active
- **addedYear**: 1603
- **executor**: actor.tokugawa.daimyo

### execution
- **executor**: actor.tokugawa.daimyo
- **requires**: fact.tokugawa.kokudaka
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: annual_tribute_rice
- **op**: add
- **value**: 50
- **unit**: 万石（年度年贡，试点估算）
- **note**: 年贡/村请米无确数；年度增量取试点估算，待校准。

#### distortion
- **if**: fact.tokugawa.famine
- **direction**: 凶作/饥荒/年贡/村请/小作/借金→逃散/欠落/一揆/打毁
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **harms**: 年贡/夫役/村请/小作料；凶作/饥荒/逃散/欠落；借金/土地/家/家庭分离

###### magnitude
- **basis**: 条件性失真；不写具体数值
- **text_concise**: 凶作/饥荒/年贡/村请/小作：农民逃散/欠落/一揆/打毁；村请/年贡/藩/幕府财政受损。
- **text_explicit**: 凶作/饥荒/年贡/夫役/村请/小作/借金使小作/水吞/名子/貧農/农民难以维持；逃散/欠落/一揆/打毁/越诉；村请/年贡/藩/幕府财政/年贡米/市场/消费受损；享保/宽政/天保改革/赈济/村请调整（后）。
- **distribution**: 小作/水吞/名子/貧農/农民/村/藩/幕府承担；名主/村役人/地主/富農/米商/借金得利/受损不同

###### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

#### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農
- **harms**: 年贡/夫役/村请/小作料/借金；年贡/夫役/家庭分离/逃散/一揆；差別/身分

##### magnitude
- **basis**: 石高/年贡/村高/人口无确数；不写精确数字
- **text_concise**: 本百姓/名主/小作/水吞/名子按村请/石高承担年贡/夫役/小作；幕府/藩/武士/名主/地主/富農得利；逃散/一揆/差別并存。
- **text_explicit**: 本百姓/名主/小作/水吞/名子/村役人按村请/石高/村高承担年贡（米/麦/杂谷）/夫役/夫食/小作料/借金；五人组（后）/村方三役/寄合；幕府/藩/武士/名主/地主/富農分得年贡/劳役/利息；女性/儿童/老人/被差別/アイヌ/琉球承担/被排除；凶作/逃散/欠落/一揆/打毁/越诉。
- **distribution**: 小作/水吞/名子/貧農/农民承担；幕府/藩/武士/名主/村役人/地主/富農分得；女性/儿童/被差別不计

##### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 将军/幕府/藩
- **who_executes**: 代官/村役人/名主
- **who_bears**: actor.tokugawa.peasants；小作/水吞/名子/貧農；村/藩/幕府
- **harms**: 年贡/村请/小作不足；追征/村请不公/逃散/欠落/一揆/打毁/越诉；村请崩壊/藩/幕府财政/年贡米/市场危机

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 年贡/村请/小作长期不足：追征/村请不公/逃散/一揆/打毁；村请/藩/幕府财政/年贡米/市场受损。
- **text_explicit**: 若年贡/夫役/村请/小作长期拖欠/不执行，藩/代官/村役人追征/村请不公/处罚；小作/水吞/名子/貧農/农民或逃散/欠落/一揆/打毁/越诉；村请崩壊/石高/年贡/军粮/藩/幕府财政/年贡米/市场/消费受损；享保/宽政/天保改革/赈济/株/开国（后）。
- **distribution**: 小作/水吞/名子/貧農/农民/村/藩/幕府

###### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

### consequence
- **note**: 拖欠→追征/村请不公/处罚；条件性，无固定数值。
- **evidence_refs**: ev.obligation.tokugawa.nengu
- **outcomes**（2 项）

## outcome.tokugawa.nengu-burden
- **id**: outcome.tokugawa.nengu-burden
- **who_orders**（1 项）

### 将军/幕府/藩/代官
- **name**: 将军/幕府/藩/代官
- **who_executes**（2 项）

### 村役人/名主/村请
- **name**: 村役人/名主/村请

### 地主/富農/借金/米商（条件性）
- **name**: 地主/富農/借金/米商（条件性）
- **who_bears**（4 项）

### 本百姓/名主
- **name**: 本百姓/名主

### 小作/水吞/名子/貧農
- **name**: 小作/水吞/名子/貧農

### 女性/儿童/老人
- **name**: 女性/儿童/老人

### 被差別/アイヌ/琉球（役负/差別，条件性）
- **name**: 被差別/アイヌ/琉球（役负/差別，条件性）
- **harms**: 年贡（米/麦/杂谷）/夫役/夫食/村请/小作料；借金/债务/土地/家/家庭分离；凶作/饥荒/逃散/欠落/一揆/打毁/越诉；差別/身分/役负

### magnitude
- **basis**: 《德川实纪》/村方文书/名主记录载石高/村高/年贡/村请/小作/夫役；石高/人口/年贡/小作数无确数；本包不写精确数字；试点估算。
- **note**: 不写具体年贡率/人口/伤亡；不把村请当“平等共同体”。
- **distribution**: 小作/水吞/名子/貧農/农民承担年贡/夫役/村请/小作/借金；幕府/藩/武士/名主/村役人/地主/富農得利；女性/儿童/老人/被差別/アイヌ/琉球承担/被排除。
- **text_concise**: 村请/石高/年贡落在本百姓/名主/小作/水吞/名子身上；凶作/借金/村请不公时逃散/一揆/打毁/差別。
- **text_explicit**: 石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡（米/麦/杂谷）/夫役/夫食/小作料/借金；本百姓/名主/小作/水吞/名子承担年贡/夫役/村请/小作/借金；幕府/藩/武士/名主/村役人/地主/富農分得年贡/劳役/利息；凶作/饥荒/借金/村请不公→逃散/欠落/一揆/打毁/越诉；女性/儿童/老人/被差別/アイヌ/琉球承担/被排除。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### 《德川实纪》/村方文书/名主记录
- **label**: 《德川实纪》/村方文书/名主记录
- **note**: 石高/村高/年贡/村请/小作/夫役；幕府/藩/村役人视角。

### Smith 1959; Totman 1993; Hall 1991
- **label**: Smith 1959; Totman 1993; Hall 1991
- **note**: 村落/名主/本百姓/小作/年贡/农业；估算/争议。
- **contestation**（1 项）

### contestation
- **note**: 石高/村高/人口/年贡/小作/水吞/名子数/地区差异大；农民/小作/女性/儿童自述少；本包用估算并标争议。

### memory
- **note**: 村方文书/《德川实纪》多经村役人/藩/武士；小作/水吞/名子/貧農/女性/儿童/被差別/アイヌ/琉球自述少；逃散/一揆/打毁/越诉有记录。

### accounting
- **counted**: 村/名主/本百姓/小作；石高/村高/年贡
- **uncounted**: 女性/儿童/老人；被差別/アイヌ/琉球；逃散/欠落者；小作/水吞/名子的自述

## outcome.tokugawa.samurai-stipend
- **id**: outcome.tokugawa.samurai-stipend
- **who_orders**（1 项）

### 将军/幕府/大名/藩
- **name**: 将军/幕府/大名/藩
- **who_executes**（2 项）

### 幕府/藩/家老/藩士/旗本/御家人
- **name**: 幕府/藩/家老/藩士/旗本/御家人

### 町人/两替/借金/札差（后）
- **name**: 町人/两替/借金/札差（后）
- **who_bears**（4 项）

### 旗本/御家人/藩士/家臣
- **name**: 旗本/御家人/藩士/家臣

### 下級武士/浪人/足軽/中間
- **name**: 下級武士/浪人/足軽/中間

### 武士家族/女性/儿童
- **name**: 武士家族/女性/儿童

### 农民/町人（年贡/借金/市场，条件性）
- **name**: 农民/町人（年贡/借金/市场，条件性）
- **harms**: 家禄/俸禄米/知行/屋敷；主从/名分/家格/格式/军役/普请/参勤（后）；减封/改易/绝嗣/浪人/贫困/借金/兼业（后）；战争/动乱/维新/废藩（后）

### magnitude
- **basis**: 《德川实纪》/《武家诸法度》载家禄/俸禄米/知行/军役/普请/参勤；武士数/家禄/俸禄/贫困/浪人无确数；本包不写精确数字；试点估算。
- **note**: 不写具体数字/不把武士浪漫化/本质化。
- **distribution**: 旗本/御家人/藩士/家臣承担主从/军役/普请/参勤/减封/贫困/借金；幕府/藩/上級武士/町人/两替得利/不同；农民/町人承担年贡/借金/市场。
- **text_concise**: 家禄/俸禄米/主从/军役：旗本/御家人/藩士/家臣服从主从/家格/军役/参勤；下級武士/浪人/贫困/借金/减封/改易。
- **text_explicit**: 旗本/御家人/藩士/家臣以家禄/俸禄米/知行/屋敷/主从/名分/家格/格式/军役/普请/参勤（后）服务将军/大名/藩；改易/转封/减封/绝嗣/浪人（后）；借金/贫困/兼业/下級武士/足軽/中間/武士家族/女性/儿童承担；幕府/藩/上級武士/町人/两替得利/不同；农民/町人承担年贡/借金/市场。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### 《德川实纪》/《武家诸法度》；Ikegami 1995
- **label**: 《德川实纪》/《武家诸法度》；Ikegami 1995
- **note**: 武士/主从/家禄/名分/军役/格式；武士/幕府视角。

### Totman 1993; Hall 1991; Jansen 2000
- **label**: Totman 1993; Hall 1991; Jansen 2000
- **note**: 德川武士/家禄/贫困/浪人/社会；估算/争议。
- **contestation**（1 项）

### contestation
- **note**: 武士数/家禄/俸禄/贫困/浪人/主从/评价有争议；本包不写具体数字/不本质化。

### memory
- **note**: 《德川实纪》/武士记录多记幕府/大名/武士；下級武士/浪人/足軽/中間/女性/儿童/农民/町人自述少。

### accounting
- **counted**: 旗本/御家人/藩士/家臣；家禄/俸禄米/知行；军役/普请/参勤
- **uncounted**: 下級武士/浪人/足軽/中間；武士家族/女性/儿童；农民/町人/被差別；借金/贫困/自述
- **facts**（11 项）

## fact.tokugawa.bakufu-order
- **id**: fact.tokugawa.bakufu-order
- **region_id**: OZ-02
- **domain**: 政/军
- **aspect**: 合
- **statement**: 1603年德川家康任征夷大将军、江户幕府；1605秀忠；1615大坂之阵/丰臣灭/武家诸法度/禁中并公家诸法度/寺社诸法度；1635参勤；1630s锁国；18c町人/国学/兰学；1853开国；1868明治。
- **evidence**: 《德川实纪》/《武家诸法度》；Totman/Jansen；1603/1615/1635细节有争议。
- **carrier**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai
- **constraint**: 丰臣/大坂/未服/外样/朝廷/寺社/浪人；改易/转封/参勤/武家诸法度/锁国为后续；不是“已稳固太平”。

### trend
- **direction**: improving
- **evidence**: 1603开幕/1615大坂/武家诸法度/1635参勤/1630s锁国；18c町人/国学/兰学；1853开国/1868明治。
- **valid_from**: 1603
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/《武家诸法度》；Totman 1993; Jansen 2000
- **label**: 《德川实纪》/《武家诸法度》；Totman 1993; Jansen 2000
- **note**: 幕府/幕藩/武家诸法度/参勤；幕府/武士视角。

## fact.tokugawa.kokudaka
- **id**: fact.tokugawa.kokudaka
- **region_id**: OZ-02
- **domain**: 农/税
- **aspect**: 地
- **statement**: 太阁检地（1580s—1590s）/刀狩（1588）/石高/村高/名主/本百姓/小作/水吞/名子/村请/年贡/夫役/兵农分离/城下町；全国石高约1,800万石（庆长年间，约数/争议）；凶作/逃散/一揆/打毁/越诉（条件性）。
- **evidence**: 《德川实纪》/村方文书；Smith/Totman/Hall；石高/人口/年贡/数字有争议。
- **carrier**: actor.tokugawa.peasants；村/名主/村役人/本百姓/小作/水吞/名子；藩/代官/幕府/武士
- **constraint**: 石高/村高/年贡/村请/夫役/小作/借金；凶作/饥荒/逃散/一揆/打毁/差別；名主/村役人/地主/富農/借金；不是“农奴制/平等村”。

### trend
- **direction**: stable
- **evidence**: 1603石高/村请/年贡/兵农分离；17—18c村方三役/五人组/小作/商品作物/町人/市场；享保/宽政/天保改革/天明/天保饥荒（后）。
- **valid_from**: 1603
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/村方文书；Smith 1959; Totman 1993; Hall 1991
- **label**: 《德川实纪》/村方文书；Smith 1959; Totman 1993; Hall 1991
- **note**: 石高/村高/年贡/村请/小作/农业；估算/争议。

## fact.tokugawa.neoconfucian
- **id**: fact.tokugawa.neoconfucian
- **region_id**: OZ-02
- **domain**: 文/学
- **aspect**: 知
- **statement**: 16世纪末—17c藤原惺窝/林罗山等朱子学；名分/主从/礼法/忠孝/家格/格式/藩校/寺子屋/文武；17—18c古学/国学/阳明学/兰学/町人心学；不是“自古武士道/神国/单一朱子学”。
- **evidence**: 林罗山文集/《德川实纪》/《武家诸法度》；Ooms/Hall/Totman；分期/评价有争议。
- **carrier**: 儒者/林罗山/藤原惺窝/藩校；actor.tokugawa.samurai；actor.tokugawa.bakufu；町人/农民/寺子屋（后）
- **constraint**: 朱子学/名分/主从/礼法/藩校/寺子屋；古学/国学/阳明学/兰学/町人心学/开国（后）；不是现代意识形态/宗教/自古武士道。

### trend
- **direction**: improving
- **evidence**: 1603朱子学/名分/主从/礼法；17c藩校/寺子屋；17—18c古学/国学/阳明学/兰学/町人心学；幕末/明治。
- **valid_from**: 1603
- **valid_to**: 1868
- **sources**（1 项）

### 林罗山文集/《德川实纪》/《武家诸法度》；Ooms 1985; Hall 1991
- **label**: 林罗山文集/《德川实纪》/《武家诸法度》；Ooms 1985; Hall 1991
- **note**: 朱子学/名分/主从/礼法/藩校；评价争议。

## fact.tokugawa.daimyo-control
- **id**: fact.tokugawa.daimyo-control
- **region_id**: OZ-02
- **domain**: 政
- **aspect**: 安
- **statement**: 武家诸法度（1615）/参勤交代（1635）/改易/转封/减封/绝嗣/浪人/禁中并公家诸法度/寺社诸法度（1615）；1603入场未发生（条件性）；后幕藩/大名/旗本/御家人/幕末。
- **evidence**: 《德川实纪》/《武家诸法度》；Totman/Jansen；时间/评价有争议。
- **carrier**: actor.tokugawa.bakufu；actor.tokugawa.daimyo；actor.tokugawa.samurai
- **constraint**: 武家诸法度/参勤/改易/转封/减封/绝嗣/浪人/朝廷/寺社；大名/藩/武士/农民/财政/借金；幕末/倒幕（后）。

### trend
- **direction**: improving
- **evidence**: 1615武家诸法度/大坂；1635参勤；17—18c改易/转封/参勤；幕末/倒幕/废藩（后）。
- **valid_from**: 1615
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》；Totman 1993; Jansen 2000
- **label**: 《德川实纪》/《武家诸法度》/《禁中并公家诸法度》；Totman 1993; Jansen 2000
- **note**: 武家诸法度/参勤/改易/转封/朝廷/寺社；评价争议。

## fact.tokugawa.seclusion
- **id**: fact.tokugawa.seclusion
- **region_id**: OZ-02
- **domain**: 外
- **aspect**: 安
- **statement**: 禁教（1610s—1630s）/锁国（1633—39）/寺请/宗门改/寺社奉行/长崎/荷兰/中国/朝鲜/琉球/アイヌ/対馬/薩摩；岛原（1637—38）；1603入场未发生（条件性）；不是“完全封闭/停滞”。
- **evidence**: 《德川实纪》；Totman/Jansen；禁教/锁国/寺请/岛原评价有争议。
- **carrier**: actor.tokugawa.bakufu；actor.tokugawa.temples；长崎/荷兰/中国/朝鲜/琉球/アイヌ
- **constraint**: 禁教/锁国/寺请/宗门改/长崎/荷兰/中国/朝鲜/琉球/アイヌ/对马/萨摩；天主教徒/农民/浪人/女性/儿童迫害/抵抗；有限交流；开国（后）。

### trend
- **direction**: stable
- **evidence**: 1610s禁教/1630s锁国/寺请/宗门改/岛原（1637—38）；18c兰学/长崎；1853开国（后）。
- **valid_from**: 1614
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/《寺社诸法度》；Totman 1993; Jansen 2000
- **label**: 《德川实纪》/《寺社诸法度》；Totman 1993; Jansen 2000
- **note**: 禁教/锁国/寺请/宗门改/岛原/长崎；评价争议。

## fact.tokugawa.chonin-market
- **id**: fact.tokugawa.chonin-market
- **region_id**: OZ-02
- **domain**: 商
- **aspect**: 合
- **statement**: 17—18世纪城下町/大坂/江户/町人/两替/问屋/株仲间（后）/心学（石田梅岩）/町人文化（浮世绘/歌舞伎/出版）；1603入场未发生（条件性）；借金/破产/株废止（后）；不是现代市民/资本主义。
- **evidence**: 《德川实纪》/町人/心学/株仲间研究；Totman/Jansen/Hall；规模/时间有争议。
- **carrier**: actor.tokugawa.merchants；町人/两替/问屋/株仲间/心学；武士/藩/村/幕府
- **constraint**: 町人/两替/问屋/株仲间/心学/町人文化；借金/破产/株废止/打毁/一揆/幕府/藩干涉；武士/藩/村/农民/女性/被差別。

### trend
- **direction**: improving
- **evidence**: 17—18c町人/两替/问屋/株仲间/心学/町人文化；天保改革株废止（1841后）/开国/明治（后）。
- **valid_from**: 1680
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/町人/心学/株仲间/两替研究；Totman 1993; Jansen 2000; Hall 1991
- **label**: 《德川实纪》/町人/心学/株仲间/两替研究；Totman 1993; Jansen 2000; Hall 1991
- **note**: 町人/市场/两替/株仲间/心学；估算/争议。

## fact.tokugawa.kokugaku
- **id**: fact.tokugawa.kokugaku
- **region_id**: OZ-02
- **domain**: 文/学
- **aspect**: 知
- **statement**: 18世纪国学（本居宣长等）/《古事记》《万叶集》/古道/大和心/物哀/神道/神祇；批评儒学/汉意/佛教（部分）；后神道/国体/近代国家神道（后）；1603入场未发生（条件性）；不是现代民族主义/自古神国。
- **evidence**: 《古事记》/《万叶集》/本居宣长《古事记传》/《直毘灵》；Totman/Jansen；评价有争议。
- **carrier**: 国学者/本居宣长/神职/町人/武士（后）；神社/神道/出版/私塾（后）
- **constraint**: 国学/古道/神道/神祇/物哀/大和心；儒学/汉意/佛教/被差別/アイヌ/琉球/女性（批评/排除）；近代国家神道/国体（后）；不是现代民族主义。

### trend
- **direction**: improving
- **evidence**: 18c国学/本居宣长/古道/神道；19c国体/神道/近代国家神道（后）；评价争议。
- **valid_from**: 1750
- **valid_to**: 1868
- **sources**（1 项）

### 《古事记》/《万叶集》/本居宣长《古事记传》/《直毘灵》；Totman 1993; Jansen 2000
- **label**: 《古事记》/《万叶集》/本居宣长《古事记传》/《直毘灵》；Totman 1993; Jansen 2000
- **note**: 国学/古道/神道/物哀/大和心；评价争议。

## fact.tokugawa.lanxue
- **id**: fact.tokugawa.lanxue
- **region_id**: OZ-02
- **domain**: 文/学
- **aspect**: 知
- **statement**: 18世纪兰学/长崎/荷兰商馆/荷兰语/医学（杉田玄白《解体新书》1774）/天文/地理/测量/炮术/造船/穷理/实验；后幕末/开国/明治（后）；1603入场未发生（条件性）；不是现代科学/启蒙/西方化。
- **evidence**: 杉田玄白《解体新书》/《兰学事始》；长崎/荷兰商馆记录；Totman/Jansen；时间/影响有争议。
- **carrier**: 杉田玄白/前野良泽/兰学者/长崎/荷兰商馆；医家/武士/藩/幕府（后）
- **constraint**: 兰学/医学/天文/地理/测量/炮术/造船/长崎/荷兰/锁国/有限交流；幕府/藩思想统制/异学之禁（条件性）；开国/明治（后）；不是现代科学/启蒙。

### trend
- **direction**: improving
- **evidence**: 1774《解体新书》/兰学/医学/天文/地理/测量；18—19c兰学塾/藩/幕府/医学馆/蕃书调所（后）；开国/明治（后）。
- **valid_from**: 1774
- **valid_to**: 1868
- **sources**（1 项）

### 杉田玄白《解体新书》/《兰学事始》；Totman 1993; Jansen 2000; Hall 1991
- **label**: 杉田玄白《解体新书》/《兰学事始》；Totman 1993; Jansen 2000; Hall 1991
- **note**: 兰学/医学/天文/地理/测量/长崎；评价争议。

## fact.tokugawa.opening
- **id**: fact.tokugawa.opening
- **region_id**: OZ-02
- **domain**: 外
- **aspect**: 安
- **statement**: 1853黑船/1854神奈川条约/1858安政条约/开国/幕末/尊王攘夷/大政奉还（1867）/1868明治/1869版籍奉还/1871废藩置县/1873地税/征兵/殖产兴业；1603入场未发生（条件性）；不是“开国=进步/必然现代化”。
- **evidence**: 《德川实纪》；Jansen 2000；Totman 1993；评价有争议。
- **carrier**: 幕府/幕末/维新/明治/列强/武士/农民/町人/国学/兰学
- **constraint**: 开国/条约/列强/幕末/尊王攘夷/倒幕/维新/废藩/地税/征兵/殖产兴业；农民/武士/町人/被差別/アイヌ/琉球/朝鮮/女性；不是“开国=进步/明治=奇迹”。

### trend
- **direction**: worsening
- **evidence**: 1853黑船/1858安政条约/开国/幕末/1868明治；评价争议。
- **valid_from**: 1853
- **valid_to**: 1868
- **sources**（1 项）

### Jansen 2000; Totman 1993；《德川实纪》
- **label**: Jansen 2000; Totman 1993；《德川实纪》
- **note**: 幕末/开国/明治；评价争议。

## fact.tokugawa.famine
- **id**: fact.tokugawa.famine
- **region_id**: OZ-02
- **domain**: 农
- **aspect**: 安
- **statement**: 凶作/饥荒/年贡/村请/小作/借金/逃散/欠落/一揆/打毁是年贡—村请—农民关系的条件性风险；天明/天保饥荒（后）；1603入场未必然/程度因地区/时期而异。
- **evidence**: 《德川实纪》/村方文书；Totman/Jansen；条件性/地区差异。
- **carrier**: 农民/小作/水吞/名子/貧農；藩/代官/村役人/名主/地主/米商
- **constraint**: 凶作/饥荒/年贡/村请/小作/借金/逃散/一揆/打毁规模/程度地区/时期差异大；本包以条件性（初始 false）表示，不写1603必然已严重。

### trend
- **direction**: stable
- **evidence**: 1603初始false；随凶作/年贡/村请/小作/借金/改革/天明/天保饥荒（后）可恶化。
- **valid_from**: 1603
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》/村方文书；Totman 1993; Jansen 2000
- **label**: 《德川实纪》/村方文书；Totman 1993; Jansen 2000
- **note**: 凶作/饥荒/年贡/村请/逃散/一揆；条件性/地区差异。

## fact.tokugawa.samurai-hardship
- **id**: fact.tokugawa.samurai-hardship
- **region_id**: OZ-02
- **domain**: 社
- **aspect**: 人
- **statement**: 下級武士/浪人/足軽/中間/贫困/借金/兼业/减封/改易/绝嗣是武士—家禄—主从关系的条件性风险（17—19世纪）；1603入场未必然/程度因地区/时期而异；不是“武士道=忠诚/荣誉”单线。
- **evidence**: 《德川实纪》；Ikegami/Totman/Jansen；条件性/地区差异。
- **carrier**: 旗本/御家人/藩士/家臣/浪人/下級武士；幕府/藩/上級武士/町人/两替
- **constraint**: 改易/转封/减封/绝嗣/浪人/借金/贫困/兼业规模/程度地区/时期差异大；本包以条件性（初始 false）表示。

### trend
- **direction**: stable
- **evidence**: 1603初始false；随改易/转封/减封/绝嗣/借金/贫困/享保/宽政/天保改革/幕末可恶化。
- **valid_from**: 1603
- **valid_to**: 1868
- **sources**（1 项）

### 《德川实纪》；Ikegami 1995; Totman 1993; Jansen 2000
- **label**: 《德川实纪》；Ikegami 1995; Totman 1993; Jansen 2000
- **note**: 武士/家禄/贫困/浪人/借金；条件性/地区差异。
- **registers**（2 项）

## registers
- **region**: OZ-02
- **register**: national_kokudaka
- **value**: 1800
- **unit**: 万石（约数，庆长年间，试点估算）
- **year**: 1603
- **basis**: 全国石高约1,800万石（庆长年间，约数/争议；太阁检地/大名石高合计）；待校准。
- **note**: 试点估算；不代表精确田亩/年贡/人口。

## registers
- **region**: OZ-02
- **register**: annual_tribute_rice
- **value**: 0
- **unit**: 万石（年度年贡，试点估算）
- **year**: 1603
- **basis**: 年贡/村请/小作/夫役无确数；初始0，规则执行/结算后按试点估算增加，待校准。
- **note**: 规则用领域量；不显示为排名/分数。
- **flows**（1 项）

## flow.tokugawa.nengu
- **id**: flow.tokugawa.nengu
- **region**: OZ-02
- **register**: annual_tribute_rice
- **op**: add
- **value**: 8
- **unit**: 万石（年度年贡，试点估算）
- **requires**: fact.tokugawa.kokudaka
- **startYear**: 1603
- **endYear**: 1868
- **note**: 以石高/村请/年贡/小作为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《德川实纪》/村方文书；Smith 1959
