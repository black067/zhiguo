// 区域包（AREA_PACK）归一化与校验（W1）。
// 契约见 v8/docs/W1.md §2 / v8/docs/W1-CONTENT.md；与 canonical COVERAGE/ERA_BANDS/AREAS 逐格对账。
// 校验失败逐条给出 {rule_id, severity, path, message}，不静默吞、不擅改 canonical。
import * as canonicalModule from '../canonical/index.js';
import { checkTermUse, issue, isPlainObject } from '../validate.js';
import { findTermsInText, PRE_ANNOUNCEMENT_PATTERN, UI_FORBIDDEN_DISPLAY_TERMS } from '../terms/registry.js';
import { AREA_IDS, AREA_PACK_FIELDS, AREA_CELL_FIELDS, BAND_IDS } from './manifest.js';

const pick = (o, ...keys) => { for (const k of keys) if (o && o[k] !== undefined && o[k] !== null) return o[k]; return undefined; };
const asArr = (x) => (Array.isArray(x) ? x : (x === undefined || x === null ? [] : [x]));
const isStr = (x) => typeof x === 'string' && x.trim() !== '';

// 尺度/配额/解锁类文案规则（区域包不是规则层文案：不得写死家族/支持度/0–5 量分/解锁）
const TEXT_PATTERNS = [
  { re: /0\s*[–\-—~至到]\s*5\s*(分|挡|档|级|量表|刻度)|0\s*[–\-—~至到]\s*3\s*(分|挡|档|级|量表|刻度)|五级量表|三级量表|通用量表/, rule: 'E-QUANT-003', msg: '区域包文案不得写 0–5/0–3 通用量表或通用分档' },
  { re: /固定(的)?(家族|思潮|传统|目标簇)|家族数(量)?\s*(固定|为|=\s*\d)|每(位|个)?席(位)?\s*(必须|应有|固定|至少|最多)\s*[0-9一二三四五六七八九十N]+\s*个\s*(传统|当下思潮|思潮|目标簇|目标|纲领)|(传统|思潮|目标簇|目标)\s*(每席|每个文明)\s*(固定|配额)/, rule: 'E-QUOTA-003', msg: '区域包文案不得写固定家族/固定数量/每席配额' },
  { re: /(^|[^a-zA-Z_])(tier|unlock|unlocks|tech[_-]?tree)([^a-zA-Z_]|$)/i, rule: 'E-STAGE-001', msg: '区域包文案不得出现 tier/unlock/科技树 类解锁/等级措辞' },
];

/** 深扫禁用键（内容层字段）：区域包若携带这些键即报错 */
const FORBIDDEN_KEYS = {
  support_score: 'E-QUANT-002', organization_score: 'E-QUANT-002', organization_level: 'E-QUANT-002', development_level: 'E-QUANT-002',
  support_rate: 'E-QUANT-002', support_pct: 'E-QUANT-002', support: 'E-QUANT-002',
  effects: 'E-QUANT-001', numeric_effects: 'E-QUANT-001', add_numeric_effect: 'E-QUANT-001', tax_bonus: 'E-QUANT-001',
  tier: 'E-STAGE-001', unlock: 'E-STAGE-001', unlocks: 'E-STAGE-001', tech_tree: 'E-STAGE-001',
  family: 'E-QUOTA-001', families: 'E-QUOTA-001', family_id: 'E-QUOTA-001', family_count: 'E-QUOTA-001', fixed_family_count: 'E-QUOTA-001', quota: 'E-QUOTA-001',
  scale_0_5: 'E-QUANT-003', scale_0_3: 'E-QUANT-003', rubric_0_5: 'E-QUANT-003', rubric_0_3: 'E-QUANT-003', universal_scale: 'E-QUANT-003',
  rank: 'E-ORDINAL-002', ranking: 'E-ORDINAL-002', ordinal: 'E-ORDINAL-002',
};

function deepKeyScan(node, path, errors) {
  if (Array.isArray(node)) { node.forEach((x, i) => deepKeyScan(x, `${path}[${i}]`, errors)); return; }
  if (!isPlainObject(node)) return;
  for (const [k, v] of Object.entries(node)) {
    if (FORBIDDEN_KEYS[k]) errors.push(issue(FORBIDDEN_KEYS[k], `${path}.${k}`, `区域包禁用字段 ${k}（内容层不做固定数值/家庭配额/量表/解锁）`));
    if (v && typeof v === 'object') deepKeyScan(v, `${path}.${k}`, errors);
  }
}

function normSources(list, path, errors) {
  const out = [];
  for (const [i, s] of asArr(list).entries()) {
    if (isStr(s)) { out.push({ title: s.trim(), note: '', extra: {} }); continue; }
    if (isPlainObject(s)) {
      const title = pick(s, 'title', 'label', 'name', 'citation', 'source', 'ref');
      if (!isStr(title)) { errors.push(issue('E-PACK-007', `${path}[${i}]`, '来源条目缺 title/label/name（真实可查，不造条目）')); continue; }
      out.push({ title: title.trim(), note: String(pick(s, 'note', 'comment', 'desc') || ''), extra: s });
      continue;
    }
    errors.push(issue('E-PACK-007', `${path}[${i}]`, '来源条目应为 string 或 {title,note} 对象'));
  }
  return out;
}

function normPositiveExamples(list, path, errors, warnings) {
  const out = [];
  for (const [i, p] of asArr(list).entries()) {
    if (isStr(p)) { out.push({ name: p.trim(), context: '', carriers: [] }); warnings.push(issue('E-PACK-W03', `${path}[${i}]`, 'positiveExamples 条目为纯字符串：建议 {name, context, carriers[]}（历史命名＋语境＋载体）', 'warning')); continue; }
    if (isPlainObject(p)) {
      const name = pick(p, 'name', 'label', 'term', 'example', 'title');
      if (!isStr(name)) { errors.push(issue('E-PACK-006', `${path}[${i}]`, 'positiveExamples 条目缺 name（历史命名，非现代标签）')); continue; }
      out.push({ name: name.trim(), context: String(pick(p, 'context', 'note', 'gloss', 'description') || ''), carriers: asArr(pick(p, 'carriers', 'carrier')).map((c) => (isStr(c) ? c : (isPlainObject(c) ? pick(c, 'name', 'label') || '' : ''))).filter(isStr) });
      continue;
    }
    errors.push(issue('E-PACK-006', `${path}[${i}]`, 'positiveExamples 条目应为 string 或 {name,context,carriers[]}'));
  }
  return out;
}

/**
 * 归一化区域包（camelCase 为准，兼容 snake_case 别名）。
 * @returns {{id:string, name:string, overview:string, sources:object[], networkNodeRefs:object[], coverageNote:string, cells:object[], gaps:string[], notes:string, unknownPackKeys:string[], unknownCellKeys:string[], raw:any}}
 */
export function normalizeAreaPack(raw, { areaId = null } = {}) {
  const errors = [];
  const warnings = [];
  if (!isPlainObject(raw)) {
    return { id: areaId || '', name: '', overview: '', sourcesRaw: undefined, sources: [], networkNodeRefs: [], networkLinks: [], coverageNote: '', cells: [], gaps: [], gapsInvalid: false, notes: '', unknownPackKeys: [], unknownCellKeys: [], raw, _normalizeErrors: [issue('E-PACK-001', '$', '区域包须为 plain object（export const AREA_PACK = {...}）')], _normalizeWarnings: [] };
  }
  const rawKeys = Object.keys(raw);
  const known = new Set([...AREA_PACK_FIELDS, 'note', 'bands', 'eraCells', 'era_cells', 'cellsByBand', 'summary', 'intro', 'description', 'source', 'sourceRefs', 'network_nodes', 'networkLinks', 'network_links', 'coverage_note', 'gap', 'networkNodeRef', 'evidence']);
  const unknownPackKeys = rawKeys.filter((k) => !known.has(k));

  const id = pick(raw, 'id', 'areaId', 'area_id') || areaId || '';
  const cellsRaw = asArr(pick(raw, 'cells', 'bands', 'eraCells', 'era_cells', 'cellsByBand', 'grid'));
  const cells = [];
  const unknownCellKeys = [];
  const cellKnown = new Set([...AREA_CELL_FIELDS, 'active_conditions', 'forbidden_concepts', 'positive_examples', 'transition_conditions', 'band_id', 'band', 'name', 'label', 'startYear', 'endYear', 'start', 'end', 'yearsStart', 'yearsEnd', 'compositeNote', 'composite_note', 'description', 'marker', 'networkLinks', 'network_links']);

  for (const [i, c] of cellsRaw.entries()) {
    if (!isPlainObject(c)) { errors.push(issue('E-PACK-003', `$.cells[${i}]`, 'cell 须为对象')); continue; }
    for (const k of Object.keys(c)) if (!cellKnown.has(k)) unknownCellKeys.push(`cells[${i}].${k}`);
    const bandId = pick(c, 'bandId', 'band_id', 'band') || '';
    const statusRaw = pick(c, 'status', 'marker');
    let playable = pick(c, 'playable');
    if (typeof playable !== 'boolean') {
      if (statusRaw === '●') { playable = true; warnings.push(issue('E-PACK-W02', `$.cells[${i}].playable`, 'playable 缺失，按 status=● 推导为 true（建议显式写）', 'warning')); }
      else if (statusRaw === '○') { playable = false; warnings.push(issue('E-PACK-W02', `$.cells[${i}].playable`, 'playable 缺失，按 status=○ 推导为 false（建议显式写）', 'warning')); }
      else { playable = undefined; }
    }
    const status = statusRaw !== undefined ? String(statusRaw) : (playable === true ? '●' : playable === false ? '○' : '');
    const yearsRaw = isPlainObject(c.years) ? c.years : null;
    const yearsStart = yearsRaw ? pick(yearsRaw, 'start', 'startYear', 'start_year', 'from') : pick(c, 'startYear', 'start_year', 'start', 'yearsStart');
    const yearsEnd = yearsRaw ? pick(yearsRaw, 'end', 'endYear', 'end_year', 'to') : pick(c, 'endYear', 'end_year', 'end', 'yearsEnd');
    const compositeRaw = c.composite;
    let composite = null;
    if (isPlainObject(compositeRaw)) {
      composite = {
        is: pick(compositeRaw, 'is', 'composite', 'composite_is') === true,
        note: String(pick(compositeRaw, 'note', 'reason', 'description') || pick(c, 'compositeNote', 'composite_note') || ''),
        attested: String(pick(compositeRaw, 'attested', 'attested_part') || ''),
        composite_part: String(pick(compositeRaw, 'composite_part', 'compositePart') || ''),
        extra: compositeRaw,
      };
      if (pick(compositeRaw, 'is') === undefined) errors.push(issue('E-PACK-007', `$.cells[${i}].composite.is`, 'composite.is 须为 boolean（是否含复合处境）'));
    } else if (typeof compositeRaw === 'boolean') {
      composite = { is: compositeRaw, note: String(pick(c, 'compositeNote', 'composite_note') || ''), attested: '', composite_part: '', extra: {} };
    } else if (compositeRaw !== undefined) {
      errors.push(issue('E-PACK-007', `$.cells[${i}].composite`, 'composite 须为 {is:boolean, note:string, attested?, composite_part?}'));
    }

    cells.push({
      bandId: String(bandId),
      id: String(pick(c, 'id', 'cellId', 'cell_id') || `${id || areaId || 'OZ-'}-${bandId}`),
      title: String(pick(c, 'title', 'name', 'label') || ''),
      years: { start: typeof yearsStart === 'number' ? yearsStart : null, end: typeof yearsEnd === 'number' ? yearsEnd : null },
      status,
      playable,
      summary: String(pick(c, 'summary', 'description', 'detail') || ''),
      activeConditions: asArr(pick(c, 'activeConditions', 'active_conditions', 'conditions')).map((x) => (isStr(x) ? x : JSON.stringify(x))),
      forbiddenConcepts: asArr(pick(c, 'forbiddenConcepts', 'forbidden_concepts', 'forbidden')).map((x) => (isStr(x) ? x : JSON.stringify(x))),
      positiveExamplesRaw: pick(c, 'positiveExamples', 'positive_examples', 'positive', 'examples'),
      positiveExamples: [],
      composite,
      transitionConditions: asArr(pick(c, 'transitionConditions', 'transition_conditions', 'transitions')).map((x) => (isStr(x) ? x : JSON.stringify(x))),
      sourcesRaw: pick(c, 'sources', 'source'),
      sources: [],
      gap: String(pick(c, 'gap', 'gapNote', 'note', 'notes') || ''),
      networkLinks: asArr(pick(c, 'networkLinks', 'network_links')).map((x) => (isStr(x) ? x : (isPlainObject(x) ? String(pick(x, 'id', 'ref') || x.name || '') : ''))).filter(isStr),
      _normalizeErrors: [],
      _index: i,
    });
  }
  // 再归一化正例与来源（需要 errors/warnings 收集）
  for (const cell of cells) {
    const before = errors.length;
    cell.positiveExamples = normPositiveExamples(cell.positiveExamplesRaw, `$.cells[${cell._index}].positiveExamples`, errors, warnings);
    cell.sources = normSources(cell.sourcesRaw, `$.cells[${cell._index}].sources`, errors);
    for (let k = before; k < errors.length; k += 1) { /* 归入该 cell */ }
    delete cell.positiveExamplesRaw; delete cell.sourcesRaw;
    // 把归入该 cell 的错误归属记录到 cell 上（便于报告）
    cell._normalizeErrors = errors.slice(before);
  }
  const nn = asArr(pick(raw, 'networkNodeRefs', 'network_nodes', 'networkLinks', 'network_links', 'nodes')).map((n) => (isStr(n) ? { id: '', name: n, note: '' } : isPlainObject(n) ? { id: String(pick(n, 'id', 'ref') || ''), name: String(pick(n, 'name', 'label', 'title') || ''), note: String(pick(n, 'note', 'type', 'description') || '') } : { id: '', name: '', note: '' }));
  const gapsInput = pick(raw, 'gaps', 'gap');
  const gapsArr = asArr(gapsInput).map((x) => (isStr(x) ? x : JSON.stringify(x))).filter(isStr);
  const gapsInvalid = gapsInput !== undefined && !Array.isArray(gapsInput);
  return {
    id: String(id),
    name: String(pick(raw, 'name', 'title', 'label') || ''),
    overview: String(pick(raw, 'overview', 'summary', 'intro', 'description') || ''),
    sourcesRaw: pick(raw, 'sources', 'source', 'sourceRefs', 'source_refs'),
    sources: [],
    networkNodeRefs: nn,
    networkLinks: asArr(pick(raw, 'networkLinks', 'network_links')).map((x) => (isStr(x) ? x : (isPlainObject(x) ? String(pick(x, 'id', 'ref') || x.name || '') : ''))).filter(isStr),
    coverageNote: String(pick(raw, 'coverageNote', 'coverage_note') || ''),
    cells,
    gaps: gapsArr,
    gapsInvalid,
    notes: String(pick(raw, 'notes', 'note') || ''),
    unknownPackKeys,
    unknownCellKeys,
    raw,
    _normalizeErrors: errors,
    _normalizeWarnings: warnings,
  };
}

/** 最终化来源（在 validateAreaPack 中调用，避免 normalize 内错误归属混乱） */
function finalizeSources(norm, errors) {
  const before = errors.length;
  norm.sources = normSources(norm.sourcesRaw, '$.sources', errors);
  if (norm.sourcesRaw !== undefined && norm.sources.length === 0 && errors.length === before) errors.push(issue('E-PACK-008', '$.sources', 'sources 必填且不得为空（真实可查来源）'));
  if (norm.sourcesRaw === undefined) errors.push(issue('E-PACK-008', '$.sources', 'sources 必填（区域概览的参考来源；不造条目）'));
  delete norm.sourcesRaw;
}

// 否定式提及（编辑性反错置说明）：“不是现代人权”“并非自由主义”“不写原始人”等是正当的负向标注，不算标签。
// 仅对散文类字段（overview/summary/activeConditions/context/composite.note）生效；标题与正例 name 不享受此豁免。
const NEGATION_BEFORE = /(不是|并非|远非|非现代|不能|不可|不得|不应|不称|不算|不写|不用|不套|不指|不意指|不指代|不等于|不意味着|不作|不把|不视为|不以|勿|禁止|禁|没有|无|不同于|区别于|未成|尚未|不构成|并不是|并不|非同|非指)[^。；;\n]{0,14}$/;

function scanTextBlock(text, path, { band, year, fullGate, errors, warnings, cWarn = false, allowNegation = false }) {
  if (!isStr(text)) return;
  for (const w of UI_FORBIDDEN_DISPLAY_TERMS) {
    if (!text.includes(w)) continue;
    // 否定式提及（如 ○ 格说明“不是空档/未解锁”）不计为玩家文案禁词；标题/正例 name 不豁免。
    let idx = text.indexOf(w); let bad = false;
    while (idx !== -1) {
      const before = text.slice(Math.max(0, idx - 24), idx);
      if (!(allowNegation && NEGATION_BEFORE.test(before))) { bad = true; break; }
      idx = text.indexOf(w, idx + w.length);
    }
    if (bad) errors.push(issue('E-TEXT-002', path, `区域包文案含禁用显示词「${w}」（支持度/组织度/文明等级/排名/解锁/进度条等不得写进内容；编辑性否定说明除外）`));
  }
  if (PRE_ANNOUNCEMENT_PATTERN.test(text)) errors.push(issue('E-ANACHRON-008', path, `区域包文案含“前自由主义/前民族主义/proto-…”式预告：${text.slice(0, 40)}`));
  for (const p of TEXT_PATTERNS) if (p.re.test(text)) errors.push(issue(p.rule, path, `${p.msg}：${text.slice(0, 48)}`));
  const hits = findTermsInText(text, { classes: cWarn ? ['A', 'B', 'C'] : ['A', 'B'] });
  for (const hit of hits) {
    const t = hit.term;
    if (allowNegation && typeof hit.index === 'number') {
      const before = text.slice(Math.max(0, hit.index - 24), hit.index);
      if (NEGATION_BEFORE.test(before)) continue; // 否定式提及：反错置说明，不计为标签
    }
    if (t.misuse_class === 'A') { errors.push(issue('E-ANACHRON-010', path, `区域包文案含 A 类绝对误用词「${t.display_term}」`)); continue; }
    if (t.misuse_class === 'C') {
      // w1-area-pack-v1 定稿：C 类词（帝国/封建/宗教/革命/阶级…）不作区域包 title / 正例 name
      //（散文 summary/overview/context 不在此列，仍可作历史叙述用词）。
      if (cWarn) errors.push(issue('E-ANACHRON-009', path, `C 类词「${t.display_term}」不得作 title / 正例 name：请改具体政体名或当时自称（${(t.replacement_terms || []).join('；')}）`));
      continue;
    }
    if (!fullGate) continue;
    const res = checkTermUse(t, { year, band_id: band, conditions: [], carriers: [] }, { fullGate: false, path });
    for (const i of res) { if (i.severity === 'error') errors.push(i); else warnings.push(i); }
  }
}

/**
 * 校验一个区域包（归一化 + 与 canonical 对账 + 文案 lint）。
 * @param {any} raw 原始包（AREA_PACK）或已归一化包
 * @param {{areaId?: string, expectedAreaId?: string, canonical?: object, requireCoverageNote?: boolean}} [opts]
 * @returns {{ok:boolean, areaId:string, errors:object[], warnings:object[], gaps:string[], counts:object, pack:object|null}}
 */
export function validateAreaPack(raw, opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const areaId = opts.expectedAreaId || opts.areaId || (isPlainObject(raw) ? (raw.id || null) : null);
  const errors = [];
  const warnings = [];

  const isNormalized = isPlainObject(raw) && Array.isArray(raw.cells) && raw._normalizeErrors !== undefined && raw.cells.every((c) => c && Array.isArray(c.positiveExamples) && Array.isArray(c.sources));
  let pack = isNormalized ? raw : normalizeAreaPack(raw, { areaId });
  if (isNormalized && pack.sourcesRaw === undefined && !Array.isArray(pack.sources)) pack = normalizeAreaPack(raw, { areaId });
  if (!isNormalized) {
    for (const e of pack._normalizeErrors || []) if (e) errors.push(e);
    for (const w of pack._normalizeWarnings || []) warnings.push(w);
    finalizeSources(pack, errors);
  } else {
    for (const e of pack._normalizeErrors || []) if (e) errors.push(e);
    for (const w of pack._normalizeWarnings || []) warnings.push(w);
  }

  // 包级未知字段 → warning
  for (const k of pack.unknownPackKeys || []) warnings.push(issue('E-PACK-W01', `$.${k}`, `区域包未知字段 ${k}（已忽略；如为 content-architect 新增字段请通知 data-dev 加入契约）`, 'warning'));
  for (const k of pack.unknownCellKeys || []) warnings.push(issue('E-PACK-W01', `$.${k}`, `cell 未知字段 ${k}（已忽略；如为新增字段请通知 data-dev）`, 'warning'));

  const areas = canon.AREAS || [];
  const area = areas.find((a) => a.id === (opts.expectedAreaId || pack.id)) || null;
  // 1) id/name 对 canonical
  if (!AREA_IDS.includes(pack.id)) {
    errors.push(issue('E-PACK-001', '$.id', `区域包 id 无效：${JSON.stringify(pack.id)}（应为 canonical 13 操作区之一：${AREA_IDS.join(',')}）`));
  }
  if (opts.expectedAreaId && pack.id && pack.id !== opts.expectedAreaId) {
    errors.push(issue('E-PACK-001', '$.id', `文件名/登记为 ${opts.expectedAreaId}，但包内 id=${pack.id}（不一致）`));
  }
  if (area) {
    if (pack.name && pack.name !== area.name) errors.push(issue('E-PACK-002', '$.name', `name=「${pack.name}」与 canonical 操作区名「${area.name}」不一致`));
    if (!pack.name) errors.push(issue('E-PACK-002', '$.name', 'name 必填（与 canonical 操作区名一致）'));
  }
  // 2) 文案必填
  if (!isStr(pack.overview)) errors.push(issue('E-PACK-006', '$.overview', 'overview 必填（区域概述：真实历史为主＋复合标注）'));
  else if (pack.overview.length < 30) warnings.push(issue('E-PACK-W04', '$.overview', `overview 仅 ${pack.overview.length} 字：W1 要求 2–5 段/句的区域概述`, 'warning'));
  if (!Array.isArray(pack.gaps) || pack.gapsInvalid === true || (pack.raw && pack.raw.gaps !== undefined && !Array.isArray(pack.raw.gaps))) errors.push(issue('E-PACK-009', '$.gaps', 'gaps 须为数组（可为空 []）'));
  if (!isStr(pack.coverageNote)) warnings.push(issue('E-PACK-W05', '$.coverageNote', 'coverageNote 缺失（应为“以 canonical COVERAGE 为准；●/○ 不在此处改数字”）', 'warning'));
  if (pack.networkNodeRefs.length === 0) warnings.push(issue('E-PACK-W06', '$.networkNodeRefs', 'networkNodeRefs 为空：区域网络节点待补（W1 应给出区域网络节点）', 'warning'));
  for (const [i, n] of pack.networkNodeRefs.entries()) {
    if (!isStr(n.name)) errors.push(issue('E-PACK-012', `$.networkNodeRefs[${i}]`, 'networkNodeRefs 条目须有 name（可为 string 或 {id,name,note}）'));
  }
  if (pack.sources.length === 0) errors.push(issue('E-PACK-008', '$.sources', 'sources 必填（区域概览至少 1 条来源）'));

  // 3) 六格齐全 + 逐格对账
  const coverage = canon.COVERAGE || [];
  const bandMap = new Map((canon.ERA_BANDS || []).map((b) => [b.id, b]));
  const cellByKey = new Map(coverage.map((c) => [`${c.areaId}|${c.bandId}`, c]));
  const seen = new Map();
  const byBand = {};
  for (const cell of pack.cells) {
    const b = cell.bandId;
    if (!BAND_IDS.includes(b)) { errors.push(issue('E-PACK-003', `$.cells[${cell._index ?? '?'}]`, `未知年代档 bandId=${JSON.stringify(b)}（应为 B0–B5）`)); continue; }
    if (seen.has(b)) { errors.push(issue('E-PACK-003', `$.cells[${(cell._index ?? '?')}]`, `年代档 ${b} 重复出现`)); continue; }
    seen.set(b, cell);
    const basePath = `$.cells[${b}]`;
    const canonCell = cellByKey.get(`${pack.id}|${b}`) || (area ? cellByKey.get(`${area.id}|${b}`) : null);
    const band = bandMap.get(b);
    // 状态/playable 对 canonical COVERAGE
    if (cell.status !== '●' && cell.status !== '○') errors.push(issue('E-PACK-004', `${basePath}.status`, `status 须为 '●' 或 '○'，实为 ${JSON.stringify(cell.status)}`));
    if (typeof cell.playable !== 'boolean') errors.push(issue('E-PACK-004', `${basePath}.playable`, 'playable 须为 boolean'));
    if (cell.status === '●' && cell.playable === false) errors.push(issue('E-PACK-004', `${basePath}`, 'status=● 但 playable=false（自相矛盾）'));
    if (cell.status === '○' && cell.playable === true) errors.push(issue('E-PACK-004', `${basePath}`, 'status=○ 但 playable=true（自相矛盾）'));
    if (canonCell) {
      const expectPlayable = canonCell.playable === true || canonCell.status === '●';
      const expectStatus = expectPlayable ? '●' : '○';
      if (cell.playable !== expectPlayable) errors.push(issue('E-PACK-004', `${basePath}.playable`, `playable=${cell.playable} 与 canonical COVERAGE(${pack.id}|${b}) 的 ${expectStatus}（playable=${expectPlayable}）不一致；不得在区包改覆盖数字`));
      if (cell.status && cell.status !== expectStatus) errors.push(issue('E-PACK-004', `${basePath}.status`, `status=${cell.status} 与 canonical COVERAGE(${pack.id}|${b})=${expectStatus} 不一致`));
    } else {
      errors.push(issue('E-PACK-004', `${basePath}`, `canonical COVERAGE 找不到 (${pack.id}|${b}) 格（cannot 对账）`));
    }
    // years 对 ERA_BANDS
    if (band) {
      if (cell.years.start !== null && cell.years.start !== band.startYear) errors.push(issue('E-PACK-005', `${basePath}.years.start`, `years.start=${cell.years.start} 与 canonical ${b} startYear=${band.startYear} 不一致`));
      if (cell.years.end !== null && cell.years.end !== band.endYear) errors.push(issue('E-PACK-005', `${basePath}.years.end`, `years.end=${cell.years.end} 与 canonical ${b} endYear=${band.endYear} 不一致`));
      if (cell.years.start === null || cell.years.end === null) warnings.push(issue('E-PACK-W07', `${basePath}.years`, `years 未写全（建议 {start:${band.startYear}, end:${band.endYear}}）`, 'warning'));
    }
    // 必填文案
    if (!isStr(cell.title)) errors.push(issue('E-PACK-006', `${basePath}.title`, 'title 必填'));
    if (!isStr(cell.summary)) errors.push(issue('E-PACK-006', `${basePath}.summary`, 'summary 必填（该档区域发生了什么、与周边关系）'));
    if (cell.activeConditions.length === 0) errors.push(issue('E-PACK-006', `${basePath}.activeConditions`, 'activeConditions 至少 1 条（当时存在什么/缺什么的事实与条件）'));
    if (cell.forbiddenConcepts.length === 0) errors.push(issue('E-PACK-006', `${basePath}.forbiddenConcepts`, 'forbiddenConcepts 至少 1 条（该档不可能出现的观念/范畴；○ 格同样要有）'));
    if (cell.positiveExamples.length < 2) errors.push(issue('E-PACK-006', `${basePath}.positiveExamples`, `positiveExamples 至少 2 个该档可能的历史命名实例（现 ${cell.positiveExamples.length}）`));
    for (const [pi, pe] of cell.positiveExamples.entries()) {
      if (!isStr(pe.name)) errors.push(issue('E-PACK-006', `${basePath}.positiveExamples[${pi}].name`, '正例缺 name'));
      if (pe.carriers.length === 0) warnings.push(issue('E-PACK-W08', `${basePath}.positiveExamples[${pi}].carriers`, `正例「${pe.name || ''}」缺 carriers（载体/担纲群体；W1 建议写）`, 'warning'));
    }
    // composite
    if (!cell.composite) errors.push(issue('E-PACK-007', `${basePath}.composite`, 'composite 必填 {is:boolean, note}（真实/复合标注）'));
    else {
      if (typeof cell.composite.is !== 'boolean') errors.push(issue('E-PACK-007', `${basePath}.composite.is`, 'composite.is 须为 boolean'));
      if (!isStr(cell.composite.note)) errors.push(issue('E-PACK-007', `${basePath}.composite.note`, 'composite.note 必填（据证/复合边界说明）'));
      else if (cell.composite.is === true && cell.composite.note.length < 10) warnings.push(issue('E-PACK-W09', `${basePath}.composite.note`, 'composite.is=true 时 note 应说明何者据证/何者复合（≥10 字）', 'warning'));
    }
    // transition conditions
    if (!Array.isArray(cell.transitionConditions)) errors.push(issue('E-PACK-006', `${basePath}.transitionConditions`, 'transitionConditions 须为数组（到下一档的条件，不是自动升级）'));
    else if (b !== 'B5' && cell.transitionConditions.filter(isStr).length === 0) warnings.push(issue('E-PACK-W10', `${basePath}.transitionConditions`, `${b}→下一档的 transitionConditions 为空（应写明条件；B5 终档可为空）`, 'warning'));
    // sources
    if (cell.sources.length === 0) errors.push(issue('E-PACK-008', `${basePath}.sources`, '每格 sources 至少 1 条（真实可查；不造条目）'));
    // band 统计
    byBand[b] = { status: cell.status, playable: cell.playable === true };
    // 文案 lint
    const year = band ? band.endYear - 1 : null;
    scanTextBlock(cell.title, `${basePath}.title`, { band: b, year, fullGate: true, errors, warnings, cWarn: true });
    scanTextBlock(cell.summary, `${basePath}.summary`, { band: b, year, fullGate: true, errors, warnings, allowNegation: true });
    for (const [ai, s] of cell.activeConditions.entries()) scanTextBlock(s, `${basePath}.activeConditions[${ai}]`, { band: b, year, fullGate: true, errors, warnings, allowNegation: true });
    for (const [pi, pe] of cell.positiveExamples.entries()) {
      scanTextBlock(pe.name, `${basePath}.positiveExamples[${pi}].name`, { band: b, year, fullGate: true, errors, warnings, cWarn: true });
      scanTextBlock(pe.context, `${basePath}.positiveExamples[${pi}].context`, { band: b, year, fullGate: true, errors, warnings, allowNegation: true });
    }
    if (cell.composite && isStr(cell.composite.note)) scanTextBlock(cell.composite.note, `${basePath}.composite.note`, { band: b, year, fullGate: true, errors, warnings, allowNegation: true });
    for (const [ti, s] of cell.transitionConditions.entries()) scanTextBlock(s, `${basePath}.transitionConditions[${ti}]`, { band: b, year, fullGate: false, errors, warnings });
    // 注意：cell.gap / pack.gaps / pack.notes 是编者注（非玩家文案），不参与禁词/反错置文本扫描
    //（其中常出现“不写支持度/主义/0–5 分”之类的方法说明）。
  }
  for (const b of BAND_IDS) if (!seen.has(b)) errors.push(issue('E-PACK-003', '$.cells', `缺年代档 ${b}（必须 B0–B5 共 6 格）`));
  if (pack.cells.length !== 6) errors.push(issue('E-PACK-003', '$.cells', `cells 应为 6 格（B0–B5），实为 ${pack.cells.length}`));
  for (const [ci, cell] of pack.cells.entries()) {
    if (cell.id && pack.id && cell.id !== `${pack.id}-${cell.bandId}`) warnings.push(issue('E-PACK-W11', `$.cells[${cell._index ?? ci}].id`, `cell.id=${cell.id} 非约定 ${pack.id}-${cell.bandId}`, 'warning'));
  }
  // 4) 包级文案 lint（overview；gaps/notes 为编者注不扫禁词——见上）
  const b0 = bandMap.get('B0');
  scanTextBlock(pack.overview, '$.overview', { band: b0 ? 'B0' : null, year: b0 ? b0.endYear - 1 : null, fullGate: false, errors, warnings, allowNegation: true });
  // 5) 禁用键深扫
  deepKeyScan(pack.raw ?? raw, '$', errors);

  const counts = {
    cells: pack.cells.length,
    playable: pack.cells.filter((c) => c.playable === true).length,
    nonPlayable: pack.cells.filter((c) => c.playable === false).length,
    byBand,
  };
  const dedup = (list) => { const s = new Set(); return list.filter((i) => { const k = `${i.rule_id}|${i.path}|${i.message}`; if (s.has(k)) return false; s.add(k); return true; }); };
  const e = dedup(errors); const w = dedup(warnings);
  return { ok: e.length === 0, areaId: pack.id || areaId || null, errors: e, warnings: w, gaps: pack.gaps || [], counts, pack };
}

/** 生成周期/代际默认（content-architect 契约：writers 不填 clock；由 canonical turnYears 与 30 年一代派生） */
export const GENERATION_YEARS = 30;
export const DEFAULT_NODE_CADENCE = 1;

/**
 * 把归一化的区域年代格映射为 `area_era`（content-architecture §2.1）对象形状（供 W1+ 内容包与内核读取）。
 * years{start,end} → {start_year,end_year}；clock 由 canonical ERA_BANDS.turnYears 派生。
 */
export function cellToAreaEra(cell, pack, opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const band = (canon.ERA_BANDS || []).find((b) => b.id === cell.bandId) || null;
  const years = { start_year: cell.years.start ?? (band ? band.startYear : null), end_year: cell.years.end ?? (band ? band.endYear : null) };
  return {
    id: cell.id,
    area: pack.id,
    band: cell.bandId,
    years,
    clock: {
      years_per_period: opts.yearsPerPeriod ?? (band ? band.turnYears : null),
      years_per_generation: opts.yearsPerGeneration ?? GENERATION_YEARS,
      node_cadence: opts.nodeCadence ?? DEFAULT_NODE_CADENCE,
    },
    active_conditions: cell.activeConditions,
    forbidden_concepts: cell.forbiddenConcepts,
    positive_examples: cell.positiveExamples.map((p) => (p.context ? `${p.name}：${p.context}` : p.name)),
    composite: { is: cell.composite?.is === true, note: cell.composite?.note || '', ...(cell.composite?.attested ? { attested: cell.composite.attested } : {}), ...(cell.composite?.composite_part ? { composite: cell.composite.composite_part } : {}) },
    transition_conditions: cell.transitionConditions,
    society_refs: opts.societyRefs || [],
    sources: cell.sources.map((s) => ({ label: s.title, ...(s.note ? { note: s.note } : {}) })),
    ...(opts.thinReason ? { thin: { reason: opts.thinReason } } : {}),
    notes: `由区域包 ${pack.id} ${cell.bandId} 映射（W1）`,
  };
}

/** 一个区域包 → 6 个 area_era 对象 */
export function packToAreaEras(pack, opts = {}) {
  return (pack?.cells || []).map((c) => cellToAreaEra(c, pack, opts));
}

export function validateAreaPacks(packs, opts = {}) {
  const rawList = Array.isArray(packs) ? packs : (isPlainObject(packs) ? Object.values(packs) : []);
  const byId = {};
  const errors = [];
  for (const p of rawList) {
    let id = isPlainObject(p) ? (p.id || null) : null;
    if (p && p.pack && p.pack.id) id = p.pack.id;
    const rep = validateAreaPack(p && p.pack ? p.pack : p, { ...opts, expectedAreaId: opts.expectedAreaId || id });
    const key = rep.areaId || id || `unknown-${Object.keys(byId).length}`;
    byId[key] = rep;
    if (!rep.ok) errors.push(...rep.errors.map((e) => ({ ...e, areaId: key })));
  }
  return { ok: errors.length === 0, byId, errors };
}

export default validateAreaPack;
