// 核心科技包（12 条）。新增科技请另建 packs/*.js 内容包。

export const techBranches = {
  farming: { id: 'farming', name: '农桑', order: 1, blurb: '土地、畜力与水，决定一国能养多少人。' },
  learning: { id: 'learning', name: '文教', order: 2, blurb: '记录、复制与传播知识，让政令与学问走得更远。' },
  livelihood: { id: 'livelihood', name: '民生', order: 3, blurb: '防病、活人，保住人口与税基。' },
  commerce: { id: 'commerce', name: '商旅', order: 4, blurb: '账目、契约与远航，让财富跨过山海。' },
  crafts: { id: 'crafts', name: '工兵', order: 5, blurb: '炉火、机械与军械，决定生产与战争的底气。' },
};

export const techs = [
  {
    id: 'lunzuo',
    name: '轮作休耕',
    branch: 'farming',
    tier: 1,
    order: 1,
    tags: ['farming'],
    prototype: '欧洲三圃制与 18 世纪诺福克四圃轮作',
    summary: '让土地轮换作物与休耕，以畜力、粪肥和豆科牧草恢复地力，减少连续耕作造成的衰退。',
    history: {
      cases: '中世纪欧洲广泛采用三圃制，将耕地分为三区轮换，一区休耕；18 世纪英国诺福克四圃轮作把小麦、芜菁、大麦与三叶草轮换，以饲料养畜、以畜粪肥田，逐步减少休耕。',
      borrow: '用地与养地结合：轮换能分散风险、保持地力，并为牲畜提供饲料。但推广取决于农户是否有长期经营预期，以及市场是否愿意收购经济作物。',
      limits: '轮作需要更多牲畜、围栏与劳动安排，并非“换着种”那么简单；诺福克体系与圈地、商业化农业相连，也伴随农民失地的代价。',
      sources: [
        {
          "label": "Britannica：Three-field system",
          "url": "https://www.britannica.com/topic/three-field-system"
        },
        {
          "label": "Britannica：Norfolk four-course system",
          "url": "https://www.britannica.com/topic/Norfolk-four-course-system"
        }
      ],
    },
    prereqs: [],
    studyCost: 6,
    convertProject: { duration: 3, cost: 9, difficulty: 1 },
    diffuseProject: { duration: 4, cost: 10, difficulty: 2 },
    effects: {
      convert: { foodBonus: 0.04 },
      diffuse: { foodBonus: 0.1, growthBonus: 0.15, revenueFlat: 4 },
    },
    convertText: ['转化为技术后：粮食产出 +4%（按转化等级）'],
    diffuseText: ['推广后：粮食产出再 +10%，人口增长加快，技术红利 +4 金/季（按推广等级）'],
  },
  {
    id: 'zhongli',
    name: '畜力重犁',
    branch: 'farming',
    tier: 2,
    order: 1,
    tags: ['farming', 'craft'],
    prototype: '中世纪欧洲重犁（重型铧式犁）',
    summary: '以更重的铁犁、犁刀与翻土板翻耕黏重土壤，配合多畜牵引，开垦此前难以耕作的土地。',
    history: {
      cases: '中世纪欧洲的重犁带有犁刀与翻土板，需多匹役畜牵引，适合北欧与中欧的黏重土壤；它常与条田、村庄协作和领主的磨坊义务相伴出现。',
      borrow: '工具、畜力与土地制度要配套：重犁能扩大耕地，但先得有人养得起役畜、组织得起牵引队。',
      limits: '重犁并非在所有土壤上都更优，轻型地中海土壤未必适用；其推广也依赖庄园组织与农民负担，不能只当作“技术更先进”。',
      sources: [
        {
          "label": "Britannica：Origins of agriculture — The medieval period",
          "url": "https://www.britannica.com/topic/agriculture/The-medieval-period-600-to-1600-ce"
        },
        {
          "label": "Britannica：Moldboard",
          "url": "https://www.britannica.com/technology/moldboard"
        }
      ],
    },
    prereqs: ['lunzuo'],
    studyCost: 8,
    convertProject: { duration: 3, cost: 10, difficulty: 2 },
    diffuseProject: { duration: 4, cost: 11, difficulty: 2 },
    effects: {
      convert: { foodBonus: 0.05, colonyCostReduction: 0.05 },
      diffuse: { foodBonus: 0.08, growthBonus: 0.05, colonyCostReduction: 0.08, revenueFlat: 4 },
    },
    convertText: ['转化为技术后：粮食产出 +5%，拓殖成本略降（按等级）'],
    diffuseText: ['推广后：粮食产出再 +8%，拓殖成本再降，人口略增，技术红利 +4 金/季'],
  },
  {
    id: 'shuilun',
    name: '水轮排灌',
    branch: 'farming',
    tier: 3,
    order: 1,
    tags: ['craft', 'farming'],
    prototype: '水轮、翻车（龙骨水车）与水排',
    summary: '以水轮、翻车与水排借水力提水、排灌与鼓风，减轻人力负担，扩大可灌溉与可加工的范围。',
    history: {
      cases: '罗马与中世纪欧洲广泛使用水磨；中国汉代出现水排（水力鼓风），唐宋以后翻车、筒车等排灌器械在南方稻作区推广。它们都依赖稳定的水源、可维修的器械与懂行的工匠。',
      borrow: '把自然力接入生产，前提是水源、地形、维护与工匠组织；单有一张图纸，常常转不动。',
      limits: '水轮受季节流量与地形限制，争水与维护纠纷不少；大型水利还常加重徭役与地方负担。',
      sources: [
        {
          "label": "Britannica：Noria",
          "url": "https://www.britannica.com/technology/noria"
        },
        {
          "label": "Wikipedia：Chain pump",
          "url": "https://en.wikipedia.org/wiki/Chain_pump"
        },
        {
          "label": "科技日报：Shuipai — World's First Water-powered Bellows",
          "url": "https://www.stdaily.com/web/English/2026-11/17/content_611619.html"
        }
      ],
    },
    prereqs: ['zhongli'],
    studyCost: 11,
    convertProject: { duration: 4, cost: 13, difficulty: 3 },
    diffuseProject: { duration: 4, cost: 13, difficulty: 3 },
    effects: {
      convert: { foodBonus: 0.05 },
      diffuse: { foodBonus: 0.1, projectSpeedBonus: 0.03, revenueFlat: 5 },
    },
    convertText: ['转化为技术后：粮食产出 +5%（按等级）'],
    diffuseText: ['推广后：粮食产出再 +10%，各类项目略快，技术红利 +5 金/季'],
  },
  {
    id: 'zaozhi',
    name: '造纸术',
    branch: 'learning',
    tier: 1,
    order: 1,
    tags: ['craft', 'learning'],
    prototype: '东汉蔡伦改进造纸术（传统说法）',
    summary: '用树皮、麻头、破布、旧渔网等纤维原料制成轻便廉价的纸，替代昂贵的简帛。',
    history: {
      cases: '传统上把东汉蔡伦改进造纸术视为关键节点；考古发现表明此前已有早期纸制品。纸逐渐成为文书、抄经与日常书写的材料，并沿商路向东亚、中亚与更远地区传播。',
      borrow: '降低记录与传递知识的成本，会让行政簿籍、学馆与书籍都更便宜；但只有纸还不够，还要有识字者与书写需求。',
      limits: '纸的质量与原料、工艺密切相关，早期纸未必适合大量书写；纸的普及也没有自动带来识字率提高。不要把“发明纸”简单归功于一人。',
      sources: [
        {
          "label": "Britannica：Cai Lun",
          "url": "https://www.britannica.com/biography/Cai-Lun"
        },
        {
          "label": "《中国大百科全书》：印刷媒体（述蔡伦造纸）",
          "url": "https://www.zgbk.com/ecph/words?SiteID=1&ID=135130&Type=bkzyb&SubID=104045"
        }
      ],
    },
    prereqs: [],
    studyCost: 6,
    convertProject: { duration: 3, cost: 9, difficulty: 1 },
    diffuseProject: { duration: 4, cost: 10, difficulty: 2 },
    effects: {
      convert: { knowledgeFlat: 0.5, taxBonus: 0.01 },
      diffuse: { knowledgeFlat: 1.0, taxBonus: 0.03, investigationBonus: 0.1, revenueFlat: 3 },
    },
    convertText: ['转化为技术后：每季学识 +0.5，田赋征收效率略升（按等级）'],
    diffuseText: ['推广后：每季学识再 +1.0，征收效率再升，调查质量提升，技术红利 +3 金/季'],
  },
  {
    id: 'huozi',
    name: '活字印刷',
    branch: 'learning',
    tier: 2,
    order: 1,
    tags: ['craft', 'learning'],
    prototype: '北宋毕昇的胶泥活字；15 世纪古腾堡金属活字印刷机',
    summary: '用可重复使用的活字排版、批量复制文本，让书籍与文告的复制成本大幅下降。',
    history: {
      cases: '北宋毕昇约在 11 世纪发明胶泥活字，但汉字数量庞大，古代中国仍以雕版为主；15 世纪古腾堡在欧洲发展金属活字、油墨与压印机，与拉丁字母、纸张供应和市场需求结合，掀起印刷革命。',
      borrow: '可重复排版与批量复制能扩大知识传播；但技术效果取决于文字体系、纸张、识字人口与市场，不是“发明活字就自动进步”。',
      limits: '活字并非在所有文字体系里都比雕版省事；印刷也会传播教条、谣言与国家宣传。不要把古腾堡视为孤立天才，也不能把毕昇的发明说成没有影响。',
      sources: [
        {
          "label": "Britannica：Johannes Gutenberg",
          "url": "https://www.britannica.com/biography/Johannes-Gutenberg"
        },
        {
          "label": "Britannica：Inventions that Helped Shape How We Interact with Knowledge and Information",
          "url": "https://www.britannica.com/story/inventions-that-helped-shape-how-we-interact-with-knowledge-and-information"
        },
        {
          "label": "《中国大百科全书》：毕昇",
          "url": "https://www.zgbk.com/ecph/words?ID=68603&SiteID=1"
        }
      ],
    },
    prereqs: ['zaozhi'],
    studyCost: 10,
    convertProject: { duration: 4, cost: 12, difficulty: 2 },
    diffuseProject: { duration: 4, cost: 13, difficulty: 3 },
    effects: {
      convert: { knowledgeFlat: 0.6 },
      diffuse: { knowledgeFlat: 1.5, integrateBonus: 0.08, investigationBonus: 0.1, revenueFlat: 4 },
    },
    convertText: ['转化为技术后：每季学识 +0.6（按等级）'],
    diffuseText: ['推广后：每季学识再 +1.5，设治更顺，调查质量提升，技术红利 +4 金/季'],
  },
  {
    id: 'zhongdou',
    name: '种痘术',
    branch: 'livelihood',
    tier: 2,
    order: 1,
    tags: ['livelihood', 'learning'],
    prototype: '人痘接种（variolation）在亚洲与奥斯曼的实践',
    summary: '以减毒或低风险的感染材料使人获得对天花的免疫力，是公共卫生史上的重要一步。',
    history: {
      cases: '人痘接种长期在中国、印度与奥斯曼等地实践，18 世纪经外交官夫人等渠道介绍到英国；接种者可能发病甚至死亡，但显著降低了天花死亡率。1796 年詹纳改用牛痘，安全性大为提高。',
      borrow: '以防病保住人口与税基，收益常常是间接收回的；推广需要操作规范、可信的医者与民众信任。',
      limits: '人痘接种并非无害，可能致死或传播疫病；它也不是现代疫苗。传统医学实践应被认真对待，但不能被浪漫化为没有代价的“秘术”。',
      sources: [
        {
          "label": "Britannica：Variolation",
          "url": "https://www.britannica.com/science/variolation"
        }
      ],
    },
    prereqs: ['zaozhi'],
    studyCost: 10,
    convertProject: { duration: 4, cost: 11, difficulty: 3 },
    diffuseProject: { duration: 4, cost: 12, difficulty: 3 },
    effects: {
      convert: { growthBonus: 0.1, healthBonus: 0.15 },
      diffuse: { growthBonus: 0.22, healthBonus: 0.25, revenueFlat: 3 },
    },
    convertText: ['转化为技术后：人口增长 +10%，疫病损失减轻（按等级）'],
    diffuseText: ['推广后：人口增长再 +22%，疫病损失显著降低，技术红利 +3 金/季'],
  },
  {
    id: 'weisheng',
    name: '卫生检疫',
    branch: 'livelihood',
    tier: 3,
    order: 1,
    tags: ['livelihood', 'law'],
    prototype: '威尼斯 14 世纪的黑死病隔离与卫生委员会（Health Board）',
    summary: '在港口与商路节点设立检查、隔离与卫生管理，降低疫病传入与扩散的风险。',
    history: {
      cases: '14 世纪黑死病期间，威尼斯建立隔离制度（quarantena，最初约 40 天）与卫生委员会，对来船、货物与人员实施隔离与检查；后续多座港口城市仿效。',
      borrow: '在疫病输入路径上做检查与隔离，可以同时保护人口与贸易；但必须有人执行、有信息与有可信的规则。',
      limits: '早期检疫常针对特定航线、地区与人群，带有歧视和贸易保护色彩；隔离限制自由、代价高昂，执行者也可能借机勒索。',
      sources: [
        {
          "label": "Britannica：Quarantine",
          "url": "https://www.britannica.com/science/quarantine-preventive-medicine"
        }
      ],
    },
    prereqs: ['zhongdou'],
    studyCost: 12,
    convertProject: { duration: 4, cost: 12, difficulty: 3 },
    diffuseProject: { duration: 5, cost: 13, difficulty: 3 },
    effects: {
      convert: { growthBonus: 0.05, tradeBonus: 0.02, healthBonus: 0.1 },
      diffuse: { growthBonus: 0.14, tradeBonus: 0.05, healthBonus: 0.2, revenueFlat: 4 },
    },
    convertText: ['转化为技术后：人口增长 +5%，商贸略稳，疫病损失减轻（按等级）'],
    diffuseText: ['推广后：人口增长再 +14%，商贸收益 +5%，疫病损失显著降低，技术红利 +4 金/季'],
  },
  {
    id: 'fushibuji',
    name: '复式簿记',
    branch: 'commerce',
    tier: 1,
    order: 1,
    tags: ['commerce', 'law'],
    prototype: '热那亚等意大利城邦的复式簿记；卢卡·帕乔利 1494 年的总结',
    summary: '每笔交易同时记入借方与贷方，使账目可核对、资本与利润可计算，支撑合伙、信用与长期经营。',
    history: {
      cases: '复式簿记在 13—14 世纪的热那亚、威尼斯等意大利商业城邦逐渐成形；卢卡·帕乔利 1494 年在《算术、几何、比与比例概要》中系统总结。它与合伙、汇票、信用和远距离贸易相互促进。',
      borrow: '可核查的账目让钱粮与经营结果可比较、可追责，是商贸与征收的基础设施；但账本本身不会防止造假。',
      limits: '复式簿记只是工具，必须与审计、法律与信用制度配套；它最早服务于商人阶层，不会自动提高普通农户的收入。',
      sources: [
        {
          "label": "Britannica：Double-entry bookkeeping",
          "url": "https://www.britannica.com/topic/double-entry-bookkeeping"
        },
        {
          "label": "Britannica：Luca Pacioli",
          "url": "https://www.britannica.com/biography/Luca-Pacioli"
        }
      ],
    },
    prereqs: [],
    studyCost: 7,
    convertProject: { duration: 3, cost: 9, difficulty: 1 },
    diffuseProject: { duration: 4, cost: 10, difficulty: 2 },
    effects: {
      convert: { taxBonus: 0.04, tradeBonus: 0.03 },
      diffuse: { taxBonus: 0.06, tradeBonus: 0.06, revenueFlat: 6 },
    },
    convertText: ['转化为技术后：田赋征收效率 +4%，商贸收益 +3%（按等级）'],
    diffuseText: ['推广后：田赋再 +6%，商贸再 +6%，技术红利 +6 金/季'],
  },
  {
    id: 'yuanhang',
    name: '远洋帆船与罗盘',
    branch: 'commerce',
    tier: 2,
    order: 1,
    tags: ['craft', 'commerce'],
    prototype: '宋代指南针航海；15 世纪伊比利亚的卡拉维尔帆船等远洋船',
    summary: '把指南针、海图与更适合远洋的船体、帆装结合起来，使跨海航行更可预期。',
    history: {
      cases: '中国宋代已将指南针用于航海，后经阿拉伯与欧洲传播；15 世纪伊比利亚半岛的卡拉维尔帆船等结合三角帆与方帆、较深的船体与舵，支持沿非洲海岸与大西洋的远航。远航又与海图、港口、国家赞助和殖民扩张紧密相连。',
      borrow: '导航、船体、帆装与港口组织要配套；技术能打开海路，但打开之后做什么，是政治与伦理问题。',
      limits: '远洋航行直接服务于欧洲的殖民扩张、奴隶贸易与帝国暴力；早期远航死亡率极高，不是浪漫冒险。技术本身不能为这些后果开脱。',
      sources: [
        {
          "label": "Britannica：Navigation — The magnetic compass",
          "url": "https://www.britannica.com/technology/navigation-technology/The-magnetic-compass"
        },
        {
          "label": "Britannica：Caravel",
          "url": "https://www.britannica.com/technology/caravel"
        }
      ],
    },
    prereqs: ['fushibuji'],
    studyCost: 11,
    convertProject: { duration: 4, cost: 14, difficulty: 3 },
    diffuseProject: { duration: 5, cost: 16, difficulty: 3 },
    effects: {
      convert: { tradeBonus: 0.04, colonyCostReduction: 0.05, grants: ['seaColony'] },
      diffuse: { tradeBonus: 0.12, colonyCostReduction: 0.1, revenueFlat: 8 },
    },
    convertText: ['转化为技术后：可跨海拓殖东汐；商贸收益 +4%，拓殖成本略降（按等级）'],
    diffuseText: ['推广后：商贸再 +12%，拓殖成本再降，技术红利 +8 金/季'],
  },
  {
    id: 'jiaotan',
    name: '焦炭炼铁',
    branch: 'crafts',
    tier: 2,
    order: 1,
    tags: ['craft', 'military'],
    prototype: '中国宋以后的煤铁业；英国亚伯拉罕·达比 1709 年的焦炭炼铁',
    summary: '用煤与焦炭替代木炭作高炉燃料，提高炉温与铁产量，减少对森林的消耗。',
    history: {
      cases: '中国自汉代已有用煤作燃料的记载，宋以后煤铁业发展，明代《天工开物》记有煤的用法；1709 年英国亚伯拉罕·达比在科尔布鲁克代尔成功以焦炭炼铁，为更大规模、更低成本的铁产量创造条件。',
      borrow: '能源与冶金的结合能同时支撑军备、工具与生产；但需要煤矿、铁矿、运输与资本，不是“点一把火”就能实现。',
      limits: '焦炭炼铁是长期试验与地方条件结合的产物，早期质量不稳定；煤铁业扩张也带来森林、水源与矿工劳动问题。',
      sources: [
        {
          "label": "Britannica：China — Song culture",
          "url": "https://www.britannica.com/place/China/Song-culture"
        },
        {
          "label": "Britannica：Abraham Darby",
          "url": "https://www.britannica.com/biography/Abraham-Darby"
        }
      ],
    },
    prereqs: ['shuilun'],
    studyCost: 10,
    convertProject: { duration: 4, cost: 13, difficulty: 3 },
    diffuseProject: { duration: 4, cost: 14, difficulty: 3 },
    effects: {
      convert: { armyStrength: 0.06 },
      diffuse: { armyStrength: 0.1, projectSpeedBonus: 0.03, revenueFlat: 6 },
    },
    convertText: ['转化为技术后：军力 +6%（按等级）'],
    diffuseText: ['推广后：军力再 +10%，工程略快，技术红利 +6 金/季'],
  },
  {
    id: 'huoyao',
    name: '火药兵器',
    branch: 'crafts',
    tier: 3,
    order: 1,
    tags: ['craft', 'military'],
    prototype: '宋元火器；14—16 世纪欧洲的火炮与火绳枪',
    summary: '把硝石、硫黄与木炭配成的火药用于突火枪、火铳与火炮，改变攻防与军队组织。',
    history: {
      cases: '火药源于中国炼丹实践，唐末宋初开始用于火器，宋元出现突火枪、火铳等；14 世纪火药与火器技术传入欧洲，15—16 世纪火炮、火绳枪与棱堡体系互相塑造。',
      borrow: '火药武器离不开冶金、硝石供应、训练与战术组织；它可能改变力量对比，但不会自动带来“军事革命”。',
      limits: '火药并非某一文明的专利，也不是立刻终结骑士或城墙；早期火器受气候、射程与可靠性限制，军事变革是长期、多线的过程。',
      sources: [
        {
          "label": "Britannica：Gunpowder",
          "url": "https://www.britannica.com/technology/gunpowder"
        }
      ],
    },
    prereqs: ['jiaotan'],
    studyCost: 13,
    convertProject: { duration: 4, cost: 15, difficulty: 4 },
    diffuseProject: { duration: 5, cost: 17, difficulty: 4 },
    effects: {
      convert: { armyStrength: 0.1 },
      diffuse: { armyStrength: 0.16, revenueFlat: 5 },
    },
    convertText: ['转化为技术后：军力 +10%（按等级）'],
    diffuseText: ['推广后：军力再 +16%，技术红利 +5 金/季'],
  },
  {
    id: 'zhengqi',
    name: '蒸汽机',
    branch: 'crafts',
    tier: 3,
    order: 2,
    tags: ['craft'],
    prototype: '托马斯·纽科门 1712 年的大气式蒸汽机；詹姆斯·瓦特的改进',
    summary: '把燃料燃烧的热能转为可稳定输出的机械动力，突破人力、畜力与水力在位置和规模上的限制。',
    history: {
      cases: '纽科门 1712 年前后制成用于矿井排水的大气式蒸汽机；瓦特在 1760—70 年代改进了分离冷凝器、双作用与旋转运动等设计，显著提高效率，使蒸汽动力进入更多工场、矿山与后来的铁路与轮船。',
      borrow: '把煤、铁、机械加工、资本与市场需求连接起来，才会出现“蒸汽动力”的持续收益；单台机器不构成工业化。',
      limits: '早期蒸汽机耗煤多、效率低，首先服务于煤矿排水；工业化伴随严重劳动问题、城市贫困与环境污染，不能只写成技术赞歌。',
      sources: [
        {
          "label": "Britannica：Thomas Newcomen",
          "url": "https://www.britannica.com/biography/Thomas-Newcomen"
        },
        {
          "label": "Britannica：Watt steam engine",
          "url": "https://www.britannica.com/technology/Watt-steam-engine"
        }
      ],
    },
    prereqs: ['shuilun', 'jiaotan'],
    studyCost: 18,
    convertProject: { duration: 5, cost: 18, difficulty: 4 },
    diffuseProject: { duration: 6, cost: 20, difficulty: 5 },
    effects: {
      convert: { projectSpeedBonus: 0.04 },
      diffuse: { projectSpeedBonus: 0.1, taxBonus: 0.05, knowledgeFlat: 0.4, revenueFlat: 12 },
    },
    convertText: ['转化为技术后：各类项目速度略升（按等级）'],
    diffuseText: ['推广后：项目再加速，田赋征收效率 +5%，学识略增，技术红利 +12 金/季'],
  },
];

