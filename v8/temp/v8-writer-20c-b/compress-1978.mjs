import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.east-asia-core.china-reform-1978.js';
const raw = readFileSync(f, 'utf8');
const p = JSON.parse(raw.match(/export const EXT20_SEAT = ([\s\S]*);\nexport default EXT20_SEAT;/)[1]);
const o = p.objects, d = p.dossier, st = p.seat;
const han = (t) => (JSON.stringify(t).match(/[\u4e00-\u9fff]/g) || []).length;
// ---- seat ----
st.entry_card = {
  who_rules: '1978 中共中央（邓小平/陈云/胡耀邦/华国锋）/公社/生产队/国企/工人/知青/农民/港澳/外资；文革后经济民生困难。',
  promise: '实事求是/思想解放—农业（包产到户）/工业（国企/价格双轨）/科技教育/开放（港澳/外资/沿海）回应民生/困难。',
  who_waits_for_failure: '农民/工人/知青/地方/港澳/外资；改革派；保守/计划。',
  debts: ['农民：包产到户/粮食/负担', '工人/知青：就业/返城/价格', '地方/沿海：开放/外资/自主', '保守/计划：稳定/秩序/“两个凡是”'],
  bottlenecks: ['1978.5 真理标准讨论；1978.11—12 中央工作会议/三中全会', '公社/统购/国企/价格/就业', '党内改革争论/人事/路线', '1980 特区/1989/1992/入世为后续'],
  undercurrents: ['实事求是/思想解放/改革—改革派/地方/理论界', '包产到户/农业—小岗/农民/贫困地区', '国企/价格双轨/就业—工人/知青', '港澳/外资/沿海—开放/特区（后续）'],
  paths: ['改革/开放—三中全会/包产到户/国企/教育/科技', '稳定/计划/“两个凡是”—保守/缓行', '1980 特区/1989/1992/入世为后续'],
  regions: ['OZ-01'], world_mode: 'historical_mixed',
};
st.visibility = '《三中全会以来重要文献选编》/《邓小平文选》/报刊/地方档案/回忆录与 Vogel、Naughton、Walder 等研究；农民/工人/知青多经他者/后世记录。';
st.composite_mark = { type: 'mixed', reason: '1978 三中全会/包产到户/国企/价格双轨/开放据档案/文献/研究；农民/工人/知青/妇女/贫困地区经验多为复合/推断。', attested_part: '1978.5 真理标准讨论；11—12 中央工作会议/12 三中全会；包产到户/小岗；国企/价格双轨/科技/教育；港澳/外资/沿海（1980 后续）。', composite_part: '农民/工人/知青/妇女/贫困地区/环境的日常、比例、心态多为后世研究重构；不冒充确证。' };
st.evidence = (st.evidence || []).slice(0, 2).map((e, i) => ({ ...e, statement: i === 0 ? '1978.5 真理标准讨论/11—12 中央工作会议/12 三中全会—实事求是/改革开放/农业/国企/科技/教育；多行动者。' : '1980 特区/1989/1992 南巡/入世为后续，不写入 1978 已发生。' }));
st.disputes = (st.disputes || []).slice(0, 2);
st.horizon = '1978 起一至数年：真理标准讨论/中央工作会议/三中全会—包产到户/国企/价格双轨/科技教育/港澳外资沿海；1980 特区/1989/1992/入世为后续。';
st.composite_note = '主干据档案/文献/研究；农民/工人/知青/妇女/贫困地区经验与比例多为复合/推断。';
// ---- events ----
for (const e of o.events) {
  e.summary = '1978.11—12 中央工作会议/12 三中全会—实事求是/思想解放/改革开放/农业/国家建设；改革派/华国锋/地方/农民/工人/知青/港澳；选择：改革路线或稳定/计划优先；承担者：农民/工人/知青/地方/贫困地区/环境；不写“必然成功/西方恩赐/单一英雄”。';
  const fixH = (h, o2) => {
    h.who_orders = o2.orders; h.who_executes = o2.execs; h.who_bears = o2.bears; h.harms = o2.harms; h.text_concise = o2.c; h.text_explicit = o2.x;
    h.accounting = { counted: o2.counted, uncounted: o2.uncounted, note: '不设总分/善良分；不奖惩苦难。' };
  };
  const opts = e.options;
  fixH(opts[0].H, { orders: '邓小平/陈云/胡耀邦/改革派—实事求是/改革/开放', execs: '中央/地方/干部/农民/工人/知青', bears: ['农民/农村妇女/儿童/贫困地区/工人/知青/城市贫民', '环境/不平等/地区差距'], harms: ['改革/震荡/就业/返城/通胀/负担/落差', '环境/不平等/地区差距—工人/农民代价'], c: '1978.12 三中全会—实事求是/改革/开放/农业/国家建设；农民/工人/知青/地方承担；环境/不平等并写。', x: '1978.12 三中全会—实事求是/改革开放/农业/国企/科技/教育/国家建设；改革派/地方/农民/工人/知青/港澳；农民/工人/知青/妇女/贫困地区承受就业/返城/通胀/负担/环境/不平等（条件性；简略可切具体）；非“必然成功/西方恩赐/单一英雄”。', counted: ['改革派/地方/农民/工人/知青—改革/开放/受益'], uncounted: ['农民/工人/知青/妇女/贫困地区/环境/不平等—代价/风险'] });
  fixH(opts[1].H, { orders: '华国锋/汪东兴/中央保守/计划—稳定/继承/“两个凡是”', execs: '中央/国务院/计划/国企/公社/地方', bears: ['农民/小岗/知青/工人/地方/知识分子', '贫困地区/环境/不平等'], harms: ['改革/开放/包产到户/国企—延迟/缩水；农民/知青/工人代价', '计划/统购/就业/待业/负担'], c: opts[1].H.text_concise || '1978 稳定/计划优先，改革与开放缓行；农民/知青/工人/地方受损。', x: '1978 稳定/计划/“两个凡是”优先，改革/开放/包产到户/国企缓行：华国锋/中央/计划/国企/公社；农民/小岗/知青/工人/地方/知识分子承受改革延后/统购/负担/待业（条件性；简略）；非“稳定必然/保守必然/失败”。', counted: ['华国锋/中央/计划/国企—稳定/计划'], uncounted: ['农民/知青/工人/地方/知识分子/环境—改革延后/代价'] });
  if (e.defaultOutcome && e.defaultOutcome.H) {
    fixH(e.defaultOutcome.H, { orders: '中共中央/改革派/华国锋—改革/稳定/争论', execs: '中央/地方/干部/农民/工人/知青', bears: ['农民/农村妇女/儿童/贫困地区/工人/知青/城市贫民', '改革派/地方/环境/不平等'], harms: ['改革/开放/包产到户/国企未落实或走样：就业/返城/粮食/负担/环境/不平等', '农民/工人/知青/妇女/贫困地区—代价/风险'], c: '1978 三中全会/改革/开放未落实或走样；农民/工人/知青/地方/环境承担。', x: '1978 三中全会/改革/开放/包产到户/国企未落实或走样：农民/工人/知青/妇女/贫困地区承受粮食/就业/返城/负担/环境/不平等代价（条件性；简略）；改革派/地方/知识分子—被争论；非“必然成功/必然失败/已完成”。', counted: ['中共中央/改革派/华国锋—改革/稳定/争论'], uncounted: ['农民/工人/知青/妇女/贫困地区/环境—代价'] });
  }
}
// ---- outcome ----
for (const x of o.outcomes) {
  x.text_explicit = '1978.5 真理标准讨论/11—12 中央工作会议/12 三中全会—实事求是/思想解放/改革/开放；包产到户/小岗/农业；国企/价格双轨/就业；科技/教育；港澳/外资/沿海；农民/工人/知青/地方/环境/贫困地区承受代价/风险/不平等（条件性；简略可切具体）；1980 特区/1989/1992/入世为后续；非“必然成功/西方恩赐/单一英雄/单纯进步/单纯灾难”。';
  x.distribution = '改革派/农民/工人/知青/知识分子/地方/沿海/港澳/外资—受益/条件性；农民/工人/知青/妇女/贫困地区/环境—代价/风险。';
  x.magnitude = { basis: (x.magnitude && x.magnitude.basis ? '1978 改革/包产到户/开放等无单一确数；统计有争议；不写精确数字；以示意/估算标注。' : '示意/估算。'), note: '不写具体数字；不写“必然/唯一”。' };
  if (x.memory) x.memory = { note: '《三中全会以来重要文献选编》/《邓小平文选》/报刊/回忆录/后世研究（Vogel、Naughton、Walder）记 1978；农民/工人/知青多经他者记录。' };
  x.contestation = [{ note: '改革/包产到户/国企/开放/环境/不平等/成败有争议；多立场；不写单一结论/精确数字。' }];
  x.accounting = { counted: ['改革派/地方/农民/工人/知青/港澳/外资—改革/开放/受益'], uncounted: ['农民/工人/知青/妇女/贫困地区/环境—代价/风险'], note: '不设总分/善良分/统一胜利/排名；不奖惩苦难。' };
}
// ---- goal ----
for (const g of o.goalClusters) {
  g.genealogy.coalition_interests = ['改革派：实事求是/改革/开放', '华国锋/中央/计划：稳定/“两个凡是”/计划', '农民/小岗：包产到户/自主/粮食', '工人/知青/地方/沿海：就业/返城/开放'];
  g.genealogy.dependencies = ['中央工作会议/三中全会/真理标准讨论', '公社/小岗/包产到户；国企/价格双轨/就业', '港澳/外资/沿海；环境/不平等'];
  g.genealogy.external_pressures = ['中央保守/“两个凡是”/计划', '工人/知青/农民/地方—就业/返城/负担', '环境/不平等/地区差距'];
  g.genealogy.path_dependencies = ['1978.5 真理标准讨论；11—12 中央工作会议/三中全会', '1979—80 包产到户/价格双轨/特区', '1980 特区/1989/1992/入世为后续'];
  g.genealogy.historical_commitments = ['实事求是/思想解放；包产到户/国企/开放；环境/不平等'];
  g.deviation_cost = { coalition: '支持/合作受损', current: '正当性/信任受损', note: '不必为固定惩罚数值。' };
  if (g.evidence && g.evidence[0]) g.evidence[0].statement = '1978 三中全会/改革/开放/包产到户/国企/环境/不平等；多行动者/争议。';
  g.reinterpretation_options = (g.reinterpretation_options || []).slice(0, 1).map((x) => '“改革/三中全会/开放”可被改革派/保守/农民/工人/地方/外资/后世研究重释（成功/失败/西方恩赐/必然/断裂）；反对“必然成功/西方恩赐/单一英雄”。');
  g.horizon = '1978—（三中全会/包产到户/国企/价格双轨/开放）；1980 特区/1989/1992/入世为后续；环境/不平等并写。';
  g.tensions = ['改革派 vs 华国锋/中央/计划/“两个凡是”', '公社/统购 vs 农民/小岗/包产到户', '农民/工人/知青/地方—改革/代价 vs 环境/不平等/地区差距'];
}
// ---- relations fields ----
for (const r of o.relations) {
  r.fields = { possession_control: '土地/资源—占有/控制（条件性）。', labor_coercion_consent: '劳动/义务/合作/抵抗（条件性）。', surplus_extraction: '租税/提取/再分配（条件性）。', exchange_credit_redistribution: '交换/信贷/再分配（条件性）。', membership_exit: '身份/成员/退出（条件性）。', legitimation_opposition: '正当性/反对（条件性）。' };
  r.terms = (r.terms || []).slice(0, 2);
  r.reversal_paths = (r.reversal_paths || []).slice(0, 2);
}
// ---- traditions ----
for (const t of o.traditions) {
  if (t.texts) { t.texts.oral = (t.texts.oral || []).slice(0, 1); t.texts.written = (t.texts.written || []).slice(0, 1); }
  t.symbols = (t.symbols || []).slice(0, 2);
  t.carriers = (t.carriers || []).slice(0, 1);
  t.institutions = (t.institutions || []).slice(0, 1);
  t.misreadings = (t.misreadings || []).slice(0, 1);
  t.reinterpretation_evidence = (t.reinterpretation_evidence || []).slice(0, 1);
}
// ---- dossier ----
d.silences = (d.silences || []).slice(0, 1);
d.must_not_collapse = (d.must_not_collapse || []).slice(0, 3);
d.recorded_by = (d.recorded_by || []).slice(0, 1);
d.sensitivity_notes = (d.sensitivity_notes || []).slice(0, 2);
d.avoid_list = (d.avoid_list || []).slice(0, 4);
d.composite_mark = { type: 'mixed', reason: '1978 三中全会/包产到户/国企/价格双轨/开放据档案/文献/研究；农民/工人/知青/妇女/贫困地区经验多为复合/推断。', attested_part: '1978.5 真理标准讨论；11—12 中央工作会议/12 三中全会；包产到户/小岗；国企/价格双轨；港澳/外资/沿海（1980 后续）。', composite_part: '农民/工人/知青/妇女/贫困地区/环境的日常、比例、心态多为后世研究重构；不冒充确证。' };
d.composite_provenance = '据证：《三中全会以来重要文献选编》、《邓小平文选》、报刊/地方档案＋Vogel 2011、Naughton 1995、Walder 2015、Hershatter 2011；复合：后世研究重构底层经验；比例待外部核验。';
d.silences_note = '“沉默”是记录视角的结构性偏差；底层/妇女/贫困地区/环境经验标为复合/推断，不冒充确证。';
d.notes = 'W8 20c 席（1978/X1978/OZ-01）；来源真实≥5（一手+二手）；1978 不写 1989/1992/入世/今日成就已发生；真实事件 event.20c.china1978.third-plenum。';
st.sources_note = '来源真实 ≥5：一手（《三中全会以来重要文献选编》1978—80、《邓小平文选》、报刊）＋二手（Vogel 2011、Naughton 1995、Walder 2015、Hershatter 2011）；不编造 URL/页码。';
st.notes = 'W8 20c 席（1978/X1978/OZ-01）；入口可提模板：household-contract/soe-pricing/sez；在行 clause 引用 planning-framework；真实事件 event.20c.china1978.third-plenum。';
writeFileSync(f, 'export const EXT20_SEAT = ' + JSON.stringify(p, null, 1) + ';\nexport default EXT20_SEAT;\n');
console.log('han now', han(p));
