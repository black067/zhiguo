// W10 多年入口变体（v8-writer-west-south）：seat.west-asia-north-africa.iranian-empire @ 224；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.west-asia-north-africa.iranian-empire",
    "dossier_ref": "dossier.west-asia-north-africa.iranian-empire.224",
    "area_era_ref": "OZ-06-B2",
    "start_year": 224,
    "entry_year": 224,
    "entry_period": "E3",
    "arena": {
      "forums": [
        "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）：任免/财政/仪式/军事",
        "村社/农民/工匠/妇女：租税/劳役/生计/抵抗",
        "中介/商人/祭司/地方：合作/谈判/争议"
      ],
      "vetoes": [
        "统治 者/上层（受 军队/中介/惯例 约束）",
        "中介/地方 首领（不合作/抗命/谈判）",
        "村社/农民/下层（逃匿/抗税/抵抗）"
      ]
    },
    "ruling_coalition": [
      "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷",
      "琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会",
      "伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.iran224.iran224_order"
    ],
    "initial_current_refs": [
      "current.iran224.ardashir_sasanian_order",
      "current.iran224.sasanian_maguz_order"
    ],
    "in_force_policies": [
      "clause.iran224.maguz_temple_share"
    ],
    "actor_refs": [
      "actor.iran224.ardashir_court",
      "actor.iran224.maguz_parthian_elites",
      "actor.iran224.iranian_peasants_merchants"
    ],
    "entry_card": {
      "who_rules": "224 阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会 共治",
      "promise": "统治 者 以 保护/秩序/宗教/税制 换 中介/村社 合作",
      "who_waits_for_failure": "村社/农民/工匠/下层/妇女；边缘群体",
      "debts": [
        "统治 者 对 军队/中介/祭司 的 承诺；依赖 村社 租税/劳役"
      ],
      "bottlenecks": [
        "生计 依赖 农业/水利/季风；灾害 影响 收成",
        "统治 依赖 中介/村社 合作；抵抗/战争/财政 风险"
      ],
      "undercurrents": [
        "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊"
      ],
      "paths": [
        "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B2；波 斯/法 尔 斯/两 河/伊 朗 高 原）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "224—约270（阿 尔 达 希 尔/萨 珊 初 立；后 起 沙 普 尔/651/阿 拉 伯）",
    "visibility": "public",
    "composite_note": "224 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.iran224.seat.224",
        "statement": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
        "evidence_status": "debated",
        "source_refs": [
          "Tabari 1999",
          "Daryaee 2009"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.iran224.224",
        "note": "224 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "224 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（224 萨 珊 初 立；base -550 阿 契 美 尼 德 未 动）。不 写 651/阿 拉 伯/帝 国 全 盛 已 到；来源 Tabari/Daryaee/Wiesehöfer/Pourshariati/Canepa。",
    "name": "萨珊（224）"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.iranian-empire.224",
    "names": {
      "endonym": "Ērānšahr（萨 珊 伊 朗；224 阿 尔 达 希 尔 一 世）",
      "exonyms": [
        "萨珊"
      ],
      "period": "224—约270（本 席 当 前；阿 尔 达 希 尔/萨 珊 初 立；后 起 651 灭/阿 拉 伯）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "224 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.iran224.i224_224",
      "fact.iran224.i224_tax"
    ],
    "relation_instances": [
      "relation.iran224.maguz_land_tax",
      "relation.iran224.parthian_roman_frontier"
    ],
    "tradition_refs": [
      "tradition.iran224.zoroastrian_mazdaism",
      "tradition.iran224.parthian_iranian_kingship_custom"
    ],
    "actor_refs": [
      "actor.iran224.ardashir_court",
      "actor.iran224.maguz_parthian_elites",
      "actor.iran224.iranian_peasants_merchants"
    ],
    "institution_refs": [
      "institution.iran224.ardashir_sasanian_court"
    ],
    "internal_differences": [
      "统治 者/中介/上层 与 村社/农民/下层/妇女 权力/负担 不同",
      "地区/阶层/族群 差异；下层 承担 最重"
    ],
    "conflicts": [
      "统治 者/中介 vs 村社/农民（租税/劳役）；上层 vs 下层（负担/权利）"
    ],
    "external_links": [
      "邻国/外部 势力；后起 条件性"
    ],
    "succession_graph": [
      {
        "from": "帕 提 亚 阿 尔 沙 克 王 朝/阿 契 美 尼 德 遗 产/希 腊 化 王 国",
        "to": "seat.west-asia-north-africa.iranian-empire",
        "type": "阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊",
        "year": 224,
        "note": "224 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.iranian-empire"
    ],
    "currents_by_era": [
      {
        "era": "B2",
        "year_start": 224,
        "year_end": 264,
        "current_ref": "current.iran224.ardashir_sasanian_order",
        "note": "阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊 入口 active"
      }
    ],
    "sources": [
      {
        "label": "al-Ṭabarī, The History of al-Ṭabarī, Vol. V: The Sasanids, the Byzantines, the Lakhmids, and Yemen (trans. C. E. Bosworth, State University of New York Press, 1999)",
        "type": "primary",
        "note": "萨 珊 波 斯 编 年（后 起 一 手 史 料 译 本）。"
      },
      {
        "label": "Touraj Daryaee, Sasanian Persia: The Rise and Fall of an Empire (I. B. Tauris, 2009)",
        "type": "secondary",
        "note": "萨 珊 通 史/阿 尔 达 希 尔/王 权/琐 罗 亚 斯 德/税 制/社 会。"
      },
      {
        "label": "Josef Wiesehöfer, Ancient Persia: From 550 BC to 650 AD (I. B. Tauris, 1996)",
        "type": "secondary",
        "note": "古 代 波 斯 通 史/帕 提 亚/萨 珊/制 度/宗 教。"
      },
      {
        "label": "Parvaneh Pourshariati, Decline and Fall of the Sasanian Empire (I. B. Tauris, 2008)",
        "type": "secondary",
        "note": "萨 珊/帕 提 亚 贵 族 家 族/联 盟/衰 亡。"
      },
      {
        "label": "Matthew P. Canepa, The Two Eyes of the Earth: Art and Ritual of Kingship between Rome and Sasanian Iran (University of California Press, 2009)",
        "type": "secondary",
        "note": "罗 马—萨 珊 王 权/仪 式/交 往/艺 术。"
      }
    ],
    "evidence": [
      {
        "id": "ev.iran224.dossier.224",
        "statement": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
        "evidence_status": "debated",
        "source_refs": [
          "Tabari 1999",
          "Daryaee 2009",
          "Wiesehöfer 1996"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.iran224.224",
        "note": "224 年代/人物/制度 细节 有 争议"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "官方 文书/史家/后世 学者",
        "perspective": "上层/后起 叙事",
        "note": "多 由 上层/后世 书写；需 与 考古/研究 对读。"
      }
    ],
    "silences": [
      {
        "who": "村社/农民/工匠/下层/妇女",
        "what": "其 租税/劳役/家庭/迁徙/抵抗",
        "why": "文献 多 由 上层 书写",
        "evidence_status": "inferred",
        "recorded_by": [
          "文书/考古/研究"
        ],
        "perspective": "不能把 下层 当 同质/被动。"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构偏差；本包以文书/考古/研究间接勾勒，不假造其声音。",
    "counterfactual_marks": [
      "若 224 未发生 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊，走向 可能 不同"
    ],
    "must_not_collapse": [
      "224 不 写 651 萨 珊 灭/阿 拉 伯 已 到/帝 国 全 盛/沙 普 尔 二 世 已 到；不 写 萨 珊=单 一 专 制/琐 罗 亚 斯 德=单 一 铁 板/帕 提 亚=单 一 衰 落/伊 朗=单 一 王 统/绝 对 独 断"
    ],
    "key_debates": [
      "阿 尔 达 希 尔 起 兵/击 败 帕 提 亚 年 代/侯 腊 桑 战 役/萨 珊 起 源/琐 罗 亚 斯 德 国 教 化 程 度 有 争 议"
    ],
    "sensitivity_notes": [
      [
        "村 社/农 民/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体：不 写 被 动/单 一；写 税 负/劳 役/兵 役/宗 教 压 力/抵 抗/能 动",
        "萨 珊/琐 罗 亚 斯 德/帕 提 亚：不 写 萨 珊=单 一 专 制/琐 罗 亚 斯 德=单 一 铁 板/帕 提 亚=单 一 衰 落/伊 朗=单 一 王 统；写 合 作/张 力/差 异/复 合/争 议"
      ]
    ],
    "avoid_list": [
      "651 萨 珊 灭/阿 拉 伯 征 服/伊 斯 兰 化/帝 国 全 盛/沙 普 尔 二 世/罗 马 灭 亡 已 发生"
    ],
    "notes": "只覆盖 224 阿 尔 达 希 尔 萨 珊 入口；后 起 沙 普 尔/沙 普 尔 二 世/651/阿 拉 伯/伊 斯 兰 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.iran224.ardashir_court",
        "name": "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.iran224.maguz_land_tax",
            "relation.iran224.parthian_roman_frontier"
          ],
          "identity": "阿 尔 达 希 尔 一 世（224）/萨 珊 王；击 败 帕 提 亚/建 萨 珊",
          "org": "萨 珊 宫 廷/军 队/书 吏/琐 罗 亚 斯 德 祭 司"
        },
        "resources": [
          "王 权/军 队/骑 兵/法 尔 斯/两 河/税/银 币"
        ],
        "organization": {
          "type": "萨 珊 宫 廷/军 队/书 吏/琐 罗 亚 斯 德 祭 司",
          "reach": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "王 令/征 战/税 制/土 地 登 记/铸 币/祭 仪/赐 封"
        ],
        "exit_options": [
          "战 败/被 弑/王 位 内 斗"
        ],
        "venues": [
          "venue.iran224.fars_court"
        ],
        "demands": [
          "贵 族/祭 司/书 吏/军 队 合 作；农 民 税/兵 役"
        ],
        "red_lines": [
          "帕 提 亚 贵 族 残 余 反 抗/农 民 抗 税/祭 司 争 议"
        ],
        "posture": "以 萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司/税 制 治 萨 珊；受 贵 族/祭 司/军 队 约 束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.iran224.1",
            "statement": "阿 尔 达 希 尔 一 世（224）/萨 珊 王；击 败 帕 提 亚/建 萨 珊",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "notes": "以 萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司/税 制 治 萨 珊；受 贵 族/祭 司/军 队 约 束"
      },
      {
        "id": "actor.iran224.maguz_parthian_elites",
        "name": "琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.iran224.maguz_land_tax",
            "relation.iran224.parthian_roman_frontier"
          ],
          "identity": "琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余；祭 仪/文 书/税/军 役/贵 族 特 权",
          "org": "琐 罗 亚 斯 德 祭 司 集 团/神 庙/书 吏/帕 提 亚 贵 族 家 族"
        },
        "resources": [
          "神 庙 地 产/祭 仪/文 书/税 收 知 识/军 队/地 方 人 脉"
        ],
        "organization": {
          "type": "琐 罗 亚 斯 德 祭 司 集 团/神 庙/书 吏/帕 提 亚 贵 族 家 族",
          "reach": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "祭 仪/文 书/税 收/军 役/贵 族 议 会/请 愿/抗 命"
        ],
        "exit_options": [
          "被 削 权/被 换/联 合 反 抗/投 靠 对 手"
        ],
        "venues": [
          "venue.iran224.fars_court"
        ],
        "demands": [
          "神 庙 地 产/祭 仪 权/贵 族 特 权/职 位/影 响 力"
        ],
        "red_lines": [
          "王 削 其 权/夺 神 庙 地/裁 撤 贵 族"
        ],
        "posture": "以 祭 仪/文 书/税/军 役 为 王 与 地 方 服 务/谈 判；换 神 庙 地/特 权/职 位；与 王 合 作/张 力",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.iran224.2",
            "statement": "琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余；祭 仪/文 书/税/军 役/贵 族 特 权",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "notes": "以 祭 仪/文 书/税/军 役 为 王 与 地 方 服 务/谈 判；换 神 庙 地/特 权/职 位；与 王 合 作/张 力"
      },
      {
        "id": "actor.iran224.iranian_peasants_merchants",
        "name": "伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女/犹 太 人/基 督 徒",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.iran224.maguz_land_tax",
            "relation.iran224.parthian_roman_frontier"
          ],
          "identity": "农 民/佃 农/工 匠/商 人/奴 隶/妇 女/犹 太/基 督 徒（后 起 摩 尼 教 徒）；纳 税/劳 役/兵 役/贸 易",
          "org": "村 社/家 族/神 庙 地 产/行 会/宗 教 社 群"
        },
        "resources": [
          "谷 粮/劳 力/手 工/贸 易 网 络/地 方 知 识/银 币"
        ],
        "organization": {
          "type": "村 社/家 族/神 庙 地 产/行 会/宗 教 社 群",
          "reach": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 税/服 劳 役/兵 役/贸 易/请 愿/逃 匿"
        ],
        "exit_options": [
          "逃 匿/迁 徙/被 迫 改 宗/被 迫 迁 徙"
        ],
        "venues": [
          "venue.iran224.fars_court"
        ],
        "demands": [
          "保 护/减 税/水 利/信 仰 空 间/安 全"
        ],
        "red_lines": [
          "过 重 税/劳 役/兵 役/歧 视/宗 教 压 力"
        ],
        "posture": "以 村 社/家 族/神 庙/行 会/宗 教 社 群 生 产/贸 易；纳 税/劳 役/兵 役；遇 重 压 逃 匿/抵 抗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.iran224.3",
            "statement": "农 民/佃 农/工 匠/商 人/奴 隶/妇 女/犹 太/基 督 徒（后 起 摩 尼 教 徒）；纳 税/劳 役/兵 役/贸 易",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "notes": "以 村 社/家 族/神 庙/行 会/宗 教 社 群 生 产/贸 易；纳 税/劳 役/兵 役；遇 重 压 逃 匿/抵 抗"
      }
    ],
    "relations": [
      {
        "id": "relation.iran224.maguz_land_tax",
        "region_id": "OZ-06",
        "sector": "萨 珊 王/琐 罗 亚 斯 德 祭 司/贵 族—村 社/农 民—租 税/劳 役/祭 仪（224）",
        "type": "王/祭 司/贵 族—村 社—租 税/劳 役/祭 仪",
        "fields": {
          "possession_control": "土 地 由 村 社/神 庙/贵 族 使 用；王 以 税 制/土 地 登 记/赐 封 介 入",
          "labor_coercion_consent": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "surplus_extraction": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "阿 尔 达 希 尔 以 萨 珊 血 统/阿 契 美 尼 德 记 忆/琐 罗 亚 斯 德 祭 司/战 功 得 正 当 性；受 帕 提 亚 贵 族/祭 司 约 束；帕 提 亚 贵 族 残 余 反 抗/农 民 抗 税/逃 匿/祭 司 争 议/王 位 内 斗"
        },
        "terms": [
          "村 社/农 民/佃 农/奴 隶：谷 粮/租 税/劳 役/兵 役；王/祭 司/贵 族：保 护/秩 序/土 地/神 庙/祭 仪 认 可"
        ],
        "predominance": {
          "status": "萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司/书 吏—帕 提 亚 贵 族 残 余—村 社/农 民/工 匠/商 人",
          "basis": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "sasanian_dirham",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.iran224.i224_224"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "帕 提 亚 贵 族 残 余 反 抗/农 民 抗 税/逃 匿/祭 司 争 议/王 位 内 斗"
        ],
        "recent_changes": [
          "224 入口 变化"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "notes": "不作 萨 珊=单 一 专 制/农 民=被 动/琐 罗 亚 斯 德=铁 板；写 税 负/劳 役/祭 司 争 议/抵 抗"
      },
      {
        "id": "relation.iran224.parthian_roman_frontier",
        "region_id": "OZ-06",
        "sector": "萨 珊 王 朝—帕 提 亚 贵 族 残 余/罗 马 边 境—军 役/贡 赋/边 防（224）",
        "type": "王 朝—帕 提 亚 残 余/罗马—军役/贡赋/边防",
        "fields": {
          "possession_control": "土 地 由 村 社/神 庙/贵 族 使 用；王 以 税 制/土 地 登 记/赐 封 介 入",
          "labor_coercion_consent": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "surplus_extraction": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "阿 尔 达 希 尔 以 萨 珊 血 统/阿 契 美 尼 德 记 忆/琐 罗 亚 斯 德 祭 司/战 功 得 正 当 性；受 帕 提 亚 贵 族/祭 司 约 束；帕 提 亚 贵 族 残 余 反 抗/农 民 抗 税/逃 匿/祭 司 争 议/王 位 内 斗"
        },
        "terms": [
          "帕 提 亚 贵 族 残 余：军 役/贵 族 特 权/抗 命/归 服；罗 马 边 境：战 争/外 交/贸 易；王 朝：征 服/贡 赋/边 防/骑 兵"
        ],
        "predominance": {
          "status": "萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司/书 吏—帕 提 亚 贵 族 残 余—村 社/农 民/工 匠/商 人",
          "basis": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "sasanian_dirham",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.iran224.i224_224"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "帕 提 亚 贵 族 残 余 反 抗/农 民 抗 税/逃 匿/祭 司 争 议/王 位 内 斗"
        ],
        "recent_changes": [
          "224 入口 变化"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "notes": "不 写 帕 提 亚=单 一 衰 落/罗 马=单 一 必 然 敌 对；写 谈 判/军 役/混 合/差异"
      }
    ],
    "institutions": [
      {
        "id": "institution.iran224.ardashir_sasanian_court",
        "type": "萨 珊 王 宫/琐 罗 亚 斯 德 神 庙/贵 族 议 会/书 吏/军 队—税 制/土 地/祭 仪（224 初 立）",
        "carrier": "阿 尔 达 希 尔 一 世/萨 珊 宫 廷/琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余",
        "rules": [
          "王 以 王 令/军 队/税 制/土 地 登 记/神 庙 赐 赠/祭 仪/贵 族 议 会 治 理；需 祭 司/书 吏/贵 族/村 社 配 合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.iran224.fars_court"
        ],
        "creation_conditions": [
          "不作 绝对 独断/帝 国 全 盛；王 受 贵 族/祭 司/军 队/惯 例 约 束"
        ],
        "evidence": [
          {
            "id": "ev.inst.iran224.1",
            "statement": "萨 珊 王 宫/琐 罗 亚 斯 德 神 庙/贵 族 议 会/书 吏/军 队—税 制/土 地/祭 仪（224 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tabari 1999",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tabari 1999",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Tabari 1999",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Tabari 1999",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.iran224.fars_court",
        "name": "法 尔 斯/萨 珊 王 宫/火 庙/贵 族 议 会/书 吏 学 校（224 初 立）",
        "who_enters": [
          "王/王 族/琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族/使 节"
        ],
        "procedure": [
          "王 令/征 战/税 制/土 地 登 记/火 祭/贵 族 议 会/铸 币"
        ],
        "veto_points": [
          "帕 提 亚 贵 族 残 余 反 抗/祭 司 争 议/军 队 哗 变/农 民 抗 税"
        ],
        "scope": "法 尔 斯/波 斯/两 河/伊 朗 高 原；224 初 立",
        "records_leakage": {
          "records": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研究",
          "leakage": "多 由 王 廷/祭 司/书 吏 上 层 书 写；农 民/工 匠/奴 隶/妇 女/少 数 宗 教 群体 少 记录"
        },
        "active_when": [
          "iran224_ardashir_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.iran224.1",
            "statement": "法 尔 斯/萨 珊 王 宫/火 庙/贵 族 议 会/书 吏 学 校（224 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.iran224.zoroastrian_mazdaism",
        "local_name": "Zardušt–Mazdayasna（琐 罗 亚 斯 德 教/阿 胡 拉 马 兹 达/火 祭）",
        "category": "religion",
        "provenance": {
          "period": "约 前 1200—7c（琐 罗 亚 斯 德 教/阿维斯 塔/萨 珊 国 教；224 前 后）",
          "era_band": "B2",
          "year_start": -1200,
          "year_end": 700,
          "region": "OZ-06（波 斯/法 尔 斯/两 河/伊 朗 高 原）"
        },
        "texts": {
          "oral": [
            "阿 维 斯 塔 诵 读/火 祭/口 传"
          ],
          "written": [
            "阿 维 斯 塔/帕 拉 维 文 献/祭 仪 文 书/萨 珊 铭 文"
          ]
        },
        "symbols": [
          "火 坛/火 庙/阿 胡 拉 马 兹 达/善 恶 斗 争/王 权 神 授"
        ],
        "concepts": [
          "阿 胡 拉 马 兹 达/善 恶/火 祭/祭 司（mowbed）/王 权 神 授/来 世"
        ],
        "carriers": [
          "琐 罗 亚 斯 德 祭 司/火 庙/书 吏/王/信 众"
        ],
        "institutions": [
          "institution.iran224.ardashir_sasanian_court"
        ],
        "status": {
          "state": "萨 珊 王 朝/祭 司 主 导（224；与 犹 太/基 督/摩 尼/地方 崇 拜 并 存/张 力）",
          "evidence": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "reinterpretation_evidence": [
          "阿 尔 达 希 尔 以 琐 罗 亚 斯 德 祭 司/火 祭/王 权 神 授 立 正 统；后 起 沙 普 尔/国 教 化/摩 尼 教 冲 突"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tabari 1999"
        ],
        "linked_currents": [
          "current.iran224.ardashir_sasanian_order",
          "current.iran224.sasanian_maguz_order"
        ],
        "misreadings": [
          "“琐 罗 亚 斯 德=纯 粹 善 良/萨 珊=单 一 宗 教 狂 热/伊 朗=单 一 琐 罗 亚 斯 德”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "path": "224 入口 → 沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
          "seat_refs": [
            "seat.west-asia-north-africa.iranian-empire"
          ],
          "year_window": [
            224
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.iran224.parthian_iranian_kingship_custom",
        "local_name": "Parthian–Iranian šarru 惯 行（帕 提 亚/伊 朗 王 权 与 贵 族 惯 行）",
        "category": "custom",
        "provenance": {
          "period": "约 前 250—3c（帕 提 亚/伊 朗 王 权/贵 族/骑 兵/希 腊 化 遗 产；224 前 后）",
          "era_band": "B2",
          "year_start": -250,
          "year_end": 300,
          "region": "OZ-06（波 斯/法 尔 斯/两 河/伊 朗 高 原）"
        },
        "texts": {
          "oral": [
            "王 权 口 传/战 功 叙 事/贵 族 谱 系"
          ],
          "written": [
            "帕 提 亚 铭 文/钱 币/后 起 编 年/研 究"
          ]
        },
        "symbols": [
          "骑 兵/王 冠/帕 提 亚 贵 族/火 坛"
        ],
        "concepts": [
          "贵 族 协 商/军 役/王 统/地 方 自 治/荣 誉"
        ],
        "carriers": [
          "帕 提 亚 贵 族/萨 珊 王/军 队/书 吏"
        ],
        "institutions": [
          "institution.iran224.ardashir_sasanian_court"
        ],
        "status": {
          "state": "帕 提 亚 贵 族/萨 珊 王 主导（224；与 琐 罗 亚 斯 德/希 腊 化/两 河 传 统 并 存）",
          "evidence": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "reinterpretation_evidence": [
          "阿 尔 达 希 尔 以 阿 契 美 尼 德 记 忆/王 统/战 功 重 述 萨 珊 王 权；帕 提 亚 贵 族 残 余 归 服/抵 抗"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tabari 1999"
        ],
        "linked_currents": [
          "current.iran224.ardashir_sasanian_order",
          "current.iran224.sasanian_maguz_order"
        ],
        "misreadings": [
          "“帕 提 亚=单 一 衰 落/萨 珊=单 一 新 兴/伊 朗=单 一 王 统”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "path": "224 入口 → 沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
          "seat_refs": [
            "seat.west-asia-north-africa.iranian-empire"
          ],
          "year_window": [
            224
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.iran224.ardashir_sasanian_order",
        "context": {
          "region": "OZ-06",
          "era": "B2",
          "year": 224,
          "band_id": "B2",
          "seat": "seat.west-asia-north-africa.iranian-empire",
          "society": "224：阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）",
          "conditions": [
            "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
            "萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司/书 吏—帕 提 亚 贵 族 残 余—村 社/农 民/工 匠/商 人"
          ],
          "carriers": [
            "阿 尔 达 希 尔 一 世/萨 珊 王 宫/军 队/琐 罗 亚 斯 德 祭 司"
          ]
        },
        "local_name": "Ardashīr–Ērānšahr（阿 尔 达 希 尔/萨 珊 初 立 秩 序）",
        "gloss": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊：以 萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司/税 制 建 王 权",
        "claims": {
          "authority": "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷 以 军队/官僚/宗教 治 波 斯/法 尔 斯/两 河/伊 朗 高 原；受 琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会/村社 约束",
          "obligation": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "wealth_labor": "农 业/灌 溉/丝 路 贸 易/银 币（dirham）/税 制/神 庙 地 产",
          "family_gender": "224：阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）",
          "sacred_ritual": "琐 罗 亚 斯 德 教/阿 胡 拉 马 兹 达/火 祭/祭 司（mowbed）/经 典（Avesta）/王 权 神 授",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.iran224.zoroastrian_mazdaism",
            "tradition.iran224.parthian_iranian_kingship_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tabari 1999 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.iran224.i224_224"
          ]
        },
        "linked_traditions": [
          "tradition.iran224.zoroastrian_mazdaism",
          "tradition.iran224.parthian_iranian_kingship_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "阿 尔 达 希 尔 一 世/萨 珊 王 宫/军 队/琐 罗 亚 斯 德 祭 司"
        ],
        "organizations": [
          "阿 尔 达 希 尔 一 世/萨 珊 王 宫/军 队/琐 罗 亚 斯 德 祭 司"
        ],
        "institutions": [
          "institution.iran224.ardashir_sasanian_court"
        ],
        "channels": [
          "Ardashīr–Ērānšahr（阿 尔 达 希 尔/萨 珊 初 立 秩 序）"
        ],
        "patrons": [
          "萨 珊 王 宫/神 庙"
        ],
        "actions": [
          "征 战/击 败 帕 提 亚/税 制/土 地 登 记/铸 币/火 祭/赐 赠 神 庙"
        ],
        "texts_slogans": [
          "萨 珊 王 号/阿 契 美 尼 德 记 忆/王 权 神 授"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "琐 罗 亚 斯 德 祭 司/书 吏/军 队/部 分 帕 提 亚 贵 族"
        ],
        "opponents": [
          "帕 提 亚 贵 族 残 余/罗 马/阿 拉 伯（后 起）/内 部 反 对"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "萨 珊 王/贵 族/祭 司/书 吏/军 队 派 系"
        ],
        "recent_evidence": [
          "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 224 入口 秩序"
        ],
        "status": {
          "state": "organized（224；入口 当前）",
          "evidence": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "sources": [
          "Tabari 1999"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "path": "224 入口 → 沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
          "seat_refs": [
            "seat.west-asia-north-africa.iranian-empire"
          ],
          "year_window": [
            224
          ]
        },
        "notes": "不作 萨 珊=单 一 专 制/帝 国 全 盛 已 到；224 仅 初 立；不 写 651/阿 拉 伯 已 到"
      },
      {
        "id": "current.iran224.sasanian_maguz_order",
        "context": {
          "region": "OZ-06",
          "era": "B2",
          "year": 224,
          "band_id": "B2",
          "seat": "seat.west-asia-north-africa.iranian-empire",
          "society": "224：阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）",
          "conditions": [
            "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
            "萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司/书 吏—帕 提 亚 贵 族 残 余—村 社/农 民/工 匠/商 人"
          ],
          "carriers": [
            "琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余/农 民/工 匠/商 人/妇 女"
          ]
        },
        "local_name": "Mowbed–agrarian 秩 序（琐 罗 亚 斯 德 祭 司/村 社/税 制 秩 序）",
        "gloss": "琐 罗 亚 斯 德 祭 司 以 火 祭/神 庙 地 产/祭 仪/文 书/正 统 支 持 萨 珊 王 权；村 社/农 民/工 匠/商 人 纳 税/劳 役/兵 役；少 数 宗 教 群 体 并 存/张 力",
        "claims": {
          "authority": "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷 以 军队/官僚/宗教 治 波 斯/法 尔 斯/两 河/伊 朗 高 原；受 琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会/村社 约束",
          "obligation": "农 民/佃 农 纳 税/劳 役/兵 役；工 匠/商 人；奴 隶；妇 女 家 务/照 料",
          "wealth_labor": "农 业/灌 溉/丝 路 贸 易/银 币（dirham）/税 制/神 庙 地 产",
          "family_gender": "224：阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷—琐 罗 亚 斯 德 祭 司（mowbed）/书 吏/帕 提 亚 贵 族 残 余/贵 族 议 会—伊 朗 农 民/佃 农/工 匠/商 人/奴 隶/妇 女；犹 太/基 督 徒/摩 尼 教 徒（后 起）",
          "sacred_ritual": "琐 罗 亚 斯 德 教/阿 胡 拉 马 兹 达/火 祭/祭 司（mowbed）/经 典（Avesta）/王 权 神 授",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.iran224.zoroastrian_mazdaism",
            "tradition.iran224.parthian_iranian_kingship_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tabari 1999 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.iran224.i224_224"
          ]
        },
        "linked_traditions": [
          "tradition.iran224.zoroastrian_mazdaism",
          "tradition.iran224.parthian_iranian_kingship_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余/农 民/工 匠/商 人/妇 女"
        ],
        "organizations": [
          "琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余/农 民/工 匠/商 人/妇 女"
        ],
        "institutions": [
          "institution.iran224.ardashir_sasanian_court"
        ],
        "channels": [
          "Mowbed–agrarian 秩 序（琐 罗 亚 斯 德 祭 司/村 社/税 制 秩 序）"
        ],
        "patrons": [
          "萨 珊 王/神 庙/贵 族"
        ],
        "actions": [
          "火 祭/神 庙 地/税 收/文 书/正 统/农 耕/贸 易/兵 役"
        ],
        "texts_slogans": [
          "阿 维 斯 塔/火 坛/王 权 神 授/正 统"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "琐 罗 亚 斯 德 祭 司/书 吏/部 分 贵 族"
        ],
        "opponents": [
          "帕 提 亚 贵 族 残 余/农 民 抗 税/其 他 宗 教 群 体/王 权 干 预"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "琐 罗 亚 斯 德 祭 司/帕 提 亚 贵 族 残 余/村 社 派 系"
        ],
        "recent_evidence": [
          "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 224 入口 秩序"
        ],
        "status": {
          "state": "organized（224；入口 当前）",
          "evidence": "萨 珊 铭 文/钱 币/帕 拉 维 文 书/后 起 编 年/考 古/研 究"
        },
        "sources": [
          "Tabari 1999"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "波 斯/法 尔 斯/两 河/伊 朗 高 原 及 周边",
          "path": "224 入口 → 沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
          "seat_refs": [
            "seat.west-asia-north-africa.iranian-empire"
          ],
          "year_window": [
            224
          ]
        },
        "notes": "不 写 琐 罗 亚 斯 德=单 一 铁 板/萨 珊=单 一 宗 教 狂 热；写 合 作/张 力/差 异/能 动"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.iran224.arab_conquest_candidate",
        "local_name": "阿 拉 伯 征 服/651 萨 珊 灭（后 起/条 件 性）",
        "gloss": "651 阿 拉 伯 穆 斯 林 征 服 萨 珊 波 斯；后 起/条 件 性；224 未 发 生",
        "carriers": [
          "阿 拉 伯 穆 斯 林 军 队/伊 斯 兰 哈 里 发 国/波 斯 地 方 势 力"
        ],
        "conditions": [
          "651 后 起；224 未 发 生"
        ],
        "appears_if": [
          "iran224_arab_conditions"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "notes": "候 选 人；224 不 写 651/阿 拉 伯 已 到"
      }
    ],
    "programs": [
      {
        "program_id": "program.iran224.sasanian_restoration_program",
        "emic_name": "Ardashīr–Šāhnāme（萨 珊 王 统/初 立 秩 序）",
        "gloss": "224 以 阿 尔 达 希 尔/萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司/贵 族 建 萨 珊 王 权",
        "source_current_refs": [
          "current.iran224.ardashir_sasanian_order",
          "current.iran224.sasanian_maguz_order"
        ],
        "tradition_refs": [
          "tradition.iran224.zoroastrian_mazdaism",
          "tradition.iran224.parthian_iranian_kingship_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "击 败 帕 提 亚 后 需 琐 罗 亚 斯 德 祭 司/贵 族/军 队/书 吏/村 社 支 持 建 立 萨 珊 王 权",
        "claims": [
          "以 萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司 建 王 权"
        ],
        "goals": [
          {
            "claim": "以 战 功/王 统/琐 罗 亚 斯 德 祭 司/税 制 确 立 阿 尔 达 希 尔 王 权",
            "priority": "首要"
          }
        ],
        "means": [
          "征 战/王 统/火 祭/神 庙 赐 赠/税 制/土 地 登 记/铸 币"
        ],
        "timetable": "224—264；沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
        "supporters": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites"
        ],
        "bearers": [
          "actor.iran224.ardashir_court"
        ],
        "organizations": [
          "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷"
        ],
        "patrons": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites"
        ],
        "beneficiaries": [
          "actor.iran224.ardashir_court"
        ],
        "burden_bearers": [
          "actor.iran224.iranian_peasants_merchants"
        ],
        "opponents": [
          "帕 提 亚 贵 族 残 余/罗 马/内 部 反 对"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.iran224.maguz_land_tax",
            "relation.iran224.parthian_roman_frontier"
          ],
          "G": [
            "goal_cluster.iran224.iran224_order"
          ],
          "P": [
            "policy.iran224.sasanian_land_tax_reform",
            "policy.iran224.maguz_temple_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "cannot_if": [
            "无 224 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.iran224.1",
            "statement": "224 以 阿 尔 达 希 尔/萨 珊 血 统/阿 契 美 尼 德 记 忆/战 功/琐 罗 亚 斯 德 祭 司/贵 族 建 萨 珊 王 权",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "224—264",
          "era_band": "B2",
          "year_start": 224,
          "year_end": 264,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 萨 珊=单 一 专 制/帝 国 全 盛；224 仅 初 立"
      },
      {
        "program_id": "program.iran224.maguz_land_tax_program",
        "emic_name": "Mowbed–kharāj（琐 罗 亚 斯 德 祭 司/土 地 税 秩 序）",
        "gloss": "以 琐 罗 亚 斯 德 祭 司/火 祭/神 庙 地 产/土 地 登 记/税 制/村 社 合 作 巩 固 王 权/正 统",
        "source_current_refs": [
          "current.iran224.sasanian_maguz_order",
          "current.iran224.ardashir_sasanian_order"
        ],
        "tradition_refs": [
          "tradition.iran224.zoroastrian_mazdaism",
          "tradition.iran224.parthian_iranian_kingship_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "萨 珊 需 税 收/土 地/琐 罗 亚 斯 德 正 统 以 稳 定 王 权 与 村 社",
        "claims": [
          "以 琐 罗 亚 斯 德 祭 司/神 庙/土 地 登 记/税 制 巩 固 王 权"
        ],
        "goals": [
          {
            "claim": "以 火 祭/神 庙 地/土 地 登 记/税 制 增 强 王 权 与 正 统",
            "priority": "首要"
          }
        ],
        "means": [
          "火 祭/神 庙 授 权/土 地 登 记/税 制/书 吏/村 社 征 调"
        ],
        "timetable": "224—264；沙 普 尔/沙 普 尔 二 世/651 阿 拉 伯 征 服/伊 斯 兰 后 起",
        "supporters": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites"
        ],
        "bearers": [
          "actor.iran224.maguz_parthian_elites"
        ],
        "organizations": [
          "阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷"
        ],
        "patrons": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites"
        ],
        "beneficiaries": [
          "actor.iran224.ardashir_court"
        ],
        "burden_bearers": [
          "actor.iran224.iranian_peasants_merchants"
        ],
        "opponents": [
          "帕 提 亚 贵 族 残 余/农 民 抗 税/其 他 宗 教 群 体"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.iran224.maguz_land_tax",
            "relation.iran224.parthian_roman_frontier"
          ],
          "G": [
            "goal_cluster.iran224.iran224_order"
          ],
          "P": [
            "policy.iran224.sasanian_land_tax_reform",
            "policy.iran224.maguz_temple_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "cannot_if": [
            "无 224 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.iran224.2",
            "statement": "以 琐 罗 亚 斯 德 祭 司/火 祭/神 庙 地 产/土 地 登 记/税 制/村 社 合 作 巩 固 王 权/正 统",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari 1999",
              "Daryaee 2009"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "224—264",
          "era_band": "B2",
          "year_start": 224,
          "year_end": 264,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不 作 琐 罗 亚 斯 德=单 一 铁 板/萨 珊=单 一 宗 教 狂 热；写 合 作/张力/差异"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.iran224.iran224_order",
        "seat_ref": "seat.west-asia-north-africa.iranian-empire",
        "statement": "224 建 立/维 持 萨 珊 初 立 秩 序：阿 尔 达 希 尔 一 世/宫 廷—琐 罗 亚 斯 德 祭 司/书 吏—帕 提 亚 贵 族 残 余—村 社/农 民/工 匠/商 人；以 战 功/王 统/火 祭/税 制/贵 族 议 会 维 系",
        "genealogy": {
          "program_refs": [
            "program.iran224.sasanian_restoration_program",
            "program.iran224.maguz_land_tax_program"
          ],
          "current_refs": [
            "current.iran224.ardashir_sasanian_order",
            "current.iran224.sasanian_maguz_order"
          ],
          "tradition_refs": [
            "tradition.iran224.zoroastrian_mazdaism",
            "tradition.iran224.parthian_iranian_kingship_custom"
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
            "帕 提 亚 阿 尔 沙 克 王 朝/阿 契 美 尼 德 遗 产/希 腊 化 王 国"
          ]
        },
        "supporters": [
          "actor.iran224.ardashir_court"
        ],
        "payers": [
          "actor.iran224.iranian_peasants_merchants"
        ],
        "opponents": [
          "帕 提 亚 贵 族 残 余/罗 马/内 部 反 对"
        ],
        "promise": "阿 尔 达 希 尔 以 战 功/王 统/保 护/神 庙 赐 赠/税 制 换 琐 罗 亚 斯 德 祭 司/书 吏/贵 族 归 服/合 作 与 农 民 租 税/兵 役",
        "criteria": [
          {
            "criterion": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊",
            "test": "fact.iran224.i224_224"
          },
          {
            "criterion": "琐 罗 亚 斯 德 祭 司/土 地 税 制 在 行",
            "test": "fact.iran224.i224_tax"
          }
        ],
        "tensions": [
          "萨 珊 王 权/琐 罗 亚 斯 德 祭 司 正 统 vs 帕 提 亚 贵 族/村 社 自 治/其 他 宗 教",
          "税 制/劳 役/兵 役 vs 农 民/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体 生 计/信 仰"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 224 读 作 阿 尔 达 希 尔/琐 罗 亚 斯 德 祭 司/帕 提 亚 贵 族 残 余/村 社 多 方 联 盟 与 张 力 的 萨 珊 初 立 而 非 单 一 专 制 或 宗 教 铁 板"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Tabari 1999"
        ],
        "horizon": "224—约270（阿 尔 达 希 尔/萨 珊 初 立；后 起 沙 普 尔/651/阿 拉 伯）",
        "notes": "不 写 651 萨 珊 灭/阿 拉 伯 已 到/帝 国 全 盛/萨 珊=单 一 专 制/琐 罗 亚 斯 德=单 一 铁 板/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.iran224.sasanian_land_tax_reform",
        "domain": "tax_corvee",
        "name": "萨 珊 土 地 登 记/税 制 与 琐 罗 亚 斯 德 火 祭 协 调（入口 可 提 执行 模 板）",
        "proposed_by": "actor.iran224.ardashir_court",
        "forum_requirements": [
          "venue.iran224.fars_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.iran224.ardashir_court"
        ],
        "clauses": [
          "萨 珊 王/书 吏 登 记 土 地/税 制/村 社/贵 族 地 产；琐 罗 亚 斯 德 祭 司 以 火 祭/神 庙 授 权 正 当 化；农 民/村 社 纳 税/劳 役/兵 役"
        ],
        "payments": {
          "who_pays": [
            "村社/农民/工匠/下层（租税/劳役 成本）"
          ],
          "who_benefits": [
            "统治 者/上层/中介"
          ],
          "unaccounted": [
            "妇女/儿童/下层 的 劳役/照料 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "conditions": [
          "iran224_ardashir_order_holds",
          "iran224_maguz_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "萨 珊 土 地 登 记/税 制 与 琐 罗 亚 斯 德 火 祭 协 调（入口 可 提 执行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
            "outcome": "萨 珊 土 地 登 记/税 制 与 琐 罗 亚 斯 德 火 祭 协 调（入口 可 提 执行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tabari 1999"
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
            "B2"
          ],
          "years": [
            224
          ],
          "facts": [
            "iran224_ardashir_order_holds",
            "iran224_maguz_order_holds"
          ],
          "note": "入口 年 224 当前；后起 条件性。"
        },
        "program_refs": [
          "program.iran224.sasanian_restoration_program",
          "program.iran224.maguz_land_tax_program"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.iran224.ardashir_court",
          "requires": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "sasanian_dirham",
              "op": "add",
              "value": 30000,
              "unit": "dirham（银，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.iran224.ardashir_court"
            ],
            "who_executes": [
              "actor.iran224.ardashir_court"
            ],
            "who_bears": [
              "actor.iran224.iranian_peasants_merchants"
            ],
            "harms": [
              "村 社/农 民/佃 农/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体 的 租 税/劳 役/兵 役/宗 教 压 力 成本"
            ],
            "text_concise": "萨 珊 王/书 吏 登 记 土 地/税 制，琐 罗 亚 斯 德 祭 司 以 火 祭 授 权；sasanian_dirham 增，村 社/农 民/工 匠/商 人 承担 租 税/劳 役 成本",
            "text_explicit": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊 后，王/书 吏 登 记 土 地/税 制，琐 罗 亚 斯 德 祭 司 以 火 祭/神 庙 授 权 正 当 化；sasanian_dirham 增（估算），王/宫 廷/祭 司/书 吏/贵 族 得 利，村 社/农 民/工 匠/商 人/奴 隶/妇 女 承担 租 税/劳 役/兵 役 成本；条件性 结果。"
          }
        }
      },
      {
        "id": "policy.iran224.maguz_temple_custom",
        "domain": "religion",
        "name": "琐 罗 亚 斯 德 火 祭/神 庙 地 产 惯 例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.iran224.ardashir_court",
        "forum_requirements": [
          "venue.iran224.fars_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.iran224.ardashir_court"
        ],
        "clauses": [
          "萨 珊 王 按 惯 例 向 火 庙/琐 罗 亚 斯 德 祭 司 赐 赠 土 地/谷 物；祭 司 以 火 祭/王 权 神 授/文 书 支 持 萨 珊 王 权"
        ],
        "payments": {
          "who_pays": [
            "村社/农民/工匠/下层（租税/劳役 成本）"
          ],
          "who_benefits": [
            "统治 者/上层/中介"
          ],
          "unaccounted": [
            "妇女/儿童/下层 的 劳役/照料 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "conditions": [
          "iran224_ardashir_order_holds",
          "iran224_maguz_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "琐 罗 亚 斯 德 火 祭/神 庙 地 产 惯 例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊（阿 尔 达 希 尔 一 世（Ardashīr I）/萨 珊 王/宫 廷；波 斯/法 尔 斯/两 河/伊 朗 高 原）",
            "outcome": "琐 罗 亚 斯 德 火 祭/神 庙 地 产 惯 例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tabari 1999"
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
            "B2"
          ],
          "years": [
            224
          ],
          "facts": [
            "iran224_ardashir_order_holds",
            "iran224_maguz_order_holds"
          ],
          "note": "入口 年 224 当前；后起 条件性。"
        },
        "program_refs": [
          "program.iran224.sasanian_restoration_program",
          "program.iran224.maguz_land_tax_program"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.iran224.ardashir_court",
          "requires": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "grain_kharwar",
              "op": "add",
              "value": 5000,
              "unit": "kharwar（谷物，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.iran224.maguz_temple_share",
        "clauseId": "clause.iran224.maguz_temple_share",
        "policyRef": "policy.iran224.maguz_temple_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 224,
        "proposedBy": "actor.iran224.ardashir_court",
        "forum": "venue.iran224.fars_court",
        "executors": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites",
          "actor.iran224.iranian_peasants_merchants"
        ],
        "payments": {
          "who_pays": [
            "村社/农民/工匠/下层（租税/劳役）"
          ],
          "who_benefits": [
            "统治 者/上层/中介"
          ],
          "unaccounted": [
            "妇女/儿童/下层 的 劳役/照料 成本"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "224 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.iran224.sasanian_restoration_program",
          "program.iran224.maguz_land_tax_program"
        ],
        "evidence_refs": [
          "Tabari 1999"
        ],
        "execution": {
          "executor": "actor.iran224.ardashir_court",
          "requires": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "sasanian_dirham",
              "op": "add",
              "value": 20000,
              "unit": "dirham（银，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.iran224.village_share",
        "obligationId": "obligation.iran224.village_share",
        "instance": "relation.iran224.maguz_land_tax",
        "type": "萨 珊 王/琐 罗 亚 斯 德 祭 司/贵 族—村 社/农 民—租 税/劳 役/祭 仪（224）",
        "terms": "伊 朗 村 社 农 民/佃 农/工 匠/商 人/奴 隶 按 土 地/收 获/惯 例 向 王/神 庙/贵 族 纳 租 税/劳 役/兵 役",
        "status": "active",
        "addedYear": 224,
        "execution": {
          "executor": "actor.iran224.ardashir_court",
          "requires": [
            "fact.iran224.i224_224",
            "fact.iran224.i224_tax"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "grain_kharwar",
              "op": "add",
              "value": 4000,
              "unit": "kharwar（谷物，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.iran224.village_burden",
        "who_orders": [
          "actor.iran224.ardashir_court"
        ],
        "who_executes": [
          "actor.iran224.ardashir_court",
          "actor.iran224.maguz_parthian_elites"
        ],
        "who_bears": [
          "actor.iran224.iranian_peasants_merchants"
        ],
        "harms": [
          "村 社/农 民/佃 农/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体 的 租 税/劳 役/兵 役/宗 教 压 力 成本"
        ],
        "magnitude": {
          "basis": "224 伊 朗/两 河/法 尔 斯；人 口/产 出 无 统计；按 村 社/税 册/神 庙 估 算"
        },
        "distribution": "按 阶 层/宗 教/性别 分层：萨 珊 王/宫 廷/琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余/神 庙 上 层 得 土 地/租 税/祭 仪/正 统/兵 权；村 社/农 民/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体 承担 租 税/劳 役/兵 役/宗 教 压 力",
        "text_concise": "224 萨 珊 初 立 成本 落 村 社/农 民/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体；萨 珊 王/宫 廷/琐 罗 亚 斯 德 祭 司/书 吏/贵 族 得 土 地/租 税/祭 仪/正 统",
        "text_explicit": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊：萨 珊 王/宫 廷/琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余/神 庙 上 层 得 土 地/租 税/祭 仪/正 统；村 社/农 民/佃 农/工 匠/商 人/奴 隶/妇 女/犹 太 人/基 督 徒 承担 租 税/劳 役/兵 役/宗 教 压 力 成本；条件性 结果，不 写 651 已 到/萨 珊=单 一 专 制/琐 罗 亚 斯 德=铁 板。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Tabari 1999"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "阿 尔 达 希 尔/萨 珊/琐 罗 亚 斯 德 复 兴 记 忆；后 世 伊 斯 兰/伊 朗/欧 洲 史 学 以 萨 珊=单 一 专 制 帝 国/琐 罗 亚 斯 德 神 权 重 述 需 审 慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "萨 珊 王/宫 廷/琐 罗 亚 斯 德 祭 司/书 吏/帕 提 亚 贵 族 残 余 的 土 地/租 税/祭 仪（估算）"
          ],
          "uncounted": [
            "村 社/农 民/工 匠/商 人/奴 隶/妇 女/少 数 宗 教 群体 的 租 税/劳 役/兵 役/宗 教 压 力 成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.iran224.i224_224",
        "region_id": "OZ-06",
        "domain": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊",
        "aspect": "organization",
        "statement": "224 阿 尔 达 希 尔 一 世（Ardashīr I）击 败 帕 提 亚/建 萨 珊（传 统/争 议 细 节）",
        "evidence": "萨 珊 铭 文/钱 币/后 起 编 年/考 古/研 究；年 代/战 役 细 节 有 争 议",
        "carrier": [
          "actor.iran224.ardashir_court"
        ],
        "constraint": "萨 珊 王 权 受 帕 提 亚 贵 族/琐 罗 亚 斯 德 祭 司/军 队/村 社 约 束",
        "trend": {
          "direction": "improving",
          "evidence": "224 初 立；后 起 沙 普 尔/651 阿 拉 伯 条 件 性"
        },
        "valid_from": 224,
        "valid_to": 264,
        "sources": [
          "Tabari 1999"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.iran224.i224_tax",
        "region_id": "OZ-06",
        "domain": "224 阿 尔 达 希 尔 击 败 帕 提 亚/建 萨 珊",
        "aspect": "people",
        "statement": "萨 珊 土 地 登 记/税 制/琐 罗 亚 斯 德 火 祭/神 庙 地 产/书 吏/帕 提 亚 贵 族 残 余/村 社 农 民 租 税/劳 役/兵 役",
        "evidence": "萨 珊 铭 文/帕 拉 维 文 书/钱 币/后 起 编 年/研究",
        "carrier": [
          "actor.iran224.maguz_parthian_elites",
          "actor.iran224.iranian_peasants_merchants"
        ],
        "constraint": "农 民/村 社 税 负/劳 役/兵 役 重；少 数 宗 教 群体/被 迫 改 宗/迁 徙；逃 匿/抗 税/起 义",
        "trend": {
          "direction": "stable",
          "evidence": "224 税 制/火 祭/贵 族；后 起 变 化 条 件 性"
        },
        "valid_from": 224,
        "valid_to": 264,
        "sources": [
          "Tabari 1999"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "sasanian_dirham",
        "value": 800000,
        "unit": "dirham（银，估算/模拟）",
        "year": 224,
        "note": "224 萨 珊 银 币/税 收 流 动（估算/示意）。"
      },
      {
        "region": "OZ-06",
        "register": "grain_kharwar",
        "value": 300000,
        "unit": "kharwar（谷物，估算/模拟）",
        "year": 224,
        "note": "224 伊 朗 农 业 谷 物 产 出（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.iran224.dirham_tax_flow",
        "region": "OZ-06",
        "register": "sasanian_dirham",
        "op": "add",
        "value": 30000,
        "unit": "dirham（银，估算/模拟）",
        "requires": [
          "fact.iran224.i224_tax"
        ],
        "startYear": 224,
        "endYear": 304,
        "note": "224—304 萨 珊 税 收/银 币 流 动（估算）。"
      },
      {
        "id": "flow.iran224.grain_flow",
        "region": "OZ-06",
        "register": "grain_kharwar",
        "op": "add",
        "value": 6000,
        "unit": "kharwar（谷物，估算/模拟）",
        "requires": [
          "fact.iran224.i224_tax"
        ],
        "startYear": 224,
        "endYear": 304,
        "note": "224—304 谷 物 产 出 流 动（估算）。"
      }
    ],
    "conditions": {
      "iran224_ardashir_order_holds": true,
      "iran224_maguz_order_holds": true,
      "iran224_army_order_holds": true,
      "iran224_parthian_resistance": false,
      "iran224_arab_conditions": false,
      "iran224_roman_conditions": false,
      "iran224_manichaean_conditions": false,
      "iran224_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
