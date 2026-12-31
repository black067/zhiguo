// W10：多年入局年变体校验（validateSeatVariant）= validateSeatPack(pkg, {variant:true, …}) 包装 + 变体标识/spec 回传。
// 规则：seat.id=canonical seatId；entry_year=变体年（∈ canonical entryYears 且 ≠ base pack 年）；entry_period=该年 E 期（floor 规则）；
//       area_era_ref=`<areaId>-<band>`；start_year=entry_year；dossier.id=seat.dossier_ref；dossier.seat_refs 含 canonical seatId；
//       objects/0E0W/entryPolicy.eligible 与 base 同口径（W4–W8 新席/20c 席口径：requireEntryPolicy 默认 true → 缺入口模板仅 W46 warning，0E0W 由 lint/测试硬要求）。
import * as canonicalModule from '../../canonical/index.js';
import { validateSeatPack } from '../seat-pack.js';
import { getVariantSpec } from './manifest.js';

/**
 * 校验一个 W10 多年入局年变体包（纯校验，不落盘）。
 * @param {{seat:object,dossier:object,objects?:object}} pkg
 * @param {{seatId?:string, year?:number, baseYear?:number, canonical?:object, libTraditions?:any, libFormation?:any, requireEntryPolicy?:boolean}} [opts]
 * @returns 同 validateSeatPack + {variant:true, variantYear, variantId, seatId, spec}
 */
export function validateSeatVariant(pkg, opts = {}) {
  const canon = opts.canonical || canonicalModule;
  const seat = pkg && typeof pkg === 'object' ? pkg.seat : null;
  const seatId = opts.seatId || (seat && typeof seat.id === 'string' ? seat.id : null);
  const year = opts.year !== undefined ? opts.year : (seat && typeof seat.entry_year === 'number' ? seat.entry_year : null);
  const spec = seatId !== null && year !== null ? getVariantSpec(seatId, year) : null;
  const baseYear = opts.baseYear !== undefined ? opts.baseYear : (spec ? spec.baseEntryYear : undefined);
  const vr = validateSeatPack(pkg, {
    seatId: seatId || undefined,
    expectedEntryYear: year === null ? undefined : year,
    requireEntryPolicy: opts.requireEntryPolicy !== false,
    canonical: canon, libTraditions: opts.libTraditions, libFormation: opts.libFormation,
    variant: { year, seatId, baseYear },
  });
  return { ...vr, variant: true, variantYear: year, variantId: seatId !== null && year !== null ? `${seatId}@${year}` : null, seatId, spec };
}

export default { validateSeatVariant };
