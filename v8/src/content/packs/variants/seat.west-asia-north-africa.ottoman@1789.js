// W10 多年入口变体（v8-writer-west-south）：seat.west-asia-north-africa.ottoman @ 1789；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.west-asia-north-africa.ottoman",
    "dossier_ref": "dossier.west-asia-north-africa.ottoman.1789",
    "area_era_ref": "OZ-06-B5",
    "start_year": 1789,
    "entry_year": 1789,
    "entry_period": "E8",
    "arena": {
      "forums": [
        "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi：任免/财政/仪式/军事",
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
      "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷",
      "近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会",
      "安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.ott1789.ot1789_order"
    ],
    "initial_current_refs": [
      "current.ott1789.selim_nizam_order",
      "current.ott1789.janissary_ayancustom_order"
    ],
    "in_force_policies": [
      "clause.ott1789.iltizam_nizam_service"
    ],
    "actor_refs": [
      "actor.ott1789.selim_court",
      "actor.ott1789.janissary_ayans",
      "actor.ott1789.ulama_guilds",
      "actor.ott1789.reaya_peasants"
    ],
    "entry_card": {
      "who_rules": "1789 塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会 共治",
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
        "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起"
      ],
      "paths": [
        "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B5；伊斯坦布尔/安纳托利亚/巴尔干/埃及）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1789—约1807（塞利姆三世/尼扎姆-杰迪德；后起 马哈茂德二世/坦齐马特/立宪/1923）",
    "visibility": "public",
    "composite_note": "1789 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.ott1789.seat.1789",
        "statement": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
        "evidence_status": "debated",
        "source_refs": [
          "Cevdet 1854",
          "Shaw 1971"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ott1789.1789",
        "note": "1789 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1789 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "奥斯曼 文书/编年（后起）/改革 法 令/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（1789 塞利姆三世；base 1299 未动）。不写 坦齐马特/1923 已到；来源 Cevdet/Shaw/Aksan/Yaycıoğlu/Finkel。",
    "name": "奥斯曼（1789）"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.ottoman.1789",
    "names": {
      "endonym": "Devlet-i ʿAlīye-i ʿOsmānīye（奥斯曼 帝国；1789 塞利姆 三世）",
      "exonyms": [
        "奥斯曼"
      ],
      "period": "1789—约1807（本席 当前；塞利姆 三世/尼扎姆-杰迪德 初起；后起 坦齐马特 1839/1923）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1789 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "奥斯曼 文书/编年（后起）/改革 法 令/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "奥斯曼 文书/编年（后起）/改革 法 令/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.ott1789.ot1789_1789",
      "fact.ott1789.ot1789_nizam"
    ],
    "relation_instances": [
      "relation.ott1789.iltizam_tax",
      "relation.ott1789.nizam_janissary_ulama"
    ],
    "tradition_refs": [
      "tradition.ott1789.sunni_hanafi_ulama",
      "tradition.ott1789.nizam_jadid_custom"
    ],
    "actor_refs": [
      "actor.ott1789.selim_court",
      "actor.ott1789.janissary_ayans",
      "actor.ott1789.ulama_guilds",
      "actor.ott1789.reaya_peasants"
    ],
    "institution_refs": [
      "institution.ott1789.nizam_jadid_diwan"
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
        "from": "奥斯曼 古典 体制/18c 战争/阿扬 地方化/俄土 战争",
        "to": "seat.west-asia-north-africa.ottoman",
        "type": "塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起",
        "year": 1789,
        "note": "1789 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.ottoman"
    ],
    "currents_by_era": [
      {
        "era": "B5",
        "year_start": 1789,
        "year_end": 1829,
        "current_ref": "current.ott1789.selim_nizam_order",
        "note": "塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Ahmed Cevdet Pasha, Tarih-i Cevdet (Ottoman chronicle, 1854–1884)",
        "type": "primary",
        "note": "19 世纪 奥斯曼 编年（一手 后世 史料）。"
      },
      {
        "label": "Stanford J. Shaw, Between Old and New: The Ottoman Empire under Sultan Selim III, 1789–1807 (Harvard University Press, 1971)",
        "type": "secondary",
        "note": "塞利姆三世/尼扎姆-杰迪德/改革 与 近卫军/乌里玛/阿扬。"
      },
      {
        "label": "Virginia H. Aksan, Ottoman Wars 1700–1870: An Empire Besieged (Longman, 2007)",
        "type": "secondary",
        "note": "奥斯曼 战争/军事 改革/欧洲 列强/财政。"
      },
      {
        "label": "Ali Yaycıoğlu, Partners of the Empire: The Crisis of the Ottoman Order in the Age of Revolutions (Stanford University Press, 2016)",
        "type": "secondary",
        "note": "阿扬/包税/地方 秩序/奥斯曼 危机/改革。"
      },
      {
        "label": "Caroline Finkel, Osman's Dream: The History of the Ottoman Empire (John Murray, 2005)",
        "type": "secondary",
        "note": "奥斯曼 通史/塞利姆三世/改革/近卫军。"
      }
    ],
    "evidence": [
      {
        "id": "ev.ott1789.dossier.1789",
        "statement": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
        "evidence_status": "debated",
        "source_refs": [
          "Cevdet 1854",
          "Shaw 1971",
          "Aksan 2007"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ott1789.1789",
        "note": "1789 年代/人物/制度 细节 有 争议"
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
      "若 1789 未发生 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起，走向 可能 不同"
    ],
    "must_not_collapse": [
      "1789 不写 坦齐马特 1839/立宪 1876/1923 共和国 已到；不写 塞利姆=完美 改革 者/近卫军=单一 反动/改革=必然 进步/绝对 独断"
    ],
    "key_debates": [
      "塞利姆三世 即位/改革 初起 年代/尼扎姆-杰迪德 规模/近卫军 反对/乌里玛 态度/阿扬 角色 有 争议"
    ],
    "sensitivity_notes": [
      [
        "reaya/农民/dhimmi/工匠/下层/妇女：不写 被动/单一；写 税/包税/兵役/吉兹亚/抵抗/能动",
        "苏丹/近卫军/乌里玛/阿扬/改革：不写 塞利姆=英雄或暴君 单一/近卫军=单一 反动/改革=必然 进步/欧洲=恩赐 单一；写 合作/张力/差异"
      ]
    ],
    "avoid_list": [
      "坦齐马特 1839/立宪 1876/1908/1923 共和国/马哈茂德二世 全 面 改革 已 发生"
    ],
    "notes": "只覆盖 1789 塞利姆三世 入口；后起 马哈茂德二世/坦齐马特/立宪/1923 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.ott1789.selim_court",
        "name": "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷/尼扎姆-杰迪德 改革 派",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "identity": "塞利姆三世（1789）/奥斯曼 苏丹；尼扎姆-杰迪德 改革/新 军/欧洲 顾问",
          "org": "苏丹 宫廷/大维齐尔/尼扎姆-杰迪德 新 军/欧洲 顾问"
        },
        "resources": [
          "苏丹 权威/新 军/国库/伊斯坦布尔/欧洲 技术"
        ],
        "organization": {
          "type": "苏丹 宫廷/大维齐尔/尼扎姆-杰迪德 新 军/欧洲 顾问",
          "reach": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "苏丹 令/新 军/征 税/任 命/外 交/欧 洲 顾 问"
        ],
        "exit_options": [
          "被 废/被 弑/战败"
        ],
        "venues": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "demands": [
          "乌里玛 认可/近卫军 顺从/阿扬 合作/农民 税/兵 役"
        ],
        "red_lines": [
          "近卫军 哗变/阿扬 抗命/乌里玛 反对/农民 逃匿"
        ],
        "posture": "以 苏丹 权威/尼扎姆-杰迪德 新 军/税 改/欧 洲 顾问 推 改革；受 近卫军/乌里玛/阿扬/外 部 战 争 约 束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1789.1",
            "statement": "塞利姆三世（1789）/奥斯曼 苏丹；尼扎姆-杰迪德 改革/新 军/欧洲 顾问",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "notes": "以 苏丹 权威/尼扎姆-杰迪德 新 军/税 改/欧 洲 顾问 推 改革；受 近卫军/乌里玛/阿扬/外 部 战 争 约 束"
      },
      {
        "id": "actor.ott1789.janissary_ayans",
        "name": "近卫军（耶尼切里）/阿扬（地方 显贵）/包税人",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "identity": "近卫军/阿扬/包税人；军 饷/特权/地方 治 理/包 税/私 兵",
          "org": "近卫军 军团/阿扬 家 族/包 税 网 络"
        },
        "resources": [
          "近卫军 特 权/阿扬 地方 势 力/包 税/军 队/税 收"
        ],
        "organization": {
          "type": "近卫军 军团/阿扬 家 族/包 税 网 络",
          "reach": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "军 饷/特权/抗 命/包 税/地方 征 调"
        ],
        "exit_options": [
          "被 新 军 取代/被 削 权/叛 乱 失 败"
        ],
        "venues": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "demands": [
          "近卫军 特 权/军 饷；阿扬 地 方 权 力/包 税 利 益"
        ],
        "red_lines": [
          "新 军/削 权/裁 撤/夺 包 税"
        ],
        "posture": "以 近卫军 特 权/阿扬 地 方 势 力/包 税 换 军 役/治 理/收 入；与 苏丹 合作/对 抗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1789.2",
            "statement": "近卫军/阿扬/包税人；军 饷/特权/地方 治 理/包 税/私 兵",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "notes": "以 近卫军 特 权/阿扬 地 方 势 力/包 税 换 军 役/治 理/收 入；与 苏丹 合作/对 抗"
      },
      {
        "id": "actor.ott1789.ulama_guilds",
        "name": "乌里玛（ulema）/苏菲/行会（esnaf）/卡迪",
        "archetype": "idea_knowledge_actor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "identity": "乌里玛/穆夫提/苏菲 谢赫/行会 首 领/卡迪；教 法/教 育/调 解/宗 教 正 当 性",
          "org": "乌里玛/苏菲 道堂/卡迪 法 庭/行会"
        },
        "resources": [
          "教 法/宗 教 权 威/教 育/调 解/行 会 网 络/道 德"
        ],
        "organization": {
          "type": "乌里玛/苏菲 道堂/卡迪 法 庭/行会",
          "reach": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "教 法 裁 决/讲 道/教 育/调 解/行 会 自 治/请 愿"
        ],
        "exit_options": [
          "被 苏丹 换 人/被 改 革 边 缘 化/联 合 反 对"
        ],
        "venues": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "demands": [
          "宗 教 空 间/地 位/地 产/行 会 特 权/不 被 改 革 削 弱"
        ],
        "red_lines": [
          "新 制/西 式 改 革/削 其 权/取 缔 特 权"
        ],
        "posture": "以 教 法/宗 教 权 威/行 会/调 解 为 苏丹 与 阿扬/近卫军 服 务/谈 判；换 尊 重/地 位/地 产",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1789.3",
            "statement": "乌里玛/穆夫提/苏菲 谢赫/行会 首 领/卡迪；教 法/教 育/调 解/宗 教 正 当 性",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "notes": "不写 乌里玛=单 一 反 动/近 卫 军=单 一 腐 败；有 差 异/合 作/张 力"
      },
      {
        "id": "actor.ott1789.reaya_peasants",
        "name": "安纳托利亚/巴尔干/阿拉伯 农民（reaya）/dhimmi/工匠/商人/妇女",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "identity": "农民/dhimmi/工匠/商人/妇女；纳 税/包 税/兵 役/劳 役/吉 兹 亚",
          "org": "村 社/家 族/行 会/宗 教 社 群（millet）"
        },
        "resources": [
          "谷 粮/劳 役/税/吉 兹 亚/手 工/贸 易/地 方 知 识"
        ],
        "organization": {
          "type": "村 社/家 族/行 会/宗 教 社 群（millet）",
          "reach": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 税/包 税/兵 役/劳 役/请 愿/逃 匿"
        ],
        "exit_options": [
          "逃 匿/迁 徙/改 宗（有 限）/投 靠 阿 扬"
        ],
        "venues": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "demands": [
          "减 税/保 护/信 仰 空 间/安 全/不 加 派"
        ],
        "red_lines": [
          "过 重 税/包 税 盘 剥/兵 役/夺 地/歧 视"
        ],
        "posture": "以 村 社/行 会/宗 教 社 群 生 产/贸 易；纳 税/包 税/兵 役/吉 兹 亚；遇 重 压 逃 匿/抵 抗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.ott1789.4",
            "statement": "农民/dhimmi/工匠/商人/妇女；纳 税/包 税/兵 役/劳 役/吉 兹 亚",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "notes": "以 村 社/行 会/宗 教 社 群 生 产/贸 易；纳 税/包 税/兵 役/吉 兹 亚；遇 重 压 逃 匿/抵 抗"
      }
    ],
    "relations": [
      {
        "id": "relation.ott1789.iltizam_tax",
        "region_id": "OZ-06",
        "sector": "苏丹/阿扬/包税人—农民（reaya）—税/包税/兵役（1789）",
        "type": "苏丹/阿扬/包税人—农民—税/包税/兵役",
        "fields": {
          "possession_control": "土地由 农民 使用；苏丹 以 包税/蒂玛尔 残余/赐封 介入",
          "labor_coercion_consent": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "surplus_extraction": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "塞利姆三世 以 苏丹/奥斯曼 家族/乌里玛/尼扎姆-杰迪德 军/欧式 训练 得 正当性；旧 近卫军/乌里玛 质疑；近卫军 哗变/阿扬 抗命/乌里玛 反对/农民 抗税/逃匿/巴尔干 起义"
        },
        "terms": [
          "农民/村社：谷 粮/税/包 税/兵 役/劳 役；苏丹/阿扬：保 护/秩 序/部 分 减 税/地 方 责 任"
        ],
        "predominance": {
          "status": "苏丹/宫廷—近卫军/阿扬/乌里玛/行会—reaya/dhimmi",
          "basis": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "miri_revenue_kurush",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.ott1789.ot1789_1789"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "近卫军 哗变/阿扬 抗命/乌里玛 反对/农民 抗税/逃匿/巴尔干 起义"
        ],
        "recent_changes": [
          "1789 入口 变化"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "不作 包税=单 一 盘 剥/农民=被 动；写 议 价/逃 匿/抵 抗"
      },
      {
        "id": "relation.ott1789.nizam_janissary_ulama",
        "region_id": "OZ-06",
        "sector": "苏丹/尼扎姆-杰迪德 新 军—近卫军/乌里玛/行会—改 革/特权/正当性（1789）",
        "type": "苏丹/新军—近卫军/乌里玛/行会—改革/特权/正当性",
        "fields": {
          "possession_control": "土地由 农民 使用；苏丹 以 包税/蒂玛尔 残余/赐封 介入",
          "labor_coercion_consent": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "surplus_extraction": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "塞利姆三世 以 苏丹/奥斯曼 家族/乌里玛/尼扎姆-杰迪德 军/欧式 训练 得 正当性；旧 近卫军/乌里玛 质疑；近卫军 哗变/阿扬 抗命/乌里玛 反对/农民 抗税/逃匿/巴尔干 起义"
        },
        "terms": [
          "近卫军：军 饷/特 权/军 役；乌里玛/行 会：宗 教 正 当 性/行 会 秩 序/民 意；苏丹：改 革/改 组/新 军"
        ],
        "predominance": {
          "status": "苏丹/宫廷—近卫军/阿扬/乌里玛/行会—reaya/dhimmi",
          "basis": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "miri_revenue_kurush",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.ott1789.ot1789_1789"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "近卫军 哗变/阿扬 抗命/乌里玛 反对/农民 抗税/逃匿/巴尔干 起义"
        ],
        "recent_changes": [
          "1789 入口 变化"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "不写 近卫军=单 一 反 动/乌里玛=单 一 阻 碍/欧 式 改 革=必 然 进 步"
      }
    ],
    "institutions": [
      {
        "id": "institution.ott1789.nizam_jadid_diwan",
        "type": "奥斯曼 苏丹/迪万/尼扎姆-杰迪德 新 军/包 税/行 会 监 管（1789 改 革 初 起）",
        "carrier": "塞利姆三世/大维齐尔/新 军 军 官/乌里玛/阿扬/包税人",
        "rules": [
          "苏丹 以 迪万/新 军/包 税/宗 教 认 可 推 改 革；需 乌里玛/阿扬/行 会/近卫军 配 合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "creation_conditions": [
          "不作 改 革=必 然 进 步/绝 对 独 断；改 革 与 压 榨/抵 抗/张 力 并 存"
        ],
        "evidence": [
          {
            "id": "ev.inst.ott1789.1",
            "statement": "奥斯曼 苏丹/迪万/尼扎姆-杰迪德 新 军/包 税/行 会 监 管（1789 改 革 初 起）",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Cevdet 1854",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Cevdet 1854",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Cevdet 1854",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Cevdet 1854",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.ott1789.istanbul_divan_1789",
        "name": "伊斯坦布尔 宫廷/迪万/尼扎姆-杰迪德 新 军 营（1789 改 革 初起）",
        "who_enters": [
          "苏丹/王族/大维齐尔/新 军 军 官/乌里玛/阿扬/使节"
        ],
        "procedure": [
          "迪万 会议/苏丹 令/新 军/征 税/任 命/外 交/欧 洲 顾 问"
        ],
        "veto_points": [
          "近卫军 哗变/乌里玛 反 对/阿扬 抗 命/外 部 战 争/集 团 压 力"
        ],
        "scope": "伊斯坦布尔/安纳托利亚/巴尔干/埃及；1789 改 革 初起",
        "records_leakage": {
          "records": "奥斯曼 文书/编年（后起）/改革 法 令/研究",
          "leakage": "多由 宫廷/改革 派/后起 史家 书写；农民/近卫军/行 会 下层/妇女 少记录"
        },
        "active_when": [
          "ot1789_selim_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.ott1789.1",
            "statement": "伊斯坦布尔 宫廷/迪万/尼扎姆-杰迪德 新 军 营（1789 改 革 初起）",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.ott1789.sunni_hanafi_ulama",
        "local_name": "al-Islām al-ḥanafī al-sunnī（逊尼 哈乃斐 伊斯兰/乌里玛/苏菲）",
        "category": "religion",
        "provenance": {
          "period": "约 11—19c（奥斯曼 逊尼 哈乃斐 传统；1789 前后）",
          "era_band": "B5",
          "year_start": 1300,
          "year_end": 1850,
          "region": "OZ-06（伊斯坦布尔/安纳托利亚/巴尔干/埃及）"
        },
        "texts": {
          "oral": [
            "古兰 诵读/圣训/教法 讲 论/苏菲 赞念/口传"
          ],
          "written": [
            "古兰/圣训/哈乃斐 教法/乌里玛 著作/卡迪 判 决/法 特 瓦"
          ]
        },
        "symbols": [
          "清真寺/古兰/教法/苏菲 道堂/奥斯曼 苏丹"
        ],
        "concepts": [
          "tawḥīd/哈乃斐 教法/乌里玛/苏菲/正义"
        ],
        "carriers": [
          "乌里玛/卡迪/穆夫提/苏菲 教团/苏丹/信众"
        ],
        "institutions": [
          "institution.ott1789.nizam_jadid_diwan"
        ],
        "status": {
          "state": "苏丹/乌里玛 主导（1789；与 近卫军 苏菲 关 系/东正教/亚美尼亚/犹太 millet 并存）",
          "evidence": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "reinterpretation_evidence": [
          "苏丹 以 乌里玛 认 可/尼扎姆-杰迪德 正 当 化 改 革；乌里玛 对 欧 式 改 革/宗 教 正 统 有 合 作/张 力"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "linked_currents": [
          "current.ott1789.selim_nizam_order",
          "current.ott1789.janissary_ayancustom_order"
        ],
        "misreadings": [
          "“伊斯兰=现 代 化 障 碍/乌里玛=铁 板 反 动”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "path": "1789 入口 → 马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1789
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.ott1789.nizam_jadid_custom",
        "local_name": "Niẓām-ı Cedīd 惯行（新 制/欧 式 军 事/财 政 改 革 惯例）",
        "category": "custom",
        "provenance": {
          "period": "1789—1807（塞利姆 三世 尼扎姆-杰迪德 改 革；1789 初 起）",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1807,
          "region": "OZ-06（伊斯坦布尔/安纳托利亚/巴尔干/埃及）"
        },
        "texts": {
          "oral": [
            "改 革 派 口 传/新 军 训 练/欧 洲 顾 问"
          ],
          "written": [
            "新 军 法 令/税 改 文 书/欧 洲 军 事 教 范/编年（后起）"
          ]
        },
        "symbols": [
          "新 军 制 服/欧 式 教 范/新 税/法 令"
        ],
        "concepts": [
          "尼扎姆-杰迪德/新 军/税 改/欧 洲 技 术/忠 诚"
        ],
        "carriers": [
          "塞利姆 三世/改 革 派/新 军 军 官/欧 洲 顾 问"
        ],
        "institutions": [
          "institution.ott1789.nizam_jadid_diwan"
        ],
        "status": {
          "state": "苏丹/改 革 派 主导（1789 初 起；与 乌里玛/近卫军/阿扬/行 会 并 存/冲 突）",
          "evidence": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "reinterpretation_evidence": [
          "塞利姆 三世 以 新 制/欧 式 训 练/改 革 正 当 化；后 起 被 近卫军/乌里玛 反 对/废 黜"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "linked_currents": [
          "current.ott1789.selim_nizam_order",
          "current.ott1789.janissary_ayancustom_order"
        ],
        "misreadings": [
          "“改 革=必 然 进 步/欧 洲=恩 赐/近卫军=单 一 反 动”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "path": "1789 入口 → 马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1789
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.ott1789.selim_nizam_order",
        "context": {
          "region": "OZ-06",
          "era": "B5",
          "year": 1789,
          "band_id": "B5",
          "seat": "seat.west-asia-north-africa.ottoman",
          "society": "1789：塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi",
          "conditions": [
            "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
            "苏丹/宫廷—近卫军/阿扬/乌里玛/行会—reaya/dhimmi"
          ],
          "carriers": [
            "塞利姆三世/奥斯曼 苏丹/宫廷/新 军/欧洲 顾问"
          ]
        },
        "local_name": "Niẓām-ı Cedīd 秩 序（塞利姆 三世/尼扎姆-杰迪德 改 革 秩 序）",
        "gloss": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 初 起：以 苏丹 权威/新 军/税 改/欧 洲 顾问/乌里玛 支 持 推 改 革",
        "claims": {
          "authority": "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷 以 军队/官僚/宗教 治 伊斯坦布尔/安纳托利亚/巴尔干/埃及；受 近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会/村社 约束",
          "obligation": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "wealth_labor": "农业 税/包税/阿扬；近卫军 经济/行会/贸易；战争 财政",
          "family_gender": "1789：塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi",
          "sacred_ritual": "逊尼 哈乃斐 伊斯兰/乌里玛/苏菲；东正教/亚美尼亚/犹太 millet 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ott1789.sunni_hanafi_ulama",
            "tradition.ott1789.nizam_jadid_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Cevdet 1854 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ott1789.ot1789_1789"
          ]
        },
        "linked_traditions": [
          "tradition.ott1789.sunni_hanafi_ulama",
          "tradition.ott1789.nizam_jadid_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "塞利姆三世/奥斯曼 苏丹/宫廷/新 军/欧洲 顾问"
        ],
        "organizations": [
          "塞利姆三世/奥斯曼 苏丹/宫廷/新 军/欧洲 顾问"
        ],
        "institutions": [
          "institution.ott1789.nizam_jadid_diwan"
        ],
        "channels": [
          "Niẓām-ı Cedīd 秩 序（塞利姆 三世/尼扎姆-杰迪德 改 革 秩 序）"
        ],
        "patrons": [
          "苏丹/宫廷/尼扎姆-杰迪德 改 革 派"
        ],
        "actions": [
          "新 军/税 改/欧 洲 技 术/外 交/中央 集 权"
        ],
        "texts_slogans": [
          "尼扎姆-杰迪德/新 制 法 令"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "新 军/改 革 派/欧 洲 顾问"
        ],
        "opponents": [
          "近卫军/乌 里 玛 保 守 派/阿 扬/外 部 战 争"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "苏丹/新 军/乌里玛/近卫军/阿扬 派 系"
        ],
        "recent_evidence": [
          "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1789 入口 秩序"
        ],
        "status": {
          "state": "organized（1789；入口 当前）",
          "evidence": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "sources": [
          "Cevdet 1854"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "path": "1789 入口 → 马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1789
          ]
        },
        "notes": "不写 塞利姆=完 美 改 革 者/欧 式 改 革=必 然 进 步；1789 仅 初 起；不写 坦齐马特/1923 已 到"
      },
      {
        "id": "current.ott1789.janissary_ayancustom_order",
        "context": {
          "region": "OZ-06",
          "era": "B5",
          "year": 1789,
          "band_id": "B5",
          "seat": "seat.west-asia-north-africa.ottoman",
          "society": "1789：塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi",
          "conditions": [
            "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
            "苏丹/宫廷—近卫军/阿扬/乌里玛/行会—reaya/dhimmi"
          ],
          "carriers": [
            "近卫军/阿扬/包税人/乌里玛/行会/卡迪"
          ]
        },
        "local_name": "Yeniçeri–ayan 秩 序（近卫军/阿扬/乌里玛/行 会 秩 序）",
        "gloss": "近卫军 特 权/军 饷；阿扬 地 方 势 力/包 税；乌里玛 宗 教 权 威/行 会 自 治；与 苏丹 改 革 合作/对 抗",
        "claims": {
          "authority": "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷 以 军队/官僚/宗教 治 伊斯坦布尔/安纳托利亚/巴尔干/埃及；受 近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会/村社 约束",
          "obligation": "农民 纳税/包税；近卫军 军饷/特权；工匠 行会；dhimmi 吉兹亚",
          "wealth_labor": "农业 税/包税/阿扬；近卫军 经济/行会/贸易；战争 财政",
          "family_gender": "1789：塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷—近卫军（耶尼切里）/阿扬（地方 显贵）/乌里玛/行会—安纳托利亚/巴尔干/阿拉伯 农民（reaya）/工匠/商人/妇女；dhimmi",
          "sacred_ritual": "逊尼 哈乃斐 伊斯兰/乌里玛/苏菲；东正教/亚美尼亚/犹太 millet 并存",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ott1789.sunni_hanafi_ulama",
            "tradition.ott1789.nizam_jadid_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Cevdet 1854 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ott1789.ot1789_1789"
          ]
        },
        "linked_traditions": [
          "tradition.ott1789.sunni_hanafi_ulama",
          "tradition.ott1789.nizam_jadid_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "近卫军/阿扬/包税人/乌里玛/行会/卡迪"
        ],
        "organizations": [
          "近卫军/阿扬/包税人/乌里玛/行会/卡迪"
        ],
        "institutions": [
          "institution.ott1789.nizam_jadid_diwan"
        ],
        "channels": [
          "Yeniçeri–ayan 秩 序（近卫军/阿扬/乌里玛/行 会 秩 序）"
        ],
        "patrons": [
          "近卫军 军团/阿扬/乌里玛/行会"
        ],
        "actions": [
          "军 饷/特 权/抗 命/包 税/宗 教 裁 决/行 会 自 治/请 愿"
        ],
        "texts_slogans": [
          "近卫军/阿扬/乌里玛/行 会 特 权 叙 事"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "乌里玛/阿扬/近卫军（部 分）"
        ],
        "opponents": [
          "苏丹/新 军/改 革 派/欧 洲 顾问"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "近卫军/阿扬/乌里玛/行 会 派 系"
        ],
        "recent_evidence": [
          "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1789 入口 秩序"
        ],
        "status": {
          "state": "organized（1789；入口 当前）",
          "evidence": "奥斯曼 文书/编年（后起）/改革 法 令/研究"
        },
        "sources": [
          "Cevdet 1854"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "伊斯坦布尔/安纳托利亚/巴尔干/埃及 及 周边",
          "path": "1789 入口 → 马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.ottoman"
          ],
          "year_window": [
            1789
          ]
        },
        "notes": "不写 近卫军=单 一 腐 败/反 动，乌里玛=单 一 反 对；写 合 作/张 力/差 异/能 动"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.ott1789.tanzimat_candidate",
        "local_name": "坦齐马特 1839/立宪 1876/1923 共和国（后起/条件性）",
        "gloss": "1839 坦齐马特/1876 立宪/1908/1923 共和国；后起/条件性；1789 未发生",
        "carriers": [
          "马哈茂德二世/奥斯曼 改革 派/青年 奥斯曼/青年 土耳其/凯末尔"
        ],
        "conditions": [
          "1839/1876/1923 后起；1789 未发生"
        ],
        "appears_if": [
          "ot1789_tanzimat_conditions"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "候选人；1789 不写 坦齐马特/立宪/1923 已 到"
      }
    ],
    "programs": [
      {
        "program_id": "program.ott1789.nizam_jadid_program",
        "emic_name": "Niẓām-ı Cedīd（尼扎姆-杰迪德 军政 改革 初 起 秩序）",
        "gloss": "1789 以 塞利姆 三世/苏丹 权威/新 军/税 改/欧 洲 顾问/乌里玛 支 持 推 改 革",
        "source_current_refs": [
          "current.ott1789.selim_nizam_order",
          "current.ott1789.janissary_ayancustom_order"
        ],
        "tradition_refs": [
          "tradition.ott1789.sunni_hanafi_ulama",
          "tradition.ott1789.nizam_jadid_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1789 战 败/财政/军 事 压 力 下 需 新 军/税 改/欧 洲 技 术 推 改 革",
        "claims": [
          "以 新 军/税 改/欧 洲 技 术/苏丹 权 威 推 尼扎姆-杰迪德"
        ],
        "goals": [
          {
            "claim": "以 新 军/税 改/欧 洲 顾 问 增 强 苏丹 与 军 队",
            "priority": "首要"
          }
        ],
        "means": [
          "新 军/征 兵/税 改/欧 洲 军 事 教 范/欧 洲 顾问"
        ],
        "timetable": "1789—1829；马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
        "supporters": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans"
        ],
        "bearers": [
          "actor.ott1789.selim_court"
        ],
        "organizations": [
          "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷/尼扎姆-杰迪德 改革 派"
        ],
        "patrons": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans"
        ],
        "beneficiaries": [
          "actor.ott1789.selim_court"
        ],
        "burden_bearers": [
          "actor.ott1789.reaya_peasants",
          "actor.ott1789.janissary_ayans"
        ],
        "opponents": [
          "近卫军/乌里玛 保 守 派/阿扬/外 部 战 争"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "G": [
            "goal_cluster.ott1789.ot1789_order"
          ],
          "P": [
            "policy.ott1789.nizam_jadid_troops",
            "policy.ott1789.ayancustom_iltizam_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "cannot_if": [
            "无 1789 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ott1789.1",
            "statement": "1789 以 塞利姆 三世/苏丹 权威/新 军/税 改/欧 洲 顾问/乌里玛 支 持 推 改 革",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1789—1829",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1829,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不写 改 革=必 然 进 步/塞利姆=英 雄 单 一/近卫军=单 一 反 动"
      },
      {
        "program_id": "program.ott1789.ayancustom_fiscal_program",
        "emic_name": "Aʿyān–iltizām 秩 序（阿扬/包税/行 会/乌里玛 财政 地方 秩 序）",
        "gloss": "以 阿扬/包税人/行 会/乌里玛 的 地方 征 税/包 税/调 解 维 持 财 政 与 地 方 秩 序",
        "source_current_refs": [
          "current.ott1789.janissary_ayancustom_order",
          "current.ott1789.selim_nizam_order"
        ],
        "tradition_refs": [
          "tradition.ott1789.sunni_hanafi_ulama",
          "tradition.ott1789.nizam_jadid_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "苏丹 改 革 需 阿扬/包税人/行 会/乌里玛 的 地方 合 作/税 收",
        "claims": [
          "以 阿扬/包税/行 会/乌里玛 地方 秩 序 维 持 财 政"
        ],
        "goals": [
          {
            "claim": "以 包 税/阿扬 合 作/行 会/乌里玛 调 解 稳 定 税 收",
            "priority": "首要"
          }
        ],
        "means": [
          "包 税/阿扬 征 调/行 会/乌里玛 调 解/请 愿"
        ],
        "timetable": "1789—1829；马哈茂德二世/坦齐马特 1839/立宪 1876/1908/1923 共和国 后起",
        "supporters": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans"
        ],
        "bearers": [
          "actor.ott1789.janissary_ayans"
        ],
        "organizations": [
          "塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷/尼扎姆-杰迪德 改革 派"
        ],
        "patrons": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans"
        ],
        "beneficiaries": [
          "actor.ott1789.selim_court"
        ],
        "burden_bearers": [
          "actor.ott1789.reaya_peasants"
        ],
        "opponents": [
          "苏丹 改 革 派/近卫军/农 民 抗 税"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.ott1789.iltizam_tax",
            "relation.ott1789.nizam_janissary_ulama"
          ],
          "G": [
            "goal_cluster.ott1789.ot1789_order"
          ],
          "P": [
            "policy.ott1789.nizam_jadid_troops",
            "policy.ott1789.ayancustom_iltizam_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "cannot_if": [
            "无 1789 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ott1789.2",
            "statement": "以 阿扬/包税人/行 会/乌里玛 的 地方 征 税/包 税/调 解 维 持 财 政 与 地 方 秩 序",
            "evidence_status": "debated",
            "source_refs": [
              "Cevdet 1854",
              "Shaw 1971"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1789—1829",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1829,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 阿扬=单 一 反 动/地方=单 一 停 滞；写 谈 判/合 作/张 力/能 动"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.ott1789.ot1789_order",
        "seat_ref": "seat.west-asia-north-africa.ottoman",
        "statement": "1789 建立/维持 塞利姆 三世/尼扎姆-杰迪德 奥斯曼 秩序：苏丹/宫廷—新 军/近卫军/阿扬/乌里玛/行 会—reaya/dhimmi millet；以 苏丹 权威/新 军/税 改/包 税/教 法 维 系",
        "genealogy": {
          "program_refs": [
            "program.ott1789.nizam_jadid_program",
            "program.ott1789.ayancustom_fiscal_program"
          ],
          "current_refs": [
            "current.ott1789.selim_nizam_order",
            "current.ott1789.janissary_ayancustom_order"
          ],
          "tradition_refs": [
            "tradition.ott1789.sunni_hanafi_ulama",
            "tradition.ott1789.nizam_jadid_custom"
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
            "奥斯曼 古典 体制/18c 战争/阿扬 地方化/俄土 战争"
          ]
        },
        "supporters": [
          "actor.ott1789.selim_court"
        ],
        "payers": [
          "actor.ott1789.reaya_peasants"
        ],
        "opponents": [
          "近卫军 哗 变 者/乌里玛 保 守 派/阿扬 抗 命/外 部 战 争"
        ],
        "promise": "苏丹 以 保护/秩 序/军 饷/宗 教 认 可/行 会 空 间 换 近卫军/乌里玛/阿扬 合 作，换 农 民 税/兵 役/dhimmi 吉 兹 亚",
        "criteria": [
          {
            "criterion": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 初起",
            "test": "fact.ott1789.ot1789_1789"
          },
          {
            "criterion": "新 军/税 改/包 税/行 会 在行",
            "test": "fact.ott1789.ot1789_nizam"
          }
        ],
        "tensions": [
          "苏丹 改 革 集 权 vs 近卫军/阿扬/乌里玛 特 权/自 治",
          "新 军/税 改/欧 洲 顾问 vs 农 民/reaya/dhimmi/millet 税负/兵役/歧视"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1789 读作 苏丹/新 军/近卫军/阿扬/乌里玛/行 会 多 方 谈 判 与 张 力 的 改 革 初 起 而 非 完 美 改 革/专制—进 步 单 线"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Cevdet 1854"
        ],
        "horizon": "1789—约1807（塞利姆三世/尼扎姆-杰迪德；后起 马哈茂德二世/坦齐马特/立宪/1923）",
        "notes": "不写 坦齐马特 1839/立宪/1923 已 到/塞利姆=英 雄 或 暴 君 单 一/近卫军=单 一 反 动/改 革=必 然 进 步/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.ott1789.nizam_jadid_troops",
        "domain": "military",
        "name": "尼扎姆-杰迪德 新 军/军饷 与 税 改 协调（入口 可提 执行 模板）",
        "proposed_by": "actor.ott1789.selim_court",
        "forum_requirements": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.ott1789.selim_court"
        ],
        "clauses": [
          "苏丹/迪万 编 练 尼扎姆-杰迪德 新 军/征 税/任 用 欧 洲 顾问；行 会/乌里玛/阿扬 配 合 征 调；农 民 纳 税/兵 役/dhimmi 吉 兹 亚"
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
          "ot1789_selim_order_holds",
          "ot1789_nizam_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "尼扎姆-杰迪德 新 军/军饷 与 税 改 协调（入口 可提 执行 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
            "outcome": "尼扎姆-杰迪德 新 军/军饷 与 税 改 协调（入口 可提 执行 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Cevdet 1854"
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
            1789
          ],
          "facts": [
            "ot1789_selim_order_holds",
            "ot1789_nizam_order_holds"
          ],
          "note": "入口 年 1789 当前；后起 条件性。"
        },
        "program_refs": [
          "program.ott1789.nizam_jadid_program",
          "program.ott1789.ayancustom_fiscal_program"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.ott1789.selim_court",
          "requires": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "miri_revenue_kurush",
              "op": "add",
              "value": 40000,
              "unit": "kuruş（税/军饷，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.ott1789.selim_court"
            ],
            "who_executes": [
              "actor.ott1789.selim_court"
            ],
            "who_bears": [
              "actor.ott1789.reaya_peasants"
            ],
            "harms": [
              "reaya/农民/dhimmi/工匠/下层/妇女 的 税/包税/兵役/吉兹亚 成本"
            ],
            "text_concise": "塞利姆 三世 编 练 新 军/税 改；miri_revenue_kurush 增，农 民/reaya/dhimmi 承 担 税/兵 役 成 本",
            "text_explicit": "1789 塞利姆三世 即位/尼扎姆-杰迪德 初起：苏丹/迪万 编 练 新 军/征 税/用 欧 洲 顾问；miri_revenue_kurush 增（估算），苏丹/新 军/乌里玛/阿扬 得 利，reaya/农民/dhimmi/工匠/妇女 承担 税/兵役/吉兹亚 成本；条件性 结果。"
          }
        }
      },
      {
        "id": "policy.ott1789.ayancustom_iltizam_custom",
        "domain": "military",
        "name": "包税/阿扬/乌里玛/行 会 惯例（在行 条款 引用 模板）",
        "proposed_by": "actor.ott1789.selim_court",
        "forum_requirements": [
          "venue.ott1789.istanbul_divan_1789"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.ott1789.selim_court"
        ],
        "clauses": [
          "苏丹 依 惯例 向 阿扬/包税人 授 包 税/征 调；乌里玛 宗 教 认 可/行 会 调 解；换 军 饷/税 收/秩 序"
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
          "ot1789_selim_order_holds",
          "ot1789_nizam_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "包税/阿扬/乌里玛/行 会 惯例（在行 条款 引用 模板）"
        ],
        "cross_context_examples": [
          {
            "context": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起（塞利姆三世（Selim III）/奥斯曼 苏丹/宫廷；伊斯坦布尔/安纳托利亚/巴尔干/埃及）",
            "outcome": "包税/阿扬/乌里玛/行 会 惯例（在行 条款 引用 模板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Cevdet 1854"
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
            1789
          ],
          "facts": [
            "ot1789_selim_order_holds",
            "ot1789_nizam_order_holds"
          ],
          "note": "入口 年 1789 当前；后起 条件性。"
        },
        "program_refs": [
          "program.ott1789.nizam_jadid_program",
          "program.ott1789.ayancustom_fiscal_program"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.ott1789.selim_court",
          "requires": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "iltizam_revenue_kurush",
              "op": "add",
              "value": 20000,
              "unit": "kuruş（包税/地方 收入，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.ott1789.iltizam_nizam_service",
        "clauseId": "clause.ott1789.iltizam_nizam_service",
        "policyRef": "policy.ott1789.ayancustom_iltizam_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1789,
        "proposedBy": "actor.ott1789.selim_court",
        "forum": "venue.ott1789.istanbul_divan_1789",
        "executors": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans",
          "actor.ott1789.ulama_guilds",
          "actor.ott1789.reaya_peasants"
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
            "note": "1789 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.ott1789.nizam_jadid_program",
          "program.ott1789.ayancustom_fiscal_program"
        ],
        "evidence_refs": [
          "Cevdet 1854"
        ],
        "execution": {
          "executor": "actor.ott1789.selim_court",
          "requires": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "miri_revenue_kurush",
              "op": "add",
              "value": 30000,
              "unit": "kuruş（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.ott1789.reaya_tax_share",
        "obligationId": "obligation.ott1789.reaya_tax_share",
        "instance": "relation.ott1789.iltizam_tax",
        "type": "苏丹/阿扬/包税人—reaya/dhimmi—税/包税/兵役（1789）",
        "terms": "安纳托利亚/巴尔干/阿拉伯 农民/dhimmi 按 土地/包税/惯例 向 苏丹/阿扬/包税人 纳 税/兵役/吉兹亚",
        "status": "active",
        "addedYear": 1789,
        "execution": {
          "executor": "actor.ott1789.selim_court",
          "requires": [
            "fact.ott1789.ot1789_1789",
            "fact.ott1789.ot1789_nizam"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "miri_revenue_kurush",
              "op": "add",
              "value": 20000,
              "unit": "kuruş（税/军饷，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.ott1789.village_burden",
        "who_orders": [
          "actor.ott1789.selim_court"
        ],
        "who_executes": [
          "actor.ott1789.selim_court",
          "actor.ott1789.janissary_ayans",
          "actor.ott1789.ulama_guilds"
        ],
        "who_bears": [
          "actor.ott1789.reaya_peasants"
        ],
        "harms": [
          "reaya/农民/dhimmi/工匠/下层/妇女 的 税/包税/兵役/吉兹亚 成本"
        ],
        "magnitude": {
          "basis": "1789 伊斯坦布尔/安纳托利亚/巴尔干/埃及；人口/产出 无统计；按包税/税册 估算"
        },
        "distribution": "按 阶层/族群/宗教/性别 分层：苏丹/宫廷/新军/近卫军/乌里玛/阿扬/包税人/行会上层 得 税/军饷/包税/职位/秩序；reaya/农民/dhimmi/工匠/下层/妇女 承担 税/包税/兵役/吉兹亚",
        "text_concise": "1789 塞利姆 三世 改 革 初起 成本 落 reaya/农民/dhimmi/工匠/下层/妇女；苏丹/新军/近卫军/乌里玛/阿扬/包税人 得 税/军饷/包税",
        "text_explicit": "1789 塞利姆三世 即位/尼扎姆-杰迪德 改 革 初起：苏丹/宫廷/新军/近卫军/乌里玛/阿扬/包税人/行会上层 得 税/军饷/包税/职位/秩序；reaya/农民/dhimmi/东正教/亚美尼亚/犹太/工匠/下层/妇女 承担 税/包税/兵役/吉兹亚 成本；条件性 结果，不写 坦齐马特/1923 已到/改革=必然进步。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Cevdet 1854"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "塞利姆三世/尼扎姆-杰迪德/近卫军 记忆；后世 奥斯曼/土耳其/欧洲 史学 以 改革 失败/专制—进步/西化 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "苏丹/宫廷/新军/近卫军/乌里玛/阿扬/包税人/行会上层 的 税/军饷/包税（估算）"
          ],
          "uncounted": [
            "reaya/农民/dhimmi/工匠/下层/妇女 的 税/包税/兵役/吉兹亚 成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.ott1789.ot1789_1789",
        "region_id": "OZ-06",
        "domain": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起",
        "aspect": "organization",
        "statement": "1789 塞利姆三世（Selim III）即位/尼扎姆-杰迪德（Niẓām-ı Cedīd）改革 初起（传统/争议 细节）",
        "evidence": "奥斯曼 文书/改革 法 令/后起 编年/研究；改革 纪年/程度 有 争议",
        "carrier": [
          "actor.ott1789.selim_court"
        ],
        "constraint": "苏丹 改革 受 近卫军/乌里玛/阿扬/行 会/外 部 战争 约束",
        "trend": {
          "direction": "improving",
          "evidence": "1789 初起；后起 马哈茂德二世/坦齐马特 1839/立宪/1923 条件性"
        },
        "valid_from": 1789,
        "valid_to": 1829,
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.ott1789.ot1789_nizam",
        "region_id": "OZ-06",
        "domain": "1789 塞利姆 三世 即位/尼扎姆-杰迪德 改革 初起",
        "aspect": "people",
        "statement": "尼扎姆-杰迪德 新 军/征 税/欧 洲 顾问/包 税/阿扬/乌里玛/行 会；dhimmi millet 纳 吉 兹 亚/有限 自治",
        "evidence": "奥斯曼 文书/改革 法 令/包税 记录/研究",
        "carrier": [
          "actor.ott1789.janissary_ayans",
          "actor.ott1789.ulama_guilds",
          "actor.ott1789.reaya_peasants"
        ],
        "constraint": "农民/dhimmi 税负/包税/兵役 重；逃匿/抵抗；近卫军/乌里玛/阿扬 有 利 益/张力",
        "trend": {
          "direction": "stable",
          "evidence": "1789 改革/包税/行会/近卫军；后起 变化 条件性"
        },
        "valid_from": 1789,
        "valid_to": 1829,
        "sources": [
          "Cevdet 1854"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "miri_revenue_kurush",
        "value": 900000,
        "unit": "kuruş（税/军饷，估算/模拟）",
        "year": 1789,
        "note": "1789 奥斯曼 国库/税 收 kuruş 流动（估算/示意）。"
      },
      {
        "region": "OZ-06",
        "register": "iltizam_revenue_kurush",
        "value": 500000,
        "unit": "kuruş（包税/地方 收入，估算/模拟）",
        "year": 1789,
        "note": "1789 阿扬/包税人 包税 收入（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.ott1789.miri_tax_flow",
        "region": "OZ-06",
        "register": "miri_revenue_kurush",
        "op": "add",
        "value": 60000,
        "unit": "kuruş（税/军饷，估算/模拟）",
        "requires": [
          "fact.ott1789.ot1789_nizam"
        ],
        "startYear": 1789,
        "endYear": 1869,
        "note": "1789—1869 国库 税 收 流动（估算）。"
      },
      {
        "id": "flow.ott1789.iltizam_flow",
        "region": "OZ-06",
        "register": "iltizam_revenue_kurush",
        "op": "add",
        "value": 30000,
        "unit": "kuruş（包税/地方 收入，估算/模拟）",
        "requires": [
          "fact.ott1789.ot1789_1789"
        ],
        "startYear": 1789,
        "endYear": 1869,
        "note": "1789—1869 包税 流动（估算）。"
      }
    ],
    "conditions": {
      "ot1789_selim_order_holds": true,
      "ot1789_nizam_order_holds": true,
      "ot1789_ulama_order_holds": true,
      "ot1789_janissary_resistance": false,
      "ot1789_ayancustom_conditions": false,
      "ot1789_tanzimat_conditions": false,
      "ot1789_french_conditions": false,
      "ot1789_egypt_conditions": false,
      "ot1789_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
