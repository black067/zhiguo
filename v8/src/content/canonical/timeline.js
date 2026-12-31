// 《执国》v8.1 canonical：6 年代档（B0–B5）与 10 入局年段（E0–E9）
// 来源：world-scope-v81.md 终稿 §1.5 / §0 / §3.1。
// 年代档只是日历、拍长与情境库标签，不是等级/解锁；没有"时代升级"。
// 年份：整数；负数为公元前（-3000 = 前3000）；无公元 0 年。档位区间 [startYear, endYear)。

/** 6 个年代档（只作日历/拍长/情境库，isLadderLevel 恒为 false） */
export const ERA_BANDS = [
  {
    id: 'B0', name: '深时', order: 0, startYear: -10000, endYear: -3500, turnYears: 250, turnsTo1900: 248,
    summary: '驯化、迁徙、聚落、信仰、气候；聚合＋复合处境；澳大利亚原住民可玩',
    isLadderLevel: false, isUnlock: false,
  },
  {
    id: 'B1', name: '早期国家', order: 1, startYear: -3500, endYear: -1200, turnYears: 50, turnsTo1900: 222,
    summary: '城邦—早期国家—青铜—祭祀—水利；美索不达米亚、埃及、印度河、良渚、卡拉尔',
    isLadderLevel: false, isUnlock: false,
  },
  {
    id: 'B2', name: '铁器—古典', order: 2, startYear: -1200, endYear: 500, turnYears: 25, turnsTo1900: 176,
    summary: '铁器、帝国、古典宗教—哲学、游牧—农耕；轴心',
    isLadderLevel: false, isUnlock: false,
  },
  {
    id: 'B3', name: '后古典—区域整合', order: 3, startYear: 500, endYear: 1450, turnYears: 20, turnsTo1900: 108,
    summary: '区域帝国、宗教整合、海贸、游牧征服、城市—商业；蒙古、黑死病',
    isLadderLevel: false, isUnlock: false,
  },
  {
    id: 'B4', name: '跨洋连接', order: 4, startYear: 1450, endYear: 1750, turnYears: 10, turnsTo1900: 60,
    summary: '大航海、大西洋体系、火药—财政—常备军、殖民、价格革命、宗教改革',
    isLadderLevel: false, isUnlock: false,
  },
  {
    id: 'B5', name: '工业—帝国门槛', order: 5, startYear: 1750, endYear: 1900, turnYears: 5, turnsTo1900: 30,
    summary: '工业、帝国、革命、废奴与契约工、民族国家；现代门槛是可能带宽，不是通关',
    isLadderLevel: false, isUnlock: false,
  },
];

/** 10 个入局年段（推荐切片；席位自带入局年，实际起始年＝席位的入局年） */
export const ENTRY_PERIODS = [
  { id: 'E0', year: -10000, bandId: 'B0', order: 0, label: 'E0 · 深时（约前10000）' },
  { id: 'E1', year: -3500, bandId: 'B1', order: 1, label: 'E1 · 早期国家（约前3500）' },
  { id: 'E2', year: -1200, bandId: 'B2', order: 2, label: 'E2 · 青铜晚期—铁器前夜（约前1200）' },
  { id: 'E3', year: -500, bandId: 'B2', order: 3, label: 'E3 · 轴心—古典帝国（约前500）' },
  { id: 'E4', year: 500, bandId: 'B3', order: 4, label: 'E4 · 后古典（约500）' },
  { id: 'E5', year: 1000, bandId: 'B3', order: 5, label: 'E5 · 区域整合（约1000）' },
  { id: 'E6', year: 1200, bandId: 'B3', order: 6, label: 'E6 · 蒙古前夜（约1200）' },
  { id: 'E7', year: 1450, bandId: 'B4', order: 7, label: 'E7 · 跨洋连接（约1450）' },
  { id: 'E8', year: 1750, bandId: 'B5', order: 8, label: 'E8 · 大西洋革命—工业前夜（约1750）' },
  { id: 'E9', year: 1800, bandId: 'B5', order: 9, label: 'E9 · 工业—帝国门槛（约1800）' },
];

/** 入局年段的可选席逻辑（纯文本约束，便于 UI/校验引用） */
export const ENTRY_ALLOWED_SEAT_LOGIC =
  '玩家选入局年段（E0–E9）→ 可选大区/操作区 → 该段可选席＝availableBands 含该段 bandId 的席位（entryBands 含本档，或 ongoingBands 含本档）；选定后从席位自身 entryYear（多入局年席用 entryOptions 之一）开始。入局年段是推荐切片，不改变起始年，不是解锁。';

/** 主盘起止与 20 世纪扩展（扩展包为完整设计，同世界/同系统/同史评；1914/1945 仅包内节点） */
export const WORLD_TIMELINE = {
  startYear: -10000,
  mainEndYear: 1900,
  mainEndLabel: '1900＝工业—帝国门槛，完整游戏主盘终点（非可缩项）',
  extension: {
    id: 'EXT-20C',
    label: '20 世纪（1914–2000）完整设计扩展包',
    startYear: 1914,
    endYear: 2000,
    status: 'complete_extension_design',
    internalNodes: [1914, 1945],
    note: '同世界/同系统/同史评；有完整内容（非年表）；1914/1945 只作该包内部节点，不作主终年。',
  },
};

/** 公元前后的数值边界：无公元 0 年；返回给定年份所属档（越界返回 null） */
export function getBandForYear(year) {
  if (typeof year !== 'number' || !Number.isFinite(year)) return null;
  return ERA_BANDS.find((b) => year >= b.startYear && year < b.endYear)?.id ?? null;
}

export const BAND_BY_ID = Object.fromEntries(ERA_BANDS.map((b) => [b.id, b]));
export const ENTRY_PERIOD_BY_ID = Object.fromEntries(ENTRY_PERIODS.map((p) => [p.id, p]));
