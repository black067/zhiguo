# 元 · seat.east-asia-core.yuan

- 编号：seat.east-asia-core.yuan
- 入局年：1271
- 起始年：1271；主盘终年 1900
- 该席全部可入局年（号表）：1271（本文件为其中 1271 年）
- 来源条数：8
- 原文字数（汉字，含全部字段）：约 38,268
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.yuan
- **dossier_ref**: dossier.east-asia-core.yuan
- **area_era_ref**: OZ-01-B3
- **start_year**: 1271
- **entry_year**: 1271
- **entry_period**: E6

## arena
- **forums**（3 项）

### venue.yuan.court
- **id**: venue.yuan.court
- **name**: 大都/上都—朝会/中书省/枢密院/御史台/怯薛（大元朝廷）
- **note**: 1271忽必烈国号大元/大都/上都；中书省/枢密院/御史台/怯薛/黄金家族/忽里台；诏令/朝议/财政/军事/礼仪；南宋仍在（后征服）。

### venue.yuan.province
- **id**: venue.yuan.province
- **name**: 行省/路府州县/达鲁花赤/站户/农民—税粮/科差/徭役
- **note**: 行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/站户/农民/工匠；税粮/科差/站役/徭役/签军；色目/斡脱/包税；江南（1279后）。

### venue.yuan.post
- **id**: venue.yuan.post
- **name**: 站赤/驿路/宝钞/斡脱/色目/回回/海路—驿传/贸易
- **note**: 站赤/驿路/站户/驿马/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/西域/中亚/南海/藏地；1271即具站赤/宝钞；海运/漕运（1280s后）。
- **vetoes**（4 项）

### vetoes
- **who**: 忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/宗王
- **note**: 大汗/大元皇帝/忽里台/宗王/怯薛/中书省/枢密院/御史台；汉法/蒙古旧制/色目财政/汉人世侯；汗位/继承/条件性。

### vetoes
- **who**: 宗王/漠北/千户/怯薛/蒙古军（条件性）
- **note**: 蒙古旧制/千户/怯薛/牧户/军户/马匹/分封/汗位；与汉地行省/汉法/集权张力；条件性。

### vetoes
- **who**: 南宋/南人/江南士绅/农民（1271仍在；1279后为被征服者）
- **note**: 南宋朝廷/临安/崖山（后）/文天祥/陆秀夫/张世杰；江南士绅/农民/商人抵抗/合作/条件性。

### vetoes
- **who**: 站户/农民/工匠/儒生/汉人世侯/色目/斡脱（条件性）
- **note**: 税粮/科差/站役/徭役/签军/宝钞贬值/包税/达鲁花赤/逃亡/抗争；条件性。
- **ruling_coalition**（5 项）

## 忽必烈/大元皇帝/大汗—黄金家族—怯薛—中书省/枢密院/御史台
- **name**: 忽必烈/大元皇帝/大汗—黄金家族—怯薛—中书省/枢密院/御史台
- **role**: 1271国号大元/大都/上都；大汗/大元皇帝/忽里台/怯薛/中书省/枢密院/御史台；行省/达鲁花赤/站赤/宝钞/税粮/科差；南宋仍在（1279后征服）

## 蒙古宗王/千户/怯薛/蒙古军/草原牧户/军户
- **name**: 蒙古宗王/千户/怯薛/蒙古军/草原牧户/军户
- **role**: 蒙古/宗王/千户/怯薛/蒙古军/牧户/军户/马匹/驿传；与汉地行省/汉法并存/条件性

## 色目/回回/畏兀儿/斡脱/达鲁花赤—财政官/商人/工匠
- **name**: 色目/回回/畏兀儿/斡脱/达鲁花赤—财政官/商人/工匠
- **role**: 色目/回回/斡脱/财政/包税/宝钞/达鲁花赤/站赤/贸易/西域/中亚/南海/藏地

## 汉人/汉人世侯/汉官/儒生/站户/农民/工匠
- **name**: 汉人/汉人世侯/汉官/儒生/站户/农民/工匠
- **role**: 汉地/中原/华北/州县/汉官/儒生/书院/站户/农民/工匠；税粮/科差/站役/徭役/签军；合作/承担/条件性

## 南宋/南人/江南（1271仍在；1279后为被征服者）
- **name**: 南宋/南人/江南（1271仍在；1279后为被征服者）
- **role**: 南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰；江南士绅/农民/商人；1271未被征服
- **initial_goal_cluster_refs**: goal.yuan.order
- **initial_current_refs**: current.yuan.mongol-yuan；current.yuan.multi-culture
- **in_force_policies**: clause.yuan.post-currency
- **actor_refs**: actor.yuan.court；actor.yuan.mongol；actor.yuan.semuren；actor.yuan.han；actor.yuan.south

## entry_card
- **who_rules**: 忽必烈（大元皇帝/大汗）—黄金家族—怯薛—中书省/枢密院/御史台—行省/达鲁花赤
- **promise**: 1271年忽必烈国号大元/大都；以行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱/汉人世侯/汉官/儒生/色目/回回组织大元；礼遇藏传/伊斯兰/儒/道；蒙古/色目/汉人/南人（后）并存；南宋仍在（1279后征服）。
- **who_waits_for_failure**: 南宋/南人/江南（1271仍在，1279后被征服）；宗王/漠北/汗位（条件性）；站户/农民/工匠/儒生/汉人世侯（条件性）；色目/斡脱/包税纠纷（条件性）
- **debts**: 对蒙古宗王/千户/怯薛/蒙古军/牧户的权位/分封/马匹/驿传承诺；对色目/回回/斡脱/财政/包税/达鲁花赤的财政/商路/宝钞承诺；对汉人世侯/汉官/儒生/书院/道 教团的汉地秩序/州縣/礼遇承诺；对藏传/伊斯兰/儒/道 教团的礼遇/免役/寺产/礼仪承诺（条件性）
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.yuan.administration
- **note**: 行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差；1271即具但依赖蒙古/色目/汉人协作；南宋仍在、宝钞/财政/包税/站役有张力。

### bottlenecks
- **fact**: fact.yuan.mongol-yuan
- **note**: 忽必烈/大汗/大元/黄金家族/怯薛/宗王/千户；汗位/继承/漠北/分封/条件性；非“皇权无限/单一民族”。

### bottlenecks
- **fact**: fact.yuan.multi-religion
- **note**: 藏传/伊斯兰/儒/道 并存；礼遇/免役/寺产/礼仪/教派冲突/条件性；非“单一教权/铁板”。
- **undercurrents**: 漠北/宗王/汗位/蒙古旧制与汉法/行省/集权的张力（条件性）；南宋/江南/抵抗/崖山（后）/南人/被征服者（后）；税粮/科差/站役/徭役/签军/宝钞/包税/达鲁花赤/色目/斡脱/汉人/南人负担（条件性）；藏传/伊斯兰/儒/道/也里可温/萨满并存/礼遇/冲突（条件性）；斡脱/贸易/站赤/西域/中亚/南海/藏地/海路（后海运/漕运）
- **paths**: 忽必烈（1271大元）—黄金家族/怯薛—中书省/枢密院/御史台；行省—达鲁花赤—路府州县—汉人世侯/汉官/儒生—站户/农民/工匠；色目/回回/斡脱—财政/包税/宝钞/站赤/贸易—西域/中亚/南海/藏地；蒙古宗王/千户/怯薛/蒙古军/牧户/军户—草原/漠北/马匹/驿传；藏传/伊斯兰/儒/道 教团—僧/喇嘛/回回/儒生/道士—礼仪/寺产（条件性）；南宋/南人/江南—1279崖山后为被征服者—四等人制（1310s后）
- **regions**: OZ-01；OZ-01-B3
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1271
- **end_year**: 1368
- **label**: 元（1271—1368；本 pack 取 1271 国号大元，南宋仍在）
- **note**: 1271忽必烈国号大元/大都；行省/达鲁花赤/站赤/宝钞/税粮/科差；南宋仍在（1276临安/1279崖山/南人为后）；1310s四等人制（后）；1280s海运/漕运（后）；1350s元末/红巾/1368明（后）；不写“蒙古=落后/元=单纯外来/已灭南宋/四等人制已在1271”。

## visibility
- **default**: court
- **note**: 大元朝廷/中书省/枢密院/御史台/怯薛/行省/达鲁花赤/色目/汉官/儒生；站户/农民/工匠/女性/儿童/南人（后）多无自述，经官修《元史》/《元典章》/《通制条格》/拉施特《史集》/波斯文/汉文/后世研究推断。
- **composite_note**: 真实王朝/制度/人物/事件为主；入场处境、部分行动者边界与“站户/农民/工匠/南人/教团”概括为据证复合；不虚构统治者。数字（税粮/宝钞/人口/站户/军额）为约数/争议/试点估算。
- **evidence**（2 项）

## ev.yuan.1271
- **id**: ev.yuan.1271
- **statement**: 1271年忽必烈国号大元/大都（至元八年）；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/汉人/南人（后）并在；藏传/伊斯兰/儒/道并存；南宋仍在（1279崖山后）。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；《通制条格》；Rossabi 1988；Franke & Twitchett (eds.) 1994
- **date**: 1271
- **place**: 大都/上都/中原/华北/江南（后）
- **uncertain**: 1271国号大元/大都营建/南宋仍在；色目/斡脱/站户/税粮/宝钞数额/四等人制年代（1310s后）有争议；本包不写死细节。

## ev.yuan.1279
- **id**: ev.yuan.1279
- **statement**: 1276临安/1279崖山/南宋灭/南人/江南（后）；四等人制（1310s后）；1280s海运/漕运（后）；1350s元末/红巾/1368明（后）。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《元史》；Franke & Twitchett (eds.) 1994；Rossabi 1988
- **date**: 1276—1368
- **place**: 江南/崖山/大都/漠北
- **uncertain**: 征服南宋进程/南人/四等人制/海运/元末有争议；为1271后条件性发展。
- **disputes**（2 项）

## dispute.yuan.character
- **id**: dispute.yuan.character
- **question**: 元是“外来征服王朝/中国王朝/蒙古王朝/大元”？
- **positions**: 忽必烈/大元/大汗/黄金家族/中书省/汉法/行省/达鲁花赤/色目/汉人/南人；蒙古/草原/漠北/宗王；王朝/征服王朝/多元拼合；有争议；本包不写“单纯外来/蒙古=落后/汉化=进步定论”。
- **note**: 写具体忽必烈/大元/行省/达鲁花赤/站赤/宝钞/蒙古/色目/汉人/南人/教团/征服/负担，不写目的论。

## dispute.yuan.four-class
- **id**: dispute.yuan.four-class
- **question**: 四等人制（蒙古/色目/汉人/南人）何时形成/是否法律明文？
- **positions**: 元代文献/《元典章》/《通制条格》/后世研究；1310s前后/科举/任官/刑罚/地方；四等人制为后世概括/有争议；本包以“1310s后/条件性”处理，不写1271已定。
- **note**: 以具体任官/科举/刑罚/达鲁花赤/南人（后）描述，避免“四等人=1271现行/铁板”。

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物/事件为主；入场处境与部分站户/农民/工匠/南人/教团表述为据证复合；不虚构统治者。
- **attested_part**: 1271忽必烈国号大元/大都；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/色目/回回/畏兀儿/汉人/南人（后）；藏传/伊斯兰/儒/道并存；南宋仍在（1279崖山后）；四等人制（1310s后）/海运（1280s后）/元末（1350s后）。
- **composite_part**: 入场卡；税粮/宝钞/站户/军额/人口/驿马/商税/教团规模为约数/争议/试点估算；站户/农民/工匠/女性/儿童/南人/被征服者/教团表述为推断。
- **source_confidence**: medium
- **notes**: W5 席位包（同批/非主名单）；真实为主+复合标注+争议；人物细节与史料核验留 W6；无 events/nodes（时间不足，按 architect 说明不阻塞）。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.yuan

## names
- **endonym**: 大元（1271年忽必烈国号大元；大汗/大元皇帝）；蒙古/大蒙古国（1206后）；本席取1271大元
- **exonyms**: Yuan；元；元朝；大元；蒙古/Yeke Mongghol Ulus（外称）；元（后世分期）
- **period**: 1271—1368（本 pack 入场1271；dossier 跨元代至1368；1279崖山/1310s四等人/1350s元末为后）

## composite_mark
- **type**: mixed
- **reason**: 真实王朝/制度/人物/事件为主；入场处境与部分站户/农民/工匠/南人/教团表述为据证复合；不虚构统治者。
- **attested_part**: 1271忽必烈国号大元/大都；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/色目/回回/畏兀儿/汉人/南人（后）；藏传/伊斯兰/儒/道并存；南宋仍在（1279崖山后）。
- **composite_part**: 入场卡；税粮/宝钞/站户/军额/人口/驿马/商税/教团规模为约数/争议/试点估算；站户/农民/工匠/女性/儿童/南人/被征服者/教团表述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《元史》《元典章》《通制条格》《经世大典》（辑本）《蒙古秘史》、拉施特《史集》、志费尼《世界征服者史》、《马可·波罗行纪》（后）及现代研究（Rossabi、Franke & Twitchett、Dardess、Endicott-West、Farmer、Schurmann、Jackson）重建；入场处境为复合；数字争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体人物细节（如忽必烈晚年/伯颜/阿合马/桑哥/脱脱/朱元璋名单），以集体行动者/职务/群体为主；站户/农民/工匠/女性/儿童/南人/被征服者/教团以制度/史料推断与承担者方式写入。
- **region_refs**: OZ-01；SR-01-01；OZ-03
- **production_facts**: fact.yuan.mongol-yuan；fact.yuan.administration；fact.yuan.multi-religion；fact.yuan.south-conquered；fact.yuan.four-class；fact.yuan.sea-transport；fact.yuan.late-yuan
- **relation_instances**: relation.yuan.administration；relation.yuan.exchange；relation.yuan.south
- **tradition_refs**: tradition.yuan.mongol；tradition.yuan.han-ru；tradition.yuan.tibetan-islam
- **actor_refs**: actor.yuan.court；actor.yuan.mongol；actor.yuan.semuren；actor.yuan.han；actor.yuan.south
- **institution_refs**: institution.yuan.province；institution.yuan.postal-currency；institution.yuan.religions
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 忽必烈/大元朝廷/汉法派 vs 蒙古宗王/漠北/汗位/蒙古旧制
- **note**: 忽必烈/大元/行省/汉法/色目财政 vs 宗王/漠北/千户/怯薛/分封/汗位；汗位/继承/条件性；不是“蒙古铁板/单一”。
- **evidence**: 《元史》；Rossabi 1988; Jackson 2017。

## internal_differences
- **cleavage**: 蒙古/色目/斡脱 vs 汉人/汉人世侯/汉官/儒生/站户/农民/工匠
- **note**: 色目/回回/斡脱/财政/包税/达鲁花赤 vs 汉人/汉官/儒生/站户/农民/工匠；税粮/科差/站役/徭役/签军/宝钞/条件性；非“单一民族/阶级”。
- **evidence**: 《元史》；Endicott-West 1989; Dardess 1973。

## internal_differences
- **cleavage**: 大元 vs 南宋/南人/江南（1271仍在/1279后被征服）
- **note**: 1271南宋仍在/临安/崖山（后）；文天祥/陆秀夫/张世杰/宋遗民/南人/江南士绅/农民/商人；抵抗/合作/条件性。
- **evidence**: 《宋史》《元史》；Franke & Twitchett (eds.) 1994。

## internal_differences
- **cleavage**: 藏传/伊斯兰/儒/道 教团 vs 大元礼遇/免役/寺产/礼仪/冲突
- **note**: 藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺；多元/兼容/冲突/条件性；非“单一教权/铁板”。
- **evidence**: 《元史》；Schaeffer/van Schaik; Halperin。
- **conflicts**（3 项）

## conflict.yuan.1271
- **id**: conflict.yuan.1271
- **when**: 1271—1279
- **between**: 大元（忽必烈/蒙古军/汉军/汉人世侯） vs 南宋/临安/崖山
- **issue**: 1271国号大元/大都；1276临安/1279崖山/南宋灭（后）；南人/江南/被征服（后）；征服/战争/赋役/签军/江南士绅/农民。
- **outcome**: 大元征服南宋/南人/江南（后）；江南士绅/农民/商人/被征服者承担不同代价；不是“无代价统一/已灭南宋于1271”。
- **evidence_status**: attested
- **note**: 《宋史》《元史》；Franke & Twitchett (eds.) 1994；征服进程/南人评价有争议；本包不写死细节。

## conflict.yuan.1277
- **id**: conflict.yuan.1277
- **when**: 1277—1368
- **between**: 大元/行省/色目/斡脱 vs 站户/农民/工匠/汉人世侯/宗王/教团（条件性）
- **issue**: 税粮/科差/站役/徭役/签军/宝钞/包税/达鲁花赤/色目/斡脱；站户/农民/工匠/逃亡/抗争；宗王/漠北/条件性；藏传/伊斯兰/儒/道 礼遇/免役/冲突；元末/红巾（后）。
- **outcome**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/教团得利/条件性；站户/农民/工匠/南人/被征服者承担；元末/红巾/明（后）；评价争议。
- **evidence_status**: attested
- **note**: 《元史》《元典章》《通制条格》；Dardess 1973; Farmer 1994；站户/农民/工匠负担与抗争评价有争议。

## conflict.yuan.1280s
- **id**: conflict.yuan.1280s
- **when**: 1280s后（条件性）
- **between**: 大元/行省/海道/漕司 vs 船户/江南/站户/农民
- **issue**: 海运/漕运（1280s后）/船户/江南粮/大都/漕运；1271未行海运；条件性/后。
- **outcome**: 海运/漕运/船户/江南粮/大都（后）；船户/江南/农民承担；条件性；评价争议；非“1271已有海运”。
- **evidence_status**: attested
- **note**: 《元史·食货志》；海运/漕运年代/规模有争议；为后/条件性。
- **external_links**（5 项）

## 草原—绿洲—农耕—丝路
- **ref**: NET-05
- **name**: 草原—绿洲—农耕—丝路
- **note**: 蒙古/漠北/漠南/西域/中亚/波斯/钦察/南海（后）；马/皮毛/丝/瓷/茶/站赤/斡脱/贸易；1271后。

## 欧亚—内亚—中亚
- **ref**: NET-06
- **name**: 欧亚—内亚—中亚
- **note**: 蒙古/宗王/钦察/伊利/察合台/窝阔台（后）/西域/中亚/波斯/罗斯；站赤/斡脱/贸易/使节；后/条件性。

## 南海—印度洋贸易圈
- **ref**: NET-07
- **name**: 南海—印度洋贸易圈
- **note**: 泉州/广州/市舶/南海/印度洋/香药/瓷/丝/色目/回回/南人（后）；1279后；条件性。

## 内亚—蒙古高原—藏地
- **ref**: NET-08
- **name**: 内亚—蒙古高原—藏地
- **note**: 蒙古/藏传/喇嘛/萨迦/八思巴（后）/宣政院（后）/藏地/西夏/畏兀儿；1260s—1271条件性；后。

## 东亚—朝鲜半岛—日本
- **ref**: NET-09
- **name**: 东亚—朝鲜半岛—日本
- **note**: 高丽/日本/征东行省（后）/元军/远征日本（后）/贸易/使节；后/条件性。
- **succession_graph**（3 项）

## succession_graph
- **from**: 大蒙古国/大汗（1206后）
- **to**: 大元（1271）
- **year**: 1271
- **type**: 国号/建都
- **note**: 1271忽必烈国号大元/大都；大汗/大元皇帝；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/站赤/宝钞；南宋仍在。
- **condition**: 忽必烈1260/汗位/漠北诸王/条件性；南宋仍在。

## succession_graph
- **from**: 南宋/临安/崖山
- **to**: 大元/南人/江南
- **year**: 1279
- **type**: 征服/统合（后）
- **note**: 1276临安/1279崖山/南宋灭；南人/江南/被征服（后）；四等人制（1310s后）。
- **condition**: 1271后/条件性；征服进程/抵抗/合作/评价争议。

## succession_graph
- **from**: 大元（1271—1368）
- **to**: 明（1368后）
- **year**: 1368
- **type**: 易姓/元末（后）
- **note**: 1350s元末/红巾/群雄/1368明/大都/元廷北迁（后）；北元/蒙古诸部（后）。
- **condition**: 元末/红巾/条件性；本包不写“元=短命/必然灭亡”。
- **seat_refs**: seat.east-asia-core.yuan
- **currents_by_era**（5 项）

## currents_by_era
- **era**: B3（1271入局）
- **current_ref**: current.yuan.mongol-yuan
- **note**: 忽必烈—大元—行省/达鲁花赤/站赤/宝钞—蒙古/色目/汉人/南人（后）：1271即具条件（mongol-yuan/administration）；南宋仍在。

## currents_by_era
- **era**: B3（1271入局）
- **current_ref**: current.yuan.multi-culture
- **note**: 藏传/伊斯兰/儒/道 并存—教团/僧/喇嘛/回回/儒生/道士：1271即具条件（multi-religion/administration）。

## currents_by_era
- **era**: B3（1279后/条件性）
- **candidate_ref**: current.yuan.south-conquest
- **note**: 征服南宋—崖山—南人/江南（后）；fact.yuan.south-conquered=false at 1271；四等人制（1310s后）。

## currents_by_era
- **era**: B3（1280s后/条件性）
- **candidate_ref**: current.yuan.sea-transport
- **note**: 海运—漕运—船户/江南粮（后）；fact.yuan.sea-transport=false at 1271；1280s后/条件性。

## currents_by_era
- **era**: B4（1350s—1368后/条件性）
- **candidate_ref**: current.yuan.late-yuan
- **note**: 元末—红巾—群雄—明（后）；fact.yuan.late-yuan=false at 1271；1350s后/条件性。
- **sources**（8 项）

## 宋濂等《元史》（官修，明初）
- **label**: 宋濂等《元史》（官修，明初）
- **type**: primary
- **note**: 大元/忽必烈/行省/达鲁花赤/站赤/宝钞/税粮/科差/色目/汉人/南人；官修/后世/仓促；本纪/志/列传有立场与疏漏。；成书/年代待考；W11 书目补全

## 《元典章》/《通制条格》/《经世大典》（辑本）
- **label**: 《元典章》/《通制条格》/《经世大典》（辑本）
- **type**: primary
- **note**: 元代法令/条格/行政/税粮/站赤/宝钞/科举/职官；官修；站户/农民/工匠/南人/女性多经官府记录。；成书/年代待考；W11 书目补全

## 拉施特《史集》/志费尼《世界征服者史》/《蒙古秘史》
- **label**: 拉施特《史集》/志费尼《世界征服者史》/《蒙古秘史》
- **type**: primary
- **note**: 蒙古/宗王/千户/忽里台/大汗/西域/波斯/蒙元世界；波斯文/蒙古文/汉文转译；立场/年代有争议。；成书/年代待考；W11 书目补全

## 《马可·波罗行纪》/《宋史》/《金史》
- **label**: 《马可·波罗行纪》/《宋史》/《金史》
- **type**: primary
- **note**: 大都/行省/站赤/宝钞/江南/南宋；《马可·波罗》真实性与成书有争议；《宋史》为元修；本包慎用。；成书/年代待考；W11 书目补全

## Herbert Franke & Denis Twitchett (eds.), The Cambridge History of China Vol. 6: Alien Regimes and Border States, 907—1368, Cambridge University Press, 1994
- **label**: Herbert Franke & Denis Twitchett (eds.), The Cambridge History of China Vol. 6: Alien Regimes and Border States, 907—1368, Cambridge University Press, 1994
- **type**: secondary
- **note**: 辽/金/元/西夏/蒙古/征服王朝/制度/色目/汉人/南人；研究视角；评价争议。

## Morris Rossabi, Khubilai Khan: His Life and Times, University of California Press, 1988
- **label**: Morris Rossabi, Khubilai Khan: His Life and Times, University of California Press, 1988
- **type**: secondary
- **note**: 忽必烈/大元/大都/行省/色目财政/汉法/南宋/对外；研究视角；评价争议。

## John W. Dardess, Conquerors and Confucians: Aspects of Political Change in Late Yuan China, Columbia University Press, 1973
- **label**: John W. Dardess, Conquerors and Confucians: Aspects of Political Change in Late Yuan China, Columbia University Press, 1973
- **type**: secondary
- **note**: 元末/儒生/汉人/色目/政治/红巾/明；研究视角。

## Elizabeth Endicott-West, Mongolian Rule in China: Local Administration in the Yuan Dynasty, Harvard University Press, 1989; Peter Jackson, The Mongols and the Islamic World, Yale University Press, 2017
- **label**: Elizabeth Endicott-West, Mongolian Rule in China: Local Administration in the Yuan Dynasty, Harvard University Press, 1989; Peter Jackson, The Mongols and the Islamic World, Yale University Press, 2017
- **type**: secondary
- **note**: 达鲁花赤/路府州县/色目/斡脱/西域/伊斯兰/蒙古世界；研究视角；评价争议。
- **evidence**（2 项）

## ev.dossier.yuan.1271
- **id**: ev.dossier.yuan.1271
- **statement**: 1271忽必烈国号大元/大都；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/汉人/南人（后）并在；藏传/伊斯兰/儒/道并存；南宋仍在（1279崖山后）。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；Rossabi 1988；Franke & Twitchett (eds.) 1994

## ev.dossier.yuan.1279
- **id**: ev.dossier.yuan.1279
- **statement**: 1276临安/1279崖山/南宋灭/南人/江南（后）；四等人制（1310s后）；1280s海运/漕运（后）；1350s元末/红巾/1368明（后）；均为1271后条件性发展。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《元史》；Franke & Twitchett (eds.) 1994
- **disputes**（3 项）

## dispute.dossier.yuan.character
- **id**: dispute.dossier.yuan.character
- **question**: 元是“外来征服王朝/中国王朝/蒙古王朝/大元/多元拼合”？
- **positions**: 忽必烈/大元/大汗/黄金家族/汉法/行省/达鲁花赤/色目/汉人/南人/蒙古宗王/漠北；征服王朝/中国王朝/蒙古王朝/多元拼合；有争议；本包不写“单纯外来/蒙古=落后/汉化=进步定论”。
- **note**: 写具体制度/群体/争议，不写目的论。

## dispute.dossier.yuan.four-class
- **id**: dispute.dossier.yuan.four-class
- **question**: 四等人制（蒙古/色目/汉人/南人）何时形成/是否法律明文/科举任官如何？
- **positions**: 元代文献/《元典章》/《通制条格》/后世研究；1310s前后/科举/任官/刑罚/地方；四等人制为后世概括/有争议；本包以“1310s后/条件性”处理，不写1271已定。
- **note**: 避免“四等人=1271现行/铁板”。

## dispute.dossier.yuan.economy
- **id**: dispute.dossier.yuan.economy
- **question**: 宝钞/税粮/科差/站户/斡脱/商税/海运的规模与影响？
- **positions**: 《元史·食货志》/《元典章》/研究；宝钞/通货膨胀/财政/站户/逃亡/海运/漕运；数额/年代/影响有争议；本包用约数/试点估算。
- **note**: 不写精确数字；不写“元=只掠夺/无经济/落后”。
- **source_confidence**: medium
- **recorded_by**（3 项）

## recorded_by
- **who**: 《元史》/《元典章》/《通制条格》/《经世大典》编纂者/元代官员/儒生/书吏
- **perspective**: 官修/汉文/儒家/后世/史官/行政视角；对忽必烈/大元/行省/达鲁花赤/色目/斡脱/宝钞/税粮/南人/四等人/元末有立场；站户/农民/工匠/女性/儿童/南人多无自述。

## recorded_by
- **who**: 拉施特《史集》/志费尼《世界征服者史》/《蒙古秘史》/波斯/阿拉伯/欧洲旅行者（马可·波罗/后）/亚美尼亚/叙利亚史料
- **perspective**: 波斯/蒙古/欧洲/多语/多视角；对蒙古/宗王/忽里台/西域/伊斯兰/大汗/战争/贸易有立场；年代/转译/真实性与立场有争议。

## recorded_by
- **who**: 《宋史》/《金史》/《马可·波罗行纪》/考古/碑刻/文书/现代研究（Rossabi/Franke & Twitchett/Dardess/Endicott-West/Farmer/Schurmann/Jackson/Halperin）
- **perspective**: 元修/后世/考古/研究；对南宋/江南/南人/藏传/伊斯兰/儒/道/色目/斡脱/大元有立场；南人/江南/被征服者/教团/女性/儿童多经他者记录。
- **silences**（2 项）

## silences
- **who**: 站户/农民/工匠/盐户/船户/女性/儿童/老人/南人/被征服者/底层教团
- **what**: 站役/徭役/签军/税粮/科差/宝钞/包税/达鲁花赤/逃亡/家庭/婚姻/生育/疾病/信仰/反抗的亲历
- **why**: 多无自述；经《元史》/《元典章》/官修/士大夫/波斯文/后世研究/考古推断；数字为估算；南人（后）/江南/被征服者/底层教团自述缺失。
- **evidence_status**: inferred
- **recorded_by**: 《元史》/《元典章》；考古/文书；Rossabi/Franke & Twitchett/Endicott-West
- **perspective**: 官修/汉文/研究视角；本包以制度/推断/承担者方式补足。

## silences
- **who**: 蒙古宗王/漠北/千户/怯薛/草原牧户/军户（内部差异/争位）
- **what**: 宗王争位/忽里台/千户/牧户/军户/马匹/分封/汗位的内部差异与冲突
- **why**: 多经《元史》/《史集》/《蒙古秘史》/后世研究；宗王/牧户/军户自述有限；立场/年代有争议。
- **evidence_status**: inferred
- **recorded_by**: 《元史》/《史集》/《蒙古秘史》；Rossabi/Jackson
- **perspective**: 官修/波斯文/研究视角；本包保留内部差异/张力。
- **silences_note**: 沉默源于无站户/农民/工匠/女性/儿童/南人/被征服者/底层教团自述、经官修/士大夫/波斯文/后世史料结构，非“无历史”；本包用制度/推断/承担者/多语史料补足。
- **counterfactual_marks**（3 项）

## counterfactual_marks
- **mark**: 不写“必然灭南宋/统一/四等人制/海运/元末/明”：1279崖山/1310s四等人/1280s海运/1350s元末/1368明均为1271后条件性发展；若宋/宗王/色目/汉人/江南/教团条件不同，可能不同。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“蒙古=落后/元=单纯外来/单一民族/汉化=进步/行省=现代国家/四等人=铁板/元=只掠夺无经济”：写具体忽必烈/大元/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱/蒙古/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（1271仍在）/征服/负担/争议。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“大元=没有张力/已统一/无抵抗/无逃亡/无教派冲突”：写宗王/漠北/汗位/条件性；站户/农民/工匠/南人/被征服者/负担/逃亡；教派/僧/喇嘛/回回/儒生/道士/冲突。
- **status**: counterfactual
- **must_not_collapse**: 不能把元写成“蒙古=落后/原始/游牧不事生产/单纯外来/只掠夺/没有经济/没有汉地官僚/铁板一块”：写忽必烈/大元/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱/汉人世侯/汉官/儒生/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋仍在。；不能把“行省/达鲁花赤/站赤/宝钞”写成“现代国家/现代官僚/现代纸币/中央集权无张力”：写中书省/枢密院/御史台/怯薛/宗王/千户/汉人世侯/条件性/分权/汗位/继承/张力。；不能把“四等人制/南人”写成1271已定/铁板：写1271南宋仍在/未被征服；1276临安/1279崖山/南人/江南（后）；四等人制（1310s后）/科举/任官/条件性/争议。；不能把“藏传/伊斯兰/儒/道”写成“单一教权/单一教团/神权/铁板/现代教团自由”：写藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/也里可温/萨满/孔庙/书院/清真寺/道观/佛寺/多元/兼容/冲突/条件性。；不能把“站户/农民/工匠/女性/儿童/南人/被征服者/教团”写成“单一受害者/无抵抗/无差异”：写税粮/科差/站役/徭役/签军/宝钞/包税/达鲁花赤/负担/逃亡/抗争/合作/条件性。；不能把“海运/漕运/元末/明/红巾”写成1271已发生：写1280s后海运/漕运（后）；1350s元末/红巾/1368明（后）；不写“元=短命/必然灭亡”。
- **key_debates**（4 项）

## key_debates
- **debate**: 元/大元的性质：外来征服王朝/中国王朝/蒙古王朝/多元拼合
- **positions**: 忽必烈/大元/大汗/黄金家族/汉法/行省/达鲁花赤/色目/汉人/南人/蒙古宗王/漠北；有争议；反对“单纯外来/蒙古=落后/汉化=进步定论”。

## key_debates
- **debate**: 四等人制/科举/任官/民族等级（1310s后）
- **positions**: 元代文献/《元典章》/《通制条格》/后世研究；四等人制何时形成/是否法律明文/科举/任官/刑罚/地方；有争议；本包以“1310s后/条件性”处理。

## key_debates
- **debate**: 宝钞/税粮/科差/斡脱/站户/商税/海运/漕运/财政
- **positions**: 《元史·食货志》/《元典章》/研究；宝钞/通货膨胀/财政/站户/逃亡/海运/漕运；数额/年代/影响有争议；本包用约数/试点估算。

## key_debates
- **debate**: 忽必烈/汉法/色目财政/宗王/漠北/汗位
- **positions**: 《元史》/《史集》/Rossabi/Jackson；汉法/色目/理财/宗王/漠北/汗位/继承；有争议；反对“皇权无限/铁板”。
- **sensitivity_notes**: 站户/农民/工匠/盐户/船户/女性/儿童/老人/南人/被征服者/底层教团：多无自述；以制度/考古/多语史料/推断/承担者写入；不浪漫化/不写成“单一受害者/无抵抗”/不写成“落后”。；蒙古/宗王/千户/怯薛/牧户/军户：不写成“单一/铁板/落后/只掠夺”；写分封/汗位/继承/千户/牧户/军户/马匹/驿传/与汉地行省并存/张力。；色目/回回/畏兀儿/斡脱/达鲁花赤/财政/商人：不写成“铁板/投机/单一”；写色目/回回/畏兀儿/穆斯林/斡脱/财政/包税/达鲁花赤/站赤/贸易/西域/中亚/南海/藏地/与汉人/蒙古/教团关系。；藏传/伊斯兰/儒/道 教团：不写成“单一教权/神权/原始/神秘”；写藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/也里可温/萨满/孔庙/书院/清真寺/道观/佛寺/多元/兼容/冲突/条件性。；南宋/临安/崖山/文天祥/陆秀夫/张世杰/南人/江南（后）：不写成“已灭于1271/已统一/南人已定”；写1271仍在/抵抗/合作/被征服/南人/四等人（后）/评价争议。；税粮/宝钞/站户/军额/人口/驿马/商税/四等人制/海运/元末：数字/年代有争议；以约数/试点估算/条件性标注；不写“元=短命/必然灭亡”。
- **avoid_list**: “蒙古=野蛮/落后/原始/只掠夺/没有经济/游牧不事生产/单纯外来/铁板一块”本质化；“元=短命/必然灭亡/四等人制=1271现行/1271已灭南宋已统一/南人已定”目的论；“行省=现代国家/达鲁花赤=现代官僚/宝钞=现代纸币/征东行省=殖民/资本主义/现代化”倒投；“藏传/伊斯兰/儒/道=单一教团/单一教权/神权集权/铁板/神秘东方/现代教团自由”；把现代“民族主义/民族/国家/阶级/资本主义/现代化/意识形态/教团/落后/部落/酋邦/民主/自由”倒投到1271；把1276临安/1279崖山/1310s四等人/1280s海运/1350s元末/1368明/北元/红巾写成1271已发生或必然；忽略站户/农民/工匠/女性/儿童/南人/被征服者/底层教团/宗王/漠北/教派冲突而写“大元=无张力/已统一/无抵抗”
- **notes**: W5 席位包（同批/非主名单）；真实为主+复合+争议；时点严格1271；人物细节与史料核验留 W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.yuan.mongol-yuan**: 是
- **fact.yuan.administration**: 是
- **fact.yuan.multi-religion**: 是
- **fact.yuan.south-conquered**: 否
- **fact.yuan.four-class**: 否
- **fact.yuan.sea-transport**: 否
- **fact.yuan.late-yuan**: 否
- **actors**（5 项）

## actor.yuan.court
- **id**: actor.yuan.court
- **name**: 忽必烈/大元皇帝—大汗—中书省/枢密院/御史台/怯薛—黄金家族
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.yuan.administration；relation.yuan.exchange；relation.yuan.south
- **identity**: 忽必烈/大元皇帝/大汗/黄金家族/中书省/枢密院/御史台/怯薛；1271国号大元/大都/上都
- **org**: 大元皇权—黄金家族—怯薛—中书省/枢密院/御史台—行省/达鲁花赤（后征服南宋/四等人为后）
- **resources**: 皇权/大汗/黄金家族/怯薛/蒙古军/汉军；中书省/枢密院/御史台/行省/达鲁花赤/路府州县；站赤/宝钞/税粮/科差/斡脱/商税；藏传/伊斯兰/儒/道 教团与礼仪；蒙古/色目/汉人/南人（后）

### organization
- **type**: 皇权—黄金家族—怯薛—中书省/枢密院/御史台—行省
- **reach**: 大都/上都/中原/华北/蒙古草原/西域/藏地；1271南宋仍在（1279后征服江南）
- **note**: 1271国号大元/大都；南宋仍在（1279崖山后）；四等人制（1310s后）/元末（1350s后）。
- **channels**（4 项）

### 朝议/诏令/中书省/枢密院/御史台/怯薛
- **name**: 朝议/诏令/中书省/枢密院/御史台/怯薛

### 行省/达鲁花赤/路府州县
- **name**: 行省/达鲁花赤/路府州县

### 站赤/驿路/宝钞/斡脱
- **name**: 站赤/驿路/宝钞/斡脱

### 藏传/伊斯兰/儒/道 教团与礼仪
- **name**: 藏传/伊斯兰/儒/道 教团与礼仪
- **exit_options**: 汗位继承/宗王争位/漠北（条件性）；南宋/江南抵抗/崖山（后）；红巾/元末/明（后）
- **venues**: venue.yuan.court；venue.yuan.province；venue.yuan.post
- **demands**: 大汗/大元/正统/国号/大都；行省/达鲁花赤/路府州县/站赤；税粮/科差/宝钞/斡脱/商税/财政；蒙古/色目/汉人/南人（后）/征服南宋（后）；藏传/伊斯兰/儒/道 并存/礼遇
- **red_lines**: 宗王/汗位/漠北/蒙古旧制/怯薛；南宋/江南/抵抗/崖山（后）；色目/斡脱/财政/宝钞/站赤；汉人/南人/儒生/农民/站户/工匠反抗/逃亡
- **posture**: 忽必烈—大元—行省/达鲁花赤/站赤/宝钞—蒙古/色目/汉人/南人（后）并存；条件性/争议
- **alliances**: actor.yuan.mongol（宗王/怯薛/蒙古军，条件性）；actor.yuan.semuren（色目/斡脱/财政/达鲁花赤，条件性）；actor.yuan.han（汉官/儒生/站户/农民，条件性）；藏传/伊斯兰/儒/道 教团（条件性）
- **rivals**: actor.yuan.south（南宋/南人/江南，1279后为被征服者）；actor.yuan.mongol（宗王/汗位/漠北，条件性）；actor.yuan.han（汉人/农民/站户/儒生，条件性）；南宋/江南/宗王/红巾（后）/明（后）
- **evidence**（1 项）

### ev.actor.yuan.court
- **id**: ev.actor.yuan.court
- **statement**: 1271忽必烈国号大元/大都；中书省/枢密院/御史台/怯薛/行省/达鲁花赤/站赤/宝钞/税粮/科差；1279崖山/南宋灭（后）；1310s四等人制（后）；1350s元末/1368明（后）。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；Rossabi 1988

## actor.yuan.mongol
- **id**: actor.yuan.mongol
- **name**: 蒙古/宗王/千户/怯薛/蒙古军—草原牧户/军户
- **archetype**: ruling_coalition；producer

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.yuan.administration；relation.yuan.exchange
- **identity**: 蒙古/宗王/千户/怯薛/蒙古军/草原牧户/军户；漠北/漠南/草原—大元
- **org**: 蒙古千户—宗王—怯薛—蒙古军/草原牧户（与汉地行省/路府州县并存）
- **resources**: 宗王/千户/怯薛/蒙古军/骑射；草原牧户/军户/马/畜群/牧地；大汗/黄金家族/忽必烈（条件性）；千户/百户/十户/怯薛/驿传

### organization
- **type**: 蒙古千户—宗王—怯薛—草原牧户
- **reach**: 漠北/漠南/草原/蒙古军/中原（条件性）；1271—1368
- **note**: 蒙古/宗王/千户/怯薛/蒙古军/牧户/军户；与汉地行省/路府州县并存；分封/投下/条件性。
- **channels**（3 项）

### 忽里台/宗王/怯薛/千户
- **name**: 忽里台/宗王/怯薛/千户

### 蒙古军/万户/千户/百户
- **name**: 蒙古军/万户/千户/百户

### 草原牧户/军户/马匹/驿传
- **name**: 草原牧户/军户/马匹/驿传
- **exit_options**: 宗王争位/汗位/漠北（条件性）；千户/军户/牧户逃亡/负担（条件性）；红巾/元末/明（后）
- **venues**: venue.yuan.court；venue.yuan.post
- **demands**: 蒙古旧制/千户/怯薛/宗王；草原牧户/军户/马匹/驿传；汗位/继承/分封（条件性）；马/畜群/驿马
- **red_lines**: 削夺宗王/千户/牧户/马匹/怯薛；汉法/儒生/色目/财政/集权（条件性）；征服/战争/纳质/流亡（条件性）
- **posture**: 蒙古/宗王/千户/怯薛/牧户/军户在大元—行省体制下保持/条件性；非“单纯外来/铁板”。
- **alliances**: actor.yuan.court（忽必烈/大汗/大元，条件性）；蒙古宗王/怯薛/千户（条件性）
- **rivals**: actor.yuan.court（忽必烈/汉法/集权，条件性）；actor.yuan.semuren（财政/达鲁花赤，条件性）；actor.yuan.han（汉地官僚/儒生，条件性）
- **evidence**（1 项）

### ev.actor.yuan.mongol
- **id**: ev.actor.yuan.mongol
- **statement**: 蒙古/宗王/千户/怯薛/蒙古军/草原牧户/军户；忽必烈1260/1271国号大元；漠北诸王/汗位（条件性）；千户/军户/驿传。
- **evidence_status**: attested
- **source_refs**: 《元史》；《蒙古秘史》；Rossabi 1988；Jackson 2017

## actor.yuan.semuren
- **id**: actor.yuan.semuren
- **name**: 色目/回回/畏兀儿/斡脱/达鲁花赤—财政官/商人/工匠
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.yuan.administration；relation.yuan.exchange
- **identity**: 色目/回回/畏兀儿/穆斯林/斡脱/财政官/达鲁花赤/工匠/商人
- **org**: 色目—斡脱—财政—达鲁花赤—站赤/宝钞（中间人/包税/条件性）
- **resources**: 色目/回回/畏兀儿/穆斯林/斡脱；财政/包税/宝钞/斡脱/借贷/贸易；达鲁花赤/路府州县/监临；站赤/驿路/西域/中亚/南海/藏地

### organization
- **type**: 色目—斡脱—财政—达鲁花赤
- **reach**: 大都/行省/路府/站赤/西域/中亚/南海/藏地
- **note**: 色目/回回/畏兀儿/斡脱/达鲁花赤/财政官/商人；中间人/包税/条件性；非“单一民族/铁板”。
- **channels**（3 项）

### 中书省/户部/财政/宝钞/斡脱
- **name**: 中书省/户部/财政/宝钞/斡脱

### 行省/路府州县/达鲁花赤/站赤
- **name**: 行省/路府州县/达鲁花赤/站赤

### 西域/中亚/南海/伊斯兰/藏地 商路
- **name**: 西域/中亚/南海/伊斯兰/藏地 商路
- **exit_options**: 财政亏损/宝钞贬值/包税纠纷/汗位更迭（条件性）；元末/红巾/明（后）
- **venues**: venue.yuan.court；venue.yuan.post；venue.yuan.province
- **demands**: 财政/包税/宝钞/斡脱/借贷；达鲁花赤/监临权/路府州县；商路/站赤/贸易/西域/中亚/南海；教团/伊斯兰/藏传/礼仪（条件性）
- **red_lines**: 宝钞/财政/包税/斡脱；达鲁花赤/监临权/色目/回回；商路/站赤/贸易/西域/中亚
- **posture**: 色目/斡脱/财政/达鲁花赤/站赤—中间人/包税/条件性；非“铁板/单一”。
- **alliances**: actor.yuan.court（忽必烈/大汗，条件性）；actor.yuan.mongol（宗王/千户，条件性）；回回/畏兀儿/斡脱/商人（条件性）
- **rivals**: actor.yuan.han（汉官/儒生/站户/农民，条件性）；actor.yuan.mongol（蒙古旧制/宗王，条件性）；汉人/南人/农民/工匠（负担/抗争，条件性）
- **evidence**（1 项）

### ev.actor.yuan.semuren
- **id**: ev.actor.yuan.semuren
- **statement**: 色目/回回/畏兀儿/斡脱/达鲁花赤/财政/宝钞/站赤；色目—财政—包税—贸易；非“单一/铁板”。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；Endicott-West 1989；Rossabi 1988

## actor.yuan.han
- **id**: actor.yuan.han
- **name**: 汉人/汉人世侯/汉官/儒生/站户/农民/工匠（汉地）
- **archetype**: producer；intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.yuan.administration；relation.yuan.exchange
- **identity**: 汉人/汉人世侯/汉官/儒生/道士/站户/农民/工匠/商人
- **org**: 汉地—路府州县—汉人世侯—儒生/书院—站户/里甲/村社（条件性）
- **resources**: 汉地/中原/华北/汉人世侯/州县；汉官/儒生/书院/科举（后）/道 教团；站户/农民/工匠/税粮/科差/徭役；汉军/工匠/农业/商业

### organization
- **type**: 汉地官僚—世侯—儒生—站户/农民
- **reach**: 中原/华北/汉地；1271—1368；江南（1279后为南人）
- **note**: 汉人/汉人世侯/汉官/儒生/站户/农民/工匠；色目/蒙古/汉人并在；非“单一民族/铁板”。
- **channels**（4 项）

### 中书省/行省/路府州县/汉官/儒生
- **name**: 中书省/行省/路府州县/汉官/儒生

### 里甲/村社/站户/站赤/税粮/科差
- **name**: 里甲/村社/站户/站赤/税粮/科差

### 孔庙/书院/道 教团/礼仪
- **name**: 孔庙/书院/道 教团/礼仪

### 工匠/汉军/屯田/驿站
- **name**: 工匠/汉军/屯田/驿站
- **exit_options**: 税粮/科差/站役/徭役/逃亡/军户逃亡（条件性）；汉人世侯/权位/被削夺/迁调（条件性）；红巾/元末/明（后）
- **venues**: venue.yuan.province；venue.yuan.court；venue.yuan.post
- **demands**: 汉地秩序/州县/汉官/儒生/书院/科举（后）；轻徭薄赋/站役/税粮/科差（条件性）；汉人世侯/权位/自治（条件性）；道 教团/儒/礼仪/孔庙
- **red_lines**: 过重税粮/科差/站役/徭役/签军；色目/斡脱/包税/达鲁花赤/监临；夺汉人世侯/州县/儒生/书院；蒙古/宗王/战争/征发
- **posture**: 汉人/汉官/儒生/站户/农民在大元—行省体制下合作/承担/条件性抗争；非“汉化=进步/蒙古=落后”。
- **alliances**: actor.yuan.court（忽必烈/大汗/行省，条件性）；actor.yuan.semuren（财政/色目，条件性）；儒生/书院/道 教团（条件性）
- **rivals**: actor.yuan.mongol（蒙古旧制/宗王/征发，条件性）；actor.yuan.semuren（包税/斡脱/达鲁花赤，条件性）；actor.yuan.south（南宋/南人/江南，1271并立/后为同被治者）
- **evidence**（1 项）

### ev.actor.yuan.han
- **id**: ev.actor.yuan.han
- **statement**: 汉人/汉人世侯/汉官/儒生/站户/农民/工匠；行省/路府州县/站赤/税粮/科差；非“单一民族/铁板”。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；Dardess 1973；Farmer 1994

## actor.yuan.south
- **id**: actor.yuan.south
- **name**: 南宋/南人/江南（1271 仍在；1279 后为被征服者/南人）
- **archetype**: subordinated_excluded

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.yuan.south
- **identity**: 南宋/度宗/恭帝/太皇太后/文天祥/陆秀夫/张世杰/南人/江南士绅/农民/商人（1271南宋仍在）
- **org**: 南宋朝廷—江南—南人（1271未被征服；1279崖山后为南人/被征服者）
- **resources**: 南宋朝廷/军队/名将/江南/临安/崖山（后）；江南赋税/稻米/丝/瓷/盐/市舶/商业；士绅/儒生/书院/科举/宗族；民心/抵抗/文天祥/崖山/宋遗民（后）

### organization
- **type**: 南宋—江南—南人
- **reach**: 江南/临安/崖山（后）；1271南宋仍在，1279后为南人/被征服者
- **note**: 1271南宋仍在（1279崖山后灭）；南人/江南/士绅/农民/商人；非“已统一/南人已定”。
- **channels**（4 项）

### 南宋朝廷/朝议/诏令
- **name**: 南宋朝廷/朝议/诏令

### 江南州县/士绅/宗族/书院
- **name**: 江南州县/士绅/宗族/书院

### 赋税/稻米/丝/瓷/盐/市舶/商业
- **name**: 赋税/稻米/丝/瓷/盐/市舶/商业

### 抵抗/崖山/宋遗民/遗民诗（后）
- **name**: 抵抗/崖山/宋遗民/遗民诗（后）
- **exit_options**: 1279崖山/被征服/南人（后）；宋遗民/隐逸/遗民诗（后）；江南士绅/合作/仕元（条件性）
- **venues**: venue.yuan.province
- **demands**: 南宋存续/江南/临安/崖山（后）；抗元/抵抗/文天祥/陆秀夫/张世杰（条件性/后）；江南士绅/州县/科举（后）/商业
- **red_lines**: 投降/被征服/南人/被治理（后）；元军/征服/战争/赋役/签军（后）；江南士绅/农民/商人/负担（后）
- **posture**: 1271南宋仍在/抵抗/条件性；1279崖山后为南人/被征服者；非“已灭/已统一/南人已定”。
- **alliances**: 江南士绅/儒生/农民/商人（条件性）；宋遗民/遗民诗（后）
- **rivals**: actor.yuan.court（忽必烈/大元）；actor.yuan.han（汉人世侯/汉军/元军，条件性）；actor.yuan.semuren（色目/财政/后）
- **evidence**（1 项）

### ev.actor.yuan.south
- **id**: ev.actor.yuan.south
- **statement**: 1271南宋仍在/临安/度宗/恭帝/文天祥/陆秀夫/张世杰/崖山（后）；1279被征服；南人/江南/士绅/农民/商人；非“已统一”。
- **evidence_status**: attested
- **source_refs**: 《宋史》；《元史》；Franke & Twitchett (eds.) 1994；Rossabi 1988
- **relations**（3 项）

## relation.yuan.administration
- **id**: relation.yuan.administration
- **region_id**: OZ-01
- **sector**: 行省—达鲁花赤—路府州县—税粮/科差/站役/宝钞
- **type**: 大元/行省/达鲁花赤~汉人/色目/汉人世侯/儒生/站户/农民/工匠（税粮/科差/站役/徭役并存）

### fields
- **possession_control**: 土地/田亩/户口/站户/税粮/科差/马匹/驿传/宝钞/官仓；大元/行省/达鲁花赤/路府州县/汉人世侯/汉官；不是“现代国有/私有产权”。
- **labor_coercion_consent**: 汉人/色目/汉人世侯/儒生/站户/农民/工匠/商人/军户承担税粮/科差/站役/徭役/签军/驿传/宝钞/工匠；大元/行省/达鲁花赤/官僚；强制/身份/合作/条件性；逃亡/抵抗/条件性。
- **surplus_extraction**: 税粮/科差/户税/课/盐/铁/茶/酒/商税/宝钞/占役/驿传/劳役；大元/行省/达鲁花赤/斡脱；汉人/色目/汉人世侯/儒生/站户/农民/工匠/商人承担；再分配/军费/宫廷/官俸/条件性。
- **exchange_credit_redistribution**: 宝钞/锭/纸币/白银/铜钱/税粮/贸易/贡赋/回赐；大元/行省/斡脱/色目/汉人/南人（后）；宝钞/贬值/条件性（后）。
- **membership_exit**: 大元/行省/路府州县/达鲁花赤/汉人世侯/站户/军户/儒生/色目/汉人/南人（后）；身份/户籍/站籍（条件性）；逃亡/流亡/条件性；不是“现代公民/民族/阶级”。
- **legitimation_opposition**: “大元/正统/天命/大汗/行省/体国经野/汉法/儒生/藏传/礼仪”与税粮/科差/站役/签军/宝钞/达鲁花赤/汉人世侯/儒生/农民/站户的事实；合作/抵抗/逃亡/条件性；评价争议。
- **terms**: 行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生；税粮/科差/户税/站役/徭役/签军/驿传/宝钞；汉人/色目/蒙古/南人（后）/站户/军户/农民/工匠/商人；藏传/伊斯兰/儒/道 教团/礼仪/孔庙/书院；南宋（1271仍在）/崖山（后）/江南/南人（后）

### predominance
- **status**: 主导（1271大元/行省/达鲁花赤/路府州县/税粮/科差/站役/宝钞）；蒙古/色目/汉人并在；南人（后）
- **basis**: 《元史》《元典章》《通制条格》；Rossabi/Endicott-West/Dardess/Farmer。

### coexistence
- **with**: relation.yuan.exchange / relation.yuan.south
- **mode**: 并存/互嵌（大元/行省/站赤/宝钞/色目/汉人/南人后/多元教团）
- **reversal_paths**: 逃亡/流亡/拒役/抗税/红巾（后）；汉人世侯/儒生/士绅/合作/条件性；宗王争位/漠北/元末/明（后）
- **recent_changes**: 1271忽必烈国号大元/大都；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/汉人世侯/儒生；1279崖山/南人（后）；1310s四等人制（后）；1350s元末/1368明（后）。

### settlement
- **region**: OZ-01
- **register**: tax_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.yuan.mongol-yuan；fact.yuan.administration
- **note**: 期结算示意：税粮/科差/站役/宝钞/贸易的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（1 项）

### 《元史·食货志》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Dardess 1973; Farmer 1994
- **label**: 《元史·食货志》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Dardess 1973; Farmer 1994
- **note**: 行省/达鲁花赤/站赤/宝钞/税粮/科差/站役/汉人世侯/儒生/农民；官修/后世/研究视角；评价争议。

## relation.yuan.exchange
- **id**: relation.yuan.exchange
- **region_id**: OZ-01
- **sector**: 蒙古/色目/回回/斡脱/站赤—西域/中亚/南海/藏地—贸易/宝钞/斡脱/站赤
- **type**: 大元/色目/回回/斡脱/汉人/南人（后）~西域/中亚/南海/藏地/伊斯兰/教团（贸易/宝钞/斡脱/站赤并存）

### fields
- **possession_control**: 宝钞/锭/白银/铜钱/商货/丝/瓷/茶/盐/马/玉/香药/站赤/驿传/斡脱资本/商路；大元/色目/回回/斡脱/汉人/南人（后）/西域/中亚/南海/藏地；不是“现代市场/资本主义世界体系”。
- **labor_coercion_consent**: 色目/回回/畏兀儿/斡脱/汉人/南人（后）/站户/商人/工匠/船户/舵手/挑夫承担贸易/站役/宝钞/斡脱/借贷/商税/劳役；大元/行省/斡脱；互惠/强制/条件性；欺诈/亏损/逃亡/条件性。
- **surplus_extraction**: 商税/市舶/盐/铁/茶/瓷/丝/宝钞/斡脱/借贷/利息/站赤/回赐/贡赋；大元/行省/斡脱/色目/商人；汉人/南人（后）/农民/工匠/船户/站户承担；再分配/条件性。
- **exchange_credit_redistribution**: 宝钞/锭/纸币/白银/铜钱/借贷/斡脱/汇兑/商税/市舶/贡赐；大元/行省/色目/回回/斡脱/汉人/南人（后）/西域/中亚/南海/藏地；宝钞/贬值/条件性（后）。
- **membership_exit**: 色目/回回/畏兀儿/斡脱/汉人/南人（后）/西域/中亚/南海/藏地 商人/工匠/船户/站户；身份/契约/行会/条件性；离场/改业/流亡/条件性；不是“现代公民/阶级”。
- **legitimation_opposition**: “大汗/大元/宝钞/站赤/斡脱/回赐/贸易/藏传/伊斯兰/儒/道 礼仪”与商税/宝钞/斡脱/借贷/站役/商路的事实；合作/欺诈/亏损/抵抗/条件性；评价争议。
- **terms**: 宝钞/锭/纸币/白银/铜钱/斡脱/借贷/汇兑；站赤/驿路/驿马/站户/商税/市舶/回赐；色目/回回/畏兀儿/斡脱/汉人/南人（后）/西域/中亚/南海/藏地；丝/瓷/茶/盐/马/玉/香药/贸易/贡赐；藏传/伊斯兰/儒/道 教团/礼仪（条件性）

### predominance
- **status**: 并存（1271大元/色目/斡脱/站赤/宝钞/西域/中亚/南海/藏地）；汉人/南人（后）参与/承担
- **basis**: 《元史》《元典章》；Rossabi/Endicott-West/Schurmann/Jackson。

### coexistence
- **with**: relation.yuan.administration / relation.yuan.south
- **mode**: 并存/互嵌（宝钞/站赤/色目/斡脱/贸易/多元教团）
- **reversal_paths**: 宝钞贬值/财政危机/斡脱纠纷/条件性；色目/斡脱/汉人/南人/商人/亏损/逃亡/条件性；元末/红巾/明（后）
- **recent_changes**: 1271大元/宝钞/站赤/斡脱/色目/回回/贸易；1279南人（后）；1280s海运/漕运（后）；1350s元末（后）。

### settlement
- **region**: OZ-01
- **register**: paper_money

#### rates
- **extraction**: 0.3
- **incentive**: 0.4
- **coercion**: 0.3
- **requires**: fact.yuan.administration；fact.yuan.multi-religion
- **note**: 期结算示意：宝钞/商税/贸易/斡脱的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（1 项）

### 《元史·食货志》/《元典章》；Rossabi 1988; Endicott-West 1989; Schurmann 1956; Jackson 2017
- **label**: 《元史·食货志》/《元典章》；Rossabi 1988; Endicott-West 1989; Schurmann 1956; Jackson 2017
- **note**: 宝钞/站赤/斡脱/色目/回回/贸易/商税/西域/中亚/南海/藏地；官修/研究视角；评价争议。

## relation.yuan.south
- **id**: relation.yuan.south
- **region_id**: OZ-01
- **sector**: 蒙古/色目/汉人—南宋/南人/江南—征服/赋役（后/条件性）
- **type**: 大元/蒙古军/汉人世侯/汉军~南宋/南人/江南士绅/农民/商人（1271并立/未征服；1279后为被征服者）

### fields
- **possession_control**: 江南/临安/土地/田亩/户口/盐/米/丝/瓷/市舶/财富；南宋（1271仍在）/大元（1279后）/南人；不是“已统一/南人已定”。
- **labor_coercion_consent**: 江南士绅/农民/商人/工匠/盐户/船户承担赋税/盐/米/丝/瓷/市舶/劳役；南宋/大元/行省/汉人世侯；抵抗/合作/条件性；1271尚未被征服。
- **surplus_extraction**: 南宋赋税/盐/米/丝/瓷/市舶/商业；大元（1279后）税粮/科差/南人/江南财富/签军/劳役；战争/征服/条件性。
- **exchange_credit_redistribution**: 米/丝/瓷/盐/市舶/宝钞/白银/贸易；南宋/江南/大元（后）/色目/汉人/南人（后）；战争/贸易/条件性。
- **membership_exit**: 南宋/度宗/恭帝/太皇太后/文天祥/陆秀夫/张世杰/南人/江南士绅/农民/商人；1271并立/抵抗；1279崖山后为南人/被征服者；不是“现代公民/民族”。
- **legitimation_opposition**: “南宋/正统/遗民/文天祥/崖山/宋遗民诗（后）”与“大元/征服/南人/被治理（后）/赋役（后）”的对抗/正当化；抵抗/合作/遗民/条件性；评价争议。
- **terms**: 南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰/宋遗民（后）；南人/江南/士绅/农民/商人/工匠/盐户/船户；税粮/科差/盐/米/丝/瓷/市舶/签军/劳役；大元/行省/汉人世侯/汉军/蒙古军/色目；四等人制（1310s后）/科举/任官/条件性

### predominance
- **status**: 1271并立/未征服（南宋在江南/临安/崖山后）；1279后大元征服/南人/被治理（后）
- **basis**: 《宋史》《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988。

### coexistence
- **with**: relation.yuan.administration / relation.yuan.exchange
- **mode**: 1271对抗/并立；1279后并存/互嵌（南人/江南/大元行省/色目/汉人）
- **reversal_paths**: 1279崖山/被征服/南人（后）；抵抗/遗民/文天祥/陆秀夫/张世杰/崖山（后）；江南士绅/合作/仕元（条件性）
- **recent_changes**: 1271南宋仍在/临安/崖山（后）；1276临安/1279崖山（后）；南人/江南/被治/赋役（后）。

### settlement
- **region**: OZ-01
- **register**: tax_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.2
- **coercion**: 0.5
- **requires**: fact.yuan.mongol-yuan；fact.yuan.administration
- **note**: 1271尚未征服（fact.yuan.south-conquered=false）；示意需江南被征服/设行省后；不是固定加成。
- **sources**（1 项）

### 《宋史》/《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988
- **label**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988
- **note**: 南宋/临安/崖山/南人/江南/被征服；元修/后世/研究视角；评价争议。
- **institutions**（3 项）

## institution.yuan.province
- **id**: institution.yuan.province
- **type**: 行省—达鲁花赤—路府州县（大元地方行政/军政）
- **carrier**: 中书省/行省/达鲁花赤/路府州县/站赤/汉人世侯/汉官/色目/蒙古
- **rules**: 中书省—行省—路府州县—达鲁花赤；1271即具；行省/达鲁花赤/汉人世侯/汉官/色目/蒙古；税粮/科差/站役/徭役/签军；不是“现代国家/现代官僚”。；南人/江南（后）：1279崖山后设行省/南人/被治理/赋役（后）；四等人制（1310s后）；条件性/争议。
- **resources**: 中书省/行省/达鲁花赤/路府州县/汉人世侯/汉官；税粮/科差/户口/田亩/站户/驿传/宝钞；汉人/色目/蒙古/南人（后）/儒生/农民/工匠
- **venue_refs**: venue.yuan.court；venue.yuan.province
- **creation_conditions**: fact.yuan.mongol-yuan；fact.yuan.administration
- **evidence**（1 项）

### ev.inst.yuan.province
- **id**: ev.inst.yuan.province
- **statement**: 1271大元行省/达鲁花赤/路府州县/汉人世侯/汉官/税粮/科差；元典章/元史/通制条格；非“现代国家/现代官僚”。
- **evidence_status**: attested
- **source_refs**: 《元史·百官志》；《元典章》；Endicott-West 1989；Farmer 1994

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 大元/行省/达鲁花赤以路府州县/户口/田亩/站户/税粮/科差/签军征收/控制
- **who_benefits**: 大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/教团（条件性）
- **who_bears**: 汉人/色目/站户/农民/工匠/商人/南人（后）
- **evidence**: 《元史》/《元典章》；Dardess/Farmer。
- **consequence**: 税粮/科差/站役/徭役/签军/宝钞；汉人/色目/站户/农民/工匠承担；合作/抵抗/逃亡/条件性。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以行省/达鲁花赤/汉人世侯/汉官/儒生/书院/科举（后）/藏传/伊斯兰/儒/道 礼遇/税粮/宝钞吸纳蒙古/色目/汉人/南人（后）/教团
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 以行省/达鲁花赤/汉人世侯/汉官/儒生/书院/科举（后）/藏传/伊斯兰/儒/道 礼遇/税粮/宝钞吸纳蒙古/色目/汉人/南人（后）/教团；汉人/南人/站户/农民/工匠承担/被排除（条件性）。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: “行省/达鲁花赤/体国经野/汉法/儒生/大元正统”可被多语/后世/研究重释
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: “行省/达鲁花赤/体国经野/汉法/儒生/大元正统”可被多语/后世/研究重释；非“现代国家/单纯外来/汉化=进步”。
- **corruption**（1 项）

#### corruption
- **trigger**: 达鲁花赤/包税/斡脱/宝钞/税粮/科差/站役/签军/汉人世侯/儒生/农民负担/逃亡/条件性
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 达鲁花赤/包税/斡脱/宝钞/税粮/科差/站役/签军/汉人世侯/儒生/农民负担/逃亡/条件性；元末/红巾（后）；评价争议。

## institution.yuan.postal-currency
- **id**: institution.yuan.postal-currency
- **type**: 站赤—宝钞—斡脱（驿传/纸钞/财政）
- **carrier**: 站赤/驿路/站户/驿马/宝钞/锭/斡脱/色目/回回/通政院/兵部/户部
- **rules**: 站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶；1271即具；大元/行省/色目/回回/斡脱/汉人；不是“现代纸币/现代银行/现代国家”。；站户/驿马/站役/宝钞/贬值/包税/斡脱/贸易/西域/中亚/南海/藏地（后）；1280s海运/漕运（后）；条件性/争议。
- **resources**: 站赤/驿路/站户/驿马/驿传/通政院/兵部；宝钞/锭/纸币/斡脱/借贷/商税/市舶/回赐；色目/回回/畏兀儿/斡脱/汉人/南人（后）/商人/站户
- **venue_refs**: venue.yuan.post；venue.yuan.court
- **creation_conditions**: fact.yuan.administration；fact.yuan.multi-religion
- **evidence**（1 项）

### ev.inst.yuan.postal
- **id**: ev.inst.yuan.postal
- **statement**: 1271站赤/驿路/驿马/站户/宝钞/锭/斡脱/色目/回回/商税/市舶；元史/元典章/通制条格；非“现代纸币/现代银行”。
- **evidence_status**: attested
- **source_refs**: 《元史·兵志/食货志》；《元典章》；《通制条格》；Schurmann 1956；Rossabi 1988

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 大元/行省/站赤/宝钞/斡脱以驿传/税粮/商税/宝钞/借贷/官仓征收/控制
- **who_benefits**: 大元/忽必烈/黄金家族/色目/斡脱/汉人世侯/汉官/商人（条件性）
- **who_bears**: 站户/农民/工匠/商人/船户/南人（后）
- **evidence**: 《元史·食货志》/《元典章》；Schurmann/Rossabi。
- **consequence**: 宝钞/商税/站役/斡脱/借贷/贸易；站户/农民/工匠/商人承担；宝钞/贬值/条件性（后）。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以站赤/驿传/宝钞/斡脱/商税/市舶/回赐/贸易收纳色目/回回/畏兀儿/斡脱/汉人/南人（后）/商人
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 以站赤/驿传/宝钞/斡脱/商税/市舶/回赐/贸易收纳色目/回回/畏兀儿/斡脱/汉人/南人（后）/商人；站户/农民/工匠/船户承担/被排除（条件性）。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: “宝钞/站赤/斡脱/回赐/贸易”可被多语/后世/研究重释
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: “宝钞/站赤/斡脱/回赐/贸易”可被多语/后世/研究重释；非“现代纸币/资本主义/只掠夺”。
- **corruption**（1 项）

#### corruption
- **trigger**: 宝钞/贬值/通胀/财政/斡脱/包税/站户/逃亡/站赤/驿传/条件性（后）
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 宝钞/贬值/通胀/财政/斡脱/包税/站户/逃亡/站赤/驿传/条件性（后）；元末/红巾（后）；评价争议。

## institution.yuan.religions
- **id**: institution.yuan.religions
- **type**: 藏传/伊斯兰/儒/道 教团—僧司/掌教/儒生/道长（多元并存）
- **carrier**: 藏传/喇嘛/僧/回回/畏兀儿/伊斯兰/儒生/道士/也里可温/萨满/礼部/宣政院（后）
- **rules**: 藏传/伊斯兰/儒/道/也里可温/萨满/祭天/孔庙/书院/清真寺/道观/佛寺；1271并存；大元/礼遇/免役/寺产/礼仪/教团；非“单一教权/单一教团/神权/铁板”。；僧/喇嘛/回回/畏兀儿/儒生/道士/教团/大元/色目/汉人/蒙古；兼容/冲突/教派/条件性；宣政院（后）/八思巴（后）/藏传（后）；非“现代教团自由/现代教团”。
- **resources**: 藏传/喇嘛/僧/萨迦/八思巴（后）/宣政院（后）；伊斯兰/回回/畏兀儿/清真寺/掌教/教团；儒/孔庙/书院/儒生/科举（后）/道士/道观/也里可温/萨满；大元/礼部/礼遇/免役/寺产/礼仪（条件性）
- **venue_refs**: venue.yuan.court；venue.yuan.province
- **creation_conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **evidence**（1 项）

### ev.inst.yuan.religions
- **id**: ev.inst.yuan.religions
- **statement**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；僧/喇嘛/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺；礼遇/兼容/冲突/条件性；非“单一教权/铁板”。
- **evidence_status**: attested
- **source_refs**: 《元史·释老传/选举志》；《元典章》；Halperin 2008；van Schaik 2011；Jackson 2017

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 大元/教团/僧/喇嘛/回回/儒生/道士以礼遇/免役/寺产/礼仪/教团组织/仪式吸纳/组织蒙古/色目/汉人/南人（后）
- **who_benefits**: 大元/忽必烈/黄金家族/教团/僧/喇嘛/回回/儒生/道士/色目/汉人（条件性）
- **who_bears**: 站户/农民/工匠/汉人/色目/南人（后）/底层教团
- **evidence**: 《元史·释老传》；Halperin/Jackson/van Schaik。
- **consequence**: 礼遇/免役/寺产/礼仪/教团/多元/兼容/冲突；站户/农民/工匠/底层教团承担/条件性。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以礼遇/免役/寺产/礼仪/宣政院（后）/掌教/孔庙/书院/科举（后）吸纳藏传/伊斯兰/儒/道/也里可温/萨满/教团/色目/汉人/南人（后）
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 以礼遇/免役/寺产/礼仪/宣政院（后）/掌教/孔庙/书院/科举（后）吸纳藏传/伊斯兰/儒/道/也里可温/萨满/教团/色目/汉人/南人（后）；底层教团/女性/儿童/站户/农民承担/被排除（条件性）。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: “藏传/伊斯兰/儒/道/也里可温/萨满”可被多语/后世/研究重释
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: “藏传/伊斯兰/儒/道/也里可温/萨满”可被多语/后世/研究重释；非“单一教权/神权/神秘东方/现代教团自由”。
- **corruption**（1 项）

#### corruption
- **trigger**: 寺产/免役/教团/僧/喇嘛/回回/儒生/道士/教派冲突/财政/站户/农民负担/条件性
- **who_benefits**: 大元/忽必烈/黄金家族/行省/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **who_bears**: 站户/农民/工匠/女性/儿童/南人（后）/被征服者/底层教团
- **evidence**: 《元史》/《元典章》/《通制条格》；Rossabi/Dardess/Endicott-West
- **consequence**: 寺产/免役/教团/僧/喇嘛/回回/儒生/道士/教派冲突/财政/站户/农民负担/条件性；元末/红巾（后）；评价争议。
- **venues**（3 项）

## venue.yuan.court
- **id**: venue.yuan.court
- **name**: 大都/上都—朝会/中书省/枢密院/御史台/怯薛（大元朝廷）
- **who_enters**: 忽必烈/黄金家族/宗王/怯薛/中书省/枢密院/御史台；色目/回回/畏兀儿/斡脱/财政官/达鲁花赤；汉人世侯/汉官/儒生/道士/教团；蒙古千户/蒙古军/汉军/汉人世侯/条件性；南宋使节/江南（1271并立/后）/高丽/日本/西域/藏地（条件性）
- **procedure**: 朝会/诏令/中书省/枢密院/御史台/怯薛/忽里台/宗王/汗位；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/签军；藏传/伊斯兰/儒/道/也里可温/礼仪/孔庙/书院/寺观（条件性）；南宋/临安/崖山（后）/南人（后）/四等人（后）
- **veto_points**: 忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/宗王；宗王/漠北/千户/条件性；色目/回回/斡脱/财政/达鲁花赤（条件性）；汉人世侯/汉官/儒生/教团（条件性）；南宋/南人/江南（1271并立/后）
- **scope**: 大元/朝廷/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/签军/教团/礼仪/征服南宋（后）

### records_leakage
- **records**: 《元史》/《元典章》/《通制条格》/《经世大典》/拉施特《史集》/志费尼/《蒙古秘史》/《马可·波罗行纪》/研究；官修/后世/多语/研究
- **leakage**: 无站户/农民/工匠/女性/儿童/南人/被征服者/底层教团自述；经官修/士大夫/波斯文/后世/研究；立场/年代/转译有争议
- **active_when**: 1271（国号大元/大都）；1279（崖山后/南人/江南）
- **evidence**（1 项）

### ev.venue.yuan.court
- **id**: ev.venue.yuan.court
- **statement**: 1271大都/上都/忽必烈/中书省/枢密院/御史台/怯薛/忽里台/宗王；行省/达鲁花赤/站赤/宝钞/税粮/科差；藏传/伊斯兰/儒/道并存；南宋仍在。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；Rossabi 1988；Franke & Twitchett (eds.) 1994
- **notes**: 非“现代议会/现代官僚/皇权无限/单一民族”；写具体忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/宗王/行省/达鲁花赤/色目/汉人/南人（后）。

## venue.yuan.province
- **id**: venue.yuan.province
- **name**: 行省/路府州县/达鲁花赤/站户/农民—税粮/科差/徭役
- **who_enters**: 行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生；汉人/色目/蒙古/南人（后）/站户/军户/农民/工匠/商人；色目/回回/斡脱/包税/财政（条件性）；藏传/伊斯兰/儒/道 教团/道士/儒生/孔庙/书院（条件性）
- **procedure**: 行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/胥吏；税粮/科差/户税/站役/徭役/签军/驿传/宝钞/包税；里甲/村社/站户/军户/农民/工匠/商人/寺院/道观/书院（条件性）；南人/江南（后）/四等人制（1310s后）/科举（后）
- **veto_points**: 行省/达鲁花赤/路府州县/汉人世侯/汉官；色目/回回/斡脱/包税/财政（条件性）；站户/农民/工匠/商人/南人（后）/逃亡/抵抗/条件性；藏传/伊斯兰/儒/道 教团/礼仪（条件性）
- **scope**: 行省/达鲁花赤/路府州县/税粮/科差/站役/徭役/签军/宝钞/包税/儒生/书院/教团/南人（后）

### records_leakage
- **records**: 《元史·食货志/地理志》/《元典章》/《通制条格》/考古/文书/研究；官修/后世/研究
- **leakage**: 站户/农民/工匠/女性/儿童/南人/被征服者多无自述；经官修/士大夫/后世/研究推断；数字为估算
- **active_when**: 1271（行省/路府州县）；1279（江南行省/南人/后）
- **evidence**（1 项）

### ev.venue.yuan.province
- **id**: ev.venue.yuan.province
- **statement**: 1271行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/站户/农民/工匠；税粮/科差/站役/徭役/签军/宝钞/包税；藏传/伊斯兰/儒/道 教团并存。
- **evidence_status**: attested
- **source_refs**: 《元史·食货志》；《元典章》；Endicott-West 1989；Farmer 1994
- **notes**: 非“现代国家/现代基层/无抵抗”；写具体行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/站户/农民/工匠/色目/斡脱/南人（后）。

## venue.yuan.post
- **id**: venue.yuan.post
- **name**: 站赤/驿路/宝钞/斡脱/色目/回回/海路—驿传/贸易
- **who_enters**: 站赤/驿路/站户/驿马/通政院/兵部/站官；色目/回回/畏兀儿/斡脱/财政/达鲁花赤/商人；汉人/南人（后）/工匠/船户/挑夫/商户；西域/中亚/南海/藏地/使节/商队（条件性）
- **procedure**: 站赤/驿路/驿马/站户/驿传/站役/给驿/牌符；宝钞/锭/纸币/斡脱/借贷/商税/市舶/回赐/贸易；西域/中亚/南海/藏地/使节/商队/海路（后）/海运/漕运（后）；站役/驿马/宝钞/商税/包税/亏损/条件性
- **veto_points**: 大元/行省/通政院/兵部/户部/站官；色目/回回/斡脱/财政/商人（条件性）；站户/农民/工匠/船户/商人/负担/逃亡/条件性；西域/中亚/南海/藏地/使节/商队/条件性
- **scope**: 站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/贸易/西域/中亚/南海/藏地/海路（后）

### records_leakage
- **records**: 《元史·兵志/食货志》/《元典章》/《通制条格》/《马可·波罗行纪》/研究；官修/旅行者/研究
- **leakage**: 站户/农民/工匠/船户/挑夫/女性/儿童多无自述；经官修/旅行者/研究；《马可·波罗》真实性有争议
- **active_when**: 1271（站赤/宝钞）；1280s后（海运/漕运/后）
- **evidence**（1 项）

### ev.venue.yuan.post
- **id**: ev.venue.yuan.post
- **statement**: 1271站赤/驿路/驿马/站户/宝钞/锭/斡脱/色目/回回/商税/市舶/贸易；西域/中亚/南海/藏地；1280s海运/漕运（后）。
- **evidence_status**: attested
- **source_refs**: 《元史·兵志/食货志》；《元典章》；Schurmann 1956；Rossabi 1988
- **notes**: 非“现代银行/现代物流/现代自由贸易/只掠夺”；写具体站赤/驿马/站户/宝钞/斡脱/商税/市舶/色目/回回/贸易/西域/中亚/南海/藏地。
- **traditions**（3 项）

## tradition.yuan.mongol
- **id**: tradition.yuan.mongol
- **local_name**: 蒙古—长生天/黄金家族/忽里台/千户/怯薛/札撒—成吉思汗
- **category**: custom

### provenance
- **period**: 1206—1368（蒙古—大元；本 pack 取 1271）
- **era_band**: B3
- **year_start**: 1206
- **year_end**: 1368
- **region**: OZ-01

### texts
- **oral**: 蒙古/宗王/千户/怯薛/忽里台/大汗/黄金家族/成吉思汗/札撒/长生天（口传/仪式/习惯法）；《蒙古秘史》（后/转写）/宗王/千户/牧户/军户
- **written**: 《蒙古秘史》（后/汉文转写）/《元史》/拉施特《史集》/志费尼/《通制条格》/《元典章》；碑刻/牌符/站赤/文书/考古/研究
- **symbols**: 长生天/腾格里/黄金家族/成吉思汗/大汗/忽里台；千户/百户/十户/怯薛/宗王/分封/马/驿传；札撒/习惯法/盟誓/祭祀/祖先；大元/大都/忽必烈（1271后）/藏传（后）
- **concepts**: term.early.customary-law；term.early.sacred-order；term.early.ancestor-rites；term.early.reciprocity；长生天/腾格里/黄金家族/忽里台/千户/怯薛/札撒/成吉思汗
- **carriers**: 大汗/忽必烈/黄金家族/宗王/怯薛/千户；蒙古/牧户/军户/草原/漠北/漠南；大元/行省/色目/汉人（条件性）
- **institutions**（3 项）

### 忽里台/黄金家族/大汗/宗王/汗位/分封
- **name**: 忽里台/黄金家族/大汗/宗王/汗位/分封

### 千户/百户/十户/怯薛/蒙古军/驿传
- **name**: 千户/百户/十户/怯薛/蒙古军/驿传

### 札撒/习惯法/盟誓/祭祀/长生天
- **name**: 札撒/习惯法/盟誓/祭祀/长生天

### status
- **state**: 1271蒙古/宗王/千户/怯薛/蒙古军/牧户/军户/长生天/黄金家族/忽里台/札撒与汉地行省/大元/藏传/伊斯兰/儒/道并存；条件性/张力；非“单纯外来/铁板/原始巫术/单一教团/神权集权”
- **evidence**: 《蒙古秘史》/《元史》/《史集》；Rossabi 1988; Jackson 2017; Golden 1992。
- **reinterpretation_evidence**: 1271蒙古/宗王/千户/怯薛/长生天/黄金家族/忽里台/札撒与汉法/行省/色目/藏传/伊斯兰/儒/道并存；忽必烈/大元/条件性。；元末/红巾/明（后）/北元（后）/蒙古诸部（后）重释成吉思汗/黄金家族/长生天/千户/札撒；评价争议；不写“单纯外来/铁板/原始巫术”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: yuan.mongol
- **locale**: 蒙古/漠北/汉地/波斯（蒙古文/汉文/波斯文）
- **original**: 长生天/腾格里/黄金家族/忽里台/千户/怯薛/札撒
- **translated**: 大元/忽必烈/大汗/宗王/千户/怯薛/行省/藏传/伊斯兰/儒/道（1271后）

#### period
- **start_year**: 1206
- **end_year**: 1368
- **carriers**: 大汗/忽必烈/黄金家族/宗王/怯薛/千户/汉官/儒生/波斯文
- **note**: 蒙古/长生天/黄金家族/忽里台/千户/怯薛/札撒；1271与大元/行省/汉法/藏传/伊斯兰/儒/道多阶段重释；非“单纯外来/铁板/原始巫术”。
- **sources**（1 项）

### 《蒙古秘史》/《元史》/拉施特《史集》/志费尼《世界征服者史》；Rossabi 1988; Jackson 2017; Golden 1992
- **label**: 《蒙古秘史》/《元史》/拉施特《史集》/志费尼《世界征服者史》；Rossabi 1988; Jackson 2017; Golden 1992
- **note**: 蒙古/宗王/千户/怯薛/长生天/黄金家族/忽里台/札撒；多语/转译/立场/年代有争议。
- **linked_currents**: current.yuan.mongol-yuan
- **misreadings**: 把“长生天/札撒/忽里台/千户/怯薛”读成“原始巫术/单一教团/神权集权/落后游牧/铁板/单纯外来”；把“1271大元”读成“单一民族国家/汉化=进步/蒙古=落后/已灭南宋”

### reachability
- **rarity**: common
- **basis**: 1271年蒙古/宗王/千户/怯薛/大元行省/长生天/札撒已具；入场即具
- **path**: seat.east-asia-core.yuan 1271 初始传统
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1271；1368

## tradition.yuan.han-ru
- **id**: tradition.yuan.han-ru
- **local_name**: 汉地—儒/孔庙/书院/科举/道 教团/汉人世侯—大一统/礼法/州县
- **category**: classics

### provenance
- **period**: 1271—1368（大元汉地；本 pack 取 1271）
- **era_band**: B3
- **year_start**: 1271
- **year_end**: 1368
- **region**: OZ-01

### texts
- **oral**: 儒生/书院/孔庙/州县学/乡约/家礼/道 教团（讲学/礼仪/口传）；汉人世侯/汉官/胥吏/站户/农民/工匠（习俗/契约/口传）
- **written**: 《四书》/《五经》/《朱子》/孔庙碑刻/书院记/《元文类》/《元典章》/《通制条格》；汉人世侯/汉官/儒生/道士 文书/方志/考古/研究
- **symbols**: 孔庙/书院/州县学/儒生/科举（后）/《四书》/礼法/道 教团；大一统/汉法/州县/礼乐/正统/华夷（条件性）；汉人世侯/汉官/胥吏/儒生/道士/书院/乡约/家礼；大元/行省/达鲁花赤/色目/汉人（1271后）
- **concepts**: term.early.kinship-ethics；term.early.sacred-order；term.early.customary-law；term.early.reciprocity；term.early.reform-fa；大一统/汉法/礼法/州县/科举（后）/道
- **carriers**: 汉人世侯/汉官/儒生/道士/胥吏；孔庙/书院/州县学/乡约/家礼/教团；汉人/农民/工匠/商人/南人（后）
- **institutions**（3 项）

### 孔庙/书院/州县学/儒生/科举（后）
- **name**: 孔庙/书院/州县学/儒生/科举（后）

### 汉人世侯/汉官/州县/胥吏/礼法/乡约
- **name**: 汉人世侯/汉官/州县/胥吏/礼法/乡约

### 道 教团/道观/道士/礼仪
- **name**: 道 教团/道观/道士/礼仪

### status
- **state**: 1271汉地儒/孔庙/书院/州县学/儒生/道 教团/汉人世侯/汉官/礼法/大一统与行省/达鲁花赤/色目/蒙古并存；科举（后）/条件性；非“汉化=进步/儒生=单一/铁板”
- **evidence**: 《元史·选举志/儒学传》/《元典章》/《通制条格》；Dardess 1973; Farmer 1994; de Bary。
- **reinterpretation_evidence**: 1271儒生/孔庙/书院/州县学/道 教团/汉人世侯/汉官/汉法/大一统；蒙古/色目/行省/达鲁花赤/藏传/伊斯兰并存；忽必烈/大元/条件性。；1310s后科举/四等人制（后）/元末/红巾/明（后）重释儒/汉法/大一统/华夷/遗民/道；评价争议；不写“汉化=进步/儒生=单一”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: yuan.han-ru
- **locale**: 汉地/中原/华北（汉文）
- **original**: 儒/孔庙/书院/州县学/礼法/大一统/汉法/道
- **translated**: 大元/行省/达鲁花赤/色目/蒙古/儒生/汉人世侯/汉官/科举（后）

#### period
- **start_year**: 1271
- **end_year**: 1368
- **carriers**: 汉人世侯/汉官/儒生/道士/胥吏/书院
- **note**: 汉地儒/孔庙/书院/州县学/礼法/大一统/道；1271与大元/行省/达鲁花赤/色目/蒙古/藏传/伊斯兰多阶段重释；非“汉化=进步/儒生=单一/铁板”。
- **sources**（1 项）

### 《元史·选举志/儒学传》/《元典章》/《通制条格》/《元文类》；Dardess 1973; Farmer 1994; de Bary 1981
- **label**: 《元史·选举志/儒学传》/《元典章》/《通制条格》/《元文类》；Dardess 1973; Farmer 1994; de Bary 1981
- **note**: 儒/孔庙/书院/州县学/科举/道 教团/汉人世侯/汉官；官修/后世/研究视角；评价争议。
- **linked_currents**: current.yuan.multi-culture
- **misreadings**: 把“儒/孔庙/书院/科举/道 教团”读成“单一教团/铁板/现代教团自由/汉化=进步必由”；把“1271儒生/汉人世侯/汉官”读成“单一民族/已汉化/无张力”

### reachability
- **rarity**: common
- **basis**: 1271年汉地儒/孔庙/书院/州县学/儒生/道 教团/汉人世侯/汉官已具；入场即具
- **path**: seat.east-asia-core.yuan 1271 初始传统
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1271；1368

## tradition.yuan.tibetan-islam
- **id**: tradition.yuan.tibetan-islam
- **local_name**: 藏传/伊斯兰—喇嘛/僧/回回/畏兀儿/萨迦（后）/也里可温/萨满—礼遇/寺产/礼仪
- **category**: religion

### provenance
- **period**: 1271—1368（大元；本 pack 取 1271）
- **era_band**: B3
- **year_start**: 1271
- **year_end**: 1368
- **region**: OZ-01

### texts
- **oral**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/回回/畏兀儿/伊斯兰/也里可温/萨满/礼仪（口传/仪式/讲经）；藏地/西域/中亚/波斯/回回/畏兀儿/蒙古（口传/多语）
- **written**: 藏文/八思巴字（后）/《元史·释老传》/《元典章》/《通制条格》/波斯文/阿拉伯文/叙利亚文/碑刻；《大藏经》/藏传仪轨/伊斯兰教法/清真寺碑/道观碑/孔庙碑/考古/研究
- **symbols**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）/佛寺/经幡/仪式；伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪/饮食/历法；也里可温/萨满/祭天/孔庙/道观/佛寺/寺产/免役/礼遇；大元/忽必烈/礼部/宣政院（后）/藏地/西域/中亚/南海
- **concepts**: term.early.sacred-order；term.early.ancestor-rites；term.early.reciprocity；藏传/喇嘛/萨迦（后）/八思巴（后）/伊斯兰/回回/畏兀儿/清真寺/教团/礼仪/礼遇
- **carriers**: 藏传/喇嘛/僧/萨迦（后）/回回/畏兀儿/伊斯兰/掌教/教团；也里可温/萨满/道士/儒生/僧/尼/底层教团；大元/忽必烈/宣政院（后）/礼部/色目/汉人/蒙古
- **institutions**（3 项）

### 藏传/喇嘛/僧/萨迦（后）/宣政院（后）/佛寺/寺产
- **name**: 藏传/喇嘛/僧/萨迦（后）/宣政院（后）/佛寺/寺产

### 伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪
- **name**: 伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪

### 礼部/礼遇/免役/寺产/也里可温/萨满/道 教团
- **name**: 礼部/礼遇/免役/寺产/也里可温/萨满/道 教团

### status
- **state**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；喇嘛/僧/回回/畏兀儿/儒生/道士/清真寺/道观/佛寺/孔庙/礼遇/寺产/免役/礼仪；兼容/冲突/条件性；非“单一教权/单一教团/神权/铁板/现代教团自由/神秘东方”
- **evidence**: 《元史·释老传》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; Rossabi 1988。
- **reinterpretation_evidence**: 1271藏传/伊斯兰/儒/道/也里可温/萨满并存；大元/礼遇/寺产/免役/礼仪；忽必烈/宣政院（后）/八思巴（后）；条件性/冲突。；元末/红巾/明（后）/清（后）/近代/研究重释藏传/伊斯兰/儒/道/也里可温/萨满；评价争议；不写“单一教权/神权/神秘东方/现代教团自由”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: yuan.tibetan-islam
- **locale**: 藏地/西域/中亚/汉地/蒙古（藏文/畏兀儿文/波斯文/阿拉伯文/汉文/八思巴字后）
- **original**: 藏传/喇嘛/萨迦（后）/伊斯兰/回回/畏兀儿/清真寺/教团/礼仪
- **translated**: 大元/礼遇/寺产/免役/宣政院（后）/礼部/色目/汉人/蒙古/儒/道（1271后）

#### period
- **start_year**: 1271
- **end_year**: 1368
- **carriers**: 藏传/喇嘛/僧/回回/畏兀儿/掌教/教团/大元/礼部/宣政院（后）
- **note**: 藏传/伊斯兰/回回/畏兀儿/也里可温/萨满；1271与大元/礼遇/寺产/免役/宣政院（后）/礼部/儒/道多阶段重释；非“单一教权/神权/铁板/现代教团自由”。
- **sources**（1 项）

### 《元史·释老传》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; Rossabi 1988
- **label**: 《元史·释老传》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; Rossabi 1988
- **note**: 藏传/喇嘛/萨迦（后）/伊斯兰/回回/畏兀儿/也里可温/萨满/礼遇/寺产/免役；官修/后世/研究视角；评价争议。
- **linked_currents**: current.yuan.multi-culture
- **misreadings**: 把“藏传/伊斯兰/儒/道/也里可温/萨满”读成“单一教团/单一教权/神权集权/铁板/神秘东方/原始/现代教团自由”；把“大元礼遇/寺产/免役/宣政院（后）”读成“现代教团政策/单一神权/无冲突”

### reachability
- **rarity**: common
- **basis**: 1271年大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；入场即具
- **path**: seat.east-asia-core.yuan 1271 初始传统
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1271；1368
- **currents**（2 项）

## current.yuan.mongol-yuan
- **id**: current.yuan.mongol-yuan

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1271
- **band_id**: B3
- **seat**: seat.east-asia-core.yuan
- **society**: 大元/蒙古/色目/汉人/南人（后）/行省/达鲁花赤/站赤/宝钞
- **conditions**: fact.yuan.mongol-yuan；fact.yuan.administration
- **carriers**: actor.yuan.court；actor.yuan.mongol；actor.yuan.semuren；actor.yuan.han；actor.yuan.south（1271仍在/后）
- **local_name**: 忽必烈—大元—行省/达鲁花赤/站赤/宝钞—蒙古/色目/汉人（1271）
- **gloss**: 今语注：1271年忽必烈国号大元/大汗/大都/上都；中书省/枢密院/御史台/怯薛；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差；蒙古/宗王/千户/色目/回回/斡脱/汉人/南人（后）并在；南宋仍在（1279崖山后）；四等人制（1310s后）/元末（后）；非“蒙古=落后/元=单纯外来/已灭南宋”。

### claims
- **authority**: 忽必烈/大元皇帝/大汗/黄金家族/忽里台/中书省/枢密院/御史台/怯薛；1271国号大元；非“现代国家/单一民族/皇权无限”。
- **obligation**: 蒙古/宗王/千户/怯薛/蒙古军/色目/回回/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/商人/南人（后）承担税粮/科差/站役/徭役/签军/驿传/宝钞/贸易；大元/行省/达鲁花赤/斡脱；强制/身份/合作/条件性；逃亡/抵抗/条件性。
- **wealth_labor**: 税粮/科差/户税/课/盐/铁/茶/酒/商税/宝钞/斡脱/借贷/贸易/丝/瓷/茶/米/盐/马/畜群/牧场/工匠/站户/农民；大元/行省/色目/斡脱/汉人/南人（后）；不是“游牧不事生产/单一农业/现代资本主义”。
- **family_gender**: 蒙古/色目/汉人/南人（后）/宗王/千户/牧户/军户/站户/农民/工匠/商人家庭；女性/儿童/老人承担/被组织（条件性）；收继婚/宗族/户婚/条件性；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 藏传/伊斯兰/儒/道/也里可温/萨满/祭天/孔庙/书院/清真寺/道观/佛寺；大元/色目/汉人/蒙古/教团/僧/喇嘛/回回/儒生/道士；多元/兼容/冲突/条件性；非“单一教权/神权/现代教团自由”。
- **membership**: 大元/蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/儒生/站户/农民/工匠/商人/南人（后）；身份/户籍/站籍/投下/条件性；不是“现代公民/民族/阶级”。

### derived_from
- **tradition_refs**: tradition.yuan.mongol；tradition.yuan.han-ru；tradition.yuan.tibetan-islam
- **concept_refs**: term.early.customary-law；term.early.sacred-order；term.early.reciprocity；term.early.ancestor-rites
- **text_refs**: 《元史》；《元典章》；《蒙古秘史》；《史集》
- **triggering_facts**: fact.yuan.mongol-yuan；fact.yuan.administration
- **linked_traditions**: tradition.yuan.mongol；tradition.yuan.han-ru；tradition.yuan.tibetan-islam
- **carriers**: actor.yuan.court；actor.yuan.mongol；actor.yuan.semuren；actor.yuan.han；actor.yuan.south（1271仍在/后）
- **organizations**（4 项）

### 大元皇权—黄金家族—怯薛—中书省/枢密院/御史台
- **name**: 大元皇权—黄金家族—怯薛—中书省/枢密院/御史台

### 行省—达鲁花赤—路府州县
- **name**: 行省—达鲁花赤—路府州县

### 站赤—宝钞—斡脱—色目
- **name**: 站赤—宝钞—斡脱—色目

### 蒙古千户/宗王/怯薛
- **name**: 蒙古千户/宗王/怯薛
- **institutions**（3 项）

### 行省—达鲁花赤—路府州县
- **name**: 行省—达鲁花赤—路府州县

### 站赤—宝钞—斡脱
- **name**: 站赤—宝钞—斡脱

### 藏传/伊斯兰/儒/道 教团
- **name**: 藏传/伊斯兰/儒/道 教团
- **channels**（4 项）

### 朝议/诏令/中书省/枢密院/御史台
- **name**: 朝议/诏令/中书省/枢密院/御史台

### 行省/达鲁花赤/路府州县
- **name**: 行省/达鲁花赤/路府州县

### 站赤/驿路/宝钞/斡脱
- **name**: 站赤/驿路/宝钞/斡脱

### 藏传/伊斯兰/儒/道 教团与礼仪
- **name**: 藏传/伊斯兰/儒/道 教团与礼仪
- **patrons**（1 项）

### 忽必烈/大元皇帝/大汗/黄金家族/怯薛
- **name**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛
- **actions**（4 项）

### 行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差
- **name**: 行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差

### 征服南宋/崖山（后）/南人（后）
- **name**: 征服南宋/崖山（后）/南人（后）

### 礼遇藏传/伊斯兰/儒/道 教团/礼仪
- **name**: 礼遇藏传/伊斯兰/儒/道 教团/礼仪

### 斡脱/贸易/丝/瓷/茶/米/盐/马
- **name**: 斡脱/贸易/丝/瓷/茶/米/盐/马
- **texts_slogans**: 大元/大汗/忽必烈/正统/天命；行省/达鲁花赤/站赤/宝钞；藏传/伊斯兰/儒/道 并存/礼遇；征服南宋/一统（后）

### stance_to
- **relation**: 大元/行省/达鲁花赤—蒙古/色目/汉人/南人（后）—税粮/科差/站役/宝钞/贸易/征服（后）
- **goal**: 支持“大元/行省/达鲁花赤/站赤/宝钞/多元教团并存”目标（条件性）
- **policy**: 支持 policy.yuan.administration / policy.yuan.post-currency；条件性支持 policy.yuan.south-conquest（后）
- **allies**（4 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.mongol（条件性）
- **name**: actor.yuan.mongol（条件性）

### actor.yuan.semuren（条件性）
- **name**: actor.yuan.semuren（条件性）

### actor.yuan.han（条件性）
- **name**: actor.yuan.han（条件性）
- **opponents**（3 项）

### actor.yuan.south（南宋/南人，1279后为被征服者）
- **name**: actor.yuan.south（南宋/南人，1279后为被征服者）

### 宗王/漠北/汗位（条件性）
- **name**: 宗王/漠北/汗位（条件性）

### 站户/农民/工匠/南人/逃亡/抵抗（条件性）
- **name**: 站户/农民/工匠/南人/逃亡/抵抗（条件性）
- **repression**（1 项）

### repression
- **note**: 税粮/科差/站役/徭役/签军/宝钞/达鲁花赤/征服/战争/南人（后）；蒙古/色目/汉人/南人/站户/农民/工匠/女性/儿童承担/被组织；条件性；非“极权/单一民族/铁板”。
- **co_optation**（1 项）

### co_optation
- **note**: 以行省/达鲁花赤/汉人世侯/汉官/儒生/书院/藏传/伊斯兰/儒/道 教团/宝钞/斡脱吸纳蒙古/色目/汉人/南人（后）/教团；汉人/南人/站户/农民/工匠承担/被排除（条件性）。
- **factions**（5 项）

### 忽必烈/大元朝廷/汉法派
- **name**: 忽必烈/大元朝廷/汉法派

### 蒙古宗王/漠北/千户/怯薛
- **name**: 蒙古宗王/漠北/千户/怯薛

### 色目/回回/斡脱/财政/达鲁花赤
- **name**: 色目/回回/斡脱/财政/达鲁花赤

### 汉人/汉人世侯/汉官/儒生
- **name**: 汉人/汉人世侯/汉官/儒生

### 南人/江南士绅/农民/商人（后）
- **name**: 南人/江南士绅/农民/商人（后）
- **recent_evidence**: 1271忽必烈国号大元/大都；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差；蒙古/色目/汉人/南人（后）。；1279崖山/南宋灭（后）；1310s四等人制（后）；1280s海运/漕运（后）；1350s元末/1368明（后）。
- **appears_if**: fact.yuan.mongol-yuan；fact.yuan.administration

### status
- **state**: 有组织/大元—行省/达鲁花赤/站赤/宝钞—蒙古/色目/汉人/南人（后）：1271即具；南宋仍在（后征服）；非“蒙古=落后/元=单纯外来/单一民族”。
- **evidence**: 《元史》/《元典章》/《通制条格》/拉施特《史集》；Rossabi 1988; Endicott-West 1989; Dardess 1973; Franke & Twitchett (eds.) 1994。
- **sources**（1 项）

### 《元史》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Franke & Twitchett (eds.) 1994
- **label**: 《元史》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Franke & Twitchett (eds.) 1994
- **type**: secondary
- **note**: 大元/忽必烈/行省/达鲁花赤/站赤/宝钞/税粮/科差/蒙古/色目/汉人/南人；官修/后世/研究视角；评价争议。

### reachability
- **rarity**: common
- **basis**: 1271年入场即具条件（mongol-yuan/administration）
- **path**: seat.east-asia-core.yuan 1271 初始思潮
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1271；1368

## current.yuan.multi-culture
- **id**: current.yuan.multi-culture

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1271
- **band_id**: B3
- **seat**: seat.east-asia-core.yuan
- **society**: 藏传/伊斯兰/儒/道/也里可温—教团/僧/喇嘛/回回/儒生/道士—大元/色目/汉人/蒙古
- **conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **carriers**: actor.yuan.court；actor.yuan.semuren；actor.yuan.han；actor.yuan.mongol
- **local_name**: 藏传/伊斯兰/儒/道 并存—教团/僧/喇嘛/回回/儒生/道士—多元礼遇（1271）
- **gloss**: 今语注：1271年大元境内藏传/伊斯兰/儒/道/也里可温/萨满/祭天并存；藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺；大元/宣政院（后）/礼部/教团/礼仪/寺产/免役；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。

### claims
- **authority**: 大元/忽必烈/黄金家族/礼部/宣政院（后）/教团/僧/喇嘛/回回/掌教/儒生/道士；藏传/伊斯兰/儒/道/也里可温/萨满并存；非“单一教权/神权/现代国家”。
- **obligation**: 僧/喇嘛/回回/畏兀儿/儒生/道士/也里可温/萨满/教团/站户/农民/工匠承担礼仪/寺产/免役/讲经/祭天/孔庙/书院/清真寺/道观/佛寺/赋役（条件性）；大元/礼部/教团；强制/身份/合作/条件性。
- **wealth_labor**: 寺产/田产/免役/布施/香火/经卷/教团/僧/喇嘛/回回/儒生/道士/书院/孔庙/清真寺/道观/佛寺/站户/农民/工匠；大元/礼部/教团；不是“单一教权/神权/现代教团经济”。
- **family_gender**: 藏传/伊斯兰/儒/道/也里可温/萨满家庭；僧/喇嘛/回回/儒生/道士/女性/儿童/老人；出家/婚姻/继承/礼俗/条件性；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/伊斯兰/回回/清真寺/掌教/儒/孔庙/书院/道士/道观/也里可温/萨满/祭天/礼仪/寺产/免役；大元/色目/汉人/蒙古/教团；多元/兼容/冲突/条件性；非“单一教权/神权/铁板”。
- **membership**: 大元/藏传/伊斯兰/儒/道/也里可温/萨满/教团/僧/喇嘛/回回/畏兀儿/儒生/道士/色目/汉人/蒙古/南人（后）；身份/教籍/寺籍/礼俗/条件性；不是“现代公民/教团自由/阶级”。

### derived_from
- **tradition_refs**: tradition.yuan.tibetan-islam；tradition.yuan.han-ru；tradition.yuan.mongol
- **concept_refs**: term.early.sacred-order；term.early.ancestor-rites；term.early.reciprocity；term.early.kinship-ethics
- **text_refs**: 《元史·释老传》；《元典章》；《通制条格》；藏文/波斯文/阿拉伯文/叙利亚文史料
- **triggering_facts**: fact.yuan.multi-religion；fact.yuan.administration
- **linked_traditions**: tradition.yuan.tibetan-islam；tradition.yuan.han-ru；tradition.yuan.mongol
- **carriers**: actor.yuan.court；actor.yuan.semuren；actor.yuan.han；actor.yuan.mongol
- **organizations**（4 项）

### 礼部/宣政院（后）/教团/僧司
- **name**: 礼部/宣政院（后）/教团/僧司

### 藏传/喇嘛/僧/萨迦（后）
- **name**: 藏传/喇嘛/僧/萨迦（后）

### 伊斯兰/回回/畏兀儿/清真寺/掌教
- **name**: 伊斯兰/回回/畏兀儿/清真寺/掌教

### 儒/孔庙/书院/儒生/道 教团/道士/也里可温/萨满
- **name**: 儒/孔庙/书院/儒生/道 教团/道士/也里可温/萨满
- **institutions**（3 项）

### 藏传/伊斯兰/儒/道 教团—僧司/掌教/儒生/道长
- **name**: 藏传/伊斯兰/儒/道 教团—僧司/掌教/儒生/道长

### 礼部/礼遇/免役/寺产/礼仪
- **name**: 礼部/礼遇/免役/寺产/礼仪

### 孔庙/书院/清真寺/道观/佛寺/寺产
- **name**: 孔庙/书院/清真寺/道观/佛寺/寺产
- **channels**（4 项）

### 礼部/宣政院（后）/教团/僧司
- **name**: 礼部/宣政院（后）/教团/僧司

### 孔庙/书院/州县学/儒生
- **name**: 孔庙/书院/州县学/儒生

### 清真寺/掌教/回回/畏兀儿/教团
- **name**: 清真寺/掌教/回回/畏兀儿/教团

### 道观/道士/也里可温/萨满/祭天
- **name**: 道观/道士/也里可温/萨满/祭天
- **patrons**（2 项）

### 忽必烈/大元皇帝/黄金家族/礼部/宣政院（后）
- **name**: 忽必烈/大元皇帝/黄金家族/礼部/宣政院（后）

### 色目/回回/畏兀儿/斡脱/汉人世侯/汉官（条件性）
- **name**: 色目/回回/畏兀儿/斡脱/汉人世侯/汉官（条件性）
- **actions**（4 项）

### 礼遇藏传/喇嘛/僧/萨迦（后）/八思巴（后）
- **name**: 礼遇藏传/喇嘛/僧/萨迦（后）/八思巴（后）

### 礼遇伊斯兰/回回/畏兀儿/清真寺/掌教
- **name**: 礼遇伊斯兰/回回/畏兀儿/清真寺/掌教

### 儒/孔庙/书院/州县学/儒生/道 教团/道士
- **name**: 儒/孔庙/书院/州县学/儒生/道 教团/道士

### 也里可温/萨满/祭天/礼仪/寺产/免役
- **name**: 也里可温/萨满/祭天/礼仪/寺产/免役
- **texts_slogans**: 藏传/喇嘛/僧/萨迦（后）；伊斯兰/回回/畏兀儿/清真寺；儒/孔庙/书院/礼法；道 教团/道士/也里可温/萨满；礼遇/寺产/免役/礼仪（条件性）

### stance_to
- **relation**: 大元/礼部/教团—藏传/伊斯兰/儒/道/也里可温/萨满—礼遇/寺产/免役/礼仪/冲突（条件性）
- **goal**: 支持“大元/藏传/伊斯兰/儒/道 并存/礼遇”目标（条件性）
- **policy**: 支持 policy.yuan.post-currency（宝钞/站赤/商路/教团/礼仪联系）；条件性
- **allies**（4 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.semuren（条件性）
- **name**: actor.yuan.semuren（条件性）

### actor.yuan.han（儒生/道士/条件性）
- **name**: actor.yuan.han（儒生/道士/条件性）

### 藏传/伊斯兰/儒/道 教团（条件性）
- **name**: 藏传/伊斯兰/儒/道 教团（条件性）
- **opponents**（3 项）

### 宗王/漠北/萨满/旧制（条件性）
- **name**: 宗王/漠北/萨满/旧制（条件性）

### 儒生/道士/回回/僧/喇嘛/教派冲突（条件性）
- **name**: 儒生/道士/回回/僧/喇嘛/教派冲突（条件性）

### 站户/农民/工匠/底层教团（负担/条件性）
- **name**: 站户/农民/工匠/底层教团（负担/条件性）
- **repression**（1 项）

### repression
- **note**: 寺产/免役/礼仪/教团/僧/喇嘛/回回/儒生/道士/也里可温/萨满/站户/农民/工匠/底层教团；大元/礼部/教团；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **co_optation**（1 项）

### co_optation
- **note**: 以礼遇/免役/寺产/礼仪/宣政院（后）/掌教/孔庙/书院/科举（后）吸纳藏传/伊斯兰/儒/道/也里可温/萨满/教团/色目/汉人/南人（后）；底层教团/女性/儿童/站户/农民承担/被排除（条件性）。
- **factions**（5 项）

### 藏传/喇嘛/僧/萨迦（后）/宣政院（后）
- **name**: 藏传/喇嘛/僧/萨迦（后）/宣政院（后）

### 伊斯兰/回回/畏兀儿/清真寺/掌教
- **name**: 伊斯兰/回回/畏兀儿/清真寺/掌教

### 儒/孔庙/书院/儒生/科举（后）
- **name**: 儒/孔庙/书院/儒生/科举（后）

### 道 教团/道士/也里可温/萨满
- **name**: 道 教团/道士/也里可温/萨满

### 底层教团/女性/儿童/站户/农民（承担/条件性）
- **name**: 底层教团/女性/儿童/站户/农民（承担/条件性）
- **recent_evidence**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺/礼遇/寺产/免役；条件性。；宣政院（后）/八思巴（后）/藏传（后）/科举（后）/元末/明（后）重释；评价争议。
- **appears_if**: fact.yuan.multi-religion；fact.yuan.administration

### status
- **state**: 有组织/藏传/伊斯兰/儒/道/也里可温/萨满并存—教团/僧/喇嘛/回回/儒生/道士：1271即具；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **evidence**: 《元史·释老传/选举志》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981。
- **sources**（1 项）

### 《元史·释老传》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981
- **label**: 《元史·释老传》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981
- **type**: secondary
- **note**: 藏传/伊斯兰/儒/道/也里可温/萨满/教团/礼遇/寺产/免役/礼仪；官修/后世/研究视角；评价争议。

### reachability
- **rarity**: common
- **basis**: 1271年入场即具条件（multi-religion/administration）
- **path**: seat.east-asia-core.yuan 1271 初始思潮
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1271；1368
- **currentCandidates**（3 项）

## current.yuan.south-conquest
- **id**: current.yuan.south-conquest

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1279
- **band_id**: B3
- **seat**: seat.east-asia-core.yuan
- **society**: 南宋/南人/江南/崖山/大元/色目/汉人
- **conditions**: fact.yuan.south-conquered
- **carriers**: actor.yuan.court；actor.yuan.south；actor.yuan.han；actor.yuan.semuren
- **local_name**: 征服南宋—崖山—南人/江南（后：1276—1279/1310s后）
- **gloss**: 今语注：1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；四等人制（1310s后）；大元/行省/赋役/签军/江南士绅/农民/商人；1271南宋仍在/未被征服；非“已统一/南人已定/四等人制已在1271”。

### claims
- **authority**: 大元/忽必烈/行省/南人/江南（后）/四等人制（1310s后）；南宋/临安/崖山（后）；非“1271已统一/南人已定”。
- **obligation**: 南宋/南人/江南士绅/农民/商人/工匠/盐户/船户承担赋税/盐/米/丝/瓷/市舶/劳役/签军（后）；大元/行省/汉人世侯；抵抗/合作/条件性。
- **wealth_labor**: 江南/临安/米/丝/瓷/盐/市舶/商业/财富；南宋（1271仍在）/大元（1279后）/南人；不是“已统一/无代价”。
- **family_gender**: 南宋/江南/士绅/宗族/农民/商人/工匠/女性/儿童/老人；南人（后）/被征服者；抵抗/合作/条件性；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 南宋/江南/儒/孔庙/书院/道 教团/佛寺/宗族/遗民/崖山（后）；大元/藏传/伊斯兰/儒/道（后）；条件性；非“单一教权/铁板”。
- **membership**: 南宋/度宗/恭帝/太皇太后/文天祥/陆秀夫/张世杰/南人/江南士绅/农民/商人；1271并立/抵抗；1279崖山后为南人/被征服者；不是“现代公民/民族”。

### derived_from
- **tradition_refs**: tradition.yuan.han-ru；tradition.yuan.mongol
- **concept_refs**: term.early.sacred-order；term.early.customary-law；term.early.kinship-ethics
- **text_refs**: 《宋史》；《元史》；Franke & Twitchett (eds.) 1994
- **triggering_facts**: fact.yuan.south-conquered
- **linked_traditions**: tradition.yuan.han-ru；tradition.yuan.mongol
- **carriers**: actor.yuan.court；actor.yuan.south；actor.yuan.han；actor.yuan.semuren
- **organizations**（3 项）

### 大元/行省/汉人世侯/汉军/蒙古军
- **name**: 大元/行省/汉人世侯/汉军/蒙古军

### 南宋/临安/崖山（后）/南人/江南士绅
- **name**: 南宋/临安/崖山（后）/南人/江南士绅

### 南人/江南/农民/商人/工匠/盐户/船户
- **name**: 南人/江南/农民/商人/工匠/盐户/船户
- **institutions**（3 项）

### 行省—达鲁花赤—路府州县（江南行省/后）
- **name**: 行省—达鲁花赤—路府州县（江南行省/后）

### 四等人制/科举/任官（1310s后/后）
- **name**: 四等人制/科举/任官（1310s后/后）

### 江南/宗族/书院/道 教团
- **name**: 江南/宗族/书院/道 教团
- **channels**（3 项）

### 大元/行省/汉人世侯/汉军
- **name**: 大元/行省/汉人世侯/汉军

### 南宋/临安/崖山（后）/南人
- **name**: 南宋/临安/崖山（后）/南人

### 江南士绅/宗族/书院/农民/商人
- **name**: 江南士绅/宗族/书院/农民/商人
- **patrons**（1 项）

### 忽必烈/大元皇帝/黄金家族/蒙古军/汉人世侯（条件性）
- **name**: 忽必烈/大元皇帝/黄金家族/蒙古军/汉人世侯（条件性）
- **actions**（4 项）

### 1276临安/1279崖山/南宋灭（后）
- **name**: 1276临安/1279崖山/南宋灭（后）

### 南人/江南/被征服/赋役/签军（后）
- **name**: 南人/江南/被征服/赋役/签军（后）

### 江南士绅/合作/抵抗/遗民（条件性）
- **name**: 江南士绅/合作/抵抗/遗民（条件性）

### 四等人制（1310s后）/科举/任官/条件性
- **name**: 四等人制（1310s后）/科举/任官/条件性
- **texts_slogans**: 南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰；南人/江南/被征服（后）；四等人制（1310s后）/南人（后）；遗民/宋遗民诗（后）

### stance_to
- **relation**: 大元/行省/南人/江南—征服/赋役（后）
- **goal**: 条件性支持“大元/南人/江南/被征服（后）”目标
- **policy**: 支持 policy.yuan.south-conquest（后）
- **allies**（2 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.han（汉军/汉人世侯/条件性）
- **name**: actor.yuan.han（汉军/汉人世侯/条件性）
- **opponents**（2 项）

### actor.yuan.south（南宋/文天祥/陆秀夫/张世杰/崖山）
- **name**: actor.yuan.south（南宋/文天祥/陆秀夫/张世杰/崖山）

### 江南士绅/农民/商人/抵抗/条件性
- **name**: 江南士绅/农民/商人/抵抗/条件性
- **repression**（1 项）

### repression
- **note**: 征服/战争/南人/江南/被治理/赋役/签军/四等人制（1310s后）；江南士绅/农民/商人/工匠/盐户/船户承担；抵抗/合作/条件性；非“无代价统一/已灭南宋于1271”。
- **co_optation**（1 项）

### co_optation
- **note**: 以行省/南人/江南士绅/宗族/书院/科举（后）/四等人制（1310s后）吸纳江南士绅/儒生/商人；南人/江南/农民/工匠/盐户/船户承担/被排除（条件性）。
- **factions**（4 项）

### 大元/忽必烈/行省/蒙古军/汉军
- **name**: 大元/忽必烈/行省/蒙古军/汉军

### 南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰
- **name**: 南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰

### 南人/江南士绅/合作/遗民（条件性）
- **name**: 南人/江南士绅/合作/遗民（条件性）

### 江南农民/工匠/商人/盐户/船户
- **name**: 江南农民/工匠/商人/盐户/船户
- **recent_evidence**: 1276临安/1279崖山/南宋灭/南人/江南（后）；文天祥/陆秀夫/张世杰/宋遗民；条件性。；1310s四等人制（后）/科举/任官/南人；元末/明（后）；评价争议。
- **appears_if**: fact.yuan.south-conquered

### status
- **state**: 候选/后续（fact.yuan.south-conquered=false at 1271）：1276临安/1279崖山/南宋灭/南人（后）；四等人制（1310s后）；非“1271已征服/已统一”。
- **evidence**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994。
- **sources**（1 项）

### 《宋史》/《元史》；Franke & Twitchett (eds.) 1994
- **label**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994
- **type**: secondary
- **note**: 南宋/临安/崖山/南人/江南/被征服/四等人制（后）；评价争议。

### reachability
- **rarity**: rare
- **basis**: fact.yuan.south-conquered=false at 1271；1276临安/1279崖山后方具
- **path**: 1276临安/1279崖山/南人（后）
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1276；1315
- **notes**: 1271不生成；条件性/后。

## current.yuan.sea-transport
- **id**: current.yuan.sea-transport

### context
- **region**: OZ-01
- **era**: B3
- **year**: 1282
- **band_id**: B3
- **seat**: seat.east-asia-core.yuan
- **society**: 海运/漕运/江南/船户/大元/行省/站户
- **conditions**: fact.yuan.sea-transport
- **carriers**: actor.yuan.court；actor.yuan.han；actor.yuan.semuren
- **local_name**: 海运—漕运—船户/江南粮/大都（后：1280s后）
- **gloss**: 今语注：1280s后大元试办海运/漕运（1282后/条件性）；江南/船户/江南粮/大都/行省/漕司/站户；1271未行海运/漕运；非“1271已有海运/现代物流/现代国家”。

### claims
- **authority**: 大元/忽必烈/行省/漕司/海道/万户（后）；江南/船户/站户（后）；非“现代国家/现代物流”。
- **obligation**: 江南/船户/水手/农民/工匠/站户承担海运/漕运/船役/江南粮/劳役（后）；大元/行省/漕司；强制/身份/合作/条件性；风暴/沉船/亏损/逃亡/条件性。
- **wealth_labor**: 江南粮/漕运/海运/船户/水手/工匠/站户/大都/仓/运河（后）；大元/行省/漕司；不是“1271已有海运/现代物流”。
- **family_gender**: 江南/船户/水手/农民/工匠/女性/儿童/老人（后）；海运/漕运/家庭/承担/条件性；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 大元/藏传/伊斯兰/儒/道/祭海/祈风/庙/寺观（后）；条件性；非“单一教权/铁板”。
- **membership**: 大元/行省/漕司/船户/水手/江南/站户/农民/工匠（后）；身份/船籍/站籍/条件性；不是“现代公民/阶级”。

### derived_from
- **tradition_refs**: tradition.yuan.han-ru；tradition.yuan.mongol
- **concept_refs**: term.early.customary-law；term.early.reciprocity
- **text_refs**: 《元史·食货志》；《元典章》
- **triggering_facts**: fact.yuan.sea-transport
- **linked_traditions**: tradition.yuan.han-ru；tradition.yuan.mongol
- **carriers**: actor.yuan.court；actor.yuan.han；actor.yuan.semuren
- **organizations**（2 项）

### 大元/行省/漕司/海道万户（后）
- **name**: 大元/行省/漕司/海道万户（后）

### 江南/船户/水手/站户/农民/工匠（后）
- **name**: 江南/船户/水手/站户/农民/工匠（后）
- **institutions**（2 项）

### 海运/漕运/漕司/海道/仓（后）
- **name**: 海运/漕运/漕司/海道/仓（后）

### 站赤/站户/驿传
- **name**: 站赤/站户/驿传
- **channels**（3 项）

### 大元/行省/漕司/海道（后）
- **name**: 大元/行省/漕司/海道（后）

### 江南/船户/水手/站户/农民
- **name**: 江南/船户/水手/站户/农民

### 大都/仓/运河/海运（后）
- **name**: 大都/仓/运河/海运（后）
- **patrons**（1 项）

### 忽必烈/大元皇帝/黄金家族（后）
- **name**: 忽必烈/大元皇帝/黄金家族（后）
- **actions**（3 项）

### 1280s后海运/漕运/江南粮/大都（后）
- **name**: 1280s后海运/漕运/江南粮/大都（后）

### 船户/水手/站户/农民/工匠承担（后）
- **name**: 船户/水手/站户/农民/工匠承担（后）

### 风暴/沉船/亏损/逃亡/条件性
- **name**: 风暴/沉船/亏损/逃亡/条件性
- **texts_slogans**: 海运/漕运/江南粮（后）；船户/水手/站户（后）；1280s后/1282后（后）

### stance_to
- **relation**: 大元/行省/船户/江南—海运/漕运/江南粮（后）
- **goal**: 条件性支持“海运/漕运/江南粮/大都（后）”目标
- **policy**: 条件性支持 policy.yuan.administration（后）
- **allies**（2 项）

### actor.yuan.court（条件性）
- **name**: actor.yuan.court（条件性）

### actor.yuan.han（条件性）
- **name**: actor.yuan.han（条件性）
- **opponents**（1 项）

### 船户/水手/江南/农民/风暴/沉船/亏损（条件性）
- **name**: 船户/水手/江南/农民/风暴/沉船/亏损（条件性）
- **repression**（1 项）

### repression
- **note**: 海运/漕运/船役/江南粮/大都/船户/水手/站户/农民/工匠；大元/行省/漕司；风暴/沉船/亏损/逃亡/条件性；非“1271已有海运/无代价”。
- **co_optation**（1 项）

### co_optation
- **note**: 以海运/漕运/漕司/海道/仓/江南粮/大都吸纳江南/船户/水手/站户/农民/工匠；船户/水手/农民承担/条件性。
- **factions**（2 项）

### 大元/忽必烈/行省/漕司（后）
- **name**: 大元/忽必烈/行省/漕司（后）

### 江南/船户/水手/站户/农民/工匠（后）
- **name**: 江南/船户/水手/站户/农民/工匠（后）
- **recent_evidence**: 1280s后海运/漕运/江南粮/大都/船户/水手/站户（后）；1271未行。；风暴/沉船/亏损/逃亡/元代海运规模/年代（后）；条件性/评价争议。
- **appears_if**: fact.yuan.sea-transport

### status
- **state**: 候选/后续（fact.yuan.sea-transport=false at 1271）：1280s后海运/漕运/船户/江南粮/大都（后）；非“1271已有海运”。
- **evidence**: 《元史·食货志》/《元典章》；海运/漕运年代/规模有争议。
- **sources**（1 项）

### 《元史·食货志》/《元典章》；Farmer 1994
- **label**: 《元史·食货志》/《元典章》；Farmer 1994
- **type**: secondary
- **note**: 海运/漕运/船户/江南粮/大都（后）；评价争议。

### reachability
- **rarity**: rare
- **basis**: fact.yuan.sea-transport=false at 1271；1280s后/1282后条件性
- **path**: 1280s后海运/漕运（后）
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1282；1368
- **notes**: 1271不生成；条件性/后。

## current.yuan.late-yuan
- **id**: current.yuan.late-yuan

### context
- **region**: OZ-01
- **era**: B4
- **year**: 1351
- **band_id**: B4
- **seat**: seat.east-asia-core.yuan
- **society**: 元末/红巾/群雄/明/大都/漠北/农民/站户
- **conditions**: fact.yuan.late-yuan
- **carriers**: actor.yuan.court；actor.yuan.han；actor.yuan.mongol；actor.yuan.south
- **local_name**: 元末—红巾—群雄—明（后：1350s—1368）
- **gloss**: 今语注：1350s后元末/红巾/刘福通/徐寿辉/朱元璋/群雄/1368明/大都/元廷北迁（后）；站户/农民/工匠/南人/色目/汉人/蒙古；1271未发生；非“元=短命/必然灭亡/红巾=单一”。

### claims
- **authority**: 大元/元廷/末帝/宗王/军阀/群雄/红巾/明（后）；1271忽必烈/大元即具；元末（后）条件性；非“元=短命/必然灭亡”。
- **obligation**: 站户/农民/工匠/南人/色目/汉人/蒙古承担税粮/科差/站役/徭役/签军/红巾/群雄/战争（后）；大元/行省/群雄；抵抗/合作/条件性。
- **wealth_labor**: 税粮/科差/宝钞/站赤/江南/农民/工匠/盐/茶/商业；元末/红巾/群雄/明（后）；条件性；非“元末=只破坏/停滞”。
- **family_gender**: 站户/农民/工匠/南人/色目/汉人/蒙古/女性/儿童/老人；元末/红巾/战争/流亡（后）；条件性；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 元末/红巾/白莲/明/藏传/伊斯兰/儒/道/也里可温/萨满（后）；条件性；非“单一教权/神权/铁板”。
- **membership**: 大元/站户/农民/工匠/南人/色目/汉人/蒙古/红巾/群雄/明（后）；身份/条件性；不是“现代公民/民族/阶级”。

### derived_from
- **tradition_refs**: tradition.yuan.han-ru；tradition.yuan.mongol；tradition.yuan.tibetan-islam
- **concept_refs**: term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 《元史》；《明史》；Dardess 1973
- **triggering_facts**: fact.yuan.late-yuan
- **linked_traditions**: tradition.yuan.han-ru；tradition.yuan.mongol；tradition.yuan.tibetan-islam
- **carriers**: actor.yuan.court；actor.yuan.han；actor.yuan.mongol；actor.yuan.south
- **organizations**（3 项）

### 大元/元廷/宗王/军阀（后）
- **name**: 大元/元廷/宗王/军阀（后）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）

### 站户/农民/工匠/南人/色目/汉人/蒙古（后）
- **name**: 站户/农民/工匠/南人/色目/汉人/蒙古（后）
- **institutions**（3 项）

### 行省—达鲁花赤—路府州县（崩解/后）
- **name**: 行省—达鲁花赤—路府州县（崩解/后）

### 站赤/宝钞/税粮（后）
- **name**: 站赤/宝钞/税粮（后）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）
- **channels**（3 项）

### 大元/元廷/宗王/军阀（后）
- **name**: 大元/元廷/宗王/军阀（后）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）

### 站户/农民/工匠/南人/色目/汉人/蒙古
- **name**: 站户/农民/工匠/南人/色目/汉人/蒙古
- **patrons**（2 项）

### 元廷/末帝/宗王/军阀（后）
- **name**: 元廷/末帝/宗王/军阀（后）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）
- **actions**（3 项）

### 1350s后元末/红巾/群雄/战争（后）
- **name**: 1350s后元末/红巾/群雄/战争（后）

### 1368明/大都/元廷北迁（后）
- **name**: 1368明/大都/元廷北迁（后）

### 站户/农民/工匠/南人/色目/汉人/蒙古承担/流亡（后）
- **name**: 站户/农民/工匠/南人/色目/汉人/蒙古承担/流亡（后）
- **texts_slogans**: 元末/红巾/群雄（后）；1368明/大都/北元（后）；1350s—1368（后）

### stance_to
- **relation**: 大元/元廷/红巾/群雄/明—战乱/崩解/易姓（后）
- **goal**: 条件性支持“元末/红巾/明（后）”目标
- **policy**: 条件性支持 policy.yuan.administration（后）
- **allies**（2 项）

### actor.yuan.han（条件性）
- **name**: actor.yuan.han（条件性）

### actor.yuan.south（后）
- **name**: actor.yuan.south（后）
- **opponents**（3 项）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）

### 宗王/军阀（后）
- **name**: 宗王/军阀（后）

### 站户/农民/工匠/南人/条件性
- **name**: 站户/农民/工匠/南人/条件性
- **repression**（1 项）

### repression
- **note**: 元末/红巾/群雄/战争/税粮/科差/站役/徭役/签军/宝钞；站户/农民/工匠/南人/色目/汉人/蒙古承担；条件性；非“元=短命/必然灭亡/单一”。
- **co_optation**（1 项）

### co_optation
- **note**: 元廷/红巾/群雄/明（后）以税粮/科差/站役/土地/官职/科举/礼仪吸纳站户/农民/工匠/色目/汉人/蒙古/南人；底层/女性/儿童承担/条件性。
- **factions**（3 项）

### 大元/元廷/宗王/军阀（后）
- **name**: 大元/元廷/宗王/军阀（后）

### 红巾/群雄/明（后）
- **name**: 红巾/群雄/明（后）

### 站户/农民/工匠/南人/色目/汉人/蒙古（后）
- **name**: 站户/农民/工匠/南人/色目/汉人/蒙古（后）
- **recent_evidence**: 1350s元末/红巾/群雄/1368明/大都/元廷北迁（后）；北元/蒙古诸部（后）；条件性。；站户/农民/工匠/南人/色目/汉人/蒙古/流亡/抗争（后）；评价争议。
- **appears_if**: fact.yuan.late-yuan

### status
- **state**: 候选/后续（fact.yuan.late-yuan=false at 1271）：1350s元末/红巾/群雄/1368明（后）；非“元=短命/必然灭亡/1271已发生”。
- **evidence**: 《元史》/《明史》；Dardess 1973。
- **sources**（1 项）

### 《元史》/《明史》；Dardess 1973; Farmer 1994
- **label**: 《元史》/《明史》；Dardess 1973; Farmer 1994
- **type**: secondary
- **note**: 元末/红巾/群雄/明/大都/北元（后）；评价争议。

### reachability
- **rarity**: rare
- **basis**: fact.yuan.late-yuan=false at 1271；1350s后条件性
- **path**: 1350s元末/红巾/明（后）
- **seat_refs**: seat.east-asia-core.yuan
- **year_window**: 1351；1368
- **notes**: 1271不生成；条件性/后。
- **programs**（3 项）

## programs
- **program_id**: program.yuan.mongol-yuan
- **emic_name**: 大元—行省/达鲁花赤/站赤/宝钞—蒙古/色目/汉人/南人（后）
- **gloss**: 今语注：1271忽必烈国号大元/大汗/大都；中书省/枢密院/御史台/怯薛；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差；蒙古/宗王/千户/色目/回回/斡脱/汉人/南人（后）并在；南宋仍在（1279崖山后）；四等人制（1310s后）/元末（后）；非“蒙古=落后/元=单纯外来/已灭南宋”。
- **source_current_refs**: current.yuan.mongol-yuan
- **tradition_refs**: tradition.yuan.mongol；tradition.yuan.han-ru；tradition.yuan.tibetan-islam
- **concept_refs**: term.early.customary-law；term.early.sacred-order；term.early.reciprocity
- **diagnosis**: 1271忽必烈国号大元/大都；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/汉人/南人（后）并在；南宋仍在（1279后征服）；四等人制（1310s后）；评价争议；不是“蒙古=落后/元=单纯外来/单一民族/铁板”。
- **claims**: 忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/南人（后）；税粮/科差/站役/徭役/签军/宝钞/斡脱/商税/市舶/贸易；藏传/伊斯兰/儒/道/也里可温/萨满并存/礼遇；南宋（1271仍在）/崖山（后）/南人（后）
- **goals**（3 项）

### goals
- **claim**: 忽必烈/大元/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤
- **priority**: 首要
- **note**: 1271国号大元/大都；大汗/大元皇帝；南宋仍在。

### goals
- **claim**: 税粮/科差/站役/徭役/签军/宝钞/斡脱/商税/贸易；蒙古/色目/汉人/南人（后）
- **priority**: 首要
- **note**: 行省/路府州县/汉人世侯/汉官/儒生/站户/农民/工匠承担；条件性。

### goals
- **claim**: 藏传/伊斯兰/儒/道 并存/礼遇；南宋（1271仍在）/崖山（后）/南人（后）
- **priority**: 中
- **note**: 条件性/后；不写“单一教权/已灭南宋于1271”。
- **means**（3 项）

### means
- **means**: 行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/站赤/宝钞/税粮/科差
- **conditions**: fact.yuan.mongol-yuan；fact.yuan.administration
- **note**: 1271即具；蒙古/色目/汉人/南人（后）。

### means
- **means**: 色目/回回/畏兀儿/斡脱/财政/包税/达鲁花赤/商税/市舶/贸易
- **conditions**: fact.yuan.administration；fact.yuan.multi-religion
- **note**: 1271即具；条件性。

### means
- **means**: 藏传/伊斯兰/儒/道/也里可温/萨满/礼遇/寺产/免役/礼仪
- **conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **note**: 1271即具；兼容/冲突/条件性。

### timetable
- **order**: 1271忽必烈国号大元/大都；行省/达鲁花赤/站赤/宝钞；南宋仍在；1276临安/1279崖山/南宋灭/南人/江南（后）；四等人制（1310s后）；1280s海运/漕运（后）；1350s元末/红巾/1368明（后）
- **horizons**（3 项）

#### horizons
- **year**: 1271
- **note**: 国号大元/大都

#### horizons
- **year**: 1279
- **note**: 崖山/南宋灭（后）

#### horizons
- **year**: 1368
- **note**: 元末/明（后）
- **note**: 非自动/非“蒙古=落后/元=单纯外来/铁板/已灭南宋于1271”；蒙古/色目/汉人/南人（后）/南宋/宗王/教团改变。
- **supporters**（4 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.mongol（条件性）
- **name**: actor.yuan.mongol（条件性）

### actor.yuan.semuren（条件性）
- **name**: actor.yuan.semuren（条件性）

### actor.yuan.han（条件性）
- **name**: actor.yuan.han（条件性）
- **bearers**: actor.yuan.han（汉人/汉人世侯/汉官/儒生/站户/农民/工匠）；actor.yuan.south（南宋/南人，1271仍在/后为被征服者）；actor.yuan.semuren（色目/回回/斡脱/条件性）
- **organizations**（4 项）

### 大元皇权—黄金家族—怯薛—中书省/枢密院/御史台
- **name**: 大元皇权—黄金家族—怯薛—中书省/枢密院/御史台

### 行省—达鲁花赤—路府州县
- **name**: 行省—达鲁花赤—路府州县

### 站赤—宝钞—斡脱—色目
- **name**: 站赤—宝钞—斡脱—色目

### 蒙古千户/宗王/怯薛
- **name**: 蒙古千户/宗王/怯薛
- **patrons**（1 项）

### 忽必烈/大元皇帝/大汗/黄金家族
- **name**: 忽必烈/大元皇帝/大汗/黄金家族
- **beneficiaries**: 大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/教团（条件性）
- **burden_bearers**: actor.yuan.han（汉人/站户/农民/工匠）；actor.yuan.south（南宋/南人/江南，后）；actor.yuan.semuren（色目/斡脱/条件性）；站户/农民/工匠/女性/儿童
- **opponents**（3 项）

### 南宋/南人/江南（1271仍在/后）
- **name**: 南宋/南人/江南（1271仍在/后）

### 宗王/漠北/汗位（条件性）
- **name**: 宗王/漠北/汗位（条件性）

### 站户/农民/工匠/逃亡/抵抗（条件性）
- **name**: 站户/农民/工匠/逃亡/抵抗（条件性）
- **rivals**（2 项）

### actor.yuan.south（南宋）
- **name**: actor.yuan.south（南宋）

### 宗王/漠北（条件性）
- **name**: 宗王/漠北（条件性）

### relations_to_RGP
- **R**: relation.yuan.administration；relation.yuan.exchange；relation.yuan.south
- **G**: goal.yuan.order
- **P**: policy.yuan.administration；policy.yuan.post-currency

### conditions
- **appears_if**: fact.yuan.mongol-yuan；fact.yuan.administration
- **note**: 1271即具条件；南宋仍在/四等人（后）。
- **evidence_refs**: ev.program.yuan.mongol-yuan；ev.actor.yuan.court
- **status**: organized

### provenance
- **period**: 1271—1368（大元；本 pack 取 1271）
- **era_band**: B3
- **year_start**: 1271
- **year_end**: 1368
- **region**: OZ-01
- **notes**: 非“蒙古=落后/元=单纯外来/铁板/已灭南宋于1271”；南宋/四等人（后）/海运（后）/元末（后）为条件性；评价争议。

## programs
- **program_id**: program.yuan.multi-culture
- **emic_name**: 藏传/伊斯兰/儒/道 并存—教团/僧/喇嘛/回回/儒生/道士—多元礼遇
- **gloss**: 今语注：1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺；大元/礼部/宣政院（后）/教团/礼仪/寺产/免役；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **source_current_refs**: current.yuan.multi-culture
- **tradition_refs**: tradition.yuan.tibetan-islam；tradition.yuan.han-ru；tradition.yuan.mongol
- **concept_refs**: term.early.sacred-order；term.early.ancestor-rites；term.early.reciprocity
- **diagnosis**: 1271藏传/伊斯兰/儒/道/也里可温/萨满并存；大元/礼部/宣政院（后）/教团/僧/喇嘛/回回/儒生/道士/礼仪/寺产/免役；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **claims**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）/佛寺/寺产；伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪；儒/孔庙/书院/州县学/儒生/道 教团/道士/也里可温/萨满；大元/礼部/礼遇/免役/寺产/礼仪/兼容/冲突（条件性）
- **goals**（3 项）

### goals
- **claim**: 藏传/伊斯兰/儒/道/也里可温/萨满并存/礼遇
- **priority**: 首要
- **note**: 1271即具；大元/礼部/教团/礼仪。

### goals
- **claim**: 僧/喇嘛/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺/寺产/免役
- **priority**: 首要
- **note**: 教团/礼仪/教产；条件性。

### goals
- **claim**: 兼容/冲突/教派/条件性；非“单一教权/铁板”
- **priority**: 中
- **note**: 教派/僧/喇嘛/回回/儒生/道士/冲突/条件性；评价争议。
- **means**（3 项）

### means
- **means**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）/佛寺/寺产
- **conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **note**: 1271即具；后/条件性。

### means
- **means**: 伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪
- **conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **note**: 1271即具；色目/回回/条件性。

### means
- **means**: 儒/孔庙/书院/州县学/儒生/道 教团/道士/也里可温/萨满/礼仪
- **conditions**: fact.yuan.multi-religion；fact.yuan.administration
- **note**: 1271即具；汉人/儒生/道士/条件性。

### timetable
- **order**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；礼遇/寺产/免役/礼仪；宣政院（后）/八思巴（后）/藏传（后）/科举（后）；元末/红巾/明（后）重释；评价争议
- **horizons**（3 项）

#### horizons
- **year**: 1271
- **note**: 多元并存/礼遇

#### horizons
- **year**: 1280
- **note**: 宣政院/藏传（后）

#### horizons
- **year**: 1368
- **note**: 元末/明（后）
- **note**: 非自动/非“单一教权/神权/铁板/现代教团自由”；条件性/冲突/评价争议。
- **supporters**（4 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.semuren（条件性）
- **name**: actor.yuan.semuren（条件性）

### actor.yuan.han（儒生/道士/条件性）
- **name**: actor.yuan.han（儒生/道士/条件性）

### 藏传/伊斯兰/儒/道 教团（条件性）
- **name**: 藏传/伊斯兰/儒/道 教团（条件性）
- **bearers**: actor.yuan.han（汉人/儒生/道士/站户/农民/工匠）；actor.yuan.semuren（色目/回回/畏兀儿/条件性）；actor.yuan.mongol（蒙古/宗王/条件性）；僧/喇嘛/回回/儒生/道士/底层教团/女性/儿童
- **organizations**（4 项）

### 礼部/宣政院（后）/教团/僧司
- **name**: 礼部/宣政院（后）/教团/僧司

### 藏传/喇嘛/僧/萨迦（后）
- **name**: 藏传/喇嘛/僧/萨迦（后）

### 伊斯兰/回回/畏兀儿/清真寺/掌教
- **name**: 伊斯兰/回回/畏兀儿/清真寺/掌教

### 儒/孔庙/书院/儒生/道 教团/道士/也里可温/萨满
- **name**: 儒/孔庙/书院/儒生/道 教团/道士/也里可温/萨满
- **patrons**（1 项）

### 忽必烈/大元皇帝/黄金家族/礼部/宣政院（后）
- **name**: 忽必烈/大元皇帝/黄金家族/礼部/宣政院（后）
- **beneficiaries**: 大元/忽必烈/教团/僧/喇嘛/回回/儒生/道士/色目/汉人（条件性）
- **burden_bearers**: actor.yuan.han（汉人/儒生/站户/农民/工匠）；actor.yuan.semuren（色目/回回/条件性）；僧/喇嘛/回回/儒生/道士/底层教团/女性/儿童（条件性）
- **opponents**（2 项）

### 宗王/漠北/萨满/旧制（条件性）
- **name**: 宗王/漠北/萨满/旧制（条件性）

### 儒生/道士/回回/僧/喇嘛/教派冲突（条件性）
- **name**: 儒生/道士/回回/僧/喇嘛/教派冲突（条件性）
- **rivals**（2 项）

### 宗王/漠北/萨满（条件性）
- **name**: 宗王/漠北/萨满（条件性）

### 教派/僧/喇嘛/回回/儒生/道士（条件性）
- **name**: 教派/僧/喇嘛/回回/儒生/道士（条件性）

### relations_to_RGP
- **R**: relation.yuan.exchange；relation.yuan.administration
- **G**: goal.yuan.order
- **P**: policy.yuan.post-currency

### conditions
- **appears_if**: fact.yuan.multi-religion；fact.yuan.administration
- **note**: 1271即具条件；教派冲突/后。
- **evidence_refs**: ev.program.yuan.multi-culture；ev.inst.yuan.religions
- **status**: organized

### provenance
- **period**: 1271—1368（大元；本 pack 取 1271）
- **era_band**: B3
- **year_start**: 1271
- **year_end**: 1368
- **region**: OZ-01
- **notes**: 非“单一教权/神权/铁板/现代教团自由/神秘东方”；教派/僧/喇嘛/回回/儒生/道士/也里可温/萨满/冲突/条件性；评价争议。

## programs
- **program_id**: program.yuan.south
- **emic_name**: 征服南宋—崖山—南人/江南（后：1276—1279）
- **gloss**: 今语注：1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；文天祥/陆秀夫/张世杰/宋遗民；四等人制（1310s后）；大元/行省/赋役/签军；1271南宋仍在/未被征服；非“已统一/南人已定”。
- **source_current_refs**: current.yuan.mongol-yuan
- **tradition_refs**: tradition.yuan.mongol；tradition.yuan.han-ru
- **concept_refs**: term.early.sacred-order；term.early.customary-law
- **diagnosis**: 1271南宋仍在/临安/未被征服；1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；文天祥/陆秀夫/张世杰/宋遗民/抵抗/合作；四等人制（1310s后）；评价争议；不是“已统一/南人已定/无抵抗”。
- **claims**: 大元/忽必烈/黄金家族/蒙古军/汉军/汉人世侯；南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰/宋遗民；南人/江南/被征服/赋役/签军/四等人制（1310s后）；江南士绅/农民/商人/工匠/抵抗/合作/条件性
- **goals**（3 项）

### goals
- **claim**: 征服南宋/临安/崖山（后）/南人/江南（后）
- **priority**: 首要
- **note**: 1276临安/1279崖山；后/条件性；1271未发生。

### goals
- **claim**: 南人/江南/被治理/赋役/签军/四等人制（1310s后）
- **priority**: 首要
- **note**: 后/条件性；江南士绅/农民/商人/工匠承担。

### goals
- **claim**: 文天祥/陆秀夫/张世杰/宋遗民/抵抗/合作（条件性）
- **priority**: 中
- **note**: 条件性/后；评价争议。
- **means**（2 项）

### means
- **means**: 蒙古军/汉军/汉人世侯/行省/战争/招抚（后）
- **conditions**: fact.yuan.south-conquered
- **note**: fact.yuan.south-conquered=false at 1271；1276后条件性。

### means
- **means**: 南人/江南/被征服/赋役/签军/四等人制（1310s后）
- **conditions**: fact.yuan.south-conquered
- **note**: 后/条件性；江南士绅/农民/商人/工匠承担。

### timetable
- **order**: 1271南宋仍在/临安/未被征服；1276临安/1279崖山/南宋灭/南人/江南（后）；1310s四等人制（后）/元末/明（后）
- **horizons**（3 项）

#### horizons
- **year**: 1276
- **note**: 临安（后）

#### horizons
- **year**: 1279
- **note**: 崖山/南宋灭（后）

#### horizons
- **year**: 1315
- **note**: 四等人制（后）
- **note**: 非自动/非“1271已征服/已统一/无抵抗”；条件性/评价争议。
- **supporters**（3 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.mongol（蒙古军/条件性）
- **name**: actor.yuan.mongol（蒙古军/条件性）

### actor.yuan.han（汉军/汉人世侯/条件性）
- **name**: actor.yuan.han（汉军/汉人世侯/条件性）
- **bearers**: actor.yuan.south（南宋/文天祥/陆秀夫/张世杰/南人/江南）；actor.yuan.han（汉军/汉人世侯/条件性）
- **organizations**（3 项）

### 大元/忽必烈/行省/蒙古军/汉军
- **name**: 大元/忽必烈/行省/蒙古军/汉军

### 南宋/临安/崖山（后）
- **name**: 南宋/临安/崖山（后）

### 南人/江南/士绅/农民/商人/工匠
- **name**: 南人/江南/士绅/农民/商人/工匠
- **patrons**（1 项）

### 忽必烈/大元皇帝/黄金家族/蒙古军/汉人世侯（条件性）
- **name**: 忽必烈/大元皇帝/黄金家族/蒙古军/汉人世侯（条件性）
- **beneficiaries**: 大元/忽必烈/黄金家族/蒙古军/汉人世侯/色目（条件性）
- **burden_bearers**: actor.yuan.south（南宋/南人/江南）；actor.yuan.han（汉军/汉人世侯/条件性）；江南士绅/农民/工匠/商人/盐户/船户
- **opponents**（2 项）

### actor.yuan.south（南宋/文天祥/陆秀夫/张世杰/崖山）
- **name**: actor.yuan.south（南宋/文天祥/陆秀夫/张世杰/崖山）

### 江南士绅/农民/商人/抵抗/条件性
- **name**: 江南士绅/农民/商人/抵抗/条件性
- **rivals**（1 项）

### 南宋/江南（1271仍在）
- **name**: 南宋/江南（1271仍在）

### relations_to_RGP
- **R**: relation.yuan.south；relation.yuan.administration
- **G**: goal.yuan.order
- **P**: policy.yuan.south-conquest

### conditions
- **appears_if**: fact.yuan.south-conquered
- **note**: fact.yuan.south-conquered=false at 1271；1276临安/1279崖山后条件性。
- **evidence_refs**: ev.program.yuan.south；ev.yuan.1279
- **status**: emergent

### provenance
- **period**: 1276—1279（后/条件性）
- **era_band**: B3
- **year_start**: 1276
- **year_end**: 1279
- **region**: OZ-01
- **notes**: 1271不生成（fact false）；条件性/后；不写“已统一/南人已定/无抵抗/四等人制已在1271”。
- **goalClusters**（1 项）

## goal.yuan.order
- **id**: goal.yuan.order
- **seat_ref**: seat.east-asia-core.yuan
- **statement**: 1271年以忽必烈/大元/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱与蒙古/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）组织大元；实际有站户/农民/工匠/女性/儿童/南人（后）/被征服者承担；南宋仍在（1279崖山后）；四等人制（1310s后）/海运（1280s后）/元末（1350s后）为后条件；不写“蒙古=落后/元=单纯外来/已统一/铁板”。

### genealogy
- **program_refs**: program.yuan.mongol-yuan；program.yuan.multi-culture；program.yuan.south
- **current_refs**: current.yuan.mongol-yuan；current.yuan.multi-culture
- **tradition_refs**: tradition.yuan.mongol；tradition.yuan.han-ru；tradition.yuan.tibetan-islam
- **coalition_interests**: 忽必烈/黄金家族/怯薛/中书省/枢密院/御史台：大汗/大元/正统/行省/达鲁花赤/税粮/科差/宝钞/征服南宋（后）；蒙古宗王/千户/怯薛/蒙古军/牧户/军户：分封/权位/马匹/驿传/蒙古旧制/汗位（条件性）；色目/回回/畏兀儿/斡脱/达鲁花赤/财政/商人：财政/包税/宝钞/站赤/商路/贸易/西域/中亚/南海/藏地；汉人/汉人世侯/汉官/儒生/道士/站户/农民/工匠：汉地秩序/州县/书院/科举（后）/轻徭薄赋（条件性）/礼遇；南宋/临安/崖山（后）/南人/江南：存续/抵抗/被征服/赋役（后）；藏传/伊斯兰/儒/道 教团：礼遇/寺产/免役/礼仪/教团/条件性
- **dependencies**: 忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生；税粮/科差/站役/徭役/签军/宝钞/斡脱/商税/市舶；藏传/伊斯兰/儒/道/也里可温/萨满/教团/礼仪；南宋（1271仍在）/崖山（后）/南人（后）/四等人制（1310s后）
- **external_pressures**: 南宋/江南/抵抗/崖山（后）/条件性；宗王/漠北/汗位/分封/蒙古旧制/条件性；宝钞/财政/包税/斡脱/站户/农民/工匠/逃亡/条件性；教派/僧/喇嘛/回回/儒生/道士/冲突/条件性；元末/红巾/明（后）
- **path_dependencies**: 1271忽必烈国号大元/大都；行省/达鲁花赤/站赤/宝钞；南宋仍在；1276临安/1279崖山/南宋灭/南人/江南（后）；四等人制（1310s后）/条件性；1280s海运/漕运（后）；1350s元末/红巾/1368明（后）
- **supporters**（5 项）

### actor.yuan.court
- **name**: actor.yuan.court

### actor.yuan.mongol（条件性）
- **name**: actor.yuan.mongol（条件性）

### actor.yuan.semuren（条件性）
- **name**: actor.yuan.semuren（条件性）

### actor.yuan.han（条件性）
- **name**: actor.yuan.han（条件性）

### 藏传/伊斯兰/儒/道 教团（条件性）
- **name**: 藏传/伊斯兰/儒/道 教团（条件性）
- **payers**（4 项）

### actor.yuan.han（汉人/站户/农民/工匠/商人）
- **name**: actor.yuan.han（汉人/站户/农民/工匠/商人）

### actor.yuan.south（南宋/南人/江南，后）
- **name**: actor.yuan.south（南宋/南人/江南，后）

### actor.yuan.semuren（色目/斡脱/条件性）
- **name**: actor.yuan.semuren（色目/斡脱/条件性）

### 站户/农民/工匠/女性/儿童/老人/底层教团
- **name**: 站户/农民/工匠/女性/儿童/老人/底层教团
- **opponents**（3 项）

### actor.yuan.south（南宋/南人/江南，1271仍在/后为被征服者）
- **name**: actor.yuan.south（南宋/南人/江南，1271仍在/后为被征服者）

### 宗王/漠北/汗位（条件性）
- **name**: 宗王/漠北/汗位（条件性）

### 站户/农民/工匠/逃亡/抵抗（条件性）
- **name**: 站户/农民/工匠/逃亡/抵抗（条件性）
- **promise**: 1271年以忽必烈/大元/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱与蒙古/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）组织大元；实际有站户/农民/工匠/女性/儿童/南人（后）/被征服者承担；不写“蒙古=落后/元=单纯外来/已统一/铁板”。
- **criteria**（4 项）

### criteria
- **criterion**: 大元/忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤是否维持
- **test**: fact.yuan.mongol-yuan；fact.yuan.administration

### criteria
- **criterion**: 藏传/伊斯兰/儒/道 并存/礼遇/寺产/免役/礼仪是否维持
- **test**: fact.yuan.multi-religion；fact.yuan.administration

### criteria
- **criterion**: 南宋/崖山/南人/江南（1279后）是否被征服/被治理
- **test**: fact.yuan.south-conquered

### criteria
- **criterion**: 四等人制/海运/元末（后/条件性）
- **test**: fact.yuan.four-class；fact.yuan.sea-transport；fact.yuan.late-yuan
- **horizon**: 1271—1368（大元）；1279崖山/南人（后）；1310s四等人制（后）；1280s海运/漕运（后）；1350s元末/1368明（后）；条件性/争议
- **tensions**: 忽必烈/大元朝廷/汉法派 vs 蒙古宗王/漠北/汗位/蒙古旧制（条件性）；蒙古/色目/斡脱 vs 汉人/汉人世侯/汉官/儒生/站户/农民/工匠（税粮/科差/站役/签军/宝钞/包税）；大元 vs 南宋/南人/江南（1271仍在/1279后为被征服者）；藏传/伊斯兰/儒/道 并存 vs 教派/僧/喇嘛/回回/儒生/道士/冲突（条件性）；税粮/科差/站役/宝钞/财政 vs 站户/农民/工匠/逃亡/抵抗/元末（后）
- **test_state**: untested
- **reinterpretation_options**: “忽必烈/大元/黄金家族/怯薛/行省/达鲁花赤/站赤/宝钞”可被多语/后世/研究重释（征服王朝/中国王朝/蒙古王朝/大元/多元拼合）；“蒙古/色目/回回/畏兀儿/斡脱/汉人/南人（后）”可被后世/研究/多语史料重释；反对“单一民族/铁板/落后”；“藏传/伊斯兰/儒/道/也里可温/萨满/教团/礼遇/寺产/免役”可被多语/后世/研究重释；反对“单一教权/神权/现代教团自由”；“南宋/崖山/南人/江南/四等人制（1310s后）”可被多视角/研究重释；反对“已统一于1271/南人已定”

### deviation_cost
- **coalition**: 忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/教团/南宋（仍在）离心/抵抗/逃亡/战争/条件性
- **current**: 大元/行省/达鲁花赤/站赤/宝钞/税粮/科差/蒙古/色目/汉人/南人（后）/藏传/伊斯兰/儒/道 正当性/财政/秩序受损；条件性
- **note**: 失信/偏离会削弱大元/行省/色目/汉人协作；不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.yuan.order
- **id**: ev.goal.yuan.order
- **statement**: 1271忽必烈国号大元/大都；行省/达鲁花赤/站赤/宝钞/税粮/科差/斡脱；蒙古/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）；1279崖山/南人（后）/1310s四等人制（后）/1280s海运（后）/1350s元末（后）；《元史》/《元典章》/《通制条格》；Rossabi/Franke & Twitchett/Dardess/Endicott-West。
- **evidence_status**: attested
- **source_refs**: 《元史》；《元典章》；《通制条格》；Rossabi 1988；Franke & Twitchett (eds.) 1994；Dardess 1973；Endicott-West 1989
- **notes**: W5 单 claim 顶层；criteria 含结构化 test；1271入场 target 为大元/行省/达鲁花赤/站赤/宝钞/蒙古/色目/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）；不写“蒙古=落后/元=单纯外来/已灭南宋/已统一/铁板”。
- **policyTemplates**（3 项）

## policy.yuan.administration
- **id**: policy.yuan.administration
- **domain**: tax_corvee
- **name**: 行省—达鲁花赤—路府州县—站赤/税粮/科差（大元地方与财政）
- **proposed_by**: actor.yuan.court
- **forum_requirements**: venue.yuan.court
- **executors**: actor.yuan.semuren；actor.yuan.han；actor.yuan.court
- **clauses**: 中书省—行省—达鲁花赤—路府州县—站赤—宝钞/税粮/科差；1271即具；蒙古/色目/回回/畏兀儿/汉人/汉人世侯/汉官/儒生/站户/农民/工匠；南宋仍在（后征服）。；汉人/色目/站户/农民/工匠/商人承担税粮/科差/站役/徭役/签军/宝钞/包税；大元/行省/达鲁花赤/斡脱得利/条件性；不是“现代国家/现代官僚/没有张力”。

### payments
- **who_pays**: actor.yuan.han（汉人/站户/农民/工匠/商人/条件性）；actor.yuan.south（南宋/南人/江南，1271仍在/后为被征服者）；actor.yuan.semuren（色目/斡脱/条件性）；站户/农民/工匠/女性/儿童/老人
- **who_benefits**: actor.yuan.court；actor.yuan.mongol（宗王/怯薛/条件性）；actor.yuan.semuren（斡脱/财政/条件性）；大元/行省/达鲁花赤/汉人世侯/汉官/儒生（条件性）
- **unaccounted**: 站户/农民/工匠/女性/儿童/老人；南人/江南（后）/被征服者/底层教团
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 1271行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差已具；入口可行（delayYears=0）。
- **distortion_directions**: 南宋仍在/崖山（后）/征服/战争/条件性；宗王/漠北/汗位/分权/蒙古旧制/条件性；宝钞/财政/包税/斡脱/站役/签军/站户/农民/逃亡/条件性；教派/僧/喇嘛/回回/儒生/道士/冲突/条件性
- **conditions**: fact.yuan.mongol-yuan；fact.yuan.administration
- **if_no_action**: 不行省/不置达鲁花赤/不修路府州县/不整站赤/不发宝钞/不征科差：大元/忽必烈/黄金家族/宗王/怯薛/色目/汉人世侯/汉官/儒生/站户/农民/工匠/南人（后）秩序/财政/军费/驿传/贸易更弱；南宋（1271仍在）/宗王/逃亡/条件性；不是“蒙古=落后/元=单纯外来”。
- **reversibility**: 可逆性中等：行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差可调整；南宋/南人（后）/四等人制（1310s后）/海运（1280s后）/元末（后）改变。
- **variants**: 1271大元/忽必烈/行省/达鲁花赤/站赤/宝钞（入口）；1279崖山后江南行省/南人/四等人制（1310s后/后）；1280s海运/漕运（后）；1350s元末/1368明（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1271大元行省/达鲁花赤/站赤/宝钞/税粮/科差
- **outcome**: 忽必烈/大元/行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/蒙古/色目/回回/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）；评价争议。
- **outcome_class**: A（条件具备）
- **sources**: 《元史》/《元典章》；Rossabi 1988；Endicott-West 1989

### cross_context_examples
- **context**: 1279崖山后江南/南人/四等人制（1310s后）
- **outcome**: 大元/行省/南人/江南/被征服/赋役/科举（后）/文化/遗民；条件性；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.policy.yuan.administration

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 1271；1279
- **facts**: fact.yuan.mongol-yuan；fact.yuan.administration
- **note**: 1271—1279大元/行省/站赤/宝钞；入口 1271 即可行。
- **sources**（1 项）

### 《元史·百官志/食货志》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Dardess 1973; Farmer 1994
- **label**: 《元史·百官志/食货志》/《元典章》/《通制条格》；Rossabi 1988; Endicott-West 1989; Dardess 1973; Farmer 1994
- **note**: 行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/汉人世侯/儒生/农民；官修/研究视角；评价争议。

### execution
- **executor**: actor.yuan.semuren
- **requires**: fact.yuan.mongol-yuan；fact.yuan.administration
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 3000
- **unit**: 石（税粮/科差，试点估算）
- **note**: 行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/汉人世侯/汉官/儒生/站户/农民/工匠；试点估算，待校准。

#### distortion
- **if**: fact.yuan.south-conquered
- **direction**: 南宋/崖山（后）/南人/江南/征服/战争/赋役/签军/条件性
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 南宋/崖山（后）/战争/征服/赋役/签军；税粮/科差/站役/宝钞/包税；站户/农民/工匠/南人（后）/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.yuan.south-conquered=false at 1271；1279后条件性）；征服/南人/赋役规模有争议；不写具体数值。
- **text_concise**: 南宋/崖山（后）/南人/江南/征服/战争使行省/达鲁花赤/税粮/科差/站役/宝钞走样；站户/农民/工匠/南人（后）/女性/儿童承担。
- **text_explicit**: 1279崖山/南宋灭（后）/南人/江南/被征服/战争/赋役/签军使行省/达鲁花赤/路府州县/税粮/科差/站役/宝钞走样；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤；税粮/科差/站役/签军/宝钞/驿传/商税/市舶
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官/儒生
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 税粮/科差/站役/徭役/签军/宝钞/包税；行省/达鲁花赤/路府州县/汉人世侯/汉官/蒙古/色目/汉人/南人（后）张力；站户/农民/工匠/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/行省/达鲁花赤/站赤/宝钞/税粮/科差；税粮/宝钞/站户/军额/人口无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 1271忽必烈国号大元/大都；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/汉人世侯/汉官/儒生/站户/农民/工匠/蒙古/色目/汉人/南人（后）；南宋仍在；评价争议。
- **text_explicit**: 1271忽必烈国号大元/大汗/大都/上都；中书省/枢密院/御史台/怯薛；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/商人/南人（后）并在；藏传/伊斯兰/儒/道/也里可温/萨满并存；南宋仍在（1279崖山后）；大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担税粮/科差/站役/徭役/签军/宝钞/包税；评价争议；不是“蒙古=落后/元=单纯外来/单一民族/已统一/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/教团得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传/商税/市舶/斡脱
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### consequenceOnExecute
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官/儒生
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 税粮/科差/站役/徭役/签军/宝钞/包税；行省/达鲁花赤/赎职/包税/斡脱/站户/农民负担；站户/农民/工匠/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/行省/达鲁花赤/站赤/宝钞/税粮/科差；税粮/宝钞/站户/军额/人口无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 采纳大元行省/达鲁花赤/站赤/宝钞/税粮/科差：1271即行；站户/农民/工匠/南人（后）承担；条件性/评价争议。
- **text_explicit**: 大元采纳行省—达鲁花赤—路府州县—站赤—宝钞/税粮/科差：1271即行；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/南人（后）并在；藏传/伊斯兰/儒/道/也里可温/萨满并存；南宋仍在；大元/行省/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/教团得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传/商税/市舶/斡脱
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### delinquency
- **defaultAfterYears**: 5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 拖欠→站户/农民/工匠逃亡/抗税/拒役/包税/斡脱纠纷；行省/达鲁花赤/路府州县/汉人世侯/汉官/儒生/公信受损；南人（后）/江南/被征服者/底层教团/女性/儿童

###### magnitude
- **basis**: 拖欠/执行不力→逃亡/抗税/拒役/包税纠纷/斡脱亏损/宝钞/财政/条件性，无固定数值；规模/影响有争议。
- **text_concise**: 行省/达鲁花赤/税粮/科差/站役/宝钞拖欠→站户/农民/工匠逃亡/抗税/拒役/包税纠纷；南人（后）/条件性。
- **text_explicit**: 行省/达鲁花赤/路府州县/站赤/税粮/科差/宝钞拖欠或执行不力→站户/农民/工匠/商人逃亡/抗税/拒役/签军/包税/斡脱纠纷；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/公信/财政/秩序受损；条件性；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官受损/条件性；站户/农民/工匠/南人（后）/女性/儿童承担/流亡

###### accounting
- **counted**: 大元/行省/达鲁花赤/路府州县/税粮/科差/站役/宝钞/驿传
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

## policy.yuan.post-currency
- **id**: policy.yuan.post-currency
- **domain**: money_credit
- **name**: 站赤—宝钞—斡脱—商税/市舶（大元驿传、纸钞与贸易）
- **proposed_by**: actor.yuan.court
- **forum_requirements**: venue.yuan.court
- **executors**: actor.yuan.semuren；actor.yuan.court
- **clauses**: 站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/贸易；1271即具；大元/行省/色目/回回/畏兀儿/斡脱/汉人/南人（后）/商人；不是“现代纸币/现代银行/现代物流”。；站户/农民/工匠/商人/船户/南人（后）承担站役/商税/宝钞/斡脱/借贷；大元/行省/色目/斡脱得利/条件性；宝钞/贬值/条件性（后）。

### payments
- **who_pays**: 站户/农民/工匠/商人/船户；汉人/南人（后）/色目（条件性）；actor.yuan.han；actor.yuan.south（后）
- **who_benefits**: actor.yuan.court；actor.yuan.semuren；色目/回回/畏兀儿/斡脱/商人（条件性）
- **unaccounted**: 站户/农民/工匠/船户/挑夫/女性/儿童；南人（后）/江南/被征服者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 1271站赤/宝钞/斡脱/色目/回回/商路已具；入口可行（delayYears=0）。
- **distortion_directions**: 南宋仍在/崖山（后）/征服/战争/条件性；宝钞/贬值/通胀/财政/包税/斡脱/亏损/条件性（后）；站赤/站户/驿马/站役/商税/市舶/贸易/西域/中亚/南海/藏地；元末/红巾/明（后）
- **conditions**: fact.yuan.administration；fact.yuan.multi-religion
- **if_no_action**: 不修站赤/不行宝钞/不置斡脱/不征商税/不设市舶：大元/忽必烈/色目/回回/斡脱/汉人/南人（后）/西域/中亚/南海/藏地 驿传/财政/贸易/商路更弱；宗王/色目/商人/条件性；不是“蒙古=只掠夺/无经济”。
- **reversibility**: 可逆性中等：站赤/宝钞/斡脱/商税/市舶可调整；宝钞/贬值/通胀/包税/斡脱/条件性（后）；海运（1280s后）/元末（后）改变。
- **variants**: 1271大元/站赤/宝钞/斡脱/色目/回回/贸易（入口）；1279崖山后南海/市舶/南人（后）；1280s海运/漕运（后）；1350s元末（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 1271大元站赤/宝钞/斡脱/色目/回回/贸易
- **outcome**: 站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/西域/中亚/南海/藏地；评价争议。
- **outcome_class**: A（条件具备）
- **sources**: 《元史·食货志》/《元典章》；Schurmann 1956；Rossabi 1988

### cross_context_examples
- **context**: 1280s后海运/漕运（后）
- **outcome**: 海运/漕运/船户/江南粮/大都；船户/江南/农民承担；条件性；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《元史·食货志》；Farmer 1994
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.policy.yuan.post-currency

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 1271；1279
- **facts**: fact.yuan.administration；fact.yuan.multi-religion
- **note**: 1271—1279大元站赤/宝钞/斡脱；入口 1271 即可行；已在行（clause.yuan.post-currency）。
- **sources**（1 项）

### 《元史·兵志/食货志》/《元典章》/《通制条格》；Schurmann 1956; Rossabi 1988; Endicott-West 1989; Jackson 2017
- **label**: 《元史·兵志/食货志》/《元典章》/《通制条格》；Schurmann 1956; Rossabi 1988; Endicott-West 1989; Jackson 2017
- **note**: 站赤/宝钞/斡脱/色目/回回/商税/市舶/贸易/西域/中亚/南海/藏地；官修/研究视角；评价争议。

### execution
- **executor**: actor.yuan.semuren
- **requires**: fact.yuan.administration；fact.yuan.multi-religion
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paper_money
- **op**: add
- **value**: 500
- **unit**: 锭（宝钞/纸币，试点估算）
- **note**: 站赤/宝钞/斡脱/色目/回回/商税/市舶/贸易；试点估算，待校准。

#### distortion
- **if**: fact.yuan.south-conquered
- **direction**: 南宋/崖山（后）/南人/江南/征服/战争/宝钞/商税/市舶/条件性
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 南宋/崖山（后）/战争/征服/商税/市舶；宝钞/斡脱/借贷/包税/站役；站户/农民/工匠/商人/船户/南人（后）

###### magnitude
- **basis**: 条件性失真（fact.yuan.south-conquered=false at 1271；1279后条件性）；宝钞/商税/市舶规模有争议；不写具体数值。
- **text_concise**: 南宋/崖山（后）/南人/江南/战争使站赤/宝钞/斡脱/商税/市舶走样；站户/农民/工匠/商人/南人（后）承担。
- **text_explicit**: 1279崖山/南宋灭（后）/南人/江南/被征服/战争使站赤/宝钞/斡脱/商税/市舶/贸易走样；大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担；评价争议；不是“蒙古=落后/元=单纯外来/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 站役/驿马/商税/宝钞/斡脱/借贷/包税；宝钞/贬值/财政/包税纠纷/条件性（后）；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/站赤/宝钞/斡脱/商税/市舶；宝钞/商税/站户/驿马/贸易无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 1271大元站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/西域/中亚/南海/藏地；站户/农民/工匠/商人/南人（后）承担；评价争议。
- **text_explicit**: 1271大元站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/贸易；色目/回回/畏兀儿/斡脱/达鲁花赤/汉人/南人（后）/西域/中亚/南海/藏地；站户/农民/工匠/商人/船户承担站役/商税/宝钞/斡脱；大元/忽必烈/黄金家族/色目/斡脱得利/条件性；宝钞/贬值/条件性（后）；评价争议；不是“现代纸币/现代银行/现代物流/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### consequenceOnExecute
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 站役/驿马/商税/宝钞/斡脱/借贷/包税；宝钞/贬值/财政/包税纠纷/条件性（后）；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/站赤/宝钞/斡脱/商税/市舶；宝钞/商税/站户/驿马/贸易无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 采纳大元站赤/宝钞/斡脱/商税/市舶：1271即行；站户/农民/工匠/商人/南人（后）承担；条件性/评价争议。
- **text_explicit**: 大元采纳站赤—宝钞—斡脱—商税/市舶：1271即行；站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/汉人/南人（后）/西域/中亚/南海/藏地；宝钞/贬值/条件性（后）；大元/忽必烈/黄金家族/色目/斡脱得利/条件性；站户/农民/工匠/商人/船户承担；不是“现代纸币/现代银行/现代物流/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### delinquency
- **defaultAfterYears**: 5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 拖欠/亏损→宝钞/贬值/站户逃亡/商税/市舶/斡脱/借贷纠纷；站赤/驿传/财政/公信/贸易受损；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

###### magnitude
- **basis**: 拖欠/执行不力→宝钞/贬值/站户逃亡/商税/市舶/斡脱纠纷/条件性，无固定数值；规模/影响有争议。
- **text_concise**: 站赤/宝钞/斡脱/商税/市舶拖欠→宝钞/贬值/站户逃亡/商税/市舶/斡脱纠纷；南人（后）/条件性。
- **text_explicit**: 站赤/宝钞/斡脱/商税/市舶拖欠或执行不力→宝钞/贬值/通胀/站户/农民/工匠/商人/船户逃亡/抗税/包税/斡脱纠纷/贸易受损；大元/忽必烈/黄金家族/色目/回回/斡脱/行省/公信/财政/秩序受损；条件性；评价争议；不是“蒙古=落后/元=单纯外来/只掠夺/铁板”。
- **distribution**: 大元/色目/回回/斡脱/行省受损/条件性；站户/农民/工匠/商人/船户/南人（后）/女性/儿童承担/流亡

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

## policy.yuan.south-conquest
- **id**: policy.yuan.south-conquest
- **domain**: military
- **name**: 征服南宋—崖山—南人/江南（后：1276—1279，条件性模板）
- **proposed_by**: actor.yuan.court
- **forum_requirements**: venue.yuan.court
- **executors**: actor.yuan.mongol；actor.yuan.han；actor.yuan.court
- **clauses**: 1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；蒙古军/汉军/汉人世侯/行省/招抚/战争；1271南宋仍在/未被征服；条件性/后。；南人/江南/士绅/农民/商人/工匠承担赋役/签军/四等人制（1310s后）；大元/忽必烈/黄金家族/蒙古军/汉人世侯得利/条件性；非“已统一于1271/无代价/无抵抗”。

### payments
- **who_pays**: 江南士绅/农民/商人/工匠/盐户/船户；actor.yuan.south（南宋/南人/江南）；actor.yuan.han（汉军/汉人世侯/条件性）
- **who_benefits**: actor.yuan.court；actor.yuan.mongol；汉人世侯/色目（条件性）
- **unaccounted**: 江南士绅/农民/工匠/盐户/船户/女性/儿童；宋遗民/被征服者/条件性
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 1276临安/1279崖山后（后/条件性）；入口1271不可行（fact.yuan.south-conquered=false；years[1276,1279]）。
- **distortion_directions**: 1271南宋仍在/临安/崖山（后）/条件性；南人/江南/士绅/农民/商人/抵抗/合作/条件性；四等人制（1310s后）/科举/任官/条件性；元末/红巾/明（后）
- **conditions**: fact.yuan.south-conquered
- **if_no_action**: 不征服南宋/不设江南行省/不置南人：南宋/临安/崖山（后）/南人/江南/被治理（后）/赋役/签军不立；大元/忽必烈/黄金家族/蒙古军/汉人世侯/色目/江南财富/市舶/贸易更弱；条件性/后；不是“已统一于1271”。
- **reversibility**: 可逆性中等：征服/行省/南人/赋役/四等人制（1310s后）可调整；江南/南人/士绅/抵抗/合作/遗民/条件性；元末/明（后）改变。
- **variants**: 1276临安（后）；1279崖山/南宋灭/南人（后）；1310s四等人制/科举/任官（后）；元末/明（后）
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 1276临安/1279崖山/南人/江南（后）
- **outcome**: 大元/忽必烈/行省/蒙古军/汉军/南人/江南/被征服/赋役/四等人制（1310s后）；江南士绅/农民/商人/抵抗/合作；条件性；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994；Rossabi 1988
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.policy.yuan.south-conquest

### applies_if
- **regions**: OZ-01
- **era_bands**: B3
- **years**: 1276；1279
- **facts**: fact.yuan.south-conquered
- **note**: 1276—1279南宋/崖山（后/条件性）；入口1271不可行。
- **sources**（1 项）

### 《宋史》/《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988
- **label**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988
- **note**: 南宋/临安/崖山/南人/江南/被征服/四等人制（后）；元修/后世/研究视角；评价争议。

### execution
- **executor**: actor.yuan.mongol
- **requires**: fact.yuan.south-conquered
- **delayYears**: 0
- **durationYears**: 4
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 1200
- **unit**: 石（税粮/科差，试点估算）
- **note**: 南宋/临安/崖山/南人/江南/被征服/赋役/签军（后）；试点估算，待校准。

#### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 蒙古军/汉军/汉人世侯/行省/万户
- **who_bears**: actor.yuan.south；actor.yuan.han
- **harms**: 南宋/临安/崖山（后）/战争/征服/赋役/签军；南人/江南/被征服/四等人制（1310s后）；江南士绅/农民/工匠/商人/盐户/船户/女性/儿童

##### magnitude
- **basis**: 1276—1279征服南宋/临安/崖山；战争/赋役/南人/四等人制规模有争议；不写具体数值；条件性/后。
- **text_concise**: 1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；蒙古军/汉军/汉人世侯/行省；江南士绅/农民/工匠/商人承担；评价争议。
- **text_explicit**: 1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；大元/忽必烈/黄金家族/蒙古军/汉军/汉人世侯/行省；文天祥/陆秀夫/张世杰/宋遗民/抵抗/合作；南人/江南/士绅/农民/工匠/商人/盐户/船户承担赋役/签军/四等人制（1310s后）；评价争议；不是“已统一于1271/无代价/无抵抗/南人已定”。
- **distribution**: 大元/忽必烈/黄金家族/蒙古军/汉人世侯/色目得利/条件性；南宋/南人/江南士绅/农民/工匠/商人/盐户/船户承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/蒙古军/汉军；税粮/科差/盐/米/丝/瓷/市舶/签军
- **uncounted**: 江南士绅/农民/工匠/商人/盐户/船户/女性/儿童；宋遗民/被征服者/南人（后）/条件性

#### consequenceOnExecute
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 蒙古军/汉军/汉人世侯/行省/万户
- **who_bears**: actor.yuan.south；actor.yuan.han
- **harms**: 南宋/临安/崖山（后）/战争/征服/赋役/签军；南人/江南/被征服/四等人制（1310s后）；江南士绅/农民/工匠/商人/盐户/船户/女性/儿童

##### magnitude
- **basis**: 1276—1279征服南宋/临安/崖山；战争/赋役/南人/四等人制规模有争议；不写具体数值；条件性/后。
- **text_concise**: 采纳征服南宋：1276临安/1279崖山/南人/江南（后）；江南士绅/农民/工匠/商人承担；评价争议。
- **text_explicit**: 大元采纳征服南宋：1276临安/1279崖山/南宋灭/南人/江南/被征服（后）；大元/忽必烈/黄金家族/蒙古军/汉军/汉人世侯/行省；文天祥/陆秀夫/张世杰/宋遗民/抵抗/合作；南人/江南/士绅/农民/工匠/商人/盐户/船户承担赋役/签军/四等人制（1310s后）；评价争议；不是“已统一于1271/无代价/无抵抗/南人已定”。
- **distribution**: 大元/忽必烈/黄金家族/蒙古军/汉人世侯/色目得利/条件性；南宋/南人/江南士绅/农民/工匠/商人/盐户/船户承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/蒙古军/汉军；税粮/科差/盐/米/丝/瓷/市舶/签军
- **uncounted**: 江南士绅/农民/工匠/商人/盐户/船户/女性/儿童；宋遗民/被征服者/南人（后）/条件性

#### delinquency
- **defaultAfterYears**: 5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 蒙古军/汉军/汉人世侯/行省/万户
- **who_bears**: actor.yuan.south；actor.yuan.han
- **harms**: 战争/征服受阻/南宋/临安/崖山/抵抗/南人/江南/条件性；大元/忽必烈/黄金家族/蒙古军/汉人世侯/公信/财政/军费受损；江南士绅/农民/工匠/商人/盐户/船户/女性/儿童

###### magnitude
- **basis**: 战争/征服受阻→抵抗/合作/条件性；无固定数值；不写“必然征服/已统一于1271”。
- **text_concise**: 征服南宋受阻→南宋/临安/崖山/抵抗/南人/江南/条件性；江南士绅/农民/工匠/商人承担；评价争议。
- **text_explicit**: 征服南宋受阻或执行不力→南宋/临安/崖山（后）/文天祥/陆秀夫/张世杰/宋遗民/抵抗/合作/南人/江南/条件性；大元/忽必烈/黄金家族/蒙古军/汉军/汉人世侯/公信/财政/军费/秩序受损；江南士绅/农民/工匠/商人/盐户/船户承担；评价争议；不是“必然征服/已统一于1271/无抵抗/南人已定”。
- **distribution**: 大元/蒙古军/汉人世侯受损/条件性；南宋/南人/江南士绅/农民/工匠/商人承担

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/蒙古军/汉军；税粮/科差/盐/米/丝/瓷/市舶/签军
- **uncounted**: 江南士绅/农民/工匠/商人/盐户/船户/女性/儿童；宋遗民/被征服者/南人（后）/条件性
- **policies**（1 项）

## clause.yuan.post-currency
- **id**: clause.yuan.post-currency
- **clauseId**: clause.yuan.post-currency
- **policyRef**: policy.yuan.post-currency
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1271
- **proposedBy**: actor.yuan.court
- **forum**: venue.yuan.court
- **executors**: actor.yuan.semuren；actor.yuan.court
- **program_refs**: program.yuan.mongol-yuan；program.yuan.multi-culture
- **evidence_refs**: ev.clause.yuan.post-currency

### execution
- **executor**: actor.yuan.semuren
- **requires**: fact.yuan.administration；fact.yuan.multi-religion
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paper_money
- **op**: add
- **value**: 500
- **unit**: 锭（宝钞/纸币，试点估算）
- **note**: 站赤/宝钞/斡脱/色目/回回/商税/市舶/贸易；试点估算，待校准。

#### distortion
- **if**: fact.yuan.south-conquered
- **direction**: 南宋/崖山（后）/南人/江南/战争/征服/宝钞/商税/市舶/条件性
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 南宋/崖山（后）/战争/征服/商税/市舶；宝钞/斡脱/借贷/包税/站役；站户/农民/工匠/商人/船户/南人（后）

###### magnitude
- **basis**: 条件性失真（fact.yuan.south-conquered=false at 1271；1279后条件性）；宝钞/商税/市舶规模有争议；不写具体数值。
- **text_concise**: 南宋/崖山（后）/南人/江南/战争使站赤/宝钞/斡脱/商税/市舶走样；站户/农民/工匠/商人/南人（后）承担。
- **text_explicit**: 1279崖山/南宋灭（后）/南人/江南/被征服/战争使站赤/宝钞/斡脱/商税/市舶/贸易走样；大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担；评价争议；不是“蒙古=落后/元=单纯外来/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 站役/驿马/商税/宝钞/斡脱/借贷/包税；宝钞/贬值/财政/包税纠纷/条件性（后）；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/站赤/宝钞/斡脱/商税/市舶；宝钞/商税/站户/驿马/贸易无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 1271大元站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/西域/中亚/南海/藏地；站户/农民/工匠/商人/南人（后）承担；评价争议。
- **text_explicit**: 1271大元在行站赤/宝钞/斡脱/商税/市舶：站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/贸易；色目/回回/畏兀儿/斡脱/达鲁花赤/汉人/南人（后）/西域/中亚/南海/藏地；站户/农民/工匠/商人/船户承担站役/商税/宝钞/斡脱；大元/忽必烈/黄金家族/色目/斡脱得利/条件性；宝钞/贬值/条件性（后）；评价争议；不是“现代纸币/现代银行/现代物流/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### consequenceOnExecute
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 站役/驿马/商税/宝钞/斡脱/借贷/包税；宝钞/贬值/财政/包税纠纷/条件性（后）；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

##### magnitude
- **basis**: 1271大元/站赤/宝钞/斡脱/商税/市舶；宝钞/商税/站户/驿马/贸易无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 在行大元站赤/宝钞/斡脱/商税/市舶：1271即行；站户/农民/工匠/商人/南人（后）承担；条件性/评价争议。
- **text_explicit**: 大元在行站赤—宝钞—斡脱—商税/市舶：1271即行；站赤/驿路/驿马/站户/宝钞/锭/斡脱/借贷/商税/市舶/色目/回回/畏兀儿/汉人/南人（后）/西域/中亚/南海/藏地；宝钞/贬值/条件性（后）；大元/忽必烈/黄金家族/色目/斡脱得利/条件性；站户/农民/工匠/商人/船户承担；不是“现代纸币/现代银行/现代物流/只掠夺/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/色目/回回/斡脱/行省得利/条件性；站户/农民/工匠/商人/船户/南人（后）承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团

#### delinquency
- **defaultAfterYears**: 5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/色目/回回/斡脱/达鲁花赤/站官
- **who_bears**: actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **harms**: 拖欠/亏损→宝钞/贬值/站户逃亡/商税/市舶/斡脱/借贷纠纷；站赤/驿传/财政/公信/贸易受损；站户/农民/工匠/商人/船户/南人（后）/女性/儿童

###### magnitude
- **basis**: 拖欠/执行不力→宝钞/贬值/站户逃亡/商税/市舶/斡脱纠纷/条件性，无固定数值；规模/影响有争议。
- **text_concise**: 站赤/宝钞/斡脱/商税/市舶拖欠→宝钞/贬值/站户逃亡/商税/市舶/斡脱纠纷；南人（后）/条件性。
- **text_explicit**: 站赤/宝钞/斡脱/商税/市舶拖欠或执行不力→宝钞/贬值/通胀/站户/农民/工匠/商人/船户逃亡/抗税/包税/斡脱纠纷/贸易受损；大元/忽必烈/黄金家族/色目/回回/斡脱/行省/公信/财政/秩序受损；条件性；评价争议；不是“蒙古=落后/元=单纯外来/只掠夺/铁板”。
- **distribution**: 大元/色目/回回/斡脱/行省受损/条件性；站户/农民/工匠/商人/船户/南人（后）/女性/儿童承担/流亡

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/户部/行省/色目/斡脱；宝钞/锭/商税/市舶/斡脱/借贷/贸易/站赤
- **uncounted**: 站户/农民/工匠/商人/船户/女性/儿童；南人（后）/江南/被征服者/底层教团
- **obligations**（1 项）

## obligation.yuan.post
- **id**: obligation.yuan.post
- **instance**: relation.yuan.administration
- **type**: 税粮/科差/站役/徭役/签军（汉人/站户/农民/工匠—大元/行省/达鲁花赤）
- **terms**: 汉人/色目/汉人世侯/汉官/儒生/站户/农民/工匠/商人/南人（后）向大元/忽必烈/黄金家族/行省/达鲁花赤/汉人世侯承担税粮/科差/站役/徭役/签军/驿传/宝钞/包税；站户/农民/工匠/女性/儿童承担；合作/抵抗/逃亡（条件性）；不是“自由平等/无剥削/现代公民”。
- **status**: active
- **addedYear**: 1271
- **executor**: actor.yuan.han

### execution
- **executor**: actor.yuan.han
- **requires**: fact.yuan.administration；fact.yuan.mongol-yuan
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 1500
- **unit**: 石（税粮/科差，试点估算）
- **note**: 汉人/站户/农民/工匠税粮/科差/站役/徭役/签军；试点估算，待校准。

#### distortion
- **if**: fact.yuan.south-conquered
- **direction**: 南宋/崖山（后）/南人/江南/战争/征服/赋役/签军/条件性
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.south
- **harms**: 南宋/崖山（后）/战争/征服/赋役/签军；税粮/科差/站役/徭役/签军/宝钞；站户/农民/工匠/南人（后）/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.yuan.south-conquered=false at 1271；1279后条件性）；赋役/签军/南人规模有争议；不写具体数值。
- **text_concise**: 南宋/崖山（后）/南人/江南/战争/征服使税粮/科差/站役/签军走样；站户/农民/工匠/南人（后）承担。
- **text_explicit**: 1279崖山/南宋灭（后）/南人/江南/被征服/战争使行省/税粮/科差/站役/徭役/签军/宝钞走样；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/南人（后）/站户/农民/工匠/女性/儿童承担

###### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.semuren
- **harms**: 税粮/科差/站役/徭役/签军/宝钞/包税；站户/农民/工匠/商人/汉人世侯/儒生负担；站户/农民/工匠/女性/儿童

##### magnitude
- **basis**: 1271大元/行省/达鲁花赤/税粮/科差/站役/徭役/签军；税粮/站户/军额/人口无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 1271汉人/站户/农民/工匠向大元/行省/达鲁花赤/汉人世侯承担税粮/科差/站役/徭役/签军；合作/抵抗/逃亡/条件性；评价争议。
- **text_explicit**: 1271汉人/色目/汉人世侯/汉官/儒生/站户/农民/工匠/商人向大元/忽必烈/黄金家族/行省/达鲁花赤/汉人世侯承担税粮/科差/站役/徭役/签军/驿传/宝钞/包税；站户/农民/工匠/女性/儿童承担；大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；合作/抵抗/逃亡/条件性；评价争议；不是“自由平等/无剥削/现代公民/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/站户/农民/工匠/女性/儿童承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### consequenceOnExecute
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.semuren
- **harms**: 税粮/科差/站役/徭役/签军/宝钞/包税；站户/农民/工匠/商人/汉人世侯/儒生负担；站户/农民/工匠/女性/儿童

##### magnitude
- **basis**: 1271大元/行省/达鲁花赤/税粮/科差/站役/徭役/签军；税粮/站户/军额/人口无确数；具体规模/影响有争议；本包以约数/试点估算标注。
- **text_concise**: 在行税粮/科差/站役/徭役/签军：汉人/站户/农民/工匠承担；条件性/评价争议。
- **text_explicit**: 1271在行税粮/科差/站役/徭役/签军：汉人/色目/汉人世侯/汉官/儒生/站户/农民/工匠/商人向大元/忽必烈/黄金家族/行省/达鲁花赤/汉人世侯承担；站户/农民/工匠/女性/儿童承担；大元/行省/色目/斡脱/汉人世侯/汉官得利/条件性；合作/抵抗/逃亡/条件性；评价争议；不是“自由平等/无剥削/现代公民/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官得利/条件性；汉人/站户/农民/工匠/女性/儿童承担

##### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

#### delinquency
- **defaultAfterYears**: 5

##### consequence
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/汉人世侯/汉官
- **who_bears**: actor.yuan.han；actor.yuan.semuren
- **harms**: 拖欠→站户/农民/工匠逃亡/抗税/拒役/包税/斡脱纠纷；行省/达鲁花赤/路府州县/汉人世侯/儒生/公信受损；站户/农民/工匠/商人/女性/儿童

###### magnitude
- **basis**: 拖欠/执行不力→逃亡/抗税/拒役/包税纠纷/斡脱亏损/宝钞/财政/条件性，无固定数值；规模/影响有争议。
- **text_concise**: 税粮/科差/站役/徭役/签军拖欠→站户/农民/工匠逃亡/抗税/拒役/包税纠纷；条件性。
- **text_explicit**: 税粮/科差/站役/徭役/签军拖欠或执行不力→站户/农民/工匠/商人逃亡/抗税/拒役/签军/包税/斡脱纠纷；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/公信/财政/秩序受损；条件性；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **distribution**: 大元/行省/达鲁花赤/色目/斡脱/汉人世侯/汉官受损/条件性；站户/农民/工匠/女性/儿童承担/流亡

###### accounting
- **counted**: 大元/行省/达鲁花赤/路府州县/税粮/科差/站役/宝钞/驿传
- **uncounted**: 站户/农民/工匠/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

### consequence
- **note**: 拖欠→逃亡/抗税/拒役/包税纠纷/斡脱亏损/宝钞/财政/条件性，无固定数值。
- **evidence_refs**: ev.obligation.yuan.post
- **outcomes**（2 项）

## outcome.yuan.mongol-yuan
- **id**: outcome.yuan.mongol-yuan
- **who_orders**（1 项）

### 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省/枢密院/御史台
- **name**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省/枢密院/御史台
- **who_executes**（2 项）

### 行省/达鲁花赤/路府州县/色目/回回/畏兀儿/斡脱/汉人世侯/汉官/儒生
- **name**: 行省/达鲁花赤/路府州县/色目/回回/畏兀儿/斡脱/汉人世侯/汉官/儒生

### 蒙古宗王/千户/怯薛/蒙古军/汉军
- **name**: 蒙古宗王/千户/怯薛/蒙古军/汉军
- **who_bears**（4 项）

### 汉人/站户/农民/工匠/商人/汉人世侯/儒生
- **name**: 汉人/站户/农民/工匠/商人/汉人世侯/儒生

### 南宋/南人/江南（1271仍在/后为被征服者）
- **name**: 南宋/南人/江南（1271仍在/后为被征服者）

### 色目/回回/斡脱/条件性
- **name**: 色目/回回/斡脱/条件性

### 女性/儿童/老人/底层教团/逃亡者
- **name**: 女性/儿童/老人/底层教团/逃亡者
- **harms**: 税粮/科差/站役/徭役/签军/宝钞/包税/驿传；行省/达鲁花赤/路府州县/汉人世侯/汉官/蒙古/色目/汉人/南人（后）张力/条件性；南宋/临安/崖山（后）/战争/征服/南人/江南（后）；站户/农民/工匠/南人（后）/女性/儿童承担；评价争议

### magnitude
- **basis**: 1271大元/行省/达鲁花赤/站赤/宝钞/税粮/科差/人口/站户/军额/四等人制年代/海运/元末无确数；具体规模/影响有争议；本包不写精确数字；以约数/试点估算标注。
- **note**: 不写具体税粮/宝钞/人口/军额/年代数；不写“蒙古=落后/元=单纯外来/已灭南宋于1271/已统一/铁板”。
- **distribution**: 大元/忽必烈/黄金家族/宗王/怯薛/色目/回回/斡脱/汉人世侯/汉官/儒生/教团得利/正当化/条件性；汉人/南人（后）/站户/农民/工匠/商人/女性/儿童承担税粮/科差/站役/徭役/签军/宝钞/包税；南宋/江南（1271仍在/1279后）承担战争/征服。
- **text_concise**: 1271忽必烈国号大元/大汗/大都；中书省/枢密院/御史台/怯薛；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/商人/南人（后）并在；藏传/伊斯兰/儒/道/也里可温/萨满并存；南宋仍在（1279崖山后）；汉人/南人（后）/站户/农民/工匠承担；评价争议。
- **text_explicit**: 1271忽必烈国号大元/大汗/大都/上都；中书省/枢密院/御史台/怯薛；行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人/汉人世侯/汉官/儒生/站户/农民/工匠/商人/南人（后）并在；藏传/伊斯兰/儒/道/也里可温/萨满并存/礼遇/寺产/免役；南宋仍在（1279崖山后）/南人/江南；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官/儒生/教团得利/正当化/条件性；汉人/南人（后）/站户/农民/工匠/商人/女性/儿童承担税粮/科差/站役/徭役/签军/宝钞/包税/驿传；南宋/临安/崖山（后）/战争/征服/赋役/签军；四等人制（1310s后）/海运（1280s后）/元末（1350s后）为后条件；评价争议；不是“蒙古=落后/元=单纯外来/单一民族/已统一/铁板”。
- **mechanism_effects**: emit_consequence；add_obligation
- **sources**（1 项）

### 《元史》/《元典章》/《通制条格》/《宋史》/拉施特《史集》；Rossabi 1988; Franke & Twitchett (eds.) 1994; Dardess 1973; Endicott-West 1989; Farmer 1994
- **label**: 《元史》/《元典章》/《通制条格》/《宋史》/拉施特《史集》；Rossabi 1988; Franke & Twitchett (eds.) 1994; Dardess 1973; Endicott-West 1989; Farmer 1994
- **note**: 大元/行省/达鲁花赤/站赤/宝钞/税粮/科差/蒙古/色目/汉人/南人/南宋/教团；官修/后世/研究视角；评价争议。
- **contestation**（1 项）

### contestation
- **note**: 大元/元朝性质、四等人制年代、忽必烈/汉法/色目/宗王、宝钞/税粮/站户/军额/人口/海运/元末规模与年代有争议；不同史料（《元史》/《元典章》/《宋史》/《史集》/波斯文/研究）立场不同；本包不写具体数字/不写“蒙古=落后/元=单纯外来/已统一/铁板”。

### memory
- **note**: 《元史》/《元典章》/《通制条格》/《经世大典》/《宋史》/《史集》/《蒙古秘史》/《马可·波罗行纪》/考古/碑刻/文书/后世研究/多语史料记1271大元/行省/达鲁花赤/站赤/宝钞/蒙古/色目/汉人/南人（后）/藏传/伊斯兰/儒/道/南宋（仍在）；站户/农民/工匠/女性/儿童/南人/被征服者/底层教团多经他者记录。

### accounting
- **counted**: 大元/忽必烈/黄金家族/怯薛/中书省/枢密院/御史台/行省/达鲁花赤/路府州县；税粮/科差/站役/徭役/签军/宝钞/驿传/商税/市舶/斡脱；蒙古/宗王/千户/色目/回回/畏兀儿/斡脱/汉人世侯/汉官/儒生/教团
- **uncounted**: 站户/农民/工匠/商人/女性/儿童/老人；南人（后）/江南/被征服者/底层教团/逃亡者

## outcome.yuan.multi-culture
- **id**: outcome.yuan.multi-culture
- **who_orders**（1 项）

### 忽必烈/大元皇帝/大汗/黄金家族/礼部/宣政院（后）
- **name**: 忽必烈/大元皇帝/大汗/黄金家族/礼部/宣政院（后）
- **who_executes**（3 项）

### 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）
- **name**: 藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）

### 伊斯兰/回回/畏兀儿/清真寺/掌教/教团
- **name**: 伊斯兰/回回/畏兀儿/清真寺/掌教/教团

### 儒/孔庙/书院/州县学/儒生/道 教团/道士/也里可温/萨满
- **name**: 儒/孔庙/书院/州县学/儒生/道 教团/道士/也里可温/萨满
- **who_bears**（3 项）

### 僧/喇嘛/回回/畏兀儿/儒生/道士/也里可温/萨满/底层教团
- **name**: 僧/喇嘛/回回/畏兀儿/儒生/道士/也里可温/萨满/底层教团

### 站户/农民/工匠/汉人/色目/蒙古/南人（后）
- **name**: 站户/农民/工匠/汉人/色目/蒙古/南人（后）

### 女性/儿童/老人
- **name**: 女性/儿童/老人
- **harms**: 寺产/免役/礼仪/教团/僧/喇嘛/回回/儒生/道士/底层教团；兼容/冲突/教派/条件性；站户/农民/工匠/汉人/色目/南人（后）承担；评价争议

### magnitude
- **basis**: 1271藏传/伊斯兰/儒/道/也里可温/萨满并存；教团/僧/喇嘛/回回/儒生/道士/寺产/免役/礼仪/教派冲突规模无确数；具体规模/影响有争议；本包不写精确数字。
- **note**: 不写具体教团/僧/寺产/免役/人口数；不写“单一教权/神权/铁板/现代教团自由”。
- **distribution**: 大元/忽必烈/黄金家族/礼部/宣政院（后）/教团/僧/喇嘛/回回/儒生/道士/色目/汉人得利/条件性；底层教团/女性/儿童/站户/农民/工匠承担/条件性。
- **text_concise**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满并存；藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺；大元/礼部/宣政院（后）/礼遇/寺产/免役/礼仪；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **text_explicit**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满/祭天并存；藏传/喇嘛/僧/萨迦（后）/八思巴（后）/宣政院（后）/佛寺；伊斯兰/回回/畏兀儿/清真寺/掌教/教团/礼仪；儒/孔庙/书院/州县学/儒生/科举（后）；道 教团/道士/道观；也里可温/萨满；大元/忽必烈/黄金家族/礼部/教团/礼遇/寺产/免役/礼仪/条件性；兼容/冲突/教派/条件性；大元/色目/汉人/蒙古/教团得利/条件性；底层教团/女性/儿童/站户/农民/工匠承担/条件性；评价争议；不是“单一教权/单一教团/神权集权/铁板/原始/神秘东方/现代教团自由”。
- **mechanism_effects**: emit_consequence
- **sources**（1 项）

### 《元史·释老传/选举志》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981; Rossabi 1988
- **label**: 《元史·释老传/选举志》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981; Rossabi 1988
- **note**: 藏传/伊斯兰/儒/道/也里可温/萨满/教团/礼遇/寺产/免役/礼仪；官修/多语/研究视角；评价争议。
- **contestation**（1 项）

### contestation
- **note**: 藏传/伊斯兰/儒/道/也里可温/萨满的规模/关系/礼遇/免役/寺产/教派冲突/宣政院（后）/八思巴（后）有争议；不同史料（《元史》/藏文/波斯文/阿拉伯文/叙利亚文/研究）立场不同；本包不写“单一教权/神权/铁板/现代教团自由”。

### memory
- **note**: 《元史·释老传》/《元典章》/《通制条格》/藏文/波斯文/阿拉伯文/叙利亚文/碑刻/考古/研究记1271藏传/伊斯兰/儒/道/也里可温/萨满并存；底层教团/女性/儿童/站户/农民多经他者记录。

### accounting
- **counted**: 大元/忽必烈/黄金家族/礼部/宣政院（后）/教团/僧/喇嘛/回回/儒生/道士/色目/汉人；孔庙/书院/清真寺/道观/佛寺/寺产/免役/礼仪
- **uncounted**: 底层教团/女性/儿童/老人；站户/农民/工匠/南人（后）/被征服者
- **facts**（7 项）

## fact.yuan.mongol-yuan
- **id**: fact.yuan.mongol-yuan
- **region_id**: OZ-01
- **domain**: 大元/蒙古—色目—汉人—南人（后）（王朝/多元拼合）
- **aspect**: 合
- **statement**: 1271忽必烈国号大元/大汗/大都/上都；黄金家族/怯薛/中书省/枢密院/御史台/忽里台/宗王/千户/蒙古军；蒙古/色目/回回/畏兀儿/汉人/南人（后）并在；南宋仍在（1279崖山后）；非“蒙古=落后/元=单纯外来/单一民族/铁板”。
- **evidence**: 《元史》/《元典章》/《蒙古秘史》/《史集》；Rossabi 1988; Franke & Twitchett (eds.) 1994; Jackson 2017。
- **carrier**: actor.yuan.court；actor.yuan.mongol；actor.yuan.semuren；actor.yuan.han；actor.yuan.south
- **constraint**: 1271国号大元/大都；南宋仍在；宗王/漠北/汗位/分权/继承/条件性；四等人制（1310s后）/元末（后）；非现代国家/单一民族。

### trend
- **direction**: stable
- **evidence**: 1271忽必烈国号大元/大都；行省/达鲁花赤/站赤/宝钞；南宋仍在；1279崖山（后）。
- **valid_from**: 1271
- **valid_to**: 1368
- **sources**（1 项）

### 《元史》/《元典章》；Rossabi 1988; Franke & Twitchett (eds.) 1994
- **label**: 《元史》/《元典章》；Rossabi 1988; Franke & Twitchett (eds.) 1994
- **note**: 大元/忽必烈/蒙古/色目/汉人/南人/南宋；评价争议。

## fact.yuan.administration
- **id**: fact.yuan.administration
- **region_id**: OZ-01
- **domain**: 行省—达鲁花赤—路府州县—站赤—宝钞—税粮/科差
- **aspect**: 合
- **statement**: 1271大元中书省—行省—达鲁花赤—路府州县—站赤—宝钞/税粮/科差/斡脱；汉人世侯/汉官/儒生/站户/农民/工匠/色目/斡脱/蒙古；税粮/科差/站役/徭役/签军；南宋仍在（后征服）；非“现代国家/现代官僚/现代纸币”。
- **evidence**: 《元史·百官志/食货志》/《元典章》/《通制条格》；Endicott-West 1989; Farmer 1994; Schurmann 1956。
- **carrier**: actor.yuan.court；actor.yuan.semuren；actor.yuan.han；actor.yuan.mongol
- **constraint**: 1271行省/达鲁花赤/站赤/宝钞即具；税粮/科差/站役/宝钞/财政/包税/斡脱/站户负担/逃亡/条件性；数字有争议。

### trend
- **direction**: stable
- **evidence**: 1271行省/达鲁花赤/路府州县/站赤/宝钞/税粮/科差；元末/红巾（后）。
- **valid_from**: 1271
- **valid_to**: 1368
- **sources**（1 项）

### 《元史》/《元典章》/《通制条格》；Endicott-West 1989; Farmer 1994
- **label**: 《元史》/《元典章》/《通制条格》；Endicott-West 1989; Farmer 1994
- **note**: 行省/达鲁花赤/站赤/宝钞/税粮/科差；评价争议。

## fact.yuan.multi-religion
- **id**: fact.yuan.multi-religion
- **region_id**: OZ-01
- **domain**: 藏传/伊斯兰/儒/道/也里可温/萨满并存（教团多元）
- **aspect**: 合
- **statement**: 1271大元境内藏传/伊斯兰/儒/道/也里可温/萨满/祭天并存；藏传/喇嘛/僧/回回/畏兀儿/儒生/道士/孔庙/书院/清真寺/道观/佛寺/礼遇/寺产/免役/礼仪；兼容/冲突/条件性；非“单一教权/神权/铁板/现代教团自由”。
- **evidence**: 《元史·释老传/选举志》/《元典章》/《通制条格》；Halperin 2008; van Schaik 2011; Jackson 2017; de Bary 1981。
- **carrier**: actor.yuan.court；actor.yuan.semuren；actor.yuan.han；actor.yuan.mongol
- **constraint**: 1271并存/礼遇/寺产/免役/礼仪；教派/僧/喇嘛/回回/儒生/道士/冲突/条件性；宣政院（后）/八思巴（后）；评价争议。

### trend
- **direction**: stable
- **evidence**: 1271藏传/伊斯兰/儒/道/也里可温/萨满并存；后重释/冲突/条件性。
- **valid_from**: 1271
- **valid_to**: 1368
- **sources**（1 项）

### 《元史·释老传》/《元典章》；Halperin 2008; van Schaik 2011; Jackson 2017
- **label**: 《元史·释老传》/《元典章》；Halperin 2008; van Schaik 2011; Jackson 2017
- **note**: 藏传/伊斯兰/儒/道/也里可温/萨满；评价争议。

## fact.yuan.south-conquered
- **id**: fact.yuan.south-conquered
- **region_id**: OZ-01
- **domain**: 南宋/崖山/南人/江南（后/条件性）
- **aspect**: 安
- **statement**: 1271南宋仍在（临安/崖山后）；未被大元征服；南人/江南/被治理（后）；四等人制（1310s后）；非“1271已灭南宋/已统一/南人已定”。
- **evidence**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994; Rossabi 1988。
- **carrier**: actor.yuan.court；actor.yuan.south；actor.yuan.han
- **constraint**: fact.yuan.south-conquered=false at 1271；1276临安/1279崖山后条件性；征服进程/抵抗/合作/评价争议。

### trend
- **direction**: stable
- **evidence**: 1271南宋仍在；1276临安/1279崖山（后）。
- **valid_from**: 1276
- **valid_to**: 1368
- **sources**（1 项）

### 《宋史》/《元史》；Franke & Twitchett (eds.) 1994
- **label**: 《宋史》/《元史》；Franke & Twitchett (eds.) 1994
- **note**: 南宋/临安/崖山/南人/江南；评价争议。

## fact.yuan.four-class
- **id**: fact.yuan.four-class
- **region_id**: OZ-01
- **domain**: 四等人制（蒙古/色目/汉人/南人，后/条件性）
- **aspect**: 合
- **statement**: 四等人制（蒙古/色目/汉人/南人）/科举/任官/刑罚/1310s后；为后世概括/有争议；1271未定/条件性；非“1271现行/铁板”。
- **evidence**: 《元典章》/《通制条格》/《元史》；Endicott-West 1989; Franke & Twitchett (eds.) 1994。
- **carrier**: actor.yuan.court；actor.yuan.han；actor.yuan.south；actor.yuan.semuren
- **constraint**: fact.yuan.four-class=false at 1271；1310s后/科举/任官/刑罚/地方；为后世概括/有争议；条件性。

### trend
- **direction**: stable
- **evidence**: 1310s后/科举/任官；有争议；后/条件性。
- **valid_from**: 1313
- **valid_to**: 1368
- **sources**（1 项）

### 《元典章》/《通制条格》/《元史》；Endicott-West 1989
- **label**: 《元典章》/《通制条格》/《元史》；Endicott-West 1989
- **note**: 四等人制/科举/任官；有争议。

## fact.yuan.sea-transport
- **id**: fact.yuan.sea-transport
- **region_id**: OZ-01
- **domain**: 海运/漕运/江南粮/船户（后/条件性）
- **aspect**: 器
- **statement**: 1280s后/1282后海运/漕运/江南粮/大都/船户/水手/站户；1271未行海运；非“1271已有海运/现代物流”。
- **evidence**: 《元史·食货志》/《元典章》；Farmer 1994。
- **carrier**: actor.yuan.court；actor.yuan.han；actor.yuan.semuren
- **constraint**: fact.yuan.sea-transport=false at 1271；1280s后/条件性；风暴/沉船/亏损/逃亡/规模/年代有争议。

### trend
- **direction**: stable
- **evidence**: 1280s后海运/漕运；后/条件性。
- **valid_from**: 1282
- **valid_to**: 1368
- **sources**（1 项）

### 《元史·食货志》；Farmer 1994
- **label**: 《元史·食货志》；Farmer 1994
- **note**: 海运/漕运/船户/江南粮（后）；年代/规模有争议。

## fact.yuan.late-yuan
- **id**: fact.yuan.late-yuan
- **region_id**: OZ-01
- **domain**: 元末—红巾—群雄—明（后/条件性）
- **aspect**: 安
- **statement**: 1350s后元末/红巾/刘福通/徐寿辉/朱元璋/群雄/1368明/大都/元廷北迁（后）；北元/蒙古诸部（后）；1271未发生；非“元=短命/必然灭亡”。
- **evidence**: 《元史》/《明史》；Dardess 1973; Farmer 1994。
- **carrier**: actor.yuan.court；actor.yuan.han；actor.yuan.mongol；actor.yuan.south
- **constraint**: fact.yuan.late-yuan=false at 1271；1350s后/条件性；站户/农民/工匠/南人/色目/汉人/蒙古/流亡/评价争议。

### trend
- **direction**: stable
- **evidence**: 1350s元末/红巾/1368明（后）；后/条件性。
- **valid_from**: 1351
- **valid_to**: 1368
- **sources**（1 项）

### 《元史》/《明史》；Dardess 1973
- **label**: 《元史》/《明史》；Dardess 1973
- **note**: 元末/红巾/群雄/明（后）；评价争议。
- **registers**（2 项）

## registers
- **region**: OZ-01
- **register**: tax_grain
- **value**: 0
- **unit**: 石（税粮/科差，试点估算）
- **year**: 1271
- **basis**: 行省/达鲁花赤/路府州县/站赤/税粮/科差；数字为试点估算
- **note**: 大元税粮/科差领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。

## registers
- **region**: OZ-01
- **register**: paper_money
- **value**: 0
- **unit**: 锭（宝钞/纸币，试点估算）
- **year**: 1271
- **basis**: 站赤/宝钞/斡脱/色目/回回/商税/市舶；数字为试点估算
- **note**: 大元宝钞/纸币领域量登记；入口0；政策/流量叠加；非固定加成，待校准。
- **flows**（2 项）

## flow.yuan.tax
- **id**: flow.yuan.tax
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 2000
- **unit**: 石（税粮/科差，试点估算）
- **requires**: fact.yuan.mongol-yuan；fact.yuan.administration
- **startYear**: 1271
- **endYear**: 1279
- **note**: 以行省/达鲁花赤/路府州县/站赤/税粮/科差/汉人世侯/汉官/儒生/站户/农民/工匠为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《元史·食货志》/《元典章》；Endicott-West 1989

## flow.yuan.currency
- **id**: flow.yuan.currency
- **region**: OZ-01
- **register**: paper_money
- **op**: add
- **value**: 300
- **unit**: 锭（宝钞/纸币，试点估算）
- **requires**: fact.yuan.administration；fact.yuan.multi-religion
- **startYear**: 1271
- **endYear**: 1279
- **note**: 以站赤/宝钞/斡脱/色目/回回/商税/市舶/贸易/西域/中亚/南海/藏地为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《元史·食货志》/《元典章》；Schurmann 1956；Rossabi 1988
- **events**（1 项）

## event.yuan.xiangfan-grain-1271
- **id**: event.yuan.xiangfan-grain-1271
- **name**: 襄樊军需与至元八年税粮/科差征调（1271）
- **summary**: 1271年（至元八年）忽必烈国号大元/大汗/大都；襄樊（襄阳/樊城）围城战事持续（约1268—1273），元廷向汉地/汉人世侯/站户/农民/工匠征调税粮/科差/签军以支襄樊军需/大都/站赤；大元/行省/达鲁花赤/汉人世侯/汉官/儒生/农民/站户各有负担与异议；南宋仍在（未被征服，1279崖山后）；条件性/评价争议。

### trigger
- **appears_if**: fact.yuan.mongol-yuan
- **windowYears**: 1
- **once**: 是
- **severity**: minor
- **ignorable**: 是
- **options**（2 项）

### levy_xiangfan_grain
- **id**: levy_xiangfan_grain
- **label**: 按行省/路府州县旧例征调税粮/科差以支襄樊军需与大都/站赤（至元八年）
- **text**: 元廷向汉地/汉人世侯/路府州县/站户/农民/工匠征调税粮/科差/签军，用于襄樊军需与大都/站赤，归入 tax_grain（+100石/年，试点估算）。
- **executor**: actor.yuan.semuren
- **conditions**: fact.yuan.administration
- **effects**（1 项）

#### effects
- **hook**: change_register

##### params
- **region**: OZ-01
- **register**: tax_grain
- **op**: add
- **value**: 100
- **unit**: 石（税粮/科差，试点估算）

#### H
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官
- **who_bears**: 站户；农民；工匠；商人；汉人世侯；南人（后）
- **harms**: 税粮/科差/站役/签军负担加重；襄樊军需/大都/站赤征发；站户/农民/工匠/女性/儿童承担
- **text_concise**: 至元八年征调税粮/科差支襄樊军需与大都/站赤；站户/农民/工匠/商人负担加重；大元/行省/汉人世侯/汉官得利/条件性。
- **text_explicit**: 1271年（至元八年）忽必烈/大元朝廷/行省/达鲁花赤/路府州县/色目/斡脱/汉人世侯/汉官为襄樊（襄阳/樊城）军需/大都/站赤向汉地/站户/农民/工匠/商人征调税粮/科差/签军，归入 tax_grain（+100石，试点估算）；大元/忽必烈/黄金家族/宗王/怯薛/色目/斡脱/汉人世侯/汉官得利/条件性；站户/农民/工匠/商人/女性/儿童承担；南宋仍在（未被征服）；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **mechanism_effects**: change_register
- **evidence_refs**: 《元史·世祖本纪/食货志》；《元史·宋史》相关记载（襄阳/樊城）；Rossabi 1988；Franke & Twitchett (eds.) 1994

### defer_levy
- **id**: defer_levy
- **label**: 缓征/减免，记录在案（不额外加征）
- **text**: 元廷暂缓额外征调，令行省/路府州县按旧例，军需另筹；记录在案（不额外加征）。
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: yuan.event.xiangfan-grain-deferred
- **value**: 是

### defaultOutcome
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: yuan.event.xiangfan-grain-ignored
- **value**: 是

#### H
- **who_orders**: 忽必烈/大元皇帝/大汗/黄金家族/怯薛/中书省
- **who_executes**: 行省/达鲁花赤/路府州县/汉人世侯/汉官
- **who_bears**: 站户；农民；工匠；商人
- **harms**: 未额外征调，军需/大都/站赤另筹；站户/农民/工匠按旧例承担（条件性）
- **text_concise**: 至元八年未额外征调税粮/科差；襄樊军需/大都/站赤另筹；站户/农民/工匠按旧例承担（条件性）。
- **text_explicit**: 1271年（至元八年）忽必烈/大元朝廷/行省/达鲁花赤/路府州县/汉人世侯/汉官未为襄樊（襄阳/樊城）军需/大都/站赤额外征调税粮/科差/签军；站户/农民/工匠/商人按旧例承担（条件性）；襄樊军需/大都/站赤另筹；南宋仍在（未被征服）；评价争议；不是“蒙古=落后/元=单纯外来/已统一/铁板”。
- **mechanism_effects**: set_flag
- **evidence_refs**: 《元史·世祖本纪/食货志》；Rossabi 1988
- **evidence_refs**: 《元史·世祖本纪/食货志》；《元史》襄阳/樊城相关记载；Rossabi 1988；Franke & Twitchett (eds.) 1994
