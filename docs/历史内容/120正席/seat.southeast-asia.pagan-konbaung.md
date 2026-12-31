# 蒲甘—贡榜 · seat.southeast-asia.pagan-konbaung

- 编号：seat.southeast-asia.pagan-konbaung
- 入局年：1044
- 起始年：1044；主盘终年 1900
- 该席全部可入局年（号表）：1044 / 1752（本文件为其中 1044 年）
- 来源条数：3
- 原文字数（汉字，含全部字段）：约 9,025
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.southeast-asia.pagan-konbaung
- **dossier_ref**: dossier.southeast-asia.pagan-konbaung
- **area_era_ref**: OZ-05-B3
- **start_year**: 1044
- **entry_year**: 1044
- **entry_period**: E5

## arena
- **forums**（1 项）

### venue.pagan.capital
- **id**: venue.pagan.capital
- **name**: 蒲甘—王/僧团/属邦（1044）
- **note**: 1044王/僧团/水稻/灌溉/属邦；1287蒙古/1752贡榜/英（后）。
- **vetoes**（2 项）

### vetoes
- **who**: 王/僧团/属邦
- **note**: 王—僧团—属邦；后1287蒙古/贡榜/英（后）。

### vetoes
- **who**: 农民/工匠
- **note**: 徭役/水稻/灌溉；承担/逃徙/抵抗（条件性）。
- **ruling_coalition**（2 项）

## 王—僧团/长老—贵族/属邦
- **name**: 王—僧团/长老—贵族/属邦
- **role**: 1044僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英

## 农民/工匠—村社
- **name**: 农民/工匠—村社
- **role**: 徭役/水稻/灌溉；承担/逃徙/抵抗（条件性）
- **initial_goal_cluster_refs**: goal.pagan.order
- **initial_current_refs**: current.pagan.rice-order；current.pagan.sangha-order
- **in_force_policies**: clause.pagan.levy
- **actor_refs**: actor.pagan.king；actor.pagan.sangha；actor.pagan.people

## entry_card
- **who_rules**: 王—僧团/长老—贵族/属邦
- **promise**: 1044王/僧团/水稻—灌溉—属邦；后1287蒙古/1752贡榜/英1824–1885；不写“单一佛教王国/单一民族”。
- **who_waits_for_failure**: 僧团/长老（寺领）；属邦/贵族（自治）；农民（逃徙/抵抗）
- **debts**: 王/僧团/属邦的灌溉/徭役；僧团/寺领；属邦/贡纳
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.pagan.bagan
- **note**: 1044僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。

### bottlenecks
- **fact**: fact.pagan.rice
- **note**: 水稻/灌溉/属民/徭役。

### bottlenecks
- **fact**: fact.pagan.sangha
- **note**: 僧团/寺领。
- **undercurrents**: 王/僧团 vs 属邦/贵族（自治/贡纳）；农民 vs 徭役；后1287蒙古/1752贡榜/英
- **paths**: 王—僧团—属邦—属民/水稻/灌溉；后1287蒙古—掸邦—东吁—1752贡榜—英（后）
- **regions**: OZ-05；OZ-05-B3
- **world_mode**: historical_mixed

## horizon
- **start_year**: 1044
- **end_year**: 1885
- **label**: 蒲甘—贡榜（1044—1885）
- **note**: 1044蒲甘；后1287蒙古/1752贡榜/英；不写“单一佛教王国/单一民族”。

## visibility
- **default**: court
- **note**: 王/僧团/属邦；农民/工匠多经碑铭/编年推断。
- **composite_note**: 真实王/僧团/碑铭为主；农民/工匠为据证复合；数字为约数/争议/试点估算。
- **evidence**（1 项）

## ev.pagan.1044
- **id**: ev.pagan.1044
- **statement**: 1044王/僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》；蒲甘碑铭；Aung-Thwin 1985；Lieberman 2003
- **date**: 1044
- **place**: 蒲甘/伊洛瓦底江
- **uncertain**: 年代/规模为约数
- **disputes**（1 项）

## dispute.pagan.character
- **id**: dispute.pagan.character
- **question**: 1044蒲甘是王—僧团—水稻/灌溉—属邦联合体，还是“单一佛教王国/单一民族”？
- **positions**: 《琉璃宫史》/碑铭/考古/Aung-Thwin/Lieberman；有争议；不写“单一佛教王国/单一民族”。
- **note**: 写具体王/僧团/属邦与后条件。

## composite_mark
- **type**: mixed
- **reason**: 真实王/僧团/碑铭为主；农民为据证复合；数字为约数/试点估算。
- **composite_part**: 村社；户/灌溉/属邦规模为约数/估算
- **source_confidence**: medium
- **notes**: W8 席位包（同批）；时点严格1044；真实 event；无 node/failureConditions。

## 档案与史料说明（dossier）

- **id**: dossier.southeast-asia.pagan-konbaung

## names
- **endonym**: 蒲甘（1044 王）；后：掸邦/东吁/贡榜/缅甸
- **exonyms**: 《琉璃宫史》蒲甘/王；中国史籍 骠国/蒲甘/缅甸；英 缅甸（后）
- **period**: 1044—1885（本 pack 取 1044；1287/1752/1824–1885后）

## composite_mark
- **type**: mixed
- **reason**: 真实王/僧团/碑铭为主；农民为据证复合；数字为约数/试点估算。
- **composite_part**: 村社；户/灌溉/属邦规模为约数/估算
- **real_name_status**: debated
- **composite_provenance**: 据《琉璃宫史》/蒲甘碑铭/中国史籍/考古/研究（Aung-Thwin 1985; Lieberman 2003; Than Tun）重构；1044年代/规模有争议。
- **basis**: earth-historical
- **fictionalization_note**: 不虚构对话/心理；不写死王/江喜陀/雍籍牙细节；后置1287蒙古/1752贡榜/英。
- **region_refs**: OZ-05；SR-05-01；OZ-05-B3
- **production_facts**: fact.pagan.bagan；fact.pagan.rice；fact.pagan.sangha；fact.pagan.mongol；fact.pagan.konbaung；fact.pagan.british
- **relation_instances**: relation.pagan.rice；relation.pagan.sangha
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **actor_refs**: actor.pagan.king；actor.pagan.sangha；actor.pagan.people
- **institution_refs**: institution.pagan.monarchy
- **internal_differences**（2 项）

## internal_differences
- **cleavage**: 王/僧团/贵族 vs 属邦
- **note**: 属邦/自治/贡纳；属民/徭役；条件性；非铁板。
- **evidence**: 《琉璃宫史》/碑铭；Aung-Thwin/Lieberman。

## internal_differences
- **cleavage**: 农民/工匠 vs 水稻/灌溉/徭役
- **note**: 承担/逃徙/抵抗/条件性。
- **evidence**: 碑铭/考古；Lieberman。
- **conflicts**（1 项）

## conflict.pagan.1044
- **id**: conflict.pagan.1044
- **when**: 1044—1287
- **between**: 王/僧团 vs 属邦/外部
- **issue**: 1044僧团/水稻/灌溉/属邦/徭役；1287蒙古（后）。
- **outcome**: 僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英；条件性/争议。
- **evidence_status**: debated
- **note**: 《琉璃宫史》/碑铭；Aung-Thwin/Lieberman。
- **external_links**（1 项）

## 伊洛瓦底江—孟加拉湾—云南—中国
- **ref**: NET-05
- **name**: 伊洛瓦底江—孟加拉湾—云南—中国
- **note**: 1044蒲甘—属邦/孟/骠/若开/掸—云南/中国（条件性）；后1287蒙古/1752贡榜/英。
- **succession_graph**（1 项）

## succession_graph
- **from**: 蒲甘（1044王）
- **to**: 1287蒙古—掸邦—东吁—1752贡榜—英1824–1885（后）
- **year**: 1287
- **type**: 后条件/多向演化
- **note**: 后起/条件性/争议；非“必然/单一民族”。
- **condition**: 后起/条件性。
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B3/E5（1044入局）
- **current_ref**: current.pagan.rice-order
- **note**: 1044即具（bagan/rice）。

## currents_by_era
- **era**: B3/E5（1044入局）
- **current_ref**: current.pagan.sangha-order
- **note**: 1044即具（bagan/sangha）。

## currents_by_era
- **era**: B5（1752后）
- **candidate_ref**: current.pagan.konbaung
- **note**: 贡榜1752/英；fact.pagan.konbaung=false at 1044。
- **sources**（3 项）

## 《琉璃宫史》/《缅甸编年史》/蒲甘碑铭
- **label**: 《琉璃宫史》/《缅甸编年史》/蒲甘碑铭
- **type**: primary
- **note**: 1044王/僧团/水稻/灌溉/属邦；王朝视角。；成书/年代待考；W11 书目补全

## 中国史籍（骠国/蒲甘/缅甸）
- **label**: 中国史籍（骠国/蒲甘/缅甸）
- **type**: primary
- **note**: 蒲甘/云南/孟加拉湾；外在视角。；成书/年代待考；W11 书目补全

## Aung-Thwin 1985; Lieberman 2003; Than Tun
- **label**: Aung-Thwin 1985; Lieberman 2003; Than Tun
- **type**: secondary
- **note**: 蒲甘/水稻/灌溉/僧团/属邦；多视角/争议。
- **evidence**（1 项）

## ev.dossier.pagan.1044
- **id**: ev.dossier.pagan.1044
- **statement**: 1044王/僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》；蒲甘碑铭/考古；Aung-Thwin 1985；Lieberman 2003
- **disputes**（1 项）

## dispute.dossier.pagan.character
- **id**: dispute.dossier.pagan.character
- **question**: 1044蒲甘是王—僧团—水稻/灌溉—属邦联合体，还是“单一佛教王国/单一民族”？
- **positions**: 《琉璃宫史》/碑铭/考古/Aung-Thwin/Lieberman；条件性；有争议。
- **note**: 写具体王/僧团/属邦与后条件。
- **source_confidence**: medium
- **recorded_by**（1 项）

## recorded_by
- **who**: 《琉璃宫史》/碑铭/中国史籍/考古/研究
- **perspective**: 王朝/周边/后世/研究视角；对属民/妇女/儿童有选择性记录。
- **silences**（1 项）

## silences
- **who**: 村社
- **what**: 水稻/灌溉/徭役/村社/家庭/逃亡的亲历
- **why**: 多无自述；经碑铭/编年/考古推断。
- **evidence_status**: inferred
- **recorded_by**: 《琉璃宫史》/碑铭/考古；研究
- **perspective**: 王朝/后世/研究视角；本包以制度/推断补足。
- **silences_note**: 沉默源于农民/妇女/儿童多无自述，非“无历史”；本包以制度/推断补足。
- **counterfactual_marks**（1 项）

## counterfactual_marks
- **mark**: 不写“必然1287蒙古/1752贡榜/英1824–1885/单一佛教王国/单一民族”：均为后条件性发展。
- **status**: counterfactual
- **must_not_collapse**: 不写“单一佛教王国/单一民族”：写王/僧团/属邦/水稻/灌溉。；不写“僧团=纯信仰/无政治/无经济”：写寺领/戒律/王/属邦。；不写“1287蒙古/1752贡榜/英1824–1885”为1044已发生或必然。；不忽略农民/工匠的徭役/水稻/灌溉/承担/逃徙/抵抗。
- **key_debates**（1 项）

## key_debates
- **debate**: 1044蒲甘的性质：王王权/僧团/水稻—灌溉—属邦联合体，还是“单一佛教王国/单一民族”？
- **positions**: 《琉璃宫史》/碑铭/考古/Aung-Thwin/Lieberman；有争议。
- **sensitivity_notes**: 1044年代/水稻/灌溉/属邦/户无确数；数字为约数/试点估算。；僧团/寺领/属邦关系复杂；不写“单一佛教王国/纯信仰/无冲突”。；后1287蒙古/1752贡榜/英时点与评价有争议；1044只写条件性。
- **avoid_list**: “单一佛教王国/单一民族/纯信仰/无政治”；“1044已1287蒙古/已贡榜/已英殖民/已缅甸联邦”；“原始/落后/野蛮/专制/封建/文明等级”
- **notes**: W8 席位包（同批）；时点严格1044；真实 event；无 node/failureConditions。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.pagan.bagan**: 是
- **fact.pagan.rice**: 是
- **fact.pagan.sangha**: 是
- **fact.pagan.mongol**: 否
- **fact.pagan.konbaung**: 否
- **fact.pagan.british**: 否
- **actors**（3 项）

## actor.pagan.king
- **id**: actor.pagan.king
- **name**: 王—僧团/贵族/属邦（1044）
- **archetype**: ruling_coalition

### position
- **region**: OZ-05
- **relation_instance_refs**: relation.pagan.rice；relation.pagan.sangha
- **identity**: 1044王/僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **org**: 王—僧团/贵族—属邦
- **resources**: 王/僧团/属邦；水稻/灌溉/属民/徭役；僧团/寺领

### organization
- **type**: 王—僧团/贵族—属邦
- **reach**: 蒲甘/属邦；1044—1287
- **note**: 1044蒲甘/水稻/灌溉/僧团/属邦；后起1287/1752/英；非“单一佛教王国/单一民族”。
- **channels**（2 项）

### 王/僧团/属邦/水稻/灌溉
- **name**: 王/僧团/属邦/水稻/灌溉

### 属民/徭役
- **name**: 属民/徭役
- **exit_options**: 属邦/自治；属民/逃徙/抵抗；后1287蒙古/1752贡榜
- **venues**: venue.pagan.capital
- **demands**: 水稻/灌溉/徭役/属邦；僧团/供奉/寺领/合法性；属邦/贡纳
- **red_lines**: 水稻/灌溉/属民/徭役；僧团/供奉/寺领；属邦/贡纳
- **posture**: 王—僧团—属邦；水稻/灌溉/徭役；条件性；非“单一佛教王国/单一民族”。
- **alliances**: 僧团/长老（供奉/寺领）；属邦/贵族（贡纳）；农民（合作/被组织）
- **rivals**: 属邦/贵族（自治/抵抗）；农民（逃徙/抵抗）；后1287蒙古/1752贡榜/英
- **evidence**（1 项）

### ev.actor.pagan.king
- **id**: ev.actor.pagan.king
- **statement**: 1044王/僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

## actor.pagan.sangha
- **id**: actor.pagan.sangha
- **name**: 僧团/寺院—寺领/经藏（1044）
- **archetype**: intermediary_executor

### position
- **region**: OZ-05
- **relation_instance_refs**: relation.pagan.sangha；relation.pagan.rice
- **identity**: 1044僧团/寺领/王/属邦；条件性。
- **org**: 僧团/寺院—寺领
- **resources**: 僧团/寺院/寺领；戒律/仪式/教育；水稻/租税/条件性

### organization
- **type**: 僧团/寺院—寺领
- **reach**: 蒲甘/伊洛瓦底江/属邦；1044—1287
- **note**: 1044僧团/寺领/王/属邦；非“纯信仰/无政治/无经济/单一佛教王国”。
- **channels**（2 项）

### 僧团/长老/寺院/寺领/戒律
- **name**: 僧团/长老/寺院/寺领/戒律

### 王/属邦/布施
- **name**: 王/属邦/布施
- **exit_options**: 寺领/条件性；僧团内部分歧；后1287蒙古/1752贡榜
- **venues**: venue.pagan.capital
- **demands**: 寺领/戒律；王/属邦/布施；免役/免税
- **red_lines**: 寺领/戒律；僧团/长老/寺院；王/属邦/布施
- **posture**: 僧团/寺院—寺领/经藏—王/属邦；条件性；非“纯信仰/单一佛教王国/无政治/无冲突”。
- **alliances**: 王（供奉/寺领）；属邦/贵族（布施）；农民（布施/租税）
- **rivals**: 王/贵族（寺领/免税）；僧团内部派别；后1287蒙古/1752贡榜
- **evidence**（1 项）

### ev.actor.pagan.sangha
- **id**: ev.actor.pagan.sangha
- **statement**: 1044僧团/寺领/王/属邦；条件性。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

## actor.pagan.people
- **id**: actor.pagan.people
- **name**: 农民/工匠—水稻/灌溉/徭役（1044）
- **archetype**: producer

### position
- **region**: OZ-05
- **relation_instance_refs**: relation.pagan.rice；relation.pagan.sangha
- **identity**: 1044村社/水稻/灌溉/徭役。
- **org**: 农民/工匠—村社/水稻/灌溉
- **resources**: 水稻/灌溉/田亩/村社；妇女/儿童/口述/方言/劳力；徭役/寺领

### organization
- **type**: 农民/工匠—村社
- **reach**: 蒲甘/属邦；1044—1287
- **note**: 农民/工匠/水稻/灌溉/徭役；承担/合作/逃徙/抵抗；非“和谐佛教王国/单一民族”。
- **channels**（2 项）

### 村社/水稻/灌溉
- **name**: 村社/水稻/灌溉

### 徭役/寺领
- **name**: 徭役/寺领
- **exit_options**: 逃徙/流亡；抵抗/起义；入寺/出家
- **venues**: venue.pagan.capital
- **demands**: 水稻/灌溉/徭役/生存；村社/家庭/妇女/儿童；不被夺田/不被重役
- **red_lines**: 水稻/灌溉/生存；村社/家庭；不被重役/不被夺田
- **posture**: 农民/工匠—水稻/灌溉/徭役；承担/合作/逃徙/抵抗；非“和谐佛教王国/单一民族/无冲突”。
- **alliances**: 村社/农民/工匠（互助）；王/僧团（合作/被组织）
- **rivals**: 王/贵族（徭役/夺田）；僧团/寺院（寺领/免税）；后1287蒙古/1752贡榜/英
- **evidence**（1 项）

### ev.actor.pagan.people
- **id**: ev.actor.pagan.people
- **statement**: 1044村社/水稻/灌溉/徭役；条件性；为据证复合。
- **evidence_status**: inferred
- **source_refs**: 蒲甘碑铭/考古；Aung-Thwin 1985；Lieberman 2003
- **relations**（2 项）

## relation.pagan.rice
- **id**: relation.pagan.rice
- **region_id**: OZ-05
- **sector**: 王/僧团/属邦—农民—水稻/灌溉/徭役（1044）
- **type**: 王—僧团—属邦—属民—水稻/灌溉/徭役（并存/条件性）

### fields
- **possession_control**: 田亩/水稻/灌溉/村社；王/僧团/属邦/农民；非“现代产权/和谐王国”。
- **labor_coercion_consent**: 农民/工匠承担水稻/灌溉/徭役；习俗/强制/合作；逃徙/抵抗（条件性）。
- **surplus_extraction**: 租税/贡赋/徭役/兵役/水稻/粮/村社；王/僧团/属邦；条件性。
- **exchange_credit_redistribution**: 水稻/布/盐/孟/骠/若开/掸/中国/云南/贸易；互惠/交换/再分配/条件性。
- **membership_exit**: 村社/属邦/方言；逃徙/流亡/入寺/条件性。
- **legitimation_opposition**: “王/僧团/水稻/灌溉/属邦”与徭役/夺田；合法性与异议；条件性。
- **terms**: 王/僧团/属邦/农民/工匠；水稻/灌溉/徭役/村社；后1287蒙古/1752贡榜/英

### predominance
- **status**: 主导（1044王/僧团/属邦/水稻/灌溉/徭役）；后起1287/1752
- **basis**: 《琉璃宫史》/碑铭；Aung-Thwin/Lieberman。

### coexistence
- **with**: relation.pagan.sangha
- **mode**: 并存/互嵌（王/属民/水稻/灌溉 vs 僧团/寺领）
- **reversal_paths**: 属邦/贵族/自治/抵抗；农民/逃徙/抵抗；后1287蒙古/1752贡榜/英
- **recent_changes**: 1044王/僧团/水稻/灌溉/属邦/徭役；后1287蒙古/1752贡榜/英。

### settlement
- **region**: OZ-05
- **register**: rice_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.pagan.bagan；fact.pagan.rice
- **note**: 期结算示意：水稻/灌溉/农民的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044水稻/灌溉/属民/徭役；争议。

## relation.pagan.sangha
- **id**: relation.pagan.sangha
- **region_id**: OZ-05
- **sector**: 王/属邦—僧团/寺院—寺领/经藏（1044）
- **type**: 王—僧团—寺领/布施（并存/条件性）

### fields
- **possession_control**: 寺领/田亩/寺院/寺奴/供奉/布施；僧团/长老/王/贵族；非“纯信仰/无经济”。
- **labor_coercion_consent**: 寺奴/农民/工匠承担寺领/徭役/布施；僧团/长老/王/贵族；习俗/强制/合作；条件性。
- **surplus_extraction**: 寺领/布施/免税/免役/徭役；僧团/寺院/王/贵族/属邦；条件性。
- **exchange_credit_redistribution**: 布施/供奉/寺领/经藏/仪式/教育/王/属邦；互惠/再分配/条件性。
- **membership_exit**: 僧团/长老/寺院/戒律/入寺/出家/属民/妇女；还俗/逃徙/条件性。
- **legitimation_opposition**: “僧团/寺领/经藏/王”与免税/免役/寺领事实；合法性与异议；条件性。
- **terms**: 王/僧团/寺院/寺领；农民/寺奴/布施；后1287蒙古/1752贡榜/英

### predominance
- **status**: 并存/条件性（1044僧团/寺领/王/属邦）；后起1287/1752
- **basis**: 《琉璃宫史》/碑铭；Aung-Thwin/Lieberman。

### coexistence
- **with**: relation.pagan.rice
- **mode**: 并存/互嵌（僧团/寺领 vs 王/属民/水稻/灌溉）
- **reversal_paths**: 王/贵族/寺领/免税/条件性；僧团内部分歧；后1287蒙古/1752贡榜/英
- **recent_changes**: 1044王/僧团/寺院/寺领/经藏/王/属邦；条件性。

### settlement
- **region**: OZ-05
- **register**: temple_land

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.pagan.bagan；fact.pagan.sangha
- **note**: 期结算示意：僧团/寺领/布施的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044僧团/寺领/王/属邦；争议。
- **institutions**（1 项）

## institution.pagan.monarchy
- **id**: institution.pagan.monarchy
- **type**: 王—僧团—属邦—水稻/灌溉/徭役（1044）
- **carrier**: 王/僧团/长老/贵族/属邦/农民/工匠
- **rules**: 王/僧团/属邦/水稻/灌溉/徭役；僧团/寺领/王/合法性；属邦/自治/贡纳
- **resources**: 水稻/灌溉/农民/工匠；僧团/寺领/经藏；属邦/贡纳
- **venue_refs**: venue.pagan.capital
- **creation_conditions**: fact.pagan.bagan；fact.pagan.rice
- **evidence**（1 项）

### ev.inst.pagan.monarchy
- **id**: ev.inst.pagan.monarchy
- **statement**: 1044王/僧团/寺领/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 王/僧团/属邦以水稻/灌溉/徭役/寺领组织蒲甘
- **who_benefits**: 王/僧团/属邦
- **who_bears**: 农民/寺奴
- **evidence**: 碑铭/《琉璃宫史》；Aung-Thwin/Lieberman。
- **consequence**: 徭役/寺领；农民/工匠承担；合作/逃徙/抵抗/条件性。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以王/僧团/寺领/戒律/属邦/贡纳吸纳贵族/僧团/属邦
- **who_benefits**: 王/僧团/长老/贵族/属邦
- **who_bears**: 农民/寺奴
- **evidence**: 《琉璃宫史》/碑铭。
- **consequence**: 王/僧团/属邦/徭役/寺领；农民承担/被排除（条件性）。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 《琉璃宫史》/碑铭/中国史籍/考古/研究重释1044蒲甘/王/僧团/属邦/单一佛教王国/单一民族
- **who_benefits**: 后世/研究/王朝/周边
- **who_bears**: 农民/寺奴
- **evidence**: 《琉璃宫史》/碑铭；Aung-Thwin/Lieberman。
- **consequence**: 蒲甘/王/僧团/属邦/单一佛教王国/单一民族等重释；争议；不写“单一佛教王国/单一民族”。
- **corruption**（1 项）

#### corruption
- **trigger**: 僧团/寺领/免税/免役/属邦/自治/贵族/夺田/徭役/后1287蒙古/1752贡榜/英
- **who_benefits**: 僧团/寺院/贵族/属邦/后起势力（条件性）
- **who_bears**: 农民/寺奴
- **evidence**: 《琉璃宫史》/碑铭。
- **consequence**: 寺领/免税/免役/属邦/自治/夺田/徭役/后1287蒙古/1752贡榜/英；条件性；争议。
- **notes**: 1044蒲甘；非“单一佛教王国/单一民族”。
- **venues**（1 项）

## venue.pagan.capital
- **id**: venue.pagan.capital
- **name**: 蒲甘—王/僧团/属邦（1044）
- **who_enters**: 王/僧团/长老/贵族；属邦/使者（贡纳）；农民/工匠（间接）
- **procedure**: 王/僧团/属邦/朝议/供奉/寺领/徭役；水稻/灌溉/村社
- **veto_points**: 属邦/贵族/自治/抵抗；僧团/长老/寺领；农民/逃徙/抵抗
- **scope**: 1044王/僧团/水稻/灌溉/属邦/徭役；条件性。

### records_leakage
- **records**: 《琉璃宫史》/碑铭/中国史籍/考古/研究
- **leakage**: 农民/工匠多无自述；经王朝/考古推断；数字为估算
- **active_when**: 1044（蒲甘/王）；后1287蒙古/1752贡榜/英
- **evidence**（1 项）

### ev.venue.pagan.capital
- **id**: ev.venue.pagan.capital
- **statement**: 1044蒲甘/王/僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003
- **notes**: 非“现代议会/单一佛教王国/单一民族”；写具体王/僧团/属邦/水稻/灌溉。
- **traditions**（2 项）

## tradition.pagan.theravada
- **id**: tradition.pagan.theravada
- **local_name**: 僧团/寺院—戒律/经藏/寺领（1044）
- **category**: religion

### provenance
- **period**: 1044—1885（本 pack 取 1044）
- **era_band**: B3
- **year_start**: 1044
- **year_end**: 1885
- **region**: OZ-05

### texts
- **oral**: 僧团/戒律/经藏/口传/诵习/仪式
- **written**: 巴利戒律/碑铭/《琉璃宫史》/研究；Aung-Thwin 1985; Lieberman 2003
- **symbols**: 僧团/寺领/供奉/寺领；王/属邦/水稻/灌溉；后1287蒙古/1752贡榜/英
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；僧团/戒律/经藏/供奉/寺领/条件性
- **carriers**: 王/僧团/属邦；农民/寺奴（条件性）
- **institutions**（1 项）

### 僧团/寺院—戒律/经藏/寺领
- **name**: 僧团/寺院—戒律/经藏/寺领

### status
- **state**: 1044僧团/寺领/供奉/寺领与王/属邦/水稻/灌溉并存；后1287蒙古/1752贡榜/英；非“单一佛教王国/纯信仰/铁板/单一民族”。
- **evidence**: 《琉璃宫史》/碑铭/考古；Aung-Thwin/Lieberman。
- **reinterpretation_evidence**: 1044僧团/寺领/王/属邦；后1287蒙古/1752贡榜/英。；后世/研究重释僧团/寺领/单一佛教王国/单一民族；争议；不写“单一佛教王国/纯信仰/铁板”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: pagan.theravada
- **locale**: 巴利/孟/骠/缅/碑铭/口传（条件性）
- **original**: 僧团/戒律/经藏/寺领
- **translated**: 王/僧团/属邦/供奉/寺领/条件性
- **period**: 1044—1885（后1287/1752/英后）
- **carriers**: 王/僧团/属邦
- **note**: 后世/研究重释；非“单一佛教王国/纯信仰/铁板”。
- **sources**（1 项）

### 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044僧团/寺领/王/属邦；争议。
- **linked_currents**: current.pagan.sangha-order
- **misreadings**: “僧团/寺领”读成“纯信仰/单一佛教王国/单一民族”；1044蒲甘读成“已1287蒙古/已1752贡榜/已英殖民/王朝”

### reachability
- **rarity**: common
- **basis**: 1044年僧团/戒律/经藏/供奉已具；入场即具
- **path**: seat.southeast-asia.pagan-konbaung 1044 初始传统
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **year_window**: 1044；1885

## tradition.pagan.nat-cult
- **id**: tradition.pagan.nat-cult
- **local_name**: 骠/孟/缅—纳特/祖先/精灵/祭祀（1044）
- **category**: ritual_law

### provenance
- **period**: 1044—1885（本 pack 取 1044）
- **era_band**: B3
- **year_start**: 1044
- **year_end**: 1885
- **region**: OZ-05

### texts
- **oral**: 骠/孟/缅/纳特/祖先/精灵/祭祀/口传/习俗/方言；农民/妇女/儿童/王/僧团/口传/仪式
- **written**: 碑铭/《琉璃宫史》/考古/研究
- **symbols**: 纳特/祖先/精灵/祭祀；王/僧团/属邦/水稻/灌溉；后1287蒙古/1752贡榜/英
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity；纳特/祖先/精灵/村社/祭祀/占卜/条件性
- **carriers**: 村社/骠/孟/缅；王/僧团/属邦（条件性）
- **institutions**（1 项）

### 村社—纳特/祖先/精灵/山川/祭祀/占卜
- **name**: 村社—纳特/祖先/精灵/山川/祭祀/占卜

### status
- **state**: 1044纳特/祖先/精灵/祭祀与僧团/王/属邦并存；非“原始/单一信仰/无冲突/铁板”。
- **evidence**: 碑铭/《琉璃宫史》/考古/研究；Aung-Thwin/Lieberman。
- **reinterpretation_evidence**: 1044纳特/祖先/精灵/村社/祭祀/占卜/僧团/王/属民。；后世/研究重释纳特/祭祀/占卜/上座部/单一信仰/原始；争议；不写“原始/单一信仰/铁板”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: pagan.nat-cult
- **locale**: 骠/孟/缅/村社/口传/仪式
- **original**: 纳特/祖先/精灵/祭祀
- **translated**: 王/僧团/属邦/村社/供奉/条件性
- **period**: 1044—1885（后1287/1752/英后）
- **carriers**: 村社/骠/孟/缅
- **note**: 后世/研究重释；条件性；非“原始/单一信仰/铁板”。
- **sources**（1 项）

### 碑铭/《琉璃宫史》/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 碑铭/《琉璃宫史》/考古；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044纳特/祖先/精灵/祭祀；争议。
- **linked_currents**: current.pagan.rice-order；current.pagan.sangha-order
- **misreadings**: “纳特/祖先/精灵/村社/祭祀/占卜”读成“原始/单一信仰/无文化/铁板”；1044蒲甘读成“已1287蒙古/已1752贡榜/已英殖民/单一佛教王国/单一民族”

### reachability
- **rarity**: common
- **basis**: 1044年纳特/祖先/精灵/村社/祭祀/占卜已具；入场即具
- **path**: seat.southeast-asia.pagan-konbaung 1044 初始传统
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **year_window**: 1044；1885
- **currents**（2 项）

## current.pagan.rice-order
- **id**: current.pagan.rice-order

### context
- **region**: OZ-05
- **era**: B3
- **year**: 1044
- **band_id**: B3
- **seat**: seat.southeast-asia.pagan-konbaung
- **society**: 蒲甘/属邦/农民/工匠
- **conditions**: fact.pagan.bagan；fact.pagan.rice
- **carriers**: actor.pagan.king；actor.pagan.people
- **local_name**: 王—僧团—属邦—属民—水稻/灌溉/徭役（1044）
- **gloss**: 1044僧团/水稻/灌溉/属邦/徭役；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。

### claims
- **authority**: 王/僧团/属邦；条件性；非单一王权。
- **obligation**: 农民/工匠承担水稻/灌溉/徭役；逃徙/抵抗。
- **wealth_labor**: 水稻/灌溉/田亩/粮/徭役/农民。
- **family_gender**: 村社/家户/婚姻/妇女/儿童/方言。
- **sacred_ritual**: 僧团/寺领/纳特/祖先/祭祀/占卜。
- **membership**: 王/僧团/属邦/村社/方言；逃徙/入寺。

### derived_from
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 《琉璃宫史》；蒲甘碑铭；中国史籍
- **triggering_facts**: fact.pagan.bagan；fact.pagan.rice
- **linked_traditions**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **carriers**: actor.pagan.king；actor.pagan.sangha；actor.pagan.people
- **organizations**（2 项）

### 王—僧团—属邦/水稻/灌溉
- **name**: 王—僧团—属邦/水稻/灌溉

### 农民—村社/水稻/灌溉
- **name**: 农民—村社/水稻/灌溉
- **institutions**（1 项）

### 王—僧团—属邦—水稻/灌溉/徭役
- **name**: 王—僧团—属邦—水稻/灌溉/徭役
- **channels**（3 项）

### 王/僧团/属邦/水稻/灌溉/徭役
- **name**: 王/僧团/属邦/水稻/灌溉/徭役

### 农民/租税
- **name**: 农民/租税

### 僧团/寺领（条件性）
- **name**: 僧团/寺领（条件性）
- **patrons**（1 项）

### 王/僧团/长老/贵族/属邦
- **name**: 王/僧团/长老/贵族/属邦
- **actions**（3 项）

### 1044王/僧团/水稻/灌溉/属邦
- **name**: 1044王/僧团/水稻/灌溉/属邦

### 农民/水稻/灌溉/承担/逃徙/抵抗
- **name**: 农民/水稻/灌溉/承担/逃徙/抵抗

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **texts_slogans**: 王/僧团/水稻/灌溉/属邦；水稻/灌溉/徭役；后1287蒙古/1752贡榜/英

### stance_to
- **relation**: 王—僧团—属邦—属民—水稻/灌溉/徭役
- **goal**: 支持“1044蒲甘/水稻/灌溉/属邦/徭役”目标（条件性）
- **policy**: 支持 policy.pagan.irrigation（入口）/ policy.pagan.levy（在行）
- **allies**（3 项）

### actor.pagan.king
- **name**: actor.pagan.king

### actor.pagan.sangha（条件性）
- **name**: actor.pagan.sangha（条件性）

### actor.pagan.people（条件性）
- **name**: actor.pagan.people（条件性）
- **opponents**（3 项）

### 属邦/贵族（自治/抵抗）
- **name**: 属邦/贵族（自治/抵抗）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **repression**（1 项）

### repression
- **note**: 徭役/寺领；农民/工匠承担；条件性；非“极权/单一佛教王国/单一民族”。
- **co_optation**（1 项）

### co_optation
- **note**: 以王/僧团/寺领/属邦/贡纳吸纳贵族/僧团/属邦；农民承担/被排除。
- **factions**（3 项）

### 王/僧团/长老/贵族/属邦
- **name**: 王/僧团/长老/贵族/属邦

### 村社
- **name**: 村社

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **recent_evidence**: 1044王/僧团/水稻/灌溉/属邦/徭役。；后1287蒙古/掸邦/东吁/1752贡榜/英。
- **appears_if**: fact.pagan.bagan；fact.pagan.rice

### status
- **state**: 有组织/1044僧团/水稻/灌溉/属邦/徭役：1044即具；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。
- **evidence**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003。
- **sources**（1 项）

### 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **type**: secondary
- **note**: 1044蒲甘/水稻/灌溉/属邦；争议。

### reachability
- **rarity**: common
- **basis**: 1044年入场即具（bagan/rice）
- **path**: seat.southeast-asia.pagan-konbaung 1044 初始思潮
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **year_window**: 1044；1885

## current.pagan.sangha-order
- **id**: current.pagan.sangha-order

### context
- **region**: OZ-05
- **era**: B3
- **year**: 1044
- **band_id**: B3
- **seat**: seat.southeast-asia.pagan-konbaung
- **society**: 蒲甘/王/僧团/寺院/属邦
- **conditions**: fact.pagan.bagan；fact.pagan.sangha
- **carriers**: actor.pagan.sangha；actor.pagan.king
- **local_name**: 僧团/寺院—戒律/经藏/寺领/王/属邦（1044）
- **gloss**: 1044僧团/寺领/王/属邦；条件性；后1287蒙古/1752贡榜/英；非“单一佛教王国/纯信仰/无政治/无经济/单一民族”。

### claims
- **authority**: 僧团/长老/寺院/戒律/经藏/王/属邦；非单一佛教王国/神权。
- **obligation**: 农民/寺奴承担寺领/布施/徭役；条件性。
- **wealth_labor**: 寺领/田亩/供奉/布施/戒律/教育/仪式/水稻/租税。
- **family_gender**: 僧团/寺院/戒律/出家/入寺/妇女/儿童；条件性。
- **sacred_ritual**: 僧团/戒律/经藏/供奉/寺领/纳特/祖先/祭祀。
- **membership**: 僧团/长老/寺院/戒律/入寺/出家/农民/妇女；还俗/逃徙。

### derived_from
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 《琉璃宫史》；蒲甘碑铭；巴利戒律
- **triggering_facts**: fact.pagan.bagan；fact.pagan.sangha
- **linked_traditions**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **carriers**: actor.pagan.sangha；actor.pagan.king；actor.pagan.people
- **organizations**（2 项）

### 僧团/寺院—戒律/经藏/寺领
- **name**: 僧团/寺院—戒律/经藏/寺领

### 王/贵族/属邦—寺领
- **name**: 王/贵族/属邦—寺领
- **institutions**（1 项）

### 僧团/寺院—戒律/经藏/寺领
- **name**: 僧团/寺院—戒律/经藏/寺领
- **channels**（3 项）

### 僧团/长老/寺院/戒律/经藏/寺领
- **name**: 僧团/长老/寺院/戒律/经藏/寺领

### 王/属邦/寺领/布施
- **name**: 王/属邦/寺领/布施

### 纳特/祖先/祭祀/占卜
- **name**: 纳特/祖先/祭祀/占卜
- **patrons**（1 项）

### 王/僧团/属邦
- **name**: 王/僧团/属邦
- **actions**（3 项）

### 1044僧团/寺领/王/属邦
- **name**: 1044僧团/寺领/王/属邦

### 农民/寺奴/布施/供奉
- **name**: 农民/寺奴/布施/供奉

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **texts_slogans**: 僧团/寺领；寺领/布施/王/属邦；后1287蒙古/1752贡榜/英

### stance_to
- **relation**: 王—僧团—寺领/布施
- **goal**: 支持“1044僧团/寺领/王/属邦”目标（条件性）
- **policy**: 支持 policy.pagan.levy（在行）/ policy.pagan.irrigation（入口）
- **allies**（3 项）

### actor.pagan.sangha
- **name**: actor.pagan.sangha

### actor.pagan.king（条件性）
- **name**: actor.pagan.king（条件性）

### 属邦/贵族（条件性）
- **name**: 属邦/贵族（条件性）
- **opponents**（3 项）

### 王/贵族（寺领/免税）
- **name**: 王/贵族（寺领/免税）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **repression**（1 项）

### repression
- **note**: 寺领/布施/免税/免役/徭役/寺奴/农民承担；条件性；非“极权/单一佛教王国/纯信仰”。
- **co_optation**（1 项）

### co_optation
- **note**: 以王/僧团/寺领/戒律/属邦/贡纳吸纳贵族/僧团/属邦；农民承担/被排除。
- **factions**（4 项）

### 僧团/寺院
- **name**: 僧团/寺院

### 王/贵族/属邦
- **name**: 王/贵族/属邦

### 农民/寺奴
- **name**: 农民/寺奴

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **recent_evidence**: 1044僧团/寺领/王/属邦。；后1287蒙古/掸邦/东吁/1752贡榜/英。
- **appears_if**: fact.pagan.bagan；fact.pagan.sangha

### status
- **state**: 有组织/1044僧团/寺领/王/属邦：1044即具；后1287蒙古/1752贡榜/英；非“单一佛教王国/纯信仰/无政治/无经济/单一民族”。
- **evidence**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003。
- **sources**（1 项）

### 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **type**: secondary
- **note**: 1044僧团/寺领/王/属邦；争议。

### reachability
- **rarity**: common
- **basis**: 1044年入场即具（bagan/sangha）
- **path**: seat.southeast-asia.pagan-konbaung 1044 初始思潮
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **year_window**: 1044；1885
- **currentCandidates**（1 项）

## current.pagan.konbaung
- **id**: current.pagan.konbaung

### context
- **region**: OZ-05
- **era**: B5
- **year**: 1752
- **band_id**: B5
- **seat**: seat.southeast-asia.pagan-konbaung
- **society**: 贡榜/雍籍牙/缅甸/英（后）/属邦
- **conditions**: fact.pagan.konbaung
- **carriers**: actor.pagan.king；actor.pagan.people
- **local_name**: 贡榜（1752后）/雍籍牙—军事/财政—属邦—英1824–1885（后）
- **gloss**: 后起条件性/争议：贡榜1752/雍籍牙/缅甸/英1824–1885；约1044未发生；非“必然/单一民族/王朝/英殖民已到”。

### claims
- **authority**: 贡榜/雍籍牙/王/军事/财政；条件性。
- **obligation**: 农民/工匠承担徭役；后起。
- **wealth_labor**: 水稻/灌溉/徭役/属邦。
- **family_gender**: 属民/家户/妇女/儿童。
- **sacred_ritual**: 僧团/寺领/王。
- **membership**: 贡榜/雍籍牙/缅甸/属邦/英（后）；约1044未发生。

### derived_from
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **concept_refs**: term.early.sacred-order；term.early.customary-law
- **text_refs**: 《琉璃宫史》；《缅甸编年史》
- **triggering_facts**: fact.pagan.konbaung
- **linked_traditions**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **carriers**: actor.pagan.king；actor.pagan.people
- **organizations**（1 项）

### 贡榜/雍籍牙/王—军事/财政—属邦
- **name**: 贡榜/雍籍牙/王—军事/财政—属邦
- **institutions**（1 项）

### 贡榜/雍籍牙—军事/财政—属邦
- **name**: 贡榜/雍籍牙—军事/财政—属邦
- **channels**（2 项）

### 贡榜/雍籍牙/王/军事/财政/属邦/徭役
- **name**: 贡榜/雍籍牙/王/军事/财政/属邦/徭役

### 英1824–1885（后）
- **name**: 英1824–1885（后）
- **patrons**（1 项）

### 贡榜/雍籍牙/王
- **name**: 贡榜/雍籍牙/王
- **actions**（2 项）

### 1752贡榜/雍籍牙/缅甸/英（后）
- **name**: 1752贡榜/雍籍牙/缅甸/英（后）

### 农民/徭役
- **name**: 农民/徭役
- **texts_slogans**: 贡榜1752/雍籍牙/军事/财政/属邦；英1824–1885（后）；约1044未发生；非“必然/单一民族/王朝”

### stance_to
- **relation**: 贡榜/雍籍牙/王—属邦—徭役
- **goal**: 后起条件性/争议；1044不适用
- **policy**: 后贡榜1752/英；1044 blocked（fact.pagan.konbaung=false）
- **allies**（2 项）

### actor.pagan.king（后）
- **name**: actor.pagan.king（后）

### 僧团（后）
- **name**: 僧团（后）
- **opponents**（3 项）

### 属邦/贵族（后）
- **name**: 属邦/贵族（后）

### 农民（抵抗/后）
- **name**: 农民（抵抗/后）

### 英1824–1885（后）
- **name**: 英1824–1885（后）
- **repression**（1 项）

### repression
- **note**: 约1044未发生；1752贡榜/军事/财政/徭役/属邦/英（后）；条件性；非“必然/单一民族/王朝”。
- **co_optation**（1 项）

### co_optation
- **note**: 以军事/财政/属邦/贡纳/僧团/供奉吸纳贵族/属邦/僧团/属民；约1044未发生。
- **factions**（4 项）

### 贡榜/雍籍牙/王/军事/财政
- **name**: 贡榜/雍籍牙/王/军事/财政

### 属邦/贵族
- **name**: 属邦/贵族

### 农民
- **name**: 农民

### 英（后）
- **name**: 英（后）
- **recent_evidence**: 后：1752贡榜/雍籍牙/缅甸/英（后）；约1044未发生（fact.pagan.konbaung=false）。
- **appears_if**: fact.pagan.konbaung
- **cannot_if**: fact.pagan.british

### status
- **state**: 候选/后续（fact.pagan.konbaung=false at 1044）：贡榜1752/雍籍牙/缅甸/英；1044未发生；非“必然/单一民族/王朝”。
- **evidence**: 《琉璃宫史》/《缅甸编年史》；Lieberman 2003。
- **sources**（1 项）

### 《琉璃宫史》/《缅甸编年史》；Lieberman 2003
- **label**: 《琉璃宫史》/《缅甸编年史》；Lieberman 2003
- **type**: secondary
- **note**: 后：贡榜1752/英；1044未发生；争议。

### reachability
- **rarity**: uncommon
- **basis**: 后起（1752后）；fact.pagan.konbaung=false at 1044
- **path**: seat.southeast-asia.pagan-konbaung 1044 候选（未发生）
- **seat_refs**: seat.southeast-asia.pagan-konbaung
- **year_window**: 1752；1885
- **notes**: 候选；1044不主动/不可用；fact.pagan.konbaung=false。
- **programs**（2 项）

## programs
- **program_id**: program.pagan.rice
- **emic_name**: 王—僧团—属邦—属民—水稻/灌溉/徭役（1044）
- **gloss**: 1044王/僧团/水稻/灌溉/属邦/徭役；农民/工匠承担；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。
- **source_current_refs**: current.pagan.rice-order
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 1044王/僧团/水稻/灌溉/属邦/徭役。
- **status**: organized
- **claims**: 王/僧团/属邦/水稻/灌溉/徭役（1044即具）；后1287蒙古/1752贡榜/英
- **goals**（2 项）

### goals
- **claim**: 水稻/灌溉/徭役/属邦/秩序（1044）
- **priority**: high
- **note**: 现实目标；非“单一佛教王国/单一民族”。

### goals
- **claim**: 后1287蒙古/1752贡榜/英
- **priority**: medium
- **note**: 后起/争议。
- **means**: 王/僧团/属邦/水稻/灌溉/徭役；僧团/寺领/戒律（条件性）

### timetable
- **order**: 1044王/僧团/水稻/灌溉/属邦/徭役；后1287蒙古/掸邦/东吁/1752贡榜/英
- **horizons**（3 项）

#### horizons
- **year**: 1044
- **note**: 蒲甘/王入场

#### horizons
- **year**: 1287
- **note**: 蒙古（后）

#### horizons
- **year**: 1752
- **note**: 贡榜（后）
- **note**: 非自动/非“单一佛教王国/单一民族/必然”。
- **supporters**（3 项）

### actor.pagan.king
- **name**: actor.pagan.king

### actor.pagan.sangha（条件性）
- **name**: actor.pagan.sangha（条件性）

### actor.pagan.people（条件性）
- **name**: actor.pagan.people（条件性）
- **bearers**: 王/僧团/属邦/农民/工匠
- **organizations**（1 项）

### 王—僧团—属邦/水稻/灌溉/徭役
- **name**: 王—僧团—属邦/水稻/灌溉/徭役
- **patrons**（1 项）

### 王/僧团/长老/贵族/属邦
- **name**: 王/僧团/长老/贵族/属邦
- **beneficiaries**: 王/僧团/属邦（条件性）
- **burden_bearers**: 农民/寺奴
- **opponents**（3 项）

### 属邦/贵族（自治/抵抗）
- **name**: 属邦/贵族（自治/抵抗）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **rivals**（2 项）

### 属邦/贵族（自治）
- **name**: 属邦/贵族（自治）

### 后1287蒙古/1752贡榜
- **name**: 后1287蒙古/1752贡榜

### relations_to_RGP
- **R**: relation.pagan.rice；relation.pagan.sangha
- **G**: goal.pagan.order
- **P**: policy.pagan.irrigation；policy.pagan.levy

### conditions
- **appears_if**: fact.pagan.bagan；fact.pagan.rice
- **note**: 1044即具条件；后1287蒙古/1752贡榜/英。
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

### provenance
- **period**: 1044—1885（本 pack 取 1044）
- **era_band**: B3
- **year_start**: 1044
- **year_end**: 1885
- **region**: OZ-05
- **notes**: 非“单一佛教王国/单一民族”；写具体王/僧团/属邦/水稻/灌溉。

## programs
- **program_id**: program.pagan.sangha
- **emic_name**: 王—僧团/寺院—寺领/戒律（1044）
- **gloss**: 1044王/僧团/寺领/属邦；条件性；后1287蒙古/1752贡榜/英；非“单一佛教王国/纯信仰/无政治/无经济/单一民族”。
- **source_current_refs**: current.pagan.sangha-order
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 1044僧团/寺领/王/属邦/条件性。
- **status**: organized
- **claims**: 僧团/寺领/王/属邦（1044即具）；后1287蒙古/1752贡榜/英
- **goals**（2 项）

### goals
- **claim**: 僧团/寺领/王/合法性（1044）
- **priority**: high
- **note**: 现实目标；非“单一佛教王国/纯信仰/铁板”。

### goals
- **claim**: 后1287蒙古/1752贡榜/英
- **priority**: medium
- **note**: 后起/争议。
- **means**: 僧团/寺领；王/属邦/布施/免税/免役（条件性）

### timetable
- **order**: 1044僧团/寺领/王/属邦；后1287蒙古/掸邦/东吁/1752贡榜/英
- **horizons**（3 项）

#### horizons
- **year**: 1044
- **note**: 僧团/王/属邦入场

#### horizons
- **year**: 1287
- **note**: 蒙古（后）

#### horizons
- **year**: 1752
- **note**: 贡榜（后）
- **note**: 非自动/非“单一佛教王国/纯信仰/单一民族/王朝/必然”。
- **supporters**（3 项）

### actor.pagan.sangha
- **name**: actor.pagan.sangha

### actor.pagan.king（条件性）
- **name**: actor.pagan.king（条件性）

### actor.pagan.people（条件性）
- **name**: actor.pagan.people（条件性）
- **bearers**: 僧团/寺院/王/贵族/属邦/农民/寺奴
- **organizations**（1 项）

### 僧团/寺院—戒律/经藏/寺领
- **name**: 僧团/寺院—戒律/经藏/寺领
- **patrons**（1 项）

### 王/僧团/属邦
- **name**: 王/僧团/属邦
- **beneficiaries**: 僧团/寺院/王/贵族/属邦（条件性）
- **burden_bearers**: 农民/寺奴
- **opponents**（3 项）

### 王/贵族（寺领/免税）
- **name**: 王/贵族（寺领/免税）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **rivals**（2 项）

### 僧团内部派别
- **name**: 僧团内部派别

### 王/贵族（条件性）
- **name**: 王/贵族（条件性）

### relations_to_RGP
- **R**: relation.pagan.sangha；relation.pagan.rice
- **G**: goal.pagan.order
- **P**: policy.pagan.levy；policy.pagan.irrigation

### conditions
- **appears_if**: fact.pagan.bagan；fact.pagan.sangha
- **note**: 1044即具条件；后1287蒙古/1752贡榜/英。
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

### provenance
- **period**: 1044—1885（本 pack 取 1044）
- **era_band**: B3
- **year_start**: 1044
- **year_end**: 1885
- **region**: OZ-05
- **notes**: 非“单一佛教王国/纯信仰”；写具体僧团/寺领/王/属邦。
- **goalClusters**（1 项）

## goal.pagan.order
- **id**: goal.pagan.order
- **seat_ref**: seat.southeast-asia.pagan-konbaung
- **statement**: 1044年以王—僧团—属邦—水稻/灌溉/徭役组织蒲甘；实际有农民/寺奴承担；后1287蒙古/1752贡榜/英1824–1885为后条件；不写“单一佛教王国/单一民族”。

### genealogy
- **program_refs**: program.pagan.rice；program.pagan.sangha
- **current_refs**: current.pagan.rice-order；current.pagan.sangha-order
- **tradition_refs**: tradition.pagan.theravada；tradition.pagan.nat-cult
- **coalition_interests**: 王/僧团/属邦：王—僧团—属邦/水稻/灌溉/徭役/供奉/寺领；农民/工匠：生存/水稻/灌溉/村社/徭役/逃徙/抵抗；后1287蒙古/1752贡榜/英：后起/条件性
- **dependencies**: 王/僧团/属邦/水稻/灌溉/徭役；僧团/寺领/戒律/王；后1287蒙古/1752贡榜/英
- **external_pressures**: 属邦/贵族/自治/抵抗；后1287蒙古/1752贡榜/英
- **path_dependencies**: 1044王/僧团/水稻/灌溉/属邦；后1287蒙古/掸邦/东吁/1752贡榜/英
- **supporters**（3 项）

### actor.pagan.king
- **name**: actor.pagan.king

### actor.pagan.sangha（条件性）
- **name**: actor.pagan.sangha（条件性）

### actor.pagan.people（条件性）
- **name**: actor.pagan.people（条件性）
- **payers**（2 项）

### actor.pagan.people（农民/寺奴）
- **name**: actor.pagan.people（农民/寺奴）

### 村社
- **name**: 村社
- **opponents**（3 项）

### 属邦/贵族（自治/抵抗）
- **name**: 属邦/贵族（自治/抵抗）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后1287蒙古/1752贡榜/英
- **name**: 后1287蒙古/1752贡榜/英
- **promise**: 1044年以王—僧团—属邦—水稻/灌溉/徭役组织蒲甘；实际有农民/寺奴承担；不写“单一佛教王国/单一民族”。
- **criteria**（3 项）

### criteria
- **criterion**: 王/僧团/属邦/水稻/灌溉/徭役是否维持
- **test**: fact.pagan.bagan；fact.pagan.rice

### criteria
- **criterion**: 僧团/寺领/戒律是否维持
- **test**: fact.pagan.bagan；fact.pagan.sangha

### criteria
- **criterion**: 后1287蒙古/1752贡榜/英（条件性）
- **test**: fact.pagan.mongol；fact.pagan.konbaung；fact.pagan.british
- **horizon**: 1044—1885（蒲甘—贡榜）；后1287蒙古/1752贡榜/英；条件性/争议
- **tensions**: 王/僧团 vs 属邦/贵族（自治/贡纳）；农民/工匠 vs 徭役；僧团/寺领 vs 王/贵族（免税/供奉）；后1287蒙古/1752贡榜/英后起/争议
- **test_state**: untested
- **reinterpretation_options**: “王/僧团/水稻/灌溉/属邦”可被重释（单一佛教王国/单一民族）；反对“单一佛教王国/单一民族”；“后1287蒙古/1752贡榜/英”可被重释；争议/后起

### deviation_cost
- **coalition**: 王/僧团/属邦/农民/工匠离心/分权/逃徙
- **current**: 王—僧团—属邦/水稻/灌溉/徭役正当性受损
- **note**: 失信/偏离会削弱僧团/水稻/灌溉/属邦/徭役；不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.pagan.order
- **id**: ev.goal.pagan.order
- **statement**: 1044王/僧团/水稻/灌溉/属邦/徭役；后1287蒙古/1752贡榜/英；条件性/争议。
- **evidence_status**: debated
- **source_refs**: 《琉璃宫史》；碑铭/考古；Aung-Thwin 1985；Lieberman 2003
- **notes**: W8 单 claim 顶层；criteria 含结构化 test；1044入场；后1287蒙古/1752贡榜/英；不写“单一佛教王国/单一民族”。
- **policyTemplates**（2 项）

## policy.pagan.irrigation
- **id**: policy.pagan.irrigation
- **domain**: land
- **name**: 王—僧团—属邦—属民—水稻/灌溉/徭役（1044）
- **proposed_by**: actor.pagan.king
- **forum_requirements**: venue.pagan.capital
- **executors**: actor.pagan.king；actor.pagan.sangha
- **clauses**: 1044王/僧团/属邦/水稻/灌溉/徭役；1044即具；条件性；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。

### payments
- **who_pays**: actor.pagan.people（农民/工匠）
- **who_benefits**: actor.pagan.king；actor.pagan.sangha（条件性）
- **unaccounted**: 农民/寺奴；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 1044水稻/灌溉/属民/徭役已具；入口可行。
- **distortion_directions**: 属邦/贵族/自治/抵抗；农民/逃徙/抵抗；后1287蒙古/1752贡榜/英
- **conditions**: fact.pagan.bagan；fact.pagan.rice
- **if_no_action**: 不灌溉/不置渠/不征租税/不行徭役：水稻/灌溉/属民/徭役更弱；属邦/贵族/后1287蒙古/1752贡榜/英/条件性；不是“单一佛教王国/单一民族/必然”。
- **reversibility**: 可逆性中等：水稻/灌溉/属民/徭役可调整；后1287蒙古/1752贡榜/英改变。
- **variants**: 1044蒲甘/水稻/灌溉/属民/徭役（本模板）；后1287蒙古/1752贡榜/英
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 1044王/僧团/水稻/灌溉/属邦
- **outcome**: 水稻/灌溉/徭役/属邦维持/条件性；农民/工匠承担；争议；非“单一佛教王国/单一民族”。
- **outcome_class**: mixed
- **sources**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-05
- **register**: rice_grain
- **op**: add
- **value**: 150
- **unit**: 石（稻米/租税，试点估算）

### applies_if
- **regions**: OZ-05
- **era_bands**: B3
- **years**: 1044；1287
- **facts**: fact.pagan.bagan；fact.pagan.rice
- **note**: 1044—1287；入口1044即可行。
- **sources**（1 项）

### 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044蒲甘/水稻/灌溉/属邦；争议。

### execution
- **executor**: actor.pagan.king
- **requires**: fact.pagan.bagan；fact.pagan.rice
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-05
- **register**: rice_grain
- **op**: add
- **value**: 150
- **unit**: 石（稻米/租税，试点估算）
- **note**: 1044蒲甘/水稻/灌溉/属邦/徭役；试点估算，待校准。

## policy.pagan.levy
- **id**: policy.pagan.levy
- **domain**: tax_corvee
- **name**: 王—属邦—徭役—寺领（1044 在行）
- **proposed_by**: actor.pagan.king
- **forum_requirements**: venue.pagan.capital
- **executors**: actor.pagan.king；actor.pagan.sangha
- **clauses**: 1044王/僧团/属邦/徭役/寺领；1044在行；条件性；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。

### payments
- **who_pays**: actor.pagan.people（农民/工匠）
- **who_benefits**: actor.pagan.king；actor.pagan.sangha（条件性）
- **unaccounted**: 农民/寺奴；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 1044徭役/寺领已具；在行。
- **distortion_directions**: 属邦/贵族/自治；僧团/寺领/免税；农民/逃徙/抵抗；后1287蒙古/1752贡榜/英
- **conditions**: fact.pagan.bagan；fact.pagan.sangha
- **if_no_action**: 不租税/不徭役/不兵役/不供奉：王/僧团/属邦/徭役/寺领更弱；属邦/贵族/后1287蒙古/1752贡榜/英/条件性；不是“单一佛教王国/单一民族/必然”。
- **reversibility**: 可逆性中等：徭役/寺领可调整；后1287蒙古/1752贡榜/英改变。
- **variants**: 1044蒲甘/徭役/寺领（在行）；后1287蒙古/1752贡榜/英
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 1044王/僧团/属邦/水稻/灌溉/徭役/寺领
- **outcome**: 徭役/寺领维持/条件性；农民/寺奴承担；争议；非“单一佛教王国/单一民族”。
- **outcome_class**: mixed
- **sources**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 2
- **unit**: 处（寺领，试点估算）

### applies_if
- **regions**: OZ-05
- **era_bands**: B3
- **years**: 1044；1287
- **facts**: fact.pagan.bagan；fact.pagan.sangha
- **note**: 1044—1287；在行模板（不与入口同 policyRef）。
- **sources**（1 项）

### 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044僧团/寺领/王/属邦；争议。

### execution
- **executor**: actor.pagan.sangha
- **requires**: fact.pagan.bagan；fact.pagan.sangha
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 2
- **unit**: 处（寺领，试点估算）
- **note**: 1044僧团/寺领/王/属邦；试点估算，待校准。
- **policies**（1 项）

## clause.pagan.levy
- **id**: clause.pagan.levy
- **clauseId**: clause.pagan.levy
- **policyRef**: policy.pagan.levy
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 1044
- **proposedBy**: actor.pagan.king
- **forum**: venue.pagan.capital
- **executors**: actor.pagan.sangha；actor.pagan.king
- **program_refs**: program.pagan.sangha；program.pagan.rice
- **evidence_refs**: ev.clause.pagan.levy

### execution
- **executor**: actor.pagan.sangha
- **requires**: fact.pagan.bagan；fact.pagan.sangha
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 1
- **unit**: 处（寺领，试点估算）
- **note**: 1044僧团/寺领/王/属邦；试点估算，待校准。
- **obligations**（1 项）

## obligation.pagan.corvee
- **id**: obligation.pagan.corvee
- **instance**: relation.pagan.rice
- **type**: 水稻/灌溉/徭役（农民/工匠—王/僧团/属邦）
- **terms**: 农民/工匠向王/僧团/属邦承担水稻/灌溉/徭役/寺领；习俗/强制/合作并存；逃徙/抵抗/条件性；不是“自由平等/和谐王国/单一民族”。
- **status**: active
- **addedYear**: 1044
- **executor**: actor.pagan.people

### execution
- **executor**: actor.pagan.people
- **requires**: fact.pagan.bagan；fact.pagan.rice
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-05
- **register**: rice_grain
- **op**: add
- **value**: 60
- **unit**: 石（稻米/租税，试点估算）
- **note**: 1044农民/工匠/水稻/灌溉/徭役；试点估算，待校准。

### consequence
- **note**: 拖欠/逃避→徭役/水稻/灌溉/逃徙/抵抗；农民/工匠承担；条件性，无固定数值。
- **evidence_refs**: ev.obligation.pagan.corvee
- **outcomes**（1 项）

## outcome.pagan.1044
- **id**: outcome.pagan.1044
- **who_orders**（1 项）

### 王/僧团/长老/贵族/属邦
- **name**: 王/僧团/长老/贵族/属邦
- **who_executes**（2 项）

### 王/僧团/属邦/农民/工匠
- **name**: 王/僧团/属邦/农民/工匠

### 农民/工匠（间接/承担）
- **name**: 农民/工匠（间接/承担）
- **who_bears**（2 项）

### 农民/寺奴
- **name**: 农民/寺奴

### 属邦/村社底层（条件性）
- **name**: 属邦/村社底层（条件性）
- **harms**: 水稻/灌溉/徭役/村社/属民；寺领/免税/免役；农民/工匠承担；后1287蒙古/1752贡榜/英；争议

### magnitude
- **basis**: 1044蒲甘/水稻/灌溉/属邦/户/口/徭役无确数；碑铭/编年/考古/研究不足以定确数；数字为约数/争议/试点估算。
- **note**: 1044水稻/灌溉/属邦/徭役规模均无确数；不写死具体数值。
- **distribution**: 王/僧团/属邦/条件性得利；农民/寺奴承担；后1287蒙古/1752贡榜/英/条件性；争议。
- **text_concise**: 1044蒲甘—王/僧团—属邦—水稻/灌溉/徭役；农民/工匠承担；后1287蒙古/1752贡榜/英；争议；非“单一佛教王国/单一民族”。
- **text_explicit**: 1044年王—僧团/寺院—属邦—水稻/灌溉/徭役/寺领；后1287蒙古/掸邦/东吁/1752贡榜/英1824–1885；王/僧团/属邦得利/条件性；农民/寺奴承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: change_register；set_flag
- **sources**（1 项）

### 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044蒲甘/水稻/灌溉/属邦/徭役；争议。
- **contestation**（1 项）

### contestation
- **note**: 1044蒲甘/王/僧团/水稻/灌溉/属邦/后1287蒙古/1752贡榜/英/单一佛教王国/单一民族/年代与规模有争议；不同史料（《琉璃宫史》/碑铭/中国史籍/考古）立场不同；争议。

### memory
- **note**: 《琉璃宫史》/碑铭/中国史籍/考古/后世研究记1044僧团/水稻/灌溉/属邦；后1287蒙古/1752贡榜/英；农民/妇女/儿童多经他者记录。

### accounting
- **counted**: 王/僧团/长老/贵族/属邦；水稻/灌溉/徭役/寺领；后1287蒙古/1752贡榜/英
- **uncounted**: 农民/寺奴；被夺田者/被重役者/底层；后1287蒙古/1752贡榜/英被波及者/底层
- **facts**（6 项）

## fact.pagan.bagan
- **id**: fact.pagan.bagan
- **region_id**: OZ-05
- **domain**: 蒲甘—王/僧团/属邦—水稻/灌溉（1044）
- **aspect**: 合
- **statement**: 1044年王/僧团/水稻/灌溉/属邦/徭役；后1287蒙古/1752贡榜/英；非“单一佛教王国/单一民族”。
- **evidence**: 《琉璃宫史》/蒲甘碑铭/中国史籍/考古；Aung-Thwin 1985; Lieberman 2003。
- **carrier**: actor.pagan.king；actor.pagan.sangha；actor.pagan.people
- **constraint**: 1044僧团/属邦/水稻/灌溉；后1287蒙古/1752贡榜/英；条件性。

### trend
- **direction**: stable
- **evidence**: 1044僧团/水稻/灌溉/属邦；后起/争议。
- **valid_from**: 1044
- **valid_to**: 1885
- **sources**（1 项）

### 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044僧团/属邦；争议。

## fact.pagan.rice
- **id**: fact.pagan.rice
- **region_id**: OZ-05
- **domain**: 水稻/灌溉/属民/徭役（1044）
- **aspect**: 合
- **statement**: 1044年蒲甘/伊洛瓦底江/敏建/皎克西/水稻/灌溉/渠/农民/工匠/徭役；条件性；非“和谐佛教王国/水利专制/单一民族”。
- **evidence**: 蒲甘碑铭/考古/《琉璃宫史》；Aung-Thwin 1985; Lieberman 2003。
- **carrier**: actor.pagan.king；actor.pagan.people
- **constraint**: 1044水稻/灌溉/属民/徭役；后1287蒙古/1752贡榜/英；条件性。

### trend
- **direction**: stable
- **evidence**: 1044水稻/灌溉/属民/徭役；条件性。
- **valid_from**: 1044
- **valid_to**: 1287
- **sources**（1 项）

### 蒲甘碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 蒲甘碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044水稻/灌溉/属民/徭役；争议。

## fact.pagan.sangha
- **id**: fact.pagan.sangha
- **region_id**: OZ-05
- **domain**: 僧团/寺领（1044）
- **aspect**: 合
- **statement**: 1044年僧团/寺领/王/属邦；条件性；非“纯信仰/单一佛教王国”。
- **evidence**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003。
- **carrier**: actor.pagan.sangha；actor.pagan.king；actor.pagan.people
- **constraint**: 1044僧团/寺领/王/属邦；后1287蒙古/1752贡榜/英；条件性。

### trend
- **direction**: stable
- **evidence**: 1044僧团/寺领/王/属邦；条件性。
- **valid_from**: 1044
- **valid_to**: 1885
- **sources**（1 项）

### 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **label**: 《琉璃宫史》/碑铭/考古；Aung-Thwin 1985; Lieberman 2003
- **note**: 1044僧团/寺领；争议。

## fact.pagan.mongol
- **id**: fact.pagan.mongol
- **region_id**: OZ-05
- **domain**: 1287蒙古/元/掸邦/东吁（后/条件性）
- **aspect**: 合
- **statement**: 后起条件性（1287后）：蒙古/元/掸邦/东吁/蒲甘衰落；约1044未发生（false）；非“必然/单一民族/王朝/已发生”。
- **evidence**: 《琉璃宫史》/中国史籍/研究；Lieberman 2003。
- **carrier**: actor.pagan.king；actor.pagan.people
- **constraint**: fact.pagan.mongol=false at 1044；后起（1287后）/条件性/争议；1044不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.pagan.mongol=false at 1044；后起（1287后）。
- **valid_from**: 1287
- **valid_to**: 1885
- **sources**（1 项）

### 《琉璃宫史》/中国史籍；Lieberman 2003
- **label**: 《琉璃宫史》/中国史籍；Lieberman 2003
- **note**: 后：1287蒙古/元/掸邦/东吁；1044未发生；争议。

## fact.pagan.konbaung
- **id**: fact.pagan.konbaung
- **region_id**: OZ-05
- **domain**: 1752贡榜/雍籍牙/缅甸/英（后/条件性）
- **aspect**: 合
- **statement**: 后起条件性（1752后）：贡榜/雍籍牙/缅甸/英1824–1885；约1044未发生（false）；非“必然/单一民族/王朝/已发生”。
- **evidence**: 《琉璃宫史》/《缅甸编年史》/研究；Lieberman 2003。
- **carrier**: actor.pagan.king；actor.pagan.people
- **constraint**: fact.pagan.konbaung=false at 1044；后起（1752后）/条件性/争议；1044不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.pagan.konbaung=false at 1044；后起（1752后）。
- **valid_from**: 1752
- **valid_to**: 1885
- **sources**（1 项）

### 《琉璃宫史》/《缅甸编年史》；Lieberman 2003
- **label**: 《琉璃宫史》/《缅甸编年史》；Lieberman 2003
- **note**: 后：1752贡榜/英；1044未发生；争议。

## fact.pagan.british
- **id**: fact.pagan.british
- **region_id**: OZ-05
- **domain**: 英1824–1885/缅甸/殖民（后/条件性）
- **aspect**: 安
- **statement**: 后起条件性（1824–1885）：英/缅甸/殖民/贡榜衰落；约1044未发生（false）；非“必然/单一民族/王朝/已发生”。
- **evidence**: 《缅甸编年史》/研究；Lieberman 2003。
- **carrier**: actor.pagan.king；actor.pagan.people
- **constraint**: fact.pagan.british=false at 1044；后起（1824–1885）/条件性/争议；1044不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.pagan.british=false at 1044；后起（1824–1885）。
- **valid_from**: 1824
- **valid_to**: 1948
- **sources**（1 项）

### 《缅甸编年史》；Lieberman 2003
- **label**: 《缅甸编年史》；Lieberman 2003
- **note**: 后：英1824–1885/缅甸/殖民；1044未发生；争议。
- **registers**（2 项）

## registers
- **region**: OZ-05
- **register**: rice_grain
- **value**: 0
- **unit**: 石（稻米/租税，试点估算）
- **year**: 1044
- **basis**: 王/僧团/属邦/水稻/灌溉/徭役；数字为试点估算
- **note**: 水稻/租税领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。

## registers
- **region**: OZ-05
- **register**: temple_land
- **value**: 0
- **unit**: 处（寺领，试点估算）
- **year**: 1044
- **basis**: 僧团/寺院/寺领/王/属邦；数字为试点估算
- **note**: 寺领领域量登记；入口0；政策/流量/事件叠加；非固定加成，待校准。
- **flows**（2 项）

## flow.pagan.rice
- **id**: flow.pagan.rice
- **region**: OZ-05
- **register**: rice_grain
- **op**: add
- **value**: 200
- **unit**: 石（稻米/租税，试点估算）
- **requires**: fact.pagan.bagan；fact.pagan.rice
- **startYear**: 1044
- **endYear**: 1885
- **note**: 以1044蒲甘/水稻/灌溉/属民/徭役为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

## flow.pagan.temple
- **id**: flow.pagan.temple
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 3
- **unit**: 处（寺领，试点估算）
- **requires**: fact.pagan.bagan；fact.pagan.sangha
- **startYear**: 1044
- **endYear**: 1885
- **note**: 以1044僧团/寺院/寺领/王/属邦为基础的年度领域量流量；条件性；非固定加成；试点估算，待校准。
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003
- **events**（2 项）

## event.pagan.anawrahta-1044
- **id**: event.pagan.anawrahta-1044
- **name**: 1044 王即位—僧团
- **summary**: 1044年王—僧团/长老—属邦—水稻/灌溉/徭役；条件性/争议；非“单一佛教王国/单一民族”。

### trigger
- **appears_if**: fact.pagan.bagan
- **windowYears**: 1
- **once**: 是
- **severity**: minor
- **ignorable**: 是
- **options**（2 项）

### patronize-sangha
- **id**: patronize-sangha
- **label**: 供奉僧团/寺领/经藏（1044）
- **text**: 1044王向僧团/长老/寺院供奉/寺领/经藏，归入 temple_land（+3 处，试点估算）。
- **executor**: actor.pagan.king
- **conditions**: fact.pagan.bagan；fact.pagan.sangha
- **effects**（1 项）

#### effects
- **hook**: change_register

##### params
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 3
- **unit**: 处（寺领，试点估算）

#### H
- **who_orders**: 1044王
- **who_executes**: 王/僧团/长老/寺院
- **who_bears**: 农民/寺奴；属邦/村社
- **harms**: 寺领/布施/徭役；农民/工匠承担
- **text_concise**: 1044王供奉僧团/寺领；temple_land +3 处；农民/工匠承担。
- **text_explicit**: 1044年王向僧团/寺院供奉/寺领/经藏，归入 temple_land（+3 处，试点估算）；王/僧团/长老/寺院得利/条件性；农民/寺奴承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: change_register
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003

### consolidate-rice
- **id**: consolidate-rice
- **label**: 固蒲甘/水稻/灌溉/属民—租税（记录在案）
- **text**: 固蒲甘/水稻/灌溉/属民/租税，不额外供奉（记录在案）。
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: pagan.event.consolidate-rice
- **value**: 是

#### H
- **who_orders**: 1044王
- **who_executes**: 王/僧团/属邦
- **who_bears**: 农民/工匠；属邦/村社
- **harms**: 水稻/灌溉/徭役；农民/工匠承担
- **text_concise**: 1044王固蒲甘/水稻/灌溉/属民/租税；农民/工匠承担。
- **text_explicit**: 1044年王固蒲甘/水稻/灌溉/属民/租税，不额外供奉（记录在案）；王/僧团/属邦得利/条件性；农民/工匠承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: set_flag
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985

### defaultOutcome
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: pagan.event.anawrahta-ignored
- **value**: 是

#### H
- **who_orders**: 1044王
- **who_executes**: 王/僧团/属邦
- **who_bears**: 农民/工匠；属邦/村社
- **harms**: 未供奉/未固/水稻/灌溉/徭役/受阻；农民/工匠承担
- **text_concise**: 1044王未供奉/未固蒲甘；水稻/灌溉/徭役受阻；农民/工匠承担。
- **text_explicit**: 1044年王未供奉/未固蒲甘/水稻/灌溉/属民/租税；王/僧团/属邦得利/条件性；农民/工匠承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: set_flag
- **evidence_refs**: 《琉璃宫史》/碑铭；Lieberman 2003
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003；Than Tun

## event.pagan.sangha-patronage-1044
- **id**: event.pagan.sangha-patronage-1044
- **name**: 1044后 蒲甘寺领渐成—僧团/王供奉（阈值事件）
- **summary**: 阈值：temple_land 连续2年≥6处（入口0＜6不触发）；灌溉/供奉使寺领渐成→僧团/王/属邦/农民/工匠；条件性/争议；非“单一佛教王国/单一民族”。

### trigger
- **appears_if**: fact.pagan.bagan；fact.pagan.sangha
- **thresholds**（1 项）

#### thresholds
- **register**: temple_land
- **region**: OZ-05
- **op**: gte
- **value**: 6
- **years**: 2
- **windowYears**: 1
- **once**: 是
- **severity**: minor
- **ignorable**: 是
- **options**（2 项）

### endow-monastery
- **id**: endow-monastery
- **label**: 施寺领/供奉僧团（约1044后）
- **text**: 王/贵族向僧团施寺领/供奉，归入 temple_land（+2 处，试点估算）。
- **executor**: actor.pagan.sangha
- **conditions**: fact.pagan.bagan；fact.pagan.sangha
- **effects**（1 项）

#### effects
- **hook**: change_register

##### params
- **region**: OZ-05
- **register**: temple_land
- **op**: add
- **value**: 2
- **unit**: 处（寺领，试点估算）

#### H
- **who_orders**: 1044后蒲甘王/贵族
- **who_executes**: 王/僧团/寺院
- **who_bears**: 农民/工匠/寺奴；属邦/村社
- **harms**: 寺领/供奉/徭役；农民/工匠承担
- **text_concise**: 1044后王/贵族施寺领/供奉僧团；temple_land +2 处；农民/工匠承担。
- **text_explicit**: 1044年后蒲甘王/贵族向僧团施寺领/供奉/经藏，归入 temple_land（+2 处，试点估算）；王/僧团得利/条件性；农民/工匠/寺奴承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: change_register
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985

### hold-patronage
- **id**: hold-patronage
- **label**: 守成/缓增寺领（记录在案）
- **text**: 守成/缓增寺领，不额外供奉（记录在案）。
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: pagan.event.hold-patronage
- **value**: 是

#### H
- **who_orders**: 1044后蒲甘王/僧团
- **who_executes**: 王/僧团/贵族/属邦
- **who_bears**: 农民/工匠/寺奴；属邦/村社
- **harms**: 寺领/供奉/徭役/缓增；农民/工匠承担
- **text_concise**: 1044后王/僧团守成/缓增寺领；农民/工匠承担。
- **text_explicit**: 1044年后蒲甘王/僧团守成/缓增寺领，不额外供奉（记录在案）；王/僧团/贵族得利/条件性；农民/工匠/寺奴承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: set_flag
- **evidence_refs**: 《琉璃宫史》/碑铭；Lieberman 2003

### defaultOutcome
- **effects**（1 项）

#### effects
- **hook**: set_flag

##### params
- **key**: pagan.event.sangha-patronage-ignored
- **value**: 是

#### H
- **who_orders**: 1044后蒲甘王/僧团
- **who_executes**: 王/僧团/贵族/属邦
- **who_bears**: 农民/工匠/寺奴；属邦/村社
- **harms**: 未供奉/未施寺领/寺领/徭役/受阻；农民/工匠承担
- **text_concise**: 1044后王/僧团未供奉/未施寺领；寺领/徭役受阻；农民/工匠承担。
- **text_explicit**: 1044年后蒲甘王/僧团未供奉/未施寺领；王/僧团/贵族得利/条件性；农民/工匠/寺奴承担；争议；不是“单一佛教王国/单一民族”。
- **mechanism_effects**: set_flag
- **evidence_refs**: 《琉璃宫史》/碑铭；Lieberman 2003
- **evidence_refs**: 《琉璃宫史》/碑铭；Aung-Thwin 1985；Lieberman 2003
