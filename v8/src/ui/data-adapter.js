// v8/src/ui/data-adapter.js — canonical 只读适配层。
// canonical 由 v8-world-architect 落盘于 src/content/canonical/index.js（本文件不改它）。
// 这里只做三件事：读取真实导出、兼容字段别名、缺失时诚实报告；绝不写死任何席位/名单。

import * as canonicalNs from '../content/canonical/index.js';
import { parseYear, toNumber, evidenceLabel, asList, text } from './format.js';

const EMPTY_MODEL = {
  ok: false,
  reason: 'canonical 数据层尚未落盘',
  meta: null,
  zones: [],
  auditRegions: [],
  subregions: [],
  bands: [],
  periods: [],
  seats: [],
  networks: [],
  aiEntities: [],
  worldModes: [],
  defaultWorldMode: null,
  coverage: null,
  coverageCells: [],
  successorEdges: [],
  exportsSeen: [],
  issues: [],
};

function toList(v, keyField = 'id') {
  if (v === null || v === undefined) return [];
  if (Array.isArray(v)) return v.slice();
  if (typeof v === 'object') {
    return Object.entries(v).map(([k, val]) => {
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        if (val[keyField] === undefined) return { [keyField]: k, ...val };
        return val;
      }
      return { [keyField]: k, value: val };
    });
  }
  return [];
}

function first(obj, keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const k of keys) {
    if (obj[k] !== undefined && obj[k] !== null && obj[k] !== '') return obj[k];
  }
  return undefined;
}

function flattenSeats(raw) {
  let list = toList(raw, 'seat_id');
  // 兼容按区/按年代分组的对象：{ "zone.x": [...], ... }
  if (list.length && list.every((x) => Array.isArray(x.value))) {
    list = list.flatMap((g) => (g.value || []).map((s) => ({ ...(s || {}), __group: g.id })));
  }
  return list.filter((s) => s && typeof s === 'object');
}

function describeSeatPeriod(s) {
  const raw = first(s, ['entry_period', 'entryPeriod', 'entry_period_id', 'entryPeriodId', 'period', 'period_id', 'periodId', 'entry_period_code']);
  if (raw === undefined) return null;
  if (typeof raw === 'string') return raw;
  if (typeof raw === 'object') return raw.id ?? raw.period_id ?? raw.code ?? null;
  return null;
}

/** 读取 canonical 命名空间（兼容 default export 与嵌套 CANONICAL）。 */
function rootOf(ns) {
  if (!ns || typeof ns !== 'object') return null;
  if (ns.__missing === true) return null;
  const keys = Object.keys(ns);
  if (keys.length === 0) return null;
  if (keys.length === 1 && keys[0] === 'default' && ns.default && typeof ns.default === 'object') return ns.default;
  if (ns.CANONICAL && typeof ns.CANONICAL === 'object') return ns.CANONICAL;
  return ns;
}

/**
 * @returns {typeof EMPTY_MODEL}
 */
export function buildModel() {
  const ns = canonicalNs;
  const root = rootOf(ns);
  if (!root) {
    return { ...EMPTY_MODEL, reason: (ns && ns.__reason) || EMPTY_MODEL.reason };
  }
  const issues = [];
  const warn = (m) => issues.push(m);

  try {
    const rawMeta = first(root, ['WORLD_META', 'worldMeta', 'WORLD', 'world', 'META', 'meta']) ?? {};
    const rawZones = first(root, ['AREAS', 'OP_ZONES', 'OPZONES', 'OPERATION_ZONES', 'operationZones', 'zones', 'ZONES']);
    const rawAudit = first(root, ['AUDIT_REGIONS', 'auditRegions', 'AUDIT', 'REVIEW_REGIONS', 'AUDIT_AREAS']);
    const rawSubregions = first(root, ['SUBREGIONS', 'subregions', 'SUB_REGIONS']);
    const rawBands = first(root, ['ERA_BANDS', 'eraBands', 'BANDS', 'bands', 'ERAS']);
    const rawPeriods = first(root, ['ENTRY_PERIODS', 'entryPeriods', 'PERIODS', 'periods']);
    const rawSeats = first(root, ['SEATS', 'seats']);
    const rawNetworks = first(root, ['NETWORKS', 'networks', 'WORLD_NETWORKS']);
    const rawAi = first(root, ['AI_ENTITIES', 'aiEntities', 'AI', 'ai']);
    const rawModes = first(root, ['WORLD_MODES', 'worldModes', 'MODES', 'modes']);
    const rawCoverage = first(root, ['COVERAGE', 'coverage', 'COVERAGE_MATRIX']);
    const rawEdges = first(root, ['SUCCESSOR_EDGES', 'successorEdges', 'successor_edges']);
    const seatsForEntryFn = typeof root.seatsForEntry === 'function' ? root.seatsForEntry : null;

    const exportsSeen = Object.keys(root).sort();

    // ---- 世界元信息 ----
    const meta = {
      title: text(first(rawMeta, ['title', 'name', 'world_name', 'worldName']) ?? first(root, ['WORLD_NAME', 'TITLE']), '执国'),
      version: text(first(rawMeta, ['version', 'v', 'release']), ''),
      mainEndYear: parseYear(first(rawMeta, ['main_end_year', 'mainEndYear', 'end_year', 'endYear', 'main_horizon', 'horizon'])) ?? 1900,
      expansion: first(rawMeta, ['expansion', 'expansion_pack', 'extension', 'twentieth_century']) ?? null,
      defaultWorldMode: first(rawMeta, ['default_world_mode', 'defaultWorldMode', 'worldModeDefault', 'world_mode']) ?? null,
      worldLine: text(first(rawMeta, ['world_line', 'worldLine', 'season', 'edition']), ''),
      raw: rawMeta,
    };

    // ---- 年代档 ----
    let bands = toList(rawBands, 'band_id').map((b, i) => {
      const id = text(first(b, ['band_id', 'id', 'code', 'key']) ?? `B${i}`);
      const startYear = parseYear(first(b, ['start_year', 'startYear', 'year_start', 'from', 'start', 'begin', 'lower']));
      const endYear = parseYear(first(b, ['end_year', 'endYear', 'year_end', 'to', 'end', 'finish', 'upper']));
      const beatYears = toNumber(first(b, ['turnYears', 'turn_years', 'years_per_period', 'yearsPerPeriod', 'beat_years', 'beatYears', 'beat_length', 'beatLength', 'beat', 'pace_years', 'paceYears', 'step_years', 'stepYears', 'years_per_beat', 'beat_year']));
      return {
        id,
        label: text(first(b, ['label', 'name', 'display_name', 'displayName', 'title']) ?? id),
        shortLabel: text(first(b, ['short_label', 'shortLabel', 'abbr', 'short']) ?? id),
        startYear,
        endYear,
        beatYears,
        raw: b,
      };
    }).filter((b) => Number.isFinite(b.startYear) && Number.isFinite(b.endYear));
    bands.sort((a, b) => a.startYear - b.startYear);
    if (!bands.length) warn('ERA_BANDS 缺失或无法解析（年代档）');
    const rawBandList = toList(rawBands, 'band_id');

    const bandById = new Map();
    for (const b of bands) bandById.set(String(b.id), b);

    function findBand(idOrLabel) {
      if (idOrLabel === null || idOrLabel === undefined) return null;
      const key = String(idOrLabel);
      if (bandById.has(key)) return bandById.get(key);
      return bands.find((b) => b.label === key || b.shortLabel === key) ?? null;
    }
    function bandOfYear(year) {
      if (!Number.isFinite(year)) return null;
      return bands.find((b) => year >= b.startYear && year < b.endYear) ?? null;
    }

    // ---- 入局年段 E0–E9 ----
    let periods = toList(rawPeriods, 'period_id').map((p, i) => {
      const id = text(first(p, ['period_id', 'id', 'entry_id', 'entryId', 'code', 'key']) ?? `E${i}`);
      const year = parseYear(first(p, ['year', 'representative_year', 'representativeYear', 'start_year', 'startYear', 'from', 'at', 'approx_year', 'approxYear', 'value']));
      const wStart = parseYear(first(p, ['window_start', 'windowStart', 'from_year', 'fromYear', 'year_from']));
      const wEnd = parseYear(first(p, ['window_end', 'windowEnd', 'to_year', 'toYear', 'year_to']));
      return {
        id,
        label: text(first(p, ['label', 'name', 'display_name', 'displayName', 'title', 'display']) ?? ''),
        year,
        windowStart: wStart ?? year,
        windowEnd: wEnd,
        bandId: first(p, ['band_id', 'bandId', 'band', 'era_band', 'eraBand']) ?? null,
        note: text(first(p, ['note', 'description', 'summary']), ''),
        raw: p,
        order: i,
      };
    }).filter((p) => Number.isFinite(p.year) || Number.isFinite(p.windowStart));
    periods.sort((a, b) => (a.year ?? a.windowStart) - (b.year ?? b.windowStart));
    for (let i = 0; i < periods.length; i++) {
      const p = periods[i];
      if (p.windowStart === null || p.windowStart === undefined) p.windowStart = p.year;
      if (p.windowEnd === null || p.windowEnd === undefined) {
        const next = periods[i + 1];
        if (next) p.windowEnd = next.windowStart ?? next.year;
        else p.windowEnd = meta.mainEndYear ?? 1900;
      }
      if (!p.label) p.label = p.year !== null && p.year !== undefined ? `约 ${p.year < 0 ? '前' : ''}${Math.abs(p.year)}` : p.id;
      // 显示名：去掉 canonical 标签里的 “E0 · ” 前缀（门按钮自己显示 id）
      p.displayLabel = p.label.replace(/^E\d+\s*[·:：\-—]\s*/, '').trim() || p.label;
      const b = findBand(p.bandId) ?? bandOfYear(p.year ?? p.windowStart);
      p.band = b;
      p.bandId = b ? b.id : null;
    }
    if (!periods.length) warn('ENTRY_PERIODS 缺失或无法解析（入局年段）');
    const periodById = new Map(periods.map((p) => [String(p.id), p]));

    // ---- 操作区 / 审核大区 ----
    let zones = toList(rawZones, 'zone_id').map((z, i) => {
      const id = text(first(z, ['zone_id', 'zoneId', 'op_zone_id', 'opZoneId', 'id', 'code', 'key']) ?? `zone.${i + 1}`);
      const name = text(first(z, ['name', 'zone_name', 'zoneName', 'label', 'display_name', 'displayName', 'title']) ?? id);
      let audit = first(z, ['auditRegionName', 'audit_region_name', 'auditRegion', 'audit_region', 'big_region', 'bigRegion', 'review_region', 'region', 'macro_region']);
      if (audit && typeof audit === 'object') audit = audit.name ?? audit.label ?? audit.id ?? null;
      if (audit && typeof audit === 'string' && audit.startsWith('region.')) audit = null; // 仅剩 id 时另查
      return {
        id,
        name,
        auditRegion: text(audit, ''),
        auditRegionId: text(first(z, ['audit_region_id', 'auditRegionId', 'review_region_id']), ''),
        subregionCount: toNumber(first(z, ['subregion_count', 'subregionCount', 'subregions_count', 'n_subregions'])),
        raw: z,
      };
    });
    if (!zones.length) warn('AREAS/OP_ZONES 缺失或无法解析（操作区）');
    // 若审核大区名缺失但给了 id/原始列表，尝试映射
    let auditRegions = toList(rawAudit, 'region_id').map((r, i) => {
      const id = text(first(r, ['region_id', 'regionId', 'audit_region_id', 'id', 'code', 'key']) ?? `audit.${i + 1}`);
      const name = text(first(r, ['name', 'region_name', 'label', 'display_name', 'displayName', 'title']) ?? id);
      return { id, name, raw: r };
    });
    const auditById = new Map(auditRegions.map((r) => [String(r.id), r]));
    for (const z of zones) {
      if (!z.auditRegion && z.auditRegionId && auditById.has(z.auditRegionId)) z.auditRegion = auditById.get(z.auditRegionId).name;
      if (!z.auditRegion && z.raw) {
        const alt = first(z.raw, ['audit_region_id', 'auditRegionId', 'region_id', 'regionId', 'audit_region_code', 'region']);
        if (alt && auditById.has(String(alt))) z.auditRegion = auditById.get(String(alt)).name;
        else if (alt && typeof alt === 'string' && !String(alt).startsWith('region.')) z.auditRegion = alt;
      }
      if (!z.auditRegion) z.auditRegion = z.name;
    }
    if (!auditRegions.length) {
      const uniq = new Map();
      for (const z of zones) if (!uniq.has(z.auditRegion)) uniq.set(z.auditRegion, { id: z.auditRegion, name: z.auditRegion, raw: null });
      auditRegions = [...uniq.values()];
    }
    const zoneById = new Map(zones.map((z) => [String(z.id), z]));
    const zoneByName = new Map(zones.map((z) => [z.name, z]));

    // ---- 次区域 ----
    const subregions = toList(rawSubregions, 'subregion_id').map((r, i) => {
      const id = text(first(r, ['subregion_id', 'subregionId', 'id', 'code', 'key']) ?? `subregion.${i + 1}`);
      const name = text(first(r, ['name', 'subregion_name', 'label', 'display_name', 'title']) ?? id);
      const zoneRef = first(r, ['op_zone_id', 'zone_id', 'op_zone', 'zone', 'area', 'area_id']);
      const zoneResolved = zoneRef ? (zoneById.get(String(zoneRef)) ?? zoneByName.get(String(zoneRef)) ?? null) : null;
      return {
        id,
        name,
        zoneId: zoneResolved ? zoneResolved.id : (zoneRef ? String(zoneRef) : ''),
        zoneName: zoneResolved ? zoneResolved.name : '',
        raw: r,
      };
    });
    if (!subregions.length) warn('SUBREGIONS 缺失或无法解析（次区域）');
    const subregionById = new Map(subregions.map((r) => [String(r.id), r]));
    const subregionByName = new Map(subregions.map((r) => [r.name, r]));

    // ---- 世界模式 ----
    let worldModes = [];
    if (Array.isArray(rawModes)) {
      worldModes = rawModes.map((m, i) => {
        if (typeof m === 'string') return { id: m, label: m, description: '', isDefault: false };
        const id = text(first(m, ['id', 'mode', 'key', 'code']) ?? `mode.${i}`);
        return {
          id,
          label: text(first(m, ['label', 'name', 'display_name', 'title']) ?? id),
          description: text(first(m, ['description', 'summary', 'note', 'desc']), ''),
          isDefault: Boolean(first(m, ['is_default', 'isDefault', 'default', 'recommended'])),
          isRecommended: Boolean(first(m, ['recommended', 'is_recommended', 'isRecommended'])),
          raw: m,
        };
      });
    } else if (rawModes && typeof rawModes === 'object') {
      worldModes = Object.entries(rawModes).map(([id, m]) => {
        if (typeof m === 'string') return { id, label: m, description: '', isDefault: false, isRecommended: false };
        return {
          id,
          label: text(first(m, ['label', 'name', 'display_name', 'title']) ?? id),
          description: text(first(m, ['description', 'summary', 'note', 'desc']), ''),
          isDefault: Boolean(first(m, ['is_default', 'isDefault', 'default', 'recommended'])),
          isRecommended: Boolean(first(m, ['recommended', 'is_recommended', 'isRecommended'])),
          raw: m,
        };
      });
    }
    if (!worldModes.length) warn('WORLD_MODES 缺失或无法解析（世界模式）');
    const defaultMode = worldModes.find((m) => m.isDefault) ?? worldModes.find((m) => m.isRecommended) ?? null;
    const defaultWorldMode = text(meta.defaultWorldMode ?? defaultMode?.id ?? '') || null;

    // ---- 席位（120） ----
    const rawSeatList = flattenSeats(rawSeats);
    const seats = rawSeatList.map((s, i) => {
      const id = text(first(s, ['seat_id', 'seatId', 'id', 'code', 'key']) ?? `seat.unknown.${i}`);
      const name = text(first(s, ['name', 'display_name', 'displayName', 'seat_name', 'seatName', 'title', 'label']) ?? id);
      // 区域
      let zoneRef = first(s, ['op_zone_id', 'opZoneId', 'op_zone', 'opZone', 'zone_id', 'zoneId', 'zone', 'area_id', 'areaId', 'area', 'operation_zone', 'operationZone']);
      if (zoneRef && typeof zoneRef === 'object') zoneRef = zoneRef.id ?? zoneRef.zone_id ?? zoneRef.name ?? null;
      let zone = zoneRef !== undefined ? (zoneById.get(String(zoneRef)) ?? zoneByName.get(String(zoneRef)) ?? null) : null;
      if (!zone && s.__group) zone = zoneById.get(String(s.__group)) ?? zoneByName.get(String(s.__group)) ?? null;
      const zoneName = zone ? zone.name : text(zoneRef, '');
      const audit = zone ? zone.auditRegion : text(first(s, ['audit_region', 'auditRegion', 'audit_region_name', 'region', 'big_region', 'macro_region']), '');
      // 次区域（canonical: subregionIds: []；兼容单值/对象）
      let subRefs = first(s, ['subregionIds', 'subregion_ids', 'subregion_id', 'subregionId', 'subregion', 'sub_region', 'subRegion']);
      let subIds = [];
      if (Array.isArray(subRefs)) {
        subIds = subRefs.map((r) => (r && typeof r === 'object' ? (r.id ?? r.subregion_id ?? r.subregionId ?? r.name) : r)).filter((x) => x !== undefined && x !== null && x !== '');
      } else if (subRefs && typeof subRefs === 'object') {
        const x = subRefs.id ?? subRefs.subregion_id ?? subRefs.name;
        if (x !== undefined && x !== null) subIds = [x];
      } else if (subRefs !== undefined && subRefs !== null && subRefs !== '') subIds = [subRefs];
      const subObjs = subIds.map((r) => subregionById.get(String(r)) ?? subregionByName.get(String(r)) ?? { id: String(r), name: String(r) });
      const subregionNames = subObjs.map((r) => r.name || String(r.id));
      const subregionName = subregionNames.join('、');
      // 年份
      const entryYear = parseYear(first(s, ['entryYear', 'entry_year', 'startYear', 'start_year', 'year', 'begin_year', 'found_year']));
      const entryYearLabel = text(first(s, ['entryYearLabel', 'entry_year_label', 'yearLabel']), '');
      // 多入局年选项
      const rawOptions = first(s, ['entryOptions', 'entry_options']);
      const entryOptions = asList(rawOptions).map((o) => {
        if (o === null || o === undefined) return null;
        if (typeof o === 'number' || typeof o === 'string') {
          const y = parseYear(o);
          return y === null ? null : { year: y, label: String(o), periodId: null, raw: o };
        }
        if (typeof o === 'object') {
          const y = parseYear(first(o, ['year', 'entryYear', 'entry_year', 'value', 'startYear']));
          if (y === null) return null;
          return {
            year: y,
            label: text(first(o, ['label', 'yearLabel', 'year_label', 'name', 'display']) ?? `约${y < 0 ? '前' : ''}${Math.abs(y)}`),
            periodId: first(o, ['periodId', 'period_id', 'entryPeriod', 'entry_period']) ?? null,
            raw: o,
          };
        }
        return null;
      }).filter(Boolean);
      if (!entryOptions.length && Number.isFinite(entryYear)) entryOptions.push({ year: entryYear, label: entryYearLabel, periodId: null, raw: null });
      // 入局年段归属（canonical: entryPeriods: ['E0'...]；可多个）
      const epRaw = first(s, ['entryPeriods', 'entry_periods', 'entryPeriodIds', 'entry_period_ids']);
      let entryPeriodIds = asList(epRaw).map((x) => (typeof x === 'string' ? x : x && typeof x === 'object' ? (x.id ?? x.periodId ?? x.entryId ?? null) : null)).filter(Boolean).map(String);
      for (const o of entryOptions) if (o.periodId) entryPeriodIds.push(String(o.periodId));
      if (!entryPeriodIds.length) {
        const years = new Set(entryOptions.map((o) => o.year));
        if (Number.isFinite(entryYear)) years.add(entryYear);
        for (const y of years) {
          const p = periods.find((pp) => y >= pp.windowStart && y < pp.windowEnd) ?? (periods.length && y < periods[0].windowStart ? periods[0] : periods.length && y >= periods[periods.length - 1].windowEnd ? periods[periods.length - 1] : null);
          if (p) entryPeriodIds.push(p.id);
        }
      }
      entryPeriodIds = [...new Set(entryPeriodIds)].filter((pid) => periodById.has(pid));
      // 主入局年段
      const explicitPeriod = describeSeatPeriod(s);
      let period = explicitPeriod ? periodById.get(String(explicitPeriod)) ?? periods.find((p) => p.label === String(explicitPeriod)) ?? null : null;
      if (!period && entryPeriodIds.length) period = periodById.get(entryPeriodIds[0]) ?? null;
      if (!period && Number.isFinite(entryYear)) period = periods.find((p) => entryYear >= p.windowStart && entryYear < p.windowEnd) ?? null;
      const periodComputed = !explicitPeriod && !asList(epRaw).length;
      if (period && !entryPeriodIds.includes(period.id)) entryPeriodIds.push(period.id);
      // 可用年代档（canonical: availableBands）
      const availBandsRaw = first(s, ['availableBands', 'available_bands', 'playableBands', 'playable_bands', 'bands']);
      const availableBandIds = asList(availBandsRaw).map((b) => {
        const ref = b && typeof b === 'object' ? (b.id ?? b.bandId ?? b.band_id ?? b.band) : b;
        const bb = findBand(ref);
        return bb ? bb.id : null;
      }).filter(Boolean);
      // 年代档
      let bandRef = first(s, ['firstBand', 'first_band', 'band_id', 'bandId', 'band', 'era_band', 'eraBand', 'entry_band', 'entryBand']);
      if (bandRef && typeof bandRef === 'object') bandRef = bandRef.id ?? bandRef.band_id ?? bandRef.bandId ?? bandRef.name ?? null;
      const band = findBand(bandRef) ?? bandOfYear(entryYear) ?? (period ? period.band : null);
      // 类型/定位（canonical: type 为代码、typeLabel 为显示名）
      const seatType = first(s, ['typeLabel', 'type_label', 'type', 'seat_type', 'seatType', 'category', 'polity_type', 'government_type']);
      const typeText = seatType && typeof seatType === 'object' ? text(first(seatType, ['label', 'name', 'type', 'id'])) : text(seatType, '');
      const typeCode = text(first(s, ['type', 'seat_type', 'seatType']), '');
      const summary = text(first(s, ['summary', 'positioning', 'one_liner', 'oneLiner', 'blurb', 'description', 'note', 'tagline', 'intro', 'positioning_line']), '');
      const listGroup = text(first(s, ['listGroup', 'list_group', 'group', 'batch', 'roster_group', 'rosterGroup', 'tier']), '');
      // 证据/复合标注（canonical: compositeMark: none|mixed|composite；evidence: [] 待 W1；disputes: []）
      const compositeMark = text(first(s, ['compositeMark', 'composite_mark', 'composite']), '');
      const compositeLabel = compositeMark === 'composite' ? '复合处境'
        : compositeMark === 'mixed' ? '复合处境（混合）'
          : compositeMark === 'none' ? '史实骨架'
            : evidenceLabel(compositeMark);
      const evRaw = first(s, ['evidenceStatus', 'evidence_status', 'evidence_state', 'basis', 'evidence_level']);
      const evLabel = compositeLabel ?? evidenceLabel(evRaw);
      // 处境卡（可能嵌套 entry_card，也可能直接平铺在席位对象上）
      const cardRaw = first(s, ['entry_card', 'entryCard', 'card', 'situation', 'situation_card', 'brief']);
      const cardSrc = cardRaw && typeof cardRaw === 'object' && !Array.isArray(cardRaw) ? { ...s, ...cardRaw } : s;
      const cpick = (...keys) => first(cardSrc, keys);
      const card = {
        present: Boolean(cardRaw && typeof cardRaw === 'object' && Object.keys(cardRaw).length),
        whoRules: cpick('who_rules', 'whoRules', 'who', 'ruler', 'who_is_on_stage'),
        arena: cpick('arena', 'arena_desc', 'arenaDesc', 'field', 'venue'),
        promise: cpick('promise', 'covenant', 'pledge', 'your_promise'),
        opponents: asList(cpick('opponents', 'rivals', 'who_waits')),
        debts: asList(cpick('debts', 'old_debts', 'oldDebts', 'inherited_debts', 'inheritedDebts')),
        bottlenecks: asList(cpick('bottlenecks', 'bottleneck', 'tight_conditions', 'tightConditions')),
        undercurrents: asList(cpick('undercurrents', 'undercurrent')),
        paths: asList(cpick('paths', 'pathways', 'possible_paths', 'possiblePaths', 'roads')),
        regions: asList(cpick('regions', 'localities', 'places')),
        worldMode: cpick('world_mode', 'worldMode'),
        evidence: evidenceLabel(cpick('evidence_status', 'evidenceStatus', 'evidence_state', 'evidence', 'basis')),
        composite: cpick('composite_mark', 'compositeMark', 'composite'),
        sources: asList(cpick('sources', 'source_refs', 'sourceRefs', 'evidence_refs', 'evidenceRefs', 'refs', 'references')),
        controversies: asList(cpick('controversies', 'disputes', 'contested', 'debates')),
        note: cpick('evidence_note', 'evidenceNote', 'gloss', 'fictionalization_note', 'composite_mark'),
        raw: cardRaw && typeof cardRaw === 'object' ? cardRaw : null,
      };
      // 是否有任何可用处境卡字段
      const cardHasContent = Boolean(
        card.whoRules || card.arena || card.promise || card.opponents.length || card.debts.length ||
        card.bottlenecks.length || card.undercurrents.length || card.paths.length || card.regions.length
      );
      // 来源/证据/争议（W0 canonical 为 []/null，界面显示待 W1 占位）
      const evidenceRefs = asList(first(s, ['evidence', 'evidenceRefs', 'evidence_refs', 'sources', 'source_refs', 'references']));
      const controversies = asList(first(s, ['disputes', 'controversies', 'contested', 'debates']));
      return {
        id,
        name,
        zoneId: zone ? zone.id : (zoneByName.has(zoneName) ? zoneByName.get(zoneName).id : ''),
        zoneName,
        auditRegion: audit || '未分区',
        subregionId: subIds.length ? String(subIds[0]) : '',
        subregionName,
        subregionNames,
        entryYear,
        entryYearLabel,
        entryOptions,
        entryPeriodIds,
        availableBandIds,
        bandId: band ? band.id : null,
        band,
        periodId: period ? period.id : null,
        period,
        periodComputed,
        typeText,
        typeCode,
        summary,
        listGroup,
        evidenceLabel: evLabel ?? card.evidence ?? null,
        compositeMark,
        compositeProvenance: first(s, ['compositeProvenance', 'composite_provenance']) ?? null,
        realNameStatus: first(s, ['realNameStatus', 'real_name_status']) ?? null,
        sourceConfidence: first(s, ['sourceConfidence', 'source_confidence']) ?? null,
        evidenceRefs,
        controversies,
        card,
        cardHasContent,
        raw: s,
      };
    });
    if (!seats.length) warn('SEATS 缺失或无法解析（可玩席）');
    const seatById = new Map(seats.map((s) => [String(s.id), s]));

    // 年段归属兜底：仍没有入局年段且年份落在窗口之外的席，归入最接近的年段（不改 canonical 数据）
    for (const s of seats) {
      if (!s.entryPeriodIds.length && Number.isFinite(s.entryYear)) {
        let p = null;
        if (periods.length && s.entryYear < periods[0].windowStart) p = periods[0];
        else if (periods.length && s.entryYear >= periods[periods.length - 1].windowEnd) p = periods[periods.length - 1];
        if (p) {
          s.entryPeriodIds.push(p.id);
          if (!s.period) { s.period = p; s.periodId = p.id; s.periodComputed = true; }
          if (!s.band) { s.band = p.band ?? null; s.bandId = s.band ? s.band.id : null; }
        }
      }
    }

    /**
     * 某入局年段的可入局席：优先用 canonical 的 seatsForEntry(entryId) 结果（按 id 归并回已规范化席位），
     * 否则按 entryPeriodIds 本地过滤。
     */
    const seatsForPeriod = (periodId) => {
      const key = String(periodId);
      if (seatsForEntryFn && periodById.has(key)) {
        try {
          const fnList = seatsForEntryFn(periodId);
          if (Array.isArray(fnList) && fnList.length) {
            const ids = new Set(fnList.map((x) => String(x && typeof x === 'object' ? (x.id ?? x.seatId ?? x.seat_id) : x)));
            const fromFn = seats.filter((s) => ids.has(String(s.id)));
            if (fromFn.length) return fromFn;
          }
        } catch { /* 回退本地过滤 */ }
      }
      return seats.filter((s) => s.entryPeriodIds.includes(key));
    };

    // ---- 世界网络 ----
    let networks = toList(rawNetworks, 'network_id').map((n, i) => {
      const id = text(first(n, ['network_id', 'networkId', 'id', 'code', 'key', 'no']) ?? `network.${i + 1}`);
      const name = text(first(n, ['name', 'network_name', 'label', 'title', 'display_name']) ?? id);
      let fam = first(n, ['family', 'family_name', 'familyName', 'group', 'category', 'type']);
      if (fam && typeof fam === 'object') fam = fam.name ?? fam.label ?? fam.id ?? null;
      return {
        id,
        name,
        family: text(fam, ''),
        summary: text(first(n, ['summary', 'description', 'note', 'carriers', 'bearers']), ''),
        raw: n,
      };
    }).filter((n) => !(n.name === n.id && n.raw && n.raw.value !== undefined));
    if (!networks.length) warn('NETWORKS 缺失或无法解析（世界网络）');
    if (rawNetworks && !Array.isArray(rawNetworks) && typeof rawNetworks === 'object') {
      // 形如 { families: [{ name, networks: [...] }] }
      const fams = toList(first(rawNetworks, ['families', 'groups']), 'name');
      if (fams.length && fams.some((f) => Array.isArray(f.networks))) {
        networks = fams.flatMap((f) => (f.networks || []).map((n, i) => ({
          id: text(first(n, ['network_id', 'id', 'code']) ?? `${f.name}.${i + 1}`),
          name: text(first(n, ['name', 'label', 'title']) ?? ''),
          family: text(f.name ?? f.family ?? ''),
          summary: text(first(n, ['summary', 'description', 'note']), ''),
          raw: n,
        })));
      }
    }

    // ---- AI 实体 ----
    let aiEntities = [];
    if (Array.isArray(rawAi)) aiEntities = rawAi;
    else if (rawAi && typeof rawAi === 'object') {
      const list = first(rawAi, ['entities', 'list', 'items', 'roster']);
      if (Array.isArray(list)) aiEntities = list;
      else {
        const groups = first(rawAi, ['groups', 'categories', 'by_category', 'byCategory']);
        if (groups && typeof groups === 'object') {
          aiEntities = Object.entries(groups).flatMap(([g, arr]) => (Array.isArray(arr) ? arr.map((x) => (x && typeof x === 'object' ? { group: g, ...x } : { group: g, name: String(x) })) : []));
        }
      }
    }

    // ---- 世界模式收尾 ----
    if (worldModes.length && defaultWorldMode) {
      for (const m of worldModes) if (m.id === defaultWorldMode) m.isDefault = true;
    }

    const coverage = rawCoverage && typeof rawCoverage === 'object' ? rawCoverage : null;
    // 78 格平铺（canonical COVERAGE 为数组；也兼容 {matrix|byArea|summary} 形态）
    let coverageCells = [];
    if (Array.isArray(rawCoverage)) coverageCells = rawCoverage;
    else if (rawCoverage && typeof rawCoverage === 'object') {
      if (Array.isArray(rawCoverage.matrix)) coverageCells = rawCoverage.matrix;
      else if (Array.isArray(rawCoverage.cells)) coverageCells = rawCoverage.cells;
      else if (rawCoverage.byArea && typeof rawCoverage.byArea === 'object') {
        coverageCells = Object.values(rawCoverage.byArea).flatMap((v) => (Array.isArray(v) ? v : Object.values(v || {})));
      }
    }

    return {
      ok: true,
      reason: '',
      meta,
      zones,
      auditRegions,
      subregions,
      bands,
      periods,
      seats,
      seatById,
      seatsForPeriod,
      networks,
      aiEntities,
      worldModes,
      defaultWorldMode,
      coverage,
      coverageCells,
      successorEdges: toList(rawEdges, 'edge_id'),
      exportsSeen,
      issues,
      raw: root,
      rawBandCount: rawBandList.length,
    };
  } catch (err) {
    return {
      ...EMPTY_MODEL,
      reason: `canonical 适配失败：${err && err.message ? err.message : String(err)}`,
      exportsSeen: [],
      issues: [String(err && err.stack ? err.stack : err)],
    };
  }
}

export const model = buildModel();
