// 《执国》v8.1 W0 术语注册表（最小可跑集）。
// 不是完整术语库：W0 只登记反时代错置 lint 与 `can_generate_current` 五步闸所需的种子条目。
// 字段对齐 content-architecture-v81 §2.4 `term`：
//   term_id / display_term / misuse_class / first_plausible_period / applicable_regions /
//   required_conditions / required_carriers_institutions / forbidden_contexts / replacement_terms /
//   translation_chain / evidence_refs  (+ kind / aliases / modern_gloss / notes)
//
// misuse_class:
//   A = 绝对误用（禁作任何人称标签；只在史料批判/研究语境被引用，不进 emic 文本）
//   B = 条件门控（provenance 年份到了 + required_conditions + carriers 齐备才可作名称/标签）
//   C = 词义转换/须改具体词（作标签时只给 warning，建议替换为具体制度/关系词）
//
// 重要：本注册表是 lint 的“门”，不是史实正文；条目只记录最早可考语境与门控条件，
// 来源是研究性指路（出版信息可被后续史料审校替换），W0 不做完整史料审校。

export const TERM_REGISTRY_VERSION = '0.1.0-w0';
export const TERM_MISUSE_CLASSES = ['A', 'B', 'C'];
export const TERM_KINDS = ['concept', 'institution', 'name', 'technology'];

// ---------------------------------------------------------------------------
// UI 可复用常量（v8-ui-dev 可只读引用；数据层不依赖 UI）
// ---------------------------------------------------------------------------
export const UI_FORBIDDEN_DISPLAY_TERMS = Object.freeze([
  '支持度', '支持率', '组织度', '文明等级', '文明程度', '现代化指数', '研究进度',
  '总分', '得分', '排名', '排行榜', '进度条', '未解锁', '解锁', '难度档', 'DLC',
]);
export const UI_FORBIDDEN_FIELDS = Object.freeze([
  'support_score', 'organization_score', 'tier', 'unlock', 'unlocks', 'effects',
  'add_numeric_effect', 'development_level', 'organization_level', 'support_rate',
  'support_pct', 'rank', 'ranking', 'progress', 'progress_pct',
]);

// ---------------------------------------------------------------------------
// 术语条目
// ---------------------------------------------------------------------------
const E = (id, label) => ({ id, label });

/** B 类现代范畴（早档禁作标签；年份/条件/载体三者齐备才可生成） */
const MODERN_B = [
  {
    term_id: 'term.modern.liberalism',
    display_term: '自由主义',
    aliases: ['自由派'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以个体法律主体、权利与代议政治为核心的近代政治思潮（今语注）',
    first_plausible_period: { start_year: 1812, label: '19 世纪初：Spanish liberales 1812；英国自由党 1859' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'individual_legal_subject', 'contract_market', 'print_or_public_discussion',
      'representative_institutions', 'separation_of_state_church_or_lordly_power',
      'commercial_cities_literate_network', 'reformation_or_enlightenment',
    ],
    required_carriers_institutions: [
      'bourgeois_publicists', 'lawyers_publishers_network', 'representative_assembly',
      'commercial_city_publics',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体诉求的当地称呼（变法、民权、议会、自治、权利等本地译词与自称）'],
    translation_chain: [
      { chain_id: 'zh-late-qing', locale: 'zh-Hans', original: 'liberalism', translated: '自由 / 民权', period: { start_year: 1895 }, carriers: ['严复（1890s）等译介者', '时务报/新民丛报一类报刊'], note: '晚清士人引入并重解，非直接移植' },
      { chain_id: 'ja-meiji', locale: 'ja', original: 'liberalism', translated: '自由 / 民権', period: { start_year: 1874 }, carriers: ['明治自由民权运动', '板垣退助等'], note: '自由民权运动与议会请愿' },
      { chain_id: 'ota-young-ottoman', locale: 'ota', original: 'liberalism', translated: 'hürriyet / 自由', period: { start_year: 1865 }, carriers: ['青年奥斯曼人', '报刊'], note: '19 世纪 60 年代奥斯曼报刊与宪政讨论' },
    ],
    evidence_refs: [
      E('ref:liberalism:spanish-1812', 'Spanish Constitution of 1812 / liberales（研究性指路）'),
      E('ref:liberalism:uk-1859', '英国自由党成立 1859（研究性指路）'),
      E('ref:liberalism:yanfu-1890s', '严复译介与晚清“自由”“民权”话语（研究性指路）'),
    ],
    notes: 'B 类门控；无载体/条件不得生成。晚清、明治、奥斯曼等须带 translation_chain 与具体载体（E-ANACHRON-007 防改名绕过）。',
  },
  {
    term_id: 'term.modern.nationalism',
    display_term: '民族主义',
    aliases: ['民族国家主义'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以“民族”为政治共同体单位的大众政治思潮（今语注）',
    first_plausible_period: { start_year: 1789, label: '18 世纪末—19 世纪大众民族主义' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'print_or_public_discussion', 'vernacular_print_or_mass_education', 'urban_publics',
      'state_bureaucracy_or_centralizing_state', 'national_imagined_community',
    ],
    required_carriers_institutions: [
      'vernacular_press', 'national_movement_intellectuals', 'public_assembly_or_party',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体政治共同体的自称（邦、国、朝、部、族、教团、城邦等）与具体王朝/政体名'],
    translation_chain: [
      { chain_id: 'zh-nation', locale: 'zh-Hans', original: 'nation / nationalism', translated: '民族 / 民族主义', period: { start_year: 1895 }, carriers: ['晚清报刊与译介者', '梁启超等'], note: '20 世纪初经日译引入并重解' },
    ],
    evidence_refs: [
      E('ref:nationalism:hobsbawm', 'Eric Hobsbawm, Nations and Nationalism since 1780（研究性指路）'),
      E('ref:nationalism:anderson', 'Benedict Anderson, Imagined Communities（研究性指路）'),
    ],
    notes: 'B 类；不得把“民族”概念回填进王朝/部族/城邦语汇，禁止“前民族主义”式预告。',
  },
  {
    term_id: 'term.modern.socialism',
    display_term: '社会主义',
    aliases: ['共产主义', '社会主义/共产主义'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以劳动阶级解放/公有制/平等为目标的近代思潮与运动（今语注）',
    first_plausible_period: { start_year: 1820, label: '1820s–1840s；1848《共产党宣言》' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'industrial_capitalism', 'wage_labour_experience', 'workers_associations',
      'print_or_public_discussion', 'labour_party_or_union',
    ],
    required_carriers_institutions: [
      'worker_associations', 'labour_press', 'socialist_parties', 'trade_unions',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体共财/互助/均分/减租/抗税/工价诉求的当地称呼'],
    translation_chain: [
      { chain_id: 'zh-socialism', locale: 'zh-Hans', original: 'socialism', translated: '社会主义 / 共产主义', period: { start_year: 1899 }, carriers: ['《万国公报》等报刊', '晚清译介者'], note: '19 世纪末—20 世纪初经日译引入；与无政府主义、民生主义竞合' },
      { chain_id: 'ja-socialism', locale: 'ja', original: 'socialism', translated: '社会主義', period: { start_year: 1878 }, carriers: ['明治报刊', '社会主义研究会'], note: '明治后期' },
    ],
    evidence_refs: [
      E('ref:socialism:manifesto-1848', '《共产党宣言》1848（研究性指路）'),
      E('ref:socialism:early-1820s', '1820 年代英国欧文主义者/法国圣西门、傅立叶学派（研究性指路）'),
    ],
    notes: 'B 类；早期社会的均分/共财/互助不得加“社会主义”标签或“前社会主义”预告。',
  },
  {
    term_id: 'term.modern.human-rights',
    display_term: '现代人权',
    aliases: ['人权', 'human rights'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以个体普遍权利为规范基础的政治法律话语（今语注）',
    first_plausible_period: { start_year: 1776, label: '18 世纪起：1776/1789 权利宣言' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'individual_legal_subject', 'natural_rights_discourse', 'print_or_public_discussion',
      'representative_institutions', 'constitutional_state',
    ],
    required_carriers_institutions: [
      'revolutionary_assemblies', 'rights_declaration_pamphlets', 'courts_and_publicists',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体身份/团体/阶层所主张的正当性（应得、豁免、保护、礼法、习惯、神法）'],
    translation_chain: [
      { chain_id: 'zh-rights', locale: 'zh-Hans', original: 'rights / human rights', translated: '权利 / 人权', period: { start_year: 1864 }, carriers: ['丁韪良译《万国公法》等', '晚清报刊'], note: '19 世纪后期经国际法与译介进入；后经五四等重解' },
    ],
    evidence_refs: [
      E('ref:rights:1776', 'Virginia Declaration of Rights 1776；Déclaration des droits de l’homme 1789（研究性指路）'),
      E('ref:rights:research', 'Lynn Hunt, Inventing Human Rights（研究性指路）'),
    ],
    notes: 'B 类；“自然法/天理/礼法/神法”等独立生成，不用现代人权预告。',
  },
  {
    term_id: 'term.modern.civil-society',
    display_term: '公民社会',
    aliases: ['市民社会', '公共领域', '舆论'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '独立于国家的结社、报刊与公共讨论领域（今语注）',
    first_plausible_period: { start_year: 1780, label: '18–19 世纪公共领域/公民社会' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'print_press_publications', 'voluntary_associations', 'salons_or_clubs',
      'parliament_or_public_forum', 'urban_publics',
    ],
    required_carriers_institutions: [
      'press', 'voluntary_associations', 'salons_clubs', 'parliament_or_public_forum',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体结社/讲会/书院/行会/教团/村社议事/会馆/善会/公共舆论场所的当地称呼'],
    translation_chain: [
      { chain_id: 'zh-civil-society', locale: 'zh-Hans', original: 'civil society', translated: '市民社会 / 公民社会', period: { start_year: 1899 }, carriers: ['晚清—民初报刊与译介'], note: '20 世纪初经日译引入' },
    ],
    evidence_refs: [
      E('ref:civil-society:habermas', 'Jürgen Habermas, The Structural Transformation of the Public Sphere（研究性指路）'),
    ],
    notes: 'B 类；书院讲会、行会、教团、村社议事是独立资源，不称“公民社会”。',
  },
  {
    term_id: 'term.modern.ideology',
    display_term: '意识形态',
    aliases: ['ideological'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以系统化观念/教义组织政治行动与正当化的近代范畴（今语注）',
    first_plausible_period: { start_year: 1796, label: '1796（Destutt de Tracy）；19 世纪通行' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'print_or_public_discussion', 'partisan_politics', 'intellectual_publics',
    ],
    required_carriers_institutions: ['political_writers', 'parties_or_clubs'],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体教义、经学、礼法、道统、法统、学派、宗派、党争的当时称呼'],
    translation_chain: [
      { chain_id: 'zh-ideology', locale: 'zh-Hans', original: 'ideology', translated: '意识形态 / 观念学', period: { start_year: 1920 }, carriers: ['民国报刊与译介（李大钊等译介马克思主义）'], note: '20 世纪 20 年代起通行' },
    ],
    evidence_refs: [
      E('ref:ideology:1796', 'Destutt de Tracy, “idéologie” 1796（研究性指路）'),
      E('ref:ideology:mannheim', 'Karl Mannheim, Ideology and Utopia（研究性指路）'),
    ],
    notes: 'B 类；不要用“意识形态”回称经学/神学/礼法。',
  },
  {
    term_id: 'term.modern.secularism',
    display_term: '世俗主义',
    aliases: ['世俗化', '政教分离'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '主张公共秩序脱离宗教权威的现代政治范畴（今语注）',
    first_plausible_period: { start_year: 1851, label: '19 世纪：1851 Holyoake 造词 secularism；modern category' },
    applicable_regions: ['global-modern'],
    required_conditions: [
      'separation_of_state_church_or_lordly_power', 'religions_institutionalized',
      'print_or_public_discussion', 'state_bureaucracy_or_centralizing_state',
    ],
    required_carriers_institutions: [
      'secularist_movements', 'liberal_parties', 'public_schools_or_states',
    ],
    forbidden_contexts: ['B0', 'B1', 'B2', 'B3', 'B4'],
    replacement_terms: ['具体教权/王权/礼制/祭祀/寺观/教产关系的当时称呼（如“沙皇—牧首”“礼法”“僧祇户”）'],
    translation_chain: [
      { chain_id: 'zh-secularism', locale: 'zh-Hans', original: 'secularism', translated: '世俗主义 / 非宗教主义', period: { start_year: 1915 }, carriers: ['新文化运动报刊与译介'], note: '20 世纪初引入' },
    ],
    evidence_refs: [
      E('ref:secularism:1851', 'George Jacob Holyoake, “secularism” 1851（研究性指路）'),
      E('ref:secularism:research', 'Talal Asad, Formations of the Secular（研究性指路）'),
    ],
    notes: 'B 类；“世俗主义”不是描述前现代政教关系的默认标签。',
  },
  {
    term_id: 'term.modern.democracy',
    display_term: '民主',
    aliases: ['代议民主', '民主主义'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '现代多指代议制民主；古代 dēmokratia 仅及特定公民团体（今语注）',
    first_plausible_period: { start_year: -508, label: '雅典 dēmokratia 前 5 世纪（仅及公民）；现代代议民主 18–19 世纪' },
    applicable_regions: ['ancient_mediterranean', 'global-modern'],
    required_conditions: ['public_assembly_or_public_forum'],
    required_carriers_institutions: ['public_assembly', 'assembly_or_parliament', 'representative_assembly'],
    forbidden_contexts: ['B0', 'B1'],
    replacement_terms: ['具体议事/公议/长老会/村社大会/朝会/议会请愿的当地称呼'],
    translation_chain: [
      { chain_id: 'zh-democracy', locale: 'zh-Hans', original: 'democracy', translated: '民主 / 民治', period: { start_year: 1864 }, carriers: ['《万国公法》等译介', '晚清报刊'], note: '19 世纪后期经译介进入；后被赋予“民为邦本”等本土重解' },
    ],
    evidence_refs: [
      E('ref:democracy:athens', '雅典 dēmokratia（前 5 世纪，公民范围有限；研究性指路）'),
      E('ref:democracy:modern', '18–19 世纪代议民主（研究性指路）'),
    ],
    notes: 'B 类且有古代局部用例：古代“民主”须限城邦公民语境；不得把现代代议民主回填古代或早期社会。',
  },
];

/** B 类早期正当性资源（出现很早，仍须条件+载体；用于正例） */
const EARLY_B = [
  {
    term_id: 'term.early.ancestor-rites',
    display_term: '祖先祭祀',
    aliases: ['祖先崇拜', '祭祖'],
    kind: 'institution',
    misuse_class: 'B',
    modern_gloss: '以祖先崇拜与谱系维系秩序的礼制/习俗（今语注，非时代标签）',
    first_plausible_period: { start_year: -10000, label: '旧石器晚期—新石器（考古所见祭祀与墓葬）' },
    applicable_regions: ['global'],
    required_conditions: ['ancestor_ritual', 'lineage_order'],
    required_carriers_institutions: ['lineage_elders', 'ritual_specialists'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:ancestor:archaeology', '新石器时代墓葬与祭祀遗存（考古；研究性指路）')],
    notes: '早期社会独立生成的正当性资源；不称“宗教”。',
  },
  {
    term_id: 'term.early.reciprocity',
    display_term: '互惠',
    aliases: ['报', '礼尚往来', '相互扶助'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '礼物、劳役与庇护之间的相互义务（今语注）',
    first_plausible_period: { start_year: -10000, label: '早期社会普遍的礼物/劳役互惠（人类学与考古证据）' },
    applicable_regions: ['global'],
    required_conditions: ['gift_exchange', 'kinship_obligation', 'local_custom'],
    required_carriers_institutions: ['lineage_elders', 'community_councils', 'gift_partners'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:reciprocity:mauss', 'Marcel Mauss, The Gift（研究性指路）')],
    notes: '互惠—再分配是早期社会的关系语法，不是“社会主义”。',
  },
  {
    term_id: 'term.early.sacred-order',
    display_term: '神圣秩序',
    aliases: ['宇宙秩序', '天人之际'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以神话—仪式—祭祀安排的正当性秩序（今语注）',
    first_plausible_period: { start_year: -10000, label: '早期社会的神话/祭祀/礼仪（考古与口传）' },
    applicable_regions: ['global'],
    required_conditions: ['cosmology_myth', 'ritual_specialists'],
    required_carriers_institutions: ['ritual_specialists', 'temple_or_shrine'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:sacred:archaeology', '祭祀建筑、器物与宇宙观（考古；研究性指路）')],
    notes: '早期秩序常以神圣宇宙观表述；不称“意识形态”。',
  },
  {
    term_id: 'term.early.kinship-ethics',
    display_term: '亲属伦理',
    aliases: ['亲属伦理', '亲亲尊尊', '亲属义务'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '以亲属关系与辈分义务组织权利/义务的伦理（今语注）',
    first_plausible_period: { start_year: -10000, label: '早期社会的亲属秩序（考古、口传与语言证据）' },
    applicable_regions: ['global'],
    required_conditions: ['kinship_order', 'lineage_organization'],
    required_carriers_institutions: ['lineage_elders', 'kin_groups'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:kinship:research', '亲属制度研究（研究性指路）')],
    notes: '亲属伦理是早期社会权利义务的基本语法。',
  },
  {
    term_id: 'term.early.customary-law',
    display_term: '习惯法',
    aliases: ['习俗法', '村社规约'],
    kind: 'institution',
    misuse_class: 'B',
    modern_gloss: '地方共同体长期沿用的规约与裁断（今语注）',
    first_plausible_period: { start_year: -10000, label: '早期社会的习惯规约（口传/铭文/档案）' },
    applicable_regions: ['global'],
    required_conditions: ['local_custom', 'council_or_elders'],
    required_carriers_institutions: ['community_councils', 'elders'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:customary:research', '习惯法与地方协商研究（研究性指路）')],
    notes: '早期秩序不靠“公民社会”，靠习惯法与长老/村社议事。',
  },
  {
    term_id: 'term.early.kingly-sacral-order',
    display_term: '王权—祭司—水利秩序',
    aliases: ['王权—祭司—水利正当性', '王权神圣秩序'],
    kind: 'institution',
    misuse_class: 'B',
    modern_gloss: '早期国家以王权、祭祀与水利协作相互支撑的秩序（今语注）',
    first_plausible_period: { start_year: -3500, label: '早期国家（两河/尼罗河/东亚等；考古与铭文）' },
    applicable_regions: ['global-early'],
    required_conditions: ['temple_or_shrine', 'tribute_redistribution', 'ritual_specialists'],
    required_carriers_institutions: ['temple', 'ruling_lineage', 'scribes'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:early-state:research', '早期国家与祭祀—再分配研究（研究性指路）')],
    notes: '早期国家的正当性语汇；不称“意识形态”或“神权专制”。',
  },
  {
    term_id: 'term.early.minben',
    display_term: '民本',
    aliases: ['以民为本', '保民'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '中国古典政治话语中以民为邦本、保民而王的正当性主张（今语注）',
    first_plausible_period: { start_year: -1046, label: '西周—春秋战国文献（《尚书》《孟子》等）' },
    applicable_regions: ['east-asia'],
    required_conditions: ['classical_texts', 'scholar_officials'],
    required_carriers_institutions: ['scholar_officials', 'court'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:minben:classics', '《尚书》《孟子》等传世文献（研究性指路）')],
    notes: '独立生成的政治资源；不是“民主”的预告。',
  },
  {
    term_id: 'term.early.reform-fa',
    display_term: '变法',
    aliases: ['更法', '变法—富强'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '中国古典语境中变更法度、富国强兵的主张（今语注）',
    first_plausible_period: { start_year: -400, label: '战国变法（李悝、商鞅等）' },
    applicable_regions: ['east-asia'],
    required_conditions: ['classical_texts', 'court_administration'],
    required_carriers_institutions: ['reform_officials', 'court'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:reform:shiji', '《史记》等传世文献（研究性指路）')],
    notes: '不用现代“改革/现代化”作标签。',
  },
  {
    term_id: 'term.early.shura-consultation',
    display_term: '协商—公议',
    aliases: ['公议', 'shura', 'shūrā', '咨议'],
    kind: 'concept',
    misuse_class: 'B',
    modern_gloss: '西亚—伊斯兰语境中协商/公议的正当性资源（今语注）',
    first_plausible_period: { start_year: 600, label: '前伊斯兰—伊斯兰早期（shūrā；部落议事）' },
    applicable_regions: ['west-asia-north-africa'],
    required_conditions: ['tribal_or_urban_council', 'religious_texts_or_custom'],
    required_carriers_institutions: ['tribal_notables', 'religious_scholars', 'urban_notables'],
    forbidden_contexts: [],
    replacement_terms: [],
    translation_chain: [],
    evidence_refs: [E('ref:shura:research', 'shūrā 与部落/城市议事研究（研究性指路）')],
    notes: '独立生成的协商资源；不是“民主”或“公民社会”的预告。',
  },
];

/** C 类：须限定语境或改具体词（只警告，不阻断） */
const C_CLASS = [
  { term_id: 'term.c.feudalism', display_term: '封建', misuse_class: 'C', first_plausible_period: { start_year: 1700, label: '近代欧洲“feudal”分析范畴；中国“封建”另有经义传统' }, replacement_terms: ['欧洲：领主—封臣—采邑/庄园—领主权；中国：具体朝代与“封邦建国”“郡县”等当时词'], evidence_refs: [E('ref:c:feudalism', 'feudal 概念史研究（研究性指路）')] },
  { term_id: 'term.c.caste', display_term: '种姓', misuse_class: 'C', first_plausible_period: { start_year: 1600, label: '欧洲旅行者/殖民官员用“caste”；本土 jāti/varna 更早' }, replacement_terms: ['jāti / varna 与具体地区、具体职业/婚姻群体名'], evidence_refs: [E('ref:c:caste', 'caste 概念史与南亚研究（研究性指路）')] },
  { term_id: 'term.c.slavery', display_term: '奴隶制', misuse_class: 'C', first_plausible_period: { start_year: -2000, label: '古代人身占有普遍存在；“slavery”作为统一范畴是近代分析词' }, replacement_terms: ['具体地区的人身占有形态与当时称呼（奴婢、债奴、战俘、家内奴、种植园奴工、农奴等）'], evidence_refs: [E('ref:c:slavery', '人身占有形态比较研究（研究性指路）')] },
  { term_id: 'term.c.capitalism', display_term: '资本主义', misuse_class: 'C', first_plausible_period: { start_year: 1850, label: '19 世纪分析范畴（Marx 等）' }, replacement_terms: ['商业—信用、包买制、官营工场、原始工业化、雇工经营等具体形态'], evidence_refs: [E('ref:c:capitalism', '资本主义概念史（研究性指路）')] },
  { term_id: 'term.c.modernization', display_term: '现代化', misuse_class: 'C', first_plausible_period: { start_year: 1950, label: '20 世纪中叶社会科学范畴' }, replacement_terms: ['具体制度/技术/财政/军事变化的事实描述（不设先进落后标尺）'], evidence_refs: [E('ref:c:modernization', '现代化理论批判（研究性指路）')] },
  { term_id: 'term.c.industrialization', display_term: '工业化', misuse_class: 'C', first_plausible_period: { start_year: 1880, label: '19 世纪末分析范畴' }, replacement_terms: ['工厂、蒸汽机、棉纺、矿冶、运输等具体部门变化'], evidence_refs: [E('ref:c:industrialization', '工业化概念史（研究性指路）')] },
  { term_id: 'term.c.tribe', display_term: '部落', misuse_class: 'C', first_plausible_period: { start_year: 1800, label: '近代人类学/殖民话语范畴' }, replacement_terms: ['具体社会自称（部、盟、氏族、村社、营地联合等）与具体组织方式'], evidence_refs: [E('ref:c:tribe', '部落概念批判（研究性指路）')] },
  { term_id: 'term.c.chiefdom', display_term: '酋邦', misuse_class: 'C', first_plausible_period: { start_year: 1950, label: '20 世纪新进化论范畴（Service 等）' }, replacement_terms: ['具体遗址/群体的考古学描述（中心、等级、祭祀、网络）'], evidence_refs: [E('ref:c:chiefdom', '酋邦概念批判（研究性指路）')] },
  { term_id: 'term.c.empire', display_term: '帝国', misuse_class: 'C', first_plausible_period: { start_year: -2000, label: '古已有之（imperium/皇帝/天子等）但含义各异' }, replacement_terms: ['具体政体名与当时自称（朝、汗国、苏丹国、王、共和、帝国〔自称时〕）'], evidence_refs: [E('ref:c:empire', '帝国概念史（研究性指路）')] },
  { term_id: 'term.c.despotism', display_term: '专制', misuse_class: 'C', first_plausible_period: { start_year: 1750, label: '启蒙—殖民话语的“东方专制”范畴' }, replacement_terms: ['具体决策/咨询/任命/征税/司法方式与证据（不写“专制本质”）'], evidence_refs: [E('ref:c:despotism', '东方专制主义批判（研究性指路）')] },
  { term_id: 'term.c.religion', display_term: '宗教', misuse_class: 'C', first_plausible_period: { start_year: 1600, label: '近代“religion”作为统一范畴；各传统自有称呼' }, replacement_terms: ['礼、道、祭祀、法、教团、祠祀、寺观、经学、神学等具体词'], evidence_refs: [E('ref:c:religion', '宗教概念史（研究性指路）')] },
  { term_id: 'term.c.revolution', display_term: '革命', misuse_class: 'C', first_plausible_period: { start_year: 1688, label: '近代政治范畴（Glorious Revolution 等）；“汤武革命”另有经义' }, replacement_terms: ['具体政权更替/起义/兵变/易姓/改朝换代的当时称呼'], evidence_refs: [E('ref:c:revolution', '革命概念史（研究性指路）')] },
  { term_id: 'term.c.renaissance', display_term: '文艺复兴', misuse_class: 'C', first_plausible_period: { start_year: 1860, label: '19 世纪（Michelet/Burckhardt）历史范畴' }, replacement_terms: ['具体地区与世纪的人文研究、古典校勘、艺术工坊变化'], evidence_refs: [E('ref:c:renaissance', '文艺复兴概念史（研究性指路）')] },
  { term_id: 'term.c.globalization', display_term: '全球化', misuse_class: 'C', first_plausible_period: { start_year: 1970, label: '20 世纪后期分析范畴' }, replacement_terms: ['具体商路、迁徙、传教、殖民、疾病传播的事实描述'], evidence_refs: [E('ref:c:globalization', '全球化概念史（研究性指路）')] },
  { term_id: 'term.c.class', display_term: '阶级', misuse_class: 'C', first_plausible_period: { start_year: 1800, label: '19 世纪分析范畴' }, replacement_terms: ['具体身份/份地/依附/雇工/行会/士绅/种姓群体等当时身份与关系事实'], evidence_refs: [E('ref:c:class', '阶级概念史（研究性指路）')] },
  { term_id: 'term.c.world-system', display_term: '世界体系', misuse_class: 'C', first_plausible_period: { start_year: 1970, label: '20 世纪后期分析范畴（Wallerstein 等）' }, replacement_terms: ['具体网络、商路、贡赋—再分配、殖民链条的事实描述'], evidence_refs: [E('ref:c:world-system', '世界体系论（研究性指路）')] },
];

/** A 类：绝对误用（禁作标签） */
const ABSOLUTE_A = [
  { term_id: 'term.a.primitive-man', display_term: '原始人', aliases: ['原始人类'], kind: 'concept', misuse_class: 'A', modern_gloss: '殖民/进化论话语中对非工业社会的蔑称（批判）', first_plausible_period: { start_year: null, label: '无正当适用语境；仅作史料批判对象' }, applicable_regions: [], required_conditions: [], required_carriers_institutions: [], forbidden_contexts: ['*'], replacement_terms: ['具体社会/群体的自称，或考古学文化名（如“良渚文化人群”）'], translation_chain: [], evidence_refs: [E('ref:a:primitive', '殖民人类学与“原始”话语批判（研究性指路）')], notes: 'A 类；永不作时代/人群标签。' },
  { term_id: 'term.a.savage', display_term: '野蛮人', aliases: ['野蛮', '未开化'], kind: 'concept', misuse_class: 'A', modern_gloss: '殖民/文明等级话语的贬称（批判）', first_plausible_period: { start_year: null, label: '无正当适用语境；仅作史料批判对象' }, applicable_regions: [], required_conditions: [], required_carriers_institutions: [], forbidden_contexts: ['*'], replacement_terms: ['具体社会/群体自称与具体制度描述'], translation_chain: [], evidence_refs: [E('ref:a:savage', '“野蛮/文明”二分批判（研究性指路）')], notes: 'A 类。' },
  { term_id: 'term.a.civilization-rank', display_term: '文明等级', aliases: ['文明程度', '先进文明', '落后文明', '文明优劣'], kind: 'concept', misuse_class: 'A', modern_gloss: '19 世纪文明等级论/进步阶梯（批判）', first_plausible_period: { start_year: null, label: '无正当适用语境；仅作史料批判对象' }, applicable_regions: [], required_conditions: [], required_carriers_institutions: [], forbidden_contexts: ['*'], replacement_terms: ['具体制度、技术、关系与证据的比较（不作等级排序）'], translation_chain: [], evidence_refs: [E('ref:a:civilization', '文明等级论批判（研究性指路）')], notes: 'A 类；与 E-STEREO/E-STAGE 规则配套。' },
];

const ALL_RAW = [...ABSOLUTE_A, ...MODERN_B, ...EARLY_B, ...C_CLASS];

function normalizeTerm(t) {
  return {
    term_id: t.term_id,
    display_term: t.display_term,
    aliases: t.aliases || [],
    kind: t.kind || 'concept',
    misuse_class: t.misuse_class,
    modern_gloss: t.modern_gloss || '',
    first_plausible_period: t.first_plausible_period,
    applicable_regions: t.applicable_regions || [],
    required_conditions: t.required_conditions || [],
    required_carriers_institutions: t.required_carriers_institutions || [],
    forbidden_contexts: t.forbidden_contexts || [],
    replacement_terms: t.replacement_terms || [],
    translation_chain: t.translation_chain || [],
    evidence_refs: t.evidence_refs || [],
    notes: t.notes || '',
  };
}

export const TERMS = Object.freeze(ALL_RAW.map((t) => Object.freeze(normalizeTerm(t))));

export const TERM_REGISTRY = Object.freeze(Object.fromEntries(TERMS.map((t) => [t.term_id, t])));

/** 触发词 → 术语条目（display_term 与 aliases） */
export const TERM_TRIGGERS = (() => {
  const map = new Map();
  for (const t of TERMS) {
    for (const key of [t.display_term, ...t.aliases]) {
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    }
  }
  // 长词优先，避免“社会主义”被“共产”等短词误配
  return [...map.entries()].sort((a, b) => b[0].length - a[0].length);
})();

/**
 * 在文本中查找注册术语。
 * @param {string} text
 * @param {{classes?: string[]}} [opts]
 * @returns {{term: object, matched: string, index: number}[]}
 */
export function findTermsInText(text, opts = {}) {
  if (typeof text !== 'string' || !text) return [];
  const classes = opts.classes || ['A', 'B', 'C'];
  const hits = [];
  for (const [key, terms] of TERM_TRIGGERS) {
    let idx = text.indexOf(key);
    while (idx !== -1) {
      for (const term of terms) {
        if (classes.includes(term.misuse_class)) hits.push({ term, matched: key, index: idx });
      }
      idx = text.indexOf(key, idx + key.length);
    }
  }
  hits.sort((a, b) => a.index - b.index);
  return hits;
}

export function getTerm(termId) {
  return TERM_REGISTRY[termId] || null;
}

/** “前自由主义/前民族主义/proto-liberal”式预告（任何语境都禁止） */
export const PRE_ANNOUNCEMENT_PATTERN = /(前|原|准|早期|萌芽(状态)?的?)(自由主义|民族主义|社会主义|共产主义|现代人权|公民社会|意识形态|世俗主义|资本主义|现代性)|proto[-\s]?(liberal|nationalist|socialist|capitalist|modern)|pre[-\s]?(liberal|nationalist|socialist|capitalist|modern)/i;

export default TERM_REGISTRY;
