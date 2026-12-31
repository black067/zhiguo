# W1-canonical：AI 实体与继任图谱补全（交付记录）

> v8-world-architect · W1（tree=tree-3aae04c0d5578fa1 / task=w1-canonical-completion）· 2026-12-31
> 写权：只改 `v8/src/content/canonical/ai-entities.js`、`successor-edges.js`、`index.js`（导出/校验适配）与本文件；**未改 SEATS 名单/数字、COVERAGE、54 次区域、14 网络、120 席（64+56）、60●/18○**。旧 v5 未动。
> 性质：W1 补的是 **canonical 机器数据**（AI 实体 lite 名单＋继任工作图谱），不是完整 dossier，不宣称史料全部已核。

## 1. 交付

| 文件 | W1 变化 |
|---|---|
| `v8/src/content/canonical/ai-entities.js` | `AI_ENTITIES.entities` 由空 → **72 个** lite 实体；`status:'enumerated_w1_lite'`；每实体含 id/名称/categoryId/polityClass/areaId+areaIds/activeFromYear/activeToYear/activeLabel/定位/networkIds/relations/compositeMark/evidence/disputes/sourceConfidence 占位；8 个类别＋实编计数。 |
| `v8/src/content/canonical/successor-edges.js` | `SUCCESSOR_EDGES` 由 5 样例 → **480 条**（120 席各 4 条，3–6 带内）；蓝图键＝席 slug，目标 `@席slug`/`#AI slug` 解析为 `seat.*`/`ai.*`；每条含 from/to/kind/year/label/certainty/evidenceStatus/conditions 等；导出 `buildSuccessorEdges(seats)`（供 index 调用，避免循环依赖）。 |
| `v8/src/content/canonical/index.js` | 新增导出：`SUCCESSOR_EDGES_BY_FROM`、`SUCCESSOR_EDGE_BY_ID`、`getAiEntity`、`getAiEntitiesByArea`、`AI_ENTITY_BY_ID`、`AI_ENTITY_CATEGORY_COUNTS`、`AI_ENTITIES_LIST`；`WORLD_META.counts` 增 `aiEntitiesW1`、`successorEdges`；`validateCanonical()` 增 AI/继任校验（数量带、每席 3–6、from/to 可解析、kind 合法、id 唯一）；`getSuccessorEdgesFrom(seatId)` 保留（现每席 4 条）。 |
| `v8/docs/W0-canonical.md` | §6 加 W1 更新指引（其余未做保持）。 |

## 2. AI_ENTITIES（72 个；`AI_ENTITIES.entities`）

**类别（categoryId → 实数）**：small_kingdoms_khanates_principalities 28；stateless_tribes_confederacies 13；merchants_orders_companies_pirates_mercenaries 10；trading_leagues_merchant_republics 6；small_city_states_ports_oases 5；religious_scholarly_networks 4；foragers_horticulturalists 3；maroon_migrant_frontier_societies 3。合计 **72**（目标带 60–80）。`AI_ENTITY_CATEGORY_COUNTS` 可机读。

**操作区分布（primary areaId）**：OZ-01 3｜02 4｜03 7｜04 6｜05 6｜06 7｜07 8｜08 8｜09 7｜10 5｜11 5｜12 3｜13 3（13 区全覆盖；多区挂靠见各实体 `areaIds`，如金帐汗国 OZ-03+OZ-07、阿曼—桑给巴尔 OZ-06+OZ-08、粟特商人 OZ-03+OZ-06+OZ-01）。

**不是只给原住民/非国家/殖民地**（回应 W0 缺口）：
- 小王国/汗国/土邦/公国/修会领（28）：金帐/察合台/伊儿汗国、花剌子模、亚齐/柔佛—廖内/文莱/苏禄、拉杰普特/锡克/海得拉巴/康提、诺夫哥罗德、热那亚/佛罗伦萨、热那亚式商业共和国、条顿骑士团国、医院骑士团、教宗国、豪萨诸城、伊费—奥约、阿达尔、富塔贾隆、穆塔帕、布尔共和国、塔拉斯坎、奇穆、艾马拉诸邦、加罗林—马绍尔诸酋邦等。
- 城邦/港市（5）：腓尼基推罗—西顿、特拉斯卡拉、米斯特克—萨波特克、尤卡坦—玛雅诸邦、豪萨诸城（列为 small_city_states）。
- 商团/教团/公司/海盗/佣兵/商队（10）：粟特商人、晋商—徽商、闽粤海商—海上武装、对马—博多—宁波海商、东南亚华人甲必丹—港主、古吉拉特—孟加拉银行家、巴巴里海盗城邦、东非商队—奴隶贸易网络、哈德逊湾公司、太平洋捕鲸—檀香木—传教网络。
- 同盟/商业共和国/海商网络（6）：汉萨同盟、瑞士邦联、热那亚、佛罗伦萨、诺夫哥罗德、斐济—汤加—萨摩亚航海网络（另有闽粤/华人网络归 merchant 类）。
- 宗教/学术网络（4）：苏菲教团、中美洲修会—归化区、日本寺社—本山、教宗国（修会/教权）。
- 逃奴/移民/边疆（3）：牙买加马鲁恩、帕尔马雷斯、美拉尼西亚“黑鸟”契约工招募网络。
- 部落/联盟（13）：西南土司、女真—满洲、卫拉特—喀尔喀、图阿雷格—图布、那加—米佐、五族、拉科塔、阿帕奇—纳瓦霍、休伦—温达特、穆伊斯卡、托雷斯海峡—约克角、加罗林—马绍尔等。
- 游群/园艺/渔猎（3）：阿伊努、库拉圈—新几内亚高地、亚马孙低地—瓜拉尼诸部。
- 另有：法蒂玛哈里发国、塞尔柱、奥斯曼式?（可玩席不在 AI）、麦加谢里夫、阿曼—桑给巴尔、苏菲教团、伊儿/金帐等。

**真实性/复合**：`compositeMark` ∈ none/mixed/composite；`compositeProvenance` 记何者复合；`evidence=[]`、`disputes=[]`、`sourceConfidence=null` 为占位（W2+ 核定）；不写死未核定真人物细节（名称以政体/网络/群体名为主，少用个人名）。AI 同六环、无脚本/隐藏加成——本文件只给实体与初始条件（活跃年代、网络、关系、类别），**不含规则**。

## 3. SUCCESSOR_EDGES（480 条；120 席 × 4）

- **覆盖**：120/120 席；每席 4 条（要求 3–6 带内；`perSeatMin 3 / perSeatMax 6`）；全量 480（目标带 450–600）。`SUCCESSOR_EDGE_PLAN.w1EdgeCount=480`、`w1SeatsCovered=120`。
- **目标类型**：toType seat（可玩席）与 ai（AI 实体）；`toId` 为 `seat.*`/`ai.*`；`toSeatId`/`toAiId` 二选一有值。
- **kind 分布**：other_seat_conditional 190、ai_transition 157、conquest 44、colonial_transition 35、succession 31、dynastic_change 6、revolution 6、decolonization 6、partition 5。另有 schema 保留 `exile`（W4 可加）。
- **certainty 分布**：conditional 322、mixed 85、standard 58、composite 9、史例 5、待考 1。`evidenceStatus`：pending_verification（conditional/待考）／composite（mixed/composite）／working_historiography（standard/史例）；`evidence=[]`、`disputes=[]`、`sourceConfidence=null` 占位。
- **含义与边界**：这些是"**工作图谱**"——每条给来源席（当前执席的**终结/换席**时可选方向）、目标、年代、类型、条件性标注；**不是**"每席可自由跳到任一文明"；目标限于同区/邻近/历史条件路径（同区继任、征服者、分裂、殖民地自治、去殖民、流亡/他国另席的**条件性**路径、AI 实体过渡）。"other_seat_conditional" 条目明示条件性（如"区域整合后转入统一帝国""他国另席：明治日本（参照）"），不保证发生；"ai_transition" 指向 AI-only/世界体系实体（如征服者汗国、逃奴社会、商团网络）；"mixed/composite" 为复合/待考路径。
- **样例**：`SUC-0001` 由 `seat.east-asia-core.liangzhu-longshan` → `seat.east-asia-core.shang-zhou`（succession, -1250, 待考）；澳原住民 → 澳大利亚殖民地（colonial_transition, 1788, 史例）；罗马 → 拜占庭（succession, 395, conditional）；法兰克—加洛林 → 法兰西（987, conditional）。
- **不自由跨文明跳**：解析器抛错拒绝未知目标（`resolveTarget`）；全部 480 条经 `validateCanonical()` 校验 from/to 可解析、每席 3–6、kind 合法、id 唯一。**不是唯一路径**；世界 AI 亦可生成新席（终稿口径保留）。
- **W4 待做**：证据核定/条件数组细化/权重校准/`exile`、`observe` 等边补全；把 480 条工作图谱升级为带 evidence 的 canonical。

## 4. 验证（实测）

- `node --check` 三个文件通过（ai-entities.js / successor-edges.js / index.js）。
- `validateCanonical()` → **ok=true, errors=[]**；stats：aiEntities **72**、successorEdges **480**、successorSeatsCovered **120**；原 9/13/54/6/10/120（64+56）/14/60●18○ 不变。
- `npm run v8:coverage`（data-dev 工具）重跑：**AI-only/世界体系实体 60–80 → 通过（72 个）**；**继任边 450–600 → 通过（480 条）**；W0 的 2 个缺数据警告消失。`ai-only-balance` 检查仍显示"缺口：需内容层分类字段"（data-dev 的 coverage 写死；现实体已有 `categoryId`/`polityClass`/`mode`，data-dev 可更新为按分类统计：小王国/城邦/商业共和国/公司/教团/海盗/商团/逃奴/游牧/部落等均有）。
- 测试：`core-canonical` 2/2、`core-clock` 9/9、`core` 11/11、`content-schema` 28/28、`content-anachronism` 15/15 通过；`content-coverage`（7 pass/2 fail）与 `content-cli`（7 pass/1 fail）的失败是 data-dev 的 W0 期测试预期（断言输出含 `/W0 缺口/` 与"AI/继任为缺口"——coverage 现输出"W0/W1 缺口"且 AI/继任已 pass），**需 data-dev 更新其测试**（非 canonical 数据问题）。
- `npm run v8:test` 目录导入在当前 Node 24 报 `ERR_UNSUPPORTED_DIR_IMPORT`（`node --test ... v8/tests` 形式；需 lead 调脚本为 glob 或 data-dev 处理，不属 canonical）。

## 5. 未做 / W2+（诚实清单）

- AI 实体只到 **lite** 层：没有逐实体 F/R/I/G/A 初值、关系实例、发生条件、证据/争议文本、个体/事件史；`evidence=[]`、`sourceConfidence=null`；无规则/脚本/隐藏加成（也不该由本文件写）。
- 继任边是**工作图谱**：条件数组为空（`conditions:[]`）、权重为粗值（seat 1 / ai 0.6）、certainty 多为 conditional/mixed；证据未核、`exile` 边未补、非唯一路径；W4 核定。
- 不补 120 席 dossier、78 格区域—年代包 full 内容、6 跨区体系包、共享库、六环规则/初值/界面/测试夹具（分别属 W1-B/C/D/E 与 W2+）。
- 不宣称史料全部已核；`AI_ENTITIES`/`SUCCESSOR_EDGE_PLAN` 的 `w1Plus` 字段写明后续批次。

## 6. 给各组

- **data-dev**：coverage 的 `ai-entities`、`successor-edges` 两项应已由 gap→pass（实测：72、480）；`ai-only-balance` 可按实体 `categoryId`/`polityClass`/`mode` 更新（不再"需内容层分类字段"）。请更新 `content-coverage.test.mjs`（:27 `/W0 缺口/` 现为 `W0/W1 缺口`；:41/:81 原断言 AI/继任为缺口/警告——现 72 pass、480 pass）与 `content-cli.test.mjs` 的同类断言；`validate.js` 若需把 AI/继任 warning 降级为 pass 可参考 `WORLD_META.counts.aiEntitiesW1/successorEdges` 与 `AI_ENTITIES.status='enumerated_w1_lite'`、`SUCCESSOR_EDGE_PLAN.status='w1_working_graph'`。
- **engine-dev**：可读 `getAiEntity(id)`/`getAiEntitiesByArea(areaId)`/`getSuccessorEdgesFrom(seatId)`（每席 4 条）；边含 `toId/toType/kind/year/certainty/evidenceStatus`；AI 实体无规则字段（同六环、无加成）。`SEATS`/`COVERAGE` 未变。
- **ui-dev**：AI 实体可在世界志/列国/网络层作只读节点（`AI_ENTITIES.entities`，每项 `id/name/categoryName/polityClass/areaIds/activeLabel/summary/compositeMark`）；继任/换席界面可用 `getSuccessorEdgesFrom(seatId)` 展示 3–6 条（当前 4），每条显示 `label/yearLabel/kind/certainty`，不要把 conditional/待考写成确定命运；不给"自由跳"。`SEATS`/`COVERAGE` 未变。
- **content-architect/writers**：AI 名单可作为区域包/跨区包的关系节点引用（`ai.<areaCode>.<slug>`）；继任边目标可用于席位档案的继任说明；证据/争议/条件细化留 W2–W4。

*本文件为 W1-canonical 交付记录；W1 不是完整游戏交付、不是切片/原型；数字与名单以 canonical 导出与 `validateCanonical()` 为准。*
