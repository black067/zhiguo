# W4 数据层：再扩 16 席（36/120）、入口可提 execution 模板报告、批量只读加载 helper

> 范围：W4 批次（完整游戏的下一批工程/内容，不是交付/切片/原型）。本文件记录 data-dev 的 W4 写作用域：`v8/src/content/packs/{manifest,seat-loader,seat-pack,runtime,index}.js`、`v8/tools/{lint-content,coverage}.mjs` 的 W4 口径、`v8/tests/content-w4-seats.test.mjs`、`v8/tests/content-w2|w3/tests` 适配、本文件。**未改** canonical 冻结名单（只读）、core、ui、旧 v5、根 package.json、共享库 36/17。
> W3 文档见 `W3-data.md`（W3 时点口径：20 席 / 19 必做）；W4 起 `--require-seats` / `coverage --strict-seats` 的 required 口径是 **35 席**（W2 必选 7 + W3 新 12 + W4 新 16），可选 `[asante]`，合计 36/120。

## 1. W4 清单（`packs/manifest.js`）

| 常量 | 值 |
| --- | --- |
| `W4_SEAT_IDS`（新 16） | `seat.east-asia-core.shang-zhou`、`seat.east-asia-core.late-qing`、`seat.northeast-asia.yamato-ritsuryo-heian`、`seat.inner-asia.ganden-phodrang`、`seat.west-asia-north-africa.ancient-egypt`、`seat.west-asia-north-africa.mesopotamia`、`seat.europe-mediterranean.greek-poleis`、`seat.southeast-asia.malacca`、`seat.sub-saharan-africa.mali-songhai`、`seat.sub-saharan-africa.zulu`、`seat.north-america.haitian-revolution`、`seat.mesoamerica.maya-classic`、`seat.europe-mediterranean.england-britain`、`seat.europe-mediterranean.france`、`seat.europe-mediterranean.russia`、`seat.west-asia-north-africa.safavid-qajar` |
| `W4_REQUIRED_SEAT_IDS`（必做 35） | `W2_REQUIRED_SEAT_IDS`（7）＋`W3_SEAT_IDS`（12）＋`W4_SEAT_IDS`（16） |
| `W4_OPTIONAL_SEAT_IDS`（可选 1） | `['seat.sub-saharan-africa.asante']`（W2 可选已落盘） |
| `SEAT_PACK_FILES`（36 席） | W2 10 + W3 12 + W4 16 去重（每席 → `<seatId>.js`，`packs/seats/`） |
| 历史常量 | `W2_PILOT_SEAT_IDS`（10）、`W2_REQUIRED_SEAT_IDS`（7）、`W2_OPTIONAL_SEAT_IDS`（3）、`W3_SEAT_IDS`（12）、`W3_REQUIRED_SEAT_IDS`（19）、`W3_OPTIONAL_SEAT_IDS`（[asante]）保留不变 |

- 多入局年席一包一个 canonical `entryYear`（`seat.entry_year`）：shang-zhou -1250|-1046、yamato-ritsuryo-heian 538|710、mesopotamia -3200|-1792|-934、mali-songhai 1235|1464、england-britain 1066|1215|1688、france 987|1661|1789、russia 882|1547|1700、safavid-qajar 1501|1789；其余单年（late-qing 1861、ganden-phodrang 1642、ancient-egypt -3000、greek-poleis -800、malacca 1400、zulu 1816、haitian-revolution 1791、maya-classic 250）。省略 `entryYear` 用 pack 的 `seat.entry_year`；与 pack 不一致 → `E-PACK-036`；canonical 不适用 → `E-PACK-033`。
- `scanSeatPackages` 缺省 `requiredIds = W4_REQUIRED_SEAT_IDS`、`optionalIds = W4_OPTIONAL_SEAT_IDS`；传 `requiredIds: W2_REQUIRED_SEAT_IDS`（7/3）或 `W3_REQUIRED_SEAT_IDS`（19）可做 W2/W3 收尾门；新增 `w4Required:16`、`w4Present`、`entryPolicySeats`（W4 中严格 eligible 的席 id）、`entryPolicyMissing`（W4 有效但无严格 eligible 模板的席 id）。

## 2. 入口可提执行模板检查（`seat-pack.js` `entryPolicy`；W4 新增，报告 + warning）

W4.md：W4 新席“至少 1 个在入口即可行的 policyTemplate 带 execution”，data 层不能完全评估条件 → 给 report / warning（W2/W3 不强求）。实现：`validateSeatPack(pack, {..., requireEntryPolicy})` 产出 `entryPolicy`（所有席都有报告；`requireEntryPolicy` 只在 W4 新席由 `scanSeatPackages`/`runtime.loadSeatContent` 传 true）：

```
entryPolicy = {
  heuristic: 'data-side static only …；engine listAvailablePolicyProposals 为硬判',
  templateCount, eligible: [严格 eligible 的模板 id], candidates: [乐观候选 id],
  withExecution: [hasExecution 的模板 id], alreadyInForceTemplates: [在行 clause 的 policyRef/templateRef 指向的模板 id],
  details: [{ id, hasExecution, hasExecutor, flowsOk, hasConsequence, requiredFacts, staticallyBlocked,
              unverifiedConditions, unresolvedFacts(=unverifiedConditions), yearBlocked, alreadyInForce,
              executionOk, eligible, engineMustVerify }]
}
```

- `hasExecution`：template 自己的 `execution`（或 `parameters.execution`，不是只在 clause 上）有 `executor`（每个 id ∈ pack `actors`）、`flows` ≥1 且每条 `unit` 为非空字符串。
- `staticallyBlocked`：`conditions` / `applies_if.facts` 中在 pack `objects.conditions` 里存在且为 falsy（false）的键 → 阻断。
- `unverifiedConditions`：`conditions` / `applies_if.facts` 中未在 `objects.conditions` 登记的键（engine 严格解析条件时通常判未满足；data 不当作入口可行的硬证据）。
- `yearBlocked`：`applies_if.years` 存在且不含 pack 的 `entry_year`。
- `alreadyInForce`：pack `policies`（在行 clause）的 `policyRef|policy_ref|templateRef|template_ref|policyTemplateRef` 指向该模板 → 不算“入口可提”（engine 侧已在行）。
- **`eligible`（严格静态）** = `hasExecution && !staticallyBlocked && !unverifiedConditions && !yearBlocked && !alreadyInForce`；`candidates` = `executionOk`（`hasExecution && !staticallyBlocked && !yearBlocked`，可能含未登记条件/已在行；供 engine 硬验）。
- **`E-PACK-W46`（warning）**：`requireEntryPolicy && eligible.length === 0` → “缺入口可提且带 execution 的 policyTemplate…”（附乐观候选与需补项）；**不阻断 `ok`**。W2/W3 席不产生 W46。
- 报告出口：`loadSeatContent(...).entryPolicy` / `.validation.entryPolicy`；`scanSeatPackages()` 的 `reports[id].entryPolicy`、`entryPolicySeats`、`entryPolicyMissing`；`lint-content --json` 的 `sections.seatPacks.entryPolicySeats/entryPolicyMissing` + 文本行“W4 入口可提且带 execution 的 policyTemplate（data 侧静态启发式）：n/16 席”；`coverage` 同字段 + 逐席列出 eligible 模板 id。
- **边界**：这是 data 侧静态启发式（executor/flows/unit + pack conditions true/false + applies_if.years + in-force templateRef），**不是 engine 可行性硬判**；engine `evaluatePolicyFeasibility`/`listAvailablePolicyProposals` 还看 forum_requirements/venues/institutions/channels/conditions 求值等。W4 验收的“≥3 席入口可提”以 engine 真跑为准（content-architect/engine 复核）；W4 数据测试硬断言“≥3 个 W4 有效席有严格静态 eligible 模板”，并把无 eligible 的 W4 席列入 `entryPolicyMissing`（并各有 W46）。实测提示：`conditions` 写中文散文/未登记键 → 不算 eligible（engine 通常也阻断）；请用 `objects.conditions` 里值为 true 的条件键，或省略 `conditions`/`applies_if.facts`；已在行的模板不要再用作入口可提（engine `alreadyInForce`）。

## 3. 批量只读 helper（W4 AI 世界 / 工具；不写规则）

```js
import { loadSeatContents } from '../src/content/packs/index.js';        // 等价 defaultContentRuntime.loadSeatContents
const { ok, requested, okIds, failed, results } = await loadSeatContents(seatIds, { entryYear?, entryYearBySeat? });
// results[seatId] = loadSeatContent(seatId, entryYear) 的结果（含 bundle/errors/status/entryPolicy）；failed:[{seatId,status,reason}]
```
- 也可 `createContentRuntime({...}).loadSeatContents([...], { entryYear: …, entryYearBySeat: {seatId: year} })`；未落盘/无效席按 `loadSeatContent` 语义返回 `status:'missing'|'invalid'`（`failed` 带 reason 如 `E-PACK-031`/`E-PACK-030`），不抛、不造假内容。engine 的 AI 世界（`initializeWorld` 等）用 `results[id].bundle` 即可（`bundle` 展平、含 `flows`/`currentCandidates`、`seat/dossier/areaPack/cell`）。
- `loadSeatContent` 的 W4 新席会带 `requireEntryPolicy:true`，故 W46 警告会出现在结果 `warnings` 中（W2/W3 席无 W46）。

## 4. 命令/输出（W4 口径）

```powershell
npm run v8:lint                       # seat packs 段：W2/W3/W4 批次，有效 X/36，必做 n/35（W2 7 + W3 12 + W4 16），可选 c/1；W4 入口可提 execution 模板 m/16
node v8/tools/lint-content.mjs --require-seats --require-areas --quiet   # W4 收尾：35 必做齐全有效才 exit 0（缺失 → E-PACK-MISSING；W46 仍只是 warning）
node v8/tools/lint-content.mjs --no-seats --quiet       # 跳过 seat packs 与共享库段（W0/W1 段）
npm run v8:coverage                   # 硬结构 + 配额 + 区包段 + seat packs（36 席、35 必做、entryPolicySeats/Missing）+ 共享库
node v8/tools/coverage.mjs --strict-areas --strict-seats   # W4 收尾：区包 13/13 且 35 必做有效才 exit 0
```
- `lint` 的 `sections.seatPacks` 新增 `w4Required:16`、`w4Present`、`entryPolicySeats`、`entryPolicyMissing`；`reports[id].entryPolicy`；退出码：present 但校验失败/载入失败 → error；缺失默认 warning，`--require-seats` 下 35 必做缺失/未通过 → error；W46 不影响退出码。`coverage` 的 `seatPacks` 同字段；默认退出码仍只看 canonical 硬结构（席包问题列 gaps；`--strict` 有缺口 exit 1）。
- `--no-seats` 行为不变（跳过 seat packs 与共享库段）。

## 5. 最终实测状态（W4 16 席全部落盘后）

- seat packs：**有效 36/36、无效 0、缺失 0、载入失败 0**；必做 **35/35**（W2 必选 7/7 + W3 新 12/12 + W4 新 16/16）；可选 1/1（asante）；全部 36 包 **0 error / 0 warning**（E-PACK-W46 = 0）。**36/120 席不是完整内容**；其余 84 席 W5+。
- W4 16 席全部通过 `loadSeatContent`（status=ok、0E0W、dossier/objects 完整、满足 W3 最低对象要求与 advance 测试），且各有 1 个严格 `entryPolicy.eligible` 入口可提 execution 模板（`eligible` / 在行框架模板）：
  - `seat.east-asia-core.shang-zhou`（-1250）`policy.shangzhou.rites`（在行 `policy.shangzhou.fang`）；`seat.east-asia-core.late-qing`（1861）`policy.lateqing.self-strengthening`（在行 `policy.lateqing.lijin-customs`）；`seat.northeast-asia.yamato-ritsuryo-heian`（538）`policy.yamato.buddhism`（在行 `policy.yamato.uji`）；`seat.inner-asia.ganden-phodrang`（1642）`policy.ganden.endowment`（在行 `policy.ganden.estate`）。
  - `seat.west-asia-north-africa.ancient-egypt`（-3000）`policy.egypt.basin_corvee_campaign`（在行 `policy.egypt.temple_granary`）；`seat.west-asia-north-africa.mesopotamia`（-3200）`policy.mesopotamia.canal_corvee`（在行 `policy.mesopotamia.temple_ration`）；`seat.europe-mediterranean.greek-poleis`（-800）`policy.greek.apoikia_foundation`（在行 `policy.greek.oikos_patrimony`）；`seat.southeast-asia.malacca`（1400）`policy.malacca.shahbandar_harbour_dues`（在行 `policy.malacca.adat_harbour_custom`）。
  - `seat.sub-saharan-africa.mali-songhai`（1235）`policy.mali.caravan_protect`（在行 `policy.mali.manden_order`）；`seat.sub-saharan-africa.zulu`（1816）`policy.zulu.regiment_reform`（在行 `policy.zulu.kingship_framework`）；`seat.north-america.haitian-revolution`（1791）`policy.haiti.uprising`（在行 `policy.haiti.plantation_order`）；`seat.mesoamerica.maya-classic`（250）`policy.maya.royal_tribute`（在行 `policy.maya.kingship_order`）。
  - `seat.europe-mediterranean.england-britain`（1066）`policy.england.domesday`（在行 `policy.england.norman_settlement`）；`seat.europe-mediterranean.france`（987）`policy.france.capetian_consolidation`（在行 `policy.france.capetian_kingship`）；`seat.europe-mediterranean.russia`（882）`policy.rus.varyag_route`（在行 `policy.rus.kievan_tribute`）；`seat.west-asia-north-africa.safavid-qajar`（1501）`policy.safavid.qizilbash_land`（在行 `policy.safavid.shia_kingship`）。
  - 多入局年席本批一包取一个 canonical 年（shang-zhou -1250、yamato 538、mesopotamia -3200、mali-songhai 1235、england-britain 1066、france 987、russia 882、safavid-qajar 1501）；同席其余 canonical 入局年属 W4+ 变体，不另写文件。
- 落盘过程中的修正记录（供 content-architect/lead 复核参考）：
  - mali-songhai 首版 `relations_to_RGP.P` 指向未解析 policy id（`E-PACK-W42` 为 **error**，非 warning——W2/W3 文档里“W42 warning”的表述以本条为准）与入口模板 `conditions` 为中文散文未登记 → writer 改为登记真值条件；为避免两条在行 clause 挤占同一模板（engine 会判 alreadyInForce），新增在行框架模板 `policy.mali.manden_order`，`caravan_protect` 留作入口可提模板。
  - shang-zhou 首版 outcome text 含 A 类词“野蛮人”（`E-ANACHRON-010`，叙述字段不做否定式豁免）与 `program.source_current_refs` 悬空（`E-PACK-043`）→ writer 已修。
  - ancient-egypt / mesopotamia / zulu 首版 `E-STRUCT-004`（字段缺/类型）→ 已修；greek-poleis 首版 `dossier.institution_refs` 悬空（`E-PACK-043`）→ 已修；maya-classic 首版 `currents[0].texts_slogans[0]` 含现代范畴“意识形态”（`E-ANACHRON-001`）→ 已修；safavid-qajar 写盘过程中一度被截断（读取方报 `E-PACK-LOAD`/Unexpected end of input，可读不静默；非最终错误）→ 写完后修 `policyTemplates[4].domain`（governance 非枚举）、`facts[4/5].aspect`（“分”非枚举）与 `trend.direction`（rising/mixed 非枚举）的 `E-STRUCT-006` → 通过。
  - 口径备注（未改 schema）：`policy.domain`、`fact.aspect`、`fact.trend.direction` 等枚举以 `schema/objects.js` 为准；早期 band 的 `texts_slogans` 写“意识形态/宗教”等现代范畴仍可能触发 `E-ANACHRON-001/009`（C 类为 warning，A 类为 error）。
- 门禁（写完本文件时实测）：`node --test --test-isolation=none "v8/tests/**/*.test.mjs"` → **176 tests / 176 pass / 0 fail / 0 skipped**（W4 收尾门激活：36 席有效、35 必做、w4Present=16、entryPolicySeats=16；其中 engine 在 `w4-rules.test.mjs` 追加真 AI 执行政策验证 1 项后复跑 176/176，数据层口径自身 175 项）；`npm run v8:test` 同期 175/175（含 engine 新增项后 176/176）；`lint-content --quiet` exit 0（seat packs 有效 36/36、必做 35/35〔W2 7/7 + W3 12/12 + W4 16/16〕、可选 1/1、W4 入口可提 16/16 席）；`lint-content --require-seats --require-areas --quiet` exit 0；`coverage --strict-areas --strict-seats` exit 0（硬结构 PASS、区包 13/13 对账 78/78、seat packs 36/36、必做 35/35、共享库 tradition 36 / formation_schema 17）。
- 不回归：W2 8 席（含 asante）与 W3 12 席全部仍有效、0E0W；W1 区包 13/13、78 格（●60/○18）；W0 正例/反例按期望；共享库 36/17；canonical 未动。
- 入口可行性的硬验（engine `listAvailablePolicyProposals` / `takePolicyProposal` / `advanceYear`）由 writers 各自实跑并回报（16 席均见入口模板可采纳、条款 fulfilled/delayed→fulfilled、目标 partially_fulfilled；条件触发的走样/失真按各包 facts 如实发生）；**engine 侧互证**：`initializeWorld({ai:[{seatId:'seat.east-asia-core.shang-zhou', content: res.bundle}]})` → `aiScoreAvailableProposals` 得 `policy.shangzhou.rites`（execution_block:yes，与本文件 `entryPolicy.eligible` 一致）→ `runAiWorldStep` 采纳为 `clause.policy.shangzhou.rites` → 再推 1 年 `tickLog{kind:'execution'}` 为 fulfilled，真实 flows（oracle_bones +100 片、ritual_bronzes +20 件）→ registers 变化。content-architect 的 `W4-CONTENT-REVIEW` 以真实 engine 复核为准，本文件 §2 的 `entryPolicy` 只是 data 侧静态预筛。

## 6. 已做 / 未做（W4 边界）

**已做**：W4 16 席清单与 36 席 `SEAT_PACK_FILES`；`W4_REQUIRED_SEAT_IDS`=35、`W4_OPTIONAL_SEAT_IDS`=[asante]；`scanSeatPackages` W4 缺省口径 + `w4Required/w4Present/entryPolicySeats/entryPolicyMissing`；`entryPolicy` 静态启发式报告（eligible/candidates/withExecution/alreadyInForce/details）与 `E-PACK-W46`；`loadSeatContents` 批量只读 helper；lint/coverage W4 文案与 required 35；`tests/content-w4-seats.test.mjs`（9）；W2/W3 测试适配（W3 测试显式用 W3 口径 19；W2 scan3 默认 35）；`W4-data.md`。

**未做 / 边界**：
- 不写 W4 席包内容（writers + content-architect 复核）；不替史实/反时点/反错置审校；W4 仅 36/120 席，其余 84 席 W5+。
- `entryPolicy` 是 data 侧静态启发式，不完整评估 engine 可行性（forum_requirements/场域/否决/谓词求值/`alreadyInForce` 之外的状态）；W4 验收“≥3 席入口可提”以 engine `listAvailablePolicyProposals` 真跑为准；data 测试的 ≥3 是静态预筛断言；W46 为 warning，不影响 `ok`/退出码。
- `loadSeatContents` 只读加载（不注册引擎 state、不写规则、不跑 AI）；engine 的 AI 世界接口由其自身提供（`initializeWorld` 等，data 不 import core）。
- `E-PACK-W42`（`relations_to_RGP.{R,G,P}` 未解析）为 **error**；`E-PACK-W43`（未注册 term concept_refs）、`E-PACK-W44`（pack 与共享库同 id tradition）、`E-PACK-W45`（formation 库空时）为 warning。
- W4 规则（可执行政策/目标/退席/继任/AI 世界 v1）与 UI 属 engine/ui；本文件不改其代码。共享库仍 36 traditions / 17 formation（W4 不变）；canonical 数字未动。
- 未改旧 v5/根 package.json；W4 不能称完整游戏/可玩交付/原型。
