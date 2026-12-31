// v8/src/ui/entry-years.js — W10：canonical 多年入口席的“本席可玩入口年”事实句（base 年 + 已落盘变体年；未落盘年只给事实句、不列按钮、不造假）。
// 数据：variant-store（构建期 variants.generated.js：30 个多入口席的 canonical 全部入局年；base=playable / variant=playable|pending）。
// 单入口席仍显示“本席当前可玩入口年：<主入口>（canonical 席位主入口；有真实席位包内容）”。

import { formatYear } from './format.js';
import { playableYearsFor, yearShortLabel } from './variant-store.js';

/** 变体年的入局年按钮附注（仅已落盘且可玩的变体年；未落盘年不列按钮）。 */
export const ENTRY_VARIANT_NOTE = '多年入口变体';

/** @param {any} seat canonical 席位（data-adapter 归一化后） */
export function entryYearsInfo(seat) {
  const empty = { multi: false, primary: null, primaryLabel: '', variants: [], variantsText: '', text: '', years: [], playable: [], unlanded: [], baseYears: [], variantYears: [], pendingCount: 0, playableYears: [] };
  if (!seat || typeof seat !== 'object') return empty;
  const seatId = String(seat.id || '');
  const stored = playableYearsFor(seatId); // W10：30 个多入口席的 canonical 入局年（含 playable/pending）
  const opts = Array.isArray(seat.entryOptions) && seat.entryOptions.length
    ? seat.entryOptions.map((o) => (o && typeof o === 'object' ? o : { year: o }))
    : (Number.isFinite(Number(seat.entryYear)) ? [{ year: Number(seat.entryYear), label: seat.entryYearLabel || '' }] : []);
  const labelOf = (y) => {
    const o = opts.find((x) => Number(x.year) === Number(y));
    const l = o && (o.label || o.displayLabel || o.yearLabel) ? String(o.label || o.displayLabel || o.yearLabel) : '';
    const st = stored.find((x) => Number(x.year) === Number(y));
    return l || (st && st.label ? String(st.label) : '') || formatYear(Number(y), { approx: true });
  };
  const years = [...new Set(opts.map((o) => Number(o.year)).filter((n) => Number.isFinite(n)))];
  const primary = Number.isFinite(Number(seat.entryYear)) ? Number(seat.entryYear) : (years[0] ?? null);
  if (primary === null) return empty;
  const primaryLabel = labelOf(primary);
  // 多入口席：以构建期变体清单为准（canonical 全部入局年；base=playable / variant=playable|pending）
  if (stored.length > 1) {
    const playable = stored.filter((x) => x.playable);
    const unlanded = stored.filter((x) => !x.playable);
    const baseYears = stored.filter((x) => x.playable && x.kind === 'base').map((x) => Number(x.year));
    const variantYears = stored.filter((x) => x.playable && x.kind === 'variant').map((x) => Number(x.year));
    const playableLabels = playable.map((x) => labelOf(x.year));
    const unlandedLabels = unlanded.map((x) => labelOf(x.year));
    const baseTxt = baseYears.length ? baseYears.map((y) => `${labelOf(y)}`).join('、') : '—';
    const variantTxt = variantYears.length ? variantYears.map((y) => `${labelOf(y)}`).join('、') : '（尚无已落盘变体）';
    const text = unlanded.length
      ? `本席可玩入口年：${playableLabels.join('、')}（canonical 入局年共 ${stored.length} 个：base 席位包年 ${baseTxt} + 已落盘变体年 ${variantTxt}；变体为独立清单，不混入 canonical 120 base / 20c 20 席计数）。未实现年：${unlandedLabels.join('、')}——该入局年变体尚未落盘/未通过校验（不列按钮、不造假内容）；其余可玩年均可选，进入即从所选入局年开局。`
      : `本席可玩入口年：${playableLabels.join('、')}（canonical 全部 ${stored.length} 个入局年均可玩：base 席位包年 ${baseTxt} + 已落盘变体年 ${variantTxt}（${variantYears.length} 个变体；独立清单，不混入 canonical 120 base / 20c 20 席计数））。每个可玩年可选、各有真实席位包内容；未实现的变体年不列按钮、不造假内容。`;
    return {
      multi: true, primary, primaryLabel, variants: unlanded.map((x) => ({ year: x.year, label: labelOf(x.year) })), variantsText: variantTxt,
      text, years, playable: playable.map((x) => ({ year: x.year, label: labelOf(x.year), kind: x.kind })), unlanded: unlanded.map((x) => ({ year: x.year, label: labelOf(x.year) })),
      baseYears, variantYears, pendingCount: unlanded.length, playableYears: playable.map((x) => Number(x.year)),
    };
  }
  // 单入口 / 无变体清单：原事实句（主入口年可玩）
  const allYears = years.length ? years : (Number.isFinite(Number(seat.entryYear)) ? [Number(seat.entryYear)] : []);
  const playableYears = allYears.length ? allYears : [primary];
  return {
    multi: allYears.length > 1, primary, primaryLabel, variants: [], variantsText: '', text: `本席当前可玩入口年：${primaryLabel}（canonical 席位主入口；有真实席位包内容）。`,
    years: allYears, playable: playableYears.map((y) => ({ year: y, label: labelOf(y), kind: 'base' })), unlanded: [], baseYears: [primary], variantYears: [], pendingCount: 0, playableYears,
  };
}

/** 简短的“可玩入口年”一行（入口年代画卷席位卡用）：可玩入口年：618、960（未落盘：…）。 */
export function playableYearsLine(seat) {
  if (!seat || typeof seat !== 'object') return '';
  const info = entryYearsInfo(seat);
  if (!info.multi) return '';
  const pl = info.playable.map((x) => yearShortLabel(x.year)).join('、');
  const un = info.unlanded.length ? `；未实现：${info.unlanded.map((x) => yearShortLabel(x.year)).join('、')}（尚未落盘/未通过校验）` : '';
  return `可玩入口年：${pl}${un}`;
}
