# 商周 · seat.east-asia-core.shang-zhou

- 编号：seat.east-asia-core.shang-zhou
- 入局年：-1250
- 起始年：-1250；主盘终年 1900
- 该席全部可入局年（号表）：-1250 / -1046（本文件为其中 -1250 年）
- 来源条数：6
- 原文字数（汉字，含全部字段）：约 24,108
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.shang-zhou
- **dossier_ref**: dossier.east-asia-core.shang-zhou
- **area_era_ref**: OZ-01-B1
- **start_year**: -1250
- **entry_year**: -1250
- **entry_period**: E1

## arena
- **forums**（3 项）

### venue.shangzhou.court
- **id**: venue.shangzhou.court
- **name**: 王廷/宗庙（商王—贞人—贵族）
- **note**: 商王/王室/贞人/贵族；祭祀、占卜、征伐、贡赋；内服外服。

### venue.shangzhou.shrine
- **id**: venue.shangzhou.shrine
- **name**: 宗庙/祭祀—占卜场所（上帝/祖先/甲骨）
- **note**: 祭上帝/先公先王；占卜/甲骨；青铜礼器；王权—神权。

### venue.shangzhou.fang
- **id**: venue.shangzhou.fang
- **name**: 方国/邑—田猎/征伐（外服）
- **note**: 方国/侯/伯/甸/男/卫；贡纳/征伐/田猎/盟誓；羌/土方/鬼方等。
- **vetoes**（2 项）

### vetoes
- **who**: 商王/王室/贞人/贵族
- **note**: 王权/祭祀/占卜/贵族；王位继承/内部冲突（条件性）。

### vetoes
- **who**: 方国/羌/土方/鬼方（外部/条件性）
- **note**: 方国叛服/战争；周/羌/戎（后续）；不是“商=统一帝国”。
- **ruling_coalition**（5 项）

## 商王/王室（王畿）
- **name**: 商王/王室（王畿）
- **role**: 王权/祭祀/占卜/征伐/贡赋；武丁等（人物细节留 W6）

## 贞人/巫/史（占卜—祭祀—记事）
- **name**: 贞人/巫/史（占卜—祭祀—记事）
- **role**: 甲骨占卜/祭仪/历法/王事记录；王权—神权

## 贵族/妇子/臣/邑君
- **name**: 贵族/妇子/臣/邑君
- **role**: 王畿/邑/族/臣属；青铜礼器/祭祀/田猎/贡纳

## 方国/侯/伯/甸/男/卫
- **name**: 方国/侯/伯/甸/男/卫
- **role**: 外服方国/首领；贡纳/征伐/盟誓/叛服

## 众/邑人/羌/人牲/奴隶
- **name**: 众/邑人/羌/人牲/奴隶
- **role**: 农耕/劳役/兵役/战俘/人祭/殉葬
- **initial_goal_cluster_refs**: goal.shangzhou.order
- **initial_current_refs**: current.shangzhou.ancestor-cult；current.shangzhou.fang-order
- **in_force_policies**: clause.shangzhou.fang
- **actor_refs**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility；actor.shangzhou.fang；actor.shangzhou.commoners

## entry_card
- **who_rules**: 商王（武丁前后，约前1250，王畿/殷）与王室/贞人/贵族；以祭祀/占卜/青铜礼器/方国—内服外服统合；周/羌等方国并立。
- **promise**: 率民以事神：祭上帝/先公先王、占卜王事/年成/战争；以王畿—方国贡纳/征伐/田猎维持秩序；实际有众/邑人/羌/人牲/奴隶的劳役/兵役/人祭负担。
- **who_waits_for_failure**: 方国/羌/土方/鬼方/周（后续）；贵族/贞人/王位竞争者；众/邑人/人牲/奴隶；周—礼乐/天命（-1046后条件）。
- **debts**: 对上帝/祖先的祭祀/占卜/青铜礼器/人牲承诺；对方国/侯伯的盟誓/征伐/贡纳安排；对贵族/贞人/邑君的田邑/礼器/祭祀权；对众/邑人的劳役/兵役/农耕安排
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.shangzhou.oracle
- **note**: 王事/年成/战争/祭祀皆需占卜；贞人/甲骨/祭仪/青铜礼器；占卜结果/王权/贵族/方国；甲骨/祭祀不能直接解决贡赋/战争/农业。

### bottlenecks
- **fact**: fact.shangzhou.fang
- **note**: 商仅王畿/内服外服；方国/羌/土方/鬼方/周并立；贡纳/征伐/盟誓/叛服；战争/俘虏/人牲/贡赋；不是统一帝国。

### bottlenecks
- **fact**: fact.shangzhou.human-sacrifice
- **note**: 人祭/人牲/殉葬（羌/战俘/奴隶）；甲骨/殷墟祭祀坑；众/邑人/羌/奴隶承担；贵族/王权/祭祀；不是“进步/落后”的等级叙事本质。
- **undercurrents**: 上帝—祖先—王权（率民以事神）；占卜—贞人—甲骨；方国—内服外服—贡纳/征伐；青铜礼器—祭祀—贵族；人祭/人牲/殉葬；周—礼乐/天命（-1046后候选）
- **paths**: 祭祀/占卜/青铜礼器/宗庙；王畿—方国贡纳/征伐/田猎/盟誓；青铜/玉/贝/龟甲/马/羌/俘虏/工匠；周—礼乐/宗法/天命—德（-1046后）
- **regions**: OZ-01；SR-01-01
- **world_mode**: historical_mixed

## horizon
- **start_year**: -1250
- **end_year**: -1046
- **label**: 晚商（约前1250—前1046）
- **note**: W4 入场为晚商武丁前后；周—礼乐/宗法/天命—德/封建/册命为 -1046 后条件；具体王世/人物/年代留 W6。

## visibility
- **default**: court
- **note**: 商王/贞人/贵族/方国；甲骨/青铜铭文/祭祀；众/邑人/羌/人牲/奴隶/女性多无自述，经甲骨/考古/后世文献推断。
- **composite_note**: 真实政体/考古/甲骨为主：晚商王畿/贞人/占卜/青铜礼器/方国/人祭；入场卡“承诺/瓶颈/潜流”为据甲骨/考古/后世文献重建的复合处境，不是商王/贞人原话；王世/年代/甲骨/人牲数量有争议，以约数/争议标注。
- **evidence**（3 项）

## ev.shangzhou.1250
- **id**: ev.shangzhou.1250
- **statement**: 约前1250年晚商（武丁前后）；王畿/殷墟；甲骨占卜/青铜礼器/宗庙/人祭/殉葬；方国/侯伯/羌/土方/鬼方/周并立；周—礼乐/天命—德（-1046后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》/《史记·殷本纪》；Keightley, The Ancestral Landscape；Li Feng, Early China；Chang, Shang Civilization
- **date**: -1250
- **place**: 殷/王畿（今安阳一带）
- **uncertain**: 商王世/绝对年代（夏商周断代工程/学界有争议）；甲骨/人牲数量/性质有争议；周/先周关系在 -1250 尚未灭商。

## ev.shangzhou.oracle
- **id**: ev.shangzhou.oracle
- **statement**: 甲骨卜辞记祭祀/王事/年成/战争/风雨/疾病/田猎；贞人/王/贵族；甲骨/青铜礼器/人祭/殉葬；殷墟/王畿/方国；不是“无文字/无国家”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980；Allan, The Shape of the Turtle
- **uncertain**: 甲骨释读/占卜/祭祀/王权解释有争议；卜辞不等于全部历史。

## ev.shangzhou.composite
- **id**: ev.shangzhou.composite
- **statement**: 入场卡“承诺/瓶颈/潜流”为据甲骨/考古/后世文献重建的复合处境；非商王/贞人原话。
- **evidence_status**: composite
- **source_refs**: Keightley 2000；Li Feng 2013；Chang 1980
- **disputes**（3 项）

## dispute.shangzhou.chronology
- **id**: dispute.shangzhou.chronology
- **question**: 商王世/绝对年代与 -1250 的对应？
- **positions**: 传统王世/甲骨分期/AMS 测年/夏商周断代工程有争议；-1250 约当武丁前后（不同表有差异）。
- **note**: 本包用“约前1250/武丁前后”并标争议；不写具体王年/人物细节。

## dispute.shangzhou.sacrifice
- **id**: dispute.shangzhou.sacrifice
- **question**: 人祭/人牲/殉葬的规模与性质？
- **positions**: 甲骨/殷墟祭祀坑/甲骨文载人牲/羌/战俘/奴隶；数量/频率/解释（宗教/政治/恐怖）有争议；不能浪漫化/本质化。
- **note**: 本包写人祭/人牲/承担者/考古/甲骨，不写“商=野蛮”或以猎奇数字替代。

## dispute.shangzhou.zhou
- **id**: dispute.shangzhou.zhou
- **question**: 商周关系/周—礼乐/天命何时形成？
- **positions**: 先周/周方国在商晚期已存在；灭商（-1046）/西周礼乐/宗法/天命—德/封建/册命为 -1046 后；具体年代/关系有争议。
- **note**: -1250 不写周制已存在；周为后续候选/模板。

## composite_mark
- **type**: mixed
- **reason**: 真实商王/考古/甲骨为主；入场处境、部分行动者边界与“众/邑人/人牲”概括为据证复合；不虚构商王/贞人。
- **attested_part**: 晚商王畿/殷墟、甲骨占卜/贞人、青铜礼器/宗庙/人祭/殉葬、方国/内服外服、周—礼乐/天命（-1046后）。
- **composite_part**: 入场卡；王世/甲骨/人牲/贡赋数字估算；众/邑人/女性/人牲自述为推断。
- **source_confidence**: medium
- **notes**: W4 席位包；本 pack 取 -1250 商；周/礼乐/宗法/天命—德/封建/册命为 -1046 后条件；goalClusters 用 W0 单 claim 顶层；criteria 含结构化 test；objects.flows/currentCandidates 供 W4 规则。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.shang-zhou

## names
- **endonym**: 商（大邑商；晚商约前1250—前1046）
- **exonyms**: 殷；商；Yin-Shang；Shang；殷墟（晚商都城遗址，今安阳）
- **period**: 约前1250—前1046（晚商）；周—礼乐/宗法/天命—德（前1046后）为本席后续条件

## composite_mark
- **type**: mixed
- **reason**: 真实商王/考古/甲骨为主；入场处境、部分行动者边界与“众/邑人/人牲”概括为据证复合；不虚构统治者。
- **attested_part**: 晚商王畿/殷墟、甲骨/贞人、青铜礼器/宗庙/人祭/殉葬、方国/内服外服、周—礼乐/天命（-1046后）。
- **composite_part**: 入场卡；王世/甲骨/人牲/贡赋数估算；众/邑人/女性/人牲自述为推断。
- **real_name_status**: attested
- **composite_provenance**: 据《甲骨文合集》《史记·殷本纪》及考古（殷墟/妇好墓/祭祀坑）与现代研究（Keightley、Li Feng、Chang、Allan、Bagley）；入场处境复合由这些材料重建；数字/年代争议见 disputes。
- **basis**: earth-historical
- **fictionalization_note**: 无虚构人物；不写未核实对话/心理；不写死具体王/贞人/妇子名单，以集体行动者/职务/群体为主；众/邑人/羌/人牲/女性以甲骨/考古/推断与承担者方式写入，不猎奇/不浪漫化。
- **region_refs**: OZ-01；SR-01-01
- **production_facts**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle；fact.shangzhou.fang；fact.shangzhou.bronze；fact.shangzhou.human-sacrifice；fact.shangzhou.zhou-conquest
- **relation_instances**: relation.shangzhou.cult-king；relation.shangzhou.fang-tribute；relation.shangzhou.commoner
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **actor_refs**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility；actor.shangzhou.fang；actor.shangzhou.commoners
- **institution_refs**: institution.shangzhou.court-rites；institution.shangzhou.fang-order；institution.shangzhou.bronze-workshop
- **internal_differences**（4 项）

## internal_differences
- **cleavage**: 商王/王室/贞人/贵族 vs 方国/侯伯/羌/土方/鬼方/周（条件性）
- **note**: 王畿/内服/外服；方国贡纳/征伐/盟誓/叛服；周/羌/土方/鬼方；不是“商=统一帝国”，也不是“方国=部落”。
- **evidence**: 甲骨/殷墟/《史记》；Keightley/Li Feng。

## internal_differences
- **cleavage**: 王畿/邑/族/臣 vs 众/邑人/羌/人牲/奴隶/女性
- **note**: 众/邑人/羌/战俘/奴隶/人牲承担农耕/劳役/兵役/祭祀/殉葬；贵族/贞人/王权；甲骨/考古/后世文献；女性（妇好等）有例外/贵族女性，但多数无自述。
- **evidence**: 甲骨/殷墟/妇好墓/祭祀坑；Keightley/Chang。

## internal_differences
- **cleavage**: 青铜礼器/占卜/祭祀 vs 农业/贡赋/战争/田猎
- **note**: 青铜/玉/贝/龟甲/马/工匠/羌/俘虏；祭祀/占卜/王权—神权；贡纳/征伐/田猎/邑/田；不是“只知祭祀/无经济”。
- **evidence**: 甲骨/殷墟/青铜器/作坊；Chang/Li Feng。

## internal_differences
- **cleavage**: 晚商/周—礼乐/天命/封建（-1046后）
- **note**: -1250 周/先周方国尚存；-1046 牧野/周革殷命/天命—德/宗法/封建/礼乐/册命/国人/诸侯；不是 -1250 已发生；西周也有内外服/方国/青铜/人祭延续/变化。
- **evidence**: 《史记·周本纪》/《尚书》/青铜铭文/考古；Li Feng。
- **conflicts**（3 项）

## conflict.shangzhou.fang
- **id**: conflict.shangzhou.fang
- **when**: 约前1250起
- **between**: 商/王畿 vs 方国/羌/土方/鬼方/周（条件性）
- **issue**: 方国贡纳/征伐/盟誓/叛服；战争/俘虏/人牲/田猎；王畿—方国；周—商关系（后）。
- **outcome**: 商/方国并立/战争/贡纳/人牲；周后期灭商（-1046后）；不是“单一集权王朝/族群战争”的叙事。
- **evidence_status**: attested
- **note**: 甲骨/殷墟/《史记》；具体战争/年代/方国归属有争议。

## conflict.shangzhou.court
- **id**: conflict.shangzhou.court
- **when**: 晚商（约前1250—前1046）
- **between**: 商王/王室 vs 贞人/贵族/王子/方国
- **issue**: 王位/祭祀/占卜/田邑/征伐/贡纳；贵族/贞人/王权；帝辛/周（后）；人祭/人牲；内部冲突。
- **outcome**: 王权/贵族/贞人/方国张力；周革殷命（-1046后）；不是“东方专制/稳定”。
- **evidence_status**: debated
- **note**: 甲骨/后世文献；商末王/贵族/内部冲突细节有争议；本包不写具体人物。

## conflict.shangzhou.sacrifice
- **id**: conflict.shangzhou.sacrifice
- **when**: 晚商（持续）
- **between**: 王/贵族/贞人 vs 羌/战俘/奴隶/人牲
- **issue**: 祭祀/占卜/人牲/殉葬；战争/俘虏；羌/人/牲畜；甲骨/殷墟祭祀坑；人牲/奴隶/众/邑人。
- **outcome**: 人祭/人牲/殉葬；众/邑人/羌/奴隶承担；王/贵族/贞人/祭祀；不是“进步/落后”的等级叙事本质。
- **evidence_status**: attested
- **note**: 甲骨/殷墟；规模/性质/解释有争议；本包不猎奇数字。
- **external_links**（4 项）

## 周/先周—西土（后续）
- **ref**: OZ-01
- **name**: 周/先周—西土（后续）
- **note**: 先周/周方国在商晚期已存；-1046牧野/周革殷命/礼乐/天命/宗法/封建；后续条件。

## 方国/羌/土方/鬼方/草原/西北
- **ref**: OZ-03
- **name**: 方国/羌/土方/鬼方/草原/西北
- **note**: 羌/土方/鬼方/方国；马/玉/青铜/俘虏/贡纳；甲骨/战争。

## 欧亚丝路—草原商道（前身）
- **ref**: NET-02
- **name**: 欧亚丝路—草原商道（前身）
- **note**: 玉/贝/铜/马/龟甲/青铜/商贸（长时段；非“丝绸之路”已存在）。

## 知识—技术传播带
- **ref**: NET-11
- **name**: 知识—技术传播带
- **note**: 青铜冶铸/甲骨/文字/马车/占卜/农业；商—方国—草原—中亚。
- **succession_graph**（2 项）

## succession_graph
- **from**: 晚商
- **to**: 西周
- **year**: -1046
- **type**: 征服/易姓
- **note**: -1046（传统/学界约）牧野之战/周革殷命；周—天命—德/宗法/封建/礼乐/册命/国人；商人/贵族/方国/遗民/人祭变化。
- **condition**: 周/先周/羌/方国/商内部/帝辛；不是“商周=连续体”。

## succession_graph
- **from**: 西周
- **to**: 东周/春秋
- **year**: -771
- **type**: 外患/东迁
- **note**: -771犬戎/镐京/平王东迁/春秋；礼崩/诸侯/争霸；周—礼乐/宗法/封建变化（后续，本席不展开）。
- **condition**: 西周/犬戎/诸侯/礼制/宗法；后续。
- **seat_refs**: seat.east-asia-core.shang-zhou
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B1（-1250起）
- **current_ref**: current.shangzhou.ancestor-cult
- **note**: 上帝—祖先—王权（率民以事神）：-1250晚商；占卜/祭祀/青铜礼器/贞人/王权；后周—天命—德/礼乐（-1046后）。

## currents_by_era
- **era**: B1（-1250起）
- **current_ref**: current.shangzhou.fang-order
- **note**: 方国—贡纳—征伐（内服外服）：-1250商—方国/羌/土方/鬼方/周；贡纳/征伐/盟誓；后周—封建/册命（-1046后）。

## currents_by_era
- **era**: B2（-1046后）
- **candidate_ref**: current.shangzhou.zhou-mandate
- **note**: 周—礼乐/宗法/天命—德：候选；条件 fact.shangzhou.zhou-conquest=false（-1250入场不生成）；-1046后。
- **sources**（6 项）

## 《甲骨文合集》（郭沫若主编；中华书局）
- **label**: 《甲骨文合集》（郭沫若主编；中华书局）
- **type**: primary
- **note**: 殷墟甲骨卜辞；占卜/祭祀/王事/年成/战争/方国；甲骨/贞人/商王视角。；成书/年代待考；W11 书目补全

## 《史记·殷本纪》《史记·周本纪》；《尚书》
- **label**: 《史记·殷本纪》《史记·周本纪》；《尚书》
- **type**: primary
- **note**: 商王世/商周关系/周革殷命；汉代史家/周人视角；非同时甲骨。；成书/年代待考；W11 书目补全

## David N. Keightley, The Ancestral Landscape: Time, Space, and Community in Late Shang China (ca. 1200–1045 B.C.) (Institute of East Asian Studies, 2000)
- **label**: David N. Keightley, The Ancestral Landscape: Time, Space, and Community in Late Shang China (ca. 1200–1045 B.C.) (Institute of East Asian Studies, 2000)
- **type**: secondary
- **note**: 甲骨/占卜/祖先/商王/时空/宇宙观；甲骨学研究。

## Li Feng, Early China: A Social and Cultural History (Cambridge University Press, 2013)
- **label**: Li Feng, Early China: A Social and Cultural History (Cambridge University Press, 2013)
- **type**: secondary
- **note**: 商/周/青铜/考古/社会/商周变革。

## Kwang-chih Chang, Shang Civilization (Yale University Press, 1980)
- **label**: Kwang-chih Chang, Shang Civilization (Yale University Press, 1980)
- **type**: secondary
- **note**: 商考古/王畿/青铜/祭祀/方国；考古学综合（部分观点有争议）。

## Sarah Allan, The Shape of the Turtle: Myth, Art, and Cosmos in Early China (SUNY Press, 1991)
- **label**: Sarah Allan, The Shape of the Turtle: Myth, Art, and Cosmos in Early China (SUNY Press, 1991)
- **type**: secondary
- **note**: 商神话/青铜/宇宙观/龟/占卜；解释性研究。
- **evidence**（4 项）

## ev.shangzhou.dossier.1250
- **id**: ev.shangzhou.dossier.1250
- **statement**: 约前1250晚商（武丁前后）；王畿/殷墟；甲骨/贞人/青铜礼器/宗庙/人祭/殉葬；方国/侯伯/羌/土方/鬼方/周并立；周—礼乐/天命（-1046后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Li Feng 2013；Chang 1980
- **uncertain**: 商王世/绝对年代/王世对应有争议；甲骨/人牲数量/性质有争议。

## ev.shangzhou.dossier.sacrifice
- **id**: ev.shangzhou.dossier.sacrifice
- **statement**: 甲骨/殷墟祭祀坑/妇好墓/青铜器载人祭/人牲/殉葬/战争/俘虏/羌/奴隶；王/贵族/贞人/祭祀；众/邑人/羌/人牲承担。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980
- **uncertain**: 人祭/人牲/殉葬规模/频率/解释有争议；本包不写具体数字/不猎奇。

## ev.shangzhou.dossier.zhou
- **id**: ev.shangzhou.dossier.zhou
- **statement**: 先周/周方国在商晚期已存；-1046牧野/周革殷命/天命—德/宗法/封建/礼乐/册命/国人；为 -1250 后条件，不写成商已有。
- **evidence_status**: debated
- **source_refs**: 《史记·周本纪》/《尚书》；Li Feng 2013
- **uncertain**: 灭商年代（-1046 等）/周制/礼乐/封建/册命年代/内容有争议。

## ev.shangzhou.dossier.composite
- **id**: ev.shangzhou.dossier.composite
- **statement**: dossier 的“内部差异/冲突/Silences”为据甲骨/考古/后世文献的分析概括；部分王世/数字/基层/女性/人牲表述为推断/复合。
- **evidence_status**: composite
- **source_refs**: Keightley 2000；Li Feng 2013
- **disputes**（3 项）

## dispute.shangzhou.dossier.chronology
- **id**: dispute.shangzhou.dossier.chronology
- **question**: 商王世/绝对年代/-1250 对应？
- **positions**: 传统王世/甲骨分期/AMS/断代工程有争议；-1250 约当武丁前后。
- **note**: 本包以约数/武丁前后并标争议。

## dispute.shangzhou.dossier.sacrifice
- **id**: dispute.shangzhou.dossier.sacrifice
- **question**: 人祭/人牲/殉葬规模/性质？
- **positions**: 甲骨/殷墟/祭祀坑；数量/频率/宗教/政治/恐怖解释有争议；不猎奇/不本质化。
- **note**: 本包写承担者/考古/甲骨，不写数字。

## dispute.shangzhou.dossier.zhou
- **id**: dispute.shangzhou.dossier.zhou
- **question**: 商周关系/周制/天命—德/封建/礼乐年代？
- **positions**: 先周/周方国；-1046灭商；西周礼乐/宗法/天命—德/封建/册命；年代/内容/“封建”含义有争议。
- **note**: -1250 不写周制已存在；周为后续候选/模板。
- **source_confidence**: medium
- **recorded_by**（3 项）

## recorded_by
- **who**: 商王/贞人/史（甲骨/青铜铭文）
- **perspective**: 商王/王室/贞人视角；占卜/祭祀/王事/战争；方国/羌/众/人牲/女性多无自述。

## recorded_by
- **who**: 周/汉史官（《尚书》《史记》）
- **perspective**: 周人/汉代史家；对商/纣/人祭/天命有立场；非同时记录。

## recorded_by
- **who**: 现代考古/甲骨/青铜/科技考古研究者
- **perspective**: 殷墟/甲骨/青铜/人骨/祭祀坑/科技分析；对年代/人祭/社会有争论。
- **silences**（3 项）

## silences
- **who**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **what**: 农耕/劳役/兵役/战争/俘虏/人祭/殉葬/家内/生育的亲历
- **why**: 甲骨/青铜/后世文献多经商王/贞人/贵族/周人记录；众/邑人/羌/人牲/女性/儿童无自述；考古人骨亦不能还原个体。
- **evidence_status**: inferred
- **recorded_by**: 《甲骨文合集》；《史记》；殷墟考古
- **perspective**: 商王/贞人/周人史官/现代考古
- **note**: 本包以 relation/outcome/actor 保留其承担/人祭/劳役，不写成单纯数字/背景。

## silences
- **who**: 方国/羌/土方/鬼方/周（条件性）/边地人群
- **what**: 战争/贡纳/盟誓/叛服/俘虏/迁徙/人牲
- **why**: 多经商甲骨/后世周人记载；方国自身记录少；周/羌/土方/鬼方自述少。
- **evidence_status**: debated
- **recorded_by**: 《甲骨文合集》；《史记》
- **perspective**: 商王/周人史官
- **note**: 本包避免“商=文明/方国=野蛮”本质化；方国/羌/周有自己的政治/社会。

## silences
- **who**: 被周—礼乐/天命/封建叙事边缘化的商人/遗民/女性/人牲/奴隶（-1046后）
- **what**: 遗民/迁徙/身份/记忆/人祭变化
- **why**: 周/汉文献多经周人/史官；商人/遗民/女性/人牲/奴隶自述少。
- **evidence_status**: debated
- **recorded_by**: 《尚书》/《史记》/青铜铭文
- **perspective**: 周人/汉代史官
- **note**: 本包不把“周革殷命=进步/解放”单线；周制为后续。
- **silences_note**: 沉默源于史料结构与记录者立场，非“无历史”；本包用制度/推断/承担者方式补足。
- **counterfactual_marks**（2 项）

## counterfactual_marks
- **mark**: 不写“周制/礼乐/天命—德/封建在 -1250 已存在”或“商=野蛮/人祭=文明本质”：周为 -1046 后条件；商有青铜/文字/王权/方国/交换/农业；人祭须写承担者/争议。
- **status**: counterfactual

## counterfactual_marks
- **mark**: 不写“周革殷命=必然进步/解放”或“商=东方专制”：商周有内部差异/冲突/延续/变化；周/商人/遗民/女性/人牲/奴隶承担不同。
- **status**: counterfactual
- **must_not_collapse**: 不能把商写成“无文字/无国家/部落”或“只知祭祀/野蛮”：甲骨/青铜/王畿/方国/贡纳/战争/农业/手工业/交换。；不能把周—礼乐/宗法/天命—德/封建/册命/国人写成 -1250 商已存在；它们是 -1046 后条件/候选/模板。；不能把人祭/人牲/殉葬浪漫化/猎奇化/本质化：写羌/战俘/奴隶/众/女性/儿童的承担，甲骨/考古证据与争议；不写“商=文明/野蛮”等级。；不能把商—方国/羌/土方/鬼方/周写成“统一帝国/单一民族/文明 vs 野蛮”；方国/羌/周有自己的政治/社会/记录。；不能把商王/贞人/贵族写成“全知/全能/无冲突”；王位/祭祀/占卜/贡纳/方国/贵族/内部冲突。；不能把“青铜/甲骨/王权”当无代价：众/邑人/羌/人牲/奴隶/女性/儿童承担劳役/兵役/人祭/殉葬。
- **key_debates**（4 项）

## key_debates
- **debate**: 商王世/绝对年代/-1250
- **positions**: 传统/甲骨分期/AMS/断代工程；-1250 约武丁前后；有争议。

## key_debates
- **debate**: 人祭/人牲/殉葬规模与解释
- **positions**: 甲骨/殷墟/祭祀坑；数量/频率/宗教/政治/恐怖解释；不猎奇/不本质化。

## key_debates
- **debate**: 商周关系/周制年代/“封建”含义
- **positions**: -1046 灭商/西周礼乐/宗法/天命—德/封建/册命/国人；年代/内容/“封建”有争议。

## key_debates
- **debate**: 甲骨/青铜/考古与文献的关系
- **positions**: 甲骨/考古/后世文献；商王/贞人/周人/汉代史官立场；不能把卜辞/周文献当全部历史。
- **sensitivity_notes**: 人祭/人牲/殉葬/战争/俘虏/奴隶：甲骨/殷墟/祭祀坑有载；本包保留承担者/两档叙述与争议，不猎奇/不浪漫化/不本质化。；女性/儿童/众/邑人/羌/人牲/奴隶自述少；本包标明沉默/视角；不把“妇好”等例外当普遍。；商—方国/羌/土方/鬼方/周战争/人牲：避免“文明/野蛮/民族优劣”本质化；不写“商=残暴/周=解放”单线。；避免“商=东方专制/奴隶社会/原始”等五阶段/东方主义标签；不把甲骨当“迷信”。；周—礼乐/天命—德/封建为 -1046 后；不提前到 -1250；不把周制当“进步/现代”目的论。
- **avoid_list**: “商=野蛮/残暴/人祭文明/原始/奴隶社会/东方专制”；“商=统一帝国/单一民族/无文字/无国家/部落”；“周—礼乐/宗法/天命/封建在 -1250 已存在”；“周革殷命=必然进步/解放/文明取代野蛮”；“人祭/人牲”奇观化/数字猎奇/本质化；把现代“民族/宗教/意识形态/封建/阶级”倒投到 -1250—前1046；把方国/羌/土方/鬼方/周只当背景/野蛮/数字
- **notes**: W4 席位档案；真实为主、复合标注；人物细节与史实核验留 W6。

## 世界对象（objects：人物/制度/思潮/政策/事件等）


## conditions
- **fact.shangzhou.ancestor-cult**: 是
- **fact.shangzhou.oracle**: 是
- **fact.shangzhou.fang**: 是
- **fact.shangzhou.bronze**: 是
- **fact.shangzhou.human-sacrifice**: 是
- **fact.shangzhou.zhou-conquest**: 否
- **actors**（5 项）

## actor.shangzhou.crown
- **id**: actor.shangzhou.crown
- **name**: 商王/王室（王畿/大邑商）
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.shangzhou.cult-king；relation.shangzhou.fang-tribute
- **identity**: 商王/王室/王畿/大邑商；约前1250武丁前后
- **org**: 王廷—宗庙—王畿—内服外服
- **resources**: 王权/王畿/邑/田；贞人/占卜/祭祀/甲骨；青铜礼器/工匠/作坊；方国/贡纳/征伐/田猎；人牲/众/邑人/奴隶

### organization
- **type**: 商王—王室—贞人/贵族—方国
- **reach**: 王畿/内服/外服方国；不是统一帝国
- **note**: 商王/王室/贞人/贵族/方国；王位/祭祀/占卜/征伐/贡纳；内部冲突/方国叛服。
- **channels**（4 项）

### 王廷/宗庙/祭祀/占卜
- **name**: 王廷/宗庙/祭祀/占卜

### 甲骨/贞人/王事
- **name**: 甲骨/贞人/王事

### 方国/征伐/田猎/贡纳
- **name**: 方国/征伐/田猎/贡纳

### 青铜礼器/邑/族
- **name**: 青铜礼器/邑/族
- **exit_options**: 王位继承/王子/贵族/贞人冲突；方国/羌/周/战争（后：-1046）；人祭/祭祀/占卜/王权危机
- **venues**: venue.shangzhou.court；venue.shangzhou.shrine；venue.shangzhou.fang
- **demands**: 上帝/祖先/祭祀/占卜/人牲；方国/贡纳/征伐/田猎/盟誓；王畿/邑/族/众/邑人/奴隶/工匠；青铜/玉/贝/龟甲/马
- **red_lines**: 不祭/不占/背叛祖先/上帝；方国叛/不贡/联周/羌（条件性）；王位/王室/贵族/贞人挑战；人牲/贡赋/征伐不足
- **posture**: 事神—王权—方国贡纳/征伐；王/贵族/贞人/方国博弈
- **alliances**: actor.shangzhou.diviners（占卜/祭祀）；actor.shangzhou.nobility（王畿/邑/族）；方国/侯伯（条件性）
- **rivals**: 方国/羌/土方/鬼方/周（条件性）；贵族/贞人/王子/王位竞争者；actor.shangzhou.commoners（逃亡/抵抗，条件性）
- **evidence**（1 项）

### ev.actor.shangzhou.crown
- **id**: ev.actor.shangzhou.crown
- **statement**: 约前1250晚商商王/王室/王畿/殷墟；甲骨占卜/祭祀/青铜礼器/宗庙；方国/内服外服/征伐；人祭/众/邑人/奴隶；周—礼乐/天命（-1046后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》/《史记·殷本纪》；Keightley 2000；Li Feng 2013；Chang 1980

## actor.shangzhou.diviners
- **id**: actor.shangzhou.diviners
- **name**: 贞人/巫/史（占卜—祭祀—记事）
- **archetype**: intermediary_executor；idea_knowledge_actor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.shangzhou.cult-king
- **identity**: 贞人/巫/史/占卜者；甲骨/祭仪/历法/王事记录
- **org**: 宗庙/王廷—贞人/巫/史—甲骨/祭仪
- **resources**: 甲骨/占卜/祭仪/历法/文字；宗庙/青铜礼器/祭祀权；王事/年成/战争/风雨/疾病/田猎记录；王/贵族/方国/众的关系

### organization
- **type**: 贞人/巫/史—宗庙/王廷
- **reach**: 王畿/王廷/宗庙/方国（占卜/祭祀/记事）
- **note**: 贞人/巫/史/占卜者；王权—神权；占卜/祭祀/甲骨；不是“独立教会/现代宗教”。
- **channels**（3 项）

### 甲骨/占卜/兆/卜辞
- **name**: 甲骨/占卜/兆/卜辞

### 宗庙/祭祀/祭仪
- **name**: 宗庙/祭祀/祭仪

### 历法/王事/记事/青铜铭文
- **name**: 历法/王事/记事/青铜铭文
- **exit_options**: 王/贵族/贞人冲突；占卜/祭祀/王权变化；周—礼乐/天命/占卜变化（-1046后）
- **venues**: venue.shangzhou.shrine；venue.shangzhou.court
- **demands**: 祭祀/占卜/甲骨/青铜礼器/宗庙；王/贵族/方国的支持/祭品/人牲；历法/文字/记事/王事；贞人/巫/史地位/资源
- **red_lines**: 不祭/不占/不敬祖先/上帝；王/贵族/方国挑战占卜/祭祀/贞人；甲骨/祭仪/青铜/人牲不足
- **posture**: 占卜/祭祀—王权—贞人/贵族/方国；条件性合作/竞争
- **alliances**: actor.shangzhou.crown；actor.shangzhou.nobility（祭祀/礼器/贵族）
- **rivals**: 王/贵族/王子（争权/占卜/祭祀）；方国/羌/周（条件性）；巫/贞人内部（条件性）
- **evidence**（1 项）

### ev.actor.shangzhou.diviners
- **id**: ev.actor.shangzhou.diviners
- **statement**: 甲骨卜辞/贞人/巫/史/占卜/祭祀/历法/王事；宗庙/青铜礼器/人牲；王权—神权；商王/贞人/贵族；不是“独立教会/现代宗教”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Allan 1991
- **uncertain**: 贞人/巫/史身份/占卜/祭祀解释有争议；本包不写具体人物/名单。

## actor.shangzhou.nobility
- **id**: actor.shangzhou.nobility
- **name**: 贵族/妇子/臣/邑君（王畿/邑/族）
- **archetype**: ruling_coalition；intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.shangzhou.cult-king；relation.shangzhou.commoner
- **identity**: 王畿/邑/族/臣/妇子/邑君/贵族
- **org**: 王廷—邑/族—臣/众/邑人
- **resources**: 邑/田/族/臣/众/邑人；青铜礼器/玉/墓葬/祭祀权；王畿/方国/朝觐/贡纳；武装/战车/田猎/征伐；奴隶/人牲/工匠

### organization
- **type**: 王畿/邑/族—贵族/邑君
- **reach**: 王畿/内服/邑/族；方国/外服（条件性）
- **note**: 贵族/邑君/妇子/臣；王/贞人/方国；内部冲突/王位/祭祀/田邑；不是“统一官僚”。
- **channels**（4 项）

### 王廷/朝觐/朝见
- **name**: 王廷/朝觐/朝见

### 邑/族/田/众/邑人
- **name**: 邑/族/田/众/邑人

### 青铜礼器/墓葬/祭祀
- **name**: 青铜礼器/墓葬/祭祀

### 征伐/田猎/战车
- **name**: 征伐/田猎/战车
- **exit_options**: 王位/贵族/贞人冲突；方国/周/战争（后：-1046）；王权削弱/邑/族/田/臣变化
- **venues**: venue.shangzhou.court；venue.shangzhou.fang
- **demands**: 邑/田/族/臣/众/邑人；青铜礼器/玉/墓葬/祭祀权；王/方国/朝觐/贡纳/征伐；奴隶/人牲/工匠/女人/子嗣
- **red_lines**: 王/贞人/其他贵族夺邑/田/臣/祭祀权；方国/羌/周/战争（后）；人牲/奴隶/众/邑人不足/逃亡
- **posture**: 王畿/邑/族—服从/竞争/合作—王权/贵族/方国
- **alliances**: actor.shangzhou.crown；actor.shangzhou.diviners（祭祀/礼器）
- **rivals**: 王/贞人/其他贵族/王子（争权）；方国/羌/周（条件性）；actor.shangzhou.commoners（劳役/兵役/抵抗）
- **evidence**（1 项）

### ev.actor.shangzhou.nobility
- **id**: ev.actor.shangzhou.nobility
- **statement**: 甲骨/殷墟/青铜器/墓葬/妇好墓/王畿/邑/族/臣/邑君/贵族/妇子；青铜礼器/祭祀/田/众/邑人/奴隶/人牲；王/贵族/贞人/方国；内部冲突。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Chang 1980；Keightley 2000；Li Feng 2013
- **uncertain**: 贵族/邑君/妇子/邑/族/田/臣/众/邑人/奴隶组织细节有争议；本包不写具体人物/数字。

## actor.shangzhou.fang
- **id**: actor.shangzhou.fang
- **name**: 方国/侯/伯/甸/男/卫（外服；羌/土方/鬼方/周等）
- **archetype**: intermediary_executor；ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.shangzhou.fang-tribute
- **identity**: 方国/侯/伯/甸/男/卫/方国首领；羌/土方/鬼方/周（条件性）
- **org**: 方国—邑—首领—族/众；外服
- **resources**: 方国/邑/田/族/众；贡纳/牲畜/贝/玉/马/俘虏；武装/田猎/征伐/盟誓；与商王/其他方国/羌/周关系；青铜/工匠/地方资源

### organization
- **type**: 方国/邑—首领—族/众
- **reach**: 王畿外围/外服；羌/土方/鬼方/周/其他方国
- **note**: 方国/侯伯/外服；贡纳/征伐/盟誓/叛服；不是“部落/统一帝国”；周/羌/土方/鬼方/商关系复杂。
- **channels**（3 项）

### 朝觐/贡纳/盟誓/征伐
- **name**: 朝觐/贡纳/盟誓/征伐

### 方国/邑/田/族/众
- **name**: 方国/邑/田/族/众

### 战争/俘虏/人牲/贸易/交换
- **name**: 战争/俘虏/人牲/贸易/交换
- **exit_options**: 叛服/战争/被征伐/迁/灭；联羌/周/其他方国（后）；贡纳/贸易/和亲?（商周无和亲?—skip）
- **venues**: venue.shangzhou.fang；venue.shangzhou.court
- **demands**: 方国/邑/田/族/众/自主；贡纳/贸易/盟誓/征伐/保护；青铜/玉/贝/马/铁? no—不写铁器；与商王/其他方国/羌/周关系
- **red_lines**: 商王征伐/夺邑/夺众/夺贡/人牲；方国/羌/周/战争/叛服/联敌；贡纳/贸易/交换受损/被征伐
- **posture**: 贡纳/盟誓—叛服/战争—商王/方国；条件性合作/抵抗
- **alliances**: 其他方国/羌/周（条件性）；商王/侯伯（条件性）
- **rivals**: actor.shangzhou.crown（征伐/贡纳/人牲）；其他方国/羌/土方/鬼方/周（竞争/战争）
- **evidence**（1 项）

### ev.actor.shangzhou.fang
- **id**: ev.actor.shangzhou.fang
- **statement**: 甲骨/殷墟载方国/侯/伯/甸/男/卫/羌/土方/鬼方/周；贡纳/征伐/盟誓/叛服/俘虏/人牲；周—礼乐/天命（-1046后）；不是“部落/统一帝国”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Li Feng 2013；Chang 1980
- **uncertain**: 方国/羌/土方/鬼方/周的地望/政治/关系/年代有争议；本包不写具体方国名单/人物。

## actor.shangzhou.commoners
- **id**: actor.shangzhou.commoners
- **name**: 众/邑人/羌/人牲/奴隶
- **archetype**: producer

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.shangzhou.commoner；relation.shangzhou.fang-tribute
- **identity**: 众/邑人/羌/战俘/人牲/奴隶/女性/儿童
- **org**: 邑/族/田/王/贵族/贞人
- **resources**: 劳力/农耕/兵役/劳役；邑/田/族/家/子女；羌/战俘/人牲/奴隶/身份；手工业/青铜/玉/骨/陶/纺织；口传/仪式/家族

### organization
- **type**: 邑/族/田—众/邑人—羌/人牲/奴隶
- **reach**: 王畿/邑/方国（被掳/贡纳/战争）；不是“自由农民/奴隶社会”单一
- **note**: 众/邑人/羌/人牲/奴隶/女性/儿童；劳役/兵役/农耕/人祭/殉葬；反抗/逃亡/被掳；自述无。
- **channels**（3 项）

### 邑/族/田/王/贵族/贞人
- **name**: 邑/族/田/王/贵族/贞人

### 劳役/兵役/农耕/人祭/殉葬
- **name**: 劳役/兵役/农耕/人祭/殉葬

### 战争/俘虏/贡纳/人牲
- **name**: 战争/俘虏/贡纳/人牲
- **exit_options**: 逃亡/反抗/被征伐/被掳；人牲/殉葬/奴隶/贡纳；周—礼乐/天命（-1046后：商人/遗民/众/奴隶变化）
- **venues**: venue.shangzhou.court（间接/被支配）；venue.shangzhou.shrine（人牲/祭祀，间接）
- **demands**: 田/邑/族/家/生存；免于战争/俘虏/人牲/殉葬/劳役/兵役；人牲/奴隶/众/邑人身份改善（条件性）；雨/年成/丰产/祖先/上帝（通过祭祀/占卜）
- **red_lines**: 被掳/人牲/殉葬/奴隶/战争；邑/田/族/家被夺/劳役/兵役过重；饥荒/雨/年成/疾病/死亡；人祭/奴隶/众/邑人被征伐/贡纳
- **posture**: 被支配—劳役/兵役/农耕/人祭—逃亡/反抗/被掳（条件性）
- **alliances**: 邑/族/家/众/邑人/奴隶（互助/条件性）
- **rivals**: actor.shangzhou.crown；actor.shangzhou.nobility；actor.shangzhou.diviners（人祭/祭祀）；方国/羌/周（战争/被掳/条件性）
- **evidence**（1 项）

### ev.actor.shangzhou.commoners
- **id**: ev.actor.shangzhou.commoners
- **statement**: 甲骨/殷墟/青铜铭文/考古载众/邑人/羌/战俘/人牲/奴隶/女性/儿童；农耕/劳役/兵役/人祭/殉葬；战争/俘虏/贡纳；无自述；周—礼乐/天命（-1046后）。
- **evidence_status**: inferred
- **source_refs**: 《甲骨文合集》；Chang 1980；Keightley 2000；Li Feng 2013
- **uncertain**: 众/邑人/羌/人牲/奴隶身份/规模/反抗/生活细节有争议；本包不写具体数字/不猎奇。
- **relations**（3 项）

## relation.shangzhou.cult-king
- **id**: relation.shangzhou.cult-king
- **region_id**: OZ-01
- **sector**: 祭祀—占卜—王权
- **type**: 商王/王室—贞人/贵族（祭祀/占卜/青铜礼器/王权）

### fields
- **possession_control**: 王权/王畿/宗庙/甲骨/青铜礼器/祭祀权；王/王室/贞人/贵族/邑君；祭祀/占卜/人牲/青铜；不是“独立教会/现代宗教”。
- **labor_coercion_consent**: 贞人/巫/史/王/贵族/工匠/众/邑人/人牲；占卜/祭祀/铸铜/劳役/人祭；王权—神权—贵族—众；共识/强制/恐惧/交换并存。
- **surplus_extraction**: 王畿/邑/田/贡纳/青铜/玉/贝/人牲/奴隶/工匠；王/贵族/贞人/祭祀/礼器；不是现代税收/财政。
- **exchange_credit_redistribution**: 青铜礼器/玉/贝/马/龟甲/牲畜/俘虏/贡纳/祭祀/宴飨；王—贵族—贞人—方国—工匠；交换/再分配/礼物。
- **membership_exit**: 王/王室/贞人/贵族/邑君/众/邑人/羌/人牲/奴隶/女性；身份由王/族/邑/战争/祭祀决定；逃亡/反抗/被掳/人牲；不是现代公民。
- **legitimation_opposition**: 上帝/祖先/占卜/王权/青铜礼器/祭祀/人牲正当化；反对来自王位/王子/贵族/贞人/方国/众/邑人/奴隶（条件性）；不是“自由/权利”。
- **terms**: 祭祀/占卜/甲骨/贞人；上帝/先公先王/祖先；青铜礼器/宗庙/人牲/殉葬；王畿/邑/族/臣/众/邑人；王位/王室/贵族/贞人

### predominance
- **status**: 主导（王权—祭祀/占卜）；方国/外服/众/邑人/人牲并存
- **basis**: 甲骨/殷墟/青铜器/宗庙；Keightley/Chang；不是“商=神权专制”单线。

### coexistence
- **with**: relation.shangzhou.fang-tribute / relation.shangzhou.commoner
- **mode**: 并存/互嵌（王权—方国—众/邑人—人牲）
- **reversal_paths**: 王位/贵族/贞人/王子冲突；占卜/祭祀/王权危机；方国叛/羌/周/战争（后：-1046）；周—礼乐/天命（后）
- **recent_changes**: 约前1250晚商武丁前后；甲骨/青铜/人祭/方国；-1046周革殷命（后）

### settlement
- **region**: OZ-01
- **register**: oracle_bones

#### rates
- **extraction**: 0.3
- **incentive**: 0.4
- **coercion**: 0.3
- **requires**: fact.shangzhou.oracle
- **note**: 期结算示意：占卜/祭祀/甲骨/王权—贞人/贵族的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（1 项）

### 《甲骨文合集》；Keightley 2000; Chang 1980
- **label**: 《甲骨文合集》；Keightley 2000; Chang 1980
- **note**: 占卜/祭祀/王权/贞人/甲骨；甲骨/考古/商王/贞人视角。

## relation.shangzhou.fang-tribute
- **id**: relation.shangzhou.fang-tribute
- **region_id**: OZ-01
- **sector**: 外服—贡纳—征伐
- **type**: 商王/王畿—方国/侯伯（贡纳/征伐/盟誓/叛服）

### fields
- **possession_control**: 商王/王畿/内服/外服方国；方国/侯伯/邑/田/族/众；贡纳/征伐/盟誓/叛服；不是“统一帝国/中央集权”。
- **labor_coercion_consent**: 方国/羌/土方/鬼方/周/众/邑人/战俘/人牲；贡纳/征伐/田猎/盟誓/俘虏；强制/交换/盟誓/叛服；不是“民族战争”。
- **surplus_extraction**: 贡纳/贝/玉/马/牲畜/俘虏/人牲/青铜/龟甲/方国特产；商王/贵族/贞人/方国/邑/众；战争/掠夺/贸易/交换。
- **exchange_credit_redistribution**: 贝/玉/青铜/马/龟甲/牲畜/俘虏/人牲/贡纳/宴飨/盟誓；王—方国—贵族—贞人；礼物/贡纳/再分配/交换。
- **membership_exit**: 商/王畿/内服/外服/方国/羌/土方/鬼方/周/侯伯；叛服/被征伐/迁/灭/联敌/朝觐；不是现代国家/民族/公民。
- **legitimation_opposition**: 商王/上帝/祖先/占卜/王权/贡纳/盟誓/征伐；反对来自方国叛/羌/周/战争/不贡/联敌；不是“自由/民族”。
- **terms**: 贡纳/贝/玉/马/牲畜/俘虏/人牲；方国/侯/伯/甸/男/卫/羌/土方/鬼方/周；征伐/田猎/盟誓/朝觐/叛服；王畿/内服/外服/邑；人牲/战俘/奴隶/贸易/交换

### predominance
- **status**: 主导（商—方国/外服）；王畿/内服/外服；方国叛服/贡纳/征伐；不是“统一帝国”
- **basis**: 甲骨/殷墟/《史记》；Li Feng/Chang。

### coexistence
- **with**: relation.shangzhou.cult-king / relation.shangzhou.commoner
- **mode**: 并存/互嵌（王权—方国—人牲/贡纳）
- **reversal_paths**: 方国叛/不贡/联敌/战争；商征伐/俘虏/人牲；周/羌/方国联合；-1046牧野/周革殷命（后）
- **recent_changes**: 约前1250晚商；方国/羌/土方/鬼方/周；贡纳/征伐；-1046周革殷命（后）

### settlement
- **region**: OZ-01
- **register**: tribute_goods

#### rates
- **extraction**: 0.4
- **incentive**: 0.3
- **coercion**: 0.3
- **requires**: fact.shangzhou.fang
- **note**: 期结算示意：贡纳/贝/玉/马/俘虏/人牲的提取—激励—强制组合；不是固定加成，数值为同区同期模拟估计（内部）。
- **sources**（1 项）

### 《甲骨文合集》；Li Feng 2013; Chang 1980
- **label**: 《甲骨文合集》；Li Feng 2013; Chang 1980
- **note**: 方国/贡纳/征伐/人牲/周；甲骨/商王/方国视角。

## relation.shangzhou.commoner
- **id**: relation.shangzhou.commoner
- **region_id**: OZ-01
- **sector**: 农业—劳役—兵役—人祭
- **type**: 王/贵族—众/邑人/羌/人牲/奴隶（劳役/兵役/人祭）

### fields
- **possession_control**: 王/贵族/邑君/贞人占有/支配邑/田/族/众/邑人/羌/人牲/奴隶；众/邑人/奴隶/女性/儿童；不是“自由小农/奴隶社会”单一。
- **labor_coercion_consent**: 众/邑人/羌/人牲/奴隶/女性/儿童承担农耕/劳役/兵役/铸铜/人祭/殉葬；强制/被掳/贡纳/家族/仪式；逃亡/反抗（条件性）；不是现代劳动关系。
- **surplus_extraction**: 邑/田/农耕/劳役/兵役/青铜/玉/贝/贡纳/人牲/奴隶；王/贵族/贞人/祭祀；众/邑人/羌/奴隶承担。
- **exchange_credit_redistribution**: 邑/田/贝/玉/青铜/牲畜/陶/骨/纺织/手工业；王/贵族/贞人/众/邑人/工匠；礼物/祭祀/再分配/交换。
- **membership_exit**: 众/邑人/羌/人牲/奴隶/女性/儿童；身份由王/族/邑/战争/祭祀决定；逃亡/被掳/人牲/殉葬/周—礼乐（后）；不是现代公民/阶级。
- **legitimation_opposition**: 上帝/祖先/占卜/王权/宗庙/祭祀/人牲正当化；反对来自逃亡/反抗/被掳/周—天命（后）；不是“自由/权利/阶级斗争”。
- **terms**: 众/邑人/羌/战俘/人牲/奴隶/女性/儿童；农耕/劳役/兵役/铸铜/纺织/人祭/殉葬；邑/田/族/家/臣；战争/俘虏/贡纳/人牲；周—天命—德（-1046后）

### predominance
- **status**: 并存（众/邑人/羌/人牲/奴隶）；王/贵族/贞人/邑/族；不是“奴隶社会”五阶段
- **basis**: 甲骨/殷墟/人骨/祭祀坑/青铜；Chang/Keightley；身份/规模有争议。

### coexistence
- **with**: relation.shangzhou.cult-king / relation.shangzhou.fang-tribute
- **mode**: 被支配/互嵌（劳役/兵役/人祭/贡纳）
- **reversal_paths**: 逃亡/反抗/被掳/人牲/殉葬/战争；周—礼乐/天命（-1046后）变化；不是“解放”单线
- **recent_changes**: 约前1250晚商；众/邑人/羌/人牲/奴隶；-1046周革殷命（后）
- **sources**（1 项）

### 《甲骨文合集》；Chang 1980; Keightley 2000; Li Feng 2013
- **label**: 《甲骨文合集》；Chang 1980; Keightley 2000; Li Feng 2013
- **note**: 众/邑人/羌/人牲/奴隶/人祭/殉葬；甲骨/考古/商王/贞人视角。
- **institutions**（3 项）

## institution.shangzhou.court-rites
- **id**: institution.shangzhou.court-rites
- **type**: 王廷—贞人—占卜/祭祀（王权—神权）
- **carrier**: 商王/王室/贞人/贵族
- **rules**: 商王/王室—贞人/巫/史—宗庙/占卜/甲骨/祭祀/青铜礼器；王权—神权。；祭上帝/先公先王/祖先；占卜王事/年成/战争/风雨/疾病/田猎；人牲/殉葬/祭品。；王位/王室/贵族/贞人/王子；内部冲突/占卜/祭祀/王权；不是“独立教会/现代宗教/神权专制”。
- **resources**: 王权/王畿/宗庙/甲骨/占卜；青铜礼器/玉/祭品/人牲；贞人/巫/史/贵族/邑君
- **venue_refs**: venue.shangzhou.court；venue.shangzhou.shrine
- **creation_conditions**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **evidence**（1 项）

### ev.inst.shangzhou.rites
- **id**: ev.inst.shangzhou.rites
- **statement**: 晚商王廷/宗庙/贞人/占卜/甲骨/祭祀/青铜礼器/人牲/殉葬；王权—神权；王/贵族/贞人/内部冲突；不是“独立教会/现代宗教”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980；Allan 1991
- **uncertain**: 占卜/祭祀/王权/贞人/人牲解释有争议；本包不写具体王/贞人。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 王/王室/贵族/贞人把持占卜/祭祀/青铜礼器/王权
- **who_benefits**: 商王/王室/贵族/贞人
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 甲骨/殷墟/青铜器
- **consequence**: 王权—神权/祭祀/礼器/人牲；众/邑人/羌/奴隶承担；周—天命（后）批评。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 商王以祭祀/占卜/青铜礼器/邑/田/臣收买/吸纳贵族/贞人/方国
- **who_benefits**: 商王/贵族/贞人/方国（条件性）
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 甲骨/青铜/殷墟
- **consequence**: 王权/贵族/贞人/方国合作；贡纳/人牲/劳役/战争；方国叛服。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 周—礼乐/天命—德/宗法/封建（-1046后）重释上帝/祖先/王权/祭祀/人牲
- **who_benefits**: 周王/周贵族/诸侯/国人（-1046后）
- **who_bears**: 商人/遗民/众/奴隶/女性/人牲（-1046后）
- **evidence**: 《尚书》/《史记》/西周青铜铭文
- **consequence**: 周—天命—德/礼乐/宗法/封建/册命；商人/遗民/人牲变化；不是“进步/解放”单线。
- **corruption**（1 项）

#### corruption
- **trigger**: 王位/王子/贵族/贞人/方国冲突；人牲/祭祀/战争/贡纳过度
- **who_benefits**: 王/贵族/贞人/方国/周
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童/商人
- **evidence**: 甲骨/《尚书》/《史记》
- **consequence**: 王权/贵族/方国冲突；周革殷命（-1046后）；商/周/人牲/奴隶/众/女性/儿童承担。

## institution.shangzhou.fang-order
- **id**: institution.shangzhou.fang-order
- **type**: 内服外服—方国—侯伯（贡纳/征伐/盟誓）
- **carrier**: 商王/王畿/贵族/方国/侯伯
- **rules**: 王畿/内服/外服；方国/侯/伯/甸/男/卫/羌/土方/鬼方/周；贡纳/征伐/田猎/盟誓/朝觐/叛服。；方国/邑/族/众；商王/贵族/方国首领；贡纳/贝/玉/马/俘虏/人牲；不是“统一帝国/中央集权”。；方国叛服/战争/联敌/周（后）；商王征伐/俘虏/人牲/贸易/交换；不是“民族/文明冲突”。
- **resources**: 王畿/方国/侯伯/邑/田/族/众；贡纳/贝/玉/马/牲畜/俘虏/人牲；武装/战车/田猎/征伐/盟誓；青铜/工匠/贸易/交换
- **venue_refs**: venue.shangzhou.fang；venue.shangzhou.court
- **creation_conditions**: fact.shangzhou.fang
- **evidence**（1 项）

### ev.inst.shangzhou.fang
- **id**: ev.inst.shangzhou.fang
- **statement**: 甲骨/殷墟/《史记》载内服外服/方国/侯伯/羌/土方/鬼方/周；贡纳/征伐/盟誓/叛服/俘虏/人牲；周—礼乐/天命（-1046后）；不是“统一帝国”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Li Feng 2013；Chang 1980
- **uncertain**: 方国/地望/关系/年代有争议；本包不写具体方国名单。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 方国/侯伯/贵族/商王把持贡纳/征伐/贸易/土地/众
- **who_benefits**: 商王/方国首领/贵族
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 甲骨/殷墟
- **consequence**: 方国/商王/贵族/贡纳/战争/人牲；众/邑人/羌/奴隶承担。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 商王以盟誓/朝觐/征伐/贸易/赏赐/婚姻（条件性）吸纳方国/侯伯
- **who_benefits**: 商王/方国/侯伯（条件性）
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 甲骨/殷墟
- **consequence**: 贡纳/盟誓/朝觐/征伐/贸易；方国叛服；不是“统一帝国”。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 周—封建/册命/礼乐（-1046后）重释方国/诸侯/内服外服
- **who_benefits**: 周王/诸侯/周贵族（-1046后）
- **who_bears**: 商人/方国/众/邑人/羌/人牲/奴隶（-1046后）
- **evidence**: 《尚书》/《史记》/西周铭文
- **consequence**: 周—封建/宗法/礼乐/册命/国人；商人/方国/众/邑人/人牲变化；不是“进步/解放”。
- **corruption**（1 项）

#### corruption
- **trigger**: 方国叛/不贡/联敌/战争/商征伐/人牲；周/羌/方国联合（后）
- **who_benefits**: 方国/周/商王/贵族
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 甲骨/《尚书》/《史记》
- **consequence**: 战争/俘虏/人牲/贡纳；-1046牧野/周革殷命（后）；商/周/方国/众/女性/儿童承担。

## institution.shangzhou.bronze-workshop
- **id**: institution.shangzhou.bronze-workshop
- **type**: 青铜冶铸—礼器—工匠/作坊（王畿/贵族）
- **carrier**: 商王/贵族/工匠/作坊
- **rules**: 青铜冶铸/礼器/兵器/工具/作坊/工匠/矿料/锡/铜/陶范/铸造；王/贵族/贞人/祭祀/战争。；青铜礼器/玉/骨/陶/纺织/手工业；工匠/众/邑人/奴隶/女性（条件性）；商—方国/矿料/交换。；青铜礼器/墓葬/祭祀/王权/贵族；技术/作坊/工匠/资源；不是“青铜=文明等级/商=先进”。
- **resources**: 铜/锡/矿料/陶范/炉/作坊；工匠/众/邑人/奴隶/技术；青铜礼器/兵器/工具/玉/骨/陶/纺织；王/贵族/贞人/祭祀/战争/交换
- **venue_refs**: venue.shangzhou.court；venue.shangzhou.shrine
- **creation_conditions**: fact.shangzhou.bronze
- **evidence**（1 项）

### ev.inst.shangzhou.bronze
- **id**: ev.inst.shangzhou.bronze
- **statement**: 殷墟/青铜器/作坊/工匠/礼器/兵器/工具/矿料/陶范；青铜礼器/祭祀/王权/贵族；商—方国/矿料/交换；Li Feng/Chang；不是“青铜=文明等级”。
- **evidence_status**: attested
- **source_refs**: Chang 1980；Li Feng 2013；《甲骨文合集》
- **uncertain**: 青铜/矿料/作坊/工匠/技术/交换细节有争议；本包不写具体数字。

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 王/贵族/贞人把持青铜/礼器/工匠/作坊/矿料
- **who_benefits**: 商王/王室/贵族/贞人
- **who_bears**: 工匠/众/邑人/奴隶/矿料/交换者
- **evidence**: 殷墟/青铜器/作坊
- **consequence**: 青铜礼器/武器/祭祀/王权/贵族；工匠/众/邑人/奴隶承担；不是“文明等级”。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 王/贵族以青铜礼器/邑/田/赏赐/祭祀吸纳工匠/贵族/方国
- **who_benefits**: 商王/贵族/工匠/方国（条件性）
- **who_bears**: 众/邑人/羌/人牲/奴隶/女性/儿童
- **evidence**: 殷墟/青铜器/甲骨
- **consequence**: 礼器/祭祀/战争/交换；工匠/众/邑人/奴隶；方国/贵族合作/竞争。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 周—礼乐/青铜铭文/册命（-1046后）重释礼器/青铜/祖先/王权
- **who_benefits**: 周王/周贵族/诸侯（-1046后）
- **who_bears**: 商人/遗民/工匠/众/奴隶（-1046后）
- **evidence**: 西周青铜铭文/《尚书》
- **consequence**: 周—礼器/铭文/册命/礼乐；青铜/工匠/礼器延续/变化；不是“进步/解放”。
- **corruption**（1 项）

#### corruption
- **trigger**: 战争/矿料/工匠/礼器/青铜/资源不足/方国/周（后）
- **who_benefits**: 王/贵族/方国/周
- **who_bears**: 工匠/众/邑人/奴隶/女性/儿童
- **evidence**: 殷墟/青铜器/《尚书》
- **consequence**: 青铜/礼器/战争/资源/工匠；商/周/工匠/众/奴隶承担。
- **venues**（3 项）

## venue.shangzhou.court
- **id**: venue.shangzhou.court
- **name**: 王廷/宗庙（商王—贞人—贵族—方国朝觐）
- **who_enters**: 商王/王室/王子；贞人/巫/史；贵族/妇子/臣/邑君；方国/侯伯（朝觐/贡纳/条件性）
- **procedure**: 王廷/祭祀/占卜/朝觐/贡纳/征伐/田猎；王/贞人/贵族/方国；占卜/甲骨/青铜礼器；王位/王室/贵族/贞人；内部冲突/方国叛服（条件性）
- **veto_points**: 商王/王室/贞人/贵族；方国/羌/周（条件性）；众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **scope**: 王权/祭祀/占卜/征伐/贡纳/方国/王位/内服外服

### records_leakage
- **records**: 《甲骨文合集》/青铜铭文/殷墟考古；商王/贞人/贵族视角
- **leakage**: 占卜/祭祀/王事/战争；方国/众/邑人/人牲/女性多无自述
- **active_when**: 常设
- **evidence**（1 项）

### ev.venue.shangzhou.court
- **id**: ev.venue.shangzhou.court
- **statement**: 晚商王廷/宗庙/贞人/占卜/祭祀/方国朝觐/贡纳/征伐；甲骨/青铜铭文/殷墟考古；不是“现代议会/官僚”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980
- **notes**: 不是现代议会/官僚制；王/贞人/贵族/方国；众/邑人/羌/人牲/奴隶/女性不在内。

## venue.shangzhou.shrine
- **id**: venue.shangzhou.shrine
- **name**: 宗庙/祭祀—占卜场所（上帝/祖先/甲骨/青铜礼器/人牲）
- **who_enters**: 商王/王室；贞人/巫/史；贵族/邑君；工匠/众/邑人（铸铜/祭品/劳役）；羌/战俘/人牲/奴隶（祭品/殉葬）
- **procedure**: 祭上帝/先公先王/祖先；占卜/甲骨/兆/卜辞；青铜礼器/玉/祭品/人牲/殉葬/宴飨；王/贞人/贵族/工匠/人牲；不是“独立教会/现代宗教”
- **veto_points**: 商王/王室/贞人/贵族；不祭/不占/祖先/上帝/祭品不足；方国/战争/人牲/奴隶/众/邑人（条件性）
- **scope**: 祭祀/占卜/甲骨/青铜礼器/人牲/殉葬/王权—神权

### records_leakage
- **records**: 《甲骨文合集》/青铜铭文/殷墟祭祀坑/宗庙；王/贞人/贵族视角
- **leakage**: 占卜/祭祀/人牲；众/邑人/羌/人牲/奴隶/女性无自述
- **active_when**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **evidence**（1 项）

### ev.venue.shangzhou.shrine
- **id**: ev.venue.shangzhou.shrine
- **statement**: 晚商宗庙/祭祀/占卜/甲骨/青铜礼器/人牲/殉葬；王/贞人/贵族/工匠/人牲；不是“独立教会/现代宗教”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980；Allan 1991

## venue.shangzhou.fang
- **id**: venue.shangzhou.fang
- **name**: 方国/邑—田猎/征伐/贡纳（外服）
- **who_enters**: 方国/侯/伯/甸/男/卫/首领；商王/贵族/贞人/军队（征伐/田猎/朝觐）；羌/土方/鬼方/周/其他方国（战争/盟誓/条件性）；众/邑人/羌/俘虏/人牲/奴隶（贡纳/战争/被掳）
- **procedure**: 朝觐/贡纳/盟誓/征伐/田猎/贸易/交换；商王—方国—贵族—邑/族/众；贡纳/贝/玉/马/俘虏/人牲；方国叛服/战争/联敌/周（条件性）
- **veto_points**: 方国/羌/土方/鬼方/周/商王/贵族；贡纳/贸易/战争/人牲/奴隶/众/邑人（条件性）；不贡/叛/联敌/被征伐
- **scope**: 方国/外服/朝觐/贡纳/征伐/田猎/贸易/战争/人牲

### records_leakage
- **records**: 《甲骨文合集》/殷墟/青铜铭文/《史记》；商王/贞人/周人视角
- **leakage**: 方国/羌/土方/鬼方/周自述少；众/邑人/俘虏/人牲无自述
- **active_when**: fact.shangzhou.fang
- **evidence**（1 项）

### ev.venue.shangzhou.fang
- **id**: ev.venue.shangzhou.fang
- **statement**: 晚商方国/外服/朝觐/贡纳/征伐/田猎/贸易/战争；方国/羌/土方/鬼方/周；甲骨/殷墟；不是“统一帝国/方国=部落”。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Li Feng 2013；Chang 1980
- **traditions**（3 项）

## tradition.shangzhou.ancestor-cult
- **id**: tradition.shangzhou.ancestor-cult
- **local_name**: 上帝—祖先—占卜（率民以事神）
- **category**: religion

### provenance
- **period**: 晚商（约前1250—前1046）
- **era_band**: B1
- **year_start**: -1250
- **year_end**: -1046
- **region**: OZ-01

### texts
- **oral**: 祭祀/占卜/颂辞/仪式/口传
- **written**: 甲骨卜辞（《甲骨文合集》）；青铜铭文/族徽/祭名
- **symbols**: 上帝/先公先王/祖先/帝/天?（商“天”非周天命）；甲骨/兆/卜辞/贞人；青铜礼器/宗庙/人牲/殉葬/祭品
- **concepts**: 上帝/祖先/先公先王；占卜/兆/贞人/王事；祭祀/祭品/人牲/殉葬；王权—神权/率民以事神；族/氏/邑/宗庙
- **carriers**: 商王/王室；贞人/巫/史；贵族/邑君/妇子；方国/侯伯（朝觐/祭祀，条件性）
- **institutions**（2 项）

### 王廷/宗庙/占卜/祭祀
- **name**: 王廷/宗庙/占卜/祭祀

### 贞人/巫/史—甲骨/礼器
- **name**: 贞人/巫/史—甲骨/礼器

### status
- **state**: 晚商王权—祭祀/占卜/甲骨/青铜礼器/人牲；不是“独立教会/现代宗教/神权专制”；周—礼乐/天命（-1046后）变化
- **evidence**: 《甲骨文合集》/殷墟/青铜器；Keightley/Chang/Allan。
- **reinterpretation_evidence**: 晚商甲骨/殷墟/青铜礼器/宗庙/占卜/祭上帝/先公先王/人牲/殉葬；王/贞人/贵族。；周—礼乐/天命—德/宗法/封建（-1046后）重释上帝/祖先/王权/祭祀；商人/遗民/人牲变化；不是“进步/解放”。
- **sources**（2 项）

### 《甲骨文合集》；Keightley 2000; Allan 1991
- **label**: 《甲骨文合集》；Keightley 2000; Allan 1991
- **note**: 甲骨/占卜/祖先/上帝/祭祀/王权；甲骨/考古/商王/贞人视角。

### 《史记·殷本纪》/《尚书》
- **label**: 《史记·殷本纪》/《尚书》
- **note**: 商王/商周/周人/汉代史家视角；非同时甲骨。
- **linked_currents**: current.shangzhou.ancestor-cult；current.shangzhou.zhou-mandate
- **misreadings**（2 项）

### misreadings
- **note**: 不能把商占卜/祭祀写成“迷信/原始宗教/神权专制”；占卜/祭祀/甲骨/青铜/王权/贵族/方国/人牲是政治—仪式秩序；有内部差异/争议。

### misreadings
- **note**: 不能把“上帝/祖先/王权”等同周“天命—德”或现代宗教/一神教；商“帝/上帝”与祖先/自然神/占卜；周—天命—德为 -1046后。

### reachability
- **rarity**: common
- **basis**: -1250晚商；甲骨/殷墟/青铜/宗庙
- **path**: seat.east-asia-core.shang-zhou -1250 初始传统
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1250；-1046

## tradition.shangzhou.fang-lineage
- **id**: tradition.shangzhou.fang-lineage
- **local_name**: 方国—盟誓/贡纳—族/氏/谱系（内服外服）
- **category**: kinship_ethics

### provenance
- **period**: 晚商（约前1250—前1046）
- **era_band**: B1
- **year_start**: -1250
- **year_end**: -1046
- **region**: OZ-01

### texts
- **oral**: 族/氏/谱系/盟誓/朝觐/口传
- **written**: 甲骨卜辞/青铜族徽/铭文/《史记》
- **symbols**: 族/氏/宗/邑/侯/伯/甸/男/卫；盟誓/朝觐/贡纳/战争/俘虏；青铜/玉/贝/马/人牲
- **concepts**: 族/氏/宗/邑/宗庙；侯/伯/甸/男/卫/方国；贡纳/盟誓/朝觐/叛服；战争/俘虏/人牲/奴隶
- **carriers**: 商王/王室/贵族/邑君；方国/侯伯/首领；族/氏/众/邑人；贞人/史（记事）
- **institutions**（2 项）

### 王畿/内服/外服/方国
- **name**: 王畿/内服/外服/方国

### 族/氏/宗/邑/宗庙
- **name**: 族/氏/宗/邑/宗庙

### status
- **state**: 晚商族/氏/邑/方国/侯伯/内服外服/贡纳/盟誓/叛服；周—封建/宗法/册命（-1046后）变化；不是“统一帝国/部落”
- **evidence**: 《甲骨文合集》/殷墟/《史记》；Li Feng/Chang。
- **reinterpretation_evidence**: 晚商王畿/内服/外服/方国/侯伯/族/氏/邑/众/邑人；贡纳/盟誓/朝觐/征伐/叛服。；周—封建/宗法/册命/礼乐（-1046后）重释族/氏/方国/诸侯/内服外服；不是“商周连续体/进步”。
- **sources**（2 项）

### 《甲骨文合集》；Li Feng 2013; Chang 1980
- **label**: 《甲骨文合集》；Li Feng 2013; Chang 1980
- **note**: 方国/族/氏/内服外服/贡纳/征伐；甲骨/商王视角。

### 《史记·殷本纪》/《周本纪》
- **label**: 《史记·殷本纪》/《周本纪》
- **note**: 商周/方国/周—封建；周人/汉代史家视角。
- **linked_currents**: current.shangzhou.fang-order；current.shangzhou.zhou-mandate
- **misreadings**（2 项）

### misreadings
- **note**: 不能把方国/羌/土方/鬼方/周写成“部落/野蛮/统一帝国/单一民族”；方国/邑/族/贡纳/战争/交换；有自身政治/社会。

### misreadings
- **note**: 不能把“内服外服/侯伯/盟誓”当周“封建/宗法/诸侯”或现代国家/民族；周制为 -1046后。

### reachability
- **rarity**: common
- **basis**: -1250晚商；方国/侯伯/族/氏/邑/内服外服
- **path**: seat.east-asia-core.shang-zhou -1250 初始传统
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1250；-1046

## tradition.shangzhou.bronze-ritual
- **id**: tradition.shangzhou.bronze-ritual
- **local_name**: 青铜礼器—工匠/祭祀/王权（陶范/冶铸/铭文/族徽）
- **category**: ritual_law

### provenance
- **period**: 晚商（约前1250—前1046；青铜/玉/甲骨/铸铜）
- **era_band**: B1
- **year_start**: -1250
- **year_end**: -1046
- **region**: OZ-01

### texts
- **oral**: 工匠/作坊/技术/口传
- **written**: 青铜铭文/族徽/甲骨/考古器物
- **symbols**: 青铜礼器/鼎/爵/觚/兵器/工具；族徽/铭文/饕餮/动物纹/占卜；矿料/铜/锡/陶范/炉/作坊
- **concepts**: 青铜冶铸/礼器/兵器/工具；族徽/铭文/祭祀/王权/贵族；工匠/作坊/矿料/交换/战争
- **carriers**: 商王/王室/贵族/贞人；工匠/作坊/众/邑人/奴隶；矿料/铜/锡/陶范/交换者
- **institutions**（2 项）

### 王畿/贵族/青铜作坊/工匠
- **name**: 王畿/贵族/青铜作坊/工匠

### 宗庙/祭祀/礼器/墓葬
- **name**: 宗庙/祭祀/礼器/墓葬

### status
- **state**: 晚商青铜/玉/骨/陶/纺织/铸铜/礼器/兵器/工具；王/贵族/贞人/工匠/众/奴隶；商—方国/矿料/交换；周—礼乐/铭文（-1046后）；不是“青铜=文明等级”
- **evidence**: 殷墟/青铜器/作坊/《甲骨文合集》；Chang/Li Feng。
- **reinterpretation_evidence**: 晚商青铜冶铸/礼器/兵器/工具/陶范/矿料/工匠/作坊/族徽/铭文/祭祀/王权。；周—礼乐/青铜铭文/册命/宗法（-1046后）重释礼器/青铜/祖先/王权；工匠/礼器延续/变化；不是“进步/解放”。
- **sources**（2 项）

### Chang 1980; Li Feng 2013；殷墟考古/青铜器
- **label**: Chang 1980; Li Feng 2013；殷墟考古/青铜器
- **note**: 青铜/礼器/作坊/工匠/矿料/祭祀/王权；考古/器物/甲骨。

### 《甲骨文合集》
- **label**: 《甲骨文合集》
- **note**: 占卜/祭祀/王事/方国/青铜/人牲；甲骨/商王/贞人视角。
- **linked_currents**: current.shangzhou.ancestor-cult；current.shangzhou.fang-order
- **misreadings**（2 项）

### misreadings
- **note**: 不能把青铜/礼器/甲骨当“文明等级/先进/商=文明/方国=野蛮”；技术/资源/交换/战争/人牲/劳动者；不是本质化等级。

### misreadings
- **note**: 不能把青铜礼器/匠人/作坊当“现代工业/艺术自由”；王/贵族/贞人/祭祀/战争/控制；工匠/众/奴隶承担。

### reachability
- **rarity**: common
- **basis**: -1250晚商；殷墟/青铜器/作坊/礼器
- **path**: seat.east-asia-core.shang-zhou -1250 初始传统
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1250；-1046
- **currents**（2 项）

## current.shangzhou.ancestor-cult
- **id**: current.shangzhou.ancestor-cult

### context
- **region**: OZ-01
- **era**: B1
- **year**: -1250
- **band_id**: B1
- **seat**: seat.east-asia-core.shang-zhou
- **society**: 晚商商王/王室/贞人/贵族
- **conditions**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **carriers**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility
- **local_name**: 上帝—祖先—王权（率民以事神）
- **gloss**: 今语注：晚商以祭上帝/先公先王/祖先、占卜/甲骨/贞人、青铜礼器/宗庙/人牲/殉葬论证/实践王权—神权；不是现代“宗教/神权专制/一神教”。

### claims
- **authority**: 上帝/祖先/占卜/王权/王室；商王/贞人/贵族；不是现代国家/神权专制。
- **obligation**: 祭祀/占卜/人牲/殉葬/青铜礼器/宗庙；商王/王室/贞人/贵族/方国/众/邑人/羌/奴隶；不是现代公民/义务。
- **wealth_labor**: 王畿/邑/田/贡纳/青铜/玉/贝/马/人牲/奴隶/工匠；王/贵族/贞人/祭祀；不是现代税收/财政/经济。
- **family_gender**: 族/氏/宗/邑/王/贵族/妇子/女性/儿童；王位/子嗣/婚姻/祭祀；女性（妇好等）有例外/贵族女性，但多数无自述；不是现代性别平等。
- **sacred_ritual**: 上帝/祖先/先公先王/占卜/甲骨/祭祀/人牲/殉葬/青铜礼器/宗庙；不是现代宗教/世俗。
- **membership**: 商王/王室/贞人/贵族/邑君/众/邑人/羌/人牲/奴隶/方国；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.bronze-ritual
- **concept_refs**: term.early.ancestor-rites；term.early.kingly-sacral-order；term.early.customary-law
- **text_refs**: 《甲骨文合集》；青铜铭文/殷墟考古；《史记·殷本纪》
- **triggering_facts**: 约前1250晚商/殷墟/武丁前后；甲骨/贞人/占卜/祭祀/青铜礼器；王权/贵族/方国/人牲
- **linked_traditions**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.bronze-ritual
- **carriers**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility；贞人/巫/史/贵族/邑君
- **organizations**（3 项）

### 王廷/宗庙/贞人
- **name**: 王廷/宗庙/贞人

### 贵族/邑/族/宗
- **name**: 贵族/邑/族/宗

### 青铜作坊/工匠/祭祀
- **name**: 青铜作坊/工匠/祭祀
- **institutions**（2 项）

### 王廷—贞人—占卜/祭祀
- **name**: 王廷—贞人—占卜/祭祀

### 宗庙/青铜礼器/人牲/殉葬
- **name**: 宗庙/青铜礼器/人牲/殉葬
- **channels**（4 项）

### 甲骨/占卜/卜辞
- **name**: 甲骨/占卜/卜辞

### 祭祀/宗庙/祭仪/青铜礼器
- **name**: 祭祀/宗庙/祭仪/青铜礼器

### 王廷/朝觐/征伐/田猎/贡纳
- **name**: 王廷/朝觐/征伐/田猎/贡纳

### 人牲/殉葬/祭品
- **name**: 人牲/殉葬/祭品
- **patrons**（1 项）

### 商王/王室/贵族/贞人
- **name**: 商王/王室/贵族/贞人
- **actions**（4 项）

### 祭上帝/先公先王/祖先
- **name**: 祭上帝/先公先王/祖先

### 占卜/甲骨/王事/年成/战争/风雨
- **name**: 占卜/甲骨/王事/年成/战争/风雨

### 青铜礼器/宗庙/人牲/殉葬
- **name**: 青铜礼器/宗庙/人牲/殉葬

### 王权/朝觐/贡纳/征伐
- **name**: 王权/朝觐/贡纳/征伐
- **texts_slogans**: 率民以事神；上帝/祖先/先公先王；占卜/甲骨/贞人；王权—祭祀—青铜礼器

### stance_to
- **relation**: 王权—贞人/贵族—祭祀/占卜/人牲/青铜/方国；众/邑人/羌/奴隶
- **goal**: 支持“上帝—祖先—王权—方国”目标
- **policy**: 支持祭祀/占卜/青铜礼器/人牲/殉葬；条件性支持方国贡纳/征伐
- **allies**（3 项）

### actor.shangzhou.crown
- **name**: actor.shangzhou.crown

### actor.shangzhou.diviners
- **name**: actor.shangzhou.diviners

### actor.shangzhou.nobility
- **name**: actor.shangzhou.nobility
- **opponents**（3 项）

### 方国/羌/土方/鬼方/周（条件性）
- **name**: 方国/羌/土方/鬼方/周（条件性）

### 王位/王子/贵族/贞人（内部冲突）
- **name**: 王位/王子/贵族/贞人（内部冲突）

### 众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **name**: 众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **repression**（1 项）

### repression
- **note**: 人牲/殉葬/战争/俘虏/奴隶/贡纳/劳役；王/贵族/贞人/方国；不是现代极权/神权专制。
- **co_optation**（1 项）

### co_optation
- **note**: 以祭祀/占卜/青铜礼器/邑/田/臣/朝觐/盟誓吸纳贵族/贞人/方国；以祖先/上帝/王权正当化；众/邑人/羌/人牲/奴隶承担/被排除。
- **factions**（4 项）

### 商王/王室/贞人
- **name**: 商王/王室/贞人

### 贵族/邑君/妇子
- **name**: 贵族/邑君/妇子

### 方国/侯伯（条件性）
- **name**: 方国/侯伯（条件性）

### 众/邑人/人牲/奴隶（被支配）
- **name**: 众/邑人/人牲/奴隶（被支配）
- **recent_evidence**: 约前1250晚商（武丁前后）；甲骨/殷墟/青铜礼器/宗庙/占卜/祭上帝/先公先王/人牲/殉葬。；甲骨/青铜/考古：王/贞人/贵族/方国/众/邑人/羌/人牲/奴隶；周—礼乐/天命（-1046后）。
- **appears_if**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **cannot_if**: fact.shangzhou.ancestor-cult.absent

### status
- **state**: 有组织/王权—贞人—宗庙：占卜/祭祀/青铜礼器/人牲/殉葬；王/贵族/贞人/方国；非现代宗教/神权专制
- **evidence**: 《甲骨文合集》/殷墟/青铜器；Keightley/Chang/Allan。
- **sources**（2 项）

### 《甲骨文合集》/殷墟考古/青铜器
- **label**: 《甲骨文合集》/殷墟考古/青铜器
- **type**: primary
- **note**: 占卜/祭祀/王权/人牲/方国；商王/贞人视角。

### Keightley 2000; Allan 1991; Chang 1980
- **label**: Keightley 2000; Allan 1991; Chang 1980
- **type**: secondary
- **note**: 甲骨/占卜/祖先/青铜/祭祀/王权；解释争议。

### reachability
- **rarity**: common
- **basis**: -1250年入场即具条件（ancestor-cult/oracle）
- **path**: seat.east-asia-core.shang-zhou -1250 初始思潮
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1250；-1046

## current.shangzhou.fang-order
- **id**: current.shangzhou.fang-order

### context
- **region**: OZ-01
- **era**: B1
- **year**: -1250
- **band_id**: B1
- **seat**: seat.east-asia-core.shang-zhou
- **society**: 晚商商王/贵族/方国/侯伯/羌/周
- **conditions**: fact.shangzhou.fang；fact.shangzhou.bronze
- **carriers**: actor.shangzhou.crown；actor.shangzhou.fang；actor.shangzhou.nobility
- **local_name**: 方国—贡纳—征伐（内服外服）
- **gloss**: 今语注：晚商以王畿/内服/外服、方国/侯伯/甸男卫、贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲组织商—方国秩序；不是现代“国家/民族/帝国/朝贡体系”。

### claims
- **authority**: 商王/王畿/内服/外服/方国/侯伯/盟誓/征伐；不是现代国家/主权/民族。
- **obligation**: 方国/侯伯/羌/土方/鬼方/周/众/邑人/俘虏/人牲；贡纳/朝觐/盟誓/征伐/田猎；不是现代公民/民族义务。
- **wealth_labor**: 贡纳/贝/玉/马/牲畜/俘虏/人牲/青铜/龟甲/方国特产；商王/贵族/贞人/方国/邑/众；战争/贸易/交换；不是现代税收/贸易。
- **family_gender**: 族/氏/宗/邑/方国/侯伯/王/贵族/妇子/女性/儿童；婚姻/子嗣/人牲/奴隶；不是现代性别/家庭。
- **sacred_ritual**: 上帝/祖先/占卜/祭祀/人牲/青铜礼器/宗庙；方国/羌/周/地方神祇（条件性）；不是现代宗教/世俗。
- **membership**: 商/王畿/内服/外服/方国/侯伯/羌/土方/鬼方/周/众/邑人/人牲/奴隶；叛服/朝觐/联敌/被征伐；不是现代公民/民族。

### derived_from
- **tradition_refs**: tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **concept_refs**: term.early.kingly-sacral-order；term.early.customary-law；term.early.ancestor-rites
- **text_refs**: 《甲骨文合集》；《史记·殷本纪》；殷墟/青铜器/方国考古
- **triggering_facts**: 约前1250晚商；王畿/内服/外服/方国；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲；羌/土方/鬼方/周/方国
- **linked_traditions**: tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **carriers**: actor.shangzhou.crown；actor.shangzhou.fang；actor.shangzhou.nobility；方国/侯伯/贵族/贞人/军队
- **organizations**（3 项）

### 王畿/内服/外服/方国
- **name**: 王畿/内服/外服/方国

### 王廷/贵族/军队/田猎
- **name**: 王廷/贵族/军队/田猎

### 方国/邑/族/众
- **name**: 方国/邑/族/众
- **institutions**（2 项）

### 内服外服—方国/侯伯
- **name**: 内服外服—方国/侯伯

### 贡纳/征伐/盟誓/朝觐
- **name**: 贡纳/征伐/盟誓/朝觐
- **channels**（3 项）

### 朝觐/贡纳/盟誓
- **name**: 朝觐/贡纳/盟誓

### 征伐/田猎/战争/俘虏
- **name**: 征伐/田猎/战争/俘虏

### 贸易/交换/贝/玉/马/青铜
- **name**: 贸易/交换/贝/玉/马/青铜
- **patrons**（2 项）

### 商王/王室/贵族
- **name**: 商王/王室/贵族

### 方国/侯伯（条件性）
- **name**: 方国/侯伯（条件性）
- **actions**（4 项）

### 贡纳/朝觐/盟誓
- **name**: 贡纳/朝觐/盟誓

### 征伐/田猎/战争/俘虏
- **name**: 征伐/田猎/战争/俘虏

### 贸易/交换/联姻?（条件性）
- **name**: 贸易/交换/联姻?（条件性）

### 人牲/贡纳/方国
- **name**: 人牲/贡纳/方国
- **texts_slogans**: 内服外服；侯/伯/甸/男/卫/方国；贡纳/朝觐/盟誓/征伐；大邑商/王畿

### stance_to
- **relation**: 商王/王畿/内服/外服/方国/侯伯/羌/周；贡纳/征伐/盟誓/叛服
- **goal**: 支持“商王—方国—贡纳—征伐”目标
- **policy**: 支持方国贡纳/征伐/田猎/盟誓；条件性支持贸易/交换/周—封建（后）
- **allies**（3 项）

### actor.shangzhou.crown
- **name**: actor.shangzhou.crown

### actor.shangzhou.fang（条件性）
- **name**: actor.shangzhou.fang（条件性）

### actor.shangzhou.nobility
- **name**: actor.shangzhou.nobility
- **opponents**（3 项）

### 方国/羌/土方/鬼方/周（叛服/战争，条件性）
- **name**: 方国/羌/土方/鬼方/周（叛服/战争，条件性）

### 周—礼乐/天命（-1046后）
- **name**: 周—礼乐/天命（-1046后）

### 众/邑人/羌/俘虏/人牲（逃亡/反抗，条件性）
- **name**: 众/邑人/羌/俘虏/人牲（逃亡/反抗，条件性）
- **repression**（1 项）

### repression
- **note**: 征伐/战争/俘虏/人牲/贡纳/朝觐/盟誓；方国/羌/土方/鬼方/周/众/邑人/人牲/奴隶；不是现代殖民/民族战争。
- **co_optation**（1 项）

### co_optation
- **note**: 以朝觐/贡纳/盟誓/赏赐/贸易/征伐/婚姻（条件性）吸纳方国/侯伯；以王权/祭祀/青铜礼器/上帝/祖先正当化；方国叛服/战争/人牲。
- **factions**（4 项）

### 商王/王畿/内服/贵族
- **name**: 商王/王畿/内服/贵族

### 方国/侯伯/外服（条件性）
- **name**: 方国/侯伯/外服（条件性）

### 羌/土方/鬼方/周/方国（外部/条件性）
- **name**: 羌/土方/鬼方/周/方国（外部/条件性）

### 众/邑人/俘虏/人牲（被支配）
- **name**: 众/邑人/俘虏/人牲（被支配）
- **recent_evidence**: 约前1250晚商；王畿/内服/外服/方国/侯伯/羌/土方/鬼方/周；甲骨/殷墟/《史记》。；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易/交换；周—礼乐/天命/封建（-1046后）。
- **appears_if**: fact.shangzhou.fang
- **cannot_if**: fact.shangzhou.fang.absent

### status
- **state**: 有组织/商王—方国：贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲；方国叛服；非现代国家/帝国/民族
- **evidence**: 《甲骨文合集》/殷墟/《史记》；Li Feng/Chang。
- **sources**（2 项）

### 《甲骨文合集》/殷墟/《史记·殷本纪》
- **label**: 《甲骨文合集》/殷墟/《史记·殷本纪》
- **type**: primary
- **note**: 方国/侯伯/贡纳/征伐/人牲/周；商王/周人视角。

### Li Feng 2013; Chang 1980
- **label**: Li Feng 2013; Chang 1980
- **type**: secondary
- **note**: 方国/内服外服/商周/青铜/考古；估值/争议。

### reachability
- **rarity**: common
- **basis**: -1250年入场即具条件（fang/bronze）
- **path**: seat.east-asia-core.shang-zhou -1250 初始思潮
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1250；-1046
- **currentCandidates**（1 项）

## current.shangzhou.zhou-mandate
- **id**: current.shangzhou.zhou-mandate

### context
- **region**: OZ-01
- **era**: B2
- **year**: -1046
- **band_id**: B2
- **seat**: seat.east-asia-core.shang-zhou
- **society**: 周/周王/贵族/诸侯/国人/殷遗民
- **conditions**: fact.shangzhou.zhou-conquest
- **carriers**: 周王/周贵族/诸侯/国人/殷遗民（-1046后）；《尚书》/《史记》/西周青铜铭文
- **local_name**: 周—礼乐/宗法/天命—德（-1046后）
- **gloss**: 今语注：-1046周革殷命后以天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民/周王重组秩序；后春秋礼崩/诸子（后续）；不是现代“封建/进步/解放/意识形态”；-1250入场不生成（条件性）。

### claims
- **authority**: 天命—德/周王/上帝/天/祖先；周王/周贵族/诸侯；不是现代国家/民主/神权。
- **obligation**: 周王/诸侯/卿大夫/国人/殷遗民/宗法/礼乐/册命/贡赋/兵役；不是现代公民/民族。
- **wealth_labor**: 井田/邑/田/贡赋/劳役/兵役/青铜/玉/贝/马/封赐/册命；周王/诸侯/贵族/国人/众/奴隶；不是现代土地制度/阶级。
- **family_gender**: 宗法/父系/嫡庶/祭祀/婚姻/女性/妻/母/女/国人/贵族/奴隶；不是现代性别平等。
- **sacred_ritual**: 天命/德/上帝/天/祖先/礼乐/宗庙/青铜礼器/祭祀/占卜（变化）；不是现代宗教/世俗。
- **membership**: 周王/周贵族/诸侯/卿大夫/国人/殷遗民/众/奴隶/女性；不是现代国民/民族/公民。

### derived_from
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **concept_refs**: term.early.ancestor-rites；term.early.kingly-sacral-order；term.early.customary-law
- **text_refs**: 《尚书》/《史记·周本纪》/西周青铜铭文；《诗经》/《周礼》?（后）
- **formation_schema_ref**: formation.early.temple-tribute-kingship
- **triggering_facts**: -1046牧野/周革殷命；天命—德/宗法/封建/礼乐/册命；周王/诸侯/国人/殷遗民
- **linked_traditions**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.fang-lineage
- **carriers**: 周王/周贵族/诸侯/国人/殷遗民（-1046后）；《尚书》/《史记》/青铜铭文
- **organizations**（2 项）

### 周王/宗周/诸侯/封建
- **name**: 周王/宗周/诸侯/封建

### 宗族/礼乐/册命/国人
- **name**: 宗族/礼乐/册命/国人
- **institutions**（2 项）

### 天命—德/宗法/封建/礼乐/册命
- **name**: 天命—德/宗法/封建/礼乐/册命

### 周王—诸侯—卿大夫—国人
- **name**: 周王—诸侯—卿大夫—国人
- **channels**（3 项）

### 《尚书》/青铜铭文/礼乐/册命
- **name**: 《尚书》/青铜铭文/礼乐/册命

### 封建/宗法/国野/国人
- **name**: 封建/宗法/国野/国人

### 祭祀/天命/德
- **name**: 祭祀/天命/德
- **patrons**（2 项）

### 周王/周贵族/诸侯
- **name**: 周王/周贵族/诸侯

### 国人/殷遗民（条件性）
- **name**: 国人/殷遗民（条件性）
- **actions**（3 项）

### 牧野/周革殷命（-1046）
- **name**: 牧野/周革殷命（-1046）

### 封建/宗法/礼乐/册命
- **name**: 封建/宗法/礼乐/册命

### 天命—德/敬德/保民/国人
- **name**: 天命—德/敬德/保民/国人
- **texts_slogans**: 天命靡常/惟德是辅；礼乐/宗法/封建/册命；敬德/保民/国人；周革殷命

### stance_to
- **relation**: 周王/诸侯/国人/殷遗民/商遗民/青铜/礼乐；天命—德/宗法/封建
- **goal**: 支持“周—天命/礼乐/封建”目标（-1046后）
- **policy**: 支持封建/宗法/礼乐/册命/敬德保民（-1046后）；条件性支持占卜/青铜/殷遗民
- **allies**（2 项）

### 周王/周贵族/诸侯/国人
- **name**: 周王/周贵族/诸侯/国人

### 殷遗民/商人（条件性/合作/抵抗）
- **name**: 殷遗民/商人（条件性/合作/抵抗）
- **opponents**（3 项）

### 商/帝辛/殷遗民/东夷/方国（条件性）
- **name**: 商/帝辛/殷遗民/东夷/方国（条件性）

### 不敬德/失德/诸侯/国人（批评）
- **name**: 不敬德/失德/诸侯/国人（批评）

### 春秋/礼崩/诸子（后，批评/重构）
- **name**: 春秋/礼崩/诸子（后，批评/重构）
- **repression**（1 项）

### repression
- **note**: -1046周革殷命/牧野/殷遗民/商人/方国/东夷；封建/宗法/礼乐/天命—德；不是“解放/进步”单线；商人/遗民/女性/人牲/奴隶承担。
- **co_optation**（1 项）

### co_optation
- **note**: 以天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民/商遗民/青铜/祖先吸纳周/商/方国；不是“商周连续/断裂”单线。
- **factions**（3 项）

### 周王/周贵族/诸侯/国人
- **name**: 周王/周贵族/诸侯/国人

### 殷遗民/商人/方国（条件性）
- **name**: 殷遗民/商人/方国（条件性）

### 未服/东夷/戎狄（条件性）
- **name**: 未服/东夷/戎狄（条件性）
- **recent_evidence**: -1046牧野/周革殷命；《尚书》/《史记》/西周青铜铭文；天命—德/宗法/封建/礼乐/册命/国人/诸侯。；西周—春秋/礼崩/诸子；不是 -1250 已发生。
- **appears_if**: fact.shangzhou.zhou-conquest
- **cannot_if**: fact.shangzhou.zhou-conquest.absent

### status
- **state**: 候选（-1250入场不生成）：-1046后周—天命—德/宗法/封建/礼乐/册命/国人；后春秋/诸子；非现代意识形态/封建
- **evidence**: 《尚书》/《史记》/西周青铜铭文；Li Feng。
- **sources**（2 项）

### 《尚书》/《史记·周本纪》/西周青铜铭文
- **label**: 《尚书》/《史记·周本纪》/西周青铜铭文
- **type**: primary
- **note**: 周革殷命/天命—德/封建/宗法/礼乐/册命；周人/汉代史家视角。

### Li Feng 2013; Keightley 2000
- **label**: Li Feng 2013; Keightley 2000
- **type**: secondary
- **note**: 商周变革/西周/封建/礼乐/青铜；年代/解释争议。

### reachability
- **rarity**: rare
- **basis**: -1046后；-1250入场条件 fact.shangzhou.zhou-conquest=false，不自动生成
- **path**: 需后期条件（zhou-conquest）置真；seat year_window [-1046,-256]
- **seat_refs**: seat.east-asia-core.shang-zhou
- **year_window**: -1046；-256
- **notes**: 候选思潮（currentCandidates）；不是 -1250 商既有；不写“封建/进步/解放”本质化。
- **programs**（3 项）

## programs
- **program_id**: program.shangzhou.rites-king
- **emic_name**: 事神—占卜—王权（率民以事神）
- **gloss**: 今语注：晚商以祭上帝/先公先王/祖先、占卜/甲骨/贞人、青铜礼器/宗庙/人牲/殉葬实践王权—神权；不是现代“宗教/神权专制”。
- **source_current_refs**: current.shangzhou.ancestor-cult
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.bronze-ritual
- **concept_refs**: term.early.ancestor-rites；term.early.kingly-sacral-order；term.early.customary-law
- **diagnosis**: 晚商王权须以祭祀/占卜/祖先/上帝/青铜礼器/宗庙/人牲正当化/组织；王/贞人/贵族/方国/众/邑人/人牲；不是现代宗教/政治。
- **claims**: 祭上帝/先公先王/祖先/占卜/甲骨/贞人；青铜礼器/宗庙/人牲/殉葬/祭品；王权—神权/王/贞人/贵族/王室；方国/贡纳/征伐/田猎/人牲（条件性）
- **goals**（3 项）

### goals
- **claim**: 祭上帝/先公先王/祖先，占卜王事/年成/战争/风雨/疾病
- **priority**: 首要
- **note**: 甲骨/贞人/宗庙/青铜礼器/人牲/殉葬。

### goals
- **claim**: 以青铜礼器/宗庙/王权—神权组织王/贞人/贵族/方国
- **priority**: 首要
- **note**: 殷墟/青铜/占卜/祭祀/王权/贵族/方国。

### goals
- **claim**: 以人牲/殉葬/战争/俘虏/贡纳维持祭祀/王权/贵族（承担者：羌/战俘/奴隶/众/邑人）
- **priority**: 高
- **note**: 甲骨/殷墟/祭祀坑；争议。
- **means**（3 项）

### means
- **means**: 甲骨/占卜/贞人/祭仪/宗庙/青铜礼器
- **conditions**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **note**: 王/贞人/贵族/工匠；条件性。

### means
- **means**: 人牲/殉葬/战争/俘虏/贡纳
- **conditions**: fact.shangzhou.human-sacrifice
- **note**: 羌/战俘/奴隶/众/邑人；条件性/争议。

### means
- **means**: 王权/王室/贵族/邑/田/臣/方国朝觐
- **conditions**: fact.shangzhou.bronze；fact.shangzhou.fang
- **note**: 王/贵族/贞人/方国；条件性。

### timetable
- **order**: 约前1250晚商/武丁前后；甲骨/占卜/祭祀/青铜礼器/人牲/殉葬；王/贞人/贵族/方国/贡纳/征伐；-1046周革殷命/周—礼乐/天命（后）
- **horizons**（2 项）

#### horizons
- **year**: -1250
- **note**: 晚商

#### horizons
- **year**: -1046
- **note**: 周革殷命（后）
- **note**: 非自动/非“神权专制/永恒”；周/方国/战争/内部冲突/人牲争议改变。
- **supporters**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility
- **bearers**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility；贞人/巫/史/贵族/邑君/工匠
- **organizations**（3 项）

### 王廷/宗庙/贞人
- **name**: 王廷/宗庙/贞人

### 贵族/邑/族/宗
- **name**: 贵族/邑/族/宗

### 青铜作坊/工匠/祭祀
- **name**: 青铜作坊/工匠/祭祀
- **patrons**（1 项）

### 商王/王室/贵族/贞人
- **name**: 商王/王室/贵族/贞人
- **beneficiaries**: 商王/王室/贞人/贵族/邑君；方国/侯伯（条件性）；工匠/祭祀者（条件性）
- **burden_bearers**: actor.shangzhou.commoners（众/邑人/羌/人牲/奴隶/女性/儿童）；方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）；工匠/众/邑人（铸铜/劳役）
- **opponents**: 方国/羌/土方/鬼方/周（条件性）；王位/王子/贵族/贞人（内部冲突）；众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **rivals**: 王位/王子/贵族/贞人；方国/羌/周（条件性）

### relations_to_RGP
- **R**: relation.shangzhou.cult-king；relation.shangzhou.fang-tribute；relation.shangzhou.commoner
- **G**: goal.shangzhou.order
- **P**: policy.shangzhou.rites；policy.shangzhou.fang；policy.shangzhou.zhou

### conditions
- **appears_if**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **note**: -1250条件满足。
- **evidence_refs**（1 项）

### ev.program.shangzhou.rites
- **id**: ev.program.shangzhou.rites
- **statement**: 晚商甲骨/殷墟/青铜礼器/占卜/祭上帝/先公先王/祖先/人牲/殉葬/王权—神权；周—礼乐/天命（-1046后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Keightley 2000；Chang 1980；Allan 1991
- **status**: organized

### provenance
- **period**: 约前1250—前1046
- **era_band**: B1
- **year_start**: -1250
- **year_end**: -1046
- **region**: OZ-01
- **notes**: 不写“商=神权专制/宗教本质/野蛮”；写王权/贞人/贵族/方国/人牲/众/邑人/羌/奴隶/争议。

## programs
- **program_id**: program.shangzhou.fang-order
- **emic_name**: 方国—贡纳—征伐（内服外服）
- **gloss**: 今语注：以王畿/内服/外服、方国/侯伯/甸男卫、贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲组织商—方国秩序；不是现代“国家/民族/帝国/朝贡体系”。
- **source_current_refs**: current.shangzhou.fang-order
- **tradition_refs**: tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **concept_refs**: term.early.kingly-sacral-order；term.early.customary-law；term.early.ancestor-rites
- **diagnosis**: 约前1250晚商王畿/内服/外服/方国/侯伯/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲；王/贵族/贞人/方国/众/邑人；不是“统一帝国/方国=部落”。
- **claims**: 内服外服/王畿/方国/侯伯/甸男卫；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲；商王/贵族/贞人/方国/羌/土方/鬼方/周；贸易/交换/贝/玉/马/青铜/方国特产
- **goals**（3 项）

### goals
- **claim**: 以王畿/内服/外服/方国/侯伯组织商—方国秩序
- **priority**: 首要
- **note**: 甲骨/殷墟/《史记》；方国叛服/朝觐/贡纳。

### goals
- **claim**: 以贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲维持王权/贵族/方国
- **priority**: 首要
- **note**: 甲骨/殷墟/青铜；战争/人牲/贡纳。

### goals
- **claim**: 以贸易/交换/贝/玉/马/青铜/方国特产补充
- **priority**: 中
- **note**: 商—方国—草原—中亚（长时段；非“丝绸之路”已存在）。
- **means**（3 项）

### means
- **means**: 朝觐/贡纳/盟誓/赏赐/征伐/田猎
- **conditions**: fact.shangzhou.fang
- **note**: 商王/贵族/贞人/方国；条件性。

### means
- **means**: 战争/俘虏/人牲/奴隶/贡纳
- **conditions**: fact.shangzhou.fang；fact.shangzhou.human-sacrifice
- **note**: 羌/土方/鬼方/周/方国；条件性。

### means
- **means**: 贸易/交换/贝/玉/马/青铜/方国特产
- **conditions**: fact.shangzhou.bronze
- **note**: 商/方国/草原/中亚；条件性。

### timetable
- **order**: 约前1250晚商；方国/侯伯/羌/土方/鬼方/周；贡纳/征伐/盟誓/贸易；周—礼乐/天命/封建（-1046后）
- **horizons**（2 项）

#### horizons
- **year**: -1250
- **note**: 晚商

#### horizons
- **year**: -1046
- **note**: 周革殷命（后）
- **note**: 非自动/非“统一帝国”；方国叛服/战争/周/内部冲突改变。
- **supporters**: actor.shangzhou.crown；actor.shangzhou.fang（条件性）；actor.shangzhou.nobility
- **bearers**: actor.shangzhou.crown；actor.shangzhou.nobility；方国/侯伯/贵族/贞人/军队
- **organizations**（3 项）

### 王畿/内服/外服/方国
- **name**: 王畿/内服/外服/方国

### 王廷/贵族/军队/田猎
- **name**: 王廷/贵族/军队/田猎

### 方国/邑/族/众
- **name**: 方国/邑/族/众
- **patrons**（2 项）

### 商王/王室/贵族
- **name**: 商王/王室/贵族

### 方国/侯伯（条件性）
- **name**: 方国/侯伯（条件性）
- **beneficiaries**: 商王/王室/贵族/贞人；方国/侯伯（条件性）；军队/工匠/贸易者（条件性）
- **burden_bearers**: actor.shangzhou.commoners（众/邑人/羌/俘虏/人牲/奴隶/女性/儿童）；方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）
- **opponents**: 方国/羌/土方/鬼方/周（叛服/战争，条件性）；王位/王子/贵族/贞人（内部冲突）；众/邑人/俘虏/人牲（逃亡/反抗，条件性）
- **rivals**: 方国/羌/土方/鬼方/周；王位/王子/贵族/贞人

### relations_to_RGP
- **R**: relation.shangzhou.fang-tribute；relation.shangzhou.cult-king；relation.shangzhou.commoner
- **G**: goal.shangzhou.order
- **P**: policy.shangzhou.fang；policy.shangzhou.rites；policy.shangzhou.zhou

### conditions
- **appears_if**: fact.shangzhou.fang；fact.shangzhou.bronze
- **note**: -1250条件满足。
- **evidence_refs**（1 项）

### ev.program.shangzhou.fang
- **id**: ev.program.shangzhou.fang
- **statement**: 晚商内服外服/方国/侯伯/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易；周—礼乐/天命（-1046后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》；Li Feng 2013；Chang 1980
- **status**: organized

### provenance
- **period**: 约前1250—前1046
- **era_band**: B1
- **year_start**: -1250
- **year_end**: -1046
- **region**: OZ-01
- **notes**: 不写“商=统一帝国/方国=部落/部落联盟野蛮”；写方国/贡纳/征伐/人牲/贸易/叛服/争议。

## programs
- **program_id**: program.shangzhou.zhou
- **emic_name**: 周—礼乐/宗法/天命—德（-1046后）
- **gloss**: 今语注：-1046周革殷命后以天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民重组；后春秋/礼崩/诸子；不是现代“封建/进步/解放”；-1250入场不生成（条件性）。
- **source_current_refs**: current.shangzhou.fang-order
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.fang-lineage
- **concept_refs**: term.early.ancestor-rites；term.early.kingly-sacral-order；term.early.customary-law
- **diagnosis**: -1046牧野/周革殷命；商/帝辛/殷遗民/方国/东夷/周；周须以天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民重建秩序；后春秋/礼崩/诸子。
- **claims**: 天命—德/敬德/保民/周王/上帝/天；宗法/封建/礼乐/册命/诸侯/卿大夫/国人；殷遗民/商人/方国/东夷/周/贸易/青铜/礼器；春秋/礼崩/诸子（后续）
- **goals**（3 项）

### goals
- **claim**: 以天命—德/敬德/保民/周王/上帝/天正当化周革殷命
- **priority**: 首要
- **note**: 《尚书》/《史记》/西周青铜铭文。

### goals
- **claim**: 以宗法/封建/礼乐/册命/国人/诸侯组织周—诸侯—卿大夫
- **priority**: 首要
- **note**: 西周/礼乐/册命/国人；后春秋/礼崩。

### goals
- **claim**: 安置殷遗民/商人/方国/东夷/青铜/礼器/贸易（条件性）
- **priority**: 高
- **note**: 殷遗民/商遗民/方国；不是“解放/进步”单线。
- **means**（3 项）

### means
- **means**: 天命—德/敬德/保民/周王/上帝/天/礼乐/宗法
- **conditions**: fact.shangzhou.zhou-conquest
- **note**: 周王/周贵族/诸侯；-1046后。

### means
- **means**: 封建/册命/国人/诸侯/卿大夫/礼器/青铜
- **conditions**: fact.shangzhou.zhou-conquest
- **note**: 周王/诸侯/国人/殷遗民；-1046后。

### means
- **means**: 殷遗民/商人/方国/东夷/贸易/青铜（条件性）
- **conditions**: fact.shangzhou.zhou-conquest
- **note**: 周/商/方国；条件性/争议。

### timetable
- **order**: -1046牧野/周革殷命；-1046后西周/天命—德/宗法/封建/礼乐/册命/国人；-771平王东迁/春秋/礼崩/诸子（后续）
- **horizons**（2 项）

#### horizons
- **year**: -1046
- **note**: 周革殷命

#### horizons
- **year**: -771
- **note**: 东迁（后）
- **note**: 非自动/非“进步/解放”；周/商/方国/国人/殷遗民/春秋/诸子改变。
- **supporters**: 周王/周贵族/诸侯/国人/殷遗民（条件性）
- **bearers**: 周王/周贵族/诸侯/卿大夫/国人；《尚书》/青铜铭文/礼乐/册命
- **organizations**（2 项）

### 周王/宗周/诸侯/封建
- **name**: 周王/宗周/诸侯/封建

### 宗族/礼乐/册命/国人
- **name**: 宗族/礼乐/册命/国人
- **patrons**（1 项）

### 周王/周贵族/诸侯
- **name**: 周王/周贵族/诸侯
- **beneficiaries**: 周王/周王室/周贵族/诸侯/国人；殷遗民/商遗民（条件性/合作/抵抗）
- **burden_bearers**: 商人/殷遗民/众/奴隶/女性/儿童（-1046后）；方国/东夷/戎狄（战争/贡纳/条件性）；周/诸侯/国人/众/劳役/兵役
- **opponents**: 商/帝辛/殷遗民/东夷/方国（条件性）；不敬德/失德/诸侯/国人（批评）；春秋/礼崩/诸子（后，批评/重构）
- **rivals**: 殷遗民/商人/方国/东夷（条件性）；春秋/礼崩/诸子（后）

### relations_to_RGP
- **R**: relation.shangzhou.fang-tribute；relation.shangzhou.cult-king；relation.shangzhou.commoner
- **G**: goal.shangzhou.order
- **P**: policy.shangzhou.zhou

### conditions
- **appears_if**: fact.shangzhou.zhou-conquest
- **note**: -1046后；-1250入场条件 false，不生成。
- **evidence_refs**（1 项）

### ev.program.shangzhou.zhou
- **id**: ev.program.shangzhou.zhou
- **statement**: -1046牧野/周革殷命；《尚书》/《史记》/西周青铜铭文；天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民；后春秋/诸子；不是 -1250 已有。
- **evidence_status**: debated
- **source_refs**: 《尚书》/《史记·周本纪》；Li Feng 2013
- **status**: emergent

### provenance
- **period**: -1046—前256
- **era_band**: B2
- **year_start**: -1046
- **year_end**: -256
- **region**: OZ-01
- **notes**: 条件性纲领；-1250入场不生成；不写“封建/进步/解放”。
- **goalClusters**（1 项）

## goal.shangzhou.order
- **id**: goal.shangzhou.order
- **seat_ref**: seat.east-asia-core.shang-zhou
- **statement**: 以祭祀/占卜/上帝/祖先/贞人/青铜礼器/宗庙维持王权—神权；以内服外服/方国/侯伯/贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲维持商—方国秩序；实际有众/邑人/羌/人牲/奴隶/女性/儿童/方国负担；周—礼乐/天命/封邦建国为 -1046后条件。

### genealogy
- **program_refs**: program.shangzhou.rites-king；program.shangzhou.fang-order
- **current_refs**: current.shangzhou.ancestor-cult；current.shangzhou.fang-order
- **tradition_refs**: tradition.shangzhou.ancestor-cult；tradition.shangzhou.fang-lineage；tradition.shangzhou.bronze-ritual
- **coalition_interests**: 商王/王室：王权/祭祀/占卜/征伐；贞人/巫/史：占卜/祭祀/甲骨/礼器；贵族/邑君/妇子/臣：邑/田/族/众/礼器/祭祀；方国/侯伯：贡纳/贸易/盟誓/自主（条件性）；众/邑人/羌/人牲/奴隶：田/邑/生存（被支配）
- **dependencies**: 祭祀/占卜/上帝/祖先/贞人/甲骨；青铜礼器/宗庙/工匠/作坊；王畿/邑/族/众/邑人/臣；方国/侯伯/贡纳/朝觐/盟誓/征伐；人牲/战俘/奴隶/羌/女性/儿童
- **external_pressures**: 方国/羌/土方/鬼方/周（条件性）；王位/王子/贵族/贞人/内部冲突；战争/俘虏/人牲/贡纳/贸易；周—礼乐/天命/封建（-1046后）
- **path_dependencies**: 约前1250晚商/武丁前后；甲骨/占卜/祭祀/青铜礼器/宗庙；内服外服/方国/贡纳/征伐/人牲；-1046牧野/周革殷命（后）
- **supporters**（4 项）

### actor.shangzhou.crown
- **name**: actor.shangzhou.crown

### actor.shangzhou.diviners
- **name**: actor.shangzhou.diviners

### actor.shangzhou.nobility
- **name**: actor.shangzhou.nobility

### actor.shangzhou.fang（条件性）
- **name**: actor.shangzhou.fang（条件性）
- **payers**（3 项）

### actor.shangzhou.commoners（众/邑人/羌/人牲/奴隶/女性/儿童）
- **name**: actor.shangzhou.commoners（众/邑人/羌/人牲/奴隶/女性/儿童）

### 方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）
- **name**: 方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）

### 工匠/众/邑人（铸铜/劳役）
- **name**: 工匠/众/邑人（铸铜/劳役）
- **opponents**（3 项）

### 方国/羌/土方/鬼方/周（叛服/战争，条件性）
- **name**: 方国/羌/土方/鬼方/周（叛服/战争，条件性）

### 王位/王子/贵族/贞人（内部冲突）
- **name**: 王位/王子/贵族/贞人（内部冲突）

### 众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **name**: 众/邑人/羌/人牲/奴隶（逃亡/反抗，条件性）
- **promise**: 率民以事神：祭上帝/先公先王/祖先、占卜王事/年成/战争；以王畿—方国贡纳/征伐/田猎维持秩序；实际有众/邑人/羌/人牲/奴隶/女性/儿童的劳役/兵役/人祭/殉葬/贡纳负担。
- **criteria**（6 项）

### criteria
- **criterion**: 祭祀/占卜/上帝/祖先/王权是否维持
- **test**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle

### criteria
- **criterion**: 青铜礼器/宗庙/王权—神权是否维持
- **test**: fact.shangzhou.bronze

### criteria
- **criterion**: 方国/内服外服/贡纳/征伐是否维持
- **test**: fact.shangzhou.fang

### criteria
- **who**: 众/邑人/羌/人牲/奴隶
- **standard**: 田/邑/生存/劳役/兵役/人祭/殉葬

### criteria
- **who**: 方国/侯伯/羌/周
- **standard**: 贡纳/贸易/盟誓/自主/战争

### criteria
- **who**: 商王/贞人/贵族
- **standard**: 王权/祭祀/占卜/邑/田/礼器/贡纳
- **horizon**: 约前1250—前1046（晚商）；-1046周革殷命/周制属后续
- **tensions**: 王权/贞人/贵族/王子/王位；方国/羌/土方/鬼方/周 叛服/战争；众/邑人/羌/人牲/奴隶/女性/儿童 vs 王/贵族/贞人/祭祀；人牲/殉葬/战争/俘虏 vs 贡纳/贸易/交换；祭祀/占卜/青铜礼器 vs 农业/贡赋/战争/资源；周—礼乐/天命/封建（-1046后） vs 商—上帝/祖先/人牲（条件性）
- **test_state**: untested
- **reinterpretation_options**: “上帝/祖先/王权”可被周—天命—德/礼乐/宗法（-1046后）重释；“方国/内服外服”可被周—封建/册命/诸侯（-1046后）重释；“人牲/祭祀”可被周—礼乐/敬德/保民（-1046后）批评/变化；“大邑商/王权”可被周—殷遗民/商遗民/春秋/诸子重释

### deviation_cost
- **coalition**: 王/贵族/贞人/方国/众/邑人/羌/人牲/奴隶离心/叛服/逃亡/战争
- **current**: 上帝/祖先/王权/祭祀/占卜/方国/贡纳正当性受损
- **note**: 失信/偏离会削弱联盟，不必为固定惩罚数值。
- **evidence**（1 项）

### ev.goal.shangzhou.order
- **id**: ev.goal.shangzhou.order
- **statement**: 约前1250晚商/甲骨/殷墟/青铜礼器/宗庙/占卜/祭上帝/先公先王/祖先/人牲/殉葬；方国/侯伯/羌/土方/鬼方/周/贡纳/征伐；-1046周革殷命/周—礼乐/天命（后）。
- **evidence_status**: attested
- **source_refs**: 《甲骨文合集》/《史记》；Keightley 2000；Li Feng 2013；Chang 1980
- **notes**: W0 单 claim 顶层形式；criteria 含结构化 test（条件/谓词）；不写固定支持度；-1250商、周制为 -1046后条件。
- **policyTemplates**（3 项）

## policy.shangzhou.rites
- **id**: policy.shangzhou.rites
- **domain**: religion
- **name**: 祭祀—占卜—青铜礼器（王权—神权）
- **proposed_by**: actor.shangzhou.crown
- **forum_requirements**: venue.shangzhou.shrine
- **executors**: actor.shangzhou.crown；actor.shangzhou.diviners
- **clauses**: 祭上帝/先公先王/祖先；占卜王事/年成/战争/风雨/疾病；甲骨/贞人/宗庙。；青铜礼器/玉/祭品/人牲/殉葬/宗庙；王/贵族/贞人/工匠/众/邑人/羌/奴隶；不是现代宗教/神权专制。

### payments
- **who_pays**: actor.shangzhou.commoners（众/邑人/羌/人牲/奴隶/女性/儿童）；actor.shangzhou.fang（贡纳/人牲，条件性）
- **who_benefits**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility
- **unaccounted**: 人牲/殉葬者；女性/儿童；众/邑人/战俘/奴隶
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 祭祀/占卜/青铜礼器为 -1250 晚商既有；入口可行。
- **distortion_directions**: 王/贵族/贞人/方国/战争/人牲/贡纳不足（条件性）；占卜/祭祀/青铜/人牲/奴隶/众/邑人（条件性）；周—礼乐/天命/封建（-1046后）变化（条件性）
- **conditions**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle；fact.shangzhou.bronze
- **if_no_action**: 不祭上帝/祖先/不占卜/不铸青铜礼器：王权—神权/王/贞人/贵族/方国/众/邑人/祭祀/宗庙/礼器/人牲不立；商王/王室/贞人/贵族/方国/战争/贡纳/周（后）不稳。
- **reversibility**: 可逆性中等：祭祀/占卜/青铜礼器/人牲可调整/变化；周—礼乐/天命（-1046后）重释；商—周/王权/礼器/人牲结构部分延续/变化。
- **variants**: 晚商祭祀/占卜/甲骨/青铜礼器/人牲/殉葬；周—礼乐/天命—德/宗法/礼器/铭文（-1046后）；春秋/诸子（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 约前1250晚商
- **outcome**: 祭祀/占卜/甲骨/贞人/青铜礼器/宗庙/人牲/殉葬；王/贞人/贵族/方国/众/邑人/羌/奴隶；王权—神权；争议。
- **outcome_class**: A（条件具备）
- **sources**: 《甲骨文合集》；Keightley 2000；Chang 1980

### cross_context_examples
- **context**: -1046周革殷命/周—礼乐/天命
- **outcome**: 周—天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民；商—上帝/祖先/人牲变化；不是“进步/解放”单线。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《尚书》/《史记》；Li Feng 2013
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.shangzhou.rites
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B1
- **years**: -1250；-1046
- **facts**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle；fact.shangzhou.bronze
- **note**: 约前1250—前1046晚商；入口即可行（-1250）。
- **sources**（1 项）

### 《甲骨文合集》；Keightley 2000; Chang 1980; Allan 1991
- **label**: 《甲骨文合集》；Keightley 2000; Chang 1980; Allan 1991
- **note**: 占卜/祭祀/王权/青铜礼器/人牲/方国；甲骨/考古/商王/贞人视角。

### execution
- **executor**: actor.shangzhou.diviners
- **requires**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle；fact.shangzhou.bronze
- **delayYears**: 0
- **durationYears**: 20
- **flows**（2 项）

#### flows
- **region**: OZ-01
- **register**: oracle_bones
- **op**: add
- **value**: 100
- **unit**: 片（甲骨，试点估算）
- **note**: 甲骨/占卜/王事/祭祀；数量为试点估算，待校准。

#### flows
- **region**: OZ-01
- **register**: ritual_bronzes
- **op**: add
- **value**: 20
- **unit**: 件（青铜礼器，试点估算）
- **note**: 青铜礼器/祭祀/王/贵族；数量为试点估算，待校准。

#### distortion
- **if**: fact.shangzhou.zhou-conquest
- **direction**: -1046周革殷命/商—周战争；祭祀/占卜/青铜礼器/人牲/王权变化
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贞人/贵族/工匠
- **who_bears**: actor.shangzhou.commoners；商人/殷遗民/方国（条件性）
- **harms**: 战争/俘虏/人牲/殉葬；祭祀/占卜/青铜礼器/王权变化；商人/殷遗民/众/邑人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.shangzhou.zhou-conquest=false at -1250）；不写具体数值
- **text_concise**: 周革殷命/战争：商王/贞人/贵族/方国/众/邑人/人牲/奴隶承受；祭祀/占卜/青铜礼器/王权变化。
- **text_explicit**: -1046周革殷命/牧野/商—周战争使商王/贞人/贵族/方国/众/邑人/羌/人牲/奴隶/女性/儿童承受战争/俘虏/迁/人牲/祭祀变化；青铜礼器/甲骨/宗庙/占卜/王权部分延续/变化；周—礼乐/天命—德/宗法/封建/册命/国人/殷遗民（后）；不是“解放/进步”单线。
- **distribution**: 商王/贞人/贵族/方国/众/邑人/人牲/奴隶/女性/儿童/商人/殷遗民

###### accounting
- **counted**: 甲骨/青铜礼器/宗庙；王/贵族/贞人
- **uncounted**: 众/邑人/羌/人牲/奴隶/女性/儿童；方国/殷遗民/商人自述

#### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贞人/贵族/工匠
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 祭祀/占卜/人牲/殉葬/劳役；青铜礼器/工匠/众/邑人/奴隶；战争/俘虏/贡纳/方国

##### magnitude
- **basis**: 甲骨/人牲/青铜/贡纳数无确数；不写固定加成
- **text_concise**: 祭祀/占卜/青铜礼器/宗庙：王/贞人/贵族/方国/众/邑人/羌/人牲/奴隶承担；王权—神权/人牲/殉葬并存。
- **text_explicit**: 商王/王室祭上帝/先公先王/祖先、占卜/甲骨/贞人、青铜礼器/宗庙/人牲/殉葬；王/贞人/贵族/邑君/方国/工匠/众/邑人/羌/战俘/奴隶/女性/儿童承担劳役/兵役/人祭/殉葬/贡纳；王权—神权/礼器/祭祀/人牲；争议/不猎奇。
- **distribution**: 王/贞人/贵族/方国得利；众/邑人/羌/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 甲骨/青铜礼器/宗庙；王/贵族/贞人
- **uncounted**: 众/邑人/羌/人牲/奴隶/女性/儿童；方国/殷遗民/商人自述

#### consequenceOnExecute
- **who_orders**: 商王/王室
- **who_executes**: 贞人/贵族/工匠
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 祭祀/占卜/人牲/殉葬/劳役；青铜礼器/工匠/众/邑人/奴隶；战争/俘虏/贡纳/方国

##### magnitude
- **basis**: 甲骨/人牲/青铜/贡纳数无确数；试点估算
- **text_concise**: 祭祀/占卜/青铜礼器推进：王权—神权/宗庙/礼器/甲骨/人牲/殉葬；王/贞人/贵族/方国/众/邑人/羌/奴隶承担。
- **text_explicit**: 祭祀/占卜/青铜礼器/宗庙使甲骨/礼器/王权—神权/王/贞人/贵族/方国/众/邑人/祭祀/人牲/殉葬持续；王/贞人/贵族得利；众/邑人/羌/人牲/奴隶/女性/儿童承担；方国/战争/叛服/周（后）。
- **distribution**: 王/贞人/贵族/方国得利；众/邑人/羌/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 甲骨/青铜礼器/宗庙；王/贵族/贞人
- **uncounted**: 众/邑人/羌/人牲/奴隶/女性/儿童；方国/殷遗民/商人自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贞人/贵族/方国
- **who_bears**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.commoners；actor.shangzhou.fang
- **harms**: 祭祀/占卜/人牲/礼器不足；王权—神权/王/贵族/贞人/方国不稳；战争/周革殷命（后）/贡纳/奴隶/众/邑人

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 祭祀/占卜/青铜礼器长期废弛：王权—神权/王/贞人/贵族/方国不稳；战争/周革殷命（后）；众/邑人/奴隶承担。
- **text_explicit**: 若祭祀/占卜/青铜礼器/人牲/贡纳长期不足/不执行，商王/贞人/贵族/方国/王权—神权不稳；方国叛/羌/周/战争；众/邑人/羌/人牲/奴隶/女性/儿童承担；-1046周革殷命/周—礼乐/天命（后）；不是“神权专制永恒”。
- **distribution**: 商王/贞人/贵族/方国/众/邑人/人牲/奴隶/女性/儿童/商人/殷遗民

###### accounting
- **counted**: 甲骨/青铜礼器/宗庙；王/贵族/贞人
- **uncounted**: 众/邑人/羌/人牲/奴隶/女性/儿童；方国/殷遗民/商人自述

## policy.shangzhou.fang
- **id**: policy.shangzhou.fang
- **domain**: foreign
- **name**: 方国—贡纳—征伐（内服外服）
- **proposed_by**: actor.shangzhou.crown
- **forum_requirements**: venue.shangzhou.fang
- **executors**: actor.shangzhou.crown；actor.shangzhou.nobility
- **clauses**: 王畿/内服/外服；方国/侯/伯/甸/男/卫；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲。；商—方国/羌/土方/鬼方/周；贸易/交换/贝/玉/马/青铜/方国特产；不是现代国家/民族/帝国。

### payments
- **who_pays**: actor.shangzhou.commoners（众/邑人/羌/俘虏/人牲/奴隶/女性/儿童）；actor.shangzhou.fang（贡纳/贸易/人牲，条件性）
- **who_benefits**: actor.shangzhou.crown；actor.shangzhou.nobility；actor.shangzhou.diviners
- **unaccounted**: 人牲/战俘/奴隶；女性/儿童；众/邑人
- **delays**（1 项）

### delays
- **years**: 0
- **note**: 方国/贡纳/征伐为 -1250 晚商既有；入口可行。
- **distortion_directions**: 方国叛/不贡/联敌/战争；周/羌/方国联合（条件性）；人牲/俘虏/奴隶/众/邑人/女性/儿童（条件性）；战争/贸易/交换/贡纳不足/周革殷命（后）
- **conditions**: fact.shangzhou.fang；fact.shangzhou.bronze
- **if_no_action**: 方国/外服/贡纳/征伐/贸易/交换不立：商王/王畿/贵族/贞人/方国/羌/土方/鬼方/周/众/邑人/人牲/奴隶/战争/贡纳/王权—神权不稳；周革殷命（后）风险。
- **reversibility**: 可逆性中等：方国/贡纳/征伐/贸易可调整/叛服/战争；周—封建/册命（-1046后）；商—方国/贡纳/战争结构难完全逆转。
- **variants**: 晚商 方国/侯伯/内服外服（-1250）；周—封建/册命/诸侯（-1046后）；春秋/诸子（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: 约前1250晚商
- **outcome**: 方国/侯伯/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易；王/贵族/贞人/方国/众/邑人；方国叛服。
- **outcome_class**: A（条件具备）
- **sources**: 《甲骨文合集》；Li Feng 2013；Chang 1980

### cross_context_examples
- **context**: -1046周革殷命/周—封建
- **outcome**: 周—封建/册命/诸侯/国人/殷遗民；商—方国/贡纳/人牲变化；不是“进步/解放”单线。
- **outcome_class**: D（条件变化/后续）
- **sources**: 《尚书》/《史记》；Li Feng 2013
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.shangzhou.fang
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B1
- **years**: -1250；-1046
- **facts**: fact.shangzhou.fang；fact.shangzhou.bronze
- **note**: 约前1250—前1046晚商；入口可行。
- **sources**（1 项）

### 《甲骨文合集》；Li Feng 2013; Chang 1980
- **label**: 《甲骨文合集》；Li Feng 2013; Chang 1980
- **note**: 方国/内服外服/贡纳/征伐/人牲/贸易；甲骨/商王/贞人视角。

### execution
- **executor**: actor.shangzhou.crown
- **requires**: fact.shangzhou.fang；fact.shangzhou.bronze
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tribute_goods
- **op**: add
- **value**: 10
- **unit**: 朋（贝，试点估算）
- **note**: 方国/贡纳/贝/玉/马/俘虏/人牲；数量为试点估算，待校准。

#### distortion
- **if**: fact.shangzhou.zhou-conquest
- **direction**: 方国叛/周—商战争/-1046周革殷命；贡纳/征伐/人牲变化
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 战争/俘虏/人牲/奴隶；方国/羌/土方/鬼方/周/贡纳/征伐；商/周/众/邑人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.shangzhou.zhou-conquest=false at -1250）；不写具体数值
- **text_concise**: 方国叛/周—商战争：商王/贵族/贞人/方国/众/邑人/人牲/奴隶承受；贡纳/征伐/人牲/王权变化。
- **text_explicit**: 方国叛/不贡/联敌/周—商战争（-1046周革殷命）使商王/贵族/贞人/方国/羌/土方/鬼方/周/众/邑人/人牲/奴隶/女性/儿童承受战争/俘虏/贡纳/迁/人牲/奴隶；商—方国/内服外服/贡纳/征伐/贸易变化；周—封建/册命（后）；不是“解放/进步”单线。
- **distribution**: 商王/贵族/贞人/方国/羌/周/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 贡纳/朝觐/盟誓/征伐/田猎；战争/俘虏/人牲/奴隶/众/邑人；方国/羌/土方/鬼方/周/贸易/交换

##### magnitude
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；不写固定加成
- **text_concise**: 方国/贡纳/征伐：商王/贵族/贞人/方国/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易；众/邑人/人牲/奴隶承担。
- **text_explicit**: 商王/王室/贵族/贞人以内服外服/方国/侯伯/甸男卫/贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易/交换组织商—方国秩序；方国/羌/土方/鬼方/周/众/邑人/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲/奴隶；方国叛服/贸易/交换并存。
- **distribution**: 商王/贵族/贞人/方国得利；众/邑人/羌/俘囚/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### consequenceOnExecute
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 贡纳/朝觐/盟誓/征伐/田猎；战争/俘虏/人牲/奴隶/众/邑人；方国/羌/土方/鬼方/周/贸易/交换

##### magnitude
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；试点估算
- **text_concise**: 方国/贡纳/征伐推进：贡纳/朝觐/盟誓/贸易/贝/玉/马/人牲；王/贵族/贞人/方国得利；众/邑人/羌/人牲/奴隶承担。
- **text_explicit**: 方国/贡纳/朝觐/盟誓/征伐/田猎/贸易/交换使贡纳/贝/玉/马/俘虏/人牲/方国特产/青铜/龟甲进入王畿；商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲；方国叛服/周（后）。
- **distribution**: 商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队/方国
- **who_bears**: actor.shangzhou.crown；actor.shangzhou.nobility；actor.shangzhou.commoners；actor.shangzhou.fang
- **harms**: 方国叛/不贡/贡纳/征伐不足；战争/俘虏/人牲/奴隶/商—方国不稳；周革殷命（后）/王权/众/邑人/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 贡纳/征伐/方国秩序长期废弛：方国叛/战争/商—方国不稳；周革殷命（后）；众/邑人/人牲/奴隶承担。
- **text_explicit**: 若贡纳/朝觐/盟誓/征伐/方国秩序长期不足/不执行，方国叛/不贡/联敌/战争；商王/贵族/贞人/方国/王权—神权/贡纳/人牲不稳；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担；-1046周革殷命/周—封建（后）；不是“统一帝国永恒”。
- **distribution**: 商王/贵族/贞人/方国/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

## policy.shangzhou.zhou
- **id**: policy.shangzhou.zhou
- **domain**: membership
- **name**: 周—礼乐/宗法/天命—德（-1046后；条件性模板）
- **proposed_by**: 周王/周贵族（-1046后）
- **forum_requirements**: venue.shangzhou.court
- **executors**: 周王/周贵族/诸侯（-1046后）
- **clauses**: -1046牧野/周革殷命；天命—德/敬德/保民/周王/上帝/天；宗法/封建/礼乐/册命/国人/诸侯。；殷遗民/商人/方国/东夷/青铜/礼器/贸易；后春秋/礼崩/诸子；不是 -1250 已存在。

### payments
- **who_pays**: 商人/殷遗民/众/奴隶/女性/儿童（-1046后）；方国/东夷/戎狄（战争/贡纳，条件性）
- **who_benefits**: 周王/周贵族/诸侯/国人；殷遗民/商遗民（条件性）
- **unaccounted**: 商人/殷遗民/众/奴隶/女性/儿童；方国/东夷/戎狄
- **delays**（1 项）

### delays
- **years**: 0
- **note**: -1046后；-1250入场条件 fact.shangzhou.zhou-conquest=false，不采用。
- **distortion_directions**: 不敬德/失德/国人/诸侯/殷遗民/方国叛（条件性）；春秋/礼崩/诸子（后）；周—封建/宗法/礼乐/国人/殷遗民/商人/女性/儿童
- **conditions**: fact.shangzhou.zhou-conquest
- **if_no_action**: 周—天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民不立：周王/周贵族/诸侯/国人/商人/殷遗民/方国/东夷/戎狄/战争/礼乐/青铜/封建不稳；春秋/礼崩（后）。
- **reversibility**: 可逆性中等：周—天命—德/宗法/封建/礼乐/册命可调整/春秋/礼崩/诸子（后）；商—周/周制/礼乐/宗法/封建结构难完全逆转。
- **variants**: 周—天命—德/宗法/封建/礼乐/册命（-1046后）；春秋/礼崩/诸子（后）；秦/汉/后世（后）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: -1046后西周
- **outcome**: 周—天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民；商人/殷遗民/方国/东夷/众/奴隶/女性/儿童承担；不是“解放/进步”单线。
- **outcome_class**: A（-1046后条件具备）
- **sources**: 《尚书》/《史记》；Li Feng 2013

### cross_context_examples
- **context**: 约前1250晚商
- **outcome**: 条件未满足（zhou-conquest=false），不采用周制；商—上帝/祖先/人牲/方国/内服外服。
- **outcome_class**: C（条件不足）
- **sources**: 《甲骨文合集》；Keightley 2000
- **effect_hooks**（2 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.shangzhou.zhou
  - change_register

### applies_if
- **regions**: OZ-01
- **era_bands**: B2
- **years**: -1046；-256
- **facts**: fact.shangzhou.zhou-conquest
- **note**: -1046后；-1250入场为未来模板/候选，不在入口可行。
- **sources**（1 项）

### 《尚书》/《史记·周本纪》/西周青铜铭文；Li Feng 2013
- **label**: 《尚书》/《史记·周本纪》/西周青铜铭文；Li Feng 2013
- **note**: 周革殷命/天命—德/封建/宗法/礼乐/册命；周人/汉代史家视角。
- **notes**: 条件性模板；-1250 不在行/不可行；不写成商已有。
- **policies**（1 项）

## clause.shangzhou.fang
- **id**: clause.shangzhou.fang
- **clauseId**: clause.shangzhou.fang
- **policyRef**: policy.shangzhou.fang
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -1250
- **proposedBy**: actor.shangzhou.crown
- **forum**: venue.shangzhou.fang
- **executors**: actor.shangzhou.crown；actor.shangzhou.nobility
- **program_refs**: program.shangzhou.fang-order
- **evidence_refs**: ev.clause.shangzhou.fang

### execution
- **executor**: actor.shangzhou.crown
- **requires**: fact.shangzhou.fang；fact.shangzhou.bronze
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tribute_goods
- **op**: add
- **value**: 20
- **unit**: 朋（贝，试点估算）
- **note**: 方国/贡纳/贝/玉/马/人牲；数量为试点估算，待校准。

#### distortion
- **if**: fact.shangzhou.zhou-conquest
- **direction**: 方国叛/周—商战争/-1046周革殷命；贡纳/征伐/人牲变化
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 战争/俘虏/人牲/奴隶；方国/羌/土方/鬼方/周/贡纳/征伐；商/周/众/邑人/女性/儿童

###### magnitude
- **basis**: 条件性失真（fact.shangzhou.zhou-conquest=false at -1250）；不写具体数值
- **text_concise**: 方国叛/周—商战争：商王/贵族/贞人/方国/众/邑人/人牲/奴隶承受；贡纳/征伐/人牲/王权变化。
- **text_explicit**: 方国叛/不贡/联敌/周—商战争（-1046周革殷命）使商王/贵族/贞人/方国/羌/土方/鬼方/周/众/邑人/人牲/奴隶/女性/儿童承受战争/俘虏/贡纳/迁/人牲/奴隶；商—方国/内服外服/贡纳/征伐/贸易变化；周—封建/册命（后）；不是“解放/进步”单线。
- **distribution**: 商王/贵族/贞人/方国/羌/周/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 贡纳/朝觐/盟誓/征伐/田猎；战争/俘虏/人牲/奴隶/众/邑人；方国/羌/土方/鬼方/周/贸易/交换

##### magnitude
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；不写固定加成
- **text_concise**: 方国/贡纳/征伐：商王/贵族/贞人/方国/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易；众/邑人/人牲/奴隶承担。
- **text_explicit**: 商王/王室/贵族/贞人以内服外服/方国/侯伯/甸男卫/贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易/交换组织商—方国秩序；方国/羌/土方/鬼方/周/众/邑人/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲/奴隶；方国叛服/贸易/交换并存。
- **distribution**: 商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### consequenceOnExecute
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 贡纳/朝觐/盟誓/征伐/田猎；战争/俘虏/人牲/奴隶/众/邑人；方国/羌/土方/鬼方/周/贸易/交换

##### magnitude
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；试点估算
- **text_concise**: 方国/贡纳/征伐推进：贡纳/朝觐/盟誓/贸易/贝/玉/马/人牲；王/贵族/贞人/方国得利；众/邑人/羌/人牲/奴隶承担。
- **text_explicit**: 方国/贡纳/朝觐/盟誓/征伐/田猎/贸易/交换使贡纳/贝/玉/马/俘虏/人牲/方国特产/青铜/龟甲进入王畿；商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲；方国叛服/周（后）。
- **distribution**: 商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队/方国
- **who_bears**: actor.shangzhou.crown；actor.shangzhou.nobility；actor.shangzhou.commoners；actor.shangzhou.fang
- **harms**: 方国叛/不贡/贡纳/征伐不足；战争/俘虏/人牲/奴隶/商—方国不稳；周革殷命（后）/王权/众/邑人/女性/儿童

###### magnitude
- **basis**: 拖欠/不执行的条件性后果；不写固定数值
- **text_concise**: 贡纳/征伐/方国秩序长期废弛：方国叛/战争/商—方国不稳；周革殷命（后）；众/邑人/人牲/奴隶承担。
- **text_explicit**: 若贡纳/朝觐/盟誓/征伐/方国秩序长期不足/不执行，方国叛/不贡/联敌/战争；商王/贵族/贞人/方国/王权—神权/贡纳/人牲不稳；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担；-1046周革殷命/周—封建（后）；不是“统一帝国永恒”。
- **distribution**: 商王/贵族/贞人/方国/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述
- **obligations**（1 项）

## obligation.shangzhou.tribute
- **id**: obligation.shangzhou.tribute
- **instance**: relation.shangzhou.fang-tribute
- **type**: 贡纳—朝觐—盟誓（方国/侯伯—商王）
- **terms**: 方国/侯伯/羌/土方/鬼方/周等贡纳（贝/玉/马/牲畜/俘虏/人牲/方国特产）/朝觐/盟誓/征伐/田猎；商王/贵族/贞人；众/邑人/羌/俘虏/人牲/奴隶承担战争/贡纳/人牲/劳役。
- **status**: active
- **addedYear**: -1250
- **executor**: actor.shangzhou.fang

### execution
- **executor**: actor.shangzhou.fang
- **requires**: fact.shangzhou.fang
- **delayYears**: 0
- **durationYears**: 20
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: tribute_goods
- **op**: add
- **value**: 5
- **unit**: 朋（贝，试点估算）
- **note**: 方国贡纳/贝/玉/马/人牲；数量为试点估算，待校准。

#### distortion
- **if**: fact.shangzhou.zhou-conquest
- **direction**: 方国叛/不贡/周—商战争/-1046周革殷命；贡纳/人牲变化
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.fang；actor.shangzhou.commoners
- **harms**: 贡纳/朝觐/盟誓/征伐/人牲；战争/俘虏/迁/奴隶；方国/羌/土方/鬼方/周/众/邑人/人牲/女性/儿童

###### magnitude
- **basis**: 条件性失真；不写具体数值
- **text_concise**: 方国叛/不贡/周—商战争：贡纳/人牲/朝觐/征伐变化；方国/众/邑人/人牲/奴隶/女性/儿童承担。
- **text_explicit**: 方国叛/不贡/联敌/周—商战争使贡纳/朝觐/盟誓/征伐/人牲/贸易/交换变化；方国/羌/土方/鬼方/周/众/邑人/俘虏/人牲/奴隶/女性/儿童承受战争/俘虏/迁/人牲/奴隶；商王/贵族/贞人/方国/王权—神权不稳；-1046周革殷命（后）。
- **distribution**: 方国/商王/贵族/贞人/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/朝觐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### consequence
- **who_orders**: 方国/侯伯/商王
- **who_executes**: 方国/侯伯/首领/商王/贵族/贞人
- **who_bears**: actor.shangzhou.commoners；actor.shangzhou.fang（条件性）
- **harms**: 贡纳/朝觐/盟誓/征伐/田猎/人牲；战争/俘虏/人牲/奴隶/众/邑人；方国/羌/土方/鬼方/周/贸易/交换

##### magnitude
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；不写精确数字
- **text_concise**: 方国/侯伯向商王贡纳/朝觐/盟誓/征伐/人牲/贸易；商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担。
- **text_explicit**: 方国/侯伯/羌/土方/鬼方/周等向商王/王畿贡纳贝/玉/马/牲畜/俘虏/人牲/方国特产，朝觐/盟誓/征伐/田猎；商王/贵族/贞人/方国得利；方国/众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲/劳役；方国叛服/贸易/交换。
- **distribution**: 商王/贵族/贞人/方国得利；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承担

##### accounting
- **counted**: 方国/贡纳/朝觐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 商王/王室
- **who_executes**: 贵族/贞人/军队
- **who_bears**: actor.shangzhou.fang；actor.shangzhou.commoners
- **harms**: 方国叛/不贡/贡纳/征伐不足；战争/俘虏/人牲/奴隶/商—方国不稳；周革殷命（后）/众/邑人/人牲/奴隶/女性/儿童

###### magnitude
- **basis**: 拖欠的条件性后果；不写固定数值
- **text_concise**: 方国贡纳/朝觐/盟誓长期拖欠：方国叛/不贡/战争/人牲；商王/贵族/贞人/方国/众/邑人/人牲/奴隶/女性/儿童承担；周革殷命（后）。
- **text_explicit**: 若方国/侯伯贡纳/朝觐/盟誓/征伐长期拖欠/不执行，商王/贵族/贞人征伐/战争/俘虏/人牲/奴隶；方国叛/不贡/联敌/周（后）；商—方国/内服外服/王权—神权不稳；众/邑人/羌/俘虏/人牲/奴隶/女性/儿童承受；-1046周革殷命（后）。
- **distribution**: 方国/商王/贵族/贞人/众/邑人/人牲/奴隶/女性/儿童

###### accounting
- **counted**: 方国/贡纳/朝觐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童；方国/周自述

### consequence
- **note**: 拖欠→征伐/战争/俘虏/人牲/奴隶；条件性，无固定数值。
- **evidence_refs**: ev.obligation.shangzhou.tribute
- **outcomes**（2 项）

## outcome.shangzhou.human-sacrifice
- **id**: outcome.shangzhou.human-sacrifice
- **who_orders**（1 项）

### 商王/王室/贵族/贞人
- **name**: 商王/王室/贵族/贞人
- **who_executes**（2 项）

### 贞人/巫/史/贵族/邑君/军队
- **name**: 贞人/巫/史/贵族/邑君/军队

### 工匠/众/邑人（祭祀/铸铜/劳役，条件性）
- **name**: 工匠/众/邑人（祭祀/铸铜/劳役，条件性）
- **who_bears**（4 项）

### 羌/战俘/人牲
- **name**: 羌/战俘/人牲

### 奴隶/众/邑人
- **name**: 奴隶/众/邑人

### 女性/儿童
- **name**: 女性/儿童

### 被战争/俘虏/贡纳波及的方国/羌/土方/鬼方/周（条件性）
- **name**: 被战争/俘虏/贡纳波及的方国/羌/土方/鬼方/周（条件性）
- **harms**: 人祭/人牲/殉葬/杀戮；战争/俘虏/迁徙/奴隶；劳役/兵役/贡纳/铸铜/农耕；家庭分离/女性/儿童/众/邑人

### magnitude
- **basis**: 《甲骨文合集》/殷墟祭祀坑/妇好墓/青铜器载人牲/殉葬/战争/俘虏；具体数量/频率/规模有争议；本包不写精确数字；不猎奇。
- **note**: 不写具体人牲数/杀戮数；不把商=野蛮。
- **distribution**: 羌/战俘/人牲/奴隶/众/邑人/女性/儿童承担人祭/殉葬/战争/劳役；商王/王室/贵族/贞人/祭祀/王权得利/正当化；方国/羌/土方/鬼方/周承担战争/俘虏/贡纳。
- **text_concise**: 甲骨/祭祀/人牲/殉葬：羌/战俘/人牲/奴隶/众/邑人被祭/殉/战争/劳役；王/贵族/贞人/祭祀/王权。
- **text_explicit**: 晚商以甲骨/占卜/祭祀/人牲/殉葬/青铜礼器/宗庙实践王权—神权；羌/战俘/人牲/奴隶/众/邑人/女性/儿童被祭/殉/战争/俘虏/劳役/贡纳；商王/王室/贵族/贞人/祭祀/王权/贵族得利/正当化；方国/羌/土方/鬼方/周承担战争/俘虏/贡纳/人牲；不是“进步/落后”的等级叙事本质；规模/性质争议。
- **mechanism_effects**: emit_consequence；add_obligation
- **sources**（2 项）

### 《甲骨文合集》；殷墟考古/祭祀坑/妇好墓；Chang 1980
- **label**: 《甲骨文合集》；殷墟考古/祭祀坑/妇好墓；Chang 1980
- **note**: 人祭/人牲/殉葬/战争/俘虏；甲骨/考古/商王/贞人视角。

### Keightley 2000; Allan 1991; Li Feng 2013
- **label**: Keightley 2000; Allan 1991; Li Feng 2013
- **note**: 占卜/祭祀/人牲/王权/青铜/商周；解释争议。
- **contestation**（1 项）

### contestation
- **note**: 人祭/人牲/殉葬数量/频率/规模/宗教/政治/恐怖解释有争议；本包不写具体数字/不猎奇/不本质化。

### memory
- **note**: 甲骨/青铜/后世周人/汉代史官（《尚书》《史记》）记录；众/邑人/羌/人牲/奴隶/女性/儿童无自述；周—礼乐/天命（-1046后）记忆/批评。

### accounting
- **counted**: 甲骨/青铜/宗庙；王/贵族/贞人；人牲/殉葬/战争/俘虏（甲骨/考古）
- **uncounted**: 众/邑人/羌/人牲/奴隶/女性/儿童自述；被祭/殉者姓名/社群；人牲数量/规模争议

## outcome.shangzhou.fang-tribute
- **id**: outcome.shangzhou.fang-tribute
- **who_orders**（1 项）

### 商王/王室/贵族/贞人
- **name**: 商王/王室/贵族/贞人
- **who_executes**（1 项）

### 方国/侯伯/首领/商王/贵族/军队
- **name**: 方国/侯伯/首领/商王/贵族/军队
- **who_bears**（4 项）

### 众/邑人
- **name**: 众/邑人

### 羌/俘虏/人牲/奴隶
- **name**: 羌/俘虏/人牲/奴隶

### 方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）
- **name**: 方国/羌/土方/鬼方/周（战争/贡纳/人牲，条件性）

### 女性/儿童
- **name**: 女性/儿童
- **harms**: 战争/征伐/俘虏/杀戮；贡纳/贝/玉/马/牲畜/人牲/奴隶；劳役/兵役/田猎/迁徙/家庭分离；方国/羌/土方/鬼方/周/商/周/众/邑人/女性/儿童

### magnitude
- **basis**: 《甲骨文合集》/殷墟/《史记》载方国/贡纳/征伐/俘虏/人牲；具体数量/年代/方国归属有争议；本包不写精确数字。
- **note**: 不写具体战争/俘虏/贡纳数；不写“商=统一帝国”。
- **distribution**: 方国/羌/土方/鬼方/周/众/邑人/俘虏/人牲/奴隶/女性/儿童承担战争/贡纳/人牲/劳役；商王/贵族/贞人/方国得利；不是“民族/文明战争”。
- **text_concise**: 方国/贡纳/征伐/田猎：贝/玉/马/牲畜/俘虏/人牲/奴隶进入王畿；方国/羌/众/邑人/人牲/奴隶/女性/儿童承担战争/贡纳/人牲。
- **text_explicit**: 商王/贵族/贞人以内服外服/方国/侯伯/贡纳/朝觐/盟誓/征伐/田猎组织商—方国；方国/羌/土方/鬼方/周/众/邑人/俘虏/人牲/奴隶/女性/儿童承担战争/俘虏/贡纳/人牲/劳役；贝/玉/马/牲畜/青铜/龟甲/方国特产/俘虏/人牲进入王畿；方国叛服/贸易/交换；不是“单一集权王朝/族群战争”的叙事。
- **mechanism_effects**: add_obligation；change_register
- **sources**（1 项）

### 《甲骨文合集》；殷墟/《史记·殷本纪》；Li Feng 2013; Chang 1980
- **label**: 《甲骨文合集》；殷墟/《史记·殷本纪》；Li Feng 2013; Chang 1980
- **note**: 方国/贡纳/征伐/人牲/贸易；甲骨/商王/周人视角。
- **contestation**（1 项）

### contestation
- **note**: 方国/地望/战争/贡纳/人牲/年代有争议；方国/羌/周自述少；本包不写具体方国名单/数字。

### memory
- **note**: 甲骨/殷墟/《史记》多经商王/贞人/周人/汉代史官；方国/羌/土方/鬼方/周/众/邑人/女性/儿童自述少。

### accounting
- **counted**: 方国/贡纳/征伐/人牲；王/贵族/贞人
- **uncounted**: 众/邑人/羌/俘虏/人牲/奴隶/女性/儿童自述；方国/周自述；战争/俘虏/贡纳数字争议
- **facts**（6 项）

## fact.shangzhou.ancestor-cult
- **id**: fact.shangzhou.ancestor-cult
- **region_id**: OZ-01
- **domain**: 祭祀/王权
- **aspect**: 合
- **statement**: 约前1250晚商（武丁前后）以祭上帝/先公先王/祖先、宗庙/青铜礼器/人牲/殉葬/占卜实践王权—神权；王/王室/贞人/贵族/邑君；不是“独立教会/现代宗教/神权专制”。
- **evidence**: 《甲骨文合集》/殷墟/青铜器/宗庙；Keightley/Chang/Allan；解释有争议。
- **carrier**: actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility
- **constraint**: 王/贞人/贵族/方国/祭祀/占卜/人牲/礼器；周—礼乐/天命（-1046后）；不是现代宗教/神权专制。

### trend
- **direction**: stable
- **evidence**: 约前1250晚商；甲骨/青铜/宗庙/人牲；-1046周革殷命/周—礼乐/天命（后）。
- **valid_from**: -1250
- **valid_to**: -1046
- **sources**（1 项）

### 《甲骨文合集》；Keightley 2000; Chang 1980; Allan 1991
- **label**: 《甲骨文合集》；Keightley 2000; Chang 1980; Allan 1991
- **note**: 占卜/祭祀/王权/青铜/人牲；商王/贞人视角；争议。

## fact.shangzhou.oracle
- **id**: fact.shangzhou.oracle
- **region_id**: OZ-01
- **domain**: 占卜/文字
- **aspect**: 知
- **statement**: 晚商甲骨/占卜/贞人/甲骨文/卜辞；王事/年成/战争/风雨/疾病/田猎/祭祀；贞人/王/贵族；甲骨/龟甲/兽骨/钻凿/兆；不是“无文字/无历史”。
- **evidence**: 《甲骨文合集》/殷墟；Keightley；甲骨释读/占卜/王权解释有争议。
- **carrier**: actor.shangzhou.diviners；actor.shangzhou.crown；actor.shangzhou.nobility
- **constraint**: 甲骨/占卜/贞人/王/贵族/方国/祭祀；卜辞非全部历史；周—礼乐/天命（-1046后）占卜/文字变化。

### trend
- **direction**: stable
- **evidence**: 约前1250晚商；甲骨/占卜/贞人；-1046后周—礼乐/天命/青铜铭文/占卜变化。
- **valid_from**: -1250
- **valid_to**: -1046
- **sources**（1 项）

### 《甲骨文合集》；Keightley 2000; Allan 1991
- **label**: 《甲骨文合集》；Keightley 2000; Allan 1991
- **note**: 甲骨/占卜/贞人/王事/祭祀；商王/贞人视角；争议。

## fact.shangzhou.fang
- **id**: fact.shangzhou.fang
- **region_id**: OZ-01
- **domain**: 外服/军
- **aspect**: 合
- **statement**: 约前1250晚商王畿/内服/外服；方国/侯/伯/甸/男/卫/羌/土方/鬼方/周；贡纳/朝觐/盟誓/征伐/田猎/俘虏/人牲/贸易；不是“统一帝国/方国=部落”。
- **evidence**: 《甲骨文合集》/殷墟/《史记·殷本纪》；Li Feng/Chang；方国/地望/关系/年代有争议。
- **carrier**: actor.shangzhou.crown；actor.shangzhou.fang；actor.shangzhou.nobility
- **constraint**: 方国/侯伯/羌/土方/鬼方/周/贡纳/征伐/贸易/叛服；周—封建/册命（-1046后）；不写统一帝国/民族。

### trend
- **direction**: stable
- **evidence**: 约前1250晚商；方国/内服外服/贡纳/征伐/贸易；-1046周革殷命/周—封建（后）。
- **valid_from**: -1250
- **valid_to**: -1046
- **sources**（1 项）

### 《甲骨文合集》；Li Feng 2013; Chang 1980；《史记·殷本纪》
- **label**: 《甲骨文合集》；Li Feng 2013; Chang 1980；《史记·殷本纪》
- **note**: 方国/贡纳/征伐/贸易/周；商王/周人视角；争议。

## fact.shangzhou.bronze
- **id**: fact.shangzhou.bronze
- **region_id**: OZ-01
- **domain**: 工
- **aspect**: 器
- **statement**: 晚商青铜冶铸/礼器/兵器/工具/陶范/矿料/铜/锡/作坊/工匠；青铜礼器/玉/骨/陶/纺织/族徽/铭文；王/贵族/贞人/祭祀/战争/工匠/众/邑人/奴隶；商—方国/矿料/交换；不是“青铜=文明等级”。
- **evidence**: 殷墟/青铜器/作坊/《甲骨文合集》；Chang/Li Feng；技术/矿料/工匠/交换细节有争议。
- **carrier**: actor.shangzhou.nobility；actor.shangzhou.diviners；actor.shangzhou.commoners（工匠/众/邑人/奴隶）
- **constraint**: 青铜/玉/骨/陶/纺织/矿料/工匠/作坊/王/贵族/贞人/祭祀/战争；商—方国/矿料/交换；周—礼乐/铭文（-1046后）；不是文明等级。

### trend
- **direction**: stable
- **evidence**: 约前1250晚商；青铜/礼器/兵器/作坊/工匠；-1046后周—礼乐/青铜铭文/册命。
- **valid_from**: -1250
- **valid_to**: -1046
- **sources**（1 项）

### Chang 1980; Li Feng 2013；殷墟考古/青铜器
- **label**: Chang 1980; Li Feng 2013；殷墟考古/青铜器
- **note**: 青铜/礼器/作坊/工匠/矿料/祭祀；考古/器物。

## fact.shangzhou.human-sacrifice
- **id**: fact.shangzhou.human-sacrifice
- **region_id**: OZ-01
- **domain**: 祭祀/暴力
- **aspect**: 安
- **statement**: 晚商甲骨/殷墟祭祀坑/妇好墓/青铜器载人祭/人牲/殉葬/战争/俘虏/羌/奴隶/众/邑人/女性/儿童；王/贵族/贞人/祭祀/王权；规模/性质/解释有争议；不是“文明/野蛮/原始宗教”本质。
- **evidence**: 《甲骨文合集》/殷墟/祭祀坑/妇好墓；Keightley/Chang/Allan；数量/频率/解释有争议。
- **carrier**: actor.shangzhou.commoners（羌/战俘/人牲/奴隶/众/邑人/女性/儿童）；actor.shangzhou.crown；actor.shangzhou.diviners；actor.shangzhou.nobility
- **constraint**: 人祭/人牲/殉葬/战争/俘虏/奴隶/羌/众/邑人/女性/儿童；规模/性质/解释有争议；不猎奇/不本质化。

### trend
- **direction**: stable
- **evidence**: 晚商甲骨/殷墟/人祭/殉葬；-1046周—礼乐/天命/人祭变化（后）；争议。
- **valid_from**: -1250
- **valid_to**: -1046
- **sources**（1 项）

### 《甲骨文合集》；殷墟考古/祭祀坑/妇好墓；Chang 1980; Keightley 2000
- **label**: 《甲骨文合集》；殷墟考古/祭祀坑/妇好墓；Chang 1980; Keightley 2000
- **note**: 人祭/人牲/殉葬/战争/俘虏；甲骨/考古；争议。

## fact.shangzhou.zhou-conquest
- **id**: fact.shangzhou.zhou-conquest
- **region_id**: OZ-01
- **domain**: 政/军
- **aspect**: 安
- **statement**: -1046（传统/学界约）牧野之战/周革殷命；周—天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民；-1250入场未发生（条件性）；不写成商已有。
- **evidence**: 《尚书》/《史记·周本纪》/西周青铜铭文；Li Feng；灭商年代（-1046等）/周制有争议。
- **carrier**: 周王/周贵族/诸侯/国人/殷遗民（-1046后）
- **constraint**: -1046后；周—天命—德/宗法/封建/礼乐/册命/国人/诸侯/殷遗民；-1250未发生；不写成商已有/周=进步。

### trend
- **direction**: worsening
- **evidence**: -1046牧野/周革殷命；周—礼乐/天命/封建；-1250入场 false。
- **valid_from**: -1046
- **valid_to**: -256
- **sources**（1 项）

### 《尚书》/《史记·周本纪》/西周青铜铭文；Li Feng 2013
- **label**: 《尚书》/《史记·周本纪》/西周青铜铭文；Li Feng 2013
- **note**: 周革殷命/周制；周人/汉代史家视角；争议。
- **registers**（3 项）

## registers
- **region**: OZ-01
- **register**: oracle_bones
- **value**: 150000
- **unit**: 片（甲骨，试点估算）
- **year**: -1250
- **basis**: 殷墟出土甲骨约十余万片（约数/争议；非全部可读）；据《甲骨文合集》/殷墟考古估算，待校准。
- **note**: 试点估算；不代表全部甲骨/人口。

## registers
- **region**: OZ-01
- **register**: ritual_bronzes
- **value**: 0
- **unit**: 件（青铜礼器，试点估算）
- **year**: -1250
- **basis**: 商代青铜礼器出土/传世数量无确数；初始0，规则执行后按试点估算增加，待校准。
- **note**: 规则用领域量；不显示为排名/分数。

## registers
- **region**: OZ-01
- **register**: tribute_goods
- **value**: 0
- **unit**: 朋（贝，试点估算）
- **year**: -1250
- **basis**: 方国/贡纳/贝/玉/马/人牲数无确数；初始0，规则执行后按试点估算增加，待校准。
- **note**: 规则用领域量；不代表精确贡纳/贸易。
- **flows**（2 项）

## flow.shangzhou.oracle
- **id**: flow.shangzhou.oracle
- **region**: OZ-01
- **register**: oracle_bones
- **op**: add
- **value**: 50
- **unit**: 片（甲骨，试点估算）
- **requires**: fact.shangzhou.ancestor-cult；fact.shangzhou.oracle
- **startYear**: -1250
- **endYear**: -1046
- **note**: 以占卜/祭祀/王事/甲骨为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《甲骨文合集》；Keightley 2000

## flow.shangzhou.tribute
- **id**: flow.shangzhou.tribute
- **region**: OZ-01
- **register**: tribute_goods
- **op**: add
- **value**: 5
- **unit**: 朋（贝，试点估算）
- **requires**: fact.shangzhou.fang
- **startYear**: -1250
- **endYear**: -1046
- **note**: 以方国/贡纳/朝觐/贸易为基础的年度领域量流量；非固定加成；试点估算，待校准。
- **evidence_refs**: 《甲骨文合集》；Li Feng 2013
