# W3 集成验收记录（2026-12-31）

> **W3 是完整游戏工程的内容与可玩闭环批次，不是可玩交付、不是切片/原型。** W3 后已有 20/120 席（W2 8 + W3 12），仍差 100 席；共享库仅种子；AI/事件/完整六环等未完成。旧 v5 仍可玩，根 index 未改。

## 1. W3 交付

### A. 席位包扩至 20/120（20 个有效，19 必做 + 1 可选）

- W3 新增 12 个主名单席位：**唐—宋**（960/B3）、**明清**（1368/B3）、**德川日本**（1603/B4）、**莫卧儿**（1526/B4）、**罗马**（-509/B2）、**拜占庭**（330/B2）、**易洛魁联盟**（1450/B4，非国家联盟）、**阿兹特克**（1428/B3）、**汤加**（1000/B3）、**奥斯曼**（1299/B3）、**荷兰联省**（1581/B4）、**明治日本**（1868/B5）。每个 `SEAT_PACK={seat,dossier,objects}` 通过 `validateSeatPack` 0 error/0 warning、`loadSeatContent` ok、`createGame`→`advanceYear`（多数还跑 `advancePeriod`）成功。
- W3 12 席均含规则字段：`objects.flows`（年度领域量流量）、`objects.currentCandidates`（条件性思潮生成）、结构化 `goal.criteria`、`relation.settlement` 至少一项（多数全含），并带 `policyTemplates`/in-force `clauses`/义务/H/事实/registers；每个有真实规则 run 的输出（flow/phi/execution/settlement/goal_check）。W2 8 席（秦汉/蒙古/朝鲜/阿拔斯@750/普鲁士@1871/印加/澳原住民/阿散蒂）保留并复验。
- 内容口径：真实为主+复合标注、当时命名/时代错置门控、反刻板；关键时点（唐—宋 960 宋、明清 1368 明初、罗马 -509 共和国初、奥斯曼 1299 早期、荷兰 1581、明治 1868）不把后世事件写成当时已发生；year 后的事件/思潮用条件/模板/未来义务。**入口思潮修复**：发现并修掉因 `appears_if` 散文/`status` 触发词导致 initial currents 被错误置 latent 的问题；W2 阿拔斯/普鲁士 initial refs 也修到 active；秦汉 `ru-li` 明示受压 latent 属合理。`W3-CONTENT-REVIEW.md` 记录逐席复核与必改（唐—宋、莫卧儿、罗马、荷兰、德川、明治等曾报错，均已由 writer 修正并复验）。
- 体量：20 席包约 **635,987 个汉字**（W3 12 席约占 42.8 万）；内容较多，W4 新席可更精简但不能空泛/复制。来源为 writers 自报真实书目/一手文献（各席 ≥3–12 条；未编造 URL），**未逐条外部核验（留 W6）**；时期/人口/岁入/军额等估算/示意已标争议或 W6 核。
- 共享库仍 W2 种子 **36 traditions / 17 formation_schema**（W3 未扩展；W4 做全量）。`non-europe-internal`、4 审核区席位占比 <10% 等 canonical 覆盖缺口仍在（冻结名单未改）。

### B. 规则 v3（W3 内核；可玩决策与结局/继任接口）

新增 `v8/src/core/rules/{decisions,goal-actions,history,succession}.js`；更新 `policy.js`/`index.js`/`tick.js`；`v8/tests/w3-rules.test.mjs`（8 项）；`W3-engine.md`。W0–W2 API 保持。
- **政策决策**：`listAvailablePolicyProposals(state)` 只返回 feasibility.ok 且未在行、未结束的模板（含名称/领域/摘要/执行者/时延/承担者/得利者/条件/场域/否决/建议/advisories；不把 blocked 当按钮）；`policyFeasibilityReport` 给 blocked 原因供诊断；`takePolicyProposal` 内部 propose+adopt，返回 adopted/blocked/already_in_force/not_available/invalid；`getPolicyProposalStatus`。采纳≠成功；无执行链→unfulfilled；走样→flowFactor+H；revoked 可重新采纳。 
- **目标动作**：`listGoalActions`、`interpretGoalAction`（需 reading）、`deviateGoalAction`（需 reason；已 broken→not_available）；回传内容 deviation_cost，不自动数值结算；`reassignGoal` 保留 program_refs 链。
- **结局/史评 v1**：`evaluateHistory(state)` 返回六维事实（production/policies/ideas/goals/consequences/accountability），无 score/rank/victory/善良分；缺字段标 unknown（如 silences 未进 state）；`retireSeat(state)`/`declareEnding` 显式按证据声明（非 retire 需 reason；重复 already_ended）；退席后时钟可继续，玩家动作→not_available seat_ended；W3 不自动判失败/崩解。
- **继任/换席 v1**：`listSuccessorOptions(state)` 读 canonical 480 条 SUCCESSOR_EDGES 中 from 当前席的全部候选（含 toId/toName/year/certainty/evidenceStatus/conditions/evidence/disputes/timing/selectableNow/requiresContent/reasons）；`planSuccession`；`succeedTo/changeSeat` 需已结束+边属当前席+目标 seat+边年不晚于当前年+目标 content；无 content→target_content_required、AI 目标→target_ai_entity_not_playable_w3、未来边→edge_year_in_future；成功建新 state（目标席自身内容、同 seed/worldMode、`meta.continuation`、不继承旧席资源、旧 state 不变、ending 清空）。**v1 的世界不重置仅=同世界参数+continuation 元数据；AI/网络/他席未迁移（W4+）**；继任图谱 `w1_working` 非唯一正史。 
- 验证：核心/规则测试（W0 22 + W1 11 + W2 9 + W3 8）= **50/50**；真实数据：Joseon 4 模板→available 1（civil-exam）→take adopted→+2 年 tickLog；Qin-Han available 0（已入在行/不适用），目标动作/史评/继任候选可返回；W3 12 席 pack 全部经 `validateSeatPack`/`loadSeatContent`/`advance` 通过。全量 **158/158**。
- **未做**：AI 世界/同规则运行、他席/网络迁移、自动失败/崩解触发、事件/重要节点全量、完整六环语义、平衡/校准。规则仍骨架，占位系数未校准；不可称规则已验证。

### C. W3 界面：可玩政策决策闭环

- `v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`W3-ui.md`。20 席全部纳入 `dist/index.html`（约 **4,158.3 KB** 单文件离线；dev.js 4566.6 KB；styles 40.7 KB）。
- 局面/资料·安排与在办新增 `#w3-policies`「可议政策」：只列 `listAvailablePolicyProposals`/`policyFeasibilityReport` 判定 `ok:true` 且未在行的模板；每条显示真实名称/领域/摘要/执行者/时延/条件/承担者/得利者/执行块/advisories；按钮“采纳此政策”调用真实 `takePolicyProposal`（回退 propose→adopt），显示 adopted/already_in_force/blocked/rejected/not_available 与原因；采纳后真实在行 clause/刷新持久化；推进后 tickLog 真实更新。**不摆灰按钮、不列不可行模板、不写成功率/推荐**；无可行项显示事实句；无内容/席位已结束无按钮。
- 实测：20 席中 byzantium 1、dutch 2、rome 1、joseon 1、tokugawa 1 有可行政策，其余 15 席 0（如秦汉 0 可提，显示事实句+2 条在行条款）；smoke 用 byzantium 采纳 `policy.byzantium.church_privileges`→`clause.policy.byzantium.church_privileges`，从可议消失、在办/刷新持久化通过。
- **诚实限制**：当前所有可行模板均无 `execution` 块（hasExecution=false），采纳后能看到在行条款/年度 tickLog（来自该席其它条款/义务/思潮），**该新政策自身暂无执行记录**；面板/smoke 按 no-execution 分支如实标注；若后续模板带 execution，smoke 自动优先选并断言 clauseId 执行。未接：目标解释/偏离、史评/退席/结局、继任/换席、撤销政策、完整玩法；无假按钮。
- 测试：`node v8/src/ui/smoke.mjs` **134/134**，console error 0、pageerror 0、warning 0、界面禁词 0；W1/W2 断言保留。W3 界面仍非完整可玩。

## 2. 实跑验收（2026-12-31）

| 命令 | 结果 |
|---|---|
| `npm run v8:test` | **158/158 通过**，0 失败/0 跳过（W0/W1/W2/W3 内容 + core/rules） |
| `npm run v8:lint` | exit 0；seat packs **20/20 有效**（必做 19/19 + 可选 asante）、0 缺失/0 无效；W1 13/13 区包、78/78 格、共享库 36/17、正反例通过 |
| `npm run v8:coverage` | exit 0；seat/W1/canonical/共享库统计如实；覆盖配额缺口仍在 |
| `npm run v8:build` | exit 0，0 warnings；20/20 席纳入、0 skip；dist 4,158.3 KB |
| `node v8/src/ui/smoke.mjs` | **134/134**；console/pageerror/warning 0；界面禁词 0；政策采纳闭环通过 |
| 旧 v5 `tests/*.test.mjs` | 53/53 通过；旧 tests 未改 |
| 根 `index.html` | 未变：804,719 bytes，2026-12-30 18:21:02，sha256 前缀 `c515a8acb8a7e12b` |

## 3. W3 未完成 / 不可宣称

1. **仍非完整游戏/交付**：20/120 席；W3 12 新席覆盖 12 个文明/政体，但仍有 100 席（含 64 主名单剩 44 席与 56 同批）未写；多年入局年变体（唐—宋只用 960、明清 1368、罗马 -509、拜占庭 330、奥斯曼 1299、荷兰 1581、明治 1868；未做 618/1644/晚清/1713 等）未做；W4+ 继续。
2. **共享库只种子**：36 traditions/17 formation；政策/知识/事件/行动者/H 全量与 700–1000 传统未写；W3 新席多数 pack 内自带 traditions（未引用共享库）。
3. **规则不完整**：缺 AI 同规则/LOD 运行与他席迁移、事件与重要节点、自动失败/崩解、完整史评文本/史料（silences/recorded_by 未进 state）、完整六环语义、平衡/校准；继任世界不重置 v1 仅同参数+continuation 元数据；政策可行模板无 execution 块→新政策自身未执行；占位系数未校准；不可称规则已验证。
4. **界面不完整**：目标解释/偏离、史评/退席、继任/换席、撤销政策未接；无完整落笔/决策循环/世界志；仅 20 席可进入部分；W3 界面是工程态。
5. **来源/覆盖缺口**：来源为 writers 自报，未逐条 URL/页码核验；4 审核区席位占比 <10%；OZ-02/OZ-06 非国家类席缺；AI 仅 lite/继任证据待 W4；估算/示意数值待 W6；`initial_current_refs` 入口 active 语义需 W4 engine 统一；packProfile 术语门控容错需 W6 史学复核。
6. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W6 QA 都未做；W3 政策 smoke 只验证 byzantium 一条（其他 15 席无可行模板）；不可宣称可玩完整。

## 4. 下一批（W4+）

W4：继续全量 120 席（剩余 100 席按大区/类型分批，含同批 56 席）；补多入局年变体；共享库全量扩展（政策/知识/事件/行动者/H/traditions/formation）；给可行政策模板补 execution 块；AI 世界/他席迁移/事件节点；目标/结局/继任 UI。W5：20 世纪包、体系包、装备/网络；W6：全面 QA/实测/完整玩法/外部史料校验/覆盖配额修复。**绝不退回 C′五文明/切片/原型。**
