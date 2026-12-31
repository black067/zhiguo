# 秦汉 · seat.east-asia-core.qin-han

- 编号：seat.east-asia-core.qin-han
- 入局年：-221
- 起始年：-221；主盘终年 1900
- 该席全部可入局年（号表）：-221（本文件为其中 -221 年）
- 来源条数：4
- 原文字数（汉字，含全部字段）：约 18,977
- 说明：本文由旧工程内容包直接导出，保留全部历史叙述、来源与设定；其中“objects/flows/execution”等含旧游戏机制字段，重做时可忽略或重设计。

## 席面（seat）

- **id**: seat.east-asia-core.qin-han
- **dossier_ref**: dossier.east-asia-core.qin-han
- **area_era_ref**: OZ-01-B2
- **start_year**: -221
- **entry_year**: -221
- **entry_period**: E3

## arena
- **forums**（2 项）

### venue.qinhan.court
- **id**: venue.qinhan.court
- **name**: 朝廷—朝议
- **note**: 皇帝、丞相/御史大夫/廷尉等重臣与列侯；诏令与重大军政决策。

### 郡县官府
- **name**: 郡县官府
- **note**: 郡守/县令长/丞尉/令史/啬夫/里正：文书、上计、赋役、司法与治安的执行场域。
- **vetoes**: 军功/列侯与法吏重臣的消极执行或改诏；地方守令/乡里吏与豪强/父老的合流与隐瞒；六国故民/旧贵族的规避、逃亡与反抗；匈奴/百越边患与戍役压力
- **ruling_coalition**: 皇帝—军功法吏官僚—部分旧六国降臣与地方父老；儒生/博士在秦初受压（汉初后渐兴）。
- **initial_goal_cluster_refs**: goal.qinhan.order
- **initial_current_refs**: current.qinhan.fa-li；current.qinhan.gongfu；current.qinhan.ru-li
- **in_force_policies**: clause.qinhan.junxian；clause.qinhan.bianhu
- **actor_refs**: actor.qinhan.court；actor.qinhan.bureaucrats；actor.qinhan.smallholders；actor.qinhan.old-elites；actor.qinhan.xiongnu；actor.qinhan.merchants

## entry_card
- **who_rules**: 皇帝（秦王政称始皇帝）—丞相/御史大夫/廷尉/列侯/军功官僚；诏令、郡县任免、军令与赋役在朝。
- **promise**: 一统天下、书同文/车同轨/度量衡一，堕坏城郭、决通川防以“息兵安民”；但工程、戍役、刑法与迁徙的负担沉重。
- **who_waits_for_failure**: 六国故民/旧贵族（复国/复仇）、豪强/地方父老（规避迁徙/连坐）、匈奴/百越（边患）、儒生/博士（焚书禁学）、逃亡/隐户。
- **debts**（3 项）

### 军功/赏赐与工程、边防支出对财政的压力
- **name**: 军功/赏赐与工程、边防支出对财政的压力
- **note**: 统一后军功集团与大型工程、戍边并存。

### 六国故地的服从尚未稳固
- **name**: 六国故地的服从尚未稳固
- **note**: 旧贵族、地方父老与故国记忆仍在。

### 继承与宫廷权力交接的风险
- **name**: 继承与宫廷权力交接的风险
- **note**: 皇帝—重臣—宗室/宦官关系集中，继承危机可引政局震荡（前210 前后）。
- **bottlenecks**（3 项）

### bottlenecks
- **fact**: fact.qinhan.labor
- **note**: 徭役/戍役与工程征发的劳力—时间—生计负担。

### bottlenecks
- **fact**: fact.qinhan.registration
- **note**: 户籍/编户与乡里控制需要持续投入，执行不均。

### bottlenecks
- **fact**: fact.qinhan.border
- **note**: 匈奴/百越边防与戍卒供给。
- **undercurrents**（4 项）

### 六国故地复国情绪/豪强兼并
- **name**: 六国故地复国情绪/豪强兼并
- **note**: 旧贵族/地方父老与编户小农之间的依附/庇护关系。

### 儒生—法吏的竞争
- **name**: 儒生—法吏的竞争
- **note**: 焚书禁私学（前213—212）后仍有博士/私学残存；汉初黄老、儒术渐起。

### 逃亡/隐户/赀罚与连坐
- **name**: 逃亡/隐户/赀罚与连坐
- **note**: 编户之外的亡人、刑徒、赘婿/奴婢与流民。

### 盐铁/商贾与财政
- **name**: 盐铁/商贾与财政
- **note**: 盐铁官营为汉武前117后事，非前221 已行；本席可走“轻徭—官营—和战”等不同路。
- **paths**（4 项）

### 轻徭薄赋、缓工程（需说服军功/工程派）
- **name**: 轻徭薄赋、缓工程（需说服军功/工程派）
- **note**: 可能缓解编户逃亡；但军功/边防与工程支出压力仍在。

### 强化郡县—上计—文法吏治
- **name**: 强化郡县—上计—文法吏治
- **note**: 提高汲取/执行；可能放大吏治走样与地方对抗。

### 与匈奴和亲/屯戍/边市
- **name**: 与匈奴和亲/屯戍/边市
- **note**: 降低军费/戍役或换取战略喘息；有条件与代价。

### 扶植儒生/礼制（汉初后更可行）
- **name**: 扶植儒生/礼制（汉初后更可行）
- **note**: 为郡县—官僚提供礼法/德治正当性；与法吏/军功集团张力。
- **regions**: OZ-01（关中—关东）；OZ-01（边地/河西/岭南等扩展方向）
- **world_mode**: historical_mixed

## horizon
- **start_year**: -221
- **end_year**: 220
- **note**: 本席跨秦汉（前221—220）；W2 只运行规则一年/一期作工程验证，不是完整长局。
- **visibility**: 混合：朝堂诏令/文书（court）、郡县上计（court）、乡里簿书与流言（rumor/local）；玩家只读可见证据。
- **composite_note**: 真实历史为主（正史、简牍、考古与研究会证）；基层执行、观念分布、部分数字/后果模板为复合/推断并标注。
- **evidence**（4 项）

## ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》记前221年秦并天下、议帝号、分天下为三十六郡、统一度量衡/文字/车轨等；具体制度落地因地而异。
- **evidence_status**: attested
- **source_refs**: 《史记·秦始皇本纪》
- **date**: 约前91年成书（记前3世纪末事）
- **place**: 汉·司马迁
- **kind**: primary_compilation
- **uncertain**: 文本经后世传抄；细节与年代有争议。

## ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 云梦睡虎地秦简（约前3世纪末—前2世纪初）含秦律、语书、为吏之道、编年记等，反映户籍、傅籍、徭役、仓廪与司法文书行政。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》
- **date**: 前3—前2世纪
- **place**: 秦·南郡安陆
- **kind**: archaeology_primary
- **uncertain**: 出土简牍地方性强；不代表秦全境执行完全一致。

## ev.qinhan.han-shu
- **id**: ev.qinhan.han-shu
- **statement**: 《汉书·食货志》《地理志》《百官公卿表》等记汉承秦制、编户/田租/口赋/徭役、郡县官制与盐铁官营（前117）等；汉元始二年（2年）约1223万户、5959万口。
- **evidence_status**: attested
- **source_refs**: 《汉书》
- **date**: 1—2世纪成书
- **place**: 汉
- **kind**: primary_compilation
- **uncertain**: 户口数为国家统计/后世研究校正，非现代人口普查。

## ev.qinhan.research
- **id**: ev.qinhan.research
- **statement**: 现代研究对秦制统一程度、编户齐民实施、徭役负担与秦亡原因、汉初黄老/儒术兴起等有长期争论；本包采用“制度为主、区域差异与执行偏差并存”的写法。
- **evidence_status**: debated
- **source_refs**: W2 参考书目（本文末）；W3 补足逐条页码/版次；W6 外部核验
- **date**: 20—21世纪
- **place**: 多国学界
- **kind**: research
- **uncertain**: 具体争议见 disputes / key_debates；不把一家解释当定论。
- **disputes**: 秦统一后郡县制推行程度与“封建/郡县”的实际混合（如边地/新征服区）在学界有讨论。；编户齐民/户籍—傅籍的实施范围与时间，传世文献与简牍所示存在区域差异。；秦亡原因：徭役/刑法/六国故地反抗/继承危机等孰为主，存在长期争论；本席不作单一因果。；汉初黄老、儒术与法吏/律令的实际关系（“霸王道杂之”）与盐铁官营（前117）的社会后果有争议。

## composite_mark
- **type**: mixed
- **reason**: 秦制与统一过程据《史记》《汉书》与睡虎地秦简等；基层执行、观念分布、部分数字（户口/仓廪/粮储）与后果模板为复合/推断，未写死未核人物细节。
- **attested_part**: 前221 统一、三十六郡、统一度量衡/文字/车轨、郡县官制、编户/傅籍/徭役/律令的文本与考古证据。
- **composite_part**: 关东/边地的执行差异、观念/思潮的具体分布、户口/仓廪/兵额等数字（标估算/待校准）；后果模板为规则示例，不是史实统计。
- **source_confidence**: medium
- **notes**: W2 exemplar（seat-pack-v1）。真实为主+复合；未写固定加成/支持度/0–5；盐铁官营为汉代模板，不在前221 在行。

## 档案与史料说明（dossier）

- **id**: dossier.east-asia-core.qin-han

## names
- **endonym**: 秦（及汉）
- **exonyms**: Qin；Han；秦人/汉人（后世称呼，非本档唯一自称）
- **period**: 前221—公元220（秦统一—东汉末；本席起点前221）

## composite_mark
- **type**: mixed
- **reason**: 真实政治制度/事件/文献为主；基层执行与观念分布、部分数字为复合/推断；不写死未核人物/宫廷细节。
- **attested_part**: 秦统一、郡县、编户/傅籍、律令、统一度量衡/文字、汉承秦制、汉武帝盐铁官营（前117）等有正史/简牍/考古据证。
- **composite_part**: 区域执行差异、观念/思潮分布、户口/仓廪等数字与后果模板为复合/估算（W3 校准）。
- **real_name_status**: attested
- **composite_provenance**: 正史（《史记》《汉书》）+出土简牍（睡虎地/里耶等）+考古/研究；复合部分见 composite_mark；W6 外部核验。
- **prototype_refs**: 秦（前221—前207）；西汉（前202—公元8）；东汉（25—220）
- **basis**: earth-historical
- **fictionalization_note**: 本档案以秦汉史为主干，不虚构人物/文献；基层场景、观念分布与部分数字为复合/推断并标注；W2 试点只覆盖一局入口的初始处境，不是完整长局。
- **region_refs**: OZ-01；SR-01-01
- **production_facts**: fact.qinhan.agri；fact.qinhan.registration；fact.qinhan.labor；fact.qinhan.border；fact.qinhan.classics；fact.qinhan.money
- **relation_instances**: relation.qinhan.junxian-smallholder；relation.qinhan.tenancy；relation.qinhan.household-register
- **tradition_refs**: trad.qinhan.fa；trad.qinhan.ru；trad.qinhan.tianming；trad.qinhan.huanglao
- **actor_refs**: actor.qinhan.court；actor.qinhan.bureaucrats；actor.qinhan.smallholders；actor.qinhan.old-elites；actor.qinhan.xiongnu；actor.qinhan.merchants
- **institution_refs**: institution.qinhan.county；institution.qinhan.household；institution.qinhan.army
- **internal_differences**（4 项）

## internal_differences
- **dimension**: 地域
- **note**: 关中（秦旧地/京师）与关东（六国故地）在郡县推行、赋役负担、地方豪强/父老影响与反抗倾向上不同；边地（长城/岭南/河西等）军事化与屯戍色彩更强。

## internal_differences
- **dimension**: 身份/阶层
- **note**: 军功法吏/列侯、郡县官僚与乡里吏、编户小农、佃农/依附、奴婢/刑徒/赘婿、商贾、儒生/博士、六国故民/旧贵族并存；不可写成单一“秦人”。

## internal_differences
- **dimension**: 城乡/机构
- **note**: 京师—郡县城市—乡里；文书行政与乡里习俗/父老秩序并存，地方执行会偏离中央条款。

## internal_differences
- **dimension**: 性别/被排除者
- **note**: 户以西/男性家长为主；妇女、家内劳动、赘婿、刑徒、亡人、无地亲族在户籍/赋役/史册中常被省略，须在 silences/unaccounted 中保留。
- **conflicts**（4 项）

## 秦法与六国故地
- **name**: 秦法与六国故地
- **note**: 严刑/连坐/迁徙与六国故民/旧贵族的故国秩序、地方父老与豪强利益冲突；秦末起义与六国复国运动即其一（前209 起）。

## 编户小农 vs 国家汲取/豪强兼并
- **name**: 编户小农 vs 国家汲取/豪强兼并
- **note**: 田租/口赋/徭役/戍役与赀罚、连坐使小农逃亡/卖地/依附豪强；豪强兼并又侵蚀编户税基。

## 军功法吏 vs 儒生/礼治
- **name**: 军功法吏 vs 儒生/礼治
- **note**: 秦焚书禁私学（前213—212）与汉初儒生/黄老/法吏之间的正当性竞争；汉武后儒术上升而律令/文法仍行（“霸王道杂之”）。

## 匈奴/百越边防与和战
- **name**: 匈奴/百越边防与和战
- **note**: 北击匈奴、筑长城、置郡与和亲/边市/戍役负担之间的权衡。
- **external_links**（4 项）

## 匈奴（草原联盟）
- **name**: 匈奴（草原联盟）
- **relation**: 和战交替：前215 蒙恬北击/筑长城；汉初和亲/岁赠/边市（白登前200 等）；边患与军费影响内部汲取。

## 百越/岭南/西南夷
- **name**: 百越/岭南/西南夷
- **relation**: 秦南征/置郡与屯戍（前214 前后）；汉继之，边地行政与地方社会互动。

## 西域/丝路（汉）
- **name**: 西域/丝路（汉）
- **relation**: 张骞通西域（前138/126）、河西设郡；商路与匈奴/西域关系影响财政与边防（汉）。

## 朝鲜半岛/倭/南越等
- **name**: 朝鲜半岛/倭/南越等
- **relation**: 秦汉东北/东南边疆与册封/战争/移民；地方社会非空白。
- **succession_graph**（3 项）

## succession_graph
- **to**: seat.east-asia-core.tang-song
- **type**: 后续朝代（远跳，非直继）
- **condition**: 汉末—魏晋—隋唐；本席 W2 不跑，仅备长期世界线
- **note**: 不是自由跳：需分裂/重建条件；W3 补边。

## succession_graph
- **to**: seat.east-asia-core.shang-zhou
- **type**: 前身（非继任）
- **condition**: 商周—秦；仅说明谱系，不作续任
- **note**: 不反向跳。

## succession_graph
- **to**: dossier.east-asia-core.qin-han
- **type**: 同档案多入局年（秦→汉初）
- **condition**: 汉承秦制、黄老/儒术上升
- **note**: 本档案跨秦汉；W3 再拆多年变体。
- **seat_refs**: seat.east-asia-core.qin-han
- **currents_by_era**（3 项）

## currents_by_era
- **era**: B2·秦统一（前221 起）
- **year**: -221
- **current_ref**: current.qinhan.fa-li
- **note**: 法吏—军功主导；儒生受压。

## currents_by_era
- **era**: B2·秦统一（前221 起）
- **year**: -221
- **current_ref**: current.qinhan.gongfu
- **note**: 耕战—军功爵制与军功集团。

## currents_by_era
- **era**: B2·秦—汉初
- **year**: -221
- **current_ref**: current.qinhan.ru-li
- **note**: 儒生/礼乐—德治：秦时受压，汉初渐起。
- **sources**: 《史记》（中华书局点校本）；《汉书》（中华书局点校本）（成书/年代待考；W11 书目补全）；睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》，文物出版社，1990；《云梦睡虎地秦简》《里耶秦简》相关整理与研究（W2 引书目，W6 核验版次/页码）（成书/年代待考；W11 书目补全）；W2 参考研究：秦统一/郡县/编户/徭役/汉初黄老与儒术等（W3 补足具体版次；W6 核验）（成书/年代待考；W11 书目补全）
- **evidence**（4 项）

## ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》记前221年秦并天下、议帝号、分天下为三十六郡、统一度量衡/文字/车轨等；具体制度落地因地而异。
- **evidence_status**: attested
- **source_refs**: 《史记·秦始皇本纪》
- **date**: 约前91年成书（记前3世纪末事）
- **place**: 汉·司马迁
- **kind**: primary_compilation
- **uncertain**: 文本经后世传抄；细节与年代有争议。

## ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 云梦睡虎地秦简（约前3世纪末—前2世纪初）含秦律、语书、为吏之道、编年记等，反映户籍、傅籍、徭役、仓廪与司法文书行政。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》
- **date**: 前3—前2世纪
- **place**: 秦·南郡安陆
- **kind**: archaeology_primary
- **uncertain**: 出土简牍地方性强；不代表秦全境执行完全一致。

## ev.qinhan.han-shu
- **id**: ev.qinhan.han-shu
- **statement**: 《汉书·食货志》《地理志》《百官公卿表》等记汉承秦制、编户/田租/口赋/徭役、郡县官制与盐铁官营（前117）等；汉元始二年（2年）约1223万户、5959万口。
- **evidence_status**: attested
- **source_refs**: 《汉书》
- **date**: 1—2世纪成书
- **place**: 汉
- **kind**: primary_compilation
- **uncertain**: 户口数为国家统计/后世研究校正，非现代人口普查。

## ev.qinhan.research
- **id**: ev.qinhan.research
- **statement**: 现代研究对秦制统一程度、编户齐民实施、徭役负担与秦亡原因、汉初黄老/儒术兴起等有长期争论；本包采用“制度为主、区域差异与执行偏差并存”的写法。
- **evidence_status**: debated
- **source_refs**: W2 参考书目（本文末）；W3 补足逐条页码/版次；W6 外部核验
- **date**: 20—21世纪
- **place**: 多国学界
- **kind**: research
- **uncertain**: 具体争议见 disputes / key_debates；不把一家解释当定论。
- **disputes**: 秦统一后郡县制推行程度与边地/新征服区的实际混合形态（学界有讨论）。；编户齐民/户籍—傅籍的实施范围与时间：传世文献与简牍所示有区域/年代差异。；秦亡主因：徭役/刑法/六国故地反抗/继承危机等长期争论。；汉初黄老/儒术/法吏关系与盐铁官营（前117）的社会后果有争议；本档案不写单一因果。
- **source_confidence**: medium
- **recorded_by**（3 项）

## recorded_by
- **who**: 汉代史官/《史记》《汉书》作者与整理者
- **perspective**: 后世官方/士人视角，对秦制与人物有评价立场。

## recorded_by
- **who**: 秦代/汉初简牍的书写者与整理者
- **perspective**: 地方行政/法律实务视角；保存有偶然性。

## recorded_by
- **who**: 现代考古/历史研究者
- **perspective**: 多国学界；对制度执行、户口/徭役等有不同估算与解释。
- **silences**（3 项）

## silences
- **who**: 妇女与家内劳动者
- **what**: 家内劳动、生育/照护与部分妇女经济贡献未入正式户籍/赋役/史册。
- **why**: 秦汉簿书以“户/爵/丁/赀”为主，史传以帝王将相为主。
- **evidence_status**: inferred
- **recorded_by**: 现代研究者
- **perspective**: 被排除/被省略者

## silences
- **who**: 亡人/隐户/刑徒/赘婿/奴婢
- **what**: 逃亡者、脱籍者、刑徒、赘婿、奴婢等不在编户或仅以“刑徒/奴婢”计，其生计、抵抗与家庭代价多不载。
- **why**: 国家簿书重可征对象；他们的行动以“逃亡/缺员/盗贼/逋赋”等症状出现。
- **evidence_status**: inferred
- **recorded_by**: 简牍/史书零散记载；现代研究
- **perspective**: 被排除者

## silences
- **who**: 六国故民的地方记忆与口传
- **what**: 故国记忆、地方父老/宗族的口传与抵抗叙事，多经秦/汉官方文本过滤。
- **why**: 焚书/禁私学与官方史书立场；出土文献以行政文书为主。
- **evidence_status**: debated
- **recorded_by**: 《史记》等后世文本；现代研究
- **perspective**: 被征服/被记录者
- **silences_note**: 本档案不把“未入册”当“不存在”；上述沉默以症状/他者记录/现代研究进入，具体证据待 W3/W6 补。
- **counterfactual_marks**（1 项）

## counterfactual_marks
- **mark**: counterfactual
- **note**: 不把秦亡/汉兴写成必然；六国复国、郡县与封国混合、继承危机等为可能分叉（反事实标注，不作实际结论）。
- **must_not_collapse**: 不得把秦汉写成“东方专制/停滞/水利专制”的单一标签；郡县—官僚、编户—小农、儒法/黄老等有内部张力与变化。；不得把编户小农写成被动顺从：逃亡、隐户、依附豪强、怠工/反抗与利用规则等有能动性。；不得把儒/法/黄老简化为善恶二分；不得把“焚书”写成思想彻底消失，也不得掩盖其压制与代价。；不得把汉武盐铁官营（前117）提前为前221 已行；不得把现代“民族/国家/资本主义/科层制”倒投。
- **key_debates**: 秦统一与郡县制在关东/边地的实际推行程度；“封建—郡县”是否截然二分。；编户齐民/户籍—傅籍的覆盖与执行；田租/口赋/徭役负担的量化（学界估算差异大）。；秦亡原因：徭役/刑法/六国故地反抗/继承与宫廷政治等。；汉初黄老—儒术—法吏的关系；盐铁官营/均输平准（前117 后）的效果与代价。
- **sensitivity_notes**: 徭役、戍役、刑徒、连坐、迁徙与战争中的死亡/伤残/家庭离散是真实沉重代价；两档叙述只改详略，不改机制与沉重感。；妇女、家内劳动、奴婢/刑徒/亡人/被征服者的代价不得作“未入账”的无代价资源；须在 H/accounting/silences 中可见。；不要把“统一/法治/工程”只写成成就；也不要把秦简/史书中的国家话语当所有社会成员的自我理解。
- **avoid_list**: 东方专制主义；水利专制；停滞帝国；儒法善恶二分；焚书=思想彻底消灭；秦制=现代科层制/民族国家；编户小农=被动顺民；汉武盐铁=秦制起点
- **notes**: 秦汉 dossier（W2 exemplar）。真实为主+复合；silences/disputes 诚实列出；W3/W6 补页码/版次与人物细节。

## 世界对象（objects：人物/制度/思潮/政策/事件等）

- **actors**（6 项）

## actor.qinhan.court
- **id**: actor.qinhan.court
- **name**: 皇帝—朝廷（军功法吏/列侯）
- **archetype**: ruling_coalition

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.qinhan.junxian-smallholder
- **identity**: 皇帝/朝廷/军功官僚联盟；统一后掌诏令、任免、军令与赋役
- **org**: 朝廷—宫廷
- **resources**（3 项）

### resources
- **resource**: 诏令与官僚任免
- **note**: 皇帝—丞相/御史大夫/廷尉等；文书行政的顶端。

### resources
- **resource**: 军权/戍卒征发
- **note**: 军功集团与郡县兵役/戍役征发；边防与工程动员。

### resources
- **resource**: 国家财政与土地/官营
- **note**: 田租/口赋/徭役/官田；盐铁官营为汉武时（前117）——非前221 已行。

### organization
- **type**: 帝国朝廷（宫廷—内外朝/军功集团）
- **reach**: 关中—郡县—边地（执行程度有差异）
- **channels**（2 项）

### 诏令/律令/文书
- **name**: 诏令/律令/文书

### 朝议/廷议
- **name**: 朝议/廷议
- **exit_options**: 宫廷政变/被推翻（前210—前207 继承危机、秦末起义）；被迫和亲/割地/改革
- **venues**: venue.qinhan.court
- **demands**: 一统/治安/边防；军功赏赐与工程/工程合法性；财政汲取与人力动员
- **red_lines**: 挑战皇权/军功秩序；六国复国/大规模叛乱；公开否定统一/皇帝称号
- **posture**: 统一后由军功/法吏的“取天下”转向“守天下”的治理与正当化；内部有军功/法吏/宗室/儒生等拉扯。
- **alliances**: actor.qinhan.bureaucrats；部分旧六国降臣/地方父老
- **rivals**: actor.qinhan.old-elites；actor.qinhan.xiongnu
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》记前221 统一、议帝号、郡县、度量衡/文字统一与巡行/工程；前210 沙丘之变与前209 起义。
- **evidence_status**: attested
- **source_refs**: 《史记·秦始皇本纪》

## actor.qinhan.bureaucrats
- **id**: actor.qinhan.bureaucrats
- **name**: 郡县官僚—乡里吏
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.qinhan.junxian-smallholder；relation.qinhan.household-register
- **identity**: 郡守/县令长/丞尉/令史/啬夫/里正：执行律令、上计、赋役与司法
- **org**: 郡—县—乡—里
- **resources**（3 项）

### resources
- **resource**: 文书/簿书与上计
- **note**: 户籍、田籍、仓廪、刑狱等文书的制作与流转；信息优势。

### resources
- **resource**: 征收/派役与执法
- **note**: 赋役派发、徭役征发、司法/治安与连坐的执行。

### resources
- **resource**: 俸禄/官田/属吏
- **note**: 由官府给养/职务收益；地方社会关系也提供非正式利益。

### organization
- **type**: 郡县官僚—乡里吏
- **reach**: 郡—县—乡—里；越到基层，文书与习俗/父老交织。
- **channels**（3 项）

### 簿书/上计
- **name**: 簿书/上计

### 律令/爰书
- **name**: 律令/爰书

### 乡里征发与劝课
- **name**: 乡里征发与劝课
- **exit_options**: 辞官/迁转/免职；与豪强/父老合流以自保；隐匿/逃亡（乱时）
- **venues**: venue.qinhan.county-office；venue.qinhan.court
- **demands**: 考课/升迁/俸禄；文书与上计指标的完成；地方秩序与私利
- **red_lines**: 上计/赋役严重失期；被劾/连坐；中央清洗/更替
- **posture**: 中央条款的执行者，也是选择性执行/转嫁/合流的行动者；并非铁板一块。
- **alliances**: actor.qinhan.court；部分地方父老/豪强
- **rivals**: actor.qinhan.old-elites；actor.qinhan.smallholders
- **evidence**（1 项）

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地秦简《语书》《为吏之道》《效律》等体现官吏考核、律令执行与“良吏/恶吏”话语；里耶秦简见迁陵县文书行政。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；里耶秦简研究

## actor.qinhan.smallholders
- **id**: actor.qinhan.smallholders
- **name**: 编户小农（黔首）
- **archetype**: producer

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.qinhan.junxian-smallholder
- **identity**: 编户齐民中的小农家庭：田土/份地、家庭劳动、赋役与连坐的基本承担者
- **org**: 户—里—乡
- **resources**（3 项）

### resources
- **resource**: 份地/家庭劳力
- **note**: 田土/宅园与家内劳力（含妇女/老幼）；具体地权与数量因地区/身份而异。

### resources
- **resource**: 口粮/种子/农具
- **note**: 维持再生产与纳租/服役后剩余的有限储备。

### resources
- **resource**: 乡里关系/合同/互助
- **note**: 里邻/宗族/乡约/借贷等非正式保障与约束。

### organization
- **type**: 编户家庭—里—乡
- **reach**: 乡里；国家控制越强，赋役/连坐越直接。
- **channels**（2 项）

### 户籍/傅籍
- **name**: 户籍/傅籍

### 乡里议论/请愿/逃亡
- **name**: 乡里议论/请愿/逃亡
- **exit_options**: 逃亡/隐户；卖地/负债；依附豪强/成为佃客/部曲；卖身为奴/赘婿；上书/诉讼（有限）
- **venues**: venue.qinhan.county-office
- **demands**: 田土/水利/治安；轻徭薄赋/缓征；免于连坐/苛法
- **red_lines**: 夺田/过度徭役/戍役；连坐/赀罚使其破家；饥荒/疫病/战乱无救
- **posture**: 服从国家的同时以逃亡/隐户/依附/怠工/抗争等策略保存家庭；并非被动顺民。
- **alliances**: 宗族/乡里互助；部分地方父老/豪强（庇护关系）
- **rivals**: actor.qinhan.bureaucrats；actor.qinhan.old-elites
- **evidence**（1 项）

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地秦简涉及户籍、傅籍、田租/刍稿、徭役与赀罚等；汉《汉书·食货志》述编户小农负担。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；《汉书·食货志》

## actor.qinhan.old-elites
- **id**: actor.qinhan.old-elites
- **name**: 六国故民/旧贵族与地方豪强
- **archetype**: subordinated_excluded

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.qinhan.tenancy；relation.qinhan.household-register
- **identity**: 六国故地的旧贵族、地方父老、豪强与宗族：被征服/被迁徙/被编户，但仍握有地方社会资源
- **org**: 宗族/乡里/宾客/故吏
- **resources**（3 项）

### resources
- **resource**: 田产/宗族/地方声望
- **note**: 故国记忆、宗族网络、乡里父老权威；可隐匿人口/土地。

### resources
- **resource**: 宾客/私兵/知识
- **note**: 战国以来养士/宾客/游侠与儒学传承；秦禁私学后部分转入地下/流亡。

### resources
- **resource**: 与官僚/商贾的关系
- **note**: 包揽/勾结/转嫁赋役的可能。

### organization
- **type**: 宗族/乡里—故国网络
- **reach**: 关东故地为主；边地/迁徙后重组。
- **channels**（3 项）

### 乡里父老/宗族
- **name**: 乡里父老/宗族

### 私学/宾客/故吏
- **name**: 私学/宾客/故吏

### 逃亡/隐匿/反叛
- **name**: 逃亡/隐匿/反叛
- **exit_options**: 隐匿/脱籍；迁徙（被强制或主动）；反叛/复国；与新朝合作/入仕
- **venues**: venue.qinhan.county-office
- **demands**: 保田产/自治；复国/复仇/故国秩序；免除迁徙/连坐/侮辱
- **red_lines**: 强制迁徙（前221 徙豪富十二万户等）；夺爵/夺田/焚书；连坐/苛法威胁宗族
- **posture**: 表面服从、地方规避，伺机反叛/合作；并非单一“反动势力”，也有参与汉政权的部分。
- **alliances**: 部分儒生/游侠/地方父老
- **rivals**: actor.qinhan.court；actor.qinhan.bureaucrats
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》徙天下豪富于咸阳十二万户、收天下兵/铸金人、堕坏城郭、焚书禁私学等；前209 陈胜吴广与六国复起。
- **evidence_status**: attested
- **source_refs**: 《史记·秦始皇本纪》；《史记·项羽本纪》等

## actor.qinhan.xiongnu
- **id**: actor.qinhan.xiongnu
- **name**: 匈奴（草原联盟/单于—部族贵族）
- **archetype**: ruling_coalition

### position
- **region**: OZ-03
- **identity**: 草原联盟/单于—部族贵族—牧民；与秦汉北方边地长期和战/贸易
- **org**: 单于庭—部族
- **resources**（3 项）

### resources
- **resource**: 骑兵/畜群/草场
- **note**: 骑兵与马匹、畜群与草原分地；机动性。

### resources
- **resource**: 边市/贸易/掠夺
- **note**: 盐/铁/丝/粮食与畜产交换；边市与和亲。

### resources
- **resource**: 部族联盟/政治合法性
- **note**: 单于/贵族联盟；可分裂/归附/西迁。

### organization
- **type**: 草原联盟（单于—部族贵族）
- **reach**: 蒙古高原—河套/河西/西域；与秦汉边地接壤。
- **channels**（2 项）

### 边市/使节/和亲
- **name**: 边市/使节/和亲

### 骑兵/边地袭扰
- **name**: 骑兵/边地袭扰
- **exit_options**: 迁徙/西迁；归附/内附；分裂/内乱
- **demands**: 边市/贡赋/和亲；草场/畜产/人口；政治承认（单于/和亲）
- **red_lines**: 边禁/绝市/夺牧场；汉军深入/匈奴内乱
- **posture**: 和战交替；非“野蛮/掠夺”单一本质，也非和平贸易的浪漫化。
- **alliances**: 部分西域/边地势力
- **rivals**: actor.qinhan.court
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·匈奴列传》记匈奴与秦/汉和战、蒙恬北击/筑长城、汉初和亲/岁赠/边市（白登前200）；匈奴自身有政治/联盟结构。
- **evidence_status**: attested
- **source_refs**: 《史记·匈奴列传》；《汉书·匈奴传》

## actor.qinhan.merchants
- **id**: actor.qinhan.merchants
- **name**: 商贾（贩运/盐铁/粮食）
- **archetype**: intermediary_executor

### position
- **region**: OZ-01
- **relation_instance_refs**: relation.qinhan.junxian-smallholder
- **identity**: 商贾/商号/家族：转运粮食、盐铁、布帛与边贸
- **org**: 商号/家族/商路
- **resources**（3 项）

### resources
- **resource**: 资本/信用
- **note**: 货币/布帛/粮食等；可与官僚/豪强合作或受其勒索。

### resources
- **resource**: 商路/市/关
- **note**: 关中—关东—边市；统一度量衡/车轨降低交易成本，也带来更严关禁/告缗（汉）。

### resources
- **resource**: 信息
- **note**: 价格/物资/边情；可影响财政与边市。

### organization
- **type**: 商号/家族/商路网络
- **reach**: 市/关/边市；与官府、豪强交错。
- **channels**（2 项）

### 市/关/边市
- **name**: 市/关/边市

### 与官僚/豪强的合作/贿赂
- **name**: 与官僚/豪强的合作/贿赂
- **exit_options**: 迁徙/隐匿；买地成为地主/豪强；与官府合作（盐铁/军需）
- **demands**: 通行/市场/利润；稳定货币/度量衡；边市/商路
- **red_lines**: 官营垄断/告缗/重税；关禁/战争阻断；被征发/迁徙
- **posture**: 在官府与市场之间套利；既是财政/军需的伙伴，也是“重农抑商”话语的对象。
- **alliances**: 部分官僚/豪强
- **rivals**: actor.qinhan.court
- **evidence**（1 项）

### ev.qinhan.han-shu
- **id**: ev.qinhan.han-shu
- **statement**: 《史记·货殖列传》《汉书·食货志》记盐铁/商贾/均输平准与告缗（汉武）等；秦统一货币/度量衡对商路有影响。
- **evidence_status**: attested
- **source_refs**: 《史记·货殖列传》；《汉书·食货志》
- **relations**（3 项）

## relation.qinhan.junxian-smallholder
- **id**: relation.qinhan.junxian-smallholder
- **region_id**: OZ-01
- **sector**: agriculture
- **type**: 编户小农—贡赋—徭役（小农/小商品＋贡赋—再分配）

### fields
- **possession_control**: 土地/份地名义上由家庭占有/使用，最终支配与登记权在官府（郡县—乡里簿书）；豪强/宗族也通过债务/庇护介入。
- **labor_coercion_consent**: 家庭劳动为主；国家以户籍/傅籍征发徭役/戍役（含兵役/力役），以赀罚/连坐/刑法强制；同意/服从与逃亡/怠工并存。
- **surplus_extraction**: 田租/刍稿/口赋（汉）、徭役/戍役与地方摊派；部分转入郡县/宫廷/军费/工程与吏治成本。
- **exchange_credit_redistribution**: 乡里集市/货币与布帛；官仓/赈济/借贷（有限）；高利贷/债务抵押存在。
- **membership_exit**: 编户/里—乡成员；脱籍/逃亡/隐户/依附豪强/卖身为奴/赘婿等为退出或被排除路径。
- **legitimation_opposition**: “编户齐民/一统/法治/耕战”与“天命—德/礼治”正当化；反抗以逃亡/抗租/盗贼/起义/复国等形式出现。
- **terms**: 田租/刍稿；口赋/算赋（汉）；徭役/戍役/更役；什伍/连坐；赀罚/赎刑（具体因时地而异）

### predominance
- **status**: 主导（关东/关中编户农业为主）；与佃农/依附、奴婢、雇佣、官田并存
- **basis**: 《汉书·食货志》与睡虎地/里耶简牍所见户籍/赋役/仓廪文书；区域与执行程度有差异。
- **coexistence**: 与豪强—佃客/部曲、奴婢/刑徒、官田/屯戍、商贾/雇佣等关系并存、互养互蚀；“编户”并非唯一关系。
- **reversal_paths**: 苛征/连坐/兼并→小农逃亡/卖地/依附豪强/为奴；战乱/饥荒→流民/盗贼/豪强私附；汉初轻徭薄赋/黄老→编户恢复；汉武帝以后又加征/官营/告缗
- **recent_changes**: 前221 统一后编户/度量衡/文字/车轨与郡县推行；前216 “使黔首自实田”（据《史记》）；前213—212 焚书禁私学；前209 起义；汉初黄老/轻徭；前117 盐铁官营。

### settlement
- **region**: OZ-01
- **register**: grain_stock

#### rates
- **extraction**: 0.4
- **incentive**: 0.3
- **coercion**: 0.15
- **requires**: fact.qinhan.agri
- **note**: W3 规则试点占位系数（非历史规律/非制度 buff；仅同区同期模拟用，W3/W6 校准）。
- **sources**: 《史记·秦始皇本纪》《汉书·食货志》；睡虎地秦简/里耶秦简（户籍、傅籍、仓廪、徭役）

## relation.qinhan.tenancy
- **id**: relation.qinhan.tenancy
- **region_id**: OZ-01
- **sector**: agriculture
- **type**: 佃农/依附（豪强—佃客/部曲；并存关系）

### fields
- **possession_control**: 地主/豪强占田，佃客/依附者租入土地/依附庇护；法律身份与“编户齐民”有张力。
- **labor_coercion_consent**: 租佃/债务/庇护—服从关系，强制弱于奴婢/刑徒，但退出受土地/债务/身份限制。
- **surplus_extraction**: 租/息/劳役/礼物/庇护费；部分替代国家赋役。
- **exchange_credit_redistribution**: 借贷/种子/口粮/婚丧互助由地主/宗族提供，形成依附。
- **membership_exit**: 依附豪强/宗族/乡里；退出靠还债/迁徙/逃亡/入籍；身份可变动。
- **legitimation_opposition**: 宗族/父老/庇护伦理与“编户”国家话语竞争；豪强兼并受儒/法/黄老等不同评价。
- **terms**: 租/息；劳役/礼物；庇护/债务；隐户/客户/宾客（后世词；此处作分析性描述）

### predominance
- **status**: 并存/次要—在豪强/宗族强的地方成长，非全国主导
- **basis**: 汉初—东汉豪强/宗族/宾客/佃客兴起（《后汉书》等）；具体比例与时间有争议。
- **coexistence**: 与编户小农、奴婢/刑徒、官田/屯戍、雇佣并存；豪强常同时是地主/官僚/宗族领袖。
- **reversal_paths**: 兼并/债务→佃客/依附增加；国家清查/迁徙/抑制豪强→部分回编户；战乱→豪强私兵/坞堡/依附强化
- **recent_changes**: 秦—汉初国家编户为主；汉中期后豪强/宗族/宾客发展；东汉豪强/庄园/部曲更显著（W3 补）。
- **sources**: 《汉书》《后汉书》相关传记/食货志（W3 补具体篇目）；现代秦汉社会史研究（W6 核验）

## relation.qinhan.household-register
- **id**: relation.qinhan.household-register
- **region_id**: OZ-01
- **sector**: administration
- **type**: 户籍—乡里控制（编户齐民/傅籍/什伍）

### fields
- **possession_control**: 国家以户籍/田籍/簿书掌握人口/田土/赀产信息；乡里吏/里正负责登记/校验。
- **labor_coercion_consent**: 傅籍/徭役/兵役/连坐/告奸；对脱籍/隐匿的惩罚；居民以逃亡/隐瞒/假名等应对。
- **surplus_extraction**: 赋役摊派的基础；户籍失真/隐户/亡人使税基流失。
- **exchange_credit_redistribution**: 册籍与上计制度；乡里邻里互保/连坐。
- **membership_exit**: 编户/里—乡；脱籍/逃亡/隐户/依附/奴婢/刑徒为“出籍/被排除”路径。
- **legitimation_opposition**: “齐民/一统/法治”与“父老/宗族/豪强”的地方秩序；儒/法/黄老对户籍/刑名/无为有不同态度。
- **terms**: 户籍/傅籍；什伍/连坐/告奸；上计/考课；隐户/亡人/脱籍

### predominance
- **status**: 制度主干（名义）；执行程度区域/时间差异大
- **basis**: 睡虎地秦简《编年记》《语书》、里耶秦简户籍/簿书与《汉书》上计/百官表；学界对覆盖程度有争议。
- **coexistence**: 与宗族/乡里父老、豪强庇护、奴婢/刑徒、宾客/佃客并存；国家登记并不覆盖所有人。
- **reversal_paths**: 严刑/苛役→逃亡/隐户→税基萎缩→加征→再逃亡；汉初黄老/轻徭→编户恢复；武帝以后官营/告缗/加征→再逃/依附
- **recent_changes**: 前221 统一，推行户籍/郡县；前216 “自实田”；前209 起义后户籍/行政崩坏；汉初重建编户；汉武时上计/官营/告缗（前117 后）。
- **sources**: 睡虎地秦简/里耶秦简；《汉书·食货志》《百官公卿表》；现代秦汉制度史研究（W6 核验）
- **institutions**（3 项）

## institution.qinhan.county
- **id**: institution.qinhan.county
- **type**: 郡县官僚制
- **carrier**: 皇帝—官僚（郡守/县令长—丞尉—令史—啬夫—里正）
- **rules**: 郡守—县令长—丞/尉；上计/考课/文书行政；律令/刑赏与徭役征发（具体官名/层级因时地略异）
- **resources**（2 项）

### resources
- **resource**: 官田/俸禄/刑徒/徭役
- **note**: 财政与人力动员；郡县官府本身也是利益主体。

### resources
- **resource**: 文书/册籍/印信
- **note**: 信息与执行能力。
- **venue_refs**: venue.qinhan.court；venue.qinhan.county-office
- **creation_conditions**: fact.qinhan.registration
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》分天下为三十六郡、郡置守/尉/监；《汉书·百官公卿表》述郡县官制。
- **evidence_status**: attested
- **source_refs**: 《史记》；《汉书》

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 郡县官吏与地方豪强/父老合流，或上级考核压力下虚报/转嫁
- **who_benefits**: 郡县吏/豪强
- **who_bears**: 编户小农/无地者
- **evidence**: 简牍与史书见吏治/上计/隐户等（W3 补具体）
- **consequence**: 赋役转嫁、登记失真、执行不均。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 豪强/宗族通过任吏/宾客/婚姻进入官僚体系
- **who_benefits**: 豪强/宗族
- **who_bears**: 编户小农
- **evidence**: 汉豪强/宾客/故吏（W3 补）
- **consequence**: 地方秩序被豪强吸纳，国家控制被软化。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: 儒生/博士以“礼/德/天命”重释郡县与秦制
- **who_benefits**: 儒生/士人
- **who_bears**: 法吏/军功（相对）
- **evidence**: 汉初陆贾/贾谊/董仲舒等（W3 补）
- **consequence**: 郡县—官僚获得新的正当性话语，律令/文法仍行。
- **corruption**（1 项）

#### corruption
- **trigger**: 考核/上计压力与私利
- **who_benefits**: 吏/豪强
- **who_bears**: 编户小农/国家
- **evidence**: 《为吏之道》“良吏/恶吏”与简牍案例
- **consequence**: 文书虚报/赋役不均/治安恶化。
- **notes**: 郡县制不是现代科层制；文书/官僚与乡里/宗族/豪强并存，执行有差异。

## institution.qinhan.household
- **id**: institution.qinhan.household
- **type**: 户籍—编户（傅籍/什伍/上计）
- **carrier**: 乡里吏—里正—户
- **rules**: 户籍登记/傅籍/田籍/赀产；什伍/连坐/告奸；赋役/徭役派发与上计；脱籍/隐户的处罚（具体因时地）。
- **resources**（2 项）

### resources
- **resource**: 册籍/印信/乡里组织
- **note**: 信息与强制能力；依赖里正/乡里吏/父老。

### resources
- **resource**: 国家暴力/城池/爵赏
- **note**: 执法后盾。
- **venue_refs**: venue.qinhan.county-office
- **creation_conditions**: fact.qinhan.registration
- **evidence**（1 项）

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地秦简《语书》/《田律》/《仓律》等与里耶秦简户籍/簿书，见户籍、仓廪、徭役与吏治文书。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；里耶秦简

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 乡里吏/里正受豪强/宗族影响，隐户/漏籍/转嫁
- **who_benefits**: 豪强/乡里吏
- **who_bears**: 编户小农/国家税基
- **evidence**: 简牍/汉豪强（W3 补）
- **consequence**: 户籍失真、赋役不均、逃亡。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 国家吸纳地方父老/宗族领袖为里正/乡吏
- **who_benefits**: 地方精英
- **who_bears**: 小农/被排除者
- **evidence**: 秦汉乡里吏/父老（W3 补）
- **consequence**: 国家控制借地方秩序落地，也被其塑造。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: “编户齐民”被儒/法/黄老重释（德治/无为/法治）
- **who_benefits**: 各派士人
- **who_bears**: —
- **evidence**: 汉初黄老/儒术
- **consequence**: 户籍/赋役的正当性话语变化，制度本身延续。
- **corruption**（1 项）

#### corruption
- **trigger**: 上计/考课压力与私利
- **who_benefits**: 吏/豪强
- **who_bears**: 小农/国家
- **evidence**: 《为吏之道》/简牍
- **consequence**: 虚报/脱籍/赋役转嫁/赀罚泛滥。
- **notes**: 编户齐民并非覆盖所有人：刑徒/奴婢/亡人/隐户/贫者/无地者在册外；妇女与家内劳动多不入正式簿书。

## institution.qinhan.army
- **id**: institution.qinhan.army
- **type**: 军功爵—郡县兵役/戍役
- **carrier**: 军功集团—郡县—士卒/戍卒
- **rules**: 军功爵制（斩首/战功受爵田宅；秦制，汉初延续/变化）；郡县征兵/戍边/屯戍；长城/驰道/都城工程徭役（具体因时地）。
- **resources**（2 项）

### resources
- **resource**: 爵位/田宅/赏赐
- **note**: 军功激励；也构成军功集团利益。

### resources
- **resource**: 兵员/戍卒/军粮
- **note**: 来自编户/士卒；动员成本高。
- **venue_refs**: venue.qinhan.court
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》/《商君书·境内》等见军功爵、戍役、长城/驰道/骊山工程；《汉书·刑法志》等述汉兵役/徭役。
- **evidence_status**: attested
- **source_refs**: 《史记》；《商君书》；《汉书》

### lifecycle
- **capture**（1 项）

#### capture
- **trigger**: 军功集团/将领把爵赏/兵权转化为政治资本
- **who_benefits**: 军功贵族/将领
- **who_bears**: 编户/士卒
- **evidence**: 秦军功集团/汉初列侯；W3 补
- **consequence**: 军人/军功集团成为朝廷内的重要否决/竞争者。
- **co_optation**（1 项）

#### co_optation
- **trigger**: 朝廷以爵赏/联姻/官职吸纳军功领袖
- **who_benefits**: 军功领袖/皇权
- **who_bears**: 编户士卒
- **evidence**: 汉初列侯/军功集团
- **consequence**: 军功集团被吸纳但保留特权/张力。
- **reinterpretation**（1 项）

#### reinterpretation
- **trigger**: “耕战”被儒/文治话语重释，军功相对文治下降
- **who_benefits**: 儒生/文吏
- **who_bears**: 军功集团
- **evidence**: 汉初—武帝“守成/文治”转向
- **consequence**: 军功爵/武力的话语地位变化，兵役/戍役仍存。
- **corruption**（1 项）

#### corruption
- **trigger**: 军功/军需中虚报/克扣/役卒逃亡
- **who_benefits**: 将领/吏
- **who_bears**: 士卒/编户
- **evidence**: 史书/简牍零散；W3 补
- **consequence**: 军心/戍役负担/逃亡。
- **notes**: 军功爵/兵役/戍役的具体制度随秦—汉变化；本席不写固定数值/加成。
- **venues**（2 项）

## venue.qinhan.court
- **id**: venue.qinhan.court
- **name**: 朝廷—朝议（廷议）
- **who_enters**: 皇帝、丞相/御史大夫/廷尉等重臣、列侯、博士（汉初后）；具体随制而异。
- **procedure**: 诏令/廷议/丞相府—尚书等文书流转；重大军政/立法/任免由皇帝与重臣议决
- **veto_points**: 重臣/列侯的消极执行或改诏；宫廷/宗室/宦官/外戚（汉）干预；军功/地方守令的抵制
- **scope**: 立法/军政/任免/礼仪/对外和战；具体权限随秦—汉制度变化。

### records_leakage
- **records**: 诏令/律令/上计/功次/奏牍（部分出土或传世）
- **leakage**: 文书在郡县—乡里层层抄转、可能有增删/隐匿/迟滞；宫廷决策过程多不公开。
- **evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记》记廷议/朝议、丞相/御史大夫/廷尉等议帝号、郡县、焚书等；《汉书》见汉廷议/尚书/中朝。
- **evidence_status**: attested
- **source_refs**: 《史记》；《汉书》
- **notes**: 本场域开放给统治联盟/重臣，不开放给编户/被排除者（其行动以逃亡/起义等场外方式显现）。

## venue.qinhan.county-office
- **id**: venue.qinhan.county-office
- **name**: 郡县官府—乡里（文书/赋役/司法场域）
- **who_enters**: 郡守/县令长/丞/尉/令史/啬夫/里正/乡里父老（协助）；编户/诉讼者有限进入。
- **procedure**: 上计/簿书/律令执行；户籍/田籍校验、赋役派发、徭役征发、司法/治安/连坐；乡里父老/里正协助与调解
- **veto_points**: 地方豪强/父老不配合或隐瞒；胥吏上下其手/虚报；逃亡/隐户使簿书失真
- **scope**: 赋役/户籍/司法/治安/教化/工程征发；越到乡里越依赖地方社会。

### records_leakage
- **records**: 户籍/田籍/仓廪/刑狱/上计簿书（睡虎地/里耶简牍）
- **leakage**: 簿书可虚报/漏籍/转嫁；乡里口传/习俗不完全入文书。
- **evidence**（1 项）

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地秦简/里耶秦简见郡县/乡里文书、户籍、仓廪、徭役与司法；《汉书》见上计/乡里。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；里耶秦简；《汉书》
- **notes**: 场域不是中性执行机器：吏、父老、豪强、编户之间有合作/冲突。
- **traditions**（4 项）

## trad.qinhan.fa
- **id**: trad.qinhan.fa
- **local_name**: 法—术—势（刑名法术与官僚文法）
- **category**: 哲学

### provenance
- **period**: 战国—秦—汉初
- **era_band**: B2
- **year_start**: -400
- **year_end**: -100
- **region**: OZ-01

### texts
- **written**: 《韩非子》《商君书》（传世文本，成书/学派关系有争议）；秦律、睡虎地秦简《语书》《为吏之道》等（出土）；汉律/律令与文法吏传统（汉承秦制）
- **concepts**: 法；术；势；刑赏；耕战；文法
- **carriers**（1 项）

### 军功法吏/治狱吏/文法吏
- **name**: 军功法吏/治狱吏/文法吏
- **institutions**（1 项）

### institution.qinhan.county
- **name**: institution.qinhan.county

### status
- **state**: 秦官方主导；汉初仍为律令/文法吏的技术与制度基础（“霸王道杂之”）
- **evidence**: 秦以吏为师、汉承秦制；汉武后儒术上升但律令/文法仍行（《汉书·元帝纪》）。
- **reinterpretation_evidence**: 汉宣帝“汉家自有制度，本以霸王道杂之”（《汉书·元帝纪》）——儒术上升后法吏/律令仍被援引。；汉初贾谊/晁错等对秦法/秦亡的反思（W3 补具体）
- **sources**: 《韩非子》《商君书》；睡虎地秦简；《汉书·元帝纪》等
- **linked_currents**: current.qinhan.fa-li
- **misreadings**: 后世把“法家”本质化为“严刑峻法/专制”单一标签；秦/汉法吏也有文书/行政/考课与“良吏”话语。

### reachability
- **rarity**: common
- **basis**: 秦汉官僚制与律令/文法传统；有出土律令与史书证据。
- **path**: 战国刑名—秦律令—汉律/文法吏
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: 作为长期思想资源/制度话语；非现代“法治/法家主义”。

## trad.qinhan.ru
- **id**: trad.qinhan.ru
- **local_name**: 礼乐—仁—德治（儒学传统）
- **category**: 经典

### provenance
- **period**: 春秋—战国—秦汉
- **era_band**: B2
- **year_start**: -500
- **year_end**: 220
- **region**: OZ-01

### texts
- **written**: 《诗》《书》《礼》《易》《春秋》等经典（传承/成书复杂）；《论语》《孟子》《荀子》等（战国—秦汉传本）
- **concepts**: 礼；仁；德；孝；天命；教化
- **carriers**（2 项）

### 儒生/博士/私学
- **name**: 儒生/博士/私学

### 汉初士人/循吏（后来）
- **name**: 汉初士人/循吏（后来）
- **institutions**（1 项）

### 太学/郡国学校（汉武后；W3 补）
- **name**: 太学/郡国学校（汉武后；W3 补）

### status
- **state**: 秦焚书禁私学（前213—212）后受压；汉初黄老并行，汉武后渐成官学；民间/私学残存
- **evidence**: 《史记·秦始皇本纪》焚书/禁私学；汉初陆贾/贾谊；汉武立五经博士/太学（前124，W3 补）。
- **reinterpretation_evidence**: 汉初儒生以秦亡为鉴，强调“德治/礼乐/教化”与“民本”；董仲舒等吸收阴阳/法家/黄老因素（W3 补）。；“天命—德”被汉儒用来论证汉承秦/受命（W3 补）。
- **sources**: 《史记·秦始皇本纪》《儒林列传》；《汉书·董仲舒传》等；儒家经典
- **linked_currents**: current.qinhan.ru-li
- **misreadings**: 后世把“儒”本质化为“保守/专制帮凶”或“道德理想”单一形象；儒生内部有法/礼/天命/民本等复杂取向。

### reachability
- **rarity**: rare
- **basis**: 秦初受压/焚书，汉初渐起、汉武后官学；在 -221 起始处境为受压/地下/地方私学，非不存在。
- **path**: 儒生/经典口传/私学—汉初复兴—汉武官学
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: 长期思想资源；不把汉代儒术倒推为秦初官学。

## trad.qinhan.tianming
- **id**: trad.qinhan.tianming
- **local_name**: 天命—德（天命转移与德治正当性）
- **category**: 礼法

### provenance
- **period**: 西周—秦汉
- **era_band**: B2
- **year_start**: -1046
- **year_end**: 220
- **region**: OZ-01

### texts
- **written**: 《尚书》《诗经》等中的“天命/德”论述；秦汉诏令/奏议/史书（如《史记》论秦亡/汉兴）
- **concepts**: 天命；德；民心；受命；正统
- **carriers**（1 项）

### 周—秦—汉统治者/士人
- **name**: 周—秦—汉统治者/士人
- **institutions**（1 项）

### 朝廷礼制/史官/太学（汉）
- **name**: 朝廷礼制/史官/太学（汉）

### status
- **state**: 西周以来政治正当性资源；秦用“皇帝/一统/法治”并援引天命/神灵，汉初/汉武后“天命—德”与儒术更紧密结合
- **evidence**: 秦封禅/刻石（《史记》）；汉初“天命”论证汉兴；W3 补。
- **reinterpretation_evidence**: 秦刻石与汉初诏令/奏议对“天命/德”的援引与争夺（W3 补具体文本）。；“天命”可被用来解释秦亡/汉兴，也可被用作灾异/谏诤/改制的语言（W3 补）。
- **sources**: 《尚书》《诗经》；《史记》《汉书》相关诏令/奏议
- **linked_currents**: current.qinhan.ru-li
- **misreadings**: 不要把“天命”当单纯迷信/或现代“合法性支持度”；它是正当性/话语资源，与具体载体/制度相连。

### reachability
- **rarity**: common
- **basis**: 西周以来政治话语资源；秦汉诏令/刻石/史书均有援引。
- **path**: 周—秦—汉政治正当性话语
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: 长期思想资源；不把“天命”量化。

## trad.qinhan.huanglao
- **id**: trad.qinhan.huanglao
- **local_name**: 黄老—无为（清静/因循/省事）
- **category**: 哲学

### provenance
- **period**: 战国末—汉初
- **era_band**: B2
- **year_start**: -300
- **year_end**: 100
- **region**: OZ-01

### texts
- **written**: 《老子》《黄帝四经》（马王堆帛书；成书/学派有争议）；汉初《淮南子》等（W3 补）
- **concepts**: 道；无为；清静；因循；省事；刑名（道法结合）
- **carriers**（1 项）

### 汉初统治者/士人/隐逸
- **name**: 汉初统治者/士人/隐逸
- **institutions**（1 项）

### 汉初朝廷/诸侯王宫廷（W3 补）
- **name**: 汉初朝廷/诸侯王宫廷（W3 补）

### status
- **state**: 汉初（文景）一度为统治话语；秦时非官方主导（秦以法/吏为主）
- **evidence**: 《史记》记汉初黄老/文景之治；马王堆帛书《黄帝四经》；W3 补。
- **reinterpretation_evidence**: 汉初以“无为/省事/轻徭”反思秦亡与恢复民力；武帝后儒术上升，黄老转为批判/隐逸/技术性话语（W3 补）。；黄老与刑名/法家/儒学的融合/竞争（W3 补）。
- **sources**: 《老子》《黄帝四经》；《史记》《汉书》相关
- **misreadings**: 不要把黄老=“放任自由/无政府”；它包含因循/刑名/治术与统治技术。

### reachability
- **rarity**: rare
- **basis**: 战国末—汉初思想资源；在 -221 的秦初不是官方主导，汉初（文景）成为统治话语。
- **path**: 黄老/道家—汉初统治者—文景之治话语
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；100
- **notes**: 长期思想资源；当前席起始（前221）非主导，可作后续分叉。
- **currents**（3 项）

## current.qinhan.fa-li
- **id**: current.qinhan.fa-li
- **local_name**: 以法为教·以吏为师（刑名法术之治）
- **gloss**: 法吏/军功官僚以律令、刑赏、考课与文书行政治国；秦官方主导，汉承其律令/文法。

### context
- **region**: OZ-01
- **era**: 秦统一—汉初（B2）
- **year**: -221
- **band_id**: B2
- **seat**: seat.east-asia-core.qin-han
- **society**: 秦汉官僚帝国

### claims
- **authority**: 法令/皇帝诏令为最高规范；官吏以文书奉法、以刑赏驱民（韩非/商君式论说；秦“以吏为师”）。
- **obligation**: 编户齐民有纳租/赋、服徭役/兵役、告奸/连坐与服从郡县吏的义务。
- **wealth_labor**: 耕战为本、重农抑商；财富/劳力应服务于国家动员（商贾/游食受抑）。
- **family_gender**: 户/父权家长为编户单位；妇女/家内劳动在国家簿书中多被省略，但家庭再生产依赖之。
- **sacred_ritual**: 以国家祭祀/封禅/刻石与“天命/神灵”辅助正当化（秦亦用）；不必然排斥神/祭祀，只是以法/吏为治理主轴。
- **membership**: 编户/爵制之内为“民”；刑徒/奴婢/赘婿/亡人/六国故民有差别/被排除；加入靠编户/军功，退出靠逃亡/隐户/依附。

### derived_from
- **tradition_refs**: trad.qinhan.fa
- **concept_refs**: term.early.reform-fa
- **text_refs**: 《韩非子》《商君书》；秦律/睡虎地秦简
- **triggering_facts**: fact.qinhan.registration；fact.qinhan.labor
- **linked_traditions**: trad.qinhan.fa
- **carriers**（2 项）

### 军功法吏/治狱吏
- **name**: 军功法吏/治狱吏
- **note**: 掌律令、刑狱、考课与文书；以“文法”为专业资本。

### 郡县官僚/乡里吏
- **name**: 郡县官僚/乡里吏
- **note**: 执行与派役；选择性执行/转嫁的可能。
- **organizations**（1 项）

### 郡县官府
- **name**: 郡县官府
- **note**: 文书/上计/律令执行的组织基础。
- **institutions**（2 项）

### institution.qinhan.county
- **name**: institution.qinhan.county

### institution.qinhan.household
- **name**: institution.qinhan.household
- **channels**（2 项）

### 律令/爰书/上计/考课
- **name**: 律令/爰书/上计/考课

### 以吏为师/法令宣讲
- **name**: 以吏为师/法令宣讲
- **patrons**（1 项）

### 皇帝—朝廷
- **name**: 皇帝—朝廷
- **note**: 秦官方主导；汉初律令/文法仍行。
- **actions**（1 项）

### 治狱/督课/论刑/征发
- **name**: 治狱/督课/论刑/征发
- **texts_slogans**: 以法为教，以吏为师（《韩非子·五蠹》概括；秦制实践）；法令者，民之命也（法家式论说；不必作当时唯一口号）

### stance_to
- **relation**: 以编户—赋役/徭役为国家基础；对豪强/隐户/商贾多抑制/整顿
- **goal**: 支持郡县—编户—军功—边防的富国强兵目标
- **policy**: 支持郡县/编户/律令/徭役；对儒生/私学、商贾、豪强有压制/限制倾向
- **allies**（3 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats

### actor.qinhan.smallholders（部分）
- **name**: actor.qinhan.smallholders（部分）
- **opponents**（3 项）

### actor.qinhan.old-elites（六国故民/旧贵族）
- **name**: actor.qinhan.old-elites（六国故民/旧贵族）

### 儒生/博士
- **name**: 儒生/博士

### actor.qinhan.merchants（部分）
- **name**: actor.qinhan.merchants（部分）
- **repression**（1 项）

### 焚书禁私学（前213—212）
- **name**: 焚书禁私学（前213—212）
- **note**: 以国家法令压制私学/谤议；范围、执行与思想实际影响有争议。
- **co_optation**（1 项）

### 汉初“霸王道杂之”
- **name**: 汉初“霸王道杂之”
- **note**: 汉承秦制/律令文法被汉廷吸纳；儒术上升后法吏/律令仍为治理技术（《汉书·元帝纪》）。
- **factions**（1 项）

### 军功法吏/文法吏
- **name**: 军功法吏/文法吏
- **note**: 内部有军功/文法/地方吏等差异；非铁板一块。
- **recent_evidence**（1 项）

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地秦简《语书》《为吏之道》与秦律/爰书：官吏考课、律令执行与“良吏/恶吏”话语；里耶秦简见郡县文书行政。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；里耶秦简
- **appears_if**: fact.qinhan.registration；fact.qinhan.labor

### status
- **state**: 秦官方主导；汉初律令/文法吏仍为制度主干（儒术上升后“霸王道杂之”）
- **evidence**: 秦以吏为师；汉承秦制/律令；《汉书·元帝纪》。
- **sources**: 《韩非子》《商君书》；睡虎地秦简/里耶秦简；《史记》《汉书》

### reachability
- **rarity**: common
- **basis**: 秦官方与汉初律令/文法传统；有出土与传世证据。
- **path**: 秦—汉律令/文法吏
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: 不是现代“法治/法家主义”；不写固定家族/支持度；强度以载体/机构/证据/行动/压制/收编呈现。

## current.qinhan.gongfu
- **id**: current.qinhan.gongfu
- **local_name**: 耕战—军功（农战与军功爵制）
- **gloss**: 以耕战为本、军功受爵赏的秦制动员论说；军功集团/士卒/农战的支持与利益。

### context
- **region**: OZ-01
- **era**: 秦统一—汉初（B2）
- **year**: -221
- **band_id**: B2
- **seat**: seat.east-asia-core.qin-han
- **society**: 秦汉官僚帝国

### claims
- **authority**: 君权/军功/法令共同正当化：以战功/耕战定爵赏，以法令督责（商君—秦制式）。
- **obligation**: 编户有耕战/兵役/戍役义务；士卒以战功求爵/田宅；军功集团以军功保特权。
- **wealth_labor**: 农战为本、重农抑商；以爵田宅激励耕战（具体爵制/授田随时代变化）。
- **family_gender**: 编户—军功家庭以男性丁壮/战功为中心；妇女/老幼承担家内与农作后果。
- **sacred_ritual**: 以国家祭祀/封禅/祖灵等辅助；军功/耕战本身具有“国之大事”的正当性。
- **membership**: 编户/军功爵体系；奴仆/刑徒/亡人/六国故民在边缘；军功可改变身份。

### derived_from
- **tradition_refs**: trad.qinhan.fa；trad.qinhan.tianming
- **concept_refs**: term.early.reform-fa
- **text_refs**: 《商君书·境内》；秦爵制/简牍与《汉书》
- **triggering_facts**: fact.qinhan.labor；fact.qinhan.border
- **linked_traditions**: trad.qinhan.fa；trad.qinhan.tianming
- **carriers**（2 项）

### 军功爵/列侯/将领
- **name**: 军功爵/列侯/将领
- **note**: 以战功/军权与爵田宅为资本；汉初军功集团（列侯）为朝廷重要力量。

### 士卒/戍卒/编户农战
- **name**: 士卒/戍卒/编户农战
- **note**: 被动员者；也以战功/逃亡/怠工回应。
- **organizations**（1 项）

### 军队/军功集团
- **name**: 军队/军功集团
- **note**: 战争与边防的组织；也形成政治利益/否决。
- **institutions**（1 项）

### institution.qinhan.army
- **name**: institution.qinhan.army
- **channels**（2 项）

### 军功/爵赏/法令
- **name**: 军功/爵赏/法令

### 边地/战场/戍役
- **name**: 边地/战场/戍役
- **patrons**（1 项）

### 皇帝—朝廷/军功集团
- **name**: 皇帝—朝廷/军功集团
- **actions**（1 项）

### 耕战/从军/戍边/受爵
- **name**: 耕战/从军/戍边/受爵
- **texts_slogans**: 耕战为本（《商君书》式）；斩首/战功受爵（秦军功爵；具体制度有变化）

### stance_to
- **relation**: 以编户/军功家庭为基础；对商贾/游食/逃亡者抑制
- **goal**: 支持富国强兵—边防—一统的军政目标
- **policy**: 支持军功爵/兵役/屯戍/边防；汉初后与文治/儒术有张力
- **allies**（2 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.bureaucrats（部分）
- **name**: actor.qinhan.bureaucrats（部分）
- **opponents**（2 项）

### 儒生/文治派（相对）
- **name**: 儒生/文治派（相对）

### 部分编户/士卒（负担/逃亡）
- **name**: 部分编户/士卒（负担/逃亡）
- **co_optation**（1 项）

### 汉初列侯/军功集团的朝廷化
- **name**: 汉初列侯/军功集团的朝廷化
- **note**: 汉初军功集团与皇权/官僚/外戚结合；军功特权在文治/儒术上升后相对下降但仍有影响（W3 补）。
- **factions**（1 项）

### 军功将领/列侯 vs 郡县文吏
- **name**: 军功将领/列侯 vs 郡县文吏
- **note**: 军功与文法/文治之间的竞争；汉初军功集团内部亦分化。
- **recent_evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》《商君书·境内》与《汉书》见军功爵/列侯/兵役/戍役；秦统一后军功集团与工程/边防并存（W3 补具体）。
- **evidence_status**: attested
- **source_refs**: 《史记》；《商君书》；《汉书》
- **appears_if**: fact.qinhan.labor；fact.qinhan.border

### status
- **state**: 秦—汉初制度化；军功集团在汉初朝廷有力，后来相对文治/儒术下降但仍有特权
- **evidence**: 《史记》《汉书》军功列侯/兵役；W3 补。
- **sources**: 《商君书》；《史记》《汉书》

### reachability
- **rarity**: common
- **basis**: 秦—汉初军功爵/耕战与军功集团；有传世/简牍证据。
- **path**: 商鞅—秦军功爵—汉初列侯
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: “耕战—军功”是当时制度/论说，不是现代“军国主义/民族主义”；不写支持度。

## current.qinhan.ru-li
- **id**: current.qinhan.ru-li
- **local_name**: 礼乐—德治（儒生/博士的教化论说）
- **gloss**: 儒生/博士以礼乐、仁/德、教化与天命论说治理正当性；秦时受压，汉初渐起、汉武后官学化。

### context
- **region**: OZ-01
- **era**: 秦统一—汉初（B2；汉武后官学）
- **year**: -221
- **band_id**: B2
- **seat**: seat.east-asia-core.qin-han
- **society**: 秦汉官僚帝国

### claims
- **authority**: 以“礼/德/天命/民心”正当化统治；君主应修德、行礼乐、教化百姓（儒生式论说；内部有孟/荀/贾谊/董仲舒等不同）。
- **obligation**: 君主/士人有教化/礼制/仁政之责；编户有礼法/伦理义务；反对纯以刑赏/苛法为治。
- **wealth_labor**: “富民/薄赋/使民以时”与“重义轻利”等论说；对商贾/兼并/苛征有批评（同时可与法/黄老/阴阳结合）。
- **family_gender**: 父子/夫妇/长幼伦理与礼制；妇女/家内劳动被礼法安排，既有秩序也有排除（须写其代价）。
- **sacred_ritual**: 礼乐/祭祀/天命/灾异等；与法术/黄老/阴阳竞争/融合。
- **membership**: “士/君子/民”层次；士人通过经学/仕进进入政权；被排除者为刑徒/奴婢/亡人/未受教化者（儒生内部有“教化/民本”张力）。

### derived_from
- **tradition_refs**: trad.qinhan.ru；trad.qinhan.tianming
- **concept_refs**: term.early.minben；term.early.ancestor-rites
- **text_refs**: 《诗》《书》《礼》《论语》《孟子》《荀子》；汉初陆贾/贾谊/董仲舒等（W3 补）
- **triggering_facts**: fact.qinhan.classics；fact.qinhan.labor
- **linked_traditions**: trad.qinhan.ru；trad.qinhan.tianming
- **carriers**（2 项）

### 儒生/博士/私学
- **name**: 儒生/博士/私学
- **note**: 掌经典/礼仪/教化；秦焚书禁私学后受压/转入地下/流亡；汉初渐起。

### 汉初士人/循吏（后来）
- **name**: 汉初士人/循吏（后来）
- **note**: 以经学/教化进入官僚或地方治理（汉武后制度化）。
- **organizations**（1 项）

### 私学/师门（秦—汉初）
- **name**: 私学/师门（秦—汉初）
- **note**: 经典口传/抄本/师承网络；汉武后太学/郡国学校（W3 补）。
- **institutions**（2 项）

### 太学/郡国学校（汉武后；W3 补）
- **name**: 太学/郡国学校（汉武后；W3 补）

### 博士官（秦有博士，汉初沿）
- **name**: 博士官（秦有博士，汉初沿）
- **channels**（3 项）

### 经典/口传/私学
- **name**: 经典/口传/私学

### 奏议/诏令/礼制
- **name**: 奏议/诏令/礼制

### 太学/经学（汉武后）
- **name**: 太学/经学（汉武后）
- **patrons**（1 项）

### 汉初诸侯王/窦太后等（黄老/儒生并存）
- **name**: 汉初诸侯王/窦太后等（黄老/儒生并存）
- **note**: 汉初统治层并未独尊儒术；具体保护人随政局变化（W3 补）。
- **actions**（1 项）

### 讲学/传经/议礼/上书
- **name**: 讲学/传经/议礼/上书
- **texts_slogans**: “为政以德”“道之以德，齐之以礼”（《论语》式）；“夫民者，万世之本也”（贾谊式；W3 补）

### stance_to
- **relation**: 批评秦法苛急/兼并；主张轻徭/教化/礼制；对豪强/兼并/商贾有批评也有依赖
- **goal**: 以德治/礼乐/教化重建正当性与秩序（汉武后与大一统/儒术结合）
- **policy**: 支持礼制/教化/学校/轻徭/德治；反对纯法吏/苛征（但可吸收法/黄老/阴阳制度技术）
- **allies**（2 项）

### 部分汉初士人/诸侯王
- **name**: 部分汉初士人/诸侯王

### 部分地方父老/宗族（礼教/乡约）
- **name**: 部分地方父老/宗族（礼教/乡约）
- **opponents**（2 项）

### 军功法吏/文法吏（相对）
- **name**: 军功法吏/文法吏（相对）

### 黄老/法吏中的反对者（汉初）
- **name**: 黄老/法吏中的反对者（汉初）
- **repression**（1 项）

### 焚书禁私学（前213—212）
- **name**: 焚书禁私学（前213—212）
- **note**: 秦以法令压制私学/谤议；儒生/经典受打击，但口传/私学/博士并未彻底消失；范围/影响有争议。
- **co_optation**（1 项）

### 汉武帝“独尊儒术”/太学/五经博士（前124）
- **name**: 汉武帝“独尊儒术”/太学/五经博士（前124）
- **note**: 儒术被国家吸纳为官学/选官/礼制话语，同时儒生也吸收法/黄老/阴阳/制度技术（“儒表法里”有争议）；W3 补。
- **factions**（1 项）

### 孟/荀/公羊/古文经等（汉代）
- **name**: 孟/荀/公羊/古文经等（汉代）
- **note**: 儒生内部有不同派别/经典/政治立场；W3 补。
- **recent_evidence**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》焚书/禁私学（前213—212）与博士议政；《史记·儒林列传》《汉书·董仲舒传》见汉初儒生兴起/汉武官学（W3 补）。
- **evidence_status**: attested
- **source_refs**: 《史记》；《汉书》
- **appears_if**: fact.qinhan.classics；fact.qinhan.labor

### status
- **state**: 秦时受压/地下/私学残存；汉初渐起（与黄老/法吏并行）；汉武后官学/太学/五经博士
- **evidence**: 焚书/禁私学；汉初儒生/贾谊/董仲舒；前124 太学/五经博士（W3 补）。
- **sources**: 《史记》《汉书》；儒家经典；W3 补研究/版本

### reachability
- **rarity**: rare
- **basis**: 秦初受压（焚书/禁私学），但经典口传/私学/博士残存；汉初渐起、汉武后官学。
- **path**: 儒生/经典口传—汉初复兴—汉武官学
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -221；220
- **notes**: 不是现代“儒家/保守主义/意识形态”；不写支持度；秦初非主导，须按条件/载体/机构出现。
- **programs**（3 项）

## programs
- **program_id**: program.qinhan.junxian
- **emic_name**: 为郡县·编户齐民（行郡县、一法度、齐编户）
- **gloss**: 以郡县—官僚、编户—赋役、统一法制/度量衡/文字整合朝廷—郡县体制；军功法吏联盟之纲领。
- **source_current_refs**: current.qinhan.fa-li；current.qinhan.gongfu
- **tradition_refs**: trad.qinhan.fa
- **concept_refs**: term.early.reform-fa
- **diagnosis**: 六国故地未固、军功/旧贵族与地方父老并存；须以郡县/编户/律令/统一制度把人口—土地—军力组织起来。
- **claims**: 废分封、置郡县，郡守—县令长受朝廷任免与考课；编户齐民、什伍连坐，赋役/兵役以户籍为本；书同文、车同轨、统一度量衡/货币
- **goals**（3 项）

### goals
- **claim**: 行郡县—官僚，废/抑封建
- **priority**: high
- **note**: 秦统一后核心；汉初有郡国并行之张力

### goals
- **claim**: 编户齐民—赋役/兵役
- **priority**: high
- **note**: 编户/户籍/上计

### goals
- **claim**: 一法度/文字/度量衡
- **priority**: medium
- **note**: 降低交易/行政成本；也便于中央控制
- **means**（2 项）

### means
- **means**: 郡守—县令长—丞尉—令史—啬夫—里正
- **conditions**: fact.qinhan.registration
- **note**: 文书/上计/考课；依赖地方吏

### means
- **means**: 户籍/傅籍/什伍/连坐/徭役
- **conditions**: fact.qinhan.registration
- **note**: 强制/动员；执行有偏差

### timetable
- **order**: 郡县—官制；统一度量衡/文字/车轨；编户/户籍—赋役；上计/考课—稳定
- **horizons**: 统一初（前221 起）；汉初调整
- **supporters**（2 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **bearers**（2 项）

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats

### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **organizations**（1 项）

### 郡县官府/朝廷
- **name**: 郡县官府/朝廷
- **patrons**（1 项）

### 皇帝—朝廷
- **name**: 皇帝—朝廷
- **beneficiaries**（3 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats

### 部分编户（统一/治安/市场）
- **name**: 部分编户（统一/治安/市场）
- **burden_bearers**（3 项）

### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders

### actor.qinhan.old-elites
- **name**: actor.qinhan.old-elites

### 刑徒/亡人/被迁徙者
- **name**: 刑徒/亡人/被迁徙者
- **opponents**（2 项）

### actor.qinhan.old-elites
- **name**: actor.qinhan.old-elites

### 部分儒生/私学
- **name**: 部分儒生/私学
- **rivals**（1 项）

### 汉初郡国并行/黄老派（相对）
- **name**: 汉初郡国并行/黄老派（相对）

### relations_to_RGP
- **R**: relation.qinhan.junxian-smallholder
- **G**: goal.qinhan.order
- **P**: policy.qinhan.junxian；policy.qinhan.bianhu

### conditions
- **appears_if**: fact.qinhan.registration
- **note**: 需文献/文书行政与政治联盟；无登记/官僚条件则退化为军政/地方豪强支配
- **evidence_refs**（2 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》前221 分天下三十六郡/一法度衡石丈尺/车同轨/书同文字；前216 使黔首自实田。
- **evidence_status**: attested
- **source_refs**: 《史记》

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 睡虎地/里耶秦简见律令/户籍/上计/官吏考课。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦简；里耶秦简
- **status**: organized

### provenance
- **period**: 秦统一—汉初
- **era_band**: B2
- **year_start**: -221
- **region**: OZ-01
- **notes**: 非现代“科层制/民族国家”；汉初郡国并行、黄老等使之有调整/竞争。

## programs
- **program_id**: program.qinhan.nongzhan
- **emic_name**: 农战—重农抑商（耕战为本）
- **gloss**: 以农战/耕战为国家根本，重农抑商、军功爵赏；与编户—赋役/兵役相互支撑。
- **source_current_refs**: current.qinhan.gongfu；current.qinhan.fa-li
- **tradition_refs**: trad.qinhan.fa
- **concept_refs**: term.early.reform-fa
- **diagnosis**: 统一/战争需要粮食、兵员与劳力；商贾/游食/隐户/豪强可能削弱国家动员；须以农战/爵赏组织。
- **claims**: 重农抑商/禁游食，驱民归农；军功爵赏—耕战结合，爵田宅/免役等激励（秦制；汉初变化）；减轻/整顿赋役？—在农战动员与民力之间平衡（有张力）
- **goals**（3 项）

### goals
- **claim**: 重农/粮食—兵员供给
- **priority**: high

### goals
- **claim**: 军功爵赏—耕战激励
- **priority**: high

### goals
- **claim**: 抑商/禁游食/迁徙豪富
- **priority**: medium
- **means**（2 项）

### means
- **means**: 授田/爵田宅/军功赏
- **note**: 具体授田/爵制有变化；W3 补

### means
- **means**: 重农抑商/关禁/告缗（汉武后）
- **conditions**: fact.qinhan.money
- **note**: 前221 无告缗；汉武时告缗/盐铁官营为后续条件
- **timetable**: 先农战/军功—再抑商/迁徙豪富—汉武后官营/告缗（后出）
- **supporters**（3 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.smallholders（部分）
- **name**: actor.qinhan.smallholders（部分）

### 军功/士卒
- **name**: 军功/士卒
- **bearers**（2 项）

### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders

### actor.qinhan.merchants
- **name**: actor.qinhan.merchants
- **organizations**（1 项）

### 朝廷/郡县/军队
- **name**: 朝廷/郡县/军队
- **patrons**（1 项）

### 皇帝—朝廷/军功集团
- **name**: 皇帝—朝廷/军功集团
- **beneficiaries**（1 项）

### 军功集团/朝廷/部分自耕农
- **name**: 军功集团/朝廷/部分自耕农
- **burden_bearers**（1 项）

### 商贾/游食/被迁徙豪富/编户（徭役）
- **name**: 商贾/游食/被迁徙豪富/编户（徭役）
- **opponents**（2 项）

### actor.qinhan.merchants
- **name**: actor.qinhan.merchants

### 部分豪强/儒生（对苛征/与民争利批评）
- **name**: 部分豪强/儒生（对苛征/与民争利批评）
- **rivals**（1 项）

### 黄老—无为/轻徭派（相对）
- **name**: 黄老—无为/轻徭派（相对）

### relations_to_RGP
- **R**: relation.qinhan.junxian-smallholder
- **G**: goal.qinhan.order
- **P**: policy.qinhan.bianhu；policy.qinhan.yantie

### conditions
- **appears_if**: fact.qinhan.labor；fact.qinhan.agri
- **note**: 战争/边防/粮食压力；无军功/农战条件则可能转为纯财政/商税
- **evidence_refs**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·商君列传》《商君书》与秦制重农/军功；始皇本纪徙豪富/收兵/工程；汉武告缗/盐铁（后）。
- **evidence_status**: attested
- **source_refs**: 《史记》；《商君书》
- **status**: organized

### provenance
- **period**: 战国秦—汉
- **era_band**: B2
- **year_start**: -356
- **region**: OZ-01
- **notes**: “重农抑商”是当时政策话语/制度；不写成“经济规律/固定加成”。

## programs
- **program_id**: program.qinhan.ruxue
- **emic_name**: 礼乐—德治/儒术（教化与礼制）
- **gloss**: 以礼乐/德治/天命/教化重建统治正当性；儒生/士人经由经典/仕进进入政权（汉武后官学）。
- **source_current_refs**: current.qinhan.ru-li
- **tradition_refs**: trad.qinhan.ru；trad.qinhan.tianming
- **concept_refs**: term.early.minben
- **diagnosis**: 秦以法/吏/力役取天下而失天下（汉初儒生论）；须以礼乐/德治/教化/民本收拢人心与士人。
- **claims**: 以德/礼/天命正当化统治，反对纯任刑赏；兴学校/礼制/教化，选贤/举士/经学；轻徭薄赋/使民以时/民本（与法/黄老/阴阳结合）
- **goals**（3 项）

### goals
- **claim**: 礼乐/德治/教化
- **priority**: high

### goals
- **claim**: 兴学/选士/经学—官僚
- **priority**: medium

### goals
- **claim**: 轻徭/民本/宽政
- **priority**: medium
- **means**（2 项）

### means
- **means**: 经典/礼制/学校/博士/太学（后）
- **conditions**: fact.qinhan.classics
- **note**: 秦时受压；汉初私学/诸侯王；汉武后太学/五经博士

### means
- **means**: 经学—仕进/循吏
- **note**: 汉武后制度化；W3 补
- **timetable**: 汉初—黄老/儒并行→汉武立五经博士/太学（前124）→儒术官学/选官（W3 补）
- **supporters**（2 项）

### 儒生/博士/私学
- **name**: 儒生/博士/私学

### 汉初士人/诸侯王（部分）
- **name**: 汉初士人/诸侯王（部分）
- **bearers**（1 项）

### 儒生/士人
- **name**: 儒生/士人
- **organizations**（1 项）

### 私学/太学（后）
- **name**: 私学/太学（后）
- **patrons**（2 项）

### 汉初诸侯王/窦太后等（并存）
- **name**: 汉初诸侯王/窦太后等（并存）

### 汉武帝（后）
- **name**: 汉武帝（后）
- **beneficiaries**（1 项）

### 儒生/士人/汉廷
- **name**: 儒生/士人/汉廷
- **burden_bearers**（2 项）

### 编户（礼制/教化/选举成本；亦受轻徭论影响）
- **name**: 编户（礼制/教化/选举成本；亦受轻徭论影响）

### 被排除者/未受教化者
- **name**: 被排除者/未受教化者
- **opponents**（2 项）

### 军功法吏/文法吏（相对）
- **name**: 军功法吏/文法吏（相对）

### 黄老/法吏中的反对者
- **name**: 黄老/法吏中的反对者
- **rivals**（1 项）

### 黄老—无为（汉初）
- **name**: 黄老—无为（汉初）

### relations_to_RGP
- **R**: relation.qinhan.tenancy；relation.qinhan.household-register
- **G**: goal.qinhan.order
- **P**: policy.qinhan.bianhu

### conditions
- **appears_if**: fact.qinhan.classics
- **note**: 需经典/士人/保护人；秦初受压，不自动成为官学（汉武后条件变化）
- **evidence_refs**（1 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》焚书/禁私学、博士议政；《儒林列传》与《汉书·董仲舒传》见汉初儒生/汉武官学（W3 补）。
- **evidence_status**: attested
- **source_refs**: 《史记》；《汉书》
- **status**: emergent

### provenance
- **period**: 周末—秦汉
- **era_band**: B2
- **year_start**: -500
- **region**: OZ-01
- **notes**: 在 -221 秦初为受压/地下/私学，汉初渐起、汉武后官学；不把汉代儒术倒推为秦初官学。
- **goalClusters**（1 项）

## goal.qinhan.order
- **id**: goal.qinhan.order
- **seat_ref**: seat.east-asia-core.qin-han
- **statement**: 一统—安民—富国强兵：以郡县编户为骨，息兵养民、御边安疆，同时维持军功/法吏联盟与六国故地的服从。

### genealogy
- **program_refs**: program.qinhan.junxian；program.qinhan.nongzhan
- **current_refs**: current.qinhan.fa-li；current.qinhan.gongfu
- **tradition_refs**: trad.qinhan.fa；trad.qinhan.tianming
- **coalition_interests**: 军功法吏/官僚的职位、俸禄与爵赏；编户小农对田土/治安/轻徭（名义）的期待；六国故地父老/豪强的自治/保田产
- **dependencies**: 对编户—赋役/徭役的依赖；对郡县吏/乡里吏执行的依赖；对边防军费/粮食的依赖
- **external_pressures**: 匈奴/百越/边防；六国故地与旧贵族的反抗；汉初诸侯王/匈奴和战
- **path_dependencies**: 商鞅—秦制—统一；汉承秦制；郡县/编户/律令与军功集团的路径
- **supporters**（3 项）

### actor.qinhan.court
- **name**: actor.qinhan.court

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats

### actor.qinhan.smallholders（部分）
- **name**: actor.qinhan.smallholders（部分）
- **payers**（3 项）

### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders

### actor.qinhan.old-elites
- **name**: actor.qinhan.old-elites

### 刑徒/亡人/被迁徙者
- **name**: 刑徒/亡人/被迁徙者
- **opponents**（3 项）

### actor.qinhan.old-elites（六国故民/旧贵族）
- **name**: actor.qinhan.old-elites（六国故民/旧贵族）

### actor.qinhan.xiongnu
- **name**: actor.qinhan.xiongnu

### 部分儒生（反对纯法/苛征）
- **name**: 部分儒生（反对纯法/苛征）
- **promise**: 一统之后息兵养民、轻徭薄赋、吏治清明；实际却有长城/驰道/骊山等工程、戍役与连坐——承诺与代价的张力。
- **criteria**（5 项）

### criteria
- **who**: 皇帝/朝廷
- **standard**: 一统/治安/上计/边防/工程

### criteria
- **who**: 郡县官僚
- **standard**: 考课/上计/赋役完成

### criteria
- **who**: 编户小农
- **standard**: 田土/赋役/治安/免于连坐/饥荒

### criteria
- **who**: 六国故民
- **standard**: 故国秩序/免于迁徙/连坐

### criteria
- **criterion**: 编户—户籍登记得以维持（上计/乡里）
- **test**: fact.qinhan.registration
- **note**: W3 规则试点结构化 criterion：条件名可解析即 met；其余为叙事判准（W3/W6 校准）。
- **horizon**: 统一初至汉初（前221—前180 前后）；汉武后另有变化（W3 补）
- **tensions**: 安民/轻徭 vs 长城/驰道/骊山工程与戍役；法吏/军功 vs 儒生/六国故民；郡县集权 vs 地方豪强/父老/自治；农战/重农 vs 商贾/财政需求
- **test_state**: untested
- **reinterpretation_options**: “安民”可释为轻徭薄赋，也可释为严法止乱/整齐编户；“一统”可释为郡县集权，也可在汉初与郡国并行/黄老结合；“富强”可重释为官营/商税或轻徭/农战

### deviation_cost
- **note**: 改弦（如弃郡县/轻徭/和亲/儒术）需联盟/思潮/军功集团的代价；可能被指背离“一统/军功”；W3 细化。
- **evidence**（4 项）

### ev.qinhan.shi-ji
- **id**: ev.qinhan.shi-ji
- **statement**: 《史记·秦始皇本纪》记前221年秦并天下、议帝号、分天下为三十六郡、统一度量衡/文字/车轨等；具体制度落地因地而异。
- **evidence_status**: attested
- **source_refs**: 《史记·秦始皇本纪》
- **date**: 约前91年成书（记前3世纪末事）
- **place**: 汉·司马迁
- **kind**: primary_compilation
- **uncertain**: 文本经后世传抄；细节与年代有争议。

### ev.qinhan.shuihudi
- **id**: ev.qinhan.shuihudi
- **statement**: 云梦睡虎地秦简（约前3世纪末—前2世纪初）含秦律、语书、为吏之道、编年记等，反映户籍、傅籍、徭役、仓廪与司法文书行政。
- **evidence_status**: attested
- **source_refs**: 睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》
- **date**: 前3—前2世纪
- **place**: 秦·南郡安陆
- **kind**: archaeology_primary
- **uncertain**: 出土简牍地方性强；不代表秦全境执行完全一致。

### ev.qinhan.han-shu
- **id**: ev.qinhan.han-shu
- **statement**: 《汉书·食货志》《地理志》《百官公卿表》等记汉承秦制、编户/田租/口赋/徭役、郡县官制与盐铁官营（前117）等；汉元始二年（2年）约1223万户、5959万口。
- **evidence_status**: attested
- **source_refs**: 《汉书》
- **date**: 1—2世纪成书
- **place**: 汉
- **kind**: primary_compilation
- **uncertain**: 户口数为国家统计/后世研究校正，非现代人口普查。

### ev.qinhan.research
- **id**: ev.qinhan.research
- **statement**: 现代研究对秦制统一程度、编户齐民实施、徭役负担与秦亡原因、汉初黄老/儒术兴起等有长期争论；本包采用“制度为主、区域差异与执行偏差并存”的写法。
- **evidence_status**: debated
- **source_refs**: W2 参考书目（本文末）；W3 补足逐条页码/版次；W6 外部核验
- **date**: 20—21世纪
- **place**: 多国学界
- **kind**: research
- **uncertain**: 具体争议见 disputes / key_debates；不把一家解释当定论。
- **notes**: W0 单 claim 顶层形式（当前 schema 稳定；data-dev 的 claims[] 扩展亦可）。
- **policyTemplates**（3 项）

## policy.qinhan.junxian
- **id**: policy.qinhan.junxian
- **domain**: membership
- **name**: 郡县—官僚制（行郡县、置守令、上计考课）
- **proposed_by**: actor.qinhan.court
- **forum_requirements**: venue.qinhan.court
- **vetoes**: 军功/列侯的抵制/改诏；地方父老/豪强的规避；儒生/旧贵族对“废封建”的反对
- **executors**: actor.qinhan.court；actor.qinhan.bureaucrats
- **clauses**: 分天下为郡县，郡守/县令长由朝廷任免、上计考课（《史记·秦始皇本纪》《汉书·百官公卿表》式概括）；郡县官吏执行律令/赋役/司法；中央以文书/上计监督

### payments
- **who_pays**: actor.qinhan.smallholders
- **who_benefits**: actor.qinhan.court；actor.qinhan.bureaucrats
- **unaccounted**: 刑徒/亡人；妇女与家内劳动；无地亲族
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 官制/上计/文书行政落地需时间；边地/新征服区更久
- **distortion_directions**: 郡县官吏与豪强/父老合流，赋役转嫁；上计/文书虚报、考课失真；新征服区以军政/羁縻代替编户
- **conditions**: fact.qinhan.registration
- **if_no_action**: 维持/退回家族/封君/军政混合（如汉初郡国并行）；中央汲取/控制弱化，地方豪强/旧贵族坐大。
- **reversibility**: 可逆性中等：可废/改郡县或并行封建/郡国；但文书/官僚/编户网络已成形，完全回到封国成本高。
- **variants**: 秦式郡县—文法吏；汉初郡国并行/黄老轻徭；边地军政/羁縻（不同）
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 秦统一—汉初
- **outcome**: 郡县/编户/上计推行，但地方执行差异大；汉初郡国并行/黄老调整；汉武后中央再强化
- **outcome_class**: mixed（条件性）
- **sources**: 《史记》《汉书》
- **note**: 不是固定加成：同一政策在边地/关东/汉初条件不同。
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.qinhan.junxian

### applies_if
- **regions**: OZ-01
- **era_bands**: B2
- **years**: -221；220
- **note**: 秦汉（B2）；W3 可扩展至其他地区/后代。
- **sources**: 《史记》（中华书局点校本）；《汉书》（中华书局点校本）（成书/年代待考；W11 书目补全）；睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》，文物出版社，1990；《云梦睡虎地秦简》《里耶秦简》相关整理与研究（W2 引书目，W6 核验版次/页码）（成书/年代待考；W11 书目补全）；W2 参考研究：秦统一/郡县/编户/徭役/汉初黄老与儒术等（W3 补足具体版次；W6 核验）（成书/年代待考；W11 书目补全）
- **notes**: W2 模板；execution 放 in-force clause（policies），模板本身不带 execution/status/inForce。

## policy.qinhan.bianhu
- **id**: policy.qinhan.bianhu
- **domain**: membership
- **name**: 编户齐民—户籍/傅籍/什伍连坐
- **proposed_by**: actor.qinhan.court
- **forum_requirements**: venue.qinhan.court；venue.qinhan.county-office
- **vetoes**: 地方豪强/父老隐户/漏籍；乡里吏/里正不配合；逃亡/脱籍
- **executors**: actor.qinhan.bureaucrats
- **clauses**: 以户籍/傅籍登记人口/田土/赀产，什伍连坐/告奸（秦律—汉制概括）；赋役/兵役/徭役以户籍为本，上计考课

### payments
- **who_pays**: actor.qinhan.smallholders
- **who_benefits**: actor.qinhan.court；actor.qinhan.bureaucrats
- **unaccounted**: 亡人/隐户；奴婢/刑徒；妇女家内劳动
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 户籍/傅籍/上计需年度与地方执行
- **distortion_directions**: 隐户/漏籍/转嫁；豪强/乡里吏合流，编户负担不均；连坐/赀罚使小农破产/逃亡
- **conditions**: fact.qinhan.registration
- **if_no_action**: 户籍失真、税基/兵源流失；豪强/宗族庇护扩张；国家对地方控制弱化。
- **reversibility**: 可逆性中等：可调整登记/赋役/连坐强度，但编户本身成为帝国基础；废除/退回需替代（封国/豪强庇护/黄老轻徭）。
- **variants**: 秦式严刑/傅籍；汉初轻徭/黄老；汉武后上计/告缗/官营
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 秦—汉初—汉武
- **outcome**: 前221 推行编户/户籍；汉初轻徭恢复；汉武加征/告缗致逃亡/依附（条件性）
- **outcome_class**: mixed（条件性）
- **sources**: 睡虎地秦简；《汉书·食货志》
- **note**: 执行/承受因时地而异。
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.qinhan.bianhu

### applies_if
- **regions**: OZ-01
- **era_bands**: B2
- **years**: -221；220
- **note**: 秦汉（B2）
- **sources**: 《史记》（中华书局点校本）；《汉书》（中华书局点校本）（成书/年代待考；W11 书目补全）；睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》，文物出版社，1990；《云梦睡虎地秦简》《里耶秦简》相关整理与研究（W2 引书目，W6 核验版次/页码）（成书/年代待考；W11 书目补全）；W2 参考研究：秦统一/郡县/编户/徭役/汉初黄老与儒术等（W3 补足具体版次；W6 核验）（成书/年代待考；W11 书目补全）
- **notes**: W2 模板；execution 放 in-force clause。

## policy.qinhan.yantie
- **id**: policy.qinhan.yantie
- **domain**: trade
- **name**: 盐铁官营/均输平准（汉武；条件性模板）
- **proposed_by**: actor.qinhan.court
- **forum_requirements**: venue.qinhan.court
- **vetoes**: 商贾/地方豪强/部分官僚反对；儒生/贤良文学批评“与民争利”；执行成本/私煮/走私
- **executors**: actor.qinhan.court；actor.qinhan.bureaucrats
- **clauses**: 盐铁官营/均输平准（前117 后；汉武）—国家垄断/调控盐铁与部分商品；以官营收入支撑军费/财政；设盐铁官/均输官

### payments
- **who_pays**: actor.qinhan.smallholders；actor.qinhan.merchants
- **who_benefits**: actor.qinhan.court；部分官僚/军费
- **unaccounted**: 盐铁生产者/运输者/被征发者；走私/私煮者
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 盐铁官/均输官设置与执行
- **distortion_directions**: 官营质劣/价高、私煮/走私；官吏腐败/强征；商贾/地方豪强抵制或合流
- **conditions**: fact.qinhan.money
- **if_no_action**: 财政依赖田租/口赋/徭役；军费/边费压力大；商贾/地方豪强坐大；或转向其他财政（卖爵/告缗/均输等）。
- **reversibility**: 可逆性中等：可废/调整官营；但既得利益/财政依赖使其难撤（汉武后盐铁会议争论；W3 补）。
- **variants**: 盐铁官营；均输平准；部分官营/民营
- **cross_context_examples**（1 项）

### cross_context_examples
- **context**: 汉武（前117 后）
- **outcome**: 盐铁官营/均输平准增加财政但官营质劣/民负/儒生批评；非前221 已在行
- **outcome_class**: conditional（汉武条件）
- **sources**: 《汉书·食货志》《盐铁论》
- **note**: 前221 秦初不适用；需汉武财政/军费/商贾条件。
- **effect_hooks**（1 项）

### effect_hooks
- **hook**: add_policy_clause

#### params
- **clause_ref**: clause.qinhan.yantie

### applies_if
- **regions**: OZ-01
- **era_bands**: B2
- **years**: -117；220
- **facts**: fact.qinhan.money
- **note**: 汉武前117 后条件；本席前221 起始为未来模板，不在 in_force。
- **sources**: 《史记》（中华书局点校本）；《汉书》（中华书局点校本）（成书/年代待考；W11 书目补全）；睡虎地秦墓竹简整理小组《睡虎地秦墓竹简》，文物出版社，1990；《云梦睡虎地秦简》《里耶秦简》相关整理与研究（W2 引书目，W6 核验版次/页码）（成书/年代待考；W11 书目补全）；W2 参考研究：秦统一/郡县/编户/徭役/汉初黄老与儒术等（W3 补足具体版次；W6 核验）（成书/年代待考；W11 书目补全）
- **notes**: W2 可选模板（前221 不在行）；用于示范条件性/时点与“与民争利”争议，不写固定加成。
- **policies**（2 项）

## clause.qinhan.junxian
- **id**: clause.qinhan.junxian
- **clauseId**: clause.qinhan.junxian
- **policyRef**: policy.qinhan.junxian
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -221
- **proposedBy**: actor.qinhan.court
- **forum**: venue.qinhan.court
- **executors**: actor.qinhan.bureaucrats

### payments
- **who_pays**: actor.qinhan.smallholders
- **who_benefits**: actor.qinhan.court；actor.qinhan.bureaucrats
- **unaccounted**: 刑徒/亡人；妇女家内劳动
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 制度落地与上计需时间
- **distortion_directions**: 郡县官吏与豪强/父老合流，赋役转嫁；上计/文书虚报
- **program_refs**: program.qinhan.junxian
- **evidence_refs**: ev.qinhan.shi-ji；ev.qinhan.shuihudi

### execution
- **executor**: actor.qinhan.bureaucrats
- **requires**: fact.qinhan.registration
- **delayYears**: 0
- **durationYears**: 40
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: county_control
- **op**: add
- **value**: 1
- **unit**: 郡

#### distortion
- **if**: fact.qinhan.labor
- **direction**: 执行走样：徭役/赋役转嫁、郡县吏与地方豪强/父老合流、文书虚报
- **flowFactor**: 0.5

##### consequence
- **who_orders**（1 项）

###### actor.qinhan.court
- **name**: actor.qinhan.court
- **note**: 制度设计与诏令
- **who_executes**（1 项）

###### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **note**: 郡县/乡里执行
- **who_bears**（1 项）

###### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **note**: 编户赋役与连坐承担者
- **harms**: 赋役转嫁；赀罚/连坐；逃亡/失地/家户离散（具体视执行）

###### magnitude
- **basis**: W2 后果模板：量级由规则/领域量与执行情况决定，不编造精确数字。
- **distribution**: 编户小农、亡人/刑徒、部分六国故民；具体因地区/执行而异。
- **text_concise**: 执行不力/走样时，赋役被转嫁、登记失真，编户逃亡与连坐增多。
- **text_explicit**: 当郡县/乡里执行偏离条款，豪强与胥吏合流、赋役转嫁到可征之户；无力承担者逃亡、卖地为奴或依附豪强，留下失地、赀罚与家庭离散（机制效果同简档，只为叙述详略）。

###### accounting
- **counted**: 编户
- **uncounted**: 亡人/隐户；妇女与家内劳动；刑徒；无地亲族

#### consequence
- **who_orders**（1 项）

##### actor.qinhan.court
- **name**: actor.qinhan.court
- **note**: 制度设计与诏令
- **who_executes**（1 项）

##### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **note**: 郡县/乡里执行
- **who_bears**（1 项）

##### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **note**: 编户赋役与连坐承担者
- **harms**: 赋役转嫁；赀罚/连坐；逃亡/失地/家户离散（具体视执行）

##### magnitude
- **basis**: W2 后果模板：量级由规则/领域量与执行情况决定，不编造精确数字。
- **distribution**: 编户小农、亡人/刑徒、部分六国故民；具体因地区/执行而异。
- **text_concise**: 执行不力/走样时，赋役被转嫁、登记失真，编户逃亡与连坐增多。
- **text_explicit**: 当郡县/乡里执行偏离条款，豪强与胥吏合流、赋役转嫁到可征之户；无力承担者逃亡、卖地为奴或依附豪强，留下失地、赀罚与家庭离散（机制效果同简档，只为叙述详略）。

##### accounting
- **counted**: 编户
- **uncounted**: 亡人/隐户；妇女与家内劳动；刑徒；无地亲族

#### consequenceOnExpire
- **who_orders**（1 项）

##### actor.qinhan.court
- **name**: actor.qinhan.court
- **who_executes**（1 项）

##### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **who_bears**（1 项）

##### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **harms**: 制度到期/调整带来的不确定

##### magnitude
- **basis**: W2 模板
- **distribution**: 编户/地方吏；具体因时地
- **text_concise**: 郡县条款到期/调整，地方执行出现空档。
- **text_explicit**: 条款到期/废除后，郡县官制与上计考课若未续，地方豪强/父老与吏治可能出现真空/反复（机制同简档，叙述更详）。

##### accounting
- **counted**: 编户
- **uncounted**: 亡人
- **note**: W2 规则试点：county_control 初始 36 郡→每年 +1 郡（示意，W3 校准）；非史实精确统计。
- **notes**: in-force 条款（W2 policy_clause 宽类型；execution 由 engine execution.js 读取）。

## clause.qinhan.bianhu
- **id**: clause.qinhan.bianhu
- **clauseId**: clause.qinhan.bianhu
- **policyRef**: policy.qinhan.bianhu
- **status**: in_force
- **inForce**: 是
- **enactedYear**: -221
- **proposedBy**: actor.qinhan.court
- **forum**: venue.qinhan.court
- **executors**: actor.qinhan.bureaucrats

### payments
- **who_pays**: actor.qinhan.smallholders
- **who_benefits**: actor.qinhan.court；actor.qinhan.bureaucrats
- **unaccounted**: 亡人/隐户；妇女家内劳动
- **delays**（1 项）

### delays
- **years**: 1
- **note**: 户籍/傅籍/上计年度执行
- **distortion_directions**: 隐户/漏籍/转嫁；连坐/赀罚致逃亡/破产
- **program_refs**: program.qinhan.junxian
- **evidence_refs**: ev.qinhan.shuihudi；ev.qinhan.han-shu

### execution
- **executor**: actor.qinhan.bureaucrats
- **requires**: fact.qinhan.registration
- **delayYears**: 0
- **durationYears**: 40
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: registered_households
- **op**: add
- **value**: 1
- **unit**: 万户

#### distortion
- **if**: fact.qinhan.labor
- **direction**: 走样：隐户/漏籍、豪强庇护、连坐/赀罚使小农逃亡
- **flowFactor**: 0.5

##### consequence
- **who_orders**（1 项）

###### actor.qinhan.court
- **name**: actor.qinhan.court
- **note**: 制度设计与诏令
- **who_executes**（1 项）

###### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **note**: 郡县/乡里执行
- **who_bears**（1 项）

###### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **note**: 编户赋役与连坐承担者
- **harms**: 赋役转嫁；赀罚/连坐；逃亡/失地/家户离散（具体视执行）

###### magnitude
- **basis**: W2 后果模板：量级由规则/领域量与执行情况决定，不编造精确数字。
- **distribution**: 编户小农、亡人/刑徒、部分六国故民；具体因地区/执行而异。
- **text_concise**: 执行不力/走样时，赋役被转嫁、登记失真，编户逃亡与连坐增多。
- **text_explicit**: 当郡县/乡里执行偏离条款，豪强与胥吏合流、赋役转嫁到可征之户；无力承担者逃亡、卖地为奴或依附豪强，留下失地、赀罚与家庭离散（机制效果同简档，只为叙述详略）。

###### accounting
- **counted**: 编户
- **uncounted**: 亡人/隐户；妇女与家内劳动；刑徒；无地亲族

#### consequence
- **who_orders**（1 项）

##### actor.qinhan.court
- **name**: actor.qinhan.court
- **note**: 制度设计与诏令
- **who_executes**（1 项）

##### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **note**: 郡县/乡里执行
- **who_bears**（1 项）

##### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **note**: 编户赋役与连坐承担者
- **harms**: 赋役转嫁；赀罚/连坐；逃亡/失地/家户离散（具体视执行）

##### magnitude
- **basis**: W2 后果模板：量级由规则/领域量与执行情况决定，不编造精确数字。
- **distribution**: 编户小农、亡人/刑徒、部分六国故民；具体因地区/执行而异。
- **text_concise**: 执行不力/走样时，赋役被转嫁、登记失真，编户逃亡与连坐增多。
- **text_explicit**: 当郡县/乡里执行偏离条款，豪强与胥吏合流、赋役转嫁到可征之户；无力承担者逃亡、卖地为奴或依附豪强，留下失地、赀罚与家庭离散（机制效果同简档，只为叙述详略）。

##### accounting
- **counted**: 编户
- **uncounted**: 亡人/隐户；妇女与家内劳动；刑徒；无地亲族
- **note**: W2 规则试点：registered_households 初始为估算（见 registers）；每年 +1 万户为示意流量，W3 校准。
- **notes**: in-force 条款；execution 由 engine 读取。
- **obligations**（1 项）

## obligation.qinhan.grain-levy
- **id**: obligation.qinhan.grain-levy
- **instance**: relation.qinhan.junxian-smallholder
- **type**: 田租/刍稿与徭役（履行/拖欠）
- **terms**: 编户小农按田/户承担田租、刍稿与口赋（汉）、徭役/戍役；具体税率/役期/地区差异大（W3 补）。W2 以结构化条款表达履行/拖欠，不写固定税率。
- **status**: active
- **addedYear**: -221

### execution
- **executor**: actor.qinhan.bureaucrats
- **delayYears**: 0
- **durationYears**: 5
- **flows**（1 项）

#### flows
- **region**: OZ-01
- **register**: grain_stock
- **op**: sub
- **value**: 10
- **unit**: 万石

#### consequence
- **who_orders**（1 项）

##### actor.qinhan.court
- **name**: actor.qinhan.court
- **who_executes**（1 项）

##### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **who_bears**（1 项）

##### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **harms**: 逋赋/赀罚/连坐；卖地/逃亡/依附

##### magnitude
- **basis**: W2 模板；量级由规则/领域量决定
- **distribution**: 编户小农/亡人/刑徒
- **text_concise**: 田租/徭役未履行或拖欠时，官府追征/赀罚/连坐，小农卖地逃亡。
- **text_explicit**: 当小农因灾/役/债无法完纳田租或服足徭役，官府以追征、赀罚、连坐/追捕应对；部分家庭卖地、举债、逃亡或依附豪强，账簿上留下“逋赋/亡人”，而家内照护/失地/离散的代价多不入账（机制同简档，叙述更详）。

##### accounting
- **counted**: 编户/田亩
- **uncounted**: 亡人/隐户；妇女家内劳动；无地亲族

#### delinquency
- **defaultAfterYears**: 2

##### consequence
- **who_orders**（1 项）

###### actor.qinhan.court
- **name**: actor.qinhan.court
- **who_executes**（1 项）

###### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **who_bears**（1 项）

###### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **harms**: 积欠→赀罚/连坐/逃亡

###### magnitude
- **basis**: W2 模板
- **distribution**: 编户小农
- **text_concise**: 连续拖欠后，积欠转为赀罚/连坐/追捕，逃亡/依附增加。
- **text_explicit**: 连续拖欠超过阈值时，官府可能加征、赀罚、连坐或追捕；部分编户逃亡/卖地/依附豪强，税基进一步流失，形成“加征—逃亡—再逃”的循环（机制同简档，叙述更详）。

###### accounting
- **counted**: 编户
- **uncounted**: 亡人；妇女家内劳动
- **note**: W2 规则试点：grain_stock 初始 1000 万石（估算/示意）；每年减 10 万石为示意流量，W3 校准；非史实税率。
- **notes**: obligation（W2 宽类型）；履行/拖欠/后果由 engine 年度执行。
- **outcomes**（1 项）

## outcome.qinhan.fugitive
- **id**: outcome.qinhan.fugitive
- **who_orders**（1 项）

### actor.qinhan.court
- **name**: actor.qinhan.court
- **note**: 诏令/制度设计
- **who_executes**（1 项）

### actor.qinhan.bureaucrats
- **name**: actor.qinhan.bureaucrats
- **note**: 郡县/乡里追征/连坐
- **who_bears**（3 项）

### actor.qinhan.smallholders
- **name**: actor.qinhan.smallholders
- **note**: 编户小农（主要在册可征者）

### 亡人/隐户/刑徒/奴婢/赘婿
- **name**: 亡人/隐户/刑徒/奴婢/赘婿
- **note**: 被排除/在册外者

### 妇女/家内劳动者
- **name**: 妇女/家内劳动者
- **note**: 家内劳动与照护代价多不入账
- **harms**: 卖地/负债；逃亡/隐户/失籍；赀罚/连坐/追捕；家庭离散/失地；依附豪强/卖身为奴（具体视条件）

### magnitude
- **basis**: 史载秦末“亡人”/戍卒逃亡/起义常见（《史记》）；具体户数/比例无确数，W2 不编造。
- **unit**: （无固定单位；事件量级由规则/领域量决定）
- **distribution**: 以关东/边地负担重、执行严厉的地区更显著；小农/亡人/刑徒为主；豪强/吏可能转嫁。
- **text_concise**: 赋役/连坐过重时，编户小农卖地、逃亡或依附豪强，郡县簿书上的“亡人/逋赋”增多。
- **text_explicit**: 当田租、口赋、徭役/戍役与连坐/赀罚叠加，部分编户家庭为完纳而卖地、举债，最终逃亡、脱籍或依附豪强；被追捕/连坐者及其家口承担失地、离散与劳役。官府簿书能看到“亡人/逋赋/缺员”，但妇女的家内劳动、照护与无地亲族的代价通常不在账上（机制效果同简档，只为叙述详略）。
- **sources**: 《史记·秦始皇本纪》《陈涉世家》等（亡人/戍卒/起义）；睡虎地秦简/里耶秦简（户籍/徭役/赀罚）
- **contestation**: 秦末逃亡/起义的规模与主因（徭役/刑法/六国故地/继承等）有争议；本 H 不把某一解释当定论。

### memory
- **note**: 秦汉“亡人/流民”记忆与“暴政亡秦”叙事在后世被反复援引；具体记忆/评价有争议。

### accounting
- **counted**: 编户/田亩/租赋
- **uncounted**: 亡人/隐户；妇女家内劳动；刑徒/奴婢（部分）；无地亲族/被迁徙者
- **notes**: H 条目：两档叙述只改详略，机制同源；承担者/未入账可见；不作道德判词。
- **facts**（6 项）

## fact.qinhan.agri
- **id**: fact.qinhan.agri
- **region_id**: OZ-01
- **domain**: agriculture
- **aspect**: 地
- **statement**: 关中/关东以粟、麦、稻等农作为主，铁农具与牛耕在部分地区推广；水利（关中渠系等）与耕作条件区域差异大（具体亩产/耕地数字待 W3 校准，不作精确统计）。
- **evidence**: 《汉书·食货志》《史记·河渠书》等与考古/简牍；现代研究对亩产/人口有估算差异。

### magnitude
- **basis**: W2 不写精确亩产/耕地数；以条件事实呈现。
- **note**: 待 W3 校准/补来源。
- **carrier**: actor.qinhan.smallholders；actor.qinhan.old-elites
- **constraint**: 地力/水利/劳动力/税役与生态；区域差异大。

### trend
- **direction**: stable
- **evidence**: 统一后度量衡/交通/水利有改善可能；同时徭役/战争/豪强兼并可能恶化小农条件（条件性）。
- **sources**: 《汉书·食货志》；《史记·河渠书》；W3 补研究/考古
- **notes**: 条件事实，不是 0–5 分档。

## fact.qinhan.registration
- **id**: fact.qinhan.registration
- **region_id**: OZ-01
- **domain**: administration
- **aspect**: 合
- **statement**: 秦统一后推行户籍/编户齐民、傅籍与乡里什伍组织；睡虎地/里耶简牍见户籍、仓廪、徭役与官吏考课文书（覆盖程度/执行因地区/年代有差异）。
- **evidence**: 睡虎地秦简《语书》《编年记》《田律》等；里耶秦简户籍/簿书；《史记》《汉书》郡县/上计。
- **carrier**: actor.qinhan.bureaucrats；actor.qinhan.smallholders
- **constraint**: 信息/交通/吏员/乡里合作；隐户/逃亡/豪强庇护削弱登记。

### trend
- **direction**: improving
- **evidence**: 秦统一后文书/郡县/上计强化；汉初重建；但执行有区域差异与反复（条件性）。
- **sources**: 睡虎地秦简；里耶秦简；《史记》《汉书》
- **notes**: 条件事实；不作“现代国家能力”量表。

## fact.qinhan.labor
- **id**: fact.qinhan.labor
- **region_id**: OZ-01
- **domain**: labour
- **aspect**: 人
- **statement**: 戍卒、徭役（长城、驰道、骊山陵、阿房宫等）与漕运征发构成沉重人力负担；秦亡与徭役/刑法/六国故地反抗的关系有争议。
- **evidence**: 《史记·秦始皇本纪》记长城/驰道/骊山/阿房/南征等工程与戍役；《汉书·食货志》述汉初轻徭；简牍见徭役/戍役/赀罚。
- **carrier**: actor.qinhan.smallholders；actor.qinhan.bureaucrats；士卒/戍卒/刑徒
- **constraint**: 人力/粮食/工期/边防；过度征发致逃亡/怠工/起义。

### trend
- **direction**: worsening
- **evidence**: 秦统一后大型工程/戍役密集；汉初减轻；汉武后又有加征/官营（条件性）。
- **sources**: 《史记·秦始皇本纪》；《汉书·食货志》；睡虎地秦简
- **notes**: 条件事实；沉重代价见 H/outcomes/sensitivity。

## fact.qinhan.border
- **id**: fact.qinhan.border
- **region_id**: OZ-01
- **domain**: military
- **aspect**: 安
- **statement**: 匈奴据河南地/阴山，秦派蒙恬北击并筑长城、置郡；汉初和亲/岁赠/边市；边防军费/戍役影响财政与编户负担。
- **evidence**: 《史记·秦始皇本纪》《匈奴列传》《汉书·匈奴传》等。
- **carrier**: actor.qinhan.court；actor.qinhan.xiongnu；actor.qinhan.bureaucrats
- **constraint**: 骑兵/后勤/长城/气候与草场；和战选择有代价。

### trend
- **direction**: stable
- **evidence**: 秦北击/筑长城；汉初和亲；汉武反击/河西设郡（条件性）。
- **sources**: 《史记·匈奴列传》；《汉书·匈奴传》
- **notes**: 条件事实；不写“游牧野蛮/掠夺”本质。

## fact.qinhan.classics
- **id**: fact.qinhan.classics
- **region_id**: OZ-01
- **domain**: knowledge
- **aspect**: 知
- **statement**: 秦焚书禁私学（前213—212）与博士议政并存；经典/私学以口传/抄本/地下方式残存；汉初黄老/儒生渐起，汉武后五经博士/太学（前124，W3 补）。
- **evidence**: 《史记·秦始皇本纪》《儒林列传》《汉书·董仲舒传》等；儒家经典传本。
- **carrier**: 儒生/博士/私学；actor.qinhan.bureaucrats
- **constraint**: 焚书/禁私学/国家正统；民间口传/私学/诸侯王庇护。

### trend
- **direction**: improving
- **evidence**: 秦时受压；汉初渐起；汉武后官学（条件性）。
- **sources**: 《史记》《汉书》；儒家经典
- **notes**: 条件事实；不把“焚书”写成思想彻底消失。

## fact.qinhan.money
- **id**: fact.qinhan.money
- **region_id**: OZ-01
- **domain**: market
- **aspect**: 合
- **statement**: 统一货币/度量衡/车轨；汉武时盐铁官营（前117）/均输平准/告缗（条件性，非前221 已行）；商贾/市场在统一后扩大但也受关禁/官营影响。
- **evidence**: 《史记·秦始皇本纪》统一度量衡/货币；《汉书·食货志》盐铁官营/均输平准；《史记·货殖列传》。
- **carrier**: actor.qinhan.merchants；actor.qinhan.court
- **constraint**: 统一/交通/市场；官营/关禁/战争阻断/告缗。

### trend
- **direction**: improving
- **evidence**: 统一后市场/交通条件改善；汉武官营/告缗抑制商贾（条件性）。
- **sources**: 《史记·秦始皇本纪》《货殖列传》；《汉书·食货志》
- **notes**: 条件事实；盐铁官营时点（前117）不得提前。
- **registers**（4 项）

## registers
- **region**: OZ-01
- **register**: resettled_rich_households
- **value**: 120000
- **unit**: 户
- **year**: -221
- **note**: 《史记·秦始皇本纪》：徙天下豪富于咸阳十二万户。

## registers
- **region**: OZ-01
- **register**: county_control
- **value**: 36
- **unit**: 郡
- **year**: -221
- **note**: 秦始皇二十六年分天下为三十六郡（《史记·秦始皇本纪》）；后增至四十余郡。

## registers
- **region**: OZ-01
- **register**: registered_households
- **value**: 1200000
- **unit**: 万户
- **year**: -221
- **note**: W2 试点估算：以汉代元始二年（2年）约1223万户为量级参照，非秦精确统计；待 W3 校准。

## registers
- **region**: OZ-01
- **register**: grain_stock
- **value**: 1000
- **unit**: 万石
- **year**: -221
- **note**: W2 规则试点示意（秦仓廪/漕运/太仓规模待 W3 校准；非史实统计）。
- **flows**（1 项）

## flow.qinhan.harvest
- **id**: flow.qinhan.harvest
- **region**: OZ-01
- **register**: grain_stock
- **op**: add
- **value**: 20
- **unit**: 万石
- **requires**: fact.qinhan.agri
- **startYear**: -221
- **endYear**: 220
- **note**: W3 规则试点年度粮食入库示意流量：非史实统计/非制度加成；仅用于让 F 年度 flow 真跑（W3/W6 校准）。
- **evidence_refs**: ev.qinhan.shi-ji；ev.qinhan.han-shu
- **currentCandidates**（1 项）

## current.qinhan.huanglao-candidate
- **id**: current.qinhan.huanglao-candidate

### context
- **region**: OZ-01
- **era**: 汉初（文景；条件性，-221 不生成）
- **year**: -180
- **band_id**: B2
- **seat**: seat.east-asia-core.qin-han
- **society**: 汉初朝廷/士人/诸侯王（黄老—无为）
- **local_name**: 黄老—无为/与民休息（汉初）
- **gloss**: 汉初文景时期以黄老/无为、轻徭薄赋、与民休息为统治话语；-221 秦初条件不满足，不自动生成（候选示例）。

### claims
- **authority**: 以道/无为、因循与“与民休息”正当化轻徭/省事；非现代“自由放任/无政府”。
- **obligation**: 君主/官府省事/轻徭/慎刑；编户得以休养；非无义务。
- **wealth_labor**: 重农/轻徭/省费；与商贾/官营的关系随条件变化。
- **family_gender**: 家父长/编户家庭仍是赋役单位；黄老并不取消户籍/父权。
- **sacred_ritual**: 黄老/道家/阴阳与祭祀/天命话语结合（汉初）；非“世俗化”。
- **membership**: 编户/诸侯王/列侯/士人；被排除者（刑徒/亡人/奴婢）仍在。

### derived_from
- **tradition_refs**: trad.qinhan.huanglao
- **concept_refs**: term.early.minben
- **text_refs**: 《老子》《黄帝四经》（马王堆帛书）；《史记》汉初文景
- **triggering_facts**: fact.qinhan.labor
- **linked_traditions**: trad.qinhan.huanglao
- **carriers**（1 项）

### 汉初统治者/文景朝廷/士人
- **name**: 汉初统治者/文景朝廷/士人
- **channels**（1 项）

### 诏令/黄老论述/轻徭政策
- **name**: 诏令/黄老论述/轻徭政策
- **texts_slogans**: 无为而治、与民休息（汉初；非现代自由放任）

### stance_to
- **relation**: 轻徭/省事以恢复编户；对豪强/商贾/官营的态度随条件
- **goal**: 轻徭薄赋—与民休息—稳定编户
- **policy**: 轻徭/省费/慎刑（汉初）；W3 条件性候选
- **recent_evidence**（1 项）

### ev.qinhan.han-shu
- **id**: ev.qinhan.han-shu
- **statement**: 《史记》《汉书》记汉初黄老/文景轻徭/与民休息；黄老/道家与法/儒关系复杂（条件性）。
- **evidence_status**: attested
- **source_refs**: 《史记》《汉书》
- **appears_if**: fact.qinhan.han_huanglao

### status
- **state**: 候选：汉初条件（-221 秦初不生成；条件满足后 phi 可生成）
- **evidence**: 汉初文景；《史记》《汉书》。
- **sources**: 《史记》《汉书》；《老子》《黄帝四经》（马王堆帛书）

### reachability
- **rarity**: rare
- **basis**: 汉初文景（条件性）；-221 秦初不存在此官学话语。
- **path**: 黄老—汉初统治者—文景
- **seat_refs**: seat.east-asia-core.qin-han
- **year_window**: -180；100

## conditions
- **fact.qinhan.registration**: 是
- **fact.qinhan.labor**: 是
- **fact.qinhan.agri**: 是
- **fact.qinhan.border**: 是
- **fact.qinhan.classics**: 是
- **fact.qinhan.money**: 是
- **fact.qinhan.han_huanglao**: 否

## ruleConfig
