# 蒂瓦纳库—瓦里 · seat.andes-south-america.tiwanaku-wari

- 编号：seat.andes-south-america.tiwanaku-wari
- 入局年：500
- 起始年：500；主盘终年 1900
- 该席全部可入局年（号表）：500（本文件为其中 500 年）
- 来源条数：3
- 原文字数（汉字，含全部字段）：约 9,534
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.andes-south-america.tiwanaku-wari
- **dossier_ref**: dossier.andes-south-america.tiwanaku-wari
- **area_era_ref**: OZ-11-B3
- **start_year**: 500
- **entry_year**: 500
- **entry_period**: E4

## arena
- **forums**（1 项）

### venue.tiw.tiwanaku
- **id**: venue.tiw.tiwanaku
- **name**: 蒂瓦纳库/神庙—王/祭司/属邦/朝圣（约500）
- **note**: 约500蒂瓦纳库/神庙/王/祭司/属邦/集体仓储/道路/朝圣/贸易/垂直生态/骆马；后11c/印加/西班牙。
- **vetoes**（2 项）

### vetoes
- **who**: 王领主/瓦里领主/祭司/属邦
- **note**: 王/神庙/属邦/集体仓储/道路/朝圣/贸易；后11c/印加/西班牙。

### vetoes
- **who**: 农民
- **note**: 块茎/骆马/仓储/劳役/商队/承担/逃徙/抵抗。
- **ruling_coalition**（2 项）

## 王领主—瓦里领主—祭司/属邦
- **name**: 王领主—瓦里领主—祭司/属邦
- **role**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路；后11c/印加/西班牙。

## 农民—块茎/骆马/仓储
- **name**: 农民—块茎/骆马/仓储
- **role**: 块茎/骆马/仓储/劳役/商队/贸易；承担/合作/逃徙/抵抗。
- **initial_goal_cluster_refs**: goal.tiw.order
- **initial_current_refs**: current.tiw.state-order；current.tiw.qollqa-order
- **in_force_policies**: clause.tiw.vertical
- **actor_refs**: actor.tiw.lords；actor.tiw.priests；actor.tiw.people

## entry_card
- **who_rules**: 王领主—瓦里领主—祭司/属邦/朝圣者
- **promise**: 约500蒂瓦纳库—王/神庙—属邦—集体仓储/道路—朝圣/贸易—垂直生态/骆骆马/块茎；后11c/印加/西班牙；不写“政权/神权单一/未解之谜”。
- **who_waits_for_failure**: 神庙（供奉）；属邦（自治/贡纳）；农民（劳役/仓储/逃徙）
- **debts**: 神庙/王/属邦/集体仓储/道路/朝圣/交换秩序；块茎/骆马/玉米/鱼/劳役/供奉；属邦/自治/贡纳
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.tiw.tiwanaku
- **note**: 约500蒂瓦纳库/神庙/王/祭司/属邦/朝圣。

### bottlenecks
- **fact**: fact.tiw.wari
- **note**: 约500瓦里/领主/属邦/道路/仓储。

### bottlenecks
- **fact**: fact.tiw.qollqa
- **note**: 集体仓储/道路/垂直生态/劳役。
- **undercurrents**: 王/瓦里 vs 属邦（自治/贡纳）；农民 vs 仓储/劳役/商队（承担/逃徙/抵抗）；后11c/印加/西班牙
- **paths**: 王/祭司—属邦—村社—块茎/骆马/仓储/道路；后11c—印加1450—西班牙1533
- **regions**: OZ-11；OZ-11-B3
- **world_mode**: historical_mixed

## horizon
- **start_year**: 500
- **end_year**: 1200
- **label**: 蒂瓦纳库—瓦里（约500—1200）
- **note**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙；不写“政权/神权单一/未解之谜”。

## visibility
- **default**: court
- **note**: 王/祭司/属邦；农民多经神庙/陶器/考古/殖民早期文献推断。
- **composite_note**: 真实遗址/神庙/陶器/考古为主；农民为据证复合；数字（块茎/仓储/属邦）为约数/争议/试点估算。
- **evidence**（1 项）

## ev.tiw.500
- **id**: ev.tiw.500
- **statement**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/垂直生态/骆骆马/块茎；后11c/印加/西班牙。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008；Schreiber 1992；考古/陶器
- **date**: 约500
- **place**: 蒂瓦纳库/的的喀喀/安第斯中段
- **uncertain**: 年代/规模/关系为约数/争议
- **disputes**（1 项）

## dispute.tiw.character
- **id**: dispute.tiw.character
- **question**: 约500蒂瓦纳库—瓦里是“神庙—王—属邦—集体仓储/道路—朝圣/贸易的区域整合”，还是“政权/神权单一/未解之谜”？
- **positions**: Kolata 1993/Isbell & McEwan 1991/Janusek 2008/Schreiber 1992/考古；区域整合/神庙/属邦/仓储/朝圣/争议；不写“政权/神权单一/未解之谜”。
- **note**: 写具体蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易与后条件。

## composite_mark
- **type**: mixed
- **reason**: 真实遗址/神庙/陶器/考古为主；农民为据证复合；数字为约数/争议/试点估算。
- **composite_part**: 农民/村社；块茎/仓储/属邦规模为约数/估算
- **source_confidence**: medium
- **notes**: W8 席位包（同批）；时点严格约500；无 event/node/failureConditions；人物细节留 W9+。

## 档案与史料说明（dossier）

- **id**: dossier.andes-south-america.tiwanaku-wari

## names
- **endonym**: 蒂瓦纳库（考古命名；无文字自述）；后：印加/西班牙（后）
- **exonyms**: 蒂瓦纳库（考古/研究）；安第斯中段/的的喀喀/阿亚库乔（现代）；后：印加/秘鲁/西班牙（后）
- **period**: 约500—1100（本 pack 取约500；11c后/印加/西班牙后）

## composite_mark
- **type**: mixed
- **reason**: 真实遗址/神庙/陶器/考古为主；农民为据证复合；数字为约数/估算。
- **composite_part**: 农民/村社；块茎/仓储/属邦规模为约数/估算
- **real_name_status**: debated
- **composite_provenance**: 据蒂瓦纳库遗址/神庙/陶器/考古及研究（Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992）重构；年代/规模/关系有争议；殖民早期编年为后。
- **basis**: earth-historical
- **fictionalization_note**: 不虚构人物对话/心理；不写死具体王/祭司名；不写“政权/神权单一/未解之谜”；考古争议并列。
- **region_refs**: OZ-11；SR-11-02；OZ-11-B3
- **production_facts**: fact.tiw.tiwanaku；fact.tiw.wari；fact.tiw.qollqa；fact.tiw.collapse；fact.tiw.inca；fact.tiw.spanish
- **relation_instances**: relation.tiw.vertical；relation.tiw.road
- **tradition_refs**: tradition.tiw.temple；tradition.tiw.ancestor
- **actor_refs**: actor.tiw.lords；actor.tiw.priests；actor.tiw.people
- **institution_refs**: institution.tiw.state
- **internal_differences**（2 项）

## internal_differences
- **cleavage**: 王/瓦里/祭司 vs 属邦
- **note**: 神庙/属邦/贡纳/自治/；非“政权/单一神权/铁板”。
- **evidence**: Kolata 1993; Janusek 2008。

## internal_differences
- **cleavage**: 农民 vs 仓储/劳役/商队
- **note**: 块茎/骆马/仓储/劳役/商队/承担/逃徙/抵抗。
- **evidence**: 考古/研究；Isbell & McEwan。
- **conflicts**（1 项）

## conflict.tiw.500
- **id**: conflict.tiw.500
- **when**: 约500—1100
- **between**: 蒂瓦纳库 vs 属邦/村社/外部
- **issue**: 约500神庙/王/祭司/属邦/仓储/道路/朝圣/贸易/垂直生态/骆骆马/块茎；后11c/印加/西班牙。
- **outcome**: 蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；农民承担；后11c/印加/西班牙；/争议。
- **evidence_status**: debated
- **note**: Kolata 1993/Janusek 2008/Schreiber 1992；年代/关系有争议。
- **external_links**（1 项）

## 的的喀喀—安第斯中段—太平洋海岸—亚马孙
- **ref**: NET-11
- **name**: 的的喀喀—安第斯中段—太平洋海岸—亚马孙
- **note**: 约500蒂瓦纳库—属邦/骆骆马/块茎/鱼/玉米/朝圣/贸易（条件性）；后11c/印加/西班牙。
- **succession_graph**（1 项）

## succession_graph
- **from**: 蒂瓦纳库—瓦里（约500）
- **to**: 后11c—印加1450—西班牙1533（后）
- **year**: 1100
- **type**: 后条件/多向演化
- **note**: 后11c/印加/西班牙；/争议；非“政权/神权单一/未解之谜/必然”。
- **condition**: 后起。
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B3/E4（约500入局）
- **current_ref**: current.tiw.state-order
- **note**: 蒂瓦纳库/王/神庙/属邦：约500即具（tiwanaku/wari）。

## currents_by_era
- **era**: B3/E4（约500入局）
- **current_ref**: current.tiw.qollqa-order
- **note**: 集体仓储/道路：约500即具（tiwanaku/qollqa）。

## currents_by_era
- **era**: B3（后/条件性）
- **candidate_ref**: current.tiw.inca
- **note**: 11c后/印加/西班牙（后）；fact.tiw.inca=false。
- **sources**（3 项）

## 蒂瓦纳库遗址/神庙/陶器/考古
- **label**: 蒂瓦纳库遗址/神庙/陶器/考古
- **type**: primary
- **note**: 神庙/太阳门/王/祭司/属邦/仓储/道路/陶器/条件性。；成书/年代待考；W11 书目补全

## Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992
- **label**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992
- **type**: secondary
- **note**: 蒂瓦纳库/仓储/道路/朝圣/垂直生态；多视角/争议；不写“政权/神权单一/未解之谜”。

## 殖民早期编年（后）/考古测年
- **label**: 殖民早期编年（后）/考古测年
- **type**: secondary
- **note**: 后：11c后/印加/西班牙；年代/规模有争议；后起。；成书/年代待考；W11 书目补全
- **evidence**（1 项）

## ev.dossier.tiw.500
- **id**: ev.dossier.tiw.500
- **statement**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/垂直生态/骆骆马/块茎；后11c/印加/西班牙。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008；Schreiber 1992
- **disputes**（1 项）

## dispute.dossier.tiw.character
- **id**: dispute.dossier.tiw.character
- **question**: 约500蒂瓦纳库—瓦里是“神庙—王—属邦—仓储/道路—朝圣/贸易的区域整合”，还是“政权/神权单一/未解之谜”？
- **positions**: Kolata/Isbell & McEwan/Janusek/Schreiber/考古；区域整合/神庙/属邦/仓储/争议；不写“政权/神权单一/未解之谜”。
- **note**: 写具体蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易与后条件。
- **source_confidence**: medium
- **recorded_by**（1 项）

## recorded_by
- **who**: 蒂瓦纳库遗址/陶器/考古/研究/殖民早期编年（后）
- **perspective**: 考古/研究/后殖民视角；无文字自述；对农民有选择性记录。
- **silences**（1 项）

## silences
- **who**: 农民/村社
- **what**: 块茎/骆马/仓储/劳役/商队/朝圣/村社/家庭/疾病/逃徙的亲历
- **why**: 经神庙/陶器/考古/后殖民早期文献推断。
- **evidence_status**: inferred
- **recorded_by**: 遗址/陶器/考古；研究
- **perspective**: 考古/研究视角；本包以制度/推断补足。
- **silences_note**: 沉默源于无文字与农民多无自述，非“未解之谜/无历史”；本包以制度/推断补足，不虚构对话。
- **counterfactual_marks**（1 项）

## counterfactual_marks
- **mark**: 不写“必然11c后/印加/西班牙/政权/神权单一/未解之谜”：均为约500后条件性发展；若神庙/属邦/仓储/道路/朝圣条件不同，可能不同。
- **status**: counterfactual
- **must_not_collapse**: 不写“政权/神权单一/未解之谜/单一民族/铁板”：写蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/垂直生态。；不写“无文字=无历史/原始/史前/神秘”：写陶器/图像/考古/朝圣/仓储/道路。；不写“11c后/印加/西班牙”为约500已发生或必然。；不忽略农民的块茎/骆马/仓储/劳役/商队/承担/逃徙/抵抗。
- **key_debates**（2 项）

## key_debates
- **debate**: 约500蒂瓦纳库—瓦里的性质：神庙—王—属邦—仓储/道路—朝圣/贸易的区域整合，还是“政权/神权单一/未解之谜”？
- **positions**: Kolata/Isbell & McEwan/Janusek/Schreiber/考古；有争议。

## key_debates
- **debate**: 蒂瓦纳库衰落（11c）/瓦里解体与印加/西班牙关系：多因/；不是“必然/未解之谜”。
- **positions**: Kolata/Janusek/Schreiber；/争议。
- **sensitivity_notes**: 约500年代/规模/人口/仓储/属邦无确数；数字为约数/争议/试点估算。；陶器/图像/考古/后殖民早期文献有争议；不写“原始/无历史/未解之谜”。；11c后/印加/西班牙后起；不写“政权/神权单一/必然”。
- **avoid_list**: “政权/神权单一/未解之谜/单一民族/铁板”；“原始/无历史/史前/神秘/落后/野蛮/文明等级”；“约500已11c后/已印加1450/已西班牙1533”
- **notes**: W8 席位包（同批）；时点严格约500；无 event/node/failureConditions。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.tiw.tiwanaku**: 是
- **fact.tiw.wari**: 是
- **fact.tiw.qollqa**: 是
- **fact.tiw.collapse**: 否
- **fact.tiw.inca**: 否
- **fact.tiw.spanish**: 否
- **actors**（3 项）

## actor.tiw.lords
- **id**: actor.tiw.lords
- **name**: 王领主—瓦里领主/普卡拉—属邦（约500）
- **archetype**: ruling_coalition

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.tiw.vertical；relation.tiw.road
- **identity**: 约500王/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙。
- **org**: 王—瓦里—属邦/仓储/道路
- **resources**: 蒂瓦纳库/神庙/属邦；集体仓储/道路/鱼/玉米；祭司/贸易/条件性

### organization
- **type**: 王—瓦里—属邦
- **reach**: 蒂瓦纳库/的的喀喀/安第斯中段；约500—1100
- **note**: 约500蒂瓦纳库/王/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙；非“政权/神权单一/未解之谜”。
- **channels**（2 项）

### 王/属邦/仓储/道路/朝圣
- **name**: 王/属邦/仓储/道路/朝圣

### 块茎/骆马/劳役/商队（条件性）
- **name**: 块茎/骆马/劳役/商队（条件性）
- **exit_options**: 属邦/自治；农民/逃徙/抵抗；后11c/印加/西班牙
- **venues**: venue.tiw.tiwanaku
- **demands**: 属邦/自治/贡纳/朝圣/仓储/道路；块茎/骆马/劳役/商队；神庙/王/合法性
- **red_lines**: 属邦/贡纳/自治；仓储/道路/劳役；神庙/王/合法性
- **posture**: 约500王—属邦—神庙—村社；；非“政权/神权单一/未解之谜”。
- **alliances**: 神庙（供奉）；属邦（自治/贡纳）；农民（合作/被组织）
- **rivals**: 属邦（自治/抵抗）；农民（逃徙/抵抗）；后11c/印加/西班牙
- **evidence**（1 项）

### ev.actor.tiw.lords
- **id**: ev.actor.tiw.lords
- **statement**: 约500王/属邦/仓储/道路/朝圣/贸易；；后11c/印加/西班牙。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Janusek 2008；Schreiber 1992

## actor.tiw.priests
- **id**: actor.tiw.priests
- **name**: 神庙—蒂瓦纳库/神像/朝圣（约500）
- **archetype**: intermediary_executor

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.tiw.vertical；relation.tiw.road
- **identity**: 约500神庙/蒂瓦纳库/神像/供奉/图像/条件性。
- **org**: 神庙—蒂瓦纳库/太阳门/朝圣
- **resources**: 蒂瓦纳库/神庙/供奉；图像/陶器/口传/仪式/条件性；王/属邦/村社/贡赋/条件性

### organization
- **type**: 神庙—蒂瓦纳库/太阳门/朝圣
- **reach**: 蒂瓦纳库/的的喀喀/安第斯中段；约500—1100
- **note**: 约500神庙/太阳门/供奉/图像；；非“神权单一/政权/未解之谜”。
- **channels**（2 项）

### 神庙/神像/供奉/图像
- **name**: 神庙/神像/供奉/图像

### 王/属邦/村社/贡赋/劳役/条件性
- **name**: 王/属邦/村社/贡赋/劳役/条件性
- **exit_options**: 地方/多中心；神庙/朝圣/衰落/条件性；后11c/印加/西班牙
- **venues**: venue.tiw.tiwanaku
- **demands**: 神庙/供奉/神像/图像；王/属邦/村社/贡赋/劳役；不写“神权单一/未解之谜”
- **red_lines**: 神庙/供奉/太阳门；图像/口传/仪式；王/属邦/条件性
- **posture**: 约500神庙/太阳门/供奉—王/属邦/村社；；非“神权单一/政权/未解之谜”。
- **alliances**: 王/瓦里（供奉/条件性）；属邦（朝圣/条件性）；农民（供奉/合作）
- **rivals**: 地方/多中心；王/属邦/条件性；后11c/印加/西班牙
- **evidence**（1 项）

### ev.actor.tiw.priests
- **id**: ev.actor.tiw.priests
- **statement**: 约500神庙/蒂瓦纳库/太阳门/供奉/图像。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；考古

## actor.tiw.people
- **id**: actor.tiw.people
- **name**: 农民—块茎/骆马/仓储（约500）
- **archetype**: producer

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.tiw.vertical；relation.tiw.road
- **identity**: 约500农民/块茎/骆马/仓储/劳役/商队/条件性。
- **org**: 农民—块茎/骆马/仓储
- **resources**: 块茎/骆马/农民；妇女/儿童/口传/方言/劳力；仓储/劳役/商队/供奉/条件性

### organization
- **type**: 农民—块茎/骆马/仓储
- **reach**: 的的喀喀/安第斯中段/谷地/海岸/村社；约500—1100
- **note**: 约500农民/块茎/骆马/仓储/劳役/商队；承担/合作/逃徙/抵抗；非“原始/无历史/未解之谜/单一”。
- **channels**（2 项）

### 农民/块茎/骆马
- **name**: 农民/块茎/骆马

### 仓储/劳役/商队/供奉/条件性
- **name**: 仓储/劳役/商队/供奉/条件性
- **exit_options**: 逃徙/移居/条件性；抵抗/条件性；入神庙/朝圣/商队/条件性
- **venues**: venue.tiw.tiwanaku
- **demands**: 块茎/骆马/仓储/劳役/生存；村社/家庭/妇女/儿童；不被夺田/不被重役/不被征发
- **red_lines**: 生存/村社/家庭；不被夺田/重役；仓储/劳役/商队/条件性
- **posture**: 约500农民—块茎/骆马/仓储/劳役/商队；承担/合作/逃徙/抵抗；非“原始/无历史/未解之谜/单一/无冲突”。
- **alliances**: 农民（互助/条件性）；王/神庙（合作/被组织/条件性）
- **rivals**: 王/属邦（仓储/劳役/征发）；神庙（供奉/劳役/条件性）；后11c/印加/西班牙
- **evidence**（1 项）

### ev.actor.tiw.people
- **id**: ev.actor.tiw.people
- **statement**: 约500农民/块茎/骆马/仓储/劳役/商队；；为据证复合。
- **evidence_status**: inferred
- **source_refs**: 考古/陶器；Kolata 1993；Janusek 2008
- **relations**（2 项）

## relation.tiw.vertical
- **id**: relation.tiw.vertical
- **region_id**: OZ-11
- **sector**: 王/属邦/祭司—农民—块茎/骆马/仓储/劳役（约500）
- **type**: 王—瓦里—属邦/村社—块茎/骆马/仓储/劳役（并存/条件性）

### fields
- **possession_control**: 谷地/块茎/骆马/渔场/仓储/道路/村社；王/属邦/祭司/农民；非“现代产权/原始公社/单一”。
- **labor_coercion_consent**: 农民承担块茎/骆马/仓储/劳役/商队；王/属邦/祭司；习俗/强制/合作；逃徙/抵抗（条件性）。
- **surplus_extraction**: 块茎/骆马/仓储/劳役/供奉/王/属邦/条件性。
- **exchange_credit_redistribution**: 垂直生态/谷地/海岸/骆骆马/块茎/鱼/玉米/仓储/道路/朝圣/交换/；互惠/再分配/条件性。
- **membership_exit**: 村社/属邦/农民/方言；逃徙/移居/条件性。
- **legitimation_opposition**: “王/属邦/神庙/垂直生态/仓储/劳役”与仓储/劳役/征发事实；合法性与异议。
- **terms**: 王/祭司/属邦/农民；块茎/骆马/仓储；后11c/印加/西班牙

### predominance
- **status**: 主导（约500王/属邦/块茎/仓储/劳役）；后11c/印加/西班牙（条件性）
- **basis**: Kolata 1993; Janusek 2008; 考古。

### coexistence
- **with**: relation.tiw.road
- **mode**: 并存/互嵌（垂直生态/块茎/骆马/仓储/劳役 vs 道路/朝圣/商队/交换）
- **reversal_paths**: 属邦/抵抗；农民/逃徙/抵抗；后11c/印加/西班牙
- **recent_changes**: 约500蒂瓦纳库/王/神庙/属邦/块茎/骆马/仓储/劳役/道路/朝圣/贸易；后11c/印加/西班牙。

### settlement
- **region**: OZ-11
- **register**: tuber_food

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **note**: 期结算示意：块茎/骆马/仓储/劳役/村社的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### Kolata 1993; Janusek 2008; 考古
- **label**: Kolata 1993; Janusek 2008; 考古
- **note**: 约500块茎/骆马/仓储/劳役/村社/属邦；争议。

## relation.tiw.road
- **id**: relation.tiw.road
- **region_id**: OZ-11
- **sector**: 王/祭司/属邦—商队/骆马/朝圣者—道路/仓储/交换/贸易（约500）
- **type**: 王/瓦里/祭司/属邦—朝圣者/商队/骆马—道路/仓储/交换/贸易（并存/条件性）

### fields
- **possession_control**: 道路/朝圣/交换/王/属邦/祭司；非“自由市场/浪漫商旅/单一”。
- **labor_coercion_consent**: 农民/商队/骆马承担道路/仓储/运输/供奉/劳役；习俗/强制/合作；逃徙/抵抗（条件性）。
- **surplus_extraction**: 块茎/骆马/仓储/道路/供奉/贸易/王/属邦/条件性。
- **exchange_credit_redistribution**: 道路/朝圣/交换/块茎/鱼/玉米/贸易/；互惠/再分配/条件性。
- **membership_exit**: 村社/属邦/商队/朝圣者/商队/方言；逃徙/改道/条件性。
- **legitimation_opposition**: “王/属邦/神庙/道路/仓储/朝圣/贸易”与劳役/征发/供奉事实；合法性与异议。
- **terms**: 王/祭司/属邦/商队/骆马/朝圣者/农民；道路/仓储/块茎/骆马/交换/贸易/朝圣；后11c/印加/西班牙

### predominance
- **status**: 并存/条件性（约500道路/仓储/朝圣/商队/王/属邦）；后11c/印加/西班牙（条件性）
- **basis**: Isbell & McEwan 1991; Kolata 1993; 考古。

### coexistence
- **with**: relation.tiw.vertical
- **mode**: 并存/互嵌（道路/朝圣/商队 vs 垂直生态/块茎/骆马/仓储/劳役）
- **reversal_paths**: 属邦/抵抗；商队/改道/条件性；后11c/印加/西班牙
- **recent_changes**: 约500道路/朝圣/交换/块茎/鱼/玉米；后11c/印加/西班牙。

### settlement
- **region**: OZ-11
- **register**: caravan_goods

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.tiw.tiwanaku；fact.tiw.wari
- **note**: 期结算示意：道路/仓储/朝圣/贸易的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### Isbell & McEwan 1991; Kolata 1993; 考古
- **label**: Isbell & McEwan 1991; Kolata 1993; 考古
- **note**: 约500道路/仓储/朝圣/商队/交换；争议。
- **institutions**（1 项）

## institution.tiw.state
- **id**: institution.tiw.state
- **type**: 蒂瓦纳库—瓦里—王/神庙—属邦—集体仓储/道路—朝圣/贸易（约500）
- **carrier**: 王/祭司/属邦/农民
- **rules**: 蒂瓦纳库/神庙/王/祭司/供奉；属邦/贡纳/自治/条件性；仓储/道路/劳役/商队
- **resources**: 蒂瓦纳库/神庙；王/属邦/仓储/道路；块茎/骆马/村社
- **venue_refs**: venue.tiw.tiwanaku
- **creation_conditions**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **evidence**（1 项）

### ev.inst.tiw.state
- **id**: ev.inst.tiw.state
- **statement**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易；后11c/印加/西班牙。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 王以神庙/朝圣/属邦/仓储/道路/劳役组织安第斯中段
- **who_benefits**: 王/祭司/属邦
- **who_bears**: 农民
- **evidence**: Kolata 1993; Janusek 2008。
- **consequence**: 神庙/朝圣/仓储/劳役；农民承担；合作/逃徙/抵抗。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以神庙/太阳门/朝圣/属邦/库/仓储/道路吸纳祭司/属邦/村社/商队
- **who_benefits**: 王/祭司/属邦
- **who_bears**: 农民
- **evidence**: Isbell & McEwan 1991; Kolata 1993。
- **consequence**: 神庙/朝圣/仓储/道路/属邦/商队/块茎/骆马；农民承担/被排除。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 考古/陶器/遗址/后世/研究重释蒂瓦纳库/仓储/道路/政权/神权单一/未解之谜
- **who_benefits**: 后世/研究/多视角
- **who_bears**: 农民
- **evidence**: Kolata 1993; Janusek 2008; Schreiber 1992。
- **consequence**: 蒂瓦纳库/区域整合/政权/神权单一/未解之谜等重释；争议；不写“政权/神权单一/未解之谜/单一民族”。
- **corruption**（1 项）

#### corruption
- **trigger**: 属邦/自治/抵抗/11c后/印加/西班牙后（后）
- **who_benefits**: 属邦/后11c势力/印加/西班牙（条件性）
- **who_bears**: 农民
- **evidence**: Kolata 1993; Schreiber 1992。
- **consequence**: 属邦/自治/抵抗/11c后/印加/西班牙；；争议。
- **notes**: 约500蒂瓦纳库—瓦里；非“政权/神权单一/未解之谜/单一民族/铁板”。
- **venues**（1 项）

## venue.tiw.tiwanaku
- **id**: venue.tiw.tiwanaku
- **name**: 蒂瓦纳库—神庙—王/祭司/属邦/朝圣（约500）
- **who_enters**: 王/祭司/属邦/朝圣者；农民（间接）；后11c/印加/西班牙（后）
- **procedure**: 神庙/神像/供奉/王/祭司/属邦/仓储/道路/劳役/商队；块茎/马铃薯/骆马/村社
- **veto_points**: 属邦/抵抗；农民/逃徙/抵抗；后11c/印加/西班牙
- **scope**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易/块茎/骆马。

### records_leakage
- **records**: 蒂瓦纳库遗址/陶器/考古/研究/殖民早期编年（后）
- **leakage**: 农民多无自述；经考古/研究推断；数字为估算
- **active_when**: 约500（蒂瓦纳库）；后11c/印加/西班牙
- **evidence**（1 项）

### ev.venue.tiw.tiwanaku
- **id**: ev.venue.tiw.tiwanaku
- **statement**: 约500蒂瓦纳库/神庙/王/祭司/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008
- **notes**: 非“现代议会/政权/神权单一/未解之谜/单一民族”；写具体蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易。
- **traditions**（2 项）

## tradition.tiw.temple
- **id**: tradition.tiw.temple
- **local_name**: 蒂瓦纳库/神庙—祭司/神像/供奉（约500）
- **category**: religion

### provenance
- **period**: 约500—1100（本 pack 取约500）
- **era_band**: B3
- **year_start**: 500
- **year_end**: 1100
- **region**: OZ-11

### texts
- **oral**: 祭司/神像/口传/仪式/朝圣/条件性
- **written**: 蒂瓦纳库/神庙/陶器/考古/研究；Kolata 1993; Isbell & McEwan 1991
- **symbols**: 神庙/供奉/图像；王/属邦/仓储/道路；后11c/印加/西班牙
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；神庙/太阳门/朝圣/神像/条件性
- **carriers**: 王/祭司/属邦/朝圣者；农民（条件性）
- **institutions**（1 项）

### 蒂瓦纳库—神庙/太阳门/祭司/供奉
- **name**: 蒂瓦纳库—神庙/太阳门/祭司/供奉

### status
- **state**: 约500蒂瓦纳库/神庙/供奉与王/属邦/仓储/道路并存；后11c/印加/西班牙；非“神权单一/政权/未解之谜/原始”。
- **evidence**: Kolata 1993; Isbell & McEwan 1991; 考古。
- **reinterpretation_evidence**: 约500蒂瓦纳库/神庙/供奉；后11c/印加/西班牙。；后世/研究重释蒂瓦纳库/太阳门/祭司/神权单一/政权/未解之谜；争议；不写“神权单一/政权/未解之谜/原始”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tiw.temple
- **locale**: 图像/口传/仪式/陶器/考古（无文字，条件性）
- **original**: 神庙/供奉
- **translated**: 王/属邦/农民/条件性
- **period**: 约500—1100（后：11c后/印加/西班牙后）
- **carriers**: 王/祭司/属邦/朝圣者
- **note**: 后世/研究重释；；非“神权单一/政权/未解之谜/原始”。
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **note**: 约500蒂瓦纳库/神庙；争议。
- **linked_currents**: current.tiw.state-order
- **misreadings**: “神庙”读成“神权单一/政权/未解之谜/原始/神秘”；约500蒂瓦纳库—瓦里读成“已11c后/已印加1450/已西班牙1533/单一民族”

### reachability
- **rarity**: common
- **basis**: 约500年蒂瓦纳库/神庙已具；入场即具
- **path**: seat.andes-south-america.tiwanaku-wari 500 初始传统
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **year_window**: 500；1100

## tradition.tiw.ancestor
- **id**: tradition.tiw.ancestor
- **local_name**: 安第斯—祖先/山川/太阳/骆骆马/块茎/萨满/占卜/口传（约500，考古/图像条件性）
- **category**: ritual_law

### provenance
- **period**: 约500—1100（本 pack 取约500）
- **era_band**: B3
- **year_start**: 500
- **year_end**: 1100
- **region**: OZ-11

### texts
- **oral**: 祖先/山川/太阳/骆骆马/块茎/萨满/占卜/口传/仪式/方言/条件性
- **written**: 陶器/图像/神庙/考古/研究；Kolata 1993/Janusek 2008
- **symbols**: 祖先/山川/太阳/骆骆马/块茎/萨满/占卜；蒂瓦纳库/太阳门/祭司/王/属邦/仓储/道路；后11c/印加/西班牙
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity；祖先/山川/萨满/占卜/骆骆马/块茎/条件性
- **carriers**: 农民/萨满/妇女/儿童；王/祭司/属邦（条件性）
- **institutions**（1 项）

### 村社—祖先/山川/萨满/占卜/骆骆马/块茎/口传
- **name**: 村社—祖先/山川/萨满/占卜/骆骆马/块茎/口传

### status
- **state**: 约500祖先/山川/太阳/骆骆马/块茎/萨满/占卜与蒂瓦纳库/神庙/王/属邦/仓储/道路并存；后11c/印加/西班牙；非“原始/单一信仰/无历史/铁板”。
- **evidence**: 陶器/图像/考古；Kolata/Janusek。
- **reinterpretation_evidence**: 约500祖先/山川/太阳/骆骆马/块茎/萨满/占卜/口传/蒂瓦纳库/神庙/村社/仓储。；后世/研究重释祖先/山川/萨满/占卜/口传/原始/单一信仰/未解之谜；争议；不写“原始/单一信仰/无历史/铁板”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: tiw.ancestor
- **locale**: 图像/口传/仪式/方言/条件性
- **original**: 祖先/山川/太阳/骆骆马/块茎/萨满/占卜
- **translated**: 农民/祭司/条件性
- **period**: 约500—1100（后：11c后/印加/西班牙后）
- **carriers**: 农民/萨满/妇女/儿童
- **note**: 后世/研究重释；；非“原始/单一信仰/无历史/铁板”。
- **sources**（1 项）

### 陶器/图像/考古；Kolata 1993; Janusek 2008
- **label**: 陶器/图像/考古；Kolata 1993; Janusek 2008
- **note**: 约500祖先/山川/萨满/占卜/骆骆马/块茎/口传；争议。
- **linked_currents**: current.tiw.qollqa-order；current.tiw.state-order
- **misreadings**: “祖先/山川/萨满/占卜/口传”读成“原始/单一信仰/无文化/无历史/铁板”；约500蒂瓦纳库—瓦里读成“已11c后/已印加1450/已西班牙1533/政权/未解之谜”

### reachability
- **rarity**: common
- **basis**: 约500年祖先/山川/萨满/占卜/骆骆马/块茎/口传已具；入场即具
- **path**: seat.andes-south-america.tiwanaku-wari 500 初始传统
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **year_window**: 500；1100
- **currents**（2 项）

## current.tiw.state-order
- **id**: current.tiw.state-order

### context
- **region**: OZ-11
- **era**: B3
- **year**: 500
- **band_id**: B3
- **seat**: seat.andes-south-america.tiwanaku-wari
- **society**: 蒂瓦纳库/王/祭司/属邦/农民
- **conditions**: fact.tiw.tiwanaku；fact.tiw.wari
- **carriers**: actor.tiw.lords；actor.tiw.priests；actor.tiw.people
- **local_name**: 王—神庙/属邦—仓储/道路/朝圣（约500）
- **gloss**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/垂直生态/骆骆马/块茎；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。

### claims
- **authority**: 王/祭司/属邦；；非“政权/单一神权/集权”。
- **obligation**: 农民承担块茎/骆马/仓储/劳役/商队；逃徙/抵抗。
- **wealth_labor**: 块茎/骆马/仓储/道路/劳役/商队。
- **family_gender**: 村社/家户/婚姻/妇女/儿童/口传/方言。
- **sacred_ritual**: 神庙/供奉/祖先/山川/萨满/占卜。
- **membership**: 王/祭司/属邦/农民/商队/朝圣者；逃徙/入神庙/条件性。

### derived_from
- **tradition_refs**: tradition.tiw.temple；tradition.tiw.ancestor
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 蒂瓦纳库/太阳门/陶器；Kolata 1993；Janusek 2008
- **triggering_facts**: fact.tiw.tiwanaku；fact.tiw.wari
- **linked_traditions**: tradition.tiw.temple；tradition.tiw.ancestor
- **carriers**: actor.tiw.lords；actor.tiw.priests；actor.tiw.people
- **organizations**（2 项）

### 王—属邦/仓储/道路/朝圣
- **name**: 王—属邦/仓储/道路/朝圣

### 农民—块茎/骆马/仓储/劳役
- **name**: 农民—块茎/骆马/仓储/劳役
- **institutions**（1 项）

### 蒂瓦纳库—瓦里—王/神庙—属邦—仓储/道路—朝圣/贸易
- **name**: 蒂瓦纳库—瓦里—王/神庙—属邦—仓储/道路—朝圣/贸易
- **channels**（3 项）

### 王/属邦/仓储/道路/朝圣/劳役
- **name**: 王/属邦/仓储/道路/朝圣/劳役

### 农民/块茎/骆马/商队
- **name**: 农民/块茎/骆马/商队

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **patrons**（1 项）

### 王/祭司/属邦
- **name**: 王/祭司/属邦
- **actions**（3 项）

### 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易
- **name**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易

### 农民/块茎/骆马/仓储/劳役/商队/逃徙/抵抗
- **name**: 农民/块茎/骆马/仓储/劳役/商队/逃徙/抵抗

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **texts_slogans**: 蒂瓦纳库/王/神庙；块茎/骆马/仓储/道路；后11c/印加/西班牙

### stance_to
- **relation**: 王—瓦里—属邦/村社—块茎/骆马/仓储/劳役
- **goal**: 支持“约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易”目标（条件性）
- **policy**: 支持 policy.tiw.qollqa（入口）/ policy.tiw.vertical（在行）
- **allies**（3 项）

### actor.tiw.lords
- **name**: actor.tiw.lords

### actor.tiw.priests（条件性）
- **name**: actor.tiw.priests（条件性）

### actor.tiw.people（条件性）
- **name**: actor.tiw.people（条件性）
- **opponents**（3 项）

### 属邦/抵抗
- **name**: 属邦/抵抗

### 农民/逃徙/抵抗
- **name**: 农民/逃徙/抵抗

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **repression**（1 项）

### repression
- **note**: 块茎/骆马/仓储/劳役/商队/供奉；农民承担；；非“极权/政权/神权单一/未解之谜/单一民族”。
- **co_optation**（1 项）

### co_optation
- **note**: 以神庙/太阳门/朝圣/属邦/仓储/道路吸纳祭司/属邦/村社/商队；农民承担/被排除。
- **factions**（4 项）

### 王/祭司/属邦
- **name**: 王/祭司/属邦

### 农民
- **name**: 农民

### 属邦/后11c势力
- **name**: 属邦/后11c势力

### 印加/西班牙（后）
- **name**: 印加/西班牙（后）
- **recent_evidence**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易/块茎/骆马。；后11c/印加/西班牙。
- **appears_if**: fact.tiw.tiwanaku；fact.tiw.wari

### status
- **state**: 有组织/约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易：约500即具；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。
- **evidence**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992。
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **type**: secondary
- **note**: 约500蒂瓦纳库/王/属邦/仓储/道路；争议。

### reachability
- **rarity**: common
- **basis**: 约500年入场即具（tiwanaku/wari）
- **path**: seat.andes-south-america.tiwanaku-wari 500 初始思潮
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **year_window**: 500；1100

## current.tiw.qollqa-order
- **id**: current.tiw.qollqa-order

### context
- **region**: OZ-11
- **era**: B3
- **year**: 500
- **band_id**: B3
- **seat**: seat.andes-south-america.tiwanaku-wari
- **society**: 蒂瓦纳库/农民/块茎/骆马/仓储/道路
- **conditions**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **carriers**: actor.tiw.people；actor.tiw.lords
- **local_name**: 农民—块茎/骆马—垂直生态/仓储/道路（约500）
- **gloss**: 约500垂直生态/块茎/骆马/农民/仓储/道路/朝圣/贸易；；后11c/印加/西班牙；非“原始/无历史/单一/政权/未解之谜”。

### claims
- **authority**: 村社/王/属邦/祭司；；非集权/政权。
- **obligation**: 农民承担块茎/骆马/仓储/劳役/商队；逃徙/抵抗。
- **wealth_labor**: 块茎/骆马/仓储/道路/贸易。
- **family_gender**: 村社/家户/婚姻/妇女/儿童/口传/方言。
- **sacred_ritual**: 祖先/山川/太阳/骆骆马/块茎/萨满/占卜/神庙。
- **membership**: 村社/属邦/农民/商队/方言；逃徙/移居/条件性。

### derived_from
- **tradition_refs**: tradition.tiw.ancestor；tradition.tiw.temple
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 陶器/遗址；Kolata 1993；Isbell & McEwan 1991
- **triggering_facts**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **linked_traditions**: tradition.tiw.ancestor；tradition.tiw.temple
- **carriers**: actor.tiw.people；actor.tiw.lords；actor.tiw.priests
- **organizations**（2 项）

### 农民—块茎/骆马/仓储/道路
- **name**: 农民—块茎/骆马/仓储/道路

### 王/属邦/祭司—仓储/朝圣/贸易
- **name**: 王/属邦/祭司—仓储/朝圣/贸易
- **institutions**（1 项）

### 蒂瓦纳库—瓦里—村社/仓储/道路
- **name**: 蒂瓦纳库—瓦里—村社/仓储/道路
- **channels**（3 项）

### 农民/块茎/骆马/垂直生态
- **name**: 农民/块茎/骆马/垂直生态

### 仓储/道路/朝圣/交换/贸易/条件性
- **name**: 仓储/道路/朝圣/交换/贸易/条件性

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **patrons**（1 项）

### 农民/王/属邦/祭司
- **name**: 农民/王/属邦/祭司
- **actions**（3 项）

### 约500农民/块茎/骆马/仓储/道路/贸易
- **name**: 约500农民/块茎/骆马/仓储/道路/贸易

### 王/属邦/祭司/仓储/朝圣/劳役
- **name**: 王/属邦/祭司/仓储/朝圣/劳役

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **texts_slogans**: 块茎/骆马/农民；仓储/道路/朝圣/交换/贸易；后11c/印加/西班牙

### stance_to
- **relation**: 王—瓦里—属邦/村社—块茎/骆马/仓储/道路
- **goal**: 支持“约500垂直生态/块茎/骆马/仓储/道路”目标（条件性）
- **policy**: 支持 policy.tiw.vertical（在行）/ policy.tiw.qollqa（入口）
- **allies**（3 项）

### actor.tiw.people
- **name**: actor.tiw.people

### actor.tiw.lords（条件性）
- **name**: actor.tiw.lords（条件性）

### actor.tiw.priests（条件性）
- **name**: actor.tiw.priests（条件性）
- **opponents**（3 项）

### 王/属邦（仓储/劳役/征发）
- **name**: 王/属邦（仓储/劳役/征发）

### 属邦/自治/条件性
- **name**: 属邦/自治/条件性

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **repression**（1 项）

### repression
- **note**: 块茎/骆马/仓储/劳役/商队/农民承担；；非“极权/原始/无历史/单一/政权/未解之谜”。
- **co_optation**（1 项）

### co_optation
- **note**: 以垂直生态/块茎/骆马/仓储/道路/朝圣/属邦/王/祭司吸纳农民；承担/被排除。
- **factions**（4 项）

### 农民
- **name**: 农民

### 王/属邦/祭司
- **name**: 王/属邦/祭司

### 属邦/自治
- **name**: 属邦/自治

### 后11c/印加/西班牙（后）
- **name**: 后11c/印加/西班牙（后）
- **recent_evidence**: 约500农民/块茎/骆马/仓储/道路/朝圣/贸易。；后11c/印加/西班牙。
- **appears_if**: fact.tiw.tiwanaku；fact.tiw.qollqa

### status
- **state**: 有组织/约500垂直生态/块茎/骆马/农民/仓储/道路：约500即具；后11c/印加/西班牙；非“原始/无历史/单一/政权/未解之谜”。
- **evidence**: Kolata 1993; Isbell & McEwan 1991; 考古。
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; 考古
- **type**: secondary
- **note**: 约500垂直生态/块茎/骆马/仓储/道路；争议。

### reachability
- **rarity**: common
- **basis**: 约500年入场即具（tiwanaku/qollqa）
- **path**: seat.andes-south-america.tiwanaku-wari 500 初始思潮
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **year_window**: 500；1100
- **currentCandidates**（1 项）

## current.tiw.inca
- **id**: current.tiw.inca

### context
- **region**: OZ-11
- **era**: B3
- **year**: 1100
- **band_id**: B3
- **seat**: seat.andes-south-america.tiwanaku-wari
- **society**: 11c后/印加/西班牙/安第斯（后）
- **conditions**: fact.tiw.inca
- **carriers**: actor.tiw.lords
- **local_name**: 11c后—印加1450—西班牙1533（后/条件性）
- **gloss**: 后起/争议：11c蒂瓦纳库衰落/瓦里解体/印加/西班牙；约500未发生；非“必然/政权/神权单一/未解之谜/印加已到”。

### claims
- **authority**: 11c后/印加/西班牙（后）；；非“必然/政权/单一神权”。
- **obligation**: 安第斯村社/农民承担劳役/租税/供奉（后）。
- **wealth_labor**: 块茎/骆马/商队/贸易（后）。
- **family_gender**: 村社/家户/妇女/儿童（后）。
- **sacred_ritual**: 神庙/祖先/山川（后）。
- **membership**: 11c后/印加/西班牙/安第斯村社/；约500未发生。

### derived_from
- **tradition_refs**: tradition.tiw.temple；tradition.tiw.ancestor
- **concept_refs**: term.early.sacred-order；term.early.customary-law
- **text_refs**: 考古/陶器（后）；Kolata 1993；Schreiber 1992
- **triggering_facts**: fact.tiw.inca
- **linked_traditions**: tradition.tiw.temple；tradition.tiw.ancestor
- **carriers**: actor.tiw.lords；actor.tiw.people
- **organizations**（1 项）

### 11c后/印加/西班牙—安第斯（后）
- **name**: 11c后/印加/西班牙—安第斯（后）
- **institutions**（1 项）

### 11c后/印加/西班牙—安第斯（后）
- **name**: 11c后/印加/西班牙—安第斯（后）
- **channels**（2 项）

### 11c后/印加/西班牙/安第斯/道路/仓储（后）
- **name**: 11c后/印加/西班牙/安第斯/道路/仓储（后）

### 后起/条件性
- **name**: 后起/条件性
- **patrons**（1 项）

### 印加/西班牙（后）
- **name**: 印加/西班牙（后）
- **actions**（1 项）

### 后：11c后/印加/西班牙/安第斯
- **name**: 后：11c后/印加/西班牙/安第斯
- **texts_slogans**: 11c后/印加/西班牙（后）；约500未发生；非“必然/政权/神权单一/未解之谜/印加已到”

### stance_to
- **relation**: 11c后/印加/西班牙—安第斯村社—劳役/租税/供奉（后）
- **goal**: 后起/争议；约500不适用
- **policy**: 后11c/印加/西班牙；约500 blocked（fact.tiw.inca=false）
- **allies**（2 项）

### 属邦（后/条件性）
- **name**: 属邦（后/条件性）

### 印加/西班牙（后）
- **name**: 印加/西班牙（后）
- **opponents**（2 项）

### 村社/农民（抵抗/后）
- **name**: 村社/农民（抵抗/后）

### 地方/多中心（后）
- **name**: 地方/多中心（后）
- **repression**（1 项）

### repression
- **note**: 约500未发生；11c后/印加/西班牙（后）/劳役/租税/供奉/；非“必然/政权/神权单一/未解之谜”。
- **co_optation**（1 项）

### co_optation
- **note**: 以属邦/仓储/道路/朝圣/印加/西班牙（后）吸纳农民；约500未发生。
- **factions**（2 项）

### 11c后/印加/西班牙（后）
- **name**: 11c后/印加/西班牙（后）

### 安第斯农民
- **name**: 安第斯农民
- **recent_evidence**: 后：11c后/印加/西班牙；约500未发生（fact.tiw.inca=false）。
- **appears_if**: fact.tiw.inca
- **cannot_if**: fact.tiw.spanish

### status
- **state**: 候选/后续（fact.tiw.inca=false at 500）：11c后/印加/西班牙；约500未发生；非“必然/政权/神权单一/未解之谜/印加已到”。
- **evidence**: Kolata 1993; Schreiber 1992; 考古。
- **sources**（1 项）

### Kolata 1993; Schreiber 1992; 考古
- **label**: Kolata 1993; Schreiber 1992; 考古
- **type**: secondary
- **note**: 后：11c后/印加/西班牙；约500未发生；争议。

### reachability
- **rarity**: uncommon
- **basis**: 后起；fact.tiw.inca=false at 500
- **path**: seat.andes-south-america.tiwanaku-wari 500 候选（未发生）
- **seat_refs**: seat.andes-south-america.tiwanaku-wari
- **year_window**: 1100；1533
- **notes**: 候选；约500不主动/不可用；fact.tiw.inca=false。
- **programs**（2 项）

## programs
- **program_id**: program.tiw.state
- **emic_name**: 王—神庙/属邦—仓储/道路/朝圣（约500）
- **gloss**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/块茎/骆马；农民承担；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。
- **source_current_refs**: current.tiw.state-order
- **tradition_refs**: tradition.tiw.temple；tradition.tiw.ancestor
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易/条件性。
- **status**: organized
- **claims**: 蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易（约500即具）；后11c/印加/西班牙
- **goals**（2 项）

### goals
- **claim**: 蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易/块茎/骆马（约500）
- **priority**: high
- **note**: 现实目标；非“政权/神权单一/未解之谜/单一民族”。

### goals
- **claim**: 后11c/印加/西班牙
- **priority**: medium
- **note**: 后起/争议。
- **means**: 王/神庙/属邦/仓储/道路/朝圣/贸易；块茎/骆马/农民/劳役/商队（条件性）

### timetable
- **order**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙
- **horizons**（4 项）

#### horizons
- **year**: 500
- **note**: 蒂瓦纳库入场

#### horizons
- **year**: 1100
- **note**: 11c后（后）

#### horizons
- **year**: 1450
- **note**: 印加（后）

#### horizons
- **year**: 1533
- **note**: 西班牙（后）
- **note**: 非自动/非“政权/神权单一/未解之谜/单一民族/必然”。
- **supporters**（3 项）

### actor.tiw.lords
- **name**: actor.tiw.lords

### actor.tiw.priests（条件性）
- **name**: actor.tiw.priests（条件性）

### actor.tiw.people（条件性）
- **name**: actor.tiw.people（条件性）
- **bearers**: 王/祭司/属邦/农民
- **organizations**（1 项）

### 王—属邦/仓储/道路/朝圣/贸易
- **name**: 王—属邦/仓储/道路/朝圣/贸易
- **patrons**（1 项）

### 王/祭司/属邦
- **name**: 王/祭司/属邦
- **beneficiaries**: 王/祭司/属邦（条件性）
- **burden_bearers**: 农民
- **opponents**（3 项）

### 属邦（自治/抵抗）
- **name**: 属邦（自治/抵抗）

### 农民（逃徙/抵抗）
- **name**: 农民（逃徙/抵抗）

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **rivals**（2 项）

### 属邦/自治
- **name**: 属邦/自治

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙

### relations_to_RGP
- **R**: relation.tiw.vertical；relation.tiw.road
- **G**: goal.tiw.order
- **P**: policy.tiw.qollqa；policy.tiw.vertical

### conditions
- **appears_if**: fact.tiw.tiwanaku；fact.tiw.wari
- **note**: 约500即具条件；后11c/印加/西班牙。
- **evidence_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008；Schreiber 1992

### provenance
- **period**: 约500—1100（本 pack 取约500）
- **era_band**: B3
- **year_start**: 500
- **year_end**: 1100
- **region**: OZ-11
- **notes**: 非“政权/神权单一/未解之谜/单一民族/铁板”；写具体蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易。

## programs
- **program_id**: program.tiw.caravan
- **emic_name**: 农民—块茎/骆马—垂直生态/仓储/道路/朝圣/商队（约500）
- **gloss**: 约500垂直生态/块茎/骆马/农民/仓储/道路/朝圣/贸易；；后11c/印加/西班牙；非“原始/无历史/单一/政权/未解之谜”。
- **source_current_refs**: current.tiw.qollqa-order
- **tradition_refs**: tradition.tiw.ancestor；tradition.tiw.temple
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 约500垂直生态/块茎/骆马/农民/仓储/道路/朝圣/商队/条件性。
- **status**: organized
- **claims**: 块茎/骆马/垂直生态/村社/仓储/道路/朝圣/商队（约500即具）；后11c/印加/西班牙
- **goals**（2 项）

### goals
- **claim**: 块茎/骆马/垂直生态/村社/仓储/道路/朝圣/商队（约500）
- **priority**: high
- **note**: 现实目标；非“原始/无历史/单一/政权/未解之谜”。

### goals
- **claim**: 后11c/印加/西班牙
- **priority**: medium
- **note**: 后起/争议。
- **means**: 块茎/骆马/农民/垂直生态；仓储/道路/朝圣/交换/贸易/王/属邦（条件性）

### timetable
- **order**: 约500块茎/骆马/农民/仓储/道路/朝圣/商队；后11c/印加/西班牙
- **horizons**（4 项）

#### horizons
- **year**: 500
- **note**: 块茎/骆马/村社/商队入场

#### horizons
- **year**: 1100
- **note**: 11c后（后）

#### horizons
- **year**: 1450
- **note**: 印加（后）

#### horizons
- **year**: 1533
- **note**: 西班牙（后）
- **note**: 非自动/非“原始/无历史/单一/政权/未解之谜/必然”。
- **supporters**（3 项）

### actor.tiw.people
- **name**: actor.tiw.people

### actor.tiw.lords（条件性）
- **name**: actor.tiw.lords（条件性）

### actor.tiw.priests（条件性）
- **name**: actor.tiw.priests（条件性）
- **bearers**: 农民/王/属邦/祭司
- **organizations**（1 项）

### 农民—块茎/骆马/仓储/道路
- **name**: 农民—块茎/骆马/仓储/道路
- **patrons**（1 项）

### 农民/王/属邦/祭司
- **name**: 农民/王/属邦/祭司
- **beneficiaries**: 王/属邦/祭司/商队（条件性）
- **burden_bearers**: 农民
- **opponents**（3 项）

### 王/属邦（仓储/劳役/征发）
- **name**: 王/属邦（仓储/劳役/征发）

### 属邦/自治/条件性
- **name**: 属邦/自治/条件性

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **rivals**（2 项）

### 属邦/自治
- **name**: 属邦/自治

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙

### relations_to_RGP
- **R**: relation.tiw.road；relation.tiw.vertical
- **G**: goal.tiw.order
- **P**: policy.tiw.vertical；policy.tiw.qollqa

### conditions
- **appears_if**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **note**: 约500即具条件；后11c/印加/西班牙。
- **evidence_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008

### provenance
- **period**: 约500—1100（本 pack 取约500）
- **era_band**: B3
- **year_start**: 500
- **year_end**: 1100
- **region**: OZ-11
- **notes**: 非“原始/无历史/单一/政权/未解之谜/铁板”；写具体块茎/骆马/垂直生态/仓储/道路/朝圣/商队。
- **goalClusters**（1 项）

## goal.tiw.order
- **id**: goal.tiw.order
- **seat_ref**: seat.andes-south-america.tiwanaku-wari
- **statement**: 约500年以蒂瓦纳库—王/神庙—属邦—集体仓储/道路—朝圣/贸易—垂直生态/骆骆马/块茎组织安第斯中段；实际有农民承担；后11c/印加/西班牙为后条件；不写“政权/神权单一/未解之谜/单一民族”。

### genealogy
- **program_refs**: program.tiw.state；program.tiw.caravan
- **current_refs**: current.tiw.state-order；current.tiw.qollqa-order
- **tradition_refs**: tradition.tiw.temple；tradition.tiw.ancestor
- **coalition_interests**: 王/祭司/属邦：王/神庙/属邦/仓储/道路/朝圣/贸易；农民：生存/块茎/骆马/仓储/劳役/商队/逃徙/抵抗；后11c/印加/西班牙：后起/条件性
- **dependencies**: 蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；农民/块茎/骆马/仓储/劳役/商队；后11c/印加/西班牙
- **external_pressures**: 属邦/抵抗；后11c/印加/西班牙
- **path_dependencies**: 约500蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙
- **supporters**（3 项）

### actor.tiw.lords
- **name**: actor.tiw.lords

### actor.tiw.priests（条件性）
- **name**: actor.tiw.priests（条件性）

### actor.tiw.people（条件性）
- **name**: actor.tiw.people（条件性）
- **payers**（2 项）

### actor.tiw.people（农民）
- **name**: actor.tiw.people（农民）

### 农民
- **name**: 农民
- **opponents**（3 项）

### 属邦/抵抗
- **name**: 属邦/抵抗

### 农民/逃徙/抵抗
- **name**: 农民/逃徙/抵抗

### 后11c/印加/西班牙
- **name**: 后11c/印加/西班牙
- **promise**: 约500年以蒂瓦纳库—王/神庙—属邦—集体仓储/道路—朝圣/贸易—垂直生态/骆骆马/块茎组织安第斯中段；实际有农民承担；不写“政权/神权单一/未解之谜/单一民族”。
- **criteria**（3 项）

### criteria
- **criterion**: 蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易是否维持
- **test**: fact.tiw.tiwanaku；fact.tiw.wari

### criteria
- **criterion**: 仓储/道路/垂直生态是否维持
- **test**: fact.tiw.tiwanaku；fact.tiw.qollqa

### criteria
- **criterion**: 后11c/印加/西班牙（条件性）
- **test**: fact.tiw.collapse；fact.tiw.inca；fact.tiw.spanish
- **horizon**: 约500—1100（蒂瓦纳库—瓦里）；后11c/印加/西班牙；/争议
- **tensions**: 王/瓦里 vs 属邦（自治/贡纳/条件性）；农民 vs 仓储/劳役/商队/征发（承担/逃徙/抵抗）；王/祭司 vs 村社/属邦（仓储/供奉/条件性）；后11c/印加/西班牙后起/争议
- **test_state**: untested
- **reinterpretation_options**: “蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易”可被重释（政权/神权单一/未解之谜）；反对“政权/神权单一/未解之谜”；“后11c/印加/西班牙”可被重释；争议/后起

### deviation_cost
- **coalition**: 王/祭司/属邦/农民离心/属邦/自治/逃徙
- **current**: 王/属邦/神庙/仓储/道路/朝圣/贸易/垂直生态正当性受损
- **note**: 失信/偏离会削弱蒂瓦纳库/王/神庙/属邦/仓储/道路/朝圣/贸易；不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.tiw.order
- **id**: ev.goal.tiw.order
- **statement**: 约500蒂瓦纳库/王/神庙/属邦/集体仓储/道路/朝圣/贸易/垂直生态/骆骆马/块茎；后11c/印加/西班牙；/争议。
- **evidence_status**: debated
- **source_refs**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008；Schreiber 1992
- **notes**: W8 单 claim 顶层；criteria 含结构化 test；约500入场；后11c/印加/西班牙；不写“政权/神权单一/未解之谜/单一民族”。
- **policyTemplates**（2 项）

## policy.tiw.qollqa
- **id**: policy.tiw.qollqa
- **domain**: infrastructure
- **name**: 王/瓦里—属邦/村社—集体仓储/道路（约500）
- **proposed_by**: actor.tiw.lords
- **forum_requirements**: venue.tiw.tiwanaku
- **executors**: actor.tiw.lords；actor.tiw.people
- **clauses**: 约500王/属邦/村社/仓储/道路/劳役/商队；约500即具；；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。

### payments
- **who_pays**: actor.tiw.people（农民）
- **who_benefits**: actor.tiw.lords；actor.tiw.priests（条件性）
- **unaccounted**: 农民；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约500仓储/道路/属邦/村社已具；入口可行。
- **distortion_directions**: 属邦/抵抗；农民/逃徙/抵抗；后11c/印加/西班牙
- **conditions**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **if_no_action**: 不置仓储/不修道路/不营骆马/不征块茎/劳役：仓储/道路/属邦/村社更弱；属邦/后11c/印加/西班牙/；不是“政权/神权单一/未解之谜/单一民族/必然”。
- **reversibility**: 可逆性中等：仓储/道路/劳役/商队可调整；后11c/印加/西班牙改变。
- **variants**: 约500蒂瓦纳库/仓储/道路（本模板）；后11c/印加/西班牙
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 约500蒂瓦纳库/王/属邦/村社/块茎/骆马/仓储/道路
- **outcome**: 仓储/道路/属邦/村社维持/；农民承担；争议；非“政权/神权单一/未解之谜/单一民族”。
- **outcome_class**: mixed
- **sources**: Kolata 1993；Isbell & McEwan 1991；Janusek 2008
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 150
- **unit**: 石（块茎/藜麦，试点估算）

### applies_if
- **regions**: OZ-11
- **era_bands**: B3
- **years**: 500；1100
- **facts**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **note**: 约500—1100；入口约500即可行。
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; 考古
- **note**: 约500蒂瓦纳库/仓储/道路；争议。

### execution
- **executor**: actor.tiw.lords
- **requires**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 150
- **unit**: 石（块茎/藜麦，试点估算）
- **note**: 约500蒂瓦纳库/村社/仓储/劳役；试点估算，待校准。

## policy.tiw.vertical
- **id**: policy.tiw.vertical
- **domain**: land
- **name**: 农民—块茎/骆马—仓储/劳役/商队（约500 在行）
- **proposed_by**: actor.tiw.lords
- **forum_requirements**: venue.tiw.tiwanaku
- **executors**: actor.tiw.people；actor.tiw.lords
- **clauses**: 约500农民—块茎/骆马/仓储；约500在行；；后11c/印加/西班牙；非“原始/无历史/单一/政权/未解之谜”。

### payments
- **who_pays**: actor.tiw.people（农民）
- **who_benefits**: actor.tiw.lords；actor.tiw.priests（条件性）
- **unaccounted**: 农民；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约500垂直生态/块茎/骆马/仓储/劳役/商队已具；在行。
- **distortion_directions**: 属邦/抵抗；农民/逃徙/抵抗；后11c/印加/西班牙
- **conditions**: fact.tiw.tiwanaku；fact.tiw.wari
- **if_no_action**: 不营垂直生态/不种块茎/不畜骆马/不渔猎/不劳役：块茎/骆马/仓储/劳役/商队/村社更弱；属邦/后11c/印加/西班牙/；不是“原始/无历史/单一/政权/未解之谜/必然”。
- **reversibility**: 可逆性中等：块茎/骆马/仓储/劳役/商队可调整；后11c/印加/西班牙改变。
- **variants**: 约500垂直生态/块茎/骆马/仓储/劳役/商队（在行）；后11c/印加/西班牙
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 约500农民/块茎/骆马/垂直生态/仓储/道路/贸易
- **outcome**: 块茎/骆马/仓储/劳役/商队/村社维持/；农民承担；争议；非“原始/无历史/单一/政权/未解之谜”。
- **outcome_class**: mixed
- **sources**: Kolata 1993；Isbell & McEwan 1991；考古
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 80
- **unit**: 石（块茎/藜麦，试点估算）

### applies_if
- **regions**: OZ-11
- **era_bands**: B3
- **years**: 500；1100
- **facts**: fact.tiw.tiwanaku；fact.tiw.wari
- **note**: 约500—1100；在行模板（不与入口同 policyRef）。
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; 考古
- **note**: 约500块茎/骆马/仓储/劳役/村社/属邦；争议。

### execution
- **executor**: actor.tiw.people
- **requires**: fact.tiw.tiwanaku；fact.tiw.wari
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 80
- **unit**: 石（块茎/藜麦，试点估算）
- **note**: 约500农民/块茎/骆马/仓储/劳役/商队；试点估算，待校准。
- **policies**（1 项）

## clause.tiw.vertical
- **id**: clause.tiw.vertical
- **clauseId**: clause.tiw.vertical
- **policyRef**: policy.tiw.vertical
- **status**: in_force
- **inForce**: 是
- **enactedYear**: 500
- **proposedBy**: actor.tiw.lords
- **forum**: venue.tiw.tiwanaku
- **executors**: actor.tiw.people；actor.tiw.lords
- **program_refs**: program.tiw.caravan；program.tiw.state
- **evidence_refs**: ev.clause.tiw.vertical

### execution
- **executor**: actor.tiw.people
- **requires**: fact.tiw.tiwanaku；fact.tiw.wari
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 60
- **unit**: 石（块茎/藜麦，试点估算）
- **note**: 约500块茎/骆马/村社/仓储/劳役/商队；试点估算，待校准。
- **obligations**（1 项）

## obligation.tiw.qollqa
- **id**: obligation.tiw.qollqa
- **instance**: relation.tiw.vertical
- **type**: 块茎/骆马/仓储/劳役/商队（农民—王/属邦/神庙）
- **terms**: 农民向王/祭司/属邦承担块茎/骆马/仓储/劳役/商队/供奉；习俗/强制/合作并存；逃徙/抵抗/；不是“原始/无历史/自由平等/单一”。
- **status**: active
- **addedYear**: 500
- **executor**: actor.tiw.people

### execution
- **executor**: actor.tiw.people
- **requires**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 60
- **unit**: 石（块茎/藜麦，试点估算）
- **note**: 约500农民/块茎/骆马/仓储/劳役/商队；试点估算，待校准。

### consequence
- **note**: 拖欠/逃避→仓储/劳役/商队/供奉/块茎/骆马/逃徙/抵抗；农民承担，无固定数值。
- **evidence_refs**: ev.obligation.tiw.qollqa
- **outcomes**（1 项）

## outcome.tiw.500
- **id**: outcome.tiw.500
- **who_orders**（1 项）

### 王/祭司/属邦
- **name**: 王/祭司/属邦
- **who_executes**（2 项）

### 王/祭司/属邦/农民
- **name**: 王/祭司/属邦/农民

### 农民（间接/承担）
- **name**: 农民（间接/承担）
- **who_bears**（2 项）

### 农民
- **name**: 农民

### 属邦/村社底层（条件性）
- **name**: 属邦/村社底层（条件性）
- **harms**: 块茎/骆马/仓储/劳役/商队/村社；神庙/供奉/道路/条件性；农民承担；后11c/印加/西班牙；争议

### magnitude
- **basis**: 约500蒂瓦纳库/仓储/道路/户/口无确数；经遗址/陶器/考古/后殖民早期文献不足以定确数；数字为约数/争议/试点估算。
- **note**: 约500块茎/骆马/仓储/道路/属邦规模均无确数；不写死具体数值。
- **distribution**: 王/祭司/属邦/条件性得利；农民承担；后11c/印加/西班牙/；争议。
- **text_concise**: 约500蒂瓦纳库—王/神庙—属邦—集体仓储/道路—朝圣/贸易—块茎/骆马；农民承担；后11c/印加/西班牙；争议；非“政权/神权单一/未解之谜/单一民族”。
- **text_explicit**: 约500年蒂瓦纳库/神庙—王/祭司/属邦—集体仓储/道路—朝圣/交换/贸易—垂直生态/块茎/骆马/农民；后11c/印加/西班牙；王/祭司/属邦得利/；农民承担；争议；不是“政权/神权单一/未解之谜/单一民族/原始/无历史/必然”。
- **mechanism_effects**: change_register；set_flag
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; Janusek 2008; Schreiber 1992; 考古
- **note**: 约500蒂瓦纳库/王/属邦/仓储/道路；争议。
- **contestation**（1 项）

### contestation
- **note**: 约500蒂瓦纳库/神庙/王/祭司/属邦/仓储/道路/朝圣/贸易/块茎/骆马/垂直生态/后11c/印加/西班牙/政权/神权单一/未解之谜/年代与规模有争议；不同史料（遗址/陶器/考古/研究）立场不同；争议。

### memory
- **note**: 蒂瓦纳库遗址/陶器/考古/后世研究记约500神庙/王/祭司/属邦/仓储/道路/朝圣/贸易/块茎/骆马/垂直生态；后11c/印加/西班牙；农民多经他者记录。

### accounting
- **counted**: 王/祭司/属邦/村社；神庙/仓储/道路；后11c/印加/西班牙
- **uncounted**: 农民/逃徙/抵抗者；被排除者/底层；后11c/印加/西班牙被波及者/底层
- **facts**（6 项）

## fact.tiw.tiwanaku
- **id**: fact.tiw.tiwanaku
- **region_id**: OZ-11
- **domain**: 蒂瓦纳库/神庙/王/祭司/属邦/仓储/道路/朝圣（约500）
- **aspect**: 合
- **statement**: 约500年蒂瓦纳库/神庙/王/祭司/属邦/集体仓储/道路/朝圣/贸易/块茎/骆马；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。
- **evidence**: 蒂瓦纳库/太阳门/陶器/考古；Kolata 1993; Janusek 2008。
- **carrier**: actor.tiw.lords；actor.tiw.priests；actor.tiw.people
- **constraint**: 约500蒂瓦纳库/神庙/王/属邦/仓储/道路/朝圣/贸易；后11c/印加/西班牙。

### trend
- **direction**: stable
- **evidence**: 约500蒂瓦纳库/神庙/王/属邦/仓储/道路；后起/争议。
- **valid_from**: 500
- **valid_to**: 1100
- **sources**（1 项）

### Kolata 1993; Janusek 2008; 考古
- **label**: Kolata 1993; Janusek 2008; 考古
- **note**: 约500蒂瓦纳库/王/属邦/仓储/道路；争议。

## fact.tiw.wari
- **id**: fact.tiw.wari
- **region_id**: OZ-11
- **domain**: 瓦里/领主/属邦/道路/仓储/块茎/骆马（约500）
- **aspect**: 合
- **statement**: 约500年瓦里/领主/属邦/道路/仓储/块茎/骆马/农民；后11c/印加/西班牙；非“政权/神权单一/未解之谜/单一民族”。
- **evidence**: 瓦里遗址/陶器/考古；Schreiber 1992; Isbell & McEwan 1991。
- **carrier**: actor.tiw.lords；actor.tiw.people
- **constraint**: 约500瓦里/领主/属邦/道路/仓储/块茎/骆马；后11c/印加/西班牙。

### trend
- **direction**: stable
- **evidence**: 约500瓦里/道路/仓储/块茎/骆马；后起/争议。
- **valid_from**: 500
- **valid_to**: 1100
- **sources**（1 项）

### Schreiber 1992; Isbell & McEwan 1991; 考古
- **label**: Schreiber 1992; Isbell & McEwan 1991; 考古
- **note**: 约500瓦里/属邦/仓储；争议。

## fact.tiw.qollqa
- **id**: fact.tiw.qollqa
- **region_id**: OZ-11
- **domain**: 仓储/道路/垂直生态/劳役（约500）
- **aspect**: 合
- **statement**: 约500年仓储/道路/垂直生态/农民/劳役/商队；；非“原始/无历史/单一/政权/未解之谜”。
- **evidence**: 仓储/道路/考古/研究；Kolata 1993; Isbell & McEwan 1991。
- **carrier**: actor.tiw.lords；actor.tiw.people
- **constraint**: 约500仓储/道路/垂直生态/劳役/商队；后11c/印加/西班牙。

### trend
- **direction**: stable
- **evidence**: 约500仓储/道路/垂直生态。
- **valid_from**: 500
- **valid_to**: 1100
- **sources**（1 项）

### Kolata 1993; Isbell & McEwan 1991; 考古
- **label**: Kolata 1993; Isbell & McEwan 1991; 考古
- **note**: 约500仓储/道路/垂直生态；争议。

## fact.tiw.collapse
- **id**: fact.tiw.collapse
- **region_id**: OZ-11
- **domain**: 11c后/瓦里解体/多因（后/条件性）
- **aspect**: 安
- **statement**: 后起条件性（11c）：蒂瓦纳库衰落/瓦里解体/多因/；约500未发生（false）；非“必然/未解之谜/政权/已衰落”。
- **evidence**: 考古/研究；Kolata 1993; Janusek 2008; Schreiber 1992。
- **carrier**: actor.tiw.lords；actor.tiw.people
- **constraint**: fact.tiw.collapse=false at 500；后起（11c）//争议；约500不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.tiw.collapse=false at 500；后起（11c）。
- **valid_from**: 1000
- **valid_to**: 1200
- **sources**（1 项）

### Kolata 1993; Janusek 2008; Schreiber 1992
- **label**: Kolata 1993; Janusek 2008; Schreiber 1992
- **note**: 后：11c后/瓦里解体/多因；约500未发生；争议。

## fact.tiw.inca
- **id**: fact.tiw.inca
- **region_id**: OZ-11
- **domain**: 印加1450/安第斯（后/条件性）
- **aspect**: 合
- **statement**: 后起条件性（1450后）：印加/安第斯/库斯科/道路/仓储；约500未发生（false）；非“必然/政权/已到”。
- **evidence**: 安第斯考古/研究；Rowe。
- **carrier**: actor.tiw.lords；actor.tiw.people
- **constraint**: fact.tiw.inca=false at 500；后起（1450后）//争议；约500不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.tiw.inca=false at 500；后起（1450后）。
- **valid_from**: 1450
- **valid_to**: 1533
- **sources**（1 项）

### 安第斯考古/研究；Rowe
- **label**: 安第斯考古/研究；Rowe
- **note**: 后：印加1450；约500未发生；争议。

## fact.tiw.spanish
- **id**: fact.tiw.spanish
- **region_id**: OZ-11
- **domain**: 西班牙1533/殖民（后/条件性）
- **aspect**: 安
- **statement**: 后起条件性（1533后）：西班牙/殖民/印加；约500未发生（false）；非“必然/政权/已到”。
- **evidence**: 殖民早期编年（后）/研究。
- **carrier**: actor.tiw.lords；actor.tiw.people
- **constraint**: fact.tiw.spanish=false at 500；后起（1533后）//争议；约500不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.tiw.spanish=false at 500；后起（1533后）。
- **valid_from**: 1533
- **valid_to**: 1600
- **sources**（1 项）

### 殖民早期编年（后）/研究
- **label**: 殖民早期编年（后）/研究
- **note**: 后：西班牙1533/殖民；约500未发生；争议。
- **registers**（2 项）

## registers
- **region**: OZ-11
- **register**: tuber_food
- **value**: 0
- **unit**: 石（块茎/藜麦，试点估算）
- **year**: 500
- **basis**: 农民/块茎/骆马/仓储/劳役；数字为试点估算
- **note**: 块茎/藜麦领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。

## registers
- **region**: OZ-11
- **register**: caravan_goods
- **value**: 0
- **unit**: 件（驼队/商货，试点估算）
- **year**: 500
- **basis**: 王/属邦/道路/朝圣/交换/贸易；数字为试点估算
- **note**: 驼队/商货领域量登记；入口0；政策/流量叠加；非固定加成，待校准。
- **flows**（2 项）

## flow.tiw.tuber
- **id**: flow.tiw.tuber
- **region**: OZ-11
- **register**: tuber_food
- **op**: add
- **value**: 200
- **unit**: 石（块茎/藜麦，试点估算）
- **requires**: fact.tiw.tiwanaku；fact.tiw.qollqa
- **startYear**: 500
- **endYear**: 1100
- **note**: 以约500垂直生态/块茎/骆马/农民/仓储/劳役为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: Kolata 1993；Isbell & McEwan 1991；考古

## flow.tiw.caravan
- **id**: flow.tiw.caravan
- **region**: OZ-11
- **register**: caravan_goods
- **op**: add
- **value**: 40
- **unit**: 件（驼队/商货，试点估算）
- **requires**: fact.tiw.tiwanaku；fact.tiw.wari
- **startYear**: 500
- **endYear**: 1100
- **note**: 以约500道路/朝圣/交换/贸易/块茎/骆马为基础的年度领域量流量；；非固定加成；试点估算，待校准。
- **evidence_refs**: Isbell & McEwan 1991；Kolata 1993；考古
