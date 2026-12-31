# 良渚—龙山 · seat.east-asia-core.liangzhu-longshan

- 编号：seat.east-asia-core.liangzhu-longshan
- 入局年：-3000
- 起始年：-3000；主盘终年 1900
- 该席全部可入局年（号表）：-3000（本文件为其中 -3000 年）
- 来源条数：6
- 原文字数（汉字，含全部字段）：约 34,030
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.liangzhu-longshan
- **dossier_ref**: dossier.east-asia-core.liangzhu-longshan
- **area_era_ref**: OZ-01-B1
- **start_year**: -3000
- **entry_year**: -3000
- **entry_period**: E1

## arena
- **forums**（3 项）

### venue.liangzhu.altar
- **id**: venue.liangzhu.altar
- **name**: 祭坛/高台/大墓（祭司—贵族—玉器—神徽）
- **note**: 良渚/龙山祭坛/高台/大墓/玉琮/璧/钺/神徽；祭司/贵族/玉工/村社；不是“王/朝廷”。

### venue.liangzhu.paddy
- **id**: venue.liangzhu.paddy
- **name**: 稻田—水坝—运河—聚落/村社
- **note**: 稻作/水坝/稻田/聚落/村社/劳力；农人/村社/酋长/贵族；贡赋/劳役/水利。

### venue.liangzhu.workshop
- **id**: venue.liangzhu.workshop
- **name**: 玉器/制陶/石器作坊—玉料/交换/外缘
- **note**: 玉料/玉工/制玉/制陶/石器/交换/贡赋；玉器/礼器/奢侈品/交换网络。
- **vetoes**（3 项）

### vetoes
- **who**: 祭司/贵族/酋长/聚落首领/玉器/祭司集团
- **note**: 祭司/贵族/酋长/聚落首领；玉器/神徽/祭坛/大墓；劳力/供品/玉料；不是“统一王权/朝廷”。

### vetoes
- **who**: 村社/农人/玉工/工匠/劳力（条件性）
- **note**: 稻作/水利/贡赋/劳役/玉器/工程；村社/农人/工匠/劳力承担；逃亡/消极/条件性。

### vetoes
- **who**: 其他聚落/良渚—龙山多中心/周边文化（外部/条件性）
- **note**: 多中心（良渚/龙山等）；交流/竞争/冲突/战争（条件性）；不是“单一文明中心/夏朝”。
- **ruling_coalition**（3 项）

## 祭司/贵族/酋长/聚落首领（良渚/龙山）
- **name**: 祭司/贵族/酋长/聚落首领（良渚/龙山）
- **role**: 祭坛/高台/大墓/玉器/神徽/玉琮/璧/钺；玉器/祭祀/祭司/贵族/酋长；多中心

## 稻作村社/农人/水利劳力
- **name**: 稻作村社/农人/水利劳力
- **role**: 稻作/水坝/稻田/运河/聚落/贡赋/劳役；村社/酋长/贵族；承担/被组织

## 玉工/制陶/石器工匠/玉料/交换
- **name**: 玉工/制陶/石器工匠/玉料/交换
- **role**: 玉料/制玉/玉琮/璧/钺/神徽/制陶/石器/作坊/交换；工匠/玉工/贡赋
- **initial_goal_cluster_refs**: goal.liangzhu.order
- **initial_current_refs**: current.liangzhu.rice-order；current.liangzhu.jade-cult
- **in_force_policies**: clause.liangzhu.rice-tribute
- **actor_refs**: actor.liangzhu.elite；actor.liangzhu.ceremony；actor.liangzhu.jade；actor.liangzhu.paddy；actor.liangzhu.network

## entry_card
- **who_rules**: 约前3000年：良渚/龙山多中心聚落网络；祭司/贵族/酋长/聚落首领以祭坛/高台/大墓/玉器/神徽/玉琮/璧/钺/祭祀组织；稻作村社/农人/玉工/工匠/水利劳力承担贡赋/劳役/工程。
- **promise**: 以稻作/水利/稻田/村社/聚落维持生计/贡赋/劳力；以玉器/神徽/祭坛/祭祀/祖先/天地正当化祭司/贵族/酋长；以玉料/制玉/交换/贡赋网络联多中心；实际有农人/玉工/工匠/劳力承担；二里头/夏商/西周/秦汉为后。
- **who_waits_for_failure**: 村社/农人/玉工/工匠/劳力（负担/条件性）；其他聚落/多中心（竞争）；祭司/贵族/酋长（权位）；龙山/其他文化/二里头/夏商（后，条件性）。
- **debts**: 对稻作/水利/水坝/村社/贡赋/劳力的安排；对玉器/神徽/祭坛/祭祀/祭司/祖先/天地的承诺；对玉工/工匠/玉料/交换/贡赋的安排；对多中心聚落/联盟/周边文化的交流/竞争承诺
- **bottlenecks**（4 项）

### bottlenecks
- **fact**: fact.liangzhu.hydraulic
- **note**: 良渚古城/水坝/运河/稻田/聚落（约前3300—前2300）；水利/劳力/组织/稻作；村社/农人/劳力承担；不是“统一国家/集权起源”。

### bottlenecks
- **fact**: fact.liangzhu.jade
- **note**: 玉器/玉琮/璧/钺/神徽/神人兽面；玉料/玉工/制玉/交换/贡赋；祭司/贵族/酋长/大墓/祭坛；不是“等级叙事/神秘东方”。

### bottlenecks
- **fact**: fact.liangzhu.ritual
- **note**: 祭坛/高台/大墓/祭祀/祖先/天地/祭司/巫/玉器；祭司/贵族/酋长/玉工/村社；不是“统一教权/王权神授定论”。

### bottlenecks
- **fact**: fact.liangzhu.rice
- **note**: 稻作/稻田/水利/村社/农人/贡赋/劳力；村社/酋长/贵族；农人/村社承担；不是“原始/停滞”。
- **undercurrents**: 稻作—水利—村社—聚落；玉器—神徽—祭坛—祭司—贵族；多中心聚落—良渚/龙山—交流/竞争；玉料—玉工—交换—贡赋；二里头—夏商—早期国家（后，条件性）
- **paths**: 稻作/水利/村社—贡赋/劳力—酋长/贵族；玉料/玉工—玉琮/璧/钺/神徽—祭坛/大墓—祭司/贵族；多中心聚落—交流/竞争—龙山/良渚；二里头/夏商/西周/秦汉（后，条件性）
- **regions**: OZ-01；SR-01-02
- **world_mode**: historical_mixed

## horizon
- **start_year**: -3000
- **end_year**: -2300
- **label**: 良渚—龙山（约前3000—前2300）
- **note**: 约前3000年入场；良渚古城/水利（约前3300—前2300）/玉器/祭坛/大墓；龙山（约前3000—前1900）；二里头（约前1750—前1500）/夏商/西周/秦汉/“集权起源”均为后续或争议，不写成 -3000 已发生/定论。

## visibility
- **default**: court
- **note**: 考古/遗址/墓葬/玉器/祭坛/陶器/水坝/古环境/DNA/科技分析；祭司/贵族/酋长/玉工/村社多无文字/自述；以考古/推断/争议标注。
- **composite_note**: 考古/遗址/玉器/墓葬/水利为主：约前3000年良渚/龙山多中心聚落—稻作/水利—玉器祭祀；入场卡“承诺/债务/瓶颈/潜流”为据考古/研究重建的复合处境，不是当事人原话；良渚/龙山社会性质/聚落联盟/国家/阶级/宗教/人口/工程/年代有争议，以约数/争议标注。
- **evidence**（4 项）

## ev.liangzhu.3000
- **id**: ev.liangzhu.3000
- **statement**: 约前3000年：良渚（约前3300—前2300）古城/水坝/运河/祭坛/高台/大墓/玉琮/璧/钺/神人兽面；玉器/玉料/玉工/稻作/村社；龙山（约前3000—前1900）城址/黑陶/礼器/战争（条件性）；多中心；非“夏朝/集权起源/等级叙事”定论。
- **evidence_status**: debated
- **source_refs**: 浙江省文物考古研究所等《良渚古城综合研究报告》；中国社会科学院考古研究所《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **date**: -3000（约）
- **place**: 长江下游/良渚；黄河流域/龙山；多中心
- **uncertain**: 良渚/龙山年代/社会性质/人口/工程/宗教/阶级/国家/聚落联盟有争议；本包不写定论。

## ev.liangzhu.jade
- **id**: ev.liangzhu.jade
- **statement**: 良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓；玉料/玉工/制玉/交换/贡赋；祭司/贵族/酋长/大墓/祭祀；不是“等级叙事/原始/神秘东方”；考古/墓葬/玉器/研究。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **uncertain**: 玉器/神徽/祭祀/祭司/贵族/社会分层/聚落联盟/国家有争议。

## ev.liangzhu.rice
- **id**: ev.liangzhu.rice
- **statement**: 稻作/稻田/水坝/运河/村社/聚落/农人/贡赋/劳力；良渚水利（约前3300—前2300）；稻作/工程/组织/村社；农人/村社承担；不是“原始/停滞”；良渚衰落/环境/洪水/战争/内部/争议（后）。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004
- **uncertain**: 良渚水利/稻作/衰落原因/社会/人口有争议。

## ev.liangzhu.composite
- **id**: ev.liangzhu.composite
- **statement**: 入场卡/部分行动者/村社/工匠/祭司/玉工表述为据考古/研究重建的复合；非当事人原话；数字/年代/性质争议。
- **evidence_status**: composite
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Shelach 2015
- **disputes**（3 项）

## dispute.liangzhu.chiefdom
- **id**: dispute.liangzhu.chiefdom
- **question**: 良渚/龙山是聚落联盟/早期国家/文明/复杂社会？
- **positions**: 良渚/龙山/聚落/玉器/水利/社会分层/祭司/贵族/酋长/国家/聚落联盟；考古/研究有争议；本包不写“夏朝/集权起源/国家必然”定论。
- **note**: 写具体稻作/水利/玉器/祭祀/多中心/争议，不写目的论。

## dispute.liangzhu.jade
- **id**: dispute.liangzhu.jade
- **question**: 玉器/神徽/祭坛/祭祀/祭司/贵族/宗教性质？
- **positions**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/祖先/天地/祭司/贵族/酋长；是宗教/王权/礼制/交换/身份/信仰；有争议；本包不写“神秘东方/原始信仰/神权集权”定论。
- **note**: 写具体玉器/祭祀/祭司/贵族/村社/交换/争议。

## dispute.liangzhu.erlitou
- **id**: dispute.liangzhu.erlitou
- **question**: 二里头/夏商/“最早的中国”/“集权起源”如何评价？
- **positions**: 二里头（约前1750—前1500）/夏商/周/秦汉/国家/礼制/青铜/宫城；为 -3000 后/条件性/争议；本包不写“夏朝已存在/集权起源定论”。
- **note**: 二里头/夏商/周/秦汉仅作后条件/候选/模板；不写成 -3000。

## composite_mark
- **type**: mixed
- **reason**: 考古/遗址/玉器/水利/墓葬为主；入场处境与部分村社/工匠/祭司/玉工表述为据证复合；不虚构统治者。
- **attested_part**: 约前3000年；良渚古城/水坝/运河/祭坛/高台/大墓/玉琮/璧/钺/神徽/玉料/玉工；稻作/稻田/村社；龙山城址/黑陶/礼器/战争（条件性）；多中心；二里头/夏商为后。
- **composite_part**: 入场卡；人口/工程/玉器/玉料/稻作/年代/社会性质/阶级/国家为约数/争议；村社/工匠/祭司/玉工/劳力表述为推断。
- **source_confidence**: low
- **notes**: W5 席位包；本 pack 取约 -3000；入口可行模板 policy.liangzhu.hydraulic / policy.liangzhu.jade（带 execution）；in-force clause.liangzhu.rice-tribute；二里头/夏商为后条件；不写“夏朝/集权起源”定论；objects.flows/currentCandidates 供规则；篇幅精简。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.liangzhu-longshan

## names
- **endonym**: 良渚/龙山（后世考古命名；聚落/酋长/祭司/村社自无统一自称）；本 pack 入场约前3000
- **exonyms**: Liangzhu；Longshan；良渚文化/龙山文化；Neolithic China（西人）
- **period**: 约前3300—前1900（良渚约前3300—前2300；龙山约前3000—前1900；本 pack 入场约 -3000）

## composite_mark
- **type**: mixed
- **reason**: 考古/遗址/玉器/水利/墓葬为主；入场处境与部分村社/工匠/祭司/玉工表述为据证复合；不虚构统治者。
- **attested_part**: 约前3000年；良渚古城/水坝/运河/祭坛/高台/大墓/玉琮/璧/钺/神徽/玉料/玉工；稻作/稻田/村社；龙山城址/黑陶/礼器/战争（条件性）；多中心；二里头/夏商为后。
- **composite_part**: 入场卡；人口/工程/玉器/玉料/稻作/年代/社会性质/阶级/国家为约数/争议；村社/工匠/祭司/玉工/劳力表述为推断。
- **real_name_status**: archaeological
- **composite_provenance**: 据良渚古城/水利/祭坛/大墓/玉器/玉料/玉工考古、龙山城址/黑陶/礼器考古、科技分析/古环境/DNA及现代研究（Chang、Liu、Shelach、Renfrew）；聚落/聚落联盟/祭司/贵族/村社以考古/推断重建；数字/性质争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物/对话/心理；不写“王/朝代/夏朝/集权起源”；祭司/贵族/酋长/聚落首领/玉工/村社/农人/工匠以考古/制度/推断写入；不写死具体人名/世系。
- **region_refs**: OZ-01
- **production_facts**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village；fact.liangzhu.jade；fact.liangzhu.ritual；fact.liangzhu.war；fact.liangzhu.state
- **relation_instances**: relation.liangzhu.rice；relation.liangzhu.jade；relation.liangzhu.ritual
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice；tradition.liangzhu.lineage
- **actor_refs**: actor.liangzhu.elite；actor.liangzhu.ceremony；actor.liangzhu.jade；actor.liangzhu.paddy；actor.liangzhu.network
- **institution_refs**: institution.liangzhu.hydraulic；institution.liangzhu.ritual；institution.liangzhu.network
- **internal_differences**（3 项）

## internal_differences
- **cleavage**: 祭司/贵族/酋长/聚落首领 vs 村社/农人/玉工/工匠/劳力
- **note**: 约前3000良渚/龙山祭司/贵族/酋长/聚落首领/玉器/祭坛/大墓/玉琮/璧/钺/神徽；稻作/村社/农人/玉工/工匠/劳力承担贡赋/劳役/工程；不是“原始平等/没有分层/单一酋长”。
- **evidence**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004。

## internal_differences
- **cleavage**: 良渚 vs 龙山/其他多中心聚落/文化
- **note**: 良渚/龙山/多中心/聚落网络/交流/竞争/战争（条件性）；不是“单一文明中心/夏朝/最早中国”单线。
- **evidence**: 长江下游/黄河流域/多中心考古；Liu/Shelach。

## internal_differences
- **cleavage**: 玉器/祭祀/神徽/祭司 vs 稻作/水利/玉料/交换/村社
- **note**: 玉器/玉琮/璧/钺/神徽/祭坛/大墓/祭司/贵族/酋长；稻作/水利/村社/农人/玉料/玉工/交换/贡赋；玉器/祭祀并非与经济/村社/交换分离；不是“宗教决定/经济决定”。
- **evidence**: 考古/玉器/水利/研究；Chang 1983; Liu 2004。
- **conflicts**（3 项）

## conflict.liangzhu.strata
- **id**: conflict.liangzhu.strata
- **when**: 约前3000（前3300—前2300）
- **between**: 祭司/贵族/酋长/聚落首领 vs 村社/农人/玉工/工匠/劳力
- **issue**: 稻作/水利/村社/贡赋/劳役/玉料/玉器/祭坛/大墓/工程；村社/农人/玉工/工匠/劳力承担；祭司/贵族/酋长/聚落首领/大墓/玉器/祭祀；不是“原始平等/无分层”。
- **outcome**: 良渚/龙山多中心聚落—酋长/祭司/贵族/玉器/祭坛/大墓/稻作/水利；村社/农人/玉工/工匠/劳力多面；社会分层/聚落联盟/国家/阶级评价有争议。
- **evidence_status**: debated
- **note**: 考古/墓葬/玉器/水利/研究；评价有争议；本包不写定论。

## conflict.liangzhu.war
- **id**: conflict.liangzhu.war
- **when**: 约前3000—前2300/后（条件性）
- **between**: 良渚/龙山多中心 vs 其他聚落/文化/外部
- **issue**: 多中心/聚落/交流/竞争/战争/掠夺/城址/防御（条件性）；龙山城址/黑陶/礼器/战争；良渚衰落/环境/洪水/战争/内部/争议（后）。
- **outcome**: 多中心/交流/竞争/战争（条件性）；龙山/二里头/夏商（后）；评价有争议；本包不写“战争必然/文明冲突”。
- **evidence_status**: debated
- **note**: 考古/城址/研究；战争/衰落/原因有争议；本包不写细节。

## conflict.liangzhu.decline
- **id**: conflict.liangzhu.decline
- **when**: 约前2300后（后）
- **between**: 良渚/龙山 vs 环境/洪水/海侵/战争/内部/二里头（后）
- **issue**: 良渚衰落/环境/洪水/海侵/战争/内部/玉料/稻作/聚落；龙山/二里头（约前1750—前1500）/夏商（后）；原因有争议。
- **outcome**: 良渚衰落/龙山/二里头/夏商（后）；原因/评价有争议；本包不写“良渚神秘消失/文明断裂/后继者必然”。
- **evidence_status**: debated
- **note**: 考古/古环境/研究；衰落原因/评价有争议；本包不写细节。
- **external_links**（3 项）

## 东亚—长江下游/黄河流域/多中心
- **ref**: NET-01
- **name**: 东亚—长江下游/黄河流域/多中心
- **note**: 良渚/龙山/多中心聚落/交流/竞争/稻作/玉器/礼器/陶器；二里头/夏商（后）。

## 内陆—沿海/玉料/石器/陶器/交换
- **ref**: NET-02
- **name**: 内陆—沿海/玉料/石器/陶器/交换
- **note**: 玉料/石器/陶器/盐/稻作/交换/贡赋/婚礼/联盟（条件性）；不是“孤立/自给自足/单一”。

## 东亚稻作—农耕传播
- **ref**: NET-12
- **name**: 东亚稻作—农耕传播
- **note**: 稻作/稻田/水利/村社/聚落；长江下游/黄河/东亚；稻作/旱作/交流（条件性）；不是“单一农耕/等级叙事”。
- **succession_graph**（2 项）

## succession_graph
- **from**: 良渚/龙山多中心聚落（约前3000）
- **to**: 良渚衰落/龙山晚期/二里头（约前1750—前1500）（后）
- **year**: -1750
- **type**: 变迁/早期国家（后/条件性）
- **note**: 良渚衰落/环境/洪水/战争/内部/争议；龙山晚期/二里头/夏商/周（后）；不写“夏朝已存在/集权起源定论”。
- **condition**: 考古/环境/战争/内部/玉料/稻作/聚落；后，争议。

## succession_graph
- **from**: 二里头/龙山晚期
- **to**: 夏商/西周/秦汉（后）
- **year**: -1200
- **type**: 青铜—礼制—国家（后）
- **note**: 二里头/夏商/周/秦汉（后）；青铜/礼制/文字/国家/郡县；本席不展开；不写成 -3000 已发生。
- **condition**: 后，条件性；争议。
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **currents_by_era**（4 项）

## currents_by_era
- **era**: B1（约前3000）
- **current_ref**: current.liangzhu.rice-order
- **note**: 稻作—水利—村社—聚落：-3000入场即具条件（rice/hydraulic/village）；后良渚衰落/龙山/二里头（后）。

## currents_by_era
- **era**: B1（约前3000）
- **current_ref**: current.liangzhu.jade-cult
- **note**: 玉器—神徽—祭坛祭祀：-3000入场即具条件（jade/ritual）；后龙山/二里头/夏商（后）。

## currents_by_era
- **era**: B1（约前2500后）
- **candidate_ref**: current.liangzhu.longshan-war
- **note**: 龙山—城址—黑陶/礼器—战争：候选；条件 fact.liangzhu.war=false（-3000入场不生成）；约前2500后/条件性。

## currents_by_era
- **era**: B2（约前1750后）
- **candidate_ref**: current.liangzhu.erlitou
- **note**: 二里头—宫城/青铜/早期国家：候选；条件 fact.liangzhu.state=false（-3000入场不生成）；约前1750—前1500后/条件性；不写“夏朝已存在/集权起源”。
- **sources**（6 项）

## 浙江省文物考古研究所、北京大学考古文博学院等：《良渚古城综合研究报告》（文物出版社，2019）
- **label**: 浙江省文物考古研究所、北京大学考古文博学院等：《良渚古城综合研究报告》（文物出版社，2019）
- **type**: primary
- **note**: 良渚古城/水坝/运河/祭坛/高台/大墓/玉器/玉料/玉工/稻作/村社；考古/遗址视角。

## 中国社会科学院考古研究所：《中国考古学·新石器时代卷》（中国社会科学出版社，2010）
- **label**: 中国社会科学院考古研究所：《中国考古学·新石器时代卷》（中国社会科学出版社，2010）
- **type**: secondary
- **note**: 良渚/龙山/新石器/聚落/玉器/陶器/多中心；学界概括。

## K. C. Chang, Art, Myth, and Ritual: The Path to Political Authority in Ancient China (Harvard University Press, 1983)
- **label**: K. C. Chang, Art, Myth, and Ritual: The Path to Political Authority in Ancient China (Harvard University Press, 1983)
- **type**: secondary
- **note**: 玉器/神徽/祭祀/祭司/贵族/王权/权力；批判“东方集权/神秘东方”。

## Li Liu, The Chinese Neolithic: Trajectories to Early States (Cambridge University Press, 2004)
- **label**: Li Liu, The Chinese Neolithic: Trajectories to Early States (Cambridge University Press, 2004)
- **type**: secondary
- **note**: 稻作/聚落/社会分层/聚落联盟/早期国家/良渚/龙山；考古/理论/争议。

## Gideon Shelach-Lavi, The Archaeology of Early China: From Prehistory to the Han Dynasty (Cambridge University Press, 2015)
- **label**: Gideon Shelach-Lavi, The Archaeology of Early China: From Prehistory to the Han Dynasty (Cambridge University Press, 2015)
- **type**: secondary
- **note**: 早期中国考古/良渚/龙山/二里头/多中心/社会/争议。

## 许宏：《最早的中国》（科学出版社，2009）
- **label**: 许宏：《最早的中国》（科学出版社，2009）
- **type**: secondary
- **note**: 二里头/早期国家/“最早的中国”争议；仅作后条件参照。
- **evidence**（4 项）

## ev.dossier.liangzhu.3000
- **id**: ev.dossier.liangzhu.3000
- **statement**: 约前3000年良渚/龙山多中心聚落—稻作/水利—玉器祭祀；良渚古城/水坝/祭坛/大墓/玉琮/璧/钺/神徽/玉料/玉工；稻作/村社/农人；龙山城址/黑陶/礼器/战争（条件性）；二里头/夏商为后；非“夏朝/集权起源”定论。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004；Shelach 2015
- **uncertain**: 年代/社会性质/聚落联盟/国家/阶级/宗教/人口/工程有争议。

## ev.dossier.liangzhu.jade
- **id**: ev.dossier.liangzhu.jade
- **statement**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/玉料/玉工/制玉/交换/贡赋；祭司/贵族/酋长/村社；非“等级叙事/原始/神秘东方”。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004
- **uncertain**: 玉器/祭祀/祭司/贵族/分层/聚落联盟/国家有争议。

## ev.dossier.liangzhu.rice
- **id**: ev.dossier.liangzhu.rice
- **statement**: 稻作/稻田/水坝/运河/村社/聚落/农人/贡赋/劳力；良渚水利（约前3300—前2300）；良渚衰落/环境/洪水/战争/内部/争议（后）。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Liu 2004；Shelach 2015
- **uncertain**: 水利/稻作/衰落/人口/社会有争议。

## ev.dossier.liangzhu.composite
- **id**: ev.dossier.liangzhu.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据考古/研究分析概括；部分村社/工匠/祭司/玉工/劳力表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Shelach 2015
- **disputes**（3 项）

## dispute.dossier.liangzhu.chiefdom
- **id**: dispute.dossier.liangzhu.chiefdom
- **question**: 良渚/龙山是聚落联盟/早期国家/文明/复杂社会？
- **positions**: 良渚/龙山/聚落/玉器/水利/社会分层/祭司/贵族/酋长/国家/聚落联盟；考古/研究有争议；本包不写“夏朝/集权起源/国家必然”定论。
- **note**: 写具体稻作/水利/玉器/祭祀/多中心/争议，不写目的论。

## dispute.dossier.liangzhu.jade
- **id**: dispute.dossier.liangzhu.jade
- **question**: 玉器/神徽/祭坛/祭祀/祭司/贵族/宗教性质？
- **positions**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/祖先/天地/祭司/贵族/酋长；宗教/王权/礼制/交换/身份/信仰；有争议；本包不写“神秘东方/原始信仰/神权集权”定论。
- **note**: 写具体玉器/祭祀/祭司/贵族/村社/交换/争议。

## dispute.dossier.liangzhu.erlitou
- **id**: dispute.dossier.liangzhu.erlitou
- **question**: 二里头/夏商/“最早的中国”/“集权起源”如何评价？
- **positions**: 二里头（约前1750—前1500）/夏商/周/秦汉/国家/礼制/青铜/宫城；为 -3000 后/条件性/争议；本包不写“夏朝已存在/集权起源定论”。
- **note**: 二里头/夏商/周/秦汉仅作后条件/候选/模板；不写成 -3000。
- **source_confidence**: low
- **recorded_by**（2 项）

## recorded_by
- **who**: 考古/遗址/墓葬/玉器/水利/陶器/器物/科技分析/古环境/研究（浙江省文物考古研究所/社科院考古所/Liu/Shelach/Chang）
- **perspective**: 现代考古/研究视角；对良渚/龙山/聚落/社会/宗教/玉器/水利/衰落有争议；无当事人自述。

## recorded_by
- **who**: 后世文献/传说（《史记》/《竹书纪年》等）/考古/二里头研究
- **perspective**: 后世/周—汉文献/考古视角；无文字/当事人缺失；对良渚/龙山/聚落联盟/国家/夏朝/集权起源有立场；本包不写定论。
- **silences**（3 项）

## silences
- **who**: 村社/农人/玉工/工匠/劳力/女性/儿童/老人
- **what**: 稻作/水利/工程/贡赋/劳役/玉料/制玉/祭坛/大墓/家庭/迁徙/生命的亲历
- **why**: 无文字/当事人自述；多经考古/墓葬/玉器/水利/研究推断；村社/农人/玉工/工匠/劳力/女性/儿童自述缺失。
- **evidence_status**: inferred
- **recorded_by**: 考古/遗址/墓葬/玉器/水利；《良渚古城综合研究报告》；Liu 2004
- **perspective**: 考古/研究/后世
- **note**: 本包以 relation/outcome/actor 保留其承担与玉工/工匠/村社/劳力多面，不写成单纯受害者/原始平等。

## silences
- **who**: 祭司/贵族/酋长/聚落首领/玉工/工匠
- **what**: 玉器/祭祀/祭坛/大墓/神徽/玉料/制玉/权位/村社/交换的亲历
- **why**: 无文字/当事人自述；多经考古/墓葬/玉器/祭坛/研究推断；祭司/贵族/酋长/玉工自述缺失。
- **evidence_status**: inferred
- **recorded_by**: 考古/墓葬/玉器/祭坛；Chang 1983；Liu 2004
- **perspective**: 考古/研究/后世
- **note**: 本包保留祭司/贵族/酋长/玉工/工匠/村社多面与争议，不写成“神秘东方/神权集权/等级叙事”。

## silences
- **who**: 良渚/龙山/其他聚落/多中心/被竞争/战争/衰落/迁徙者
- **what**: 多中心/交流/竞争/战争/衰落/环境/洪水/海侵/迁徙的亲历
- **why**: 无文字/当事人自述；多经考古/古环境/城址/研究推断；被战争/衰落/迁徙者自述缺失。
- **evidence_status**: debated
- **recorded_by**: 考古/城址/古环境/研究；Shelach 2015
- **perspective**: 考古/研究/后世
- **note**: 本包保留多中心/交流/竞争/衰落/争议，不写成“单一文明中心/神秘消失/文明冲突”。
- **silences_note**: 沉默源于无文字/当事人自述缺失与考古/研究视角，非“无历史”；本包用考古/制度/推断/承担者方式补足。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“夏朝/集权起源/国家必然/等级叙事/最早中国”：约前3000为良渚/龙山多中心聚落/聚落联盟/玉器祭祀；二里头/夏商/周/秦汉为后/条件性/争议；不写单线目的论。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“良渚=神秘消失/文明断裂/单一聚落联盟/宗教决定/经济决定”：良渚衰落/环境/洪水/战争/内部/争议；多中心/稻作/水利/玉器/祭祀/玉工/村社多面。
- **status**: counterfactual
- **must_not_collapse**: 不能把良渚/龙山写成“夏朝/最早中国/集权起源/等级叙事/原始/野蛮/部落/神秘东方”定论：良渚/龙山/多中心/稻作/水利/玉器/祭坛/祭司/贵族/酋长/村社/玉工/劳力/考古/争议多面。；不能把良渚/龙山写成“原始平等/无分层/单一酋长/宗教决定/经济决定”：祭祀/贵族/酋长/大墓/玉器/水利/村社/农人/玉工/工匠/劳力显示分层与张力。；不能把玉器/神徽/祭坛/祭祀写成“原始信仰/神权集权/等级叙事/神秘东方”：写玉琮/璧/钺/神人兽面/祭坛/高台/大墓/玉料/玉工/祭司/贵族/酋长/村社/交换/争议。；不能把良渚衰落/龙山/二里头/夏商写成“神秘消失/必然继承/文明断裂/夏朝已存在”：良渚衰落/环境/洪水/战争/内部/争议；二里头/夏商为后/条件性/争议。；不能把现代“国家/阶级/宗教/集权/聚落联盟/文明/原始/封建/民族”倒投到约 -3000 或当作定论；写考古/具体制度/争议。
- **key_debates**（4 项）

## key_debates
- **debate**: 良渚/龙山社会性质（聚落联盟/早期国家/文明/复杂社会）
- **positions**: 良渚/龙山/聚落/玉器/水利/分层/祭司/贵族/酋长/国家/聚落联盟；考古/研究有争议；反对“夏朝/集权起源/等级叙事”。

## key_debates
- **debate**: 玉器/神徽/祭坛/祭祀/祭司/贵族/宗教
- **positions**: 玉琮/璧/钺/神人兽面/祭坛/高台/大墓/祭司/贵族/酋长/村社/交换；宗教/王权/礼制/身份/争议；反对“神秘东方/原始信仰/神权集权”。

## key_debates
- **debate**: 稻作/水利/村社/工程/劳力/良渚衰落
- **positions**: 稻作/水坝/运河/稻田/村社/农人/贡赋/劳力；衰落/环境/洪水/海侵/战争/内部/争议；反对“水利决定/原始停滞/神秘消失”。

## key_debates
- **debate**: 二里头/夏商/“最早的中国”/“集权起源”
- **positions**: 二里头/夏商/周/秦汉/国家/礼制/青铜/宫城；为后/条件性/争议；反对“夏朝已存在/集权起源定论”。
- **sensitivity_notes**: 村社/农人/玉工/工匠/劳力/女性/儿童/老人：无文字/自述；以考古/制度/推断/承担者写入；不浪漫化/不写成原始平等/不写成单纯受害者。；良渚/龙山/多中心/玉器/祭祀/祭司/贵族/酋长：不写“神秘东方/原始/神权集权/等级叙事/夏朝”；写具体考古/玉器/水利/村社/争议。；良渚衰落/战争/环境/衰落/迁徙：原因/评价有争议；不写“神秘消失/文明断裂/文明冲突”；不猎奇/不写具体伤亡数。；二里头/夏商/周/秦汉/“集权起源”：为后/条件性/争议；不写成约前3000已发生/定论。
- **avoid_list**: “夏朝已存在/最早的中国/集权起源/等级叙事/原始/野蛮/部落/神秘东方”定论；“良渚=原始平等/单一酋长/宗教决定/经济决定/没有分层”；“良渚神秘消失/文明断裂/必然二里头/夏商/秦汉”；把现代“国家/阶级/宗教/集权/聚落联盟/文明/封建/民族”倒投到约 -3000；“水利决定论/玉器=文明/宗教=神权集权”；把约 -3000 写成“二里头/夏商/周/秦汉已发生”
- **notes**: W5 席位档案；真实为主、复合标注；考古/社会性质争议多；人物/细节留 W6；时间盒内覆盖优先；篇幅精简。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.liangzhu.rice**: 是
- **fact.liangzhu.hydraulic**: 是
- **fact.liangzhu.village**: 是
- **fact.liangzhu.jade**: 是
- **fact.liangzhu.ritual**: 是
- **fact.liangzhu.war**: 否
- **fact.liangzhu.state**: 否
- **actors**（5 项）

## actor.liangzhu.elite
- **id**: actor.liangzhu.elite
- **name**: 祭司/贵族/酋长/聚落首领（良渚/龙山）
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.liangzhu.rice；relation.liangzhu.ritual；relation.liangzhu.jade
- **identity**: 祭司/贵族/酋长/聚落首领/大墓/玉器/祭坛；良渚/龙山（约前3000）
- **org**: 祭司/贵族/酋长/聚落首领—祭坛/高台/大墓/村社（多中心）
- **resources**: 祭司/贵族/酋长/聚落首领/权位/祭祀；玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓；稻作/村社/农人/贡赋/劳力/水利/工程；玉料/玉工/制玉/交换/贡赋

### organization
- **type**: 祭司/贵族/酋长—祭坛/大墓—村社/玉工
- **reach**: 良渚/长江下游/龙山/黄河流域/多中心聚落（约前3000）
- **note**: 约前3000良渚/龙山多中心；祭司/贵族/酋长/聚落首领/玉器/祭坛/大墓/村社/稻作/水利；不是“统一王权/朝廷/夏朝”。
- **channels**（4 项）

### 祭司/贵族/酋长/聚落首领/权位/祭祀
- **name**: 祭司/贵族/酋长/聚落首领/权位/祭祀

### 玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓
- **name**: 玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓

### 稻作/村社/农人/贡赋/劳力/水利/工程
- **name**: 稻作/村社/农人/贡赋/劳力/水利/工程

### 玉料/玉工/制玉/交换/贡赋
- **name**: 玉料/玉工/制玉/交换/贡赋
- **exit_options**: 祭司/贵族/酋长/聚落首领/权位/竞争/多头（条件性）；村社/农人/玉工/工匠/劳力/逃亡/消极/条件性；良渚衰落/龙山/二里头/夏商（后，条件性）
- **venues**: venue.liangzhu.altar；venue.liangzhu.paddy
- **demands**: 祭司/贵族/酋长/聚落首领/权位/祭祀/玉器；玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀；稻作/村社/农人/贡赋/劳力/水利/工程；玉料/玉工/制玉/交换/贡赋/多中心联盟
- **red_lines**: 祭司/贵族/酋长/权位/祭祀/玉器受挑战；玉器/祭坛/大墓/神徽/祭祀/玉料/玉工受威胁；村社/农人/贡赋/劳力/水利/工程不足/抵抗（条件性）；其他聚落/多中心/战争/衰落（条件性）
- **posture**: 约前3000良渚/龙山多中心祭司/贵族/酋长/聚落首领/玉器/祭坛/大墓/稻作/水利/村社；既组织/正当化/得利，也依村社/农人/玉工/工匠/劳力；不是“统一王权/集权/神权铁板”。
- **alliances**: actor.liangzhu.ceremony（祭司/巫/祭祀/玉器，条件性）；actor.liangzhu.jade（玉工/玉料/制玉，条件性）；actor.liangzhu.network（多中心/联盟，条件性）
- **rivals**: actor.liangzhu.paddy（村社/农人/劳力/负担/条件性）；actor.liangzhu.network（多中心/竞争/条件性）；其他聚落/文化/龙山/二里头（后）
- **evidence**（1 项）

### ev.actor.liangzhu.elite
- **id**: ev.actor.liangzhu.elite
- **statement**: 约前3000良渚/龙山祭司/贵族/酋长/聚落首领/玉器/祭坛/高台/大墓/玉琮/璧/钺/神徽/稻作/水利/村社/贡赋/劳力；多中心；非统一王权/夏朝/集权。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Liu 2004；Shelach 2015

## actor.liangzhu.ceremony
- **id**: actor.liangzhu.ceremony
- **name**: 祭司/巫—祭坛—神徽—玉器祭祀
- **archetype**: idea_knowledge_actor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.liangzhu.ritual；relation.liangzhu.jade
- **identity**: 祭司/巫/祭坛/高台/祭祀/神徽/神人兽面/玉琮/璧/钺/祖先/天地/天文/历法（约前3000）
- **org**: 祭司/巫—祭坛/高台/神庙—玉器/祭祀/大墓/村社
- **resources**: 祭司/巫/祭祀/祖先/天地/神徽/神人兽面；祭坛/高台/大墓/玉琮/璧/钺/玉器/礼器；祭祀/供品/玉器/劳力/村社/贵族/酋长；天文/历法/古环境/稻作/仪式（条件性）

### organization
- **type**: 祭司/巫—祭坛/高台—玉器/祭祀—村社/贵族/酋长
- **reach**: 良渚/龙山/多中心祭坛/高台/大墓/村社（约前3000）
- **note**: 约前3000祭司/巫/祭坛/高台/祭祀/神徽/玉器/祖先/天地/大墓/村社/贵族/酋长；既服务/正当化酋长/贵族，也有自身/仪式/知识/权位；不是“神秘东方/原始信仰/神权集权”。
- **channels**（4 项）

### 祭司/巫/祭祀/祖先/天地/神徽/神人兽面
- **name**: 祭司/巫/祭祀/祖先/天地/神徽/神人兽面

### 祭坛/高台/大墓/玉琮/璧/钺/玉器/礼器
- **name**: 祭坛/高台/大墓/玉琮/璧/钺/玉器/礼器

### 祭祀/供品/玉器/劳力/村社/贵族/酋长
- **name**: 祭祀/供品/玉器/劳力/村社/贵族/酋长

### 天文/历法/古环境/稻作/仪式（条件性）
- **name**: 天文/历法/古环境/稻作/仪式（条件性）
- **exit_options**: 祭司/巫/权位/仪式/竞争/多头（条件性）；酋长/贵族/村社/农人/玉工/工匠/劳力/不合作（条件性）；龙山/二里头/夏商/后（条件性）
- **venues**: venue.liangzhu.altar；venue.liangzhu.workshop
- **demands**: 祭司/巫/祭坛/高台/祭祀/祖先/天地/神徽；玉琮/璧/钺/玉器/礼器/大墓/供品；村社/贵族/酋长/玉工/工匠/劳力/支持/供品；天文/历法/古环境/稻作/仪式（条件性）
- **red_lines**: 祭坛/高台/祭祀/神徽/祖先/天地/仪式/玉器受挑战；祭司/巫/权位/知识/仪式受威胁；缺供品/劳力/村社/贵族/酋长不支持/条件性；外来/其他聚落/战争/衰落（条件性）
- **posture**: 约前3000祭司/巫/祭坛/高台/祭祀/神徽/玉器/祖先/天地/大墓/村社/贵族/酋长；宗教/知识/仪式/权位/玉器多面；既正当化酋长/贵族，也依赖村社/玉工/工匠/劳力；不是“神秘东方/原始信仰/神权集权/宗教决定”。
- **alliances**: actor.liangzhu.elite（祭司/贵族/酋长，条件性）；actor.liangzhu.jade（玉工/玉器/玉料，条件性）
- **rivals**: actor.liangzhu.paddy（村社/农人/劳力/供品/条件性）；actor.liangzhu.elite（酋长/贵族/权位/条件性）；其他聚落/多中心/外来仪式/战争（条件性）
- **evidence**（1 项）

### ev.actor.liangzhu.ceremony
- **id**: ev.actor.liangzhu.ceremony
- **statement**: 约前3000祭司/巫/祭坛/高台/祭祀/神徽/神人兽面/玉琮/璧/钺/祖先/天地/大墓/村社/贵族/酋长；不是“神秘东方/原始信仰/神权集权”。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004

## actor.liangzhu.jade
- **id**: actor.liangzhu.jade
- **name**: 玉工/工匠—玉料—制玉—交换—贡赋
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.liangzhu.jade；relation.liangzhu.ritual
- **identity**: 玉工/工匠/玉料/制玉/玉琮/璧/钺/神徽/制陶/石器/作坊/交换/贡赋（约前3000）
- **org**: 玉工/工匠—玉料/作坊—玉器/礼器—酋长/贵族/祭司/交换
- **resources**: 玉料/透闪石/玉矿/玉料来源/交换（部分）；玉工/工匠/制玉/琢玉/加工/陶器/石器/作坊；玉琮/璧/钺/神徽/神人兽面/礼器/贡赋/交换；酋长/贵族/祭司/村社/需求/订单/供品

### organization
- **type**: 玉工/工匠—玉料/作坊—玉器/礼器—酋长/贵族/祭司
- **reach**: 良渚/长江下游/龙山/多中心/玉料来源/交换网络（约前3000）
- **note**: 约前3000玉工/工匠/玉料/制玉/玉琮/璧/钺/神徽/制陶/石器/作坊/交换/贡赋；既服务/依托酋长/贵族/祭司，也有技艺/知识/交换/自主/身份；不是“神秘东方/被动工具/等级叙事”。
- **channels**（4 项）

### 玉料/透闪石/玉矿/交换/贡赋
- **name**: 玉料/透闪石/玉矿/交换/贡赋

### 玉工/工匠/制玉/琢玉/陶器/石器/作坊
- **name**: 玉工/工匠/制玉/琢玉/陶器/石器/作坊

### 玉琮/璧/钺/神徽/神人兽面/礼器/祭祀/大墓
- **name**: 玉琮/璧/钺/神徽/神人兽面/礼器/祭祀/大墓

### 酋长/贵族/祭司/村社/需求/订单/供品
- **name**: 酋长/贵族/祭司/村社/需求/订单/供品
- **exit_options**: 玉料/来源/短缺/断供/条件性；酋长/贵族/祭司/订单/需求/压制/条件性；工匠/玉工/迁徙/交换/他处/条件性；龙山/二里头/夏商（后，条件性）
- **venues**: venue.liangzhu.workshop；venue.liangzhu.altar
- **demands**: 玉料/透闪石/玉矿/交换/来源；玉工/工匠/技艺/作坊/玉器/礼器/订单；玉器/玉琮/璧/钺/神徽/祭祀/大墓/贡赋；酋长/贵族/祭司/村社/需求/报酬/身份（条件性）
- **red_lines**: 玉料/来源/断供/交换受阻；玉工/工匠/技艺/作坊/被压制/被掠夺/条件性；玉器/祭祀/大墓/需求/订单/削减/条件性；战争/衰落/迁徙/条件性
- **posture**: 约前3000玉工/工匠/玉料/制玉/玉器/玉琮/璧/钺/神徽/制陶/石器/作坊/交换/贡赋；既服务/依托酋长/贵族/祭司，也有技艺/知识/自主/交换；不是“被动工具/神秘东方/等级叙事/宗教决定”。
- **alliances**: actor.liangzhu.elite（酋长/贵族，条件性）；actor.liangzhu.ceremony（祭司/祭祀/玉器，条件性）；玉料/玉矿/交换网络（条件性）
- **rivals**: actor.liangzhu.elite（订单/贡赋/控制/条件性）；actor.liangzhu.paddy（村社/劳力/粮食/条件性）；玉料/断供/战争/衰落（条件性）
- **evidence**（1 项）

### ev.actor.liangzhu.jade
- **id**: ev.actor.liangzhu.jade
- **statement**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/玉料/玉工/制玉/制陶/石器/作坊/交换/贡赋/祭祀/大墓；既服务/依托酋长/贵族/祭司，也有技艺/知识/自主；非被动工具。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004

## actor.liangzhu.paddy
- **id**: actor.liangzhu.paddy
- **name**: 稻作村社/农人/水利劳力/女性/儿童（承担者）
- **archetype**: subordinated_excluded

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.liangzhu.rice；relation.liangzhu.ritual
- **identity**: 稻作村社/农人/水利劳力/玉工/工匠/女性/儿童/老人/奴役/牺牲（条件性）（约前3000）
- **org**: 村社/聚落—稻田/水坝/运河—农人/劳力/家庭（无独立政治代表）
- **resources**: 稻田/稻作/水坝/运河/聚落/村社/少量土地/劳力/家庭；稻/米/陶器/石器/玉器/交换/贡赋（部分）；村社/聚落/乡里/宗族/仪式/地方（有限）；逃亡/消极/抵抗/迁徙/不合作/条件性

### organization
- **type**: 村社/聚落—稻田/水坝/运河—农人/劳力/家庭
- **reach**: 良渚/长江下游/龙山/黄河流域/多中心聚落/稻田/村社（约前3000）
- **note**: 约前3000稻作村社/农人/水利劳力/玉工/工匠/女性/儿童/老人；承担稻作/贡赋/劳役/工程/玉料/祭祀/大墓；也有村社/家庭/信仰/技艺/逃亡/抵抗；不是“原始平等/单纯受害者/被动工具”。
- **channels**（4 项）

### 村社/聚落—稻田/水坝/运河—农人/劳力/家庭
- **name**: 村社/聚落—稻田/水坝/运河—农人/劳力/家庭

### 稻/米/陶器/石器/玉器/交换/贡赋
- **name**: 稻/米/陶器/石器/玉器/交换/贡赋

### 村社/聚落/乡里/仪式/地方（有限）
- **name**: 村社/聚落/乡里/仪式/地方（有限）

### 逃亡/消极/抵抗/迁徙/不合作/条件性
- **name**: 逃亡/消极/抵抗/迁徙/不合作/条件性
- **exit_options**: 逃亡/迁徙/逃荒/流民/条件性；消极/不合作/逃役/抗贡/条件性；玉工/工匠/技艺/交换/条件性；二里头/夏商（后，条件性）
- **venues**: venue.liangzhu.paddy
- **demands**: 稻田/稻作/水坝/生存/家庭/村社；减少贡赋/劳役/工程/玉料/祭祀/大墓（有限）；村社/家庭/信仰/仪式/交换（有限）；对酋长/贵族/祭司/玉工/玉匠多面应对
- **red_lines**: 稻作/稻田/水坝/村社/贡赋/劳役/工程过重；村社/家庭/稻作/土地/迁徙/被剥夺；玉料/玉器/祭祀/大墓/供品/劳力过索；逃亡/抵抗/消极/条件性
- **posture**: 约前3000稻作村社/农人/水利劳力/玉工/工匠/女性/儿童/老人；既承担稻作/贡赋/劳役/工程/玉料/祭祀/大墓，也有村社/家庭/技艺/信仰/逃亡/抵抗；不是“原始平等/单纯受害者/被动工具/没有分层”。
- **alliances**: 村社/聚落/家庭/同属（有限/条件性）；玉工/工匠/技艺/交换（条件性/多面）
- **rivals**: actor.liangzhu.elite（酋长/贵族/贡赋/劳力/工程）；actor.liangzhu.ceremony（祭司/祭祀/供品/大墓/条件性）；actor.liangzhu.jade（玉工/玉料/订单/条件性）；稻作/贡赋/劳役/工程/环境/战争
- **evidence**（1 项）

### ev.actor.liangzhu.paddy
- **id**: ev.actor.liangzhu.paddy
- **statement**: 约前3000稻作村社/农人/水利劳力/玉工/工匠/女性/儿童/老人；稻作/水坝/运河/稻田/聚落/贡赋/劳役/工程/玉料/祭祀/大墓；承担/被组织；也有村社/家庭/技艺/逃亡/抵抗；无自述；以考古/推断写入。
- **evidence_status**: inferred
- **source_refs**: 《良渚古城综合研究报告》；Liu 2004；Shelach 2015

## actor.liangzhu.network
- **id**: actor.liangzhu.network
- **name**: 多中心聚落/聚落联盟网络—联盟—竞争（良渚/龙山/其他）
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.liangzhu.rice；relation.liangzhu.jade
- **identity**: 多中心聚落/聚落联盟/联盟/良渚/龙山/其他聚落/玉料/交换/竞争（约前3000）
- **org**: 多中心聚落/聚落联盟—联盟/交换/竞争—良渚/龙山/其他
- **resources**: 多中心聚落/良渚/龙山/其他聚落/文化/联盟；玉料/玉器/陶器/石器/稻作/交换/贡赋/网络（条件性）；祭司/贵族/酋长/聚落首领/联盟/婚姻/仪式（条件性）；竞争/战争/防御/城址（条件性）

### organization
- **type**: 多中心聚落/聚落联盟—联盟/交换/竞争—良渚/龙山/其他
- **reach**: 长江下游/良渚；黄河流域/龙山；多中心/周边文化/交换/竞争（约前3000）
- **note**: 约前3000多中心聚落/聚落联盟/联盟/良渚/龙山/其他聚落；交流/竞争/联盟/战争（条件性）；不是“单一文明中心/夏朝/最早中国”。
- **channels**（4 项）

### 多中心聚落/良渚/龙山/其他聚落/文化/联盟
- **name**: 多中心聚落/良渚/龙山/其他聚落/文化/联盟

### 玉料/玉器/陶器/石器/稻作/交换/贡赋/网络
- **name**: 玉料/玉器/陶器/石器/稻作/交换/贡赋/网络

### 祭司/贵族/酋长/聚落首领/联盟/婚姻/仪式
- **name**: 祭司/贵族/酋长/聚落首领/联盟/婚姻/仪式

### 竞争/战争/防御/城址（条件性）
- **name**: 竞争/战争/防御/城址（条件性）
- **exit_options**: 联盟/交换/竞争/战争/条件性；良渚衰落/龙山/二里头/夏商（后，条件性）；迁徙/融合/分化/条件性
- **venues**: venue.liangzhu.paddy；venue.liangzhu.workshop
- **demands**: 多中心/聚落/联盟/交换/网络/自主；玉料/玉器/稻作/陶器/石器/交换/贡赋（条件性）；祭司/贵族/酋长/联盟/婚姻/仪式/自主/条件性；竞争/战争/防御/城址/安全（条件性）
- **red_lines**: 单一中心/霸权/吞并/条件性；联盟/交换/玉料/稻作/聚落/安全受威胁；多中心/自主/文化/被边缘化/条件性；战争/衰落/迁徙/条件性
- **posture**: 约前3000多中心聚落/良渚/龙山/其他/联盟/交换/竞争/战争（条件性）；既合作/交流/联盟，也竞争/冲突/自主；不是“单一文明中心/夏朝/文明冲突/必然统一”。
- **alliances**: 良渚/龙山/其他聚落/联盟/交换（条件性）；actor.liangzhu.elite（酋长/贵族/聚落首领，条件性）
- **rivals**: 其他聚落/文化/良渚/龙山（竞争/条件性）；actor.liangzhu.elite（霸权/吞并/条件性）；战争/衰落/环境/二里头（后）
- **evidence**（1 项）

### ev.actor.liangzhu.network
- **id**: ev.actor.liangzhu.network
- **statement**: 约前3000多中心聚落/良渚/龙山/其他/联盟/交换/竞争/战争（条件性）；不是“单一文明中心/夏朝/最早中国/文明冲突”。
- **evidence_status**: debated
- **source_refs**: 《中国考古学·新石器时代卷》；Liu 2004；Shelach 2015
- **relations**（3 项）

## relation.liangzhu.rice
- **id**: relation.liangzhu.rice
- **region_id**: OZ-01
- **sector**: 稻作—水利—村社—贡赋/劳役
- **type**: 稻作村社/农人—酋长/贵族/祭司（稻作/水坝/运河/贡赋/劳力并存）

### fields
- **possession_control**: 稻田/水坝/运河/聚落/村社/土地/稻作；酋长/贵族/祭司/村社/农人；水利/工程/劳力；不是“私有产权/国有土地”。
- **labor_coercion_consent**: 农人/村社/玉工/工匠承担稻作/水坝/运河/工程/贡赋/劳役/玉料/祭祀/大墓；酋长/贵族/祭司/村社组织/习俗/仪式；强制/协作/习俗并存；逃亡/消极/抵抗（条件性）。
- **surplus_extraction**: 稻/米/陶器/石器/玉器/劳力/贡赋/供品；酋长/贵族/祭司/聚落首领/大墓/祭坛/玉器；农人/村社/玉工/工匠承担；再分配/祭祀/交换。
- **exchange_credit_redistribution**: 稻作/陶器/石器/玉器/玉料/盐/交换/贡赋/网络；村社/酋长/贵族/玉工/工匠/其他聚落；互惠/再分配/交换/竞争。
- **membership_exit**: 村社/农人/玉工/工匠/劳力/女性/儿童；聚落/村社/家庭/身份；逃亡/迁徙/条件性；不是“现代公民/阶级”。
- **legitimation_opposition**: “稻作/水利/村社/贡赋/酋长/贵族/祭祀/玉器/神徽”话语与劳役/工程/贡赋/大墓/祭祀事实；消极/逃亡/抵抗/竞争/条件性；评价争议。
- **terms**: 稻作/稻田/水坝/运河/聚落/村社；稻/米/贡赋/劳力/工程/供品；玉料/玉器/陶器/石器/交换；酋长/贵族/祭司/聚落首领/村社；二里头/夏商/周/秦汉（后）

### predominance
- **status**: 主导（约前3000稻作/水利/村社/贡赋/劳力）；酋长/贵族/祭司/村社；农人/村社/玉工/工匠承担；二里头/夏商（后）
- **basis**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu/Shelach。

### coexistence
- **with**: relation.liangzhu.jade / relation.liangzhu.ritual
- **mode**: 并存/互嵌（稻作/水利/玉器/祭祀/多中心）
- **reversal_paths**: 逃亡/消极/抵抗/条件性；良渚衰落/龙山/二里头/夏商（后）；环境/洪水/战争/内部（条件性/争议）
- **recent_changes**: 约前3000良渚/龙山稻作/水利/村社/玉器/祭祀；良渚衰落（约前2300后/争议）；二里头/夏商（后）。

### settlement
- **region**: OZ-01
- **register**: paddy_grain

#### rates
- **extraction**: 0.3
- **incentive**: 0.45
- **coercion**: 0.25
- **requires**: fact.liangzhu.rice；fact.liangzhu.hydraulic
- **note**: 期结算示意：稻作/贡赋/劳力的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（1 项）

### 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **note**: 稻作/水利/村社/聚落/贡赋/劳力；考古/研究视角；数字/性质争议。

## relation.liangzhu.jade
- **id**: relation.liangzhu.jade
- **region_id**: OZ-01
- **sector**: 玉料—玉工—玉器—交换/贡赋
- **type**: 玉工/工匠—酋长/贵族/祭司（玉料/制玉/玉器/交换/贡赋并存）

### fields
- **possession_control**: 玉料/玉矿/作坊/玉器/玉琮/璧/钺/神徽/礼器/大墓/祭坛；玉工/工匠/酋长/贵族/祭司；玉料来源/交换/贡赋；不是“现代产权/市场”。
- **labor_coercion_consent**: 玉工/工匠/制玉/琢玉/制陶/石器/作坊；酋长/贵族/祭司/订单/贡赋/供品；技艺/知识/交换/身份；强制/订单/协作并存；逃亡/迁徙/条件性。
- **surplus_extraction**: 玉料/玉器/玉琮/璧/钺/神徽/礼器/贡赋/交换；酋长/贵族/祭司/大墓/祭坛；玉工/工匠/村社承担；交换/再分配/身份。
- **exchange_credit_redistribution**: 玉料/透闪石/玉矿/玉器/陶器/石器/盐/交换/贡赋/网络；玉工/工匠/酋长/贵族/其他聚落；互惠/再分配/交换/竞争。
- **membership_exit**: 玉工/工匠/村社/酋长/贵族/祭司；作坊/技艺/身份/订单/交换；迁徙/他处/条件性；不是“现代公民/阶级”。
- **legitimation_opposition**: “玉器/神徽/玉琮/璧/钺/祭坛/大墓/祭司/贵族/酋长”话语与玉工/工匠/玉料/贡赋/交换/劳力事实；玉工/工匠/村社/消极/合作/条件性；评价争议。
- **terms**: 玉料/透闪石/玉矿/玉工/制玉/作坊；玉琮/璧/钺/神徽/神人兽面/礼器/大墓/祭坛；交换/贡赋/玉料网络/其他聚落；酋长/贵族/祭司/玉工/村社；二里头/夏商（后）

### predominance
- **status**: 主导（约前3000玉器/玉料/玉工/交换/贡赋）；酋长/贵族/祭司/玉工；玉工/工匠/村社承担；不是“神秘东方/等级叙事”
- **basis**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。

### coexistence
- **with**: relation.liangzhu.rice / relation.liangzhu.ritual
- **mode**: 并存/互嵌（玉器/祭祀/稻作/水利/多中心）
- **reversal_paths**: 玉料/断供/战争/衰落/条件性；玉工/迁徙/交换/他处/条件性；良渚衰落/龙山/二里头（后）
- **recent_changes**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/玉料/玉工/交换；良渚衰落（约前2300后/争议）；二里头/夏商（后）。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **note**: 玉器/玉料/玉工/制玉/交换/大墓/祭坛；考古/研究视角；性质争议。

## relation.liangzhu.ritual
- **id**: relation.liangzhu.ritual
- **region_id**: OZ-01
- **sector**: 祭司—祭坛—神徽—祭祀—村社
- **type**: 祭司/巫/贵族/酋长—村社/玉工/工匠（祭祀/供品/劳力/大墓/玉器并存）

### fields
- **possession_control**: 祭坛/高台/大墓/玉器/玉琮/璧/钺/神徽/神庙/村社/供品；祭司/巫/贵族/酋长/聚落首领；不是“教会/统一教权”。
- **labor_coercion_consent**: 村社/农人/玉工/工匠/劳力/女性/儿童承担祭祀/供品/大墓/祭坛/玉器/工程/仪式；祭司/巫/贵族/酋长/村社；强制/仪式/协作/习俗；消极/逃亡（条件性）。
- **surplus_extraction**: 供品/稻/玉器/玉料/劳力/大墓/祭坛/工程；祭司/巫/贵族/酋长/聚落首领；村社/农人/玉工/工匠承担；再分配/祭祀/交换。
- **exchange_credit_redistribution**: 玉器/玉料/供品/稻/陶器/石器/祭坛/大墓/村社/其他聚落；祭司/贵族/酋长/玉工；再分配/祭祀/交换/身份。
- **membership_exit**: 祭司/巫/贵族/酋长/聚落首领/村社/农人/玉工/工匠/劳力；仪式/村社/身份；消极/逃亡/条件性；不是“现代宗教/公民”。
- **legitimation_opposition**: “祖先/天地/神徽/神人兽面/玉器/祭坛/大墓/祭司/贵族/酋长”话语与供品/劳力/工程/玉器/大墓事实；村社/玉工/工匠/消极/条件性；评价争议。
- **terms**: 祭坛/高台/大墓/神庙/村社；神徽/神人兽面/玉琮/璧/钺/玉器/礼器；祭司/巫/贵族/酋长/聚落首领；供品/稻/玉料/劳力/工程/仪式；二里头/夏商（后）

### predominance
- **status**: 主导（约前3000祭司/祭坛/神徽/玉器/大墓/祭祀）；祭司/贵族/酋长/聚落首领/村社；村社/玉工/工匠承担；不是“神权集权/原始信仰”
- **basis**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。

### coexistence
- **with**: relation.liangzhu.rice / relation.liangzhu.jade
- **mode**: 并存/互嵌（稻作/水利/玉器/祭祀/多中心）
- **reversal_paths**: 村社/玉工/消极/逃亡/条件性；良渚衰落/龙山/二里头/夏商/后；战争/环境/衰落（条件性/争议）
- **recent_changes**: 约前3000良渚/龙山祭坛/高台/大墓/玉器/神徽/祭祀；良渚衰落（约前2300后/争议）；二里头/夏商（后）。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **note**: 祭坛/高台/大墓/玉器/神徽/祭祀/祭司/贵族/酋长；考古/研究视角；评价争议。
- **institutions**（3 项）

## institution.liangzhu.hydraulic
- **id**: institution.liangzhu.hydraulic
- **type**: 良渚水利—水坝/运河/稻田/聚落/劳力（约前3300—前2300）
- **carrier**: 酋长/贵族/聚落首领/村社/农人/水利劳力/玉工/工匠
- **rules**: 水坝/运河/稻田/聚落/村社/稻作/水利/工程/劳力；酋长/贵族/祭司/聚落首领组织；村社/农人/劳力承担；不是“现代水利/国家工程”。；稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/玉料；酋长/贵族/祭司/村社/多中心；良渚衰落（约前2300后/争议）。
- **resources**: 水坝/运河/稻田/聚落/村社；稻作/稻/米/贡赋/劳力/工程；酋长/贵族/祭司/聚落首领/村社；玉料/玉器/陶器/石器/交换
- **venue_refs**: venue.liangzhu.paddy
- **creation_conditions**: fact.liangzhu.rice；fact.liangzhu.hydraulic
- **evidence**（1 项）

### ev.inst.liangzhu.hydraulic
- **id**: ev.inst.liangzhu.hydraulic
- **statement**: 约前3000良渚/龙山稻作/水坝/运河/稻田/聚落/村社/水利/工程/劳力；良渚水利（约前3300—前2300）；良渚衰落（后/争议）；非现代水利/国家工程。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Liu 2004

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 酋长/贵族/聚落首领/祭司以水利/水坝/运河/稻田/村社/贡赋/劳力攫取/控制
- **who_benefits**: 酋长/贵族/聚落首领/祭司
- **who_bears**: 村社/农人/水利劳力/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Liu 2004
- **consequence**: 水利/稻作/村社/贡赋/劳力/村社/农人承担；不是“原始平等/原始停滞”。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 酋长/贵族/祭司以稻作/水利/村社/贡赋/祭祀/玉器/神徽吸纳村社/农人/玉工/工匠/劳力
- **who_benefits**: 酋长/贵族/祭司/聚落首领/村社
- **who_bears**: 村社/农人/水利劳力/玉工/工匠/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Chang 1983
- **consequence**: 稻作/水利/村社/贡赋/劳力/玉器/祭祀；村社/农人/玉工/工匠承担；不是“原始平等/没有分层”。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 龙山/二里头/夏商（后）重释稻作/水利/村社/聚落/玉器/祭祀
- **who_benefits**: 龙山/二里头/夏商/后世/考古
- **who_bears**: 良渚/村社/农人/玉工/工匠/劳力
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015
- **consequence**: 良渚衰落/龙山/二里头/夏商（后）；评价争议；不写“夏朝已存在/文明断裂”。
- **corruption**（1 项）

#### corruption
- **trigger**: 酋长/贵族/聚落首领/祭司/村社/劳役/工程/贡赋/玉料/大墓/战争/衰落
- **who_benefits**: 酋长/贵族/聚落首领/祭司
- **who_bears**: 村社/农人/水利劳力/玉工/工匠/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Liu 2004
- **consequence**: 村社/农人/逃亡/消极/抵抗（条件性）；良渚衰落（后/争议）；评价争议。

## institution.liangzhu.ritual
- **id**: institution.liangzhu.ritual
- **type**: 玉器—神徽—祭坛—大墓—祭祀（约前3000）
- **carrier**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社
- **rules**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祖先/天地/祭司/巫；良渚/龙山/多中心；不是“统一教权/神权集权/神秘东方”。；玉料/玉工/工匠/制玉/交换/贡赋/供品/劳力/村社/农人/玉工/工匠承担；酋长/贵族/祭司/聚落首领得利/正当化；评价争议。
- **resources**: 玉器/玉琮/璧/钺/神徽/神人兽面/礼器/大墓/祭坛/高台；祭司/巫/贵族/酋长/聚落首领/玉工/工匠；玉料/玉矿/作坊/交换/贡赋；供品/稻/劳力/村社/农人/女性/儿童
- **venue_refs**: venue.liangzhu.altar；venue.liangzhu.workshop
- **creation_conditions**: fact.liangzhu.jade；fact.liangzhu.ritual
- **evidence**（1 项）

### ev.inst.liangzhu.ritual
- **id**: ev.inst.liangzhu.ritual
- **statement**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；非统一教权/神权集权/神秘东方。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 祭司/巫/贵族/酋长/聚落首领以玉器/神徽/祭坛/大墓/祭祀/祖先/天地/供品/劳力攫取/控制
- **who_benefits**: 祭司/巫/贵族/酋长/聚落首领
- **who_bears**: 村社/农人/玉工/工匠/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Chang 1983
- **consequence**: 玉器/祭祀/祭坛/大墓/祭司/贵族/酋长；村社/农人/玉工/工匠承担；评价争议；非“神秘东方/神权集权”。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 祭司/贵族/酋长以玉器/神徽/祭坛/祭祀/祖先/天地/大墓/供品吸纳村社/农人/玉工/工匠/劳力
- **who_benefits**: 祭司/巫/贵族/酋长/聚落首领/玉工（条件性）
- **who_bears**: 村社/农人/玉工/工匠/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **consequence**: 玉器/祭祀/祭坛/大墓/神徽/祭司/贵族/酋长/村社；村社/农人/玉工/工匠承担/合作/消极；非“神权铁板”。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 龙山/二里头/夏商（后）/后世/考古重释玉器/祭祀/神徽/聚落联盟/国家
- **who_benefits**: 龙山/二里头/夏商/后世/考古
- **who_bears**: 良渚/村社/农人/玉工/工匠/祭司/贵族
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015
- **consequence**: 良渚衰落/龙山/二里头/夏商（后）；评价争议；不写“夏朝已存在/文明断裂/集权起源”。
- **corruption**（1 项）

#### corruption
- **trigger**: 祭司/巫/贵族/酋长/聚落首领/玉器/祭祀/大墓/供品/劳力/村社/衰落/战争
- **who_benefits**: 祭司/巫/贵族/酋长/聚落首领
- **who_bears**: 村社/农人/玉工/工匠/女性/儿童
- **evidence**: 《良渚古城综合研究报告》；Liu 2004
- **consequence**: 村社/农人/玉工/工匠/消极/逃亡/条件性；良渚衰落（后/争议）；评价争议。

## institution.liangzhu.network
- **id**: institution.liangzhu.network
- **type**: 多中心聚落/聚落联盟—联盟—交换—竞争（良渚/龙山/其他）
- **carrier**: 良渚/龙山/其他聚落/酋长/贵族/祭司/玉工/村社
- **rules**: 多中心/良渚/龙山/其他聚落/文化/联盟/交换/竞争/战争（条件性）；不是“单一文明中心/夏朝/最早中国”。；玉料/玉器/稻作/陶器/石器/交换/贡赋/网络；良渚/龙山/多中心；二里头/夏商（后）；评价争议。
- **resources**: 多中心/良渚/龙山/其他聚落/文化/联盟；玉料/玉器/稻作/陶器/石器/交换/贡赋/网络；酋长/贵族/祭司/聚落首领/联盟/婚姻/仪式；竞争/战争/防御/城址（条件性）
- **venue_refs**: venue.liangzhu.paddy；venue.liangzhu.workshop
- **creation_conditions**: fact.liangzhu.rice；fact.liangzhu.jade
- **evidence**（1 项）

### ev.inst.liangzhu.network
- **id**: ev.inst.liangzhu.network
- **statement**: 约前3000多中心/良渚/龙山/其他聚落/文化/联盟/交换/竞争/战争（条件性）；非单一文明中心/夏朝/最早中国/文明冲突。
- **evidence_status**: debated
- **source_refs**: 《中国考古学·新石器时代卷》；Liu 2004；Shelach 2015

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 良渚/龙山/其他聚落/酋长/贵族/祭司以联盟/交换/贡赋/竞争/战争（条件性）攫取/控制
- **who_benefits**: 良渚/龙山/其他聚落/酋长/贵族/祭司
- **who_bears**: 村社/农人/玉工/工匠/劳力/被竞争者
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015
- **consequence**: 多中心/联盟/交换/竞争/战争（条件性）；村社/农人/玉工/工匠/劳力承担；评价争议。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 良渚/龙山/其他聚落/酋长/贵族以联盟/婚姻/仪式/玉器/交换/贡赋吸纳多中心/聚落/村社/玉工/工匠
- **who_benefits**: 良渚/龙山/其他聚落/酋长/贵族/祭司/玉工（条件性）
- **who_bears**: 村社/农人/玉工/工匠/劳力
- **evidence**: 《中国考古学·新石器时代卷》；Liu 2004
- **consequence**: 多中心/良渚/龙山/联盟/交换/玉器/祭祀；村社/农人/玉工/工匠承担；非“单一中心/夏朝”。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 二里头/夏商（后）/后世/考古重释多中心/良渚/龙山/二里头/国家
- **who_benefits**: 二里头/夏商/后世/考古
- **who_bears**: 良渚/龙山/多中心/村社/农人/玉工/工匠
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015
- **consequence**: 二里头/夏商（后）；评价争议；不写“夏朝已存在/集权起源/文明断裂”。
- **corruption**（1 项）

#### corruption
- **trigger**: 良渚/龙山/其他聚落/酋长/贵族/竞争/战争/衰落/环境/内部
- **who_benefits**: 良渚/龙山/其他聚落/酋长/贵族/祭司
- **who_bears**: 村社/农人/玉工/工匠/劳力/被竞争者
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015
- **consequence**: 多中心/竞争/战争/衰落（后/争议）；村社/农人/玉工/工匠承担；评价争议。
- **venues**（3 项）

## venue.liangzhu.altar
- **id**: venue.liangzhu.altar
- **name**: 祭坛/高台/大墓（祭司—贵族—玉器—神徽）
- **who_enters**: 祭司/巫/贵族/酋长/聚落首领；玉工/工匠/玉器/玉琮/璧/钺/神徽/礼器；村社/农人/劳力/供品（承担/间接）；其他聚落/多中心/联盟/竞争（条件性）
- **procedure**: 祭祀/祖先/天地/神徽/神人兽面/玉器/玉琮/璧/钺；祭坛/高台/大墓/神庙/供品/玉器/劳力/村社；祭司/巫/贵族/酋长/聚落首领/玉工/工匠；多中心/联盟/竞争/战争（条件性）
- **veto_points**: 祭司/巫/贵族/酋长/聚落首领；村社/农人/玉工/工匠/劳力（消极/逃亡/条件性）；其他聚落/多中心/竞争/战争（条件性）；二里头/夏商（后）
- **scope**: 祭祀/玉器/神徽/祭坛/大墓/祖先/天地/祭司/巫/贵族/酋长/村社/供品/劳力

### records_leakage
- **records**: 考古/祭坛/高台/大墓/玉器/玉琮/璧/钺/神徽/青铜/陶器/研究
- **leakage**: 无文字/当事人自述；村社/农人/玉工/工匠/劳力/女性/儿童多无记录；考古/研究立场
- **active_when**: 约前3000（良渚/龙山）
- **evidence**（1 项）

### ev.venue.liangzhu.altar
- **id**: ev.venue.liangzhu.altar
- **statement**: 约前3000良渚/龙山祭坛/高台/大墓/玉器/玉琮/璧/钺/神徽/神人兽面/祭司/巫/贵族/酋长/聚落首领/村社/供品/劳力；考古/研究。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004
- **notes**: 不是“王廷/朝廷/教会”；祭司/贵族/酋长/玉器/祭祀/大墓/多中心；不写“神秘东方/神权集权/统一教权”。

## venue.liangzhu.paddy
- **id**: venue.liangzhu.paddy
- **name**: 稻田—水坝—运河—聚落/村社（稻作—水利—贡赋）
- **who_enters**: 村社/农人/水利劳力/女性/儿童/老人（承担/间接）；酋长/贵族/祭司/聚落首领/村社首领；玉工/工匠/玉料/交换（条件性）；其他聚落/多中心（条件性）
- **procedure**: 稻作/稻田/水坝/运河/聚落/村社/水利/工程；贡赋/劳力/稻/米/供品/祭祀/玉料/玉器；酋长/贵族/祭司/聚落首领/村社/农人；良渚衰落/龙山/二里头/夏商（后，条件性）
- **veto_points**: 村社/农人/水利劳力（消极/逃亡/条件性）；酋长/贵族/祭司/聚落首领/村社；环境/洪水/海侵/战争/衰落（条件性）；二里头/夏商（后）
- **scope**: 稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/水利/工程/迁徙

### records_leakage
- **records**: 考古/水坝/运河/稻田/聚落/村社/陶器/石器/古环境/研究
- **leakage**: 无文字/当事人自述；农人/劳力/女性/儿童多无记录；考古/研究立场
- **active_when**: 约前3000（良渚/龙山）
- **evidence**（1 项）

### ev.venue.liangzhu.paddy
- **id**: ev.venue.liangzhu.paddy
- **statement**: 约前3000良渚/龙山稻作/稻田/水坝/运河/聚落/村社/农人/水利/工程/贡赋/劳力；考古/研究。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Liu 2004
- **notes**: 不是“现代农场/村社自治”；稻作/水利/村社/贡赋/劳力/酋长/贵族/祭司/多中心；不写“原始平等/水利决定”。

## venue.liangzhu.workshop
- **id**: venue.liangzhu.workshop
- **name**: 玉器/制陶/石器作坊—玉料/交换/外缘
- **who_enters**: 玉工/工匠/玉料/制玉/制陶/石器；酋长/贵族/祭司/玉器/玉琮/璧/钺/神徽/订单；玉料/交换/其他聚落/多中心（条件性）；村社/农人/劳力（承担/条件性）
- **procedure**: 玉料/透闪石/玉矿/玉工/制玉/琢玉/玉器/玉琮/璧/钺/神徽；制陶/石器/作坊/交换/贡赋/玉料网络；酋长/贵族/祭司/玉工/工匠/村社；二里头/夏商（后，条件性）
- **veto_points**: 玉工/工匠/玉料/作坊（消极/迁徙/条件性）；酋长/贵族/祭司/订单/贡赋（条件性）；玉料/断供/交换/战争（条件性）；二里头/夏商（后）
- **scope**: 玉料/玉工/制玉/玉器/玉琮/璧/钺/神徽/制陶/石器/作坊/交换/贡赋

### records_leakage
- **records**: 考古/玉器/玉料/作坊/玉工/陶器/石器/研究
- **leakage**: 无文字/当事人自述；玉工/工匠/村社/女性/儿童多无记录；考古/研究立场
- **active_when**: 约前3000（良渚/龙山）
- **evidence**（1 项）

### ev.venue.liangzhu.workshop
- **id**: ev.venue.liangzhu.workshop
- **statement**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/玉料/玉工/制玉/制陶/石器/作坊/交换/贡赋；考古/研究。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004
- **notes**: 不是“现代工厂/市场”；玉工/工匠/玉料/作坊/交换/贡赋/酋长/贵族/祭司；不写“神秘东方/等级叙事/被动工具”。
- **traditions**（3 项）

## tradition.liangzhu.jade-ritual
- **id**: tradition.liangzhu.jade-ritual
- **local_name**: 玉器—神徽—祭坛祭祀（玉琮/璧/钺/神人兽面）
- **category**: ritual_law

### provenance
- **period**: 约前3300—前2300（良渚）；龙山（约前3000—前1900）
- **era_band**: B1
- **year_start**: -3000
- **year_end**: -1900
- **region**: OZ-01

### texts
- **oral**: 祭祀/祖先/天地/神徽/神人兽面/仪式/口传（无文字/推断）；祭司/巫/贵族/酋长/玉工/村社
- **written**: 无文字（玉器/神徽/刻符/考古/推断）；考古/祭坛/高台/大墓/玉琮/璧/钺/研究
- **symbols**: 玉琮/璧/钺/神徽/神人兽面/礼器；祭坛/高台/大墓/神庙/供品；祖先/天地/祭祀/祭司/巫；玉料/玉工/制玉/交换/贡赋
- **concepts**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity；玉器/神徽/玉琮/璧/钺/神人兽面/祭坛/祭祀/祖先/天地/祭司/贵族/酋长
- **carriers**: 祭司/巫/贵族/酋长/聚落首领；玉工/工匠/玉器/玉料/制玉/作坊；玉琮/璧/钺/神徽/祭坛/高台/大墓/礼器；村社/农人/劳力/供品（承担/间接）
- **institutions**（2 项）

### 祭坛/高台/大墓/神庙/祭祀/玉器/神徽
- **name**: 祭坛/高台/大墓/神庙/祭祀/玉器/神徽

### 玉器—神徽—祭坛—祭司/贵族/酋长/村社
- **name**: 玉器—神徽—祭坛—祭司/贵族/酋长/村社

### status
- **state**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；后龙山/二里头/夏商（后）；不是“统一教权/神权集权/神秘东方/原始信仰”
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。
- **reinterpretation_evidence**: 约前3300—前2300良渚玉器/祭坛/大墓/神徽；约前3000—前1900龙山城址/黑陶/礼器/战争（条件性）；二里头（约前1750—前1500）/夏商/周/秦汉（后）。；现代考古/研究/展览/“中华文明探源”/“良渚古城”重释；评价/性质争议；不写“夏朝已存在/集权起源定论”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: liangzhu.jade-ritual
- **locale**: 良渚/龙山（无文字；考古/推断）
- **original**: 玉器/神徽/玉琮/璧/钺/祭坛/祖先/天地/祭祀
- **translated**: 祭司/贵族/酋长/玉工/村社/祭祀/大墓/礼器；后世/考古/中华文明/良渚古城

#### period
- **start_year**: -3000
- **end_year**: -1900
- **carriers**: 祭司/巫/贵族/酋长/玉工/村社/后世/考古
- **note**: 良渚/龙山本土玉器/祭祀/祭司/贵族/酋长；后世/考古/“中华文明”多阶段重释；非“神秘东方/统一教权”。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **note**: 玉器/神徽/祭坛/大墓/祭司/贵族/酋长/村社；考古/研究视角；评价争议。
- **linked_currents**: current.liangzhu.jade-cult
- **misreadings**（2 项）

### misreadings
- **note**: 不能把玉器/神徽/祭坛/祭祀/祭司/贵族/酋长写成“原始信仰/神权集权/神秘东方/等级叙事/统一教权”；写具体玉琮/璧/钺/神人兽面/祭坛/高台/大墓/玉料/玉工/祭司/贵族/酋长/村社/交换/争议。

### misreadings
- **note**: 不能把玉器/祭祀/祭司写成“宗教决定/经济决定/无分层/原始平等”；写具体稻作/水利/村社/贡赋/劳力/玉料/玉工/工匠/阶级/分层/争议。

### reachability
- **rarity**: common
- **basis**: 约 -3000 年玉器/神徽/祭坛/玉器祭祀已具；入场即具
- **path**: seat.east-asia-core.liangzhu-longshan -3000 初始传统/思潮
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -3000；-2300

## tradition.liangzhu.rice
- **id**: tradition.liangzhu.rice
- **local_name**: 稻作—水利—村社—聚落（稻作/水坝/运河/节气/祭祀）
- **category**: custom

### provenance
- **period**: 约前5000—前2300（稻作/良渚）；龙山（约前3000—前1900）
- **era_band**: B1
- **year_start**: -3000
- **year_end**: -1900
- **region**: OZ-01

### texts
- **oral**: 稻作/节气/水利/村社/口传/仪式（无文字/推断）；农人/村社/酋长/贵族/玉工/工匠
- **written**: 无文字；考古/稻田/水坝/运河/聚落/研究；《良渚古城综合研究报告》/古环境/DNA/科技分析
- **symbols**: 稻/稻田/水坝/运河/聚落/村社；农人/村社/家庭/劳力/贡赋/供品；稻作/水利/节气/祭祀/祖先/天地；良渚古城/水利/多中心
- **concepts**: term.early.ancestor-rites；term.early.reciprocity；term.early.sacred-order；稻作/水利/村社/聚落/贡赋/劳力/节气/祭祀/多中心
- **carriers**: 村社/农人/水利劳力/女性/儿童/老人；酋长/贵族/祭司/聚落首领/村社首领；玉工/工匠/玉料/交换（条件性）；稻/水坝/运河/稻田/聚落
- **institutions**（2 项）

### 稻作/水利/村社/聚落/贡赋/劳力
- **name**: 稻作/水利/村社/聚落/贡赋/劳力

### 良渚水利—水坝/运河/稻田/聚落（约前3300—前2300）
- **name**: 良渚水利—水坝/运河/稻田/聚落（约前3300—前2300）

### status
- **state**: 约前3000稻作/水利/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/玉料；良渚衰落（约前2300后/争议）；龙山/二里头/夏商（后）；不是“原始/停滞/水利决定/等级叙事”
- **evidence**: 《良渚古城综合研究报告》；Liu 2004; Shelach 2015。
- **reinterpretation_evidence**: 稻作/水利/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力；良渚/龙山/多中心；二里头/夏商（后）。；现代考古/古环境/DNA/科技分析/“稻作文明”重释；评价/衰落原因争议；不写“原始停滞/水利决定/神秘消失”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: liangzhu.rice
- **locale**: 良渚/龙山（无文字；考古/推断）
- **original**: 稻作/稻/水坝/运河/稻田/村社/聚落/节气/祭祀
- **translated**: 稻作/水利/村社/贡赋/劳力/良渚古城/多中心；后世/考古/稻作文明

#### period
- **start_year**: -3000
- **end_year**: -1900
- **carriers**: 村社/农人/水利劳力/酋长/贵族/后世/考古
- **note**: 良渚/龙山本土稻作/水利/村社/聚落；后世/考古/“稻作文明”多阶段重释；非“原始停滞/水利决定”。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **note**: 稻作/水利/村社/聚落/贡赋/劳力；考古/研究视角；衰落/性质争议。
- **linked_currents**: current.liangzhu.rice-order
- **misreadings**（2 项）

### misreadings
- **note**: 不能把稻作/水利/村社/聚落写成“原始/停滞/水利决定/等级叙事/神秘消失/单一农耕”；写具体稻作/水坝/运河/稻田/村社/农人/贡赋/劳力/多中心/衰落/争议。

### misreadings
- **note**: 不能把农人/村社/女性/儿童写成“原始平等/单纯受害者/没有分层”；写具体稻作/贡赋/劳役/工程/大墓/祭祀/玉器/村社/家庭/消极/抵抗/条件性。

### reachability
- **rarity**: common
- **basis**: 约 -3000 年稻作/水利/村社/聚落已具；入场即具
- **path**: seat.east-asia-core.liangzhu-longshan -3000 初始传统/思潮
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -3000；-2300

## tradition.liangzhu.lineage
- **id**: tradition.liangzhu.lineage
- **local_name**: 祖先—世系—墓葬—聚落（族/村社/大墓/身份）
- **category**: kinship_ethics

### provenance
- **period**: 约前3000—前1900（良渚/龙山）
- **era_band**: B1
- **year_start**: -3000
- **year_end**: -1900
- **region**: OZ-01

### texts
- **oral**: 祖先/世系/族/村社/口传/仪式（无文字/推断）；祭司/贵族/酋长/村社/玉工/工匠
- **written**: 无文字；考古/墓葬/大墓/祭坛/玉器/研究；《良渚古城综合研究报告》/《中国考古学·新石器时代卷》
- **symbols**: 祖先/世系/族/村社/聚落/家庭；大墓/祭坛/高台/玉器/玉琮/璧/钺/神徽；祭司/贵族/酋长/聚落首领/村社/农人；身份/分层/性别/年龄/儿童
- **concepts**: term.early.ancestor-rites；term.early.kinship-ethics；term.early.customary-law；祖先/世系/族/村社/大墓/祭坛/身份/分层/多中心
- **carriers**: 祭司/贵族/酋长/聚落首领/大墓/祖先；村社/农人/玉工/工匠/女性/儿童/老人；玉器/玉琮/璧/钺/神徽/祭坛/高台；考古/研究/后世
- **institutions**（2 项）

### 祖先/世系/族/村社/大墓
- **name**: 祖先/世系/族/村社/大墓

### 祭坛/高台/大墓/玉器/祭司/贵族/酋长/分层
- **name**: 祭坛/高台/大墓/玉器/祭司/贵族/酋长/分层

### status
- **state**: 约前3000祖先/世系/族/村社/大墓/祭坛/玉器/祭司/贵族/酋长/身份/分层/多中心；后龙山/二里头/夏商（后）；不是“原始平等/单一氏族/等级叙事”
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。
- **reinterpretation_evidence**: 约前3000良渚/龙山祖先/世系/大墓/祭坛/玉器/祭司/贵族/酋长/村社/农人；二里头/夏商（后）重释。；现代考古/研究/“中华文明探源”/“良渚古城”重释；评价/性质争议；不写“夏朝已存在/集权起源定论”。
- **translation_chain**（1 项）

### translation_chain
- **chain_id**: liangzhu.lineage
- **locale**: 良渚/龙山（无文字；考古/推断）
- **original**: 祖先/世系/族/村社/大墓/祭坛/玉器/身份
- **translated**: 祭司/贵族/酋长/村社/农人/玉工/工匠/大墓/身份；后世/考古/“中华文明”

#### period
- **start_year**: -3000
- **end_year**: -1900
- **carriers**: 祭司/贵族/酋长/村社/后世/考古
- **note**: 良渚/龙山本土祖先/世系/族/村社/大墓；后世/考古/“中华文明”多阶段重释；非“原始平等/单一氏族”。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **note**: 祖先/世系/族/村社/大墓/祭坛/身份/分层；考古/研究视角；争议。
- **linked_currents**: current.liangzhu.rice-order；current.liangzhu.jade-cult
- **misreadings**（2 项）

### misreadings
- **note**: 不能把祖先/世系/族/村社/大墓写成“原始平等/单一氏族/没有分层/私有制/国家”；写具体大墓/祭坛/玉器/祭司/贵族/酋长/村社/农人/玉工/工匠/身份/分层/争议。

### misreadings
- **note**: 不能把女性/儿童/老人/村社/农人写成“没有历史/被动/原始”；写具体稻作/贡赋/劳力/工程/大墓/祭祀/玉器/家庭/消极/抵抗/条件性。

### reachability
- **rarity**: common
- **basis**: 约 -3000 年祖先/世系/族/村社/大墓已具；入场即具
- **path**: seat.east-asia-core.liangzhu-longshan -3000 初始传统/思潮
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -3000；-2300
- **currents**（2 项）

## current.liangzhu.rice-order
- **id**: current.liangzhu.rice-order

### context
- **region**: OZ-01
- **era**: B1
- **year**: -3000
- **band_id**: B1
- **seat**: seat.east-asia-core.liangzhu-longshan
- **society**: 良渚/龙山聚落/村社/农人/酋长/贵族/祭司/玉工
- **conditions**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **carriers**: actor.liangzhu.paddy；actor.liangzhu.elite；actor.liangzhu.jade（条件性）
- **local_name**: 稻作—水利—村社—聚落（贡赋/劳力/工程）
- **gloss**: 今语注：约前3000年长江下游/黄河流域以稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程组织；良渚古城/水利（约前3300—前2300）；酋长/贵族/祭司/玉工/工匠/村社；多中心；后龙山/二里头/夏商（后）；不是“原始/停滞/水利决定/等级叙事”。

### claims
- **authority**: 酋长/贵族/祭司/聚落首领/村社/长辈/祭司；玉器/玉琮/璧/钺/神徽/祭坛/祖先/天地；不是“王/朝廷/国家/集权”。
- **obligation**: 稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程/玉料/祭祀/大墓/供品；村社/农人/玉工/工匠/劳力承担；酋长/贵族/祭司/村社；消极/逃亡/条件性。
- **wealth_labor**: 稻/米/陶器/石器/玉器/玉料/交换/贡赋/劳力/工程；村社/农人/玉工/工匠/酋长/贵族/祭司；不是“私有制/市场/资本主义”。
- **family_gender**: 村社/家庭/女性/儿童/老人/村社/大墓/祭坛；女性/儿童承担/被排斥（条件性）；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 祖先/天地/神徽/神人兽面/玉器/玉琮/璧/钺/祭坛/高台/大墓/祭司/巫；不是“统一教权/神权集权/原始信仰”。
- **membership**: 村社/农人/玉工/工匠/祭司/贵族/酋长/聚落首领/多中心/良渚/龙山；不是“现代公民/民族/阶级”。

### derived_from
- **tradition_refs**: tradition.liangzhu.rice；tradition.liangzhu.lineage
- **concept_refs**: term.early.ancestor-rites；term.early.reciprocity；term.early.sacred-order
- **text_refs**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004
- **triggering_facts**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **linked_traditions**: tradition.liangzhu.rice；tradition.liangzhu.lineage
- **carriers**: actor.liangzhu.paddy；actor.liangzhu.elite；actor.liangzhu.jade（条件性）；村社/农人/水利劳力/酋长/贵族/祭司/玉工
- **organizations**（2 项）

### 村社/聚落/稻田/水坝/运河/村社首领
- **name**: 村社/聚落/稻田/水坝/运河/村社首领

### 酋长/贵族/祭司/聚落首领/玉工/工匠
- **name**: 酋长/贵族/祭司/聚落首领/玉工/工匠
- **institutions**（2 项）

### 稻作/水利/村社/聚落/贡赋/劳力/工程
- **name**: 稻作/水利/村社/聚落/贡赋/劳力/工程

### 良渚水利—水坝/运河/稻田/聚落
- **name**: 良渚水利—水坝/运河/稻田/聚落
- **channels**（4 项）

### 稻作/稻田/水坝/运河/聚落/村社
- **name**: 稻作/稻田/水坝/运河/聚落/村社

### 贡赋/劳力/工程/稻/米/供品
- **name**: 贡赋/劳力/工程/稻/米/供品

### 玉料/玉器/陶器/石器/交换/网络
- **name**: 玉料/玉器/陶器/石器/交换/网络

### 村社/家庭/仪式/祖先/天地
- **name**: 村社/家庭/仪式/祖先/天地
- **patrons**: actor.liangzhu.elite（酋长/贵族/祭司，条件性）；actor.liangzhu.network（多中心/联盟，条件性）；村社/长辈/家庭（有限）
- **actions**（3 项）

### 稻作/稻田/水利/水坝/运河/工程
- **name**: 稻作/稻田/水利/水坝/运河/工程

### 贡赋/劳力/村社/聚落/农人
- **name**: 贡赋/劳力/村社/聚落/农人

### 玉料/玉器/交换/多中心
- **name**: 玉料/玉器/交换/多中心
- **texts_slogans**: 稻作/水利/村社/聚落；贡赋/劳力/工程；祖先/天地/玉器/祭坛；多中心（良渚/龙山）

### stance_to
- **relation**: 村社/农人/玉工/工匠/劳力—酋长/贵族/祭司/村社；稻作/水利/贡赋/劳力/玉料
- **goal**: 支持“稻作—水利—村社—聚落—贡赋/劳力”目标
- **policy**: 支持 policy.liangzhu.hydraulic / policy.liangzhu.rice；条件性支持 policy.liangzhu.jade
- **allies**（3 项）

### actor.liangzhu.elite（酋长/贵族，条件性）
- **name**: actor.liangzhu.elite（酋长/贵族，条件性）

### actor.liangzhu.network（多中心/联盟，条件性）
- **name**: actor.liangzhu.network（多中心/联盟，条件性）

### 村社/农人/玉工/工匠（条件性）
- **name**: 村社/农人/玉工/工匠（条件性）
- **opponents**（3 项）

### 环境/洪水/海侵/战争/衰落（条件性）
- **name**: 环境/洪水/海侵/战争/衰落（条件性）

### 村社/农人/消极/逃亡（条件性）
- **name**: 村社/农人/消极/逃亡（条件性）

### 其他聚落/竞争/二里头（后）
- **name**: 其他聚落/竞争/二里头（后）
- **repression**（1 项）

### repression
- **note**: 酋长/贵族/祭司/村社/贡赋/劳力/工程/玉料/祭祀/大墓；村社/农人/玉工/工匠/劳力/女性/儿童承担；逃避/抵抗（条件性）；良渚衰落（后/争议）；评价争议；不是“原始/停滞/水利决定/等级叙事”。
- **co_optation**（1 项）

### co_optation
- **note**: 酋长/贵族/祭司以稻作/水利/村社/贡赋/劳力/工程/玉器/神徽/祭坛/大墓/供品吸纳村社/农人/玉工/工匠/劳力；以祖先/天地/神徽/玉器/宗族/村社正当化；村社/农人/玉工/工匠/女性/儿童多面承担/被排斥/条件性；不是“原始平等/宗教决定”。
- **factions**（4 项）

### 酋长/贵族/祭司/聚落首领
- **name**: 酋长/贵族/祭司/聚落首领

### 村社/农人/水利劳力/家庭
- **name**: 村社/农人/水利劳力/家庭

### 玉工/工匠/玉料/交换
- **name**: 玉工/工匠/玉料/交换

### 良渚/龙山/多中心/其他聚落
- **name**: 良渚/龙山/多中心/其他聚落
- **recent_evidence**: 约前3000良渚/龙山稻作/水利/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程；《良渚古城综合研究报告》/《中国考古学·新石器时代卷》。；Liu 2004; Shelach 2015；衰落/性质/争议。
- **appears_if**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **cannot_if**: fact.liangzhu.rice.absent

### status
- **state**: 有组织/稻作—水利—村社—聚落：稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程；约前3000即具；良渚衰落/龙山/二里头（后）；非原始/停滞/水利决定
- **evidence**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu/Shelach。
- **sources**（2 项）

### 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》
- **label**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》
- **type**: primary
- **note**: 稻作/水利/村社/聚落/贡赋/劳力/工程；考古/研究视角。

### Li Liu, The Chinese Neolithic (2004); Gideon Shelach-Lavi, The Archaeology of Early China (2015)
- **label**: Li Liu, The Chinese Neolithic (2004); Gideon Shelach-Lavi, The Archaeology of Early China (2015)
- **type**: secondary
- **note**: 稻作/聚落/社会/聚落联盟/早期国家/争议。

### reachability
- **rarity**: common
- **basis**: 约 -3000 年入场即具条件（rice/hydraulic/village）
- **path**: seat.east-asia-core.liangzhu-longshan -3000 初始思潮
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -3000；-2300

## current.liangzhu.jade-cult
- **id**: current.liangzhu.jade-cult

### context
- **region**: OZ-01
- **era**: B1
- **year**: -3000
- **band_id**: B1
- **seat**: seat.east-asia-core.liangzhu-longshan
- **society**: 良渚/龙山祭司/巫/贵族/酋长/玉工/村社
- **conditions**: fact.liangzhu.jade；fact.liangzhu.ritual
- **carriers**: actor.liangzhu.ceremony；actor.liangzhu.elite；actor.liangzhu.jade；actor.liangzhu.paddy（承担/条件性）
- **local_name**: 玉器—神徽—祭坛祭祀（玉琮/璧/钺/神人兽面）
- **gloss**: 今语注：约前3000年良渚/龙山祭司/巫/贵族/酋长/玉工/工匠以玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀组织；玉料/玉工/制玉/交换/贡赋/供品/劳力/村社；后龙山/二里头/夏商（后）；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。

### claims
- **authority**: 祭司/巫/祖先/天地/神徽/神人兽面/玉器/玉琮/璧/钺；贵族/酋长/聚落首领/玉工；不是“统一王权/教会/现代教团”。
- **obligation**: 祭祀/祖先/天地/神徽/玉器/玉琮/璧/钺/祭坛/高台/大墓/供品/劳力/村社/农人/玉工/工匠/女性/儿童；酋长/贵族/祭司/聚落首领；不是“现代宗教义务/公民义务”。
- **wealth_labor**: 玉料/透闪石/玉矿/玉工/制玉/玉器/玉琮/璧/钺/神徽/礼器/交换/贡赋/供品/劳力/稻；玉工/工匠/村社/农人；不是“资本主义/寺院经济”。
- **family_gender**: 村社/家庭/女性/儿童/老人/祭司/巫/贵族/酋长/玉工；女性/儿童承担/被排斥（条件性）；不是“现代性别平等/核心家庭”。
- **sacred_ritual**: 祖先/天地/神徽/神人兽面/玉器/玉琮/璧/钺/祭坛/高台/大墓/神庙/祭祀/祭司/巫；不是“统一教权/原始信仰/神权集权/神秘东方”。
- **membership**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/农人/女性/儿童/老人；良渚/龙山/多中心；不是“现代公民/民族/阶级”。

### derived_from
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.lineage；tradition.liangzhu.rice
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity
- **text_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004
- **triggering_facts**: fact.liangzhu.jade；fact.liangzhu.ritual
- **linked_traditions**: tradition.liangzhu.jade-ritual；tradition.liangzhu.lineage；tradition.liangzhu.rice
- **carriers**: actor.liangzhu.ceremony；actor.liangzhu.elite；actor.liangzhu.jade；actor.liangzhu.paddy（承担/条件性）；祭司/巫/贵族/酋长/玉工/工匠/村社
- **organizations**（2 项）

### 祭司/巫/贵族/酋长/聚落首领/祭坛/高台/大墓
- **name**: 祭司/巫/贵族/酋长/聚落首领/祭坛/高台/大墓

### 玉工/工匠/玉料/制玉/玉器/交换/贡赋
- **name**: 玉工/工匠/玉料/制玉/玉器/交换/贡赋
- **institutions**（2 项）

### 玉器—神徽—祭坛—大墓—祭祀—祭司/巫/贵族/酋长
- **name**: 玉器—神徽—祭坛—大墓—祭祀—祭司/巫/贵族/酋长

### 玉料/玉工/制玉/玉器/交换/贡赋
- **name**: 玉料/玉工/制玉/玉器/交换/贡赋
- **channels**（4 项）

### 祭司/巫/祖先/天地/神徽/神人兽面/玉器
- **name**: 祭司/巫/祖先/天地/神徽/神人兽面/玉器

### 玉琮/璧/钺/祭坛/高台/大墓/供品
- **name**: 玉琮/璧/钺/祭坛/高台/大墓/供品

### 玉料/玉工/制玉/作坊/交换/贡赋
- **name**: 玉料/玉工/制玉/作坊/交换/贡赋

### 村社/农人/玉工/工匠/劳力/供品
- **name**: 村社/农人/玉工/工匠/劳力/供品
- **patrons**: actor.liangzhu.elite（酋长/贵族/祭司，条件性）；actor.liangzhu.jade（玉工/玉料/制玉，条件性）；actor.liangzhu.ceremony（祭司/巫，条件性）
- **actions**（3 项）

### 祭祀/祖先/天地/神徽/玉器/玉琮/璧/钺/祭坛/大墓
- **name**: 祭祀/祖先/天地/神徽/玉器/玉琮/璧/钺/祭坛/大墓

### 玉料/玉工/制玉/玉器/贡赋/交换
- **name**: 玉料/玉工/制玉/玉器/贡赋/交换

### 祭司/巫/贵族/酋长/聚落首领/村社/供品/劳力
- **name**: 祭司/巫/贵族/酋长/聚落首领/村社/供品/劳力
- **texts_slogans**: 玉器/神徽/玉琮/璧/钺/神人兽面；祖先/天地/祭坛/大墓/祭祀；祭司/巫/贵族/酋长/玉工；多中心（良渚/龙山）

### stance_to
- **relation**: 祭司/巫/贵族/酋长—玉器/玉料/玉工—村社/农人/供品/劳力；玉器/祭祀/大墓/祭坛
- **goal**: 支持“玉器—神徽—祭坛—祭司/贵族/酋长”目标
- **policy**: 支持 policy.liangzhu.jade；条件性支持 policy.liangzhu.hydraulic
- **allies**（3 项）

### actor.liangzhu.elite（酋长/贵族，条件性）
- **name**: actor.liangzhu.elite（酋长/贵族，条件性）

### actor.liangzhu.jade（玉工/玉料，条件性）
- **name**: actor.liangzhu.jade（玉工/玉料，条件性）

### actor.liangzhu.ceremony（祭司/巫，条件性）
- **name**: actor.liangzhu.ceremony（祭司/巫，条件性）
- **opponents**（3 项）

### actor.liangzhu.paddy（村社/农人/劳力/供品/条件性）
- **name**: actor.liangzhu.paddy（村社/农人/劳力/供品/条件性）

### 其他聚落/多中心/竞争/战争（条件性）
- **name**: 其他聚落/多中心/竞争/战争（条件性）

### 二里头/夏商/后（条件性）
- **name**: 二里头/夏商/后（条件性）
- **repression**（1 项）

### repression
- **note**: 祭司/巫/贵族/酋长/聚落首领/玉器/祭坛/大墓/祭祀/供品/劳力/村社/农人/玉工/工匠/女性/儿童承担；不是“统一教权/神权集权/神秘东方/原始信仰”；评价争议。
- **co_optation**（1 项）

### co_optation
- **note**: 祭司/巫/贵族/酋长/聚落首领以玉器/神徽/玉琮/璧/钺/祭坛/高台/大墓/祖先/天地/祭祀/供品/玉器吸纳玉工/工匠/村社/农人/劳力；以祖先/天地/神徽/玉器/仪式正当化；村社/农人/玉工/工匠/女性/儿童多面承担/被排斥/条件性；不是“神权铁板/宗教决定”。
- **factions**（5 项）

### 祭司/巫/祭坛/祭祀
- **name**: 祭司/巫/祭坛/祭祀

### 贵族/酋长/聚落首领/大墓/玉器
- **name**: 贵族/酋长/聚落首领/大墓/玉器

### 玉工/工匠/玉料/制玉/交换
- **name**: 玉工/工匠/玉料/制玉/交换

### 村社/农人/劳力/供品（承担）
- **name**: 村社/农人/劳力/供品（承担）

### 其他聚落/多中心（条件性）
- **name**: 其他聚落/多中心（条件性）
- **recent_evidence**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；《良渚古城综合研究报告》；Chang 1983; Liu 2004。；Chang 1983; Liu 2004; Shelach 2015；性质/评价争议。
- **appears_if**: fact.liangzhu.jade；fact.liangzhu.ritual
- **cannot_if**: fact.liangzhu.jade.absent

### status
- **state**: 有组织/玉器—神徽—祭坛：祭司/巫/贵族/酋长/聚落首领/玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/村社/玉工；约前3000即具；后龙山/二里头/夏商（后）；非统一教权/神权集权/神秘东方
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。
- **sources**（2 项）

### 《良渚古城综合研究报告》；K. C. Chang, Art, Myth, and Ritual (1983)
- **label**: 《良渚古城综合研究报告》；K. C. Chang, Art, Myth, and Ritual (1983)
- **type**: primary
- **note**: 玉器/神徽/玉琮/璧/钺/祭坛/大墓/祭司/贵族/酋长/村社；考古/研究视角。

### Li Liu, The Chinese Neolithic (2004); Gideon Shelach-Lavi, The Archaeology of Early China (2015)
- **label**: Li Liu, The Chinese Neolithic (2004); Gideon Shelach-Lavi, The Archaeology of Early China (2015)
- **type**: secondary
- **note**: 玉器/祭祀/社会/分层/聚落联盟/早期国家/争议。

### reachability
- **rarity**: common
- **basis**: 约 -3000 年入场即具条件（jade/ritual）
- **path**: seat.east-asia-core.liangzhu-longshan -3000 初始思潮
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -3000；-2300
- **currentCandidates**（2 项）

## current.liangzhu.longshan-war
- **id**: current.liangzhu.longshan-war

### context
- **region**: OZ-01
- **era**: B1
- **year**: -2500
- **band_id**: B1
- **seat**: seat.east-asia-core.liangzhu-longshan
- **society**: 龙山城址/聚落/战争/礼器/酋长/贵族/武器/防御
- **conditions**: fact.liangzhu.war
- **carriers**: 龙山城址/聚落/酋长/贵族/战争/礼器（条件性）
- **local_name**: 龙山—城址—黑陶/礼器—战争/防御（约前2500后；条件性候选）
- **gloss**: 今语注：约前2500后龙山/城址/黑陶/礼器/城壕/战争/防御/武器/酋长/贵族/聚落（条件性）；约 -3000入场不生成；良渚衰落/龙山/二里头（后）；不是“战争必然/文明冲突/国家起源定论”。

### claims
- **authority**: 酋长/贵族/祭司/聚落首领/城址/战争/礼器；不是“王/朝廷/国家”。
- **obligation**: 战争/防御/城址/武器/礼器/劳力/村社/农人/玉工/工匠；酋长/贵族/祭司；不是“现代公民义务”。
- **wealth_labor**: 黑陶/礼器/武器/城址/战争/掠夺/稻作/玉器/交换；村社/农人/玉工/工匠/酋长/贵族；不是“资本主义/现代经济”。
- **family_gender**: 村社/家庭/女性/儿童/老人/战争/防御；女性/儿童承担/被排斥（条件性）；不是“现代性别平等”。
- **sacred_ritual**: 礼器/黑陶/玉器/祖先/天地/祭坛/战争/祭祀；不是“统一教权/神权集权”。
- **membership**: 酋长/贵族/聚落首领/村社/农人/玉工/工匠/龙山/多中心；不是“现代公民/民族/阶级”。

### derived_from
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice
- **concept_refs**: term.early.sacred-order；term.early.reciprocity
- **text_refs**: 《中国考古学·新石器时代卷》；Shelach 2015
- **triggering_facts**: fact.liangzhu.war
- **linked_traditions**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice
- **carriers**: 龙山/城址/聚落/酋长/贵族/战争/礼器（条件性）
- **organizations**（1 项）

### 龙山城址/聚落/酋长/贵族/战争/防御（条件性）
- **name**: 龙山城址/聚落/酋长/贵族/战争/防御（条件性）
- **institutions**（1 项）

### 城址/城壕/战争/礼器/黑陶（条件性）
- **name**: 城址/城壕/战争/礼器/黑陶（条件性）
- **channels**（1 项）

### 城址/战争/防御/礼器/黑陶/聚落（条件性）
- **name**: 城址/战争/防御/礼器/黑陶/聚落（条件性）
- **patrons**: 龙山/酋长/贵族/聚落首领（条件性）；礼器/黑陶/玉器（条件性）
- **actions**（1 项）

### 城址/防御/战争/礼器/黑陶/掠夺（条件性）
- **name**: 城址/防御/战争/礼器/黑陶/掠夺（条件性）
- **texts_slogans**: 龙山/城址/黑陶/礼器；战争/防御/礼器/酋长/贵族（条件性）

### stance_to
- **relation**: 龙山/聚落/酋长/贵族—村社/农人/玉工/工匠；战争/礼器/城址
- **goal**: 支持“龙山—城址—战争—礼器”目标（条件性）
- **policy**: 条件性支持 policy.liangzhu.hydraulic / policy.liangzhu.jade
- **allies**（1 项）

### 龙山/城址/酋长/贵族/聚落首领/礼器（条件性）
- **name**: 龙山/城址/酋长/贵族/聚落首领/礼器（条件性）
- **opponents**（2 项）

### 良渚/其他聚落/村社/农人/玉工/工匠（条件性）
- **name**: 良渚/其他聚落/村社/农人/玉工/工匠（条件性）

### 二里头/夏商（后）
- **name**: 二里头/夏商（后）
- **repression**（1 项）

### repression
- **note**: 龙山/城址/战争/防御/礼器/黑陶/掠夺/村社/农人/玉工/工匠/女性/儿童承担；条件性；评价争议；不是“战争必然/文明冲突/国家起源定论”。
- **co_optation**（1 项）

### co_optation
- **note**: 龙山/酋长/贵族以战争/防御/城址/礼器/黑陶/掠夺/玉器/祖先/天地吸纳村社/农人/玉工/工匠/劳力；村社/农人/玉工/工匠多面承担/被排斥/条件性。
- **factions**（3 项）

### 龙山/城址/酋长/贵族/聚落首领（条件性）
- **name**: 龙山/城址/酋长/贵族/聚落首领（条件性）

### 战争/防御/礼器/黑陶（条件性）
- **name**: 战争/防御/礼器/黑陶（条件性）

### 村社/农人/玉工/工匠（承担/条件性）
- **name**: 村社/农人/玉工/工匠（承担/条件性）
- **recent_evidence**: 约前2500后龙山/城址/黑陶/礼器/战争/防御（条件性）；《中国考古学·新石器时代卷》；Shelach 2015。
- **appears_if**: fact.liangzhu.war

### status
- **state**: 候选（约 -3000入场不生成）：约前2500后龙山/城址/黑陶/礼器/战争/防御（条件性）；评价争议
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015。
- **sources**（1 项）

### 《中国考古学·新石器时代卷》；Shelach 2015
- **label**: 《中国考古学·新石器时代卷》；Shelach 2015
- **type**: secondary
- **note**: 龙山/城址/黑陶/礼器/战争/防御；评价争议。

### reachability
- **rarity**: rare
- **basis**: 条件 fact.liangzhu.war=false at -3000；约前2500后方具
- **path**: 龙山城址/黑陶/礼器/战争/防御（条件性）
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -2500；-1900
- **notes**: 候选思潮（currentCandidates）；-3000入场不生成；不写“战争必然/文明冲突/国家起源定论”。

## current.liangzhu.erlitou
- **id**: current.liangzhu.erlitou

### context
- **region**: OZ-01
- **era**: B2
- **year**: -1750
- **band_id**: B2
- **seat**: seat.east-asia-core.liangzhu-longshan
- **society**: 二里头—宫城/青铜/礼制/早期国家—聚落/贵族/工匠
- **conditions**: fact.liangzhu.state
- **carriers**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）
- **local_name**: 二里头—宫城/青铜/礼制—早期国家（约前1750—前1500后；条件性候选）
- **gloss**: 今语注：约前1750—前1500二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后/条件性）；约 -3000入场不生成；不是“夏朝已存在/最早的中国/集权起源定论/等级叙事”；评价争议。

### claims
- **authority**: 二里头/宫城/贵族/礼制/青铜/早期国家/祭司；不是“王/朝廷/集权/夏朝定论”。
- **obligation**: 宫城/青铜/礼制/聚落/贵族/工匠/劳力/贡赋/祭祀；村社/农人/工匠/劳力；不是“现代公民义务”。
- **wealth_labor**: 青铜/宫城/礼制/玉器/陶器/稻作/交换/贡赋/劳力；二里头/贵族/工匠/村社；不是“资本主义/现代经济”。
- **family_gender**: 村社/家庭/女性/儿童/老人/二里头/贵族/工匠；女性/儿童承担/被排斥（条件性）；不是“现代性别平等”。
- **sacred_ritual**: 宫城/祭祀/祖先/天地/青铜/礼制/玉器；二里头/贵族/祭司；不是“统一教权/神权集权”。
- **membership**: 二里头/宫城/贵族/工匠/村社/农人/女性/儿童；不是“现代公民/民族/阶级/夏朝”。

### derived_from
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity
- **text_refs**: 《中国考古学·新石器时代卷》；许宏《最早的中国》（2009）；Shelach 2015
- **triggering_facts**: fact.liangzhu.state
- **linked_traditions**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice
- **carriers**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）
- **organizations**（1 项）

### 二里头/宫城/贵族/礼制/青铜/早期国家（后/条件性）
- **name**: 二里头/宫城/贵族/礼制/青铜/早期国家（后/条件性）
- **institutions**（1 项）

### 宫城/青铜/礼制/早期国家（后）
- **name**: 宫城/青铜/礼制/早期国家（后）
- **channels**（1 项）

### 宫城/青铜/礼制/聚落/祭祀/交换（后）
- **name**: 宫城/青铜/礼制/聚落/祭祀/交换（后）
- **patrons**: 二里头/宫城/贵族/礼制（后/条件性）；工匠/玉工/青铜/交换（条件性）
- **actions**（1 项）

### 宫城/青铜/礼制/早期国家/祭祀/聚落/交换（后）
- **name**: 宫城/青铜/礼制/早期国家/祭祀/聚落/交换（后）
- **texts_slogans**: 二里头/宫城/青铜/礼制/早期国家（后）；“最早的中国”争议（后）

### stance_to
- **relation**: 二里头/宫城/贵族—工匠/村社/农人；青铜/礼制/宫城/祭祀（后）
- **goal**: 支持“二里头—宫城—青铜—礼制—早期国家”目标（后/条件性）
- **policy**: 条件性支持 policy.liangzhu.erlitou（后）
- **allies**（1 项）

### 二里头/宫城/贵族/礼制/工匠（后/条件性）
- **name**: 二里头/宫城/贵族/礼制/工匠（后/条件性）
- **opponents**（2 项）

### 村社/农人/工匠/劳力/负担（条件性）
- **name**: 村社/农人/工匠/劳力/负担（条件性）

### 龙山/良渚/多中心（后）
- **name**: 龙山/良渚/多中心（后）
- **repression**（1 项）

### repression
- **note**: 二里头/宫城/青铜/礼制/早期国家/贵族/工匠/村社/农人/劳力/女性/儿童承担；后/条件性；评价争议；不是“夏朝已存在/集权起源定论/等级叙事”。
- **co_optation**（1 项）

### co_optation
- **note**: 二里头/宫城/贵族/礼制以宫城/青铜/礼制/祭祀/交换/贡赋吸纳工匠/村社/农人/劳力；工匠/村社/农人/劳力/女性/儿童多面承担/被排斥/条件性。
- **factions**（3 项）

### 二里头/宫城/贵族/礼制（后/条件性）
- **name**: 二里头/宫城/贵族/礼制（后/条件性）

### 青铜/工匠/玉工/交换（条件性）
- **name**: 青铜/工匠/玉工/交换（条件性）

### 村社/农人/劳力（承担/条件性）
- **name**: 村社/农人/劳力（承担/条件性）
- **recent_evidence**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家（后/条件性）；《中国考古学·新石器时代卷》；许宏《最早的中国》；Shelach 2015。
- **appears_if**: fact.liangzhu.state

### status
- **state**: 候选（约 -3000入场不生成）：约前1750—前1500二里头/宫城/青铜/礼制/早期国家（后/条件性）；评价争议
- **evidence**: 《中国考古学·新石器时代卷》；许宏 2009；Shelach 2015。
- **sources**（1 项）

### 《中国考古学·新石器时代卷》；许宏《最早的中国》（2009）；Shelach 2015
- **label**: 《中国考古学·新石器时代卷》；许宏《最早的中国》（2009）；Shelach 2015
- **type**: secondary
- **note**: 二里头/宫城/青铜/礼制/早期国家/夏朝争议；评价争议。

### reachability
- **rarity**: rare
- **basis**: 条件 fact.liangzhu.state=false at -3000；约前1750后方具
- **path**: 二里头—宫城—青铜—礼制—早期国家（后）
- **seat_refs**: seat.east-asia-core.liangzhu-longshan
- **year_window**: -1750；-1500
- **notes**: 候选思潮（currentCandidates）；-3000入场不生成；不写“夏朝已存在/集权起源定论/等级叙事”。
- **programs**（3 项）

## programs
- **program_id**: program.liangzhu.rice
- **emic_name**: 稻作—水利—村社—聚落（贡赋/劳力/工程）
- **gloss**: 今语注：约前3000年长江下游/黄河流域以稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程组织；良渚古城/水利（约前3300—前2300）；酋长/贵族/祭司/玉工/工匠/村社；多中心；后龙山/二里头/夏商（后）；不是“原始/停滞/水利决定/等级叙事”。
- **source_current_refs**: current.liangzhu.rice-order
- **tradition_refs**: tradition.liangzhu.rice；tradition.liangzhu.lineage
- **concept_refs**: term.early.ancestor-rites；term.early.reciprocity；term.early.sacred-order
- **diagnosis**: 约前3000稻作/水利/村社/聚落/良渚古城/水坝/运河/稻田/玉器/祭祀/多中心；酋长/贵族/祭司/村社/农人/玉工/工匠；二里头/夏商（后）；评价/衰落争议；不是“原始/停滞/水利决定/等级叙事”。
- **claims**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程；酋长/贵族/祭司/聚落首领/玉器/祭祀/大墓/玉料；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商/周/秦汉（后，条件性）
- **goals**（3 项）

### goals
- **claim**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程
- **priority**: 首要
- **note**: 约前3000即具；良渚/龙山/多中心。

### goals
- **claim**: 酋长/贵族/祭司/聚落首领/玉器/祭祀/大墓/玉料
- **priority**: 首要
- **note**: 约前3000即具；玉器/神徽/祭坛/大墓；多中心。

### goals
- **claim**: 二里头/夏商/周/秦汉（后）
- **priority**: 中
- **note**: 后/条件性/争议；不写“夏朝已存在/集权起源定论”。
- **means**（3 项）

### means
- **means**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程
- **conditions**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **note**: 约前3000即具；村社/农人/劳力承担。

### means
- **means**: 玉器/玉琮/璧/钺/神徽/祭坛/大墓/祭祀/祭司/贵族/酋长
- **conditions**: fact.liangzhu.jade；fact.liangzhu.ritual
- **note**: 约前3000即具；玉器/祭祀/祭司/贵族/酋长。

### means
- **means**: 多中心/良渚/龙山/其他聚落/联盟/交换/竞争
- **conditions**: fact.liangzhu.rice；fact.liangzhu.jade
- **note**: 约前3000即具；多中心/联盟/交换/竞争。

### timetable
- **order**: 约前3300—前2300良渚古城/水利/玉器/祭坛/大墓；约前3000—前1900龙山/城址/黑陶/礼器/战争（条件性）；约前1750—前1500二里头/夏商（后）
- **horizons**（3 项）

#### horizons
- **year**: -3000
- **note**: 良渚/龙山多中心

#### horizons
- **year**: -2300
- **note**: 良渚衰落（后/争议）

#### horizons
- **year**: -1750
- **note**: 二里头（后）
- **note**: 非自动/非“原始/停滞/水利决定/国家必然”；环境/洪水/战争/内部/二里头/夏商（后）改变。
- **supporters**（4 项）

### actor.liangzhu.elite
- **name**: actor.liangzhu.elite

### actor.liangzhu.paddy
- **name**: actor.liangzhu.paddy

### actor.liangzhu.network（条件性）
- **name**: actor.liangzhu.network（条件性）

### 村社/农人/水利劳力/玉工/工匠
- **name**: 村社/农人/水利劳力/玉工/工匠
- **bearers**: actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童）；actor.liangzhu.jade（玉工/工匠/玉料）；actor.liangzhu.network（多中心/联盟/条件性）
- **organizations**（2 项）

### 村社/聚落/稻田/水坝/运河/村社首领
- **name**: 村社/聚落/稻田/水坝/运河/村社首领

### 良渚/龙山/多中心/酋长/贵族/祭司
- **name**: 良渚/龙山/多中心/酋长/贵族/祭司
- **patrons**: actor.liangzhu.elite（条件性）；actor.liangzhu.network（条件性）；村社/长辈/家庭（有限）
- **beneficiaries**: 酋长/贵族/祭司/聚落首领/村社/玉工/工匠（条件性）
- **burden_bearers**: actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童/贡赋/劳力/工程）；actor.liangzhu.jade（玉工/工匠/玉料/条件性）
- **opponents**: 环境/洪水/海侵/战争/衰落（条件性）；村社/农人/消极/逃亡（条件性）；其他聚落/竞争/二里头（后）
- **rivals**: 环境/洪水/战争/衰落（条件性）；其他聚落/多中心/竞争（条件性）；二里头/夏商（后）

### relations_to_RGP
- **R**: relation.liangzhu.rice；relation.liangzhu.jade；relation.liangzhu.ritual
- **G**: goal.liangzhu.order
- **P**: policy.liangzhu.hydraulic；policy.liangzhu.rice；policy.liangzhu.jade；policy.liangzhu.erlitou

### conditions
- **appears_if**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **note**: 约前3000条件满足（rice/hydraulic/village）；后良渚衰落/二里头（后）。
- **evidence_refs**: ev.program.liangzhu.rice
- **status**: organized

### provenance
- **period**: 约前3000—前2300
- **era_band**: B1
- **year_start**: -3000
- **year_end**: -2300
- **region**: OZ-01
- **notes**: 约前3000即具；不写“原始/停滞/水利决定/国家必然/等级叙事”；写稻作/水利/村社/玉器/祭祀/多中心/争议。

## programs
- **program_id**: program.liangzhu.jade
- **emic_name**: 玉器—神徽—祭坛—祭司/贵族/酋长
- **gloss**: 今语注：约前3000年良渚/龙山祭司/巫/贵族/酋长/玉工/工匠以玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀组织；玉料/玉工/制玉/交换/贡赋/供品/劳力/村社；后龙山/二里头/夏商（后）；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。
- **source_current_refs**: current.liangzhu.jade-cult
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.lineage
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity
- **diagnosis**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社/供品/劳力；玉料/玉工/制玉/交换/贡赋；二里头/夏商（后）；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰”。
- **claims**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祖先/天地；祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/供品/劳力；玉料/透闪石/玉矿/玉工/制玉/玉器/交换/贡赋；二里头/夏商/周/秦汉（后，条件性）
- **goals**（3 项）

### goals
- **claim**: 玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀/祖先/天地
- **priority**: 首要
- **note**: 约前3000即具；良渚/龙山/多中心。

### goals
- **claim**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/供品/劳力
- **priority**: 首要
- **note**: 约前3000即具；玉器/祭祀/大墓/供品。

### goals
- **claim**: 二里头/夏商/周/秦汉（后）
- **priority**: 中
- **note**: 后/条件性/争议。
- **means**（3 项）

### means
- **means**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祖先/天地
- **conditions**: fact.liangzhu.jade；fact.liangzhu.ritual
- **note**: 约前3000即具；玉器/祭祀/祭司/贵族/酋长。

### means
- **means**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/供品/劳力
- **conditions**: fact.liangzhu.ritual；fact.liangzhu.rice
- **note**: 约前3000即具；村社/农人/玉工/工匠/劳力承担。

### means
- **means**: 玉料/透闪石/玉矿/玉工/制玉/玉器/交换/贡赋
- **conditions**: fact.liangzhu.jade
- **note**: 约前3000即具；玉料/玉工/工匠/交换/贡赋。

### timetable
- **order**: 约前3300—前2300良渚玉器/祭坛/大墓/神徽/玉琮/璧/钺；约前3000—前1900龙山/城址/黑陶/礼器/战争（条件性）；约前1750—前1500二里头/夏商（后）
- **horizons**（3 项）

#### horizons
- **year**: -3000
- **note**: 良渚/龙山玉器祭祀

#### horizons
- **year**: -2300
- **note**: 良渚衰落（后/争议）

#### horizons
- **year**: -1750
- **note**: 二里头（后）
- **note**: 非自动/非“统一教权/神权集权/神秘东方/国家必然”；龙山/二里头/夏商（后）改变。
- **supporters**（4 项）

### actor.liangzhu.ceremony
- **name**: actor.liangzhu.ceremony

### actor.liangzhu.elite
- **name**: actor.liangzhu.elite

### actor.liangzhu.jade
- **name**: actor.liangzhu.jade

### 祭司/巫/贵族/酋长/聚落首领/玉工/工匠
- **name**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠
- **bearers**: actor.liangzhu.paddy（村社/农人/劳力/供品/女性/儿童）；actor.liangzhu.jade（玉工/工匠/玉料）；actor.liangzhu.ceremony（祭司/巫/条件性）
- **organizations**（2 项）

### 祭司/巫/贵族/酋长/聚落首领/祭坛/高台/大墓
- **name**: 祭司/巫/贵族/酋长/聚落首领/祭坛/高台/大墓

### 玉工/工匠/玉料/制玉/玉器/交换/贡赋
- **name**: 玉工/工匠/玉料/制玉/玉器/交换/贡赋
- **patrons**: actor.liangzhu.elite（条件性）；actor.liangzhu.ceremony（条件性）；actor.liangzhu.jade（条件性）
- **beneficiaries**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠（条件性）
- **burden_bearers**: actor.liangzhu.paddy（村社/农人/劳力/供品/女性/儿童）；actor.liangzhu.jade（玉工/工匠/玉料/条件性）
- **opponents**: 村社/农人/消极/逃亡（条件性）；其他聚落/多中心/竞争/战争（条件性）；二里头/夏商（后）
- **rivals**: 其他聚落/多中心/竞争（条件性）；二里头/夏商（后）；村社/农人/消极/条件性

### relations_to_RGP
- **R**: relation.liangzhu.jade；relation.liangzhu.ritual；relation.liangzhu.rice
- **G**: goal.liangzhu.order
- **P**: policy.liangzhu.jade；policy.liangzhu.hydraulic；policy.liangzhu.erlitou

### conditions
- **appears_if**: fact.liangzhu.jade；fact.liangzhu.ritual
- **note**: 约前3000条件满足（jade/ritual）；后龙山/二里头（后）。
- **evidence_refs**: ev.program.liangzhu.jade
- **status**: organized

### provenance
- **period**: 约前3000—前2300
- **era_band**: B1
- **year_start**: -3000
- **year_end**: -2300
- **region**: OZ-01
- **notes**: 约前3000即具；不写“统一教权/神权集权/神秘东方/原始信仰/等级叙事”；写玉器/神徽/祭坛/祭司/贵族/酋长/玉工/村社/供品/劳力/争议。

## programs
- **program_id**: program.liangzhu.state
- **emic_name**: 二里头—宫城/青铜/礼制—早期国家（约前1750后；条件性纲领）
- **gloss**: 今语注：约前1750—前1500二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后/条件性）；约 -3000入场不生成；不是“夏朝已存在/最早的中国/集权起源定论/等级叙事”；评价争议。
- **source_current_refs**: current.liangzhu.rice-order
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.reciprocity
- **diagnosis**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠；龙山/良渚/多中心/后；约 -3000不生成；评价/夏朝/集权起源争议；不是“夏朝已存在/等级叙事/集权起源定论”。
- **claims**: 二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠；青铜/宫城/礼制/玉器/陶器/稻作/交换/贡赋/劳力；龙山/良渚/多中心/后；夏商（后）；“最早的中国”/夏朝/集权起源争议（后）
- **goals**（3 项）

### goals
- **claim**: 二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后）
- **priority**: 首要
- **note**: 约前1750—前1500（后/条件性）。

### goals
- **claim**: 青铜/宫城/礼制/玉器/陶器/稻作/交换/贡赋/劳力（后）
- **priority**: 首要
- **note**: 后；青铜/宫城/礼制/聚落/工匠/村社。

### goals
- **claim**: 夏商/周/秦汉（后）
- **priority**: 中
- **note**: 后；争议。
- **means**（2 项）

### means
- **means**: 二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后）
- **conditions**: fact.liangzhu.state
- **note**: 后/条件性；约 -3000不生成。

### means
- **means**: 青铜/宫城/礼制/玉器/陶器/交换/贡赋/劳力（后）
- **conditions**: fact.liangzhu.state
- **note**: 后/条件性；工匠/村社/农人承担。

### timetable
- **order**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家（后）；夏商/周/秦汉（后）；近现代考古/“最早的中国”争议
- **horizons**（2 项）

#### horizons
- **year**: -1750
- **note**: 二里头（后）

#### horizons
- **year**: -1500
- **note**: 二里头晚期（后）
- **note**: 非自动/非“夏朝已存在/集权起源定论/等级叙事”；评价争议；约 -3000不生成。
- **supporters**: 二里头/宫城/贵族/礼制/工匠（后/条件性）
- **bearers**: 村社/农人/工匠/劳力/女性/儿童（后/条件性）
- **organizations**（1 项）

### 二里头/宫城/贵族/礼制/早期国家（后/条件性）
- **name**: 二里头/宫城/贵族/礼制/早期国家（后/条件性）
- **patrons**: 二里头/宫城/贵族/礼制（后/条件性）；工匠/玉工/青铜/交换（条件性）
- **beneficiaries**: 二里头/宫城/贵族/礼制/工匠（后/条件性）
- **burden_bearers**: 村社/农人/工匠/劳力/女性/儿童（后/条件性）
- **opponents**: 村社/农人/工匠/劳力/负担（条件性）；龙山/良渚/多中心（后）
- **rivals**: 龙山/良渚/多中心（后）；夏商/周/秦汉（后）

### relations_to_RGP
- **R**: relation.liangzhu.rice；relation.liangzhu.jade；relation.liangzhu.ritual
- **G**: goal.liangzhu.order
- **P**: policy.liangzhu.erlitou

### conditions
- **appears_if**: fact.liangzhu.state
- **note**: 后/条件性：约前1750后；约 -3000入场 fact.liangzhu.state=false 不生成。
- **evidence_refs**: ev.program.liangzhu.state
- **parent_refs**: program.liangzhu.rice；program.liangzhu.jade
- **status**: emergent

### provenance
- **period**: 约前1750—前1500（后）
- **era_band**: B2
- **year_start**: -1750
- **year_end**: -1500
- **region**: OZ-01
- **notes**: 条件性纲领；约 -3000入场不生成；不写“夏朝已存在/最早的中国/集权起源定论/等级叙事”；评价争议。
- **goalClusters**（1 项）

## goal.liangzhu.order
- **id**: goal.liangzhu.order
- **seat_ref**: seat.east-asia-core.liangzhu-longshan
- **statement**: 约前3000年以稻作/水利/村社/聚落与玉器/神徽/祭坛/祭司/贵族/酋长/大墓组织多中心聚落联盟（良渚/龙山等）；实际有村社/农人/玉工/工匠/劳力/女性/儿童承担贡赋/劳役/工程；不写“夏朝/集权起源/等级叙事”定论；二里头/夏商/周/秦汉为后条件/争议。

### genealogy
- **program_refs**: program.liangzhu.rice；program.liangzhu.jade；program.liangzhu.state
- **current_refs**: current.liangzhu.rice-order；current.liangzhu.jade-cult
- **tradition_refs**: tradition.liangzhu.jade-ritual；tradition.liangzhu.rice；tradition.liangzhu.lineage
- **coalition_interests**: 祭司/贵族/酋长/聚落首领：玉器/祭祀/祭坛/大墓/权位/正当化；村社/农人/水利劳力：稻作/稻田/水坝/生存/家庭（有限）；贡赋/劳役/工程；玉工/工匠/玉料：技艺/玉器/订单/交换/身份（条件性）；祭司/巫：祭祀/祖先/天地/神徽/玉器/仪式/权位；多中心/良渚/龙山/其他聚落：联盟/交换/自主/竞争
- **dependencies**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力；玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/玉料/玉工/工匠；祭司/巫/贵族/酋长/聚落首领/村社；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商/周/秦汉（后/条件性）
- **external_pressures**: 环境/洪水/海侵/战争/衰落（条件性/争议）；其他聚落/多中心/竞争/战争（条件性）；龙山/二里头/夏商（后）；“夏朝/集权起源/等级叙事/最早中国”叙事（后世/争议）
- **path_dependencies**: 约前3300—前2300良渚古城/水利/玉器/祭坛/大墓；约前3000—前1900龙山/城址/黑陶/礼器/战争（条件性）；约前2300后良渚衰落/环境/战争/内部（争议）；约前1750—前1500二里头/夏商（后）
- **supporters**（4 项）

### actor.liangzhu.elite
- **name**: actor.liangzhu.elite

### actor.liangzhu.ceremony
- **name**: actor.liangzhu.ceremony

### actor.liangzhu.jade（条件性）
- **name**: actor.liangzhu.jade（条件性）

### actor.liangzhu.network（条件性）
- **name**: actor.liangzhu.network（条件性）
- **payers**（4 项）

### actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童）
- **name**: actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童）

### actor.liangzhu.jade（玉工/工匠/玉料）
- **name**: actor.liangzhu.jade（玉工/工匠/玉料）

### 村社/农人/工匠/劳力
- **name**: 村社/农人/工匠/劳力

### 其他聚落/被竞争/战争/迁徙者（条件性）
- **name**: 其他聚落/被竞争/战争/迁徙者（条件性）
- **opponents**（4 项）

### 村社/农人/消极/逃亡（条件性）
- **name**: 村社/农人/消极/逃亡（条件性）

### 其他聚落/多中心/竞争（条件性）
- **name**: 其他聚落/多中心/竞争（条件性）

### 环境/洪水/战争/衰落（条件性）
- **name**: 环境/洪水/战争/衰落（条件性）

### 二里头/夏商（后）
- **name**: 二里头/夏商（后）
- **promise**: 以稻作/水利/村社/聚落与玉器/神徽/祭坛/祭司/贵族/酋长/大墓组织多中心聚落联盟（良渚/龙山等）；实际有村社/农人/玉工/工匠/劳力/女性/儿童承担贡赋/劳役/工程。
- **criteria**（5 项）

### criteria
- **criterion**: 稻作/水利/村社/聚落是否维持
- **test**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village

### criteria
- **criterion**: 玉器/神徽/祭坛/祭祀/祭司/贵族/酋长是否维持
- **test**: fact.liangzhu.jade；fact.liangzhu.ritual

### criteria
- **who**: 村社/农人/玉工/工匠/劳力/女性/儿童
- **standard**: 稻作/生存/家庭/村社（有限）；贡赋/劳役/工程/玉料/祭祀/大墓负担

### criteria
- **who**: 酋长/贵族/祭司/聚落首领/玉工
- **standard**: 玉器/祭祀/祭坛/大墓/权位/技艺/交换/身份

### criteria
- **who**: 多中心/良渚/龙山/其他聚落
- **standard**: 联盟/交换/自主/竞争/战争（条件性）
- **horizon**: 约前3000—前2300（良渚/龙山）；二里头/夏商（后，条件性）
- **tensions**: 祭司/贵族/酋长/聚落首领 vs 村社/农人/玉工/工匠/劳力；玉器/祭祀/神徽/祭司 vs 稻作/水利/玉料/交换/村社；良渚 vs 龙山/其他多中心/文化；稻作/水利/村社 vs 环境/洪水/战争/衰落（条件性）；多中心 vs 二里头/夏商（后）；“夏朝/集权起源/等级叙事”叙事 vs 考古/多中心/争议
- **test_state**: untested
- **reinterpretation_options**: “稻作/水利/村社”可被龙山/二里头（后）/考古/“稻作文明”重释；“玉器/神徽/祭坛/祭司/贵族/酋长”可被龙山/二里头/夏商（后）/考古/“中华文明探源”重释；“良渚衰落/多中心”可被环境/战争/内部/二里头/夏商（后）/考古重释（争议）；“夏朝/集权起源/最早中国”可被考古/多中心/争议重释

### deviation_cost
- **coalition**: 酋长/贵族/祭司/聚落首领/玉工/工匠/村社/多中心离心/竞争/消极/条件性
- **current**: 稻作/水利/玉器/祭祀/多中心正当性受损；二里头/夏商（后）/环境/战争/衰落
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.liangzhu.order
- **id**: ev.goal.liangzhu.order
- **statement**: 约前3000良渚/龙山多中心聚落—稻作/水利—玉器祭祀；良渚古城/水坝/祭坛/大墓/玉琮/璧/钺/神徽/玉料/玉工；稻作/村社/农人；龙山城址/黑陶/礼器/战争（条件性）；二里头/夏商为后；《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu/Shelach/Chang。
- **evidence_status**: debated
- **source_refs**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Chang 1983；Liu 2004；Shelach 2015
- **notes**: W0 单 claim 顶层；criteria 含结构化 test；约 -3000入场 target 为稻作/水利/村社/玉器/祭祀/多中心；不写“夏朝/集权起源/等级叙事”定论；后条件化。
- **policyTemplates**（4 项）

## policy.liangzhu.hydraulic
- **id**: policy.liangzhu.hydraulic
- **domain**: infrastructure
- **name**: 水利—堤坝/运河—稻田/聚落（稻作—村社—聚落联盟）
- **proposed_by**: actor.liangzhu.elite
- **forum_requirements**: venue.liangzhu.paddy
- **executors**: actor.liangzhu.network；actor.liangzhu.elite；actor.liangzhu.paddy
- **clauses**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程；良渚古城/水利（约前3300—前2300）；酋长/贵族/祭司/聚落首领/村社。；村社/农人/水利劳力/玉工/工匠承担；多中心/良渚/龙山；二里头/夏商（后）；不是“水利决定/国家必然/等级叙事”。

### payments
- **who_pays**: actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童）；actor.liangzhu.jade（玉工/工匠/玉料/条件性）
- **who_benefits**: actor.liangzhu.elite；actor.liangzhu.network（条件性）；村社/酋长/贵族（条件性）
- **unaccounted**: 村社/农人/水利劳力/女性/儿童/老人
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约前3000良渚/龙山稻作/水利/村社已具；入口可行（delayYears=0）。
- **distortion_directions**: 战争/竞争/衰落/环境（条件性）；村社/农人/劳力/消极/逃亡（条件性）；二里头/夏商（后）
- **conditions**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **if_no_action**: 不修水利/稻田/村社/聚落：稻作/贡赋/劳力/村社/聚落/玉器/祭祀/多中心更弱；村社/农人/酋长/贵族/祭司/玉工/工匠受影响；环境/洪水/战争/衰落（条件性）；二里头/夏商（后）。
- **reversibility**: 可逆性中等：水坝/运河/稻田/聚落/村社可调整/废弃；环境/洪水/战争/衰落（条件性）；二里头/夏商（后）。
- **variants**: 约前3300—前2300良渚古城/水利/稻田；约前3000—前1900龙山/城址/黑陶/礼器/战争（条件性）；约前1750—前1500二里头/夏商（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 约前3000良渚/龙山稻作/水利
- **outcome**: 稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程；酋长/贵族/祭司/玉工/工匠/村社；多中心；良渚衰落（后/争议）。
- **outcome_class**: A（条件具备）
- **sources**: 《良渚古城综合研究报告》；Liu 2004

### cross_context_examples
- **context**: 约前1750二里头/夏商（后）
- **outcome**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）；村社/农人/工匠/劳力；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 许宏 2009；Shelach 2015
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.policy.liangzhu.hydraulic

### applies_if
- **regions**: OZ-01
- **era_bands**: B1
- **years**: -3000；-2300
- **facts**: fact.liangzhu.rice；fact.liangzhu.hydraulic；fact.liangzhu.village
- **note**: 约前3000—前2300良渚/龙山；入口 -3000 即可行。
- **sources**（1 项）

### 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **note**: 稻作/水利/村社/聚落/贡赋/劳力；考古/研究视角；争议。

### execution
- **executor**: actor.liangzhu.network
- **requires**: fact.liangzhu.rice；fact.liangzhu.hydraulic
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paddy_grain
- **op**: add
- **value**: 200
- **unit**: 石（稻作/贡赋，试点估算）
- **note**: 稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力；试点估算，待校准。

#### distortion
- **if**: fact.liangzhu.war
- **direction**: 龙山/多中心战争/竞争/衰落（条件性）；稻作/水利/村社/聚落/贡赋/劳力受损
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 战争/竞争/衰落；稻作/水利/村社/贡赋/劳力；村社/农人/玉工/工匠/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.liangzhu.war=false at -3000）；战争/衰落规模有争议；不写具体数值。
- **text_concise**: 龙山/多中心战争/竞争/衰落使稻作/水利/村社/聚落/贡赋/劳力受损；村社/农人/玉工/工匠/女性/儿童承担。
- **text_explicit**: 龙山/多中心战争/竞争/衰落/环境（条件性）使稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程受损；村社/农人/水利劳力/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领/多中心；评价争议；不是“原始/停滞/水利决定/等级叙事”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领/多中心得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落；稻作/水利/村社/玉器/祭祀
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/玉器/年代争议

#### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/水利/村社/聚落/贡赋/劳力/工程；玉料/玉器/祭祀/大墓/供品；环境/洪水/战争/衰落（条件性）

##### magnitude
- **basis**: 稻作/水利/村社/聚落/人口无确数；不写固定加成；性质/年代争议。
- **text_concise**: 约前3000良渚/龙山稻作/水利/村社/聚落/贡赋/劳力/工程推进；酋长/贵族/祭司/玉工/工匠/村社；村社/农人/劳力承担；多中心/良渚/龙山；评价争议。
- **text_explicit**: 约前3000良渚/龙山以稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工组织多中心社会；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落；稻作/水利/村社/玉器/祭祀
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/玉器/年代争议

#### consequenceOnExecute
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/水利/村社/聚落/贡赋/劳力/工程；玉料/玉器/祭祀/大墓/供品；环境/洪水/战争/衰落（条件性）

##### magnitude
- **basis**: 稻作/水利/村社/聚落/人口无确数；试点估算。
- **text_concise**: 水利政策执行：稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程；村社/农人/水利劳力/玉工/工匠承担；评价争议。
- **text_explicit**: 水利/稻作/村社政策落地使稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工/工匠推进；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落；稻作/水利/村社/玉器/祭祀
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/玉器/年代争议

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.elite；actor.liangzhu.network；actor.liangzhu.paddy
- **harms**: 稻作/水利/村社/聚落/贡赋/劳力/工程废弛；环境/洪水/战争/衰落（条件性）；村社/农人/女性/儿童/老人

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值。
- **text_concise**: 水利/稻作/村社长期废弛：良渚/龙山/多中心/酋长/贵族/祭司/玉工/工匠更弱；村社/农人/女性/儿童承担；环境/战争/衰落（条件性）。
- **text_explicit**: 若稻作/水利/水坝/运河/村社/聚落/贡赋/劳力/工程长期废弛/不执行，良渚/龙山/多中心/酋长/贵族/祭司/玉工/工匠更弱；村社/农人/水利劳力/女性/儿童/老人承担；环境/洪水/战争/衰落（条件性）；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 村社/农人/水利劳力/女性/儿童承担；酋长/贵族/祭司/聚落首领/多中心得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/玉器/年代争议

## policy.liangzhu.jade
- **id**: policy.liangzhu.jade
- **domain**: religion
- **name**: 玉器—神徽—祭坛—大墓（玉琮/璧/钺/祭司/贵族）
- **proposed_by**: actor.liangzhu.elite
- **forum_requirements**: venue.liangzhu.altar
- **executors**: actor.liangzhu.jade；actor.liangzhu.ceremony；actor.liangzhu.elite
- **clauses**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀/祭司/巫/贵族/酋长/聚落首领；约前3300—前2300良渚；龙山（条件性）。；玉料/透闪石/玉矿/玉工/制玉/玉器/交换/贡赋/供品/劳力/村社/农人/玉工/工匠；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。

### payments
- **who_pays**: actor.liangzhu.paddy（村社/农人/劳力/供品/女性/儿童/条件性）；actor.liangzhu.jade（玉工/工匠/玉料）
- **who_benefits**: actor.liangzhu.elite；actor.liangzhu.ceremony；actor.liangzhu.jade（条件性）
- **unaccounted**: 村社/农人/劳力/女性/儿童/老人；玉工/工匠/玉料
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约前3000良渚/龙山玉器/神徽/祭坛/祭祀已具；入口可行（delayYears=0）。
- **distortion_directions**: 战争/竞争/衰落/环境（条件性）；村社/农人/劳力/消极/逃亡（条件性）；二里头/夏商（后）
- **conditions**: fact.liangzhu.jade；fact.liangzhu.ritual
- **if_no_action**: 不制玉/不祭/不建祭坛/大墓：玉器/神徽/祭坛/祭祀/祭司/贵族/酋长/玉料/玉工/交换/多中心更弱；村社/农人/玉工/工匠受影响；龙山/二里头/夏商（后）；不写“宗教决定/等级叙事”。
- **reversibility**: 可逆性中等：玉器/祭坛/大墓/祭祀/玉料/玉工可调整/废弃；战争/衰落/环境（条件性）；二里头/夏商（后）。
- **variants**: 约前3300—前2300良渚玉器/祭坛/大墓/神徽；约前3000—前1900龙山/城址/黑陶/礼器/战争（条件性）；约前1750—前1500二里头/夏商（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 约前3000良渚/龙山玉器祭祀
- **outcome**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；多中心；良渚衰落（后/争议）。
- **outcome_class**: A（条件具备）
- **sources**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004

### cross_context_examples
- **context**: 约前1750二里头/夏商（后）
- **outcome**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）；村社/农人/工匠/劳力；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 许宏 2009；Shelach 2015
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.policy.liangzhu.jade

### applies_if
- **regions**: OZ-01
- **era_bands**: B1
- **years**: -3000；-2300
- **facts**: fact.liangzhu.jade；fact.liangzhu.ritual
- **note**: 约前3000—前2300良渚/龙山；入口 -3000 即可行。
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **note**: 玉器/神徽/玉琮/璧/钺/祭坛/高台/大墓/祭司/贵族/酋长/玉工/村社；考古/研究视角；争议。

### execution
- **executor**: actor.liangzhu.jade
- **requires**: fact.liangzhu.jade；fact.liangzhu.ritual
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: jade_objects
- **op**: add
- **value**: 20
- **unit**: 件（玉器/礼器，试点估算）
- **note**: 玉器/玉琮/璧/钺/神徽/祭坛/大墓/玉料/玉工；试点估算，待校准。

#### distortion
- **if**: fact.liangzhu.war
- **direction**: 龙山/多中心战争/竞争/衰落（条件性）；玉器/玉料/玉工/祭坛/大墓/祭祀受损
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 祭司/巫/贵族/酋长/聚落首领
- **who_executes**: 玉工/工匠/村社/农人/劳力
- **who_bears**: actor.liangzhu.jade；actor.liangzhu.paddy
- **harms**: 战争/竞争/衰落；玉器/玉料/玉工/祭坛/大墓/祭祀；村社/农人/玉工/工匠/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.liangzhu.war=false at -3000）；战争/衰落规模有争议；不写具体数值。
- **text_concise**: 龙山/多中心战争/竞争/衰落使玉器/玉料/玉工/祭坛/大墓/祭祀受损；祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/农人/女性/儿童承担。
- **text_explicit**: 龙山/多中心战争/竞争/衰落/环境（条件性）使玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀/玉料/玉工/工匠受损；祭司/巫/贵族/酋长/聚落首领/玉工/工匠/村社/农人/女性/儿童承担；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。
- **distribution**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/条件性；村社/农人/玉工/工匠/女性/儿童承担

###### accounting
- **counted**: 良渚/龙山/多中心/聚落；玉器/玉琮/璧/钺/神徽/祭坛/大墓
- **uncounted**: 村社/农人/玉工/工匠/女性/儿童/老人；玉料/玉矿/交换；玉器/祭祀/性质争议

#### consequence
- **who_orders**: 祭司/巫/贵族/酋长/聚落首领
- **who_executes**: 玉工/工匠/村社/农人/劳力
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade
- **harms**: 玉器/玉料/玉工/祭坛/大墓/祭祀；稻作/村社/贡赋/劳力/供品；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 玉器/玉料/玉工/祭祀/大墓无确数；不写固定加成；性质/年代争议。
- **text_concise**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社推进；村社/农人/玉工/工匠/劳力承担；多中心；评价争议。
- **text_explicit**: 约前3000良渚/龙山以玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀/祭司/巫/贵族/酋长/聚落首领/玉料/玉工/制玉/交换/贡赋/供品/劳力/村社组织多中心社会；祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事/夏朝/集权起源”。
- **distribution**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/条件性；村社/农人/玉工/工匠/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落；玉器/玉琮/璧/钺/神徽/祭坛/大墓
- **uncounted**: 村社/农人/玉工/工匠/女性/儿童/老人；玉料/玉矿/交换；玉器/祭祀/性质争议

#### consequenceOnExecute
- **who_orders**: 祭司/巫/贵族/酋长/聚落首领
- **who_executes**: 玉工/工匠/村社/农人/劳力
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade
- **harms**: 玉器/玉料/玉工/祭坛/大墓/祭祀；稻作/村社/贡赋/劳力/供品；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 玉器/玉料/玉工/祭祀/大墓无确数；试点估算。
- **text_concise**: 玉器/祭祀政策执行：玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；村社/农人/玉工/工匠承担；评价争议。
- **text_explicit**: 玉器/祭祀政策落地使玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀/祭司/巫/贵族/酋长/聚落首领/玉料/玉工/制玉/交换/贡赋/供品/劳力/村社推进；祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事/夏朝/集权起源”。
- **distribution**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/条件性；村社/农人/玉工/工匠/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落；玉器/玉琮/璧/钺/神徽/祭坛/大墓
- **uncounted**: 村社/农人/玉工/工匠/女性/儿童/老人；玉料/玉矿/交换；玉器/祭祀/性质争议

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 祭司/巫/贵族/酋长/聚落首领
- **who_executes**: 玉工/工匠/村社/农人/劳力
- **who_bears**: actor.liangzhu.elite；actor.liangzhu.ceremony；actor.liangzhu.jade；actor.liangzhu.paddy
- **harms**: 玉器/玉料/玉工/祭坛/大墓/祭祀废弛；战争/衰落/环境（条件性）；村社/农人/玉工/工匠/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值。
- **text_concise**: 玉器/祭祀/祭坛/大墓长期废弛：祭司/贵族/酋长/玉工/工匠/村社/多中心更弱；村社/农人/玉工/工匠/女性/儿童承担；战争/衰落/环境（条件性）。
- **text_explicit**: 若玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀/玉料/玉工/制玉/交换/贡赋/供品/劳力长期废弛/不执行，祭司/巫/贵族/酋长/聚落首领/玉工/工匠更弱；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担；战争/衰落/环境（条件性）；二里头/夏商（后）；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事/夏朝/集权起源”。
- **distribution**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/条件性；村社/农人/玉工/工匠/女性/儿童承担

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/玉工/工匠/女性/儿童/老人；玉料/玉矿/交换；玉器/祭祀/性质争议

## policy.liangzhu.rice
- **id**: policy.liangzhu.rice
- **domain**: tax_corvee
- **name**: 稻作—村社—贡赋/劳力（in-force 条款对应模板）
- **proposed_by**: actor.liangzhu.elite
- **forum_requirements**: venue.liangzhu.paddy
- **executors**: actor.liangzhu.paddy；actor.liangzhu.elite；actor.liangzhu.network
- **clauses**: 稻作/稻田/村社/聚落/农人/贡赋/劳力/工程；酋长/贵族/祭司/聚落首领/村社；约前3000良渚/龙山；多中心。；村社/农人/水利劳力/玉工/工匠承担；玉料/玉器/祭祀/大墓/供品；二里头/夏商（后）；不是“原始平等/原始停滞/等级叙事”。

### payments
- **who_pays**: actor.liangzhu.paddy（村社/农人/水利劳力/女性/儿童）；actor.liangzhu.jade（玉工/工匠/玉料/条件性）
- **who_benefits**: actor.liangzhu.elite；actor.liangzhu.network（条件性）；村社/酋长/贵族（条件性）
- **unaccounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约前3000稻作/村社/贡赋/劳力已在行（in-force）。
- **distortion_directions**: 战争/竞争/衰落/环境（条件性）；村社/农人/劳力/消极/逃亡（条件性）；二里头/夏商（后）
- **conditions**: fact.liangzhu.rice；fact.liangzhu.village
- **if_no_action**: 不维持稻作/村社/贡赋/劳力：良渚/龙山多中心/酋长/贵族/祭司/玉器/祭祀/大墓/玉料/玉工/工匠/村社/农人/劳力更弱；不是“原始平等/没有分层”。
- **reversibility**: 可逆性中等：稻作/村社/贡赋/劳力可调整/废弃；战争/衰落/环境（条件性）；二里头/夏商（后）。
- **variants**: 约前3000良渚/龙山稻作/村社/贡赋/劳力；约前2300后良渚衰落/龙山（后/争议）；约前1750二里头/夏商（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 约前3000良渚/龙山稻作/村社
- **outcome**: 稻作/稻田/村社/聚落/农人/贡赋/劳力/工程/玉器/祭祀/大墓；酋长/贵族/祭司/玉工/工匠/村社；村社/农人承担；多中心。
- **outcome_class**: A（条件具备）
- **sources**: 《良渚古城综合研究报告》；Liu 2004

### cross_context_examples
- **context**: 约前1750二里头/夏商（后）
- **outcome**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）；村社/农人/工匠/劳力；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 许宏 2009；Shelach 2015
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.liangzhu.rice-tribute

### applies_if
- **regions**: OZ-01
- **era_bands**: B1
- **years**: -3300；-2300
- **facts**: fact.liangzhu.rice；fact.liangzhu.village
- **note**: 约前3000已在行（in-force）；本模板与 clause.liangzhu.rice-tribute 对应，不作为入口可提模板（alreadyInForce）。
- **sources**（1 项）

### 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **note**: 稻作/村社/贡赋/劳力/工程/玉器/祭祀；考古/研究视角；争议。

### execution
- **executor**: actor.liangzhu.paddy
- **requires**: fact.liangzhu.rice；fact.liangzhu.village
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paddy_grain
- **op**: add
- **value**: 100
- **unit**: 石（稻作/贡赋，试点估算）
- **note**: 稻作/稻田/村社/贡赋/劳力/工程；试点估算，待校准。

#### distortion
- **if**: fact.liangzhu.war
- **direction**: 龙山/多中心战争/竞争/衰落（条件性）；稻作/村社/贡赋/劳力受损
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 战争/竞争/衰落；稻作/村社/贡赋/劳力/工程；村社/农人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.liangzhu.war=false at -3000）；战争/衰落规模有争议；不写具体数值。
- **text_concise**: 龙山/多中心战争/竞争/衰落使稻作/村社/贡赋/劳力受损；村社/农人/玉工/工匠/女性/儿童承担。
- **text_explicit**: 龙山/多中心战争/竞争/衰落/环境（条件性）使稻作/稻田/村社/聚落/贡赋/劳力/工程/玉器/祭祀受损；村社/农人/水利劳力/玉工/工匠/女性/儿童承担；评价争议；不是“原始平等/原始停滞/等级叙事”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；不写固定加成；性质/年代争议。
- **text_concise**: 约前3000良渚/龙山稻作/村社/贡赋/劳力在行：酋长/贵族/祭司/聚落首领/玉工/工匠/村社/农人；村社/农人/玉工/工匠/女性/儿童承担；多中心；评价争议。
- **text_explicit**: 约前3000良渚/龙山稻作/村社/贡赋/劳力在行，使稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工/工匠推进；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequenceOnExecute
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；试点估算。
- **text_concise**: 稻作/村社/贡赋在行执行：稻作/村社/贡赋/劳力/工程/玉器/祭祀/大墓；村社/农人/玉工/工匠/女性/儿童承担；评价争议。
- **text_explicit**: 稻作/村社/贡赋/劳力在行执行，使稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工/工匠推进；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.elite；actor.liangzhu.network；actor.liangzhu.paddy
- **harms**: 稻作/村社/贡赋/劳力/工程废弛；战争/衰落/环境（条件性）；村社/农人/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值。
- **text_concise**: 稻作/村社/贡赋长期废弛：酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/女性/儿童承担；战争/衰落/环境（条件性）。
- **text_explicit**: 若稻作/稻田/村社/聚落/贡赋/劳力/工程/玉器/祭祀长期废弛/不执行，酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担；战争/衰落/环境（条件性）；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

## policy.liangzhu.erlitou
- **id**: policy.liangzhu.erlitou
- **domain**: membership
- **name**: 二里头—宫城/青铜/礼制—早期国家（约前1750后；条件性模板）
- **proposed_by**: 二里头/宫城/贵族/礼制（后）
- **forum_requirements**: venue.liangzhu.altar
- **executors**: 二里头/宫城/贵族/礼制/早期国家（后）
- **clauses**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后/条件性）；二里头/宫城/青铜/礼制/聚落/祭祀/交换。；村社/农人/工匠/劳力/女性/儿童（后/条件性）；不是“夏朝已存在/最早的中国/集权起源定论/等级叙事”；评价争议。

### payments
- **who_pays**: 村社/农人/工匠/劳力/女性/儿童（后/条件性）
- **who_benefits**: 二里头/宫城/贵族/礼制/工匠（后/条件性）
- **unaccounted**: 村社/农人/工匠/劳力/女性/儿童（后）
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 约前1750后；约 -3000入场条件 fact.liangzhu.state=false，不采用。
- **distortion_directions**: 村社/农人/工匠/劳力/负担（后）；龙山/良渚/多中心（后）；夏商/周/秦汉（后）
- **conditions**: fact.liangzhu.state
- **if_no_action**: 不出现二里头/宫城/青铜/礼制/早期国家：龙山/良渚/多中心继续；夏商/周/秦汉（后）路径不同；不写“夏朝已存在/集权起源定论”。
- **reversibility**: 可逆性中等：二里头/宫城/青铜/礼制/早期国家可调整/衰落；夏商/周/秦汉（后）；评价争议。
- **variants**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家（后）；夏商/周/秦汉（后）；近现代考古/“最早的中国”争议
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 约前1750二里头/夏商（后）
- **outcome**: 二里头/宫城/青铜/礼制/早期国家（后/条件性）；村社/农人/工匠/劳力；评价争议。
- **outcome_class**: D（条件变化/后续）
- **sources**: 许宏 2009；Shelach 2015

### applies_if
- **regions**: OZ-01
- **era_bands**: B2
- **years**: -1750；-1500
- **facts**: fact.liangzhu.state
- **note**: 约前1750—前1500后；约 -3000入场不适用。
- **sources**（1 项）

### 《中国考古学·新石器时代卷》；许宏《最早的中国》（2009）；Shelach 2015
- **label**: 《中国考古学·新石器时代卷》；许宏《最早的中国》（2009）；Shelach 2015
- **note**: 二里头/宫城/青铜/礼制/早期国家/夏朝争议；评价争议。
- **policies**（1 项）

## clause.liangzhu.rice-tribute
- **id**: clause.liangzhu.rice-tribute
- **clauseId**: clause.liangzhu.rice-tribute
- **policyRef**: policy.liangzhu.rice
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -3000
- **proposedBy**: actor.liangzhu.elite
- **forum**: venue.liangzhu.paddy
- **executors**: actor.liangzhu.paddy；actor.liangzhu.elite；actor.liangzhu.network
- **program_refs**: program.liangzhu.rice
- **evidence_refs**: ev.clause.liangzhu.rice

### execution
- **executor**: actor.liangzhu.paddy
- **requires**: fact.liangzhu.rice；fact.liangzhu.village
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paddy_grain
- **op**: add
- **value**: 100
- **unit**: 石（稻作/贡赋，试点估算）
- **note**: 稻作/稻田/村社/贡赋/劳力/工程；试点估算，待校准。

#### distortion
- **if**: fact.liangzhu.war
- **direction**: 龙山/多中心战争/竞争/衰落（条件性）；稻作/村社/贡赋/劳力受损
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 战争/竞争/衰落；稻作/村社/贡赋/劳力/工程；村社/农人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.liangzhu.war=false at -3000）；战争/衰落规模有争议；不写具体数值。
- **text_concise**: 龙山/多中心战争/竞争/衰落使稻作/村社/贡赋/劳力受损；村社/农人/玉工/工匠/女性/儿童承担。
- **text_explicit**: 龙山/多中心战争/竞争/衰落/环境（条件性）使稻作/稻田/村社/聚落/贡赋/劳力/工程/玉器/祭祀受损；村社/农人/水利劳力/玉工/工匠/女性/儿童承担；评价争议；不是“原始平等/原始停滞/等级叙事”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；不写固定加成；性质/年代争议。
- **text_concise**: 约前3000良渚/龙山稻作/村社/贡赋/劳力在行：酋长/贵族/祭司/聚落首领/玉工/工匠/村社/农人；村社/农人/玉工/工匠/女性/儿童承担；多中心；评价争议。
- **text_explicit**: 约前3000良渚/龙山稻作/村社/贡赋/劳力在行，使稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工/工匠推进；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequenceOnExecute
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；试点估算。
- **text_concise**: 稻作/村社/贡赋在行执行：稻作/村社/贡赋/劳力/工程/玉器/祭祀/大墓；村社/农人/玉工/工匠/女性/儿童承担；评价争议。
- **text_explicit**: 稻作/村社/贡赋/劳力在行执行，使稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/祭祀/祭坛/大墓/玉料/玉工/工匠推进；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.elite；actor.liangzhu.network；actor.liangzhu.paddy
- **harms**: 稻作/村社/贡赋/劳力/工程废弛；战争/衰落/环境（条件性）；村社/农人/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值。
- **text_concise**: 稻作/村社/贡赋长期废弛：酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/女性/儿童承担；战争/衰落/环境（条件性）。
- **text_explicit**: 若稻作/稻田/村社/聚落/贡赋/劳力/工程/玉器/祭祀长期废弛/不执行，酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担；战争/衰落/环境（条件性）；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议
- **obligations**（1 项）

## obligation.liangzhu.labor
- **id**: obligation.liangzhu.labor
- **instance**: relation.liangzhu.rice
- **type**: 稻作/水利/贡赋/劳力（村社—聚落联盟/贵族/祭司）
- **terms**: 村社/农人/水利劳力向酋长/贵族/祭司/聚落首领/村社承担稻作/稻田/水坝/运河/工程/贡赋/劳役/玉料/祭祀/大墓/供品；村社/农人/玉工/工匠/女性/儿童承担；消极/逃亡/抵抗（条件性）；不是“原始平等/没有分层”。
- **status**: active
- **addedYear**: -3000
- **executor**: actor.liangzhu.paddy

### execution
- **executor**: actor.liangzhu.paddy
- **requires**: fact.liangzhu.rice；fact.liangzhu.hydraulic
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: paddy_grain
- **op**: add
- **value**: 50
- **unit**: 石（稻作/贡赋，试点估算）
- **note**: 稻作/稻田/村社/贡赋/劳力/工程；试点估算，待校准。

#### distortion
- **if**: fact.liangzhu.war
- **direction**: 龙山/多中心战争/竞争/衰落（条件性）；稻作/村社/贡赋/劳力受损
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 战争/竞争/衰落；稻作/村社/贡赋/劳力/工程；村社/农人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.liangzhu.war=false at -3000）；战争/衰落规模有争议；不写具体数值。
- **text_concise**: 龙山/多中心战争/竞争/衰落使稻作/村社/贡赋/劳力受损；村社/农人/玉工/工匠/女性/儿童承担。
- **text_explicit**: 龙山/多中心战争/竞争/衰落/环境（条件性）使稻作/稻田/村社/聚落/贡赋/劳力/工程/玉器/祭祀受损；村社/农人/水利劳力/玉工/工匠/女性/儿童承担；评价争议；不是“原始平等/原始停滞/等级叙事”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；不写固定数值；性质/年代争议。
- **text_concise**: 村社/农人/水利劳力向酋长/贵族/祭司/聚落首领/村社承担稻作/稻田/水坝/运河/工程/贡赋/劳役/玉料/祭祀/大墓/供品；村社/农人/玉工/工匠/女性/儿童承担；多中心；评价争议。
- **text_explicit**: 村社/农人/水利劳力向酋长/贵族/祭司/聚落首领/村社承担稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程/玉料/玉器/祭祀/大墓/供品；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### consequenceOnExecute
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.paddy；actor.liangzhu.jade（条件性）
- **harms**: 稻作/稻田/村社/聚落/贡赋/劳力/工程；玉器/祭祀/大墓/玉料/玉工；战争/衰落/环境（条件性）

##### magnitude
- **basis**: 稻作/村社/贡赋/劳力无确数；试点估算。
- **text_concise**: 贡赋/劳力/工程义务执行：村社/农人/水利劳力向酋长/贵族/祭司/聚落首领/村社承担稻作/稻田/水坝/运河/工程/贡赋/劳役/玉料/祭祀/大墓/供品；评价争议。
- **text_explicit**: 贡赋/劳力/工程义务在行执行，使村社/农人/水利劳力向酋长/贵族/祭司/聚落首领/村社承担稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程/玉料/玉器/祭祀/大墓/供品；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/女性/儿童承担

##### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 酋长/贵族/祭司/聚落首领
- **who_executes**: 村社/农人/水利劳力/玉工/工匠
- **who_bears**: actor.liangzhu.elite；actor.liangzhu.network；actor.liangzhu.paddy
- **harms**: 稻作/村社/贡赋/劳力/工程废弛；战争/衰落/环境（条件性）；村社/农人/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值。
- **text_concise**: 贡赋/劳力/工程长期拖欠/不执行：酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/女性/儿童承担；战争/衰落/环境（条件性）。
- **text_explicit**: 若稻作/村社/贡赋/劳力/工程/玉器/祭祀长期拖欠/不执行，酋长/贵族/祭司/聚落首领/玉工/工匠/村社更弱；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担；战争/衰落/环境（条件性）；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 村社/农人/玉工/工匠/女性/儿童承担；酋长/贵族/祭司/聚落首领得利/条件性

###### accounting
- **counted**: 良渚/龙山/多中心/聚落
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人；玉工/工匠/玉料/交换；人口/工程/年代争议

### consequence
- **note**: 拖欠→村社/农人/消极/逃亡/玉工/工匠/多中心竞争/战争/衰落（条件性）；酋长/贵族/祭司/玉器/祭祀/大墓/村社受损；无固定数值。
- **evidence_refs**: ev.obligation.liangzhu.labor
- **outcomes**（2 项）

## outcome.liangzhu.rice-hydraulic
- **id**: outcome.liangzhu.rice-hydraulic
- **who_orders**（1 项）

### 酋长/贵族/祭司/聚落首领
- **name**: 酋长/贵族/祭司/聚落首领
- **who_executes**（2 项）

### 村社/农人/水利劳力/玉工/工匠
- **name**: 村社/农人/水利劳力/玉工/工匠

### 良渚/龙山/多中心/酋长/贵族/祭司（条件性）
- **name**: 良渚/龙山/多中心/酋长/贵族/祭司（条件性）
- **who_bears**（3 项）

### 村社/农人/水利劳力/女性/儿童/老人
- **name**: 村社/农人/水利劳力/女性/儿童/老人

### 玉工/工匠/玉料
- **name**: 玉工/工匠/玉料

### 其他聚落/被竞争/迁徙者（条件性）
- **name**: 其他聚落/被竞争/迁徙者（条件性）
- **harms**: 稻作/稻田/水坝/运河/聚落/村社/贡赋/劳力/工程；玉料/玉器/祭祀/大墓/供品；环境/洪水/海侵/战争/衰落（条件性/争议）；良渚衰落/龙山/二里头/夏商（后）；女性/儿童/老人/村社/农人/玉工/工匠承担

### magnitude
- **basis**: 良渚/龙山/水利/稻作/村社/人口/工程/年代无确数；具体规模/人口/衰落原因有争议；本包不写精确数字；以约数/试点估算标注。
- **note**: 不写具体人口/工程/伤亡数；不写“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **distribution**: 酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争。
- **text_concise**: 约前3000良渚/龙山稻作/水利/村社/聚落/贡赋/劳力/工程/玉器/祭祀/大墓；酋长/贵族/祭司/聚落首领/玉工/工匠得利/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担；多中心；评价争议。
- **text_explicit**: 约前3000良渚/龙山以稻作/稻田/水坝/运河/聚落/村社/农人/贡赋/劳力/工程/玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/玉料/玉工/制玉/交换/供品组织多中心社会；酋长/贵族/祭司/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；良渚衰落/环境/洪水/战争/内部（后/争议）；二里头/夏商（后）；评价争议；不是“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。
- **mechanism_effects**: emit_consequence；add_obligation
- **sources**（1 项）

### 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004; Shelach 2015
- **note**: 稻作/水利/村社/聚落/衰落/多中心；考古/研究视角；争议。
- **contestation**（1 项）

### contestation
- **note**: 良渚/龙山/稻作/水利/村社/聚落/人口/工程/衰落/社会性质有争议；不同考古/研究/后世文献立场不同；本包不写具体数字/不写“原始/停滞/水利决定/等级叙事/夏朝/集权起源”。

### memory
- **note**: 考古/遗址/水利/玉器/祭坛/大墓/研究/后世文献/“中华文明探源”；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人多无自述；评价争议。

### accounting
- **counted**: 良渚/龙山/多中心/聚落/酋长/贵族/祭司/玉工/工匠（部分）；稻作/水利/村社/玉器/祭祀/大墓/工程（考古）
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人/玉工/工匠自述；人口/工程/玉器/年代精确数；良渚衰落/环境/战争/内部/争议

## outcome.liangzhu.jade-ritual
- **id**: outcome.liangzhu.jade-ritual
- **who_orders**（1 项）

### 祭司/巫/贵族/酋长/聚落首领
- **name**: 祭司/巫/贵族/酋长/聚落首领
- **who_executes**（2 项）

### 玉工/工匠/村社/农人/劳力
- **name**: 玉工/工匠/村社/农人/劳力

### 祭司/巫/贵族/酋长/聚落首领/玉器/祭坛/大墓
- **name**: 祭司/巫/贵族/酋长/聚落首领/玉器/祭坛/大墓
- **who_bears**（4 项）

### 村社/农人/水利劳力/女性/儿童/老人
- **name**: 村社/农人/水利劳力/女性/儿童/老人

### 玉工/工匠/玉料/作坊
- **name**: 玉工/工匠/玉料/作坊

### 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓
- **name**: 玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓

### 其他聚落/被竞争/战争/迁徙者（条件性）
- **name**: 其他聚落/被竞争/战争/迁徙者（条件性）
- **harms**: 玉器/玉琮/璧/钺/神徽/祭坛/高台/大墓/祭祀/供品；玉料/透闪石/玉矿/玉工/制玉/作坊/交换/贡赋/劳力/村社/农人/玉工/工匠/女性/儿童；战争/竞争/衰落/环境（条件性）；良渚衰落/龙山/二里头/夏商（后）；评价争议

### magnitude
- **basis**: 玉器/玉料/玉工/祭坛/大墓/祭祀/祭司/贵族/酋长规模/数量有争议；本包不写精确数字；以约数/试点估算标注。
- **note**: 不写具体玉器/祭坛/大墓数；不写“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。
- **distribution**: 祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争。
- **text_concise**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祭祀/祭司/巫/贵族/酋长/玉工/工匠/村社；既正当化/得利，也依村社/农人/玉工/工匠/劳力；多中心；评价争议。
- **text_explicit**: 约前3000良渚/龙山以玉器/玉琮/璧/钺/神徽/神人兽面/祭坛/高台/大墓/祖先/天地/祭祀/祭司/巫/贵族/酋长/聚落首领/玉料/玉工/制玉/交换/贡赋/供品/劳力/村社组织多中心社会；祭司/巫/贵族/酋长/聚落首领/玉工/工匠得利/正当化/条件性；村社/农人/水利劳力/玉工/工匠/女性/儿童/老人承担贡赋/劳役/工程/玉料/祭祀/大墓；多中心/良渚/龙山/其他聚落/联盟/交换/竞争；良渚衰落/环境/战争/内部（后/争议）；二里头/夏商（后）；评价争议；不是“统一教权/神权集权/神秘东方/原始信仰/等级叙事/夏朝/集权起源”。
- **mechanism_effects**: change_register；emit_consequence
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004; Shelach 2015
- **note**: 玉器/神徽/祭坛/大墓/祭司/贵族/酋长/村社/玉工；考古/研究视角；争议。
- **contestation**（1 项）

### contestation
- **note**: 玉器/神徽/祭坛/祭祀/祭司/贵族/酋长/宗教/性质/规模有争议；不同考古/研究/后世文献立场不同；本包不写具体数字/不写“统一教权/神权集权/神秘东方/原始信仰/等级叙事”。

### memory
- **note**: 考古/玉器/祭坛/大墓/研究/后世文献/“中华文明探源”；村社/农人/玉工/工匠/女性/儿童/老人多无自述；评价争议。

### accounting
- **counted**: 良渚/龙山/多中心/聚落/祭司/巫/贵族/酋长/玉工/工匠（部分）；玉器/玉琮/璧/钺/神徽/祭坛/大墓（考古）
- **uncounted**: 村社/农人/水利劳力/女性/儿童/老人/玉工/工匠自述；玉器/玉料/祭坛/大墓/年代争议；良渚衰落/环境/战争/内部/争议
- **facts**（7 项）

## fact.liangzhu.rice
- **id**: fact.liangzhu.rice
- **region_id**: OZ-01
- **domain**: 稻作/稻田/村社/聚落
- **aspect**: 合
- **statement**: 约前3000年稻作/稻田/村社/聚落/农人/贡赋/劳力/工程；良渚/龙山/多中心；农人/村社承担；二里头/夏商（后）；非“原始/停滞/水利决定”。
- **evidence**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu/Shelach。
- **carrier**: actor.liangzhu.paddy；actor.liangzhu.elite
- **constraint**: 约前3000稻作/稻田/村社/聚落/农人/贡赋/劳力；农人/村社承担；多中心；非“原始/停滞”。

### trend
- **direction**: stable
- **evidence**: 约前3000稻作/村社；良渚衰落/二里头/夏商（后）。
- **valid_from**: -3000
- **valid_to**: -2300
- **sources**（1 项）

### 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **note**: 稻作/村社/聚落/贡赋/劳力；考古/研究；争议。

## fact.liangzhu.hydraulic
- **id**: fact.liangzhu.hydraulic
- **region_id**: OZ-01
- **domain**: 水利/水坝/运河/稻田/聚落
- **aspect**: 合
- **statement**: 约前3000年良渚古城/水坝/运河/稻田/聚落/村社/水利/工程/劳力；良渚水利（约前3300—前2300）；酋长/贵族/祭司/村社/农人/劳力；不是“现代水利/国家工程/水利决定”。
- **evidence**: 《良渚古城综合研究报告》；Liu 2004。
- **carrier**: actor.liangzhu.network；actor.liangzhu.paddy
- **constraint**: 约前3000水利/水坝/运河/稻田/聚落/村社/劳力；良渚衰落（后/争议）；非“水利决定/国家工程”。

### trend
- **direction**: stable
- **evidence**: 约前3300—前2300良渚古城/水利；约前2300后衰落（后/争议）。
- **valid_from**: -3000
- **valid_to**: -2300
- **sources**（1 项）

### 《良渚古城综合研究报告》；Liu 2004
- **label**: 《良渚古城综合研究报告》；Liu 2004
- **note**: 水利/水坝/运河/稻田/聚落/村社；考古/研究；争议。

## fact.liangzhu.village
- **id**: fact.liangzhu.village
- **region_id**: OZ-01
- **domain**: 村社/聚落/家庭/贡赋/劳力
- **aspect**: 合
- **statement**: 约前3000年村社/聚落/稻田/水坝/家庭/农人/贡赋/劳力/工程/玉料/祭祀/大墓；酋长/贵族/祭司/聚落首领/村社；村社/农人/玉工/工匠/女性/儿童承担；多中心；不是“原始平等/没有分层”。
- **evidence**: 《良渚古城综合研究报告》/《中国考古学·新石器时代卷》；Liu 2004。
- **carrier**: actor.liangzhu.paddy；actor.liangzhu.elite
- **constraint**: 约前3000村社/聚落/家庭/农人/贡赋/劳力；多中心；非“原始平等/没有分层”。

### trend
- **direction**: stable
- **evidence**: 约前3000村社/聚落/农人/贡赋/劳力；二里头/夏商（后）。
- **valid_from**: -3000
- **valid_to**: -2300
- **sources**（1 项）

### 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **label**: 《良渚古城综合研究报告》；Liu 2004; Shelach 2015
- **note**: 村社/聚落/农人/贡赋/劳力；考古/研究；争议。

## fact.liangzhu.jade
- **id**: fact.liangzhu.jade
- **region_id**: OZ-01
- **domain**: 玉器/玉料/玉工/交换/贡赋
- **aspect**: 合
- **statement**: 约前3000年玉器/玉琮/璧/钺/神徽/神人兽面/礼器/玉料/透闪石/玉工/制玉/作坊/交换/贡赋；良渚/龙山/多中心；酋长/贵族/祭司/玉工/工匠/村社；不是“神秘东方/等级叙事/被动工具”。
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。
- **carrier**: actor.liangzhu.jade；actor.liangzhu.elite；actor.liangzhu.ceremony
- **constraint**: 约前3000玉器/玉料/玉工/制玉/交换/贡赋；良渚/龙山/多中心；非“神秘东方/等级叙事”。

### trend
- **direction**: stable
- **evidence**: 约前3000玉器/玉料/玉工/玉器/祭祀；良渚衰落/二里头（后）。
- **valid_from**: -3000
- **valid_to**: -2300
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **note**: 玉器/玉料/玉工/制玉/交换/大墓/祭坛；考古/研究；争议。

## fact.liangzhu.ritual
- **id**: fact.liangzhu.ritual
- **region_id**: OZ-01
- **domain**: 祭坛/高台/大墓/祭祀/祭司/祖先/天地
- **aspect**: 合
- **statement**: 约前3000年祭坛/高台/大墓/神庙/祭祀/祖先/天地/神徽/神人兽面/玉器/玉琮/璧/钺/祭司/巫/贵族/酋长/聚落首领/村社/供品/劳力；良渚/龙山/多中心；不是“统一教权/神权集权/原始信仰”。
- **evidence**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004。
- **carrier**: actor.liangzhu.ceremony；actor.liangzhu.elite
- **constraint**: 约前3000祭坛/大墓/祭祀/祭司/贵族/酋长/村社/供品；非“统一教权/神权集权”。

### trend
- **direction**: stable
- **evidence**: 约前3000祭坛/大墓/祭祀/祭司/贵族/酋长；二里头/夏商（后）。
- **valid_from**: -3000
- **valid_to**: -2300
- **sources**（1 项）

### 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **label**: 《良渚古城综合研究报告》；Chang 1983; Liu 2004
- **note**: 祭坛/大墓/祭祀/祭司/贵族/酋长/村社；考古/研究；争议。

## fact.liangzhu.war
- **id**: fact.liangzhu.war
- **region_id**: OZ-01
- **domain**: 龙山/城址/战争/竞争（后/条件性）
- **aspect**: 合
- **statement**: 约前2500后龙山/城址/黑陶/礼器/城壕/战争/防御/武器/酋长/贵族/聚落（条件性）；约前2300后良渚衰落/环境/洪水/战争/内部/争议（后）；约 -3000入场不生成。
- **evidence**: 《中国考古学·新石器时代卷》；Shelach 2015；条件性/后。
- **carrier**: 龙山/城址/酋长/贵族/聚落（条件性）
- **constraint**: 约前2500后（条件性）；约 -3000 false；评价争议；不写“战争必然/文明冲突/国家起源定论”。

### trend
- **direction**: worsening
- **evidence**: 约前2500后龙山/城址/战争（条件性）；约 -3000 false。
- **valid_from**: -2500
- **valid_to**: -1900
- **sources**（1 项）

### 《中国考古学·新石器时代卷》；Shelach 2015
- **label**: 《中国考古学·新石器时代卷》；Shelach 2015
- **note**: 龙山/城址/战争/防御；评价争议。

## fact.liangzhu.state
- **id**: fact.liangzhu.state
- **region_id**: OZ-01
- **domain**: 二里头/宫城/青铜/礼制/早期国家（后）
- **aspect**: 合
- **statement**: 约前1750—前1500二里头/宫城/青铜/礼制/早期国家/聚落/贵族/工匠（后/条件性）；约 -3000入场不生成；不是“夏朝已存在/最早的中国/集权起源定论/等级叙事”；评价争议。
- **evidence**: 《中国考古学·新石器时代卷》；许宏 2009；Shelach 2015；条件性/后。
- **carrier**: 二里头/宫城/贵族/礼制（后）
- **constraint**: 约前1750—前1500（后）；约 -3000 false；评价争议；不写“夏朝已存在/集权起源定论”。

### trend
- **direction**: improving
- **evidence**: 约前1750—前1500二里头（后）；约 -3000 false。
- **valid_from**: -1750
- **valid_to**: -1500
- **sources**（1 项）

### 《中国考古学·新石器时代卷》；许宏 2009；Shelach 2015
- **label**: 《中国考古学·新石器时代卷》；许宏 2009；Shelach 2015
- **note**: 二里头/宫城/青铜/礼制/夏朝争议；评价争议。
- **registers**（2 项）

## registers
- **region**: OZ-01
- **register**: paddy_grain
- **value**: 0
- **unit**: 石（稻作/贡赋，试点估算）
- **year**: -3000
- **basis**: 约前3000良渚/龙山稻作/稻田/村社/贡赋/劳力/工程；良渚/龙山具体产量/贡赋/人口无确数；本包以领域量/试点估算表示，不伪造精确数字。
- **note**: 初始0；规则执行/结算后按试点估算增加，待校准；不显示为排名/分数。

## registers
- **region**: OZ-01
- **register**: jade_objects
- **value**: 0
- **unit**: 件（玉器/礼器，试点估算）
- **year**: -3000
- **basis**: 约前3000良渚/龙山玉器/玉琮/璧/钺/神徽/礼器/玉料/玉工；具体数量无确数；本包以领域量/试点估算表示，不伪造精确数字。
- **note**: 初始0；规则执行/结算后按试点估算增加，待校准；不显示为排名/分数。
- **flows**（2 项）

## flow.liangzhu.rice
- **id**: flow.liangzhu.rice
- **region**: OZ-01
- **register**: paddy_grain
- **op**: add
- **value**: 150
- **unit**: 石（稻作/贡赋，试点估算）
- **requires**: fact.liangzhu.rice；fact.liangzhu.hydraulic
- **startYear**: -3000
- **endYear**: -2300
- **note**: 以稻作/稻田/村社/聚落/贡赋/劳力/工程为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《良渚古城综合研究报告》；Liu 2004

## flow.liangzhu.jade
- **id**: flow.liangzhu.jade
- **region**: OZ-01
- **register**: jade_objects
- **op**: add
- **value**: 8
- **unit**: 件（玉器/礼器，试点估算）
- **requires**: fact.liangzhu.jade；fact.liangzhu.ritual
- **startYear**: -3000
- **endYear**: -2300
- **note**: 以玉料/玉工/玉器/玉琮/璧/钺/神徽/祭坛/大墓/交换/贡赋为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《良渚古城综合研究报告》；Chang 1983；Liu 2004
