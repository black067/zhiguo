# W1 集成验收记录（2026-12-31）

> **W1 是完整游戏的内容/规则工程批次，不是产品交付、不是切片/原型。** 完整游戏仍远未完成；旧 v5 仍可玩且未改动。本记录只证明 W1 已落盘并实跑通过的范围。

## 1. W1 交付

### A. 区域包（13/13，78 个年代格）

- `v8/src/content/packs/areas/oz-01.js … oz-13.js`：13 个操作区各 6 个年代档（B0–B5），共 **78 格**，与 canonical COVERAGE 逐格对齐（**60● 可玩入口 / 18○ 完整 AI·世界·复合内容**），每格含 summary / activeConditions / forbiddenConcepts / positiveExamples≥2 / composite / transitionConditions / sources；每区 overview / sources / networkNodeRefs / networkLinks / coverageNote / gaps。
- 内容：13 区全部覆盖；真实历史为主干，史料稀薄/争议处明确 composite 据证与复合；石器/古代格写当时观念（祖先/互惠/神圣秩序/礼/天命/法/宗教等），不写“自由主义在石器时代”；B4/B5 按时代条件出现并写出现条件与翻译链；无固定思潮家族/支持度/0–5/通用量表；反欧洲中心、反阶段论、反刻板；1900–1914 未覆盖段不冒充 B5 已发生。
- 体量：约 **99,468 个汉字**（13 包 JS 合计，按汉字字符计）；各区约 6.5k–8.5k 汉字。
- 内容契约/复核：`v8/docs/W1-CONTENT.md`（w1-area-pack-v1，§10 周区复核）；`v8/content-examples/area-pack.example.js`（OZ-00 虚构规范例，不入 canonical）。13/13 有效、78/78 对账、逐包 **0 error 0 warning**；`lint-content --require-areas` exit 0；`coverage --strict-areas` exit 0。70 条区包自报研究缺口为 writers 诚实记录，不是错误。
- 覆盖/配额缺口（名单冻结、未擅改）：审核大区席位占比 <10%：东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%；OZ-02/OZ-06 无非国家类席；`non-europe-internal` 等 canonical 无字段的项仍缺数据。18 个 ○ 格已有完整内容（不是占位/未解锁）。

### B. AI 实体与继任图谱（canonical 补全）

- `v8/src/content/canonical/ai-entities.js`：**72 个 AI-only/世界体系实体**（60–80 带内；小王国/汗国/土邦/公国/修会领 28、部落联盟 13、商团/教团/公司/海盗/商队 10、同盟/商业共和国/海商 6、小城邦/港市 5、宗教/学术网络 4、游群/园艺/渔猎 3、逃奴/移民/边疆 3）；13 区全覆盖，多区挂靠（如金帐 OZ-03+07、阿曼—桑给巴尔 OZ-06+08、粟特 OZ-03+06+01）；不只是原住民/非国家/殖民地；每条含 id/名称/类别/政体类型/起止年/定位/网络/关系/复合标注/证据空位；**lite 层**，无逐实体 F/R/I/G/A 初值与档案。
- `v8/src/content/canonical/successor-edges.js`：**480 条**继任/换席边（450–600 带内；**120/120 席各 4 条**，3–6 带内）；kind：other_seat_conditional 190、ai_transition 157、conquest 44、colonial_transition 35、succession 31、dynastic_change 6、revolution 6、decolonization 6、partition 5；每条 from/to、kind、certainty、evidenceStatus、conditions[]（暂空）、evidence[]（暂空）、sourceConfidence:null、status:'w1_working'；非同区/邻近/历史条件路径不自由跨文明跳；条件性/复合/待考明示。W4 核定证据/条件/权重。
- `validateCanonical()` ok=true；SEATS/COVERAGE/54/14/120（64+56）/60●18○ 等冻结数字未改；coverage AI/继任缺数据警告变实际通过（72/480）。`v8/docs/W1-canonical.md` 记录字段/口径/未做。

### C. 内容运行时与 schema（W1 数据层）

- `v8/src/content/packs/{manifest,area-pack,area-loader,registry,runtime,index}.js`；`packs/seats/index.js`、`packs/dossiers/index.js`（空骨架）。接口：`AREA_PACKS`、`AREA_PACK_LOAD`、`AREA_PACK_REPORTS`、`getAreaPack`、`getAreaCells`、`getAreaCell`、`getAreaPackReport`、`getAreaCoverageReport`、`validateAreaPack`、`loadAreaPacks`、`buildAreaRegistry`、`cellToAreaEra`、`packToAreaEras`、`createContentRuntime`、`defaultContentRuntime`、`createSeatContentLoader` 等；`rt.loadSeatContent(seatId, entryYear?)` 返回 ok/missing/invalid + bundle（W1 真实席位内容为空→missing，不造假）；engine 已接 `setContentLoader`/`initializeFromContent`。
- schema 扩展：production_fact、knowledge_item、region_cell、venue、network_node、network_edge、world_process、area_era；W1 C 类命名收紧（title/正例 name 出现帝国/封建/宗教/革命/阶级等→E-ANACHRON-009 error，叙述文字允许历史使用）。`E-PACK-*`/`E-ANACHRON-*`/`E-QUANT-*` 等；区包校验逐格对 canonical COVERAGE、years、6 格齐、必填文案/正例/复合/来源、反时代错置/禁词（否定式编辑说明与 forbiddenConcepts/gaps/notes 不扫）。未通过给可读错误、不静默吞。
- `v8/tests/content-runtime*.test.mjs`（25 项 W1 内容测试）；`v8/docs/W1-data.md`。
- W1 缺口：`networkLinks`/`networkNodeRefs.id` 尚未校 canonical NET id（W2）；`non-europe-internal` 缺字段；W1 真实 seat/dossier 文件为空；区域包禁词是启发式防线，不代替史料审校。

### D. 六环规则 v1（W1 内核）

- 新增 `v8/src/core/rules/{index,config,conditions,execution,settlement,currents,content,engine}.js`；`core/index.js` 加导出；`core/state.js` 的 `createGame/createGameAsync` 接受 `content`；`core/tick.js` 修复 `registerTickHooks({k:null})` 移除钩子的 W0 小 bug（供 disableRules）。
- 已实现：  
  1) `initializeFromContent(state, content)`：接受 bundle/数组/data runtime 的 `bundle`，填 actors/relations/institutions/venues/channels/traditions/currents/programs/goalClusters/policyTemplates/policies.clauses/obligations/outcomes/facts/registers/regions/events/networks/conditions；dossier 引用缺对象只记 warning；空/ok:false 保持 W0。`createGameAsync({content})` 支持对象/Promise/函数/'auto'（`setContentLoader` 接 data runtime）。  
  2) `enableRules()/disableRules()` 注册/移除 execution + periodSettlement；`runExecutionStage`：executor/requires/delayYears/durationYears|endYear/flows（带单位领域量）/distortion（flowFactor+H）/consequence；clause in_force→expired；obligation active→delinquent→defaulted/expired；违规 H 经 `emit_consequence` 进 `outcomes.h.N`；写入 tickLog/counters.rules。  
  3) `runPeriodSettlementStage`：relation 的 `settlement.rates{extraction,incentive,coercion}` 或 internal_only_quantities role；通用占位系数 `delta=pool*(kI*incentive*(1-extraction)-kC*coercion)`（可 ruleConfig 覆盖，非固定制度 buff）；每拍唯一结算、写 lastSettlement/tickLog。  
  4) `canGenerateCurrent/spawnCurrent/activateCurrent`（appears_if/cannot_if/证据/emic 名校验；未过闸只记 blocked）；`linkProgramToGoal/generateGoalClaimsFromProgram/interpretGoal/deviateGoal`。
- W0 行为无 content 时不变；`v8/tests/rules.test.mjs` **11 项**；core+rules **33/33**；全量 118/118。`v8/docs/W1-engine.md`。
- **W1 是规则骨架/占位系数，不是完整六环**：未实现 F 生产函数、I 完整生成语法/合法性、G 每拍检验与改派代价、P 四型全规则、E 事件/节点、AI/LOD 同规则、时代切换、人口迁移/网络传播、继任与史评；系数未校准；真实席包未落盘→content 走 W0 分支。

### E. 界面 W1 增量

- `v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`；`v8/docs/W1-ui.md`。
- 年代画卷 `#region-cells` 13 区可展开：真实 summary/activeConditions/positiveExamples/forbiddenConcepts/composite/sources；○ 格只写“无起始席·AI/复合内容”，缺包标 W1 缺口；资料·世情/沿革显示本席区域处境。局面 `#w1-rules` 与安排/在办显示真实 state 账目；受控“推进一年/推进一拍（W1 工程验证）”——实测 1861→1862→1865，tickLog 1→5，刷新保留；无内容时只走时钟/空阶段，不造结果；API 缺无按钮。
- `dist/index.html` 单文件离线约 897KB；`v8:build` 0 warnings；UI smoke **75/75**（console error 0、pageerror 0、界面禁词 0；含窄屏/dev）。`forbiddenConcepts` 为否定清单，含“文明等级/自由主义”等词，属于反例说明，不应当作正向宣传/禁词；整页 grep 若命中需按语境识别。
- 未做：AI/继任呈现、落笔/静观/完整玩法、安排单/回应/世界志、完整六环内容；W1 界面仍是工程态。

## 2. 实跑验收（2026-12-31）

| 命令 | 结果 |
|---|---|
| `npm run v8:test` | **118/118 通过**（W0 60 内容 + W1 25 内容 + core 22 + rules 11），0 失败/0 跳过 |
| `npm run v8:lint` | exit 0；13/13 区包有效、78/78 对账、逐包 0 error 0 warning；canonical 硬结构 PASS；正例/反例通过；70 条声明缺口 |
| `npm run v8:coverage` | exit 0；AI 72、继任 480 通过；覆盖对账 78/78（60●18○）；配额缺口如实列出 |
| `npm run v8:build` | exit 0，0 warnings；13/13 区包入包；dist 约 897KB |
| `node v8/src/ui/smoke.mjs` | 75/75，console errors=0，page errors=0，界面禁词 0 |
| 旧 v5 `tests/*.test.mjs` | **53/53 通过**；旧 tests 文件未改 |
| 根 `index.html` | 不变：804,719 bytes，2026-12-30 18:21:02，sha256 前缀 `c515a8acb8a7e12b` |

## 3. W1 未完成 / 不可宣称

1. **不是完整游戏**：没有可玩完整循环；区域包只是背景/年代条件；没有 120 席 dossier/seat 内容，没有共享库（政策/知识/事件/传统/行动者/H）、AI 实体档案、20 世纪包、接续证据/条件/权重。
2. **六环规则不完整**：规则 v1 仅内容初始化、执行/义务/结算/思潮目标接口骨架；无 F/I/G/P 全环、AI、节点、事件、继任、史评、校准。
3. **W1 覆盖缺口**：AI/继任为 lite/working 数据（证据待 W4）；4 审核区席位占比 <10%；OZ-02/OZ-06 无国家类席；`non-europe-internal` 等字段缺；每席 9–12k 字 dossier 远未写。
4. **未运行/未验**：A 版 harness、性能/存档压力、5 人实测、全量史料外部核验、W6 QA 全未做；来源为 writers 自报书目（真实可查但尚未逐条核对 URL/页码）。
5. **不得以 W1 为交付/第一版/原型**；旧 v5 仍是当前可玩成品。

## 4. 下一批（W2+）

W2 共享库：政策模板（约 140，14 领域）、知识（400–500）、事件（250–350）、传统（700–1000）、形成语法、行动者/场域、H 后果模板；可先做骨干子集并扩展。W3 dossier（50–80）与席内容（120）分批；W4 席位初始状态与继任证据/条件/权重；W5 体系包/14 网络/20 世纪扩展；W6 全面 QA/性能/实测/完整界面。内核继续补 F/I/G/P 全规则、AI 同规则、事件/节点、继任/史评。绝不退回 C′五文明/切片/原型。
