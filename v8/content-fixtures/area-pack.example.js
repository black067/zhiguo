// W1 区域包夹具（工程夹具，非内容正文；不是替 writers 写真实区）。
// 形状 = W1.md §2 / W1-CONTENT.md 契约；状态/playable 严格按 canonical COVERAGE（OZ-01：B0○、B1–B5●）。
// 实测：node v8/tools/lint-content.mjs 会加载真实 packs/areas/oz-01..13.js（若已落盘），本夹具仅用于测试/参考。
export const AREA_PACK = {
  id: 'OZ-01',
  name: '东亚核心',
  overview: '（W1 工程夹具）黄河—长江流域的农业村落、青铜礼制与官僚帝国到近代条约口岸的长时段；真实历史为主干，深时格为明确标注的复合处境。本包仅用于验证区域包加载/校验/对账，不是内容正文。',
  sources: [
    { title: 'W1 夹具：区域包示例来源（非正文）', note: '仅示意字段结构；writers 须给真实可查来源（通史/专著/考古报告）' },
  ],
  networkNodeRefs: [
    { id: 'NET-01', name: '季风—印度洋（夹具节点）', note: '与 canonical 14 网络关联示例；非正文' },
    { id: 'NET-02', name: '丝路—草原（夹具节点）', note: '非正文' },
  ],
  networkLinks: ['NET-01', 'NET-02'],
  coverageNote: '以 canonical COVERAGE 为准；●/○ 不在此处改数字（OZ-01：B0○、B1–B5●）',
  cells: [
    {
      bandId: 'B0', id: 'OZ-01-B0', title: '深时：新石器晚期的多元中心（夹具）',
      years: { start: -10000, end: -3500 }, status: '○', playable: false,
      summary: '黄河—长江流域的农业村落与玉器礼仪网络并起；尚未形成跨区域的国家组织，祭祀与亲属秩序承担主要整合。本格为明确标注的复合处境（据考古与比较研究，非史料正文）。',
      activeConditions: ['稻作与粟作农业村落', '玉器—祭祀礼仪网络', '尚无文字与跨区域官僚'],
      forbiddenConcepts: ['把后世“专制起源”单线回填', '自由主义、民族主义等现代政治范畴（B0 不得出现）'],
      positiveExamples: [
        { name: '祖先祭祀', context: '宗族—村落祭祀', carriers: ['宗族长老', '祭司'] },
        { name: '互惠', context: '礼物交换与劳役互助', carriers: ['村社长老', '姻亲群体'] },
        { name: '神圣秩序', context: '玉器—祭坛的宇宙观', carriers: ['祭司', '仪式专家'] },
      ],
      composite: { is: true, note: '复合处境：据考古遗存与比较研究；具体人群与观念为示例，不作史料正文', attested: '农业村落、玉器与祭祀遗存', composite: '具体观念命名与人群关系为比较研究推断' },
      transitionConditions: ['农业剩余与聚落分层持续扩大', '跨聚落祭祀—交换网络形成'],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）', note: '示意' }],
      networkLinks: ['NET-01'],
    },
    {
      bandId: 'B1', id: 'OZ-01-B1', title: '早期国家：青铜礼器与方国联盟（夹具）',
      years: { start: -3500, end: -1200 }, status: '●', playable: true,
      summary: '青铜礼器、甲骨占卜与方国联盟整合中原；宗法—礼乐与册命构成统治语汇，国人、贡赋与劳役并存。本格有可玩入口（●，与 canonical 一致）。',
      activeConditions: ['青铜礼器与甲骨文字', '方国联盟与贡赋', '宗法—礼乐秩序'],
      forbiddenConcepts: ['现代民族国家观念', '“公民”“阶级”等后世分析范畴作当时自称'],
      positiveExamples: [
        { name: '王权—祭司—水利秩序', context: '祭祀—王权—水利协作', carriers: ['王', '祭司'] },
        { name: '亲属伦理', context: '宗法谱系与辈分义务', carriers: ['宗族长老'] },
      ],
      composite: { is: false, note: '真实历史为主干；具体制度细节以考古与传世文献为据（W1 夹具仅示意）' },
      transitionConditions: ['铁器与牛耕扩展', '列国竞争与编户齐民出现'],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）' }],
      networkLinks: ['NET-02'],
    },
    {
      bandId: 'B2', id: 'OZ-01-B2', title: '铁器—古典：列国变法与编户齐民（夹具）',
      years: { start: -1200, end: 500 }, status: '●', playable: true,
      summary: '铁器—牛耕与商业城市兴起，列国以变法、编户与官僚制重组；儒、法、道等学派争鸣，统一帝国在此后形成。本格有可玩入口（●）。',
      activeConditions: ['铁器—牛耕与铁铸农具', '列国变法与编户齐民', '诸子游士与官学'],
      forbiddenConcepts: ['现代“民族主义”“社会主义”', '把“民主”直接套用于列国'],
      positiveExamples: [
        { name: '变法', context: '列国更法以富国强兵', carriers: ['变法官员', '国君'] },
        { name: '民本', context: '以民为邦本的正当性主张', carriers: ['士人', '官吏'] },
      ],
      composite: { is: false, note: '真实历史为主干（W1 夹具示意）' },
      transitionConditions: ['律令制与官僚选任制度化', '丝绸之路与区域贸易扩展'],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）' }],
    },
    {
      bandId: 'B3', id: 'OZ-01-B3', title: '后古典：律令、科举与士人社会（夹具）',
      years: { start: 500, end: 1450 }, status: '●', playable: true,
      summary: '律令制、科举与租佃关系展开，商业与市镇成长；印刷与书院扩大士人网络，边疆与海上贸易重塑区域秩序。本格有可玩入口（●）。',
      activeConditions: ['律令制与科举选官', '租佃与小农家庭经营', '印刷、书院与士人网络'],
      forbiddenConcepts: ['现代“公民社会”“公共领域”', '把“资本主义萌芽”当既定事实'],
      positiveExamples: [
        { name: '变法—富强', context: '宋明变法与财政国家化', carriers: ['士大夫', '宰执'] },
        { name: '民本', context: '士大夫政治中的重民主张', carriers: ['士大夫', '书院师儒'] },
      ],
      composite: { is: false, note: '真实历史为主干（W1 夹具示意）' },
      transitionConditions: ['白银货币化与海上贸易扩张', '跨洋商路与口岸网络形成'],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）' }],
    },
    {
      bandId: 'B4', id: 'OZ-01-B4', title: '跨洋连接：白银、海贸与口岸网络（夹具）',
      years: { start: 1450, end: 1750 }, status: '●', playable: true,
      summary: '白银流入与海上贸易扩展，朝贡—口岸体制与民间商路并行；江南市镇、宗族与士绅网络繁盛，财政与边防压力并存。本格有可玩入口（●）。',
      activeConditions: ['白银流入与货币财政', '朝贡—口岸与民间海贸并行', '市镇、宗族与士绅网络'],
      forbiddenConcepts: ['把当时观念回称为“民族主义”“自由主义”', '“封建”“资本主义”等未限定语境的标签'],
      positiveExamples: [
        { name: '习惯法', context: '宗族—行会规约与地方调处', carriers: ['宗族长老', '行会首事'] },
        { name: '亲属伦理', context: '宗族谱系与乡约教化', carriers: ['士绅', '宗族长老'] },
      ],
      composite: { is: false, note: '真实历史为主干（W1 夹具示意）' },
      transitionConditions: ['条约体系与赔款财政形成', '报刊、学会与新式学堂出现'],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）' }],
    },
    {
      bandId: 'B5', id: 'OZ-01-B5', title: '条约门槛：赔款、口岸与自强变法（夹具）',
      years: { start: 1750, end: 1900 }, status: '●', playable: true,
      summary: '鸦片战争后条约口岸、赔款财政与列强压力重塑秩序；自强运动、维新与革命竞起，报刊、学会与新式学堂成为组织渠道，改良与革命路径分岔。本格有可玩入口（●）。',
      activeConditions: ['条约口岸与赔款财政', '报刊、学会与新式学堂', '列强竞争与边疆危机'],
      forbiddenConcepts: ['把“现代化”写成必然单线', '把“半殖民地半封建”当作无需论证的本质标签'],
      positiveExamples: [
        { name: '变法自强', context: '条约压力下的自强—维新诉求', carriers: ['维新士人', '地方督抚'] },
        { name: '民权—议会—权利', context: '经译介引入的议会与权利话语（19 世纪后期）', carriers: ['报刊主笔', '学会'] },
      ],
      composite: { is: false, note: '真实历史为主干；具体处境在 W4 席位包中按入局年分写（W1 夹具示意）' },
      transitionConditions: [],
      sources: [{ title: 'W1 夹具：区域包示例来源（非正文）' }],
      networkLinks: ['NET-01'],
    },
  ],
  gaps: ['W1 夹具：本包不是 OZ-01 的正式内容；正式区包见 v8/src/content/packs/areas/oz-01.js（writers 产出）'],
};
export default AREA_PACK;
