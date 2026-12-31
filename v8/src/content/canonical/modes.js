// 《执国》v8.1 canonical：世界模式（world_mode）三案
// 用户已拍板 Q4：真实历史为主干 ＋ 明确标注的"复合处境"（historical_mixed 为默认/推荐）。
// 三案可切；结构（9/13/54/120/14/60●18○、一局、年代档）不依赖 world_mode。
// Q4 未定的真实人物细节在 W0 不写死：evidence/disputes/sourceConfidence 为占位，名称字段为历史名称草案。

export const WORLD_MODES = [
  {
    id: 'historical_mixed',
    label: '真实历史为主干＋明确标注复合处境',
    isDefault: true,
    recommended: true,
    description:
      '真实政体/帝国/人物/事件用真名并核史；史料稀薄、无文字/无国家或需综合的早期与局部处境用明确标注的"复合处境"（composite），写清何者据证/何者复合/何者争议。120 席姓名与归属沿用终稿；真实专名的史实核定与证据/争议字段在 W1+ 填入。',
    appliesTo: ['seat.name', 'seat.compositeMark', 'seat.compositeProvenance', 'evidence', 'disputes', 'sourceConfidence'],
  },
  {
    id: 'fictional_composite',
    label: '纯虚构复合文明',
    isDefault: false,
    recommended: false,
    description:
      '把真实专名替换为虚构复合体名称与人物；9/13/54/120/14 与覆盖矩阵、一局结构、年代档不变，仅名称、史料与复合标注字段改变。',
    appliesTo: ['seat.name', 'tradition.name', 'actor.name', 'place.name'],
  },
  {
    id: 'strict_real',
    label: '全部真实、不留复合',
    isDefault: false,
    recommended: false,
    description:
      '不用 composite 标注；所有席位必须有据可查的真实名与证据。部分深时/无国家/局部处境会缺内容或降为 AI/网络存在；结构与号表不变。',
    appliesTo: ['seat.name', 'seat.compositeMark=none', 'evidence', 'disputes'],
  },
];

export const WORLD_MODES_BY_ID = Object.fromEntries(WORLD_MODES.map((m) => [m.id, m]));
export const DEFAULT_WORLD_MODE = 'historical_mixed';
export const WORLD_MODE_IDS = WORLD_MODES.map((m) => m.id);
