# 共享库 · 形成条件（formation schemas，40 条）

> 由旧工程共享库导出。每条描述条件生成范围与禁忌语境，不含固定数值。

## 1. formation.early.ancestral-reciprocity-order（formation.early.ancestral-reciprocity-order）

- **id**: formation.early.ancestral-reciprocity-order

## scope
- **allowed_era_bands**: B0；B1；B2
- **allowed_regions**: OZ-01；OZ-06；OZ-08；OZ-09；OZ-10；OZ-11；OZ-12；OZ-13
- **origin_cases**（4 项）

## origin_cases
- **case**: 澳大利亚原住民梦创—Country—亲属法
- **region**: OZ-12
- **era_band**: B0
- **source**: Stanner 1979; Elkin 1938; Rose 1996
- **note**: 口传、仪式与亲属秩序，无国家/无文字

## origin_cases
- **case**: 豪德诺索尼联盟“大法”与长老议事
- **region**: OZ-09
- **era_band**: B3
- **source**: Morgan 1851; Dennis 1993
- **note**: 母系氏族—酋长—联盟议事，非现代宪法

## origin_cases
- **case**: 商周祖先祭祀与王室谱系
- **region**: OZ-01
- **era_band**: B1
- **source**: Keightley 2000; Chang 1980
- **note**: 王室祖先—上帝关系，不等于后世家户祭祖

## origin_cases
- **case**: 安第斯村社 ayni/祖先/地灵
- **region**: OZ-11
- **era_band**: B2
- **source**: Murra 1980; D’Altroy 2002
- **note**: 互惠—劳役—祖先/地灵，与印加王权互动
- **required_concepts**: term.early.ancestor-rites；term.early.reciprocity；term.early.sacred-order
- **appears_if**: lineage_order；ancestor_ritual；gift_exchange；ritual_specialists
- **cannot_if**: print_or_public_discussion；individual_legal_subject；representative_institutions
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级等现代范畴；无文字/无国家的亲属社会不得写成“政党/公共舆论/纲领—意识形态”；不得把“原始/野蛮/部落/酋邦/原始民主”等标签当时代或人群名称
- **carrier_roles**: lineage_elders；ritual_specialists；community_councils；gift_partners
- **institution_types**: 宗祠/祭坛；村社议事；亲属组织；仪式集会
- **channel_types**: 口传；祭祀集会；礼物交换
- **claim_slots**: authority；obligation；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（祭祀、谱系、互惠、长老、神灵、祖先）；可用后人追述/民族志译名，但须注明是转写而非时人自称；禁现代政治范畴作名称
- **split_if**: 祭司/仪式专家与长老或王权争权；谱系分支或跨群体通婚/战争导致分裂
- **fuse_if**: 与王权祭祀或神庙—贡赋结合（如商周、安第斯、阿坎）；跨群体结盟/联姻使议事范围扩大
- **decline_if**: 祖先祭祀被神庙/王权/一神论压制或替代；殖民/传教/迁徙切断口传与仪式传承
- **anachronism_guard**: 只登记当时可援引的亲属/仪式/互惠语汇；不得出现“意识形态/民族/阶级/社会契约”等现代词；名称与行动方式随载体（长老/祭司/酋长）而定
- **test_samples**（4 项）

## test_samples
- **era_band**: B0
- **region**: OZ-12
- **non_europe**: 是
- **expected**: positive
- **note**: 澳洲原住民：口传—仪式—亲属，无国家/无文字

## test_samples
- **era_band**: B1
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 商周祖先祭祀（王室—宗族）

## test_samples
- **era_band**: B1
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 两河/埃及早期神庙—王室祭祀（与王权形成语法交叠）

## test_samples
- **era_band**: B2
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 安第斯村社/印加前互惠—祖先—地灵
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/现代阶级/政党/公共舆论/成文宪法。反例：同有祖先祭祀的商周与澳洲原住民，政治形式与行动方式完全不同——必须由载体/机构决定，不能仅凭“有祖先祭祀”生成同一思潮。来源：Stanner 1979；Elkin 1938；Keightley 2000；Chang 1980；Murra 1980；D’Altroy 2002；Morgan 1851；Dennis 1993。

## 2. formation.early.temple-tribute-kingship（formation.early.temple-tribute-kingship）

- **id**: formation.early.temple-tribute-kingship

## scope
- **allowed_era_bands**: B1；B2
- **allowed_regions**: OZ-01；OZ-04；OZ-06；OZ-10；OZ-11
- **origin_cases**（4 项）

## origin_cases
- **case**: 埃及古王国的 maʿat 与法老中介
- **region**: OZ-06
- **era_band**: B1
- **source**: Assmann 2002; Frankfort 1948
- **note**: 秩序/正义与王权的宇宙论关联

## origin_cases
- **case**: 两河神庙—宫殿—贡赋—书吏
- **region**: OZ-06
- **era_band**: B1
- **source**: Yoffee 2005; Frankfort 1948
- **note**: 神庙经济与王权；灌溉并非唯一原因

## origin_cases
- **case**: 商代甲骨占卜—王室祖先—周人“天命/德”
- **region**: OZ-01
- **era_band**: B1
- **source**: Keightley 2000; Chang 1980; Loewe & Shaughnessy 1999
- **note**: 商周王权正当性语汇

## origin_cases
- **case**: 玛雅/特奥蒂瓦坎神庙—历法—贡赋王权
- **region**: OZ-10
- **era_band**: B2
- **source**: Coe; León-Portilla 1963
- **note**: 历法、神庙与城邦政治
- **required_concepts**: term.early.kingly-sacral-order；term.early.sacred-order；term.early.ancestor-rites
- **appears_if**: grain_surplus；temple_or_shrine；tribute_redistribution；ritual_specialists
- **cannot_if**: print_or_public_discussion；individual_legal_subject；representative_institutions
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级/社会契约；不得把王权写成“水利专制/东方专制”单因（须具体条件：神庙、贡赋、战争、书吏等）；不得把“maʿat/天命/德”直接读作现代“法律/人权/民主”
- **carrier_roles**: 王/王室；祭司/仪式专家；书吏/记录者；贡赋征收者
- **institution_types**: 神庙；宫室/王廷；书吏机构/档案；贡赋与仓储
- **channel_types**: 祭祀/仪式；铭文/账册；朝贡/再分配
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（maʿat、天命、德、祖先、王、神庙、贡赋）；现代“王权/宇宙论”只作今语注；禁“神权政治/专制”等现代批评范畴作 emic 名
- **split_if**: 祭司与王室争权；神庙经济与王权财政分离；继承/内战导致王权分裂
- **fuse_if**: 征服者吸收被征服者的神庙/祖先/天命语汇（如周人“天命”与商人祖先祭祀）；王权与祭司集团联盟
- **decline_if**: 神庙/贡赋网络崩溃；战争/瘟疫/迁徙导致王权与祭祀断裂或被外来政权替代
- **anachronism_guard**: 只生成王权—祭祀—贡赋—书吏相关论说；不得生成“社会契约/个人权利/公共舆论/民族”；不得把王权简化为“水利决定”
- **test_samples**（4 项）

## test_samples
- **era_band**: B1
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 埃及/两河早期国家

## test_samples
- **era_band**: B1
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 商周（甲骨、祖先、天命/德）

## test_samples
- **era_band**: B2
- **region**: OZ-10
- **non_europe**: 是
- **expected**: positive
- **note**: 特奥蒂瓦坎/古典玛雅神庙—历法王权

## test_samples
- **era_band**: B2
- **region**: OZ-11
- **non_europe**: 是
- **expected**: partial
- **note**: 安第斯早期神庙—村社（王权形态较晚）
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/现代阶级/政教分离/代议制。反例：早期国家并非都走“水利专制”；战争、贡赋、神庙与书吏网络同样关键（Yoffee 2005; Scott 2017）。来源：Assmann 2002；Frankfort 1948；Yoffee 2005；Keightley 2000；Chang 1980；Loewe & Shaughnessy 1999；León-Portilla 1963。

## 3. formation.classical.ritual-scholar-reform（formation.classical.ritual-scholar-reform）

- **id**: formation.classical.ritual-scholar-reform

## scope
- **allowed_era_bands**: B2；B3；B4
- **allowed_regions**: OZ-01；OZ-02
- **origin_cases**（4 项）

## origin_cases
- **case**: 春秋战国诸子与礼崩—士人流动
- **region**: OZ-01
- **era_band**: B2
- **source**: Loewe & Shaughnessy 1999; Graham 1989
- **note**: 儒/道/法/墨等论说及其载体

## origin_cases
- **case**: 北宋王安石新法 vs 司马光守成（约1069—1085）
- **region**: OZ-01
- **era_band**: B3
- **source**: Bol 1992; Liu 1959
- **note**: 双方都援引三代、儒家、公私、利义

## origin_cases
- **case**: 宋明道学/理学与书院、科举经义
- **region**: OZ-01
- **era_band**: B3
- **source**: Bol 1992; Elman 2000; de Bary 1981
- **note**: 道统、天理、书院—科举网络

## origin_cases
- **case**: 朝鲜王朝性理学—士林—礼讼
- **region**: OZ-02
- **era_band**: B4
- **source**: Deuchler 1992
- **note**: 性理学经朝堂—书院—乡约—礼讼而政治化
- **required_concepts**: term.early.reform-fa；term.early.minben
- **appears_if**: classical_texts；scholar_officials；court_administration
- **cannot_if**: individual_legal_subject；representative_institutions；political_parties
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级/世俗主义；不得把“儒家/道学/法家”写成固定思潮家族；不得把后世“儒教”当周秦时人自称；不得把“变法”直接等同现代“改革主义/革命/进步”
- **carrier_roles**: 士人/经师；书院师儒；朝臣/谏官；改革派官员；宗族长老
- **institution_types**: 朝廷/官僚机构；书院；科举/太学；宗祠/乡约
- **channel_types**: 经典注疏；奏议/朝议；讲学/会讲；科举时文
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 用当时话语命名（礼/仁/德/法/道/先王/三代/变法/守成/正学/道统）；同代不同派互称“新法/旧党/道学/伪学”，名称本身是论争；禁现代“保守/自由/进步”标签
- **split_if**: 新法与守成/新旧党争；师门/书院/经解分化（如朱陆、朝鲜东人西人）
- **fuse_if**: 以“三代/先王”共同语汇折中（如元明科举定朱注、清初调和）；儒士与皇权/宗族—乡约结合
- **decline_if**: 科举停废或经学权威崩解；王朝崩解/外族征服/新学冲击导致士人网络失序
- **anachronism_guard**: 只生成礼法—经学—士人—朝廷可表达的论说；不得出现“政绩合法性/支持度/意识形态/政党/公民”；援引必须落在经典/师承/奏议等文本
- **test_samples**（3 项）

## test_samples
- **era_band**: B2
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 春秋战国：礼崩—诸子—士人流动

## test_samples
- **era_band**: B3
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 北宋：王安石—司马光—道学（印刷/科举扩大）

## test_samples
- **era_band**: B4
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 朝鲜：性理学—士林—礼讼
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/政党/公共舆论。反例：商业繁荣+印刷+科举并未自动产生工业资本主义或欧洲式“公共领域”（Brook 1998; Elman 2000；见 ideas-context-v81）。来源：Graham 1989；Loewe & Shaughnessy 1999；Bol 1992；Elman 2000；de Bary 1981；Deuchler 1992。

## 4. formation.classical.kingly-dharma-sramana（formation.classical.kingly-dharma-sramana）

- **id**: formation.classical.kingly-dharma-sramana

## scope
- **allowed_era_bands**: B2；B3；B4
- **allowed_regions**: OZ-04；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 沙门思潮—孔雀/阿育王 dhamma 铭文（约前3世纪）
- **region**: OZ-04
- **era_band**: B2
- **source**: Thapar 2002; Gombrich 1988
- **note**: 王权—僧团—正法语汇；非“统一印度教”

## origin_cases
- **case**: 笈多/南印朱罗王权—寺庙—婆罗门/巴克提
- **region**: OZ-04
- **era_band**: B3
- **source**: Thapar 2002; Flood 1996; Tambiah 1976
- **note**: 法论—寺庙赐地—王权

## origin_cases
- **case**: 吴哥 devarāja—佛教王权—神庙/水利
- **region**: OZ-05
- **era_band**: B3
- **source**: Cœdès 1968; Tambiah 1976; 周达观《真腊风土记》
- **note**: 神王/王城/寺庙—贡赋

## origin_cases
- **case**: 东南亚上座部佛教王权编年（约13—17世纪）
- **region**: OZ-05
- **era_band**: B3
- **source**: Tambiah 1976
- **note**: 王权—僧伽—地方精灵
- **required_concepts**: term.early.sacred-order；term.early.kingly-sacral-order
- **appears_if**: religious_texts_or_custom；religious_teachers；temple_or_shrine；royal_patronage
- **cannot_if**: individual_legal_subject；representative_institutions；political_parties
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级/世俗主义；不得生成“统一的印度教/佛教”作为固定宗教—政治家族；不得把“种姓/印度教”现代范畴倒投；不得把 devarāja/王权神圣写成“神权政治/东方专制”的现代批评范畴
- **carrier_roles**: 王/王室；婆罗门祭司或僧伽；寺庙/法论学者；地方显贵/村社长老
- **institution_types**: 王廷；寺庙/佛寺；僧伽/祭仪组织；村社/种姓会议
- **channel_types**: 铭文/碑刻；仪式/祭典；经论/史诗口传；寺庙—朝圣网络
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（dharma/dhamma、devarāja、王法、正法、僧伽、祭仪、寺庙）；现代“王权/宗教”仅作今语注；禁“印度教/佛教/神权”等统一标签作 emic 名
- **split_if**: 王权与僧伽/婆罗门争权；大乘/上座部/密教/虔信派分化；地方/区域王权与中央争胜
- **fuse_if**: 王权扶植寺庙/僧伽并采用其“正法/业报”语汇；地方神祇/祖先崇拜与佛教/婆罗门祭仪合流
- **decline_if**: 王权/寺庙网络崩溃或外来征服（如13—16世纪伊斯兰苏丹国在群岛兴起）；僧伽/寺庙经济崩解
- **anachronism_guard**: 只生成与王权—法/业/祭仪/寺庙相关的论说；不得出现“公民/阶级/民族/意识形态/世俗化”；地区差异由具体铭文与寺庙、王廷载体决定
- **test_samples**（3 项）

## test_samples
- **era_band**: B2
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 恒河—沙门—孔雀/阿育王

## test_samples
- **era_band**: B3
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 南亚王权—寺庙—法论/巴克提

## test_samples
- **era_band**: B3
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 吴哥 devarāja—佛教王权
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/阶级/世俗主义。反例：东南亚“神王”与南亚王权—僧伽形态不同；“神王”并非“专制”的同义；不能由“王权+宗教”直接推出固定政体。来源：Thapar 2002；Gombrich 1988；Flood 1996；Tambiah 1976；Cœdès 1968。

## 5. formation.classical.civic-republic（formation.classical.civic-republic）

- **id**: formation.classical.civic-republic

## scope
- **allowed_era_bands**: B2；B3；B4
- **allowed_regions**: OZ-07；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 雅典 dēmokratia 与公民大会（前5世纪）
- **region**: OZ-07
- **era_band**: B2
- **source**: Pocock 1975; 亚里士多德《政治学》
- **note**: 公民权排除妇女、外邦人、奴隶

## origin_cases
- **case**: 罗马共和国—元老院/公民大会/法学家
- **region**: OZ-07
- **era_band**: B2
- **source**: Pocock 1975; Skinner 1978
- **note**: 共和—帝国转型；公民范围有限

## origin_cases
- **case**: 佛罗伦萨/威尼斯城市共和国（12—16世纪）
- **region**: OZ-07
- **era_band**: B3
- **source**: Pocock 1975; Skinner 1978; Machiavelli《论李维》
- **note**: 城市精英—议事—行会；公民范围狭小

## origin_cases
- **case**: 17世纪英国共和派与大西洋共和传统
- **region**: OZ-07
- **era_band**: B4
- **source**: Pocock 1975; Harrington 1656
- **note**: 共和论说与王权/议会冲突
- **required_concepts**: term.modern.democracy
- **appears_if**: city_states；urban_assembly；citizenship
- **cannot_if**: political_parties；industrial_factory
- **forbidden_contexts**: 不得生成现代“自由主义/代议民主/公民社会/民族主义/社会主义”；不得把“公民”当全民或把共和写成“人人平等”；不得把奥斯曼/马穆鲁克等城市行会直接称为“公民共和国”
- **carrier_roles**: 城市贵族/公民精英；共和派文人；城市官员/议事会；行会/市民军
- **institution_types**: 城市共和国/议事会；公民大会；行会；市民军
- **channel_types**: 公民议事/演说；城市宪章/特许状；共和派文本/小册子
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以当时话语命名（res publica、公民、自由/libertà、virtù、混合政体、城市自治）；现代“共和/民主”可作今语注但须注明排他性；禁现代“自由主义”作 emic 名
- **split_if**: 公民精英内部分裂（平民/贵族/派系）；共和与僭主/公国/王权冲突
- **fuse_if**: 共和语汇与其他传统结合（如意大利城市—罗马法—人文主义；英国共和—清教/议会）
- **decline_if**: 城市自治被王权/帝国/寡头/外族征服终结；公民范围狭窄导致动员不足/内战
- **anachronism_guard**: 只在城市—公民—议事条件具备时生成；无 city_states/urban_assembly/citizenship 不生成；不得把“公民”扩大为现代国民或人权主体
- **test_samples**（4 项）

## test_samples
- **era_band**: B2
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 雅典/罗马共和国

## test_samples
- **era_band**: B3
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 佛罗伦萨/威尼斯

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英国共和派/荷兰

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: blocked
- **note**: 奥斯曼/马穆鲁克城市：行会、商人、宗教社群≠公民共和国；运行此语法应被阻止（反例测试）
- **notes**: 不能产生：现代自由主义/代议民主/公民社会/民族主义/社会主义/现代人权。反例：同一“城市自治”语汇在奥斯曼/马穆鲁克城市未生成公民共和；雅典 dēmokratia 排除妇女/外邦人/奴隶。来源：Pocock 1975；Skinner 1978；Machiavelli《论李维》；Harrington 1656。

## 6. formation.medieval.scripture-jurists-caliphate（formation.medieval.scripture-jurists-caliphate）

- **id**: formation.medieval.scripture-jurists-caliphate

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-06；OZ-04；OZ-05；OZ-08
- **origin_cases**（5 项）

## origin_cases
- **case**: 阿拔斯经学院/乌里玛/fiqh 与哈里发—苏丹制（8—13世纪）
- **region**: OZ-06
- **era_band**: B3
- **source**: Hallaq 2009; Crone 2004; Lambton 1981
- **note**: al-Māwardī/ Niẓām al-Mulk 的规范论说

## origin_cases
- **case**: 德里苏丹国与南亚伊斯兰法学/苏菲（13—16世纪）
- **region**: OZ-04
- **era_band**: B3
- **source**: Hallaq 2009; Hodgson 1974
- **note**: 乌里玛—苏丹—苏菲—寺庙/种姓社会

## origin_cases
- **case**: 奥斯曼：苏丹—哈里发—哈乃斐/卡努恩/乌里玛（15—16世纪）
- **region**: OZ-06
- **era_band**: B4
- **source**: Hallaq 2009; Crone 2004; Findley 2010
- **note**: sharia + qānūn + 宫廷

## origin_cases
- **case**: 马六甲/亚齐等东南亚伊斯兰苏丹国（15—17世纪）
- **region**: OZ-05
- **era_band**: B4
- **source**: Hodgson 1974; Levtzion & Pouwels 2000
- **note**: 经商路/学者/苏菲传播；地方习俗并存

## origin_cases
- **case**: 马里/桑海—廷巴克图的乌里玛—商路（13—16世纪）
- **region**: OZ-08
- **era_band**: B4
- **source**: Saad 1983; Levtzion 1973
- **note**: 学术—商路—朝觐网络
- **required_concepts**: term.early.shura-consultation；term.early.customary-law
- **appears_if**: religious_texts_or_custom；religious_scholars；urban_courts；madrasa_or_waqf
- **cannot_if**: representative_institutions；political_parties；industrial_factory
- **forbidden_contexts**: 不得生成现代“伊斯兰意识形态/世俗主义/民族国家/哈里发国/民主”；不得把 fiqh 写成现代成文法典；不得把 shūrā 等同议会；不得把“伊斯兰法”当作铁板一块（须具体学派/地区/苏丹令/地方习俗）
- **carrier_roles**: 乌里玛/法学家；qadi/穆夫提；苏丹/哈里发；经学院教师；苏菲道团
- **institution_types**: 经学院（madrasa）；法院/法特瓦机构；瓦克夫；清真寺；宫廷/迪旺
- **channel_types**: 法特瓦/教法问答；经学院讲学；手稿/编年；朝觐与商路
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（sharīʿa、fiqh、qadi、shūrā、siyāsa、ʿadl、乌里玛、苏丹）；现代“伊斯兰法/神权政治”只作今语注；禁现代“伊斯兰主义/世俗主义”作 emic 名
- **split_if**: 乌里玛与苏丹争权/争司法；教法学派/苏菲—反苏菲/什叶—逊尼分裂
- **fuse_if**: 苏丹扶植乌里玛与经学院，乌里玛以“正义/沙里亚”正当化苏丹；苏菲道团与商路/王权结合
- **decline_if**: 殖民征服/法典化改革剥夺乌里玛司法权；苏丹—乌里玛联盟崩解或外来政权替换
- **anachronism_guard**: 只在宗教文本、学者、法院/经学院/瓦克夫条件具备时生成；不得出现现代“国家—宗教分离/世俗/民族/阶级”；名称须落在具体学派/宫廷/城市
- **test_samples**（5 项）

## test_samples
- **era_band**: B3
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 阿拔斯：乌里玛—经学院—哈里发/苏丹

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 奥斯曼：苏丹—乌里玛—哈乃斐/卡努恩

## test_samples
- **era_band**: B3
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 德里苏丹国—南亚

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: partial
- **note**: 马六甲/亚齐：苏丹—乌里玛—苏菲—地方习俗

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 桑海/廷巴克图：乌里玛—商路—朝觐
- **notes**: 不能产生：现代伊斯兰意识形态/世俗主义/民族国家/哈里发国/民主。反例：阿拔斯、奥斯曼、德里、马六甲、廷巴克图的乌里玛地位与制度不同；苏丹令/地方习俗与沙里亚并存；不能由“有伊斯兰”直接推出固定政体。来源：Hallaq 2009；Crone 2004；Lambton 1981；Hodgson 1974；Saad 1983；Levtzion 1973；Findley 2010。

## 7. formation.medieval.church-canon-lordship（formation.medieval.church-canon-lordship）

- **id**: formation.medieval.church-canon-lordship

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-07；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 格拉提安《教会法汇要》（约1140）与教会法/大学
- **region**: OZ-07
- **era_band**: B3
- **source**: Berman 1983; Tierney 1964; Burns 1988
- **note**: 教会法—教皇—皇帝/国王之争

## origin_cases
- **case**: 13世纪教皇/主教/异端审判与修会
- **region**: OZ-07
- **era_band**: B3
- **source**: Burns 1988; Berman 1983
- **note**: 教会法庭、修会与城市

## origin_cases
- **case**: 宗教改革/反宗教改革（1517—1563）
- **region**: OZ-07
- **era_band**: B4
- **source**: Luther 1517; MacCulloch 2003; Cameron 1991; 特伦托会议文献
- **note**: 教会权威—改革派—诸侯/城市

## origin_cases
- **case**: 奥斯曼米勒特制下的东正教/亚美尼亚等宗教法共同体
- **region**: OZ-06
- **era_band**: B4
- **source**: Findley 2010; 奥斯曼相关研究
- **note**: 数世纪间非穆斯林社群自有宗教法/首领；属有限适用
- **required_concepts**: term.early.sacred-order
- **appears_if**: religious_texts_or_custom；religious_scholars；church_courts；universities
- **cannot_if**: political_parties；industrial_factory
- **forbidden_contexts**: 不得生成现代“世俗主义/政教分离/自由主义/民族主义/社会主义”；不得把“教会法”写成现代国家法；不得用“封建”标签统一中世纪欧洲；不得把教皇—皇帝/国王之争直接读作“现代政教分离”
- **carrier_roles**: 教皇/教廷；主教/主教会议；教会法学家/修会；神学家/大学教师；皇帝/国王/城市议会
- **institution_types**: 教会法庭；教区/主教座堂；修道院/修会；大学；城市议会
- **channel_types**: 教会法/教令/会议文献；讲道/教理；大学讲学；印刷/小册子（B4）
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（教皇/教宗、罗马教会、大公会议、主教、神父、教会法、异端、圣礼、修会）；现代“宗教改革/世俗化”只作今语注；禁现代“意识形态/自由主义/政教分离”作 emic 名
- **split_if**: 教皇与皇帝/国王/主教叙任权之争；修会/异端/大公会议分裂；1517年后教派分裂
- **fuse_if**: 王权与教会联盟（如查理曼、伊比利亚、德意志诸侯与路德宗城市）；教会法/罗马法与王权/城市法结合
- **decline_if**: 宗教改革/世俗化国家/革命废除教会法权威；教会/修会财政与司法网络崩解
- **anachronism_guard**: 只在宗教文本、学者与教会法庭/大学条件具备时生成；不得出现现代“国家/公民/阶级/民族/世俗化/自由主义”；地区限定为拉丁基督教/米勒特等具体场景
- **test_samples**（3 项）

## test_samples
- **era_band**: B3
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 12—13世纪拉丁欧洲教会法/教皇—皇帝之争

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 宗教改革/反宗教改革

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 奥斯曼米勒特：宗教法共同体，但无法成为“教会法/教皇权”形态
- **notes**: 不能产生：现代自由主义/民族主义/社会主义/世俗主义/政教分离。反例：东正教、东方教会与拉丁教会法不同；奥斯曼米勒特不是“教会法/教皇”；不能由“有宗教法”直接推出教会法传统。来源：Berman 1983；Tierney 1964；Burns 1988；MacCulloch 2003；Cameron 1991；Findley 2010。

## 8. formation.medieval.steppe-khan-charisma（formation.medieval.steppe-khan-charisma）

- **id**: formation.medieval.steppe-khan-charisma

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-03；OZ-02
- **origin_cases**（3 项）

## origin_cases
- **case**: 1206年忽里台推举成吉思汗、札撒与千户制
- **region**: OZ-03
- **era_band**: B3
- **source**: 《蒙古秘史》; Morgan 1986; Ayalon 1971
- **note**: 部落联盟—随从—腾格里—征服

## origin_cases
- **case**: 蒙古帝国及其后汗国（13—14世纪）
- **region**: OZ-03
- **era_band**: B3
- **source**: Morgan 1986; Roux 1984
- **note**: 札撒与地方法/伊斯兰法/藏传佛教的并存

## origin_cases
- **case**: 后金/满洲八旗与蒙古传统（17世纪初）
- **region**: OZ-02
- **era_band**: B4
- **source**: Atwood 2004; 清初史料
- **note**: 旗制—蒙古—满洲传统；不完全同于1206蒙古
- **required_concepts**: term.early.customary-law；term.early.sacred-order；term.early.kingly-sacral-order
- **appears_if**: steppe_pastoralism；clan_confederation；war_leadership；caravan_trade
- **cannot_if**: print_or_public_discussion；individual_legal_subject；industrial_factory
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级/世俗主义；不得把“部落/酋邦/游牧”当统一标签；不得把成吉思汗写成现代“民族英雄/独裁者”；不得把札撒当现代宪法；不得把忽里台当现代议会
- **carrier_roles**: 可汗/首领；那颜/千户百户；部族长老；萨满/祭司；断事官（札鲁忽赤）
- **institution_types**: 忽里台/库里勒台；千户—百户—十户；札撒/汗廷法庭；汗廷/斡耳朵
- **channel_types**: 口头盟誓/忽里台；使者/商路；札撒/诏令；萨满/腾格里仪式
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（腾格里/天、忽里台、札撒、可汗、那颜、盟誓）；现代“专制/民族/国家/部落”只作今语注；禁现代“民族主义/帝国主义”作 emic 名
- **split_if**: 汗位继承之争/忽里台分裂；成吉思汗后裔/诸汗国分立；那颜与汗权冲突
- **fuse_if**: 征服后吸收定居官僚/宗教（如伊利汗国伊斯兰化、元朝汉法、藏传佛教）；联盟—联姻—随从（那可儿）网络整合
- **decline_if**: 联盟解体/失去商路与牧场权威；定居帝国官僚/宗教机构取代或压制草原传统
- **anachronism_guard**: 只在草原牧业、部落联盟/军领与商路条件具备时生成；不得出现现代“国家/民族/意识形态/阶级”；名称与行动落在可汗/那颜/长老/萨满等载体
- **test_samples**（3 项）

## test_samples
- **era_band**: B3
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 1206蒙古：忽里台—腾格里—札撒

## test_samples
- **era_band**: B4
- **region**: OZ-02
- **non_europe**: 是
- **expected**: partial
- **note**: 后金/八旗—蒙古传统（不同但可比较）

## test_samples
- **era_band**: B4
- **region**: OZ-03
- **non_europe**: 是
- **expected**: partial
- **note**: 后蒙古汗国：札撒/佛教/伊斯兰并存
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/阶级/世俗主义。反例：不同汗国对札撒的援引/保存程度不同；腾格里信仰不自动产生成文政治神学；蒙古帝国不是“民族国家”。来源：《蒙古秘史》；Morgan 1986；Ayalon 1971；Roux 1984；Atwood 2004。

## 9. formation.medieval.sufi-bhakti-saint（formation.medieval.sufi-bhakti-saint）

- **id**: formation.medieval.sufi-bhakti-saint

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-04；OZ-05；OZ-06；OZ-08
- **origin_cases**（6 项）

## origin_cases
- **case**: 巴格达苏菲与早期“道”（8—10世纪）
- **region**: OZ-06
- **era_band**: B3
- **source**: Schimmel 1975; Hodgson 1974
- **note**: 苦行—修行—道团雏形

## origin_cases
- **case**: 泰米尔阿尔瓦尔/纳亚纳尔与巴克提（6—9世纪）
- **region**: OZ-04
- **era_band**: B3
- **source**: Flood 1996; Schomer & McLeod 1987
- **note**: 圣者诗—寺庙—地方语

## origin_cases
- **case**: 鲁米/伊本·阿拉比与塔里卡（12—13世纪）
- **region**: OZ-06
- **era_band**: B3
- **source**: Schimmel 1975
- **note**: 诗歌/修行—王权/商路—圣陵

## origin_cases
- **case**: 南亚—信德/旁遮普苏菲与巴克提互动（13—17世纪）
- **region**: OZ-04
- **era_band**: B4
- **source**: Schimmel 1975; Schomer & McLeod 1987
- **note**: 跨宗教虔信/圣陵

## origin_cases
- **case**: 东南亚伊斯兰苏丹国与苏菲塔里卡（15—17世纪）
- **region**: OZ-05
- **era_band**: B4
- **source**: Hodgson 1974; Levtzion & Pouwels 2000
- **note**: 商路—苏丹—苏菲

## origin_cases
- **case**: 西非萨赫勒苏菲与改革/圣战运动（18—19世纪）
- **region**: OZ-08
- **era_band**: B4
- **source**: Levtzion & Pouwels 2000
- **note**: 苏菲—乌里玛—商路—改革
- **required_concepts**: term.early.sacred-order
- **appears_if**: religious_teachers；temple_or_shrine；trade_network；religious_texts_or_custom
- **cannot_if**: representative_institutions；political_parties；industrial_factory
- **forbidden_contexts**: 不得生成自由主义/民族主义/社会主义/现代人权/阶级/世俗主义；不得把苏菲/巴克提读作现代“个人灵性/浪漫主义/民族主义”；不得把苏菲与乌里玛、巴克提与婆罗门写成固定对立
- **carrier_roles**: 圣者/谢赫/上师；塔里卡/虔信团体；寺庙/圣陵/道堂；商人/行会/苏菲诗人
- **institution_types**: 道堂（khanaqah/zawiya）；圣陵（mazar）；寺庙；朝圣/唱诵集会
- **channel_types**: 诗歌/唱诵；朝圣/商路；师徒秘传；圣者传记/奇迹故事
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（苏菲、塔里卡、谢赫、dhikr、巴克提、圣者、寺庙/圣陵）；现代“神秘主义/宗教运动”只作今语注；禁现代“意识形态/民族主义”作 emic 名
- **split_if**: 道团/教派分化、师徒继承之争；与乌里玛/婆罗门/王权的冲突
- **fuse_if**: 苏菲与商路/行会/王权结合；巴克提与地方神祇/寺庙或苏菲传统结合
- **decline_if**: 乌里玛/改革派/现代国家打压圣陵与道团；商路/寺庙经济崩解
- **anachronism_guard**: 只在宗教导师、圣所/寺庙、商路条件具备时生成；不得出现现代“个人/民族/阶级/意识形态”；名称与载体随苏菲/巴克提具体语境变化
- **test_samples**（4 项）

## test_samples
- **era_band**: B3
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 苏菲：苦行—塔里卡—圣陵

## test_samples
- **era_band**: B3
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 巴克提：圣者诗—寺庙—虔信

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 东南亚：苏丹—苏菲—商路

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 萨赫勒：苏菲—乌里玛—改革运动
- **notes**: 不能产生：自由主义/民族主义/社会主义/现代人权/阶级/世俗主义。反例：苏菲内部有正统/异端之争，部分被乌里玛批评；巴克提既反又依赖种姓/寺庙；不能由“虔信”直接推出固定纲领。来源：Schimmel 1975；Hodgson 1974；Flood 1996；Schomer & McLeod 1987；Levtzion & Pouwels 2000。

## 10. formation.early-modern.print-reformation（formation.early-modern.print-reformation）

- **id**: formation.early-modern.print-reformation

## scope
- **allowed_era_bands**: B4
- **allowed_regions**: OZ-07；OZ-01；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 1517路德《九十五条论纲》—1520s德语印刷册子—萨克森选帝侯保护
- **region**: OZ-07
- **era_band**: B4
- **source**: Luther 1517/1520; Pettegree 2015; Edwards 1994
- **note**: 印刷—作者—保护人网络；不是印刷单独产生

## origin_cases
- **case**: 加尔文/日内瓦、茨温利/苏黎世与宗教改革; 天主教反宗教改革与特伦托会议（1545—1563）
- **region**: OZ-07
- **era_band**: B4
- **source**: Calvin 1536; MacCulloch 2003; Cameron 1991
- **note**: 同一印刷被各派/天主教/君主使用

## origin_cases
- **case**: 晚明商业出版—书坊—科举时文—士人清议
- **region**: OZ-01
- **era_band**: B4
- **source**: Chow 2004; Brokaw & Chow 2005; Brook 1998
- **note**: 印刷扩张未产生新教式教派/宗教改革

## origin_cases
- **case**: 奥斯曼1727年穆特费里卡印刷所与宗教/国家限制
- **region**: OZ-06
- **era_band**: B4
- **source**: Shaw & Shaw 1977; 相关研究
- **note**: 印刷受国家/宗教限制，未产生教派改革
- **appears_if**: printing_press；urbanization；religious_texts_or_custom；religious_scholars；prince_or_city_protection；church_crisis
- **forbidden_contexts**: 不得把印刷当作宗教改革的充分原因；同一印刷被天主教、君主、各教派使用（Eisenstein 1979; Pettegree 2015）；不得生成现代“世俗化/个人主义/民族主义/自由主义/意识形态”；不得把晚明商业印刷/奥斯曼印刷所直接命名为“宗教改革”；不得把现代宗派标签倒投到前现代
- **carrier_roles**: 神学家/传教士；印刷商/书商；诸侯/城市议会；大学教师；宗教改革宗派
- **institution_types**: 印刷所；大学；教会/宗派会议；城市议会/宫廷
- **channel_types**: 印刷册子/方言圣经；讲道/教理问答；大学讲学；书信/网络
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语命名（福音、因信称义、唯独圣经、教皇/教廷、赎罪券、圣礼、教会改革）；现代“宗教改革/新教/天主教”可作今语注，但须注明是后世范畴；禁现代“意识形态/世俗化/个人主义”作 emic 名
- **split_if**: 路德/加尔文/茨温利/再洗礼派等神学与组织分裂；诸侯/城市议会与皇帝/教廷冲突
- **fuse_if**: 路德宗与诸侯/城市联盟；加尔文派与日内瓦/尼德兰/苏格兰；与人文主义/印刷网络结合
- **decline_if**: 天主教反宗教改革/诸侯镇压/审查；宗教战争与和约
- **anachronism_guard**: 只在印刷、城镇化、宗教文本/学者、保护人与教会危机同时具备时生成；缺一时不得生成“宗教改革/新教”；名称不得超出当时神学论辩（福音/称义/圣礼/教皇权威）
- **test_samples**（3 项）

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 德意志/瑞士/日内瓦宗教改革

## test_samples
- **era_band**: B4
- **region**: OZ-01
- **non_europe**: 是
- **expected**: blocked
- **note**: 晚明商业印刷—书坊—士人：无教会危机/诸侯保护/救赎论争，不生成宗教改革（反例）

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: blocked
- **note**: 奥斯曼印刷所受国家/宗教限制，无教派改革（反例）
- **notes**: 不能产生：世俗化/个人主义/民族主义/自由主义/现代意识形态；也不自动产生“宽容/民主”。反例：印刷没有自动产生新教；同一印刷被反宗教改革、君主、各教派使用（Eisenstein 1979; Pettegree 2015; Edwards 1994）。来源：Luther 1517/1520；Calvin 1536；Eisenstein 1979；Pettegree 2015；Edwards 1994；MacCulloch 2003；Cameron 1991；Chow 2004；Brook 1998。

## 11. formation.early-modern.merchant-civic-republic（formation.early-modern.merchant-civic-republic）

- **id**: formation.early-modern.merchant-civic-republic

## scope
- **allowed_era_bands**: B3；B4；B5
- **allowed_regions**: OZ-07；OZ-06；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 意大利城市共和国与行会/商人法/commenda（12—15世纪）
- **region**: OZ-07
- **era_band**: B3
- **source**: Berman 1983; Greif 2006; Pocock 1975
- **note**: 城市自治—商人资本—契约—共和论说

## origin_cases
- **case**: 荷兰/安特卫普等商业城市与信贷/行会（16—17世纪）
- **region**: OZ-07
- **era_band**: B4
- **source**: Braudel 1979; Greif 2006
- **note**: 商业城市—信用—国家/城市政治

## origin_cases
- **case**: 奥斯曼/马穆鲁克城市行会与商人（15—17世纪）
- **region**: OZ-06
- **era_band**: B4
- **source**: Findley 2010; 奥斯曼行会研究
- **note**: 行会/商人受国家与宗教规范，无公民共和

## origin_cases
- **case**: 东南亚港口城市（马六甲等）与商人网络（15—17世纪）
- **region**: OZ-05
- **era_band**: B4
- **source**: Levtzion & Pouwels 2000; 东南亚港口研究
- **note**: 港市—商人—苏丹/王廷，非公民共和
- **required_concepts**: term.early.customary-law
- **appears_if**: long_distance_trade；merchant_capital；guild_organization；credit_instruments；urban_autonomy
- **forbidden_contexts**: 不得生成现代“资本主义/自由主义/重商主义/资本家阶级”；不得把行会/商人法读作现代“工会/公司法/自由市场”；不得把奥斯曼/东南亚城市行会商人直接命名为“公民共和国/资产阶级”
- **carrier_roles**: 商人/行会；公证人；市镇官员/城市议会；银行/信用网络
- **institution_types**: 行会；商人法庭/市镇法庭；银行/信用网络；城市共和国/议事会
- **channel_types**: 契约/信用文书；城市条例/海商法；集市/商路；城市议事
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以当时话语命名（行会、商人法、commenda、信用、城市自治、公民/共和、特许状）；现代“资本/资本主义/资产阶级”只作今语注；禁现代“自由主义/重商主义”作 emic 名
- **split_if**: 行会/商人贵族/平民派系冲突；共和与僭主/公国冲突
- **fuse_if**: 商人法/credit 与国家商法/重商政策结合；共和传统与人文主义/罗马法/清教/议会结合
- **decline_if**: 国家商法/殖民公司/王权吸收城市自治；商路转移/战争/财政危机导致行会/城市衰落
- **anachronism_guard**: 只在长程贸易、商人资本、行会、信用工具与城市自治条件具备时生成；不得出现“资本主义/资产阶级/自由主义”；奥斯曼/东南亚样本应只生成“行会—商人—苏丹/王廷”形态而非公民共和
- **test_samples**（4 项）

## test_samples
- **era_band**: B3
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 意大利城市共和国/行会/商人法

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 荷兰/安特卫普商业城市

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: blocked
- **note**: 奥斯曼/马穆鲁克城市：行会—商人—国家，无公民共和/自治（反例）

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: blocked
- **note**: 东南亚港口城市：商人—苏丹/王廷，无公民共和（反例）
- **notes**: 不能产生：资本主义/自由主义/重商主义固定家族/资产阶级/工会；也不自动产生“公民共和”。反例：奥斯曼与东南亚的商人/行会未生成公民共和；行会既保护也排斥；商人法与国家法竞争。来源：Berman 1983；Greif 2006；Braudel 1979；Pocock 1975；Findley 2010。

## 12. formation.early-modern.natural-law-rights（formation.early-modern.natural-law-rights）

- **id**: formation.early-modern.natural-law-rights

## scope
- **allowed_era_bands**: B4；B5
- **allowed_regions**: OZ-07；OZ-06；OZ-01；OZ-02；OZ-04
- **origin_cases**（5 项）

## origin_cases
- **case**: 格劳秀斯《战争与和平法》（1625）—洛克《政府论》（1689）—自然法/社会契约
- **region**: OZ-07
- **era_band**: B4
- **source**: Grotius 1625; Locke 1689; Haakonssen 1996; Skinner 1978
- **note**: 自然法—权利—契约论说；非直线民主

## origin_cases
- **case**: 美国革命/法国革命的权利宣言（1776/1789）
- **region**: OZ-07
- **era_band**: B5
- **source**: 《独立宣言》; 《人权与公民权宣言》; Pocock 1975
- **note**: 自然权利话语的政治动员

## origin_cases
- **case**: 晚清“民权/公法/万国公法”译介（1864—1898）
- **region**: OZ-01
- **era_band**: B5
- **source**: 丁韪良译《万国公法》（1864）; 梁启超等; 参见 ideas-context-v81
- **note**: 自然法/国际法译入，与民本/公羊/礼法语汇碰撞

## origin_cases
- **case**: 明治自由民权运动（1874—1880s）
- **region**: OZ-02
- **era_band**: B5
- **source**: Jansen 2000; 板垣退助等; 明治报刊
- **note**: 自由/民权/议会请愿；借译与本土化

## origin_cases
- **case**: 奥斯曼坦齐马特/青年奥斯曼人（1839—1878）
- **region**: OZ-06
- **era_band**: B5
- **source**: Mardin 1962; Findley 2010; Deringil 1998
- **note**: shūrā/正义/祖国/自由语汇；伊斯兰—欧洲思想混合
- **required_concepts**: term.modern.human-rights；term.modern.liberalism
- **appears_if**: natural_law_texts；universities；printing_press；representative_institutions；commercial_cities_literate_network
- **forbidden_contexts**: 不得在 B0–B4 以“自由主义/现代人权/民主”作 emic 名（其首见约1812/1776/雅典但现代代议民主另当别论；须具体条件与借用链）；不得跳过翻译/误读/本土化；不得把“自然法/社会契约”当经验事实或自动产生民主；不得用“前自由主义/前民族主义”式预告；不得把自然权利仅归于某一文明“天赋”
- **carrier_roles**: 法学家/哲学家；出版商/报刊；议会/代表；城市识字公众/沙龙；译介者/改革官员
- **institution_types**: 大学；报刊/印刷所；议会/代表机构；沙龙/学会；法院
- **channel_types**: 自然法/政治文本；报刊/小册子；议会辩论/请愿；翻译与译介
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（自然法、万民法、公法、自然权利、民权、自由/liberté、hürriyet、代表、议会、宪政）；现代“自由主义/现代人权”作今语注；借用须写翻译链与本地改译
- **split_if**: 自然法/契约论内部分歧（霍布斯—洛克—卢梭—保守派）；议会/君主/教会/改革派冲突；改良与革命分途
- **fuse_if**: 与本地传统结合（民本/公羊/礼法、shūrā/正义、明治国学/汉学）；与国际法/万国公法/殖民—反殖民论说结合
- **decline_if**: 王权/教会/军人镇压、议会失败、 censorship；外债/战争/殖民压力与保守派反扑
- **anachronism_guard**: 须同时满足自然法文本、大学/印刷、代表/参与制度、商业城市与识字网络等条件；借用须有网络边+翻译链+载体时方可放宽（见 canGenerateCurrent borrow）；不得把现代“自由主义/人权/民主”标签直接倒投前现代
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英美法革命时代：自然法—权利—契约—代议

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 奥斯曼坦齐马特/青年奥斯曼人（借用+本土化）

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 晚清民权/公法/万国公法译介

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 明治自由民权运动
- **notes**: 不能产生：自由主义/现代人权/民主的自动生成；也不能在没有翻译/借用链时把自然法话语当作本地传统。反例：奥斯曼的“shūrā/正义”与晚清“民本/公羊”被重新解释，既非纯移植也非原教旨；自然法不等于民主/自由主义。来源：Grotius 1625；Locke 1689；Haakonssen 1996；Skinner 1978；Pocock 1975；丁韪良《万国公法》；Mardin 1962；Findley 2010；Jansen 2000。

## 13. formation.modern.industrial-labour-movement（formation.modern.industrial-labour-movement）

- **id**: formation.modern.industrial-labour-movement

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-06；OZ-02；OZ-01
- **origin_cases**（5 项）

## origin_cases
- **case**: 英国工业化—工厂—宪章运动（1838）/工会/欧文主义
- **region**: OZ-07
- **era_band**: B5
- **source**: Thompson 1963; Engels 1845; Hobsbawm 1962; 《人民宪章》1838
- **note**: 工资劳动—报刊—工会—宪章；非自动社会主义

## origin_cases
- **case**: 德意志工业化与社民党/工会（1870s—1890s）
- **region**: OZ-07
- **era_band**: B5
- **source**: Hobsbawm 1962; 德国工运史
- **note**: 国家主导工业化—工会/政党—反社会党人法

## origin_cases
- **case**: 俄国1861解放农奴—国家主导工业化—革命/社会主义（19世纪末—20世纪初）
- **region**: OZ-07
- **era_band**: B5
- **source**: Skocpol 1979; Hobsbawm 1962
- **note**: 不同路径；非英国模式

## origin_cases
- **case**: 奥斯曼工业化/新学校/报刊与青年土耳其（19世纪末—1908）
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; Mardin 1962; Shaw & Shaw 1977
- **note**: 工业化有限；思潮以官僚/军官/报刊为主

## origin_cases
- **case**: 明治日本的国家主导工业化与劳工/社会主义（1880s—1900s）
- **region**: OZ-02
- **era_band**: B5
- **source**: Jansen 2000
- **note**: 国家主导工业化；工会/社会主义受压制
- **required_concepts**: term.modern.socialism
- **appears_if**: industrial_factory；railways；wage_labor；urbanization；mass_newspapers
- **forbidden_contexts**: 不得把工业化直接生成“民主/社会主义/工人阶级意识形态”；不得把“工人阶级”当作同质整体；不得生成固定“社会主义家族”；不得把前工业社会的“民变/起义”直接称为“工人运动/社会主义”
- **carrier_roles**: 工厂工人/手工业者；工会/工人社团；报刊/出版者；政党/知识分子（后期）；工厂主/工厂视察员
- **institution_types**: 工厂；工会/互助会；报刊；政党/工人俱乐部；学校/技校
- **channel_types**: 罢工/示威/请愿；报刊/小册子；工会组织；工厂规章/议会调查
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（工会、互助会、宪章、普选、工厂法、工资、工时、社会主义/ socialisme/Sozialismus）；现代“工人阶级/意识形态”作今语注；禁把“社会主义”当作固定家族或无来源自动标签
- **split_if**: 改良/革命/工团/社会主义派别；工会—政党冲突；民族/帝国主义/战争分裂工人运动
- **fuse_if**: 与自由主义/民族主义/宗教/改良派结合；与工厂制度/议会调查/报刊结合
- **decline_if**: 镇压/工会非法/政党被禁；工业化受限或工人阶级分散
- **anachronism_guard**: 只在工厂、铁路、工资劳动、城市化与大众报刊条件具备时生成；前工业社会不得生成“工人阶级/社会主义”；德/俄/英/日/奥斯曼路径差异须由具体政治条件决定，不能写成单线
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英国/德国/俄国：工业化—工会/宪章/社会主义多路径

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 奥斯曼：工业化有限，报刊/军官—青年土耳其；劳工运动弱

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: partial
- **note**: 明治日本：国家主导工业化，工会/社会主义受压制

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: partial
- **note**: 晚清：工厂/铁路/新学有限，劳工与“社会主义”译介刚起
- **notes**: 不能产生：民主/社会主义的自动结果；也不同一于“工业化→工人社会主义”。反例：同一工业化在英国/德国/俄国/日本/奥斯曼产生不同联盟与思潮；生活水平、工人实际收益与自主性有争议，不能写成“进步”单线。来源：Thompson 1963；Engels 1845；Hobsbawm 1962；《人民宪章》1838；Skocpol 1979；Findley 2010；Jansen 2000。

## 14. formation.modern.nation-print-school-army（formation.modern.nation-print-school-army）

- **id**: formation.modern.nation-print-school-army

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-06；OZ-01；OZ-02；OZ-04
- **origin_cases**（5 项）

## origin_cases
- **case**: 德意志统一（1871）/意大利统一—国家教育/铁路/常备军/报刊
- **region**: OZ-07
- **era_band**: B5
- **source**: Gellner 1983; Hobsbawm 1990; Jansen 2000
- **note**: 国家主导统一/王朝战争；非英国道路

## origin_cases
- **case**: 明治日本的国民教育/征兵/铁路/报刊与国体论
- **region**: OZ-02
- **era_band**: B5
- **source**: Jansen 2000; Gellner 1983
- **note**: 国家主导；“国民”与“国体”语汇

## origin_cases
- **case**: 晚清/民国初民族主义（梁启超、排满、民族国家）
- **region**: OZ-01
- **era_band**: B5
- **source**: Fairbank & Liu 1980; Goldman & Lee 2002; Chatterjee 1993
- **note**: 经日译“民族”与反殖民/排满语汇

## origin_cases
- **case**: 印度民族主义与国大党/反殖民（1885—）
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Chatterjee 1993
- **note**: 殖民国家教育/铁路/报刊与反殖民精英

## origin_cases
- **case**: 奥斯曼/青年土耳其的奥斯曼主义—土耳其主义—泛伊斯兰
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; Deringil 1998; Mardin 1962
- **note**: 多民族帝国中的竞争性认同
- **required_concepts**: term.modern.nationalism
- **appears_if**: mass_newspapers；public_education；railways；mass_conscription；standard_language
- **forbidden_contexts**: 不得把前现代“族类/乡土/王国/天下/教团/臣民”直接叫“民族主义”；不得把“民族”当作自古本质；不得把现代“民族国家”倒投古代；不得生成“民族主义”自动民主/自由；不得生成“前民族主义”预告
- **carrier_roles**: 国家官僚/军官；知识分子/报刊；教师/学校；国族精英/反殖民精英；出版者/作家
- **institution_types**: 国民学校/大学；常备军；铁路/电报；报刊；博物馆/国族纪念
- **channel_types**: 国民教育/教科书；征兵/退伍军人协会；报刊/小册子；铁路/邮政/电报；普查/地图
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（国民/民族/国家/国体/同胞/祖国/主权/独立/文明开化）；现代“民族主义/民族国家”作今语注；借用须写翻译链（如late-Qing “民族”经日译）
- **split_if**: 国族—族群—宗教—阶级的竞争性认同（如奥斯曼主义/土耳其主义/泛伊斯兰）；殖民地/帝国多族群分裂；反殖内部派别
- **fuse_if**: 与国家教育/征兵/铁路/报刊/国体结合；与反殖民/民族独立/宪政运动结合
- **decline_if**: 国家崩解/帝国解体/战争失败；国际主义/社会主义/地方认同反扑；殖民镇压
- **anachronism_guard**: 只在群众报刊、国民教育、铁路、征兵/标准语等条件具备时生成；前现代“族类/乡土/天下/教团/臣民”不得生成“民族主义”；借用须有翻译链与载体
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 德意志/意大利统一与国民教育

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 明治日本：国民教育—征兵—报刊

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 晚清/民初民族主义

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度反殖民民族主义

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 奥斯曼：多民族帝国；竞争性认同
- **notes**: 不能产生：前现代“民族主义”；也不能认为民族主义必产生民主/自由。反例：工业化不自动产生民族主义或民主；德/日/奥斯曼/印度/晚清路径不同；民族主义可与宗教/君主/帝国/反殖民结合。来源：Gellner 1983；Hobsbawm 1990；Jansen 2000；Fairbank & Liu 1980；Goldman & Lee 2002；Chatterjee 1993；Sarkar 1983；Findley 2010。

## 15. formation.modern.anti-slavery-emancipation（formation.modern.anti-slavery-emancipation）

- **id**: formation.modern.anti-slavery-emancipation

## scope
- **allowed_era_bands**: B4；B5
- **allowed_regions**: OZ-07；OZ-09；OZ-11；OZ-08；OZ-06
- **origin_cases**（5 项）

## origin_cases
- **case**: 英国废奴会（1787）—1807废奴隶贸易—1833废奴法案
- **region**: OZ-07
- **era_band**: B4
- **source**: Davis 1975; Davis 2006; 英国议会文件
- **note**: 宗教慈善/启蒙/报刊/议会请愿；宗教与利益动机并存

## origin_cases
- **case**: 北美废奴运动与海地革命（1791—1804）
- **region**: OZ-09
- **era_band**: B4
- **source**: Davis 1975; Davis 2006
- **note**: 殖民奴隶制—革命—废奴

## origin_cases
- **case**: 美国废奴/内战/第十三修正案（1863—1865）
- **region**: OZ-09
- **era_band**: B5
- **source**: Davis 2006; 美国文献
- **note**: 废奴与联邦/战争/州权交织

## origin_cases
- **case**: 巴西废奴（1888）与古巴废奴（1886）
- **region**: OZ-11
- **era_band**: B5
- **source**: Davis 2006; 拉美废奴史
- **note**:  plantation—国家—废奴运动

## origin_cases
- **case**: 东非/西非沿海奴隶制与废奴/殖民干预（19世纪末）
- **region**: OZ-08
- **era_band**: B5
- **source**: Davis 2006; 非洲奴隶制研究
- **note**: 殖民废奴与强制/劳工管制并存；为有限/矛盾案例
- **required_concepts**: term.modern.human-rights
- **appears_if**: plantation_slavery；abolition_movement；religious_philanthropy；print_publicity
- **forbidden_contexts**: 不得把废奴写成人道主义的自动进步或单一道德胜利；不得把废奴主义当作无宗教/无利益动机；不得忽略被奴役者自身的反抗/逃亡/起义；不得把“奴隶制”当作单一统一制度；须具体地区与当时称呼（债奴/战俘/家内奴/种植园奴工等）
- **carrier_roles**: 废奴社团/宗教慈善者；报刊/出版者；议员/议会；被奴役者/逃亡者/起义者；殖民官员/军官
- **institution_types**: 废奴社团；报刊/小册子；议会/请愿；教会/慈善网络；殖民地种植园/法庭
- **channel_types**: 请愿/集会；报刊/小册子/证词；议会法案/司法判决；逃亡/起义/抵抗
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（废奴/解放/自由人/人道/基督慈善/奴隶贸易/奴役/人身占有）；现代“人权/废奴主义”作今语注；须区分废奴主义、被奴役者起义与殖民废奴
- **split_if**: 渐进废奴/立即废奴/补偿奴隶主/不补偿；废奴与种族主义/殖民并存；废奴运动与女权/工人/民族运动分合
- **fuse_if**: 宗教复兴/启蒙人道/报刊/议会/战争结合；被奴役者抵抗与废奴政治结合
- **decline_if**: 种植园利益/殖民秩序/种族主义反扑；废奴后强制劳工/种族隔离延续
- **anachronism_guard**: 只在 plantation_slavery、abolition_movement、religious_philanthropy、print_publicity 等条件具备时生成；不得生成现代“人权/进步”自动叙事；被奴役者的声音须以证词/起义/逃亡等证据呈现
- **test_samples**（5 项）

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英国1787废奴会/1807/1833

## test_samples
- **era_band**: B4
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 北美早期废奴/海地革命

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 美国废奴/内战/修正案

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 巴西/古巴废奴

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 东非/西非：殖民废奴与强制劳工/殖民统治交织（矛盾案例）
- **notes**: 不能产生：人道/进步的自动叙事；也不能把废奴写成无宗教/无利益动机。反例：废奴后强制劳工/种族主义/殖民主义延续；同一废奴话语被帝国/殖民者/被奴役者分别援引。来源：Davis 1975；Davis 2006；英国议会文件；美国/拉美废奴文献。

## 16. formation.modern.womens-education-participation（formation.modern.womens-education-participation）

- **id**: formation.modern.womens-education-participation

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-01；OZ-02；OZ-04；OZ-06
- **origin_cases**（5 项）

## origin_cases
- **case**: 沃斯通克拉夫特《女权辩护》（1792）/19世纪英美妇女参权与女子教育
- **region**: OZ-07
- **era_band**: B5
- **source**: Offen 2000; Wollstonecraft 1792; 塞内卡福尔斯1848
- **note**: 启蒙/福音/废奴—妇女运动；非自动

## origin_cases
- **case**: 晚清女学/不缠足/女权初议（1890s—1900s）
- **region**: OZ-01
- **era_band**: B5
- **source**: Goldman & Lee 2002; 晚清报刊; 梁启超等
- **note**: 与民族/民权/新学交织

## origin_cases
- **case**: 明治日本女子教育与“良妻贤母”/女权论
- **region**: OZ-02
- **era_band**: B5
- **source**: Jansen 2000; 明治女子教育文献
- **note**: 国家教育—贤母—有限权利

## origin_cases
- **case**: 印度社会改革/妇女教育/反殉夫与民族运动
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Chatterjee 1993
- **note**: 殖民—社会改革—民族主义

## origin_cases
- **case**: 奥斯曼女子教育/改革与妇女刊物（19世纪—1908）
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; Mardin 1962
- **note**: 坦齐马特/女子学校/报刊—有限公共参与
- **required_concepts**: term.modern.human-rights
- **appears_if**: womens_education；women_networks；urbanization；mass_newspapers；wage_labor
- **forbidden_contexts**: 不得把女权主义/女性权利倒投古代；不得生成“母权/女神”即现代女权；不得把“女性”当同质整体；须分阶级/种族/宗教/地域；不得把妇女教育/参权写成自动进步；不得忽略反女权/保守派
- **carrier_roles**: 妇女组织/妇女报刊；女教师/女学生；改革派知识分子；报刊/出版；国家/教会/慈善
- **institution_types**: 女子学校/大学；妇女社团；报刊/出版；慈善/教会组织；议会/请愿
- **channel_types**: 教育/学校；妇女报刊/小册子；请愿/集会；网络/书信；慈善/传教
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（女学、女权、男女平等、良妻贤母、女子参权、Women’s Suffrage、“新女性”等）；现代“女权主义”作今语注；须注明译介/本土语汇
- **split_if**: 女权与民族/阶级/宗教/保守派妇女的竞争；参权/教育权/劳动权优先次序
- **fuse_if**: 与废奴/禁酒/民族/社会主义/共和运动结合；与国家教育/工业就业/战争动员结合
- **decline_if**: 保守/宗教/国家压制女学与参权；战争/危机后回潮
- **anachronism_guard**: 只在女子教育、妇女网络、城市化、大众报刊、工资劳动等条件具备时生成；不得生成“古代女权”；不得把现代“女权主义”直接命名前现代妇女实践（如女主/女官/女神崇拜）
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英国/美国/法国：女子教育—参权—女权

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 晚清女学/女权初议

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 明治女子教育与良妻贤母论

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度社会改革—妇女教育—民族运动

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 奥斯曼女子教育/妇女刊物
- **notes**: 不能产生：古代“女权主义/女性权利”；也不能认为女权必与某一政治阵营绑定。反例：明治女子教育以“良妻贤母”为主，与参权论不同；印度/奥斯曼/晚清女权与民族/反殖民/宗教改革交织；女权运动内部有阶级/种族排斥。来源：Offen 2000；Wollstonecraft 1792；Goldman & Lee 2002；Jansen 2000；Sarkar 1983；Chatterjee 1993；Findley 2010。

## 17. formation.modern.revolutionary-citizenship（formation.modern.revolutionary-citizenship）

- **id**: formation.modern.revolutionary-citizenship

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-01；OZ-06；OZ-02；OZ-09
- **origin_cases**（5 项）

## origin_cases
- **case**: 法国大革命（1789）—国民议会—公民权—恐怖/拿破仑
- **region**: OZ-07
- **era_band**: B5
- **source**: Hobsbawm 1962; 《人权与公民权宣言》1789; Furet 等
- **note**: 财政/战败/面包价格—三级会议—革命

## origin_cases
- **case**: 海地革命（1791—1804）—奴隶起义—独立
- **region**: OZ-09
- **era_band**: B5
- **source**: Davis 2006; 海地革命研究
- **note**: 被奴役者起义—废奴—独立

## origin_cases
- **case**: 俄国1905/1917—战败/饥荒/动员—革命
- **region**: OZ-07
- **era_band**: B5
- **source**: Skocpol 1979
- **note**: 国家—国际战争—革命

## origin_cases
- **case**: 辛亥/1911—晚清财政/民族/新军—共和
- **region**: OZ-01
- **era_band**: B5
- **source**: Fairbank & Liu 1980; Goldman & Lee 2002
- **note**: 排满/民族/新军/立宪

## origin_cases
- **case**: 青年土耳其革命（1908）—恢复1876宪法
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; Mardin 1962
- **note**: 军官/新官僚/报刊—宪政
- **required_concepts**: term.modern.liberalism；term.modern.democracy
- **appears_if**: fiscal_crisis；military_defeat；food_crisis；print_or_public_discussion
- **forbidden_contexts**: 不得把革命读作现代民主/自由的自动结果；不得浪漫化革命暴力；不得把前现代“改朝换代/民变/兵变”直接称为“革命”（ C 类“革命”须语境化）；不得生成“人民主权/公民”自动平等；须具体条件与排他性
- **carrier_roles**: 城市民众/妇女/学生；军官/新军；律师/记者/知识分子；被排除者/被奴役者；议会/俱乐部
- **institution_types**: 议会/三级会议/制宪会议；俱乐部/公共集会；报刊；军队/新军；市政/国民教育
- **channel_types**: 起义/暴动/罢工；议会/制宪；报刊/小册子；请愿/俱乐部；战争/动员
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（国民、公民、自由/平等、议会、制宪、共和、祖国/patrie、主权）；现代“革命/民主/人权”作今语注；“革命”一词须注明是否作为当时自称（如法国“révolution”/“汤武革命”）
- **split_if**: 改良/共和/君主立宪/激进派/无套裤汉等派系；革命内部恐怖/温和之争
- **fuse_if**: 与民族/宗教/反殖民/废奴/社会主义结合；与军队/新军/议会/报刊结合
- **decline_if**: 反革命/外敌入侵/内战；革命后专制/恐怖/热月/复辟
- **anachronism_guard**: 只在财政危机、战败、粮食危机、印刷/公共讨论等条件具备时生成；不得把前现代王朝更替/民变直接命名为“革命/民主/人权”；须区分革命、起义与政变
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 法国1789/俄国1917

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 海地1791—1804

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 辛亥/1911

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 青年土耳其1908
- **notes**: 不能产生：民主/自由的自动结果；也不能把前现代改朝换代/民变/兵变叫“革命”。反例：法国革命产生恐怖/复辟、海地是奴隶起义/被奴役者解放、俄国革命不是自由民主、1908年青年土耳其不是民主巩固；革命有群众暴力与压迫，不可浪漫化。来源：Hobsbawm 1962；Skocpol 1979；Davis 2006；《人权与公民权宣言》1789；Fairbank & Liu 1980；Findley 2010。

## 18. formation.chiefdoms.ritual-redistribution（formation.chiefdoms.ritual-redistribution）

- **id**: formation.chiefdoms.ritual-redistribution

## scope
- **allowed_era_bands**: B1；B2；B3；B4
- **allowed_regions**: OZ-01；OZ-04；OZ-08；OZ-13；OZ-09；OZ-12；OZ-10；OZ-11
- **origin_cases**（4 项）

## origin_cases
- **case**: 良渚—龙山：玉器—祭坛—祖灵—稻作/水利协作
- **region**: OZ-01
- **era_band**: B1
- **source**: Liu & Chen 2012; Rawson 1995; 浙江省文物考古研究所
- **note**: 无文字自证；等级—仪式—手工业，国家/王权争议

## origin_cases
- **case**: 哈拉帕：城市—印章—大浴场—度量衡—贸易
- **region**: OZ-04
- **era_band**: B1
- **source**: Kenoyer 1998; Possehl 2002; Parpola 1994
- **note**: 无明确王权/文字未破译；是否“国家”有争议

## origin_cases
- **case**: 夏威夷：aliʻi—kapu—ahupuaʻa—heiau（约15—18世纪）
- **region**: OZ-13
- **era_band**: B4
- **source**: Kirch 2010; Kameʻeleihiwa 1992; Sahlins 1985
- **note**: 1600年时点未有统一王国；酋长—祭司—土地—平民

## origin_cases
- **case**: 汤加：神圣酋长（Tuʻi Tonga）—仪式—再分配
- **region**: OZ-13
- **era_band**: B3
- **source**: Kirch 1984/2010; Sahlins 1958
- **note**: 波利尼西亚等级酋邦比较；非“国家”
- **required_concepts**: term.early.sacred-order；term.early.ancestor-rites；term.early.reciprocity
- **appears_if**: ritual_specialists；chiefly_redistribution；monumental_or_ritual_sites；lineage_order
- **cannot_if**: print_or_public_discussion；individual_legal_subject；representative_institutions
- **forbidden_contexts**: 不得把酋邦/祭祀中心写成“国家/专制/帝国/文明等级/原始社会/原始民主”的进化阶段；不得把玉器/石构/神庙直接当作“王权/国家”的证明（哈拉帕无明确王权；良渚/龙山有争议）；不得生成自由主义/民族主义/社会主义/现代人权/阶级/政党/公共舆论；不得把“酋邦（chiefdom）”当人群自称或固定阶段；若用须注明是分析词且有争议
- **carrier_roles**: lineage_elders；ritual_specialists；chiefly_rank；craft_specialists；farmers_or_fishers
- **institution_types**: 祭坛/神庙/石构；礼仪中心/聚落中心；玉器/手工业作坊；仓储/再分配；土地/渔农分配
- **channel_types**: 仪式/祭典；口传谱系；礼物/贡赋/宴飨；玉器/祭器
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时/当地话语命名（玉琮/祭坛/祖灵/稻作；aliʻi/kapu/ahupuaʻa/heiau；印章/大浴场/度量衡；Tuʻi Tonga）；无文字者只能由考古—口传转写，须注明是后设/转写；禁“原始/野蛮/部落/帝国/文明等级”等标签
- **split_if**: 祭司/巫觋与酋长/长老争权；不同聚落/领地/岛屿的竞争、分裂或合并
- **fuse_if**: 与王权/神庙—贡赋结合（如良渚—龙山、夏威夷 aliʻi）；与手工业/海贸或祭祀网络结合
- **decline_if**: 仪式中心衰落或被征服/殖民；再分配网络崩溃；生态/贸易/政治变动导致聚落去中心化（如哈拉帕去城市化）
- **anachronism_guard**: 只在仪式专家、再分配/贡赋、纪念性/祭祀场所与亲属—等级条件具备时生成；不得用“国家/文明/酋邦/部落/原始”等词作时代定论；夏威夷 aliʻi 与良渚/哈拉帕不能互套；无文字社会不得编造文献；不得生成现代政治范畴
- **test_samples**（4 项）

## test_samples
- **era_band**: B1
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 良渚—龙山：玉器/祭坛/祖灵/等级墓葬（无文字）

## test_samples
- **era_band**: B1
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 哈拉帕：城市—浴场—度量衡—印章；无明确王权（争议）

## test_samples
- **era_band**: B4
- **region**: OZ-13
- **non_europe**: 是
- **expected**: positive
- **note**: 夏威夷：aliʻi—kapu—ahupuaʻa—heiau（1600年时点）

## test_samples
- **era_band**: B3
- **region**: OZ-13
- **non_europe**: 是
- **expected**: partial
- **note**: 汤加：神圣酋长—仪式—再分配（比较样本）
- **notes**: 不能产生：国家/帝国/现代自由主义/民族主义/社会主义/现代人权/阶级/政党。反例：有祭坛/玉器/神庙≠国家或王权专制；良渚—龙山/哈拉帕/夏威夷/汤加的政治形式不同，不能互套；哈拉帕无明确王权、文字未破译；“酋邦”本身是争议分析词。来源：Liu & Chen 2012；Rawson 1995；Kenoyer 1998；Possehl 2002；Kirch 2010；Kameʻeleihiwa 1992；Sahlins 1958。

## 19. formation.imperial.conquest-tribute-empire（formation.imperial.conquest-tribute-empire）

- **id**: formation.imperial.conquest-tribute-empire

## scope
- **allowed_era_bands**: B2；B3；B4；B5
- **allowed_regions**: OZ-06；OZ-03；OZ-01；OZ-10；OZ-11；OZ-04；OZ-07；OZ-05
- **origin_cases**（5 项）

## origin_cases
- **case**: 阿契美尼德：大王—行省—驿道—贡赋（前6—前4世纪）
- **region**: OZ-06
- **era_band**: B2
- **source**: Briant 2002; Wiesehöfer 1996; 贝希斯敦铭文
- **note**: 征服+行省/总督+贡赋+驿道+地方神庙/显贵

## origin_cases
- **case**: 蒙古帝国：千户—忽里台—站赤—贡赋（13世纪）
- **region**: OZ-03
- **era_band**: B3
- **source**: Morgan 1986; Allsen 2001; 《蒙古秘史》
- **note**: 征服+部族—千户+站赤+多文明中介

## origin_cases
- **case**: 阿兹特克：三方同盟—贡赋城邦—祭仪（15世纪）
- **region**: OZ-10
- **era_band**: B4
- **source**: Townsend 1992; León-Portilla 1963
- **note**: 征服/贡赋/祭仪；非“帝国官僚制”单一

## origin_cases
- **case**: 印加：征服—米塔—再分配—驿道（15—16世纪）
- **region**: OZ-11
- **era_band**: B4
- **source**: D’Altroy 2002; Murra 1980
- **note**: 征服+再分配/劳役+道路；无文字（结绳）

## origin_cases
- **case**: 莫卧儿：征服—曼萨布达尔/扎吉尔—贡赋（16—17世纪）
- **region**: OZ-04
- **era_band**: B4
- **source**: Richards 1993; Habib 1982
- **note**: 征服+军事/包税+地方中介
- **required_concepts**: term.early.kingly-sacral-order；term.early.customary-law
- **appears_if**: military_conquest；tribute_redistribution；administrative_elite；road_or_courier；local_intermediaries
- **forbidden_contexts**: 不得把征服帝国统一写成“东方专制/封建/帝国/民族/文明冲突/帝国主义”；不得把行省/驿道/贡赋读作现代“联邦/基础设施/全球化/现代国家”；不得生成现代“民族主义/自由主义/世俗主义/法西斯”等固定家族；不得把被征服者/地方精英写成完全被动；不得把征服写成“文明使命”
- **carrier_roles**: imperial_court；governors_or_satraps；scribes_or_officials；local_notables；priests_or_temple
- **institution_types**: 行省/总督；驿道/邮传；贡赋/王库；王廷/都城；地方神庙/祠祀/属邦
- **channel_types**: 诏令/铭文；驿使/道路；贡赋/再分配；仪式/朝贡；地方中介/盟誓
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 用当时话语命名（大王/行省/总督/贡赋/驿使/属邦/米塔/天命/皇帝/苏丹等）；“帝国/行省/全球化/官僚制”仅作今语注；禁“东方专制/帝国主义”作 emic 名
- **split_if**: 行省/总督/地方精英与王廷争权；继承/内战；被征服地区反抗/独立；不同族群/宗教/贸易利益分裂
- **fuse_if**: 与地方神庙/显贵/属邦结合；吸收地方象征/礼法；征服后与定居官僚/商路/贡赋—再分配结合
- **decline_if**: 征服成本过高/过度扩张; 财政—军事危机; 瘟疫/气候/商路变化；被征服者起义/外部强权征服（如亚历山大灭阿契美尼德、西班牙灭阿兹特克/印加）
- **anachronism_guard**: 只在征服、贡赋/再分配、行政精英、驿道/邮传与地方中介条件具备时生成；不得出现“现代国家/民族/民族主义/帝国主义/联邦”等；阿契美尼德/蒙古/阿兹特克/印加/莫卧儿路径不同，不能互相套用；无文字社会不得编造文献
- **test_samples**（6 项）

## test_samples
- **era_band**: B2
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 阿契美尼德：大王—行省—驿道—贡赋

## test_samples
- **era_band**: B3
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 蒙古帝国：忽里台—千户—站赤—贡赋

## test_samples
- **era_band**: B4
- **region**: OZ-10
- **non_europe**: 是
- **expected**: positive
- **note**: 阿兹特克：征服/贡赋城邦—祭仪

## test_samples
- **era_band**: B4
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 印加：征服—米塔—再分配—驿道（结绳）

## test_samples
- **era_band**: B4
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 莫卧儿：征服—扎吉尔/曼萨布达尔—地方中介

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 英属印度：公司征服/贡赋—殖民国家，非阿契美尼德式行省—贡赋（反例/边界）
- **notes**: 不能产生：现代民族国家/联邦/帝国主义/自由主义/民族主义/社会主义；也不能把“征服—贡赋帝国”当作普世阶段。反例：阿契美尼德、蒙古、阿兹特克、印加、莫卧儿制度各异；英属印度是公司/殖民国家而非行省—贡赋帝国；阿兹特克/印加无文字或仅结绳；不能由“征服”直接推出“东方专制”。来源：Briant 2002；Morgan 1986；Allsen 2001；Townsend 1992；D’Altroy 2002；Richards 1993。

## 20. formation.imperial.steppe-confederation（formation.imperial.steppe-confederation）

- **id**: formation.imperial.steppe-confederation

## scope
- **allowed_era_bands**: B2；B3；B4
- **allowed_regions**: OZ-03；OZ-02
- **origin_cases**（4 项）

## origin_cases
- **case**: 匈奴：单于—部族联盟—和亲/互市/贡赐（前3—后1世纪）
- **region**: OZ-03
- **era_band**: B2
- **source**: 《史记·匈奴列传》《汉书·匈奴传》; Di Cosmo 2002; Barfield 1989
- **note**: 单于/撑犁孤涂—部族大人—属部—与汉朝关系

## origin_cases
- **case**: 突厥：可汗—部族联盟—碑铭—与隋唐/拜占庭（6—8世纪）
- **region**: OZ-03
- **era_band**: B2
- **source**: 《阙特勤碑》《毗伽可汗碑》; Golden 1992
- **note**: 可汗/设/叶护—部族—属部—贸易/战争

## origin_cases
- **case**: 蒙古：忽里台—千户—札撒—商路（13世纪）
- **region**: OZ-03
- **era_band**: B3
- **source**: 《蒙古秘史》; Morgan 1986; Ayalon 1971
- **note**: 部族联盟→千户/帝国；与定居社会关系

## origin_cases
- **case**: 后金/满洲—蒙古联盟（17世纪初）
- **region**: OZ-02
- **era_band**: B4
- **source**: Atwood 2004; Rawski 1998
- **note**: 八旗/联盟—蒙古传统—不同社会
- **required_concepts**: term.early.customary-law；term.early.sacred-order；term.early.kingly-sacral-order
- **appears_if**: steppe_pastoralism；clan_confederation；war_leadership；tribute_or_trade_with_settled
- **cannot_if**: industrial_factory；political_parties
- **forbidden_contexts**: 不得把游牧联盟写成“野蛮/单一游牧/部落/酋邦/游牧帝国/民族”的固定范畴；不得把单于/可汗读作现代“皇帝/民族领袖/独裁者”；不得把腾格里/萨满读作“宗教/原始信仰”；不得生成现代“民族主义/世俗主义/自由主义/社会主义/民族国家”
- **carrier_roles**: khagan_or_shanyu；tribal_notables；shamans_or_ritual_specialists；subject_chiefs；pastoral_households
- **institution_types**: 汗廷/单于庭；部族联盟/左右部/属部；盟誓/和亲/互市/贡赐；牧地/行军
- **channel_types**: 口传盟誓；使者/和亲；互市/贡赐/掠获；萨满/腾格里仪式
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 按当时话语/称号（单于/可汗/设/叶护/那颜/大人/属部/盟誓/互市）命名；“部落/酋邦/游牧民族/帝国/民族”仅作分析且须避免本质化；禁 A 类“野蛮”等
- **split_if**: 汗位继承/部族贵族争权；属部反叛/独立；与定居社会关系破裂（战争/封锁）或贸易中断
- **fuse_if**: 与定居王朝/商路/农业—城市中介结合（如蒙古/后金）；联姻/盟誓/贡赐/贸易网络整合部族与属部
- **decline_if**: 联盟/属部离散；瘟疫/气候/牧地/商路变化；被定居帝国/强权征服或内部经济—军事崩溃
- **anachronism_guard**: 只在草原牧业、部族联盟/军领与对定居社会交换（互市/贡赐/掠获）条件具备时生成；不得出现现代“国家/民族/民族主义/意识形态/阶级”；单于≠皇帝；腾格里/萨满≠现代“宗教”；匈奴/突厥/蒙古/满洲不能互相套用
- **test_samples**（4 项）

## test_samples
- **era_band**: B2
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 匈奴（前209）：单于—部族联盟—和亲/互市/贡赐

## test_samples
- **era_band**: B2
- **region**: OZ-03
- **non_europe**: 是
- **expected**: partial
- **note**: 突厥（6—8世纪）：可汗—碑铭—与隋唐/拜占庭

## test_samples
- **era_band**: B3
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 蒙古（1206）：忽里台—千户—札撒

## test_samples
- **era_band**: B4
- **region**: OZ-02
- **non_europe**: 是
- **expected**: partial
- **note**: 后金/满洲—蒙古（17世纪）：不同但可比较
- **notes**: 不能产生：现代民族国家/民族主义/自由主义/社会主义/世俗主义/阶级。反例：匈奴、突厥、蒙古、满洲/后金政体与社会不同；单于/可汗非“皇帝”；腾格里信仰不自动产生成文政治神学；不自动产生“帝国”；不能由“游牧”直接推出固定政体或“野蛮”。来源：《史记》《汉书》匈奴传；《阙特勤碑》《毗伽可汗碑》；Di Cosmo 2002；Barfield 1989；Golden 1992；Morgan 1986；Atwood 2004。

## 21. formation.classical.conquest-dynasty-legitimation（formation.classical.conquest-dynasty-legitimation）

- **id**: formation.classical.conquest-dynasty-legitimation

## scope
- **allowed_era_bands**: B2；B3；B4
- **allowed_regions**: OZ-01；OZ-02；OZ-03
- **origin_cases**（3 项）

## origin_cases
- **case**: 北魏：拓跋鲜卑—离散诸部—孝文礼法/均田/三长—佛教
- **region**: OZ-03
- **era_band**: B2
- **source**: 《魏书》; Dien 2007; Holmgren 1995; 唐长孺 1983
- **note**: 征服王朝+礼法/汉化+佛教；六镇反叛

## origin_cases
- **case**: 元：蒙古—色目—汉人—南人；行省/达鲁花赤；藏传/伊斯兰/儒/道
- **region**: OZ-01
- **era_band**: B3
- **source**: 《元典章》《元史》; Franke & Twitchett 1994; Allsen 2001
- **note**: 多法多教；非单纯“汉化/外来”

## origin_cases
- **case**: 清：满洲—八旗—满汉—藏传/儒/道/伊斯兰；剃发/文字狱/满文
- **region**: OZ-02
- **era_band**: B4
- **source**: Rawski 1998; Crossley 1999; 《清史稿》
- **note**: 征服王朝+多教+满汉张力；非“同化=进步”
- **required_concepts**: term.early.kingly-sacral-order；term.early.reform-fa；term.early.minben
- **appears_if**: dynastic_conquest；tribal_aristocracy；literati_officials；classical_texts；ritual_legitimation
- **cannot_if**: political_parties；industrial_factory
- **forbidden_contexts**: 不得把“汉化”写成“进步/同化/文明等级”单线，或倒过来写“征服=野蛮”；不得把北魏/元/清写成现代“民族国家/外来殖民政权/少数民族政权”的本质化标签；不得把多教赞助读作现代“宗教自由/多元文化/世俗化”；不得生成现代民族主义/种族主义/自由主义/世俗主义
- **carrier_roles**: conquest_dynasty_court；tribal_aristocracy；literati_officials；buddhist_sangha_or_daoist_priests；local_notables
- **institution_types**: 朝廷/官僚；礼乐/律令/太学/国子学；科举/儒户/书院；佛寺/道观/伊斯兰法庭/藏传系统；行省/三长/八旗
- **channel_types**: 诏令/礼典/律令；经典/科举；佛经/讲经/造像；多语行政/译人
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时话语/年号/国号/礼法/佛/道/儒/回回等命名；现代“汉化/民族融合/殖民/征服王朝”仅作分析且须注明争议；“同化=进步”不成立；禁“野蛮”等
- **split_if**: 部落贵族与汉人/色目/士人官僚冲突；六镇/汉化反弹；宗教/教派/学派与王权冲突；地方/边疆反叛
- **fuse_if**: 礼法/经学与征服王朝王权结合；科举/儒户/行礼；佛教/道/伊斯兰/藏传等多教赞助与王权结合；多语官僚/译人
- **decline_if**: 征服王朝失去军事/财政能力；部落/民族/宗教冲突与反叛；被征服社会反抗/外族/新王朝取代（如北魏分裂、元亡、清亡）
- **anachronism_guard**: 只在征服、部落贵族、士人/经典与礼法正当化条件具备时生成；不得出现现代“民族/民族主义/殖民/同化/进步/多元文化”；北魏（鲜卑）、元（蒙古/色目）、清（满洲/八旗）路径不同，不能套成“汉化模式”；不得把佛教/多教读作现代“宗教自由”
- **test_samples**（3 项）

## test_samples
- **era_band**: B2
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 北魏（386—534）：鲜卑—离散诸部—孝文礼法/均田/三长—佛教

## test_samples
- **era_band**: B3
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 元（1271—1368）：行省/达鲁花赤—藏传/伊斯兰/儒/道—诸色人

## test_samples
- **era_band**: B4
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 清（1644—1912）：八旗—满汉—藏传/儒/道—剃发/文字狱
- **notes**: 不能产生：现代民族国家/殖民主义/同化进步论/宗教自由/世俗化。反例：北魏、元、清不同；北魏六镇反叛、元朝多教/诸色人/科举起落、清朝满汉/文字狱/多教；征服王朝并非“汉化=进步”单线，也非“外来殖民”；不能由“征服”直接推出“汉化/同化/进步”。来源：《魏书》《元典章》《元史》《清史稿》；Dien 2007；Holmgren 1995；唐长孺 1983；Franke & Twitchett 1994；Allsen 2001；Rawski 1998；Crossley 1999。

## 22. formation.maritime.port-polity-network（formation.maritime.port-polity-network）

- **id**: formation.maritime.port-polity-network

## scope
- **allowed_era_bands**: B3；B4；B5
- **allowed_regions**: OZ-05；OZ-04；OZ-08；OZ-13
- **origin_cases**（5 项）

## origin_cases
- **case**: 室利佛逝（7—13世纪）：巨港/占碑—马六甲海峡—佛教/海贸
- **region**: OZ-05
- **era_band**: B3
- **source**: Wolters 1967; Cœdès 1968; 义净; 古马来语碑铭
- **note**: 港市—曼荼罗—海贸—僧侣/朝圣

## origin_cases
- **case**: 满者伯夷（1293—约1527）：爪哇—属邦—海贸与朝贡
- **region**: OZ-05
- **era_band**: B4
- **source**: 《爪哇史颂》(1365); Cœdès 1968; Robson trans. 1995
- **note**: 王宫（kraton）—属邦—海贸

## origin_cases
- **case**: 马六甲（约1400—1511）：苏丹/港主—海峡贸易—伊斯兰
- **region**: OZ-05
- **era_band**: B4
- **source**: Reid 1988–93; Sejarah Melayu; Andaya 2008
- **note**: 港市—苏丹—商人—伊斯兰/阿达特

## origin_cases
- **case**: 朱罗（9—13世纪）：王权—海贸—远征三佛齐（部分）
- **region**: OZ-04
- **era_band**: B3
- **source**: Nilakanta Sastri 1955; South Indian Inscriptions
- **note**: 海贸/海军为部分；王—寺庙—村社为主

## origin_cases
- **case**: 斯瓦希里海岸（基尔瓦等，13—15世纪）：城邦—印度洋贸易—伊斯兰
- **region**: OZ-08
- **era_band**: B4
- **source**: Horton & Middleton 2000; 《诸蕃志》/阿拉伯记载
- **note**: 城邦—商人—清真寺—非洲/阿拉伯/印度网络（后续 W6 席位）
- **required_concepts**: term.early.sacred-order；term.early.kingly-sacral-order；term.early.customary-law
- **appears_if**: maritime_trade；port_city；merchant_network；harbor_chiefdom；naval_capacity
- **forbidden_contexts**: 不得把港市/曼荼罗写成现代“帝国/民族国家/联邦/海盗/无国家”；不得把朝贡/海贸读作现代“自由贸易/全球化/资本主义”；不得把“印度化/伊斯兰化”当作被动接受/同化；不得生成现代“民族主义/自由主义/帝国主义/海洋国家”
- **carrier_roles**: harbor_chief_or_raja；local_datu_or_orang_kaya；merchants_and_shipowners；monks_or_brahmins；sailors_and_artisans
- **institution_types**: 港市/港口；王宫（kraton）/王廷；寺庙/清真寺；海贸网络/船队；属邦/盟誓
- **channel_types**: 海路/季风/船队；朝贡/使节/贸易；宗教/朝圣/僧侣；盟誓/赠礼/婚姻
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时/当地话语（港主/王、datu、曼荼罗、属邦、朝贡、佛法/湿婆、苏丹）命名；“帝国/国家/曼荼罗/港市”只作分析并注明；禁“海盗/无国家/原始”等
- **split_if**: 港主/地方首领（datu）与王廷争权；属邦独立；贸易路线/季风/主要港口变动；伊斯兰/佛教/印度教竞争
- **fuse_if**: 与海贸/船队/商人网络结合；与港口—王宫—寺庙/清真寺结合；与季风/朝贡/使节/婚姻联盟/宗教网络结合
- **decline_if**: 主要港口/商路转移、 siltation/战争/海盗/外敌（朱罗远征、葡萄牙/荷兰）；曼荼罗属邦离散；贸易网络被殖民公司/国家取代
- **anachronism_guard**: 只在海贸、港市、商人/船队、港主/首领与宗教/仪式正当化条件具备时生成；不得出现现代“国家/民族/帝国主义/海洋国家/自由贸易”；曼荼罗是关系网络非现代联邦/领土国家；室利佛逝/满者伯夷/马六甲/朱罗/斯瓦希里各异；700年时点不得写满者伯夷/马六甲已发生
- **test_samples**（4 项）

## test_samples
- **era_band**: B3
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 室利佛逝（700起）：港市—海贸—佛教/朝圣

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 满者伯夷/马六甲：王宫—属邦—海贸—伊斯兰

## test_samples
- **era_band**: B3
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 朱罗：王—寺庙—村社为主，海贸/海军为部分

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 斯瓦希里城邦（基尔瓦等）：城邦—印度洋贸易—伊斯兰（埃及/东非语境）
- **notes**: 不能产生：现代民族国家/帝国/联邦/海洋国家/自由主义/民族主义；也不把港市写成“海盗/无国家”。反例：室利佛逝/满者伯夷/马六甲/朱罗/斯瓦希里各有不同政体与贸易网络；“曼荼罗”不是领土国家；朱罗以王—寺庙—村社为主而非“海贸帝国”；700年时点满者伯夷（1293）/马六甲（约1400）为后续；不能由“海贸”直接推出“海洋国家/全球化”。来源：Wolters 1967；Cœdès 1968；义净；《爪哇史颂》Robson 1995；Reid 1988–93；Andaya 2008；Nilakanta Sastri 1955。

## 23. formation.medieval.monastic-reform-revival（formation.medieval.monastic-reform-revival）

- **id**: formation.medieval.monastic-reform-revival

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-07；OZ-06；OZ-08；OZ-03；OZ-01；OZ-04
- **origin_cases**（4 项）

## origin_cases
- **case**: 克吕尼/熙笃/托钵修会（10—13世纪）：修道复兴—教廷/领主赞助—异端/改革
- **region**: OZ-07
- **era_band**: B3
- **source**: Southern 1970; Lawrence 2001; Berman 1983
- **note**: 修道院—土地/领主—教皇/主教；非现代“宗教自由/世俗化”

## origin_cases
- **case**: 吐蕃后弘期（10—12世纪）：译经—寺院/教派—赞普后贵族赞助
- **region**: OZ-03
- **era_band**: B3
- **source**: Kapstein 2006; van Schaik 2011; 敦煌藏文文献
- **note**: 后弘期≠吐蕃前弘期；宁玛/噶当/萨迦等

## origin_cases
- **case**: 埃塞俄比亚修道院复兴/Estifanos（14—15世纪）：教会—修道院—王权
- **region**: OZ-08
- **era_band**: B4
- **source**: Taddesse Tamrat 1972; Kaplan 1984
- **note**: Debre Libanos/Debre Damo 等；王权—教会—异端

## origin_cases
- **case**: 伊斯兰苏菲/乌里玛复兴（如安萨里/苏菲道团，11—13世纪）
- **region**: OZ-06
- **era_band**: B3
- **source**: Hodgson 1974; Schimmel 1975
- **note**: 宗教复兴不=“保守/现代对立”；苏菲与乌里玛合作/张力
- **required_concepts**: term.early.sacred-order
- **appears_if**: monastic_orders；religious_teachers；royal_patronage；religious_texts_or_custom；land_endowment
- **forbidden_contexts**: 不得把宗教改革/复兴写成现代“宗教自由/世俗化/进步/保守”线性叙事；不得把修道院/僧团统一为“教会/宗教”；不得把“异端”读作现代“思想自由/异见”；不得生成现代“民族主义/自由主义/社会主义/世俗主义”
- **carrier_roles**: abbots_or_sangha_leaders；monks_or_nuns；royal_patrons；noble_donors；peasants_or_tenants
- **institution_types**: 修道院/僧院；寺庙/道堂/经学院；土地赐予/庄园/瓦克夫；译经/学院/图书馆；圣徒/圣骨/朝圣
- **channel_types**: 讲道/讲经；抄本/译经；朝圣/圣徒崇拜；戒律/改革法令；施舍/土地赐予
- **claim_slots**: authority；obligation；wealth_labor；family_gender；sacred_ritual；membership
- **naming_policy**: 以当时话语（修道/僧伽/戒律/改革/复兴/异端/正统/圣徒/寺/道堂）命名；“宗教改革/复兴运动/保守/进步”仅作分析并注明；禁把它等同现代“宗教自由/世俗化”
- **split_if**: 修道院/僧团与主教/乌里玛/王权冲突；改革派/异端（如Estifanos/托钵修会/苏菲—乌里玛）；教派/寺院之间的竞争；土地/十一税/特权争执
- **fuse_if**: 与王权/贵族/领主赞助、土地赐予或瓦克夫结合；与译经/大学/朝圣/商路网络结合；与地方圣徒/祖先/神祇崇拜结合
- **decline_if**: 王权/贵族撤回赞助；土地/经济危机；瘟疫/战争；被教廷/国家/乌里玛/殖民权力压制或收编
- **anachronism_guard**: 只在修道/僧团、宗教导师、王权/贵族赞助、宗教文本/土地赐予条件具备时生成；不得出现现代“宗教自由/世俗化/民族/自由主义/社会主义”；“异端”不等于“思想自由”；克吕尼/后弘期/埃塞俄比亚/苏菲各自不同
- **test_samples**（4 项）

## test_samples
- **era_band**: B3
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 克吕尼/熙笃/托钵修会（10—13世纪）

## test_samples
- **era_band**: B3
- **region**: OZ-03
- **non_europe**: 是
- **expected**: positive
- **note**: 吐蕃后弘期（10—12世纪）：译经—寺院/教派

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 埃塞俄比亚修道院复兴/Estifanos（14—15世纪）

## test_samples
- **era_band**: B3
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 苏菲/乌里玛复兴：与王权/道团/经学院结合
- **notes**: 不能产生：现代宗教自由/世俗化/民族主义/自由主义/社会主义。反例：克吕尼/托钵修会/后弘期/埃塞俄比亚/苏菲复兴不同；宗教复兴不=“保守/反现代”；“异端”不是“思想自由”；不能由“修道/复兴”直接推出“宗教改革/现代化”。来源：Southern 1970；Lawrence 2001；Berman 1983；Kapstein 2006；van Schaik 2011；Taddesse Tamrat 1972；Kaplan 1984；Hodgson 1974；Schimmel 1975。

## 24. formation.imperial.military-slave-household（formation.imperial.military-slave-household）

- **id**: formation.imperial.military-slave-household

## scope
- **allowed_era_bands**: B3；B4
- **allowed_regions**: OZ-06；OZ-04；OZ-08
- **origin_cases**（3 项）

## origin_cases
- **case**: 马穆鲁克苏丹国（1250—1517）：军事奴隶—埃米尔—伊克塔—乌里玛/苏菲
- **region**: OZ-06
- **era_band**: B3
- **source**: Irwin 1986; Lapidus 1967; Ayalon 1999; Amitai-Preiss 1995
- **note**: 买奴—训练—释奴/晋升；苏丹/埃米尔派系；伊克塔

## origin_cases
- **case**: 奥斯曼卡皮库鲁/德夫希尔梅（14—17世纪）：宫廷奴—耶尼切里—行省
- **region**: OZ-06
- **era_band**: B4
- **source**: Kafadar 1995; Hathaway 2008; Findley 2010
- **note**: 军事/行政奴隶—苏丹—乌里玛/德夫希尔梅

## origin_cases
- **case**: 德里奴隶王朝（1206—1290）：军事奴隶—苏丹—埃米尔—伊克塔
- **region**: OZ-04
- **era_band**: B3
- **source**: Hodgson 1974; Jackson 1999
- **note**: 南亚伊斯兰苏丹国；与马穆鲁克不同
- **required_concepts**: term.early.customary-law；term.early.kingly-sacral-order；term.early.shura-consultation
- **appears_if**: military_slavery；military_slave_household；court_faction；iqta_or_tax_farm；standing_army
- **cannot_if**: industrial_factory；political_parties
- **forbidden_contexts**: 不得把军事奴隶制（mamlūk）等同大西洋/现代“奴隶制/种族奴隶”；不得把马穆鲁克/奥斯曼/德里写成“奴隶军=落后/封建/专制/单一伊斯兰”；不得生成现代“民族国家/伊斯兰主义/自由主义/世俗主义”
- **carrier_roles**: sultan_or_ruler；mamluks_or_military_slaves；amirs_or_emirs；ulama_or_qadis；merchants_or_landholders
- **institution_types**: 宫廷/军营；买奴—训练—释奴/晋升；伊克塔/包税；法庭/瓦克夫/宗教机构；港口/商路/朝觐
- **channel_types**: 宫廷/军营晋升；伊克塔/包税；军事征伐/边防；瓦克夫/宗教赞助
- **claim_slots**: authority；obligation；wealth_labor；sacred_ritual；membership
- **naming_policy**: 以当时话语（mamlūk、苏丹、埃米尔、伊克塔、乌里玛、卡迪、卡皮库鲁/德夫希尔梅）命名；“军事奴隶制/奴隶王朝/军事专制”仅作分析并注明；禁现代“奴隶制/种族/民族国家”
- **split_if**: 苏丹/埃米尔/马穆鲁克派系政变；军事奴隶—宫廷与本地/部落/乌里玛冲突；伊克塔/包税利益冲突；继承危机
- **fuse_if**: 与乌里玛/卡迪/苏菲、瓦克夫/宗教机构结合；与宫廷/军队/行省结合；与红海—地中海—朝觐—商路网络结合
- **decline_if**: 军事失败/经济—财政危机/黑死病/商路变化；被奥斯曼/蒙古/外部强权征服或内部派系崩溃
- **anachronism_guard**: 只在军事奴隶/买奴—训练、宫廷派系、伊克塔/包税与常备军条件具备时生成；不得出现现代“奴隶制/种族/民族国家/伊斯兰主义/世俗/自由主义”；mamlūk≠大西洋奴隶制；马穆鲁克/奥斯曼/德里不能互套
- **test_samples**（3 项）

## test_samples
- **era_band**: B3
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 马穆鲁克（1250—1517）：军事奴隶—埃米尔—伊克塔—乌里玛/苏菲

## test_samples
- **era_band**: B4
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 奥斯曼卡皮库鲁/德夫希尔梅（14—17世纪）：不同但可比

## test_samples
- **era_band**: B3
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 德里奴隶王朝（1206—1290）：南亚伊斯兰苏丹国
- **notes**: 不能产生：现代奴隶制/种族奴隶/民族国家/伊斯兰主义/世俗主义/自由主义。反例：马穆鲁克、奥斯曼卡皮库鲁、德里奴隶王朝各异；mamlūk 可升至苏丹/埃米尔，非大西洋种族奴隶制；乌里玛/苏菲/埃米尔/商人各有派系；不能由“军事奴隶”直接推出“奴隶制社会/落后/专制”。来源：Irwin 1986；Lapidus 1967；Ayalon 1999；Amitai-Preiss 1995；Hodgson 1974；Hathaway 2008；Findley 2010。

## 25. formation.colonial.chartered-company-plantation（formation.colonial.chartered-company-plantation）

- **id**: formation.colonial.chartered-company-plantation

## scope
- **allowed_era_bands**: B4；B5
- **allowed_regions**: OZ-07；OZ-08；OZ-05；OZ-04；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: VOC（1602—1799）：特许状—股份—巴达维亚—香料/强制种植—殖民据点
- **region**: OZ-05
- **era_band**: B4
- **source**: Gaastra 2003; de Vries & van der Woude 1997; 巴达维亚档案
- **note**: 公司=商业+军事+司法+殖民统治；非自由市场

## origin_cases
- **case**: EIC（1600—1858）：特许状—商馆—孟加拉/印度—包税—殖民国家
- **region**: OZ-04
- **era_band**: B4
- **source**: Stern 2011; Prakash 1998; Marshall 2005
- **note**: 公司与地方王公/包税/军队；1858王权

## origin_cases
- **case**: 开普殖民地（1652—1806）：VOC—奴隶/契约工—牧业/酒庄
- **region**: OZ-08
- **era_band**: B4
- **source**: Elphick 1977; Ross 1983; Penn 2005
- **note**: 补给站→殖民；科伊科伊/桑人/奴隶/布尔人

## origin_cases
- **case**: 荷属东印度（1602起）：VOC—香料—强制种植—巴达维亚—华人/契约工
- **region**: OZ-05
- **era_band**: B4
- **source**: Ricklefs 2008; Reid 1988–93; Gaastra 2003
- **note**: 1602时点VOC初起；1800国有化/1830强迫种植为后续
- **required_concepts**: term.early.customary-law
- **appears_if**: chartered_company；maritime_trade；colonial_garrison；coerced_labour；local_intermediaries
- **forbidden_contexts**: 不得把特许公司/殖民统治写成“自由市场/自由贸易/资本主义/文明使命/现代化恩赐”；不得把奴隶/契约工/强迫种植读作“自愿劳动/发展机会”；不得把当地王廷/港主/中介当作“被动/无历史/野蛮”；不得生成现代“民族主义/自由主义/帝国主义”固定家族
- **carrier_roles**: company_directors_and_shareholders；colonial_governors_and_officials；sailors_and_soldiers；local_rulers_or_intermediaries；enslaved_or_indentured_labourers
- **institution_types**: 特许公司/商馆/堡垒；总督/殖民行政；种植园/强迫种植；奴隶市场/契约工；当地王廷/港市/中介
- **channel_types**: 特许状/公司条例；商路/船队/季风；种植/贡赋/强迫劳动；条约/盟约/武力
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以当时话语/机构名（VOC、EIC、商馆、总督、巴达维亚、种植园、奴隶/契约工、港主）命名；“殖民公司/资本主义/自由贸易/帝国主义”仅作分析并注明；禁“文明使命/恩赐”
- **split_if**: 公司董事/股东与殖民官员/当地中介的冲突；当地王廷/港主/商人与公司冲突；公司/荷兰国内政治/改革；英荷战争/公司破产
- **fuse_if**: 与当地王廷/港主/商人/包税中介结合；与奴隶/契约工/强迫种植结合；与特许状/股份/军事—司法/商馆/港口结合
- **decline_if**: 公司破产/国有化（VOC 1799/1800；EIC 1858王权）；当地反抗/英国/法国竞争/贸易/财政危机；殖民国家取代公司
- **anachronism_guard**: 只在特许公司、海贸、殖民驻军/据点、强制劳动与地方中介条件具备时生成；不得出现现代“自由贸易/资本主义/文明使命/民族主义”；公司不是“自由市场”；当地王廷/港主不是“被动”；1800/1858后为后续条件
- **test_samples**（4 项）

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 开普殖民地（1652）：VOC—奴隶/契约工—牧业

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 荷属东印度（1602）/VOC：香料—强制种植—港口

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 英属印度（1757）：EIC—包税—殖民国家（后1858王权）

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 荷兰/英格兰特许公司（1600/1602）：公司—股份—特许状
- **notes**: 不能产生：现代自由市场/资本主义/自由贸易/民族主义/自由主义/帝国主义。反例：VOC/EIC/WIC不同；公司并非国家但具准主权/暴力；18世纪末后转型为殖民国家；当地王廷/港主/商人/奴隶/契约工有各自利益；不能由“公司/股份”直接推出“自由市场/资本主义”。来源：Gaastra 2003；de Vries & van der Woude 1997；Stern 2011；Prakash 1998；Marshall 2005；Elphick 1977；Ross 1983；Ricklefs 2008。

## 26. formation.colonial.plantation-racial-order（formation.colonial.plantation-racial-order）

- **id**: formation.colonial.plantation-racial-order

## scope
- **allowed_era_bands**: B4；B5
- **allowed_regions**: OZ-07；OZ-09；OZ-11；OZ-08；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 巴巴多斯/加勒比糖业—奴隶法典—种族等级（17—18世纪）
- **region**: OZ-09
- **era_band**: B4
- **source**: Blackburn 1997; Davis 2006; P. D. Morgan 1998
- **note**: 种植园—奴隶贸易—法典/民兵—种族化

## origin_cases
- **case**: 巴西/古巴种植园—奴隶制—种族秩序（18—19世纪）
- **region**: OZ-11
- **era_band**: B5
- **source**: Blackburn 1997; Davis 2006
- **note**: 糖/咖啡/奴隶—殖民国家/教会

## origin_cases
- **case**: 开普殖民地 VOC 奴隶制—自由/奴隶/契约工（1652—1834）
- **region**: OZ-08
- **era_band**: B4
- **source**: Ross 1983; Elphick 1977
- **note**: 奴隶来自多地；种族/法律/劳动等级

## origin_cases
- **case**: 荷属东印度/巴达维亚奴隶制（17—18世纪）：殖民港口—奴隶/华人/契约工
- **region**: OZ-05
- **era_band**: B4
- **source**: Ricklefs 2008; Reid 1988–93
- **note**: 殖民港口/种植园—奴隶/契约工—种族化
- **appears_if**: plantation_complex；chattel_slavery_law；racial_classification；colonial_state；transatlantic_or_colonial_trade
- **forbidden_contexts**: 不得把“种族”当作自然/生物等级；不得把种植园—种族奴役读作“自古一律的奴隶制/文明进步”；不得把废奴/反殖民/民权（后续 currents）倒投为传统；不得忽略被奴役者的抵抗/文化/证词；不得生成现代“民族主义/自由主义/种族主义”固定家族或“自然种族/天生奴隶”
- **carrier_roles**: planters_and_merchants；slave_traders_or_shipowners；colonial_officials_and_courts；enslaved_people_and_maroons；missionaries_or_overseers
- **institution_types**: 种植园；奴隶贸易/市场/商路；奴隶法典/殖民法庭；殖民地民兵/治安；教会/传教
- **channel_types**: 奴隶贸易/船运；法典/法庭判决；种植园账册/征贡；被奴役者的逃亡/起义/歌谣
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（种植园、种族分类、奴隶/自由人、被奴役者自称）命名；“种族主义/种族奴隶制/资本主义世界体系”仅作分析并注明；禁“自然种族/天生奴隶”
- **split_if**: 种植园主/商人/奴隶贩子与殖民官员/教会冲突；不同殖民地利益；被奴役者逃亡/起义/马龙人；自由黑人与奴隶/契约工/原住民的竞争/联盟
- **fuse_if**: 与种植园—奴隶贸易—奴隶法典—殖民法庭—种族分类结合；与殖民国家/教会/民兵/契约工/原住民/契约劳工结合
- **decline_if**: 废奴/奴隶起义/殖民改革（1791海地/1807/1833/1865/1888）——后续条件；种植园经济/奴隶贸易崩溃；种族等级却可延续
- **anachronism_guard**: 只在种植园、奴隶法典/种族分类、殖民国家与跨大西洋/殖民贸易条件具备时生成；不得出现现代“种族主义/资本主义/民族主义/自由主义”；种族是历史建构非自然；被奴役者非被动；废奴/民权是后续 current；不能把古代/家内/债务奴役混同
- **test_samples**（5 项）

## test_samples
- **era_band**: B4
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 加勒比/北美（17—18世纪）：种植园—奴隶法典—种族等级

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 巴西/古巴（18—19世纪）：种植园—奴隶制—种族秩序

## test_samples
- **era_band**: B4
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 开普 VOC 奴隶制（1652—1834）

## test_samples
- **era_band**: B4
- **region**: OZ-05
- **non_europe**: 是
- **expected**: partial
- **note**: 荷属东印度/巴达维亚：殖民港口—奴隶/契约工（规模/结构不同）

## test_samples
- **era_band**: B4
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 欧洲大西洋港口/奴隶贸易（利物浦/阿姆斯特丹等）
- **notes**: 不能产生：自然种族/自古一律的奴隶制/文明进步；“种族主义/资本主义”非固定本质；废奴/民权/反殖民是后续 currents。反例：加勒比、北美、巴西/古巴、开普、荷属东印度的种植园/奴隶制/种族等级各异；被奴役者逃亡/起义/文化；废奴后种族等级延续；不能由“种植园”直接推出“种族主义/资本主义”。来源：Blackburn 1997；Davis 2006；P. D. Morgan 1998；Ross 1983；Elphick 1977；Ricklefs 2008；Reid 1988–93。

## 27. formation.colonial.anti-colonial-nationalism（formation.colonial.anti-colonial-nationalism）

- **id**: formation.colonial.anti-colonial-nationalism

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-04；OZ-05；OZ-06；OZ-08；OZ-01；OZ-02
- **origin_cases**（3 项）

## origin_cases
- **case**: 英属印度：律师/报刊—国大党（1885）—穆斯林联盟—甘地/安贝德卡尔—1947
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Chatterjee 1993; Metcalf 1994; Cohn 1996
- **note**: 殖民法/英语教育培养律师/记者；国大党/穆斯林联盟/甘地/安贝德卡尔为 currents；分治为后续

## origin_cases
- **case**: 荷属东印度：殖民教育/报刊—民族主义—1945/49独立
- **region**: OZ-05
- **era_band**: B5
- **source**: Ricklefs 2008; Anderson 1983
- **note**: 殖民国家/种植园—城市知识分子—民族主义；1602/文化体系为前史

## origin_cases
- **case**: 晚清/民国反帝—废约—民族主义（与半殖民/条约体系）
- **region**: OZ-01
- **era_band**: B5
- **source**: Fairbank & Liu 1980; Goldman & Lee 2002
- **note**: 半殖民/条约口岸/新学/报刊；非完全殖民地
- **required_concepts**: term.modern.nationalism；term.modern.human-rights
- **appears_if**: colonial_rule；colonial_law_or_education；print_mass_circulation；urban_middle_class；anglo_educated_elite
- **forbidden_contexts**: 不得把反殖民民族主义写成“西方教育/殖民法的自动产物/文明使命的回报”；不得把殖民法/教育美化为“恩赐”；不得把反殖民运动写成单一声音；不得把1947/1949独立/分治倒投到19世纪；不得生成现代“民族主义/自由主义/社会主义”固定家族或支持率
- **carrier_roles**: anglo_educated_or_colonial_educated_elite；lawyers_and_journalists；teachers_and_students；printers_and_publishers；peasants_or_workers_or_religious_groups
- **institution_types**: 殖民法院/立法会议；英语学校/大学/报刊；律师协会/政党/社团（后续）；集市/村社/宗教团体
- **channel_types**: 报刊/小册子；律师/法庭/请愿；学校/校友/文学社；宗教/大众动员/罢工/抗税
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（国民/民族/自治/独立/权利/文明/宗教改革等，须具体语言）命名；“民族主义/反殖民主义/自由主义”仅作分析并注明；借用须写翻译链与本地语汇
- **split_if**: 国大党/穆斯林联盟/甘地/安贝德卡尔/社会主义者/地方派系的分歧；宗教/种姓/阶级/语言冲突；改良/自治/独立/革命路线之争；殖民政府分化/改革
- **fuse_if**: 与本地宗教/种姓/村社/工会/妇女/学生/农民运动结合；与殖民法/英语教育/报刊/国际反殖民网络/一战/二战结合
- **decline_if**: 殖民镇压/改革收编；独立后权力/宗教/阶级分裂（1947分治等）；外部强权/冷战/敌对国家干预
- **anachronism_guard**: 只在殖民统治、殖民法/教育、报刊、城市中间阶层与受殖民教育精英条件具备时生成；不得出现现代“民族主义/自由主义/马克思主义”固定家族或自动假设；殖民法/教育是压迫与被援引的双重资源；独立/分治为后续；地方/宗教/种姓/性别差异须呈现
- **test_samples**（3 项）

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 英属印度（1885—1947）：律师/报刊—国大党/穆斯林联盟/甘地/安贝德卡尔

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 荷属东印度（20世纪初—1949）：民族主义—独立

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: partial
- **note**: 晚清/民国反帝废约：半殖民/条约口岸，非完全殖民地
- **notes**: 不能产生：殖民教育/法的自动产物/文明使命恩赐论；反殖民不是单一声音；独立/分治为后续。反例：英属印度/荷属东印度/晚清民国各异；殖民法/教育既压迫也提供语言；反殖民领袖/群众/宗教/种姓/性别/阶级多元；不能由“英语教育”直接推出“民族主义/民主”。来源：Marshall 2005；Metcalf 1994；Cohn 1996；Sarkar 1983；Chatterjee 1993；Ricklefs 2008；Anderson 1983；Fairbank & Liu 1980；Goldman & Lee 2002。

## 28. formation.modern.keynesian-welfare-state（formation.modern.keynesian-welfare-state）

- **id**: formation.modern.keynesian-welfare-state

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-09；OZ-02；OZ-11；OZ-04；OZ-08
- **origin_cases**（4 项）

## origin_cases
- **case**: 英国：贝弗里奇报告（1942）—1945 工党政府—NHS/社会保险
- **region**: OZ-07
- **era_band**: B5
- **source**: Beveridge 1942; Keynes 1936; Esping-Andersen 1990
- **note**: 战争—重建—福利共识；非“社会主义”单一

## origin_cases
- **case**: 美国：1933 新政—1935 社会保障法/劳工关系法
- **region**: OZ-09
- **era_band**: B5
- **source**: Kennedy 1999; Katznelson 2013; Social Security Act 1935
- **note**: 新政联盟；种族/性别排斥并存

## origin_cases
- **case**: 拉美：巴西 Vargas CLT（1943）/墨西哥 Cárdenas
- **region**: OZ-11
- **era_band**: B5
- **source**: Collier & Collier 1991; French 1992
- **note**: 民众主义/劳工法；与自由民主福利国家不同

## origin_cases
- **case**: 日本/东亚战后：1945 后社会保障/国民健康保险（部分）
- **region**: OZ-02
- **era_band**: B5
- **source**: Gordon 2013; Esping-Andersen 1990
- **note**: 东亚福利体制不同（家庭/企业/低税收）
- **required_concepts**: term.modern.democracy；term.modern.civil-society
- **appears_if**: mass_suffrage_or_elections；industrial_wage_economy；fiscal_tax_capacity；labour_unions_or_social_parties；depression_or_war_crisis
- **forbidden_contexts**: 不得把凯恩斯式福利国家倒投到1930s前；不得自动生成“社会主义/民主/平等”；不得当作唯一模式/必然成功；不写“福利=全民平等”；不得忽略性别/种族/阶级/殖民/移民排斥；不设支持率/组织度/福利总分；不得把“充分就业”写成自动实现
- **carrier_roles**: social_democratic_or_labour_party；finance_ministry_or_bureaucracy；trade_unions；welfare_bureaucracy_or_professions；women_or_family_organizations
- **institution_types**: 议会/执政党；财政部/央行；社会保险/国民保健/公共住房；工会/雇主协会
- **channel_types**: 议会立法/预算；政党/选举；工会/集体谈判；报刊/广播
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时话语命名（社会保险/国民保健/福利国家/充分就业/贝弗里奇/凯恩斯主义）；“凯恩斯式福利国家/福利共识”作分析标签；禁“社会主义/大政府”等单一标签
- **split_if**: 自由/保守/社会民主/基督教民主/南欧/东亚福利类型分化；工会/左翼与雇主/右翼在税收/福利扩张上的冲突
- **fuse_if**: 与战争/萧条/重建/民主化结合；与劳动力/家庭/妇女/移民政策联结
- **decline_if**: 1970s 滞胀/石油危机/财政危机；新自由主义/货币主义批评；福利共识破裂
- **anachronism_guard**: 只在工业化工资经济、大众选举/议会、财政能力、工会/社会民主政党、萧条/战争等条件具备时生成；不得出现1970s后“新自由主义/福利负担”话语于1930s；不设支持率/福利总分；不把“充分就业/福利”写成自动平等
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 英国贝弗里奇/工党—北欧社会民主

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 美国新政/社会保障（含种族/性别排斥）

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: partial
- **note**: 拉美民众主义/劳工法（与自由民主福利不同）

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: partial
- **note**: 日本/东亚福利体制（家庭/企业为主）
- **notes**: 不能产生：苏联式计划经济/社会主义（另有语法）；自动平等/民主；1970s后新自由主义。反例：英/美/德/瑞典/南欧/东亚福利不同；贝弗里奇是英国特定产物；凯恩斯政策在滞胀中受挑战；福利国家常排斥性别/种族/阶级/移民/殖民。来源：Keynes 1936；Beveridge 1942；Marshall 1950；Esping-Andersen 1990；Kennedy 1999；Collier & Collier 1991。

## 29. formation.modern.developmental-export-state（formation.modern.developmental-export-state）

- **id**: formation.modern.developmental-export-state

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-02；OZ-01；OZ-05；OZ-11；OZ-04；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 韩国/台湾：1960s—80s 国家主导出口/产业政策
- **region**: OZ-02
- **era_band**: B5
- **source**: Amsden 1989; Wade 1990; Haggard 1990
- **note**: 国家经济官僚+财阀/企业+出口信贷/教育；威权/劳工压制并存

## origin_cases
- **case**: 中国：1978 后改革开放—特区—乡镇企业/外资
- **region**: OZ-01
- **era_band**: B5
- **source**: Naughton 2007; Vogel 2011
- **note**: 渐进/双轨/地方竞争；非“自由市场”单一

## origin_cases
- **case**: 东南亚：新加坡/马来西亚/泰国等出口导向（部分）
- **region**: OZ-05
- **era_band**: B5
- **source**: Haggard 1990; World Bank 1993
- **note**: 外资/出口加工区/族群政治差异

## origin_cases
- **case**: 拉美：巴西/墨西哥/智利等（国家发展主义/出口混合）
- **region**: OZ-11
- **era_band**: B5
- **source**: Hirschman 1958; Haggard 1990
- **note**: 进口替代—出口导向混合；与东亚不同
- **required_concepts**: term.c.industrialization；term.modern.nationalism
- **appears_if**: state_economic_bureaucracy；export_promotion_or_export_processing；foreign_capital_or_technology；land_reform_or_education；low_wage_labour_and_port_infrastructure
- **forbidden_contexts**: 不得把发展型—出口导向倒投到1960s前；不得当作自由市场自动成功/纯国家干预成功；不得把“出口导向/发展型国家”直接生成民主/社会主义/平等；不得忽略威权/劳工/女工/环境/外资依赖/依附；不设GDP/出口/支持率总分
- **carrier_roles**: economic_planning_bureaucracy；export_manufacturers_or_chaebol；foreign_investors_or_advisers；workers_women_migrant；trade_promotion_or_customs
- **institution_types**: 经济计划/发展部；出口加工区/自由贸易区；开发银行/出口信贷；海关/港口/职业技术学校
- **channel_types**: 产业政策/汇率/关税；出口加工区/外资合资；职业教育/劳工供给；外贸/外交/国际组织
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 用当时/当地话语（输出导向/加工出口区/产业升级/开发国家/四小龙/发展型国家）；“出口导向工业化/发展型国家/东亚模式”仅作分析；禁“自由市场/资本主义成功”单一标签
- **split_if**: 国家干预派 vs 市场自由派/外资/本地资本/劳工冲突；进口替代 vs 出口导向；威权→民主/劳工/环境运动
- **fuse_if**: 与土地改革/教育/产业政策/外资/冷战安全援助结合；与区域产业转移/外资/侨汇结合
- **decline_if**: 1997 亚洲金融危机/债务危机/工资上涨/产业升级失败/外资撤离；或转向服务业/内需/创新
- **anachronism_guard**: 只在国家经济官僚、出口促进/加工区、外资/技术、土地/教育、低成本劳工/港口等条件具备时生成；不得出现1960s前/1997后话语倒投；不把出口导向当“自由市场自动成功”；不设GDP/出口总分/支持率
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 韩国/台湾：国家经济官僚—出口—产业政策

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 中国 1978 后改革开放/特区

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: partial
- **note**: 东南亚出口导向/外资（差异大）

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: partial
- **note**: 拉美进口替代—出口混合
- **notes**: 不能产生：自由市场自动成功/社会主义/民主/平等；也不能把“出口导向”当单一模式。反例：东亚（台韩/新/港）与拉美/东南亚不同；出口导向可与进口替代/威权/民主/国家干预不同程度结合；1997 危机与1980s拉美债务显示脆弱性。来源：Amsden 1989；Wade 1990；Haggard 1990；World Bank 1993（政策报告，争议）；Naughton 2007。

## 30. formation.modern.petro-rentier-state（formation.modern.petro-rentier-state）

- **id**: formation.modern.petro-rentier-state

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-06；OZ-08；OZ-11；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 伊朗：1951 石油国有化/摩萨台；巴列维租金/发展
- **region**: OZ-06
- **era_band**: B5
- **source**: Yergin 1991; Dietrich 2017; Abrahamian 1982
- **note**: 石油主权+政变/王权；非单一“资源诅咒”

## origin_cases
- **case**: 海湾产油国（沙特等）：王室—石油租金—外籍劳工
- **region**: OZ-06
- **era_band**: B5
- **source**: Yergin 1991; Garavini 2019
- **note**: 王室/部落/外籍劳工/补贴；非“反帝左翼”单一

## origin_cases
- **case**: 尼日利亚/安哥拉：石油租金—联邦/国家—分配冲突
- **region**: OZ-08
- **era_band**: B5
- **source**: Falola & Heaton 2008; Dietrich 2017
- **note**: 石油/联邦/族群/军政；暴力/冲突只作背景

## origin_cases
- **case**: 委内瑞拉/墨西哥：石油—资源民族主义—分配
- **region**: OZ-11
- **era_band**: B5
- **source**: Yergin 1991; Garavini 2019
- **note**: 拉美资源民族主义与民众主义/选举
- **required_concepts**: term.modern.nationalism；term.c.capitalism
- **appears_if**: oil_or_mineral_rents；foreign_oil_companies_or_nationalization；state_rent_control；distributive_patronage_or_subsidy；foreign_labour_or_expatriate_technicians
- **forbidden_contexts**: 不得把石油租金国家倒投到1950s前；不得把产油国当单一/纯“资源诅咒”或纯“反帝成功”；不得把 rentier 当自动“专制/不发展/腐败”；不得忽略分配/劳工/移民/环境/性别/威权/民主；不得设租金/支持率/腐败总分；不得把石油主权=现代“主权财富/成功”
- **carrier_roles**: royal_or_presidential_court；oil_ministry_or_national_oil_company；foreign_oil_companies_or_contractors；guest_workers_or_expatriates；merchants_or_rentier_bourgeoisie
- **institution_types**: 石油部/国家石油公司；王室/总统府/议会；租金分配/补贴/主权财富（后期）；商路/港口/外籍劳工
- **channel_types**: 租约/国有化/OPEC；预算/补贴/发展项目；朝觐/劳工移民/商路；革命/政变/王室继承
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（石油主权/国有化/租金/发展/OPEC/王室/革命）；“租金国家/rentier state/资源诅咒”仅作分析；禁“资源民族主义=反帝/左翼”单一
- **split_if**: 王室/军方/革命派/左翼/工会/乌里玛/部落/外籍劳工冲突；产油国之间/OPEC 定价/限产冲突
- **fuse_if**: 与反殖民/不结盟/发展主义/NIEO/冷战/石油美元/宗教合法性结合
- **decline_if**: 1980s 油价下跌/债务/财政危机/战争/制裁；或石油枯竭/转型
- **anachronism_guard**: 只在石油/矿产租金、外国公司或国有化、国家控制租金、分配/补贴、外籍劳工等条件具备时生成；不得出现1950s前/1980s后“资源诅咒/新自由主义”话语倒投；不设租金/腐败/支持度总分
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 伊朗/沙特：石油主权—王室/国家—租金—外籍劳工

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 尼日利亚/安哥拉：石油租金—联邦/国家—分配

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 委内瑞拉/墨西哥：石油—资源民族主义—分配

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: partial
- **note**: 印尼：石油/矿产租金—威权发展（部分）
- **notes**: 不能产生：单一“资源诅咒/专制/不发展”或纯“反帝成功”；也不能自动生成民主/平等。反例：伊朗1951与沙特/海湾君主国不同；OPEC 1970s 成功与1980s分裂/价格战；资源民族主义可与威权/新自由主义/发展主义/民主结合；石油/战争/冲突只作背景条件、不展开细节。来源：Yergin 1991；Dietrich 2017；Garavini 2019；Abrahamian 1982；Falola & Heaton 2008。

## 31. formation.modern.transitional-justice-constitution（formation.modern.transitional-justice-constitution）

- **id**: formation.modern.transitional-justice-constitution

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-08；OZ-11；OZ-07；OZ-02；OZ-04；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 南非：1994 大选—1995–98 真相与和解委员会（TRC）
- **region**: OZ-08
- **era_band**: B5
- **source**: TRC Final Report 1998; Hayner 2001; Minow 1998
- **note**: 以真相换大赦/赔偿/宪政；争议大

## origin_cases
- **case**: 拉美：阿根廷/智利/巴西 1980s—90s 真相/赔偿/再民主化
- **region**: OZ-11
- **era_band**: B5
- **source**: de Brito et al. 2001; Hayner 2001
- **note**: 大赦/家属/教会/人权组织；不同路径

## origin_cases
- **case**: 南欧/东欧：西班牙/波兰/捷克斯洛伐克 1970s—90s（部分）
- **region**: OZ-07
- **era_band**: B5
- **source**: de Brito et al. 2001
- **note**: “遗忘/谈判”与“ lustration/公开档案”不同

## origin_cases
- **case**: 韩国/东亚：1980s—90s 民主化与过去清算（部分）
- **region**: OZ-02
- **era_band**: B5
- **source**: Hayner 2001; 相关东亚研究
- **note**: 与南非/拉美不同
- **required_concepts**: term.modern.human-rights；term.modern.democracy
- **appears_if**: regime_transition_or_peace_settlement；negotiated_constitution；truth_commission_or_amnesty_or_tribunal；civil_society_or_church_or_unions；military_or_old_elite_presence
- **forbidden_contexts**: 不得把TRC/转型正义倒投到1945前；不得把转型正义=纯和解/纯宽恕/纯追诉/单一模式；不得忽略和平 vs 正义/大赦/赔偿/旧精英/军队/持续不平等/受害者内部差异；不得设受害者痛苦分数/和解度/支持率；不得将受害者工具化
- **carrier_roles**: transition_government_or_parliament；truth_commission_or_judiciary；victims_or_survivor_organizations；churches_or_unions_or_ngos；military_or_old_elite
- **institution_types**: 真相委员会/法庭；议会/制宪会议；大赦/赔偿/改革机构；公民社会/受害者组织
- **channel_types**: 证词/听证/档案；立法/谈判/宪法；纪念/教育/媒体；国际法庭/联合国
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（真相与和解/转型正义/大赦/赔偿/记忆/“永远不再”等）；“过渡司法/转型正义”仅作分析并注明；不把“和解”当单一
- **split_if**: 追诉 vs 大赦/和平 vs 正义；受害者组织/政党/军方/旧精英冲突；真相委员会内部分歧/证据范围/赔偿标准争议
- **fuse_if**: 与民主化/和平协议/宪政改革/国际法庭/公民社会/宗教组织结合
- **decline_if**: 大赦/政治交易/军队保留权力；或复仇/暴力/转型停滞
- **anachronism_guard**: 只在转型/和平协议、谈判宪法、真相/大赦/审判、公民社会、军队/旧精英等条件具备时生成；不得出现1970s前“转型正义”话语；不设和解/正义/支持度总分；不得把受害者工具化
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 南非 TRC（1995–98）

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 阿根廷/智利/巴西真相/赔偿

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: partial
- **note**: 南欧/东欧：不同路径

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: partial
- **note**: 韩国/东亚民主化与过去清算
- **notes**: 不能产生：单一“和解/宽恕/追诉”模式；也不能自动生成民主/正义/平等。反例：纽伦堡/Tokyo 与南非 TRC 与拉美真相委员会机制不同；南非“以真相换大赦”争议；转型后不平等/旧精英/军队权力延续；冲突/暴力只作背景条件、不展开细节。来源：Minow 1998；Hayner 2001；de Brito et al. 2001；South African TRC Final Report 1998。

## 32. formation.global.regional-integration-organization（formation.global.regional-integration-organization）

- **id**: formation.global.regional-integration-organization

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-11；OZ-08；OZ-05；OZ-06；OZ-04；OZ-02
- **origin_cases**（4 项）

## origin_cases
- **case**: 欧洲：ECSC（1951）—EEC（1957）—欧盟（1993 后）
- **region**: OZ-07
- **era_band**: B5
- **source**: Judt 2005; Mazower 2012; 条约文本
- **note**: 战后法德和解/煤钢/共同市场/超国家；非“联邦”单一

## origin_cases
- **case**: 东南亚：东盟（ASEAN, 1967）
- **region**: OZ-05
- **era_band**: B5
- **source**: Reid 1988–93; 东盟文件/研究
- **note**: 不干涉/协商/安全—贸易；与欧盟不同

## origin_cases
- **case**: 非洲：OAU（1963）/ECOWAS（1975）/南部非洲发展协调会议（1980）
- **region**: OZ-08
- **era_band**: B5
- **source**: Mazower 2012; Adi 2018; 区域组织文献
- **note**: 反殖民/泛非/主权/经济发展；组织弱/冲突

## origin_cases
- **case**: 拉美：安第斯集团（1969）/南方共同市场（1991）
- **region**: OZ-11
- **era_band**: B5
- **source**: Collier & Collier 1991; 区域组织文献
- **note**: 进口替代/发展主义/民主条款；危机
- **required_concepts**: term.modern.civil-society
- **appears_if**: postwar_or_security_dependence；intraregional_trade；supranational_rules_or_institutions；elite_political_commitment；external_pressure_or_model
- **forbidden_contexts**: 不得把区域一体化组织倒投到1945前；不得把欧盟/东盟/OAU 等当同一模式；不得把区域组织当自动和平/民主/繁荣；不得忽略主权/安全/霸权/内部等级/退出/危机；不设一体化/支持率/贸易总分；不得把“区域组织=超国家/联邦”单一
- **carrier_roles**: national_government_or_foreign_ministry；regional_commission_or_secretariat；business_or_trade_associations；civil_society_or_academics
- **institution_types**: 区域委员会/秘书处/部长理事会；关税联盟/自由贸易区；区域法院/议会（部分）；发展银行/安全机制
- **channel_types**: 条约/峰会/部长会议；关税/贸易/基础设施；安全/维和/共同市场；区域认同/教育/交流
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以组织/条约名（欧共体/东盟/非统/西非国家经济共同体/安第斯集团/南方共同市场等）与当时话语命名；“区域一体化组织/区域主义”仅作分析；不把“区域组织=超国家/联邦”
- **split_if**: 主权/退出/预算/共同政策/移民/农业/安全分歧；大国/小国/富国/穷国冲突；区域组织与联合国/美国/前殖民关系
- **fuse_if**: 与战后重建/安全依赖/贸易/反殖民/冷战/发展主义/区域认同结合
- **decline_if**: 成员国退出/预算/危机/安全冲突/民族主义/霸权竞争
- **anachronism_guard**: 只在战后/安全依赖、区域内贸易、超国家规则/机构、精英承诺、外部压力/示范等条件具备时生成；不得出现19c/战前“区域组织”倒投；不把组织当自动成功/民主和平；不设总分
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 欧共体/欧盟

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 东盟

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: OAU/ECOWAS/SADC

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 安第斯集团/南方共同市场

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 阿拉伯联盟（1945；与欧共体/东盟不同）
- **notes**: 不能产生：自动和平/民主/繁荣；也不能把区域组织当同一模式/自动超国家。反例：欧盟与东盟/OAU/拉美组织差异大；区域主义可与威权/安全/霸权/冲突结合；1990s 后扩大/危机；来源：Judt 2005；Mazower 2012；区域组织文献；Reid 1988–93。

## 33. formation.global.global-governance-international-org（formation.global.global-governance-international-org）

- **id**: formation.global.global-governance-international-org

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-09；OZ-06；OZ-01；OZ-04；OZ-08；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 国联（1920）—联合国（1945）；国际联盟委任/UN 托管
- **region**: OZ-07
- **era_band**: B5
- **source**: Mazower 2012; UN Charter 1945
- **note**: 大国安排/殖民委任；非“世界政府”

## origin_cases
- **case**: IMF/世界银行/GATT（1944—47）；布雷顿森林
- **region**: OZ-09
- **era_band**: B5
- **source**: Mazower 2012; Helleiner 2014
- **note**: 美国霸权/美元/发展贷款；条件性

## origin_cases
- **case**: UNCTAD（1964）/UNESCO/WHO/ILO 等专门机构
- **region**: OZ-04
- **era_band**: B5
- **source**: Prashad 2007; Mazower 2012
- **note**: 发展中国家/不结盟/规范倡导；南北冲突

## origin_cases
- **case**: 非洲/亚洲国家在联合国与专门机构的参与（1950s—70s）
- **region**: OZ-08
- **era_band**: B5
- **source**: Westad 2005; Prashad 2007
- **note**: 去殖民国家/不结盟/技术援助
- **required_concepts**: term.modern.human-rights；term.modern.civil-society
- **appears_if**: great_power_or_postwar_settlement；multilateral_treaty_or_charter；international_bureaucracy；norm_entrepreneurs_or_epistemic_communities；member_financing_or_hegemon_support
- **forbidden_contexts**: 不得把国联/联合国/IMF/世行等当“世界政府/自动和平/普遍公平”；不得忽略大国/否决权/霸权/殖民/冷战/融资/主权；不得把国际组织当自动“民主/发展/人权”；不得设全球治理/信任/支持率总分；不得把国联/UN倒投到1945前
- **carrier_roles**: great_power_diplomats；international_civil_servants；epistemic_communities_or_ngos；member_states_finance_ministries
- **institution_types**: 国际组织/秘书处/大会/安理会；条约机构/专门机构（IMF/WHO/ILO 等）；国际法庭；多边基金/发展银行
- **channel_types**: 宪章/条约/多边会议；技术援助/条件性/贷款；维和/制裁/调停；国际法/规范倡导
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以组织/条约名（国联/联合国/IMF/世界银行/GATT/WHO/UNESCO 等）与当时话语命名；“全球治理/国际组织”仅作分析；不把组织=世界政府/普遍公正
- **split_if**: 大国/小国/否决权/预算/条件性/制裁/主权争议；冷战/南北冲突；退出/拒绝/区域组织竞争
- **fuse_if**: 与战后秩序/霸权稳定/反殖/不结盟/发展/人权/冷战缓和结合
- **decline_if**: 霸权衰退/成员国不合作/退出/预算危机/冷战对抗；区域化/单边主义
- **anachronism_guard**: 只在战后/大国安排、多边条约/宪章、国际官僚、规范倡导者/专家共同体、融资/霸权支持等条件具备时生成；不得把国联/UN倒投到1945前；不得把国际组织当自动和平/普遍公平；不设总分
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 国联/联合国/ILO 等（欧洲发起/参与）

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 美国主导 IMF/世行/UN

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: partial
- **note**: 中国/发展中国家：UN/不结盟/发展

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 非洲国家：UN/UNCTAD/发展
- **notes**: 不能产生：世界政府/自动和平/普遍公平；也不能自动生成民主/发展/人权。反例：国联与美国不加入/UN 否决权/IMF 条件性/冷战对抗；发展中国家推动 UNCTAD/NIEO 与大国冲突；国际组织可被霸权/殖民/冷战利用；暴力/制裁/维和只作背景条件。来源：Mazower 2012；Prashad 2007；Westad 2005；UN Charter 1945。

## 34. formation.colonial.indentured-migrant-labour（formation.colonial.indentured-migrant-labour）

- **id**: formation.colonial.indentured-migrant-labour

## scope
- **allowed_era_bands**: B4；B5
- **allowed_regions**: OZ-04；OZ-05；OZ-09；OZ-08；OZ-11；OZ-07
- **origin_cases**（4 项）

## origin_cases
- **case**: 印度契约工→毛里求斯/斐济/纳塔尔/加勒比（1830s—1917/1920）
- **region**: OZ-04
- **era_band**: B5
- **source**: Tinker 1974; Northrup 1995
- **note**: 契约/招募/船运/种植园；非“自由移民”

## origin_cases
- **case**: 加勒比/圭亚那/特立尼达：废奴后印度/中国/非洲契约工
- **region**: OZ-09
- **era_band**: B4
- **source**: Tinker 1974; Blackburn 1997
- **note**: 甘蔗种植园/殖民官员/契约法庭

## origin_cases
- **case**: 纳塔尔/毛里求斯/东非：印度契约工与本地劳工
- **region**: OZ-08
- **era_band**: B5
- **source**: Tinker 1974; 相关研究
- **note**: 殖民登记/契约/自由劳工/种族分层

## origin_cases
- **case**: 古巴/秘鲁：中国/印度契约工（1840s—70s）
- **region**: OZ-11
- **era_band**: B5
- **source**: Tinker 1974; 相关研究
- **note**: 契约工与奴隶制/废奴交织；不同但重叠
- **required_concepts**: term.c.slavery
- **appears_if**: plantation_or_mine_labour_demand；abolition_or_labour_shortage；indenture_or_recruitment_contract；migration_network；colonial_registration_or_control
- **forbidden_contexts**: 不得把契约工/移民劳工写成“自愿自由移民/发展机会/文明使命”；不得把契约工与大西洋奴隶制混同——二者不同但都有限制/强制/债务/惩罚/返回限制；不得忽略被招募者/家庭/妇女/种姓/种族/殖民官员/种植园主；不设苦难分数
- **carrier_roles**: plantation_owners_or_companies；recruitment_agents_or_maistry；colonial_officials_or_magistrates；indentured_workers_families；ships_captains_or_doctors
- **institution_types**: 种植园/矿场；招募/契约/船运机构；殖民登记/移民局/法庭；契约工营地/医院
- **channel_types**: 契约/船运/招募；殖民报告/证词/调查委员会；请愿/逃亡/返回；汇款/书信/家庭链
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（契约工/indentured/移民/招募）命名；“契约劳工/移民劳工/强迫劳动”仅作分析并注明差异；不把“coolie”当贬称/A类；不把契约工=自由移民
- **split_if**: 种植园主/招募者/殖民官员 vs 契约工/家庭/本地工人；契约工内部种族/性别/宗教/地区差异；契约工与自由劳工/本地人/奴隶/土著冲突与联盟
- **fuse_if**: 与废奴后劳动力短缺/殖民种植园/全球糖—咖啡—茶/矿/橡胶/加勒比/印度洋/太平洋网络结合
- **decline_if**: 契约制度废除/限制（20世纪）/独立后遣返/归化/反抗；被其他劳工（自由/合同/本地）取代
- **anachronism_guard**: 只在种植园/矿场劳动力需求、废奴后/劳动力短缺、契约/招募合同、迁移网络、殖民登记等条件具备时生成；不得把19c前“契约工”倒投；不得与“大西洋奴隶制”混同；不能把契约工写成“自由移民/自愿发展”；不设苦难总分
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度契约工输出（毛里求斯/斐济/纳塔尔/加勒比）

## test_samples
- **era_band**: B4
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 加勒比/圭亚那废奴后契约工

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 纳塔尔/毛里求斯/东非

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: partial
- **note**: 古巴/秘鲁中国/印度契约工（与奴隶制交织）
- **notes**: 不能产生：自由移民/自动发展/文明使命；也不能等同大西洋奴隶制。反例：契约工与奴隶制、自由劳工、本地/土著劳工不同但重叠；殖民招募/运输/契约/惩罚/返回限制；被招募者/家庭/妇女/种姓/种族有差异；契约制20世纪被废除/限制。来源：Tinker 1974；Northrup 1995；Blackburn 1997；契约/殖民调查文献。

## 35. formation.modern.export-processing-industrialization（formation.modern.export-processing-industrialization）

- **id**: formation.modern.export-processing-industrialization

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-11；OZ-05；OZ-04；OZ-01；OZ-02；OZ-06
- **origin_cases**（4 项）

## origin_cases
- **case**: 墨西哥 maquiladora（1965 起）—边界出口加工
- **region**: OZ-11
- **era_band**: B5
- **source**: Haggard 1990; 相关拉美研究
- **note**: 美墨边界/外资/低工资；与东亚不同

## origin_cases
- **case**: 韩国/台湾：出口加工区（1960s—70s）
- **region**: OZ-02
- **era_band**: B5
- **source**: Amsden 1989; Wade 1990
- **note**: 国家加工区/出口/外资

## origin_cases
- **case**: 马来西亚/菲律宾/印尼：出口加工区/电子/纺织（1970s—90s）
- **region**: OZ-05
- **era_band**: B5
- **source**: Haggard 1990; 相关东南亚研究
- **note**: 外资/女工/出口；威权/族群

## origin_cases
- **case**: 中国：深圳/沿海特区（1980 起）
- **region**: OZ-01
- **era_band**: B5
- **source**: Naughton 2007; Vogel 2011
- **note**: 特区/外资/出口/地方政府
- **required_concepts**: term.c.industrialization；term.c.globalization
- **appears_if**: export_processing_zone；foreign_direct_investment；low_wage_labour_supply；duty_free_imports_or_export_rules；port_or_logistics_infrastructure
- **forbidden_contexts**: 不得把出口加工区/加工出口倒投到1960s前；不得把它当“自由市场/自动发展/女性赋权”；不得忽略外资/劳工/女工/工会/环境/土地/税收优惠/依赖；不设出口/就业/外资总分；不得把出口加工区当“自由贸易/发展成功”单一
- **carrier_roles**: export_processing_zone_authority；foreign_firms_or_local_contractors；workers_especially_women；port_customs_or_logistics；local_government_or_landholders
- **institution_types**: 出口加工区/自由贸易区；外资/合资/本地代工厂；海关/港口/保税仓；职业培训/劳工宿舍
- **channel_types**: 出口加工/进口关税豁免；外资/技术转移；招工/劳务/宿舍；海空运/物流/报关
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（出口加工区/maquiladora/特区/保税区/三来一补等）命名；“出口加工区工业化/EPZ”作分析；不把“自由市场/出口导向”当自动成功
- **split_if**: 外资/本地企业/劳工/工会/女性工人/地方政府/环保冲突；工资/工时/宿舍/劳权；EPZ 与本地经济/进口替代/区域/性别冲突
- **fuse_if**: 与外资/出口导向/冷战/产业转移/港口/廉价女工/技能结合
- **decline_if**: 劳动力成本上升/产业升级/外资撤离/1997 危机/环保/工会化/竞争（中国/越南等）
- **anachronism_guard**: 只在 EPZ/特区、外资、低工资劳动力、关税豁免、港口物流等条件具备时生成；不得把20c前“自由港”倒投为EPZ；不得当作自动发展/女性赋权；不设GDP/出口/就业总分
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 墨西哥 maquiladora

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 韩国/台湾出口加工区

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 东南亚出口加工区/电子/纺织

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 中国深圳/沿海特区

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 南亚（斯里兰卡/印度等）出口加工区（部分）
- **notes**: 不能产生：自由市场自动成功/女性自动赋权/发展；也不能自动生成民主。反例：墨西哥/东亚/东南亚/中国 EPZ 各异；外资/劳工/女工/工会/环境/土地/税收优惠/依赖并存；1997 危机/产业升级/竞争；来源：Amsden 1989；Wade 1990；Haggard 1990；Naughton 2007；相关研究。

## 36. formation.political.mass-party-mobilization（formation.political.mass-party-mobilization）

- **id**: formation.political.mass-party-mobilization

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-09；OZ-04；OZ-06；OZ-01；OZ-02；OZ-08
- **origin_cases**（4 项）

## origin_cases
- **case**: 德国社民党/英国工党：大众会员—工会—选举
- **region**: OZ-07
- **era_band**: B5
- **source**: Geoff Eley, Forging Democracy: The History of the Left in Europe, 1850–2000 (Oxford University Press, 2002)
- **note**: 会员/工会/议会/媒体；非单一

## origin_cases
- **case**: 美国民主党/共和党：机器—新政联盟—媒体
- **region**: OZ-09
- **era_band**: B5
- **source**: Kennedy 1999; Katznelson 2013
- **note**: 初选/庇护/族群/媒体；与欧洲大众会员党不同

## origin_cases
- **case**: 印度国大党：群众运动—选举—地方网络（1920s—60s）
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Guha 2018
- **note**: 群众/精英/地方/甘地；非“单一大众党”

## origin_cases
- **case**: 加纳人民大会党（CPP）：独立—群众组织—一党（1950s—64）
- **region**: OZ-08
- **era_band**: B5
- **source**: Austin 1964; Adi 2018
- **note**: 青年/妇女/工会/泛非；后一党化
- **required_concepts**: term.modern.democracy；term.modern.civil-society
- **appears_if**: mass_suffrage_or_elections；print_or_broadcast_media；trade_unions_or_peasant_leagues；party_machine_or_membership；programmatic_or_charismatic_leadership
- **forbidden_contexts**: 不得把大众政党倒投到20c前；不得把政党当统一/同质/纯民主/纯独裁；不得忽略性别/族群/阶层/地域/宗教/庇护/媒体/领袖；不设支持率/组织度总分；不得把大众政党=“人民意志自动表达”
- **carrier_roles**: party_machine_or_secretariat；members_youth_wing_women_wing；unions_or_peasant_leagues；local_notables_or_patrons；newspapers_radio_or_publicists
- **institution_types**: 政党组织/总部/支部；会员/青年团/妇女部/工会联结；报纸/广播/集会场所；初选/代表大会/议会党团
- **channel_types**: 选举/集会/游行；报纸/广播/小册子；会员/工会/农会网络；庇护/赞助/地方头人
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以政党/当时名号（社民党/工党/国大党/CPP/国民党等）命名；“大众政党/动员”作分析；不把政党当铁板/全民
- **split_if**: 党内派系/左中右/工会与党/青年与学生/族群/宗教/地域分裂；政党与议会/媒体/领袖/地方庇护冲突
- **fuse_if**: 与选举/工会/媒体/民族独立/革命/战争/危机/福利/群众动员结合
- **decline_if**: 威权/政变/战时/组织僵化/失选民/媒体/丑闻/平台转移/地方化
- **anachronism_guard**: 只在大众选举/媒体、工会/农会、政党机器/会员、领袖/纲领等条件具备时生成；不得把20c前精英党倒投为大众党；不得把政党当自动民主/独裁；不设支持率/组织度
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 德国社民党/英国工党

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: 美国民主党/共和党机器/新政联盟

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度国大党

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 加纳 CPP

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: partial
- **note**: 中国国民党（群众/精英/地方混合）
- **notes**: 不能产生：统一/同质/自动民主/自动独裁；也不能把大众政党=人民意志自动表达。反例：欧洲会员党/美国机器党/国大党/CPP 不同；政党与工会/教会/地方/庇护/媒体关系复杂；性别/族群/阶层差异；来源：Sarkar 1983；Guha 2018；Austin 1964；Kennedy 1999；Katznelson 2013。

## 37. formation.political.military-bureaucratic-authoritarianism（formation.political.military-bureaucratic-authoritarianism）

- **id**: formation.political.military-bureaucratic-authoritarianism

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-11；OZ-04；OZ-06；OZ-08；OZ-05；OZ-02
- **origin_cases**（4 项）

## origin_cases
- **case**: 巴西 1964/阿根廷 1966—73、1976—83：军方—技术官僚
- **region**: OZ-11
- **era_band**: B5
- **source**: Skidmore 1988; Collier & Collier 1991
- **note**: 反共/稳定/发展主义；镇压/审查（背景）

## origin_cases
- **case**: 韩国 1961/1980：军方—发展官僚—财阀
- **region**: OZ-02
- **era_band**: B5
- **source**: Amsden 1989; Haggard 1990
- **note**: 发展型威权；与拉美不同

## origin_cases
- **case**: 埃及/土耳其：军方—官僚—一党/威权（部分）
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; Mardin 1962
- **note**: 不同路径；不能统一

## origin_cases
- **case**: 巴基斯坦/孟加拉/尼日利亚/印尼：军方—官僚—选举中止（部分）
- **region**: OZ-04
- **era_band**: B5
- **source**: Falola & Heaton 2008; 相关研究
- **note**: 与拉美/东亚不同
- **required_concepts**: term.modern.democracy；term.modern.nationalism
- **appears_if**: military_institution_or_coup；economic_crisis_or_inflation；technocratic_bureaucracy；elite_or_foreign_support；election_or_constitution_suspended
- **forbidden_contexts**: 不得把军事—官僚威权倒投到20c前；不得把“军人=落后/贪腐/必然独裁”或“发展型威权=成功”本质化；不得忽略技术官僚/军队/本土精英/冷战/美国/资本/工会/学生/教会/政党/选举；不得设威权/稳定/支持率总分；镇压/审查/暴力只作背景条件，不展开细节
- **carrier_roles**: military_officers_or_juntas；technocratic_bureaucracy_or_planning_agency；domestic_elites_or_business_groups；foreign_patrons_or_advisers；excluded_parties_unions_students_churches
- **institution_types**: 军政府/国家安全机构；技术官僚/计划部/央行；咨询委员会/指定议会/司法；选举/政变/紧急法令机构
- **channel_types**: 政变/戒严/紧急法令；技术官僚/发展计划/通货膨胀政策；外国援助/投资；选举/公民投票/咨询
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（军政府/革命/制度法/技术官僚/秩序/发展等）命名；“官僚威权/军事威权/专制/法西斯”作分析并注明；不把“军人=落后/必然威权”
- **split_if**: 军内派系/技术官僚/文官/商界/教会/工会/学生冲突；选举安排/再民主化时间表
- **fuse_if**: 与经济危机/冷战/反共/发展主义/外资/技术官僚/选民/宪法设计结合
- **decline_if**: 经济危机/债务/通胀/丑闻/军内分裂/群众抗议/国际压力/再民主化
- **anachronism_guard**: 只在军队制度/政变、经济危机/通胀、技术官僚、精英/外国支持、选举/宪法中止等条件具备时生成；不得把20c前军人/凯撒/军阀倒投为“军事威权”；不得当作“现代化/发展成功”或纯“落后”；暴力/镇压只作背景条件；不设支持率/稳定/苦难总分
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 巴西 1964/阿根廷军方—技术官僚

## test_samples
- **era_band**: B5
- **region**: OZ-02
- **non_europe**: 是
- **expected**: positive
- **note**: 韩国 1961/1980 发展型威权

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 埃及/土耳其（不同路径）

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 巴基斯坦/孟加拉（部分）

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 尼日利亚军政（部分）
- **notes**: 不能产生：纯“落后/必然独裁”或“发展成功”；也不能自动生成民主/稳定。反例：巴西/阿根廷/韩国/埃及/土耳其/巴基斯坦/尼日利亚各异；军方—技术官僚—本土精英—冷战/美国—资本—工会—学生—教会关系复杂；再民主化路径不同；来源：Skidmore 1988；Collier & Collier 1991；Amsden 1989；Haggard 1990；Findley 2010。

## 38. formation.political.one-party-mass-organization（formation.political.one-party-mass-organization）

- **id**: formation.political.one-party-mass-organization

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-01；OZ-02；OZ-08；OZ-06；OZ-04
- **origin_cases**（4 项）

## origin_cases
- **case**: 苏联：布尔什维克—苏共—群众组织—媒体/教育
- **region**: OZ-07
- **era_band**: B5
- **source**: Kotkin 2001; Mazower 2012
- **note**: 革命—内战—一党—工业/collectivization（背景）

## origin_cases
- **case**: 中国：中共—群众组织—媒体/教育（1949 后）
- **region**: OZ-01
- **era_band**: B5
- **source**: Westad 2003; MacFarquhar & Fairbank 1991
- **note**: 土地改革—社会主义改造—一党；后续大跃进/文革须条件化

## origin_cases
- **case**: 加纳 CPP 一党化（1960—64）/土耳其 CHP 一党（1923—45）
- **region**: OZ-08
- **era_band**: B5
- **source**: Austin 1964; Findley 2010
- **note**: 独立/革命后一党—群众组织；不同路径

## origin_cases
- **case**: 印度国大党一党主导（1950s—60s，部分）
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Guha 2018
- **note**: 霸权政党/选举民主；非典型一党体制
- **required_concepts**: term.modern.socialism；term.modern.nationalism
- **appears_if**: revolutionary_or_independence_struggle；single_or_hegemonic_party；mass_organization_or_youth_women_org；state_media_or_public_education；land_reform_or_nationalization
- **forbidden_contexts**: 不得把一党—群众组织倒投到20c前；不得把一党当纯“意识形态/独裁”或纯“民族解放/现代化成功”；不得忽略群众组织/工会/妇女/青年/媒体/教育/社会服务/基层/派系/审查（只作背景条件）；不设支持率/组织度/政党总分；不得把一党制=“人民意志/极权”单一模板
- **carrier_roles**: party_leadership_or_politburo；mass_organizations_youth_women_unions；state_media_schools；local_cadres_or_committees；technical_bureaucracy_or_army
- **institution_types**: 单一/霸权政党；群众/青年/妇女/工会组织；国有/党营媒体/学校；基层组织/委员会/计划机构
- **channel_types**: 革命/独立斗争/战争；群众集会/媒体/教育；土地改革/国有化/计划；基层组织/会员/动员
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（党/群众组织/人民/民族/社会主义/革命等）命名；“一党制/群众动员/党国”作分析并注明；不把一党=纯独裁/纯民主
- **split_if**: 党内派系/军队/群众组织/工会/妇女/青年/地方/知识分子冲突；政策路线之争
- **fuse_if**: 与革命/独立/战争/土地改革/国有化/国家媒体/教育/冷战/发展主义结合
- **decline_if**: 经济危机/苏联解体/东欧转型/党内改革/群众抗议/外部压力
- **anachronism_guard**: 只在革命/独立斗争、单一/霸权政党、群众组织、国家媒体/教育、土地改革/国有化等条件具备时生成；不得把20c前绝对王权/一神教倒投为“一党制”；不得当作现代“极权主义/发展成功”单一模板；暴力/清洗/审查只作背景条件，不展开细节；不设支持率/党总分
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 苏联：一党—群众组织—国家媒体/教育

## test_samples
- **era_band**: B5
- **region**: OZ-01
- **non_europe**: 是
- **expected**: positive
- **note**: 中国 1949 后：中共—群众组织—土改/改造

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 加纳 CPP 一党化

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: partial
- **note**: 土耳其 CHP 一党（1923—45）

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: partial
- **note**: 印度国大党一党主导（非典型一党制）
- **notes**: 不能产生：纯“独裁/成功/极权”单一模板；也不能自动生成社会主义/民主/发展。反例：苏联/中国/加纳/土耳其/印度路径不同；群众组织/工会/妇女/青年/媒体/教育/基层/派系/清洗/审查复杂；独立后/革命后一党可与选举/群众组织/发展/民族主义结合；暴力/清洗只作背景条件；来源：Kotkin 2001；Westad 2003；MacFarquhar & Fairbank 1991；Austin 1964；Findley 2010；Sarkar 1983。

## 39. formation.global.ngo-human-rights-network（formation.global.ngo-human-rights-network）

- **id**: formation.global.ngo-human-rights-network

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-07；OZ-09；OZ-04；OZ-11；OZ-06；OZ-08；OZ-05
- **origin_cases**（4 项）

## origin_cases
- **case**: 大赦国际（1961，London）/人权观察（1978，New York）
- **region**: OZ-07
- **era_band**: B5
- **source**: Mazower 2012; Moyn 2010; 组织史
- **note**: 报告/公开信/媒体/成员网络；非“中立/普遍代表”

## origin_cases
- **case**: 拉美：母亲/人权NGO/真相—失踪者（1970s—80s）
- **region**: OZ-11
- **era_band**: B5
- **source**: Hayner 2001; de Brito et al. 2001
- **note**: 本地行动者/受害者/教会/国际NGO

## origin_cases
- **case**: 南亚/印度：人权/环境/妇女/达利特NGO（1970s—90s）
- **region**: OZ-04
- **era_band**: B5
- **source**: Guha & Martínez-Alier 1997; 相关研究
- **note**: 本地NGO/运动/法律/媒体

## origin_cases
- **case**: 非洲/中东：反种族隔离/人权/妇女NGO（部分）
- **region**: OZ-08
- **era_band**: B5
- **source**: Dubow 2014; 相关研究
- **note**: 与捐赠者/国际网络/主权/国家关系复杂
- **required_concepts**: term.modern.human-rights；term.modern.civil-society
- **appears_if**: transnational_advocacy_network；international_human_rights_law；travel_or_communication_infrastructure；donor_or_foundation_funding；local_activists_or_survivors
- **forbidden_contexts**: 不得把国际NGO当“自动救人/普遍道德/中立无政治/西方恩赐”；不得忽略NGO与本地运动/受害者/国家/主权/融资/议程设置/代表/精英/媒体关系；不设影响力/支持率/善恶总分；不得把NGO网络倒投到1945前；不得把“人权=西方/普遍”单一化
- **carrier_roles**: international_ngo_staff_or_volunteers；local_activists_or_survivors；donor_foundations_or_lawyers；journalists_or_academics；state_or_intergovernmental_officials
- **institution_types**: 国际/本地NGO；国际法/条约机构/法院；基金/捐赠网络；媒体/大学/法律援助
- **channel_types**: 报告/档案/证词；公开信/施压/游说；拘留观察/庭审/法律援助；网络/媒体/跨国倡议
- **claim_slots**: authority；obligation；wealth_labor；membership
- **naming_policy**: 以组织/当时话语（大赦国际/人权观察/母亲/人权委员会/本地NGO）命名；“跨国倡导网络/NGO/人权网络”作分析；不把NGO=自动中立/普遍代表
- **split_if**: 国际NGO与本地运动/受害者/政府/捐赠者/媒体冲突；南北议程/代表/语言/资金
- **fuse_if**: 与国际人权法/冷战/拉美/南非/妇女/酷刑/失踪者/环境/土著权利等结合
- **decline_if**: 资金削减/政府打压/声誉/本地批评/国际关注转移/9·11后反恐（后续）
- **anachronism_guard**: 只在跨国倡导网络、国际人权法/机制、交通通信、捐赠/基金会、本地行动者/受害者等条件具备时生成；不得把国际NGO倒投到1945前；不得当作自动救人/中立/普遍代表；不设善恶/影响力总分
- **test_samples**（5 项）

## test_samples
- **era_band**: B5
- **region**: OZ-07
- **non_europe**: 否
- **expected**: positive
- **note**: 大赦国际/人权观察（London/New York）

## test_samples
- **era_band**: B5
- **region**: OZ-09
- **non_europe**: 是
- **expected**: positive
- **note**: HRW/美国NGO

## test_samples
- **era_band**: B5
- **region**: OZ-11
- **non_europe**: 是
- **expected**: positive
- **note**: 拉美母亲/人权NGO

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度/南亚人权/环境/妇女NGO

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: partial
- **note**: 非洲反种族隔离/人权NGO
- **notes**: 不能产生：自动救人/中立/普遍代表/西方恩赐；也不能把NGO=社会运动本身。反例：国际NGO与本地运动/受害者/政府/捐赠者权力不对等；南北议程/代表/语言/资金；NGO可被国家/捐赠者/媒体利用；9·11后反恐转移（后续）；来源：Mazower 2012；Moyn 2010；Hayner 2001；Guha & Martínez-Alier 1997。

## 40. formation.modern.national-liberation-movement（formation.modern.national-liberation-movement）

- **id**: formation.modern.national-liberation-movement

## scope
- **allowed_era_bands**: B5
- **allowed_regions**: OZ-04；OZ-05；OZ-06；OZ-08；OZ-01；OZ-02；OZ-11
- **origin_cases**（4 项）

## origin_cases
- **case**: 印度：国大党—非暴力/群众运动—1947 独立
- **region**: OZ-04
- **era_band**: B5
- **source**: Sarkar 1983; Guha 2018; Jansen & Osterhammel 2017
- **note**: 多阶层/宗教/种姓/妇女/地方；非单一

## origin_cases
- **case**: 印度尼西亚/越南：民族主义—独立/反殖民（1945—54）
- **region**: OZ-05
- **era_band**: B5
- **source**: Reid 1988–93; Goscha 2016
- **note**: 日本占领/盟军/荷兰/法国；非单一

## origin_cases
- **case**: 埃及/阿尔及利亚：民族主义—独立（1950s—62）
- **region**: OZ-06
- **era_band**: B5
- **source**: Findley 2010; 相关研究
- **note**: 军方/宗教/左翼/农民/城市差异；战争只作背景条件

## origin_cases
- **case**: 加纳/肯尼亚：民族主义—独立（1957/1963）
- **region**: OZ-08
- **era_band**: B5
- **source**: Austin 1964; Adi 2018; 相关研究
- **note**: 泛非/部落/土地/白人定居者；不同路径
- **required_concepts**: term.modern.nationalism；term.modern.human-rights
- **appears_if**: colonial_or_occupation_rule；urban_or_rural_mass_grievance；nationalist_party_or_front；print_or_radio_network；international_charter_or_solidarity
- **forbidden_contexts**: 不得把民族解放运动当单一/统一/纯暴力/纯非暴力/纯民族主义；不得忽略多阶层/多族群/宗教/女性/农民/工人/流亡/国际/外部强权/内部冲突；不设支持率/解放总分；不得把暴力/镇压/恐怖细节展开；不把反殖民民族主义=“恐怖主义”或“纯正义”；不得把独立/建国当自动民主
- **carrier_roles**: nationalist_party_or_front；urban_workers_or_middle_class；peasants_or_tribal_groups；students_or_women_or_exiles；print_radio_or_school_teachers
- **institution_types**: 民族主义政党/阵线；工会/农会/学生/妇女组织；报刊/广播/学校；流亡/国际网络/临时政府
- **channel_types**: 群众动员/抗议/罢工/请愿；印刷/广播/教育；谈判/国际论坛/联合国；战斗/地下/流亡（只作背景条件）
- **claim_slots**: authority；obligation；wealth_labor；family_gender；membership
- **naming_policy**: 以当时/当地话语（独立/自决/解放/民族/自治/祖国/革命等）命名；“民族解放运动/反殖民民族主义”作分析；须写本地语言/术语/翻译链；不把“民族”当单一
- **split_if**: 民族主义内部（改良/革命/非暴力/武装/宗教/社会主义/族群/妇女/学生）；与殖民政府/本地盟友/他国/国际组织关系
- **fuse_if**: 与反殖民/自决/国际法/不结盟/泛非/泛阿/社会主义/工会/农民运动结合
- **decline_if**: 殖民镇压/妥协/独立后分裂/内战/外部强权；或独立成功但威权/冲突（后续）
- **anachronism_guard**: 只在殖民/占领、城乡群众不满、民族主义政党/阵线、报刊/广播、国际宪章/团结等条件具备时生成；不得把19c/战前“民族解放”倒投到20c前；不得当作统一/自动成功/纯正义；暴力/镇压只作背景条件，不展开细节；不设支持率/解放总分
- **test_samples**（4 项）

## test_samples
- **era_band**: B5
- **region**: OZ-04
- **non_europe**: 是
- **expected**: positive
- **note**: 印度国大党/非暴力/独立

## test_samples
- **era_band**: B5
- **region**: OZ-05
- **non_europe**: 是
- **expected**: positive
- **note**: 印尼/越南民族主义

## test_samples
- **era_band**: B5
- **region**: OZ-06
- **non_europe**: 是
- **expected**: positive
- **note**: 埃及/阿尔及利亚民族主义

## test_samples
- **era_band**: B5
- **region**: OZ-08
- **non_europe**: 是
- **expected**: positive
- **note**: 加纳/肯尼亚民族主义
- **notes**: 不能产生：统一/自动成功/纯正义/纯暴力或纯非暴力；也不能把独立/建国当自动民主。反例：印度/印尼/越南/埃及/阿尔及利亚/加纳/肯尼亚路径不同；多阶层/族群/宗教/女性/学生/农民/工人/国际/外部强权；独立后分裂/内战/威权（后续）；暴力/镇压只作背景条件、不展开细节；来源：Sarkar 1983；Guha 2018；Jansen & Osterhammel 2017；Reid 1988–93；Goscha 2016；Austin 1964；Adi 2018。

