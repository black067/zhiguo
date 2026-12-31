# W5 数据层：20 新席至 56/120、events/nodes 透传（事件/重要节点 v1 数据面）、批量 helper 沿用

> 范围：W5 批次（完整游戏工程的内容与系统批次，不是交付/切片/原型）。本文件记录 data-dev 的 W5 写作用域：`v8/src/content/packs/{manifest,seat-loader,seat-pack,runtime,index}.js`、`v8/tools/{lint-content,coverage}.mjs` 的 W5 口径、`v8/tests/content-w5-seats.test.mjs`、`v8/tests/content-{seat-pack,w3,w4}*.test.mjs` 适配、本文件。**未改** canonical 冻结名单（只读 120 席）、core、ui、旧 v5、根 package.json、共享库（W5 由 v7-hist-modes 扩至 **60 traditions / 27 formation_schema**，见 `W5-lib.md`；data 的 lib loader/测试为动态计数，不硬编码 36/17）。
> W4 文档见 `W4-data.md`（W4 时点口径：36 席 / 35 必做 / `entryPolicy` W4 16 席）；W5 起 `--require-seats` / `coverage --strict-seats` 的 required 口径是 **55 席**（W2 必选 7 + W3 新 12 + W4 新 16 + W5 新 20），可选 `[asante]`，合计 **56/120**（55 主名单 + 1 同批 `元`，以 canonical `SEAT`/roster 为准）。

## 1. W5 清单（`packs/manifest.js`）

| 常量 | 值 |
| --- | --- |
| `W5_SEAT_IDS`（新 20；19 主名单 + 同批元） | `seat.east-asia-core.liangzhu-longshan`、`seat.inner-asia.xiongnu-turks`、`seat.inner-asia.northern-wei`、`seat.inner-asia.tibet`、`seat.east-asia-core.yuan`、`seat.south-asia.harappa`、`seat.south-asia.vedic-states-maurya`、`seat.south-asia.chola`、`seat.south-asia.british-india`、`seat.southeast-asia.angkor`、`seat.sub-saharan-africa.kush-aksum`、`seat.sub-saharan-africa.ethiopia`、`seat.sub-saharan-africa.great-zimbabwe`、`seat.sub-saharan-africa.cape-colony`、`seat.polynesia-micronesia.hawaii`、`seat.west-asia-north-africa.iranian-empire`、`seat.west-asia-north-africa.mamluk`、`seat.europe-mediterranean.iberia`、`seat.southeast-asia.maritime-srivijaya-majapahit`、`seat.southeast-asia.dutch-east-indies` |
| `W5_REQUIRED_SEAT_IDS`（必做 55） | `W2_REQUIRED_SEAT_IDS`（7）＋`W3_SEAT_IDS`（12）＋`W4_SEAT_IDS`（16）＋`W5_SEAT_IDS`（20） |
| `W5_OPTIONAL_SEAT_IDS`（可选 1） | `['seat.sub-saharan-africa.asante']`（W2 可选已落盘） |
| `SEAT_PACK_FILES`（56 席） | W2 10 + W3 12 + W4 16 + W5 20 去重（每席 → `<seatId>.js`，`packs/seats/`） |
| 历史常量 | `W2_PILOT_SEAT_IDS`（10）、`W2_REQUIRED_SEAT_IDS`（7）、`W2_OPTIONAL_SEAT_IDS`（3）、`W3_SEAT_IDS`（12）、`W3_REQUIRED_SEAT_IDS`（19）、`W3_OPTIONAL_SEAT_IDS`（[asante]）、`W4_SEAT_IDS`（16）、`W4_REQUIRED_SEAT_IDS`（35）、`W4_OPTIONAL_SEAT_IDS`（[asante]）保留不变 |

- 多入局年席一包一个 canonical `entryYear`（`seat.entry_year`）：xiongnu-turks -209|552、vedic-states-maurya -600|-322、british-india 1757|1858、kush-aksum -800|1、cape-colony 1652|1806、hawaii 1600|1795、iranian-empire -550|224、maritime-srivijaya-majapahit 700|1293、dutch-east-indies 1602|1800；其余单年（liangzhu-longshan -3000、northern-wei 386、tibet 600、yuan 1271、harappa -2600、chola 850、angkor 802、ethiopia 1270、great-zimbabwe 1050、mamluk 1250、iberia 1492）。省略 `entryYear` 用 pack 的 `seat.entry_year`；与 pack 不一致 → `E-PACK-036`；canonical 不适用 → `E-PACK-033`。
- `scanSeatPackages` 缺省 `requiredIds = W5_REQUIRED_SEAT_IDS`、`optionalIds = W5_OPTIONAL_SEAT_IDS`；传 `requiredIds: W2/W3/W4_REQUIRED_SEAT_IDS` 可做 W2/W3/W4 收尾门（W2 7、W3 19、W4 35）；新增 `w5Required:20`、`w5Present`；`entryPolicySeats` / `entryPolicyMissing` 自 W5 起口径 = **W5_SEAT_IDS**（W5 20 席），另给 `entryPolicyW4Seats` / `entryPolicyW4Missing`（W4 16 席历史口径）。
- 落盘自动发现不变（`discoverSeatFiles`）：W5 20 席文件写入 `packs/seats/` 即被 scan/load 发现；W6+ 未写席不在文件表 → missing（不造假）。

## 2. 入口可提执行模板检查（`seat-pack.js` `entryPolicy`；W4 新增、W5 沿用，W5 20 席目标 20/20）

`validateSeatPack(pack, {..., requireEntryPolicy})` 产出 `entryPolicy`（所有席都有报告；`requireEntryPolicy` 对 **W4 16 + W5 20** 席由 `scanSeatPackages`/`runtime.loadSeatContent` 传 true；W2/W3 不强求、不产生 W46）：

```
entryPolicy = {
  heuristic: 'data-side static only …；engine listAvailablePolicyProposals 为硬判',
  templateCount, eligible: [严格 eligible 的模板 id], candidates: [乐观候选 id],
  withExecution: [hasExecution 的模板 id], alreadyInForceTemplates: [在行 clause 的 policyRef/templateRef 指向的模板 id],
  details: [{ id, hasExecution, hasExecutor, flowsOk, hasConsequence, requiredFacts, staticallyBlocked,
              unverifiedConditions, unresolvedFacts(=unverifiedConditions), yearBlocked, alreadyInForce,
              executionOk, eligible, engineMustVerify }]
}
```

- `hasExecution`：template 自己的 `execution`（或 `parameters.execution`，不是只在 clause 上）有 `executor`（每个 id ∈ pack `actors`）、`flows` ≥1 且每条 `unit` 为非空字符串。
- `staticallyBlocked`：`conditions` / `applies_if.facts` 中在 pack `objects.conditions` 里存在且为 false 的键 → 阻断。
- `unverifiedConditions`：`conditions` / `applies_if.facts` 中未在 `objects.conditions` 登记的键（engine 严格解析条件时通常判未满足；data 不当作入口可行的硬证据）。
- `yearBlocked`：`applies_if.years` 存在且不含 pack 的 `entry_year`。
- `alreadyInForce`：pack `policies`（在行 clause）的 `policyRef|policy_ref|templateRef|template_ref|policyTemplateRef` 指向该模板 → 不算“入口可提”（engine 侧已在行）。
- **`eligible`（严格静态）** = `hasExecution && !staticallyBlocked && !unverifiedConditions && !yearBlocked && !alreadyInForce`；`candidates` = `executionOk`（`hasExecution && !staticallyBlocked && !yearBlocked`，可能含未登记条件/已在行；供 engine 硬验）。
- **`E-PACK-W46`（warning）**：`requireEntryPolicy && eligible.length === 0` → “缺入口可提且带 execution 的 policyTemplate…”（附乐观候选与需补项）；**不阻断 `ok`**。W2/W3 席不产生 W46。
- 报告出口：`loadSeatContent(...).entryPolicy` / `.validation.entryPolicy`；`scanSeatPackages()` 的 `reports[id].entryPolicy`、`entryPolicySeats`（W5 口径）、`entryPolicyMissing`、`entryPolicyW4Seats`、`entryPolicyW4Missing`；`lint-content --json` 的 `sections.seatPacks.w5Required/w5Present/entryPolicySeats/entryPolicyMissing/entryPolicyW4Seats` + 文本行“W5 入口可提且带 execution 的 policyTemplate（data 侧静态启发式）：n/20 席”“W4 …（历史口径）：m/16 席”；`coverage` 同字段 + 逐席列出 eligible 模板 id。
- **边界**：data 侧静态启发式（executor/flows/unit + pack conditions true/false + applies_if.years + in-force templateRef），**不是 engine 可行性硬判**；engine `evaluatePolicyFeasibility`/`listAvailablePolicyProposals` 才是硬判。**W5 目标：20 席每席至少 1 个严格 eligible 入口模板（20/20）**，测试逐席硬断言并在 W5 收尾门断言 `entryPolicySeats.length === 20`；content-architect/engine 用 `createGameAsync→listAvailablePolicyProposals→takePolicyProposal→advanceYear→tickLog execution` 真跑复核（至少 3 席真实闭环）。

## 3. events / nodes 透传（W5 新增；与 engine-dev 对齐口径）

`objects.events`（别名 `eventDefs` / `event_defs`）与 `objects.nodes`（别名 `eventNodes` / `event_nodes` / `importantNodes` / `important_nodes` / `nodeDefs` / `node_defs`）是 **engine W5 事件定义 / 重要节点定义口径**，不是 W0 严格 event schema（W0 `validateContent(type:'event')` 审计不变）。

- **归一化/校验（宽松）**：每条须为对象；`id` 必填且唯一字符串（缺失/重复报 `E-STRUCT-004`）；禁用键深扫（`support_score`/`organization_level`/`tier`/`unlock`/`family_count`/`quota`/`rank`/`scale_0_5`/`tax_bonus`/`numeric_effects`… 报 `E-QUANT/E-STAGE/E-ORDINAL/E-QUOTA`）。
- **`effects`（按 engine 实际形态，lead 确认后放宽）**：events/nodes 内 `effects` 允许 ① 引擎约定**对象数组/单对象** `[{hook, params}]`：`hook` 须在 engine `HOOK_IDS` 静态白名单（`change_register`/`add_fact`/`remove_fact`/`add_obligation`/`modify_relation_field`/`add_actor`/`remove_actor`/`create_institution`/`add_channel`/`spawn_current`/`propagate_tradition`/`open_route`/`close_route`/`migrate_population`/`add_program`/`update_program`/`dissolve_program`/`link_program_goal`/`add_goal_claim`/`interpret_goal`/`deviate_goal`/`add_policy_clause`/`revoke_policy_clause`/`add_coalition`/`exit_coalition`/`modify_acknowledgement`/`create_node`/`trigger_event`/`emit_consequence`/`set_era_context`/`set_flag`，与 `core/constants.js` 对齐、data 侧静态副本不 import core），`params` 须为普通对象；② 同一白名单的字符串数组。**嵌套 `params` 仍走禁用键深扫**（`stability_bonus`/`tax_bonus`/`support_score` 等固定加成键照报 `E-QUANT-001/002`）；未知 hook、`params` 非对象 → `E-STRUCT-004`；数值或非钩子对象 `effects`（如 `[3]`、`{tax_bonus:5}`、`[{adjust_register:2}]`）→ `E-QUANT-001`。`H`/`hazard` 用 `emit_consequence` 的 H 模板字段（`who_orders`/`who_executes`/`who_bears`/`harms`/`text_concise`/`text_explicit`）自然放行。若写 `consequence_refs`，仍按 outcome id 做引用闭合（悬空 → `E-PACK-043`）。
- **bundle 输出**：`bundle.events` = 全部 events（恒为数组，沿用旧键）；`events` 非空时另给 `bundle.eventDefs`（同内容别名）；`bundle.nodes` = 全部 nodes（**仅非空时**输出）；`nodes` 非空时另给 `bundle.nodeDefs`。**无 events/nodes 的包**：`bundle.events` 仍为空数组，`bundle` 没有 `nodes`/`eventDefs`/`nodeDefs` 键 → 老包行为与字节不变（测试保证）。
- **engine 读取（engine-dev 确认）**：`bundle.eventDefs` → `bundle.events`（按形状：含 `trigger/appears_if/conditions/options/defaultOutcome/defaultEvolution/default/windowYears/cooldownYears/once/repeatable/precursor/portent/severity/importance/steps/deadlineYears` 之一 → `state.eventDefs`；否则旧式实例进 `state.events`）；`bundle.nodeDefs` → `bundle.nodes` 同理 → `state.nodeDefs`/`state.nodeInstances`。窗口实例 `state.eventWindows`、节点实例由引擎自建。
- **engine 约定形状（顶层或 `trigger:{...}` 内均可）**：
  - event：`{id, name|title, summary|description, trigger?:{appears_if|conditions, cannot_if?, probability?, once?, repeatable?, cooldownYears?, windowYears?, precursor?|portent?, severity?|importance?, ignorable?}, options:[{id, label, text?, conditions?|requires?, executor?, effects?:HOOK_IDS[], H?|outcome?}], defaultOutcome|defaultEvolution|default:{effects?, H?}, effects?, H?, evidence_refs?}`
  - node：`{id, name|title, summary, trigger?:{…同上 + deadlineYears?, precursorYears?, windowYears?（默认1）}, steps:[{id?, prompt|title|text?, options:[{id, label, text?, conditions?|requires?, executor?, effects?, H?}], default?:optionId}], defaultOutcome?, aftermath?}`
  - `effects` 用 HOOK_IDS 白名单；`H` 用 `emit_consequence` 的 H 模板；引擎对格式错误优雅处理（记 `rule_note`/`event_effect_invalid`，不崩、不造假）。
- **data 侧只透传、不解释语义**；W5 真实事件/节点数据为可选（content-architect 协调 1–3 个 W5 席各带 1 条，用作 engine 真实数据用例；不阻塞——engine 有 fixture 测试与“真实 pack 无 eventDefs 的席仍正常 tick”用例）。
- **W5 真实数据落盘（实测）**：`seat.southeast-asia.angkor` → `event.angkor.devaraja_levy_802`（`objects.events` 1 条；options 含 `{hook:'change_register', params:{region:'OZ-05', register:'rice_tons', op:'add', value:500, unit:…}}` 与 `set_flag`）；`seat.east-asia-core.yuan` → `event.yuan.xiangfan-grain-1271`（`{hook:'change_register', params:{region:'OZ-01', register:'tax_grain', op:'add', value:100, unit:'石（税粮/科差，试点估算）'}}` + `set_flag`）。两席 `validateSeatPack`/`loadSeatContent` **0E0W**，`loadSeatContent(...).counts.events=1`、`bundle.events`/`bundle.eventDefs` 含该条；engine `w5-events.test.mjs` 真实 pack 用例自动发现（eventDefs=1、advanceYear 触发 pending 窗口、resolve 选项 → resolved/outcomes/effects、存读档一致），engine 侧 w5-events 9/9 pass。`objects.nodes` 真实数据目前无 W5 席提供（`nodeDefs=0`）；node 路径由本文件测试夹具（`node.w5.fixture.crisis` → `state.nodeDefs` 非空）+ engine fixture 覆盖，W6+ 可写真实节点。

## 4. 批量只读 helper（沿用 W4；UI AI 世界 / 工具 / engine 世界）

```js
import { loadSeatContents } from '../src/content/packs/index.js';        // 等价 defaultContentRuntime.loadSeatContents
const { ok, requested, okIds, failed, results } = await loadSeatContents(seatIds, { entryYear?, entryYearBySeat? });
// results[seatId] = loadSeatContent(seatId, entryYear) 的结果（含 bundle/errors/status/entryPolicy）；failed:[{seatId,status,reason}]
```
- 56 席中任何子集可用；`results[id].bundle` 可直接给 engine `initializeFromContent` / `initializeWorld({ai:[{seatId, content}]})`；未落盘/未知/无效席按 `loadSeatContent` 语义返回 `status:'missing'|'invalid'`（`failed` 带 reason 如 `E-PACK-031`/`E-PACK-030`），不抛、不造假。
- W5 带 events/nodes 的席（当前：吴哥、元带 1 条 event）：`bundle.events`/`bundle.eventDefs` 透出（`bundle.nodes`/`bundle.nodeDefs` 仅非空时）；engine `initializeFromContent` 读入 `state.eventDefs`（事件定义），`initializeWorld({ai:[{seatId, content: res.bundle}]})` 同样适用。

## 5. 命令/输出（W5 口径）

```powershell
npm run v8:lint                       # seat packs 段：W2/W3/W4/W5 批次，有效 X/56，必做 n/55（W2 7 + W3 12 + W4 16 + W5 20），可选 c/1；W5 入口可提 execution 模板 m/20；W4 历史口径 k/16
node v8/tools/lint-content.mjs --require-seats --require-areas --quiet   # W5 收尾：55 必做齐全有效才 exit 0（缺失 → E-PACK-MISSING；W46 仍只是 warning）
node v8/tools/lint-content.mjs --no-seats --quiet       # 跳过 seat packs 与共享库段（W0/W1 段）
npm run v8:coverage                   # 硬结构 + 配额 + 区包段 + seat packs（56 席、55 必做、w5Present、entryPolicySeats/Missing=W5 20 口径、entryPolicyW4Seats）+ 共享库
node v8/tools/coverage.mjs --strict-areas --strict-seats   # W5 收尾：区包 13/13 且 55 必做有效才 exit 0
```
- `lint` 的 `sections.seatPacks` 新增 `w5Required:20`、`w5Present`、`entryPolicyW4Seats`、`entryPolicyW4Missing`（`entryPolicySeats/Missing` 口径转为 W5 20 席）；`reports[id].entryPolicy`；退出码：present 但校验失败/载入失败 → error；缺失默认 warning，`--require-seats` 下 55 必做缺失/未通过 → error；W46 不影响退出码。`coverage` 的 `seatPacks` 同字段；默认退出码仍只看 canonical 硬结构（席包问题列 gaps；`--strict` 有缺口 exit 1）。
- `--no-seats` 行为不变（跳过 seat packs 与共享库段）。

## 6. 最终实测状态（W5 20 席全部落盘后）

- seat packs：**有效 56/56、无效 0、缺失 0、载入失败 0**；必做 **55/55**（W2 必选 7/7 + W3 新 12/12 + W4 新 16/16 + W5 新 20/20）；可选 1/1（asante）；全部 56 包 **0 error / 0 warning**（E-PACK-W46 = 0）。**56/120 席不是完整内容**；其余 64 席（9 主名单 + 55 同批）W6+。
- W5 20 席全部通过 `loadSeatContent`（status=ok、0E0W、对象最低要求、advance）且**各有 ≥1 个严格 `entryPolicy.eligible` 入口 execution 模板（20/20）**：
  - liangzhu-longshan（-3000）`policy.liangzhu.hydraulic`、`policy.liangzhu.jade`；xiongnu-turks（-209）`policy.xiongnu.raid`；northern-wei（386）`policy.wei.army`、`policy.wei.han-rule`；tibet（600）`policy.tibet.bon`；yuan（1271）`policy.yuan.administration`。
  - harappa（-2600）`policy.harappa.granary_craft_mobilization`；vedic-states-maurya（-600）`policy.vedic.janapada_taxation`；chola（850）`policy.chola.kaveri_irrigation_tank`；british-india（1757）`policy.britishindia.bengal_land_revenue_farming`；angkor（802）`policy.angkor.water_temple_works`。
  - kush-aksum（-800）`policy.kush.temple_endow`；ethiopia（1270）`policy.eth.church_endow`；great-zimbabwe（1050）`policy.zim.stone_enclosure`；cape-colony（1652）`policy.cape.supply_station`；hawaii（1600）`policy.hi.fishpond`。
  - iranian-empire（-550）`policy.iran.pasargadae_court`；mamluk（1250）`policy.mamluk.iqta_review`；iberia（1492）`policy.iberia.inquisition`；maritime-srivijaya-majapahit（700）`policy.sriv.harbour_compact`；dutch-east-indies（1602）`policy.voc.asian_trade`。
  - 多入局年席本批一包取一个 canonical 年（见 §1）；其余 canonical 入局年属 W6+ 变体。
- **真实 events 数据**：`seat.southeast-asia.angkor` → `event.angkor.devaraja_levy_802`；`seat.east-asia-core.yuan` → `event.yuan.xiangfan-grain-1271`（各 1 条 `objects.events`，对象 effects `change_register`+`set_flag`，两席 0E0W；`loadSeatContent(...).counts.events=1`、`bundle.events`/`bundle.eventDefs` 各含 1 条）。`objects.nodes` 真实数据暂无 W5 席提供（`bundle.nodes` 无；node 路径由夹具测试 + engine fixture 覆盖，W6+ 可写真实节点）。engine `w5-events.test.mjs` 真实 pack 用例自动发现并实跑通过（eventDefs=1、advanceYear 触发 pending 窗口、resolve → resolved/outcomes/effects、存读档一致；engine 侧 w5-events 9/9 pass）。
- 落盘过程中的修正记录（供 content-architect/lead 复核参考；下列错误均已在落盘期由 writers 修复，最终 0E0W）：
  - xiongnu-turks `goalClusters[0].statement` A 类词「野蛮人」（E-ANACHRON-010）；iranian-empire `entry_card.who_rules`（E-STRUCT-008）；northern-wei `outcomes[0].text_explicit`「野蛮人」（E-ANACHRON-010）；vedic-states-maurya `traditions[2].institutions`（E-STRUCT-008）；cape-colony `goalClusters[0].statement`「野蛮人」（E-ANACHRON-010，首版 437KB 较长）；yuan `institutions[0].lifecycle.capture[0].who_bears` 须为 string 非数组（E-STRUCT-005，初版 12 条）；hawaii `programs[0].concept_refs`（E-STRUCT-008）；angkor 首版加真实 event 时 `effects` 对象数组被旧禁键规则误拦（E-QUANT-001）→ 已按 engine 实际形态放宽 events/nodes 的 `effects`（`[{hook,params}]` + HOOK_IDS 白名单 + 嵌套 params 仍禁固定加成键），吴哥/元恢复真实 event；maritime-srivijaya-majapahit 首版 `arena.forums`（E-STRUCT-008）；dutch-east-indies 首版 `currents[5].texts_slogans[0]` 早期 band 现代范畴「社会主义」（E-ANACHRON-001）。
  - 共享库 W5 扩充：v7-hist-modes 新增 24 traditions / 10 formation（36→**60**、17→**27**，见 `W5-lib.md`）；新 lib tradition id 与 W5 pack 本地 tradition id 交集 0（无 E-PACK-W44）；data 测试/lint/coverage 动态计数，无硬编码 36/17。
- 门禁（写完本文件时实测）：全量 `node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **194 tests / 194 pass / 0 fail / 0 skipped**（含 W5 收尾门激活：56 席有效、55 必做、w5Present=20、entryPolicySeats=20、W4 入口 16/16；events/nodes 透传 + 对象 effects + engine `state.eventDefs/nodeDefs` 集成断言）；`npm run v8:test` 同为 **194/194 / 0 fail / 0 skipped**；`lint-content --quiet` exit 0（seat packs 有效 56/56、必做 55/55〔W2 7/7 + W3 12/12 + W4 16/16 + W5 20/20〕、可选 1/1、W5 入口可提 20/20 席、W4 历史口径 16/16 席；共享库 tradition 60、formation_schema 27；区包 13/13、78 格●60/○18、对账 78/78）；`lint-content --require-seats --require-areas --quiet` exit 0；`coverage --strict-areas --strict-seats` exit 0（硬结构 PASS、区包 13/13 对账 78/78、seat packs 56/56、必做 55/55、W5 入口 20/20、W4 入口 16/16、共享库 60/27）。
- 不回归：W2 8 席、W3 12 席、W4 16 席（36 席）全部仍有效 0E0W；W4 入口 16/16；W1 区包 13/13、78 格（●60/○18）；W0 正例/反例按期望；canonical 未动；engine 侧 core*+rules+w2–w5 68/68。
- 入口可行性硬验：writers 各自实跑 engine `createGameAsync→listAvailablePolicyProposals(hasExecution=true)→takePolicyProposal→advanceYear→tickLog execution targetId=clauseId`（20 席入口模板均可采纳并自身执行：delayed→fulfilled 或按 facts 触发失真；如 yuan `tax_grain` +3000 石/年、angkor `rice_tons` +8000/年、harappa `grain_kg` +18000/年、malacca 类 flows 同名同单位）；若干席入口外模板 `blocked`（条件未满足，如实不造假）；content-architect 的 `W5-CONTENT-REVIEW` 以真实 engine 复核为准，§2 的 `entryPolicy` 只是 data 侧静态预筛。

## 7. 已做 / 未做（W5 边界）

**已做**：W5 20 席清单与 56 席 `SEAT_PACK_FILES`；`W5_REQUIRED_SEAT_IDS`=55、`W5_OPTIONAL_SEAT_IDS`=[asante]；`scanSeatPackages` W5 缺省口径 + `w5Required/w5Present/entryPolicyW4Seats/entryPolicyW4Missing`；`entryPolicy` 对 W4+W5 席启用（W46 warning）；**events/nodes 透传**（宽松校验：id 唯一必填 + 禁键深扫 + `effects` 按 engine 形态放行 `[{hook,params}]`/白名单字符串数组；bundle.events/nodes/eventDefs/nodeDefs；engine 对齐并集成测试 `state.eventDefs/nodeDefs` 读入）；**真实 events 数据 2 席**（angkor、yuan 各 1 条，engine 真实事件用例通过）；lint/coverage W5 文案与 required 55；`tests/content-w5-seats.test.mjs`（9）；W2/W3/W4 测试适配（W4 显式 35 口径、W3 收尾门只看 W2/W3 队列、W2 缺省 55 与注入试点断言动态化）；共享库 60/27 动态兼容（无硬编码、无 W44 冲突）；`W5-data.md`。落盘自动发现；`loadSeatContents` 沿用。**最终：56/56 有效、55/55 必做、W5 入口 20/20、0 警告、194/194 测试、lint/coverage strict exit 0。**

**未做 / 边界**：
- 不写 W5 席包内容（writers + content-architect 复核）；不替史实/反时点/反错置审校；W5 仅 56/120 席（55 主名单 + 1 同批），其余 64 席（9 主名单 + 55 同批）W6+。
- `entryPolicy` 是 data 侧静态启发式，不完整评估 engine 可行性（forum_requirements/场域/否决/谓词求值等）；W5 验收“每席入口可行”与“≥3 席真实闭环”以 engine `listAvailablePolicyProposals`/`takePolicyProposal`/`advanceYear` 真跑与 content-architect 的 `W5-CONTENT-REVIEW` 为准；data 测试的 20/20 是静态预筛断言；W46 为 warning，不影响 `ok`/退出码。
- events/nodes：data 只做宽松校验（id 必填/唯一、禁用键深扫、`effects` 形态与 HOOK_IDS 白名单）+ 透传，不解释事件/节点语义、不校验 trigger/options/steps 的 engine 级合法性（engine applyEffectHook 优雅处理，格式错记 rule_note/event_effect_invalid 不崩）；**真实 event 2 席（angkor、yuan）已落盘，真实 node 0 席**（node 路径由 data 夹具与 engine fixture 覆盖，W6+ 可加）；事件/节点 v1 是试运行级，不是完整事件系统。
- `loadSeatContents` 只读加载（不注册引擎 state、不写规则、不跑 AI）；AI 世界与事件/节点规则属 engine；UI AI 世界试运行属 ui。
- 共享库 W5 由 v7-hist-modes 扩至 **60 traditions / 27 formation_schema**（`W5-lib.md`），语义保留 W2 36/17 不删；data 侧 loader/测试动态兼容；`linked_currents` 不要求全回填；不硬编码 36/17 或 60/27 断言。
- 未改 canonical/core/ui/旧 v5/根 package.json；W5 不能称完整游戏/可玩交付/原型；未做 120 席/共享库全量/完整事件节点/20 世纪/性能/5 人实测/W6 QA。
