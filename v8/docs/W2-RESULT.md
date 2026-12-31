# W2 集成验收记录（2026-12-31）

> **W2 是完整游戏的内容/规则试点批次，不是产品交付、不是切片/原型。** 8 个试点席位只是第一批内容工程样本；完整 120 席、共享库全量、AI/事件/完整玩法仍未完成。旧 v5 仍可玩且根 index 未改。

## 1. W2 交付

### A. 试点席位包（8 个：7 必选 + 1 可选）

路径 `v8/src/content/packs/seats/seat.*.js`，每个 `SEAT_PACK = {seat, dossier, objects}`（ESM）；均按 `validateSeatPack` 校验 0 error/0 warning，`loadSeatContent` ok，`createGameAsync({content})` → `enableRules` → `advance` 实跑通过（含秦汉、蒙古、朝鲜、阿拔斯、普鲁士、印加、澳原住民、阿散蒂）。

| 席位 | 入局年 | 类型/档 | 关键内容 | 汉字量 |
| --- | --- | --- | --- | --- |
| 秦汉（exemplar） | 前221 | 官僚帝国/B2 | 编户齐民、郡县、小农、盐铁（汉武模板）、儒法官僚、豪强、匈奴；6 actors/3 relations/3 institutions/4 traditions/3 currents/3 programs/1 goal/3 policyTemplates/2 in-force clauses/1 obligation/1 H/6 facts/4 registers | 16,800 |
| 蒙古帝国 | 1206 | 游牧—征服/B3 | 千户、怯薛、驿站、多民多宗教、被征服农耕区；6/4/4/4/3/3/1 goal/3 templates/2 clauses/1 obligation/3 outcomes/11 facts/4 registers | 21,683 |
| 朝鲜王朝 | 1392 | 两班—奴婢/B3 | 科田法在行、科举/乡约/大同法模板、性理/实学/斥邪条件化、士祸/外患；7/4/4/4/5/5/1/4 templates/1 clause/1 obligation/3 outcomes/12 facts | 28,663 |
| 倭马亚—阿拔斯（用阿拔斯 750） | 750 | 哈里发帝国/B3 | 迪万/地税 kharaj/吉兹亚 jizya/伊克塔/乌里玛—卡迪/苏菲/穆尔太齐赖/翻译运动/呼罗珊军伍/迪米；7 actors/4 relations/4 traditions/4 currents/4 programs/2 goals/2 templates/2 clauses/2 obligations/2 H/5 facts | 27,897 |
| 普鲁士—德意志（1871 帝国） | 1871 | 工业—民族国家/B5 | 容克庄园、鲁尔煤铁/铁路、关税同盟统一市场、帝国议会/政党/工会、文化斗争、反社会党人法、1883–89 社保为条件化未来义务、殖民/海军/反犹/被排除群体；6/3/4/3/4/5/4/2 goals/3 templates/1 clause/1 obligation/2 H/6 facts | 52,492 |
| 印加 | 1438 | 安第斯农业帝国/B3 | 艾柳/米塔/太阳田/仓储/驿道/库拉卡/mitima；非“社会主义/极权”；5/4/4/4/4/2/2/1 goal/3 templates/2 clauses/2 obligations/2 H/7 facts | 21,360 |
| 澳大利亚原住民 | 前10000 | 亲属—非国家/B0 | 多语言群体、梦创/歌线/土地义务、火耕争议（Dark Emu 双方）、分享/仪式；无税/官僚/货币，用亲属/仪式/生态量；1788/Mabo 只作后史；4/3/3/4/4/2/2/1/2 templates/2 clauses/2 obligations/2 H/5 facts | 19,798 |
| 阿散蒂（可选） | 1700 | 属邦王国/B4 | 金凳/王母/母系 abusua/酋长会议/祭司/属邦贡赋/火器—金粉—奴隶商路，暴力/受害者权能并写；4/3/3/3/3/2/2/1/2 templates/2 clauses/2 obligations/2 H/4 facts | 18,595 |

- 合计约 **207,288 个汉字**（席位包 JS 中汉字字符数；高于设计每席 9–12k 的工作估计，W3 将控制规模/复用，不要求剩余席同字数）。
- 内容复核：`W2-CONTENT.md` §9。真实为主+复合标注；不写固定加成/支持度/0–5；反刻板（蒙古非野蛮/朝鲜非儒家专制/阿拔斯非铁板/印加非社会主义或极权/澳原住民非原始无政治/阿散蒂非部落/普鲁士非单一现代化）；史料来源为 writers 自报（真实可查书目/一手材料，未编造 URL），**未逐条外部核验（留 W6）**；人口/岁入/煤产/火耕/份额等为估算/示意并已标注。
- 未覆盖：120 席中只写 8 席（7 必选+1 可选）；可选明治日本、莫卧儿未写（W3）；多入局年只做一版（阿拔斯用 750 不用 661；普鲁士用 1871 不用 1713；澳原住民只写 B0 深时；W3+ 多年变体）；人物/组织细节留 W3+；无 AI 实体档案深化。

### B. 共享库种子（W2 共享库）

- `v8/src/content/lib/traditions/index.js`（+ east-asia/asia-africa-oceania/europe-americas 分文件）：**36 条 tradition**（长期思想资源；东亚/内亚 12、南亚 4、东南亚 1、西亚—北非 5、欧洲 7、非洲 2、美洲 3、大洋洲 2；含祖先/礼/天命/儒家/道家/法/理学/科举/神道/性理/腾格里/札撒/吠陀/dharma/沙门/巴克提/神王/fiqh/苏菲/falsafa/教会法/领主/骑士/公民共和/自然法/商人法/宗教改革/启蒙/中美洲宇宙观/ayni/wampum/梦创/mana—tapu 等）；每条含 emic、时代/区域、文本、语汇、载体/机构、status/重解、传播链、来源、误读、reachability、可用/不可用/反例。
- `v8/src/content/lib/formation/index.js`：**17 个 formation_schema**（B0→B5；条件生成、载体/机构/渠道、claim slots/naming policy、split/fuse/decline、反错置 guard、正例/partial/blocked 反例；含“奥斯曼城市≠公民共和/晚明印刷≠宗教改革/自然法≠现代人权/前现代不是民族主义”等）。
- 36 + 17 全部 `validateContent` 0 error/0 warning；`validateBag` ok；`validateLibRegistry` ok。W2 只是种子（非 700–1000 全量、非 current/program 库）；`linked_currents` 暂空；未逐页校勘原典；未接 conditionTable（未解析按不生成保守处理）。
- `v8/docs/W2-lib.md` 记录字段/条件键/表/边界。

### C. 内容运行时 v2（W2 数据层）

- 新增 `packs/seat-pack.js`（纯函数：`validateSeatPack`、`buildSeatBundle`、`normalizeSeatObjects`、`collectReferencedTraditionIds`）、`packs/seat-loader.js`、`packs/runtime.js` 扩充、`lib/{registry,loader,index}.js`；manifest 登 10 席试点映射 + 120 席文件约定。
- `validateSeatPack`：seat+dossier 用 `validateSeatPackage`；objects 逐对象 `validateContent`；引用闭合（悬空引用/E-PROGRAM/executor 必须是 pack 内 actor/未知键 warning 等）；policies 自动判模板/在行条款；`obligations` 宽松 schema；`registers` 归一；`buildSeatBundle` 展平给 engine 并并入被引用的 lib traditions。`loadSeatContent` 省略年用 pack 的 `seat.entry_year`；一包一年；缺包 status=missing，不造假。
- 共享库 API：`LIB_TRADITIONS`/`LIB_FORMATION`、`getTradition/getFormationSchema`、`validateLibRegistry` 等。
- schema 扩展：channel、policy_clause、obligation、register_entry；policy 增 execution/status/inForce/policyRef；goal_cluster 支持 claims[]；relation_instance 增 settlement。**口径调整**：已落盘内容包的术语门控为 provenance-only（早档现代范畴/预告/A 类仍报），W0 默认 validateContent/canGenerateCurrent/40 项审计不变；此调整需 W6 史学复核。
- `v8/tests/content-seat-pack.test.mjs`（15 项 W2 内容测试）+ 既有内容测试；`v8/docs/W2-data.md`。
- 仍缺：dossier 拆文件表为空；`relations_to_RGP` 非 id 只 warning；未注册 term 的 concept_refs 只 warning；多入局年变体 W3；可选 meiji/mughal 缺包；`non-europe-internal` 等 canonical 无字段缺口仍在；4 审核区席位占比 <10% 仍是冻结名单的覆盖缺口。

### D. 六环规则 v2（W2 内核）

- 新增 `v8/src/core/rules/{flow,phi,goals,policy}.js`，更新 `rules/{content,engine,config,index}.js`；`v8/tests/w2-rules.test.mjs`（9 项）；`v8/docs/W2-engine.md`。
- 已实现：  
  - 初始化：嵌套 `objects`、policies 混装拆分、flows、currentCandidates、registers 多形状；带 appears_if 的 current 未满足→latent，phi 逐年重试，不自动生成；  
  - **F flow**：`runFlowStage` 由内容 flowRules 做年度领域量流量（带单位/requires/startYear/endYear/valueFrom），写 tickLog；无 flows no-op+note，坏规则 skipped 不造值；  
  - **I phi**：`runPhiStage` 用 canGenerateCurrent/spawnCurrent 闸（emic/证据/appears_if/cannot_if/条件表/事实/谓词），未满足 blocked；latent 激活；`recordCurrentResponse` 写 acknowledgements（非支持度）；  
  - **G 目标**：期结算/代检查检验 criteria（条件名/谓词/{criterion,met}），推导 fulfilled/partially_fulfilled/broken；未解析保持原状；`setGoalTestState`/`reassignGoal`（program_refs 链、修订）；  
  - **P 政策**：`proposePolicy/adoptPolicy`（applies_if/conditions/forum_requirements/vetoes；blocked/vetoed/condition_unmet/forum_unmet/not_applicable/rejected/adopted；采纳≠成功：无执行链 unfulfilled，走样 flowFactor+H）；`revokePolicy`；  
  - `enableRules` 五阶段 flow/phi/execution/periodSettlement/generationCheck；W0/W1 保留、无 content 不启用。
- 真实秦汉 exemplar：`loadSeatContent ok → createGameAsync content:'auto' → rules enabled → advanceYear -221→-220（2 clauses distorted + 1 obligation fulfilled + 2 H）→ advancePeriod 到 -200 → 存读档往返一致`；蒙古/朝鲜/阿拔斯/普鲁士/印加/澳原住民/阿散蒂也通过初始化并推进（各包规则字段不同，有的含 flows/obligations 等）。
- **限制**：规则仍骨架/占位系数未校准；无 AI/LOD 同规则、事件/节点/继任/史评/完整六环语义；秦汉 pack 无 flows/currentCandidates/settlement.rates/结构化 criteria（content 侧尚未加这些字段），故 flow/phi/settlement/goal 部分 no-op/untested，是诚实缺内容，不是规则失败；W3 补内容与规则。 

### E. 界面 W2 增量

- 8 席试点并入 `v8/dist/index.html`（约 **2,006.1 KB** 单文件离线）；处境卡按入局年显示真实 pack；进入把 bundle 传 `createGameAsync`；局面/资料显示真实 state 计数、在行条款/义务/思潮/纲领/claims/后果等；W1 受控推进保留并接真实内容（秦汉 -221→-220 实测 tickLog 4 条：2 条款 distorted、1 义务 fulfilled、goal_check；刷新恢复）；其余 7 席处境卡真实面板通过。
- `v8/docs/W2-ui.md`；smoke **102/102**（console error 0、pageerror 0、warning 0、界面禁词 0）；W1 75 项保留；缺包/未选入局年显示 W2 缺口（不是误报）；core 缺失降级 console 0。
- 未做：政策选择/目标编辑/落笔/静观/完整玩法；AI/继任呈现；完整六环内容；W2 界面仍非完整可玩。 

## 2. 实跑验收（2026-12-31）

| 命令 | 结果 |
|---|---|
| `npm run v8:test` | **142/142 通过**（W0 内容 60 + W1 内容 25 + W2 内容 15 + core/rules 42），0 失败/0 跳过 |
| `npm run v8:lint` | exit 0；seat packs 8/10 有效（必选 7/7，0 无效）、13/13 区包、78/78 对账、共享库 36/17、正反例通过、canonical 硬结构 PASS；70 条区包缺口+可选缺口如实 |
| `npm run v8:coverage` | exit 0；AI 72/继任 480 通过；seat optional 缺口 meiji/mughal 如实列；配额覆盖缺口仍在 |
| `npm run v8:build` | exit 0，0 warnings；8/8 试点包纳入、0 skip；dist 2,006.1 KB |
| `node v8/src/ui/smoke.mjs` | **102/102**；console/pageerror/warning 0；界面禁词 0 |
| 旧 v5 `tests/*.test.mjs` | 53/53 通过；旧 tests 未改 |
| 根 `index.html` | 未变：804,719 bytes，2026-12-30 18:21:02，sha256 前缀 `c515a8acb8a7e12b` |

## 3. W2 未完成 / 不可宣称

1. **不是完整游戏/可玩交付**：8/120 席（试点）；共享库仅种子 36 traditions/17 formation；政策/知识/事件/行动者/H 共享库全量与全部 120 席 dossier 未写；多入局年变体、可选 meiji/mughal 未写。
2. **规则不完整**：W2 仅 F flow/I phi/G 目标检验/P 政策提案采纳 + W1 执行/结算；无 AI 同规则、事件/节点、时代切换、迁移/网络传播、继任/换席/史评、完整六环规则；系数未校准，真实 pack 的 flow/phi/settlement/criteria 部分字段尚缺；不可把测试通过当平衡/规则验证。
3. **来源未全核**：writers 自报真实书目/一手材料，未逐条外部核验 URL/页码；估算/示意数值已标但需 W6 校准；术语门控 provenance-only 口径需 W6 史学/反错置复核。
4. **覆盖缺口**：4 审核区席位占比 <10%（东南亚 7.5%、南亚 8.3%、中亚—内亚 8.3%、大洋洲—太平洋 7.5%）；OZ-02/OZ-06 无非国家类席；AI 仅 lite、继任证据/条件/权重待 W4；`non-europe-internal` 等字段缺。
5. **未运行**：A 版 harness、性能/存档压力、5 人实测、全量 W6 QA；W2 界面只做工程验证推进，不是完整可玩操作。
6. **不得称 W2 为交付/第一版/原型**；旧 v5 仍是唯一可玩成品。

## 4. 下一批（W3+）

W3：继续全部 120 席的 seat pack（先批量补齐 64 主名单/同批；按内容架构分组、复用/共享库），补多入局年变体与可选 meiji/mughal；共享库全量扩展（政策、知识、事件、行动者、H、更多 tradition/formation）；内容-规则接入（flows/currentCandidates/criteria/settlement）；开始 W3 质量复核（史料/反错置/反刻板）。W4：全量 120 席初始化+继任证据/条件/权重+20 世纪包；W5 体系包/世界网络；W6 全面 QA/实测/完整玩法/AI。绝不退回 C′五文明/切片/原型。
