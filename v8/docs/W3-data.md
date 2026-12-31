# W3 数据层：批次扩席（20/120）、flows/currentCandidates 接入、19 必做收尾口径

> **W4 更新提示**：W4 起 `SEAT_PACK_FILES`=36 席（W2 10 + W3 12 + W4 新 16）、`--require-seats`/`coverage --strict-seats` 的 required 口径为 35 席（W2 必选 7 + W3 12 + W4 新 16）、可选 `[asante]`；新增 `requireEntryPolicy`/`entryPolicy` 报告与 `E-PACK-W46` warning（仅 W4 新席）、`loadSeatContents` 批量只读 helper、`w4Required/w4Present/entryPolicySeats/entryPolicyMissing`。本文件为 **W3 时点口径**（19 必做 / 20 席）；最新以 `W4-data.md` 与 `npm run v8:lint`/`v8:coverage` 为准。

> 范围：W3 批次（完整游戏的下一批工程/内容，不是交付/切片/原型）。本文件记录 data-dev 的 W3 写作用域：`v8/src/content/packs/{manifest,seat-loader,seat-pack,index}.js`（含 runtime 透传）、必要 schema 容错（`schema/objects.js`）、`v8/tools/{lint-content,coverage}.mjs` 的 W3 口径、`v8/tests/content-w3-seats.test.mjs`、`v8/tests/content-seat-pack.test.mjs`（W2 口径适配）、本文件。**未改** canonical 冻结名单（只读）、core、ui、旧 v5、根 package.json、共享库 36/17。
> W2 文档见 `W2-data.md`（W2 时点口径：7 必选 + 3 可选）；W3 起 `--require-seats`/`coverage --strict-seats` 的 required 口径是 **19 席**（W2 必选 7 + W3 新 12），见 §2。

## 1. W3 清单（`packs/manifest.js`）

| 常量 | 值 |
| --- | --- |
| `W3_SEAT_IDS`（新 12） | `seat.east-asia-core.tang-song`、`seat.east-asia-core.ming-qing`、`seat.northeast-asia.tokugawa`、`seat.south-asia.mughal`、`seat.europe-mediterranean.rome`、`seat.europe-mediterranean.byzantium`、`seat.north-america.iroquois`、`seat.mesoamerica.aztec`、`seat.polynesia-micronesia.tonga`、`seat.west-asia-north-africa.ottoman`、`seat.europe-mediterranean.dutch-republic`、`seat.northeast-asia.meiji` |
| `W3_REQUIRED_SEAT_IDS`（必做 19） | `W2_REQUIRED_SEAT_IDS`（7：qin-han、mongol-empire、joseon、umayyad-abbasid、prussia-germany、inca、aboriginal-australia）＋ `W3_SEAT_IDS`（12） |
| `W3_OPTIONAL_SEAT_IDS`（可选 1） | `['seat.sub-saharan-africa.asante']`（W2 可选、已落盘；meiji/mughal 在 W3 转正为必做） |
| `SEAT_PACK_FILES`（20 席） | W2 10 + W3 12 去重：每席 → `<seatId>.js`（`packs/seats/`）。`SEAT_PACK_FILES` 仍是 20 条；W4+ 未写席不在清册（`makeAllSeatFiles(SEATS)` 的 120 席约定仍用于 runtime：未写 → missing） |
| 历史常量 | `W2_PILOT_SEAT_IDS`（10）、`W2_REQUIRED_SEAT_IDS`（7）、`W2_OPTIONAL_SEAT_IDS`（3）保留不变（W2 文档/测试兼容）；`W3_SEAT_IDS` 中 meiji/mughal 本就在 `W2_OPTIONAL_SEAT_IDS` |

- 落盘即发现：`scanSeatPackages()` 默认读 `SEAT_PACK_FILES`（20 席）＋ `discoverSeatFiles()` 扫描 `packs/seats/seat.*.js` 中清册外的文件（W4+ 扩席无需改 loader，如 `SEAT_PACK_FILES` 未列出也会作为 discovered 纳入 expected）。`loadSeatContent(seatId)` 按 canonical 120 席的 `<seatId>.js` 约定查文件（未落盘 → missing）。
- 多入局年席：一包覆盖一个 canonical `entryYear`（`seat.entry_year` 必须 ∈ canonical `entryYears` 且档 ∈ `availableBands`）；省略 `entryYear` 用 pack 的 `seat.entry_year`；与 pack 不一致 → `E-PACK-036`；canonical 不适用 → `E-PACK-033`。canonical 可选年：tang-song 618/960、ming-qing 1368/1644、rome -509/-27、byzantium 330/476、ottoman 1299/1453/1789；其余 W3 席单年。多年变体 W4+。

## 2. 收尾口径与汇总

- `scanSeatPackages(opts)` 新增 `opts.requiredIds` / `opts.optionalIds`（缺省 = `W3_REQUIRED_SEAT_IDS` / `W3_OPTIONAL_SEAT_IDS`）；返回新增 `w2Required:7`、`w2RequiredPresent`、`w3Required:12`、`w3Present`；`required/requiredPresent/requiredMissing/optional/optionalPresent/optionalMissing` 按传入口径计算。W2 收尾门用 `{requiredIds: W2_REQUIRED_SEAT_IDS, optionalIds: W2_OPTIONAL_SEAT_IDS}`（7 必选 + 3 可选，W2 测试）。
- `lint-content`：`sections.seatPacks` 现为 **W3 口径**（required 19）：`--require-seats` 只把 19 个必做席（W2 7 + W3 12）的缺失/未通过升为 error `E-PACK-MISSING`；可选 `asante` 缺失始终 warning `E-PACK-MISSING-OPT`；`seatPacks.w2RequiredPresent`/`w3Present` 可见；文本行 "seat packs（W2/W3 批次）：有效 X/20，必做 n/19（W2 必选 a/7 + W3 新 b/12），可选 c/1…"。
- `coverage`：`seatPacks` 段同上字段（w2RequiredPresent/w3Present/required 19）；`--strict-seats` 要求无 invalid/loadErrors 且 requiredMissing 为空；文本段 "— seat packs（W2/W3 批次…）—"；`gaps` 中 `seat-pack:<id>`（必做缺/无效）、`seat-pack-optional:<id>`（可选缺）。
- 默认行为：`lint` 对“present 但校验失败/载入失败”始终 error；缺失默认 warning。`coverage` 默认退出码只看 canonical 硬结构（席包/区包问题列 gaps）；`--strict` 任何缺口 exit 1；`--strict-seats`/`--require-seats` 才因 seat packs 失败。`--no-seats` 仍跳过 seat packs 与共享库段（W0/W1 测试用）。

## 3. W3 规则字段接入（`packs/seat-pack.js`）

W3.md §3.6 / engine `core/rules/content.js` 消费的 seat pack 字段，现由 loader 识别并透传：

| objects 键（别名） | 类型/校验 | bundle 输出 | engine 读取 |
| --- | --- | --- | --- |
| `flows`（`flowRules`/`flow_rules`/`annualFlows`/`annual_flows`） | 宽松对象：每条须 plain object；须有 `register` 或 `name`/`flow_key`；禁用键深扫；不套 schema | `bundle.flows`（非空时） | `state.flowRules`（年度 flow 阶段 `runFlowStage`） |
| `currentCandidates`（`current_candidates`/`currentTemplates`/`current_templates`/`potentialCurrents`） | 宽松对象：每条须 plain object 且 **有 `id`**；完整 `current_idea` 形亦可；禁用键深扫；不做 current_idea 全 schema/术语门控（候选≠已生成 current） | `bundle.currentCandidates`（非空时） | `state.currentCandidates`（phi 阶段过闸；引擎 `normalizeCurrentRecord` 归一） |

- 其它 W3 字段：`goalClusters[].claims[].criteria` 可写结构化对象（W0 schema 的 `criteria` 为 any 数组，已允许）；`relations[].settlement{region,register,rates{extraction,incentive,coercion},requires}` 已在 relation_instance schema（W2 起）；`objects.registers` 的池名须与 settlement/flows 的 `register` 对应（否则引擎 `register_missing`，loader 不报错但提示见文档）。
- `seat-pack.js` 的 `validateSeatPack` 对已落盘内容包使用 provenance-only 术语门控 + packProfile claims（见 `W2-data.md` §4；W3 不变）；早档现代范畴 `E-ANACHRON-001/006`、预告 `008`、量化/配额/解锁禁字段、`E-PACK-043/045` 引用闭合均不变。
- **W3 口径补充（packProfile 的 gloss）**：对已落盘内容包（packProfile），`current_idea.gloss` 与 `program.gloss` 是“今语注”（现代分析注释），**不做术语门控**（允许在 16 世纪语境写“不是现代世俗主义/人权”这类对照说明；世俗主义/现代人权/自由主义等出现在 gloss 不再触发 E-ANACHRON-001/007）；反错置仍由 `local_name`/`emic_name`/`texts_slogans`/叙述字段承担（早于首见年或处于 forbidden band 的现代范畴照报 001/006；A 类词在命名/叙述字段照报 010）。**W0 默认 `validateContent`（不传 packProfile）的 gloss/007 检查不变**；`canGenerateCurrent` 不变。实测：莫卧儿（B4）`sulh_i_kul`/`akbari_settlement` 的 gloss 提及世俗主义/现代人权，修前误报、现通过（emic 名与叙述未变）。
- schema 容错（W3 新增）：`actor` 增可选顶层 `org`（any；等同 `position.org`/`organization` 的组织/机构名；W2/W3 作者常用），其余 actor 必填/类型不变。W2 的 `W2-data.md` 中“objects 键之外顶层字段不识别”不变。
- `currents` 的入口态（`initial_current_refs` 是否 active/latent、`appears_if` 散文条件）属 engine 规则语义，data 层只校验引用可解；W3 复核中 content-architect 与 engine 按“入口 initial refs 应 active / 入口态不写 suppressed 触发词”处理（见 W3-CONTENT-REVIEW / W3-engine），loader 不改。
- 给 engine 的只读配合：无新增导出需求；`loadSeatContent` 返回的 `bundle` 已含 `flows`/`currentCandidates`（非空时）。`buildSeatBundle` 返回 `{ok, bundle, traditionsFromLib, counts}`（`counts` 含 flows/currentCandidates 计数）。

## 4. 测试

- `v8/tests/content-w3-seats.test.mjs`（8）：
  1. manifest：W3 12 个 id 对照 canonical（每个 ∈ `SEATS`、有 `entryYears`）；`SEAT_PACK_FILES`=20；`W3_REQUIRED_SEAT_IDS`=19（W2 7 + W3 12）；`W3_OPTIONAL_SEAT_IDS`=[asante]；W2 历史常量不变；meiji/mughal 原为 W2 可选；
  2. `scanSeatPackages()` 默认 W3 口径：expected≥20、required 19、w2RequiredPresent 7、w3Required 12、requiredPresent+requiredMissing=19、present+missing+loadErrors=expected、valid+invalid=present、报表覆盖 20 席；W2 7 必选有效；缺失只在 W3 席；可选缺口只在 `W3_OPTIONAL`；
  3. W3 有效包对象最低要求（逐包）：actors≥3、relations≥2、institutions≥1、venues≥1、traditions≥2、currents≥2、programs≥2、goalClusters≥1、policyTemplates+policies≥2、policies 在行条款≥1 且带结构化 execution（executor=pack 内 actor、requires 非空、delayYears|durationYears 数字、flows≥1 每条 unit 字符串）、obligations≥1、outcomes≥1、facts≥2、registers≥1、`dossier.sources`≥3；且 flows / currentCandidates / 结构化 criteria / relation.settlement 至少一项；bundle 集合键齐备；无 flows/currentCandidates 被当未知键的 W40；
  4. W3 有效包 `createGame → initializeFromContent → enableRules → advanceYear`：init ok、rules enabled、tickLog 增长且含 `year` 摘要；
  5. 错误拒绝/缺包：真实 W3 包注入悬空 `source_current_refs` → `E-PACK-043`；`support_score` → `E-QUANT-002`；flows 缺 register/name → `E-STRUCT-004`；未写的 W4+ canonical 席 → `missing` + `E-PACK-031`；可选缺口只在 `W3_OPTIONAL`；
  6. 夹具回归：`objects.flows`/`flowRules` 与 `currentCandidates`/`current_candidates` 归一并进 bundle；
  7. 导出清单：`W3_SEAT_IDS`/`W3_REQUIRED_SEAT_IDS`/`W3_OPTIONAL_SEAT_IDS`；
  8. W3 收尾门（19 必做全有效时自动生效）：`lint --require-seats --require-areas` exit 0（seatPacks valid=20、required=19、requiredPresent=19、w3Present=12；areas valid=13）；`coverage --strict-areas --strict-seats` exit 0（seatPacks valid=20、requiredMissing=0、w3Present=12；areas valid=13）。
- W2 测试适配（`content-seat-pack.test.mjs`）：注入扫描显式传 `requiredIds: W2_REQUIRED_SEAT_IDS`（7/3 口径）；新增默认（W3）口径断言 required=19/present 1/missing 18；W2 收尾门改为 scan 级（W2 7 必选）；真实试点 `expected>=20`；文本段标签 `/seat packs（W2\/W3 批次）/`。W0/W1 测试不回归（`--no-seats` 隔离不变）。
- 全量测试（最终实测见 §5）。

## 5. 最终实测状态

- seat packs：**有效 20/20、无效 0、缺失 0、载入失败 0**；必做 **19/19**（W2 必选 7/7 + W3 新 12/12）；可选 1/1（asante）。W3 12 席全部落盘并通过：`tang-song`（960）、`ming-qing`（1368）、`tokugawa`（1603）、`mughal`（1526）、`rome`（-509）、`byzantium`（330）、`iroquois`（1450）、`aztec`（1428）、`tonga`（1000）、`ottoman`（1299）、`dutch-republic`（1581）、`meiji`（1868）。**20/120 席不是完整内容**；其余 100 席 W4+。
  - 落盘过程中的修正（记录）：tang-song 曾因 `actors[].org` 未知字段（loader 增 `actor.org` 容错）+ `currents_by_era` 悬空引用（writer 修）通过；mughal 曾因 gloss 提及世俗主义/现代人权误报（packProfile gloss 放行后通过）；rome 曾因 `currents[].opponents` 缺/`rivals` 未知（writer 修）通过；meiji 首版曾短暂载入失败（writer 重写后通过）；tokugawa 曾有 1 条 W42 警告（`relations_to_RGP.P` 非 id，仅 warning，不影响 ok）。
  - W2 8 席（qin-han、mongol-empire、joseon、umayyad-abbasid、prussia-germany、inca、aboriginal-australia、asante）保持有效；共享库 36 traditions / 17 formation 不变；W1 区包 13/13、78 格 60●18○、W0 正例 18/反例 60 不回归。
- 测试（最终实测）：`node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **158 tests，158 pass，0 fail，0 skipped**（W0 content 60 + W1 content 25 + W2 content 15 + W3 content 8 + core/rules 50）；`npm run v8:test` 同样 158/158 exit 0。`npm run v8:lint` exit 0（seat packs 有效 20/20、必做 19/19、可选 1/1）；`lint-content --require-seats --require-areas` exit 0；`npm run v8:coverage` exit 0；`coverage --strict-areas --strict-seats` exit 0（硬结构 PASS、区包 13/13 对账 78/78、seat packs 20/20、必做 19/19、共享库 36/17）。
- W3 收尾门测试（`content-w3-seats.test.mjs` 最后一测）已激活并通过：lint `--require-seats --require-areas` 与 coverage `--strict-areas --strict-seats` exit 0，seatPacks valid=20/required=19/requiredPresent=19/w3Present=12。

## 6. 已做 / 未做（W3 边界）

**已做**：W3 12 席清单与 20 席 `SEAT_PACK_FILES`；`scanSeatPackages` 的 requiredIds/optionalIds 口径与 w2/w3 计数；lint `--require-seats` 19 口径、coverage `--strict-seats` 19 口径与文本/JSON 汇总；`objects.flows`/`currentCandidates`（含别名）识别、宽松校验、bundle 透传（engine 年度 flow / phi 候选）；`actor.org` 容错；W3 测试 8 个；W2 测试适配。

**未做 / 边界**：
- 不写 W3 席包内容（writers + content-architect 复核）；不替史实/反错置审校；W3 仅 20/120 席，W4+ 继续其余 100 席。
- 未新增 full schema 校验 `flows`/`currentCandidates`（宽松对象；由 engine 归一；flow 必填 register/name/flow_key、candidate 必填 id 仅基本约束）；未做 flow register 与 `registers` 池名的跨对象校验（engine 结算时 `register_missing`）；未校验 `settlement.rates` 数值范围（engine 侧 0..1 处理）。
- `W3` 可选仅 asante（已落盘）；若 writers 之后落盘 W2 之外的其它席（discovered），会出现在 expected/valid 中，不影响 required 19 口径。
- `action`/目标接口/结局/继任/政策提案等属于 engine W3（不在本文件 scope）；UI build 静态纳入 20 席由 ui-dev 负责（`SEAT_PACK_FILES` 20 席可供其读取；纯函数入口不变）。
- 未改 canonical/core/ui/旧 v5/根 package.json；未改共享库 36/17。W3 不能称完整游戏/可玩交付/原型。
