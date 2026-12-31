# W5 共享库扩充：traditions 36→60，formation 17→27

> 任务：tree-9dbab2e7f25c4415 / w5-shared-lib（v7-hist-modes）  
> 范围：**W5 扩充一批**（非全量；W6+ 继续）。保留 W2 的 36 traditions / 17 formation 语义不删；只追加。
> 写范围：`src/content/lib/traditions/*`、`src/content/lib/formation/*`、本文件；未改 seat packs、canonical、core、ui、旧 v5；未改 tests。
> 数据 loader 动态计数，无需 data-dev 改断言（已确认）；`lib/index.js` 的 `LIB_FILES` 不用改（仍读 `traditions/index.js`、`formation/index.js`）。

## 1. 落盘与计数

| 项 | W2 | W5 新增 | 现总数 |
|---|---|---|---|
| traditions（长期思想资源） | 36 | **24** | **60** |
| formation_schema（形成语法，非家族/非配额） | 17 | **10** | **27** |

新增文件（全部只追加；原 W2 三文件未改）：
- `src/content/lib/traditions/w5-east-inner-asia.js`（5 条）
- `src/content/lib/traditions/w5-south-seasia.js`（8 条）
- `src/content/lib/traditions/w5-west-africa-oceania.js`（11 条）
- `src/content/lib/formation/w5.js`（10 条）

接线（只改 `index.js` 聚合，不改导出结构）：
- `traditions/index.js`：import 三个 W5 数组并 `...` 并入 `TRADITIONS`；同时再导出 `TRADITIONS_W5_EAST_INNER_ASIA` / `TRADITIONS_W5_SOUTH_SEASIA` / `TRADITIONS_W5_WEST_AFRICA_OCEANIA`。`LIB_TRADITIONS`（数组）/`TRADITION_BY_ID`/`getTradition`/`listTraditionIds`/default 不变。
- `formation/index.js`：`import { FORMATION_SCHEMAS_W5 } from './w5.js'`，在计算 `FORMATION_SCHEMA_BY_ID` 前 `FORMATION_SCHEMAS.push(...FORMATION_SCHEMAS_W5)`。`LIB_FORMATION`/`FORMATION_SCHEMA_BY_ID`/`getFormationSchema`/`listFormationSchemaIds`/default 不变。
- 导出形状不变：`TRADITIONS.length = 60`、`FORMATION_SCHEMAS.length = 27`；ID 唯一；`linked_currents` 仍统一 `[]`（不要求/W5 不回填）；`concepts`/`required_concepts` 仍只列已注册 `term_id`。

## 2. W5 20 席 → 可引用 ID 速查（writers）

> 用法：current 的 `derived_from.tradition_refs[]` / `linked_traditions[]`、program/goal 的 `tradition_refs[]` 写 lib tradition id；current 的 `derived_from.formation_schema_ref` 写 lib formation id。
> **重要**：W5 pack **自带**本地 tradition（`tradition.<seat>.*`）完全允许；但**不要**在同一 pack 定义与 lib 同 id 的本地 tradition（会触发 `E-PACK-W44`，破坏 0W）。现有 46 个 pack 的本地 tradition id 与本库 60 个**零冲突**（已扫）。若想引用 lib，直接写 lib id 即可（bundle 会自动并入被引用的 lib tradition）。

| W5 席位 | 新增 lib traditions（可引用） | 可参考的 formation（含 W2 已有的） |
|---|---|---|
| 良渚—龙山 | `tradition.east-asia.neolithic-jade-altars` | `formation.chiefdoms.ritual-redistribution` |
| 匈奴—突厥 | `tradition.inner-asia.xiongnu-turks-khagan`（另 W2 `inner-asia.tengri-shamanism`、`inner-asia.steppe-customary-law`） | `formation.imperial.steppe-confederation` |
| 北魏 | `tradition.inner-asia.tuoba-xianbei-rites`（另 W2 `east-asia.ancestor-rites`、`east-asia.ru-classics`、`east-asia.li-rites`） | `formation.classical.conquest-dynasty-legitimation`、`formation.medieval.monastic-reform-revival` |
| 吐蕃 | `tradition.inner-asia.tibet-bon-buddhism`（另 W2 `south-asia.sramana`） | `formation.medieval.monastic-reform-revival` |
| 元 | `tradition.east-asia.yuan-multi-law-religions`（另 W2 `inner-asia.steppe-customary-law`、`east-asia.ru-classics`、`east-asia.daode`、`west-asia.islamic-fiqh`、`sufism`、`falsafa`、`south-asia.sramana`） | `formation.classical.conquest-dynasty-legitimation`、`formation.imperial.conquest-tribute-empire` |
| 哈拉帕 | `tradition.south-asia.harappa-civic-cult` | `formation.chiefdoms.ritual-redistribution` |
| 吠陀—列国—孔雀 | `tradition.south-asia.vedic-state-order`、`tradition.south-asia.mauryan-dhamma`（另 W2 `vedic-brahmanical`、`dharma-shastra`、`sramana`） | W2 `formation.classical.kingly-dharma-sramana` |
| 朱罗 | `tradition.south-asia.chola-temple-royal`（另 W2 `south-asia.bhakti`、`vedic-brahmanical`、`dharma-shastra`） | `formation.maritime.port-polity-network`（部分）、W2 `formation.classical.kingly-dharma-sramana` |
| 英属印度 | `tradition.south-asia.british-india-law-education`、`tradition.europe-mediterranean.chartered-company`、`tradition.atlantic.plantation-racial-slavery` | `formation.colonial.chartered-company-plantation`、`formation.colonial.anti-colonial-nationalism`、`formation.colonial.plantation-racial-order`（部分）、W2 `formation.early-modern.natural-law-rights` |
| 吴哥 | `tradition.southeast-asia.khmer-devaraja`（另 W2 `southeast-asia.devaraja`、`south-asia.vedic-brahmanical`、`south-asia.sramana`） | `formation.imperial.conquest-tribute-empire`（部分）、`formation.medieval.monastic-reform-revival`（部分） |
| 库施—阿克苏姆 | `tradition.africa.kush-meroe-kingship`、`tradition.africa.aksum-christian-kingship` | `formation.imperial.conquest-tribute-empire`（部分）、`formation.medieval.monastic-reform-revival`（部分） |
| 埃塞俄比亚 | `tradition.africa.ethiopian-solomonic`、`tradition.africa.aksum-christian-kingship`（另 W2 `west-asia.hebrew-prophetic`、`west-asia.islamic-fiqh`） | `formation.medieval.monastic-reform-revival`、`formation.imperial.conquest-tribute-empire`（部分） |
| 大津巴布韦 | `tradition.africa.zimbabwe-gold-tribute` | `formation.chiefdoms.ritual-redistribution`（部分）、`formation.maritime.port-polity-network`（部分） |
| 开普殖民地 | `tradition.africa.cape-colonial-labour`、`tradition.atlantic.plantation-racial-slavery`、`tradition.europe-mediterranean.chartered-company` | `formation.colonial.chartered-company-plantation`、`formation.colonial.plantation-racial-order` |
| 夏威夷 | `tradition.oceania.hawaiian-chiefly-kapu`（另 W2 `oceania.mana-tapu`） | `formation.chiefdoms.ritual-redistribution` |
| 伊朗帝国 | `tradition.west-asia.achaemenid-imperial` | `formation.imperial.conquest-tribute-empire` |
| 马穆鲁克 | `tradition.west-asia.mamluk-military-slavery`（另 W2 `west-asia.islamic-fiqh`、`khilafa-shura`、`sufism`） | `formation.imperial.military-slave-household`、W2 `formation.medieval.scripture-jurists-caliphate`、`formation.medieval.sufi-bhakti-saint` |
| 伊比利亚 | `tradition.europe-mediterranean.iberian-three-faiths`（另 W2 `europe.church-canon`、`natural-law`、`lord-vassal-knight`） | W2 `formation.medieval.church-canon-lordship`、`formation.imperial.conquest-tribute-empire`（部分）、`formation.colonial.plantation-racial-order` / `formation.colonial.chartered-company-plantation`（后续殖民条件） |
| 群岛海权 | `tradition.southeast-asia.malay-port-polity`、`tradition.southeast-asia.malay-islamic-adat`（后续）、`tradition.southeast-asia.khmer-devaraja`（比较） | `formation.maritime.port-polity-network` |
| 荷属东印度 | `tradition.europe-mediterranean.chartered-company`、`tradition.southeast-asia.malay-islamic-adat`、`tradition.atlantic.plantation-racial-slavery`、`tradition.africa.cape-colonial-labour`（比较） | `formation.colonial.chartered-company-plantation`、`formation.colonial.plantation-racial-order`、`formation.colonial.anti-colonial-nationalism`（20世纪后续）、W2 `formation.early-modern.merchant-civic-republic`（部分） |

> 以上是**可选参考**，非强制引用；writers 可继续 pack 自带 traditions。W5 不要求回填 `linked_currents`。

## 3. 新增 traditions 清单（24 条）

| id | local_name | 起源档 / year_start | region |
|---|---|---|---|
| `tradition.east-asia.neolithic-jade-altars` | 良渚—龙山：玉器—祭坛—祖灵传统 | B1 / -3000 | OZ-01 东亚核心 |
| `tradition.inner-asia.xiongnu-turks-khagan` | 匈奴—突厥：单于/可汗—部族联盟—腾格里传统 | B2 / -209 | OZ-03 内亚—草原—青藏 |
| `tradition.inner-asia.tuoba-xianbei-rites` | 拓跋鲜卑—离散诸部—礼法—释氏传统 | B2 / 200 | OZ-03 内亚—草原—青藏 / OZ-01 东亚核心 |
| `tradition.inner-asia.tibet-bon-buddhism` | 吐蕃：苯教—佛教—赞普传统 | B3 / 600 | OZ-03 内亚—草原—青藏 |
| `tradition.east-asia.yuan-multi-law-religions` | 大元通制—诸色人—诸教法传统 | B3 / 1271 | OZ-01 东亚核心 / OZ-03 内亚 |
| `tradition.south-asia.harappa-civic-cult` | 哈拉帕：城市—印章—祭祀—度量衡传统 | B1 / -2600 | OZ-04 南亚 |
| `tradition.south-asia.vedic-state-order` | 吠陀—列国：王—共和国—王法传统 | B2 / -600 | OZ-04 南亚 |
| `tradition.south-asia.mauryan-dhamma` | 阿育王法（dhaṃma）—石柱铭文传统 | B2 / -268 | OZ-04 南亚 |
| `tradition.south-asia.chola-temple-royal` | 朱罗：王—寺庙—泰米尔—海贸传统 | B3 / 850 | OZ-04 南亚 |
| `tradition.south-asia.british-india-law-education` | 英属印度：普通法—英语教育—宪政请愿传统 | B5 / 1757 | OZ-04 南亚 |
| `tradition.southeast-asia.khmer-devaraja` | 吴哥：神王—寺庙—水利—属邦传统 | B3 / 802 | OZ-05 东南亚 |
| `tradition.southeast-asia.malay-port-polity` | 室利佛逝—满者伯夷：曼荼罗—港市—海贸传统 | B3 / 700 | OZ-05 东南亚 |
| `tradition.southeast-asia.malay-islamic-adat` | 马来群岛：伊斯兰法—阿达特—苏丹港市传统 | B3 / 1400 | OZ-05 东南亚 |
| `tradition.west-asia.achaemenid-imperial` | 阿契美尼德：大王—行省—驿道—贡赋传统 | B2 / -550 | OZ-06 西亚—北非 |
| `tradition.west-asia.mamluk-military-slavery` | 马穆鲁克：军事奴隶—苏丹—埃米尔—伊克塔传统 | B3 / 1250 | OZ-06 西亚—北非 |
| `tradition.europe-mediterranean.iberian-three-faiths` | 伊比利亚三信—收复失地—王权传统 | B3 / 800 | OZ-07 欧洲—地中海 |
| `tradition.europe-mediterranean.chartered-company` | 特许公司—股份—特许状—殖民贸易传统 | B4 / 1602 | OZ-07 欧洲—地中海 / OZ-05 东南亚 / OZ-04 南亚 / OZ-08 非洲 |
| `tradition.atlantic.plantation-racial-slavery` | 大西洋种植园—种族奴役—法律传统 | B4 / 1500 | OZ-07 欧洲—地中海 / OZ-09 北美洲 / OZ-11 安第斯—南美 / OZ-08 撒哈拉以南非洲 |
| `tradition.africa.kush-meroe-kingship` | 库施—麦罗埃：神王—王母—祭司—铁—红海贸易传统 | B2 / -800 | OZ-08 撒哈拉以南非洲 |
| `tradition.africa.aksum-christian-kingship` | 阿克苏姆：十字架—王权—铸币—红海贸易传统 | B3 / 330 | OZ-08 撒哈拉以南非洲 |
| `tradition.africa.ethiopian-solomonic` | 埃塞俄比亚：所罗门王朝—教会—修道院—贡赋传统 | B3 / 1270 | OZ-08 撒哈拉以南非洲 |
| `tradition.africa.zimbabwe-gold-tribute` | 大津巴布韦：石构—牛—黄金—口传—贸易传统 | B3 / 1050 | OZ-08 撒哈拉以南非洲 |
| `tradition.africa.cape-colonial-labour` | 开普殖民地：牧业—奴隶—契约工—种族化劳工传统 | B4 / 1652 | OZ-08 撒哈拉以南非洲 |
| `tradition.oceania.hawaiian-chiefly-kapu` | 夏威夷：aliʻi—kapu—土地—祖先传统 | B4 / 1600 | OZ-13 波利尼西亚—密克罗尼西亚 |

字段同 W2：id/local_name/category/provenance/texts{oral,written}/symbols/concepts（只 term_id）/carriers/institutions/status/reinterpretation_evidence/translation_chain/sources/linked_currents（[]）/misreadings/reachability/notes（可用条件/不可用/反错置/可能援引的当下形态/反例/边界）。
每条 `notes` 都写明了**不能产生什么**与反例；例：良渚—龙山不得写“夏朝/专制起源”；哈拉帕不得写“原始/无国家=落后/雅利安入侵”；匈奴—突厥不得写“野蛮/单一游牧/民族祖先”；北魏/元不得写“汉化=进步/单纯外来”；吐蕃不得把后弘期/活佛制倒投7—9世纪；阿契美尼德不得写“东方专制/居鲁士圆柱=人权宪章”；马穆鲁克不得把 mamlūk 等同大西洋奴隶制；伊比利亚不得把“收复失地”写成纯粹正义/单一民族；夏威夷1600年不得写已统一王国/美国化。

**W5 特别注意的时点/反错置**：
- 良渚—龙山（-3000）：无文字；不写“夏朝/国家/专制”确定论；玉器/祭坛/墓葬只能由考古推断。
- 匈奴—突厥（-209）：前3世纪—8世纪；不与蒙古/现代民族等同。
- 北魏（386）：时点后孝文改革/六镇/分裂为条件；不写“汉化=进步”。
- 吐蕃（600）：苯教—佛教—赞普；后弘期/活佛/教派为后续。
- 元（1271）：诸色人/多法多教；不写“蒙古=野蛮/元=单纯外来”；南宋1279为后续。
- 哈拉帕（-2600）：印度河文字未破译；无明确王权证据；衰亡多因。
- 吠陀—列国—孔雀（-600）：时点为前孔雀；孔雀/阿育王为后续条件；共和国≠现代民主；种姓/瓦尔那非一成不变。
- 朱罗（850）：王—寺庙—村社—海贸；不写“印度停滞/种姓单一”。
- 英属印度（1757）：公司—包税—1858王权—铁路/英语—国大党/穆斯林联盟/甘地/安贝德卡尔（currents）；分治（1947）为后续；不写“文明使命/殖民现代化恩赐”。
- 吴哥（802）：神王—寺庙—水利—属邦；上座部/阿瑜陀耶/1431-32为后续；不写“东方专制/水利决定论/印度化=被动”。
- 库施—阿克苏姆（-800）：时点为库施；麦罗埃文未全破译；阿克苏姆/所罗门谱系为后续；不合并单线。
- 埃塞俄比亚（1270）：所罗门王朝—教会—修道院—贡赋；不写“部落/原始基督教王国”；18—19c分裂/特沃德罗斯/孟尼利克为后续。
- 大津巴布韦（1050）：无文字；口头/考古；驳“黄金国/腓尼基人/示巴女王”；不写“部落=落后”。
- 开普殖民地（1652）：VOC—科伊科伊/桑人—奴隶/契约工—布尔牧业者；不写“空白荒地/殖民进步”；英占1795/1806/1830s大迁徙为后续。
- 夏威夷（1600）：aliʻi—kapu—ahupuaʻa；不写已统一王国/美国化；库克1778/统一1795-1810/kapu废除1819/Māhele 1848/1893-98为后续。
- 伊朗帝国（-550）：阿契美尼德；亚历山大/萨珊为后续；不写“东方专制/波斯单一/人权宪章”。
- 马穆鲁克（1250）：军事奴隶—苏丹—埃米尔—伊克塔；不写“奴隶军=落后/单一伊斯兰”；1517奥斯曼征服为后续。
- 伊比利亚（1492）：三信—收复失地—王权；不写“纯粹正义/单一民族/三信=现代多元”；1492后海外征服/驱逐为后续。
- 群岛海权（700）：室利佛逝初兴；满者伯夷1293/马六甲1400为后续；不写“海盗/无国家/曼荼罗=联邦”。
- 荷属东印度（1602）：VOC初兴；1800国有化/1830强迫种植/1870/民族主义/1945-49为后续；不写“公司=自由市场/荷兰=纯粹商业”。

## 4. 新增 formation 清单（10 个；W2 17 个保留）

| id | 年代档 | 区域 | appears_if | test_samples（era region:expected） |
|---|---|---|---|---|
| `formation.chiefdoms.ritual-redistribution` | B1–B4 | OZ-01,04,08,13,09,12,10,11 | ritual_specialists, chiefly_redistribution, monumental_or_ritual_sites, lineage_order | B1 OZ-01:positive；B1 OZ-04:partial；B4 OZ-13:positive；B3 OZ-13:partial |
| `formation.imperial.conquest-tribute-empire` | B2–B5 | OZ-06,03,01,10,11,04,07,05 | military_conquest, tribute_redistribution, administrative_elite, road_or_courier, local_intermediaries | B2 OZ-06:positive；B3 OZ-03:positive；B4 OZ-10:positive；B4 OZ-11:positive；B4 OZ-04:positive；B5 OZ-04:partial |
| `formation.imperial.steppe-confederation` | B2–B4 | OZ-03,OZ-02 | steppe_pastoralism, clan_confederation, war_leadership, tribute_or_trade_with_settled | B2 OZ-03:positive；B2 OZ-03:partial；B3 OZ-03:positive；B4 OZ-02:partial |
| `formation.classical.conquest-dynasty-legitimation` | B2–B4 | OZ-01,OZ-02,OZ-03 | dynastic_conquest, tribal_aristocracy, literati_officials, classical_texts, ritual_legitimation | B2 OZ-03:positive；B3 OZ-01:positive；B4 OZ-02:positive |
| `formation.maritime.port-polity-network` | B3–B5 | OZ-05,04,08,13 | maritime_trade, port_city, merchant_network, harbor_chiefdom, naval_capacity | B3 OZ-05:positive；B4 OZ-05:positive；B3 OZ-04:partial；B4 OZ-08:partial |
| `formation.medieval.monastic-reform-revival` | B3–B4 | OZ-07,06,08,03,01,04 | monastic_orders, religious_teachers, royal_patronage, religious_texts_or_custom, land_endowment | B3 OZ-07:positive；B3 OZ-03:positive；B4 OZ-08:positive；B3 OZ-06:partial |
| `formation.imperial.military-slave-household` | B3–B4 | OZ-06,04,08 | military_slavery, military_slave_household, court_faction, iqta_or_tax_farm, standing_army | B3 OZ-06:positive；B4 OZ-06:positive；B3 OZ-04:positive |
| `formation.colonial.chartered-company-plantation` | B4–B5 | OZ-07,08,05,04,06 | chartered_company, maritime_trade, colonial_garrison, coerced_labour, local_intermediaries | B4 OZ-08:positive；B4 OZ-05:positive；B5 OZ-04:positive；B4 OZ-07:positive |
| `formation.colonial.plantation-racial-order` | B4–B5 | OZ-07,09,11,08,05 | plantation_complex, chattel_slavery_law, racial_classification, colonial_state, transatlantic_or_colonial_trade | B4 OZ-09:positive；B5 OZ-11:positive；B4 OZ-08:positive；B4 OZ-05:partial；B4 OZ-07:positive |
| `formation.colonial.anti-colonial-nationalism` | B5 | OZ-04,05,06,08,01,02 | colonial_rule, colonial_law_or_education, print_mass_circulation, urban_middle_class, anglo_educated_elite | B5 OZ-04:positive；B5 OZ-05:positive；B5 OZ-01:partial |

**每条 `cannot_if` 均为 `[]`**（W2 教训：不要把 normal 伴随条件如 unions/parties/factories 当阻断；条件不足由 `appears_if` 的保守解析保证——未解析/不满足即不生成；**不能产生什么/反例**写在 `forbidden_contexts` + `notes` + `test_samples` 的 `blocked/partial`）。
**不能产生/反例要点**：
- chiefdoms：不产生国家/帝国/现代自由主义/民族主义；良渚/哈拉帕/夏威夷/汤加政体不同、不能互套；哈拉帕无明确王权、文字未破译。
- conquest-tribute：不产生现代民族国家/联邦/帝国主义；阿契美尼德/蒙古/阿兹特克/印加/莫卧儿各异；英属印度为 `partial`（公司/殖民国家，非行省—贡赋）。
- steppe-confederation：不产生民族国家/民族主义/世俗主义；“野蛮/单一游牧/部落”等禁用；匈奴/突厥/蒙古/满洲不同；不自动帝国。
- conquest-dynasty：不产生民族国家/殖民/同化进步论；“汉化=进步”不成立；北魏/元/清路径不同；不得把多教写成现代“宗教自由/多元文化”。
- port-polity：不产生民族国家/帝国/联邦/海洋国家；曼荼罗≠领土国家；室利佛逝/满者伯夷/马六甲/朱罗/斯瓦希里各异；700年时点不得写满者伯夷/马六甲已发生。
- monastic-reform：不产生现代宗教自由/世俗化/民族/自由主义；“异端”≠“思想自由”；克吕尼/后弘期/埃塞俄比亚/苏菲不同。
- military-slave-household：mamlūk≠大西洋/现代奴隶制；不产生“奴隶军=落后/专制/单一伊斯兰”；马穆鲁克/奥斯曼/德里不同。
- chartered-company：不产生自由市场/资本主义/自由贸易/民族主义；VOC/EIC/WIC 不同；公司不是“自由市场”；1800/1858后为后续。
- plantation-racial-order：种族是历史建构非自然；不产生“自古一律奴隶制/文明进步”；废奴/民权/反殖民为后续 currents；加勒比/北美/巴西/开普/荷属东印度各异。
- anti-colonial-nationalism：不产生“教育/殖民法的自动产物/文明使命恩赐”；反殖民非单一声音；独立/分治为后续；殖民法/教育是压迫与被援引的双重资源。

### 新增条件键（fact key；W5 用，需 seat packs 的 `conditions`/facts 提供；未解析=不生成）

`chiefly_redistribution`、`monumental_or_ritual_sites`、`military_conquest`、`administrative_elite`、`road_or_courier`、`local_intermediaries`、`tribute_or_trade_with_settled`、`dynastic_conquest`、`ritual_legitimation`、`maritime_trade`、`port_city`、`merchant_network`、`harbor_chiefdom`、`naval_capacity`、`monastic_orders`、`land_endowment`、`military_slavery`、`military_slave_household`、`court_faction`、`iqta_or_tax_farm`、`standing_army`、`chartered_company`、`colonial_garrison`、`coerced_labour`、`plantation_complex`、`chattel_slavery_law`、`racial_classification`、`colonial_state`、`transatlantic_or_colonial_trade`、`colonial_rule`、`colonial_law_or_education`、`print_mass_circulation`、`urban_middle_class`、`anglo_educated_elite`。

复用的既有键：`ritual_specialists`、`lineage_order`、`tribute_redistribution`、`steppe_pastoralism`、`clan_confederation`、`war_leadership`、`tribal_aristocracy`、`literati_officials`、`classical_texts`、`religious_teachers`、`royal_patronage`、`religious_texts_or_custom` 等（见 `W2-lib.md §4`）。
> 说明：新增键是 formation 的**生成条件**，并非“支持度/组织度”；不要求现有 36 席满足。W5 writers 可引用本库 formation 并把对应键写进自己 pack 的 `conditions`/facts；不引用亦无妨——共享库种子/扩充不是 W5 席位的硬依赖。W5 不要求 `linked_currents` 回填。

## 5. 校验与协调（已跑）

- **我的校验**（2026-12-31，W5）：
  - `TRADITIONS.length=60`、`FORMATION_SCHEMAS.length=27`，ID 唯一。
  - 60 条 `validateContent(t,{type:'tradition'})` + 27 条 `validateContent(f,{type:'formation_schema'})`：**0 error / 0 warning**。
  - 合并 `validateBag`（自动 catalog，含 termRegistry）：**ok，0 error**（`concepts`/`required_concepts` 的 `term_id` 全部可解析；无悬空 `linked_currents`）。
  - `node --check`：`w5-east-inner-asia.js`、`w5-south-seasia.js`、`w5-west-africa-oceania.js`、`formation/w5.js`、`traditions/index.js`、`formation/index.js` 全部通过。
- **data-dev 集成**（实跑其入口）：
  - `LIB_STATUS = { ok:true, traditions:60, formation:27, missing:[], loadErrors:[], version:'w2-seed' }`。
  - `validateLibRegistry()`：**ok，errors 0，warnings 0**，counts `{traditions:60, formation:27}`。
  - `node --test --test-isolation=none --test-name-pattern="共享库" v8/tests/content-seat-pack.test.mjs`：**4 pass / 0 fail**（含“真实共享库种子（v7-hist-modes 落盘后自动生效）：validateLibRegistry ok；已落盘的 tradition/formation 计数一致”）。
  - `node v8/tools/lint-content.mjs --quiet`：**“PASS 共享库种子（W2）：tradition 60，formation_schema 27”**；`--no-seats` 全 PASS。整体 lint 目前因 **W5 席包施工中** 失败（例：`seat.west-asia-north-africa.mamluk` 的 `source_current_refs` 未解析；若干 W5 席尚未落盘）——与本库无关，待 writers/data 完成。
  - 未改 tests：data-dev 确认**无硬编码 36/17**（共享库测试/ lint/coverage 动态取数）；W5-data.md 已写“由 v7-hist-modes 扩至约 60/27（以 W5-lib.md 最终计数为准）”。`content-seat-pack.test.mjs:234` 的旧断言（“良渚尚未落盘 → missing”）因 W5 良渚包已落盘而不成立，属 data-dev 测试更新项，非本库。
- **ID 冲突排查**：现有 46 个 pack 的本地 `tradition.*` id 共 76 个（去重），与本库 60 个**交集 0**；因此无 `E-PACK-W44` 冲突。包内 2 处 `formation.*` 字样是 `formation_schema_ref` 引用（`formation.classical.ritual-scholar-reform`、`formation.early.temple-tribute-kingship`），解析有效，不是同名本地定义。本库新增 id 未被现有 pack 引用（writers 可自行选择）。
- **afr-am-oceania 组确认（2026-12-31）**：该组 5 席的本地 tradition id（`trad.kush.amun`/`trad.kush.kingship`、`trad.eth.solomonic`/`trad.eth.church`、`trad.zim.kinship`/`trad.zim.stone_ancestors`、`trad.cape.company`/`trad.cape.khoisan`、`trad.hi.aloha`/`trad.hi.kapu_tradition`）与新库 **无交集**；经权衡，**不改已落盘的 5 个 pack**（维护 validate 0E0W＋入口政策闭环与 content-architect 复核结论），保持各席自含本地 traditions，库内 id 不作强制引用；`current.derived_from.tradition_refs/linked_traditions`、`program/goal.tradition_refs`、`derived_from.formation_schema_ref` 及 formation 的 fact/cond key 留待 **W6 统一挂接**。本库扩充因此不阻塞 W5 收尾（只作为可选资源/速查）。
- **data-dev 最终复核（2026-12-31，W5 收尾）**：`lint-content --quiet` 显示 **PASS 共享库种子：tradition 60，formation_schema 27**；`validateLibRegistry` 纳入 lint/coverage 动态段；data 测试对 lib 计数为动态断言；全量 `v8/tests/**/*.test.mjs` **194/194 pass、0 skip**；**W5 56 席全部 0E0W、无 E-PACK-W44**（新 lib id 与 pack 本地 id 无交集）；`W5-data.md` 已更新为“共享库 60 traditions / 27 formation_schema（W5-lib.md）”；原 `content-seat-pack.test.mjs:234` 过期断言已由 data-dev 改为动态选未落盘 canonical 席（15/15 pass）。共享库侧无待办。
- **导出/loader**：`lib/index.js`、`loader.js`、`registry.js` 由 data-dev 维护；我未改。`traditions/index.js` 仍是 `TRADITIONS` 数组 + `LIB_TRADITIONS` 数组别名；`formation/index.js` 仍是 `FORMATION_SCHEMAS` 数组 + `LIB_FORMATION` 数组别名（`lib/index.js` 把它们归一为 id→对象映射，行为不变）。

## 6. 未做/边界（如实）

- 这是 **W5 扩充一批**，不是完整共享库（60 traditions / 27 formation 远非 700–1000 或全量）；W6+ 继续（毛利/太平洋、大越、北美—美国、新西班牙、墨西哥、卡拉尔、西属秘鲁、巴西、斯瓦希里等，以及更多 formation 变体）。
- 未回填 `linked_currents`；未把 W5 pack 自带 traditions 迁移/合并到 lib（不要求；各自 id 不冲突）。
- 按 afr-am-oceania 组确认：W5 不做库引用改写/迁移，5 席保持自含本地 traditions；映射与挂接计划见 §2 速查，W6 统一处理（不阻塞 W5）。
- 未逐页核验原典/页码；来源为可查书目/文献/碑铭与考古报告，W6 外部核验可补；`sources` 个别为综述/教材（如教材性考古通论），已在条目标题/notes 说明其综述性质。
- 新 formation 的条件键尚未接入 engine 的 `conditionTable`（属 seat packs/engine-dev；未解析=不生成，不会误触发）；W5 不要求 writers 必须引用这些 formation。
- 未改 `canonical/core/ui/旧 v5/seat packs/tests`；未改 `lib/index.js`/`loader.js`/`registry.js`；未改 W2 `W2-lib.md`（历史快照保留）。
- 未宣称 W5 席包完整/共享库全量/完整游戏；W5 的 lint 整体失败来自施工中的席包，不是共享库段。
