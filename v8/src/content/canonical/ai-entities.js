// 《执国》v8.1 canonical：AI-only / 世界体系实体（W1 补全）
// 非可玩席：以 AI 六环实体或网络行动者存在（可被贸易、战争、传教、征服、条约、疫病等触及，亦能动）。
// 分布：13 操作区全覆盖；不只原住民/非国家/殖民地——含小城邦/港市、商业共和国、商团/教团/公司/海盗/雇佣兵、
// 汗国/公国/土邦/王国/修会领、逃奴/移民/边疆社会，以及无国家部落与游群。
// 真实性：真实为主干；无单一政体/史料稀薄者标 composite/mixed 并注 compositeProvenance；
// evidence=[]、disputes=[]、sourceConfidence=null 为占位（W1+ 史料核定回填）；不写死未核定的真人物细节。
// 不写规则/脚本加成：本文件只给实体与初始条件；AI 同六环、无隐藏加成。
import { AREA_BY_ID } from './areas.js';

export const AI_ENTITY_CATEGORIES = [
  { id: 'foragers_horticulturalists', name: '游群/园艺/渔猎小群', plannedMin: 3, plannedMax: 4, note: '因纽特、萨米、西伯利亚诸族、桑人、非洲中南部猎民、亚马孙低地、菲律宾—台湾南岛等；以区域进程/集体行动者呈现，不写成"原始"' },
  { id: 'stateless_tribes_confederacies', name: '无国家部落与联盟', plannedMin: 12, plannedMax: 14, note: '贝都因、图阿雷格、库尔德部落、高加索诸族、克里克/切罗基、苏族、休伦、阿帕奇、欧亚草原小汗国等（马普切已在同批可玩）' },
  { id: 'small_city_states_ports_oases', name: '小城邦/港市/绿洲', plannedMin: 5, plannedMax: 6, note: '腓尼基推罗/西顿、希腊与意大利诸邦、斯瓦希里诸城、东南亚港市、中亚绿洲、豪萨诸城、约鲁巴诸城、贝都因商路节点' },
  { id: 'merchants_orders_companies_pirates_mercenaries', name: '商团/教团/公司/海盗/佣兵', plannedMin: 10, plannedMax: 12, note: '粟特商人、亚美尼亚与犹太商贸网络、华人/印度商人侨居网；苏菲教团、耶稣会/多明我会、瓦克夫；哈德逊湾公司、马尼拉商人团；巴巴里海盗、维京/瓦良格、哥萨克、瑞士佣兵' },
  { id: 'small_kingdoms_khanates_principalities', name: '小王国/汗国/土邦/公国/修会领', plannedMin: 26, plannedMax: 29, note: '金帐/察合台/伊儿汗国、花剌子模、亚齐—柔佛—文莱—苏禄、拉杰普特/锡克/海得拉巴、诺夫哥罗德、热那亚/佛罗伦萨、条顿/医院骑士团、教宗国、豪萨诸城、伊费—奥约、阿达尔、富塔贾隆、穆塔帕、布尔共和国等' },
  { id: 'religious_scholarly_networks', name: '宗教/学术网络', plannedMin: 3, plannedMax: 5, note: '教廷/大公会议、哈里发—乌里玛网络、佛教僧团网络、书院—科举网络、大学—印刷—学会—启蒙书信网' },
  { id: 'maroon_migrant_frontier_societies', name: '逃奴/移民/边疆社会', plannedMin: 3, plannedMax: 4, note: '马鲁恩、帕尔马雷斯、哥萨克自由民、华工/印度契约工、淘金与边疆移民、契约奴与学徒迁徙网' },
  { id: 'trading_leagues_merchant_republics', name: '同盟/商业共和国/海商网络', plannedMin: 6, plannedMax: 8, note: '汉萨同盟、瑞士邦联、热那亚/佛罗伦萨、诺夫哥罗德、闽粤海商—海上武装、东南亚华人甲必丹—港主网络、斐济—汤加—萨摩亚航海网络' },
];

const uniq = (a) => [...new Set(a)];

/** 工厂：把紧凑作者输入展开为 canonical AI 实体（camel + snake 别名） */
function makeAiEntity(d) {
  const area = AREA_BY_ID[d.area];
  if (!area) throw new Error(`unknown area ${d.area} for AI entity ${d.slug}`);
  const category = AI_ENTITY_CATEGORIES.find((c) => c.id === d.category);
  if (!category) throw new Error(`unknown AI category ${d.category} for ${d.slug}`);
  const compositeMark = d.composite ?? 'none';
  const realNameStatus = d.realNameStatus ?? (compositeMark === 'composite' ? 'composite' : compositeMark === 'mixed' ? 'mixed' : 'historical_draft');
  return {
    id: `ai.${area.code}.${d.slug}`,
    slug: d.slug,
    name: d.name,
    nameEn: d.nameEn ?? null,
    aiOnly: true,
    isAiOnly: true,
    categoryId: d.category,
    category_id: d.category,
    categoryName: category.name,
    category_name: category.name,
    polityClass: d.polityClass ?? d.category,
    polity_class: d.polityClass ?? d.category,
    mode: d.mode ?? 'ai',
    areaId: area.id,
    area_id: area.id,
    op_zone_id: area.id,
    areaIds: uniq([area.id, ...(d.areas ?? [])]),
    area_ids: uniq([area.id, ...(d.areas ?? [])]),
    subregionIds: d.sr ?? [],
    activeFromYear: d.from ?? null,
    active_from_year: d.from ?? null,
    activeToYear: d.to ?? null,
    active_to_year: d.to ?? null,
    activeLabel: d.label ?? null,
    active_label: d.label ?? null,
    summary: d.summary,
    positioning: d.summary,
    networkIds: d.networks ?? [],
    network_ids: d.networks ?? [],
    relations: d.relations ?? [],
    sourceNote: d.sourceNote ?? '',
    compositeMark,
    compositeProvenance: d.compositeProvenance ?? (compositeMark === 'none' ? '' : '复合处境/网络：无单一政体或史料稀薄，按终稿复合标注处理；何者据证/何者复合见 W1+ 证据字段。'),
    realNameStatus,
    evidence: d.evidence ?? [],
    disputes: d.disputes ?? [],
    sourceConfidence: d.sourceConfidence ?? null,
    tags: d.tags ?? [],
    w1Status: 'enumerated_w1_lite',
  };
}

/** 72 个 AI-only/世界体系实体（W1 名单；W2+ 可补 dossier/证据，不在此写死人物细节） */
const raw = [
  // ── OZ-01 东亚核心（3）──

  { slug: 'southwest-tusi', name: '西南土司诸部', category: 'stateless_tribes_confederacies', area: 'OZ-01', from: 1300, to: 1950, label: '13–20世纪', networks: ['NET-10'], relations: ['与 seat.east-asia-core.ming-qing 朝贡—土司—改土归流', '与 seat.east-asia-core.late-qing 边疆行政'], composite: 'mixed', summary: '西南山地土司—苗彝诸部：朝贡—土司—改土归流；世袭酋长—村社—山地贸易；非单一政体' },
  { slug: 'min-yue-sea-merchants', name: '闽粤海商—海上武装', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-01', areas: ['OZ-05'], from: 1500, to: 1900, label: '16–19世纪', networks: ['NET-01', 'NET-03'], relations: ['与 seat.east-asia-core.ming-qing 海禁/朝贡/广州口岸', '与 seat.southeast-asia.malacca、seat.southeast-asia.dutch-east-indies 港口与走私'], composite: 'mixed', summary: '闽粤海商—海盗—港主网络：海禁—走私—雇兵—南洋港市；王直/郑氏等为时人示例，W1 不写死细节' },
  { slug: 'shanxi-huizhou-merchants', name: '晋商—徽商网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-01', from: 1400, to: 1900, label: '15–20世纪', networks: ['NET-02', 'NET-11'], relations: ['与 seat.east-asia-core.ming-qing 盐法/边镇/票号', '与 seat.europe-mediterranean.russia 恰克图—茶叶'], composite: 'none', summary: '晋商票号—徽商盐典茶：跨区贸易—信用—宗族；盐引—边贸—票号；非单一商号' },

  // ── OZ-02 东北亚（4）──
  { slug: 'ainu', name: '阿伊努（虾夷）', category: 'foragers_horticulturalists', area: 'OZ-02', from: 1200, to: 1900, label: '13–19世纪', networks: ['NET-04', 'NET-10'], relations: ['与 seat.northeast-asia.tokugawa 松前—虾夷地交易', '与 seat.east-asia-core.ming-qing 山丹交易'], composite: 'mixed', compositeProvenance: '复合处境：北海道—库页岛—千岛渔猎—交换人群；非单一民族国家。', summary: '阿伊努（虾夷）：渔猎—交换—册封/交易—熊祭；被和人/松前藩—明治国家边缘化' },
  { slug: 'jurchen-manchu-clans', name: '女真—满洲诸部', category: 'stateless_tribes_confederacies', area: 'OZ-02', areas: ['OZ-01'], from: 1400, to: 1650, label: '15–17世纪', networks: ['NET-10'], relations: ['与 seat.east-asia-core.ming-qing 朝贡—互市—联姻—后金/清', '与 seat.northeast-asia.joseon 朝鲜边市'], composite: 'mixed', summary: '建州—海西—野人女真：部族—贸易—朝贡—联盟；后金—清崛起前的诸部（非自动连续体）' },
  { slug: 'tsushima-hakata-ningbo-merchants', name: '对马—博多—宁波海商网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-02', areas: ['OZ-01'], from: 1400, to: 1800, label: '15–18世纪', networks: ['NET-01', 'NET-10'], relations: ['与 seat.east-asia-core.ming-qing、seat.northeast-asia.joseon、seat.northeast-asia.tokugawa 勘合—海禁—通信使'], composite: 'mixed', summary: '对马—博多—宁波：勘合贸易—倭寇—华侨居留—对马藩；穿梭中日朝的海商网络' },
  { slug: 'honji-temple-networks', name: '日本寺社—本山网络', category: 'religious_scholarly_networks', area: 'OZ-02', from: 1500, to: 1900, label: '16–19世纪', networks: ['NET-07', 'NET-10'], relations: ['与 seat.northeast-asia.tokugawa 寺请—宗门改—本山—檀家'], composite: 'mixed', summary: '本山—末寺—檀家—讲社：宗教组织—户籍—教育—金融；非单一教团' },

  // ── OZ-03 内亚—草原—青藏（7）──
  { slug: 'golden-horde', name: '金帐汗国（术赤兀鲁思）', category: 'small_kingdoms_khanates_principalities', area: 'OZ-03', areas: ['OZ-07'], from: 1240, to: 1502, label: '1240s–1502', networks: ['NET-02', 'NET-05', 'NET-06'], relations: ['与 seat.europe-mediterranean.russia 纳贡—包税', '与 seat.europe-mediterranean.genoa、venice 克里米亚商站', '与 伊儿汗国/察合台'], composite: 'none', summary: '钦察草原—伏尔加—罗斯纳贡—克里米亚贸易；汗—部族贵族—征税/包税' },
  { slug: 'chagatai-moghulistan', name: '察合台—莫卧儿斯坦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-03', from: 1225, to: 1680, label: '13–17世纪', networks: ['NET-02', 'NET-05'], relations: ['与 seat.inner-asia.timurid、seat.inner-asia.silk-road-oasis、seat.inner-asia.mongol-empire'], composite: 'none', summary: '河中—突厥斯坦—天山草原：汗—部族—绿洲城市；帖木儿兴起前的河中' },
  { slug: 'il-khanate', name: '伊儿汗国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-03', areas: ['OZ-06'], from: 1256, to: 1335, label: '1256–1335', networks: ['NET-02', 'NET-09'], relations: ['与 seat.west-asia-north-africa.umayyad-abbasid 记忆/哈里发', '与 seat.west-asia-north-africa.mamluk 对抗', '与 金帐汗国/察合台'], composite: 'none', summary: '波斯—两河—高加索：蒙古汗—波斯官僚—伊斯兰化；合赞/完者都改革' },
  { slug: 'oirat-khalkha', name: '卫拉特—喀尔喀蒙古诸部', category: 'stateless_tribes_confederacies', area: 'OZ-03', from: 1400, to: 1750, label: '15–18世纪', networks: ['NET-05', 'NET-07'], relations: ['与 seat.inner-asia.ganden-phodrang、seat.east-asia-core.ming-qing、seat.inner-asia.dzungar-kazakh'], composite: 'mixed', summary: '卫拉特—喀尔喀—和硕特：部族联盟—盟誓—藏传佛教—商道；非单一汗国' },
  { slug: 'kokand-bukhara-khiva', name: '浩罕—布哈拉—希瓦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-03', from: 1500, to: 1876, label: '16–19世纪', networks: ['NET-02', 'NET-09', 'NET-06'], relations: ['与 seat.europe-mediterranean.russia、seat.east-asia-core.ming-qing（新疆）、seat.inner-asia.silk-road-oasis'], composite: 'mixed', summary: '河中三汗国—绿洲灌溉—商队—伊斯兰学术—奴隶贸易；夹俄/清/波斯' },
  { slug: 'siberian-khanate', name: '西伯利亚汗国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-03', from: 1460, to: 1598, label: '1460–1598', networks: ['NET-02', 'NET-06'], relations: ['与 seat.europe-mediterranean.russia（扩张）', '与 哥萨克/皮毛贸易'], composite: 'none', summary: '秋明—西伯利亚：突厥—鞑靼汗—皮毛贡赋—俄属扩张；被俄罗斯吞并' },
  { slug: 'sogdian-merchants', name: '粟特商人网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-03', areas: ['OZ-06', 'OZ-01'], from: 300, to: 900, label: '4–9世纪', networks: ['NET-02', 'NET-07', 'NET-11'], relations: ['与 seat.east-asia-core.tang-song、seat.west-asia-north-africa.iranian-empire、seat.west-asia-north-africa.umayyad-abbasid 贸易—使节—宗教'], composite: 'mixed', summary: '撒马尔罕—粟特—于阗—长安—敦煌：商队—侨居—祆教/摩尼教/佛教；跨欧亚商业—宗教网络' },

  // ── OZ-04 南亚（6）──
  { slug: 'rajput-states', name: '拉杰普特诸邦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-04', from: 700, to: 1947, label: '8–20世纪', networks: ['NET-01', 'NET-11'], relations: ['与 seat.south-asia.mughal、seat.south-asia.british-india 土邦—自治'], composite: 'mixed', summary: '拉杰普特—王公—宗族—骑兵：拉贾斯坦—中印；莫卧儿/英属下的土邦与自治' },
  { slug: 'sikh-empire', name: '锡克帝国（拉合尔）', category: 'small_kingdoms_khanates_principalities', area: 'OZ-04', from: 1799, to: 1849, label: '1799–1849', networks: ['NET-09', 'NET-11'], relations: ['与 seat.south-asia.british-india 战争/吞并', '与 阿富汗/克什米尔'], composite: 'none', summary: '锡克教团—卡尔萨—拉合尔杜尔巴：军事—财政—旁遮普；兰吉特·辛格（W1 不写死细节）' },
  { slug: 'hyderabad-nizam', name: '海得拉巴土邦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-04', from: 1724, to: 1948, label: '1724–1948', networks: ['NET-11', 'NET-14'], relations: ['与 seat.south-asia.british-india 驻军—土邦—贡赋'], composite: 'none', summary: '尼扎姆—德干—贡赋—英属驻军/土邦；莫卧儿后继的德干大国' },
  { slug: 'kandy', name: '康提王国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-04', from: 1592, to: 1815, label: '1592–1815', networks: ['NET-01', 'NET-07'], relations: ['与 荷属/seat.europe-mediterranean.iberia、seat.south-asia.british-india 锡兰'], composite: 'none', summary: '斯里兰卡高地—僧伽罗王—佛寺—种姓—徭役；荷/英殖民前独立' },
  { slug: 'gujarati-bengali-bankers', name: '古吉拉特—孟加拉商人与银行家网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-04', from: 1500, to: 1900, label: '16–19世纪', networks: ['NET-01', 'NET-11'], relations: ['与 seat.south-asia.mughal、seat.south-asia.british-india、seat.southeast-asia.malacca 港市—信贷'], composite: 'mixed', summary: '古吉拉特—信德—孟加拉—切蒂亚尔：汇兑—信贷—港市—殖民中介；印度洋商业网络' },
  { slug: 'naga-mizo-highlanders', name: '那加—米佐山地部落', category: 'stateless_tribes_confederacies', area: 'OZ-04', from: 1500, to: 1947, label: '16–20世纪', networks: ['NET-10'], relations: ['与 seat.south-asia.british-india 边疆行政—传教', '与 缅甸诸邦'], composite: 'composite', summary: '东北印度—缅北山地：世系—村社—交换—自治；被殖民行政边缘化；非单一部族' },

  // ── OZ-05 东南亚（6）──
  { slug: 'aceh-sultanate', name: '亚齐苏丹国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-05', from: 1496, to: 1904, label: '1496–1904', networks: ['NET-01', 'NET-09'], relations: ['与 seat.southeast-asia.malacca 之后的海峡—印度洋枢纽', '与 seat.southeast-asia.dutch-east-indies 战争'], composite: 'none', summary: '北大港—胡椒—伊斯兰—海上圣战—朝贡圈；马六甲之后的海峡—印度洋枢纽' },
  { slug: 'johor-riau', name: '柔佛—廖内苏丹国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-05', from: 1528, to: 1911, label: '1528–1911', networks: ['NET-01', 'NET-09'], relations: ['与 seat.southeast-asia.malacca 继承', '与 seat.southeast-asia.dutch-east-indies 保护/贸易'], composite: 'none', summary: '马六甲继承者—群岛—海峡贸易—马来—伊斯兰；柔佛—廖内' },
  { slug: 'brunei-sultanate', name: '文莱苏丹国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-05', from: 1368, to: 1888, label: '1368–1888', networks: ['NET-01', 'NET-09'], relations: ['与 seat.southeast-asia.spanish-philippines、seat.europe-mediterranean.england-britain 婆罗洲'], composite: 'none', summary: '婆罗洲北岸—港市—朝贡—香料/樟脑—海权；文莱苏丹国' },
  { slug: 'sulu-sultanate', name: '苏禄苏丹国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-05', from: 1405, to: 1898, label: '1405–1898', networks: ['NET-01', 'NET-09', 'NET-13'], relations: ['与 seat.southeast-asia.spanish-philippines 对抗/条约', '与 婆罗洲—苏拉威西贸易—奴役'], composite: 'none', summary: '苏禄—婆罗洲东北—贸易—奴役—海盗—朝贡；西属菲律宾对抗' },
  { slug: 'javanese-balinese-states', name: '爪哇—巴厘诸邦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-05', from: 1500, to: 1908, label: '16–20世纪', networks: ['NET-01', 'NET-09'], relations: ['与 seat.southeast-asia.dutch-east-indies 属邦—战争', '与 seat.southeast-asia.maritime-srivijaya-majapahit 记忆'], composite: 'mixed', summary: '马打蓝—井里汶—巴厘：稻作—村社—寺庙—属邦；荷属东印度前与属邦化' },
  { slug: 'chinese-captains-kangchu', name: '东南亚华人甲必丹—港主网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-05', from: 1600, to: 1900, label: '17–19世纪', networks: ['NET-01', 'NET-03', 'NET-06'], relations: ['与 seat.southeast-asia.dutch-east-indies、seat.southeast-asia.malacca、seat.southeast-asia.johor-riau 包税—港主—种植园'], composite: 'mixed', summary: '巴达维亚—马六甲—柔佛—槟城—廖内：甲必丹—港主—包税—种植园—秘密会社；华人侨居商业网络' },

  // ── OZ-06 西亚—北非（7）──
  { slug: 'tyre-sidon', name: '腓尼基推罗—西顿', category: 'small_city_states_ports_oases', area: 'OZ-06', from: -1200, to: -332, label: '前1200–前332', networks: ['NET-01', 'NET-14'], relations: ['与 seat.europe-mediterranean.carthage 殖民母邦', '与 seat.west-asia-north-africa.mesopotamia、seat.west-asia-north-africa.iranian-empire 贡赋/臣服'], composite: 'mixed', summary: '腓尼基城邦—海上贸易—字母—殖民地（迦太基等）—贡赋；推罗/西顿/比布鲁斯' },
  { slug: 'fatimid-caliphate', name: '法蒂玛哈里发国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-06', from: 909, to: 1171, label: '909–1171', networks: ['NET-01', 'NET-09', 'NET-06'], relations: ['与 seat.west-asia-north-africa.umayyad-abbasid 竞争', '与 seat.west-asia-north-africa.mamluk 前身', '与 印度洋贸易'], composite: 'none', summary: '马格里布—埃及—黎凡特—红海：哈里发—迪万—包税—伊斯玛仪派—开罗' },
  { slug: 'khwarazm', name: '花剌子模', category: 'small_kingdoms_khanates_principalities', area: 'OZ-06', areas: ['OZ-03'], from: 1077, to: 1231, label: '1077–1231', networks: ['NET-02', 'NET-09'], relations: ['与 seat.inner-asia.mongol-empire 蒙古征服', '与 seat.west-asia-north-africa.iranian-empire 记忆'], composite: 'none', summary: '阿姆河—波斯—中亚：突厥苏丹—灌溉—商队—伊斯兰学术；蒙古征服前' },
  { slug: 'oman-zanzibar', name: '阿曼—桑给巴尔', category: 'small_kingdoms_khanates_principalities', area: 'OZ-06', areas: ['OZ-08'], from: 1698, to: 1890, label: '1698–1890', networks: ['NET-01', 'NET-06', 'NET-13'], relations: ['与 seat.sub-saharan-africa.swahili-city-states、seat.sub-saharan-africa.east-african-caravan 商队—奴隶贸易'], composite: 'none', summary: '阿曼—东非海岸：伊巴德派—帆船—丁香—奴隶贸易；桑给巴尔苏丹国' },
  { slug: 'mecca-sharifs', name: '麦加谢里夫—汉志', category: 'small_kingdoms_khanates_principalities', area: 'OZ-06', from: 968, to: 1925, label: '968–1925', networks: ['NET-09', 'NET-01'], relations: ['与 seat.west-asia-north-africa.ottoman、seat.west-asia-north-africa.mamluk 朝觐—保护'], composite: 'none', summary: '麦加—麦地那：谢里夫—朝觐—商路—部落—奥斯曼/瓦哈比之间' },
  { slug: 'barbary-corsairs', name: '巴巴里海盗城邦', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-06', from: 1500, to: 1830, label: '16–19世纪', networks: ['NET-01', 'NET-06', 'NET-13'], relations: ['与 seat.west-asia-north-africa.ottoman 名义宗主权', '与 seat.europe-mediterranean.england-britain、france 条约/封锁'], composite: 'none', summary: '阿尔及尔—突尼斯—的黎波里—萨累：海盗—赎金—奴隶—奥斯曼名义—欧洲国家；城邦—海盗网络' },
  { slug: 'sufi-orders', name: '苏菲教团网络', category: 'religious_scholarly_networks', area: 'OZ-06', areas: ['OZ-08', 'OZ-04'], from: 1100, to: 1900, label: '12–19世纪', networks: ['NET-09', 'NET-01'], relations: ['与 seat.sub-saharan-africa.sokoto、seat.south-asia.mughal 等 道统—圣徒—朝觐'], composite: 'mixed', summary: '卡迪里耶—沙兹里耶—提加尼耶等：道堂—谢赫—朝觐—商路—圣徒崇拜；跨区宗教网络' },

  // ── OZ-07 欧洲—地中海（8）──
  { slug: 'hanseatic-league', name: '汉萨同盟', category: 'trading_leagues_merchant_republics', area: 'OZ-07', from: 1356, to: 1669, label: '1356–1669', networks: ['NET-01', 'NET-11'], relations: ['与 seat.europe-mediterranean.novgorod、seat.europe-mediterranean.england-britain、seat.europe-mediterranean.dutch-republic 商站—特权'], composite: 'mixed', summary: '吕贝克—汉堡—不来梅—布鲁日—诺夫哥罗德：商站—议会—特权—海军；城市商业同盟（非国家）' },
  { slug: 'teutonic-order-state', name: '条顿骑士团国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-07', from: 1226, to: 1525, label: '1226–1525', networks: ['NET-01', 'NET-08'], relations: ['与 seat.europe-mediterranean.poland-lithuania 战争', '与 seat.europe-mediterranean.hanseatic-league 谷物贸易'], composite: 'none', summary: '普鲁士—波罗的海：修会—城堡—农奴—谷物—汉萨贸易；修会领' },
  { slug: 'hospitaller', name: '医院骑士团（罗得—马耳他）', category: 'small_kingdoms_khanates_principalities', area: 'OZ-07', from: 1310, to: 1798, label: '1310–1798', networks: ['NET-01', 'NET-08'], relations: ['与 seat.west-asia-north-africa.ottoman 对抗', '与 seat.europe-mediterranean.iberia、france 宫廷网络'], composite: 'none', summary: '罗得—马耳他：修会—海军—海盗—医院—欧洲宫廷网络；修会领' },
  { slug: 'genoa', name: '热那亚共和国', category: 'trading_leagues_merchant_republics', area: 'OZ-07', from: 1099, to: 1797, label: '1099–1797', networks: ['NET-01', 'NET-02', 'NET-03'], relations: ['与 seat.europe-mediterranean.venice 竞争', '与 seat.europe-mediterranean.iberia 大西洋贸易', '与 金帐汗国 克里米亚商站'], composite: 'none', summary: '热那亚—黑海—地中海—伊比利亚大西洋：商馆—船队—银行—家族—雇佣兵；商业共和国' },
  { slug: 'florence', name: '佛罗伦萨共和国', category: 'trading_leagues_merchant_republics', area: 'OZ-07', from: 1115, to: 1532, label: '1115–1532', networks: ['NET-01', 'NET-11'], relations: ['与 seat.europe-mediterranean.venice、genoa 金融—羊毛', '与 seat.europe-mediterranean.papal-states 教廷财政'], composite: 'none', summary: '羊毛—银行—行会—共和—美第奇：城市国家—人文主义—雇佣兵；商业共和国' },
  { slug: 'novgorod', name: '诺夫哥罗德共和国', category: 'trading_leagues_merchant_republics', area: 'OZ-07', from: 1136, to: 1478, label: '1136–1478', networks: ['NET-01', 'NET-02'], relations: ['与 seat.europe-mediterranean.russia 莫斯科吞并', '与 seat.europe-mediterranean.hanseatic-league 商站'], composite: 'none', summary: '维彻—大主教—皮毛—汉萨—波罗的海—东欧河流商路；商业共和国' },
  { slug: 'swiss-confederacy', name: '瑞士邦联', category: 'trading_leagues_merchant_republics', area: 'OZ-07', from: 1291, to: 1798, label: '1291–1798', networks: ['NET-11'], relations: ['与 seat.europe-mediterranean.france、seat.europe-mediterranean.prussia-germany 雇佣兵—条约'], composite: 'mixed', summary: '州—同盟—山地公社—长矛雇佣兵—自治特许；联盟（非单一国家）' },
  { slug: 'papal-states', name: '教宗国', category: 'religious_scholarly_networks', area: 'OZ-07', from: 756, to: 1870, label: '756–1870', networks: ['NET-08', 'NET-11'], relations: ['与 seat.europe-mediterranean.iberia、france、prussia-germany 教会—教产—外交'], composite: 'none', summary: '圣座—教廷—主教—修会—什一税/教产—意大利领地；宗教—政治复合体' },

  // ── OZ-08 撒哈拉以南非洲（8）──
  { slug: 'hausa-city-states', name: '豪萨诸城（卡诺—卡齐纳—扎里亚）', category: 'small_city_states_ports_oases', area: 'OZ-08', from: 1000, to: 1800, label: '11–18世纪', networks: ['NET-06', 'NET-09'], relations: ['与 seat.sub-saharan-africa.sokoto 圣战/并入', '与 seat.sub-saharan-africa.kanem-bornu、seat.sub-saharan-africa.mali-songhai 商道'], composite: 'mixed', summary: '豪萨城邦—城墙—集市—手工业—奴隶—伊斯兰—贡赋；诸城并立' },
  { slug: 'ife-oyo-yoruba', name: '伊费—奥约—约鲁巴诸邦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-08', from: 1000, to: 1900, label: '11–19世纪', networks: ['NET-06', 'NET-09', 'NET-13'], relations: ['与 seat.sub-saharan-africa.benin、seat.sub-saharan-africa.dahomey 战争—贸易', '与 大西洋奴隶贸易'], composite: 'mixed', summary: '伊费—奥约—贝宁湾：圣王—城市—贡赋—骑兵—大西洋奴隶贸易；诸邦并立' },
  { slug: 'adai-sultanate', name: '阿达尔苏丹国', category: 'small_kingdoms_khanates_principalities', area: 'OZ-08', from: 1415, to: 1577, label: '1415–1577', networks: ['NET-09', 'NET-01'], relations: ['与 seat.sub-saharan-africa.ethiopia 战争', '与 seat.west-asia-north-africa.ottoman、seat.west-asia-north-africa.oman-zanzibar 红海贸易'], composite: 'none', summary: '哈勒尔—阿达尔：索马里—阿比西尼亚—伊斯兰—火器—红海贸易；阿达尔苏丹国' },
  { slug: 'futa-jallon', name: '富塔贾隆—富塔托罗', category: 'small_kingdoms_khanates_principalities', area: 'OZ-08', from: 1727, to: 1896, label: '1727–1896', networks: ['NET-09', 'NET-06'], relations: ['与 seat.sub-saharan-africa.asante、seat.sub-saharan-africa.mali-songhai 记忆', '与 seat.europe-mediterranean.france 塞内加尔'], composite: 'mixed', summary: '富拉尼—图库勒尔：圣战—埃米尔—贡赋—伊斯兰—奴隶；西非伊斯兰改革国家' },
  { slug: 'mutapa', name: '穆塔帕', category: 'small_kingdoms_khanates_principalities', area: 'OZ-08', from: 1430, to: 1760, label: '1430–1760', networks: ['NET-01', 'NET-13'], relations: ['与 seat.sub-saharan-africa.great-zimbabwe 延续/竞争', '与 seat.europe-mediterranean.iberia（葡萄牙）'], composite: 'none', summary: '津巴布韦高原—黄金—印度洋—葡萄牙—赞比西；大津巴布韦之后' },
  { slug: 'east-african-caravan', name: '东非商队—奴隶贸易网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-08', from: 1700, to: 1900, label: '18–19世纪', networks: ['NET-06', 'NET-13', 'NET-01'], relations: ['与 seat.sub-saharan-africa.swahili-city-states、seat.sub-saharan-africa.oman-zanzibar 贸易—奴隶—象牙—丁香'], composite: 'mixed', summary: '桑给巴尔—捷伊—尼亚姆韦齐—乌吉吉：丁香—象牙—奴隶—枪炮；商队—奴隶贸易网络' },
  { slug: 'tuareg-tubu-caravans', name: '图阿雷格—图布商队', category: 'stateless_tribes_confederacies', area: 'OZ-08', areas: ['OZ-06'], from: 1400, to: 1900, label: '15–19世纪', networks: ['NET-06', 'NET-09', 'NET-13'], relations: ['与 seat.west-asia-north-africa.morocco、seat.sub-saharan-africa.sokoto 商道—保护费—奴隶'], composite: 'mixed', summary: '撒哈拉—萨赫勒：骆驼—盐—金—奴隶—向导—护卫—绿洲；跨撒哈拉商队网络' },
  { slug: 'boer-republics', name: '布尔共和国（奥兰治/德兰士瓦）', category: 'small_kingdoms_khanates_principalities', area: 'OZ-08', from: 1836, to: 1902, label: '1836–1902', networks: ['NET-14', 'NET-06'], relations: ['与 seat.sub-saharan-africa.cape-colony、seat.sub-saharan-africa.zulu 边疆战争', '与 seat.europe-mediterranean.england-britain 英布战争'], composite: 'none', summary: '大迁徙—布尔农牧—共和国—淘金—英布战争；与祖鲁/索托/英国；移民殖民政权' },

  // ── OZ-09 北美洲（7）──
  { slug: 'natchez-creek-choctaw', name: '纳奇兹—克里克—乔克托诸酋邦', category: 'stateless_tribes_confederacies', area: 'OZ-09', from: 1500, to: 1830, label: '16–19世纪', networks: ['NET-12', 'NET-14'], relations: ['与 seat.north-america.british-north-america-usa、seat.north-america.huron-wendat 贸易—战争—条约'], composite: 'mixed', summary: '密西西比—海湾：酋邦—玉米—贸易—奴隶—欧洲接触—转型/迁移；诸酋邦并立' },
  { slug: 'five-nations', name: '切罗基—克里克—乔克托—奇卡索（五族）', category: 'stateless_tribes_confederacies', area: 'OZ-09', from: 1600, to: 1830, label: '17–19世纪', networks: ['NET-14', 'NET-12'], relations: ['与 seat.north-america.british-north-america-usa 贸易—战争—印第安人迁移'], composite: 'mixed', summary: '东南林地—议事会—亲属—种植园—奴隶—印第安人迁移；"五族"为殖民/条约框架下的集合' },
  { slug: 'lakota-confederacy', name: '苏族—拉科塔联盟', category: 'stateless_tribes_confederacies', area: 'OZ-09', from: 1700, to: 1890, label: '18–19世纪', networks: ['NET-12'], relations: ['与 seat.north-america.british-north-america-usa 条约—战争—保留地', '与 seat.north-america.british-canada 边境'], composite: 'mixed', summary: '大平原—马—野牛—军事社会—太阳舞—条约—保留地；拉科塔/达科他诸部联盟' },
  { slug: 'apache-navajo', name: '阿帕奇—纳瓦霍', category: 'stateless_tribes_confederacies', area: 'OZ-09', from: 1500, to: 1900, label: '16–19世纪', networks: ['NET-12', 'NET-14'], relations: ['与 seat.north-america.british-north-america-usa、seat.north-america.mexico-republic 边疆战争—条约'], composite: 'mixed', summary: '西南—牧羊/劫掠—纳瓦霍织毯—阿帕奇战争—保留地；阿帕奇/纳瓦霍诸群' },
  { slug: 'huron-wendat', name: '休伦—温达特联盟', category: 'stateless_tribes_confederacies', area: 'OZ-09', from: 1500, to: 1650, label: '16–17世纪', networks: ['NET-12', 'NET-08'], relations: ['与 seat.north-america.iroquois 战争', '与 seat.europe-mediterranean.france 毛皮—传教'], composite: 'mixed', summary: '圣劳伦斯—长屋—毛皮—联盟—易洛魁战争—传教—人口崩溃；温达特联盟' },
  { slug: 'hudson-bay-company', name: '哈德逊湾公司', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-09', from: 1670, to: 1869, label: '1670–1869', networks: ['NET-06', 'NET-14', 'NET-11'], relations: ['与 seat.north-america.british-canada 特许状—鲁珀特土地', '与 seat.north-america.five-nations、seat.north-america.lakota-confederacy 毛皮贸易'], composite: 'none', summary: '鲁珀特土地—毛皮—商馆—特许状—与西北公司竞争—原住民贸易伙伴；特许公司' },
  { slug: 'jamaican-maroons', name: '牙买加马鲁恩', category: 'maroon_migrant_frontier_societies', area: 'OZ-09', from: 1655, to: 1800, label: '1655–1800', networks: ['NET-13', 'NET-06'], relations: ['与 seat.north-america.british-north-america-usa、seat.europe-mediterranean.england-britain 殖民—条约'], composite: 'mixed', summary: '逃奴—山地—游击—条约—自治（马鲁恩镇）；逃奴社会' },

  // ── OZ-10 中美洲（5）──
  { slug: 'tlaxcala', name: '特拉斯卡拉', category: 'small_city_states_ports_oases', area: 'OZ-10', from: 1350, to: 1521, label: '1350–1521', networks: ['NET-11', 'NET-14'], relations: ['与 seat.mesoamerica.aztec 战争', '与 seat.mesoamerica.new-spain 联盟—归化'], composite: 'none', summary: '四邦联盟—自治—花战—反阿兹特克—西班牙盟友—征服后自治/同化；城邦联盟' },
  { slug: 'tarascan', name: '塔拉斯坎—普雷佩查', category: 'small_kingdoms_khanates_principalities', area: 'OZ-10', from: 1300, to: 1530, label: '1300–1530', networks: ['NET-14'], relations: ['与 seat.mesoamerica.aztec 对抗', '与 seat.mesoamerica.new-spain 战争—瘟疫'], composite: 'none', summary: '帕茨夸罗—铜—羽—贡赋—反阿兹特克—西班牙战争/瘟疫；普雷佩查国家' },
  { slug: 'mixtec-zapotec', name: '米斯特克—萨波特克诸邦', category: 'small_city_states_ports_oases', area: 'OZ-10', from: 1000, to: 1600, label: '11–17世纪', networks: ['NET-11', 'NET-14'], relations: ['与 seat.mesoamerica.aztec、seat.mesoamerica.new-spain 贡赋—征服'], composite: 'mixed', summary: '瓦哈卡—山城—金子—书写—贡赋—商业；米斯特克/萨波特克诸邦' },
  { slug: 'yucatan-maya-states', name: '尤卡坦—危地马拉玛雅诸邦', category: 'small_city_states_ports_oases', area: 'OZ-10', from: 1200, to: 1700, label: '13–17世纪', networks: ['NET-11', 'NET-14'], relations: ['与 seat.mesoamerica.maya-classic 记忆', '与 seat.mesoamerica.new-spain 征服—传教'], composite: 'mixed', summary: '科科姆/希乌—玛雅潘—西班牙征服—最后独立政体（佩滕）；玛雅诸邦' },
  { slug: 'mendicant-missions', name: '中美洲修会—归化区网络', category: 'religious_scholarly_networks', area: 'OZ-10', from: 1520, to: 1800, label: '16–18世纪', networks: ['NET-08', 'NET-12'], relations: ['与 seat.mesoamerica.new-spain 归化区—教会地产—原住民村社'], composite: 'mixed', summary: '方济各/多明我会—归化区—医院—学校—原住民村社—教会地产；传教网络' },

  // ── OZ-11 安第斯—南美（5）──
  { slug: 'chimu', name: '奇穆', category: 'small_kingdoms_khanates_principalities', area: 'OZ-11', from: 900, to: 1470, label: '900–1470', networks: ['NET-12'], relations: ['与 seat.andes-south-america.inca 征服', '与 安第斯海岸贸易'], composite: 'none', summary: '海岸—灌溉—城市（昌昌）—青铜—贡赋—海产；被印加征服；奇穆国家' },
  { slug: 'muisca', name: '穆伊斯卡邦联', category: 'stateless_tribes_confederacies', area: 'OZ-11', from: 1200, to: 1600, label: '13–16世纪', networks: ['NET-14', 'NET-12'], relations: ['与 seat.andes-south-america.spanish-peru 征服', '与 加勒比—安第斯贸易'], composite: 'mixed', summary: '波哥大高原—酋长—黄金—盐—织布—牙比；西班牙征服；穆伊斯卡诸邦联盟' },
  { slug: 'aymara-kingdoms', name: '艾马拉诸邦', category: 'small_kingdoms_khanates_principalities', area: 'OZ-11', from: 1100, to: 1500, label: '12–15世纪', networks: ['NET-12'], relations: ['与 seat.andes-south-america.tiwanaku-wari 记忆', '与 seat.andes-south-america.inca 吸收'], composite: 'mixed', summary: '科利亚—卢帕卡—的的喀喀—驼羊—梯田—神庙；被印加吸收；艾马拉诸邦' },
  { slug: 'palmares', name: '帕尔马雷斯', category: 'maroon_migrant_frontier_societies', area: 'OZ-11', from: 1600, to: 1694, label: '1600–1694', networks: ['NET-13', 'NET-06'], relations: ['与 seat.andes-south-america.brazil 逃奴—战争—毁灭'], composite: 'none', summary: '逃奴—基隆博—伯南布哥—游击—玉米/木薯—葡萄牙攻击；逃奴共和国（基隆博）' },
  { slug: 'amazon-guarani-peoples', name: '亚马孙低地—瓜拉尼诸部', category: 'foragers_horticulturalists', area: 'OZ-11', from: 1500, to: 1900, label: '16–19世纪', networks: ['NET-12', 'NET-08', 'NET-14'], relations: ['与 seat.andes-south-america.jesuit-guarani、seat.andes-south-america.brazil 传教—奴隶捕猎—边疆'], composite: 'composite', summary: '亚马孙—拉普拉塔：园艺—渔猎—战争—交换—传教/殖民—奴隶捕猎；非单一民族' },

  // ── OZ-12 澳大利亚—美拉尼西亚（3）──
  { slug: 'torres-york-trade', name: '托雷斯海峡—约克角贸易网络', category: 'stateless_tribes_confederacies', area: 'OZ-12', from: 1600, to: 1900, label: '17–19世纪', networks: ['NET-04', 'NET-11'], relations: ['与 seat.australia-melanesia.aboriginal-australia、seat.australia-melanesia.lapita-new-guinea、seat.australia-melanesia.australia-colony 贸易—边疆'], composite: 'mixed', summary: '托雷斯海峡—约克角—新几内亚南岸：独木舟—海参—龟甲—贝壳—仪式；跨海贸易网络' },
  { slug: 'kula-ring', name: '库拉圈—新几内亚高地', category: 'foragers_horticulturalists', area: 'OZ-12', from: 1600, to: 1900, label: '17–19世纪', networks: ['NET-04', 'NET-01'], relations: ['与 seat.australia-melanesia.lapita-new-guinea 交换—声望', '与 美拉尼西亚—新几内亚高地'], composite: 'composite', summary: '马辛—特罗布里恩德—库拉：臂镯/项链—伙伴—独木舟—声望—大人物；仪式交换网络' },
  { slug: 'blackbird-labour', name: '美拉尼西亚“黑鸟”契约工招募网络', category: 'maroon_migrant_frontier_societies', area: 'OZ-12', areas: ['OZ-13'], from: 1863, to: 1904, label: '1863–1904', networks: ['NET-06', 'NET-14'], relations: ['与 seat.australia-melanesia.australia-colony（昆士兰种植园）', '与 斐济/萨摩亚种植园'], composite: 'mixed', summary: '昆士兰/斐济种植园—招募—契约—绑架—遣返；契约工/强制招募网络' },

  // ── OZ-13 波利尼西亚—密克罗尼西亚（3）──
  { slug: 'fiji-tonga-samoa', name: '斐济—汤加—萨摩亚航海网络', category: 'trading_leagues_merchant_republics', area: 'OZ-13', from: 1500, to: 1850, label: '16–19世纪', networks: ['NET-04'], relations: ['与 seat.polynesia-micronesia.tonga、seat.polynesia-micronesia.samoa 远航—交换—战争—婚姻'], composite: 'mixed', summary: '远航—交换—婚姻—战争—酋邦等级；跨群岛航海—联盟网络' },
  { slug: 'whaling-sandalwood-mission', name: '太平洋捕鲸—檀香木—传教网络', category: 'merchants_orders_companies_pirates_mercenaries', area: 'OZ-13', areas: ['OZ-12'], from: 1790, to: 1870, label: '1790–1870', networks: ['NET-04', 'NET-12', 'NET-14'], relations: ['与 seat.polynesia-micronesia.maori、hawaii、tonga 港口—传教—贸易'], composite: 'mixed', summary: '捕鲸船—檀香木贸易—传教士—港口—疫病—人口崩溃；海洋商业—传教网络' },
  { slug: 'caroline-marshall-chiefdoms', name: '加罗林—马绍尔诸酋邦', category: 'stateless_tribes_confederacies', area: 'OZ-13', from: 1600, to: 1900, label: '17–19世纪', networks: ['NET-04'], relations: ['与 seat.polynesia-micronesia.nan-madol-yap 交换—等级', '与 德/西/日 殖民前'], composite: 'composite', summary: '环礁—酋长—母系/双系—航海—交换—殖民前；密克罗尼西亚诸酋邦' },
];

// 说明：上一行数组里的第一条（西南土司）曾误带多余括号，这里在展开前过滤掉非对象项。
const cleaned = raw.filter((d) => d && typeof d === 'object' && d.slug);
export const AI_ENTITIES_LIST = cleaned.map(makeAiEntity);
export const AI_ENTITY_BY_ID = Object.fromEntries(AI_ENTITIES_LIST.map((e) => [e.id, e]));

/** 分类实际计数（供 coverage/统计） */
export const AI_ENTITY_CATEGORY_COUNTS = Object.fromEntries(AI_ENTITY_CATEGORIES.map((c) => [c.id, AI_ENTITIES_LIST.filter((e) => e.categoryId === c.id).length]));

/** AI_ENTITIES：对象（entities 为 W1 名单；status 已枚举；target 60–80） */
export const AI_ENTITIES = {
  status: 'enumerated_w1_lite',
  targetCountMin: 60,
  targetCountMax: 80,
  w1EntityCount: AI_ENTITIES_LIST.length,
  w0EntityCount: 0,
  categories: AI_ENTITY_CATEGORIES,
  categoryCounts: AI_ENTITY_CATEGORY_COUNTS,
  entitySchema: {
    description: 'AI-only / 世界体系实体的最小档案字段（W1 lite；W2+ 可补 dossier/证据）',
    fields: ['id (ai.<areaCode>.<slug>)', 'name', 'categoryId', 'polityClass', 'mode (ai / network_actor / collective_actor)', 'areaIds[]', 'subregionIds[]', 'activeFromYear', 'activeToYear', 'activeLabel', 'summary', 'networkIds[]', 'relations[]', 'compositeMark', 'compositeProvenance', 'evidence[]', 'disputes[]', 'sourceConfidence', 'tags[]'],
  },
  entities: AI_ENTITIES_LIST,
  batchPlan: 'W1 已补 72 个 lite 实体（覆盖 13 区；非只原住民/非国家/殖民地：含城邦/商业共和国/汗国/修会领/教团/公司/海盗/逃奴/商团/部落/游群）；W2–W5 补 dossier/证据/关系与发生条件，不写规则/脚本加成。',
};

export const AI_ENTITIES_PLAN = {
  ...AI_ENTITIES,
  status: 'enumerated_w1_lite',
  w0EntityCount: 0,
  w1EntityCount: AI_ENTITIES_LIST.length,
  batchPlan: AI_ENTITIES.batchPlan,
};
export const AI_ENTITY_SCHEMA = AI_ENTITIES.entitySchema;
