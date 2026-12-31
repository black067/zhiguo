# 查文 · seat.andes-south-america.chavin

- 编号：seat.andes-south-america.chavin
- 入局年：-900
- 起始年：-900；主盘终年 1900
- 该席全部可入局年（号表）：-900（本文件为其中 -900 年）
- 来源条数：3
- 原文字数（汉字，含全部字段）：约 9,458
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.andes-south-america.chavin
- **dossier_ref**: dossier.andes-south-america.chavin
- **area_era_ref**: OZ-11-B2
- **start_year**: -900
- **entry_year**: -900
- **entry_period**: E2

## arena
- **forums**（1 项）

### venue.chavin.temple
- **id**: venue.chavin.temple
- **name**: 查文德万塔尔/老神庙—新神庙—祭司/朝圣（约-900）
- **note**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/无文字/分期争议；后瓦里等。
- **vetoes**（2 项）

### vetoes
- **who**: 祭司/酋长
- **note**: 祭司/酋长/属邦/朝圣/贸易；后瓦里等。

### vetoes
- **who**: 村社/村社农民
- **note**: 玉米/骆马/渔猎/朝圣/供奉/劳役/承担/逃徙/抵抗。
- **ruling_coalition**（2 项）

## 祭司—酋长—属邦
- **name**: 祭司—酋长—属邦
- **role**: 约-900查文神庙/祭司/朝圣/属邦；后瓦里等。

## 村社/村社农民—玉米/马铃薯/渔猎
- **name**: 村社/村社农民—玉米/马铃薯/渔猎
- **role**: 玉米/骆马/渔猎/供奉/贸易；承担/合作/抵抗。
- **initial_goal_cluster_refs**: goal.chavin.order
- **initial_current_refs**: current.chavin.temple-order；current.chavin.maize-order
- **in_force_policies**: clause.chavin.maize
- **actor_refs**: actor.chavin.priests；actor.chavin.chief；actor.chavin.people

## entry_card
- **who_rules**: 祭司—酋长—属邦/朝圣者
- **promise**: 约-900查文神庙—祭司—神谕—朝圣—玉米/骆马/渔猎/贸易—无文字/分期争议；后瓦里等；不写“单一源头/政权/单一民族”。
- **who_waits_for_failure**: 祭司（神庙/供奉）；酋长（属邦/朝圣）；农民/渔民/牧人（供奉/劳役/逃徙）
- **debts**: 神庙/祭司/朝圣/交换秩序；玉米/骆马/渔猎/供奉；属邦/酋长/自治/条件性
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.chavin.temple
- **note**: 约-900查文祭司/朝圣。

### bottlenecks
- **fact**: fact.chavin.maize
- **note**: 玉米/骆马/渔猎/村社/农民/渔民。

### bottlenecks
- **fact**: fact.chavin.trade
- **note**: 内陆/海岸/骆马/交换/黑曜石/贝壳/条件性。
- **undercurrents**: 祭司/神庙 vs 酋长（供奉/自治）；农民/渔民/牧人 vs 供奉/劳役/朝圣（承担/逃徙/抵抗）；多中心/地方传统 vs 查文“母文明单一源头”叙事
- **paths**: 祭司—酋长—属邦—农民/渔民/牧人/供奉/朝圣；后瓦里—蒂瓦纳库—印加
- **regions**: OZ-11；OZ-11-B2
- **world_mode**: historical_mixed

## horizon
- **start_year**: -900
- **end_year**: -200
- **label**: 查文（约-900—-200）
- **note**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/无文字/分期争议；后瓦里等；不写“单一源头/政权/单一民族”。

## visibility
- **default**: court
- **note**: 祭司/酋长/朝圣者；农民/渔民/牧人/妇女/儿童多经神庙/考古/图像/研究推断。
- **composite_note**: 真实神庙/祭司/图像/考古为主；农民/渔民/牧人/妇女/儿童为据证复合；数字（玉米/供奉/朝圣/贸易）为约数/争议/试点估算。
- **evidence**（1 项）

## ev.chavin.900bc
- **id**: ev.chavin.900bc
- **statement**: 约-900查文祭司/朝圣/玉米/骆马/渔猎/贸易/无文字/分期争议；后瓦里等。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Rowe；Kembel & Chávez；考古/图像
- **date**: 约-900
- **place**: 查文德万塔尔/安第斯中北部
- **uncertain**: 年代/分期/规模为约数/争议
- **disputes**（1 项）

## dispute.chavin.character
- **id**: dispute.chavin.character
- **question**: 约-900查文是“神庙—祭司—神谕—朝圣—交换网络/多中心”，还是“单一源头/政权”？
- **positions**: Burger 1992/Burger & Salazar 1993/Rowe/Kembel & Chávez/考古；神庙/朝圣/交换/多中心/分期争议；不写“单一源头/政权”。
- **note**: 写具体神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/分期争议。

## composite_mark
- **type**: mixed
- **reason**: 真实神庙/祭司/图像/考古为主；农民/渔民/牧人/妇女/儿童为据证复合；数字为约数/争议/试点估算。
- **composite_part**: 农民/渔民/牧人/妇女/儿童/村社；玉米/供奉/朝圣/贸易规模为约数/估算
- **source_confidence**: medium
- **notes**: W8 席位包（同批）；时点严格约-900；无 event/node/failureConditions；人物细节留 W9+。

## 档案与史料说明（dossier）

- **id**: dossier.andes-south-america.chavin

## names
- **endonym**: 查文德万塔尔/查文（考古命名；无文字自述）；后：瓦里等
- **exonyms**: 查文/查文德万塔尔（考古/研究）；安第斯中北部/秘鲁（现代）；中国/研究 查文文化
- **period**: 约-900—-200（本 pack 取约-900；瓦里等后）

## composite_mark
- **type**: mixed
- **reason**: 真实神庙/祭司/图像/考古为主；农民/渔民/牧人/妇女/儿童为据证复合；数字为约数/估算。
- **composite_part**: 农民/渔民/牧人/妇女/儿童/村社；玉米/供奉/朝圣/贸易规模为约数/估算
- **real_name_status**: debated
- **composite_provenance**: 据查文德万塔尔神庙/图像/考古及研究（Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez）重构；无文字；年代/分期/规模有争议。
- **basis**: earth-historical
- **fictionalization_note**: 不虚构人物对话/心理；不写死具体祭司/酋长名；不写“单一源头/政权/单一民族”；考古争议并列。
- **region_refs**: OZ-11；SR-11-02；OZ-11-B2
- **production_facts**: fact.chavin.temple；fact.chavin.maize；fact.chavin.trade；fact.chavin.metal；fact.chavin.wari；fact.chavin.inca
- **relation_instances**: relation.chavin.pilgrimage；relation.chavin.maize
- **tradition_refs**: tradition.chavin.oracle；tradition.chavin.ancestor
- **actor_refs**: actor.chavin.priests；actor.chavin.chief；actor.chavin.people
- **institution_refs**: institution.chavin.temple
- **internal_differences**（2 项）

## internal_differences
- **cleavage**: 祭司/神庙 vs 酋长
- **note**: 神谕/朝圣/供奉/自治/；非“单一神权/铁板”。
- **evidence**: Burger 1992; Burger & Salazar 1993。

## internal_differences
- **cleavage**: 村社/农民/渔民/牧人 vs 神庙/供奉/劳役
- **note**: 玉米/骆马/渔猎/供奉/承担/逃徙/抵抗。
- **evidence**: 考古/研究；Burger/Rowe。
- **conflicts**（1 项）

## conflict.chavin.900bc
- **id**: conflict.chavin.900bc
- **when**: 约-900—-200
- **between**: 查文祭司/酋长 vs 村社/属邦/多中心/外部
- **issue**: 约-900神庙/神谕/朝圣/供奉/贸易/玉米/骆马/渔猎；后瓦里等。
- **outcome**: 神庙/祭司/朝圣/供奉/贸易；农民/渔民/牧人承担；后瓦里等；/争议。
- **evidence_status**: debated
- **note**: Burger 1992/Rowe/Kembel & Chávez；分期有争议。
- **external_links**（1 项）

## 安第斯—太平洋海岸—亚马孙—的的喀喀
- **ref**: NET-11
- **name**: 安第斯—太平洋海岸—亚马孙—的的喀喀
- **note**: 约-900查文德万塔尔—内陆/海岸/骆马/黑曜石/贝壳/玉米/马铃薯/渔猎（条件性）；后瓦里等。
- **succession_graph**（1 项）

## succession_graph
- **from**: 查文（约-900）
- **to**: 瓦里/蒂瓦纳库（后）—印加（后）
- **year**: -200
- **type**: 后条件/多向演化
- **note**: 后瓦里等；/争议；非“单一源头/政权/必然”。
- **condition**: 后起。
- **seat_refs**: seat.andes-south-america.chavin
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B2/E2（约-900入局）
- **current_ref**: current.chavin.temple-order
- **note**: 神庙/神谕/朝圣/冶金/图像：约-900即具（temple/metal）。

## currents_by_era
- **era**: B2/E2（约-900入局）
- **current_ref**: current.chavin.maize-order
- **note**: 玉米/骆马/渔猎/贸易：约-900即具（maize/trade）。

## currents_by_era
- **era**: B2（后/条件性）
- **candidate_ref**: current.chavin.wari
- **note**: 瓦里等（后）；fact.chavin.wari=false。
- **sources**（3 项）

## 查文德万塔尔神庙/图像/考古
- **label**: 查文德万塔尔神庙/图像/考古
- **type**: primary
- **note**: 神庙/祭司/朝圣/图像/冶金/陶器/条件性。；成书/年代待考；W11 书目补全

## Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez
- **label**: Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez
- **type**: secondary
- **note**: 查文/神庙/朝圣/交换/分期；多视角/争议；不写“单一源头/政权”。

## 安第斯考古/陶器/冶金/放射性测年（研究）
- **label**: 安第斯考古/陶器/冶金/放射性测年（研究）
- **type**: secondary
- **note**: 约-900/分期/冶金/陶器/交换；年代与规模有争议。；成书/年代待考；W11 书目补全
- **evidence**（1 项）

## ev.dossier.chavin.900bc
- **id**: ev.dossier.chavin.900bc
- **statement**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/无文字/分期争议；后瓦里等。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Rowe；Kembel & Chávez
- **disputes**（1 项）

## dispute.dossier.chavin.character
- **id**: dispute.dossier.chavin.character
- **question**: 约-900查文是“神庙—祭司—神谕—朝圣—交换网络/多中心”，还是“单一源头/政权”？
- **positions**: Burger/Rowe/Kembel & Chávez/考古；神庙/朝圣/交换/多中心/分期争议；不写“单一源头/政权”。
- **note**: 写具体神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/分期争议。
- **source_confidence**: medium
- **recorded_by**（1 项）

## recorded_by
- **who**: 查文神庙/图像/考古/研究
- **perspective**: 考古/研究视角；无文字自述；对农民/渔民/牧人/妇女/儿童有选择性记录。
- **silences**（1 项）

## silences
- **who**: 村社农民/妇女/儿童/村社
- **what**: 玉米/骆马/渔猎/供奉/朝圣/村社/家庭/疾病/逃徙的亲历
- **why**: 无文字；经神庙/图像/考古/研究推断。
- **evidence_status**: inferred
- **recorded_by**: 神庙/图像/考古；研究
- **perspective**: 考古/研究视角；本包以制度/推断补足。
- **silences_note**: 沉默源于无文字与农民/渔民/牧人/妇女/儿童多无自述，非“无历史”；本包以制度/推断补足，不虚构对话。
- **counterfactual_marks**（1 项）

## counterfactual_marks
- **mark**: 不写“必然瓦里等/单一源头/政权”：均为约-900后条件性发展；若神庙/朝圣/贸易/多中心条件不同，可能不同。
- **status**: counterfactual
- **must_not_collapse**: 不写“单一源头/政权/单一民族/铁板”：写查文神庙/祭司/朝圣/交换/多中心/分期争议。；不写“无文字=无历史/原始/史前”：写图像/口传/神庙/考古/交换/玉米/骆马/渔猎。；不写“瓦里等”为约-900已发生或必然。；不忽略村社农民的玉米/马铃薯/渔猎/供奉/劳役/承担/逃徙/抵抗。
- **key_debates**（2 项）

## key_debates
- **debate**: 约-900查文的性质：神庙—祭司—神谕—朝圣—交换网络/多中心，还是“单一源头/政权”？
- **positions**: Burger/Rowe/Kembel & Chávez/考古；有争议。

## key_debates
- **debate**: 查文冶金/陶器分期与影响范围：早/晚、核心/地方、与瓦里/蒂瓦纳库关系；有争议。
- **positions**: Burger & Salazar/Kembel & Chávez/考古；/争议。
- **sensitivity_notes**: 约-900年代/分期/规模/人口/供奉/贸易无确数；数字为约数/争议/试点估算。；无文字；图像/口传/考古有争议；不写“原始/无历史”。；瓦里等后起；不写“单一源头/政权/必然”。
- **avoid_list**: “单一源头/政权/单一民族/铁板”；“原始/无历史/史前/落后/野蛮/文明等级”；“约-900已瓦里/已蒂瓦纳库/已印加/已印加政权”
- **notes**: W8 席位包（同批）；时点严格约-900；无 event/node/failureConditions。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.chavin.temple**: 是
- **fact.chavin.maize**: 是
- **fact.chavin.trade**: 是
- **fact.chavin.metal**: 是
- **fact.chavin.wari**: 否
- **fact.chavin.inca**: 否
- **actors**（3 项）

## actor.chavin.priests
- **id**: actor.chavin.priests
- **name**: 祭司—查文德万塔尔（约-900）
- **archetype**: intermediary_executor

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.chavin.pilgrimage；relation.chavin.maize
- **identity**: 约-900祭司/查文德万塔尔/图像/朝圣；后瓦里等。
- **org**: 祭司—查文德万塔尔/图像/朝圣
- **resources**: 查文德万塔尔/图像/神谕；祭司/口传/仪式/朝圣/供奉；玉米/骆马/渔猎/贸易/条件性

### organization
- **type**: 祭司—查文德万塔尔
- **reach**: 查文德万塔尔/安第斯中北部；约-900—-200
- **note**: 约-900祭司/朝圣/图像/交换；；非“单一神权/单一源头/政权”。
- **channels**（2 项）

### 祭司/朝圣/供奉/图像
- **name**: 祭司/朝圣/供奉/图像

### 玉米/骆马/渔猎/贸易
- **name**: 玉米/骆马/渔猎/贸易
- **exit_options**: 地方/多中心/条件性；神庙/朝圣/衰落/条件性；后瓦里等
- **venues**: venue.chavin.temple
- **demands**: 神庙/神谕/朝圣/供奉/图像；玉米/骆马/渔猎/贸易；属邦/酋长/自治/条件性
- **red_lines**: 神庙/神谕/朝圣/供奉；图像/口传/仪式；属邦/自治/条件性
- **posture**: 约-900祭司/朝圣—酋长—村社；；非“单一神权/单一源头/政权”。
- **alliances**: 酋长（供奉/朝圣）；村社/农民/渔民（供奉/合作）；属邦/朝圣者（条件性）
- **rivals**: 地方/多中心/条件性；酋长（自治/条件性）；后瓦里等
- **evidence**（1 项）

### ev.actor.chavin.priests
- **id**: ev.actor.chavin.priests
- **statement**: 约-900祭司/查文德万塔尔/朝圣/图像；；后瓦里等。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Rowe

## actor.chavin.chief
- **id**: actor.chavin.chief
- **name**: 酋长—朝圣/供奉/贸易（约-900）
- **archetype**: ruling_coalition

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.chavin.pilgrimage；relation.chavin.maize
- **identity**: 约-900酋长/朝圣/供奉/贸易/玉米/骆马/渔猎；；后瓦里等。
- **org**: 酋长—村社/朝圣/供奉
- **resources**: 酋长/村社/朝圣/供奉/贸易；玉米/骆马/渔猎/黑曜石/贝壳；祭司/神庙/神谕/条件性

### organization
- **type**: 酋长—村社/朝圣/供奉
- **reach**: 查文德万塔尔/安第斯中北部/海岸/内陆；约-900—-200
- **note**: 约-900酋长/朝圣/供奉/贸易；；非“政权/单一民族/集权”。
- **channels**（2 项）

### 酋长/村社/朝圣/供奉/贸易
- **name**: 酋长/村社/朝圣/供奉/贸易

### 玉米/骆马/渔猎/黑曜石/贝壳
- **name**: 玉米/骆马/渔猎/黑曜石/贝壳
- **exit_options**: 属邦/自治/条件性；地方/多中心；后瓦里等
- **venues**: venue.chavin.temple
- **demands**: 属邦/村社/朝圣/供奉/贸易；玉米/骆马/渔猎；祭司/神庙/神谕/条件性
- **red_lines**: 属邦/村社/朝圣/供奉；玉米/骆马/渔猎；祭司/神庙/条件性
- **posture**: 约-900酋长—村社—祭司/神庙；；非“政权/单一民族/集权”。
- **alliances**: 祭司/神庙（供奉/朝圣）；村社/农民/渔民（合作/被组织）；属邦/条件性
- **rivals**: 属邦/自治/条件性；地方/多中心；后瓦里等
- **evidence**（1 项）

### ev.actor.chavin.chief
- **id**: ev.actor.chavin.chief
- **statement**: 约-900酋长/朝圣/供奉/贸易。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Rowe

## actor.chavin.people
- **id**: actor.chavin.people
- **name**: 村社/村社农民—玉米/马铃薯/渔猎（约-900）
- **archetype**: producer

### position
- **region**: OZ-11
- **relation_instance_refs**: relation.chavin.maize；relation.chavin.pilgrimage
- **identity**: 约-900村社农民/村社/玉米/骆马/渔猎/供奉。
- **org**: 村社农民—村社/玉米/渔猎
- **resources**: 玉米/骆马/渔猎/村社/农民/渔民/牧人；工匠/妇女/儿童/口传/方言/劳力；供奉/劳役/朝圣/条件性

### organization
- **type**: 村社农民—村社
- **reach**: 查文德万塔尔/海岸/内陆/村社；约-900—-200
- **note**: 约-900农民/渔民/牧人/工匠/妇女/儿童/玉米/骆马/渔猎/供奉；承担/合作/逃徙/抵抗；非“原始/无历史/单一”。
- **channels**（2 项）

### 农民/渔民/牧人/工匠/妇女/儿童/村社/玉米/渔猎
- **name**: 农民/渔民/牧人/工匠/妇女/儿童/村社/玉米/渔猎

### 供奉/劳役/朝圣/条件性
- **name**: 供奉/劳役/朝圣/条件性
- **exit_options**: 逃徙/移居/条件性；抵抗/条件性；入神庙/朝圣/条件性
- **venues**: venue.chavin.temple
- **demands**: 玉米/骆马/渔猎/生存；村社/家庭/妇女/儿童；不被夺田/不被重役
- **red_lines**: 生存/村社/家庭；不被夺田/不被重役；供奉/劳役/条件性
- **posture**: 约-900农民/渔民/牧人/工匠/妇女/儿童—村社；玉米/骆马/渔猎/供奉/承担/逃徙/抵抗；非“原始/无历史/单一/无冲突”。
- **alliances**: 村社/农民/渔民/牧人（互助/条件性）；祭司/神庙（合作/供奉/条件性）
- **rivals**: 祭司/神庙（供奉/劳役/条件性）；酋长（属邦/租税）；后瓦里等
- **evidence**（1 项）

### ev.actor.chavin.people
- **id**: ev.actor.chavin.people
- **statement**: 约-900村社农民/村社/玉米/骆马/渔猎/供奉；；为据证复合。
- **evidence_status**: inferred
- **source_refs**: 考古/研究；Burger 1992；Rowe
- **relations**（2 项）

## relation.chavin.pilgrimage
- **id**: relation.chavin.pilgrimage
- **region_id**: OZ-11
- **sector**: 祭司/神庙—酋长/属邦/村社—神谕/供奉/交换（约-900）
- **type**: 祭司—酋长/村社—供奉/交换（并存/条件性）

### fields
- **possession_control**: 神庙/圣所/图像/神谕/供奉/朝圣；祭司/酋长/村社；非“现代产权/单一神权/政权”。
- **labor_coercion_consent**: 村社/农民/渔民/牧人承担神庙/朝圣/供奉/劳役/图像/仪式；祭司/酋长；习俗/强制/合作；逃徙/抵抗（条件性）。
- **surplus_extraction**: 供奉/布施/朝圣/玉米/骆马/渔猎/黑曜石/贝壳；祭司/神庙/酋长/条件性。
- **exchange_credit_redistribution**: 供奉/交换/黑曜石/贝壳/玉米/马铃薯/骆马/内陆/海岸/；互惠/再分配/条件性。
- **membership_exit**: 村社/属邦/祭司/酋长/朝圣者；逃徙/移居/入神庙/条件性。
- **legitimation_opposition**: “神庙/祭司/朝圣/供奉”与供奉/劳役/交换事实；合法性与异议。
- **terms**: 祭司/酋长/朝圣者；供奉/交换/玉米/骆马/渔猎；后瓦里等

### predominance
- **status**: 主导（约-900神庙/祭司/供奉/交换）；后瓦里等（条件性）
- **basis**: Burger 1992; Burger & Salazar 1993; 考古。

### coexistence
- **with**: relation.chavin.maize
- **mode**: 并存/互嵌（供奉/交换 vs 玉米/骆马/渔猎）
- **reversal_paths**: 地方/多中心/条件性；村社/逃徙/抵抗/条件性；后瓦里等
- **recent_changes**: 约-900查文神庙/祭司/供奉/交换；后瓦里等。

### settlement
- **region**: OZ-11
- **register**: offerings

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.chavin.temple；fact.chavin.trade
- **note**: 期结算示意：供奉/交换/祭司的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; 考古
- **label**: Burger 1992; Burger & Salazar 1993; 考古
- **note**: 约-900神庙/供奉/交换；争议。

## relation.chavin.maize
- **id**: relation.chavin.maize
- **region_id**: OZ-11
- **sector**: 村社/农民/渔民/牧人—玉米/骆马/渔猎—神庙/酋长/贡赋（约-900）
- **type**: 村社/农民/渔民/牧人—酋长/祭司/神庙—玉米/骆马/渔猎/供奉（并存/条件性）

### fields
- **possession_control**: 田亩/玉米/马铃薯/骆马/渔场/村社；农民/渔民/牧人/村社/酋长/神庙；非“现代产权/原始公社/单一”。
- **labor_coercion_consent**: 农民/渔民/牧人/妇女/儿童承担玉米/骆马/渔猎/供奉；习俗/强制/合作；逃徙/抵抗（条件性）。
- **surplus_extraction**: 玉米/骆马/渔猎/供奉/酋长/神庙/条件性。
- **exchange_credit_redistribution**: 玉米/骆马/渔猎/黑曜石/贝壳/交换/朝圣/；互惠/再分配/条件性。
- **membership_exit**: 村社/属邦/农民/渔民/牧人/方言；逃徙/移居/条件性。
- **legitimation_opposition**: “酋长/祭司/神庙/玉米/骆马/渔猎/供奉”与供奉/劳役/交换事实；合法性与异议。
- **terms**: 村社/村社农民；玉米/骆马/渔猎/供奉；后瓦里等

### predominance
- **status**: 并存/条件性（约-900玉米/骆马/渔猎/村社/农民/渔民/牧人）；后瓦里等（条件性）
- **basis**: Burger 1992; 考古。

### coexistence
- **with**: relation.chavin.pilgrimage
- **mode**: 并存/互嵌（玉米/骆马/渔猎 vs 供奉/交换）
- **reversal_paths**: 村社/逃徙/抵抗/条件性；地方/多中心；后瓦里等
- **recent_changes**: 约-900玉米/骆马/渔猎/村社/农民/渔民/牧人/供奉/劳役；后瓦里等。

### settlement
- **region**: OZ-11
- **register**: maize_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.35
- **coercion**: 0.35
- **requires**: fact.chavin.maize；fact.chavin.trade
- **note**: 期结算示意：玉米/骆马/渔猎/村社的提取—激励—强制组合；非固定加成，为内部模拟估计。
- **sources**（1 项）

### Burger 1992; 考古
- **label**: Burger 1992; 考古
- **note**: 约-900玉米/骆马/渔猎/村社/供奉；争议。
- **institutions**（1 项）

## institution.chavin.temple
- **id**: institution.chavin.temple
- **type**: 查文德万塔尔神庙—祭司/朝圣—酋长/属邦/村社—玉米/骆马/渔猎（约-900）
- **carrier**: 祭司/酋长/村社/村社农民
- **rules**: 查文祭司/朝圣/图像/供奉；酋长/村社/朝圣/交换/条件性；玉米/骆马/渔猎/供奉
- **resources**: 神庙/圣所/图像/神谕/祭司；酋长/村社/朝圣/供奉；玉米/骆马/渔猎/黑曜石/贝壳
- **venue_refs**: venue.chavin.temple
- **creation_conditions**: fact.chavin.temple；fact.chavin.maize
- **evidence**（1 项）

### ev.inst.chavin.temple
- **id**: ev.inst.chavin.temple
- **statement**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/供奉；后瓦里等。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Kembel & Chávez

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 祭司/酋长以供奉/交换/玉米/骆马/渔猎组织查文
- **who_benefits**: 祭司/神庙/酋长
- **who_bears**: 村社/村社农民
- **evidence**: Burger 1992; 考古。
- **consequence**: 供奉/劳役/玉米/骆马/渔猎；农民/渔民/牧人承担；合作/逃徙/抵抗。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 以神庙/神谕/朝圣/交换/属邦/酋长吸纳祭司/酋长/属邦/村社
- **who_benefits**: 祭司/神庙/酋长
- **who_bears**: 村社/村社农民
- **evidence**: Burger & Salazar 1993; 考古。
- **consequence**: 神庙/祭司/供奉/交换/玉米/骆马/渔猎；农民/渔民/牧人承担/被排除。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 考古/图像/后世/研究重释查文/查文神庙/祭司/朝圣/单一源头/政权
- **who_benefits**: 后世/研究/多视角
- **who_bears**: 村社/村社农民
- **evidence**: Burger 1992/Rowe/Kembel & Chávez。
- **consequence**: 查文/神庙/祭司/朝圣/交换/单一源头/政权等重释；争议；不写“单一源头/政权/单一民族”。
- **corruption**（1 项）

#### corruption
- **trigger**: 地方/多中心/神庙/朝圣/供奉/；瓦里等后
- **who_benefits**: 地方/多中心/酋长/后瓦里等（条件性）
- **who_bears**: 村社/村社农民
- **evidence**: Burger 1992; 考古。
- **consequence**: 地方/多中心/神庙/供奉/朝圣/后瓦里等；；争议。
- **notes**: 约-900查文德万塔尔；非“单一源头/政权/单一民族/铁板”。
- **venues**（1 项）

## venue.chavin.temple
- **id**: venue.chavin.temple
- **name**: 查文德万塔尔/老神庙—新神庙—祭司/朝圣/酋长/村社（约-900）
- **who_enters**: 祭司/酋长/朝圣者；村社农民（间接）；后瓦里等（后）
- **procedure**: 祭司/朝圣/供奉/图像/仪式/玉米/骆马/渔猎/交换；酋长/村社/供奉/劳役
- **veto_points**: 地方/多中心/条件性；村社/农民/渔民/牧人/逃徙/抵抗；后瓦里等
- **scope**: 约-900查文祭司/朝圣/玉米/骆马/渔猎/供奉/交换。

### records_leakage
- **records**: 神庙/图像/考古/研究
- **leakage**: 无文字；村社农民/妇女/儿童多无自述；经考古/研究推断；数字为估算
- **active_when**: 约-900（查文德万塔尔）；后瓦里等
- **evidence**（1 项）

### ev.venue.chavin.temple
- **id**: ev.venue.chavin.temple
- **statement**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎；后瓦里等。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Kembel & Chávez
- **notes**: 非“现代议会/单一神权/单一源头/政权”；写具体神庙/祭司/朝圣/玉米/骆马/渔猎。
- **traditions**（2 项）

## tradition.chavin.oracle
- **id**: tradition.chavin.oracle
- **local_name**: 查文德万塔尔—祭司/图像/朝圣/供奉（约-900）
- **category**: religion

### provenance
- **period**: 约-900—-200（本 pack 取约-900）
- **era_band**: B2
- **year_start**: -900
- **year_end**: -200
- **region**: OZ-11

### texts
- **oral**: 祭司/口传/图像/仪式/朝圣/条件性
- **written**: 神庙/图像/考古/研究；Burger 1992; Rowe; Kembel & Chávez
- **symbols**: 神庙/图像/神谕/朝圣/供奉/祭司；美洲豹/鹰/蛇/人神/祭司/条件性；后瓦里等
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；神庙/神谕/朝圣/图像/条件性
- **carriers**: 祭司/酋长/朝圣者；村社/村社农民/妇女/儿童（条件性）
- **institutions**（1 项）

### 查文德万塔尔神庙—祭司/朝圣/供奉
- **name**: 查文德万塔尔神庙—祭司/朝圣/供奉

### status
- **state**: 约-900神庙/祭司/图像/朝圣/供奉与酋长/村社/玉米/骆马/渔猎并存；后瓦里等；非“单一神权/原始/无历史/单一源头/政权”。
- **evidence**: Burger 1992; Burger & Salazar 1993; 考古。
- **reinterpretation_evidence**: 约-900查文神庙/祭司/朝圣/供奉/图像；后瓦里等。；后世/研究重释查文/神庙/祭司/朝圣/单一源头/政权；争议；不写“单一源头/政权/原始/无历史”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: chavin.oracle
- **locale**: 图像/口传/仪式/考古（无文字，条件性）
- **original**: 神庙/图像/神谕/朝圣/供奉/祭司
- **translated**: 酋长/村社/村社农民/妇女/儿童/条件性
- **period**: 约-900—-200（后：瓦里等后）
- **carriers**: 祭司/酋长/朝圣者
- **note**: 后世/研究重释；；非“单一源头/政权/原始/无历史”。
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez; 考古
- **label**: Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez; 考古
- **note**: 约-900神庙/祭司/朝圣/图像；争议。
- **linked_currents**: current.chavin.temple-order
- **misreadings**: “神庙/祭司/朝圣”读成“单一神权/原始/无历史/单一源头/政权”；约-900查文读成“已瓦里/已蒂瓦纳库/已印加/单一民族”

### reachability
- **rarity**: common
- **basis**: 约-900年神庙/祭司/朝圣/图像已具；入场即具
- **path**: seat.andes-south-america.chavin -900 初始传统
- **seat_refs**: seat.andes-south-america.chavin
- **year_window**: -900；-200

## tradition.chavin.ancestor
- **id**: tradition.chavin.ancestor
- **local_name**: 查文/安第斯—祖先/精灵/山川/鹰/蛇/美洲豹/萨满/占卜/口传（约-900，考古/图像条件性）
- **category**: ritual_law

### provenance
- **period**: 约-900—-200（本 pack 取约-900）
- **era_band**: B2
- **year_start**: -900
- **year_end**: -200
- **region**: OZ-11

### texts
- **oral**: 祖先/精灵/山川/鹰/蛇/美洲豹/萨满/占卜/口传/仪式/方言/条件性
- **written**: 图像/器物/神庙/考古/研究；Burger 1992/Rowe
- **symbols**: 祖先/精灵/山川/鹰/蛇/美洲豹/萨满/占卜；查文神庙/祭司/朝圣/玉米/骆马/渔猎；后瓦里等
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity；祖先/精灵/山川/萨满/占卜/口传/条件性
- **carriers**: 村社/村社农民/萨满/妇女/儿童；祭司/神庙/酋长（条件性）
- **institutions**（1 项）

### 村社—祖先/精灵/山川/萨满/占卜/口传/条件性
- **name**: 村社—祖先/精灵/山川/萨满/占卜/口传/条件性

### status
- **state**: 约-900祖先/精灵/山川/鹰/蛇/美洲豹/萨满/占卜与查文神庙/祭司/朝圣/酋长/村社/玉米/骆马/渔猎并存；后瓦里等；非“原始/单一信仰/无历史/铁板”。
- **evidence**: 图像/器物/考古；Burger/Rowe。
- **reinterpretation_evidence**: 约-900祖先/精灵/山川/萨满/占卜/口传/查文神庙/祭司/村社/玉米/骆马/渔猎。；后世/研究重释祖先/精灵/萨满/占卜/口传/原始/单一信仰/单一源头；争议；不写“原始/单一信仰/无历史/铁板”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: chavin.ancestor
- **locale**: 图像/口传/仪式/方言/条件性
- **original**: 祖先/精灵/山川/鹰/蛇/美洲豹/萨满/占卜
- **translated**: 村社/村社农民/妇女/儿童/祭司/条件性
- **period**: 约-900—-200（后：瓦里等后）
- **carriers**: 村社/村社农民/萨满/妇女/儿童
- **note**: 后世/研究重释；；非“原始/单一信仰/无历史/铁板”。
- **sources**（1 项）

### 图像/器物/考古；Burger 1992; Rowe
- **label**: 图像/器物/考古；Burger 1992; Rowe
- **note**: 约-900祖先/精灵/山川/萨满/占卜/口传；争议。
- **linked_currents**: current.chavin.maize-order；current.chavin.temple-order
- **misreadings**: “祖先/精灵/山川/萨满/占卜/口传”读成“原始/单一信仰/无文化/无历史/铁板”；约-900查文读成“已瓦里/已蒂瓦纳库/已印加/单一源头/政权”

### reachability
- **rarity**: common
- **basis**: 约-900年祖先/精灵/山川/萨满/占卜/口传已具；入场即具
- **path**: seat.andes-south-america.chavin -900 初始传统
- **seat_refs**: seat.andes-south-america.chavin
- **year_window**: -900；-200
- **currents**（2 项）

## current.chavin.temple-order
- **id**: current.chavin.temple-order

### context
- **region**: OZ-11
- **era**: B2
- **year**: -900
- **band_id**: B2
- **seat**: seat.andes-south-america.chavin
- **society**: 查文祭司/酋长/村社/农民/渔民
- **conditions**: fact.chavin.temple；fact.chavin.metal
- **carriers**: actor.chavin.priests；actor.chavin.chief
- **local_name**: 查文德万塔尔—祭司—朝圣/供奉/图像/冶金（约-900）
- **gloss**: 约-900查文神庙/祭司/朝圣/图像/冶金/供奉；后瓦里等；非“单一源头/政权/单一神权”。

### claims
- **authority**: 祭司/酋长；；非单一神权/政权。
- **obligation**: 村社/村社农民承担供养/供奉/劳役；逃徙/抵抗。
- **wealth_labor**: 玉米/骆马/渔猎/图像/冶金/供奉/交换。
- **family_gender**: 村社/家户/婚姻/妇女/儿童/口传/方言。
- **sacred_ritual**: 神庙/祭司/朝圣/图像/祖先/精灵/萨满/占卜。
- **membership**: 祭司/酋长/村社/朝圣者；逃徙/入神庙。

### derived_from
- **tradition_refs**: tradition.chavin.oracle；tradition.chavin.ancestor
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 查文神庙/图像；Burger 1992；Rowe
- **triggering_facts**: fact.chavin.temple；fact.chavin.metal
- **linked_traditions**: tradition.chavin.oracle；tradition.chavin.ancestor
- **carriers**: actor.chavin.priests；actor.chavin.chief；actor.chavin.people
- **organizations**（2 项）

### 祭司—查文德万塔尔/朝圣/供奉
- **name**: 祭司—查文德万塔尔/朝圣/供奉

### 酋长—村社/供奉
- **name**: 酋长—村社/供奉
- **institutions**（1 项）

### 查文德万塔尔神庙—祭司/朝圣/供奉
- **name**: 查文德万塔尔神庙—祭司/朝圣/供奉
- **channels**（3 项）

### 神庙/祭司/朝圣/图像/供奉
- **name**: 神庙/祭司/朝圣/图像/供奉

### 村社/农民/渔民/牧人/玉米/骆马/渔猎
- **name**: 村社/农民/渔民/牧人/玉米/骆马/渔猎

### 后瓦里等
- **name**: 后瓦里等
- **patrons**（1 项）

### 祭司/酋长
- **name**: 祭司/酋长
- **actions**（3 项）

### 约-900查文神庙/祭司/朝圣/供奉
- **name**: 约-900查文神庙/祭司/朝圣/供奉

### 村社/农民/渔民/牧人/供奉/劳役/逃徙/抵抗
- **name**: 村社/农民/渔民/牧人/供奉/劳役/逃徙/抵抗

### 后瓦里等
- **name**: 后瓦里等
- **texts_slogans**: 查文神庙/祭司/朝圣；玉米/骆马/渔猎/供奉/交换；后瓦里等

### stance_to
- **relation**: 祭司—酋长/村社—供奉/交换
- **goal**: 支持“约-900查文/神庙/神谕/朝圣/供奉”目标（条件性）
- **policy**: 支持 policy.chavin.pilgrimage（入口）/ policy.chavin.maize（在行）
- **allies**（3 项）

### actor.chavin.priests
- **name**: actor.chavin.priests

### actor.chavin.chief（条件性）
- **name**: actor.chavin.chief（条件性）

### actor.chavin.people（条件性）
- **name**: actor.chavin.people（条件性）
- **opponents**（3 项）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 村社/农民/渔民/牧人/逃徙/抵抗
- **name**: 村社/农民/渔民/牧人/逃徙/抵抗

### 后瓦里等
- **name**: 后瓦里等
- **repression**（1 项）

### repression
- **note**: 供奉/劳役/玉米/骆马/渔猎；农民/渔民/牧人/妇女/儿童承担；；非“极权/单一神权/单一源头/政权”。
- **co_optation**（1 项）

### co_optation
- **note**: 以神庙/神谕/朝圣/交换/属邦/酋长吸纳祭司/酋长/属邦/村社；农民/渔民/牧人承担/被排除。
- **factions**（4 项）

### 祭司/酋长
- **name**: 祭司/酋长

### 村社/村社农民/妇女/儿童
- **name**: 村社/村社农民/妇女/儿童

### 地方/多中心
- **name**: 地方/多中心

### 后瓦里等
- **name**: 后瓦里等
- **recent_evidence**: 约-900查文神庙/祭司/朝圣/供奉/图像/冶金。；后瓦里等。
- **appears_if**: fact.chavin.temple；fact.chavin.metal

### status
- **state**: 有组织/约-900查文神庙/祭司/朝圣/供奉/图像：约-900即具；后瓦里等；非“单一源头/政权/单一神权/单一民族”。
- **evidence**: Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez。
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; Rowe; 考古
- **label**: Burger 1992; Burger & Salazar 1993; Rowe; 考古
- **type**: secondary
- **note**: 约-900查文/神庙/祭司/朝圣/供奉；争议。

### reachability
- **rarity**: common
- **basis**: 约-900年入场即具（temple/metal）
- **path**: seat.andes-south-america.chavin -900 初始思潮
- **seat_refs**: seat.andes-south-america.chavin
- **year_window**: -900；-200

## current.chavin.maize-order
- **id**: current.chavin.maize-order

### context
- **region**: OZ-11
- **era**: B2
- **year**: -900
- **band_id**: B2
- **seat**: seat.andes-south-america.chavin
- **society**: 村社/村社农民/玉米/马铃薯/海岸渔猎/贸易
- **conditions**: fact.chavin.maize；fact.chavin.trade
- **carriers**: actor.chavin.people；actor.chavin.chief
- **local_name**: 村社/村社农民—玉米/骆马/渔猎/贸易（约-900）
- **gloss**: 约-900玉米/骆马/渔猎/村社/村社农民/贸易/供奉/劳役；；后瓦里等；非“原始/无历史/单一/单一源头/政权”。

### claims
- **authority**: 村社/酋长/祭司；；非集权/政权。
- **obligation**: 村社农民/妇女/儿童承担玉米/骆马/渔猎/供奉；逃徙/抵抗。
- **wealth_labor**: 玉米/骆马/渔猎/黑曜石/贝壳/交换/条件性。
- **family_gender**: 村社/家户/婚姻/妇女/儿童/口传/方言。
- **sacred_ritual**: 祖先/精灵/山川/萨满/占卜/神庙/祭司/朝圣/条件性。
- **membership**: 村社/属邦/农民/渔民/牧人/方言；逃徙/移居/条件性。

### derived_from
- **tradition_refs**: tradition.chavin.ancestor；tradition.chavin.oracle
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **text_refs**: 查文图像/器物；Burger 1992；Rowe
- **triggering_facts**: fact.chavin.maize；fact.chavin.trade
- **linked_traditions**: tradition.chavin.ancestor；tradition.chavin.oracle
- **carriers**: actor.chavin.people；actor.chavin.chief；actor.chavin.priests
- **organizations**（2 项）

### 村社/村社农民—玉米/骆马/渔猎/贸易
- **name**: 村社/村社农民—玉米/骆马/渔猎/贸易

### 酋长—村社/供奉/朝圣
- **name**: 酋长—村社/供奉/朝圣
- **institutions**（1 项）

### 查文德万塔尔神庙—祭司/朝圣/供奉
- **name**: 查文德万塔尔神庙—祭司/朝圣/供奉
- **channels**（3 项）

### 玉米/骆马/渔猎/村社/农民/渔民/牧人
- **name**: 玉米/骆马/渔猎/村社/农民/渔民/牧人

### 黑曜石/贝壳/交换/贸易/供奉/朝圣/条件性
- **name**: 黑曜石/贝壳/交换/贸易/供奉/朝圣/条件性

### 后瓦里等
- **name**: 后瓦里等
- **patrons**（1 项）

### 村社/村社农民/酋长
- **name**: 村社/村社农民/酋长
- **actions**（3 项）

### 约-900玉米/骆马/渔猎/村社/村社农民
- **name**: 约-900玉米/骆马/渔猎/村社/村社农民

### 供奉/交换/贸易/劳役/逃徙/抵抗
- **name**: 供奉/交换/贸易/劳役/逃徙/抵抗

### 后瓦里等
- **name**: 后瓦里等
- **texts_slogans**: 玉米/骆马/渔猎/村社/村社农民；交换/贸易/供奉/劳役；后瓦里等

### stance_to
- **relation**: 村社/村社农民—酋长/祭司/神庙—玉米/骆马/渔猎/供奉
- **goal**: 支持“约-900玉米/骆马/渔猎/村社/贸易”目标（条件性）
- **policy**: 支持 policy.chavin.maize（在行）/ policy.chavin.pilgrimage（入口）
- **allies**（3 项）

### actor.chavin.people
- **name**: actor.chavin.people

### actor.chavin.chief（条件性）
- **name**: actor.chavin.chief（条件性）

### actor.chavin.priests（条件性）
- **name**: actor.chavin.priests（条件性）
- **opponents**（3 项）

### 祭司/神庙/酋长（供奉/劳役/条件性）
- **name**: 祭司/神庙/酋长（供奉/劳役/条件性）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 后瓦里等
- **name**: 后瓦里等
- **repression**（1 项）

### repression
- **note**: 玉米/骆马/渔猎/供奉/农业/村社/农民/渔民/牧人/妇女/儿童承担；；非“极权/原始/无历史/单一/单一源头/政权”。
- **co_optation**（1 项）

### co_optation
- **note**: 以玉米/骆马/渔猎/交换/供奉/朝圣/属邦/酋长吸纳村社/农民/渔民/牧人；承担/被排除。
- **factions**（4 项）

### 村社/村社农民/妇女/儿童
- **name**: 村社/村社农民/妇女/儿童

### 祭司/神庙/酋长
- **name**: 祭司/神庙/酋长

### 地方/多中心
- **name**: 地方/多中心

### 后瓦里等
- **name**: 后瓦里等
- **recent_evidence**: 约-900玉米/骆马/渔猎/村社/村社农民/交换/供奉。；后瓦里等。
- **appears_if**: fact.chavin.maize；fact.chavin.trade

### status
- **state**: 有组织/约-900玉米/骆马/渔猎/村社/村社农民/贸易：约-900即具；后瓦里等；非“原始/无历史/单一/单一源头/政权”。
- **evidence**: Burger 1992; 考古。
- **sources**（1 项）

### Burger 1992; 考古/研究
- **label**: Burger 1992; 考古/研究
- **type**: secondary
- **note**: 约-900玉米/骆马/渔猎/村社/供奉；争议。

### reachability
- **rarity**: common
- **basis**: 约-900年入场即具（maize/trade）
- **path**: seat.andes-south-america.chavin -900 初始思潮
- **seat_refs**: seat.andes-south-america.chavin
- **year_window**: -900；-200
- **currentCandidates**（1 项）

## current.chavin.wari
- **id**: current.chavin.wari

### context
- **region**: OZ-11
- **era**: B2
- **year**: -200
- **band_id**: B2
- **seat**: seat.andes-south-america.chavin
- **society**: 瓦里等/安第斯（后）
- **conditions**: fact.chavin.wari
- **carriers**: actor.chavin.priests
- **local_name**: 瓦里/蒂瓦纳库（后）—印加（后）—安第斯中段整合（后/条件性）
- **gloss**: 后起/争议：瓦里等；约-900未发生；非“必然/单一源头/政权/印加已到”。

### claims
- **authority**: 瓦里等（后）；；非“必然/政权/单一神权”。
- **obligation**: 安第斯村社/农民承担供奉/劳役/租税（后）。
- **wealth_labor**: 玉米/骆马/渔猎/交换/贸易（后）。
- **family_gender**: 村社/家户/妇女/儿童/条件性（后）。
- **sacred_ritual**: 神庙/祭司/朝圣/祖先/精灵/萨满/条件性（后）。
- **membership**: 瓦里等/安第斯村社/；约-900未发生。

### derived_from
- **tradition_refs**: tradition.chavin.oracle；tradition.chavin.ancestor
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order
- **text_refs**: 瓦里等考古（后）；Rowe
- **triggering_facts**: fact.chavin.wari
- **linked_traditions**: tradition.chavin.oracle；tradition.chavin.ancestor
- **carriers**: actor.chavin.priests；actor.chavin.people
- **organizations**（1 项）

### 瓦里等—安第斯（后）
- **name**: 瓦里等—安第斯（后）
- **institutions**（1 项）

### 瓦里等—安第斯中段整合（后）
- **name**: 瓦里等—安第斯中段整合（后）
- **channels**（2 项）

### 瓦里等/安第斯/道路/仓储（后）
- **name**: 瓦里等/安第斯/道路/仓储（后）

### 后起/条件性
- **name**: 后起/条件性
- **patrons**（1 项）

### 瓦里等（后）
- **name**: 瓦里等（后）
- **actions**（1 项）

### 后：瓦里等/安第斯中段整合
- **name**: 后：瓦里等/安第斯中段整合
- **texts_slogans**: 瓦里等（后）/安第斯中段整合；约-900未发生；非“必然/单一源头/政权/印加已到”

### stance_to
- **relation**: 瓦里等—安第斯村社—供奉/劳役/租税（后）
- **goal**: 后起/争议；约-900不适用
- **policy**: 后瓦里等；约-900 blocked（fact.chavin.wari=false）
- **allies**（2 项）

### 祭司/神庙（后）
- **name**: 祭司/神庙（后）

### 村社/农民（后/条件性）
- **name**: 村社/农民（后/条件性）
- **opponents**（2 项）

### 地方/多中心（后）
- **name**: 地方/多中心（后）

### 村社/农民（抵抗/后）
- **name**: 村社/农民（抵抗/后）
- **repression**（1 项）

### repression
- **note**: 约-900未发生；瓦里等（后）/供奉/劳役/租税/；非“必然/单一源头/政权”。
- **co_optation**（1 项）

### co_optation
- **note**: 以神庙/祭司/朝圣/仓储/道路/属邦（后）吸纳村社/酋长；约-900未发生。
- **factions**（2 项）

### 瓦里等（后）
- **name**: 瓦里等（后）

### 安第斯村社/农民
- **name**: 安第斯村社/农民
- **recent_evidence**: 后：瓦里等/安第斯中段整合；约-900未发生（fact.chavin.wari=false）。
- **appears_if**: fact.chavin.wari
- **cannot_if**: fact.chavin.inca

### status
- **state**: 候选/后续（fact.chavin.wari=false at -900）：瓦里等；约-900未发生；非“必然/单一源头/政权”。
- **evidence**: 安第斯考古/研究；Rowe/Burger。
- **sources**（1 项）

### 安第斯考古/研究；Rowe; Burger
- **label**: 安第斯考古/研究；Rowe; Burger
- **type**: secondary
- **note**: 后：瓦里等；约-900未发生；争议。

### reachability
- **rarity**: uncommon
- **basis**: 后起；fact.chavin.wari=false at -900
- **path**: seat.andes-south-america.chavin -900 候选（未发生）
- **seat_refs**: seat.andes-south-america.chavin
- **year_window**: -200；1533
- **notes**: 候选；约-900不主动/不可用；fact.chavin.wari=false。
- **programs**（2 项）

## programs
- **program_id**: program.chavin.temple
- **emic_name**: 祭司—查文德万塔尔—供奉/交换（约-900）
- **gloss**: 约-900查文神庙/祭司/供奉/交换/图像/冶金；酋长/村社；农民/渔民/牧人承担；后瓦里等；非“单一源头/政权/单一神权”。
- **source_current_refs**: current.chavin.temple-order
- **tradition_refs**: tradition.chavin.oracle；tradition.chavin.ancestor
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 约-900查文神庙/祭司/供奉/交换/图像/冶金/条件性。
- **status**: organized
- **claims**: 查文神庙/祭司/供奉/交换（约-900即具）；后瓦里等
- **goals**（2 项）

### goals
- **claim**: 神庙/神谕/供奉/交换/属邦/属民（约-900）
- **priority**: high
- **note**: 现实目标；非“单一源头/政权/单一神权”。

### goals
- **claim**: 后瓦里等
- **priority**: medium
- **note**: 后起/争议。
- **means**: 祭司/供奉/交换/图像/冶金/酋长；玉米/骆马/渔猎/供奉/条件性

### timetable
- **order**: 约-900查文神庙/祭司/供奉/交换；后瓦里等
- **horizons**（3 项）

#### horizons
- **year**: -900
- **note**: 查文/神庙入场

#### horizons
- **year**: -200
- **note**: 瓦里/蒂瓦纳库（后）

#### horizons
- **year**: 1450
- **note**: 印加（后）
- **note**: 非自动/非“单一源头/政权/单一民族/必然”。
- **supporters**（3 项）

### actor.chavin.priests
- **name**: actor.chavin.priests

### actor.chavin.chief（条件性）
- **name**: actor.chavin.chief（条件性）

### actor.chavin.people（条件性）
- **name**: actor.chavin.people（条件性）
- **bearers**: 祭司/酋长/村社/村社农民
- **organizations**（1 项）

### 祭司—查文德万塔尔/供奉/交换
- **name**: 祭司—查文德万塔尔/供奉/交换
- **patrons**（1 项）

### 祭司/酋长
- **name**: 祭司/酋长
- **beneficiaries**: 祭司/酋长（条件性）
- **burden_bearers**: 村社/村社农民
- **opponents**（3 项）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 村社/农民/渔民/牧人/逃徙/抵抗
- **name**: 村社/农民/渔民/牧人/逃徙/抵抗

### 后瓦里等
- **name**: 后瓦里等
- **rivals**（2 项）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 后瓦里等
- **name**: 后瓦里等

### relations_to_RGP
- **R**: relation.chavin.pilgrimage；relation.chavin.maize
- **G**: goal.chavin.order
- **P**: policy.chavin.pilgrimage；policy.chavin.maize

### conditions
- **appears_if**: fact.chavin.temple；fact.chavin.metal
- **note**: 约-900即具条件；后瓦里等。
- **evidence_refs**: Burger 1992；Burger & Salazar 1993；Rowe

### provenance
- **period**: 约-900—-200（本 pack 取约-900）
- **era_band**: B2
- **year_start**: -900
- **year_end**: -200
- **region**: OZ-11
- **notes**: 非“单一源头/政权/单一神权/单一民族”；写具体神庙/祭司/朝圣/玉米/骆马/渔猎。

## programs
- **program_id**: program.chavin.trade
- **emic_name**: 村社/村社农民—玉米/骆马/渔猎/交换/供奉（约-900）
- **gloss**: 约-900玉米/骆马/渔猎/村社/村社农民/交换/供奉/朝圣/酋长/祭司；；后瓦里等；非“原始/无历史/单一/单一源头/政权”。
- **source_current_refs**: current.chavin.maize-order
- **tradition_refs**: tradition.chavin.ancestor；tradition.chavin.oracle
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.reciprocity
- **diagnosis**: 约-900玉米/骆马/渔猎/村社/村社农民/交换/供奉/条件性。
- **status**: organized
- **claims**: 玉米/骆马/渔猎/村社/交换/供奉（约-900即具）；后瓦里等
- **goals**（2 项）

### goals
- **claim**: 玉米/骆马/渔猎/村社/交换/供奉/属邦（约-900）
- **priority**: high
- **note**: 现实目标；非“原始/无历史/单一/单一源头/政权”。

### goals
- **claim**: 后瓦里等
- **priority**: medium
- **note**: 后起/争议。
- **means**: 玉米/骆马/渔猎/村社/村社农民/交换/供奉；酋长/祭司/神庙/朝圣/属邦（条件性）

### timetable
- **order**: 约-900玉米/骆马/渔猎/村社/村社农民/交换/供奉；后瓦里等
- **horizons**（3 项）

#### horizons
- **year**: -900
- **note**: 查文/村社/玉米/渔猎入场

#### horizons
- **year**: -200
- **note**: 瓦里/蒂瓦纳库（后）

#### horizons
- **year**: 1450
- **note**: 印加（后）
- **note**: 非自动/非“原始/无历史/单一/单一源头/政权/必然”。
- **supporters**（3 项）

### actor.chavin.people
- **name**: actor.chavin.people

### actor.chavin.chief（条件性）
- **name**: actor.chavin.chief（条件性）

### actor.chavin.priests（条件性）
- **name**: actor.chavin.priests（条件性）
- **bearers**: 村社/村社农民/酋长
- **organizations**（1 项）

### 村社/村社农民—玉米/骆马/渔猎/交换/供奉
- **name**: 村社/村社农民—玉米/骆马/渔猎/交换/供奉
- **patrons**（1 项）

### 村社/村社农民/酋长
- **name**: 村社/村社农民/酋长
- **beneficiaries**: 酋长/祭司/神庙（条件性）
- **burden_bearers**: 村社/村社农民
- **opponents**（3 项）

### 祭司/神庙/酋长（供奉/劳役/条件性）
- **name**: 祭司/神庙/酋长（供奉/劳役/条件性）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 后瓦里等
- **name**: 后瓦里等
- **rivals**（2 项）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 后瓦里等
- **name**: 后瓦里等

### relations_to_RGP
- **R**: relation.chavin.maize；relation.chavin.pilgrimage
- **G**: goal.chavin.order
- **P**: policy.chavin.maize；policy.chavin.pilgrimage

### conditions
- **appears_if**: fact.chavin.maize；fact.chavin.trade
- **note**: 约-900即具条件；后瓦里等。
- **evidence_refs**: Burger 1992；Rowe；考古

### provenance
- **period**: 约-900—-200（本 pack 取约-900）
- **era_band**: B2
- **year_start**: -900
- **year_end**: -200
- **region**: OZ-11
- **notes**: 非“原始/无历史/单一/单一源头/政权”；写具体玉米/骆马/渔猎/村社/供奉/交换。
- **goalClusters**（1 项）

## goal.chavin.order
- **id**: goal.chavin.order
- **seat_ref**: seat.andes-south-america.chavin
- **statement**: 约-900年以查文神庙—祭司—朝圣—酋长—村社/村社农民—玉米/骆马/渔猎/交换/供奉组织安第斯中北部；实际有农民/渔民/牧人/工匠/妇女/儿童承担；后瓦里等为后条件；不写“单一源头/政权/单一民族”。

### genealogy
- **program_refs**: program.chavin.temple；program.chavin.trade
- **current_refs**: current.chavin.temple-order；current.chavin.maize-order
- **tradition_refs**: tradition.chavin.oracle；tradition.chavin.ancestor
- **coalition_interests**: 祭司/酋长：神庙/供奉/交换/图像/冶金；村社/村社农民：生存/玉米/骆马/渔猎/村社/供奉/劳役/逃徙/抵抗；后瓦里等：后起/条件性
- **dependencies**: 查文神庙/祭司/供奉/交换/图像/冶金；村社/村社农民/玉米/骆马/渔猎/供奉；后瓦里等
- **external_pressures**: 地方/多中心/条件性；后瓦里等
- **path_dependencies**: 约-900查文神庙/祭司/供奉/交换；后瓦里等
- **supporters**（3 项）

### actor.chavin.priests
- **name**: actor.chavin.priests

### actor.chavin.chief（条件性）
- **name**: actor.chavin.chief（条件性）

### actor.chavin.people（条件性）
- **name**: actor.chavin.people（条件性）
- **payers**（2 项）

### actor.chavin.people（村社/村社农民）
- **name**: actor.chavin.people（村社/村社农民）

### 村社/村社农民
- **name**: 村社/村社农民
- **opponents**（3 项）

### 地方/多中心/条件性
- **name**: 地方/多中心/条件性

### 村社/农民/渔民/牧人/逃徙/抵抗
- **name**: 村社/农民/渔民/牧人/逃徙/抵抗

### 后瓦里等
- **name**: 后瓦里等
- **promise**: 约-900年以查文神庙—祭司—朝圣—酋长—村社/村社农民—玉米/骆马/渔猎/交换/供奉组织安第斯中北部；实际有农民/渔民/牧人/工匠/妇女/儿童承担；不写“单一源头/政权/单一民族”。
- **criteria**（3 项）

### criteria
- **criterion**: 查文神庙/祭司/供奉/交换/图像/冶金是否维持
- **test**: fact.chavin.temple；fact.chavin.metal

### criteria
- **criterion**: 玉米/骆马/渔猎/村社/农民/渔民/牧人/交换是否维持
- **test**: fact.chavin.maize；fact.chavin.trade

### criteria
- **criterion**: 后瓦里等（条件性）
- **test**: fact.chavin.wari；fact.chavin.inca
- **horizon**: 约-900—-200（查文）；后瓦里等；/争议
- **tensions**: 祭司/神庙 vs 酋长（供奉/自治/条件性）；村社/村社农民 vs 供奉/劳役/朝圣（承担/逃徙/抵抗）；地方/多中心 vs 查文“单一中心/母文明单一源头”叙事；后瓦里等后起/争议
- **test_state**: untested
- **reinterpretation_options**: “查文神庙/祭司/供奉/交换/图像/冶金”可被重释（单一源头/政权/单一神权）；反对“单一源头/政权”；“后瓦里等”可被重释；争议/后起

### deviation_cost
- **coalition**: 祭司/神庙/酋长/村社/农民/渔民/牧人离心/地方/多中心/逃徙
- **current**: 神庙/祭司/供奉/交换/属邦/村社正当性受损
- **note**: 失信/偏离会削弱查文神庙/祭司/供奉/交换/属邦/村社；不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.chavin.order
- **id**: ev.goal.chavin.order
- **statement**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/贸易/无文字/分期争议；后瓦里等；/争议。
- **evidence_status**: debated
- **source_refs**: Burger 1992；Burger & Salazar 1993；Rowe；Kembel & Chávez
- **notes**: W8 单 claim 顶层；criteria 含结构化 test；约-900入场；后瓦里等；不写“单一源头/政权/单一民族”。
- **policyTemplates**（2 项）

## policy.chavin.pilgrimage
- **id**: policy.chavin.pilgrimage
- **domain**: religion
- **name**: 祭司—查文德万塔尔—供奉/交换（约-900）
- **proposed_by**: actor.chavin.priests
- **forum_requirements**: venue.chavin.temple
- **executors**: actor.chavin.priests；actor.chavin.chief
- **clauses**: 约-900查文神庙/祭司/供奉/交换/图像/冶金/属邦/村社/玉米/骆马/渔猎；约-900即具；；后瓦里等；非“单一源头/政权/单一神权”。

### payments
- **who_pays**: actor.chavin.people（村社/村社农民）
- **who_benefits**: actor.chavin.priests；actor.chavin.chief（条件性）
- **unaccounted**: 村社/村社农民；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约-900神庙/供奉/交换已具；入口可行。
- **distortion_directions**: 地方/多中心/条件性；村社/逃徙/抵抗；后瓦里等
- **conditions**: fact.chavin.temple；fact.chavin.trade
- **if_no_action**: 不朝圣/不供奉/不交换/不置神庙：神庙/祭司/供奉/交换更弱；地方/多中心/后瓦里等/；不是“单一源头/政权/单一民族/必然”。
- **reversibility**: 可逆性中等：神庙/祭司/供奉/交换可调整；后瓦里等改变。
- **variants**: 约-900查文神庙/供奉/交换（本模板）；后瓦里等
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/交换
- **outcome**: 神庙/祭司/供奉/交换/属邦/村社维持/；村社农民承担；争议；非“单一源头/政权/单一神权”。
- **outcome_class**: mixed
- **sources**: Burger 1992；Burger & Salazar 1993；Rowe
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-11
- **register**: offerings
- **op**: add
- **value**: 20
- **unit**: 件（供奉/交换，试点估算）

### applies_if
- **regions**: OZ-11
- **era_bands**: B2
- **years**: -900；-200
- **facts**: fact.chavin.temple；fact.chavin.trade
- **note**: 约-900—-200；入口约-900即可行。
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez
- **label**: Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez
- **note**: 约-900查文/神庙/供奉/交换；争议。

### execution
- **executor**: actor.chavin.priests
- **requires**: fact.chavin.temple；fact.chavin.trade
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: offerings
- **op**: add
- **value**: 20
- **unit**: 件（供奉/交换，试点估算）
- **note**: 约-900查文神庙/祭司/供奉/交换；试点估算，待校准。

## policy.chavin.maize
- **id**: policy.chavin.maize
- **domain**: tax_corvee
- **name**: 村社/村社农民—玉米/骆马/渔猎—供奉/劳役（约-900 在行）
- **proposed_by**: actor.chavin.chief
- **forum_requirements**: venue.chavin.temple
- **executors**: actor.chavin.people；actor.chavin.chief
- **clauses**: 约-900村社/村社农民—玉米/骆马/渔猎/供奉；约-900在行；；后瓦里等；非“原始/无历史/单一/单一源头/政权”。

### payments
- **who_pays**: actor.chavin.people（村社/村社农民）
- **who_benefits**: actor.chavin.chief；actor.chavin.priests（条件性）
- **unaccounted**: 村社/村社农民；逃徙/抵抗者
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约-900玉米/骆马/渔猎/供奉已具；在行。
- **distortion_directions**: 地方/多中心/条件性；村社/逃徙/抵抗；后瓦里等
- **conditions**: fact.chavin.maize；fact.chavin.trade
- **if_no_action**: 不种玉米/不畜骆马/不渔猎/不供奉/不出劳役：玉米/骆马/渔猎/供奉更弱；地方/多中心/后瓦里等/；不是“原始/无历史/单一/单一源头/政权/必然”。
- **reversibility**: 可逆性中等：玉米/骆马/渔猎/供奉可调整；后瓦里等改变。
- **variants**: 约-900玉米/骆马/渔猎/村社/供奉/劳役（在行）；后瓦里等
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 约-900村社/村社农民/玉米/骆马/渔猎/供奉/交换
- **outcome**: 玉米/骆马/渔猎/村社/供奉/劳役维持/；村社农民承担；争议；非“原始/无历史/单一/单一源头/政权”。
- **outcome_class**: mixed
- **sources**: Burger 1992；Rowe；考古
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: change_register

#### params
- **region**: OZ-11
- **register**: maize_grain
- **op**: add
- **value**: 80
- **unit**: 石（玉米/贡赋，试点估算）

### applies_if
- **regions**: OZ-11
- **era_bands**: B2
- **years**: -900；-200
- **facts**: fact.chavin.maize；fact.chavin.trade
- **note**: 约-900—-200；在行模板（不与入口同 policyRef）。
- **sources**（1 项）

### Burger 1992; 考古/研究
- **label**: Burger 1992; 考古/研究
- **note**: 约-900玉米/骆马/渔猎/村社/供奉/劳役；争议。

### execution
- **executor**: actor.chavin.people
- **requires**: fact.chavin.maize；fact.chavin.trade
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: maize_grain
- **op**: add
- **value**: 80
- **unit**: 石（玉米/贡赋，试点估算）
- **note**: 约-900玉米/骆马/渔猎/村社/供奉/劳役；试点估算，待校准。
- **policies**（1 项）

## clause.chavin.maize
- **id**: clause.chavin.maize
- **clauseId**: clause.chavin.maize
- **policyRef**: policy.chavin.maize
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -900
- **proposedBy**: actor.chavin.chief
- **forum**: venue.chavin.temple
- **executors**: actor.chavin.people；actor.chavin.chief
- **program_refs**: program.chavin.trade；program.chavin.temple
- **evidence_refs**: ev.clause.chavin.maize

### execution
- **executor**: actor.chavin.people
- **requires**: fact.chavin.maize；fact.chavin.trade
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: maize_grain
- **op**: add
- **value**: 50
- **unit**: 石（玉米/贡赋，试点估算）
- **note**: 约-900玉米/骆马/渔猎/村社/供奉/劳役；试点估算，待校准。
- **obligations**（1 项）

## obligation.chavin.maize
- **id**: obligation.chavin.maize
- **instance**: relation.chavin.maize
- **type**: 玉米/骆马/渔猎/供奉（村社/村社农民/妇女/儿童—酋长/祭司/神庙）
- **terms**: 村社/村社农民向酋长/祭司/神庙承担玉米/骆马/渔猎/供奉/朝圣；习俗/强制/合作并存；逃徙/抵抗/；不是“原始/无历史/自由平等/单一”。
- **status**: active
- **addedYear**: -900
- **executor**: actor.chavin.people

### execution
- **executor**: actor.chavin.people
- **requires**: fact.chavin.maize；fact.chavin.trade
- **delayYears**: 0
- **durationYears**: 15
- **flows**（1 项）

#### flows
- **region**: OZ-11
- **register**: maize_grain
- **op**: add
- **value**: 50
- **unit**: 石（玉米/贡赋，试点估算）
- **note**: 约-900玉米/骆马/渔猎/村社/供奉/劳役；试点估算，待校准。

### consequence
- **note**: 拖欠/逃避→供奉/劳役/朝圣/玉米/骆马/渔猎/逃徙/抵抗；村社农民承担，无固定数值。
- **evidence_refs**: ev.obligation.chavin.maize
- **outcomes**（1 项）

## outcome.chavin.900bc
- **id**: outcome.chavin.900bc
- **who_orders**（1 项）

### 祭司/酋长
- **name**: 祭司/酋长
- **who_executes**（2 项）

### 祭司/酋长/村社/村社农民
- **name**: 祭司/酋长/村社/村社农民

### 村社农民（间接/承担）
- **name**: 村社农民（间接/承担）
- **who_bears**（2 项）

### 村社/村社农民
- **name**: 村社/村社农民

### 属邦/村社底层（条件性）
- **name**: 属邦/村社底层（条件性）
- **harms**: 玉米/骆马/渔猎/供奉/村社；神庙/朝圣/交换/冶金/条件性；村社农民承担；后瓦里等；争议

### magnitude
- **basis**: 约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/供奉/交换/户/口无确数；无文字；经神庙/图像/考古/研究不足以定确数；数字为约数/争议/试点估算。
- **note**: 约-900玉米/骆马/渔猎/供奉/交换规模均无确数；不写死具体数值。
- **distribution**: 祭司/神庙/酋长/条件性得利；村社农民承担；后瓦里等/；争议。
- **text_concise**: 约-900查文神庙—祭司—朝圣—玉米/骆马/渔猎/贸易；村社农民承担；后瓦里等；无文字/分期争议；争议；非“单一源头/政权/单一民族”。
- **text_explicit**: 约-900年查文德万塔尔—祭司—供奉/交换/图像/冶金—酋长/村社—玉米/骆马/渔猎/村社/村社农民；无文字/分期争议；后瓦里等；祭司/神庙/酋长得利/；村社农民承担；争议；不是“单一源头/政权/单一民族/原始/无历史/必然”。
- **mechanism_effects**: change_register；set_flag
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez; 考古
- **label**: Burger 1992; Burger & Salazar 1993; Rowe; Kembel & Chávez; 考古
- **note**: 约-900查文/神庙/祭司/朝圣/玉米/骆马/渔猎/供奉/交换；争议。
- **contestation**（1 项）

### contestation
- **note**: 约-900查文/查文神庙/祭司/朝圣/玉米/骆马/渔猎/供奉/交换/冶金/陶器/分期/后瓦里等/单一源头/年代与规模有争议；不同史料（神庙/图像/考古/研究）立场不同；争议。

### memory
- **note**: 查文神庙/图像/考古/后世研究记约-900查文神庙/祭司/朝圣/玉米/骆马/渔猎/交换/冶金/无文字/陶器分期争议；后瓦里等；村社农民/妇女/儿童多经他者记录。

### accounting
- **counted**: 祭司/酋长/村社；玉米/骆马/渔猎/供奉/交换/冶金/图像；后瓦里等
- **uncounted**: 村社/村社农民/逃徙/抵抗者；无文字/被排除者/底层；后瓦里等被波及者/底层
- **facts**（6 项）

## fact.chavin.temple
- **id**: fact.chavin.temple
- **region_id**: OZ-11
- **domain**: 查文祭司/朝圣（约-900）
- **aspect**: 合
- **statement**: 约-900年查文神庙/祭司/朝圣/图像/供奉；后瓦里等；非“单一源头/政权/单一神权”。
- **evidence**: 神庙/图像/考古；Burger 1992; Burger & Salazar 1993; Rowe。
- **carrier**: actor.chavin.priests；actor.chavin.chief；actor.chavin.people
- **constraint**: 约-900查文神庙/祭司/朝圣/供奉；后瓦里等。

### trend
- **direction**: stable
- **evidence**: 约-900查文神庙/祭司/朝圣/供奉；后起/争议。
- **valid_from**: -900
- **valid_to**: -200
- **sources**（1 项）

### Burger 1992; Rowe; 考古
- **label**: Burger 1992; Rowe; 考古
- **note**: 约-900查文/神庙/祭司/朝圣；争议。

## fact.chavin.maize
- **id**: fact.chavin.maize
- **region_id**: OZ-11
- **domain**: 玉米/骆马/渔猎/村社/村社农民（约-900）
- **aspect**: 合
- **statement**: 约-900年玉米/骆马/渔猎/村社/村社农民/供奉/劳役；；非“原始/无历史/单一/单一源头/政权”。
- **evidence**: 考古/研究；Burger 1992; Rowe。
- **carrier**: actor.chavin.people；actor.chavin.chief
- **constraint**: 约-900玉米/骆马/渔猎/村社/供奉/劳役；后瓦里等。

### trend
- **direction**: stable
- **evidence**: 约-900玉米/骆马/渔猎/村社。
- **valid_from**: -900
- **valid_to**: -200
- **sources**（1 项）

### Burger 1992; 考古
- **label**: Burger 1992; 考古
- **note**: 约-900玉米/骆马/渔猎/村社；争议。

## fact.chavin.trade
- **id**: fact.chavin.trade
- **region_id**: OZ-11
- **domain**: 内陆/海岸/骆马/黑曜石/贝壳/交换/贸易/朝圣（约-900）
- **aspect**: 合
- **statement**: 约-900年内陆/海岸/骆马/黑曜石/贝壳/交换/贸易/朝圣/供奉；；非“自由市场/浪漫商旅/无交换/单一”。
- **evidence**: 考古/器物/研究；Burger 1992; Burger & Salazar 1993。
- **carrier**: actor.chavin.chief；actor.chavin.people；actor.chavin.priests
- **constraint**: 约-900内陆/海岸/骆马/黑曜石/贝壳/交换/贸易/朝圣；后瓦里等。

### trend
- **direction**: stable
- **evidence**: 约-900内陆/海岸/交换/贸易/朝圣。
- **valid_from**: -900
- **valid_to**: -200
- **sources**（1 项）

### Burger 1992; Burger & Salazar 1993; 考古
- **label**: Burger 1992; Burger & Salazar 1993; 考古
- **note**: 约-900交换/贸易/朝圣；争议。

## fact.chavin.metal
- **id**: fact.chavin.metal
- **region_id**: OZ-11
- **domain**: 无文字/冶金/金/铜/分期争议/考古（约-900）
- **aspect**: 知
- **statement**: 约-900年冶金/金/铜/陶器/图像/无文字/口传/分期争议；/争议；非“原始/无历史/单一源头/政权”。
- **evidence**: 冶金/陶器/图像/考古/研究；Burger 1992; Kembel & Chávez。
- **carrier**: actor.chavin.priests；actor.chavin.people
- **constraint**: 约-900冶金/陶器/图像/无文字/分期争议；/争议。

### trend
- **direction**: stable
- **evidence**: 约-900冶金/陶器/图像/无文字；/争议。
- **valid_from**: -900
- **valid_to**: -200
- **sources**（1 项）

### Burger 1992; Kembel & Chávez; 考古
- **label**: Burger 1992; Kembel & Chávez; 考古
- **note**: 约-900冶金/陶器/分期；争议。

## fact.chavin.wari
- **id**: fact.chavin.wari
- **region_id**: OZ-11
- **domain**: 瓦里等（后/条件性）
- **aspect**: 合
- **statement**: 后起条件性：瓦里等/安第斯中段整合；约-900未发生（false）；非“必然/已到/单一源头/政权”。
- **evidence**: 安第斯考古/研究；Rowe/Burger。
- **carrier**: actor.chavin.priests；actor.chavin.chief
- **constraint**: fact.chavin.wari=false at -900；后起//争议；约-900不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.chavin.wari=false at -900；后起/条件性。
- **valid_from**: -200
- **valid_to**: 1533
- **sources**（1 项）

### 安第斯考古/研究；Rowe; Burger
- **label**: 安第斯考古/研究；Rowe; Burger
- **note**: 后：瓦里等；约-900未发生；争议。

## fact.chavin.inca
- **id**: fact.chavin.inca
- **region_id**: OZ-11
- **domain**: 印加（后/条件性）
- **aspect**: 安
- **statement**: 后起条件性：印加/安第斯（后）；约-900未发生（false）；非“必然/已到/单一源头/政权”。
- **evidence**: 安第斯考古/研究；Rowe。
- **carrier**: actor.chavin.chief；actor.chavin.people
- **constraint**: fact.chavin.inca=false at -900；后起//争议；约-900不适用/不主动。

### trend
- **direction**: stable
- **evidence**: fact.chavin.inca=false at -900；后起/条件性。
- **valid_from**: 1450
- **valid_to**: 1533
- **sources**（1 项）

### 安第斯考古/研究；Rowe
- **label**: 安第斯考古/研究；Rowe
- **note**: 后：印加；约-900未发生；争议。
- **registers**（2 项）

## registers
- **region**: OZ-11
- **register**: offerings
- **value**: 0
- **unit**: 件（供奉/交换，试点估算）
- **year**: -900
- **basis**: 神庙/祭司/供奉/交换/图像/冶金；数字为试点估算
- **note**: 供奉/交换领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。

## registers
- **region**: OZ-11
- **register**: maize_grain
- **value**: 0
- **unit**: 石（玉米/贡赋，试点估算）
- **year**: -900
- **basis**: 村社/村社农民/玉米/骆马/渔猎/供奉；数字为试点估算
- **note**: 玉米/贡赋领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。
- **flows**（2 项）

## flow.chavin.maize
- **id**: flow.chavin.maize
- **region**: OZ-11
- **register**: maize_grain
- **op**: add
- **value**: 120
- **unit**: 石（玉米/贡赋，试点估算）
- **requires**: fact.chavin.maize；fact.chavin.trade
- **startYear**: -900
- **endYear**: -200
- **note**: 以约-900玉米/骆马/渔猎/村社/村社农民/供奉/劳役为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: Burger 1992；Rowe；考古

## flow.chavin.offerings
- **id**: flow.chavin.offerings
- **region**: OZ-11
- **register**: offerings
- **op**: add
- **value**: 30
- **unit**: 件（供奉/交换，试点估算）
- **requires**: fact.chavin.temple；fact.chavin.trade
- **startYear**: -900
- **endYear**: -200
- **note**: 以约-900查文神庙/祭司/供奉/交换/图像/冶金为基础的年度领域量流量；；非固定加成；试点估算，待校准。
- **evidence_refs**: Burger 1992；Burger & Salazar 1993；Kembel & Chávez
