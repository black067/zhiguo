import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/content/extension/20c/seats/seat.20c.south-asia.india-colonial-1919.js';
const p = JSON.parse(readFileSync(f, 'utf8').match(/export const EXT20_SEAT = ([\s\S]*);\nexport default/)[1]);
const han = (t) => (JSON.stringify(t).match(/[\u4e00-\u9fff]/g) || []).length;
const o = p.objects, d = p.dossier, st = p.seat;
// ---- seat ----
st.entry_card.promise = '英国以 1919 政府法/双头政制/省议会/改革回应自治诉求，同时以罗拉特法/戒严维持秩序；国大党以自治/不合作/群众动员回应；穆斯林联盟以基拉法特动员。';
st.entry_card.who_waits_for_failure = '国大党/穆斯林联盟（自治/不合作/基拉法特）；达利特/农民/工人/妇女（权利/土地）；土邦王公（自治/英国）。';
st.entry_card.bottlenecks = ['1919 罗拉特法/阿姆利则/戒严/亨特调查', '1919 政府法/双头政制/省议会；改革与压迫并写', '基拉法特/不合作（1920 后续）；1930—34/1942/1947 为后续'];
st.entry_card.undercurrents = ['殖民改革/压迫—总督/罗拉特法/阿姆利则', '自治/不合作—国大党/甘地/群众；基拉法特—穆斯林联盟/哈里发/乌里玛', '达利特/安贝德卡—权利/代表；农民/种植园工人—租佃/罢工；土邦王公—自治/英国'];
st.entry_card.paths = ['1919 政府法/省议会—自治改革；罗拉特法/戒严—镇压/调查', '国大党—不合作（1920 后续）；穆斯林联盟/基拉法特', '达利特/农民/土邦—权利/土地/自治；1930—34/1942/1947 为后续'];
st.entry_card.debts = ['国大党/群众：自治/改革', '穆斯林：基拉法特/利益', '达利特/农民/工人：权利/土地', '土邦王公：自治/保护（并入后续）'];
st.evidence = [{ id: 'ev.india1919.seat.rowlatt', statement: '1919 罗拉特法/阿姆利则/戒严/亨特调查；国大党/穆斯林联盟/土邦/达利特/农民多方；改革与压迫并写。', evidence_status: 'attested', source_refs: ['Rowlatt/Hunter 1920', 'Chandra 1988'], date: '1919', place: '德里/旁遮普/阿姆利则' }, { id: 'ev.india1919.seat.later', statement: '1930—34/1942/1947 为后续，不写入 1919 已发生。', evidence_status: 'attested', source_refs: ['Sarkar 1983', 'Chandra 1988'], date: '1930-1947', place: '印度' }];
st.disputes = [{ id: 'dispute.india1919.empire', note: '殖民改革/压迫：1919 政府法/双头政制 vs 罗拉特法/阿姆利则/戒严；并写。' }, { id: 'dispute.india1919.national', note: '国大党/穆斯林联盟/基拉法特/自治/不合作：多派别/权力/阶级/条件性。' }, { id: 'dispute.india1919.caste', note: '达利特/表列阶层/农民/土邦：出身歧视/土地/租佃/代表有争议。' }];
st.composite_mark = { type: 'mixed', reason: '1919 罗拉特法/阿姆利则/1919 政府法/国大党/穆斯林联盟/基拉法特/土邦据档案/研究；达利特/农民/工人/妇女经验多为复合/推断。', attested_part: '1919 罗拉特法；阿姆利则（4.13）/戒严；1919 政府法/双头政制/省议会；国大党/穆斯林联盟/基拉法特；土邦。', composite_part: '达利特/农民/工人/妇女/土邦民众的日常、比例、心态多为后世研究重构；不冒充确证。' };
st.composite_note = '主干据档案/报告/研究；达利特/农民/工人/妇女/土邦民众经验与比例多为复合/推断。';
st.visibility = 'Rowlatt/Hunter 报告/印度政府法 1919/国大党/穆斯林联盟记录/报刊/回忆录与后世研究；底层经验多经他者/后世记录。';
st.sensitivity = '高（殖民暴力/阿姆利则/镇压/出身歧视；默认简略、可切具体，不设“无”）';
st.horizon = '1919 起一至数年：罗拉特法/阿姆利则/戒严/调查—1919 政府法/省议会—国大党/穆斯林联盟/基拉法特—不合作（1920 后续）；1930—34/1942/1947 为后续。';
st.sources_note = '来源真实 ≥3：一手（Rowlatt/Hunter 报告 1920、Government of India Act 1919、国大党/穆斯林联盟记录）＋二手（Chandra 1988、Brown 1989、Sarkar 1983、Omvedt 1994）；不编造 URL/页码。';
st.notes = 'W8 20c 席（1919/X1919/OZ-04）；入口模板：不合作/基拉法特；在行 clause 引用殖民改革框架模板；真实节点 node.20c.udhr-1948（year>=1948 延迟）。';
st.arena.forums = ['总督/印度事务部—省督—双头政制/省议会', '国大党/穆斯林联盟/基拉法特—自治/不合作', '达利特/安贝德卡—权利/代表', '土邦王公/王公院—自治/英国'];
st.arena.vetoes = ['总督/英国：罗拉特法/戒严/改革', '国大党/穆斯林联盟：自治/不合作', '土邦王公/地主：自治/租佃/秩序', '达利特/农民/工人：权利/土地'];
// ---- dossier ----
d.names = ['英属印度（British Raj）—1919'];
d.composite_mark = { type: 'mixed', reason: st.composite_mark.reason, attested_part: st.composite_mark.attested_part, composite_part: st.composite_mark.composite_part };
d.composite_provenance = '据证：Rowlatt/Hunter 报告（1920）、Government of India Act 1919、国大党/穆斯林联盟记录＋Chandra 1988、Brown 1989、Sarkar 1983、Omvedt 1994；复合：后世研究重构底层经验；比例待外部核验。';
d.fictionalization_note = '不使用虚构人物；不写未核定个人伤亡细节；边缘经验以复合标注；暴力细节简略可切具体，不设“无”。';
d.internal_differences = ['地域：旁遮普/孟加拉/孟买/马德拉斯/联合省 vs 土邦/农村/种植园；城市/工人/农民差异大。', '身份：总督/省督/王公/地主/商人 vs 国大党/穆斯林联盟/达利特/农民/工人/妇女；达利特/阿迪瓦西/锡克/基督徒/穆斯林差异大。'];
d.conflicts = ['总督/英国/罗拉特法/戒严 vs 国大党/穆斯林联盟/群众/自治/不合作；改革与压迫并写。', '国大党 vs 穆斯林联盟/基拉法特/土邦/达利特；地主/殖民国家/种植园 vs 农民/佃农/工人/达利特；租佃/地租/负担/歧视。'];
d.external_links = ['英国/总督/印度事务部/省督；国大党/穆斯林联盟/基拉法特；土邦/王公院；达利特/安贝德卡；农民/工人/妇女。'];
d.succession_graph = [{ from: '英属印度（British Raj—1919）', to: 'seat.20c.south-asia.india-colonial-1919', type: '殖民改革/镇压/民族运动', year: 1919, note: '1919 罗拉特法/阿姆利则/1919 政府法/双头政制。' }, { from: 'seat.20c.south-asia.india-colonial-1919', to: '1930—34 不合作/1942 退出印度/1947 独立分治', type: '后续/条件性', year: 1930, note: '均为后续，不写入 1919 已发生。' }];
d.currents_by_era = [{ era: '1919', current_refs: ['current.20c.india1919.swaraj', 'current.20c.india1919.khilafat'] }, { era: '1920s', current_refs: ['current.20c.india1919.khilafat'] }, { era: '1930s+', current_refs: ['current.20c.india1919.swaraj'] }];
d.silences = [
 { who: '达利特/农民/佃农/种植园工人/妇女/土邦民众', what: '出身歧视/租佃/工资/负担/土地/权利', why: '官方/政党/报刊以“改革/治安/税收”记录；自述少；多经后世重构。', evidence_status: 'inferred', recorded_by: ['殖民官方/国大党/穆斯林联盟/报刊', '后世研究/口述'], perspective: '不写成“被动/统一/落后/出身本质”；有组织/抵抗/分化/能动性。' },
 { who: '穆斯林/锡克/基督徒/土邦上层/少数群体', what: '基拉法特/代表/自治/信仰/安全', why: '英国/国大党/穆斯林联盟/报刊以“教派/代表”记录；个体自述有限。', evidence_status: 'debated', recorded_by: ['英国/国大党/穆斯林联盟/报刊', '回忆录/后世研究'], perspective: '不写“单一/铁板”；多社群/派别/阶级/地域差异。' }];
d.silences_note = '上述“沉默”是记录视角的结构性偏差；底层/少数群体经验标为复合/推断，不冒充确证。';
d.must_not_collapse = ['不能把 1930—34/1942/1947 写成 1919 已发生；它们是后续条件/模板/候选。', '不能把印度写成“单一民族/出身本质化/穆斯林=单一/印度教=单一/国大党=单一”；多派别/多社群/阶级/地域。', '不能把殖民写成“仁慈殖民/文明恩赐/单一压迫”；1919 政府法/改革与罗拉特法/阿姆利则/戒严并写。', '不能把达利特/农民/工人/妇女/土邦民众写成“被动/统一/落后/出身本质”；有组织/抵抗/分化/能动性。'];
d.key_debates = ['殖民改革与压迫：1919 政府法/双头政制 vs 罗拉特法/阿姆利则/戒严。', '民族运动：国大党/穆斯林联盟/基拉法特/不合作/达利特/土邦；多派别/条件性。'];
d.sensitivity_notes = ['殖民暴力/阿姆利则/镇压/出身歧视：细节简略可切具体，不设“无”；不奖惩苦难/不设总分/善良分/统一胜利/排名。', '1919 时点：不把 1930—34/1942/1947/1948 节点词倒投；多视角/争议并写。'];
d.avoid_list = ['1930—34 不合作/1942 退出印度/1947 独立分治/1948 人权宣言 写成 1919 已发生', '印度=单一民族/出身本质化/穆斯林=单一/印度教=单一/国大党=单一', '殖民=仁慈殖民/文明恩赐/单一压迫', '达利特/农民/工人/妇女/土邦民众=被动/统一/落后/出身本质', '阿姆利则/镇压=无暴力/血腥奇观/得分'];
d.recorded_by = [{ who: '总督/英国/省督/国大党/穆斯林联盟/报刊', perspective: '殖民官方/国大党/穆斯林联盟/精英视角；底层记录有限。', note: '改革/镇压/民族运动主干。' }, { who: '报刊/回忆录/口述/后世研究（Chandra、Brown、Sarkar、Omvedt 等）', perspective: '多视角：殖民史/民族运动/达利特/农民/土邦。', note: '复合/推断与争议并列的依据。' }];
d.counterfactual_marks = ['若 1919 政府法/罗拉特法/阿姆利则/不合作不同，印度/殖民/民族运动路径不同。', '若国大党/穆斯林联盟/基拉法特/达利特/土邦选择不同，1930—34/1942/1947 路径不同。'];
d.notes = 'W8 20c 席（1919/X1919/OZ-04）；来源真实≥3；节点 node.20c.udhr-1948（1948 触发）。';
d.avoid_list = d.avoid_list;
// ---- actors ----
for (const a of o.actors) {
  a.resources = ['人力/资源'];
  a.organization.note = '条件性。';
  a.channels = [{ name: a.position.org.split('—')[0] + '—组织/行动' }];
  a.exit_options = ['条件变化'];
  a.demands = ['利益/诉求'];
  a.red_lines = ['核心利益'];
  a.evidence[0].statement = a.name;
  a.posture = a.posture.replace(/；有[^；]*。$/, '。').replace(/；非[^；]*。$/, '。');
}
// ---- currents ----
for (const c of o.currents) {
  c.claims = { authority: '权威/主导。', obligation: '义务/抵抗。', wealth_labor: '资源/分配；条件性。', family_gender: '家庭/性别。', sacred_ritual: '礼俗/仪式。', membership: '身份/边界。' };
  c.gloss = c.gloss.replace(/^今语注：/, '').slice(0, 30);
  c.recent_evidence = ['入场即具。'];
  c.repression = [{ note: '动员/强制/代价—民众承担。' }];
  c.co_optation = [{ note: '吸纳部分群体；被排除者抵抗。' }];
  c.status.state = '在行（1919）；1920s 后为后续。';
  c.reachability.basis = '1919 入场即具';
}
// ---- programs ----
for (const g of o.programs) {
  g.goals = [{ claim: '目标', priority: '首要', note: '条件性。' }];
  g.means = [{ means: '组织/政策/动员', conditions: g.means[0].conditions, note: '条件性。' }];
  g.timetable = { order: ['1919 入场'], horizons: [{ year: 1919, note: '入场' }], note: '条件性。' };
  g.beneficiaries = ['支持群体'];
  g.burden_bearers = ['民众/基层'];
  g.claims = ['主张/动员'];
  g.diagnosis = g.diagnosis.slice(0, 45);
  g.gloss = g.gloss.replace(/^今语注：/, '');
}
// ---- goal ----
const g = o.goalClusters[0];
g.statement = '1919 年：以国大党/穆斯林联盟/基拉法特—自治/不合作回应罗拉特法/阿姆利则/殖民改革；以达利特/农民/土邦—权利/土地/自治回应歧视/租佃；改革与压迫并写。';
g.promise = '以自治/不合作/基拉法特/权利/土地回应殖民改革/压迫/群众诉求；不保证“必然独立/单一解放”。';
g.horizon = '1919—（罗拉特法/1919 政府法/双头政制/国大党/穆斯林联盟/基拉法特）；1930—34/1942/1947 为后续。';
g.tensions = ['总督/英国/改革/镇压 vs 国大党/穆斯林联盟/群众/自治/不合作', '国大党 vs 穆斯林联盟/基拉法特/土邦/达利特', '地主/殖民国家 vs 农民/佃农/工人/达利特'];
g.reinterpretation_options = g.reinterpretation_options.slice(0, 2).map((x) => x.slice(0, 30) + '。');
g.notes = '入口目标：自治/不合作/基拉法特/权利/土地；后续为条件。';
g.evidence[0].statement = '1919 罗拉特法/阿姆利则/1919 政府法；国大党/穆斯林联盟/基拉法特/土邦/达利特/农民。';
// ---- templates ----
for (const t of o.policyTemplates) {
  t.if_no_action = t.if_no_action.slice(0, 26) + '。';
  t.reversibility = t.reversibility.slice(0, 22) + '。';
  t.cross_context_examples = [{ context: t.cross_context_examples[0].context.slice(0, 24), outcome: t.cross_context_examples[0].outcome.slice(0, 24) + '。' }];
  t.notes = t.notes ? t.notes.slice(0, 24) + '。' : '';
  t.clauses = t.clauses.map((x) => x.slice(0, 42));
}
// write
writeFileSync(f, 'export const EXT20_SEAT = ' + JSON.stringify(p, null, 1) + ';\nexport default EXT20_SEAT;\n');
console.log('han now', han(p));
