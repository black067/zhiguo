# W0 数据/内容系统（schema、validator、术语注册表、lint、coverage）

> 范围：v8.1 完整游戏的 **W0 工程地基** 之一（data-dev 写作用域）。本文件说明已落盘的数据层代码、规则、命令、已做与未做。
> **不是** W1+ 内容正文、**不是**完整术语库、**不是**史料审校；W0 不宣称内容完整、不宣称配额全部达标。正例/反例均为 `*.w0` 工程夹具（`v8/content-fixtures/`），不是可发布内容。

## 1. 文件清单

| 路径 | 作用 |
| --- | --- |
| `v8/src/content/schema/kernel.js` | 最小声明式校验内核（string/number/enum/array/object/union；E-STRUCT-00x） |
| `v8/src/content/schema/common.js` | 字段构造器与共享子结构（证据、来源、provenance、reachability、composite_mark、钩子等） |
| `v8/src/content/schema/hooks.js` | 类型化钩子白名单 `HOOK_IDS`（31 个＝附录 F.1+G.2）、禁用钩子、最小参数表 |
| `v8/src/content/schema/objects.js` | 17 个内容对象的 schema（见 §2） |
| `v8/src/content/schema/index.js` | schema 入口再导出 |
| `v8/src/content/validate.js` | `validateContent` / `validateBag` / `validateTermRegistry` / `validateCanonical` / `normalizeCanonical` / `canGenerateCurrent` / `lintText` / `detectPlayerTextIssues` / `checkTermUse` / `deriveCoverage` / `makeCatalog` |
| `v8/src/content/terms/registry.js` | W0 最小术语注册表（36 条，A 3 / B 17 / C 16）；`TERMS`、`TERM_REGISTRY`、`findTermsInText`、`UI_FORBIDDEN_DISPLAY_TERMS`、`UI_FORBIDDEN_FIELDS`、`PRE_ANNOUNCEMENT_PATTERN` |
| `v8/content-fixtures/positive/` | 正例夹具 18 个对象（`objects.js`、`manifest.js`、单文件正例） |
| `v8/content-fixtures/negative/` | 反例夹具 60 个（`objects.js`、`manifest.js`、单文件反例） |
| `v8/content-fixtures/canonical-test/index.js` | canonical 测试夹具（9/13/54/6/10/120=64+56/14/78=60●18○/欧洲 15；**非终稿名单**） |
| `v8/tools/lint-content.mjs` | 内容 lint CLI（全套 + 单文件 target 模式）；导出 `runLint`、`runGateAudit`、`lintTargets` |
| `v8/tools/coverage.mjs` | 覆盖统计 CLI；导出 `loadCanonical`、`analyzeCoverage`、`formatCoverageText` |
| `v8/tests/content-*.test.mjs` | 4 个 node:test 文件，60 个测试（schema / 反时代错置 / coverage / CLI） |

未触碰：`v8/src/content/canonical/**`（world-architect）、`v8/src/core/**`（engine-dev）、`v8/src/ui/**`（ui-dev）、`v8/tools/build.mjs`、根 `package.json`（lead 已加 `v8:test`/`v8:lint`/`v8:coverage`/`v8:build`）、旧 `src/`/`index.html`。

## 2. Schema（对象与关键必填）

字段命名对齐 `content-architecture-v81.md` §2.1–2.8、§5.2 与 `systems-design-v81-appendix.md` G.2。顶层对象严格（未知字段报 `E-STRUCT-001`）；数组/来源/证据等子记录在 `common.js` 中定义（证据/来源允许作者扩展字段）。

| 类型（`validateContent` 的 type） | 关键必填/规则 |
| --- | --- |
| `tradition` | id、local_name、category、provenance{period,region}、texts{oral,written}、concepts、carriers、institutions、status、reinterpretation_evidence、translation_chain、sources、linked_currents、misreadings、reachability{rarity,basis} |
| `current_idea` | id、context{region,era,year,band_id}、local_name、gloss、claims 六项（可为 null 但须显式）、derived_from{tradition_refs≥1,concept_refs,text_refs,formation_schema_ref,triggering_facts}、linked_traditions≥1、interface_hooks、carriers≥1、organizations/institutions/channels/patrons/actions、texts_slogans、stance_to、allies/opponents/repression/co_optation/factions、recent_evidence≥1、appears_if、cannot_if、status、sources、reachability |
| `program` | `program_id`、emic_name、gloss、source_current_refs≥1、tradition_refs≥1、concept_refs≥1、diagnosis、goals≥1、means≥1、timetable、supporters/bearers/organizations/patrons/beneficiaries/burden_bearers、opponents/rivals、relations_to_RGP{R,G,P}、conditions{appears_if}、evidence_refs≥1、parent/split/merge_refs、status 枚举、provenance、interface_hooks |
| `goal_cluster` | id、seat_ref、statement（或 `goal_claim`）、genealogy{program_refs≥1 必填}、supporters、payers、opponents、criteria≥1、tensions、test_state、reinterpretation_options、deviation_cost、evidence≥1；`E-PROGRAM-001` 校验 program_refs 非空 |
| `policy`（policy_template） | id、domain（14 类枚举：property/labour/obligation/tax_corvee/education/religion/military/trade/land/membership/knowledge/foreign/money_credit/infrastructure）、name、proposed_by、forum_requirements、vetoes、executors、clauses≥1、payments{who_pays,who_benefits,unaccounted}、delays、distortion_directions、conditions（事实/谓词，不用 N/D/L/C/K 数字）、if_no_action、reversibility、variants、cross_context_examples≥1（W1+ 应扩到 A/B/C/D 多例）、effect_hooks（必填，或 interface_hooks）、applies_if、sources |
| `relation_instance` | id、region_id、sector、type、fields 六项（possession_control / labor_coercion_consent / surplus_extraction / exchange_credit_redistribution / membership_exit / legitimation_opposition）、terms≥1、predominance{status,basis}、coexistence、reversal_paths、recent_changes、sources |
| `actor` | id、name、archetype（五类，可多选）、position{region,relation_instance_refs,identity}、resources≥1、organization{type,reach}、channels、exit_options、venues、demands、red_lines、posture、alliances、rivals、evidence≥1 |
| `institution` | id、type、carrier、rules≥1、resources、venue_refs、creation_conditions、evidence≥1、lifecycle{capture,co_optation,reinterpretation,corruption}（四键必填；条目须 trigger+consequence） |
| `seat` | id、dossier_ref、area_era_ref、start_year、entry_year、arena{forums,vetoes}、ruling_coalition、initial_goal_cluster_refs、initial_current_refs、in_force_policies、actor_refs、entry_card{who_rules,promise,who_waits_for_failure,debts,bottlenecks≥2,undercurrents,paths,regions,world_mode}、horizon、visibility、composite_note、**evidence[]≥1、disputes[]（键必填，可为 []）、composite_mark{type|kind|mark,reason（composite/mixed 另须 composite_part；composite 须 attested_part）}、source_confidence** |
| `dossier` | id、names{endonym,exonyms,period}、composite_mark、real_name_status、composite_provenance、basis、fictionalization_note、region_refs≥1、production_facts≥1、relation_instances≥1、tradition_refs、actor_refs、institution_refs、internal_differences≥2、conflicts≥1、external_links、succession_graph、seat_refs、currents_by_era、sources、**evidence[]≥1、disputes[]、composite_mark、source_confidence**、recorded_by≥1、silences≥1（"none" 须 `silences_note`；对象须 who/why/evidence_status/recorded_by）、must_not_collapse≥1、key_debates、sensitivity_notes、avoid_list、counterfactual_marks |
| `era_context` | id、area_ref、band_ref(B0–B5)、years{start_year,end_year}、clock{years_per_period∈{5,10,20,25,50,250},years_per_generation,node_cadence}、active_conditions≥1、forbidden_concepts、positive_examples≥2、composite{is,note}、transition_conditions、society_refs、可选 thin{reason} |
| `era_band` | id(B0–B5)、name、start_year、end_year、years_per_period∈{5,10,20,25,50,250} |
| `event`（event_template） | id、category、trigger（条件列表或 {all,any,not}）、signals≥1、horizon、scope、effect_hooks（或 interface_hooks）、consequence_refs≥1、memory、repeatability、variants、可选 historical_anchor{year,place,fidelity∈likely/contested/counterfactual,apply_if,deviation_note}、sources |
| `outcome`（H / consequence_template） | id、who_orders≥1、who_executes≥1、who_bears≥1、harms≥1、magnitude{value|range,unit,basis 必填}、distribution、text_concise、text_explicit（两档同机制；`mechanism_effects` 同源）、sources、contestation、memory、accounting{counted,uncounted} |
| `formation_schema` | id、scope{allowed_era_bands≥1,allowed_regions}、origin_cases≥1、required_concepts、appears_if、cannot_if、forbidden_contexts、carrier_roles≥1、institution_types、channel_types、claim_slots≥1、naming_policy、split_if/fuse_if/decline_if、anachronism_guard、test_samples≥2（不同时代×区域组合、含非欧、在 scope 内） |
| `term` | term_id、display_term、misuse_class(A/B/C)、first_plausible_period{start_year（A 类为 null）,label}、applicable_regions、required_conditions、required_carriers_institutions、forbidden_contexts、replacement_terms、translation_chain、evidence_refs≥1；可选 kind/aliases/modern_gloss/notes |
| `world_mode` | id∈historical_mixed/fictional_composite/strict_real、label、description、isDefault、recommended |

所有顶层对象另有可选公共位：`notes`、`internal_only_quantities`（内部模拟估计数组，每项须 `internal_only:true` + `scope` + `context_justification`，见 E-QUANT-004）、`_extensions`、`schema_version`。

ID 约定：tradition `tradition.*`、current `current.*`、program `program.*`、goal `goal.*`、policy `policy.*`、relation `relation.*`、actor `actor.*`、institution `institution.*`、seat `seat.*`、dossier `dossier.*`、era_context `era-context.*`、event `event.*`、outcome `outcome.*`、formation `formation.*`、term `term.*`（均为建议前缀，不强校验）。`validateContent(obj)` 可自动判型；建议显式 `validateContent(obj, {type})`。`validateBag(items, {checkRefs:true})` 做引用完整性与 ID 冲突。

## 3. 规则 ID

| 规则 | 含义 |
| --- | --- |
| `E-STRUCT-000/001/002/003/004/005/006/008` | 无法判型 / 未知字段 / 未解析引用 / ID 冲突 / 必填缺失 / 类型或形状不符 / 枚举非法 / 数组·字符串约束 |
| `E-HOOK-000/001/002` | policy/event 未声明钩子 / 未知钩子 / 绑定参数缺最小参数（change_register 须 `unit`；add_goal_claim 须 `program_ref(s)` 等） |
| `E-QUANT-001/002/003/004` | 固定数值效果（`effects`、`numeric_effects`、`add_numeric_effect`、hook params 里的 score 等）/ 支持度·组织度类（`support_score`、`organization_score`，以及 `support` 等键取数值）/ 通用 0–5·0–3 量表（`scale_0_5`、`rubric_0_3`、`universal_scale`、rubric 数值）/ `internal_only` 缺 scope·context_justification 或 player_visible |
| `E-STAGE-001` | `tier`/`unlock`/`unlocks`/`tech_tree`/`stage_progress`/`next_tier` 等解锁/等级/阶段进度 |
| `E-ORDINAL-001/002` | 状态类字段（status/evidence_status/factions/predominance/order/priority/strength）被写成数值 ordinal / 通用 rank·ranking·ordinal 字段 |
| `E-QUOTA-001/002/003` | 固定家族/配额键（`family`、`family_id`、`family_count`、`quota`、`fixed_count`、`per_seat_count` 等）/ 把 formation 产出计入家族或配额（`counts_as_family`、`output_count`、`produces_families`）/ 固定数量上限（`max_currents`、`min_goals`、`currents_per_seat` 等）与文本“每席必须 N 个传统/思潮/目标簇”、固定家族数量 |
| `E-ANACHRON-001` | B 类术语在 `forbidden_contexts` 年代档内（早档禁作标签） |
| `E-ANACHRON-002` | 术语注册表条目缺 provenance/证据/门控字段；A 类 start_year 非 null 或 forbidden_contexts 无 `*` |
| `E-ANACHRON-003` | 思潮/纲领缺担纲载体、tradition 或近期经验（五步闸③④） |
| `E-ANACHRON-004` | 援引的概念/术语 provenance 晚于语境年份且无有效翻译链借用；援引 A 类词 |
| `E-ANACHRON-005` | B 类术语的 `required_conditions` 未满足 |
| `E-ANACHRON-006` | emic 名称/标语所用 B 类术语早于其首见年（provenance 未到）且无有效借用 |
| `E-ANACHRON-007` | 靠改名/今语注绕过（gloss 含现代范畴但语境不满足条件/载体/年代） |
| `E-ANACHRON-008` | “前自由主义/前民族主义/proto-liberal…”式预告（任何语境） |
| `E-ANACHRON-009`（warning） | C 类词（封建/种姓/奴隶制/帝国/阶级/宗教/革命…）作名称时须限定语境或改具体词 |
| `E-ANACHRON-010` | A 类绝对误用词（原始人/野蛮人/文明等级） |
| `E-PROGRAM-001/002` | program 缺 emic_name/evidence_refs/provenance/source_current_refs；goal_cluster 的 `genealogy.program_refs[]` 缺失/空；add_goal_claim 缺 program_ref |
| `E-EVID-001/003` | seat/dossier 缺 evidence[]/disputes[]/composite_mark/source_confidence；composite_mark 缺理由/据证·复合分界 |
| `E-SILENCE-001/002` | dossier 缺 silences/recorded_by，或 `none` 无理由；沉默条目缺 evidence_status/recorded_by |
| `E-FORMATION-001` | formation_schema 测试样本不足（<2 个不同时代×区域组合 / 无非欧） |
| `E-TEXT-002` | 玩家可见文本（entry_card、H 两档文本、goal statement、current gloss）含支持度/组织度/文明等级/排名/得分/解锁/进度条/DLC 等禁词 |
| `E-COVERAGE-001` | canonical 覆盖矩阵缺格 |
| `E-CANON-001…014`、`E-CANON-W01/W02` | canonical 硬结构：总数/ID/映射/名单 64+56/年代档/入局年段/SEAT 与 COVERAGE 互推/78 格 60●18○/欧洲 15/网络 6 族/世界模式缺失；W01 AI 实体未枚举、W02 继任边不足（warning，不硬失败） |

**不误伤**：历史数字只要出现在文本或带 `unit`+`basis` 的 `magnitude`/`change_register.value` 等合法位置即可（正例 outcome 的“二万万两”、policy 文本中的“12,000 户、380,000 亩”有测试）。`formation_schema` 的 `test_samples`/`scope`/`carrier_roles` 等候选库字段不受配额规则影响；只有 `family*`/`quota`/`counts_as_family`/固定上限键被禁。

## 4. 术语注册表与反时代错置

- 36 条最小集：A 类 3（原始人、野蛮人、文明等级）；B 类 17（自由主义 1812、民族主义 1789、社会主义 1820、现代人权 1776、公民社会 1780、意识形态 1796、世俗主义 1851、民主〔希腊局部 -508，注现代代议义〕+ 9 条早期正当性资源：祖先祭祀、互惠、神圣秩序、亲属伦理、习惯法、王权—祭司—水利秩序、民本、变法、协商—公议）；C 类 16（封建、种姓、奴隶制、资本主义、现代化、工业化、部落、酋邦、帝国、专制、宗教、革命、文艺复兴、全球化、阶级、世界体系）。
- B 类每条的 `translation_chain` 记晚清/明治/奥斯曼等译介链（“自由”“民权”“社会主义”等），仅作 lint 借用门控与资料，不是史实正文。
- **门控口径（W0 实现取舍）**：`canGenerateCurrent(context, registry)` 五步闸：
  1. provenance/时代—区域 + `required_conditions`（须**全部**在 `context.conditions` 中）+ `required_carriers_institutions`（**至少一个**在 `context.carriers` 中）；A 类永禁；B 类命中 `forbidden_contexts` 直接失败；year < start_year 只有带 `borrow{network_edge,translation_chain,carriers[]}` **且** `required_conditions` 全满足才允许（借用不能绕过语义条件）。
  2. `tradition_refs` 非空；3. `carriers` 非空；4. `grievances` 非空（怨望/经验与机会）；5. `appears_if` 真值（true/非空数组/非空对象）。另：名称/今语注命中预告式正则直接失败（E-ANACHRON-008）。
- `validateContent(current_idea)` 用的语境来自 `context.conditions` + `obj.carriers`；对 `local_name` 与 `texts_slogans` 做完整 B 类门控；`gloss` 只按 E-ANACHRON-007 查“注释放行”；`claims` 是描述字段，只查 A 类、C 类 warning 与预告（不对“互惠/变法”等通用词做 B 类条件门控，避免误伤）。`lintText(text, ctx, {fullGate})` 可单独用于文本。
- 翻译链借用示例：晚清 1895 年 `local_name: 民权—议会—权利`、`gloss: …自由主义（liberalism）…`、条件 7 项齐备、载体 4 类齐备 → 通过（正例）；同一 gloss 放到 B1 → E-ANACHRON-007（反例）。社会主义 1890 年工业城市正例见 `current.europe.socialist-1890s-w0`。
- 负例文件：`neg-anachron-b0-liberalism`、`neg-anachron-b1-nationalism`、`neg-anachron-b1-socialism`、`neg-anachron-b0-human-rights`、`neg-anachron-b0-civil-society`、`neg-anachron-b1-ideology`、`neg-anachron-b1-secularism`、`neg-anachron-b2-liberalism-band` → 均报 `E-ANACHRON-001`；另有预告（008）、改名绕过（007）、借用不退条件（006）、条件缺失（005）、载体缺失（003）、概念过早（004）。
- UI 可复用：`v8/src/content/terms/registry.js` 的 `UI_FORBIDDEN_DISPLAY_TERMS`、`UI_FORBIDDEN_FIELDS`；`validate.js` 的 `detectPlayerTextIssues(text)` 返回 `{rule_id, severity, path, message}[]`。

## 5. canonical 读取适配与覆盖（`coverage.mjs`）

- `validate.js` 的 `normalizeCanonical(raw)` 同时接受 world-architect 实际导出的 camelCase（`AUDIT_REGIONS/AREAS/SUBREGIONS/ERA_BANDS[].startYear,turnYears/ENTRY_PERIODS[].year,bandId/SEATS[].areaId,entryYear,entryBands,ongoingBands,availableBands,listGroup,roster,polityType,isNonState,crossAreaIds/NETWORKS[].familyId/COVERAGE 平铺数组/WORLD_MODES/AI_ENTITIES 对象/SUCCESSOR_EDGES`）与 snake_case 别名（`OP_ZONES/op_zone_id/audit_region_id/entry_year/available_bands/roster/family_id/...`）。`AI_ENTITIES` 兼容对象（`entities[]`、`plannedCount`/`targetCountMin/Max`）与数组。
- 席的覆盖推导（`deriveCoverage`）：每席取 `availableBands`（否则 `entryBands ∪ ongoingBands`，否则由 `entryYear` 推档），计入 `areaId` **与 `crossAreaIds`**（拉皮塔—新几内亚 primary `OZ-12`、cross `OZ-13`，因此 ⑬ B1 为 ●；区席数仍按 primary：⑫3/⑬6）。COVERAGE 的 `playable/status/seatCount` 与 SEATS 推导逐格交叉核对（不一致 → `E-CANON-007`）。**本脚本不修改 canonical；名单/数字与 `world-scope-v81` 终稿的核对由 world-architect 负责。**
- 硬结构校验（真实 canonical 已跑）：`9 审核大区 / 13 操作区 / 54 次区域 / 6 档(B0–B5) / 10 入局年段(E0–E9 年份 -10000,-3500,-1200,-500,500,1000,1200,1450,1750,1800) / 120 席(64 main + 56 same_batch) / 14 网络(6 族，条数 3/3/4/1/1/2) / 78 格 60●18○（每档 ● 1/7/13/13/13/13）/ 欧洲—地中海 15/120=12.5% / 默认 world_mode=historical_mixed`。当前结果：**通过**。
- 真实 canonical 的 W0 统计（来自 `npm run v8:coverage`，2026-12-31）：每区席数（primary）8,8,10,10,9,12,15,13,10,7,9,3,6；每审核大区 16/9/10/10/12/15/13/26/9；类型分布 `chiefdom 12, kingdom 34, empire 35, republic 5, confederation 10, city_state 13, colonial_state 8, company 1, league 1, non_state 1`；`isNonState=true` 17、非国家/联盟/城市网络类合计 37/120=30.8%、colonial 10、industrial 4、compositeMark≠none 32。
- 配额/覆盖目标在报告中逐项标 `pass|gap|fail|missing_data`，**不臆造达标**。W0 记录到的缺口：
  - `AI_ENTITIES.entities` 为空（W0 仅计划 60–80）→ 缺数据；
  - `SUCCESSOR_EDGES` 仅 5 条样例（目标 450–600，W1+ 补）；
  - 审核大区席位占比 ≥10% 目标下：东南亚 9/120=7.5%、南亚 10/120=8.3%、中亚—内亚 10/120=8.3%、大洋洲—太平洋 9/120=7.5% 低于 10%（终稿名单已冻结，仅记录为缺口，不修改名单；欧洲 12.5% ≤20% 通过，美洲 21.7%）；
  - “每区 ≥1 条非欧洲中心内部动力”“AI-only 不得只给原住民/非国家/殖民地”在 canonical 无字段 → 缺数据，W1+ 由 area-era/dossier 内容承载与审校；
  - 非国家类占比口径含 `isNonState` 或 type∈{non_state,chiefdom,league,confederation,city_state}（游牧无独立字段，未单列）。
- 输出：默认文本；`--json` 输出 JSON；`--out <file>` 写 JSON；`--canonical <path>` 指定模块；`--fixture` 强制 `content-fixtures/canonical-test`；`--strict-canonical` 真实 canonical 不可用即 exit 2；`--strict` 有缺口即 exit 1。退出码：0 硬结构通过；1 硬结构错误（或 `--strict` 缺口）；2 无法加载 canonical/参数错误。

## 6. 命令

从 `projects/games/zhiguo` 运行（根 `package.json` 由 lead 维护）：

```powershell
npm run v8:lint                     # node v8/tools/lint-content.mjs ：术语注册表 + can_generate_current 审计 + 正例 + 反例 + canonical 硬结构
npm run v8:coverage                 # node v8/tools/coverage.mjs ：文本覆盖报告（真实 canonical；未落盘时回退夹具并提示）
npm run v8:test                     # node --test --test-isolation=none v8/tests
node v8/tools/lint-content.mjs --json
node v8/tools/lint-content.mjs --no-canonical --quiet
node v8/tools/lint-content.mjs --fixture
node v8/tools/lint-content.mjs v8/content-fixtures/negative/single-anachron-b0-liberalism.mjs      # 反例：exit 1，报 E-ANACHRON-001
node v8/tools/lint-content.mjs v8/content-fixtures/positive/single-current-minquan-1895.mjs      # 正例：exit 0
node v8/tools/coverage.mjs --json
node v8/tools/coverage.mjs --out v8/dist/coverage.json
node v8/tools/coverage.mjs --fixture
```

`lint-content` 的 target 模式：`<file.mjs>` 可导出 `type`+`data`（单对象）或 `default`（对象自动判型 / 数组按 bag 校验并查引用）；有 error 即 exit 1。全套模式退出码 0 通过 / 1 失败 / 2 参数或加载错误。

## 7. 测试（本次实际运行）

- `v8/tests/content-schema.test.mjs`（29）：schema 必填/类型/枚举/未知字段/数组约束/ID 冲突/引用完整性/program 链/seat·dossier 开工门/composite/silences/lifecycle/formation/量化·ordinal·配额各反例/历史数字不误伤/钩子/内部量与 core 白名单一致（若 core 存在）。
- `v8/tests/content-anachronism.test.mjs`（16）：术语字段/7 个现代范畴门控/A 类/早档 8 反例 E-ANACHRON-001/早期正例/晚清自由主义正例/预告/改名绕过/借用不退条件/条件·载体·概念过早/C 类 warning/五步闸双向审计/玩家文本禁词。
- `v8/tests/content-coverage.test.mjs`（11）：夹具与真实 canonical 硬结构、矩阵与 SEATS 互推、coverage 报告、配额缺口诚实、world_mode 三案、camel/snake 适配、篡改检出。
- `v8/tests/content-cli.test.mjs`（8）：lint 全套 exit 0（真实 canonical）、`--json` 分段全 ok、正例 18/反例 60、`--no-canonical`/`--fixture`、单文件正例 0/反例 1、coverage 文本与 `--json`/`--fixture`/`--out`、参数错误 exit 2。
- 实测：`node --test --test-isolation=none v8/tests` → **82/82 通过**（60 content + 22 core，2026-12-31 当时）；`npm run v8:lint` exit 0；`npm run v8:coverage` exit 0；`npm run v8:test` exit 0。真实 canonical 通过 `validateCanonical`。未运行的验证不宣称通过；其他组的测试/构建以其自身报告为准。

## 8. 已做 / 未做（W0 边界）

**已做**：17 个对象 schema 与校验内核；`validateContent/validateBag/validateTermRegistry/validateCanonical/validateBag` 引用与冲突校验；量化/阶段/ordinal/配额禁字段与 `internal_only` 规则；36 条术语最小注册表 + A/B/C 门控 + 翻译链借用 + 预告禁止 + `canGenerateCurrent` 五步闸 + 40 项双向审计；正例 18 对象（含早期祖先秩序、晚清自由主义、1890s 社会主义、seat/dossier/era_context/event/H/formation 等）与反例 60 个，均按期望通过/报错；canonical 适配与硬结构校验（真实 canonical 9/13/54/6/10/120=64+56/14/78=60●18○/欧洲 15）；coverage 报告与缺口清单；CLI + npm scripts；60 个 node:test。

**未做（W1+ 或有意排除）**：
- 不写 W1+ 内容正文（区域—年代包、120 席档案/六环初值、政策约 140、事件/进程/知识/传统/current 全量、50–80 dossier、14 网络细化、继任边 450–600），不做完整术语库（当前 36 条种子，不是全量）与史料审校/来源核验；正例/反例/canonical-test 均为工程夹具，`*.w0` id 不可当正式内容。
- 未给 `venue`、`network_node`、`network_edge`、`world_process`、`knowledge_item`、`production_fact`、`area_era`（内容对象）单独 schema（W0 任务书列举的核心对象已覆盖；这些应在 W1+ 按 content-arch §2.1–2.7 补，且与 canonical 的网络/次区域字段对齐）。
- 术语门控为 W0 简化：`required_carriers_institutions` 按“至少一个载体命中”判（非全部）；`applicable_regions` 只登记未强制；C 类仅 warning；借用/翻译链语义漂移测试、formation 生成器全量审计（每个 formation × 早档语境不产出）仅做了 `can_generate_current` 双向审计与 formation 样本人审字段，完整生成器审计留 W1+。
- `internal_only` 只检查字段存在/scope/context_justification/不得 player_visible；未做跨文明/跨时代/玩家可见的全部静态扫描（`internal_only` 量未接 PlayerView）。
- 未做文本长度/本地化/预算校验、UI 禁词以外的文风扫描、E-STEREO/E-CONSIST/E-NAMING/E-PLAY/E-REACH 等 W1+ 规则。
- coverage 的“每洲 ≥10%”“非国家≈25%”等只在 canonical 能统计的字段上统计；AI-only 平衡、非欧内部动力等无字段项明确标 `missing_data`，未写假数据。
- 未在浏览器/构建产物上验证（ui-dev/build 负责）；未修改 canonical/core/ui/根 package.json/旧 v5。

## 9. 给 W1+ 作者的接口提示

- 新增内容对象请直接 `import { validateContent } from '../src/content/validate.js'`（或 `validateBag` 集中校验），以 `{type, data}` 传类型；`notes`/`internal_only_quantities`/`schema_version` 为公共可选位；其他未知字段会被拒收。
- current_idea 的 `context.conditions` 要写术语 `required_conditions` 的**全部 token**（可用 `TERM_REGISTRY[id].required_conditions` 查），`context.carriers`/`carriers` 至少含一个 `required_carriers_institutions` token；翻译/借用的术语必须在 `context.borrow{network_edge,translation_chain,carriers[]}` 与 `translation_chain` 里留链，且不得绕过语义条件。语义漂移测试（误读/本土化/排斥各一例）W1+ 在 `translation_chain`/`misreadings` 补正文。
- 新术语先在 `v8/src/content/terms/registry.js` 登记（或 W1+ 独立 registry），并跑 `validateTermRegistry`；A/B/C 与 `first_plausible_period` 不写死真实/虚构模式。
- 规则/字段如需调整：改 `v8/src/content/schema/**` 与对应测试，并在 `v8/docs/W0-data.md` 记录；不要改 canonical/core/ui。
