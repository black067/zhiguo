// v8/src/ui/area-adapter.js — W1 区域包只读适配（v8/src/content/packs/**，本文件不改它们）。
// 构建时 build.mjs 生成 area-packs.generated.js（只静态导入已落盘的 packs/areas/oz-XX.js）。
// 归一化复用 data-dev 的 normalizeAreaPack（纯 ESM，可在浏览器 bundle 中运行）；不执行 node 专用的 loader/registry。
// 缺失/不可读的区不造假：记录在 missing 中，界面显示“W1 区域包未落盘”缺口。

import { normalizeAreaPack } from '../content/packs/area-pack.js';
import { RAW_PACKS, PACK_AREA_IDS } from './area-packs.generated.js';
import { model } from './data-adapter.js';

function pickPack(mod) {
  if (!mod || typeof mod !== 'object') return null;
  if (mod.AREA_PACK && typeof mod.AREA_PACK === 'object') return mod.AREA_PACK;
  if (mod.areaPack && typeof mod.areaPack === 'object') return mod.areaPack;
  if (mod.pack && typeof mod.pack === 'object') return mod.pack;
  const d = mod.default;
  if (d && typeof d === 'object') {
    if (d.AREA_PACK && typeof d.AREA_PACK === 'object') return d.AREA_PACK;
    if (Array.isArray(d.cells)) return d;
  }
  return null;
}

function buildAreaState() {
  const packs = {};
  const cells = {};
  const missing = [];
  const errorAreas = [];
  const zones = model.zones || [];
  const expectedIds = zones.length ? zones.map((z) => z.id) : [...(PACK_AREA_IDS || [])];
  for (const areaId of expectedIds) {
    const mod = RAW_PACKS ? RAW_PACKS[areaId] : null;
    const raw = pickPack(mod);
    if (!raw) { missing.push(areaId); continue; }
    let norm = null;
    try {
      norm = normalizeAreaPack(raw, { areaId });
    } catch (err) {
      errorAreas.push({ areaId, reason: err && err.message ? err.message : String(err) });
      continue;
    }
    if (!norm || !Array.isArray(norm.cells)) { errorAreas.push({ areaId, reason: '归一化结果无 cells' }); continue; }
    const zone = zones.find((z) => z.id === areaId) || null;
    packs[areaId] = {
      ...norm,
      areaId,
      areaName: norm.name || (zone ? zone.name : areaId),
      zoneName: zone ? zone.name : (norm.name || areaId),
      auditRegion: zone ? zone.auditRegion : '',
    };
    for (const c of norm.cells) {
      if (c && c.bandId) cells[`${areaId}|${c.bandId}`] = c;
    }
  }
  const present = Object.keys(packs);
  return {
    expected: expectedIds.length,
    present,
    missing,
    errorAreas,
    packs,
    cells,
    cellCount: Object.keys(cells).length,
  };
}

/** 只读区域包状态（模块加载时构建一次）。 */
export const areaState = buildAreaState();

/** 某操作区 × 某年代档的归一化年代格；无则 null。 */
export function getAreaCell(areaId, bandId) {
  if (!areaId || !bandId) return null;
  return areaState.cells[`${areaId}|${bandId}`] || null;
}

export function getAreaPack(areaId) {
  return areaState.packs[areaId] || null;
}

export function zoneNameOf(areaId) {
  const z = (model.zones || []).find((x) => x.id === areaId);
  if (z) return z.name;
  const p = areaState.packs[areaId];
  return p ? p.zoneName : String(areaId);
}

/** canonical COVERAGE 的某一格（areaId × bandId）；没有则 null。 */
export function coverageOf(areaId, bandId) {
  return (model.coverageCells || []).find((c) => c && c.areaId === areaId && c.bandId === bandId) || null;
}

/** 文本摘要：W1 区域包接入状态（入口/壳/状态栏共用）。 */
export function areaStatusText() {
  const s = areaState;
  const miss = s.missing.length ? `；缺：${s.missing.map(zoneNameOf).join('、')}` : '';
  const errs = s.errorAreas.length ? `；不可读：${s.errorAreas.map((e) => zoneNameOf(e.areaId)).join('、')}` : '';
  return `W1 区域包：已落盘 ${s.present.length}/${s.expected} 区 · ${s.cellCount} 个年代格${miss}${errs}`;
}
