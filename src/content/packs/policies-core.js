// 核心方略包（12 条）。新增方略/文教请另建 packs/*.js 内容包。

export const policyBranches = {
  governance: { id: 'governance', name: '治道', order: 1, blurb: '谁被治理、由谁核查、政令如何抵达乡里。' },
  livelihood: { id: 'livelihood', name: '生计', order: 2, blurb: '田土、仓廪与工商，决定钱粮从何而来。' },
  military: { id: 'military', name: '军旅', order: 3, blurb: '兵从何来、粮从何出、边地如何守住。' },
  culture: { id: 'culture', name: '文教', order: 4, blurb: '知识由谁生产、由谁传承，人心如何归附。' },
};

export const policies = [
  {
    id: 'bianhu',
    name: '编户齐民',
    tree: 'policy',
    branch: 'governance',
    tier: 1,
    order: 1,
    tags: ['law'],
    prototype: '秦汉编户齐民与户籍登记；罗马人口普查（census）',
    summary: '把散居的人口按户编入册籍，作为赋役、治安与治理的基础。',
    history: {
      cases: '战国至秦汉逐步以户为单位登记民户，民众与国家之间形成直接的赋役关系；罗马自共和时期起由监察官主持人口与财产普查，用于征兵与征税。',
      borrow: '先把“谁、多少、在哪里”弄清楚，再谈征税、授田与常备军；没有簿籍，后面的政策只能凭人情与估算。',
      limits: '登记越细，征调能力越强，逃户、隐匿与胥吏勒索也越多；编户不是现代公民身份，更不能等同于现代户籍福利。',
      sources: [
        {
          "label": "Britannica：Census",
          "url": "https://www.britannica.com/science/census"
        },
        {
          "label": "《中国大百科全书》：民户",
          "url": "https://www.zgbk.com/ecph/words?SiteID=1&ID=674492&Type=bkztb&SubID=1078"
        },
        {
          "label": "Wikipedia：Hukou",
          "url": "https://en.wikipedia.org/wiki/Hukou"
        }
      ],
    },
    conditions: { minLegitimacy: 45 },
    project: { duration: 4, cost: 11, difficulty: 2 },
    effects: { capacity: 1, taxBonus: 0.12, complianceBonus: 2 },
    unlocks: [],
    faction: { commoners: 2, nobles: -2 },
    distortion: {
      extraCost: 2,
      faction: { commoners: -1 },
      text: '户籍成了敲诈的底册，僻远之民隐匿户口，数字好看而实征不足。',
    },
    effectsText: ['治理容量 +1', '田赋征收效率 +12%', '政策与设治的偏差略微降低'],
    distortionText: '户籍成了敲诈的底册，僻远之民隐匿户口，数字好看而实征不足。',
  },
  {
    id: 'kaoke',
    name: '考课上计',
    tree: 'policy',
    branch: 'governance',
    tier: 2,
    order: 2,
    tags: ['law', 'learning'],
    prototype: '秦汉上计制度与吏员考课；后世考课法',
    summary: '以簿籍汇报户口、垦田、钱谷与实绩，并据以升降官吏。',
    history: {
      cases: '汉代郡国每年遣吏“上计”京师，呈报户口、垦田、钱谷等；历代又发展出对官吏德、能、勤、绩的考课。其效果取决于簿籍真实、监察独立与考课结果是否兑现。',
      borrow: '让官署对结果负责，而不只是对命令负责；但考课必须与核实、审计配套，否则只会多出一堆好看的报表。',
      limits: '考课容易变成填表与人事倾轧，上级包庇、数字造假常见；它不能替代外部监督与民众申诉。',
      sources: [
        {
          "label": "《中国大百科全书》：上计制度",
          "url": "https://www.zgbk.com/ecph/words?ID=674439&SiteID=1"
        },
        {
          "label": "邓小南《西汉官吏考课制度初探》（北京大学 ccj 平台 PDF）",
          "url": "https://ccj.pku.edu.cn/Article/DownLoad?id=271015366&&type=ArticleFile"
        }
      ],
    },
    conditions: {
      policies: ['bianhu'],
      minLegitimacy: 50,
      minFaction: { scholars: 40 },
    },
    project: { duration: 4, cost: 12, difficulty: 2 },
    effects: { capacity: 1, complianceBonus: 5, taxBonus: 0.03 },
    unlocks: [{ type: 'structure', id: 'bureaucracy' }],
    faction: { scholars: 2, nobles: -1 },
    distortion: {
      extraCost: 2,
      faction: { scholars: -1 },
      text: '考课成了填表粉饰，上计之数好看而实情难问。',
    },
    effectsText: ['治理容量 +1', '政策、设治与推广的偏差 −5', '田赋征收效率 +3%', '解锁组织架构：科层'],
    distortionText: '考课成了填表粉饰，上计之数好看而实情难问。',
  },
  {
    id: 'junxian',
    name: '郡县统辖',
    tree: 'policy',
    branch: 'governance',
    tier: 3,
    order: 3,
    tags: ['law'],
    prototype: '秦朝郡县制与汉代郡国并行；罗马行省（provinciae）',
    summary: '以派任长官、层级官署与统一律令直接治理新并入的地区，取代旧族自治。',
    history: {
      cases: '秦统一后废封建、设郡县，官吏由中央任免；罗马在意大利盟友之外设行省，由元老院或皇帝派总督治理，行省内部仍保留大量地方共同体与包税商。两者都不是“完全抹平地方”，而是中央与地方精英的持续谈判。',
      borrow: '直接治理能把新地区编入同一套赋役与法律，但必须有识字官吏、交通与考核支撑；否则只是换了一块招牌。',
      limits: '郡县化常伴随旧贵族失势、地方认同受挫与地方豪强改头换面继续把持；中央派官不等于中央真正控制乡里。',
      sources: [
        {
          "label": "Britannica：Qin dynasty",
          "url": "https://www.britannica.com/topic/Qin-dynasty"
        },
        {
          "label": "Britannica：How did the Qin dynasty govern its empire?",
          "url": "https://www.britannica.com/question/How-did-the-Qin-dynasty-govern-its-empire"
        }
      ],
    },
    conditions: {
      policies: ['kaoke'],
      minControl: 3,
      excludeForms: ['tribal'],
      minLegitimacy: 55,
    },
    project: { duration: 5, cost: 16, difficulty: 3 },
    effects: { capacity: 2, taxBonus: 0.08, integrateBonus: 0.15, complianceBonus: 2 },
    unlocks: [],
    faction: { nobles: -5, scholars: 2, commoners: 2 },
    distortion: {
      extraCost: 3,
      faction: { nobles: -2 },
      text: '郡县空有其名，地方豪右仍把持乡里，派来的长官反成了他们的座上客。',
    },
    effectsText: ['治理容量 +2', '田赋征收效率 +8%', '设治质量提升', '制度执行的偏差略微降低'],
    distortionText: '郡县空有其名，地方豪右仍把持乡里，派来的长官反成了他们的座上客。',
  },
  {
    id: 'shoutian',
    name: '授田安民',
    tree: 'policy',
    branch: 'livelihood',
    tier: 1,
    order: 1,
    tags: ['farming', 'law'],
    prototype: '北魏至隋唐的均田制',
    summary: '把国家掌握的无主地、荒地与部分还授田按丁口授给农户，换取租调与兵役义务。',
    history: {
      cases: '北魏开始、隋唐沿用的均田制，将国家掌握的田土按丁口授给农民，受田者承担租调与役；唐代中期以后土地兼并、人口流动与财政危机使均田难以为继，转而以两税法为主。均田并未消灭地主大土地所有制。',
      borrow: '给承担赋役的农户稳定的土地预期，能同时提高生产与国家能力；但前提是国家真有可支配的田，且有清丈与登记。',
      limits: '可授之田有限，人口增长与土地兼并会侵蚀制度；强行收夺旧族田产会激起激烈反弹，不能把它浪漫化为“耕者有其田”。',
      sources: [
        {
          "label": "Britannica：Equal-field system",
          "url": "https://www.britannica.com/topic/equal-field-system"
        }
      ],
    },
    conditions: { policies: ['bianhu'], minFaction: { commoners: 45 } },
    project: { duration: 4, cost: 10, difficulty: 2 },
    effects: { foodBonus: 0.12, growthBonus: 0.2 },
    unlocks: [],
    faction: { commoners: 4, nobles: -2 },
    distortion: {
      extraCost: 1,
      faction: { commoners: -2 },
      text: '良田授给了豪强，贫户得薄田而仍须纳赋，安民反成扰民。',
    },
    effectsText: ['粮食产出 +12%', '人口增长加快', '平民支持上升、贵胄略不满'],
    distortionText: '良田授给了豪强，贫户得薄田而仍须纳赋，安民反成扰民。',
  },
  {
    id: 'changping',
    name: '常平仓廪',
    tree: 'policy',
    branch: 'livelihood',
    tier: 2,
    order: 2,
    tags: ['farming', 'livelihood'],
    prototype: '李悝平籴与汉代常平仓',
    summary: '丰年由官府收购余粮，歉年平价出售或赈济，以稳定粮价、避免“谷贱伤农、谷贵伤民”。',
    history: {
      cases: '战国李悝在魏国推行平籴，汉宣帝时耿寿昌奏设常平仓，丰年增价收粮、歉年减价出粜以备军需与赈济；唐、宋、明、清皆有不同形态的常平仓、义仓。实际操作中常因仓吏侵盗、地方财政挪用与储粮损耗而走样。',
      borrow: '用储备平抑季节性与灾荒波动，是农业社会最直接的风险管理；但关键不只是“设一个仓”，而是仓由谁管、账由谁查、粮由谁调。',
      limits: '仓储有巨大的保管与损耗成本；决策者未必能判断“何时该收、何时该放”，常平仓也可能被豪商、地方官或包干者把持为牟利工具。',
      sources: [
        {
          "label": "Britannica：Ever-normal granary",
          "url": "https://www.britannica.com/topic/ever-normal-granary"
        },
        {
          "label": "学习时报：《平籴法——中国古代稳粮价保民生的长效之举》",
          "url": "https://www.studytimes.cn/wscy/202511/t20251107_84107.html"
        }
      ],
    },
    conditions: { policies: ['shoutian'], minTreasury: 160 },
    project: { duration: 4, cost: 13, difficulty: 2 },
    effects: { famineRelief: 35 },
    unlocks: [],
    faction: { commoners: 3 },
    distortion: {
      extraCost: 3,
      faction: { commoners: -3 },
      text: '常平仓被包揽，贱时压价收粮，贵时闭仓待涨，仓廪反而助长了囤积。',
    },
    effectsText: ['获得饥荒缓冲，减轻缺粮冲击', '平民支持上升', '占用一个官署名额并需持续维护'],
    distortionText: '常平仓被包揽，贱时压价收粮，贵时闭仓待涨，仓廪反而助长了囤积。',
  },
  {
    id: 'gongshang',
    name: '工商特许',
    tree: 'policy',
    branch: 'livelihood',
    tier: 3,
    order: 3,
    tags: ['commerce', 'law'],
    prototype: '威尼斯 1474 年专利法；英国 1624 年《垄断法》；荷兰与英国东印度公司等特许公司',
    summary: '以专利、特许状与受保护的特许经营，把新技术与新商路变成可预期的收益。',
    history: {
      cases: '威尼斯于 1474 年颁布保护发明者权益的法令，被视为现代专利制度的重要先声；英国 1624 年《垄断法》限制王室滥授垄断，同时保留真正的发明专利；16—17 世纪荷兰、英国等以特许状组建东印度公司等，将贸易垄断、殖民与股份资本结合。',
      borrow: '给创新者与远洋冒险者一个可预期的回报，能把“技术”与“盈利”接起来；但特许一旦变成排他特权，就会压制竞争、抬价与寻租。',
      limits: '特许公司常与暴力垄断、殖民掠夺相连，并非单纯的企业制度创新；专利也并非越强越好，“包干”式特许在游戏中会放大走样与不平等。',
      sources: [
        {
          "label": "Britannica：Patent",
          "url": "https://www.britannica.com/topic/patent"
        },
        {
          "label": "Britannica：Statute of Monopolies",
          "url": "https://www.britannica.com/topic/Statute-of-Monopolies"
        },
        {
          "label": "Britannica：Chartered company",
          "url": "https://www.britannica.com/money/chartered-company"
        }
      ],
    },
    conditions: { techs: ['fushibuji'], minLegitimacy: 50 },
    project: { duration: 4, cost: 12, difficulty: 2 },
    effects: { tradeBonus: 0.12, diffusionRevenueBonus: 0.25 },
    unlocks: [{ type: 'structure', id: 'franchise' }],
    faction: { commoners: 1, scholars: 1 },
    distortion: {
      extraCost: 2,
      faction: { commoners: -1 },
      text: '特许成了坐收的专利，价高而货劣，小民反受其累。',
    },
    effectsText: ['商贸收益 +12%', '技术推广的技术红利 +25%', '平民与士人略受鼓舞', '解锁组织架构：包干'],
    distortionText: '特许成了坐收的专利，价高而货劣，小民反受其累。',
  },
  {
    id: 'yubing',
    name: '寓兵于农',
    tree: 'policy',
    branch: 'military',
    tier: 1,
    order: 1,
    tags: ['military', 'farming'],
    prototype: '西魏至唐的府兵制；罗马共和国早期的公民兵',
    summary: '授田给承担兵役的农户，平时务农、战时自备或部分自备装备从征，以较低常备成本获得兵员与防御力量。',
    history: {
      cases: '西魏宇文泰创府兵，经北周、隋至唐前期发展，府兵从军府领受田土并轮番宿卫、出征；罗马共和国早期公民按财产等级自备武装，战时服役。两者都依赖土地、公民身份与服役义务的稳定结合。',
      borrow: '把土地、公民身份与守卫家园的义务联系起来，能在财政有限时撑起国防；适合防御与守土，不适合长期远征。',
      limits: '府兵地位下降、土地不足或长期征战会使农户破产、逃亡，制度难以为继；自备战马与装备也限制了装备标准化。',
      sources: [
        {
          "label": "Britannica：Fubing system",
          "url": "https://www.britannica.com/topic/fubing-system"
        },
        {
          "label": "《中国大百科全书》：府兵制",
          "url": "https://www.zgbk.com/ecph/words?SiteID=1&ID=671751&Type=bkztb&SubID=1072"
        }
      ],
    },
    conditions: { policies: ['shoutian'], minFaction: { commoners: 45 } },
    project: { duration: 3, cost: 9, difficulty: 2 },
    effects: { defenseBonus: 0.12, armyStrength: 0.03 },
    unlocks: [],
    faction: { military: 2, commoners: 1 },
    distortion: {
      extraCost: 1,
      faction: { commoners: -1 },
      text: '兵农交困，农时夺于操练，田亩反荒。',
    },
    effectsText: ['守土防御 +12%', '军力略增', '军旅与平民小幅支持'],
    distortionText: '兵农交困，农时夺于操练，田亩反荒。',
  },
  {
    id: 'changbei',
    name: '常备军制',
    tree: 'policy',
    branch: 'military',
    tier: 2,
    order: 2,
    tags: ['military', 'law'],
    prototype: '罗马马略改革后的职业军团；唐中后期募兵；近代常备军',
    summary: '由国家长期供养职业或半职业士兵，以军饷、训练与军法替代临时征发。',
    history: {
      cases: '罗马共和国末期的马略改革放宽征兵财产资格，许多无地者以从军为业，军团日益依附将领；唐代府兵败坏后改以募兵为主的节度、禁军体系，战斗力集中却带来军费与藩镇问题；近代欧洲常备军与国家财政、文官政府相互塑造。',
      borrow: '专业化训练与稳定军饷能提升战斗力，是主动征战与长期防务的基础；但常备军要花大钱，还可能在文官控制薄弱时成为政治上的独立力量。',
      limits: '马略改革与唐募兵都伴随军人干政、将领拥兵与财政负担；职业化不是“免费强军”，必须配套监督、军饷与文官控制。',
      sources: [
        {
          "label": "Britannica：Gaius Marius",
          "url": "https://www.britannica.com/biography/Gaius-Marius"
        }
      ],
    },
    conditions: { policies: ['bianhu', 'yubing'], minTreasury: 200 },
    project: { duration: 4, cost: 15, difficulty: 3 },
    effects: { armyStrength: 0.16 },
    unlocks: [{ type: 'selection', id: 'merit' }],
    faction: { military: 4, commoners: -1 },
    distortion: {
      extraCost: 3,
      faction: { military: -1 },
      text: '军饷被克扣，将多而兵疲，徒耗府库。',
    },
    effectsText: ['军力 +16%', '军旅支持上升、平民略增负担', '解锁选拔机制：功绩', '需持续承担军费'],
    distortionText: '军饷被克扣，将多而兵疲，徒耗府库。',
  },
  {
    id: 'tuntian',
    name: '屯田拓殖',
    tree: 'policy',
    branch: 'military',
    tier: 3,
    order: 3,
    tags: ['military', 'farming'],
    prototype: '汉代西域屯田与曹操许下屯田；罗马的殖民城（coloniae）',
    summary: '组织军人、移民与边民在边地屯垦，平时生产、战时守御，以较低成本把新拓地区稳住。',
    history: {
      cases: '汉唐在西域、河西等地设屯田，以戍卒、移民垦种，兼供军粮与交通；曹操在许下募民屯田，后推广各地；罗马则向殖民地移民，以土地吸引退伍兵与公民，建立忠于国家的据点。',
      borrow: '把拓殖与粮食、防务结合起来，边地才站得住；否则拓殖只是地图上多了一块颜色。',
      limits: '屯田兵民往往负担沉重，边地将领坐大、侵占屯田与役使屯户常见；罗马殖民也常伴随对当地人的驱逐与冲突。',
      sources: [
        {
          "label": "中国社会科学网：《屯田戍边——赵充国治理青海的历史镜鉴》",
          "url": "https://cssn.cn/lsx/lsx_zgs/202607/t20260728_6061207.shtml"
        },
        {
          "label": "Wikipedia：Tuntian",
          "url": "https://en.wikipedia.org/wiki/Tuntian"
        },
        {
          "label": "Britannica：Colony (ancient Roman settlement)",
          "url": "https://www.britannica.com/topic/colony-ancient-Roman-settlement"
        }
      ],
    },
    conditions: { policies: ['yubing'] },
    project: { duration: 3, cost: 10, difficulty: 2 },
    effects: { colonyCostReduction: 0.3, colonySpeedBonus: 0.1, integrateBonus: 0.05 },
    unlocks: [],
    faction: { military: 1, commoners: 1 },
    distortion: {
      extraCost: 2,
      faction: { commoners: -2 },
      text: '屯垦者被役使如奴，边地逃亡相属，屯田反成祸源。',
    },
    effectsText: ['拓殖成本 −30%', '拓殖速度提升', '设治略快', '边地冲突风险上升'],
    distortionText: '屯垦者被役使如奴，边地逃亡相属，屯田反成祸源。',
  },
  {
    id: 'xueguan',
    name: '学馆养士',
    tree: 'policy',
    branch: 'culture',
    tier: 1,
    order: 1,
    tags: ['learning', 'law'],
    prototype: '齐稷下学宫、柏拉图学园、阿拔斯王朝智慧宫（House of Wisdom）',
    summary: '由国家或显贵资助学馆，聚士人讲学、整理典籍、培养文书与教师，使知识生产不再只靠偶然的师徒相传。',
    history: {
      cases: '稷下学宫汇集各家学者，“不治而议论”；柏拉图在雅典设学园；阿拔斯王朝在巴格达设智慧宫，组织翻译、研究与藏书。它们都由赞助者供给资源，也都依赖赞助者的政治需要与容忍度。',
      borrow: '稳定资助一批可以思考、记录与教学的人，会持续产生学识与合格的文书；但学馆要时间与余粮，也可能变成空谈、党争或干禄之地。',
      limits: '古代学馆多服务于少数精英，与大众识字率相距甚远；官办后可能受意识形态与科举指挥棒支配。“兴学”并不自动等于开放与自由。',
      sources: [
        {
          "label": "Wikipedia：Jixia Academy",
          "url": "https://en.wikipedia.org/wiki/Jixia_Academy"
        },
        {
          "label": "Britannica：Plato",
          "url": "https://www.britannica.com/biography/Plato"
        },
        {
          "label": "Britannica：Bayt al-Hikmah",
          "url": "https://www.britannica.com/place/Bayt-al-Hikmah"
        }
      ],
    },
    conditions: { minLegitimacy: 45, minGrain: 120 },
    project: { duration: 4, cost: 12, difficulty: 1 },
    effects: { knowledgeFlat: 2.2, investigationBonus: 0.25 },
    unlocks: [],
    faction: { scholars: 4, commoners: -1 },
    distortion: {
      extraCost: 2,
      faction: { scholars: -1 },
      text: '学馆变成清谈与干禄之所，只耗粮而不出实学。',
    },
    effectsText: ['每季学识 +2.2', '调查质量提升', '士人支持上升、平民略觉负担'],
    distortionText: '学馆变成清谈与干禄之所，只耗粮而不出实学。',
  },
  {
    id: 'shutongwen',
    name: '书同文',
    tree: 'policy',
    branch: 'culture',
    tier: 2,
    order: 2,
    tags: ['learning', 'law'],
    prototype: '秦统一后“书同文”及车同轨、统一度量衡等标准化措施',
    summary: '统一官方文书、字形、度量与公文格式，使跨地域的政令、簿籍与考核能够互通。',
    history: {
      cases: '秦统一六国后推行书同文，以小篆等规范文字，并统一度量衡、车轨等，便利政令与赋役运作；但秦的严苛徭役与思想控制也激起强烈反抗。标准化的收益需要与地方成本一起看。',
      borrow: '共同文字与标准能大幅降低治理、调查与整合成本；但标准不能一夜之间被所有人接受，必须靠学校、书籍与地方吏员的长期训练。',
      limits: '标准化会压低地方语言与旧精英的地位，执行过急会招致抵抗；它本身不是“文明进步”的自动证明，也可能服务于更严密的征调与控制。',
      sources: [
        {
          "label": "Britannica：Qin dynasty",
          "url": "https://www.britannica.com/topic/Qin-dynasty"
        },
        {
          "label": "《中国大百科全书》专题：书同文",
          "url": "https://sgxt.zgbk.com/c/2021-06-10/55910.shtml"
        }
      ],
    },
    conditions: { policies: ['xueguan'], techs: ['zaozhi'] },
    project: { duration: 4, cost: 13, difficulty: 2 },
    effects: { complianceBonus: 4, integrateBonus: 0.12, investigationBonus: 0.15 },
    unlocks: [],
    faction: { scholars: 2, nobles: -2 },
    distortion: {
      extraCost: 1,
      faction: { commoners: -1 },
      text: '字虽同而吏不解乡语，文书愈繁，小民愈困。',
    },
    effectsText: ['政策、设治与推广的偏差 −4', '设治质量提升', '调查质量提升', '士人支持上升、旧贵胄不安'],
    distortionText: '字虽同而吏不解乡语，文书愈繁，小民愈困。',
  },
  {
    id: 'keju',
    name: '科举取士',
    tree: 'policy',
    branch: 'culture',
    tier: 3,
    order: 3,
    tags: ['learning', 'law'],
    prototype: '隋唐科举制及其后世演变',
    summary: '以分科考试择取士人进入官僚体系，让出身较低但有能力者获得上升通道，并把选官权收归国家。',
    history: {
      cases: '隋唐以进士、明经等科取士，宋代扩大取士规模并完善糊名、誊录等防弊之法，明清以八股文取士。科举扩大了统治基础、促进了识字与儒学传播，但也把学校与思想引向应试，并长期排斥工商与实务知识。',
      borrow: '用相对客观的考试取代纯门第与私人举荐，能提高官僚的基本识字与规矩水平，并给平民一个可预期的上升通道；但考试内容决定它吸引什么样的人。',
      limits: '科举长期以经义辞章为主，重记忆与文采，轻实务与创新；它也造成“万般皆下品”的士人特权，女性、匠人、商人多被排除。不能把它等同于现代的平等与专业文官制度。',
      sources: [
        {
          "label": "Britannica：Chinese examination system",
          "url": "https://www.britannica.com/topic/Chinese-examination-system"
        },
        {
          "label": "Britannica：Chinese civil service",
          "url": "https://www.britannica.com/topic/Chinese-civil-service"
        }
      ],
    },
    conditions: {
      policies: ['xueguan', 'shutongwen'],
      techs: ['huozi'],
    },
    project: { duration: 5, cost: 16, difficulty: 3 },
    effects: { capacity: 1, taxBonus: 0.04, complianceBonus: 3 },
    unlocks: [{ type: 'selection', id: 'exam' }],
    faction: { commoners: 4, scholars: 3, nobles: -4 },
    distortion: {
      extraCost: 2,
      faction: { commoners: -2 },
      text: '科场成了门生故吏的渊薮，登第者知经术而不知民事。',
    },
    effectsText: ['治理容量 +1', '田赋征收效率 +4%', '制度执行偏差 −3', '解锁选拔机制：考试', '平民与士人支持上升、贵胄不满'],
    distortionText: '科场成了门生故吏的渊薮，登第者知经术而不知民事。',
  },
];

