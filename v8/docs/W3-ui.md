# W3 界面增量说明（v8.1 · 真实政策决策闭环）

> 状态：**W3 工程批次的界面增量**，不是完整游戏、不是可玩交付/原型。W0–W2 的入口、壳、区域包、席位包、真实 state 账目与受控推进入口全部保留；本批在有真实 seat pack 的席位中加入**可玩政策决策闭环**：可议政策（仅可行项）→ 采纳（真实 API）→ 真实在行条款 → 资料·安排与在办 → 受控推进 → tickLog 执行/走样/后果。无内容/无可行项处保持诚实事实句或缺口占位，不摆灰按钮、不造假选项、不写推荐/最优/成功率。
> 写范围：`v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`v8/docs/W3-ui.md`。**未改** `v8/src/core/**`、`v8/src/content/**`（canonical / packs / 共享库）、旧 v5（根 `src/`、`index.html`、`tools/`、`tests/`）。任务：`tree=tree-41e304c394b06f95` / `task=w3-ui`。

## 1. 打开与构建

| 产物 | 说明 |
| --- | --- |
| `v8/dist/index.html` | 单文件离线壳（内联 JS+CSS；含 canonical、W1 区包、已落盘且校验通过的席位包 bundle、core/规则层 v3）。双击 `file://` 打开。 |
| `v8/dev.html` | 开发入口（`dist/styles.css` + 未压缩 `dist/dev.js`）。 |
| `v8/dist/build-info.json` | 构建信息；`seatPacks.present` 列出已纳入席位包（W2 8 + W3 12 落盘并通过 `validateSeatPack` 者），`skipped` 记未纳入原因。 |

```powershell
npm run v8:build            # = node v8/tools/build.mjs（从项目根）
node v8/src/ui/smoke.mjs    # 可选 Playwright 冒烟（截图/JSON 在 temp/v8-ui-dev/）
```

构建逻辑与 W2 一致、未改：扫描 `v8/src/content/packs/seats/seat.*.js` → 加载共享库 `lib/registry.js`+`traditions`/`formation` → `validateSeatPack(pkg,{seatId,libTraditions,libFormation})` 准入 → `buildSeatBundle(...)` 生成展平 bundle 内嵌 `src/ui/seat-packs.generated.js` → 坏的/未落盘的跳过并记 `skipped`。W3 新席位包落盘后重新构建即自动纳入（界面代码无需改动）；`buildSeatBundle` 已输出 `flows`/`currentCandidates`（非空时），引擎 W3 的 flow/phi 阶段可直接消费。

## 2. 可玩动作：可议政策 → 采纳（`#w3-policies`）

组件：`v8/src/ui/policy-views.js`（视图/动作）+ `v8/src/ui/policy-adapter.js`（只读评估 + 真实调用适配）。位置：**局面** `#w3-policies` 面板（常驻快捷入口“可议政策 · W3 · 采纳 →”滚动到此处）；**资料·安排与在办**页内同一组件（在办页可直接采纳并看结果/条款）。

### 2.1 只列可行项（数据来源真实、按引擎优先级）
1) 首选内核 W3 `policyFeasibilityReport(state)`：`available`（仅 ok:true 且未在行、未结束）、`blocked`（仅用于**计数与原因分布事实句**，不展示名称/不摆按钮）、`alreadyInForce`、`ended`。评估来源显示为“内核 policyFeasibilityReport”。
2) 回退内核 `listAvailablePolicyProposals(state)`（数组）；再回退本地逐个 `evaluatePolicyFeasibility(state, template)`（遍历 `state.policyTemplates`）。异常/未解析条件不抛出，按不可行计数（`condition_unresolved`）。
3) 适配层另做“已在行”过滤：`state.policies.clauses` 中 `status==='in_force'` 且 `policyRef/templateRef === templateId`（或 `clauseId === clause.<id>`）的模板不再列为可议（归入“已在行”，在安排/在办显示真实条款）。
4) 面板顶部事实行：`state.policyTemplates 共 N 个：已在行 X 个 · 当前可行（可议）M 个 · 当前不可行（未列出）B 个。评估来源：…`（有异常时显示回退原因）。

### 2.2 每个可行项的展示（只显示真实有值的字段，中文中性）
名称、领域（domain 枚举中文映射，如 education→教育）、摘要（summary/description/gloss/notes，截断）、谁提出（proposed_by→actor 名称）、执行者（executors → actor 名称+id）、时延/期限（delays 的 years/note + execution.delayYears/durationYears）、条件（conditions）、适用（applies_if 的 regions/era_bands/years/facts/note）、场域/受理（forum_requirements → venue 名称+id）、潜在否决/阻力（vetoes 原文）、谁承担（payments.who_pays）、谁得利（who_benefits）、未计入（unaccounted）、执行块摘要（`execution.flows` 条数与单位摘要 / distortion / consequence / requires；**模板无 execution 时明确标 “模板未写 execution 执行块：采纳后在行，但执行阶段不会产生履行/走样记录”**）、若不做（if_no_action）、引擎提示（`advisories`：无法解析的场域/否决描述，不阻断也不当作已满足）。
- 每条一个 **“采纳此政策”** 按钮（`.policy-adopt-btn`，`data-template`、`data-execution`）；无“推荐/最优/成功率/正确”文案；不提供单独“提案”按钮（引擎 `takePolicyProposal` 内部 propose+adopt；回退两步 `proposePolicy → adoptPolicy`）。
- 内容字段容器标 `data-ui-scan="skip"`（内容层原文；数据层 lint 把关），界面文案仍按合并禁词表审计。

### 2.3 采纳动作与真实结果
`takePolicyAction(state, templateId)`：优先 `takePolicyProposal(state, {templateRef, templateId})`（内核 W3 便捷封装）；未提供时回退 `proposePolicy(state, {templateRef})` →（若 ok）`adoptPolicy(state, {proposalId})`。
- 结果全部真实显示在 `.policy-result`（`role=status`）：
  - 成功：`已采纳「名称」→ 在行条款 clause.<templateId>（提案 proposal.<...>）`；`already_in_force`：`「名称」已经在行（条款 …），未重复采纳`；
  - 失败：`未采纳「名称」（blocked/…）：原因`，原因中文映射保留原码：`not_applicable`→不适用于本席（地区/年代档/年份/当时事实不满足）；`condition_unmet:x`→条件未满足（x）；`forum_unmet:x`→场域/受理条件未满足（x）；`vetoed:x`→被否决/阻力生效（x）；`condition_unresolved`→条件未解析；`invalid` 显示 code/message；`not_available`（如席位已结束）显示引擎 message/reason。
- 采纳/失败后都立即 `serializeGame` 存回会话 localStorage（引擎在失败时也可能记 blocked 计数/提案），`rerender()` 重绘；被采纳项在重绘后从可议列表消失（已在行）。
- 在行条款字段（引擎）：`clauseId, status:'in_force', policyRef, templateRef, adoptedYear, enactedYear, proposalId, execution, executors, proposedBy, forum, payments, delays, distortion_directions, program_refs, conditions, evidence_refs, history[]`。资料·安排与在办“在行政策条款”列表显示 `clauseId — policyRef：status：in_force · executors：… · enactedYear：…` 等真实字段；另列“提案记录（policyProposals）”真实状态（proposed/adopted/blocked/rejected）。

### 2.4 无可行项 / 无内容 / 已结束（诚实占位）
- 无 state：`内核未创建 state：政策决策不可用 / W3 不可用`（无按钮）。
- 无 `state.meta.content`（无席位包）：`本席未载入 W2/W3 席位包：没有可评估的政策模板 / W3 缺口`（无按钮；保持 W1 规则空阶段 + W0 占位）。
- 有内容但 `state.policyTemplates` 为空：`本席席位包未提供政策模板（state.policyTemplates 为空）；没有可议政策。`（无按钮）。
- 有模板但无可行项：事实句 `当前没有可议政策：X 个模板已在行，B 个模板不满足当前可行性（原因分布：…）。未列出的模板不提供操作项，也没有灰色按钮。`（**不列不可行模板名/不摆灰按钮**；如秦汉 -221：`policy.qinhan.junxian`/`bianhu` 已在行、`yantie` not_applicable → 0 可提，显示事实句，并在在办页显示 2 条真实在行条款）。
- `state.ending.declared`（席位已结束）：显示事实句“席位已结束（state.ending.declared）：不再提供新的政策采纳”，按钮 `disabled`；引擎 `takePolicyProposal` 也会返回 `not_available`。
- 资料·安排与在办不再批量列 `policyTemplates`（不可行模板不列）；只列在行条款 + 提案记录 + 可议政策（可行项）+ W1 规则账目。

## 3. 采纳后的推进与回账（复用 W1 受控推进）

- 采纳后仍在局面 `#w1-rules` 使用 **“推进一年（W1 工程验证）” / “推进一拍（W1 工程验证）”**（`enableRules(state)` + `advanceYear/advancePeriod`）：tickLog 会显示真实 `execution`（`clause.<…> unfulfilled(…)` / `fulfilled` / `distorted`）、`flow`、`phi`、`goal_check`、`period_settlement` 等记录；`state.outcomes` 新增 H 后果在 W2 账目/规则账目“后果（H）”列出；`state.policies.clauses` 状态（in_force/expired/revoked）与 `state.obligations` 状态真实更新。
- 采纳≠成功：执行者/条件不满足 → `unfulfilled`；走样 → `distorted`（并产生 H）；模板无 execution 块 → 在行但没有履行/走样记录（界面已在条目与结果条标注）。
- 刷新后 `loadGame` 恢复含 `policyProposals`/`policies.clauses`/`ending` 的 state，推进前 `enableRules(state)` 即可；smoke 断言刷新后在办页仍含已采纳条款。

## 4. 未接（W3 可选 / 后续批次）

- 目标解释/偏离/重派：引擎 `listGoalActions / interpretGoalAction / deviateGoalAction` 已落盘，本批 UI **未接**（不显示假按钮；仍显示资料·执政目标真实 claims 只读账目）。
- 史评/退席/结局：`evaluateHistory / retireSeat / declareEnding` 已落盘，本批 UI **未接**。
- 继任/换席：`listSuccessorOptions / succeedTo / changeSeat` 已落盘，本批 UI **未接**（不把工作图谱写成必然；不给“任意跳”）。
- 撤销在行政策（`revokePolicy`）：未接；未提供“提案但不采纳”的单独按钮。
- 完整玩法操作（落笔/结束本期/静观/节点/AI 世界/完整六环）：未做（W4+）；W3 不是完整游戏。

## 5. 验证记录（2026-12-31，本机 Node v24.14.0 / esbuild 0.28.2 / Playwright 1.63.0-alpha）

**最终构建**（2026-12-31 12:00 本机；`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 大区 / 54 次区域 / 6 档 / 10 段 / 14 网络 / 3 模式 / 78 格；W1 区域包 13/13；**席位包纳入 20 席**（W2 8 + W3 12：`tang-song`、`ming-qing`、`tokugawa`、`mughal`、`rome`、`byzantium`、`iroquois`、`aztec`、`tonga`、`ottoman`、`dutch-republic`、`meiji`；`skipped=0`，未纳入 0 个文件）；`dist/index.html` **4158.3 KB**（单文件离线）、`dist/dev.js` 4566.6 KB、`dist/styles.css` 40.7 KB。
> 20 席清单（build-info 同）：`inca`、`aboriginal-australia`、`ming-qing`、`qin-han`、`tang-song`、`byzantium`、`dutch-republic`、`prussia-germany`、`rome`、`mongol-empire`、`aztec`、`iroquois`、`joseon`、`meiji`、`tokugawa`、`tonga`、`mughal`、`asante`、`ottoman`、`umayyad-abbasid`。
> 构建过程留档：`meiji.js` 刚落盘时曾因读到写入中的半成品（语法错误）被构建跳过（界面标 W2 缺口、不拖垮构建）；writer 写完后重建，**20/20 纳入、`skipped=0`**。

- `node --check`：`src/ui` 22 个 `.js` 全部通过。
- `node v8/src/ui/smoke.mjs`：**134/134 断言通过；console error = 0；pageerror = 0；console warning = 0；界面禁词 = 0**。
  - W1（75 项）与 W2（真实 seat 卡片/进入/推进/刷新等）断言全部保留通过。
  - **W3 新增断言**（按当前构建真实可行项动态选择）：
    - 逐个进入已纳入的 20 个席位包，记录各自可议项数；无可行项席位断言 `#w3-policies` 显示“没有可议政策”事实句、`.policy-adopt-btn` 数量为 0（无灰按钮/假选项）。
    - 找到首个有可行项的席位（优先选带 `execution` 块的可行项；当前构建无此类，取第一个可行席）：可议项数 ≥1 且每项都有“采纳此政策”按钮；条目显示真实“领域/执行者/条件/承担者…”。
    - 采纳：点击“采纳此政策”→ `.policy-result` 显示 **已采纳「…」→ 在行条款 clause.<…>**（真实 `takePolicyProposal` 返回 `status:'adopted'`）；采纳后该项从可议列表消失。
    - 资料·安排与在办：`在行政策条款` 含刚采纳的 `clause.<…>`（真实 `state.policies.clauses`）。
    - 推进：**当前构建所有可行模板均未带 execution 块**，故按 no-execution 分支断言：连续推进 5 年后 tickLog 出现真实 `年度 tick`/`phi`/`execution` 记录（来自该席其它在行条款/义务/思潮），且该无执行块条款不产生执行记录（界面已诚实标注“模板未写 execution 执行块…不产生履行/走样记录”）；若未来构建出现带 execution 的可行项，smoke 会优先选它并断言 tickLog 出现该新条款的执行记录。
    - 刷新：在办页仍含已采纳条款（本地存档恢复 `policyProposals`/`policies.clauses`）。
- **实测结果**（12:00 构建，20 席包；Node 侧只读扫描 `listAvailablePolicyProposals` 与浏览器一致，20/20 包 `validateSeatPack ok`）：
  - 有可行项的席：**byzantium 1 项**（`policy.byzantium.church_privileges`）、**dutch-republic 2 项**（`policy.dutch.toleration`、`policy.dutch.reformed-church`）、**rome 1 项**（`policy.rome.nexum_relief`）、**joseon 1 项**（`policy.joseon.civil-exam`）、**tokugawa 1 项**（`policy.tokugawa.bakufu`）；其余 15 席当前 0 可提（如秦汉 -221：`policy.qinhan.junxian`/`bianhu` 已在行、`yantie` not_applicable → 0 可提，显示事实句与 2 条真实在行条款）。当前可行模板均未带 `execution` 块（`hasExecution=false`）。
  - smoke 选中 **byzantium**：`policy.byzantium.church_privileges`（Privilegia ecclēsiae：教会特权/教士豁免/教产）→ 采纳 **adopted**、在行条款 `clause.policy.byzantium.church_privileges`；该项从可议列表消失（1→0）；资料·安排与在办含该 clause；刷新后在办页仍含该 clause（持久化）；连续推进 5 年 tickLog 真实出现 `phi`/`execution`/`year` 等记录（来自该席其它在行条款/义务/思潮）；因该模板无 execution 块 → 无其自身执行记录（界面诚实标注）。
  - 前几轮构建同样通过：18 席时 smoke 选中 dutch-republic `policy.dutch.toleration` → `clause.policy.dutch.toleration`（推进 5 年 tickLog 见 `current.dutch.remonstrant blocked(...)`、`clause.dutch.provincial-consent fulfilled`、`obligation.dutch.provincial-quota fulfilled` 等）；10 席时选中 joseon `policy.joseon.civil-exam` → `clause.policy.joseon.civil-exam`、`proposal.policy.joseon.civil-exam.1`。可行项随包/规则落盘动态变化，界面与 smoke 不写死。
  - **未出现带 execution 的可行模板**：因此“采纳→推进→该新条款自身执行记录”的强断言在本轮构建中不触发（smoke 已按 no-execution 分支断言并记录；若后续内容更新使可行模板带 `execution`，smoke 会自动优先选它并断言 tickLog 出现该新 clauseId 的执行记录）。
- 截图/JSON：`temp/v8-ui-dev/14-w3-policies-before.png`、`14b-w3-arrangements.png`、`14c-w3-policies-after-advance.png`、`smoke-result.json`（`info.w3` 记录逐席 `options/buttons/withExecution`、picked、result、arrangement、tick 命中、刷新恢复）。
- 降级（core 缺失）：沿用 W1/W2 的 `temp/v8-ui-dev/w1shimtest` 复跑（W2 UI 已验；W3 面板在无 state 时显示“内核未创建 state：政策决策不可用 / W3 不可用”，无按钮、console 0）。
- 未运行：旧 v5 QA（按要求）、5 人实测、性能/史料核验（不属本批）。

## 6. 已知限制 / 说明

- **可行项是真实评估结果**：当前多数席包（秦汉、印加、澳原住民、阿拔斯、普鲁士、蒙古、阿散蒂、唐—宋、易洛魁、莫卧儿等）可用政策为 0——原因是模板已在行/条件未满足/不适用/场域未满足（如秦汉 `junxian`/`bianhu` 已在行、`yantie` 在 -221 不适用）。界面如实显示事实句，不为了“有按钮”而放宽可行性或编造选项。随着 writers 落盘新 W3 包（含带 execution 的可提模板）与内容更新，重建后会自动出现对应可行项与采纳按钮、smoke 也会自动优先验证带执行块的采纳→推进→执行记录。
- **无 execution 块的模板**：采纳后条款在行，但执行阶段不产生履行/走样记录（`takePolicyProposal` 不带执行块）；界面在条目、结果条与规则账目里均如实说明；不是“假成功”。
- **采纳失败/ blocked**：引擎在采纳年重新评估；若条件变化，`takePolicyProposal` 返回 `blocked` + reasons，界面显示中文原因并保留在 `.policy-result`；不会把失败显示为成功。
- **不可行模板不展示**：不列名称、不摆灰按钮、不标“未解锁”；只给计数与原因分布事实句（引擎 `policyFeasibilityReport.blocked` 仅用于计数/原因）。
- **单文件体积**：随席位包内嵌增大（W3 20 席后约 3 MB 量级；离线本地可接受）；未做按需加载。
- **内容层否定清单**：W1/W2 说明的 `forbiddenConcepts`/`must_not_collapse` 等否定清单词仍由数据层 lint 把关；界面以 `data-ui-scan="skip"` 标为内容层正文，不做界面词表扫描；整页 grep 需认可内容层否定清单例外。
- **W2-ui.md** 保留为 W2 时点快照（当时 8 席、W3 面板/文件计数未含）；W3 增量以本文件为准。W0/W1 文档同为历史快照。

## 7. 最终构建与文件地图

- **最终构建**（2026-12-31 12:00 本机，`npm run v8:build`，以 `v8/dist/build-info.json` 为准）：exit 0、**0 warnings**；canonical 120 席 / 13 操作区 / 9 大区 / 54 次区域 / 6 档 / 10 段 / 14 网络 / 3 模式 / 78 格；W1 区域包 13/13；**席位包纳入 20 席**（W2 8 + W3 12；`skipped=0`）；`dist/index.html` 4158.3 KB、`dist/dev.js` 4566.6 KB、`dist/styles.css` 40.7 KB；smoke **134/134**、console error/pageerror/warning/界面禁词均 0。

| 文件 | 作用 |
| --- | --- |
| `src/ui/policy-adapter.js`（新） | W3 只读评估 + 采纳适配：`listPolicyOptions`（优先 `policyFeasibilityReport` → `listAvailablePolicyProposals` → 本地 `evaluatePolicyFeasibility`；已行过滤；计数与原因分布）、`evaluateTemplateFeasibility`、`inForceClauseFor`、`takePolicyAction`（`takePolicyProposal` 或 `proposePolicy→adoptPolicy`）、`takeResultText`、`reasonText/reasonsText/domainLabel` |
| `src/ui/policy-views.js`（新） | `renderW3PolicyPanel({seat,session,ui,rerender,compact})`：`#w3-policies` 面板（事实行、可行项卡片、采纳按钮、真实结果条、无可行项/无内容/已结束占位、未接说明） |
| `src/ui/engine-adapter.js` | 新增 `engineApi()`：合并后的内核导出（供 policy-adapter 只读调用 W3 新 API；未导出即 undefined） |
| `src/ui/views/shell.js` | 局面新增 `#w3-policies`（快捷入口“可议政策”）；资料·安排与在办加入同一政策面板（`renderArchive` 增传 session/ui/rerender）；`stateArrangementsBlock` 不再批量列不可行模板，改列“提案记录”；接入状态增 W3 政策决策行；页脚/摘要更新为 W0–W3 |
| `src/ui/state-views.js` | `SPECS.policyProposals`；安排与在办：政策模板列表 → 提案记录（不可行模板不列） |
| `src/ui/main.js` | 页脚改为 W0–W3 说明；席位包计数改为“W2 试点 + W3 批次” |
| `src/ui/styles.css` | 政策面板/条目/字段网格/结果条/空事实句/按钮小号样式（含 760 响应式）；quick-links 自适应列 |
| `src/ui/smoke.mjs` | 新增 W3 政策闭环断言（逐席找可行项、无可行项事实句无按钮、条目字段、采纳结果/在行条款/条款从可议消失、在办含条款、推进 tickLog、刷新恢复） |
| `src/ui/seat-adapter.js` / `seat-packs.generated.js` / `tools/build.mjs` | 沿用 W2 机制；`OBJ_KEYS` 已含 `flows`/`currentCandidates`（data-dev `buildSeatBundle` 输出时自动带出）；构建自动纳入新落盘席位包（W3 12 席落盘后无需改代码） |
