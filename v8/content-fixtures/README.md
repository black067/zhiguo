# v8/content-fixtures（W0 工程夹具，不是内容正文）

> 这里全部是 W0 的**工程夹具**：用于证明 schema / lint / 反时代错置 / coverage 可运行。所有 id 以 `.w0` / `fixture` 标记，**不是可发布内容、不是终稿名单、不是史料结论**。W1+ 以正式内容包与史料审校替换，且不得把这些夹具当内容正文引用。

- `positive/objects.js`：18 个正例对象（tradition×2、current_idea×3〔早期祖先秩序、晚清自由主义、1890s 社会主义〕、program、goal_cluster、policy、relation_instance、actor、institution、era_context、dossier、seat、event、outcome、formation_schema×2），互相引用闭合。`positive/manifest.js` 导出 `POSITIVE_FIXTURES`。`single-current-minquan-1895.mjs` 是单文件正例（`node v8/tools/lint-content.mjs <file>` → exit 0）。
- `negative/objects.js`：60 个反例（时代错置 8、预告 2、改名绕过 1、借用/条件/载体/概念 4、量化/ordinal/stage 11、配额 5、program 3、evidence/silence 8、钩子 3、玩家文本 2、schema/formation 等 13）。每个带 `expect_rules`；`negative/manifest.js` 导出 `NEGATIVE_FIXTURES`。`single-anachron-b0-liberalism.mjs` 是单文件反例（→ exit 1，报 `E-ANACHRON-001`）。
- `canonical-test/index.js`：canonical 测试夹具（9 审核大区/13 操作区/54 次区域/6 档/10 入局年段/120 席=64 主+56 同批/14 网络 6 族/78 格 60●18○/欧洲 15）。**硬结构数值**正确、名称/年份/席位均为占位；真实 canonical 在 `v8/src/content/canonical/index.js`（world-architect 维护），本夹具不被它引用，仅在真实 canonical 未落盘或测试隔离时使用。

命令：`npm run v8:lint`、`npm run v8:coverage`（详见 `v8/docs/W0-data.md`）。
