# 《执国》v8.1 内容架构：全景世界史的模块化生产、运行与校验

> 依据：`BRIEF-V81.md`、`director-framework-v81.md`、`world-scope-v81.md`（范围数字以其落盘为准）、`systems-design-v81.md`、`experience-design-v81.md`；本稿只做架构与内容生产设计，不改仓库、不写实现。**v8.0 的 C′ 五文明/15 区域、26 思潮家族、每文明 4–6 家族、F 0–5 六项带、I 组织度 0–4、N/D/L/C/K 0–3 通用读数、240 年全局时钟，按 v8.1 作废或降为"仅局部内部、玩家不可见"**；保留六环、关系并存/回潮、四型改革、目标 b、结局 d、多维史评。

## 0. 结论

- A 的可行性不在"多写几个文明"，而在把世界拆成**六层**：世界底盘、区域—年代格、政体/社会档案、处境/执政席、共享生成库、文本与史料层；各层可由不同子代理并行生产，靠 ID/条件/校验合并。
- 世界范围按 `world-scope-v81` 修后口径：**9 个审核大区＝13 个内容操作区、54 个次区域（W0 唯一号表：以 54 为唯一数，区域史已确认不并行第二个数；后续拆分按 W0 号表一次性回填）、6 个年代档、10 个入场年段、120 个可玩起始席（64 主名单＋56 同批，全部同规格、同属 canonical 范围、不分先后/DLC）、60–80 个 AI-only/世界体系实体、14 条主干世界网络（6 族）、78 个区域×年代格（60 格●可玩、18 格○为完整 AI/世界网络/复合处境内容；B0 1/13、B1 7/13、B2–B5 13/13）**。13 区名：①东亚核心②东北亚③内亚—草原—青藏④南亚⑤东南亚⑥西亚—北非⑦欧洲—地中海⑧撒哈拉以南非洲⑨北美洲⑩中美洲⑪安第斯—南美⑫澳大利亚—美拉尼西亚⑬波利尼西亚—密克罗尼西亚。所有席位在同一条世界线上，非五文明、非 240 年。覆盖矩阵与数量以 `world-scope-v81` 修后终稿为准；如再修订回填。
- **当前思潮不是固定家族库**：`tradition`（长时段思想资源）与 `current_idea`（当下有组织的思潮/运动，本稿简称 `current`）严格二分；`current` 的出现条件/不可能条件/以当时话语命名/载体机构渠道/史料依据缺项即 schema 拒绝；无支持度、组织度、家族数。内部只用具体单位与局部量（人口、粮储、户数、税率、册籍），不跨文明比较。
- 并行靠**单写者＋命名空间＋只读共享库＋单写者注册表＋任务卡＋自动验收**。批次是工程顺序，不是产品切片；每个批次都属于同一完整游戏。
- LOD：**L3 焦点 / L2 3–8 个详细政体 / L1 约 60–80 个聚合（AI-only 与世界体系实体） / L0 世界网络与全球进程**；AI 同规则，L1 可展开为 L2 且不凭空造值。村庄和全员 agent 不进入世界状态；社会以区域×部门×关系实例×集体行动者表达。
- 旧 v5：数据驱动包注册、来源台账写法、存档迁移/确定性 RNG、通用 UI 外壳与构建可保留；数值效果表、研习/解锁、国体单选、组织矩阵、六资源条、24 区域旧地图与随机事件须重写或淘汰。旧 v5 的 18 种政体形式、143 条方略/文教与 79 科技的史料段落可作原料，但须**先按新 schema＋历史审核重编后再入库**，不能直接沿用旧标签/数值/清单。

## 1. 分层与模块

### 1.1 六层与"不做本质文明"

`world-scope-v81` 的三层区分是内容架构的骨架：**区域/次区域**（内容归属）＋**历史社会/政体档案**（跨时段复用的地区、群体、传统、关系、行动者，如"清""奥斯曼""英属印度""瓦加杜古—萨赫勒商路"；是档案，不是永恒文明）＋**可玩处境/执政席**（政体×起始年×区域组合）。跨区"传统—交流圈"（儒教汉字圈、伊斯兰圈、拉丁基督教、佛教圈、印度教—梵语圈、草原圈、南岛—海洋圈）是**网络/传统池**，不是文明实体。

**真实名 vs 虚构复合：三案可切，QA 不写死**。`world-scope-v81` 推荐/暂定为"真实地球为主干"（真实历史名称、地名、时人自称；史料稀薄/无国家/局部处以**明确标注的复合处境**补足，不伪装确证），但用户 Q4 尚未最终拍板；`world_mode` 三案可切：`historical_mixed`（真实为主干＋复合补足）｜`fictional_composite`（虚构复合世界）｜`strict_real`（全部真实、不留复合）；W0 不写死真实名/真人物，结构不依赖 Q4。条目级 `basis（earth-historical | earth-grounded-composite | fictional-composite | composite-fixture）`、`composite_mark`、`counterfactual_marks[]` 可切换，QA 不硬编码"必须真名"或"必须虚构"；若用真实名称须核史并用时人自称；若用虚构/复合须标合成元素、原则与不混用时代/地域；真实人物/事件进入虚构/反事实因果链时逐条标 `counterfactual`；不用"没有史料"当作"没有历史"。

| 层 | 内容单元 | 拥有什么 | 不拥有什么 | 数量基线 |
| --- | --- | --- | --- | --- |
| 世界底盘 `spine` | 1 个（唯一） | 13 内容区/54 次区域、9 审核区映射、时间轴、10 个入场年段、6 年代档日历、14 条网络骨架（6 族）、覆盖矩阵、ID 与命名注册表、术语注册表、可玩席注册表 | 具体史料段落、政策/事件内容 | 1 |
| 区域—年代格 `area-era` | 大区×年代档 | 该区该档的生态/区域单元、存在的社会与政体引用、区域网络节点、该档可用条件目录、负清单（本档不可能出现的观念）、薄档标记、跨档转换条件 | 跨年代社会档案正文、共享库条目 | 78 |
| 社会/政体档案 `dossier` | 跨年代复用 | 地区与生态、生产条件事实、关系实例与条款、思想资源、行动者/场域、机构、内部差异与冲突、继承/换席图谱（每席 3–6 条）、史料台账、`silences[]`（谁被沉默）、`recorded_by[]` | 可玩开局（席）才有的盟约/问题/初始在办 | 待冻结（工作估 50–80） |
| 处境/执政席 `seat` | 可玩单元 | 引用 dossier/area-era；入场年、执政席与场域否决、统治联盟、初始目标簇、初始 `current`、在办政策、行动者、处境卡字段、可见性 | 复制档案正文、抄一份传统/政策 | 120 可玩席（64 主名单＋56 同批）＋换席/继任边（450–600） |
| 共享生成库 `lib` | 跨区/跨年代 | 政策模板（14 类×历史变体，约 140）、知识/技艺（400–500）、事件/冲击（250–350）与世界进程、形成语法**候选库**（非固定数、非家族）、行动者/场域/机构模板、H 后果模板、术语与命名、跨文明翻译链 | 具体文明的固定加成或唯一正解 | 见 §3.3 |
| 文本与史料 `editorial/l10n` | 全库 | 玩家面向文本、证据面板、来源台账、审校记录、本地化词表、文风与细节两档 | 不改变机制与状态 | 随条目 |

### 1.2 包类型、边界、依赖与版本

- **依赖方向**：`spine → area → area-era → dossier/seat`；`lib/*` 被所有层只读引用；`system`（6 个跨区体系包：季风—印度洋、丝路—草原、地中海—大西洋—太平洋、宗教—学术—印刷、生态—疾病—大交换、奴隶—殖民—强制劳动）依赖 spine 与 14 条网络骨架，被区域格/事件引用。包依赖写成 `depends_on: {pack_id: semver 范围}`；打包时生成锁文件（content lock），记录每个包的 `schema_version`、`content_version`、校验和。**与系统稿的包名对照**：`spine`≈`worldbase`；`area-era`≈`region_era_pack`；`system`≈`cross_region_pack`；`lib`≈`shared_library`；`dossier`/`seat` 是区域—年代包中跨格复用与可玩卡的逻辑拆分（可合为一个物理包，但写权与版本分开）。
- **包清单字段**：`pack_id、type、schema_version、content_version、world_id、scope{area_ids, era_bands, seat_ids}、depends_on、provides[]（导出的 ID）、references[]（只读引用的 ID）、owner、status{draft|review|verified|frozen}、sources[]、locales[]、checksums、thin{reason}`。`thin` 只能用于世界架构师批准的薄档（深时、部分大洋洲/亚马孙/北美社会等史料稀薄处），且必须写"聚合＋AI/复合处境"理由。
- **版本策略**：`schema_version` 主版本不兼容即拒载；`content_version` 用 semver；改名只能通过 `aliases` 或墓碑，不得静默改 ID；存档记录开局时使用的包版本与快照 ID，旧档缺内容时走迁移或只读展示，不静默换内容。
- **一张 canonical 覆盖映射（唯一来源；整合者维护）**：列＝`content_area`（13 操作区）｜`audit_region`（9 审核区）｜`subregion`（54，W0 唯一号表）｜`band`（B0–B5，6 档）｜`audit_window`（**T1–T6，9×6**）｜`cell_id`｜`status`（●可玩席／○完整 AI·世界网络·复合处境内容；○不是可玩入口、不是薄档/占位）｜`seat_refs`｜`thin/composite 审批`｜`gaps`。世界架构 13×6 为生产矩阵，区域史 **9×6** 为审校矩阵（**T1≈B0 深时（深史前另注）、T2≈B1 早期国家、T3≈B2 古典、T4≈B3 后古典、T5≈B4 跨洋连接、T6≈B5 工业—帝国；20 世纪 1914–2000 为完整扩展（可选），1914/1945 只作内部节点**）；两套只是同一张表的两种聚合视图，不再各说各数。**阈值（可审核，不设带例外的硬门槛）**：78 格必须有状态，`world-scope-v81` 修后基线 60●/18○ 不得静默降低（B0 1/13、B1 7/13、B2–B5 13/13；○ 仅 B0 12 格＋B1 6 格）；每审核区×审核窗口 ≥1 个"完整存在"（可玩或 full AI/网络/复合内容）；每内容区 ≥2 个可玩/完整存在席；不足/例外须区域史签核并登记；○ 格必须交付 full 内容（区域—年代包＋AI 聚合政体/社会＋世界网络边＋明确标注的复合处境＋可读史料与争议），不得冒充可玩、不得当薄档/占位；薄档/复合处境仅限批准情形并逐格标理由，`thin+复合` 建议 ≤全部格子的 1/4；覆盖报告列出全部缺口，不静默降级、不删洲删档；**W0 唯一号表（以 world-scope 的 54 为唯一数；区域史已确认不并行第二个数，后续拆分按 W0 号表一次性回填）未定案不得冻结/开工**。

### 1.3 共享规则 / 史实内容 / 模板生成 / 程序推断

| 层 | 放什么 | 不放什么 |
| --- | --- | --- |
| 共享规则（`sim-kernel`，不属内容包） | 六环箭头与延迟、LOD 升降、`can_generate_current`、事件触发、类型化效果钩子、年代档时钟/转换、谓词求值、H 绑定、确定性随机 | 任何文明名、政体脚本、逐文明剧情 |
| 史实内容 | 区域生态与生产条件事实、关系实例与条款、传统文本/仪式/概念、行动者/机构/场域、席位与继承图谱、具名事件与来源 | 通用 0–5/0–3 分数、固定加成表、文明等级 |
| 模板/生成语法 | 思潮形成语法（条件/载体/机构/渠道/命名规则/分裂融合衰亡）、政策模板、事件/世界进程模板、行动者/场域/机构原型、H 模板 | 把模板当作固定家族清单或"任意文明任意时代可点"的科技树 |
| 程序推断 | L1 聚合、远方世界进程、AI 决策、分裂/融合/衰亡实例、事件演化 | 不写进预置内容、不冒充史料；日志留证据与来源引用 |

### 1.4 并行写权：让多个子代理互不冲突

1. **一包一写者**：一个文件只有一个 `owner`；他人只读。共享库由"库管理员"单写；`spine`、ID 注册表、术语注册表、覆盖矩阵由**唯一整合者**单写，其他人通过 `requests/*.jsonl` 提申请，不直接改。
2. **ID 命名空间（按 `world-scope-v81` 终稿号表）**：`audit_region`（9）、`op_zone`（13，`OZ-01…13`）、`subregion`（54）、`seat`（120，`seat.<opzone>.<slug>`）、`band`（B0–B5）、`network`（14）、`successor_edge`（约 450–600）；条目 `region.<code>.band.<B0–B5>.seat.<slug>`、`seat.<slug>`、`net.<family>.<n>`、`trad.<region>.<slug>`、`curr.<seat>.<slug>`、`pol.<type>.<slug>`、`know.<domain>.<slug>`、`evt.<region>.<slug>`、`succ.<seat>.<slug>`；共享库/档案 `lib.<kind>.<domain>.<slug>`、`dossier.<region>.<slug>`（登记后生效）。ID 全局唯一、稳定、无语义改名；同义名/今语注进 `aliases`。
3. **只引用不复制**：`seat` 只写 `dossier_ref`、`area_era_ref`、`tradition_refs`、`current_refs`、`policy_refs`；不得在席位包里重写一份文明档案。跨包引用必须已存在（`E-REF` 拒收）。
4. **覆盖层仅限文本**：`overlay` 只允许改 `editorial/player` 文本与本地化，不允许改机制字段、条件、钩子；机制修改必须回到原包/任务卡。
5. **单写者注册表**：新 ID 由任务卡附带 `requests/ids`，整合者统一登记后回执；合并器只接受登记过的 ID。这样 8 个并发作者（乃至 20+）互不覆盖。

### 1.5 防止"几十份互不相干的切片"

- **同一个世界，不是 64 个小世界**：每个入口年的世界都有一个由 spine 生成的快照：当时存在的席位/政体以 AI 或可玩存在，其余为 AI-only/世界体系实体；世界在开局时已在运行（开局前史来自档案与时间轴），不是空白地图。
- **档案跨年代/跨席位复用**：同一社会在不同年代是同一档案的不同处境，不是复制三份；跨代差异由条件、机构、行动者与 `current` 的演化产生。
- **跨区体系包与 14 条网络贯穿所有局**：6 个跨区体系包＝季风—印度洋、丝路—草原、地中海—大西洋—太平洋（海洋连接）、宗教—学术—印刷、生态—疾病—大交换、奴隶—殖民—强制劳动；14 条网络分 6 族（贸易—金融、迁徙、宗教—观念—学术、技术—知识、生态—疾病、强制—殖民）。世界进程（大迁徙、疫病带、气候、商路兴衰、技术传播、殖民扩张）在 L0 运行，向 L1/L2 传播；不存在"我的文明独立于世界"。
- **共享术语与翻译链**：概念借用必须写 `translation_chain`（原词→译词→本地重解→排斥/本土化）；这既防切片，也防把现代概念硬套。
- **覆盖矩阵闭合**：13 内容操作区×6 年代档每格必须有 `●（可玩席）/○（完整 AI·世界网络·复合处境内容；○不是可玩入口，不是薄档/占位）`；`world-scope-v81` 修后基线 60●/18○ 不得静默削减（○ 仅 B0 12 格＋B1 6 格）；○ 格须 full 内容；薄档/复合处境逐格审批并标理由，`thin+复合` 合计建议 ≤1/4；不得静默删洲、删时代、删席；覆盖缺口、未审批的降级全部列入覆盖报告，缺口＝未完成。可玩席位必须至少有 1 条网络边与 1 个可接触邻体；W0 唯一号表定案前不得冻结。
- **入口与世界的单向关系**：入口是"年代入口 → 大区（可选）→ 处境/执政席"；"看世界"从席内出发，经网络与可见性展开，不并列成"文明百科"。

## 2. 数据/内容 schema

> 命名以 `systems-design-v81.md` §5 与 `world-scope-v81` 为准；下列字段是内容作者的任务契约。所有条目带通用信封：`id、kind、labels{locale}、evidence_refs[]、evidence_status（attested|debated|inferred|composite|fictional-fixture）、sources[]、valid_from/to、visibility、internal{}、player{}、version、aliases[]`。`internal` 只放机制/谓词/证据引用，`player` 只放本地化文本 ID 与事实；`internal_only` 量化必须同时有 `scope（同区域×同部门×同时代）`＋`context_justification`（为什么这个量在此处境有意义），禁止跨文明/跨时代比较，禁止玩家可见/格式化为条或排名（lint `E-QUANT-004`）。

### 2.1 区域/社会/时代/席位

- **`region_cell`**（系统稿 `region_unit`）：`id、area、subregion、ecology{terrain, climate, water, soil, minerals, routes}、population{estimate, range, year, source}、settlements[]、production_fact_refs[]、carrying_constraints[]、network_node_refs[]、neighbor_refs[]、rollup_fields[]`。区域单元是运行单位；次区域是内容归属；村庄只在证据文本中出现，不作为状态对象。
- **`area_era`**：`id（area×band）、band、years、clock{years_per_period, years_per_generation, node_cadence}、active_conditions[]（该档存在什么/不存在什么，用事实与条件写，不写"解锁"）、forbidden_concepts[]（负清单）、positive_examples[]（至少 2 个本档可能出现的 `current` 实例）、composite{is, note}、transition_conditions[]、society_refs[]、thin{reason}`。
- **`dossier`**：`id、names{endonym, exonyms, period}、composite_mark（composite|mixed|none＋理由与"何者据证/何者复合"）、real_name_status（attested|debated|archaeological|composite_fictional）、composite_provenance、prototype_refs[]、basis（earth-historical|earth-grounded-composite|fictional-composite|composite-fixture）、fictionalization_note、region_refs[]、production_facts[]、relation_instances[]、tradition_refs[]、actor_refs[]、institution_refs[]、internal_differences[]（≥2 个区域/群体差异）、conflicts[]（≥1 条有证据的内部冲突）、external_links[]、succession_graph[]（3–6 条）、seat_refs[]、currents_by_era[]（起讫/载体/机构/渠道/诉求/对立者）、sources[]（label/url/type/access）、evidence[]（史实依据与来源：考古/文献/口传/研究，含不确定标注）、disputes[]（学术争议）、source_confidence、recorded_by[]、silences[]（必填：谁没被记录、为何、证据状态、记录者/视角；无沉默须写 `none`＋理由）、counterfactual_marks[]；`evidence_status` **逐条**标注（不只整篇）`。审校字段：`must_not_collapse[]`（必须保留的内部差异/争议点）、`key_debates[]`（史学争议与阵营）、`sensitivity_notes[]`（人身占有/暴力/殖民/性别等高风险提示）、`avoid_list[]`（本档案禁止滑向的刻板说法）。
- **`seat`**：`id、dossier_ref、area_era_ref、start_year、entry_year（E0–E9）、arena{forums[], vetoes[]}、ruling_coalition、initial_goal_cluster_refs[]、initial_current_refs[]、in_force_policies[]、actor_refs[]、entry_card{who_rules, promise, who_waits_for_failure, debts, bottlenecks（2–3 条事实引用）, undercurrents, paths, regions, world_mode}、horizon、visibility、composite_note、evidence[]（史实依据与来源：考古/文献/口传/研究，含不确定标注）、disputes[]（学术争议）、composite_mark（composite|mixed|none＋理由与"何者据证/何者复合"）、source_confidence`。**W0 字段 `evidence[]/disputes[]/composite_mark（composite|mixed|none＋理由）/source_confidence` 以 `world-scope-v81` §4.4 为准**；regional 的 `real_name_status/composite_mark/composite_provenance/evidence_status` 作映射。

### 2.2 F 生产条件（事实，不是 0–5 分）

- **`production_fact`**：`id、region_id、domain（农/牧/矿/工/商/财/学/军/运…）、aspect（人/器/知/合/地/安，分析标签非分数）、statement、evidence（具体事实/征候）、magnitude{value, unit}（有史料时：户、亩、粮储月、税率、册籍数）、carrier（谁持有/执行）、constraint、trend（改善/恶化/持稳＋证据）、valid_from/to、sources[]`。
- **领域量寄存器**：按 `systems-design-v81` 的 `pop, food_stock, harvest, land, irrigated_land, livestock, tools, coin/money_stock, tax_revenue, debt, troops, officials, schools, texts, presses, roads/routes, granaries, epidemic_state` 等声明；每个时期包声明本区本档适用哪些量及单位。**内容不写 0–5 能力带**。若内核确需局部 rubric，必须 `rubric_id + scope（同区域×同部门×同时代）+ anchors + basis_facts[]`，只能同域比较、隐藏、不可加总/不可外推；玩家只看事实、征候与证据。
- 知识/技艺用 `knowledge_item`：领域、内容、承载者（行会/书院/寺观/经院/军营/商号/官僚/家族）、口传/抄本/印刷/标准、传播/垄断/压制/失传状态、条件与来源；无研究点、无"研习解锁"。

### 2.3 R 关系组合

- **`relation_instance`**：`id、region_id×sector、type（7 类基础：亲属公社、游牧、小农/小商品、依附农/农奴、人身占有、贡赋—再分配、雇佣；再加本地变体：种姓劳役、寺田佃作、屯田兵户、种植园奴工、包税、债役、学徒契约等）、fields{占有/控制、劳动与强制/同意、剩余提取与分配、交换/信用/再分配、成员资格与退出、合法化与反对}、terms（租/税/役/息/贡/什一/口粮/工资等具体条款）、predominance（主导/并存/次要/边缘/残余，事实＋依据）、coexistence（互养/互蚀）、reversal_paths（回潮路径）、recent_changes[]、sources[]`。
- 内部份额如需要，只能 `internal_only`，写清"同区同期用于模拟的估计及依据"，不显示、不跨文明比较。无固定"＋X%"效果。

### 2.4 I 思想资源与当下思潮（二分）

- **`tradition`（长时段资源）**：`id、本地名、category（宗教/礼法/亲属伦理/经典/哲学/法律/习俗/外来）、provenance（时代×区域出处）、texts{oral, written}、ritual/symbols、concepts[]（术语 ID）、carriers[]、institutions[]、status（存续/边缘/受压制/流散/复兴，事实＋证据）、reinterpretation_evidence[]、translation/transmission_chain[]、sources[]、linked_currents[]（多对多：同一传统可被多个 `current` 援引/误读，一个 `current` 也可援引多个传统）、misreadings[]（被误读/重解证据）、reachability{seat_refs[], year_window, path, rarity（common|rare|high_threshold|counterfactual|never）, basis}`。**不得**直接当家族数/支持度。
- **`current_idea`（当下思潮/运动；本稿简称 `current`）**：`id、context{region, era, society/seat}、local_name（emic，当时话语）、gloss（今语注释，仅词表/资料用，不当时代标签）、claims{authority, obligation, wealth/labor, family/gender, sacred/ritual, membership}（可为空/不适用，但须显式）、derived_from{tradition_refs[], concept_refs[], text_refs[], formation_schema_ref, triggering_facts[]}、linked_traditions[]（多对多）、interface_hooks[]（对合法性/目标词汇/政策可行与阻挠/行动者动员与组织/压制—收买—反噬/载体利益的类型化钩子＋条件参数；数值由系统算，内容不写数值）、carriers[]、organizations[]、institutions[]、channels[]、patrons/resources[]、actions[]、texts_slogans[]、stance_to{relation, goal, policy}、allies/opponents/repression/co-optation、factions[]、recent_evidence[]、appears_if、cannot_if、status（常设机构/刊刻/地下/多派/仅流动讲道等事实）、sources[]、reachability{seat_refs[], year_window, path, rarity（common|rare|high_threshold|counterfactual|never）, basis}`。必填缺项即拒收。**无 support%、无组织度 0–4、无固定家族/固定数量**；一个社会可并存多股，也可能是零股/无名怨望/仅流动讲道；个人可同时受多股影响；不按配额/每代新增。**对应观念研究四重校验**（名称/语义、制度/载体、物质/法律关系、谱系/证据）。
- **`program`（纲领；current→program→G 的中间层，按 `systems-design-v81` 附录 G.2 为一级 schema）**：`program_id（id）、emic_name（当时称法）＋gloss（今语注释）、source_current_refs[]、tradition_refs[]/concept_refs[]（援引哪些传统/概念/文本/仪式）、claims/diagnosis、goals[]、means[]、timetable（时间表/优先序）、supporters[]/bearers[]/organizations[]/patrons[]、beneficiaries[]/burden_bearers[]（谁受益/承担/未计入）、opponents[]/rivals[]、relations_to_R/G/P、conditions{appears_if,…}、evidence_refs[]、parent/split/merge_refs[]、status（emergent/organized/co-opted/suppressed/faded/revived）、provenance/反错置、interface_hooks[]`。**一个 formation/current 可生成多个 `program`；一个 `program` 可跨多个 current/联盟/传统；`program` 不是主义标签**；无证据/无 emic 名/违反反错置不生成。`program` 与联盟利益/依赖/外部压力结合生成 `goal_cluster`（`goal_claim.genealogy.program_refs[]` 必填）。**钩子（最终 ID，附录 F.1/G.2）**：`add_program`（须条件/证据/emic 名/来源）、`update_program`（改目标/手段/时间表/支持者/承担者，留证据）、`dissolve_program`（并入/被收编/消亡，保留历史）、`link_program_goal`；`add_goal_claim/interpret_goal/deviate_goal` 参数用 `program_ref`（兼容 `program_refs[]`）；`add_policy_clause`/`add_coalition` 可引 `program_refs[]`。**谓词**：`program_active(polity/region, program_id)`、`program_backed_by(program, actor/org)`、`program_goal_refs(program)`、`program_means(program)`、`program_timetable(program)`、`program_conditions_met(program)`、`current_has_program(current, program)`、`goal_program_refs(goal_claim)`。
- **`formation_schema`（生成语法候选库，不是家族；非固定数、非配额）**：`id、scope{allowed_era_bands[], allowed_regions[]}（允许的时代×区域）、origin_cases[]（起源案例）、required_concepts[]（术语）、appears_if、cannot_if、forbidden_contexts[]（不可套用条件）、carrier_roles[]、institution_types[]、channel_types[]、claim_slots[]、naming_policy（用当时话语，禁现代标签）、split_if、fuse_if、decline_if、anachronism_guard、测试样本（≥2 个不同时代×区域，含非欧）`。共享语法只是**候选**；**起始约 24–32 个只是候选库的初始规模，不是配额/目标/必须齐全的清单，不按文明或时代设配额**、可增删；每个可产出零到多股，也允许零 `current`/无名怨望/仅流动讲道；可直接手写独特 `current`（`unique`）。模板只给生成条件与命名规则，不给口号清单；其产出**不得计入**"家族数/支持度/组织度/配额"。
- **`term`（术语/概念注册表）**：`term_id（id）、display_term（label）、misuse_class（A 绝对误用/禁作标签；B 条件门控；C 词义转换/须改具体词）、first_plausible_period（provenance 最早可考语境）、applicable_regions（allowed_contexts）、required_conditions[]（semantic_requires）、required_carriers_institutions[]、forbidden_contexts[]（forbidden_before）、replacement_terms[]、translation_chain[]、evidence_refs[]（sources）、notes；另保留 kind（概念/制度/名称/技术）、aliases[]、modern_gloss`。区域史审核给的例子：**A 类**如"石器时代自由主义/原始人/野蛮人/文明等级"；**B 类**如"自由主义（最早 19 世纪初：Spanish liberales 1812；英国自由党 1859；需个体法律主体＋契约市场＋印刷/公共讨论＋代表制度＋国家—教会或领主权力分离＋商业城市/文士＋宗教改革/启蒙）""民族主义（大众民族主义 18 世纪末—19 世纪）""社会主义/共产主义（1820s–1840s，1848《共产党宣言》；需工业资本主义、工人阶级经验、组织与文本）""人权（18 世纪起）""民主（雅典 dēmokratia 前 5 世纪仅及公民；现代代议民主 18–19 世纪）""意识形态（1796/19 世纪）""公民社会/公共领域/舆论（需印刷/报刊/结社/沙龙/议会）""世俗主义（现代范畴）"；**C 类**如"封建/种姓/奴隶制/资本主义/现代化/工业化/部落/酋邦/帝国/专制/阶级/宗教/文艺复兴/革命/全球化/世界体系"须限定语境或改具体词（等级/身份/依附农/小农/雇工；jāti/varna 与具体地区；人身占有各形态；商业—信用/官营工场/原始工业化；具体朝代与法/礼/道/祭祀）。借用须注册 `translation_chain`（如晚清严复 1890s 引入"自由"、明治自由民权 1874、青年奥斯曼 1860s、印度 19 世纪后期）；不是一刀切禁词，而是 **A 禁用、B 过门、C 改词**。生成门控：**不满足 `required_conditions`＋载体不得生成**；名称须当时话语，或明标"后世分析标签"；**禁"前自由主义/前民族主义"式预告**。
- **生成闸门 `can_generate_current(context)`**（系统稿 §5）：① provenance/时代—区域允许（禁止现代范畴无中介套用）→ ② `tradition` 中有可援引概念/文本/仪式 → ③ 有担纲群体/机构/渠道（或可由行动者与资源新建）→ ④ 有怨望/经验与机会（危机、继承、战争、印刷、商路、传教、殖民等）→ ⑤ `appears_if` 满足。任一关键项缺 → 不生成命名思潮（可保留怨望/骚动/请愿/地方行动为经验，不贴思潮标签）。**"石器时代没有自由主义"**：自由主义所需术语 provenance 未到、`semantic_requires`（个体法律主体、契约/市场、印刷或公共讨论空间、代表/参与制度、国家—教会或领主权力分离、商业城市与文士网络等）在该语境不存在、也无经翻译链借用的载体；闸门在①/②即失败。中国古代的"民本""变法"、阿拉伯—伊斯兰的"协商/公议"、各地"习惯法/村社议事"是独立生成，不用现代标签预告。
- **跨文明借用 `borrow`**：必须绑定实际 `net.<family>.<n>` 网络边、`translation_chain`（原词→译词/误读→本土化→排斥/再解释）与具体载体（人/机构/文本/使节/商旅/传教/留学/俘虏等）；无网络边/无载体/无译词证据不得凭空出现；借用可以超前/滞后，但不能靠改名放行不满足 `semantic_requires` 的现代概念。

### 2.5 G 目标簇

`goal_cluster`：`id、seat_ref、statement（当时话语）、genealogy{program_refs[]（必填）, current_refs[], coalition_interests/dependencies[], external_pressures[], path_dependencies[]}、supporters[]（谁得利/组织/资助）、payers[]、opponents[]、promise、criteria[]（谁按什么判准检验）、horizon、tensions[]、test_state（未检验/部分兑现/失信/被重新解释/被夺）、reinterpretation_options[]、deviation_cost{联盟/思潮代价}、evidence[]`。**数量随情境不固定**（不写"每席 2–4 个"）；由 `current→program`×联盟利益/依赖×外部压力×路径生成；目标 b 生成用 `program.goals/means/timetable/supporters/burden`；改弦/偏离同时更新 program 支持/联盟/证据；AI 同规则；玩家 b：选/组合/解释/偏离/改弦付代价，不设自由目标菜单与终局分数。

### 2.6 P 政策/改革 + 行动者/场域

- **`policy_template`**：`id、domain（14 类，按 world-scope：财产、劳动、义务、税役、教育、宗教、军事、贸易、土地、成员、知识、对外、货币信用、基建；各类下列历史变体，约 140 条）、name、proposed_by（行动者角色）、forum_requirements/vetoes、executors/org、clauses[]（改什么权利/义务/条款）、payments{who_pays, who_benefits, unaccounted[]}、delays、distortion_directions[]、conditions[]（**用事实/谓词清单，不用 N/D/L/C/K 数字**）、if_no_action、reversibility、variants[]（本地变体）、cross_context_examples[]（至少若干 A/B/C/D 异境异果示例，带来源）、effect_hooks[]（类型化钩子 ID ＋ 参数语义，内核计算数值/份额/义务）、applies_if（地区/年代条件）、sources[]`。**禁 `effects` 数值表、`tier`、`unlock`、`support`、固定加成**；同一模板在不同 F/R/I/联盟/执行者下结果不同。
- **`actor`**：`id、name、archetype（统治联盟/中间人与执行者/生产者/被占有被排除者/观念与知识行动者，可重叠）、position{region, relation_instance_refs[], identity/org}、resources[]（土地/劳力/粮食/资本/信用/教产/武装/官职/选票/信息，具体量或事实）、organization{type, reach}、channels[]、exit_options[]、venues[]、demands[]、red_lines[]、posture、alliances[]、rivals[]、evidence[]`。行动者是组织化角色/联盟，不是"每人一个 agent"。
- **`venue`**：`id、name、who_enters、procedure、veto_points[]、scope、records/leakage、active_when、evidence[]`。
- **`institution`**：`id、type（书院/寺观/教会/经院/行会/议会/军营/官僚/公司/教会法庭/村社…）、carrier、rules、resources、venue_refs[]、creation_conditions[]、evidence[]`；**生命周期字段**`lifecycle{capture[]、co-optation[]、reinterpretation[]、corruption[]}`（每条：触发条件、谁获利/谁承担、证据、后果），条件满足才可建，也可被俘获、收买、重解、腐化、被替代——**机构≠静态功能**；`carrier` 同样是可变的社会群体/网络，不是固定职能槽。

### 2.7 世界网络与事件

- **`network_node`**：`id、type（港/绿洲/渡口/都城/圣地/矿/市集/学院/兵站…）、area/region、throughput{goods, people, ideas, knowledge, disease}、controller、reachability/visibility、active_period、evidence[]`。
- **`network_edge`**：`id、family（贸易—金融/迁徙/宗教—观念—学术/技术—知识/生态—疾病/强制—殖民）、channel、from/to、carried{goods, people, knowledge, ideas, disease, coercion}、direction、travel_time、tolls、chokepoints、controllers[]、risks、active_from/to、change_conditions[]、variants[]、sources[]`。14 条主干网络是六环的外部耦合，不是"外交分/贸易加成"；在 L0/L1 运行，向 L2 传播货物、人、知识、冲击。
- **`event_template`**：`id、category（王朝/继承、迁徙、瘟疫、气候、战争、商路、宗教、技术、发现/殖民、社会冲突…）、trigger{all/any/not, facts/predicates/network state}、signals/portents[]（前兆，玩家可见须经可见性）、horizon、scope（region/polity/network/world）、effect_hooks[]、consequence_refs[]（H）、memory、repeatability、variants[]（本地命名/角色替换）、historical_anchor{year, place, fidelity: likely|contested|counterfactual, apply_if, deviation_note}（可选"史实锚点"，不强制）、sources[]`。触发按结构/条件/前兆，不是随机卡或道德考验；史实锚点只是"史例注释"，不锁死结局。
- **`world_process`**：长程进程（大迁徙、疫病带、气候波动、商路兴衰、技术/观念扩散、殖民—帝国扩张等）：`id、scope、conditions[]、stages[]、propagation_rules、anchor_refs[]、evidence[]`；供 L0 粗粒度与远方世界使用，可按条件偏离史实。

### 2.8 H 后果条目

`consequence_template`：`id、who_orders、who_executes、who_bears[]（含被排除者/未入账者）、harms[]（死亡/伤残/失地/迁徙/饥荒/家庭分离/强制劳动等）、magnitude{value/range, basis}（有史料给具体数/区间，不编造）、distribution、text_concise、text_explicit（简略/具体两档只改叙述）、mechanism_effects[]（两档机制效果同源）、sources[]、contestation、memory、accounting（谁被计入/未计入）`。H 是账，不是"善良分/解放得分"。

### 2.9 玩家可见文本与内部数值分离；版本与本地化

- **三分离**：`internal`（谓词、钩子、证据 ID、`internal_only` 量）、`editorial`（来源、争议、可靠性、谁被记录/谁沉默）、`player`（本地化文本：一句事实、谁在说、机构、渠道、诉求、最近证据、代价/承担；具体量必须带单位、范围、时点与出处）。UI 只读 `PlayerView` 选择器输出，不直连内部字段；禁止显示总分/排名/文明等级/支持率/现代化指数/研究进度；`display_quantity` 无单位无出处即报错。
- **可见性**：`visibility（public|court|rumor|secret）＋reveal_via（查访/遣使/观风/商旅/传教/战争/书信）＋known_by`；世界页只给玩家可知部分（`WorldView(seat, t)`：本政体诸地、已接触列国[要什么/我们要什么/近况/通道/可达性/和战盟约事实]、世间在动[外生/传播/远方/战和/迁徙/疫病＋来源＋预计到达]、通道、未闻之地；无世界总分）。
- **本地化**：文本按 `text_id` 分语言（zh-Hans 起，zh-Hant/en 可后加）；地区自称/当时称谓进 `names`（endonym 优先，exonym 标注），现代对译只作"今语注"；本地化审校含术语一致、时代语域、中性文风；文本预算（首屏/单条/证据面板）由交互稿定，超限先删字段不加长。
- **版本**：schema 主版本、内容 semver、术语/命名注册表版本；存档记录 `world_id、snapshot_id、seat_id、branch_id、content_versions、years`；`request`/`overlay` 变更留痕；`status` 只有审校通过才 `verified/frozen`。

## 3. 规模与运行

### 3.1 世界状态怎么表示

`world_state`（与系统稿同本体）：`time{year, area_band{}, clock{}}、areas{}、regions{}、polities{}、relations{}（政体间和战/盟约/朝贡/教会关系，结构化事实非分数）、networks{}、tradition_state{}、currents{}、actors{}、goals{}、policies{}、knowledge{}、events{}、memory{}、rng`。**不给每个村庄、每个个人建模**：人口是区域×分层（小农/佃雇/家内/被占有等）的合计与事实；行动者是组织/联盟角色；村庄、人物只在证据文本与具名事件中出现。区域单元（`region_cell`）以 13 内容区/54 次区域为骨架，再按政体/生态/年代切出约 120–160 个运行单元（`world-scope-v81` 容量口径；待冻结）；单快照活跃约 60–100 个。世界状态只存 ID、事实、具体量与关系；模板与预置条目留在内容层。

### 3.2 模拟 LOD 与 AI 世界

| 层 | 对象 | 更新 | 内容/规则 |
| --- | --- | --- | --- |
| L3 焦点 | 玩家执政席＋当前节点/所在地 | 按拍/年/期内逐年 tick；节点逐步 | 六环全量、全部行动者/场域/条款/思潮/事件/H、证据面板 |
| L2 详细 | 玩家政体＋已接触的邻体（使节/商旅/战争/结盟/传教/学术/移民关系），3–8 个 | 每年或每期；遇到战争/危机加频 | 同一六环与谓词；行动者收拢为 8–12 个关键角色；当下思潮完整展开通常 0–4 条，其余为摘要/潜伏；政策/目标全字段但叙述较粗 |
| L1 聚合 | 其余世界约 60–80 个 AI-only/世界体系实体与区域聚合 | 每期（拍长随年代档）；转换检查按年 | 领域量合计、主导关系与条款摘要、机构/传统/`current` 摘要、目标/外部联系、危机标记；AI 用同一谓词/规则，无脚本、无隐藏加成 |
| L0 世界 | 全部 14 条主干网络（6 族）、6 个跨区体系包、世界进程、全球条件 | 每期/每档 | 网络流、迁徙/疫病/气候/技术传播/殖民扩张等；向 L1/L2 传播冲击 |

- **升降级**：接触/战争/结盟/传教/商贸/移民，或玩家查访/遣使/观风 → L1 升 L2；L2 的构成必须由该政体的档案与聚合事实展开（`rollup_fields` 指向 L2 事实），**不凭空造值**；降级时保留合计、证据与损失标记；远方世界不停摆，粗粒度也在变。AI 政体在 L2/L1 用同一套六环与条件规则选择行动；L0 的世界进程按条件与史实锚点生成的"倾向"运行，可偏离、可被玩家改变。每个快照按起始年生成活跃政体与 60–80 个 AI-only/世界体系实体；政体崩解时按 `succession_graph`（每席 3–6 条）生成继任席，也可由世界 AI 产生新席。**AI 世界每期/每代更新**：L2 每年/期；L1 每期；L0 每期/档；年代档转换条件每年检查。
- **不造变量的两条硬规矩**：L1 摘要必须带指向 L2 事实的引用，展开时只用这些事实；AI 生成的新事件/新思潮必须有来源、条件、前兆与证据，不能以"随机"冒充历史。

### 3.3 对象数量估算（完整 A 基线，随 world-scope 落盘回填）

| 对象 | 数量基线 | 说明 |
| --- | --- | --- |
| 内容区（审核区）/次区域 | 13（9）/ 54 | 另全球海洋/极地公域只作网络 |
| 区域单元（运行） | 约 120–160 | 次区域×政体/生态切分；单快照活跃 60–100；容量口径待冻结 |
| 可玩起始席 | 120 可玩席（64 主＋56 同批） | 每内容区 1–9（主名单：①6 ②4 ③5 ④5 ⑤5 ⑥7 ⑦9 ⑧8 ⑨3 ⑩4 ⑪4 ⑫1 ⑬3）；10 个入场年段；两组同规格同批、同属 canonical 范围，不分先后/DLC |
| 换席/继任边 | 450–600 | 每席 3–6 条，可被世界 AI 新生成 |
| AI-only/世界体系实体 | 60–80 | 游群、小城邦、港口、商团、教团、公司、部落联盟等 |
| 区域×年代格 | 78 | 60●（可玩）/18○（完整 AI·网络·复合处境内容；非可玩入口/非薄档）；B0 1/13、B1 7/13、B2–B5 13/13 |
| 跨区体系包 | 6 | 按 `world-scope-v81` 名单：季风—印度洋、丝路—草原、地中海—大西洋—太平洋、宗教—学术—印刷、生态—疾病—大交换、奴隶—殖民—强制劳动 |
| 世界网络 | 14（6 族） | 节点约 100–160（内容侧工作估） |
| 社会/政体档案 | 待冻结（工作估 50–80） | 跨年代、跨席复用 |
| 政策模板 / 知识技艺 | 约 140 / 400–500 | 14 类×历史变体；知识有承载/传播/失传 |
| 事件模板 / 节点模板 / 世界进程 | 250–350 / 30–40 / 30–50 | 世界进程为内容侧补充；含触发、前兆、H、可选史实锚点 |
| 传统 / 初始 `current` | 700–1000 / 数百 | 后者按席具名 0–10 股不等（无固定数；L2 同时完整展开预算通常 0–4 条，其余摘要/潜伏）；运行期实例由语法生成，不预写；`current` 条件条 400–600 |
| 形成语法候选 / 行动者 / 场域 / 机构 | 约 24–32（可增删，非配额）/ 400–700 / 20–30 / 80–120 | 行动者为集体角色，不是个人；后三者内容侧工作估 |
| H 后果模板 | 150–250 | 两档文本同机制 |
| 事实条目 / 来源引用 | 2,500–4,000 / 2,000–4,000 | 核心席 5–10 来源/席，区域/共享库/体系包另计；每条事实 1–3 来源；争议标注 |
| 文本量 | 约 150–190 万字 | 120 席×9–12k≈108–144 万＋区域格 12–15 万＋体系包 5 万＋共享库 25–30 万（world-scope 修后 §0 口径；其 §4.1 待同步，以终稿为准） |

**表注**：数量以 `world-scope-v81` 修后终稿为准（现 §0：13 区/54 次区域/78 格/120 可玩席＝64 主＋56 同批/60–80 AI/14 网络/6 体系包/150–190 万字/180–230 工作包；共享库条目按 §4.1 终稿：政策约 140、知识 400–500、事件 250–350、节点 30–40、继任边 450–600、传统 700–1000、思潮条件条 400–600）。世界架构给出的"每席思想资源 5–8、当下思潮 3–6、目标簇 2–4 等"是**规模估算/验收带，不是规则配额或上限**（总监红线：数量随情境不固定）；dossier、行动者、场域、机构、事实条目数为内容侧工作估，待冻结回填。

### 3.4 计算、存储、内容加载预算

- **状态**：活跃区域 60–100、政体/世界体系实体约 60–90（含 L2 与 L1 的 AI 实体）、14 网络；状态快照 ≤ 5–10 MB，压缩存档目标"几十 MB 量级"（含日志/内容版本，以 `systems-design-v81` §5.4 实测为准）；日志滚动压缩；加载 ≤ 2 秒（热缓存目标）；内存目标 ≤ 150–300 MB。
- **结算**：内容层设计目标：L3 ≤ 50 ms、L2（3–8 政体）≤ 100 ms、L1（约 60–80 聚合）≤ 30 ms、L0 ≤ 10 ms，合计建议 ≤ 0.3–0.5 s/拍；系统稿上限为"单拍约 1 s 数量级"（以实测公开为准）；节点结算 ≤ 0.5 s；E0→1900 约 248 拍靠静观批算/增量更新，不按 248 拍线性形成交互等待。确定性：所有随机由种子＋调用点决定，同输入同输出，日志可回放。
- **内容加载**：索引（ID/称谓/引用/覆盖矩阵/术语）≤ 5 MB 常驻；按需载入当前大区×年代格、相关档案与席位；共享库按需载入领域包；当前与后续 2 个年代档预取；邻区预取 1 个；单格文本 ≤ 1.5 MB；全语言资产分语言打包、懒加载；总文本资产 ≤ 30 MB/语言（压缩后）。
- **AI 预算**：每拍 AI 决策与传播 ≤ 30 ms；L1 聚合不使用逐行动者细算，只维护合计＋结构事实；当某 AI 政体进入 L2 时由档案展开；禁止全局 O(政体×行动者×地区×思潮) 的全量细模。压力测试用"64 起始席＋60–80 AI 实体＋14 网络"的完整骨架，而不是五文明夹具。

### 3.5 一局、多起点、多时代如何衔接

- **世界线**：时间约前 10000→1900 为主盘；20 世纪 1914–2000 为完整扩展（可选，同一世界/系统/史评）；10 个入局年段（E0 前 10000、E1 前 3500、E2 前 1200、E3 前 500、E4 公元 500、E5 1000、E6 1200、E7 1450、E8 1750、E9 1800）；所选入局年走到 1900 终年；拍数约 E0 248、E2 176、E4 108、E7 60、E8 30；静观跳拍，真决策约 50–80 次。所有入口都是完整起局，无解锁、无"先玩一个"。
- **年代档**只作日历＋拍长＋可用情境库：`area_era` 提供 `clock` 与条件目录；每区/每政体挂 `era_context_id`，**不设全局自动升级**；同一年不同区域可处不同档；条件满足才切换/并存，可停滞、倒退、被征服。切换只改可用内容、情境、时间粒度、思潮资源与条件，**不直接加 buff**；旧制度、传统、关系、记忆全部保留（路径依赖/沿革）。转换条件由时代包声明（文字/冶铁/城市/印刷/工业能源/殖民接触等，不是科技树）。
- **同一世界的多起点**：共享 `world_id`、spine、术语、网络、档案前史；每次开局从入口年快照出发，后续是各自的历史分支，不互相强制；"另开执政席"可在同快照换席（同一世界、同一年，换一个可玩/继任席），也可换入口年（同一世界、另一时段起点）；存档记 `world_id/snapshot_id/seat_id/branch_id`。被推翻/被征服时，按继任图谱或征服者/继任政体接续，不能接续则给失败终点＋多维史评（结局 d）。
- **跨档承接**：`era_context` 切换时由内核逐项携带：F 事实与领域量、R 实例与义务、机构、传统/`current`、行动者/联盟、目标、债务与记忆、网络边；只新增/停用内容目录，不重置世界。历史锚点是可选"史例"层，默认不强制。
- **拍长**：按 `systems-design-v81`：约 250/50/25/20/10/5 年随档切换（档内可±；引擎最小记账 1 年，节点步 1 年）；静观跳拍，真决策 50–80 次；不把"到达某年代档"当进步。

### 3.6 旧内容复用与重写清单（v5 资产分类）

| 资产 | 处置 | v8.1 落点/理由 |
| --- | --- | --- |
| 数据驱动包注册/聚合（`manifest.js` 模式）、内容校验脚本思路 | **保留并重写** | 升为 `pack_manifest`＋content lock＋命名空间＋单写者注册表；是并行的基础 |
| 存档结构/版本迁移、确定性 RNG、回合流水线钩子、构建（esbuild 单文件） | **保留改造** | 存档加 `world/snapshot/seat/branch/content_versions`；流水线改按年代档时钟与 LOD；引擎模拟部分重写 |
| 通用 UI 外壳/部件（顶栏、折叠、焦点、响应式、局面/资料/回应三栏） | **保留通用部件** | 交互稿另定 A 版信息架构；内容只供字段与可见性 |
| `docs/CONTENT_SOURCES.md` 来源台账写法 | **保留为模板** | 全部条目重新核源；不沿用旧结论 |
| 18 国体（`polities.js`） | **改造为描述性词汇** | 不再"单选升级/效果"；可作 `polity_form` 与场域/继承/成员资格/承认的词汇，按条件与历史审校增删；去欧洲中心排序 |
| 143 条方略/文教（92 政策＋48 文教＋核心；以仓库清点为准） | **重写，原料再用** | 重编为 14 类×历史变体（约 140 条）条件化政策模板；剥掉 `effects` 数值、`tier`、派系支持、`unlocks`、研习/调查管线、固定"走样=减益"；`history.cases/limits/prototype` 经核查后可作史料段落；`effect key` 表全部弃用；旧标签不直接入库存量 |
| 79 科技（`tech-a/b/core`） | **重写，少数条目作种子** | 改为 400–500 条知识/技艺条目（承载者/掌握/传播/垄断/压制/失传）；剥掉"原理→转化→推广"科技树、`grants`、技术红利与转化等级；旧条目须补非欧来源与承载者，比例约 30–40% 可作原料 |
| 41 事件（`events.js`，随机概率＋选项） | **重写** | 改为 250–350 条条件/前兆驱动的事件模板、30–40 个节点模板与 30–50 个世界进程；保留"继承/瘟疫/饥荒/商路"等题材；随机 `%`、道德选择题与固定 `apply` 弃用 |
| 21×16 组织（`organizations.js`，仓库 37 个已注册 ID） | **淘汰矩阵，少量名称转机构** | 不设"选组织→加成"；科举/官僚/行会/包税/国债/常备军/公司/教会/军营等转为 `institution` 条目，条件化、可腐化 |
| 六资源（府库/粮秣/学识/合法性/凝聚力/治理容量） | **改造** | 财粮/学识作领域资源；合法性/凝聚力/容量作账本事实（谁承认/谁对峙/卡在哪），不做进度条 |
| 三纲领终局、天下混一、分数史评 | **淘汰** | 结局 d：主动退席/失败终点＋多维史评，不计分不排名；无善良分/解放得分 |
| 卡里昂/港口/12 回合/奴隶制轴心/生效口径卡 | **淘汰归档** | 只作教训；不复用地图、数值、轴心、切片模式 |
| 24 区域旧地图（`world.js` 虚构地名/地形） | **不作 A 世界** | 仅地形词表、测试夹具可用；A 世界由 spine 的真实大区/次区域/复合处境重建 |
| v8.0 五文明/15 区域（澜河等）、C′、"240 年/80 期×3 年"全局时钟 | **作废** | 五虚构文明不直接搬入实史，只作"复合处境"素材改写（澜河→宋明/清、海砧→荷兰/不列颠、塞尔文→西欧封建/英格兰、北原→匈奴/蒙古、南洲→朱罗/吴哥/南印）；可留作工程夹具名；时钟改年代档可变压缩 |
| v8.0 26 思潮家族、每文明 4–6、I 组织度 0–4、F 0–5、N/D/L/C/K 0–3 通用读数 | **作废/降级** | 不再作内容字段或玩家读数；内部若需，仅局部 rubric＋`context_justification` |
| v8.0 六环箭头/延迟/反作用、7 类关系并存、行动者五类、四型改革、H、多维史评、E、8 条网络通道词表 | **保留并扩展** | 见系统稿；政策保持 14 类×历史变体；网络通道词表扩为 14 条/6 族；数量按 world-scope §4.1 |
| v8.0 政策/事件/思潮的固定家族示例名 | **只作示例** | 不作清单/数量/默认起始；新条目按情境生成与命名 |

**与 v8 冲突、必须改写/淘汰的旧内容特征**：固定数值加成（`taxBonus/…`）、0–100 派系支持、国体单选解锁与科技树、`tier/order` 进阶、"发展度/归附/秩序"阶段指标、随机概率＋道德选项事件、欧洲中心原型（三圃/英国圈地等当普世模板）、`unlocks`/`discovered` 式"未闻流派"收集、24 区域旧世界、六资源条、21×16 组织矩阵。

**入库前置**：旧 v5 内容不得直接沿用 18 国体/143 方略/79 科技/41 事件的旧标签、数值、层级与清单；须逐条按新 schema 重写、补史料/时代—区域/承载者、过反错置与反刻板审校，再登记入共享库；未通过者只作"素材"不进运行库。v8.0 五文明按 world-scope §4.4 仅作复合处境素材改写。

## 4. 内容生产与 QA

### 4.1 角色分工（任务单元，不是人头）

| 角色 | 拥有 | 输入 | 输出 | 验收 |
| --- | --- | --- | --- | --- |
| 整合者/世界底盘编审（1–2） | `spine`、ID/术语/命名注册表、锁文件、覆盖矩阵 | 世界架构稿、各包回执 | spine、注册表、覆盖矩阵、锁文件、冲突裁决 | 覆盖闭合、引用完整、无重复 ID |
| 区域包作者（13 个任务；与反刻板/非欧审校配对 26 包） | 区域包＋6 个年代格（可拆 2 人） | 区域史审核、来源清单、schema | `area`/`area-era` 文件、薄档理由、负清单、正例 | 每格有状态与正/负例；无静默删洲/时代 |
| 社会/政体档案作者（每档案一任务；数量待冻结，工作估 50–80） | 一个 `dossier` | spine、区域格、共享库只读 | 事实/关系/传统/行动者/冲突/继承图谱/来源/`silences[]`/`recorded_by[]` | 内差≥2、冲突≥1、来源齐、无刻度字段、沉默已记录 |
| 席位作者（120 可玩席（64 主＋56 同批）；每任务 2–4 席） | `seat` 包 | dossier、area-era、共享库 | 席位、处境卡字段、初始目标/思潮/行动者 | 必填字段齐、路径有受理者/场域、无复制档案 |
| 制度作者（8–10 人，每人 2 领域） | 政策模板库 | 术语/条件谓词接口、旧政策原料 | 14 类×历史变体（约 140 条）政策模板、异境异果示例 | 无固定加成/数字；≥若干语境 A/B/C/D 示例；条件引用合法 |
| 经济/生产作者（6–8） | F 事实与关系实例、领域量声明 | 区域史、来源 | 事实条目、关系实例与条款、量/单位 | 具体量有据；无 0–5；份额仅内部 |
| 思潮作者（8–12） | `tradition` 池（700–1000）、形成语法候选、借用/翻译链 | 历史观念研究、术语注册表 | 传统条目、形成语法候选（可增删，非配额）、跨文明借用、负清单 | 二分字段齐；provenance；每个 schema ≥2 个跨时代×区域（含非欧）测试；反例测试通过 |
| 行动者/场域作者（4–6） | 行动者/场域/机构模板与条目 | 档案作者、政治形式研究 | 原型、场域、机构、联盟/否决/退出 | 每类社会有集体行动者；非个人 agent |
| 知识作者（6–8） | `knowledge_item` 库 | 技术史、区域史 | 400–500 条知识/技艺、传播/失传链 | 承载者/状态/来源齐；无科技树 |
| 世界网络/事件作者（6–8） | 14 网络、节点、事件/世界进程 | 世界体系研究、spine | 网络节点/边、事件模板（250–350）、节点模板（30–40）、进程（30–50）、锚点 | 边两端存在、方向/时代合法、前兆/来源齐；网络可按条件断/改道 |
| 史料/引用编辑（8–12） | 来源台账 | 各包草稿 | 来源核验、争议标注、证据状态 | 来源可访问/不编造；二源规则；争议说明 |
| 文本/本地化（6–10） | 玩家文本、词表、文风 | 条目、交互稿预算 | 本地化文本、证据面板、今语注 | 中性文风、无现代标签预告、长度预算、术语一致 |
| QA/审校（8–12） | 校验报告、抽样审 | 全包 | lint 报告、抽样复读、覆盖/冲突/时代错置报告 | 下文 §4.6 门槛；高风险管理条目 100% 审 |
| 总监/历史审校（3–5） | 红线与最终评审 | 全稿、覆盖矩阵 | 退回/通过意见 | 反欧洲中心/反阶段论/非奴隶中心/反刻板 |

### 4.2 每个代理的输入/输出格式

- **任务卡**（唯一入口）：`task_id、pack_id/type、scope（大区×年代档×社会/席位；或领域）、必读（schema 版本、spine 切片、只读共享库 ID、来源台账）、要写的文件路径（只在自有目录）、要覆盖的 ID 数量/条目数上下限、必填字段、验收命令/规则、文风与命名、禁区（不改注册表/引擎/他人包）、返回格式、截止`。"不写实现代码"；只写内容与来源。
- **交付回执**（≤12 行）：`文件路径、新增/修改条目计数、新 ID 列表、新增来源数、未决/冲突（含对方 owner）、需要整合者登记的事项、自检结果`。不把长清单写回执，写进包内 `report.json`。
- **冲突申请**：`requests/ids.jsonl`（新 ID）、`requests/conflicts.jsonl`（与谁冲突、证据、建议）、`requests/term.jsonl`（新术语/最早语境）；由整合者裁决并回执。任何代理不得直接编辑 `spine/registry`。
- **验收**：自动 lint 先过；再由 QA 抽样；未过不得 `verified`。

### 4.3 依赖顺序与批次（批次≠产品切片）

- **W0 架构冻结**：schema v1、spine v0.1（13 内容区/54 次区域/6 年代档/10 入场年段/120 可玩席（64 主＋56 同批）/60–80 AI/14 网络/60●18○ 覆盖矩阵）、术语与命名注册表 v0.1、形成语法候选骨架、谓词/钩子接口（与 systems 对齐）、linter 规则；产出示例包（1 个 `area-era` + 1 个 `dossier` + 1 个 `seat` + 若干 `current` 反例测试）证明格式可用。**W0 开工门：跨稿数字/ID diff 一次，以 `world-scope-v81` 终稿 120 席＝64 主＋56 同批/54/14/60●18○ 等为唯一总数；regional 的 66–67/51–52 等估算仅留档、未采纳；diff 未清零不得开工。**
- **W1 区域包**：13 区域包作者＋反刻板/非欧审校（world-scope 建议 26 包）产出区域概述、来源台账、社会/政体候选、区域网络节点；同时共享库"库管理员"先写术语/命名/形成语法/行动者原型骨架。
- **W2 共享库**：政策（按领域分任务）、知识、事件/进程、H、机构、场域；可与 W1 并行（只读引用 spine）。
- **W3 社会/政体档案**：档案（数量待冻结，工作估 50–80）分批（每批 8–12 个，跨大区均衡，不按"文明优先级"）；区域史与时代顾问并行审。
- **W4 席位**：120 可玩席（64 主＋56 同批；每任务 2–4 席）＋换席/继任图谱（450–600 边）；每席的初始 `current`、目标簇、在办政策、处境卡；跨区借用与翻译链另立任务。
- **W5 跨区体系与转换**：6 个体系包、14 条网络细化、世界进程、跨年代档承接与转换条件、史实锚点（可选）、跨区事件。
- **W6 全面 QA 与返修**：机器 lint 全量、抽样复读、反例测试、覆盖闭合、性能/加载/存档压力测试（工程验证内核）；返修后冻结。
- **并行粒度**：与 world-scope §4.3 对齐：约 **180–230 个工作包、6–8 波**，按 8–12 并发、等效 4–6 周排；本稿任务卡是工作包的再切分（一个 dossier / 一个年代格 / 一个领域库 / 2–4 席 / 一个网络族）。批次是同一完整游戏的工程顺序，任一 W 的结果都不是可交付的"第一版/切片"。

### 4.4 史料与引用/审校流水线

- **来源台账**：`source_id、label、url/DOI/ISBN、类型（一手/二手/考古/语言学/口述）、语言、可访问性、用于哪些条目、可靠性/争议备注、核验人、核验日期、recorded_by[]（谁记录/持何视角）、silences[]（谁没被记录、为何、证据状态；无沉默须写 `none`＋理由）`。不编造 URL；不可访问的来源要有替代或标注；沉默与"没有记录"必须进档案，不只留在编辑字段。
- **证据状态**：`attested`（有直接史料/考古）、`debated`（学界争议）、`inferred`（由间接证据推断）、`composite`（复合处境/史料稀薄，明确标注）、`fictional-fixture`（只用于工程测试，不进正式内容）。事实条目至少 1 条来源；争议性/关键结论按二源交叉；深时/大洋洲/亚马孙/北美等以考古、口述、语言材料与"复合"标记处理，**不以无文字记录为无历史**。
- **审校线**：作者自检 → 自动 lint → 大区史作者/史料编辑复核 → 高风险管理条目（`current`、宗教、族群、奴隶制/人身占有、殖民、种姓、性别、被征服者）100% 历史审校 → 总监红线审 → 冻结。时代错置/刻板/来源不足任一阻断即退回；不通过就不过。

### 4.5 冲突检测与仲裁

| 冲突 | 检测 | 处置 |
| --- | --- | --- |
| ID/别名重复 | 全局注册表 | 拒收；整合者分配唯一 ID |
| 名称/自称/今语注矛盾 | 命名注册表、alias 表 | 以当时自称＋史料为准；现代对译只作注 |
| 事实矛盾（同一地区/时代：某城毁于 1200 vs 1250 仍繁荣） | 结构化事实＋日期区间比对；抽样语义复核 | 列 `conflict` 条目；双方回源；区域史裁决；不能裁决则标 `debated` |
| 时代错置（概念/技术/制度提前） | 术语 provenance、`cannot_if`、条件目录 | 阻断；删除或改为借用链（带载体与译词） |
| 思潮与系统规则矛盾（固定家族/支持度/量化） | lint 禁字段、schema 拒收 | 退回重写；内部量加 `internal_only`＋理由 |
| 关系/网络不对称（A 说朝贡，B 说平等互市） | 双向比对 | 保留双方视角（"朝贡 vs 互市"可并存），写明来源与视角 |
| 席位/覆盖缺口 | 覆盖矩阵、席位注册表 | 记缺口；不得静默删；由整合者补任务卡 |

仲裁顺序：作者→大区史作者/领域库管理员→整合者→总监；两轮未决上 lead。所有裁决留 `decisions/` 记录。

### 4.6 抽样/自动化校验（校验门）

机器全量（100%）：字段/未知字段、枚举、引用完整性、ID/命名空间、依赖版本、DAG、来源与 `evidence_status`、必填 `current`/`tradition`/`program` 字段、**dossier/seat 必填 `evidence[]/disputes[]/composite_mark/source_confidence`**、禁止字段（support/effects 数值/tier/unlock/universal_scale/ordinal 排名/固定配额）、`internal_only` 的 `scope/context_justification`、`silences[]/recorded_by[]`、`reachability`（死内容）、覆盖矩阵、日期/网络对称、席位开局事实存在、文本本地化与长度、玩家可见文本扫描（分/排名/支持率/文明等级/量表词）。

| 类别 | 规则示例（ID） |
| --- | --- |
| 结构 | `E-STRUCT-001` 未知字段；`E-STRUCT-002` 未解引用；`E-STRUCT-003` ID 冲突；`E-REF-001` 依赖版本不符 |
| 时代错置 | `E-ANACHRON-001` 本档禁词（自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义等现代范畴在早档）；`E-ANACHRON-002` 缺 provenance；`E-ANACHRON-003` `appears_if` 在开局事实与可达路径下不可满足；`E-ANACHRON-004` 技术/制度早于传播链；`E-ANACHRON-005` 概念 `semantic_requires` 不满足；`E-ANACHRON-006` 名称非当时话语/无自称依据 |
| 量化/阶段论/ordinal | `E-QUANT-001` 固定数值效果/加成；`E-QUANT-002` 支持率/统一影响力量；`E-QUANT-003` 通用 0–5/0–3 刻度或组织度；`E-QUANT-004` `internal_only` 缺 `scope`/`context_justification` 或跨文明/跨时代/玩家可见；`E-ORDINAL-001` `status`/`evidence_status`/`factions` 被做成先后强弱/排名/量表；`E-ORDINAL-002` 通用 ordinal/rank 字段；`E-STAGE-001` 时代解锁/tier/科技树/阶段进度 |
| 刻板/覆盖 | `E-STEREO-001` "文明性"特质字段或本质化断言；`E-STEREO-002` 单一同质（无内部差异/冲突）；`E-STEREO-003` 关系单面（只有利/弊或有效无代价）；`E-STAGE-002` 目的论/先进落后叙事；`E-COVERAGE-001` 大区×年代格状态缺失；`E-COVERAGE-002` 可玩席无网络/邻体 |
| 史料 | `E-SOURCE-001` 事实无来源/无证据状态；`E-SOURCE-002` 来源不存在/不可访问/编造；`E-SOURCE-003` 争议未标注；`E-SOURCE-004` 以无记录推断无社会（"沉默"违规） |
| 配额/家族 | `E-QUOTA-001` 固定家族数/固定配额/按文明凑数；`E-QUOTA-002` 形成语法产出被计入家族/支持/组织度/配额；`E-QUOTA-003` 目标/思潮/传统被设固定数量上限 |
| 可达性/借用 | `E-REACH-001` `current`/`tradition` 无任何可玩席/时间窗可达路径（须标 `counterfactual`/`never`，否则死内容告警）；`E-REACH-002` `borrow` 缺网络边/`translation_chain`/载体；`E-ANACHRON-007` 靠改名绕过 `semantic_requires`；**极难但历史可能者标 `rare`/`high_threshold`，不得误标 `never`** |
| 证据/沉默/记录 | `E-EVID-001` `dossier`/`seat` 缺 `evidence[]`/`disputes[]`/`composite_mark`/`source_confidence`；`E-EVID-002` 不确定性/学术争议未标；`E-EVID-003` `composite_mark` 缺理由或"何者据证/何者复合"分界；`E-SILENCE-001` `dossier`/`source_ledger` 缺 `silences[]`/`recorded_by[]`，或 `silences` 为 `none` 却无理由；`E-SILENCE-002` 沉默条目缺证据状态/记录者/视角 |
| 一致性/命名 | `E-CONSIST-001` 事实/日期矛盾；`E-CONSIST-002` 网络端点/方向/时代非法；`E-CONSIST-003` 席位起点先于成立；`E-NAMING-001` 名称/自称冲突；`E-NAMING-002` `basis` 未声明或真实/虚构/复合标记缺失；`E-NAMING-003` 真实人物/事件进入虚构/反事实因果链未标 `counterfactual` |
| 纲领/目标链 | `E-PROGRAM-001` `program` 缺 `emic_name/evidence_refs/provenance/source_current_refs/status`，或 `goal_claim.genealogy.program_refs[]` 缺失/指向不存在；`E-PROGRAM-002` 用固定家族/`support_score` 替代 `program` |
| 席与文本 | `E-PLAY-001` 处境卡必填缺；`E-PLAY-002` 初始目标/思潮无生成谱系（`program_refs` 必填）；`E-TEXT-001` 缺本地化/超预算；`E-TEXT-002` 玩家文本含禁用分数词/现代标签 |

- **反例/生成器审计**：每个 `area-era` 必须带"本档不可能出现的观念/诉求"负清单＋至少 2 个正例；构建时遍历形成语法候选（起始约 24–32、可增删）× 早档语境，断言自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义等**不产出**；跨洋/工业档且条件满足（含翻译链）时可产出契约—权利/宗教改革/劳工组织等；用"条件满足→可能、条件不足→不可能"双向测试。**每个 `formation_schema` 至少在 2 个不同时代×区域（含非欧）测试；不得按文明凑数**；产出为零/无名怨望/仅流动讲道是合法结果，不得为凑 schema 造 `current`。
- **可达性/死内容（分档，不误杀）**：每个 `current`/`tradition` 必须在 `reachability` 中写明难度档：`common`（常见）、`rare`（罕见但历史可能）、`high_threshold`（高门槛、需多重条件同时成立）、`counterfactual`（反事实：需条件组合在当前世界不成立但有历史路径）、`never`（明确不可能）；证明至少在一个可玩席/时间窗内可达（条件路径或借用链），否则按 `counterfactual`/`never` 标并入死内容告警；**极难但历史可能者标 `rare`/`high_threshold`，不得为清死内容而误标 `never`**。借用/翻译须做**语义漂移测试**（误读/本土化/排斥各举一例，带载体与文本）；不得把不满足 `semantic_requires` 的现代概念只靠改名放行（`E-ANACHRON-007`）。
- **配额/家族防线**：`formation_schema` 是候选库，**初始约 24–32 只是初始规模、不是配额/目标**；不是每文明/每时代配额或固定家族表；其产出不得计入家族数/支持度/组织度；目标、传统、思潮数量随情境不固定，任何"每席必须有 N 个"的校验都按 `E-QUOTA-003` 拒收；允许手写独特 `current`（`unique`）。
- **区域史覆盖审计**（来自 `regional-audit-v81`）：`macro_region（9 审核区）、subregion、society_or_polity、polity_type（non_state/chiefdom/city_network/city_state/kingdom/empire/league/confederation/colonial_state/movement）、period_start/end（approx_flag）、era_window（T1–T6）、playable_tier、relation_mix、productive_conditions、political_form_arena、idea_resources、currents（起讫/载体）、world_links、evidence_status、source_refs（2–5 条）、risk_flags、fictionalization_note、must_not_collapse`。验收：每个审核区×窗口至少 1 个可玩/完整存在；每区 ≥2 种不同 `polity_type`；**canonical 每内容区可玩席 3–15（⑥12、⑦15、⑧13；欧洲 15/120＝12.5%）；同批 56 区属（已采纳 world-scope 终稿勘误）：赫梯/塞琉古—托勒密/塞尔柱/穆罕默德·阿里埃及/摩洛哥归⑥，法兰克—加洛林/威尼斯/波兰—立陶宛/哈布斯堡奥地利/米诺斯—迈锡尼/迦太基归⑦，刚果/贝宁/达荷美/索科托/卡涅姆—伯尔努归⑧；迦太基标跨地中海、与⑥/网络双挂不重复计**；每区 ≥1 个早期/非国家社会；欧洲席 ≤20%；每大洲 ≥10%；非国家/游牧/联盟/城市网络合计约 25%；**AI-only 不得只给原住民/非国家/殖民地**；**合并席（唐宋/商周/秦汉/明清/伊朗帝国/倭马亚—阿拔斯/奥斯曼/英格兰—不列颠/法兰西/俄罗斯/普鲁士—德意志/巴西/墨西哥）按入局年分写不同初始条件**；**迦太基归北非/跨地中海，不归欧洲**；每区 ≥1 条非欧洲中心内部动力；**"无某思潮/无某记录"也是数据**（新石器无自由主义、口传无文字记录、被排除者不入账），不得把沉默当不存在；无"一区一型"；禁止把阿兹特克/印加当"美洲代表"、把非洲合成"部落"、把伊斯兰世界合成铁板、把种姓当"印度本质"、把游牧写成"掠夺"、把欧洲写成"封建→工业"必然、把中国写成"儒家静态"。`must_not_collapse` 必须真进入证据/行动/政策后果（QA 抽样验证），不能只是字段存在。
- **抽样**：每批随机 15% 双人复读（作者外）、高风险条目 100% 审、跨文明借用/翻译 100% 审（含语义漂移测试）、覆盖/冲突/来源/沉默/可达性全量；每大区至少 1 个完整席位走查（读局 30–60 秒、证据可追、无仪表盘），按交互稿密度验收。
- **规则化验收**：政策同一模板至少放进若干（≥6）不同 F/R/I/联盟/执行者语境出 A/B/C/D 四型（与系统 harness 共用）；"同一社会内部差异/冲突"必过；"无最优路线/无固定领先者"由系统 harness 与内容审查共同验。

### 4.7 规模与批次资源估计

- **内容量**：约 150–190 万字结构化内容（120 席×9–12k≈108–144 万＋区域×年代格 12–15 万＋体系包 5 万＋共享库 25–30 万；world-scope 修后 §0 口径，§4.1 待同步）；78 格（60●/18○）；dossier 数量待冻结（工作估 50–80）；共享库按 world-scope §4.1 终稿（政策约 140、知识 400–500、事件 250–350、节点 30–40、继任边 450–600、传统 700–1000、思潮条件条 400–600）；事实条目 2,500–4,000、来源引用 2,000–4,000。**这不是要缩的理由，而是并行调度的输入**。
- **工作包/任务卡**：与 world-scope 修后 §4.3 对齐：约 180–230 个工作包、6–8 波（W0 3–4；W1 区域包 26；W2 席位分批约 30 批＋审校；W3 体系包 12–14；W4 共享库约 35–40；W5 QA 约 25–30；W6 工程另计），8–12 并发、等效 4–6 周；本稿任务卡是工作包的再切分（区域×年代格、领域库、档案、2–4 席、网络族）。任务是独立可重入的，一个失败只重跑该包；**按大区均衡派单**（每轮每个大区至少 1 个包在产），避免后段堆积与欧洲中心优先。

### 4.8 质量与世界观一致性

- **统一文风**：中性"局面/资料/回应"外壳；写事实、来源、谁得利/承担/被排除；不写判词、不写"文明天性/先进落后"；时代语域（当时称谓、制度名、诉求），现代词只在"今语注"与资料方法说明；暴力/压迫默认"简略"、可切"具体"、不设"无"，两档只改叙述不改机制与沉重感。
- **命名纪律（三案可切，QA 不写死真实/虚构）**：若采用真实名称，政体/人物/事件用真名并逐条核史，不用真名给虚构统治者或错误时代"背书"；若采用虚构/复合，须标 `composite_mark`、合成元素、原则与不混用时代/地域；真实人物/事件进入虚构/反事实因果链时逐条标 `counterfactual`；玩家可见名用当时自称/称谓，现代对译只进"今语注"；"发现/新大陆"等殖民语汇按语境改为"到达/接触/入侵/征服"；`basis` 必填，`world_mode（historical_mixed|fictional_composite|strict_real）` 三案都可被 schema 与 QA 接受（用户 Q4 未决前不得先写死）。术语/分档按 world-scope：**卡拉尔（Caral）、encomienda＝委托监护、大和—律令—平安、唐—宋、晚清自强独立于明清、澳原住民为多语言群体＋火耕争议＋Mabo 后史**；写错即 `E-NAMING` 退回。
- **统一本体**：全部社会用同一六环/同一关系类型/同一术语表；"谁被记录/谁沉默"进史料字段；每个社会有内部差异、冲突与另类可能（不写成单一标签）；非欧/早期/无国家群体有完整代表（集体行动者/网络/区域体系，不是背景）。
- **共享审校人**：每大区一个主审＋跨区"世界一致性"审（检查同一朝代/事件/人物/年份/名称/路线跨包一致）；每轮冻结前跑全量覆盖与冲突脚本；所有未决项公开列出，不静默带过。

## 5. 与系统/体验/世界架构的接口

### 5.1 依赖与契约

- **依赖 `world-scope-v81`**（修后终稿）：13 内容区（9 审核区）/54 次区域（W0 唯一号表）/6 年代档/10 入场年段/120 可玩席（64 主名单＋56 同批）/60–80 AI-only/6 体系包/14 网络（6 族）/78 格（60●/18○）；本稿数字按其回填，如再修订以它为准。范围缺失＝内容不完整，不以体量为由缩范围。
- **依赖 `systems-design-v81`**：六环规则、谓词/寄存器（`pop, food_stock, harvest, land, irrigated_land, livestock, tools, coin/money_stock, tax_revenue, debt, troops, officials, schools, texts, presses, roads/routes, granaries, epidemic_state` 等；`has(region, feature)`；`relation_present/relation_field/obligation`；`actor_position/org/channel/patron/forum/coalition`；`acknowledged_by`；`grievance/experience`；`external_pressure/world_edge`；`era/period/year`；`tradition/current_active/carrier/institution/channel_of/patron`；`appears_if/cannot_if`；`split_if/fuse_if/decline_if`）、类型化效果钩子、LOD L0–L3、`era_context`/`transition_conditions`、`can_generate_current`。内容只声明条件与钩子，不写数值/份额/义务计算，也不写自由代码。
- **依赖 `experience-design-v81`**：入口"年代入口→大区（可选）→处境/执政席"；界面读取 `SeatCard/WorldView/EvidenceCard` 等 PlayerView；可见性/细节两档/文本预算/不显示分数；世界页由 `WorldView` 生成，不做百科/仪表盘/时间轴进度条。
- **依赖 `regional-audit-v81`**：9 审核区×**6 窗口（T1–T6）** 覆盖矩阵、术语 A/B/C 表（字段名用其 `term_id/display_term/…` 建议）、反刻板清单、高风险条目与"一区一型"等验收；整合者把它映射进 13×6 生产矩阵的审校栏；无区域史审校意见的 `area-era`/`dossier` 不得冻结。**对账项**（上移阿散蒂/祖鲁/马穆鲁克/阿瑜陀耶/卡霍基亚；补祖鲁、加纳、卡涅姆—博尔努、密克罗尼西亚（南马都尔/萨摩亚）；"恩comienda"→委托监护制；"卡劳尔"→卡拉尔；54 为唯一数）以 regional §10 与 world-scope 终稿为准；seat 注册表按终稿 id 重排，差异进对账表，不由内容侧自行改名单。
- **依赖 `ideas-context-v81`**：四重校验（名称/语义、制度/载体、物质/法律关系、谱系/证据）、无名/零个/多个与"不按配额"、能力性谓词、翻译链、负清单与当时话语；本稿 `current_idea`/`formation_schema`/`term` 的字段与闸门按此校准。
- **对齐记录**：`systems-design-v81`（含附录 F、**append G v8.1b**）已确认 `tradition`/`current_idea` 二分、`current→program→G` 目标链（b）、谓词/寄存器命名、LOD L0–L3、era 切换与 `can_generate_current`、**最终类型化钩子 ID 表**（`change_register … set_era_context/set_flag`，含 `add_program/update_program/dissolve_program/link_program_goal`）、效果禁用项、字段映射与性能/存档口径；`world-scope-v81` 终稿已给 13 区/54 次区域（54 已冻结）/120 可玩席（64 主＋56 同批）/14 网络/6 体系包/60●18○ 覆盖矩阵、9×6 审校/13×6 生产双矩阵、号表（`audit_region/op_zone/subregion/seat/band/network/successor_edge`）、`world_mode` 三案与"区域/次区域＋社会/政体档案＋处境/执政席"三层；`director-framework-v81`＋总监 8 项＋追加 3 项已回填（formation 非固定数、`interface_hooks`、机构生命周期、`silences[]`、可达性/死内容分档、canonical 覆盖阈值、真实/虚构两案、ordinal/`internal_only` 禁词；`program` 对象、`program_refs`、可审核阈值与 W0 唯一号表门、`rare/high_threshold` 不误杀、`silences` 的 `none`＋理由）；`regional-audit-v81` 已给 **9 区×6 窗口（T1–T6）** 覆盖口径、术语 A/B/C 表与 `must_not_collapse`、dossier 的 `real_name_status/composite_provenance/time_span/currents_by_era`、覆盖阈值（欧洲≤20%、每大洲≥10%、非国家/游牧/联盟/城市网络≈25%、AI-only 不得只给原住民/非国家/殖民地、合并席按入局年分写、迦太基归北非/跨地中海）与对账项（54 为唯一数）；`ideas-context-v81` 已给四重校验与负清单；experience 已收到席位/世界层字段。数字与字段如有修订，本稿按 `world-scope-v81` 与 `systems-design-v81` 回填。

### 5.2 内容包对外 API/字段（概念层，不是实现）

- `ContentIndex`：`listAreas()`、`listEraBands()`、`listSeats(entryYear?, area?)`、`getSeatCard(seatId, locale)`、`getDossier(id)`、`getAreaEra(area, band)`、`getEraContext(area)`、`getEvidence(entryId, locale, detail)`、`getPolicySheet(templateId, context)`、`getWorldView(seatId, worldState, knowledge)`、`getCandidateCurrents(context)`、`getTransitionOptions(context)`。
- **给系统的**：条件谓词（`appears_if/cannot_if/trigger/applies_if/transition_conditions`；program 谓词 `program_active/program_backed_by/program_goal_refs/program_means/program_timetable/program_conditions_met/current_has_program/goal_program_refs`）、类型化 `effect_hooks`（**最终 ID 以 `systems-design-v81` 附录 F/G 为准**：`change_register, add_fact, remove_fact, add_obligation, modify_relation_field, add_actor, remove_actor, create_institution, add_channel, spawn_current, propagate_tradition, open_route, close_route, migrate_population, add_program, update_program, dissolve_program, link_program_goal, add_goal_claim, interpret_goal, deviate_goal, add_policy_clause, revoke_policy_clause, add_coalition, exit_coalition, modify_acknowledgement, create_node, trigger_event, emit_consequence, set_era_context, set_flag(仅注册局部状态)`；`spawn_current` 必过五步闸，`change_register` 只改带单位/条件/延迟的领域量，`add_program` 须条件/证据/emic 名/来源，`add_goal_claim/interpret_goal/deviate_goal` 参数用 `program_ref`；禁 `add_numeric_effect`/固定 effects/support_score/0–5/0–3/排名）、`rollup_fields`（L1 聚合与 L2 事实的对应）、证据/来源引用、`historical_anchor` 可选层。
- **给交互的 `PlayerView` 字段**：`SeatCard`（who_rules/promise/opponents/debts/bottlenecks/undercurrents/paths/regions/world_mode）、`WorldView`（见 §2.9）、`EvidenceCard`（statement/kind/source/date/place/reliability/perspective/detail）、`IdeaLedger`（谁在说/谁组织/机构/渠道/诉求/最近证据/谁认可或反对/谁能压制或收买；无支持度）、`RelationFacts`（占有/劳动/剩余/退出/条款/互养互蚀）、`GoalClusterView`（谱系/支持/承担/判准/检验状态）、`PolicySheet`（提出者/场域/执行者/条款/支付/承担/未入账/时滞/走样/条件事实/不做会怎样/可逆性）、`ConsequenceList`（简略/具体同机制）。**接口约定：UI 不得读 `internal` 字段，不得把 `internal_only` 量格式化成进度条/排名。**

### 5.3 最快验证完整架构的最小工程内核（仅工程验证，不是产品切片/第一版）

目标不是"先玩三个文明"，而是**证明这套层、锁、LOD、思潮闸门、年代切换与内容加载能承接 13 区/54 次区域/6 档/120 可玩席（64 主＋56 同批）/78 格的完整骨架**：

1. **全骨架载入**：spine（13 区/54 次区域/6 年代档/10 入场年段/120 可玩席（64 主＋56 同批）/60–80 AI/14 网络/60●18○ 覆盖矩阵）＋全部共享库索引＋以 `thin/stub` 通过 schema 的其余区域×年代格 → linter 全量通过、覆盖矩阵列出缺口（证明格式可承接全洲全时段）。
2. **三个夹具处境**（跨 3 大洲/3 个年代档；只作工程夹具，不发布、不称交付）：一个深时/早期国家、一个铁器—古典或后古典、一个跨洋—工业门槛；各写完整 schema 的最小内容（dossier/seat/area-era/若干 tradition、current、policy、event、H），各跑 10–20 拍并跨 1 次年代档转换 → 六环、LOD、网络、继任席、存档/读档/种子复现。
3. **反例测试**：早档用 `can_generate_current` 断言自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义等不产出；跨洋/工业档在满足条件并带翻译链时可产出契约—权利/宗教改革/劳工组织类 `current`；无 provenance 或载体即不生成。
4. **全量 LOD 压力**：用 120 可玩席（64 主名单＋56 同批）＋60–80 AI 实体＋14 网络的骨架，L2 保持 3–8、L1 约 60–80、L0 世界进程；跑 E0→1900 约 248 拍，记录 tick/整局时间、存档大小、加载时间、AI CPU、确定性；同时验证 L1↔L2 升降级不造值、远世界在动、覆盖矩阵闭合。报告公开；**未跑不宣称已证**。

## 6. 风险与关键取舍（≤4）

1. **内容规模与质量漂移**（约 150–190 万字、约 180–230 工作包、2,500–4,000 事实条目）。**取舍/推荐**：靠"档案跨年代复用＋共享生成语法＋薄档明示＋任务卡＋自动验收"解决，不用砍洲/砍时代解决；先冻结 schema/spine/术语/形成语法（W0）再大批量写；每任务小到可重跑，按大区均衡派单；宁要"薄档但诚实、可 AI、有来源"，不要"厚档但错置/刻板"；文本与史实分轨审。
2. **跨文明一致性、时代错置与刻板**（同一事件/名称/路线跨包冲突；现代范畴套古代；把社会写成单一标签）。**推荐**：术语 provenance＋`can_generate_current` 五步闸＋负清单＋生成器审计；命名注册表（自称优先/今语注）；每社会内差/冲突硬门槛；跨包冲突结构化检测＋区域史/一致性审；高风险管理条目 100% 人工审；真实地名/自称与"复合处境"明确标注，史实锚点只作可选史例。
3. **性能与 AI 世界**（120 可玩席（64 主名单＋56 同批）＋60–80 AI＋14 网络＋跨千年；L0 太粗会"远方无因果"，L1 太细会爆）。**推荐**：L0–L3 分级＋L1 只维护合计/结构事实/来源引用、可展开不造值；AI 在 L1/L2 同规则；世界进程（30–50）与 14 条网络把"远方"变成可追踪的因果；预算按 §3.4 实测；不为性能砍洲删档，先压实现与数据而非压范围。
4. **史料不均与真实/复合口径**（深时/大洋洲/亚马孙/北美/撒哈拉以南部分社会史料稀薄；自称与时代语域难；史书沉默者易被当作不存在；用户 Q1 未决）。**推荐**：`evidence_status`（attested/debated/inferred/composite）＋复合处境界定＋考古/口述/语言学来源；"沉默"专项审查（`silences[]`）；真实/复合两案按 `basis` 切换、QA 不先写死；薄档用聚合/AI/复合，不删不缩；每大区至少一个可玩席与充分 AI 存在；史实锚点可选、反事实分叉是默认，不锁死结局。

---

### 附：跨大洲/时代样例（说明生成与反错置；均为架构示例，非正文内容）

| 语境 | 思想资源（tradition） | 可能生成的当下思潮（current，当时话语命名） | 不可能/条件不足 | 为什么 |
| --- | --- | --- | --- | --- |
| 新石器—早期农业（西亚/东亚早期） | 祖先祭祀、互惠、神圣秩序、习惯法、水利协作 | "王权—祭司—水利正当性""长老—互惠秩序""部族谱系与盟誓"；可能围绕贡赋/劳役正当性争论 | 自由主义、民族主义、社会主义、现代人权 | 术语 provenance 未到；无个体法律主体、契约市场、印刷/公共讨论、代议制度、独立教会/法团等 `semantic_requires`；无载体与渠道；引号内为当时话语，不出现现代标签 |
| 古典—后古典（希腊—罗马、汉—唐、阿拔斯、笈多等） | 城邦/共和/法律、礼法/天命、伊斯兰经学与协商、经典与寺院 | "公民—共和"（限城邦/男性公民）、"自然法/天理—礼法"、"王权—护法/法主"、"寺院改革"、"商人—行会—自治"；跨区翻译链（希腊哲学→阿拉伯语；法/礼/天理互释） | 现代民族主义、社会主义、现代人权、意识形态 | "公民"只及特定身份，不具现代个体权利；无工业工人阶级/大众政党/印刷资本主义；无现代国家—社会二分；概念可借用（如"自然法"），但须有译词、载体与本土重解 |
| 后古典—跨洋连接（宋、奥斯曼、西欧诸国、西非/东非商路等） | 书院/科举/经学、经院/教会法、伊智提哈德、城市特许、行会、地方灵修 | "变法—富强"、"市民共和/契约—自然法"、"宗教改革/虔信—纪律"、"行会—手艺本位"、"商路—保护费—贡赋"；印刷/商路/传教为渠道 | 条件不足时：社会主义/现代人权/世俗主义/民族主义 | 印刷不自动产生宗教改革；市场/城市/法律主体/代表制度/宗教分裂等条件要同时出现，思潮才可由载体组织；跨文明借用要译词、误读、本土化与排斥证据 |
| 工业—帝国门槛（19–20 世纪全球） | 启蒙/宪政/自然法、社会主义与工人运动、反殖民民族主义、改革派与保守派、地方宗教复兴 | "宪政—代议""工人—互助/社会主义""民族—自决""反殖民—独立""改革—自强"；各自有载体、机构、渠道与反对者 | 不能把"必然现代化/必然民主"写成规则；无固定"家族"清单 | 术语 provenance 已到；但要工业化/工人阶级/政党/报刊/城市公共/殖民结构等条件与载体；同一社会可同时产生多种相互竞争的运动，也可被压制、收买、转向；跨区借用带翻译与反殖语境 |
| 对照：同一传统被多股援引 | 宗教经典/祖先伦理（例如"天命/礼"或"经训/公议"） | 统治正当化、变法、地方自治、异端/复兴运动可同时援引同一传统 | 不能说传统=某固定家族 | 传统是资源，`current` 是当下组织；同一传统可被统治者、改革派、被排除者分别解释与争夺 |

**术语闸门示例**：`term:liberalism` 的 `provenance`为近代欧洲/全球传播语境，`semantic_requires` 至少含：个体法律主体与权利话语、契约/市场关系、印刷或公共讨论空间、代表/参与制度、国家—教会或领主权力分离、商业城市与文士/律师/出版商网络、宗教改革或启蒙—革命话语等（具体由历史研究校准）；`forbidden_before` 标出早档；在早档除非存在带译词与载体的 `translation_chain`（如晚清/奥斯曼等改革派的引入与重解），否则 `can_generate_current` 失败。`民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义/阶级` 同法处理；"封建""种姓""宗教""经济"等范畴也须标注其适用边界，不用现代分析范畴直接作时代标签或自称。
