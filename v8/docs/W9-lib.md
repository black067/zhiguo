# W9 共享库扩充：traditions 60→100，formation 27→40

> 任务：tree-0cc4022637dcb505 / w9-shared-lib（v7-hist-modes，W9 第二波）  
> 范围：**W9 扩充一批**（非全量；W10+ 继续）。保留 W2 的 36 / W5 的 24、W2 的 17 / W5 的 10 语义不删；只追加。  
> 写范围：`src/content/lib/traditions/**`、`src/content/lib/formation/**`、本文件；未改 seats/tests/canonical/core/ui/旧 v5；未做 pack 挂接（W10）。  
> 内容口径：研究纲要式、学术/中性；冲突/压迫只作背景与条件（如殖民统治、种族隔离法令、劳工迁徙、战争状态），不展开暴力细节、不做族群本质化、不写现实政治宣传；不设固定思潮家族/0–5 支持度/通用量表/时代错置。

## 1. 总数与文件

| 项 | W2 | W5 | **W9 新增** | **现总数** |
|---|---|---|---|---|
| traditions（长期思想资源） | 36 | 24 | **+40**（20 世纪 17 + 未覆盖地区/时代 23） | **100** |
| formation_schema（形成语法；非家族/非配额） | 17 | 10 | **+13** | **40** |

新增/修改文件（只追加/索引）：
- 新增 `src/content/lib/traditions/w9-20c.js`（17 条，导出 `TRADITIONS_W9_20C`）
- 新增 `src/content/lib/traditions/w9-regions.js`（23 条，导出 `TRADITIONS_W9_REGIONS`）
- `src/content/lib/traditions/index.js`：import/export 两数组，`TRADITIONS` 末尾 `...` 并入（`TRADITIONS.length=100`）；`LIB_TRADITIONS`/`TRADITION_BY_ID`/`getTradition`/`listTraditionIds`/default 不变
- 新增 `src/content/lib/formation/w9.js`（13 条，导出 `FORMATION_SCHEMAS_W9`）
- `src/content/lib/formation/index.js`：`import { FORMATION_SCHEMAS_W9 } from './w9.js'`；在 `FORMATION_SCHEMA_BY_ID` 计算前 `FORMATION_SCHEMAS.push(...FORMATION_SCHEMAS_W9)`（`FORMATION_SCHEMAS.length=40`）；既有导出不变
- 未改 `src/content/lib/index.js`/`loader.js`/`registry.js`（data-dev 维护；动态计数）。未改共享库既有 60/27 条目内容；未改任何 tests。

**为何分两个文件**：20 世纪论说资源与未覆盖地区/时代传统在时代条件、反错置、叙事上不同；分别成文件便于 W10 挂接与 QA 定位；ID 命名空间不重叠（`tradition.20c.*` / `tradition.<region>.*`）。

## 2. 20 世纪（1914–2000）论说资源 17 条

> 这些是 **20c 长期论说资源/话语传统**（不是政党/组织/运动本身；政党/工会/教团/非政府组织等是 `current_idea` 的载体/机构；具体纲领是 `program`）。每条在 `notes` 写明可用条件、不可用/反错置、可能援引的当下形态、反例/边界；`linked_currents` 仍 `[]`（W10 挂接）。

| id | local_name | 起源档 / year_start | 主要区域 |
|---|---|---|---|
| `tradition.20c.anti-colonial-self-determination` | 反殖民—民族自决论说传统 | B5 / 1914 | 全球多区（OZ-04/05/06/08/01/02 等） |
| `tradition.20c.pan-africanism` | 泛非主义—非洲统一论说传统 | B5 / 1900 | OZ-08 非洲 / OZ-09 北美离散非洲裔 / OZ-07 |
| `tradition.20c.pan-arabism` | 泛阿拉伯—阿拉伯民族主义论说传统 | B5 / 1914 | OZ-06 西亚—北非 / OZ-07 |
| `tradition.20c.nonalignment-third-world` | 不结盟—第三世界主义传统 | B5 / 1947 | OZ-04 / OZ-06 / OZ-08 / OZ-05 / OZ-11 |
| `tradition.20c.developmentalism-import-substitution` | 发展主义—进口替代论说传统 | B5 / 1945 | OZ-11 / OZ-10 / OZ-04 / OZ-06 / OZ-08 |
| `tradition.20c.export-oriented-growth` | 出口导向—加工出口体制论说传统 | B5 / 1960 | OZ-02 / OZ-01 / OZ-05 / OZ-11 / OZ-04 |
| `tradition.20c.keynesian-welfare-state` | 凯恩斯式福利国家论说传统 | B5 / 1936 | OZ-07 / OZ-09 / OZ-02 / OZ-11 |
| `tradition.20c.labour-union-rights` | 劳工—工会权利论说传统 | B5 / 1919 | OZ-07 / OZ-09 / OZ-04 / OZ-11 / OZ-08 |
| `tradition.20c.womens-rights-feminism` | 妇女权利—女性主义论说传统 | B5 / 1914 | 全球多区（OZ-07/09/04/06/08/01/02） |
| `tradition.20c.civil-rights-anti-apartheid` | 民权—反种族隔离论说传统 | B5 / 1914 | OZ-09 / OZ-08 / OZ-04 / OZ-07 |
| `tradition.20c.international-human-rights` | 国际人权法—人权话语传统 | B5 / 1945 | 全球多区（OZ-07/09/04/06/08/11/01） |
| `tradition.20c.oil-sovereignty-resource-nationalism` | 石油主权—资源民族主义论说传统 | B5 / 1950 | OZ-06 / OZ-11 / OZ-08 / OZ-05 |
| `tradition.20c.neoliberalism` | 新自由主义—放松管制论说传统 | B5 / 1970 | OZ-07 / OZ-09 / OZ-11 / OZ-04 / OZ-08 |
| `tradition.20c.ecologism-environmentalism` | 生态主义—环境运动论说传统 | B5 / 1962 | OZ-07 / OZ-09 / OZ-04 / OZ-06 / OZ-11 / OZ-08 |
| `tradition.20c.transitional-justice-memory` | 转型正义—记忆与和解论说传统 | B5 / 1945 | OZ-08 / OZ-11 / OZ-07 / OZ-04 / OZ-02 |
| `tradition.20c.nuclear-disarmament-peace` | 核裁军—和平运动论说传统 | B5 / 1945 | OZ-07 / OZ-09 / OZ-02 / OZ-04 / OZ-13 |
| `tradition.20c.political-islam` | 政治伊斯兰—伊斯兰复兴论说传统 | B5 / 1928 | OZ-06 / OZ-04 / OZ-05 / OZ-08 |

**20c 反错置/中性要点（每条的 notes 均有）**：
- 不得把 20c 范畴倒投到 1914 前；也不得把 1950s—90s 的后续发展（如 1979 伊朗革命后话语、1980s 新自由主义、1990s 转型正义/TRC、1997 后“华盛顿共识”批评）倒投到条目起源年；每条 `period` 明确时间范围。
- 每条都是**多义/竞争**的资源：如“自决”被多数民族国家与分离运动同时援引；“泛非”有离散—大陆/英语—法语/革命—渐进分歧；“不结盟/第三世界”有亲苏/亲美/激进/温和分裂；“发展主义”有进口替代/出口导向/依附论之争；“福利国家”有自由/保守/社会民主/南欧/东亚类型；“女性主义”有西方/第三世界/黑人/工人/宗教/后殖民/交叉性差异；“民权/反种族隔离”有非暴力/黑人权力/阶层/性别/国际分歧；“人权”有普遍 vs 主权/发展/文化争论；“石油主权”有产油国政府/王室/左翼/OPEC 分裂；“新自由主义”有1930–40s 起源/国家角色/智利/东欧/亚洲差异；“环境主义”有北方/南方/环境正义/原住民/工人分歧；“转型正义”有追诉/大赦/赔偿/真相/旧精英/持续不平等权衡；“核裁军”有被爆者/科学家/和平运动/政府/军方/不结盟差异；“政治伊斯兰”有兄弟会/毛杜迪/霍梅尼/苏菲/改革派/女性/什叶—逊尼/民族/阶级差异；**不把任何一条写成单一/本质/暴力/纯解放或纯倒退**。
- 冲突/压迫只作背景条件（殖民统治、种族隔离法令、战争状态、占领、紧急法令等），不展开暴力细节；不写“必然失败/必然成功/唯一罪责/文化本质”；无“支持度/组织度/总分”。

## 3. 未覆盖地区/时代长期思想资源 23 条

| id | local_name | 起源档 / year_start | 主要区域 |
|---|---|---|---|
| `tradition.north-america.northwest-coast-potlatch` | 西北海岸：礼物—宴飨—贵族声望传统 | B3 / 1000 | OZ-09 北美洲（西北海岸） |
| `tradition.north-america.pueblo-katsina` | 普韦布洛：卡奇纳—雨水—玉米—村社传统 | B3 / 1300 | OZ-09 北美洲（西南—普韦布洛） |
| `tradition.caribbean.haitian-vodou-revolution` | 海地：伏都—解放—独立传统 | B4 / 1750 | OZ-09 北美洲（加勒比）/ OZ-10 中美洲（加勒比） |
| `tradition.polynesia.rapa-nui-ahu` | 拉帕努伊：祖先—阿胡—摩艾传统 | B3 / 1200 | OZ-13 波利尼西亚—密克罗尼西亚（拉帕努伊） |
| `tradition.polynesia.samoa-faamatai` | 萨摩亚：faʻamatai—马塔伊—土地传统 | B3 / 1200 | OZ-13 波利尼西亚—密克罗尼西亚（萨摩亚） |
| `tradition.inner-asia.dzungar-khanate` | 准噶尔：卫拉特—绰罗斯—藏传—商路传统 | B4 / 1600 | OZ-03 内亚—草原—青藏 |
| `tradition.inner-asia.kazakh-khanate` | 哈萨克：汗—玉兹—习惯法—草原传统 | B4 / 1500 | OZ-03 内亚—草原—青藏（哈萨克草原） |
| `tradition.inner-asia.silk-road-oases` | 丝路绿洲：粟特—于阗—高昌—商贸—译经传统 | B3 / 500 | OZ-03 内亚—草原—青藏（丝路绿洲） |
| `tradition.africa.benin-kingship` | 贝宁：奥巴—城邦—祖先—行会传统 | B4 / 1400 | OZ-08 撒哈拉以南非洲（西非—贝宁） |
| `tradition.africa.dahomey-vodun-kingship` | 达荷美：王—伏都—军团—贡赋传统 | B4 / 1600 | OZ-08 撒哈拉以南非洲（西非—达荷美） |
| `tradition.africa.sokoto-caliphate` | 索科托：哈里发—乌里玛—改革传统 | B5 / 1804 | OZ-08 撒哈拉以南非洲（西非—索科托/豪萨兰） |
| `tradition.africa.congo-kingdom-kingship` | 刚果：姆韦内刚果—姆班扎—基督教—亲属传统 | B4 / 1400 | OZ-08 撒哈拉以南非洲（西非—刚果/安哥拉） |
| `tradition.latin-america.positivism-order-progress` | 拉美：实证主义—秩序与进步传统 | B5 / 1870 | OZ-10 中美洲 / OZ-11 安第斯—南美 |
| `tradition.latin-america.populism-labour` | 拉美：民众主义—劳工—民族发展传统 | B5 / 1930 | OZ-11 安第斯—南美 / OZ-10 中美洲 |
| `tradition.caribbean.cuban-anti-imperialism` | 古巴：马蒂—反帝—民族独立传统 | B5 / 1890 | OZ-10 中美洲（加勒比）/ OZ-09 北美洲 |
| `tradition.southeast-asia.champa-saiva` | 占婆：湿婆—梵语—海贸—王权传统 | B3 / 400 | OZ-05 东南亚（中南海岸） |
| `tradition.southeast-asia.ayutthaya-buddhist-kingship` | 阿瑜陀耶：神王—上座部—属邦—贸易传统 | B3 / 1351 | OZ-05 东南亚（中南半岛—暹罗） |
| `tradition.southeast-asia.dai-viet-confucian-bureaucracy` | 大越：儒学—科举—村社—南进传统 | B3 / 1000 | OZ-05 东南亚（红河—大越） |
| `tradition.south-asia.gupta-dharmic-kingship` | 笈多：王—法—寺庙—梵语文学传统 | B3 / 320 | OZ-04 南亚 |
| `tradition.south-asia.delhi-sultanate` | 德里苏丹国：苏丹—乌里玛—伊克塔—波斯语传统 | B3 / 1206 | OZ-04 南亚 |
| `tradition.south-asia.vijayanagara` | 维查耶纳伽尔：王—寺庙—纳亚卡—海贸传统 | B3 / 1336 | OZ-04 南亚 |
| `tradition.south-asia.maratha-swaraj` | 马拉塔：希瓦吉—自治—村社—骑兵传统 | B4 / 1674 | OZ-04 南亚 |
| `tradition.south-asia.mysore-fiscal-military` | 迈索尔：提普—财政—军队—改革传统 | B5 / 1761 | OZ-04 南亚 |

**覆盖补缺说明**：W2/W5 已有北美 wampum、中美洲宇宙观、安第斯 ayni、澳洲梦创、波利尼西亚 mana-tapu、阿坎/萨赫勒、印加/库施/阿克苏姆/埃塞俄比亚/大津巴布韦/开普、哈拉帕/吠陀/法论/沙门/巴克提/朱罗/德里（W5 有 Delhi? W5 无；W9 加）/英属印度、吴哥/马来港市/阿达特等；W9 补：西北海岸/普韦布洛、海地、拉帕努伊/萨摩亚、准噶尔/哈萨克/丝路绿洲、贝宁/达荷美/索科托/刚果、拉美实证主义/民众主义/古巴、占婆/阿瑜陀耶/大越、笈多/德里/维查耶纳伽尔/马拉塔/迈索尔。仍未覆盖（W10+ 可再补）：平原原住民、南马都尔/密克罗尼西亚、卡涅姆—博尔努、菲律宾、巴西/阿根廷/墨西哥各自传统、斯瓦希里/大越以外东南亚群岛、萨赫勒/东非/中非更多、北极/西伯利亚、加勒比英语/法语岛等。

**每条共同结构**：`id`、`local_name`（emic/历史命名；避免 C 类分析词充当自称）、`category`（religion/ritual_law/kinship_ethics/classics/philosophy/law/custom/foreign）、`provenance{period, era_band, year_start, region}`、`texts{oral, written}`、`symbols`、`concepts`（仅已注册 term_id；本批多用 `term.early.*` / `term.modern.*` / 少数 `term.c.*`）、`carriers`、`institutions`、`status{state, evidence}`、`reinterpretation_evidence`、`translation_chain`、`sources`（真实可查书目/文献，综述/争议标注）、`linked_currents: []`、`misreadings`、`reachability{rarity, basis}`、`notes`（可用条件/不可用-反错置/可能援引的当下形态/反例/边界）。
**反错置要点**：不用“原始/部落/酋邦/封建/帝国/宗教/种姓/奴隶制/革命/现代化/全球化/资本主义/阶级/专制”等现代/C 类词作 emic 名；不把后世（殖民/独立/现代国家）事件倒投到条目起源；殖民/战争/压迫/奴隶贸易等只作背景条件；多行动者、多视角、争议并列；如“海地革命”不写单一领袖/纯种族战争；“福地/阿胡/摩艾”不写“生态自杀/神秘消失”单因；“拉美实证主义/民众主义/古巴反帝”不写成单一解放/欧化/反美；“德里苏丹/维查耶纳伽尔”不写成单一“伊斯兰专制/印度教帝国”；“笈多”不写成“统一全印度黄金时代”；“马拉塔/迈索尔”不写成单一英雄/暴君；“索科托/达荷美/贝宁/刚果”不写“野蛮/原始/纯宗教狂热/被动基督教”等。

## 4. 新增 formation 13 个（W9；合计 40）

| id | 年代档 | 允许区域 | appears_if（条件键） | test_samples（era region:expected） |
|---|---|---|---|---|
| `formation.modern.keynesian-welfare-state` | B5 | OZ-07,09,02,11,04,08 | mass_suffrage_or_elections, industrial_wage_economy, fiscal_tax_capacity, labour_unions_or_social_parties, depression_or_war_crisis | B5 OZ-07:positive；B5 OZ-09:positive；B5 OZ-11:partial；B5 OZ-02:partial |
| `formation.modern.developmental-export-state` | B5 | OZ-02,01,05,11,04,06 | state_economic_bureaucracy, export_promotion_or_export_processing, foreign_capital_or_technology, land_reform_or_education, low_wage_labour_and_port_infrastructure | B5 OZ-02:positive；B5 OZ-01:positive；B5 OZ-05:partial；B5 OZ-11:partial |
| `formation.modern.petro-rentier-state` | B5 | OZ-06,08,11,05 | oil_or_mineral_rents, foreign_oil_companies_or_nationalization, state_rent_control, distributive_patronage_or_subsidy, foreign_labour_or_expatriate_technicians | B5 OZ-06:positive；B5 OZ-08:positive；B5 OZ-11:positive；B5 OZ-05:partial |
| `formation.modern.transitional-justice-constitution` | B5 | OZ-08,11,07,02,04,06 | regime_transition_or_peace_settlement, negotiated_constitution, truth_commission_or_amnesty_or_tribunal, civil_society_or_church_or_unions, military_or_old_elite_presence | B5 OZ-08:positive；B5 OZ-11:positive；B5 OZ-07:partial；B5 OZ-02:partial |
| `formation.global.regional-integration-organization` | B5 | OZ-07,11,08,05,06,04,02 | postwar_or_security_dependence, intraregional_trade, supranational_rules_or_institutions, elite_political_commitment, external_pressure_or_model | B5 OZ-07:positive；B5 OZ-05:positive；B5 OZ-08:positive；B5 OZ-11:positive；B5 OZ-06:partial |
| `formation.global.global-governance-international-org` | B5 | OZ-07,09,06,01,04,08,05 | great_power_or_postwar_settlement, multilateral_treaty_or_charter, international_bureaucracy, norm_entrepreneurs_or_epistemic_communities, member_financing_or_hegemon_support | B5 OZ-07:positive；B5 OZ-09:positive；B5 OZ-01:partial；B5 OZ-08:partial |
| `formation.colonial.indentured-migrant-labour` | B4,B5 | OZ-04,05,09,08,11,07 | plantation_or_mine_labour_demand, abolition_or_labour_shortage, indenture_or_recruitment_contract, migration_network, colonial_registration_or_control | B5 OZ-04:positive；B4 OZ-09:positive；B5 OZ-08:positive；B5 OZ-11:partial |
| `formation.modern.export-processing-industrialization` | B5 | OZ-11,05,04,01,02,06 | export_processing_zone, foreign_direct_investment, low_wage_labour_supply, duty_free_imports_or_export_rules, port_or_logistics_infrastructure | B5 OZ-11:positive；B5 OZ-02:positive；B5 OZ-05:positive；B5 OZ-01:positive；B5 OZ-04:partial |
| `formation.political.mass-party-mobilization` | B5 | OZ-07,09,04,06,01,02,08 | mass_suffrage_or_elections, print_or_broadcast_media, trade_unions_or_peasant_leagues, party_machine_or_membership, programmatic_or_charismatic_leadership | B5 OZ-07:positive；B5 OZ-09:positive；B5 OZ-04:positive；B5 OZ-08:positive；B5 OZ-01:partial |
| `formation.political.military-bureaucratic-authoritarianism` | B5 | OZ-11,04,06,08,05,02 | military_institution_or_coup, economic_crisis_or_inflation, technocratic_bureaucracy, elite_or_foreign_support, election_or_constitution_suspended | B5 OZ-11:positive；B5 OZ-02:positive；B5 OZ-06:partial；B5 OZ-04:partial；B5 OZ-08:partial |
| `formation.political.one-party-mass-organization` | B5 | OZ-07,01,02,08,06,04 | revolutionary_or_independence_struggle, single_or_hegemonic_party, mass_organization_or_youth_women_org, state_media_or_public_education, land_reform_or_nationalization | B5 OZ-07:positive；B5 OZ-01:positive；B5 OZ-08:partial；B5 OZ-06:partial；B5 OZ-04:partial |
| `formation.global.ngo-human-rights-network` | B5 | OZ-07,09,04,11,06,08,05 | transnational_advocacy_network, international_human_rights_law, travel_or_communication_infrastructure, donor_or_foundation_funding, local_activists_or_survivors | B5 OZ-07:positive；B5 OZ-09:positive；B5 OZ-11:positive；B5 OZ-04:positive；B5 OZ-08:partial |
| `formation.modern.national-liberation-movement` | B5 | OZ-04,05,06,08,01,02,11 | colonial_or_occupation_rule, urban_or_rural_mass_grievance, nationalist_party_or_front, print_or_radio_network, international_charter_or_solidarity | B5 OZ-04:positive；B5 OZ-05:positive；B5 OZ-06:positive；B5 OZ-08:positive |

**共同口径**：
- 每条都有 `scope`、`origin_cases`、`required_concepts`（仅已注册 term_id；见 `formation/w9.js`）、`appears_if`、`cannot_if: []`、`forbidden_contexts`、`carrier_roles`、`institution_types`、`channel_types`、`claim_slots`、`naming_policy`、`split_if`/`fuse_if`/`decline_if`、`anachronism_guard`、`test_samples`（含 positive/partial；每条 ≥2 个时代×区域、≥1 非欧；20c 条目 era 用 B5 承载）、`notes`（不能产生什么、反例、来源）。
- **`cannot_if` 全为 `[]`**（W2 教训：不要把正常伴随条件当阻断；条件不足由 `appears_if` 的保守解析保证——未解析/不满足即不生成）；否定/反例写在 `forbidden_contexts` + `notes` + `test_samples` 的 partial。
- **不能产生/反例要点**：福利国家不自动=社会主义/平等/民主（1970s 后新自由主义是条件性的）；发展型—出口导向不=自由市场自动成功/民主；石油租金不=单一资源诅咒/专制/反帝成功；转型正义不=纯和解/纯追诉/单一模式；区域一体化不=自动和平/民主/超国家；全球治理不=世界政府/普遍公平；契约工不=自愿自由移民/文明使命，也不能等同大西洋奴隶制；出口加工区不=发展/女性自动赋权；大众政党不=自动民主/独裁/人民意志；军事—官僚威权不=“军人=落后/必然独裁/发展成功”；一党—群众组织不=纯独裁/纯解放/极权单一；国际NGO不=自动救人/中立/普遍代表/西方恩赐；民族解放运动不=统一/纯暴力/纯非暴力/纯正义/自动民主。
- **来源**：每条 `origin_cases` 的 `source` 与 `notes` 给出真实书目/文献方向（如 Keynes 1936、Beveridge 1942、Esping-Andersen 1990、Amsden 1989、Wade 1990、Haggard 1990、Yergin 1991、Dietrich 2017、Garavini 2019、Minow 1998、Hayner 2001、de Brito et al. 2001、TRC Report 1998、Mazower 2012、Judt 2005、Prashad 2007、Westad 2005、Tinker 1974、Northrup 1995、Blackburn 1997、Eley 2002、Skidmore 1988、Collier & Collier 1991、Kotkin 2001、MacFarquhar & Fairbank 1991、Austin 1964、Sarkar 1983、Guha 2018、Jansen & Osterhammel 2017、Reid 1988–93、Goscha 2016、Findley 2010、Moyn 2010、Guha & Martínez-Alier 1997、Dubow 2014 等）；均为方向性引用，W10 外部核验可补页码/版本。

### 新增条件键（fact key；W9 用，需 pack 的 `conditions`/facts 提供；未解析=不生成）

`mass_suffrage_or_elections`、`industrial_wage_economy`、`fiscal_tax_capacity`、`labour_unions_or_social_parties`、`depression_or_war_crisis`、`state_economic_bureaucracy`、`export_promotion_or_export_processing`、`foreign_capital_or_technology`、`land_reform_or_education`、`low_wage_labour_and_port_infrastructure`、`oil_or_mineral_rents`、`foreign_oil_companies_or_nationalization`、`state_rent_control`、`distributive_patronage_or_subsidy`、`foreign_labour_or_expatriate_technicians`、`regime_transition_or_peace_settlement`、`negotiated_constitution`、`truth_commission_or_amnesty_or_tribunal`、`civil_society_or_church_or_unions`、`military_or_old_elite_presence`、`postwar_or_security_dependence`、`intraregional_trade`、`supranational_rules_or_institutions`、`elite_political_commitment`、`external_pressure_or_model`、`great_power_or_postwar_settlement`、`multilateral_treaty_or_charter`、`international_bureaucracy`、`norm_entrepreneurs_or_epistemic_communities`、`member_financing_or_hegemon_support`、`plantation_or_mine_labour_demand`、`abolition_or_labour_shortage`、`indenture_or_recruitment_contract`、`migration_network`、`colonial_registration_or_control`、`export_processing_zone`、`foreign_direct_investment`、`low_wage_labour_supply`、`duty_free_imports_or_export_rules`、`port_or_logistics_infrastructure`、`print_or_broadcast_media`、`trade_unions_or_peasant_leagues`、`party_machine_or_membership`、`programmatic_or_charismatic_leadership`、`military_institution_or_coup`、`economic_crisis_or_inflation`、`technocratic_bureaucracy`、`elite_or_foreign_support`、`election_or_constitution_suspended`、`revolutionary_or_independence_struggle`、`single_or_hegemonic_party`、`mass_organization_or_youth_women_org`、`state_media_or_public_education`、`land_reform_or_nationalization`、`transnational_advocacy_network`、`international_human_rights_law`、`travel_or_communication_infrastructure`、`donor_or_foundation_funding`、`local_activists_or_survivors`、`colonial_or_occupation_rule`、`urban_or_rural_mass_grievance`、`nationalist_party_or_front`、`print_or_radio_network`、`international_charter_or_solidarity`。

> 说明：这些是 formation 的**生成条件**，不是“支持度/组织度”；W9 **不挂接 packs**（W10 统一），不要求现有席位满足；未解析条件不会被当作满足（保守=不生成）。与既有 W2/W5 条件键（如 `colonial_rule`、`print_or_public_discussion`、`industrial_factory`、`wage_labor`、`urbanization`、`mass_newspapers` 等）可共存/复用；具体键名 W10 挂接时可与 data/content 校准合并（不要重复造同义键）。

## 5. 校验 / 测试（已跑，2026-12-31 W9）

- 单条 `validateContent`：100 条 tradition + 40 条 formation_schema，**全 0 error / 0 warning**。
- 合并 `validateBag([...TRADITIONS, ...FORMATION_SCHEMAS])`（自动 catalog，含 termRegistry）：**ok，0 error**；`concepts`/`required_concepts` 的 term_id 全部可解析（本批用 `term.modern.*` / `term.early.*` / `term.c.*` 已注册 id）。
- `LIB_STATUS = { ok:true, traditions:100, formation:40, missing:[], loadErrors:[], version:'w2-seed' }`。
- `validateLibRegistry()`：**ok，errors 0，warnings 0**，counts `{traditions:100, formation:40}`。
- `node v8/tools/lint-content.mjs --quiet`：**exit 0，全 PASS**；共享库段 **“PASS 共享库种子（W2）：tradition 100，formation_schema 40”**；数据 QA 段显示共享库动态 100/40。
- 共享库相关测试（`--test-name-pattern="共享库"`，`content-seat-pack.test.mjs` + `content-w9-qa.test.mjs`）：**6 pass / 0 fail / 0 skip**；含数据动态计数测试（不硬编码 60/27；下限 ≥60/≥27 自动跟随至 100/40）、真实种子 validateLibRegistry ok、lint --no-seats、W9 QA-15/QA-18。
- `node --check`：`w9-20c.js`、`w9-regions.js`、`traditions/index.js`、`formation/w9.js`、`formation/index.js` 全过。
- **data 动态计数**：已核对 `content-w9-qa.test.mjs` 的 QA-15 为动态下限（`≥60`/`≥27`）并打印实际 100/40；`content-seat-pack.test.mjs` 共享库种子测试动态相等；`lint-content`/`coverage` 从 `validateLibRegistry`/`LIB_STATUS` 取数。**无需 data-dev 改硬编码**（我在落盘后已发消息同步最终 100/40；如 W9-data-qa 快照需更新，请 data-dev 以 W9-lib.md 为准）。
- **ID 碰撞扫描（W9 未挂接前预检）**：现有 canonical seats + 20c extension seats 共 140 个 pack 文件、120 个本地 `tradition.*` id（去重）；与本库 100 个 id 交集 **0**。W9 不做 pack 引用/挂接（W10 统一）；若 W10 引用本库 id，勿在 pack 内重复定义同 id（避免 `E-PACK-W44`）。
- 未跑完整 `npm run v8:test`（其他组 W9 并行；共享库相关测试与 lint 已通过；全量由 lead/data-dev 收尾）。
- **content-architect 交叉复核（W9-CONTENT-QA.md §7.1，末次实测）**：lint 全通过（共享库 **tradition 100 / formation_schema 40**、canonical 120/120、20c 20/20、节点 10/10）；`npm run v8:test` **306/306 pass 0 skip**（W9 扩充后 +1）；记录 traditions 60→100、formation 27→40、覆盖 20c 17/地区 23/formation 13、单条 0E0W、validateBag/Registry ok、LIB_STATUS 100/40、共享库测试 6/6、140 pack 本地 tradition id 与库交集 0、未新增 term registry（仍 36）。W9 不挂接；已列入 W10 建议：共享库挂接/条件键、term registry 扩展、新增条目来源逐条核验/史学审校。**该 QA 只做门禁/交叉引用，未独立逐条史学审校新增 53 条**（我亦未逐页校核原典/页码；见 §6 边界）。
- **data-dev 最终复核（W9，实测）**：`LIB_STATUS={ok:true,traditions:100,formation:40,missing:[],loadErrors:[]}`、`LIB_TRADITION_LIST.length=100`/`LIB_FORMATION_LIST.length=40`、`validateLibRegistry()` ok；全量 **306/306 pass 0 fail 0 skip**；`lint --require-seats --require-areas --quiet` exit 0（`PASS 共享库种子（W2）：tradition 100，formation_schema 40`；数据 QA 行“共享库 tradition 100 / formation_schema 40（动态）”）；`coverage --strict-areas --strict-seats` exit 0；`content-w9-qa` 21/21（QA-15 自动打印 100/40）。`W9-data-qa.md` 已按 100/40 更新（§0/§1.5/§5/§6/§8；注明 W2 种子 60/27 为下限、W9 新增 w9-20c 17 + w9-regions 23 / w9 formation 13、未做 packs 挂接→W10、id 交集 0 引自 W9-lib.md）。本 QA 全动态无需改断言，共享库侧无待办。

## 6. 与既有共享库/W10 的关系与边界

- **保留既有语义**：W2 36 条、W5 24 条 tradition 与 W2 17、W5 10 formation **未改任何一条**；只在 `index.js` 追加合并。ID 唯一（100/40）；ID 与本库既有不冲突、与 20c 扩展/席包本地 traditions 命名空间不冲突（本W9未做挂接，W10 会检查 `E-PACK-W44`）。
- **不是固定家族/非配额**：没有 `universal_family_id`、支持度、组织度 0–4、salience 总分、每文明 4–6 家族；这些都是长期资源/形成语法，按条件与证据生成（W10 挂接后由 `canGenerateCurrent`/`resolveCondition` 使用）。
- **W10 挂接**：本 W9 **不强制 packs 引用**；建议 W10 将 20c 席/未来席位选择性引用 `tradition.20c.*`、`formation.modern.*`/`formation.global.*`/`formation.political.*`/`formation.colonial.*`，并把新条件键并入 `objects.conditions`/facts（或与已有键合并）；`linked_currents` 仍可留空/按席回填；不要求一次性全挂。
- **边界/未做**：非全量（100 traditions / 40 formation 仍是种子级；远非 700–1000/全时段全区域）；W9 未新增 term registry 条目（concepts 只用已注册 36 term_id；20c 具体词在 local_name/texts/notes；若需 20c 术语注册表扩展，W10+ 与 content/data 另做）；未逐页校核原典/页码（来源为真实书目方向，部分为综述/教材/争议著作，已在条目注）；未做 20c 各席挂接/引文核验；未改 canonical/core/ui/seats/tests/旧 v5；未改 `lib/index.js`/`loader.js`/`registry.js`；未改 W5-lib/W2-lib 历史快照。
- **内容中性**：全部条目为研究纲要式；殖民/战争/压迫/奴隶贸易/种族隔离/种族灭绝等只作背景条件/制度史与政治经济结构说明，不展开暴力细节；多行动者、多视角、争议并列；不写族群本质化/现实政治宣传；对 20c 争议人物/事件不做单一英雄/暴君/受害者叙事（如提普、希瓦吉、霍梅尼、墨索里尼、卡斯特罗、马蒂、曼德拉、恩克鲁玛等均置于条件/多视角框架）。
- **来源真实可查方向**：本批沿用已知学术书目与档案/文件方向（W2/W5 已列 + 本批新增）；未编造 URL/页码；如需 W10 外部核验，逐条按条目内 sources 书目核对版本/页码即可。
