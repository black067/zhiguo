// OZ-02 东北亚（主名单 4＋同批 4＝8）
import { makeSeats } from '../_seat.js';

export default makeSeats([
  { slug: 'yamato-ritsuryo-heian', name: '大和—律令—平安', area: 'OZ-02', sr: ['SR-02-02'], entries: [[538, '538（飞鸟）'], [710, '710（律令）']], group: 'main', type: 'bureaucratic_monarchy', composite: 'none', tags: ['ritsuryo', 'handen', 'uji', 'manor', 'buddhist_state', 'aristocratic', 'non_sinic_sinosphere'], summary: '律令—班田—氏姓—庄园；佛教国家化与贵族政治；非"天皇神国"单一叙事（538 为前史入局，710 为律令国家入局）' },
  { slug: 'joseon', name: '朝鲜王朝', area: 'OZ-02', sr: ['SR-02-01'], entries: [[1392, '1392']], group: 'main', type: 'bureaucratic_monarchy', tags: ['seongnihak', 'yangban', 'examination', 'land_tax', 'slaves', 'factionalism', 'practical_learning'], summary: '性理学—两班—科举—田税—奴婢；班常秩序与士祸/党争；事大—倭乱—思辨实学' },
  { slug: 'tokugawa', name: '德川日本', area: 'OZ-02', sr: ['SR-02-02'], entries: [[1603, '1603']], group: 'main', type: 'feudal_monarchy', tags: ['bakuhan', 'kokudaka', 'sankin_kotai', 'sakoku', 'chonin', 'neo_confucian', 'kokugaku', 'rangaku'], summary: '幕藩—石高—参勤—锁国—町人—朱子学/国学/兰学；武士贫困与改革' },
  { slug: 'meiji', name: '明治日本', area: 'OZ-02', sr: ['SR-02-02'], entries: [[1868, '1868']], group: 'main', type: 'industrial_state', industrial: true, tags: ['late_developer', 'industrializing', 'nation_state', 'imperial', 'conscription', 'land_tax', 'shizoku_rebellion', 'jiminto'], summary: '废藩置县—地税—征兵—殖产兴业；士族反乱/农民骚动/自由民权；被殖民威胁下的后发转型' },
  { slug: 'three-kingdoms-silla', name: '三国—新罗', area: 'OZ-02', sr: ['SR-02-01'], entries: [[-57, '前57（三国—新罗）']], group: 'cohort', type: 'early_state', tags: ['three_kingdoms', 'buddhist', 'bone_rank', 'aristocratic'], summary: '高句丽/百济/新罗并立—统一新罗；王权—贵族—佛教；汉文官僚与村社；非"中国复制"' },
  { slug: 'goryeo', name: '高丽', area: 'OZ-02', sr: ['SR-02-01'], entries: [[918, '918']], group: 'cohort', type: 'estate_monarchy', tags: ['buddhist', 'aristocratic', 'jeonsigwa', 'military_regime', 'mongol_invasion', 'seon'], summary: '佛教—儒家官僚、田柴科、文臣—武臣—蒙古入侵；贵族政治与寺产' },
  { slug: 'kamakura-muromachi', name: '镰仓—室町', area: 'OZ-02', sr: ['SR-02-02'], entries: [[1185, '1185']], group: 'cohort', type: 'feudal_monarchy', tags: ['shogunate', 'samurai', 'manorial', 'gokenin', 'warring_states', 'port_trade'], summary: '武士—庄园—主从；北条/足利政权—守护大名—战国；应仁之乱与町众' },
  { slug: 'ryukyu', name: '琉球', area: 'OZ-02', sr: ['SR-02-04'], entries: [[1429, '1429']], group: 'cohort', type: 'tributary_kingdom', tags: ['maritime_trade', 'tributary', 'island', 'sapposhi', 'china_japan'], summary: '三山统一—琉球王国；朝贡—册封—中转贸易，夹明/清与日本萨摩之间' },
]);
