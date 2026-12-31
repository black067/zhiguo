// W10 多年入口变体（完整句叙述；已按 W10 ≤10k 精简重复与过长枚举，字段/ID/数值/来源不变）
export const SEAT_VARIANT = {
  "seat": {
    "id": "seat.europe-mediterranean.france",
    "dossier_ref": "dossier.europe-mediterranean.france.1789",
    "area_era_ref": "OZ-07-B5",
    "start_year": 1789,
    "entry_year": 1789,
    "entry_period": "E8",
    "arena": {
      "forums": [
        "venue.fr.versailles1789"
      ],
      "vetoes": []
    },
    "ruling_coalition": [
      "路易十六/王后/内克/宫廷",
      "国民议会/第三等级/西哀士/米拉波"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.fr.assembly"
    ],
    "initial_current_refs": [
      "current.fr.assembly",
      "current.fr.peasant1789"
    ],
    "in_force_policies": [
      "clause.fr.assembly"
    ],
    "actor_refs": [
      "actor.fr.king",
      "actor.fr.privileged",
      "actor.fr.national",
      "actor.fr.peoples"
    ],
    "entry_card": {
      "who_rules": "路易十六/王后/内克/宫廷；第三等级/农民/佃农/城市平民；",
      "promise": "以三级会议/陈情书/网球场/国民议会；以租税/领主捐/盐税/劳役；",
      "who_waits_for_failure": "路易十六/王后/内克/宫廷；第三等级/农民/佃农/城市平民；",
      "debts": [
        "路易十六/王后/内克/宫廷",
        "第三等级/农民/佃农/城市平民"
      ],
      "bottlenecks": [
        "1789 法兰西入局结构；规模/程度有争议",
        "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月"
      ],
      "undercurrents": [
        "1789 法兰西各群体并存/互赖/竞争（历史在行）",
        "抵抗/逃/迁徙/起义"
      ],
      "paths": [
        "1789 法兰西—路易十六/王后/内克/宫廷",
        "入局后 后续条件（）"
      ],
      "regions": [
        "OZ-07",
        "OZ-07-07-SR-07-03"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "",
    "visibility": "",
    "composite_note": "1789 三级会议/网球场宣誓/国民议会/巴士底；农民/佃农/城市平民/工匠；",
    "evidence": [
      {
        "id": "ev.fr.1789",
        "statement": "1789 三级会议/陈情书/网球场/国民议会；1789 进展迅速（评价有争议）。",
        "evidence_status": "attested",
        "source_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989"
        ]
      },
      {
        "id": "ev.fr.peasant",
        "statement": "1789 旧制度/特权/什一税/领主捐；底层经验多复合/推断。",
        "evidence_status": "attested",
        "source_refs": [
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ]
      },
      {
        "id": "ev.fr.later",
        "statement": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；1789 不写已发生。",
        "evidence_status": "attested",
        "source_refs": [
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ]
      }
    ],
    "disputes": [],
    "composite_mark": {
      "type": "mixed",
      "reason": "1789 三级会议/网球场宣誓/国民议会/巴士底；农民/佃农/城市平民/工匠；",
      "attested_part": "1789 三级会议/网球场/国民议会/巴士底；1791/1792/1793/1799。",
      "composite_part": "农民/佃农/城市平民/工匠。"
    },
    "source_confidence": "medium",
    "notes": ""
  },
  "dossier": {
    "id": "dossier.europe-mediterranean.france.1789",
    "names": {
      "endonym": "Regnum Franciae—États généraux—Assemblée nationale（法兰西王国—三级会议—国民议会，1789）",
      "exonyms": [
        "France 1789",
        "法兰西（1789）"
      ],
      "period": "1789—1791；1792 共和/1793 恐怖/1799 雾月/1804 拿破仑称帝"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1789 三级会议/网球场宣誓/国民议会/巴士底；农民/佃农/城市平民/工匠；",
      "attested_part": "1789 三级会议/网球场/国民议会/巴士底；1791/1792/1793/1799。",
      "composite_part": "农民/佃农/城市平民/工匠。"
    },
    "real_name_status": "attested",
    "composite_provenance": "1789 法兰西主干据一手/二手研究；被统治者经验多为复合/推断，不冒充确证。",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用虚构人物；不写未核定的个人细节；",
    "region_refs": [
      "OZ-07",
      "OZ-07-07-SR-07-03"
    ],
    "production_facts": [
      "fact.fr.1789",
      "fact.fr.old",
      "fact.fr.resist",
      "fact.fr.later"
    ],
    "relation_instances": [
      "relation.fr.estates_general",
      "relation.fr.peasant1789"
    ],
    "tradition_refs": [
      "trad.fr.ancien",
      "trad.fr.philosophy"
    ],
    "actor_refs": [
      "actor.fr.king",
      "actor.fr.privileged",
      "actor.fr.national",
      "actor.fr.peoples"
    ],
    "institution_refs": [
      "institution.fr.national_assembly"
    ],
    "internal_differences": [
      "1789 法兰西各群体/地域/阶层差异大",
      "第三等级/农民/佃农/城市平民；语言/习俗/信仰并存"
    ],
    "conflicts": [
      "路易十六/王后/内克/宫廷",
      "1789 法兰西 vs 对手/竞争/后续（部分/后续）"
    ],
    "external_links": [],
    "succession_graph": [],
    "seat_refs": [
      "seat.europe-mediterranean.france"
    ],
    "currents_by_era": [],
    "sources": [
      {
        "label": "Emmanuel Joseph Sieyès, Qu’est-ce que le Tiers État? (Paris: 1789)",
        "type": "primary",
        "note": ""
      },
      {
        "label": "Cahiers de doléances des États généraux de 1789, in Archives parlementaires de 1787 à 1860, 1st series, Vols. 1–6 (Paris: Paul Dupont, 1862–1873)",
        "type": "secondary",
        "note": ""
      },
      {
        "label": "Georges Lefebvre, The Coming of the French Revolution (Princeton: Princeton University Press, 1947)",
        "type": "secondary",
        "note": ""
      },
      {
        "label": "William Doyle, The Oxford History of the French Revolution (Oxford: Clarendon Press, 1989)",
        "type": "secondary",
        "note": ""
      },
      {
        "label": "Lynn Hunt, Politics, Culture, and Class in the French Revolution (Berkeley: University of California Press, 1984)",
        "type": "secondary",
        "note": ""
      }
    ],
    "evidence": [
      {
        "id": "ev.fr.1789",
        "statement": "1789 三级会议/陈情书/网球场/国民议会；1789 进展迅速（评价有争议）。",
        "evidence_status": "attested",
        "source_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989"
        ]
      },
      {
        "id": "ev.fr.peasant",
        "statement": "1789 旧制度/特权/什一税/领主捐；底层经验多复合/推断。",
        "evidence_status": "attested",
        "source_refs": [
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ]
      },
      {
        "id": "ev.fr.later",
        "statement": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；1789 不写已发生。",
        "evidence_status": "attested",
        "source_refs": [
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ]
      }
    ],
    "disputes": [],
    "source_confidence": "medium",
    "recorded_by": [
      {
        "who": "上层/组织/文书/口传",
        "perspective": "以秩序/传统/正统/他者框架记录；被统治者多经他者/后世重构。",
        "note": "被统治者自述少。"
      },
      {
        "who": "后世研究（Sieyès 1789; Cahiers 1789; Lefebvre 1947; Doyle 1989; Hunt 1984）",
        "perspective": "从被统治者/比较重构入局时期；多外来/后世视角；",
        "note": "口传/物质文化另需分别对待。"
      }
    ],
    "silences": [
      {
        "who": "第三等级/农民/佃农/城市平民",
        "what": "劳役/贡赋/税/兵役",
        "why": "上层/文书/口传/考古；被统治者多无自述；",
        "evidence_status": "inferred",
        "recorded_by": [
          "上层/文书/口传/考古",
          "农村史/社会史/性别史/研究"
        ],
        "perspective": "不能写成“田园/共同体/被动/后进/粗野/粗野/单一/铁板/幸福奴隶”；有逃/迁徙/起义/请愿（后续）；"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包把边缘群体经验标为复合/推断，不冒充确证。",
    "counterfactual_marks": [],
    "must_not_collapse": [
      "不把 1789=现代民治/自由/人权=进步/暴民；1789 不写 1792 共和/1793 恐怖/1799 雾月/1804 拿破仑称帝已到。",
      "不把农民/佃农/城市平民/工匠；面包/物价/什一税/领主捐。",
      "不把贵族=腐朽/寄生虫/教士=黑暗/腐败单一；不把旧制度=黑暗/领主=黑暗；"
    ],
    "key_debates": [
      "1789 法兰西秩序的性质/规模/争议（一手与二手差异）；",
      "后续变化的起源/责任/叙事（）"
    ],
    "sensitivity_notes": [
      "1789 不写 1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月。",
      "避免“农民/平民/无套裤汉/妇女/儿童=暴民/愚昧/被动/田园/粗野/后进；贵族=腐朽；教士=黑暗/信仰本质/迷信/狂热；第三等级=单一/资产阶层=现代；旧制度=必然崩溃”；被统治者多为复合/推断；"
    ],
    "avoid_list": [
      "1789=现代民治/自由/人权=进步/暴民",
      "贵族=腐朽/寄生虫/教士=黑暗/腐败单一",
      "第三等级=单一/资产阶层=现代/民治先驱/高等法院=现代议会",
      "1792 共和/1793 恐怖/1799 雾月/1804 拿破仑称帝",
      "农民/佃农/平民/工匠",
      "五百年静止/必然衰亡"
    ],
    "notes": "W10 变体：法兰西（1789/E8/OZ-07-SR-07-03/B5）；三级会议—国民议会—网球场—巴士底—八月法令—人权宣言—旧制度/特权等级/第三等级—农民/大恐惧；"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.fr.king",
        "name": "路易十六/王后/内克/宫廷",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-07-SR-07-03",
          "relation_instance_refs": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "identity": "路易十六/王后/内克/宫廷",
          "org": "路易十六/王后/内克/宫廷"
        },
        "resources": [
          "王权/王后/宫廷/凡尔赛"
        ],
        "organization": {
          "type": "路易十六/王后/内克/宫廷",
          "reach": "OZ-07",
          "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
        },
        "channels": [
          "宫廷/凡尔赛/三级会议/否决权"
        ],
        "exit_options": [
          "凡尔赛/巴黎/国民议会/军队"
        ],
        "venues": [
          "venue.fr.versailles1789"
        ],
        "demands": [
          "王权/宫廷/财政/军队"
        ],
        "red_lines": [
          "不写“路易十六=暴君/愚钝/王后=奢侈/恶毒/旧制度=必然崩溃/1789=必然/起义=进步/贵族=腐朽/教士=黑暗/第三等级=单一/资产阶层=现代”"
        ],
        "posture": "1789 路易十六/王后/内克/宫廷；部分妥协/部分密谋/军队压力。",
        "alliances": [
          {
            "name": "宫廷/内克/部分开明贵族/军队"
          }
        ],
        "rivals": [
          {
            "name": "国民议会/第三等级/巴黎/米拉波"
          }
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.actor.king",
            "statement": "1789 路易十六/王后/内克/宫廷。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      },
      {
        "id": "actor.fr.privileged",
        "name": "教士/主教/本堂神父/贵族",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-07-SR-07-03",
          "relation_instance_refs": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "identity": "教士/主教/本堂神父/贵族",
          "org": "教士/主教/本堂神父/贵族"
        },
        "resources": [
          "教士/主教/本堂神父/贵族"
        ],
        "organization": {
          "type": "教士/主教/本堂神父/贵族",
          "reach": "OZ-07",
          "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
        },
        "channels": [
          "三级会议/高等法院/陈情书/宫廷"
        ],
        "exit_options": [
          "流亡/外省/国民议会/放弃特权"
        ],
        "venues": [
          "venue.fr.versailles1789"
        ],
        "demands": [
          "等级/特权/什一税/领主捐"
        ],
        "red_lines": [
          "不写“教士=黑暗/腐败单一/贵族=腐朽/寄生虫/特权=邪恶单一/旧制度=黑暗/领主=黑暗/信仰本质/迷信/狂热”"
        ],
        "posture": "1789 教士/主教/本堂神父/贵族；部分顽固/部分开明/部分转向国民议会。",
        "alliances": [
          {
            "name": "路易十六/宫廷/高等法院/领主"
          }
        ],
        "rivals": [
          {
            "name": "国民议会/第三等级/西哀士/巴黎"
          }
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.actor.estates",
            "statement": "1789 教士/主教/本堂神父/贵族。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      },
      {
        "id": "actor.fr.national",
        "name": "第三等级/国民议会/西哀士/米拉波",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-07-SR-07-03",
          "relation_instance_refs": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "identity": "第三等级/国民议会/西哀士/米拉波",
          "org": "第三等级/国民议会/西哀士/米拉波"
        },
        "resources": [
          "第三等级/国民议会/西哀士/米拉波"
        ],
        "organization": {
          "type": "第三等级/国民议会/西哀士/米拉波",
          "reach": "OZ-07",
          "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
        },
        "channels": [
          "三级会议/国民议会/网球场/辩论"
        ],
        "exit_options": [
          "巴黎/外省/国民议会/雅各宾"
        ],
        "venues": [
          "venue.fr.versailles1789"
        ],
        "demands": [
          "国民议会/人权/公民/自由"
        ],
        "red_lines": [
          "不写“第三等级=单一铁板/现代资产阶层/民治先驱/国民议会=现代议会/人权=现代权利/自由=现代/起义=进步/暴民/恐怖=必然”"
        ],
        "posture": "1789 第三等级/国民议会/西哀士/米拉波；部分君主立宪/部分共和/部分激进（后续）。",
        "alliances": [
          {
            "name": "巴黎/城市/外省/部分开明贵族"
          }
        ],
        "rivals": [
          {
            "name": "路易十六/宫廷/军队/特权等级"
          }
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.actor.third",
            "statement": "1789 第三等级/国民议会/西哀士/米拉波。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      },
      {
        "id": "actor.fr.peoples",
        "name": "农民/佃农/城市平民/工匠",
        "archetype": "producer",
        "position": {
          "region": "OZ-07-SR-07-03",
          "relation_instance_refs": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "identity": "农民/佃农/城市平民/工匠",
          "org": "农民/佃农/城市平民/工匠"
        },
        "resources": [
          "土地/佃租/份地/村社"
        ],
        "organization": {
          "type": "农民/佃农/城市平民/工匠",
          "reach": "OZ-07",
          "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
        },
        "channels": [
          "村社/家户/行会/城市"
        ],
        "exit_options": [
          "逃/迁徙/城市/巴黎"
        ],
        "venues": [
          "venue.fr.versailles1789"
        ],
        "demands": [
          "面包/物价/土地/佃租"
        ],
        "red_lines": [
          "不写“农民/平民/工匠/无套裤汉/妇女/儿童=暴民/愚昧/被动/田园/幸福/粗野/后进/没有历史/殖民地奴隶=被动/单一”"
        ],
        "posture": "1789 农民/佃农/城市平民/工匠；要求面包/减税/废除特权/权利。",
        "alliances": [
          {
            "name": "村社/家户/行会/教区"
          }
        ],
        "rivals": [
          {
            "name": "特权等级/领主/什一税/收税人"
          }
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.actor.peoples",
            "statement": "1789 农民/佃农/城市平民/工匠。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      }
    ],
    "relations": [
      {
        "id": "relation.fr.estates_general",
        "region_id": "OZ-07-SR-07-03",
        "sector": "政治—三级会议—国民议会—王权—特权等级",
        "type": "estates_pact",
        "fields": {
          "possession_control": "上层控制土地/资源/组织；被统治者仅有份地/家户/技艺",
          "labor_coercion_consent": "被统治者以劳役/贡赋/税/兵役换取保护",
          "surplus_extraction": "劳役/贡赋/税/兵役；上层受益，被统治者承担",
          "exchange_credit_redistribution": "贡赋/贸易/再分配/信用；上层/组织再分配",
          "membership_exit": "逃/迁徙/婚姻/其他村社/后续（部分）；退出受限",
          "legitimation_opposition": "传统/首领/仪式/神明/诉讼正当化；被统治者以习俗/逃/起义/请愿反对"
        },
        "terms": [
          "路易十六/宫廷/内克/特权等级；换取税收/秩序/承认/否决权",
          "第三等级/国民议会/西哀士/米拉波；换取国民议会/代表/人权/公民",
          "农民/佃农/城市平民/工匠"
        ],
        "predominance": {
          "status": "dominant（1789，冲突/争议）",
          "basis": "编年/档案/口传/考古/研究；规模与条件有争议。"
        },
        "coexistence": "王权/三级会议/国民议会/特权等级；1789 不写 1792 共和/1793 恐怖/1799 雾月/1804 称帝已到。",
        "reversal_paths": [
          "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月"
        ],
        "recent_changes": [
          "1789 三级会议/网球场/国民议会/巴士底"
        ],
        "settlement": {
          "summary": "1789 三级会议—国民议会：路易十六/宫廷/特权等级/高等法院—国民议会；王权/国民议会/巴黎/资产阶层。",
          "sources": [
            "Sieyès 1789",
            "Cahiers 1789",
            "Lefebvre 1947",
            "Doyle 1989",
            "Hunt 1984"
          ]
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/第三等级=单一/资产阶层=现代/五百年静止”。"
      },
      {
        "id": "relation.fr.peasant1789",
        "region_id": "OZ-07-SR-07-03",
        "sector": "社会—领主—什一税—租税—大恐惧",
        "type": "manorial_pact",
        "fields": {
          "possession_control": "上层控制土地/资源/组织；被统治者仅有份地/家户/技艺",
          "labor_coercion_consent": "被统治者以劳役/贡赋/税/兵役换取保护",
          "surplus_extraction": "劳役/贡赋/税/兵役；上层受益，被统治者承担",
          "exchange_credit_redistribution": "贡赋/贸易/再分配/信用；上层/组织再分配",
          "membership_exit": "逃/迁徙/婚姻/其他村社/后续（部分）；退出受限",
          "legitimation_opposition": "传统/首领/仪式/神明/诉讼正当化；被统治者以习俗/逃/起义/请愿反对"
        },
        "terms": [
          "领主/贵族/教士/修道院；换取租税/农产品/服从/习俗/秩序（部分/条件/争议）",
          "农民/佃农/村社/家户"
        ],
        "predominance": {
          "status": "dominant（1789，动摇）",
          "basis": "编年/档案/口传/考古/研究；规模与条件有争议。"
        },
        "coexistence": "领主/教士/收税人/粮商—农民；1789 不写 1793 恐怖/1799 已到。",
        "reversal_paths": [
          "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月"
        ],
        "recent_changes": [
          "1789 三级会议/网球场/国民议会/巴士底"
        ],
        "settlement": {
          "summary": "1789 乡村：领主/贵族/教士/修道院；领主/教会/粮商受益或受冲击，农民/儿童承担租税。",
          "sources": [
            "Sieyès 1789",
            "Cahiers 1789",
            "Lefebvre 1947",
            "Doyle 1989",
            "Hunt 1984"
          ]
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "不写“领主=黑暗/领主=暴君/农民=暴民/愚昧/被动/田园/幸福/粗野/后进/旧制度=必然崩溃/1789=必然/起义=进步”。"
      }
    ],
    "institutions": [
      {
        "id": "institution.fr.national_assembly",
        "type": "三级会议—国民议会—网球场—西哀士/米拉波/巴伊/拉法耶特—人权宣言",
        "carrier": "路易十六/宫廷/三级会议/国民议会",
        "rules": [
          "1789 三级会议/陈情书/网球场宣誓/国民议会；1789 初起，进展迅速（部分/争议）",
          "路易十六/宫廷/特权等级/部分教士",
          "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月"
        ],
        "resources": [
          "三级会议—国民议会—网球场—西哀士/米拉波/巴伊/拉法耶特—人权宣言"
        ],
        "venue_refs": [
          "venue.fr.versailles1789"
        ],
        "creation_conditions": [
          "fact.fr.1789"
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.inst.national_assembly",
            "statement": "三级会议—国民议会—网球场—西哀士/米拉波/巴伊/拉法耶特—人权宣言",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "路易十六/宫廷/军队/特权等级",
              "consequence": "1789 路易十六/王后/内克/宫廷；王权/巴黎/资产阶层/部分贵族；",
              "who_benefits": "国王/国民议会/第三等级/巴黎；1792 后（后续）",
              "who_bears": "第三等级/农民/佃农/城市平民"
            }
          ],
          "co_optation": [
            {
              "trigger": "吸纳/合作/收编/奖励",
              "consequence": "第三等级/农民/佃农/城市平民；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "第三等级/农民/佃农/城市平民"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世叙事/正当化/误读",
              "consequence": "第三等级/农民/佃农/城市平民；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "第三等级/农民/佃农/城市平民"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/腐败/崩解/冲突",
              "consequence": "第三等级/农民/佃农/城市平民；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "第三等级/农民/佃农/城市平民"
            }
          ]
        },
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      }
    ],
    "venues": [
      {
        "id": "venue.fr.versailles1789",
        "name": "凡尔赛/三级会议厅/网球场/巴黎",
        "who_enters": [
          "路易十六/王后/内克/宫廷",
          "第三等级/农民/佃农/城市平民"
        ],
        "procedure": [
          "三级会议/陈情书/网球场宣誓/国民议会"
        ],
        "veto_points": [
          "对手/竞争/后续（部分）"
        ],
        "scope": "凡尔赛/巴黎/法兰西/外省/殖民地（部分）",
        "records_leakage": {
          "records": "议会档案/陈情书/报刊/研究",
          "leakage": "农民/佃农/城市平民/工匠"
        },
        "active_when": [
          "fact.fr.1789"
        ],
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.venue.versailles1789",
            "statement": "凡尔赛/三级会议厅/网球场/巴黎",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      }
    ],
    "traditions": [
      {
        "id": "trad.fr.ancien",
        "local_name": "Ancien Régime—Privilège—Seigneurie—Dîme（旧制度—特权—领主制—什一税，1789）",
        "category": "custom",
        "provenance": {
          "period": "1789 初起/动摇；1792/1793/1799（后续）",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1791,
          "region": "OZ-07",
          "note": ""
        },
        "texts": {
          "oral": [
            "旧制度/等级/特权/领主"
          ],
          "written": [
            "陈情书/议会档案/高等法院记录/习惯法/研究"
          ]
        },
        "symbols": [
          "等级/特权/领主/庄园"
        ],
        "concepts": [
          "旧制度/等级/特权/领主"
        ],
        "carriers": [
          {
            "name": "国王/宫廷/高等法院/教士"
          }
        ],
        "institutions": [
          {
            "name": "三级会议/高等法院/领主庄园/教区"
          }
        ],
        "status": {
          "state": "活跃（1789 初起/动摇）；1792/1793/1799（后续）变化",
          "evidence": "陈情书/议会档案/研究。"
        },
        "reinterpretation_evidence": [
          "后世（议会/研究）对 1789 旧制度/特权/什一税/领主捐的再解释：或强调等级；1792/1793/1799 为后续；"
        ],
        "translation_chain": [],
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "linked_currents": [
          "current.fr.assembly"
        ],
        "misreadings": [
          "不写“旧制度=必然崩溃/黑暗/领主=黑暗/贵族=腐朽/寄生虫/教士=黑暗/腐败单一/信仰本质/1789=必然/起义=进步/第三等级=单一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "约 1789 Ancien Régime—Privilège—Seigneurie—Dîme（口传/文书/考古/研究）",
          "path": "凡尔赛/巴黎/外省—国王/宫廷",
          "seat_refs": [
            "seat.europe-mediterranean.france"
          ],
          "year_window": [
            1789,
            1791
          ]
        },
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      },
      {
        "id": "trad.fr.philosophy",
        "local_name": "Lumières—Droit Naturel—Volonté Générale—Citoyen（启蒙—自然权利—公意—公民，1789）",
        "category": "philosophy",
        "provenance": {
          "period": "1789 初起；1792/1793/1799（后续）",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1791,
          "region": "OZ-07",
          "note": ""
        },
        "texts": {
          "oral": [
            "启蒙/理性/自然权利/公意"
          ],
          "written": [
            "百科全书/孟德斯鸠/伏尔泰/卢梭"
          ]
        },
        "symbols": [
          "理性/自然权利/公意/公民"
        ],
        "concepts": [
          "启蒙/理性/自然权利/公意"
        ],
        "carriers": [
          {
            "name": "西哀士/米拉波/律师/报刊"
          }
        ],
        "institutions": [
          {
            "name": "沙龙/咖啡馆/报刊/小册子"
          }
        ],
        "status": {
          "state": "活跃（1789 初起）；1792/1793/1799（后续）变化",
          "evidence": "启蒙著作/报刊/小册子/陈情书/研究（评价有争议）。"
        },
        "reinterpretation_evidence": [
          "后世（议会/研究）对 1789 启蒙/自然权利/公意/公民；1792/1793/1799 为后续；"
        ],
        "translation_chain": [],
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "linked_currents": [
          "current.fr.assembly"
        ],
        "misreadings": [
          "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/起义=进步/第三等级=单一/资产阶层=现代/启蒙=现代/理性单一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "约 1789 Lumières—Droit Naturel—Volonté Générale—Citoyen（口传/文书/考古/研究）",
          "path": "巴黎/外省沙龙/报刊—西哀士/米拉波",
          "seat_refs": [
            "seat.europe-mediterranean.france"
          ],
          "year_window": [
            1789,
            1791
          ]
        },
        "notes": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
      }
    ],
    "currents": [
      {
        "id": "current.fr.assembly",
        "context": {
          "region": "OZ-07-SR-07-03",
          "era": "B5",
          "year": 1789,
          "band_id": "B5",
          "seat": "seat.europe-mediterranean.france",
          "society": "1789 法兰西：États généraux—Assemblée nationale—Bastille—Droits（约 1789）"
        },
        "local_name": "États généraux—Assemblée nationale—Bastille—Droits（三级会议—国民议会—巴士底—人权，1789）",
        "gloss": "1789 三级会议/陈情书/网球场宣誓/国民议会；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月。",
        "claims": {
          "authority": "以传统/首领/仪式/法律；",
          "obligation": "被统治者承担劳役/贡赋/税/兵役；以保护/份地/村社/习俗/生存为条件；",
          "wealth_labor": "土地/劳役/贡赋/税；上层/组织受益，被统治者承担；",
          "family_gender": "家户/亲属/婚姻/继承；男性上层/首领/神职主导，妇女/儿童多承担/被排除；",
          "sacred_ritual": "天主教/主教/本堂神父/教产；并存/冲突/妥协。",
          "membership": "路易十六/宫廷/特权等级/教士。"
        },
        "derived_from": {
          "tradition_refs": [
            "trad.fr.ancien",
            "trad.fr.philosophy"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.fr.1789"
          ]
        },
        "linked_traditions": [
          "trad.fr.ancien",
          "trad.fr.philosophy"
        ],
        "interface_hooks": [],
        "carriers": [
          {
            "name": "路易十六/宫廷/三级会议/国民议会"
          }
        ],
        "organizations": [
          {
            "name": "三级会议/国民议会/网球场/巴黎市政"
          }
        ],
        "institutions": [
          {
            "name": "institution.fr.national_assembly"
          }
        ],
        "channels": [
          {
            "name": "村社/家户/首领/仪式"
          }
        ],
        "patrons": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "actions": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "texts_slogans": [
          "États généraux—Assemblée nationale—Bastille—Droits（三级会议—国民议会—巴士底—人权，1789）"
        ],
        "stance_to": {
          "relation": "1789 法兰西：États généraux—Assemblée nationale—Bastille—Droits（约 1789）",
          "goal": "1789 三级会议/陈情书/网球场宣誓/国民议会",
          "policy": ""
        },
        "allies": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "opponents": [
          {
            "name": "对手/竞争/反抗者/后续（部分）；"
          }
        ],
        "repression": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "co_optation": [
          {
            "name": "上层/中间人/合作者（部分/条件）"
          }
        ],
        "factions": [
          {
            "name": "1789 法兰西内部各派（部分）"
          }
        ],
        "recent_evidence": [
          {
            "id": "ev.europe-mediterranean.france.current.assembly",
            "statement": "1789 三级会议/陈情书/网球场宣誓/国民议会；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "appears_if": [
          "fact.fr.1789"
        ],
        "cannot_if": [],
        "status": {
          "state": "活跃（约 1789）；后续变化",
          "evidence": "文书/口传/考古/研究。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1789 法兰西：États généraux—Assemblée nationale—Bastille—Droits（约 1789）",
          "path": "凡尔赛/巴黎/外省—路易十六/宫廷",
          "seat_refs": [
            "seat.europe-mediterranean.france"
          ],
          "year_window": [
            1789,
            1791
          ]
        },
        "notes": "后续为后续。"
      },
      {
        "id": "current.fr.peasant1789",
        "context": {
          "region": "OZ-07-SR-07-03",
          "era": "B5",
          "year": 1789,
          "band_id": "B5",
          "seat": "seat.europe-mediterranean.france",
          "society": "1789 法兰西：Grande Peur—Dîme—Seigneurie—Pain（约 1789）"
        },
        "local_name": "Grande Peur—Dîme—Seigneurie—Pain（大恐惧—什一税—领主制—面包，1789）",
        "gloss": "1789 农民/佃农/村社/家户；1791/1792/1793/1799（后续）。",
        "claims": {
          "authority": "以传统/首领/仪式/法律；",
          "obligation": "被统治者承担劳役/贡赋/税/兵役；以保护/份地/村社/习俗/生存为条件；",
          "wealth_labor": "土地/劳役/贡赋/税；上层/组织受益，被统治者承担；",
          "family_gender": "家户/亲属/婚姻/继承；男性上层/首领/神职主导，妇女/儿童多承担/被排除；",
          "sacred_ritual": "天主教/教区/本堂神父/圣事；并存/冲突/混合。",
          "membership": "农民/佃农/村社/家户。"
        },
        "derived_from": {
          "tradition_refs": [
            "trad.fr.ancien",
            "trad.fr.philosophy"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.fr.1789"
          ]
        },
        "linked_traditions": [
          "trad.fr.ancien",
          "trad.fr.philosophy"
        ],
        "interface_hooks": [],
        "carriers": [
          {
            "name": "农民/佃农/村社/家户"
          }
        ],
        "organizations": [
          {
            "name": "村社/家户/教区/行会"
          }
        ],
        "institutions": [
          {
            "name": "institution.fr.national_assembly"
          }
        ],
        "channels": [
          {
            "name": "村社/家户/首领/仪式"
          }
        ],
        "patrons": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "actions": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "texts_slogans": [
          "Grande Peur—Dîme—Seigneurie—Pain（大恐惧—什一税—领主制—面包，1789）"
        ],
        "stance_to": {
          "relation": "1789 法兰西：Grande Peur—Dîme—Seigneurie—Pain（约 1789）",
          "goal": "1789 农民/佃农/村社/家户",
          "policy": ""
        },
        "allies": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "opponents": [
          {
            "name": "对手/竞争/反抗者/后续（部分）；"
          }
        ],
        "repression": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "co_optation": [
          {
            "name": "上层/中间人/合作者（部分/条件）"
          }
        ],
        "factions": [
          {
            "name": "1789 法兰西内部各派（部分）"
          }
        ],
        "recent_evidence": [
          {
            "id": "ev.europe-mediterranean.france.current.peasant1789",
            "statement": "1789 农民/佃农/村社/家户；1791/1792/1793/1799（后续）。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "appears_if": [
          "fact.fr.old"
        ],
        "cannot_if": [],
        "status": {
          "state": "活跃（约 1789）；后续变化",
          "evidence": "文书/口传/考古/研究。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1789 法兰西：Grande Peur—Dîme—Seigneurie—Pain（约 1789）",
          "path": "乡村/城市/巴黎—农民/佃农",
          "seat_refs": [
            "seat.europe-mediterranean.france"
          ],
          "year_window": [
            1789,
            1791
          ]
        },
        "notes": "后续为后续。"
      },
      {
        "id": "current.fr.later",
        "context": {
          "region": "OZ-07-SR-07-03",
          "era": "B5",
          "year": 1791,
          "band_id": "B5",
          "seat": "seat.europe-mediterranean.france",
          "society": "1789 法兰西：Constitutio—Respublica—Terror—Napoleo（约 1789）"
        },
        "local_name": "Constitutio—Respublica—Terror—Napoleo（宪法—共和—恐怖—拿破仑，1791 后 后续条件）",
        "gloss": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；法兰西/路易十六/国民议会/吉伦特。",
        "claims": {
          "authority": "以传统/首领/仪式/法律；",
          "obligation": "被统治者承担劳役/贡赋/税/兵役；以保护/份地/村社/习俗/生存为条件；",
          "wealth_labor": "土地/劳役/贡赋/税；上层/组织受益，被统治者承担；",
          "family_gender": "家户/亲属/婚姻/继承；男性上层/首领/神职主导，妇女/儿童多承担/被排除；",
          "sacred_ritual": "天主教/教士/教产/共和历；并存/冲突/变化。",
          "membership": "路易十六/国民议会/吉伦特/山岳。"
        },
        "derived_from": {
          "tradition_refs": [
            "trad.fr.ancien",
            "trad.fr.philosophy"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.fr.1789"
          ]
        },
        "linked_traditions": [
          "trad.fr.ancien",
          "trad.fr.philosophy"
        ],
        "interface_hooks": [],
        "carriers": [
          {
            "name": "路易十六/国民议会/吉伦特/山岳"
          }
        ],
        "organizations": [
          {
            "name": "国民议会/国民公会/雅各宾俱乐部/巴黎市政"
          }
        ],
        "institutions": [
          {
            "name": "institution.fr.national_assembly"
          }
        ],
        "channels": [
          {
            "name": "村社/家户/首领/仪式"
          }
        ],
        "patrons": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "actions": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "texts_slogans": [
          "Constitutio—Respublica—Terror—Napoleo（宪法—共和—恐怖—拿破仑，1791 后 后续条件）"
        ],
        "stance_to": {
          "relation": "1789 法兰西：Constitutio—Respublica—Terror—Napoleo（约 1789）",
          "goal": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月/1804 ",
          "policy": ""
        },
        "allies": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "opponents": [
          {
            "name": "对手/竞争/反抗者/后续（部分）；"
          }
        ],
        "repression": [
          {
            "name": "劳役/贡赋/税/兵役"
          }
        ],
        "co_optation": [
          {
            "name": "上层/中间人/合作者（部分/条件）"
          }
        ],
        "factions": [
          {
            "name": "1789 法兰西内部各派（部分）"
          }
        ],
        "recent_evidence": [
          {
            "id": "ev.europe-mediterranean.france.current.later",
            "statement": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；法兰西/路易十六/国民议会/吉伦特。",
            "evidence_status": "attested",
            "source_refs": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "appears_if": [
          "fact.fr.later"
        ],
        "cannot_if": [],
        "status": {
          "state": "活跃（约 1789）；后续变化",
          "evidence": "文书/口传/考古/研究。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1789 法兰西：Constitutio—Respublica—Terror—Napoleo（约 1789）",
          "path": "法兰西/巴黎/外省—路易十六/国民议会",
          "seat_refs": [
            "seat.europe-mediterranean.france"
          ],
          "year_window": [
            1789,
            1791
          ]
        },
        "notes": "后续为后续。"
      }
    ],
    "currentCandidates": [],
    "programs": [
      {
        "program_id": "program.fr.revolution1789",
        "emic_name": "États généraux—Assemblée nationale—Droits—Ancien Régime（三级会议—国民议会—人权—旧制度，1789）",
        "gloss": "1789 三级会议/陈情书/网球场/国民议会；1791/1792/1793/1799/1804（后续）。",
        "source_current_refs": [
          "current.fr.assembly"
        ],
        "tradition_refs": [
          "trad.fr.ancien",
          "trad.fr.philosophy"
        ],
        "concept_refs": [
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1789 三级会议/陈情书/网球场/国民议会；1791/1792/1793/1799/1804（后续）。",
        "claims": [
          "以三级会议/陈情书/网球场/国民议会",
          "以租税/什一税/领主捐/盐税",
          "以陈情书/国民议会/人权/公民"
        ],
        "goals": [
          {
            "claim": "1789 三级会议/国民议会/人权宣言/八月法令",
            "priority": "核心",
            "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
          },
          {
            "claim": "农民/佃农/城市平民/工匠",
            "priority": "核心",
            "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
          }
        ],
        "means": [
          {
            "means": "路易十六/内克/三级会议/国民议会",
            "conditions": [
              "fact.fr.1789"
            ],
            "note": "W8 示意：不写固定数值。"
          },
          {
            "means": "农民/佃农/城市平民/工匠",
            "conditions": [
              "fact.fr.1789"
            ],
            "note": "W8 示意：不写固定数值。"
          }
        ],
        "timetable": {
          "order": [
            "1789 凡尔赛/巴黎/外省—路易十六/宫廷",
            "农民/佃农/城市平民/工匠"
          ],
          "horizon": "约 1789 起及后续；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月",
          "note": "W8 示意：不写固定年代/数值；后续为后续。"
        },
        "supporters": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "bearers": [
          {
            "name": "第三等级/农民/佃农/城市平民"
          }
        ],
        "organizations": [
          {
            "name": "1789 法兰西组织/家户/仪式/贸易"
          }
        ],
        "patrons": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "beneficiaries": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "burden_bearers": [
          {
            "name": "第三等级/农民/佃农/城市平民"
          }
        ],
        "opponents": [
          {
            "name": "路易十六/宫廷/军队/特权等级"
          }
        ],
        "rivals": [
          {
            "name": "欧洲列强/英国/奥地利/普鲁士"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "G": [
            "goal_cluster.fr.assembly"
          ],
          "P": [
            "policy.fr.assembly",
            "policy.fr.rights_declaration"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.fr.1789"
          ],
          "cannot_if": [],
          "note": "约 1789 在行；后续为后续。"
        },
        "evidence_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1789—",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1839,
          "region": "OZ-07",
          "note": ""
        },
        "interface_hooks": [],
        "notes": "后续为后续。"
      },
      {
        "program_id": "program.fr.later",
        "emic_name": "Constitutio—Respublica—Terror—Napoleo（宪法—共和—恐怖—拿破仑，1791 后 后续条件）",
        "gloss": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；法兰西/路易十六/国民议会/吉伦特。",
        "source_current_refs": [
          "current.fr.assembly",
          "current.fr.peasant1789"
        ],
        "tradition_refs": [
          "trad.fr.ancien",
          "trad.fr.philosophy"
        ],
        "concept_refs": [
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；法兰西/路易十六/国民议会/吉伦特。",
        "claims": [
          "以 1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月",
          "以战争/税/兵役/面粉",
          "国民议会/吉伦特/山岳/雅各宾"
        ],
        "goals": [
          {
            "claim": "1791 后宪法/共和/恐怖/雾月",
            "priority": "核心",
            "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
          },
          {
            "claim": "农民/佃农/城市平民/工匠",
            "priority": "核心",
            "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/农民=被动/第三等级=单一/资产阶层=现代”"
          }
        ],
        "means": [
          {
            "means": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月",
            "conditions": [
              "fact.fr.later"
            ],
            "note": "W8 示意：不写固定数值。"
          },
          {
            "means": "国民议会/吉伦特/山岳/雅各宾",
            "conditions": [
              "fact.fr.later"
            ],
            "note": "W8 示意：不写固定数值。"
          }
        ],
        "timetable": {
          "order": [
            "Constitutio—Respublica—Terror—Napoleo（宪法—共和—恐怖—拿破仑，1791 后 后续条件）"
          ],
          "horizon": "约 1789 起及后续；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月",
          "note": "W8 示意：不写固定年代/数值；后续为后续。"
        },
        "supporters": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "bearers": [
          {
            "name": "第三等级/农民/佃农/城市平民"
          }
        ],
        "organizations": [
          {
            "name": "1789 法兰西组织/家户/仪式/贸易"
          }
        ],
        "patrons": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "beneficiaries": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "burden_bearers": [
          {
            "name": "第三等级/农民/佃农/城市平民"
          }
        ],
        "opponents": [
          {
            "name": "路易十六/宫廷/特権等级/欧洲列强"
          }
        ],
        "rivals": [
          {
            "name": "欧洲列强/英国/奥地利/普鲁士"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.fr.estates_general",
            "relation.fr.peasant1789"
          ],
          "G": [
            "goal_cluster.fr.assembly"
          ],
          "P": [
            "policy.fr.assembly",
            "policy.fr.rights_declaration"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.fr.later"
          ],
          "cannot_if": [],
          "note": "约 1789 在行；后续为后续。"
        },
        "evidence_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1789—",
          "era_band": "B5",
          "year_start": 1789,
          "year_end": 1839,
          "region": "OZ-07",
          "note": ""
        },
        "interface_hooks": [],
        "notes": "后续为后续。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.fr.assembly",
        "seat_ref": "seat.europe-mediterranean.france",
        "statement": "1789 三级会议/陈情书/网球场/国民议会；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月。",
        "genealogy": {
          "program_refs": [
            "program.fr.revolution1789",
            "program.fr.later"
          ],
          "current_refs": [
            "current.fr.assembly",
            "current.fr.peasant1789",
            "current.fr.later"
          ],
          "tradition_refs": [
            "trad.fr.ancien",
            "trad.fr.philosophy"
          ],
          "coalition_interests": [
            "路易十六/王后/内克/宫廷",
            "第三等级/农民/佃农/城市平民"
          ],
          "dependencies": [
            "1789 法兰西组织/家户/仪式/贸易"
          ],
          "external_pressures": [
            "内部抵抗/逃/迁徙/起义"
          ],
          "path_dependencies": [],
          "historical_commitments": []
        },
        "supporters": [
          {
            "name": "路易十六/王后/内克/宫廷"
          }
        ],
        "payers": [
          {
            "name": "第三等级/农民/佃农/城市平民"
          }
        ],
        "opponents": [
          {
            "name": "反抗者/对手/后续（部分）；"
          }
        ],
        "promise": "以三级会议/陈情书/网球场/国民议会；以租税/领主捐/盐税/劳役；",
        "criteria": [
          {
            "who": "路易十六/王后/内克/宫廷",
            "standard": "三级会议/陈情书/国民议会/人权"
          },
          {
            "who": "第三等级/农民/佃农/城市平民",
            "standard": "土地/面包/物价/租税"
          },
          {
            "criterion": "1789 三级会议/国民议会/人权宣言/八月法令",
            "test": "fact.fr.1789",
            "note": "不写“1789=现代民治/自由/人权=进步/暴民/恐怖=必然/旧制度=必然崩溃/起义=进步/贵族=腐朽/教士=黑暗/第三等级=单一/资产阶层=现代”。"
          },
          {
            "criterion": "农民/佃农/城市平民/工匠",
            "test": "fact.fr.old",
            "note": "1791/1792/1793/1799/1804 为后续；不写“必然衰亡”。"
          }
        ],
        "horizon": "约 1789 起及后续；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月",
        "tensions": [
          "路易十六/王后/内克/宫廷"
        ],
        "test_state": "untested",
        "reinterpretation_options": [],
        "deviation_cost": {
          "note": ""
        },
        "evidence": [
          {
            "id": "ev.europe-mediterranean.france.goal",
            "statement": "1789 三级会议/陈情书/网球场/国民议会；1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月。",
            "evidence_status": "attested",
            "source_refs": [
              "Emmanuel Joseph Sieyès, Qu’est-ce que le Tiers État? (Paris: 1789)",
              "Cahiers de doléances des États généraux de 1789, in Archives parlementaires de 1787 à 1860, 1st series, Vols. 1–6 (Paris: Paul Dupont, 1862–1873)",
              "Georges Lefebvre, The Coming of the French Revolution (Princeton: Princeton University Press, 1947)",
              "William Doyle, The Oxford History of the French Revolution (Oxford: Clarendon Press, 1989)",
              "Lynn Hunt, Politics, Culture, and Class in the French Revolution (Berkeley: University of California Press, 1984)"
            ]
          }
        ],
        "notes": "W8 单 claim 顶层形式；programs 非空；"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.fr.assembly",
        "domain": "membership",
        "name": "三级会议/国民议会—网球场/巴士底—八月法令/人权宣言",
        "proposed_by": "actor.fr.king",
        "forum_requirements": [
          "venue.fr.versailles1789"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.fr.national"
        ],
        "clauses": [
          "三级会议/国民议会—网球场/巴士底—八月法令/人权宣言",
          "第三等级/农民/佃农/城市平民；"
        ],
        "payments": {
          "who_pays": [
            "第三等级/农民/佃农/城市平民"
          ],
          "who_benefits": [
            "路易十六/王后/内克/宫廷"
          ],
          "unaccounted": [
            "第三等级/农民/佃农/城市平民"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "三级会议/国民议会—网球场/巴士底—八月法令/人权宣言"
          }
        ],
        "distortion_directions": [
          "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。"
        ],
        "conditions": [
          "fact.fr.1789"
        ],
        "if_no_action": "若不维持三级会议/国民议会/人权宣言/八月法令。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "1789 法兰西比较",
            "outcome": "1789 法兰西；",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "effect_hooks": [
          "change_register",
          "modify_relation_field",
          "add_policy_clause"
        ],
        "applies_if": {
          "years": [
            1789,
            1791
          ],
          "facts": [
            "fact.fr.1789"
          ]
        },
        "execution": {
          "executor": "actor.fr.national",
          "requires": [
            "fact.fr.1789"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "fr_treasury",
              "op": "add",
              "value": 2,
              "unit": "利弗尔"
            }
          ],
          "distortion": {
            "if": "fact.fr.resist",
            "direction": "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "路易十六/王后/内克/宫廷",
              "who_executes": "路易十六/内克/国民议会/西哀士",
              "who_bears": [
                "第三等级/农民/佃农/城市平民"
              ],
              "harms": [
                "租税/什一税/领主捐/劳役"
              ],
              "text_concise": "1789 法兰西秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "1789 法兰西秩序受抵抗/后续影响：上层更依赖武力/税/兵役；被统治者承担更重劳役/贡赋/兵役/流离。"
            }
          },
          "consequence": {
            "who_orders": "路易十六/王后/内克/宫廷",
            "who_executes": "路易十六/内克/国民议会/西哀士",
            "who_bears": [
              "第三等级/农民/佃农/城市平民"
            ],
            "harms": [
              "租税/什一税/领主捐/劳役"
            ],
            "text_concise": "1789 法兰西秩序依赖被统治者负担。",
            "text_explicit": "1789 法兰西秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "在行模板（已由 clause.fr.assembly 占用→alreadyInForce）。"
      },
      {
        "id": "policy.fr.rights_declaration",
        "domain": "obligation",
        "name": "人权宣言/八月法令/废除特权/税收同意",
        "proposed_by": "actor.fr.national",
        "forum_requirements": [
          "venue.fr.versailles1789"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.fr.national",
          "actor.fr.peoples"
        ],
        "clauses": [
          "人权宣言/八月法令/废除特权/税收同意",
          "第三等级/农民/佃农/城市平民；"
        ],
        "payments": {
          "who_pays": [
            "第三等级/农民/佃农/城市平民"
          ],
          "who_benefits": [
            "路易十六/王后/内克/宫廷"
          ],
          "unaccounted": [
            "第三等级/农民/佃农/城市平民"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "人权宣言/八月法令/废除特权/税收同意"
          }
        ],
        "distortion_directions": [
          "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。"
        ],
        "conditions": [
          "fact.fr.1789"
        ],
        "if_no_action": "若不维持人权宣言/八月法令/废除特权/税收同意。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "1789 法兰西比较",
            "outcome": "1789 法兰西；",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "effect_hooks": [
          "change_register",
          "modify_relation_field",
          "add_policy_clause"
        ],
        "applies_if": {
          "years": [
            1789,
            1791
          ],
          "facts": [
            "fact.fr.1789",
            "fact.fr.old"
          ]
        },
        "execution": {
          "executor": "actor.fr.national",
          "requires": [
            "fact.fr.1789",
            "fact.fr.old"
          ],
          "delayYears": 1,
          "durationYears": 6,
          "flows": [
            {
              "register": "fr_treasury",
              "op": "add",
              "value": 2,
              "unit": "利弗尔"
            },
            {
              "register": "fr_grain",
              "op": "add",
              "value": 1,
              "unit": "塞提埃"
            }
          ],
          "distortion": {
            "if": "fact.fr.resist",
            "direction": "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "路易十六/王后/内克/宫廷",
              "who_executes": "路易十六/内克/国民议会/西哀士",
              "who_bears": [
                "第三等级/农民/佃农/城市平民"
              ],
              "harms": [
                "租税/什一税/领主捐/劳役"
              ],
              "text_concise": "1789 法兰西秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "1789 法兰西秩序受抵抗/后续影响：上层更依赖武力/税/兵役；被统治者承担更重劳役/贡赋/兵役/流离。"
            }
          },
          "consequence": {
            "who_orders": "路易十六/王后/内克/宫廷",
            "who_executes": "路易十六/内克/国民议会/西哀士",
            "who_bears": [
              "第三等级/农民/佃农/城市平民"
            ],
            "harms": [
              "租税/什一税/领主捐/劳役"
            ],
            "text_concise": "1789 法兰西秩序依赖被统治者负担。",
            "text_explicit": "1789 法兰西秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "入口可议模板（1789 feasible）；executor actor.fr.national；"
      },
      {
        "id": "policy.fr.after_1789",
        "domain": "land",
        "name": "1791 宪法—1792 战争与共和—1793 恐怖—1799 雾月—1804 拿破仑称帝—1815—1830—1848—1871（后续条件性）",
        "proposed_by": "actor.fr.king",
        "forum_requirements": [
          "venue.fr.versailles1789"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.fr.king"
        ],
        "clauses": [
          "1791 宪法—1792 战争与共和—1793 恐怖—1799 雾月—1804 拿破仑称帝—1815—1830—1848—1871（后续条件性）",
          "第三等级/农民/佃农/城市平民；"
        ],
        "payments": {
          "who_pays": [
            "第三等级/农民/佃农/城市平民"
          ],
          "who_benefits": [
            "路易十六/王后/内克/宫廷"
          ],
          "unaccounted": [
            "第三等级/农民/佃农/城市平民"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "1791 宪法—1792 战争与共和—1793 恐怖—1799 雾月—1804 拿破仑称帝—1815—1830—1848—1871（后续条件性）"
          }
        ],
        "distortion_directions": [
          "路易十六/国民议会/吉伦特/山岳；农民/佃农/平民/工匠。"
        ],
        "conditions": [
          "fact.fr.later"
        ],
        "if_no_action": "若不维持 1791—1799/宪法/共和/恐怖。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "1789 法兰西比较",
            "outcome": "1789 法兰西；",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Sieyès 1789",
              "Cahiers 1789",
              "Lefebvre 1947",
              "Doyle 1989",
              "Hunt 1984"
            ]
          }
        ],
        "effect_hooks": [
          "change_register",
          "modify_relation_field",
          "add_policy_clause"
        ],
        "applies_if": {
          "years": [
            1791,
            1799
          ],
          "facts": [
            "fact.fr.later"
          ]
        },
        "execution": {
          "executor": "actor.fr.king",
          "requires": [
            "fact.fr.later"
          ],
          "delayYears": 1,
          "durationYears": 6,
          "flows": [
            {
              "register": "fr_treasury",
              "op": "add",
              "value": 3,
              "unit": "利弗尔"
            }
          ],
          "distortion": {
            "if": "fact.fr.resist",
            "direction": "路易十六/国民议会/吉伦特/山岳；农民/佃农/平民/工匠。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "路易十六/王后/内克/宫廷",
              "who_executes": "路易十六/内克/国民议会/西哀士",
              "who_bears": [
                "第三等级/农民/佃农/城市平民"
              ],
              "harms": [
                "租税/什一税/领主捐/劳役"
              ],
              "text_concise": "1789 法兰西秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "1789 法兰西秩序受抵抗/后续影响：上层更依赖武力/税/兵役；被统治者承担更重劳役/贡赋/兵役/流离。"
            }
          },
          "consequence": {
            "who_orders": "路易十六/王后/内克/宫廷",
            "who_executes": "路易十六/内克/国民议会/西哀士",
            "who_bears": [
              "第三等级/农民/佃农/城市平民"
            ],
            "harms": [
              "租税/什一税/领主捐/劳役"
            ],
            "text_concise": "1789 法兰西秩序依赖被统治者负担。",
            "text_explicit": "1789 法兰西秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "后续条件模板（1791 后；1789 不可行 conditions=false 如实 blocked）。"
      }
    ],
    "policies": [
      {
        "id": "clause.fr.assembly",
        "clauseId": "clause.fr.assembly",
        "policyRef": "policy.fr.assembly",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1789,
        "proposedBy": "actor.fr.king",
        "forum": "venue.fr.versailles1789",
        "executors": [
          "actor.fr.national",
          "actor.fr.peoples"
        ],
        "payments": {
          "who_pays": [
            "第三等级/农民/佃农/城市平民"
          ],
          "who_benefits": [
            "路易十六/王后/内克/宫廷"
          ],
          "unaccounted": [
            "第三等级/农民/佃农/城市平民"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "clause.fr.assembly"
          }
        ],
        "distortion_directions": [
          "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。"
        ],
        "program_refs": [
          "program.fr.revolution1789"
        ],
        "consequence_refs": [
          "outcome.fr.rentes_burden"
        ],
        "evidence_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "execution": {
          "executor": "actor.fr.national",
          "requires": [
            "fact.fr.1789"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "fr_treasury",
              "op": "add",
              "value": 2,
              "unit": "利弗尔"
            }
          ],
          "distortion": {
            "if": "fact.fr.resist",
            "direction": "路易十六/宫廷/军队/特权等级；农民/佃农/平民/工匠。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "路易十六/王后/内克/宫廷",
              "who_executes": "路易十六/内克/国民议会/西哀士",
              "who_bears": [
                "第三等级/农民/佃农/城市平民"
              ],
              "harms": [
                "租税/什一税/领主捐/劳役"
              ],
              "text_concise": "1789 法兰西秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "1789 法兰西秩序受抵抗/后续影响：上层更依赖武力/税/兵役；被统治者承担更重劳役/贡赋/兵役/流离。"
            }
          },
          "consequence": {
            "who_orders": "路易十六/王后/内克/宫廷",
            "who_executes": "路易十六/内克/国民议会/西哀士",
            "who_bears": [
              "第三等级/农民/佃农/城市平民"
            ],
            "harms": [
              "租税/什一税/领主捐/劳役"
            ],
            "text_concise": "1789 法兰西秩序依赖被统治者负担。",
            "text_explicit": "1789 法兰西秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "notes": "在行条款（1789）；入口可议模板另设 policy.fr.rights_declaration。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.fr.rentes",
        "obligationId": "obligation.fr.rentes",
        "instance": "relation.fr.peasant1789",
        "type": "tax_corvee",
        "terms": "农民/佃农/村社/家户；换取土地/减税/废除特权/习俗。",
        "status": "active",
        "addedYear": 1789,
        "execution": {
          "executor": "actor.fr.peoples",
          "requires": [
            "fact.fr.1789"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "fr_grain",
              "op": "add",
              "value": 1,
              "unit": "塞提埃"
            }
          ],
          "distortion": {
            "if": "fact.fr.resist",
            "direction": "抵抗/逃/迁徙/起义；被统治者承担更重劳役/贡赋/税/兵役/流离。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "路易十六/王后/内克/宫廷",
              "who_executes": "路易十六/内克/国民议会/西哀士",
              "who_bears": [
                "第三等级/农民/佃农/城市平民"
              ],
              "harms": [
                "租税/什一税/领主捐/劳役"
              ],
              "text_concise": "1789 法兰西秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "1789 法兰西秩序受抵抗/后续影响：上层更依赖武力/税/兵役；被统治者承担更重劳役/贡赋/兵役/流离。"
            }
          },
          "consequence": {
            "who_orders": "路易十六/王后/内克/宫廷",
            "who_executes": "路易十六/内克/国民议会/西哀士",
            "who_bears": [
              "第三等级/农民/佃农/城市平民"
            ],
            "harms": [
              "租税/什一税/领主捐/劳役"
            ],
            "text_concise": "1789 法兰西秩序依赖被统治者负担。",
            "text_explicit": "1789 法兰西秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "consequence_refs": [
          "outcome.fr.rentes_burden"
        ],
        "evidence_refs": [
          "Emmanuel Joseph Sieyès, Qu’est-ce que le Tiers État? (Paris: 1789)",
          "Cahiers de doléances des États généraux de 1789, in Archives parlementaires de 1787 à 1860, 1st series, Vols. 1–6 (Paris: Paul Dupont, 1862–1873)",
          "Georges Lefebvre, The Coming of the French Revolution (Princeton: Princeton University Press, 1947)",
          "William Doyle, The Oxford History of the French Revolution (Oxford: Clarendon Press, 1989)",
          "Lynn Hunt, Politics, Culture, and Class in the French Revolution (Berkeley: University of California Press, 1984)"
        ],
        "notes": "在行义务（1789）；flows 与 registers.fr_grain 同名同单位（塞提埃）；"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.fr.rentes_burden",
        "who_orders": [
          "路易十六/王后/内克/宫廷"
        ],
        "who_executes": [
          "路易十六/内克/国民议会/西哀士"
        ],
        "who_bears": [
          "第三等级/农民/佃农/城市平民"
        ],
        "harms": [
          "租税/什一税/领主捐/劳役",
          "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月"
        ],
        "magnitude": {
          "basis": "编年/档案/口传/考古/研究；估计/有争议；",
          "note": "不写固定数值；估计/有争议（W6 待核）。"
        },
        "distribution": "路易十六/王后/内克/宫廷；第三等级/农民/佃农/城市平民。",
        "text_concise": "路易十六/宫廷/特权等级/国民议会；他们承担租税/什一税/领主捐/盐税。",
        "text_explicit": "1789 路易十六/宫廷/内克/特权等级；农民/佃农/城市平民/工匠；",
        "mechanism_effects": [
          "modify_relation_field",
          "change_register"
        ],
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "contestation": [],
        "memory": {
          "narrative": "",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [],
          "uncounted": [],
          "note": ""
        },
        "notes": "后续为后续。"
      }
    ],
    "facts": [
      {
        "id": "fact.fr.1789",
        "region_id": "OZ-07",
        "domain": "政治—三级会议—国民议会—人权宣言—旧制度",
        "aspect": "合",
        "statement": "1789 三级会议/陈情书/网球场/国民议会；1791/1792/1793/1799/1804（后续）。",
        "evidence": "1789 三级会议/陈情书/网球场/国民议会。",
        "carrier": [
          {
            "name": "1789 法兰西各群体"
          }
        ],
        "constraint": "1789 不写 1791/1792/1793/1799/1804 已到。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1789,
        "valid_to": 1791,
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "1789 初起；不写固定人口/税额。"
      },
      {
        "id": "fact.fr.old",
        "region_id": "OZ-07",
        "domain": "社会—旧制度—特权—什一税—领主捐—大恐惧",
        "aspect": "合",
        "statement": "1789 旧制度/等级/特权/领主；1792/1793/1799（后续）。",
        "evidence": "1789 旧制度/特权/什一税/领主捐。",
        "carrier": [
          {
            "name": "1789 法兰西各群体"
          }
        ],
        "constraint": "后续为后续。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1789,
        "valid_to": 1791,
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "1789 初起；不写固定数值。"
      },
      {
        "id": "fact.fr.resist",
        "region_id": "OZ-07",
        "domain": "政治—抵抗—请愿—大恐惧—起义",
        "aspect": "合",
        "statement": "农民/佃农/村社/城市平民；1789 初起未发。",
        "evidence": "陈情书/大恐惧/抗税/起义。",
        "carrier": [
          {
            "name": "农民/佃农/村社/城市平民"
          }
        ],
        "constraint": "不写“农民/平民/无套裤汉/妇女/儿童=暴民/愚昧/单一铁板/被动/田园/幸福/粗野/后进/没有历史”；不写“必然衰亡”。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1789,
        "valid_to": 1791,
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "1789 初起；resistance 条件为压力点/后续。"
      },
      {
        "id": "fact.fr.later",
        "region_id": "OZ-07",
        "domain": "政治—1791 宪法—1792 战争与共和—1793 恐怖—1799 雾月—1804 拿破仑称帝",
        "aspect": "合",
        "statement": "1791 宪法/1792 战争与共和/1793 恐怖/1799 雾月；1789 不发生、不生成。",
        "evidence": "1791/1792/1793/1799/1804/1815/1830/1848/1871/档案/研究（Lefebvre 1947; Doyle 1989; Hunt 1984）。",
        "carrier": [
          {
            "name": "路易十六/国民议会/吉伦特/山岳"
          }
        ],
        "constraint": "后续为后续。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1791,
        "valid_to": 1799,
        "sources": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ],
        "notes": "后续条件性；1789 不生成。"
      }
    ],
    "registers": [
      {
        "region": "OZ-07",
        "register": "fr_treasury",
        "value": 100,
        "unit": "利弗尔",
        "year": 1789,
        "basis": "W8 模拟初始量（示意，非史实统计）",
        "note": "仅作 flow/条款模拟的领域量；不代表真实统计。"
      },
      {
        "region": "OZ-07",
        "register": "fr_grain",
        "value": 100,
        "unit": "塞提埃",
        "year": 1789,
        "basis": "W8 模拟初始量（示意，非史实统计）",
        "note": "仅作 flow/条款模拟的领域量；不代表真实统计。"
      }
    ],
    "flows": [
      {
        "region": "OZ-07",
        "id": "flow.fr.grain",
        "register": "fr_grain",
        "op": "add",
        "value": 2,
        "unit": "塞提埃",
        "requires": [
          "fact.fr.1789"
        ],
        "startYear": 1789,
        "endYear": 1791,
        "note": "W8 规则试点年度 flow 示意流量",
        "evidence_refs": [
          "Sieyès 1789",
          "Cahiers 1789",
          "Lefebvre 1947",
          "Doyle 1989",
          "Hunt 1984"
        ]
      }
    ],
    "conditions": {
      "fact.fr.1789": true,
      "fact.fr.old": true,
      "fact.fr.resist": false,
      "fact.fr.later": false,
      "fr_1789_order": true
    },
    "ruleConfig": {}
  }
};

export default SEAT_VARIANT;
