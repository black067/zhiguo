// W8 席位包（v8-writer-west-south）：seat.west-asia-north-africa.muhammad-ali-egypt（entry 1805；W8 精简写作，不截断字段）
// 契约：W6/W7 席位包契约（objects/refs/execution/flows/events/nodes/failureConditions）；数值为估算/模拟（W9 校准口径）。
const SEAT_PACK = {
  "seat": {
    "id": "seat.west-asia-north-africa.muhammad-ali-egypt",
    "dossier_ref": "dossier.west-asia-north-africa.muhammad-ali-egypt",
    "area_era_ref": "OZ-06-B5",
    "start_year": 1805,
    "entry_year": 1805,
    "entry_period": "E8",
    "arena": {
      "forums": [
        "帕 夏/迪 万/乌 里 玛/埃 及 显 贵—军 队/土 地 税 制/征 兵/宗 教 协 商/财 政",
        "欧 洲 顾 问/军 官/技 师/商 人—工 厂/舰 队/军 制/财 政/医 疗/外 交",
        "尼 罗 河 村 社/农 民/士 兵/工 人/妇 女—长 绒 棉/谷 物/兵 役/劳 役/逃 匿/抵 抗",
        "奥 斯 曼 苏 丹/英 国/法 国/马 穆 鲁 克 残 部—外 交/战 争/势 力 争 夺"
      ],
      "vetoes": [
        "帕 夏/迪 万/乌 里 玛（受 奥 斯 曼 苏 丹/迪 万/乌 里 玛/军 队/农 民/欧 洲 列 强 约束，非 绝对 独 断）",
        "迪 万/乌 里 玛/显 贵/包 税 人（不 合 作/辞 职/反 对）",
        "欧 洲 顾 问/列 强（解 聘/外 交 压 力/封 锁/竞 争）",
        "农 民/士 兵/工 人/妇 女（逃 匿/逃 兵/抗 税/怠 工/起 义）"
      ]
    },
    "ruling_coalition": [
      "穆 罕 默 德·阿 里 帕 夏（Muhammad Ali）—帕 夏/迪 万/军 队（1805 被 苏 丹 承 认）",
      "迪 万/乌 里 玛/埃 及 显 贵/包 税 人/科 普 特 书 吏—税 收/文 书/宗教/调解",
      "欧 洲 顾 问/军 官/技 师/商 人—军 制/工 厂/舰 队/财 政 技 术",
      "埃 及 农 民/士 兵/工 人/妇 女—谷 物/长 绒 棉/兵 役/劳 役"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.egyptma.ali_order"
    ],
    "initial_current_refs": [
      "current.egyptma.ali_pasha_centralization",
      "current.egyptma.cotton_conscription_order"
    ],
    "in_force_policies": [
      "clause.egyptma.nizam_conscription_factory"
    ],
    "actor_refs": [
      "actor.egyptma.ali_court",
      "actor.egyptma.diwan_ulama_notables",
      "actor.egyptma.european_advisors",
      "actor.egyptma.fallahin_workers_soldiers"
    ],
    "entry_card": {
      "who_rules": "1805 穆罕默德·阿里 帕夏；帕夏/迪万/军官/乌里玛/欧洲 顾问 共 治",
      "promise": "帕夏 以 奥斯曼 苏丹 承认/保 护/军 功/税 制 改 革/欧洲 技术 换 迪万/乌里玛 支持/农民 兵役/租 税/欧洲 顾问 合作",
      "who_waits_for_failure": "埃及 农民（fallahin）/士兵/工人/妇女/下层 乌里玛/科普特 人/马穆鲁克 残 部",
      "debts": [
        "帕 夏 对 军 队/迪 万/乌 里 玛/欧 洲 顾 问 的 军 饷/任 命/特 权/报 酬 承 诺；依 赖 农 民 租 税/长 绒 棉/兵 役"
      ],
      "bottlenecks": [
        "尼 罗 河 季 风/洪 涝 不 稳；长 绒 棉/谷 物 依 赖 灌 溉/劳 力",
        "帕 夏 依 赖 迪 万/乌 里 玛/农 民/欧 洲 顾 问 合 作；逃 兵/逃 匿/列 强 干 涉 风 险"
      ],
      "undercurrents": [
        "1805 穆 罕 默 德·阿 里 掌 权/尼 扎 姆 新 制（传统/争议）"
      ],
      "paths": [
        "帕 夏—迪 万/乌 里 玛—军 队/欧 洲 顾 问—农 民/工 人/士 兵：以 税 制/长 绒 棉/征 兵/工 厂 互 赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B5；开罗（Qāhira）/亚历山大里亚（al-Iskandariyya）—尼罗河 三角洲/上埃及）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1805—约 1848（穆罕默德·阿里 帕夏；后起 提普? 否—1882 英占/1919/1952）",
    "visibility": "public",
    "composite_note": "1805 掌 权/尼 扎 姆 新 制 主 线 有 文 书/后 起 史 家/研究 据；具 体 人 口/产 出/税 额 为 复合。",
    "evidence": [
      {
        "id": "ev.egyptma.seat.1805",
        "statement": "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
        "evidence_status": "debated",
        "source_refs": [
          "Marsot 1984",
          "Fahmy 1997"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.egyptma.1805",
        "note": "掌 权 年代（1805）/奥斯曼 苏丹 承认 细节/马穆鲁克 消灭 年代（1811）/改 革 程度 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1805 穆罕默德·阿里 掌 权 主线 可 据 文 书/后 起 史 家/研 究；细节 为 复合",
      "attested_part": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W8 同批席位。1805 穆罕默德·阿里 掌 埃及；不写 1882/1919/1952 已到；避免 现代 之 父/唯一 现代 化/专 制—进 步 单 线。"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.muhammad-ali-egypt",
    "names": {
      "endonym": "Misr / Eyālet-i Mısır（埃及 行省；穆罕默德·阿里 帕夏 1805）",
      "exonyms": [
        "穆罕默德·阿里 埃及"
      ],
      "period": "1805—约 1848（本席 当前；穆罕默德·阿里 帕夏）；后起 1882 英占/1919/1952"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1805 穆罕默德·阿里 掌 权 主线 可 据 文 书/后 起 史 家/研 究；细节 为 复合",
      "attested_part": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.egyptma.egyptma_1805",
      "fact.egyptma.cotton_monopoly",
      "fact.egyptma.diwan_ulama_order"
    ],
    "relation_instances": [
      "relation.egyptma.diwan_revenue_land",
      "relation.egyptma.conscript_cotton_labor"
    ],
    "tradition_refs": [
      "tradition.egyptma.ottoman_sunni_ulama",
      "tradition.egyptma.fallahin_coptic_custom"
    ],
    "actor_refs": [
      "actor.egyptma.ali_court",
      "actor.egyptma.diwan_ulama_notables",
      "actor.egyptma.european_advisors",
      "actor.egyptma.fallahin_workers_soldiers"
    ],
    "institution_refs": [
      "institution.egyptma.ali_central_diwan",
      "institution.egyptma.military_factory_estate"
    ],
    "internal_differences": [
      "帕 夏/军 队/迪 万 上层/欧 洲 顾 问 与 埃 及 农 民/士 兵/工 人/妇 女 权力/负 担 不同",
      "地 区/阶 层/宗 教 差异：开 罗/亚 历 山 大 里 亚/尼 罗 河 村 社；乌 里 玛/科 普 特/犹 太/欧 洲 顾 问；马 穆 鲁 克 残 部"
    ],
    "conflicts": [
      "帕 夏/迪 万/包 税 人 vs 农 民/村 社（租 税/长 绒 棉/兵 役）；帕 夏 vs 马 穆 鲁 克/乌 里 玛/奥 斯 曼/英 国；欧 洲 顾 问 vs 帕 夏/本 地 精 英"
    ],
    "external_links": [
      "奥 斯 曼 苏 丹/英 国/法 国/马 穆 鲁 克 残 部/苏 丹（后起）/俄 国/希 腊 独 立（后起）"
    ],
    "succession_graph": [
      {
        "from": "奥 斯 曼 埃 及 行 省/马 穆 鲁 克 包 税 与 军 事 势 力/法 国 远 征 1798—1801 遗 产",
        "to": "seat.west-asia-north-africa.muhammad-ali-egypt",
        "type": "穆 罕 默 德·阿 里 被 承 认 为 帕 夏",
        "year": 1805,
        "note": "1805 穆 罕 默 德·阿 里 掌 埃 及（传统/争议）；后 起 1882 英占/1919/1952"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.muhammad-ali-egypt"
    ],
    "currents_by_era": [
      {
        "era": "B5",
        "year_start": 1805,
        "year_end": 1848,
        "current_ref": "current.egyptma.ali_pasha_centralization",
        "note": "穆 罕 默 德·阿 里 帕 夏/尼 扎 姆 新 制 初 立；入口 active"
      }
    ],
    "sources": [
      {
        "label": "Afaf Lutfi Al-Sayyid Marsot, Egypt in the Reign of Muhammad Ali (Cambridge University Press, 1984)",
        "note": "穆罕默德·阿里/改革/土地/税制"
      },
      {
        "label": "Khaled Fahmy, All the Pasha's Men: Mehmed Ali, His Army and the Making of Modern Egypt (Cambridge University Press, 1997)",
        "note": "军队/征兵/士兵/国家建设"
      },
      {
        "label": "Ehud R. Toledano, State and Society in Mid-Nineteenth-Century Egypt (Cambridge University Press, 1990)",
        "note": "19c 埃及 国家/社会/农民/精英"
      },
      {
        "label": "Roger Owen, The Middle East in the World Economy 1800–1914 (Methuen, 1981)",
        "note": "埃及/中东 经济/长绒棉/国营贸易"
      },
      {
        "label": "Albert Hourani, A History of the Arab Peoples (Faber & Faber, 1991)",
        "note": "阿拉伯 通史/奥斯曼 埃及/改革"
      }
    ],
    "evidence": [
      {
        "id": "ev.egyptma.dossier.1805",
        "statement": "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
        "evidence_status": "debated",
        "source_refs": [
          "Marsot 1984",
          "Fahmy 1997",
          "Toledano 1990"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.egyptma.1805",
        "note": "掌 权 年代（1805）/奥斯曼 苏丹 承认 细节/马穆鲁克 消灭 年代（1811）/改 革 程度 有 争议"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "帕 夏 文 书/迪 万 书 吏/欧 洲 观 察 者/后 起 埃 及/欧 洲 史 学",
        "perspective": "穆 罕 默 德·阿 里 现 代 化/民 族 国 家/欧 洲 技 术 叙 事",
        "note": "文书/上层/欧洲 观察者 书写；需 与 研究 对读。"
      }
    ],
    "silences": [
      {
        "who": "埃 及 农 民/被 征 士 兵/工 人/妇 女/下 层 乌 里 玛/科 普 特 人",
        "what": "其 租 税/长 绒 棉/兵 役/劳 役/家 庭/身 体/逃 匿/抵 抗",
        "why": "文书 多 由 帕夏/上层/欧洲 观察者 书写；下层 少 记录",
        "evidence_status": "inferred",
        "recorded_by": [
          "帕 夏/迪 万 文 书/欧 洲 观 察 者",
          "现 代 埃 及 史/社 会 史 研究"
        ],
        "perspective": "不 能 把 农 民/士 兵/工 人/妇 女 当 同 质/被 动/现 代 化 受 益 者 单 一。"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包以文书/观察者/研究间接勾勒，不假造其声音。",
    "counterfactual_marks": [
      "若 1805 穆 罕 默 德·阿 里 未 掌 权/未 推 新 制，埃 及 走 向 可 能 不 同"
    ],
    "must_not_collapse": [
      "不 写 1882/1919/1952 已 到；不 写 现代 之 父/唯一 现代 化/专 制—进 步 单 线/农 民=被 动/绝 对 独 断。"
    ],
    "key_debates": [
      "掌 权 年 代（1805）/马 穆 鲁 克 消灭 年代（1811）/改 革 程 度/现 代 化 评 价 有 争 议"
    ],
    "sensitivity_notes": [
      [
        "农 民/士 兵/工 人/妇 女：不 美 化/不 写 现 代 化 受 益 者 单 一；写 兵 役/长 绒 棉 重 负/逃 兵/抵 抗",
        "宗 教/欧 洲 顾 问：不 写 伊 斯 兰=障 碍/乌 里 玛=铁 板 反 动/欧 洲=恩 赐；写 合 作/张 力"
      ]
    ],
    "avoid_list": [
      "1882 英 占/1919/1952 已 发 生；现代 之 父/唯一 现 代 化/专 制—进 步 单 线/绝 对 独 断/封 建 停 滞"
    ],
    "notes": "只 覆盖 1805 入口；后 起 1882/1919/1952 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.egyptma.ali_court",
        "name": "穆罕默德·阿里 帕夏（Muhammad Ali）—帕夏/迪万/阿尔巴尼亚—奥斯曼 军官/王廷（1805）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "identity": "穆罕默德·阿里 帕夏/迪万/阿尔巴尼亚—奥斯曼 军官；1805 被 苏丹 承认",
          "org": "帕夏/迪万/军队/包税人/欧洲 顾问"
        },
        "resources": [
          "帕夏 权 威/军队/土 地 税 收/长 绒 棉/工厂/舰 队/欧洲 顾问"
        ],
        "organization": {
          "type": "帕夏/迪万/军队/包税人/欧洲 顾问",
          "reach": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "note": "非 现代 国家；帕夏 依赖 军队/迪万/乌里玛/包税人/欧洲 顾问"
        },
        "channels": [
          "帕夏 令/迪万/军 队/税 制/征 兵/土地 赐 封/欧洲 顾 问 任 用"
        ],
        "exit_options": [
          "被 苏丹 撤 换/战 败/被 刺/继 承 斗 争"
        ],
        "venues": [
          "venue.egyptma.cairo_citadel"
        ],
        "demands": [
          "迪万/乌里玛 支持；军队 军 饷/土地；欧洲 顾问 合作；农民 兵 役/租 税"
        ],
        "red_lines": [
          "迪万/乌里玛 公开 反 对/军队 哗 变/农民 大 规 模 起 义/马穆鲁克 复 起"
        ],
        "posture": "以 军队/迪万/土地 税 制/长绒棉/工厂 舰队/欧洲 技术 建 强 权；受 奥斯曼/乌里玛/农民/欧洲 列 强 约 束",
        "alliances": [
          "迪万/埃及 显贵/乌里玛",
          "欧洲 顾问/军官"
        ],
        "rivals": [
          "马穆鲁克 残 部/奥斯曼 苏丹/英国/法国"
        ],
        "evidence": [
          {
            "id": "ev.actor.egyptma.1",
            "statement": "穆罕默德·阿里 帕夏/迪万/阿尔巴尼亚—奥斯曼 军官；1805 被 苏丹 承认",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不 作 单 一 本 质；见 内容 与 注释。"
      },
      {
        "id": "actor.egyptma.diwan_ulama_notables",
        "name": "迪万/埃及 显贵/乌里玛/包 税人/商人/科普特 书 吏",
        "archetype": "idea_knowledge_actor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "identity": "迪万/埃及 显贵/乌里玛/包 税人/商 人/科普特 书 吏；宗教/税 收/文 书/调解",
          "org": "迪万/乌里玛/包 税 人 网 络/科普特 书 吏/商人 行 会"
        },
        "resources": [
          "宗 教 权 威/文 书/税 收 知 识/地 方 人 脉/商业"
        ],
        "organization": {
          "type": "迪万/乌里玛/包 税 人 网 络/科普特 书 吏/商人 行 会",
          "reach": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "note": "非 现代 国家；帕夏 依赖 军队/迪万/乌里玛/包税人/欧洲 顾问"
        },
        "channels": [
          "迪万 会 议/教 法 判 决/请 愿/税 收 协 商/包 税 合 同"
        ],
        "exit_options": [
          "被 帕夏 削 权/被 撤 职/联 合 反 对"
        ],
        "venues": [
          "venue.egyptma.cairo_citadel"
        ],
        "demands": [
          "帕夏 的 尊 重/任 命/税 收 份 额/宗教 空 间"
        ],
        "red_lines": [
          "帕夏 完 全 削 夺 其 权/没 收 宗 教 地 产/取 缔 乌 里 玛"
        ],
        "posture": "以 宗教/文 书/税 收/调 解 为 帕夏 服 务/谈 判；换 尊 重/份 额；与 帕夏 合 作/张 力",
        "alliances": [
          "帕夏/迪万"
        ],
        "rivals": [
          "欧洲 顾问/军 官/其 他 包 税 人"
        ],
        "evidence": [
          {
            "id": "ev.actor.egyptma.2",
            "statement": "迪万/埃及 显贵/乌里玛/包 税人/商 人/科普特 书 吏；宗教/税 收/文 书/调解",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不 作 单 一 本 质；见 内容 与 注释。"
      },
      {
        "id": "actor.egyptma.european_advisors",
        "name": "欧洲 顾问/军 官/工 程 师/商 人/医 生（法/英/意 等）—军事/技术/财政 改 革",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "identity": "欧洲 顾问/军官/工程师/商人/医生；军 制/工 厂/舰 队/财 政/医 疗 技 术",
          "org": "欧洲 顾问 网 络/外 国 商 人/技 师/工 厂 与 船 厂"
        },
        "resources": [
          "军 事/工 程/造 船/财 政/医 学 技 术/外 交/商 业"
        ],
        "organization": {
          "type": "欧洲 顾问 网 络/外 国 商 人/技 师/工 厂 与 船 厂",
          "reach": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "note": "非 现代 国家；帕夏 依赖 军队/迪万/乌里玛/包税人/欧洲 顾问"
        },
        "channels": [
          "顾 问/技 师/军 官 聘 用/外 交/军 火 采 购/商 业 合 同"
        ],
        "exit_options": [
          "被 解 聘/改 投 他 国/外 交 冲 突"
        ],
        "venues": [
          "venue.egyptma.cairo_citadel"
        ],
        "demands": [
          "帕夏 的 聘 用/报 酬/特 权/军 事 合 作"
        ],
        "red_lines": [
          "帕夏 拒 用 技 术/失 信/外 交 对 抗"
        ],
        "posture": "以 技术/军 事/商 业 为 帕夏 服 务 换 报 酬/影 响 力；本 国 利 益 为 先；与 帕夏 合 作/竞 争",
        "alliances": [
          "帕夏/迪万（部分）"
        ],
        "rivals": [
          "英国/法国/俄 国 外 交/乌 里 玛/其 他 顾问"
        ],
        "evidence": [
          {
            "id": "ev.actor.egyptma.3",
            "statement": "欧洲 顾问/军官/工程师/商人/医生；军 制/工 厂/舰 队/财 政/医 疗 技 术",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不 作 单 一 本 质；见 内容 与 注释。"
      },
      {
        "id": "actor.egyptma.fallahin_workers_soldiers",
        "name": "埃及 农民（fallahin）/被 征 士兵/工厂 工人/织 工/妇女/下层",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "identity": "埃及 农民/士兵/工人/织工/妇女/下层；长绒棉/谷物/兵役/劳役/工厂 劳动",
          "org": "村 社/家 族/迪万 征 调/军 队/工 厂"
        },
        "resources": [
          "谷 物/长 绒 棉/劳 力/地 方 知识/技 艺/身 体"
        ],
        "organization": {
          "type": "村 社/家 族/迪万 征 调/军 队/工 厂",
          "reach": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "note": "非 现代 国家；帕夏 依赖 军队/迪万/乌里玛/包税人/欧洲 顾问"
        },
        "channels": [
          "交 租 税/服 兵 役/劳 役/逃 匿/逃 兵/请 愿/起 义"
        ],
        "exit_options": [
          "逃 匿/逃 兵/迁 徙/改 行/被 征 调（限 制）"
        ],
        "venues": [
          "venue.egyptma.cairo_citadel"
        ],
        "demands": [
          "帕夏/村 社 上 层 的 保 护/减 税/水 利/不 加 派"
        ],
        "red_lines": [
          "过 重 租 税/强 征/长 期 兵 役/夺 地"
        ],
        "posture": "以 村 社/家 族 组 织 生 产；向 帕夏/税 吏/包 税 人 纳 租 税/兵 役/劳 役；遇 重 压 逃 匿/逃 兵/起 义",
        "alliances": [
          "村 社/家 族（互 助）"
        ],
        "rivals": [
          "帕夏 税 吏/包 税 人/军 官/欧 洲 顾问"
        ],
        "evidence": [
          {
            "id": "ev.actor.egyptma.4",
            "statement": "埃及 农民/士兵/工人/织工/妇女/下层；长绒棉/谷物/兵役/劳役/工厂 劳动",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不 作 单 一 本 质；见 内容 与 注释。"
      }
    ],
    "relations": [
      {
        "id": "relation.egyptma.diwan_revenue_land",
        "region_id": "OZ-06",
        "sector": "帕夏/迪万/包 税 人—村 社/农 民—土地/租 税/兵 役（1805）",
        "type": "帕夏/包税人—村社/农民—租税/兵役",
        "fields": {
          "possession_control": "王田/包税/赐封/国营农场",
          "labor_coercion_consent": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "surplus_extraction": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "帕夏 以 奥斯曼 苏丹 承认/军功/迪万/乌里玛/新军/工厂 得 正当性；农民 抗税/逃兵/逃匿；顾问 争议/乌里玛 不满/马穆鲁克 残部"
        },
        "terms": [
          "村社/农民：谷物/长绒棉/租税/兵役/劳役；帕夏/迪万：保护/水利/部分 减 税/秩 序"
        ],
        "predominance": {
          "status": "穆罕默德·阿里 帕夏—迪万/军官/包税人/乌里玛—农民/士兵/工人",
          "basis": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "nizam_revenue_piastres",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.egyptma.egyptma_1805"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "农民 抗税/逃兵/逃匿；顾问 争议/乌里玛 不满/马穆鲁克 残部"
        ],
        "recent_changes": [
          "1805 入口 变化"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "notes": "不写 现代 化=单 一 进 步/帕夏=现代 之 父；写 兵役/棉 花 重 负/差 异/抵 抗"
      },
      {
        "id": "relation.egyptma.conscript_cotton_labor",
        "region_id": "OZ-06",
        "sector": "帕夏/军 官/工 厂 主—农 民/工 人/士 兵—长 绒 棉/兵 役/工 厂/舰 队 劳 役（1805）",
        "type": "帕夏—农民/工人/士兵—征兵/棉花/工厂劳役",
        "fields": {
          "possession_control": "王田/包税/赐封/国营农场",
          "labor_coercion_consent": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "surplus_extraction": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "帕夏 以 奥斯曼 苏丹 承认/军功/迪万/乌里玛/新军/工厂 得 正当性；农民 抗税/逃兵/逃匿；顾问 争议/乌里玛 不满/马穆鲁克 残部"
        },
        "terms": [
          "农民/工人/士兵：长绒棉/兵役/工厂 劳动/服役；帕夏/国家：军饷/工 资/保 护/现代 技 术"
        ],
        "predominance": {
          "status": "穆罕默德·阿里 帕夏—迪万/军官/包税人/乌里玛—农民/士兵/工人",
          "basis": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "nizam_revenue_piastres",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.egyptma.egyptma_1805"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "农民 抗税/逃兵/逃匿；顾问 争议/乌里玛 不满/马穆鲁克 残部"
        ],
        "recent_changes": [
          "1805 入口 变化"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "notes": "不写 帕夏=英 雄/暴 君 单 一；写 强 征/逃 兵/死 亡/能 动"
      }
    ],
    "institutions": [
      {
        "id": "institution.egyptma.ali_central_diwan",
        "type": "帕夏/迪万/欧洲 顾 问—军 队/土 地 税 制/征 兵/工 厂（1805 初 立）",
        "carrier": "穆罕默德·阿里/迪万/乌里玛/欧洲 顾问/军官",
        "rules": [
          "帕夏 以 迪万/军队/土地 税 制/征兵/欧洲 技术/工厂 舰队 治 理；需 迪万/乌里玛/农民/欧洲 顾问 配合"
        ],
        "resources": [
          "帕夏 权 威/军队/税 收/土地/文 书"
        ],
        "venue_refs": [
          "venue.egyptma.cairo_citadel"
        ],
        "creation_conditions": [
          "egyptma_ali_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.egyptma.1",
            "statement": "帕夏/迪万/欧洲 顾 问—军 队/土 地 税 制/征 兵/工 厂（1805 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "帕夏/军官/迪万 上层/乌里玛 上层/欧洲 顾问",
              "who_bears": "农民/士兵/工人/妇女/下层",
              "evidence": "Marsot 1984",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "帕夏/军官/迪万 上层/乌里玛 上层/欧洲 顾问",
              "who_bears": "农民/士兵/工人/妇女/下层",
              "evidence": "Marsot 1984",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后起 民族 国家/埃及 精英",
              "who_bears": "旧 马穆鲁克/包税人/下层 乌里玛",
              "evidence": "Marsot 1984",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/税 吏/包税人/军 官",
              "who_bears": "农民/工人/帕夏 国 库",
              "evidence": "Marsot 1984",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作 绝对 独断/现代 国家；帕夏 有 改革 也 有 压榨/兵役/掠夺"
      },
      {
        "id": "institution.egyptma.military_factory_estate",
        "type": "尼 扎 姆 新 军/工 厂/船 厂/长 绒 棉 国 营 与 包 税（1805 后 起）",
        "carrier": "帕夏/军官/欧洲 技师/包税人/农民/工人",
        "rules": [
          "帕夏 征 兵/征 长 绒 棉/办 工 厂 与 舰 队；农 民 兵 役/交 棉；工 人 受 雇/劳 役"
        ],
        "resources": [
          "帕夏 权 威/军队/税 收/土地/文 书"
        ],
        "venue_refs": [
          "venue.egyptma.alexandria_arsenal"
        ],
        "creation_conditions": [
          "egyptma_cotton_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.egyptma.2",
            "statement": "尼 扎 姆 新 军/工 厂/船 厂/长 绒 棉 国 营 与 包 税（1805 后 起）",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "帕夏/军官/迪万 上层/乌里玛 上层/欧洲 顾问",
              "who_bears": "农民/士兵/工人/妇女/下层",
              "evidence": "Marsot 1984",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "帕夏/军官/迪万 上层/乌里玛 上层/欧洲 顾问",
              "who_bears": "农民/士兵/工人/妇女/下层",
              "evidence": "Marsot 1984",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后起 民族 国家/埃及 精英",
              "who_bears": "旧 马穆鲁克/包税人/下层 乌里玛",
              "evidence": "Marsot 1984",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/税 吏/包税人/军 官",
              "who_bears": "农民/工人/帕夏 国 库",
              "evidence": "Marsot 1984",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不写 现代 化=单 一 进 步；写 强 征/逃 兵/工人 死 亡/能 动"
      }
    ],
    "venues": [
      {
        "id": "venue.egyptma.cairo_citadel",
        "name": "开 罗 城 堡/帕 夏 宫 廷/迪 万 会 议（1805 初 立）",
        "who_enters": [
          "帕夏/王族/迪万 显贵/乌里玛/军 官/欧洲 顾问/使 节"
        ],
        "procedure": [
          "迪万 会 议/帕夏 令/土地 税 制/征 兵/宗教 协商/外 交"
        ],
        "veto_points": [
          "迪万/乌里玛 反对/军队 哗变/马穆鲁克 残部/农民 起义"
        ],
        "scope": "埃及/开罗；1805 初 立；苏丹 扩张 后起",
        "records_leakage": {
          "records": "奥斯曼—埃及 文 书/欧洲 观察 者/后起 史家/研究",
          "leakage": "多 由 帕夏/迪万/上层 书 写；农民/工人/士兵/妇女 少 记录"
        },
        "active_when": [
          "egyptma_ali_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.egyptma.1",
            "statement": "开 罗 城 堡/帕 夏 宫 廷/迪 万 会 议（1805 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不写 帕夏=绝 对 独 断；受 奥斯曼/乌里玛/农民/欧洲 约束"
      },
      {
        "id": "venue.egyptma.alexandria_arsenal",
        "name": "亚 历 山 大 里 亚 船 厂/军 港/工 厂/欧洲 技 师 工 场（1805 后 起）",
        "who_enters": [
          "帕夏/军 官/欧洲 顾 问/技 师/工 人/商 人/船 长"
        ],
        "procedure": [
          "造 船/军 工/征 兵/工 资/技 术 传 授/贸 易"
        ],
        "veto_points": [
          "工 人 逃 匿/怠 工/英 国 封 锁/欧 洲 技 师 解 聘"
        ],
        "scope": "亚历山大里亚/尼罗河 口；1805 后 起",
        "records_leakage": {
          "records": "欧洲 观察 者/工厂 文 书（部分）/后起 研究",
          "leakage": "多 由 帕夏/欧洲 顾问/上层 书 写；工人/农民/妇女 少 记录"
        },
        "active_when": [
          "egyptma_cotton_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.egyptma.2",
            "statement": "亚 历 山 大 里 亚 船 厂/军 港/工 厂/欧洲 技 师 工 场（1805 后 起）",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "notes": "不写 欧洲 技术=恩 赐 单 一；工人 有 受 雇/劳 役/抵 抗"
      }
    ],
    "traditions": [
      {
        "id": "tradition.egyptma.ottoman_sunni_ulama",
        "local_name": "Islām–Sunnī–ʿulamāʾ（奥 斯 曼 逊 尼 伊 斯 兰/乌 里 玛/苏 菲）",
        "category": "religion",
        "provenance": {
          "period": "约 10—19c（奥 斯 曼 埃 及 逊 尼 伊 斯 兰；1805 前后）",
          "era_band": "B5",
          "year_start": 1000,
          "year_end": 1900,
          "region": "OZ-06（开罗（Qāhira）/亚历山大里亚（al-Iskandariyya）—尼罗河 三角洲/上埃及）"
        },
        "texts": {
          "oral": [
            "古 兰 经 诵 读/主 麻 讲 道/苏 菲 赞 念/口 传"
          ],
          "written": [
            "古 兰 经/圣 训/教 法 文 献/乌 里 玛 著 作/法 特 瓦/文 书"
          ]
        },
        "symbols": [
          "清 真 寺/古 兰 经/教 法/苏 菲 道 堂/开 斋 节"
        ],
        "concepts": [
          "tawḥīd/沙 里 亚/乌 里 玛/苏 菲/奥 斯 曼 苏 丹"
        ],
        "carriers": [
          "乌 里 玛/穆 夫 提/教 师/苏 菲 教 团/信 众/帕 夏"
        ],
        "institutions": [
          "institution.egyptma.ali_central_diwan",
          "institution.egyptma.military_factory_estate"
        ],
        "status": {
          "state": "奥 斯 曼/帕 夏 认可 的 主 导 宗 教 传 统（1805；与 科 普 特/犹 太/苏 菲 差 异 并 存）",
          "evidence": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "reinterpretation_evidence": [
          [
            "穆 罕 默 德·阿 里 帕 夏 以 奥 斯 曼 苏 丹 承 认/乌 里 玛 支 持/伊 斯 兰 正 统 与 欧 洲 技 术 并 用"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Marsot 1984"
        ],
        "linked_currents": [
          "current.egyptma.ali_pasha_centralization",
          "current.egyptma.cotton_conscription_order"
        ],
        "misreadings": [
          "“伊 斯 兰=现 代 化 障 碍/乌 里 玛=铁 板 反 动”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "path": "奥斯曼 埃及/马穆鲁克 → 1805 穆罕默德·阿里 帕夏 → 1882 英占/1919/1952 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.muhammad-ali-egypt"
          ],
          "year_window": [
            1805
          ]
        },
        "notes": "不写 伊 斯 兰=现 代 化 阻 碍/单 一；乌 里 玛 有 合 作/张 力/差异"
      },
      {
        "id": "tradition.egyptma.fallahin_coptic_custom",
        "local_name": "Fellāḥīn–Qibṭ–ʿurf（埃 及 农 民/科 普 特/村 社 惯 行）",
        "category": "custom",
        "provenance": {
          "period": "长 期（埃 及 农 民/村 社/科 普 特 惯 行；1805 前后）",
          "era_band": "B5",
          "year_start": 1000,
          "year_end": 1900,
          "region": "OZ-06（开罗（Qāhira）/亚历山大里亚（al-Iskandariyya）—尼罗河 三角洲/上埃及）"
        },
        "texts": {
          "oral": [
            "村 社 口 传/祖 先 记 忆/农 事 经 验/科 普 特 礼 仪"
          ],
          "written": [
            "科 普 特 教 会 文 书/村 社 账 目（部分 后 起）/研 究"
          ]
        },
        "symbols": [
          "尼 罗 河/渠 道/村 社/家 族/科 普 特 十 字"
        ],
        "concepts": [
          "村 社 互 助/尼 罗 河 水 利/家 族 荣 誉/科 普 特 信 仰"
        ],
        "carriers": [
          "村 社 长 者/农 民/科 普 特 神 父/书 吏/妇 女"
        ],
        "institutions": [
          "institution.egyptma.ali_central_diwan",
          "institution.egyptma.military_factory_estate"
        ],
        "status": {
          "state": "村 社/家 族 主 导（1805；与 伊 斯 兰/官 方 税 制 并 存）",
          "evidence": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "reinterpretation_evidence": [
          [
            "帕 夏 税 制/征 兵 改 变 村 社；农 民 逃 匿/逃 兵/调 适"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Marsot 1984"
        ],
        "linked_currents": [
          "current.egyptma.ali_pasha_centralization",
          "current.egyptma.cotton_conscription_order"
        ],
        "misreadings": [
          "“农 民=被 动/落 后/现 代 化 受 益 者 单 一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "path": "奥斯曼 埃及/马穆鲁克 → 1805 穆罕默德·阿里 帕夏 → 1882 英占/1919/1952 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.muhammad-ali-egypt"
          ],
          "year_window": [
            1805
          ]
        },
        "notes": "不写 农 民=被动/落 后；写 兵役/棉 花 重 负/差 异/抵 抗/能 动"
      }
    ],
    "currents": [
      {
        "id": "current.egyptma.ali_pasha_centralization",
        "context": {
          "region": "OZ-06",
          "era": "B5",
          "year": 1805,
          "band_id": "B5",
          "seat": "seat.west-asia-north-africa.muhammad-ali-egypt",
          "society": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "conditions": [
            "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
            "穆罕默德·阿里 帕夏—迪万/军官/包税人/乌里玛—农民/士兵/工人"
          ],
          "carriers": [
            "穆 罕 默 德·阿 里 帕 夏/迪 万/军 官/王 廷"
          ]
        },
        "local_name": "Niẓām–Muhammad ʿAlī（穆 罕 默 德·阿 里 帕 夏 强 权 与 新 制 秩 序）",
        "gloss": "1805 穆 罕 默 德·阿 里 掌 埃 及：以 迪 万/军 队/土 地 税 制/征 兵/欧 洲 顾 问/工 厂 舰 队 建 强 权",
        "claims": {
          "authority": "帕夏 以 迪万/军队/土地税制/欧洲顾问 治 埃及；受 奥斯曼/乌里玛/农民/英国 约束",
          "obligation": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "wealth_labor": "尼罗河 灌溉/长绒棉/谷物；征兵/工厂/舰队/国营贸易/垄断；欧洲 顾问/贷款",
          "family_gender": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "sacred_ritual": "逊尼 伊斯兰/乌里玛/苏菲；科普特/犹太/希腊 商人；欧洲 技术/科学",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.egyptma.ottoman_sunni_ulama",
            "tradition.egyptma.fallahin_coptic_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Marsot 1984 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.egyptma.egyptma_1805"
          ]
        },
        "linked_traditions": [
          "tradition.egyptma.ottoman_sunni_ulama",
          "tradition.egyptma.fallahin_coptic_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "穆 罕 默 德·阿 里 帕 夏/迪 万/军 官/王 廷"
        ],
        "organizations": [
          "穆 罕 默 德·阿 里 帕 夏/迪 万/军 官/王 廷"
        ],
        "institutions": [
          "institution.egyptma.ali_central_diwan",
          "institution.egyptma.military_factory_estate"
        ],
        "channels": [
          "Niẓām–Muhammad ʿAlī（穆 罕 默 德·阿 里 帕 夏 强 权 与 新 制 秩 序）"
        ],
        "patrons": [
          "帕 夏/迪 万 上 层"
        ],
        "actions": [
          "掌 权/迪 万/军 队/土地 税 制/征 兵/欧 洲 顾 问/工 厂/舰 队/苏 丹 扩 张"
        ],
        "texts_slogans": [
          "Niẓām Jadīd（新 制）/帕 夏 称 号"
        ],
        "stance_to": {
          "relation": "帕夏/迪万—农民/包税人：保护/税 制 改 革 换 兵 役/租 税/顺 从",
          "goal": "以 军队/土地 税 制/长绒棉/工厂 舰队 建 帕夏 强 权",
          "policy": "支持 在行 帕夏 惯 例；支持 入口 尼罗河 灌溉/长绒棉 工程"
        },
        "allies": [
          "迪 万/埃 及 显 贵/乌 里 玛",
          "欧 洲 顾 问/军 官"
        ],
        "opponents": [
          "马 穆 鲁 克 残 部/奥 斯 曼 苏 丹/英 国/法 国"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "王 族/军 官/迪 万/欧 洲 顾 问/乌 里 玛 派 系"
        ],
        "recent_evidence": [
          "文 书/后 起 史 家/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1805 穆罕默德·阿里 掌 埃及/迪万—军队—农民 秩序"
        ],
        "status": {
          "state": "organized（1805；入口 当前）",
          "evidence": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "sources": [
          "Marsot 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "path": "奥斯曼 埃及/马穆鲁克 → 1805 穆罕默德·阿里 帕夏 → 1882 英占/1919/1952 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.muhammad-ali-egypt"
          ],
          "year_window": [
            1805
          ]
        },
        "notes": "不写 现代 埃 及 之 父/唯一 现 代 化；改革 与 压 榨/兵 役 并 存"
      },
      {
        "id": "current.egyptma.cotton_conscription_order",
        "context": {
          "region": "OZ-06",
          "era": "B5",
          "year": 1805,
          "band_id": "B5",
          "seat": "seat.west-asia-north-africa.muhammad-ali-egypt",
          "society": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "conditions": [
            "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
            "穆罕默德·阿里 帕夏—迪万/军官/包税人/乌里玛—农民/士兵/工人"
          ],
          "carriers": [
            "埃 及 农 民/被 征 士 兵/工 厂 工 人/妇 女/村 社"
          ]
        },
        "local_name": "Qutn–Jaysh–Fallāḥīn（长 绒 棉/征 兵/农 民 秩 序）",
        "gloss": "帕 夏/国 家 以 长 绒 棉/征 兵/工 厂 舰 队 劳 役 动 员 农 民/工 人/士 兵；农 民 以 逃 匿/逃 兵/调 适 应 对",
        "claims": {
          "authority": "帕夏 以 迪万/军队/土地税制/欧洲顾问 治 埃及；受 奥斯曼/乌里玛/农民/英国 约束",
          "obligation": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "wealth_labor": "尼罗河 灌溉/长绒棉/谷物；征兵/工厂/舰队/国营贸易/垄断；欧洲 顾问/贷款",
          "family_gender": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "sacred_ritual": "逊尼 伊斯兰/乌里玛/苏菲；科普特/犹太/希腊 商人；欧洲 技术/科学",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.egyptma.ottoman_sunni_ulama",
            "tradition.egyptma.fallahin_coptic_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Marsot 1984 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.egyptma.egyptma_1805"
          ]
        },
        "linked_traditions": [
          "tradition.egyptma.ottoman_sunni_ulama",
          "tradition.egyptma.fallahin_coptic_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "埃 及 农 民/被 征 士 兵/工 厂 工 人/妇 女/村 社"
        ],
        "organizations": [
          "埃 及 农 民/被 征 士 兵/工 厂 工 人/妇 女/村 社"
        ],
        "institutions": [
          "institution.egyptma.ali_central_diwan",
          "institution.egyptma.military_factory_estate"
        ],
        "channels": [
          "Qutn–Jaysh–Fallāḥīn（长 绒 棉/征 兵/农 民 秩 序）"
        ],
        "patrons": [
          "帕 夏/国 家/军 官/欧 洲 顾 问"
        ],
        "actions": [
          "长 绒 棉/灌 溉/征 兵/兵 役/工 厂/舰 队/逃 兵/逃 匿"
        ],
        "texts_slogans": [
          "长 绒 棉/bale/征 兵 令"
        ],
        "stance_to": {
          "relation": "帕夏/迪万—农民/包税人：保护/税 制 改 革 换 兵 役/租 税/顺 从",
          "goal": "以 军队/土地 税 制/长绒棉/工厂 舰队 建 帕夏 强 权",
          "policy": "支持 在行 帕夏 惯 例；支持 入口 尼罗河 灌溉/长绒棉 工程"
        },
        "allies": [
          "村 社/家 族/村 社 上 层"
        ],
        "opponents": [
          "帕 夏 税 吏/包 税 人/军 官/欧 洲 顾 问"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "农 民/工 人/士 兵/村 社 上 层 派 系"
        ],
        "recent_evidence": [
          "文 书/后 起 史 家/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1805 穆罕默德·阿里 掌 埃及/迪万—军队—农民 秩序"
        ],
        "status": {
          "state": "organized（1805；入口 当前）",
          "evidence": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "sources": [
          "Marsot 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "path": "奥斯曼 埃及/马穆鲁克 → 1805 穆罕默德·阿里 帕夏 → 1882 英占/1919/1952 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.muhammad-ali-egypt"
          ],
          "year_window": [
            1805
          ]
        },
        "notes": "不写 农 民=被 动/现 代 化 受 益 者 单 一；写 强 征/逃 兵/死 亡/能 动"
      },
      {
        "id": "current.egyptma.british_occupation_1882",
        "context": {
          "region": "OZ-06",
          "era": "B5",
          "year": 1805,
          "band_id": "B5",
          "seat": "seat.west-asia-north-africa.muhammad-ali-egypt",
          "society": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "conditions": [
            "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
            "穆罕默德·阿里 帕夏—迪万/军官/包税人/乌里玛—农民/士兵/工人"
          ],
          "carriers": [
            "英 国/英 国 军 队/埃 及 总 督/债 权 人"
          ]
        },
        "local_name": "英国 占 领 埃 及（1882 后 起/条 件 性）",
        "gloss": "1882 英国 占 领 埃 及/控 制 苏 伊 士 运 河 与 财 政；后 起/条 件 性；1805 未 发 生",
        "claims": {
          "authority": "帕夏 以 迪万/军队/土地税制/欧洲顾问 治 埃及；受 奥斯曼/乌里玛/农民/英国 约束",
          "obligation": "农民 耕种/长绒棉/兵役/劳役；工人 工厂/船厂；士兵 征兵",
          "wealth_labor": "尼罗河 灌溉/长绒棉/谷物；征兵/工厂/舰队/国营贸易/垄断；欧洲 顾问/贷款",
          "family_gender": "1805 埃及：帕夏/军官—迪万/乌里玛/包税人—欧洲顾问—农民/工人/士兵/妇女",
          "sacred_ritual": "逊尼 伊斯兰/乌里玛/苏菲；科普特/犹太/希腊 商人；欧洲 技术/科学",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.egyptma.ottoman_sunni_ulama",
            "tradition.egyptma.fallahin_coptic_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Marsot 1984 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.egyptma.egyptma_1805"
          ]
        },
        "linked_traditions": [
          "tradition.egyptma.ottoman_sunni_ulama",
          "tradition.egyptma.fallahin_coptic_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "英 国/英 国 军 队/埃 及 总 督/债 权 人"
        ],
        "organizations": [
          "英 国/英 国 军 队/埃 及 总 督/债 权 人"
        ],
        "institutions": [
          "institution.egyptma.ali_central_diwan",
          "institution.egyptma.military_factory_estate"
        ],
        "channels": [
          "英国 占 领 埃 及（1882 后 起/条 件 性）"
        ],
        "patrons": [
          "英 国/英 国 军 队/埃 及 总 督/债 权 人"
        ],
        "actions": [
          "1882 英国 占 领 埃 及/控 制 苏 伊 士 运 河 与 财 政；后 起/条 件 性；1805 未 发 生"
        ],
        "texts_slogans": [
          "英国 占 领 埃 及（1882 后 起/条 件 性）"
        ],
        "stance_to": {
          "relation": "帕夏/迪万—农民/包税人：保护/税 制 改 革 换 兵 役/租 税/顺 从",
          "goal": "以 军队/土地 税 制/长绒棉/工厂 舰队 建 帕夏 强 权",
          "policy": "支持 在行 帕夏 惯 例；支持 入口 尼罗河 灌溉/长绒棉 工程"
        },
        "allies": [],
        "opponents": [],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "王廷/地方/宗教 派系"
        ],
        "recent_evidence": [
          "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        ],
        "appears_if": [
          "egyptma_british_1882_conditions"
        ],
        "cannot_if": [],
        "status": {
          "state": "latent（后起/条件性）",
          "evidence": "奥斯曼—埃及 文 书/税 收 记 录（部分 后 起）/欧洲 观察 者/后起 史家/研究"
        },
        "sources": [
          "Marsot 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "尼罗河 三角洲/上 埃及/开罗/亚历山大里亚；1805 初 立；苏 丹 扩张 后起",
          "path": "奥斯曼 埃及/马穆鲁克 → 1805 穆罕默德·阿里 帕夏 → 1882 英占/1919/1952 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.muhammad-ali-egypt"
          ],
          "year_window": [
            1805
          ]
        },
        "notes": "latent；1805 不 写 1882 已 到/英 国 占 领 已 发 生；不 写 英 国=单 一 进 步"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.egyptma.uprising_1919_candidate",
        "local_name": "1919 埃 及 革 命/1952 革 命（后 起/条 件 性）",
        "gloss": "1919 埃 及 革 命/1952 军 官 自 由 运 动 与 共 和 国；后 起/条 件 性；1805 未 发 生",
        "carriers": [
          "埃 及 民 族 主 义 者/华 夫 脱 党/军 官/工 人/学 生"
        ],
        "conditions": [
          "1919/1952 后 起；1805 未 发 生"
        ],
        "appears_if": [
          "egyptma_1919_conditions"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "notes": "候 选 人（条 件 性 后 起）；1805 不 写 1919/1952 已 到；不 写 民 族=单 一"
      }
    ],
    "programs": [
      {
        "program_id": "program.egyptma.nizam_jadid_program",
        "emic_name": "Niẓām Jadīd（尼 扎 姆 新 制：军队/税 制/土地 改 革）",
        "gloss": "1805 以 帕 夏/迪 万/新 军/土 地 税 制/欧 洲 技 术 建 强 权",
        "source_current_refs": [
          "current.egyptma.ali_pasha_centralization",
          "current.egyptma.cotton_conscription_order"
        ],
        "tradition_refs": [
          "tradition.egyptma.ottoman_sunni_ulama",
          "tradition.egyptma.fallahin_coptic_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "帕 夏 初 立：需 军队/财 政/迪 万/乌 里 玛/欧 洲 技 术 以 巩 固 权 力",
        "claims": [
          "以 新 军/土 地 税 制/迪 万/欧 洲 技 术 建 强 权"
        ],
        "goals": [
          {
            "claim": "以 新 军/税 制/迪 万/土 地 登 记 建 帕 夏 强 权",
            "priority": "首要"
          }
        ],
        "means": [
          "新 军/征 兵/土 地 税 制/迪 万/欧 洲 顾 问/工 厂 舰 队"
        ],
        "timetable": "1805—1845；1882 英占/1919 革命/1952 革命/民族 国家 后起",
        "supporters": [
          "actor.egyptma.ali_court",
          "actor.egyptma.diwan_ulama_notables",
          "actor.egyptma.european_advisors"
        ],
        "bearers": [
          "actor.egyptma.ali_court"
        ],
        "organizations": [
          "穆罕默德·阿里 帕夏（Muhammad Ali）—帕夏/迪万/阿尔巴尼亚—奥斯曼 军官/王廷（1805）"
        ],
        "patrons": [
          "actor.egyptma.ali_court",
          "actor.egyptma.diwan_ulama_notables",
          "actor.egyptma.european_advisors"
        ],
        "beneficiaries": [
          "actor.egyptma.ali_court"
        ],
        "burden_bearers": [
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "opponents": [
          "马 穆 鲁 克 残 部/奥 斯 曼 苏 丹/英 国"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "G": [
            "goal_cluster.egyptma.ali_order"
          ],
          "P": [
            "policy.egyptma.nile_cotton_irrigation_works",
            "policy.egyptma.military_factory_monopoly"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.cotton_monopoly",
            "fact.egyptma.diwan_ulama_order"
          ],
          "cannot_if": [
            "无 1805 穆罕默德·阿里 掌 埃及/迪万—军队—农民 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.egyptma.1",
            "statement": "1805 以 帕 夏/迪 万/新 军/土 地 税 制/欧 洲 技 术 建 强 权",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1805—1845",
          "era_band": "B5",
          "year_start": 1805,
          "year_end": 1845,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "改 革 与 压 榨/兵 役 并 存；不 写 现代 之 父/唯一 现 代 化。"
      },
      {
        "program_id": "program.egyptma.cotton_conscription_program",
        "emic_name": "Qutn–Jaysh–Niẓām（长 绒 棉/征 兵/国 营 工 厂 秩 序）",
        "gloss": "以 长 绒 棉/灌 溉/国 营 贸 易/征 兵/工 厂 舰 队 劳 役 动 员 农 民/工 人 支 撑 军 政",
        "source_current_refs": [
          "current.egyptma.cotton_conscription_order",
          "current.egyptma.ali_pasha_centralization"
        ],
        "tradition_refs": [
          "tradition.egyptma.ottoman_sunni_ulama",
          "tradition.egyptma.fallahin_coptic_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "帕 夏 需 稳 定 财 政/军 队/长 绒 棉 出 口 以 支 撑 改 革/战 争",
        "claims": [
          "长 绒 棉/灌 溉/征 兵/工 厂 舰 队 为 帕 夏 强 权 基 础"
        ],
        "goals": [
          {
            "claim": "以 长 绒 棉/灌 溉/征 兵/工 厂 增 收 并 控 制 农 民 劳 力",
            "priority": "首要"
          }
        ],
        "means": [
          "长 绒 棉/灌 溉/国 营 贸 易/征 兵/工 厂/舰 队/欧 洲 技 师"
        ],
        "timetable": "1805—1845；1882 英占/1919 革命/1952 革命/民族 国家 后起",
        "supporters": [
          "actor.egyptma.ali_court",
          "actor.egyptma.european_advisors"
        ],
        "bearers": [
          "actor.egyptma.ali_court"
        ],
        "organizations": [
          "穆罕默德·阿里 帕夏（Muhammad Ali）—帕夏/迪万/阿尔巴尼亚—奥斯曼 军官/王廷（1805）"
        ],
        "patrons": [
          "actor.egyptma.ali_court",
          "actor.egyptma.european_advisors"
        ],
        "beneficiaries": [
          "actor.egyptma.ali_court"
        ],
        "burden_bearers": [
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "opponents": [],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.egyptma.diwan_revenue_land",
            "relation.egyptma.conscript_cotton_labor"
          ],
          "G": [
            "goal_cluster.egyptma.ali_order"
          ],
          "P": [
            "policy.egyptma.nile_cotton_irrigation_works",
            "policy.egyptma.military_factory_monopoly"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.cotton_monopoly",
            "fact.egyptma.diwan_ulama_order"
          ],
          "cannot_if": [
            "无 1805 穆罕默德·阿里 掌 埃及/迪万—军队—农民 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.egyptma.2",
            "statement": "以 长 绒 棉/灌 溉/国 营 贸 易/征 兵/工 厂 舰 队 劳 役 动 员 农 民/工 人 支 撑 军 政",
            "evidence_status": "debated",
            "source_refs": [
              "Marsot 1984",
              "Fahmy 1997"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "emergent",
        "provenance": {
          "period": "1805—1845",
          "era_band": "B5",
          "year_start": 1805,
          "year_end": 1845,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "改 革 与 压 榨/兵 役 并 存；不 写 现代 之 父/唯一 现 代 化。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.egyptma.ali_order",
        "seat_ref": "seat.west-asia-north-africa.muhammad-ali-egypt",
        "statement": "1805 建 立/维 持 穆 罕 默 德·阿 里 帕 夏 秩 序：帕 夏—迪 万/乌 里 玛—军 队—欧 洲 顾 问—农 民/工 人/士 兵；以 军 队/土 地 税 制/长 绒 棉/工 厂 舰 队 维 系",
        "genealogy": {
          "program_refs": [
            "program.egyptma.nizam_jadid_program",
            "program.egyptma.cotton_conscription_program"
          ],
          "current_refs": [
            "current.egyptma.ali_pasha_centralization",
            "current.egyptma.cotton_conscription_order"
          ],
          "tradition_refs": [
            "tradition.egyptma.ottoman_sunni_ulama",
            "tradition.egyptma.fallahin_coptic_custom"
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
            "奥斯曼 埃及 行省/马穆鲁克 包税 与 军 事 势 力/法国 远征 1798—1801 遗 产"
          ]
        },
        "supporters": [
          "actor.egyptma.ali_court"
        ],
        "payers": [
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "opponents": [
          "马 穆 鲁 克 残 部/奥 斯 曼 苏 丹/英 国/法 国"
        ],
        "promise": "帕 夏 以 奥 斯 曼 苏 丹 承 认/保 护/军 功/税 制 改 革/欧 洲 技 术 换 迪 万/乌 里 玛 支 持/农 民 兵 役/租 税/欧 洲 顾 问 合 作",
        "criteria": [
          {
            "criterion": "1805 穆 罕 默 德·阿 里 被 承 认 为 帕 夏/掌 权",
            "test": "fact.egyptma.egyptma_1805"
          },
          {
            "criterion": "新 军/土 地 税 制/长 绒 棉/迪 万 在 行",
            "test": "fact.egyptma.diwan_revenue_land"
          }
        ],
        "tensions": [
          "帕 夏 集 权 vs 迪 万/乌 里 玛/农 民 自 治",
          "现 代 化 改 革 vs 强 征/兵 役/压 榨 与 欧 洲 列 强"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1805 掌 权 读 作 帕 夏/迪 万/军 队/欧 洲 顾 问/农 民 多方 联 盟 与 压 榨 并 存 而 非 现代 之 父 单 一"
        ],
        "deviation_cost": {
          "coalition": "帕夏/迪万—农民/包税人：保护/税 制 改 革 换 兵 役/租 税/顺 从",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Marsot 1984"
        ],
        "horizon": "1805—约 1848（穆罕默德·阿里 帕夏；后起 提普? 否—1882 英占/1919/1952）",
        "notes": "不写 现代 埃 及 之 父/唯一 现代 化/绝 对 独 断/专 制—进 步 单 线"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.egyptma.nile_cotton_irrigation_works",
        "domain": "infrastructure",
        "name": "尼 罗 河 灌 溉/长 绒 棉 种 植 与 村 社 赋 役 协 调（入口 可 提 执 行 模 板）",
        "proposed_by": "actor.egyptma.ali_court",
        "forum_requirements": [
          "venue.egyptma.cairo_citadel"
        ],
        "vetoes": [
          "农民 抗 税/逃 兵/欧 洲 顾问 争议/乌里玛 不 满/马穆鲁克 残 部"
        ],
        "executors": [
          "actor.egyptma.ali_court",
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "clauses": [
          "帕 夏/国 家 组 织 尼 罗 河 灌 溉/渠 道/长 绒 棉 种 植；村 社 农 民 出 劳 役/交 棉/纳 租 税"
        ],
        "payments": {
          "who_pays": [
            "埃 及 农 民/被 征 士 兵/工 人/妇 女（劳 役/兵 役/长 绒 棉 机 会 成 本）"
          ],
          "who_benefits": [
            "帕 夏/军 队/迪 万 上层/包 税 人/欧 洲 商 人"
          ],
          "unaccounted": [
            "妇 女/儿 童 的 劳 役/照 料 成 本；农 民 被 加 派"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "帕夏/税 吏/包税人/军 官 上 层 截 留/加 征；农民/工人/士兵/妇女 负 担 重"
        ],
        "conditions": [
          "egyptma_ali_order_holds",
          "egyptma_cotton_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "尼 罗 河 灌 溉/长 绒 棉 种 植 与 村 社 赋 役 协 调（入口 可 提 执 行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
            "outcome": "尼 罗 河 灌 溉/长 绒 棉 种 植 与 村 社 赋 役 协 调（入口 可 提 执 行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Marsot 1984"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-06"
          ],
          "era_bands": [
            "B5"
          ],
          "years": [
            1805
          ],
          "facts": [
            "egyptma_ali_order_holds",
            "egyptma_cotton_order_holds"
          ],
          "note": "入口 年 1805 当前；后起 条件性。"
        },
        "program_refs": [
          "program.egyptma.nizam_jadid_program",
          "program.egyptma.cotton_conscription_program"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "notes": "W8 入口 可 提 执行 模板（未 在 行）；数 额 为 估 算/示意。",
        "execution": {
          "executor": "actor.egyptma.ali_court",
          "requires": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.cotton_monopoly"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "long_staple_cotton_bales",
              "op": "add",
              "value": 5000,
              "unit": "bale（长绒棉，估算/模拟；W9 校准口径）"
            }
          ]
        }
      },
      {
        "id": "policy.egyptma.military_factory_monopoly",
        "domain": "military",
        "name": "征 兵/工 厂/舰 队/长 绒 棉 国 营 惯例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.egyptma.ali_court",
        "forum_requirements": [
          "venue.egyptma.alexandria_arsenal"
        ],
        "vetoes": [
          "农民 抗 税/逃 兵/欧 洲 顾问 争议/乌里玛 不 满/马穆鲁克 残 部"
        ],
        "executors": [
          "actor.egyptma.ali_court",
          "actor.egyptma.european_advisors"
        ],
        "clauses": [
          "帕夏 按 惯例 征兵/办 工厂/舰队/国营 长绒棉，用 欧洲 技师。"
        ],
        "payments": {
          "who_pays": [
            "埃及 农民/士兵/工人/妇女（兵役/劳役/长绒棉）"
          ],
          "who_benefits": [
            "帕夏/军队/迪万 上层/欧洲 顾问"
          ],
          "unaccounted": [
            "妇女/儿童 的 劳役/照护 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "帕夏/税 吏/包税人/军 官 上 层 截 留/加 征；农民/工人/士兵/妇女 负 担 重"
        ],
        "conditions": [
          "egyptma_ali_order_holds",
          "egyptma_army_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "征 兵/工 厂/舰 队/长 绒 棉 国 营 惯例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1805 穆罕默德·阿里（Muhammad Ali；阿尔巴尼亚—奥斯曼 军官）在 埃及 乱局中 被 奥斯曼 苏丹 承认 为 帕夏（传统/争议）：以 迪万/军队/税制/欧洲 顾问 建 强 权",
            "outcome": "征 兵/工 厂/舰 队/长 绒 棉 国 营 惯例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Marsot 1984"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-06"
          ],
          "era_bands": [
            "B5"
          ],
          "years": [
            1805
          ],
          "facts": [
            "egyptma_ali_order_holds",
            "egyptma_army_order_holds"
          ],
          "note": "入口 年 1805 当前；后起 条件性。"
        },
        "program_refs": [
          "program.egyptma.nizam_jadid_program",
          "program.egyptma.cotton_conscription_program"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板。",
        "execution": {
          "executor": "actor.egyptma.ali_court",
          "requires": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.diwan_ulama_order"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "nizam_revenue_piastres",
              "op": "add",
              "value": 150000,
              "unit": "piastre（税/军饷，估算/模拟；W9 校准口径）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.egyptma.nizam_conscription_factory",
        "clauseId": "clause.egyptma.nizam_conscription_factory",
        "policyRef": "policy.egyptma.military_factory_monopoly",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1805,
        "proposedBy": "actor.egyptma.ali_court",
        "forum": "venue.egyptma.alexandria_arsenal",
        "executors": [
          "actor.egyptma.ali_court",
          "actor.egyptma.european_advisors",
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "payments": {
          "who_pays": [
            "埃 及 农 民/士 兵/工 人/妇 女（兵 役/劳 役/长 绒 棉）"
          ],
          "who_benefits": [
            "帕 夏/军 队/迪 万 上层/欧 洲 顾 问/商 人"
          ],
          "unaccounted": [
            "妇 女/儿 童 的 劳 役/照 料 成 本"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1805 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "帕夏/税 吏/包税人/军 官 上 层 截 留/加 征；农民/工人/士兵/妇女 负 担 重"
        ],
        "program_refs": [
          "program.egyptma.nizam_jadid_program",
          "program.egyptma.cotton_conscription_program"
        ],
        "evidence_refs": [
          "Marsot 1984"
        ],
        "execution": {
          "executor": "actor.egyptma.ali_court",
          "requires": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.cotton_monopoly"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "nizam_revenue_piastres",
              "op": "add",
              "value": 180000,
              "unit": "piastre（税/军饷，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "in-force 条 款（1805 征 兵/工 厂/舰 队/长 绒 棉 国 营 惯 例）；每年 执行；policyRef 指向 入口 外 的 惯 例 模 板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.egyptma.fallah_share",
        "obligationId": "obligation.egyptma.fallah_share",
        "instance": "relation.egyptma.diwan_revenue_land",
        "type": "帕 夏/迪 万/包 税 人—农 民/村 社—租 税/兵 役/长 绒 棉（1805）",
        "terms": "埃 及 农 民/村 社 按 土 地/收 获/惯 例 向 帕 夏/迪 万/包 税 人 纳 租 税/长 绒 棉/服 兵 役/劳 役",
        "status": "active",
        "addedYear": 1805,
        "execution": {
          "executor": "actor.egyptma.ali_court",
          "requires": [
            "fact.egyptma.egyptma_1805",
            "fact.egyptma.cotton_monopoly"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "long_staple_cotton_bales",
              "op": "add",
              "value": 3000,
              "unit": "bale（长绒棉，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution；写 逃 兵/逃 匿/抗 税 可 能。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.egyptma.village_burden",
        "who_orders": [
          "actor.egyptma.ali_court"
        ],
        "who_executes": [
          "actor.egyptma.ali_court",
          "actor.egyptma.european_advisors",
          "actor.egyptma.diwan_ulama_notables"
        ],
        "who_bears": [
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "harms": [
          "埃及 农民/被征 士兵/工人/妇女/下层 的 兵役/劳役/长绒棉 成本"
        ],
        "magnitude": {
          "basis": "1805 埃及；人口/产出/税额 无统计；按 村社/长绒棉/军队 估算"
        },
        "distribution": "按 阶层/性别/地区 分层：帕夏/军队/迪万 上层/包税人/欧洲 顾问 得 土地/税收/长绒棉；农民/士兵/工人/妇女 承担",
        "text_concise": "1805 帕夏 强权 成本 落 埃及 农民/士兵/工人/妇女；帕夏/军队/迪万 上层/欧洲 顾问 得 土地/税收/长绒棉/工厂",
        "text_explicit": "1805 穆罕默德·阿里 帕夏 掌 埃及：帕夏/军队/迪万 上层/包税人/欧洲 顾问 得 土地/税收/长绒棉/工厂；埃及 农民/士兵/工人/妇女 承担 兵役/劳役/长绒棉/强征 成本；条件性 结果，不写 现代 化=单 一 进 步。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Marsot 1984"
        ],
        "contestation": [
          "1805 人口/产出/税额 无统计；掌权 年代/改革 程度 有 争议"
        ],
        "memory": {
          "narrative": "穆罕默德·阿里/现代 埃及 记忆；后起 民族主义/欧洲 史学 以 现代 之父/唯一 现代 化 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "帕 夏/军 队/迪 万 上层/包 税 人/欧 洲 顾 问 的 土 地/税 收/长 绒 棉（估算）"
          ],
          "uncounted": [
            "埃 及 农 民/士 兵/工 人/妇 女 的 兵 役/劳 役/长 绒 棉/强 征 成 本",
            "马 穆 鲁 克/地方 势 力/科 普 特 人 的 损 失"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.egyptma.egyptma_1805",
        "region_id": "OZ-06",
        "domain": "1805 埃及：帕夏/军队/迪万/土地 税制/长绒棉/工厂",
        "aspect": "organization",
        "statement": "1805 穆 罕 默 德·阿 里（阿 尔 巴 尼 亚—奥 斯 曼 军 官）在 埃 及 乱 局 中 被 奥 斯 曼 苏 丹 承 认 为 帕 夏（传统/争议）",
        "evidence": "奥 斯 曼—埃 及 文 书/后 起 史 家/研究；掌 权 年 代/承 认 细 节 有 争 议",
        "carrier": [
          "actor.egyptma.ali_court"
        ],
        "constraint": "帕 夏 权 力 受 奥 斯 曼 苏 丹/迪 万/乌 里 玛/农 民/欧 洲 列 强 约 束",
        "trend": {
          "direction": "improving",
          "evidence": "1805 初 立；后 起 1882/1919/1952 条 件 性"
        },
        "valid_from": 1805,
        "valid_to": 1845,
        "sources": [
          "Marsot 1984"
        ],
        "notes": "不写 1882/1952 已 到"
      },
      {
        "id": "fact.egyptma.cotton_monopoly",
        "region_id": "OZ-06",
        "domain": "1805 埃及：帕夏/军队/迪万/土地 税制/长绒棉/工厂",
        "aspect": "land",
        "statement": "尼 罗 河 灌 溉/长 绒 棉/谷 物；帕 夏 以 国 营 贸 易/包 税/征 兵/工 厂 舰 队 动 员 农 村/劳 力",
        "evidence": "文 书/后 起 史 家/研究",
        "carrier": [
          "actor.egyptma.ali_court",
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "constraint": "尼 罗 河 水 利/季 风；农 民 兵 役/劳 役/长 绒 棉 重 负；逃 兵/逃 匿",
        "trend": {
          "direction": "improving",
          "evidence": "1805 改 革 初 起；后 起 变 化 条 件 性"
        },
        "valid_from": 1805,
        "valid_to": 1845,
        "sources": [
          "Marsot 1984"
        ],
        "notes": "不写 现 代 化=单 一 进 步"
      },
      {
        "id": "fact.egyptma.diwan_ulama_order",
        "region_id": "OZ-06",
        "domain": "1805 埃及：帕夏/军队/迪万/土地 税制/长绒棉/工厂",
        "aspect": "people",
        "statement": "迪 万/乌 里 玛/显 贵/包 税 人/科 普 特 书 吏/农 民/工 人/士 兵；帕 夏 与 迪 万/乌 里 玛 合 作/张 力",
        "evidence": "文 书/宗 教 文 献/后 起 研 究",
        "carrier": [
          "actor.egyptma.diwan_ulama_notables",
          "actor.egyptma.fallahin_workers_soldiers"
        ],
        "constraint": "乌 里 玛 有 合 作/张 力/差 异；农 民 有 逃 兵/逃 匿/抗 税；不 同 质",
        "trend": {
          "direction": "stable",
          "evidence": "1805 迪 万/乌 里 玛 秩 序；后 起 变 化"
        },
        "valid_from": 1805,
        "valid_to": 1845,
        "sources": [
          "Marsot 1984"
        ],
        "notes": "不写 乌 里 玛=铁 板 反 动/农 民=被 动"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "nizam_revenue_piastres",
        "value": 2500000,
        "unit": "piastre（税/军饷，估算/模拟；W9 校准口径）",
        "year": 1805,
        "note": "1805 埃 及 帕 夏/迪 万 税 收 piastre 流 动（估算；W9 校准口径）。"
      },
      {
        "region": "OZ-06",
        "register": "long_staple_cotton_bales",
        "value": 60000,
        "unit": "bale（长绒棉，估算/模拟；W9 校准口径）",
        "year": 1805,
        "note": "1805 埃 及 长 绒 棉 产 出（估算/示意；W9 校准口径）。"
      }
    ],
    "flows": [
      {
        "id": "flow.egyptma.village_rent",
        "region": "OZ-06",
        "register": "nizam_revenue_piastres",
        "op": "add",
        "value": 120000,
        "unit": "piastre（税/军饷，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.egyptma.diwan_revenue_land"
        ],
        "startYear": 1805,
        "endYear": 1885,
        "note": "1805—1885 村社/长绒棉/税 收（估算；W9 校准口径）。"
      },
      {
        "id": "flow.egyptma.cotton_harvest",
        "region": "OZ-06",
        "register": "long_staple_cotton_bales",
        "op": "add",
        "value": 3000,
        "unit": "bale（长绒棉，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.egyptma.cotton_monopoly"
        ],
        "startYear": 1805,
        "endYear": 1885,
        "note": "1805—1885 尼罗河 长绒棉 产出（估算；W9 校准口径）。"
      }
    ],
    "conditions": {
      "egyptma_ali_order_holds": true,
      "egyptma_diwan_order_holds": true,
      "egyptma_cotton_order_holds": true,
      "egyptma_army_order_holds": true,
      "egyptma_fallah_resistance": false,
      "egyptma_british_1882_conditions": false,
      "egyptma_ottoman_conditions": false,
      "egyptma_mamluk_conditions": false,
      "egyptma_1919_conditions": false,
      "egyptma_drought": false
    },
    "events": [
      {
        "id": "event.egyptma.ali_investiture_1805",
        "name": "穆 罕 默 德·阿 里 被 承 认 为 帕 夏（1805）—迪 万/马 穆 鲁 克/新 制 的 选 择",
        "summary": "1805 穆 罕 默 德·阿 里 在 埃 及 乱 局 中 被 奥 斯 曼 苏 丹 承 认 为 帕 夏：整 合 迪 万/乌 里 玛/军 队，削 马 穆 鲁 克/征 兵/土 地 税 制；各 方 有 负 担 与 选 择。",
        "trigger": {
          "appears_if": [
            "egyptma_ali_order_holds"
          ],
          "windowYears": 1,
          "once": true,
          "severity": "minor",
          "ignorable": true
        },
        "options": [
          {
            "id": "consolidate_pasha_nizam",
            "label": "受 苏 丹 承 认，整 合 迪 万/军 队，推 新 制/土 地 税 制",
            "text": "穆 罕 默 德·阿 里 受 奥 斯 曼 苏 丹 承 认 为 帕 夏，整 合 迪 万/乌 里 玛/军 队，推 征 兵/土 地 税 制；帕 夏 强 权，农 民 兵 役/租 税 加 重，马 穆 鲁 克 被 削。",
            "executor": "actor.egyptma.ali_court",
            "effects": [
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-06",
                  "register": "nizam_revenue_piastres",
                  "op": "add",
                  "value": 20000,
                  "unit": "piastre（税/军饷，估算/模拟；W9 校准口径）"
                }
              }
            ],
            "H": {
              "who_orders": "穆 罕 默 德·阿 里 帕 夏/迪 万",
              "who_executes": "帕 夏/军 队/迪 万/乌 里 玛/包 税 人",
              "who_bears": [
                "埃 及 农 民/士 兵/工 人/妇 女"
              ],
              "harms": [
                "新 制/征 兵/土 地 税 制 的 兵 役/租 税/劳 役 成 本"
              ],
              "text_concise": "穆 罕 默 德·阿 里 受 承 认 为 帕 夏，整 合 迪 万/军 队，推 新 制/征 兵；nizam_revenue_piastres 增，农 民/士 兵 承 担 兵 役/租 税 成 本",
              "text_explicit": "1805 穆 罕 默 德·阿 里 被 奥 斯 曼 苏 丹 承 认 为 帕 夏，整 合 迪 万/乌 里 玛/军 队，推 新 制/征 兵/土 地 税 制；nizam_revenue_piastres 增（估算），帕 夏/军 队/迪 万 上层/包 税 人 得 利，埃 及 农 民/士 兵/工 人/妇 女 承 担 兵 役/租 税/劳 役 成 本；条 件 性 结 果。",
              "mechanism_effects": [
                "change_register"
              ],
              "evidence_refs": [
                "Marsot 1984",
                "Fahmy 1997"
              ]
            }
          },
          {
            "id": "share_with_mamluks",
            "label": "与 马 穆 鲁 克/迪 万 显 贵 分 权，缓 推 新 制",
            "text": "穆 罕 默 德·阿 里 暂 与 马 穆 鲁 克/迪 万 显 贵 分 权，缓 推 征 兵/土 地 税 制；帕 夏 强 权 延 后，马 穆 鲁 克 势 力 犹 存。",
            "effects": [
              {
                "hook": "set_flag",
                "params": {
                  "key": "egyptma.event.mamluk_share",
                  "value": true
                }
              }
            ]
          }
        ],
        "defaultOutcome": {
          "effects": [
            {
              "hook": "set_flag",
              "params": {
                "key": "egyptma.event.investiture_ignored",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "奥 斯 曼 苏 丹/穆 罕 默 德·阿 里",
            "who_executes": "迪 万/军 队/乌 里 玛",
            "who_bears": [
              "埃 及 农 民/士 兵/工 人/妇 女"
            ],
            "harms": [
              "帕 夏 地 位/新 制 延 宕，农 民/士 兵 承 担 额 外 不 确 定 性/兵 役"
            ],
            "text_concise": "穆 罕 默 德·阿 里 帕 夏 地 位/新 制 未 及 时 决 断；埃 及 秩 序/军 政 延 宕，农 民/士 兵 承 担 不 确 定 性",
            "text_explicit": "1805 穆 罕 默 德·阿 里 未 及 时 获 承 认/整 合 新 制；埃 及 迪 万/马 穆 鲁 克/军 队 秩 序 延 宕，农 民/士 兵/工 人/妇 女 承 担 额 外 不 确 定 性/兵 役；条 件 性 结 果。",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Marsot 1984"
            ]
          }
        },
        "evidence_refs": [
          "Marsot 1984",
          "Fahmy 1997",
          "Hourani 1991"
        ]
      }
    ],
    "failureConditions": [
      {
        "id": "failure.egyptma.british_conquest_1882",
        "name": "英 国 占 领 与 尼 扎 姆 财 政 军 事 崩 解（后 起 条 件 性）",
        "kind": "conquest",
        "description": "1882 英 国 占 领 埃 及/财 政 军 事 崩 解；入 口 1805 未 发 生，条 件 不 满 足。",
        "appears_if": [
          "egyptma_british_1882_conditions"
        ],
        "thresholds": [
          {
            "register": "long_staple_cotton_bales",
            "region": "OZ-06",
            "op": "lte",
            "value": 100,
            "years": 1
          }
        ],
        "yearsToTrigger": 2,
        "evidence_refs": [
          "Hourani 1991",
          "Owen 1981"
        ],
        "whoBears": [
          "埃 及 农 民/工 人/士 兵/妇 女"
        ],
        "H": {
          "who_bears": [
            "埃 及 农 民/工 人/士 兵/妇 女"
          ],
          "harms": [
            "英 国 占 领/财 政 军 事 崩 解 的 租 税/死 亡/失 业 成 本"
          ],
          "text_concise": "1882 英 国 占 领/尼 扎 姆 财政 军事 崩 解：埃 及 农 民/工 人/士 兵/妇 女 承 担 占 领/债 务 成 本。",
          "text_explicit": "1882 英 国 占 领 埃 及（后 起 条 件 性，1805 未 发 生）：尼 扎 姆 财 政 军 事 崩 解/长 绒 棉 产 出 崩 跌；埃 及 农 民/工 人/士 兵/妇 女 承 担 占 领/债 务/失 业 成 本。"
        }
      }
    ]
  }
};
export { SEAT_PACK };
export default SEAT_PACK;
