# W5 集成验收记录（2026-12-31）

> **W5 是完整游戏工程的内容与系统批次，不是可玩交付、不是切片/原型。** 56/120 席；共享库仅 60/27（非全量）；AI 世界仅试运行 v1（3 个有内容 AI）；事件/节点 v1 仅 2 条真实事件；完整游戏远未完成。旧 v5 仍可玩，根 index 未改。

## 1. W5 交付

### A. 席位包扩至 56/120（W5 新增 20 席：19 主名单 + 1 同批）

- W5 新增：**良渚—龙山**（-3000）、**匈奴—突厥**（-209）、**北魏**（386）、**吐蕃**（600）、**元**（1271，**同批 / 首个同批席**）；**哈拉帕**（-2600）、**吠陀—列国—孔雀**（-600）、**朱罗**（850）、**英属印度**（1757）、**吴哥**（802）；**库施—阿克苏姆**（-800）、**埃塞俄比亚**（1270）、**大津巴布韦**（1050）、**开普殖民地**（1652）、**夏威夷**（1600）；**伊朗帝国**（-550）、**马穆鲁克**（1250）、**伊比利亚**（1492）、**群岛海权**（700）、**荷属东印度**（1602）。
- 56/56 席有效、必选 55/55（W2 7 + W3 12 + W4 16 + W5 20）、可选 1/1（阿散蒂）、0 无效/0 缺失/0 载入失败；56 包全部 0 error/0 warning；W4 入口 16/16、W3 部分席 0E0W 不回归。
- 内容口径：真实为主 + 复合标注 + 争议 + 来源（writers 自报，每席 ≥3 条真实文献/一手材料，W5 多席 6–9 条；**未逐条外部核验，留 W6**）；时点严格（如良渚 -3000 不写夏商/二里头；匈奴 -209 不写白登/丝路/突厥；北魏 386 不写均田/孝文/六镇当前；吐蕃 600 不写松赞干布/佛教/843；元 1271 不写 1279 崖山/四等人；吠陀 -600 为前孔雀；吴哥 802 不写吴哥窟/上座部/1431；库施 -800 不写阿克苏姆基督教；开普 1652 不写英占 1795/1830s 大迁徙；夏威夷 1600 不写王国统一/1778 库克/1893；伊朗 -550 不写大流士/波斯波利斯/亚历山大；伊比利亚 1492 后事件条件化；荷属东印度 1602 不写巴达维亚 1619/1830 强迫种植/1945）；反刻板（不写“东方专制/水利决定论/部落/野蛮/神秘消失/文明使命/殖民恩赐/自由市场/单一伊斯兰/种姓不变”等）。`W5-CONTENT-REVIEW.md` 记录 20/20 pass 与所有必改（良渚、哈拉帕、伊朗、开普、伊比利亚、荷属东印度、元等曾报错，由 writers 修复并复验）。
- **体量**：56 席合计约 **2,275,933 个汉字**；W5 20 席约 **925,087 汉字**，平均约 4.6 万/席（夏威夷 1.2 万最小，开普 10.3 万最大），仍远超 W5 建议的 4–8k 汉字；内容密集非复制，但**总汉字已超过设计 150–190 万估计**，W6 需压缩描述文字（不动字段/规则）并控制后续批次篇幅。W5 单席仍只取一个 canonical 入口年。

### B. 入口政策执行链 20/20（W5 硬验收）

- 每席 ≥1 个**入口即可行且带 `execution`** 的 `policyTemplate`（executor∈pack actors、requires∈pack facts、delayYears/durationYears、flows 带单位或 consequence）；入口模板与在行 clause 的 policyRef 不同。
- Lead 独立脚本 `temp/lead-w5/accept.mjs` 实跑：20/20 `loadSeatContent` ok（0E0W）；20/20 引擎 `listAvailablePolicyProposals` 有 `hasExecution=true`；20/20 `takePolicyProposal` → `adopted`；推进 4 年内每席均出现 `tickLog kind:'execution'` 中 `targetId===clauseId` 的自身执行记录（每席 10 条聚合计数）；结果含 `fulfilled`、`delayed|fulfilled`（哈拉帕、吠陀、朱罗、英属印度、吴哥、伊朗、马穆鲁克、伊比利亚、群岛海权、荷属东印度）与 `distorted`（吐蕃，真实走样 flowFactor 0.5）。
- 入口政策例：良渚 `policy.liangzhu.hydraulic`（+`jade`）、匈奴 `policy.xiongnu.raid`、北魏 `policy.wei.army`（+`han-rule`）、吐蕃 `policy.tibet.bon`、元 `policy.yuan.administration`；哈拉帕 `policy.harappa.granary_craft_mobilization`、吠陀 `policy.vedic.janapada_taxation`、朱罗 `policy.chola.kaveri_irrigation_tank`、英属印度 `policy.britishindia.bengal_land_revenue_farming`、吴哥 `policy.angkor.water_temple_works`；库施 `policy.kush.temple_endow`、埃塞俄比亚 `policy.eth.church_endow`、大津巴布韦 `policy.zim.stone_enclosure`、开普 `policy.cape.supply_station`、夏威夷 `policy.hi.fishpond`；伊朗 `policy.iran.pasargadae_court`、马穆鲁克 `policy.mamluk.iqta_review`、伊比利亚 `policy.iberia.inquisition`、群岛海权 `policy.sriv.harbour_compact`、荷属东印度 `policy.voc.asian_trade`。
- **W3 遗留**：经 W4 协调，罗马 `nexum_relief`、拜占庭 `church_privileges` 已补 execution 并复验；**`dutch-republic`、`joseon`、`tokugawa` 的可提模板仍无 execution**（W5 不强制；W6 建议补）。W2/W3 其余入口可用 proposal 为 0（模板 blocked/在行），未变。

### C. 事件 / 短事件窗 / 重要节点 v1（引擎，内容驱动）

- 新增 `v8/src/core/rules/events.js`；`rules/content.js`（`events`/`nodes`/`eventDefs`/`nodeDefs` 按形状识别 → `state.eventDefs`/`state.nodeDefs`，旧式事件实例仍进 `state.events`）；`rules/engine.js`（enableRules 挂 `events: runEventsStage`，tick：flow→**events**→phi→execution→…）；`core/hooks.js`（`change_register` 增 `op:'sub'` 兼容）；`tests/w5-events.test.mjs`（9 项）；`W5-engine.md`。
- API（core 导出）：`collectEventWindows`、`autoResolveDueWindows`、`resolveEventWindow`、`listEventWindows`、`triggerNodes`、`advanceNodeStep`、`listNodes`、`autoResolveDueNodes`、`runEventsStage`。
- 语义：事件定义（appears_if/conditions、cannot_if、probability 仅显式给出才事件层掷骰、once/repeatable、cooldownYears、windowYears、precursor、severity、ignorable、options[conditions/executor/effects/H]、defaultOutcome/defaultEvolution、effects、H、evidence_refs）→ 年步 events 阶段触发/到期默认演化（auto）/显式 resolve（ignore 默认演化；ignorable:false 拒 ignore 但到期仍默认）；节点定义（trigger + deadlineYears，2–4 步 steps，每步选项/默认，defaultOutcome、aftermath）→ `advanceNodeStep` 逐步（到期 expired；无可用项 → defaultOutcome/expired；走完 aftermath → resolved）。effects 仅 HOOK_IDS（`change_register`[add/sub/set，带单位]、`add_fact`、`set_flag`、`emit_consequence`、`add_obligation` 等 31 个）；H = H 模板（who_bears/harms/text_concise/text_explicit 必填 → `state.outcomes['h.N']`）；字段不全记 `event_effect_invalid` 不崩不造假。
- tickLog：`kind:'events'`（触发/自动/节点记录）、`event_resolved`、`node_step`；counters.events；存读档/同 seed 确定性（结构不掷骰）；**无 defs/无 pending → 不建字段、不写 tickLog、不掷骰、ran:false**（W0–W4 tick 结果不变，真实 qin-han 实测 rng.draws=0）。
- **真实数据**：2 条真实 `objects.events`（**吴哥** `event.angkor.devaraja_levy_802`：802 devarāja 祭仪与水利劳役；**元** `event.yuan.xiangfan-grain-1271`：1271 襄樊军需/税粮科差）。经引擎真实用例（自动发现）+ content-architect 独立实测：eventDefs 读入 → advanceYear 触发 pending → `resolveEventWindow` 成功（H 进 outcomes、`change_register` 改领域量）→ 存读档一致。**真实 `objects.nodes`：0 席**；节点路径仅夹具覆盖（2 步默认/显式/无可用 expired/aftermath/到期 expired），W6 可补真实节点。**节点/事件库远非全量**；无真实跨政体事件、无结构阈值自动转节点、无完整事件 UI。

### D. 界面 W5：AI 世界试运行 v1 + 撤销政策 + 目标改派 + 事件只读

- **AI 世界试运行 v1**（`#/seat/:id/aiworld` / `#w5-aiworld`，局面 quick-link、看世界页）：真实 `initializeWorld/runAiWorldStep/snapshotWorld` + data `loadSeatContents`；玩家席不作 AI；56 席下可选 55 个 AI 席（默认自动 3 个有内容 AI，可勾选更换）；初始化显示每个 AI 的席位/年/目标取向/思潮/领域量/规则计数/最近决策（采纳政策、pass、原因、score 组成）/aiLog/世界日志；受控“推进 AI 1 年 / 3 年 / 重置”；显式标注“W5 AI 世界试运行：仅 3 个有内容 AI 政体，不是 120 席完整世界”。实测玩家晚清（1861），AI=商周/英格兰—不列颠/拜占庭：推进后各采纳 `policy.shangzhou.rites`、`policy.england.domesday`、`policy.byzantium.church_privileges`，年 -1249/1067/331，条款/计数/领域量真实更新；再推 3 年 3 席 pass（no_available_policy），AI 步 6·按兵不动 3；玩家时钟 1861 与本地存档串 init/1 年/3 年前后完全一致（playerTouched=false）。**世界仅存页面内存，刷新不保留**（可重新初始化；未接 serializeWorld/loadWorld UI，不冒充持久世界）。
- **撤销政策** `#w5-inforce`：确认 → `revokePolicy` 真实 applied/revoked/revokedYear/history → 离开在行/进已撤销列表/模板重新可议/刷新仍 revoked；无接口或已结束时只给事实。
- **目标改派** `reassignGoal`：joseon 解释后公开改派（改表述）→ reassigned、新表述生效、revisions 1 条；空表述拒 `E_GOAL_NO_CHANGE`；仅改表述，判准/承诺/期限改派未接。
- **事件/节点只读** `#w5-events`：显示当前 pending 窗口/节点；**吴哥真实事件已只读显示**——入口 0 窗口，点“推进一年”后 tick 触发 `devarāja 祭仪与水利劳役征调`（待决 pending、触发年 803 → 到期年 804 余 1 年、minor、可忽略、2 个可用选项、默认演化 H 摘要），无按钮；late-qing 无 events → 事实句；节点 0 → 事实句；`resolveEventWindow`/`advanceNodeStep` 未接 UI（不造假交互）。
- 构建纳入 **56/56 席**；`dist/index.html` **11,831.6 KB** 单文件离线；dev.js 12,596.0 KB、styles.css 48.1 KB。smoke **270/270**（W1–W4 不回归；W5 块 30 项；console/pageerror/warning/禁词 0；新增 `temp/v8-ui-dev/16g-w5-events-real-angkor.png`）。
- 未做：完整 120 席 AI、AI 间外交/战争/贸易/网络/他席迁移、世界存读档 UI、完整事件/节点交互 UI、完整玩法（W6+）。

### E. 共享库扩充一批（v7-hist-modes）

- `v8/src/content/lib/traditions/` 新增 24 条 → **60 traditions**；`formation/` 新增 10 条 → **27 formation_schema**（W2 36/17 保留不删）；新增文件 `w5-east-inner-asia.js`、`w5-south-seasia.js`、`w5-west-africa-oceania.js`、`formation/w5.js`；`W5-lib.md` 含清单/可引用 id 速查/条件键/反例/边界。
- 单条 validateContent 0E0W、合并 validateBag ok、`LIB_STATUS={ok:true,traditions:60,formation:27}`、`validateLibRegistry()` ok、共享库测试 4/4、lint 共享库段 PASS。
- **未全量**（仍远少于设计 700–1000 传统与政策/知识/事件/行动者/H 全量）；W5 各席 pack 自带本地 traditions（与库新 id 交集 0，无悬空/冲突）；`tradition_refs`/`linked_currents`/`formation_schema_ref` 与 formation 条件键挂接**留 W6**；未改 engine conditionTable（未解析=不生成）。

## 2. 验收结果（lead 实跑）

| 检查 | 结果 |
|---|---|
| `npm run v8:test` | **194 / 194 通过**（W5 目标 200+ 未达，如实记；新增 W5 事件 9 项 + W5 内容 9 项 + W4 等不回归，0 skip） |
| 引擎侧 core*+rules+w2..w5 | 68/68（W0 22 + W1 11 + W2 9 + W3 8 + W4 9 + W5 9） |
| `npm run v8:lint` | exit 0；56/56 有效、必做 55/55、W5 入口 20/20、W4 入口 16/16；共享库 60/27；W1 13/13 区包、78 格（●60/○18）、canonical 120 席/13 操作区/54 次区域 不回归 |
| `npm run v8:coverage` | exit 0；缺口如实列出 |
| `npm run v8:build` | exit 0，0 warnings；**56/56 席纳入**，0 跳过；dist 11,831.6 KB |
| 界面 smoke | **270 / 270**，console error 0、page error 0、warning 0、界面禁词 0 |
| lead 独立验收脚本 | W5 20/20 load ok 0E0W；20/20 入口 `hasExecution`；20/20 adopted→自身 execution 记录；真实事件 2 席（元/吴哥） |
| 旧 v5 | 53/53 通过；根 `index.html` 未变（size 804,719；sha256 前缀 `c515a8acb8a7e12b`） |
| 席位/字数 | 56 席 = 55 主名单 + 1 同批（元）；56 席约 2,275,933 汉字（W5 20 席约 925,087） |

## 3. 如实缺口 / 不可宣称

1. **仅 56/120 席**：余 64 席 = **9 个主名单**（大越、斯瓦希里城邦、英属北美—美国、新西班牙、墨西哥共和国、卡拉尔、西属秘鲁、巴西、毛利）+ **55 个同批**（同批 56 仅元已写）；同批 56 不得当 DLC/解锁，W6 继续。
2. **多年入局年变体未拆**；**20 世纪扩展（1914–2000）完全未写**；主盘 1914–2000 设计扩展、体系包/14 网络细化、装备/网络未做。
3. **共享库仅 60 traditions / 27 formation**：政策/知识/事件/行动者/H 全量、700–1000 传统未写；W5 各席未引用新库 id（W6 挂接）；formation 条件键未接 engine。
4. **事件/节点仅 v1**：真实 events 2 席、真实 nodes 0 席；无跨政体事件/事件链/完整事件库/拍内多年逐年事件窗/结构阈值自动转节点；UI 已只读显示吴哥真实事件窗口（推进一年后 pending 详情），但 `resolveEventWindow`/`advanceNodeStep` 未接 UI。
5. **AI 世界仅 v1 试运行**：页面默认 3 个有内容 AI；无 AI 间外交/战争/贸易/网络迁移、AI 目标解释/改派、自动失败/崩解判定、120 席全 AI、校准/平衡；世界不持久（刷新丢）；启发式 `w4-ai-1`；W3 的 joseon/dutch/tokugawa 可提模板无自身 execution 记录（AI 采纳后仅条款在行）。
6. **界面仍非完整玩法**：无世界存读档 UI、无完整事件/节点交互、无完整继任世界迁移（W3 v1 仅元数据）、reassignGoal 仅改表述；56 席外为缺口；无教程/引导/完整可玩流程实测。
7. **内容质量**：W5 20 席篇幅仍严重超目标（平均约 4.6 万汉字/席）；总汉字 227.6 万已超设计 150–190 万估计；来源为 writers 自报真实文献/一手材料，**未逐条外部核验 URL/页码**；估算/模拟数值待 W6 校准；人物细节留 W6；单入口年。
8. **覆盖配额**：4 个审核大区席位占比 <10%（东南亚、南亚、中亚—内亚、大洋洲—太平洋）仍待 W6 修复；OZ-02/OZ-06 非国家类席、AI 实体 lite、非欧内部动力字段等旧缺口仍在。
9. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W6 QA；设计稿评分不是规则/实测验证。**W5 不是完整游戏/交付/原型**（同一完整游戏工程批次）。

## 4. 下一批（W6+）

W6 候选：余 64 席（9 主名单 + 55 同批，分批施工，控制篇幅但保核心对象；含大越/斯瓦希里/英属北美—美国/新西班牙/墨西哥共和国/卡拉尔/西属秘鲁/巴西/毛利）；20 世纪扩展包（1914–2000）；多年入局年变体；共享库全量扩展与 pack 挂接（tradition/formation/政策/知识/事件/行动者/H）；给 joseon/dutch/tokugawa（及未来可行无 execution 模板）补执行链；真实 nodes 与更多 events；事件/节点 UI 交互；AI 世界 v2（更丰富决策/他席迁移/网络/失败与崩解判定）；目标重选/撤销政策已部分做；失败/崩解自动判定（不设统一胜利）；完整 UI/完整玩法闭环/教程；性能/存档压力；来源外部核验与史学复核；覆盖配额修复；完整 QA/5 人实测。**绝不退回 C′五文明/切片/原型，不设固定思潮家族/通用量表/善良分/统一胜利。**
