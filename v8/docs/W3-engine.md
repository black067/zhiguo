# W3 规则 v3（v8-engine-dev）结果：政策决策 API · 目标动作 · 结局/史评 v1 · 继任/换席 v1

> W3 仍是**批次规则接口**（不是完整六环、不是 AI、不是交付）。W0–W2 全部 API 与行为保留；无 content 的 state 仍为 W0 行为；W3 新增只读决策/史评/继任接口 + 一键采纳封装，全部可从 `v8/src/core/index.js` 导入。
> 写范围：`v8/src/core/rules/**`（新增 `decisions.js`、`goal-actions.js`、`history.js`、`succession.js`；改 `policy.js`、`tick.js`（W0 core）、`rules/index.js`）、`v8/tests/w3-rules.test.mjs`、本文件。未改 canonical / data / ui / 旧 v5。

## 1. 文件

| 文件 | 内容 |
| --- | --- |
| `rules/decisions.js`（新） | `listAvailablePolicyProposals`、`policyFeasibilityReport`、`takePolicyProposal`、`getPolicyProposalStatus`、`describePolicyTemplate`、`templateAlreadyInForce` |
| `rules/goal-actions.js`（新） | `listGoalActions`、`interpretGoalAction`、`deviateGoalAction` |
| `rules/history.js`（新） | `evaluateHistory`、`retireSeat`、`declareEnding`、`ENDING_KINDS` |
| `rules/succession.js`（新） | `listSuccessorOptions`、`planSuccession`、`succeedTo`、`changeSeat`（=succeedTo 别名） |
| `rules/policy.js`（改） | `evaluatePolicyFeasibility` 健壮化：venue/机构匹配、自然语言场域/否决降为 advisory、非谓词对象不抛错；`proposePolicy/adoptPolicy/revokePolicy` 对已结束席位返回 `not_available 'seat_ended'`；`adoptPolicy` 支持重新采纳 revoked/expired 的同 clauseId（复用记录、留 history、不重复 add_policy_clause） |
| `core/tick.js`（改，W0） | 钩子返回 `false` → `stages[].ran=false`（原为只要注册就 ran:true）。W1–W3 规则钩子在 `state.rules.enabled!==true` 时返回 `false`：**全局注册的规则钩子不再污染 W0 state 的 tickLog**（跨测试/多局共存；W0 测试在原进程被其他测试 enableRules 后仍通过） |
| `rules/index.js`（改） | 追加 4 个新模块的 `export *` |

## 2. 政策决策 API（W3）

### `listAvailablePolicyProposals(state)` → **数组**（只含可提项）
- 对 `state.policyTemplates` 逐个 `evaluatePolicyFeasibility`；只返回 `ok===true` 且**尚未在行**（无同名在行条款）且席位未结束（`state.ending.declared`）的模板；**blocked 不在数组内**（UI 不摆灰按钮）。无可提 → `[]`。无模板/W0 state → `[]`。只读，不改 state。
- 每项：`{templateRef, templateId, name, domain, summary, feasibility, advisories[], executors:[{id,name}], executorsRaw[], delays, delayYears, durationYears, hasExecution, burdenBearers[], beneficiaries[], payments, conditions[], appliesIf, forum[], vetoes[], program_refs[], evidence_refs[], clauses[]}`。
  - `executors` 从 `template.executors ?? template.executor ?? template.execution.executor` 归一化，`name` 取 `state.actors[id].name`（无则 id）。
  - `burdenBearers` = `template.burden_bearers` ∪ `payments.who_pays` ∪ `payments.unaccounted`；`beneficiaries` = `template.beneficiaries` ∪ `payments.who_benefits`（只回传内容既有字段，缺则 []）。
  - `summary` 取 `template.summary ?? template.description ?? template.gloss ?? null`（不编造）。`delays` 为内容原字段；`delayYears` 取 `execution.delayYears`（无则 null）。

### `policyFeasibilityReport(state)` → 诊断/事实说明（可选给 UI 展示“为何不可行”）
`{ok, status:'available'|'none'|'seat_ended', ended, seatId, year, available:[同上], blocked:[{templateRef, templateId, name, reasons[], feasibility}], alreadyInForce:[templateRef...], advisories[]}`。
`reasons`：`not_applicable` / `condition_unmet:<name>` / `forum_unmet:<name>` / `vetoed:<name>`。
`advisories`：`forum_advisory:<name>` / `veto_advisory:<name>`（见 §5 口径）。`alreadyInForce` 只列“仍在 `state.policyTemplates` 且已有同名在行条款”的模板（如秦汉 `policy.qinhan.junxian/bianhu`）。

### `takePolicyProposal(state, {templateRef | templateId | template?, clauseId?, text?, program_refs?, evidence_refs?, by?})`
- 一步“提出并采纳”：内部 `proposePolicy` → `adoptPolicy`（在采纳年**重新评估**可行性）。不需先手动 propose。
- 返回：`{ok, status:'adopted'|'blocked'|'already_in_force'|'not_available'|'invalid', templateRef, templateId, proposalId, clauseId?, reasons[], feasibility, clause?, readopted?, code?, message?}`。
  - `adopted`：真实 clause 写入 `state.policies.clauses[clauseId]`（`clauseId='clause.'+templateId`，可在参数自定义），字段与 W2 一致：`clauseId, status:'in_force', policyRef, templateRef, adoptedYear, enactedYear, proposalId, execution, executors, proposedBy, forum, parameters, payments, delays, distortion_directions, program_refs, conditions, evidence_refs, history[]`；下一年起由 execution 阶段按执行者/条件/时滞/走样/后果结算。`clause` 直接回传该对象。
  - `blocked`：`reasons` 可读（如 `condition_unmet:…`/`vetoed:…`/`not_applicable`）；提案已留档为 blocked；`clause` 不建立。
  - `already_in_force`：同模板已在行（回传 `clauseId`）。已撤销/到期的同 clauseId 可再次采纳（`readopted:true`，复用记录、history 追加 `re-adopted`）。
  - `not_available`（`reason:'seat_ended'`）：席位已结束。`invalid`（`code:'E_POLICY_TEMPLATE_MISSING'`）：模板不存在。
- `getPolicyProposalStatus(state, proposalId)` → `{ok, status, proposal:{proposalId, templateRef, status, proposedYear, adoptedYear, clauseId, reasons}}`；不存在 → `{ok:false, status:'not_found'}`。
- 仍可用两步 `proposePolicy({templateRef}) → adoptPolicy({proposalId})`（W2 原样）。**采纳≠成功**：执行阶段仍可能 `unfulfilled`（无执行者/条件不满足）、`distorted`（走样+H）、到期；无固定加成/正确按钮。
- 已结束席位：`listAvailablePolicyProposals` → `[]`；`proposePolicy/adoptPolicy/revokePolicy/takePolicyProposal` → `not_available 'seat_ended'`。

## 3. 目标动作 API（W3）

- `listGoalActions(state)` → `{ok, status:'available'|'not_available'|'seat_ended', reason?, ended, count, goals:[...]}`；无 `goalClusters` → `{ok:false, status:'not_available', reason:'no_goal_clusters', goals:[]}`；有簇无 claims → `reason:'no_goal_claims'`（不臆造）。
  - 每个 goal：`{goalId, clusterId, statement, promise, horizon, test_state, criteria:{met, failed, unresolved, tested, total, details}, program_refs[], supporters[], payers[], opponents[], deviationCost, costAvailable, interpretations, deviations, revisions, actions:{interpret:{available, requires:['reading'], reasons[]}, deviate:{available, requires:['reason'], reasons[], costAvailable, cost}, reassign:{available, requires:['statement|criteria|promise|horizon|genealogy'], reasons[]}}}`。
  - 席位已结束 → `status:'seat_ended'`，各 action `available:false` + `reasons:['seat_ended']`；claim 已 broken → deviate `available:false` + `reasons:['already_broken']`。`reasons` 是真实不可做原因。
- `interpretGoalAction(state, {goalId, reading (或 interpretation), by?, tradition_refs?, current_refs?, evidence?})` → `{ok, status:'interpreted'|'not_available'|'invalid', goalId, test_state, interpretation, interpretations, criteria:{met,failed,unresolved,tested,total}, program_refs[], reasons?, code?, message?}`。
  - 缺 `goalId` → `invalid E_GOAL_ID`；缺/空 reading → `invalid E_GOAL_READING`；goal 不存在 → `not_available 'goal_not_found'`；已结束 → `not_available 'seat_ended'`。成功时 `test_state='reinterpreted'`（W1 interpretGoal），留 `interpretations[]` 与 log。
- `deviateGoalAction(state, {goalId, reason, by?, evidence?})` → `{ok, status:'deviated'|'not_available'|'invalid', goalId, test_state:'broken', deviation, deviation_cost, costAvailable, deviations, supporters[], payers[], opponents[], program_refs[], reasons?, code?, message?, note}`。
  - 缺/空 reason → `invalid E_GOAL_REASON`；已 broken → `not_available 'already_broken'`；goal 不存在 → `'goal_not_found'`；已结束 → `'seat_ended'`。
  - `deviation_cost` 只回传内容给的字段（`claim.deviation_cost`）；**不自动做数值代价结算**；内容未给 → `costAvailable:false` 且 note 明说“不臆造代价”。
- `reassignGoal(state, {...})`（W2 原样；改表述/判准/承诺/期限/谱系，保 `program_refs` 链，留 `revisions[]`）仍可直接用；listGoalActions 的 reassign action 只做可做性提示。
- program_refs 链保持（interpret/deviate 不改）；状态（test_state/checks）在后续期/代检验中按新 criteria 复检（W2 规则）。

## 4. 结局 / 史评 v1

- `evaluateHistory(state)`（只读）：**无总分/排名/善良分/解放得分/单一进步尺度**。返回：
  `{ok, seatId, seatName, worldMode, year, entryYear, entryPeriod, yearsSinceEntry, status, ending:null|{declared,kind,year,reason,title,summary,conditions[],declaredBy,evidence_refs[]}, dimensions:{
     production:{registers[{region,register,value,unit,year}], productionFacts[{fact_key,statement,domain,aspect,magnitude,constraint,trend,evidence_refs,carrier}], relations[{id,type,regionId,fields,terms,predominance,lastSettlement,internalOnlyQuantities}], available, unknown[]},
     policies:{adopted[{proposalId,templateRef,adoptedYear,clauseId}], inForce[], expired[], revoked[]（条款视图含 clauseId/policyRef/templateRef/text/proposedBy/executors/enactedYear/adoptedYear/expiredYear/revokedYear/program_refs/hasExecution）, proposals[{proposalId,templateRef,status,proposedYear,adoptedYear,clauseId,reasons}], execution{counters: targets/fulfilled/unfulfilled/distorted/delayed/expired/delinquent/defaulted/outcomes/flowApplied/relationSettlements}, whoBenefits[], whoPays[], unaccounted[], available, unknown[]},
     ideas:{traditions[{id,local_name,status,carriers,institutions,category}], currents[{id,local_name,status,statusText,latent,generatedYear,activatedYear,carriers,institutions,recent_evidence,responses}], responses[{id,actor,basis,acknowledged,currentRef,year}], available, unknown[]},
     goals:{claims[{goalId,statement,promise,test_state,program_refs,supporters,payers,opponents,deviation_cost,lastCheck{...},interpretations,deviations,revisions}], fulfilled[], partiallyFulfilled[], broken[], untested[], reinterpreted[], captured[], promisesBroken[{goalId,promise,statement}], unresolvedCriteria[], available, unknown[]},
     consequences:{count, items[{id,who_orders,who_executes,who_bears[],harms[],magnitude,distribution,text_concise,text_explicit,text_tier,mechanism_effects[],accounting,addedYear}], available, unknown[]},
     accountability:{whoBears{name:count}, whoOrders[], whoExecutes[], whoBenefits[], whoPays[], unaccounted[], silences:'unknown', available, unknown['silences_and_recorded_by_not_in_state']},
   }, unknown[], notes[], failureTriggers:{available:false, note:'W3 不自动判定失败/崩解/被征服；自动条件触发留 W4+', kinds:ENDING_KINDS}}`
  - 数据来源全部为 state 真实字段（registers/facts/relations/hookLog→outcomes/policies/clauses/proposals/currents/traditions/acknowledgements/goalClusters）；缺失维度进 `unknown`（如 `registers_absent`、`goals_absent`、`silences_not_in_state`），**不补造**；`silences/recorded_by` 属 dossier 内容、未进 state → 恒 `unknown`（W4+ 接入）。
  - “谁得利/承担/未入账”来自条款 `payments.{who_benefits,who_pays,unaccounted}` 与 H `who_bears`（只列内容所给）；内容未写则空 + unknown 键 `payments_who_benefits_who_pays_unaccounted_absent`。不合成“善良分/总分”。
- `retireSeat(state, {reason?, title?, summary?, by?})`：主动退席 v1。写 `state.ending={declared:true, kind:'retire', year, reason:'active_retirement'（默认）, title:'主动退席', summary, conditions:[], declaredBy:'player'（by 可覆盖）, evidence_refs:[]}`；若 `state.ended` 为空则 `{reason:'retire', year}`（`state.status` 不改，时钟仍可推进＝世界继续）；log `seat_retired`；返回 `{ok:true, status:'retired', ending, history}`。已结束再调 → `{ok:false, status:'already_ended', ending}`（不覆盖）。
- `declareEnding(state, {kind, reason, title?, summary?, conditions?, evidence_refs?, evidence?, by?})`：`kind ∈ ENDING_KINDS=['retire','failure','collapse','conquest','terminal','other']`；**非 retire 必须给非空 reason**（按证据显式声明；`E_ENDING_REASON`），kind 非法 → `E_ENDING_KIND`；成功 → `{ok:true, status:'declared'|'retired', ending, history}`；已结束 → `already_ended`。日志 `ending_declared`。**W3 不自动判定失败/崩解/被征服/终年**（`failureTriggers.available=false`；自动触发条件/检测留 W4+，接口可扩展）。
- 退席后：时钟/规则可继续（`advanceYear/advancePeriod` 照常；世界仍以本 state 的时间轴继续，无 AI 他席）；玩家决策/目标动作对已结束席位返回 `not_available 'seat_ended'`。

## 5. 政策可行性口径变化（W3，重要）

- `conditions[]`：逐条 `resolveCondition`（条件表/事实 key 或 statement/flags/谓词）；未解析或 false → **阻断** `condition_unmet:<name>`（不能证明条件成熟）。
- `applies_if.{regions, era_bands, years, facts}`：不符 → `not_applicable`（facts 未解析也计入失败）。
- `forum_requirements[]`（W3 起）：① 若条目（字符串或 `{name|id|venue|…}` 对象）命中 `state.venues/institutions/channels` 的 id 或 name → **满足**（source:'venue'）；② 否则 `resolveCondition`：true → 满足；**解析为 false → 阻断** `forum_unmet:<name>`；③ **未解析**（自然语言/描述性对象，如 `{name:'忽里台/大汗廷'}`）→ **advisory**（`forum_advisory:<name>`），不阻断、也不声称已满足（引擎不能据此判定场域不存在）；不再抛 `E_CONDITION_INVALID`。
- `vetoes[]`：解析为 true 的否决者 → **阻断** `vetoed:<name>`（否决条件可随 `setCondition`/事实解除）；命中 venue/机构 → 视为否决在场；未解析 → advisory（`veto_advisory:<name>`，不阻断、不臆断）。
- 效果：真实 pack 中条件/facts 已写入 `conditions` 的模板可成为可行项；依赖自然语言条件（如 inca 的“艾柳/库拉卡组织可运转”）仍被阻断（诚实：引擎无法证明）；真实实测：**joseon** `policy.joseon.civil-exam` 可行 → `takePolicyProposal` adopted → 推进 2 年后条款在行、tickLog 有 execution/year/phi；**qin-han** 模板 `policy.qinhan.junxian/bianhu` 已在行（`alreadyInForce`），`yantie` 因年代/年份 `not_applicable` → 当前无新可提项（如实返回 []）；`edict` 类在行条款直接由 execution 执行。其他 W2/W3 包按各自内容条件给出真实结果（0 个可行也是事实，不造假）。

## 6. 继任 / 换席 v1

- `listSuccessorOptions(state, {canonical?})`：读 canonical `SUCCESSOR_EDGES`（480 条，每席 4 条，`status:'w1_working'`，`certainty`/`evidenceStatus`/`conditions`/`evidence`/`disputes` 待 W4 核；**非唯一正史**）；返回**全部** from=当前席 的边：
  `{ok, status:'available'|'none'|'not_available', seatId, year, ended, count, options:[{edgeId, edgeKind, label, fromSeatId, toId, toSeatId, toAiId, toType:'seat'|'ai', toName, year, yearLabel, certainty, evidenceStatus, conditions[], evidence[], disputes[], weight, status, note, timing:{relation:'past'|'current'|'future'|'unknown', yearsFromNow, isDue}, selectableNow, requiresContent, reasons[]}], note}`。
  - `selectableNow` = 席位已结束(`state.ending.declared`) && `toType==='seat'` && 目标在 canonical && 边年不晚于当前年；`reasons` 给真实不可选原因（`seat_not_ended` / `target_ai_entity_not_playable_w3` / `target_seat_not_in_canonical` / `edge_year_in_future`）。**不过滤**候选（future 也返回并标注）。canonical 未加载 → `{ok:false, status:'not_available', reason:'canonical_not_loaded'}`（先 `ensureCanonical()`）；无边数据 → `successor_edges_absent`；无 from 边 → `{ok:true, status:'none', options:[]}`。
- `planSuccession(state, {toId?|toSeatId?, edgeId?, canonical?})`：校验（已结束 + 边属当前席 + 目标 seat + 边年不晚于当前年）→ `{ok:true, status:'planned', plan:{fromSeatId, toSeatId, toName, edgeId, edge, allowedEntryYears[], suggestedEntryYear, worldMode, seed, continueFromYear, requiresContent:true, note}}`；否则 `{ok:false, status:'not_available', reason, ...}`。
- `succeedTo(state, {toId?|toSeatId?, edgeId?, entryYear?, content?, canonical?})`（`changeSeat` 为别名）：
  - 失败原因：`seat_not_ended`（未先 retireSeat/declareEnding）→ `no_successor_edge`（不在当前席的 canonical 继任边内；**不自由跳**）→ `target_ai_entity_not_playable_w3`（目标为 AI 实体）→ `target_seat_not_in_canonical` → `edge_year_in_future` → `entry_year_not_allowed`（`allowedEntryYears` = canonical 席 `entryYear ∪ entryOptions[].year`）→ `target_content_required`（未给 `content`；**不造假/不建空席**）→ `target_init_failed`（createGame 抛错时带 code/message）。`content` 非对象 → `invalid E_CONTENT_INVALID`。
  - 成功 → 用 `createGame({seatId:目标, entryYear, worldMode:state.worldMode, seed:state.seed, content})` 建**新 state**（content 的规则自动启用）→ 返回 `{ok:true, status:'succeeded', state:next, from:{seatId,seatName,year,ending}, to:{seatId,seatName,entryYear,bandId}, edge, note}`。
    - **不继承资源**：不从旧 state 复制 actors/relations/policies/registers/outcomes/goals…；新 state 只含目标席内容；旧 state 不被修改（不读档回溯）。
    - **世界不重置**：同 `seed`/`worldMode`；`next.meta.continuation={fromSeatId, fromSeatName, fromYear, fromEnding, edgeId, edgeLabel, toSeatId, toSeatName, entryYear, worldContinues:true, inheritsResources:false, note}`；`next.ending=null`；`next.log` 记 `succeeded_from`。**世界级 AI/网络/他席状态尚未模拟/迁移（W4+）**：v1 的“世界继续”只体现为同世界参数 + continuation 元数据 + 目标席从其入局年开新局；如实标注，不夸称。
    - 单席：调用方以新 state 取代当前局（旧 state 保留可存档/回顾，不并行两席）。
- W3 不强制切换无内容席：无目标 content 时返回 `target_content_required`；content 可由 `data runtime.loadSeatContent` 取回后传入（`await rt.loadSeatContent(targetId, entryYear)` 的 `bundle` 或其结果）。

## 7. 测试（实跑，Node v24.14.0）

- `node --test --test-isolation=none "v8/tests/core*.test.mjs" v8/tests/rules.test.mjs v8/tests/w2-rules.test.mjs v8/tests/w3-rules.test.mjs` → **50 tests / 50 pass / 0 fail / 0 skip**（W0 22 + W1 11 + W2 9 + W3 8；W3 含 2 项真实 pack：joseon 政策可行→采纳→推进；qin-han 报告/目标动作/史评/继任候选）。
- W3 测试覆盖：政策可行列表只含可行项（条件 false/veto/自然语言未解析/已在行/模板+在行条款并存→alreadyInForce；venue 匹配；advisories）；takePolicyProposal（adopted/blocked/already_in_force/invalid/seat_ended；真实 clause 字段；推进后 flow+条款流量改变领域量、execution 记录；存读档续跑逐字节一致；解除否决后可采纳；revoked 重新采纳）；目标动作（interpret/deviate 成功、缺参/不存在/已 broken/已结束；成本字段回传；program_refs 保持；W0 无 goals → not_available）；evaluateHistory（六维事实、谁承受/得利/承担/未入账/失信承诺、unknown、全 JSON 扫描无 score/totalScore/rank/victory/goodness/liberationScore/progressScore/legitimacyScore 键）；retireSeat/declareEnding（retire 默认 reason、failure 需 reason、kind 校验、重复 already_ended、世界继续 advanceYear、存读档）；继任（全候选+标注、不自由跳、AI 目标不可入、未来边、无内容不可入、entryYear 校验、成功建新 state 不继承资源/旧 state 不变/continuation/新 state 可推进+存读档、canonical 未加载 not_available）。
- 真实 pack 集成诊断（本轮）：joseon（entry 1392）4 模板 → available 1（`policy.joseon.civil-exam`：executors 2、burden 5）→ take adopted（`clause.policy.joseon.civil-exam`）→ +2 年后 tickLog kinds `phi,execution,year`（counters: unfulfilled 4，由内容 conditions 未满足/执行链决定）；qin-han（-221）3 模板 → available 0（junxian/bianhu 已在行；yantie not_applicable）；目标 `goal.qinhan.order` untested；史评六维有数据；继任候选 4 条（首条 SUC-0009 → tang-song，timing future，certainty conditional）。
- 全量 `v8/tests/**/*.test.mjs` 最近一次：**158 tests / 154 pass / 2 fail / 2 skip**；2 个 fail 在 data 层（`content-runtime.test.mjs` 的 loadSeatContent 注入断言、`content-w3-seats.test.mjs` 的 W3 有效包最低要求——W3 新包/数据测试过渡），与 core/rules 无关；我负责的 core/rules/w2/w3 全绿。**说明**：data-dev 的 `content-w3-seats.test.mjs` 会 `initializeFromContent`（启用规则钩子）而不清理；本轮已把规则钩子改为“非启用 state 返回 false → ran:false”，跨文件/多局共存不再污染 W0 tickLog（W0 core-clock 测试在修正后全量运行中通过）。

## 8. 未做 / 限制（W4+）

- 未做：真实 AI 世界/他席状态与继任后世界级迁移（网络、AI 政体、其他席、事件/节点）、失败/崩解/被征服的自动判定与触发条件、完整六环规则/平衡、事件模板/短事件窗、完整史评多视角文本/史料引用（`silences/recorded_by` 未进 state）、性能/实测、120 席。
- 目标动作/政策采纳只是 W1/W2 规则的薄封装：可做性如实基于内容条件/事实；`deviation_cost`/`payments` 仅为内容字段的回传与记载，**无自动代价数值结算**（支持者退出/承认下降等留 W4+ 规则）；`interpretGoalAction` 不校验 reading 的史料/术语（data 层 lint/术语门控仍适用）。
- `evaluateHistory` 只汇总 state 中真实数据；不评分、不排名、不判词；`unknown` 表示缺失而非“无问题”。
- 继任 v1：只读 canonical 工作图谱（480 条，`w1_working`），非唯一正史；`succeedTo` 需提供目标席 content（引擎不自行加载 data）；成功后的新局从目标席自身入局年开新局（世界级状态不迁移，v1 如实标注）；`terminal` 终年不自动视为“已结束可继任”，须先 `declareEnding({kind:'terminal',reason})` 或 `retireSeat`。
- 政策可行性口径：未解析的**场域/否决**为 advisory（不阻断）；未解析的 **conditions/applies_if.facts** 仍阻断（不能证明条件成熟）。真实 pack 中若条件写自然语言，会被如实阻断（不猜）。
- 所有 W3 API 同步、纯 ESM、无 Node 内置依赖（`succeedTo` 内部调用 `createGame`，无异步加载；不 import data 层）。
