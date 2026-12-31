# 朝鲜王朝 · seat.northeast-asia.joseon

- 编号：seat.northeast-asia.joseon
- 入局年：1392
- 起始年：1392；主盘终年 1900
- 该席全部可入局年（号表）：1392（本文件为其中 1392 年）
- 来源条数：10
- 原文字数（汉字，含全部字段）：约 28,666
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.northeast-asia.joseon
- **dossier_ref**: dossier.northeast-asia.joseon
- **area_era_ref**: OZ-02-B3
- **start_year**: 1392
- **entry_year**: 1392
- **entry_period**: E6

## arena
- **forums**（3 项）

### venue.joseon.court
- **id**: venue.joseon.court
- **name**: 王宫/朝议（国王—议政府—六曹—台谏）
- **note**: 国王/议政府/六曹/台谏/经筵；功臣/士林/外戚/勋旧在不同时期影响不同。

### venue.joseon.county-office
- **id**: venue.joseon.county-office
- **name**: 守令/乡厅（地方官府—乡吏）
- **note**: 田税/贡物/徭役/听讼的基层执行；守令与乡吏/豪强/寺院互相依赖又冲突。

### venue.joseon.exam-hall
- **id**: venue.joseon.exam-hall
- **name**: 国子监/成均馆—科举场/乡校
- **note**: 1398年后国子监改称成均馆；科举与儒学教养、士林网络。
- **vetoes**（2 项）

### vetoes
- **who**: 国王/勋旧/台谏/士林
- **note**: 王权与士林/勋旧互相制衡；士祸/党争显示“谏诤/清议”与王权的冲突。

### vetoes
- **who**: 守令/乡吏/豪强/寺院
- **note**: 田税/贡物/徭役依赖地方执行；隐占/漏税/抗拒可拖延或走样。
- **ruling_coalition**（5 项）

## 李成桂与开国功臣/王权
- **name**: 李成桂与开国功臣/王权
- **role**: 国王—功臣—军队；1392年即位，1393年受明赐国号“朝鲜”

## 开国士大夫/性理学者
- **name**: 开国士大夫/性理学者
- **role**: 程朱学/礼制/科举/田制改革；文治与官僚化

## 勋旧/外戚/武臣
- **name**: 勋旧/外戚/武臣
- **role**: 开国功臣、王室姻亲与军权；与士林竞争/合作

## 守令—乡吏
- **name**: 守令—乡吏
- **role**: 田税/贡物/徭役/听讼的地方执行

## 良人小农/佃农与奴婢/贱民
- **name**: 良人小农/佃农与奴婢/贱民
- **role**: 生产、税役与人身劳役的承担者
- **initial_goal_cluster_refs**: goal.joseon.order
- **initial_current_refs**: current.joseon.neoconfucian-order；current.joseon.land-reform；current.joseon.sadae-ming
- **in_force_policies**: clause.joseon.gyotian
- **actor_refs**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials；actor.joseon.peasants；actor.joseon.slaves；actor.joseon.gentry-temples；actor.joseon.merchants

## entry_card
- **who_rules**: 李成桂（1392年即位）与开国功臣/士大夫联盟；以科田法/性理学/科举—礼制/事大明朝重组国家。
- **promise**: 革高丽末豪强兼并/寺刹田庄/权臣之弊；以科田/均赋安良人小农，以性理之学/礼制/科举整饬士风，以事大明朝获得册封/安全。
- **who_waits_for_failure**: 高丽旧贵族/勋旧武臣/寺院；被夺田的豪强/乡吏；因田税/徭役/奴婢制度受损的良人小农与奴婢/贱民；女真/倭寇/日本等外部压力。
- **debts**: 开国功臣/勋旧的科田/官职/特权回报；事大明朝的朝贡/使节/册封义务；对良人小农“安民/均赋”的承诺；对支持开国的士大夫/乡吏的田制/身份安排
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.joseon.land-reform
- **note**: 1391年科田法/田制改革初行；豪强/寺院隐占、量田/收租执行与功臣受田之间存在张力，田税基础不稳。

### bottlenecks
- **fact**: fact.joseon.slave-system
- **note**: 奴婢/良贱/贱籍制度广存；国家/主家争夺奴婢身役/贡，奴婢逃亡/隐匿；良人小农与奴婢承担不同负担。

### bottlenecks
- **fact**: fact.joseon.ming-tribute
- **note**: 1392年新朝须向明朝请封/请国号（1393年赐“朝鲜”）；事大/朝贡/使行贸易与女真/日本/倭寇并存，外交不是单一选择。
- **undercurrents**: 性理学—斥佛扬儒；田制改革—科田法；事大—慕华；佛教/巫俗与民间信仰的延续；士林/勋旧/王权的张力
- **paths**: 以科田法/户曹—守令—乡吏重建田税/贡物；以科举/成均馆/乡校养士，以礼制/乡约整饬社会；事大明朝：请封/朝贡/使行/吸收明制；北拓/备倭：女真/倭寇/对马/日本关系；后期壬辰/丙子与实学/斥邪
- **regions**: OZ-02；SR-02-01
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1392
- **end_year**: 1897
- **label**: 朝鲜王朝（1392—1897）
- **note**: W2 入场为1392年开国；dossier 跨至1897年大韩帝国前，后续士祸/党争/壬辰/丙子/实学/斥邪为条件性发展；具体人物细节留 W3。

## visibility
- **default**: court
- **note**: 国王/朝议与士林清议；地方以守令/乡吏/乡约传达；奴婢/贱民/农民多经主家/官府/士大夫记录，自述稀少。
- **composite_note**: 真实政体、人物、制度为主：李成桂1392年即位、科田法（1391）、性理学/科举/礼制、事大明朝均有据。入场卡的“承诺/瓶颈/潜流”为据史料重建的处境复合，不是当事人原话；两班/奴婢/人口/田结数多为估算/争议并已标注。
- **evidence**（4 项）

## ev.joseon.1392
- **id**: ev.joseon.1392
- **statement**: 1392年李成桂废高丽恭让王、即位；1393年明太祖赐国号“朝鲜”；1394年迁都汉阳；1391年科田法/田制改革已行。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》（太祖实录）；Lee Ki-baik, A New History of Korea；John Duncan, The Origins of the Choson Dynasty
- **date**: 1392
- **place**: 开京/汉阳（朝鲜半岛）
- **uncertain**: 1392年即位日期/明册封时间（1401年明册封太宗）与科田法细节有差异；本包不写精确日期/人物细节。

## ev.joseon.confucian
- **id**: ev.joseon.confucian
- **statement**: 高丽末—朝鲜初性理学（程朱学）经安珦/白颐正/李穑/郑梦周/郑道传等传入/阐发；1392年后成为官学/科举/礼制基础；郑道传《佛氏杂辨》（1398）斥佛。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》；Deuchler, The Confucian Transformation of Korea
- **uncertain**: 性理学“官学化”的程度/时间、斥佛政策与王室/民间信仰的延续有差异。

## ev.joseon.slave
- **id**: ev.joseon.slave
- **statement**: 高丽—朝鲜奴婢/良贱/贱籍制度广存：私奴/官奴/驿吏等；国家/主家争夺身役/贡；奴婢逃亡/隐匿；15—16世纪奴婢辨正/从母从父法变化。
- **evidence_status**: attested
- **source_refs**: 《高丽史》《朝鲜王朝实录》《经国大典》；Palais, Confucian Statecraft and Korean Institutions
- **uncertain**: 奴婢数量/比例/地区差异大；无确数；本包不写具体人数。

## ev.joseon.composite
- **id**: ev.joseon.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据史料重建的复合处境；非李成桂/士大夫原话。
- **evidence_status**: composite
- **source_refs**: 《朝鲜王朝实录》；Deuchler 1992；Duncan 2000
- **disputes**（3 项）

## dispute.joseon.yangban
- **id**: dispute.joseon.yangban
- **question**: 两班作为封闭身份集团何时形成？
- **positions**: 1392年尚是“新进士大夫/官僚—勋旧”而非成熟两班；15—16世纪经科举/乡约/宗族/礼制固化；具体时间/程度有争议。
- **note**: 本包把1392年写成“士大夫/勋旧/武臣”而非成熟两班。

## dispute.joseon.slave
- **id**: dispute.joseon.slave
- **question**: 奴婢/贱民规模与性质？
- **positions**: 奴婢数量/比例/地区差异大；有世袭/人身占有/身役/贡等不同形态；无确数；本包不写具体数。
- **note**: relation.joseon.slave 写具体形态与条件，不写“奴隶社会”。

## dispute.joseon.neoconfucian
- **id**: dispute.joseon.neoconfucian
- **question**: 性理学/斥佛/礼制是否“儒家专制/静态”？
- **positions**: 性理学在朝鲜有士林/党争/实学/阳明学/斥邪等内部张力；王室/民间信仰延续；不能写成静态/中国复制品。
- **note**: 本包写内部冲突/条件性。

## composite_mark
- **type**: mixed
- **reason**: 真实政体/人物/制度为主；入场处境（承诺/瓶颈/潜流）与部分行动者边界为据史料重建的复合处境，不是原话。
- **attested_part**: 1392年李成桂即位、科田法、性理学/科举/礼制、事大明朝、奴婢/良贱、士祸/壬辰/丙子/实学/斥邪。
- **composite_part**: 入场卡；两班/奴婢/人口/田结数的估算与“复合处境”表述。
- **source_confidence**: high
- **notes**: W2 试点（v8-writer-eastasia）。规则读取：policies（在行 clause.joseon.gyotian）→ clauses；policyTemplates→policy；goalClusters 用 W0 单 claim 顶层；obligation→relation.joseon.land-tax。

## 档案与史料说明（dossier）

- **id**: dossier.northeast-asia.joseon

## names
- **endonym**: 朝鲜（朝鲜王朝；1392年李成桂开国，1393年明赐国号“朝鲜”；1897年改号大韩帝国）
- **exonyms**: Joseon；Chosŏn；朝鲜王朝；李氏朝鲜（后世/日本用语）；Korea（西方旧称，源自高丽；1392后国号为朝鲜）
- **period**: 1392—1897（朝鲜王朝）；1897—1910大韩帝国；1910—1945日本殖民（W3+扩展）

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物为主；入场处境、部分行动者边界与“两班/奴婢/小农”概括为据证复合；不虚构统治者。
- **attested_part**: 李成桂开国、科田法、性理学/科举/礼制、事大明朝、士祸/党争、壬辰/丙子、实学/斥邪、奴婢/良贱制。
- **composite_part**: 入场卡的承诺/瓶颈/潜流；人口/奴婢/田结数估算；部分基层/女性/奴婢表述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《朝鲜王朝实录》《高丽史》《经国大典》《朱子家礼》《佛氏杂辨》及现代研究（Lee Ki-baik、Deuchler、Palais、Duncan、Seth、Cumings）；入场处境复合由这些史料重建；数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体人物细节（如开国功臣/士祸受害者名单），以集体行动者/职务/群体为主；奴婢/贱民/女性/农民以制度、史料推断与承担者方式写入，不浪漫化/不猎奇。
- **region_refs**: OZ-02；SR-02-01
- **production_facts**: fact.joseon.agri；fact.joseon.new-dynasty；fact.joseon.confucian-literate；fact.joseon.land-reform；fact.joseon.slave-system；fact.joseon.ming-tribute；fact.joseon.gentry-evasion；fact.joseon.faction-strife；fact.joseon.japanese-invasion；fact.joseon.manchu-invasion；fact.joseon.learning-reforms；fact.joseon.late-foreign-pressure
- **relation_instances**: relation.joseon.land-tax；relation.joseon.slave；relation.joseon.gentry；relation.joseon.ming-tribute
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual；tradition.joseon.kingly-virtue；tradition.joseon.buddhist-popular
- **actor_refs**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials；actor.joseon.peasants；actor.joseon.slaves；actor.joseon.gentry-temples；actor.joseon.merchants
- **institution_refs**: institution.joseon.exam；institution.joseon.landoffice；institution.joseon.slave-registry；institution.joseon.hyangyak
- **internal_differences**（5 项）

## internal_differences
- **cleavage**: 士林/士大夫 vs 勋旧/外戚/武臣/王权
- **note**: 1392年开国依赖功臣/武臣；士大夫以性理学/科举/礼制/台谏扩张，15—16世纪士祸/党争显示冲突；王权在功臣/士林/外戚间摇摆。
- **evidence**: 《朝鲜王朝实录》；士祸（1498/1504/1519）；dossier sources。

## internal_differences
- **cleavage**: 良人小农/佃农 vs 奴婢/贱民（私奴/官奴/驿吏等）
- **note**: 良人承担田税/贡物/徭役/军役；奴婢/贱民承担人身劳役/身役/贡，可被买卖/世袭/追捕；阶级/身份区分而不是现代“阶级”。
- **evidence**: 《经国大典》/《高丽史》/实录；Palais。

## internal_differences
- **cleavage**: 中央/守令 vs 乡吏/豪强/寺院
- **note**: 国家依赖乡吏收税/征役，但乡吏/豪强/寺院隐占田/漏籍/免役/包征；科田法/量田/奴婢辨正触及地方利益，执行走样。
- **evidence**: 《朝鲜王朝实录》；科田法/田税；地方社会研究。

## internal_differences
- **cleavage**: 性理学/斥佛 vs 佛教/巫俗/民间信仰
- **note**: 国家/士林以程朱学/礼制为正统，斥佛/抑寺刹；王室/民间/女性仍延续佛教/巫俗/山神/祈愿；不是全社会的“世俗化”。
- **evidence**: 郑道传《佛氏杂辨》；王室/寺院/民间记载；Deuchler。

## internal_differences
- **cleavage**: 事大/慕华 vs 自主/北拓/备倭
- **note**: 对明朝册封/朝贡/明制学习是主导框架，但不是唯一；女真/倭寇/日本/琉球/对马/北方边疆与使行贸易/军事并存。
- **evidence**: 《朝鲜王朝实录》；《惩毖录》等。
- **conflicts**（5 项）

## conflict.joseon.founding
- **id**: conflict.joseon.founding
- **when**: 1392—1400
- **between**: 李成桂/开国功臣 vs 高丽旧王族/勋旧/王子
- **issue**: 开国/王位继承：1392年即位；1398/1400年两次王子之乱；1398年郑道传等被杀；1400年李芳远夺位。
- **outcome**: 王权/功臣/宗室重组；士大夫/科举/礼制继续；开国“功臣/士林”并非团结。
- **evidence_status**: attested
- **note**: 《朝鲜王朝实录》太祖/定宗/太宗实录。

## conflict.joseon.sahwa
- **id**: conflict.joseon.sahwa
- **when**: 1498/1504/1519
- **between**: 士林（性理学者/台谏） vs 王权/勋旧/外戚
- **issue**: 士祸：戊午/甲子/己卯；清议/士林 vs 王权/勋旧；赵光祖等被杀/流放。
- **outcome**: 士林受挫但继续扩张；党争（东人/西人）16世纪后加深；不是“儒家专制”单线。
- **evidence_status**: attested
- **note**: 《朝鲜王朝实录》；士祸评价有争议。

## conflict.joseon.imjin
- **id**: conflict.joseon.imjin
- **when**: 1592—1598
- **between**: 朝鲜 vs 日本（丰臣秀吉）；明援朝；民众义兵
- **issue**: 壬辰倭乱：日本入侵，汉城/平壤/南方占领；义兵/明军/水军（李舜臣等）抵抗；人口/田地/文化损失。
- **outcome**: 朝鲜/明/日本消耗；战后大同法/财政/军队/社会调整；记忆/仇恨/东北亚秩序变化。
- **evidence_status**: attested
- **note**: 《朝鲜王朝实录》《惩毖录》《乱中日记》；日军暴行/朝鲜义兵/明军作用有争议。

## conflict.joseon.jeongmyo
- **id**: conflict.joseon.jeongmyo
- **when**: 1636—1637
- **between**: 朝鲜 vs 后金/清（皇太极）
- **issue**: 丙子胡乱：清要求更张/质子/朝贡；朝鲜战败，仁祖出降；亲明 vs 事清之争。
- **outcome**: 朝鲜成为清属国/朝贡；内部“小中华/北伐”意识；实学/经世/对清交流的条件。
- **evidence_status**: attested
- **note**: 《朝鲜王朝实录》；丙子记录；评价争议。

## conflict.joseon.slave-resistance
- **id**: conflict.joseon.slave-resistance
- **when**: 15—19世纪（持续）
- **between**: 奴婢/贱民 vs 主家/国家/地方
- **issue**: 世袭奴婢/身役/贡/买卖/追捕；逃亡/隐匿/赎身/认亲/奴婢辨正/教民/民乱。
- **outcome**: 制度延续但也经辨正/逃亡/改革（如1801辛酉迫害/1894甲午改革废奴婢/科举）而变化；不是无抵抗。
- **evidence_status**: debated
- **note**: 实录/奴婢辨正/地方记载；奴婢/贱民自述稀少，多为逃亡/诉讼/官府记录。
- **external_links**（7 项）

## 明/清朝—朝鲜半岛
- **ref**: OZ-01
- **name**: 明/清朝—朝鲜半岛
- **note**: 册封/朝贡/使行贸易/明制/程朱学/汉字；壬辰明援朝；丙子后事清；不是单一“朝贡体系”。

## 儒教—汉字圈—科举
- **ref**: NET-10
- **name**: 儒教—汉字圈—科举
- **note**: 性理学/科举/礼制/汉字/册封/留学；朝鲜的本土化（性理学/实学/斥邪）。

## 佛教网络
- **ref**: NET-07
- **name**: 佛教网络
- **note**: 高丽—朝鲜佛教/大藏经/寺院；朝鲜斥佛但王室/民间/日本交流延续。

## 女真/满洲/北方
- **ref**: OZ-03
- **name**: 女真/满洲/北方
- **note**: 女真（建州/野人/海西）/朝鲜北拓/四郡六镇（15世纪）；丙子胡乱；北方边疆/移民。

## 日本/琉球/对马
- **ref**: OZ-02
- **name**: 日本/琉球/对马
- **note**: 倭寇/日朝贸易/通信使/对马/壬辰倭乱；日本/琉球中介。

## 印度洋—地中海航运圈（经明/马尼拉/中国海）
- **ref**: NET-01
- **name**: 印度洋—地中海航运圈（经明/马尼拉/中国海）
- **note**: 朝鲜使行/对明贸易/白银/书籍；后期经中国/日本间接接触西学。

## 东南亚（经明/日本/海路）
- **ref**: OZ-05
- **name**: 东南亚（经明/日本/海路）
- **note**: 间接的香料/贸易/外交；非本席主线（W3 补）。
- **succession_graph**（5 项）

## succession_graph
- **from**: 高丽
- **to**: 朝鲜
- **year**: 1392
- **type**: 开国/易姓
- **note**: 1392年李成桂废恭让王、即位；1393年明赐国号“朝鲜”；1394年迁都汉阳。
- **condition**: 武臣/改革派/士大夫支持；高丽末田制/寺院/权臣危机；明册封/国号。

## succession_graph
- **from**: 太祖
- **to**: 定宗/太宗
- **year**: 1400
- **type**: 王子之乱/夺位
- **note**: 1398年第一次王子之乱；1400年第二次王子之乱，李芳远（太宗）夺位；1401年明册封太宗。
- **condition**: 宗室/功臣/武臣相争；王权重组。

## succession_graph
- **from**: 世宗/成宗
- **to**: 制度巩固
- **year**: 1485
- **type**: 法典/官制
- **note**: 训民正音（1443/1446）；经国大典（1485）颁布；集贤殿/乡校/成均馆；士林扩张。
- **condition**: 文治/科举/士大夫；不是“儒家静态”。

## succession_graph
- **from**: 朝鲜王朝
- **to**: 大韩帝国
- **year**: 1897
- **type**: 改号/甲午改革后
- **note**: 1894甲午改革废科举/奴婢/两班特权等（措施/程度有争议）；1897年高宗称帝、改号大韩帝国。
- **condition**: 甲午战争/列强/开化派/东学/民众；1910年日韩合并（W3+）。

## succession_graph
- **from**: 朝鲜王朝
- **to**: 日本殖民统治
- **year**: 1910
- **type**: 合并/殖民
- **note**: 1910年日韩合并；朝鲜王朝/大韩帝国灭亡；1919三一运动/独立运动；1945解放/1948分治（W3+扩展）。
- **condition**: 日本帝国主义/列强/朝鲜抵抗；本包主盘至1900，属20世纪扩展。
- **seat_refs**: seat.northeast-asia.joseon
- **currents_by_era**（5 项）

## currents_by_era
- **era**: B3（1392起）
- **current_ref**: current.joseon.neoconfucian-order
- **note**: 性理学—斥佛扬儒：1392年开国即具条件；后经士祸/党争/书院/乡约/礼学深化；16—17世纪还出现阳明学/实学。

## currents_by_era
- **era**: B3（1392起）
- **current_ref**: current.joseon.land-reform
- **note**: 田制改革—科田法：1391—1392年；后经量田/职田/大同法/税制调整；豪强/寺院隐占是条件性阻力。

## currents_by_era
- **era**: B3（1392起）
- **current_ref**: current.joseon.sadae-ming
- **note**: 事大—慕华：1392年请封/朝贡；1393国号“朝鲜”；清后“小中华/北伐”意识；不是唯一对外框架。

## currents_by_era
- **era**: B4（1700前后）
- **current_ref**: current.joseon.silhak
- **note**: 实学—经世致用：18世纪；条件 fact.joseon.learning-reforms=false（1392入场不生成）；经世/利用厚生/北学/对清交流；不是现代“资本主义/现代化”。

## currents_by_era
- **era**: B5（1860前后）
- **current_ref**: current.joseon.wijeong-cheoksa
- **note**: 卫正斥邪—斥洋倭：19世纪；条件 fact.joseon.late-foreign-pressure=false（1392入场不生成）；士林/乡绅/民众反天主教/西势/日本；不是现代“民族主义”。
- **sources**（10 项）

## 《朝鲜王朝实录》（太祖—纯宗；15世纪起编纂，后经多次重修/编印）
- **label**: 《朝鲜王朝实录》（太祖—纯宗；15世纪起编纂，后经多次重修/编印）
- **type**: primary
- **note**: 朝鲜王朝编年实录；国王/官僚/士林视角；对奴婢/农民/女性/被处死者多经官府记录。；成书/年代待考；W11 书目补全

## 《经国大典》（1485年颁布；朝鲜王朝法典）
- **label**: 《经国大典》（1485年颁布；朝鲜王朝法典）
- **type**: primary
- **note**: 官制/田制/户制/奴婢/科举/兵制等；反映15世纪后期制度，不是1392年已全部在行。；成书/年代待考；W11 书目补全

## 《高丽史》（朝鲜初期编纂）
- **label**: 《高丽史》（朝鲜初期编纂）
- **type**: primary
- **note**: 高丽制度/奴婢/田制/佛教；朝鲜士大夫编纂立场。；成书/年代待考；W11 书目补全

## 郑道传《佛氏杂辨》（1398）
- **label**: 郑道传《佛氏杂辨》（1398）
- **type**: primary
- **note**: 斥佛扬儒的性理学论证；士大夫视角；不代王室/民间信仰。；成书/年代待考；W11 书目补全

## Lee Ki-baik, A New History of Korea (Harvard University Press, 1984)
- **label**: Lee Ki-baik, A New History of Korea (Harvard University Press, 1984)
- **type**: secondary
- **note**: 朝鲜半岛通史；朝鲜王朝制度/社会/

## Martina Deuchler, The Confucian Transformation of Korea: A Study of Society and Ideology (Harvard University Press, 1992)
- **label**: Martina Deuchler, The Confucian Transformation of Korea: A Study of Society and Ideology (Harvard University Press, 1992)
- **type**: secondary
- **note**: 性理学/礼制/宗族/两班社会；朝鲜不是中国复制品。

## James B. Palais, Confucian Statecraft and Korean Institutions: Yu Hyongwon and the Late Choson Dynasty (University of Washington Press, 1996)
- **label**: James B. Palais, Confucian Statecraft and Korean Institutions: Yu Hyongwon and the Late Choson Dynasty (University of Washington Press, 1996)
- **type**: secondary
- **note**: 朝鲜制度/田制/奴婢/财政/实学改革论。

## John Duncan, The Origins of the Choson Dynasty (University of Washington Press, 2000)
- **label**: John Duncan, The Origins of the Choson Dynasty (University of Washington Press, 2000)
- **type**: secondary
- **note**: 高丽末—朝鲜初士大夫/政治经济/开国。

## Michael J. Seth, A History of Korea: From Antiquity to the Present (Rowman & Littlefield, 2010)
- **label**: Michael J. Seth, A History of Korea: From Antiquity to the Present (Rowman & Littlefield, 2010)
- **type**: secondary
- **note**: 朝鲜半岛通史；社会/文化/近代。

## Bruce Cumings, Korea's Place in the Sun: A Modern History (W. W. Norton, 1997/2005)
- **label**: Bruce Cumings, Korea's Place in the Sun: A Modern History (W. W. Norton, 1997/2005)
- **type**: secondary
- **note**: 朝鲜王朝末—开港—大韩帝国—殖民；近代转型。
- **evidence**（4 项）

## ev.joseon.dossier.1392
- **id**: ev.joseon.dossier.1392
- **statement**: 1392年李成桂开国；1391年科田法/田制改革；1393年明赐国号“朝鲜”；1394年迁都汉阳；性理学/科举/礼制/事大明朝为新朝制度基础。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《高丽史》；Lee Ki-baik 1984；Duncan 2000
- **uncertain**: 开国细节/明册封时间/科田法细节有差异；本包不写精确日期/人物细节。

## ev.joseon.dossier.social
- **id**: ev.joseon.dossier.social
- **statement**: 良人—奴婢/贱民/贱籍；田税/贡物/徭役/军役；乡吏/豪强/寺院隐占；士大夫/科举/礼制/乡约/宗族；性别/家庭/被排除者。
- **evidence_status**: attested
- **source_refs**: 《经国大典》；《高丽史》；Deuchler 1992；Palais 1996
- **uncertain**: 奴婢/人口/田结数无确数；基层/女性/奴婢自述少；本包用估算/推断并标争议。

## ev.joseon.dossier.later
- **id**: ev.joseon.dossier.later
- **statement**: 士祸（1498/1504/1519）、党争、壬辰倭乱（1592—1598）、丙子胡乱（1636—1637）、实学（18世纪）、天主教（1784）/辛酉迫害（1801）、卫正斥邪（19世纪）、甲午改革（1894）/大韩帝国（1897）。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《惩毖录》；实学著作；Cumings 1997
- **uncertain**: 士祸/壬辰/丙子/甲午改革评价有争议；本包2039? no — 本包只写条件性发展。

## ev.joseon.dossier.composite
- **id**: ev.joseon.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据史料的分析概括；部分基层数字/女性/奴婢表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: 《朝鲜王朝实录》；Deuchler 1992；Palais 1996
- **disputes**（4 项）

## dispute.joseon.dossier.yangban
- **id**: dispute.joseon.dossier.yangban
- **question**: 两班/士大夫身份何时固化？
- **positions**: 1392年为开国功臣/士大夫/勋旧；15—16世纪经科举/乡约/宗族/礼制固化；具体时间/程度有争议。
- **note**: 本包不把1392年写成成熟两班社会。

## dispute.joseon.dossier.slave
- **id**: dispute.joseon.dossier.slave
- **question**: 奴婢/贱民规模与性质？
- **positions**: 奴婢数量/比例/形态（私奴/官奴/驿吏/世袭/身役）地区差异大；无确数；不能写成“奴隶社会”阶段。
- **note**: 本包用具体关系与制度，不写五阶段/数量断言。

## dispute.joseon.dossier.neoconfucian
- **id**: dispute.joseon.dossier.neoconfucian
- **question**: 性理学是否“儒家专制/静态/中国复制品”？
- **positions**: 士林/党争/士祸/实学/阳明学/斥邪显示内部张力；王室/民间佛教/巫俗延续；朝鲜本土化。
- **note**: 本包写内部差异/冲突，不写静态。

## dispute.joseon.dossier.imjin
- **id**: dispute.joseon.dossier.imjin
- **question**: 壬辰/丙子/近代改革的评价？
- **positions**: 壬辰：日本侵略/朝鲜义兵/明援朝/民众苦难；丙子：事清/北伐/实学；甲午改革：改革/日本压力/两班/奴婢/科举废除；评价争议。
- **note**: 本包并列条件与承担者，不写单一“进步/保守”判词。
- **source_confidence**: high
- **recorded_by**（4 项）

## recorded_by
- **who**: 《朝鲜王朝实录》编纂官（15世纪起）
- **perspective**: 朝鲜国王/官僚/士大夫视角；经多次编纂/重修；对士祸/党争/奴婢/农民有立场。

## recorded_by
- **who**: 朝鲜士大夫文集/礼学/实学著作
- **perspective**: 士林/性理学/实学视角；多关注制度/礼/经世；民间/女性/奴婢自述少。

## recorded_by
- **who**: 明朝/清朝使臣与日本/琉球记录
- **perspective**: 外部观察；对朝鲜/战争/朝贡有不同利益/立场。

## recorded_by
- **who**: 现代研究者（Lee Ki-baik、Deuchler、Palais、Duncan、Seth、Cumings 等）
- **perspective**: 多语史料/社会科学/区域史；对两班/奴婢/性理学/近代转型有争论。
- **silences**（3 项）

## silences
- **who**: 奴婢/贱民/官奴/驿吏/私奴
- **what**: 身役/贡/买卖/世袭/逃亡/家庭分离的亲历与抵抗
- **why**: 多只经主家/官府/士大夫记录；奴婢/贱民自述极少；逃亡/诉讼记录偏官府视角。
- **evidence_status**: inferred
- **recorded_by**: 《朝鲜王朝实录》；《经国大典》；主家/官府文书
- **perspective**: 主家/国家/士大夫史官
- **note**: 本包以 relation/outcome/actor 保留其承担与逃避/抵抗，不写成单纯受害者或“无历史”。

## silences
- **who**: 良人小农/佃农/女性/儿童
- **what**: 田税/贡物/徭役/军役/生育/家内劳动的日常与负担
- **why**: 实录/文集多记国家/士林/事件；农民/女性少自述；统计多为估算。
- **evidence_status**: inferred
- **recorded_by**: 《朝鲜王朝实录》；地方官/士大夫
- **perspective**: 国家/士大夫/男性记录者
- **note**: 以制度/估算/推断补足，标注估算/争议。

## silences
- **who**: 被士祸处死/流放的士人及其家属；被斥佛/抑刹影响的僧侣/信众
- **what**: 政治清算/宗教压制/家庭连带
- **why**: 士祸记录经胜者/官修实录；僧侣/信众/家属多无自述。
- **evidence_status**: debated
- **recorded_by**: 《朝鲜王朝实录》；士林文集
- **perspective**: 官修史书/士林内部（不同派别）
- **note**: 本包在冲突/敏感提示中保留，不细写名单/细节。
- **silences_note**: 沉默源于史料结构与记录者立场，非“无历史”；本包用制度/推断/承担者方式补足。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“必然儒家化/必然科举社会”：1392年仍是开国功臣/武臣/士大夫/旧制度混合；科田法/科举/礼制的扩展取决于王权/士林/地方利益与冲突。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“必然党争/壬辰/丙子/近代化”：这些是条件性历史发展，不是1392年已注定；若继承/外交/财政/军事条件不同，可能不同。
- **status**: counterfactual
- **must_not_collapse**: 不能把朝鲜写成“中国复制品”或“儒家专制/静态社会”：士林/勋旧/王权/党争/士祸/实学/斥邪/民众运动显示内部张力与变化。；不能把两班/良人/奴婢/贱民写成现代“阶级”或固定不变的“种姓”；身份/制度在15—19世纪变化/冲突。；不能把性理学/斥佛写成全社会一致；王室/民间佛教/巫俗/地方信仰延续；女性/被排除者有其位置（史料有限）。；不能把奴婢/贱民只写成受害者：有逃亡/隐匿/认亲/诉讼/赎身/抵抗；也不能浪漫化。；不能把事大/朝贡写成唯一对外框架：女真/日本/倭寇/琉球/对马/明清/近代列强并存。；不能把壬辰/丙子/甲午改革写成单一“进步/保守”或民族本质；须写多方条件/承担者/争议。
- **key_debates**（4 项）

## key_debates
- **debate**: 两班/士大夫身份的形成
- **positions**: 1392年功臣/士大夫/勋旧；15—16世纪固化；科举/乡约/宗族/礼制作用有争议。

## key_debates
- **debate**: 奴婢/贱民规模与制度
- **positions**: 数量/比例/地区差异；世袭/身役/贡/买卖/辨正；无确数。

## key_debates
- **debate**: 性理学/士祸/党争
- **positions**: 士林/王权/勋旧冲突；士祸评价；实学/阳明学/斥邪的内部多样。

## key_debates
- **debate**: 壬辰/丙子/近代转型
- **positions**: 日本侵略/朝鲜抵抗/明援朝/民众苦难；事清/北伐；甲午改革/日本压力/两班/奴婢/科举废除；评价争议。
- **sensitivity_notes**: 奴婢/贱民的人身占有、买卖、世袭、体罚、家庭分离：史料有载，本包保留承担者/两档叙述，不猎奇/不浪漫化；不把“奴婢”泛化为所有强制劳动。；士祸/党争/政治清算/处死/流放及家属连带：保留但不写名单/细节；不把士林浪漫化。；壬辰倭乱/丙子胡乱中的屠杀/掳掠/性暴力/饥荒：以承担者/两档叙述保留，不细写暴行；避免“日本/满清=天生残暴”的国家/民族本质化。；女性/儿童/农民/奴婢/贱民的自我表述少；本包标明沉默/视角。；避免“儒家=专制/落后/压抑”“朝鲜=小中华复制品/停滞”等刻板。
- **avoid_list**: “朝鲜=中国复制品/小中华没有自主”或“儒家专制/停滞”本质化；“两班/良人/奴婢=现代阶级/种姓”的倒推；“性理学统一全社会/斥佛彻底成功”的单一叙事；“事大/朝贡=唯一对外关系/朝鲜无自主外交”；“壬辰/丙子=文明冲突/民族优劣”“甲午改革=日本恩赐/朝鲜顽固”；把现代“民族主义/自由主义/现代化/资本主义”倒投到1392—1897的朝鲜
- **notes**: W2 席位档案；真实为主、复合标注；人物细节与史实核验留 W3/W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.joseon.new-dynasty**: 是
- **fact.joseon.confucian-literate**: 是
- **fact.joseon.land-reform**: 是
- **fact.joseon.slave-system**: 是
- **fact.joseon.ming-tribute**: 是
- **fact.joseon.agri**: 是
- **fact.joseon.gentry-evasion**: 否
- **fact.joseon.faction-strife**: 否
- **fact.joseon.japanese-invasion**: 否
- **fact.joseon.manchu-invasion**: 否
- **fact.joseon.learning-reforms**: 否
- **fact.joseon.late-foreign-pressure**: 否
- **actors**（7 项）

## actor.joseon.crown
- **id**: actor.joseon.crown
- **name**: 李成桂/国王—开国功臣集团
- **archetype**: ruling_coalition

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.land-tax；relation.joseon.ming-tribute
- **identity**: 国王—开国功臣/宗室/武臣
- **org**: 王宫/议政府—六曹—台谏
- **resources**: 王权/军权/功臣盟友；科田/国有土地；科举/官职/册封；与明朝的朝贡/册封关系；汉字/儒学/礼制

### organization
- **type**: 王权—功臣—官僚联盟
- **reach**: 朝鲜半岛；1392年后向明朝请封/朝贡
- **note**: 非现代集权国家；受功臣/士林/外戚/台谏/地方制约。
- **channels**（4 项）

### 朝议/经筵
- **name**: 朝议/经筵

### 使臣/朝贡
- **name**: 使臣/朝贡

### 科举/官职任命
- **name**: 科举/官职任命

### 军役/田税
- **name**: 军役/田税
- **exit_options**: 王子之乱/被废/被弑（1398/1400等）；王权被勋旧/外戚/士林制约
- **venues**: venue.joseon.court；venue.joseon.county-office
- **demands**: 功臣/宗室/军队的支持；田税/贡物/徭役/军役；事大明朝/请封/国号；科举/礼制/性理学
- **red_lines**: 挑战王位/王室正统；与明朝/女真/日本私通/背盟；功臣/宗室被夺权
- **posture**: 开国—文治—事大；王权在功臣/士林/外戚间摇摆
- **alliances**: actor.joseon.literati（性理学者/士大夫）；actor.joseon.local-officials；actor.joseon.merchants（使行贸易）
- **rivals**: 勋旧/外戚/武臣；士林/台谏（清议）；高丽旧王族/寺院；女真/日本/倭寇
- **evidence**（1 项）

### ev.actor.joseon.crown
- **id**: ev.actor.joseon.crown
- **statement**: 1392年李成桂即位/开国；1393年明赐国号“朝鲜”；1394年迁都汉阳；1398/1400王子之乱；国王通过议政府/六曹/台谏/科举/田税统治。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；Lee Ki-baik 1984；Duncan 2000

## actor.joseon.literati
- **id**: actor.joseon.literati
- **name**: 开国士大夫/性理学者（士林）
- **archetype**: ruling_coalition；idea_knowledge_actor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.land-tax
- **identity**: 科举/成均馆/乡校出身的士大夫；性理学/礼制/经世
- **org**: 成均馆/乡校/书院（16世纪后）/士林
- **resources**: 程朱学经典/礼制/科举知识；科举/官职/台谏/经筵；书院/乡校/乡约/宗族网络；土地/科田/俸禄；清议/名声

### organization
- **type**: 士大夫/士林网络（科举—书院—宗族）
- **reach**: 中央—地方；16世纪后书院/乡约扩张
- **note**: 非现代政党/知识阶层；有派别/党争/士祸。
- **channels**（4 项）

### 科举/成均馆/乡校
- **name**: 科举/成均馆/乡校

### 经筵/台谏/上疏
- **name**: 经筵/台谏/上疏

### 书院讲学/礼学/乡约
- **name**: 书院讲学/礼学/乡约

### 文集/史书编纂
- **name**: 文集/史书编纂
- **exit_options**: 士祸/流放/处死/贬官；隐退/书院讲学；转向实学/阳明学/斥邪
- **venues**: venue.joseon.court；venue.joseon.exam-hall
- **demands**: 以程朱学/礼制/科举整饬国家/社会；斥佛/抑寺刹/正风俗；田制/奴婢/良贱/乡约改革；王权/勋旧尊重清议/台谏
- **red_lines**: 佛寺/巫俗干政/奢侈；权臣/外戚/宦官专权；科举/礼制/士林受辱；对明朝失礼/背弃性理正统
- **posture**: 文治/清议—与王权/勋旧竞争/合作；16世纪后党争
- **alliances**: actor.joseon.crown（科举/礼制/性理学）；actor.joseon.local-officials（守令/乡校）；actor.joseon.peasants（乡约/安民话语）
- **rivals**: 勋旧/外戚/武臣；寺院/佛教/巫俗（斥佛）；士林内部派别（党争）；实学/阳明学/异端（部分）
- **evidence**（1 项）

### ev.actor.joseon.literati
- **id**: ev.actor.joseon.literati
- **statement**: 高丽末—朝鲜初性理学者/开国士大夫（郑道传等）以程朱学/礼制/科举/田制改革开国；郑道传《佛氏杂辨》（1398）斥佛；16世纪书院/乡约/党争/士祸。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》；Deuchler 1992；Duncan 2000
- **uncertain**: 士林/性理学“官学化”的程度/时间、派别/士祸细节有争议；本包不写名单。

## actor.joseon.local-officials
- **id**: actor.joseon.local-officials
- **name**: 守令—乡吏—地方官府
- **archetype**: intermediary_executor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.land-tax；relation.joseon.gentry
- **identity**: 守令/乡吏/里正等地方执行者
- **org**: 地方官府—乡厅—村落
- **resources**: 田税/贡物/徭役/军役征收/户籍/量田；地方知识/文书；乡吏/里正/村落网络；司法/听讼/治安

### organization
- **type**: 地方官僚—乡吏
- **reach**: 郡县—村落；受中央/士林/地方豪强制约
- **note**: 国家依赖乡吏，但乡吏/豪强/寺院可能隐占/包征/转嫁。
- **channels**（3 项）

### 田税/贡物/徭役
- **name**: 田税/贡物/徭役

### 户籍/量田/听讼
- **name**: 户籍/量田/听讼

### 乡厅/村落
- **name**: 乡厅/村落
- **exit_options**: 被罢/被治罪；与豪强/寺院合流；升迁/科举
- **venues**: venue.joseon.county-office
- **demands**: 完成田税/贡物/徭役/军役；维持地方秩序/听讼；乡吏/豪强/寺院的利益/惯例
- **red_lines**: 田税/贡物失额/被追赔；隐占/漏籍被查出；被士林/台谏弹劾
- **posture**: 国家代理—地方利益掮客；双重性
- **alliances**: actor.joseon.crown；actor.joseon.gentry-temples（地方合作/侵蚀）
- **rivals**: actor.joseon.gentry-temples（隐占/抗拒）；士林/台谏（清议/弹劾）；农民/奴婢（拖欠/逃亡）
- **evidence**（1 项）

### ev.actor.joseon.local-officials
- **id**: ev.actor.joseon.local-officials
- **statement**: 守令/乡吏负责田税/贡物/徭役/户籍/听讼；乡吏/豪强/寺院隐占/包征/转嫁见实录/地方记载；具体地区差异大。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《经国大典》；Palais 1996
- **uncertain**: 乡吏/豪强在不同时期/地区的权力差异大；本包以条件性表述。

## actor.joseon.peasants
- **id**: actor.joseon.peasants
- **name**: 良人小农/佃农
- **archetype**: producer

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.land-tax
- **identity**: 良人（良民）小农/佃农/军役户
- **org**: 村落/里/邻保/家庭
- **resources**: 田/佃耕/劳力；稻/麦/豆/棉/麻/家畜；村落/亲属/乡约网络；户籍/良人身份；粗通文书/口传

### organization
- **type**: 小农家庭—村落/里
- **reach**: 郡县—村落；受守令/乡吏/地主/高利贷制约
- **note**: 不是统一“农民阶级”；有良人/佃农/奴婢/流民差异。
- **channels**（4 项）

### 守令/乡吏/里正
- **name**: 守令/乡吏/里正

### 地主/佃租
- **name**: 地主/佃租

### 乡约/村落/宗族
- **name**: 乡约/村落/宗族

### 上言/请愿/逃亡
- **name**: 上言/请愿/逃亡
- **exit_options**: 逃亡/流移/隐匿；沦为佃农/奴婢/贱民；军功/科举（极少数）
- **venues**: venue.joseon.county-office（间接：经乡吏/里正）
- **demands**: 田土/佃耕/水源；轻田税/贡物/徭役；免于被豪强/乡吏/高利贷侵渔；治安/免于战乱
- **red_lines**: 夺田/加赋/苛役；豪强/寺院隐占/转嫁；高利贷/债务抵田；战争/徭役导致家庭分离
- **posture**: 承担—有限协商/拖欠/逃亡/请愿
- **alliances**: actor.joseon.literati（乡约/安民话语，条件性）；村落/亲属（互助）
- **rivals**: actor.joseon.local-officials（征收）；actor.joseon.gentry-temples（隐占/高利贷）；奴婢/贱民 vs 良人身份界限
- **evidence**（1 项）

### ev.actor.joseon.peasants
- **id**: ev.actor.joseon.peasants
- **statement**: 良人小农承担田税/贡物/徭役/军役；佃农交租；实录/地方记载有逃户/流民/隐占/高利贷；农民自述稀少。
- **evidence_status**: inferred
- **source_refs**: 《朝鲜王朝实录》；《经国大典》；Palais 1996
- **uncertain**: 农民/女性自述少；田税/人口数字无确数；本包用估算/推断。

## actor.joseon.slaves
- **id**: actor.joseon.slaves
- **name**: 奴婢/贱民（私奴/官奴/驿吏等）
- **archetype**: subordinated_excluded

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.slave
- **identity**: 私奴/官奴/驿吏/贱籍
- **org**: 主家/官署/贱籍
- **resources**: 劳力/身役/技能；家庭/亲属（受主家/制度限制）；逃亡/隐匿/赎身/诉讼的空间；少量市场/手工艺（部分）

### organization
- **type**: 主家/官署—贱籍
- **reach**: 全半岛；数量/比例无确数
- **note**: 奴婢/贱民非单一群体：私奴/官奴/驿吏/娼妓/僧侣? 等；本包写主要形态。
- **channels**（3 项）

### 主家/官署
- **name**: 主家/官署

### 奴婢案/贱籍
- **name**: 奴婢案/贱籍

### 诉讼/上言/逃亡/隐匿
- **name**: 诉讼/上言/逃亡/隐匿
- **exit_options**: 逃亡/隐匿；赎身/免贱/奴婢辨正；婚姻/认亲改变身份（受限）；反抗/逃亡/诉讼
- **venues**: venue.joseon.county-office（诉讼/追捕）
- **demands**: 免贱/免役/赎身；家庭/婚姻/子女身份；不被买卖/虐待/分离；土地/财产/继承（有限）
- **red_lines**: 被买卖/夺子/分离；世袭贱籍/无休止身役；逃亡被追捕/处罚；主家/官府的暴力
- **posture**: 服从—逃避/协商/抵抗
- **alliances**: 其他奴婢/贱民/家庭（互助）
- **rivals**: 主家；国家/官府/奴婢辨正；良人/身份界限
- **evidence**（1 项）

### ev.actor.joseon.slaves
- **id**: ev.actor.joseon.slaves
- **statement**: 高丽—朝鲜奴婢/贱民广存：私奴/官奴/驿吏等；世袭/身役/贡/买卖/追捕；15—16世纪奴婢辨正/从母从父法变化；1801辛酉迫害/1894甲午改革废奴婢（措施/程度有争议）。
- **evidence_status**: attested
- **source_refs**: 《高丽史》《朝鲜王朝实录》《经国大典》；Palais 1996
- **uncertain**: 数量/比例/地区差异大；奴婢/贱民自述稀少；本包不写具体人数。
- **notes**: 以制度/关系/抵抗写入，不猎奇/不浪漫化；不把奴婢泛化为所有强制劳动。

## actor.joseon.gentry-temples
- **id**: actor.joseon.gentry-temples
- **name**: 乡绅/豪强/寺院（地方田产—隐占/免役）
- **archetype**: intermediary_executor；producer

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.gentry；relation.joseon.slave
- **identity**: 地方豪强/乡吏/寺院/有功社—田产/免役/隐占
- **org**: 乡厅/寺院/宗族/地方
- **resources**: 田产/隐占田；寺院田/免役/信众；乡吏/里正/宗族网络；高利贷/商业/手工业；地方知识/文书

### organization
- **type**: 地方豪强/寺院—田产
- **reach**: 郡县—乡村；受国家/士林/守令压制/合作
- **note**: 非统一集团；寺院/豪强/乡吏利益不同，常被士林/国家视为隐占/漏税/异端。
- **channels**（4 项）

### 寺院/田庄
- **name**: 寺院/田庄

### 乡吏/里正/宗族
- **name**: 乡吏/里正/宗族

### 乡厅/地方官
- **name**: 乡厅/地方官

### 高利贷/市场
- **name**: 高利贷/市场
- **exit_options**: 被量田/科田/夺田/抑刹；与守令/乡吏合流；隐占/漏籍/逃税
- **venues**: venue.joseon.county-office
- **demands**: 保留田产/寺院/免役；隐占/漏籍空间；地方影响力/宗族/信众；反对科田/量田/奴婢辨正/抑佛
- **red_lines**: 夺田/毁寺/抑刹；被课重税/追赔；奴婢辨正/寺刹奴婢被夺
- **posture**: 地方势力—国家合作/侵蚀/抵抗
- **alliances**: actor.joseon.local-officials（合流/包征，条件性）
- **rivals**: actor.joseon.crown；actor.joseon.literati（斥佛/抑刹/科田/清议）；actor.joseon.peasants（隐占/高利贷冲突）
- **evidence**（1 项）

### ev.actor.joseon.gentry-temples
- **id**: ev.actor.joseon.gentry-temples
- **statement**: 豪强/乡吏/寺院田庄/隐占/免役/漏税见高丽末—朝鲜初实录/田制改革论；科田法/量田/斥佛/抑刹触及寺院/豪强；具体地区/时期差异大。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《高丽史》；郑道传《佛氏杂辨》；Palais 1996
- **uncertain**: 寺院/豪强的规模/权力差异大；本包不写具体数量。

## actor.joseon.merchants
- **id**: actor.joseon.merchants
- **name**: 市廛商人/使行贸易商/浦口商
- **archetype**: intermediary_executor

### position
- **region**: OZ-02
- **relation_instance_refs**: relation.joseon.ming-tribute；relation.joseon.land-tax
- **identity**: 市廛/行商/使行贸易/浦口/对马贸易
- **org**: 市廛/商团/使行/浦口
- **resources**: 布/丝/人参/药材/书/银/货；市廛/使行/船/浦口；与官府/使臣/寺院的联系；商业/信贷/信息

### organization
- **type**: 商人/使行贸易—市廛网络
- **reach**: 汉阳—义州/浦口—明朝/对马/日本；非现代公司
- **note**: 受国家/使行/海禁/朝贡贸易限制；私贸/走私存在。
- **channels**（4 项）

### 市廛/店铺
- **name**: 市廛/店铺

### 使行/朝贡
- **name**: 使行/朝贡

### 浦口/海船/对马
- **name**: 浦口/海船/对马

### 高利贷/商业信用
- **name**: 高利贷/商业信用
- **exit_options**: 改业/隐匿/走私；依附官府/使臣；被禁/破产
- **venues**: venue.joseon.court（使行/朝贡，间接）；venue.joseon.county-office（市/浦口，间接）
- **demands**: 市场/贸易安全；使行/朝贡/私贸空间；银/布/人参/书等利润；货币/信用/度量衡
- **red_lines**: 海禁/禁贸/重税/没收；使行贸易被禁/竞争/盘剥；战乱/倭寇/丙子
- **posture**: 求利—依附官府/使行，条件性走私
- **alliances**: actor.joseon.crown（使行/朝贡）；actor.joseon.local-officials
- **rivals**: 海禁/重税/官府盘剥；日本/倭寇/对马/明朝商人（竞争/合作）
- **evidence**（1 项）

### ev.actor.joseon.merchants
- **id**: ev.actor.joseon.merchants
- **statement**: 朝鲜市廛/使行贸易/对明/对马/日本贸易；国家限制/朝贡贸易/私贸/走私并存；具体规模/路线差异大。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《经国大典》；Seth 2010
- **uncertain**: 商业规模/私贸/白银流通无确数；本包不写具体数值。
- **relations**（4 项）

## relation.joseon.land-tax
- **id**: relation.joseon.land-tax
- **region_id**: OZ-02
- **sector**: 农业/田税—徭役
- **type**: 良人小农—田税/贡物/徭役（租佃并存）

### fields
- **possession_control**: 田土名义上国家/私有/科田/寺院/豪强占有并存；小农有少量田/佃耕；国家以量田/科田/收租介入。
- **labor_coercion_consent**: 良人小农承担田税/贡物/徭役/军役；佃农向地主交租；国家/乡吏强制与村落/亲属协商/逃亡并存。
- **surplus_extraction**: 田税（租）/贡物（土产）/徭役/军役；地主—佃农租；高利贷/债务；国家/乡吏/豪强/寺院分配。
- **exchange_credit_redistribution**: 市场/集市/布/米/银/盐/鱼/海产；国家再分配（俸禄/军粮/赈济/王室/寺院）；高利贷。
- **membership_exit**: 良人可逃亡/流移/隐户；佃农/奴婢化；科举/军功上升（少数）；脱离受户籍/村落/亲属约束。
- **legitimation_opposition**: 性理学“仁政/安民”/国王“为民”话语；反对来自逃户/拖欠/请愿/民乱/士林批评。
- **terms**: 田税（租）/贡物/徭役/军役；佃租（地主—佃农）；科田/国有地/寺院田；户籍/量田/收租；高利贷/债务

### predominance
- **status**: 主导（良人小农—田税关系）；奴婢/贱民/寺院/豪强关系并存
- **basis**: 朝鲜王朝以良人小农/田税/徭役为财政/军事基础；《经国大典》/实录。

### coexistence
- **with**: relation.joseon.slave / relation.joseon.gentry / relation.joseon.ming-tribute
- **mode**: 并存/互嵌
- **reversal_paths**: 豪强/寺院隐占/转嫁→国家税基流失/小农逃亡；战争/饥荒/高利贷→佃农/奴婢化；田制改革/量田/大同法可部分调整
- **recent_changes**: 1391科田法/田制改革；1400s量田/户牌（1409后）；1608大同法；18—19世纪税制/社会变化
- **sources**（2 项）

### 《朝鲜王朝实录》《经国大典》《高丽史》
- **label**: 《朝鲜王朝实录》《经国大典》《高丽史》
- **note**: 田税/贡物/徭役/科田/量田；国家/士大夫视角。

### Palais 1996; Lee Ki-baik 1984; Seth 2010
- **label**: Palais 1996; Lee Ki-baik 1984; Seth 2010
- **note**: 朝鲜田制/财政/社会；估算与争议。

## relation.joseon.slave
- **id**: relation.joseon.slave
- **region_id**: OZ-02
- **sector**: 人身占有/贱籍劳役
- **type**: 奴婢—人身占有/贱籍（私奴/官奴/驿吏等）

### fields
- **possession_control**: 私奴属主家/官奴属官府/驿吏属驿；可买卖/继承/婚配受主家/国家控制（程度/地区差异）。
- **labor_coercion_consent**: 人身占有/强制劳役/身役/贡；同意空间小，但奴婢/贱民有逃亡/隐匿/诉讼/赎身/认亲/抵抗。
- **surplus_extraction**: 主家/国家占有劳动/身役/贡物；奴婢/贱民自身财产/家庭有限；部分可积累/赎身。
- **exchange_credit_redistribution**: 奴婢可作为财产/买卖/赠予/抵债；官奴/驿吏为国家劳役；主家/国家再分配。
- **membership_exit**: 世袭贱籍/身份由主家/国家认定；赎身/免贱/奴婢辨正/逃亡/认亲可改变（受限）；婚姻/子女身份受约束。
- **legitimation_opposition**: 国家/主家以身份/礼法/制度正当化；反对来自奴婢逃亡/隐匿/诉讼/赎身/抵抗，士大夫/国家亦有“奴婢辨正/从母从父”改革争论。
- **terms**: 私奴/官奴/驿吏/贱籍；身役/贡；买卖/继承/婚配受控；奴婢辨正/从母从父法（15—16世纪变化）；逃亡/追捕/赎身/免贱

### predominance
- **status**: 并存且重要（数量/比例无确数；地区/时期差异大），不是“奴隶社会”阶段
- **basis**: 《高丽史》/《经国大典》/实录载奴婢/贱籍制度；Palais 等研究。

### coexistence
- **with**: relation.joseon.land-tax / relation.joseon.gentry
- **mode**: 并存/互嵌（良人/奴婢/贱民身份区分）
- **reversal_paths**: 奴婢逃亡/隐匿/赎身/免贱/辨正；15—16世纪从母从父法变化；19世纪制度松动/1801辛酉迫害/1894甲午改革废奴婢（程度/评价有争议）
- **recent_changes**: 1392年承高丽奴婢制；15—16世纪奴婢辨正/从母从父法；18—19世纪逃亡/赎身/改革；1894甲午改革
- **sources**（2 项）

### 《高丽史》《朝鲜王朝实录》《经国大典》
- **label**: 《高丽史》《朝鲜王朝实录》《经国大典》
- **note**: 奴婢/贱籍/身役/辨正；国家/主家/士大夫视角。

### Palais 1996; Deuchler 1992
- **label**: Palais 1996; Deuchler 1992
- **note**: 朝鲜奴婢/身份/礼制/社会；数量/性质争议。
- **notes**: 不写“奴隶社会”五阶段；不写具体人数；区分私奴/官奴/驿吏/贱民等形态。

## relation.joseon.gentry
- **id**: relation.joseon.gentry
- **region_id**: OZ-02
- **sector**: 地方田产/隐占—中间榨取
- **type**: 乡吏/豪强/寺院—隐占/免役/包征（国家代理与侵蚀）

### fields
- **possession_control**: 田产/隐占田/寺院田/乡吏/宗族/豪强控制地方土地；国家以量田/科田/抑刹介入；范围/程度差异大。
- **labor_coercion_consent**: 佃农/奴婢/乡吏/信众/村落劳作；寺院/豪强/乡吏以租/役/债/庇护控制；国家强制与地方协商/抵抗并存。
- **surplus_extraction**: 地租/高利贷/寺田/免役/包征/贡物转嫁；乡吏/豪强/寺院截留国家税役/劳役。
- **exchange_credit_redistribution**: 地方市场/寺院/宗族/高利贷；国家再分配被截留/转嫁；士林/守令/乡吏/豪强博弈。
- **membership_exit**: 乡吏/豪强/寺院可通过科举/军功/联姻/官僚化上升；农民/奴婢/佃农可逃亡/依附/诉讼；寺院可被抑/废/复。
- **legitimation_opposition**: 国家/士林以“抑豪强/均赋/斥佛/正风俗”正当化；地方以惯例/寺院/宗族/乡约/庇护对抗；士林/乡约/书院与地方势力合作/竞争。
- **terms**: 隐占田/漏籍/免役；寺院田/寺刹奴婢/信众；乡吏/里正/包征/转嫁；高利贷/债务/土地兼并；乡约/宗族/庇护

### predominance
- **status**: 并存/地方强势（时期/地区差异大）；国家/士林持续抑制但依赖其执行
- **basis**: 《朝鲜王朝实录》/《高丽史》/Palais 等；科田法/量田/斥佛/抑刹。

### coexistence
- **with**: relation.joseon.land-tax / relation.joseon.slave
- **mode**: 互嵌/侵蚀（隐占、转嫁、包征）
- **reversal_paths**: 量田/科田/抑刹/奴婢辨正可削弱；战争/财政危机/党争→隐占/逃税/地方割据化；士林/乡约/书院与地方合作/竞争
- **recent_changes**: 1391科田法；1398/1400s抑佛/寺刹；15—16世纪乡约/书院；16—17世纪党争/战争；18—19世纪改革
- **sources**（2 项）

### 《朝鲜王朝实录》《高丽史》《佛氏杂辨》
- **label**: 《朝鲜王朝实录》《高丽史》《佛氏杂辨》
- **note**: 寺院/豪强/乡吏/隐占/抑佛；国家/士林视角。

### Palais 1996; Deuchler 1992; Duncan 2000
- **label**: Palais 1996; Deuchler 1992; Duncan 2000
- **note**: 地方社会/田制/士林/国家；地方视角有限。

## relation.joseon.ming-tribute
- **id**: relation.joseon.ming-tribute
- **region_id**: OZ-02
- **sector**: 对外—册封/朝贡/贸易
- **type**: 事大—册封/朝贡/使行贸易（明—朝鲜；后清—朝鲜）

### fields
- **possession_control**: 朝鲜国王受明/清册封；领土/王权在册封框架内；使行/贸易/贡物/书籍/人员流动。
- **labor_coercion_consent**: 使行/贡物/劳役由朝鲜承担；明朝/清朝为宗主/册封者；朝鲜内部有自主/事大/北伐/实学等不同立场。
- **surplus_extraction**: 朝贡/方物/金银/布/人参/马/纸/书籍；使行贸易（公贸/私贸）；明朝/清朝回赐/册封/安全。
- **exchange_credit_redistribution**: 使行/驿路/会同馆/边境贸易；书籍/儒学/制度/技术/天主教（后期）经此传播；非现代“国际贸易”。
- **membership_exit**: 朝鲜无法退出册封体系而不承担战争/孤立风险；日本/女真/清/列强可作为替代/威胁；后期开港/条约改变。
- **legitimation_opposition**: “事大/慕华/小中华”提供正当性；反对/质疑来自北伐/自主/实学/斥邪/开化/民族论述；并非全体一致。
- **terms**: 册封/国王名号；朝贡/方物/回赐；使行/通信使（日本）/对马；使行贸易（公贸/私贸）；汉字/儒学/明制/书籍

### predominance
- **status**: 对外主导框架之一（非唯一）；女真/日本/倭寇/琉球/对马/近代列强并存
- **basis**: 1392年请封/1393国号“朝鲜”；朝贡/使行；丙子后事清；1876开港后变化。

### coexistence
- **with**: NET-01/NET-10; 女真/日本/对马/琉球/列强
- **mode**: 朝贡—贸易—战争—文化交流并存
- **reversal_paths**: 壬辰（明援朝）/丙子（清）→事大对象/关系变化；日本/女真/列强压力/开港→朝贡体系弱化；朝鲜内部北伐/自主/开化/斥邪
- **recent_changes**: 1392请封/1393国号；1401明册封太宗；1592—98壬辰/明援朝；1636—37丙子/事清；1876江华岛/开港；1895甲午
- **sources**（2 项）

### 《朝鲜王朝实录》；《惩毖录》
- **label**: 《朝鲜王朝实录》；《惩毖录》
- **note**: 朝贡/使行/壬辰/丙子；朝鲜士大夫视角。

### Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **label**: Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **note**: 朝鲜对外关系/近代转型。
- **institutions**（4 项）

## institution.joseon.exam
- **id**: institution.joseon.exam
- **type**: 科举—成均馆/乡校（取士—教养）
- **carrier**: 国家/士大夫
- **rules**: 科举取士（文武科/杂科等；1392年后沿用/制度化；1894甲午改革废科举）。；国子监/成均馆（1398年后改称）—乡校—书院（16世纪后）教养士子；经书/礼学/程朱注。；科举/门荫/荐举并存；士林/门阀/党争影响；不是完全开放的现代考试。
- **resources**: 科举/官职/俸禄；经典/经学/礼学；成均馆/乡校/书院/书籍
- **venue_refs**: venue.joseon.exam-hall；venue.joseon.court
- **creation_conditions**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **evidence**（1 项）

### ev.inst.joseon.exam
- **id**: ev.inst.joseon.exam
- **statement**: 高丽958年始科举；朝鲜1392年后沿用并制度化；成均馆/乡校/书院；科举/门荫/荐举并存；1894甲午改革废科举。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》《经国大典》；Lee Ki-baik 1984；Deuchler 1992
- **uncertain**: 科举录取/出身/地方差异大；1392年制度细节未全定；本包以条件性表述。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 门阀/士林/党争把持科举/书院/官职
- **who_benefits**: 士林/门阀/党争派别
- **who_bears**: 平民/庶孽/地方士子/奴婢
- **evidence**: 朝鲜科举/门荫/党争/庶孽禁锢
- **consequence**: 科举/书院成为身份/派别再生产；社会流动受限。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家以科举/书院/乡约吸纳士林/地方精英
- **who_benefits**: 国王/士林
- **who_bears**: 农民/奴婢/未入仕者
- **evidence**: 科举/书院/乡约
- **consequence**: 士林/地方精英官僚化/儒家化；也形成清议/党争。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 实学/阳明学/斥邪/开化对科举/性理学提出批评
- **who_benefits**: 实学者/开化派/斥邪士林
- **who_bears**: 科举/门阀既得利益
- **evidence**: 实学著作/斥邪/甲午改革
- **consequence**: 科举/性理学被批评/部分改革；1894废科举。
- **corruption**（1 项）

#### corruption
- **trigger**: 科举舞弊/门阀请托/党争报复/士祸
- **who_benefits**: 权门/派别
- **who_bears**: 寒门/士林/国家
- **evidence**: 实录/士祸/党争
- **consequence**: 选官失真/士林分裂/士祸；国家治理受损。

## institution.joseon.landoffice
- **id**: institution.joseon.landoffice
- **type**: 户曹—守令—乡吏（田税/贡物/徭役/量田）
- **carrier**: 国家/地方官府/乡吏
- **rules**: 户曹—守令—乡吏执行田税/贡物/徭役/军役/户籍/量田/听讼。；科田法（1391）/田制改革；量田/收租；贡物/徭役；15—16世纪田制/税制调整。；国家依赖乡吏/里正；豪强/寺院隐占/包征/转嫁导致执行走样（条件性）。
- **resources**: 田税/贡物/徭役/军役；户籍/田籍/量田文书；守令/乡吏/里正
- **venue_refs**: venue.joseon.county-office；venue.joseon.court
- **creation_conditions**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **evidence**（1 项）

### ev.inst.joseon.landoffice
- **id**: ev.inst.joseon.landoffice
- **statement**: 朝鲜国家以户曹/守令/乡吏征收田税/贡物/徭役；1391科田法/1392后田制改革；量田/户籍/收租；乡吏/豪强/寺院隐占见实录。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》《经国大典》；Palais 1996；Lee Ki-baik 1984
- **uncertain**: 田税/收租/户籍细节/数字无确数；本包不写具体数值。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 乡吏/豪强/寺院把持田籍/包征/隐占
- **who_benefits**: 乡吏/豪强/寺院
- **who_bears**: 国家/小农/奴婢
- **evidence**: 实录/田制改革论
- **consequence**: 税基流失/转嫁/小农逃亡；国家需量田/改革。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家给功臣/士大夫科田/免役/俸禄
- **who_benefits**: 功臣/士大夫/官僚
- **who_bears**: 小农/国家财政
- **evidence**: 科田法/职田/俸禄
- **consequence**: 忠诚/支持；长期土地集中/财政压力。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 实学/开化/近代改革重释田制/税制
- **who_benefits**: 实学者/改革派
- **who_bears**: 士大夫/地主/两班
- **evidence**: 实学著作/甲午改革/近代田制
- **consequence**: 田制/税制改革争议；1894甲午改革/近代土地政策。
- **corruption**（1 项）

#### corruption
- **trigger**: 加税/隐占/高利贷/战争/饥荒
- **who_benefits**: 豪强/高利贷/贪吏
- **who_bears**: 小农/佃农/奴婢
- **evidence**: 实录/流民/民乱
- **consequence**: 逃户/流民/佃农化/奴婢化；国家财政/军役基础受损。

## institution.joseon.slave-registry
- **id**: institution.joseon.slave-registry
- **type**: 奴婢案—贱籍/身役/辨正（国家—主家）
- **carrier**: 国家/主家/官府
- **rules**: 奴婢/贱籍登记（奴婢案/户籍/寺刹奴婢等）；身役/贡/买卖/继承/婚配受国家/主家规范。；15—16世纪奴婢辨正/从母从父法变化；国家/主家/奴婢之间争身份/劳动/贡。；1801辛酉迫害/1894甲午改革废奴婢（措施/程度有争议）；贱民/奴婢制度非一次废除。
- **resources**: 奴婢/贱民劳力/身役/贡；奴婢案/户籍/文书；主家/官府/驿
- **venue_refs**: venue.joseon.county-office；venue.joseon.court
- **creation_conditions**: fact.joseon.slave-system
- **evidence**（1 项）

### ev.inst.joseon.slave
- **id**: ev.inst.joseon.slave
- **statement**: 高丽—朝鲜奴婢/贱籍制度；奴婢案/身役/贡/买卖/辨正；15—16世纪从母从父法变化；1801/1894改革。
- **evidence_status**: attested
- **source_refs**: 《高丽史》《朝鲜王朝实录》《经国大典》；Palais 1996
- **uncertain**: 奴婢数量/比例/形态差异大；自述稀少；本包不写具体人数。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 主家/官府把奴婢/贱民当财产/私属；奴婢案/世袭
- **who_benefits**: 主家/国家/官府
- **who_bears**: 奴婢/贱民
- **evidence**: 奴婢案/买卖/世袭/辨正
- **consequence**: 人身占有/世袭/家庭分离；逃亡/抵抗。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家以免贱/赎身/军功/辨别吸引奴婢/贱民
- **who_benefits**: 国家/部分奴婢/贱民
- **who_bears**: 主家/其他奴婢
- **evidence**: 免贱/赎身/辨正/甲午改革
- **consequence**: 部分奴婢/贱民上升/脱籍；制度松动但非一次废除。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 士大夫/国家以礼法/身份/“良贱”重释奴婢/贱民
- **who_benefits**: 士大夫/主家/国家
- **who_bears**: 奴婢/贱民
- **evidence**: 礼法/经国大典/辨正
- **consequence**: 身份秩序合法化；奴婢/贱民被排除在礼/科举/婚姻之外（受限）。
- **corruption**（1 项）

#### corruption
- **trigger**: 主家虐使/夺子/买卖/逃亡追捕/奴婢辨正不公
- **who_benefits**: 主家/贪吏
- **who_bears**: 奴婢/贱民/家庭
- **evidence**: 实录/诉讼/逃亡记录
- **consequence**: 逃亡/隐匿/反抗/家庭破碎；制度合法性受质疑但延续。
- **notes**: 不写“奴隶社会”；不写具体人数；区分私奴/官奴/驿吏/贱民。

## institution.joseon.hyangyak
- **id**: institution.joseon.hyangyak
- **type**: 乡约—宗族—礼俗（16世纪后）
- **carrier**: 士林/宗族/乡约
- **rules**: 乡约（约正/约副/邻里）以礼俗/劝善/惩戒/互助组织乡村；16世纪后经士林/书院推广（如礼安乡约等）。；《朱子家礼》冠婚丧祭/宗族/祠堂/族谱；士大夫/宗族/乡约相互强化。；非现代“公民社会”；以士林/宗族/身份/礼法为主导；对农民/奴婢/女性/贱民有排除/规范。
- **resources**: 乡约/礼书/祠堂/族谱；士林/宗族/乡绅；村落/邻里/互助/惩戒
- **venue_refs**: venue.joseon.exam-hall；venue.joseon.county-office
- **creation_conditions**: fact.joseon.confucian-literate
- **evidence**（1 项）

### ev.inst.joseon.hyangyak
- **id**: ev.inst.joseon.hyangyak
- **statement**: 16世纪后退溪等士林/书院推动乡约/礼学/宗族/祠堂/族谱；《朱子家礼》影响冠婚丧祭；乡约/宗族/士林组织乡村。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；Deuchler 1992；礼安乡约等
- **uncertain**: 乡约实际推行范围/效果差异大；地方/民众/女性/奴婢接受/抵抗不一。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 士林/宗族/乡绅把持乡约/书院/宗族
- **who_benefits**: 士林/宗族/乡绅
- **who_bears**: 农民/奴婢/贱民/女性/异端
- **evidence**: 乡约/宗族/礼学/乡案
- **consequence**: 礼俗/身份秩序强化；社会流动/异端受压。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家/士林以乡约/礼教/宗族整合地方
- **who_benefits**: 国家/士林/宗族
- **who_bears**: 农民/女性/奴婢
- **evidence**: 乡约/礼教/孝悌/旌表
- **consequence**: 地方秩序/税役/礼俗合作；也有地方自治/互助空间。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 实学/斥邪/开化/近代改革重释礼/乡约/宗族
- **who_benefits**: 实学者/开化派/斥邪士林
- **who_bears**: 士林/宗族既得利益
- **evidence**: 实学/斥邪/甲午改革/近代
- **consequence**: 礼/宗族/乡约被批评/改造；20世纪变化。
- **corruption**（1 项）

#### corruption
- **trigger**: 乡约/宗族/书院成为派别/豪强工具/排他
- **who_benefits**: 士林/宗族/豪强
- **who_bears**: 农民/奴婢/贱民/女性/异端（天主教/东学等）
- **evidence**: 党争/乡约/斥邪/迫害
- **consequence**: 排斥/冲突/地方分裂；19世纪斥邪/迫害（如辛酉）。
- **venues**（3 项）

## venue.joseon.court
- **id**: venue.joseon.court
- **name**: 王宫/朝议（国王—议政府—六曹—台谏—经筵）
- **who_enters**: 国王/王世子；议政府/六曹堂上官；台谏/弘文馆/经筵官；功臣/宗室/外戚（视时期）；士林/在野（上疏/清议，间接）
- **procedure**: 朝议/启事/经筵/台谏上疏；国王裁断—议政府/六曹执行—台谏/弘文馆/经筵谏诤；功臣/宗室/外戚/士林在不同时期影响
- **veto_points**: 国王/王权；台谏/士林清议；勋旧/外戚/武臣；明朝册封/事大（对外合法性）
- **scope**: 立法/官制/田制/税役/外交/科举/礼制/人事/司法

### records_leakage
- **records**: 《朝鲜王朝实录》/备忘/上疏/经筵记录；士大夫编纂
- **leakage**: 宫廷秘事/党争/士祸经传闻/文集/日本/明清记录；奴婢/农民/女性少
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.joseon.court
- **id**: ev.venue.joseon.court
- **statement**: 朝鲜国王—议政府/六曹/台谏/经筵；士林/勋旧/外戚/功臣博弈；士祸/党争；《朝鲜王朝实录》记录。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；Lee Ki-baik 1984；Seth 2010
- **notes**: 不是现代议会；台谏/清议/经筵不是现代公共舆论；国王裁断/士林谏诤/勋旧制约并存。

## venue.joseon.exam-hall
- **id**: venue.joseon.exam-hall
- **name**: 国子监/成均馆—科举场/乡校/书院
- **who_enters**: 士子/生员/进士；考官/馆阁/儒臣；乡校/书院儒生；国家/士林（主持/资助）
- **procedure**: 经书/制述/讲经/殿试/放榜；成均馆/乡校/书院讲学/礼学/经义；科举/门荫/荐举并存；士林/门阀/党争影响
- **veto_points**: 门阀/党争/士祸/科举舞弊；庶孽/庶民/奴婢/女性被排除（身份限制）；国家/王权干预
- **scope**: 科举取士/儒学生产/礼学/政治伦理/士林网络

### records_leakage
- **records**: 科举录/榜目/文集/书院志/实录
- **leakage**: 请托/舞弊/传闻/党争；女性/奴婢/庶民无记录
- **active_when**: fact.joseon.confucian-literate
- **evidence**（1 项）

### ev.venue.joseon.exam
- **id**: ev.venue.joseon.exam
- **statement**: 高丽958年科举；朝鲜沿用/制度化；成均馆/乡校/书院；科举/门荫/荐举并存；1894废科举。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》《经国大典》；Lee Ki-baik 1984；Deuchler 1992

## venue.joseon.county-office
- **id**: venue.joseon.county-office
- **name**: 守令/乡厅（地方官府—乡吏—村落）
- **who_enters**: 守令/县监等地方官；乡吏/里正/户长；士绅/豪强/寺院（交涉/隐占）；农民/奴婢/贱民（纳税/诉讼/被追捕）
- **procedure**: 田税/贡物/徭役/军役征收；户籍/量田/听讼/赈济/治安；守令—乡吏—里正—村落；士绅/豪强/寺院交涉/侵蚀
- **veto_points**: 乡吏/豪强/寺院隐占/抗拒；农民/奴婢逃亡/拖欠；中央/士林/台谏弹劾；战争/饥荒
- **scope**: 地方税役/户籍/司法/治安/礼俗/乡约

### records_leakage
- **records**: 田籍/户籍/乡案/守令文书/实录/文集
- **leakage**: 隐占/漏籍/包征/私弊；农民/奴婢/女性多经官府/士大夫记录
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.joseon.county
- **id**: ev.venue.joseon.county
- **statement**: 守令/乡吏/里正负责田税/贡物/徭役/听讼；乡吏/豪强/寺院隐占/包征/转嫁见实录；地方差异大。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》《经国大典》；Palais 1996
- **traditions**（4 项）

## tradition.joseon.neoconfucian
- **id**: tradition.joseon.neoconfucian
- **local_name**: 性理学（程朱之学）—居敬穷理/三纲五常
- **category**: philosophy

### provenance
- **period**: 高丽末—朝鲜（14—19世纪）
- **era_band**: B3
- **year_start**: 1300
- **year_end**: 1897
- **region**: OZ-02

### texts
- **oral**: 讲学/经筵/书院讲会
- **written**: 《四书集注》《性理大全》《朱子家礼》；李退溪/李栗谷等文集（16世纪）；《佛氏杂辨》（郑道传，1398）
- **symbols**: 宋明理学/道统；文庙/书院/乡校；礼/敬/性理
- **concepts**: 理/气/性/心；居敬穷理；三纲五常；道统；礼/孝/悌；斥佛/辟异端
- **carriers**: 士大夫/士林；成均馆/乡校/书院儒者；国王/经筵官；宗族/乡约
- **institutions**（3 项）

### 成均馆/乡校/书院
- **name**: 成均馆/乡校/书院

### 科举/经筵
- **name**: 科举/经筵

### 礼曹/乡约/宗族
- **name**: 礼曹/乡约/宗族

### status
- **state**: 官学/士林主流；但也受阳明学/实学/斥邪/开化挑战；不是全社会/静态
- **evidence**: 《朝鲜王朝实录》/文集/书院志；16世纪后书院/乡约/党争；18世纪实学。
- **reinterpretation_evidence**: 高丽末—朝鲜初经安珦/白颐正/李穑/郑梦周/郑道传等传入/阐发；1392后成为官学/科举/礼制基础。；16世纪李退溪/李栗谷等性理学论辩；书院/乡约/礼学/党争；阳明学（郑齐斗等）始终为少数派。；18世纪实学（柳馨远/李瀷/朴趾源等）经世/利用厚生；19世纪卫正斥邪以性理学/礼制排斥西势/日本。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: joseon.seongnihak
- **locale**: 朝鲜
- **original**: 宋学/道学（程朱学）
- **translated**: 性理学/道学

#### period
- **start_year**: 1300
- **end_year**: 1400
- **carriers**: 高丽末士大夫/僧侣/使臣；成均馆/乡校
- **note**: 经高丽末—朝鲜初的引进/本土化；不是简单“中国复制”。
- **sources**（2 项）

### 《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **label**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **note**: 性理学/斥佛/官学；士大夫视角。

### Deuchler 1992; Lee Ki-baik 1984; Seth 2010
- **label**: Deuchler 1992; Lee Ki-baik 1984; Seth 2010
- **note**: 性理学/礼制/士林/朝鲜本土化。
- **linked_currents**: current.joseon.neoconfucian-order；current.joseon.silhak；current.joseon.wijeong-cheoksa
- **misreadings**（2 项）

### misreadings
- **note**: 不能把性理学当铁板/静态“儒教”；朝鲜有退溪/栗谷/阳明学/实学/斥邪/开化等内部论争。

### misreadings
- **note**: 不能把性理学/朝鲜礼制当“中国复制品”；朝鲜的宗族/书院/乡约/党争/身份有其本土动力。

### reachability
- **rarity**: common
- **basis**: 1392年入场即具条件（士大夫/科举/礼制/性理学）；后经书院/乡约/士祸/党争/实学发展
- **path**: seat.northeast-asia.joseon 1392 初始传统
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## tradition.joseon.ritual
- **id**: tradition.joseon.ritual
- **local_name**: 礼制—宗法（《朱子家礼》/乡约/冠婚丧祭/宗族）
- **category**: ritual_law

### provenance
- **period**: 高丽末—朝鲜（14—19世纪）
- **era_band**: B3
- **year_start**: 1300
- **year_end**: 1897
- **region**: OZ-02

### texts
- **oral**: 乡约/礼会/宗族讲礼
- **written**: 《朱子家礼》；《经国大典》礼典；《乡约》/族谱/祠堂记
- **symbols**: 祠堂/族谱/冠婚丧祭；乡约/约正/邻里；孝/悌/礼
- **concepts**: 孝/悌/礼；宗法/宗族/门阀；乡约/劝善/惩戒；冠婚丧祭/家礼；身份/良贱/内外
- **carriers**: 士大夫/宗族；乡约/约正/乡绅；书院/乡校；女性（家内/祭祀/礼教，受限）
- **institutions**（3 项）

### 宗族/祠堂/族谱
- **name**: 宗族/祠堂/族谱

### 乡约/书院/乡校
- **name**: 乡约/书院/乡校

### 礼曹/地方官
- **name**: 礼曹/地方官

### status
- **state**: 士大夫/国家以礼制/宗法/乡约整合社会；16世纪后扩展；地方/民众/女性/奴婢接受/抵抗不一；不是全社会一致
- **evidence**: 《朱子家礼》/《经国大典》/乡约/族谱/实录；Deuchler 1992。
- **reinterpretation_evidence**: 高丽末—朝鲜初以《朱子家礼》/性理学改造冠婚丧祭/宗族/乡约；16世纪退溪等推动乡约/礼安乡约。；17—19世纪宗族/祠堂/族谱/门阀强化；同时实学/斥邪/开化/近代改革批评/改造礼制/宗法。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: joseon.jiali
- **locale**: 朝鲜
- **original**: 《朱子家礼》/宋制家礼
- **translated**: 朝鲜礼制/乡约/宗族

#### period
- **start_year**: 1300
- **end_year**: 1600
- **carriers**: 士大夫/书院/乡约
- **note**: 本土化/宗族/乡约/身份/性别规范，不是照搬。
- **sources**（2 项）

### 《朱子家礼》《经国大典》《朝鲜王朝实录》
- **label**: 《朱子家礼》《经国大典》《朝鲜王朝实录》
- **note**: 礼制/宗法/乡约/身份；士大夫/国家视角。

### Deuchler 1992; Palais 1996
- **label**: Deuchler 1992; Palais 1996
- **note**: 朝鲜礼制/宗族/两班/女性/社会。
- **linked_currents**: current.joseon.neoconfucian-order；current.joseon.wijeong-cheoksa
- **misreadings**（2 项）

### misreadings
- **note**: 不能把礼制/宗族/乡约当现代“公民社会/公共领域”；它们是士林/宗族/身份/礼法主导，排除女性/奴婢/贱民/异端。

### misreadings
- **note**: 不能把朝鲜礼制当纯中国输入；有本土宗族/身份/乡约/女性/地方实践。

### reachability
- **rarity**: common
- **basis**: 1392年已具士大夫/性理学/礼制基础；乡约/宗族在16世纪后扩展
- **path**: seat.northeast-asia.joseon 1392 传统；乡约为条件性发展
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## tradition.joseon.kingly-virtue
- **id**: tradition.joseon.kingly-virtue
- **local_name**: 王道—仁政与事大（《孟子》/《春秋》/华夷）
- **category**: philosophy

### provenance
- **period**: 高丽末—朝鲜（14—19世纪）
- **era_band**: B3
- **year_start**: 1300
- **year_end**: 1897
- **region**: OZ-02

### texts
- **oral**: 经筵/朝议/上疏
- **written**: 《孟子》；《春秋》/《春秋胡传》；《大学衍义》/《经国大典》
- **symbols**: 王道/仁政；事大/慕华/小中华；天命/正朔/册封
- **concepts**: 仁政/王道；天命/德；事大/慕华/华夷；正朔/册封；小中华/北伐（后期）
- **carriers**: 国王/经筵官；士大夫/使臣；礼曹/司译院/使行；书院/士林
- **institutions**（3 项）

### 经筵/议政府/礼曹
- **name**: 经筵/议政府/礼曹

### 使行/司译院/朝贡
- **name**: 使行/司译院/朝贡

### 成均馆/乡校
- **name**: 成均馆/乡校

### status
- **state**: 国家/士大夫主导的对外—对内正当性话语；1392年请封/朝贡；丙子后“小中华/北伐”；非唯一/非全民；后期受实学/开化/斥邪/民族论述挑战
- **evidence**: 《朝鲜王朝实录》/使行录/《春秋》/礼曹。
- **reinterpretation_evidence**: 1392年李成桂即位后向明朝请封/请国号；1393年明赐国号“朝鲜”；1401年明册封太宗；事大/慕华为国家正统。；丙子胡乱（1636—37）后事清；朝鲜士林以“小中华”/北伐/尊明排清自我定位；实学/北学对清交流/批评。；19世纪斥邪/开化/民族论述重释“自主/文明”；1897年大韩帝国称帝/改元（脱离册封体系的形式）。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: joseon.sadae
- **locale**: 朝鲜
- **original**: 事大/华夷/春秋义理
- **translated**: 事大—慕华/小中华

#### period
- **start_year**: 1392
- **end_year**: 1700
- **carriers**: 国王/使臣/士大夫
- **note**: 朝鲜对明/清的册封/朝贡/义理/身份想象；不是“朝贡体系”单线。
- **sources**（2 项）

### 《朝鲜王朝实录》；使行录/《惩毖录》
- **label**: 《朝鲜王朝实录》；使行录/《惩毖录》
- **note**: 事大/朝贡/壬辰/丙子；朝鲜士大夫视角。

### Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **label**: Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **note**: 朝鲜对外关系/小中华/近代转型。
- **linked_currents**: current.joseon.sadae-ming；current.joseon.neoconfucian-order
- **misreadings**（2 项）

### misreadings
- **note**: 不能把“事大/朝贡”当唯一对外框架或朝鲜完全被动；女真/日本/倭寇/对马/明清/列强并存，朝鲜有自主/北伐/开化等立场。

### misreadings
- **note**: 不能把“小中华”当现代民族主义；它是性理学/礼制/明朝记忆/身份想象；也不是全民主张。

### reachability
- **rarity**: common
- **basis**: 1392年请封/朝贡即具条件；士大夫/国王/使臣
- **path**: seat.northeast-asia.joseon 1392 初始传统
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## tradition.joseon.buddhist-popular
- **id**: tradition.joseon.buddhist-popular
- **local_name**: 佛教—巫俗/山神/民间信仰（高丽—朝鲜）
- **category**: religion

### provenance
- **period**: 高丽—朝鲜（10—19世纪）
- **era_band**: B3
- **year_start**: 918
- **year_end**: 1897
- **region**: OZ-02

### texts
- **oral**: 寺院/巫俗/祈愿/口传
- **written**: 《高丽大藏经》；佛教经疏/寺志；王室/民间祈愿文
- **symbols**: 佛/菩萨/寺院/塔；山神/巫/祈愿/符；王室/民间信仰
- **concepts**: 因果/业/念佛/祈愿；山神/巫俗/福/灾；王室护国/民间祈福
- **carriers**: 僧侣/寺院；巫/民间信众；王室/女性/地方
- **institutions**（3 项）

### 寺院/僧团
- **name**: 寺院/僧团

### 巫堂/祈愿组织（地方）
- **name**: 巫堂/祈愿组织（地方）

### 王室/地方祭祀（并存）
- **name**: 王室/地方祭祀（并存）

### status
- **state**: 高丽为国家/王室护持；朝鲜1392后斥佛/抑寺刹/奴婢辨正；寺院/僧侣/民间/女性信仰仍延续；非“宗教”铁板
- **evidence**: 《高丽史》/《朝鲜王朝实录》/《佛氏杂辨》/寺志/巫俗记录。
- **reinterpretation_evidence**: 高丽以佛教为国教/王室护持；大藏经/寺院/僧侣。；朝鲜1392后士大夫/国家斥佛/抑寺刹/夺寺田/寺刹奴婢；世宗/世祖/王室仍有佛教/祈愿；民间/女性/山神/巫俗延续。；壬辰/丙子/近代：佛教/民间信仰在战争/殖民/近代宗教竞争中延续/变化。
- **sources**（2 项）

### 《高丽史》《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **label**: 《高丽史》《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **note**: 佛教/斥佛/寺院/民间；士大夫/国家视角。

### Deuchler 1992; Seth 2010
- **label**: Deuchler 1992; Seth 2010
- **note**: 朝鲜社会/礼制/民间信仰/女性；批判“儒家统一社会”。
- **misreadings**（2 项）

### misreadings
- **note**: 不能把朝鲜写成“性理学统一/斥佛成功”；王室/民间/女性/地方佛教/巫俗/山神延续；也不是“宗教”铁板。

### misreadings
- **note**: 不能把斥佛/抑刹浪漫化为“世俗化”；它是国家/士大夫对寺院田产/奴婢/政治权力的争夺，也有信仰/暴力/排斥。

### reachability
- **rarity**: common
- **basis**: 1392年佛教/巫俗/民间信仰广存；虽受斥佛/抑刹仍延续
- **path**: seat.northeast-asia.joseon 1392 传统
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897
- **currents**（5 项）

## current.joseon.neoconfucian-order
- **id**: current.joseon.neoconfucian-order

### context
- **region**: OZ-02
- **era**: B3
- **year**: 1392
- **band_id**: B3
- **seat**: seat.northeast-asia.joseon
- **society**: 朝鲜王朝开国士大夫/士林/国家
- **conditions**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **carriers**: actor.joseon.literati；actor.joseon.crown；成均馆/乡校儒者
- **local_name**: 性理学—斥佛扬儒
- **gloss**: 今语注：以程朱学（性理学）的理气/心性/居敬穷理/三纲五常与礼制/科举/礼学整饬国家/士风，斥佛教/异端；不是现代政治教义或“儒家专制”单线。

### claims
- **authority**: 王道/仁政/天命—德；士大夫以经义/礼制/台谏/经筵谏诤/辅佐王权；不是现代民主/分权。
- **obligation**: 君臣/父子/夫妇/长幼/朋友伦理；士大夫修身/事君/化民；良人小农/奴婢/贱民被纳入礼法/身份秩序（有排除/强制）。
- **wealth_labor**: 重农/安民/轻徭薄赋话语；田制/科田/均赋；士大夫/国家/地主/农民/奴婢关系按礼法/身份正当化；商业/高利贷受贬/有限。
- **family_gender**: 宗法/父系/冠婚丧祭/孝悌；女性/妻/母/女/奴婢/贱民受礼法/身份约束（有内/外/贞/顺规范）；不是现代性别平等。
- **sacred_ritual**: 祭祀/祖先/文庙/乡校/家礼；斥佛教/巫俗/异端；礼/乐/刑/政一体；不涉现代政教制度。
- **membership**: 士大夫/两班（15—16世纪固化）—良人—奴婢/贱民；科举/门荫/荐举；女性/庶孽/奴婢/贱民被排除/受限。

### derived_from
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **text_refs**: 《四书集注》《性理大全》《朱子家礼》；郑道传《佛氏杂辨》
- **triggering_facts**: 1392年李成桂开国/士大夫支持；高丽末性理学传入/斥佛/礼制改革；科举/成均馆/乡校/礼曹
- **linked_traditions**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **carriers**: actor.joseon.literati；actor.joseon.crown；成均馆/乡校/书院儒者；经筵/台谏士大夫
- **organizations**（3 项）

### 成均馆/乡校/书院
- **name**: 成均馆/乡校/书院

### 议政府/六曹/台谏/经筵
- **name**: 议政府/六曹/台谏/经筵

### 乡约/宗族/士林
- **name**: 乡约/宗族/士林
- **institutions**（3 项）

### 科举/成均馆/乡校
- **name**: 科举/成均馆/乡校

### 礼曹/经筵/台谏
- **name**: 礼曹/经筵/台谏

### 乡约/宗族
- **name**: 乡约/宗族
- **channels**（4 项）

### 经筵/上疏/台谏
- **name**: 经筵/上疏/台谏

### 科举/学校/讲学
- **name**: 科举/学校/讲学

### 礼制/乡约/家礼
- **name**: 礼制/乡约/家礼

### 文集/史书编纂
- **name**: 文集/史书编纂
- **patrons**（2 项）

### actor.joseon.crown
- **name**: actor.joseon.crown
- **note**: 开国王权/国家

### actor.joseon.literati
- **name**: actor.joseon.literati
- **note**: 士大夫/士林
- **actions**（4 项）

### 科举/学校/讲学
- **name**: 科举/学校/讲学

### 礼制/乡约/家礼/宗族
- **name**: 礼制/乡约/家礼/宗族

### 斥佛/抑寺刹/辟异端
- **name**: 斥佛/抑寺刹/辟异端

### 经筵/台谏/上疏
- **name**: 经筵/台谏/上疏
- **texts_slogans**: 性理之学/道学；斥佛扬儒；三纲五常/孝悌；仁政/王道

### stance_to
- **relation**: 以礼法/身份/宗法规范田税/奴婢/家庭/社会关系；斥佛/抑寺刹
- **goal**: 支持“性理—科举—礼制—事大”目标
- **policy**: 支持科举/学校/礼制/乡约/抑佛；条件性支持科田/田制
- **allies**（3 项）

### actor.joseon.crown（文治/性理学）
- **name**: actor.joseon.crown（文治/性理学）

### actor.joseon.local-officials（守令/乡校）
- **name**: actor.joseon.local-officials（守令/乡校）

### 士林/书院/宗族
- **name**: 士林/书院/宗族
- **opponents**（4 项）

### 佛教/寺院/巫俗（斥佛）
- **name**: 佛教/寺院/巫俗（斥佛）

### 勋旧/外戚/武臣（争权）
- **name**: 勋旧/外戚/武臣（争权）

### 士林内部派别（党争）
- **name**: 士林内部派别（党争）

### 实学/阳明学/开化（后期批评）
- **name**: 实学/阳明学/开化（后期批评）
- **repression**（1 项）

### repression
- **note**: 斥佛/抑寺刹/夺寺田/寺刹奴婢；对异端/天主教/东学的迫害（后期，如1801辛酉/斥邪）；士祸（士林内部/王权清算）。
- **co_optation**（1 项）

### co_optation
- **note**: 以科举/书院/乡约/礼制吸纳士林/地方精英；以“孝悌/旌表/免役”收买/整合地方；王室/寺院/民间信仰被容纳/打压并存。
- **factions**（3 项）

### 士林/书院派别（15—16世纪后）
- **name**: 士林/书院派别（15—16世纪后）

### 勋旧/外戚（竞争）
- **name**: 勋旧/外戚（竞争）

### 性理学者/实学者/阳明学者/斥邪士林（后期）
- **name**: 性理学者/实学者/阳明学者/斥邪士林（后期）
- **recent_evidence**: 高丽末—朝鲜初性理学传入/郑道传《佛氏杂辨》（1398）斥佛；1392年开国士大夫以性理学/礼制/科举支持新朝。；15—16世纪成均馆/乡校/书院/乡约/礼学；士祸（1498/1504/1519）显示士林/王权/勋旧冲突。；18世纪实学/19世纪卫正斥邪/开化对性理学/礼制提出批评/重释。
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **cannot_if**: fact.joseon.new-dynasty.absent

### status
- **state**: 有组织/官学化：科举/成均馆/乡校/礼曹/经筵/台谏；士林/书院/乡约在16世纪后扩张；非全社会一致
- **evidence**: 《朝鲜王朝实录》；《佛氏杂辨》；Deuchler 1992。
- **sources**（2 项）

### 《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **label**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》
- **type**: primary
- **note**: 性理学/斥佛/官学；士大夫视角。

### Deuchler 1992; Lee Ki-baik 1984; Seth 2010
- **label**: Deuchler 1992; Lee Ki-baik 1984; Seth 2010
- **type**: secondary
- **note**: 朝鲜性理学/礼制/士林/社会。

### reachability
- **rarity**: common
- **basis**: 1392年入场即具备条件（new-dynasty/confucian-literate）
- **path**: seat.northeast-asia.joseon 1392 初始思潮
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## current.joseon.land-reform
- **id**: current.joseon.land-reform

### context
- **region**: OZ-02
- **era**: B3
- **year**: 1392
- **band_id**: B3
- **seat**: seat.northeast-asia.joseon
- **society**: 朝鲜王朝开国改革派/士大夫/功臣
- **conditions**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **carriers**: actor.joseon.crown；actor.joseon.literati；户曹/守令
- **local_name**: 田制改革—科田法
- **gloss**: 今语注：以科田法（1391）/田制改革整顿高丽末田庄/寺院/豪强兼并，建立国家收租/科田/田税基础；不是现代土地改革运动或公有制方案。

### claims
- **authority**: 国王/国家/户曹—守令对田土/租税/量田的支配；士大夫/功臣受科田/官职/俸禄。
- **obligation**: 良人小农/佃农/奴婢承担田税/贡物/徭役/租；功臣/士大夫受田/免役/俸禄；乡吏/豪强/寺院守法/纳租。
- **wealth_labor**: 田土/租/贡/徭役/军役；科田/国有地/寺院田/豪强田；抑兼并/均赋；商业/高利贷有限/受贬。
- **family_gender**: 以户/田结/男丁为征收单位；女性/奴婢/贱民/无田者受身份/家庭影响；不是现代性别/土地平等。
- **sacred_ritual**: 田租/祭祀/王室/士大夫/寺院地租关系；礼法/身份正当化；不涉现代经济制度。
- **membership**: 良人/奴婢/贱民/士大夫/功臣/乡吏—以田/身份/官职纳入；隐占/逃亡者被追索；女性/庶孽/奴婢受限。

### derived_from
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.reform-fa；term.early.minben；term.early.customary-law
- **text_refs**: 《朝鲜王朝实录》科田法/田制改革；《经国大典》田制
- **triggering_facts**: 高丽末田庄/寺院/豪强兼并与财政危机；1391年科田法；1392年开国/功臣/士大夫支持
- **linked_traditions**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **carriers**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials；户曹/守令/乡吏
- **organizations**（3 项）

### 户曹/守令/乡厅
- **name**: 户曹/守令/乡厅

### 议政府/六曹
- **name**: 议政府/六曹

### 士大夫/功臣
- **name**: 士大夫/功臣
- **institutions**（2 项）

### 户曹—守令—乡吏
- **name**: 户曹—守令—乡吏

### 科举/官职
- **name**: 科举/官职
- **channels**（3 项）

### 量田/田籍/收租
- **name**: 量田/田籍/收租

### 科田/职田/俸禄
- **name**: 科田/职田/俸禄

### 田制/税法/朝议
- **name**: 田制/税法/朝议
- **patrons**（1 项）

### 国王/开国功臣/士大夫
- **name**: 国王/开国功臣/士大夫
- **actions**（3 项）

### 量田/科田/收租
- **name**: 量田/科田/收租

### 抑豪强/寺田/隐占
- **name**: 抑豪强/寺田/隐占

### 均赋/安民话语
- **name**: 均赋/安民话语
- **texts_slogans**: 科田法；均赋/安民；抑兼并/抑寺刹

### stance_to
- **relation**: 重整良人小农/地主/寺院/豪强田得关系
- **goal**: 支持“田制—安民—事大”目标
- **policy**: 支持科田法/量田/田税；条件性支持抑佛/抑寺田
- **allies**（3 项）

### actor.joseon.crown
- **name**: actor.joseon.crown

### actor.joseon.literati（改革士大夫）
- **name**: actor.joseon.literati（改革士大夫）

### actor.joseon.peasants（安民/均赋期待，条件性）
- **name**: actor.joseon.peasants（安民/均赋期待，条件性）
- **opponents**（3 项）

### actor.joseon.gentry-temples（豪强/寺院隐占）
- **name**: actor.joseon.gentry-temples（豪强/寺院隐占）

### 高丽旧贵族/勋旧（利益受损）
- **name**: 高丽旧贵族/勋旧（利益受损）

### 乡吏/地方势力（执行走样）
- **name**: 乡吏/地方势力（执行走样）
- **repression**（1 项）

### repression
- **note**: 对隐占/漏税/抗拒的豪强/寺院/乡吏处罚；士林/国家以“抑豪强/均赋”话语正当化。
- **co_optation**（1 项）

### co_optation
- **note**: 以科田/职田/俸禄/免役吸纳功臣/士大夫；与地方乡吏/豪强合作/妥协；寺院/旧贵族部分被容纳。
- **factions**（3 项）

### 国王/功臣/改革士大夫
- **name**: 国王/功臣/改革士大夫

### 旧贵族/寺院/豪强
- **name**: 旧贵族/寺院/豪强

### 守令/乡吏（执行层）
- **name**: 守令/乡吏（执行层）
- **recent_evidence**: 1391年科田法；1392年李成桂开国后沿用/调整；1391年前后田制改革论/赵浚等。；1400s量田/户牌/田税调整；15世纪职田/科田变化；1608大同法；18—19世纪田制/税制问题。
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **cannot_if**: fact.joseon.new-dynasty.absent

### status
- **state**: 有组织/在行：科田法（1391）/田制改革/户曹—守令；后经量田/职田/大同法/近代改革调整
- **evidence**: 《朝鲜王朝实录》；《经国大典》；Palais 1996。
- **sources**（2 项）

### 《朝鲜王朝实录》；《经国大典》《高丽史》
- **label**: 《朝鲜王朝实录》；《经国大典》《高丽史》
- **type**: primary
- **note**: 科田法/田制/量田/租税；国家/士大夫视角。

### Palais 1996; Duncan 2000; Lee Ki-baik 1984
- **label**: Palais 1996; Duncan 2000; Lee Ki-baik 1984
- **type**: secondary
- **note**: 朝鲜田制/财政/开国；估算与争议。

### reachability
- **rarity**: common
- **basis**: 1392年入场即具备条件（new-dynasty/land-reform）
- **path**: seat.northeast-asia.joseon 1392 初始思潮
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## current.joseon.sadae-ming
- **id**: current.joseon.sadae-ming

### context
- **region**: OZ-02
- **era**: B3
- **year**: 1392
- **band_id**: B3
- **seat**: seat.northeast-asia.joseon
- **society**: 朝鲜王朝/士大夫/使臣
- **conditions**: fact.joseon.new-dynasty；fact.joseon.ming-tribute
- **carriers**: actor.joseon.crown；actor.joseon.literati；使臣/礼曹
- **local_name**: 事大—慕华
- **gloss**: 今语注：以对明朝的事大/册封/朝贡/慕华（学习明制/儒学/礼制/书籍）为对外—正统框架；朝鲜有自主/北伐/对清/实学等不同立场；不是“朝贡体系”单线或现代民族/国家观念。

### claims
- **authority**: 明/清册封/正朔；朝鲜国王受册封/称臣；士大夫以“事大/慕华”论证正统/安全。
- **obligation**: 朝贡/方物/使行/迎诏/礼制；朝鲜承担贡物/使行/劳役；明朝/清朝回赐/册封/安全/贸易。
- **wealth_labor**: 贡物/方物/使行贸易/回赐；书籍/儒学/制度/技术/白银/人参/布/马；朝鲜财政/使行负担/商人获利。
- **family_gender**: 使行/家族/士大夫/文官身份；女性/流亡/被掳者（壬辰/丙子）在战争/和议中受牵连；不是现代国民/性别。
- **sacred_ritual**: 册封/正朔/礼制/文庙/儒学；明朝/清朝/朝鲜的礼仪/祭祀/尊明；不涉现代国家/教团关系。
- **membership**: 朝鲜朝鲜王朝/士大夫/使臣/国王；明朝/清朝为宗主；女真/日本/倭寇/对马/琉球/列强为并存/威胁；朝鲜人/被掳者/移民。

### derived_from
- **tradition_refs**: tradition.joseon.kingly-virtue；tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.ancestor-rites；term.early.customary-law
- **text_refs**: 《朝鲜王朝实录》请封/朝贡；使行录；《春秋》/《惩毖录》
- **triggering_facts**: 1392年李成桂即位/请封；1393年明赐国号“朝鲜”；1401年明册封太宗；壬辰明援朝/丙子事清
- **linked_traditions**: tradition.joseon.kingly-virtue；tradition.joseon.neoconfucian；tradition.joseon.ritual
- **carriers**: actor.joseon.crown；使臣/礼曹/司译院；actor.joseon.literati；actor.joseon.merchants（使行贸易）
- **organizations**（3 项）

### 礼曹/司译院/使行
- **name**: 礼曹/司译院/使行

### 议政府/国王
- **name**: 议政府/国王

### 士大夫/使臣
- **name**: 士大夫/使臣
- **institutions**（3 项）

### 册封/朝贡/使行
- **name**: 册封/朝贡/使行

### 礼曹/司译院
- **name**: 礼曹/司译院

### 科举/成均馆
- **name**: 科举/成均馆
- **channels**（4 项）

### 使行/朝贡/请封
- **name**: 使行/朝贡/请封

### 礼制/文庙/儒学/书籍
- **name**: 礼制/文庙/儒学/书籍

### 使行贸易/走私
- **name**: 使行贸易/走私

### 使行录/文集
- **name**: 使行录/文集
- **patrons**（2 项）

### 国王/士大夫/使臣
- **name**: 国王/士大夫/使臣

### 明朝/清朝（册封/回赐）
- **name**: 明朝/清朝（册封/回赐）
- **actions**（4 项）

### 请封/朝贡/使行
- **name**: 请封/朝贡/使行

### 学习明制/儒学/礼制
- **name**: 学习明制/儒学/礼制

### 壬辰请援/丙子事清
- **name**: 壬辰请援/丙子事清

### 后期北伐/小中华/开化/自主
- **name**: 后期北伐/小中华/开化/自主
- **texts_slogans**: 事大/慕华；请封/朝贡；小中华/北伐（丙子后）；尊明/排清（部分）

### stance_to
- **relation**: 册封/朝贡/使行贸易；女真/日本/倭寇/对马/琉球/列强并存
- **goal**: 支持“事大—文治—安民”目标
- **policy**: 支持朝贡/使行/明制学习；条件性支持北伐/备倭/开化
- **allies**（3 项）

### actor.joseon.crown
- **name**: actor.joseon.crown

### actor.joseon.literati
- **name**: actor.joseon.literati

### 明朝/清朝（册封者，条件性）
- **name**: 明朝/清朝（册封者，条件性）
- **opponents**（3 项）

### 女真/后金/清（丙子前/后部分）
- **name**: 女真/后金/清（丙子前/后部分）

### 日本/倭寇/对马（竞争/战争）
- **name**: 日本/倭寇/对马（竞争/战争）

### 北伐/自主/实学/开化（部分批评）
- **name**: 北伐/自主/实学/开化（部分批评）
- **co_optation**（1 项）

### co_optation
- **note**: 以册封/回赐/贸易/儒学/明制吸纳朝鲜国王/士大夫；朝鲜以“慕华/小中华”自我定位。
- **factions**（3 项）

### 事大/慕华派（士大夫/国王）
- **name**: 事大/慕华派（士大夫/国王）

### 北伐/小中华（丙子后部分士林）
- **name**: 北伐/小中华（丙子后部分士林）

### 实学/北学/开化/斥邪（后期）
- **name**: 实学/北学/开化/斥邪（后期）
- **recent_evidence**: 1392年李成桂即位后向明朝请封/请国号；1393年明赐国号“朝鲜”；1401年明册封太宗。；1592—98壬辰：明朝援朝；1636—37丙子：朝鲜战败事清；朝鲜士林“小中华/北伐”意识。；1876江华岛/开港；1894甲午/1897大韩帝国称帝；朝贡/册封体系终结（1895甲午）。
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.ming-tribute
- **cannot_if**: fact.joseon.new-dynasty.absent

### status
- **state**: 有组织/国家主导：请封/朝贡/使行/礼曹/司译院；士大夫“慕华/小中华”；对清/日本/女真/列强/开化有不同立场；非全民/非唯一
- **evidence**: 《朝鲜王朝实录》；使行录；Seth 2010。
- **sources**（2 项）

### 《朝鲜王朝实录》；《惩毖录》；使行录
- **label**: 《朝鲜王朝实录》；《惩毖录》；使行录
- **type**: primary
- **note**: 事大/朝贡/壬辰/丙子；朝鲜士大夫视角。

### Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **label**: Seth 2010; Cumings 1997; Lee Ki-baik 1984
- **type**: secondary
- **note**: 朝鲜对外关系/小中华/近代转型。

### reachability
- **rarity**: common
- **basis**: 1392年入场即具备条件（new-dynasty/ming-tribute）
- **path**: seat.northeast-asia.joseon 1392 初始思潮
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1392；1897

## current.joseon.silhak
- **id**: current.joseon.silhak

### context
- **region**: OZ-02
- **era**: B4
- **year**: 1700
- **band_id**: B4
- **seat**: seat.northeast-asia.joseon
- **society**: 朝鲜王朝后期实学者/士林
- **conditions**: fact.joseon.learning-reforms；fact.joseon.faction-strife
- **carriers**: 实学者/士林；书院/士大夫；对清使行/北学
- **local_name**: 实学—经世致用
- **gloss**: 今语注：18世纪朝鲜实学者（柳馨远/李瀷/朴趾源等）以经世/利用厚生/田制/吏治/工商业/对清交流回应社会危机；不是现代经济发展或社会改造方案。

### claims
- **authority**: 以先王/圣人/经世/实理为本，批评空谈性理/门阀/党争；士大夫/国王改革；不是现代民主/分权。
- **obligation**: 士大夫经世/牧民/改革；国家均田/薄赋/吏治/商业/工匠；农民/奴婢/贱民处境需改善（有限）。
- **wealth_labor**: 田制/均田/限田/利用厚生/工商业/货币/市场；批评高利贷/兼并/奢侈；不反私有财产总体。
- **family_gender**: 多沿宗法/家庭/身份；部分实学者批评奴婢/门阀/婚姻/女性境遇（有限）；不是现代性别平等。
- **sacred_ritual**: 经世/实理/儒学/礼制；多不反性理学总体；批评空谈/异端；不涉现代政教制度。
- **membership**: 士大夫/士林/实学者；商人/工匠/农民/奴婢/贱民被纳入经世视野（有限）；女性/贱民仍受限。

### derived_from
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.minben；term.early.reform-fa；term.early.customary-law
- **text_refs**: 柳馨远《磻溪随录》；李瀷《星湖僿说》；朴趾源《热河日记》；《经国大典》/朝鲜后期制度
- **triggering_facts**: 党争/士祸/门阀；壬辰/丙子后社会/财政危机；18世纪对清使行/北学/西学接触；田制/奴婢/商业问题
- **linked_traditions**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **carriers**: 实学者/士林；书院/士大夫；对清使行/北学；部分国王/改革官僚
- **organizations**（3 项）

### 书院/士林
- **name**: 书院/士林

### 实学者网络
- **name**: 实学者网络

### 对清使行/北学
- **name**: 对清使行/北学
- **institutions**（2 项）

### 书院/科举（批评/利用）
- **name**: 书院/科举（批评/利用）

### 士大夫/国家
- **name**: 士大夫/国家
- **channels**（3 项）

### 著作/经世书/文集
- **name**: 著作/经世书/文集

### 对清使行/北学/西学
- **name**: 对清使行/北学/西学

### 书院讲学/士林
- **name**: 书院讲学/士林
- **patrons**（2 项）

### 士林/实学者
- **name**: 士林/实学者

### 部分国王/改革官僚
- **name**: 部分国王/改革官僚
- **actions**（3 项）

### 著书/经世/改革论
- **name**: 著书/经世/改革论

### 对清交流/北学
- **name**: 对清交流/北学

### 批评党争/门阀/奴婢/田制
- **name**: 批评党争/门阀/奴婢/田制
- **texts_slogans**: 经世致用/利用厚生；均田/限田/薄赋；北学/对清交流；实理/实学

### stance_to
- **relation**: 批评/改革田制/奴婢/门阀/商业；有限改善农民/奴婢/贱民
- **goal**: 支持“经世—安民—改革”目标（条件性）
- **policy**: 支持田制/税制/吏治/商业改革（条件性）；反对空谈/党争
- **allies**（2 项）

### 部分士林/实学者
- **name**: 部分士林/实学者

### 部分国王/改革官僚
- **name**: 部分国王/改革官僚
- **opponents**（3 项）

### 门阀/党争既得利益
- **name**: 门阀/党争既得利益

### 空谈性理/守旧士林
- **name**: 空谈性理/守旧士林

### 抑商/重农正统（部分）
- **name**: 抑商/重农正统（部分）
- **repression**（1 项）

### repression
- **note**: 实学多经著作/批评/局部改革；非组织化运动；部分被边缘化/未仕；19世纪斥邪/开化/近代改革受其影响。
- **co_optation**（1 项）

### co_optation
- **note**: 国家/士林吸纳部分实学/经世/北学；实学者多仍为士大夫；不是现代政党/群众运动。
- **factions**（3 项）

### 经世/利用厚生派
- **name**: 经世/利用厚生派

### 北学派/对清交流
- **name**: 北学派/对清交流

### 性理学守旧/斥邪（批评）
- **name**: 性理学守旧/斥邪（批评）
- **recent_evidence**: 18世纪柳馨远《磻溪随录》/李瀷《星湖僿说》/朴趾源《热河日记》（1780）等；对田制/奴婢/商业/党争/对清交流的讨论。；19世纪实学/斥邪/开化/甲午改革/近代转型；实学不是现代“资本主义/现代化”。
- **appears_if**: fact.joseon.learning-reforms；fact.joseon.faction-strife
- **cannot_if**: fact.joseon.learning-reforms.absent

### status
- **state**: 士林/著作/局部改革；非组织化群众运动；条件性（1392入场时不生成）
- **evidence**: 实学著作；《朝鲜王朝实录》后期；Seth 2010。
- **sources**（2 项）

### 柳馨远《磻溪随录》；李瀷《星湖僿说》；朴趾源《热河日记》
- **label**: 柳馨远《磻溪随录》；李瀷《星湖僿说》；朴趾源《热河日记》
- **type**: primary
- **note**: 实学/经世/利用厚生/对清交流；士大夫视角。

### Palais 1996; Seth 2010; Lee Ki-baik 1984
- **label**: Palais 1996; Seth 2010; Lee Ki-baik 1984
- **type**: secondary
- **note**: 朝鲜后期社会/实学/改革。

### reachability
- **rarity**: rare
- **basis**: 18世纪；1392入场条件 fact.joseon.learning-reforms=false，不自动生成
- **path**: 需后期条件（实学/党争/对清交流）置真；seat year_window [1700,1897]
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1700；1897
- **notes**: 条件性思潮；不在初始 current_refs。避免“实学=现代资本主义/现代化”倒投。

## current.joseon.wijeong-cheoksa
- **id**: current.joseon.wijeong-cheoksa

### context
- **region**: OZ-02
- **era**: B5
- **year**: 1860
- **band_id**: B5
- **seat**: seat.northeast-asia.joseon
- **society**: 朝鲜王朝后期士林/乡绅/民众
- **conditions**: fact.joseon.late-foreign-pressure
- **carriers**: 士林/乡绅；乡约/书院；民众/义兵（后期）
- **local_name**: 卫正斥邪—斥洋斥倭
- **gloss**: 今语注：19世纪朝鲜士林/乡绅/民众以“卫正斥邪”捍卫性理学/礼制正统，排斥天主教/西势/日本/洋倭；不是现代民族/国家观念或排外本质。

### claims
- **authority**: 以性理学/礼制/圣贤之道/国王/士林正统；反天主教/西学/日本/洋倭；不是现代国家/民族。
- **obligation**: 守礼/斥邪/卫正；士林/乡绅领导；民众保身/保乡/斥倭；对教民/开化派/日本排斥。
- **wealth_labor**: 重农/抑商/斥奢侈/反白银/洋货（部分）；保护乡约/田产；不涉现代经济。
- **family_gender**: 宗法/礼制/家庭/贞顺；反天主教（因其祭祀/婚姻/男女观）；女性受礼教/排斥/保护（有限）。
- **sacred_ritual**: 性理学/礼制/祭祀/文庙/乡约；斥天主教/西学/异端；不是现代政教制度。
- **membership**: 士林/乡绅/良人民众/国王/朝鲜；（部分）教民/开化派/日本/洋人/倭为异端/敌人；女性/奴婢/贱民受限/被动员。

### derived_from
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites
- **text_refs**: 《卫正斥邪论》? no — 斥邪纶音/士林上疏；《朝鲜王朝实录》后期；天主教/西学批判文献
- **triggering_facts**: 天主教1784/辛酉迫害1801；西势/洋扰/法国/美国/日本；1876江华岛/开港；士林/乡约/民众反外
- **linked_traditions**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **carriers**: 士林/乡绅；乡约/书院；民众/义兵（后期）；部分国王/官府
- **organizations**（3 项）

### 士林/书院/乡约
- **name**: 士林/书院/乡约

### 地方乡绅/宗族
- **name**: 地方乡绅/宗族

### 义兵/民众（后期）
- **name**: 义兵/民众（后期）
- **institutions**（2 项）

### 书院/乡约/宗族
- **name**: 书院/乡约/宗族

### 礼曹/地方官（部分）
- **name**: 礼曹/地方官（部分）
- **channels**（3 项）

### 上疏/斥邪纶音/檄文
- **name**: 上疏/斥邪纶音/檄文

### 乡约/讲学/宗族
- **name**: 乡约/讲学/宗族

### 义兵/民众动员
- **name**: 义兵/民众动员
- **patrons**（1 项）

### 士林/乡绅/部分王室
- **name**: 士林/乡绅/部分王室
- **actions**（3 项）

### 上疏/斥邪/卫正
- **name**: 上疏/斥邪/卫正

### 反天主教/西势/日本
- **name**: 反天主教/西势/日本

### 乡约/义兵/保乡
- **name**: 乡约/义兵/保乡
- **texts_slogans**: 卫正斥邪；斥洋斥倭；尊中华/守正统（后期）；保乡/义兵（部分）

### stance_to
- **relation**: 保护性理学/礼制/乡约/宗族；反对教民/开化/日本/西势
- **goal**: 支持“卫正—守礼—保乡”目标（条件性）
- **policy**: 反对开港/条约/天主教/改革；部分支持义兵/斥邪
- **allies**（2 项）

### 部分士林/乡绅/王室
- **name**: 部分士林/乡绅/王室

### 乡约/宗族/民众（条件性）
- **name**: 乡约/宗族/民众（条件性）
- **opponents**（3 项）

### 天主教徒/教民
- **name**: 天主教徒/教民

### 开化派/改革官僚
- **name**: 开化派/改革官僚

### 日本/西势/列强
- **name**: 日本/西势/列强
- **repression**（1 项）

### repression
- **note**: 斥邪/迫害教民（1801辛酉/1866丙寅/1871辛未等）；官府/士林/民众暴力；同时受日本/列强/开化派压制。
- **co_optation**（1 项）

### co_optation
- **note**: 王室/士林以斥邪/卫正动员士林/民众；部分开化派/斥邪派后来转向开化/民族运动；不是铁板。
- **factions**（3 项）

### 士林/乡绅斥邪派
- **name**: 士林/乡绅斥邪派

### 开化派/改革派（反对）
- **name**: 开化派/改革派（反对）

### 民众义兵/东学（后期，部分重叠/分歧）
- **name**: 民众义兵/东学（后期，部分重叠/分歧）
- **recent_evidence**: 1784年天主教传入朝鲜；1801辛酉迫害；1866丙寅迫害；1871辛未洋扰/斥邪。；1876江华岛开港；1880s开化派/甲申/甲午改革；1894东学起义；卫正斥邪/斥倭洋在士林/民众中持续。；1895乙未事变/断发令/1897大韩帝国；卫正斥邪/开化/民族运动交错。
- **appears_if**: fact.joseon.late-foreign-pressure
- **cannot_if**: fact.joseon.late-foreign-pressure.absent

### status
- **state**: 士林/乡绅/地方/民众动员；非现代政党/群众运动；条件性（1392入场时不生成）
- **evidence**: 《朝鲜王朝实录》后期；斥邪纶音/士林上疏；Cumings 1997。
- **sources**（2 项）

### 《朝鲜王朝实录》后期；斥邪纶音/士林上疏；天主教/西学批判文献
- **label**: 《朝鲜王朝实录》后期；斥邪纶音/士林上疏；天主教/西学批判文献
- **type**: primary
- **note**: 卫正斥邪/斥洋倭；士林/王室视角；对教民/开化派/日本有强烈立场。

### Cumings 1997; Seth 2010
- **label**: Cumings 1997; Seth 2010
- **type**: secondary
- **note**: 朝鲜后期/开港/近代；斥邪/开化/民族运动。

### reachability
- **rarity**: rare
- **basis**: 19世纪；1392入场条件 fact.joseon.late-foreign-pressure=false，不自动生成
- **path**: 需后期条件（西势/日本/开港/天主教）置真；seat year_window [1850,1897]
- **seat_refs**: seat.northeast-asia.joseon
- **year_window**: 1850；1897
- **notes**: 条件性思潮；不在初始 current_refs。不把斥邪=现代民族主义/排外本质化。
- **programs**（5 项）

## programs
- **program_id**: program.joseon.confucian-state
- **emic_name**: 性理之学—科举—礼制
- **gloss**: 今语注：以程朱学/科举/学校/礼制/斥佛/事大重组国家/士风/社会；不是现代政治教义/国家建设。
- **source_current_refs**: current.joseon.neoconfucian-order；current.joseon.sadae-ming
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual；tradition.joseon.kingly-virtue
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **diagnosis**: 高丽末权臣/寺院/豪强/佛教/礼制失序；新朝需以性理学/礼制/科举/事大重建士大夫/王权/社会秩序。
- **claims**: 以程朱学/性理学为正统，斥佛教/异端；以科举/成均馆/乡校养士；以礼制/乡约/宗族正风俗；以事大明朝/册封/朝贡获得对外正统/安全；以台谏/经筵/清议谏诤王权/勋旧
- **goals**（3 项）

### goals
- **claim**: 以性理学/科举/学校/礼制整饬士风/官僚/社会
- **priority**: 首要
- **note**: 1392年后；成均馆/乡校/经筵/台谏；后书院/乡约/宗族。

### goals
- **claim**: 斥佛/抑寺刹/正风俗
- **priority**: 高
- **note**: 1392年后；郑道传《佛氏杂辨》（1398）；夺寺田/寺刹奴婢；王室/民间信仰仍延续。

### goals
- **claim**: 事大明朝/学习明制/儒学/礼制
- **priority**: 高
- **note**: 请封/朝贡/使行；不是唯一对外框架。
- **means**（3 项）

### means
- **means**: 科举/成均馆/乡校/书院
- **conditions**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **note**: 取士/教养/士林网络。

### means
- **means**: 礼制/乡约/宗族/家礼
- **conditions**: fact.joseon.confucian-literate
- **note**: 16世纪后扩展；女性/奴婢/贱民受限。

### means
- **means**: 经筵/台谏/上疏/清议
- **conditions**: fact.joseon.new-dynasty
- **note**: 士大夫谏诤/党争/士祸。

### timetable
- **order**: 1392开国/性理学/科举/礼制；1398《佛氏杂辨》/斥佛；15世纪经国大典（1485）/成均馆/乡校；16世纪书院/乡约/士祸/党争
- **horizons**（3 项）

#### horizons
- **year**: 1392
- **note**: 开国

#### horizons
- **year**: 1398
- **note**: 斥佛

#### horizons
- **year**: 1485
- **note**: 经国大典
- **note**: 非自动；士祸/党争/战争/实学/斥邪/开化会改变。
- **supporters**: actor.joseon.crown（文治/性理学）；actor.joseon.literati；actor.joseon.local-officials（守令/乡校）
- **bearers**: actor.joseon.literati；成均馆/乡校/书院儒者；经筵/台谏士大夫
- **organizations**（3 项）

### 成均馆/乡校/书院
- **name**: 成均馆/乡校/书院

### 议政府/六曹/台谏/经筵
- **name**: 议政府/六曹/台谏/经筵

### 乡约/宗族/士林
- **name**: 乡约/宗族/士林
- **patrons**（2 项）

### 国王/王室
- **name**: 国王/王室

### 士大夫/宗族/地方
- **name**: 士大夫/宗族/地方
- **beneficiaries**: 士大夫/士林；国王/王权（文治/正统）；宗族/乡绅/地方精英
- **burden_bearers**: actor.joseon.peasants；actor.joseon.slaves；佛教僧侣/寺院/信众（斥佛）；女性/庶孽/贱民（礼法/身份排除）
- **opponents**: 勋旧/外戚/武臣（争权）；寺院/佛教/巫俗（斥佛）；士林内部派别（党争）；实学/阳明学/开化（后期批评）
- **rivals**: actor.joseon.gentry-temples（寺院/豪强）；王权/勋旧（士祸）；实学/斥邪/开化（后期）

### relations_to_RGP
- **R**: relation.joseon.land-tax；relation.joseon.gentry；relation.joseon.slave
- **G**: goal.joseon.order
- **P**: policy.joseon.civil-exam；policy.joseon.hyangyak；policy.joseon.gyotian

### conditions
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **note**: 1392年条件满足。
- **evidence_refs**（1 项）

### ev.program.joseon.confucian
- **id**: ev.program.joseon.confucian
- **statement**: 1392年后性理学/科举/礼制/斥佛/事大；经国大典（1485）；书院/乡约/士祸/党争（16世纪）。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》；Deuchler 1992
- **status**: organized

### provenance
- **period**: 1392—1897
- **era_band**: B3
- **year_start**: 1392
- **year_end**: 1897
- **region**: OZ-02
- **notes**: 不是“儒家专制/静态”；士林/党争/士祸/实学/斥邪/开化显示内部张力。

## programs
- **program_id**: program.joseon.land-reform
- **emic_name**: 科田法—田制改革
- **gloss**: 今语注：以科田法（1391）/量田/收租/抑豪强/寺田改革建立田税/财政/功臣/士大夫受田基础；不是现代土地改革运动或公有制。
- **source_current_refs**: current.joseon.land-reform
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.reform-fa；term.early.minben；term.early.customary-law
- **diagnosis**: 高丽末田庄/寺院/豪强兼并/隐占/漏税/财政/军役危机；新朝需重整田制/税基/功臣/士大夫回报。
- **claims**: 量田/科田/收租/田税；抑豪强/寺院隐占；以科田/职田/俸禄回报功臣/士大夫；安民/均赋话语（有限）；农民/奴婢/贱民仍承担；以户曹/守令/乡吏执行；量田/田籍
- **goals**（3 项）

### goals
- **claim**: 推行科田法/田制改革，重整田税/收租
- **priority**: 首要
- **note**: 1391—1392；京畿科田/国家收租；后量田/职田/大同法。

### goals
- **claim**: 抑制豪强/寺院隐占/漏税，扩大国家税基
- **priority**: 高
- **note**: 条件性阻力；地方执行走样。

### goals
- **claim**: 以科田/官职回报功臣/士大夫，换取支持
- **priority**: 高
- **note**: 开国功臣/士大夫；长期土地集中/财政压力。
- **means**（3 项）

### means
- **means**: 量田/田籍/收租/科田
- **conditions**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **note**: 户曹/守令/乡吏。

### means
- **means**: 抑豪强/寺院/隐占/奴婢辨正
- **conditions**: fact.joseon.land-reform
- **note**: 条件性；豪强/寺院/乡吏抗拒。

### means
- **means**: 科田/职田/俸禄/免役
- **conditions**: fact.joseon.new-dynasty
- **note**: 回报功臣/士大夫。

### timetable
- **order**: 1391科田法；1392开国/沿用；1400s量田/户牌；15世纪职田/科田调整；1608大同法
- **horizons**（3 项）

#### horizons
- **year**: 1391
- **note**: 科田法

#### horizons
- **year**: 1409
- **note**: 户牌/量田

#### horizons
- **year**: 1608
- **note**: 大同法
- **note**: 非自动；豪强/寺院/战争/党争/改革会改变。
- **supporters**: actor.joseon.crown；actor.joseon.literati（改革士大夫）；actor.joseon.local-officials（执行，条件性）
- **bearers**: actor.joseon.literati；户曹/守令/乡吏；actor.joseon.local-officials
- **organizations**（3 项）

### 户曹/守令/乡厅
- **name**: 户曹/守令/乡厅

### 议政府/六曹
- **name**: 议政府/六曹

### 士大夫/功臣
- **name**: 士大夫/功臣
- **patrons**（1 项）

### 国王/开国功臣/士大夫
- **name**: 国王/开国功臣/士大夫
- **beneficiaries**: actor.joseon.crown；actor.joseon.literati（功臣/士大夫受田/俸禄）；国家财政/军役
- **burden_bearers**: actor.joseon.peasants；actor.joseon.slaves；actor.joseon.gentry-temples（被夺田/抑刹，部分）
- **opponents**: actor.joseon.gentry-temples（豪强/寺院隐占）；高丽旧贵族/勋旧（利益受损）；乡吏/地方势力（执行走样）
- **rivals**: actor.joseon.gentry-temples；士林/党争/实学（后期改革论）

### relations_to_RGP
- **R**: relation.joseon.land-tax；relation.joseon.gentry；relation.joseon.slave
- **G**: goal.joseon.order
- **P**: policy.joseon.gyotian

### conditions
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **note**: 1392年条件满足。
- **evidence_refs**（1 项）

### ev.program.joseon.land
- **id**: ev.program.joseon.land
- **statement**: 1391年科田法/田制改革；1392年后沿用/调整；量田/收租/抑豪强/寺田；1608大同法。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《经国大典》；Palais 1996
- **status**: organized

### provenance
- **period**: 1391—1897
- **era_band**: B3
- **year_start**: 1391
- **year_end**: 1897
- **region**: OZ-02

## programs
- **program_id**: program.joseon.sadae-ming
- **emic_name**: 事大—慕华
- **gloss**: 今语注：以对明朝（后清）的事大/册封/朝贡/使行/慕华（明制/儒学/礼制/书籍）为对外正统/安全/交流框架；不是现代“朝贡体系”单线或民族/国家观念。
- **source_current_refs**: current.joseon.sadae-ming
- **tradition_refs**: tradition.joseon.kingly-virtue；tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.ancestor-rites；term.early.customary-law
- **diagnosis**: 新朝需明朝册封/国号/安全/正统；高丽—明朝关系/女真/倭寇/日本/对马/北方边疆；士大夫慕华/明制/儒学。
- **claims**: 请封/朝贡/使行/迎诏；以明朝册封/正朔为对外正统；学习明制/儒学/礼制/书籍；以“慕华/小中华”自我定位；以朝贡/使行贸易/回赐获取货物/白银/信息/安全；对女真/倭寇/日本/对马/北方边疆自主/备御
- **goals**（3 项）

### goals
- **claim**: 获得/维持明朝（后清）册封/国号/朝贡关系
- **priority**: 首要
- **note**: 1392请封/1393国号“朝鲜”/1401明册封太宗；丙子后事清。

### goals
- **claim**: 学习明制/儒学/礼制/书籍；以“小中华”自我定位
- **priority**: 高
- **note**: 士大夫/使臣；丙子后“小中华/北伐”意识。

### goals
- **claim**: 以对女真/倭寇/日本/对马/北方边疆的自主/备御守护朝鲜
- **priority**: 高
- **note**: 15世纪四郡六镇/对马/倭寇；壬辰/丙子；不是唯一朝贡框架。
- **means**（3 项）

### means
- **means**: 请封/朝贡/使行/礼曹/司译院
- **conditions**: fact.joseon.new-dynasty；fact.joseon.ming-tribute
- **note**: 国家/使臣；使行贸易/私贸。

### means
- **means**: 慕华/学习明制/儒学/礼制/书籍
- **conditions**: fact.joseon.confucian-literate
- **note**: 士大夫/成均馆/科举；不是照搬。

### means
- **means**: 对女真/倭寇/日本/对马/北方边疆的军事/外交/贸易
- **conditions**: fact.joseon.new-dynasty
- **note**: 四郡六镇/对马/倭寇/壬辰；自主/战争/贸易并存。

### timetable
- **order**: 1392请封/1393国号“朝鲜”；1401明册封太宗；15世纪四郡六镇/对马/倭寇；1592—98壬辰/明援朝；1636—37丙子/事清；1876开港/1894甲午/1897大韩帝国
- **horizons**（3 项）

#### horizons
- **year**: 1392
- **note**: 请封

#### horizons
- **year**: 1592
- **note**: 壬辰

#### horizons
- **year**: 1636
- **note**: 丙子
- **note**: 非单向/非和平；战争/贸易/文化/朝贡并存。
- **supporters**: actor.joseon.crown；actor.joseon.literati；使臣/礼曹/司译院；actor.joseon.merchants（使行贸易）
- **bearers**: actor.joseon.crown；使臣/礼曹/司译院；actor.joseon.literati
- **organizations**（3 项）

### 礼曹/司译院/使行
- **name**: 礼曹/司译院/使行

### 议政府/国王
- **name**: 议政府/国王

### 士大夫/使臣
- **name**: 士大夫/使臣
- **patrons**（2 项）

### 国王/士大夫/使臣
- **name**: 国王/士大夫/使臣

### 明朝/清朝（册封/回赐）
- **name**: 明朝/清朝（册封/回赐）
- **beneficiaries**: actor.joseon.crown（正统/安全）；actor.joseon.literati（明制/儒学/礼制）；actor.joseon.merchants（使行贸易）
- **burden_bearers**: actor.joseon.peasants（贡物/使行/战争）；actor.joseon.slaves；使行/驿路/沿途百姓
- **opponents**: 女真/后金/清（丙子前/后部分）；日本/倭寇/对马（竞争/战争）；北伐/自主/实学/开化（部分批评）
- **rivals**: 日本/女真/清/列强；朝鲜内部北伐/自主/开化/斥邪

### relations_to_RGP
- **R**: relation.joseon.ming-tribute；relation.joseon.land-tax
- **G**: goal.joseon.order
- **P**: policy.joseon.civil-exam

### conditions
- **appears_if**: fact.joseon.new-dynasty；fact.joseon.ming-tribute
- **note**: 1392年条件满足。
- **evidence_refs**（1 项）

### ev.program.joseon.sadae
- **id**: ev.program.joseon.sadae
- **statement**: 1392请封/1393国号“朝鲜”/1401明册封太宗；朝贡/使行/慕华；壬辰明援朝/丙子事清；1876开港/1894甲午。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《惩毖录》；Seth 2010
- **status**: organized

### provenance
- **period**: 1392—1897
- **era_band**: B3
- **year_start**: 1392
- **year_end**: 1897
- **region**: OZ-02

## programs
- **program_id**: program.joseon.silhak
- **emic_name**: 实学—经世致用
- **gloss**: 今语注：18世纪实学者以经世/利用厚生/田制/吏治/商业/对清交流回应社会/财政/党争危机；不是现代经济发展/社会改造纲领。
- **source_current_refs**: current.joseon.silhak
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.minben；term.early.reform-fa；term.early.customary-law
- **diagnosis**: 党争/士祸/门阀/空谈性理；田制/奴婢/财政/商业/民生危机；对清交流/北学/西学接触；需要经世/实理/改革。
- **claims**: 经世致用/利用厚生；批评空谈性理/党争/门阀；田制/均田/限田/薄赋/吏治/商业/工匠改革；对清交流/北学/吸收西学/技术（有限）；改善农民/奴婢/贱民/女性处境（有限/不彻底）
- **goals**（3 项）

### goals
- **claim**: 以经世/实理/田制/吏治/商业改革回应社会/财政危机
- **priority**: 首要
- **note**: 柳馨远/李瀷/朴趾源等；非组织化/非群众运动。

### goals
- **claim**: 批评党争/门阀/空谈性理/奴婢/奢侈；有限改革
- **priority**: 高
- **note**: 士大夫内部批评；不反性理学总体/不反君主制。

### goals
- **claim**: 对清交流/北学/西学/技术；经世/利用厚生
- **priority**: 中
- **note**: 对清使行/北学/初步西学；不是现代“开放/现代化”。
- **means**（3 项）

### means
- **means**: 著作/经世书/书院讲学/士林网络
- **conditions**: fact.joseon.learning-reforms
- **note**: 非组织化；士大夫/实学者。

### means
- **means**: 对清使行/北学/西学/技术
- **conditions**: fact.joseon.learning-reforms
- **note**: 18世纪；有限；不是全盘西化。

### means
- **means**: 局部改革/批评/经世方案
- **conditions**: fact.joseon.learning-reforms
- **note**: 多未全面实施；影响19世纪斥邪/开化/近代改革。

### timetable
- **order**: 18世纪实学著作/北学；19世纪斥邪/开化/甲午改革/近代转型
- **horizons**（3 项）

#### horizons
- **year**: 1700
- **note**: 实学

#### horizons
- **year**: 1780
- **note**: 热河日记

#### horizons
- **year**: 1894
- **note**: 甲午改革
- **note**: 条件性；1392入场不生成。
- **supporters**: 实学者/士林；部分国王/改革官僚；对清使行/北学
- **bearers**: 实学者/士林；书院/士大夫；对清使行/北学
- **organizations**（3 项）

### 书院/士林
- **name**: 书院/士林

### 实学者网络
- **name**: 实学者网络

### 对清使行/北学
- **name**: 对清使行/北学
- **patrons**（2 项）

### 士林/实学者
- **name**: 士林/实学者

### 部分国王/改革官僚
- **name**: 部分国王/改革官僚
- **beneficiaries**: 士林/实学者；国家/财政（有限）；农民/奴婢/贱民（有限/不彻底）
- **burden_bearers**: actor.joseon.peasants；actor.joseon.slaves；门阀/党争既得利益（被批评）
- **opponents**: 门阀/党争既得利益；空谈性理/守旧士林；抑商/重农正统（部分）
- **rivals**: 性理学守旧/斥邪（批评/竞争）；开化/近代改革（部分继承/分歧）

### relations_to_RGP
- **R**: relation.joseon.land-tax；relation.joseon.slave；relation.joseon.gentry
- **G**: goal.joseon.order
- **P**: policy.joseon.daedong；policy.joseon.civil-exam

### conditions
- **appears_if**: fact.joseon.learning-reforms；fact.joseon.faction-strife
- **note**: 18世纪；1392入场条件 false，不生成。
- **evidence_refs**（1 项）

### ev.program.joseon.silhak
- **id**: ev.program.joseon.silhak
- **statement**: 柳馨远《磻溪随录》/李瀷《星湖僿说》/朴趾源《热河日记》（1780）；实学/经世/利用厚生/北学；19世纪开化/近代改革受其影响。
- **evidence_status**: attested
- **source_refs**: 实学著作；Palais 1996；Seth 2010
- **status**: emergent

### provenance
- **period**: 1700—1897
- **era_band**: B4
- **year_start**: 1700
- **year_end**: 1897
- **region**: OZ-02
- **notes**: 条件性纲领；1392入场不生成；不写“实学=现代化”。

## programs
- **program_id**: program.joseon.wijeong-cheoksa
- **emic_name**: 卫正斥邪
- **gloss**: 今语注：19世纪朝鲜士林/乡绅/民众以卫正斥邪捍卫性理学/礼制正统，排斥天主教/西势/日本/洋倭；不是现代民族/国家观念或排外本质。
- **source_current_refs**: current.joseon.wijeong-cheoksa
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual
- **concept_refs**: term.early.customary-law；term.early.ancestor-rites
- **diagnosis**: 天主教/西学/西势/日本/开港/条约/开化挑战性理学/礼制/朝鲜秩序；士林/乡绅/民众需卫正/斥邪/保乡。
- **claims**: 卫正（性理学/礼制/圣贤之道）/斥邪（天主教/西学/异端）；斥洋/斥倭/反开港/反条约/反侵略；以士林/乡绅/乡约/义兵动员；保乡/保身/保国；反教民/反开化派（部分）；对西方/日本/开化有不同立场
- **goals**（3 项）

### goals
- **claim**: 排斥天主教/西学/西势/日本/洋倭，捍卫性理学/礼制/朝鲜秩序
- **priority**: 首要
- **note**: 1801辛酉/1866丙寅/1871辛未/1876后；士林/乡绅/民众。

### goals
- **claim**: 以乡约/书院/义兵动员士林/乡绅/民众保乡/卫正
- **priority**: 高
- **note**: 地方/义兵；非现代政党/群众运动。

### goals
- **claim**: 反对开港/条约/开化/日本（部分）；有限学习西器/技术（部分开化派/实学）
- **priority**: 中
- **note**: 内部有分歧/转变；不是铁板。
- **means**（3 项）

### means
- **means**: 上疏/斥邪纶音/檄文/讲学
- **conditions**: fact.joseon.late-foreign-pressure
- **note**: 士林/王室/乡绅；非现代报刊/政党。

### means
- **means**: 乡约/书院/宗族/义兵
- **conditions**: fact.joseon.late-foreign-pressure
- **note**: 地方动员/保乡；后期义兵/东学（部分重叠/分歧）。

### means
- **means**: 迫害教民/反开化/反日本（部分暴力）
- **conditions**: fact.joseon.late-foreign-pressure
- **note**: 1801/1866等；不把斥邪浪漫化/不把教民只当受害者/不把斥邪=全民。

### timetable
- **order**: 1784天主教/1801辛酉迫害；1860s西势/丙寅迫害；1876开港/开化；1894东学/甲午改革；1895乙未/1897大韩帝国
- **horizons**（3 项）

#### horizons
- **year**: 1801
- **note**: 辛酉

#### horizons
- **year**: 1866
- **note**: 丙寅

#### horizons
- **year**: 1876
- **note**: 开港
- **note**: 条件性；1392入场不生成。
- **supporters**: 士林/乡绅；部分王室/官府；民众/义兵（后期，部分）
- **bearers**: 士林/乡绅；乡约/书院/宗族；民众/义兵（后期）
- **organizations**（3 项）

### 书院/乡约/士林
- **name**: 书院/乡约/士林

### 宗族/地方乡绅
- **name**: 宗族/地方乡绅

### 义兵/民众（后期）
- **name**: 义兵/民众（后期）
- **patrons**（1 项）

### 士林/乡绅/部分王室
- **name**: 士林/乡绅/部分王室
- **beneficiaries**: 士林/乡绅/王室（正统）；地方宗族/乡约（秩序）
- **burden_bearers**: 天主教徒/教民；开化派/改革官僚；农民/民众（战争/动员）；女性/奴婢/贱民（礼教/身份）
- **opponents**: 天主教徒/教民；开化派/改革官僚；日本/西势/列强
- **rivals**: 开化派/改革派；东学/民众运动（部分重叠/分歧）；日本/列强

### relations_to_RGP
- **R**: relation.joseon.land-tax；relation.joseon.gentry
- **G**: goal.joseon.order
- **P**: policy.joseon.hyangyak

### conditions
- **appears_if**: fact.joseon.late-foreign-pressure
- **note**: 19世纪；1392入场条件 false，不生成。
- **evidence_refs**（1 项）

### ev.program.joseon.wijeong
- **id**: ev.program.joseon.wijeong
- **statement**: 1784天主教/1801辛酉迫害/1866丙寅迫害/1871辛未洋扰/1876开港/1880s开化/1894东学/甲午改革；卫正斥邪/斥洋倭。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》后期；Cumings 1997；Seth 2010
- **status**: emergent

### provenance
- **period**: 1800—1897
- **era_band**: B5
- **year_start**: 1800
- **year_end**: 1897
- **region**: OZ-02
- **notes**: 条件性纲领；1392入场不生成；不把斥邪=现代民族主义/排外本质。
- **goalClusters**（1 项）

## goal.joseon.order
- **id**: goal.joseon.order
- **seat_ref**: seat.northeast-asia.joseon
- **statement**: 以性理之学/科举—礼制整饬士风/官僚/社会，以田制改革（科田法/均赋）安良人小农、抑豪强/寺院隐占，以事大明朝获得册封/安全/明制；同时维持奴婢/良贱/士大夫/王权身份秩序。

### genealogy
- **program_refs**: program.joseon.confucian-state；program.joseon.land-reform；program.joseon.sadae-ming
- **current_refs**: current.joseon.neoconfucian-order；current.joseon.land-reform；current.joseon.sadae-ming
- **tradition_refs**: tradition.joseon.neoconfucian；tradition.joseon.ritual；tradition.joseon.kingly-virtue
- **coalition_interests**: 国王/开国功臣：王权/正统/安全；士大夫：科举/官职/礼制/田产；勋旧/外戚：特权/田产/军权；良人小农：田土/轻赋/治安（有限）；奴婢/贱民：免役/家庭/身份（多被排除）
- **dependencies**: 田税/贡物/徭役/军役的执行；科举/学校/士林/乡约；明朝册封/朝贡/使行；乡吏/守令/地方合作
- **external_pressures**: 豪强/寺院隐占/漏税；女真/倭寇/日本/对马/北方边疆；明朝/清朝的册封/朝贡/战争；农民/奴婢逃亡/抵抗
- **path_dependencies**: 1392年李成桂开国；1391年科田法/田制改革；性理学/科举/礼制/事大；奴婢/良贱/两班身份（15—16世纪固化）
- **supporters**（4 项）

### actor.joseon.crown
- **name**: actor.joseon.crown

### actor.joseon.literati
- **name**: actor.joseon.literati

### actor.joseon.local-officials
- **name**: actor.joseon.local-officials

### actor.joseon.peasants（安民/均赋期待，条件性）
- **name**: actor.joseon.peasants（安民/均赋期待，条件性）
- **payers**（4 项）

### actor.joseon.peasants
- **name**: actor.joseon.peasants

### actor.joseon.slaves
- **name**: actor.joseon.slaves

### actor.joseon.gentry-temples（被夺田/抑刹，部分）
- **name**: actor.joseon.gentry-temples（被夺田/抑刹，部分）

### 佛教僧侣/寺院（斥佛）
- **name**: 佛教僧侣/寺院（斥佛）
- **opponents**（4 项）

### actor.joseon.gentry-temples（豪强/寺院隐占）
- **name**: actor.joseon.gentry-temples（豪强/寺院隐占）

### 高丽旧贵族/勋旧（利益受损）
- **name**: 高丽旧贵族/勋旧（利益受损）

### 士林内部派别/党争
- **name**: 士林内部派别/党争

### 女真/日本/倭寇/清（部分）
- **name**: 女真/日本/倭寇/清（部分）
- **promise**: 革高丽末豪强/寺院/权臣之弊；以科田/均赋安良人小农，以性理学/礼制/科举正士风，以事大明朝保安全；实际有奴婢/贱民/农民/女性/异端的代价与排除。
- **criteria**（5 项）

### criteria
- **who**: 国王/朝廷
- **standard**: 开国/王权/正统/册封/田税/军役

### criteria
- **who**: 士大夫/士林
- **standard**: 性理学/礼制/科举/清议/斥佛

### criteria
- **who**: 良人小农
- **standard**: 田土/田税/徭役/治安

### criteria
- **who**: 奴婢/贱民
- **standard**: 免役/家庭/身份/不被买卖

### criteria
- **who**: 明朝/清朝
- **standard**: 朝贡/册封/使行/礼仪
- **horizon**: 1392—1897（朝鲜王朝）；1897—1910大韩帝国/1910殖民属 W3+
- **tensions**: 性理学/礼制 vs 勋旧/武臣/王权/党争/士祸；田制/均赋 vs 功臣/士大夫/豪强/寺院隐占；良人小农负担 vs 国家/地主/高利贷；奴婢/贱民人身占有 vs 逃亡/免贱/礼仪/制度松动；事大/慕华 vs 自主/北伐/对清/日本/列强；斥佛/性理学正统 vs 王室/民间佛教/巫俗；实学/斥邪/开化对性理学/科举/礼制的批评
- **test_state**: untested
- **reinterpretation_options**: “安民/均赋”可重释为轻徭/限田/大同法/实学改革；“事大”可重释为北伐/小中华/对清交流/开化/自主；“性理学”可重释为实学/斥邪/阳明学/开化（部分）；“礼制/宗法”可被实学/开化/近代改革批评/改造

### deviation_cost
- **coalition**: 勋旧/士林/外戚/王权离心/党争；农民/奴婢抵抗/逃亡；寺院/豪强反弹
- **current**: 性理学/事大/科田正当性受损；士林/国王/使臣被批评
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.joseon.order
- **id**: ev.goal.joseon.order
- **statement**: 1392年开国/科田法/性理学/科举/礼制/事大；15—19世纪士祸/党争/壬辰/丙子/实学/斥邪/开化；奴婢/良贱/农民负担。
- **evidence_status**: attested
- **source_refs**: 《朝鲜王朝实录》；《经国大典》；Deuchler 1992；Palais 1996；Duncan 2000
- **notes**: W0 单 claim 顶层形式（schema 稳定）；不写固定支持度。
- **policyTemplates**（4 项）

## policy.joseon.gyotian
- **id**: policy.joseon.gyotian
- **domain**: land
- **name**: 科田法—田制改革
- **proposed_by**: actor.joseon.crown
- **forum_requirements**: venue.joseon.court
- **vetoes**: 豪强/寺院/旧贵族的抵抗/隐占；乡吏/守令执行走样/包征；功臣/士大夫要求更多科田/免役
- **executors**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials
- **clauses**: 以科田法（1391）/田制改革重整田土/收租/田税；京畿科田/国家收租/抑豪强/寺院隐占。；户曹—守令—乡吏执行量田/田籍/收租；功臣/士大夫科田/职田/俸禄；良人小农/佃农/奴婢承担租税。

### payments
- **who_pays**: actor.joseon.peasants；actor.joseon.slaves；actor.joseon.gentry-temples（被夺田/抑刹，部分）
- **who_benefits**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials
- **unaccounted**: 隐占/漏籍者；女性/儿童/家内劳动；未入册人口
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 量田/田籍/收租/科田分配需时间；地方/豪强/寺院抵抗会拖延。
- **distortion_directions**: 豪强/寺院隐占/漏税/转嫁；乡吏/守令包征/虚报/与豪强合流；功臣/士大夫科田集中/免役扩张→国家税基/小农负担
- **conditions**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **if_no_action**: 豪强/寺院/旧贵族田庄继续，国家税基/军役/财政弱化；小农逃亡/奴婢化；开国联盟因功臣/士大夫未得回报而不稳。
- **reversibility**: 可逆性中等：可调整/废科田/量田/职田/大同法；但田制/税籍/身份/士大夫利益已成形，完全回到高丽末田庄不易。
- **variants**: 科田法（1391）；职田/科田调整（15世纪）；大同法（1608后）；实学/近代田制改革论
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1391—1392开国前后
- **outcome**: 科田法/田制改革推行；功臣/士大夫受田；豪强/寺院隐占受抑；小农田税/徭役继续；执行因地方/豪强抵抗走样。
- **outcome_class**: A（条件具备）
- **sources**: 《朝鲜王朝实录》；《经国大典》；Palais 1996

### cross_context_examples
- **context**: 16—19世纪（党争/战争/隐占）
- **outcome**: 田制/税制反复改革；豪强/寺院/高利贷/战争使小农逃亡/奴婢化；大同法/实学/甲午改革；不是固定结果。
- **outcome_class**: D（条件变化/反噬）
- **sources**: 《朝鲜王朝实录》；Palais 1996；Seth 2010
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.joseon.gyotian
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B3
- **years**: 1391；1897
- **facts**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **note**: 1391—1897；1392入场在行；条件性阻力/走样。
- **sources**（2 项）

### 《朝鲜王朝实录》《经国大典》《高丽史》
- **label**: 《朝鲜王朝实录》《经国大典》《高丽史》
- **note**: 科田法/田制/量田/租税；国家/士大夫视角。

### Palais 1996; Duncan 2000; Lee Ki-baik 1984
- **label**: Palais 1996; Duncan 2000; Lee Ki-baik 1984
- **note**: 田制/财政/开国；估算/争议。
- **notes**: W2 模板；execution 放 in-force clause（clause.joseon.gyotian），模板本身不带 execution/status/inForce。

## policy.joseon.civil-exam
- **id**: policy.joseon.civil-exam
- **domain**: education
- **name**: 科举—成均馆/乡校
- **proposed_by**: actor.joseon.crown
- **forum_requirements**: venue.joseon.court
- **vetoes**: 门阀/党争/士祸/科举舞弊；庶孽/庶民/奴婢/女性被排除（身份限制）；国家/王权干预
- **executors**: actor.joseon.crown；actor.joseon.literati
- **clauses**: 沿用/制度化科举取士；成均馆/乡校/书院教养；经书/礼学/程朱注；科举/门荫/荐举并存。；以科举/学校/礼制/性理学整饬士大夫/官僚；1894甲午改革废科举。

### payments
- **who_pays**: actor.joseon.peasants；actor.joseon.slaves；地方/家庭
- **who_benefits**: actor.joseon.literati；actor.joseon.crown；士大夫/门阀
- **unaccounted**: 庶孽/庶民/奴婢/女性；地方寒门/未入仕者
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 科举/学校/礼制/士林网络需世代；1392年制度细节未全定。
- **distortion_directions**: 门阀/党争/请托/舞弊；科举/书院成为派别/身份再生产；庶孽/庶民/奴婢/女性被排除
- **conditions**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **if_no_action**: 士大夫/官僚补员依赖门荫/荐举/勋旧；性理学/礼制/科举/士林网络弱化；士林/地方精英离心；国家文治/正统受损。
- **reversibility**: 可逆性中等：科举/学校可改革/削弱/1894废科举；但士林/书院/性理学/礼制已深植。
- **variants**: 朝鲜科举/门荫/荐举；成均馆/乡校/书院（16世纪后）；实学/斥邪/开化对科举的批评；1894废科举
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1392—16世纪
- **outcome**: 科举/成均馆/乡校/书院/礼制/性理学扩展；士林/党争/士祸；农民/奴婢/女性被排除。
- **outcome_class**: A（条件具备）
- **sources**: 《朝鲜王朝实录》；Deuchler 1992

### cross_context_examples
- **context**: 18—19世纪（实学/斥邪/开化）
- **outcome**: 科举/性理学受批评；实学/开化/甲午改革；1894废科举；不是线性“进步”。
- **outcome_class**: D（条件变化/批评）
- **sources**: 实学著作；Cumings 1997
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.joseon.civil-exam
  - change_register

### applies_if
- **regions**: OZ-02
- **era_bands**: B3；B4；B5
- **years**: 1392；1894
- **facts**: fact.joseon.confucian-literate
- **note**: 1392—1894；1894甲午改革废科举。
- **sources**（2 项）

### 《朝鲜王朝实录》《经国大典》
- **label**: 《朝鲜王朝实录》《经国大典》
- **note**: 科举/成均馆/乡校/书院；国家/士大夫视角。

### Lee Ki-baik 1984; Deuchler 1992; Seth 2010
- **label**: Lee Ki-baik 1984; Deuchler 1992; Seth 2010
- **note**: 科举/士林/两班/社会；排除/身份。

### execution
- **executor**: actor.joseon.literati
- **requires**: fact.joseon.new-dynasty；fact.joseon.confucian-literate
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: land_tax_grain
- **op**: add
- **value**: 3000
- **unit**: 石（田税/租，试点估算）
- **note**: W7 示意/待校准：科举/成均馆/乡校/士林补员→文治/官僚/田税征收小幅改善；1392实收无确数，非固定加成。
- **notes**: W3 模板；W7 补入口 execution（executor actor.joseon.literati；requires new-dynasty/confucian-literate；delayYears 0/durationYears 15；flows land_tax_grain +3000 石/年，试点估算，待校准）；不动 id/conditions/在行 clause（in-force 科田法另在 clause.joseon.gyotian）。

## policy.joseon.hyangyak
- **id**: policy.joseon.hyangyak
- **domain**: education
- **name**: 乡约—礼俗（16世纪后）
- **proposed_by**: actor.joseon.literati
- **forum_requirements**: venue.joseon.exam-hall；venue.joseon.county-office
- **vetoes**: 地方/农民/奴婢/贱民/女性/异端的接受/抵抗；士林内部派别/党争；国家/地方官/豪强的利用/抗拒
- **executors**: actor.joseon.literati；actor.joseon.local-officials
- **clauses**: 乡约（约正/约副/邻里）以礼俗/劝善/惩戒/互助组织乡村；《朱子家礼》冠婚丧祭/宗族/祠堂/族谱。；士林/书院/宗族/乡约相互强化；女性/奴婢/贱民/异端被规范/排除。

### payments
- **who_pays**: actor.joseon.peasants；actor.joseon.slaves；女性/宗族成员
- **who_benefits**: actor.joseon.literati；士林/宗族/乡绅
- **unaccounted**: 奴婢/贱民/女性/异端；未入约/流动人口
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 16世纪后扩展；地方/宗族/士林差异大；1392入场为未来模板。
- **distortion_directions**: 乡约/宗族/书院成为派别/豪强工具/排他；礼教/身份规范压迫女性/奴婢/贱民/异端；国家/士林利用乡约征税/控制/排斥
- **conditions**: fact.joseon.confucian-literate
- **if_no_action**: 地方礼俗/宗族/乡约弱化；士林/国家以地方官/乡吏/宗族/礼教控制；民间佛教/巫俗/地方习俗更自主。
- **reversibility**: 可逆性中等：乡约/宗族/礼制可推广/弱化/改造；20世纪/近代变化。
- **variants**: 礼安乡约/退溪乡约（16世纪）；宗族/祠堂/族谱；实学/斥邪/开化/近代对礼俗的批评/改造
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 16世纪后士林/书院
- **outcome**: 乡约/礼学/宗族/乡约扩展；士林/宗族/身份秩序强化；农民/奴婢/贱民/女性/异端被规范/排除。
- **outcome_class**: A（条件具备；16世纪）
- **sources**: 《朝鲜王朝实录》；Deuchler 1992

### cross_context_examples
- **context**: 19世纪斥邪/天主教/东学
- **outcome**: 礼教/乡约/宗族成为排斥异端/教民/东学/开化的工具；冲突/迫害/抵抗。
- **outcome_class**: D（条件变化/冲突）
- **sources**: 《朝鲜王朝实录》后期；Cumings 1997
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: change_register

### effect_hooks
- **hook**: add_obligation

### applies_if
- **regions**: OZ-02
- **era_bands**: B3；B4；B5
- **years**: 1550；1894
- **facts**: fact.joseon.confucian-literate
- **note**: 16世纪后；1392入场为可选模板，不在 in_force。
- **sources**（2 项）

### 《朝鲜王朝实录》；《朱子家礼》；礼安乡约等
- **label**: 《朝鲜王朝实录》；《朱子家礼》；礼安乡约等
- **note**: 乡约/礼学/宗族；士大夫/国家视角。

### Deuchler 1992; Palais 1996; Seth 2010
- **label**: Deuchler 1992; Palais 1996; Seth 2010
- **note**: 朝鲜礼制/宗族/女性/社会；地方/被排除者视角有限。
- **notes**: 模板；1392入场为未来选项。

## policy.joseon.daedong
- **id**: policy.joseon.daedong
- **domain**: tax_corvee
- **name**: 大同法—田税代纳（1608后）
- **proposed_by**: actor.joseon.crown
- **forum_requirements**: venue.joseon.court
- **vetoes**: 士大夫/地主/贡人/地方势力反对；财政/战争/执行能力不足；农民负担/米价/运输问题
- **executors**: actor.joseon.crown；actor.joseon.local-officials
- **clauses**: 1608年后以大同法将部分贡物改为田税/米/布代纳；国家/户曹/守令征收；逐步推广（17—18世纪）。；调整贡物/徭役/税制；土地/户/税基/农民负担/财政变化；不是现代“税制革命”。

### payments
- **who_pays**: actor.joseon.peasants；actor.joseon.gentry-temples（部分）
- **who_benefits**: actor.joseon.crown；国家财政/军役；部分农民（负担/稳定，有限）
- **unaccounted**: 奴婢/贱民/无田者；贡人/运输者；地方隐占/漏税者
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 1608起逐步推广；壬辰后财政/贡纳危机条件；1392入场为未来模板。
- **distortion_directions**: 加征/米价/运输/地方包征/隐占/转嫁；士大夫/地主/贡人抵抗/规避；战争/财政/执行能力不足
- **conditions**: fact.joseon.japanese-invasion
- **if_no_action**: 贡物/徭役/财政危机延续；农民/奴婢/地方负担/逃亡；国家战乱后重建受限。
- **reversibility**: 可逆性中等：可调整/部分推广/地方差异；18—19世纪财政/税制问题；1894甲午改革/近代税制。
- **variants**: 大同法（1608起）；均役法（1750）；实学/开化/近代税制改革
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1608后壬辰战后
- **outcome**: 大同法以田税/米/布代贡；国家财政/农民负担/士大夫抵抗/地方差异；非全国同时。
- **outcome_class**: A（壬辰后条件具备）
- **sources**: 《朝鲜王朝实录》后期；Palais 1996；Seth 2010

### cross_context_examples
- **context**: 1392入场
- **outcome**: 条件未满足（fact.joseon.japanese-invasion=false），不采用；保留贡物/徭役/科田法。
- **outcome_class**: C（条件不足）
- **sources**: 《朝鲜王朝实录》太祖；Palais 1996
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: change_register

### effect_hooks
- **hook**: add_obligation

### applies_if
- **regions**: OZ-02
- **era_bands**: B4；B5
- **years**: 1608；1894
- **facts**: fact.joseon.japanese-invasion
- **note**: 1608后；1392入场为未来模板。
- **sources**（1 项）

### 《朝鲜王朝实录》后期；Palais 1996; Seth 2010
- **label**: 《朝鲜王朝实录》后期；Palais 1996; Seth 2010
- **note**: 大同法/均役法/税制/财政；国家/士大夫视角。
- **notes**: 模板；1392入场为未来选项，不在 in_force。
- **policies**（1 项）

## clause.joseon.gyotian
- **id**: clause.joseon.gyotian
- **clauseId**: clause.joseon.gyotian
- **policyRef**: policy.joseon.gyotian
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1391
- **proposedBy**: actor.joseon.crown
- **forum**: venue.joseon.court
- **executors**: actor.joseon.crown；actor.joseon.literati；actor.joseon.local-officials
- **program_refs**: program.joseon.land-reform
- **evidence_refs**: ev.clause.joseon.gyotian

### execution
- **executor**: actor.joseon.literati
- **requires**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **delayYears**: 0
- **durationYears**: 10
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: land_tax_grain
- **op**: add
- **value**: 10000
- **unit**: 石（年度田税/科田租，试点估算）
- **note**: 1392年实收无确数；按田税/科田租估算年度增量，待W3校准。

#### distortion
- **if**: fact.joseon.gentry-evasion
- **direction**: 豪强/寺院隐占田/漏税/包征，科田/收租走样；小农被转嫁
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农/佃农；奴婢/贱民；国家财政
- **harms**: 田税/贡物/徭役转嫁；隐占/漏税；小农逃亡/奴婢化

###### magnitude
- **basis**: 条件性失真（fact.joseon.gentry-evasion=false at entry）；不写具体数值
- **text_concise**: 豪强/寺院隐占田、漏税，田税负担转嫁小农；国家税基流失。
- **text_explicit**: 豪强/寺院/乡吏隐占田/漏籍/包征，把田税/贡物/徭役转嫁给良人小农/佃农；小农或逃亡、佃农化/奴婢化；国家田税/军役基础流失，科田法/收租走样。
- **distribution**: 小农/佃农/奴婢承担；豪强/寺院/乡吏得利；国家财政受损

###### accounting
- **counted**: 田籍/科田；守令/乡吏
- **uncounted**: 隐占/漏籍者；逃亡者；女性/儿童/家内劳动

#### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农/佃农；奴婢/贱民；actor.joseon.gentry-temples（被夺田/抑刹，部分）
- **harms**: 田税/贡物/徭役；夺田/抑刹/寺院奴婢；科田集中/免役扩张

##### magnitude
- **basis**: 1391年科田法/田制改革；田税/田结/人口无确数；不写固定加成
- **text_concise**: 科田法/田制改革推行，国家收租/田税增加；功臣/士大夫受田；豪强/寺院/小农承担不同代价。
- **text_explicit**: 国家以科田法（1391）/量田/收租重整田土，功臣/士大夫受科田/职田/俸禄；豪强/寺院隐占受抑（部分被夺田/抑刹）；良人小农/佃农/奴婢继续承担田税/租/徭役，负担因地区/执行而异。
- **distribution**: 国家/功臣/士大夫得田/租；小农/奴婢/寺院承担；乡吏/豪强部分被抑/合流

##### accounting
- **counted**: 科田/田籍；功臣/士大夫；国家税
- **uncounted**: 隐占/漏籍者；女性/儿童/家内劳动；未入册人口

#### consequenceOnExecute
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农/佃农；奴婢/贱民
- **harms**: 田税/贡物/徭役；田制调整/部分夺田

##### magnitude
- **basis**: 科田法/田制改革；年度田税/租额无确数，试点估算
- **text_concise**: 田制改革/科田法初见成效：国家收租/田税增加，功臣/士大夫受田；小农/奴婢仍承担租税/徭役。
- **text_explicit**: 量田/科田/收租使国家田税/租有所增加，功臣/士大夫获科田/职田/俸禄；但乡村实际执行受乡吏/豪强/寺院影响，良人小农/佃农/奴婢承担租税/徭役，部分隐占/漏税并未消除。
- **distribution**: 国家/功臣/士大夫/小农/奴婢

##### accounting
- **counted**: 科田/田籍；守令/乡吏
- **uncounted**: 隐占/漏籍者；女性/儿童/家内劳动；未入册人口

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农；奴婢/贱民；国家财政
- **harms**: 田税/租不足；追征/夺田/流民；国家财政/军役受损

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 田税/科田租长期不足，国家追征/夺田，小农逃亡，财政/军役受损。
- **text_explicit**: 若田税/科田租长期拖欠/隐占不除，国家以追征/夺田/抑刹/治罪相加；小农/佃农或逃亡/奴婢化，豪强/寺院/乡吏或继续隐占；国家财政/军役基础受损，需再改革/量田。
- **distribution**: 小农/奴婢/国家/豪强/寺院

###### accounting
- **counted**: 田籍/科田；守令/乡吏
- **uncounted**: 逃亡/隐匿者；女性/儿童/家内劳动
- **obligations**（1 项）

## obligation.joseon.land-tax
- **id**: obligation.joseon.land-tax
- **instance**: relation.joseon.land-tax
- **type**: 田税—贡物—徭役
- **terms**: 良人小农/佃农/奴婢承担田税（租）/贡物/徭役/军役；田税/租以田结/产量/科田估算；贡物/土产；徭役/军役（16c后大同法渐代部分贡物）；奴婢/贱民另有身役/贡。
- **status**: active
- **addedYear**: 1392
- **executor**: actor.joseon.local-officials

### execution
- **executor**: actor.joseon.local-officials
- **requires**: fact.joseon.new-dynasty；fact.joseon.land-reform
- **delayYears**: 0
- **durationYears**: 10
- **flows**（1 项）

#### flows
- **region**: OZ-02
- **register**: land_tax_grain
- **op**: add
- **value**: 5000
- **unit**: 石（年度田税/贡物，试点估算）
- **note**: 1392年实收无确数；年度田税/贡物增量取试点估算，待W3校准。

#### distortion
- **if**: fact.joseon.gentry-evasion
- **direction**: 豪强/寺院隐占/漏税/包征，田税/贡物转嫁小农/佃农
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农/佃农；奴婢/贱民
- **harms**: 转嫁/加征；隐占/漏税；小农逃亡/奴婢化

###### magnitude
- **basis**: 条件性失真（fact.joseon.gentry-evasion）；不写具体数值
- **text_concise**: 豪强/寺院隐占/包征，田税/贡物转嫁小农；小农负担加重/逃亡。
- **text_explicit**: 守令/乡吏/豪强/寺院隐占田/漏籍/包征，将田税/贡物/徭役转嫁给良人小农/佃农；小农或逃亡/佃农化/奴婢化，奴婢/贱民承担身役/贡；国家税基/军役基础流失。
- **distribution**: 小农/佃农/奴婢承担；豪强/寺院/乡吏得利；国家财政受损

###### accounting
- **counted**: 田籍/户籍；守令/乡吏
- **uncounted**: 隐占/漏籍者；逃亡者；女性/儿童/家内劳动

#### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏
- **who_bears**: 良人小农/佃农；奴婢/贱民；actor.joseon.peasants
- **harms**: 田税/贡物/徭役；高利贷/债务；逃亡/家庭分离

##### magnitude
- **basis**: 朝鲜初期田税/贡物/徭役无统一统计；试点估算；不写精确数字
- **text_concise**: 良人小农按田结/户承担田税/贡物/徭役；佃农交租；奴婢/贱民另承担身役/贡。
- **text_explicit**: 良人小农按田结/产量/户承担田税（租）/贡物/徭役/军役；佃农向地主交租；奴婢/贱民另承担主家/国家身役/贡；高利贷/债务/战争/饥荒可使其逃亡/奴婢化，村落/亲属/乡约有时互助/缓征。
- **distribution**: 小农/佃农/奴婢承担；国家/地主/士大夫/功臣/寺院分得；女性/儿童/家内劳动不计

##### accounting
- **counted**: 田籍/户籍；良人/良人小农；奴婢/贱民
- **uncounted**: 隐占/漏籍者；逃亡者；女性/儿童/家内劳动；未入册人口

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 国王/户曹
- **who_executes**: 守令/乡吏/官府
- **who_bears**: 良人小农；奴婢/贱民；家族/邻里
- **harms**: 追征/加征；夺田/夺畜/奴婢化；逃亡/隐匿/家庭分离

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 田税/贡物长期拖欠，国家追征/加征/夺田；小农逃亡/奴婢化，邻里/亲属连带。
- **text_explicit**: 若田税/贡物/徭役长期拖欠，守令/乡吏追征/加征，或夺田/夺畜/追索亲属邻里；小农或逃亡/隐匿/佃农化/奴婢化；奴婢/贱民/家庭受牵连。国家税基/军役基础受损，需缓征/赈济/改革。
- **distribution**: 小农/奴婢/家族邻里/国家

###### accounting
- **counted**: 田籍/户籍；守令/乡吏
- **uncounted**: 逃亡/隐匿者；女性/儿童/家内劳动

### consequence
- **note**: 拖欠→追征/加征/夺田/追索；条件性，无固定数值。
- **evidence_refs**: ev.obligation.joseon.landtax
- **facts**（12 项）

## fact.joseon.agri
- **id**: fact.joseon.agri
- **region_id**: OZ-02
- **domain**: 农
- **aspect**: 地
- **statement**: 朝鲜半岛以稻作/麦/豆/粟/棉/麻等农业为主；南方稻作/水田、北方旱田；山地/海岸/河流/季风/旱涝影响收成；人口/耕地/田结无确数（估算/争议）。
- **evidence**: 《朝鲜王朝实录》/《经国大典》/农书；朝鲜农业/人口研究；估算/争议。

### magnitude
- **basis**: 人口/耕地/田结无确数；本包不写精确值；田野/估算。
- **carrier**: actor.joseon.peasants；actor.joseon.gentry-temples；守令/乡吏
- **constraint**: 田土/水利/季风/旱涝/战争/徭役；商业/货币有限；农民/奴婢负担。

### trend
- **direction**: stable
- **evidence**: 1392—19世纪农业/人口/市场有增长/波动；战争/饥荒/税役影响；无长期线性。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》《经国大典》；Lee Ki-baik 1984; Seth 2010
- **label**: 《朝鲜王朝实录》《经国大典》；Lee Ki-baik 1984; Seth 2010
- **note**: 农业/田制/人口；估算/争议。

## fact.joseon.new-dynasty
- **id**: fact.joseon.new-dynasty
- **region_id**: OZ-02
- **domain**: 政
- **aspect**: 合
- **statement**: 1392年李成桂废高丽恭让王、即位，开国“朝鲜”；1393年明赐国号“朝鲜”；1394年迁都汉阳；开国功臣/士大夫/武臣联合；1398/1400王子之乱。
- **evidence**: 《朝鲜王朝实录》太祖/定宗/太宗实录；《高丽史》；Lee Ki-baik/Duncan。
- **carrier**: actor.joseon.crown；actor.joseon.literati；开国功臣/武臣
- **constraint**: 开国联盟依赖功臣/士大夫/武臣/明朝册封；继承/功臣/宗室冲突；士林/勋旧/王权张力。

### trend
- **direction**: stable
- **evidence**: 1392—1400开国/王子之乱/太宗；后王权/士林/勋旧继续博弈。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》；Lee Ki-baik 1984; Duncan 2000
- **label**: 《朝鲜王朝实录》；Lee Ki-baik 1984; Duncan 2000
- **note**: 开国/王子之乱/朝鲜王朝。

## fact.joseon.confucian-literate
- **id**: fact.joseon.confucian-literate
- **region_id**: OZ-02
- **domain**: 文/学
- **aspect**: 知
- **statement**: 高丽末—朝鲜初性理学（程朱学）经安珦/白颐正/李穑/郑梦周/郑道传等传入/阐发；1392年后成为官学/科举/礼制/士大夫基础；郑道传《佛氏杂辨》（1398）斥佛。
- **evidence**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》；《朱子家礼》；Deuchler。
- **carrier**: actor.joseon.literati；成均馆/乡校/书院儒者；经筵/台谏士大夫
- **constraint**: 性理学/礼制/科举为士林/国家主导；但阳明学/实学/斥邪/开化/民间佛教/巫俗并存/挑战；非全社会一致。

### trend
- **direction**: improving
- **evidence**: 1392后官学/科举/礼制/书院/乡约扩展；16世纪后党争/士祸；18世纪实学/19世纪斥邪/开化。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》；郑道传《佛氏杂辨》；Deuchler 1992
- **label**: 《朝鲜王朝实录》；郑道传《佛氏杂辨》；Deuchler 1992
- **note**: 性理学/斥佛/礼制；士大夫视角。

## fact.joseon.land-reform
- **id**: fact.joseon.land-reform
- **region_id**: OZ-02
- **domain**: 地/税
- **aspect**: 地
- **statement**: 1391年高丽末科田法/田制改革；1392年朝鲜沿用/调整；以量田/科田/收租/田税重整，抑豪强/寺院隐占；功臣/士大夫受科田/职田；后经职田/大同法/实学/甲午改革变化。
- **evidence**: 《朝鲜王朝实录》/《经国大典》/《高丽史》；Palais/Duncan。
- **carrier**: actor.joseon.crown；户曹/守令/乡吏；actor.joseon.literati/功臣
- **constraint**: 豪强/寺院/乡吏隐占/漏税/转嫁；功臣/士大夫科田集中；量田/收租执行需时间；战争/党争/财政危机。

### trend
- **direction**: stable
- **evidence**: 1391科田法；15世纪职田/量田；1608大同法；18—19世纪税制/土地问题；非一次性解决。
- **valid_from**: 1391
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》《经国大典》《高丽史》；Palais 1996; Duncan 2000
- **label**: 《朝鲜王朝实录》《经国大典》《高丽史》；Palais 1996; Duncan 2000
- **note**: 科田法/田制/量田/租税。

## fact.joseon.slave-system
- **id**: fact.joseon.slave-system
- **region_id**: OZ-02
- **domain**: 社/劳
- **aspect**: 人
- **statement**: 高丽—朝鲜奴婢/良贱/贱籍制度广存：私奴/官奴/驿吏等；世袭/身役/贡/买卖/婚配受主家/国家控制（程度/地区差异大）；15—16世纪奴婢辨正/从母从父法变化；逃亡/隐匿/赎身/抵抗。
- **evidence**: 《高丽史》《朝鲜王朝实录》《经国大典》；Palais 等。
- **carrier**: actor.joseon.slaves；主家/官府/寺院；国家/奴婢案
- **constraint**: 数量/比例/形态地区差异大；无确数；奴婢/贱民自述稀少；不能写成“奴隶社会”阶段。

### trend
- **direction**: stable
- **evidence**: 制度延续但经辨正/逃亡/改革（1801/1894等）变化；非一次废除；评价有争议。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《高丽史》《朝鲜王朝实录》《经国大典》；Palais 1996
- **label**: 《高丽史》《朝鲜王朝实录》《经国大典》；Palais 1996
- **note**: 奴婢/贱籍/身役/辨正；国家/主家视角。

## fact.joseon.ming-tribute
- **id**: fact.joseon.ming-tribute
- **region_id**: OZ-02
- **domain**: 外
- **aspect**: 合
- **statement**: 1392年李成桂即位后向明朝请封/请国号；1393年明赐国号“朝鲜”；1401年明册封太宗；朝贡/使行/贸易/明制/儒学/礼制；后壬辰（明援朝）/丙子（事清）；1876开港/1894甲午。
- **evidence**: 《朝鲜王朝实录》；《惩毖录》；使行录；Seth/Cumings。
- **carrier**: actor.joseon.crown；使臣/礼曹/司译院；actor.joseon.merchants
- **constraint**: 册封/朝贡/使行；女真/日本/倭寇/对马/琉球/明清/列强并存；不是唯一对外框架；朝鲜有自主/北伐/开化/斥邪等立场。

### trend
- **direction**: stable
- **evidence**: 1392—1895朝贡/册封；壬辰/丙子战争/关系变化；1876开港/甲午后终结。
- **valid_from**: 1392
- **valid_to**: 1895
- **sources**（1 项）

### 《朝鲜王朝实录》；《惩毖录》；Seth 2010
- **label**: 《朝鲜王朝实录》；《惩毖录》；Seth 2010
- **note**: 事大/朝贡/使行/战争。

## fact.joseon.gentry-evasion
- **id**: fact.joseon.gentry-evasion
- **region_id**: OZ-02
- **domain**: 税/地
- **aspect**: 地
- **statement**: 豪强/乡吏/寺院隐占田/漏籍/免役/包征/转嫁是田税/徭役执行的条件性阻力；1392年入场未必然发生/程度因地区/时期而异；可经量田/科田/抑刹/改革变化。
- **evidence**: 《朝鲜王朝实录》/《高丽史》/田制改革论；Palais；条件性。
- **carrier**: actor.joseon.gentry-temples；actor.joseon.local-officials；actor.joseon.peasants
- **constraint**: 隐占/漏籍/包征/转嫁的规模/程度地区/时期差异大；本包以条件性（初始 false）表示，不写1206? no—1392已必然。

### trend
- **direction**: stable
- **evidence**: 1392初始false（不预设已严重）；随田制/税役/战争/党争可恶化/缓解（条件性）。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》《高丽史》；Palais 1996
- **label**: 《朝鲜王朝实录》《高丽史》；Palais 1996
- **note**: 豪强/寺院/乡吏隐占/包征/转嫁；国家/士大夫视角。

## fact.joseon.faction-strife
- **id**: fact.joseon.faction-strife
- **region_id**: OZ-02
- **domain**: 政
- **aspect**: 安
- **statement**: 15世纪末—16世纪士祸（1498/1504/1519）/党争（东人/西人/南人/北人等）与士林/王权/勋旧冲突；1392年入场未发生（条件性）；后成为朝鲜政治重要特征。
- **evidence**: 《朝鲜王朝实录》；士林/党争研究；评价争议。
- **carrier**: actor.joseon.literati；actor.joseon.crown；勋旧/外戚
- **constraint**: 士祸/党争受王权/勋旧/外戚/士林派别/科举/书院/乡约影响；不是“儒家专制”单线；也非全民主导。

### trend
- **direction**: worsening
- **evidence**: 1498/1504/1519士祸；16—17世纪党争；18—19世纪势道/外戚/开化/斥邪；起伏。
- **valid_from**: 1392
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》；Lee Ki-baik 1984; Seth 2010
- **label**: 《朝鲜王朝实录》；Lee Ki-baik 1984; Seth 2010
- **note**: 士祸/党争；士林/王权/勋旧视角。

## fact.joseon.japanese-invasion
- **id**: fact.joseon.japanese-invasion
- **region_id**: OZ-02
- **domain**: 军
- **aspect**: 安
- **statement**: 1592—1598年壬辰倭乱：日本丰臣秀吉入侵朝鲜；汉城/平壤/南方占领；朝鲜义兵/水军（李舜臣等）/明援朝抵抗；人口/田地/文化损失；战后大同法/财政/军事调整。1392入场未发生（条件性）。
- **evidence**: 《朝鲜王朝实录》/《惩毖录》/《乱中日记》；日本/明朝记录；评价争议。
- **carrier**: actor.joseon.crown；朝鲜军队/义兵/民众；明朝援军/日本军队
- **constraint**: 日本侵略/朝鲜抵抗/明朝援朝/民众苦难；战争破坏；战后重建/大同法/对日关系；不是“文明冲突/民族优劣”。

### trend
- **direction**: worsening
- **evidence**: 1592—98战争/破坏；战后恢复/调整；长期记忆/仇恨/东北亚秩序。
- **valid_from**: 1592
- **valid_to**: 1598
- **sources**（1 项）

### 《朝鲜王朝实录》；《惩毖录》；《乱中日记》；Seth 2010
- **label**: 《朝鲜王朝实录》；《惩毖录》；《乱中日记》；Seth 2010
- **note**: 壬辰倭乱；朝鲜/明朝/日本立场。

## fact.joseon.manchu-invasion
- **id**: fact.joseon.manchu-invasion
- **region_id**: OZ-02
- **domain**: 军
- **aspect**: 安
- **statement**: 1636—1637年丙子胡乱：后金/清（皇太极）入侵朝鲜；朝鲜战败，仁祖出降/成为清属国/朝贡；亲明 vs 事清；内部“小中华/北伐”意识；影响实学/对清交流。1392入场未发生（条件性）。
- **evidence**: 《朝鲜王朝实录》；《丙子录》（如有）/清/朝鲜记录；评价争议。
- **carrier**: actor.joseon.crown；朝鲜军队/士林/民众；后金/清军队
- **constraint**: 后金/清压力/朝鲜亲明/战败/朝贡/质子；战争破坏/掳掠；战后“小中华/北伐”/实学/北学；不是“满清=天生残暴”。

### trend
- **direction**: worsening
- **evidence**: 1636—37战败/事清；朝鲜内部北伐/小中华/对清交流；18—19世纪变化。
- **valid_from**: 1636
- **valid_to**: 1637
- **sources**（1 项）

### 《朝鲜王朝实录》；Seth 2010; Cumings 1997
- **label**: 《朝鲜王朝实录》；Seth 2010; Cumings 1997
- **note**: 丙子胡乱；朝鲜/清朝立场。

## fact.joseon.learning-reforms
- **id**: fact.joseon.learning-reforms
- **region_id**: OZ-02
- **domain**: 文/学
- **aspect**: 知
- **statement**: 18世纪实学（柳馨远/李瀷/朴趾源等）以经世/利用厚生/田制/吏治/商业/对清交流回应党争/门阀/社会危机；1392入场未发生（条件性）。
- **evidence**: 《磻溪随录》《星湖僿说》《热河日记》（1780）；Palais/Seth。
- **carrier**: 实学者/士林；书院/士大夫；对清使行/北学
- **constraint**: 士大夫/著作/局部改革；非组织化群众运动；不反性理学总体/不反君主制；影响19世纪开化/近代改革；不是“资本主义/现代化”。

### trend
- **direction**: improving
- **evidence**: 18世纪实学/北学；19世纪开化/斥邪/甲午改革/近代转型；影响有限/非单向。
- **valid_from**: 1700
- **valid_to**: 1897
- **sources**（1 项）

### 《磻溪随录》《星湖僿说》《热河日记》；Palais 1996; Seth 2010
- **label**: 《磻溪随录》《星湖僿说》《热河日记》；Palais 1996; Seth 2010
- **note**: 实学/经世/北学；士大夫视角。

## fact.joseon.late-foreign-pressure
- **id**: fact.joseon.late-foreign-pressure
- **region_id**: OZ-02
- **domain**: 外/军
- **aspect**: 安
- **statement**: 19世纪朝鲜面临天主教/西学/西势（法国/美国等）/日本/开港/条约/开化/列强压力；1801辛酉/1866丙寅迫害/1871辛未洋扰/1876江华岛/1880s开化/1894东学/甲午改革；1392入场未发生（条件性）。
- **evidence**: 《朝鲜王朝实录》后期；Cumings/Seth；朝鲜/日本/西方记录。
- **carrier**: actor.joseon.crown；士林/乡绅/民众/开化派/教民；日本/西方列强/清朝
- **constraint**: 西势/日本/开港/条约/开化/斥邪/东学/甲午改革；朝鲜内部不同立场；不是“传统 vs 现代”二元。

### trend
- **direction**: worsening
- **evidence**: 1801/1866/1871/1876/1882/1884/1894/1895/1897；朝鲜危机/改革/殖民（1910）。
- **valid_from**: 1800
- **valid_to**: 1897
- **sources**（1 项）

### 《朝鲜王朝实录》后期；Cumings 1997; Seth 2010
- **label**: 《朝鲜王朝实录》后期；Cumings 1997; Seth 2010
- **note**: 19世纪朝鲜/开港/改革/斥邪/开化。
- **outcomes**（3 项）

## outcome.joseon.land-tax-incidence
- **id**: outcome.joseon.land-tax-incidence
- **who_orders**（1 项）

### 国王/户曹
- **name**: 国王/户曹
- **who_executes**（2 项）

### 守令/乡吏/里正
- **name**: 守令/乡吏/里正

### 地主/豪强（佃租/高利贷）
- **name**: 地主/豪强（佃租/高利贷）
- **who_bears**（4 项）

### 良人小农
- **name**: 良人小农

### 佃农
- **name**: 佃农

### 奴婢/贱民（身役/贡）
- **name**: 奴婢/贱民（身役/贡）

### 女性/儿童（家内劳动/连带）
- **name**: 女性/儿童（家内劳动/连带）
- **harms**: 田税/贡物/徭役/军役；高利贷/债务/失地；隐占/转嫁；逃亡/家庭分离/奴婢化

### magnitude
- **basis**: 朝鲜初期田税/贡物/徭役无统一统计；田结/人口无确数；本包不写精确数字；试点估算。
- **note**: 不把田籍/册籍数当总人口；估算/争议。
- **distribution**: 良人小农/佃农/奴婢承担税役/租/债；国家/地主/士大夫/功臣/寺院分得；女性/儿童/家内劳动未入账。
- **text_concise**: 田税/贡物/徭役落在良人小农与佃农身上；豪强/寺院隐占或转嫁时，小农逃亡、佃农化/奴婢化。
- **text_explicit**: 良人小农按田结/产量/户承担田税（租）/贡物/徭役/军役，佃农向地主交租，奴婢/贱民另承担身役/贡；豪强/寺院/乡吏隐占/漏籍/包征时，负担转嫁给小农/佃农；高利贷/债务/战争/饥荒使其失地、逃亡、佃农化/奴婢化。国家/地主/士大夫/功臣/寺院分得税/租/劳役，女性/儿童/家内劳动未入账。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### 《朝鲜王朝实录》《经国大典》《高丽史》
- **label**: 《朝鲜王朝实录》《经国大典》《高丽史》
- **note**: 田税/贡物/徭役/科田/量田；国家/士大夫视角。

### Palais 1996; Lee Ki-baik 1984; Seth 2010
- **label**: Palais 1996; Lee Ki-baik 1984; Seth 2010
- **note**: 朝鲜田制/财政/社会；估算/争议。
- **contestation**（1 项）

### contestation
- **note**: 田税/人口/田结/奴婢数量无确数；地方/时期差异大；本包用估算并标争议。

### memory
- **note**: 实录/官修史书多记国家/士大夫/事件；小农/佃农/女性/儿童/奴婢少自述；逃亡/民乱/请愿有零星记录。

### accounting
- **counted**: 田籍/户籍/良人小农；守令/乡吏；国家税/租
- **uncounted**: 隐占/漏籍者；逃亡者；女性/儿童/家内劳动；奴婢/贱民的部分身役/贡

## outcome.joseon.slave-system
- **id**: outcome.joseon.slave-system
- **who_orders**（1 项）

### 国家/主家/寺院/官府
- **name**: 国家/主家/寺院/官府
- **who_executes**（2 项）

### 主家/官府/驿/寺院
- **name**: 主家/官府/驿/寺院

### 奴婢案/贱籍管理者
- **name**: 奴婢案/贱籍管理者
- **who_bears**（3 项）

### 私奴/官奴/驿吏等奴婢
- **name**: 私奴/官奴/驿吏等奴婢

### 贱民/贱籍
- **name**: 贱民/贱籍

### 奴婢/贱民的家庭/子女
- **name**: 奴婢/贱民的家庭/子女
- **harms**: 人身占有/买卖/赠予/抵债；世袭贱籍/身役/贡；婚配/子女/家庭受控；体罚/虐待/分离；逃亡/追捕/处罚

### magnitude
- **basis**: 高丽—朝鲜奴婢/贱籍制度见《高丽史》《经国大典》《朝鲜王朝实录》；数量/比例/地区差异大，无确数；本包不写具体人数。
- **note**: 不写“奴隶社会”；不写具体数。
- **distribution**: 奴婢/贱民承担劳役/身役/贡；主家/国家/寺院/官府得劳动/财产/地位；奴婢/贱民自身/家庭/子女受限。
- **text_concise**: 奴婢/贱民被登记/买卖/世袭，为主家/国家承担身役/贡；逃亡/隐匿/赎身/认亲时有发生。
- **text_explicit**: 私奴/官奴/驿吏等奴婢/贱民被登记于奴婢案/贱籍，为主家/国家/寺院承担劳役/身役/贡，可被买卖/赠予/抵债，婚配/子女/家庭受主家/制度控制；体罚/虐待/家庭分离/逃亡追捕时有发生。奴婢/贱民也通过逃亡/隐匿/诉讼/赎身/认亲/抵抗争取改善；制度延续但经辨正/改革松动。
- **mechanism_effects**: add_obligation
- **sources**（2 项）

### 《高丽史》《朝鲜王朝实录》《经国大典》
- **label**: 《高丽史》《朝鲜王朝实录》《经国大典》
- **note**: 奴婢/贱籍/身役/辨正；国家/主家/士大夫视角。

### Palais 1996; Deuchler 1992
- **label**: Palais 1996; Deuchler 1992
- **note**: 朝鲜奴婢/身份/礼制/社会；数量/性质争议。
- **contestation**（1 项）

### contestation
- **note**: 奴婢数量/比例/形态/地区差异；奴婢/贱民自述稀少；制度性质（人身占有/身役/贡）有争议；不能写成“奴隶社会”。

### memory
- **note**: 奴婢/贱民多经主家/官府/士大夫记录；逃亡/诉讼/辨正/教民记录偶见；自述极少。

### accounting
- **counted**: 奴婢案/贱籍；主家/官署；身役/贡
- **uncounted**: 奴婢/贱民自述；家庭/情感/子女；被买卖/逃亡/被杀者；女性/儿童

## outcome.joseon.sahwa-purge
- **id**: outcome.joseon.sahwa-purge
- **who_orders**（1 项）

### 国王/勋旧/外戚（视士祸）
- **name**: 国王/勋旧/外戚（视士祸）
- **who_executes**（2 项）

### 义禁府/刑曹/军人/告发者
- **name**: 义禁府/刑曹/军人/告发者

### 朝臣/士林派别（告发/附和）
- **name**: 朝臣/士林派别（告发/附和）
- **who_bears**（3 项）

### 士林/士大夫（被处死/流放/罢官）
- **name**: 士林/士大夫（被处死/流放/罢官）

### 家属/门生/姻亲
- **name**: 家属/门生/姻亲

### 地方士林/书院/乡约
- **name**: 地方士林/书院/乡约
- **harms**: 处死/赐死；流放/罢官/禁锢；家属/门生/姻亲连带；书院/乡约/士林网络受损；政治恐怖/告发/党争加剧

### magnitude
- **basis**: 《朝鲜王朝实录》载士祸（1498戊午/1504甲子/1519己卯等）；具体人数/处罚/评价有争议；本包不写名单/细节。
- **note**: 不把士祸写成简单“儒家专制”；士林/王权/勋旧冲突。
- **distribution**: 被处死/流放士人/家属/门生承担；王权/勋旧/外戚/告发者/部分士林得势/自保；地方/书院受损。
- **text_concise**: 王权/勋旧以士祸清算士林：处死/流放/罢官，家属/门生连带；士林受挫但继续扩张。
- **text_explicit**: 国王/勋旧/外戚以谋反/结党/非议等罪名清算士林（1498/1504/1519等），士大夫被处死/赐死/流放/罢官，家属/门生/姻亲受连带/禁锢；书院/乡约/士林网络受挫/分裂；告发/党争/政治恐怖加剧。士林受挫但15—16世纪后继续扩张/党争/实学/斥邪/开化。
- **mechanism_effects**: remove_actor；emit_consequence
- **sources**（2 项）

### 《朝鲜王朝实录》
- **label**: 《朝鲜王朝实录》
- **note**: 士祸/党争/处死/流放；官修/士大夫视角；胜者/王权立场。

### Lee Ki-baik 1984; Seth 2010
- **label**: Lee Ki-baik 1984; Seth 2010
- **note**: 士祸/士林/党争/朝鲜政治。
- **contestation**（1 项）

### contestation
- **note**: 士祸原因/责任/评价（王权暴政/士林激进/勋旧/外戚/党争）有争议；具体人数/名单/细节不写；本包以条件性/概括处理。

### memory
- **note**: 士祸经官修实录/士林文集/党争记忆；被处死/流放者/家属/门生视角有限；不写名单/细节。

### accounting
- **counted**: 士大夫/士林；王权/勋旧/外戚；官修史书
- **uncounted**: 家属/门生/姻亲的连带；地方士林/书院/乡约；被处死者/家属自述
- **registers**（2 项）

## registers
- **region**: OZ-02
- **register**: land_tax_grain
- **value**: 100000
- **unit**: 石（田税/租，试点估算）
- **year**: 1392
- **basis**: 朝鲜初期田税/租无确数；据田制/科田/田税制度与后世估算，取10万石为试点估算（待W3校准），非史料确证。
- **note**: 试点估算；不显示为排名/分数；flows 以同单位“石（年度田税/科田租，试点估算）”增量。

## registers
- **region**: OZ-02
- **register**: registered_households
- **value**: 800000
- **unit**: 户（试点估算）
- **year**: 1392
- **basis**: 朝鲜初期户口无确数；据后世户口/户牌/人口研究估算约80万户（争议），待W3校准。
- **note**: 试点估算；不代表精确人口；户/口/奴婢数均不写死。
