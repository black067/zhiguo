# W9 QA 性能/存档压力实测（v8-engine-dev）

> 数据全部为**本机实测**（2026-12-31，Asia/Shanghai 约 14:47；不美化）。复现：`node --test --test-isolation=none v8/tests/w9-perf.test.mjs`（数字用 `t.diagnostic` 打印，断言一律宽松避免抖动）；长跑明细：`node --test --test-isolation=none v8/tests/w9-fullrun.test.mjs`。
> 测量时数据：canonical 120/120、20c 20/20、真实 failureConditions 8 席、真实 thresholds 15 条/13 席、20c 继任边 5 条。测量过程中 writers 正在并发压缩 20c 旧 6 席/部分 canonical 大席；本机在数据有效窗口完成测量（若压缩中个别包瞬时 invalid，perf 用例的 20c 长跑会自动选当前有效席或如实跳过；最终数据稳定后复跑数字可能略有差异）。

## 1. 机器 / 运行时
| 项 | 值 |
|---|---|
| 机器 | 11th Gen Intel(R) Core(TM) i7-11700K @ 3.60GHz ×16 逻辑核 |
| 内存 | total 32605.31 MB（32GB） |
| OS / 架构 | win32 / x64 |
| Node | v24.14.0 |
| 测试进程 | `node --test --test-isolation=none`（本机同一 JS 进程内跑；非容器、非 CI；无 CPU 绑核/温控控制） |

## 2. 单席长跑耗时（真实内容 + 同规则玩家动作；w9-perf 第 1 项）
驱动：`advancePeriod` 逐拍（主盘，内部逐年 tick）/`advanceYear` 逐年（20c）；周期采纳可用政策、处置事件窗口与节点步。计时含 `createGameAsync` 后的整段长跑到终年。

| 代表 | 席 | 入局年 | 终年 | 拍/年数 | 创建 | 长跑 | 终态 JSON | tickLog | log |
|---|---|---|---|---|---|---|---|---|---|
| E0 | seat.australia-melanesia.aboriginal-australia | -10000 | 1900 | 248 拍（11900 年） | 23.80ms | **104.22ms** | 2.30MB | 12796 | 5 |
| E3 | seat.east-asia-core.qin-han | -221 | 1900 | 137 拍（2121 年） | 15.13ms | 39.90ms | 1.18MB | 5069 | 13 |
| E7 | seat.northeast-asia.tokugawa | 1603 | 1900 | 45 拍（297 年） | 13.62ms | 14.93ms | 0.56MB | 1168 | 31 |
| 20c | seat.20c.andes-south-america.brazil-1964 | 1964 | 2000 | 36 年（EXT20 5 年拍） | 5.69ms | 8.98ms | 0.10MB | 75 | 12 |

- 10 席 canonical（E0–E9 各 1 席，w9-fullrun 代表名单：E0 aboriginal、E1 minoan-mycenaean、E2 carthage、E3 qin-han、E4 angkor、E5 postclassic-maya、E6 yuan、E7 tokugawa、E8 british-canada、E9 tecumseh-confederacy）**总耗时 521.32ms（10/10 到 1900 terminal）**；分席：aboriginal-australia 119ms、minoan-mycenaean 57ms、carthage 47ms、qin-han 33ms、angkor 26ms、postclassic-maya 169ms、yuan 29ms、tokugawa 19ms、british-canada 12ms、tecumseh-confederacy 10ms（含创建+动作；postclassic-maya 最重：435 次事件/节点到期演化 + 58 次节点步）。
- 结论：即使 11900 年的 E0 也在 ~0.1s 量级；瓶颈在内容对象规模/动作次数，不在时钟循环（年度阶段在无内容时基本 no-op）。

## 3. tick 耗时分位（fresh state，仅 tick，不做玩家动作）
| 调用 | 样本 | p50 | p95 | max | total |
|---|---|---|---|---|---|
| `advancePeriod(state,{periods:1})`（qin-han，-221→1900） | 137 | **164.2µs** | **524.3µs** | 2.42ms | 31.47ms |
| `advanceYear(state)`（late-qing，1861→1900） | 39 | **31.8µs** | **183.9µs** | 187.5µs | 1.79ms |

（分位定义：升序第 `ceil(p/100*n)-1` 个；样本量小、单机测量，仅作数量级参考。宽松断言：`advancePeriod` p95 < 200ms、p50 < 50ms；`advanceYear` p95 < 100ms、p50 < 20ms——实测远低于阈值。）

## 4. 存档压力（长跑终态；w9-perf 第 2 项）
| 状态 | JSON 大小 | `serializeGame` 中位（5 次） | `loadGame` 中位（5 次） | 往返逐字节一致 | tickLog | log |
|---|---|---|---|---|---|---|
| E0 aboriginal-australia@1900 terminal | **2,412,240 bytes（2.30MB）** | **17.90ms** | 16.85ms | ✅ | 12796 | 5 |
| E3 qin-han@1900 terminal | 1,239,483 bytes（1.18MB） | 9.77ms | 8.65ms | ✅ | 5069 | 13 |
| 20c brazil-1964@2000 terminal | 110,070 bytes（0.10MB） | 686.3µs | 618.6µs | ✅ | 75 | 12 |

- **内存**（`process.memoryUsage()`，存档压力循环前后；未强制 GC）：前后 rss=189.86MB / heapUsed=97.20MB / heapTotal=205.69MB / external=2.35MB；**增量 rss +20,426,752 bytes（+19.5MB）**、heapUsed +37,496,424 bytes（+35.8MB，含多轮 5× serialize + 5× load 的临时对象/字符串）。无内存泄漏迹象（循环固定 5 次；未做长时间泄漏测试）。
- **world 存读档**（玩家 qin-han@1900 terminal + 1 个 AI 席 tokugawa）：`serializeWorld` JSON **1.28MB**，serialize **9.24ms**、load **12.78ms**、往返逐字节一致；`runAiWorldStep {years:1}` **2.52ms**（processed=1）。
- 宽松断言：终态 JSON < 20MB；serialize/load < 3s；堆 < 1.5GB；AI 单步 < 3s——实测均远低于阈值。

## 5. tickLog / log 增长观察与截断评估
fresh qin-han 逐拍空跑（不采纳政策/不处置事件）从 -221 到 1900：
```
y400:  tick=1795, log=3, json=584KB
y920:  tick=2903, log=3, json=786KB
y1420: tick=3969, log=3, json=982KB
y1680: tick=4548, log=3, json=1093KB
y1840: tick=4923, log=3, json=1168KB
y1900: tick=5069, log=4, json=1198KB
```
- tickLog 年增长 ≈ 100–130 条 / 100 年（每年 1 条 `year` + 每跨代 ~1 条 `generation_check` + 每拍 1 条 `period_settlement`；带动作时再加 `events`/`execution`/`policy_*` 等）；log 只在有事件时增长（qin-han 空跑 3→4）。
- 最坏 E0（11900 年）终态 tickLog 12796、log 5、JSON 2.30MB；带大量动作的 E5 postclassic-maya（900 年）log 1013、JSON 2.07MB（长跑全流程诊断）。**规模可控**（< 3MB/席，终态存档 < 5ms–20ms 序列化）。
- **截断策略评估（W9 不实施）**：tickLog 是审计/确定性回放/测试（W0–W8 的 tick 结构/year.stages/periodSettlement/generationCheck 断言）与 W5/W6 事件/阈值记录的载体；截断会破坏“确定性逐字节一致”与既有测试对完整 tick 序列的依赖。当前规模不需要截断；若未来 120 席全 AI 或多年回放导致单档 > 20MB，建议（W10+）**仅追加式归档/分卷导出**（如保存时把旧年份 tickLog 落到独立归档段，state 内保留最近 N 年 + 摘要计数），而不是就地丢弃；需同步调整测试与回放语义。W9 保持**不截断**，状态完整保留。

## 6. 复现方式
```powershell
cd <repo>/v8/..
node --test --test-isolation=none v8/tests/w9-perf.test.mjs       # 打印 machine/longrun/advance/save/memory/world/growth 诊断
node --test --test-isolation=none v8/tests/w9-fullrun.test.mjs    # 19 项长跑/终年/继任
```
> 数字为单机单次测量（tick 分位为单次遍历样本）；不同硬件/负载会有差异，断言已宽松。
