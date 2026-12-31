// W8 席位包（v8-writer-west-south）：seat.australia-melanesia.australia-colony（entry 1788；W8 精简写作，不截断字段）
// 契约：W6/W7 席位包契约（objects/refs/execution/flows/events/nodes/failureConditions）；数值为估算/模拟（W9 校准口径）。
const SEAT_PACK = {
  "seat": {
    "id": "seat.australia-melanesia.australia-colony",
    "dossier_ref": "dossier.australia-melanesia.australia-colony",
    "area_era_ref": "OZ-12-B5",
    "start_year": 1788,
    "entry_year": 1788,
    "entry_period": "E8",
    "arena": {
      "forums": [
        "英 国 王 室/总 督/军 官/官 吏—流 犯 管 理/法 庭/土 地 宣 告/仓 储/拨 款",
        "流 犯/释 奴/劳 工/妇 女—强 制 劳 役/刑 期/请 愿/逃 跑/家 庭",
        "Eora/Dharug 等 原 住 民 部 族—长 老/妇 女/战 士/土 地 法 律/主 权/抵 抗/外 交/适 应",
        "后 起 定 居 者/牧 羊 场 主/羊 毛 商—土 地 占 领/流 犯 劳 役/边 疆 暴 力"
      ],
      "vetoes": [
        "英 国 王 室/总 督/军 官/官 吏（受 王 室/军 官/流 犯/原 住 民 抵 抗/经 济 困 难 约 束，非 绝对 独 断）",
        "原 住 民 部 族（拒 绝/抵 抗/袭 击/外 交/守 土；主 权 从 未 让 渡）",
        "流 犯/释 奴/劳工/妇 女（逃 跑/怠 工/请 愿/起 义）",
        "后 起 定 居 者/牧 羊 场 主（争 土 地/劳 力/市 场/自 治；与 王 室 张 力）"
      ]
    },
    "ruling_coalition": [
      "英 国 王 室/第 一 舰 队 总 督 菲 利 普—军 官/官 吏（1788 杰 克 逊 港）",
      "流 犯/释 奴/劳工/妇女—强 制 劳 役/家 庭/后 起 小 农/商 人",
      "后 起 定 居 者/牧 羊 场 主/羊 毛 商—土 地/羊 毛/边 疆",
      "Eora/Dharug 等 原 住 民 部 族—独 立 秩 序/土 地 法 律（被 掠 夺/抵 抗/主 权 未 让 渡）"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.australia.australia_order"
    ],
    "initial_current_refs": [
      "current.australia.british_possession_order",
      "current.australia.eora_country_resistance"
    ],
    "in_force_policies": [
      "clause.australia.convict_assignment"
    ],
    "actor_refs": [
      "actor.australia.british_crown_governor",
      "actor.australia.eora_aboriginal_nations",
      "actor.australia.convicts_emancipists"
    ],
    "entry_card": {
      "who_rules": "1788 英 国 王 室/第 一 舰 队 总 督 菲 利 普；流 犯 移 送/管理；原 住 民 土 地 被 宣 告 王室 所有",
      "promise": "英 国 王 室 以 法 律/秩 序/给 养/释 奴 机 会 换 流 犯 顺 从/劳 役；以 福 音/文 明 话 语 掩 盖 对 原 住 民 土 地 的 抢 占",
      "who_waits_for_failure": "流 犯/释 奴/劳工/妇 女；埃 奥 拉/达 拉 格 等 原 住 民；后 起 定 居 者/牧 羊 场 主 与 工人",
      "debts": [
        "英 国 王 室 对 总 督/军 官/官 吏/后 起 定 居 者/牧 羊 场 主 的 土 地 授 予/流 犯 劳 力/拨 款 承诺；原 住 民 从 未 同 意"
      ],
      "bottlenecks": [
        "殖 民 据 点 食物/给 养/物资 不 足；土 地 开 垦/建 设 依 赖 流 犯 劳 役",
        "殖 民 秩 序 依赖 王 室 拨 款/军 队/流 犯 劳 役；原 住 民 抵 抗/逃 跑/边 疆 暴 力 持 续"
      ],
      "undercurrents": [
        "1788 第 一 舰 队/杰 克 逊 港 建 殖 民 地：殖 民 与 原 住 民 视 角 并 存"
      ],
      "paths": [
        "英 国 王 室—总 督/军 官—流 犯/释 奴—定 居 者/牧 羊 场 主：以 流 犯 劳 役/土 地 掠 夺/羊 毛 互 赖；原 住 民 土 地 法 律/抵 抗 并 行"
      ],
      "regions": [
        "OZ-12（OZ-12-B5；杰 克 逊 港（Sydney Cove）/新 南 威 尔 士（New South Wales）—埃 奥 拉（Eora）/达 拉 格（Dharug）等 原 住 民 土 地）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1788—约 1830（流 犯 殖 民 地 初 建；后起 牧业/羊毛/金矿/边疆 战争/1850s 自治/1901 联邦/白澳 政策）",
    "visibility": "public",
    "composite_note": "1788 第 一 舰 队/杰 克 逊 港 殖 民 初 建 主 线 有 档 案/研 究 据；具体 人 口/产 出/账 目 与 原 住 民 视 角 为 复合。",
    "evidence": [
      {
        "id": "ev.australia.seat.1788",
        "statement": "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
        "evidence_status": "debated",
        "source_refs": [
          "Hughes 1987",
          "Karskens 2009"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.australia.1788",
        "note": "第一 舰 队/杰 克 逊 港 建 点 年代/原 住 民 人 口 与 影 响/殖 民 初 期 饥饿/边 疆 冲 突 程 度 有 争 议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1788 第 一 舰 队/杰 克 逊 港 建 殖 民 地 主线 有 档案/研 究 据；细 节 为 复合",
      "attested_part": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W8 同批席位。1788 第一舰队/杰克逊港 流犯 殖民地；不写 1901 联邦 已 到；原住民 视角 必写；避免 空白 大陆/发现/殖民 进步。"
  },
  "dossier": {
    "id": "dossier.australia-melanesia.australia-colony",
    "names": {
      "endonym": "New South Wales / 英 国 澳 大 利 亚 殖 民 地（1788 杰 克 逊 港）",
      "exonyms": [
        "澳 大 利 亚 殖 民 地"
      ],
      "period": "1788—约 1830（本席 当前；第 一 舰 队/杰 克 逊 港）；后起 1830s 牧业 扩 张/1851 金 矿/1901 联 邦"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1788 第 一 舰 队/杰 克 逊 港 建 殖 民 地 主线 有 档案/研 究 据；细 节 为 复合",
      "attested_part": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-12"
    ],
    "production_facts": [
      "fact.australia.australia_1788",
      "fact.australia.australia_convict_labor",
      "fact.australia.eora_country_law"
    ],
    "relation_instances": [
      "relation.australia.dispossession_frontier",
      "relation.australia.convict_labor_wool"
    ],
    "tradition_refs": [
      "tradition.australia.aboriginal_country_law",
      "tradition.australia.british_penal_wool_custom"
    ],
    "actor_refs": [
      "actor.australia.british_crown_governor",
      "actor.australia.eora_aboriginal_nations",
      "actor.australia.convicts_emancipists"
    ],
    "institution_refs": [
      "institution.australia.jackson_port_penal_colony"
    ],
    "internal_differences": [
      "英 国 王 室/总 督/军 官/定 居 者/牧 羊 场 主 与 流 犯/释 奴/劳 工/妇 女/原 住 民 权 力/负 担 不 同",
      "地区/族群/阶层 差异：杰 克 逊 港 殖 民 社 会 内 军 官/流 犯/释 奴/后 起 定 居 者 分 化；Eora/Dharug 等 原 住 民 不 同 部 族/语言/领 土；原 住 民 承 担 最 重 暴 力"
    ],
    "conflicts": [
      "英 国 王 室/殖 民 政府/定 居 者 vs Eora/Dharug 等 原 住 民（土 地/主 权/边 疆 暴 力）；总 督/军 官 vs 流 犯（强 制 劳 役/刑 罚/逃 跑）；后 起 牧 业 vs 原 住 民/小 农"
    ],
    "external_links": [
      "Eora/Dharug 等 原 住 民 部 族/英 国 王 室 与 议 会/后 起 定 居 者/牧 业 资本/后 起 各 过 渡 殖 民 地/美 国（后 起 羊 毛 市 场）"
    ],
    "succession_graph": [
      {
        "from": "原 住 民 土 地 法 律/库 克 1770 抵 达/英 国 流 放 制",
        "to": "seat.australia-melanesia.australia-colony",
        "type": "英 国 第 一 舰 队 在 杰 克 逊 港 建 流 犯 殖 民 地",
        "year": 1788,
        "note": "1788 第 一 舰 队/杰 克 逊 港 初 建；后 起 牧 业/羊 毛/1851 金 矿/1850s 自治/1901 联邦/白澳 政策"
      }
    ],
    "seat_refs": [
      "seat.australia-melanesia.australia-colony"
    ],
    "currents_by_era": [
      {
        "era": "B5",
        "year_start": 1788,
        "year_end": 1830,
        "current_ref": "current.australia.british_possession_order",
        "note": "第一 舰队/杰克逊港 流犯 殖民地 初建；入口 active"
      }
    ],
    "sources": [
      {
        "label": "Robert Hughes, The Fatal Shore: A History of the Transportation of Convicts to Australia, 1787–1868 (Collins Harvill, 1987)",
        "note": "英国 流放制/流犯/殖民地 初期/刑罚"
      },
      {
        "label": "Grace Karskens, The Colony: A History of Early Sydney (Allen & Unwin, 2009)",
        "note": "早期 悉尼/殖民 社会/流犯/释奴/原住民"
      },
      {
        "label": "Henry Reynolds, The Other Side of the Frontier: Aboriginal Resistance to the European Invasion of Australia (UNSW Press, 1981)",
        "note": "原住民 视角/边疆 暴力/抵抗/土地 掠夺"
      },
      {
        "label": "Inga Clendinnen, Dancing with Strangers: The True History of the Meeting of the British First Fleet and the Aboriginal Australians, 1788 (Text Publishing, 2003)",
        "note": "第一舰队/原住民 相遇/早期 边疆 关系"
      },
      {
        "label": "James Boyce, Van Diemen's Land (Black Inc., 2008)",
        "note": "殖民 初期/边疆/牧业/原住民/环境史"
      }
    ],
    "evidence": [
      {
        "id": "ev.australia.dossier.1788",
        "statement": "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
        "evidence_status": "debated",
        "source_refs": [
          "Hughes 1987",
          "Karskens 2009",
          "Reynolds 1981"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.australia.1788",
        "note": "第一 舰 队/杰 克 逊 港 建 点 年代/原 住 民 人 口 与 影 响/殖 民 初 期 饥饿/边 疆 冲 突 程 度 有 争 议"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "英 国 王 室/殖 民 官 吏/军 官/后 起 澳 大 利 亚/英 国 史 学/原 住 民 口 述 与 学 者",
        "perspective": "英 国 殖 民 视 角/流 犯 与 牧 业 叙 事/后 起 原 住 民 主 权 叙 事",
        "note": "殖民 档案/文书 多 由 殖民者 书写；需 与 原住民 口传/考古/研究 对读。"
      }
    ],
    "silences": [
      {
        "who": "Eora/Dharug 等 原 住 民；流 犯/释 奴/妇 女/儿 童；后 起 牧 业 下 层 劳 工",
        "what": "其 土 地 法 律/主 权/生 命/家 庭/劳 役/刑 罚/抵 抗/适 应",
        "why": "英国 档案/殖民 文书 多 由 殖民者 书写；原住民 被 记为“消失 的 种族”，流犯/妇女 少 记录",
        "evidence_status": "inferred",
        "recorded_by": [
          "原 住 民 口 传/考 古/岩 画",
          "英 国 档 案/殖 民 文 书",
          "后 起 社 会 史/原 住 民 研 究"
        ],
        "perspective": "不 能 把 原住民/流犯/释奴/妇女 当 同 质/被 动/消 失/野 蛮。"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包以原住民 口传/考古/殖民 档案/研究 间接 勾勒，不 假造 其 声音，并 明确 原住民 视角。",
    "counterfactual_marks": [
      "若 1788 英国 未 在 杰克逊港 建 殖民地/未 宣告 王室 土地 主权，澳大利亚 殖民/原住民 历史 可能 不同"
    ],
    "must_not_collapse": [
      "不 写 1901 联邦 已 到/金矿 已 到；不 写 空白 大陆/发现/殖民 进步 单 一/原住民=被动/野蛮/消失/绝 对 独 断。"
    ],
    "key_debates": [
      "第一舰队/杰克逊港 建点（1788）/原住民 人口/死亡/影响/早期 殖民 饥饿/边疆 暴力 程度/流犯制 性质 有 争议"
    ],
    "sensitivity_notes": [
      [
        "原住民 视角 必写：土地/主权 从未 让渡；不 写 空白 大陆/发现/原住民=被动/野蛮/消失；写 掠夺/暴力/抵抗/外交/能动",
        "流犯/释奴/劳工/妇女：不 美化 流犯/不 写 殖民=进步；写 强制 劳役/刑罚/逃跑/能动/差异；不 写 牧羊场主=英雄"
      ]
    ],
    "avoid_list": [
      "1901 联邦/1851 金矿/1850s 自治/白澳 政策 已 发生；空白 大陆/发现/殖民 进步 单 一/原住民=被动/野蛮/消失/绝 对 独 断/封 建 停 滞"
    ],
    "notes": "只 覆盖 1788 入口；后 起 1830s 牧业/羊毛/1851 金矿/1850s 自治/1901 联邦/白澳 政策 全 latent/candidate/avoid；原住民 视角 必写。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.australia.british_crown_governor",
        "name": "英 国 王 室/第 一 舰 队 总 督（阿 瑟·菲 利 普 Arthur Phillip）/军 官/官 吏（1788 杰 克 逊 港）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-12",
          "relation_instance_refs": [
            "relation.australia.dispossession_frontier",
            "relation.australia.convict_labor_wool"
          ],
          "identity": "英 国 王 室/总 督 菲 利 普/军 官/官 吏；1788 率 第 一 舰 队 建 殖 民 据 点",
          "org": "英 国 王 室/殖 民 政 府/军 队/官 吏/法 律"
        },
        "resources": [
          "王 室 权 威/军 队/舰 队/法 律/公 共 仓 储/土 地 宣 告/流 犯 劳 力"
        ],
        "organization": {
          "type": "英 国 王 室/殖 民 政 府/军 队/官 吏/法 律",
          "reach": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "note": "非 现代 国家 机器；总 督 依 赖 军 官/流 犯 劳 役/英 国 拨 款/法 律 强 制"
        },
        "channels": [
          "王 室 令/总 督 令/军 事/法 庭/土 地 授 予/流 犯 分 配/拨 款"
        ],
        "exit_options": [
          "被 王 室 撤 换/失 势/殖民地 丧 失（后起）"
        ],
        "venues": [
          "venue.australia.jackson_port_settlement"
        ],
        "demands": [
          "英 国 王 室 的 任 命/拨 款；军 队/官 吏 忠 诚；流 犯 劳 役；后 起 定 居 者/牧 业 势 力 支 持"
        ],
        "red_lines": [
          "军 队 哗 变/流 犯 大 规 模 逃 跑/起 义/原 住 民 强 烈 抵 抗/王 室 撤 换"
        ],
        "posture": "以 王室/军队/法律/流犯 劳役/王室 土地 宣告 建 殖民 秩序；受 王室/军官/流犯/原住民 抵抗 约束",
        "alliances": [
          "军 官/流 犯 管 理/后 起 牧 羊 场 主",
          "定 居 者/资 本"
        ],
        "rivals": [
          "原 住 民 部 族/流 犯 逃 跑 者/释 奴 激 进 者/英 国 王 室 改 革 者"
        ],
        "evidence": [
          {
            "id": "ev.actor.australia.1",
            "statement": "英 国 王 室/总 督 菲 利 普/军 官/官 吏；1788 率 第 一 舰 队 建 殖 民 据 点",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "notes": "不 写 空 白 大 陆/发 现/殖 民 进 步 单 一；见 内容 与 注。"
      },
      {
        "id": "actor.australia.eora_aboriginal_nations",
        "name": "埃 奥 拉（Eora）/达 拉 格（Dharug）等 原 住 民 部 族—长 老/妇 女/儿 童/战 士/学 者—土 地/水/食 物/法 律/抵 抗",
        "archetype": "subordinated_excluded",
        "position": {
          "region": "OZ-12",
          "relation_instance_refs": [
            "relation.australia.dispossession_frontier",
            "relation.australia.convict_labor_wool"
          ],
          "identity": "Eora/Dharug 等 原 住 民 部 族；6 万 年 以上 土 地 法 律/祖 灵/亲 属/渔 猎/采 集/火 耕",
          "org": "部 族/家 族/长 老 议 事/亲 属 网 络/土 地 法 律 赤 道"
        },
        "resources": [
          "土 地/水 域/渔 猎/采 集/火 耕/地 方 知 识/语 言/口 传/法 律/亲 属"
        ],
        "organization": {
          "type": "部 族/家 族/长 老 议 事/亲 属 网 络/土 地 法 律 赤 道",
          "reach": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "note": "非 现代 国家 机器；总 督 依 赖 军 官/流 犯 劳 役/英 国 拨 款/法 律 强 制"
        },
        "channels": [
          "长 老 议 事/外 交/抵 抗/迁 徙/适 应/与 定 居 者 交往"
        ],
        "exit_options": [
          "被 驱 逐/被 杀 戮/疾 病 死 亡/被 迫 迁 徙/被 剥 夺 土 地；部 族 仍 延 续"
        ],
        "venues": [
          "venue.australia.jackson_port_settlement"
        ],
        "demands": [
          "土 地/水 域/食 物/安 全/法 律 被 尊 重；与 英 国 王 室 缔 约（未 被 承 认）"
        ],
        "red_lines": [
          "土 地 被 夺/水 域 被 断/族 人 被 杀/儿 童 被 带 走/法 律 被 无 视"
        ],
        "posture": "以 土地 法律/亲属/口传/长老 议事 守土/生存；对 殖民者 既 抵抗/外交 也 适应",
        "alliances": [
          "部 族 间 联 盟/家 族"
        ],
        "rivals": [
          "英 国 殖 民 政 府/军 官/定 居 者/牧 羊 场 主"
        ],
        "evidence": [
          {
            "id": "ev.actor.australia.2",
            "statement": "Eora/Dharug 等 原 住 民 部 族；6 万 年 以上 土 地 法 律/祖 灵/亲 属/渔 猎/采 集/火 耕",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "notes": "不 写 空 白 大 陆/发 现/殖 民 进 步 单 一；见 内容 与 注。"
      },
      {
        "id": "actor.australia.convicts_emancipists",
        "name": "流 犯（convicts）/释 奴（emancipists）/劳 工/妇 女—流 放/劳 役/家 庭/请 愿",
        "archetype": "producer",
        "position": {
          "region": "OZ-12",
          "relation_instance_refs": [
            "relation.australia.dispossession_frontier",
            "relation.australia.convict_labor_wool"
          ],
          "identity": "流 犯/释 奴/劳工/妇女；被 流 放 12—14 年/永 远/强 制 劳 役/分 配 给 军 官/定 居 者",
          "org": "流 犯 群 体/劳 役 队/家 庭/后 起 释 奴 社 区"
        },
        "resources": [
          "劳 力/手 艺/家 庭 网 络/顺 从 策 略/逃 跑 知 识/请 愿/后 起 土 地/资 本"
        ],
        "organization": {
          "type": "流 犯 群 体/劳 役 队/家 庭/后 起 释 奴 社 区",
          "reach": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "note": "非 现代 国家 机器；总 督 依 赖 军 官/流 犯 劳 役/英 国 拨 款/法 律 强 制"
        },
        "channels": [
          "服 劳 役/请 愿/逃 跑/怠 工/书 信/诉 苦/后 起 报 纸/请 愿 书"
        ],
        "exit_options": [
          "刑 满 释 放/获 得 土 地/逃 跑/被 再 流 放/死 亡"
        ],
        "venues": [
          "venue.australia.jackson_port_settlement"
        ],
        "demands": [
          "减 刑/食物/衣服/居 住/家 庭 团 聚/释 奴 后 土 地/资 本/法 律 权 利"
        ],
        "red_lines": [
          "过 重 劳 役/饥 饿/体 罚/虐 待/家 庭 被 拆 散"
        ],
        "posture": "以 劳力/手艺/顺从/逃跑/请愿 求 生存/改善；与 总督/军官 合作/冲突",
        "alliances": [
          "其 他 流 犯/释 奴/下 层 定 居 者"
        ],
        "rivals": [
          "总 督/军 官/定 居 者 上 层/后 起 牧 羊 场 主"
        ],
        "evidence": [
          {
            "id": "ev.actor.australia.3",
            "statement": "流 犯/释 奴/劳工/妇女；被 流 放 12—14 年/永 远/强 制 劳 役/分 配 给 军 官/定 居 者",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "notes": "不 写 空 白 大 陆/发 现/殖 民 进 步 单 一；见 内容 与 注。"
      }
    ],
    "relations": [
      {
        "id": "relation.australia.dispossession_frontier",
        "region_id": "OZ-12",
        "sector": "英 国 王 室/殖 民 政 府/定 居 者—原 住 民 部 族—土 地/主 权/边 疆 暴 力（1788）",
        "type": "英 国 殖 民—原 住 民—土 地 夺 占/边 疆 暴 力",
        "fields": {
          "possession_control": "原住民 土地 被 宣告 王室 所有；定居者/牧羊场主 占地；原住民 被 驱逐",
          "labor_coercion_consent": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "surplus_extraction": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "英国 王室 以 宣告 主权/法律/文明 使命 正当化 殖民；原住民 不 承认；原 住 民 抵 抗/袭 击/外 交/拒 绝/迁 徙；流 犯 逃 跑/怠 工/抗 命；释 奴 请 愿"
        },
        "terms": [
          "英 国 王 室：土 地 宣 告/法 律/保 护 定 居 者；原 住 民：土 地/法 律 从 未 让 渡/抵 抗/生 存"
        ],
        "predominance": {
          "status": "英 国 王 室/总 督/军 官—流 犯/释 奴—定 居 者/牧 业 势 力；原 住 民 部 族 另 有 独 立 秩 序",
          "basis": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "settlement": {
          "region": "OZ-12",
          "register": "public_stores_pounds",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.australia.australia_1788"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "原 住 民 抵 抗/袭 击/外 交/拒 绝/迁 徙；流 犯 逃 跑/怠 工/抗 命；释 奴 请 愿"
        ],
        "recent_changes": [
          "1788 入口 变化"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "notes": "不写 空 白 大 陆/发 现/殖 民 进 步；原 住 民 土 地 从 未 让 渡；写 暴 力/抵 抗/能 动"
      },
      {
        "id": "relation.australia.convict_labor_wool",
        "region_id": "OZ-12",
        "sector": "英 国 王 室/总 督/军 官/定 居 者—流 犯/释 奴—流 放/强 制 劳 役/羊 毛（1788）",
        "type": "英 国 殖 民 政 府—流 犯—劳 役/刑 罚/后 起 羊 毛",
        "fields": {
          "possession_control": "原住民 土地 被 宣告 王室 所有；定居者/牧羊场主 占地；原住民 被 驱逐",
          "labor_coercion_consent": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "surplus_extraction": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "英国 王室 以 宣告 主权/法律/文明 使命 正当化 殖民；原住民 不 承认；原 住 民 抵 抗/袭 击/外 交/拒 绝/迁 徙；流 犯 逃 跑/怠 工/抗 命；释 奴 请 愿"
        },
        "terms": [
          "流 犯/释 奴：劳 力/手 艺/顺 从/逃 跑/请 愿；王室/政府：给 养/刑 期/减 刑/释 奴 机 会（有 限）/后 起 羊 毛 利 润"
        ],
        "predominance": {
          "status": "英 国 王 室/总 督/军 官—流 犯/释 奴—定 居 者/牧 业 势 力；原 住 民 部 族 另 有 独 立 秩 序",
          "basis": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "settlement": {
          "region": "OZ-12",
          "register": "public_stores_pounds",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.australia.australia_1788"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "原 住 民 抵 抗/袭 击/外 交/拒 绝/迁 徙；流 犯 逃 跑/怠 工/抗 命；释 奴 请 愿"
        ],
        "recent_changes": [
          "1788 入口 变化"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "notes": "不 美 化 流 犯/殖 民；写 强 制 劳 役/刑 罚/逃 跑/释 奴 后 差 异"
      }
    ],
    "institutions": [
      {
        "id": "institution.australia.jackson_port_penal_colony",
        "type": "英 国 王 室/第 一 舰 队 总 督/军 官—流 犯 管 理/劳 役/法 庭/仓 储/土 地 宣 告（1788 初 立）",
        "carrier": "英 国 王 室/总 督 菲 利 普/军 官/官 吏/流 犯",
        "rules": [
          "王 室 以 总 督 令/军 队/法 庭/流 犯 分 配/劳 役/公 共 仓 储 治 理；原 住 民 土 地 被 单 方 宣 告 王室 所有"
        ],
        "resources": [
          "英 国 王 室 权 威/军 队/法 律/流 犯/公 共 仓 储/土 地"
        ],
        "venue_refs": [
          "venue.australia.jackson_port_settlement"
        ],
        "creation_conditions": [
          "australia_crown_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.australia.1",
            "statement": "英 国 王 室/第 一 舰 队 总 督/军 官—流 犯 管 理/劳 役/法 庭/仓 储/土 地 宣 告（1788 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "英 国 王 室/总 督/军 官/后 起 牧 羊 场 主",
              "who_bears": "流 犯/释 奴/原 住 民/劳 工/妇 女",
              "evidence": "Hughes 1987",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "英 国 王 室/总 督/军 官/后 起 牧 羊 场 主",
              "who_bears": "流 犯/释 奴/原 住 民/劳 工/妇 女",
              "evidence": "Hughes 1987",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后 起 定 居 者/牧 羊 场 主/殖 民 政 府",
              "who_bears": "原 住 民/流 犯/释 奴/下 层 移 民",
              "evidence": "Hughes 1987",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "军 官/官 吏/投 机 者/后 起 牧 羊 场 主",
              "who_bears": "流 犯/原 住 民/小 农/劳 工",
              "evidence": "Hughes 1987",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不写 殖 民=文明 进 步/绝 对 独 断；王 室 土 地 宣 告/流 放/边 疆 暴 力 并 写"
      }
    ],
    "venues": [
      {
        "id": "venue.australia.jackson_port_settlement",
        "name": "杰 克 逊 港 殖 民 据 点/总 督 府/军 营/流 犯 营/公 共 仓 储（1788 初 立）",
        "who_enters": [
          "总 督/军 官/官 吏/流 犯/释 奴/后 起 定 居 者"
        ],
        "procedure": [
          "王 室 令/总 督 令/法 庭/流 犯 分 配/劳 役/仓 储 分 配/土 地 授 予"
        ],
        "veto_points": [
          "流 犯 逃 跑/怠 工/哗 变/原 住 民 抵 抗/饥 饿/王 室 调 查"
        ],
        "scope": "杰 克 逊 港/霍 姆 布 什/帕 拉 马 塔；1788 初 建",
        "records_leakage": {
          "records": "英 国 档 案/殖 民 地 文 书/法 庭 记 录/后 起 史 家/研究",
          "leakage": "多 由 总 督/军 官/官 吏/后 起 史 家 书 写；流 犯/原 住 民/妇 女 少 记录"
        },
        "active_when": [
          "australia_crown_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.australia.1",
            "statement": "杰 克 逊 港 殖 民 据 点/总 督 府/军 营/流 犯 营/公 共 仓 储（1788 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "notes": "不写 殖 民=文 明 恩 赐；写 王 室 土 地 宣 告/流 放/流 犯 劳 役"
      }
    ],
    "traditions": [
      {
        "id": "tradition.australia.aboriginal_country_law",
        "local_name": "Country / Dreaming（原 住 民 土 地 法 律/祖 灵/亲 属）",
        "category": "custom",
        "provenance": {
          "period": "6 万 年 以 上（原 住 民 土 地 法 律/梦 创 时 代；1788 前 后）",
          "era_band": "B5",
          "year_start": -58000,
          "year_end": 1900,
          "region": "OZ-12（杰 克 逊 港（Sydney Cove）/新 南 威 尔 士（New South Wales）—埃 奥 拉（Eora）/达 拉 格（Dharug）等 原 住 民 土 地）"
        },
        "texts": {
          "oral": [
            "祖 灵 歌 谣/口 传/长 老 教 诲/梦 创 故 事"
          ],
          "written": [
            "无 本 地 文 字；考 古/岩 画/口 传 记 录/后 起 原 住 民 著 述"
          ]
        },
        "symbols": [
          "土 地/水 域/岩 画/圣 地/祖 灵/长 老 权 威/亲 属"
        ],
        "concepts": [
          "Country/土 地 法 律/梦 创（Dreaming）/亲 属 责 任/祖 灵/禁 忌"
        ],
        "carriers": [
          "原 住 民 长 老/妇 女/战 士/儿 童/部 族 成 员"
        ],
        "institutions": [
          "institution.australia.jackson_port_penal_colony"
        ],
        "status": {
          "state": "原 住 民 主 导（1788 前 后；殖 民 后 仍 延 续/被 压 制/适 应/抵 抗）",
          "evidence": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "reinterpretation_evidence": [
          [
            "殖 民 者 以 空 白 大 陆/文 明 使 命 无 视/曲 解 原 住 民 法 律；原 住 民 持 续 主 张 土 地 主 权/生 存"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Hughes 1987"
        ],
        "linked_currents": [
          "current.australia.british_possession_order",
          "current.australia.eora_country_resistance"
        ],
        "misreadings": [
          "“原 住 民=没 有 文 化/法 律/历 史/等 待 消 失”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "path": "原 住 民 土 地/库 克 1770 → 1788 第 一 舰 队/杰 克 逊 港 → 牧业/羊毛/自治/联邦 后起",
          "seat_refs": [
            "seat.australia-melanesia.australia-colony"
          ],
          "year_window": [
            1788
          ]
        },
        "notes": "不写 原 住 民=野 蛮/被 动/消 失；原 住 民 土 地 法 律 从 未 让 渡"
      },
      {
        "id": "tradition.australia.british_penal_wool_custom",
        "local_name": "British law–transportation–pastoralism（英 国 法 律/流 放/牧 业 文 化）",
        "category": "law",
        "provenance": {
          "period": "约 1718—19c（英 国 流 放 制/法 律/牧 业 文 化；1788 前后）",
          "era_band": "B5",
          "year_start": 1718,
          "year_end": 1900,
          "region": "OZ-12（杰 克 逊 港（Sydney Cove）/新 南 威 尔 士（New South Wales）—埃 奥 拉（Eora）/达 拉 格（Dharug）等 原 住 民 土 地）"
        },
        "texts": {
          "oral": [
            "法 庭 宣 判/教 会 讲 道/殖 民 口 传"
          ],
          "written": [
            "英 国 法 令/殖 民 地 文 书/法 庭 记 录/报 纸/后 起 牧 业 文 献"
          ]
        },
        "symbols": [
          "枷 锁/狱 卒/法 庭/羊 群/羊 毛/土 地 授 予 令"
        ],
        "concepts": [
          "英 国 法 律/刑 罚/改 造/王 室 主 权/土 地 占 有/牧 业 利 润"
        ],
        "carriers": [
          "英 国 官 吏/军 官/法 官/流 犯/定 居 者/牧 羊 场 主"
        ],
        "institutions": [
          "institution.australia.jackson_port_penal_colony"
        ],
        "status": {
          "state": "英 国 官 方/上 层 主导（1788；与 原 住 民 法 律/流 犯 次 文 化 并 存/冲 突）",
          "evidence": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "reinterpretation_evidence": [
          [
            "英 国 官 方 以 刑 罚/法 律/文 明 正 当 化 殖 民；后 起 牧 业/自 治 以 自由/进步 重 述"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Hughes 1987"
        ],
        "linked_currents": [
          "current.australia.british_possession_order",
          "current.australia.eora_country_resistance"
        ],
        "misreadings": [
          "“英 国 法 律=文 明 恩 赐/殖 民=进 步 单 一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "path": "原 住 民 土 地/库 克 1770 → 1788 第 一 舰 队/杰 克 逊 港 → 牧业/羊毛/自治/联邦 后起",
          "seat_refs": [
            "seat.australia-melanesia.australia-colony"
          ],
          "year_window": [
            1788
          ]
        },
        "notes": "不写 英 国 法 律=文明 恩 赐/殖民=进 步 单 一；写 刑 罚/流 放/王 室 土 地 宣 告/暴 力"
      }
    ],
    "currents": [
      {
        "id": "current.australia.british_possession_order",
        "context": {
          "region": "OZ-12",
          "era": "B5",
          "year": 1788,
          "band_id": "B5",
          "seat": "seat.australia-melanesia.australia-colony",
          "society": "1788 新南威尔士：英国 王室/总督/军官—流犯/释奴—原住民部族—后起 定居者/牧羊场主",
          "conditions": [
            "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
            "英 国 王 室/总 督/军 官—流 犯/释 奴—定 居 者/牧 业 势 力；原 住 民 部 族 另 有 独 立 秩 序"
          ],
          "carriers": [
            "英 国 王 室/总 督 菲 利 普/军 官/官 吏"
          ]
        },
        "local_name": "British possession–penal order（英 国 王 室 领 有/流 犯 殖 民 秩 序）",
        "gloss": "1788 英 国 第 一 舰 队 在 杰 克 逊 港 建 流 犯 殖 民 地：以 王 室 主 权/法 律/流 犯 劳 役/土 地 宣 告 建 秩 序",
        "claims": {
          "authority": "英国 王室 通过 总督/军官/流犯 管理 殖民地；原住民 从未 让渡 土地 主权，被 欺骗/驱赶/杀戮，也 持续 抵抗/外交/适应",
          "obligation": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "wealth_labor": "殖民地 依赖 英国 拨款/流犯 劳役/公共 仓储；原住民 渔猎/采集/火耕 经济 被 破坏；后起 牧羊/羊毛",
          "family_gender": "1788 新南威尔士：英国 王室/总督/军官—流犯/释奴—原住民部族—后起 定居者/牧羊场主",
          "sacred_ritual": "原住民 祖灵/梦创/土地 法律/亲属；英国 国教/福音/法律/刑罚/改造",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.australia.aboriginal_country_law",
            "tradition.australia.british_penal_wool_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Hughes 1987 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.australia.australia_1788"
          ]
        },
        "linked_traditions": [
          "tradition.australia.aboriginal_country_law",
          "tradition.australia.british_penal_wool_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "英 国 王 室/总 督 菲 利 普/军 官/官 吏"
        ],
        "organizations": [
          "英 国 王 室/总 督 菲 利 普/军 官/官 吏"
        ],
        "institutions": [
          "institution.australia.jackson_port_penal_colony"
        ],
        "channels": [
          "British possession–penal order（英 国 王 室 领 有/流 犯 殖 民 秩 序）"
        ],
        "patrons": [
          "英 国 王 室/殖 民 官 吏"
        ],
        "actions": [
          "王 室 土 地 宣 告/流 犯 劳 役/法 庭/军 事/仓 储/土 地 授 予/后 起 羊 毛"
        ],
        "texts_slogans": [
          "英 国 王 室 专 利/总 督 令/杰 克 逊 港 法 庭"
        ],
        "stance_to": {
          "relation": "英 国 王 室/殖 民 政 府—原 住 民：抢 占 土 地/边 疆 暴 力；流 犯—政 府/军 官：强 制 劳 役/刑 罚",
          "goal": "英 国 王 室 以 流 放/殖 民 建立 海 外 刑 罚 与 领 土 索 权；原 住 民 守 土/生 存/法 律",
          "policy": "支持 在行 流 犯 劳 役/王室 土 地 宣 告；支持 入口 据点 工 程/仓 储"
        },
        "allies": [
          "军 官/后 起 定 居 者/牧 羊 场 主"
        ],
        "opponents": [
          "原 住 民 部 族/流 犯 逃 跑 者/释 奴 激 进 者/王 室 改 革 者"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "总 督/军 官/流 犯 管 理/定 居 者 派 系"
        ],
        "recent_evidence": [
          "英 国 档 案/殖 民 文 书/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1788 英 国 殖 民 据 点/流 犯 制/原 住 民 土地 被 宣告 王室 所有"
        ],
        "status": {
          "state": "organized（1788；入口 当前）",
          "evidence": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "sources": [
          "Hughes 1987"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "path": "原 住 民 土 地/库 克 1770 → 1788 第 一 舰 队/杰 克 逊 港 → 牧业/羊毛/自治/联邦 后起",
          "seat_refs": [
            "seat.australia-melanesia.australia-colony"
          ],
          "year_window": [
            1788
          ]
        },
        "notes": "不写 殖 民=文 明 进 步/空 白 大 陆；写 土 地 掠 夺/流 放/暴 力"
      },
      {
        "id": "current.australia.eora_country_resistance",
        "context": {
          "region": "OZ-12",
          "era": "B5",
          "year": 1788,
          "band_id": "B5",
          "seat": "seat.australia-melanesia.australia-colony",
          "society": "1788 新南威尔士：英国 王室/总督/军官—流犯/释奴—原住民部族—后起 定居者/牧羊场主",
          "conditions": [
            "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
            "英 国 王 室/总 督/军 官—流 犯/释 奴—定 居 者/牧 业 势 力；原 住 民 部 族 另 有 独 立 秩 序"
          ],
          "carriers": [
            "原 住 民 部 族/长 老/妇 女/战 士/儿 童"
          ]
        },
        "local_name": "Eora–Country–resistance（原 住 民 土 地 法 律/抵 抗 秩 序）",
        "gloss": "Eora/Dharug 等 原 住 民 以 土 地 法 律/长 老/亲 属/口 传 守 土/生 存；对 殖 民 者 抵 抗/外 交/适 应；主 权 从 未 让 渡",
        "claims": {
          "authority": "英国 王室 通过 总督/军官/流犯 管理 殖民地；原住民 从未 让渡 土地 主权，被 欺骗/驱赶/杀戮，也 持续 抵抗/外交/适应",
          "obligation": "流犯 强制 劳役/公共 工程/分配 给 军官/定居者；释奴 工资 劳工；原住民 劳力 被 掠夺；妇女 家务/照料",
          "wealth_labor": "殖民地 依赖 英国 拨款/流犯 劳役/公共 仓储；原住民 渔猎/采集/火耕 经济 被 破坏；后起 牧羊/羊毛",
          "family_gender": "1788 新南威尔士：英国 王室/总督/军官—流犯/释奴—原住民部族—后起 定居者/牧羊场主",
          "sacred_ritual": "原住民 祖灵/梦创/土地 法律/亲属；英国 国教/福音/法律/刑罚/改造",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.australia.aboriginal_country_law",
            "tradition.australia.british_penal_wool_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Hughes 1987 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.australia.australia_1788"
          ]
        },
        "linked_traditions": [
          "tradition.australia.aboriginal_country_law",
          "tradition.australia.british_penal_wool_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "原 住 民 部 族/长 老/妇 女/战 士/儿 童"
        ],
        "organizations": [
          "原 住 民 部 族/长 老/妇 女/战 士/儿 童"
        ],
        "institutions": [
          "institution.australia.jackson_port_penal_colony"
        ],
        "channels": [
          "Eora–Country–resistance（原 住 民 土 地 法 律/抵 抗 秩 序）"
        ],
        "patrons": [
          "原 住 民 长 老/部 族"
        ],
        "actions": [
          "守 土/渔 猎/采 集/长 老 议 事/抵 抗/外 交/适 应/迁 徙"
        ],
        "texts_slogans": [
          "口 传/梦 创/岩 画/后 起 原 住 民 著 述"
        ],
        "stance_to": {
          "relation": "英 国 王 室/殖 民 政 府—原 住 民：抢 占 土 地/边 疆 暴 力；流 犯—政 府/军 官：强 制 劳 役/刑 罚",
          "goal": "英 国 王 室 以 流 放/殖 民 建立 海 外 刑 罚 与 领 土 索 权；原 住 民 守 土/生 存/法 律",
          "policy": "支持 在行 流 犯 劳 役/王室 土 地 宣 告；支持 入口 据点 工 程/仓 储"
        },
        "allies": [
          "原 住 民 家 族/部 族 联 盟"
        ],
        "opponents": [
          "英 国 殖 民 政 府/军 官/定 居 者/牧 羊 场 主"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "原 住 民 部 族/家 族/外 交 与 抵 抗 派 系"
        ],
        "recent_evidence": [
          "原 住 民 口 传/考 古/英 国 档 案/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1788 英 国 殖 民 据 点/流 犯 制/原 住 民 土地 被 宣告 王室 所有"
        ],
        "status": {
          "state": "organized（1788；入口 当前）",
          "evidence": "英 国 档 案/殖民地 文 书/原 住 民 口 传/考古/后起 史家/研究"
        },
        "sources": [
          "Hughes 1987"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "杰 克 逊 港/霍 姆 布什/帕 拉 马 塔 等 殖 民 据 点；原 住 民 土 地 全 域 不 被 承 认",
          "path": "原 住 民 土 地/库 克 1770 → 1788 第 一 舰 队/杰 克 逊 港 → 牧业/羊毛/自治/联邦 后起",
          "seat_refs": [
            "seat.australia-melanesia.australia-colony"
          ],
          "year_window": [
            1788
          ]
        },
        "notes": "原 住 民 视 角 必 写；不 写 空 白 大 陆/原 住 民=被 动/野 蛮/消 失；土 地 从 未 让 渡"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.australia.federation_1901_candidate",
        "local_name": "1901 联 邦/白 澳 政 策（后 起/条 件 性）",
        "gloss": "1901 澳 大 利 亚 联 邦/白 澳 政 策/1970s 后 变 化；后 起/条 件 性；1788 未 发 生",
        "carriers": [
          "后 起 定 居 者/各 殖 民 地 政 府/联 邦 议 会"
        ],
        "conditions": [
          "1901 后 起；1788 未 发 生"
        ],
        "appears_if": [
          "australia_federation_conditions"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "notes": "候 选 人（条 件 性 后 起）；1788 不 写 1901 联 邦 已 到；不 写 联 邦=单一 进 步/原 住 民=被 遗 忘"
      }
    ],
    "programs": [
      {
        "program_id": "program.australia.penal_settlement_foundation",
        "emic_name": "New South Wales–penal colony（新 南 威 尔 士 流 犯 殖 民 初 建）",
        "gloss": "1788 以 第 一 舰 队/王 室 主 权/流 犯 劳 役/土 地 宣 告 建 殖 民 据 点",
        "source_current_refs": [
          "current.australia.british_possession_order",
          "current.australia.eora_country_resistance"
        ],
        "tradition_refs": [
          "tradition.australia.aboriginal_country_law",
          "tradition.australia.british_penal_wool_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "英 国 王 室 需 在 新 南 威 尔 士 建 流 放 据 点/主 权 宣 告/经 济 自 足",
        "claims": [
          "以 王 室 主 权/流 犯 劳 役/土 地 宣 告 建 殖 民 秩 序"
        ],
        "goals": [
          {
            "claim": "以 第 一 舰 队/流 犯 劳 役/土 地 宣 告 建 杰 克 逊 港 殖 民 地",
            "priority": "首要"
          }
        ],
        "means": [
          "舰 队/军 队/流 犯 劳 役/法 庭/土 地 宣 告/仓 储/后 起 羊 毛"
        ],
        "timetable": "1788—1828；1830s 牧业 扩张/羊 毛/1851 金 矿/边疆 战争/1850s 自治/1901 联邦/白 澳 政 策/1970s 后起",
        "supporters": [
          "actor.australia.british_crown_governor"
        ],
        "bearers": [
          "actor.australia.british_crown_governor"
        ],
        "organizations": [
          "英 国 王 室/第 一 舰 队 总 督（阿 瑟·菲 利 普 Arthur Phillip）/军 官/官 吏（1788 杰 克 逊 港）"
        ],
        "patrons": [
          "actor.australia.british_crown_governor"
        ],
        "beneficiaries": [
          "actor.australia.british_crown_governor"
        ],
        "burden_bearers": [
          "actor.australia.convicts_emancipists",
          "actor.australia.eora_aboriginal_nations"
        ],
        "opponents": [
          "eora_aboriginal_nations（抵 抗）/流 犯 逃 跑 者"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.australia.dispossession_frontier",
            "relation.australia.convict_labor_wool"
          ],
          "G": [
            "goal_cluster.australia.australia_order"
          ],
          "P": [
            "policy.australia.jacksons_port_settlement_works",
            "policy.australia.convict_assignment_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor",
            "fact.australia.eora_country_law"
          ],
          "cannot_if": [
            "无 1788 英 国 殖 民 据 点/流 犯 制/原 住 民 土地 被 宣告 王室 所有"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.australia.1",
            "statement": "1788 以 第 一 舰 队/王 室 主 权/流 犯 劳 役/土 地 宣 告 建 殖 民 据 点",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1788—1828",
          "era_band": "B5",
          "year_start": 1788,
          "year_end": 1828,
          "region": "OZ-12",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不 写 殖 民=文 明 进 步/发 现/空 白 大 陆；写 土地 掠夺/流放/边疆 暴力。"
      },
      {
        "program_id": "program.australia.eora_country_law",
        "emic_name": "Eora–Country–Dreaming（原 住 民 土 地 法 律/生 存 秩 序）",
        "gloss": "Eora/Dharug 等 原 住 民 以 土 地 法 律/长 老/亲 属/口 传 守 土/生 存；对 殖 民 者 抵 抗/外 交/适 应",
        "source_current_refs": [
          "current.australia.eora_country_resistance",
          "current.australia.british_possession_order"
        ],
        "tradition_refs": [
          "tradition.australia.aboriginal_country_law",
          "tradition.australia.british_penal_wool_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "原 住 民 土 地/主 权/法 律 被 王 室 宣 告 无 视/剥 夺；需 守 土/生 存/适 应",
        "claims": [
          "土 地 从 未 让 渡；原 住 民 法 律/主 权/生 存 权 不 容 否 认"
        ],
        "goals": [
          {
            "claim": "守 护 Country/土 地 法 律/族 人 生 存；拒 绝 被 消 失",
            "priority": "首要"
          }
        ],
        "means": [
          "长 老 议 事/抵 抗/外 交/适 应/口 传/亲 属 网 络"
        ],
        "timetable": "1788—1828；1830s 牧业 扩张/羊 毛/1851 金 矿/边疆 战争/1850s 自治/1901 联邦/白 澳 政 策/1970s 后起",
        "supporters": [
          "actor.australia.eora_aboriginal_nations"
        ],
        "bearers": [
          "actor.australia.eora_aboriginal_nations"
        ],
        "organizations": [
          "英 国 王 室/第 一 舰 队 总 督（阿 瑟·菲 利 普 Arthur Phillip）/军 官/官 吏（1788 杰 克 逊 港）"
        ],
        "patrons": [
          "actor.australia.eora_aboriginal_nations"
        ],
        "beneficiaries": [
          "actor.australia.british_crown_governor"
        ],
        "burden_bearers": [
          "actor.australia.eora_aboriginal_nations"
        ],
        "opponents": [
          "british_crown_governor/定居 者/牧 羊 场 主"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.australia.dispossession_frontier",
            "relation.australia.convict_labor_wool"
          ],
          "G": [
            "goal_cluster.australia.australia_order"
          ],
          "P": [
            "policy.australia.jacksons_port_settlement_works",
            "policy.australia.convict_assignment_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor",
            "fact.australia.eora_country_law"
          ],
          "cannot_if": [
            "无 1788 英 国 殖 民 据 点/流 犯 制/原 住 民 土地 被 宣告 王室 所有"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.australia.2",
            "statement": "Eora/Dharug 等 原 住 民 以 土 地 法 律/长 老/亲 属/口 传 守 土/生 存；对 殖 民 者 抵 抗/外 交/适 应",
            "evidence_status": "debated",
            "source_refs": [
              "Hughes 1987",
              "Karskens 2009"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "emergent",
        "provenance": {
          "period": "1788—1828",
          "era_band": "B5",
          "year_start": 1788,
          "year_end": 1828,
          "region": "OZ-12",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "原住民 视角 必写；不 写 原住民=被动/消失/野蛮；土地 从未 让渡。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.australia.australia_order",
        "seat_ref": "seat.australia-melanesia.australia-colony",
        "statement": "1788 英国 王室 在 杰克逊港 建 流犯 殖民地：以 王室 主权/流犯 劳役/土地 宣告 维系；原住民 土地 被 掠夺/主权 未 让渡—本席 并写 殖民 与 原住民 视角",
        "genealogy": {
          "program_refs": [
            "program.australia.penal_settlement_foundation",
            "program.australia.eora_country_law"
          ],
          "current_refs": [
            "current.australia.british_possession_order",
            "current.australia.eora_country_resistance"
          ],
          "tradition_refs": [
            "tradition.australia.aboriginal_country_law",
            "tradition.australia.british_penal_wool_custom"
          ],
          "coalition_interests": [
            "统治 联盟 利益"
          ],
          "dependencies": [
            "入口 秩序 依赖 合作"
          ],
          "external_pressures": [
            "外部 势力/旱涝 条件性"
          ],
          "path_dependencies": [
            "英 国 流 犯 流 放 制/库 克 1770 抵 达/原 住 民 6 万 年 以 上 土 地 法 律"
          ]
        },
        "supporters": [
          "actor.australia.british_crown_governor"
        ],
        "payers": [
          "actor.australia.convicts_emancipists",
          "actor.australia.eora_aboriginal_nations"
        ],
        "opponents": [
          "eora_aboriginal_nations（抵 抗）/流 犯 逃 跑 者"
        ],
        "promise": "英国 王室 以 法律/秩序/给养/释奴 机会 换 流犯 顺从/劳役；以 福音/文明 话语 掩盖 对 原住民 土地的 抢占",
        "criteria": [
          {
            "criterion": "1788 第 一 舰 队 在 杰 克 逊 港 建 殖 民 据 点",
            "test": "fact.australia.australia_1788"
          },
          {
            "criterion": "原 住 民 土 地 被 宣告 王室 所有/主 权 未 让 渡",
            "test": "fact.australia.eora_country_law"
          }
        ],
        "tensions": [
          "英 国 王 室 主 权 宣 告 vs 原 住 民主 权/土 地 法 律",
          "流 犯 劳 役/刑 罚 vs 流 犯/释 奴 家 庭/自 由/后 起 羊 毛 利 益"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1788 读 作 入 侵/占 领/流 放 与 原 住 民 守 土 并 存 而 非 发 现/空 白 大 陆/进 步 单 一"
        ],
        "deviation_cost": {
          "coalition": "英 国 王 室/殖 民 政 府—原 住 民：抢 占 土 地/边 疆 暴 力；流 犯—政 府/军 官：强 制 劳 役/刑 罚",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Hughes 1987"
        ],
        "horizon": "1788—约 1830（流 犯 殖 民 地 初 建；后起 牧业/羊毛/金矿/边疆 战争/1850s 自治/1901 联邦/白澳 政策）",
        "notes": "不 写 空 白 大 陆/发 现/殖 民 进 步/原住民=被动/消 失/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.australia.jacksons_port_settlement_works",
        "domain": "infrastructure",
        "name": "杰 克 逊 港 据 点/流 犯 营/仓 储 工 程 与 流 犯 劳 役 协 调（入口 可 提 执 行 模 板）",
        "proposed_by": "actor.australia.british_crown_governor",
        "forum_requirements": [
          "venue.australia.jackson_port_settlement"
        ],
        "vetoes": [
          "原 住 民 拒 绝/抵 抗/袭 击；流 犯 逃 跑/怠 工；释 奴/劳工 请 愿/罢 工；英 国 王 室/议会 撤 换/拨 款 限 制"
        ],
        "executors": [
          "actor.australia.british_crown_governor",
          "actor.australia.convicts_emancipists"
        ],
        "clauses": [
          "总督/军官 组织 流犯 营/官署/仓储/清地/道路；流犯 服 强制 劳役；原住民 土地 被 宣告 王室 所有/未 被 承认。"
        ],
        "payments": {
          "who_pays": [
            "流犯/释奴/劳工/妇女（强制 劳役/刑罚/家庭 分离）"
          ],
          "who_benefits": [
            "英国 王室/总督/军官/后起 定居者"
          ],
          "unaccounted": [
            "原住民 被 掠夺 的 土地/食物/水域/生命；流犯/妇女 的 劳役/死亡"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "总 督/军 官/定 居 者 上 层 掠 夺 土 地/流 犯 劳 役/原 住 民 土 地；流 犯/原 住 民/妇 女 承 担 最 重"
        ],
        "conditions": [
          "australia_crown_order_holds",
          "australia_convict_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "杰 克 逊 港 据 点/流 犯 营/仓 储 工 程 与 流 犯 劳 役 协 调（入口 可 提 执 行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
            "outcome": "杰 克 逊 港 据 点/流 犯 营/仓 储 工 程 与 流 犯 劳 役 协 调（入口 可 提 执 行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Hughes 1987"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-12"
          ],
          "era_bands": [
            "B5"
          ],
          "years": [
            1788
          ],
          "facts": [
            "australia_crown_order_holds",
            "australia_convict_order_holds"
          ],
          "note": "入口 年 1788 当前；后起 条件性。"
        },
        "program_refs": [
          "program.australia.penal_settlement_foundation"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "notes": "W8 入口 可 提 执行 模板（未 在 行）；金 额 为 估算/示意。",
        "execution": {
          "executor": "actor.australia.british_crown_governor",
          "requires": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-12",
              "register": "public_stores_pounds",
              "op": "add",
              "value": 2500,
              "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
            }
          ]
        }
      },
      {
        "id": "policy.australia.convict_assignment_custom",
        "domain": "labour",
        "name": "流 犯 分 配/强 制 劳 役 惯 例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.australia.british_crown_governor",
        "forum_requirements": [
          "venue.australia.jackson_port_settlement"
        ],
        "vetoes": [
          "原 住 民 拒 绝/抵 抗/袭 击；流 犯 逃 跑/怠 工；释 奴/劳工 请 愿/罢 工；英 国 王 室/议会 撤 换/拨 款 限 制"
        ],
        "executors": [
          "actor.australia.british_crown_governor",
          "actor.australia.convicts_emancipists"
        ],
        "clauses": [
          "依 惯例 拨付/执行；以 赐赠/祭仪/保护 换 正统/合作。"
        ],
        "payments": {
          "who_pays": [
            "村社/下层（劳役/布施 成本）"
          ],
          "who_benefits": [
            "王廷/上层/神庙"
          ],
          "unaccounted": [
            "妇女/儿童/奴隶 的 劳役/照护 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "总 督/军 官/定 居 者 上 层 掠 夺 土 地/流 犯 劳 役/原 住 民 土 地；流 犯/原 住 民/妇 女 承 担 最 重"
        ],
        "conditions": [
          "australia_crown_order_holds",
          "australia_convict_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "流 犯 分 配/强 制 劳 役 惯 例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1788 英 国 第 一 舰 队 在 阿 瑟·菲 利 普（Arthur Phillip）率 领 下 抵 达 杰 克 逊 港（Sydney Cove），建 流 犯 殖 民 地；同 时 宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔约",
            "outcome": "流 犯 分 配/强 制 劳 役 惯 例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Hughes 1987"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-12"
          ],
          "era_bands": [
            "B5"
          ],
          "years": [
            1788
          ],
          "facts": [
            "australia_crown_order_holds",
            "australia_convict_order_holds"
          ],
          "note": "入口 年 1788 当前；后起 条件性。"
        },
        "program_refs": [
          "program.australia.penal_settlement_foundation"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板。",
        "execution": {
          "executor": "actor.australia.british_crown_governor",
          "requires": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-12",
              "register": "public_stores_pounds",
              "op": "add",
              "value": 1800,
              "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.australia.convict_assignment",
        "clauseId": "clause.australia.convict_assignment",
        "policyRef": "policy.australia.convict_assignment_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1788,
        "proposedBy": "actor.australia.british_crown_governor",
        "forum": "venue.australia.jackson_port_settlement",
        "executors": [
          "actor.australia.british_crown_governor",
          "actor.australia.convicts_emancipists"
        ],
        "payments": {
          "who_pays": [
            "流犯/释奴/劳工/妇女（强制 劳役/刑罚）"
          ],
          "who_benefits": [
            "英国 王室/总督/军官/后起 定居者"
          ],
          "unaccounted": [
            "原住民 被 掠夺 土地/食物/水域；流犯/妇女 劳役/死亡"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1788 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "总 督/军 官/定 居 者 上 层 掠 夺 土 地/流 犯 劳 役/原 住 民 土 地；流 犯/原 住 民/妇 女 承 担 最 重"
        ],
        "program_refs": [
          "program.australia.penal_settlement_foundation"
        ],
        "evidence_refs": [
          "Hughes 1987"
        ],
        "execution": {
          "executor": "actor.australia.british_crown_governor",
          "requires": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-12",
              "register": "public_stores_pounds",
              "op": "add",
              "value": 1200,
              "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "in-force 条款（1788 流犯 分配/强制 劳役 惯例）；每年 执行；policyRef 指向 入口 外 的 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.australia.convict_labor_share",
        "obligationId": "obligation.australia.convict_labor_share",
        "instance": "relation.australia.convict_labor_wool",
        "type": "英 国 王 室/总 督/军 官—流 犯/释 奴—强 制 劳 役/刑 罚（1788）",
        "terms": "流 犯 按 刑 期 服 强 制 劳 役/公 共 工 程/分 配 给 军 官/定 居 者；释 奴/劳 工 以 工 资/小 农/土 地 求 生",
        "status": "active",
        "addedYear": 1788,
        "execution": {
          "executor": "actor.australia.british_crown_governor",
          "requires": [
            "fact.australia.australia_1788",
            "fact.australia.australia_convict_labor"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-12",
              "register": "public_stores_pounds",
              "op": "add",
              "value": 900,
              "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution；写 流犯 逃跑/怠工/原住民 土地 被 掠夺。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.australia.village_burden",
        "who_orders": [
          "actor.australia.british_crown_governor"
        ],
        "who_executes": [
          "actor.australia.british_crown_governor",
          "actor.australia.convicts_emancipists"
        ],
        "who_bears": [
          "actor.australia.convicts_emancipists",
          "actor.australia.eora_aboriginal_nations"
        ],
        "harms": [
          "流犯/释奴/劳工/妇女 的 强制 劳役/刑罚/家庭 分离 成本",
          "Eora/Dharug 等 原住民 的 土地/食物/水域/生命/主权"
        ],
        "magnitude": {
          "basis": "1788 新南威尔士；人口/产出/账目 无 统计；按 流犯制/驻军/原住民 人口 估算"
        },
        "distribution": "按 阶层/族群/性别 分层：英国 王室/总督/军官/后起 定居者/牧羊场主 得 土地/劳役/羊毛；流犯/释奴/劳工/妇女 与 原住民 承担 最重",
        "text_concise": "1788 殖民 初建 成本 落 流犯/释奴/劳工/妇女 与 原住民；英国 王室/总督/军官/定居者 得 土地/劳役；原住民 土地 被 掠夺",
        "text_explicit": "1788 英国 第一舰队 在 杰克逊港 建 流犯 殖民地：英国 王室/总督/军官/定居者 得 土地/流犯 劳役/羊毛；流犯/释奴/劳工/妇女 承担 强制 劳役/刑罚/家庭 分离；Eora/Dharug 等 原住民 土地/食物/水域/生命 被 掠夺，主权 从未 让渡；条件性/争议 结果。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Hughes 1987"
        ],
        "contestation": [
          "1788 人口/产出/账目 无 统计；原住民 人口/死亡/边疆 暴力 有 争议"
        ],
        "memory": {
          "narrative": "澳大利亚 殖民/流犯/牧业 记忆；后起 史学 以 空白大陆/发现/进步 重述 需 审慎；原住民 视角 必写",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "英 国 王 室/总 督/军 官/官 吏/定 居 者/牧 羊 场 主 的 土 地/劳 役/羊 毛（估算）"
          ],
          "uncounted": [
            "原 住 民 被 掠 夺 的 土 地/食 物/水 域/生 命/主 权；流 犯/释 奴/妇 女 的 劳 役/死 亡/家 庭 分 离"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.australia.australia_1788",
        "region_id": "OZ-12",
        "domain": "1788 澳 大 利 亚 殖 民 地：第一 舰队/流 犯/原 住 民 土 地/边 疆",
        "aspect": "organization",
        "statement": "1788 英 国 第 一 舰 队 在 菲 利 普 率 领 下 抵 达 杰 克 逊 港，建 流 犯 殖 民 地；宣 告 王室 对 土 地 的 主 权，未 与 原 住 民 缔 约",
        "evidence": "英 国 档 案/殖 民 文 书/后 起 史 家/研究；原 住 民 人 口/影 响 有 争 议",
        "carrier": [
          "actor.australia.british_crown_governor"
        ],
        "constraint": "英 国 王 室 主 权 宣 告 未 被 原 住 民 承 认；殖 民 据 点 依 赖 流 犯 劳 役/英 国 拨 款",
        "trend": {
          "direction": "improving",
          "evidence": "1788 初 建；后 起 牧 业/金 矿/自 治/1901 联 邦 条 件 性"
        },
        "valid_from": 1788,
        "valid_to": 1828,
        "sources": [
          "Hughes 1987"
        ],
        "notes": "不写 1901 联邦 已 到/空 白 大 陆"
      },
      {
        "id": "fact.australia.australia_convict_labor",
        "region_id": "OZ-12",
        "domain": "1788 澳 大 利 亚 殖 民 地：第一 舰队/流 犯/原 住 民 土 地/边 疆",
        "aspect": "people",
        "statement": "英 国 流 放 制 把 流 犯（convicts）送 到 新 南 威 尔 士，分 配 给 军 官/定 居 者/公 共 工 程 强 制 劳 役；释 奴 后 成为 工 资 劳工/小 农",
        "evidence": "英 国 档 案/殖 民 地 文 书/法 庭 记 录/研究",
        "carrier": [
          "actor.australia.convicts_emancipists"
        ],
        "constraint": "流 犯 逃 跑/怠 工/抗 命；释 奴/劳工 差 异；妇 女 承 担 家 务/照 料/刑 罚",
        "trend": {
          "direction": "stable",
          "evidence": "1788 流 犯 制；后 起 变 化 条 件 性"
        },
        "valid_from": 1788,
        "valid_to": 1828,
        "sources": [
          "Hughes 1987"
        ],
        "notes": "不 美 化 流 犯/殖 民；写 强 制 劳 役/刑 罚/逃 跑/能 动"
      },
      {
        "id": "fact.australia.eora_country_law",
        "region_id": "OZ-12",
        "domain": "1788 澳 大 利 亚 殖 民 地：第一 舰队/流 犯/原 住 民 土 地/边 疆",
        "aspect": "land",
        "statement": "Eora/Dharug 等 原 住 民 部 族 6 万 年 以 上 持 续 居 住/土 地 法 律/梦 创/亲 属/口 传；英 国 王 室 宣 告 主 权/土 地 被 掠 夺，主 权 从 未 让 渡",
        "evidence": "原 住 民 口 传/考 古/岩 画/英 国 档 案/研究",
        "carrier": [
          "actor.australia.eora_aboriginal_nations"
        ],
        "constraint": "土 地 被 夺/水 域 被 断/族 人 死 亡/疾 病；原 住 民 仍 抵 抗/外 交/适 应/主 张 主 权",
        "trend": {
          "direction": "worsening",
          "evidence": "1788 殖 民 侵 入；原 住 民 土 地/生 命 受 威 胁（后 起 持续）"
        },
        "valid_from": 1788,
        "valid_to": 1828,
        "sources": [
          "Hughes 1987"
        ],
        "notes": "原 住 民 视 角 必 写；不 写 空 白 大 陆/发 现/原 住 民=被 动/消 失；土 地 从 未 让 渡"
      }
    ],
    "registers": [
      {
        "region": "OZ-12",
        "register": "public_stores_pounds",
        "value": 80000,
        "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）",
        "year": 1788,
        "note": "1788 杰 克 逊 港 公 共 仓 储/王 室 拨 款（估算；W9 校准口径）。"
      }
    ],
    "flows": [
      {
        "id": "flow.australia.crown_stores",
        "region": "OZ-12",
        "register": "public_stores_pounds",
        "op": "add",
        "value": 1500,
        "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.australia.australia_1788"
        ],
        "startYear": 1788,
        "endYear": 1868,
        "note": "1788—1868 殖 民 地 公 共 仓 储/拨 款 流 动（估算；W9 校准口径）。"
      },
      {
        "id": "flow.australia.convict_labor",
        "region": "OZ-12",
        "register": "public_stores_pounds",
        "op": "add",
        "value": 900,
        "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.australia.convict_labor"
        ],
        "startYear": 1788,
        "endYear": 1868,
        "note": "1788—1868 流 犯 劳 役 对 公 共 仓 储 的 示 意 贡 献（估算；W9 校准口径）。"
      }
    ],
    "conditions": {
      "australia_crown_order_holds": true,
      "australia_convict_order_holds": true,
      "australia_eora_country_holds": true,
      "australia_convict_resistance": false,
      "australia_gold_conditions": false,
      "australia_federation_conditions": false,
      "australia_frontier_conditions": false,
      "australia_drought": false,
      "australia_eora_resistance": false
    },
    "nodes": [
      {
        "id": "node.australia.first_fleet_landing_1788",
        "name": "第 一 舰 队 登 陆 杰 克 逊 港（1788）—殖 民 据 点、原 住 民 土 地 与 流 犯 劳 役",
        "summary": "1788 英国 第一舰队 抵达 杰克逊港：选址/主权 宣告/原住民 遭遇/流犯 劳役；Eora/Dharug 等 原住民 土地 法律 从未 让渡，本节 点 并写 殖民者 与 原住民 选择。",
        "trigger": {
          "appears_if": [
            "australia_crown_order_holds"
          ],
          "deadlineYears": 2
        },
        "steps": [
          {
            "id": "landing",
            "prompt": "登陆 选 址：杰 克 逊 港 还 是 先 停 泊 植物 学 湾？",
            "options": [
              {
                "id": "anchor_sydney_cove",
                "label": "在 杰 克 逊 港 登 陆，插 旗 宣 告 王 室 主 权",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.sydney_cove_landed",
                      "value": true
                    }
                  }
                ]
              },
              {
                "id": "anchor_botany_bay",
                "label": "先 停 泊 植物 学 湾，再 选 据 点",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.botany_bay_first",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "anchor_sydney_cove"
          },
          {
            "id": "possession_and_country",
            "prompt": "土 地 与 主 权：如 何 宣 告/对 待 原 住 民？",
            "options": [
              {
                "id": "claim_land_without_treaty",
                "label": "单 方 宣 告 王室 对 土 地 的 主 权（未 与 原 住 民 缔 约）",
                "executor": "actor.australia.british_crown_governor",
                "effects": [
                  {
                    "hook": "change_register",
                    "params": {
                      "region": "OZ-12",
                      "register": "public_stores_pounds",
                      "op": "add",
                      "value": 500,
                      "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
                    }
                  },
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.terra_nullius_claim",
                      "value": true
                    }
                  }
                ],
                "H": {
                  "who_orders": "英 国 王 室/总 督（菲 利 普）",
                  "who_executes": "总 督/军 官/官 吏",
                  "who_bears": [
                    "Eora/Dharug 等 原 住 民 部 族",
                    "流 犯/释 奴/劳 工/妇 女"
                  ],
                  "harms": [
                    "原住民 土地/主权 被 掠夺；流犯 劳役/刑罚 成本"
                  ],
                  "text_concise": "总督 单方 宣告 王室 土地 主权；原住民 土地 被 掠夺/主权 未 让渡",
                  "text_explicit": "1788 菲利普 单方 宣告 英国 王室 对 土地 的 主权（未 与 原住民 缔约）：原住民 土地/食物/水域 被 掠夺，主权 从未 让渡；public_stores_pounds 增（估算），王室/总督/军官 得利，流犯/原住民/妇女 承担 成本。",
                  "mechanism_effects": [
                    "change_register",
                    "set_flag"
                  ],
                  "evidence_refs": [
                    "Reynolds 1981",
                    "Karskens 2009"
                  ]
                }
              },
              {
                "id": "parley_with_eora",
                "label": "先 与 原 住 民 长 老 外 交/谈 判（不 单 方 宣 告）",
                "executor": "actor.australia.british_crown_governor",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.eora_parley",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "claim_land_without_treaty"
          },
          {
            "id": "labor_and_subsistence",
            "prompt": "据 点 生 存：流 犯 劳 役/公 共 工 程 与 粮 食 如 何 安 排？",
            "options": [
              {
                "id": "convict_labor_public_works",
                "label": "组 织 流 犯 强 制 劳 役：营 地/清 地/仓 储",
                "executor": "actor.australia.british_crown_governor",
                "effects": [
                  {
                    "hook": "change_register",
                    "params": {
                      "region": "OZ-12",
                      "register": "public_stores_pounds",
                      "op": "add",
                      "value": 800,
                      "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
                    }
                  },
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.convict_labor_ordered",
                      "value": true
                    }
                  }
                ],
                "H": {
                  "who_orders": "英 国 王 室/总 督",
                  "who_executes": "总 督/军 官/官 吏/看 守",
                  "who_bears": [
                    "流 犯/释 奴/劳 工/妇 女",
                    "Eora/Dharug 等 原 住 民 部 族"
                  ],
                  "harms": [
                    "流犯 强制 劳役/刑罚；原住民 土地 被 掠夺"
                  ],
                  "text_concise": "总督 组织 流犯 劳役/清地/建营，public_stores_pounds 增；流犯/释奴/妇女 承担 劳役/刑罚，原住民 土地 被 掠夺",
                  "text_explicit": "1788 杰克逊港 殖民 据点：总督/军官 组织 流犯 强制 劳役（营地/清地/仓储）；public_stores_pounds 增（估算），王室/总督/军官 得利，流犯/释奴/劳工/妇女 承担 劳役/刑罚/家庭 分离 成本，原住民 土地/食物/水域 被 掠夺。",
                  "mechanism_effects": [
                    "change_register",
                    "set_flag"
                  ],
                  "evidence_refs": [
                    "Hughes 1987",
                    "Karskens 2009"
                  ]
                }
              },
              {
                "id": "rely_on_stores_and_barter",
                "label": "依 靠 英 国 仓 储/与 原 住 民 交 换，缓 推 大 规 模 劳 役",
                "executor": "actor.australia.british_crown_governor",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "australia.node.stores_reliance",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "convict_labor_public_works"
          }
        ],
        "defaultOutcome": {
          "effects": [
            {
              "hook": "change_register",
              "params": {
                "region": "OZ-12",
                "register": "public_stores_pounds",
                "op": "sub",
                "value": 400,
                "unit": "英镑（公共 账 目，估算/模拟；W9 校准口径）"
              }
            },
            {
              "hook": "set_flag",
              "params": {
                "key": "australia.node.landing_delayed",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "英 国 王 室/总 督",
            "who_executes": "总 督/军 官/官 吏",
            "who_bears": [
              "流 犯/释 奴/劳 工/妇 女",
              "Eora/Dharug 等 原 住 民 部 族"
            ],
            "harms": [
              "据点 建设 延宕；流犯/原住民 承担 更多 不确定性/土地 掠夺"
            ],
            "text_concise": "第一舰队 登陆/建点 延宕；public_stores_pounds 支 400，原住民 土地 仍 被 掠夺",
            "text_explicit": "1788 第一舰队 登陆 杰克逊港/建点 未及 时 决断，殖民 据点 延宕；public_stores_pounds 支出（估算），流犯/妇女 承担 更多 不确定性/劳役，原住民 土地/食物/水域 仍 被 掠夺。",
            "mechanism_effects": [
              "change_register",
              "set_flag"
            ],
            "evidence_refs": [
              "Hughes 1987"
            ]
          }
        },
        "aftermath": {
          "effects": [
            {
              "hook": "set_flag",
              "params": {
                "key": "australia.node.colony_established",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "英 国 王 室/总 督",
            "who_executes": "总 督/军 官/官 吏/后 起 定 居 者",
            "who_bears": [
              "流 犯/释 奴/劳 工/妇 女",
              "Eora/Dharug 等 原 住 民 部 族"
            ],
            "harms": [
              "殖民 据点/流犯 营 的 劳役/土地 掠夺 成本"
            ],
            "text_concise": "杰克逊港 殖民 据点 初立：王室/总督/军官 得 土地/流犯 劳役；流犯/原住民 承担 劳役/刑罚/土地 掠夺",
            "text_explicit": "1788 第一舰队 在 杰克逊港 建 流犯 殖民地 完成 关键 步骤：英国 王室/总督/军官 得 土地/流犯 劳役；流犯/释奴/劳工/妇女 承担 强制 劳役/刑罚/家庭 分离；Eora/Dharug 等 原住民 土地/食物/水域/生命 被 掠夺，主权 从未 让渡。",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Reynolds 1981",
              "Karskens 2009"
            ]
          }
        },
        "evidence_refs": [
          "Hughes 1987",
          "Reynolds 1981",
          "Karskens 2009",
          "Clendinnen 2003"
        ]
      }
    ]
  }
};
export { SEAT_PACK };
export default SEAT_PACK;
