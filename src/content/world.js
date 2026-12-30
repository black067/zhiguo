// 虚构天下图。每个邦国以一个区域起家；边地不属于任何初始政权。
// 所有地点与部族均为虚构，历史原型只用于制度与科技说明。
// 每个区域带 x、y（0–100）供界面绘制线框示意图：岐原居中偏西，诸部沿北原、西碛、
// 南方水陆与东海商路环绕展开；四块边地（北原、东汐、南碛、鲸涛）落在图幅边缘。

export const WORLD_NAME = '天下全图';

export const TERRAINS = {
  plains: { name: '平原', food: 1.0, commerce: 1.0, defense: 1.0 },
  hills: { name: '丘陵', food: 0.9, commerce: 0.9, defense: 1.15 },
  lake: { name: '湖泊', food: 1.15, commerce: 1.05, defense: 0.95 },
  forest: { name: '森林', food: 0.85, commerce: 0.9, defense: 1.12 },
  steppe: { name: '草原', food: 0.8, commerce: 1.08, defense: 0.9 },
  coast: { name: '海岸', food: 1.05, commerce: 1.22, defense: 0.95 },
  oasis: { name: '绿洲', food: 0.82, commerce: 1.35, defense: 1.05 },
  wetland: { name: '湿地', food: 1.15, commerce: 0.95, defense: 1.1 },
  pass: { name: '渡口', food: 0.95, commerce: 1.15, defense: 1.18 },
  frontier: { name: '边地', food: 0.7, commerce: 0.7, defense: 0.9 },
  island: { name: '海岛', food: 0.82, commerce: 1.1, defense: 1.15 },
  terrace: { name: '梯田', food: 1.08, commerce: 0.98, defense: 1.1 },
};

export const REGIONS = [
  {
    id: 'qiyuan', name: '岐原', capitalName: '柏丘', terrain: 'plains', x: 44, y: 46,
    neighbors: ['chiling', 'baize', 'fengling', 'beiyuan'],
    ownerId: 'heqi', pop: 14, development: 42, order: 62, belonging: 78, autonomy: 5, commerce: 26,
  },
  {
    id: 'chiling', name: '赤岭', terrain: 'hills', x: 68, y: 36,
    neighbors: ['qiyuan', 'xuanpu', 'shuyuan'],
    ownerId: 'chiling', pop: 11, development: 38, order: 64, belonging: 76, autonomy: 6, commerce: 18,
  },
  {
    id: 'baize', name: '白泽', terrain: 'lake', x: 36, y: 60,
    neighbors: ['qiyuan', 'wuzhe', 'fengling'],
    ownerId: 'baize', pop: 12, development: 45, order: 60, belonging: 70, autonomy: 8, commerce: 35,
  },
  {
    id: 'xuanpu', name: '玄圃', terrain: 'forest', x: 74, y: 18,
    neighbors: ['chiling', 'cangwu', 'beiyuan', 'yunxiu'],
    ownerId: 'xuanpu', pop: 9, development: 34, order: 66, belonging: 82, autonomy: 6, commerce: 16,
  },
  {
    id: 'cangwu', name: '苍梧', terrain: 'hills', x: 84, y: 34,
    neighbors: ['xuanpu', 'haiyu', 'yunxiu', 'yuepu'],
    ownerId: 'cangwu', pop: 10, development: 36, order: 58, belonging: 68, autonomy: 12, commerce: 20,
  },
  {
    id: 'shuyuan', name: '朔原', terrain: 'steppe', x: 22, y: 20,
    neighbors: ['chiling', 'shazhou', 'beiyuan', 'shuangchuan', 'jiling', 'yanhui'],
    ownerId: 'shuoye', pop: 8, development: 26, order: 60, belonging: 72, autonomy: 10, commerce: 12,
  },
  {
    id: 'haiyu', name: '海隅', terrain: 'coast', x: 92, y: 44,
    neighbors: ['cangwu', 'dongxi', 'yuepu'],
    ownerId: 'haiyu', pop: 11, development: 44, order: 62, belonging: 69, autonomy: 8, commerce: 40,
  },
  {
    id: 'shazhou', name: '沙州', terrain: 'oasis', x: 10, y: 42,
    neighbors: ['shuyuan', 'fengling', 'yanhui', 'minggu'],
    ownerId: 'shazhou', pop: 7, development: 41, order: 55, belonging: 65, autonomy: 10, commerce: 45,
  },
  {
    id: 'wuzhe', name: '雾泽', terrain: 'wetland', x: 28, y: 72,
    neighbors: ['baize', 'fengling', 'zhuzhe', 'nanqi'],
    ownerId: 'wuzhe', pop: 12, development: 37, order: 68, belonging: 80, autonomy: 14, commerce: 18,
  },
  {
    id: 'fengling', name: '风陵', terrain: 'pass', x: 24, y: 62,
    neighbors: ['qiyuan', 'baize', 'shazhou', 'wuzhe', 'minggu'],
    ownerId: 'fengling', pop: 9, development: 40, order: 60, belonging: 66, autonomy: 5, commerce: 33,
  },
  {
    id: 'beiyuan', name: '北原', terrain: 'frontier', x: 48, y: 10,
    neighbors: ['qiyuan', 'xuanpu', 'shuyuan', 'jiling'],
    ownerId: null, frontier: true, pop: 2.5, development: 10, order: 30, belonging: 20, autonomy: 0, commerce: 4,
    colony: { cost: 60, popCost: 0.6, duration: 3, difficulty: 3, name: '北原拓殖', requirement: '与己方区域相邻' },
  },
  {
    id: 'dongxi', name: '东汐', terrain: 'island', x: 92, y: 60,
    neighbors: ['haiyu'],
    ownerId: null, frontier: true, sea: true, pop: 2.0, development: 12, order: 35, belonging: 25, autonomy: 0, commerce: 8,
    colony: { cost: 80, popCost: 0.5, duration: 4, difficulty: 4, name: '东汐拓殖', requirement: '与己方区域隔海相望，且“远洋帆船与罗盘”已转化为技术', requiresTech: 'yuanhang' },
  },
  // —— 北隅与西北：霜川、霁岭、雁回 ——
  {
    id: 'shuangchuan', name: '霜川', terrain: 'steppe', x: 8, y: 14,
    neighbors: ['shuyuan', 'jiling', 'yanhui'],
    ownerId: 'shuangchuan', pop: 8, development: 27, order: 60, belonging: 74, autonomy: 9, commerce: 14,
  },
  {
    id: 'jiling', name: '霁岭', terrain: 'hills', x: 36, y: 8,
    neighbors: ['beiyuan', 'shuyuan', 'shuangchuan'],
    ownerId: 'jiling', pop: 7, development: 30, order: 64, belonging: 76, autonomy: 6, commerce: 16,
  },
  {
    id: 'yanhui', name: '雁回', terrain: 'lake', x: 6, y: 30,
    neighbors: ['shuangchuan', 'shuyuan', 'shazhou'],
    ownerId: 'yanhui', pop: 11, development: 36, order: 58, belonging: 70, autonomy: 10, commerce: 28,
  },
  // —— 东北林岭与东南海商 ——
  {
    id: 'yunxiu', name: '云岫', terrain: 'forest', x: 90, y: 14,
    neighbors: ['xuanpu', 'cangwu'],
    ownerId: 'yunxiu', pop: 9, development: 33, order: 62, belonging: 80, autonomy: 8, commerce: 22,
  },
  {
    id: 'yuepu', name: '月浦', terrain: 'coast', x: 80, y: 58,
    neighbors: ['cangwu', 'haiyu', 'qiling', 'jingtao'],
    ownerId: 'yuepu', pop: 11, development: 46, order: 62, belonging: 68, autonomy: 9, commerce: 44,
  },
  // —— 西陲山泽与南陆 ——
  {
    id: 'minggu', name: '珉谷', terrain: 'hills', x: 8, y: 64,
    neighbors: ['shazhou', 'fengling', 'nanqi'],
    ownerId: 'minggu', pop: 8, development: 38, order: 63, belonging: 72, autonomy: 7, commerce: 24,
  },
  {
    id: 'zhuzhe', name: '烛泽', terrain: 'wetland', x: 48, y: 72,
    neighbors: ['wuzhe', 'qiling', 'jiangjin'],
    ownerId: 'zhuzhe', pop: 10, development: 32, order: 58, belonging: 68, autonomy: 12, commerce: 18,
  },
  {
    id: 'qiling', name: '栖陵', terrain: 'terrace', x: 64, y: 72,
    neighbors: ['zhuzhe', 'yuepu', 'xingzhu'],
    ownerId: 'qiling', pop: 9, development: 35, order: 60, belonging: 74, autonomy: 8, commerce: 20,
  },
  {
    id: 'jiangjin', name: '绛津', terrain: 'pass', x: 40, y: 86,
    neighbors: ['zhuzhe', 'nanqi', 'xingzhu'],
    ownerId: 'jiangjin', pop: 8, development: 40, order: 60, belonging: 66, autonomy: 6, commerce: 38,
  },
  {
    id: 'xingzhu', name: '星渚', terrain: 'coast', x: 72, y: 88,
    neighbors: ['qiling', 'jiangjin', 'jingtao'],
    ownerId: 'xingzhu', pop: 8, development: 34, order: 56, belonging: 70, autonomy: 12, commerce: 30,
  },
  // —— 新增边地：南碛（陆路）、鲸涛（跨海） ——
  {
    id: 'nanqi', name: '南碛', terrain: 'frontier', x: 16, y: 88,
    neighbors: ['minggu', 'wuzhe', 'jiangjin'],
    ownerId: null, frontier: true, pop: 2.5, development: 9, order: 30, belonging: 20, autonomy: 0, commerce: 4,
    colony: { cost: 68, popCost: 0.6, duration: 4, difficulty: 4, name: '南碛拓殖', requirement: '与己方区域陆路相邻' },
  },
  {
    id: 'jingtao', name: '鲸涛', terrain: 'island', x: 90, y: 80,
    neighbors: ['yuepu', 'xingzhu'],
    ownerId: null, frontier: true, sea: true, pop: 2.2, development: 11, order: 34, belonging: 22, autonomy: 0, commerce: 6,
    colony: { cost: 96, popCost: 0.55, duration: 5, difficulty: 5, name: '鲸涛拓殖', requirement: '与己方沿海区域隔海相望，且“远洋帆船与罗盘”已转化为技术', requiresTech: 'yuanhang' },
  },
];

export const INITIAL_POLITIES = [
  {
    id: 'heqi', name: '河岐部', isPlayer: true, form: 'tribal', capitalId: 'qiyuan',
    treasury: 160, grain: 180, knowledge: 2, legitimacy: 55, taxRate: 1, troops: 3500,
    factions: { nobles: 52, commoners: 50, scholars: 45, military: 48 },
    archetype: '初立之部', traits: {}, openingRelation: 0,
  },
  {
    id: 'chiling', name: '赤岭部', form: 'tribal', capitalId: 'chiling', troops: 4200,
    archetype: '尚武山地', traits: { aggression: 0.62, expansion: 0.55, trade: 0.2, stubborn: 0.5 }, openingRelation: -12,
    motto: '岭上多铁，儿郎以力为荣。',
  },
  {
    id: 'baize', name: '白泽部', form: 'tribal', capitalId: 'baize', troops: 3000,
    archetype: '重商水乡', traits: { aggression: 0.22, expansion: 0.3, trade: 0.8, stubborn: 0.35 }, openingRelation: 8,
    motto: '水通则财通，账清则心清。',
  },
  {
    id: 'xuanpu', name: '玄圃部', form: 'tribal', capitalId: 'xuanpu', troops: 2800,
    archetype: '守成林邑', traits: { aggression: 0.15, expansion: 0.15, trade: 0.3, stubborn: 0.85 }, openingRelation: 0,
    motto: '林深不知年，守好祖林便是福。',
  },
  {
    id: 'cangwu', name: '苍梧部', form: 'tribal', capitalId: 'cangwu', troops: 3000,
    archetype: '南岭山民', traits: { aggression: 0.3, expansion: 0.25, trade: 0.35, stubborn: 0.7 }, openingRelation: 3,
    motto: '山路虽险，药草与盐从不欺人。',
  },
  {
    id: 'shuoye', name: '朔野部', form: 'tribal', capitalId: 'shuyuan', troops: 4000,
    archetype: '扩张骑手', traits: { aggression: 0.7, expansion: 0.72, trade: 0.2, stubborn: 0.55 }, openingRelation: -16,
    motto: '草到哪里，马蹄就到哪里。',
  },
  {
    id: 'haiyu', name: '海隅部', form: 'tribal', capitalId: 'haiyu', troops: 2600,
    archetype: '海贾', traits: { aggression: 0.25, expansion: 0.35, trade: 0.9, stubborn: 0.35 }, openingRelation: 6,
    motto: '潮来潮去，只有船与契约记得归路。',
  },
  {
    id: 'shazhou', name: '沙州部', form: 'tribal', capitalId: 'shazhou', troops: 2200,
    archetype: '绿洲商路', traits: { aggression: 0.2, expansion: 0.2, trade: 0.9, stubborn: 0.45 }, openingRelation: 2,
    motto: '一泉水养一城人，一条路通四方客。',
  },
  {
    id: 'wuzhe', name: '雾泽部', form: 'tribal', capitalId: 'wuzhe', troops: 2600,
    archetype: '泽国自守', traits: { aggression: 0.12, expansion: 0.1, trade: 0.2, stubborn: 0.9 }, openingRelation: 0,
    motto: '泽里有稻有鱼，外人莫来扰我。',
  },
  {
    id: 'fengling', name: '风陵部', form: 'tribal', capitalId: 'fengling', troops: 2400,
    archetype: '渡口商家', traits: { aggression: 0.2, expansion: 0.2, trade: 0.65, stubborn: 0.4 }, openingRelation: 6,
    motto: '渡口不问来处，只问船钱与信用。',
  },
  // —— 新增十部：秉性偏守成、重商或重手艺，扩张与好战值普遍不高。
  {
    id: 'shuangchuan', name: '霜川部', form: 'tribal', capitalId: 'shuangchuan', troops: 3800,
    archetype: '逐水牧部', traits: { aggression: 0.34, expansion: 0.42, trade: 0.28, stubborn: 0.6 }, openingRelation: -4,
    motto: '河冻之前，羊群记得每一条旧道。',
  },
  {
    id: 'jiling', name: '霁岭部', form: 'tribal', capitalId: 'jiling', troops: 3200,
    archetype: '雪岭猎户', traits: { aggression: 0.3, expansion: 0.24, trade: 0.26, stubborn: 0.72 }, openingRelation: -2,
    motto: '雪停之后才见兽径，心定之后才开弓。',
  },
  {
    id: 'yunxiu', name: '云岫部', form: 'tribal', capitalId: 'yunxiu', troops: 2900,
    archetype: '雾岭茶户', traits: { aggression: 0.16, expansion: 0.18, trade: 0.42, stubborn: 0.74 }, openingRelation: 3,
    motto: '一芽一叶都带着雾，急不得。',
  },
  {
    id: 'yanhui', name: '雁回部', form: 'tribal', capitalId: 'yanhui', troops: 3000,
    archetype: '湖畔渔耕', traits: { aggression: 0.16, expansion: 0.18, trade: 0.5, stubborn: 0.55 }, openingRelation: 4,
    motto: '雁去还回，人离了水便没了根。',
  },
  {
    id: 'minggu', name: '珉谷部', form: 'tribal', capitalId: 'minggu', troops: 3000,
    archetype: '石谷匠户', traits: { aggression: 0.2, expansion: 0.2, trade: 0.44, stubborn: 0.64 }, openingRelation: 1,
    motto: '石头不会说谎，凿开的纹路就是账。',
  },
  {
    id: 'zhuzhe', name: '烛泽部', form: 'tribal', capitalId: 'zhuzhe', troops: 2700,
    archetype: '泽上渔灯', traits: { aggression: 0.14, expansion: 0.14, trade: 0.36, stubborn: 0.8 }, openingRelation: 5,
    motto: '灯亮在泽上，是为夜归的船认路。',
  },
  {
    id: 'qiling', name: '栖陵部', form: 'tribal', capitalId: 'qiling', troops: 2900,
    archetype: '梯田药农', traits: { aggression: 0.18, expansion: 0.2, trade: 0.4, stubborn: 0.68 }, openingRelation: 2,
    motto: '陵上采药，采三留七，来年才有得采。',
  },
  {
    id: 'jiangjin', name: '绛津部', form: 'tribal', capitalId: 'jiangjin', troops: 2500,
    archetype: '津口行帮', traits: { aggression: 0.2, expansion: 0.24, trade: 0.62, stubborn: 0.42 }, openingRelation: 6,
    motto: '舟子不问客从何来，只问这趟水走得稳不稳。',
  },
  {
    id: 'yuepu', name: '月浦部', form: 'tribal', capitalId: 'yuepu', troops: 2700,
    archetype: '月港渔市', traits: { aggression: 0.2, expansion: 0.3, trade: 0.76, stubborn: 0.36 }, openingRelation: 7,
    motto: '潮水送来的，不止是鱼，还有远方的价。',
  },
  {
    id: 'xingzhu', name: '星渚部', form: 'tribal', capitalId: 'xingzhu', troops: 2600,
    archetype: '星渚舟师', traits: { aggression: 0.28, expansion: 0.32, trade: 0.64, stubborn: 0.44 }, openingRelation: 5,
    motto: '夜里的星落到水里，我们照着它下网。',
  },
];

export const RIVAL_TUNING = {
  maxPeaceRounds: 12,
};
