/**
 * 时钟（世界拍/年/代/入局年段）——纯函数计算，无内部可变状态。
 *
 * 口径（world-scope §1.5 / systems §1.4 / 附录 G.1、G.4）：
 *  - 连续世界时间轴，年份用天文纪年（负数=公元前，无公元 0 年跳变由内容层处理）；
 *  - 6 个年代档只定日历、拍长与情境库，不是等级/解锁；档内可停滞/倒退/被征服；
 *  - 决策拍长随档变：250/50/25/20/10/5 年；引擎最小记账 1 年；`代`约 30 年（W0 固定 30，从世界起点对齐）；
 *  - 主盘终年 1900（centuryExtension=true 时延到 2000）。
 *  - 拍按档起点对齐；档尾不足一拍的部分是该档最后一拍（如 B3 500–1450 的 1440–1450 为 10 年拍）。
 */

import { GENERATION_YEARS, WORLD_START_YEAR, ERA_BANDS, EXTENSION_BAND, EXTENSION_END_YEAR, MAIN_END_YEAR } from './constants.js';

/**
 * 对一组（有序）年代档预计算：每档拍数与全局拍偏移。
 * @param {ReadonlyArray<{id:string,name?:string,startYear:number,endYear:number,periodYears:number,extension?:boolean}>} bands
 */
export function buildBandIndex(bands) {
  const sorted = [...bands].sort((a, b) => a.startYear - b.startYear);
  let offset = 0;
  const rows = sorted.map((b) => {
    const span = b.endYear - b.startYear;
    const periodCount = Math.max(1, Math.ceil(span / b.periodYears));
    const row = {
      ...b,
      name: b.name ?? b.id,
      periodCount,
      periodOffset: offset,
    };
    offset += periodCount;
    return row;
  });
  return { bands: rows, totalPeriods: offset };
}

/**
 * 给定年份与档表，计算时钟快照。
 * @param {number} year 天文纪年
 * @param {ReadonlyArray<{id:string,name?:string,startYear:number,endYear:number,periodYears:number,extension?:boolean}>} bands
 */
export function computeClock(year, bands) {
  const { bands: rows, totalPeriods } = /** @type {any} */ (buildBandIndex(bands));
  if (rows.length === 0) throw new Error('computeClock: bands 不能为空');
  const last = rows[rows.length - 1];
  let band = rows[rows.length - 1];
  if (year < rows[0].startYear) {
    band = rows[0];
  } else if (year < last.endYear) {
    for (const b of rows) {
      if (year >= b.startYear && year < b.endYear) {
        band = b;
        break;
      }
    }
  }
  const clampedYear = Math.min(Math.max(year, rows[0].startYear), last.endYear);
  const rawIndex = Math.floor((clampedYear - band.startYear) / band.periodYears);
  const bandPeriodIndex = Math.min(Math.max(rawIndex, 0), band.periodCount - 1);
  const periodStartYear = band.startYear + bandPeriodIndex * band.periodYears;
  const periodEndYear = Math.min(periodStartYear + band.periodYears, band.endYear);
  const generation = Math.floor((year - WORLD_START_YEAR) / GENERATION_YEARS);
  const generationStartYear = WORLD_START_YEAR + generation * GENERATION_YEARS;
  const terminalYear = last.endYear;
  return {
    year,
    bandId: band.id,
    bandIndex: rows.indexOf(band),
    bandName: band.name,
    bandStartYear: band.startYear,
    bandEndYear: band.endYear,
    periodIndex: band.periodOffset + bandPeriodIndex, // 全局拍序号（从世界起点 0 起）
    bandPeriodIndex, // 本档内拍序号
    periodStartYear,
    periodEndYear,
    periodYears: band.periodYears, // 名义拍长
    periodLength: periodEndYear - periodStartYear, // 实际拍长（档尾可为部分拍）
    generation, // 自世界起点每 30 年一代（0 起）
    generationStartYear,
    generationYears: GENERATION_YEARS,
    totalPeriods: totalPeriods,
    terminalYear,
    terminal: year >= terminalYear,
    worldBeat: { index: band.periodOffset + bandPeriodIndex, startYear: periodStartYear, endYear: periodEndYear },
  };
}

/**
 * 取某年份所属年代档（不含末尾；year===终年归最后一档）。
 * @param {number} year
 * @param {ReadonlyArray<{id:string,startYear:number,endYear:number}>} bands
 */
export function bandForYear(year, bands) {
  const rows = [...bands].sort((a, b) => a.startYear - b.startYear);
  for (const b of rows) {
    if (year >= b.startYear && year < b.endYear) return b;
  }
  if (year < rows[0].startYear) return rows[0];
  return rows[rows.length - 1];
}

/**
 * 取 state 的派生时钟快照（副本；权威在 state.time）。
 * @param {any} state
 */
export function getClock(state) {
  const t = state.time;
  return {
    ...t,
    year: state.currentYear,
    bandId: t.bandId,
    worldBeat: { index: t.periodIndex, startYear: t.periodStartYear, endYear: t.periodEndYear },
    entryYear: state.entryYear,
    entryPeriod: state.entryPeriod,
    yearsSinceEntry: state.currentYear - state.entryYear,
    status: state.status,
  };
}

/**
 * 默认年代档表（不含 20 世纪扩展档）。
 */
export function defaultBands() {
  return ERA_BANDS.map((b) => ({ ...b }));
}

/**
 * 按世界模式是否开启 20 世纪扩展，返回年代档表。
 * @param {ReadonlyArray<any>} baseBands 主盘 6 档（已含扩展档也不怕：会过滤掉 startYear>=主终年的档）
 * @param {{extensionBand?: any, mainEndYear?: number, extensionEndYear?: number, centuryExtension?: boolean, extension?: string|boolean}} [opts]
 *   W7：默认（不传 centuryExtension/extension）→ 仅主盘 baseBands（B0–B5）；centuryExtension:true（或 extension:'20c'）
 *   → 追加 EXT20 扩展档（1900–2000，5 年拍；与 state.bands 用同一函数构建 → clock/state 一致）。
 *   EXT20 只在扩展局追加，绝不写回 canonical ERA_BANDS；主盘终年 1900 不变。
 */
export function bandsForWorld(baseBands, opts = {}) {
  const mainEndYear = opts.mainEndYear ?? MAIN_END_YEAR;
  const base = (Array.isArray(baseBands) ? baseBands : [])
    .filter((b) => b && b.startYear < mainEndYear)
    .map((b) => ({ ...b }));
  // 主盘最后一档的 endYear 以 mainEndYear 为准（canonical 可覆盖）
  if (base.length > 0) {
    const last = base.reduce((a, b) => (b.endYear > a.endYear ? b : a), base[0]);
    if (last.endYear > mainEndYear) last.endYear = mainEndYear;
  }
  const extend = opts && (opts.centuryExtension === true || opts.extension === '20c' || opts.extension === true);
  if (!extend) return base;
  const rawExt = opts.extensionBand && typeof opts.extensionBand === 'object' && !Array.isArray(opts.extensionBand) ? opts.extensionBand : EXTENSION_BAND;
  const endYear = typeof opts.extensionEndYear === 'number' && Number.isFinite(opts.extensionEndYear) ? opts.extensionEndYear : typeof rawExt.endYear === 'number' && Number.isFinite(rawExt.endYear) ? rawExt.endYear : EXTENSION_END_YEAR;
  // baseBands 已含扩展档/扩展档 id → 不重复追加
  const already = base.some((b) => b.extension === true || b.id === 'EXT20' || b.startYear >= mainEndYear);
  if (already) return base;
  const extBand = {
    ...rawExt,
    id: rawExt.id ?? 'EXT20',
    name: rawExt.name ?? '20 世纪（完整设计扩展包）',
    startYear: mainEndYear,
    endYear,
    periodYears: rawExt.periodYears ?? 5,
    extension: true,
  };
  return [...base, extBand];
}
