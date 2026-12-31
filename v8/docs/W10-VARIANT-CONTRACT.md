# W10 多年入局年变体契约（W10-VARIANT-CONTRACT）v1.0

> 落盘位置：`v8/src/content/packs/variants/seat.<canonical-slug>@<entryYear>.js`（`<canonical-slug>` = canonical seatId 去 `seat.`；负年如 `@-27`、`@-1046`）。**36 个变体 / 30 个多入口 canonical 席**；`SEAT_PACK_FILES` 仍 **120**（base 不动），变体计数独立（36），不混入 canonical 120 / 20c 20 / 共享库 100/40。
> 清单真源：`v8/src/content/packs/variants/manifest.js`（`VARIANT_SPECS` 36、`W10_VARIANT_IDS` 36、`SEAT_VARIANT_FILES` 36），并从 `packs/manifest.js` 与 `packs/index.js` re-export（`W10_REQUIRED_VARIANTS` 同 `W10_VARIANT_IDS`）。**不要编辑 base pack / manifest / loader**；只写自己的 9 个变体文件。

## 1. 文件与导出

```js
// v8/src/content/packs/variants/seat.east-asia-core.tang-song@618.js
export const SEAT_VARIANT = { seat, dossier, objects }; // 形状同 base pack：{seat,dossier,objects,eraContext?}
export default SEAT_VARIANT;
```
- 也接受 `SEAT_PACK`（或 `default`）；推荐 `export const SEAT_VARIANT` + `export default`。
- 文件名 = `seat.<canonical-slug>@<entryYear>.js`（必须与 `VARIANT_SPECS[].file` 完全一致；错误文件名会被报 `unknownFiles` 且该年仍 missing）。
- 变体 id（报告键）= `seat.<canonical-slug>@<entryYear>`，例如 `seat.east-asia-core.tang-song@618`（= `${seatId}@${year}`）。

## 2. seat 字段规则

| 字段 | 规则 |
|---|---|
| `seat.id` | = **canonical seatId**（如 `seat.east-asia-core.tang-song`；不是 `@year` 形态、不改 canonical id） |
| `seat.entry_year` | = **变体年**（整数；∈ canonical `entryYears` 且 ≠ base pack 年；36 个见 §6 表） |
| `seat.entry_period` | = 该年的 canonical E 期：**floor 规则**（锚点年 ≤ entry_year 的最后一个 E 期）= core `entryPeriodForYear(year)`。E 锚点：E0 -10000 / E1 -3500 / E2 -1200 / E3 -500 / E4 500 / E5 1000 / E6 1200 / E7 1450 / E8 1750 / E9 1800。**每个变体的精确值见 §6 表**（如 tang-song@618→E4、rome@-27→E3、ottoman@1453→E7、ottoman@1789→E8、dutch-east-indies@1800→**E9**、majapahit@1293→**E6**）。helper：`import { entryPeriodForYear } from '.../packs/index.js'` |
| `seat.area_era_ref` | = `` `${canonical areaId}-${bandForYear(entry_year)}` ``（如 `OZ-01-B3`；精确值见 §6 表，helper `bandForVariantYear(year)`） |
| `seat.start_year` | = `seat.entry_year`（变体年；否则 `E-PACK-V07`） |
| `seat.name` | **可选**，可带年标注（如“唐（618）”“罗马（前27）”“奥斯曼（1789）”“马里—桑海（1464）”；W10 schema 已允许 `seat.name`；不改 canonical seat 名；engine 仅在变体 bundle 标记时读作 `variantName`）。其余 base 席不写 `name`。 |
| 其余 seat 字段 | 与 base pack 同 schema：`dossier_ref`、`arena`、`ruling_coalition`、`initial_goal_cluster_refs`、`initial_current_refs`、`in_force_policies`、`actor_refs`、`entry_card`、`horizon`、`visibility`、`composite_mark`、`evidence`(≥1)、`disputes`、`source_confidence`、`notes` 等（参考任一 base pack 的 21 键；`extension:'20c'` 禁止 → `E-PACK-V06`）。 |

## 3. dossier 字段规则

- 结构同 base dossier（33 键；`id/names/basis/.../sources/evidence/disputes/source_confidence/recorded_by/silences/...`）。可精简但要过 schema + 引用闭合 + 0E0W。
- `dossier.id` = `seat.dossier_ref`（自定，建议 `dossier.<canonical-slug>.<year>`；base 已用 `dossier.<slug>`，变体不要复用 base 的 dossier.id 以免混淆）；`dossier.seat_refs` **必须含 canonical seatId**（否则 `E-PACK-V05`）。
- `dossier.sources`：**≥3 条真实来源（一手 + 二手）**，每条有实质内容（字符串或对象 `{label,note,type}`；≥4 字符；不得含 `TODO/待补/占位符/placeholder/undefined` 等）；W10 QA 会扫 0 硬占位 / 0 `undefined`。内容审校（时点以变体年为起点、不得写之后事件已发生）见 `W10-CONTENT-QA.md`。
- `names`（`endonym/exonyms/period`）等按该变体年写；`counterfactual_marks`、`must_not_collapse`、`avoid_list`、`sensitive` 同 base 口径。

## 4. objects 最低要求（同 W5–W7/W8 口径；变体统一要求入口模板）

- **最低对象**：`actors≥3`、`relations≥2`、`institutions≥1`、`venues≥1`、`traditions≥2`、`currents≥2`、`programs≥2`、`goalClusters≥1`（`program_refs` 非空）、`policies`+`policyTemplates` 合计 ≥2（**≥1 条 in_force 结构化 clause 带 execution；≥1 个入口可提且带 execution 的 policyTemplate**，不与在行 clause 同 policyRef；executor∈actors、requires∈facts、flows 每条带 unit、有 consequence、`applies_if.years` 含**变体年**、conditions 在 `objects.conditions` 为 true 或省略）、`obligations≥1`、`outcomes≥1`、`facts≥2`、`registers≥1`；尽量 `flows`/`currentCandidates`/结构化 criteria/relation.settlement。
- **入口 currents active**（`initial_current_refs` 指向的 currents 入口即 active）；`initial_goal_cluster_refs`/`in_force_policies`/`actor_refs` 自洽。
- **`objects.events` / `objects.nodes` / `objects.failureConditions` 不强制**（有则更好，须不破坏入口闭环/不误触发；`events` id `event.<slug>.<year>.*` 自定义；无官方 ID 列表）。
- **篇幅**：4–6k 汉字目标、硬上限约 10k（不截断字段；不要复制 base 整段；`hanCount` 由 lint/scan 报）。**不得复制 base 席内容**（要写该年实际处境）。时点红线逐席见 `W10.md` §2（如 tang 618 不写贞观/开元/安史；rome -27 不写帝国后期/基督教；ottoman 1453 不写苏莱曼；1789 不写坦齐马特；dutch 1800 不写 1830 强迫种植；byzantium 476 不写查士丁尼已到；prussia 1713 不写 1871/俾斯麦已到；usa 1776 不写 1789 宪法已到；etc.）。
- 反刻板/复合/争议/敏感红线同 W8（冲突压迫只作背景与条件、简略可切具体、不奖惩苦难、不设总分）。

## 5. 校验 / 路由 / 命令

**校验 API**（`v8/src/content/packs/index.js`）：
```js
import { validateSeatVariant, scanSeatVariants, scanSeatPackages, loadSeatContent, defaultContentRuntime,
  VARIANT_SPECS, W10_VARIANT_IDS, SEAT_VARIANT_FILES, getVariantSpec, entryPeriodForYear, bandForVariantYear } from '.../packs/index.js';
const vr = validateSeatVariant(pkg); // → {ok, errors, warnings, counts, hanCount, entryPolicy, variant:true, variantYear, spec}
// 也可 validateSeatPack(pkg, { variant: true, seatId, year, baseYear })（等价路径）
const sv = await scanSeatVariants();  // {ok, expected:36, present, valid, invalid, missing[], requiredPresent, requiredMissing, han, sources, reports:{id:{status,ok,entryYear,entryPeriod,band,areaEraRef,counts,hanCount,sources,entryPolicy,errors,warnings}}, unknownFiles, errors, warnings}
const scan = await scanSeatPackages(); // 含 scan.variants（同上；base 120 口径不变：scan.valid=120/expected=120）
```
**变体专属错误码**（validateSeatPack 的 base 规则仍生效：E-PACK-030/032/033/036/041/043/045 等；W46 warning 缺入口模板）：
- `E-PACK-V01`：变体未在 W10 manifest 登记（seat.id+entry_year 无 spec；检查文件名/年）
- `E-PACK-V02`：变体年 = base pack 年 / 与 spec 年不一致 / seat.id 与期望不符
- `E-PACK-V03`：`seat.entry_period` ≠ 该年 E 期（消息给你期望值）
- `E-PACK-V04`：`seat.area_era_ref` ≠ `<areaId>-<band>`（消息给期望值）
- `E-PACK-V05`：`dossier.seat_refs` 缺 canonical seatId（或空）
- `E-PACK-V06`：变体不得为 20c 扩展
- `E-PACK-V07`：`seat.start_year` ≠ `entry_year`
- `E-PACK-V-LOAD`：变体文件载入失败/导出不可识别；`E-PACK-V-W01`：未登记变体文件（warning）

**self-check 命令**：
```powershell
# 变体逐条（0E0W / eligible / 来源 / 字数 / 错误）
node -e "import('file:///…/v8/src/content/packs/index.js').then(async m=>{const s=await m.scanSeatVariants(); for(const [id,r] of Object.entries(s.reports)){ if(r.status==='missing') continue; console.log(id, r.status, 'E',r.errors.map(e=>e.rule_id+':'+e.path+':'+String(e.message).slice(0,80)), 'W',r.warnings.map(w=>w.rule_id), 'elig',r.entryPolicy&&r.entryPolicy.eligible, 'han',r.hanCount, 'src',r.sources); } console.log('valid',s.valid,'/36 missing',s.missing.length);})"
# 全量 lint（变体段 sections.variants）
node v8/tools/lint-content.mjs --json   # → sections.variants（reports[id].errors/warnings/hanCount/entryPolicy/sources）
node v8/tools/lint-content.mjs          # 文本含 "多年入局年变体（W10…）" 段与逐变体行
```

**运行时路由**（`loadSeatContent(seatId, entryYear)`；or `defaultContentRuntime.loadSeatContent`）：
- `entryYear` 省略或 === base pack `seat.entry_year` → base pack（`variant:false, variantYear:null`；bundle 不带 `variant` 键）。
- `entryYear` ∈ canonical entryYears 且存在变体 → 变体 bundle：结果 `{ok:true, status:'ok', seatId, entryYear:变体年, bandId:该年B档, variant:true, variantYear:变体年(数字), variantKey:'<seatId>@<year>', baseEntryYear:base年, seat, dossier, bundle, entryPolicy, …}`；**`bundle` 顶层带 `variant:true`、`variantYear:<变体年>`、`variantKey`、`baseEntryYear`**（base/20c bundle 不带 `variant` 键）。
- 年 ∈ canonical entryYears 但变体未落盘/未登记 → `ok:false, status:'invalid', errors:[E-PACK-036 “该 seat pack 仅覆盖入局年 <base>…”]`（如实 missing，不造假）。
- 年 ∉ canonical entryYears → `E-PACK-033`。
- 内存注入：`createContentRuntime({ variantFiles: {} })` 可禁用变体（负例）；`registerVariantPackage(seatId, year, pkg)` 注入。
- `loadSeatContents(ids, {entryYear})` / `{entryYearBySeat}` 自动走同一路由。

**engine**：`createGameAsync({seatId, entryYear:<变体年>, content:'auto'})` → loader 返回变体 bundle（带标记）；engine 写 `state.entryYear=变体年`、`state.entryPeriod=entryPeriodForYear(变体年)`（与 §6 表 E 期一致）、band 该年 B 档、`state.meta.content.{variant:true,variantYear,variantKey,variantName}`；base 年/20c 不回归。

**UI build**：遍历 `VARIANT_SPECS`（每条 `{id, seatId, slug, year, entryYear, baseEntryYear, entryPeriod, band, areaEraRef, file}`）→ `const r = await defaultContentRuntime.loadSeatContent(spec.seatId, spec.year)`（或 `import { loadSeatContent } from packs/index.js`；返回 `{ok, bundle, …}`，不是裸 bundle）→ `r.ok` 时把 `r.bundle`（含 `variant/variantYear/variantKey/seat.entry_year/seat.entry_period/seat.name`）嵌入 `variants.generated.js`；`r.ok=false` 记 skipped、不列按钮。可玩入口年 = base 年 `VARIANT_BASE_YEARS[seatId]` + `variantYearsForSeat(seatId)`（W10 目标 30 席全部 canonical entryYears）；`SEAT_PACK_FILES` 仍 120。

## 6. 36 个变体表（文件 / seatId / 变体年 / base 年 / entry_period / band / area_era_ref）

| 文件（`v8/src/content/packs/variants/`） | seatId | 变体年 | base 年 | entry_period | band | area_era_ref |
|---|---|---|---|---|---|---|
| seat.east-asia-core.tang-song@618.js | seat.east-asia-core.tang-song | 618 | 960 | E4 | B3 | OZ-01-B3 |
| seat.east-asia-core.ming-qing@1644.js | seat.east-asia-core.ming-qing | 1644 | 1368 | E7 | B4 | OZ-01-B4 |
| seat.east-asia-core.shang-zhou@-1046.js | seat.east-asia-core.shang-zhou | -1046 | -1250 | E2 | B2 | OZ-01-B2 |
| seat.northeast-asia.yamato-ritsuryo-heian@710.js | seat.northeast-asia.yamato-ritsuryo-heian | 710 | 538 | E4 | B3 | OZ-02-B3 |
| seat.inner-asia.liao-jin@1115.js | seat.inner-asia.liao-jin | 1115 | 907 | E5 | B3 | OZ-03-B3 |
| seat.inner-asia.xiongnu-turks@552.js | seat.inner-asia.xiongnu-turks | 552 | -209 | E4 | B3 | OZ-03-B3 |
| seat.west-asia-north-africa.umayyad-abbasid@661.js | seat.west-asia-north-africa.umayyad-abbasid | 661 | 750 | E4 | B3 | OZ-06-B3 |
| seat.west-asia-north-africa.ottoman@1453.js | seat.west-asia-north-africa.ottoman | 1453 | 1299 | E7 | B4 | OZ-06-B4 |
| seat.west-asia-north-africa.ottoman@1789.js | seat.west-asia-north-africa.ottoman | 1789 | 1299 | E8 | B5 | OZ-06-B5 |
| seat.west-asia-north-africa.mesopotamia@-1792.js | seat.west-asia-north-africa.mesopotamia | -1792 | -3200 | E1 | B1 | OZ-06-B1 |
| seat.west-asia-north-africa.mesopotamia@-934.js | seat.west-asia-north-africa.mesopotamia | -934 | -3200 | E2 | B2 | OZ-06-B2 |
| seat.west-asia-north-africa.iranian-empire@224.js | seat.west-asia-north-africa.iranian-empire | 224 | -550 | E3 | B2 | OZ-06-B2 |
| seat.west-asia-north-africa.safavid-qajar@1789.js | seat.west-asia-north-africa.safavid-qajar | 1789 | 1501 | E8 | B5 | OZ-06-B5 |
| seat.europe-mediterranean.rome@-27.js | seat.europe-mediterranean.rome | -27 | -509 | E3 | B2 | OZ-07-B2 |
| seat.europe-mediterranean.byzantium@476.js | seat.europe-mediterranean.byzantium | 476 | 330 | E3 | B2 | OZ-07-B2 |
| seat.europe-mediterranean.england-britain@1215.js | seat.europe-mediterranean.england-britain | 1215 | 1066 | E6 | B3 | OZ-07-B3 |
| seat.europe-mediterranean.england-britain@1688.js | seat.europe-mediterranean.england-britain | 1688 | 1066 | E7 | B4 | OZ-07-B4 |
| seat.europe-mediterranean.france@1661.js | seat.europe-mediterranean.france | 1661 | 987 | E7 | B4 | OZ-07-B4 |
| seat.europe-mediterranean.france@1789.js | seat.europe-mediterranean.france | 1789 | 987 | E8 | B5 | OZ-07-B5 |
| seat.europe-mediterranean.russia@1547.js | seat.europe-mediterranean.russia | 1547 | 882 | E7 | B4 | OZ-07-B4 |
| seat.europe-mediterranean.russia@1700.js | seat.europe-mediterranean.russia | 1700 | 882 | E7 | B4 | OZ-07-B4 |
| seat.europe-mediterranean.prussia-germany@1713.js | seat.europe-mediterranean.prussia-germany | 1713 | 1871 | E7 | B4 | OZ-07-B4 |
| seat.europe-mediterranean.frankish-carolingian@800.js | seat.europe-mediterranean.frankish-carolingian | 800 | 481 | E4 | B3 | OZ-07-B3 |
| seat.southeast-asia.dutch-east-indies@1800.js | seat.southeast-asia.dutch-east-indies | 1800 | 1602 | E9 | B5 | OZ-05-B5 |
| seat.southeast-asia.maritime-srivijaya-majapahit@1293.js | seat.southeast-asia.maritime-srivijaya-majapahit | 1293 | 700 | E6 | B3 | OZ-05-B3 |
| seat.southeast-asia.pagan-konbaung@1752.js | seat.southeast-asia.pagan-konbaung | 1752 | 1044 | E8 | B5 | OZ-05-B5 |
| seat.south-asia.vedic-states-maurya@-322.js | seat.south-asia.vedic-states-maurya | -322 | -600 | E3 | B2 | OZ-04-B2 |
| seat.south-asia.british-india@1858.js | seat.south-asia.british-india | 1858 | 1757 | E9 | B5 | OZ-04-B5 |
| seat.sub-saharan-africa.mali-songhai@1464.js | seat.sub-saharan-africa.mali-songhai | 1464 | 1235 | E7 | B4 | OZ-08-B4 |
| seat.sub-saharan-africa.kush-aksum@1.js | seat.sub-saharan-africa.kush-aksum | 1 | -800 | E3 | B2 | OZ-08-B2 |
| seat.sub-saharan-africa.cape-colony@1806.js | seat.sub-saharan-africa.cape-colony | 1806 | 1652 | E9 | B5 | OZ-08-B5 |
| seat.north-america.british-north-america-usa@1776.js | seat.north-america.british-north-america-usa | 1776 | 1607 | E8 | B5 | OZ-09-B5 |
| seat.north-america.british-north-america-usa@1789.js | seat.north-america.british-north-america-usa | 1789 | 1607 | E8 | B5 | OZ-09-B5 |
| seat.andes-south-america.brazil@1822.js | seat.andes-south-america.brazil | 1822 | 1500 | E9 | B5 | OZ-11-B5 |
| seat.australia-melanesia.australia-colony@1830.js | seat.australia-melanesia.australia-colony | 1830 | 1788 | E9 | B5 | OZ-12-B5 |
| seat.polynesia-micronesia.hawaii@1795.js | seat.polynesia-micronesia.hawaii | 1795 | 1600 | E8 | B5 | OZ-13-B5 |

（负年文件名的 `@-27` 等为字面连字符+负号；`seat.west-asia-north-africa.ottoman` 2 个变体、`mesopotamia` 2、`england-britain` 2、`france` 2、`russia` 2、`british-north-america-usa` 2，其余 24 席各 1 → 36。）

## 7. 示例骨架（最小示意；字段以 base pack 实际 schema 为准）

```js
// v8/src/content/packs/variants/seat.east-asia-core.tang-song@618.js
export const SEAT_VARIANT = {
  seat: {
    id: 'seat.east-asia-core.tang-song', dossier_ref: 'dossier.east-asia-core.tang-song.618',
    area_era_ref: 'OZ-01-B3', start_year: 618, entry_year: 618, entry_period: 'E4',
    name: '唐（618）', // 可选年标注
    arena: { forums: [...], vetoes: [...] }, ruling_coalition: [...], initial_goal_cluster_refs: [...],
    initial_current_refs: [...], in_force_policies: [...], actor_refs: [...], entry_card: {...},
    horizon: '...', visibility: '...', composite_note: '...', evidence: [/* ≥1 */], disputes: [], composite_mark: {...},
    source_confidence: 'medium', notes: '...',
  },
  dossier: { id: 'dossier.east-asia-core.tang-song.618', names: {...}, /* …同 base 结构… */ seat_refs: ['seat.east-asia-core.tang-song'], sources: [/* ≥3 一手+二手 */], evidence: [...], disputes: [...], ... },
  objects: { actors: [...≥3], relations: [...≥2], institutions: [...≥1], venues: [...≥1], traditions: [...≥2], currents: [...≥2], programs: [...≥2],
    goalClusters: [...≥1 program_refs 非空], policyTemplates: [/* 入口模板：execution.executor∈actors、flows 带单位、consequence、conditions 真/省略、applies_if.years 含 618、不是已在行 clause 的 policyRef */ ...],
    policies: [/* ≥1 in-force 结构化 clause 带 execution */ ...], obligations: [...≥1], outcomes: [...≥1], facts: [...≥2], registers: [...≥1],
    flows: [...], currentCandidates: [...], conditions: {...} /* 可选 events/nodes */ },
};
export default SEAT_VARIANT;
```

## 8. 落盘节奏 / 联络

- 4 写手各 9 个（名单见 `W10.md` §2）；落盘即被 `scanSeatVariants` / `scanSeatPackages().variants` / `loadSeatContent(seatId, year)` 发现（无需注册）。
- 卡住/发现契约缺口：发 data-dev（并抄 lead/content-architect）。**不要改** base pack、`variants/manifest.js`、`packs/{manifest,seat-loader,seat-pack,runtime,index}.js`、`schema/objects.js`、测试、lint/coverage。
- 相关：`W10-data.md`（数据层终态/命令/边界）；`W10.md` §2（逐变体内容要点/时点红线）；`W10-CONTENT-QA.md`（内容复核）。
