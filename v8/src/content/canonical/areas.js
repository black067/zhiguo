// 《执国》v8.1 canonical 号表：审核大区（9）→ 操作区（13）→ 次区域（54）
// 来源：temp/zhiguo-v8-design/world-scope-v81.md（v8.1 终稿 2026-12-31）§1.2 / §1.3。
// 只做号表与名称；操作区是内容/覆盖单位，不是"文明"实体。次区域中 W0 补全的 5 个名称见 docs/W0-canonical.md。

/** 9 个审核大区（报告/审计用，非 playable 实体） */
export const AUDIT_REGIONS = [
  { id: 'AR-01', name: '东亚', areaIds: ['OZ-01', 'OZ-02'] },
  { id: 'AR-02', name: '东南亚', areaIds: ['OZ-05'] },
  { id: 'AR-03', name: '南亚', areaIds: ['OZ-04'] },
  { id: 'AR-04', name: '中亚—内亚', areaIds: ['OZ-03'] },
  { id: 'AR-05', name: '西亚—北非', areaIds: ['OZ-06'] },
  { id: 'AR-06', name: '欧洲', areaIds: ['OZ-07'] },
  { id: 'AR-07', name: '撒哈拉以南非洲', areaIds: ['OZ-08'] },
  { id: 'AR-08', name: '美洲', areaIds: ['OZ-09', 'OZ-10', 'OZ-11'] },
  { id: 'AR-09', name: '大洋洲—太平洋', areaIds: ['OZ-12', 'OZ-13'] },
];

/** 13 个操作区（canonical，顺序 ①–⑬；每区名称与终稿 §1.2 一致） */
export const AREAS = [
  { id: 'OZ-01', code: 'east-asia-core', name: '东亚核心', order: 1, auditRegionId: 'AR-01' },
  { id: 'OZ-02', code: 'northeast-asia', name: '东北亚', order: 2, auditRegionId: 'AR-01' },
  { id: 'OZ-03', code: 'inner-asia', name: '内亚—草原—青藏', order: 3, auditRegionId: 'AR-04' },
  { id: 'OZ-04', code: 'south-asia', name: '南亚', order: 4, auditRegionId: 'AR-03' },
  { id: 'OZ-05', code: 'southeast-asia', name: '东南亚', order: 5, auditRegionId: 'AR-02' },
  { id: 'OZ-06', code: 'west-asia-north-africa', name: '西亚—北非', order: 6, auditRegionId: 'AR-05' },
  { id: 'OZ-07', code: 'europe-mediterranean', name: '欧洲—地中海', order: 7, auditRegionId: 'AR-06' },
  { id: 'OZ-08', code: 'sub-saharan-africa', name: '撒哈拉以南非洲', order: 8, auditRegionId: 'AR-07' },
  { id: 'OZ-09', code: 'north-america', name: '北美洲', order: 9, auditRegionId: 'AR-08' },
  { id: 'OZ-10', code: 'mesoamerica', name: '中美洲', order: 10, auditRegionId: 'AR-08' },
  { id: 'OZ-11', code: 'andes-south-america', name: '安第斯—南美', order: 11, auditRegionId: 'AR-08' },
  { id: 'OZ-12', code: 'australia-melanesia', name: '澳大利亚—美拉尼西亚', order: 12, auditRegionId: 'AR-09' },
  { id: 'OZ-13', code: 'polynesia-micronesia', name: '波利尼西亚—密克罗尼西亚', order: 13, auditRegionId: 'AR-09' },
];

const SUB = (areaId, list) => list.map((name, i) => ({
  id: `SR-${areaId.slice(3)}-0${i + 1}`,
  name,
  areaId,
  opZoneId: areaId,
  order: i + 1,
}));

/** 54 个次区域（id / 名称 / 所属操作区）。名称依终稿 §1.2 示例；示例不足处 W0 补全见文档。 */
export const SUBREGIONS = [
  ...SUB('OZ-01', ['中原—关中', '江淮—江南', '岭南—西南', '东北边地', '巴蜀—汉中']),
  ...SUB('OZ-02', ['朝鲜半岛', '日本列岛', '满洲—虾夷', '琉球']),
  ...SUB('OZ-03', ['蒙古高原', '西域—天山', '青藏', '河中—哈萨克草原']),
  ...SUB('OZ-04', ['印度河—西北', '恒河平原', '德干', '南印度—斯里兰卡']),
  ...SUB('OZ-05', ['大陆中部（吴哥—湄南）', '红河—大越', '马来半岛—海峡', '群岛']),
  ...SUB('OZ-06', ['两河', '黎凡特—安纳托利亚', '伊朗高原', '阿拉伯—红海', '埃及—尼罗河', '马格里布—撒哈拉']),
  ...SUB('OZ-07', ['爱琴—希腊', '意大利', '西欧', '中欧—北欧', '东欧—罗斯', '巴尔干—拜占庭']),
  ...SUB('OZ-08', ['萨赫勒—西非', '几内亚湾—中非', '东非—之角/斯瓦希里', '南部非洲']),
  ...SUB('OZ-09', ['密西西比—东南', '西南—普韦布洛', '东北林区—大西洋岸', '大平原', '太平洋西北—北极']),
  ...SUB('OZ-10', ['中央高地—墨西哥谷地', '玛雅低地—尤卡坦', '瓦哈卡—湾岸']),
  ...SUB('OZ-11', ['北安第斯', '中安第斯—的的喀喀', '南安第斯—智利', '亚马孙—拉普拉塔']),
  ...SUB('OZ-12', ['澳大利亚', '新几内亚—美拉尼西亚']),
  ...SUB('OZ-13', ['西波利尼西亚—密克罗尼西亚', '东波利尼西亚—夏威夷', '新西兰—拉帕努伊']),
];

export const AUDIT_REGION_BY_ID = Object.fromEntries(AUDIT_REGIONS.map((r) => [r.id, r]));
export const AREA_BY_ID = Object.fromEntries(AREAS.map((a) => [a.id, a]));
export const SUBREGION_BY_ID = Object.fromEntries(SUBREGIONS.map((s) => [s.id, s]));
