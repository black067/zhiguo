# 唐—宋 · seat.east-asia-core.tang-song

- 编号：seat.east-asia-core.tang-song
- 入局年：960
- 起始年：960；主盘终年 1900
- 该席全部可入局年（号表）：618 / 960（本文件为其中 960 年）
- 来源条数：6
- 原文字数（汉字，含全部字段）：约 24,211
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.tang-song
- **dossier_ref**: dossier.east-asia-core.tang-song
- **area_era_ref**: OZ-01-B3
- **start_year**: 960
- **entry_year**: 960
- **entry_period**: E5

## arena
- **forums**（3 项）

### venue.tangsong.court
- **id**: venue.tangsong.court
- **name**: 朝堂/中枢（皇帝—中书门下—枢密院—三司）
- **note**: 宋初收兵权/强干弱枝；文臣知州/通判/转运使；台谏/宰执/皇帝。

### venue.tangsong.exam
- **id**: venue.tangsong.exam
- **name**: 礼部贡院/殿试/太学
- **note**: 科举取士/殿试；960s后逐步扩大；糊名/誊录/殿试等制度在太宗—真宗后发展。

### venue.tangsong.county
- **id**: venue.tangsong.county
- **name**: 州县—市镇（文官知县/通判/转运使）
- **note**: 两税/租佃/差役/商税/榷场；州县与市镇/乡村。
- **vetoes**（2 项）

### vetoes
- **who**: 皇帝/宰执/台谏
- **note**: 宋初皇权/宰执主导；台谏/士大夫清议；武将/节度使被收权。

### vetoes
- **who**: 辽/北汉/南方诸国（外部）
- **note**: 统一战争/边防/和战；澶渊之盟（1005）为后续条件。
- **ruling_coalition**（5 项）

## 赵匡胤（宋太祖）与皇帝—宰执
- **name**: 赵匡胤（宋太祖）与皇帝—宰执
- **role**: 陈桥兵变/称帝；收兵权/强干弱枝；统一战争

## 科举文臣/士大夫
- **name**: 科举文臣/士大夫
- **role**: 文官知州/通判/转运使；科举/文治/台谏

## 禁军/厢军—武将
- **name**: 禁军/厢军—武将
- **role**: 收兵权后被置于枢密院/三衙/皇帝控制之下；仍承担统一战争/边防

## 主户/客户（佃农）/小农
- **name**: 主户/客户（佃农）/小农
- **role**: 两税/租佃/差役/徭役；农业/手工业

## 商人/市镇/榷场
- **name**: 商人/市镇/榷场
- **role**: 商税/市镇/长途贸易；交子（1024）为后续条件
- **initial_goal_cluster_refs**: goal.tangsong.order
- **initial_current_refs**: current.tangsong.civil-supremacy；current.tangsong.land-market
- **in_force_policies**: clause.tangsong.civil；clause.tangsong.land
- **actor_refs**: actor.tangsong.crown；actor.tangsong.literati；actor.tangsong.military；actor.tangsong.peasants；actor.tangsong.merchants

## entry_card
- **who_rules**: 赵匡胤（960年陈桥兵变/称帝）与宰执/文臣；禁军/武将置于枢密院—三衙—皇帝控制；地方以文臣知州/通判/转运使。
- **promise**: 结束五代武将/藩镇/兵变之弊，收兵权/强干弱枝；以科举/文治/文官治州县；先南后北统一；轻徭/安民/通商（实际仍有两税/差役/募兵/战争负担）。
- **who_waits_for_failure**: 被收权的武将/节度使/禁军；南方诸国/北汉/辽；被两税/差役/租佃/战争负担的农民/佃农；士大夫清议/台谏。
- **debts**: 禁军/武将的兵权与俸禄/地位安排（杯酒释兵权式妥协）；文臣/士大夫的科举/官职/礼遇；统一战争/边防的军费/兵源；对农民“轻徭/安民”的承诺（实际两税/差役/募兵）
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.tangsong.unification-war
- **note**: 960年宋仅据中原/后周故地；南方诸国/北汉/辽并存；先南后北的统一战争需军费/兵源/时间。

### bottlenecks
- **fact**: fact.tangsong.tenant-economy
- **note**: 两税/租佃/差役/主户—客户关系；不抑兼并/土地买卖使客户/佃农/小农负担与流亡并存。

### bottlenecks
- **fact**: fact.tangsong.liao-pressure
- **note**: 辽/北汉/燕云未复；边防/和战/岁币（1005澶渊之盟为后续条件）与军费压力。
- **undercurrents**: 崇文抑武—强干弱枝；不抑兼并—田制不立（两税/租佃）；天命—正统/大一统；科举/文官/经学；佛教/道教/民间信仰
- **paths**: 先南后北：平南唐/吴越/北汉（975/978/979）；收兵权/强干弱枝/文官知州/转运使/三衙；科举/殿试/糊名/太学—文官政治；两税/租佃/不抑兼并/通商/榷场
- **regions**: OZ-01；SR-01-01；SR-01-02
- **world_mode**: historical_mixed

## horizon
- **start_year**: 960
- **end_year**: 1279
- **label**: 两宋（960—1279）
- **note**: W3 入场为960年宋初；北宋统一/澶渊/庆历/熙宁/靖康/南宋/蒙古为条件性发展；具体人物细节留 W3/W6。

## visibility
- **default**: court
- **note**: 皇帝/宰执/台谏/文臣朝议；科举/士人清议；州县/乡村；农民/佃农/客户多经官府/士大夫记录，自述少。
- **composite_note**: 真实政体/人物/制度为主：960年赵匡胤称帝、收兵权/强干弱枝、科举/文官、两税/租佃、先南后北均有据。入场卡的“承诺/瓶颈/潜流”为据史料重建的处境复合，不是当事人原话；宋初禁军/户口/税粮数字无确数，均以估算/争议标注。
- **evidence**（4 项）

## ev.tangsong.960
- **id**: ev.tangsong.960
- **statement**: 960年赵匡胤陈桥兵变、称帝，建北宋；随后收兵权/强干弱枝、文臣知州/通判/转运使；979年灭北汉基本统一中原；与辽/西夏（1038后）/金（1115后）/蒙古并立。
- **evidence_status**: attested
- **source_refs**: 《宋史》《续资治通鉴长编》《宋会要辑稿》；von Glahn, The Economic History of China；Mote, Imperial China 900–1800
- **date**: 960
- **place**: 开封/中原
- **uncertain**: 960年禁军/户口/田赋数字无确数；陈桥兵变细节/宋初制度时间有差异。

## ev.tangsong.civil
- **id**: ev.tangsong.civil
- **statement**: 宋初收兵权/强干弱枝；以文臣知州/通判/转运使/三衙—枢密院分割兵权；科举/文治/台谏扩展；士大夫/文官政治形成（11—13世纪）。
- **evidence_status**: attested
- **source_refs**: 《宋史》；Mote, Imperial China 900–1800；Hartwell, "Demographic, Political, and Social Transformations of China"
- **uncertain**: “重文轻武/士大夫政治”的程度/时期有争议；宋初仍有武将/禁军/统一战争。

## ev.tangsong.economy
- **id**: ev.tangsong.economy
- **statement**: 两税/租佃/主户—客户/不抑兼并；商业/市镇/商税/榷场/交子（1024）/印刷（雕版—活字11世纪）发展；财政国家化/募兵/军费。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》；von Glahn 2016；Elvin, The Pattern of the Chinese Past
- **uncertain**: “宋代商业革命/资本主义萌芽”为目的论；本包只写商业/财政/市场扩展的事实与条件。

## ev.tangsong.composite
- **id**: ev.tangsong.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据史料重建的复合处境；非宋太祖/宰执原话。
- **evidence_status**: composite
- **source_refs**: 《续资治通鉴长编》；Mote 1999；von Glahn 2016
- **disputes**（3 项）

## dispute.tangsong.civil
- **id**: dispute.tangsong.civil
- **question**: 宋初“崇文抑武/强干弱枝”如何评价？
- **positions**: 收兵权/文官政治稳定了宋初/避免藩镇兵变；也带来冗兵/冗官/边防弱/财政压力；有争议。
- **note**: 本包并列稳定与代价，不写“重文轻武=文明天性/积弱本质”。

## dispute.tangsong.market
- **id**: dispute.tangsong.market
- **question**: 宋代商业/市场是否“资本主义萌芽/近代早期”？
- **positions**: 商业/市镇/交子/印刷/远贸扩展；但目的论“资本主义萌芽/宋代近代化”受批评（Elvin/von Glahn 等）；本包不写目的论。
- **note**: 写具体商业/财政/市场事实与条件，不写“资本主义”。

## dispute.tangsong.daoxue
- **id**: dispute.tangsong.daoxue
- **question**: 道学/理学何时兴起、是否官学？
- **positions**: 11—13世纪周敦颐/二程/朱熹等；北宋理学非官学/南宋后有庆元党禁/理宗后升格；本包为960年后条件性候选。
- **note**: 道学不写成960年已存在/官学。

## composite_mark
- **type**: mixed
- **reason**: 真实政体/人物/制度为主；入场处境（承诺/瓶颈/潜流）与部分行动者边界为据史料重建的复合处境，不是原话。
- **attested_part**: 960年宋初、收兵权/强干弱枝、文臣知州/通判/转运使、科举/文官、两税/租佃、先南后北、辽/西夏/金/蒙古并立。
- **composite_part**: 入场卡；禁军/户口/税粮数估算与“复合处境”表述。
- **source_confidence**: high
- **notes**: W3 席位包（v8-writer-eastasia）。本 pack 为960年宋初；618唐为另一入局年（W4 变体）。goalClusters 用 W0 单 claim 顶层；criteria 含可检验 test；objects.flows/currentCandidates 供 W3 规则。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.tang-song

## names
- **endonym**: 宋（大宋；960年赵匡胤称帝；1127年后南宋）
- **exonyms**: Song；宋朝；北宋/南宋（后世分期）；契丹/辽、西夏、金、蒙古等对其称谓
- **period**: 960—1279（北宋960—1127；南宋1127—1279）

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物为主；入场处境、部分行动者边界与“士大夫/小农/佃农/商人”概括为据证复合；不虚构统治者。
- **attested_part**: 960年宋初、收兵权/强干弱枝、文臣知州/通判/转运使、科举/文官、两税/租佃、商业/市镇/交子/印刷、辽/西夏/金/蒙古。
- **composite_part**: 入场卡；禁军/户口/税粮/商税数字估算；部分基层/女性/佃农表述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《宋史》《续资治通鉴长编》《宋会要辑稿》及现代研究（von Glahn、Mote、Elvin、Hartwell、Lewis）；入场处境复合由这些史料重建；数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体人物细节（如宋初功臣/熙宁党人名单），以集体行动者/职务/群体为主；禁军/佃农/客户/女性/商人以制度/史料推断与承担者方式写入。
- **region_refs**: OZ-01；SR-01-01；SR-01-02
- **production_facts**: fact.tangsong.central-army；fact.tangsong.civil-officials；fact.tangsong.tenant-economy；fact.tangsong.merchant-economy；fact.tangsong.unification-war；fact.tangsong.liao-pressure；fact.tangsong.daoxue；fact.tangsong.reform-crisis；fact.tangsong.paper-money
- **relation_instances**: relation.tangsong.tenant；relation.tangsong.army；relation.tangsong.song-liao
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites；tradition.tangsong.buddhism
- **actor_refs**: actor.tangsong.crown；actor.tangsong.literati；actor.tangsong.military；actor.tangsong.peasants；actor.tangsong.merchants
- **institution_refs**: institution.tangsong.exam-bureau；institution.tangsong.army-finance
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 皇帝/宰执/文臣/台谏 vs 武将/禁军/节度使
- **note**: 宋初收兵权/强干弱枝；文臣知州/通判/转运使/三衙—枢密院分割兵权；武将/禁军仍有统一战争/边防/兵变/地位；不是“重文轻武”单线。
- **evidence**: 《宋史》/《续资治通鉴长编》；Mote/Hartwell。

## internal_differences
- **cleavage**: 主户/客户（佃农）/小农 vs 官户/形势户/商人
- **note**: 两税/租佃/差役/高利贷；主户/客户/五等户；不抑兼并/土地买卖使土地集中/佃农化；商人/市镇/商税/榷场；女性/奴婢/客户受限。
- **evidence**: 《宋史·食货志》；von Glahn；Elvin。

## internal_differences
- **cleavage**: 中原/南方/四川/西北/燕云—辽东
- **note**: 北宋/南宋/辽/西夏/金/蒙古并立；南方/四川经济/文化/交子/印刷/市镇；西北/边防/榷场；燕云未复/靖康后南北；不是单一“宋朝”。
- **evidence**: 《宋史》/辽/金史；Mote。

## internal_differences
- **cleavage**: 儒家经学/文治 vs 佛教/道教/民间信仰；道学内部/士大夫党争
- **note**: 宋初科举/经学/文庙；佛教/禅/净土/道教/民间信仰广存；道学（11—13c）兴起后有党禁/官学化；士大夫有庆历/熙宁/元祐/南宋党争；不是“儒家静态”。
- **evidence**: 《宋史》/《宋元学案》；Mote/Elman（W1 来源）。
- **conflicts**（3 项）

## conflict.tangsong.960
- **id**: conflict.tangsong.960
- **when**: 960—979
- **between**: 宋（赵匡胤/文臣/禁军） vs 后周旧部/南方诸国/北汉/辽
- **issue**: 陈桥兵变/收兵权/强干弱枝；先南后北的统一战争（968? 平荆南/后蜀/南汉/南唐/吴越/北汉）；辽/北汉/燕云。
- **outcome**: 北宋基本统一中原/南方；文官/科举/收兵权；军费/边防/辽（澶渊1005）/西夏（1038）压力；不是无代价统一。
- **evidence_status**: attested
- **note**: 《宋史》/《续资治通鉴长编》；统一战争/死亡/赋役负担记录偏国家/士大夫视角。

## conflict.tangsong.reform
- **id**: conflict.tangsong.reform
- **when**: 1043—1085
- **between**: 庆历/熙宁/元祐士大夫派别 vs 皇帝/宰执/既得利益
- **issue**: 庆历新政（范仲淹等，1043）/熙宁新法（王安石，1069：青苗/募役/市易/方田均税等）/元祐更化；党争/贬谪。
- **outcome**: 新法/旧法反复；财政/军事/科举/商业改革；士大夫党争/党禁；对农民/商人/地主负担不同；不是“变法=进步/保守=落后”。
- **evidence_status**: attested
- **note**: 《宋史》/《续资治通鉴长编》/王安石/司马光文集；评价争议。

## conflict.tangsong.jingkang
- **id**: conflict.tangsong.jingkang
- **when**: 1127—1279
- **between**: 北宋/南宋 vs 金/蒙古
- **issue**: 靖康之变（1127）/南宋建立/宋金和战/宋蒙战争（1234后）/崖山（1279）；人口南迁/财政/军事/道学/印刷/商业。
- **outcome**: 南宋偏安/南方开发/海外贸易/道学官学/财政危机；1279蒙古灭宋；记忆/正统/华夷/遗民。
- **evidence_status**: attested
- **note**: 《宋史》/《金史》/《元史》；评价争议（“积弱/重文轻武”本质化需避免）。
- **external_links**（7 项）

## 欧亚丝路—草原商道
- **ref**: NET-02
- **name**: 欧亚丝路—草原商道
- **note**: 宋—辽/西夏/金/回鹘/中亚贸易；茶马/榷场/丝/瓷/香药。

## 印度洋—地中海航运圈
- **ref**: NET-01
- **name**: 印度洋—地中海航运圈
- **note**: 广州/泉州/明州/市舶司/海外贸易；宋钱/瓷/丝/香药；海路兴起。

## 知识—技术传播带
- **ref**: NET-11
- **name**: 知识—技术传播带
- **note**: 印刷/火药/指南针/水密舱/纸币/农书/医学；宋—辽/西夏/金/朝鲜/日本/伊斯兰/欧洲。

## 儒教—汉字圈—科举
- **ref**: NET-10
- **name**: 儒教—汉字圈—科举
- **note**: 科举/儒学/道学/汉字/册封/贸易；辽/金/西夏/朝鲜/日本/越南。

## 朝鲜/日本/琉球
- **ref**: OZ-02
- **name**: 朝鲜/日本/琉球
- **note**: 宋—高丽/日本/琉球贸易/僧侣/书籍；辽/金/蒙古中介。

## 辽/西夏/金/蒙古/西域
- **ref**: OZ-03
- **name**: 辽/西夏/金/蒙古/西域
- **note**: 茶马/榷场/岁币/战争/和亲?（宋无和亲；以和议/岁币）；草原/绿洲/藏地。

## 东南亚/南海
- **ref**: OZ-05
- **name**: 东南亚/南海
- **note**: 市舶/香药/瓷/丝/贸易；宋—占城/真腊/三佛齐/爪哇。
- **succession_graph**（4 项）

## succession_graph
- **from**: 后周/五代
- **to**: 北宋
- **year**: 960
- **type**: 兵变/易姓
- **note**: 960年赵匡胤陈桥兵变、称帝；收兵权/强干弱枝；先南后北统一（979灭北汉）。
- **condition**: 禁军/文臣支持；五代兵变/藩镇/统一条件。

## succession_graph
- **from**: 北宋
- **to**: 南宋
- **year**: 1127
- **type**: 外患/南迁
- **note**: 靖康之变（1127）金灭北宋；赵构南渡建立南宋；宋金和战/绍兴和议（1141）。
- **condition**: 金/蒙古压力；南方/士大夫/军民；财政/军事。

## succession_graph
- **from**: 南宋
- **to**: 元
- **year**: 1279
- **type**: 征服/亡国
- **note**: 蒙古/元灭金（1234）/灭南宋（1279）；崖山；元朝/行省/儒户/道学/印刷/商业延续。
- **condition**: 蒙古/元军事/财政/汉族士大夫/商人合作/抵抗；不是“文明/野蛮”本质。

## succession_graph
- **from**: 宋
- **to**: 明
- **year**: 1368
- **type**: 易姓/恢复
- **note**: 元末/红巾/朱元璋；1368明开国；宋/元制度/士大夫/科举/商业/印刷/道学延续（明制/里甲/黄册等为后续）。
- **condition**: 元末战争/财政/民族/农民/士大夫；明朝重建。
- **seat_refs**: seat.east-asia-core.tang-song
- **currents_by_era**（2 项）

## currents_by_era
- **era**: B3（960起）
- **current_ref**: current.tangsong.civil-supremacy
- **note**: 崇文抑武—强干弱枝：960年宋初即具条件；后经文官/科举/台谏/仁宗—神宗—南宋发展。

## currents_by_era
- **era**: B3（960起）
- **current_ref**: current.tangsong.land-market
- **note**: 不抑兼并—田制不立（两税/租佃）：宋初两税/租佃/土地买卖/商业；后经熙宁/南宋/财政变化。
- **sources**（6 项）

## 《宋史》（元脱脱等修）
- **label**: 《宋史》（元脱脱等修）
- **type**: primary
- **note**: 宋朝正史；制度/人物/经济/对外；元朝史臣立场。；成书/年代待考；W11 书目补全

## 李焘《续资治通鉴长编》（北宋编年）；《宋会要辑稿》
- **label**: 李焘《续资治通鉴长编》（北宋编年）；《宋会要辑稿》
- **type**: primary
- **note**: 北宋/南宋制度/财政/政治/诏令；士大夫视角。；成书/年代待考；W11 书目补全

## Richard von Glahn, The Economic History of China: From Antiquity to the Nineteenth Century (Cambridge University Press, 2016)
- **label**: Richard von Glahn, The Economic History of China: From Antiquity to the Nineteenth Century (Cambridge University Press, 2016)
- **type**: secondary
- **note**: 宋代经济/市场/财政/白银/商业；反对“资本主义萌芽”目的论。

## Frederick W. Mote, Imperial China 900–1800 (Harvard University Press, 1999)
- **label**: Frederick W. Mote, Imperial China 900–1800 (Harvard University Press, 1999)
- **type**: secondary
- **note**: 宋/辽/金/元/明/清通史；制度/文化/对外。

## Mark Elvin, The Pattern of the Chinese Past (Stanford University Press, 1973)
- **label**: Mark Elvin, The Pattern of the Chinese Past (Stanford University Press, 1973)
- **type**: secondary
- **note**: 宋代经济/技术/高水平均衡；争议性解释。

## Robert M. Hartwell, "Demographic, Political, and Social Transformations of China, 750–1550," Harvard Journal of Asiatic Studies 42 (1982)
- **label**: Robert M. Hartwell, "Demographic, Political, and Social Transformations of China, 750–1550," Harvard Journal of Asiatic Studies 42 (1982)
- **type**: secondary
- **note**: 唐宋—宋元人口/政治/社会转型；士大夫/科举/商业。
- **evidence**（4 项）

## ev.tangsong.dossier.960
- **id**: ev.tangsong.dossier.960
- **statement**: 960年赵匡胤称帝/北宋建立；收兵权/强干弱枝；文臣知州/通判/转运使；979灭北汉；辽/西夏/金/蒙古并立。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《续资治通鉴长编》；Mote 1999
- **uncertain**: 宋初制度/人物/数字细节有争议；本包不写死人物。

## ev.tangsong.dossier.econ
- **id**: ev.tangsong.dossier.econ
- **statement**: 两税/租佃/主户—客户；不抑兼并/土地买卖；商业/市镇/商税/榷场/交子（1024）/印刷；财政国家化/募兵/军费。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》；von Glahn 2016；Elvin 1973
- **uncertain**: “宋代商业革命/资本主义萌芽”为目的论；数字/人口/田亩无确数。

## ev.tangsong.dossier.daoxue
- **id**: ev.tangsong.dossier.daoxue
- **statement**: 道学（周敦颐/二程/朱熹）11—13世纪兴起；北宋非官学/南宋后党禁/理宗后升格；科举/书院/印刷/士大夫。
- **evidence_status**: debated
- **source_refs**: 《宋史·道学传》；《宋元学案》；Mote 1999
- **uncertain**: 道学/理学分期/官学化/程朱陆王关系有争议；本包为960年后候选。

## ev.tangsong.dossier.composite
- **id**: ev.tangsong.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据史料的分析概括；部分基层数字/女性/佃农表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: 《宋史》；von Glahn 2016；Mote 1999
- **disputes**（3 项）

## dispute.tangsong.dossier.civil
- **id**: dispute.tangsong.dossier.civil
- **question**: 宋初“崇文抑武/强干弱枝”评价？
- **positions**: 收兵权/文官政治/科举/士大夫稳定；冗兵/冗官/边防弱/财政压力；有争议。
- **note**: 本包并列稳定与代价，不写“积弱/文明天性”。

## dispute.tangsong.dossier.market
- **id**: dispute.tangsong.dossier.market
- **question**: 宋代商业/市场是否“资本主义萌芽/近代早期”？
- **positions**: 商业/市镇/交子/印刷/远贸扩展；目的论受批评（Elvin/von Glahn）；本包不写目的论。
- **note**: 写具体商业/财政/市场事实。

## dispute.tangsong.dossier.daoxue
- **id**: dispute.tangsong.dossier.daoxue
- **question**: 道学/理学兴起与官学化？
- **positions**: 11—13世纪；北宋非官学/南宋党禁/理宗后升格；分期/评价有争议。
- **note**: 960入场为候选，不写成已存在。
- **source_confidence**: high
- **recorded_by**（4 项）

## recorded_by
- **who**: 《宋史》/《续资治通鉴长编》/《宋会要辑稿》编纂者
- **perspective**: 宋/元士大夫/史官；皇帝/官僚/士大夫视角；对农民/佃农/客户/女性/商人有立场。

## recorded_by
- **who**: 宋人文集/笔记/奏议/地方志
- **perspective**: 士大夫/官员/士林；关注制度/政治/文化/地方；基层/女性/佃农自述少。

## recorded_by
- **who**: 辽/金/西夏/元/高丽/日本/阿拉伯/欧洲记录
- **perspective**: 外部观察；对宋/战争/贸易/文化有不同利益/立场。

## recorded_by
- **who**: 现代研究者（von Glahn、Mote、Elvin、Hartwell 等）
- **perspective**: 多语史料/社会科学/经济史/区域史；对宋代变革/市场/士大夫/道学有争论。
- **silences**（3 项）

## silences
- **who**: 客户/佃农/小农/女性/儿童/奴婢/佃仆
- **what**: 租佃/两税/差役/高利贷/家内劳动/逃亡/抗争的亲历
- **why**: 多经官府/士大夫/地主记录；客户/佃农/女性/儿童自述极少；统计为估算。
- **evidence_status**: inferred
- **recorded_by**: 《宋史·食货志》；《续资治通鉴长编》；士大夫文集
- **perspective**: 国家/士大夫/地主
- **note**: 本包以 relation/outcome/actor 保留其承担与逃亡/抗争，不写成单纯受害者。

## silences
- **who**: 被收权的武将/禁军/厢军/边民
- **what**: 兵权/地位/俸禄/战争/戍边/死亡
- **why**: 士大夫/官修史书多记“收兵权/重文轻武”正面；武将/士兵自述少；军费/兵变/边防记录偏国家。
- **evidence_status**: inferred
- **recorded_by**: 《宋史·兵志》；《续资治通鉴长编》
- **perspective**: 皇帝/宰执/文臣
- **note**: 本包保留武将/禁军的位置与代价，不写单线“重文轻武”。

## silences
- **who**: 辽/西夏/金/蒙古统治下的汉人/契丹/党项/女真/蒙古平民；南宋灭亡后的遗民
- **what**: 战争/迁徙/赋役/身份/记忆
- **why**: 多经宋/辽/金/元史官/士大夫记录；失败者/平民/女性/儿童自述少。
- **evidence_status**: debated
- **recorded_by**: 《宋史》/《辽史》/《金史》/《元史》
- **perspective**: 各朝史官/士大夫
- **note**: 本包避免“文明/野蛮”“民族优劣”本质化。
- **silences_note**: 沉默源于史料结构与记录者立场，非“无历史”；本包用制度/推断/承担者方式补足。
- **counterfactual_marks**（1 项）

## counterfactual_marks
- **mark**: 不写“必然重文轻武/积弱/商业革命”：960年宋初仍有武将/禁军/统一战争；文官/科举/商业/道学/熙宁新法为条件性发展；若统一/边防/财政/继承条件不同，可能不同。
- **status**: counterfactual
- **must_not_collapse**: 不能把宋写成“重文轻武=积弱/文明天性”或“儒家专制/静态”：宋初收兵权/文官/科举/商业/财政/道学/党争/抗战/变法显示内部张力；也带来冗兵/冗官/边防/财政代价。；不能把“不抑兼并/租佃/商业/交子/印刷”写成“资本主义萌芽/近代化”：是具体市场/财政/技术条件，不是目的论阶段。；不能把客户/佃农/小农/女性/奴婢/佃仆只写成受害者：有逃亡/抗争/市场/家庭/流动；也不能浪漫化。；不能把辽/西夏/金/蒙古写成“野蛮/外族打断”：并立/贸易/榷场/制度/文化交流与战争并存。；不能把道学/理学写成960年已官学/全社会统一；佛教/道教/民间信仰/士大夫党争/地方多样并存。；不能把“统一/文治/科举/商业”当无代价进步；须写军费/差役/租佃/战争/党争/被排除者。
- **key_debates**（4 项）

## key_debates
- **debate**: 宋初收兵权/崇文抑武/士大夫政治
- **positions**: 稳定/文治 vs 冗兵/冗官/边防/财政；有争议。

## key_debates
- **debate**: 宋代商业/市场/财政国家化
- **positions**: 商业/市镇/交子/印刷/远贸扩展 vs “资本主义萌芽/近代早期”目的论批评（Elvin/von Glahn）。

## key_debates
- **debate**: 道学/理学与科举/士大夫
- **positions**: 11—13世纪兴起；北宋非官学/南宋党禁/官学化；分期/评价有争议。

## key_debates
- **debate**: 熙宁新法/党争
- **positions**: 富国强兵/财政 vs 扰民/党争/执行走样；评价争议，不写“变法=进步”。
- **sensitivity_notes**: 客户/佃农/小农/女性/奴婢/佃仆的租佃/差役/高利贷/家内劳动/逃亡/抗争：史料多经士大夫/官府，本包保留承担者/两档叙述，不猎奇/不浪漫化。；战争（统一/宋辽/宋夏/宋金/宋蒙）中的屠杀/掳掠/饥荒/迁徙：以承担者/两档叙述保留，不细写暴行；避免“文明/野蛮/民族优劣”本质化。；党争/贬谪/文字狱?（乌台诗案等）以概括处理，不写名单/细节；不把士大夫浪漫化。；女性/儿童/客户/佃农/奴婢自述少；本包标明沉默/视角。；避免“宋代=资本主义萌芽/近代早期”“重文轻武=积弱”“儒家=静态/专制”等刻板/目的论。
- **avoid_list**: “宋代商业=资本主义萌芽/近代化/资本主义”目的论；“重文轻武=积弱/文明天性”本质化；“儒家/道学=静态/专制/全社会统一”单一叙事；“辽/西夏/金/蒙古=野蛮/外族打断”；“变法=进步/保守=落后”“王安石/司马光=善恶二元”；把现代“民族主义/自由主义/资本主义/现代化”倒投到960—1279；把客户/佃农/小农/女性/奴婢只当受害者或数字
- **notes**: W3 席位档案；真实为主、复合标注；人物细节与史实核验留 W4/W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.tangsong.strong-crown**: 是
- **fact.tangsong.civil-officials**: 是
- **fact.tangsong.tenant-economy**: 是
- **fact.tangsong.merchant-economy**: 是
- **fact.tangsong.unification-war**: 是
- **fact.tangsong.liao-pressure**: 是
- **fact.tangsong.daoxue**: 否
- **fact.tangsong.reform-crisis**: 否
- **fact.tangsong.printing-expansion**: 否
- **fact.tangsong.paper-money**: 否
- **fact.tangsong.peace**: 否
- **fact.tangsong.landlord-evasion**: 否
- **actors**（5 项）

## actor.tangsong.crown
- **id**: actor.tangsong.crown
- **name**: 宋太祖/皇帝—宰执（中书门下—枢密院—三司）
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.tangsong.army；relation.tangsong.song-liao
- **identity**: 皇帝/宰执/枢密院/三司；宋太祖/太宗/真宗等
- **org**: 皇权—中书门下—枢密院—三司—台谏
- **resources**: 皇权/禁军/枢密院；两税/商税/榷场/财政；科举/官职/文官；外交/和战/岁币；天命/正统/统一战争

### organization
- **type**: 皇权—宰执—文官—禁军
- **reach**: 中原/南方/西北/边疆；960后统一战争
- **note**: 宋初皇权/宰执主导；台谏/士大夫/文官/武将/地方并存；非现代国家。
- **channels**（4 项）

### 朝议/诏令
- **name**: 朝议/诏令

### 中书门下/枢密院/三司
- **name**: 中书门下/枢密院/三司

### 科举/官职
- **name**: 科举/官职

### 统一战争/边防/和议
- **name**: 统一战争/边防/和议
- **exit_options**: 皇位继承/政变/兵变；辽/金/蒙古压力；靖康/南宋（后续）
- **venues**: venue.tangsong.court；venue.tangsong.exam
- **demands**: 收兵权/禁军/财政；文官/科举/士大夫支持；统一/边防/和议；两税/商税/榷场/军费
- **red_lines**: 武将/藩镇/兵变/割据；辽/北汉/南方诸国抵抗/威胁；财政/军费/边防崩溃；士大夫/台谏/清议反对
- **posture**: 收兵权—文治—统一/边防；皇权/宰执/台谏/士大夫博弈
- **alliances**: actor.tangsong.literati（文官/科举）；actor.tangsong.military（禁军/边防，条件性）
- **rivals**: actor.tangsong.military（被收权/兵变风险）；辽/北汉/南方诸国/西夏/金/蒙古；士大夫党争/台谏
- **evidence**（1 项）

### ev.actor.tangsong.crown
- **id**: ev.actor.tangsong.crown
- **statement**: 960年赵匡胤称帝/北宋；收兵权/强干弱枝；文臣知州/通判/转运使；979灭北汉；后辽/西夏/金/蒙古并立；靖康/南宋。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《续资治通鉴长编》；Mote 1999

## actor.tangsong.literati
- **id**: actor.tangsong.literati
- **name**: 科举文臣/士大夫
- **archetype**: ruling_coalition；idea_knowledge_actor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.tangsong.tenant；relation.tangsong.army
- **identity**: 进士/科举文官/士大夫/台谏/馆阁
- **org**: 科举—文官—台谏—书院/州县学
- **resources**: 经学/科举/文章/道学；官职/俸禄/台谏/清议；文官知州/通判/转运使；土地/俸禄/家族；书院/州县学/印刷

### organization
- **type**: 士大夫/文官网络（科举—家族—书院）
- **reach**: 中央—州县；北宋—南宋
- **note**: 非现代知识分子/政党；有庆历/熙宁/元祐/南宋党争；道学兴起。
- **channels**（4 项）

### 科举/太学/州县学/书院
- **name**: 科举/太学/州县学/书院

### 朝议/台谏/奏议
- **name**: 朝议/台谏/奏议

### 文集/经学/道学/印刷
- **name**: 文集/经学/道学/印刷

### 文官知州/通判/转运使
- **name**: 文官知州/通判/转运使
- **exit_options**: 党争/贬谪/罢官；隐退/书院讲学；南宋/蒙古/元（官员/儒户）
- **venues**: venue.tangsong.court；venue.tangsong.exam
- **demands**: 文官/科举/士大夫政治；经学/道学/礼法/祖宗之法；台谏/清议/谏诤；轻徭/宽商/财政/边防/和战
- **red_lines**: 武将/宦官/外戚/权臣专权；科举不公/文字狱/党禁；辽/金/蒙古/外患；道学/士大夫受辱/贬谪
- **posture**: 文治/谏诤—与皇权/宰执/武将/士大夫派别竞争/合作
- **alliances**: actor.tangsong.crown（科举/文治/文官）；actor.tangsong.peasants（安民/轻徭话语，条件性）
- **rivals**: actor.tangsong.military（武将/兵权）；士大夫内部派别（庆历/熙宁/元祐/南宋党争）；辽/金/蒙古（主战/主和）
- **evidence**（1 项）

### ev.actor.tangsong.literati
- **id**: ev.actor.tangsong.literati
- **statement**: 宋初科举/文官/台谏/文治；文臣知州/通判/转运使；庆历/熙宁/元祐党争；道学/书院/印刷；南宋/元科举/儒户。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《续资治通鉴长编》；Hartwell 1982；Mote 1999
- **uncertain**: 士大夫政治/道学/党争分期/评价有争议；本包不写人物名单。

## actor.tangsong.military
- **id**: actor.tangsong.military
- **name**: 禁军/厢军—武将（枢密院—三衙—皇帝控制）
- **archetype**: intermediary_executor；ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.tangsong.army
- **identity**: 禁军/厢军/武将/节度使/边防
- **resources**: 禁军/厢军/骑兵/兵器；军俸/粮草/军费；武艺/战功/边防；武臣/节度使/军功集团

### organization
- **type**: 禁军—厢军—武将/边防
- **reach**: 京师—州县—边疆；宋初统一战争/辽/西夏/金/蒙古
- **note**: 收兵权后置于枢密院/三衙/皇帝；仍有兵变/地位/军费/边防问题；非现代军队。
- **channels**（3 项）

### 枢密院—三衙
- **name**: 枢密院—三衙

### 禁军/厢军/戍边
- **name**: 禁军/厢军/戍边

### 军功/武举/荫补
- **name**: 军功/武举/荫补
- **exit_options**: 被收兵权/罢官/贬谪；兵变/战死/投降；南宋/蒙古/元
- **venues**: venue.tangsong.court
- **demands**: 军俸/粮草/军费；兵权/地位/军功；边防/统一战争/和战；武臣/禁军/节度使的待遇
- **red_lines**: 杯酒释兵权/被收权/削藩；军费/粮草不足；文臣/枢密院压制/猜忌；和议/岁币/投降
- **posture**: 被收权—服从—条件性兵变/主战/主和
- **alliances**: actor.tangsong.crown（皇权/军费，条件性）
- **rivals**: actor.tangsong.literati（文臣掌枢密/文治）；辽/西夏/金/蒙古；禁军内部/节度使
- **evidence**（1 项）

### ev.actor.tangsong.military
- **id**: ev.actor.tangsong.military
- **statement**: 宋初收兵权/杯酒释兵权；枢密院—三衙—皇帝控制禁军；募兵/军费/冗兵；宋辽/宋夏/宋金/宋蒙战争；武将/禁军地位复杂。
- **evidence_status**: attested
- **source_refs**: 《宋史·兵志》；《续资治通鉴长编》；Mote 1999
- **uncertain**: 兵权/军费/禁军员额/杯酒释兵权细节有争议；本包不写具体数字/人物。

## actor.tangsong.peasants
- **id**: actor.tangsong.peasants
- **name**: 主户/客户（佃农）/小农
- **archetype**: producer

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.tangsong.tenant
- **identity**: 主户/客户/佃农/小农/五等户
- **resources**: 田/佃耕/劳力；稻/麦/桑/茶/棉（后）/副业；村落/家族/水利；户籍/主户身份/差役

### organization
- **type**: 小农/佃农家庭—村落
- **reach**: 两浙/江南/四川/中原/福建/两广；受地主/官府/高利贷/差役制约
- **note**: 不是统一“农民阶级”；主户/客户/佃农/小农/手工业者差异。
- **channels**（4 项）

### 州县/乡役/里正/户长（差役）
- **name**: 州县/乡役/里正/户长（差役）

### 地主/佃租/高利贷
- **name**: 地主/佃租/高利贷

### 市场/市镇/墟市
- **name**: 市场/市镇/墟市

### 家族/村落/水利
- **name**: 家族/村落/水利
- **exit_options**: 逃亡/流移/客户化；佃农/奴婢/佃仆；起义/抗争（条件性）；科举/经商（少数）
- **venues**: venue.tangsong.county
- **demands**: 田土/佃耕/水利；轻两税/差役/徭役；免于高利贷/地主/官府侵渔；治安/免于战争
- **red_lines**: 夺田/加税/苛役/高利贷；租佃/差役/保甲/括户；战争/饥荒/流离；主户/客户/佃农身份压迫
- **posture**: 承担—拖欠/逃亡/抗争/请愿
- **alliances**: 村落/家族/水利（互助）；部分士大夫/安民话语（条件性）
- **rivals**: actor.tangsong.literati（文官/地主/差役）；地主/高利贷/豪强；战争/灾荒/官府
- **evidence**（1 项）

### ev.actor.tangsong.peasants
- **id**: ev.actor.tangsong.peasants
- **statement**: 两税/租佃/主户—客户/五等户/差役；不抑兼并/土地买卖/高利贷；客户/佃农/小农承担租税/差役/租；逃亡/抗争见记载；自述少。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》；《续资治通鉴长编》；von Glahn 2016
- **uncertain**: 户/口/田亩/租佃比例/数字有争议；客户/佃农/女性自述少；本包不写具体数字。

## actor.tangsong.merchants
- **id**: actor.tangsong.merchants
- **name**: 商人/市镇/榷场/海商
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.tangsong.tenant；relation.tangsong.song-liao
- **identity**: 行商/坐贾/市镇/榷场/海商/交子（后）
- **resources**: 丝/瓷/茶/盐/香药/布/米/纸/书籍；商税/市镇/榷场/市舶；商业/信用/交子（1024）/汇票；船/车/商队/商路；与官府/士大夫/地主/寺院的联系

### organization
- **type**: 商人/市镇/榷场/海商网络
- **reach**: 中原—江南—四川—福建—两广—海外（南海/高丽/日本/伊斯兰）
- **note**: 非现代公司；受国家专卖/商税/榷场/海禁/市舶限制；官商/私商并存。
- **channels**（4 项）

### 市镇/墟市/行会
- **name**: 市镇/墟市/行会

### 商税/榷场/市舶司
- **name**: 商税/榷场/市舶司

### 交子/信用/汇票（后）
- **name**: 交子/信用/汇票（后）

### 海路/陆路/商队
- **name**: 海路/陆路/商队
- **exit_options**: 破产/走私/改业；依附官府/权贵；海商/海外/移民
- **venues**: venue.tangsong.county（市镇/榷场，间接）；venue.tangsong.court（市舶/榷场，间接）
- **demands**: 市场/贸易安全；商税/榷场/市舶/信用/货币；海路/陆路/商队/关税；与官府/权贵/士大夫合作
- **red_lines**: 国家专卖/禁榷/海禁/重税/没收；战乱/盗匪/榷场关闭；交子/信用崩溃/通货膨胀；官府/权贵盘剥
- **posture**: 求利—与官府/市场/海路/陆路互动；条件性走私/官商
- **alliances**: actor.tangsong.crown（商税/榷场/市舶）；actor.tangsong.literati（士大夫/市场/消费）
- **rivals**: 国家专卖/禁榷/重税；同行/海商/榷场竞争；盗匪/战乱/海禁
- **evidence**（1 项）

### ev.actor.tangsong.merchants
- **id**: ev.actor.tangsong.merchants
- **statement**: 宋代商业/市镇/商税/榷场/市舶/交子（1024）/海商/远贸；国家专卖/禁榷/商税；商人与士大夫/官府/地主/海外互动；规模/数字有争议。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》；《宋会要辑稿》；von Glahn 2016
- **uncertain**: 商业/商税/城市/海外贸易规模无确数；本包不写具体数字；不写“资本主义萌芽”。
- **relations**（3 项）

## relation.tangsong.tenant
- **id**: relation.tangsong.tenant
- **region_id**: OZ-01
- **sector**: 农业/租佃—两税—差役
- **type**: 主户—客户（佃农）/小农（租佃—两税并存）

### fields
- **possession_control**: 田土私有/买卖/地主/寺院/官田/小农占有并存；不抑兼并；客户/佃农向地主佃耕；国家以两税/户籍/田籍介入。
- **labor_coercion_consent**: 佃农/客户交租/劳役/高利贷；小农承担两税/差役；租佃契约/买卖/雇佣/逃亡并存；国家强制与市场/家族/习俗并用。
- **surplus_extraction**: 两税（夏税/秋税）/身丁钱/差役/租/高利贷；地主—佃农租；国家—地主—小农/客户分配；商业/商税补充。
- **exchange_credit_redistribution**: 市场/市镇/墟市/交子（1024）/信用/汇票；国家再分配（俸禄/军费/赈济/水利）；高利贷/典当/土地买卖。
- **membership_exit**: 主户/客户/佃农身份；可迁徙/逃亡/客户化/经商/科举（少数）；客户/佃农依附/契约/高利贷；女性/奴婢/佃仆受限。
- **legitimation_opposition**: “仁政/安民/轻徭/重农”话语与“不抑兼并/两税”事实；反对来自逃亡/欠税/抗争/士大夫批评/变法（庆历/熙宁）。
- **terms**: 两税（夏税/秋税）/身丁钱；差役/徭役/夫役；佃租/高利贷/典当/土地买卖；主户/客户/五等户；不抑兼并/田制不立

### predominance
- **status**: 主导（农业/税役）；主户/客户/佃农/小农关系；商业/市镇并存
- **basis**: 两税法/宋代租佃/主户—客户/不抑兼并；《宋史·食货志》/von Glahn。

### coexistence
- **with**: relation.tangsong.army / relation.tangsong.song-liao
- **mode**: 并存/互嵌（财政/军费/边防/市场）
- **reversal_paths**: 土地兼并/高利贷/差役→客户化/佃农化/流亡/抗争；熙宁新法/方田均税/青苗/免役可调整（条件性）；南宋/元/明土地/税制变化
- **recent_changes**: 960年宋初承唐末五代两税/租佃；北宋中期庆历/熙宁变法；南宋/元/明变化

### settlement
- **region**: OZ-01
- **register**: tax_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.5
- **coercion**: 0.2
- **requires**: fact.tangsong.tenant-economy
- **note**: 期结算示意：租佃/两税/差役的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（2 项）

### 《宋史·食货志》；《续资治通鉴长编》
- **label**: 《宋史·食货志》；《续资治通鉴长编》
- **note**: 两税/租佃/主户/客户/差役/高利贷；国家/士大夫视角。

### von Glahn 2016; Elvin 1973; Hartwell 1982
- **label**: von Glahn 2016; Elvin 1973; Hartwell 1982
- **note**: 宋代经济/土地/市场/人口/社会；估算/争议。

## relation.tangsong.army
- **id**: relation.tangsong.army
- **region_id**: OZ-01
- **sector**: 军事—财政—募兵
- **type**: 皇帝/文臣—禁军/武将（募兵—军费—收兵权）

### fields
- **possession_control**: 禁军/厢军由皇帝/枢密院/三衙控制；文臣掌枢密；武将/节度使被收权/调任；军俸/粮草由三司/转运使/州县供给。
- **labor_coercion_consent**: 募兵/军俸/戍边/征战；禁军/厢军/士兵/武将服从—兵变/逃亡/投降并存；文臣/皇帝猜忌/控制。
- **surplus_extraction**: 两税/商税/专卖/榷场/军费/军俸/粮草；财政国家化/募兵/冗兵/冗费；军费占财政大。
- **exchange_credit_redistribution**: 军俸/粮草/物资/马匹/兵器/布帛；三司/转运使/州县调拨；榷场/买马/边贸。
- **membership_exit**: 士兵/武将可募/升/贬/退役/逃亡/兵变；禁军/厢军/武将身份/军功/荫补；文臣/枢密院/皇帝控制。
- **legitimation_opposition**: 收兵权/防藩镇/文治/“强干弱枝”正当化；反对来自武将/禁军/边防/主战/士大夫批评冗兵/财政。
- **terms**: 禁军/厢军/募兵/军俸；枢密院—三衙—文臣掌兵；军费/粮草/三司/转运使；收兵权/杯酒释兵权（961）；统一战争/边防/和议/岁币

### predominance
- **status**: 主导（军事—财政）；文臣/皇帝控制禁军；武将/禁军仍有边防/统一/兵变/地位
- **basis**: 《宋史·兵志》/《续资治通鉴长编》；宋初收兵权/募兵/军费。

### coexistence
- **with**: relation.tangsong.tenant / relation.tangsong.song-liao
- **mode**: 互嵌（军费来自两税/商税；边防/和战）
- **reversal_paths**: 军费/冗兵/财政危机→改革（庆历/熙宁）/裁军/保甲（条件性）；辽/西夏/金/蒙古压力→主战/和议/南迁/亡国；武将/兵变/藩镇复起（条件性）
- **recent_changes**: 960年收兵权/强干弱枝；979统一；1005澶渊；1038西夏；1127靖康；1279元灭宋
- **sources**（2 项）

### 《宋史·兵志》；《续资治通鉴长编》
- **label**: 《宋史·兵志》；《续资治通鉴长编》
- **note**: 禁军/厢军/募兵/军费/收兵权；国家/士大夫视角。

### Mote 1999; Hartwell 1982
- **label**: Mote 1999; Hartwell 1982
- **note**: 宋/辽/金/元军事/财政/国家。

## relation.tangsong.song-liao
- **id**: relation.tangsong.song-liao
- **region_id**: OZ-01
- **sector**: 对外—战争/和议/榷场
- **type**: 宋—辽/北汉/西夏/金/蒙古（并立—战争—和议—榷场）

### fields
- **possession_control**: 宋/辽/西夏/金/蒙古各自领土/政权；燕云/河西/辽东/中原/南方；羁縻/朝贡/榷场/岁币。
- **labor_coercion_consent**: 战争/征兵/军费/民夫/粮草；和议/岁币/边界/榷场；逃难/迁徙/俘虏/投降/合作。
- **surplus_extraction**: 岁币/银绢/榷场/茶马/商税/贡物；战利品/掠获；宋朝财政/辽/西夏/金/蒙古。
- **exchange_credit_redistribution**: 榷场/茶马互市/走私/使节/朝贡/和议；丝/瓷/茶/盐/马/香药/银/绢；文化/宗教/印刷/技术。
- **membership_exit**: 宋人/辽/西夏/金/蒙古治下人群；迁徙/俘虏/归附/通婚/双语；亡国/遗民/合作/抵抗；边界/身份流动。
- **legitimation_opposition**: “天命/正统/华夷/大一统” vs 现实并立/岁币/和议；主战/主和/士大夫/武将/民众；不是现代“民族/主权”。
- **terms**: 战争/和议/岁币（1005澶渊/1044庆历和议等）；榷场/茶马/走私；使节/朝贡/册封/书信；燕云/河西/辽东/中原；主战/主和/边防

### predominance
- **status**: 并立/战争—和议—贸易并存；960年宋辽/北汉/南方诸国战争；1005后宋辽和议/榷场；1038后宋夏；1115后金；蒙古。
- **basis**: 《宋史》/《辽史》/《金史》/《元史》；Mote。

### coexistence
- **with**: relation.tangsong.army / relation.tangsong.tenant（军费/岁币/榷场）
- **mode**: 战争/和议/贸易/文化并存
- **reversal_paths**: 和议/岁币/榷场可因战争/扩张/内部危机破裂；辽/西夏/金/蒙古兴衰；宋南迁/亡国；和平/贸易/文化/技术交流（条件性）
- **recent_changes**: 960宋初/979统一/1005澶渊/1038西夏/1044庆历和议/1127靖康/1141绍兴和议/1234金亡/1279宋亡
- **sources**（2 项）

### 《宋史》/《辽史》/《西夏书事》/《金史》/《元史》
- **label**: 《宋史》/《辽史》/《西夏书事》/《金史》/《元史》
- **note**: 宋与辽/西夏/金/蒙古战争/和议/榷场；各朝史官立场。

### Mote 1999; Hansen 2012（W1 来源）
- **label**: Mote 1999; Hansen 2012（W1 来源）
- **note**: 多政权并立/贸易/文化交流；避免“民族/文明”本质化。
- **institutions**（2 项）

## institution.tangsong.exam-bureau
- **id**: institution.tangsong.exam-bureau
- **type**: 科举—文官—台谏（取士/文治）
- **carrier**: 皇帝/文臣/士大夫
- **rules**: 科举取士（进士/诸科/武举/制科等）；殿试/糊名/誊录/锁院（太宗—真宗后逐步）；太学/州县学/书院（后）。；文臣知州/通判/转运使/台谏/馆阁；科举/门荫/荐举/荫补并存；士大夫/文官政治。；科举/文官与皇权/宰执/台谏/党争/道学互动；不是现代文官考试/民主。
- **resources**: 科举/官职/俸禄；经学/文章/道学/礼法；太学/州县学/书院/印刷；台谏/清议/奏议
- **venue_refs**: venue.tangsong.exam；venue.tangsong.court
- **creation_conditions**: fact.tangsong.civil-officials；fact.tangsong.strong-crown
- **evidence**（1 项）

### ev.inst.tangsong.exam
- **id**: ev.inst.tangsong.exam
- **statement**: 宋初承唐/五代科举；太宗—真宗后殿试/糊名/誊录/锁院；太学/州县学/书院；文臣知州/通判/转运使/台谏；士大夫/党争/道学。
- **evidence_status**: attested
- **source_refs**: 《宋史·选举志》；《续资治通鉴长编》；Hartwell 1982；Mote 1999
- **uncertain**: 科举规模/录取/殿试/糊名时间有差异；本包以条件性表述。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 士大夫/党争/门阀/请托把持科举/台谏
- **who_benefits**: 士大夫派别/官户/世家
- **who_bears**: 寒门/客户/佃农/平民
- **evidence**: 宋史/长编；庆历/熙宁/元祐党争
- **consequence**: 科举/台谏成为党争/身份再生产；社会流动受限。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 皇权以科举/文官/台谏吸纳士大夫；士大夫以文治/谏诤支持皇权
- **who_benefits**: 皇帝/文臣/士大夫
- **who_bears**: 武将/禁军/农民/客户
- **evidence**: 宋初收兵权/文治/科举
- **consequence**: 文官政治/士大夫/科举扩张；武将/禁军地位下降/军费/边防问题。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 道学/书院/经学重释科举/文治/士大夫
- **who_benefits**: 道学/士林
- **who_bears**: 科举/文官/旧学
- **evidence**: 道学/书院/印刷
- **consequence**: 道学/经学/书院影响科举/士风；党禁/官学化（南宋后）。
- **corruption**（1 项）

#### corruption
- **trigger**: 党争/科举舞弊/台谏党同伐异/文字狱
- **who_benefits**: 权臣/派别
- **who_bears**: 士大夫/寒门/国家
- **evidence**: 庆历/熙宁/元祐/南宋党争/乌台诗案
- **consequence**: 士大夫分裂/贬谪/文字狱；科举/台谏公信受损。

## institution.tangsong.army-finance
- **id**: institution.tangsong.army-finance
- **type**: 枢密院—三衙—禁军/募兵—三司/转运使（收兵权—财政）
- **carrier**: 皇帝/文臣/武将/三司/转运使
- **rules**: 枢密院（文臣掌兵）/三衙（殿前司/侍卫马军司/侍卫步军司）/禁军—厢军—募兵；皇帝/文臣控制。；三司/转运使/州县管理两税/商税/专卖/军费/粮草；财政国家化/募兵/冗兵/冗费。；收兵权/强干弱枝/杯酒释兵权（961）；武将/节度使被收权/调任；边防/统一/和战。
- **resources**: 禁军/厢军/兵器/马匹；两税/商税/专卖/榷场/岁币；三司/转运使/州县/仓廪；枢密院/三衙/皇帝诏令
- **venue_refs**: venue.tangsong.court；venue.tangsong.county
- **creation_conditions**: fact.tangsong.strong-crown；fact.tangsong.central-army
- **evidence**（1 项）

### ev.inst.tangsong.army
- **id**: ev.inst.tangsong.army
- **statement**: 宋初收兵权/强干弱枝；枢密院—三衙—禁军/厢军/募兵；三司/转运使/州县财政；军费/冗兵/边防/和战；庆历/熙宁改革（保甲/将兵等）。
- **evidence_status**: attested
- **source_refs**: 《宋史·兵志》/《职官志》/《食货志》；《续资治通鉴长编》；Mote 1999
- **uncertain**: 军制/财政/禁军员额/军费数字有争议；本包不写具体数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 文臣/宰执/宦官/权臣控制枢密院/三衙/军费
- **who_benefits**: 权臣/文臣/宰执
- **who_bears**: 武将/禁军/农民/财政
- **evidence**: 宋史/长编；军政/党争
- **consequence**: 军政腐败/指挥失灵/军费/冗兵；边防/统一/抗战受损。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 皇帝以军俸/官职/赏赐收买武将/禁军；以文臣掌枢密
- **who_benefits**: 皇帝/文臣/武将（条件性）
- **who_bears**: 农民/两税/商税/财政
- **evidence**: 杯酒释兵权/收兵权/军俸
- **consequence**: 短期稳定/防兵变；长期冗兵/军费/边防弱/财政压力。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 庆历/熙宁/南宋改革军制（保甲/将兵/募兵/屯田）
- **who_benefits**: 皇帝/改革派/部分武将
- **who_bears**: 农民/客户/禁军/旧将
- **evidence**: 宋史/长编；王安石/范仲淹
- **consequence**: 军制/财政改革反复；党争/执行走样；南宋/元变化。
- **corruption**（1 项）

#### corruption
- **trigger**: 军费/粮草/军俸贪污/吃空额/冗兵/财政危机
- **who_benefits**: 武将/官员/权臣
- **who_bears**: 士兵/农民/国家
- **evidence**: 宋史/长编；财政/军政记载
- **consequence**: 军队战斗力/财政/边防危机；逃亡/兵变/抗战失利。
- **venues**（3 项）

## venue.tangsong.court
- **id**: venue.tangsong.court
- **name**: 朝堂/中枢（皇帝—中书门下—枢密院—三司—台谏）
- **who_enters**: 皇帝/皇太后（摄政，条件性）；宰执/参知政事/枢密使/三司使；台谏/馆阁/经筵；武将/节度使（被收权/条件性）；士大夫/在野清议（间接）
- **procedure**: 朝议/奏议/诏令/宰执—皇帝裁断；台谏/清议/谏诤；党争/贬谪/文字狱；枢密院/三司/中书门下分工
- **veto_points**: 皇帝/皇权；宰执/台谏/士大夫清议；辽/西夏/金/蒙古压力；财政/军费/边防/党争
- **scope**: 立法/官制/财政/军事/外交/科举/礼制/人事/司法

### records_leakage
- **records**: 《宋史》/《续资治通鉴长编》/《宋会要辑稿》/奏议/文集；士大夫史官编纂
- **leakage**: 宫廷秘事/党争/文字狱/对外和议经传闻/文集/辽金元记录；客户/佃农/女性少
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.tangsong.court
- **id**: ev.venue.tangsong.court
- **statement**: 宋初中书门下/枢密院/三司/台谏/皇帝；宰执/文臣/台谏/党争；《宋史》/《长编》记载。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《续资治通鉴长编》；Mote 1999
- **notes**: 不是现代议会/公共舆论；台谏/清议/经筵不是现代公民社会；党争/贬谪/文字狱。

## venue.tangsong.exam
- **id**: venue.tangsong.exam
- **name**: 礼部贡院—殿试/太学/州县学/书院
- **who_enters**: 举人/进士/诸科考生；考官/知贡举/殿试官；太学/州县学/书院生徒；皇帝/宰执（殿试，条件性）
- **procedure**: 解试—省试—殿试/糊名/誊录/锁院（太宗—真宗后逐步）；经义/诗赋/策论/诸科/武举；太学/州县学/书院讲学/经学/道学（后）
- **veto_points**: 科举舞弊/请托/党争/文字狱；门荫/荫补/官户/世家；客户/佃农/女性/奴婢被排除（身份/财产/性别）
- **scope**: 取士/文官/经学/文治/士大夫网络/道学

### records_leakage
- **records**: 登科录/榜目/文集/史书/太学/书院志
- **leakage**: 请托/舞弊/党争/传闻；女性/客户/佃农/奴婢无记录
- **active_when**: fact.tangsong.civil-officials
- **evidence**（1 项）

### ev.venue.tangsong.exam
- **id**: ev.venue.tangsong.exam
- **statement**: 宋初科举；太宗—真宗后殿试/糊名/誊录/锁院；太学/州县学/书院；士大夫/党争/道学。
- **evidence_status**: attested
- **source_refs**: 《宋史·选举志》；《续资治通鉴长编》；Hartwell 1982

## venue.tangsong.county
- **id**: venue.tangsong.county
- **name**: 州县—市镇（文官知县/通判/转运使—乡役/户长—市镇）
- **who_enters**: 知县/通判/转运使/提点刑狱等文官；乡役/里正/户长/衙前（差役）；主户/客户/佃农/小农（纳税/差役/诉讼）；商人/市镇/榷场/行会
- **procedure**: 两税/差役/徭役/商税/专卖征收；户籍/田籍/听讼/赈济/水利/治安；市镇/墟市/榷场/商税/交子/信用（后）；乡役/家族/村落
- **veto_points**: 地主/客户/佃农逃亡/欠税/抗争；乡役/豪强/高利贷/隐占；中央/转运使/台谏；战争/灾荒/财政
- **scope**: 两税/差役/商税/专卖/司法/治安/市镇/乡村

### records_leakage
- **records**: 田籍/户籍/税籍/州县文书/《宋会要》/《长编》
- **leakage**: 隐占/漏税/包税/私弊；客户/佃农/女性多经官府/士大夫记录
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.tangsong.county
- **id**: ev.venue.tangsong.county
- **statement**: 州县/文官知县/通判/转运使；两税/差役/商税/专卖；乡役/里正/户长；市镇/墟市/榷场；客户/佃农/小农。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》/《职官志》；《续资治通鉴长编》；von Glahn 2016
- **traditions**（3 项）

## tradition.tangsong.ru-classics
- **id**: tradition.tangsong.ru-classics
- **local_name**: 儒家经学—科举/文治（《论语》《孟子》《春秋》/经义）
- **category**: classics

### provenance
- **period**: 唐末五代—宋（10—13世纪）
- **era_band**: B3
- **year_start**: 960
- **year_end**: 1279
- **region**: OZ-01

### texts
- **oral**: 经筵/州县学/书院讲学
- **written**: 《论语》《孟子》《春秋》/《五经正义》；宋人经学/道学（周敦颐/二程/朱熹，11—13世纪）；科举经义/策论
- **symbols**: 文庙/州县学/太学/书院；经义/策论/科举；士大夫/文治
- **concepts**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.minben；term.early.customary-law；经义/科举/文治；道统/性理（后）
- **carriers**: 士大夫/文臣；太学/州县学/书院儒者；皇帝/经筵官；科举考生/家族
- **institutions**（2 项）

### 科举/太学/州县学/书院
- **name**: 科举/太学/州县学/书院

### 礼部/国子监/经筵
- **name**: 礼部/国子监/经筵

### status
- **state**: 官学/科举/文治基础；佛教/道教/民间信仰并存；道学（11—13世纪）兴起/党禁/官学化；不是“儒家静态”
- **evidence**: 《宋史》/《续资治通鉴长编》/《宋元学案》；Hartwell/Mote。
- **reinterpretation_evidence**: 宋初承唐/五代经学/科举；太宗—真宗后科举/殿试/太学/州县学；文官/士大夫/文治。；11—13世纪周敦颐/二程/朱熹等道学/理学；书院/经学/道统/心性；庆元党禁/理宗后官学化；陆九渊心学。；南宋/元：道学/科举/书院/儒户；元仁宗恢复科举/程朱注；明/清延续/批评（W4+）。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tangsong.ru
- **locale**: 宋
- **original**: 汉唐经学/儒学
- **translated**: 宋学/经义/道学

#### period
- **start_year**: 960
- **end_year**: 1279
- **carriers**: 士大夫/书院/科举
- **note**: 宋人经学/道学的本土发展；非简单“汉唐复刻”。
- **sources**（2 项）

### 《宋史》/《宋元学案》/《续资治通鉴长编》
- **label**: 《宋史》/《宋元学案》/《续资治通鉴长编》
- **note**: 经学/科举/道学/书院；士大夫视角。

### Mote 1999; Hartwell 1982; Elman 2000（W1 来源）
- **label**: Mote 1999; Hartwell 1982; Elman 2000（W1 来源）
- **note**: 宋/元/明科举/经学/士大夫文化。
- **linked_currents**: current.tangsong.civil-supremacy；current.tangsong.daoxue
- **misreadings**（2 项）

### misreadings
- **note**: 不能把儒家/经学/道学写成静态/铁板/“儒家专制”；宋有经学/道学/心学/党争/书院/科举/佛教/道教/民间信仰。

### misreadings
- **note**: 不能把道学写成960年已官学/全社会统一；11—13世纪兴起/党禁/官学化；陆九渊/事功/经世等并存。

### reachability
- **rarity**: common
- **basis**: 960年宋初科举/经学/文治即具条件；道学为11—13世纪候选
- **path**: seat.east-asia-core.tang-song 960 初始传统
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 960；1279

## tradition.tangsong.law-rites
- **id**: tradition.tangsong.law-rites
- **local_name**: 律令—礼法/祖宗之法（《宋刑统》/礼制/祖制）
- **category**: law

### provenance
- **period**: 唐末五代—宋（10—13世纪）
- **era_band**: B3
- **year_start**: 960
- **year_end**: 1279
- **region**: OZ-01

### texts
- **oral**: 朝议/台谏/经筵/判例/惯例
- **written**: 《宋刑统》（963）；《宋会要辑稿》/编敕/条法；礼制/祖宗之法/家礼（后）
- **symbols**: 律令/编敕/判例；礼制/祖宗之法；皇帝/士大夫/祖宗
- **concepts**: 礼法/刑律；祖宗之法/祖制；编敕/条法/判例；孝/礼/宗法/家族；士大夫/礼教/女性/身份
- **carriers**: 皇帝/宰执/士大夫；刑部/大理寺/审刑院/地方官；家族/宗族/礼法
- **institutions**（2 项）

### 刑部/大理寺/审刑院/编敕所
- **name**: 刑部/大理寺/审刑院/编敕所

### 礼部/太常寺/家族/宗族
- **name**: 礼部/太常寺/家族/宗族

### status
- **state**: 宋初承唐律/《宋刑统》（963）/编敕/礼制/祖宗之法；士大夫/皇权/礼法/家族；后经道学/家礼/乡约（11—13世纪）；不是现代法治
- **evidence**: 《宋刑统》/《宋史·刑法志》/《宋会要辑稿》；Mote。
- **reinterpretation_evidence**: 宋初《宋刑统》（963）/编敕/律令/礼制；皇帝/士大夫/祖宗之法。；道学/家族/家礼（《朱子家礼》后）/乡约/宗族；女性/身份/礼教；南宋/元/明/清延续。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tangsong.law
- **locale**: 宋
- **original**: 唐律/礼制
- **translated**: 宋刑统/编敕/祖宗之法/家礼

#### period
- **start_year**: 960
- **end_year**: 1279
- **carriers**: 皇帝/士大夫/官员
- **note**: 承唐律/礼制，结合宋编敕/祖宗之法/士大夫/家族。
- **sources**（2 项）

### 《宋刑统》；《宋史·刑法志》；《宋会要辑稿》
- **label**: 《宋刑统》；《宋史·刑法志》；《宋会要辑稿》
- **note**: 律令/编敕/礼制/祖宗之法；国家/士大夫视角。

### Mote 1999; Deuchler 1992（W1 来源，比较礼制/宗族）
- **label**: Mote 1999; Deuchler 1992（W1 来源，比较礼制/宗族）
- **note**: 宋代礼法/家族/士大夫；后世/比较。
- **linked_currents**: current.tangsong.civil-supremacy
- **misreadings**（2 项）

### misreadings
- **note**: 不能把宋代律令/礼法/祖宗之法当现代法治/宪法；皇帝/士大夫/礼教/身份/等级；有刑讯/连坐/家族/性别不平等。

### misreadings
- **note**: 不能把宋代礼法/家族/女性写成“传统静态”；宋有家礼/宗族/女性/财产/法律变化。

### reachability
- **rarity**: common
- **basis**: 960年宋初承唐律/《宋刑统》963/礼制/祖宗之法
- **path**: seat.east-asia-core.tang-song 960 初始传统
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 960；1279

## tradition.tangsong.buddhism
- **id**: tradition.tangsong.buddhism
- **local_name**: 佛教—禅/净土/天台（寺院/僧团/士大夫禅悦）
- **category**: religion

### provenance
- **period**: 唐末五代—宋（10—13世纪）
- **era_band**: B3
- **year_start**: 960
- **year_end**: 1279
- **region**: OZ-01

### texts
- **oral**: 禅师/净土/讲经/法会
- **written**: 《大藏经》/语录/灯录/净土/天台/华严
- **symbols**: 佛/菩萨/寺院/塔/僧团；禅/净土/天台/华严；居士/禅悦/塔庙
- **concepts**: 因果/业/念佛/参禅；禅/净土/天台/华严；士大夫禅悦/居士；寺院/僧团/田产/香火
- **carriers**: 僧侣/寺院；士大夫居士/禅悦；民众/信众；皇帝/王室（护持/限制）
- **institutions**（2 项）

### 寺院/僧团/丛林
- **name**: 寺院/僧团/丛林

### 度牒/僧籍/寺院田产
- **name**: 度牒/僧籍/寺院田产

### status
- **state**: 宋初佛教/寺院/僧团/禅/净土/天台/华严广存；士大夫禅悦/居士；国家护持/度牒/限制/寺院田产；与儒/道/民间信仰并存；非“宗教”铁板
- **evidence**: 《宋史》/《续资治通鉴长编》/《景德传灯录》/《宋高僧传》；Mote。
- **reinterpretation_evidence**: 宋初佛教/禅/净土/天台/华严；寺院/僧团/度牒/田产；士大夫禅悦/居士。；11—13世纪道学/士大夫批评佛教/“斥佛”；但同时禅/净土/居士/民间信仰延续；宋/元/明/清。
- **sources**（2 项）

### 《宋史》/《续资治通鉴长编》/《景德传灯录》/《宋高僧传》
- **label**: 《宋史》/《续资治通鉴长编》/《景德传灯录》/《宋高僧传》
- **note**: 佛教/寺院/僧团/禅/净土；士大夫/国家视角。

### Mote 1999
- **label**: Mote 1999
- **note**: 宋代佛教/士大夫/宗教/文化。
- **misreadings**（2 项）

### misreadings
- **note**: 不能把佛教/寺院/僧团写成“宗教”铁板或“迷信”；有禅/净土/天台/华严/律/士大夫/民众/国家/经济/宗派差异。

### misreadings
- **note**: 不能把宋代写成“儒家统一/斥佛成功”；佛教/道教/民间信仰与士大夫/国家/民众并存；道学/士大夫批评佛教。

### reachability
- **rarity**: common
- **basis**: 960年宋初佛教/寺院/僧团广存；士大夫/民众/国家
- **path**: seat.east-asia-core.tang-song 960 初始传统
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 960；1279
- **currents**（2 项）

## current.tangsong.civil-supremacy
- **id**: current.tangsong.civil-supremacy

### context
- **region**: OZ-01
- **era**: B3
- **year**: 960
- **band_id**: B3
- **seat**: seat.east-asia-core.tang-song
- **society**: 宋初皇帝/宰执/文官/禁军
- **conditions**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **carriers**: actor.tangsong.crown；actor.tangsong.literati；文臣/台谏/知州/通判/转运使
- **local_name**: 崇文抑武—强干弱枝
- **gloss**: 今语注：宋初收兵权/强干弱枝，以文臣知州/通判/转运使/枢密院—三衙分割兵权，以科举/文治/台谏/文官政治稳定国家；不是现代“文官制/民主”或“重文轻武=文明天性”。

### claims
- **authority**: 皇帝/皇权/宰执/文臣/台谏；收兵权/防藩镇/兵变；科举/文治/士大夫；不是现代民主/分权。
- **obligation**: 文臣/士大夫/台谏/州县/文治；武将/禁军服从皇帝/枢密院/三衙；士大夫谏诤/清议；不是现代公民义务。
- **wealth_labor**: 两税/商税/专卖/榷场/军费/俸禄；文官/士大夫/禁军/军队/农民/客户/商人；轻徭/宽商话语与实际负担并存。
- **family_gender**: 家族/宗族/礼法/科举/文官；女性/妻/母/女受礼教/家族/身份约束（有财产/法律/家庭变化）；不是现代性别平等。
- **sacred_ritual**: 皇帝/天/祖宗/礼制/文庙/科举/经筵；佛教/道教/民间信仰并存；不是现代世俗/政教。
- **membership**: 士大夫/文臣/官户/主户/客户/佃农/商人/禁军/武将；科举/门荫/荫补；客户/佃农/女性/奴婢/佃仆受限；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **concept_refs**: term.early.minben；term.early.customary-law；term.early.ancestor-rites
- **text_refs**: 《宋史》/《续资治通鉴长编》；《论语》《孟子》《春秋》；《宋刑统》
- **triggering_facts**: 960年陈桥兵变/宋初建立；五代武将/藩镇/兵变之弊；收兵权/杯酒释兵权（961）/强干弱枝；科举/文官/台谏/文治
- **linked_traditions**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **carriers**: actor.tangsong.crown；actor.tangsong.literati；文臣/台谏/知州/通判/转运使
- **organizations**（3 项）

### 中书门下/枢密院/三司/台谏
- **name**: 中书门下/枢密院/三司/台谏

### 科举/太学/州县学
- **name**: 科举/太学/州县学

### 文官/士大夫网络
- **name**: 文官/士大夫网络
- **institutions**（2 项）

### 科举—文官—台谏
- **name**: 科举—文官—台谏

### 皇权—宰执—文官
- **name**: 皇权—宰执—文官
- **channels**（3 项）

### 诏令/朝议/奏议
- **name**: 诏令/朝议/奏议

### 科举/文官/台谏
- **name**: 科举/文官/台谏

### 经筵/书院/印刷/文集
- **name**: 经筵/书院/印刷/文集
- **patrons**（2 项）

### 皇帝/皇权
- **name**: 皇帝/皇权

### 士大夫/文官
- **name**: 士大夫/文官
- **actions**（4 项）

### 收兵权/强干弱枝
- **name**: 收兵权/强干弱枝

### 文臣知州/通判/转运使
- **name**: 文臣知州/通判/转运使

### 科举/文治/台谏/谏诤
- **name**: 科举/文治/台谏/谏诤

### 统一战争/边防/和战
- **name**: 统一战争/边防/和战
- **texts_slogans**: 强干弱枝/收兵权；崇文抑武/文治；天命/正统/大一统；祖宗之法

### stance_to
- **relation**: 以文臣/文官/台谏/科举/礼法组织国家/士大夫/州县；收兵权/武将/禁军
- **goal**: 支持“收兵权—文治—统一—安民”目标
- **policy**: 支持收兵权/文官/科举/台谏；条件性支持两税/租佃/通商/边防
- **allies**（3 项）

### actor.tangsong.crown
- **name**: actor.tangsong.crown

### actor.tangsong.literati
- **name**: actor.tangsong.literati

### 士大夫/文官/台谏
- **name**: 士大夫/文官/台谏
- **opponents**（3 项）

### actor.tangsong.military（被收权/武将/兵变风险，部分）
- **name**: actor.tangsong.military（被收权/武将/兵变风险，部分）

### 辽/北汉/南方诸国/西夏/金/蒙古
- **name**: 辽/北汉/南方诸国/西夏/金/蒙古

### 士大夫内部派别（党争）/道学/在野清议（条件性）
- **name**: 士大夫内部派别（党争）/道学/在野清议（条件性）
- **repression**（1 项）

### repression
- **note**: 收兵权/杯酒释兵权/削藩/贬谪武将；台谏/党争/文字狱（乌台诗案等）；对士大夫/言路的压制（条件性）。
- **co_optation**（1 项）

### co_optation
- **note**: 以科举/官职/俸禄/礼遇吸纳士大夫/文臣；以军俸/地位/杯酒释兵权安排武将/禁军；以“祖宗之法/文治”正当化。
- **factions**（3 项）

### 皇权/宰执/台谏
- **name**: 皇权/宰执/台谏

### 文臣/士大夫（庆历/熙宁/元祐/南宋派别）
- **name**: 文臣/士大夫（庆历/熙宁/元祐/南宋派别）

### 武将/禁军（被收权/条件性）
- **name**: 武将/禁军（被收权/条件性）
- **recent_evidence**: 960年陈桥兵变/宋初建立；杯酒释兵权（961）/收兵权/强干弱枝。；文臣知州/通判/转运使；科举/殿试/太学/台谏；士大夫/文官政治（11—13世纪）。；庆历/熙宁/元祐党争；靖康/南宋/蒙古；武将/禁军/边防/财政问题。
- **appears_if**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **cannot_if**: fact.tangsong.strong-crown.absent

### status
- **state**: 有组织/国家主导：皇权/宰执/文官/台谏/科举；士大夫/文治；武将/禁军被收权/条件性抵抗；非全社会一致
- **evidence**: 《宋史》/《续资治通鉴长编》；Mote/Hartwell。
- **sources**（2 项）

### 《宋史》/《续资治通鉴长编》
- **label**: 《宋史》/《续资治通鉴长编》
- **type**: primary
- **note**: 宋初收兵权/文官/科举/台谏；士大夫/国家视角。

### Mote 1999; Hartwell 1982
- **label**: Mote 1999; Hartwell 1982
- **type**: secondary
- **note**: 宋/辽/金/元政治/士大夫/国家。

### reachability
- **rarity**: common
- **basis**: 960年入场即具备条件（strong-crown/civil-officials）
- **path**: seat.east-asia-core.tang-song 960 初始思潮
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 960；1279

## current.tangsong.land-market
- **id**: current.tangsong.land-market

### context
- **region**: OZ-01
- **era**: B3
- **year**: 960
- **band_id**: B3
- **seat**: seat.east-asia-core.tang-song
- **society**: 宋初士大夫/地主/小农/客户/商人
- **conditions**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **carriers**: actor.tangsong.peasants；actor.tangsong.merchants；士大夫/地主/州县
- **local_name**: 不抑兼并—田制不立（两税/租佃/通商）
- **gloss**: 今语注：宋初承唐末五代两税法/租佃/主户—客户，国家不抑土地兼并/田制不立，商业/市镇/商税/榷场/交子（1024后）发展；不是现代市场经济或私有产权制度。

### claims
- **authority**: 皇帝/国家/州县/士大夫；两税/户籍/田籍/商税/专卖；地主/家族/乡役；不是现代国家/产权。
- **obligation**: 主户/客户/小农/佃农/商人承担两税/差役/租/商税/专卖；地主/客户/租佃/高利贷；国家/士大夫“轻徭/宽商”话语；不是现代公民/契约社会。
- **wealth_labor**: 土地私有/买卖/租佃/不抑兼并；两税/租/高利贷/差役；商业/市镇/商税/榷场/交子/海商；农民/客户/佃农/商人/地主。
- **family_gender**: 家族/宗族/礼法/户/主户/客户；女性/妻/母/女/奴婢/佃仆受礼教/身份/家庭/财产约束；客户/佃农/商人家庭；不是现代性别/家庭平等。
- **sacred_ritual**: 市场/契约/高利贷/土地买卖/商业伦理与礼法/佛教/道教/民间信仰；不涉现代经济/宗教制度。
- **membership**: 主户/客户/佃农/小农/商人/地主/官户；土地/户籍/差役/科举/经商；客户/佃农/女性/奴婢/佃仆受限；不是现代阶级/公民。

### derived_from
- **tradition_refs**: tradition.tangsong.law-rites；tradition.tangsong.ru-classics
- **concept_refs**: term.early.customary-law；term.early.minben
- **text_refs**: 《宋史·食货志》；《宋会要辑稿》；两税法/租佃契约/交子（1024）
- **triggering_facts**: 唐末五代两税法/租佃/土地买卖；960宋初承旧制；不抑兼并/田制不立；商业/市镇/商税/榷场/交子/远贸（960后）
- **linked_traditions**: tradition.tangsong.law-rites；tradition.tangsong.ru-classics
- **carriers**: actor.tangsong.peasants；actor.tangsong.merchants；actor.tangsong.literati；州县/地主/家族/市镇
- **organizations**（3 项）

### 州县/乡役
- **name**: 州县/乡役

### 市镇/行会/榷场
- **name**: 市镇/行会/榷场

### 家族/宗族/地主
- **name**: 家族/宗族/地主
- **institutions**（2 项）

### 两税/户籍/州县
- **name**: 两税/户籍/州县

### 市镇/商税/榷场/交子
- **name**: 市镇/商税/榷场/交子
- **channels**（3 项）

### 两税/差役/租佃/高利贷
- **name**: 两税/差役/租佃/高利贷

### 市镇/商税/榷场/海路
- **name**: 市镇/商税/榷场/海路

### 交子/信用/契约
- **name**: 交子/信用/契约
- **patrons**（2 项）

### 皇帝/国家
- **name**: 皇帝/国家

### 地主/商人/士大夫
- **name**: 地主/商人/士大夫
- **actions**（3 项）

### 两税/差役/租佃/土地买卖
- **name**: 两税/差役/租佃/土地买卖

### 商业/市镇/商税/榷场/海商
- **name**: 商业/市镇/商税/榷场/海商

### 交子/信用/货币（1024后）
- **name**: 交子/信用/货币（1024后）
- **texts_slogans**: 两税法/租佃；不抑兼并/田制不立；轻徭/宽商；商税/榷场/交子

### stance_to
- **relation**: 两税/租佃/主户—客户/商业/市镇/榷场
- **goal**: 支持“租佃两税—商业—财政”目标
- **policy**: 支持两税/租佃/通商/榷场；条件性支持熙宁新法/方田均税/青苗/免役
- **allies**（3 项）

### actor.tangsong.merchants
- **name**: actor.tangsong.merchants

### actor.tangsong.peasants（部分）
- **name**: actor.tangsong.peasants（部分）

### actor.tangsong.literati（士大夫/地主/改革派，条件性）
- **name**: actor.tangsong.literati（士大夫/地主/改革派，条件性）
- **opponents**（3 项）

### 国家专卖/禁榷/重税/差役（部分）
- **name**: 国家专卖/禁榷/重税/差役（部分）

### 士大夫/道学/抑商/井田/限田论（条件性）
- **name**: 士大夫/道学/抑商/井田/限田论（条件性）

### 高利贷/地主/豪强（对小农/客户）
- **name**: 高利贷/地主/豪强（对小农/客户）
- **co_optation**（1 项）

### co_optation
- **note**: 国家以商税/榷场/专卖/市舶吸纳商人；士大夫/地主/家族/科举与商业/土地互动；农民/客户/佃农承担但可经商/科举/流动。
- **factions**（3 项）

### 士大夫/地主/商人/改革派（庆历/熙宁）
- **name**: 士大夫/地主/商人/改革派（庆历/熙宁）

### 国家专卖/财政/边防
- **name**: 国家专卖/财政/边防

### 农民/客户/佃农/小农（拖欠/逃亡/抗争）
- **name**: 农民/客户/佃农/小农（拖欠/逃亡/抗争）
- **recent_evidence**: 唐末五代两税法/租佃/土地买卖；960宋初承旧制；不抑兼并/田制不立（宋人/后世概括）。；商业/市镇/商税/榷场/海商；交子 1024（四川）；印刷/瓷器/丝/茶/香药。；庆历/熙宁（青苗/免役/市易/方田均税）/南宋/元；农民/客户/佃农负担/逃亡/抗争。
- **appears_if**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **cannot_if**: fact.tangsong.tenant-economy.absent

### status
- **state**: 有组织/国家—市场—士大夫互动：两税/租佃/主户—客户/商业/市镇/榷场；非现代市场经济/资本主义
- **evidence**: 《宋史·食货志》/《宋会要辑稿》；von Glahn/Elvin。
- **sources**（2 项）

### 《宋史·食货志》；《宋会要辑稿》
- **label**: 《宋史·食货志》；《宋会要辑稿》
- **type**: primary
- **note**: 两税/租佃/主户/客户/商税/榷场/交子；国家/士大夫视角。

### von Glahn 2016; Elvin 1973; Hartwell 1982
- **label**: von Glahn 2016; Elvin 1973; Hartwell 1982
- **type**: secondary
- **note**: 宋代经济/市场/财政/土地；估算/争议。

### reachability
- **rarity**: common
- **basis**: 960年入场即具备条件（tenant-economy/merchant-economy）
- **path**: seat.east-asia-core.tang-song 960 初始思潮
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 960；1279
- **currentCandidates**（2 项）

## current.tangsong.daoxue
- **id**: current.tangsong.daoxue

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1050
- **band_id**: B3
- **seat**: seat.east-asia-core.tang-song
- **society**: 北宋道学/士大夫/书院
- **conditions**: fact.tangsong.daoxue；fact.tangsong.printing-expansion
- **carriers**: 道学士大夫/书院；周敦颐/二程/朱熹等（后世追述/学派）；士大夫/家族/乡约
- **local_name**: 道学—性理之学
- **gloss**: 今语注：11—13世纪周敦颐/二程/朱熹等以理气/心性/居敬穷理/道统/四书/家礼/书院重释儒学；后有党禁/官学化；不是现代“意识形态/宗教”，也不是960年已官学。

### claims
- **authority**: 道统/天理/圣贤之学；士大夫/书院/皇帝（南宋后官学）；不是现代政治权威。
- **obligation**: 居敬穷理/修身/齐家/三纲五常/礼/孝；士大夫/家族/乡约/家礼；女性/身份/家族受礼教约束。
- **wealth_labor**: 义利之辨/重义轻利/井田/限田/经世话语；士大夫/地主/农民/客户；不反私有土地总体；商业/高利贷受批评/有限。
- **family_gender**: 家族/宗族/祠堂/族谱/家礼（《朱子家礼》后）/孝/贞/顺；女性/妻/母/女受礼教/家族/身份约束；不是现代性别平等。
- **sacred_ritual**: 天理/太极/理气/心性/道统/文庙/书院/家礼/祭祀；斥佛/道/异端（同时吸收）；不是现代宗教/世俗。
- **membership**: 士大夫/道学/书院/家族/科举；佛/道/民间信仰/异端/女性/客户/佃农受限/被排除；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **concept_refs**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law
- **text_refs**: 《四书章句集注》/《朱子家礼》/《近思录》/《太极图说》；周敦颐/二程/朱熹等（11—13世纪）
- **formation_schema_ref**: formation.classical.ritual-scholar-reform
- **triggering_facts**: 11—13世纪科举/士大夫/印刷/书院；佛/道挑战/儒学复兴；北宋/南宋党争/党禁/官学化
- **linked_traditions**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **carriers**: 道学士大夫/书院；士大夫/家族/乡约；南宋/元/明/清道学/科举
- **organizations**（3 项）

### 书院/州县学/太学
- **name**: 书院/州县学/太学

### 道学士大夫/学派
- **name**: 道学士大夫/学派

### 家族/宗族/乡约
- **name**: 家族/宗族/乡约
- **institutions**（2 项）

### 书院/科举/太学
- **name**: 书院/科举/太学

### 家族/家礼/祠堂/乡约（后）
- **name**: 家族/家礼/祠堂/乡约（后）
- **channels**（3 项）

### 经学/四书/注释/书院讲学
- **name**: 经学/四书/注释/书院讲学

### 科举/经筵/官学
- **name**: 科举/经筵/官学

### 家礼/家族/乡约/印刷
- **name**: 家礼/家族/乡约/印刷
- **patrons**（2 项）

### 士大夫/书院/家族
- **name**: 士大夫/书院/家族

### 皇帝/南宋官学（后）
- **name**: 皇帝/南宋官学（后）
- **actions**（3 项）

### 经学/四书/注释/讲学
- **name**: 经学/四书/注释/讲学

### 书院/家礼/宗族/乡约
- **name**: 书院/家礼/宗族/乡约

### 科举/官学/党禁/官学化
- **name**: 科举/官学/党禁/官学化
- **texts_slogans**: 道统/天理/心性；居敬穷理/格物致知；四书/家礼；斥佛/辟异端

### stance_to
- **relation**: 家族/宗族/礼法/科举/士大夫；斥佛/道/异端
- **goal**: 支持“道学—科举—礼制—家族”目标（条件性）
- **policy**: 支持书院/经学/家礼/乡约；条件性支持科举/官学
- **allies**（2 项）

### 士大夫/书院/道学
- **name**: 士大夫/书院/道学

### 家族/宗族/乡约
- **name**: 家族/宗族/乡约
- **opponents**（3 项）

### 佛/道/异端（斥佛/辟异端）
- **name**: 佛/道/异端（斥佛/辟异端）

### 党争/权臣/党禁（庆元党禁）
- **name**: 党争/权臣/党禁（庆元党禁）

### 功利/事功/经世（部分批评）
- **name**: 功利/事功/经世（部分批评）
- **repression**（1 项）

### repression
- **note**: 庆元党禁（1190s）等道学被禁/贬谪；南宋后理宗时升格官学；士大夫/党争/政治打压。
- **co_optation**（1 项）

### co_optation
- **note**: 南宋/元/明/清以科举/官学/程朱注/书院吸纳道学；道学成为官学/正统（同时内部/心学/事功/实学批评）。
- **factions**（3 项）

### 程朱道学
- **name**: 程朱道学

### 陆九渊心学
- **name**: 陆九渊心学

### 事功/经世（叶适/陈亮）
- **name**: 事功/经世（叶适/陈亮）
- **recent_evidence**: 周敦颐/二程/朱熹等道学；《四书章句集注》/《朱子家礼》；书院/讲学/印刷。；庆元党禁（1190s）；理宗后程朱理学官学化；元/明/清科举/程朱注；阳明学/实学批评。
- **appears_if**: fact.tangsong.daoxue；fact.tangsong.printing-expansion
- **cannot_if**: fact.tangsong.daoxue.absent

### status
- **state**: 候选（960入场不生成）：11—13世纪北宋道学；南宋党禁/官学化；后元/明/清官学
- **evidence**: 《宋史·道学传》/《宋元学案》；Mote。
- **sources**（2 项）

### 《宋史·道学传》；《宋元学案》；《四书章句集注》/《朱子家礼》
- **label**: 《宋史·道学传》；《宋元学案》；《四书章句集注》/《朱子家礼》
- **type**: primary
- **note**: 道学/书院/家礼/科举；士大夫视角。

### Mote 1999; Elman 2000（W1 来源）
- **label**: Mote 1999; Elman 2000（W1 来源）
- **type**: secondary
- **note**: 宋/元/明/清道学/科举/士大夫文化。

### reachability
- **rarity**: rare
- **basis**: 11—13世纪；960入场条件 fact.tangsong.daoxue/printing-expansion=false，不自动生成
- **path**: 需后期条件（道学/印刷/书院）置真；seat year_window [1050,1279]
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 1050；1279
- **notes**: 候选思潮（currentCandidates）；不是960年既有。

## current.tangsong.xinfa
- **id**: current.tangsong.xinfa

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1069
- **band_id**: B3
- **seat**: seat.east-asia-core.tang-song
- **society**: 北宋神宗/王安石/士大夫/州县
- **conditions**: fact.tangsong.reform-crisis；fact.tangsong.printing-expansion
- **carriers**: 王安石/新法派/神宗；士大夫/州县/财政官僚；青苗/募役/市易/方田均税
- **local_name**: 熙宁新法—富国强兵
- **gloss**: 今语注：1069年王安石/宋神宗推行青苗/募役/市易/方田均税/保甲/将兵等新法，以富国强兵/理财/抑兼并/改科举；后有元祐更化/反复/党争；不是现代改革/进步叙事或国家经营一切，也不是960年已在行。

### claims
- **authority**: 皇帝/宰执/神宗/王安石/新法派；理财/富国强兵/法度/学校；不是现代国家/民主。
- **obligation**: 青苗/募役/市易/方田均税/保甲/保马；农民/客户/地主/商人/士大夫/州县；国家/新法派/反对派/党争。
- **wealth_labor**: 理财/青苗/免役/市易/方田均税/均输/农田水利；抑兼并/富国强兵；国家/农民/客户/地主/商人/高利贷。
- **family_gender**: 户/主户/客户/家族/宗族/礼法/科举；女性/妻/母/女受礼教/家族/身份约束；新法/保甲/募役以户/丁为单位；不是现代性别平等。
- **sacred_ritual**: 经义/科举/学校/礼法/祖宗之法；王安石《三经新义》/学校；新/旧/道学/士大夫；不是现代宗教/世俗。
- **membership**: 士大夫/新法派/反对派/州县/主户/客户/佃农/商人；科举/学校/门荫；客户/佃农/女性/奴婢受限；党争/贬谪/元祐党籍；不是现代公民/政党。

### derived_from
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **concept_refs**: term.early.reform-fa；term.early.minben；term.early.customary-law
- **text_refs**: 王安石《三经新义》/《上仁宗皇帝言事书》/新法诏令；《宋史·王安石传》/《续资治通鉴长编》
- **formation_schema_ref**: formation.classical.ritual-scholar-reform
- **triggering_facts**: 北宋中期冗兵/冗官/冗费/财政/边防/西夏/辽；庆历新政（1043）/熙宁（1069）/元祐（1085）/党争；士大夫/皇帝/神宗/王安石/新法派
- **linked_traditions**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **carriers**: 王安石/新法派/神宗；士大夫/州县/财政官僚；新法/学校/科举
- **organizations**（3 项）

### 制置三司条例司/中书/司农寺等
- **name**: 制置三司条例司/中书/司农寺等

### 新法派/士大夫
- **name**: 新法派/士大夫

### 州县/乡役
- **name**: 州县/乡役
- **institutions**（2 项）

### 宰相/三司/司农寺/免役/青苗
- **name**: 宰相/三司/司农寺/免役/青苗

### 科举/学校/三经新义
- **name**: 科举/学校/三经新义
- **channels**（3 项）

### 诏令/朝议/新法/条例
- **name**: 诏令/朝议/新法/条例

### 州县/乡役/青苗/募役/市易/方田
- **name**: 州县/乡役/青苗/募役/市易/方田

### 学校/科举/经义
- **name**: 学校/科举/经义
- **patrons**（2 项）

### 宋神宗/皇帝
- **name**: 宋神宗/皇帝

### 王安石/新法派士大夫
- **name**: 王安石/新法派士大夫
- **actions**（3 项）

### 青苗/募役/市易/方田均税/保甲/将兵
- **name**: 青苗/募役/市易/方田均税/保甲/将兵

### 科举/学校/经义改革
- **name**: 科举/学校/经义改革

### 理财/富国强兵/抑兼并
- **name**: 理财/富国强兵/抑兼并
- **texts_slogans**: 富国强兵/理财；青苗/募役/市易/方田均税；三经新义/科举学校；抑兼并/变风俗

### stance_to
- **relation**: 田制/租佃/两税/差役/商业/高利贷/地主/农民/客户/商人
- **goal**: 支持“富国强兵—理财—抑兼并”目标（条件性）
- **policy**: 支持青苗/募役/市易/方田均税/保甲/将兵；条件性支持科举/学校
- **allies**（2 项）

### 宋神宗/皇帝
- **name**: 宋神宗/皇帝

### 新法派士大夫/州县
- **name**: 新法派士大夫/州县
- **opponents**（3 项）

### 司马光/旧法派/元祐更化
- **name**: 司马光/旧法派/元祐更化

### 士大夫/地主/商人/农民（受损/反对，部分）
- **name**: 士大夫/地主/商人/农民（受损/反对，部分）

### 道学/士大夫（部分批评）
- **name**: 道学/士大夫（部分批评）
- **repression**（1 项）

### repression
- **note**: 新法/旧法反复；元祐更化/绍圣/党争/贬谪/元祐党籍；新法派/旧法派/士大夫/州县/农民/商人冲突。
- **co_optation**（1 项）

### co_optation
- **note**: 皇帝/神宗/新法派以理财/富国强兵/科举/学校吸纳士大夫/州县；旧法派/司马光/元祐更化反复；不写“变法=进步”。
- **factions**（3 项）

### 新法派（王安石/神宗/吕惠卿等）
- **name**: 新法派（王安石/神宗/吕惠卿等）

### 旧法派（司马光/元祐）
- **name**: 旧法派（司马光/元祐）

### 道学/士大夫（部分批评）
- **name**: 道学/士大夫（部分批评）
- **recent_evidence**: 庆历新政（1043，范仲淹）；熙宁新法（1069，王安石/神宗）：青苗/募役/市易/方田均税/保甲/将兵；科举/学校改革。；元祐更化（1085）/绍圣/党争/元祐党籍；南宋/元/明/清评价；不是“变法=进步/保守=落后”。
- **appears_if**: fact.tangsong.reform-crisis；fact.tangsong.printing-expansion
- **cannot_if**: fact.tangsong.reform-crisis.absent

### status
- **state**: 候选（960入场不生成）：1069—1085/元祐反复/党争；北宋中期；后南宋/元/明/清评价
- **evidence**: 《宋史》/《续资治通鉴长编》；王安石/司马光文集；Mote。
- **sources**（2 项）

### 《宋史》/《续资治通鉴长编》；王安石/司马光文集
- **label**: 《宋史》/《续资治通鉴长编》；王安石/司马光文集
- **type**: primary
- **note**: 熙宁新法/党争/元祐；士大夫视角；双方立场。

### Mote 1999; von Glahn 2016; Hartwell 1982
- **label**: Mote 1999; von Glahn 2016; Hartwell 1982
- **type**: secondary
- **note**: 北宋财政/新法/党争；评价争议。

### reachability
- **rarity**: rare
- **basis**: 11世纪后期；960入场条件 fact.tangsong.reform-crisis/printing-expansion=false，不自动生成
- **path**: 需后期条件（财政/边防/改革危机/印刷）置真；seat year_window [1069,1279]
- **seat_refs**: seat.east-asia-core.tang-song
- **year_window**: 1069；1279
- **notes**: 候选思潮（currentCandidates）；不是960年既有；不写“变法=进步”。
- **programs**（2 项）

## programs
- **program_id**: program.tangsong.civil-order
- **emic_name**: 收兵权—崇文抑武—强干弱枝
- **gloss**: 今语注：宋初收兵权/强干弱枝，以文臣知州/通判/转运使、枢密院—三衙分割兵权、科举/文治/台谏稳定国家；不是现代“文官制/集权国家”。
- **source_current_refs**: current.tangsong.civil-supremacy
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **concept_refs**: term.early.minben；term.early.customary-law；term.early.ancestor-rites
- **diagnosis**: 五代武将/藩镇/兵变/政权短命；宋初须收兵权/强干弱枝/文官治州县/科举文治；辽/北汉/南方诸国/边防。
- **claims**: 收兵权/强干弱枝/禁军—枢密院—三衙—皇帝；文臣知州/通判/转运使/台谏/科举；先南后北统一/边防/和战；轻徭/安民/通商（实际两税/差役/募兵）
- **goals**（3 项）

### goals
- **claim**: 收兵权/强干弱枝，防武将/藩镇/兵变
- **priority**: 首要
- **note**: 杯酒释兵权（961）/枢密院—三衙/文臣知州/通判/转运使。

### goals
- **claim**: 以科举/文官/台谏/文治稳定国家
- **priority**: 首要
- **note**: 科举/殿试/太学/文官/士大夫；太宗—真宗后扩展。

### goals
- **claim**: 先南后北统一/边防/和战
- **priority**: 高
- **note**: 平南方诸国/979北汉；辽/西夏/金/蒙古；1005澶渊/岁币为后续条件。
- **means**（4 项）

### means
- **means**: 收兵权/杯酒释兵权/枢密院—三衙
- **conditions**: fact.tangsong.strong-crown
- **note**: 皇帝/文臣控制禁军；武将/节度使被收权。

### means
- **means**: 文臣知州/通判/转运使/台谏
- **conditions**: fact.tangsong.civil-officials
- **note**: 文官/士大夫/州县。

### means
- **means**: 科举/文治/太学/州县学
- **conditions**: fact.tangsong.civil-officials
- **note**: 科举/文官/士大夫。

### means
- **means**: 统一战争/边防/和议/岁币
- **conditions**: fact.tangsong.unification-war；fact.tangsong.liao-pressure
- **note**: 禁军/武将/财政；条件性。

### timetable
- **order**: 960陈桥/宋初；961杯酒释兵权/收兵权；963宋刑统/文官/科举；975/978/979平南方/北汉；1005澶渊/1043庆历/1069熙宁/1127靖康
- **horizons**（3 项）

#### horizons
- **year**: 960
- **note**: 宋初

#### horizons
- **year**: 979
- **note**: 北汉/统一

#### horizons
- **year**: 1005
- **note**: 澶渊
- **note**: 非必然/非自动；辽/西夏/金/蒙古/财政/党争/继承改变。
- **supporters**: actor.tangsong.crown；actor.tangsong.literati；文臣/士大夫/台谏
- **bearers**: actor.tangsong.crown；actor.tangsong.literati；文臣/知州/通判/转运使/台谏
- **organizations**（3 项）

### 中书门下/枢密院/三司/台谏
- **name**: 中书门下/枢密院/三司/台谏

### 科举/太学/州县学
- **name**: 科举/太学/州县学

### 文官/士大夫网络
- **name**: 文官/士大夫网络
- **patrons**（2 项）

### 皇帝/皇权
- **name**: 皇帝/皇权

### 士大夫/文官
- **name**: 士大夫/文官
- **beneficiaries**: 皇帝/皇权；文臣/士大夫；科举/文官；赵宋宗室/官户
- **burden_bearers**: actor.tangsong.peasants；actor.tangsong.military（武将/禁军/边防，部分）；客户/佃农/小农；辽/西夏/金/蒙古治下平民（战争）
- **opponents**: actor.tangsong.military（被收权/武将，部分）；辽/北汉/南方诸国/西夏/金/蒙古；士大夫内部派别（党争）/道学/在野清议
- **rivals**: actor.tangsong.military；士大夫派别/武将/外戚/宦官（条件性）；辽/西夏/金/蒙古

### relations_to_RGP
- **R**: relation.tangsong.army；relation.tangsong.tenant；relation.tangsong.song-liao
- **G**: goal.tangsong.order
- **P**: policy.tangsong.civil；policy.tangsong.exam-expansion

### conditions
- **appears_if**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **note**: 960年条件满足。
- **evidence_refs**（1 项）

### ev.program.tangsong.civil
- **id**: ev.program.tangsong.civil
- **statement**: 宋初收兵权/强干弱枝/文臣知州/通判/转运使/科举/文治/统一战争；979灭北汉；1005澶渊；庆历/熙宁党争。
- **evidence_status**: attested
- **source_refs**: 《宋史》/《续资治通鉴长编》；Mote 1999；Hartwell 1982
- **status**: organized

### provenance
- **period**: 960—1279
- **era_band**: B3
- **year_start**: 960
- **year_end**: 1279
- **region**: OZ-01
- **notes**: 不写“重文轻武=文明天性/积弱”；写稳定/文治与冗兵/边防/财政代价。

## programs
- **program_id**: program.tangsong.agrarian-market
- **emic_name**: 两税—租佃—通商（不抑兼并）
- **gloss**: 今语注：承唐末五代两税/租佃/主户—客户，国家不抑土地兼并/田制不立，以商税/市镇/榷场/交子（后）补充财政；不是现代市场经济或私有产权制度。
- **source_current_refs**: current.tangsong.land-market
- **tradition_refs**: tradition.tangsong.law-rites；tradition.tangsong.ru-classics
- **concept_refs**: term.early.customary-law；term.early.minben
- **diagnosis**: 宋初承唐末五代两税/租佃/土地买卖/客户；国家财政/军费/边防需要两税/商税/专卖/榷场；商业/市镇/远贸发展；农民/客户/佃农/小农负担。
- **claims**: 两税/租佃/主户—客户/不抑兼并/田制不立；轻徭/宽商/通商/榷场/商税/专卖/市舶；以商业/市镇/交子（1024后）/信用补充财政；安民/轻徭话语与实际租/役/高利贷/差役并存
- **goals**（3 项）

### goals
- **claim**: 两税/租佃/主户—客户/不抑兼并
- **priority**: 首要
- **note**: 承唐末五代；两税/差役/租佃/高利贷；客户/佃农/小农。

### goals
- **claim**: 商业/市镇/商税/榷场/海商/交子（1024后）
- **priority**: 高
- **note**: 市镇/商税/榷场/市舶/交子/远贸；国家专卖/商税/商人。

### goals
- **claim**: 轻徭/宽商/安民（话语）；财政/军费/边防平衡
- **priority**: 高
- **note**: 两税/差役/募兵/军费；实际负担/改革（庆历/熙宁）。
- **means**（3 项）

### means
- **means**: 两税/差役/租佃/主户—客户/田籍
- **conditions**: fact.tangsong.tenant-economy
- **note**: 州县/乡役/地主/客户/佃农。

### means
- **means**: 商税/专卖/榷场/市舶/交子
- **conditions**: fact.tangsong.merchant-economy
- **note**: 商人/市镇/国家；1024交子（后）。

### means
- **means**: 熙宁新法（青苗/募役/市易/方田均税，条件性）
- **conditions**: fact.tangsong.reform-crisis
- **note**: 1069后；条件性；960不在行。

### timetable
- **order**: 960宋初承两税/租佃；11世纪商业/市镇/交子（1024）/印刷/远贸；1043庆历/1069熙宁（青苗/募役/市易/方田均税）；南宋/元/明商业/财政/土地变化
- **horizons**（3 项）

#### horizons
- **year**: 960
- **note**: 宋初

#### horizons
- **year**: 1024
- **note**: 交子

#### horizons
- **year**: 1069
- **note**: 熙宁
- **note**: 非自动/非目的论；条件/党争/战争/财政改变。
- **supporters**: actor.tangsong.merchants；actor.tangsong.peasants（部分/安民话语）；actor.tangsong.literati（士大夫/地主/改革派，条件性）；actor.tangsong.crown（财政/商税/专卖）
- **bearers**: actor.tangsong.merchants；actor.tangsong.peasants；州县/乡役/地主/商人/市镇
- **organizations**（3 项）

### 州县/乡役
- **name**: 州县/乡役

### 市镇/行会/榷场/市舶
- **name**: 市镇/行会/榷场/市舶

### 地主/家族/商人网络
- **name**: 地主/家族/商人网络
- **patrons**（2 项）

### 皇帝/国家
- **name**: 皇帝/国家

### 地主/商人/士大夫
- **name**: 地主/商人/士大夫
- **beneficiaries**: actor.tangsong.crown（财政/商税/专卖）；actor.tangsong.merchants；地主/士大夫/官户/市镇
- **burden_bearers**: actor.tangsong.peasants；客户/佃农/小农；商人/手工业者（专卖/商税/重税）；女性/奴婢/佃仆
- **opponents**: 国家专卖/禁榷/重税（对商人/农民，部分）；道学/士大夫/抑商/井田/限田论（条件性）；高利贷/地主/豪强（对小农/客户）
- **rivals**: 士大夫/道学/抑商/限田/井田论（条件性）；国家专卖/财政/边防；辽/西夏/金/蒙古（战争/榷场）

### relations_to_RGP
- **R**: relation.tangsong.tenant；relation.tangsong.army；relation.tangsong.song-liao
- **G**: goal.tangsong.order
- **P**: policy.tangsong.land；policy.tangsong.exam-expansion

### conditions
- **appears_if**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **note**: 960年条件满足。
- **evidence_refs**（1 项）

### ev.program.tangsong.market
- **id**: ev.program.tangsong.market
- **statement**: 两税/租佃/主户—客户；不抑兼并/田制不立；商业/市镇/商税/榷场/交子（1024）/印刷/海商；庆历/熙宁/南宋。
- **evidence_status**: attested
- **source_refs**: 《宋史·食货志》/《宋会要辑稿》；von Glahn 2016；Elvin 1973
- **status**: organized

### provenance
- **period**: 960—1279
- **era_band**: B3
- **year_start**: 960
- **year_end**: 1279
- **region**: OZ-01
- **notes**: 不写“资本主义萌芽/市场经济/近代化”；写具体两税/租佃/商业/财政/市场条件与负担。
- **goalClusters**（1 项）

## goal.tangsong.order
- **id**: goal.tangsong.order
- **seat_ref**: seat.east-asia-core.tang-song
- **statement**: 收兵权/强干弱枝、崇文抑武/文官/科举/台谏以结束五代兵变/藩镇；先南后北统一/边防；以两税/租佃/商税/专卖/榷场维持财政与安民；实际有客户/佃农/小农/商人/武将/禁军/战争负担。

### genealogy
- **program_refs**: program.tangsong.civil-order；program.tangsong.agrarian-market
- **current_refs**: current.tangsong.civil-supremacy；current.tangsong.land-market
- **tradition_refs**: tradition.tangsong.ru-classics；tradition.tangsong.law-rites
- **coalition_interests**: 皇帝/皇权：收兵权/统一/正统；文臣/士大夫：科举/文官/台谏/文治；武将/禁军：军俸/地位/边防（被收权/条件性）；地主/商人：土地/商业/市场/榷场；主户/客户/小农：田土/轻徭/安民（有限）
- **dependencies**: 禁军/军费/两税/商税/专卖/榷场；文官/科举/士大夫/台谏；辽/西夏/金/蒙古边防/和战；客户/佃农/小农/商人/州县执行
- **external_pressures**: 辽/北汉/南方诸国/西夏/金/蒙古；冗兵/冗官/冗费/财政/边防；武将/兵变/藩镇（条件性）；农民/客户/佃农/商人负担/抗争；士大夫党争/道学/在野清议
- **path_dependencies**: 960陈桥/宋初；961收兵权/杯酒释兵权；963宋刑统/文官/科举；975/978/979统一；1005澶渊/1043庆历/1069熙宁/1127靖康/1279元
- **supporters**（4 项）

### actor.tangsong.crown
- **name**: actor.tangsong.crown

### actor.tangsong.literati
- **name**: actor.tangsong.literati

### actor.tangsong.merchants
- **name**: actor.tangsong.merchants

### actor.tangsong.military（条件性/被收权）
- **name**: actor.tangsong.military（条件性/被收权）
- **payers**（4 项）

### actor.tangsong.peasants
- **name**: actor.tangsong.peasants

### 客户/佃农/小农
- **name**: 客户/佃农/小农

### actor.tangsong.merchants（专卖/商税/重税，部分）
- **name**: actor.tangsong.merchants（专卖/商税/重税，部分）

### actor.tangsong.military（战争/边防，部分）
- **name**: actor.tangsong.military（战争/边防，部分）
- **opponents**（4 项）

### actor.tangsong.military（被收权/武将，部分）
- **name**: actor.tangsong.military（被收权/武将，部分）

### 辽/北汉/南方诸国/西夏/金/蒙古
- **name**: 辽/北汉/南方诸国/西夏/金/蒙古

### 士大夫内部派别/道学/在野清议（党争/批评）
- **name**: 士大夫内部派别/道学/在野清议（党争/批评）

### 农民/客户/佃农（拖欠/逃亡/抗争）
- **name**: 农民/客户/佃农（拖欠/逃亡/抗争）
- **promise**: 结束五代兵变/藩镇，收兵权/强干弱枝；以科举/文官/台谏/文治稳定国家；先南后北统一；轻徭/宽商/安民；实际有募兵/军费/两税/差役/租佃/战争/党争/客户/佃农/小农负担。
- **criteria**（6 项）

### criteria
- **criterion**: 收兵权/禁军/文官控制是否稳固
- **test**: fact.tangsong.strong-crown

### criteria
- **criterion**: 科举/文官/士大夫是否扩张
- **test**: fact.tangsong.civil-officials

### criteria
- **criterion**: 先南后北统一/边防是否完成
- **test**: fact.tangsong.unification-war；fact.tangsong.liao-pressure

### criteria
- **who**: 良人小农/客户/佃农
- **standard**: 田土/两税/差役/租/高利贷/治安

### criteria
- **who**: 武将/禁军
- **standard**: 军俸/地位/边防/收兵权

### criteria
- **who**: 商人
- **standard**: 商税/榷场/市舶/交子/市场安全
- **horizon**: 960—1279（北宋/南宋）；1279元灭宋
- **tensions**: 收兵权/文治 vs 冗兵/冗官/边防弱/军费；两税/差役/租佃/高利贷 vs 小农/客户/佃农负担/逃亡；不抑兼并/商业/市镇 vs 地主/高利贷/贫富/道学批评；统一/边防/和议/岁币 vs 财政/主战/主和；皇权/宰执/台谏/士大夫党争/道学/文字狱；科举/文官/经学 vs 武将/禁军/荫补/门阀；客户/佃农/女性/奴婢/佃仆被排除 vs 其逃亡/抗争/流动
- **test_state**: untested
- **reinterpretation_options**: “安民/轻徭”可重释为轻两税/宽商/赈济/抑兼并/熙宁新法；“强干弱枝/收兵权”可重释为防藩镇/文治/边防/主战/主和；“祖宗之法”可被新法/旧法/道学/经世重释；“天命/正统/大一统”可被宋/辽/金/蒙古/元各自援引

### deviation_cost
- **coalition**: 皇帝/宰执/文臣/武将/士大夫/地主/商人/农民离心/党争/兵变/逃亡
- **current**: 文治/收兵权/两税/商业/道学正当性受损
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.tangsong.order
- **id**: ev.goal.tangsong.order
- **statement**: 960宋初/收兵权/强干弱枝/文官/科举；两税/租佃/商业/市镇/交子/榷场；辽/西夏/金/蒙古；庆历/熙宁/元祐党争；靖康/南宋/元灭宋。
- **evidence_status**: attested
- **source_refs**: 《宋史》/《续资治通鉴长编》；von Glahn 2016；Mote 1999；Hartwell 1982
- **notes**: W0 单 claim 顶层形式；criteria 含可检验 test（条件/谓词）；不写固定支持度。
- **policyTemplates**（3 项）

## policy.tangsong.civil
- **id**: policy.tangsong.civil
- **domain**: military
- **name**: 收兵权—崇文抑武（强干弱枝）
- **proposed_by**: actor.tangsong.crown
- **forum_requirements**: venue.tangsong.court
- **vetoes**: 武将/节度使/禁军（被收权/兵变风险）；士大夫/台谏/党争/边防/主战；财政/军费/冗兵/辽/西夏/金/蒙古
- **executors**: actor.tangsong.crown；actor.tangsong.literati
- **clauses**: 收兵权/强干弱枝：杯酒释兵权（961）/枢密院—三衙—皇帝/文臣掌枢密/禁军—厢军—募兵。；文臣知州/通判/转运使；台谏/科举/文治/士大夫；武将/节度使被收权/调任。

### payments
- **who_pays**: actor.tangsong.peasants（两税/军费/差役）；actor.tangsong.merchants（商税/专卖）
- **who_benefits**: actor.tangsong.crown；actor.tangsong.literati；禁军/军俸（部分）
- **unaccounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/奴婢
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 收兵权/文官/科举/台谏需时间；武将/节度使/禁军/边防抵抗/军费。
- **distortion_directions**: 武将/禁军被收权/猜忌→军心/边防/战斗力下降；文官掌兵/枢密院—三衙→指挥/财政/冗兵；台谏/党争/文臣压制武将/边防；军费/冗兵/冗官
- **conditions**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **if_no_action**: 五代武将/藩镇/兵变/政权短命延续；文官/科举/台谏/文治弱化；统一/边防/财政/军费不稳；宋初政权合法性/稳定受损。
- **reversibility**: 可逆性中等：收兵权/文官/科举可调整/加强/削弱（熙宁/南宋/蒙古）；武将/藩镇/兵变复起（条件性）；完全回到五代藩镇不易。
- **variants**: 宋初收兵权/强干弱枝；太宗—真宗文官/科举/台谏；庆历/熙宁军政/保甲/将兵；南宋/元军政
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 960—979宋初
- **outcome**: 收兵权/文官知州/通判/转运使/科举/统一战争；武将/节度使被收权；军人/军费/边防/辽/北汉压力。
- **outcome_class**: A（条件具备）
- **sources**: 《宋史》/《续资治通鉴长编》；Mote 1999

### cross_context_examples
- **context**: 1005澶渊/1043庆历/1069熙宁/1127靖康
- **outcome**: 宋辽和议/岁币/榷场；冗兵/冗官/军费/边防；庆历/熙宁改革（保甲/将兵）；靖康/南宋；不是“重文轻武=必然积弱”。
- **outcome_class**: D（条件变化/代价）
- **sources**: 《宋史》；《续资治通鉴长编》；Mote 1999
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tangsong.civil
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 960；1279
- **facts**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **note**: 960—1279；条件性阻力/走样。
- **sources**（2 项）

### 《宋史》/《续资治通鉴长编》
- **label**: 《宋史》/《续资治通鉴长编》
- **note**: 收兵权/文官/科举/台谏/统一/边防；士大夫/国家视角。

### Mote 1999; Hartwell 1982
- **label**: Mote 1999; Hartwell 1982
- **note**: 宋/辽/金/元政治/军事/士大夫。
- **notes**: W3 模板；execution 放 in-force clause（clause.tangsong.civil）。

## policy.tangsong.land
- **id**: policy.tangsong.land
- **domain**: tax_corvee
- **name**: 两税—租佃（不抑兼并/田制不立）
- **proposed_by**: actor.tangsong.crown
- **forum_requirements**: venue.tangsong.court
- **vetoes**: 客户/佃农/小农/农民（两税/差役/租/高利贷/逃亡）；地主/客户/租佃/乡役/隐占/高利贷；士大夫/道学/抑商/井田/限田论（条件性）
- **executors**: actor.tangsong.crown；actor.tangsong.literati
- **clauses**: 两税（夏税/秋税）/身丁钱/差役/徭役；主户/客户/佃农/小农；不抑兼并/田制不立/土地买卖。；商税/专卖/榷场/市舶/交子（1024后）/信用；商业/市镇/海商；财政/军费/边防。

### payments
- **who_pays**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.merchants（商税/专卖/重税，部分）
- **who_benefits**: actor.tangsong.crown；地主/士大夫/官户；actor.tangsong.merchants（部分）
- **unaccounted**: 客户/佃农/女性/儿童/奴婢/佃仆；隐占/漏税/高利贷；未入籍/流亡者
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 两税/差役/租佃/商税/市镇需年度/地方执行；高利贷/土地兼并/逃亡持续。
- **distortion_directions**: 土地兼并/高利贷/差役/转嫁→客户化/佃农化/流亡/抗争；地主/客户/乡役/隐占/漏税/包税；国家专卖/禁榷/商税/重税→商人/农民/走私；两税/差役/军费/财政危机→庆历/熙宁/南宋改革
- **conditions**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **if_no_action**: 唐末五代两税/租佃/土地买卖继续但财政/军费/军费/边防弱化？—若不行两税/租佃/商税，国家财政/军费/边防/官僚/禁军难维持；土地兼并/客户/佃农仍存在，但国家汲取/市场/市镇/榷场/交子/远贸受限；宋初统一/边防/文治/士大夫/城市/商业受损。
- **reversibility**: 可逆性中等：两税/租佃/商业/市镇可调整/改革（庆历/熙宁/南宋/元/明）；土地兼并/高利贷/客户/佃农/差役/专卖/商税结构难完全逆转。
- **variants**: 宋初两税/租佃/不抑兼并；庆历/熙宁（青苗/募役/市易/方田均税）；南宋/元/明土地/税制/商业
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 960宋初—11世纪
- **outcome**: 两税/租佃/主户—客户/土地买卖/商业/市镇/交子/远贸；财政/军费/边防；客户/佃农/小农/商人负担；客户化/流亡/抗争。
- **outcome_class**: A（条件具备）
- **sources**: 《宋史·食货志》/《宋会要辑稿》；von Glahn 2016

### cross_context_examples
- **context**: 1069熙宁/南宋/元
- **outcome**: 青苗/募役/市易/方田均税/党争；南宋/元土地/财政/商业；不是“资本主义萌芽/市场经济”。
- **outcome_class**: D（条件变化/改革/反噬）
- **sources**: 《宋史》/《续资治通鉴长编》；von Glahn 2016；Elvin 1973
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tangsong.land
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 960；1279
- **facts**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **note**: 960—1279；条件性阻力/走样。
- **sources**（2 项）

### 《宋史·食货志》/《宋会要辑稿》
- **label**: 《宋史·食货志》/《宋会要辑稿》
- **note**: 两税/租佃/主户/客户/商税/榷场/交子；国家/士大夫视角。

### von Glahn 2016; Elvin 1973; Hartwell 1982
- **label**: von Glahn 2016; Elvin 1973; Hartwell 1982
- **note**: 宋代经济/市场/财政/土地；估算/争议。
- **notes**: W3 模板；execution 放 in-force clause（clause.tangsong.land）。

## policy.tangsong.exam-expansion
- **id**: policy.tangsong.exam-expansion
- **domain**: education
- **name**: 科举—殿试/糊名/太学（太宗—真宗后）
- **proposed_by**: actor.tangsong.crown
- **forum_requirements**: venue.tangsong.court
- **vetoes**: 门阀/官户/荫补/请托/党争；武将/禁军/旧勋（条件性）；客户/佃农/女性/奴婢（身份/财产/性别排除）
- **executors**: actor.tangsong.crown；actor.tangsong.literati
- **clauses**: 科举/殿试/糊名/誊录/锁院（太宗—真宗后逐步）；进士/诸科/武举/制科；太学/州县学/书院。；文官/士大夫/台谏；科举/门荫/荫补/荐举并存；道学/经义/学校（11—13世纪）。

### payments
- **who_pays**: actor.tangsong.peasants；客户/佃农/小农（科举/学校/文官供养）
- **who_benefits**: actor.tangsong.literati；actor.tangsong.crown；士大夫/官户
- **unaccounted**: 客户/佃农/女性/奴婢（被排除）；寒门/落第/武举/武将
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 殿试/糊名/誊录/太学/州县学需时间；太宗—真宗后逐步；960入场为在行科举/条件性扩展。
- **distortion_directions**: 科举舞弊/请托/党争/文字狱；门阀/荫补/官户/士大夫派别把持；科举/经义/道学/学校/党争/贬谪
- **conditions**: fact.tangsong.civil-officials
- **if_no_action**: 科举/文官/士大夫/文治/台谏扩张受限；门阀/荫补/武将/旧勋主导；士大夫/道学/经学/书院/台谏/文治弱化；宋初“崇文”目标受损。
- **reversibility**: 可逆性中等：科举/学校/殿试/糊名可调整/扩大/削弱；士大夫/科举/文官/书院/道学已成形；蒙古/元科举一度停/恢复。
- **variants**: 宋初科举；太宗—真宗殿试/糊名/誊录；仁宗/熙宁经义/学校/三经新义；南宋/元/明/清科举
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 960—11世纪
- **outcome**: 科举/文官/殿试/太学/州县学/士大夫；科举/门荫/荐举；党争/道学/书院；客户/佃农/女性/奴婢被排除。
- **outcome_class**: A（条件具备；逐步）
- **sources**: 《宋史·选举志》/《续资治通鉴长编》；Hartwell 1982

### cross_context_examples
- **context**: 熙宁/南宋/元
- **outcome**: 经义/三经新义/学校/党争/道学/科举；元科举停/恢复/程朱注；不是“科举=现代文官考试/平等”。
- **outcome_class**: D（条件变化/党争）
- **sources**: 《宋史》/《元史》；Elman 2000
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.tangsong.exam
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 973；1279
- **facts**: fact.tangsong.civil-officials
- **note**: 太宗—真宗后扩展；960入场科举在行/殿试/糊名为后续。
- **sources**（2 项）

### 《宋史·选举志》；《续资治通鉴长编》
- **label**: 《宋史·选举志》；《续资治通鉴长编》
- **note**: 科举/殿试/糊名/太学/州县学；国家/士大夫视角。

### Hartwell 1982; Mote 1999; Elman 2000（W1 来源）
- **label**: Hartwell 1982; Mote 1999; Elman 2000（W1 来源）
- **note**: 科举/士大夫/文官/社会流动；争议。
- **notes**: W3 模板；960入场科举在行，殿试/糊名等为太宗—真宗后条件性扩展；不在 in_force（未作第二 clause）。
- **policies**（2 项）

## clause.tangsong.civil
- **id**: clause.tangsong.civil
- **clauseId**: clause.tangsong.civil
- **policyRef**: policy.tangsong.civil
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 960
- **proposedBy**: actor.tangsong.crown
- **forum**: venue.tangsong.court
- **executors**: actor.tangsong.crown；actor.tangsong.literati
- **program_refs**: program.tangsong.civil-order
- **evidence_refs**: ev.clause.tangsong.civil

### execution
- **executor**: actor.tangsong.literati
- **requires**: fact.tangsong.strong-crown；fact.tangsong.civil-officials
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: central_army
- **op**: set
- **value**: 200000
- **unit**: 人（禁军/厢军，试点估算）
- **note**: 宋初禁军/厢军员额无确数；据宋史兵志/研究估算约20万（争议），待校准；不写精确人口。

#### distortion
- **if**: fact.tangsong.reform-crisis
- **direction**: 冗兵/冗官/军费/边防/财政危机；收兵权/文官掌兵/指挥失灵
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/枢密院/三衙
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.military（士兵/武将）
- **harms**: 军费/两税/商税负担；冗兵/冗官/财政；边防/战斗力/战争失利

###### magnitude
- **basis**: 条件性失真（fact.tangsong.reform-crisis=false at 960）；不写具体数值
- **text_concise**: 冗兵/冗官/军费/边防危机：收兵权/文官掌兵导致指挥/财政/战斗力问题；小农/士兵承担。
- **text_explicit**: 收兵权/文官掌枢密/三衙/禁军—厢军扩张带来冗兵/冗官/军费；财政/两税/商税/差役压力加重，小农/客户/佃农/商人/士兵承担；武将被猜忌/文臣掌兵/指挥失灵，辽/西夏/金/蒙古压力下边防/战争失利；庆历/熙宁改革/党争。
- **distribution**: 小农/客户/佃农/商人/士兵/武将承担；文官/士大夫/皇权/部分武将得利

###### accounting
- **counted**: 禁军/厢军；文官/枢密院/三衙
- **uncounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/奴婢

#### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/枢密院/三衙/知州/通判/转运使
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.military（士兵/武将，部分）
- **harms**: 军费/两税/差役；收兵权/武将/禁军地位；统一战争/边防/战争

##### magnitude
- **basis**: 宋初收兵权/文官/科举；禁军/户口/军费无确数；不写固定加成
- **text_concise**: 收兵权/强干弱枝/文官知州/通判/转运使/科举/文治；军费/两税/差役/客户/佃农/武将/士兵承担不同代价。
- **text_explicit**: 皇帝/宰执收兵权/强干弱枝，以枢密院—三衙—文臣掌兵/文臣知州/通判/转运使控制禁军/州县；以科举/文治/台谏/士大夫稳定国家。禁军/厢军/军费/两税/差役/客户/佃农/小农承担财政/兵役；武将/节度使/禁军被收权/猜忌/地位下降；统一战争/边防/辽/西夏/金/蒙古压力仍在。
- **distribution**: 皇权/文臣/士大夫/文官得权；小农/客户/佃农/商人/士兵/武将承担

##### accounting
- **counted**: 禁军/厢军；文官/知州/通判/转运使；科举/五等户
- **uncounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/奴婢

#### consequenceOnExecute
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/枢密院/三衙/知州/通判/转运使
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.military（士兵/武将，部分）
- **harms**: 军费/两税/差役；收兵权/武将/禁军地位；统一战争/边防/战争

##### magnitude
- **basis**: 宋初收兵权/文官/科举；禁军/户口/军费无确数；试点估算
- **text_concise**: 收兵权/文官/科举初见成效：禁军/州县由皇帝/文臣控制，士大夫/文治扩展；军费/边防/武将代价并存。
- **text_explicit**: 收兵权/强干弱枝/文臣知州/通判/转运使/枢密院—三衙使皇帝/文臣控制禁军/州县；科举/文治/台谏/士大夫扩张；但禁军/厢军/军费/两税/差役/客户/佃农/小农负担/武将/禁军被收权/边防压力仍在，辽/北汉/西夏/金/蒙古威胁未解。
- **distribution**: 皇权/文臣/士大夫/文官/科举得利；小农/客户/佃农/商人/士兵/武将承担

##### accounting
- **counted**: 禁军/厢军；文官/知州/通判/转运使；科举/五等户
- **uncounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/奴婢

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/枢密院/三衙/知州
- **who_bears**: actor.tangsong.crown；actor.tangsong.literati；actor.tangsong.peasants；actor.tangsong.military
- **harms**: 收兵权/文治失败；武将/兵变/藩镇复起；财政/军费/边防/战争；小农/客户/佃农负担

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 收兵权/文官/科举/台谏长期废弛：武将/禁军/藩镇复起，文治/士大夫弱化，财政/边防/战争危机。
- **text_explicit**: 若收兵权/文官/科举/台谏长期不能执行，武将/禁军/节度使/藩镇复起或兵变；文官/士大夫/文治/台谏弱化；小农/客户/佃农/商人承担军费/两税/差役/战争；辽/西夏/金/蒙古压力下边防/统一/政权危机；宋初“强干弱枝/崇文”目标失败。
- **distribution**: 皇权/文臣/士大夫/小农/士兵/武将

###### accounting
- **counted**: 禁军/厢军；文官/知州/通判/转运使
- **uncounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/奴婢

## clause.tangsong.land
- **id**: clause.tangsong.land
- **clauseId**: clause.tangsong.land
- **policyRef**: policy.tangsong.land
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 960
- **proposedBy**: actor.tangsong.crown
- **forum**: venue.tangsong.court
- **executors**: actor.tangsong.crown；actor.tangsong.literati
- **program_refs**: program.tangsong.agrarian-market
- **evidence_refs**: ev.clause.tangsong.land

### execution
- **executor**: actor.tangsong.literati
- **requires**: fact.tangsong.tenant-economy；fact.tangsong.merchant-economy
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 50000
- **unit**: 石（年度两税/租，试点估算）
- **note**: 宋初田赋/两税无确数；按两税/租佃/田亩估算年度增量，待校准。

#### distortion
- **if**: fact.tangsong.landlord-evasion
- **direction**: 土地兼并/高利贷/客户化/佃农化/差役转嫁/隐占漏税
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.merchants（部分）
- **harms**: 两税/差役/租/高利贷；土地兼并/客户化/佃农化/流亡；隐占/漏税/财政

###### magnitude
- **basis**: 条件性失真（fact.tangsong.landlord-evasion=false at 960）；不写具体数值
- **text_concise**: 土地兼并/高利贷/差役转嫁/隐占：客户/佃农/小农失地/流亡；国家两税/财政/商税受损。
- **text_explicit**: 不抑兼并/土地买卖/高利贷/差役/隐占使土地集中/客户化/佃农化；小农/客户/佃农承担租/两税/差役/高利贷，或逃亡/抗争；国家两税/商税/财政/军费基础流失；庆历/熙宁/南宋改革/朋党。
- **distribution**: 小农/客户/佃农/商人/国家承担；地主/高利贷/豪强/官户得利

###### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆

#### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.merchants（商税/专卖，部分）
- **harms**: 两税/差役/租/高利贷；土地兼并/客户化/佃农化/流亡；商税/专卖/重税/财政

##### magnitude
- **basis**: 宋初两税/租佃/商业/财政；田亩/户口/税粮无确数；不写固定加成
- **text_concise**: 两税/租佃/主户—客户/不抑兼并/商业/市镇/商税/榷场；财政/军费/边防；小农/客户/佃农/商人/地主承担/得利不同。
- **text_explicit**: 承唐末五代两税（夏税/秋税）/身丁钱/差役/租佃/主户—客户；不抑兼并/土地买卖/高利贷；商业/市镇/商税/专卖/榷场/海商/交子（1024后）；国家财政/军费/边防/官僚/禁军；小农/客户/佃农/商人/地主/官户承担/得利不同，客户化/流亡/抗争并存。
- **distribution**: 国家/地主/士大夫/官户/商人得利；小农/客户/佃农/商人（专卖/重税）/奴婢承担

##### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役/商税
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆

#### consequenceOnExecute
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.merchants（部分）
- **harms**: 两税/差役/租/高利贷；土地兼并/客户化/佃农化；商税/专卖/重税

##### magnitude
- **basis**: 宋初两税/租佃/商业/财政；田亩/户口/税粮无确数；试点估算
- **text_concise**: 两税/租佃/商业/市镇/商税/榷场初见成效：财政/军费/市场扩展；小农/客户/佃农/商人/地主负担/得利不同。
- **text_explicit**: 两税/租佃/主户—客户/不抑兼并/商业/市镇/商税/专卖/榷场/海商/交子（1024后）使财政/军费/市场/城市扩展；地主/士大夫/官户/商人得利；小农/客户/佃农/商人（专卖/重税）/奴婢承担租/两税/差役/高利贷/重税；土地兼并/客户化/流亡/抗争仍在。
- **distribution**: 国家/地主/士大夫/官户/商人得利；小农/客户/佃农/商人/奴婢承担

##### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役/商税
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 文臣/知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；actor.tangsong.crown；actor.tangsong.merchants
- **harms**: 两税/差役/租不足；财政/军费/边防危机；追征/加税/流亡/抗争；商税/专卖/市场受损

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 两税/租佃/商税长期不足：国家追征/加税/财政/军费/边防危机；小农/客户/佃农/商人流亡/抗争。
- **text_explicit**: 若两税/租佃/商税/专卖长期不足/不执行，国家追征/加税/差役/专卖/商税加重；小农/客户/佃农/商人或逃亡/抗争/客户化/佃农化；财政/军费/边防/官僚/禁军危机；辽/西夏/金/蒙古压力下边防/统一/政权受损；需改革/敛财/南迁。
- **distribution**: 小农/客户/佃农/商人/国家/皇权

###### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役/商税
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆
- **obligations**（1 项）

## obligation.tangsong.two-tax
- **id**: obligation.tangsong.two-tax
- **instance**: relation.tangsong.tenant
- **type**: 两税—差役—租（主户/客户/佃农）
- **terms**: 两税（夏税/秋税）/身丁钱/差役/徭役；佃租/高利贷；主户/客户/佃农/小农；不抑兼并/田制不立；差役/租/税以田/户/丁/契约估算。
- **status**: active
- **addedYear**: 960
- **executor**: actor.tangsong.literati

### execution
- **executor**: actor.tangsong.literati
- **requires**: fact.tangsong.tenant-economy
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 30000
- **unit**: 石（年度两税/租，试点估算）
- **note**: 宋初两税/租无确数；年度增量取试点估算，待校准。

#### distortion
- **if**: fact.tangsong.landlord-evasion
- **direction**: 土地兼并/高利贷/差役转嫁/隐占 → 客户化/佃农化/流亡
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农
- **harms**: 两税/差役/租/高利贷；土地兼并/客户化/佃农化/流亡；隐占/漏税/财政

###### magnitude
- **basis**: 条件性失真；不写具体数值
- **text_concise**: 土地兼并/高利贷/差役转嫁/隐占：客户/佃农/小农失地/流亡；国家两税/财政受损。
- **text_explicit**: 地主/高利贷/官户/寺观/乡役隐占/漏税/转嫁，把两税/差役/租/高利贷压给小农/客户/佃农；小农/客户/佃农或失地/流亡/抗争/佃农化；国家两税/商税/财政/军费基础流失。
- **distribution**: 小农/客户/佃农/国家承担；地主/高利贷/豪强/官户得利

###### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆

#### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 知州/通判/转运使/乡役
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农
- **harms**: 两税/差役/租/高利贷/身丁钱；土地兼并/客户化/佃农化/流亡；差役/徭役/战争/军费

##### magnitude
- **basis**: 宋初两税/租佃/户口/田亩无确数；不写精确数字
- **text_concise**: 主户/客户/小农按田/户/丁承担两税/差役/徭役；佃农交租/高利贷；国家/地主/士大夫/商人得利不同。
- **text_explicit**: 主户/客户/小农按田/户/丁承担两税（夏税/秋税）/身丁钱/差役/徭役；佃农/客户向地主交租/高利贷；客户/佃农/小农/奴婢/佃仆受身份/契约/土地/高利贷约束；地主/士大夫/官户/商人/国家分得税/租/利息/利润，女性/儿童/家内劳动未入账。
- **distribution**: 小农/客户/佃农/奴婢承担；国家/地主/士大夫/官户/商人分得；女性/儿童/家内劳动不计

##### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/奴婢/佃仆

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 皇帝/宰执
- **who_executes**: 知州/通判/转运使/乡役/里正/户长
- **who_bears**: actor.tangsong.peasants；客户/佃农/小农；邻里/亲族
- **harms**: 追征/加税/差役；夺田/夺畜/奴婢化/流亡；高利贷/债务/家庭分离

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 两税/差役/租长期拖欠：追征/加税/夺田/差役；小农/客户/佃农流亡/奴婢化/抗争，邻里/亲族连带。
- **text_explicit**: 若两税/差役/租长期拖欠，知州/通判/转运使/乡役追征/加税/差役/夺田/夺畜/追索邻里亲族；小农/客户/佃农或流亡/抗争/奴婢化/佃农化；国家财政/军费/客户化/土地兼并加剧；庆历/熙宁/南宋改革。
- **distribution**: 小农/客户/佃农/家族邻里/国家

###### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役
- **uncounted**: 逃亡/流民；女性/儿童/奴婢/佃仆

### consequence
- **note**: 拖欠→追征/加税/夺田/追索；条件性，无固定数值。
- **evidence_refs**: ev.obligation.tangsong.two-tax
- **outcomes**（2 项）

## outcome.tangsong.tenant-burden
- **id**: outcome.tangsong.tenant-burden
- **who_orders**（1 项）

### 皇帝/宰执/州县
- **name**: 皇帝/宰执/州县
- **who_executes**（2 项）

### 知州/通判/转运使/乡役
- **name**: 知州/通判/转运使/乡役

### 地主/高利贷/官户
- **name**: 地主/高利贷/官户
- **who_bears**（4 项）

### 主户小农
- **name**: 主户小农

### 客户（佃农）
- **name**: 客户（佃农）

### 奴婢/佃仆
- **name**: 奴婢/佃仆

### 女性/儿童
- **name**: 女性/儿童
- **harms**: 两税/身丁钱/差役/徭役；佃租/高利贷/债务；土地兼并/失地/客户化/佃农化；流亡/抗争/战争/饥荒

### magnitude
- **basis**: 宋初田亩/户口/两税/租佃无确数；本包不写精确数字；试点估算；《宋史·食货志》/von Glahn。
- **note**: 不把田籍/户数当总人口；估算/争议。
- **distribution**: 小农/客户/佃农/奴婢/佃仆承担税/租/役/债；国家/地主/士大夫/官户/商人分得；女性/儿童/家内劳动未入账。
- **text_concise**: 两税/差役/租/高利贷落在小农/客户/佃农身上；土地兼并/隐占/转嫁时，小农失地/流亡，客户化/佃农化/奴婢化。
- **text_explicit**: 主户/客户/小农按田/户/丁承担两税/身丁钱/差役/徭役；佃农/客户向地主交租/高利贷；地主/官户/寺观/乡役隐占/转嫁时，小农/客户/佃农失地/流亡/抗争/奴婢化；国家/地主/士大夫/官户/商人分得税/租/利息/利润，女性/儿童/家内劳动未入账。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### 《宋史·食货志》；《续资治通鉴长编》；《宋会要辑稿》
- **label**: 《宋史·食货志》；《续资治通鉴长编》；《宋会要辑稿》
- **note**: 两税/差役/租佃/主户/客户/高利贷；国家/士大夫视角。

### von Glahn 2016; Elvin 1973; Hartwell 1982
- **label**: von Glahn 2016; Elvin 1973; Hartwell 1982
- **note**: 宋代经济/土地/社会；估算/争议。
- **contestation**（1 项）

### contestation
- **note**: 田亩/户口/两税/租佃/客户比例无确数；地区/时期差异大；本包用估算并标争议。

### memory
- **note**: 实录/正史/士大夫文集多记国家/士大夫/事件；小农/客户/佃农/女性/儿童/奴婢少自述；逃亡/抗争/请愿有零星记录。

### accounting
- **counted**: 田籍/户籍/主户/客户；两税/差役
- **uncounted**: 隐占/漏籍；逃亡/流民；女性/儿童/家内劳动；奴婢/佃仆的部分劳役

## outcome.tangsong.army-finance
- **id**: outcome.tangsong.army-finance
- **who_orders**（1 项）

### 皇帝/宰执/枢密院
- **name**: 皇帝/宰执/枢密院
- **who_executes**（2 项）

### 文臣/三司/转运使/州县
- **name**: 文臣/三司/转运使/州县

### 禁军/厢军/武将
- **name**: 禁军/厢军/武将
- **who_bears**（4 项）

### 主户/客户/小农（两税/军费）
- **name**: 主户/客户/小农（两税/军费）

### 商人（商税/专卖）
- **name**: 商人（商税/专卖）

### 禁军/厢军/士兵/武将
- **name**: 禁军/厢军/士兵/武将

### 被战争/边防/统一战争波及的平民
- **name**: 被战争/边防/统一战争波及的平民
- **harms**: 军费/两税/商税/差役；收兵权/武将/禁军地位/猜忌；战争/戍边/统一战争/死亡/迁徙；冗兵/冗官/财政/边防

### magnitude
- **basis**: 宋初禁军/厢军/军费/户口无确数；本包不写精确数字；试点估算；《宋史·兵志》/Mote。
- **note**: 不写具体伤亡/兵力数。
- **distribution**: 小农/客户/佃农/商人/士兵/武将承担军费/战争/收兵权代价；皇权/文臣/士大夫/文官得权；辽/西夏/金/蒙古治下平民承担战争。
- **text_concise**: 收兵权/募兵/边防/统一战争：军费/两税/差役加在小农/客户/商人身上；武将/禁军被收权/猜忌；士兵/平民承担战争/戍边。
- **text_explicit**: 皇帝/文臣收兵权/强干弱枝，以枢密院—三衙—文臣掌兵/禁军—厢军—募兵维持统一战争/边防；军费/粮草/军俸来自两税/商税/专卖/差役，小农/客户/佃农/商人承担；武将/节度使/禁军被收权/猜忌/地位下降，士兵/平民承担战争/戍边/死亡/迁徙；冗兵/冗官/军费/边防/财政危机与庆历/熙宁/南宋/元。
- **mechanism_effects**: change_register；add_obligation
- **sources**（2 项）

### 《宋史·兵志》/《食货志》；《续资治通鉴长编》
- **label**: 《宋史·兵志》/《食货志》；《续资治通鉴长编》
- **note**: 禁军/厢军/募兵/军费/收兵权/统一战争；国家/士大夫视角。

### Mote 1999; Hartwell 1982
- **label**: Mote 1999; Hartwell 1982
- **note**: 宋/辽/金/元军事/财政/国家；争议。
- **contestation**（1 项）

### contestation
- **note**: 禁军/厢军员额/军费/战争伤亡无确数；评价（收兵权/重文轻武/积弱）有争议；本包不写数字/不本质化。

### memory
- **note**: 史书多记皇帝/宰执/文臣/战事；士兵/武将/平民/辽/西夏/金/蒙古治下人群自述少；本包标明沉默/视角。

### accounting
- **counted**: 禁军/厢军/军费；两税/商税/专卖
- **uncounted**: 客户/佃农/小农的差役/军费；武将/禁军被牺牲的地位/边防；女性/儿童；战争/迁徙/死亡者
- **facts**（10 项）

## fact.tangsong.central-army
- **id**: fact.tangsong.central-army
- **region_id**: OZ-01
- **domain**: 军
- **aspect**: 合
- **statement**: 宋初收兵权/强干弱枝：杯酒释兵权（961）/枢密院—三衙—皇帝控制禁军；禁军—厢军—募兵；军俸/军费/粮草/三司/转运使/州县供给；辽/北汉/南方诸国/西夏/金/蒙古。
- **evidence**: 《宋史·兵志》/《续资治通鉴长编》；Mote；员额/军费无确数。

### magnitude
- **basis**: 宋初禁军/厢军/军费无确数；本包不写精确值；试点估算。
- **carrier**: actor.tangsong.crown；actor.tangsong.military；文臣/枢密院/三司/转运使
- **constraint**: 收兵权/文臣掌兵/禁军/厢军/军费/粮草/边防；冗兵/冗官/军费/财政；辽/西夏/金/蒙古压力。

### trend
- **direction**: stable
- **evidence**: 960收兵权/979统一/1005澶渊/1038西夏/1127靖康/1279元；军费/边防/财政起伏。
- **valid_from**: 960
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·兵志》；《续资治通鉴长编》；Mote 1999
- **label**: 《宋史·兵志》；《续资治通鉴长编》；Mote 1999
- **note**: 禁军/厢军/募兵/军费/收兵权；国家/士大夫视角。

## fact.tangsong.civil-officials
- **id**: fact.tangsong.civil-officials
- **region_id**: OZ-01
- **domain**: 政/文
- **aspect**: 知
- **statement**: 宋初文臣知州/通判/转运使/台谏/科举/文治；科举/殿试/糊名/誊录（太宗—真宗后）；太学/州县学/书院；士大夫/文官/党争/道学。
- **evidence**: 《宋史·职官志》/《选举志》/《续资治通鉴长编》；Hartwell/Mote。
- **carrier**: actor.tangsong.crown；actor.tangsong.literati；文臣/台谏/知州/通判/转运使
- **constraint**: 科举/门荫/荫补/荐举；士大夫/文官/台谏/党争/道学；文治 vs 武将/禁军/边防/财政。

### trend
- **direction**: improving
- **evidence**: 960—11世纪文官/科举/士大夫/台谏/文治扩展；庆历/熙宁/元祐党争；南宋/元。
- **valid_from**: 960
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·职官志》/《选举志》；《续资治通鉴长编》；Hartwell 1982; Mote 1999
- **label**: 《宋史·职官志》/《选举志》；《续资治通鉴长编》；Hartwell 1982; Mote 1999
- **note**: 文官/科举/士大夫/文治；评价/分期争议。

## fact.tangsong.tenant-economy
- **id**: fact.tangsong.tenant-economy
- **region_id**: OZ-01
- **domain**: 农/税
- **aspect**: 地
- **statement**: 两税（夏税/秋税）/身丁钱/差役/租佃/主户—客户/五等户；不抑兼并/田制不立/土地买卖/高利贷；客户/佃农/小农/奴婢/佃仆；客户化/流亡/抗争。
- **evidence**: 《宋史·食货志》/《宋会要辑稿》；von Glahn/Elvin；户/田/租佃比例无确数。
- **carrier**: actor.tangsong.peasants；客户/佃农/小农；州县/乡役/地主
- **constraint**: 土地兼并/高利贷/差役/两税/租佃；客户/佃农/小农负担；地区/时期差异；客户/佃农自述少。

### trend
- **direction**: stable
- **evidence**: 960宋初承唐末五代；11—13世纪土地/商业/客户/佃农/财政变化；南宋/元/明。
- **valid_from**: 960
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·食货志》；von Glahn 2016; Elvin 1973; Hartwell 1982
- **label**: 《宋史·食货志》；von Glahn 2016; Elvin 1973; Hartwell 1982
- **note**: 两税/租佃/主户/客户/土地/高利贷；估算/争议。

## fact.tangsong.merchant-economy
- **id**: fact.tangsong.merchant-economy
- **region_id**: OZ-01
- **domain**: 商
- **aspect**: 合
- **statement**: 商业/市镇/墟市/商税/专卖/榷场/市舶/海商/远贸；交子（1024，四川）/信用/汇票；印刷/瓷器/丝/茶/香药；商人/市镇/行会/官府/士大夫。
- **evidence**: 《宋史·食货志》/《宋会要辑稿》；von Glahn；规模/数字无确数；不写“资本主义萌芽”。
- **carrier**: actor.tangsong.merchants；市镇/行会/榷场/市舶/海商
- **constraint**: 国家专卖/禁榷/商税/榷场/市舶/海禁（后）；战乱/盗匪/信用/通货膨胀；商业/市场/城市/远贸规模争议。

### trend
- **direction**: improving
- **evidence**: 960—11世纪商业/市镇/商税/交子（1024）/海商/远贸扩展；南宋/元；非目的论。
- **valid_from**: 960
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·食货志》；von Glahn 2016; Elvin 1973
- **label**: 《宋史·食货志》；von Glahn 2016; Elvin 1973
- **note**: 商业/市镇/商税/交子/海贸；估算/争议。

## fact.tangsong.unification-war
- **id**: fact.tangsong.unification-war
- **region_id**: OZ-01
- **domain**: 军/外
- **aspect**: 安
- **statement**: 960年宋仅据中原/后周故地；南方诸国（南唐/吴越/后蜀/南汉/荆南/湖南/闽等）/北汉/辽并存；先南后北统一战争；975平南唐/978吴越纳土/979灭北汉；军费/兵源/时间/死亡/迁徙。
- **evidence**: 《宋史》/《续资治通鉴长编》；Mote；统一战争细节/评价有争议。
- **carrier**: actor.tangsong.crown；actor.tangsong.military；禁军/文臣/南方诸国/北汉/辽
- **constraint**: 统一战争/军费/兵源/粮草/地理/辽/北汉/南方诸国抵抗/投降；军费/两税/差役/平民负担；不是无代价统一。

### trend
- **direction**: improving
- **evidence**: 960—979统一中原/南方/北汉；但辽/西夏/金/蒙古压力/燕云未复/靖康/南宋。
- **valid_from**: 960
- **valid_to**: 979
- **sources**（1 项）

### 《宋史》/《续资治通鉴长编》；Mote 1999
- **label**: 《宋史》/《续资治通鉴长编》；Mote 1999
- **note**: 宋初统一战争；国家/士大夫视角；南方诸国/平民视角有限。

## fact.tangsong.liao-pressure
- **id**: fact.tangsong.liao-pressure
- **region_id**: OZ-01
- **domain**: 军/外
- **aspect**: 安
- **statement**: 960年辽/北汉/南方诸国并存；宋辽战争/和议（1005澶渊之盟/岁币/榷场）；西夏（1038）宋夏战争/1044庆历和议；金（1115）灭辽/靖康（1127）；蒙古（1206后）/南宋/1279；燕云未复。
- **evidence**: 《宋史》/《辽史》/《金史》/《元史》；Mote；和议/岁币/战争评价有争议。
- **carrier**: actor.tangsong.crown；actor.tangsong.military；辽/西夏/金/蒙古
- **constraint**: 战争/和议/岁币/榷场/边防/燕云/西夏/金/蒙古；军费/财政/主战/主和；不是“文明/野蛮”本质。

### trend
- **direction**: worsening
- **evidence**: 960宋辽/979北汉/1005澶渊/1038西夏/1044庆历和议/1115金/1127靖康/1234金亡/1279宋亡。
- **valid_from**: 960
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史》/《辽史》/《金史》/《元史》；Mote 1999
- **label**: 《宋史》/《辽史》/《金史》/《元史》；Mote 1999
- **note**: 宋与辽/西夏/金/蒙古战争/和议/榷场；各朝立场；评价争议。

## fact.tangsong.daoxue
- **id**: fact.tangsong.daoxue
- **region_id**: OZ-01
- **domain**: 文/学
- **aspect**: 知
- **statement**: 道学（周敦颐/二程/朱熹等，11—13世纪）以理气/心性/居敬穷理/道统/四书/家礼/书院重释儒学；北宋非官学/南宋庆元党禁/理宗后官学化；陆九渊心学/事功/经世并存；960入场未发生（条件性）。
- **evidence**: 《宋史·道学传》/《宋元学案》/《四书章句集注》/《朱子家礼》；Mote；分期/评价有争议。
- **carrier**: 道学士大夫/书院；周敦颐/二程/朱熹等（后世追述/学派）；士大夫/家族/乡约
- **constraint**: 道学/书院/科举/党禁/官学化；佛教/道教/民间信仰并存；道学内部/心学/事功/经世/实学批评；不是960年已官学/全社会统一。

### trend
- **direction**: improving
- **evidence**: 11世纪道学兴起；12世纪朱熹/陆九渊/庆元党禁；13世纪理宗后官学化；元/明/清官学/科举/批评。
- **valid_from**: 1050
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·道学传》；《宋元学案》；Mote 1999
- **label**: 《宋史·道学传》；《宋元学案》；Mote 1999
- **note**: 道学/书院/家礼；士大夫视角；分期/评价争议。

## fact.tangsong.reform-crisis
- **id**: fact.tangsong.reform-crisis
- **region_id**: OZ-01
- **domain**: 政/财
- **aspect**: 安
- **statement**: 北宋中期冗兵/冗官/冗费/财政/边防（辽/西夏）/农民/客户/佃农负担/土地兼并/高利贷；庆历新政（1043）/熙宁新法（1069：青苗/募役/市易/方田均税/保甲/将兵）；元祐更化/党争；960入场未发生（条件性）。
- **evidence**: 《宋史》/《续资治通鉴长编》；王安石/司马光文集；von Glahn/Mote；评价有争议。
- **carrier**: actor.tangsong.crown；士大夫/新法派/旧法派；州县/农民/地主/商人
- **constraint**: 财政/军费/边防/西夏/辽/农民/客户/佃农/土地兼并/高利贷/党争；改革/新旧/执行/走样；不写“变法=进步/保守=落后”。

### trend
- **direction**: worsening
- **evidence**: 1043庆历/1069熙宁/1085元祐/党争/南宋/财政/边防；条件性。
- **valid_from**: 1043
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史》/《续资治通鉴长编》；王安石/司马光文集；von Glahn 2016; Mote 1999
- **label**: 《宋史》/《续资治通鉴长编》；王安石/司马光文集；von Glahn 2016; Mote 1999
- **note**: 庆历/熙宁/元祐/党争；双方立场；评价争议。

## fact.tangsong.printing-expansion
- **id**: fact.tangsong.printing-expansion
- **region_id**: OZ-01
- **domain**: 工/知
- **aspect**: 器
- **statement**: 印刷/雕版/活字（毕昇，11世纪）/书籍/文集/经学/道学/科举/文集/佛道/医书/农书；书院/州县学/太学；印刷/市场/知识传播；960入场未发生/未成规模（条件性；雕版9—10世纪已有）。
- **evidence**: 《宋史》/《梦溪笔谈》（活字）/书目/印刷史研究；Mote；时间/规模有争议。
- **carrier**: 士大夫/书院/书坊/寺院/国家；科举/文集/经学/道学/佛道/医书
- **constraint**: 印刷/书籍/考试/经学/道学/科举/市场/成本/识字；不是现代“印刷革命/公共领域”。

### trend
- **direction**: improving
- **evidence**: 960后印刷/书籍/书院/科举/道学/文集扩展；11世纪活字；南宋/元/明。
- **valid_from**: 1050
- **valid_to**: 1279
- **sources**（1 项）

### 《梦溪笔谈》/《宋史》；Mote 1999；印刷史研究（W1 来源 NET-11）
- **label**: 《梦溪笔谈》/《宋史》；Mote 1999；印刷史研究（W1 来源 NET-11）
- **note**: 印刷/书籍/活字；技术/时间/规模争议。

## fact.tangsong.paper-money
- **id**: fact.tangsong.paper-money
- **region_id**: OZ-01
- **domain**: 商/财
- **aspect**: 器
- **statement**: 交子（1024，四川）/钱引/会子（南宋）/信用/汇票/纸币；商业/信用/财政/通货膨胀（北宋末/南宋）；960入场未发生（条件性）。
- **evidence**: 《宋史·食货志》/《宋会要辑稿》；von Glahn；交子起源/时间/规模有争议；不写“现代纸币/金融资本主义”。
- **carrier**: actor.tangsong.merchants；四川/交子务/官府/商人/信用网络
- **constraint**: 商业/信用/铁钱/四川/官府/纸币/通货膨胀；战乱/财政/信用崩溃；不是现代银行/货币。

### trend
- **direction**: improving
- **evidence**: 1024交子/钱引/南宋会子；商业/财政/信用扩展；通货膨胀/贬值；条件性。
- **valid_from**: 1024
- **valid_to**: 1279
- **sources**（1 项）

### 《宋史·食货志》；von Glahn 2016
- **label**: 《宋史·食货志》；von Glahn 2016
- **note**: 交子/钱引/会子/信用/纸币；起源/规模争议。
- **registers**（2 项）

## registers
- **region**: OZ-01
- **register**: central_army
- **value**: 200000
- **unit**: 人（禁军/厢军，试点估算）
- **year**: 960
- **basis**: 宋初禁军/厢军员额无确数；据《宋史·兵志》/研究估算约20万（争议），待校准。
- **note**: 试点估算；不代表精确兵力/人口。

## registers
- **region**: OZ-01
- **register**: tax_grain
- **value**: 0
- **unit**: 石（年度两税/租，试点估算）
- **year**: 960
- **basis**: 宋初田赋/两税无确数；初始0，规则执行/结算后按试点估算增加，待校准。
- **note**: 规则用领域量；不显示为排名/分数。
- **flows**（2 项）

## flow.tangsong.tax-base
- **id**: flow.tangsong.tax-base
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 20000
- **unit**: 石（年度两税/租，试点估算）
- **requires**: fact.tangsong.tenant-economy
- **startYear**: 960
- **endYear**: 1279
- **note**: 以两税/租佃/土地/户口为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《宋史·食货志》；von Glahn 2016

## flow.tangsong.army-upkeep
- **id**: flow.tangsong.army-upkeep
- **region**: OZ-01
- **register**: central_army
- **op**: add
- **value**: 1000
- **unit**: 人（禁军/厢军，试点估算）
- **requires**: fact.tangsong.strong-crown
- **startYear**: 960
- **endYear**: 1279
- **note**: 募兵/军额/冗兵的条件性增长；非固定加成；试点估算，待校准。
- **evidence_refs**: 《宋史·兵志》；Mote 1999
