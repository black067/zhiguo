// W10：多年入局年变体（variants）入口门面（只读；独立于 canonical base 120 席与 20c 扩展）。
// 命名：packs/variants/seat.<canonical-slug>@<entryYear>.js；导出 SEAT_VARIANT={seat,dossier,objects}（也接受 SEAT_PACK/default）。
export {
  VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, VARIANT_BY_ID, VARIANT_BY_SEAT,
  W10_VARIANT_SEAT_IDS, VARIANT_BASE_YEARS, W10_VARIANT_CONTRACT, ENTRY_PERIOD_ANCHORS, VARIANT_BAND_ANCHORS,
  entryPeriodForYear, bandForVariantYear, getVariantSpec, getVariantSpecById, variantIdFor, variantYearsForSeat, variantIdsForSeat, loadableEntryYearsFor,
} from './manifest.js';
export { validateSeatVariant } from './validate.js';
export { discoverVariantFiles, loadVariantById, scanSeatVariants } from './loader.js';
