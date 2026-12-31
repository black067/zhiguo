// OZ-13 波利尼西亚—密克罗尼西亚（主名单 3＋同批 3＝6）
import { makeSeats } from '../_seat.js';

export default makeSeats([
  { slug: 'tonga', name: '汤加', area: 'OZ-13', sr: ['SR-13-01'], entries: [[1000, '约1000']], group: 'main', type: 'tributary_kingdom', tags: ['tuʻi_tonga', 'chiefly_rank', 'tribute', 'voyaging', 'constitution_1875', 'methodism'], summary: '图伊—酋邦—等级—远航—贡赋；图普一世宪法（1875）与教会' },
  { slug: 'hawaii', name: '夏威夷', area: 'OZ-13', sr: ['SR-13-02'], entries: [[1600, '约1600'], [1795, '1795（卡美哈梅哈统一）']], group: 'main', type: 'tributary_kingdom', composite: 'none', tags: ['aliʻi', 'ahupuaʻa', 'kapu', 'unification', 'mahele_1848', 'annexation_1898', 'multi_entry'], summary: '阿利伊—土地分区（ahupuaʻa）—人口—卡普制；卡美哈梅哈统一—1848 Māhele—吞并（1898）' },
  { slug: 'maori', name: '毛利', area: 'OZ-13', sr: ['SR-13-03'], entries: [[1300, '约1300']], group: 'main', type: 'tribal_confederacy', nonState: true, tags: ['whanau', 'hapu', 'iwi', 'marae', 'warfare', 'waitangi_1840', 'autonomy', 'land_wars'], summary: 'whānau—hapū—iwi—会所—火耕—战争；怀唐伊条约（1840）与毛利自治' },
  { slug: 'rapa-nui', name: '拉帕努伊', area: 'OZ-13', sr: ['SR-13-03'], entries: [[1200, '约1200']], group: 'cohort', type: 'chiefdom_ranked', nonState: true, composite: 'none', tags: ['rapa_nui', 'moai', 'island', 'ecology', 'chiefdom', 'resource_stress'], summary: '拉帕努伊：石像—酋邦—岛屿生态—资源压力；"生态崩溃"叙事有争议' },
  { slug: 'nan-madol-yap', name: '南马都尔—雅浦', area: 'OZ-13', sr: ['SR-13-01'], entries: [[1200, '约1200']], group: 'cohort', type: 'chiefdom_ranked', nonState: true, composite: 'mixed', compositeProvenance: '复合处境：南马都尔（波纳佩）石构城邦—等级—仪式中心 与 雅浦酋邦—石币—交换网络；两个密克罗尼西亚政治体。', tags: ['micronesia', 'nan_madol', 'pohnpei', 'yap', 'stone', 'rank', 'exchange', 'archaeological_composite'], summary: '南马都尔（波纳佩）—雅浦：石构—等级—仪式中心—石币交换；密克罗尼西亚的酋邦与网络' },
  { slug: 'samoa', name: '萨摩亚', area: 'OZ-13', sr: ['SR-13-01'], entries: [[1800, '约1800']], group: 'cohort', type: 'tribal_confederacy', nonState: true, tags: ['samoa', 'matai', 'faamatai', 'mau_movement', 'colonial', 'trusteeship', 'independence'], summary: '萨摩亚：马塔伊—法阿马塔伊—村社—Mau 运动；殖民—托管—独立' },
]);
