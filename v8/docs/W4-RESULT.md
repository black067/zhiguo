# W4 集成验收记录（2026-12-31）

> **W4 是完整游戏工程的内容与系统批次，不是可玩交付、不是切片/原型。** 36/120 席、共享库仅种子、AI 仅 v1 小世界；完整游戏未完成。旧 v5 仍可玩，根 index 未改。

## 1. W4 交付

### A. 席位包扩至 36/120（W4 新增 16 主名单席，全部 0E0W）

- W4 新增：**商周**（-1250/B1）、**晚清自强**（1861/B5）、**大和—律令—平安**（538/B3）、**甘丹颇章**（1642/B4）、**古埃及**（-3000/B1）、**两河**（-3200/B1）、**希腊城邦**（-800/B2）、**马六甲**（1400/B3）、**马里—桑海**（1235/B3）、**祖鲁**（1816/B5）、**海地革命**（1791/B5）、**玛雅古典城邦**（250/B2）、**英格兰—不列颠**（1066/B3）、**法兰西**（987/B3）、**俄罗斯**（882/B3）、**萨法维—恺加**（1501/B4）。
- 36/36 席有效、必选 35/35（W2 7 + W3 12 + W4 16）、可选 1/1（阿散蒂）、0 无效/0 缺失/0 载入失败；36 包全部 0 error/0 warning；**36 席合计约 1,350,846 个汉字**（W4 每席约 2–5 万汉字，远超 W4 建议的 4–9k；内容密集非复制；W5 后应控制篇幅，覆盖优先）。 
- 时点/反刻板/复合/来源：W4 新席按各自入局年（商周 -1250 商；晚清 1861 不写甲午/辛丑；大和 538 不写律令/平安/武士；古埃及 -3000 不写古王国/金字塔；两河 -3200 不写阿卡德/汉谟拉比；希腊 -800 不写雅典民主定型；马六甲 1400 不写 1511；马里 1235 不写穆萨/桑海全盛；祖鲁 1816 不写姆费卡内全盛；海地 1791 不写 1804 独立；玛雅 250 不写崩溃/西班牙；英格兰 1066 不写大宪章/议会/工业；法兰西 987、俄罗斯 882、萨法维 1501 同理）条件化；避免“东方专制/水利决定论/部落/野蛮/神秘消失/自由渐进必然/伊斯兰铁板”等刻板；来源为 writers 自报（每席多 ≥4–12 条真实文献）；**未逐条外部核验（W6）**。`W4-CONTENT-REVIEW.md` 记录 16/16 pass 与所有必改（马里、祖鲁、英格兰、法兰西、俄罗斯、大和、玛雅、萨法维等曾报错，由 writers 修复并复验）。
- **W4 新验收点 16/16 通过**：每个 W4 新席至少 1 个入口即可行且带 `execution` 的 `policyTemplate`；真 engine 实测 `createGameAsync → listAvailablePolicyProposals(hasExecution=true) → takePolicyProposal(adopted) → advanceYear → execution 记录 targetId=clauseId`。晚清自强、大和佛教、甘丹 endowment 等真实走样 distorted（不假装成功）。W3 的罗马 nexum_relief、拜占庭 church_privileges 已由 writer 补 execution 并复验；**dutch/joseon/tokugawa 的可行模板仍无 execution**（记 W5 建议，未强制）。 
- W3 入口 current 修复保留；W4 对 36 席入口扫描：除秦汉 ru-li 明示受压 latent（合理）外 initial_current_refs 全部 active。 

### B. 规则 v4：AI 世界 v1（同规则）

- 新增 `v8/src/core/rules/world.js`；`rules/index.js` 导出；`v8/tests/w4-rules.test.mjs`（9 项）；`W4-engine.md`。W0–W3 API 保持。
- API：`initializeWorld({player?, ai:[{seatId, entryYear?, content?, id?}], seed?, worldMode?})`、`initializeWorldAsync`、`setWorldPolities/addAiPolity`、`runAiWorldStep(world,{years/periods/seatIds/minScore/...})`、`snapshotWorld`、`serializeWorld/saveWorld/loadWorld/validateWorld`、`aiDecide`、`aiScoreAvailableProposals`。world 结构：`player` + `polities[]`（每个 AI 政体是普通 state：createGame+initializeFromContent，同 flow/phi/execution/settlement/goal_check，同 public API）；`no_content` 的 AI 不造数据、`state:null`、skipped；玩家 state `playerTouched:false`，不因 AI 步改变。
- 公开启发式 `w4-ai-1`：score = 3×纲领 program_refs 与需关注 claim 相交数 + 1×有执行者 + 1×模板自带 program_refs − 0.5×有承担者/付款者 − 0.5×走样风险标志；按分数降序、同分模板序；≥minScore 才 `takePolicyProposal`（每步最多1个，采纳后重评）；无可行/低分保守 pass 并记原因。回应：对当年新激活思潮以 carriers[0]/claims 文本调 `recordCurrentResponse` 记承认（非支持度；无载体 skipped）。决策分数/组成/理由/候选写入 decisions/candidates/aiLog/world.log/counters；无脚本、无隐藏加成、结构层不掷骰；同 seed 同内容 `serializeWorld` 逐字节一致；换 seed 决策相同；AI state `rng.draws=0`；世界/玩家存读档独立。 
- 真实小世界：玩家 qin-han + AI joseon、byzantium + 无 content 的 shang-zhou：joseon 采纳 `policy.joseon.civil-exam`、byzantium 采纳 `policy.byzantium.church_privileges`（各 1 步，score 0）；无 content shang-zhou skipped；2 步 counters aiSteps4/policiesAdopted2/passes2/skipped2；玩家 state 序列化前后逐字节不变。**AI 真执行政策**：AI-only shang-zhou 采纳 `policy.shangzhou.rites`（带 execution）→ 次年 execution fulfilled，真实 flows `oracle_bones +100 片`、`ritual_bronzes +20 件` → registers 变化；存读档一致。joseon/byzantium 当前模板无 execution，仅到条款在行+unstructured note（不假装流量/H）。
- **未做**：AI 间外交/战争/贸易/网络迁移、AI 目标解释/改派、事件/短事件窗 v0、失败/崩解自动判定、120 席全 AI、校准/平衡/性能实测。AI 世界为 v1 小世界、显式启发式，不称完整 AI 已验证。

### C. 界面 W4：目标 / 史评退席 / 继任 + 真实政策执行闭环

- `v8/src/ui/**`、`v8/tools/build.mjs`、`v8/dist/**`、`W4-ui.md`。36 席全部纳入 `dist/index.html`（约 **7,563.3 KB** 单文件离线；dev.js 8142.3 KB；styles 43.8 KB）。 
- **目标 `#w4-goals`**：局面/执政盟约页/资料·目标卷显示 goalClusters/claims（statement/支持/反对/判准/最近检验/test_state 等）；输入 reading → `interpretGoalAction`，输入 reason → `deviateGoalAction`，真实显示 reinterpreted/broken 与原因（空 reading 被拒 E_GOAL_READING；已 broken 不可重复偏离）；真实状态变化与刷新持久化。 
- **史评/退席 `#w4-legacy`**：`evaluateHistory` 六维事实（无总分/排名/善良分/单一胜利）；退席/声明结局先确认 → `retireSeat`/`declareEnding`（真实 retired/declared；空理由被拒 E_ENDING_REASON）；结束后目标/政策动作不可用（seat_ended）；无自动失败判定/虚构结局。 
- **继任/换席**：`listSuccessorOptions` 全部候选（年/确定性/证据状态/条件/原因/可选性）；仅 selectableNow 且目标内容包已纳入时可点“继任到此席” → `succeedTo`；真实实测：tokugawa 退席后推至 1607 → joseon 候选出现 → 继任至朝鲜王朝 1392（新 state 自身内容；本地存档 `meta.continuation{from:tokugawa,to:joseon,edgeId,worldContinues:true,inheritsResources:false}`）；AI 目标/无内容/未来边只列事实无按钮，注明 working 图谱非唯一正史。 
- **政策**：保留 `#w3-policies` 只列可行模板；W4 真执行闭环实测：late-qing `policy.lateqing.self-strengthening` 采纳 → 1862 `tickLog` `clause.policy.lateqing.self-strengthening distorted`（走样，不是成功）；入口有可行政策 21 席、其中带 execution 18 席（W4 16 席全有）。 
- 测试：UI smoke **197/197**，console error 0、pageerror 0、warning 0、界面禁词 0；W1–W3 不回归；W4 33 项。未做：AI 世界 UI、事件/节点、完整玩法、reassignGoal/目标重选、revokePolicy、失败崩解自动判定、继任后世界级迁移；不称完整可玩。 

## 2. 实跑验收（2026-12-31）

| 命令 | 结果 |
|---|---|
| `npm run v8:test` | **176/176 通过**，0 失败/0 跳过（W4 收尾门激活；engine w4-rules 9 项，core/rules 59/59） |
| `npm run v8:lint` | exit 0；seat packs **36/36 有效**（必做 35/35 + 可选 1/1）、W4 入口 execution 16/16、W1 13/13 区包、78/78 格、共享库 36/17、正反例通过 |
| `npm run v8:coverage` | exit 0；canonical/W1/seat 统计如实；覆盖配额与 84 席缺口仍列 |
| `npm run v8:build` | exit 0，0 warnings；36/36 席纳入、0 skip；dist 7,563.3 KB |
| `node v8/src/ui/smoke.mjs` | **197/197**；console/pageerror/warning 0；界面禁词 0；目标/史评退席/继任/政策执行闭环通过 |
| 旧 v5 `tests/*.test.mjs` | 53/53 通过；旧 tests 未改 |
| 根 `index.html` | 未变：804,719 bytes，2026-12-30 18:21:02，sha256 前缀 `c515a8acb8a7e12b` |

## 3. W4 未完成 / 不可宣称

1. **仍非完整游戏/交付**：36/120 席；剩余 84 席（28 主名单 + 56 同批）未写；多年入局年变体（如唐 618、罗马 -27、拜占庭 476、英格兰 1215/1688、法兰西 1789、俄国 1861、奥斯曼 1453/1789 等）基本未拆；20 世纪扩展未写。 
2. **共享库只种子**：36 traditions/17 formation；政策/知识/事件/行动者/H 全量、700–1000 传统未写；W4 多席未引用共享库。
3. **AI 仅 v1 小世界**：无 AI 间外交/战争/贸易/网络迁移、AI 目标解释/改派；无事件/年步短事件窗、失败/崩解自动判定、120 席 AI、AI 校准/平衡/性能实测；joseon/dutch/tokugawa 入口可行政策无 execution。
4. **界面不完整**：无 AI 世界 UI、无事件/节点、无 reassignGoal/revokePolicy；继任 v1 世界不重置仅 continuation 元数据；无完整落笔/完整玩法；36 席以外为缺口。
5. **来源/覆盖/质量**：来源为作者自报、未逐条外部核验；W4 多席篇幅远超 4–9k 建议（2–5 万汉字），需 W5+ 控篇幅（不删字段）；4 审核区席位占比 <10% 仍在；AI 仅 lite/继任证据待 W5+；估算/模拟数值待 W6；packProfile 术语门控/入口 active 语义等需 W6 史学复核。 
6. **未运行**：A 版 harness、性能/存档压力、5 人实测、完整 W6 QA 未做；W4 不能称可玩完整/规则已验证。 

## 4. 下一批（W5+）

W5：剩余 84 席（28 主名单 + 56 同批，分批；控制篇幅但保核心对象；同批 56 席不得当 DLC）；多年入局年变体（关键席）；共享库全量扩展（政策/知识/事件/行动者/H/tradition/formation）；事件与年步短事件窗、AI 世界 v2（他席互动/更多真实 pack/网络迁移）；补齐 joseon/dutch/tokugawa execution；完整玩法闭环（目标/政策/推进/回应/事件）。
W6：20 世纪扩展包、体系包/14 网络细化、失败/崩解判定（不设统一胜利）、完整 UI/实测/性能/史料外部核验/覆盖配额修复/完整 QA。**绝不退回 C′五文明/切片/原型。**
