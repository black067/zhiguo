// W0 数据层测试：术语注册表、反时代错置（负例报错/正例通过）、can_generate_current 五步闸、玩家文本禁词。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContent, validateBag, validateTermRegistry, lintText, canGenerateCurrent, detectPlayerTextIssues, checkTermUse,
} from '../src/content/validate.js';
import {
  TERMS, TERM_REGISTRY, findTermsInText, PRE_ANNOUNCEMENT_PATTERN, UI_FORBIDDEN_DISPLAY_TERMS, getTerm,
} from '../src/content/terms/registry.js';
import { POSITIVE_DATA } from '../content-fixtures/positive/manifest.js';
import { NEGATIVE_FIXTURES } from '../content-fixtures/negative/manifest.js';
import { runGateAudit } from '../tools/lint-content.mjs';

const negById = Object.fromEntries(NEGATIVE_FIXTURES.map((f) => [f.id, f]));
const rulesOf = (r) => new Set(r.errors.map((e) => e.rule_id));
const clone = (x) => JSON.parse(JSON.stringify(x));

test('术语注册表：term 字段齐备（term_id/display_term/misuse_class/first_plausible_period/…/translation_chain/evidence_refs）', () => {
  const r = validateTermRegistry();
  assert.equal(r.ok, true, JSON.stringify(r.errors.slice(0, 5)));
  for (const t of TERMS) {
    for (const k of ['term_id', 'display_term', 'misuse_class', 'first_plausible_period', 'applicable_regions', 'required_conditions', 'required_carriers_institutions', 'forbidden_contexts', 'replacement_terms', 'translation_chain', 'evidence_refs']) {
      assert.ok(k in t, `${t.term_id} 缺字段 ${k}`);
    }
    assert.ok(Array.isArray(t.evidence_refs) && t.evidence_refs.length > 0, `${t.term_id} 缺 evidence_refs`);
  }
});

test('负例术语覆盖：自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义 均为 B 类门控', () => {
  for (const name of ['自由主义', '民族主义', '社会主义', '现代人权', '公民社会', '意识形态', '世俗主义']) {
    const hits = TERMS.filter((t) => t.display_term === name || (t.aliases || []).includes(name));
    assert.ok(hits.length >= 1, `注册表缺 ${name}`);
    assert.equal(hits[0].misuse_class, 'B', `${name} 应为 B 类门控`);
    assert.equal(typeof hits[0].first_plausible_period.start_year, 'number');
    assert.ok(hits[0].required_conditions.length > 0);
    assert.ok(hits[0].required_carriers_institutions.length > 0);
    assert.ok(hits[0].forbidden_contexts.includes('B0') && hits[0].forbidden_contexts.includes('B1'));
  }
});

test('正例术语：祖先祭祀/互惠/神圣秩序/亲属伦理 早期可用；自由主义/社会主义有翻译链与出现条件', () => {
  for (const name of ['祖先祭祀', '互惠', '神圣秩序', '亲属伦理']) {
    const t = TERMS.find((x) => x.display_term === name);
    assert.ok(t, `缺早期正例术语 ${name}`);
    assert.ok(t.first_plausible_period.start_year <= -3000, `${name} 应可早用`);
  }
  const lib = TERMS.find((t) => t.display_term === '自由主义');
  assert.ok(lib.translation_chain.some((c) => c.locale === 'zh-Hans'));
  const soc = TERMS.find((t) => t.display_term === '社会主义');
  assert.ok(soc.translation_chain.length >= 1);
  assert.ok(soc.required_conditions.includes('industrial_capitalism'));
});

test('A 类绝对误用词：原始人/野蛮人/文明等级 始终 E-ANACHRON-010', () => {
  for (const w of ['原始人', '野蛮人', '文明等级']) {
    const out = lintText(`这是一个${w}社会`, { year: -3000, band_id: 'B1' }, { fullGate: false });
    assert.ok(out.some((i) => i.rule_id === 'E-ANACHRON-010' && i.severity === 'error'), w);
    const r = validateContent({ ...clone(POSITIVE_DATA['current.east-asia.ancestor-order-b0']), local_name: `${w}之道` }, { type: 'current_idea' });
    assert.equal(r.ok, false);
  }
});

test('B0/旧石器/新石器/早期国家 → 自由主义、民族主义、社会主义、现代人权、公民社会、意识形态、世俗主义：反例全部报 E-ANACHRON-001', () => {
  const ids = ['neg-anachron-b0-liberalism', 'neg-anachron-b1-nationalism', 'neg-anachron-b1-socialism', 'neg-anachron-b0-human-rights', 'neg-anachron-b0-civil-society', 'neg-anachron-b1-ideology', 'neg-anachron-b1-secularism', 'neg-anachron-b2-liberalism-band'];
  for (const id of ids) {
    const f = negById[id];
    assert.ok(f, `缺反例 ${id}`);
    const r = validateContent(f.data, { type: 'current_idea' });
    assert.equal(r.ok, false, `${id} 必须报错`);
    assert.ok(rulesOf(r).has('E-ANACHRON-001'), `${id} 应报 E-ANACHRON-001，实得 ${[...rulesOf(r)]}`);
  }
});

test('早档正例：祖先—互惠—神圣秩序（B1，-3000）通过全部 lint', () => {
  const r = validateContent(POSITIVE_DATA['current.east-asia.ancestor-order-b0'], { type: 'current_idea' });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  assert.equal(r.errors.length, 0);
  // 正例的 emic 名不命中任何现代范畴
  const hits = findTermsInText(r.type === 'current_idea' ? POSITIVE_DATA['current.east-asia.ancestor-order-b0'].local_name : '', { classes: ['A', 'B'] });
  assert.ok(hits.every((h) => h.term.first_plausible_period.start_year <= -3000));
});

test('晚清正例：1895 年条件/载体齐备 + 翻译链，自由主义经本土重解（local_name 民权—议会—权利，今语注自由主义）通过', () => {
  const d = POSITIVE_DATA['current.east-asia.minquan-1895'];
  const r = validateContent(d, { type: 'current_idea' });
  assert.equal(r.ok, true, JSON.stringify(r.errors));
  // 同样的 local_name 放在 B1（无线索、无条件）应报错
  const early = clone(d);
  early.context.year = -3000; early.context.band_id = 'B1'; early.context.conditions = []; early.context.carriers = [];
  early.context.borrow = undefined;
  const r2 = validateContent(early, { type: 'current_idea' });
  assert.equal(r2.ok, false);
  assert.ok(rulesOf(r2).has('E-ANACHRON-007') || rulesOf(r2).has('E-ANACHRON-003') || rulesOf(r2).has('E-ANACHRON-005'));
});

test('禁止“前自由主义/前民族主义”预告：E-ANACHRON-008（lintText 与 current 校验）', () => {
  assert.ok(PRE_ANNOUNCEMENT_PATTERN.test('前自由主义'));
  assert.ok(PRE_ANNOUNCEMENT_PATTERN.test('前民族主义伦理'));
  assert.ok(PRE_ANNOUNCEMENT_PATTERN.test('proto-liberal'));
  assert.equal(lintText('这是前自由主义的社会', { year: -9000, band_id: 'B0' }, { fullGate: false }).some((i) => i.rule_id === 'E-ANACHRON-008'), true);
  for (const id of ['neg-anachron-preannounce', 'neg-anachron-preannounce-proto']) {
    const r = validateContent(negById[id].data, { type: 'current_idea' });
    assert.ok(rulesOf(r).has('E-ANACHRON-008'), id);
  }
  // 晚清语境即使条件齐备，书名/名目写“前自由主义”也不得生成
  const res = canGenerateCurrent({ local_name: '前自由主义思潮', gloss: '', year: 1895, band_id: 'B5', conditions: ['individual_legal_subject', 'contract_market', 'print_or_public_discussion', 'representative_institutions', 'separation_of_state_church_or_lordly_power', 'commercial_cities_literate_network', 'reformation_or_enlightenment'], carriers: ['bourgeois_publicists'], tradition_refs: ['t'], grievances: ['g'], appears_if: ['x'] }, TERM_REGISTRY);
  assert.equal(res.ok, false);
  assert.ok(res.failures.some((f) => f.rule_id === 'E-ANACHRON-008'));
});

test('改名/今语注绕过：祖先之道 + 今语注“自由主义”在 B0 → E-ANACHRON-007', () => {
  const r = validateContent(negById['neg-anachron-rename-bypass'].data, { type: 'current_idea' });
  assert.ok(rulesOf(r).has('E-ANACHRON-007'));
  // 反过来：条件齐备的 1895 晚清正例不报 007
  const ok = validateContent(POSITIVE_DATA['current.east-asia.minquan-1895'], { type: 'current_idea' });
  assert.equal(rulesOf(ok).has('E-ANACHRON-007'), false);
});

test('借用不能绕过 semantic_requires：1790 带翻译链但无条件 → 报错（含 E-ANACHRON-006）', () => {
  const r = validateContent(negById['neg-anachron-borrow-conditions'].data, { type: 'current_idea' });
  assert.equal(r.ok, false);
  assert.ok(rulesOf(r).has('E-ANACHRON-006'), [...rulesOf(r)].join(','));
  // 早档（B0）带了翻译链与载体仍因 obsolete 档位/条件失败
  const d = clone(negById['neg-anachron-borrow-conditions'].data);
  d.context.year = -9000; d.context.band_id = 'B0';
  const r2 = validateContent(d, { type: 'current_idea' });
  assert.equal(r2.ok, false);
});

test('条件缺失 → E-ANACHRON-005；载体缺失 → E-ANACHRON-003；援引过早概念 → E-ANACHRON-004', () => {
  assert.ok(rulesOf(validateContent(negById['neg-anachron-condition-missing'].data, { type: 'current_idea' })).has('E-ANACHRON-005'));
  assert.ok(rulesOf(validateContent(negById['neg-anachron-carrier-missing'].data, { type: 'current_idea' })).has('E-ANACHRON-003'));
  assert.ok(rulesOf(validateContent(negById['neg-anachron-concept-too-early'].data, { type: 'current_idea' })).has('E-ANACHRON-004'));
});

test('C 类词只给 warning（须限定语境/改具体词），不阻断正例', () => {
  const out = lintText('封建礼法', { year: 800, band_id: 'B3' }, { fullGate: false });
  assert.ok(out.some((i) => i.rule_id === 'E-ANACHRON-009' && i.severity === 'warning'));
  assert.equal(out.filter((i) => i.severity === 'error').length, 0);
  // 封建/种姓/奴隶制/资本主义/现代化/工业化/部落/酋邦/帝国/专制/阶级/宗教/革命/文艺复兴/全球化/世界体系 均为 C 类
  for (const w of ['封建', '种姓', '奴隶制', '资本主义', '现代化', '工业化', '部落', '酋邦', '帝国', '专制', '阶级', '宗教', '革命', '文艺复兴', '全球化', '世界体系']) {
    const t = TERMS.find((x) => x.display_term === w);
    assert.ok(t && t.misuse_class === 'C', `${w} 应为 C 类`);
    assert.ok(t.replacement_terms.length > 0);
  }
});

test('can_generate_current 五步闸双向审计：早档条件齐也不生成；1895 条件齐可生成；缺载体/缺传统/缺 appears_if 不生成', () => {
  const audit = runGateAudit();
  assert.equal(audit.ok, true, JSON.stringify(audit.failed.map((f) => ({ id: f.id, failures: f.failures.map((x) => x.rule_id) }))));
  assert.ok(audit.total >= 30);
  // 早档：即使把全部条件/载体列表塞上，自由主义在 B0 仍失败
  const full = ['individual_legal_subject', 'contract_market', 'print_or_public_discussion', 'representative_institutions', 'separation_of_state_church_or_lordly_power', 'commercial_cities_literate_network', 'reformation_or_enlightenment'];
  const early = canGenerateCurrent({ local_name: '自由主义', year: -9000, band_id: 'B0', conditions: full, carriers: ['bourgeois_publicists'], tradition_refs: ['t'], grievances: ['g'], appears_if: ['x'] }, TERM_REGISTRY);
  assert.equal(early.ok, false);
  assert.ok(early.failures.some((f) => ['E-ANACHRON-001', 'E-ANACHRON-006'].includes(f.rule_id)));
  // 无命名术语的本地诉求：五步闸满足也可生成（不强制现代范畴）
  const local = canGenerateCurrent({ local_name: '乡约—社仓', gloss: '', year: 1100, band_id: 'B3', conditions: [], carriers: ['local_gentry'], tradition_refs: ['tradition.x'], grievances: ['灾荒'], appears_if: ['famine'] }, TERM_REGISTRY);
  assert.equal(local.ok, true, JSON.stringify(local.failures));
  // 零股/无名怨望是合法结果：不满足闸门时 just not ok（调用方保留怨望不贴标签）
  const none = canGenerateCurrent({ local_name: '乡约—社仓', gloss: '', year: 1100, band_id: 'B3', conditions: [], carriers: [], tradition_refs: [], grievances: [], appears_if: [] }, TERM_REGISTRY);
  assert.equal(none.ok, false);
  assert.ok(none.failures.length >= 3);
});

test('checkTermUse：B 类术语在 B4（1450–1750）禁作标签；在 B5 且 1812 年后条件载体齐备才通过', () => {
  const lib = getTerm('term.modern.liberalism');
  assert.equal(checkTermUse(lib, { year: 1600, band_id: 'B4', conditions: [], carriers: [] }, { fullGate: true }).some((i) => i.rule_id === 'E-ANACHRON-001'), true);
  assert.equal(checkTermUse(lib, { year: 1895, band_id: 'B5', conditions: [], carriers: [] }, { fullGate: true }).some((i) => i.rule_id === 'E-ANACHRON-005'), true);
  const ok = checkTermUse(lib, { year: 1895, band_id: 'B5', conditions: lib.required_conditions, carriers: lib.required_carriers_institutions.slice(0, 1) }, { fullGate: true });
  assert.equal(ok.length, 0, JSON.stringify(ok));
});

test('玩家可见文本禁词：支持度/组织度/文明等级/未解锁/进度条 → E-TEXT-002；H 两档文本同查', () => {
  for (const w of UI_FORBIDDEN_DISPLAY_TERMS) {
    assert.ok(typeof w === 'string' && w.length > 0);
  }
  const issues = detectPlayerTextIssues('百姓支持度上升，文明等级提高，解锁新内容');
  assert.ok(issues.filter((i) => i.rule_id === 'E-TEXT-002').length >= 3, JSON.stringify(issues));
  const r = validateContent(negById['neg-text-support-score'].data, { type: 'outcome' });
  assert.ok(rulesOf(r).has('E-TEXT-002'));
  const r2 = validateContent(negById['neg-text-civilization-level'].data, { type: 'seat' });
  assert.ok(rulesOf(r2).has('E-TEXT-002'));
  // 正例两档文本通过，且机制同源（mechanism_effects 相同结构）
  const ok = validateContent(POSITIVE_DATA['outcome.east-asia.jiawu-indemnity-w0'], { type: 'outcome' });
  assert.equal(ok.ok, true, JSON.stringify(ok.errors));
});
