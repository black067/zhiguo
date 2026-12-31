// v8 W1 内容包入口（只读门面；不修改 canonical/core/ui）。
// 区域包：AREA_PACKS / getAreaPack / getAreaCells / getAreaCell / validateAreaPack / getAreaPackReport / getAreaCoverageReport
// seat/dossier：createContentRuntime / defaultContentRuntime / loadSeatContent / loadDossier / registerSeatPackage / registerDossier
import * as manifestNs from './manifest.js';
import * as areaPackNs from './area-pack.js';
import * as areaLoaderNs from './area-loader.js';
import * as registryNs from './registry.js';
import * as runtimeNs from './runtime.js';
import * as dossiersNs from './dossiers/index.js';
import * as seatsNs from './seats/index.js';
import * as seatPackNs from './seat-pack.js';
import * as seatLoaderNs from './seat-loader.js';
import * as variantsNs from './variants/index.js';
export {
  AREA_IDS, AREA_PACK_FILES, BAND_IDS, AREA_PACK_FIELDS, AREA_CELL_FIELDS, areaPackFileFor,
  DOSSIER_PACK_FILES, SEAT_PACK_FILES, ALL_SEAT_PACK_FILES, W2_REQUIRED_SEAT_IDS, W2_OPTIONAL_SEAT_IDS, W2_PILOT_SEAT_IDS,
  W3_SEAT_IDS, W3_REQUIRED_SEAT_IDS, W3_OPTIONAL_SEAT_IDS,
  W4_SEAT_IDS, W4_REQUIRED_SEAT_IDS, W4_OPTIONAL_SEAT_IDS,
  W5_SEAT_IDS, W5_REQUIRED_SEAT_IDS, W5_OPTIONAL_SEAT_IDS,
  W6_SEAT_IDS, W6_REQUIRED_SEAT_IDS, W6_OPTIONAL_SEAT_IDS,
  W7_SEAT_IDS, W7_REQUIRED_SEAT_IDS, W7_OPTIONAL_SEAT_IDS,
  W8_SEAT_IDS, W8_REQUIRED_SEAT_IDS, W8_OPTIONAL_SEAT_IDS,
  seatPackFileFor, makeAllSeatFiles,
  // W10：多年入局年变体清单/helper（独立于 base 120；SEAT_PACK_FILES 仍 120）
  VARIANT_SPECS, W10_VARIANT_IDS, W10_REQUIRED_VARIANTS, SEAT_VARIANT_FILES, VARIANT_BY_ID, VARIANT_BY_SEAT,
  W10_VARIANT_SEAT_IDS, VARIANT_BASE_YEARS, W10_VARIANT_CONTRACT, ENTRY_PERIOD_ANCHORS, VARIANT_BAND_ANCHORS,
  entryPeriodForYear, bandForVariantYear, getVariantSpec, getVariantSpecById, variantIdFor, variantYearsForSeat, variantIdsForSeat, loadableEntryYearsFor,
} from './manifest.js';
// W10：变体校验/扫描/加载（独立模块；也见 variants/index.js）
export { validateSeatVariant } from './variants/validate.js';
export { scanSeatVariants, discoverVariantFiles, loadVariantById } from './variants/loader.js';
// W2 seat pack 完整校验与 bundle 构造（纯函数；浏览器安全入口是单独的 `packs/seat-pack.js`，不经本 index）
export { validateSeatPack, buildSeatBundle, normalizeSeatObjects, objectId, OBJECT_KEYS, collectReferencedTraditionIds } from './seat-pack.js';
export { scanSeatPackages, discoverSeatFiles, loadSeatPackById } from './seat-loader.js';
export { createLibRegistry, validateLib, pickTraditions, pickFormation } from '../lib/registry.js';
export {
  validateAreaPack, validateAreaPacks, normalizeAreaPack, cellToAreaEra, packToAreaEras, GENERATION_YEARS, DEFAULT_NODE_CADENCE,
} from './area-pack.js';
export {
  loadAreaPacks, loadAreaPackModules, buildAreaRegistry, pickAreaPackFromModule,
} from './area-loader.js';
export {
  AREA_PACKS, AREA_PACK_LOAD, AREA_PACK_REPORTS, AREA_PACK_ORDER, AREA_PACK_GAPS,
  getAreaPack, getAreaCells, getAreaCell, getAreaPackReport, getAreaCoverageReport, reloadAreaPacks,
} from './registry.js';
export {
  createContentRuntime, defaultContentRuntime, contentRuntime, createSeatContentLoader, loadSeatContents, loadSeatContent,
} from './runtime.js';
export {
  registerDossier, unregisterDossier, listDossiers, getDossier as getRegisteredDossier, clearDossiers,
  loadDossier, pickDossierFromModule, DOSSIER_FILES,
} from './dossiers/index.js';
export {
  SEAT_FILES, registerSeatPackage, unregisterSeatPackage, getSeatPackage, listSeatPackages, clearSeatPackages,
  loadSeatPackageFile, validateSeatPackage, pickSeatPackageFromModule,
} from './seats/index.js';

/** 命名空间式默认导出（便捷：import packs from '.../packs/index.js'）；同名以后者为准，均为同一绑定 */
export default {
  ...manifestNs, ...areaPackNs, ...areaLoaderNs, ...registryNs, ...runtimeNs, ...dossiersNs, ...seatsNs, ...seatPackNs, ...seatLoaderNs, ...variantsNs,
};
