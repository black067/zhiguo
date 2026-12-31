# 蒙古帝国 · seat.inner-asia.mongol-empire

- 编号：seat.inner-asia.mongol-empire
- 入局年：1206
- 起始年：1206；主盘终年 1900
- 该席全部可入局年（号表）：1206（本文件为其中 1206 年）
- 来源条数：9
- 原文字数（汉字，含全部字段）：约 21,628
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.inner-asia.mongol-empire
- **dossier_ref**: dossier.inner-asia.mongol-empire
- **area_era_ref**: OZ-03-B3
- **start_year**: 1206
- **entry_year**: 1206
- **entry_period**: E6

## arena
- **forums**（3 项）

### venue.mongol.kuriltai
- **id**: venue.mongol.kuriltai
- **name**: 忽里台（大聚会）
- **note**: 推举大汗、决定征伐与分封；由黄金家族、那颜、功臣与近臣参与，不是全民议会，也不是现代票决。

### venue.mongol.ordo
- **id**: venue.mongol.ordo
- **name**: 斡耳朵（大汗—后妃帐廷）
- **note**: 日常决策、觐见、分封与使节往来；后妃掌斡耳朵/营帐，近臣与怯薛传递信息。

### venue.mongol.relay
- **id**: venue.mongol.relay
- **name**: 站赤（驿路）
- **note**: 1206年后随扩张设置；传递诏令/军情、供给使节，也服务商队与往来人员。
- **vetoes**（2 项）

### vetoes
- **who**: 黄金家族/忽里台
- **note**: 大汗继位须经忽里台推举；缺席或反对可致争位（如1259—1264）。

### vetoes
- **who**: 千户那颜与怯薛
- **note**: 大汗命令须经那颜征发、怯薛/必阇赤传达；不合作会拖延或走样。
- **ruling_coalition**（5 项）

## 成吉思汗（铁木真）与黄金家族
- **name**: 成吉思汗（铁木真）与黄金家族
- **role**: 大汗/系谱核心；主持分封与征伐

## 那可儿（伴当）/功臣与千户那颜
- **name**: 那可儿（伴当）/功臣与千户那颜
- **role**: 军事—行政执行者；统率千户、征收兵役

## 怯薛（护卫军）
- **name**: 怯薛（护卫军）
- **role**: 大汗近卫/人质—近侍；轮值宿卫，后成为官员来源

## 萨满/别乞与必阇赤
- **name**: 萨满/别乞与必阇赤
- **role**: 天神祭仪/口传札撒与文书（后期畏兀儿字蒙文）

## 归附的突厥—蒙古诸部与牧户
- **name**: 归附的突厥—蒙古诸部与牧户
- **role**: 兵源、驿役与牧业基础
- **initial_goal_cluster_refs**: goal.mongol.order
- **initial_current_refs**: current.mongol.tengri-mandate；current.mongol.jasaq-order
- **in_force_policies**: clause.mongol.thousand；clause.mongol.keshig
- **actor_refs**: actor.mongol.khanate；actor.mongol.keshig；actor.mongol.noyan；actor.mongol.pastoralists；actor.mongol.merchants；actor.mongol.clergy

## entry_card
- **who_rules**: 成吉思汗（铁木真）于1206年在斡难河源忽里台上被拥立为大汗；以黄金家族—那可儿/千户那颜—怯薛统合草原诸部。
- **promise**: 以千户—怯薛重组部众、以札撒约束旧部，止息草原仇杀与私掠；以战利品、牧场分封与互市回报追随者。
- **who_waits_for_failure**: 未获实权的旧部贵族与林中百姓；被压制的萨满/别乞势力；南邻金与西夏；丝路商团与花剌子模（尚未直接往来，但商路利益相关）。
- **debts**: 千户那颜与怯薛的忠诚需持续的分封、战利品与属民回报；对归附部众的牧地、水源与安全承诺；对商路/使节的保护承诺（后续扩展的条件）
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.mongol.pastoral
- **note**: 草原牧业与人口承载有限；大汗需以战利品、互市与被征服农耕区补给，不能只靠草原自给。

### bottlenecks
- **fact**: fact.mongol.kuriltai
- **note**: 千户编组打乱旧部族；忽里台/黄金家族共治，继承与分封易生争端（1206年后通天巫与旧贵族冲突、1259—1264争位）。

### bottlenecks
- **fact**: fact.mongol.neighbors
- **note**: 1206年蒙古仅据草原；金、西夏、乃蛮/蔑儿乞残部与西部商路构成外部压力，战争胜负决定封赏能否持续。
- **undercurrents**: 长生天命与成吉思汗系谱（腾格里—黄金家族）；札撒—千户新秩序（大汗法令/习惯）；萨满/天神祭仪与地方神祇；护商与掠夺之间的张力
- **paths**: 南征西夏/金，取得农耕区、工匠与税源；西通畏兀儿/花剌子模商路，保护商队与使节；以千户—怯薛—站赤巩固草原；联姻/盟约吸纳乃蛮、克烈、蔑儿乞残部与林中百姓
- **regions**: OZ-03；SR-03-01
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1206
- **end_year**: 1260
- **label**: 大汗国整合期（1206—1260）
- **note**: W2 试点以1206年入场、至1260年忽必烈/阿里不哥争位前为大汗国整合期；此后元朝与诸汗国并立另见继任/扩展。

## visibility
- **default**: court
- **note**: 大汗廷/忽里台决策；千户那颜与怯薛传达；牧户口传札撒/部族记忆；被征服地区以诏令、牌符与驿传。
- **composite_note**: 真实政体、人物、制度为主：1206年忽里台推举成吉思汗、千户—怯薛—札撒、对金/西夏/花剌子模的战争均有据。入场卡的“承诺/瓶颈/潜流”为据史料重建的处境复合，不是当事人原话；千户数、人口、怯薛员额、札撒条文有争议，均以约数/争议标注。
- **evidence**（4 项）

## ev.mongol.1206
- **id**: ev.mongol.1206
- **statement**: 1206年铁木真在斡难河源忽里台被拥立为成吉思汗；整顿千户/怯薛，颁布札撒。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols (trans. de Rachewiltz)；Atwood, Encyclopedia of Mongolia and the Mongol Empire
- **date**: 1206
- **place**: 斡难河源（蒙古高原）
- **uncertain**: 忽里台规模、千户数（约95，一说95个千户/万户单位）与札撒的成文程度有争议；《秘史》成书/口传年代亦有争议。

## ev.mongol.keshig
- **id**: ev.mongol.keshig
- **statement**: 成吉思汗设置怯薛（护卫军），以千户/百户/十户那颜子弟入卫，轮值宿卫并充近侍；后扩编至万余人。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood, Encyclopedia of Mongolia and the Mongol Empire
- **uncertain**: 1206年怯薛员额（《秘史》载一万）与“入质/近侍”功能的制度细节有争议，取约数。

## ev.mongol.conquest
- **id**: ev.mongol.conquest
- **statement**: 1209年西夏称臣、1211—1215年攻金、1219—1221年西征花剌子模；征程伴随屠城、掠夺、工匠迁徙与交通驿传的建立。
- **evidence_status**: attested
- **source_refs**: Juvaini, The History of the World-Conqueror；Rashid al-Din, Jami al-Tawarikh；Morgan, The Mongols
- **uncertain**: 破坏规模/人口损失数字争议大；本包不写具体伤亡数。

## ev.mongol.composite
- **id**: ev.mongol.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据史料重建的复合处境；非成吉思汗原话。
- **evidence_status**: composite
- **source_refs**: Atwood, Encyclopedia of Mongolia and the Mongol Empire；Morgan, The Mongols
- **disputes**（3 项）

## dispute.mongol.thousand
- **id**: dispute.mongol.thousand
- **question**: 1206年千户编制是否一次完成、是否“95千户”？
- **positions**: 《秘史》/《史集》系统计与后出研究对千户数、万户单位与人口估计差异大；有“95千户”与后来增置/重编诸说。
- **note**: 本包用“约95千户（1206年，后增）”并标争议；不作精确人口断言。

## dispute.mongol.jasaq
- **id**: dispute.mongol.jasaq
- **question**: “札撒”是否为成文法典？
- **positions**: 志费尼/拉施特等称有成吉思汗札撒，但原文不存；一说主要为口传习惯+大汗令，后世援引为重构。
- **note**: 本包将札撒写为“法令/习惯、成文程度有争议”，不当作现代成文宪法。

## dispute.mongol.religion
- **id**: dispute.mongol.religion
- **question**: 蒙古“宗教宽容”如何评价？
- **positions**: 大汗对佛道/伊斯兰/景教等免除赋役、护持寺院，同时也有毁寺、强制改宗、宗教辩论与偏袒；不能等同现代多元主义。
- **note**: 本包在 tradition.mongol.clergy 与 H 中保留条件与暴力面向。

## composite_mark
- **type**: mixed
- **reason**: 真实政体/人物/制度为主；入场处境（承诺/瓶颈/潜流）与部分行动者边界为据史料重建的复合处境，不是原话。
- **attested_part**: 1206年忽里台、千户—怯薛—札撒、站赤、对金/西夏/花剌子模战争、诸汗国继任。
- **composite_part**: 入场卡的承诺/瓶颈/潜流；千户数/人口/怯薛员额的约数与“复合处境”表述。
- **source_confidence**: medium
- **notes**: W2 试点（v8-writer-eastasia）。规则读取：policies（在行）→ clauses；policyTemplates→policy；goalClusters.claims[].genealogy.program_refs；obligation→relation.mongol.pastoral。

## 档案与史料说明（dossier）

- **id**: dossier.inner-asia.mongol-empire

## names
- **endonym**: 大蒙古国（Yeke Mongγol Ulus）
- **exonyms**: 蒙古帝国；Mongol Empire；鞑靼/塔塔儿（拉丁/伊斯兰/汉文文献的泛称或异称，含混）；黑鞑靼/白鞑靼（宋人异称）
- **period**: 1206—1260/1271（大汗国至元代；伊利汗/金帐/察合台诸汗国延续更久）

## composite_mark
- **type**: mixed
- **reason**: 真实政体/人物/制度为主；入场处境、部分行动者边界与“草原—定居”概括为据证复合；不虚构统治者。
- **attested_part**: 1206年忽里台、千户—怯薛—札撒、站赤、对金/西夏/花剌子模战争、诸汗国继任与史料/考古。
- **composite_part**: 入场卡的承诺/瓶颈/潜流；千户数、人口、怯薛员额与部分仪式细节的约数/推断。
- **real_name_status**: attested
- **composite_provenance**: 据《蒙古秘史》、志费尼《世界征服者史》、拉施特《史集》、汉文《元史》及现代研究（Morgan、Allsen、Atwood、Jackson、May）；入场处境复合由这些史料重建，数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话与心理；对千户数、札撒条文、忽里台人数、伤亡数等以约数/争议标注。征服暴力（屠城、掠夺、奴役、强制迁徙）在冲突与 H 中保留，不浪漫化也不本质化。
- **region_refs**: OZ-03；SR-03-01
- **production_facts**: fact.mongol.pastoral；fact.mongol.kuriltai；fact.mongol.neighbors；fact.mongol.relay；fact.mongol.steppe-unified；fact.mongol.khan-authority；fact.mongol.merchants-protected；fact.mongol.old-lineage-resistance；fact.mongol.pastoral-overstretch；fact.mongol.settled-clergy；fact.mongol.conquered-settled
- **relation_instances**: relation.mongol.pastoral；relation.mongol.tribute；relation.mongol.artisan；relation.mongol.caravan
- **tradition_refs**: tradition.mongol.tengri；tradition.mongol.jasaq；tradition.mongol.genealogy；tradition.mongol.clergy
- **actor_refs**: actor.mongol.khanate；actor.mongol.keshig；actor.mongol.noyan；actor.mongol.pastoralists；actor.mongol.merchants；actor.mongol.clergy
- **institution_refs**: institution.mongol.thousand；institution.mongol.keshig；institution.mongol.yam；institution.mongol.kuriltai
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 草原本部牧户/千户那颜 vs 被征服定居农耕—城市人口（华北、中亚、波斯）
- **note**: 前者以畜牧—兵役—分封组织；后者以户籍/税籍、工匠、驿役与地方精英合作治理。被征服区并非同质，伊利汗、金帐、察合台、元走向不同。
- **evidence**: 志费尼/拉施特/《元史》；Paper? no — Morgan/Allsen；本包用 fact.mongol.tribute 与 historical accounts。

## internal_differences
- **cleavage**: 蒙古—突厥诸部（乃蛮、克烈、蔑儿乞、塔塔儿、汪古等）与西部突厥/畏兀儿/粟特商民
- **note**: 1206年“蒙古”是政治联盟而非单一族群；语言、宗教（腾格里/萨满、佛教、景教、伊斯兰）、习俗并存。
- **evidence**: 《秘史》部族谱系；Atwood；Golden。

## internal_differences
- **cleavage**: 黄金家族/那颜/怯薛 vs 普通牧户与被征服者
- **note**: 分封、战利品份额与赋役承担不均；被征服者/驱口/匠户处境更被动；女性在后妃斡耳朵/营帐管理与联姻中有位置，但史料多经男性精英记录。
- **evidence**: 《秘史》/《史集》；quriltai/ordo。

## internal_differences
- **cleavage**: 宗教多元与大汗护持的条件性
- **note**: 萨满/腾格里为宫廷祭仪；佛/道/景教/伊斯兰/犹太等在征服后被护持或征税/辩论；护持以忠诚、祈福、政治用途为条件，不是现代世俗主义。
- **evidence**: 成吉思汗与忽必烈时期诏令；1258佛道辩论；Juvaini/Rashid al-Din。
- **conflicts**（4 项）

## conflict.mongol.shaman
- **id**: conflict.mongol.shaman
- **when**: 约1206—1209
- **between**: 成吉思汗/黄金家族 vs 通天巫帖卜腾格里与旧部萨满/贵族
- **issue**: 萨满/别乞以神意挑战大汗权威；旧部贵族抗拒千户编组与集权。
- **outcome**: 据《秘史》，帖卜腾格里被杀；千户/怯薛进一步集中大汗权威，但萨满/系谱仍是大汗正当化的一部分。
- **evidence_status**: debated
- **note**: 《秘史》多经口传/后世整理，事件细节/年代有争议。

## conflict.mongol.jin-xia
- **id**: conflict.mongol.jin-xia
- **when**: 1209—1234
- **between**: 蒙古 vs 西夏/金
- **issue**: 贡赋、互市、边防与征服；1211—1215攻金、1234灭金；西夏1209称臣、1227被灭。
- **outcome**: 蒙古取得华北农耕区、工匠、税源与驿路；伴随屠城、迁徙与赋役负担。
- **evidence_status**: attested
- **note**: 《秘史》《金史》《元史》；破坏规模争议。

## conflict.mongol.khwarazm
- **id**: conflict.mongol.khwarazm
- **when**: 1218—1221
- **between**: 蒙古 vs 花剌子模
- **issue**: 讹答剌商队被杀事件与使节受辱；商路安全/贡赋。
- **outcome**: 布哈拉、撒马尔罕、玉龙杰赤等遭攻破/屠城/毁坏；中亚绿洲纳入蒙古统治（后为察合台/伊利汗等）。
- **evidence_status**: attested
- **note**: Juvaini/Rashid al-Din；伤亡/城市破坏数字争议。

## conflict.mongol.succession
- **id**: conflict.mongol.succession
- **when**: 1259—1264
- **between**: 忽必烈 vs 阿里不哥（黄金家族/诸部）
- **issue**: 大汗继承须经忽里台；蒙哥1259卒后两处忽里台各自推举，诸汗国支持不同。
- **outcome**: 1264阿里不哥降；大汗国实际分裂为元/伊利汗/金帐/察合台，忽里台共识难以维持。
- **evidence_status**: attested
- **note**: 《元史》；Allsen/Morgan/Jackson。
- **external_links**（7 项）

## 欧亚草原迁徙—征服
- **ref**: NET-05
- **name**: 欧亚草原迁徙—征服
- **note**: 蒙古扩张是 NET-05 的核心节点；骑兵—部落联盟—站赤；被征服者与逃难者承担。

## 欧亚丝路—草原商道
- **ref**: NET-02
- **name**: 欧亚丝路—草原商道
- **note**: 护商/使节/驿传与商队；绿洲城市与回回/畏兀儿商人；丝绸、马匹、银、工匠、宗教、技术、疫病。

## 知识—技术传播带
- **ref**: NET-11
- **name**: 知识—技术传播带
- **note**: 工匠迁徙、译书、火药/印刷/天文/医学；13—14世纪欧亚交流。

## 生态—疾病—资源边疆
- **ref**: NET-12
- **name**: 生态—疾病—资源边疆
- **note**: 黑死病经欧亚商路/驿传传播（14世纪）；草原生态与疫病。

## 金/西夏/宋/华北农耕区
- **ref**: OZ-01
- **name**: 金/西夏/宋/华北农耕区
- **note**: 被征服定居区：税籍、工匠、驿役、儒学/佛道/汉地官僚。

## 花剌子模/伊利汗/西亚
- **ref**: OZ-06
- **name**: 花剌子模/伊利汗/西亚
- **note**: 中亚—波斯绿洲城市、伊斯兰学术、商人；1258巴格达。

## 金帐汗国/东欧
- **ref**: OZ-07
- **name**: 金帐汗国/东欧
- **note**: 1235—1242拔都西征；钦察草原/罗斯诸公国/金帐汗国。
- **succession_graph**（6 项）

## succession_graph
- **from**: 成吉思汗
- **to**: 窝阔台
- **year**: 1229
- **type**: 忽里台推举
- **note**: 1227年成吉思汗卒；1229年忽里台推举窝阔台；拖雷监国时期。
- **condition**: 黄金家族/那颜共识；战功与封地。

## succession_graph
- **from**: 窝阔台
- **to**: 贵由
- **year**: 1246
- **type**: 忽里台推举
- **note**: 1241年窝阔台卒；乃马真后称制；1246年忽里台推举贵由。
- **condition**: 后妃/宗王/那颜协商；1241—1246政局。

## succession_graph
- **from**: 贵由
- **to**: 蒙哥
- **year**: 1251
- **type**: 忽里台推举（拖雷系夺权）
- **note**: 贵由1248卒；1251年蒙哥被推举大汗，术赤/察合台系部分宗王反对。
- **condition**: 拖雷系与拔都等支持；黄金家族内部分裂。

## succession_graph
- **from**: 蒙哥
- **to**: 忽必烈 / 阿里不哥
- **year**: 1260
- **type**: 争位/分裂
- **note**: 1259年蒙哥卒于四川；1260年忽必烈与阿里不哥各自称汗，1264阿里不哥降。
- **condition**: 两处忽里台/诸汗国支持不同；大汗国实际分裂。

## succession_graph
- **from**: 忽必烈
- **to**: 元
- **year**: 1271
- **type**: 建国号/征服
- **note**: 1271年建国号“大元”；1279年灭南宋；保留蒙古大汗名义与藏传佛教护持。
- **condition**: 中原征服、汉地官僚与蒙古/色目/汉人等级；诸汗国不皆承认。

## succession_graph
- **from**: 元
- **to**: 明/北元
- **year**: 1368
- **type**: 被逐/北迁
- **note**: 1368年明军入大都，元廷北迁为北元；蒙古诸部与明长期和战/互市。
- **condition**: 红巾军起义、地方割据与财政—军事崩溃。
- **seat_refs**: seat.inner-asia.mongol-empire
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B3
- **current_ref**: current.mongol.tengri-mandate
- **note**: 1206年忽里台后至诸汗国；大汗以长生天/黄金家族系谱正当化，后与藏传佛教结合（16世纪后不提前）。

## currents_by_era
- **era**: B3
- **current_ref**: current.mongol.jasaq-order
- **note**: 千户—怯薛—札撒秩序；后世援引成吉思汗札撒为祖制，实际执行依赖那颜/官府。

## currents_by_era
- **era**: B3（1215后）
- **current_ref**: current.mongol.clergy-protection
- **note**: 征服定居地区、取得僧道/教士后渐成；入场1206年条件未满足（appears_if: mongol.settled.clergy=false），不自动生成。
- **sources**（9 项）

## The Secret History of the Mongols（《蒙古秘史》），trans. Igor de Rachewiltz (Brill, 2004)
- **label**: The Secret History of the Mongols（《蒙古秘史》），trans. Igor de Rachewiltz (Brill, 2004)
- **type**: primary
- **note**: 蒙古口传/畏兀儿蒙文成书、后世汉文音写；记1206年忽里台、千户/怯薛、成吉思汗系谱；年代/细节有争议。

## Ata-Malik Juvaini, The History of the World-Conqueror, trans. J. A. Boyle (Harvard University Press, 1958)
- **label**: Ata-Malik Juvaini, The History of the World-Conqueror, trans. J. A. Boyle (Harvard University Press, 1958)
- **type**: primary
- **note**: 伊利汗国波斯文官；对蒙古征服/花剌子模/中亚城市有第一手（带立场）记述。

## Rashid al-Din, Jami al-Tawarikh (Compendium of Chronicles), trans. W. M. Thackston (Harvard University, 1998–99)
- **label**: Rashid al-Din, Jami al-Tawarikh (Compendium of Chronicles), trans. W. M. Thackston (Harvard University, 1998–99)
- **type**: primary
- **note**: 伊利汗国宰相主持；各族系谱、部族与制度；成书较晚、有宫廷立场。

## Christopher P. Atwood, Encyclopedia of Mongolia and the Mongol Empire (Facts on File, 2004)
- **label**: Christopher P. Atwood, Encyclopedia of Mongolia and the Mongol Empire (Facts on File, 2004)
- **type**: secondary
- **note**: 制度/人物/部族/事件条目；千户、怯薛、札撒、站赤与诸汗国研究综述。

## David Morgan, The Mongols (Blackwell, 1986/2007)
- **label**: David Morgan, The Mongols (Blackwell, 1986/2007)
- **type**: secondary
- **note**: 蒙古帝国政治—社会—制度通论；对“野蛮/和平贸易”两种简化均有批评。

## Thomas T. Allsen, Culture and Conquest in Mongol Eurasia (Cambridge University Press, 2001)
- **label**: Thomas T. Allsen, Culture and Conquest in Mongol Eurasia (Cambridge University Press, 2001)
- **type**: secondary
- **note**: 蒙古帝国的知识、技术、物资与人员跨欧亚流动。

## Peter Jackson, The Mongols and the Islamic World: From Conquest to Conversion (Yale University Press, 2017)
- **label**: Peter Jackson, The Mongols and the Islamic World: From Conquest to Conversion (Yale University Press, 2017)
- **type**: secondary
- **note**: 蒙古与伊斯兰世界；征服、统治、改宗与史料批判。

## Timothy May, The Mongol Empire (Edinburgh University Press, 2018)
- **label**: Timothy May, The Mongol Empire (Edinburgh University Press, 2018)
- **type**: secondary
- **note**: 蒙古帝国兴起、制度与继承；千户/忽里台/札撒综述。

## 《元史》（明初宋濂等修）
- **label**: 《元史》（明初宋濂等修）
- **type**: primary
- **note**: 元朝制度/人物/战争；明朝史臣立场；对蒙古早期细节有限。；成书/年代待考；W11 书目补全
- **evidence**（4 项）

## ev.mongol.dossier.1206
- **id**: ev.mongol.dossier.1206
- **statement**: 1206年铁木真在斡难河源被拥立为成吉思汗，建大蒙古国；以千户/怯薛/札撒重组草原。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；May 2018
- **date**: 1206
- **place**: 蒙古高原斡难河源
- **uncertain**: 千户数、忽里台参与者、札撒条文有争议。

## ev.mongol.dossier.conquest
- **id**: ev.mongol.dossier.conquest
- **statement**: 1211—1215攻金、1219—1221西征花剌子模、1234灭金、1258灭阿拔斯哈里发、1279灭南宋；征服与欧亚整合并存。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Morgan 1986；Jackson 2017
- **uncertain**: 伤亡/城市破坏/人口损失数字争议大。

## ev.mongol.dossier.tolerance
- **id**: ev.mongol.dossier.tolerance
- **statement**: 大汗对佛/道/景教/伊斯兰等教士/寺院有免赋与护持，也有毁寺、强制改宗/宗教辩论；以政治忠诚/祈福/征税为条件。
- **evidence_status**: debated
- **source_refs**: Juvaini；Rashid al-Din；Jackson 2017
- **uncertain**: “宗教宽容”一词为后世概括；不能等同现代多元/世俗。

## ev.mongol.dossier.composite
- **id**: ev.mongol.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据史料的分析概括；部分基层数字/仪式细节为推断/复合。
- **evidence_status**: composite
- **source_refs**: Atwood 2004；Morgan 1986
- **disputes**（3 项）

## dispute.mongol.dossier.population
- **id**: dispute.mongol.dossier.population
- **question**: 1206年蒙古人口/兵力估计？
- **positions**: 学界对蒙古高原人口（约百万级）与可动员兵力（数万—十余万）估计差异大；千户数/户数无确证。
- **note**: 本包只给约数并标“试点估算/争议”，不将数字当确证。

## dispute.mongol.dossier.destruction
- **id**: dispute.mongol.dossier.destruction
- **question**: 蒙古征服的破坏与欧亚整合如何权衡？
- **positions**: Juvaini/汉文史料记屠城/毁城/人口损失；Allsen/Morgan 等强调跨欧亚交流/制度；数字与因果评价争议。
- **note**: 本包并列暴力与交流，不写“野蛮桎梏”或“和平天堂”。

## dispute.mongol.dossier.jasaq
- **id**: dispute.mongol.dossier.jasaq
- **question**: 札撒的成文性与内容？
- **positions**: 志费尼/拉施特提及札撒；原文不存；或为口传习惯+大汗令，后世重构。
- **note**: 本包 tradition.mongol.jasaq 明确标注。
- **source_confidence**: medium
- **recorded_by**（5 项）

## recorded_by
- **who**: 《蒙古秘史》的口传/成书者
- **perspective**: 黄金家族/蒙古贵族视角；重成吉思汗系谱与功业；非中立。

## recorded_by
- **who**: 志费尼（Juvaini）
- **perspective**: 伊利汗国波斯文官；对蒙古征服有批判也有美化；熟悉中亚/伊朗。

## recorded_by
- **who**: 拉施特（Rashid al-Din）
- **perspective**: 伊利汗国宰相/波斯—蒙古宫廷；整理各族系谱；成书较晚。

## recorded_by
- **who**: 《元史》明初史臣
- **perspective**: 明朝史官；对元朝制度/蒙古统治有批判立场。

## recorded_by
- **who**: 现代考古/碑铭/文书研究者
- **perspective**: 利用碑铭、文书、考古与多语史料；对数字/年代/破坏规模有争议。
- **silences**（3 项）

## silences
- **who**: 被征服城市/农耕区的平民、工匠、妇女、儿童与被奴役者
- **what**: 屠城、掠夺、强制迁徙、奴役、疫病与饥荒的亲历
- **why**: 多只存征服者/波斯/汉文史官的间接记载；受害者自述极少。
- **evidence_status**: inferred
- **recorded_by**: Juvaini；Rashid al-Din；《元史》
- **perspective**: 征服者/宫廷史官/后世编纂者
- **note**: 本包以 H/冲突保留暴力，不把受害者只当背景或数字。

## silences
- **who**: 普通牧户、女性、家内奴（驱口）与驿户
- **what**: 日常放牧、婚配、劳役、逃亡与抵抗
- **why**: 口传/文书多聚焦大汗/那颜/战事；平民自我表述少。
- **evidence_status**: inferred
- **recorded_by**: 《秘史》的贵族视角；后世研究
- **perspective**: 宫廷/贵族史官与外部观察者
- **note**: 以千户/驿役/牧业事实与推断补足，已标推断。

## silences
- **who**: 被征服农耕区未入册/逃亡人口
- **what**: 税籍/清册之外的人口与流动
- **why**: 清册/税籍只计可征者；逃亡/隐匿者不入账。
- **evidence_status**: debated
- **recorded_by**: 元朝/伊利汗税吏与史书
- **perspective**: 征税者/行政文书
- **note**: 本包不把册籍数当总人口。
- **silences_note**: 以上沉默是史料结构问题，不代表这些群体“无历史”；本包在 relation/H/actor 中以推断与承担者方式写入。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“必然征服”：1206年只是草原统一；对金/西夏/花剌子模的战争取决于继承、封赏、商路摩擦与对手选择。
- **status**: counterfactual
- **note**: 若分封/继承冲突提前或商路冲突升级，可能提前分裂或改变扩张方向。

## counterfactual_marks
- **mark**: 不写“必然宗教宽容/必然融合”：护持/排拒/改宗取决于大汗与地方教士/税吏/政治条件。
- **status**: counterfactual
- **must_not_collapse**: 不能把蒙古帝国写成“野蛮/单纯征服者”或“和平贸易天堂”：征服暴力（屠城、掠夺、奴役、强制迁徙）与欧亚整合/制度并存。；不能把千户—怯薛写成现代常备军/官僚制；它们依赖那颜/牧户、分封与人身效忠。；不能把“宗教宽容”等同现代多元/世俗主义；大汗护持以政治忠诚、祈福、税收/劳役为条件，亦有毁寺/改宗/辩论。；不能把被征服农耕区写成被动背景：税籍、工匠、驿传与地方精英合作是帝国运转条件。；不能把元/伊利汗/金帐/察合台/大汗国写成单一集权帝国；1260后实际分裂。；不能把“蒙古”当自古单一民族；1206年是蒙古—突厥诸部的政治联盟。
- **key_debates**（4 项）

## key_debates
- **debate**: 千户数目与1206年蒙古人口/兵力
- **positions**: 95千户说/后增说；人口百万级、兵力数万—十余万等估计；无确数。
- **note**: 本包用约数/试点估算。

## key_debates
- **debate**: 札撒是否成文法典
- **positions**: 成文/口传+大汗令/后世重构；原文不存。

## key_debates
- **debate**: 征服破坏 vs 欧亚整合
- **positions**: 破坏/人口损失 vs 交流/制度/贸易；数字与评价争议；本包并列两者。

## key_debates
- **debate**: “宗教宽容”评价
- **positions**: 护持/免赋 vs 毁寺/强制/偏袒；条件性而非现代多元。
- **sensitivity_notes**: 征服中的屠城、掠夺、奴役、强制迁徙、性暴力在史料有载；本包不细写暴行细节，保留承担者、两档叙述与“不可浪漫化”的约束。；避免“蒙古=残暴游牧/野蛮”“伊斯兰=好战/铁板”等刻板；也避免把蒙古写成全民/全族意志。；宗教/民族/性别：史料多经男性贵族/宫廷史官记录；本包标明沉默与视角。
- **avoid_list**: “蒙古=野蛮/鞑靼桎梏/黄祸”本质化叙述；“游牧=无国家/无文字/无历史”或“草原=空白”；“成吉思汗/大汗=全知天才”个人英雄论；把现代民族国家/国界（蒙古国/中国/哈萨克斯坦等）套用到1206—1260；把“宗教宽容”当现代世俗主义/多元主义；把征服伤亡当作猎奇数字；以“和平贸易”抹去暴力
- **notes**: W2 席位档案；真实为主、复合标注；人物细节与史实核验留 W3/W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.mongol.steppe-unified**: 是
- **fact.mongol.khan-authority**: 是
- **fact.mongol.merchants-protected**: 是
- **fact.mongol.old-lineage-resistance**: 否
- **fact.mongol.pastoral-overstretch**: 否
- **fact.mongol.settled-clergy**: 否
- **fact.mongol.conquered-settled**: 否
- **actors**（6 项）

## actor.mongol.khanate
- **id**: actor.mongol.khanate
- **name**: 成吉思汗与黄金家族（大汗廷）
- **archetype**: ruling_coalition

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.pastoral；relation.mongol.tribute
- **identity**: 大汗—黄金家族—宗王
- **org**: 大汗斡耳朵/忽里台
- **resources**: 草原牧户与畜群（千户编制）；怯薛与军队；战利品/贡赋/被征服工匠；长生天命/系谱正当性；札撒/诏令

### organization
- **type**: 大汗廷—黄金家族联盟
- **reach**: 蒙古高原诸部；1206后向金/西夏/中亚扩张
- **note**: 非现代官僚国家；依赖那颜/怯薛/分封。
- **channels**（4 项）

### 忽里台（推举/大政）
- **name**: 忽里台（推举/大政）

### 札撒/大汗诏令
- **name**: 札撒/大汗诏令

### 站赤/使节
- **name**: 站赤/使节

### 萨满/祭天仪式
- **name**: 萨满/祭天仪式
- **exit_options**: 战败/被废/部众离散；继承争议中失位（1260—1264）
- **venues**: venue.mongol.kuriltai；venue.mongol.ordo
- **demands**: 诸部服从千户编制、提供兵役/驿役；纳贡/入质/提供工匠与物资；保护商路/使节（对商团与邻境）
- **red_lines**: 背叛大汗/私通敌部；分裂部众/抗拒千户编组；劫掠受大汗保护的商队/使节
- **posture**: 整合草原—扩张—分封回报
- **alliances**: actor.mongol.keshig；actor.mongol.noyan；actor.mongol.merchants（护商）
- **rivals**: 旧部贵族/未服诸部；金/西夏/花剌子模/阿拔斯哈里发
- **evidence**（1 项）

### ev.actor.mongol.khanate
- **id**: ev.actor.mongol.khanate
- **statement**: 1206年忽里台推举铁木真为成吉思汗；大汗通过千户/怯薛/札撒与分封统合草原，后发动对金/西夏/花剌子模战争。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；May 2018
- **notes**: “黄金家族/大汗廷”是集体行动者/位置，不写个人全知。

## actor.mongol.keshig
- **id**: actor.mongol.keshig
- **name**: 怯薛（大汗护卫军/近侍集团）
- **archetype**: ruling_coalition；intermediary_executor

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.artisan
- **identity**: 千户/百户/十户那颜子弟与随从（入卫/入质）
- **org**: 大汗近卫—近侍集团；轮值宿卫
- **resources**: 约一万怯薛（后扩编；约数）；大汗近侍/信息优势；人质—忠诚纽带；轮值宿卫/随军

### organization
- **type**: 护卫—近侍集团
- **reach**: 大汗廷—诸千户；后出任官员/那颜
- **note**: 既是护卫又是人质与行政储备。
- **channels**（2 项）

### 轮值宿卫/近侍
- **name**: 轮值宿卫/近侍

### 大汗诏令传达
- **name**: 大汗诏令传达
- **exit_options**: 失宠/调离/外任；战死/被夺属民
- **venues**: venue.mongol.ordo
- **demands**: 千户子弟入卫/入质；轮值宿卫与随征；忠于大汗、不得私通外敌
- **red_lines**: 私通外敌/背弃大汗；在宿卫中擅离职守
- **posture**: 忠诚—依附大汗；与千户那颜竞争/制衡
- **alliances**: actor.mongol.khanate
- **rivals**: actor.mongol.noyan（竞争/制衡）
- **evidence**（1 项）

### ev.actor.mongol.keshig
- **id**: ev.actor.mongol.keshig
- **statement**: 《秘史》载成吉思汗设怯薛一万，以那颜/自由民子弟入卫，轮值宿卫并充近侍；后扩编。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004
- **uncertain**: 员额与1206年是否一次到位有争议；取约数。

## actor.mongol.noyan
- **id**: actor.mongol.noyan
- **name**: 千户那颜与草原贵族
- **archetype**: intermediary_executor；ruling_coalition

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.pastoral；relation.mongol.tribute
- **identity**: 千户/百户那颜、旧部贵族/功臣
- **org**: 千户—百户—十户军政组织
- **resources**: 千户/百户属民；牧地/畜群（分配/占有的差异）；征发兵役/驿役的权限；战利品份额

### organization
- **type**: 千户/百户—部族贵族
- **reach**: 草原诸部；被征服区的万户/达鲁花赤（后期）
- **note**: 大汗任命/可撤换，但世袭化倾向与部族根基并存。
- **channels**（3 项）

### 千户/百户征发
- **name**: 千户/百户征发

### 忽里台/那颜会议
- **name**: 忽里台/那颜会议

### 口传札撒/大汗令
- **name**: 口传札撒/大汗令
- **exit_options**: 反叛/投附敌部；被夺部众/改任；世袭化与大汗妥协
- **venues**: venue.mongol.kuriltai；venue.mongol.ordo
- **demands**: 分封/属民与牧地；战利品份额；保留部族/家族权威与世袭倾向
- **red_lines**: 夺其属民/牧地；不公的战利品分配；未经协商的征发
- **posture**: 有条件合作—竞争；依赖大汗分封又可能离心
- **alliances**: actor.mongol.khanate（分封/效忠）；actor.mongol.pastoralists（属地关系）
- **rivals**: actor.mongol.keshig（争宠/争权）；其他那颜/黄金家族宗王
- **evidence**（1 项）

### ev.actor.mongol.noyan
- **id**: ev.actor.mongol.noyan
- **statement**: 千户那颜由大汗任命/分封，统率属民、征发兵役；1206年后旧部族被编组，但那颜家族权威延续。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；Morgan 1986
- **uncertain**: 千户/那颜的世袭化程度与时间有争议。

## actor.mongol.pastoralists
- **id**: actor.mongol.pastoralists
- **name**: 草原牧户与属部（牧团/百姓）
- **archetype**: producer

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.pastoral
- **identity**: 千户/百户/十户下的牧户、属部与家内奴
- **org**: 牧团/户—千户组织
- **resources**: 畜群/牧地/水源（分配/习惯权利）；劳役/兵役/驿役；口传谱系/习俗；有限的家内奴/驱口

### organization
- **type**: 牧团/家族—千户属民
- **reach**: 草原牧地/河川；战时随征
- **note**: 不是统一“部落”；语言/来源多元。
- **channels**（3 项）

### 那颜/百户/十户
- **name**: 那颜/百户/十户

### 家族/牧团
- **name**: 家族/牧团

### 萨满/口传
- **name**: 萨满/口传
- **exit_options**: 逃亡/投附他部；被掳为奴/驱口；随征获得战利品/上升
- **venues**: venue.mongol.ordo（间接：通过那颜）
- **demands**: 牧地/水源与安全；不过度的兵役/驿役/征发；战利品/封赏的公平份额；不被任意夺畜/夺属
- **red_lines**: 夺牧/掠畜/强征过度；被并入他部为奴；失去牧地与水源
- **posture**: 服从—有限协商/逃亡/反抗
- **alliances**: actor.mongol.noyan（保护—服从关系，条件性）
- **rivals**: 大汗/那颜的过度征发；敌对部族/掠夺者
- **evidence**（1 项）

### ev.actor.mongol.pastoralists
- **id**: ev.actor.mongol.pastoralists
- **statement**: 牧户以畜群/牧业为生，承担兵役与现代“驿役”前身的站役；《秘史》/《史集》多经贵族视角，普通牧户少自述。
- **evidence_status**: inferred
- **source_refs**: The Secret History of the Mongols；Morgan 1986；Atwood 2004
- **uncertain**: 牧户生活/负担的细节多为推断；不同地区/部族差异大。

## actor.mongol.merchants
- **id**: actor.mongol.merchants
- **name**: 回回/畏兀儿/粟特商人与商队
- **archetype**: intermediary_executor

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.caravan
- **identity**: 回回/畏兀儿/粟特商队、斡脱（合伙）商人
- **org**: 商队—商团/斡脱合伙
- **resources**: 商队/驼马；银/货/奢侈品；语言/信息/跨地网络；信贷/合伙（斡脱）；与大汗/宗王的商业联系

### organization
- **type**: 商队/商团（跨绿洲—草原）
- **reach**: 中亚—草原—华北；1206后随征服扩展
- **note**: 不是现代公司；以家族/商队/合伙与使节身份活动。
- **channels**（3 项）

### 商队/驿站
- **name**: 商队/驿站

### 使节/进献
- **name**: 使节/进献

### 斡脱/合伙
- **name**: 斡脱/合伙
- **exit_options**: 改道/转投其他政权；被劫/破产；依附其他宗王/汗
- **venues**: venue.mongol.ordo（贸易/进献/使节）
- **demands**: 道路安全；通关/税则明确、可预期的保护；使节/商队不受劫掠；可借贷/合伙的制度
- **red_lines**: 劫掠商队/毁约；无理没收货物；使节被杀/受辱（如讹答剌事件）
- **posture**: 合作—求利；在汗廷与绿洲之间讨价还价
- **alliances**: actor.mongol.khanate（护商/贸易）
- **rivals**: 劫掠者/敌境关税/不安全道路
- **evidence**（1 项）

### ev.actor.mongol.merchants
- **id**: ev.actor.mongol.merchants
- **statement**: 回回/畏兀儿/粟特商人跨绿洲—草原贸易；成吉思汗致花剌子模的商队/使节与讹答剌事件（1218）显示护商/商路安全的重要性；斡脱合伙与大汗/宗王关系见《史集》/《元史》。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Atwood 2004；de la Vaissière 2005（W1 来源）
- **uncertain**: 1206年商团规模与具体人物不写；讹答剌事件细节/责任有争议。

## actor.mongol.clergy
- **id**: actor.mongol.clergy
- **name**: 被护持的僧道/教士与学者（佛/道/景教/伊斯兰/犹太等）
- **archetype**: idea_knowledge_actor

### position
- **region**: OZ-03
- **relation_instance_refs**: relation.mongol.tribute
- **identity**: 僧/道士/教士/乌里玛/学者；被征服定居区的宗教领袖
- **org**: 寺院/教团/书院/经院（各自）
- **resources**: 经典/仪式/医疗/天文/历算；信众/寺院地产/网络；文字/翻译能力；为帝国祈福/合法性服务

### organization
- **type**: 寺院/教团/经院
- **reach**: 被征服定居区（华北/中亚/波斯）；1206年尚未纳入
- **note**: 条件性护持：免赋/牌符/辩论，也有毁寺/强制改宗/偏袒。
- **channels**（3 项）

### 大汗觐见/御前辩论
- **name**: 大汗觐见/御前辩论

### 免赋诏令/牌符
- **name**: 免赋诏令/牌符

### 讲道/法会/译经
- **name**: 讲道/法会/译经
- **exit_options**: 归附/受护持；隐匿/逃亡；被毁寺/强制改宗
- **venues**: venue.mongol.ordo
- **demands**: 护持/免赋/保留寺院；信众/教产安全；在御前辩论/竞争中争取优位
- **red_lines**: 强制改宗/毁寺；掠夺教产/信众；被同等征税/劳役（相对丧失免赋）
- **posture**: 归附—谈判；宗派间竞争/合作
- **alliances**: actor.mongol.khanate（护持/服务）
- **rivals**: 其他宗派/税吏/地方官员
- **evidence**（1 项）

### ev.actor.mongol.clergy
- **id**: ev.actor.mongol.clergy
- **statement**: 大汗对佛/道/景教/伊斯兰等教士与寺院有免赋/护持；成吉思汗召见长春真人丘处机（1220s），忽必烈时期有佛道辩论（1258）；同时有毁寺/强制/偏袒。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；李志常《长春真人西游记》；Jackson 2017
- **uncertain**: “宗教宽容”程度/各宗派待遇差异大；本包不写单一政策。
- **notes**: 1206年尚未直接纳入；作为条件性行动者，待征服/护持后活跃。
- **relations**（4 项）

## relation.mongol.pastoral
- **id**: relation.mongol.pastoral
- **region_id**: OZ-03
- **sector**: 畜牧/军事—驿役
- **type**: 游牧—亲属公社（牧团/千户）

### fields
- **possession_control**: 牧地/水源为部众/千户集体使用与那颜/大汗分配并存；牲畜以家庭/牧团占有为主（地区/部族差异，不可一概私有/公有）。
- **labor_coercion_consent**: 牧户承担放牧、兵役、驿役；亲属/部族义务与那颜征发并用；强制与同意并存。
- **surplus_extraction**: 战利品/贡赋/互市；牧户以兵役与牲畜/奶/皮毛支持那颜与大汗；分封/分赐回报。
- **exchange_credit_redistribution**: 忽里台分赐、礼物、互市；牲畜/俘虏/金银与战利品再分配；不存在普遍货币税收。
- **membership_exit**: 成员经千户/百户/十户编组；可逃亡/投附，但脱离须承担被掳/追索/失牧风险。
- **legitimation_opposition**: 成吉思汗系谱/长生天/札撒；反叛由旧部贵族/被夺属民/过度征发引发。
- **terms**: 千户/百户/十户编制（约95千户，1206，后增；数字有争议）；兵役/驿役；战利品分配（大汗/那颜/士兵份额）；牧地/水源习惯与大汗分配；家内奴/驱口（战俘/被掳者）

### predominance
- **status**: 主导（草原牧业核心）；被征服农耕区另以 relation.mongol.tribute 为主
- **basis**: 1206年蒙古高原以畜牧/游牧为主；千户编制与分封是政治—军事基础。

### coexistence
- **with**: relation.mongol.tribute / relation.mongol.caravan
- **mode**: 扩张后并存/互补
- **reversal_paths**: 帝国分裂/大汗权威衰弱→那颜割据/部族复起；牧业承载不足/战利品减少→逃亡/反叛/南下掠夺
- **recent_changes**: 1206年千户编组打乱旧部族；1206后随征服扩至农耕区，役/税形式变化
- **sources**（2 项）

### The Secret History of the Mongols; Rashid al-Din, Jami al-Tawarikh
- **label**: The Secret History of the Mongols; Rashid al-Din, Jami al-Tawarikh
- **note**: 千户/怯薛/分封/兵役；宫廷视角。

### Atwood 2004; Morgan 1986; Khazanov 1984（W1 来源）
- **label**: Atwood 2004; Morgan 1986; Khazanov 1984（W1 来源）
- **note**: 游牧社会与蒙古制度研究；避免“游牧=掠夺/无国家”。

## relation.mongol.tribute
- **id**: relation.mongol.tribute
- **region_id**: OZ-03
- **sector**: 农业/城市—征税
- **type**: 贡赋—再分配（被征服农耕区/绿洲）

### fields
- **possession_control**: 土地/城市归大汗/宗王/汗廷；地方精英/包税人/达鲁花赤管理；工匠/匠户被分拨。
- **labor_coercion_consent**: 税籍/户籍与强制并施；降附精英合作/包税；抵抗/逃亡被镇压；工匠强制迁徙。
- **surplus_extraction**: 实物/银/丝/粮/工匠产品；税率与征收方式因地区/时期差异大；先掠夺后税籍化。
- **exchange_credit_redistribution**: 战利品/贡赋进入大汗—宗王—那颜再分配；绿洲商队与驿站连接。
- **membership_exit**: 降附者纳入税籍/匠籍；逃亡/隐匿或投附其他政权；被征服者/驱口更少退出选择。
- **legitimation_opposition**: 长生天命/大汗诏令；以“归附/保护/免税”换取忠诚；反对来自起义/地方割据/汗国内争。
- **terms**: 按户籍/税籍征收实物/银/丝/粮（地区差异）；匠户/工匠分拨；驿役/站户；降附精英留任/包税；驱口/奴婢

### predominance
- **status**: 1206年尚未（仅草原）；1215/1234/1258/1279后在被征服定居区渐主导
- **basis**: 对金/西夏/花剌子模/阿拔斯/南宋的征服后设税籍/达鲁花赤/匠户。

### coexistence
- **with**: relation.mongol.pastoral / relation.mongol.artisan
- **mode**: 征服—税籍—工匠分拨并存
- **reversal_paths**: 被征服区起义/独立/汗国分裂；过度征收/疫病/战争破坏→人口流失/税收下降
- **recent_changes**: 1215燕京/1234金/1258巴格达/1279宋后逐步制度化（税籍、驿站、匠户）
- **sources**（2 项）

### Juvaini; Rashid al-Din; 《元史》
- **label**: Juvaini; Rashid al-Din; 《元史》
- **note**: 征服/税籍/达鲁花赤/工匠；立场各异。

### Allsen 2001; Morgan 1986; Jackson 2017
- **label**: Allsen 2001; Morgan 1986; Jackson 2017
- **note**: 欧亚整合与被征服地区治理；数字争议。
- **notes**: 本关系在1206年尚未成立，作为该席位跨期（征服后）的潜力关系；入局时以 pastoral 为主。

## relation.mongol.artisan
- **id**: relation.mongol.artisan
- **region_id**: OZ-03
- **sector**: 手工业/军事—强制迁徙
- **type**: 工匠—强徙—护持（匠户/驱口）

### fields
- **possession_control**: 工匠/匠户由大汗/宗王/官府占有/分拨；部分获免一般赋役但受管束；驱口/奴婢更近人身占有。
- **labor_coercion_consent**: 强制迁徙/征服掠夺为主；以降附/匠籍/免赋换取合作；反抗被镇压。
- **surplus_extraction**: 兵器/织物/建筑/奢侈品/技术劳动；产品归大汗/宗王/军队。
- **exchange_credit_redistribution**: 工匠被分赐给宗王/那颜；工场/匠户制度；技术跨欧亚传播。
- **membership_exit**: 匠籍世袭/受管束；逃亡/被夺；上升为军官/匠官少见。
- **legitimation_opposition**: 大汗诏令/征服权；以“免赋/护持”换取工匠服务；反对来自逃亡/怠工。
- **terms**: 匠户/工匠分拨；免一般赋役/受管束（条件性）；强制迁徙；驱口/奴婢；工场/匠营

### predominance
- **status**: 1206后随征服扩张；在华北/中亚/波斯城市渐重要
- **basis**: 《史集》/《元史》载攻城后保留工匠/分拨；Allsen 论技术/工匠流动。

### coexistence
- **with**: relation.mongol.tribute
- **mode**: 税籍—匠籍并存
- **reversal_paths**: 工匠逃亡/战争破坏/工场废弃；匠户地位改善/免赋被撤销
- **recent_changes**: 1215/1234/1258后大批工匠被迁徙/分拨；元代匠户制度
- **sources**（2 项）

### Juvaini; Rashid al-Din; 《元史》
- **label**: Juvaini; Rashid al-Din; 《元史》
- **note**: 工匠/匠户/强制迁徙；征服者/官府视角。

### Allsen 2001
- **label**: Allsen 2001
- **note**: 工匠/技术跨欧亚流动。

## relation.mongol.caravan
- **id**: relation.mongol.caravan
- **region_id**: OZ-03
- **sector**: 商/信用—护商
- **type**: 商队—保护/合伙（回回/斡脱商人）

### fields
- **possession_control**: 货物/资本归商人/商团/宗王（斡脱合伙）；大汗/宗王提供资本/保护并分成。
- **labor_coercion_consent**: 商队成员/驼夫/护卫以雇佣/合伙/家族关系；沿途站户/百姓承担驿役/供给（强制）。
- **surplus_extraction**: 商队利润/贡礼/关税；大汗/宗王以护商换贸易/税收/奢侈品。
- **exchange_credit_redistribution**: 跨绿洲—草原贸易、信贷/合伙（斡脱）、使节/进献；银/货/信息流动。
- **membership_exit**: 商人可改道/转投他汗；被劫/破产；斡脱与宗王关系可解除。
- **legitimation_opposition**: 大汗护商诏令/牌符/安全承诺；反对来自劫掠/敌境/关税/商队被杀。
- **terms**: 护商诏令/牌符；关税/驿站供给；斡脱合伙/借贷；商队贡礼/使节往来

### predominance
- **status**: 1206年商路往来已存；1206后随护商/征服扩张
- **basis**: 《秘史》/《史集》载回回商人；1218讹答剌事件；斡脱见元代。

### coexistence
- **with**: relation.mongol.tribute
- **mode**: 商队—税籍/站赤互补
- **reversal_paths**: 商路被战争/劫掠切断；关税/勒索/使节被杀→冲突（如讹答剌）；海路兴起/商路改道
- **recent_changes**: 1206年后护商政策/站赤扩展；1218讹答剌事件→1219西征
- **sources**（2 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 商队/使节/讹答剌事件；立场各异。

### de la Vaissière 2005; Hansen 2012（W1 来源）
- **label**: de la Vaissière 2005; Hansen 2012（W1 来源）
- **note**: 粟特/丝路商队与绿洲贸易（长时段背景）。
- **institutions**（4 项）

## institution.mongol.thousand
- **id**: institution.mongol.thousand
- **type**: 千户—百户—十户（军政组织）
- **carrier**: 大汗/黄金家族与千户那颜
- **rules**: 按户/人编组千户、百户、十户；千户那颜由大汗任命/可撤换（世袭化倾向并存）。；平时牧养、战时征发；千户/百户承担兵役与驿役。；约95千户（1206年，后增；数字/编制争议），以千户为单位分封/统属。
- **resources**: 牧户/兵源；牧地；战利品/贡赋份额
- **venue_refs**: venue.mongol.kuriltai；venue.mongol.ordo
- **creation_conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **evidence**（1 项）

### ev.inst.mongol.thousand
- **id**: ev.inst.mongol.thousand
- **statement**: 1206年成吉思汗整顿千户/百户/十户编制，以那颜统率；千户是军事—行政—分封基础。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；May 2018
- **uncertain**: 95千户说/后增说；千户/万户单位混用；人口估计争议。

### lifecycle
- **capture**（2 项）

#### capture
- **trigger**: 那颜家族世袭化/部众私有化
- **who_benefits**: 千户那颜家族
- **who_bears**: 大汗/牧户
- **evidence**: 《史集》/元代千户世袭与“投下”倾向
- **consequence**: 千户渐成世袭领地/半独立势力；大汗需以怯薛/达鲁花赤/分封制衡。

#### capture
- **trigger**: 被征服农耕区采用万户/州县/达鲁花赤
- **who_benefits**: 大汗/宗王
- **who_bears**: 被征服农民
- **evidence**: 《元史》/Juvaini
- **consequence**: 千户制在定居区被改造/并置，军政与民政分开。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 大汗以战利品/封地/免赋收买那颜
- **who_benefits**: 那颜/功臣
- **who_bears**: 大汗财政/牧户
- **evidence**: 分封/战利品分配
- **consequence**: 短期忠诚提升；长期分权/财政紧张。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 后世援引“成吉思汗札撒/千户旧制”
- **who_benefits**: 成吉思汗系/保守贵族
- **who_bears**: 改革者/中央
- **evidence**: 《史集》/后世蒙古编年史
- **consequence**: 旧制成为正当性资源；实际执行随汗国/时代变化。
- **corruption**（1 项）

#### corruption
- **trigger**: 战利品减少/分封不均/过度征发
- **who_benefits**: 那颜/宗王
- **who_bears**: 牧户/被征服者
- **evidence**: 1206后继承冲突/1260内战
- **consequence**: 那颜离心、牧户逃亡/反抗；大汗国分裂的条件之一。

## institution.mongol.keshig
- **id**: institution.mongol.keshig
- **type**: 怯薛（护卫军/近侍集团）
- **carrier**: 大汗/黄金家族
- **rules**: 约一万怯薛（《秘史》载；后扩编至万余人；约数），由千户/百户/十户那颜子弟与自由民入卫。；轮值宿卫（分班/昼夜）与近侍；大汗近臣/必阇赤由此出。；入卫兼入质：那颜子弟在汗廷服务，强化忠诚/控制。
- **resources**: 护卫/近侍；信息/诏令传达；人质—忠诚纽带
- **venue_refs**: venue.mongol.ordo
- **creation_conditions**: fact.mongol.khan-authority；fact.mongol.steppe-unified
- **evidence**（1 项）

### ev.inst.mongol.keshig
- **id**: ev.inst.mongol.keshig
- **statement**: 成吉思汗设怯薛一万，以千户/百户/十户那颜子弟入卫、轮值宿卫，兼近侍；后扩编，成为官员来源。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004
- **uncertain**: 员额/设置年代/“入质”制度细节有争议。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 怯薛/近臣世家化
- **who_benefits**: 怯薛那颜家族
- **who_bears**: 大汗/其他千户
- **evidence**: 元代怯薛世家/近侍政治
- **consequence**: 近侍集团成为独立政治力量，控制信息/官职。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 大汗以官职/封赏吸纳怯薛
- **who_benefits**: 怯薛/功臣子弟
- **who_bears**: 财政/其他那颜
- **evidence**: 元代怯薛出任官员
- **consequence**: 忠诚/行政能力提升；官僚来源被近侍垄断。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 怯薛从护卫/人质转为官僚/军事学校
- **who_benefits**: 大汗/黄金家族
- **who_bears**: 普通千户
- **evidence**: 元代制度
- **consequence**: 功能扩展；与千户那颜权力竞争。
- **corruption**（1 项）

#### corruption
- **trigger**: 大汗权威衰弱/继承战争
- **who_benefits**: 怯薛领袖/宗王
- **who_bears**: 牧户/被征服者
- **evidence**: 1260—1264内战
- **consequence**: 怯薛分裂/成为宗王争位工具。

## institution.mongol.yam
- **id**: institution.mongol.yam
- **type**: 站赤（驿传—驿路）
- **carrier**: 大汗/必阇赤/站户
- **rules**: 设站赤/驿路，配驿马/粮草/住宿；使节/信使凭牌符使用。；站户承担站役（马/粮/住宿/劳动）；可免其他赋役但负担重。；传递诏令/军情；1206年后随扩张成网；也服务商队/往来人员。
- **resources**: 站户/驿马/粮草；牌符/使节；信息/军令
- **venue_refs**: venue.mongol.relay
- **creation_conditions**: mongol.conquered.settled（或版图扩张）；fact.mongol.khan-authority
- **evidence**（1 项）

### ev.inst.mongol.yam
- **id**: ev.inst.mongol.yam
- **statement**: 蒙古帝国设站赤（yam），以站户/驿马供给使节/信使；窝阔台时期（1230s）推广/制度化，1206年后逐步扩展。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Atwood 2004
- **uncertain**: 1206年是否已有成网站赤有争议；本包把完整站网视为1206后条件性发展。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 站户/那颜把驿站当私用/盘剥
- **who_benefits**: 那颜/宗王/使节
- **who_bears**: 站户/百姓
- **evidence**: 元代站户困弊/驿传滥用
- **consequence**: 站户逃亡/驿传效率下降；需改革/免役。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 商队/使节获准使用驿传
- **who_benefits**: 商人/使节/大汗
- **who_bears**: 站户/财政
- **evidence**: 驿站/牌符
- **consequence**: 贸易/信息便利；站户负担增加。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 站赤从军事—使节扩展为商旅/行政网络
- **who_benefits**: 帝国/商人
- **who_bears**: 站户
- **evidence**: 元代站赤
- **consequence**: 交通/贸易整合；地方承担加重。
- **corruption**（1 项）

#### corruption
- **trigger**: 战争/财政危机/站户逃亡
- **who_benefits**: 地方豪强/那颜
- **who_bears**: 大汗/商旅
- **evidence**: 元代站赤废弛
- **consequence**: 信息/军令迟滞；贸易/控制受损。

## institution.mongol.kuriltai
- **id**: institution.mongol.kuriltai
- **type**: 忽里台（大聚会/贵族推举）
- **carrier**: 黄金家族/那颜/贵戚
- **rules**: 黄金家族/那颜/贵戚聚会，推举大汗、决定征伐/大政、分封/盟誓、宴飨。；非成文议会/票决；共识与实力/战功/黄金家族系谱并用；缺席/反对可致争位。；1206年推举铁木真为成吉思汗；1229/1246/1251/1260各有推举/争位。
- **resources**: 合法性/贵族共识；分封/盟誓；兵源/部众
- **venue_refs**: venue.mongol.kuriltai
- **creation_conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **evidence**（1 项）

### ev.inst.mongol.kuriltai
- **id**: ev.inst.mongol.kuriltai
- **statement**: 1206年忽里台推举成吉思汗；1229/1246/1251/1260忽里台推举/争位；忽里台是黄金家族/那颜的共识/推举机制，非全民议会。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；May 2018
- **uncertain**: 参与范围/程序/制度化程度有争议；《秘史》叙述有文学/政治性。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 黄金家族宗王/那颜集团把持
- **who_benefits**: 黄金家族/强势那颜
- **who_bears**: 大汗/普通牧户
- **evidence**: 1259—1264争位/诸汗国各自推举
- **consequence**: 忽里台共识破裂→帝国分裂。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 大汗以分封/宴飨/战利品换取推举
- **who_benefits**: 宗王/那颜
- **who_bears**: 大汗财政/被征服者
- **evidence**: 分封/战利品
- **consequence**: 短期共识；长期分权/财政紧张。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 后世以“忽里台推举”为成吉思汗祖制
- **who_benefits**: 成吉思汗系/保守贵族
- **who_bears**: 改革者
- **evidence**: 后世蒙古编年史
- **consequence**: 推举成正当性话语；实际多由实力决定。
- **corruption**（1 项）

#### corruption
- **trigger**: 继承争议/宗王割据
- **who_benefits**: 各宗王/汗国
- **who_bears**: 大汗/牧户/被征服者
- **evidence**: 1260后
- **consequence**: 大汗国分裂/内战。
- **venues**（3 项）

## venue.mongol.kuriltai
- **id**: venue.mongol.kuriltai
- **name**: 忽里台（斡难河源/草原大聚会）
- **who_enters**: 黄金家族/宗王；千户那颜/功臣；贵戚/近臣；萨满/别乞（祭仪）；归附部族首领（视情况）
- **procedure**: 推举大汗/宣告大政—宴飨/盟誓—分封/散归；无固定成文程序；共识与实力/系谱/战功并用；萨满/祭天仪式与宴飨并行
- **veto_points**: 黄金家族/主要那颜缺席或反对；其他宗王另立大汗（1260）
- **scope**: 推举大汗、征伐/大政、分封/盟誓；非日常行政

### records_leakage
- **records**: 口传/后世史书：《秘史》《史集》《元史》；无会议记录原件
- **leakage**: 争议/传说/宫廷立场成分；参与范围不全
- **active_when**: 大汗即位/重大征伐/黄金家族争议
- **evidence**（1 项）

### ev.venue.mongol.kuriltai
- **id**: ev.venue.mongol.kuriltai
- **statement**: 1206年忽里台推举成吉思汗；1229/1246/1251/1260等推举/争位。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004
- **notes**: 不是现代议会/选举；参与范围有争议。

## venue.mongol.ordo
- **id**: venue.mongol.ordo
- **name**: 斡耳朵（大汗/后妃帐廷）
- **who_enters**: 大汗/宗王；后妃/斡耳朵主；怯薛/近侍；必阇赤/使节；商队/进献者；宗教/学者（觐见/辩论）
- **procedure**: 觐见/奏事/赐宴/分封；后妃/近臣影响决策与信息；使节/商队进献与谈判
- **veto_points**: 大汗/后妃/近臣；怯薛/那颜的执行合作
- **scope**: 日常决策、外交、贸易、分封、宗教护持

### records_leakage
- **records**: 诏令/使节记录/后世史书（波斯/汉文转述）
- **leakage**: 宫廷秘事/信息经近臣/后妃/商队外传；多经他人转述
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.mongol.ordo
- **id**: ev.venue.mongol.ordo
- **statement**: 斡耳朵为大汗/后妃营帐与宫廷；后妃掌斡耳朵/营帐，近臣/怯薛/必阇赤参与决策。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004；Juvaini
- **uncertain**: 后妃/斡耳朵的具体权力因时期/个人差异大；本包不写个人细节。

## venue.mongol.relay
- **id**: venue.mongol.relay
- **name**: 站赤/驿路（站与站户）
- **who_enters**: 使节/信使；大汗官兵/宗王使者（凭牌符）；商队（获许可/有牌符）；站户/驿夫
- **procedure**: 验牌符/供给/换马；军情/诏令传递；商队/使节住宿/补给
- **veto_points**: 站户逃亡/战乱/那颜截留/过度使用
- **scope**: 信息/军令/物资/外交/商旅；1206后逐步成网

### records_leakage
- **records**: 驿传文书/牌符/使节游记；后世史书
- **leakage**: 商队/细作/沿途劫掠/地方吏民传递信息
- **active_when**: mongol.conquered.settled（或站赤设置/版图扩张）
- **evidence**（1 项）

### ev.venue.mongol.relay
- **id**: ev.venue.mongol.relay
- **statement**: 站赤（yam）以站户/驿马供给使节与信使；1206后随扩张设置，1230s窝阔台时期推广。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Atwood 2004
- **uncertain**: 1206年是否已有成网站赤争议；本包写“1206后逐步”。
- **traditions**（4 项）

## tradition.mongol.tengri
- **id**: tradition.mongol.tengri
- **local_name**: 腾格里—长生天信仰与萨满祭仪
- **category**: religion

### provenance
- **period**: 蒙古草原—中亚（1206年前已存；后世延续）
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-03

### texts
- **oral**: 《蒙古秘史》所载天命/祭天/萨满祝词；口传谱系/祭仪
- **written**: 汉文/波斯文转述（《史集》等）；大汗诏令“长生天气力里”
- **note**: 无系统经典/教义；以口传/仪式/诏令为主。
- **symbols**: 长生天（腾格里）；日月/圣山/火/幡旗/九斿白纛；萨满/别乞仪式
- **concepts**: 腾格里（Tengri）；长生天命；萨满/别乞；祖先/系谱；战功/护佑
- **carriers**: 萨满/别乞；黄金家族/大汗；千户那颜；牧户/部族
- **institutions**（2 项）

### 大汗斡耳朵/忽里台祭仪
- **name**: 大汗斡耳朵/忽里台祭仪

### 萨满/别乞仪式
- **name**: 萨满/别乞仪式

### status
- **state**: 存续；大汗以长生天命正当化；与景教/伊斯兰/佛教/道教等并存；16世纪后与藏传佛教结合（本包不提前）
- **evidence**: 《秘史》《史集》；大汗诏令“长生天气力里”；蒙哥/忽必烈时期仍祭天。
- **reinterpretation_evidence**: 大汗以“长生天命”解释征服/统治：致花剌子模/教皇诏书以“长生天气力里”开篇（志费尼/教廷档案）。；后世藏传佛教与腾格里/萨满结合（16世纪后）——本包不提前；1206—1260以萨满/天神祭仪为主。
- **sources**（3 项）

### The Secret History of the Mongols
- **label**: The Secret History of the Mongols
- **note**: 天命/萨满/系谱；口传—宫廷视角。

### Juvaini; Rashid al-Din
- **label**: Juvaini; Rashid al-Din
- **note**: 大汗诏令“长生天气力里”与宗教/祭仪；波斯官视角。

### Atwood 2004; Morgan 1986
- **label**: Atwood 2004; Morgan 1986
- **note**: 腾格里/萨满与蒙古宗教研究。
- **linked_currents**: current.mongol.tengri-mandate
- **misreadings**（2 项）

### misreadings
- **note**: 不能把长生天命等同现代“宗教/民族使命/意识形态”；它是多神/天神—萨满体系中的大汗护佑/正当化。

### misreadings
- **note**: 不能把萨满/腾格里写成“原始迷信”；它是草原政治—仪式秩序的一部分，后与佛教/伊斯兰等互动。

### reachability
- **rarity**: common
- **basis**: 1206年大汗廷/草原普遍；大汗诏令与《秘史》
- **path**: seat.inner-asia.mongol-empire 入场即存续
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1206；1368

## tradition.mongol.jasaq
- **id**: tradition.mongol.jasaq
- **local_name**: 成吉思汗札撒—习惯与大汗法令
- **category**: law

### provenance
- **period**: 1206年前后—蒙古帝国/诸汗国
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-03

### texts
- **oral**: 口传札撒/大汗令/忽里台盟誓
- **written**: 后世史书/断片引述（志费尼/拉施特等）；原文不存
- **note**: 是否成文有争议；现存为后世转述/援引。
- **symbols**: 大汗权威/忽里台/惩赏；系谱/祖制
- **concepts**: 札撒（Jasaq）；约孙（Yosun，习惯）；大汗法令；惩赏/连坐；驿站/军事纪律
- **carriers**: 大汗/黄金家族；必阇赤；千户那颜；怯薛
- **institutions**（2 项）

### 大汗廷/忽里台
- **name**: 大汗廷/忽里台

### 千户—怯薛
- **name**: 千户—怯薛

### status
- **state**: 存续/被援引；成文程度有争议；后世以“成吉思汗札撒”为祖制
- **evidence**: 志费尼/拉施特/《秘史》；原文不存。
- **reinterpretation_evidence**: 志费尼/拉施特称成吉思汗颁布札撒，内容涉军事/驿站/惩罚/宗教/继承等；后世援引为不可更改祖制。；实际执行依赖那颜/官府/习惯；元代/诸汗国各有法令（如元《至元新格》/《大元通制》与蒙古旧制并存）。
- **sources**（2 项）

### Juvaini; Rashid al-Din
- **label**: Juvaini; Rashid al-Din
- **note**: 札撒/成吉思汗法令的转述；宫廷立场。

### Atwood 2004; Morgan 1986; May 2018
- **label**: Atwood 2004; Morgan 1986; May 2018
- **note**: 札撒/约孙/蒙古法制研究；成文性争议。
- **linked_currents**: current.mongol.jasaq-order
- **misreadings**（2 项）

### misreadings
- **note**: 不能把札撒当现代成文宪法/法治/人权法典；它是大汗法令+习惯+祖制，含严酷惩罚/连坐/等级。

### misreadings
- **note**: 不能把“札撒”与后世“蒙古法”静态化；执行因汗国/时代而异。

### reachability
- **rarity**: common
- **basis**: 大汗廷/千户/怯薛普遍援引；《秘史》/《史集》
- **path**: seat.inner-asia.mongol-empire 入场即存续
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1206；1368

## tradition.mongol.genealogy
- **id**: tradition.mongol.genealogy
- **local_name**: 成吉思汗系谱与“黄金家族”正统
- **category**: kinship_ethics

### provenance
- **period**: 1206年后—蒙古诸汗国
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1400
- **region**: OZ-03

### texts
- **oral**: 《蒙古秘史》系谱/口传/部族谱系
- **written**: 《史集》《蒙古源流》等；后世汗室谱系
- **note**: 系谱兼具政治—亲属功能。
- **symbols**: 黄金家族/孛儿只斤氏；成吉思汗系谱；大汗正统/分封
- **concepts**: 黄金家族；系谱/血缘；忽里台推举；分封（忽必/莎余儿合勒）；宗王/兀鲁思
- **carriers**: 黄金家族/宗王；那颜/贵族；史官/必阇赤；部族长老
- **institutions**（2 项）

### 忽里台
- **name**: 忽里台

### 千户/兀鲁思分封
- **name**: 千户/兀鲁思分封

### status
- **state**: 存续；各汗国（元/伊利汗/金帐/察合台）均援引成吉思汗系谱/黄金家族正统
- **evidence**: 《秘史》/《史集》；各汗国汗室谱系。
- **reinterpretation_evidence**: 成吉思汗系谱成为各汗国正统来源；伊利汗/金帐/察合台/元均以黄金家族/成吉思汗子孙自居。；后世蒙古编年史（《蒙古源流》等）将系谱与藏传佛教/印藏王统连接（16—17世纪，本包不提前）。
- **sources**（2 项）

### The Secret History of the Mongols; Rashid al-Din
- **label**: The Secret History of the Mongols; Rashid al-Din
- **note**: 系谱/分封/宗王；宫廷/贵族视角。

### Atwood 2004
- **label**: Atwood 2004
- **note**: 黄金家族/系谱/分封研究。
- **linked_currents**: current.mongol.tengri-mandate
- **misreadings**（2 项）

### misreadings
- **note**: 不能把黄金家族当现代民族/国家；它是跨地域的统治家族联盟/系谱资源。

### misreadings
- **note**: 不能把系谱当作确证的生物血缘唯一依据；有政治建构/追述成分。

### reachability
- **rarity**: common
- **basis**: 大汗/宗王/那颜/史官；1206年后制度化
- **path**: seat.inner-asia.mongol-empire 入场即存续
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1206；1400

## tradition.mongol.clergy
- **id**: tradition.mongol.clergy
- **local_name**: 护持僧道与多教并存（佛/道/景教/伊斯兰/犹太/萨满）
- **category**: religion

### provenance
- **period**: 1215年后随征服定居地区；1220s—1260s渐制度化
- **era_band**: B3
- **year_start**: 1215
- **year_end**: 1368
- **region**: OZ-03

### texts
- **oral**: 大汗诏令/口谕/免赋牌符
- **written**: 汉文/波斯文/畏兀儿文诏书；李志常《长春真人西游记》；志费尼/拉施特
- **note**: 各宗教自有经典；此处为帝国护持/辩论的文本。
- **symbols**: 免赋令/牌符；宗派辩论/御前觐见；为帝国祈福
- **concepts**: 长生天护佑下各教并存；免赋/护持；各教教士为帝国祈福；宗教辩论/优位；条件性宽容
- **carriers**: 大汗/大汗廷；必阇赤；僧道/教士/学者；地方宗教领袖
- **institutions**（2 项）

### 大汗廷/必阇赤
- **name**: 大汗廷/必阇赤

### 被护持寺院/教团
- **name**: 被护持寺院/教团

### status
- **state**: 被大汗条件性护持/并存；有免赋、辩论、偏袒/迫害；不等于平等/现代宽容
- **evidence**: 成吉思汗/忽必烈对佛道/伊斯兰/景教的诏书与辩论（1258佛道辩论）；Juvaini/Rashid al-Din。
- **reinterpretation_evidence**: 成吉思汗召见丘处机（1220s）/免赋；忽必烈护持藏传佛教/八思巴，同时保护伊斯兰/景教等；1258年佛道辩论。；后世以“宗教宽容”概括蒙古；实际以政治忠诚/祈福/税收/劳役为条件，亦有毁寺/强制改宗。
- **sources**（2 项）

### Juvaini; Rashid al-Din; 李志常《长春真人西游记》
- **label**: Juvaini; Rashid al-Din; 李志常《长春真人西游记》
- **note**: 大汗与僧道/教士交往、护持/辩论。

### Jackson 2017; Allsen 2001
- **label**: Jackson 2017; Allsen 2001
- **note**: 蒙古与伊斯兰/宗教关系；征服与改宗；避免“宽容=现代多元”。
- **linked_currents**: current.mongol.clergy-protection
- **misreadings**（2 项）

### misreadings
- **note**: 不能把蒙古“宗教宽容”等同现代多元主义/世俗主义；护持有条件、有偏袒、有暴力/毁寺。

### misreadings
- **note**: 不能把各宗教写成铁板；内部宗派/地区/阶层差异大。

### reachability
- **rarity**: common
- **basis**: 1215年后随征服；1206入场尚未（条件 mongol.settled.clergy 初始为 false）
- **path**: 取得汉地/中亚僧道教士后；或由事件/政策将 mongol.settled.clergy 置真
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1215；1368
- **currents**（3 项）

## current.mongol.tengri-mandate
- **id**: current.mongol.tengri-mandate

### context
- **region**: OZ-03
- **era**: B3
- **year**: 1206
- **band_id**: B3
- **seat**: seat.inner-asia.mongol-empire
- **society**: 蒙古草原诸部（1206年统一后）
- **conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **carriers**: actor.mongol.khanate；千户那颜；萨满/别乞
- **local_name**: 长生天命—成吉思汗系谱
- **gloss**: 今语注：以“长生天”（腾格里）护佑与成吉思汗/黄金家族系谱论证大汗权威与征伐正当性；不是现代“民族使命”或政治教义。

### claims
- **authority**: 长生天与成吉思汗系谱授予大汗权威；黄金家族/诸部/那颜应服从大汗与札撒。
- **obligation**: 服从大汗、服兵役/驿役；对背盟/叛部复仇；保护受大汗护持的商队/使节。
- **wealth_labor**: 战利品/牧场/属民由大汗分赐；追随者以兵役/忠诚换封赏；牧户承担兵役/驿役。
- **family_gender**: 黄金家族/系谱与联姻；后妃掌斡耳朵/营帐；家内奴/驱口存在（史料有限）。
- **sacred_ritual**: 祭天/萨满/长生天护佑；大汗为天命所钟；各教教士为朝廷祈福（征服后）。
- **membership**: 蒙古诸部/归附部众/被吸纳的突厥—蒙古人群；不服从者可被征服/吸纳/为奴。

### derived_from
- **tradition_refs**: tradition.mongol.tengri；tradition.mongol.genealogy
- **concept_refs**: term.early.sacred-order；term.early.kinship-ethics；term.early.customary-law
- **text_refs**: 《蒙古秘史》；大汗致花剌子模/教皇诏书（“长生天气力里”）
- **triggering_facts**: 1206年忽里台推举成吉思汗；草原诸部统一与旧部反抗；对金/西夏/花剌子模的征伐与使节
- **linked_traditions**: tradition.mongol.tengri；tradition.mongol.genealogy
- **carriers**: actor.mongol.khanate；actor.mongol.noyan；萨满/别乞；千户那颜子弟/怯薛
- **organizations**（3 项）

### 大汗斡耳朵
- **name**: 大汗斡耳朵

### 忽里台
- **name**: 忽里台

### 千户/百户
- **name**: 千户/百户
- **institutions**（3 项）

### 大汗廷/札撒
- **name**: 大汗廷/札撒

### 忽里台
- **name**: 忽里台

### 千户—怯薛
- **name**: 千户—怯薛
- **channels**（4 项）

### 大汗诏令/口传
- **name**: 大汗诏令/口传

### 忽里台盟誓/宴飨
- **name**: 忽里台盟誓/宴飨

### 萨满/祭天仪式
- **name**: 萨满/祭天仪式

### 驿传/使节
- **name**: 驿传/使节
- **patrons**（2 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 千户那颜/功臣
- **name**: 千户那颜/功臣
- **actions**（4 项）

### 忽里台推举/盟誓
- **name**: 忽里台推举/盟誓

### 祭天/萨满仪式
- **name**: 祭天/萨满仪式

### 征伐/分封/赏功
- **name**: 征伐/分封/赏功

### 护商/使节
- **name**: 护商/使节
- **texts_slogans**: 长生天气力里（大汗诏书开篇）；成吉思汗系谱/黄金家族；服从大汗与札撒

### stance_to
- **relation**: 正当化千户/属部/分封关系；护持商队/使节
- **goal**: 支持“千户—怯薛—札撒”与征伐/分封
- **policy**: 支持千户/怯薛/护商；条件性支持宗教护持
- **allies**（3 项）

### 萨满/别乞
- **name**: 萨满/别乞

### 黄金家族/宗王
- **name**: 黄金家族/宗王

### 千户那颜/功臣
- **name**: 千户那颜/功臣
- **opponents**（2 项）

### 旧部贵族/未服诸部
- **name**: 旧部贵族/未服诸部

### 背盟/叛部
- **name**: 背盟/叛部
- **co_optation**（1 项）

### co_optation
- **note**: 大汗以分封/战利品/免赋收买旧部贵族/宗教领袖；以忽里台/宴飨换取共识。
- **factions**（3 项）

### 黄金家族各支/宗王
- **name**: 黄金家族各支/宗王

### 旧部贵族/新功臣
- **name**: 旧部贵族/新功臣

### 萨满/别乞
- **name**: 萨满/别乞
- **recent_evidence**: 1206年忽里台推举铁木真为成吉思汗（《秘史》）。；大汗致花剌子模/教皇诏书以“长生天气力里”开篇（志费尼/教廷档案）。；1229/1246/1251/1260忽里台推举/争位显示系谱/共识与实力的张力。
- **appears_if**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **cannot_if**: mongol.khan.authority.collapsed；mongol.steppe.fragmented

### status
- **state**: 有组织/制度化：大汗诏令、忽里台、萨满/祭仪；后延续至诸汗国
- **evidence**: 《秘史》/志费尼/拉施特；大汗诏书。
- **sources**（3 项）

### The Secret History of the Mongols
- **label**: The Secret History of the Mongols
- **type**: primary
- **note**: 忽里台/天命/系谱。

### Juvaini; Rashid al-Din
- **label**: Juvaini; Rashid al-Din
- **type**: primary
- **note**: 大汗诏令/征服正当化；波斯官视角。

### Atwood 2004; Morgan 1986; May 2018
- **label**: Atwood 2004; Morgan 1986; May 2018
- **type**: secondary
- **note**: 蒙古政治—宗教正当化研究。

### reachability
- **rarity**: common
- **basis**: 1206年入场即具备条件（mongol.steppe.unified / mongol.khan.authority）
- **path**: seat.inner-asia.mongol-empire 1206 初始思潮
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1206；1368
- **notes**: 无 support%/组织度；强度以载体/机构/证据表达。

## current.mongol.jasaq-order
- **id**: current.mongol.jasaq-order

### context
- **region**: OZ-03
- **era**: B3
- **year**: 1206
- **band_id**: B3
- **seat**: seat.inner-asia.mongol-empire
- **society**: 蒙古草原诸部/千户—怯薛
- **conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **carriers**: actor.mongol.khanate；actor.mongol.noyan；actor.mongol.keshig
- **local_name**: 札撒—千户新秩序
- **gloss**: 今语注：以成吉思汗札撒/大汗法令与千户—怯薛编制重组草原、约束旧部仇杀/私掠、组织兵役与驿役；不是现代“法治/国家建设”。

### claims
- **authority**: 大汗以札撒/祖制与千户任命统率；那颜/怯薛须服从/执行。
- **obligation**: 千户/百户提供兵役/驿役；禁止私掠/背盟；保护商队/使节。
- **wealth_labor**: 牧场/属民/战利品按大汗分封/札撒分配；牧户承担兵役/驿役；工匠/驱口被分拨。
- **family_gender**: 千户/百户以户为单位（家户/属民）；黄金家族/后妃/联姻；家内奴存在。
- **sacred_ritual**: 长生天/萨满祭仪；大汗法令与祖制；不是现代意义上的政教制度。
- **membership**: 按千户/百户编制纳入；归附/被征服者被吸纳或为奴；脱离=逃亡/被追索。

### derived_from
- **tradition_refs**: tradition.mongol.jasaq；tradition.mongol.genealogy
- **concept_refs**: term.early.customary-law
- **text_refs**: 《蒙古秘史》；志费尼/拉施特所引札撒；大汗诏令
- **triggering_facts**: 1206年千户/怯薛设置；草原旧部仇杀/私掠；对定居区征服与驿传需求
- **linked_traditions**: tradition.mongol.jasaq；tradition.mongol.genealogy
- **carriers**: actor.mongol.khanate；actor.mongol.noyan；actor.mongol.keshig；必阇赤
- **organizations**（3 项）

### 大汗廷
- **name**: 大汗廷

### 千户/百户
- **name**: 千户/百户

### 怯薛
- **name**: 怯薛
- **institutions**（3 项）

### 千户—百户—十户
- **name**: 千户—百户—十户

### 怯薛
- **name**: 怯薛

### 忽里台
- **name**: 忽里台
- **channels**（4 项）

### 札撒/大汗令
- **name**: 札撒/大汗令

### 忽里台盟誓
- **name**: 忽里台盟誓

### 千户/百户征发
- **name**: 千户/百户征发

### 站赤
- **name**: 站赤
- **patrons**（2 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 千户那颜/功臣
- **name**: 千户那颜/功臣
- **actions**（4 项）

### 编组千户/百户
- **name**: 编组千户/百户

### 设置怯薛/入卫
- **name**: 设置怯薛/入卫

### 颁布札撒/惩赏
- **name**: 颁布札撒/惩赏

### 征发兵役/驿役
- **name**: 征发兵役/驿役
- **texts_slogans**: 依成吉思汗札撒；千户/百户/十户；勿私掠/护商队

### stance_to
- **relation**: 重组牧团/属部为千户；被征服区税籍/匠户
- **goal**: 支持“千户—怯薛—札撒”
- **policy**: 支持千户/怯薛/站赤；条件性支持定居区税籍
- **allies**（3 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 新功臣/那可儿
- **name**: 新功臣/那可儿

### 必阇赤
- **name**: 必阇赤
- **opponents**（3 项）

### 旧部贵族/抗拒编组者
- **name**: 旧部贵族/抗拒编组者

### 私掠者/背盟者
- **name**: 私掠者/背盟者

### 旧萨满/别乞（争权）
- **name**: 旧萨满/别乞（争权）
- **repression**（1 项）

### repression
- **note**: 对违札撒/背盟/私掠者惩罚（包括处死/连坐/夺属）；史料多经宫廷视角。
- **co_optation**（1 项）

### co_optation
- **note**: 以那颜任命/分封/战利品吸纳旧贵族；以忽里台/宴飨换共识。
- **factions**（3 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 新功臣/那可儿
- **name**: 新功臣/那可儿

### 旧部贵族
- **name**: 旧部贵族
- **recent_evidence**: 1206年千户/怯薛设置与札撒（《秘史》）。；1215/1234/1258后对被征服区设税籍/达鲁花赤/匠户（《元史》/志费尼/拉施特）。；1260—1264争位显示札撒/忽里台共识难以约束宗王。
- **appears_if**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **cannot_if**: mongol.khan.authority.collapsed；mongol.old.lineage.resistance.overwhelming

### status
- **state**: 有组织/制度化：千户/怯薛/札撒/站赤；后随汗国/时代变化
- **evidence**: 《秘史》/《史集》/《元史》。
- **sources**（3 项）

### The Secret History of the Mongols
- **label**: The Secret History of the Mongols
- **type**: primary
- **note**: 千户/怯薛/札撒。

### Juvaini; Rashid al-Din
- **label**: Juvaini; Rashid al-Din
- **type**: primary
- **note**: 札撒/制度/征服。

### Atwood 2004; May 2018
- **label**: Atwood 2004; May 2018
- **type**: secondary
- **note**: 蒙古制度研究。

### reachability
- **rarity**: common
- **basis**: 1206年入场即具备条件
- **path**: seat.inner-asia.mongol-empire 1206 初始思潮
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1206；1368

## current.mongol.clergy-protection
- **id**: current.mongol.clergy-protection

### context
- **region**: OZ-03
- **era**: B3
- **year**: 1215
- **band_id**: B3
- **seat**: seat.inner-asia.mongol-empire
- **society**: 被征服定居区的僧道/教士/学者与大汗廷
- **conditions**: fact.mongol.settled-clergy
- **carriers**: actor.mongol.khanate；actor.mongol.clergy；必阇赤
- **local_name**: 护持僧道—免赋与御前辩论
- **gloss**: 今语注：大汗对佛/道/景教/伊斯兰/犹太等教士、寺院的护持/免赋/御前辩论；以政治忠诚/祈福/服务为条件，不是现代意义上的多元宽容或制度化信仰自由。

### claims
- **authority**: 大汗为长生天护佑的统治者，亦为各教护持者/祈福对象；教士/寺院须归附/服务。
- **obligation**: 教士为朝廷/大汗祈福；寺院/教团提供医疗/天文/文字/仪式服务；信众纳税/服役（免赋者除外）。
- **wealth_labor**: 被护持寺院/教士免赋/免役；一般信众/农民/工匠承担税役；教产/地产受保护也有被夺/毁。
- **family_gender**: 寺院/教团内婚姻/性别规范各异；信众家庭/女性处境随教派/地区差异；史料有限。
- **sacred_ritual**: 各教经典/仪式并存；大汗宫廷祭天/萨满与佛道/伊斯兰等并行；御前辩论争优位。
- **membership**: 各教信众/教士；大汗以诏令/牌符区分护持/征税；改宗/婚姻/社群边界因地区而异。

### derived_from
- **tradition_refs**: tradition.mongol.clergy；tradition.mongol.tengri
- **concept_refs**: term.early.sacred-order
- **text_refs**: 大汗诏令/牌符；李志常《长春真人西游记》；志费尼/拉施特
- **triggering_facts**: 1215/1219后征服华北/中亚；僧道/教士/学者被纳入大汗廷；1258佛道辩论
- **linked_traditions**: tradition.mongol.clergy；tradition.mongol.tengri
- **carriers**: actor.mongol.khanate；actor.mongol.clergy；必阇赤/译人；地方宗教领袖
- **organizations**（3 项）

### 大汗廷/御前
- **name**: 大汗廷/御前

### 被护持寺院/教团
- **name**: 被护持寺院/教团

### 地方宗教网络
- **name**: 地方宗教网络
- **institutions**（2 项）

### 大汗廷/必阇赤
- **name**: 大汗廷/必阇赤

### 寺院/教团
- **name**: 寺院/教团
- **channels**（4 项）

### 觐见/御前辩论
- **name**: 觐见/御前辩论

### 免赋诏令/牌符
- **name**: 免赋诏令/牌符

### 讲道/法会/译经
- **name**: 讲道/法会/译经

### 地方寺院/信众
- **name**: 地方寺院/信众
- **patrons**（2 项）

### 大汗/宗王/后妃
- **name**: 大汗/宗王/后妃

### 地方施主/信众
- **name**: 地方施主/信众
- **actions**（3 项）

### 觐见/辩论
- **name**: 觐见/辩论

### 请免赋/护持
- **name**: 请免赋/护持

### 为朝廷祈福/建寺/译经
- **name**: 为朝廷祈福/建寺/译经
- **texts_slogans**: 长生天气力里；护持/免赋牌符；为皇帝/大汗祈福

### stance_to
- **relation**: 条件性护持/税役豁免；地方教产/信众
- **goal**: 护持寺院/教士与教产
- **policy**: 护持/免赋；辩论/偏袒（条件性）
- **allies**（2 项）

### 大汗/宗王
- **name**: 大汗/宗王

### 归附僧道/教士/学者
- **name**: 归附僧道/教士/学者
- **opponents**（3 项）

### 其他宗派（争优位）
- **name**: 其他宗派（争优位）

### 税吏/地方官员（争免赋）
- **name**: 税吏/地方官员（争免赋）

### 拒附/抵抗者
- **name**: 拒附/抵抗者
- **repression**（1 项）

### repression
- **note**: 毁寺/强制改宗/迫害在某些征服/地区发生（如中亚/巴格达/汉地辩论后）；史料立场各异。
- **co_optation**（1 项）

### co_optation
- **note**: 以免赋/护持/御前地位吸纳宗教领袖；以祈福/合法性服务换保护。
- **factions**（2 项）

### 佛/道/景教/伊斯兰/犹太等各自宗派
- **name**: 佛/道/景教/伊斯兰/犹太等各自宗派

### 御前/地方/信众不同立场
- **name**: 御前/地方/信众不同立场
- **recent_evidence**: 成吉思汗召见丘处机（1220s）/免赋（李志常《长春真人西游记》）。；1258年忽必烈主持佛道辩论；八思巴/藏传佛教受护持。；被征服地区有毁寺/强制改宗/税收等记录（Juvaini/Rashid al-Din/Jackson）。
- **appears_if**: fact.mongol.settled-clergy
- **cannot_if**: mongol.settled.clergy.absent

### status
- **state**: 条件性制度化：大汗诏令/护持/辩论；各教待遇因时/地/人而异
- **evidence**: 《长春真人西游记》/Juvaini/Rashid al-Din/Jackson 2017。
- **sources**（3 项）

### 李志常《长春真人西游记》
- **label**: 李志常《长春真人西游记》
- **type**: primary
- **note**: 成吉思汗与丘处机；汉文视角。

### Juvaini; Rashid al-Din
- **label**: Juvaini; Rashid al-Din
- **type**: primary
- **note**: 护持/毁寺/宗教政策；波斯官视角。

### Jackson 2017; Allsen 2001
- **label**: Jackson 2017; Allsen 2001
- **type**: secondary
- **note**: 蒙古与宗教研究。

### reachability
- **rarity**: rare
- **basis**: 1215年后随征服；1206入场时条件 mongol.settled.clergy=false，不自动生成
- **path**: 需征服定居区/取得僧道/教士，或事件/政策将条件置真
- **seat_refs**: seat.inner-asia.mongol-empire
- **year_window**: 1215；1368
- **notes**: 条件性思潮；不在初始 current_refs 中。避免“宗教宽容=现代多元”的误读。
- **programs**（3 项）

## programs
- **program_id**: program.mongol.steppe-unity
- **emic_name**: 千户—怯薛—札撒
- **gloss**: 今语注：以千户/百户编组、怯薛护卫—入质、札撒/大汗法令重组草原诸部并分封；不是现代“国家建设/军国主义”。
- **source_current_refs**: current.mongol.jasaq-order；current.mongol.tengri-mandate
- **tradition_refs**: tradition.mongol.jasaq；tradition.mongol.genealogy；tradition.mongol.tengri
- **concept_refs**: term.early.customary-law；term.early.kinship-ethics；term.early.sacred-order
- **diagnosis**: 草原诸部旧仇杀/私掠不止；牧户/属部需要可预期的分封与安全；大汗权威需超越部族、直接统率兵役/驿役。
- **claims**: 以千户/百户打散旧部族、由大汗任命那颜；以怯薛入卫/入质控制那颜子弟；以札撒/忽里台确立大汗权威与分封秩序；以战利品/牧场分封回报追随者
- **goals**（3 项）

### goals
- **claim**: 整编草原诸部为约95千户（1206，后增；数字有争议），统一兵役/驿役
- **priority**: 首要
- **note**: 以千户/百户/十户编制；那颜由大汗任命。

### goals
- **claim**: 建立怯薛护卫/近侍集团，强化大汗权威
- **priority**: 首要
- **note**: 约一万（后扩）；入卫/入质。

### goals
- **claim**: 以札撒/忽里台约束旧部、分封/赏功，维持联盟
- **priority**: 高
- **note**: 札撒/习惯+大汗令；忽里台推举/盟誓。
- **means**（3 项）

### means
- **means**: 千户/百户编组与那颜任命
- **conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **note**: 打散旧部族、重组属民。

### means
- **means**: 怯薛入卫/入质与轮值宿卫
- **conditions**: fact.mongol.khan-authority
- **note**: 以那颜子弟为质/近侍。

### means
- **means**: 札撒/忽里台/分封/战利品分配
- **conditions**: fact.mongol.steppe-unified
- **note**: 惩赏/盟誓/分封。

### timetable
- **order**: 先整编千户/百户（1206）；设怯薛/近侍（1206）；以札撒/忽里台分封/盟誓；以战利品/战果持续回报（对西夏/金/花剌子模）
- **horizons**（3 项）

#### horizons
- **year**: 1206
- **note**: 忽里台/千户/怯薛

#### horizons
- **year**: 1209
- **note**: 西夏称臣

#### horizons
- **year**: 1215
- **note**: 攻金中都
- **note**: 非固定阶段/自动升级；取决于战事/分封/继承。
- **supporters**: actor.mongol.khanate；actor.mongol.keshig；actor.mongol.noyan（新功臣/那可儿）
- **bearers**: actor.mongol.noyan（千户那颜）；actor.mongol.keshig；必阇赤/萨满/别乞
- **organizations**（3 项）

### 大汗斡耳朵
- **name**: 大汗斡耳朵

### 千户/百户
- **name**: 千户/百户

### 怯薛
- **name**: 怯薛
- **patrons**（2 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 战利品/被征服工匠
- **name**: 战利品/被征服工匠
- **beneficiaries**: 黄金家族/宗王；千户那颜/功臣；怯薛/那颜子弟
- **burden_bearers**: actor.mongol.pastoralists；被征服农耕区农民/工匠；家内奴/驱口
- **opponents**: 旧部贵族/未服诸部；旧萨满/别乞（争权）；抗拒编组者/背盟者
- **rivals**: 黄金家族内部宗王（争位/分封）；千户那颜世袭化/离心

### relations_to_RGP
- **R**: relation.mongol.pastoral；relation.mongol.tribute；relation.mongol.artisan
- **G**: goal.mongol.order
- **P**: policy.mongol.thousand；policy.mongol.keshig；policy.mongol.yam

### conditions
- **appears_if**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **cannot_if**: mongol.steppe.fragmented
- **note**: 1206年条件满足。
- **evidence_refs**（1 项）

### ev.program.mongol.unity
- **id**: ev.program.mongol.unity
- **statement**: 1206年千户/怯薛/札撒设置；1229/1246/1251/1260忽里台推举/争位。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Atwood 2004
- **status**: organized

### provenance
- **period**: 1206年忽里台—蒙古帝国/诸汗国
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-03
- **notes**: 纲领而非现代政党/主义；支持/承担者具体。

## programs
- **program_id**: program.mongol.relay-trade
- **emic_name**: 护商—站赤
- **gloss**: 今语注：保护商队/使节、设置站赤/驿路、以牌符/护商诏令吸纳跨绿洲—草原贸易；不是现代“重商主义/世界市场”。
- **source_current_refs**: current.mongol.jasaq-order
- **tradition_refs**: tradition.mongol.jasaq；tradition.mongol.tengri
- **concept_refs**: term.early.customary-law
- **diagnosis**: 商路/使节安全无保障则贸易/贡赋/信息受限；商队被杀/受辱会引发冲突（如讹答剌1218）；帝国需驿传/信息/物资。
- **claims**: 保护商队/使节，惩罚劫掠/毁约；设置/维护站赤（驿路）与站户；以便利贸易/使节换贡赋/信息/奢侈品；对定居区征工匠/税籍以支持
- **goals**（3 项）

### goals
- **claim**: 保障商路/使节安全（护商诏令/牌符）
- **priority**: 高
- **note**: 1206年初始；商路摩擦可致战争。

### goals
- **claim**: 设置站赤/驿路，传递诏令/军情并供给使节
- **priority**: 高
- **note**: 1206后逐步；1230s窝阔台推广。

### goals
- **claim**: 吸纳回回/畏兀儿/粟特商人，以贸易/斡脱/贡礼服务帝国
- **priority**: 中
- **note**: 商队/使节/合伙；后设斡脱。
- **means**（3 项）

### means
- **means**: 护商诏令/牌符/惩劫掠
- **conditions**: fact.mongol.khan-authority
- **note**: 以大汗权威保护商旅。

### means
- **means**: 站赤/驿路与站户
- **conditions**: fact.mongol.conquered-settled
- **note**: 1206入场条件未满足；需要征服/版图扩张。

### means
- **means**: 使节/商队往来与斡脱合伙
- **conditions**: fact.mongol.merchants-protected
- **note**: 1206初始条件可满足。

### timetable
- **order**: 护商/使节（1206起）；站赤设置（1206后/1230s推广）；税籍/工匠（1215/1234后）
- **horizons**（3 项）

#### horizons
- **year**: 1206
- **note**: 护商/使节

#### horizons
- **year**: 1218
- **note**: 讹答剌事件

#### horizons
- **year**: 1230
- **note**: 窝阔台站赤
- **note**: 非自动；商路冲突/征服决定。
- **supporters**: actor.mongol.khanate；actor.mongol.merchants；actor.mongol.noyan（驿传/战利品）
- **bearers**: actor.mongol.merchants；actor.mongol.noyan；站户/驿夫
- **organizations**（3 项）

### 大汗斡耳朵
- **name**: 大汗斡耳朵

### 商队/商团
- **name**: 商队/商团

### 站赤
- **name**: 站赤
- **patrons**（2 项）

### 大汗/宗王
- **name**: 大汗/宗王

### 回回/畏兀儿商人
- **name**: 回回/畏兀儿商人
- **beneficiaries**: 大汗/宗王；商人/商团；使节/驿传使用者
- **burden_bearers**: 站户/驿夫；被征服区农民/工匠（税籍/匠籍）
- **opponents**: 劫掠者/敌境统治者；税吏/地方豪强（盘剥）
- **rivals**: 其他商路/海路（后期）；敌对汗国/宗王

### relations_to_RGP
- **R**: relation.mongol.caravan；relation.mongol.tribute；relation.mongol.pastoral
- **G**: goal.mongol.order
- **P**: policy.mongol.yam；policy.mongol.thousand

### conditions
- **appears_if**: fact.mongol.khan-authority；fact.mongol.merchants-protected
- **cannot_if**: mongol.merchants.protected.collapsed
- **note**: 1206年护商条件满足；站赤需后续条件。
- **evidence_refs**（1 项）

### ev.program.mongol.relay
- **id**: ev.program.mongol.relay
- **statement**: 成吉思汗护商/使节；1218讹答剌事件；窝阔台时期站赤推广（《秘史》/志费尼/拉施特）。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Atwood 2004
- **status**: organized

### provenance
- **period**: 1206—1368
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-03

## programs
- **program_id**: program.mongol.conquest-reward
- **emic_name**: 征伐—封赏
- **gloss**: 今语注：以对西夏/金/花剌子模等的征伐取得战利品、工匠、税源，并以分封/赏功回报黄金家族/那颜/怯薛；不是现代殖民征服或民族扩张。
- **source_current_refs**: current.mongol.tengri-mandate；current.mongol.jasaq-order
- **tradition_refs**: tradition.mongol.tengri；tradition.mongol.genealogy；tradition.mongol.jasaq
- **concept_refs**: term.early.sacred-order；term.early.customary-law
- **diagnosis**: 草原牧业承载有限/战利品/封赏需持续；旧部/那颜忠诚需回报；南邻金/西夏与西部商路构成机会/威胁。
- **claims**: 以征伐取得战利品/工匠/税源；以分封/赏功回报黄金家族/那颜/怯薛/牧户；以长生天命/札撒正当化征服/和议；对被征服区征工匠/税籍/驿役
- **goals**（3 项）

### goals
- **claim**: 对西夏/金/花剌子模等征伐，取得贡赋/战利品/工匠
- **priority**: 高
- **note**: 1209西夏称臣；1211—1215攻金；1219—1221花剌子模。

### goals
- **claim**: 分封/赏功以维持联盟；被征服区设税籍/达鲁花赤
- **priority**: 高
- **note**: 宗王/那颜/怯薛；1230s后制度化。

### goals
- **claim**: 以长生天命/札撒正当化征服与统治
- **priority**: 中
- **note**: 大汗诏令/史书；有选择地援引。
- **means**（3 项）

### means
- **means**: 骑兵/复合弓/攻城/降附工匠
- **conditions**: fact.mongol.steppe-unified
- **note**: 军事优势+工匠/技术吸收。

### means
- **means**: 分封/战利品/税籍（忽必/莎余儿合勒）
- **conditions**: fact.mongol.khan-authority
- **note**: 回报追随者；被征服者承担。

### means
- **means**: 诏令/长生天命/札撒正当化
- **conditions**: fact.mongol.khan-authority
- **note**: 大汗诏书/史书。

### timetable
- **order**: 1209西夏称臣；1211—1215攻金（1215中都）；1218讹答剌/1219—1221西征花剌子模；1234灭金/1258巴格达/1279灭宋
- **horizons**（3 项）

#### horizons
- **year**: 1209
- **note**: 西夏

#### horizons
- **year**: 1215
- **note**: 金中都

#### horizons
- **year**: 1219
- **note**: 花剌子模
- **note**: 非必然；商路摩擦/继承/对手决定；可能失败/分裂。
- **supporters**: actor.mongol.khanate；actor.mongol.noyan；actor.mongol.keshig；actor.mongol.pastoralists（战利品/封赏）
- **bearers**: actor.mongol.keshig；actor.mongol.noyan；被征服区降附精英/工匠
- **organizations**（3 项）

### 大汗斡耳朵
- **name**: 大汗斡耳朵

### 千户/百户
- **name**: 千户/百户

### 怯薛
- **name**: 怯薛
- **patrons**（2 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族

### 战利品/被征服税源
- **name**: 战利品/被征服税源
- **beneficiaries**: 黄金家族/宗王；那颜/功臣；怯薛/士兵（战利品份额）
- **burden_bearers**: 被征服区平民/农民/工匠/妇女儿童；actor.mongol.pastoralists（兵役/驿役）
- **opponents**: 金/西夏/花剌子模/阿拔斯哈里发/南宋；被征服区抵抗者
- **rivals**: 黄金家族宗王（争位/分封）；其他汗国/地方割据

### relations_to_RGP
- **R**: relation.mongol.tribute；relation.mongol.artisan；relation.mongol.pastoral；relation.mongol.caravan
- **G**: goal.mongol.order
- **P**: policy.mongol.thousand；policy.mongol.keshig；policy.mongol.yam

### conditions
- **appears_if**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **cannot_if**: mongol.khan.authority.collapsed
- **note**: 1206年条件满足；扩张成败取决于后续。
- **evidence_refs**（1 项）

### ev.program.mongol.conquest
- **id**: ev.program.mongol.conquest
- **statement**: 1209—1221对西夏/金/花剌子模的征伐与分封/赏功；《秘史》/志费尼/拉施特/《元史》。
- **evidence_status**: attested
- **source_refs**: Juvaini；Rashid al-Din；Atwood 2004；May 2018
- **status**: organized

### provenance
- **period**: 1206—1260/1368
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-03
- **notes**: 征服暴力在被征服者/ H 中保留；不写“必然扩张”。
- **goalClusters**（1 项）

## goal.mongol.order
- **id**: goal.mongol.order
- **seat_ref**: seat.inner-asia.mongol-empire
- **statement**: 以千户—怯薛—札撒统一草原，止息部族仇杀/私掠；以战利品、牧场分封与互市回报追随者，并保护商路/使节以吸纳跨绿洲—草原贸易。

### genealogy
- **program_refs**: program.mongol.steppe-unity；program.mongol.relay-trade
- **current_refs**: current.mongol.tengri-mandate；current.mongol.jasaq-order
- **tradition_refs**: tradition.mongol.tengri；tradition.mongol.genealogy；tradition.mongol.jasaq
- **coalition_interests**: 黄金家族/宗王：大汗权威与封地；那可儿/功臣：那颜任命/战利品；怯薛/那颜子弟：近侍/入质与上升；牧户：安全/牧地/战利品份额（也承担兵役）；回回/畏兀儿商人：道路安全/利润
- **dependencies**: 战利品/战果持续；那颜/怯薛合作；商路/互市（战利品/物资）；站赤/驿路（后期）
- **external_pressures**: 旧部贵族/未服诸部；金/西夏/花剌子模；商路安全/使节（讹答剌1218）
- **path_dependencies**: 1206年忽里台推举；千户编组打散旧部族；怯薛设立；护商/使节
- **supporters**（5 项）

### actor.mongol.khanate
- **name**: actor.mongol.khanate

### actor.mongol.keshig
- **name**: actor.mongol.keshig

### actor.mongol.noyan（新功臣/那可儿）
- **name**: actor.mongol.noyan（新功臣/那可儿）

### actor.mongol.merchants
- **name**: actor.mongol.merchants

### actor.mongol.pastoralists（战利品/安全期待）
- **name**: actor.mongol.pastoralists（战利品/安全期待）
- **payers**（3 项）

### actor.mongol.pastoralists（兵役/驿役）
- **name**: actor.mongol.pastoralists（兵役/驿役）

### 站户/驿夫
- **name**: 站户/驿夫

### 被征服区农民/工匠（后续税籍/匠籍）
- **name**: 被征服区农民/工匠（后续税籍/匠籍）
- **opponents**（3 项）

### 旧部贵族/未服诸部
- **name**: 旧部贵族/未服诸部

### 旧萨满/别乞（争权）
- **name**: 旧萨满/别乞（争权）

### 背盟/叛部/劫掠者
- **name**: 背盟/叛部/劫掠者
- **promise**: 止息草原仇杀/私掠；以千户/怯薛/札撒给追随者以属民、牧场与战利品；道路安全、可预期的保护/税则以吸纳商队/使节；以长生天命护佑。
- **criteria**（4 项）

### criteria
- **who**: 大汗/黄金家族
- **standard**: 千户/怯薛/兵役；战利品分封；商路安全

### criteria
- **who**: 千户那颜/怯薛
- **standard**: 属民/兵役/入卫；封赏

### criteria
- **who**: 牧户/属民
- **standard**: 牧地/安全；兵役/驿役负担

### criteria
- **who**: 回回/畏兀儿商人
- **standard**: 道路安全/税则可预期
- **horizon**: 1206—1227（成吉思汗）；后至1260大汗国
- **tensions**: 大汗集权/千户那颜世袭化；分封/继承与联盟团结；牧户兵役负担与牧业承载；征服暴力与“护持/贸易”并存；护商/贸易与敌境冲突
- **test_state**: untested
- **reinterpretation_options**: 以长生天命重新解释征伐/和议；以札撒/祖制约束大汗/宗王；以“护持/免赋”吸纳宗教领袖（1215后）；以“护商/使节”正当化西征

### deviation_cost
- **coalition**: 那颜/怯薛离心、分封不满；商人/宗王利益受损、站户逃亡
- **current**: 长生天命/大汗权威受损；札撒/护商信誉受损
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.mongol.order
- **id**: ev.goal.mongol.order
- **statement**: 1206年忽里台/千户/怯薛/札撒；1229/1246/1251/1260推举/争位；1206年后护商/使节与1218讹答剌事件。
- **evidence_status**: attested
- **source_refs**: The Secret History of the Mongols；Juvaini；Atwood 2004；May 2018
- **notes**: W0 单 claim 顶层形式（schema 稳定）；护商/贸易目标并入 statement/criteria/tensions，并由 program.mongol.relay-trade 承载。
- **policyTemplates**（3 项）

## policy.mongol.thousand
- **id**: policy.mongol.thousand
- **domain**: military
- **name**: 千户—百户编组（札撒）
- **proposed_by**: 成吉思汗/黄金家族
- **forum_requirements**（1 项）

### 忽里台/大汗廷
- **name**: 忽里台/大汗廷
- **vetoes**（1 项）

### vetoes
- **who**: 旧部贵族/千户那颜（抗拒编组/夺属）
- **executors**: actor.mongol.khanate；actor.mongol.noyan
- **clauses**（2 项）

### clauses
- **clause**: 以千户/百户/十户编组草原诸部，那颜由大汗任命/可撤换。
- **right_or_obligation**: 牧户/属部提供兵役/驿役；那颜统率/分封。

### clauses
- **clause**: 约95千户（1206，后增；数字有争议）；分封/战利品按札撒/忽里台分配。
- **right_or_obligation**: 大汗—那颜—牧户的义务/权利结构。

### payments
- **who_pays**: actor.mongol.pastoralists；被征服区平民（后续）
- **who_benefits**: actor.mongol.khanate；actor.mongol.noyan
- **unaccounted**: 家内奴/驱口；未被编入册的逃亡/隐匿者
- **delays**（1 项）

### delays
- **note**: 千户编组/旧部打散需时间；那颜世袭化/抗拒会拖延。
- **distortion_directions**: 旧部贵族抗拒/属民被打散→编组拖延；那颜世袭化→大汗控制减弱；过度征发→牧户逃亡
- **conditions**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **if_no_action**: 草原仍以旧部族/牧团为主，大汗难以直接征发/分封；旧仇杀/私掠持续，战利品分配不稳。
- **reversibility**: 可被宗王/那颜割据/部族复起部分逆转；但千户/分封框架在后世仍被援引。
- **variants**（1 项）

### 万户/达鲁花赤（定居区改编）
- **name**: 万户/达鲁花赤（定居区改编）
- **note**: 1206后在被征服农耕区与千户并置/改造。
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1206年蒙古高原/忽里台后
- **outcome**: 千户/怯薛/札撒建立；旧部贵族被吸收/镇压；牧户以兵役/驿役换安全/战利品。
- **outcome_class**: A（条件具备）
- **sources**: The Secret History of the Mongols；Atwood 2004

### cross_context_examples
- **context**: 1260—1264继承战争
- **outcome**: 千户/那颜/宗王分裂，忽里台共识破裂；大汗国实际分裂。
- **outcome_class**: D（条件变化/反噬）
- **sources**: Morgan 1986；Allsen 2001
- **effect_hooks**: change_register；add_obligation

### applies_if
- **regions**: OZ-03
- **era_bands**: B3
- **years**: 1206
- **facts**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004; May 2018
- **label**: The Secret History of the Mongols; Atwood 2004; May 2018
- **note**: 千户/百户/那颜；数字/年代争议。
- **notes**: 模板可被后续汗国调整；不是现代“国家建设”。

## policy.mongol.keshig
- **id**: policy.mongol.keshig
- **domain**: military
- **name**: 怯薛护卫军（入卫/入质/近侍）
- **proposed_by**: 成吉思汗/黄金家族
- **forum_requirements**（1 项）

### 大汗廷/斡耳朵
- **name**: 大汗廷/斡耳朵
- **vetoes**（1 项）

### vetoes
- **who**: 千户那颜（不舍子弟入卫/入质）
- **executors**: actor.mongol.khanate；actor.mongol.keshig
- **clauses**（2 项）

### clauses
- **clause**: 设怯薛（护卫军），由千户/百户/十户那颜子弟入卫，轮值宿卫并充近侍（约一万，后扩；约数）。
- **right_or_obligation**: 那颜子弟入卫/入质；大汗得护卫/近侍；怯薛得近宠/上升。

### clauses
- **clause**: 怯薛可外任官职/那颜，成为大汗控制千户与培养官员的渠道。
- **right_or_obligation**: 大汗/黄金家族：控制那颜；怯薛：上升通道。

### payments
- **who_pays**: 千户/百户那颜（子弟入卫）；怯薛/随从（服役）
- **who_benefits**: actor.mongol.khanate；actor.mongol.keshig
- **unaccounted**: 随从/家内奴；女性/家属
- **delays**（1 项）

### delays
- **note**: 入卫/轮值需子弟到位；那颜抗拒/牧业紧张会拖延。
- **distortion_directions**: 那颜不舍子弟入卫/入质→员额不足；怯薛世家化/近侍专权→大汗/其他那颜失控；继承战争→怯薛分裂
- **conditions**: fact.mongol.khan-authority
- **if_no_action**: 大汗缺近卫/近侍；那颜子弟不受控制；信息/侍卫不足，权威受损。
- **reversibility**: 怯薛可扩编/裁撤/世家化；后世元代仍为近侍/官员来源。
- **variants**（1 项）

### 元代怯薛/近侍政治
- **name**: 元代怯薛/近侍政治
- **note**: 员额扩至万余人；世家化/近侍干政。
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1206年忽里台后
- **outcome**: 怯薛/入卫/轮值设立；那颜子弟入质，大汗近侍/护卫增强。
- **outcome_class**: A（条件具备）
- **sources**: The Secret History of the Mongols；Atwood 2004

### cross_context_examples
- **context**: 1260—1264继承战争
- **outcome**: 怯薛/近侍随宗王分裂，成为争位工具；大汗权威受损。
- **outcome_class**: D（条件变化/反噬）
- **sources**: Morgan 1986；Allsen 2001
- **effect_hooks**: change_register；add_obligation

### applies_if
- **regions**: OZ-03
- **era_bands**: B3
- **years**: 1206
- **facts**: fact.mongol.khan-authority
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004
- **label**: The Secret History of the Mongols; Atwood 2004
- **note**: 怯薛/入卫/入质；员额/年代争议。
- **notes**: 与 clause.mongol.keshig 配套的模板；不是现代“常备军/军校”。

## policy.mongol.yam
- **id**: policy.mongol.yam
- **domain**: infrastructure
- **name**: 站赤—驿路
- **proposed_by**: 大汗/必阇赤
- **forum_requirements**（1 项）

### 大汗廷/斡耳朵
- **name**: 大汗廷/斡耳朵
- **vetoes**（2 项）

### vetoes
- **who**: 站户/被征服区（逃亡/负担）

### vetoes
- **who**: 地方那颜/豪强（截留/盘剥）
- **executors**: actor.mongol.noyan；actor.mongol.keshig
- **clauses**（2 项）

### clauses
- **clause**: 设站赤/驿路，配驿马/粮草/住宿；使节/信使凭牌符使用。
- **right_or_obligation**: 站户承担站役；使节/信使得供给；大汗得信息/军令。

### clauses
- **clause**: 1206后逐步；1230s窝阔台推广/制度化。
- **right_or_obligation**: 站户可免其他赋役（条件性）但负担重。

### payments
- **who_pays**: 站户/驿夫；被征服区农民（粮草）
- **who_benefits**: actor.mongol.khanate；使节/信使；获批商队
- **unaccounted**: 站户家属/妇女/儿童；逃亡/隐匿者
- **delays**（1 项）

### delays
- **note**: 站赤成网需征服/版图扩张；1206年入场时条件未满足（mongol.conquered.settled=false）。
- **distortion_directions**: 站户逃亡/负担过重→驿传废弛；那颜/使节盘剥/私用→站户困弊；战争破坏→驿路中断
- **conditions**: fact.mongol.conquered-settled；fact.mongol.khan-authority
- **if_no_action**: 军情/诏令传递慢；商队/使节无供给；对远方的控制/贸易受限。
- **reversibility**: 站赤可废弛/中断；后世可重建。
- **variants**（1 项）

### 汉地站赤/元代驿站
- **name**: 汉地站赤/元代驿站
- **note**: 与州县/站户/牌符制度结合。
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1230s窝阔台时期
- **outcome**: 站赤推广/制度化；使节/商队/军情更便捷；站户负担加重。
- **outcome_class**: A（征服后条件具备）
- **sources**: Juvaini；Atwood 2004

### cross_context_examples
- **context**: 1206年入场（仅草原）
- **outcome**: 条件未满足（mongol.conquered.settled=false），不强行成网；仅有零星驿传/使节。
- **outcome_class**: C（条件不足）
- **sources**: Atwood 2004
- **effect_hooks**: change_register；open_route；add_obligation

### applies_if
- **regions**: OZ-03；OZ-01；OZ-06
- **era_bands**: B3
- **years**: 1230
- **facts**: fact.mongol.conquered-settled；fact.mongol.khan-authority
- **sources**（1 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 站赤/yam；1206年是否成网争议；本模板条件性。
- **notes**: W2 入场（1206）作为后续可选模板；不在 in_force_policies。
- **policies**（2 项）

## clause.mongol.thousand
- **id**: clause.mongol.thousand
- **clauseId**: clause.mongol.thousand
- **policyRef**: policy.mongol.thousand
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1206
- **proposedBy**: 成吉思汗/黄金家族（忽里台）
- **forum**: venue.mongol.kuriltai
- **executors**: actor.mongol.khanate；actor.mongol.noyan
- **program_refs**: program.mongol.steppe-unity
- **evidence_refs**: ev.policy.mongol.thousand

### execution
- **executor**: actor.mongol.noyan
- **requires**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-03
- **register**: thousand_households
- **op**: add
- **value**: 95
- **unit**: 千户（约数）
- **note**: 《秘史》/《史集》系统计约95千户；后增；户数/兵力不写死。

#### distortion
- **if**: fact.mongol.old-lineage-resistance
- **direction**: 旧部贵族抗拒编组/属民被打散，编组与分封拖延
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 千户那颜/怯薛
- **who_bears**: 旧部贵族；牧户/属民
- **harms**: 旧部仇杀/抗拒被镇压；属民被迁/被打散；编组拖延/封赏不均

###### magnitude
- **basis**: 条件性失真（mongol.old.lineage.resistance）；不写具体伤亡/数量
- **text_concise**: 旧部抗拒编组，千户之制推行受阻，分封与属民纠纷丛生。
- **text_explicit**: 旧部贵族不愿属民被打散，抗拒千户编组；大汗以军力/分封/夺属相压，部分属民被迁并被编入他部，编组与战利品分配因此拖延。
- **distribution**: 旧部贵族/新功臣/牧户承担不同代价

###### accounting
- **counted**: 旧部贵族/那颜；被编组的牧户
- **uncounted**: 逃亡/隐匿者；家内奴/驱口

#### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 千户那颜
- **who_bears**: 草原牧户/属民
- **harms**: 兵役/驿役负担；旧部被打散/迁徙；抗拒者被镇压

##### magnitude
- **basis**: 千户编制/兵役；不写固定加成或具体人口数
- **text_concise**: 千户编组推行，牧户按百户/十户承担兵役与驿役；旧部被打散。
- **text_explicit**: 大汗以千户/百户/十户重编草原诸部，命那颜统率、牧户承担兵役与驿役；旧部贵族或归附、或抗拒被镇压，属民被打散并入他部。
- **distribution**: 大汗/那颜得权；牧户承担兵役/驿役

##### accounting
- **counted**: 千户/百户/十户；那颜
- **uncounted**: 逃亡/隐匿者；家内奴/驱口

#### consequenceOnExecute
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 千户那颜/怯薛
- **who_bears**: 草原牧户/属民
- **harms**: 兵役/驿役；属民被编组/迁并

##### magnitude
- **basis**: 千户编组（约95千户，后增；数字有争议）
- **text_concise**: 千户之制设立约九十五千户；牧户按编制承担兵役，那颜由大汗任命。
- **text_explicit**: 依《秘史》/《史集》的记载，成吉思汗以约九十五个千户（后增；数字有争议）重编草原诸部，那颜由大汗任命/分封，牧户按百户/十户承担兵役与驿役。
- **distribution**: 大汗/黄金家族/那颜/怯薛/牧户

##### accounting
- **counted**: 千户/百户/十户；那颜/怯薛
- **uncounted**: 未入册/逃亡者；家内奴/驱口

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 千户那颜/怯薛
- **who_bears**: 牧户/属民；大汗/那颜
- **harms**: 兵役/驿役不足；牧户逃亡/反抗；那颜离心/分封争端

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 千户/兵役长期不履行，牧户逃亡、那颜离心，大汗权威受损。
- **text_explicit**: 若千户/百户长期不能提供兵役/驿役，牧户或逃亡/反抗，那颜或截留属民/战利品；大汗须以征伐/分封/惩罚重建控制，否则联盟离心。
- **distribution**: 牧户/那颜/大汗

###### accounting
- **counted**: 千户/那颜
- **uncounted**: 逃亡/隐匿者

## clause.mongol.keshig
- **id**: clause.mongol.keshig
- **clauseId**: clause.mongol.keshig
- **policyRef**: policy.mongol.keshig
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1206
- **proposedBy**: 成吉思汗/黄金家族
- **forum**: venue.mongol.ordo
- **executors**: actor.mongol.khanate；actor.mongol.keshig
- **program_refs**: program.mongol.steppe-unity
- **evidence_refs**: ev.policy.mongol.keshig

### execution
- **executor**: actor.mongol.keshig
- **requires**: fact.mongol.khan-authority
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-03
- **register**: keshig_troops
- **op**: set
- **value**: 10000
- **unit**: 人（约数）
- **note**: 《秘史》载怯薛一万（后扩至万余人）；员额为约数。

#### distortion
- **if**: fact.mongol.pastoral-overstretch
- **direction**: 牧业承载不足/那颜不愿子弟入卫，怯薛员额不足/质量下降
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 怯薛/那颜
- **who_bears**: 那颜子弟；牧户/属民
- **harms**: 入卫/入质被拖延；那颜不满；大汗近侍不足

###### magnitude
- **basis**: 条件性失真（mongol.pastoral.overstretch）；不写固定数值
- **text_concise**: 那颜不愿子弟入卫，怯薛员额不足，大汗近侍与护卫削弱。
- **text_explicit**: 若牧业承载紧张或那颜不舍子弟入卫/入质，怯薛的轮值与近侍不足；大汗或以强制/封赏补足，但那颜不满加剧。
- **distribution**: 那颜/怯薛/大汗

###### accounting
- **counted**: 那颜/怯薛
- **uncounted**: 普通牧户/家内奴

#### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 怯薛/那颜
- **who_bears**: 那颜子弟；年轻随从
- **harms**: 入卫/入质；轮值宿卫/随征伤亡；远离本部的控制

##### magnitude
- **basis**: 怯薛约一万人（后扩；约数）
- **text_concise**: 那颜子弟入卫/入质，轮值宿卫；大汗得近侍与护卫，那颜得近宠/也失部分子弟控制。
- **text_explicit**: 大汗命千户/百户/十户那颜子弟入卫（兼入质），分班轮值宿卫、随征与充近侍；约一万怯薛（后扩；约数）既是护卫，也是大汗控制那颜/培养官员的渠道。
- **distribution**: 大汗/黄金家族/那颜/怯薛

##### accounting
- **counted**: 怯薛/那颜子弟
- **uncounted**: 随从/家内奴；女性/家属

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 成吉思汗/黄金家族
- **who_executes**: 怯薛/千户
- **who_bears**: 大汗；那颜/牧户
- **harms**: 近侍/护卫不足；那颜失去子弟控制；大汗权威受损

###### magnitude
- **basis**: 条件性后果；不写固定数值
- **text_concise**: 怯薛轮值/入卫长期废弛，大汗近侍与护卫不足，权威受损。
- **text_explicit**: 若那颜不愿/不能送子弟入卫，怯薛轮值与近侍废弛；大汗或以罚、夺属、征伐相压，但那颜离心/内争的风险上升。
- **distribution**: 大汗/那颜/怯薛

###### accounting
- **counted**: 大汗/那颜
- **uncounted**: 逃亡/隐匿者/家内奴
- **obligations**（1 项）

## obligation.mongol.military-service
- **id**: obligation.mongol.military-service
- **instance**: relation.mongol.pastoral
- **type**: 兵役—驿役（千户/百户/十户）
- **terms**: 千户/百户/十户出丁从征、轮值/供驿；站户（1206后）出马/粮/住宿；约95千户（1206，后增；数字有争议）。
- **status**: active
- **addedYear**: 1206
- **executor**: actor.mongol.noyan

### execution
- **executor**: actor.mongol.noyan
- **requires**: fact.mongol.steppe-unified；fact.mongol.khan-authority
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-03
- **register**: mobilized_troops
- **op**: add
- **value**: 10000
- **unit**: 人（年度征发/轮值，试点估算）
- **note**: 按千户/百户征发；1206年无确数，取约数为试点估算，非史料确证。

#### distortion
- **if**: fact.mongol.pastoral-overstretch
- **direction**: 牧业承载不足/过度征发→牧户逃亡/兵役不足
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 大汗/千户那颜
- **who_executes**: 那颜/百户
- **who_bears**: 牧户/属民
- **harms**: 牧业劳力不足；逃亡/被追索；家内奴/驱口负担

###### magnitude
- **basis**: 条件性失真；不写固定数值
- **text_concise**: 兵役/驿役过重，牧户逃亡或反抗，千户兵丁不足。
- **text_explicit**: 若战事频繁/分封不均，牧户须出丁、供马、负担驿役；劳力/牧业受影响，逃亡者被追索或为奴，那颜也难以足额征发。
- **distribution**: 牧户/家内奴/那颜/大汗

###### accounting
- **counted**: 千户/百户；那颜
- **uncounted**: 逃亡/隐匿者；家内奴/驱口

#### consequence
- **who_orders**: 大汗/千户那颜
- **who_executes**: 千户/百户/十户
- **who_bears**: actor.mongol.pastoralists；家内奴/驱口
- **harms**: 兵役/随征伤亡；驿役/马匹/粮草负担；牧场/家庭分离

##### magnitude
- **basis**: 千户编制；约95千户（约数）；年度动员数为试点估算
- **text_concise**: 牧户按千户/百户出丁从征、供驿役；战利品/封赏回报与负担并存。
- **text_explicit**: 千户那颜按编制向牧户征发兵丁/驿役，牧户随征、供马与粮草；战利品/封赏由大汗按札撒分配，但被征发者与家内奴/驱口承担了伤亡与分离。
- **distribution**: 牧户承担兵役/驿役；那颜/大汗得兵源/战利品

##### accounting
- **counted**: 千户/百户/十户；那颜；大汗
- **uncounted**: 家内奴/驱口；女性/儿童；逃亡/隐匿者

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 大汗/千户那颜
- **who_executes**: 怯薛/千户
- **who_bears**: 牧户/属民；那颜
- **harms**: 兵役/驿役不足；牧户被追索/夺畜；那颜被撤/夺属

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 兵役/驿役拖欠，千户兵丁不足；大汗催征、夺属或治罪，牧户压力更重。
- **text_explicit**: 若千户/百户长期拖欠兵役/驿役，大汗/那颜即以夺属、罚畜、追索逃亡者相加；牧户或进一步逃亡/反抗，那颜或截留属民。
- **distribution**: 牧户/那颜/大汗

###### accounting
- **counted**: 千户/百户
- **uncounted**: 逃亡/隐匿者；家内奴/驱口

### consequence
- **note**: 拖欠→千户/大汗以夺属/罚畜/追索相加；条件性，无固定数值。
- **evidence_refs**: ev.obligation.mongol.military
- **facts**（11 项）

## fact.mongol.pastoral
- **id**: fact.mongol.pastoral
- **region_id**: OZ-03
- **domain**: 牧
- **aspect**: 地
- **statement**: 蒙古高原地处草原—森林—荒漠过渡，以马/羊/牛等畜牧为主；牧业承载受草场/水源/气候限制，需季节性转场与交换/掠夺/贸易补充。
- **evidence**: 《秘史》/《史集》与草原生态研究；游牧并非“无农业/无城市”。

### magnitude
- **value**: 0
- **unit**: 不设精确值（草原牧业/人口无确数；试点估算/争议）
- **basis**: 1206年蒙古人口/畜群无确数；本包不编造。
- **carrier**: actor.mongol.pastoralists；actor.mongol.noyan
- **constraint**: 草场/水源/气候；战事/征发会破坏牧业；需战利品/互市/被征服区补给。

### trend
- **direction**: stable
- **evidence**: 1206年后随征服/统一，牧户负担与战利品流入变化；无长期趋势确证。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### The Secret History of the Mongols; Morgan 1986; Khazanov 1984（W1 来源）
- **label**: The Secret History of the Mongols; Morgan 1986; Khazanov 1984（W1 来源）
- **note**: 游牧经济与蒙古社会；避免“游牧=掠夺”。

## fact.mongol.kuriltai
- **id**: fact.mongol.kuriltai
- **region_id**: OZ-03
- **domain**: 政
- **aspect**: 合
- **statement**: 蒙古大汗由忽里台（黄金家族/那颜/贵戚聚会）推举，决定征伐/分封；1206年铁木真被推举为成吉思汗；1229/1246/1251/1260各有推举/争位。忽里台非全民议会/成文议会。
- **evidence**: 《秘史》/《史集》/《元史》；1206年忽里台；1259—1264争位。
- **carrier**: actor.mongol.khanate；千户那颜；黄金家族/宗王
- **constraint**: 共识与实力/系谱/战功并用；缺席/反对可致争位；无固定票决/程序。

### trend
- **direction**: worsening
- **evidence**: 1260年两处忽里台各自推举，1264阿里不哥降；大汗国实际分裂。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004; May 2018
- **label**: The Secret History of the Mongols; Atwood 2004; May 2018
- **note**: 忽里台/推举/争位。

## fact.mongol.neighbors
- **id**: fact.mongol.neighbors
- **region_id**: OZ-03
- **domain**: 军/外
- **aspect**: 安
- **statement**: 1206年蒙古仅据草原；南为西夏/金，西为乃蛮/蔑儿乞残部、畏兀儿/哈剌鲁与花剌子模，西南为吐蕃/南宋（后）。商路/使节（回回商人）往来已存。
- **evidence**: 《秘史》/《史集》/《元史》；1209西夏称臣、1211—1215攻金、1219—1221花剌子模。
- **carrier**: actor.mongol.khanate；actor.mongol.merchants；actor.mongol.noyan
- **constraint**: 多线战争/扩张会拉长补给线；商路摩擦/使节事件可致战争（讹答剌1218）。

### trend
- **direction**: improving
- **evidence**: 1206—1260蒙古扩张至华北/中亚/西亚；但代价/抵抗/分裂并存。
- **valid_from**: 1206
- **valid_to**: 1260
- **sources**（1 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 蒙古对外关系/征服。

## fact.mongol.relay
- **id**: fact.mongol.relay
- **region_id**: OZ-03
- **domain**: 运/信息
- **aspect**: 器
- **statement**: 蒙古在1206后逐步设置站赤（驿路），以站户/驿马供应使节/信使；1230s窝阔台时期推广/制度化。1206年入场时成网站赤条件未具备。
- **evidence**: 《史集》/志费尼；窝阔台时期站赤；1206年是否成网有争议。
- **carrier**: actor.mongol.noyan；站户/驿夫；必阇赤
- **constraint**: 站户负担/逃亡/战乱会废弛；驿站需要粮草/马匹/道路/安全。

### trend
- **direction**: improving
- **evidence**: 1230s后站赤网络扩展；14世纪部分废弛。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 站赤/yam；1206年是否成网争议。

## fact.mongol.steppe-unified
- **id**: fact.mongol.steppe-unified
- **region_id**: OZ-03
- **domain**: 政/军
- **aspect**: 合
- **statement**: 1206年铁木真在斡难河源忽里台被推举为成吉思汗，草原诸部名义上统一；千户/怯薛/札撒开始重编诸部（实际臣服/叛服仍在）。
- **evidence**: 《蒙古秘史》忽里台/千户/怯薛；《史集》；千户数/参与范围有争议。
- **carrier**: actor.mongol.khanate；千户那颜/功臣；怯薛
- **constraint**: 旧部贵族/未服诸部/林中百姓未必立即臣服；统一依赖分封/战利品/军力持续。

### trend
- **direction**: stable
- **evidence**: 1206年后继续征伐西夏/金/花剌子模；草原统一不等于帝国稳固（1260后分裂）。
- **valid_from**: 1206
- **valid_to**: 1260
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004; May 2018
- **label**: The Secret History of the Mongols; Atwood 2004; May 2018
- **note**: 1206年忽里台/千户/怯薛；数字/细节争议。

## fact.mongol.khan-authority
- **id**: fact.mongol.khan-authority
- **region_id**: OZ-03
- **domain**: 政
- **aspect**: 合
- **statement**: 大汗权威由忽里台推举、黄金家族/成吉思汗系谱、怯薛/近侍与札撒共同支撑；1206年成吉思汗权威高，但须持续分封/战功回报那颜/宗王。
- **evidence**: 《秘史》/《史集》；1206年忽里台；1229/1246/1251/1260推举/争位显示权威的条件性。
- **carrier**: actor.mongol.khanate；actor.mongol.keshig；黄金家族/宗王
- **constraint**: 大汗权威非绝对集权；依赖那颜/怯薛合作、分封/战利品、忽里台/系谱共识；继承/分封可致争位。

### trend
- **direction**: stable
- **evidence**: 1206—1259大汗权威大体维持；1259—1264争位后大汗国实际分裂。
- **valid_from**: 1206
- **valid_to**: 1260
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004; May 2018
- **label**: The Secret History of the Mongols; Atwood 2004; May 2018
- **note**: 忽里台/怯薛/札撒/继承。

## fact.mongol.merchants-protected
- **id**: fact.mongol.merchants-protected
- **region_id**: OZ-03
- **domain**: 商
- **aspect**: 合
- **statement**: 成吉思汗重视商路/使节：1206年后回回/畏兀儿商人与使节往来；护商/惩劫掠是札撒/大汗权威的一部分。1218年讹答剌商队/使节事件成为西征导火索。
- **evidence**: 《秘史》/志费尼/拉施特；1218讹答剌事件；斡脱（元代）。
- **carrier**: actor.mongol.khanate；actor.mongol.merchants；actor.mongol.noyan
- **constraint**: 护商依赖大汗权威/道路安全/使节礼遇；商队被杀/受辱或劫掠会导致战争/商路中断。

### trend
- **direction**: improving
- **evidence**: 1206年后护商/使节；1218讹答剌→1219西征；1230s站赤/元代斡脱更制度化。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 商队/使节/讹答剌事件；立场各异。

## fact.mongol.old-lineage-resistance
- **id**: fact.mongol.old-lineage-resistance
- **region_id**: OZ-03
- **domain**: 政/军
- **aspect**: 安
- **statement**: 旧部贵族/萨满（如通天巫帖卜腾格里，约1206—1209）与新千户/怯薛秩序存在冲突；局部抗拒/背叛会发生，但非全草原持续大规模叛乱（条件性）。
- **evidence**: 《秘史》通天巫事件；旧部贵族/林中百姓的臣服过程；事件细节/年代有争议。
- **carrier**: 旧部贵族/旧萨满；actor.mongol.khanate/怯薛
- **constraint**: 若分封不公/战利品减少/过度征发，抗拒会增强；大汗以军力/分封/夺属/萨满仪式压制。

### trend
- **direction**: stable
- **evidence**: 1206—1227大汗以征伐/分封压制；1260后宗王争位取代旧部反抗成为主要分裂条件。
- **valid_from**: 1206
- **valid_to**: 1260
- **sources**（1 项）

### The Secret History of the Mongols; Atwood 2004
- **label**: The Secret History of the Mongols; Atwood 2004
- **note**: 通天巫/旧部/千户编组；争议。

## fact.mongol.pastoral-overstretch
- **id**: fact.mongol.pastoral-overstretch
- **region_id**: OZ-03
- **domain**: 牧
- **aspect**: 地
- **statement**: 草原牧业承载有限；连续征发/兵役/驿役/战事可能造成牧场劳力不足、牧户逃亡/被追索与兵丁不足（条件性风险，非1206年已发生）。
- **evidence**: 《秘史》/《史集》/元代站户/牧户困弊记载；游牧经济研究；无系统统计。
- **carrier**: actor.mongol.pastoralists；千户那颜；站户
- **constraint**: 牧业受草场/水源/气候限制；战事/征发/分封不均会加剧；可从战利品/互市/被征服区补给缓解。

### trend
- **direction**: stable
- **evidence**: 1206年初始未发生（false）；随长期战争/驿役可恶化（条件性）。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### The Secret History of the Mongols; Morgan 1986; 元代站赤/牧户记载
- **label**: The Secret History of the Mongols; Morgan 1986; 元代站赤/牧户记载
- **note**: 牧业/征发/站户负担；推断性。

## fact.mongol.settled-clergy
- **id**: fact.mongol.settled-clergy
- **region_id**: OZ-03
- **domain**: 文/教
- **aspect**: 合
- **statement**: 1206年蒙古尚未纳入定居区僧道/教士；1215年攻金/1219年后中亚征服，佛/道/景教/伊斯兰/犹太等教士/寺院进入大汗视野，护持/免赋/辩论渐成（1215后条件）。
- **evidence**: 《长春真人西游记》（成吉思汗召见丘处机，1220s）；1258佛道辩论；志费尼/拉施特。
- **carrier**: actor.mongol.khanate；actor.mongol.clergy；必阇赤
- **constraint**: 护持以政治忠诚/祈福/服务为条件；有毁寺/强制/偏袒；不同宗派/地区待遇不同。

### trend
- **direction**: improving
- **evidence**: 1215后随征服，护持/免赋/辩论增多；并非现代多元宽宥。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### 李志常《长春真人西游记》; Juvaini; Rashid al-Din; Jackson 2017
- **label**: 李志常《长春真人西游记》; Juvaini; Rashid al-Din; Jackson 2017
- **note**: 护持/辩论/毁寺；立场各异。

## fact.mongol.conquered-settled
- **id**: fact.mongol.conquered-settled
- **region_id**: OZ-03
- **domain**: 政/军
- **aspect**: 地
- **statement**: 1206年蒙古尚未征服定居农耕区；1215年取金中都、1219年后中亚、1234灭金、1258巴格达、1279灭南宋。站赤/税籍/匠户等随征服扩张（1206年入场条件未具备）。
- **evidence**: 《秘史》/志费尼/拉施特/《元史》；征服时间线。
- **carrier**: actor.mongol.khanate；actor.mongol.noyan；被征服区降附精英
- **constraint**: 征服依赖军事/后勤/工匠/降附精英；被征服区抵抗、气候/疫病、继承/分裂会改变扩张。

### trend
- **direction**: improving
- **evidence**: 1206—1279持续扩张；1260后诸汗国并立；征服并非必然/无代价。
- **valid_from**: 1206
- **valid_to**: 1368
- **sources**（1 项）

### Juvaini; Rashid al-Din; Atwood 2004; May 2018
- **label**: Juvaini; Rashid al-Din; Atwood 2004; May 2018
- **note**: 征服时间线与条件；破坏规模争议。
- **outcomes**（3 项）

## outcome.mongol.conquest-sack
- **id**: outcome.mongol.conquest-sack
- **who_orders**（1 项）

### 成吉思汗/黄金家族/宗王
- **name**: 成吉思汗/黄金家族/宗王
- **who_executes**（3 项）

### 蒙古军队/千户
- **name**: 蒙古军队/千户

### 怯薛/近侍
- **name**: 怯薛/近侍

### 降附军队/工匠
- **name**: 降附军队/工匠
- **who_bears**（4 项）

### 被征服城市/农耕区平民
- **name**: 被征服城市/农耕区平民

### 工匠/被俘者
- **name**: 工匠/被俘者

### 妇女/儿童
- **name**: 妇女/儿童

### 被强制迁徙/奴役者（驱口）
- **name**: 被强制迁徙/奴役者（驱口）
- **harms**: 屠城/杀戮；掠夺/毁产；强制迁徙；奴役/驱口；战争伴随的饥荒/疫病

### magnitude
- **basis**: 志费尼/拉施特/《元史》载屠城、毁城、强制迁徙、工匠分拨；具体人口/伤亡数字争议大，本包不写精确数字。
- **note**: 不把数字当确证；不猎奇化。
- **distribution**: 被征服城市/农耕区承担暴力与迁徙；征服者/士兵/宗王获得战利品、工匠与土地；降附精英可能保位/合作。
- **text_concise**: 城破后，军队按令掠夺、屠杀或迁徙人口；部分工匠被保留并分拨。
- **text_explicit**: 城破后，士兵按大汗/宗王命令掠夺财物、屠杀抵抗者，并将部分工匠/人口强制迁徙、分拨给宗王/千户；被留下者沦为驱口/匠户。征服者以战利品/工匠/税源回报追随者，而被征服的平民、妇女与儿童承担死亡、迁徙、分离与奴役。
- **mechanism_effects**: emit_consequence；migrate_population
- **sources**（3 项）

### Juvaini, The History of the World-Conqueror
- **label**: Juvaini, The History of the World-Conqueror
- **note**: 花剌子模/中亚城市攻破/屠城/迁徙；波斯官视角。

### Rashid al-Din, Jami al-Tawarikh
- **label**: Rashid al-Din, Jami al-Tawarikh
- **note**: 征服/城市/工匠；宫廷视角。

### Jackson 2017; Morgan 1986
- **label**: Jackson 2017; Morgan 1986
- **note**: 征服暴力/破坏规模争议；避免“和平贸易”抹去暴力。
- **contestation**（1 项）

### contestation
- **note**: 伤亡/破坏数字争议大；征服者/波斯/汉文史料立场不同；本包不写精确数字。

### memory
- **note**: 被征服地区的创伤记忆与后世史书；多经胜利者/宫廷史官记录，受害者自述稀少。

### accounting
- **counted**: 城市/工匠/被编入册者；战利品/税源
- **uncounted**: 被杀的平民；逃亡/隐匿者；未入册的妇女/儿童伤亡；被奴役者的姓名/社群
- **notes**: 两档只改叙述，机制/沉重感同源；不写具体伤亡数字。

## outcome.mongol.relay-burden
- **id**: outcome.mongol.relay-burden
- **who_orders**（1 项）

### 大汗/必阇赤/宗王
- **name**: 大汗/必阇赤/宗王
- **who_executes**（3 项）

### 站户/驿夫
- **name**: 站户/驿夫

### 地方那颜/州县官吏
- **name**: 地方那颜/州县官吏

### 使用驿站的使节/信使
- **name**: 使用驿站的使节/信使
- **who_bears**（3 项）

### 站户
- **name**: 站户

### 被征服区农民（粮草）
- **name**: 被征服区农民（粮草）

### 驿夫家属/妇女/儿童
- **name**: 驿夫家属/妇女/儿童
- **harms**: 站役/驿马/粮草负担；过用/盘剥/逃亡；农业/牧业劳力损失；家庭分离

### magnitude
- **basis**: 元代站户/驿传负担见《元史》/《史集》；无统一数字，本包不写精确值；1206年站赤尚未成网。
- **note**: 条件性：窝阔台1230s后推广/元代站户困弊。
- **distribution**: 站户/沿途农民承担马匹/粮草/住宿；使节/信使/获批商队受益；大汗得信息/军令/物资。
- **text_concise**: 站赤设立后，站户出马/粮/住宿供使节；使用过频或盘剥则站户困弊/逃亡。
- **text_explicit**: 站赤沿驿路设站，站户须备驿马、粮草、住处供使节/信使换乘；使节/宗王/军官频繁使用、地方那颜盘剥或战争破坏，使站户负担加重、逃亡或被追索，沿途农民也被征粮草。驿传便利了大汗的军令/贸易，代价由站户与沿途农户承担。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### Juvaini; Rashid al-Din; Atwood 2004
- **label**: Juvaini; Rashid al-Din; Atwood 2004
- **note**: 站赤/yam；窝阔台时期推广；站户负担。

### 《元史》站赤/站户记载
- **label**: 《元史》站赤/站户记载
- **note**: 元代站赤制度与站户困弊；明朝史臣编纂。
- **contestation**（1 项）

### contestation
- **note**: 站户/驿传实际负担与规模因地区/时期差异大；无统一统计。

### memory
- **note**: 站赤/驿站作为帝国交通/信息制度被后世记述；站户/驿夫的负担少被记录。

### accounting
- **counted**: 站户/驿马/粮草；使节/信使
- **uncounted**: 站户家属/妇女/儿童；逃亡/隐匿者；沿途未被入册的农民

## outcome.mongol.military-household
- **id**: outcome.mongol.military-household
- **who_orders**（1 项）

### 大汗/黄金家族
- **name**: 大汗/黄金家族
- **who_executes**（2 项）

### 千户/百户那颜
- **name**: 千户/百户那颜

### 怯薛/十户
- **name**: 怯薛/十户
- **who_bears**（3 项）

### actor.mongol.pastoralists
- **name**: actor.mongol.pastoralists

### 家内奴/驱口
- **name**: 家内奴/驱口

### 被征发的随军家属
- **name**: 被征发的随军家属
- **harms**: 兵役/随征伤亡；驿役/马匹/粮草；家庭分离/牧场劳力不足；战利品分配不均的怨望

### magnitude
- **basis**: 千户编制/约95千户（1206，后增；约数）；年度动员数为试点估算；不写具体伤亡/人口。
- **note**: 约数/争议；不把守户数当总人口。
- **distribution**: 牧户/属民承担兵役/驿役与分离；大汗/那颜/怯薛得兵源/战利品；战功者可上升。
- **text_concise**: 牧户按千户/百户出丁随征、供驿役；战利品/封赏回报与伤亡/分离并存。
- **text_explicit**: 千户那颜按编制向牧户征发兵丁，牧户自备马匹/粮草随征，或承担驿役；胜则按札撒分享战利品/封赏，败或久战时则伤亡、牧场劳力不足、家庭分离；家内奴/驱口与随军家属承担更重的劳役与风险。
- **mechanism_effects**: add_obligation；change_register
- **sources**（2 项）

### The Secret History of the Mongols; Atwood 2004; May 2018
- **label**: The Secret History of the Mongols; Atwood 2004; May 2018
- **note**: 千户/兵役/战利品；约数/争议。

### Morgan 1986; Khazanov 1984（W1 来源）
- **label**: Morgan 1986; Khazanov 1984（W1 来源）
- **note**: 游牧社会兵役/牧业；避免“游牧=掠夺”。
- **contestation**（1 项）

### contestation
- **note**: 千户数/人口/动员数无确数；本包用约数/试点估算并标争议。

### memory
- **note**: 《秘史》/史书多记大汗/那颜战功；牧户/家内奴的负担与伤亡少被记录。

### accounting
- **counted**: 千户/百户/十户；那颜/怯薛；战利品/封赏
- **uncounted**: 家内奴/驱口；女性/儿童；逃亡/隐匿者；牧业劳力损失
- **registers**（4 项）

## registers
- **region**: OZ-03
- **register**: thousand_households
- **value**: 95
- **unit**: 千户（约数）
- **year**: 1206
- **basis**: 《秘史》/《史集》系统计约95千户（后增）；数字/户数/兵力有争议，取约数。
- **note**: 试点估算/约数；不代表精确人口/户数。

## registers
- **region**: OZ-03
- **register**: keshig_troops
- **value**: 10000
- **unit**: 人（约数）
- **year**: 1206
- **basis**: 《秘史》载怯薛一万（后扩至万余人）；员额为约数。
- **note**: 约数；与千户/兵力不重复计为总人口。

## registers
- **region**: OZ-03
- **register**: mobilized_troops
- **value**: 0
- **unit**: 人（年度征发/轮值，试点估算）
- **year**: 1206
- **basis**: 初始为0；义务执行时按千户/百户征发，年度值为试点估算，非史料确证。
- **note**: 规则用领域量；不显示为排名/分数。

## registers
- **region**: OZ-03
- **register**: relay_stations
- **value**: 0
- **unit**: 站（1206年尚未成网；后续设置）
- **year**: 1206
- **basis**: 1206年成网站赤未具备；窝阔台时期（1230s）推广/制度化。
- **note**: 条件性；站赤模板执行后变化。
