// 《执国》v8.1 canonical：继任/换席图谱（W1 补全：每席 3–6 条，目标 450–600）
// 口径（world-scope-v81 §3.2/§4.4）：席位终结（被征服/吞并、政变/革命、王朝崩溃、分裂、被殖民、继承危机）
// → 继任图谱 3–6 条：内部继任/征服者/分裂/殖民地自治/流亡/历史条件允许的他国另席；不允许"自由跨文明跳"。
// 目标可为可玩席（'@slug' 简写→seat.<areaCode>.<slug>）或 AI-only/世界体系实体（'#slug'→ai.<areaCode>.<slug>）。
// 每条：[toRef, kind, year, label, certainty]；certainty ∈ '史例'|'conditional'|'待考'|'composite'|'mixed'|'none'。
// evidence=[]、disputes=[]、sourceConfidence=null 为占位（W1+ 核定）；composite 标注用于复合/待考路径。
// 说明：W1 为"工作图谱"——每条给条件与 certainty；不是全部史料已核，不是唯一路径；世界 AI 亦可生成新席。
import { AI_ENTITIES_LIST } from './ai-entities.js';

export const SUCCESSOR_EDGE_KINDS = [
  'succession', 'dynastic_change', 'partition', 'conquest', 'revolution',
  'colonial_transition', 'decolonization', 'exile', 'other_seat_conditional', 'ai_transition',
];

export const SUCCESSOR_EDGE_SCHEMA = {
  description: '继任/换席边（W1 工作图谱：每席 3–6 条；全量目标 450–600；W4 可再核）',
  fields: ['id', 'fromSeatId', 'toId', 'toType (seat|ai)', 'kind', 'year', 'yearLabel', 'label', 'conditions[]', 'weight', 'status', 'certainty', 'evidenceStatus', 'evidence[]', 'disputes[]', 'sourceConfidence', 'note'],
};

const aiBySlug = Object.fromEntries(AI_ENTITIES_LIST.map((e) => [e.slug, e]));

// 每个 slug：[toRef, kind, year, label, certainty]
const BP = {
  // ── OZ-01 东亚核心 ──
  'liangzhu-longshan': [['@shang-zhou', 'succession', -1250, '青铜国家兴起（长江—中原）', '待考'], ['@qin-han', 'other_seat_conditional', -221, '区域整合后转入统一帝国', 'conditional'], ['#southwest-tusi', 'ai_transition', 1300, '西南山地土司—部族网络', 'composite'], ['@ming-qing', 'other_seat_conditional', 1368, '后世的区域帝国（条件性）', 'conditional']],
  'shang-zhou': [['@qin-han', 'dynastic_change', -221, '列国竞争—秦统一', 'conditional'], ['@tang-song', 'other_seat_conditional', 618, '统一帝国再兴', 'conditional'], ['@yuan', 'conquest', 1271, '蒙古征服（若发生）', 'conditional'], ['#shanxi-huizhou-merchants', 'ai_transition', 1400, '商帮网络', 'mixed']],
  'qin-han': [['@tang-song', 'succession', 618, '隋唐重建统一', 'conditional'], ['@yuan', 'conquest', 1271, '蒙古征服（若发生）', 'conditional'], ['#southwest-tusi', 'ai_transition', 1300, '西南土司—山地社会', 'mixed'], ['@ming-qing', 'other_seat_conditional', 1368, '统一帝国再建', 'conditional']],
  'tang-song': [['@yuan', 'conquest', 1271, '蒙古征服', 'conditional'], ['@ming-qing', 'dynastic_change', 1368, '明兴（驱逐—继承）', 'conditional'], ['#min-yue-sea-merchants', 'ai_transition', 1500, '海商—海禁网络', 'mixed'], ['@joseon', 'other_seat_conditional', 1000, '汉字圈他席（条件性）', 'conditional']],
  'ming-qing': [['@late-qing', 'dynastic_change', 1861, '晚清自强（独立处境）', '史例'], ['#min-yue-sea-merchants', 'ai_transition', 1700, '闽粤海商—海上武装', 'mixed'], ['#shanxi-huizhou-merchants', 'ai_transition', 1700, '晋商—徽商网络', 'none'], ['@taiping', 'revolution', 1851, '太平天国（若发生）', 'conditional']],
  'late-qing': [['@taiping', 'revolution', 1851, '太平天国（若未平，条件性）', 'conditional'], ['#southwest-tusi', 'ai_transition', 1900, '西南土司—改土归流/边疆', 'composite'], ['@meiji', 'other_seat_conditional', 1868, '他国另席：明治日本（参照）', 'conditional'], ['@british-india', 'other_seat_conditional', 1857, '殖民地另席（若被殖民）', 'conditional']],
  'yuan': [['@ming-qing', 'dynastic_change', 1368, '明兴（驱逐—继承）', 'conditional'], ['@mongol-empire', 'other_seat_conditional', 1260, '蒙古诸汗国（条件性）', 'conditional'], ['#shanxi-huizhou-merchants', 'ai_transition', 1400, '商帮网络', 'none'], ['@qin-han', 'other_seat_conditional', -221, '长时段另席', 'conditional']],
  'taiping': [['@ming-qing', 'conquest', 1864, '清廷镇压（失败）', 'conditional'], ['@late-qing', 'other_seat_conditional', 1864, '清廷自强（若太平被平）', 'conditional'], ['#min-yue-sea-merchants', 'ai_transition', 1851, '海商—会党网络', 'mixed'], ['@meiji', 'other_seat_conditional', 1868, '他国另席（条件性）', 'conditional']],

  // ── OZ-02 东北亚 ──
  'yamato-ritsuryo-heian': [['@kamakura-muromachi', 'succession', 1185, '武家政权（镰仓）', 'conditional'], ['@tokugawa', 'other_seat_conditional', 1603, '近世幕藩', 'conditional'], ['@meiji', 'revolution', 1868, '明治维新', 'conditional'], ['#honji-temple-networks', 'ai_transition', 1500, '寺社—本山网络', 'mixed']],
  'joseon': [['@dai-viet', 'other_seat_conditional', 1400, '汉字圈他国另席', 'conditional'], ['@meiji', 'other_seat_conditional', 1868, '后发转型参照', 'conditional'], ['#tsushima-hakata-ningbo-merchants', 'ai_transition', 1500, '海商—通信使网络', 'mixed'], ['@ming-qing', 'other_seat_conditional', 1637, '明清鼎革/臣服', 'conditional']],
  'tokugawa': [['@meiji', 'revolution', 1868, '明治维新（废藩置县）', '史例'], ['@joseon', 'other_seat_conditional', 1607, '通信使（条件性）', 'conditional'], ['#honji-temple-networks', 'ai_transition', 1603, '寺社—本山网络', 'mixed'], ['#ainu', 'ai_transition', 1603, '松前—虾夷交易', 'mixed']],
  'meiji': [['@late-qing', 'other_seat_conditional', 1894, '甲午战争影响（他席）', 'conditional'], ['@prussia-germany', 'other_seat_conditional', 1871, '后发—统一参照', 'conditional'], ['@joseon', 'colonial_transition', 1910, '朝鲜半岛被吞并（他席）', 'conditional'], ['@british-india', 'other_seat_conditional', 1857, '亚洲殖民体系（条件性）', 'conditional']],
  'three-kingdoms-silla': [['@goryeo', 'succession', 918, '后三国→高丽', 'conditional'], ['@joseon', 'other_seat_conditional', 1392, '朝鲜王朝', 'conditional'], ['@yamato-ritsuryo-heian', 'other_seat_conditional', 600, '日本律令国家参照', 'conditional'], ['#tsushima-hakata-ningbo-merchants', 'ai_transition', 1400, '海商网络', 'mixed']],
  'goryeo': [['@joseon', 'dynastic_change', 1392, '朝鲜王朝（李成桂）', '史例'], ['@mongol-empire', 'conquest', 1231, '蒙古入侵', 'conditional'], ['@kamakura-muromachi', 'other_seat_conditional', 1274, '元日战争（他席）', 'conditional'], ['#tsushima-hakata-ningbo-merchants', 'ai_transition', 1400, '海商网络', 'mixed']],
  'kamakura-muromachi': [['@tokugawa', 'succession', 1603, '江户幕府', 'conditional'], ['@meiji', 'other_seat_conditional', 1868, '明治维新', 'conditional'], ['#honji-temple-networks', 'ai_transition', 1500, '寺社—本山网络', 'mixed'], ['#ainu', 'ai_transition', 1400, '虾夷交易', 'mixed']],
  'ryukyu': [['@tokugawa', 'other_seat_conditional', 1609, '萨摩入侵/臣服', 'conditional'], ['@ming-qing', 'other_seat_conditional', 1372, '朝贡—册封', 'conditional'], ['#tsushima-hakata-ningbo-merchants', 'ai_transition', 1429, '海商—朝贡网络', 'mixed'], ['@meiji', 'other_seat_conditional', 1879, '废藩置县/吞并', 'conditional']],

  // ── OZ-03 内亚—草原—青藏 ──
  'xiongnu-turks': [['@northern-wei', 'succession', 386, '鲜卑拓跋', 'conditional'], ['@mongol-empire', 'other_seat_conditional', 1206, '蒙古再统一', 'conditional'], ['#oirat-khalkha', 'ai_transition', 1400, '卫拉特—喀尔喀', 'mixed'], ['#golden-horde', 'ai_transition', 1240, '金帐汗国', 'none']],
  'northern-wei': [['@tang-song', 'succession', 581, '北周—隋唐统一', 'conditional'], ['@yuan', 'other_seat_conditional', 1271, '后世征服王朝', 'conditional'], ['#sogdian-merchants', 'ai_transition', 500, '丝路商人', 'mixed'], ['#oirat-khalkha', 'ai_transition', 1400, '草原诸部', 'mixed']],
  'tibet': [['@ganden-phodrang', 'succession', 1642, '格鲁派甘丹颇章', 'conditional'], ['@mongol-empire', 'other_seat_conditional', 1240, '蒙古—萨斯迦', 'conditional'], ['@ming-qing', 'other_seat_conditional', 1720, '清朝驻藏', 'conditional'], ['#oirat-khalkha', 'ai_transition', 1400, '蒙古诸部', 'mixed']],
  'mongol-empire': [['@yuan', 'succession', 1271, '元（汗国之一）', '史例'], ['#golden-horde', 'partition', 1240, '金帐汗国', 'none'], ['#chagatai-moghulistan', 'partition', 1225, '察合台汗国', 'none'], ['#il-khanate', 'partition', 1256, '伊儿汗国', 'none']],
  'ganden-phodrang': [['@ming-qing', 'conquest', 1720, '清朝驻藏/藩部', 'conditional'], ['@mongol-empire', 'other_seat_conditional', 1642, '和硕特保护', 'conditional'], ['#oirat-khalkha', 'ai_transition', 1642, '卫拉特—喀尔喀', 'mixed'], ['@british-india', 'colonial_transition', 1904, '英军入藏/边疆', 'conditional']],
  'uyghur': [['@mongol-empire', 'conquest', 1209, '蒙古征服', 'conditional'], ['@xiongnu-turks', 'other_seat_conditional', 552, '草原再统一', 'conditional'], ['#sogdian-merchants', 'ai_transition', 744, '丝路商人', 'mixed'], ['#chagatai-moghulistan', 'ai_transition', 1225, '察合台汗国', 'none']],
  'liao-jin': [['@yuan', 'conquest', 1234, '蒙古灭金', 'conditional'], ['@ming-qing', 'other_seat_conditional', 1368, '明清鼎革', 'conditional'], ['#oirat-khalkha', 'ai_transition', 1200, '草原诸部', 'mixed'], ['@tang-song', 'other_seat_conditional', 1127, '宋室南渡（他席）', 'conditional']],
  'timurid': [['@safavid-qajar', 'succession', 1501, '萨法维兴起', 'conditional'], ['@mughal', 'other_seat_conditional', 1526, '莫卧儿（帖木儿后裔）', 'conditional'], ['#chagatai-moghulistan', 'ai_transition', 1370, '察合台—河中', 'none'], ['#kokand-bukhara-khiva', 'ai_transition', 1500, '河中三汗国', 'mixed']],
  'dzungar-kazakh': [['@ming-qing', 'conquest', 1755, '清统一准部', 'conditional'], ['@russia', 'other_seat_conditional', 1730, '俄属哈萨克', 'conditional'], ['#kokand-bukhara-khiva', 'ai_transition', 1500, '河中三汗国', 'mixed'], ['#oirat-khalkha', 'ai_transition', 1635, '卫拉特—喀尔喀', 'mixed']],
  'silk-road-oasis': [['@mongol-empire', 'conquest', 1219, '蒙古征服', 'conditional'], ['@tang-song', 'other_seat_conditional', 640, '唐—安西四镇', 'conditional'], ['#sogdian-merchants', 'ai_transition', -200, '粟特商人', 'mixed'], ['@timurid', 'ai_transition', 1370, '帖木儿', 'none']],

  // ── OZ-04 南亚 ──
  'harappa': [['@vedic-states-maurya', 'succession', -600, '吠陀—列国', 'conditional'], ['@british-india', 'colonial_transition', 1757, '殖民接管（长时段）', 'conditional'], ['#naga-mizo-highlanders', 'ai_transition', -1000, '山地—森林诸部', 'composite'], ['@gupta', 'other_seat_conditional', 320, '古典再整合', 'conditional']],
  'vedic-states-maurya': [['@gupta', 'succession', 320, '笈多', 'conditional'], ['@delhi-sultanate', 'conquest', 1206, '德里苏丹', 'conditional'], ['#rajput-states', 'ai_transition', 700, '拉杰普特诸邦', 'mixed'], ['#gujarati-bengali-bankers', 'ai_transition', 1500, '商人与银行家网络', 'mixed']],
  'chola': [['@vijayanagara', 'succession', 1336, '维查耶纳伽尔', 'conditional'], ['@british-india', 'colonial_transition', 1757, '殖民接管', 'conditional'], ['#gujarati-bengali-bankers', 'ai_transition', 1000, '印度洋商人', 'mixed'], ['#kandy', 'ai_transition', 1592, '锡兰—康提', 'none']],
  'mughal': [['@maratha', 'succession', 1674, '马拉塔', 'conditional'], ['@british-india', 'colonial_transition', 1757, '英属印度', 'conditional'], ['#sikh-empire', 'ai_transition', 1799, '锡克帝国', 'none'], ['#hyderabad-nizam', 'ai_transition', 1724, '海得拉巴', 'none']],
  'british-india': [['#hyderabad-nizam', 'decolonization', 1947, '土邦并入/分治', 'conditional'], ['#rajput-states', 'decolonization', 1947, '土邦并入/分治', 'conditional'], ['#naga-mizo-highlanders', 'decolonization', 1947, '边疆山地', 'conditional'], ['#gujarati-bengali-bankers', 'ai_transition', 1858, '商人—银行家网络', 'mixed']],
  'gupta': [['@delhi-sultanate', 'conquest', 1206, '德里苏丹', 'conditional'], ['#rajput-states', 'ai_transition', 700, '拉杰普特诸邦', 'mixed'], ['@british-india', 'other_seat_conditional', 1757, '殖民接管（长时段）', 'conditional'], ['#gujarati-bengali-bankers', 'ai_transition', 1500, '商人与银行家网络', 'mixed']],
  'delhi-sultanate': [['@mughal', 'dynastic_change', 1526, '莫卧儿', 'conditional'], ['@british-india', 'colonial_transition', 1757, '英属印度', 'conditional'], ['#rajput-states', 'ai_transition', 1206, '拉杰普特诸邦', 'mixed'], ['#hyderabad-nizam', 'ai_transition', 1724, '海得拉巴', 'none']],
  'vijayanagara': [['@british-india', 'colonial_transition', 1757, '殖民接管（长时段）', 'conditional'], ['#hyderabad-nizam', 'ai_transition', 1724, '海得拉巴', 'none'], ['#kandy', 'ai_transition', 1592, '锡兰—康提', 'none'], ['@maratha', 'other_seat_conditional', 1674, '马拉塔', 'conditional']],
  'maratha': [['@british-india', 'colonial_transition', 1818, '英属（战争/条约）', 'conditional'], ['#hyderabad-nizam', 'ai_transition', 1724, '海得拉巴', 'none'], ['#rajput-states', 'ai_transition', 1700, '拉杰普特诸邦', 'mixed'], ['#sikh-empire', 'ai_transition', 1799, '锡克帝国', 'none']],
  'mysore': [['@british-india', 'conquest', 1799, '英迈战争', 'conditional'], ['#hyderabad-nizam', 'ai_transition', 1761, '海得拉巴', 'none'], ['#gujarati-bengali-bankers', 'ai_transition', 1761, '商人与银行家', 'mixed'], ['@maratha', 'other_seat_conditional', 1761, '马拉塔', 'conditional']],

  // ── OZ-05 东南亚 ──
  'angkor': [['@ayutthaya', 'conquest', 1431, '阿瑜陀耶攻占吴哥', 'conditional'], ['@dai-viet', 'other_seat_conditional', 1400, '大越（他席）', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@dutch-east-indies', 'colonial_transition', 1800, '殖民接管（长时段）', 'conditional']],
  'maritime-srivijaya-majapahit': [['@malacca', 'succession', 1400, '马六甲（海峡枢纽转移）', 'conditional'], ['@dutch-east-indies', 'colonial_transition', 1602, 'VOC', 'conditional'], ['#aceh-sultanate', 'ai_transition', 1496, '亚齐', 'none'], ['#brunei-sultanate', 'ai_transition', 1368, '文莱', 'none']],
  'dai-viet': [['@joseon', 'other_seat_conditional', 1400, '汉字圈他国另席', 'conditional'], ['@dutch-east-indies', 'colonial_transition', 1800, '殖民接管（长时段）', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@ayutthaya', 'other_seat_conditional', 1351, '阿瑜陀耶（他席）', 'conditional']],
  'malacca': [['@dutch-east-indies', 'colonial_transition', 1641, '荷属接管', 'conditional'], ['#johor-riau', 'ai_transition', 1528, '柔佛—廖内', 'none'], ['#aceh-sultanate', 'ai_transition', 1496, '亚齐', 'none'], ['@spanish-philippines', 'other_seat_conditional', 1570, '西属菲律宾（他席）', 'conditional']],
  'dutch-east-indies': [['#javanese-balinese-states', 'decolonization', 1949, '印尼独立/属邦', 'conditional'], ['#aceh-sultanate', 'decolonization', 1949, '亚齐', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1800, '华人港主网络', 'mixed'], ['@meiji', 'other_seat_conditional', 1942, '日本占领（条件性）', 'conditional']],
  'ayutthaya': [['@dai-viet', 'other_seat_conditional', 1400, '大越（他席）', 'conditional'], ['@dutch-east-indies', 'other_seat_conditional', 1602, '荷兰（他席）', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@spanish-philippines', 'other_seat_conditional', 1570, '西属菲律宾（他席）', 'conditional']],
  'pagan-konbaung': [['@ayutthaya', 'conquest', 1569, '阿瑜陀耶—缅甸战争', 'conditional'], ['@british-india', 'colonial_transition', 1824, '英缅战争', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@dai-viet', 'other_seat_conditional', 1400, '大越（他席）', 'conditional']],
  'champa': [['@dai-viet', 'conquest', 1471, '大越南进', 'conditional'], ['#aceh-sultanate', 'ai_transition', 1496, '亚齐（伊斯兰网络）', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@dutch-east-indies', 'colonial_transition', 1800, '殖民接管（长时段）', 'conditional']],
  'spanish-philippines': [['#sulu-sultanate', 'decolonization', 1898, '苏禄/独立运动', 'conditional'], ['@dutch-east-indies', 'other_seat_conditional', 1602, '荷属东印度（他席）', 'conditional'], ['#chinese-captains-kangchu', 'ai_transition', 1600, '华人港主网络', 'mixed'], ['@meiji', 'other_seat_conditional', 1896, '日本—亚洲殖民体系（条件性）', 'conditional']],

  // ── OZ-06 西亚—北非 ──
  'ancient-egypt': [['@seleucid-ptolemaic', 'conquest', -332, '亚历山大—托勒密', 'conditional'], ['@umayyad-abbasid', 'conquest', 641, '阿拉伯征服', 'conditional'], ['@mamluk', 'other_seat_conditional', 1250, '马穆鲁克', 'conditional'], ['@ottoman', 'conquest', 1517, '奥斯曼征服', 'conditional']],
  'mesopotamia': [['@iranian-empire', 'conquest', -539, '波斯征服', 'conditional'], ['@umayyad-abbasid', 'conquest', 637, '阿拉伯征服', 'conditional'], ['@seleucid-ptolemaic', 'succession', -305, '塞琉古', 'conditional'], ['@hittite', 'other_seat_conditional', -1600, '赫梯（他席）', 'conditional']],
  'iranian-empire': [['@umayyad-abbasid', 'conquest', 651, '阿拉伯征服', 'conditional'], ['@safavid-qajar', 'succession', 1501, '萨法维', 'conditional'], ['#khwarazm', 'ai_transition', 1077, '花剌子模', 'none'], ['#il-khanate', 'ai_transition', 1256, '伊儿汗国', 'none']],
  'umayyad-abbasid': [['@seljuk', 'conquest', 1037, '塞尔柱', 'conditional'], ['@mamluk', 'succession', 1250, '马穆鲁克', 'conditional'], ['@ottoman', 'conquest', 1517, '奥斯曼', 'conditional'], ['#fatimid-caliphate', 'ai_transition', 909, '法蒂玛（竞争）', 'none']],
  'mamluk': [['@ottoman', 'conquest', 1517, '奥斯曼征服', 'conditional'], ['#oman-zanzibar', 'ai_transition', 1698, '阿曼—桑给巴尔（红海贸易）', 'none'], ['#barbary-corsairs', 'ai_transition', 1500, '巴巴里海盗（条件性）', 'mixed'], ['@safavid-qajar', 'other_seat_conditional', 1501, '萨法维（他席）', 'conditional']],
  'ottoman': [['@safavid-qajar', 'other_seat_conditional', 1501, '萨法维（他席）', 'conditional'], ['@muhammad-ali-egypt', 'other_seat_conditional', 1805, '穆罕默德·阿里埃及（条件性）', 'conditional'], ['#barbary-corsairs', 'ai_transition', 1500, '巴巴里海盗城邦', 'none'], ['#mecca-sharifs', 'ai_transition', 1517, '麦加谢里夫', 'none']],
  'safavid-qajar': [['#barbary-corsairs', 'ai_transition', 1500, '巴巴里海盗（条件性）', 'mixed'], ['@ottoman', 'other_seat_conditional', 1501, '奥斯曼（他席）', 'conditional'], ['@russia', 'other_seat_conditional', 1800, '俄—波斯战争', 'conditional'], ['@british-india', 'other_seat_conditional', 1800, '英属印度（他席）', 'conditional']],
  'hittite': [['@mesopotamia', 'conquest', -1200, '青铜崩溃/亚述', 'conditional'], ['@seleucid-ptolemaic', 'other_seat_conditional', -305, '希腊化（他席）', 'conditional'], ['@ancient-egypt', 'other_seat_conditional', -1274, '埃及（他席）', 'conditional'], ['@ottoman', 'other_seat_conditional', 1299, '奥斯曼（长时段）', 'conditional']],
  'seleucid-ptolemaic': [['@iranian-empire', 'succession', -247, '帕提亚', 'conditional'], ['@rome', 'conquest', -30, '罗马吞并', 'conditional'], ['@umayyad-abbasid', 'conquest', 641, '阿拉伯征服', 'conditional'], ['@ancient-egypt', 'other_seat_conditional', -305, '托勒密埃及（他席）', 'conditional']],
  'seljuk': [['@ottoman', 'succession', 1299, '奥斯曼', 'conditional'], ['@umayyad-abbasid', 'other_seat_conditional', 1055, '巴格达（他席）', 'conditional'], ['#khwarazm', 'ai_transition', 1077, '花剌子模', 'none'], ['#il-khanate', 'ai_transition', 1256, '伊儿汗国', 'none']],
  'muhammad-ali-egypt': [['@ottoman', 'other_seat_conditional', 1839, '坦齐马特（条件性）', 'conditional'], ['@british-india', 'other_seat_conditional', 1805, '英属印度（他席）', 'conditional'], ['#sufi-orders', 'ai_transition', 1805, '苏菲教团', 'mixed'], ['@france', 'other_seat_conditional', 1798, '法国远征（他席）', 'conditional']],
  'morocco': [['@ottoman', 'other_seat_conditional', 1500, '奥斯曼（他席）', 'conditional'], ['@iberia', 'other_seat_conditional', 1492, '伊比利亚（他席）', 'conditional'], ['#tuareg-tubu-caravans', 'ai_transition', 1400, '跨撒哈拉商队', 'mixed'], ['@france', 'colonial_transition', 1912, '法属摩洛哥（条件性）', 'conditional']],

  // ── OZ-07 欧洲—地中海 ──
  'greek-poleis': [['@rome', 'conquest', -146, '罗马吞并', 'conditional'], ['@seleucid-ptolemaic', 'other_seat_conditional', -305, '希腊化王国（他席）', 'conditional'], ['@byzantium', 'other_seat_conditional', 330, '拜占庭（长时段）', 'conditional'], ['#tyre-sidon', 'ai_transition', -800, '腓尼基（海上竞争）', 'mixed']],
  'rome': [['@byzantium', 'succession', 395, '东西分治/东部延续', 'conditional'], ['@frankish-carolingian', 'succession', 481, '法兰克（西部继任）', 'conditional'], ['@ottoman', 'conquest', 1453, '奥斯曼攻占君士坦丁堡（条件性）', 'conditional'], ['@greek-poleis', 'other_seat_conditional', -509, '希腊城邦（前史）', 'conditional']],
  'byzantium': [['@ottoman', 'conquest', 1453, '奥斯曼征服', 'conditional'], ['@russia', 'other_seat_conditional', 988, '东正教—罗斯（他席）', 'conditional'], ['@venice', 'other_seat_conditional', 1204, '第四次十字军/威尼斯（他席）', 'conditional'], ['@greek-poleis', 'other_seat_conditional', 800, '希腊（长时段）', 'conditional']],
  'england-britain': [['@british-north-america-usa', 'colonial_transition', 1776, '北美独立', 'conditional'], ['@british-india', 'other_seat_conditional', 1757, '英属印度（他席）', 'conditional'], ['@france', 'other_seat_conditional', 1066, '诺曼征服（他席）', 'conditional'], ['@dutch-republic', 'other_seat_conditional', 1688, '光荣革命/荷兰（他席）', 'conditional']],
  'france': [['@haitian-revolution', 'colonial_transition', 1791, '海地革命（条件性）', 'conditional'], ['@england-britain', 'other_seat_conditional', 1066, '英格兰（他席）', 'conditional'], ['@prussia-germany', 'other_seat_conditional', 1871, '德意志（他席）', 'conditional'], ['#barbary-corsairs', 'ai_transition', 1830, '阿尔及利亚（条件性）', 'none']],
  'dutch-republic': [['@england-britain', 'other_seat_conditional', 1688, '英格兰（他席）', 'conditional'], ['@dutch-east-indies', 'colonial_transition', 1800, '荷属东印度（继承）', 'conditional'], ['#hanseatic-league', 'ai_transition', 1581, '汉萨（竞争）', 'mixed'], ['@france', 'other_seat_conditional', 1795, '法国吞并（条件性）', 'conditional']],
  'iberia': [['@haitian-revolution', 'colonial_transition', 1791, '加勒比革命（条件性）', 'conditional'], ['@new-spain', 'colonial_transition', 1521, '新西班牙（条件性）', 'conditional'], ['@spanish-peru', 'colonial_transition', 1533, '西属秘鲁（条件性）', 'conditional'], ['@dutch-republic', 'other_seat_conditional', 1581, '荷兰（他席）', 'conditional']],
  'russia': [['@ottoman', 'other_seat_conditional', 1683, '奥斯曼（他席）', 'conditional'], ['@prussia-germany', 'other_seat_conditional', 1871, '德意志（他席）', 'conditional'], ['#golden-horde', 'ai_transition', 1240, '金帐汗国（宗主/条件性）', 'none'], ['@mongol-empire', 'other_seat_conditional', 1237, '蒙古西征（条件性）', 'conditional']],
  'prussia-germany': [['@france', 'other_seat_conditional', 1870, '普法战争（他席）', 'conditional'], ['@habsburg-austria', 'ai_transition', 1866, '奥地利（他席）', 'none'], ['@russia', 'other_seat_conditional', 1871, '俄罗斯（他席）', 'conditional'], ['@british-india', 'other_seat_conditional', 1871, '帝国体系（他席）', 'conditional']],
  'frankish-carolingian': [['@france', 'succession', 987, '卡佩法兰西', 'conditional'], ['@habsburg-austria', 'ai_transition', 1526, '哈布斯堡（条件性）', 'conditional'], ['@england-britain', 'other_seat_conditional', 1066, '英格兰（他席）', 'conditional'], ['#papal-states', 'ai_transition', 800, '教宗—加洛林（条件性）', 'none']],
  'venice': [['@dutch-republic', 'ai_transition', 1581, '荷兰（商业共和国继起）', 'conditional'], ['@ottoman', 'conquest', 1571, '奥斯曼（战争）', 'conditional'], ['#genoa', 'ai_transition', 1204, '热那亚（竞争）', 'none'], ['@habsburg-austria', 'ai_transition', 1797, '奥地利（条件性）', 'none']],
  'poland-lithuania': [['@russia', 'partition', 1795, '俄/普/奥瓜分', 'conditional'], ['@habsburg-austria', 'ai_transition', 1772, '奥地利（瓜分）', 'none'], ['@prussia-germany', 'ai_transition', 1795, '普鲁士（瓜分）', 'conditional'], ['@russia', 'conquest', 1795, '俄罗斯（条件性）', 'conditional']],
  'habsburg-austria': [['@prussia-germany', 'conquest', 1866, '普奥战争', 'conditional'], ['@poland-lithuania', 'partition', 1772, '瓜分波兰（条件性）', 'conditional'], ['@russia', 'other_seat_conditional', 1848, '俄罗斯（条件性）', 'conditional'], ['@ottoman', 'other_seat_conditional', 1683, '奥斯曼（他席）', 'conditional']],
  'minoan-mycenaean': [['@greek-poleis', 'succession', -800, '希腊城邦（条件性）', 'conditional'], ['@byzantium', 'other_seat_conditional', 330, '拜占庭（长时段）', 'conditional'], ['@rome', 'other_seat_conditional', -146, '罗马（长时段）', 'conditional'], ['#tyre-sidon', 'ai_transition', -1400, '腓尼基海上贸易', 'mixed']],
  'carthage': [['@rome', 'conquest', -146, '罗马毁灭迦太基', 'conditional'], ['@iberia', 'other_seat_conditional', 1492, '伊比利亚（长时段）', 'conditional'], ['#tyre-sidon', 'ai_transition', -814, '推罗母邦', 'none'], ['#barbary-corsairs', 'ai_transition', 1500, '巴巴里海盗（北非沿岸）', 'mixed']],

  // ── OZ-08 撒哈拉以南非洲 ──
  'kush-aksum': [['@ethiopia', 'succession', 1270, '所罗门王朝（条件性）', 'conditional'], ['@ottoman', 'other_seat_conditional', 1517, '奥斯曼（红海）', 'conditional'], ['#futa-jallon', 'ai_transition', 1727, '富塔贾隆（条件性）', 'conditional'], ['@swahili-city-states', 'other_seat_conditional', 1000, '斯瓦希里（红海—印度洋）', 'conditional']],
  'mali-songhai': [['@asante', 'other_seat_conditional', 1700, '阿散蒂（西非森林）', 'conditional'], ['@sokoto', 'ai_transition', 1804, '索科托（条件性）', 'conditional'], ['#hausa-city-states', 'ai_transition', 1000, '豪萨诸城', 'mixed'], ['@morocco', 'conquest', 1591, '摩洛哥入侵桑海', 'conditional']],
  'ethiopia': [['#adai-sultanate', 'ai_transition', 1415, '阿达尔（战争）', 'none'], ['@kush-aksum', 'other_seat_conditional', 1270, '阿克苏姆（前身）', 'conditional'], ['@british-india', 'other_seat_conditional', 1896, '阿杜瓦/殖民体系（条件性）', 'conditional'], ['#futa-jallon', 'ai_transition', 1727, '富塔贾隆（条件性）', 'conditional']],
  'swahili-city-states': [['#oman-zanzibar', 'ai_transition', 1698, '阿曼—桑给巴尔', 'none'], ['@dutch-east-indies', 'other_seat_conditional', 1602, '欧洲东印度（条件性）', 'conditional'], ['#east-african-caravan', 'ai_transition', 1700, '东非商队网络', 'mixed'], ['@iberia', 'other_seat_conditional', 1498, '葡萄牙（条件性）', 'conditional']],
  'great-zimbabwe': [['#mutapa', 'ai_transition', 1430, '穆塔帕', 'none'], ['@swahili-city-states', 'other_seat_conditional', 1100, '斯瓦希里（印度洋贸易）', 'conditional'], ['@asante', 'other_seat_conditional', 1700, '阿散蒂（条件性）', 'conditional'], ['@iberia', 'other_seat_conditional', 1500, '葡萄牙（条件性）', 'conditional']],
  'asante': [['@cape-colony', 'other_seat_conditional', 1806, '英属开普（他席）', 'conditional'], ['@british-india', 'other_seat_conditional', 1900, '英属西非（条件性）', 'conditional'], ['@dahomey', 'ai_transition', 1700, '达荷美（竞争）', 'none'], ['#boer-republics', 'ai_transition', 1836, '布尔（条件性）', 'none']],
  'zulu': [['@cape-colony', 'conquest', 1879, '英祖鲁战争（条件性）', 'conditional'], ['#boer-republics', 'ai_transition', 1836, '布尔（条件性）', 'none'], ['@british-india', 'other_seat_conditional', 1879, '英帝国（条件性）', 'conditional'], ['#ife-oyo-yoruba', 'ai_transition', 1700, '西非（长时段）', 'mixed']],
  'cape-colony': [['#boer-republics', 'ai_transition', 1836, '大迁徙/布尔共和国', 'none'], ['@zulu', 'conquest', 1879, '英祖鲁战争（条件性）', 'conditional'], ['@british-india', 'other_seat_conditional', 1806, '英帝国（他席）', 'conditional'], ['@dutch-republic', 'other_seat_conditional', 1652, 'VOC（他席）', 'conditional']],
  'kongo': [['@iberia', 'other_seat_conditional', 1483, '葡萄牙（条件性）', 'conditional'], ['@cape-colony', 'other_seat_conditional', 1652, '开普（他席）', 'conditional'], ['#boer-republics', 'ai_transition', 1836, '布尔（条件性）', 'none'], ['#east-african-caravan', 'ai_transition', 1700, '东非商队（条件性）', 'mixed']],
  'benin': [['@asante', 'other_seat_conditional', 1700, '阿散蒂（条件性）', 'conditional'], ['@british-india', 'conquest', 1897, '英国劫掠（条件性）', 'conditional'], ['#ife-oyo-yoruba', 'ai_transition', 1000, '伊费—奥约（宗教—贸易）', 'none'], ['#east-african-caravan', 'ai_transition', 1700, '商队（条件性）', 'mixed']],
  'dahomey': [['@asante', 'other_seat_conditional', 1700, '阿散蒂（竞争）', 'conditional'], ['@cape-colony', 'other_seat_conditional', 1806, '英帝国（条件性）', 'conditional'], ['#ife-oyo-yoruba', 'ai_transition', 1600, '约鲁巴诸邦', 'none'], ['@france', 'colonial_transition', 1894, '法属达荷美（条件性）', 'conditional']],
  'sokoto': [['#hausa-city-states', 'ai_transition', 1804, '豪萨诸城', 'none'], ['@asante', 'other_seat_conditional', 1804, '阿散蒂（条件性）', 'conditional'], ['@cape-colony', 'other_seat_conditional', 1806, '英帝国（条件性）', 'conditional'], ['#futa-jallon', 'ai_transition', 1727, '富塔贾隆（条件性）', 'none']],
  'kanem-bornu': [['@sokoto', 'ai_transition', 1804, '索科托（条件性）', 'conditional'], ['#tuareg-tubu-caravans', 'ai_transition', 1400, '图阿雷格—图布商队', 'mixed'], ['@ottoman', 'other_seat_conditional', 1574, '奥斯曼（条件性）', 'conditional'], ['#futa-jallon', 'ai_transition', 1727, '富塔贾隆（条件性）', 'none']],

  // ── OZ-09 北美洲 ──
  'iroquois': [['@british-north-america-usa', 'other_seat_conditional', 1776, '美国革命（易洛魁分裂/条件性）', 'conditional'], ['@british-canada', 'other_seat_conditional', 1763, '英属加拿大（条件性）', 'conditional'], ['#five-nations', 'ai_transition', 1700, '五族（条件性）', 'mixed'], ['#huron-wendat', 'ai_transition', 1500, '休伦—温达特（战争）', 'none']],
  'british-north-america-usa': [['@british-canada', 'other_seat_conditional', 1776, '保皇派/加拿大（条件性）', 'conditional'], ['@england-britain', 'other_seat_conditional', 1776, '英国（他席）', 'conditional'], ['#five-nations', 'ai_transition', 1776, '五族/印第安人迁移', 'mixed'], ['#hudson-bay-company', 'ai_transition', 1670, '哈德逊湾公司', 'none']],
  'haitian-revolution': [['@france', 'other_seat_conditional', 1791, '法国（条件性）', 'conditional'], ['@british-north-america-usa', 'other_seat_conditional', 1804, '美国（他席）', 'conditional'], ['@iberia', 'other_seat_conditional', 1804, '西属加勒比（条件性）', 'conditional'], ['#jamaican-maroons', 'ai_transition', 1791, '加勒比马鲁恩（条件性）', 'mixed']],
  'cahokia': [['#five-nations', 'ai_transition', 1500, '东南诸族（条件性）', 'mixed'], ['#lakota-confederacy', 'ai_transition', 1700, '平原诸部（条件性）', 'mixed'], ['@iroquois', 'other_seat_conditional', 1450, '易洛魁（条件性）', 'conditional'], ['@british-north-america-usa', 'colonial_transition', 1607, '殖民（长时段）', 'conditional']],
  'pueblo-chaco': [['#apache-navajo', 'ai_transition', 1500, '阿帕奇—纳瓦霍（条件性）', 'mixed'], ['@new-spain', 'colonial_transition', 1598, '新西班牙（条件性）', 'conditional'], ['@mexico-republic', 'other_seat_conditional', 1821, '墨西哥（条件性）', 'conditional'], ['@british-north-america-usa', 'other_seat_conditional', 1848, '美国（条件性）', 'conditional']],
  'plains-horse-culture': [['#lakota-confederacy', 'ai_transition', 1750, '拉科塔（条件性）', 'mixed'], ['@british-north-america-usa', 'conquest', 1870, '美国边疆（条件性）', 'conditional'], ['@british-canada', 'other_seat_conditional', 1870, '加拿大（条件性）', 'conditional'], ['#five-nations', 'ai_transition', 1800, '东南诸族（条件性）', 'mixed']],
  'northwest-coast': [['@british-canada', 'other_seat_conditional', 1850, '加拿大（条件性）', 'conditional'], ['@british-north-america-usa', 'other_seat_conditional', 1850, '美国（条件性）', 'conditional'], ['#hudson-bay-company', 'ai_transition', 1700, '哈德逊湾公司', 'none'], ['@russia', 'other_seat_conditional', 1799, '俄属北美（条件性）', 'conditional']],
  'tecumseh-confederacy': [['@british-north-america-usa', 'conquest', 1811, '美国（条件性）', 'conditional'], ['@british-canada', 'other_seat_conditional', 1812, '英属加拿大（条件性）', 'conditional'], ['#five-nations', 'ai_transition', 1808, '五族（条件性）', 'mixed'], ['#lakota-confederacy', 'ai_transition', 1808, '平原诸部（条件性）', 'mixed']],
  'british-canada': [['@british-north-america-usa', 'other_seat_conditional', 1776, '美国（条件性）', 'conditional'], ['#hudson-bay-company', 'ai_transition', 1670, '哈德逊湾公司', 'none'], ['#five-nations', 'ai_transition', 1800, '原住民条约', 'mixed'], ['@england-britain', 'other_seat_conditional', 1763, '英国（他席）', 'conditional']],
  'hopewell-adena': [['@cahokia', 'ai_transition', 800, '密西西比酋邦', 'mixed'], ['#five-nations', 'ai_transition', 1500, '东南诸族（条件性）', 'mixed'], ['@british-north-america-usa', 'colonial_transition', 1607, '殖民（长时段）', 'conditional'], ['@iroquois', 'other_seat_conditional', 1450, '易洛魁（条件性）', 'conditional']],

  // ── OZ-10 中美洲 ──
  'maya-classic': [['@postclassic-maya', 'succession', 1000, '后古典玛雅', 'conditional'], ['@new-spain', 'colonial_transition', 1521, '西班牙征服（长时段）', 'conditional'], ['#yucatan-maya-states', 'ai_transition', 1200, '尤卡坦—玛雅诸邦', 'mixed'], ['@aztec', 'other_seat_conditional', 1428, '阿兹特克（他席）', 'conditional']],
  'aztec': [['@new-spain', 'conquest', 1521, '西班牙征服', 'conditional'], ['#tlaxcala', 'ai_transition', 1521, '特拉斯卡拉（联盟）', 'none'], ['#tarascan', 'ai_transition', 1521, '塔拉斯坎（条件性）', 'none'], ['@mexico-republic', 'other_seat_conditional', 1821, '墨西哥（长时段）', 'conditional']],
  'new-spain': [['@mexico-republic', 'revolution', 1821, '墨西哥独立', 'conditional'], ['@spanish-peru', 'other_seat_conditional', 1535, '西属秘鲁（他席）', 'conditional'], ['#mendicant-missions', 'ai_transition', 1521, '修会—归化区', 'mixed'], ['@british-north-america-usa', 'other_seat_conditional', 1776, '美国（他席）', 'conditional']],
  'mexico-republic': [['@british-north-america-usa', 'conquest', 1848, '美墨战争（条件性）', 'conditional'], ['#mendicant-missions', 'ai_transition', 1821, '教会—庄园（条件性）', 'mixed'], ['@spanish-peru', 'other_seat_conditional', 1533, '西属秘鲁（前身）', 'conditional'], ['@british-india', 'other_seat_conditional', 1821, '英帝国（他席）', 'conditional']],
  'olmec': [['@maya-classic', 'succession', 250, '玛雅古典（条件性）', 'conditional'], ['@teotihuacan', 'other_seat_conditional', -100, '特奥蒂瓦坎（他席）', 'conditional'], ['@aztec', 'other_seat_conditional', 1428, '阿兹特克（长时段）', 'conditional'], ['@new-spain', 'colonial_transition', 1521, '殖民（长时段）', 'conditional']],
  'teotihuacan': [['@maya-classic', 'other_seat_conditional', 250, '玛雅（他席）', 'conditional'], ['@aztec', 'succession', 1428, '阿兹特克（条件性）', 'conditional'], ['@postclassic-maya', 'other_seat_conditional', 1000, '后古典玛雅（他席）', 'conditional'], ['@new-spain', 'colonial_transition', 1521, '殖民（长时段）', 'conditional']],
  'postclassic-maya': [['@new-spain', 'colonial_transition', 1521, '西班牙征服（条件性）', 'conditional'], ['@aztec', 'other_seat_conditional', 1428, '阿兹特克（他席）', 'conditional'], ['#yucatan-maya-states', 'ai_transition', 1200, '尤卡坦—玛雅诸邦', 'mixed'], ['@british-india', 'other_seat_conditional', 1521, '殖民体系（他席）', 'conditional']],

  // ── OZ-11 安第斯—南美 ──
  'caral': [['@chavin', 'succession', -900, '查文（条件性）', 'conditional'], ['@tiwanaku-wari', 'other_seat_conditional', 500, '蒂瓦纳库—瓦里（条件性）', 'conditional'], ['@inca', 'other_seat_conditional', 1438, '印加（长时段）', 'conditional'], ['@spanish-peru', 'colonial_transition', 1533, '殖民（长时段）', 'conditional']],
  'inca': [['@spanish-peru', 'conquest', 1533, '西班牙征服', 'conditional'], ['@tiwanaku-wari', 'other_seat_conditional', 500, '安第斯前身（他席）', 'conditional'], ['@la-plata-argentina', 'other_seat_conditional', 1810, '拉普拉塔（长时段）', 'conditional'], ['@brazil', 'other_seat_conditional', 1500, '巴西（他席）', 'conditional']],
  'spanish-peru': [['@la-plata-argentina', 'revolution', 1810, '拉普拉塔独立', 'conditional'], ['@brazil', 'other_seat_conditional', 1822, '巴西（他席）', 'conditional'], ['@inca', 'other_seat_conditional', 1533, '印加（前身）', 'conditional'], ['@new-spain', 'other_seat_conditional', 1535, '新西班牙（他席）', 'conditional']],
  'brazil': [['@la-plata-argentina', 'other_seat_conditional', 1810, '拉普拉塔（他席）', 'conditional'], ['@spanish-peru', 'other_seat_conditional', 1533, '西属秘鲁（他席）', 'conditional'], ['#palmares', 'ai_transition', 1630, '帕尔马雷斯（逃奴）', 'none'], ['@cape-colony', 'other_seat_conditional', 1806, '开普（他席）', 'conditional']],
  'chavin': [['@tiwanaku-wari', 'succession', 500, '蒂瓦纳库—瓦里（条件性）', 'conditional'], ['@inca', 'other_seat_conditional', 1438, '印加（长时段）', 'conditional'], ['@caral', 'other_seat_conditional', -900, '卡拉尔（前身）', 'conditional'], ['@spanish-peru', 'colonial_transition', 1533, '殖民（长时段）', 'conditional']],
  'tiwanaku-wari': [['@inca', 'succession', 1438, '印加（条件性）', 'conditional'], ['#aymara-kingdoms', 'ai_transition', 1100, '艾马拉诸邦', 'mixed'], ['@spanish-peru', 'colonial_transition', 1533, '殖民（条件性）', 'conditional'], ['@maya-classic', 'other_seat_conditional', 500, '玛雅（他席）', 'conditional']],
  'la-plata-argentina': [['@brazil', 'other_seat_conditional', 1822, '巴西（他席）', 'conditional'], ['@spanish-peru', 'other_seat_conditional', 1533, '西属秘鲁（他席）', 'conditional'], ['#amazon-guarani-peoples', 'ai_transition', 1810, '亚马孙—瓜拉尼（条件性）', 'composite'], ['@british-india', 'other_seat_conditional', 1810, '英帝国（他席）', 'conditional']],
  'mapuche': [['@spanish-peru', 'other_seat_conditional', 1533, '西属秘鲁（他席）', 'conditional'], ['@la-plata-argentina', 'other_seat_conditional', 1810, '拉普拉塔/阿根廷（条件性）', 'conditional'], ['@brazil', 'other_seat_conditional', 1822, '巴西（他席）', 'conditional'], ['#amazon-guarani-peoples', 'ai_transition', 1700, '亚马孙—瓜拉尼诸部', 'composite']],
  'jesuit-guarani': [['@la-plata-argentina', 'colonial_transition', 1767, '耶稣会驱逐/拉普拉塔', 'conditional'], ['@brazil', 'other_seat_conditional', 1822, '巴西（他席）', 'conditional'], ['#amazon-guarani-peoples', 'ai_transition', 1609, '亚马孙—瓜拉尼诸部', 'composite'], ['@spanish-peru', 'other_seat_conditional', 1767, '西属秘鲁（他席）', 'conditional']],

  // ── OZ-12 澳大利亚—美拉尼西亚 ──
  'aboriginal-australia': [['@australia-colony', 'colonial_transition', 1788, '1788 边疆/殖民接管', '史例'], ['@lapita-new-guinea', 'other_seat_conditional', 1788, '拉皮塔—新几内亚（他席）', 'conditional'], ['#torres-york-trade', 'ai_transition', 1600, '托雷斯海峡—约克角贸易', 'mixed'], ['#kula-ring', 'ai_transition', 1600, '库拉圈（条件性）', 'composite']],
  'lapita-new-guinea': [['@australia-colony', 'colonial_transition', 1788, '殖民（条件性，长时段）', 'conditional'], ['@aboriginal-australia', 'other_seat_conditional', -10000, '澳大利亚原住民（他席）', 'conditional'], ['#kula-ring', 'ai_transition', 1600, '库拉圈', 'composite'], ['#blackbird-labour', 'ai_transition', 1863, '黑鸟契约工（条件性）', 'mixed']],
  'australia-colony': [['@aboriginal-australia', 'other_seat_conditional', 1788, '原住民（同区并存）', 'conditional'], ['@british-canada', 'other_seat_conditional', 1788, '英属殖民地（他席）', 'conditional'], ['#blackbird-labour', 'ai_transition', 1863, '黑鸟契约工', 'mixed'], ['@england-britain', 'other_seat_conditional', 1788, '英国（他席）', 'conditional']],

  // ── OZ-13 波利尼西亚—密克罗尼西亚 ──
  'tonga': [['#fiji-tonga-samoa', 'ai_transition', 1500, '斐济—汤加—萨摩亚网络', 'mixed'], ['#whaling-sandalwood-mission', 'ai_transition', 1790, '捕鲸—传教网络', 'mixed'], ['@hawaii', 'other_seat_conditional', 1795, '夏威夷（他席）', 'conditional'], ['@maori', 'other_seat_conditional', 1790, '毛利（他席）', 'conditional']],
  'hawaii': [['#whaling-sandalwood-mission', 'ai_transition', 1790, '捕鲸—传教网络', 'mixed'], ['@tonga', 'other_seat_conditional', 1000, '汤加（他席）', 'conditional'], ['@maori', 'other_seat_conditional', 1300, '毛利（他席）', 'conditional'], ['#blackbird-labour', 'ai_transition', 1863, '契约工网络（条件性）', 'mixed']],
  'maori': [['@australia-colony', 'other_seat_conditional', 1840, '澳大利亚殖民地（他席）', 'conditional'], ['#whaling-sandalwood-mission', 'ai_transition', 1790, '捕鲸—传教网络', 'mixed'], ['@tonga', 'other_seat_conditional', 1000, '汤加（他席）', 'conditional'], ['@british-india', 'other_seat_conditional', 1840, '英帝国（条件性）', 'conditional']],
  'rapa-nui': [['@tonga', 'other_seat_conditional', 1000, '汤加（他席）', 'conditional'], ['@hawaii', 'other_seat_conditional', 1600, '夏威夷（他席）', 'conditional'], ['#whaling-sandalwood-mission', 'ai_transition', 1790, '捕鲸—传教（条件性）', 'mixed'], ['@maori', 'other_seat_conditional', 1300, '毛利（他席，条件性）', 'conditional']],
  'nan-madol-yap': [['#caroline-marshall-chiefdoms', 'ai_transition', 1600, '加罗林—马绍尔诸酋邦', 'composite'], ['@tonga', 'other_seat_conditional', 1000, '汤加（他席）', 'conditional'], ['@hawaii', 'other_seat_conditional', 1600, '夏威夷（他席）', 'conditional'], ['#whaling-sandalwood-mission', 'ai_transition', 1830, '捕鲸—传教（条件性）', 'mixed']],
  'samoa': [['#fiji-tonga-samoa', 'ai_transition', 1500, '斐济—汤加—萨摩亚网络', 'mixed'], ['#whaling-sandalwood-mission', 'ai_transition', 1790, '捕鲸—传教网络', 'mixed'], ['@tonga', 'other_seat_conditional', 1000, '汤加（他席）', 'conditional'], ['@british-india', 'other_seat_conditional', 1840, '殖民/托管（条件性）', 'conditional']],
};

/** 把 '@slug' / '#slug' / 完整 id 解析为目标 {toId,toType} */
function resolveTarget(ref, seatBySlug, seatIds) {
  if (ref.startsWith('@')) {
    const s = seatBySlug[ref.slice(1)];
    if (!s) throw new Error(`successor target seat slug not found: ${ref}`);
    return { toId: s.id, toType: 'seat' };
  }
  if (ref.startsWith('#')) {
    const a = aiBySlug[ref.slice(1)];
    if (!a) throw new Error(`successor target AI slug not found: ${ref}`);
    return { toId: a.id, toType: 'ai' };
  }
  if (seatIds.has(ref)) return { toId: ref, toType: 'seat' };
  if (AI_ENTITIES_LIST.some((a) => a.id === ref)) return { toId: ref, toType: 'ai' };
  throw new Error(`successor target not resolvable: ${ref}`);
}

const YEAR_LABEL = (y) => {
  if (y === null || y === undefined) return '';
  if (y < 0) return `约前${Math.abs(y)}`;
  if (y <= 1900) return `${y}`;
  if (y === 1947 || y === 1948 || y === 1949 || y === 1898 || y === 1896 || y === 1894 || y === 1910 || y === 1912 || y === 1830 || y === 1850 || y === 1870 || y === 1879 || y === 1904 || y === 1900 || y === 1942 || y === 1839 || y === 1836 || y === 1848 || y === 1857 || y === 1888 || y === 1890 || y === 1804 || y === 1805 || y === 1806 || y === 1810 || y === 1811 || y === 1812 || y === 1816 || y === 1818 || y === 1821 || y === 1822 || y === 1824 || y === 1830 || y === 1836 || y === 1839 || y === 1840 || y === 1848 || y === 1857 || y === 1858 || y === 1861 || y === 1864 || y === 1865 || y === 1866 || y === 1867 || y === 1868 || y === 1869 || y === 1870 || y === 1871 || y === 1879 || y === 1888 || y === 1890 || y === 1894 || y === 1896 || y === 1898 || y === 1900 || y === 1902 || y === 1904 || y === 1910 || y === 1912 || y === 1942 || y === 1945 || y === 1947 || y === 1948 || y === 1949) return `${y}`;
  return `${y}`;
};

/** 由蓝图生成全量继任边（120 席，每席 3–6；W1 工作图谱） */
function buildEdges(seats) {
  const seatBySlug = Object.fromEntries(seats.map((s) => [s.slug, s]));
  const seatIds = new Set(seats.map((s) => s.id));
  const out = [];
  let seq = 0;
  for (const seat of seats) {
    const list = BP[seat.slug];
    if (!list) throw new Error(`no successor blueprint for seat slug: ${seat.slug}`);
    if (list.length < 3 || list.length > 6) throw new Error(`seat ${seat.slug} has ${list.length} successor edges (need 3–6)`);
    list.forEach((row, i) => {
      const [ref, kind, year, label, certaintyRaw = '待考'] = row;
      const certainty = certaintyRaw === 'none' ? 'standard' : certaintyRaw;
      const { toId, toType } = resolveTarget(ref, seatBySlug, seatIds);
      if (!SUCCESSOR_EDGE_KINDS.includes(kind)) throw new Error(`bad kind ${kind} for ${seat.slug}`);
      seq += 1;
      out.push({
        id: `SUC-${String(seq).padStart(4, '0')}`,
        fromSeatId: seat.id,
        fromSeatName: seat.name,
        toId,
        toSeatId: toType === 'seat' ? toId : null,
        toAiId: toType === 'ai' ? toId : null,
        toType,
        kind,
        year,
        yearLabel: YEAR_LABEL(year),
        label,
        conditions: [],
        weight: toType === 'seat' ? 1 : 0.6,
        status: 'w1_working',
        certainty,
        evidenceStatus: certainty === 'conditional' || certainty === '待考' ? 'pending_verification' : certainty === 'composite' || certainty === 'mixed' ? 'composite' : 'working_historiography',
        evidence: [],
        disputes: [],
        sourceConfidence: null,
        note: 'W1 工作图谱；每条给条件与 certainty，非全部史料已核、非唯一路径；世界 AI 亦可生成新席。',
      });
    });
  }
  return out;
}

/**
 * 生成全量继任边（由 index.js 传入 SEATS，避免与 index 循环依赖）。
 * @returns {{edges: object[], byFrom: Record<string, object[]>, byId: Record<string, object>, plan: object}}
 */
export function buildSuccessorEdges(seats) {
  const edges = buildEdges(seats);
  const byFrom = edges.reduce((acc, e) => {
    (acc[e.fromSeatId] ||= []).push(e);
    return acc;
  }, {});
  const byId = Object.fromEntries(edges.map((e) => [e.id, e]));
  const covered = new Set(edges.map((e) => e.fromSeatId)).size;
  const plan = {
    status: 'w1_working_graph',
    expectedTotalMin: 450,
    expectedTotalMax: 600,
    perSeatMin: 3,
    perSeatMax: 6,
    w1EdgeCount: edges.length,
    w1SeatsCovered: covered,
    w0SampleCount: 5,
    w1Plus: 'W1 已为 120 席各补 4 条（每席 3–6）工作边；W4 做证据核定/条件细化/权重校准；允许世界 AI 生成新席。',
  };
  return { edges, byFrom, byId, plan };
}
