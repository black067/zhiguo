# W1 数据层：区域包加载、seat/dossier 运行时接口、W1 schema 扩展

> 范围：W1 批次（完整游戏的下一批工程/内容，不是交付/切片）。本文件记录 data-dev 在 W1 的写作用域：`v8/src/content/packs/**`、必要 schema 扩展（`schema/objects.js`、`validate.js` 的判型/收集表/一处 `family` 放行）、`v8/content-fixtures/area-pack.example.js`、`v8/tests/content-runtime*.test.mjs`、本文件、以及 `v8/tools/lint-content.mjs` / `v8/tools/coverage.mjs` 的 W1 区包段。**未改** canonical 冻结名单（只读）、core、ui、旧 v5。
> W0 文档仍见 `W0-data.md`；W1 之后它以“W0 时点快照”理解（AI/继任边数字、coverage 文案已按 W1 更新，见 §5）。

## 1. 文件清单（W1 新增/修改）

| 路径 | 作用 |
| --- | --- |
| `v8/src/content/packs/manifest.js` | 13 区 → `oz-XX.js` 清册；契约字段表（`AREA_PACK_FIELDS`/`AREA_CELL_FIELDS`）；seat/dossier 文件表（W1 为空骨架） |
| `v8/src/content/packs/area-pack.js` | `normalizeAreaPack`（camelCase 为准 + snake_case 别名）、`validateAreaPack`（与 canonical 逐格对账 + 文案 lint）、`validateAreaPacks`、`cellToAreaEra`/`packToAreaEras`、`GENERATION_YEARS=30`、`DEFAULT_NODE_CADENCE=1` |
| `v8/src/content/packs/area-loader.js` | `loadAreaPackModules`、`buildAreaRegistry`、`loadAreaPacks`、`pickAreaPackFromModule`（缺失/语法错/未导出 → 可读 missing/loadErrors，不抛） |
| `v8/src/content/packs/registry.js` | **eager 加载**：`AREA_PACK_LOAD`、`AREA_PACKS`（仅有效包）、`AREA_PACK_REPORTS`、`AREA_PACK_ORDER`、`AREA_PACK_GAPS`、`getAreaPack`、`getAreaCells`、`getAreaCell`、`getAreaPackReport`、`getAreaCoverageReport`、`reloadAreaPacks` |
| `v8/src/content/packs/runtime.js` | `createContentRuntime`、`defaultContentRuntime`、`contentRuntime`、`createSeatContentLoader`：区域包 + seat/dossier 加载门面 |
| `v8/src/content/packs/seats/index.js` | seat 包骨架：`SEAT_FILES`、`registerSeatPackage`、`loadSeatPackageFile`、`validateSeatPackage`（seat + dossier + canonical 一致性）、`pickSeatPackageFromModule` |
| `v8/src/content/packs/dossiers/index.js` | dossier 骨架：`DOSSIER_FILES`、`registerDossier`、`getDossier`、`listDossiers`、`loadDossier`（本地注入 → 文件表 → 缺失）、`validateDossierContent`、`pickDossierFromModule` |
| `v8/src/content/packs/index.js` | 统一入口（命名导出 + 命名空间式 default） |
| `v8/src/content/schema/objects.js` | W1 扩展 schema（§3） |
| `v8/src/content/validate.js` | `detectType`/`COLLECTIONS` 加入 W1 类型；`network_edge` 根级 `family` 放行（网络 6 族≠被禁的思潮家族）；re-export `PRE_ANNOUNCEMENT_PATTERN/UI_FORBIDDEN_DISPLAY_TERMS/UI_FORBIDDEN_FIELDS/findTermsInText/isPlainObject/issue` |
| `v8/src/content/terms/registry.js` | 微调：`协商—公议` 去掉过泛别名 `协商`（保留 公议/shura/shūrā/咨议）；其余术语/门控不变 |
| `v8/content-fixtures/area-pack.example.js` | OZ-01 区域包夹具（按 canonical：B0○、B1–B5●；工程夹具，非内容正文） |
| `v8/tests/content-runtime.test.mjs` | 19 测试：区包校验/对账/别名/加载器/映射/扩展 schema/seat·dossier 运行时 |
| `v8/tests/content-runtime-cli.test.mjs` | 6 测试：lint/coverage 区包段、`--require-areas`/`--strict-areas`、W1 收尾门（13/13 自动生效） |
| `v8/tools/lint-content.mjs` | 新增 `sections.areas`；`--no-areas`、`--require-areas`；`--quiet` 摘要；README 级帮助更新 |
| `v8/tools/coverage.mjs` | 报告新增 `areas` 段与区包缺口；`--strict-areas`/`--no-areas`；AI 实体/继任边改为 W1 预期；`ai-entities` 通过；`successor-edges` 通过；新增 `ai-only-balance` 按实体 `categoryId` 统计 |
| `v8/tests/content-coverage.test.mjs`、`content-cli.test.mjs` | 更新 W1 预期（AI 72/继任 480/pass；`W0/W1 缺口` 文案；W0 段用 `--no-areas` 隔离 writer 区包质量） |

## 2. 区域包契约（W1）

writers 写到 `v8/src/content/packs/areas/oz-01..13.js`（ESM；`export const AREA_PACK = {...}` 或 `export default {...}`）。契约以 `v8/docs/W1-CONTENT.md`（content-architect, w1-area-pack-v1）与 `W1.md` §2 为准；loader 归一化后形状：

```js
AREA_PACK = {
  id: 'OZ-01',                 // canonical AREAS id（与文件 oz-01.js 必须一致）
  name: '东亚核心',             // 必须等于 canonical 操作区名
  overview: '…',               // 区域概述（必填）
  sources: [{ title|label, note?, author?, year?, url? } | 'string'],   // ≥1，真实可查
  networkNodeRefs: [{ id?, name, note? } | 'string'],                    // 数组（空 → warning E-PACK-W06）
  networkLinks: ['NET-01', …], // 可选：与 canonical 14 网络的关联（只归一化，不校验 id；见 §7）
  coverageNote: '以 canonical COVERAGE 为准…', // 可选（缺 → warning）
  cells: [                     // 恰为 B0..B5 共 6 格
    { bandId:'B0', id:'OZ-01-B0', title:'…', years:{ start:-10000, end:-3500 },
      status:'○', playable:false,                 // 必须等于 canonical COVERAGE（●=true/○=false）
      summary:'…', activeConditions:['…'], forbiddenConcepts:['…'],
      positiveExamples:[{ name:'祖先祭祀', context:'…', carriers:['…'] } | 'string'], // ≥2
      composite:{ is:true, note:'…', attested?:'…', composite?:'…' },  // is:boolean + note 必填
      transitionConditions:['…'],                 // 到下一档的条件（B5 可为 []；B0–B4 空 → warning）
      sources:[…], gap?:'…', networkLinks?:['NET-01'] }
  ],
  gaps: ['…'],                 // 数组（W1 研究缺口/待办；可为 []；编者注不参与禁词扫描）
  notes?: '…'
}
```

- 别名容错（loader 归一化）：`bands|eraCells|era_cells|cellsByBand` → cells；`band_id|band`；`marker` → status；`active_conditions`、`forbidden_concepts`、`positive_examples`、`transition_conditions`、`network_nodes`、`coverage_note`、`years.startYear/start_year` 等；snake_case 均可读。**未知 pack/cell 字段只报 warning `E-PACK-W01`（不阻断）**，便于 content-architect 追加可选字段；若为新增必填字段须通知 data-dev 加入契约与校验。
- `positiveExamples` 允许纯字符串（给 warning `E-PACK-W03` 建议 `{name,context,carriers[]}`）；`carriers` 缺 → warning（W08）。
- `composite.is=true` 且 note 过短 → warning W09；`composite` 缺失/`is` 非 boolean → 错误 E-PACK-007。
- `sources` 条目须有 `title|label|name|citation`（字符串来源可直接用）。

### 2.1 校验规则（`validateAreaPack(pack, {areaId?, expectedAreaId?, canonical?})` → `{ok, areaId, errors[], warnings[], gaps, counts, pack}`）

| 规则 | 含义 |
| --- | --- |
| `E-PACK-001` | id 缺失/无效/不是 canonical 操作区，或与文件登记（oz-XX）不一致 |
| `E-PACK-002` | name 缺失或与 canonical 操作区名不一致 |
| `E-PACK-003` | cells 不是恰为 B0–B5 共 6 格（缺格/重复/未知档/非对象） |
| `E-PACK-004` | `status`/`playable` 与 canonical `COVERAGE` 同区同档不一致，或两者自相矛盾；`status` 非 ●/○、`playable` 非 boolean |
| `E-PACK-005` | `years.start/end` 与 canonical `ERA_BANDS.startYear/endYear` 不一致 |
| `E-PACK-006` | 文案必填缺失：overview、title、summary、activeConditions≥1、forbiddenConcepts≥1、positiveExamples≥2、正例 name 缺 |
| `E-PACK-007` | composite 缺失/形状错/`is` 非 boolean/note 空；来源条目形状错 |
| `E-PACK-008` | pack.sources 或 cell.sources 缺失/为空/条目无 title |
| `E-PACK-009` | gaps 不是数组 |
| `E-PACK-012` | networkNodeRefs 条目缺 name |
| `E-PACK-W01` | 未知 pack/cell 字段（已忽略；warning） |
| `E-PACK-W02` | playable 缺失，按 status 推导（warning） |
| `E-PACK-W03` | 正例为纯字符串，建议对象（warning） |
| `E-PACK-W04`–`W11` | overview 过短 / coverageNote 缺 / networkNodeRefs 空 / years 未写全 / 正例缺 carriers / composite note 过短 / 过渡条件空（B0–B4）/ cell.id 非 `OZ-xx-Bx`（均 warning） |

文案 lint（writer 包的正文；**不扫** `forbiddenConcepts`、`gaps`、`notes`、`sources`——它们天然会列举/说明现代范畴与“不写支持度”之类方法说明）：
- 扫描字段：`overview`、`cells[].title`、`summary`、`activeConditions[]`、`positiveExamples[].name/context`、`composite.note`（完整）；`transitionConditions[]`（只查 A 类/预告/禁词，不查 B 类年代）。
- 现代范畴（B 类术语）：按该档 `band` 与 `year = band.endYear - 1` 做 provenance 门控（`checkTermUse(..., {fullGate:false})`，**不要求 conditions/carriers**——区域包不携带条件 token）：早档出现现代范畴 → `E-ANACHRON-001`（forbidden_contexts）或 `E-ANACHRON-006`（早于首见年）。
- **否定式提及**：散文类字段（overview/summary/activeConditions/context/composite.note）中，术语出现前 24 字内有否定/反错置标记（不是/并非/非现代/不能/不得/不指/不意味着/不作/不把/不视为/禁止/无/不同于/尚未…）则不计为标签（如“不是现代人权”“不作‘野蛮人’奇观”）；**title 与 positiveExamples.name 不豁免**。
- A 类绝对误用词（原始人/野蛮人/文明等级）→ `E-ANACHRON-010`（否定式提及除外）；预告式命名 → `E-ANACHRON-008`。
- C 类词（帝国/封建/宗教/革命/阶级 等 16 个）**不得作 `title` 与正例 `name`** → `E-ANACHRON-009`（error；w1-area-pack-v1 定稿口径）；散文（summary/overview/activeConditions/context）不报，仍可作历史叙述用词。
- 量化/配额/解锁禁词（所有扫描字段）：`支持度/支持率/组织度/文明等级/现代化指数/研究进度/总分/得分/排名/排行榜/进度条/未解锁/解锁/难度档/DLC` → `E-TEXT-002`；`0–5 分/0–3 分/通用量表` → `E-QUANT-003`；“固定家族/家族数量固定/每席必须 N 个传统…” → `E-QUOTA-003`；`tier/unlock/unlocks/tech_tree` → `E-STAGE-001`。**编辑性否定说明除外**：散文类字段中如 ○ 格写“不是‘空档/未解锁’”“不写‘支持度’”等否定式提及不计为违规（`allowNegation`，窗口 24 字；title 与正例 name 不豁免）。顶层 `note`/`notes` 为编者注（不扫禁词，归一到 `pack.notes`）。
- 禁用键深扫：`support_score/organization_score/support/effects/numeric_effects/tier/unlock/family/family_id/family_count/fixed_family_count/quota/scale_0_5/rubric_0_3/universal_scale/rank/...` → 对应 E-QUANT/E-STAGE/E-QUOTA/E-ORDINAL。

> 说明：区域包 lint 是**内容层文案防线**（不写死家族/支持度/0–5/解锁；不在早档文案里写现代范畴），不是完整历史审校；内容质量仍由 writers + content-architect 复核 + 人工审校负责。否定式识别是 W1 启发式（已文档化），可能放过“以否定口吻作标签”的边界句，审校需留意。

## 3. W1 扩展 schema（`v8/src/content/schema/objects.js`）

| 类型 | 字段（必填以*标） | 说明 |
| --- | --- | --- |
| `production_fact` | id*、region_id*、domain*、aspect*（people/tools/knowledge/organization/land/security 或 人/器/知/合/地/安）、statement*、evidence*（string 或证据数组）、carrier*、trend{direction*,evidence*}*、sources*；可选 magnitude{value|range,unit,basis}、constraint、valid_from/to | F 生产条件事实（§2.2），不是 0–5 分 |
| `knowledge_item` | id*、domain*、content*（string 或 {statement}）、carriers*、transmission_mode*（oral/manuscript/print/standard/practice）、status*（transmitted/monopolized/suppressed/lost/revived）、conditions*、sources* | 知识/技艺；无科技树/研习解锁 |
| `region_cell` | id*、area*、subregion*、ecology*、production_fact_refs*、carrying_constraints*、network_node_refs*、rollup_fields*；可选 population、settlements、neighbor_refs | 运行区域单元（§2.1） |
| `venue` | id*、name*、who_enters*、procedure*、veto_points*、scope*、records_leakage*、active_when*、evidence≥1* | 场域（§2.6） |
| `network_node` | id*、type*、area*、region*、throughput*、controller*、reachability_visibility*、active_period*、evidence≥1* | 世界网络节点（§2.7） |
| `network_edge` | id*、family*、channel*、from*、to*、carried*、direction*、travel_time*、controllers*、risks*、active_from/to*（可 null）、change_conditions*、sources*；可选 tolls、chokepoints、variants | 世界网络边（§2.7）；根级 `family` 是网络 6 族，**不与** E-QUOTA-001 的“固定家族”冲突（仅 network_edge 根级放行） |
| `world_process` | id*、scope*、conditions*、stages≥1*、propagation_rules*、evidence≥1*；可选 anchor_refs | 长程进程（§2.7） |
| `area_era` | id*、area*、band*、years*、clock{years_per_period∈5/10/20/25/50/250, years_per_generation, node_cadence}*、active_conditions≥1*、forbidden_concepts*、positive_examples≥2*、composite{is,note}*、transition_conditions*、society_refs*；可选 thin{reason}、sources、gaps | 区域×年代包（§2.1）；`cellToAreaEra` 从区域包格映射而来 |

- `detectType` 已加入以上 8 类（`validateContent(obj)` 可自动判型；`area_era` 与 `era_context` 形状相近，推荐显式 `{type}`）。`validateBag` 的 ID 收集/冲突检测同样覆盖它们。
- W0 的 17 类 schema 未变（`SCHEMA_VERSION` 仍 `v8.1-w0.1`；本次为向后兼容的**类型扩展**，未升主版本）。
- 新类型同样受全局量化/配额/ordinal 规则约束（测试覆盖：`knowledge_item.support_score` → E-QUANT-002、`production_fact.effects` → E-QUANT-001）。

### 3.1 cell → area_era 映射（content-architect 确认项）

`cellToAreaEra(cell, pack, opts?)` / `packToAreaEras(pack)`（在 `packs/area-pack.js`，从 `packs/index.js` 导出）：
```
{ id: cell.id, area: pack.id, band: cell.bandId,
  years: { start_year: cell.years.start ?? canonical ERA_BANDS[band].startYear, end_year: … },
  clock: { years_per_period: canonical ERA_BANDS[band].turnYears, years_per_generation: 30, node_cadence: 1 },
  active_conditions, forbidden_concepts, positive_examples: [name＋（context）…],
  composite: { is, note, attested?, composite? }, transition_conditions, society_refs, sources, notes }
```
映射结果过 `area_era` schema 校验（测试覆盖，含拍长 250/50/25/20/10/5 与 30 年一代）。

## 4. 加载器与注册表 API

```js
import packs, {
  AREA_PACKS, AREA_PACK_LOAD, AREA_PACK_REPORTS, AREA_PACK_ORDER, AREA_PACK_GAPS,
  getAreaPack, getAreaCells, getAreaCell, getAreaPackReport, getAreaCoverageReport,
  validateAreaPack, validateAreaPacks, normalizeAreaPack,
  loadAreaPacks, loadAreaPackModules, buildAreaRegistry,
  cellToAreaEra, packToAreaEras,
  createContentRuntime, defaultContentRuntime, createSeatContentLoader,
} from '../src/content/packs/index.js';
```

- `AREA_PACK_LOAD = { packs(仅有效), reports(areaId→{ok,errors,warnings,gaps,counts,pack}), rawPacks, cellsByArea, cellsByKey, missing:[{areaId,file}], loadErrors:[{areaId,file,error,code}], invalid:[areaId…], order, summary:{expected,loaded,valid,invalid,missing,loadErrors,cells,playableCells,nonPlayableCells} }`。
- `AREA_PACKS`：areaId → 归一化包（只含校验通过者）。`AREA_PACK_REPORTS` 保留无效包的可读错误。缺失/无效不会抛异常；`summary.loaded + summary.missing + loadErrors.length === 13`（自洽）。
- `getAreaCoverageReport({packs?, expectedAreaIds?, canonical?})` → `{ok, expectedPacks, loadedPacks, missingPacks[], invalidPacks[], canonicalCells:78, expectedPlayable:60, presentCells, matchingCells, playableCells, nonPlayableCells, mismatches[{areaId,bandId,expected,actual,reason:'missing-pack'|'missing-cell'|'status-mismatch'}], rows[13×6], declaredGaps[]}`。
- `loadAreaPacks({modules?, raw?, areaIds?, importFn?, baseUrl?, canonical?})`：纯加载+构建（测试/工具用）；真实 eager 加载见 `AREA_PACK_LOAD`。`loadAreaPackModules` 对 `ERR_MODULE_NOT_FOUND`（文件未落盘）记 missing，对语法错/依赖错记 `loadErrors`（含 error message），对模块未导出识别记 `loadErrors`（code `E-PACK-EXPORT`）。
- 模块 ESM 缓存：`reloadAreaPacks()` 在同进程不会重读已 import 的文件；改 writer 包后请新开进程（CLI 每次新进程，正常）。

## 5. seat / dossier 运行时接口（W2/W3 骨架）

```js
const rt = createContentRuntime({ seatPackages?, dossiers?, packs?, canonical?, seatFiles?, dossierFiles? }); // 独立状态（测试推荐）
defaultContentRuntime // 真实区域包 + 空 seat/dossier 骨架

rt.registerSeatPackage(seatId, { seat, dossier?, eraContext?, objects? })   // 注入（引擎/测试夹具）
rt.loadSeatContent(seatId, entryYear?)  // async → { ok, status:'ok'|'missing'|'invalid', seatId, entryYear, bandId,
                                        //   canonicalSeat, seat, dossier, eraContext, areaPack, cell, bundle, errors[], warnings[] }
rt.loadDossier(dossierRef)              // async → { ok, status:'ok'|'missing'|'invalid', id, dossier, errors[], warnings[], source }
rt.registerDossier(ref, dossier); rt.getDossier(ref); rt.listDossiers()
rt.getAreaPack/ getAreaCells/ getAreaCell/ validateAreaPack/ getAreaCoverage/ getAreaPackReport/ listAreaIdsWithPacks
rt.validateSeatPackage(seat, dossier); rt.validateContent; rt.validateBag
```

- `loadSeatContent(seatId, entryYear)`：
  - `seatId` 必须是 canonical `SEATS` 的 id（否则 `E-PACK-030`）；`entryYear` 默认 `canonicalSeat.entryYear`，必须在 canonical 入局年（`entryYears`/`entryOptions`）且其所在档在 `availableBands` 内（否则 `E-PACK-033`，可读）。
  - seat 包来源：本地注册 → `seatFiles[seatId]`（文件表，W1 为空；约定 `packs/seats/<seatId>.js`，`export const SEAT_PACK = {seat, dossier?, eraContext?, objects?}` 或 default）；都没有 → `status:'missing'` + `E-PACK-031`。
  - dossier：包内 `dossier` → `rt.loadDossier(seat.dossier_ref)`（本地注册 → `dossierFiles` → `E-PACK-021` 缺失）。缺失/不合规 → `E-PACK-032` 等可读错误。
  - 校验：`validateContent(seat,{type:'seat'})` + `validateContent(dossier,{type:'dossier'})` + `seat.id===canonical`、`seat.dossier_ref===dossier.id`、`entry_year` 合法、dossier.seat_refs 含 seat（warning `E-PACK-W33`）；**不用** `catalog` 做跨对象引用闭合（seat 的 goal/current/policy/actor 引用由 W2+ 内容包一起校验）。
  - 附上 `areaPack`（canonical `areaId` 对应的有效区包；缺失只 warning `E-PACK-W34`）与 `cell`（内容 `entry_year` 所在档的区包格；`E-PACK-W35`）、`eraContext`（包内提供才有；W1 不自动构造）。
  - `bundle = { seat, dossier, eraContext, areaPack, cell, ...(pkg.objects || {}) }`：可直接喂给 core 的 `initializeFromContent(state, bundle)`。
- 给 core 接线：`setContentLoader(createSeatContentLoader(rt))`；loader 形状 `async ({seatId, entryYear}) => loadSeatContent 结果`（顶层含 `seat/dossier/eraContext/areaPack` 及 `bundle`）。`defaultContentRuntime` 的区包是真实 writers 包（eager），seat/dossier 在 W1 为空——`loadSeatContent` 会如实返回 `status:'missing'`，不会造内容。
- 文件表：`packs/manifest.js` 的 `DOSSIER_PACK_FILES`/`SEAT_PACK_FILES` 为 `{}`（W1）；W2/W3 内容落盘时填入 `dossierRef→文件`、`seatId→文件`（并把文件放在 `packs/dossiers/`、`packs/seats/`），或运行时 `register*` 注入。
- 全局便捷函数（`packs/index.js` 导出）：`registerSeatPackage`（全局注册表）、`getSeatPackage`、`listSeatPackages`、`loadSeatPackageFile`、`validateSeatPackage`；`registerDossier`、`loadDossier`、`getRegisteredDossier` 等。`defaultContentRuntime` 使用的是 `runtime.js` 内部的本地 Map（测试/引擎注入请用 `createContentRuntime({seatPackages})` 或 runtime 方法）。

## 6. 命令与行为

```powershell
# W1 全套（W0 段 + 区域包段）；区包 present 但无效/载入失败 → exit 1；缺包默认记缺口 warning
npm run v8:lint
node v8/tools/lint-content.mjs --json                    # sections.areas：valid/invalid/missing/loadErrors/coverage/reports
node v8/tools/lint-content.mjs --quiet                   # 只摘要
node v8/tools/lint-content.mjs --require-areas --quiet   # W1 收尾：13/13 齐全有效才 exit 0；缺失报 E-PACK-MISSING
node v8/tools/lint-content.mjs --no-areas --quiet        # 只跑 W0 段（隔离 writer 区包状态）
npm run v8:coverage                                      # canonical 硬结构 + 配额 + 区域包段（缺包/无效/对账 mismatch 列为缺口）
node v8/tools/coverage.mjs --json                        # 报告含 areas: {expected,loaded,valid,invalid,invalidPacks,missing,loadErrors,cells,playableCells,nonPlayableCells,coverageCells,presentCells,matchingCells,mismatches,declaredGaps,gaps}
node v8/tools/coverage.mjs --strict-areas                # 13 区包齐全且有效/对账一致才 exit 0
node v8/tools/coverage.mjs --no-areas                    # 跳过区域包段（W0 行为）
```

退出码：`lint-content` 0 通过 / 1 有失败（含 present 但无效的区包、`--require-areas` 下的缺失）/ 2 参数或加载错误。`coverage` 0 硬结构通过（或 `--strict`/`--strict-areas` 下满足附加条件）/ 1 硬结构错误或附加条件不满足 / 2 无法加载 canonical 或参数错误。`lint-content` 单文件 target 模式不变（正例 exit 0、反例 exit 1），`--no-areas` 不影响 target 模式。

`lint` 的 `sections.areas`：`{ok, expected:13, loaded, valid, invalid(number), invalidPacks[], missing[], loadErrors[], cells, playableCells, nonPlayableCells, coverage{ok,presentCells,matchingCells,canonicalCells,mismatches}, declaredGaps, errors[], warnings[], reports{areaId:{ok,errors,warnings,gaps,counts}}}`。`--require-areas` 仅把 missing 追加为 error（`E-PACK-MISSING`）；载入失败为 `E-PACK-LOAD`（在 areas.errors 里）。

## 7. W1 当前实测状态（写本文件时；writers 仍在落盘，数字会变）

- 区域包（writers 全部落盘后最终实测）：**13/13 有效，0 无效，0 缺失，0 载入失败**；78 格 = **60● / 18○**，●/○ 与 canonical `COVERAGE` 逐格一致（78/78）；writers 声明研究缺口 70 条（经 `gaps` 记录，非错误）。13 区：OZ-01 5●1○、OZ-02 4●2○、OZ-03 4●2○、OZ-04 5●1○、OZ-05 4●2○、OZ-06 5●1○、OZ-07 5●1○、OZ-08 4●2○、OZ-09 4●2○、OZ-10 4●2○、OZ-11 5●1○、OZ-12 6●、OZ-13 3●3○（以 `npm run v8:coverage` 实际输出为准；每包 6 格、title/summary/activeConditions/forbiddenConcepts≥1、positiveExamples≥2、composite、sources 均齐）。校验中暴露并修复的误报：OZ-04 B2“不是现代‘宗教宽容/人权’”、OZ-06“贵族协商”泛词+“不指现代人权”、OZ-10“不作‘野蛮’奇观”、OZ-13 ○ 格“不是‘空档/未解锁’”→ 通过“否定式编辑说明”与收紧 `协商—公议` 别名 + UI 禁词否定式处理解决；OZ-09 曾语法错（writer 已修）。各包内容正确性/史实审校仍归 writers + content-architect + 人工审校。
- 测试（最终实测）：`node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **118 tests，118 pass，0 fail，0 skipped**（W0 content 60 + W1 content 25〔19 runtime + 6 runtime-cli；两项 W1 收尾门已激活〕+ core 33）；`npm run v8:test` 同样 **118/118 pass**（exit 0）。`npm run v8:lint` exit 0；`node v8/tools/lint-content.mjs --require-areas --quiet` exit 0（13/13 有效、78 格 60●18○、对账 78/78）；`npm run v8:coverage` exit 0；`node v8/tools/coverage.mjs --strict-areas` exit 0（区包有效 13/13、对账 78/78、缺失 0）。
- canonical（W1 world-architect 补全后）：`AI_ENTITIES.entities=72`、`SUCCESSOR_EDGES=480` → `validateCanonical` ok、`E-CANON-W01/W02` 不再出现；`coverage` 的 `ai-entities`/`successor-edges` 为 pass；新增 `ai-only-balance` 按 `categoryId` 统计（72 实体 8 类：small_kingdoms 28、stateless 13、merchants/companies/pirates 10、trading_leagues 6、city_states 5、religious 4、foragers 3、maroon 3 → 非边缘类 53/72，pass）。
- 配额缺口记录（未改）：4 个审核大区席位占比 <10%（东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%）；`non-europe-internal` canonical 无字段 → missing_data（W1 由区域包/档案承载审校）；欧洲 12.5%≤20% 通过。
- `W0-data.md` 中“AI 实体缺失/继任边仅样例/欧洲 etc.”为 W0 时点快照；W1 起以本文件与 `npm run v8:coverage` 实际输出为准。

## 8. 已做 / 未做（W1 边界）

**已做**：区域包契约归一化 + 校验（id/name/cells/years/状态对账/必填/复合/证据/正例/反错置/禁词/禁用键）；eager 注册表与加载器（缺失/语法错/未导出可读报告，不抛）；`getAreaPack/getAreaCells/getAreaCell/validateAreaPack/getAreaCoverageReport`；`AREA_PACK_LOAD` 汇总；W1 收尾门（`--require-areas`/`--strict-areas`）；cell→`area_era` 映射（拍长/代际/节点节奏由 canonical+30+1 派生）；seat/dossier 运行时骨架（`createContentRuntime`、`loadSeatContent`、`loadDossier`、`register*`、`createSeatContentLoader`、校验与可读错误）；8 个 W1 schema；lint/coverage 区包段与缺口汇报；AI 72/继任 480 的 W1 coverage 预期与 `ai-only-balance`；fixture 区包 + 25 个 W1 测试。

**未做 / 边界**：
- 不写区域包正文（writers 负责）；不替 content-architect 审校内容质量；不修改 canonical/core/ui/旧 v5/根 package.json。
- seat/dossier **内容文件**未落盘（W2/W3）：`packs/seats/`、`packs/dossiers/` 只有骨架与空文件表；`loadSeatContent` 在真实 canonical 席位上会返回 `status:'missing'`（`E-PACK-031`），不会造假内容；`eraContext` 仅当注入包提供。
- `networkLinks`/`networkNodeRefs.id` 不校验是否为 canonical `NET-01..14` 成员（只归一化；writers 若写错 id 目前不报错）——W2 区包复核时再加 `E-PACK-013`（避免当前误杀 writers 的命名方式）。
- 区域包文案 lint 为启发式：否定式提及窗口 24 字；C 类词只在 title/正例 name 警告；不扫描 `forbiddenConcepts`/`gaps`/`notes`/`sources`；不检查“必然/先进落后”等目的论措辞（W2+ 文风审校/E-STAGE-002）；不校验正例与 `forbiddenConcepts` 的语义对应。
- 未做 `area_era` 独立文件加载（只提供映射）；未做区包 ID/文件名以外 canonical 细化字段（subregion/network 归属）校验。
- 未做 seat/dossier 的批次文件发现（文件表空）；未接 `setContentLoader` 的自动注册（需 lead/engine 在装配处调用 `createSeatContentLoader(defaultContentRuntime)`；W1 无真实 seat 内容，接入后仍为 missing，属预期）。
- W1 扩展 schema 只有结构/类型/枚举/禁字段校验；`production_fact`/`knowledge_item`/`network_*`/`world_process` 暂无样例内容包与 lint 接入（`validateBag` 正向可校验）。
- 其他 W1 组（规则层、AI 实体内容、继任边内容、UI 区包展示、区域包正文）不在本文件范围；以其各自 W1 文档/lead 验收为准。
