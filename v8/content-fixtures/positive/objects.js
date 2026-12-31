// W0 正例夹具（工程夹具，不是内容正文）。全部为 `*.w0` id，W1+ 以史料审校后的正式条目替换。
// 目的：证明 schema/术语门控/类型化钩子/引用完整性可被真实形状的对象通过。
// 所有对象互相引用闭合，可整体作为 validateBag 的正例。
const SRC = 'W0 夹具：示意来源（非正文；W1+ 替换为真实史料）';
const EV = (id, statement) => ({ id, statement, status: 'attested', note: 'W0 夹具证据，非史料正文' });

// ---------------------------------------------------------------------------
// I. 思想资源与当下思潮
// ---------------------------------------------------------------------------
const traditionClassics = {
  id: 'tradition.east-asia.classics-w0',
  local_name: '经学—礼法传统',
  category: 'classics',
  provenance: { period: '西周—清（长时段）', region: '东亚', year_start: -1000 },
  texts: { oral: ['口传礼俗'], written: ['《诗》《书》《礼》《易》《春秋》等（W0 夹具引用，非正文）'] },
  symbols: ['礼器', '祭祀'],
  concepts: ['term.early.minben', 'term.early.ancestor-rites', 'term.early.reform-fa'],
  carriers: ['士人—经师', '宗族长老'],
  institutions: ['书院', '宗祠'],
  status: { state: '存续', evidence: '历代注疏与科举（W0 夹具）' },
  reinterpretation_evidence: ['汉唐注疏与宋明理学各有重解（W0 夹具示例，非正文）'],
  translation_chain: [],
  sources: [SRC],
  linked_currents: ['current.east-asia.ancestor-order-b0', 'current.east-asia.minquan-1895'],
  misreadings: [],
  reachability: { rarity: 'common', basis: 'E0–E9 可援引（W0 夹具占位）；W1+ 由史料审校补路径' },
  notes: 'W0 工程夹具；非内容正文。',
};

const currentAncestor = {
  id: 'current.east-asia.ancestor-order-b0',
  context: {
    region: '东亚', era: '新石器晚期（W0 夹具）', year: -3000, band_id: 'B1',
    conditions: ['ancestor_ritual', 'lineage_order', 'gift_exchange', 'kinship_obligation', 'local_custom', 'cosmology_myth', 'ritual_specialists'],
    carriers: ['lineage_elders', 'ritual_specialists', 'community_councils', 'gift_partners', 'temple_or_shrine'],
  },
  local_name: '祖先—互惠—神圣秩序',
  gloss: '今语注：以祖先祭祀、礼物互惠与宇宙—祭祀秩序组织共同体的正当性（早档正例，W0 夹具）',
  claims: {
    authority: '长老与祭司依祖先谱系与祭祀受承认', obligation: '亲属与礼物互惠的义务',
    wealth_labor: '共同体的贡赋与劳役（具体见关系实例）', family_gender: '谱系与婚姻联盟（W0 夹具）',
    sacred_ritual: '祭祀—神圣秩序', membership: '谱系与通婚圈',
  },
  derived_from: {
    tradition_refs: ['tradition.east-asia.classics-w0'],
    concept_refs: ['term.early.ancestor-rites', 'term.early.reciprocity', 'term.early.sacred-order', 'term.early.kinship-ethics'],
    text_refs: [], formation_schema_ref: 'formation.early.ancestral-order-w0', triggering_facts: ['ancestor_ritual', 'gift_exchange'],
  },
  linked_traditions: ['tradition.east-asia.classics-w0'],
  interface_hooks: ['spawn_current', 'add_fact'],
  carriers: ['lineage_elders', 'ritual_specialists', 'community_councils'],
  organizations: ['氏族—村社'], institutions: ['祠庙—祭坛'], channels: ['口传', '祭祀集会'], patrons: [],
  actions: ['祭祀', '礼物交换', '长老议事'], texts_slogans: ['「敬天法祖」一类先民语汇（W0 夹具示意）'],
  stance_to: { relation: '礼尚往来', goal: '守望相助', policy: '依习惯法' },
  allies: ['长老'], opponents: ['僭越祭祀者（W0 夹具）'], repression: [], co_optation: [], factions: ['祭司—长老（W0 夹具）'],
  recent_evidence: ['考古所见祭祀与墓葬（W0 夹具）'],
  appears_if: ['ancestor_ritual', 'lineage_order'], cannot_if: ['print_or_public_discussion'],
  status: { state: '口传—祭祀集会（W0 夹具）', evidence: '口传与考古（W0 夹具）' },
  sources: [SRC],
  reachability: { rarity: 'common', basis: '早期社会常态资源（W0 夹具）' },
  notes: 'W0 工程夹具；非内容正文。',
};

const currentMinquan = {
  id: 'current.east-asia.minquan-1895',
  context: {
    region: '东亚—清', era: '晚清甲午战后（W0 夹具）', year: 1895, band_id: 'B5',
    conditions: ['individual_legal_subject', 'contract_market', 'print_or_public_discussion', 'representative_institutions', 'separation_of_state_church_or_lordly_power', 'commercial_cities_literate_network', 'reformation_or_enlightenment', 'classical_texts', 'court_administration'],
    carriers: ['bourgeois_publicists', 'lawyers_publishers_network', 'representative_assembly', 'commercial_city_publics', 'court', 'reform_officials'],
    borrow: { network_edge: 'net.religion-ideas-print.zh-w0', translation_chain: 'zh-late-qing', carriers: ['晚清报刊与译介者'], note: 'W0 夹具：借用须网络边+翻译链+载体' },
  },
  local_name: '民权—议会—权利',
  gloss: '今语注：晚清语境中对自由主义（liberalism）的本土重解与译介（正例；W0 夹具）',
  claims: {
    authority: '以议会与民权为正当性来源', obligation: '国民对国家的义务与权利', wealth_labor: '商战—实业（W0 夹具）',
    family_gender: '兴女学之议（W0 夹具）', sacred_ritual: '孔教与改制之争（W0 夹具）', membership: '国民—臣民之辨（W0 夹具）',
  },
  derived_from: {
    tradition_refs: ['tradition.east-asia.classics-w0'],
    concept_refs: ['term.modern.liberalism'],
    text_refs: ['W0 夹具：时务报一类报刊（非正文）'],
    formation_schema_ref: 'formation.modern.public-rights-w0',
    triggering_facts: ['甲午战败', '马关条约赔款'],
  },
  linked_traditions: ['tradition.east-asia.classics-w0'],
  interface_hooks: ['spawn_current', 'add_program', 'add_goal_claim'],
  carriers: ['bourgeois_publicists', 'lawyers_publishers_network', 'commercial_city_publics', 'court', 'reform_officials'],
  organizations: ['强学会（W0 夹具）'], institutions: ['时务报馆（W0 夹具）'], channels: ['报刊', '学会', '上书'],
  patrons: ['地方督抚与绅商（W0 夹具）'], actions: ['上书', '办报', '立会'],
  texts_slogans: ['「变法自强」', '「民权」'],
  stance_to: { relation: '契约—权利', goal: '变法—自强', policy: '兴学—议院' },
  allies: ['帝党官员', '绅商'], opponents: ['后党保守派', '列强'], repression: ['后党压制学会（W0 夹具）'], co_optation: ['清廷收编部分学会（W0 夹具）'],
  factions: ['改良—革命（W0 夹具）'],
  recent_evidence: ['甲午战败与公车上书（W0 夹具）'],
  appears_if: ['甲午战败', '京沪报刊与学会'], cannot_if: ['列强全面占领'],
  status: { state: '刊刻与学会并起（W0 夹具）', evidence: 'W0 夹具' },
  sources: [SRC],
  reachability: { rarity: 'common', basis: '晚清条件满足（W0 夹具）；W1+ 由史料审校补路径' },
  notes: 'W0 工程夹具；非内容正文。',
};

// 晚期社会主义正例：19 世纪后期工业城市，条件与载体齐备（工人互助—工会—工人报刊）
const traditionWorkers = {
  id: 'tradition.europe.mutual-aid-w0',
  local_name: '工人互助—工会传统',
  category: 'custom',
  provenance: { period: '19 世纪工业城市（W0 夹具）', region: '西欧', year_start: 1840 },
  texts: { oral: ['工友口传'], written: ['工会章程与工人报刊（W0 夹具，非正文）'] },
  symbols: ['互助会徽'],
  concepts: ['term.modern.socialism'],
  carriers: ['工人—技师', '工会干事'],
  institutions: ['工会', '互助会'],
  status: { state: '存续', evidence: 'W0 夹具' },
  reinterpretation_evidence: ['工会—政党—公社的不同解释（W0 夹具）'],
  translation_chain: [],
  sources: [SRC],
  linked_currents: ['current.europe.socialist-1890s-w0'],
  misreadings: [],
  reachability: { rarity: 'common', basis: 'W0 夹具占位；W1+ 由史料审校补路径' },
  notes: 'W0 工程夹具；非内容正文。',
};

const currentSocialist = {
  id: 'current.europe.socialist-1890s-w0',
  context: {
    region: '西欧—工业城市', era: '19 世纪后期（W0 夹具）', year: 1890, band_id: 'B5',
    conditions: ['industrial_capitalism', 'wage_labour_experience', 'workers_associations', 'print_or_public_discussion', 'labour_party_or_union'],
    carriers: ['worker_associations', 'labour_press', 'socialist_parties', 'trade_unions'],
  },
  local_name: '工人—互助—社会共和',
  gloss: '今语注：19 世纪后期工人运动中的社会主义（正例；须工业—工人组织条件与载体，W0 夹具）',
  claims: {
    authority: '以工人组织与普选为正当性来源', obligation: '劳动权与相互扶助义务', wealth_labor: '八小时工作制与公有化之争',
    family_gender: '女工与童工保护', sacred_ritual: null, membership: '成员资格之争：劳动者—公民',
  },
  derived_from: {
    tradition_refs: ['tradition.europe.mutual-aid-w0'],
    concept_refs: ['term.modern.socialism'],
    text_refs: ['W0 夹具：工人报刊与工会章程（非正文）'],
    formation_schema_ref: '',
    triggering_facts: ['工业城市—工资劳动', '工会与罢工'],
  },
  linked_traditions: ['tradition.europe.mutual-aid-w0'],
  interface_hooks: ['spawn_current', 'add_program', 'add_goal_claim'],
  carriers: ['worker_associations', 'labour_press', 'socialist_parties', 'trade_unions'],
  organizations: ['工会（W0 夹具）', '社会民主党（W0 夹具）'], institutions: ['工人报刊与俱乐部（W0 夹具）'],
  channels: ['报刊', '工会集会', '罢工'], patrons: ['工会会费与工人报刊订户（W0 夹具）'],
  actions: ['罢工', '组党', '议会请愿'], texts_slogans: ['「全世界无产者，联合起来！」（1848；W0 夹具引用）'],
  stance_to: { relation: '雇佣劳动—工资', goal: '劳动立法与普选', policy: '八小时工作制' },
  allies: ['工会', '社会主义政党'], opponents: ['工厂主', '保守政党'], repression: ['反社会党人法一类镇压（W0 夹具）'], co_optation: ['福利立法收编部分诉求（W0 夹具）'],
  factions: ['改良—革命（W0 夹具）'],
  recent_evidence: ['1890 年代罢工与工会增长（W0 夹具）'],
  appears_if: ['industrial_capitalism', 'workers_associations'], cannot_if: ['industrial_capitalism 缺位'],
  status: { state: '工会—政党—报刊并起（W0 夹具）', evidence: 'W0 夹具' },
  sources: [SRC],
  reachability: { rarity: 'common', basis: '19 世纪后期条件满足（W0 夹具）；W1+ 由史料审校补路径' },
  notes: 'W0 工程夹具；非内容正文。',
};

// ---------------------------------------------------------------------------
// program / goal_cluster
// ---------------------------------------------------------------------------
const programGongche = {
  program_id: 'program.east-asia.gongche-zijiang-1895',
  emic_name: '公车上书—变法自强纲领',
  gloss: '今语注：1895 年举人上书与变法自强诉求的纲领（工程夹具）',
  source_current_refs: ['current.east-asia.minquan-1895'],
  tradition_refs: ['tradition.east-asia.classics-w0'],
  concept_refs: ['term.modern.liberalism', 'term.early.reform-fa'],
  diagnosis: '甲午战败、割地赔款，旧有洋务不足以御侮（W0 夹具）',
  claims: ['拒和、迁都、练兵、变法（W0 夹具）'],
  goals: ['拒和议', '迁都', '练兵', '变法自强'],
  means: [
    { means: '联合士人上书', conditions: ['京官与举人网络'] },
    { means: '开学会与报刊', conditions: ['报刊—学会网络'] },
    { means: '设学堂', conditions: ['地方经费'] },
  ],
  timetable: { order: ['拒和', '迁都', '练兵', '变法'], horizons: ['1895 当年', '数月内'], note: 'W0 夹具' },
  supporters: ['举人—士人', '帝党官员', '京沪绅商'],
  bearers: ['公车举人', '维新士人'],
  organizations: ['强学会（W0 夹具）'], patrons: ['地方督抚（W0 夹具）'],
  beneficiaries: ['士人—绅商', '清廷（若自强）'], burden_bearers: ['被加派捐税的州县小农（W0 夹具）'],
  opponents: ['后党保守派', '列强'], rivals: ['洋务旧派'],
  relations_to_RGP: { R: ['relation.east-asia.tenant-smallholder-w0'], G: ['goal.east-asia.zijiang-1895-w0'], P: ['policy.east-asia.zijiang-1895-w0'] },
  conditions: { appears_if: ['甲午战败', 'classical_texts', 'court_administration'], cannot_if: ['列强全面占领'], note: 'W0 夹具' },
  evidence_refs: [EV('ev:program-gongche-w0', 'W0 夹具：公车上书纲领为工程示例，非史料正文')],
  parent_refs: [], split_refs: [], merge_refs: [],
  status: 'organized',
  provenance: { period: '1895 年甲午战后', region: '清—京城/京沪', era_band: 'B5', year_start: 1895 },
  interface_hooks: ['add_program', 'link_program_goal', 'add_goal_claim'],
  notes: 'W0 工程夹具；非内容正文。',
};

const goalZijiang = {
  id: 'goal.east-asia.zijiang-1895-w0',
  seat_ref: 'seat.oz01.w0-fixture',
  statement: '拒和迁都，变法自强',
  genealogy: {
    program_refs: ['program.east-asia.gongche-zijiang-1895'],
    current_refs: ['current.east-asia.minquan-1895'],
    tradition_refs: ['tradition.east-asia.classics-w0'],
    coalition_interests: ['士人上升与清廷存续（W0 夹具）'],
    dependencies: ['地方督抚合作'],
    external_pressures: ['甲午战败', '列强瓜分'],
    path_dependencies: ['洋务旧局'],
    historical_commitments: ['守约通商'],
  },
  supporters: ['公车举人', '帝党官员'], payers: ['州县小农加派', '户部挪借'], opponents: ['后党保守派', '列强'],
  promise: '雪耻自强，损益旧制以求存（W0 夹具）',
  criteria: ['和约是否拒签', '练兵与学堂是否兴办', '赔款如何筹措'],
  horizon: '1895–1898（W0 夹具）', tensions: ['变法与后党', '自强与赔款'],
  test_state: '未检验',
  reinterpretation_options: ['由变法转为排外', '由变法转为革命'],
  deviation_cost: { coalition: '失帝党支持', movement: '失信于士林' },
  evidence: [EV('ev:goal-zijiang-w0', 'W0 夹具目标簇示例')],
  notes: 'W0 工程夹具；非内容正文。',
};

// ---------------------------------------------------------------------------
// policy / relation_instance / actor / institution
// ---------------------------------------------------------------------------
const policyZijiang = {
  id: 'policy.east-asia.zijiang-1895-w0',
  domain: 'education',
  name: '自强：设学堂、译西书、练新军（W0 夹具）',
  proposed_by: '维新士人—帝党官员',
  forum_requirements: ['京官合议', '上谕'],
  vetoes: ['后党'],
  executors: ['地方督抚', '学堂总办'],
  clauses: [
    { clause: '设京师大学堂与各省学堂', right_or_obligation: '士绅子弟可入学，经费由地方筹措' },
    '改科举以策论取士（W0 夹具）',
  ],
  payments: {
    who_pays: ['州县田赋附加', '绅商捐输'], who_benefits: ['士人—绅商子弟', '清廷军备'],
    unaccounted: ['被加派的小农', '学堂杂役'],
  },
  delays: ['诏令下达至地方推行约数月—数年'],
  distortion_directions: ['地方敷衍', '经费挪用'],
  conditions: ['甲午战败', 'classical_texts', 'court_administration', 'foreign_pressure'],
  if_no_action: '旧有科举与军备延续，赔款重负下财政与边防继续恶化（W0 夹具）',
  reversibility: '可逆（诏令可废，已设学堂与已练新军难以尽撤）',
  variants: ['各省设学堂（W0 夹具）'],
  cross_context_examples: [
    { context: '1898 年百日维新', outcome: '诏令多而推行短，后党政变后大多废止', outcome_class: 'A', sources: ['W0 夹具：非正文'] },
    { context: '明治日本 1872 年学制', outcome: '中央—地方督办较有力，士族反对与农民负担并存', outcome_class: 'B', sources: ['W0 夹具：非正文'] },
  ],
  effect_hooks: [
    { hook: 'create_institution', params: { org_type: '学堂', venue: '省城' } },
    { hook: 'change_register', params: { register: 'schools', op: 'add', unit: '所', conditions: ['诏令有效', '经费到位'], lag: '数月—数年' } },
    { hook: 'add_channel', params: { channel: '学堂—译书' } },
  ],
  applies_if: { regions: ['OZ-01'], era_bands: ['B5'], years: [1895, 1898], facts: ['甲午战败'] },
  sources: [SRC],
  notes: 'W0 工程夹具；非内容正文。',
};

const relationTenant = {
  id: 'relation.east-asia.tenant-smallholder-w0',
  region_id: 'region.east-asia.jiangnan-w0',
  sector: '小农—佃农—市镇',
  type: '小农/小商品（租佃并存，W0 夹具）',
  fields: {
    possession_control: '田底属地主，田面与耕作归佃农（W0 夹具）',
    labor_coercion_consent: '租佃契约与村社习俗，欠租可夺佃（W0 夹具）',
    surplus_extraction: '定额实物租；具体分成比例待史料考订（W0 夹具不写死数字）',
    exchange_credit_redistribution: '米市与钱庄—预买（W0 夹具）',
    membership_exit: '村籍与迁徙限制并存',
    legitimation_opposition: '士绅—宗族调处与抗租斗争',
  },
  terms: [{ term: '定额租与押租' }, '永佃与田面权（W0 夹具）'],
  predominance: { status: '并存（租佃、自耕、雇工并存）', basis: 'W0 夹具：方法示例，不作史料结论' },
  coexistence: '自耕小农与佃农互养，遇灾荒则互蚀',
  reversal_paths: ['田底集中导致佃农失佃'],
  recent_changes: ['道光以后银贵钱贱加重折租负担（W0 夹具）'],
  sources: [SRC],
  internal_only_quantities: [
    {
      id: 'est.tenant_share_w0', internal_only: true, value: 0.4, unit: '份额（同区同期模拟估计）',
      scope: '同区同期：江南×租佃部门×19 世纪后期',
      context_justification: '仅用于内核同区同期模拟估计；隐藏、不显示、不跨文明比较',
      basis: 'W0 夹具占位（W1+ 由经济史作者给据）',
    },
  ],
  notes: 'W0 工程夹具；非内容正文。',
};

const actorReformers = {
  id: 'actor.east-asia.reform-scholars-w0',
  name: '维新士人—帝党官员（W0 夹具）',
  archetype: ['idea_knowledge_actor', 'intermediary_executor'],
  position: { region: '清—京城/京沪', relation_instance_refs: ['relation.east-asia.tenant-smallholder-w0'], identity: '举人—进士—内阁/翰林官员' },
  resources: ['功名与仕途', '报刊与学会', '同乡同年网络'],
  organization: { type: '学会—报馆—上书团体', reach: '京沪及若干省城' },
  channels: ['上书', '报刊', '学会'],
  exit_options: ['退隐讲学', '转入革命'],
  venues: ['都察院—上书', '会馆—学会', '报馆'],
  demands: ['拒和', '变法'], red_lines: ['废君共和（多数人此时反对）'],
  posture: '主张变法，内部分歧',
  alliances: ['帝党官员', '绅商'], rivals: ['后党保守派', '洋务旧派'],
  evidence: [EV('ev:actor-reformers-w0', 'W0 夹具：公车上书与强学会（非正文）')],
  notes: 'W0 工程夹具；非内容正文。',
};

const institutionAcademy = {
  id: 'institution.east-asia.academy-w0',
  type: '书院',
  carrier: '士人—地方绅族',
  rules: ['山长主讲、分斋课士（W0 夹具）'],
  resources: ['学田', '绅捐'],
  venue_refs: ['venue.east-asia.academy-w0'],
  creation_conditions: ['local_gentry_literati', 'classical_texts', 'land_endowment'],
  evidence: [EV('ev:institution-academy-w0', 'W0 夹具：书院规制（非正文）')],
  lifecycle: {
    capture: [{ trigger: '绅士把持学田', who_benefits: '经管绅士', who_bears: '贫寒生员', evidence: 'W0 夹具', consequence: '学田收入被侵渔' }],
    co_optation: [],
    reinterpretation: [{ trigger: '西学课程引入', consequence: '书院转为学堂（W0 夹具）' }],
    corruption: [],
  },
  notes: 'W0 工程夹具；非内容正文。',
};

// ---------------------------------------------------------------------------
// era_context / dossier / seat
// ---------------------------------------------------------------------------
const eraContextOz01B5 = {
  id: 'era-context.oz01.b5-w0',
  area_ref: 'OZ-01', band_ref: 'B5',
  years: { start_year: 1750, end_year: 1900 },
  clock: { years_per_period: 5, years_per_generation: 25, node_cadence: 1 },
  active_conditions: ['银铜比价与赔款财政', '条约口岸与报刊', '新政与学堂（W0 夹具）'],
  forbidden_concepts: ['把现代政治范畴回称古代（W0 夹具）'],
  positive_examples: ['current.east-asia.minquan-1895', '官绅—商人“商战—自强”论（W0 夹具占位，W1+ 以正式 current 填入）'],
  composite: { is: false, note: '真实区域—年代；W0 夹具仅示意结构' },
  transition_conditions: ['条约体系与赔款财政形成', '报刊—学会网络出现'],
  society_refs: ['dossier.east-asia.late-qing-w0'],
  notes: 'W0 工程夹具；非内容正文。',
};

const dossierLateQing = {
  id: 'dossier.east-asia.late-qing-w0',
  names: { endonym: '大清', exonyms: ['China', '清国'], period: '1644–1912（W0 夹具）' },
  composite_mark: {
    type: 'mixed', reason: '真实政体为主，部分处境为 W0 工程示例',
    attested_part: '大清、甲午战争、马关条约', composite_part: '具体人口、税额与道路数值为夹具占位，W1+ 以史料替换',
  },
  real_name_status: 'attested',
  composite_provenance: '真实历史政体；W0 夹具仅结构示例',
  prototype_refs: [],
  basis: 'earth-historical',
  fictionalization_note: 'W0 工程夹具，不是内容正文',
  region_refs: ['OZ-01'],
  production_facts: ['fact.east-asia.late-qing.fiscal-w0', 'fact.east-asia.late-qing.gentry-w0'],
  relation_instances: ['relation.east-asia.tenant-smallholder-w0'],
  tradition_refs: ['tradition.east-asia.classics-w0'],
  actor_refs: ['actor.east-asia.reform-scholars-w0'],
  institution_refs: ['institution.east-asia.academy-w0'],
  internal_differences: ['满—汉官僚与旗民生计差异', '沿海口岸与内地州县财政差异'],
  conflicts: ['帝党—后党之争', '教士—地方绅民冲突'],
  external_links: ['net.religion-ideas-print.zh-w0'],
  succession_graph: [],
  seat_refs: ['seat.oz01.w0-fixture'],
  currents_by_era: [{
    current_ref: 'current.east-asia.minquan-1895', from_year: 1895, to_year: 1898,
    carriers: ['维新士人'], institutions: ['强学会'], channels: ['报刊'], demands: ['变法自强'], opponents: ['后党'],
  }],
  sources: [SRC],
  evidence: [EV('ev:dossier-late-qing-w0', 'W0 夹具档案证据示例，非史料正文')],
  disputes: ['甲午赔款对财政的影响，学界估算不一（W0 夹具示例；非定论）'],
  source_confidence: 'medium',
  recorded_by: ['清廷奏折与上谕', '近代报刊', '后世研究'],
  silences: [{
    who: '未入学的贫寒小农与女童', why: '奏折与报刊少记其声音',
    evidence_status: 'inferred', recorded_by: ['后世研究者（W0 夹具）'],
  }],
  counterfactual_marks: [],
  must_not_collapse: ['清廷并非铁板一块；帝党—后党—地方督抚各有算计'],
  key_debates: ['变法失败原因：保守派阻力 vs 维新派策略失误'],
  sensitivity_notes: ['战争与加派造成的死亡/失地须以两档叙述，不设“无”'],
  avoid_list: ['把“专制—保守”当作清廷本质', '把改革写成必然现代化'],
  notes: 'W0 工程夹具；非内容正文。',
};

const seatFixture = {
  id: 'seat.oz01.w0-fixture',
  dossier_ref: 'dossier.east-asia.late-qing-w0',
  area_era_ref: 'era-context.oz01.b5-w0',
  start_year: 1861, entry_year: 1861, entry_period: 'E9',
  arena: { forums: ['朝会/上谕', '都察院上书', '报刊清议'], vetoes: ['后党', '地方督抚的阳奉阴违'] },
  ruling_coalition: '帝党—部分洋务督抚（W0 夹具）',
  initial_goal_cluster_refs: ['goal.east-asia.zijiang-1895-w0'],
  initial_current_refs: ['current.east-asia.minquan-1895'],
  in_force_policies: ['policy.east-asia.zijiang-1895-w0'],
  actor_refs: ['actor.east-asia.reform-scholars-w0'],
  entry_card: {
    who_rules: '皇帝与军机处；后党与地方督抚各拥实权（W0 夹具）',
    promise: '御侮自强，整顿财政与军备，以变法求存（W0 夹具）',
    who_waits_for_failure: '后党保守派、地方实力督抚与列强（W0 夹具）',
    debts: ['马关条约赔款二万万两（史例；W0 夹具）', '地方积欠与旧债（W0 夹具）'],
    bottlenecks: ['户部库储与田赋加派已近极限（W0 夹具）', '新军与学堂经费须向地方劝捐', '后党把持人事，诏令难出都门（W0 夹具）'],
    undercurrents: ['士人求变', '会党与民变', '列强瓜分危机'],
    paths: ['变法自强', '守旧维持', '革命—排满（W0 夹具）'],
    regions: ['京畿', '江南', '东南口岸'],
    world_mode: 'historical_mixed',
  },
  horizon: '1895–1900（W0 夹具）',
  visibility: { study: ['朝报', '报刊'], field: ['查访', '遣使'] },
  composite_note: '真实帝制政体＋工程夹具处境；非内容正文',
  evidence: [EV('ev:seat-late-qing-w0', 'W0 夹具席位证据示例，非史料正文')],
  disputes: ['光绪帝与慈禧太后的实际权力边界，史料解读有争议（W0 夹具示意）'],
  composite_mark: {
    type: 'mixed', reason: '真实帝制政体＋工程夹具处境',
    attested_part: '光绪朝、甲午战争、百日维新', composite_part: 'bottlenecks/paths 为夹具占位，W1+ 以史料替换',
  },
  source_confidence: 'medium',
  notes: 'W0 工程夹具；非内容正文。',
};

// ---------------------------------------------------------------------------
// event / outcome(H)
// ---------------------------------------------------------------------------
const eventJiawu = {
  id: 'event.east-asia.jiawu-war-1894-w0',
  category: '战争（W0 夹具）',
  trigger: { all: ['treaty_port_system', 'foreign_fleet_pressure', 'tribute_order_decay'], any: [], not: [] },
  signals: ['丰岛海战', '朝鲜局势紧张', '列强舰队集结'],
  horizon: '1894–1895', scope: 'region',
  effect_hooks: [
    { hook: 'trigger_event', params: { event: 'war' } },
    { hook: 'change_register', params: { register: 'troops', op: 'remove', unit: '营', conditions: ['战败'], lag: '数月' } },
    { hook: 'emit_consequence', params: { consequence_ref: 'outcome.east-asia.jiawu-indemnity-w0' } },
  ],
  consequence_refs: ['outcome.east-asia.jiawu-indemnity-w0'],
  memory: { statement: '甲午战败成为士人求变的共同记忆（W0 夹具）' },
  repeatability: '条件性史例，不强制（W0 夹具）',
  variants: ['若海战失利更早（反事实分支）'],
  historical_anchor: { year: 1894, place: '黄海—威海卫', fidelity: 'likely', apply_if: ['foreign_fleet_pressure'], deviation_note: '史实锚点只作史例注释，条件可偏离' },
  sources: [SRC],
  notes: 'W0 工程夹具；非内容正文。',
};

const outcomeJiawu = {
  id: 'outcome.east-asia.jiawu-indemnity-w0',
  who_orders: ['清廷（李鸿章等谈判）'], who_executes: ['户部', '各省督抚—藩司'],
  who_bears: ['州县小农与商民（加派与捐输）', '台湾、澎湖被割让之民'],
  harms: ['割让台湾—澎湖', '赔款带来的加派', '战争死亡与伤残'],
  magnitude: { value: 200000000, unit: '两（库平银，W0 夹具史例）', basis: '《马关条约》赔款二万万两（史例数字，须 W1+ 引原文；此处仅演示允许带单位/出处的历史数字）' },
  distribution: '由户部摊派各省，再落到州县田赋与捐输（W0 夹具）',
  text_concise: '战败之后，赔款与割地落到州县与小民身上，台湾被割让。',
  text_explicit: '战败之后，清廷依和约赔银二万万两并割让台湾、澎湖；摊派经藩司—州县层层落到田赋与捐输；台湾军民抵抗失败后处在日本统治之下。',
  mechanism_effects: ['change_register', 'add_obligation', 'emit_consequence'],
  sources: [SRC],
  contestation: ['赔款摊派的实际负担在各州县差异很大，史料估计不一（W0 夹具）'],
  memory: { statement: '甲午赔款与割台成为清末新政—革命的共同背景（W0 夹具）' },
  accounting: { counted: ['清廷与列强的条约账目'], uncounted: ['无地少地的小农', '台湾被割让地的抵抗者与一般居民'], note: 'W0 夹具示例' },
  notes: 'W0 工程夹具；非内容正文。',
};

// ---------------------------------------------------------------------------
// formation_schema（候选库，非配额）
// ---------------------------------------------------------------------------
const formationEarly = {
  id: 'formation.early.ancestral-order-w0',
  scope: { allowed_era_bands: ['B0', 'B1', 'B2'], allowed_regions: ['OZ-01', 'OZ-04', 'OZ-06', 'OZ-07', 'OZ-11', 'OZ-12', 'OZ-13'] },
  origin_cases: ['新石器农业村社的祖先祭祀与礼物互惠（W0 夹具）'],
  required_concepts: ['term.early.ancestor-rites', 'term.early.reciprocity', 'term.early.sacred-order'],
  appears_if: ['lineage_order', 'ritual_specialists', 'gift_exchange'],
  cannot_if: ['print_or_public_discussion'],
  forbidden_contexts: ['以现代政治范畴命名'],
  carrier_roles: ['lineage_elders', 'ritual_specialists'],
  institution_types: ['祠庙—祭坛', '村社议事'], channel_types: ['口传', '祭祀集会'],
  claim_slots: ['authority', 'obligation', 'membership'],
  naming_policy: '用当时话语（祭祀、谱系、互惠、长老）命名，禁现代标签',
  split_if: ['祭司与长老争权'], fuse_if: ['与王权祭祀合流'], decline_if: ['祖先祭祀衰而王权神授独大'],
  anachronism_guard: '早档不得生成现代政治范畴；只登记当时可援引的概念与载体',
  test_samples: [
    { era_band: 'B0', region: 'OZ-12', non_europe: true, note: '澳大利亚原住民（W0 夹具样本，非内容正文）' },
    { era_band: 'B1', region: 'OZ-06', non_europe: true, note: '两河早期国家（W0 夹具样本）' },
    { era_band: 'B2', region: 'OZ-07', non_europe: false, note: '地中海城邦（W0 夹具样本）' },
  ],
  notes: '候选库条目，非家族清单、非配额（W0 夹具）。',
};

const formationPublicRights = {
  id: 'formation.modern.public-rights-w0',
  scope: { allowed_era_bands: ['B5'], allowed_regions: ['OZ-01', 'OZ-02', 'OZ-04', 'OZ-06', 'OZ-07', 'OZ-08'] },
  origin_cases: ['晚清民权—议会话语（W0 夹具）', '明治自由民权（W0 夹具）'],
  required_concepts: ['term.modern.liberalism', 'term.modern.nationalism'],
  appears_if: ['print_or_public_discussion', 'representative_institutions', 'commercial_cities_literate_network'],
  cannot_if: ['individual_legal_subject 缺位'],
  forbidden_contexts: ['在早于 1812 的语境中作 emic 名称'],
  carrier_roles: ['bourgeois_publicists', 'lawyers_publishers_network'],
  institution_types: ['报馆', '学会', '议会'], channel_types: ['报刊', '请愿', '集会'],
  claim_slots: ['authority', 'obligation', 'membership', 'wealth_labor'],
  naming_policy: '用当时话语（民权、议会、权利、自由〔经译介〕）命名；现代标签只作今语注',
  split_if: ['改良与革命分途'], fuse_if: ['与民族—自决合流'], decline_if: ['被压制或收编'],
  anachronism_guard: '不得在 B0–B4 或以未满足的出现条件生成；借用须网络边+翻译链+载体',
  test_samples: [
    { era_band: 'B5', region: 'OZ-01', non_europe: true, note: '晚清（W0 夹具样本）' },
    { era_band: 'B5', region: 'OZ-07', non_europe: false, note: '英国（W0 夹具样本）' },
  ],
  notes: '候选库条目，非家族清单、非配额（W0 夹具）。',
};

export const POSITIVE_FIXTURES = [
  { id: traditionClassics.id, type: 'tradition', data: traditionClassics },
  { id: currentAncestor.id, type: 'current_idea', data: currentAncestor },
  { id: currentMinquan.id, type: 'current_idea', data: currentMinquan },
  { id: traditionWorkers.id, type: 'tradition', data: traditionWorkers },
  { id: currentSocialist.id, type: 'current_idea', data: currentSocialist },
  { id: programGongche.program_id, type: 'program', data: programGongche },
  { id: goalZijiang.id, type: 'goal_cluster', data: goalZijiang },
  { id: policyZijiang.id, type: 'policy', data: policyZijiang },
  { id: relationTenant.id, type: 'relation_instance', data: relationTenant },
  { id: actorReformers.id, type: 'actor', data: actorReformers },
  { id: institutionAcademy.id, type: 'institution', data: institutionAcademy },
  { id: eraContextOz01B5.id, type: 'era_context', data: eraContextOz01B5 },
  { id: dossierLateQing.id, type: 'dossier', data: dossierLateQing },
  { id: seatFixture.id, type: 'seat', data: seatFixture },
  { id: eventJiawu.id, type: 'event', data: eventJiawu },
  { id: outcomeJiawu.id, type: 'outcome', data: outcomeJiawu },
  { id: formationEarly.id, type: 'formation_schema', data: formationEarly },
  { id: formationPublicRights.id, type: 'formation_schema', data: formationPublicRights },
];

export const POSITIVE_BY_ID = Object.fromEntries(POSITIVE_FIXTURES.map((f) => [f.id, f]));
export const POSITIVE_DATA = Object.fromEntries(POSITIVE_FIXTURES.map((f) => [f.id, f.data]));
