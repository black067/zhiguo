// v8 W1 内容包清册（area / dossier / seat 三类）。
// 说明：区域包由 writers 写到 `packs/areas/oz-XX.js`（ESM，export const AREA_PACK + default）；
// 本文件只登记“期望有哪些文件”，不写内容。加载器对缺失/语法错/校验失败给出可读报告，不静默吞。

export const AREA_IDS = Object.freeze([
  'OZ-01', 'OZ-02', 'OZ-03', 'OZ-04', 'OZ-05', 'OZ-06', 'OZ-07', 'OZ-08', 'OZ-09', 'OZ-10', 'OZ-11', 'OZ-12', 'OZ-13',
]);

/** 操作区 → 区域包文件名（相对 packs/areas/） */
export const AREA_PACK_FILES = Object.freeze(Object.fromEntries(AREA_IDS.map((id) => [id, `oz-${id.slice(3)}.js`])));

export const BAND_IDS = Object.freeze(['B0', 'B1', 'B2', 'B3', 'B4', 'B5']);

/** 契约字段（camelCase 为准；snake_case 别名由 area-pack.js 归一化） */
export const AREA_PACK_FIELDS = Object.freeze(['id', 'name', 'overview', 'sources', 'networkNodeRefs', 'coverageNote', 'cells', 'gaps', 'notes']);

/** 区域包中允许出现的 cell 字段（其他字段报 warning，不阻断；见 E-PACK-W01） */
export const AREA_CELL_FIELDS = Object.freeze([
  'bandId', 'id', 'title', 'years', 'status', 'playable', 'summary',
  'activeConditions', 'forbiddenConcepts', 'positiveExamples', 'composite',
  'transitionConditions', 'sources', 'gap', 'gaps', 'note', 'notes', 'networkLinks',
]);

/** seat/dossier 内容包文件名：W2 试点 seat（writers 产出在 packs/seats/<seatId>.js；缺失报 missing，不阻断） */
export const W2_REQUIRED_SEAT_IDS = Object.freeze([
  'seat.east-asia-core.qin-han',
  'seat.inner-asia.mongol-empire',
  'seat.northeast-asia.joseon',
  'seat.west-asia-north-africa.umayyad-abbasid',
  'seat.europe-mediterranean.prussia-germany',
  'seat.andes-south-america.inca',
  'seat.australia-melanesia.aboriginal-australia',
]);
export const W2_OPTIONAL_SEAT_IDS = Object.freeze([
  'seat.northeast-asia.meiji',
  'seat.south-asia.mughal',
  'seat.sub-saharan-africa.asante',
]);
export const W2_PILOT_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W2_OPTIONAL_SEAT_IDS]);

/**
 * W3 批次 12 个新主名单席位（W2 可选的 meiji / mughal 在此转正为 W3 必做）。
 * 文件约定同 W2：`packs/seats/<seatId>.js`；缺失只报 missing，不阻断。
 */
export const W3_SEAT_IDS = Object.freeze([
  'seat.east-asia-core.tang-song',
  'seat.east-asia-core.ming-qing',
  'seat.northeast-asia.tokugawa',
  'seat.south-asia.mughal',
  'seat.europe-mediterranean.rome',
  'seat.europe-mediterranean.byzantium',
  'seat.north-america.iroquois',
  'seat.mesoamerica.aztec',
  'seat.polynesia-micronesia.tonga',
  'seat.west-asia-north-africa.ottoman',
  'seat.europe-mediterranean.dutch-republic',
  'seat.northeast-asia.meiji',
]);
/** W3 必做 = W2 必选 7 + W3 新 12 = 19 席（`--require-seats` / `coverage --strict-seats` 的 required 口径） */
export const W3_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS]);
/** W3 可选（W2 可选但不在 W3 必做里的：阿散蒂；已落盘） */
export const W3_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id)));

/**
 * W4 批次 16 个新主名单席位（再合计 36/120）。文件约定同前：`packs/seats/<seatId>.js`；缺失只报 missing。
 * 多入局年席一包选一个 canonical entryYear（shang-zhou -1250|-1046、yamato 538|710、mesopotamia -3200|-1792|-934、
 * mali-songhai 1235|1464、england-britain 1066|1215|1688、france 987|1661|1789、russia 882|1547|1700、safavid-qajar 1501|1789）。
 */
export const W4_SEAT_IDS = Object.freeze([
  'seat.east-asia-core.shang-zhou',
  'seat.east-asia-core.late-qing',
  'seat.northeast-asia.yamato-ritsuryo-heian',
  'seat.inner-asia.ganden-phodrang',
  'seat.west-asia-north-africa.ancient-egypt',
  'seat.west-asia-north-africa.mesopotamia',
  'seat.europe-mediterranean.greek-poleis',
  'seat.southeast-asia.malacca',
  'seat.sub-saharan-africa.mali-songhai',
  'seat.sub-saharan-africa.zulu',
  'seat.north-america.haitian-revolution',
  'seat.mesoamerica.maya-classic',
  'seat.europe-mediterranean.england-britain',
  'seat.europe-mediterranean.france',
  'seat.europe-mediterranean.russia',
  'seat.west-asia-north-africa.safavid-qajar',
]);
/** W4 必做 = W4 新 16 + W3 新 12 + W2 必选 7 = 35 席（`--require-seats` / `coverage --strict-seats` 的 required 口径） */
export const W4_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS]);
/** W4 可选（W2 可选、不在 W3/W4 必做里的：阿散蒂；已落盘） */
export const W4_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id) && !W4_SEAT_IDS.includes(id)));

/**
 * W5 批次 20 个新席位（19 个主名单 + 同批 `元`；再合计 56/120）。文件约定同前：`packs/seats/<seatId>.js`；缺失只报 missing。
 * 多入局年席一包选一个 canonical entryYear（xiongnu-turks -209|552、vedic-states-maurya -600|-322、british-india 1757|1858、
 * kush-aksum -800|1、cape-colony 1652|1806、hawaii 1600|1795、iranian-empire -550|224、maritime-srivijaya-majapahit 700|1293、
 * dutch-east-indies 1602|1800）；其余单年（liangzhu-longshan -3000、northern-wei 386、tibet 600、yuan 1271、harappa -2600、
 * chola 850、angkor 802、ethiopia 1270、great-zimbabwe 1050、mamluk 1250、iberia 1492）。
 */
export const W5_SEAT_IDS = Object.freeze([
  'seat.east-asia-core.liangzhu-longshan',
  'seat.inner-asia.xiongnu-turks',
  'seat.inner-asia.northern-wei',
  'seat.inner-asia.tibet',
  'seat.east-asia-core.yuan',
  'seat.south-asia.harappa',
  'seat.south-asia.vedic-states-maurya',
  'seat.south-asia.chola',
  'seat.south-asia.british-india',
  'seat.southeast-asia.angkor',
  'seat.sub-saharan-africa.kush-aksum',
  'seat.sub-saharan-africa.ethiopia',
  'seat.sub-saharan-africa.great-zimbabwe',
  'seat.sub-saharan-africa.cape-colony',
  'seat.polynesia-micronesia.hawaii',
  'seat.west-asia-north-africa.iranian-empire',
  'seat.west-asia-north-africa.mamluk',
  'seat.europe-mediterranean.iberia',
  'seat.southeast-asia.maritime-srivijaya-majapahit',
  'seat.southeast-asia.dutch-east-indies',
]);
/** W5 必做 = W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20 = 55 席（`--require-seats` / `coverage --strict-seats` 的 required 口径） */
export const W5_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS]);
/** W5 可选（W2 可选、不在 W3/W4/W5 必做里的：阿散蒂；已落盘） */
export const W5_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id) && !W4_SEAT_IDS.includes(id) && !W5_SEAT_IDS.includes(id)));

/**
 * W6 批次 24 个新席位（9 个剩余主名单收尾 + 15 个同批；再合计 80/120 = 64 主名单 + 16 同批）。文件约定同前：`packs/seats/<seatId>.js`；缺失只报 missing。
 * 多入局年席本批只取 canonical 一个入局年：liao-jin 907|1115 → 907、british-north-america-usa 1607|1776|1789 → 1607、brazil 1500|1822 → 1500、
 * frankish-carolingian 481|800 → 481；其余单年（taiping 1851、goryeo 918、kamakura-muromachi 1185、timurid 1370、uyghur 744、dai-viet 1010、
 * ayutthaya 1351、delhi-sultanate 1206、seljuk 1037、morocco 1070、hittite -1650、swahili-city-states 950、caral -2600、maori 1300、kongo 1390、
 * cahokia 1050、new-spain 1521、mexico-republic 1821、spanish-peru 1533、venice 697）。
 */
export const W6_SEAT_IDS = Object.freeze([
  'seat.east-asia-core.taiping',
  'seat.northeast-asia.goryeo',
  'seat.northeast-asia.kamakura-muromachi',
  'seat.inner-asia.liao-jin',
  'seat.inner-asia.timurid',
  'seat.inner-asia.uyghur',
  'seat.southeast-asia.dai-viet',
  'seat.southeast-asia.ayutthaya',
  'seat.south-asia.delhi-sultanate',
  'seat.west-asia-north-africa.seljuk',
  'seat.west-asia-north-africa.morocco',
  'seat.west-asia-north-africa.hittite',
  'seat.sub-saharan-africa.swahili-city-states',
  'seat.andes-south-america.caral',
  'seat.polynesia-micronesia.maori',
  'seat.north-america.british-north-america-usa',
  'seat.sub-saharan-africa.kongo',
  'seat.north-america.cahokia',
  'seat.mesoamerica.new-spain',
  'seat.mesoamerica.mexico-republic',
  'seat.andes-south-america.spanish-peru',
  'seat.andes-south-america.brazil',
  'seat.europe-mediterranean.frankish-carolingian',
  'seat.europe-mediterranean.venice',
]);
/** W6 必做 = W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20 + W6 新 24 = 79 席（`--require-seats` / `coverage --strict-seats` 的 required 口径） */
export const W6_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS]);
/** W6 可选（W2 可选、不在 W3/W4/W5/W6 必做里的：阿散蒂；已落盘） */
export const W6_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id) && !W4_SEAT_IDS.includes(id) && !W5_SEAT_IDS.includes(id) && !W6_SEAT_IDS.includes(id)));

/**
 * W7 批次 20 个同批席位（canonical 100/120；仅取 canonical 一个 entryYear：silla -57、ryukyu 1429、dzungar-kazakh 1635、
 * silk-road-oasis -200、gupta 320、vijayanagara 1336、maratha 1674、mysore 1761、champa 192、spanish-philippines 1565、
 * benin 1440、kanem-bornu 800、olmec -1200、teotihuacan -100、mapuche 1700、poland-lithuania 1569、habsburg-austria 1526、
 * minoan-mycenaean -1600、carthage -814、british-canada 1763）。文件约定同前：`packs/seats/<seatId>.js`；缺失只报 missing。
 */
export const W7_SEAT_IDS = Object.freeze([
  'seat.northeast-asia.three-kingdoms-silla',
  'seat.northeast-asia.ryukyu',
  'seat.inner-asia.dzungar-kazakh',
  'seat.inner-asia.silk-road-oasis',
  'seat.south-asia.gupta',
  'seat.south-asia.vijayanagara',
  'seat.south-asia.maratha',
  'seat.south-asia.mysore',
  'seat.southeast-asia.champa',
  'seat.southeast-asia.spanish-philippines',
  'seat.sub-saharan-africa.benin',
  'seat.sub-saharan-africa.kanem-bornu',
  'seat.mesoamerica.olmec',
  'seat.mesoamerica.teotihuacan',
  'seat.andes-south-america.mapuche',
  'seat.europe-mediterranean.poland-lithuania',
  'seat.europe-mediterranean.habsburg-austria',
  'seat.europe-mediterranean.minoan-mycenaean',
  'seat.europe-mediterranean.carthage',
  'seat.north-america.british-canada',
]);
/** W7 必做 = W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20 + W6 新 24 + W7 新 20 = 99 席（`--require-seats` / `coverage --strict-seats` 的 required 口径；20c 扩展不计入） */
export const W7_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS]);
/** W7 可选（W2 可选、不在 W3–W7 必做里的：阿散蒂；已落盘） */
export const W7_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id) && !W4_SEAT_IDS.includes(id) && !W5_SEAT_IDS.includes(id) && !W6_SEAT_IDS.includes(id) && !W7_SEAT_IDS.includes(id)));

/**
 * W8 批次 20 个同批席位（canonical 收尾 120/120；仅取 canonical 一个 entryYear：pagan-konbaung 1044|1752→1044、postclassic-maya 1000、
 * chavin -900、tiwanaku-wari 500、lapita-new-guinea -1500、seleucid-ptolemaic -305、muhammad-ali-egypt 1805、australia-colony 1788|1830→1788、
 * rapa-nui 1200、nan-madol-yap 1200、dahomey 1600、sokoto 1804、pueblo-chaco 850、plains-horse-culture 1700、hopewell-adena -200、
 * northwest-coast 1700、tecumseh-confederacy 1808、la-plata-argentina 1810、jesuit-guarani 1609、samoa 1800）。
 */
export const W8_SEAT_IDS = Object.freeze([
  'seat.southeast-asia.pagan-konbaung',
  'seat.mesoamerica.postclassic-maya',
  'seat.andes-south-america.chavin',
  'seat.andes-south-america.tiwanaku-wari',
  'seat.australia-melanesia.lapita-new-guinea',
  'seat.west-asia-north-africa.seleucid-ptolemaic',
  'seat.west-asia-north-africa.muhammad-ali-egypt',
  'seat.australia-melanesia.australia-colony',
  'seat.polynesia-micronesia.rapa-nui',
  'seat.polynesia-micronesia.nan-madol-yap',
  'seat.sub-saharan-africa.dahomey',
  'seat.sub-saharan-africa.sokoto',
  'seat.north-america.pueblo-chaco',
  'seat.north-america.plains-horse-culture',
  'seat.north-america.hopewell-adena',
  'seat.north-america.northwest-coast',
  'seat.north-america.tecumseh-confederacy',
  'seat.andes-south-america.la-plata-argentina',
  'seat.andes-south-america.jesuit-guarani',
  'seat.polynesia-micronesia.samoa',
]);
/** W8 必做 = W2 必选 7 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 + W8 20 = 119 席（`--require-seats` / `coverage --strict-seats` 口径；20c 扩展不计入；canonical 共 120 = 119 必做 + asante 可选） */
export const W8_REQUIRED_SEAT_IDS = Object.freeze([...W2_REQUIRED_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS, ...W8_SEAT_IDS]);
/** W8 可选（W2 可选、不在 W3–W8 必做里的：阿散蒂；已落盘） */
export const W8_OPTIONAL_SEAT_IDS = Object.freeze(W2_OPTIONAL_SEAT_IDS.filter((id) => !W3_SEAT_IDS.includes(id) && !W4_SEAT_IDS.includes(id) && !W5_SEAT_IDS.includes(id) && !W6_SEAT_IDS.includes(id) && !W7_SEAT_IDS.includes(id) && !W8_SEAT_IDS.includes(id)));

/** seat → 文件清册：W2 10 + W3 12 + W4 16 + W5 20 + W6 24 + W7 20 + W8 20（去重 = 120 席，canonical 全量；相对 packs/seats/）。文件缺失只报 missing。 */
export const SEAT_PACK_FILES = Object.freeze(Object.fromEntries([...new Set([...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS, ...W8_SEAT_IDS])].map((id) => [id, `${id}.js`])));

/** 全部 120 席按约定命名 seatId → 文件（W8 后 canonical 120/120 全部登记；20c 扩展席独立，不在本表） */
export const ALL_SEAT_PACK_FILES = Object.freeze(Object.fromEntries([...new Set([...W2_PILOT_SEAT_IDS, ...W3_SEAT_IDS, ...W4_SEAT_IDS, ...W5_SEAT_IDS, ...W6_SEAT_IDS, ...W7_SEAT_IDS, ...W8_SEAT_IDS])].map((id) => [id, `${id}.js`])));
// 注：canonical SEATS 的完整 120 映射由 makeAllSeatFiles(seats) 在读取 canonical 的地方构造（避免 manifest 静态依赖 canonical）。

/** dossier 文件表：W2 推荐 dossier 内嵌 seat pack；拆分时在此登记 */
export const DOSSIER_PACK_FILES = Object.freeze({});

export function areaPackFileFor(areaId) {
  return AREA_PACK_FILES[areaId] || null;
}
export function seatPackFileFor(seatId) {
  return SEAT_PACK_FILES[seatId] || null;
}
/** 由 canonical SEATS 构造全部 120 席的文件映射（seatId → `<seatId>.js`） */
export function makeAllSeatFiles(seats) {
  return Object.fromEntries((seats || []).map((s) => [s.id, `${s.id}.js`]));
}

// W10：多年入局年变体（独立于 base 120 席：SEAT_PACK_FILES 仍 120；变体见 packs/variants/manifest.js，36 个）。
// 说明：manifest.js 静态 re-export variants 清单/helper（不引入 node:*；浏览器安全）。
export {
  VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, VARIANT_BY_ID, VARIANT_BY_SEAT,
  W10_VARIANT_SEAT_IDS, VARIANT_BASE_YEARS, W10_VARIANT_CONTRACT, ENTRY_PERIOD_ANCHORS, VARIANT_BAND_ANCHORS,
  entryPeriodForYear, bandForVariantYear, getVariantSpec, getVariantSpecById, variantIdFor, variantYearsForSeat, variantIdsForSeat, loadableEntryYearsFor,
} from './variants/manifest.js';
