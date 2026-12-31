# W0 内核（v8-engine-dev）结果：状态/时钟/RNG/接口/存档/LOD 骨架

> 范围：`v8/src/core/**`、`v8/tests/core*.test.mjs`。本文是 W0 内核交付说明；**W0 是完整游戏的地基骨架，不是可玩原型/第一版**。
> 已实现：状态模型、确定性 RNG、时钟与 tick 顺序骨架、类型化谓词/效果钩子接口（含基础结构记账）、存档/读档、LOD 占位、canonical 适配与测试。
> **未实现（W1+）**：六环完整规则与数值、生产条件/关系份额结算、思潮生成闸门（`can_generate_current`）、目标检验/改派代价、政策执行/时滞/走样、AI（L0–L3 同规则运行）、120 席内容、平衡、UI。内核不做通用 0–5/0–3 量表、支持度、固定思潮家族、科技树、旧 v5 六资源/国体/事件卡/单位分配。

## 1. 文件

| 文件 | 内容 |
| --- | --- |
| `v8/src/core/index.js` | 唯一入口；纯 ESM、零 `node:*` 依赖（可被 esbuild 打包，已用 esbuild format=iife/esm 验证 0 warnings）。`export *` 汇总下列模块 |
| `v8/src/core/errors.js` | `CoreError{code}`、`isCoreError` |
| `v8/src/core/constants.js` | 冻结口径：STATE/SAVE 版本、年代档内建兜底（250/50/25/20/10/5 与 6 档）、E0–E9、worldMode 三案、tick 阶段名、`HOOK_IDS`（附录 F.1+G.2 共 31 个）、`FORBIDDEN_HOOK_IDS`、`IMPLEMENTED_HOOK_IDS`、`PREDICATE_KINDS`、LOD 层/预算、集合字段表 |
| `v8/src/core/canonical.js` | canonical 适配器：动态 `import('../content/canonical/index.js')`（仅 `ensureCanonical()` 内）、`registerCanonical/resetCanonical/ensureCanonical/loadCanonical/resolveCanonical`、`normalizeCanonical/Seat`、`entryPeriodForYear`、`allowedEntryYears`、`resolveEntryYear` |
| `v8/src/core/rng.js` | mulberry32（32 位状态存入 `state.rng`）；`seedToInt/assertValidSeed/createRng/nextRandom/rollEvent/chanceEvent` |
| `v8/src/core/clock.js` | `buildBandIndex/computeClock/bandForYear/getClock/defaultBands`；拍按档起点对齐，档尾部分拍取到档尾（B3 的 1440–1450 为 10 年拍） |
| `v8/src/core/state.js` | `createGame/createGameAsync/validateState/cloneState/getSummary/formatYear/nextSeq` |
| `v8/src/core/tick.js` | `advanceYear/advancePeriod/advanceBeat/advanceToYear/advance/tick/canAdvance`、`registerTickHooks/resetTickHooks/getTickHooks` |
| `v8/src/core/hooks.js` | `evaluatePredicate/query/checkPredicate`；`applyEffectHook/registerEffectHandler/resetEffectHandlers/isHookImplemented` |
| `v8/src/core/lod.js` | `getLod/setLod/promoteToDetail/demoteToAggregate` |
| `v8/src/core/save.js` | `serializeGame/saveGame/loadGame/deserializeGame` |
| `v8/tests/core.test.mjs`、`core-clock.test.mjs`、`core-canonical.test.mjs` | node:test；共 22 项（含 2 项真实 canonical 集成） |

未改动 `v8/src/content/canonical/**`、`v8/src/ui/**`、`v8/tools/**`、根 `package.json`、旧 `src/`/`index.html`、既有 docs；未新增 `v8/src/content/loader.js`（适配器在 core 内）。

## 2. 对外 API（UI / lead / data 可只读调用）

```js
import {
  ensureCanonical, createGameAsync, createGame,
  advanceYear, advancePeriod, advanceBeat, advanceToYear, advance, tick, getClock,
  serializeGame, saveGame, loadGame, deserializeGame,
  evaluatePredicate, query, applyEffectHook, registerTickHooks,
  getLod, setLod, getSummary, getClock, CoreError,
  HOOK_IDS, FORBIDDEN_HOOK_IDS, PREDICATE_KINDS, WORLD_MODE_IDS, TICK_STAGES,
} from './v8/src/core/index.js';
```

- 创建：`await ensureCanonical()`（或直接 `await createGameAsync(opts)`），然后同步 `createGame({ seatId, entryYear?, worldMode?, seed?, centuryExtension?, canonical? })`。
  - `seatId` 必须在 canonical `SEATS` 中（`E_SEAT_UNKNOWN`）；`entryYear` 省略＝`seat.entryYear`，可传 `seat.entryOptions[].year` 之一（不在其中→`E_ENTRY_YEAR_MISMATCH`；非整数→`E_ENTRY_YEAR_INVALID`）。
  - `worldMode` 默认 `historical_mixed`，三案可传（`E_WORLD_MODE`）。
  - `seed` 省略＝固定 `DEFAULT_SEED = 20261231`；安全整数或非空字符串；否则 `E_SEED_INVALID`。
  - `centuryExtension` 默认 `false`；`true` 时追加 20 世纪扩展档（1900–2000，5 年拍），终年 2000；否则主盘终年 1900。
  - canonical 未加载且未传 `canonical` → `E_CANONICAL_UNAVAILABLE`。
  - `entryPeriod`（E0–E9）由实际入局年按 `ENTRY_PERIODS` 锚点推导（锚点年 ≤ entryYear 的最后一段；如 -3000→E1、1861→E9、960→E4）；`bandId` 由年份按 `ERA_BANDS` 推导。
- 推进（全部**原地**修改并返回同一 state；到终年自动停并置 `state.status='terminal'`、`state.ended={reason:'terminal_year',year}`，之后调用为 no-op 不抛错）：
  `advanceYear(state,{years=1,hooks?})`、`advancePeriod(state,{periods=1,hooks?})`、`advanceBeat`（=advancePeriod）、`advanceToYear(state,target)`（不倒退；超终年截断）、`advance(state,{years|periods|toYear})`（互斥，默认 1 年）、`tick`（=advance 别名）。`getClock(state)` 返回派生时钟副本。
- 存读档：`serializeGame(state)` → 确定性 JSON 字符串（信封 `{format:'zhiguo-save',formatVersion:1,stateSchemaVersion:1,state}`，无时间戳）；`saveGame` 同义。`loadGame(string|envelopeObject|裸state)` → state（完整校验）；`deserializeGame` 同义。错误码：`E_SAVE_FORMAT`/`E_SAVE_VERSION`/`E_STATE_VERSION`/`E_STATE_FORMAT`/`E_STATE_INVALID`。W0 只支持 formatVersion 1（不迁移旧版）。
- 谓词：`evaluatePredicate(state, predicate)`（别名 `query`/`checkPredicate`）返回 boolean；未知 kind → `E_PREDICATE_UNKNOWN`（不静默 false）；空/非法 → `E_PREDICATE_INVALID`。
- 效果钩子：`applyEffectHook(state, {hook, params, conditions?, ...})` → `{hook, status:'applied'|'deferred'|'skipped', id?, ...}`；禁用钩子 → `E_HOOK_FORBIDDEN`；未知 → `E_HOOK_UNKNOWN`；缺字段 → `E_HOOK_INVALID`。每次调用写 `state.hookLog`。
- LOD：`getLod(state)`、`setLod(state,{focus?,detailed?,aggregate?})`、`promoteToDetail(state,id)`、`demoteToAggregate(state,id)`；玩家恒在 L2；detailed≤8、aggregate≤80；同一 id 不可同时在 L2/L1；变更写 `state.lodLog`。

## 3. state 形状（W0 骨架；全部 JSON 可序列化）

```
meta{format:'zhiguo-game-state', schemaVersion:1, engineVersion:'0.1.0-w0', canonicalVersion, stage:'W0', notes}
version(1) seed rng{algorithm:'mulberry32', seed, state(32位), draws, rolls[]}
worldMode seatId entryYear entryPeriod entryPeriodIndex currentYear status('active'|'terminal') ended
time{year, bandId, bandIndex, bandName, bandStartYear, bandEndYear, periodIndex(全局0起), bandPeriodIndex,
     periodStartYear, periodEndYear, periodYears(名义拍长), periodLength(实际), generation, generationStartYear,
     generationYears(30), totalPeriods(主盘248/扩展268), terminalYear, terminal, worldBeat{index,startYear,endYear}}
bands[] world{id,startYear,mainEndYear,terminalYear,centuryExtension,generationYears,entryPeriods[]}
seat{id,name,areaId,areaName,subregionIds,entryYear,entryPeriod,bandId,entryOptionYears[],listGroup,type}
areas{id→{id,name,subregionIds,inSeat}} subregions{id→{id,name,areaId,inSeat}}
lod{player,playerLevel:'L2',focus[],detailed[],aggregate[],global}
集合（空对象骨架）：facts registers features actors relations institutions venues channels traditions currents programs
  goalClusters policies{clauses{},commissions{}} obligations outcomes(H) events nodes networks acknowledgements coalitions
settlement{lastSettledPeriodIndex} generationChecks{lastCheckedGeneration} pending{delayedHooks[],decisions[],eventWindows[],nodes[]}
flags{} counters{seq{...}, annualTicks, yearsAdvanced, periodsSettled, generationsChecked}
log[] tickLog[] hookLog[] lodLog[]
```

字段语义与挂点：`programs`＝附录 G.2 program（`program_id/emic_name/source_current_refs/tradition_refs/concept_refs/goals/means/timetable/supporters/bearers/organizations/patrons/beneficiaries/burden_bearers/opponents/rivals/relations_to_R|G|P/conditions/evidence_refs/parent_refs/split_refs/merge_refs/status/provenance/regionRefs`）；`goalClusters[clusterId].claims[]` 每项含 `genealogy.program_refs[]`（必填）、`current_refs/tradition_refs/coalition_interests/external_pressures/path_dependencies`、`supporters/payers/opponents/promise/criteria/horizon/tensions/test_state(untested|reinterpreted|broken)/interpretations[]/deviations[]/evidence`；`currents`＝当下思潮（`context, local_name, gloss, claims, derived_from, carriers, organizations, channels, patrons, actions, texts_slogans, stance_to, allies, opponents, factions, recent_evidence, appears_if, cannot_if, status` 由 W1+ 写入）；`traditions`＝长期思想资源；`policies.clauses[clauseId]`＝在行条款（`policyRef,proposedBy,forum,executors,text,parameters,payments,delays,distortion_directions,program_refs,conditions,ifNoAction,reversibility,status,in_force|revoked,history[]`）；`relations[id]`＝关系实例（`regionId,activity,type,fields{占有/劳动/剩余/交换/成员/合法化/条款},terms[],predominance`，W1+ 写入）；`obligations[id]`；`outcomes[h.N]`＝H 条目（`who_orders,who_executes,who_bears[],harms[],magnitude,distribution,text_concise,text_explicit,text_tier,mechanism_effects[],accounting,evidence_refs`，两档叙述共用 mechanism_effects）；`acknowledgements[id]`＝谁承认/否认及依据；`registers[region][register]={value,unit,year}`＝带单位领域量；`events/nodes` 事件/节点。**不存**总分/支持度/组织度/文明等级。

## 4. 时钟与 tick 顺序（固定）

- 世界时间轴：天文纪年（负数＝公元前；无公元 0 年跳变由内容层处理）；主盘 -10000→1900；`centuryExtension=true` 时 →2000（扩展档 1900–2000 为 5 年拍；1914/1945 仅包内节点，W0 不建节点）。
- 年代档 B0–B5：250/50/25/20/10/5 年拍，拍从档起点对齐；档尾不足一拍取到档尾（B3 1440–1450 为 10 年拍）。E0→1900 共 **248 拍**；E0 全程 **11900 个年步**（已测）。
- 代：`GENERATION_YEARS=30`，从世界起点 -10000 对齐（`generation=floor((year+10000)/30)`）；仅节拍，不是等级。
- 每进入一年（`advanceYear` 每一步）：`flow → events → phi → execution`（年度 tick 四阶段固定顺序）→ 若进入年 === 上一拍 `periodEndYear`：`periodSettlement`（关系份额唯一结算；`settlement.lastSettledPeriodIndex` 防重，读档/长跳/乱序均不重复）→ 若 `generation` 变化：`generationCheck`（结构检查）。这些顺序写入 `state.tickLog`：年度条目 `{seq,year,kind:'year',stages:[{stage,ran}×4]}`，拍边界条目 `{kind:'period_settlement',periodIndex,startYear,endYear,stages:[{stage:'period_settlement',ran}]}`，代边界条目 `{kind:'generation_check',generation,stages:[...]}`。
- W0 默认全部阶段为空实现（`ran:false`，不改状态、不掷骰）；`registerTickHooks({flow,events,phi,execution,periodSettlement,generationCheck})` 或 `advanceYear(state,{hooks})` 挂 W1+ 规则。`phi` 阶段＝观念层（传统/当下思潮生成闸门与合法性账）的 W0 占位名；设计稿未使用 φ 记号，语义以本文件为准。钩子抛错向上传播（不吞错）。
- 阶段语义（TODO W1+）：flow＝结构流量（人口/生产条件/领域量/关系结构）；events＝事件层（唯一可掷骰层，条件概率/前兆/短事件窗）；phi＝思潮生成五步闸 `can_generate_current` 与承认/合法性账；execution＝在行条款/义务/执行者/时滞/走样。结构阶段（flow/phi/execution/periodSettlement/generationCheck）不得掷骰；默认路径 RNG `draws` 恒为 0（已测）。

## 5. RNG

- 单 PRNG/局：mulberry32，`state.rng` 存 32 位状态与 seed、draws、rolls；`rollEvent(state,label,meta?)`（写 `rng.rolls` 与 `log{kind:'event_roll'}`）、`chanceEvent(state,probability,label,meta?)`；非法概率/空 label 抛 `E_RNG_PROBABILITY`/`E_RNG_LABEL`。`seedToInt`（安全整数直接 `|0`；字符串 FNV-1a）、`createRng`（独立对象，测试用）。
- 同种子同操作 ⇒ `serializeGame` 逐字节一致（已测：含读档后继续推进）；改种子 ⇒ 事件层序列不同（已测）。

## 6. 谓词与效果钩子（W0 实现边界）

- 已实现谓词（`PREDICATE_KINDS`）：`and/or/not`（及 `{all,any,not}`、数组）、`year{op,value}`、`band`、`entry_period`、`world_mode`、`flag`、`fact`、`quantity{region,register,op,value,unit?}`、`has`、`relation_present`、`relation_field`、`obligation`、`actor_position`、`program_active`（emergent/organized/revived）、`program_backed_by`、`goal_program_refs`、`current_active`、`tradition`、`acknowledged_by`、`exists`。W1+ 待补（附录 B 5.3 其余谓词族）：`org/channel/patron/forum/coalition`、`grievance/experience`、`external_pressure/world_edge`、`concept_available/provenance`、`carrier/institution/... of current`、`program_goal_refs/means/timetable/conditions_met/current_has_program`、`era` 等。
- 效果钩子白名单＝`HOOK_IDS`（31 个，附录 F.1+G.2 最终 ID）。**已做基础结构记账**（`IMPLEMENTED_HOOK_IDS`，23 个）：`change_register`（add/set，必须带 unit；仅记账，不结算条件/延迟/走样）、`add_fact/remove_fact`、`set_flag`（仅标量局部状态）、`emit_consequence`（H：who_bears/harms/两档叙述必填；两档共用 mechanism_effects）、`add_goal_claim`（`genealogy.program_refs[]` 必填）、`interpret_goal/deviate_goal`、`add_program`（emic_name + 非空 evidence_refs 必填）、`dissolve_program`、`link_program_goal`（program 必须存在）、`add_policy_clause/revoke_policy_clause`、`add_obligation`、`add_actor/remove_actor`、`create_institution`、`add_channel`、`add_coalition/exit_coalition`、`modify_acknowledgement`、`create_node/trigger_event`。**W0 未实现（deferred，仅记 hookLog 不改状态）**：`spawn_current`（须过五步闸）、`propagate_tradition`、`open_route/close_route`、`migrate_population`、`update_program`、`modify_relation_field`、`set_era_context`。自定义/覆盖：`registerEffectHandler(hookId, fn)`（W1+ 规则模块挂载点；`resetEffectHandlers()` 恢复）；`isHookImplemented(hookId)`。
- 禁用钩子：`add_numeric_effect/set_support/set_support_score/set_organization_score/set_development_level/add_tier/unlock/add_fixed_bonus/modify_legitimacy_score` → `E_HOOK_FORBIDDEN`（不可注册）。
- 钩子对象防错：`conditions` 为假 → `status:'skipped'`；重复 id（program/clause/obligation/actor 等）→ `E_HOOK_INVALID`；所有调用留 `hookLog{seq,year,hook,status,id?,note?}`。

## 7. 测试（已实跑）

命令（项目根 `projects/games/zhiguo`）：
`node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **tests 22 / pass 22 / fail 0**（Node v24.14.0；含 core 3 个文件）。
覆盖：创建状态骨架与默认值；worldMode 三案；centuryExtension 终年 2000（1800 起 40 拍）；非法输入 code；多入局年 entryOptions；确定性种子/事件层掷骰/结构不掷骰；存档往返逐字节一致 + 读档后续推进一致 + 版本/格式/损坏校验；谓词与钩子（fact/flag/register/program/goal_claim/link/interpret/deviate/H/条款/义务/行动者/承认/联盟/节点事件/禁用/未知/deferred/conditions/自定义注册）；LOD 上限/玩家恒 L2/升降级占位；时钟一年/一拍/全时间轴 248 拍 11900 年步/档尾部分拍/跨档拍长切换/代界；tick 顺序（flow→events→phi→execution→periodSettlement→generationCheck）；唯一结算（含读档后不重复）；事件层 RNG 留痕与同种子复现；钩子抛错传播；真实 canonical：`ensureCanonical` 归一化（120 席/13 区/54 次区/10 入局年段/6 档 248 拍/扩展 2000）、120/120 席 createGame、30 个多入局年席逐 entryOption 可开局。

**注意（给 lead）**：根 `package.json` 的 `v8:test` 若是 `node --test --test-isolation=none v8/tests`，在本机 Node v24.14.0 上会报 `ERR_UNSUPPORTED_DIR_IMPORT: Directory import ... v8/tests`（不是测试失败）。实测可用：`node --test --test-isolation=none "v8/tests/**/*.test.mjs"`（或由脚本展开为文件列表）。请 lead 调整脚本。

## 8. 未做 / 后续接口（W1+ 接线点）

- 六环规则：F 条件事实/领域量读取与结算、R 关系份额每拍唯一结算（在 `periodSettlement` 钩子内实现，已提供防重标记）、I 思潮生成五步闸（`flow/phi`）、G 目标检验与改派代价（`periodSettlement`/`generationCheck`）、P 政策执行/时滞/走样（`execution`）；均通过 `registerTickHooks` + `registerEffectHandler` 接入，**不要改 W0 顺序**。
- AI：LOD L0–L3 列表已占位（`lod.detailed/aggregate/focus`），同谓词/同规则运行、无隐藏加成、L1↔L2 展开不造值待实现。
- 内容装载：W1+ 内容包（`canonical` 之外的区域—年代包/dossier/tradition/current/policy 等）尚未接入 state 初始化；`state.traditions/currents/relations/...` 现为空骨架。
- 事件层：`rollEvent/chanceEvent` 已就绪；事件模板/前兆/年步事件窗/节点/默认演化/拍内摘要未实现（`pending.eventWindows/decisions/nodes` 为占位）。
- 继任/换席、多维史评、结局 d、世界长卷、20 世纪包内容（1914/1945 节点）未实现。
- 存档仅 formatVersion 1（无迁移）；未做压缩/分片/回放快照。

## 9. 口径与风险

1. **canonical 形状**：已与 world-architect 对齐（`SEATS/ERA_BANDS[].turnYears/ENTRY_PERIODS/WORLD_META.timeline/WORLD_MODES/AREAS/SUBREGIONS`），实测 120 席全部可建局；适配器仍保留别名与内建兜底（canonical 缺失时按终稿数字兜底，不影响号表权威性——号表以 canonical 为唯一权威）。
2. **entryPeriod 语义**：按实际入局年锚点推导（非直接取 `seat.entryPeriods[]`；后者在 canonical 中表示该席可入的入局年段集合/可用档，不是定值）。`seat.entryOptions` 存在时 `entryYear` 可用任一 option。
3. **代长 30 年**、**扩展档 1900–2000 为 5 年拍**（起点取主盘终年保证连续，1914 仅包内节点）为本内核 W0 约定，若 W1+ 内容/世界架构要调，改 `GENERATION_YEARS`/`EXTENSION_BAND` 并同步测试即可；主盘 248 拍与 6 档拍长已与 canonical/world-scope 一致。
4. **φ 阶段名**沿用 lead 任务书的 tick 顺序（设计稿无此记号），W0 注释中定义为观念层阶段占位；W1+ 若改名，保持阶段顺序与 tickLog 结构即可。
5. W0 的 `change_register/add_goal_claim/...` 是**结构记账**而非规则结算：它们不检查条件是否成熟、不计算延迟/走样/份额；W1+ 规则层必须在应用前做条件判定或覆盖处理器，不能把 W0 记账当规则通过。
6. 本文件与代码中所有“已测/通过”仅指上述 22 项 node:test 实跑结果；六环规则、平衡、AI、内容、性能、浏览器集成都**未验证**。
