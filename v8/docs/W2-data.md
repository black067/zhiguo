# W2 数据层：seat pack 运行时（seat+dossier+objects）、共享库加载、扩展 schema

> **W4 更新提示**：W4 起 `SEAT_PACK_FILES`=36 席、`--require-seats`/`coverage --strict-seats` required 口径为 35 席（W2 必选 7 + W3 12 + W4 新 16）、可选 `[asante]`；新增 `entryPolicy` 报告/`E-PACK-W46` warning（仅 W4 新席）与 `loadSeatContents` helper。本文件为 W2 时点口径（7 必选 / 8 席），最新以 `W4-data.md` 为准。

> **W3 更新提示**：W3 起 `SEAT_PACK_FILES`=20 席（W2 10 + W3 新 12）、`--require-seats`/`coverage --strict-seats` 的 required 口径为 19 席（W2 必选 7 + W3 新 12）、可选 `[asante]`；另支持 `objects.flows`/`currentCandidates` 与 gloss/actor.org 的 packProfile 容错。本文件 §2–§7 为 **W2 时点口径**（7 必选 / 8 席有效），最新以 `W3-data.md` 与 `npm run v8:lint`/`v8:coverage` 为准。

> 范围：W2 批次（完整游戏的下一批工程/内容，不是交付/切片/原型）。本文件记录 data-dev 的 W2 写作用域：`v8/src/content/packs/**`、`v8/src/content/lib/**`、必要 schema 扩展（`schema/objects.js`、`validate.js`）、`v8/content-fixtures/seat-pack.example.js`、`v8/tests/content-seat-pack.test.mjs`、`v8/tests/content-runtime*.test.mjs`（更新）、`v8/tools/{lint-content,coverage}.mjs` 的 W2 段、本文件。**未改** canonical 冻结名单（只读）、core、ui、旧 v5、根 package.json。
> W0/W1 文档（`W0-data.md`/`W1-data.md`）仍为当时快照；接口在本文件更新处为准。W1 区域包/seat 骨架/术语/正反例行为保持（测试不回归）。

## 1. 文件清单（W2 新增/修改）

| 路径 | 作用 |
| --- | --- |
| `v8/src/content/packs/manifest.js` | W2 试点清单：`W2_REQUIRED_SEAT_IDS`（7：qin-han、mongol-empire、joseon、umayyad-abbasid、prussia-germany、inca、aboriginal-australia）、`W2_OPTIONAL_SEAT_IDS`（meiji、mughal、asante）、`SEAT_PACK_FILES`（10 席 → `<seatId>.js`）、`makeAllSeatFiles(seats)`（120 席 → 文件约定，W3+ 自动被发现）、`seatPackFileFor` |
| `v8/src/content/packs/seat-pack.js` | **纯函数、浏览器安全**：`validateSeatPack(pack, opts)`（seat+dossier+objects+引用闭合）、`buildSeatBundle(pack, opts)`（展平为 engine bundle）、`normalizeSeatObjects`、`collectReferencedTraditionIds`、`objectId`、`OBJECT_KEYS`、`isPolicyClause` |
| `v8/src/content/packs/seat-loader.js` | Node 侧：`scanSeatPackages(opts)`（试点文件表 + 已发现 `pack/seats/seat.*.js` → validateSeatPack → 逐包报告/required/optional 计数）、`discoverSeatFiles`、`loadSeatPackById`（文件缺失/载入失败可读，不抛） |
| `v8/src/content/packs/runtime.js` | `loadSeatContent(seatId, entryYear?)` 升级为完整校验（W2）；`bundle` 恒展平（含空集合键）；`validateSeatPack` 便捷方法、`scanSeatPacks`、`buildSeatBundle` 方法；注入 packs/seatPackages/dossiers/lib；`libTraditions/libFormation` 默认来自 `lib/index.js` |
| `v8/src/content/packs/index.js` | 再导出：`validateSeatPack`、`buildSeatBundle`、`normalizeSeatObjects`、`scanSeatPackages`、`discoverSeatFiles`、`loadSeatPackById`、`OBJECT_KEYS`、`SEAT_PACK_FILES`/`ALL_SEAT_PACK_FILES`、`makeAllSeatFiles`、`createLibRegistry`/`validateLib`/`pickTraditions`/`pickFormation`、`W2_*_SEAT_IDS` 等 |
| `v8/src/content/packs/seats/index.js` | `loadSeatPackageFile` 区分“文件缺失→null”与“载入失败/未导出 `_loadError`”；`pickSeatPackageFromModule`、`registerSeatPackage`、`validateSeatPackage`（W1 接口不变） |
| `v8/src/content/lib/registry.js` | **纯函数**：`createLibRegistry({traditions,formation})`（数组/映射/种子模块命名空间 → id 映射 + `getTradition`/`getFormationSchema`/`list*Ids`/`validate`）、`validateLib`、`pickTraditions`、`pickFormation` |
| `v8/src/content/lib/loader.js` | Node：`loadLibModules({importFn,baseUrl,existsCheck})` 动态 import `traditions/index.js`、`formation/index.js`；缺失/语法错 → missing/loadErrors |
| `v8/src/content/lib/index.js` | Node eager：`LIB_TRADITIONS`（id→tradition 映射）、`LIB_TRADITION_LIST`、`LIB_FORMATION`（id→formation 映射）、`LIB_FORMATION_LIST`、`getTradition(id)`、`getFormationSchema(id)`、`listTraditionIds`、`listFormationSchemaIds`、`validateLibRegistry()`、`LIB_LOAD`、`LIB_STATUS`、`createLibRegistry` 等 |
| `v8/src/content/schema/objects.js` | W2 扩展：新增 `channel`、`policy_clause`、`obligation`、`register_entry`；`policy` 增可选 `execution/parameters/rule/status/inForce/in_force/policyRef/program_refs/program_ref/clauseId/clause_id/enactedYear/addedYear/distortion`；`goal_cluster` 支持 `claims[]` 多 claim 形式（顶层必填仅 id+seat_ref；单 claim 形式在 validate.js 校验）；`relation_instance` 增可选 `settlement/regionId`；`goal_cluster` 增 `clusterId/seatRef` |
| `v8/src/content/validate.js` | `COLLECTIONS`/`detectType` 增 W2 类型；`checkProgramLinks` 支持 claims[]；`checkReferences` 支持 claims；policy_clause/obligation 的 id/clauseId 检查；**术语门控口径微调**：B 类的 `required_conditions/required_carriers` token 门控只对现代范畴（首见年 ≥1500 或 `term.modern.*`）强制，早期正当性资源只做 band/provenance 校验（详见 §4） |
| `v8/src/content/terms/registry.js` | W2 微调：`协商—公议` 去掉过泛别名 `协商`（W1 已做）；W2 无其它改动 |
| `v8/content-fixtures/seat-pack.example.js` | W2 seat pack 工程夹具（借用 qin-han id，entry_year -221；19 类对象/22 条对象；非内容正文） |
| `v8/tests/content-seat-pack.test.mjs` | W2 测试（15）：夹具校验/bundle/共享库引用/对象错误/引用闭合/多入局年/loadSeatContent/运行时/共享库注册表/真实种子/scanSeatPackages/CLI/W2 收尾门 |
| `v8/tests/content-runtime.test.mjs`、`content-runtime-cli.test.mjs`、`content-cli.test.mjs` | 适配：W1 收尾与 W0 段用 `--no-seats` 隔离 seat-pack 状态；W1 运行时测试的 `loadSeatContent` 断言与 W2 形状一致（bundle 空集合键） |
| `v8/tools/lint-content.mjs` | 新增 `sections.seatPacks`（W2 试点全量校验）与 `sections.lib`（共享库种子）；`--no-seats`、`--require-seats`；`--quiet` 摘要；`report.ok` 含二者 |
| `v8/tools/coverage.mjs` | 报告新增 `seatPacks`（W2 覆盖/必选/可选/逐席 counts）与 `lib` 计数；`--no-seats`、`--strict-seats`/`--require-seats`；文本段；缺/无效列 gaps |

## 2. W2 seat pack 契约（`packs/seats/<seatId>.js`）

```js
export const SEAT_PACK = { seat, dossier, objects: { ... }, eraContext? };
export default SEAT_PACK;
```
- `seat`：W0 schema（必填 evidence[]/disputes[]/composite_mark/source_confidence/entry_card/arena/ruling_coalition/horizon/visibility…）；`seat.id` = canonical `SEATS` id；`seat.entry_year ∈ canonical entryYears` 且所在档 ∈ `availableBands`。
- `dossier`：W0 schema（必填 evidence[]/disputes[]/composite_mark/source_confidence/recorded_by/silences/must_not_collapse/internal_differences≥2/conflicts≥1/production_facts≥1/relation_instances≥1…）；`dossier.id === seat.dossier_ref`；`dossier.seat_refs` 含且仅含本 seat id（W2 单席包；多席共档 W3+ 再放开）。
- **一个 pack 只覆盖一个 `entry_year`**（`seat.entry_year`）；`loadSeatContent(seatId)` 省略 entryYear 时用 pack 的 entry_year（无 pack 用 canonical entryYear）；给定 entryYear 必须 canonical 适用且等于 pack 覆盖年，否则 `E-PACK-036`；canonical 不适用 → `E-PACK-033`。多入局年变体（如 umayyad 661/750、prussia 1713/1871）W2 一包选一年（推荐默认/或任意 canonical 入局年，`package seat.entry_year` 写哪个就默认按哪个）；W3+ 再做同席多年变体。
- 文件发现：`SEAT_PACK_FILES`（10 试点）+ `ALL_SEAT_PACK_FILES`（120 席按 `<seatId>.js` 约定预生成）；`scanSeatPackages` 还会发现 `packs/seats/seat.*.js` 中不在文件表里的额外席包（W3+ 落盘即被发现）。
- `objects` 键（可写数组 / 单个对象 / {id:obj} 映射；下列别名均可）：

| objects 键（别名） | 校验类型 | 说明 |
| --- | --- | --- |
| `actors` | `actor` | |
| `relations`（`relationInstances`/`relation_instances`） | `relation_instance` | 可带 `settlement`（engine 结算）与 `internal_only_quantities`（`role:'extraction_rate'|'incentive'|'coercion'`） |
| `institutions` | `institution`（lifecycle 必填） | |
| `venues` | `venue` | |
| `channels` | `channel`（W2 新增；id/name 必填，宽松 extra） | |
| `traditions` | `tradition` | 可自带；被引用的共享库 tradition 自动并入 bundle |
| `currents`（`current_ideas`） | `current_idea` | |
| `programs` | `program`（program_id） | `relations_to_RGP.{R,G,P}` 若写则建议 id（未解析只 warning E-PACK-W42） |
| `goalClusters`（`goals`/`goal_clusters`） | `goal_cluster` | **支持 claims[] 多 claim 形式** `{id, seat_ref, claims:[{statement, genealogy:{program_refs:[...]}, supporters, payers, opponents, criteria, tensions, test_state, reinterpretation_options, deviation_cost, evidence}]}`；也兼容 W0 单 claim 形式（statement+genealogy+…顶层必填） |
| `policyTemplates`（`policy_templates`） | `policy` | 模板；可带 `execution`（engine 也读模板 execution 作为 clause 回退） |
| `policies`（`clauses`） | 逐项：`status:'in_force'`/`inForce:true`/`execution`/`clauseId`/`policyRef` → **`policy_clause`**（W2 新增；id 或 clauseId 至少其一；宽松 extra）；否则 → `policy` 模板（进 policyTemplates 桶） | clause 的 `policyRef` 若写须指向 pack 内模板 id；`execution.executor` 须为 pack 内 actor id |
| `obligations` | **`obligation`**（W2 新增；id 或 obligationId 至少其一；宽松 extra） | `instance`→pack 内 relation id；`execution.executor`→actor id |
| `outcomes`（`consequences`） | `outcome`（H） | |
| `facts`（`productionFacts`/`production_facts`） | `production_fact` | id/region_id/domain/aspect/statement/evidence/carrier/trend/sources 必填；可带 magnitude{value,unit,basis} |
| `events` | `event` | |
| `networks` | `network_edge` / `network_node`（按字段自动判） | 可选 |
| `regions`（`regionCells`） | `region_cell` | 可选 |
| `knowledge`/`knowledgeItems` | `knowledge_item` | 可选 |
| `worldProcesses` | `world_process` | 可选 |
| `registers` | `register_entry`（`{region, register, value:number, unit:string, year?}` 数组；或对象映射 `{region:{register:{value,unit}}}` 归一） | engine `collectRegisters` 读 |
| `conditions` | 对象映射 `{name: boolean|谓词对象|字符串}`（不逐个 schema；值类型检查＋禁用键深扫） | 进 engine `conditionTable` |
| `ruleConfig` | 任意对象（禁用键深扫） | 透传 engine（如 `settlement:{kIncentive,kCoercion}`） |

- 未知 objects 键 → warning `E-PACK-W40`（忽略）；W0 严格类型的未知字段 → `E-STRUCT-001`（error）；W2 宽松类型（channel/policy_clause/obligation/register_entry）允许额外字段（engine 读的 execution/flows 等），但禁用键（support_score/effects/tier/unlock/family_count/固定家族/0–5 量表/rank…）仍按 `E-QUANT-*`/`E-STAGE-001`/`E-QUOTA-*`/`E-ORDINAL-002` 报错（含 conditions/ruleConfig/execution 内嵌）。
- 每个对象：`validateContent(obj, {type})`（W0/W2 schema + 反时代错置/禁词/禁字段/钩子）；错误汇总带路径 `$.objects.<键>[i]` 与对象 id。

### 2.1 引用闭合（仅当 objects 非空；W1 式空包按 W1 规则 + warning W40）

**error `E-PACK-043`（未解析引用）**：
- seat：`initial_current_refs`→currents、`initial_goal_cluster_refs`→goalClusters、`actor_refs`→actors、`in_force_policies`→clauses∪policyTemplates；
- dossier：`actor_refs`→actors、`relation_instances`→relations、`institution_refs`→institutions、`tradition_refs`→pack traditions∪`LIB_TRADITIONS`、`production_facts`→facts、`currents_by_era[].current_ref`→currents、`seat_refs`→仅本 seat id；
- current：`derived_from.tradition_refs`、`linked_traditions`→pack∪lib traditions；`derived_from.formation_schema_ref`→`LIB_FORMATION`（库为空时只 warning W45）；`context.seat`→本 seat 或 canonical seat；
- tradition：`linked_currents`→currents；
- program：`source_current_refs`→currents、`tradition_refs`→pack∪lib、`parent_refs`/`split_refs`/`merge_refs`→programs；
- goal（claims[] 或单 claim / goal_claim）：`genealogy.program_refs`→programs（非空缺失 → `E-PROGRAM-001`）、`current_refs`→currents、`tradition_refs`→pack∪lib；
- clause：`policyRef|policy_ref|templateRef|template_ref`→policyTemplates；`program_refs`→programs；`consequence_refs`→outcomes；
- policy 模板：`program_refs`/`program_ref`→programs；`consequence_refs`→outcomes；
- obligation：`instance`/`relationId`→relations；
- event：`consequence_refs`→outcomes。
**error `E-PACK-045`**：`execution.executor`（或 `parameters.execution.executor`）——每个 id 须为 pack 内 actor id（engine 要求 state.actors）。
**warning**：`E-PACK-W42`：`program.relations_to_RGP.{R,G,P}` 未解析；`E-PACK-W43`：`concept_refs`/`tradition.concepts` 不在 W0 术语注册表（36 条种子；W3+ 扩表）；`E-PACK-W44`：pack 与共享库同 id tradition（pack 优先）；`E-PACK-W45`：formation 库为空/未落盘时的 `formation_schema_ref`；`E-PACK-W40`：空 objects/未知键。
**seat/dossier 基础校验**（`validateSeatPackage`，W1 接口不变）：canonical 席位存在（`E-PACK-030`）、seat.id 与请求一致（`E-PACK-041`）、dossier_ref===dossier.id（`E-PACK-032`）、entry_year ∈ canonical entryYears 且档 ∈ availableBands（`E-PACK-033`）、entry_year 与请求年一致（`E-PACK-036`）、seat/dossier schema、dossier.seat_refs 含 seat（warning W33）。

### 2.2 新规则 ID（W2）

| 规则 | 含义 |
| --- | --- |
| `E-PACK-036` | seat pack 覆盖的 entry_year 与请求不一致（或非 canonical 入局年） |
| `E-PACK-040` | seat pack 不是对象 |
| `E-PACK-041` | seat.id 与请求/文件登记不一致 |
| `E-PACK-043` | objects 引用未解析（见 §2.1 清单） |
| `E-PACK-045` | execution.executor 未解析（须 pack 内 actor id） |
| `E-PACK-W40` | objects 为空（W1 式包）或含未识别键（warning） |
| `E-PACK-W42`–`W45` | 见 §2.1（warning） |
| `E-PACK-LOAD` | seat 文件载入失败/未导出 SEAT_PACK（seat-loader 报告；lint 的 seatPacks.errors） |
| `E-PACK-MISSING` | W2 必选试点缺失/未通过（`--require-seats` 时为 error，否则 warning）；`E-PACK-MISSING-OPT`：可选试点缺失（始终 warning） |

## 3. `loadSeatContent` 与 bundle（给 core / UI）

```js
rt.loadSeatContent(seatId, entryYear?) → {
  ok, status:'ok'|'missing'|'invalid', seatId, entryYear, bandId,
  canonicalSeat, seat, dossier, eraContext, areaPack, cell,
  bundle,            // 恒展平（见下）；W1 式空包也返回空集合键
  errors[], warnings[], counts, validation:{ok,errors,warnings,counts,ids,hasObjects,reports}
}
```
- **bundle 形状（展平）**：`{ seat, dossier, eraContext (null 或对象), areaPack, cell, actors, relations, institutions, venues, channels, traditions, currents, programs, goalClusters, policyTemplates, policies, obligations, outcomes, facts, events, networks, regions, [knowledgeItems], [worldProcesses], [registers], [conditions], [ruleConfig] }`。engine `initializeFromContent` 可直接吃（`policies`=在行条款、`policyTemplates`=模板、`goalClusters[].claims[]`、`facts`=production_fact、`registers` 数组、`conditions` 对象、`ruleConfig` 透传）。被引用但不在包内的 `LIB_TRADITIONS` 自动并入 `bundle.traditions`（只并入被引用者，不整库倾倒；`buildSeatBundle` 返回 `traditionsFromLib`）。
- 纯函数（浏览器安全入口）：`import { validateSeatPack, buildSeatBundle, normalizeSeatObjects } from 'v8/src/content/packs/seat-pack.js'`；共享库纯函数 `import { createLibRegistry, validateLib } from 'v8/src/content/lib/registry.js'`。**不要**从 `packs/index.js`（含 Node loader）或 `lib/index.js`（含 `node:fs` 动态加载）进入浏览器 bundle；UI 若静态 import 种子文件，可 `createLibRegistry({traditions, formation})` 后把 `reg.traditions`/`reg.formation` 传给 `buildSeatBundle(pack, {libTraditions: reg.traditionsById, libFormation: reg.formationById})` 与 `validateSeatPack`。`buildSeatBundle` 输出不含 `areaPack/cell`（由 runtime 附加），UI 可自行加当前区包格。
- 引擎接线：`setContentLoader(async ({seatId, entryYear}) => defaultContentRuntime.loadSeatContent(seatId, entryYear))`；`createGameAsync({seatId, content:'auto'})`。`loadSeatContent` 的 `ok:false`（missing/invalid）会由 engine 记 `content_unavailable` 并保持 W0（不崩）。
- missing/invalid 语义：无席位内容（文件未落盘，如非试点席）→ `status:'missing'` + `E-PACK-031`；有内容但 seat/dossier/objects 校验失败 → `status:'invalid'` + 可读 errors；未知席位 → `E-PACK-030`；非法入局年 → `E-PACK-033`。**不造假内容**。
- seat 文件未落盘时的 `loadSeatContent` 不再依赖 `SEAT_PACK_FILES` 登记：按 canonical 120 席的 `<seatId>.js` 约定查文件（缺 → missing）；试点 10 席也在 `SEAT_PACK_FILES` 清册。

## 4. 共享库（`v8/src/content/lib/`）

- 种子（v7-hist-modes 产出）：`lib/traditions/index.js`（`TRADITIONS`/`LIB_TRADITIONS` 数组、`TRADITION_BY_ID`、`getTradition`、`listTraditionIds`；字段严格 W0 `tradition` schema）与 `lib/formation/index.js`（`FORMATION_SCHEMAS`/`LIB_FORMATION` 数组、`FORMATION_SCHEMA_BY_ID`、`getFormationSchema`、`listFormationSchemaIds`；字段严格 `formation_schema` schema）。W2 为种子（约 36 traditions / 约 17 formation），**非全量 700–1000/24–32**，不按数量宣称达标。
- 加载：`lib/index.js` eager 动态 import，缺文件/语法错 → `LIB_LOAD.missing`/`loadErrors` 可读（不抛）；`LIB_STATUS` = `{ok, traditions, formation, missing, loadErrors, version:'w2-seed'}`。`lib/registry.js` 纯函数可单测：`createLibRegistry({traditions, formation})`、`validateLib(...)`（逐条 `validateContent` + id 唯一 + 概念引用只 warning `E-LIB-W01` + seed `linked_currents` 非空 warning `E-LIB-W02`）。
- **命名注意**：种子模块自身导出的 `LIB_TRADITIONS` 是**数组**；`lib/index.js` 导出的 `LIB_TRADITIONS` 是 **id→对象映射**（已归一，供 seat-pack 引用解析与 bundle 合并）。`getTradition(id)` 在 `lib/index.js` 取映射；种子模块的直接 `getTradition` 仍是其自带实现（等价）。
- seat pack 的 traditions 可自带、可引用共享库 id（`derived_from.tradition_refs`/`linked_traditions`/`program.tradition_refs`/`goal genealogy.tradition_refs`/`dossier.tradition_refs`）；两者同 id 时 pack 自带优先（warning W44）。共享库自身不校验 seat 引用（种子 `linked_currents` 可空）。

## 5. 术语门控口径微调（W2，向后兼容）

- W0 的 B 类术语门控对 **现代范畴**保持原样：`forbidden_contexts`/首见年（provenance）、`required_conditions` 全部满足（`context.conditions` token）、`required_carriers_institutions` 至少一个命中；`canGenerateCurrent` 五步闸不变、40 项审计不变；负例（自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义在 B0/B1/B2）仍全部 E-ANACHRON-001；改名绕过（007）、预告（008）、借用不能绕过条件（006）、概念过早（004）不变。
- **微调**：`required_conditions/required_carriers` 的 token 门控只对“现代范畴”强制（`term.misuse_class==='B'` 且首见年 ≥1500 或 `term_id` 以 `term.modern.` 开头）。早期正当性资源（祖先祭祀/互惠/神圣秩序/亲属伦理/习惯法/王权—祭司—水利秩序/民本/变法/协商—公议）在正文/命名/今语注里只做 band/provenance 校验，不再要求作者把 `classical_texts`/`scholar_officials` 等 token 名写齐（W2 正文用历史名称写 carriers，避免 token 误杀）。`canGenerateCurrent` 早期正例仍通过；现代范畴生成仍须条件+载体。
- **seat pack 口径（W2，packProfile）**：`validateSeatPack` 调 `validateContent(obj, {type, termGate:'provenance', packProfile:true})`。对已落盘的席位包内容：B 类术语只做 band/provenance 门控（同区包口径；不要求把 registry token 名单写进 `context.conditions/carriers`）；`current.claims` 只查“前自由主义/前民族主义/proto-…”预告（E-ANACHRON-008），不做 A/B/C 词表命中——claims 常转述他人/被殖民者视角（如殖民者把被殖民者称作“野蛮”），而 `local_name`/`gloss`/`texts_slogans`/叙述字段仍做 A 类（E-ANACHRON-010）与早档现代范畴（E-ANACHRON-001/006）门控。例：普鲁士 1871 包的 gloss/标语写“自由主义/民族主义/社会主义/民主”（19 世纪历史命名）在 B5 通过；先秦 B2 包写“自由主义”仍报 E-ANACHRON-001。**W0 默认（不传 packProfile 的 validateContent）行为与 40 项审计完全不变**；`canGenerateCurrent` 不变。
- 影响：W0 反向审计与正反例测试保持通过；`neg-anachron-condition-missing`/`carrier-missing`（均用自由主义）不变。

## 6. 命令与输出

```powershell
npm run v8:lint                     # W0/W1 段 + seat packs（W2 试点全量校验）+ 共享库种子；present 但无效/载入失败 → error；缺失默认 warning
node v8/tools/lint-content.mjs --json | --quiet
node v8/tools/lint-content.mjs --require-seats --quiet     # W2 收尾：必选 7 席齐全有效才 exit 0（缺/未通过 → E-PACK-MISSING / 校验错误）
node v8/tools/lint-content.mjs --no-seats --quiet          # 跳过 seat packs 与共享库段（只跑 W0/W1 段；W0/W1 测试用）
node v8/tools/lint-content.mjs --no-areas --no-seats --quiet   # 只跑 W0 段
npm run v8:coverage                 # canonical 硬结构 + 配额 + 区域包段 + seatPacks 段（W2 覆盖/必选/可选/逐席 counts）+ 共享库计数
node v8/tools/coverage.mjs --json | --strict-seats | --require-seats | --no-seats
node v8/tools/coverage.mjs --strict-areas   # W1 收尾（区包 13/13）；--strict-seats 要求 W2 必选 7 席有效
```

- `lint` 的 `sections.seatPacks`：`{ok, expected, present, valid, invalid, required, requiredPresent, requiredMissing[], optional, optionalPresent, optionalMissing[], missing[], loadErrors[], discovered[], reports{seatId:{ok,status,entryYear,bandId,counts,hasObjects,errors,warnings}}, errors[], warnings[]}`；`sections.lib`：`{ok, counts:{traditions,formation}, traditions, formation, status, errors, warnings}`。`--require-seats` 只把 **required 7 席**的缺失/未通过升为 error；optional 缺失始终 warning。
- `coverage` 的 `seatPacks`：`{ok, expected, present, valid, invalid, missing[], loadErrors[], discovered[], required, requiredPresent, requiredMissing[], optional, optionalPresent, optionalMissing[], reports, gaps[]}`；`--strict-seats` 要求无 invalid/loadErrors 且 requiredMissing 为空才 exit 0。默认退出码仍只看 canonical 硬结构（区包/席包问题列 gaps，不影响 exit 0；`--strict` 则任何缺口 exit 1）。
- W0/W1 测试隔离：`content-cli.test.mjs` 的 W0 段用 `--no-areas --no-seats`（或 `--no-canonical` 组合）；`content-runtime-cli.test.mjs` 的区域包收尾用 `--require-areas --no-seats`；W1 收尾的 `lint --quiet` 用 `--no-seats`。真实 seat pack 的状态由 W2 测试（`content-seat-pack.test.mjs`）与 `npm run v8:lint`（不带 --no-seats）断言。

## 7. W2 当前实测状态（写本文件时；writers/种子仍在落盘，数字会变）

- 真实 seat packs（`scanSeatPackages()`，最终实测）：**有效 8 / 10，无效 0，载入失败 0**——必选 **7/7**：qin-han（-221）、mongol-empire（1206）、joseon（1392）、umayyad-abbasid（750）、prussia-germany（1871，writer 修复 executor 后通过）、inca（1438）、aboriginal-australia（-10000）；可选 **1/3**：asante（1700）已落盘，meiji、mughal 未落盘（缺失 2，记 warning/optional-missing gap）。W2 收尾门（`--require-seats`/`--require-areas`、`coverage --strict-areas --strict-seats`）已激活并 **exit 0**。**此数不是 W2 验收结论**；以 lead 验收与 `npm run v8:lint`/`v8:coverage` 输出为准。
  - qin-han（content-architect exemplar）：valid，objects counts actors6/relations3/institutions3/venues2/traditions4/currents3/programs3/goals1/policyTemplates3/clauses2/obligations1/outcomes1/facts6/registers4；`loadSeatContent(...,-221)` ok。mongol-empire actors6/relations4/institutions4/venues3/traditions4/currents3/programs3/goals1/templates3/clauses2/obligations1/outcomes3/facts11/registers4；joseon actors7/relations4/institutions4/venues3/traditions4/currents5/programs5/goals1/templates4/clauses1/obligations1/outcomes3/facts12/registers2；umayyad-abbasid 750（actors7/relations4/institutions3/venues2/traditions4/currents4/programs4/goals2/templates2/clauses2/obligations2/outcomes2/facts5/registers3）；inca 1438（actors5/relations4/institutions4/venues4/traditions4/currents2/programs2/goals1/templates3/clauses2/obligations2/outcomes2/facts7/registers3）；aboriginal-australia -10000（actors4/relations3/institutions3/venues4/traditions4/currents2/programs2/goals1/templates2/clauses2/obligations2/outcomes2/facts5/registers3）；asante 1700（actors4/relations3/institutions3/venues3/traditions3/currents2/programs2/goals1/templates2/clauses2/obligations2/outcomes2/facts4/registers2）。
  - 说明：`relations_to_RGP` 非 id 只给 warning W42（content-architect 已改 id）；`concept_refs` 不在术语注册表只 warning W43（建议用已注册 term 或空数组）；多入局年席（umayyad 661/750、prussia 1713/1871）一包选一年，省略 entryYear 用 pack 的 seat.entry_year（umayyad 包为 750；prussia 包为 1871）。
- 共享库：`lib/traditions/index.js`（36 条）与 `lib/formation/index.js`（17 条）均已落盘：`LIB_STATUS={ok:true, traditions:36, formation:17, missing:[], loadErrors:[]}`；`validateLibRegistry()` ok、errors 0、warnings 0；`LIB_TRADITIONS`/`LIB_FORMATION` 映射计数 36/17。种子为 W2 lite（非全量 700–1000/24–32）；`formation_schema_ref` 现在应可解。
- 测试（最终实测）：`node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **142 tests，142 pass，0 fail，0 skipped**（W0 content 60 + W1 content 25 + W2 content 15〔含已激活的 W2 收尾门〕+ core/rules 42）；`npm run v8:test` 同样 **142/142** exit 0。`npm run v8:lint` exit 0；`lint-content --require-seats --require-areas` exit 0（区包 13/13、seat packs 必选 7/7、有效 8/10、可选 1/3、缺失 2、无效 0）；`npm run v8:coverage` exit 0；`coverage --strict-areas --strict-seats` exit 0（硬结构 PASS、区包 13/13 对账 78/78、seat packs 必选 7/7、共享库 36/17）。
- 夹具 `v8/content-fixtures/seat-pack.example.js`：`validateSeatPack` ok 0E 0W（22 条对象）、`buildSeatBundle` 展平 bundle、`loadSeatContent(QIN,-221)` ok，bundle 计数与共享库合并测试通过；用 `createGame → initializeFromContent → enableRules → advanceYear` 可初始化并推进（烟测通过，详见 core 测试）。

## 8. 已做 / 未做（W2 边界）

**已做**：seat pack 文件表/发现/加载（试点 10 席 + 120 席约定 + 额外发现）；`validateSeatPack` 完整校验（seat+dossier+objects+引用闭合+executor）；W2 schema（channel/policy_clause/obligation/register_entry + policy/goal/relation 扩展）；`buildSeatBundle`（展平、lib tradition 合并、别名归一）；`loadSeatContent` 升级（错误/警告可见、bundle 稳定形状、entryYear 规则、不抛）；共享库 loader/registry（traditions + formation 双种子，缺文件可读）；lint/coverage 的 W2 段与 flags；夹具 + 15 个 W2 测试；W0/W1 测试适配且不回归。

**未做 / 边界**：
- 不写 seat pack 内容（writers + content-architect 负责）；不替内容审校/史料核验。W2 仅 7+3 试点，W3+ 继续 120 席。
- 不校验 `relations_to_RGP.{R,G,P}` 为 error（W42 warning）；`concept_refs` 允许未注册 term（W43 warning；术语注册表仍 36 条 W0 种子，W3+ 扩）；不强制 `formation_schema_ref` 必须可解（库空时 W45 warning）。
- `goal_cluster` 的 claims[] 形式要求每个 claim 按 `GOAL_CLAIM` 字段；单 claim W0 形式顶层必填在 validate.js 自定义校验（非 kernel 条件必填）。W0 的 `next` 等未扩展。
- 多入局年同席的多套初始处境（variants）未做：一 pack 一个 entry_year（W3+）。
- `dossier` 拆分文件：`DOSSIER_PACK_FILES` 仍空（W2 推荐 dossier 内嵌 seat pack；runtime 已支持 `packs/dossiers/` 加载路径但未登记任何文件）。
- `registers` 的对象映射形式只做归一（`{region:{register:{value,unit}}}` → 条目）；`conditionTable` 的谓词对象不深校验（engine 负责求值）；`ruleConfig` 只做禁用键深扫，不做参数语义校验（engine 默认值/覆盖）。
- `objects` 键之外的 seat pack 顶层字段（除 notes）不识别；`eraContext` 仅透传（不校验其 schema；W3+ 可接入 `era_context` 校验）。
- seat pack 的 `policies` 内若把 in-force 条款写成纯模板（无 execution/status/clauseId/policyRef）→ 会被判为 policy 模板进 policyTemplates 桶（不会当 clause）；请在 `policies` 写条款时带 `clauseId`/`policyRef`/`status:'in_force'`/`inForce:true`/`execution` 之一。
- 未做浏览器 bundle 构建（ui-dev 负责；纯函数入口为 `packs/seat-pack.js` + `lib/registry.js`）；未做引擎规则/UI；不改 canonical/core/ui/旧 v5/根 package.json。
- 仍未做：W3+ 的 50–80 dossier、全量 700–1000 traditions、全量政策/事件/知识库、史料审校与外部来源核验；W2 不能称完整游戏/可玩交付/原型。
