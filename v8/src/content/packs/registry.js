// 区域包注册表（eager 加载：import 本模块时即读取 packs/areas/oz-XX.js；缺失/出错只记录，不抛）。
// 公共接口：AREA_PACKS / getAreaPack / getAreaCells / getAreaCell / validateAreaPack / getAreaPackReport /
//          getAreaCoverageReport / AREA_PACK_LOAD（完整加载报告）。
import * as canonicalModule from '../canonical/index.js';
import { AREA_IDS, AREA_PACK_FILES, BAND_IDS } from './manifest.js';
import { loadAreaPacks } from './area-loader.js';
import { validateAreaPack, normalizeAreaPack } from './area-pack.js';

/** 完整加载结果：{packs, reports, rawPacks, missing, loadErrors, invalid, order, summary} */
export const AREA_PACK_LOAD = await loadAreaPacks();

/** 只含“校验通过”的区域包（areaId → 归一化包）。缺失/无效包不在此，查看 AREA_PACK_LOAD。 */
export const AREA_PACKS = Object.freeze({ ...AREA_PACK_LOAD.packs });

/** 每个已读取区域包的校验报告（areaId → {ok, errors, warnings, gaps, counts, pack}） */
export const AREA_PACK_REPORTS = AREA_PACK_LOAD.reports;

export const AREA_PACK_ORDER = AREA_PACK_LOAD.order;

/** 缺口/错误汇总 */
export const AREA_PACK_GAPS = Object.freeze({
  missing: AREA_PACK_LOAD.missing,
  loadErrors: AREA_PACK_LOAD.loadErrors,
  invalid: AREA_PACK_LOAD.invalid,
});

export function getAreaPack(areaId) {
  return AREA_PACKS[areaId] || null;
}

export function getAreaCells(areaId) {
  return AREA_PACK_LOAD.cellsByArea[areaId] || [];
}

export function getAreaCell(areaId, bandId) {
  return AREA_PACK_LOAD.cellsByKey[`${areaId}|${bandId}`] || null;
}

/** 单个区包的校验报告（未读取的区返回 null） */
export function getAreaPackReport(areaId) {
  return AREA_PACK_REPORTS[areaId] || null;
}

/**
 * 区域包 × canonical COVERAGE 对账报告（13 区 × 6 档 = 78 格）。
 * @param {{packs?: object, expectedAreaIds?: string[], canonical?: object}} [opts]
 */
export function getAreaCoverageReport(opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const packs = opts.packs || AREA_PACKS;
  const expected = opts.expectedAreaIds || AREA_IDS;
  const coverage = canon.COVERAGE || [];
  const areaOrder = (canon.AREAS || []).map((a) => a.id);
  const mismatches = [];
  const rows = [];
  let presentCells = 0; let matchingCells = 0; let playableCells = 0; let nonPlayableCells = 0;
  for (const areaId of areaOrder.length ? areaOrder : expected) {
    const pack = packs[areaId] || null;
    const cells = pack ? pack.cells : [];
    const row = { areaId, name: (canon.AREAS || []).find((a) => a.id === areaId)?.name || '', present: !!pack, cells: [] };
    for (const bandId of BAND_IDS) {
      const canonCell = coverage.find((c) => c.areaId === areaId && c.bandId === bandId) || null;
      const expectStatus = canonCell ? (canonCell.playable === true || canonCell.status === '●' ? '●' : '○') : '?';
      const cell = cells.find((c) => c.bandId === bandId) || null;
      const cellStatus = cell ? cell.status : null;
      const match = !!cell && cellStatus === expectStatus;
      if (cell) {
        presentCells += 1;
        if (match) matchingCells += 1;
        if (cellStatus === '●') playableCells += 1; else if (cellStatus === '○') nonPlayableCells += 1;
      }
      if (!match) mismatches.push({ areaId, bandId, expected: expectStatus, actual: cellStatus, reason: !pack ? 'missing-pack' : (!cell ? 'missing-cell' : 'status-mismatch') });
      row.cells.push({ bandId, expected: expectStatus, actual: cellStatus, match });
    }
    rows.push(row);
  }
  const missingPacks = expected.filter((id) => !packs[id]);
  const invalidPacks = expected.filter((id) => AREA_PACK_REPORTS[id] && !AREA_PACK_REPORTS[id].ok);
  const declaredGaps = expected.flatMap((id) => (packs[id]?.gaps || []).map((g) => ({ areaId: id, gap: g })));
  return {
    ok: mismatches.length === 0 && invalidPacks.length === 0,
    expectedPacks: expected.length, loadedPacks: Object.keys(packs).length, missingPacks, invalidPacks,
    canonicalCells: coverage.length, expectedPlayable: coverage.filter((c) => c.playable === true || c.status === '●').length,
    presentCells, matchingCells, playableCells, nonPlayableCells, mismatches, rows, declaredGaps,
  };
}

/** 重新加载（新进程中可用；同进程 ESM 模块缓存会返回已加载的 writer 模块） */
export async function reloadAreaPacks(opts = {}) {
  return loadAreaPacks(opts);
}

export { validateAreaPack, normalizeAreaPack, AREA_IDS, AREA_PACK_FILES, BAND_IDS };
export { loadAreaPacks, loadAreaPackModules, buildAreaRegistry } from './area-loader.js';
