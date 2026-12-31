/**
 * W1 规则层入口（最低可运行规则骨架；经 v8/src/core/index.js 统一导出）。
 * 模块：
 *  - config.js      规则配置/state.rules/计数器/一次性说明/通用取执行块
 *  - conditions.js  条件解析（条件表/事实/标志/谓词）
 *  - execution.js   年度执行阶段（政策条款/义务：执行者/条件/时滞/到期/流量/走样/H 后果）
 *  - settlement.js  每期关系份额/领域量结算（激励—强制—提取率的通用占位系数；非制度 buff）
 *  - currents.js    思潮生成闸/激活、program→goal、interpret/deviate goal
 *  - content.js     内容初始化 initializeFromContent / setContentLoader
 *  - engine.js      enableRules/disableRules
 * 未做（W2+）：完整六环（F 生产函数、I 完整生成语法/分裂融合、G 每拍检验与改派代价、P 四型/走样全规则）、
 *   事件/前摇/节点、AI、LOD 同规则运行、时代切换、人口迁移、网络传播。当前规则是“骨架/占位系数”，不是平衡或史实规律。
 */

export * from './config.js';
export * from './conditions.js';
export * from './execution.js';
export * from './settlement.js';
export * from './currents.js';
export * from './content.js';
export * from './engine.js';
// W2 规则 v2
export * from './flow.js';
export * from './phi.js';
export * from './goals.js';
export * from './policy.js';
// W3 规则 v3：政策决策列表/一键采纳、目标动作、结局/史评、继任/换席
export * from './decisions.js';
export * from './goal-actions.js';
export * from './history.js';
export * from './succession.js';
// W4 AI 世界 v1（同规则 AI 政体 + 世界存档/快照；不 import data 层）
export * from './world.js';
// W5 事件 / 年步短事件窗 / 重要节点 v1（内容驱动；无 defs → no-op）
export * from './events.js';
// W6 结构阈值触发（events.js 内）+ 自动失败/崩解判定 v1（内容驱动；无定义 → no-op；年步 ending 阶段）
export * from './failure.js';
