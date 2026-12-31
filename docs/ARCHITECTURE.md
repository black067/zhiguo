# 《执国》架构说明

目标不是做一次性成品，而是让内容持续扩充、玩法持续长出新枝。因此引擎只认**数据与注册表**，不认识任何具体政策、科技、国体或地区的名字。

## 1. 分层

```
src/content/          内容：纯数据包 + 事件函数
  manifest.js         登记启用哪些 pack
  packs/*.js          内容包（方略、文教、科技）
  organizations.js    选拔机制、组织架构、项目类型权重
  polities.js         国体
  world.js            区域、邦国
  tags.js             方略/文教/科技条目的专长标签中文名
  events.js           事件定义
src/core/             纯工具：rng、util
src/systems/          引擎与规则
  effects.js          效果注册表 + 生效效果汇总
  conditions.js       条件注册表 + 条件清单
  org.js              组织画像与预演公式
  power.js            军力/外交实力折算
  actions.js          动作注册表与内置动作
  projects.js         项目类型注册表、完成分发
  turn.js             回合流水线（可注册步骤）
  economy.js          财政、粮秣、技术红利
  missions.js         调查/出使结算
  diplomacy.js        出使、内附/议盟接受度
  war.js              战事、和谈、反侵略
  ai.js               九部（可扩展为更多）生长、互伐、合纵、来犯
  events.js           事件阶段
  politics? -> society 逻辑在 turn.js 的 society 步骤、social.js 派系工具
  ending.js           终局与失败
  selectors.js        条件清单、状态标签、凝聚力、终局条件等只读查询
  preview.js/specs.js 界面预演与统一立项参数
  discovery.js        已知流派、未闻流派、访求方向、节点/国体可见性（界面渐进披露的单一来源）
  save.js             存档、迁移、缺失内容补齐
  validate.js         内容契约校验
src/ui/               界面（由数据生成）
tests/                node:test 测试
dev.html              模块开发入口（引用 /src/main.js 与 /src/styles.css，由 server.js 提供）
index.html            构建产物：单文件成品，CSS 与全部 JS 内联，可 file:// 直接双击
tools/build.mjs       esbuild 打包并内联生成 index.html
```

## 2. 核心状态

`game` 是一个可 JSON 序列化的对象，主要字段：

- `turn / season / year / phase`：回合与阶段（`playing` / `ended`）。
- `polities`、`regions`、`relations`：邦国与地图。区域归属靠 `region.ownerId`，不另存一份会漂移的列表。
- `projects`：在办官署项目。每项有 `kind / org / progress / quality / deviation / qualityTarget / deviationTarget / costPerTurn / meta / forecast`。项目 `meta` 携带重算预演所需的一切（`type/baseCost/duration/difficulty/targetRegionId` 等）。
- `ideas`：所有方略与文教节点的状态（调查、施行中、在行/走样、暂撤、常设官署与落实分）。
- `techs`：每项科技的 `investigated / studied / conversion / diffusion`。
- `missions`：所遣查考/访求/出使任务（无人物字段；同目标或同类同时至多一项）。
- `wars`、`unlocks`、`flags`、`ending`、`chronicle`、`lastReport`、`stats`。
- `discoveries`：`{ policy: [...], culture: [...], tech: [...] }`，本局已知的流派 id；初始为方略 `governance`、文教 `c_writing`、科技 `farming`。旧档（v1）迁移时并入已有调查/在行记录所在流派，未涉足流派不会被一次性暴露。当前存档版本为 **3**；v2→v3 清理 `team`、任务与调查记录中的人物字段，旧档仍可读。
- `rngState`：种子随机数状态；核心结算（进度、质量、偏差、经济、战果）不含随机，随机只用于事件与 AI 判断，随存档保存即可复现。

**不变量**

1. 只有 `phase === 'playing'` 才能进行改变局势的动作（改名除外）。
2. 一次失败的动作不得改动状态；界面总是对副本执行，成功后才替换并写档。
3. 已落实收益只来自 `showcases`：在行/走样制度的 `effects × 落实系数`，以及已转化/已推广科技的 `effects × 等级`；“研习原理”不产生加成。
4. 治理容量由 `getCapacityUsed / getMaxCapacity` 统一计算：每个在办项目、每个在行/走样常设官署各占一格。
5. 关键数值必须有限；`serializeGame` 后的存档不能出现 NaN/Infinity（测试覆盖）。

## 3. 一次回合的顺序

`TURN_PIPELINE` 按 `order` 排序，内置步骤：

1. `missions` 10：所遣任务推进并在回朝当季结算（查考写入档案与学识；访求揭示下一未知流派；出使改邦交或和平并入）。
2. `economy` 20：按《当前状态》计算并落实岁入/岁出/粮秣/学识；在办项目本季费用在此一并扣除，所以项目步只推进进度，不重复扣费。
3. `projects` 30：推进所有非开放式项目（war 除外），完成时调用注册的完成处理器；完成后项目被移除，政策变为常设官署。
4. `wars` 40：逐场结算与玩家有关的战事；无征伐官署时只以守备应战；惨败会触发城下之盟。
5. `society` 50：派系、饥荒、秩序/归附/发展、人口、叛乱与崩溃计数。
6. `ai` 60：AI 成长、互伐、合纵、对玩家用兵。
7. `events` 70：按 `when/chance/apply` 触发事件。
8. `endingCheck` 80：失尽疆土或合法性+凝聚力连续两季崩溃则终局失败。**主动的“天下混一”不由系统自动触发**，eligible 时由玩家在自己选择的时机宣告。

界面收到的 `report` 来自同一次运行；`game.lastReport` 存档后保留 sections/lines，`line()` 方法无需恢复。
报告行可带可选 `important: true`（调查/访求回朝、官署告成或走样、改制、战争关键结果、灾害/民变、重大事件、解锁）；界面朝堂只把这些行放进“本季要略”，例行岁计不标。`game.chronicle` 中访求所得条目带 `discovered: true` 与 `discovery: { kind, branchId }`，供卷签“新到”和朝堂近闻识别。

## 4. 实现“好政策也可能执行坏”

- 每种项目先按 `PROJECT_TYPES[kind].weights` 与两轴 `attrs` 求画像。
- 进度/季、质量目标、偏差目标、季费都由同一函数 `evaluateOrg()` 得到，界面预演与引擎结算同源。
- 每季：进度加 `ratePerTurn`；质量与偏差各走目标差距的 25%。完成分 `S = 0.55×质量 + 0.45×(100−偏差)`。
- 制度：`S≥60` 在行，否则走样；收益按 `S/100` 缩水，走样时只剩极弱收益，仍付常设官署费，并按偏差产生走样维护费与额外派系代价；只有在行才提供治理容量并解锁选项。
- 科技：转化/推广的 grade = S/100；收益按 grade 缩放；未推广没有“技术红利”。
- 所有情境修正（部落强行套科层、包干办赈济、异文化地区、既有考课/书同文等）都有可读 `reasons`，在预演与反馈中列出，不做暗改。

## 5. 扩展点（一句话）

| 想加什么 | 做什么 | 是否改引擎 |
| --- | --- | --- |
| 新方略/文教/科技 | 新建 pack，登记到 `manifest.js` | 否 |
| 新内容解锁选项 | 在节点 `unlocks` 写，或在选项自身 `unlock` 写条件 | 否 |
| 新条件 | `registerCondition(key, handler)` | 只需加处理器 |
| 复用既有数值效果 | 在内容里使用已注册的 key | 否 |
| 新数值效果 | `registerNumericEffect(key)`，并在相应系统消费 `mods[key]` | 新 key 的消费逻辑 |
| 新项目类型 | 定义 `PROJECT_TYPES` 权重与 spec，`registerProjectKind(kind, {complete, ...})`，接界面入口 | 是，但不用改分发器/回合主流程 |
| 新回合阶段 | `registerTurnStep(name, order, run)` | 否（主流程自动按 order 调用） |
| 新玩家动作 | `registerAction(type, handler)` + 界面入口 | 否（主流程不用改） |
| 新事件 | 在 `EVENTS` 添加带 when/chance/apply 的定义 | 否 |
| 新存档字段/结构 | 提升 `SAVE_VERSION`，`registerSaveMigration(old, fn)`；新内容自动补齐 | 迁移函数 |
| 新区域/邦国 | 写在 `world.js`，旧存档自动补入 | 否 |
| 新国体 | 写在 `polities.js`，检查条件与效果 key | 否 |
| 新流派与内容 | 在 pack 里加 `policyBranches/cultureBranches/techBranches` 与节点；默认未发现，由访求或旧档进度进入已知集 | 否 |

具体做法与代码示例见 `docs/EXTENDING.md`；内容作者看 `docs/CONTENT_AUTHORING.md`。

## 6. 校验与回归

- `node tools/check-content.mjs`：校验节点字段、效果/条件注册、前置无环与引用、解锁目标、世界地图连通与对称、来源（默认严格）。
- `node --test --test-isolation=none`：引擎行为（组织好坏对比、政策/科技管线、容量、调查、存档、内附/议盟/征服/反侵略/拓殖/设治/改制、终局/失败、200 季稳定性、注册表扩展性）。
- 新增内容后，测试与校验是合并前的门槛；不要为了让测试变绿而删断言，先判断是内容错还是引擎错。
