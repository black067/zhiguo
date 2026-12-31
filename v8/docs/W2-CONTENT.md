# W2 内容契约：席位包（`SEAT_PACK`）v1

> 适用：`v8/src/content/packs/seats/<seatId>.js` 的 W2 试点席位包（秦汉 exemplar＋3 writers 的 6+ 必须试点），也是 W3+ 全量席位包的复刻模板。**W2 是完整游戏的内容/规则批次，不是可玩交付/切片/原型。** 依据：`docs/W2.md` §2–§4、`content-architecture-v81.md` §2、`systems-design-v81` 附录 F/G、`v8/src/content/schema/objects.js`、`v8/src/core/rules/{content,execution,currents,settlement}.js`、data-dev 的 W2 runtime 契约（2026-12-31）。
>
> **写权**：writers 只写自己的 `packs/seats/<seatId>.js`（一个 pack 一个 entry_year）；不改 canonical/core/ui/他人包/共享库。data-dev 负责 `SEAT_PACK_FILES`/loader/校验；engine-dev 不硬编码文明；content-architect 只维护本契约、`content-examples/seat-pack.example.js` 与秦汉 exemplar，并复核试点。

## 0. 文件、导出与 shape

- 路径：`v8/src/content/packs/seats/<seatId>.js`（seatId 与 canonical 一致，如 `seat.east-asia-core.qin-han`）；ESM；`export const SEAT_PACK = {...}; export default SEAT_PACK;`。
- **一个 pack 只覆盖一个 entry_year**（若 canonical 席位有多年入局，W2 取一个并让 `seat.entry_year` 与 canonical `entryYears` 一致；多年变体 W3+ 再拆。请求 annual 与 pack 不一致 → E-PACK-036）。
- `SEAT_PACK = { seat, dossier, objects:{...}, eraContext? }`：
  - `seat.id`＝canonical 席位 id；`seat.dossier_ref`＝`dossier.id`；`dossier.seat_refs` 含 `seat.id`；`seat.entry_year` ∈ canonical.entryYears 且落在 canonical.availableBands；`seat.area_era_ref` 用 W1 区域格的 `OZ-XX-Bn`（如 `OZ-01-B2`）。
  - `dossier` 放进 seat pack 的 `dossier` 字段（W2 推荐；减少断链；W3 再考虑拆分）。
  - `objects`：键名用 data-dev 的 loader 映射（见 §2）；`objects` 被展开进 bundle 顶层，`initializeFromContent` 直接消费。共享库引用（`LIB_TRADITIONS/LIB_FORMATION`）可解则用；W2 可全部自带，避免悬空。
- 参考 exemplar：`v8/content-examples/seat-pack.example.js`（最小完整示例/规范例）与真实 exemplar `v8/src/content/packs/seats/seat.east-asia-core.qin-han.js`（秦汉，W2 验收用）。writers 复刻秦汉的字段完整性与校验方式，不复制其历史内容。

## 1. `seat` 必填（严格 schema，按 `objects.js`）

`id, dossier_ref, area_era_ref, start_year, entry_year, [entry_period 可选但若填须在 canonical entryPeriods], arena{forums:[≥1], vetoes:[]}, ruling_coalition, initial_goal_cluster_refs[], initial_current_refs[], in_force_policies[], actor_refs[], entry_card{who_rules, promise, who_waits_for_failure, debts[≥1], bottlenecks[≥2], undercurrents[≥1], paths[≥1], regions[≥1], world_mode}, horizon, visibility, composite_note, evidence[≥1], disputes[], composite_mark{reason, type|kind|mark, attested_part?, composite_part?}, source_confidence(high|medium|low|contested|composite)`。

- `seat.id` 对应 canonical；`start_year` 通常＝`entry_year`（本入局年）；`entry_period` 可省略（如填：1206/1392 用 `E6`，前221 可用 `E3`）。
- `in_force_policies` 列出本 pack 的 in-force 条款/政策 id（必须能解到；W2 推荐 `policies` 里至少 1 条）；`initial_goal_cluster_refs`、`initial_current_refs`、`actor_refs` 必须解到本 pack 或共享库。
- `entry_card` 是处境界面卡：`who_rules`/`promise`/`who_waits_for_failure` 用当时话语；`debts`/`undercurrents`/`paths` 至少各 1；`bottlenecks` ≥2（事实，不写分数）；`world_mode` 用 `historical_mixed`（真实为主+复合标注；Q4 未定不写死未核定人物）。
- `evidence` 每项 `{id, statement, evidence_status, source_refs?, date?, place?, uncertain?}`；`disputes` 列学术争议（无则 `[]`）；`composite_mark` 写清理由/据证/复合；`source_confidence` 按史料基础选（秦漢高、基层估算可 medium/contested）。

## 2. `objects` 键、最少对象与校验类型

| objects 键 | 校验类型 | W2 最少 | 说明 |
| --- | --- | --- | --- |
| `actors` | `actor`（严格） | ≥2 | 集体行动者/位置，不写个人超能力；`archetype` 用英文枚举：`ruling_coalition/intermediary_executor/producer/subordinated_excluded/idea_knowledge_actor`；`position.relation_instance_refs` 引关系；`resources` 具体（土地/粮/兵/官职/教产/信息等） |
| `relations`（或 `relationInstances`） | `relation_instance`（严格） | ≥2 | 不同类型的真实关系实例（不是阶段标签）；`fields` 六项必填；`predominance{status,basis}`；`sources` |
| `institutions` | `institution`（严格） | ≥1 | `rules`、`evidence`、`lifecycle{capture,co_optation,reinterpretation,corruption}` 必填（可空数组）；`venue_refs` 引 venues |
| `venues` | `venue`（严格） | ≥1 | 真实场域（朝廷/郡县官府/乡里/军府等）；`who_enters`、`procedure`、`veto_points`、`scope`、`records_leakage`、`active_when`（可空条件数组）、`evidence` |
| `traditions` | `tradition`（严格） | ≥2 | 长期思想资源（法家/儒礼/天命/黄老等，历史命名，不写现代“主义”）；`linked_currents` 与 `currents` 对得上；`reachability{rarity,basis,...}`；`sources` |
| `currents`（或 `current_ideas`） | `current_idea`（严格） | ≥2 | 当下有组织思潮/运动；`local_name` 用当时话语、`claims` 六项显式（可 null）；`derived_from{tradition_refs,concept_refs,text_refs,formation_schema_ref,triggering_facts}` 中 `tradition_refs` 非空且可解；`appears_if`/`cannot_if` 用事实/条件（可空数组，但须写）；`reachability`；`carriers≥1`；证据 `recent_evidence≥1`；**不写支持度/组织度/家族数** |
| `programs` | `program`（严格） | ≥2 | `program_id, emic_name, gloss, source_current_refs≥1, tradition_refs≥1, concept_refs≥1, goals≥1, means≥1, supporters≥1, bearers≥1, burden_bearers≥1, opponents, relations_to_RGP{R[],G[],P[]}, conditions{appears_if}, evidence_refs≥1, status(emergent/organized/co-opted/suppressed/faded/revived), provenance` |
| `goalClusters`（或 `goals`） | `goal_cluster`（W2 扩展：`claims[]` 形式；`goals` 亦接受） | ≥1 | 推荐 `goalClusters`；`claims[]` 每项 `statement, genealogy{program_refs[] 非空, current_refs[], tradition_refs[]}, supporters, payers, opponents, criteria, tensions, test_state, reinterpretation_options, deviation_cost, evidence`；也兼容 W0 单 claim 顶层形式（`statement/genealogy/supporters/payers/...`）；`program_refs` 必须非空且可解 |
| `policyTemplates` | `policy`（严格＋W2 可选 `execution/status/inForce/rule/parameters/program_refs/program_ref`） | ≥1（W2 至少 2 条真规则：1 条 in-force＋1 个模板） | 模板字段：`id, domain(枚举: property/labour/obligation/tax_corvee/education/religion/military/trade/land/membership/knowledge/foreign/money_credit/infrastructure), name, proposed_by, forum_requirements, vetoes, executors≥1, clauses≥1, payments{who_pays,who_benefits,unaccounted}, delays, distortion_directions, conditions, if_no_action, reversibility, variants, cross_context_examples≥1, effect_hooks(≥1 合法 hook), applies_if, sources`；**无 effects 数值/tier/unlock/support_score** |
| `policies`（或 `clauses`） | `policy_clause`（W2 新宽松类型；有 `execution|clauseId|policyRef|status:'in_force'|inForce:true` 时按条款） | ≥1 | W2 的 **in-force 可执行条款**：`{id, policyRef/templateRef, status:'in_force', inForce:true, enactedYear, executors, proposedBy?, forum?, payments?, delays?, distortion_directions?, program_refs?, evidence_refs?, execution:{...}}`；`policyRef` 引 `policyTemplates`；`execution.executor` 引 `actors` |
| `obligations` | `obligation`（W2 新宽松） | ≥1 | `{id, instance:<relation.id>, type, terms, status:'active', addedYear, execution:{executor, requires, delayYears, durationYears, flows, distortion, consequence, delinquency:{defaultAfterYears, consequence}}}` |
| `outcomes` | `outcome`（H，严格） | ≥1 | `id, who_orders≥1, who_executes≥1, who_bears≥1, harms≥1, magnitude{basis, value/range, unit}, distribution, text_concise, text_explicit（两档同机制）, mechanism_effects[≥0 合法 hooks], sources, contestation, memory, accounting{counted,uncounted}`；**两档只改叙述不改机制/沉重感** |
| `facts`（或 `productionFacts`） | `production_fact`（严格） | ≥2 | `id, region_id, domain, aspect('人'|'器'|'知'|'合'|'地'|'安' 或英文 people/tools/knowledge/organization/land/security), statement, evidence, carrier≥1, trend{direction:improving/worsening/stable, evidence}, sources`；可带 `magnitude{value/range,unit,basis}`；**不写 0–5 分** |
| `registers` | `register_entry`（W2 新） | ≥1 | 数组 `[{region:'OZ-01', register:'grain_stock', value:120, unit:'万石', year:-221, note:'…'}]`（或 region→register 映射）；**数值须有据或明确写估算/复合**；不确定的勿编造，可用有出处的具体量（如“徙天下豪富于咸阳十二万户”）或说明不适用某量 |
| `conditions` | 对象映射（可选） | 可空 | `{fact_key: bool|条件对象|字符串}`，供政策/目标/规则谓词引用；不写通用分数 |
| `events`/`networks`/`channels` | 可选 | 0 | W2 不强制；如写按 schema（channel 新宽松） |
| `ruleConfig` | 原样透传 | 可选 | 引擎规则配置（不写死文明数值；可空） |

**不得出现**：`effects`/`numeric_effects`/`add_numeric_effect`/`support_score`/`organization_score`/`development_level`/`tier`/`unlock`/`family_count`/0–5 量表/固定加成/排名/进度条。政策/义务只给**事实条件＋类型化流程（flows 带单位/延迟/执行者/走样/后果）**，数值由规则/审计/领域量决定。**不写“制度=固定 buff”**。

### 2.0 引擎 W2 可选接线（不强制；engine `W2-engine.md` §3/§4/§10）

- `objects.flows`（可选，F 年度领域量流量）：`[{id, region, register, op:'add'|'sub'|'set', value, unit, requires?, startYear?, endYear?, note?, evidence_refs?}]`；不写则引擎记 `rule_note(flow_rules_absent)` 并 no-op（不臆造自然增长）。政策/义务的 `execution.flows` 是执行期流量，记录在 `tickLog{kind:'execution',records:[].flows}`（不是 `counters.rules.flowApplied`）。
- `objects.currentCandidates`（可选）：条件满足才出现的思潮候选；或 `currents` 带 `appears_if`（未满足为 latent，phi 逐年重试）；`cannot_if` 触发不生成。`currents` 的 `appears_if` 用 `fact.*` 或条件表/谓词；不自动生成未满足者。
- `goalClusters[].criteria[]`（可选增强）：用条件名/谓词对象/`{criterion, test|met}` 才被自动检验；纯自然语言 criteria 不会被硬判（保持 untested；W2 可接受）。
- `relations[].settlement`（可选）：`{region, register, rates:{extraction,incentive,coercion}}`（或 `internal_only_quantities[].role`）参与期结算；不写则期结算 no-op（不臆造）。
- `objects.channels`（可选，新宽松类型）：真实渠道（漕运/驿路/商路/文书/讲学等）；`objects.events`/`networks`（可选）按 event/network_edge schema。
- 上述都**不写固定加成/支持度/0–5**；可选不写不等于内容失败（但 W2 最低清单要齐）。

### 2.1 `execution` 结构（engine execution.js 读取）

```js
execution: {
  executor: 'actor.xxx',                    // 必须存在于 actors（或 actor 数组）
  requires: [],                             // 条件谓词/事实键；不满足→conditions_not_met（不臆造执行）
  delayYears: 1,                            // 首个年度 tick = 制定年+1+delayYears
  durationYears: 3,                         // 或 endYear（不含）
  flows: [{ region: 'OZ-01', register: 'grain_stock', op: 'add', value: 10, unit: '万石' }],
  distortion: { if: 'fact.xxx', direction: '…', flowFactor: 0.5, consequence: { /* H模板 */ } },
  consequence: { /* 未履行/无执行者/条件不满足时的 H 模板 */ },
  consequenceOnExecute: { /* 可选 */ }, consequenceOnExpire: { /* 可选 */ },
  delinquency: { defaultAfterYears: 3, consequence: { /* H模板 */ } } // 仅义务
}
```
- `flows` 的 `register` 应与 `registers` 初始量同名同单位；`op` 用 `add/sub/set`；`value` 或多个 `valueFrom`；**不写固定加成**。
- `h模板` 字段：`who_orders/who_executes/who_bears/harms/text_concise/text_explicit/magnitude/distribution/accounting` 等（两档叙述必填）。
- 无 `execution` 的 policy/obligation 只落入“无结构化条款”记录，不臆造履行/拖欠；W2 至少 1 条 in-force 条款必须带 `execution` 并能被 `enableRules` 跑一年。

## 3. `dossier` 必填（严格 schema，按 `objects.js`）

`id, names{endonym, exonyms[], period}, composite_mark{reason,…}, real_name_status(attested|debated|archaeological|composite_fictional), composite_provenance, prototype_refs[], basis(earth-historical|earth-grounded-composite|fictional-composite|composite-fixture), fictionalization_note, region_refs[≥1], production_facts[≥1]（引 facts 或 statement）, relation_instances[≥1]（引 relations）, tradition_refs[], actor_refs[], institution_refs[], internal_differences[≥2], conflicts[≥1], external_links[], succession_graph[], seat_refs[含 seat.id], currents_by_era[], sources[≥1], evidence[≥1], disputes[], source_confidence, recorded_by[≥1], silences[≥1]（可 `['none']` 但须说明/不得编造）, counterfactual_marks[], must_not_collapse[≥1], key_debates[], sensitivity_notes[], avoid_list[]`。

- `real_name_status` 秦汉＝`attested`；`composite_mark` 可 `{type:'mixed', reason:'真实为主；部分基层/观念为复合概括', attested_part, composite_part}`；`composite_provenance` 写据证/复合来源。
- `internal_differences` ≥2：关中/关东/边地、军功法吏/六国故民/豪强/小农、中央/郡县/乡里、性别/被排除者等；`conflicts` ≥1：秦法与六国故地、徭役/逃亡、豪强兼并、匈奴/百越、儒法/盐铁之争等（按本席）。
- `silences`：谁没被记录（黔首/刑徒/妇女/亡人/边民）、为何、证据状态；无则 `['none']`＋`silences_note` 说明，不得编造。
- `currents_by_era`：每项 `{era, current_ref, note}`，current_ref 引本 pack currents；`succession_graph` 可引 canonical 其他席 id（如 `seat.east-asia-core.tang-song` 等）或历史实体，写条件/类型/证据；不得把续任写成自由跳。
- `sources` 可用字符串（书目/论文/一手材料）或 `{label,type,note,url?}`；**真实可查、不编造 URL/页码**；W2 可标“W6 外部核验待办”。
- `evidence[]` 每项 `{id, statement, evidence_status, source_refs?, uncertain?}`；`disputes` 有争议写阵营/不确定性，无则 `[]`（不要编造争议）。

## 4. 反时代错置、真实/复合与写作红线（W2 特别）

- **以秦汉 exemplar 为例的时点**：entry_year＝**-221（秦统一）**，B2；in-force 用秦制（郡县—官僚、编户齐民、统一度量衡/文字、徭役兵役、军功爵等）；**不要把汉武盐铁官营（前117）写成前221 已在行**；它可作 `policyTemplates` 的可选/后续模板，注明“汉武时、条件未具备时不采用”。`dossier` 跨秦汉（前221—220），但 seat 的初始处境必须对 -221。
- **current 命名**：用当时话语（如“法—术—势/以法为教”“儒生—礼乐—德治”“黄老—无为”“天命—德”“编户—劝农”等）；不得把“自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义/阶级/现代化/工业化/资本主义/现代民主/民族国家”等作秦漢当时自称；`local_name`/`texts_slogans` 会被反错置 lint 扫描；`gloss` 可标今语/后世分析但不得冒充当时。
- **入口思潮闸门（W3 实测，W2 回归必看）**：engine 初始化时对 `objects.currents` 中 `appears_if` 非空的项跑 `canGenerateCurrent`；**中文散文/未解析条件 → suppressed+latent（不报错）**；`status.state` 含 `压制/禁止/查禁/地下/边缘/流散/衰亡/suppressed/faded/dissolved/ended` 也会被判 suppressed。`seat.initial_current_refs` 仅由 data 校验引用可解、engine 不强制 active。**口径**：①`initial_current_refs` 内的 current 的 `appears_if` 必须是可解析且 entry 年为真的条件名（或空数组）；②入口 `status.state` 勿含上述触发词（后续演化写 evidence/note 或条件/phi）；③后续思潮放 `currentCandidates` 或 `currents` 但用 conditions=false 的条件名门控；④写完用 `createGameAsync` 检查 `.currents[].status` 确保 initial refs 全 active。W3 复核实测曾发现 prussia-germany@1871、umayyad-abbasid@750 的 initial refs 被散文 appears_if/入口状态字样压成 latent（已发 writer 修）。qin-han 的 ru-li 是明示“秦初受压”latent，合理。
- **不设固定家族/支持度/组织度/0–5**；current 的强度用载体/机构/渠道/证据/行动/被压制/被收买等具体事实表达；program/goal 用具体目标/支持/承担/反对/判准。
- **现代范畴在 B5 的术语门（W2 实测口径，以 data-dev 当前实现为准）**：seat pack 的术语门控为 **provenance-only**（同区包口径）：B5 的“自由主义/民族主义/社会主义/民主”等只要年份/档位允许即可作 `gloss`/`texts_slogans` 的历史命名，**不强制写入 registry token**；`claims` 在 seat pack 中只查“前…主义”预告，不做 A/B/C 词表命中（但 A 类“野蛮人”等仍会在 `local_name`/`gloss`/标语/叙述字段报错）。早档现代范畴 `E-ANACHRON-001/006`、预告 `E-ANACHRON-008` 不变；W0 默认门控与 40 项审计不变。**B0–B4 一律不得把现代“主义”作当时命名/口号**（B4 只能作带条件/翻译链的后世分析）；B5 也要有历史条件/载体/证据，不靠改名绕过。若 W0/W3 收紧回 registry token 门控，再按术语注册表补 `context.conditions/carriers`（自由主义 7 条件+4 载体、民族主义 5+3、社会主义 5+4、民主 1+3；见术语注册表）。**注意：`objects.outcomes` 在 W2 是必填（≥1 H；蒙古初稿曾缺，已补）**；`program.relations_to_RGP.{R,G,P}` 用对象 id（散文会 W42）；`policy.gloss`/program.gloss 避免 C 类词作泛称（warning 非阻断）。
- **真实历史人物不写成全知行动者**；可用集体行动者/位置（皇帝—朝廷、军功法吏、郡县官僚、小农、豪强、六国故民、匈奴、商人、儒生等）；个人细节留 W3 dossier，不确定处标争议/复合。
- **政治形式/生产关系非阶段标签**：`relation_instance.type` 用具体历史形态（编户小农/小商品、依附佃农、官田徭役、雇佣、奴婢/人身占有等并存），不写“封建/奴隶社会”阶段；`predominance` 只写具体依据与上下文。
- **不欧洲中心/不本质化**：秦汉不是“东方专制/停滞”；写内部差异、冲突、改革/反噬与另类可能（如黄老、豪强、地方自治、外戚/宦官、边地）。
- 引用无悬空：pack 内对象 id 全部可解；`tradition_refs` 引用可解；`formation_schema_ref` 如指向共享库，须在 LIB 存在时有效（W2 库空时可留 warning 或省略/用空字符串？`derived_from.formation_schema_ref: str()` 可空串；推荐不用或写本 pack 内不悬空的说明）；`concept_refs` 若用 `term.*` 尽量用现有 36 条术语，未知仅 warning。
- 数值/来源：`registers`/`magnitude` 有具体依据；不确定写“估算/争议/复合”与 `gaps`/`disputes`；不编造 URL、页码、人名。

## 5. 秦汉 exemplar 的完整清单（W2 验收基准）

文件：`v8/src/content/packs/seats/seat.east-asia-core.qin-han.js`。内容（详见文件；此处为验收对账）：

- seat：`seat.east-asia-core.qin-han`，entry_year -221，entry_period E3，area_era_ref `OZ-01-B2`，dossier_ref `dossier.east-asia-core.qin-han`，in_force `clause.qinhan.junxian`、`clause.qinhan.bianhu`（见下）；initial currents/goal refs/actors 全部可解。
- dossier：`dossier.east-asia-core.qin-han`（秦汉；前221—220；真实为主＋部分基层/观念复合；internal_differences≥2、conflicts≥1、silences 有内容、must_not_collapse、key_debates、sensitivity_notes、avoid_list、evidence≥1、disputes、source_confidence、recorded_by、counterfactual_marks 等逐项）。
- objects：
  - actors（≥2）：`actor.qinhan.court`（皇帝—朝廷/军功法吏）、`actor.qinhan.bureaucrats`（郡县官僚/乡里吏）、`actor.qinhan.smallholders`（编户小农）、`actor.qinhan.old-elites`（六国故民/豪强）、`actor.qinhan.xiongnu`（匈奴/边地）、`actor.qinhan.merchants`（商贾）等（≥5 更稳）。
  - relations（≥2）：`relation.qinhan.junxian-smallholder`（编户小农—贡赋—徭役）、`relation.qinhan.tenancy`（佃农/依附）、`relation.qinhan.household-register`（户籍—乡里控制）等。
  - institutions（≥1）：`institution.qinhan.county`（郡县—官僚）、`institution.qinhan.household`（户籍—编户）、`institution.qinhan.army`（军功/常备/戍卒）等。
  - venues（≥1）：`venue.qinhan.court`（朝廷/朝议）、`venue.qinhan.county-office`（郡县官府）等。
  - traditions（≥2）：`trad.qinhan.fa`（法/术/势—以法为教）、`trad.qinhan.ru`（儒—礼乐/德治/天命）、`trad.qinhan.tianming`（天命—德）、`trad.qinhan.huanglao`（黄老—无为）等。
  - currents（≥2）：`current.qinhan.fa-li`（法吏—以法为教/法术势）、`current.qinhan.ru-li`（儒生—礼乐德治）、`current.qinhan.gongfu`（军功—耕战）等（用当时话语；不写现代“主义”）。
  - programs（≥2）：`program.qinhan.junxian`（郡县—官僚—编户）、`program.qinhan.juntian`（农战/重农）、`program.qinhan.ruxue`（儒术—礼治）等，refs 全可解。
  - goalClusters（≥1）：`goal.qinhan.order`（“一统—安民—富国强兵”目标簇，claims 带 program_refs）。
  - policyTemplates（≥1）：`policy.qinhan.junxian`（郡县—官僚制）、`policy.qinhan.bianhu`（编户齐民/户籍）、`policy.qinhan.yantie`（盐铁官营：汉武条件，模板，不在前221 在行）等。
  - policies（≥1 in-force 可执行 clause）：`clause.qinhan.junxian`（executor `actor.qinhan.bureaucrats`；requires/延迟/flows：`registered_households` 或 `county_control`；distortion/consequence）；`clause.qinhan.bianhu`（户籍—赋役；flows 例如 `registered_households` 增/减，带单位；consequence 逃户/逋赋）。
  - obligations（≥1）：`obligation.qinhan.grain-levy`（田租/刍稿/口赋或徭役的履行；execution 带 flows/delinquency）。
  - outcomes（≥1）：`outcome.qinhan.fugitive`（逋逃/赀罚/戍役的承担者与两档叙述）等。
  - facts（≥2）：`fact.qinhan.agri`（关中/关东农业与亩产/水利，带依据或标估算）、`fact.qinhan.registration`（编户/户籍/乡里）、`fact.qinhan.labor`（徭役/戍卒/劳力）、`fact.qinhan.border`（匈奴/边防）等。
  - registers（≥1）：如 `{region:'OZ-01', register:'resettled_rich_households', value:120000, unit:'户', year:-221, note:'《史记·秦始皇本纪》徙天下豪富于咸阳十二万户'}`；以及可执行 flows 用到的 register（如 `registered_households`，初始值有据或标估算/复合——**不编造精确数字**；W2 exemplar 可只让 in-force 条款 flow 到有据的 register，或把初始值标为“试点估算/待 W3 校准”）。
  - `conditions`/`ruleConfig` 可选，按需。
- 校验目标：`validateSeatPackage(seat,dossier)` ok；各对象 `validateContent` ok（或 data-dev `validateSeatPack` ok）；`loadSeatContent('seat.east-asia-core.qin-han',-221)` status ok；`initializeFromContent` 后用 `enableRules` 推进一年/一期无错误、tickLog 有真实记录。
- 运行命令（data-dev 落盘后）：`node tools/lint-content.mjs --require-areas --quiet`（W1 不回归）；`npm run v8:test`（W2 目标 130+）；具体 seat 包校验命令以 data-dev 的 `W2-data.md` 为准。

## 6. 6 个必须试点与复核重点（writers 自查/我复核）

| 席位 | entry_year / 档 | 复核重点 |
| --- | --- | --- |
| `seat.inner-asia.mongol-empire` 蒙古帝国 | 1206 / B3（E6） | 草原—定居关系；忽里台/札撒/站赤；被征服者/交换；不写“游牧=掠夺/野蛮”；不把蒙古帝国写成现代民族国家；波斯/汉地/中亚差异 |
| `seat.northeast-asia.joseon` 朝鲜王朝 | 1392 / B3（E6） | 两班—科举—性理学—奴婢/乡约；与明/女真/日本关系；不写“中国复制品/儒家静态”；朝鲜内部差异（党争/士祸/实学）；不提前近代民族主义 |
| `seat.west-asia-north-africa.umayyad-abbasid` 倭马亚—阿拔斯 | 661 或 750 / B3 | 多入局年选一个并说明；阿拉伯/波斯/埃及/黎凡特差异；乌里玛/苏菲/卡迪/迪万/马穆鲁克；非“伊斯兰铁板”；不把现代伊斯兰主义倒投；非“东方专制” |
| `seat.europe-mediterranean.prussia-germany` 普鲁士—德意志 | 1713/B4 或 1871/B5（推荐 1871，须一致） | 不是“封建→工业”必然；官僚—军事—财政—容克—教会/教育；1848/1871 宪法、工会/社民党/文化斗争；不写“必然民主/现代化”；不忽略被排除者/妇女/波兰/丹麦/阿尔萨斯—洛林等 |
| `seat.andes-south-america.inca` 印加 | 1438 / B3 | 非“帝国=东方专制/共产主义”；亲属—艾柳—互惠—米塔—再分配；印加内部差异/被征服者/贵族；西班牙到来前；不提前殖民/现代民族 |
| `seat.australia-melanesia.aboriginal-australia` 澳大利亚原住民 | -10000 / B0 起（多档；pack 取一个 entry_year，说明） | 非国家/口传/亲属社会，不套国家模型；多语言群体/梦创/歌线/火耕争议/土地不是“无主”；不写“部落/原始/野蛮/无历史”；不把殖民叙事写成唯一主线；无货币/官僚量不强行设 register（可说明不适用并少量实物/劳役/亲属义务） |

**通用复核项**：① seat/dossier 必填（尤其 evidence/disputes/composite_mark/source_confidence、silences/recorded_by/must_not_collapse/internal_differences≥2/conflicts≥1）逐项；② objects 最少清单与引用无悬空；③ 政策 in-force 条款有可执行 `execution`（executor/requires/delay/duration/flows带单位/distortion/consequence）且 `executor` 存在于 actors，flows 的 register 与 registers 对应；④ obligations/outcomes 的承担者/两档叙述/证据；⑤ 事实/数字不编造、标来源/估算/争议/复合；⑥ 反时代错置/反刻板/非欧洲中心；⑦ 不写固定加成/support/0–5/tier/unlock；⑧ 规则能初始化并跑一年（至少 exemplar；其他试点至少加载/初始化成功，engine 能读其内容字段）。

## 7. W2 分工与交付格式

- **v8-writer-eastasia**：`seat.inner-asia.mongol-empire`、`seat.northeast-asia.joseon`（可选 `seat.northeast-asia.meiji`）；**v8-writer-west-south**：`seat.west-asia-north-africa.umayyad-abbasid`、`seat.europe-mediterranean.prussia-germany`（可选 `seat.south-asia.mughal`）；**v8-writer-afr-am-oceania**：`seat.andes-south-america.inca`、`seat.australia-melanesia.aboriginal-australia`（可选 `seat.sub-saharan-africa.asante`）。
- 每个 pack：`SEAT_PACK`＋default；只写自己的文件；用 data-dev `validateSeatPack` 或 `node tools/lint-content.mjs` / `npm run v8:test` 自查；回执 ≤8 行：文件、seat/dossier id、entry_year、对象计数、校验结果（errors/warnings）、未决问题/来源待核。
- 本契约不新增 data-dev 未接受的字段；如确需新增先发 content-architect + data-dev。**W2 是完整游戏的 W2 批次，不是交付/原型；不得把试点说成最终只做这些席。**

## 8. 变更记录

- `w2-seat-pack-v1`（2026-12-31）：与 data-dev W2 runtime 契约对齐（objects 键/类型、policy_clause/obligation/register_entry 新宽松类型、goalClusters claims[] 扩展、channel 新宽松、references 清单）；与 engine execution.js 的 `execution` 结构对齐；秦汉 exemplar 作为验收基准。后续字段变更由 content-architect + data-dev 同步，writers 不自创。

## 9. W2 试点复核记录（content-architect，2026-12-31）

复核方式：逐包读 seat/dossier/objects 摘要＋`validateSeatPack`＋`defaultContentRuntime.loadSeatContent`＋`createGameAsync({content:'auto'})→advanceYear` 冒烟；全量 `node tools/lint-content.mjs --require-seats --quiet`。**最终：seat packs 有效 8/10（必选 7/7、可选 1/3），0 无效，逐包 0 error 0 warning；8 包均 load=ok、rules=true、advanceYear 成功；W1 区包 13/13、不回归；`tests/w2-rules.test.mjs` 9/9 pass。**

| 席 | 结果与已改项 |
| --- | --- |
| `seat.east-asia-core.qin-han`（秦汉，exemplar） | 通过；validateSeatPack 0/0、load ok、advanceYear/5年/存读档通过（见 §5）。前221 秦制在行；盐铁官营（汉武前117）仅作未来模板；`relations_to_RGP` 用 id、`concept_refs` 用现有 term、`gloss` 去“帝国”泛称；无 outcomes 缺失。 |
| `seat.inner-asia.mongol-empire`（1206） | 通过；初稿缺 `objects.outcomes`（W2 必填）→ 已补 3 条 H（conquest-sack/relay-burden/military-household）；goalClusters 改 W0 单 claim；`in_force_policies`→`clause.*`；0/0；load/advance（1207，goals1/clauses2/currents3/outcomes3）通过；philosophy：护持僧道 current 的 `appears_if` 条件 false，不自动生成。 |
| `seat.northeast-asia.joseon`（1392） | 通过；0/0；实学 year1700、卫正斥邪 year1860 条件化，`initial_current_refs` 只含 1392 三项——时点正确；科举/性理学/科田法/事大/奴婢—良贱/乡约/党争；非“中国复制品/儒家静态”。 |
| `seat.west-asia-north-africa.umayyad-abbasid`（750） | 通过；0/0；多中心（阿拔斯宫廷/呼罗珊军伍/书记/乌里玛—卡迪/村社佃农/迪米/商人）；税册/伊克塔/吉兹亚/人身占有等并行；非“伊斯兰铁板/东方专制”；goalClusters 2（W0 形式）；load/advance（751）通过。 |
| `seat.europe-mediterranean.prussia-germany`（1871） | 通过；初稿 15 error（executor 指向不存在 actor `actor.prussia.imperial_bureaucracy`→改 `actor.prussia.imperial_government`；B5 现代思潮的术语门 token/A 类“野蛮人”在 claims——data-dev 放宽 seat 术语门为 provenance-only 后，writer 修掉 A 类词与 executor；现 0/0）；load/advance（1872，goals2/clauses1/outcomes2）通过；1871 帝国—联邦—邦国/容克/工业/工人/天主教/教养市民；非“封建→工业/必然民主”；注意不要把 1883—89 社会保险等提前为 1871 已行（registers 初始 0 已注明）。 |
| `seat.andes-south-america.inca`（1438） | 通过；0/0；艾柳—米塔—太阳田—mitima—库拉卡/王族/祭司；非“帝国=东方专制/共产主义”；印加内部差异/被征服者/亲属—再分配/口传—编年史证据；registers 用 W2 示意单位并注明非史实读数；load/advance（1439）通过。 |
| `seat.australia-melanesia.aboriginal-australia`（-10000/E0） | 通过；0/0；非国家/多语言群体/梦创—歌线—土地照护/火耕争议/妇女角色/仪式义务；不套国家/货币/官僚模型；registers 用生境示意单位并注明；load/advance（-9999）通过；未写“部落/原始/野蛮”本质化。 |
| `seat.sub-saharan-africa.asante`（可选，1700） | 通过；初稿 A 类“野蛮人”在 outcomes[1].text_explicit、C 类“部落”在 outcomes[0]、“资本主义/帝国主义”在 programs[1].gloss→writer 已改为“殖民叙事/暴力与强制交织”“属邦/村社/地方群体”“民族/殖民扩张纲领”等；现 0/0；load/advance（1701）通过。 |
| `seat.northeast-asia.meiji`、`seat.south-asia.mughal` | 可选，未写（时间盒）；不阻断必选 7/7；W3+ 可补。 |

**遗留/后续**：①来源为 writers 自报书目，W6 外部核验；②可选 2 席未写；③共享库 formation 已 17 条/traditions 36 条（data-dev 报），seat 自带 traditions 不依赖 lib；④本复核只验字段/引用/规则可跑/时点与反错置/主要史实框架，未逐条史学审校（W6）；⑤W2 不是完整游戏/交付/原型，W3+ 继续全量 120 席。
