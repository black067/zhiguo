# W2 共享库种子：长期思想资源（traditions）与思潮形成语法（formation）

> 任务：tree-ef5a0748c9b18842 / w2-shared-lib（v7-hist-modes）  
> 范围：**W2 种子库**，不是 700–1000 全量、不是可玩交付、不是“思潮家族清单”。W3+ 继续按区域—时代知识包扩充与史料校准。  
> 写入范围：`src/content/lib/traditions/*.js`、`src/content/lib/formation/index.js`、本文件。未改 seat packs、canonical、core、ui、旧 v5。

## 1. 落盘与导出形状

### 1.1 文件

| 文件 | 内容 |
|---|---|
| `src/content/lib/traditions/index.js` | 入口：合并、导出、`getTradition` 等；不依赖 packs/validate/core，避免循环依赖 |
| `src/content/lib/traditions/east-asia.js` | 东亚—东北亚—内亚 12 条 |
| `src/content/lib/traditions/asia-africa-oceania.js` | 南亚 4、东南亚 1、西亚—北非（含希伯来）5、非洲 2、大洋洲 1，共 13 条 |
| `src/content/lib/traditions/europe-americas.js` | 欧洲 7、中美洲 1、安第斯 1、北美 1、澳大利亚 1，共 11 条 |
| `src/content/lib/formation/index.js` | 17 个 formation_schema（形成语法种子） |

### 1.2 traditions 导出

```js
import {
  TRADITIONS,            // tradition[]，36 条（冻结数组）
  LIB_TRADITIONS,        // === TRADITIONS（供 data-dev loader/registry）
  TRADITION_BY_ID,       // { [id]: tradition }
  getTradition,          // getTradition(id) → tradition | null
  listTraditionIds,      // () => string[]
  default,               // TRADITIONS
} from './src/content/lib/traditions/index.js';
```

### 1.3 formation 导出

```js
import {
  FORMATION_SCHEMAS,      // formation_schema[]，17 条
  LIB_FORMATION,          // === FORMATION_SCHEMAS
  FORMATION_SCHEMA_BY_ID, // { [id]: formation_schema }
  getFormationSchema,     // getFormationSchema(id) → schema | null
  listFormationSchemaIds, // () => string[]
  default,                // FORMATION_SCHEMAS
} from './src/content/lib/formation/index.js';
```

- ID 约定：`tradition.<region-short>.<slug>`（如 `tradition.east-asia.ancestor-rites`、`tradition.west-asia.islamic-fiqh`）；`formation.<era>.<slug>`（如 `formation.early.temple-tribute-kingship`、`formation.modern.nation-print-school-army`）。
- 若 data-dev 的 loader 需要别的聚合名（如 `{ TRADITIONS, FORMATION_SCHEMAS }`），直接 `import` 这两个命名导出即可；别名已尽量兜底。

## 2. 与 seat pack / 引擎的接线

1. **seat pack 的 current 引用形成语法**：`current.derived_from.formation_schema_ref = 'formation....'`（`validateContent` 有 catalog 时会校验该 id 是否存在；若只校验单文件，建议 data-dev 把 `FORMATION_SCHEMAS` 并入 catalog）。
2. **引用长期资源**：`current.derived_from.tradition_refs[]`、`current.linked_traditions[]`、`program.tradition_refs[]`、`goal_cluster.genealogy.tradition_refs[]` 可写本库 tradition id；共享库的 `tradition` 本身 `linked_currents: []`（W2 避免独立校验悬空），可援引关系在 `notes` / `reinterpretation_evidence` 说明，W3 有当前思潮后再回填。
3. **引擎条件**：`formation.appears_if` 与 `cannot_if` 是**字符串 fact key**（见 §4）。`canGenerateCurrent` 用 `resolveCondition`：`state.conditionTable[key]` → 事实 key / statement → `state.flags[key]` → 谓词对象；数组按“全部满足”。  
   - `appears_if` 全部满足才生成；**未解析的条件按“不满足/不生成”处理**（保守；无证据不生成）。  
   - `cannot_if` 任一为真则阻止；未解析的 `cannot_if` 不触发。  
   - `scope.allowed_era_bands` / `allowed_regions` 供内容校验与生成期粗筛；区域为 canonical `OZ-01`…`OZ-13`。
4. **非固定家族/非配额**：不设 `universal_family_id`、`support_score`、组织度 0–4、salience 总分；没有“每文明 4–6 个”“每代生成 1–2 个”。`formation` 是**条件模式**，同一 schema 在不同时代×区域可以产出不同名称/不同载体，也可以不产生（`expected: blocked` 样本即反例）。
5. **本库不等于 seat pack 自带 traditions 的替代**：W2 允许 seat pack 自带 tradition/current；共享库用于复用与交叉引用。W3+ 迁移/扩展。

## 3. 字段说明（严格按 `schema/objects.js`）

### 3.1 `tradition`（长期思想资源/传统）

必填与写法（本库 36 条均满足）：

| 字段 | 本库写法 |
|---|---|
| `id` | `tradition.<region-short>.<slug>` |
| `local_name` | emic/历史命名（如“天命—德—民本传统”；避免“自由主义/民族主义/社会主义/现代人权/民主/世俗主义”等现代 B 类词作名） |
| `category` | 枚举：`religion`、`ritual_law`、`kinship_ethics`、`classics`、`philosophy`、`law`、`custom`、`foreign` |
| `provenance` | `{period, region, era_band, year_start}`；`era_band` 取起源档（B0…B5），`year_start` 为起源大致年份（史前/深时用 B0 起档 -10000；说明在 `period`） |
| `texts` | `{oral:[...], written:[...]}`；非文字传统 `written: []`、`oral` 有内容 |
| `symbols` | 关键词/象征/核心语汇（如 仁、义、天理、fiqh、dharma、mana） |
| `concepts` | **只列已注册 `term_id`**（`chkTermList` 在 catalog 校验时要求是 term 注册表成员）；emic 关键词放 `notes/texts/symbols`。W2 注册表仅含 `term.early.*`、`term.modern.*`、`term.c.*` 等，故多国传统 `concepts` 为 `[]` |
| `carriers` | ≥1 个担纲群体/个人类别（可字符串或 `{name, note}`） |
| `institutions` | ≥1 个机构/制度载体 |
| `status` | `{state, evidence}`：当下存续/口传/被官方收编/衰亡后复兴等 + 依据 |
| `reinterpretation_evidence` | ≥1 条：被后世重解/层累/分裂的具体证据（如 1313 年科举定朱注；或“旧约—塔木德—拉比注释”） |
| `translation_chain` | 数组；跨文明传播时写 `{chain_id, locale, original, translated, period:{start_year,...}, carriers:[...], note}`，否则 `[]` |
| `sources` | ≥1 条真实可查书目/文本（字符串）；W2 未逐页核验原典，W3/W6 可补 |
| `linked_currents` | W2 统一 `[]`（避免独立校验引用悬空）；可援引关系写入 `notes` |
| `misreadings` | 常见误读/不可直接等同的现代概念（如“天命≠神意预定”“民本≠民主”“fiqh≠成文法典”） |
| `reachability` | `{rarity: common/rare/high_threshold/counterfactual/never, basis}`；说明依赖哪些制度载体 |
| `notes` | 可用条件、不可用/反错置、可能援引的当下形态、反例/边界 |

> 说明：`tradition` 顶层没有 `available_if/forbidden_if` 字段；这些内容分别写进 `notes`（“可用条件/不可用/反错置”）、`reachability.basis`、`misreadings` 与 `reinterpretation_evidence`，不新增未知字段（否则 `E-STRUCT-001`）。

### 3.2 `formation_schema`（生成语法；非家族/非配额）

| 字段 | 本库写法 |
|---|---|
| `id` | `formation.<early/classical/medieval/early-modern/modern>.<slug>` |
| `scope` | `{allowed_era_bands:[B0..B5], allowed_regions:[OZ-xx,...]}`；所有 `test_samples` 的 band/region 均在其内 |
| `origin_cases` | ≥1 个真实案例对象：`{case, region, era_band, source, note}`；来源放这里（schema 无 `sources` 字段） |
| `required_concepts` | 概念门槛（只写已注册 `term_id`）：早期 `term.early.*`，现代 `term.modern.*` |
| `appears_if` | 字符串 fact key 数组，全部满足才可生成（见 §4） |
| `cannot_if` | 前现代条目：前现代不存在的现代条件（如 `individual_legal_subject`、`representative_institutions`、`political_parties`、`industrial_factory`、`print_or_public_discussion`）；**近现代条目一律 `[]`**（正常伴随条件不作阻断；否定与反例在 `forbidden_contexts`/`notes`） |
| `forbidden_contexts` | 硬性禁止：不能生成什么、不能用什么标签、不能用什么现代叙事（如“印刷→宗教改革”“工业化→民主/社会主义”） |
| `carrier_roles` | 担纲角色 ≥1（如 `lineage_elders`、`scholar_officials`、`ulema`、`printing_press` 的印刷商） |
| `institution_types` | 机构类型（书院/经学院/行会/工厂/议会等） |
| `channel_types` | 渠道（口传/铭文/印刷册子/报刊/议会请愿/罢工等） |
| `claim_slots` | 可能被主张/争议的 current claims 槽位：`authority, obligation, wealth_labor, family_gender, sacred_ritual, membership` 的子集 |
| `naming_policy` | 当时命名规则：用 emic 语汇、注明后设标签、借用须写翻译链；禁现代标签冒充自称 |
| `split_if` / `fuse_if` / `decline_if` | 条件数组（字符串条件描述；种子期用于内容/QA 说明，后续可映射具体谓词） |
| `anachronism_guard` | 该模式的反错置红线与“只在哪些条件同时具备时生成” |
| `test_samples` | ≥2 个不同时代×区域、≥1 个非欧：`{era_band, region, non_europe, expected: positive|partial|blocked, note}`；`blocked` 是**反例测试**（如 civic-republic 的奥斯曼城市、print-reformation 的晚明/奥斯曼） |
| `notes` | 不能产生什么、反例、来源一览 |

## 4. 条件键（fact key）词表

- 引擎按 `state.conditionTable[key]` / `state.facts[key]` / `state.flags[key]` / 谓词解析；**未解析 = appears_if 不满足（不生成）**。  
- 下列为 W2 种子用到的键；W3+ 由 seat packs/engine 的 `conditions`、facts、facts 或 `conditionTable` 提供。未列出的谓词可继续按 `canGenerateCurrent`/`resolveCondition` 约定扩展。

**早期/亲属—仪式**
`lineage_order`（亲属/谱系秩序）、`ancestor_ritual`（祖先祭祀）、`gift_exchange`（礼物/互惠交换）、`ritual_specialists`（仪式专家/萨满/祭司）、`local_custom`（地方习惯）、`kinship_obligation`、`kinship_order`、`cosmology_myth`、`community_councils`、`lineage_organization`、`oral_tradition`、`land_tenure`（土地/地域关系）
**早期国家**
`grain_surplus`（农业剩余/仓储）、`temple_or_shrine`、`tribute_redistribution`（贡赋—再分配）、`warfare`、`scribes_or_record_keeping`、`irrigation_or_water_control`、`ritual_kingship`、`social_stratification`
**古典/中世纪**
`classical_texts`、`scholar_officials`、`court_administration`、`reform_officials`、`religious_texts_or_custom`、`religious_teachers`、`religious_scholars`、`temple_or_shrine`、`royal_patronage`、`monastic_or_sramana`、`temple_economy`、`regional_language`、`trade_network`、`urban_notables`、`tribal_or_urban_council`、`tribal_notables`、`urban_courts`、`madrasa_or_waqf`、`military_elite`、`city_states`、`urban_assembly`、`citizenship`、`civic_republic`、`steppe_pastoralism`、`clan_confederation`、`war_leadership`、`caravan_trade`、`church_courts`、`universities`、`lordship_vassalage`、`manor`、`estate_court`、`warrior_aristocracy`、`oaths`、`urban_autonomy`、`city_council`
**早期现代/现代**
`printing_press`、`urbanization`、`prince_or_city_protection`、`church_crisis`、`long_distance_trade`、`merchant_capital`、`guild_organization`、`credit_instruments`、`commercial_city`、`merchant_law`、`natural_law_texts`、`legal_scholars`、`printing_press`、`representative_institutions`、`separation_of_state_church_or_lordly_power`、`commercial_cities_literate_network`、`print_or_public_discussion`、`individual_legal_subject`、`contract_market`、`reformation_or_enlightenment`、`mass_newspapers`、`public_education`、`railways`、`railway_or_telegraph`、`public_assembly_or_public_forum`、`industrial_factory`、`wage_labor`、`labor_unions`、`political_parties`、`mass_conscription`、`conscription`、`standard_language`、`mass_or_periodical_press`、`literate_public`、`salons_or_academies`、`religious_crisis`、`plantation_slavery`、`abolition_movement`、`religious_philanthropy`、`print_publicity`、`womens_education`、`women_networks`、`fiscal_crisis`、`military_defeat`、`food_crisis`、`colonial_extraction`、`external_pressure`、`anti_colonial_elite`、`suffrage_movement`

> 标注：fixture 已验证的键：`lineage_order, ancestor_ritual, gift_exchange, local_custom, ritual_specialists, classical_texts, scholar_officials, court_administration, print_or_public_discussion, individual_legal_subject, contract_market, representative_institutions, separation_of_state_church_or_lordly_power, commercial_cities_literate_network, reformation_or_enlightenment` 等。W2 新增键由本期 content/引擎按需接入 `conditionTable`；接入前不会误生成（未解析=不满足）。

## 5. traditions 总表（36 条，W2 种子）

| id | local_name | 起源档 / period | region |
|---|---|---|---|
| `tradition.east-asia.ancestor-rites` | 祖先祭祀—谱系传统 | B1 / 晚商—清（溯源新石器；卜辞—三礼—祠堂） | OZ-01 东亚核心 |
| `tradition.east-asia.tianming-minben` | 天命—德—民本传统 | B1 / 西周—清（《尚书》—《孟子》—董仲舒—宋明—晚清） | OZ-01 东亚核心 |
| `tradition.east-asia.li-rites` | 礼—礼法传统 | B1 / 西周—清（三礼—汉唐礼制—宋明家礼） | OZ-01 东亚核心 |
| `tradition.east-asia.ru-classics` | 儒家经学传统 | B2 / 春秋末—清（孔孟—汉唐注疏—宋明—清朴学） | OZ-01 东亚核心 |
| `tradition.east-asia.daode` | 道家—黄老传统 | B2 / 战国—清（《老子》《庄子》—黄老—道教—宋明理学吸收） | OZ-01 东亚核心 |
| `tradition.east-asia.fa-bureaucracy` | 法家—律令官僚传统 | B2 / 战国—清（李悝、商鞅—韩非—秦汉律令—明清律例） | OZ-01 东亚核心 |
| `tradition.east-asia.song-ming-lixue` | 宋明理学—书院传统 | B3 / 北宋—清（周敦颐、二程、朱熹—陆王—朝鲜/日本性理学） | OZ-01 东亚核心 / OZ-02 东北亚 |
| `tradition.east-asia.keju-jingxue` | 科举—经学仕进传统 | B3 / 隋唐—1905 | OZ-01 东亚核心 / OZ-02 东北亚 |
| `tradition.northeast-asia.shinto-kokutai` | 记纪神话—神道—神社传统 | B3 / 奈良—近世—明治 | OZ-02 东北亚（日本列岛） |
| `tradition.northeast-asia.joseon-seongnihak` | 朝鲜性理学—士林传统 | B3 / 高丽末—朝鲜 | OZ-02 东北亚（朝鲜半岛） |
| `tradition.inner-asia.tengri-shamanism` | 腾格里—萨满传统 | B1 / 青铜时代—近世 | OZ-03 内亚—草原—青藏 |
| `tradition.inner-asia.steppe-customary-law` | 草原习惯法—札撒—忽里台传统 | B3 / 蒙古帝国—清 | OZ-03 内亚—草原—青藏 |
| `tradition.south-asia.vedic-brahmanical` | 吠陀—婆罗门祭仪传统 | B1 / 吠陀时代—近世 | OZ-04 南亚 |
| `tradition.south-asia.dharma-shastra` | 法论—dharma—瓦尔纳秩序传统 | B2 / 约前2世纪—近世 | OZ-04 南亚 |
| `tradition.south-asia.sramana` | 沙门—佛教—耆那教传统 | B2 / 约前6世纪—近世 | OZ-04 南亚 |
| `tradition.south-asia.bhakti` | 巴克提虔信传统 | B3 / 约6—7世纪—近世 | OZ-04 南亚 |
| `tradition.southeast-asia.devaraja` | 神王—佛教王权传统 | B3 / 约5—15世纪 | OZ-05 东南亚 |
| `tradition.west-asia.islamic-fiqh` | 伊斯兰法学—乌里玛传统 | B3 / 7世纪—近世 | OZ-06 西亚—北非 |
| `tradition.west-asia.khilafa-shura` | 哈里发—协商—王镜传统 | B3 / 632—近世 | OZ-06 西亚—北非 |
| `tradition.west-asia.sufism` | 苏菲—塔里卡传统 | B3 / 8—9世纪—近世 | OZ-06 西亚—北非 |
| `tradition.west-asia.falsafa` | 希腊哲学—阿拉伯 falsafa 传统 | B3 / 8—13世纪 | OZ-06 西亚—北非 |
| `tradition.west-asia.hebrew-prophetic` | 希伯来托拉—先知传统 | B2 / 约前10世纪—近世 | OZ-06 西亚—北非 |
| `tradition.africa.akan-ancestral-chieftaincy` | 阿坎—阿散蒂祖先—神祇—金凳传统 | B4 / 约15—19世纪 | OZ-08 撒哈拉以南非洲 |
| `tradition.africa.sahel-islamic-learning` | 萨赫勒伊斯兰学术—商路传统 | B3 / 约11—19世纪 | OZ-08 撒哈拉以南非洲 |
| `tradition.oceania.mana-tapu` | 波利尼西亚 mana—tapu—酋长传统 | B3 / 约13世纪—19世纪 | OZ-13 波利尼西亚—密克罗尼西亚 |
| `tradition.europe.church-canon` | 教会法—教皇—主教传统 | B3 / 古代晚期—近代早期 | OZ-07 欧洲—地中海 / OZ-06 西亚—北非 |
| `tradition.europe.lord-vassal-knight` | 领主—封臣—骑士—庄园习惯传统 | B3 / 约9—15世纪 | OZ-07 欧洲—地中海 |
| `tradition.europe.civic-republic` | 公民共和—城市自治传统 | B3 / 约12—18世纪 | OZ-07 欧洲—地中海 |
| `tradition.europe.natural-law` | 自然法—万民法传统 | B2 / 古典—近代早期 | OZ-07 欧洲—地中海 |
| `tradition.europe.merchant-contract` | 商业契约—商人法传统 | B3 / 约11—16世纪 | OZ-07 欧洲—地中海 |
| `tradition.europe.reformation-bible` | 圣经—因信称义—教会改革传统 | B4 / 15—17世纪 | OZ-07 欧洲—地中海 |
| `tradition.europe.enlightenment` | 启蒙—公共论说传统 | B4 / 17世纪末—18世纪末 | OZ-07 欧洲—地中海 |
| `tradition.mesoamerica.cosmovision-calendar` | 中美洲宇宙观—历法—祭祀传统 | B2 / 约前1500—16世纪 | OZ-10 中美洲 |
| `tradition.andes.ayni` | 安第斯互惠—ayni—祖先—地灵传统 | B2 / 约前1000—16世纪 | OZ-11 安第斯—南美 |
| `tradition.north-america.wampum` | 东北林区贝壳珠—大法—长老议事传统 | B3 / 约15—18世纪 | OZ-09 北美洲 |
| `tradition.australia.dreaming` | 澳洲原住民梦创—土地—亲属法传统 | B0 / 深时—1788 | OZ-12 澳大利亚—美拉尼西亚 |

**覆盖提示**：36 条覆盖东亚/东北亚/内亚/南亚/东南亚/西亚—北非/非洲/欧洲—地中海/中美洲/安第斯/北美/澳大利亚/波利尼西亚；时代从 B0 到 B4，B5 的现代“主义”不写成 tradition（它们是 current，由 formation 生成）；现代资源（自然法、启蒙等）只到其历史形态为止。W3+ 再补撒哈拉以南更多地区、北极/西伯利亚、美拉尼西亚/密克罗尼西亚、东南亚岛屿更多传统等。

## 6. formation 总表（17 条，W2 种子）

| id | 年代档 | 区域 | appears_if | cannot_if | test_samples（era region:expected） |
|---|---|---|---|---|---|
| `formation.early.ancestral-reciprocity-order` | B0,B1,B2 | OZ-01,06,08,09,10,11,12,13 | lineage_order, ancestor_ritual, gift_exchange, ritual_specialists | print_or_public_discussion, individual_legal_subject, representative_institutions | B0 OZ-12:positive；B1 OZ-01:positive；B1 OZ-06:positive；B2 OZ-11:positive |
| `formation.early.temple-tribute-kingship` | B1,B2 | OZ-01,04,06,10,11 | grain_surplus, temple_or_shrine, tribute_redistribution, ritual_specialists | print_or_public_discussion, individual_legal_subject, representative_institutions | B1 OZ-06:positive；B1 OZ-01:positive；B2 OZ-10:positive；B2 OZ-11:partial |
| `formation.classical.ritual-scholar-reform` | B2,B3,B4 | OZ-01,OZ-02 | classical_texts, scholar_officials, court_administration | individual_legal_subject, representative_institutions, political_parties | B2 OZ-01:positive；B3 OZ-01:positive；B4 OZ-02:positive |
| `formation.classical.kingly-dharma-sramana` | B2,B3,B4 | OZ-04,OZ-05 | religious_texts_or_custom, religious_teachers, temple_or_shrine, royal_patronage | individual_legal_subject, representative_institutions, political_parties | B2 OZ-04:positive；B3 OZ-04:positive；B3 OZ-05:positive |
| `formation.classical.civic-republic` | B2,B3,B4 | OZ-07,OZ-06 | city_states, urban_assembly, citizenship | political_parties, industrial_factory | B2 OZ-07:positive；B3 OZ-07:positive；B4 OZ-07:positive；B4 OZ-06:blocked |
| `formation.medieval.scripture-jurists-caliphate` | B3,B4 | OZ-06,OZ-04,OZ-05,OZ-08 | religious_texts_or_custom, religious_scholars, urban_courts, madrasa_or_waqf | representative_institutions, political_parties, industrial_factory | B3 OZ-06:positive；B4 OZ-06:positive；B3 OZ-04:positive；B4 OZ-05:partial；B4 OZ-08:partial |
| `formation.medieval.church-canon-lordship` | B3,B4 | OZ-07,OZ-06 | religious_texts_or_custom, religious_scholars, church_courts, universities | political_parties, industrial_factory | B3 OZ-07:positive；B4 OZ-07:positive；B4 OZ-06:partial |
| `formation.medieval.steppe-khan-charisma` | B3,B4 | OZ-03,OZ-02 | steppe_pastoralism, clan_confederation, war_leadership, caravan_trade | print_or_public_discussion, individual_legal_subject, industrial_factory | B3 OZ-03:positive；B4 OZ-02:partial；B4 OZ-03:partial |
| `formation.medieval.sufi-bhakti-saint` | B3,B4 | OZ-04,OZ-05,OZ-06,OZ-08 | religious_teachers, temple_or_shrine, trade_network, religious_texts_or_custom | representative_institutions, political_parties, industrial_factory | B3 OZ-06:positive；B3 OZ-04:positive；B4 OZ-05:positive；B4 OZ-08:partial |
| `formation.early-modern.print-reformation` | B4 | OZ-07,OZ-01,OZ-06 | printing_press, urbanization, religious_texts_or_custom, religious_scholars, prince_or_city_protection, church_crisis | — | B4 OZ-07:positive；B4 OZ-01:blocked；B4 OZ-06:blocked |
| `formation.early-modern.merchant-civic-republic` | B3,B4,B5 | OZ-07,OZ-06,OZ-05 | long_distance_trade, merchant_capital, guild_organization, credit_instruments, urban_autonomy | — | B3 OZ-07:positive；B4 OZ-07:positive；B4 OZ-06:blocked；B4 OZ-05:blocked |
| `formation.early-modern.natural-law-rights` | B4,B5 | OZ-07,OZ-06,OZ-01,OZ-02,OZ-04 | natural_law_texts, universities, printing_press, representative_institutions, commercial_cities_literate_network | — | B5 OZ-07:positive；B5 OZ-06:positive；B5 OZ-01:positive；B5 OZ-02:positive |
| `formation.modern.industrial-labour-movement` | B5 | OZ-07,OZ-06,OZ-02,OZ-01 | industrial_factory, railways, wage_labor, urbanization, mass_newspapers | — | B5 OZ-07:positive；B5 OZ-06:partial；B5 OZ-02:partial；B5 OZ-01:partial |
| `formation.modern.nation-print-school-army` | B5 | OZ-07,OZ-06,OZ-01,OZ-02,OZ-04 | mass_newspapers, public_education, railways, mass_conscription, standard_language | — | B5 OZ-07:positive；B5 OZ-02:positive；B5 OZ-01:positive；B5 OZ-04:positive；B5 OZ-06:partial |
| `formation.modern.anti-slavery-emancipation` | B4,B5 | OZ-07,OZ-09,OZ-11,OZ-08,OZ-06 | plantation_slavery, abolition_movement, religious_philanthropy, print_publicity | — | B4 OZ-07:positive；B4 OZ-09:positive；B5 OZ-09:positive；B5 OZ-11:positive；B5 OZ-08:partial |
| `formation.modern.womens-education-participation` | B5 | OZ-07,OZ-01,OZ-02,OZ-04,OZ-06 | womens_education, women_networks, urbanization, mass_newspapers, wage_labor | — | B5 OZ-07:positive；B5 OZ-01:positive；B5 OZ-02:positive；B5 OZ-04:positive；B5 OZ-06:partial |
| `formation.modern.revolutionary-citizenship` | B5 | OZ-07,OZ-01,OZ-06,OZ-02,OZ-09 | fiscal_crisis, military_defeat, food_crisis, print_or_public_discussion | — | B5 OZ-07:positive；B5 OZ-09:positive；B5 OZ-01:positive；B5 OZ-06:positive |

**反例要点**（每条 `test_samples` + `notes` 中有更详细说明）：
- 早期模式：有祖先祭祀/神庙/正法，不等于现代自由主义、民族主义、社会主义、现代人权；`maʿat/天命/德/dharma` 不能直接读作现代法律/人权/民主。
- `civic-republic`：奥斯曼/马穆鲁克城市 `blocked`（行会、商人、宗教社群≠公民共和国）；雅典 dēmokratia 排除妇女/外邦人/奴隶。
- `scripture-jurists-caliphate`：fiqh≠现代法典；shūrā≠议会；苏丹令/地方习俗与沙里亚并存。
- `print-reformation`：晚明商业印刷、奥斯曼印刷所均 `blocked`；印刷不是宗教改革的充分原因（Eisenstein/Pettegree）。
- `merchant-civic-republic`：奥斯曼/东南亚港口城市为 `blocked`；行会/商人法≠资本主义/自由市场。
- `natural-law-rights`：自然法≠现代人权/民主；晚清/明治/奥斯曼须写翻译链与本土化（“民权/公法/万国公法”“shūrā/正义”），不能当纯移植。
- `industrial-labour-movement`：英/德/俄/日/奥斯曼路径不同；工业化不自动产生民主/社会主义；奥斯曼/日本为 `partial`。
- `nation-print-school-army`：前现代“族类/乡土/王国/天下/教团/臣民”不得叫“民族主义”。
- `anti-slavery-emancipation`：废奴不是人道自动进步；殖民废奴与强制劳工/种族主义并存（OZ-08 `partial`）。
- `womens-education-participation`：古代无女权主义；“良妻贤母”与参权论不同（明治等）。
- `revolutionary-citizenship`：革命不自动产生民主/自由；法国恐怖/复辟、海地奴隶起义、俄国革命、1908 青年土耳其均非“民主巩固”；不得把改朝换代/民变直接叫“革命”。

## 7. 反时代错置与禁用清单（本库硬线）

- **负清单**：自由主义、民族主义、社会主义、现代人权、阶级、世俗主义、公民社会、意识形态、公共舆论/政党 等不得作史前/古代/中世纪 current 的 emic 名；当时话语分别用：自由/自治/特权/豁免/礼法/德/道/仁/法/正义/公民/共和；族类/王国/天下/教团/乡土/臣民；均田/公田/共有/济贫/互助；礼/法/正义/特权/豁免/自然法/ius；等级/种姓/行会/士绅/农民；王权/教权/教会改革/政教关系/正统/异端；清议/朝议/乡论/布告/请愿/朋党/学派/教团/派系。
- **禁止**：`universal_family_id`、`support_score`、组织度 0–4、`salience` 总分、每文明 4–6 个家族/配额；A 类词（原始人/野蛮人/文明等级等）作标签；“前自由主义/前民族主义/proto-…”预告；把现代范畴（经济/宗教/意识形态/阶级/民族/公民社会）无中介套进古代。
- **禁止“印刷自动→宗教改革”“工业化自动→民主/社会主义”“现代化自动→世俗化/自由化”“商业化自动→资本主义”**。
- **传统可死、可复兴、可被误读**：如“儒学”被王安石/司马光/道学/晚清不同阵营援引；“圣经”被路德与天主教双方援引；fiqh 被苏丹与乌里玛援引；`misreadings` 字段记录常见误读。
- **载体/机构/渠道优先于名称**：无 carrier/机构/渠道 不生成；生成须有 `recent_evidence`（见 current schema）。
- **数据库**：`tradition.concepts`/`formation.required_concepts` 只列 `term_id`；`tradition.linked_currents` 在 W2 为 `[]`；`formation` 无 `sources` 字段（来源在 `origin_cases`/`notes`）。
- **不写现代意识形态为 tradition**：本库最晚到 B4 的启蒙/宗教改革/自然法等**历史形态**；自由主义/社会主义/民族主义/女权主义等是 B5 current，由对应 formation + 条件 + 证据生成，不是本库常驻条目。

## 8. 校验（已跑，可复跑）

```bash
# 在 projects/games/zhiguo 下（package.json type=module）
node --input-type=module -e "import {validateContent,validateBag} from './v8/src/content/validate.js'; import {TRADITIONS} from './v8/src/content/lib/traditions/index.js'; import {FORMATION_SCHEMAS} from './v8/src/content/lib/formation/index.js'; const items=[...TRADITIONS.map(t=>({type:'tradition',data:t})),...FORMATION_SCHEMAS.map(f=>({type:'formation_schema',data:f}))]; let e=0,w=0; for(const t of TRADITIONS){const r=validateContent(t,{type:'tradition'}); e+=r.errors.length; w+=r.warnings.length;} for(const f of FORMATION_SCHEMAS){const r=validateContent(f,{type:'formation_schema'}); e+=r.errors.length; w+=r.warnings.length;} const b=validateBag(items); console.log(JSON.stringify({traditions:TRADITIONS.length,formations:FORMATION_SCHEMAS.length,singleErrors:e,warnings:w,bagOk:b.ok,bagErrors:b.errors.length})); if(e||!b.ok) process.exit(1);"
```

**W2 本轮结果（2026-12-31）**：`traditions=36, formations=17, singleErrors=0, warnings=0, bagOk=true, bagErrors=0`。  
- `validateBag` 使用自动 catalog（含 `termRegistry`）：`tradition.concepts` 与 `formation.required_concepts` 的 term 引用全部解析；tradition 无悬空 `linked_currents`。  
- **data-dev 集成已验**：`src/content/lib/index.js` 的 `LIB_STATUS = {ok:true, traditions:36, formation:17, missing:[], loadErrors:[]}`；`validateLibRegistry()` ok、0 warning；`node --test --test-isolation=none v8/tests/content-seat-pack.test.mjs` 14 pass / 1 skip（skip 为 W2 必选试点包尚未齐全，不是共享库）；`node v8/tools/lint-content.mjs --quiet` 全 PASS（含“共享库种子（W2）：tradition 36，formation_schema 17”）。  
- 说明：`canGenerateCurrent`（五步闸）是 current 生成期校验；本库 formation 的 `appears_if/cannot_if` 是它的条件模式，W2 的 engine 只需按 `resolveCondition` 读 fact key。未跑完整 `v8:test`（不属本任务，且其他成员并行改动）。

## 9. 与 v8.1 研究稿的关系

- 直接依据 `temp/zhiguo-v8-design/ideas-context-v81.md`：两层区分（长期思想资源 vs 当下思潮/运动）、生成逻辑（经验/利益/危机 × 传统/识字/传播/外部接触 → 问题与旧语汇 → 载体/机构 → 诉求/文本/行动 → 命名/组织化/传播/分裂/压制 → 成败/潜伏）、四重校验（名称/语义、制度/载体、物质/法律关系、谱系/证据）、自由主义条件（争议性“家族相似”条件组）、9 个跨时代例子、负清单+当时话语、不宜游戏化的清单。
- formation 的 `appears_if` 把“条件”拆成可检验 fact key；`forbidden_contexts`/`anachronism_guard` 对应四重校验的硬线；`test_samples` 的 `blocked`/`partial` 对应“不是菜单/反例”。

## 10. 未做/边界（W2 如实说明）

- 未做全量 700–1000 traditions；未做 current_idea/program 种子库（W2 由各 seat pack 写 current/program；本库只给 tradition 与 formation 语法）。
- 未给每条 tradition 附页码/原文校勘；W3+ 与 W6 外部核验补。
- 未把全部 condition keys 接入 engine 的 conditionTable；这属于 seat packs/engine-dev。未解析条件不会误生成。
- `tradition.linked_currents` 待 W3+ 当前思潮落盘后回填；W2 可援引关系在 `notes`/`reinterpretation_evidence`。
- `concepts` 受 term registry 规模限制，多国传统为 `[]`；emic 关键词在 `symbols`/`texts`/`notes`。若 data-dev 希望 `concepts` 支持自由 emic 词，需要与 content-architect 调整 `chkTermList` 口径；本库不擅自放宽校验。
- 17 个 formation 不是“完整生成语法”：只覆盖试点相关的主要历史情境；W3+ 按区域—时代知识包补（如更多的撒哈拉以南、太平洋、北极、内陆非洲、东南亚岛屿、工业/后发路径变体）。
- 本库不替代 world-architect 的覆盖矩阵与 regional-historian 的审核；区域/时代标注是种子级，待他们校准。
- 未改任何其他文件/仓库组；仅上述 4 个数据文件 + 本文档。
