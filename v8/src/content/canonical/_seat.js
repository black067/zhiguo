// 席位工厂：把简短作者输入展开为 canonical 席对象（W0）。
// 原则：不改变终稿的姓名/归属/入局年/档；仅做字段展开与命名兼容（camelCase + snake_case 别名）。
import { AREA_BY_ID, AUDIT_REGION_BY_ID } from './areas.js';
import { ERA_BANDS, ENTRY_PERIODS, getBandForYear } from './timeline.js';

/** 政体/社会类型（描述性标签，不是阶段/等级/排名） */
export const TYPES = {
  chiefdom: '酋邦/早期复杂社会',
  chiefdom_ranked: '等级酋邦',
  early_state: '早期国家',
  agrarian_empire: '农业帝国',
  bureaucratic_empire: '官僚帝国',
  bureaucratic_monarchy: '官僚君主国',
  conquest_dynasty: '征服王朝',
  nomadic_empire: '游牧—部落联盟',
  pastoral_kingdom: '畜牧—王权政体',
  city_state: '城邦',
  city_state_republic: '城邦/商业共和国',
  maritime_commercial_republic: '商业共和国',
  port_polity: '港口—海权政体',
  feudal_monarchy: '封建/领主制王国',
  estate_monarchy: '等级—领主王国',
  tributary_kingdom: '朝贡—王权国家',
  theocratic_state: '神权/宗教政体',
  theocratic_principality: '神权—领主政体',
  military_slavery_regime: '军事奴隶—伊克塔政权',
  sultanate: '苏丹国/军事贵族政权',
  absolute_monarchy: '绝对君主国',
  constitutional_monarchy: '立宪君主国',
  nation_state: '民族国家',
  federal_republic: '联邦共和国',
  revolutionary_state: '革命政权',
  warlord_republic: '考迪罗共和国',
  postcolonial_republic: '后殖民共和国',
  industrial_state: '工业国家',
  colonial_company: '殖民公司政权',
  colonial_governorate: '殖民总督辖区',
  colonial_settler: '移民殖民地/自治政体',
  colonial_society: '殖民地社会',
  plantation_colony: '种植园—奴隶制殖民地',
  kinship_stateless: '亲属—无国家社会',
  kinship_confederacy: '亲属联盟',
  kinship_chiefdom: '亲属—酋邦',
  religious_network_polity: '宗教网络—政体',
  tribal_confederacy: '部落联盟',
  maroon_state: '逃奴/起义政权',
};

/** 粗类（供覆盖统计的 polity_type；data-dev 的 coverage.mjs 可用） */
const POLITY_TYPE_BY_TYPE = {
  chiefdom: 'chiefdom', chiefdom_ranked: 'chiefdom', kinship_chiefdom: 'chiefdom',
  early_state: 'kingdom', agrarian_empire: 'empire', bureaucratic_empire: 'empire',
  bureaucratic_monarchy: 'empire', conquest_dynasty: 'empire', nomadic_empire: 'confederation',
  pastoral_kingdom: 'kingdom', city_state: 'city_state', city_state_republic: 'city_state',
  maritime_commercial_republic: 'city_state', port_polity: 'city_state',
  feudal_monarchy: 'kingdom', estate_monarchy: 'kingdom', tributary_kingdom: 'kingdom',
  theocratic_state: 'kingdom', theocratic_principality: 'kingdom', military_slavery_regime: 'kingdom',
  sultanate: 'empire', absolute_monarchy: 'kingdom', constitutional_monarchy: 'kingdom',
  nation_state: 'kingdom', federal_republic: 'republic', revolutionary_state: 'republic',
  warlord_republic: 'republic', postcolonial_republic: 'republic', industrial_state: 'kingdom',
  colonial_company: 'company', colonial_governorate: 'colonial_state', colonial_settler: 'colonial_state',
  colonial_society: 'colonial_state', plantation_colony: 'colonial_state',
  kinship_stateless: 'non_state', kinship_confederacy: 'league', religious_network_polity: 'confederation',
  tribal_confederacy: 'confederation', maroon_state: 'non_state',
};

const uniq = (arr) => [...new Set(arr)];

/**
 * @param {object} d 简短作者输入
 *   id 由 area code + slug 生成：seat.<areaCode>.<slug>
 *   entries: [[year, label], ...]；entries[0] 为主入局年
 *   group: 'main' | 'cohort'（仅工程分组；玩家呈现不分）
 *   composite: 'none' | 'mixed' | 'composite'
 */
export function makeSeat(d) {
  const area = AREA_BY_ID[d.area];
  if (!area) throw new Error(`unknown area ${d.area} for seat ${d.slug}`);
  const rawEntries = d.entries && d.entries.length ? d.entries : [[d.entryYear, d.entryYearLabel]];
  const entryOptions = rawEntries.map(([year, label]) => {
    const bandId = getBandForYear(year);
    if (!bandId) throw new Error(`entry year ${year} out of bands for seat ${d.slug}`);
    return { year, label: label ?? String(year), bandId };
  });
  const entryBands = uniq(entryOptions.map((e) => e.bandId));
  const ongoingBands = d.ongoing ?? [];
  const availableBands = ERA_BANDS.map((b) => b.id).filter((id) => entryBands.includes(id) || ongoingBands.includes(id));
  const entryPeriods = ENTRY_PERIODS.filter((p) => availableBands.includes(p.bandId)).map((p) => p.id);
  const audit = AUDIT_REGION_BY_ID[area.auditRegionId];
  const compositeMark = d.composite ?? 'none';
  const realNameStatus = d.realNameStatus ?? (compositeMark === 'composite' ? 'composite' : compositeMark === 'mixed' ? 'mixed' : 'historical_draft');
  const roster = d.group === 'cohort' ? 'cohort' : 'main';
  const seat = {
    // —— 身份与归属 ——
    id: `seat.${area.code}.${d.slug}`,
    slug: d.slug,
    name: d.name,
    nameEn: d.nameEn ?? null,
    areaId: area.id,
    opZone: area.id,
    op_zone_id: area.id,
    opZoneCode: area.code,
    auditRegionId: area.auditRegionId,
    audit_region_id: area.auditRegionId,
    auditRegionName: audit.name,
    audit_region: audit.name,
    subregionIds: d.sr ?? [],
    subregionId: (d.sr ?? [])[0] ?? null,
    subregion_id: (d.sr ?? [])[0] ?? null,
    crossAreaIds: d.cross ?? [],
    // —— 年代 ——
    entryYear: entryOptions[0].year,
    entry_year: entryOptions[0].year,
    entryYearLabel: entryOptions[0].label,
    entryOptions,
    entryYears: entryOptions.map((e) => e.year),
    entryBands,
    band: entryBands[0],
    bandId: entryBands[0],
    band_id: entryBands[0],
    firstBand: entryBands[0],
    ongoingBands,
    availableBands,
    playableBands: availableBands,
    playable_bands: availableBands,
    entryPeriods,
    // —— 类型与呈现 ——
    type: d.type,
    typeLabel: TYPES[d.type] ?? d.type,
    polityType: POLITY_TYPE_BY_TYPE[d.type] ?? 'other',
    polity_type: POLITY_TYPE_BY_TYPE[d.type] ?? 'other',
    summary: d.summary,
    positioning: d.summary,
    // —— 工程分组（不是 DLC/解锁/先后；玩家呈现不用） ——
    roster,
    listGroup: roster === 'cohort' ? 'same_batch' : 'main',
    listGroupLabel: roster === 'cohort' ? '同批（工程分组）' : '主名单（工程分组）',
    // —— 统计/标签 ——
    isNonState: !!d.nonState,
    is_non_state: !!d.nonState,
    isColonial: !!d.colonial,
    is_colonial: !!d.colonial,
    isIndustrial: !!d.industrial,
    is_industrial: !!d.industrial,
    tags: d.tags ?? [],
    // —— 真实/复合 + 史料（W0 占位；W1 填） ——
    compositeMark,
    compositeProvenance: d.compositeProvenance ?? '',
    realNameStatus,
    evidence: d.evidence ?? [],
    disputes: d.disputes ?? [],
    sourceConfidence: d.sourceConfidence ?? null,
    // —— 网络（W1 填；W0 可空） ——
    networkIds: d.networks ?? [],
    notes: d.notes ?? '',
    w0Status: 'canonical_skeleton',
  };
  return seat;
}

/** 便捷：批量生成 */
export const makeSeats = (list) => list.map(makeSeat);
