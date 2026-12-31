# 澳大利亚原住民 · seat.australia-melanesia.aboriginal-australia

- 编号：seat.australia-melanesia.aboriginal-australia
- 入局年：-10000
- 起始年：-10000；主盘终年 1900
- 该席全部可入局年（号表）：-10000（本文件为其中 -10000 年）
- 来源条数：11
- 原文字数（汉字，含全部字段）：约 19,584
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.australia-melanesia.aboriginal-australia
- **dossier_ref**: dossier.australia-melanesia.aboriginal-australia
- **area_era_ref**: OZ-12-B0
- **start_year**: -10000
- **entry_year**: -10000
- **entry_period**: E0

## arena
- **forums**: 长老/仪式专家/亲属群体的口传议事（非国家、非常设议会；各地差异极大）；仪式/成年礼/歌会/宴飨/圣地照护场合；跨群体婚姻/交换/纠纷裁断与赔偿场合（邻接语言群体之间）
- **vetoes**: 长老/仪式专家的规则与禁忌（梦创/歌线/圣地义务）；亲属—语言群体的义务、圣地/水源/歌线的约束（非人为“否决”也包含季节/火/水条件）；火/水/季节/生态条件：火耕失当、干旱、资源不足会限制行动（非政治否决）
- **ruling_coalition**: 长老与仪式专家（梦创/歌线/仪式/亲属/土地知识的权威；无国家常设机构）；亲属—语言群体的成年成员（劳动/仪式/婚姻义务的承担者与决定者）；歌者/讲述者/火管理者/妇女采集者等（知识/生态实践角色；各地不同，不能统一化）
- **initial_goal_cluster_refs**: goal.abor.0
- **initial_current_refs**: current.abor.dreaming_law；current.abor.fire_country
- **in_force_policies**: clause.abor.fire；clause.abor.ceremony
- **actor_refs**: actor.abor.elders；actor.abor.firekeeper；actor.abor.women；actor.abor.youth

## entry_card
- **who_rules**: 不存在国家/中央统治者：各地由长老、仪式专家、亲属—语言群体与梦创/歌线/惯行义务组织；本席是“多语言—多地区群体”的复合，不是单一政体/民族。
- **promise**: 照护土地/圣地/歌线/水源，维系亲属/分享/仪式义务与知识传承（各地表述不同，不是国家承诺；不写“富裕/秩序/进步”）。
- **who_waits_for_failure**: 不守梦创/歌线/亲属义务、破坏圣地、火耕失当或争夺资源者（内部）；殖民者、传教/保护政策/牧场/国家（1788 后，非 B0 已发生）。
- **debts**: 对圣地/歌线/水源/亲属/后代的照护义务；对邻接群体的交换/婚姻/仪式/赔偿义务；对梦创/祖先/歌线的仪式责任（口传/实践）
- **bottlenecks**: fact.abor.dreaming_land：土地/圣地义务与资源需求叠加；不是“无主”，也不是无限；fact.abor.fire_mosaic：火耕/季节管理受季节/降水/风/火控制度制约；范围/程度/“农业”定性 disputed；fact.abor.oral_tradition：知识靠口传/仪式/实践/岩画；无文字，传承靠长老/歌者/亲属/语言群体（后史殖民压力）
- **undercurrents**: 火耕/圣地/资源管理中的内部争议与调整（各地不同）；语言/仪式/知识传承的代际差异与断裂风险（各地不同；后史殖民压力加剧）；殖民/疾病/土地剥夺/传教/保护政策（1788 后；不提前写成 B0 事件）
- **paths**: 延续季节/火耕/仪式/亲属/交换秩序（非自动：受生态、冲突与后史殖民影响）；以仪式/交换/婚姻/赔偿调整冲突与资源（内部机制；无国家）；后史：殖民/土地剥夺/传教/保护政策→抵抗/适应/请愿/土地权运动（1788 后，扩展；非自动）
- **regions**: OZ-12；SR-12-01
- **world_mode**: historical_mixed

## horizon
- **label**: B0 深时（前10000—前3500）；本席 canonical 可用 B0—B5，本 pack 取 entry_year -10000
- **note**: 不把1788/1992写成B0；后史见 transition/扩展。

## visibility
- **level**: public
- **note**: 本 pack 取 B0；后史（1788 后）仅作扩展/过渡标注。
- **composite_note**: 复合处境：澳大利亚原住民非单数整体（多语言—民族—地区；Yolŋu、Arrernte、Noongar 等为后世记录的例子，不是B0固定边界）；B0无文字，靠考古（岩画/营地/火塘/贝丘/墓葬）、口传/歌线、19—20世纪民族志/原住民自述重建；火耕范围/程度有争议（Dark Emu 辩论）；不写“原始/无政治/待现代化/无主地”。
- **evidence**（5 项）

## ev.abor.occupation
- **id**: ev.abor.occupation
- **statement**: 澳大利亚大陆至少6.5万年前已有人类居住（Madjedbede 等遗址；年代学仍在讨论）；此后数万年多语言—多地区社会持续。
- **evidence_status**: debated
- **source_refs**: Mulvaney & Kamminga 1999；Macintyre 2020；David 2002

## ev.abor.rockart
- **id**: ev.abor.rockart
- **statement**: 岩画/营地/火塘/贝丘/墓葬/赭石等考古显示长期的土地/仪式/生计实践；不是“无历史/无文化”。
- **evidence_status**: attested
- **source_refs**: Mulvaney & Kamminga 1999；David 2002；Gammage 2011

## ev.abor.fire
- **id**: ev.abor.fire
- **statement**: 火耕/镶嵌式烧荒（mosaic burning）有考古/生态/民族志证据；范围、程度与是否“农业”有争议（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

## ev.abor.languages
- **id**: ev.abor.languages
- **statement**: 澳大利亚原住民有数百种语言/众多语言群体（后史记录）；亲属/仪式/土地制度各地差异极大；“澳大利亚原住民”是外部集体类别。
- **evidence_status**: attested
- **source_refs**: Macintyre 2020；Langton 1993；Reynolds 1981

## ev.abor.colonial
- **id**: ev.abor.colonial
- **statement**: 1788年后英国入侵/边疆暴力/疾病/土地剥夺/传教/保护政策/被带走一代；1992 Mabo 后土地权；属B0后扩展，不在本 pack B0。
- **evidence_status**: attested
- **source_refs**: Reynolds 1981；Macintyre 2020；Russell 2005；Mabo 1992
- **disputes**: Madjedbede 6.5万年/最早人类居住年代是否可靠（年代学争议；不同遗址/方法）；火耕/镶嵌式烧荒的范围、强度与“农业/管理”定性（Gammage/Pascoe vs Sutton & Walshe 等）；接触时原住民人口估计（数十万至百万+；方法/口径争议）；“澳大利亚原住民”作为统一类别会抹平语言/地区差异（本 pack 明确其为复合；不写单一政体/民族）；梦创/歌线的翻译与多样性（各地称谓/概念不同；不能统一为单一“宗教/神话”）；殖民后遗/被带走一代/土地权/主权（后史；各群体经历不同）

## composite_mark
- **type**: composite
- **reason**: 本席是多语言—多地区原住民群体的复合处境；无单一政体/中央机构；B0无文字，源据考古/口传/后世民族志。
- **attested_part**: 至少6.5万年人类居住、岩画/营地/火塘/贝丘/墓葬、区域火耕/季节管理（程度争议）、多语言群体与亲属—仪式—土地义务（后世记录）。
- **composite_part**: “澳大利亚原住民”作为集体名称/统一的长老、火管理者、妇女、入会者位置为跨地区复合概括；各地语言/仪式/亲属/土地制度差异极大；不写死某一具体群体/人物/仪式细节。
- **source_confidence**: composite
- **notes**: W2 试点；B0 取非国家/口传/复合路径；后史仅作扩展。

## 档案与史料说明（dossier）

- **id**: dossier.australia-melanesia.aboriginal-australia

## names
- **endonym**: 无单一自称；各地语言—民族群体各有自称（如 Yolŋu、Arrernte、Noongar 等，后世记录；B0 无文字、边界不固定）
- **exonyms**: Aboriginal Australians（现代/殖民分类）；澳大利亚原住民；Aborigines（历史词，常带本质化/贬义）
- **period**: 至少6.5万年前—今（B0 取深时；本 pack entry_year -10000）

## composite_mark
- **type**: composite
- **reason**: 多语言—多地区原住民群体的复合处境；无单一政体；B0 无文字，依赖考古/口传/后世民族志。
- **attested_part**: 考古（岩画/营地/火塘/贝丘/墓葬）、口传/歌线、语言群体与亲属—仪式—土地义务（19—20世纪记录）；19世纪前无数百年文字记录。
- **composite_part**: 统一的长老/火管理者/妇女/入会者角色、单一“梦创/歌线”概括与“澳大利亚原住民”整体名称为复合；各地语言、亲属、仪式、火耕/土地制度差异极大，不写死。
- **real_name_status**: debated
- **composite_provenance**: “澳大利亚原住民”是外部集体类别，非单一自称/政体；各地语言—民族—地区（后世记录如 Yolŋu、Arrernte、Noongar 等）差异极大。B0 无文字：据考古（Madjedbede、岩画、贝丘、火塘）、口传/歌线、19—20世纪民族志/语言记录/原住民自述；后世记录带殖民/翻译/记忆过滤。
- **prototype_refs**: 原型：多语言—多地区澳大利亚原住民社会（非单一政体，复合）
- **basis**: earth-grounded-composite
- **fictionalization_note**: 不虚构“部落/酋长/国王”；不写单一民族/统一政体；不写死人物/仪式细节；梦创等术语标地域/称谓差异；后史不写成B0。
- **region_refs**: OZ-12；SR-12-01
- **production_facts**: fact.abor.dreaming_land；fact.abor.fire_mosaic；fact.abor.rock_art；fact.abor.oral_tradition；fact.abor.population_estimate
- **relation_instances**: rel.abor.kinland；rel.abor.fire_country；rel.abor.exchange
- **tradition_refs**: trad.abor.dreaming；trad.abor.fire；trad.abor.kindred；trad.abor.country
- **actor_refs**: actor.abor.elders；actor.abor.firekeeper；actor.abor.women；actor.abor.youth
- **institution_refs**: inst.abor.dreaming_law；inst.abor.fire_mosaic；inst.abor.kindred
- **internal_differences**: 语言/地区：数百种语言与众多地区社会；内陆沙漠、热带北岸、东南河岸/高地、塔斯马尼亚等生态—社会差异极大（Yolŋu、Arrernte、Noongar 等只是后世例子，非B0固定边界）；亲属/婚姻/仪式/性别：母系/父系/双系、年龄/婚姻规则、仪式组织与性别分工各地不同；不能把“妇女=采集者/男性=猎人”当普遍铁律；土地/火耕：火耕/镶嵌式烧荒的范围与强度、与“农业”的距离、沿海渔猎/贝丘 vs 内陆采集—狩猎，各地不同；Dark Emu 辩论；殖民后经历（1788后）：边疆暴力/疾病/传教/保护政策/被带走一代/土地权各群体不同；不是同一段经历
- **conflicts**: 群体间/内部资源（水/圣地/婚姻/仪式）争端、赔偿与报复（可升级为暴力；各地不同；口传/考古/民族志）；火耕/禁火/圣地/资源管理中的内部争议与调整（规则/季节/长老裁断；Dark Emu 辩论）；后史（1788后，非B0）：英国入侵、边疆暴力、疾病、土地剥夺、保护政策/被带走一代、语言/仪式压制；原住民抵抗/适应/请愿/诉讼/土地权运动（如1992 Mabo 后）
- **external_links**（3 项）

## external_links
- **to**: OZ-12 新几内亚—美拉尼西亚 / OZ-13 波利尼西亚—密克罗尼西亚
- **relation**: 不同来源与路径：澳大利亚原住民为独立大陆长时段社会；拉皮塔/波利尼西亚为南岛航海（B1后）；托雷斯海峡等有交换/交往
- **note**: 不把 Kuk 农业并入拉皮塔/澳大利亚原住民；不混同人群/路径。

## external_links
- **to**: 澳大利亚北部—东南亚商路（前史/后史）
- **relation**: 海参/贝壳/独木舟交换（如托雷斯海峡，时间/规模 disputed）
- **note**: 不是“与世隔绝”；但也不把周边贸易当作国家/文明输入。

## external_links
- **to**: 1788后 英国殖民/现代澳大利亚国家（扩展）
- **relation**: 入侵/边疆/殖民/保护政策/土地权
- **note**: 不在B0；见 transition/gaps；1992 Mabo/1993 Native Title 为后史。
- **succession_graph**（3 项）

## succession_graph
- **from**: seat.australia-melanesia.aboriginal-australia
- **to**: seat.australia-melanesia.aboriginal-australia（连续/长时段）
- **year**: 1788
- **type**: 殖民转折（扩展，非“文明更替”）
- **condition**: 英国入侵/流放犯殖民地/牧业扩张/疾病/土地剥夺/保护政策；原住民社会延续但被重塑，不是被“继承”
- **evidence**: Reynolds 1981；Macintyre 2020

## succession_graph
- **from**: seat.australia-melanesia.aboriginal-australia
- **to**: seat.australia-melanesia.australia-colony
- **year**: 1788
- **type**: 征服者—殖民国家（不是原住民的“继承”）
- **condition**: 英国新南威尔士殖民地/流放犯/羊毛牧业/边疆暴力；原住民未被纳入殖民政治
- **evidence**: Macintyre 2020；Reynolds 1981

## succession_graph
- **from**: seat.australia-melanesia.aboriginal-australia
- **to**: 原住民土地权/主权运动（后史，1992 Mabo 等）
- **year**: 1992
- **type**: 后史：法律/政治斗争（扩展，非B0）
- **condition**: 殖民后诉讼/政治动员/国际法；Mabo v Queensland (No 2) 1992 承认原住民土地权；非自动
- **evidence**: Mabo v Queensland (No 2) (1992) 175 CLR 1；Russell 2005
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **currents_by_era**（2 项）

## currents_by_era
- **era**: B0
- **current_ref**: current.abor.dreaming_law
- **note**: 梦创—歌线—土地/亲属/仪式义务（各地称谓/内容不同）

## currents_by_era
- **era**: B0
- **current_ref**: current.abor.fire_country
- **note**: 火—季节—雨的资源照护（范围/程度 disputed）
- **sources**: Bill Gammage, The Biggest Estate on Earth: How Aborigines Made Australia (Allen & Unwin, 2011)；Bruce Pascoe, Dark Emu (Magabala Books, 2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? The Dark Emu Debate (Melbourne University Press, 2021)；Henry Reynolds, The Other Side of the Frontier (James Cook University, 1981)；Stuart Macintyre, A Concise History of Australia, 5th ed. (Cambridge University Press, 2020)；Marcia Langton, “Well, I Heard It on the Radio and I Saw It on the Television” (Australian Film Commission, 1993)；Inga Clendinnen, Dancing with Strangers (Text, 2003)；Bruno David, Landscapes, Rock-Art and the Dreaming: An Archaeology of Preunderstanding (Leicester University Press, 2002)；John Mulvaney & Johan Kamminga, Prehistory of Australia (Smithsonian Institution Press, 1999)；Peter H. Russell, Recognizing Aboriginal Title: The Mabo Case and Indigenous Resistance to English-Settler Colonialism (University of Toronto Press, 2005)；Mabo v Queensland (No 2) (1992) 175 CLR 1（澳大利亚高等法院判决，一手）
- **evidence**（5 项）

## ev.abor.occupation
- **id**: ev.abor.occupation
- **statement**: 至少6.5万年人类居住（Madjedbede 等；年代 disputed）；多语言—多地区社会持续数万年。
- **evidence_status**: debated
- **source_refs**: Mulvaney & Kamminga 1999；Macintyre 2020；David 2002

## ev.abor.rockart
- **id**: ev.abor.rockart
- **statement**: 岩画/营地/火塘/贝丘/墓葬显示长期土地/仪式/生计实践（考古）；不是“无历史/无文化”。
- **evidence_status**: attested
- **source_refs**: David 2002；Mulvaney & Kamminga 1999

## ev.abor.fire
- **id**: ev.abor.fire
- **statement**: 火耕/镶嵌式烧荒有考古/生态/口传/民族志证据；范围/强度/“农业”定性 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

## ev.abor.languages
- **id**: ev.abor.languages
- **statement**: 数百语言/众多语言群体（19—20世纪记录）；亲属/仪式/土地制度差异极大；统一类别为复合。
- **evidence_status**: attested
- **source_refs**: Macintyre 2020；Langton 1993

## ev.abor.1788
- **id**: ev.abor.1788
- **statement**: 1788年后殖民入侵/边疆暴力/疾病/土地剥夺/保护政策/被带走一代；1992 Mabo 后土地权；属后史扩展，不在B0。
- **evidence_status**: attested
- **source_refs**: Reynolds 1981；Macintyre 2020；Russell 2005；Mabo 1992
- **disputes**: Madjedbede 6.5万年/最早居住年代：遗址/年代方法争议；火耕/镶嵌式烧荒的范围、强度与“农业”定性（Gammage/Pascoe vs Sutton & Walshe 等）；接触时人口估计（数十万—百万+；方法争议）；“澳大利亚原住民”统一类别抹平语言/地区差异（本包明确复合）；梦创/歌线翻译与多样性（各地称谓不同；不能统一化）；殖民后遗/被带走一代/土地权（后史；各群体不同；档案局限）
- **source_confidence**: composite
- **recorded_by**（3 项）

## recorded_by
- **who**: 考古/地质/环境研究（放射性碳、岩画、火塘、贝丘、花粉/木炭）
- **perspective**: 考古与古环境；能证明存在/年代，难还原观念/个体
- **note**: B0 证据基础；年代/区域争议。

## recorded_by
- **who**: 19—20世纪民族志/语言学家/传教士/殖民官员记录
- **perspective**: 殖民/西方观察；含暴力/保护政策背景
- **note**: 保存部分口传/制度，但经过翻译/记忆/权力过滤；不是“原住民自撰”。

## recorded_by
- **who**: 原住民口传/长老/歌者/艺术家/自述与现代研究（20—21世纪）
- **perspective**: 原住民能动性与知识延续
- **note**: 晚于 B0；不能直接当 B0 的“直接记录”，但可校正部分殖民叙述。
- **silences**（2 项）

## silences
- **who**: B0 的普通人、妇女、儿童、被排除者/边缘成员
- **what**: 日常生计/情感/冲突/个体声音；性别/代际具体经验
- **why**: 无文字；考古/口传/后世民族志经记忆/翻译/殖民过滤；不写死个体
- **evidence_status**: inferred
- **recorded_by**（1 项）

### recorded_by
- **who**: 现代考古/民族志/口述史（局部）
- **perspective**: 推断与类比
- **note**: 无法替代失落声音
- **perspective**: 无B0自撰记录
- **note**: 本 pack 不虚构“人民之声”。

## silences
- **who**: 1788年后被暴力/疾病/保护政策/被带走一代影响者（后史）
- **what**: 具体损失/离散/语言消失/土地剥夺
- **why**: 殖民档案/人口记录不完整；各群体差异大；创伤记忆
- **evidence_status**: debated
- **recorded_by**（1 项）

### recorded_by
- **who**: 殖民档案/教会/保护官/原住民证言/现代研究
- **perspective**: 殖民+原住民不同视角
- **note**: 后史，不在B0
- **perspective**: 殖民记录与幸存者证言并存
- **note**: 不在B0写具体暴力细节；后史扩展再补。
- **silences_note**: 沉默不等于不存在：B0 以考古/口传/后世民族志重建，并明确其视角局限；不编造人物/引语/仪式细节。
- **counterfactual_marks**: 若1788年无英国入侵/殖民，原住民多语言/仪式/土地秩序会继续以多样方式演变（反事实，不在B0）。；若火耕/季节管理未被殖民牧场/消防政策压制，现代火 regime/生态/生计可能不同（反事实；Dark Emu 辩论）。；若原住民土地权更早被承认（而非1992 Mabo后），殖民/土地剥夺轨迹不同（反事实；后史）。；若没有疾病/边疆暴力的人口冲击，原住民社会/语言/仪式连续性可能更强（反事实）。
- **must_not_collapse**: 不得把“澳大利亚原住民”当单一民族/统一政体/单一文化；多语言—多地区是核心。；不得写“原始/无政治/无土地所有权/无历史/无知识/待现代化”；无国家≠无秩序/无政治。；不得把火耕/烧荒浪漫化为“原始环保/原始农业”或否定其管理（Dark Emu 辩论双方；范围/程度/农业定性 disputed）。；不得把梦创当统一“宗教/神话/艺术”；它是法律/土地/亲属/仪式/生态义务的复合，且各地称谓不同。；不得把殖民写成“发现/开拓/文明进步”；1788后是入侵/边疆暴力/疾病/土地剥夺/保护政策/被带走一代；不是B0事件。；不得把原住民只写成受害者：抵抗/适应/请愿/诉讼/文化延续/土地权运动（后史）同样存在。；不套国家模型：无货币/国家税役/常设官僚/成文法典；不写固定加成/支持度/0–5。
- **key_debates**: Madjedbede 6.5万年 vs 更晚年代；Dark Emu 辩论：火耕/农业/管理 vs 狩猎—采集（Gammage/Pascoe/Sutton & Walshe）；原住民人口估计与殖民影响；梦创/歌线的翻译/多样性/是否统一“宗教”；Mabo/Native Title/主权（后史）；被带走一代/殖民后遗（后史）
- **sensitivity_notes**: 殖民暴力/疾病/土地剥夺/被带走一代/语言消失（后史）属高风险；不猎奇、不把创伤当资源。；火耕/圣地/仪式/成年礼/性别分工：不写死细节、不奇观化；各地差异极大。；“梦创/歌线”术语各地不同；避免把某一地区（如中部沙漠）的概念当作全澳统一。
- **avoid_list**: 原始/野蛮/未开化/无文化/无宗教/无历史；部落（作统一泛称）/酋长/王国（不适用）；无主地（terra nullius）/无土地所有权/无政治；单一整体/单一民族/单一文化；待现代化/欠发达/进步阶梯/文明等级；把火耕/梦创/土地权等同于现代环保主义/宗教/民族主义；“发现/开拓”中性化；把1788后写成B0事件
- **notes**: W2 试点 dossier；B0 非国家/口传/复合；后史（1788/1992）仅作扩展。

## 世界对象（objects：人物/制度/思潮/政策/事件等）

- **actors**（4 项）

## actor.abor.elders
- **id**: actor.abor.elders
- **name**: 长老与仪式专家（多语言—多地区；复合位置）
- **archetype**: ruling_coalition；idea_knowledge_actor

### position
- **region**: OZ-12/澳大利亚大陆（多语言群体）
- **relation_instance_refs**: rel.abor.kinland；rel.abor.exchange；rel.abor.fire_country
- **identity**: 掌握梦创/歌线/仪式/亲属/土地知识的长老/仪式专家；无国家/常设官僚，权威依语言群体/亲属/仪式情境
- **org**: 亲属—仪式网络（非国家；无中央组织；各地差异极大）
- **resources**（3 项）

### 口传/歌线/仪式知识
- **name**: 口传/歌线/仪式知识
- **note**: 梦创/歌线/仪式/亲属/生态知识；无文字，靠记忆/歌/实践

### 仪式/圣地权威
- **name**: 仪式/圣地权威
- **note**: 成年礼/仪式/圣地照护/纠纷裁断/赔偿

### 跨群体关系
- **name**: 跨群体关系
- **note**: 婚姻/交换/仪式伙伴/邻接群体；非正式网络

### organization
- **type**: 亲属—仪式网络（非国家；无中央组织/常设官僚）
- **reach**: 地方/语言群体/邻接群体；随婚姻/仪式/交换延伸，但非统一全澳网络
- **note**: 权威是情境性的；不是“酋长/国王”。
- **channels**: 仪式/成年礼/歌会；亲属/长老议事与宴飨；婚姻/交换/赔偿；口传教导/圣地照护
- **exit_options**: 分裂/另立仪式/迁徙（有限）；被忽视/挑战（内部）；后史：被殖民/传教/保护政策压制（扩展）
- **venues**: venue.abor.ceremony_ground；venue.abor.camp
- **demands**: 守梦创/歌线/圣地/亲属义务；知识/仪式传承；赔偿/和解/资源公正
- **red_lines**: 圣地/歌线/水源被破坏或亵渎；仪式/亲属规则被践踏；知识/语言断裂
- **posture**: 以仪式/知识/惯行维持秩序；非国家强制
- **alliances**: 亲属群体/仪式伙伴；邻接语言群体（交换/婚姻/仪式）
- **rivals**: 不守规约者/破坏圣地者（内部）；其他仪式传统（并存/竞争）；后史：殖民者/教会/牧场/国家（扩展）
- **evidence**（2 项）

### ev.actor.abor.elders.1
- **id**: ev.actor.abor.elders.1
- **statement**: 长老/仪式专家在亲属—仪式/土地知识中的权威由口传/民族志/后史原住民自述记录；无国家常设机构。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020

### ev.actor.abor.elders.2
- **id**: ev.actor.abor.elders.2
- **statement**: 权威随语言群体/亲属/仪式情境变化；不能统一为“酋长/祭司等级”。
- **evidence_status**: debated
- **source_refs**: David 2002；Sutton & Walshe 2021

## actor.abor.firekeeper
- **id**: actor.abor.firekeeper
- **name**: 火管理者/猎人—采集者（火耕—季节资源实践者，复合）
- **archetype**: producer；intermediary_executor

### position
- **region**: OZ-12/澳大利亚大陆（多生态区）
- **relation_instance_refs**: rel.abor.fire_country；rel.abor.kinland
- **identity**: 以火/季节/植被/猎物知识管理土地与资源的人（火耕/镶嵌式烧荒/采集—渔猎）；角色/性别/年龄因地区而异
- **org**: 亲属—地方群体/火管理者网络（非正式；非国家）
- **resources**（3 项）

### 火/季节/生态知识
- **name**: 火/季节/生态知识
- **note**: 风向/燃料/季节/降水/植被更新/猎物；口传/实践/仪式（无文字）

### 土地/水域/圣地 access
- **name**: 土地/水域/圣地 access
- **note**: 通过亲属/婚姻/仪式/许可使用；不是现代产权

### 工具/赭石/石器
- **name**: 工具/赭石/石器
- **note**: 火棍/石斧/投矛/采集工具等（考古/民族志）

### organization
- **type**: 亲属—地方群体/季节营地网络（非正式；非国家）
- **reach**: 地方/语言群体/邻接群体；依生态区差异（内陆/海岸/热带）
- **note**: 火耕范围/强度/“农业”定性 disputed。
- **channels**: 火耕/镶嵌式烧荒；采集—渔猎/季节迁徙；仪式/禁忌/长老裁断；分享/交换/宴飨
- **exit_options**: 迁徙/转用其他资源（有限）；冲突/被排除（内部）；后史：土地剥夺/牧场/消防/保护区政策（扩展）
- **venues**: venue.abor.fire_camp；venue.abor.water_place
- **demands**: 季节/火/水/土地可依惯行使用；圣地/水源/禁火/轮休被尊重；分享/再生产
- **red_lines**: 圣地/禁火/水源被破坏；火耕/季节知识被强制禁止（后史）；土地/资源被夺（后史）
- **posture**: 生态—生计照护（非“农业/环保主义”现代标签）
- **alliances**: 亲属/地方群体；长老/仪式专家；邻接群体（交换/婚姻/仪式）
- **rivals**: 火耕失当/破坏圣地者（内部）；资源/婚姻竞争（内部/邻接）；后史：牧场/国家/保护区/消防政策（扩展）
- **evidence**（2 项）

### ev.actor.abor.fire.1
- **id**: ev.actor.abor.fire.1
- **statement**: 火耕/镶嵌式烧荒/季节资源管理有考古/生态/民族志/口述史证据；范围/程度/“农业”定性 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

### ev.actor.abor.fire.2
- **id**: ev.actor.abor.fire.2
- **statement**: 火管理者/季节知识并非全澳统一；不同生态区/语言群体差异极大。
- **evidence_status**: attested
- **source_refs**: Gammage 2011；Macintyre 2020

## actor.abor.women
- **id**: actor.abor.women
- **name**: 妇女（采集者/歌者/知识传承者；角色因语言群体而异，复合）
- **archetype**: producer；intermediary_executor

### position
- **region**: OZ-12/澳大利亚大陆（多语言群体）
- **relation_instance_refs**: rel.abor.kinland；rel.abor.exchange
- **identity**: 在采集/食物加工/歌/仪式/知识传承/亲属网络中承担关键角色的妇女；具体角色/权力因语言群体/地区/年龄而异（不能统一为“采集者”或“母系社会”）
- **org**: 亲属/性别/年龄组织（各地不同；非统一“女性组织”）
- **resources**（3 项）

### 采集/植物/水/食物知识
- **name**: 采集/植物/水/食物知识
- **note**: 植物/小块猎物/水生资源/加工/储存；与狩猎/火耕互补但各地不同

### 歌/仪式/讲述/传承
- **name**: 歌/仪式/讲述/传承
- **note**: 歌线/故事/仪式/艺术/知识传承；女性仪式角色因地区不同

### 亲属/婚姻网络
- **name**: 亲属/婚姻网络
- **note**: 婚姻/交换/抚育/分享；决定/协商空间因社会而异

### organization
- **type**: 亲属/性别/年龄组织（各地不同；非统一组织）
- **reach**: 地方/亲属/语言群体；邻接群体通过婚姻/交换
- **note**: 不把“母系/女神”直接等同现代女权；不把妇女角色单一化。
- **channels**: 采集/分享/宴飨；歌/仪式/讲述；婚姻/交换/亲属；口传给下一代
- **exit_options**: 婚姻/迁徙/亲属网络（有限）；内部协商/冲突；后史：殖民暴力/强制/传教/政策（扩展）
- **venues**: venue.abor.camp；venue.abor.water_place；venue.abor.ceremony_ground
- **demands**: 资源/圣地/亲属/分享被尊重；安全/身体/自主（各地不同）；知识/语言传承
- **red_lines**: 采集/水源/圣地被破坏；暴力/强制/被带走（后史扩展）；知识与仪式传承被压制（后史）
- **posture**: 在亲属/性别分工中维系再生产与知识；不是单一受害者
- **alliances**: 亲属/女性网络；仪式伙伴/邻接群体
- **rivals**: 施暴者/不守规约者（内部）；资源/婚姻竞争（内部/邻接）；后史：殖民暴力/政策（扩展）
- **evidence**（2 项）

### ev.actor.abor.women.1
- **id**: ev.actor.abor.women.1
- **statement**: 妇女在采集/加工/歌/仪式/知识传承中的角色由民族志/口传/后史原住民自述记录；各地差异大。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020

### ev.actor.abor.women.2
- **id**: ev.actor.abor.women.2
- **statement**: 性别分工/权力并非统一；不能把“妇女=采集者/男性=猎人”或“母系=女权”当普遍事实。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；David 2002

## actor.abor.youth
- **id**: actor.abor.youth
- **name**: 成年成员/入会者（劳动—仪式—婚姻义务承担者）
- **archetype**: producer；subordinated_excluded

### position
- **region**: OZ-12/澳大利亚大陆（多语言群体）
- **relation_instance_refs**: rel.abor.kinland；rel.abor.exchange
- **identity**: 正在/已经通过成年礼的成员；承担劳动/采集—渔猎/火耕/仪式/婚姻/分享义务，学习梦创/歌线/亲属/土地知识
- **org**: 年龄组/入会/亲属（各地不同；非国家）
- **resources**（3 项）

### 劳动/身体/时间
- **name**: 劳动/身体/时间
- **note**: 采集—渔猎/火耕/营地/仪式劳动；再生产的基础

### 学习/知识
- **name**: 学习/知识
- **note**: 成年礼/口传/实践/歌；知识代际传承

### 未来成年/婚姻身份
- **name**: 未来成年/婚姻身份
- **note**: 亲属/婚姻/仪式资格；受年龄/性别/仪式限制

### organization
- **type**: 年龄/入会/亲属（各地不同；非统一年龄组制度）
- **reach**: 地方/语言群体
- **note**: 不是现代“青年组织”；入会/成年礼规则各地不同。
- **channels**: 成年礼/学习；劳动/采集—渔猎/火耕；仪式/歌/宴飨；婚姻/交换
- **exit_options**: 有限（迁徙/婚姻/另属群体）；仪式的成年/责任增加；后史：被带走一代/制度性隔离（扩展）
- **venues**: venue.abor.ceremony_ground；venue.abor.camp
- **demands**: 学习/成年/婚姻/土地；知识/仪式传承不被阻断；分享/公正
- **red_lines**: 成年礼/学习被阻断；强迫/暴力；土地/圣地被夺（后史）
- **posture**: 学习—义务—继承；既有能动也受年龄/性别/亲属秩序限制
- **alliances**: 同年龄/亲属；长老/仪式专家（教导）
- **rivals**: 不守规约/施暴者（内部）；年龄/性别限制（内部结构）；后史：殖民政策（扩展）
- **evidence**（2 项）

### ev.actor.abor.youth.1
- **id**: ev.actor.abor.youth.1
- **statement**: 成年礼/入会/劳动/婚姻/知识传承由民族志/口传记录；各地差异大。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020

### ev.actor.abor.youth.2
- **id**: ev.actor.abor.youth.2
- **statement**: 年龄/性别/亲属秩序中的排除与限制真实存在；不能把原住民社会写成“完全平等/无权力”。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；David 2002
- **relations**（3 项）

## rel.abor.kinland
- **id**: rel.abor.kinland
- **region_id**: OZ-12
- **sector**: 亲属—土地—仪式（非国家）
- **type**: 亲属—语言群体对故土/圣地/资源的照护义务与惯行权利（非现代所有权，也不是“无主”）

### fields
- **possession_control**: 土地/资源/圣地由亲属—语言群体按梦创/歌线/谱系/惯行持有与照护；使用/获取通过亲属/婚姻/仪式/许可（各地不同，非现代私有产权，也非“无主”）
- **labor_coercion_consent**: 采集—渔猎/火耕/营地/仪式劳动由亲属/年龄/性别分工与仪式义务组织；非雇佣/国家征发；有禁忌/义务/有限强制（内部）
- **surplus_extraction**: 剩余以分享/礼物/宴飨/互惠/仪式/交换在亲属与跨群体间流动；无国家贡赋/税/官僚抽取；长者/仪式专家获尊重/份额但非国家抽取
- **exchange_credit_redistribution**: 礼物/分享/宴飨/婚姻/仪式/跨群体交换（贝壳/石器/赭石/食物等）；无货币/国家再分配（地方差异）
- **membership_exit**: 成员资格由亲属/语言/仪式归属；迁出/通婚/收养可改变关系，但土地/圣地/仪式义务持续；不是“退出国家”
- **legitimation_opposition**: 梦创/歌线/祖先/长老/惯行正当化；纠纷由议事/仪式/赔偿/武力（内部）；后史转为请愿/诉讼/土地权（扩展）
- **terms**: 亲属/婚姻/分享/照护义务（具体称谓/规则因语言群体而异；无统一“制度”）；圣地/歌线/水源/资源的使用由惯行与仪式义务约束（非“无主”）；跨群体交换/婚姻/仪式/赔偿（贝壳/石器/赭石/食物/歌等，考古/民族志）

### predominance
- **status**: 主导（土地/亲属/仪式义务是社会组织核心；无国家/市场主导）
- **basis**: 考古/口传/民族志；各地差异极大；B0 无文字
- **coexistence**（3 项）

### coexistence
- **with**: 火耕/季节资源管理
- **mode**: 互养（土地照护义务包含火/季节管理）
- **note**: 范围/程度 disputed。

### coexistence
- **with**: 跨群体交换/婚姻
- **mode**: 并存/互惠/竞争
- **note**: 邻接群体之间既有交换/婚姻也有冲突。

### coexistence
- **with**: 后史殖民土地制度（扩展）
- **mode**: 被暴力取代/并存/抵抗
- **note**: 1788后，不在B0。
- **reversal_paths**（2 项）

### reversal_paths
- **path**: 内部争议/冲突/赔偿/仪式调整
- **condition**: 资源/圣地/婚姻/仪式争端
- **note**: 可导致迁移/重组/暴力，但非国家更替。

### reversal_paths
- **path**: 后史殖民/土地剥夺/保护政策/被带走一代（扩展）
- **condition**: 1788后英国入侵/牧场/国家政策
- **note**: 不是B0事件；抵抗/适应/土地权运动并存。
- **recent_changes**（2 项）

### recent_changes
- **change**: 长时段稳定/适应（B0—1788）；区域生态/语言/仪式差异持续
- **evidence**: 考古/口传/民族志

### recent_changes
- **change**: 1788后殖民/土地剥夺/疾病/政策（后史，扩展）
- **evidence**: Reynolds 1981；Macintyre 2020
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Henry Reynolds, The Other Side of the Frontier (1981)；Stuart Macintyre, A Concise History of Australia (2020)；Marcia Langton (1993)
- **notes**: 不把土地写成“无主/无所有权”；不写“原始共产主义”；不套国家模型。

## rel.abor.fire_country
- **id**: rel.abor.fire_country
- **region_id**: OZ-12
- **sector**: 火—季节—生态—生计
- **type**: 火耕/镶嵌式烧荒与季节资源照护（地方实践；范围/程度/“农业”定性 disputed）

### fields
- **possession_control**: 火/土地/资源由火管理者/亲属/长老依季节/惯行/圣地规则使用与照护；非国家/市场管理
- **labor_coercion_consent**: 火耕/采集—渔猎劳动由亲属/年龄/性别分工与仪式义务组织；有禁忌/轮休；非雇佣
- **surplus_extraction**: 火耕/采集—渔猎的产出通过分享/宴飨/交换流动；无国家抽取
- **exchange_credit_redistribution**: 地方资源共享/互惠；跨群体交换（食物/工具/仪式物品）；无货币
- **membership_exit**: 使用资格靠亲属/地方/仪式；违规可能导致冲突/排除
- **legitimation_opposition**: 梦创/歌线/长老/季节知识正当化；火耕失当/禁火不守引发内部批评/冲突；后史被牧场/国家/保护区政策压制（扩展）
- **terms**: 镶嵌式烧荒/火耕（mosaic burning）：按季节/风/燃料/植被/猎物/圣地规则点火/控火（范围/强度/频率 disputed；不是全澳统一）；采集—渔猎/季节营地；食物/水/资源管理；禁忌/轮休；火耕/季节知识的口传/实践/仪式传承（无文字）

### predominance
- **status**: 重要/主导（火耕作为土地管理/生计实践；程度与地区差异 disputed）
- **basis**: 考古（木炭/花粉/沉积）、生态史、口传/民族志；Dark Emu 辩论
- **coexistence**（2 项）

### coexistence
- **with**: 亲属—土地—仪式义务
- **mode**: 互养
- **note**: 火耕嵌入梦创/圣地/亲属规则。

### coexistence
- **with**: 采集—渔猎/沿海/内陆生计
- **mode**: 并存（地区差异）
- **note**: 不是“农业 vs 狩猎采集”二分能概括。
- **reversal_paths**（2 项）

### reversal_paths
- **path**: 火耕失当/干旱/禁火不守
- **condition**: 季节/风/降水/规则失控
- **note**: 可导致资源/关系/圣地受损。

### reversal_paths
- **path**: 后史：牧场/消防/保护区/国家土地管理压制或重释火耕（扩展）
- **condition**: 1788后殖民/国家
- **note**: 非B0；现代火 regime/土地权争议。
- **recent_changes**（2 项）

### recent_changes
- **change**: 长时段火耕/季节管理（B0—1788；各地差异）
- **evidence**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021（争议）

### recent_changes
- **change**: 1788后土地剥夺/牧场/消防/保护区政策（后史，扩展）
- **evidence**: Macintyre 2020
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)
- **notes**: 不把火耕浪漫化为“原始环保”或“原始农业”；也不否定火耕管理（Dark Emu 辩论双方）。

## rel.abor.exchange
- **id**: rel.abor.exchange
- **region_id**: OZ-12
- **sector**: 跨群体—交换—婚姻—仪式
- **type**: 邻接/远距群体之间的交换、婚姻、仪式伙伴与纠纷赔偿（非国家、非市场）

### fields
- **possession_control**: 交换物/歌/仪式/婚姻权由亲属/地方/仪式持有；跨群体通过伙伴关系/婚姻/仪式接触；非市场/国家
- **labor_coercion_consent**: 交换/婚姻/仪式/赔偿是义务也是协商；有互惠/联盟/冲突/强迫（内部/邻接）；非合同
- **surplus_extraction**: 无国家抽取；礼物/交换/宴飨/赔偿在群体间流动
- **exchange_credit_redistribution**: 贝壳/石器/赭石/食物/歌/仪式/婚姻交换；礼赠/宴飨/赔偿；无货币
- **membership_exit**: 群体成员资格靠亲属/语言/仪式；跨群体婚姻/收养改变关系；非“公民”
- **legitimation_opposition**: 梦创/歌线/长老/仪式伙伴/赔偿正当化；冲突可因资源/婚姻/圣地/仪式；后史被殖民/国家边界/政策重塑（扩展）
- **terms**: 礼物/交换/宴飨/赔偿（各地称谓/形式不同；无货币）；婚姻/亲属联盟/仪式伙伴（禁忌/婚姻规则各地不同）；跨群体交换（贝壳/石器/赭石/食物/歌/仪式等；托雷斯海峡等与外部交换时间/规模 disputed）

### predominance
- **status**: 重要（跨群体关系是亲属/仪式/资源网络的一部分；非统一全澳网络）
- **basis**: 考古（原料/器物分布）、口传/民族志；各地差异大
- **coexistence**（2 项）

### coexistence
- **with**: 亲属—土地—仪式义务
- **mode**: 互养/重叠
- **note**: 交换/婚姻嵌入亲属/仪式。

### coexistence
- **with**: 冲突/战争/赔偿
- **mode**: 并存（交换与冲突交替）
- **note**: 不是“和平原始人”。
- **reversal_paths**（2 项）

### reversal_paths
- **path**: 纠纷/暴力/赔偿失败
- **condition**: 资源/婚姻/圣地/仪式冲突
- **note**: 可导致迁移/重组/报复。

### reversal_paths
- **path**: 后史：殖民边界/国家政策/土地剥夺（扩展）
- **condition**: 1788后
- **note**: 非B0；原住民贸易/仪式网络被重塑。
- **recent_changes**（2 项）

### recent_changes
- **change**: 长时段交换/婚姻/仪式网络（B0—1788；各地差异）
- **evidence**: 考古/民族志/口传

### recent_changes
- **change**: 1788后殖民/国家边界/政策（后史，扩展）
- **evidence**: Macintyre 2020
- **sources**: Stuart Macintyre, A Concise History of Australia (2020)；Marcia Langton (1993)；David 2002
- **institutions**（3 项）

## inst.abor.dreaming_law
- **id**: inst.abor.dreaming_law
- **type**: 梦创/歌线—土地—亲属—仪式义务秩序（口传/仪式；非国家法/统一宗教）
- **carrier**: 长老/仪式专家/歌者/亲属—语言群体
- **rules**: 梦创/歌线（各地称谓不同：如 Tjukurpa、Jukurrpa 等；本 pack 为复合概括）把祖先/土地/亲属/仪式/法律相连；不是统一“宗教/神话”；圣地/歌线/水源/资源的照护义务；亲属/婚姻/分享/仪式规则（因语言群体而异）；成年礼/仪式/歌/口传传承知识；岩画/身体/器物承载记忆（无文字）
- **resources**: 歌线/仪式/口传知识；圣地/土地/水源；岩画/赭石/器物；仪式/成年礼组织
- **venue_refs**: venue.abor.ceremony_ground；venue.abor.camp
- **creation_conditions**: 亲属—语言群体/口传/仪式传承；圣地/土地/资源照护；长老/仪式专家/歌者；季节/生态节律
- **evidence**（2 项）

### ev.inst.abor.dreaming.1
- **id**: ev.inst.abor.dreaming.1
- **statement**: 梦创/歌线/仪式/圣地与土地—亲属义务由口传/岩画/民族志/原住民自述记录；各地称谓/内容不同，无统一教义。
- **evidence_status**: attested
- **source_refs**: David 2002；Langton 1993；Macintyre 2020

### ev.inst.abor.dreaming.2
- **id**: ev.inst.abor.dreaming.2
- **statement**: 不能把梦创简化为“神话/宗教”或旅游符号；它包含法律/土地/亲属/生态义务，但也不应被浪漫化为完美无冲突。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；Langton 1993

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 内部：长老/仪式专家以知识/仪式权威垄断/排他（年龄/性别/亲属限制）
- **consequence**: 部分成员被排除/边缘；知识传承受限（内部权力）
- **who_benefits**: 长老/仪式专家/特定亲属
- **who_bears**: 妇女/青年/边缘成员/被排除者（依情境）
- **evidence**: 民族志/口传（推断）
- **co_optation**（1 项）

#### co_optation
- **trigger**: 后史：殖民官员/人类学家/传教士/旅游/艺术市场记录/利用梦创/歌线（扩展）
- **consequence**: 知识被外部化/商品化/误读；原住民亦可借艺术/土地权主张能动
- **who_benefits**: 殖民/国家/市场/部分原住民艺术家
- **who_bears**: 原住民知识/圣地/社区（风险）
- **evidence**: Langton 1993；Macintyre 2020（后史）
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 后史：土地权/现代艺术/教育/环境运动重释梦创/歌线（扩展）
- **consequence**: 梦创成为土地权/文化认同/生态管理资源；也可能被简化为“环保/艺术”
- **who_benefits**: 原住民社区/运动/国家
- **who_bears**: 被误读/被商品化的知识
- **evidence**: Russell 2005；Langton 1993（后史）
- **corruption**（1 项）

#### corruption
- **trigger**: 内部：仪式/圣地/歌线规则被忽视/篡改/为私利破坏（推断）
- **consequence**: 权威/秩序受损；冲突/赔偿
- **who_benefits**: 违规者（短期）
- **who_bears**: 亲属/群体/圣地/后代
- **evidence**: 口传/民族志（推断）
- **notes**: 不写“统一宗教/法律”；不把后史殖民/土地权写成B0。

## inst.abor.fire_mosaic
- **id**: inst.abor.fire_mosaic
- **type**: 火耕/镶嵌式烧荒与季节资源管理（地方实践；非国家/非“农业革命”）
- **carrier**: 火管理者/猎人—采集者/长老/亲属群体
- **rules**: 按季节/风/燃料/植被/猎物/圣地规则点火/控火/禁火（镶嵌式烧荒；范围/强度/频率 disputed；各地不同）；火后采集/狩猎/植被更新/通行/圣地照护；禁忌/轮休/空间分区（口传/实践）；火耕知识经口传/实践/仪式传承；无文字
- **resources**: 火/季节/植被/猎物知识；土地/水源/圣地；火管理者/亲属/长老；工具/火棍/石器
- **venue_refs**: venue.abor.fire_camp；venue.abor.water_place
- **creation_conditions**: 季节/降水/植被/风；火管理者/长老知识；亲属/语言群体土地照护；采集—渔猎/园圃生计
- **evidence**（2 项）

### ev.inst.abor.fire.1
- **id**: ev.inst.abor.fire.1
- **statement**: 火耕/镶嵌式烧荒有考古（木炭/花粉）、生态史、口传/民族志证据；范围/强度/“农业”定性 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

### ev.inst.abor.fire.2
- **id**: ev.inst.abor.fire.2
- **statement**: 并非所有地区/时期都同样使用火耕；不能把某一地区（如中部沙漠/北澳）当作全澳代表。
- **evidence_status**: attested
- **source_refs**: Gammage 2011；Macintyre 2020

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 内部：火耕/禁火规则被忽视/争夺资源/圣地冲突
- **consequence**: 火险/资源/关系受损；内部批评/赔偿
- **who_benefits**: 违规者/争夺者（短期）
- **who_bears**: 亲属/邻接群体/后代/生态
- **evidence**: 口传/生态学（推断）
- **co_optation**（1 项）

#### co_optation
- **trigger**: 后史：牧场/政府/保护区/旅游/生态管理挪用/限制火耕（扩展）
- **consequence**: 火耕被禁/被重释/被“传统生态知识”化；原住民管理权/土地权争议
- **who_benefits**: 殖民/国家/牧场/保护区/科研
- **who_bears**: 原住民火管理者/社区/生态（风险）
- **evidence**: Macintyre 2020；Gammage 2011（后史/争议）
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 后史：现代火管理/生态科学/原住民土地管理重估火耕（扩展）
- **consequence**: 火耕被重新评价为生态管理/文化实践；仍有权力的不对等
- **who_benefits**: 原住民管理者/生态科学/国家
- **who_bears**: 被排除的原住民/生态风险
- **evidence**: Gammage 2011；Sutton & Walshe 2021（争议）
- **corruption**（1 项）

#### corruption
- **trigger**: 内部/外部：为私利/被迫过度或不当用火
- **consequence**: 火险/资源/圣地/关系受损
- **who_benefits**: 违规者（短期）
- **who_bears**: 亲属/邻接群体/后代
- **evidence**: 口传/生态学（推断）
- **notes**: 既非“原始无管理”，也非“全澳统一农业”；Dark Emu 辩论双方并列。

## inst.abor.kindred
- **id**: inst.abor.kindred
- **type**: 亲属—婚姻—语言群体与年龄/性别义务（地方制度；非国家）
- **carrier**: 亲属群体/长老/婚姻/语言群体
- **rules**: 亲属/世系/婚姻规则（母系/父系/双系/禁婚/年龄/性别因语言群体而异；不统一）；成员对亲属/分享/仪式/照护的义务；纠纷裁断/赔偿（长老/仪式/议事）；语言群体/地缘/仪式归属；跨群体婚姻/收养/交换（邻接/远距；各地不同）
- **resources**: 亲属/婚姻网络；语言/口传/谱系；长老/仪式权威；土地/资源/圣地（通过亲属）
- **venue_refs**: venue.abor.camp；venue.abor.ceremony_ground
- **creation_conditions**: 亲属/语言群体；口传/谱系；婚姻/交换/仪式；土地/圣地照护
- **evidence**（2 项）

### ev.inst.abor.kindred.1
- **id**: ev.inst.abor.kindred.1
- **statement**: 亲属/婚姻/语言群体制度由口传/民族志/语言记录；各地差异极大；无国家/成文法典。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020

### ev.inst.abor.kindred.2
- **id**: ev.inst.abor.kindred.2
- **statement**: 不能把某一地区亲属制度（如中部沙漠的某类）当作全澳统一；也不把“母系”等同女权。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；David 2002

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 内部：长老/特定亲属/性别/年龄群体以规则压制/排除他人
- **consequence**: 内部不平等/边缘化；仍非国家
- **who_benefits**: 长老/特定亲属/性别/年龄群体
- **who_bears**: 青年/妇女/边缘成员/被排除者
- **evidence**: 民族志/口传（推断）
- **co_optation**（1 项）

#### co_optation
- **trigger**: 后史：殖民/国家以“传统/部落/习惯”分类/管理原住民（扩展）
- **consequence**: 亲属/语言群体被殖民分类/固化/分割；也被用于土地权/自治
- **who_benefits**: 殖民/国家/部分精英
- **who_bears**: 原住民社区/混合/边缘群体
- **evidence**: Langton 1993；Macintyre 2020（后史）
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 后史：土地权/文化复兴重释亲属/梦创（扩展）
- **consequence**: 亲属/语言/仪式成为认同/权利资源；也被本质化
- **who_benefits**: 原住民社区/运动
- **who_bears**: 被排除/本质化的成员
- **evidence**: Russell 2005（后史）
- **corruption**（1 项）

#### corruption
- **trigger**: 内部：亲属/婚姻/分享规则被滥用/暴力
- **consequence**: 冲突/赔偿/权威受损
- **who_benefits**: 违规者（短期）
- **who_bears**: 受害者/亲属/后代
- **evidence**: 口传/民族志（推断）
- **notes**: 不写“部落/酋长”；不写“原始平等/无权力”；不把“母系”当女权。
- **venues**（4 项）

## venue.abor.camp
- **id**: venue.abor.camp
- **name**: 季节营地/火塘（camp/fire place；各地形态不同）
- **who_enters**: 亲属群体成员；来访/婚姻/交换伙伴；长老/仪式专家（教导/仪式）
- **procedure**: 采集—渔猎/火耕/食物加工/分享；口传/讲述/歌/仪式/成年教导；亲属/婚姻/纠纷/赔偿议事（非正式）
- **veto_points**: 长老/仪式规则/禁忌；亲属/性别/年龄义务；季节/火/水/资源条件
- **scope**: 地方生计/亲属/仪式/知识传承/纠纷

### records_leakage
- **records**: 口传/仪式/岩画/考古（火塘/营地/贝丘/器物）
- **leakage**: 无文字；考古难还原观念/个体；后史民族志经翻译/权力过滤
- **active_when**: 季节/资源周期；仪式/成年礼/婚姻/纠纷；火耕/采集—渔猎周期
- **evidence**（1 项）

### ev.venue.abor.camp.1
- **id**: ev.venue.abor.camp.1
- **statement**: 营地/火塘/贝丘/器物由考古证实；口传/民族志记录其生计/仪式/亲属用途（各地不同）。
- **evidence_status**: attested
- **source_refs**: Mulvaney & Kamminga 1999；Gammage 2011；Langton 1993
- **notes**: 不写“村庄/城市”；营地形态/季节移动各地不同。

## venue.abor.ceremony_ground
- **id**: venue.abor.ceremony_ground
- **name**: 仪式/成年礼/圣地（ceremony ground；各地形态/名称不同）
- **who_enters**: 长老/仪式专家；成年成员/入会者；邻接群体的仪式/交换伙伴（视仪式）
- **procedure**: 成年礼/入会/传授梦创/歌线/亲属/土地知识；仪式/歌/舞/身体装饰/圣地照护；婚姻/交换/联盟/纠纷裁断（邻接群体）
- **veto_points**: 长老/仪式专家对资格/程序的权威；性别/年龄/亲属限制（各地不同）；圣地/歌线/禁忌
- **scope**: 仪式/知识传承/成年/婚姻/跨群体联盟

### records_leakage
- **records**: 口传/歌/仪式/岩画/身体/器物；无文字
- **leakage**: 外部记录（民族志/影像）有限且经许可/权力过滤；不写死细节
- **active_when**: 成年/季节/仪式周期；跨群体仪式/婚姻/交换；圣地照护
- **evidence**（1 项）

### ev.venue.abor.ceremony.1
- **id**: ev.venue.abor.ceremony.1
- **statement**: 仪式/成年礼/歌线/圣地由口传/民族志（有限）/岩画记录；具体程序/地点不公开或差异大，本 pack 不写死。
- **evidence_status**: inferred
- **source_refs**: Langton 1993；David 2002；Macintyre 2020
- **notes**: 不写死具体仪式/圣地名称/细节；尊重不公开知识。

## venue.abor.fire_camp
- **id**: venue.abor.fire_camp
- **name**: 火耕/季节营地与烧荒地带（火—季节资源管理场合）
- **who_enters**: 火管理者/猎人—采集者；亲属/地方群体；长老/仪式专家（规则/禁忌/圣地）
- **procedure**: 按季节/风/燃料/植被/猎物点火/控火/禁火（镶嵌式烧荒；范围/强度 disputed）；火后采集/狩猎/植被更新/通行/圣地照护；口传/实践/仪式传承火耕知识
- **veto_points**: 季节/风/火险/禁火规则；圣地/水源/居所/邻接群体安全；长老/火管理者知识
- **scope**: 火耕/生态/资源照护/生计

### records_leakage
- **records**: 考古（木炭/花粉/沉积）、生态史、口传/民族志
- **leakage**: 范围/程度/频率 disputed；后史殖民/牧场/消防政策改变火 regime
- **active_when**: 旱季/雨季/风/植被/猎物周期；火耕/采集—渔猎周期
- **evidence**（1 项）

### ev.venue.abor.fire.1
- **id**: ev.venue.abor.fire.1
- **statement**: 火耕/镶嵌式烧荒的地点/季节/强度由考古/生态/口传/民族志重建；范围/程度 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

## venue.abor.water_place
- **id**: venue.abor.water_place
- **name**: 水塘/河段/海岸渔场（水源—圣地—季节资源）
- **who_enters**: 亲属/地方群体；妇女/儿童（采集/取水，视地区）；猎人/渔人/火管理者；邻接群体（交换/仪式/许可）
- **procedure**: 取水/采集/渔猎/火耕/圣地照护；季节/禁忌/轮休/分享；纠纷/赔偿/跨群体协商
- **veto_points**: 水源/圣地/禁渔/禁火规则；长老/仪式权威；旱涝/季节/污染（后史）
- **scope**: 水源/圣地/地方资源/生计

### records_leakage
- **records**: 考古（贝丘/营地/器物）、口传/民族志、水/生态
- **leakage**: 无文字；后史水利/牧场/矿业/气候变化影响（扩展）
- **active_when**: 季节/旱涝/渔期/采集期；仪式/圣地照护
- **evidence**（1 项）

### ev.venue.abor.water.1
- **id**: ev.venue.abor.water.1
- **statement**: 水塘/河段/海岸的资源/圣地/仪式角色由口传/民族志/考古记录；各地差异大。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020
- **traditions**（4 项）

## trad.abor.dreaming
- **id**: trad.abor.dreaming
- **local_name**: Tjukurpa/Jukurrpa（梦创/祖先法；各地称谓不同，本档为复合统称）
- **category**: religion

### provenance
- **period**: 至少6.5万年前—今（B0—；口传/考古；具体起源年代 disputed）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多语言—多地区）

### texts
- **oral**: 歌线/仪式歌/创世—祖先叙事/亲属谱系（口传；无文字）
- **written**: 无自撰文字；19—20世纪民族志/录音/原住民自述（后世，视角有限）
- **symbols**: 歌线（songlines）；岩画/树皮画/身体装饰；圣地/水/火/梦创路径；仪式器物/赭石
- **concepts**: Tjukurpa/Jukurrpa（梦创/祖先法；各地称谓不同）；歌线；圣地；亲属—土地义务；祖先—后代—土地连续性
- **carriers**（3 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体
- **institutions**（2 项）

### 梦创/歌线—土地—仪式义务秩序
- **name**: 梦创/歌线—土地—仪式义务秩序

### 圣地/仪式/成年礼
- **name**: 圣地/仪式/成年礼

### status
- **state**: 存续（口传/仪式/艺术；后史殖民/传教/保护政策下受压制与延续并存）
- **evidence**: 考古/岩画/口传/民族志/原住民自述；B0 无文字，局部细节 disputed
- **reinterpretation_evidence**（1 项）

### reinterpretation_evidence
- **note**: 后史（1788后）：传教/保护政策/土地剥夺下被压制；现代艺术/土地权/文化复兴重释梦创/歌线（扩展，不在B0）
- **sources**: Bruno David, Landscapes, Rock-Art and the Dreaming (2002)；Marcia Langton (1993)；Stuart Macintyre, A Concise History of Australia (2020)
- **linked_currents**: current.abor.dreaming_law
- **misreadings**（2 项）

### misreadings
- **note**: 把梦创当统一“宗教/神话/艺术”或旅游符号，忽略其法律/土地/亲属/仪式/生态义务与各地差异

### misreadings
- **note**: 把梦创/歌线浪漫化为“原始环保/和谐无冲突”，忽略内部权力/排除/冲突

### reachability
- **rarity**: common
- **basis**: 亲属/语言群体/仪式/圣地/歌线；各地差异极大
- **path**: 长老/歌者—仪式/成年礼—歌线/圣地—亲属/土地义务
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500
- **note**: B0 复合；后史延续/受压制（扩展）。

## trad.abor.fire
- **id**: trad.abor.fire
- **local_name**: 火—雨—季节的照护（镶嵌式烧荒/火耕；无统一语汇）
- **category**: custom

### provenance
- **period**: 长时段（B0—1788；火耕/季节管理；范围/程度 disputed）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多生态区）

### texts
- **oral**: 口传/实践/仪式中的火/季节/植被/猎物知识（无文字）
- **written**: 无自撰文字；19—20世纪民族志/生态史/考古（后世）
- **symbols**: 火/烟/灰；季节/雨/风；植被/猎物/水；圣地/禁火
- **concepts**: 镶嵌式烧荒（mosaic burning）；季节日历；火—雨—生长；禁火/轮休/圣地
- **carriers**（3 项）

### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

### 长老/仪式专家
- **name**: 长老/仪式专家

### 亲属—地方群体
- **name**: 亲属—地方群体
- **institutions**（2 项）

### 火耕/季节资源管理
- **name**: 火耕/季节资源管理

### 圣地/仪式/禁忌
- **name**: 圣地/仪式/禁忌

### status
- **state**: 存续（B0—1788；后史被牧场/国家/消防/保护区政策压制或重释，扩展）
- **evidence**: 考古（木炭/花粉）、生态史、口传/民族志；范围/强度 disputed
- **reinterpretation_evidence**（1 项）

### reinterpretation_evidence
- **note**: 后史：牧场/消防/保护区/生态科学对火耕的禁止/重估/挪用（扩展）；Dark Emu 辩论延续
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)
- **linked_currents**: current.abor.fire_country
- **misreadings**（2 项）

### misreadings
- **note**: 把火耕浪漫化为“原始环保/原始农业”，或反过来否定其土地管理（Dark Emu 辩论双方；范围/程度 disputed）

### misreadings
- **note**: 把火耕/季节管理当全澳统一制度；不同地区/时期差异大

### reachability
- **rarity**: common
- **basis**: 火管理者/长老/季节知识/圣地规则；各地不同
- **path**: 火管理者/长老—季节/火—植被/猎物/圣地
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500
- **note**: B0 复合；后史被改变（扩展）。

## trad.abor.kindred
- **id**: trad.abor.kindred
- **local_name**: 亲属—婚姻—语言群体义务（各地称谓/规则不同）
- **category**: kinship_ethics

### provenance
- **period**: 长时段（B0—；口传/民族志；各地差异）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多语言群体）

### texts
- **oral**: 亲属谱系/婚姻规则/分享/仪式义务（口传）
- **written**: 无自撰文字；19—20世纪民族志/语言记录（后世）
- **symbols**: 亲属称谓/谱系；婚姻/禁婚；分享/礼物/宴飨；仪式/成年
- **concepts**: 亲属/婚姻/禁婚；语言群体/地区；分享/互惠义务（各地称谓不同）；年龄/性别/仪式义务
- **carriers**（3 项）

### 亲属群体/长老
- **name**: 亲属群体/长老

### 婚姻/交换伙伴
- **name**: 婚姻/交换伙伴

### 仪式专家/歌者
- **name**: 仪式专家/歌者
- **institutions**（2 项）

### 亲属—婚姻—语言群体
- **name**: 亲属—婚姻—语言群体

### 仪式/成年礼
- **name**: 仪式/成年礼

### status
- **state**: 存续（口传/实践；后史被殖民分类/政策/土地剥夺重塑，扩展）
- **evidence**: 口传/民族志/语言记录；各地差异大；B0无文字
- **reinterpretation_evidence**（1 项）

### reinterpretation_evidence
- **note**: 后史：殖民/国家以“部落/传统/习惯”分类管理；原住民重释亲属/语言/仪式用于土地权/自治（扩展）
- **sources**: Marcia Langton (1993)；Stuart Macintyre, A Concise History of Australia (2020)；Bruno David (2002)
- **linked_currents**: current.abor.dreaming_law
- **misreadings**（2 项）

### misreadings
- **note**: 把某一地区亲属制度（如母系/某类婚姻）当作全澳统一；把“母系”等同女权

### misreadings
- **note**: 把亲属/仪式秩序写成“原始平等/无权力”；内部年龄/性别/亲属限制真实存在

### reachability
- **rarity**: common
- **basis**: 亲属/语言群体/仪式；各地不同
- **path**: 亲属/婚姻—语言/仪式—土地义务
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500

## trad.abor.country
- **id**: trad.abor.country
- **local_name**: Country（故土/祖先之地）—歌线/圣地/资源照护
- **category**: custom

### provenance
- **period**: 长时段（B0—今；“Country”为后世原住民英语/人类学词，指祖先之地/故土）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多语言—多地区）

### texts
- **oral**: 歌线/梦创/圣地/土地叙事（口传）
- **written**: 无自撰文字；后世原住民自述/民族志/土地权文献（扩展）
- **symbols**: 歌线/路径；圣地/水/火；祖先/土地连续性；照护（care）
- **concepts**: Country（故土/祖先之地；后世词）；歌线；圣地；照护义务
- **carriers**（3 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 亲属—语言群体
- **name**: 亲属—语言群体

### 歌者/妇女/火管理者
- **name**: 歌者/妇女/火管理者
- **institutions**（2 项）

### 梦创/歌线—土地—仪式义务秩序
- **name**: 梦创/歌线—土地—仪式义务秩序

### 圣地照护
- **name**: 圣地照护

### status
- **state**: 存续（口传/仪式/土地实践；后史土地权/主权运动重释，扩展）
- **evidence**: 考古/口传/民族志/原住民自述；各地差异大
- **reinterpretation_evidence**（1 项）

### reinterpretation_evidence
- **note**: 后史：土地权/主权/环境运动以 Country/梦创/照护论证；也被国家/市场/旅游重释（扩展）
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Marcia Langton (1993)；Peter H. Russell, Recognizing Aboriginal Title (2005)
- **linked_currents**: current.abor.dreaming_law；current.abor.fire_country
- **misreadings**（2 项）

### misreadings
- **note**: 把 Country 当现代“环境/生态/旅游景观”或“无主荒野”；忽略亲属/仪式/照护义务

### misreadings
- **note**: 把“照护”理想化为无冲突/无权力；内部争议/排除存在

### reachability
- **rarity**: common
- **basis**: 亲属/语言群体/圣地/歌线；各地不同
- **path**: 长老/亲属—歌线/圣地—照护/土地义务
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500
- **currents**（2 项）

## current.abor.dreaming_law
- **id**: current.abor.dreaming_law

### context
- **region**: OZ-12/澳大利亚大陆（多语言—多地区）
- **era**: B0 深时
- **year**: -10000
- **band_id**: B0
- **seat**: seat.australia-melanesia.aboriginal-australia
- **society**: 亲属—语言群体/长老/仪式专家（复合；非国家）
- **conditions**: 亲属—土地—仪式义务；口传/歌线/仪式传承；圣地/土地/资源照护；长老/仪式专家/歌者；季节/生态节律
- **carriers**: 长老/仪式专家；歌者/讲述者；亲属—语言群体
- **local_name**: Tjukurpa/Jukurrpa—歌线—土地法（梦创秩序；各地称谓不同）
- **gloss**: 以梦创/歌线/仪式把土地、亲属、季节与法律连成一体的论说/实践；不是现代政治意义上的“教义/主义”，也不是统一的“宗教”；各地称谓/内容不同。

### claims
- **authority**: 梦创/祖先—长老/仪式专家/歌者（依亲属/语言群体/仪式情境；无国家/常设官僚）
- **obligation**: 守歌线/圣地/水源/火/仪式/亲属义务/分享；成年礼/教导
- **wealth_labor**: 采集—渔猎/火耕的资源照护与分享/互惠（各地不同）；无国家贡赋/货币
- **family_gender**: 亲属/婚姻/禁婚/年龄/性别分工与仪式义务（各地不同；不统一）
- **sacred_ritual**: 梦创/歌线/仪式/圣地/祖先/土地连续性
- **membership**: 亲属/语言群体/仪式归属（非公民/国家）；跨群体通过婚姻/交换/仪式

### derived_from
- **tradition_refs**: trad.abor.dreaming；trad.abor.kindred；trad.abor.country
- **text_refs**: 口传/歌线/岩画/仪式（无文字；后世民族志/原住民自述为间接记录）
- **triggering_facts**: fact.abor.dreaming_land；fact.abor.rock_art；fact.abor.oral_tradition
- **linked_traditions**: trad.abor.dreaming；trad.abor.kindred；trad.abor.country
- **interface_hooks**（1 项）

### interface_hooks
- **hook**: link_program_goal

#### params
- **program_ref**: program.abor.dreaming
- **goal_ref**: goal.abor.0
- **carriers**（3 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体
- **organizations**（1 项）

### 亲属—仪式网络（非国家；无中央组织）
- **name**: 亲属—仪式网络（非国家；无中央组织）
- **institutions**（2 项）

### inst.abor.dreaming_law
- **name**: inst.abor.dreaming_law

### inst.abor.kindred
- **name**: inst.abor.kindred
- **channels**（3 项）

### 仪式/成年礼/歌会
- **name**: 仪式/成年礼/歌会

### 歌线/圣地/照护
- **name**: 歌线/圣地/照护

### 口传/教导/实践
- **name**: 口传/教导/实践
- **patrons**（1 项）

### 长老/仪式专家/亲属群体（无国家/公司资助）
- **name**: 长老/仪式专家/亲属群体（无国家/公司资助）
- **actions**（3 项）

### 仪式/成年礼/歌/舞
- **name**: 仪式/成年礼/歌/舞

### 圣地/歌线/水源/火照护
- **name**: 圣地/歌线/水源/火照护

### 口传/教导/纠纷裁断/赔偿
- **name**: 口传/教导/纠纷裁断/赔偿
- **texts_slogans**: Tjukurpa/Jukurrpa（梦创/祖先法）；歌线（songlines）；Country（故土/祖先之地；后世词）

### stance_to
- **relation**: 以梦创/歌线/亲属义务规范土地/资源/分享/仪式
- **goal**: 支撑 goal.abor.0
- **policy**: 支持 clause.abor.ceremony
- **allies**: 长老/仪式专家；歌者/亲属群体；邻接仪式伙伴
- **opponents**: 破坏圣地/歌线/不守义务者（内部）；后史：殖民/传教/国家/牧场（扩展，非B0）
- **repression**（1 项）

### repression
- **note**: 内部：违规者/边缘成员受规则/仪式限制；后史：殖民/传教/保护政策压制（扩展，非B0）
- **co_optation**（1 项）

### co_optation
- **note**: 后史：国家/市场/旅游/艺术/土地权重释梦创/歌线（扩展，非B0）
- **factions**（4 项）

### 长老/仪式专家（传统权威）
- **name**: 长老/仪式专家（传统权威）

### 歌者/讲述者/艺术家
- **name**: 歌者/讲述者/艺术家

### 亲属/语言群体（差异）
- **name**: 亲属/语言群体（差异）

### 后史：原住民土地权/文化运动（扩展）
- **name**: 后史：原住民土地权/文化运动（扩展）
- **recent_evidence**（1 项）

### recent_evidence
- **note**: 口传/歌线/岩画/仪式/圣地（长期）；19—20世纪民族志/原住民自述（后世间接）；B0 无文字
- **appears_if**: fact.abor.dreaming_land；fact.abor.oral_tradition
- **cannot_if**: 亲属—土地—仪式义务崩解；殖民/国家强制同化/语言断裂（后史，扩展）

### status
- **state**: 口传/仪式/实践中的主导秩序（非国家/非统一教义；各地差异极大）
- **evidence**: 考古/口传/民族志/原住民自述；B0 无文字
- **sources**: Bruno David, Landscapes, Rock-Art and the Dreaming (2002)；Marcia Langton (1993)；Stuart Macintyre, A Concise History of Australia (2020)

### reachability
- **rarity**: common
- **basis**: 亲属/语言群体/仪式/圣地/歌线；各地差异极大
- **path**: 长老/歌者—仪式/歌线—土地/亲属义务
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500
- **note**: B0 复合；后史延续/受压制（扩展）。
- **notes**: 不是现代“宗教/意识形态/环保主义”；不写“原始”。

## current.abor.fire_country
- **id**: current.abor.fire_country

### context
- **region**: OZ-12/澳大利亚大陆（多生态区）
- **era**: B0 深时
- **year**: -10000
- **band_id**: B0
- **seat**: seat.australia-melanesia.aboriginal-australia
- **society**: 火管理者/长老/亲属—地方群体（复合；非国家）
- **conditions**: 季节/降水/风/植被；火管理者/长老知识；亲属/语言群体土地照护；采集—渔猎/火耕生计
- **carriers**: 火管理者/猎人—采集者；长老/仪式专家；亲属—地方群体
- **local_name**: 火—雨—季节的照护（镶嵌式烧荒/火耕论说）
- **gloss**: 以火/烟/季节知识照护植被、猎物与食物可得性的论说/实践；有生态/仪式/亲属义务，不是现代“农业”或“环保主义”；范围/程度 disputed（Dark Emu 辩论），各地不同。

### claims
- **authority**: 火管理者/长老/仪式专家（依季节/地方/亲属；无国家）
- **obligation**: 按季节/禁火/轮休/圣地规则用火/照护土地；分享
- **wealth_labor**: 火耕/采集—渔猎的产出与劳动；分享/互惠；无货币/国家抽取
- **family_gender**: 火/采集/渔猎/仪式的性别/年龄分工（各地不同）
- **sacred_ritual**: 火/雨/季节/圣地/梦创/歌线；仪式与禁忌
- **membership**: 亲属/地方/语言群体；邻接群体通过交换/婚姻/仪式

### derived_from
- **tradition_refs**: trad.abor.fire；trad.abor.dreaming；trad.abor.country
- **text_refs**: 口传/实践/仪式（无文字；后世民族志/生态史为间接记录）
- **triggering_facts**: fact.abor.fire_mosaic；fact.abor.dreaming_land
- **linked_traditions**: trad.abor.fire；trad.abor.dreaming；trad.abor.country
- **interface_hooks**（1 项）

### interface_hooks
- **hook**: link_program_goal

#### params
- **program_ref**: program.abor.fire
- **goal_ref**: goal.abor.0
- **carriers**（3 项）

### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

### 长老/仪式专家
- **name**: 长老/仪式专家

### 亲属—地方群体
- **name**: 亲属—地方群体
- **organizations**（1 项）

### 亲属—地方群体/火管理者网络（非正式；非国家）
- **name**: 亲属—地方群体/火管理者网络（非正式；非国家）
- **institutions**（2 项）

### inst.abor.fire_mosaic
- **name**: inst.abor.fire_mosaic

### inst.abor.dreaming_law
- **name**: inst.abor.dreaming_law
- **channels**（3 项）

### 火耕/镶嵌式烧荒
- **name**: 火耕/镶嵌式烧荒

### 季节/采集—渔猎/圣地照护
- **name**: 季节/采集—渔猎/圣地照护

### 口传/实践/仪式
- **name**: 口传/实践/仪式
- **patrons**（1 项）

### 亲属/地方群体/长老（无国家/公司资助）
- **name**: 亲属/地方群体/长老（无国家/公司资助）
- **actions**（3 项）

### 按季节点火/控火/禁火
- **name**: 按季节点火/控火/禁火

### 采集—渔猎/火后资源管理
- **name**: 采集—渔猎/火后资源管理

### 仪式/禁忌/教导/纠纷裁断
- **name**: 仪式/禁忌/教导/纠纷裁断
- **texts_slogans**: 火—雨—季节（季节知识）；镶嵌式烧荒（mosaic burning；后世分析词）；禁火/轮休/圣地

### stance_to
- **relation**: 以火/季节/圣地规则照护土地/资源
- **goal**: 支撑 goal.abor.0
- **policy**: 支持 clause.abor.fire
- **allies**: 火管理者/亲属—地方群体；长老/仪式专家；邻接群体（交换/婚姻/仪式）
- **opponents**: 火耕失当/破坏圣地者（内部）；后史：牧场/国家/保护区/消防政策（扩展，非B0）
- **repression**（1 项）

### repression
- **note**: 内部：违规/不当用火受批评/赔偿；后史：殖民/国家禁火/土地剥夺（扩展，非B0）
- **co_optation**（1 项）

### co_optation
- **note**: 后史：国家/生态科学/保护区重释/限制火耕（扩展，非B0）
- **factions**（4 项）

### 火管理者/猎人
- **name**: 火管理者/猎人

### 长老/仪式专家
- **name**: 长老/仪式专家

### 妇女采集者/知识持有者（各地不同）
- **name**: 妇女采集者/知识持有者（各地不同）

### 后史：原住民土地管理/消防运动（扩展）
- **name**: 后史：原住民土地管理/消防运动（扩展）
- **recent_evidence**（1 项）

### recent_evidence
- **note**: 考古（木炭/花粉）、生态史、口传/民族志/口述史；范围/强度 disputed
- **appears_if**: fact.abor.fire_mosaic；fact.abor.dreaming_land
- **cannot_if**: 火耕/季节知识断裂；土地被剥夺/火 regime 被国家/牧场强制改变（后史，扩展）

### status
- **state**: 地方火耕/季节管理实践（非全澳统一；程度/范围 disputed）
- **evidence**: 考古/生态/口传/民族志；Dark Emu 辩论
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)

### reachability
- **rarity**: common
- **basis**: 火管理者/长老/季节知识/圣地规则；各地不同
- **path**: 火管理者/长老—火/季节—植被/猎物/圣地
- **seat_refs**: seat.australia-melanesia.aboriginal-australia
- **year_window**: -10000；-3500
- **note**: B0 复合；后史被改变（扩展）。
- **notes**: 不把火耕浪漫化为“原始环保/原始农业”，也不否定其管理；双方并列。
- **programs**（2 项）

## programs
- **program_id**: program.abor.dreaming
- **emic_name**: Tjukurpa/Jukurrpa 的照护（歌线—圣地—仪式—亲属义务）
- **gloss**: 以梦创/歌线/圣地/仪式/亲属义务维系土地—法律的纲领（不是现代组织/政党；各地称谓/内容不同）
- **source_current_refs**: current.abor.dreaming_law
- **tradition_refs**: trad.abor.dreaming；trad.abor.kindred；trad.abor.country
- **concept_refs**: term.early.ancestor-rites；term.early.sacred-order；term.early.customary-law；term.early.kinship-ethics
- **diagnosis**: 人群依赖对土地/水/圣地/歌线/季节的照护与知识传承；亲属/仪式义务与分享维系共同体；无国家/中央机构；后史殖民/土地剥夺/传教/保护政策构成压力（扩展，非B0）。
- **claims**: 照护圣地/歌线/水源/火/土地是成员（与长老/歌者）的义务；通过仪式/成年礼/歌/婚姻/分享维系亲属—语言群体与土地连续性；不守规约/破坏圣地会带来冲突/赔偿/仪式后果（内部）
- **goals**（3 项）

### goals
- **claim**: 照护圣地/歌线/水源/火/土地，维系土地—亲属—仪式连续性
- **priority**: 持续
- **note**: 各地称谓/做法不同；无现代“计划”

### goals
- **claim**: 通过仪式/成年礼/歌/教诲传承知识（梦创/歌线/亲属/生态）
- **priority**: 持续

### goals
- **claim**: 以分享/婚姻/交换/赔偿调整群体间与内部关系
- **priority**: 持续
- **means**（3 项）

### means
- **means**: 歌/仪式/成年礼/口传教导
- **conditions**: 口传/仪式传承；长老/仪式专家/歌者；成年/入会者

### means
- **means**: 圣地/歌线/水源/火照护与季节迁徙
- **conditions**: fact.abor.dreaming_land；fact.abor.fire_mosaic

### means
- **means**: 亲属/婚姻/分享/交换/赔偿
- **conditions**: 亲属—语言群体；邻接群体/仪式伙伴
- **timetable**: 按季节/仪式/成年周期（非现代线性时间表；不设“五年计划”）
- **supporters**（3 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体
- **bearers**（3 项）

### 成年成员/入会者
- **name**: 成年成员/入会者

### 歌者/妇女/火管理者
- **name**: 歌者/妇女/火管理者

### 长老/仪式专家
- **name**: 长老/仪式专家
- **organizations**（1 项）

### 亲属—仪式网络（非国家；无中央组织）
- **name**: 亲属—仪式网络（非国家；无中央组织）
- **patrons**（1 项）

### 亲属/地方群体/仪式伙伴（无国家/公司）
- **name**: 亲属/地方群体/仪式伙伴（无国家/公司）
- **beneficiaries**（3 项）

### 亲属/语言群体成员
- **name**: 亲属/语言群体成员

### 后代/土地/圣地
- **name**: 后代/土地/圣地

### 邻接群体（交换/婚姻/仪式）
- **name**: 邻接群体（交换/婚姻/仪式）
- **burden_bearers**（3 项）

### 成年成员/入会者（劳动/仪式/时间义务）
- **name**: 成年成员/入会者（劳动/仪式/时间义务）

### 妇女/歌者/火管理者（知识/劳动）
- **name**: 妇女/歌者/火管理者（知识/劳动）

### 亲属/地方群体（宴飨/分享/照护）
- **name**: 亲属/地方群体（宴飨/分享/照护）
- **opponents**（2 项）

### 破坏圣地/歌线/不守义务者（内部）
- **name**: 破坏圣地/歌线/不守义务者（内部）

### 后史：殖民/传教/国家/牧场（扩展，非B0）
- **name**: 后史：殖民/传教/国家/牧场（扩展，非B0）
- **rivals**（2 项）

### 其他仪式传统/语言群体（并存/竞争）
- **name**: 其他仪式传统/语言群体（并存/竞争）

### 内部违规者/边缘化力量
- **name**: 内部违规者/边缘化力量

### relations_to_RGP
- **R**: rel.abor.kinland；rel.abor.exchange
- **G**: goal.abor.0
- **P**: clause.abor.ceremony

### conditions
- **appears_if**: fact.abor.dreaming_land；fact.abor.oral_tradition
- **cannot_if**: 亲属—土地—仪式义务崩解；后史殖民/强制同化（扩展）
- **note**: 非国家；不自动/无固定加成。
- **evidence_refs**（2 项）

### ev.program.abor.dreaming.1
- **id**: ev.program.abor.dreaming.1
- **statement**: 梦创/歌线/仪式/圣地与土地—亲属义务由考古/口传/民族志/原住民自述记录；各地不同。
- **evidence_status**: attested
- **source_refs**: David 2002；Langton 1993

### ev.program.abor.dreaming.2
- **id**: ev.program.abor.dreaming.2
- **statement**: 不能把梦创/仪式理想化为无冲突/无权力；内部排除/限制存在（推断/民族志）。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；Langton 1993
- **status**: organized

### provenance
- **period**: B0 深时—1788（长时段；本 pack 取B0）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多语言—多地区）
- **note**: 非正式组织；以亲属/仪式/歌/长老网络运转；无现代政党/教阶。
- **notes**: 不写“宗教/意识形态/原始”；不写固定加成。

## programs
- **program_id**: program.abor.fire
- **emic_name**: 火—雨—季节的照护（镶嵌式烧荒/火耕）
- **gloss**: 以火/烟/季节/植被/猎物知识管理土地/资源的纲领（地方实践；范围/程度 disputed；不是现代“农业/环保”纲领）
- **source_current_refs**: current.abor.fire_country
- **tradition_refs**: trad.abor.fire；trad.abor.dreaming；trad.abor.country
- **concept_refs**: term.early.sacred-order；term.early.customary-law；term.early.reciprocity；term.early.ancestor-rites
- **diagnosis**: 火/季节/植被/猎物需要按规则照护（避免失控/维持更新/圣地/食物）；不同地区火耕/采集—渔猎组合差异大；后史牧场/国家/消防/保护区改变火 regime（扩展，非B0）。
- **claims**: 按季节/风/燃料/植被/圣地/禁火规则用火/控火；火耕/采集—渔猎产出用于分享/宴飨/交换；火耕知识经口传/实践/仪式传承；不守规则带来风险/冲突
- **goals**（3 项）

### goals
- **claim**: 按季节/生态/圣地规则进行镶嵌式烧荒/禁火/轮休，维持土地再生产能力
- **priority**: 先

### goals
- **claim**: 以火后采集/渔猎/植被更新支撑食物/资源/分享
- **priority**: 中

### goals
- **claim**: 把火耕/季节知识传给下一代（口传/实践/仪式）
- **priority**: 中
- **means**（3 项）

### means
- **means**: 镶嵌式烧荒/控火/禁火/轮休
- **conditions**: fact.abor.fire_mosaic；季节/风/燃料/安全规则

### means
- **means**: 火后采集—渔猎/资源/圣地照护
- **conditions**: fact.abor.dreaming_land；亲属/地方群体

### means
- **means**: 口传/实践/仪式传承
- **conditions**: 长老/火管理者/歌者；口传/仪式
- **timetable**: 按季节/雨/风/植被/猎物周期（非现代线性/年度计划）
- **supporters**（3 项）

### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

### 长老/仪式专家
- **name**: 长老/仪式专家

### 亲属—地方群体
- **name**: 亲属—地方群体
- **bearers**（3 项）

### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

### 妇女采集者/知识持有者（各地不同）
- **name**: 妇女采集者/知识持有者（各地不同）

### 成年成员
- **name**: 成年成员
- **organizations**（1 项）

### 亲属—地方群体/火管理者网络（非正式；非国家）
- **name**: 亲属—地方群体/火管理者网络（非正式；非国家）
- **patrons**（1 项）

### 亲属/地方群体（无国家/公司）
- **name**: 亲属/地方群体（无国家/公司）
- **beneficiaries**（3 项）

### 亲属/地方群体
- **name**: 亲属/地方群体

### 后代/土地/圣地
- **name**: 后代/土地/圣地

### 邻接群体（交换/仪式；风险亦共享）
- **name**: 邻接群体（交换/仪式；风险亦共享）
- **burden_bearers**（3 项）

### 火管理者/猎人（劳动/风险）
- **name**: 火管理者/猎人（劳动/风险）

### 妇女/采集者（火后资源/知识；各地不同）
- **name**: 妇女/采集者（火后资源/知识；各地不同）

### 邻接群体/后代（火险/生态）
- **name**: 邻接群体/后代（火险/生态）
- **opponents**（2 项）

### 火耕失当/破坏圣地者（内部）
- **name**: 火耕失当/破坏圣地者（内部）

### 后史：牧场/国家/保护区/消防政策压制/重释（扩展，非B0）
- **name**: 后史：牧场/国家/保护区/消防政策压制/重释（扩展，非B0）
- **rivals**（2 项）

### 其他火/土地管理传统（并存/差异）
- **name**: 其他火/土地管理传统（并存/差异）

### 后史：国家/牧场/保护区（扩展）
- **name**: 后史：国家/牧场/保护区（扩展）

### relations_to_RGP
- **R**: rel.abor.fire_country；rel.abor.kinland
- **G**: goal.abor.0
- **P**: clause.abor.fire

### conditions
- **appears_if**: fact.abor.fire_mosaic；fact.abor.dreaming_land
- **cannot_if**: 火耕/季节知识断裂；后史土地剥夺/政策压制（扩展）
- **note**: 非国家；范围/程度 disputed；不写固定加成。
- **evidence_refs**（2 项）

### ev.program.abor.fire.1
- **id**: ev.program.abor.fire.1
- **statement**: 火耕/镶嵌式烧荒有考古/生态/口传/民族志证据；范围/强度/“农业”定性 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

### ev.program.abor.fire.2
- **id**: ev.program.abor.fire.2
- **statement**: 不同地区/时期火耕/季节管理差异大；不能把某一地区当全澳。
- **evidence_status**: attested
- **source_refs**: Gammage 2011；Macintyre 2020
- **status**: organized

### provenance
- **period**: B0 深时—1788（长时段；本 pack 取B0）
- **era_band**: B0
- **year_start**: -10000
- **year_end**: -3500
- **region**: OZ-12/澳大利亚大陆（多生态区）
- **note**: 地方实践/口传/仪式；非正式组织。
- **notes**: 不把火耕写成“农业革命/原始环保”；不写固定加成。
- **goalClusters**（1 项）

## goal.abor.0
- **id**: goal.abor.0
- **seat_ref**: seat.australia-melanesia.aboriginal-australia
- **statement**: 以梦创/歌线/仪式照护土地、圣地、水源与亲属—语言群体义务，并以火—季节知识维持土地再生产能力；不是现代“环保/信仰/民族主义”目标，也无国家承诺。
- **supporters**（4 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体

### 火管理者/妇女/入会者（依角色）
- **name**: 火管理者/妇女/入会者（依角色）
- **payers**（3 项）

### 成年成员（劳动/仪式/时间义务）
- **name**: 成年成员（劳动/仪式/时间义务）

### 亲属/语言群体（分享/宴飨/照护）
- **name**: 亲属/语言群体（分享/宴飨/照护）

### 火管理者/猎人（风险/劳动）
- **name**: 火管理者/猎人（风险/劳动）
- **opponents**（2 项）

### 破坏圣地/歌线/不守义务者（内部）
- **name**: 破坏圣地/歌线/不守义务者（内部）

### 火耕失当/违规者（内部）
- **name**: 火耕失当/违规者（内部）
- **promise**: 丰产/平衡/土地延续/知识传承（地方/亲属表述，不是国家承诺；不写“富裕/进步”）
- **criteria**: 圣地/歌线/水源/火/土地是否被照护/传承（仪式/歌/实践）；火耕/采集—渔猎/季节节律是否维持土地/资源（范围/程度 disputed）；亲属/婚姻/分享/交换/赔偿义务是否履行；纠纷是否处理
- **horizon**: 长期/季节/仪式周期（非现代国家计划/终点）
- **tensions**: 火耕/采集/资源需求 vs 圣地/水源/长期再生产；亲属/群体间资源/婚姻/圣地/仪式竞争；口传/仪式传承 vs 后史殖民/国家/语言断裂压力（扩展）；内部年龄/性别/亲属权力与排除（不是“完全平等”）
- **test_state**: 未检验
- **reinterpretation_options**: 后史：梦创/歌线/Country 被人类学/殖民族谱/艺术/环保运动重释（扩展，非B0）；后史：土地权/主权运动以梦创/歌线/照护论证（Mabo 后，扩展）；内部：长老/歌者/火管理者对规则/仪式/土地的不同解释

### deviation_cost
- **community**: 亲属/仪式/土地义务失序；长老/歌者/仪式权威受损；圣地/圣地关系/知识传承受威胁（非数值评分）
- **evidence**（2 项）

### ev.goal.abor.0.1
- **id**: ev.goal.abor.0.1
- **statement**: 梦创/歌线/仪式/圣地/火耕/亲属义务由考古/口传/民族志记录；各地不同，B0无文字。
- **evidence_status**: attested
- **source_refs**: David 2002；Gammage 2011；Langton 1993

### ev.goal.abor.0.2
- **id**: ev.goal.abor.0.2
- **statement**: 火耕/“农业”定性/范围 disputed；内部冲突/权力/后史殖民须并写。
- **evidence_status**: debated
- **source_refs**: Sutton & Walshe 2021；Reynolds 1981
- **claims**（2 项）

### claims
- **statement**: 以梦创/歌线/仪式照护土地、圣地、水源与亲属—语言群体义务（非国家/非统一宗教；各地不同）

#### genealogy
- **program_refs**: program.abor.dreaming
- **current_refs**: current.abor.dreaming_law
- **tradition_refs**: trad.abor.dreaming；trad.abor.kindred；trad.abor.country
- **supporters**（3 项）

#### 长老/仪式专家
- **name**: 长老/仪式专家

#### 歌者/讲述者
- **name**: 歌者/讲述者

#### 亲属—语言群体
- **name**: 亲属—语言群体
- **payers**（2 项）

#### 成年成员（劳动/仪式/时间义务）
- **name**: 成年成员（劳动/仪式/时间义务）

#### 亲属/语言群体（分享/照护）
- **name**: 亲属/语言群体（分享/照护）
- **opponents**（1 项）

#### 破坏圣地/歌线/不守义务者（内部）
- **name**: 破坏圣地/歌线/不守义务者（内部）
- **promise**: 丰产/平衡/土地延续/知识传承（地方/亲属表述）
- **criteria**: 圣地/歌线/水源/仪式是否被照护/传承；亲属/婚姻/分享/仪式义务是否履行；纠纷/赔偿是否处理
- **horizon**: 长期/季节/仪式周期
- **tensions**: 火耕/资源需求 vs 圣地/水源/长期再生产；群体间资源/婚姻/仪式竞争；内部年龄/性别/亲属权力与排除；后史殖民/国家压力（扩展）
- **test_state**: 未检验
- **reinterpretation_options**: 后史人类学/艺术/环保重释；后史土地权/主权运动；内部不同解释

#### deviation_cost
- **community**: 亲属/仪式/土地义务失序；知识传承/圣地受威胁
- **evidence**（1 项）

#### ev.goal.abor.0.c1
- **id**: ev.goal.abor.0.c1
- **statement**: 考古/口传/民族志；各地不同，B0无文字。
- **evidence_status**: attested
- **source_refs**: David 2002；Langton 1993

### claims
- **statement**: 以火—季节—雨的知识管理植被/猎物/食物（镶嵌式烧荒/火耕），维持土地再生产能力（范围/程度 disputed；各地不同）

#### genealogy
- **program_refs**: program.abor.fire；program.abor.dreaming
- **current_refs**: current.abor.fire_country
- **tradition_refs**: trad.abor.fire；trad.abor.dreaming；trad.abor.country
- **supporters**（3 项）

#### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

#### 长老/仪式专家
- **name**: 长老/仪式专家

#### 亲属—地方群体
- **name**: 亲属—地方群体
- **payers**（3 项）

#### 火管理者/猎人（劳动/风险）
- **name**: 火管理者/猎人（劳动/风险）

#### 妇女采集者（火后资源/知识；各地不同）
- **name**: 妇女采集者（火后资源/知识；各地不同）

#### 邻接群体/后代（火险/生态）
- **name**: 邻接群体/后代（火险/生态）
- **opponents**（2 项）

#### 火耕失当/破坏圣地者（内部）
- **name**: 火耕失当/破坏圣地者（内部）

#### 后史：牧场/国家/保护区/消防政策（扩展）
- **name**: 后史：牧场/国家/保护区/消防政策（扩展）
- **promise**: 资源/食物/植被更新/土地照护（地方表述，非国家承诺）
- **criteria**: 火耕/禁火/轮休/季节规则是否被守（口传/实践）；火后采集—渔猎/植被/猎物/食物是否维持；火险/圣地/邻接群体是否受损
- **horizon**: 季节/年度/长期生态周期
- **tensions**: 火耕/食物需求 vs 火险/圣地/邻接群体；火耕/采集—渔猎 vs 其他生计/地区差异；后史：火 regime 被压制/重释（扩展）
- **test_state**: 未检验
- **reinterpretation_options**: 后史生态科学/国家/保护区重估/限制火耕；原住民土地管理/消防运动（扩展）；Dark Emu 辩论：农业 vs 管理（争议）

#### deviation_cost
- **community**: 火险/资源/圣地/关系受损；知识传承受挫
- **evidence**（1 项）

#### ev.goal.abor.0.c2
- **id**: ev.goal.abor.0.c2
- **statement**: 火耕/镶嵌式烧荒有考古/生态/口传证据；范围/程度 disputed（Dark Emu 辩论）。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021
- **notes**: 两 claims 的 program_refs 非空；不写“民族主义/宗教/环保主义”现代目标。
- **policyTemplates**（2 项）

## policy.abor.fire_regime
- **id**: policy.abor.fire_regime
- **domain**: land
- **name**: 火耕/镶嵌式烧荒与季节资源照护（地方惯行）
- **proposed_by**: 火管理者/长老；亲属—地方群体
- **forum_requirements**: 长老/火管理者/亲属议事（非国家；各地不同）
- **vetoes**: 季节/风/火险/禁火规则；圣地/水源/居所/邻接群体安全；长老/仪式权威
- **executors**: 火管理者/猎人—采集者；长老/仪式专家；亲属—地方群体
- **clauses**: 按季节/风/燃料/植被/猎物/圣地规则点火/控火/禁火（镶嵌式烧荒；范围/强度 disputed；各地不同）；火后采集/狩猎/植被更新/圣地照护；禁忌/轮休/空间分区

### payments
- **who_pays**: 成年成员（劳动/风险）；火管理者/猎人（时间/安全）；邻接群体/后代（火险/生态）
- **who_benefits**: 亲属/地方群体（猎物/植物/通行/燃料）；圣地/土地/后代
- **unaccounted**: 邻接群体（烟/火险）；非人类/栖息地（现代视角；不作当时自称）
- **delays**: 季节/雨/风/植被滞后
- **distortion_directions**: 火耕失当/禁火不守/干旱风险；争夺资源/圣地冲突；后史：牧场/国家/保护区/消防政策禁止或重释（扩展）
- **conditions**: 季节/风/燃料/植被条件；火管理者/长老知识；圣地/禁火/轮休规则；亲属/地方群体配合
- **if_no_action**: 植被/猎物/食物结构可能变化；火险/资源/生态后果（视情境）；不是“无管理=自然平衡”。
- **reversibility**: 可调整/恢复（视火 regime/生态）；后史被国家/牧场/消防改变（扩展）。
- **variants**: 各地区不同：内陆/海岸/热带/温带、不同语言群体（不能统一）；后史：传统火耕 vs 牧场焚烧/国家消防/保护区管理（冲突/重释）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: B0—1788 澳大利亚大陆（各地差异大）
- **outcome**: 火耕/季节管理维持镶嵌生境/资源（争议：范围/程度/“农业”定性）；非“农业革命”也非“原始无管理”。
- **outcome_class**: 生态照护/争议
- **sources**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021

### cross_context_examples
- **context**: 1788后 殖民/牧场/国家土地管理（后史，扩展）
- **outcome**: 土地剥夺/牧场/消防/保护区政策压制或重释火耕；原住民土地权/管理权运动（后史）；不是B0。
- **outcome_class**: 殖民/后史
- **sources**: Reynolds 1981；Macintyre 2020
- **effect_hooks**: change_register；add_obligation

### applies_if
- **regions**: OZ-12
- **era_bands**: B0；B1；B2；B3；B4；B5
- **years**: -10000
- **facts**: fact.abor.fire_mosaic
- **note**: 非国家机制；各地差异大；不写固定数值/不套国家税役。
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)；Stuart Macintyre, A Concise History of Australia (2020)
- **notes**: 模板不含 execution/数值；in-force 条款 clause.abor.fire 带执行块（示意单位）。

## policy.abor.ceremony
- **id**: policy.abor.ceremony
- **domain**: obligation
- **name**: 仪式—成年礼—歌线传承与亲属/分享义务（梦创/歌线秩序）
- **proposed_by**: 长老/仪式专家；歌者/讲述者；亲属—语言群体
- **forum_requirements**: 长老/仪式专家/歌者（非国家；各地不同）；成年礼/仪式/亲属场合
- **vetoes**: 仪式资格/禁忌/性别/年龄/亲属限制；圣地/歌线/梦创规则；内部分歧/冲突
- **executors**: 长老/仪式专家；歌者/讲述者；成年成员/入会者；亲属群体
- **clauses**: 成年礼/入会/歌/舞/口传教导传承梦创/歌线/亲属/生态知识（各地不同）；仪式/圣地/歌线照护；婚姻/交换/宴飨/赔偿；分享/照护义务

### payments
- **who_pays**: 入会者/成年成员（时间/身体/仪式禁忌）；亲属/地方群体（宴飨/礼物/照护）
- **who_benefits**: 亲属/语言群体成员；下一代/后代；长老/歌者/仪式专家（威望）；土地/圣地/歌线（照护）
- **unaccounted**: 被排除者（性别/年龄/亲属；依仪式）；妇女/儿童的具体代价（史料/民族志有限）；后史：知识被外部化/商品化的风险（扩展）
- **delays**: 成年/季节/仪式周期
- **distortion_directions**: 仪式/知识被垄断/排他/滥用；成年礼/传承被阻断（内部冲突/后史殖民政策）；圣地/歌线被破坏/篡改
- **conditions**: 口传/仪式传承；长老/仪式专家/歌者；成年/入会者；亲属/圣地/季节
- **if_no_action**: 知识/仪式/亲属义务传承受挫；圣地/歌线照护削弱；内部秩序/纠纷处理能力下降（视情境）。
- **reversibility**: 可调整/复兴（内部/后史）；后史殖民/传教/保护政策/被带走一代造成断裂（扩展）。
- **variants**: 各地区/语言群体的仪式/成年/歌线/亲属规则不同（不能统一）；后史：殖民禁止/传教/艺术/土地权重释（扩展）
- **cross_context_examples**（2 项）

### cross_context_examples
- **context**: B0—1788 澳大利亚大陆（各地差异大）
- **outcome**: 仪式/成年/歌线/亲属义务维系土地—亲属—知识连续性；内部权力/排除/冲突并存；无国家/文字。
- **outcome_class**: 口传—仪式秩序
- **sources**: Langton 1993；David 2002；Macintyre 2020

### cross_context_examples
- **context**: 1788后 殖民/传教/保护政策/被带走一代（后史，扩展）
- **outcome**: 仪式/语言/知识被压制/断裂；原住民抵抗/延续/复兴/土地权运动；不是B0。
- **outcome_class**: 殖民/后史
- **sources**: Reynolds 1981；Macintyre 2020；Russell 2005
- **effect_hooks**: change_register；propagate_tradition

### applies_if
- **regions**: OZ-12
- **era_bands**: B0；B1；B2；B3；B4；B5
- **years**: -10000
- **facts**: fact.abor.oral_tradition
- **note**: 非国家机制；各地差异大；不写固定数值/不套国家宗教/教育。
- **sources**: Marcia Langton (1993)；Bruno David, Landscapes, Rock-Art and the Dreaming (2002)；Stuart Macintyre, A Concise History of Australia (2020)
- **notes**: 模板不含 execution/数值；in-force 条款 clause.abor.ceremony 带执行块（示意单位）。
- **policies**（2 项）

## clause.abor.fire
- **id**: clause.abor.fire
- **clauseId**: clause.abor.fire
- **policyRef**: policy.abor.fire_regime
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -10000
- **executors**: actor.abor.firekeeper
- **proposedBy**: 火管理者/长老/亲属—地方群体（非国家）
- **program_refs**: program.abor.fire；program.abor.dreaming
- **evidence_refs**: ev.abor.fire

### execution
- **executor**: actor.abor.firekeeper
- **requires**: fact.abor.fire_mosaic
- **delayYears**: 0
- **durationYears**: 250
- **flows**（1 项）

#### flows
- **region**: OZ-12
- **register**: land_health
- **op**: add
- **value**: 2
- **unit**: 火耕/季节管理生境·W2示意单位

#### distortion
- **if**: cond.abor.fire_misuse
- **direction**: 火耕失当/禁火不守/干旱：生境/资源/圣地受损，照护折减
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 长老/仪式专家/火管理者
- **who_executes**: 火管理者/亲属—地方群体
- **who_bears**: 亲属/地方群体；邻接群体；土地/圣地/后代
- **harms**: 火耕失当/火险：食物/植被/圣地受损，邻接群体冲突，内部批评/赔偿
- **text_concise**: 火耕失当：火险/资源受损，内部与邻接群体起冲突。
- **text_explicit**: 按错误季节/风况用火或禁火不守：火势失控或资源/圣地受损，食物/植被/生计受挫；亲属/邻接群体要求赔偿/批评，长老/火管理者的权威受损。
- **evidence_refs**: ev.abor.fire；ev.act.abor.fire

#### consequence
- **who_orders**: 长老/仪式专家/火管理者
- **who_executes**: 火管理者/亲属—地方群体
- **who_bears**: 亲属/地方群体；邻接群体；土地/圣地/后代
- **harms**: 火耕/季节照护未能履行：资源/圣地/生计受损，内部/邻接冲突，火管理者/长老权威受质疑
- **text_concise**: 火耕照护未能履行：资源/圣地受损，冲突上升。
- **text_explicit**: 火耕/季节照护未能履行（条件不满足/执行者缺位/规则不守）：植被/猎物/食物与圣地照护受挫，火险/冲突上升；亲属/邻接群体要求赔偿，长老/火管理者权威受质疑。
- **evidence_refs**: ev.abor.fire
- **evidence**（1 项）

### ev.clause.abor.fire.1
- **id**: ev.clause.abor.fire.1
- **statement**: 火耕/镶嵌式烧荒有考古/生态/口传/民族志证据；本条款为W2结构化演示（示意单位），范围/程度 disputed。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021
- **notes**: in-force 条款；flows 为示意单位（land_health），不是史实读数；非国家机制，无税/货币。

## clause.abor.ceremony
- **id**: clause.abor.ceremony
- **clauseId**: clause.abor.ceremony
- **policyRef**: policy.abor.ceremony
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -10000
- **executors**: actor.abor.elders
- **proposedBy**: 长老/仪式专家/歌者/亲属—语言群体（非国家）
- **program_refs**: program.abor.dreaming
- **evidence_refs**: ev.abor.rockart；ev.abor.languages

### execution
- **executor**: actor.abor.elders
- **requires**: fact.abor.oral_tradition
- **delayYears**: 0
- **durationYears**: 250
- **flows**（1 项）

#### flows
- **region**: OZ-12
- **register**: ceremony_knowledge
- **op**: add
- **value**: 2
- **unit**: 口传/仪式知识传承·W2示意单位

#### distortion
- **if**: cond.abor.transmission_loss
- **direction**: 传承/仪式被阻断（冲突/疾病/后史殖民政策）：知识传承折减
- **flowFactor**: 0.5

##### consequence
- **who_orders**: 长老/仪式专家/歌者
- **who_executes**: 长老/仪式专家/亲属群体
- **who_bears**: 入会者/青年；亲属—语言群体；后代
- **harms**: 传承/成年礼/歌线被阻断：知识/仪式流失，青年/亲属/后代失去连续性，群体权威/纠纷处理受挫
- **text_concise**: 传承/仪式被阻断：歌线/知识流失，青年与后代失去连续性。
- **text_explicit**: 成年礼/仪式/口传传承被冲突/疾病/（后史）殖民政策阻断：歌线/梦创/亲属/生态知识流失，青年/入会者与亲属—语言群体失去连续性，长老/歌者权威受损，纠纷/赔偿/圣地照护能力下降。
- **evidence_refs**: ev.abor.rockart；ev.abor.languages

#### consequence
- **who_orders**: 长老/仪式专家/歌者
- **who_executes**: 长老/仪式专家/亲属群体
- **who_bears**: 入会者/青年；亲属—语言群体；后代
- **harms**: 仪式/知识传承未能履行：歌线/梦创/亲属/生态知识流失，青年/后代失去连续性，群体秩序/圣地照护受挫
- **text_concise**: 知识/仪式传承未能履行：歌线/梦创/亲属知识流失。
- **text_explicit**: 仪式/成年礼/口传传承未能履行（条件不满足/执行者缺位/被阻断）：歌线/梦创/亲属/生态知识流失，青年/后代与亲属—语言群体失去连续性，圣地照护与纠纷/赔偿能力下降。
- **evidence_refs**: ev.abor.rockart
- **evidence**（1 项）

### ev.clause.abor.ceremony.1
- **id**: ev.clause.abor.ceremony.1
- **statement**: 仪式/成年礼/口传/歌线/梦创由口传/岩画/民族志记录；本条款为W2结构化演示（示意单位），不写死仪式细节。
- **evidence_status**: attested
- **source_refs**: Langton 1993；David 2002
- **notes**: 第二 in-force 条款；flows 为示意单位（ceremony_knowledge）；不写死具体仪式/圣地名称。
- **obligations**（2 项）

## obligation.abor.fire_care
- **id**: obligation.abor.fire_care
- **instance**: rel.abor.fire_country
- **type**: 火耕/季节照护义务（惯行/仪式义务；非国家税役）
- **terms**: 按季节/风/燃料/植被/圣地/禁火规则进行镶嵌式烧荒/轮休/照护；无税/货币/国家徭役；本 obligation 用示意单位。
- **status**: active
- **addedYear**: -10000

### execution
- **executor**: actor.abor.firekeeper
- **requires**: fact.abor.fire_mosaic
- **delayYears**: 0
- **durationYears**: 100
- **flows**（1 项）

#### flows
- **region**: OZ-12
- **register**: land_health
- **op**: add
- **value**: 1
- **unit**: 火耕/季节管理生境·W2示意单位

#### consequence
- **who_orders**: 长老/仪式专家/火管理者
- **who_executes**: 火管理者/亲属—地方群体
- **who_bears**: 亲属/地方群体；邻接群体；土地/圣地/后代
- **harms**: 火耕/季节照护未履行：资源/圣地/生计受损，火险/冲突上升
- **text_concise**: 季节性火耕/照护未履行：资源受损，冲突上升。
- **text_explicit**: 火耕/季节照护义务未履行（条件不满足/执行者缺位）：植被/猎物/食物与圣地照护受挫，火险/冲突上升，亲属/邻接群体要求赔偿，长老/火管理者权威受质疑。
- **evidence_refs**: ev.abor.fire

#### delinquency
- **defaultAfterYears**: 3

##### consequence
- **who_orders**: 长老/仪式专家/火管理者
- **who_executes**: 火管理者/亲属—地方群体
- **who_bears**: 亲属/地方群体；邻接群体；土地/圣地/后代
- **harms**: 连续未能照护火耕/季节：土地/资源/圣地受损，火险/冲突/内部权威危机加剧
- **text_concise**: 连续未照护火耕：土地/圣地受损，内部权威危机。
- **text_explicit**: 火耕/季节照护义务连续拖欠/未履行：植被/猎物/食物与圣地受挫，火险/冲突上升；亲属/邻接群体要求赔偿，长老/火管理者权威受损，内部争议加剧。
- **evidence_refs**: ev.abor.fire
- **evidence**（1 项）

### ev.obl.abor.fire.1
- **id**: ev.obl.abor.fire.1
- **statement**: 火耕/季节照护由考古/生态/口传/民族志记录；本 obligation 的流量/年限为W2演示（示意单位），不作史实读数。
- **evidence_status**: debated
- **source_refs**: Gammage 2011；Pascoe 2014；Sutton & Walshe 2021
- **notes**: 条件满足时应履行；非国家义务，不写固定加成。

## obligation.abor.ceremony_share
- **id**: obligation.abor.ceremony_share
- **instance**: rel.abor.kinland
- **type**: 仪式/分享/宴飨义务（亲属—仪式义务；非税/非国家徭役）
- **terms**: 仪式/成年/季节周期中的分享/礼物/宴飨/照护义务；本 obligation 以条件 cond.abor.season_good=false 表示“仪式/分享物资不足/季节不顺”的阶段（用于呈现压力，不是常态）。
- **status**: active
- **addedYear**: -10000

### execution
- **executor**: actor.abor.elders
- **requires**: cond.abor.season_good
- **delayYears**: 0
- **durationYears**: 60
- **flows**（1 项）

#### flows
- **region**: OZ-12
- **register**: food_share
- **op**: add
- **value**: 1
- **unit**: 季节口粮/分享·W2示意单位

#### consequence
- **who_orders**: 长老/仪式专家/亲属群体
- **who_executes**: 长老/仪式专家/亲属群体
- **who_bears**: 入会者/青年；亲属/语言群体；妇女/采集者（食物/照护；各地不同）
- **harms**: 仪式/分享物资不足/季节不顺：宴飨/礼物/照护无法履行，亲属/青年/长老关系紧张
- **text_concise**: 仪式/分享物资不足：宴飨/照护欠奉，亲属关系紧张。
- **text_explicit**: 仪式/分享/宴飨义务未能履行（季节不顺/物资不足/执行者缺位）：亲属—语言群体间的礼物/宴飨/照护欠奉，青年/入会者/长老的仪式/传承关系紧张；内部争议/赔偿/迁移压力上升。
- **evidence_refs**: ev.abor.languages

#### delinquency
- **defaultAfterYears**: 2

##### consequence
- **who_orders**: 长老/仪式专家/亲属群体
- **who_executes**: 长老/仪式专家/亲属群体
- **who_bears**: 入会者/青年；亲属/语言群体；妇女/采集者（食物/照护；各地不同）
- **harms**: 连续未能履行仪式/分享：亲属/仪式/知识传承关系受损，内部争议/迁移/权威危机
- **text_concise**: 连续仪式/分享欠奉：亲属/传承关系受损。
- **text_explicit**: 仪式/分享/宴飨义务连续拖欠/未能履行：亲属—语言群体之间的礼物/宴飨/照护持续欠奉，青年/入会者的成年/学习受阻，长老/歌者/仪式权威受损，内部争议/赔偿/迁移压力上升。
- **evidence_refs**: ev.abor.languages
- **evidence**（1 项）

### ev.obl.abor.ceremony.1
- **id**: ev.obl.abor.ceremony.1
- **statement**: 仪式/分享/宴飨/照护义务由口传/民族志记录；本 obligation 用条件 false 演示“物资不足/季节不顺”的压力，为W2演示，不代表常态。
- **evidence_status**: attested
- **source_refs**: Langton 1993；Macintyre 2020
- **notes**: 条件 cond.abor.season_good=false：预期拖欠→defaulted 并产生H；不是所有时期/地区都如此。
- **outcomes**（2 项）

## outcome.abor.fire_misuse
- **id**: outcome.abor.fire_misuse
- **who_orders**: 长老/仪式专家/火管理者
- **who_executes**: 火管理者/亲属—地方群体
- **who_bears**: 亲属/地方群体；邻接群体；土地/圣地/后代
- **harms**: 火耕失当/禁火不守/干旱：火险/资源/圣地/生计受损，邻接群体冲突，内部权威/赔偿压力

### magnitude
- **unit**: W2 示意单位（无文字；考古/生态无法给可靠面积/产量；范围/程度 disputed）
- **basis**: 考古（木炭/花粉）、生态史、口传/民族志；Dark Emu 辩论；无可靠统计
- **note**: 非史实读数；不使用0—5分档。
- **distribution**: 承担者：亲属/地方群体、邻接群体、土地/圣地/后代（火险/资源）；受质疑者：火管理者/长老（权威）；长期：生态/知识传承。
- **text_concise**: 火耕失当：火险/资源受损，邻接群体起冲突。
- **text_explicit**: 火耕/季节规则失当或禁火不守：火势/资源/圣地受损，食物/植被/生计受挫，邻接群体因烟/火险/资源起冲突；亲属/地方群体要求赔偿，火管理者/长老的权威受质疑；这也是对“照护土地”义务的违背，不是“天灾/原始无知”的故事。
- **mechanism_effects**: change_register；emit_consequence
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)
- **contestation**: 火耕范围/程度/“农业”定性 disputed；火险/生态影响需情境化；无可靠数量。

### memory
- **note**: 口传/仪式/生态知识中的火规则/禁忌；Dark Emu 辩论/现代火管理重估（后史）。

### accounting
- **counted**: 火耕/季节管理（示意单位）；火险/资源/圣地受损（定性）
- **uncounted**: 邻接群体/非人类/后代的具体损失；知识/仪式传承的损失
- **note**: 不把未计入当不存在。

## outcome.abor.ceremony_loss
- **id**: outcome.abor.ceremony_loss
- **who_orders**: 长老/仪式专家/歌者
- **who_executes**: 长老/仪式专家/亲属群体
- **who_bears**: 入会者/青年；亲属—语言群体；妇女/采集者（知识/照护）；后代
- **harms**: 仪式/成年礼/口传/歌线/梦创被阻断/流失：知识/语言/亲属连续性受损，青年/后代失去归属/土地知识，圣地照护/纠纷处理能力下降

### magnitude
- **unit**: W2 示意单位（无文字；无可靠人数/知识损失统计）
- **basis**: 口传/民族志/原住民自述；后史殖民档案不完整（扩展）
- **note**: 非史实读数。
- **distribution**: 承担者：入会者/青年、亲属—语言群体、后代、妇女/歌者/火管理者；受益者：无（除后史殖民/同化政策的短期控制）；长期：土地/圣地/语言/仪式。
- **text_concise**: 仪式/知识传承被阻断：歌线/梦创/亲属知识流失，青年失去连续性。
- **text_explicit**: 仪式/成年礼/口传/歌线/梦创传承被冲突、疾病或（后史）殖民/保护政策阻断：知识/语言/亲属连续性受损，青年/后代失去土地/仪式归属，圣地照护与纠纷/赔偿能力下降；原住民以抵抗/秘密传承/复兴/土地权运动回应（后史扩展），不是“文化自然消失”。
- **mechanism_effects**: change_register；emit_consequence
- **sources**: Marcia Langton (1993)；Stuart Macintyre, A Concise History of Australia (2020)；Henry Reynolds, The Other Side of the Frontier (1981)
- **contestation**: 仪式/知识损失/后史被带走一代/语言消失的具体程度 disputed；各群体不同；殖民档案不完整。

### memory
- **note**: 口传/歌/原住民自述/后史证言；土地权/文化复兴（扩展）。

### accounting
- **counted**: 仪式/知识传承（示意单位）；青年/入会者被阻断（定性）
- **uncounted**: 未被记录的仪式/语言/知识；情感/代际/土地损失；后史被带走一代（扩展）
- **note**: 不把未计入当不存在；后史不写成B0。
- **facts**（5 项）

## fact.abor.dreaming_land
- **id**: fact.abor.dreaming_land
- **region_id**: OZ-12/澳大利亚大陆（多语言—多地区）
- **domain**: 亲属—土地—仪式
- **aspect**: 合
- **statement**: 澳大利亚原住民以梦创/歌线/谱系/仪式把人群与故土、圣地、水源、资源相连；土地不是商品，也不是“无主”（各地称谓/制度不同；考古/口传/民族志）。
- **evidence**: 考古（岩画/营地/火塘/贝丘/墓葬）、口传/歌线、19—20世纪民族志/原住民自述（后世，视角有限）
- **carrier**（3 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体
- **constraint**: 受亲属/语言群体/圣地/歌线/季节/生态约束；后史殖民/疾病/土地剥夺/传教/保护政策破坏（扩展）

### trend
- **direction**: stable
- **evidence**: B0—1788 长时段延续/适应；1788后土地剥夺/政策/抵抗（后史）。
- **valid_from**: -10000
- **valid_to**: 1788
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Marcia Langton (1993)；Bruno David (2002)；Stuart Macintyre, A Concise History of Australia (2020)
- **notes**: 不写“无主/无土地所有权”；不写“原始共产主义”；不统一各地制度。

## fact.abor.fire_mosaic
- **id**: fact.abor.fire_mosaic
- **region_id**: OZ-12/澳大利亚大陆（多生态区）
- **domain**: 火—生态—生计
- **aspect**: 地
- **statement**: 澳大利亚原住民以镶嵌式烧荒/火耕管理植被、猎物与食物可得性；范围/程度/频率与“农业”定性有争议（Dark Emu 辩论：Gammage/Pascoe vs Sutton & Walshe 等），不是所有地区/时期相同。
- **evidence**: 考古（木炭/花粉/沉积）、生态史、民族志/口述史；范围/强度 disputed
- **carrier**（3 项）

### 火管理者/猎人—采集者
- **name**: 火管理者/猎人—采集者

### 长老/仪式专家
- **name**: 长老/仪式专家

### 亲属—地方群体
- **name**: 亲属—地方群体
- **constraint**: 季节/风/燃料/降水/火险/圣地/禁火规则；后史牧场/消防/保护区/国家政策改变火 regime（扩展）

### trend
- **direction**: stable
- **evidence**: B0—1788 各地差异大；1788后改变/压制/重估（后史）。
- **valid_from**: -10000
- **valid_to**: 1788
- **sources**: Bill Gammage, The Biggest Estate on Earth (2011)；Bruce Pascoe, Dark Emu (2014)；Peter Sutton & Keryn Walshe, Farmers or Hunter-Gatherers? (2021)
- **notes**: Dark Emu 辩论双方并列；不浪漫化/不否定火耕管理。

## fact.abor.rock_art
- **id**: fact.abor.rock_art
- **region_id**: OZ-12/澳大利亚大陆
- **domain**: 知识—艺术—仪式
- **aspect**: 知
- **statement**: 澳大利亚大陆有长期岩画/赭石/树皮画/仪式/歌线传统（至少数万年；风格/年代/地区差异大；考古/口传/民族志）；不是“无文化/无知识”。
- **evidence**: 考古（岩画/赭石/木炭/墓葬/贝丘）、口传/歌线、民族志/原住民自述（后世）
- **carrier**（3 项）

### 仪式专家/长老
- **name**: 仪式专家/长老

### 歌者/艺术家
- **name**: 歌者/艺术家

### 亲属—语言群体
- **name**: 亲属—语言群体
- **constraint**: 口传/仪式/实践传承；后史殖民/传教/保护政策/艺术市场影响（扩展）

### trend
- **direction**: stable
- **evidence**: B0—1788 延续/变化；后史压制/复兴/艺术市场（扩展）。
- **valid_from**: -10000
- **valid_to**: 1788
- **sources**: Bruno David, Landscapes, Rock-Art and the Dreaming (2002)；John Mulvaney & Johan Kamminga, Prehistory of Australia (1999)；Marcia Langton (1993)
- **notes**: 岩画年代/风格 disputed；不把“梦创”当统一宗教。

## fact.abor.oral_tradition
- **id**: fact.abor.oral_tradition
- **region_id**: OZ-12/澳大利亚大陆（多语言群体）
- **domain**: 口传—仪式—知识
- **aspect**: 知
- **statement**: 无文字；知识通过口传/歌/仪式/岩画/身体实践传承；梦创/歌线/亲属/生态知识并非“无知识/无历史”；殖民后经民族志/录音/原住民自述记录（后世，视角有限）。
- **evidence**: 口传/歌/仪式/岩画；19—20世纪民族志/语言记录/原住民自述（后世）
- **carrier**（4 项）

### 长老/仪式专家
- **name**: 长老/仪式专家

### 歌者/讲述者
- **name**: 歌者/讲述者

### 亲属—语言群体
- **name**: 亲属—语言群体

### 火管理者/妇女（生态/采集知识）
- **name**: 火管理者/妇女（生态/采集知识）
- **constraint**: 无文字；口传/仪式/实践依赖长老/歌者/亲属；后史殖民/语言/政策造成断裂（扩展）

### trend
- **direction**: stable
- **evidence**: B0—1788 口传/仪式延续；后史压制/断裂/复兴（扩展）。
- **valid_from**: -10000
- **valid_to**: 1788
- **sources**: Marcia Langton (1993)；Stuart Macintyre, A Concise History of Australia (2020)；Bruno David (2002)
- **notes**: 不写“没有文字=没有历史/知识”；不虚构口传原文。

## fact.abor.population_estimate
- **id**: fact.abor.population_estimate
- **region_id**: OZ-12/澳大利亚大陆
- **domain**: 人口—生态
- **aspect**: 人
- **statement**: 接触时/史前澳大利亚原住民人口估计差异极大（常见数十万至百万+；方法/口径争议）；B0 无可靠统计，本 pack 不写死数字。
- **evidence**: 考古/生态/语言/早期殖民记录（估算）；人口学方法争议
- **carrier**（2 项）

### 亲属—语言群体
- **name**: 亲属—语言群体

### 现代人口史/考古研究
- **name**: 现代人口史/考古研究
- **constraint**: 生态/生计/疾病/殖民暴力（1788后）；估算不确定

### trend
- **direction**: stable
- **evidence**: B0—1788 数万年人口/社会持续；1788后人口崩溃/流散（后史）。
- **valid_from**: -10000
- **valid_to**: 1788
- **sources**: Stuart Macintyre, A Concise History of Australia (2020)；Henry Reynolds, The Other Side of the Frontier (1981)
- **notes**: estimates disputed；不把估算当精确数字；不写“原始人口”。
- **registers**（3 项）

## registers
- **region**: OZ-12
- **register**: land_health
- **value**: 100
- **unit**: 火耕/季节管理生境·W2示意单位
- **year**: -10000
- **basis**: 考古/生态史/口传/民族志只能证明火耕/季节管理存在，范围/程度/面积 disputed；100为W2规则占位，不作史实读数
- **note**: 非货币；用于 clause.abor.fire/obligation.abor.fire_care 的 flow 演示。

## registers
- **region**: OZ-12
- **register**: ceremony_knowledge
- **value**: 100
- **unit**: 口传/仪式知识传承·W2示意单位
- **year**: -10000
- **basis**: 口传/仪式/岩画证明知识传承；无文字，无法量化；100为W2占位，不作史实读数
- **note**: 非货币；用于 clause.abor.ceremony 的 flow。

## registers
- **region**: OZ-12
- **register**: food_share
- **value**: 100
- **unit**: 季节口粮/分享·W2示意单位
- **year**: -10000
- **basis**: 采集—渔猎/火耕/分享由考古/口传/民族志证明；无可靠统计；100为W2占位
- **note**: 非货币；用于 obligation.abor.ceremony_share 的 flow。

## conditions
- **cond.abor.fire_misuse**: 否
- **cond.abor.transmission_loss**: 否
- **cond.abor.season_good**: 否
