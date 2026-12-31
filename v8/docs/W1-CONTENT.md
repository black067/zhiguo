# W1 内容契约：区域包（`AREA_PACK`）v1

> 适用：`v8/src/content/packs/areas/oz-01..13.js` 的 13 个区域包（W1 批次）。**W1 是完整游戏的下一批内容/工程，不是交付、切片或原型。** 依据：`docs/W1.md` §1D/§2、`temp/zhiguo-v8-design/content-architecture-v81.md` §2.1/§2.4/§4、`world-scope-v81.md` 终稿、`regional-audit-v81.md`、`v8/src/content/canonical/` 与 data-dev 的 loader（2026-12-31 对齐）。本契约只定义**区域×年代格**内容，不是 dossier/seat/current/policy 的完整 schema（那些在 W2/W3/W4 与 v8.1 设计稿）。
>
> 写作对象是**区域—年代格**：一个操作区在 6 个年代档（B0–B5）各一段“当时存在什么、不可能有什么、可能长出哪些观念、何者据证/何者复合、如何走向下一档”。不写固定思潮家族/支持度/0–5 分档，不写“解锁/升级”，不把操作区当“文明”实体。真实历史为主干，史料稀薄/无国家/局部处用**明确标注的复合内容**补足（`composite.is=true`），不伪装确证，不编造史料/URL。

## 0. 文件、导出与写权

- 路径：`v8/src/content/packs/areas/oz-XX.js`（XX=01…13，与 canonical `AREAS` 一致）；ESM。
- 导出：`export const AREA_PACK = {...}`；**同时** `export default AREA_PACK;`。不得写运行逻辑/读取其他包/修改 canonical；id/name 必须与 `canonical/areas.js` 完全一致。
- 一个区包一个写者（writers 各自负责）；不改别人文件、不改 `canonical/**`、不改 linter/loader/旧 v5。字段有疑问先发给 content-architect/data-dev，不私自加字段；`W1.md` 的临时契约与本文件以本文件为准（data-dev 已按同一组字段实现 loader 与别名容错）。
- 主文件字段（camelCase，W1 临时契约）；loader 会映射为 `era_context` schema 的 snake_case（见 §7），writers 不写 `clock`/`area_ref`/`band_ref`。

## 1. 顶层字段（`AREA_PACK`）

| 字段 | 必填 | 约束 |
| --- | --- | --- |
| `id` | 是 | `OZ-01`…`OZ-13`，与 canonical `AREAS` 一致；规范例用 `OZ-00`（非真实区） |
| `name` | 是 | 与 canonical 名称一致（如“东亚核心”“西亚—北非”） |
| `overview` | 是 | 2–5 段/句；写区域生态—社会—制度的长期差异与内部多元（反“一区一型”/反本质化）；**首段或末段明确“真实为主、何者复合”**；不得写“文明等级/先进落后/等待现代化” |
| `sources` | 是 | ≥1 条（loader 硬门槛），编辑目标 ≥4；条目为 `string` 或 `{title|label, note?, author?, year?, url?}`；**真实可查、可核**；无 URL 可（作者/年份/书名/通史/考古报告/博物馆/百科）；**不编造**；不得把本区域没有的史料写成确证 |
| `networkNodeRefs` | 是 | 数组，建议 ≥2；每项 `{id, name, note}`；`id` 用稳定可读的节点 id（如 `OZ-06-node-ur`）；`note` 写清关联的 canonical 网络（`NET-01`…`NET-14`，6 族）与节点作用（港/绿洲/圣地/矿/渡口/都城/市集/学院等）；不改变 canonical 网络表 |
| `coverageNote` | 建议 | 一句话：以 canonical `COVERAGE` 为准，本包不改 ●/○ 数字；可写本区 ●/○ 概况 |
| `cells` | 是 | **恰为 6 格**，`bandId` 依次 `B0…B5`，每格 `id='OZ-XX-Bn'`（见 §2） |
| `gaps` | 是 | 字符串数组：本包明确缺口/待研究/史料争议（可为空数组 `[]`，但须诚实；不得用 `gaps` 掩盖未写格） |
| `networkLinks` | 可选 | loader 已接受；建议写本区关联的 `NET-xx` 数组（如 `['NET-02','NET-05']`）；不写也可，`note` 中说明 |
| `notes` | 可选 | 编审说明（作者/日期/依据），不进玩家文本；loader 顶层字段名是 `notes`（复数），不是 `note`；cell 级 `note`/`notes` 均可 |

**本契约不新增 loader 未接受的字段。** 如需新增，先发 content-architect + data-dev 加白名单；cell 级可用的可选字段见 §2（`gap/gaps/note`、`composite.attested/composite_part`、`sources[].url/author/year`、`networkLinks`）。未知字段 loader 报 warning（`E-PACK-W01`），不要依赖。

## 2. 年代格字段（`cells[n]`）

| 字段 | 必填 | 约束 |
| --- | --- | --- |
| `bandId` | 是 | `B0`–`B5`（6 格各一，不重复、不遗漏） |
| `id` | 是 | `OZ-XX-B0`…`OZ-XX-B5` |
| `title` | 是 | 该格标题（如“B0 深时：河谷—海岸的聚落与仪式”），非空 |
| `years` | 是 | `{start: 整数, end: 整数}`，与 canonical `ERA_BANDS` 逐档一致：B0 -10000..-3500；B1 -3500..-1200；B2 -1200..500；B3 500..1450；B4 1450..1750；B5 1750..1900（左闭右开；负数为公元前） |
| `status` | 是 | `'●'` 或 `'○'`，**逐格与 canonical `COVERAGE` 一致**（见 §3）；不得自行改 |
| `playable` | 是 | 布尔；`●`→`true`，`○`→`false`；与 `status` 一致 |
| `summary` | 是 | 2–4 句：该档区域发生了什么、内部差异、与周边/网络的关系；非空 |
| `activeConditions` | 是 | 字符串数组，≥2；**事实/条件**：当时存在什么、缺什么（生态/生产/关系/制度/知识/宗教/交通/军事/外部接触）；不写“达到某等级/解锁”；不写固定加成；不把推断当确证 |
| `forbiddenConcepts` | 是 | 字符串数组，≥4；该档**不可能出现的观念/范畴**（反时代错置）；至少覆盖 §5 的通用清单并按本区补充；B5 不列“现代范畴”为时代错置，而要列“必然现代化/必然民主/线性进步/文明等级/历史终点”等目的论误用（见 §5） |
| `positiveExamples` | 是 | 数组，**≥2**；每项 `{name, context, carriers[]}`（loader 也接受字符串，但 W1 推荐对象）；`name` 用**当时话语/历史命名**（或明标“后世分析标签”）；不得用现代“主义”名假装当时自称；`carriers` 写担纲者/制度载体（如“长老会/庙祝/祭司”“行会/市民议会”“士人/书院”）；`context` 写条件与发生处；不能以“自由主义”“民族主义”“社会主义”等作 B0–B3 的正例；B4/B5 用同理需满足条件并注明“成形条件” |
| `composite` | 是 | `{is: boolean, note: string}`；`is=true` 时 `note` 必须写清“**何者据证、何者复合**”（可另加 loader 允许的 `attested`/`composite_part` 子字段）；B0 及史料稀薄处通常 `true`；确为据证充分也须在 `note` 说明证据基础；不得把复合伪装为确证 |
| `transitionConditions` | 是 | 字符串数组；到下一档的**条件**（如定居农业/剩余/文字/城市/冶铁/宗教—学术机构/财政—军事竞争/跨洋接触等，按本区历史），不是“自动升级/科技等级/解锁”；B5 写“主盘终点/20 世纪 1914–2000 完整扩展（可选），不是终点判词”或相应缺口；条件缺位时要写明可停滞/倒退/被征服 |
| `sources` | 是 | 数组，≥1（loader 硬门槛），编辑目标每格 ≥2（不足在 `gaps` 说明）；条目 `string` 或 `{title|label, note?, author?, year?, url?}`；一条来源要能对应本格的具体断言；无 URL 可；**不编造**；考古/口传/语言材料/后世记录须标明其性质与不确定性 |
| `gap` / `gaps` | 可选 | 本格缺口/争议（loader 允许）；有争议写清阵营/不确定性；不要用“暂无”掩盖 |
| `note` | 可选 | 编审备注（不面向玩家） |
| `networkLinks` | 可选 | 本格关联 `NET-xx` 数组（若 loader 版本接受；不确定就先写到 `summary`/顶层 `networkLinks`） |

**文本要求**：每区包正文约 1200–2500 汉字（可更长）；以“能支撑 W1 的区域—年代格”为准，不追求把整区写成通史。每格至少 2 个正例；`forbiddenConcepts` 要具体、分档；`activeConditions` 用事实而非口号。

## 3. canonical 覆盖矩阵（必须逐格一致）

`●`＝本档有可玩起始席可入局；`○`＝本档无起始席，**只有完整 AI 世界/世界网络/复合处境内容**（**不是可玩入口、不是薄档/占位、不是“未解锁”**）。合计 60●/18○（B0 1/13、B1 7/13、B2–B5 13/13）。

| 操作区 | B0 | B1 | B2 | B3 | B4 | B5 |
| --- | --- | --- | --- | --- | --- | --- |
| OZ-01 东亚核心 | ○ | ● | ● | ● | ● | ● |
| OZ-02 东北亚 | ○ | ○ | ● | ● | ● | ● |
| OZ-03 内亚—草原—青藏 | ○ | ○ | ● | ● | ● | ● |
| OZ-04 南亚 | ○ | ● | ● | ● | ● | ● |
| OZ-05 东南亚 | ○ | ○ | ● | ● | ● | ● |
| OZ-06 西亚—北非 | ○ | ● | ● | ● | ● | ● |
| OZ-07 欧洲—地中海 | ○ | ● | ● | ● | ● | ● |
| OZ-08 撒哈拉以南非洲 | ○ | ○ | ● | ● | ● | ● |
| OZ-09 北美洲 | ○ | ○ | ● | ● | ● | ● |
| OZ-10 中美洲 | ○ | ○ | ● | ● | ● | ● |
| OZ-11 安第斯—南美 | ○ | ● | ● | ● | ● | ● |
| OZ-12 澳大利亚—美拉尼西亚 | ● | ● | ● | ● | ● | ● |
| OZ-13 波利尼西亚—密克罗尼西亚 | ○ | ● | ● | ● | ● | ● |

`○` 格必须写 **full 内容**：`summary`＋`activeConditions`＋`forbiddenConcepts`＋`positiveExamples≥2`＋`composite`＋`transitionConditions`＋`sources` 全填，内容为“AI 聚合社会/世界网络/复合处境/区域—年代包”，不能写“未开放/无内容/待 W2”。`●` 格也不得只写“有可玩席”而空内容：它同时是世界内容，且要与该区可玩席（如 known）相容，不写死未核定的真实人物细节。

## 4. 史实、证据与复合标注（真实为主 + 复合）

- **真实为主**：历史名称、地名、时人自称、制度/事件用真名并核史；不确定的标“争议/推断/考古/口传/后世记录”，不把一家的重建当共识。
- **复合允许且须标注**：深时、无文字/无国家、局部史料稀薄处用复合处境/聚合；`composite.is=true`，`note` 写“据证部分（考古/文献/口传）—复合部分（合成原则、拼接依据、不混用时代/地域）”。不得把复合内容伪装为确证；不得把真实创伤写成资源/奇观。
- **不造事实**：不编造人名、战役、文献、遗址、数字、URL；无据可考者写入 `gaps` 或降级为复合，不写成“史实”。
- **来源**：一条来源对一个具体断言；考古/博物馆/百科/通史/专著/论文/口传/语言材料皆可；有争议列阵营；来源不足处 `gaps` 说明。来源条目可为 `{title,note}` 或 string，`url` 可选但不得伪造。
- **术语纪律**：当时话语优先；现代分析词只作“今语注/后世分析标签”，不作时代自称；不写“前自由主义/前民族主义”等预告；不把现代范畴（经济/宗教/世俗/阶级/民族/公民社会/意识形态）无中介套给古代。
- **反欧洲中心/反刻板**：每区写内部差异、冲突与另类可能；不写“非洲=部落”“美洲=三帝国”“欧洲=封建→工业”“内亚=游牧掠夺”“印度=种姓本质”“中国=儒家静态”“伊斯兰=铁板”；不以“文明/野蛮/原始/酋邦阶段”排序；不用“发现/新大陆”作中性词（按语境用到达/接触/入侵/征服）；殖民/帝国/人身占有/性别/被排除者不得只作背景，须有证据与承担者；代称与归属按 `regional-audit-v81`（如迦太基跨地中海、双挂不重复计；卡拉尔 Caral；encomienda 委托监护；唐—宋/大和—律令—平安/晚清自强独立于明清）。
- **Q4 未定**：`world_mode` 三案（historical_mixed/fictional_composite/strict_real）可切；区域包写“真实为主＋复合标注”的结构，不依赖 Q4；未定前不写死真实人物细节（真实政权/制度/事件可写，具名人物/细节谨慎，必要时用职务/群体/复合标注）。

## 5. 反时代错置：通用 `forbiddenConcepts` 与分档要点

**原则**：A 类绝对误用（禁止作当时自称/普世标签）；B 类条件门控（需 provenance＋条件＋载体，未满足不得出现）；C 类词义转换（改具体词）。不是一刀切禁词，但 `forbiddenConcepts` 必须列出该档被禁止的**标签式用法**（可写“自由主义（现代标签）”等）。地区另加本区专属（如中国“封建”不作普世阶段、南亚“种姓”非本质、内亚“游牧掠夺”、非洲“部落”、美洲“发现/新大陆”、伊斯兰“铁板”等）。

| 档 | 通用 `forbiddenConcepts` 至少覆盖（作当时自称/普世标签时） | 可用当时话语（例） |
| --- | --- | --- |
| B0 深时 | 自由主义、民族主义、社会主义、共产主义、现代人权、公民社会、公共领域、意识形态、世俗主义、阶级、现代化、工业化、资本主义、现代民主/代议、民族国家、文明等级、原始人/野蛮人、部落（作泛化标签）、前自由主义/前民族主义预告 | 祖灵/神灵、互惠、礼物/宴飨、洁净/禁忌、丰产、亲属伦理、祖先祭祀、长老/酋长秩序、习惯法、神圣秩序 |
| B1 早期国家 | 同上；另加公民权/个人权利、现代国家、民族、封建（作普世阶段）、奴隶社会五阶段、“水利专制”普世论 | 天命/德、王法/正义、神庙—王权秩序、祖先祭祀、宇宙秩序（如 ma'at 类）、贡赋/再分配、保护费/贡赋、谱系—盟誓 |
| B2 古典 | 自由主义、民族主义、社会主义、现代人权、公民社会/公共舆论、意识形态、世俗主义、阶级、现代化、工业化、资本主义、现代民主；封建/种姓/帝国/东方专制/宗教（作无差异整体）等无中介套用 | 公民—共和（限城邦/成员）、法/礼/天理/自然法（带翻译链）、沙门—业—解脱、士人—礼法/变法、王权—护法、行会/商人—自治、帝国秩序 |
| B3 后古典 | 同上；另加“中世纪/文艺复兴/启蒙/宗教改革”作非欧普世阶段、现代民族/种族、现代政党/公共舆论 | 寺院改革—戒律、市民—行会—特许、经院—教法—苏菲、士大夫—道学—书院、草原—谱系—习惯法、王权—护法、地方灵验、修道/朝圣/济贫 |
| B4 跨洋连接 | 现代民族主义（大众民族主义 18 世纪末—19 世纪，未满足条件不得作当时自称）、社会主义/共产主义（1820s–40s/1848，未满足条件不得）、现代人权（18 世纪起需条件）、意识形态（1796/19 世纪）、公民社会/公共领域/舆论（需印刷/报刊/结社/议会）、世俗主义/世俗化（现代范畴）、自由主义（最早 19 世纪初：Spanish liberales 1812；英国自由党 1859；15–17 世纪不得作自称）；“发现/新大陆”中性化；“资本主义/现代化/工业化/全球化/世界体系”作无条件的普世阶段 | 宗教改革/反宗教改革、虔信—纪律、契约—自然法（经翻译/本土化）、重商—主权、市民共和、自然法/习惯权利、行会—手艺本位、朝贡/商路—保护、改革/自强（本地语汇） |
| B5 工业—帝国门槛 | 不作**当时误用**而是**目的论/必然论**：必然现代化、必然民主、必然工业化、线性进步、文明等级、历史终点、社会达尔文主义/种族等级、把“自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义”当普世目标或倒推前代；现代范畴可作 19 世纪起的历史现象，但须限定条件与载体 | 宪政—代议（限条件）、工人—互助/社会主义（19 世纪起）、民族—自决/反殖民（19 世纪末—20 世纪）、改革—自强、保守—秩序、废奴/女权（18 世纪末—19 世纪）、宗教复兴/改革、科学—工程—教育（带条件） |

**硬规则**：
1. B0–B3 的 `positiveExamples` 不得出现“自由主义/民族主义/社会主义/现代人权/公民社会/意识形态/世俗主义”等作当时命名；B4 只有在 `context` 写明条件与传播/翻译链时才可作“后世分析/成形中”的例子，不得当“当时自称”；B5 可作历史现象但不得写“必然”。
2. 任何档都不写“前自由主义/前民族主义/前社会主义”等预告；不写“思潮家族/支持度/影响力/组织度 0–4/0–5 分档/固定家族数/解锁 tier”；不写“某主义必然带来某制度”。
3. `positiveExamples` 的名称用当时话语；若不得不用后世分析词，在 `context` 首句标“后世分析标签（非当时自称）”。
4. 思潮/观念是**条件生成**：写清载体、机构、渠道、危机/经验/利益、外部接触；不写“某文明天生有某思潮”。
5. 禁止“○ 格=未解锁/暂无内容”；禁止“B0 无内容/只有前传”；禁止把 `●` 格写成“可玩所以不用写世界内容”。
6. **B5 档界（1750–1900）**：`summary`/`activeConditions`/`positiveExamples`/`title` 只写到 **1900**；跨过 1900 的长期过程写到“到 1900 年仍在位/仍在进行”（如 1876–1900 迪亚斯政权、到 1900 年朱拉隆功在位）；**1901–1913 既不在主盘（终年 1900），也不在 20 世纪扩展（1914–2000）内**，不得写成 B5 已发生或提前；可放 `gaps` 或 `transitionConditions` 并标“1900–1914 未覆盖（主盘与扩展之间）”，20 世纪扩展自 1914 起另计。B5 `transitionConditions` 可列 1914+ 扩展后史，但须标明“20 世纪扩展（可选）后史，不是本档事件”。

## 6. 自我复核清单（writers 提交前逐项）

- [ ] `id`/`name` 与 canonical 一致；`cells` 恰 6 格 B0–B5；`id='OZ-XX-Bn'`；`years` 与 `ERA_BANDS` 一致。
- [ ] 每格 `status/playable` 与 §3 矩阵一致（○=false，●=true）；未改 canonical。
- [ ] 每格 `summary`/`activeConditions`（≥2）/`forbiddenConcepts`（≥4）/`positiveExamples`（≥2）/`composite{is,note}`/`transitionConditions`/`sources` 均非空；○ 格也是 full 内容。
- [ ] `sources`/`overview` 不造；`gaps` 诚实列出；`composite.note` 写清据证/复合；争议有标注。
- [ ] `positiveExamples` 是当时命名/条件，含 `carriers`；B0–B3 无现代“主义”作为正例；无“前主义”预告。
- [ ] 无“支持度/组织度/0–5/固定家族/解锁/tier/文明等级/先进落后/等待现代化”等词；无“发现/新大陆”中性化、无“部落/原始/野蛮”泛化；有内部差异与冲突。
- [ ] 区包正文约 1200–2500 汉字（可更长）；有 `networkNodeRefs`（建议 ≥2，写关联 `NET-xx`）；有 `gaps`。
- [ ] 运行 `node --check`；data-dev 的 loader/lint 若可用则跑通；未知字段 warning 清零。

## 7. 与 data-dev loader / `era_context` schema 的映射（供 data-dev，writers 不用管）

| 区域包（camelCase） | `era_context` schema（snake_case） |
| --- | --- |
| `pack.id`（`OZ-xx`） | `area_ref` |
| `cell.bandId` | `band_ref` |
| `cell.id` | `id`（如 `OZ-01-B0`；如 schema 需要更细 id，加前缀/固定映射） |
| `cell.years{start,end}` | `years{start_year,end_year}` |
| `cell.activeConditions` | `active_conditions[]` |
| `cell.forbiddenConcepts` | `forbidden_concepts[]` |
| `cell.positiveExamples` | `positive_examples[]`（≥2） |
| `cell.composite{is,note,attested?,composite_part?}` | `composite{is,note}`（可保留子字段） |
| `cell.transitionConditions` | `transition_conditions[]` |
| `cell.title`/`summary` | `notes` 或 UI 展示字段（loader 决定） |
| —（writers 不填） | `clock`: 由 canonical `ERA_BANDS.turnYears` 派生 `years_per_period`；`years_per_generation` 用 `GENERATION_YEARS=30`；`node_cadence` 用默认（如 1/按年）或 loader 约定；`society_refs[]` W1 可空、W2/W3 回填 |

- loader 已确认：`id/name` 对 canonical；6 格；`status/playable` 对 COVERAGE；`years` 对 `ERA_BANDS`；必填文案非空；`positiveExamples≥2`；`composite` 有 `is+note`；`sources` pack/cell 各 ≥1；可选字段 `gap/gaps/note/composite.attested/composite_part/networkLinks/sources[].url/author/year`；未知字段 warning（`E-PACK-W01`）；文本扫描对早档现代范畴、A 类词、禁词报错/警告。**C 类词（帝国/封建/宗教/革命/阶级等）出现在 `title` 或 `positiveExamples[].name` 现报 `E-ANACHRON-009` error**（prose 的 `summary/overview/activeConditions/context` 不报，仍可作历史叙述并限定语境）；当前 13 个真实包已全部清零（0 error 0 warning）。
- 规范例：`v8/content-examples/area-pack.example.js`（`OZ-00` 虚构规范例，**不入 canonical/覆盖矩阵**；不是任何真实区的替代稿）；data-dev 自己的 fixture 另写 `v8/content-fixtures/area-pack.example.js`（OZ-01 版），两者并存，真实区包以 writers 的 `OZ-01..13` 为准。

## 8. 参考与来源（写作用，不替代你自己的来源台账）

- `temp/zhiguo-v8-design/content-architecture-v81.md` §1.2/§2.1/§2.4/§4（字段/反错置/QA）；`world-scope-v81.md` 终稿（13 区/54 次区域/120 席/60●18○/14 网络/术语与对账）；`regional-audit-v81.md`（9×6 审校、术语 A/B/C、覆盖阈值、must_not_collapse、对账项）；`ideas-context-v81.md`（四重校验、负清单、当时话语）；`v8/docs/W0-canonical.md`/`W0-data.md`（canonical 与 schema）。
- 写作者须自行给每格来源（见 §4）；本文件中的示例词不是史实断言。**不得把本契约/示例当史料来源。**

## 9. 变更与冻结

- 版本：`w1-area-pack-v1`（2026-12-31，与 data-dev loader 对齐）。字段/必填项变更须 content-architect + data-dev 同步；writers 私加字段只作 warning，不保证被 loader/UI 消费。
- W1 只完成区域—年代格；dossier/seat/current/program/policy/knowledge/event 等见后续 W2–W6 与设计稿。W1 区域包不得称为完整游戏、切片或“第一版”。

## 10. W1 区域包复核记录（content-architect，2026-12-31）

复核方式：逐区读全文＋`validateAreaPack`（data-dev loader）逐包校验＋`node tools/lint-content.mjs --require-areas --quiet` 全量。**最终：13/13 有效、78 格（●60/○18）与 canonical 对账 78/78、逐包 0 error 0 warning、lint exit 0**（区包自报研究缺口 70 条，属 writers 诚实记录，非错误）。

| 区 | 复核结论与已改项 |
| --- | --- |
| OZ-01 东亚核心 | 通过；B5 的 1901–1913（清末新政、日俄 1904–05 等）移出已发生叙述，标“不在主盘档内”；顶层 `note` 字段移除（可选字段为 `notes`）；0/0 |
| OZ-02 东北亚 | 通过；B5 日俄 1904–05、中东铁路 1896–1903 改写到“到 1900 年/主盘外”；0/0 |
| OZ-03 内亚—草原—青藏 | 通过；B5 transition 的 1904 英军入藏、1911 外蒙古独立改标“1900–1914 未覆盖（主盘外）”；0/0 |
| OZ-04 南亚 | 通过；B5 删 1905 反分割/1906 穆斯林联盟的已发生叙述并标未覆盖；C 类正例名“反种姓…”改“反瓦尔那—贾提等级…”；0/0 |
| OZ-05 东南亚 | 通过；C 类命名（酋邦/宗教学校/革命/现代化）改具体；朱拉隆功改“到 1900 年仍在位”；0/0 |
| OZ-06 西亚—北非 | 通过；B5 立宪 1905–11、1907 协约等移出；阿卜杜勒哈米德/恺加改“到 1900 年仍在位”；C 类 title/正例名改具体；0/0 |
| OZ-07 欧洲—地中海 | 通过；B5 1905 革命移出；C 类 title/正例（帝国/封建/宗教/革命）改具体（领主法—封臣—庄园、教会改革等）；0/0 |
| OZ-08 撒哈拉以南非洲 | 通过；gaps 去掉禁用显示词“支持度”；coverageNote 由“8 席”改“13 席＝主名单 8＋同批 5”；英布战争改“到 1900 年仍在进行”；0/0 |
| OZ-09 北美洲 | 通过；修 `America's` 引号语法错；B5 正例“跨部落联盟”改“跨群体联盟”；0/0 |
| OZ-10 中美洲 | 通过；B2 正例 context 去掉 A 类“野蛮”表述；B5 正例“种姓”改限定语境；迪亚斯/卡斯特战争改“到 1900 年仍在位/进行”；0/0 |
| OZ-11 安第斯—南美 | 通过；无阻断项；0/0 |
| OZ-12 澳大利亚—美拉尼西亚 | 通过；B5 transition 的 1901 联邦/白澳、1910s 保护政策从“20 世纪扩展后史”改标“1900–1914 未覆盖段”；0/0 |
| OZ-13 波利尼西亚—密克罗尼西亚 | 通过；删 B0 的“未解锁/解锁”措辞（改“不是空档/无内容”）；B5 1901–1913 标未覆盖、1914 起为扩展；0/0 |

**统一口径（已写进本契约）**：①B5 主档 1750–1900；1901–1913 不在任何档（主盘 1900、扩展 1914 起），不得写成 B5 已发生；可放 gaps/transition 标“1900–1914 未覆盖”。②B0–B3 `positiveExamples` 不得用现代“主义”作正例；B4 须条件/翻译链；B5 可作历史现象但禁必然论。③C 类词（帝国/封建/宗教/革命/现代化/种姓/部落/酋邦/阶级等）尽量不在 title/positiveExamples.name 作泛化命名，改具体政体/群体/事件/制度名；context 中作分析词并限定语境。④`notes` 是顶层可选字段，cell 级 `note`/`notes` 可用；`composite.attested/composite_part` 用于“据证/复合”分界。⑤区包正文超过建议 1200–2500 字不阻断（内容密度/来源足即可），但 W1 要 13 区全覆盖；gaps 诚实列缺口。

**未尽事项（留 W6/后续）**：来源条目为 writers 自报的书目（未逐条外部核验；W6 抽样审）；具名人物/宫廷细节多留待 dossier/seat（Q4 未定前不写死）；部分区包正文 7000–8000 字（超出建议，不阻断）；1900–1914 未覆盖段在 13 区中已如实标注，是否设专包由后续世界架构决定；dossier/seat 的 `evidence[]/disputes[]/silences[]/recorded_by[]/source_confidence` 字段在 W1 区域包中只部分以 sources/composite/gaps 体现，W2/W3 按 `content-architecture-v81.md` schema 落。
