// W7：20c 扩展入局期辅助（独立于主盘 E0–E9 / ENTRY_YEARS）。
import {
  EXT20_ENTRY_PERIODS, EXT_ENTRY_PERIODS, EXT20_ENTRY_YEARS, EXT20_PERIOD_IDS, EXT20_PERIOD_BY_YEAR,
  EXT20_YEAR_BY_PERIOD, EXT20_PERIOD_INDEX, isExt20EntryPeriod, ext20PeriodForYear,
} from './manifest.js';

export {
  EXT20_ENTRY_PERIODS, EXT_ENTRY_PERIODS, EXT20_ENTRY_YEARS, EXT20_PERIOD_IDS, EXT20_PERIOD_BY_YEAR,
  EXT20_YEAR_BY_PERIOD, EXT20_PERIOD_INDEX, isExt20EntryPeriod, ext20PeriodForYear,
};
/** 20c 入局期表（兼容别名） */
export const EXT20_ENTRIES = EXT20_ENTRY_PERIODS;

/** 列出 20c 入局期：[{id:'X1914', year:1914, label}] */
export function listExt20EntryPeriods() { return EXT20_ENTRY_PERIODS.map((p) => ({ ...p })); }
/** 由 X 期 id 或年份取期信息；找不到返回 null */
export function ext20PeriodInfo(periodOrYear) {
  if (typeof periodOrYear === 'string') {
    const year = EXT20_YEAR_BY_PERIOD[periodOrYear];
    return year === undefined ? null : { id: periodOrYear, year, label: (EXT20_ENTRY_PERIODS.find((p) => p.id === periodOrYear) || {}).label || String(year) };
  }
  if (typeof periodOrYear === 'number') {
    const id = EXT20_PERIOD_BY_YEAR[periodOrYear];
    return id ? { id, year: periodOrYear, label: (EXT20_ENTRY_PERIODS.find((p) => p.id === id) || {}).label || String(periodOrYear) } : null;
  }
  return null;
}

export default { EXT20_ENTRIES, listExt20EntryPeriods, ext20PeriodInfo };
