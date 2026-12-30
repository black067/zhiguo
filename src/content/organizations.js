// 选拔机制与组织架构：玩家为每个执行中的官署各选一项。
// attrs 为 -2..2 的定性刻度；具体项目权重与情境修正见 systems/org.js。
// 新增条目时只需在数据里写 unlock（由 systems/social.js 的 syncOptionUnlocks 自动发放），
// 或在国体的 unlocks 中直接放出；历史来源见 docs/research/06-organization-selection.md。
import { IDEA_MAP } from './ideas.js';
import { TECH_MAP } from './techs.js';
import { POLITY_FORMS } from './polities.js';

export const DIMENSIONS = {
  speed: { name: '速度', good: 'high' },
  quality: { name: '质量', good: 'high' },
  compliance: { name: '合规', good: 'high' },
  innovation: { name: '创新', good: 'high' },
  cost: { name: '成本', good: 'low' },
};

export const PROJECT_TYPES = {
  policy: {
    name: '政策施行',
    blurb: '把一条方略变成可执行、可核查的常设制度。重质量与合规，速度与省钱是其次。',
    weights: { speed: 0.15, quality: 0.35, compliance: 0.4, innovation: 0, cost: 0.1 },
  },
  convert: {
    name: '技术转化',
    blurb: '把纸上的原理做成稳定可用的技术。重质量与创新，容许试错，忌讳外行指挥内行。',
    weights: { speed: 0.2, quality: 0.35, compliance: 0.1, innovation: 0.35, cost: 0 },
  },
  diffuse: {
    name: '技术推广',
    blurb: '让技术走出工坊与学馆，进入生产、商路与千家万户。重速度、成本与不走样。',
    weights: { speed: 0.35, quality: 0.15, compliance: 0.25, innovation: 0, cost: 0.25 },
  },
  war: {
    name: '征伐',
    blurb: '组织一支能打仗、能补给、听号令的军队。重质量与合规，速战与省费也有分量。',
    weights: { speed: 0.25, quality: 0.35, compliance: 0.2, innovation: 0, cost: 0.2 },
  },
  colony: {
    name: '拓殖',
    blurb: '在边地建立新的定居点。重速度、成本与对边地实情的适应，仓促与贪省最易结怨。',
    weights: { speed: 0.3, quality: 0.1, compliance: 0.2, innovation: 0.15, cost: 0.25 },
  },
  reform: {
    name: '改制',
    blurb: '更改国体与根本制度。重质量、合规与速度，最忌名实不符、旧吏抵制。',
    weights: { speed: 0.15, quality: 0.35, compliance: 0.35, innovation: 0, cost: 0.15 },
  },
  integrate: {
    name: '设治',
    blurb: '把新并入的地区编入日常治理：清丈、编户、兴学、置吏。重合规、质量与成本。',
    weights: { speed: 0.15, quality: 0.25, compliance: 0.35, innovation: 0, cost: 0.25 },
  },
};

export const SELECTION_METHODS = {
  hereditary: {
    id: 'hereditary',
    name: '世袭',
    subtitle: '世卿世禄、父死子继',
    attrs: { speed: 0, quality: -1, compliance: 0, innovation: -1, cost: 0 },
    factions: { nobles: 2, commoners: -1 },
    desc: '旧族子弟自小熟悉本家事务，忠诚尚可，但才干全凭出身，锐意革新者少。用于守成与旧有事务尚稳，用于开创与考课则易流于因循。',
    prototype: '春秋世卿、欧洲贵族官职、日本武士家禄。',
    initial: true,
  },
  recommendation: {
    id: 'recommendation',
    name: '荐举',
    subtitle: '长官保举、乡里清议',
    attrs: { speed: 0, quality: 0, compliance: -1, innovation: 0, cost: 0 },
    factions: { nobles: 1, scholars: 1 },
    desc: '由长官与乡里推举“有德行、有才具”的人，重清议与保任。上手快、人情熟，识人也较近实情；但门生故旧易结党营私，考核一松便徇私滥举，名实不符。',
    prototype: '汉察举、魏晋九品中正、近世保举。',
    initial: true,
  },
  exam: {
    id: 'exam',
    name: '考试',
    subtitle: '科举、文官考试',
    attrs: { speed: -1, quality: 2, compliance: 2, innovation: -1, cost: 1 },
    factions: { scholars: 2, commoners: 1, nobles: -2 },
    desc: '以相对统一的考试选拔识字知理之人。才学与规矩最好，寒门也有出路；但读书应考耗时长，重经义轻实务，且要靠学馆与印刷供养。',
    prototype: '隋唐科举、近代文官考试制度。',
    unlock: { type: 'policy', id: 'keju' },
  },
  merit: {
    id: 'merit',
    name: '功绩',
    subtitle: '考绩升迁、军功爵',
    attrs: { speed: 1, quality: 1, compliance: 0, innovation: 1, cost: 1 },
    factions: { military: 2, commoners: -1 },
    desc: '以可验的军功、粮绩、工程实绩定升降。敢任事、出活快，是征战与急务的利器；但急功近利会驱使人榨取民力，且需要清楚的考课与监督。',
    prototype: '秦军功爵制、历代考绩、近代文官绩效制。',
    unlock: { type: 'policy', id: 'changbei' },
  },
  sortition: {
    id: 'sortition',
    name: '抽签',
    subtitle: '公民抽签、轮番任职',
    attrs: { speed: -1, quality: -2, compliance: 0, innovation: 1, cost: -1 },
    factions: { commoners: 2, nobles: -2, scholars: -1 },
    desc: '以抽签决定谁出任公职。最省钱，也最能防止权贵垄断、让平民觉得“我也有份”；但中签者未必有才，遇急难往往误事，需靠合议与轮换兜底。',
    prototype: '雅典抽签官、陪审抽签、部分城邦的轮番任职。',
    unlock: { type: 'polity', id: 'republic' },
  },
  // —— 以下据研究档案 A6、A10—A24 等条目改写 ——
  wuju: {
    id: 'wuju',
    name: '武举',
    subtitle: '骑射策论、公开考选武官',
    attrs: { speed: -1, quality: 0, compliance: 1, innovation: -1, cost: 1 },
    factions: { military: 2, commoners: 1, nobles: -1 },
    desc: '以骑射、兵器与策论公开考选武官，给军中寒门一条正途。标准清楚、规矩可循；但科场易重表演而轻实战，请托冒籍难尽绝，未必考得出统兵之才。',
    prototype: '唐长安二年（702）始设武举；清代行武乡试、会试。',
    unlock: { type: 'policy', id: 'changbei' },
  },
  sale: {
    id: 'sale',
    name: '捐纳',
    subtitle: '纳银授官、以赀入仕',
    attrs: { speed: 2, quality: -2, compliance: -2, innovation: -1, cost: 0 },
    factions: { nobles: 1, commoners: 1, scholars: -2 },
    desc: '按纳银多寡授官给衔，府库立得现款，商贾富户也可跻身仕途。然官职既成商品，买缺者必思回本，冗官、加派与司法买卖随之而来，最伤公信。',
    prototype: '法国旧制度卖官、汉灵帝卖官、明清捐纳。',
    unlock: { type: 'policy', id: 'gongshang' },
  },
  apprentice: {
    id: 'apprentice',
    name: '行会学徒',
    subtitle: '学徒—帮工—师傅，凭杰作升等',
    attrs: { speed: -1, quality: 2, compliance: 1, innovation: 0, cost: 0 },
    factions: { commoners: 2, nobles: -1 },
    desc: '学徒随师学艺，帮工游历，凭杰作与行会认可升为师傅。技艺质量有传承，同行互助也实在；但名额与师承被把持，排外、限竞争、压新法，帮工常被长久留用。',
    prototype: '欧洲中世纪手工业行会的学徒—帮工—师傅三级制。',
    unlock: { type: 'tech', id: 'fushibuji' },
  },
  monastic: {
    id: 'monastic',
    name: '修院任命',
    subtitle: '会众选举、上级任命、规约升迁',
    attrs: { speed: -1, quality: 2, compliance: 1, innovation: 1, cost: -1 },
    factions: { scholars: 2, nobles: -1 },
    desc: '会士按规约选举院长，上级任命省会长与院长，凭虔敬、德行与办事之才升迁。纪律与学识兼备、用度也省；但圈子封闭，易起教义与选举之争，久则世俗化。',
    prototype: '本笃会修院院长选举、耶稣会总会长选举与上级任命。',
    unlock: { type: 'polity', id: 'theocracy' },
  },
  patronage: {
    id: 'patronage',
    name: '分肥',
    subtitle: '胜选分官、以忠诚酬功劳',
    attrs: { speed: 2, quality: -1, compliance: -2, innovation: -1, cost: 1 },
    factions: { commoners: 1, scholars: -2, nobles: -1 },
    desc: '胜选者按助选功劳与私人忠诚分派公职，换血快、动员也猛。然官职成了酬劳，买票、吃空饷与低能冗员不绝，政策随政党轮替而中断，终须以功绩制成法。',
    prototype: '19世纪美国政党分肥制（spoils system）、纽约坦慕尼协会。',
    unlock: { type: 'polity', id: 'democratic_republic' },
  },
  election: {
    id: 'election',
    name: '选举',
    subtitle: '登记选民投票、任期轮替',
    attrs: { speed: 0, quality: 0, compliance: 1, innovation: 1, cost: 2 },
    factions: { commoners: 2, scholars: 1, nobles: -1 },
    desc: '由登记选民依政纲与声望投票选官，任期到则和平轮替。问责与合法性俱佳，也容得下新主张；但竞选耗费、金钱与煽动能左右结果，选后常须兑现短视承诺。',
    prototype: '罗马共和国执政官选举、19—20世纪议会选举。',
    unlock: { type: 'polity', id: 'constitutional_monarchy' },
  },
  exam_performance: {
    id: 'exam_performance',
    name: '考绩制',
    subtitle: '公开考试录用，在任考绩升迁',
    attrs: { speed: -1, quality: 2, compliance: 2, innovation: 0, cost: 1 },
    factions: { scholars: 2, commoners: 1, nobles: -2 },
    desc: '公开竞争考试录用，再以在任考绩定升降，兼取才学与实绩。程序较公、能员得进；但考绩易注水，繁文与排队伤效率，久之也会养成疏于实务的精英圈。',
    prototype: '科举加考课、英国1854年文官报告后的公开竞争考试、美国1883年《彭德尔顿法》。',
    unlock: { type: 'policy', id: 'kaoke' },
  },
  contract: {
    id: 'contract',
    name: '契约雇佣',
    subtitle: '按约雇兵、价码与战力定去留',
    attrs: { speed: 2, quality: 1, compliance: -2, innovation: 2, cost: 2 },
    factions: { military: 2, commoners: -1, nobles: -1 },
    desc: '以契约雇人代征代战，价码与战力先行，随时可雇可换。扩军最快，也带来战术与组织的新意；然受雇者忠诚随价，养寇自重、临阵倒戈、战后兵变皆所常见。',
    prototype: '14—16世纪意大利城邦的condotta雇佣兵契约（condottieri）。',
    unlock: { type: 'policy', id: 'gongshang' },
  },
  age_set: {
    id: 'age_set',
    name: '年龄组',
    subtitle: '同龄成丁编组，战士逐级为长老',
    attrs: { speed: 0, quality: 1, compliance: 1, innovation: -1, cost: -1 },
    factions: { military: 2, commoners: 1, nobles: -1 },
    desc: '同龄男子经仪式成丁编组，逐级升为战士与长老，荣辱与共、号令易行。动员省而凝聚强；但好战尚武，抽走农事劳力，婚育常受头人节制，一场大败便可能动摇根本。',
    prototype: '东非马赛人的年龄组、祖鲁王国的amabutho同龄团。',
    unlock: { type: 'polity', id: 'tribal' },
  },
  elder: {
    id: 'elder',
    name: '宗族长老',
    subtitle: '辈分德行、谱系与乡里推举',
    attrs: { speed: -1, quality: 0, compliance: 0, innovation: -2, cost: -1 },
    factions: { nobles: 2, commoners: 1 },
    desc: '由氏族长老、家族或村议事会按辈分、德行与谱系推举，靠调解与互助服人。地方认同稳、花费省；然老人守旧、门户自限，青年与外来者难有出头，继承之争一启便难收拾。',
    prototype: '易洛魁氏族母亲提名酋长、萨摩亚matai头衔授予、索马里氏族长老。',
    unlock: { type: 'polity', id: 'chiefdom' },
  },
  council_elite: {
    id: 'council_elite',
    name: '评议会选拔',
    subtitle: '抽签与选举团交替，资历与派系平衡',
    attrs: { speed: -2, quality: 1, compliance: 0, innovation: 1, cost: 0 },
    factions: { nobles: 2, scholars: 1, commoners: -2 },
    desc: '由大议会以多轮抽签与投票交替推选首脑，看重资历与派系平衡。防个人专权、少买票之弊；但程序漫长、黑箱妥协多，圈子愈收愈窄，终难听见城外的声音。',
    prototype: '威尼斯大议会1268年起选总督的抽签—选举团程序。',
    unlock: { type: 'polity', id: 'city_republic' },
  },
  equestrian: {
    id: 'equestrian',
    name: '钦命委任',
    subtitle: '君主简任近臣与能吏，事权直达御前',
    attrs: { speed: 1, quality: 0, compliance: -1, innovation: 1, cost: 0 },
    factions: { military: 1, commoners: 1, nobles: -2 },
    desc: '君主从近臣、骑士与能吏中亲自简任，绕过旧贵与成例，事权直达御前。进退一凭恩眷，行政尚称得力；然而人身依附重，君主一更便人走政息，新贵与旧族也易相攻。',
    prototype: '罗马帝国皇帝起用骑士等级出任财政官（procurator）、行省长官与禁卫军长官。',
    unlock: { type: 'policy', id: 'junxian' },
  },
  shura: {
    id: 'shura',
    name: '舒拉协商',
    subtitle: '长老与有威望者协商，众人效忠',
    attrs: { speed: 0, quality: 0, compliance: 0, innovation: -1, cost: -1 },
    factions: { scholars: 2, nobles: 1, commoners: -1 },
    desc: '由族中长老与有威望者协商推举首领，再受众人的效忠，重信仰、资历与共识。得人较众、花费也省；但圈子小而重门第，程序无定，一旦效忠分裂，便成家族与派系之争。',
    prototype: '早期哈里发：阿布·伯克尔经协商推举、奥斯曼由六人舒拉推选。',
    unlock: { type: 'polity', id: 'theocratic_empire' },
  },
  acclamation: {
    id: 'acclamation',
    name: '军事拥立',
    subtitle: '军团欢呼拥立，旧机构追认',
    attrs: { speed: 2, quality: 0, compliance: -2, innovation: 0, cost: -1 },
    factions: { military: 3, commoners: -2, nobles: -1 },
    desc: '由军团或近卫军欢呼拥立统帅，再由旧机构追认，最见于危机与乱世。应变快、军中得人；然赏赐换忠诚，兵变与皇位拍卖相续，短命之君与军阀混战几乎难免。',
    prototype: '罗马帝国皇帝的acclamatio（军团与禁卫军拥立）、三世纪危机的军人皇帝。',
    unlock: { type: 'polity', id: 'stratocracy' },
  },
  palace: {
    id: 'palace',
    name: '宫廷培养',
    subtitle: '自幼征召入内廷，习语文经典与军政',
    attrs: { speed: -1, quality: 2, compliance: 1, innovation: 0, cost: 2 },
    factions: { military: 1, commoners: 1, nobles: -2 },
    desc: '自幼征召或选入内廷，习语文、经典与军政实务，优者简任内外要职，如奥斯曼的devşirme—Enderun之制。打破旧族门第、才与忠兼具；但强征拆散人家，内廷集团久则世袭化，反能废立君主。',
    prototype: '奥斯曼帝国的devşirme征召与Enderun宫廷学校。',
    unlock: { type: 'policy', id: 'xueguan' },
  },
  ijaza: {
    id: 'ijaza',
    name: '师承许可',
    subtitle: '从师研经，由师长授予传授许可',
    attrs: { speed: -1, quality: 1, compliance: 1, innovation: -1, cost: -1 },
    factions: { scholars: 2, commoners: -1 },
    desc: '从师研习经义，由师长授予传授许可（ijaza），凭师承与学问出任法官、教席与释法者。知识传承有序，学术相对独立；但师门与学派易成垄断，拘泥教条、排挤异见，也常被政权收编。',
    prototype: '伊斯兰世界的乌理玛师承与ijaza（传授许可）制度。',
    unlock: { type: 'polity', id: 'theocratic_empire' },
  },
};

export const STRUCTURES = {
  council: {
    id: 'council',
    name: '合议',
    subtitle: '长老会、议事会、集体负责',
    attrs: { speed: -1, quality: 1, compliance: 1, innovation: 1, cost: 1 },
    factions: { scholars: 1 },
    desc: '数人合议、共同署名。考虑周全、质疑充分，适合改制、盟约与涉及多方利益的事务；但议而不决会拖慢进度，也给了派系讨价还价的空间。',
    prototype: '罗马元老院、城邦议事会、部落长老会、合议制官署。',
    initial: true,
  },
  taskforce: {
    id: 'taskforce',
    name: '专责',
    subtitle: '专差、临时委员会、项目小组',
    attrs: { speed: 2, quality: 0, compliance: -1, innovation: 2, cost: 1 },
    factions: { military: 1 },
    desc: '为一事设一队，专差专权，事毕即撤。起步快、敢试新法，最适合技术转化与应急开拓；但缺少常设监督与文书沉淀，人走政息，容易留下烂摊子。',
    prototype: '幕府专差、临时委员会、近现代项目小组。',
    initial: true,
  },
  bureaucracy: {
    id: 'bureaucracy',
    name: '科层',
    subtitle: '分层官署、文书簿籍、上下相承',
    attrs: { speed: -1, quality: 1, compliance: 2, innovation: -2, cost: 1 },
    factions: { scholars: 1, nobles: -1 },
    desc: '设常设官署，以文书、簿籍、层级与考课运转。最适合大规模、长期、需要一致性的政策施行、设治与推广；但起步慢、耗钱，层级一多便压制新想法，缺簿籍与识字的部族强行套用只会画虎不成。',
    prototype: '秦汉官僚制、罗马帝国官署、近代文官体系。',
    unlock: { type: 'policy', id: 'kaoke' },
  },
  franchise: {
    id: 'franchise',
    name: '包干',
    subtitle: '包税、承包、特许经营',
    attrs: { speed: 2, quality: -1, compliance: -2, innovation: 0, cost: -1 },
    factions: { nobles: 1, commoners: -1, scholars: -1 },
    desc: '把事包给承包者，按额上缴，余者归己。最省府库、推进最快，适合商路、拓殖等可用钱结算的事；但包干者会为了自己的收益扭曲政策、盘剥小民，用于赈济、常平、考课几乎必然走样。',
    prototype: '罗马包税商、法国包税制、英国与荷兰特许公司、明清包揽。',
    unlock: { type: 'policy', id: 'gongshang' },
  },
  // —— 以下据研究档案 B5—B18 等条目改写 ——
  guild: {
    id: 'guild',
    name: '行会',
    subtitle: '同业结社、行规自治、学徒与质量',
    attrs: { speed: -1, quality: 2, compliance: 1, innovation: 0, cost: 0 },
    factions: { commoners: 2, nobles: -1 },
    desc: '由同业师傅与商人结社自治，议定行规、价格、学徒年限与质量成色，兼办互助与祭祀。手艺与信誉因此有保证；但既得垄断便排外、压新法、抬价，成员日少而积弊日深。',
    prototype: '欧洲商人、手工业行会与奥斯曼lonca（行会）。',
    unlock: { type: 'policy', id: 'gongshang' },
  },
  order: {
    id: 'order',
    name: '教团',
    subtitle: '修会规约、选举咨议、省区服从中央',
    attrs: { speed: -1, quality: 2, compliance: 2, innovation: 1, cost: 0 },
    factions: { scholars: 2, commoners: 1, nobles: -1 },
    desc: '以院长或总会长为首，选举与咨议并行，省区服从中央，会士以神誓、规约与调任相连。教育、传教与产业皆能经营，纪律严明；但易世俗化、起教产与派系之争，触怒王权便遭驱逐解散。',
    prototype: '本笃会修院、耶稣会（省区—总会—学院）等宗教修会。',
    unlock: { type: 'polity', id: 'theocracy' },
  },
  barracks: {
    id: 'barracks',
    name: '营制',
    subtitle: '层级统兵、日常操练、近卫直隶',
    attrs: { speed: 1, quality: 2, compliance: 0, innovation: 0, cost: 2 },
    factions: { military: 3, commoners: -1, nobles: -1 },
    desc: '以军团—大队—百人队或禁卫—营伍的层级统兵，号令一统，操练与军纪日常化，近卫直隶君主。战力与反应最好；但军费沉重，将帅久握兵柄便易拥立废立，吃空饷与军阀化随之。',
    prototype: '罗马军团、奥斯曼禁卫军（Janissary）、明清营兵等。',
    unlock: { type: 'policy', id: 'changbei' },
  },
  court: {
    id: 'court',
    name: '宫廷',
    subtitle: '近侍家臣、家计与国用不分',
    attrs: { speed: 2, quality: 0, compliance: -1, innovation: 0, cost: 0 },
    factions: { nobles: 1, military: 1, commoners: -1 },
    desc: '君主与近侍、宫相、家臣共理国事，家计与国用不分，侍从兼掌财政、田产与禁军。旨意传达最快、最贴君主心意；但宠臣专权、宫闱干政，公私混同，一朝易主便人亡政息。',
    prototype: '墨洛温与加洛林的宫廷（宫相、seneschal）、奥斯曼内廷。',
    unlock: { type: 'polity', id: 'monarchy' },
  },
  manor: {
    id: 'manor',
    name: '庄园',
    subtitle: '封授田土、管家与庄园法庭',
    attrs: { speed: -2, quality: 0, compliance: 0, innovation: -1, cost: -2 },
    factions: { nobles: 3, commoners: -2, military: 1 },
    desc: '把土地、农奴劳役、庄园法庭与军事义务一并封授领主或管家，租税出自庄田，纠纷断于庄头。几乎不费府库，地方也认旧主；但领主坐大、私战不休，农奴逃亡、市场分割，中央号令难出都门。',
    prototype: '欧洲庄园制（领主—管家—庄园法庭）、伊斯兰的iqta封授。',
    unlock: { type: 'polity', id: 'feudal' },
  },
  league: {
    id: 'league',
    name: '联盟',
    subtitle: '各邦代表、一致同意、轮流主持',
    attrs: { speed: -2, quality: 0, compliance: -1, innovation: -1, cost: -2 },
    factions: { nobles: 1, commoners: 1 },
    desc: '各邦各派代表，按训令议事，重大事项须一致同意，轮流主持、共筹防务与外交。成员自主、用度也省；但议而不决，弱小者可否决，强国常推诿，共同防务与财政最易落空。',
    prototype: '瑞士邦联的Tagsatzung、荷兰联省的States General。',
    unlock: { type: 'polity', id: 'confederation' },
  },
  academy: {
    id: 'academy',
    name: '学馆',
    subtitle: '学者自治、讲学考试、经籍研习',
    attrs: { speed: -1, quality: 1, compliance: 1, innovation: 2, cost: 0 },
    factions: { scholars: 3, commoners: 1, nobles: -1 },
    desc: '学者或山长主持讲学、考试与经籍研习，靠学位、资助与声誉维持，师生自治、评议相参。学问与人才由此而出，新说也易萌发；但师门易成门阀，教条化、文凭主义与官学化常随资助而来。',
    prototype: '博洛尼亚大学、那烂陀寺、中国书院（白鹿洞、岳麓等）。',
    unlock: { type: 'policy', id: 'xueguan' },
  },
  company: {
    id: 'company',
    name: '特许公司',
    subtitle: '股东集资、特许状、总督与商站',
    attrs: { speed: 2, quality: 1, compliance: -2, innovation: 2, cost: 2 },
    factions: { military: 1, nobles: 1, commoners: -2 },
    desc: '由君主颁给特许状，股东集资、董事会决策，总督与商站网络经营贸易、军队与殖民行政。扩张快、敢冒险、自筹军费；但以营利为纲，掠夺、私人军队与代理人失控频生，股东短视，终难脱治理失灵。',
    prototype: '荷兰东印度公司（VOC，1602）、英国东印度公司（EIC，1600）。',
    unlock: { type: 'tech', id: 'yuanhang' },
  },
  censorate: {
    id: 'censorate',
    name: '监察',
    subtitle: '单线禀报、巡察稽核、风闻纠弹',
    attrs: { speed: 0, quality: 1, compliance: 2, innovation: -1, cost: 1 },
    factions: { scholars: 2, nobles: -1 },
    desc: '专设御史、给事中、巡按或目付，单线禀报最高权力，巡察稽核、风闻纠弹，不受地方与长官节掣。最能揭弊振纲；但风闻易成诬枉，监察权重则党同伐异，自身也难免被收买与灯下黑。',
    prototype: '明代都察院、六科给事中与巡按；德川幕府的目付（metsuke）。',
    unlock: { type: 'policy', id: 'kaoke' },
  },
  tribunal: {
    id: 'tribunal',
    name: '法庭',
    subtitle: '陪审评议、公开审理、依律裁断',
    attrs: { speed: 0, quality: 1, compliance: 2, innovation: 0, cost: 0 },
    factions: { commoners: 2, scholars: 1, nobles: -1 },
    desc: '由乡里陪审、巡回法官或教法判官依证据与律令裁断，公开审理，允许回避与上诉，同行评议约束专断。裁判较可信、也护得住小民；但陪审易流于形式，地方偏见、屈从权势与拖延讼累仍难尽免。',
    prototype: '英格兰大陪审（1166年《克拉伦登诏令》）、雅典陪审法庭、伊斯兰qadi。',
    unlock: { type: 'policy', id: 'shutongwen' },
  },
  assembly: {
    id: 'assembly',
    name: '公民大会',
    subtitle: '多数表决、议事会预议程、抽签执行',
    attrs: { speed: 0, quality: 0, compliance: 0, innovation: 2, cost: 0 },
    factions: { commoners: 3, nobles: -2 },
    desc: '公民大会多数表决，议事会预排议程，抽签官员与陪审团分头执行，定期公开审计。参与广、程序新、问责也直接；但易受煽动而反复，精英可在幕后操纵，执行常拖沓无力。',
    prototype: '雅典公民大会（ekklesia）、五百人议事会、抽签执政官与陪审团。',
    unlock: { type: 'polity', id: 'democracy' },
  },
  post: {
    id: 'post',
    name: '邮传',
    subtitle: '驿路换马、凭牌符与驿册调度',
    attrs: { speed: 2, quality: 0, compliance: 0, innovation: 0, cost: 2 },
    factions: { military: 1, commoners: -1 },
    desc: '沿固定驿路设站换马，凭牌符与驿册调度，递送公文、接待使节、传达军令。消息往来最速，边情也能上达；但驿户徭役沉重而逃亡，私用驿马与公文积压不绝，偏远之处终难通畅。',
    prototype: '波斯御道、罗马cursus publicus、蒙古yam、印加chasqui驿道。',
    unlock: { type: 'policy', id: 'junxian' },
  },
};

export const INITIAL_OPTIONS = {
  selections: ['hereditary', 'recommendation'],
  structures: ['council', 'taskforce'],
};

export const ORG_FACTION_NAMES = {
  nobles: '贵胄',
  commoners: '平民',
  scholars: '士人',
  military: '军旅',
};

export function describeUnlock(unlock) {
  if (!unlock) return '初始可用';
  if (unlock.label) return `${unlock.label}后解锁`;
  if (unlock.type === 'policy') {
    const node = IDEA_MAP[unlock.id];
    return `${node?.name || unlock.id}在行后解锁`;
  }
  if (unlock.type === 'culture') {
    const node = IDEA_MAP[unlock.id];
    return `文教“${node?.name || unlock.id}”在行后解锁`;
  }
  if (unlock.type === 'polity') {
    if (unlock.id === 'tribal') return '部落旧制仍在时解锁';
    const form = POLITY_FORMS[unlock.id];
    return form ? `改制为${form.name}后解锁` : '改制后解锁';
  }
  if (unlock.type === 'tech') {
    const tech = TECH_MAP[unlock.id];
    return `研习科技“${tech?.name || unlock.id}”后解锁`;
  }
  return '条件解锁';
}
