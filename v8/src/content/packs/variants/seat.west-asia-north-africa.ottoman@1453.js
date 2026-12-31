// W10 多年入口变体（v8-writer-west-south）：seat.west-asia-north-africa.ottoman @ 1453；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.west-asia-north-africa.ottoman",
    "dossier_ref": "dossier.west-asia-north-africa.ottoman.1453",
    "area_era_ref": "OZ-06-B4",
    "start_year": 1453,
    "entry_year": 1453,
    "entry_period": "E7",
    "arena": {
      "forums": [
        "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女：任免/财政/仪式/军事",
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
      "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷",
      "蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛",
      "巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.ott1453.ot1453_order"
    ],
    "initial_current_refs": [
      "current.ott1453.fatih_istanbul_order",
      "current.ott1453.timar_devshirme_order"
    ],
    "in_force_policies": [
      "clause.ott1453.devshirme_timar_service"
    ],
    "actor_refs": [
      "actor.ott1453.mehmed_court",
      "actor.ott1453.timar_janissary_corps",
      "actor.ott1453.reaya_dhimmi"
    ],
    "entry_card": {
      "who_rules": "1453 穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛 共治",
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
        "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔"
      ],
      "paths": [
        "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B4；伊斯坦布尔/巴尔干/安纳托利亚）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1453—约1500（法蒂赫；后起 苏莱曼/坦齐马特/1923）",
    "visibility": "public",
    "composite_note": "1453 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.ott1453.seat.1453",
        "statement": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
        "evidence_status": "debated",
        "source_refs": [
          "Tursun Beg 1978",
          "Kritovoulos 1954"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ott1453.1453",
        "note": "1453 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1453 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "奥斯曼 文书/编年（后起）/铭文/建筑/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（1453 法蒂赫；base 1299 未动）。不写 苏莱曼/1789 坦齐马特 已到；来源 Tursun Beg/Kritovoulos/İnalcık/Finkel/Imber。",
    "name": "奥斯曼（1453）"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.ottoman.1453",
    "names": {
      "endonym": "Devlet-i ʿAlīye-i ʿOsmānīye（奥斯曼 帝国；1453 法蒂赫）",
      "exonyms": [
        "奥斯曼"
      ],
      "period": "1453—约1500（本席 当前；法蒂赫/征服 君士坦丁堡；后起 苏莱曼 1520—66/1789）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1453 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "奥斯曼 文书/编年（后起）/铭文/建筑/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "奥斯曼 文书/编年（后起）/铭文/建筑/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.ott1453.ot1453_1453",
      "fact.ott1453.ot1453_timar"
    ],
    "relation_instances": [
      "relation.ott1453.timar_revenue",
      "relation.ott1453.millet_dhimma"
    ],
    "tradition_refs": [
      "tradition.ott1453.sunni_hanafi_ulama",
      "tradition.ott1453.ottoman_ghaza_timar_custom"
    ],
    "actor_refs": [
      "actor.ott1453.mehmed_court",
      "actor.ott1453.timar_janissary_corps",
      "actor.ott1453.reaya_dhimmi"
    ],
    "institution_refs": [
      "institution.ott1453.payitaht_diwan"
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
        "from": "奥斯曼 贝伊国/奥尔汗/穆拉德 一世—二世 巴尔干 扩张",
        "to": "seat.west-asia-north-africa.ottoman",
        "type": "法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔",
        "year": 1453,
        "note": "1453 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.ottoman"
    ],
    "currents_by_era": [
      {
        "era": "B4",
        "year_start": 1453,
        "year_end": 1493,
        "current_ref": "current.ott1453.fatih_istanbul_order",
        "note": "法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Tursun Beg, The History of Mehmed the Conqueror (trans. Halil İnalcık & Rhoads Murphey, Bibliotheca Islamica, 1978)",
        "type": "primary",
        "note": "法蒂赫 时期 编年（一手 史料 译本）。"
      },
      {
        "label": "Kritovoulos, History of Mehmed the Conqueror (trans. Charles T. Riggs, Princeton University Press, 1954)",
        "type": "secondary",
        "note": "拜占庭 作者 记 1453 围城（一手 史料 译本）。"
      },
      {
        "label": "Halil İnalcık, The Ottoman Empire: The Classical Age 1300–1600 (Weidenfeld & Nicolson, 1973)",
        "type": "secondary",
        "note": "奥斯曼 古典 体制/蒂玛尔/德夫希尔梅/苏丹/乌里玛。"
      },
      {
        "label": "Caroline Finkel, Osman's Dream: The History of the Ottoman Empire (John Murray, 2005)",
        "type": "secondary",
        "note": "奥斯曼 通史/法蒂赫/征服/制度。"
      },
      {
        "label": "Colin Imber, The Ottoman Empire 1300–1481 (Eastern Mediterranean University Press, 1990)",
        "type": "secondary",
        "note": "早期 奥斯曼 国家/法蒂赫/蒂玛尔/军事。"
      }
    ],
    "evidence": [
      {
        "id": "ev.ott1453.dossier.1453",
        "statement": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
        "evidence_status": "debated",
        "source_refs": [
          "Tursun Beg 1978",
          "Kritovoulos 1954",
          "İnalcık 1973"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ott1453.1453",
        "note": "1453 年代/人物/制度 细节 有 争议"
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
      "若 1453 未发生 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔，走向 可能 不同"
    ],
    "must_not_collapse": [
      "1453 不写 苏莱曼 1520—66/1789 坦齐马特/帝国 盛期 已到；不写 奥斯曼=单一/征服=文明 恩赐/绝 对 独 断"
    ],
    "key_debates": [
      "1453 围城/征服 细节/法蒂赫 形象/蒂玛尔 制 性质/德夫希尔梅 起 源/米勒特 制 评 价 有 争议"
    ],
    "sensitivity_notes": [
      [
        "reaya/农民/dhimmi/工匠/下层/妇女：不写 被动/单一；写 税负/劳役/吉兹亚/德夫希尔梅/抵抗/能动",
        "奥斯曼/伊斯兰/征服：不写 纯 宗教 狂热/单一 民族/征服=文明 恩赐/蒂玛尔=单一 封建；写 多 族群/多 教/张力/争议"
      ]
    ],
    "avoid_list": [
      "苏莱曼 1520—66/坦齐马特 1839/立宪/1923 共和国/帝国 盛期/维也纳 1683 已发生"
    ],
    "notes": "只覆盖 1453 法蒂赫 入口；后起 苏莱曼/坦齐马特/立宪/1923 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.ott1453.mehmed_court",
        "name": "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1453.timar_revenue",
            "relation.ott1453.millet_dhimma"
          ],
          "identity": "穆罕默德二世（1453）/奥斯曼 苏丹/法蒂赫；征服 君士坦丁堡",
          "org": "苏丹 宫廷/迪万/近卫军/乌里玛"
        },
        "resources": [
          "苏丹 权威/军队/炮 兵/伊斯坦布尔/国库"
        ],
        "organization": {
          "type": "苏丹 宫廷/迪万/近卫军/乌里玛",
          "reach": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "苏丹 令/迪万/任命 蒂玛尔/德夫希尔梅 征募/铸币/战争"
        ],
        "exit_options": [
          "被 废/被 弑/战败"
        ],
        "venues": [
          "venue.ott1453.istanbul_divan"
        ],
        "demands": [
          "蒂玛尔 持有者 军役；近卫军 忠诚；乌里玛/卡迪 认可；农民 税/劳役"
        ],
        "red_lines": [
          "近卫军 哗变/蒂玛尔 持有者 抗命/农民 逃匿/抵抗"
        ],
        "posture": "以 征服/加齐/蒂玛尔/德夫希尔梅/近卫军/乌里玛 治 帝国；受 军队/乌里玛/地方 精英 约束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1453.1",
            "statement": "穆罕默德二世（1453）/奥斯曼 苏丹/法蒂赫；征服 君士坦丁堡",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "notes": "以 征服/加齐/蒂玛尔/德夫希尔梅/近卫军/乌里玛 治 帝国；受 军队/乌里玛/地方 精英 约束"
      },
      {
        "id": "actor.ott1453.timar_janissary_corps",
        "name": "蒂玛尔 持有者（西帕希）/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1453.timar_revenue",
            "relation.ott1453.millet_dhimma"
          ],
          "identity": "蒂玛尔 西帕希/近卫军/德夫希尔梅/卡迪/乌里玛；军役/行政/司法/宗教",
          "org": "蒂玛尔 网络/近卫军 军团/德夫希尔梅 征募/卡迪 法庭"
        },
        "resources": [
          "蒂玛尔 土地/税权/军役/近卫军/司法/宗教 知识"
        ],
        "organization": {
          "type": "蒂玛尔 网络/近卫军 军团/德夫希尔梅 征募/卡迪 法庭",
          "reach": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "军役/收税/司法/宗教 裁定/近卫军 征募"
        ],
        "exit_options": [
          "抗命/叛离/被 裁撤"
        ],
        "venues": [
          "venue.ott1453.istanbul_divan"
        ],
        "demands": [
          "蒂玛尔 封授/军饷/土地/职位/宗教 地位"
        ],
        "red_lines": [
          "夺 蒂玛尔/欠 军饷/裁撤/侮辱 乌里玛"
        ],
        "posture": "以 军役/行政/司法/宗教 换 蒂玛尔/军饷/职位；与 苏丹 合作/张力",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1453.2",
            "statement": "蒂玛尔 西帕希/近卫军/德夫希尔梅/卡迪/乌里玛；军役/行政/司法/宗教",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "notes": "以 军役/行政/司法/宗教 换 蒂玛尔/军饷/职位；与 苏丹 合作/张力"
      },
      {
        "id": "actor.ott1453.reaya_dhimmi",
        "name": "巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1453.timar_revenue",
            "relation.ott1453.millet_dhimma"
          ],
          "identity": "农民/dhimmi/工匠/商人/妇女；纳 税/劳役/吉兹亚/军役",
          "org": "村社/家 族/行会/宗教 社群（millet）"
        },
        "resources": [
          "谷粮/劳役/税/吉兹亚/手工/贸易/地方 知识"
        ],
        "organization": {
          "type": "村社/家 族/行会/宗教 社群（millet）",
          "reach": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 税/吉兹亚/劳役/军役/请愿/逃匿"
        ],
        "exit_options": [
          "逃匿/迁徙/改宗（有限）/投靠 地方 强人"
        ],
        "venues": [
          "venue.ott1453.istanbul_divan"
        ],
        "demands": [
          "减 税/保护/信仰 空间/安全"
        ],
        "red_lines": [
          "过重 税/劳役/夺地/歧视"
        ],
        "posture": "以 村社/行会/宗教 社群 生产/贸易；纳 税/劳役/吉兹亚；遇重压 逃匿/抵抗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1453.3",
            "statement": "农民/dhimmi/工匠/商人/妇女；纳 税/劳役/吉兹亚/军役",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "notes": "以 村社/行会/宗教 社群 生产/贸易；纳 税/劳役/吉兹亚；遇重压 逃匿/抵抗"
      }
    ],
    "relations": [
      {
        "id": "relation.ott1453.timar_revenue",
        "region_id": "OZ-06",
        "sector": "苏丹/蒂玛尔 持有者—农民（reaya）—税/劳役/军役（1453）",
        "type": "苏丹/西帕希—农民—税/劳役",
        "fields": {
          "possession_control": "蒂玛尔 土地 由 农民 使用；苏丹 以 蒂玛尔 封授/税权 换 军役",
          "labor_coercion_consent": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "surplus_extraction": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "苏丹 以 加齐/征服/正义（ʿadāle）/乌里玛 认可/法蒂赫 名号 得 正当性；蒂玛尔 持有者 抗争/农民 逃匿/抗税/巴尔干 抵抗"
        },
        "terms": [
          "农民：谷粮/税/劳役/军役；苏丹/蒂玛尔 持有者：保护/土地/秩序/部分 减税"
        ],
        "predominance": {
          "status": "苏丹/宫廷—近卫军/德夫希尔梅—蒂玛尔 持有者/卡迪/乌里玛—reaya/dhimmi",
          "basis": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "timar_revenue_akce",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.ott1453.ot1453_1453"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "蒂玛尔 持有者 抗争/农民 逃匿/抗税/巴尔干 抵抗"
        ],
        "recent_changes": [
          "1453 入口 变化"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "不作 奥斯曼=单一/农民=被动；写 协商/逃匿/抵抗"
      },
      {
        "id": "relation.ott1453.millet_dhimma",
        "region_id": "OZ-06",
        "sector": "苏丹/卡迪/乌里玛—dhimmi millet/东正教/亚美尼亚/犹太—吉兹亚/自治/保护（1453）",
        "type": "苏丹/乌里玛—millet—吉兹亚/保护",
        "fields": {
          "possession_control": "蒂玛尔 土地 由 农民 使用；苏丹 以 蒂玛尔 封授/税权 换 军役",
          "labor_coercion_consent": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "surplus_extraction": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "苏丹 以 加齐/征服/正义（ʿadāle）/乌里玛 认可/法蒂赫 名号 得 正当性；蒂玛尔 持有者 抗争/农民 逃匿/抗税/巴尔干 抵抗"
        },
        "terms": [
          "millet：纳 吉兹亚/保持 信仰/内部 自治/有限 司法；苏丹：保护/秩序/不强制 改宗/限制"
        ],
        "predominance": {
          "status": "苏丹/宫廷—近卫军/德夫希尔梅—蒂玛尔 持有者/卡迪/乌里玛—reaya/dhimmi",
          "basis": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "timar_revenue_akce",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.ott1453.ot1453_1453"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "蒂玛尔 持有者 抗争/农民 逃匿/抗税/巴尔干 抵抗"
        ],
        "recent_changes": [
          "1453 入口 变化"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "不写 millet=和谐 容忍 单一/迫害 单一"
      }
    ],
    "institutions": [
      {
        "id": "institution.ott1453.payitaht_diwan",
        "type": "苏丹 宫廷/迪万/卡迪 法庭/近卫军/德夫希尔梅 征募（1453 初立）",
        "carrier": "苏丹/大维齐尔/卡迪/乌里玛/近卫军 首领",
        "rules": [
          "苏丹 以 迪万/卡迪/乌里玛/蒂玛尔 封授/德夫希尔梅 征募 治 理；需 蒂玛尔 持有者/近卫军/地方 精英 配合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.ott1453.istanbul_divan"
        ],
        "creation_conditions": [
          "不作 绝对 独断；蒂玛尔/近卫军/乌里玛 中介 留存"
        ],
        "evidence": [
          {
            "id": "ev.inst.ott1453.1",
            "statement": "苏丹 宫廷/迪万/卡迪 法庭/近卫军/德夫希尔梅 征募（1453 初立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tursun Beg 1978",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Tursun Beg 1978",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Tursun Beg 1978",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Tursun Beg 1978",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.ott1453.istanbul_divan",
        "name": "伊斯坦布尔 宫廷/迪万/法蒂赫 清真寺（1453 初立）",
        "who_enters": [
          "苏丹/王族/大维齐尔/军官/卡迪/乌里玛/使节"
        ],
        "procedure": [
          "迪万 会议/苏丹 令/任命 蒂玛尔/司法/征募/征战/铸币"
        ],
        "veto_points": [
          "近卫军 哗变/蒂玛尔 持有者 抗命/乌里玛 反对/地方 抵抗"
        ],
        "scope": "伊斯坦布尔/巴尔干/安纳托利亚；1453 初立",
        "records_leakage": {
          "records": "奥斯曼 文书/编年（后起）/铭文/建筑/研究",
          "leakage": "多由 宫廷/乌里玛/上层 书写；农民/reaya/dhimmi/妇女 少记录"
        },
        "active_when": [
          "ot1453_mehmed_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.ott1453.1",
            "statement": "伊斯坦布尔 宫廷/迪万/法蒂赫 清真寺（1453 初立）",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.ott1453.sunni_hanafi_ulama",
        "local_name": "al-Islām al-ḥanafī al-sunnī（逊尼 哈乃斐 伊斯兰/乌里玛/苏菲）",
        "category": "religion",
        "provenance": {
          "period": "约 11—15c（奥斯曼 逊尼 哈乃斐 传统；1453 前后）",
          "era_band": "B4",
          "year_start": 1300,
          "year_end": 1500,
          "region": "OZ-06（伊斯坦布尔/巴尔干/安纳托利亚）"
        },
        "texts": {
          "oral": [
            "古兰 诵读/圣训/教法 讲 论/苏菲 赞念/口传"
          ],
          "written": [
            "古兰/圣训/哈乃斐 教法/乌里玛 著作/卡迪 判 决"
          ]
        },
        "symbols": [
          "清真寺/古兰/教法/苏菲 道堂/奥斯曼 苏丹"
        ],
        "concepts": [
          "tawḥīd/哈乃斐 教法/乌里玛/加齐/正义（ʿadāle）"
        ],
        "carriers": [
          "乌里玛/卡迪/穆夫提/苏菲 教团/苏丹/信众"
        ],
        "institutions": [
          "institution.ott1453.payitaht_diwan"
        ],
        "status": {
          "state": "苏丹/乌里玛 主导（1453；与 东正教/亚美尼亚/犹太 millet/苏菲 差异 并存）",
          "evidence": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "reinterpretation_evidence": [
          "苏丹 以 加齐/征服/正义/乌里玛 认可 得 正统；乌里玛 以 教法/苏丹 支持 扩 影响"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "linked_currents": [
          "current.ott1453.fatih_istanbul_order",
          "current.ott1453.timar_devshirme_order"
        ],
        "misreadings": [
          "“伊斯兰=铁板/奥斯曼=纯 宗教 狂热”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "path": "1453 入口 → 苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1453
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.ott1453.ottoman_ghaza_timar_custom",
        "local_name": "Ghazā–timār 惯行（加齐 圣战/蒂玛尔/德夫希尔梅 惯例）",
        "category": "custom",
        "provenance": {
          "period": "约 13—15c（奥斯曼 边 境 加齐/蒂玛尔/德夫希尔梅；1453 前后）",
          "era_band": "B4",
          "year_start": 1300,
          "year_end": 1500,
          "region": "OZ-06（伊斯坦布尔/巴尔干/安纳托利亚）"
        },
        "texts": {
          "oral": [
            "加齐 口传/战功 叙事/部落 惯行"
          ],
          "written": [
            "蒂玛尔 登记/军 制 文 书/编年（后起）"
          ]
        },
        "symbols": [
          "蒂玛尔 封授/军役/征服/德夫希尔梅"
        ],
        "concepts": [
          "加齐/军役/蒂玛尔 封授/德夫希尔梅 征募/忠诚"
        ],
        "carriers": [
          "苏丹/蒂玛尔 持有者/近卫军/德夫希尔梅 征募 官"
        ],
        "institutions": [
          "institution.ott1453.payitaht_diwan"
        ],
        "status": {
          "state": "苏丹/近卫军/蒂玛尔 持有者 主导（1453；与 乌里玛/地方 惯例 并存）",
          "evidence": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "reinterpretation_evidence": [
          "苏丹 以 加齐/征服/蒂玛尔/德夫希尔梅 制 扩 张；近卫军/蒂玛尔 持有者 有 利 益/张力"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "linked_currents": [
          "current.ott1453.fatih_istanbul_order",
          "current.ott1453.timar_devshirme_order"
        ],
        "misreadings": [
          "“加齐=纯 宗教 圣战/蒂玛尔=单一 封建”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "path": "1453 入口 → 苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1453
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.ott1453.fatih_istanbul_order",
        "context": {
          "region": "OZ-06",
          "era": "B4",
          "year": 1453,
          "band_id": "B4",
          "seat": "seat.west-asia-north-africa.ottoman",
          "society": "1453：穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女",
          "conditions": [
            "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
            "苏丹/宫廷—近卫军/德夫希尔梅—蒂玛尔 持有者/卡迪/乌里玛—reaya/dhimmi"
          ],
          "carriers": [
            "穆罕默德二世/奥斯曼 苏丹/宫廷/近卫军"
          ]
        },
        "local_name": "Fātiḥ–Ḳusṭanṭīniyye（法蒂赫—伊斯坦布尔 征服 秩序）",
        "gloss": "1453 穆罕默德二世 征服 君士坦丁堡/定都 伊斯坦布尔：以 征服/加齐/苏丹 权威/蒂玛尔/近卫军/乌里玛 建 帝国 秩序",
        "claims": {
          "authority": "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷 以 军队/官僚/宗教 治 伊斯坦布尔/巴尔干/安纳托利亚；受 蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛/村社 约束",
          "obligation": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "wealth_labor": "蒂玛尔 农业/税/军役；巴尔干/安纳托利亚 贸易；伊斯坦布尔 人口/市场",
          "family_gender": "1453：穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女",
          "sacred_ritual": "逊尼 哈乃斐 伊斯兰/乌里玛/苏菲；东正教/亚美尼亚/犹太 millet 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ott1453.sunni_hanafi_ulama",
            "tradition.ott1453.ottoman_ghaza_timar_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tursun Beg 1978 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ott1453.ot1453_1453"
          ]
        },
        "linked_traditions": [
          "tradition.ott1453.sunni_hanafi_ulama",
          "tradition.ott1453.ottoman_ghaza_timar_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "穆罕默德二世/奥斯曼 苏丹/宫廷/近卫军"
        ],
        "organizations": [
          "穆罕默德二世/奥斯曼 苏丹/宫廷/近卫军"
        ],
        "institutions": [
          "institution.ott1453.payitaht_diwan"
        ],
        "channels": [
          "Fātiḥ–Ḳusṭanṭīniyye（法蒂赫—伊斯坦布尔 征服 秩序）"
        ],
        "patrons": [
          "苏丹/宫廷/近卫军"
        ],
        "actions": [
          "征服/定都/重建/人口 安置/蒂玛尔 封授/德夫希尔梅/征战"
        ],
        "texts_slogans": [
          "法蒂赫 名号/征服 叙事"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "蒂玛尔 持有者/近卫军/乌里玛"
        ],
        "opponents": [
          "拜占庭 残 余/威尼斯/匈牙利/巴尔干 抵 抗/近卫军 内 斗"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "苏丹/近卫军/乌里玛/蒂玛尔 持有者 派 系"
        ],
        "recent_evidence": [
          "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1453 入口 秩序"
        ],
        "status": {
          "state": "organized（1453；入口 当前）",
          "evidence": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "sources": [
          "Tursun Beg 1978"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "path": "1453 入口 → 苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1453
          ]
        },
        "notes": "不写 奥斯曼=苏莱曼 盛期 已到/征服=文明 恩 赐 单一；1453 仅 初 立"
      },
      {
        "id": "current.ott1453.timar_devshirme_order",
        "context": {
          "region": "OZ-06",
          "era": "B4",
          "year": 1453,
          "band_id": "B4",
          "seat": "seat.west-asia-north-africa.ottoman",
          "society": "1453：穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女",
          "conditions": [
            "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
            "苏丹/宫廷—近卫军/德夫希尔梅—蒂玛尔 持有者/卡迪/乌里玛—reaya/dhimmi"
          ],
          "carriers": [
            "蒂玛尔 持有者/近卫军/德夫希尔梅 征募 官/卡迪/乌里玛"
          ]
        },
        "local_name": "Timār–devşirme 秩 序（蒂玛尔/德夫希尔梅/近卫军 秩 序）",
        "gloss": "蒂玛尔 持有者 以 军役/收税 换 蒂玛尔；德夫希尔梅 从 巴尔干/安纳托利亚 征 募 近卫军；农民/dhimmi 纳 税/吉兹亚/劳役",
        "claims": {
          "authority": "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷 以 军队/官僚/宗教 治 伊斯坦布尔/巴尔干/安纳托利亚；受 蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛/村社 约束",
          "obligation": "农民 纳税/劳役/军役；近卫军 征募/服役；工匠/商人；dhimmi 纳 吉兹亚",
          "wealth_labor": "蒂玛尔 农业/税/军役；巴尔干/安纳托利亚 贸易；伊斯坦布尔 人口/市场",
          "family_gender": "1453：穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷—蒂玛尔 持有者/近卫军（耶尼切里）/德夫希尔梅/卡迪/乌里玛—巴尔干/安纳托利亚 农民（reaya）/dhimmi/工匠/商人/妇女",
          "sacred_ritual": "逊尼 哈乃斐 伊斯兰/乌里玛/苏菲；东正教/亚美尼亚/犹太 millet 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ott1453.sunni_hanafi_ulama",
            "tradition.ott1453.ottoman_ghaza_timar_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Tursun Beg 1978 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ott1453.ot1453_1453"
          ]
        },
        "linked_traditions": [
          "tradition.ott1453.sunni_hanafi_ulama",
          "tradition.ott1453.ottoman_ghaza_timar_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "蒂玛尔 持有者/近卫军/德夫希尔梅 征募 官/卡迪/乌里玛"
        ],
        "organizations": [
          "蒂玛尔 持有者/近卫军/德夫希尔梅 征募 官/卡迪/乌里玛"
        ],
        "institutions": [
          "institution.ott1453.payitaht_diwan"
        ],
        "channels": [
          "Timār–devşirme 秩 序（蒂玛尔/德夫希尔梅/近卫军 秩 序）"
        ],
        "patrons": [
          "苏丹/近卫军/蒂玛尔 持有者"
        ],
        "actions": [
          "蒂玛尔 封授/军役/收税/德夫希尔梅/近卫军 征募/司法"
        ],
        "texts_slogans": [
          "蒂玛尔 登记/加齐 叙事/教法"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "乌里玛/卡迪"
        ],
        "opponents": [
          "农民/逃匿/抵抗/蒂玛尔 持有者 抗命/近卫军 哗变"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "苏丹/近卫军/蒂玛尔 持有者/乌里玛 派 系"
        ],
        "recent_evidence": [
          "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1453 入口 秩序"
        ],
        "status": {
          "state": "organized（1453；入口 当前）",
          "evidence": "奥斯曼 文书/编年（后起）/铭文/建筑/研究"
        },
        "sources": [
          "Tursun Beg 1978"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/巴尔干/安纳托利亚 及 周边",
          "path": "1453 入口 → 苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1453
          ]
        },
        "notes": "不写 蒂玛尔=单一 封建/德夫希尔梅=单 一 奴 役；写 军 役/忠 诚/张 力/能 动"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.ott1453.suleiman_peak_candidate",
        "local_name": "苏莱曼 时期 帝国 盛期（1520—66 后起/条件性）",
        "gloss": "1520—66 苏莱曼 一世 时期 奥斯曼 帝国 盛期；后起/条件性；1453 未发生",
        "carriers": [
          "苏莱曼 一世/奥斯曼 宫廷/帝国 精英"
        ],
        "conditions": [
          "1520—66 后起；1453 未发生"
        ],
        "appears_if": [
          "ot1453_suleiman_conditions"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "候选人；1453 不写 苏莱曼 已到/帝国 盛期 已到"
      }
    ],
    "programs": [
      {
        "program_id": "program.ott1453.fatih_istanbul_program",
        "emic_name": "Fātiḥ–İstanbul（法蒂赫 征服/定都 初 立 秩序）",
        "gloss": "1453 以 征服 君士坦丁堡/定都/重建/蒂玛尔/近卫军/乌里玛 建 奥斯曼 帝国 秩序",
        "source_current_refs": [
          "current.ott1453.fatih_istanbul_order",
          "current.ott1453.timar_devshirme_order"
        ],
        "tradition_refs": [
          "tradition.ott1453.sunni_hanafi_ulama",
          "tradition.ott1453.ottoman_ghaza_timar_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "征服 后 需 定都/人口/重建/蒂玛尔/近卫军/乌里玛 支持 建立 帝国 秩序",
        "claims": [
          "以 征服/定都/重建/蒂玛尔/近卫军/乌里玛 建 帝国 秩序"
        ],
        "goals": [
          {
            "claim": "以 征服/定都/重建/蒂玛尔/德夫希尔梅 确 立 法蒂赫 秩序",
            "priority": "首要"
          }
        ],
        "means": [
          "征战/定都/重建/人口 安置/蒂玛尔 封授/德夫希尔梅 征募"
        ],
        "timetable": "1453—1493；苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
        "supporters": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps"
        ],
        "bearers": [
          "actor.ott1453.mehmed_court"
        ],
        "organizations": [
          "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷"
        ],
        "patrons": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps"
        ],
        "beneficiaries": [
          "actor.ott1453.mehmed_court"
        ],
        "burden_bearers": [
          "actor.ott1453.reaya_dhimmi"
        ],
        "opponents": [
          "拜占庭 残 余/威尼斯/匈牙利/巴尔干 抵 抗"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.ott1453.timar_revenue",
            "relation.ott1453.millet_dhimma"
          ],
          "G": [
            "goal_cluster.ott1453.ot1453_order"
          ],
          "P": [
            "policy.ott1453.istanbul_reconstruction_timar",
            "policy.ott1453.devshirme_timar_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "cannot_if": [
            "无 1453 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ott1453.1",
            "statement": "1453 以 征服 君士坦丁堡/定都/重建/蒂玛尔/近卫军/乌里玛 建 奥斯曼 帝国 秩序",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1453—1493",
          "era_band": "B4",
          "year_start": 1453,
          "year_end": 1493,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不写 奥斯曼=苏莱曼 盛期/征服=文 明 恩 赐；1453 仅 初 立"
      },
      {
        "program_id": "program.ott1453.timar_devshirme_centralization",
        "emic_name": "Merkeziyyet–timār–devşirme（蒂玛尔/德夫希尔梅 中央 集权 秩 序）",
        "gloss": "以 蒂玛尔 封授/军役/收税/德夫希尔梅/近卫军/卡迪/乌里玛 整 合 巴尔干/安纳托利亚",
        "source_current_refs": [
          "current.ott1453.timar_devshirme_order",
          "current.ott1453.fatih_istanbul_order"
        ],
        "tradition_refs": [
          "tradition.ott1453.sunni_hanafi_ulama",
          "tradition.ott1453.ottoman_ghaza_timar_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "苏丹 需 军队/税/司法/宗教 支持 以 控制 巴尔干/安纳托利亚",
        "claims": [
          "以 蒂玛尔/德夫希尔梅/近卫军/乌里玛 建 中央 集权 秩序"
        ],
        "goals": [
          {
            "claim": "以 蒂玛尔 封授/德夫希尔梅/近卫军/乌里玛 加 强 苏丹 控制",
            "priority": "首要"
          }
        ],
        "means": [
          "蒂玛尔 登记/近卫军 征募/卡迪 司法/乌里玛 支持/征 税"
        ],
        "timetable": "1453—1493；苏莱曼 1520—66/坦齐马特 1839/立宪/1923 后起",
        "supporters": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps"
        ],
        "bearers": [
          "actor.ott1453.timar_janissary_corps"
        ],
        "organizations": [
          "穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷"
        ],
        "patrons": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps"
        ],
        "beneficiaries": [
          "actor.ott1453.mehmed_court"
        ],
        "burden_bearers": [
          "actor.ott1453.reaya_dhimmi"
        ],
        "opponents": [
          "蒂玛尔 持有者 抗命/近卫军 哗变/农民 逃匿"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.ott1453.timar_revenue",
            "relation.ott1453.millet_dhimma"
          ],
          "G": [
            "goal_cluster.ott1453.ot1453_order"
          ],
          "P": [
            "policy.ott1453.istanbul_reconstruction_timar",
            "policy.ott1453.devshirme_timar_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "cannot_if": [
            "无 1453 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ott1453.2",
            "statement": "以 蒂玛尔 封授/军役/收税/德夫希尔梅/近卫军/卡迪/乌里玛 整 合 巴尔干/安纳托利亚",
            "evidence_status": "debated",
            "source_refs": [
              "Tursun Beg 1978",
              "Kritovoulos 1954"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1453—1493",
          "era_band": "B4",
          "year_start": 1453,
          "year_end": 1493,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 中央 集权=单 一 成 功；写 张 力/差 异"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.ott1453.ot1453_order",
        "seat_ref": "seat.west-asia-north-africa.ottoman",
        "statement": "1453 建立/维持 法蒂赫 奥斯曼 秩序：穆罕默德二世/宫廷—近卫军/德夫希尔梅—蒂玛尔 持有者/卡迪/乌里玛—reaya/dhimmi millet；以 征服/蒂玛尔/军役/吉兹亚/乌里玛 维系",
        "genealogy": {
          "program_refs": [
            "program.ott1453.fatih_istanbul_program",
            "program.ott1453.timar_devshirme_centralization"
          ],
          "current_refs": [
            "current.ott1453.fatih_istanbul_order",
            "current.ott1453.timar_devshirme_order"
          ],
          "tradition_refs": [
            "tradition.ott1453.sunni_hanafi_ulama",
            "tradition.ott1453.ottoman_ghaza_timar_custom"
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
            "奥斯曼 贝伊国/奥尔汗/穆拉德 一世—二世 巴尔干 扩张"
          ]
        },
        "supporters": [
          "actor.ott1453.mehmed_court"
        ],
        "payers": [
          "actor.ott1453.reaya_dhimmi"
        ],
        "opponents": [
          "拜占庭 残 余/威尼斯/匈牙利/巴尔干 抵 抗"
        ],
        "promise": "苏丹 以 征服/保护/蒂玛尔/军饷/信仰 空间 换 军队 忠诚/乌里玛 认可/农民 税/劳役/dhimmi 吉兹亚",
        "criteria": [
          {
            "criterion": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔",
            "test": "fact.ott1453.ot1453_1453"
          },
          {
            "criterion": "蒂玛尔/德夫希尔梅/近卫军 在行",
            "test": "fact.ott1453.ot1453_timar"
          }
        ],
        "tensions": [
          "苏丹 集权 vs 蒂玛尔 持有者/近卫军/乌里玛 利 益",
          "征服/蒂玛尔/德夫希尔梅 vs reaya/dhimmi 税负/劳役/自 治"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1453 读作 征服/定都/蒂玛尔/德夫希尔梅/乌里玛 多方 联盟 与 张力 的 初 立 而 非 苏莱曼 盛期 或 文明 恩 赐"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Tursun Beg 1978"
        ],
        "horizon": "1453—约1500（法蒂赫；后起 苏莱曼/坦齐马特/1923）",
        "notes": "不写 苏莱曼/1789 坦齐马特/帝国 盛期 已到/奥斯曼=单一/征服=文明 恩 赐/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.ott1453.istanbul_reconstruction_timar",
        "domain": "infrastructure",
        "name": "伊斯坦布尔 重建/人口 安置 与 蒂玛尔 赋役 协调（入口 可提 执行 模板）",
        "proposed_by": "actor.ott1453.mehmed_court",
        "forum_requirements": [
          "venue.ott1453.istanbul_divan"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.ott1453.mehmed_court"
        ],
        "clauses": [
          "苏丹/迪万 组 织 伊斯坦布尔 重建/人口 安置/市 场/清真寺；蒂玛尔 封授 换 军役；reaya/dhimmi 纳 税/吉兹亚/劳役"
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
          "ot1453_mehmed_order_holds",
          "ot1453_timar_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "伊斯坦布尔 重建/人口 安置 与 蒂玛尔 赋役 协调（入口 可提 执行 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
            "outcome": "伊斯坦布尔 重建/人口 安置 与 蒂玛尔 赋役 协调（入口 可提 执行 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tursun Beg 1978"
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
            "B4"
          ],
          "years": [
            1453
          ],
          "facts": [
            "ot1453_mehmed_order_holds",
            "ot1453_timar_order_holds"
          ],
          "note": "入口 年 1453 当前；后起 条件性。"
        },
        "program_refs": [
          "program.ott1453.fatih_istanbul_program",
          "program.ott1453.timar_devshirme_centralization"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.ott1453.mehmed_court",
          "requires": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "timar_revenue_akce",
              "op": "add",
              "value": 80000,
              "unit": "akçe（税/军饷，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.ott1453.mehmed_court"
            ],
            "who_executes": [
              "actor.ott1453.mehmed_court"
            ],
            "who_bears": [
              "actor.ott1453.reaya_dhimmi"
            ],
            "harms": [
              "reaya/农民/dhimmi/工匠/下层/妇女 的 税/劳役/吉兹亚/德夫希尔梅 成本"
            ],
            "text_concise": "法蒂赫 苏丹 重建 伊斯坦布尔/安置 人口/封授 蒂玛尔；timar_revenue_akce 增，reaya/dhimmi 承担 税/劳役 成本",
            "text_explicit": "1453 穆罕默德二世 征服 君士坦丁堡 后，苏丹/迪万 组织 重建/人口 安置/市场/清真寺，封授 蒂玛尔 换 军役；timar_revenue_akce 增（估算），苏丹/近卫军/蒂玛尔 持有者/乌里玛 得 利，reaya/dhimmi/农民/妇女 承担 税/吉兹亚/劳役 成本；条件性 结果。"
          }
        }
      },
      {
        "id": "policy.ott1453.devshirme_timar_custom",
        "domain": "infrastructure",
        "name": "德夫希尔梅 征募/蒂玛尔 封授 惯例（在行 条款 引用 模板）",
        "proposed_by": "actor.ott1453.mehmed_court",
        "forum_requirements": [
          "venue.ott1453.istanbul_divan"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.ott1453.mehmed_court"
        ],
        "clauses": [
          "苏丹 按 惯例 从 巴尔干/安纳托利亚 征 募 德夫希尔梅/近卫军，向 蒂玛尔 持有者 封授 土地/税权 换 军役"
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
          "ot1453_mehmed_order_holds",
          "ot1453_timar_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "德夫希尔梅 征募/蒂玛尔 封授 惯例（在行 条款 引用 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔（穆罕默德二世（法蒂赫）/奥斯曼 苏丹/宫廷；伊斯坦布尔/巴尔干/安纳托利亚）",
            "outcome": "德夫希尔梅 征募/蒂玛尔 封授 惯例（在行 条款 引用 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Tursun Beg 1978"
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
            "B4"
          ],
          "years": [
            1453
          ],
          "facts": [
            "ot1453_mehmed_order_holds",
            "ot1453_timar_order_holds"
          ],
          "note": "入口 年 1453 当前；后起 条件性。"
        },
        "program_refs": [
          "program.ott1453.fatih_istanbul_program",
          "program.ott1453.timar_devshirme_centralization"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.ott1453.mehmed_court",
          "requires": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "timar_revenue_akce",
              "op": "add",
              "value": 60000,
              "unit": "akçe（税/军饷，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.ott1453.devshirme_timar_service",
        "clauseId": "clause.ott1453.devshirme_timar_service",
        "policyRef": "policy.ott1453.devshirme_timar_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1453,
        "proposedBy": "actor.ott1453.mehmed_court",
        "forum": "venue.ott1453.istanbul_divan",
        "executors": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps",
          "actor.ott1453.reaya_dhimmi"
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
            "note": "1453 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.ott1453.fatih_istanbul_program",
          "program.ott1453.timar_devshirme_centralization"
        ],
        "evidence_refs": [
          "Tursun Beg 1978"
        ],
        "execution": {
          "executor": "actor.ott1453.mehmed_court",
          "requires": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "timar_revenue_akce",
              "op": "add",
              "value": 40000,
              "unit": "akçe（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.ott1453.reaya_timar_share",
        "obligationId": "obligation.ott1453.reaya_timar_share",
        "instance": "relation.ott1453.timar_revenue",
        "type": "苏丹/蒂玛尔 持有者—reaya/dhimmi—税/劳役/吉兹亚（1453）",
        "terms": "巴尔干/安纳托利亚 农民/dhimmi 按 蒂玛尔/土地/惯例 向 苏丹/蒂玛尔 持有者 纳 税/劳役/吉兹亚",
        "status": "active",
        "addedYear": 1453,
        "execution": {
          "executor": "actor.ott1453.mehmed_court",
          "requires": [
            "fact.ott1453.ot1453_1453",
            "fact.ott1453.ot1453_timar"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "timar_revenue_akce",
              "op": "add",
              "value": 30000,
              "unit": "akçe（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.ott1453.village_burden",
        "who_orders": [
          "actor.ott1453.mehmed_court"
        ],
        "who_executes": [
          "actor.ott1453.mehmed_court",
          "actor.ott1453.timar_janissary_corps"
        ],
        "who_bears": [
          "actor.ott1453.reaya_dhimmi"
        ],
        "harms": [
          "reaya/农民/dhimmi/工匠/下层/妇女 的 税/劳役/吉兹亚/德夫希尔梅 成本"
        ],
        "magnitude": {
          "basis": "1453 伊斯坦布尔/巴尔干/安纳托利亚；人口/产出 无统计；按蒂玛尔/税册 估算"
        },
        "distribution": "按 阶层/宗教/性别 分层：苏丹/宫廷/近卫军/蒂玛尔 持有者/乌里玛/卡迪 得 土地/税/军饷/职位/秩序；reaya/农民/dhimmi/工匠/下层/妇女 承担 税/劳役/吉兹亚/德夫希尔梅",
        "text_concise": "1453 法蒂赫 初立 成本 落 reaya/农民/dhimmi/工匠/下层/妇女；苏丹/近卫军/蒂玛尔 持有者/乌里玛 得 土地/税/军饷",
        "text_explicit": "1453 穆罕默德二世 征服 君士坦丁堡/定都 伊斯坦布尔：苏丹/宫廷/近卫军/德夫希尔梅/蒂玛尔 持有者/乌里玛/卡迪 得 土地/税/军饷/职位/秩序；reaya/农民/dhimmi/东正教/亚美尼亚/犹太/工匠/下层/妇女 承担 税/劳役/吉兹亚/德夫希尔梅 征募 成本；条件性 结果，不写 苏莱曼 盛期 已到/征服=文明 恩赐。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Tursun Beg 1978"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "法蒂赫 征服/伊斯坦布尔/蒂玛尔/德夫希尔梅 记忆；后世 奥斯曼/欧洲 史学 以 征服=文明 冲突 或 盛期 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "苏丹/宫廷/近卫军/蒂玛尔 持有者/乌里玛/卡迪 的 土地/税/军饷（估算）"
          ],
          "uncounted": [
            "reaya/农民/dhimmi/工匠/下层/妇女 的 税/劳役/吉兹亚/德夫希尔梅 成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.ott1453.ot1453_1453",
        "region_id": "OZ-06",
        "domain": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔",
        "aspect": "organization",
        "statement": "1453 穆罕默德二世（法蒂赫）征服 君士坦丁堡/定都 伊斯坦布尔（传统/争议 细节）",
        "evidence": "奥斯曼 文书/编年（后起）/铭文/建筑/研究；围城 细节 有 争议",
        "carrier": [
          "actor.ott1453.mehmed_court"
        ],
        "constraint": "苏丹 权 力 受 近卫军/蒂玛尔 持有者/乌里玛/地方 精英 约束",
        "trend": {
          "direction": "improving",
          "evidence": "1453 初立；后起 苏莱曼 1520—66/坦齐马特/1923 条件性"
        },
        "valid_from": 1453,
        "valid_to": 1493,
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.ott1453.ot1453_timar",
        "region_id": "OZ-06",
        "domain": "1453 法蒂赫 征服 君士坦丁堡/定都 伊斯坦布尔",
        "aspect": "people",
        "statement": "蒂玛尔 封授/军役/税 收；德夫希尔梅 征募/近卫军；dhimmi millet 纳 吉兹亚/有限 自治",
        "evidence": "奥斯曼 文书/蒂玛尔 登记/编年/研究",
        "carrier": [
          "actor.ott1453.timar_janissary_corps",
          "actor.ott1453.reaya_dhimmi"
        ],
        "constraint": "农民/dhimmi 税负/劳役/德夫希尔梅 征募 重；逃匿/抵抗；蒂玛尔 持有者/近卫军 有 利 益/张力",
        "trend": {
          "direction": "stable",
          "evidence": "1453 蒂玛尔/德夫希尔梅/米勒特；后起 变 化 条件性"
        },
        "valid_from": 1453,
        "valid_to": 1493,
        "sources": [
          "Tursun Beg 1978"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "timar_revenue_akce",
        "value": 3000000,
        "unit": "akçe（税/军饷，估算/模拟）",
        "year": 1453,
        "note": "1453 蒂玛尔/税 收 akçe 流动（估算/示意）。"
      },
      {
        "region": "OZ-06",
        "register": "millet_harac_akce",
        "value": 800000,
        "unit": "akçe（吉兹亚/哈拉吉，估算/模拟）",
        "year": 1453,
        "note": "1453 dhimmi 吉兹亚 流动（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.ott1453.timar_rent_flow",
        "region": "OZ-06",
        "register": "timar_revenue_akce",
        "op": "add",
        "value": 120000,
        "unit": "akçe（税/军饷，估算/模拟）",
        "requires": [
          "fact.ott1453.ot1453_timar"
        ],
        "startYear": 1453,
        "endYear": 1533,
        "note": "1453—1533 蒂玛尔/税 收 流动（估算）。"
      },
      {
        "id": "flow.ott1453.harac_flow",
        "region": "OZ-06",
        "register": "millet_harac_akce",
        "op": "add",
        "value": 30000,
        "unit": "akçe（吉兹亚/哈拉吉，估算/模拟）",
        "requires": [
          "fact.ott1453.ot1453_1453"
        ],
        "startYear": 1453,
        "endYear": 1533,
        "note": "1453—1533 吉兹亚 流动（估算）。"
      }
    ],
    "conditions": {
      "ot1453_mehmed_order_holds": true,
      "ot1453_timar_order_holds": true,
      "ot1453_devshirme_order_holds": true,
      "ot1453_reaya_resistance": false,
      "ot1453_suleiman_conditions": false,
      "ot1453_tanzimat_conditions": false,
      "ot1453_byzantine_frontier": false,
      "ot1453_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
