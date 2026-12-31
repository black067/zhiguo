import { emit } from './emit.mjs';
const DIR = 'src/content/extension/20c/seats/';
const H = (orders, execs, bears, harms, concise, explicit, extra = {}) => ({ who_orders: orders, who_executes: execs, who_bears: bears, harms, text_concise: concise, text_explicit: explicit, mechanism_effects: ['change_register', 'set_flag'], ...extra });
const RICE = '万吨（稻米，示意估算）';
const LAND = '万亩（耕地/土改，示意估算）';
const MOV = '万人（1968 抗议/参与，示意估算）';
const F = {
  dien: 'fact.20c.drv1954.dien-bien',
  geneva: 'fact.20c.drv1954.geneva',
  drv: 'fact.20c.drv1954.drv-state',
  south: 'fact.20c.drv1954.south-state',
  land: 'fact.20c.drv1954.land',
  later: ['fact.20c.drv1954.later.elections-cancelled-1956', 'fact.20c.drv1954.later.us-troops-1965', 'fact.20c.drv1954.later.reunification-1975'],
};

const drv = {
  id: 'seat.20c.southeast-asia.drv-1954', dossierId: 'dossier.20c.drv-1954', year: 1954, region: 'OZ-05',
  short: '越南 1954—胡志明/劳动党/越盟；南越保大—吴庭艳；法国/日内瓦；地主—农民—天主教；中苏美',
  title: '越南民主共和国 1954',
  header: '// W8 20c 席：越南民主共和国 1954（1954/X1954/OZ-05）—胡志明/劳动党/越盟；南越保大—吴庭艳；法国/日内瓦；地主—农民—天主教；中苏美。\n// 时点：1954 入局；1956 选举取消/1965 美军/1975 统一为后续。真实节点 node.20c.1968（year>=1968）；真实事件 event.20c.drv1954.geneva-accords。\n',
  forums: ['日内瓦会议—法/越盟/越南国/中苏美英—停火/分界/选举', '越南民主共和国—劳动党/政府/越盟—土改/动员', '南越—保大/吴庭艳/天主教/地主—国家/土地', '农民/天主教徒/山地社群—土地/迁徙/信仰'],
  vetoes: ['法国/法军：停火/撤出/谈判（条件性）', '劳动党/越盟：土改/统一/动员（条件性）', '南越/吴庭艳：反共/土地/安全（条件性）', '美国/中苏：援助/承认/冷战（条件性）', '农民/天主教徒：土地/迁徙/信仰（条件性）'],
  coalition: ['越南民主共和国—胡志明/劳动党/越盟/武元甲/范文同', '法国/法军/奠边府（1954.5）—日内瓦/撤出', '南越—保大/吴庭艳（1954.6 回国）—国家/土地', '中苏美—援助/承认/冷战（条件性）'],
  card: {
    who: '1954 越南：越南民主共和国（胡志明/劳动党/越盟/武元甲/范文同）—土改/动员；法国/法军/奠边府（1954.5）—日内瓦；南越（保大/吴庭艳 1954.6 回国）—国家/土地；地主/农民/天主教；中苏美。',
    promise: '劳动党/越盟以土改/减租/动员/统一选举回应土地与独立；法国以日内瓦停火/分界/撤出；吴庭艳以南越国家/反共/土地/安置回应。',
    waits: '农民/佃农/天主教徒（土地/迁徙/信仰）；南越（国家/安全）；劳动党（统一/选举）；法国（撤出/体面）；美国/中苏（冷战/影响力）。',
    debts: ['对农民：土地/减租/粮食', '对天主教徒：信仰/安全/迁徙', '对南越：国家/安全/反共', '对日内瓦：停火/选举/分界监督'],
    blocks: ['奠边府（1954.5）/日内瓦（1954.7）—停火/临时分界/统一选举（1956）', '土改/减租/动员（1953—56 后续）；地主/农民/天主教', '吴庭艳（1954.6 回国）/南越国家/土地/安置（1955 公投后续）', '1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生'],
    under: ['抗战/独立—劳动党/越盟/胡志明/农民/工人', '南越国家—保大/吴庭艳/天主教/地主/城市', '日内瓦/停火—分界/选举/法/中苏美', '土地/租佃—地主/农民/减租/土改；天主教/山地社群'],
    paths: ['土改/减租—农民/越盟；南越土地/安置—吴庭艳', '日内瓦—停火/分界/统一选举；法军撤出；1956 选举（后续）', '1956 取消/1965 美军/1975 统一为后续/条件性'],
  },
  horizon: '1954 起一至数年：日内瓦停火/分界/统一选举（1956）—土改/减租—吴庭艳/南越—中苏美；1956 取消/1965 美军/1975 统一为后续。',
  visibility: '日内瓦会议文件/法国与越盟文献/FRUS 1952—54/报刊/回忆录与 Marr、Duiker、Chapman、Taylor、Nguyen 等研究；农民/妇女/天主教徒/山地社群多经他者/后世记录。',
  composite: '主干（奠边府/日内瓦/停火/分界/土改/吴庭艳回国）据档案/文献/研究；农民/妇女/天主教徒/山地社群的经验与比例多为复合/推断。',
  sens: '高（战争/土改/迁徙/镇压；暴力默认简略、可切具体，不设“无”）', violence: '简略（可切具体）',
  sourcesNote: '来源真实 ≥5：一手（日内瓦会议文件 1954、FRUS 1952—54、越南劳动党/越盟文献）＋二手（Marr 2013、Duiker 2000、Chapman 2013、Taylor 2013、Nguyen 2012）；不编造 URL/页码。',
  notes: 'W8 20c 席（1954/X1954/OZ-05）；入口可提模板：land-reform/general-election/south-land；在行 clause 引用 ceasefire-framework；真实节点 node.20c.1968（year>=1968）；真实事件 event.20c.drv1954.geneva-accords。',
  evidence: [
    { id: 'ev.drv1954.seat.dienbien-geneva', statement: '1954.5 奠边府/1954.7 日内瓦协议—停火/临时分界/1956 统一选举；法/越盟/南越/中苏美多方；殖民与冷战并写。', evidence_status: 'attested', source_refs: ['日内瓦会议文件 1954', 'Marr 2013'], date: '1954', place: '奠边府/日内瓦' },
    { id: 'ev.drv1954.seat.later', statement: '1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生。', evidence_status: 'attested', source_refs: ['Chapman 2013', 'Nguyen 2012'], date: '1956-1975', place: '越南' },
  ],
  disputes: [
    { id: 'dispute.drv1954.geneva', note: '日内瓦分界/选举：法/越盟/南越/中苏美立场不同；分界=临时/条件性。' },
    { id: 'dispute.drv1954.land', note: '土改/减租/地主/农民/天主教：多视角/代价/争议；不写单一。' },
    { id: 'dispute.drv1954.reunification', note: '统一/选举：1956 取消/1965/1975 为后续；多行动者/条件性。' },
  ],
  compMark: { type: 'mixed', reason: '1954 奠边府/日内瓦/停火/分界/土改/吴庭艳回国据档案/文献/研究；农民/妇女/天主教徒/山地社群经验多为复合/推断。', attested_part: '1954.5 奠边府；1954.7 日内瓦协议/停火/临时分界/1956 选举；吴庭艳 1954.6 回国；土改/减租（1953—56）。', composite_part: '农民/妇女/天主教徒/山地社群的日常、比例、心态多为后世研究重构；不冒充确证。' },
  names: { endonym: '越南民主共和国（DRV）—1954', exonyms: ['北越', '越南民主共和国', 'DRV'], period: '1954—（本席入局 1954；1956 选举取消/1965 美军/1975 统一为后续）' },
  prov: '据证：日内瓦会议文件（1954）、FRUS 1952—54、越南劳动党/越盟文献＋Marr 2013、Duiker 2000、Chapman 2013、Taylor 2013、Nguyen 2012；复合：后世研究重构底层经验；比例待外部核验。',
  diffs: ['地域：北/中/南/山地/三角洲/城市差异大。', '身份：劳动党/越盟/政府 vs 地主/农民/天主教徒/南越官员/法军/华侨/山地社群。'],
  conflicts: ['法国/法军 vs 越盟/越南民主共和国—奠边府/日内瓦/撤出；殖民与冷战并写。', '地主 vs 农民/佃农—租佃/减租/土改；南越国家 vs 越盟—反共/土地/安全。'],
  links: ['法国/法军/日内瓦；越南民主共和国/劳动党/越盟；南越/保大/吴庭艳；中国/苏联/美国；天主教廷/教区；农民/妇女。'],
  succ: [{ from: '法国印度支那—1954 日内瓦', to: 'seat.20c.southeast-asia.drv-1954', type: '停火/分界/土改/国家建设', year: 1954, note: '1954 奠边府/日内瓦/停火/临时分界/1956 选举。' }, { from: 'seat.20c.southeast-asia.drv-1954', to: '1955 公投/1956 选举取消/1965 美军/1975 统一', type: '后续/条件性', year: 1955, note: '均为后续，不写入 1954 已发生。' }],
  sources: [
    { label: '日内瓦会议文件（1954）；Foreign Relations of the United States, 1952–1954, Vol. XIII (Indochina)；越南劳动党/越盟文献（1953—54）', short: '日内瓦文件 1954', type: 'primary', note: '停火/分界/选举/土改—一手文献；各方立场。' },
    { label: 'David G. Marr, Vietnam: State, War, and Revolution (1945–1946) (Berkeley: University of California Press, 2013)', short: 'Marr 2013', type: 'secondary', note: '越南国家/战争/政治；多视角。' },
    { label: 'William J. Duiker, Ho Chi Minh: A Life (New York: Hyperion, 2000)', short: 'Duiker 2000', type: 'secondary', note: '胡志明/越盟/劳动党。' },
    { label: 'Jessica M. Chapman, Cauldron of Resistance: Ngo Dinh Diem, the United States, and 1950s Southern Vietnam (Ithaca: Cornell University Press, 2013)', short: 'Chapman 2013', type: 'secondary', note: '吴庭艳/南越/美国/土地/天主教。' },
    { label: 'Keith W. Taylor, A History of the Vietnamese (Cambridge: Cambridge University Press, 2013); Lien-Hang T. Nguyen, Hanoi’s War (Chapel Hill: University of North Carolina Press, 2012)', short: 'Taylor 2013', type: 'secondary', note: '越南史/冷战/谈判；多视角。' },
  ],
  dossierEvidence: [
    { id: 'ev.drv1954.dossier.geneva', statement: '1954.5 奠边府/1954.7 日内瓦—停火/临时分界/1956 统一选举；法/越盟/南越/中苏美；殖民与冷战并写。', evidence_status: 'attested', source_refs: ['日内瓦文件 1954', 'Marr 2013'], date: '1954', place: '日内瓦' },
    { id: 'ev.drv1954.dossier.later', statement: '1956 选举取消/1965 美军/1975 统一为后续，不写入 1954 已发生。', evidence_status: 'attested', source_refs: ['Chapman 2013', 'Nguyen 2012'], date: '1956-1975', place: '越南' },
  ],
  dossierDisputes: [{ id: 'dispute.drv1954.dossier.geneva', note: '日内瓦分界/选举：法/越盟/南越/中苏美立场不同；分界=临时/条件性。' }, { id: 'dispute.drv1954.dossier.land', note: '土改/减租/地主/农民/天主教：多视角/代价/争议。' }],
  recordedBy: [{ who: '法国/越盟/南越/中苏美/日内瓦会议', perspective: '官方/外交/军事视角；对农民/妇女/天主教徒/山地社群记录有限。', note: '停火/分界/选举/土改主干。' }, { who: '报刊/回忆录/口述/后世研究（Marr、Duiker、Chapman、Taylor、Nguyen）', perspective: '多视角：战争/土地/南越/冷战。', note: '复合/推断与争议并列的依据。' }],
  silences: [{ who: '农民/佃农/妇女/天主教徒/山地社群/城市贫民', what: '租佃/减租/土改/迁徙/信仰/家庭/粮食', why: '官方/政党/军事文献以“土改/治安/迁徙/难民”记录；自述少；多经后世研究重构。', evidence_status: 'inferred', recorded_by: ['法/越盟/南越/报刊', '后世研究/口述'], perspective: '不写成“被动/统一/落后/盲从”；有动员/抵抗/分化/能动性。' }],
  silencesNote: '“沉默”是记录视角的结构性偏差；底层/少数群体经验标为复合/推断，不冒充确证。',
  counterfactuals: ['若日内瓦分界/选举/土改/吴庭艳回国不同，越南路径不同；不写“统一必然/分裂宿命”。', '若美国/中苏援助/谈判不同，1956/1965/1975 路径不同。'],
  mustNot: ['不能把 1956 选举取消/1965 美军/1975 统一写成 1954 已发生；它们是后续条件/模板/候选。', '不能把北方/越南民主共和国写成“单一/铁板”，南方/南越写成“单一/傀儡/腐败本质”；各有派别/条件性。', '不能把农民写成“被动/落后/等待解放”；有动员/抵抗/分化/能动性。', '不能把日内瓦写成“和平必然/分界永久/西方恩赐”；停火/临时分界/选举/冷战并写。'],
  keyDebates: ['日内瓦分界/选举：临时分界 vs 政治解决/统一选举；法/越盟/南越/中苏美立场不同。', '土改/减租/地主/农民/天主教：土地/代价/暴力/动员；多视角/争议。', '吴庭艳/南越：国家建设/反共/土地/天主教/美国；条件性。'],
  sensNotes: ['战争/土改/迁徙/镇压：细节简略可切具体，不设“无”；不奖惩苦难/不设总分/善良分/统一胜利/排名。', '1954 时点：不把 1955 公投/1956 取消/1965 美军/1975 统一/1968 节点倒投；多视角/争议并写。'],
  avoid: ['1956 选举取消/1965 美军/1975 统一/1968 抗议 写成 1954 已发生', '北方=单一/南方=单一/农民=被动/地主=单一', '日内瓦=和平必然/分界永久/西方恩赐', '土改/镇压=无暴力/血腥奇观/得分'],
  dossierNotes: 'W8 20c 席（1954/X1954/OZ-05）；来源真实≥5（一手+二手）；1954 不写 1956/1965/1975 已发生；真实节点 node.20c.1968（1968 触发）、真实事件 event.20c.drv1954.geneva-accords。',
  conf: 'medium',
  actors: [
    { id: 'actor.20c.drv1954.drv', name: '越南民主共和国—胡志明/劳动党/越盟/武元甲/范文同', arch: 'ruling_coalition', identity: '1954 越南民主共和国—胡志明/劳动党/越盟—土改/动员/统一选举（条件性）', org: '劳动党—政府—越盟—军队', note: '土改/动员/统一；1956 选举/1965/1975 为后续。', posture: '劳动党/越盟—土改/动员/统一；有派别/代价/争议；非“单一铁板/必然统一”。', allies: ['actor.20c.drv1954.peasants（条件性）', 'actor.20c.drv1954.patrons（中苏，条件性）'], rivals: ['actor.20c.drv1954.france', 'actor.20c.drv1954.south', 'actor.20c.drv1954.patrons（美国，条件性）'] },
    { id: 'actor.20c.drv1954.south', name: '南越—保大/阮朝遗绪—吴庭艳（1954.6 回国）—国家/土地/反共', arch: 'ruling_coalition', identity: '1954 南越—保大/吴庭艳（1954.6 回国）—国家/土地/反共/安置（条件性）', org: '南越政府—军队—天主教/地主', note: '国家/土地/反共；1955 公投/1956 选举为后续。', posture: '南越—保大/吴庭艳—国家/土地/反共；有派别/矛盾/条件性；非“单一/傀儡”。', allies: ['actor.20c.drv1954.patrons（美国，条件性）', 'actor.20c.drv1954.catholics（条件性）', 'actor.20c.drv1954.france（条件性）'], rivals: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants（条件性）'] },
    { id: 'actor.20c.drv1954.france', name: '法国/法军/远征军/奠边府（1954.5）/日内瓦—撤出/谈判', arch: 'ruling_coalition', identity: '1954 法国/法军—奠边府/日内瓦/停火/撤出/谈判（条件性）', org: '法国政府—远征军—日内瓦代表团', note: '奠边府/日内瓦/撤出；殖民与冷战并写。', posture: '法国—停火/撤出/谈判；有失败/国内压力/条件性；非“单一殖民/单一反派”。', allies: ['actor.20c.drv1954.south（条件性）', 'actor.20c.drv1954.patrons（美国，条件性）'], rivals: ['actor.20c.drv1954.drv'] },
    { id: 'actor.20c.drv1954.peasants', name: '农民/佃农/工人—地主/租佃/减租/土改—高台/和好/山地社群', arch: 'producer', identity: '1954 农民/佃农/工人—租佃/减租/土改/负担（条件性）', org: '农民/佃农/村社/农会—农村/种植园', note: '租佃/减租/减息/负担；有动员/抵抗/分化/能动性。', posture: '农民—土地/减租/抵抗/动员；有分化/能动性/条件性；非“被动/单一”。', allies: ['actor.20c.drv1954.drv（条件性）', 'actor.20c.drv1954.south（条件性）'], rivals: ['地主/村社上层（条件性）', '负担/贫困（条件性）'] },
    { id: 'actor.20c.drv1954.catholics', name: '天主教徒/教区—北迁/南迁（1954—55 后续）—信仰/土地/安置', arch: 'subordinated_excluded', identity: '1954 天主教徒/教区—信仰/安全/土地/迁徙（条件性）', org: '天主教教区—教徒—农村/城市', note: '信仰/安全/迁徙/土地；1954—55 南北迁徙为后续。', posture: '天主教徒—信仰/安全/迁徙；有分化/选择/条件性；非“统一/被动/反共本质”。', allies: ['actor.20c.drv1954.south（条件性）'], rivals: ['actor.20c.drv1954.drv（条件性）', '土地/安置/恐慌（条件性）'] },
    { id: 'actor.20c.drv1954.patrons', name: '中国/苏联/美国—援助/承认/冷战—日内瓦/停火/分界', arch: 'idea_knowledge_actor', identity: '1954 中国/苏联/美国—援助/承认/冷战/日内瓦（条件性）', org: '中国/苏联/美国政府—外交/援助', note: '中苏援越/美国援南越；冷战/条件性。', posture: '中苏美—援助/承认/冷战；有分歧/条件性；非“单一/阴谋/必然”。', allies: ['actor.20c.drv1954.drv（中苏，条件性）', 'actor.20c.drv1954.south（美国，条件性）'], rivals: ['actor.20c.drv1954.patrons（彼此，条件性）'] },
    { id: 'actor.20c.drv1954.global-movements', name: '1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界', arch: 'idea_knowledge_actor', identity: '1968 全球运动—青年/学生/工人/反战/民权/布拉格/第三世界（1968 后续）', org: '学生/青年/工人/反战/民权/第三世界—运动', note: '1968 全球抗议/越南反战/民权/布拉格之春；各地差异/条件性。', posture: '全球运动—反战/民权/改革；有分歧/镇压/条件性；非“统一胜利/统一路径”。', allies: ['actor.20c.drv1954.peasants（条件性）', '工人/少数群体/被镇压者（条件性）'], rivals: ['秩序/冷战/镇压（条件性）', '各国当局/条件性'] },
  ],
  relations: [
    { id: 'relation.20c.drv1954.land', sector: '地主/村社—农民/佃农/工人—租佃/减租/土改/负担', type: '地主/村社~农民/佃农（租佃/减租/条件性）', status: '租佃/减租/土改（1954）；土改（1953—56 后续）', basis: 'Marr 2013；Chapman 2013', reversals: ['减租/土改/农会（条件性）', '租佃/地租/负担—维持（条件性）', '农民分化/迁徙/抵抗（条件性）'], changes: ['1954 租佃/减租/负担；土改/减租（1953—56 后续）。'], sources: ['Marr 2013', 'Chapman 2013'], fields: { possession_control: '土地—地主/村社占有；农民耕作/租佃（条件性）。', labor_coercion_consent: '佃农/妇女—劳动/地租/减租/抵抗（条件性）。', surplus_extraction: '地租/税/减租—提取/再分配（条件性）。', exchange_credit_redistribution: '借贷/粮食/减息—条件性。', membership_exit: '村社/教区/农会成员—条件性。', legitimation_opposition: '地主/国家/越盟/农民—正当性/抵抗（条件性）。' } },
    { id: 'relation.20c.drv1954.geneva', sector: '法国/法军/日内瓦—越南民主共和国/南越/中苏美—停火/分界/选举', type: '法/越盟/南越/中苏美~日内瓦（停火/分界/条件性）', status: '停火/临时分界/统一选举（1954）；1956 选举（后续）', basis: '日内瓦会议文件 1954；FRUS 1952–54', reversals: ['停火/分界/选举（条件性）', '吴庭艳/南越/美国—拒绝/博弈（条件性）', '继续战争/升级（条件性）'], changes: ['1954 日内瓦—停火/临时分界/统一选举（1956）；法军撤出；中苏美。'], sources: ['日内瓦文件 1954', 'Marr 2013'], fields: { possession_control: '停火线/分界—临时控制/条件性。', labor_coercion_consent: '南迁/北迁/动员—迁徙/选择/条件性。', surplus_extraction: '援助/军费/资源—条件性。', exchange_credit_redistribution: '援助/贸易/分界—条件性。', membership_exit: '南北归属/选举资格—条件性。', legitimation_opposition: '各方正当性/承认/反对—条件性。' } },
  ],
  institutions: [
    { id: 'institution.20c.drv1954.drvstate', type: '越南民主共和国—劳动党/政府/越盟/军队—土改/动员/行政', carrier: '劳动党/政府/越盟/军队/农会—北/中/南（条件性）', rules: ['越南民主共和国—劳动党/政府/越盟—土改/减租/动员/行政；农民/佃农/妇女/少数民族/天主教徒（条件性）；非“单一铁板/已完成”。', '日内瓦—停火/临时分界/统一选举；南越/吴庭艳/美国/中苏—回应（条件性）；1956 选举为后续。'], resources: ['劳动党/政府/越盟/军队/农会/村社/报刊', '农民/佃农/工人/妇女/少数民族'], venues: ['venue.20c.drv1954.hanoi', 'venue.20c.drv1954.geneva'], cond: [F.drv], ev: '1954 越南民主共和国—劳动党/政府/越盟—土改/动员/行政；非“单一/有效/已完成”。', notes: '非“单一铁板/已完成”；有派别/代价/争议。' },
  ],
  venues: [
    { id: 'venue.20c.drv1954.geneva', name: '日内瓦—1954 会议—法/越盟/越南国/中苏美英—停火/分界/选举', who: ['法国/法军/越盟/越南民主共和国/越南国/中苏美英（条件性）', '记者/观察员/非政府组织/条件性'], proc: ['停火/临时分界/统一选举（1956）/法军撤出（1954.7；后续）', '谈判/协议/联合委员会/监督（条件性）'], veto: ['法国/美国/越盟/中苏（条件性）', '南越/吴庭艳/条件性', '冷战/条件性'], scope: '日内瓦—停火/分界/选举/撤出；1954', records: '日内瓦会议文件 1954/FRUS/报刊/研究', leakage: '农民/妇女/天主教徒/山地社群多无直接记录；经后世研究重构', notes: '非“和平必然/分界永久/西方恩赐”。', ev: '1954.7 日内瓦—停火/临时分界/统一选举；法军撤出；中苏美；非“和平必然/分界永久”。' },
    { id: 'venue.20c.drv1954.hanoi', name: '河内—劳动党/政府/越盟—土改/动员/行政（1954）', who: ['胡志明/劳动党/越盟/政府/军队（条件性）', '农民/佃农/工人/妇女/天主教徒/少数民族（条件性）'], proc: ['土改/减租/减息/动员/行政（1953—56 后续）', '统一选举/停火/分界/谈判（条件性）'], veto: ['劳动党/越盟（条件性）', '法国/南越/美国/条件性', '地主/天主教徒/农民/条件性'], scope: '河内—劳动党/政府/越盟/土改/动员；1954', records: '越南劳动党/越盟文献/报刊/研究', leakage: '农民/妇女/天主教徒/少数民族多无直接记录；经后世研究重构', notes: '非“单一铁板/已完成”；多行动者/代价/争议并写。', ev: '1954 河内—劳动党/政府/越盟—土改/动员/行政；多行动者。' },
  ],
  traditions: [
    { id: 'tradition.20c.drv1954.vietnam-nation', local: '越南—独立—统一—村社/民族传统（1945—1954）', category: 'philosophy', start: 1945, period: '1945—1954（越南民主共和国/独立/统一；本席入局 1954）', concepts: ['term.modern.nationalism', 'term.early.minben', '越南独立/统一/村社/民族'], carriers: ['胡志明/劳动党/越盟/农民/工人/妇女/知识分子（条件性）'], state: '1945—1954 越南独立/统一/村社；1954 日内瓦/分界/土改；1956/1965/1975（后续）；非“单一/必然统一”。', currents: ['current.20c.drv1954.vietminh'], sources: ['Marr 2013', 'Duiker 2000'], symbols: ['独立/统一/同文同种/村社'], misread: ['单一民族/必然统一/苏联或中国傀儡读法'], reinterp: ['后世/研究重释独立/统一/村社/分界（条件性）。'] },
    { id: 'tradition.20c.drv1954.catholic', local: '天主教—教区—信仰—南北迁徙（1954—1955）', category: 'religion', start: 1900, period: '1900s—1955（天主教教区/教徒/南北迁徙；本席入局 1954）', concepts: ['term.early.customary-law', 'term.early.reciprocity', '天主教/教区/信仰/迁徙'], carriers: ['天主教徒/教区/神职人员/南北信众（条件性）'], state: '1900s—1954 天主教/教区/信仰；1954—55 南北迁徙（后续）；非“统一/被动/反共本质”。', currents: ['current.20c.drv1954.southstate'], sources: ['Chapman 2013', 'Taylor 2013'], symbols: ['十字架/教区/圣像/迁徙'], misread: ['单一反共/统一/被动读法'], reinterp: ['后世/研究重释天主教/迁徙/信仰/政治（条件性）。'] },
  ],
  currents: [
    { id: 'current.20c.drv1954.vietminh', local: '抗战—独立—土改—越南民主共和国（1954）', gloss: '1954 劳动党/越盟/胡志明—抗战/独立/土改/减租/统一选举；1956/1965/1975 为后续。', cond: [F.drv, F.land], society: '1954 越南—劳动党/越盟/胡志明/农民/工人/妇女/天主教徒/少数民族', carriers: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants'], tradition: ['tradition.20c.drv1954.vietnam-nation'], conceptors: ['term.modern.nationalism', 'term.early.minben'], slogans: ['独立/统一/抗战/土改/减租'], actions: ['土改/减租/动员/统一选举（条件性）'], allies: ['actor.20c.drv1954.peasants（条件性）', 'actor.20c.drv1954.patrons（中苏，条件性）'], opponents: ['actor.20c.drv1954.france', 'actor.20c.drv1954.south', 'actor.20c.drv1954.patrons（美国，条件性）'], state: '在行/有组织（1954 抗战/土改/统一方向）；1956/1965/1975 为后续。', sources: 'Marr 2013；Duiker 2000', eraNote: '抗战/土改：1954 入场即具。' },
    { id: 'current.20c.drv1954.southstate', local: '南越国家—吴庭艳—反共—土地/天主教（1954）', gloss: '1954 南越/保大/吴庭艳（1954.6 回国）—国家/反共/土地/天主教/美国；1955 公投为后续。', cond: [F.south], society: '1954 南越—保大/吴庭艳/天主教/地主/城市/农民', carriers: ['actor.20c.drv1954.south', 'actor.20c.drv1954.catholics'], tradition: ['tradition.20c.drv1954.catholic'], conceptors: ['term.early.customary-law', 'term.modern.nationalism'], slogans: ['国家/反共/土地/天主教/安全'], actions: ['国家建设/反共/土地/安置（条件性）'], allies: ['actor.20c.drv1954.patrons（美国，条件性）', 'actor.20c.drv1954.catholics（条件性）'], opponents: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants（条件性）'], state: '在行/有组织（1954 南越国家/反共/土地）；1955 公投/1956 选举为后续。', sources: 'Chapman 2013；Taylor 2013', eraNote: '南越国家：1954 入场即具。' },
    { id: 'current.20c.drv1954.geneva', local: '日内瓦—停火—分界—统一选举（1954）', gloss: '1954 日内瓦—停火/临时分界/统一选举（1956）/法军撤出；中苏美；分界=临时/条件性。', cond: [F.geneva], society: '1954 日内瓦—法/越盟/南越/中苏美英/越南', carriers: ['actor.20c.drv1954.france', 'actor.20c.drv1954.drv', 'actor.20c.drv1954.south'], tradition: ['tradition.20c.drv1954.vietnam-nation'], conceptors: ['term.early.reciprocity', 'term.modern.nationalism'], slogans: ['停火/分界/统一选举（1956）/撤出'], actions: ['停火/分界/选举监督/谈判（条件性）'], allies: ['actor.20c.drv1954.france（条件性）', 'actor.20c.drv1954.drv（条件性）'], opponents: ['actor.20c.drv1954.south（条件性）', 'actor.20c.drv1954.patrons（条件性）'], state: '在行（1954 日内瓦停火/临时分界/选举）；1956 选举/1965 为后续。', sources: '日内瓦文件 1954；Marr 2013', eraNote: '日内瓦停火/分界：1954 入场即具。' },
  ],
  programs: [
    { id: 'program.20c.drv1954.drv-construction', emic: '劳动党—越盟—土改—独立—统一（1954）', gloss: '1954 劳动党/越盟/胡志明—土改/减租/动员/统一选举；1956/1965/1975 为后续。', currents: ['current.20c.drv1954.vietminh'], tradition: ['tradition.20c.drv1954.vietnam-nation'], conceptors: ['term.modern.nationalism', 'term.early.minben'], diagnosis: '1954 劳动党/越盟—土改/减租/动员/统一；农民/佃农/妇女/少数民族/天主教徒；法国/南越/美国；多派别/代价/争议。', supporters: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants（条件性）'], bearers: ['actor.20c.drv1954.drv', '农民/妇女/少数民族（条件性）'], opponents: ['actor.20c.drv1954.france', 'actor.20c.drv1954.south', 'actor.20c.drv1954.patrons（美国，条件性）'], cond: [F.drv], P: ['policy.20c.drv1954.land-reform', 'policy.20c.drv1954.general-election'], notes: '非“单一铁板/必然统一”；多派别/代价/争议并写。' },
    { id: 'program.20c.drv1954.south-state', emic: '南越—吴庭艳—国家—反共—土地（1954）', gloss: '1954 南越/保大/吴庭艳（1954.6 回国）—国家/反共/土地/天主教/美国；1955 公投为后续。', currents: ['current.20c.drv1954.southstate'], tradition: ['tradition.20c.drv1954.catholic'], conceptors: ['term.early.customary-law', 'term.modern.nationalism'], diagnosis: '1954 南越/保大/吴庭艳—国家/反共/土地/天主教；农民/地主/城市/美国；1955 公投/1956 选举为后续；多派别/条件性。', supporters: ['actor.20c.drv1954.south', 'actor.20c.drv1954.catholics（条件性）'], bearers: ['actor.20c.drv1954.south', '地主/城市/天主教徒（条件性）'], opponents: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants（条件性）'], cond: [F.south], P: ['policy.20c.drv1954.south-land'], notes: '非“单一/傀儡/腐败本质”；多派别/条件性/争议并写。' },
    { id: 'program.20c.drv1954.geneva-order', emic: '日内瓦—法/越盟/南越—停火/分界/统一选举（1954）', gloss: '1954 日内瓦—停火/临时分界/统一选举（1956）/法军撤出；法/越盟/南越/中苏美；分界=临时/条件性。', currents: ['current.20c.drv1954.geneva'], tradition: ['tradition.20c.drv1954.vietnam-nation'], conceptors: ['term.early.reciprocity', 'term.modern.nationalism'], diagnosis: '1954 日内瓦—停火/分界/统一选举/法军撤出；法/越盟/南越/中苏美；1956 选举/1965 为后续；多立场/条件性。', supporters: ['actor.20c.drv1954.france', 'actor.20c.drv1954.drv（条件性）', 'actor.20c.drv1954.south（条件性）'], bearers: ['actor.20c.drv1954.france', '法/越盟/南越/中苏美（条件性）'], opponents: ['actor.20c.drv1954.south（条件性）', 'actor.20c.drv1954.patrons（条件性）'], cond: [F.geneva], P: ['policy.20c.drv1954.ceasefire-framework'], notes: '非“和平必然/分界永久/西方恩赐”；多立场/条件性/争议并写。' },
  ],
  goal: {
    id: 'goal.20c.drv1954.vietnam',
    statement: '1954 年：以劳动党/越盟—土改/减租/动员/统一选举回应土地/独立/分界；以南越—土地/安置/反共回应；法国/日内瓦—停火/撤出；中苏美—援助/冷战；多行动者/代价/争议并写；不写“北方=单一/南方=单一/统一必然/农民被动”。',
    programs: ['program.20c.drv1954.drv-construction', 'program.20c.drv1954.south-state', 'program.20c.drv1954.geneva-order'],
    currents: ['current.20c.drv1954.vietminh', 'current.20c.drv1954.southstate', 'current.20c.drv1954.geneva'],
    tradition: ['tradition.20c.drv1954.vietnam-nation', 'tradition.20c.drv1954.catholic'],
    supporters: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants（条件性）', 'actor.20c.drv1954.south', 'actor.20c.drv1954.france'],
    payers: ['农民/佃农/妇女/天主教徒/山地社群/城市贫民'], opponents: ['actor.20c.drv1954.france', 'actor.20c.drv1954.south', 'actor.20c.drv1954.drv', 'actor.20c.drv1954.patrons（条件性）'],
    promise: '以土改/减租/统一选举/停火/土地回应农民/南越/法/日内瓦诉求；不保证“统一必然/和平必然/单一解放”。',
    criteria: [{ criterion: '日内瓦停火/分界/统一选举/土改是否推进', test: [F.geneva, F.drv, F.south, F.land] }, { criterion: '1956 选举取消/1965 美军/1975 统一（后续；不得作 1954 已发生）', test: F.later }],
    horizon: '1954—（奠边府/日内瓦/停火/临时分界/统一选举 1956/土改）；1956 取消/1965 美军/1975 统一为后续', tensions: ['法国/法军 vs 劳动党/越盟—停火/撤出/统一；殖民与冷战并写', '地主 vs 农民/佃农—租佃/减租/土改；南越国家 vs 越盟—反共/土地/安全', '南越/吴庭艳 vs 日内瓦/统一选举；美国/中苏—援助/冷战', '农民/天主教徒/山地社群—土地/迁徙/信仰/能动性 vs 各方动员/控制'],
    reinterpret: ['“日内瓦/停火/分界/统一选举”可被法/越盟/南越/中苏美/后世研究重释（和平/分界永久/选举/冷战）；反对“单一定性”。', '“土改/减租/地主/农民/天主教”可被重释（土地/代价/暴力/动员）；反对“农民被动/单一/血腥奇观”。'],
    ev: '1954 奠边府/日内瓦/停火/临时分界/土改/吴庭艳回国；1956/1965/1975 为后续；日内瓦文件 1954；Marr 2013；Duiker 2000；Chapman 2013；Taylor 2013；Nguyen 2012。', notes: '入口目标：土改/停火/分界/统一选举/土地；后续（1956/1965/1975）为条件；不写“南北=单一/统一必然”；多行动者/代价/争议并写。',
  },
  templates: [
    { id: 'policy.20c.drv1954.ceasefire-framework', domain: 'foreign', name: '日内瓦停火—分界/统一选举框架（1954 在行）', executors: ['actor.20c.drv1954.france'], forum: ['venue.20c.drv1954.geneva'], executors2: '', clauses: ['日内瓦停火/临时分界/统一选举（1956）/法军撤出—法/越盟/南越/中苏美；殖民与冷战并写；非“和平必然/分界永久/西方恩赐”。', '承担者：法军/越盟/南越/农民/天主教徒/妇女/山地社群—停火/分界/迁徙/不确定（条件性）；评价争议。'], conditions: [F.geneva], years: [1954, 1960], flows: [{ register: 'drv1954_rice', value: 5, unit: RICE }], ifno: '不维持日内瓦停火/分界/选举：战事/分界/迁徙/冷战延续；各方压力；不写“必然成功/必然失败”。', rev: '中等：停火/分界/选举可调整；分界/迁徙/冷战部分不可逆；1956/1965/1975（后续）重定。', variants: ['1954 日内瓦停火/分界（入口）', '1956 统一选举（后续）', '1968/1973/1975（后续/条件性）'], cross: [{ context: '1954 日内瓦停火/分界—法/越盟/南越/中苏美', outcome: '停火/临时分界/统一选举（1956）/法军撤出；农民/天主教徒/妇女承担/迁徙；多立场/争议。', outcome_class: 'A（条件具备）', sources: ['日内瓦文件 1954', 'Marr 2013'] }], sources: ['日内瓦文件 1954', 'Marr 2013'], notes: '在行 clause 引用本框架模板；本模板不在入口 eligible；入口模板另有 land-reform/general-election/south-land。' },
    { id: 'policy.20c.drv1954.land-reform', domain: 'land', name: '土改—减租/减息/农会（1954 方向）', executors: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants'], forum: ['venue.20c.drv1954.hanoi'], vetoes: ['地主/天主教徒/南越/条件性', '劳动党内部/条件性'], clauses: ['以土改/减租/减息/农会/动员—劳动党/越盟/胡志明/农民/佃农/妇女（条件性）；土改（1953—56 后续）；非“已完成/单一解放/无暴力”。', '承担者：地主/村社上层/天主教徒—土地/抵抗/迁徙（条件性）；农民/佃农/妇女—参与/代价（条件性）；评价争议。'], conditions: [F.drv, F.land], years: [1954, 1962], flows: [{ register: 'drv1954_land', value: 120, unit: LAND }], ifno: '不推进土改/减租/农会：地主/租佃/负担延续；农民/佃农失望；动员受限；不写“必然成功/必然失败/无暴力”。', rev: '中等：租佃/减租/农会/土地可调整；土地/村社/派别部分不可逆；1956/1965（后续）影响。', variants: ['1954 土改/减租方向（入口）', '1953—56 土改（后续）', '1956 后（后续/条件性）'], cross: [{ context: '1954 土改/减租—劳动党/农民/佃农/地主', outcome: '减租/减息/农会/土改（条件性）；农民/佃农/妇女参与/承担；地主/天主教徒抵抗/迁徙；评价争议。', outcome_class: 'A（条件具备）', sources: ['Marr 2013', 'Chapman 2013'] }], sources: ['Marr 2013', 'Chapman 2013'], notes: '入口可提模板（executor∈actors；flows 带 unit；conditions 注册 true；applies_if.years 含 1954；无在行 clause 指向）。' },
    { id: 'policy.20c.drv1954.general-election', domain: 'membership', name: '统一选举—1956 协商/监督（1954 方向）', executors: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.france'], forum: ['venue.20c.drv1954.geneva'], vetoes: ['南越/吴庭艳/条件性', '美国/条件性'], clauses: ['以日内瓦统一选举（1956）/协商/监督/分界—劳动党/越盟/法/南越/中苏美（条件性）；1956 选举取消（后续）；非“必然统一/选举必然”。', '承担者：南北民众/农民/天主教徒/妇女—分界/迁徙/不确定/动员（条件性）；法/越盟/南越/中苏美—谈判/监督（条件性）；评价争议。'], conditions: [F.geneva], years: [1954, 1958], flows: [{ register: 'drv1954_rice', value: 20, unit: RICE }], ifno: '不推进统一选举/协商：分界/冷战/南北对立延续；1956 选举取消（后续）；不写“必然统一/必然失败”。', rev: '中等：协商/选举/监督可调整；分界/南北/冷战部分不可逆；1956/1965/1975（后续）影响。', variants: ['1954 统一选举方向（入口）', '1956 选举（后续）', '1956 取消/1965/1975（后续/条件性）'], cross: [{ context: '1954 统一选举—法/越盟/南越/中苏美', outcome: '统一选举（1956）/协商/监督（条件性）；南北民众/天主教徒/农民承担/迁徙；南越/美国抵制；评价争议。', outcome_class: 'A（条件具备）', sources: ['日内瓦文件 1954', 'Chapman 2013'] }], sources: ['日内瓦文件 1954', 'Chapman 2013', 'Nguyen 2012'], notes: '入口可提模板（executor∈actors；flows 带 unit；conditions 注册 true；applies_if.years 含 1954；无在行 clause 指向）。' },
    { id: 'policy.20c.drv1954.south-land', domain: 'land', name: '南越土地/安置—反共/国家建设（1954 方向）', executors: ['actor.20c.drv1954.south'], forum: ['venue.20c.drv1954.hanoi'], vetoes: ['越盟/劳动党/条件性', '地主/农民/条件性'], clauses: ['以南越国家/土地/安置/反共—保大/吴庭艳/天主教/地主/美国（条件性）；1955 公投/1956 选举（后续）；非“单一/傀儡/已完成”。', '承担者：农民/佃农/天主教徒/南迁者—土地/安置/负担（条件性）；地主/城市/美国—支持/条件性；评价争议。'], conditions: [F.south], years: [1954, 1960], flows: [{ register: 'drv1954_rice', value: 15, unit: RICE }], ifno: '不推进南越土地/安置/国家建设：农民/佃农/天主教徒/南迁者生计困难；越盟影响；不写“必然失败/必然成功”。', rev: '中等：土地/安置/反共可调整；南北/冷战/土地部分不可逆；1955/1956/1965（后续）影响。', variants: ['1954 南越土地/安置（入口）', '1955 公投（后续）', '1956 选举/1965（后续/条件性）'], cross: [{ context: '1954 南越土地/安置—吴庭艳/天主教/农民', outcome: '土地/安置/反共（条件性）；农民/天主教徒/南迁者参与/承担；越盟/地主对抗；评价争议。', outcome_class: 'A（条件具备）', sources: ['Chapman 2013', 'Taylor 2013'] }], sources: ['Chapman 2013', 'Taylor 2013'], notes: '入口可提模板（executor∈actors；flows 带 unit；conditions 注册 true；applies_if.years 含 1954；无在行 clause 指向）。' },
  ],
  clauses: [{ id: 'clause.20c.drv1954.ceasefire-framework', policyRef: 'policy.20c.drv1954.ceasefire-framework', executors: ['actor.20c.drv1954.france'], program: ['program.20c.drv1954.geneva-order'], executor: 'actor.20c.drv1954.france', requires: [F.geneva], flows: [{ register: 'drv1954_rice', value: 5, unit: RICE }], text: '1954 日内瓦停火/分界/统一选举框架在行：法/越盟/南越/中苏美；停火/临时分界/选举/撤出；农民/天主教徒/妇女承担/迁徙；非“和平必然/分界永久/西方恩赐”。' }],
  obligations: [{ id: 'obligation.20c.drv1954.elections', instance: 'relation.20c.drv1954.geneva', type: '停火/分界/统一选举/监督—法/越盟/南越/中苏美—民众', terms: '法/越盟/南越/中苏美—停火/分界/统一选举（1956）/监督（条件性）；农民/天主教徒/妇女/山地社群—分界/迁徙/不确定（条件性）；非“已完成/单一”。', executor: 'actor.20c.drv1954.drv', requires: [F.geneva], flows: [{ register: 'drv1954_rice', value: 10, unit: RICE }], consequence: '拖欠/逃避→分界/冷战/对立/迁徙问题延续；条件性；无固定数值。', notes: '义务：日内瓦停火/统一选举；非“已完成/单一”；1954 内即具。' }],
  outcomes: [{ id: 'outcome.20c.drv1954.geneva', textConcise: '1954 奠边府/日内瓦/停火/分界—劳动党/越盟/法/南越/中苏美；土改/减租—农民/佃农/天主教徒承担；代价并写；非“和平必然/分界永久/单一解放”。', textExplicit: '1954.5 奠边府；1954.7 日内瓦停火/临时分界/统一选举（1956）；劳动党/越盟/胡志明—土改/减租/动员；法国/法军—撤出/谈判；南越/保大/吴庭艳（1954.6 回国）—国家/反共/土地；农民/佃农/妇女/天主教徒/山地社群—土地/迁徙/代价；中苏美—援助/冷战；1956/1965/1975 为后续；不是“和平必然/分界永久/南方=单一/北方=单一/农民被动/单一罪责”。', orders: ['法/越盟/南越/中苏美—日内瓦/停火/分界'], executes: ['劳动党/越盟/法/南越/农民/天主教徒（条件性）'], bears: ['农民/佃农/妇女/天主教徒/山地社群/城市贫民/南迁者/北迁者'], harms: ['战争/停火/分界—伤亡/迁徙/家庭分离/不确定（简略可切具体）', '土改/减租/租佃—地主/农民/天主教徒代价/抵抗（条件性）', '冷战/援助/安全—负担/压制/不确定（条件性）', '评价争议；不写“单一/无暴力/血腥奇观”'], basis: '1954 奠边府/日内瓦/停火/分界/土改等无单一确数；伤亡/迁徙/土地统计有争议；本席不写精确数字；以示意/估算标注。', sources: ['日内瓦文件 1954', 'Marr 2013', 'Duiker 2000', 'Chapman 2013', 'Taylor 2013'], counted: ['法/越盟/南越/中苏美—停火/分界/选举/谈判（条件性）', '劳动党/越盟—土改/动员（条件性）'], uncounted: ['农民/佃农/妇女/天主教徒/山地社群/城市贫民—土地/迁徙/负担/代价', '战争/分裂/被排除者'], contest: '1954 日内瓦/分界/土改/吴庭艳/美国/中苏有争议；不同史料立场不同；本席不写单一结论/精确数字。', memory: '日内瓦文件 1954/FRUS/越南劳动党文献/报刊/回忆录/后世研究（Marr、Duiker、Chapman、Taylor、Nguyen）记 1954 奠边府/日内瓦/土改/分界；农民/妇女/天主教徒/山地社群的经历多经他者记录。' }],
  facts: [
    { id: F.dien, domain: '奠边府—法军失败（1954.5）', aspect: '合', statement: '1954.5 奠边府—法军/远征军/空军/空降/包围/失败；越盟/武元甲/中国/苏联援助；日内瓦谈判（条件性）；非“单一军事偶然/单一英雄”。', evidence: 'Marr 2013；Duiker 2000。', carrier: ['actor.20c.drv1954.france', 'actor.20c.drv1954.drv'], constraint: '1954 即具；日内瓦/1956/1965/1975 为后续；条件性/争议。', trend: 'worsening', sources: ['Marr 2013', 'Duiker 2000'] },
    { id: F.geneva, domain: '日内瓦协议—停火/临时分界/统一选举（1954.7）', aspect: '合', statement: '1954.7 日内瓦—停火/临时分界/统一选举（1956）/法军撤出；法/越盟/南越/越南国/中苏美英；南越/美国立场；非“和平必然/分界永久/西方恩赐”。', evidence: '日内瓦会议文件 1954；FRUS 1952–54。', carrier: ['actor.20c.drv1954.france', 'actor.20c.drv1954.drv', 'actor.20c.drv1954.south'], constraint: '1954 即具；1956 选举/取消/1965/1975 为后续；条件性/争议。', trend: 'stable', sources: ['日内瓦文件 1954', 'Marr 2013'] },
    { id: F.drv, domain: '越南民主共和国—劳动党/越盟/政府（1954）', aspect: '合', statement: '1954 越南民主共和国—劳动党/越盟/胡志明/武元甲/范文同—土改/减租/动员/统一方向；农民/佃农/妇女/少数民族/天主教徒；非“单一铁板/已完成”。', evidence: 'Marr 2013；Duiker 2000。', carrier: ['actor.20c.drv1954.drv', 'actor.20c.drv1954.peasants'], constraint: '1954 即具；1956/1965/1975 为后续；条件性/争议。', trend: 'stable', sources: ['Marr 2013', 'Duiker 2000'] },
    { id: F.south, domain: '南越—保大/吴庭艳回国—国家/反共（1954）', aspect: '合', statement: '1954 南越—保大/阮朝遗绪/吴庭艳（1954.6 回国）/天主教/地主/城市/美国援助—国家/反共/土地/安置；1955 公投/1956 选举为后续；非“单一傀儡/腐败本质”。', evidence: 'Chapman 2013；Taylor 2013。', carrier: ['actor.20c.drv1954.south', 'actor.20c.drv1954.catholics'], constraint: '1954 即具；1955/1956/1965 为后续；条件性/争议。', trend: 'stable', sources: ['Chapman 2013', 'Taylor 2013'] },
    { id: F.land, domain: '土地/租佃/减租/土改（1953—1956）', aspect: '安', statement: '1954 土地/租佃/地租/减租/减息/土改/农会；地主/村社上层/农民/佃农/妇女/天主教徒/山地社群；土改（1953—56 后续）；多行动者/代价/争议。', evidence: 'Marr 2013；Chapman 2013。', carrier: ['actor.20c.drv1954.peasants', 'actor.20c.drv1954.drv'], constraint: '1954 即具；1955—56 土改/1956 选举为后续；条件性/争议。', trend: 'improving', sources: ['Marr 2013', 'Chapman 2013'] },
  ],
  conditions: { [F.dien]: true, [F.geneva]: true, [F.drv]: true, [F.south]: true, [F.land]: true, [F.later[0]]: false, [F.later[1]]: false, [F.later[2]]: false },
  registers: [
    { register: 'drv1954_rice', value: 1800, unit: RICE, basis: '1954 稻米产量示意；估算口径' },
    { register: 'drv1954_land', value: 0, unit: LAND, basis: '1954 土改/耕地面积示意；入口 0；估算口径' },
    { register: 'drv1954_movements', value: 0, unit: MOV, basis: '1968 全球抗议/参与示意；入口 0；估算口径' },
  ],
  flows: [{ register: 'drv1954_rice', value: 8, unit: RICE, requires: [F.geneva], startYear: 1955, endYear: 1960, note: '1955—59 稻米年度流量；条件性；试点估算，待校准。' }],
  events: [{
    id: 'event.20c.drv1954.geneva-accords', name: '1954 日内瓦协议—停火/分界/统一选举', summary: '1954.7 日内瓦会议—停火/临时分界/统一选举（1956）/法军撤出；法/越盟/南越/越南国/中苏美英；选择：落实停火/分界/选举，或继续战争/分界军管；承担者：农民/天主教徒/妇女/山地社群/南北民众；不写“和平必然/西方恩赐”。',
    appears: [F.geneva],
    options: [
      { id: 'implement-geneva', label: '落实日内瓦—停火/临时分界/统一选举（1956）监督/协商', executor: 'actor.20c.drv1954.france', conditions: [], effects: [{ hook: 'change_register', params: { region: 'OZ-05', register: 'drv1954_rice', op: 'add', value: 20, unit: RICE } }, { hook: 'set_flag', params: { key: 'drv.event.geneva.implement', value: true } }], H: H('法/越盟/南越/中苏美—日内瓦停火/分界/选举（条件性）', '法/越盟/南越/联合委员会（条件性）', ['农民/天主教徒/妇女/山地社群/南北民众'], ['停火/分界/统一选举—不确定/迁徙/分界/冷战（条件性；简略）', '南越/美国抵制/分界/南北对立（条件性）'], '1954 落实日内瓦停火/分界/统一选举；农民/天主教徒/妇女/南北民众承担/期待；条件性；评价争议。', '1954.7 日内瓦停火/临时分界/统一选举（1956）：法/越盟/南越/中苏美；农民/天主教徒/妇女/山地社群/南北民众—分界/迁徙/不确定（条件性；简略可切具体）；南越/美国抵制/冷战；非“和平必然/分界永久/西方恩赐”。') },
      { id: 'continue-war', label: '继续战争/分界军管/拒绝选举（条件性；记录在案）', executor: 'actor.20c.drv1954.south', conditions: [], effects: [{ hook: 'set_flag', params: { key: 'drv.event.geneva.continue', value: true } }, { hook: 'change_register', params: { region: 'OZ-05', register: 'drv1954_rice', op: 'sub', value: 10, unit: RICE } }], H: H('法/南越/美国/军队—继续战争/分界（条件性）', '法/南越/美国/军队（条件性）', ['农民/天主教徒/妇女/山地社群/南北民众'], ['战争/分界延续—伤亡/迁徙/家庭分离/不确定（条件性；简略可切具体）', '压制/反共/冷战（条件性）'], '1954 继续战争/分界军管—停火/选举受阻；农民/天主教徒/妇女/南北民众承担战争/迁徙/不确定；条件性；评价争议。', '1954 继续战争/分界军管/拒绝选举：法/南越/美国/军队（条件性）；农民/天主教徒/妇女/山地社群/南北民众承受战争/迁徙/家庭分离/反共压制（条件性；简略可切具体）；冷战/援助；非“稳定必然/自由胜利/统一必然”；评价争议。') },
    ],
    defaultH: H('法/越盟/南越/中苏美—日内瓦停火/分界（条件性）', '法/越盟/南越/联合委员会（条件性）', ['农民/天主教徒/妇女/山地社群/南北民众'], ['停火/分界/统一选举未落实或走样；迁徙/不确定/战争延续（条件性；简略）', '南越/美国/冷战—有限执行（条件性）'], '1954 日内瓦停火/分界/选举未落实或走样；农民/天主教徒/妇女/南北民众承担；条件性；评价争议。', '1954 日内瓦停火/分界/统一选举未落实或走样：法/越盟/南越/中苏美（条件性）；农民/天主教徒/妇女/山地社群/南北民众承受迁徙/不确定/战争延续/冷战（条件性；简略可切具体）；非“和平必然/西方恩赐/必然统一/已完成”。'),
    evidence_refs: ['日内瓦文件 1954', 'FRUS 1952–54', 'Marr 2013', 'Chapman 2013'],
  }],
  nodes: [{
    id: 'node.20c.1968', name: '1968 全球抗议与越南战争转折（青年—反战—民权—布拉格之春—第三世界）', appears: [{ kind: 'year', op: 'gte', value: 1968 }],
    summary: '1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界—抗议/改革/镇压；越南战争转折（春节攻势/反战/停炸/巴黎谈判）；各地差异并写；冲突/骚乱简略；承担者青年/学生/工人/被殖民/少数群体/被镇压者/越南平民；不写“全球统一革命/自由胜利”。',
    precursor: ['1960s 民权/反战/青年/第三世界—1968 全球抗议/布拉格之春/越南战争转折'],
    steps: [
      { id: 'step-movements', prompt: '1968 年：青年/学生/工人/反战/民权/布拉格之春/第三世界—抗议扩大，还是秩序/冷战优先？', options: [
        { id: 'expand-movements', label: '1968 全球青年/反战/民权/工人/第三世界—扩大抗议/改革（各地差异；条件性）', executor: 'actor.20c.drv1954.global-movements', conditions: [], effects: [{ hook: 'change_register', params: { region: 'OZ-05', register: 'drv1954_movements', op: 'add', value: 30, unit: MOV } }, { hook: 'set_flag', params: { key: 'drv.node.1968.movements', value: true } }], H: H('1968 全球青年/学生/工人/反战/民权/第三世界—抗议/改革（条件性）', '青年/学生/工人/反战/民权/布拉格/第三世界（条件性）', ['青年/学生/工人/被殖民/少数群体/越南平民/被镇压者'], ['抗议/骚乱/镇压—伤亡/拘押/失学/家庭分离（条件性；简略可切具体）', '越南战争/反战/停炸/巴黎谈判—平民伤亡/迁徙/不确定（条件性；简略）', '各地差异/压制/条件性；评价争议'], '1968 全球青年/反战/民权/工人/第三世界—抗议/改革；青年/学生/工人/被殖民/少数群体/越南平民承担/参与；各地差异/镇压；条件性；评价争议。', '1968 全球青年/学生/工人/反战/民权/布拉格之春/第三世界—扩大抗议/改革（条件性）：青年/学生/工人/被殖民/少数群体/越南平民/被镇压者参与/承担骚乱/镇压/伤亡/拘押/失学/家庭分离（条件性；简略可切具体）；越南战争/反战/停炸/巴黎谈判（后续）；各地差异并写；非“全球统一革命/自由胜利/单一叙事”。') },
        { id: 'order-first-1968', label: '秩序/冷战优先—治安/镇压/继续战争（条件性）', executor: 'actor.20c.drv1954.patrons', conditions: [], effects: [{ hook: 'set_flag', params: { key: 'drv.node.1968.order', value: true } }, { hook: 'change_register', params: { region: 'OZ-05', register: 'drv1954_movements', op: 'add', value: 8, unit: MOV } }], H: H('各国当局/美国/苏联/冷战—秩序/镇压/继续战争（条件性）', '警察/军队/当局/冷战（条件性）', ['青年/学生/工人/被殖民/少数群体/越南平民/被镇压者'], ['镇压/拘押/伤亡/失学/家庭分离（条件性；简略可切具体）', '越南战争/继续战争/升级—平民伤亡/迁徙（条件性；简略）', '冷战/压制/条件性；评价争议'], '1968 秩序/冷战优先—治安/镇压/继续战争；青年/学生/工人/少数群体/越南平民承担镇压/战争代价；条件性；评价争议。', '1968 秩序/冷战优先—治安/镇压/继续战争/升级（条件性）：各国当局/美国/苏联/冷战（条件性）；青年/学生/工人/被殖民/少数群体/越南平民/被镇压者承受镇压/拘押/伤亡/失学/家庭分离/战争代价（条件性；简略可切具体）；各地差异；非“稳定必然/秩序必然/自由胜利”。') },
      ] },
      { id: 'step-vietnam', prompt: '1968 越南战争转折：停炸/巴黎谈判/反战撤出，还是继续战争/升级？', options: [
        { id: 'deescalate', label: '停炸/巴黎谈判/反战—谈判解决（1968 后续；条件性）', executor: 'actor.20c.drv1954.drv', conditions: [], effects: [{ hook: 'set_flag', params: { key: 'drv.node.1968.deescalate', value: true } }, { hook: 'change_register', params: { region: 'OZ-05', register: 'drv1954_movements', op: 'add', value: 12, unit: MOV } }], H: H('越盟/劳动党/美国/反战—停炸/巴黎谈判（条件性）', '越盟/劳动党/美国/谈判代表（条件性）', ['越南平民/士兵/青年/学生/反战者/被镇压者'], ['停炸/谈判未定—战争延续/伤亡/迁徙/家庭分离（条件性；简略）', '反战/民权/布拉格之春—镇压/拘押（条件性）', '各地差异/条件性；评价争议'], '1968 停炸/巴黎谈判/反战；越南平民/士兵/青年/反战者承担/期待；条件性；评价争议。', '1968 越南停炸/巴黎谈判/反战—谈判解决（后续；条件性）：越盟/劳动党/美国/反战（条件性）；越南平民/士兵/青年/学生/反战者/被镇压者参与/承担战争延续/伤亡/迁徙/家庭分离/镇压（条件性；简略可切具体）；各地差异；非“和平必然/自由胜利/统一必然”。') },
        { id: 'escalate-1968', label: '继续战争/升级/秩序优先（条件性）', executor: 'actor.20c.drv1954.patrons', conditions: [], effects: [{ hook: 'set_flag', params: { key: 'drv.node.1968.escalate', value: true } }], H: H('美国/南越/军队/冷战—继续战争/升级（条件性）', '美国/南越/军队（条件性）', ['越南平民/士兵/青年/学生/反战者/被镇压者'], ['战争/升级—伤亡/轰炸/迁徙/家庭分离（条件性；简略可切具体）', '反战/民权/布拉格之春—镇压/拘押（条件性）', '各地差异/条件性；评价争议'], '1968 继续战争/升级/秩序优先；越南平民/士兵/青年/反战者承受战争/镇压代价；条件性；评价争议。', '1968 继续战争/升级/秩序优先（条件性）：美国/南越/军队/冷战（条件性）；越南平民/士兵/青年/学生/反战者/被镇压者承受战争/轰炸/伤亡/迁徙/家庭分离/镇压/拘押（条件性；简略可切具体）；各地差异；非“稳定必然/秩序必然/自由胜利”。') },
      ] },
    ],
    defaultH: H('1968 全球抗议/越南战争—各方（条件性）', '青年/学生/工人/反战/民权/第三世界/越南各方（条件性）', ['青年/学生/工人/被殖民/少数群体/被镇压者/越南平民'], ['抗议/骚乱/镇压—伤亡/拘押/失学/家庭分离（条件性；简略）', '越南战争—平民伤亡/迁徙/不确定（条件性；简略）', '冷战/各地差异/条件性；评价争议'], '1968 全球抗议/越南战争未定或走样；青年/学生/工人/少数群体/越南平民承担；条件性；评价争议。', '1968 全球抗议/越南战争未定或走样：青年/学生/工人/反战/民权/第三世界/越南各方（条件性）；青年/学生/工人/被殖民/少数群体/被镇压者/越南平民承受骚乱/镇压/伤亡/拘押/失学/家庭分离/战争（条件性；简略可切具体）；冷战/各地差异；非“全球统一革命/自由胜利/稳定必然/必然”。'),
    aftermathH: H('1968 后—全球运动/越南/冷战/第三世界（条件性）', '青年/学生/工人/反战/民权/第三世界/越南各方（条件性）', ['青年/学生/工人/被殖民/少数群体/被镇压者/越南平民'], ['1968 后—抗议/改革/镇压余波；青年/学生/工人/少数群体/越南平民代价/分化（条件性；简略）', '越南战争/停炸/巴黎谈判/1975 为后续（条件性；简略）', '冷战/各地差异/条件性；评价争议'], '1968 后—全球运动/越南/冷战/第三世界余波；青年/学生/工人/少数群体/越南平民承担/期待；条件性；评价争议。', '1968 后余波：全球青年/学生/工人/反战/民权/第三世界/越南各方（条件性）；青年/学生/工人/被殖民/少数群体/被镇压者/越南平民的期待/分化/代价（条件性；简略可切具体）；冷战/各地差异/压制/条件性；非“全球统一革命/自由胜利/必然”。'),
    evidence_refs: ['1968 全球抗议/越南战争研究（Marr 2013；Taylor 2013；Nguyen 2012）', '日内瓦文件 1954'],
  }],
};
emit(DIR + drv.id + '.js', drv);
console.log('emitted drv');
