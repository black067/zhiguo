# 《执国》v8.1 完整游戏（实现工程）

> **状态**：W0 开工中。这是按已冻结的 v8.1 设计实现的**完整游戏**代码，不是切片、不是“第一版可玩原型”。W0 只搭地基：canonical 号表/数据、schema/linter、六环内核骨架、中性界面壳、测试与构建；W1–W6 的内容与系统生产随后推进，直到完整游戏交付。旧 v5 在仓库根目录，保持可玩；本目录不修改旧的 `src/`、`index.html`、`tools/`。
>
> 设计依据：`../docs/DESIGN_V8_1.md`、`../../../../temp/zhiguo-v8-design/*-v81*.md`（`world-scope-v81.md` 为 canonical 唯一权威；`systems-design-v81.md` + 附录；`content-architecture-v81.md`；`experience-design-v81.md`；`director-review-v81.md`）。
>
> 用户已拍板：A 全景世界史（真实历史为主干＋明确标注“复合处境”）；多完整起始＋同一世界时间轴＋单席继任/换席；主盘约前10000–1900＋20 世纪 1914–2000 完整设计扩展包；真实条件＋反事实分叉（真实事件只作史例/条件性冲击，不强制剧本）。目标自主度 b；结局 d；思潮情境化（无固定家族/支持度/严格量化，反时代错置：石器时代没有自由主义）。

## 目录

- `src/core/`：内核。状态模型、确定性 RNG、时钟（年/期/代/世界拍）、tick 骨架、条件/谓词/钩子、存档/读档、选择器。
- `src/content/canonical/`：**唯一 canonical 号表与机器可读数据**（9 审核大区 / 13 操作区 / 54 次区域 / 6 年代档 / 10 入局年段 / 120 可玩席 / 14 网络 / 世界模式等）。以 `world-scope-v81.md` 终稿为准。
- `src/content/`：schema、校验、术语注册表、后续 W1+ 内容包（区域—年代包 / 跨区包 / dossier / seat / 共享库 / tradition/current/program / 政策/知识/事件等）。
- `src/ui/`：浏览器界面（原生 ESM + DOM，无框架；esbuild 打包）；局面 / 资料 / 回应；年代门→大区→处境卡→执政席；六环、盟约/议程、安排单、世界志/史评。
- `tools/`：`build.mjs`（esbuild 打包）、`lint-content.mjs`（内容/时代错置/量化禁词 lint）、`coverage.mjs`（120 席覆盖与配额统计）、后续 harness。
- `tests/`：Node 测试（`node --test --test-isolation=none v8/tests`），后续浏览器测试。
- `docs/`：W0 说明与工程决策记录。

## 命令（从项目根 `projects/games/zhiguo` 运行）

- `npm run v8:test` — `node --test --test-isolation=none v8/tests`
- `npm run v8:lint` — `node v8/tools/lint-content.mjs`
- `npm run v8:coverage` — `node v8/tools/coverage.mjs`
- `npm run v8:build` — `node v8/tools/build.mjs`，产物在 `v8/dist/`（W0 为可离线打开的界面壳）。

## W0 边界

W0 **不是**产品交付/可玩原型：它只把完整游戏的地基立起来——号表与机器数据、schema 与反例、内核骨架、界面入口/六环壳、构建与测试。W1–W6 才会填入 150–190 万字内容、完整六环规则与 AI 世界；不得把 W0 界面或任意工程夹具叫作“第一版/切片/发布”。任何未运行的验证不得宣称已通过。
