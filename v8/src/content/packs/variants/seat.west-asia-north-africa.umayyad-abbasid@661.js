// W10 多年入口变体（v8-writer-west-south）：seat.west-asia-north-africa.umayyad-abbasid @ 661；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.west-asia-north-africa.umayyad-abbasid",
    "dossier_ref": "dossier.west-asia-north-africa.umayyad-abbasid.661",
    "area_era_ref": "OZ-06-B3",
    "start_year": 661,
    "entry_year": 661,
    "entry_period": "E4",
    "arena": {
      "forums": [
        "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女：任免/财政/仪式/军事",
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
      "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族",
      "阿拉伯 部族 军队/叙利亚 书吏/总督",
      "叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.um661.um661_order"
    ],
    "initial_current_refs": [
      "current.um661.muawiya_kingship",
      "current.um661.mawali_dhimmi_order"
    ],
    "in_force_policies": [
      "clause.um661.jund_iqta_custom"
    ],
    "actor_refs": [
      "actor.um661.umayyad_court",
      "actor.um661.arab_tribal_army",
      "actor.um661.mawali_dhimmis"
    ],
    "entry_card": {
      "who_rules": "661 穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；阿拉伯 部族 军队/叙利亚 书吏/总督 共治",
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
        "661 穆阿维叶 称 哈里发/建 倭马亚 王朝"
      ],
      "paths": [
        "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B3；大马士革/叙利亚—伊拉克—埃及）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "661—约700（穆阿维叶/倭马亚 初立；后起 阿拔斯750/巴格达/安达卢斯）",
    "visibility": "public",
    "composite_note": "661 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.um661.seat.661",
        "statement": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
        "evidence_status": "debated",
        "source_refs": [
          "Tabari",
          "Hawting 1986"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.um661.661",
        "note": "661 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "661 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "早期 文书/纸钞/钱币/铭文/后起 编年/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（661 倭马亚；base 750/阿拔斯 未动）。不写 阿拔斯 750/巴格达 已到；来源 Tabari/Hawting/Kennedy/Morony/Crone。",
    "name": "倭马亚（661）"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.umayyad-abbasid.661",
    "names": {
      "endonym": "al-Khilāfa al-Umawiyya（倭马亚 哈里发国；661 穆阿维叶）",
      "exonyms": [
        "倭马亚"
      ],
      "period": "661—约700（本席 当前；倭马亚 初立；后起 阿拔斯 750/巴格达）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "661 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "早期 文书/纸钞/钱币/铭文/后起 编年/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "早期 文书/纸钞/钱币/铭文/后起 编年/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.um661.um661_661",
      "fact.um661.um661_kharaj_order"
    ],
    "relation_instances": [
      "relation.um661.kharaj_tax",
      "relation.um661.tribal_military_pay"
    ],
    "tradition_refs": [
      "tradition.um661.arab_tribal_custom",
      "tradition.um661.umayyad_islam"
    ],
    "actor_refs": [
      "actor.um661.umayyad_court",
      "actor.um661.arab_tribal_army",
      "actor.um661.mawali_dhimmis"
    ],
    "institution_refs": [
      "institution.um661.umayyad_fiscal_diwan"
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
        "from": "正统 哈里发 时期/阿里—穆阿维叶 内战",
        "to": "seat.west-asia-north-africa.umayyad-abbasid",
        "type": "穆阿维叶 称 哈里发/建 倭马亚 王朝",
        "year": 661,
        "note": "661 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.umayyad-abbasid"
    ],
    "currents_by_era": [
      {
        "era": "B3",
        "year_start": 661,
        "year_end": 701,
        "current_ref": "current.um661.muawiya_kingship",
        "note": "穆阿维叶 称 哈里发/建 倭马亚 王朝 入口 active"
      }
    ],
    "sources": [
      {
        "label": "al-Ṭabarī, The History of al-Ṭabarī, Vol. XVIII–XX (trans. Michael G. Morony et al., State University of New York Press, 1987–1989)",
        "type": "primary",
        "note": "早期 伊斯兰 编年（一手 史料 译本）。"
      },
      {
        "label": "G. R. Hawting, The First Dynasty of Islam: The Umayyad Caliphate AD 661–750 (Croom Helm, 1986; 2nd ed. Routledge, 2000)",
        "type": "secondary",
        "note": "倭马亚 通史/穆阿维叶/部族/财政/宗教。"
      },
      {
        "label": "Hugh Kennedy, The Prophet and the Age of the Caliphates (3rd ed., Routledge, 2016)",
        "type": "secondary",
        "note": "早期 哈里发 国家/倭马亚/行政/军队。"
      },
      {
        "label": "Michael G. Morony, Iraq after the Muslim Conquest (Princeton University Press, 1984)",
        "type": "secondary",
        "note": "伊拉克 征服 后 社会/税制/书吏/dhimmi。"
      },
      {
        "label": "Patricia Crone, Slaves on Horses: The Evolution of the Islamic Polity (Cambridge University Press, 1980)",
        "type": "secondary",
        "note": "阿拉伯 部族/军队/倭马亚 政治 结构。"
      }
    ],
    "evidence": [
      {
        "id": "ev.um661.dossier.661",
        "statement": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
        "evidence_status": "debated",
        "source_refs": [
          "Tabari",
          "Hawting 1986",
          "Kennedy 2016"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.um661.661",
        "note": "661 年代/人物/制度 细节 有 争议"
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
      "若 661 未发生 穆阿维叶 称 哈里发/建 倭马亚 王朝，走向 可能 不同"
    ],
    "must_not_collapse": [
      "661 不写阿拔斯 750/巴格达 已到；不写 阿拉伯=单一/伊斯兰=铁板/倭马亚=纯粹 世俗/绝对 独断"
    ],
    "key_debates": [
      "661 穆阿维叶 称 哈里发 年代/世袭 继承 争议/部族 协商/倭马亚 世俗 性/税制 连续性 有 争议"
    ],
    "sensitivity_notes": [
      [
        "村社/农民/mawali/dhimmi/妇女：不写 被动/单一；写 税负/劳役/歧视/改宗/抵抗/能动",
        "阿拉伯/部族/伊斯兰：不写 单一 民族/部族 原始/伊斯兰 铁板/倭马亚 纯 世俗；写 部族 内斗/协商/张力"
      ]
    ],
    "avoid_list": [
      "750 阿拔斯 革命/巴格达/安达卢斯/阿拔斯 盛期/十字军/奥斯曼/蒙古 已发生"
    ],
    "notes": "只覆盖 661 倭马亚 入口；后起 阿拔斯 750/巴格达/安达卢斯 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.um661.umayyad_court",
        "name": "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.um661.kharaj_tax",
            "relation.um661.tribal_military_pay"
          ],
          "identity": "穆阿维叶（661）/倭马亚 哈里发/叙利亚 阿拉伯 军事贵族；大马士革",
          "org": "倭马亚 宫廷/部族 显贵/叙利亚 军队"
        },
        "resources": [
          "哈里发 权威/军队/地税/吉兹亚/大马士革"
        ],
        "organization": {
          "type": "倭马亚 宫廷/部族 显贵/叙利亚 军队",
          "reach": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "哈里发 令/部族 协商/任命 总督/铸币/赐封"
        ],
        "exit_options": [
          "被 废/被 刺/内战 败"
        ],
        "venues": [
          "venue.um661.damascus_court"
        ],
        "demands": [
          "部族/军队 忠诚；书吏 收税；地方 精英 合作"
        ],
        "red_lines": [
          "军队 哗变/部族 抗命/行省 起义"
        ],
        "posture": "以 部族 协商/叙利亚 军队/地税/赐封 治 倭马亚；受 部族/书吏/地方 精英 约束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.um661.1",
            "statement": "穆阿维叶（661）/倭马亚 哈里发/叙利亚 阿拉伯 军事贵族；大马士革",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "notes": "以 部族 协商/叙利亚 军队/地税/赐封 治 倭马亚；受 部族/书吏/地方 精英 约束"
      },
      {
        "id": "actor.um661.arab_tribal_army",
        "name": "阿拉伯 部族 军队（qays/kalb 等）/叙利亚 士兵/总督",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.um661.kharaj_tax",
            "relation.um661.tribal_military_pay"
          ],
          "identity": "阿拉伯 部族 士兵/军官/叙利亚 行省 总督；军饷/征战/驻扎",
          "org": "部族 军队/行省 驻军/军饷 网络"
        },
        "resources": [
          "军队/战马/部族 忠诚/军饷/行省"
        ],
        "organization": {
          "type": "部族 军队/行省 驻军/军饷 网络",
          "reach": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "军役/军饷/部族 协商/叛离/起义"
        ],
        "exit_options": [
          "叛离/投靠 反对派/被 裁撤"
        ],
        "venues": [
          "venue.um661.damascus_court"
        ],
        "demands": [
          "军饷/土地/战利品/部族 荣誉"
        ],
        "red_lines": [
          "欠 军饷/夺 战利品/侮辱 部族"
        ],
        "posture": "以 军役/部族 忠诚 换 军饷/战利品；与 哈里发 合作/叛离",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.um661.2",
            "statement": "阿拉伯 部族 士兵/军官/叙利亚 行省 总督；军饷/征战/驻扎",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "notes": "以 军役/部族 忠诚 换 军饷/战利品；与 哈里发 合作/叛离"
      },
      {
        "id": "actor.um661.mawali_dhimmis",
        "name": "叙利亚/伊拉克/埃及 农民/工匠/商人/mawali/dhimmi/基督徒/犹太/琐罗亚斯德",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.um661.kharaj_tax",
            "relation.um661.tribal_military_pay"
          ],
          "identity": "农民/工匠/商人/mawali/dhimmi；纳 地税/吉兹亚/劳役；改宗/服役/贸易",
          "org": "村社/地主/城市 行会/宗教 社群"
        },
        "resources": [
          "谷粮/劳役/地税/吉兹亚/手工/贸易/地方 知识"
        ],
        "organization": {
          "type": "村社/地主/城市 行会/宗教 社群",
          "reach": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 税/逃匿/抗税/起义/改宗/请愿"
        ],
        "exit_options": [
          "逃匿/迁徙/改宗/依附 强人"
        ],
        "venues": [
          "venue.um661.damascus_court"
        ],
        "demands": [
          "减 税/保护/信仰 空间/安全"
        ],
        "red_lines": [
          "过重 税/歧视/夺地/强迫 改宗"
        ],
        "posture": "以 村社/宗教 社群 生产/贸易；向 哈里发/地主 纳 地税/吉兹亚；遇重压 逃匿/抗税/改宗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.um661.3",
            "statement": "农民/工匠/商人/mawali/dhimmi；纳 地税/吉兹亚/劳役；改宗/服役/贸易",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "notes": "以 村社/宗教 社群 生产/贸易；向 哈里发/地主 纳 地税/吉兹亚；遇重压 逃匿/抗税/改宗"
      }
    ],
    "relations": [
      {
        "id": "relation.um661.kharaj_tax",
        "region_id": "OZ-06",
        "sector": "倭马亚 哈里发/总督—村社/农民—地税/吉兹亚（661）",
        "type": "哈里发—村社—地税/吉兹亚",
        "fields": {
          "possession_control": "叙利亚/伊拉克 土地 由 村社/地主 使用；哈里发 以 地税/赐封/部族 分封 介入",
          "labor_coercion_consent": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "surplus_extraction": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "穆阿维叶 以 部族 协商/军功/叙利亚 军队/部分 圣门弟子 得 正统；倭马亚 家族 世袭；部族 内斗/什叶/哈瓦利吉 反对/行省 抗税/起义"
        },
        "terms": [
          "村社/农民：谷粮/地税/吉兹亚/劳役；哈里发：保护/秩序/部分 减税"
        ],
        "predominance": {
          "status": "倭马亚 哈里发—阿拉伯 部族 军队—叙利亚/伊拉克 书吏—mawali/dhimmi",
          "basis": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "kharaj_dinar",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.um661.um661_661"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "部族 内斗/什叶/哈瓦利吉 反对/行省 抗税/起义"
        ],
        "recent_changes": [
          "661 入口 变化"
        ],
        "sources": [
          "Tabari"
        ],
        "notes": "不作 阿拉伯 征服=单一 恩赐"
      },
      {
        "id": "relation.um661.tribal_military_pay",
        "region_id": "OZ-06",
        "sector": "哈里发—阿拉伯 部族 军队—军饷/战利品/驻军（661）",
        "type": "哈里发—部族 军队—军饷/战利品",
        "fields": {
          "possession_control": "叙利亚/伊拉克 土地 由 村社/地主 使用；哈里发 以 地税/赐封/部族 分封 介入",
          "labor_coercion_consent": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "surplus_extraction": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "穆阿维叶 以 部族 协商/军功/叙利亚 军队/部分 圣门弟子 得 正统；倭马亚 家族 世袭；部族 内斗/什叶/哈瓦利吉 反对/行省 抗税/起义"
        },
        "terms": [
          "部族 军队：军役/忠诚/驻扎；哈里发：军饷/战利品/任命"
        ],
        "predominance": {
          "status": "倭马亚 哈里发—阿拉伯 部族 军队—叙利亚/伊拉克 书吏—mawali/dhimmi",
          "basis": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "kharaj_dinar",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.um661.um661_661"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "部族 内斗/什叶/哈瓦利吉 反对/行省 抗税/起义"
        ],
        "recent_changes": [
          "661 入口 变化"
        ],
        "sources": [
          "Tabari"
        ],
        "notes": "不把 部族 当 铁板；部族 内斗 并写"
      }
    ],
    "institutions": [
      {
        "id": "institution.um661.umayyad_fiscal_diwan",
        "type": "倭马亚 迪万/地税/吉兹亚/铸币/叙利亚 书吏（661 初立）",
        "carrier": "哈里发/叙利亚 书吏/总督/部族 显贵",
        "rules": [
          "哈里发 以 迪万/地税/吉兹亚/铸币/赐封 治 理；需 部族/书吏/地方 精英 配合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.um661.damascus_court"
        ],
        "creation_conditions": [
          "不作 绝对 独断；官僚/部族 中介 留存"
        ],
        "evidence": [
          {
            "id": "ev.inst.um661.1",
            "statement": "倭马亚 迪万/地税/吉兹亚/铸币/叙利亚 书吏（661 初立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tabari",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tabari",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Tabari",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Tabari",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.um661.damascus_court",
        "name": "大马士革/倭马亚 宫廷/军营/迪万（661 初立）",
        "who_enters": [
          "哈里发/王族/部族 贵族/军官/书吏/使节"
        ],
        "procedure": [
          "宫廷 会议/部族 协商/收税/任命/铸币/征战"
        ],
        "veto_points": [
          "部族 抗命/军队 哗变/行省 起义/刺杀"
        ],
        "scope": "大马士革/叙利亚—伊拉克—埃及；661 初立",
        "records_leakage": {
          "records": "早期 文书/钱币/铭文/后起 编年/研究",
          "leakage": "多由 宫廷/部族 上层 书写；村社/农民/mawali/妇女 少记录"
        },
        "active_when": [
          "um661_muawiya_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.um661.1",
            "statement": "大马士革/倭马亚 宫廷/军营/迪万（661 初立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.um661.arab_tribal_custom",
        "local_name": "al-ʿurf al-qabalī（阿拉伯 部族 惯行/谱系）",
        "category": "custom",
        "provenance": {
          "period": "长期（阿拉伯 部族 谱系/协商/荣誉；661 前后）",
          "era_band": "B3",
          "year_start": 600,
          "year_end": 800,
          "region": "OZ-06（大马士革/叙利亚—伊拉克—埃及）"
        },
        "texts": {
          "oral": [
            "部族 谱系/战功 口传/诗歌"
          ],
          "written": [
            "早期 诗歌/谱系 书（后起）/编年"
          ]
        },
        "symbols": [
          "谱系/荣誉/战利品/部族 旗"
        ],
        "concepts": [
          "部族 团结/协商/荣誉/血亲 复仇"
        ],
        "carriers": [
          "部族 首领/贵族/战士/诗人"
        ],
        "institutions": [
          "institution.um661.umayyad_fiscal_diwan"
        ],
        "status": {
          "state": "阿拉伯 部族 上层 主导（661；与 伊斯兰/叙利亚/波斯 传统 并存）",
          "evidence": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "reinterpretation_evidence": [
          "倭马亚 以 部族 协商/谱系/军功 正当化 统治；与 伊斯兰 乌玛 张力"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tabari"
        ],
        "linked_currents": [
          "current.um661.muawiya_kingship",
          "current.um661.mawali_dhimmi_order"
        ],
        "misreadings": [
          "“阿拉伯=单一 民族/部族=原始”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "path": "661 入口 → 阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.umayyad-abbasid"
          ],
          "year_window": [
            661
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.um661.umayyad_islam",
        "local_name": "al-Islām al-umawī（倭马亚 时期 伊斯兰/乌玛 传统）",
        "category": "religion",
        "provenance": {
          "period": "约 610—8c（伊斯兰 兴起；661 倭马亚 时期）",
          "era_band": "B3",
          "year_start": 610,
          "year_end": 800,
          "region": "OZ-06（大马士革/叙利亚—伊拉克—埃及）"
        },
        "texts": {
          "oral": [
            "古兰 诵读/圣训/演说/口传"
          ],
          "written": [
            "古兰/圣训（后起 编纂）/编年/行政 文书"
          ]
        },
        "symbols": [
          "古兰/克尔白/清真寺/哈里发"
        ],
        "concepts": [
          "tawḥīd/乌玛/哈里发/圣门弟子/圣战"
        ],
        "carriers": [
          "哈里发/宗教学者/圣门弟子/穆斯林"
        ],
        "institutions": [
          "institution.um661.umayyad_fiscal_diwan"
        ],
        "status": {
          "state": "哈里发/宗教 学者 主导（661；与 部族 惯行/基督教/犹太/琐罗亚斯德 并存）",
          "evidence": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "reinterpretation_evidence": [
          "后世 阿拔斯/乌里玛 以 倭马亚=世俗 王权 重述；倭马亚 以 哈里发/圣门弟子 正当化"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tabari"
        ],
        "linked_currents": [
          "current.um661.muawiya_kingship",
          "current.um661.mawali_dhimmi_order"
        ],
        "misreadings": [
          "“倭马亚=世俗/非 伊斯兰”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "path": "661 入口 → 阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.umayyad-abbasid"
          ],
          "year_window": [
            661
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.um661.muawiya_kingship",
        "context": {
          "region": "OZ-06",
          "era": "B3",
          "year": 661,
          "band_id": "B3",
          "seat": "seat.west-asia-north-africa.umayyad-abbasid",
          "society": "661：穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女",
          "conditions": [
            "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
            "倭马亚 哈里发—阿拉伯 部族 军队—叙利亚/伊拉克 书吏—mawali/dhimmi"
          ],
          "carriers": [
            "穆阿维叶/倭马亚 宫廷/叙利亚 军事贵族"
          ]
        },
        "local_name": "Mulāk wa-al-khilāfa（穆阿维叶—倭马亚 王权/哈里发 秩序）",
        "gloss": "661 穆阿维叶 称 哈里发/倭马亚 王朝 初立：世袭/部族 协商/叙利亚 军队/地税 吉兹亚",
        "claims": {
          "authority": "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族 以 军队/官僚/宗教 治 大马士革/叙利亚—伊拉克—埃及；受 阿拉伯 部族 军队/叙利亚 书吏/总督/村社 约束",
          "obligation": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "wealth_labor": "叙利亚/伊拉克 农业/地税（kharāj）/贸易；吉兹亚/军饷（ʿaṭāʾ）",
          "family_gender": "661：穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女",
          "sacred_ritual": "伊斯兰/古兰/圣门弟子 传统；叙利亚/埃及 基督徒/犹太/琐罗亚斯德 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.um661.arab_tribal_custom",
            "tradition.um661.umayyad_islam"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tabari 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.um661.um661_661"
          ]
        },
        "linked_traditions": [
          "tradition.um661.arab_tribal_custom",
          "tradition.um661.umayyad_islam"
        ],
        "interface_hooks": [],
        "carriers": [
          "穆阿维叶/倭马亚 宫廷/叙利亚 军事贵族"
        ],
        "organizations": [
          "穆阿维叶/倭马亚 宫廷/叙利亚 军事贵族"
        ],
        "institutions": [
          "institution.um661.umayyad_fiscal_diwan"
        ],
        "channels": [
          "Mulāk wa-al-khilāfa（穆阿维叶—倭马亚 王权/哈里发 秩序）"
        ],
        "patrons": [
          "倭马亚 哈里发/叙利亚 部族"
        ],
        "actions": [
          "世袭 继承/征战/收税/赐封/铸币/部族 协商"
        ],
        "texts_slogans": [
          "哈里发/穆阿维叶 王号"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "阿拉伯 部族 军队/叙利亚 书吏"
        ],
        "opponents": [
          "阿里 家族/什叶/哈瓦利吉/阿拔斯 反对 派"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "倭马亚/部族 贵族/行省 总督 派 系"
        ],
        "recent_evidence": [
          "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 661 入口 秩序"
        ],
        "status": {
          "state": "organized（661；入口 当前）",
          "evidence": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "sources": [
          "Tabari"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "path": "661 入口 → 阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.umayyad-abbasid"
          ],
          "year_window": [
            661
          ]
        },
        "notes": "不作 阿拉伯=单一/倭马亚=纯粹 世俗；世袭/部族 协商 并写"
      },
      {
        "id": "current.um661.mawali_dhimmi_order",
        "context": {
          "region": "OZ-06",
          "era": "B3",
          "year": 661,
          "band_id": "B3",
          "seat": "seat.west-asia-north-africa.umayyad-abbasid",
          "society": "661：穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女",
          "conditions": [
            "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
            "倭马亚 哈里发—阿拉伯 部族 军队—叙利亚/伊拉克 书吏—mawali/dhimmi"
          ],
          "carriers": [
            "mawali/dhimmi/村社/农民/工匠/商人/妇女"
          ]
        },
        "local_name": "Mawālī–dhimma 秩序（mawali/dhimmi 秩序）",
        "gloss": "mawali 改宗/服役/税负；dhimmi 纳 吉兹亚/保持 信仰/有限 自治；与 阿拉伯 穆斯林 张力",
        "claims": {
          "authority": "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族 以 军队/官僚/宗教 治 大马士革/叙利亚—伊拉克—埃及；受 阿拉伯 部族 军队/叙利亚 书吏/总督/村社 约束",
          "obligation": "农民 纳 地税/吉兹亚；mawali 改宗/服役；工匠/商人 贸易；妇女 家务/照料",
          "wealth_labor": "叙利亚/伊拉克 农业/地税（kharāj）/贸易；吉兹亚/军饷（ʿaṭāʾ）",
          "family_gender": "661：穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族—阿拉伯 部族 军队/叙利亚 书吏/总督—叙利亚/伊拉克/埃及 农民/mawali/dhimmi/工匠/妇女",
          "sacred_ritual": "伊斯兰/古兰/圣门弟子 传统；叙利亚/埃及 基督徒/犹太/琐罗亚斯德 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.um661.arab_tribal_custom",
            "tradition.um661.umayyad_islam"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tabari 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.um661.um661_661"
          ]
        },
        "linked_traditions": [
          "tradition.um661.arab_tribal_custom",
          "tradition.um661.umayyad_islam"
        ],
        "interface_hooks": [],
        "carriers": [
          "mawali/dhimmi/村社/农民/工匠/商人/妇女"
        ],
        "organizations": [
          "mawali/dhimmi/村社/农民/工匠/商人/妇女"
        ],
        "institutions": [
          "institution.um661.umayyad_fiscal_diwan"
        ],
        "channels": [
          "Mawālī–dhimma 秩序（mawali/dhimmi 秩序）"
        ],
        "patrons": [
          "哈里发/总督/书吏/地主"
        ],
        "actions": [
          "交 税/改宗/服役/贸易/逃匿/抗税/起义"
        ],
        "texts_slogans": [
          "古兰/吉兹亚 契约/乌玛"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "部分 mawali/地方 精英"
        ],
        "opponents": [
          "歧视 mawali 的 阿拉伯 贵族/重税 总督"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "mawali/dhimmi/村社/阿拉伯 贵族 派系"
        ],
        "recent_evidence": [
          "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 661 入口 秩序"
        ],
        "status": {
          "state": "organized（661；入口 当前）",
          "evidence": "早期 文书/纸钞/钱币/铭文/后起 编年/研究"
        },
        "sources": [
          "Tabari"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "大马士革/叙利亚—伊拉克—埃及 及 周边",
          "path": "661 入口 → 阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.umayyad-abbasid"
          ],
          "year_window": [
            661
          ]
        },
        "notes": "不写 dhimmi=被动/单一；mawali 改宗 与 阿拉伯 穆斯林 张力 并写"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.um661.abbasid_candidate",
        "local_name": "阿拔斯 革命（750 后起/条件性）",
        "gloss": "750 阿拔斯 家族 推翻 倭马亚/建 巴格达；后起/条件性；661 未发生",
        "carriers": [
          "阿拔斯 家族/呼罗珊 支持者/什叶 同盟"
        ],
        "conditions": [
          "750 后起；661 未发生"
        ],
        "appears_if": [
          "um661_abbasid_conditions"
        ],
        "sources": [
          "Tabari"
        ],
        "notes": "候选人；661 不写阿拔斯 750/巴格达 已到"
      }
    ],
    "programs": [
      {
        "program_id": "program.um661.umayyad_damascus_order",
        "emic_name": "al-Mulk al-Umawī（倭马亚 大马士革 王权 秩序）",
        "gloss": "661 以 穆阿维叶/倭马亚 家族/叙利亚 军队/部族 协商/迪万 建 王朝",
        "source_current_refs": [
          "current.um661.muawiya_kingship",
          "current.um661.mawali_dhimmi_order"
        ],
        "tradition_refs": [
          "tradition.um661.arab_tribal_custom",
          "tradition.um661.umayyad_islam"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "内战 后 需 军队/部族/行省/书吏 支持 重建 秩序",
        "claims": [
          "以 世袭/叙利亚 军队/部族 协商/地税 吉兹亚 建 倭马亚 秩序"
        ],
        "goals": [
          {
            "claim": "以 世袭/军队/收税/赐封 确立 倭马亚 王权",
            "priority": "首要"
          }
        ],
        "means": [
          "征战/迪万/地税/吉兹亚/赐封/部族 协商"
        ],
        "timetable": "661—701；阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
        "supporters": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army"
        ],
        "bearers": [
          "actor.um661.umayyad_court"
        ],
        "organizations": [
          "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族"
        ],
        "patrons": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army"
        ],
        "beneficiaries": [
          "actor.um661.umayyad_court"
        ],
        "burden_bearers": [
          "actor.um661.mawali_dhimmis"
        ],
        "opponents": [
          "阿里 家族/什叶/哈瓦利吉/行省 反抗"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.um661.kharaj_tax",
            "relation.um661.tribal_military_pay"
          ],
          "G": [
            "goal_cluster.um661.um661_order"
          ],
          "P": [
            "policy.um661.damascus_diwan_tax",
            "policy.um661.jund_land_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "cannot_if": [
            "无 661 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.um661.1",
            "statement": "661 以 穆阿维叶/倭马亚 家族/叙利亚 军队/部族 协商/迪万 建 王朝",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "661—701",
          "era_band": "B3",
          "year_start": 661,
          "year_end": 701,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 阿拉伯=单一/倭马亚=世俗 铁板"
      },
      {
        "program_id": "program.um661.arabization_diwan_program",
        "emic_name": "Taʿrīb al-dīwān（迪万 阿拉伯语化/行政 秩序）",
        "gloss": "以 阿拉伯语/叙利亚 书吏/地税 吉兹亚/迪万 整顿 行省 财政 与 统治",
        "source_current_refs": [
          "current.um661.mawali_dhimmi_order",
          "current.um661.muawiya_kingship"
        ],
        "tradition_refs": [
          "tradition.um661.arab_tribal_custom",
          "tradition.um661.umayyad_islam"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "行省 税册/书吏 多 为 希腊/叙利亚/波斯 语；需 阿拉伯语化 与 部族/地方 合作",
        "claims": [
          "以 阿拉伯语 迪万/书吏 合作/税册 整顿 强 财政"
        ],
        "goals": [
          {
            "claim": "以 迪万 阿拉伯语化/税册 整顿 增 财政 控制",
            "priority": "首要"
          }
        ],
        "means": [
          "阿拉伯语 文书/税册/书吏/总督/部族 配合"
        ],
        "timetable": "661—701；阿拔斯 750/巴格达/安达卢斯/阿拔斯 盛期 后起",
        "supporters": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army"
        ],
        "bearers": [
          "actor.um661.umayyad_court"
        ],
        "organizations": [
          "穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族"
        ],
        "patrons": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army"
        ],
        "beneficiaries": [
          "actor.um661.umayyad_court"
        ],
        "burden_bearers": [
          "actor.um661.mawali_dhimmi_order"
        ],
        "opponents": [
          "叙利亚 基督徒 书吏/地方 精英"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.um661.kharaj_tax",
            "relation.um661.tribal_military_pay"
          ],
          "G": [
            "goal_cluster.um661.um661_order"
          ],
          "P": [
            "policy.um661.damascus_diwan_tax",
            "policy.um661.jund_land_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "cannot_if": [
            "无 661 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.um661.2",
            "statement": "以 阿拉伯语/叙利亚 书吏/地税 吉兹亚/迪万 整顿 行省 财政 与 统治",
            "evidence_status": "debated",
            "source_refs": [
              "Tabari",
              "Hawting 1986"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "661—701",
          "era_band": "B3",
          "year_start": 661,
          "year_end": 701,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 阿拉伯化=单一 同化；保留 地方 书吏/语言/差异"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.um661.um661_order",
        "seat_ref": "seat.west-asia-north-africa.umayyad-abbasid",
        "statement": "661 建立/维持 倭马亚 大马士革 秩序：穆阿维叶/倭马亚—阿拉伯 部族 军队—叙利亚 书吏/地方 精英—mawali/dhimmi 村社；以 世袭/军队/地税 吉兹亚/部族 协商 维系",
        "genealogy": {
          "program_refs": [
            "program.um661.umayyad_damascus_order",
            "program.um661.arabization_diwan_program"
          ],
          "current_refs": [
            "current.um661.muawiya_kingship",
            "current.um661.mawali_dhimmi_order"
          ],
          "tradition_refs": [
            "tradition.um661.arab_tribal_custom",
            "tradition.um661.umayyad_islam"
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
            "正统 哈里发 时期/阿里—穆阿维叶 内战"
          ]
        },
        "supporters": [
          "actor.um661.umayyad_court"
        ],
        "payers": [
          "actor.um661.mawali_dhimmis"
        ],
        "opponents": [
          "阿里 家族/什叶/哈瓦利吉/阿拔斯"
        ],
        "promise": "穆阿维叶 以 保护/秩序/军饷/部族 协商 换 军队 忠诚/书吏 收税/地方 精英 合作",
        "criteria": [
          {
            "criterion": "661 穆阿维叶 称 哈里发/倭马亚 初立",
            "test": "fact.um661.um661_661"
          },
          {
            "criterion": "倭马亚 地税/吉兹亚/部族 军队 在行",
            "test": "fact.um661.um661_kharaj_order"
          }
        ],
        "tensions": [
          "世袭 王权 vs 部族 协商/乌玛 传统",
          "阿拉伯 穆斯林 vs mawali/dhimmi 税负/地位"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 661 读作 倭马亚 家族/部族/军队/书吏/地方 精英 多方 联盟 与 张力 的 建立 而非 纯粹 世袭 或 世俗化"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Tabari"
        ],
        "horizon": "661—约700（穆阿维叶/倭马亚 初立；后起 阿拔斯750/巴格达/安达卢斯）",
        "notes": "不写 阿拉伯=单一/伊斯兰=铁板/倭马亚=单纯 世俗/绝对 独断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.um661.damascus_diwan_tax",
        "domain": "tax_corvee",
        "name": "大马士革 迪万/地税 吉兹亚 登记 与 部族 军饷 协调（入口 可提 执行 模板）",
        "proposed_by": "actor.um661.umayyad_court",
        "forum_requirements": [
          "venue.um661.damascus_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.um661.umayyad_court"
        ],
        "clauses": [
          "哈里发/迪万 登记 地税/吉兹亚/军饷，任 书吏/总督 收税；部族 军队 得 军饷，村社/农民/dhimmi 纳税"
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
          "um661_muawiya_order_holds",
          "um661_arab_army_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "大马士革 迪万/地税 吉兹亚 登记 与 部族 军饷 协调（入口 可提 执行 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
            "outcome": "大马士革 迪万/地税 吉兹亚 登记 与 部族 军饷 协调（入口 可提 执行 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tabari"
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
            "B3"
          ],
          "years": [
            661
          ],
          "facts": [
            "um661_muawiya_order_holds",
            "um661_arab_army_order_holds"
          ],
          "note": "入口 年 661 当前；后起 条件性。"
        },
        "program_refs": [
          "program.um661.umayyad_damascus_order",
          "program.um661.arabization_diwan_program"
        ],
        "sources": [
          "Tabari"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.um661.umayyad_court",
          "requires": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "kharaj_dinar",
              "op": "add",
              "value": 30000,
              "unit": "dīnār（税/军饷，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.um661.umayyad_court"
            ],
            "who_executes": [
              "actor.um661.umayyad_court"
            ],
            "who_bears": [
              "actor.um661.mawali_dhimmis"
            ],
            "harms": [
              "村社/农民/mawali/dhimmi/妇女 的 地税/吉兹亚/劳役 成本"
            ],
            "text_concise": "倭马亚 迪万 登记 地税/吉兹亚/军饷；kharaj_dinar 增，村社/农民/dhimmi 承担 税负",
            "text_explicit": "661 穆阿维叶 称 哈里发 后，倭马亚 迪万/书吏 登记 叙利亚/伊拉克/埃及 地税/吉兹亚/军饷；kharaj_dinar 增（估算），哈里发/军队/书吏 得利，村社/农民/mawali/dhimmi/妇女 承担 租税/劳役 成本；条件性 结果。"
          }
        }
      },
      {
        "id": "policy.um661.jund_land_custom",
        "domain": "tax_corvee",
        "name": "部族 军队 军饷/赐封 惯例（在行 条款 引用 模板）",
        "proposed_by": "actor.um661.umayyad_court",
        "forum_requirements": [
          "venue.um661.damascus_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.um661.umayyad_court"
        ],
        "clauses": [
          "哈里发 以 地税/吉兹亚 收入 向 阿拉伯 部族 军队 发 军饷/赐封 土地/战利品，换 军役/忠诚"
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
          "um661_muawiya_order_holds",
          "um661_arab_army_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "部族 军队 军饷/赐封 惯例（在行 条款 引用 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝（穆阿维叶/倭马亚 哈里发/叙利亚 军事贵族；大马士革/叙利亚—伊拉克—埃及）",
            "outcome": "部族 军队 军饷/赐封 惯例（在行 条款 引用 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tabari"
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
            "B3"
          ],
          "years": [
            661
          ],
          "facts": [
            "um661_muawiya_order_holds",
            "um661_arab_army_order_holds"
          ],
          "note": "入口 年 661 当前；后起 条件性。"
        },
        "program_refs": [
          "program.um661.umayyad_damascus_order",
          "program.um661.arabization_diwan_program"
        ],
        "sources": [
          "Tabari"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.um661.umayyad_court",
          "requires": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "jizya_dinar",
              "op": "add",
              "value": 5000,
              "unit": "dīnār（吉兹亚/人头税，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.um661.jund_iqta_custom",
        "clauseId": "clause.um661.jund_iqta_custom",
        "policyRef": "policy.um661.jund_land_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 661,
        "proposedBy": "actor.um661.umayyad_court",
        "forum": "venue.um661.damascus_court",
        "executors": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army",
          "actor.um661.mawali_dhimmis"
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
            "note": "661 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.um661.umayyad_damascus_order",
          "program.um661.arabization_diwan_program"
        ],
        "evidence_refs": [
          "Tabari"
        ],
        "execution": {
          "executor": "actor.um661.umayyad_court",
          "requires": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "kharaj_dinar",
              "op": "add",
              "value": 20000,
              "unit": "dīnār（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.um661.village_kharaj",
        "obligationId": "obligation.um661.village_kharaj",
        "instance": "relation.um661.kharaj_tax",
        "type": "倭马亚 哈里发/总督—村社/农民—地税/吉兹亚（661）",
        "terms": "村社 农民/mawali/dhimmi 按 土地/收获/惯例 向 哈里发/总督/地主 纳 地税/吉兹亚/劳役",
        "status": "active",
        "addedYear": 661,
        "execution": {
          "executor": "actor.um661.umayyad_court",
          "requires": [
            "fact.um661.um661_661",
            "fact.um661.um661_kharaj_order"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "kharaj_dinar",
              "op": "add",
              "value": 15000,
              "unit": "dīnār（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.um661.village_burden",
        "who_orders": [
          "actor.um661.umayyad_court"
        ],
        "who_executes": [
          "actor.um661.umayyad_court",
          "actor.um661.arab_tribal_army"
        ],
        "who_bears": [
          "actor.um661.mawali_dhimmis"
        ],
        "harms": [
          "村社/农民/mawali/dhimmi/妇女 的 地税/吉兹亚/劳役 成本"
        ],
        "magnitude": {
          "basis": "661 叙利亚/伊拉克/埃及；人口/产出 无统计；按村社/税册 估算"
        },
        "distribution": "按 阶层/族群/宗教/性别 分层：哈里发/倭马亚 家族/阿拉伯 军队/书吏/地主 得 地税/吉兹亚/军饷/土地；村社/农民/mawali/dhimmi/妇女 承担 税负/劳役",
        "text_concise": "661 倭马亚 初立 成本 落 村社/农民/mawali/dhimmi/妇女；哈里发/军队/书吏/地主 得 地税/吉兹亚/军饷",
        "text_explicit": "661 穆阿维叶 称 哈里发/倭马亚 王朝 初立：哈里发/倭马亚 家族/阿拉伯 部族 军队/叙利亚 书吏/地主 得 地税/吉兹亚/军饷/土地/秩序；村社/农民/mawali/dhimmi/基督徒/犹太/琐罗亚斯德/妇女 承担 地税/吉兹亚/劳役/军役/歧视 成本；条件性 结果，不写 阿拉伯=单一/伊斯兰 铁板。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Tabari"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "倭马亚 大马士革/穆阿维叶/地税 吉兹亚 记忆；后世 阿拔斯/乌里玛 以 世俗 王权/阿拉伯 部族 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "哈里发/倭马亚 家族/阿拉伯 军队/书吏/地主 的 地税/吉兹亚/军饷（估算）"
          ],
          "uncounted": [
            "村社/农民/mawali/dhimmi/妇女 的 税负/劳役/歧视 成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.um661.um661_661",
        "region_id": "OZ-06",
        "domain": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝",
        "aspect": "organization",
        "statement": "661 穆阿维叶（Muʿāwiya）称 哈里发/建 倭马亚 王朝；大马士革 为 都（传统/争议）",
        "evidence": "早期 文书/钱币/铭文/后起 编年/研究；年代/称 哈里发 细节 有 争议",
        "carrier": [
          "actor.um661.umayyad_court"
        ],
        "constraint": "倭马亚 王权 受 部族/军队/书吏/地方 精英 约束",
        "trend": {
          "direction": "improving",
          "evidence": "661 初立；后起 阿拔斯 750/巴格达 条件性"
        },
        "valid_from": 661,
        "valid_to": 701,
        "sources": [
          "Tabari"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.um661.um661_kharaj_order",
        "region_id": "OZ-06",
        "domain": "661 穆阿维叶 称 哈里发/建 倭马亚 王朝",
        "aspect": "people",
        "statement": "倭马亚 以 地税（kharāj）/吉兹亚（jizya）/军饷（ʿaṭāʾ）与 部族 军队/书吏 治 叙利亚/伊拉克/埃及",
        "evidence": "早期 文书/纸莎草/钱币/研究",
        "carrier": [
          "actor.um661.mawali_dhimmis",
          "actor.um661.umayyad_court"
        ],
        "constraint": "村社/农民/mawali/dhimmi 税负/劳役 重；逃匿/抗税/起义",
        "trend": {
          "direction": "stable",
          "evidence": "661 税制/迪万；后起 阿拉伯语化/改革 条件性"
        },
        "valid_from": 661,
        "valid_to": 701,
        "sources": [
          "Tabari"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "kharaj_dinar",
        "value": 900000,
        "unit": "dīnār（税/军饷，估算/模拟）",
        "year": 661,
        "note": "661 叙利亚/伊拉克/埃及 地税 流动（估算/示意）。"
      },
      {
        "region": "OZ-06",
        "register": "jizya_dinar",
        "value": 250000,
        "unit": "dīnār（吉兹亚/人头税，估算/模拟）",
        "year": 661,
        "note": "661 dhimmi 吉兹亚 流动（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.um661.village_kharaj_flow",
        "region": "OZ-06",
        "register": "kharaj_dinar",
        "op": "add",
        "value": 40000,
        "unit": "dīnār（税/军饷，估算/模拟）",
        "requires": [
          "fact.um661.um661_kharaj_order"
        ],
        "startYear": 661,
        "endYear": 741,
        "note": "661—741 地税 流动（估算）。"
      },
      {
        "id": "flow.um661.jizya_flow",
        "region": "OZ-06",
        "register": "jizya_dinar",
        "op": "add",
        "value": 12000,
        "unit": "dīnār（吉兹亚/人头税，估算/模拟）",
        "requires": [
          "fact.um661.um661_kharaj_order"
        ],
        "startYear": 661,
        "endYear": 741,
        "note": "661—741 吉兹亚 流动（估算）。"
      }
    ],
    "conditions": {
      "um661_muawiya_order_holds": true,
      "um661_arab_army_order_holds": true,
      "um661_dhimmi_order_holds": true,
      "um661_umayyad_resistance": false,
      "um661_abbasid_conditions": false,
      "um661_byzantine_frontier": false,
      "um661_shia_conditions": false,
      "um661_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
