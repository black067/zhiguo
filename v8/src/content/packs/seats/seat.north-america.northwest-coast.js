// W8 席位包（生成自 temp/v8-writer-eurasia-modern/w8-cfg；自包含 ESM，仅导出 SEAT_PACK）
// 西北海岸各氏族/村社—酋长/氏族/宴饮（约 1700），1700，B4；契约：v8/docs/W5.md §1、W2/W3/W4-CONTENT。
export const SEAT_PACK = {
  "seat": {
    "id": "seat.north-america.northwest-coast",
    "dossier_ref": "dossier.north-america.northwest-coast",
    "area_era_ref": "OZ-09-B4",
    "start_year": 1700,
    "entry_year": 1700,
    "entry_period": "E7",
    "arena": {
      "forums": [
        "venue.nw.house"
      ],
      "vetoes": []
    },
    "ruling_coalition": [
      "氏族/家户酋长与贵族、武士、演说者",
      "部分平民/匠人/渔猎者/捕鲸者（合作/条件）"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.nw.rank"
    ],
    "initial_current_refs": [
      "current.nw.rank",
      "current.nw.seasonal"
    ],
    "in_force_policies": [
      "clause.nw.potlatch"
    ],
    "actor_refs": [
      "actor.nw.chiefs",
      "actor.nw.commoners",
      "actor.nw.slaves",
      "actor.nw.neighbors"
    ],
    "entry_card": {
      "who_rules": "夸夸嘉/海达/齐姆申等；平民/匠人/渔猎者等；1780s 毛皮贸易/俄/美等",
      "promise": "以氏族/家户/酋长等；以平民/匠人/渔猎者等；以家户/渔场/习俗等；不写“粗野/原始富人/单一文化等。",
      "who_waits_for_failure": "夸夸嘉/海达/齐姆申等；平民/匠人/渔猎者等；对手/后续（部分/后续）。",
      "debts": [
        "夸夸嘉/海达/齐姆申等",
        "平民/匠人/渔猎者等"
      ],
      "bottlenecks": [
        "西北海岸入局结构；规模/程度有争议",
        "1780s 毛皮贸易/俄/美等"
      ],
      "undercurrents": [
        "西北海岸各群体并存/互赖/竞争（历史在行）",
        "抵抗/逃/迁徙等"
      ],
      "paths": [
        "西北海岸—夸夸嘉/海达/齐姆申等",
        "入局后 后续条件（不写“必然/进步/衰亡”）"
      ],
      "regions": [
        "OZ-09",
        "OZ-09-09-SR-09-05"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "",
    "visibility": "",
    "composite_note": "约 1700 氏族/酋长/宴饮等；平民/妇女/儿童等；1780s 后为后续。",
    "evidence": [
      {
        "id": "ev.nw.potlatch",
        "statement": "约 1700 沿海诸族/氏族/家户等；无统一王权。",
        "evidence_status": "attested",
        "source_refs": [
          "Boas 1925",
          "Drucker 1951",
          "Bringhurst 1999"
        ]
      },
      {
        "id": "ev.nw.whaling",
        "statement": "约 1700 捕鲸/鲑/雪松等；物质文化与口传。",
        "evidence_status": "attested",
        "source_refs": [
          "Drucker 1951",
          "de Laguna 1972",
          "Boas 1925"
        ]
      },
      {
        "id": "ev.nw.slavery",
        "statement": "约 1700 奴隶/战俘/劫掠等；规模与处境依氏族/家户差异大。",
        "evidence_status": "attested",
        "source_refs": [
          "Drucker 1951",
          "de Laguna 1972"
        ]
      },
      {
        "id": "ev.nw.later",
        "statement": "1780s 欧洲毛皮贸易/俄/美等；约 1700 不写已发生。",
        "evidence_status": "attested",
        "source_refs": [
          "Bringhurst 1999",
          "Drucker 1951"
        ]
      }
    ],
    "disputes": [],
    "composite_mark": {
      "type": "mixed",
      "reason": "约 1700 氏族/酋长/宴饮等；平民/妇女/儿童等；1780s 后为后续。",
      "attested_part": "约 1700 沿海诸族/氏族/酋长等。",
      "composite_part": "平民/匠人/妇女等，不冒充确证。"
    },
    "source_confidence": "medium",
    "notes": ""
  },
  "dossier": {
    "id": "dossier.north-america.northwest-coast",
    "names": {
      "endonym": "Kwakwaka’wakw—Haida—Tsimshian—Tlingit—Nuu-chah-nulth（约 1700）",
      "exonyms": [
        "Northwest Coast",
        "西北海岸"
      ],
      "period": "约 1700—1880；欧洲毛皮贸易 1780s/俄/美等"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "约 1700 氏族/酋长/宴饮等；平民/妇女/儿童等；1780s 后为后续。",
      "attested_part": "约 1700 沿海诸族/氏族/酋长等。",
      "composite_part": "平民/匠人/妇女等，不冒充确证。"
    },
    "real_name_status": "attested",
    "composite_provenance": "西北海岸主干据一手/二手研究；被统治者经验多为复合/推断，不冒充确证。",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用虚构人物；不写未核定的个人细节；集体行动者与位置按史，边缘经验以复合标注。",
    "region_refs": [
      "OZ-09",
      "OZ-09-09-SR-09-05"
    ],
    "production_facts": [
      "fact.nw.1700",
      "fact.nw.whaling",
      "fact.nw.resist",
      "fact.nw.later"
    ],
    "relation_instances": [
      "relation.nw.rank",
      "relation.nw.trade"
    ],
    "tradition_refs": [
      "trad.nw.potlatch",
      "trad.nw.whaling"
    ],
    "actor_refs": [
      "actor.nw.chiefs",
      "actor.nw.commoners",
      "actor.nw.slaves",
      "actor.nw.neighbors"
    ],
    "institution_refs": [
      "institution.nw.potlatch"
    ],
    "internal_differences": [
      "西北海岸各群体/地域/阶层差异大",
      "平民/匠人/渔猎者等；语言/习俗/信仰并存"
    ],
    "conflicts": [
      "夸夸嘉/海达/齐姆申等",
      "西北海岸 vs 对手/竞争/后续（部分/后续）"
    ],
    "external_links": [],
    "succession_graph": [],
    "seat_refs": [
      "seat.north-america.northwest-coast"
    ],
    "currents_by_era": [],
    "sources": [
      {
        "label": "Franz Boas, Contributions to the Ethnology of the Kwakiutl (New York: Columbia University Press, 1925)",
        "note": ""
      },
      {
        "label": "Philip Drucker, The Northern and Central Nootkan Tribes (Washington, DC: Smithsonian Institution, 1951)",
        "note": ""
      },
      {
        "label": "Frederica de Laguna, Under Mount Saint Elias: The History and Culture of the Yakutat Tlingit (Washington, DC: Smithsonian Institution, 1972)",
        "note": ""
      },
      {
        "label": "Robert Bringhurst, A Story as Sharp as a Knife: The Classical Haida Mythtellers and Their World (Vancouver: Douglas & McIntyre, 1999)",
        "note": ""
      }
    ],
    "evidence": [
      {
        "id": "ev.nw.potlatch",
        "statement": "约 1700 沿海诸族/氏族/家户等；无统一王权。",
        "evidence_status": "attested",
        "source_refs": [
          "Boas 1925",
          "Drucker 1951",
          "Bringhurst 1999"
        ]
      },
      {
        "id": "ev.nw.whaling",
        "statement": "约 1700 捕鲸/鲑/雪松等；物质文化与口传。",
        "evidence_status": "attested",
        "source_refs": [
          "Drucker 1951",
          "de Laguna 1972",
          "Boas 1925"
        ]
      },
      {
        "id": "ev.nw.slavery",
        "statement": "约 1700 奴隶/战俘/劫掠等；规模与处境依氏族/家户差异大。",
        "evidence_status": "attested",
        "source_refs": [
          "Drucker 1951",
          "de Laguna 1972"
        ]
      },
      {
        "id": "ev.nw.later",
        "statement": "1780s 欧洲毛皮贸易/俄/美等；约 1700 不写已发生。",
        "evidence_status": "attested",
        "source_refs": [
          "Bringhurst 1999",
          "Drucker 1951"
        ]
      }
    ],
    "disputes": [],
    "source_confidence": "medium",
    "recorded_by": [
      {
        "who": "上层/组织/文书等",
        "perspective": "以秩序/传统/正统等；被统治者多经他者/后世重构。",
        "note": "被统治者自述少。"
      },
      {
        "who": "后世研究（Boas 1925; Drucker 1951; de Laguna 1972; Bringhurst 1999）",
        "perspective": "从被统治者/比较重构入局时期；多外来/后世视角；不写“粗野/原始富人/单一文化等",
        "note": "口传/物质文化另需分别对待。"
      }
    ],
    "silences": [
      {
        "who": "平民/匠人/渔猎者等",
        "what": "劳役/贡赋/税等",
        "why": "上层/文书/口传等；被统治者多无自述；多经他者/后世重构。",
        "evidence_status": "inferred",
        "recorded_by": [
          "上层/文书/口传/考古",
          "农村史/社会史/性别史/研究"
        ],
        "perspective": "不能写成“田园/共同体/被动等；有逃/迁徙/起义等；不写“粗野/原始富人/单一文化等"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包把边缘群体经验标为复合/推断，不冒充确证。",
    "counterfactual_marks": [],
    "must_not_collapse": [
      "不把西北海岸/沿海诸族写成粗野/原始等；不把“原始富裕/丰裕”浪漫化。",
      "不把平民/匠人/渔猎者等；约 1700 不写 1780s 后已到。",
      "不把原住民治权/艺术复兴写成“被遗忘/消失等；不写“殖民=进步/文明使命/民族=单一等。"
    ],
    "key_debates": [
      "西北海岸秩序的性质/规模/争议（一手与二手差异）；不写“粗野/原始富人/单一文化等",
      "后续变化的起源/责任/叙事（不写“必然/唯一/本质”）"
    ],
    "sensitivity_notes": [
      "约 1700 不写 1780s 欧洲毛皮贸易/俄/美等；不写“粗野/原始/原始富人等。",
      "避免“殖民=进步/文明使命/原住民=被遗忘等；口传/物质文化另需分别对待；底层多复合/推断；各氏族/语言/政治差异大。"
    ],
    "avoid_list": [
      "粗野/原始/原始富人等",
      "酋长=国王/宴饮=挥霍/等级=族姓等",
      "殖民=进步/文明使命/原住民=被遗忘等",
      "1780s 后毛皮贸易/俄/美等",
      "平民/妇女/儿童等",
      "五百年静止/必然衰亡/欧洲中心/浪漫化"
    ],
    "notes": "W8 西北海岸（约 1700/E7/OZ-09-SR-09-05/B4）；夸夸嘉—海达—齐姆申—特林吉特—努查努尔特/酋长—氏族—贵族—平民—奴隶—武士/鲸—鲑—雪松—红木—板屋—图腾柱—宴饮—独木舟；1780s 后为后续；真实 event：event.nw.potlatch_1700（1701 年 tick 触发）；来源 W8 外部核验待办。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.nw.chiefs",
        "name": "酋长/氏族贵族/武士/演说者（约 1700）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-09-SR-09-05",
          "relation_instance_refs": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "identity": "酋长/氏族贵族/武士/演说者（约 1700）",
          "org": "酋长/氏族贵族/武士/演说者（约 1700）"
        },
        "resources": [
          "氏族/家户/酋长等"
        ],
        "organization": {
          "type": "酋长/氏族贵族/武士/演说者（约 1700）",
          "reach": "OZ-09",
          "note": "不写“粗野/原始富人/单一文化等"
        },
        "channels": [
          "酋长/氏族/家户等"
        ],
        "exit_options": [
          "其他氏族/婚姻/战争等"
        ],
        "venues": [
          "venue.nw.house"
        ],
        "demands": [
          "以宴饮/馈赠/债务等"
        ],
        "red_lines": [
          "不写“粗野/原始富人/单一文化等"
        ],
        "posture": "各氏族酋长/贵族/武士以宴饮等；无统一王权。",
        "alliances": [
          {
            "name": "同氏族/家户/酋长等"
          }
        ],
        "rivals": [
          {
            "name": "敌对氏族/酋长/贵族等"
          }
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.actor.chiefs",
            "statement": "约 1700 夸夸嘉/海达/齐姆申等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "notes": "不写“粗野/原始富人/单一文化等"
      },
      {
        "id": "actor.nw.commoners",
        "name": "平民/匠人/渔猎者等",
        "archetype": "producer",
        "position": {
          "region": "OZ-09-SR-09-05",
          "relation_instance_refs": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "identity": "平民/匠人/渔猎者等",
          "org": "平民/匠人/渔猎者等"
        },
        "resources": [
          "家户/劳力/渔场等"
        ],
        "organization": {
          "type": "平民/匠人/渔猎者等",
          "reach": "OZ-09",
          "note": "不写“粗野/原始富人/单一文化等"
        },
        "channels": [
          "家户/氏族/酋长等"
        ],
        "exit_options": [
          "其他家户/氏族/婚姻等"
        ],
        "venues": [
          "venue.nw.house"
        ],
        "demands": [
          "渔场/捕鲸/鲑等"
        ],
        "red_lines": [
          "不写“平民/妇女/儿童=单一铁板等"
        ],
        "posture": "平民/匠人/渔猎者等；以逃/迁徙/婚姻等。",
        "alliances": [
          {
            "name": "家户/氏族/酋长等"
          }
        ],
        "rivals": [
          {
            "name": "敌对氏族/酋长/掠奴者等"
          }
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.actor.commoners",
            "statement": "约 1700 平民/匠人/渔猎者等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "notes": "不写“粗野/原始富人/单一文化等"
      },
      {
        "id": "actor.nw.slaves",
        "name": "奴隶/战俘/被掠者（约 1700）",
        "archetype": "subordinated_excluded",
        "position": {
          "region": "OZ-09-SR-09-05",
          "relation_instance_refs": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "identity": "奴隶/战俘/被掠者（约 1700）",
          "org": "奴隶/战俘/被掠者（约 1700）"
        },
        "resources": [
          "人身/劳力/家户等"
        ],
        "organization": {
          "type": "奴隶/战俘/被掠者（约 1700）",
          "reach": "OZ-09",
          "note": "不写“粗野/原始富人/单一文化等"
        },
        "channels": [
          "战争/劫掠/贸易等"
        ],
        "exit_options": [
          "逃/被赎/婚姻等"
        ],
        "venues": [
          "venue.nw.house"
        ],
        "demands": [
          "人身/生存/家户等"
        ],
        "red_lines": [
          "不写“奴隶=天然/幸福/单一铁板等"
        ],
        "posture": "奴隶/战俘/被掠者被纳入氏族等；处境依氏族/主人/婚姻等。",
        "alliances": [
          {
            "name": "同奴隶/家户/被赎亲友等"
          }
        ],
        "rivals": [
          {
            "name": "掠奴者/敌对酋长/贵族等"
          }
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.actor.slaves",
            "statement": "约 1700 奴隶/战俘/劫掠等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "notes": "不写“粗野/原始富人/单一文化等"
      },
      {
        "id": "actor.nw.neighbors",
        "name": "邻族/邻村社/贸易伙伴/敌对酋长（约 1700）",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-09-SR-09-05",
          "relation_instance_refs": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "identity": "邻族/邻村社/贸易伙伴/敌对酋长（约 1700）",
          "org": "邻族/邻村社/贸易伙伴/敌对酋长（约 1700）"
        },
        "resources": [
          "贸易/馈赠/宴饮等"
        ],
        "organization": {
          "type": "邻族/邻村社/贸易伙伴/敌对酋长（约 1700）",
          "reach": "OZ-09",
          "note": "不写“粗野/原始富人/单一文化等"
        },
        "channels": [
          "贸易/宴饮/馈赠等"
        ],
        "exit_options": [
          "联盟/战争/迁移等"
        ],
        "venues": [
          "venue.nw.house"
        ],
        "demands": [
          "渔场/贸易/馈赠等"
        ],
        "red_lines": [
          "不写“原住民=单一文化/单一铁板/粗野等"
        ],
        "posture": "各氏族/邻族以贸易/宴饮等；无统一联盟/国家；1780s 后为后续。",
        "alliances": [
          {
            "name": "同族/氏族/婚姻盟友等"
          }
        ],
        "rivals": [
          {
            "name": "敌对酋长/贵族/掠奴者等"
          }
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.actor.neighbors",
            "statement": "约 1700 沿海诸族/邻族/贸易等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "notes": "不写“粗野/原始富人/单一文化等"
      }
    ],
    "relations": [
      {
        "id": "relation.nw.rank",
        "region_id": "OZ-09-SR-09-05",
        "sector": "社会—等级—亲属—宴饮",
        "type": "ranked_household",
        "fields": {
          "possession_control": "上层控制土地/资源/组织；被统治者仅有份地/家户/技艺",
          "labor_coercion_consent": "被统治者以劳役/贡赋/税等",
          "surplus_extraction": "劳役/贡赋/税等；上层受益，被统治者承担",
          "exchange_credit_redistribution": "贡赋/贸易/再分配等；上层/组织再分配",
          "membership_exit": "逃/迁徙/婚姻等；退出受限",
          "legitimation_opposition": "传统/首领/仪式等；被统治者以习俗/逃/起义等"
        },
        "terms": [
          "酋长/贵族/氏族以姓名等；换取家户/渔场/保护等",
          "平民/匠人/渔猎者等"
        ],
        "predominance": {
          "status": "dominant（约 1700）",
          "basis": "编年/档案/口传等；规模与条件有争议。"
        },
        "coexistence": "各氏族/村社酋长/贵族等；约 1700 不写 1780s 后已到。",
        "reversal_paths": [
          "1780s 毛皮贸易/俄/美等"
        ],
        "recent_changes": [
          "约 1700 宴饮/捕鲸/渔猎等"
        ],
        "settlement": {
          "summary": "约 1700 酋长/贵族/氏族—平民等；上层受益或争夺，被统治者承担劳力/宴饮摊派/被掠，以逃/迁徙/婚姻等。",
          "sources": [
            "Boas 1925",
            "Drucker 1951",
            "de Laguna 1972",
            "Bringhurst 1999"
          ]
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "不写“粗野/原始富人/单一文化等。"
      },
      {
        "id": "relation.nw.trade",
        "region_id": "OZ-09-SR-09-05",
        "sector": "贸易—宴饮—馈赠—战争—奴隶",
        "type": "gift_exchange",
        "fields": {
          "possession_control": "上层控制土地/资源/组织；被统治者仅有份地/家户/技艺",
          "labor_coercion_consent": "被统治者以劳役/贡赋/税等",
          "surplus_extraction": "劳役/贡赋/税等；上层受益，被统治者承担",
          "exchange_credit_redistribution": "贡赋/贸易/再分配等；上层/组织再分配",
          "membership_exit": "逃/迁徙/婚姻等；退出受限",
          "legitimation_opposition": "传统/首领/仪式等；被统治者以习俗/逃/起义等"
        },
        "terms": [
          "氏族/家户/邻族以贸易等；换取声望/位阶/婚姻等",
          "平民/匠人/渔猎者等"
        ],
        "predominance": {
          "status": "dominant（约 1700）",
          "basis": "编年/档案/口传等；规模与条件有争议。"
        },
        "coexistence": "各氏族/邻族以贸易/宴饮等；约 1700 不写 1780s 后已到。",
        "reversal_paths": [
          "1780s 毛皮贸易/俄/美等"
        ],
        "recent_changes": [
          "约 1700 宴饮/捕鲸/渔猎等"
        ],
        "settlement": {
          "summary": "约 1700 各氏族/邻族贸易/宴饮等，被统治者/邻族承担劳力/货物等。",
          "sources": [
            "Boas 1925",
            "Drucker 1951",
            "de Laguna 1972",
            "Bringhurst 1999"
          ]
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "不写“粗野/原始富人/单一文化等。"
      }
    ],
    "institutions": [
      {
        "id": "institution.nw.potlatch",
        "type": "氏族/家户—酋长/贵族等",
        "carrier": "沿海诸族酋长/氏族贵族/武士等",
        "rules": [
          "约 1700 各氏族/家户—酋长/贵族等；无统一王权",
          "平民/匠人/渔猎者等，以劳力/宴饮/赠礼等",
          "不写“粗野/原始富人/单一文化等；1780s 后为后续"
        ],
        "resources": [
          "氏族/家户—酋长/贵族等"
        ],
        "venue_refs": [
          "venue.nw.house"
        ],
        "creation_conditions": [
          "fact.nw.1700"
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.inst.potlatch",
            "statement": "氏族/家户—酋长/贵族等",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "战争/劫掠/奴隶等",
              "consequence": "西北海岸：上层/组织受益或争夺，被统治者承担劳役/贡赋/税等；后续变化。",
              "who_benefits": "酋长/氏族贵族/武士等",
              "who_bears": "平民/匠人/渔猎者等"
            }
          ],
          "co_optation": [
            {
              "trigger": "吸纳/合作/收编/奖励",
              "consequence": "平民/匠人/渔猎者等，自述少；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "平民/匠人/渔猎者等"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世叙事/正当化/误读",
              "consequence": "平民/匠人/渔猎者等，自述少；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "平民/匠人/渔猎者等"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/腐败/崩解/冲突",
              "consequence": "平民/匠人/渔猎者等，自述少；口传/物质文化另需分别对待。",
              "who_benefits": "统治者/精英/受益群体（部分）",
              "who_bears": "平民/匠人/渔猎者等"
            }
          ]
        },
        "notes": "不写“粗野/原始富人/单一文化等"
      }
    ],
    "venues": [
      {
        "id": "venue.nw.house",
        "name": "板屋/长屋/图腾柱等",
        "who_enters": [
          "夸夸嘉/海达/齐姆申等",
          "平民/匠人/渔猎者等"
        ],
        "procedure": [
          "宴饮/馈赠/债务等"
        ],
        "veto_points": [
          "对手/竞争/后续（部分）"
        ],
        "scope": "沿海诸族/各氏族/村社等",
        "records_leakage": {
          "records": "口传/考古/民族志等",
          "leakage": "平民/匠人/渔猎者等，自述少"
        },
        "active_when": [
          "fact.nw.1700"
        ],
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.venue.house",
            "statement": "板屋/长屋/图腾柱等",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "notes": "不写“粗野/原始富人/单一文化等"
      }
    ],
    "traditions": [
      {
        "id": "trad.nw.potlatch",
        "local_name": "Potlatch—Kinship—Rank（宴饮—亲属—位阶，约 1700）",
        "category": "custom",
        "provenance": {
          "period": "约 1700；1780s 后变化",
          "era_band": "B4",
          "year_start": 1700,
          "year_end": 1880,
          "region": "OZ-09",
          "note": ""
        },
        "texts": {
          "oral": [
            "氏族/家户/祖先等"
          ],
          "written": [
            "口传整理/民族志/博物馆等"
          ]
        },
        "symbols": [
          "板屋/图腾柱/面具等"
        ],
        "concepts": [
          "氏族/家户/酋长等"
        ],
        "carriers": [
          {
            "name": "酋长/氏族贵族/武士等"
          }
        ],
        "institutions": [
          {
            "name": "氏族/家户/酋长等"
          }
        ],
        "status": {
          "state": "活跃（约 1700）；1780s 后变化",
          "evidence": "口传/考古/民族志/研究。"
        },
        "reinterpretation_evidence": [
          "后世（民族志/博物馆/原住民口传/艺术复兴）对约 1700 宴饮/位阶/亲属的再解释：强调互惠等，或批评“粗野/原始富人/宴饮=挥霍等；1780s 后为后续。"
        ],
        "translation_chain": [],
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "linked_currents": [
          "current.nw.rank"
        ],
        "misreadings": [
          "不写“粗野/原始富人/原始挥霍等"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "约 1700 Potlatch—Kinship—Rank（宴饮—亲属—位阶，约 1700）（口传/文书/考古/研究）",
          "path": "沿海诸族—氏族/家户/酋长等",
          "seat_refs": [
            "seat.north-america.northwest-coast"
          ],
          "year_window": [
            1700,
            1880
          ]
        },
        "notes": "不写“粗野/原始富人/单一文化等"
      },
      {
        "id": "trad.nw.whaling",
        "local_name": "Whaling—Salmon—Cedar—Canoe（捕鲸—鲑—雪松—独木舟，约 1700）",
        "category": "custom",
        "provenance": {
          "period": "约 1700；1780s 后变化",
          "era_band": "B4",
          "year_start": 1700,
          "year_end": 1880,
          "region": "OZ-09",
          "note": ""
        },
        "texts": {
          "oral": [
            "捕鲸/鲑/渔猎等"
          ],
          "written": [
            "民族志/考古/博物馆/研究"
          ]
        },
        "symbols": [
          "鲸/鲑/雪松等"
        ],
        "concepts": [
          "捕鲸/鲑/渔猎等"
        ],
        "carriers": [
          {
            "name": "酋长/贵族/武士等"
          }
        ],
        "institutions": [
          {
            "name": "氏族/家户/酋长等"
          }
        ],
        "status": {
          "state": "活跃（约 1700）；1780s 后变化",
          "evidence": "口传/考古/民族志/研究。"
        },
        "reinterpretation_evidence": [
          "后世（民族志/考古/博物馆/原住民口传/艺术复兴）对约 1700 捕鲸/鲑/雪松等，或批评“粗野/原始/没有历史等；1780s 后为后续。"
        ],
        "translation_chain": [],
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "linked_currents": [
          "current.nw.rank"
        ],
        "misreadings": [
          "不写“粗野/原始/原始富人等"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "约 1700 Whaling—Salmon—Cedar—Canoe（捕鲸—鲑—雪松—独木舟，约 1700）（口传/文书/考古/研究）",
          "path": "沿海诸族/雪松林/捕鲸海域等",
          "seat_refs": [
            "seat.north-america.northwest-coast"
          ],
          "year_window": [
            1700,
            1880
          ]
        },
        "notes": "不写“粗野/原始富人/单一文化等"
      }
    ],
    "currents": [
      {
        "id": "current.nw.rank",
        "context": {
          "region": "OZ-09-SR-09-05",
          "era": "B4",
          "year": 1700,
          "band_id": "B4",
          "seat": "seat.north-america.northwest-coast",
          "society": "西北海岸各氏族/村社—酋长/贵族等"
        },
        "local_name": "Potlatch—Rank—Kinship（宴饮—位阶—亲属，约 1700）",
        "gloss": "约 1700 沿海诸族/氏族/家户等；1780s 毛皮贸易/俄/美等；不写“粗野/原始富人/单一文化等。",
        "claims": {
          "authority": "以氏族/家户/酋长等；不写“粗野/原始富人/酋长=国王”。",
          "obligation": "平民/匠人/渔猎者等；以家户/氏族/习俗等；抵抗/逃/迁徙等。",
          "wealth_labor": "鲑/鲸/雪松等；酋长/贵族/氏族等；不是“原始富裕/田园/原始共产主义等。",
          "family_gender": "氏族/家户/婚姻等；男性酋长/捕鲸者/演说者主导；妇女/奴隶多被排除/承担；不写“现代性别平等/母系社会=现代/女人主导等。",
          "sacred_ritual": "口传/祖先/图腾柱等；1820s 后传教士/基督信仰（后续）；不写“原始信仰/万物有灵=粗野/信仰本质等。",
          "membership": "夸夸嘉/海达/齐姆申等；不写“单一民族/单一文化/现代公民等。"
        },
        "derived_from": {
          "tradition_refs": [
            "trad.nw.potlatch",
            "trad.nw.whaling"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.nw.1700"
          ]
        },
        "linked_traditions": [
          "trad.nw.potlatch",
          "trad.nw.whaling"
        ],
        "interface_hooks": [],
        "carriers": [
          {
            "name": "酋长/氏族贵族/武士等"
          }
        ],
        "organizations": [
          {
            "name": "氏族/家户/酋长等"
          }
        ],
        "institutions": [
          {
            "name": "institution.nw.potlatch"
          }
        ],
        "channels": [
          {
            "name": "村社/家户/首领等"
          }
        ],
        "patrons": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "actions": [
          {
            "name": "劳役/贡赋/税等"
          }
        ],
        "texts_slogans": [
          "Potlatch—Rank—Kinship（宴饮—位阶—亲属，约 1700）"
        ],
        "stance_to": {
          "relation": "西北海岸各氏族/村社—酋长/贵族等",
          "goal": "约 1700 沿海诸族/氏族/家户等；1780s 毛皮贸易/俄/美等；不写“粗野",
          "policy": ""
        },
        "allies": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "opponents": [
          {
            "name": "对手/竞争/反抗者等；不写“粗野/原始富人/单一文化等"
          }
        ],
        "repression": [
          {
            "name": "劳役/贡赋/税等"
          }
        ],
        "co_optation": [
          {
            "name": "上层/中间人/合作者（部分/条件）"
          }
        ],
        "factions": [
          {
            "name": "西北海岸内部各派（部分）"
          }
        ],
        "recent_evidence": [
          {
            "id": "ev.north-america.northwest-coast.current.rank",
            "statement": "约 1700 沿海诸族/氏族/家户等；1780s 毛皮贸易/俄/美等；不写“粗野/原始富人/单一文化等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "appears_if": [
          "fact.nw.1700"
        ],
        "cannot_if": [],
        "status": {
          "state": "活跃（约 1700）；后续变化",
          "evidence": "文书/口传/考古/研究。"
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "西北海岸各氏族/村社—酋长/贵族等",
          "path": "西北海岸—氏族/家户/酋长等",
          "seat_refs": [
            "seat.north-america.northwest-coast"
          ],
          "year_window": [
            1700,
            1880
          ]
        },
        "notes": "不写“粗野/原始富人/单一文化等；后续为后续。"
      },
      {
        "id": "current.nw.seasonal",
        "context": {
          "region": "OZ-09-SR-09-05",
          "era": "B4",
          "year": 1700,
          "band_id": "B4",
          "seat": "seat.north-america.northwest-coast",
          "society": "西北海岸沿海诸族—渔猎/捕鲸/鲑等"
        },
        "local_name": "Whaling—Salmon—Cedar—Canoe（捕鲸—鲑—雪松—独木舟，约 1700）",
        "gloss": "约 1700 捕鲸/鲑/渔猎等；1780s 后（后续）；不写“粗野/原始/原始富人等。",
        "claims": {
          "authority": "以知识/技艺/季节等；不写“原始/粗野/田园等。",
          "obligation": "平民/匠人/渔猎者等；以家户/氏族/渔场等；抵抗/逃/迁徙等。",
          "wealth_labor": "鲸/鲑/雪松等；上层/武士/平民等；不是“原始富裕/田园/原始共产主义等。",
          "family_gender": "氏族/家户/季节等；男性酋长/捕鲸者/匠人主导；妇女/奴隶多被排除/承担；不写“现代性别平等/母系社会=现代/原始等。",
          "sacred_ritual": "捕鲸/鲑/雪松等；1820s 后传教士/基督信仰（后续）；不写“原始信仰/粗野/万物有灵等。",
          "membership": "夸夸嘉/海达/齐姆申等；不写“单一民族/单一文化/现代公民等。"
        },
        "derived_from": {
          "tradition_refs": [
            "trad.nw.potlatch",
            "trad.nw.whaling"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.nw.1700"
          ]
        },
        "linked_traditions": [
          "trad.nw.potlatch",
          "trad.nw.whaling"
        ],
        "interface_hooks": [],
        "carriers": [
          {
            "name": "酋长/贵族/武士等"
          }
        ],
        "organizations": [
          {
            "name": "氏族/家户/酋长等"
          }
        ],
        "institutions": [
          {
            "name": "institution.nw.potlatch"
          }
        ],
        "channels": [
          {
            "name": "村社/家户/首领等"
          }
        ],
        "patrons": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "actions": [
          {
            "name": "劳役/贡赋/税等"
          }
        ],
        "texts_slogans": [
          "Whaling—Salmon—Cedar—Canoe（捕鲸—鲑—雪松—独木舟，约 1700）"
        ],
        "stance_to": {
          "relation": "西北海岸沿海诸族—渔猎/捕鲸/鲑等",
          "goal": "约 1700 捕鲸/鲑/渔猎等；1780s 后（后续）；不写“粗野/原始/原始富",
          "policy": ""
        },
        "allies": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "opponents": [
          {
            "name": "对手/竞争/反抗者等；不写“粗野/原始富人/单一文化等"
          }
        ],
        "repression": [
          {
            "name": "劳役/贡赋/税等"
          }
        ],
        "co_optation": [
          {
            "name": "上层/中间人/合作者（部分/条件）"
          }
        ],
        "factions": [
          {
            "name": "西北海岸内部各派（部分）"
          }
        ],
        "recent_evidence": [
          {
            "id": "ev.north-america.northwest-coast.current.seasonal",
            "statement": "约 1700 捕鲸/鲑/渔猎等；1780s 后（后续）；不写“粗野/原始/原始富人等。",
            "evidence_status": "attested",
            "source_refs": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
            ]
          }
        ],
        "appears_if": [
          "fact.nw.whaling"
        ],
        "cannot_if": [],
        "status": {
          "state": "活跃（约 1700）；后续变化",
          "evidence": "文书/口传/考古/研究。"
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "西北海岸沿海诸族—渔猎/捕鲸/鲑等",
          "path": "沿海诸族/雪松林/捕鲸海域等",
          "seat_refs": [
            "seat.north-america.northwest-coast"
          ],
          "year_window": [
            1700,
            1880
          ]
        },
        "notes": "不写“粗野/原始/原始富人等；后续为后续。"
      }
    ],
    "currentCandidates": [],
    "programs": [
      {
        "program_id": "program.nw.potlatch",
        "emic_name": "Potlatch—Kinship—Rank—Whaling（宴饮—亲属—位阶—捕鲸，约 1700）",
        "gloss": "约 1700 沿海诸族/氏族/家户等；1780s 后（后续）；不写“粗野/原始富人/单一文化等。",
        "source_current_refs": [
          "current.nw.rank"
        ],
        "tradition_refs": [
          "trad.nw.potlatch",
          "trad.nw.whaling"
        ],
        "concept_refs": [
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "约 1700 沿海诸族/氏族/家户等；1780s 后（后续）；不写“粗野/原始富人/单一文化等。",
        "claims": [
          "以氏族/家户/酋长等",
          "以平民/匠人/渔猎者等",
          "以宴饮/贸易/联姻等"
        ],
        "goals": [
          {
            "claim": "约 1700 沿海诸族/氏族/酋长等",
            "priority": "核心",
            "note": "不写“粗野/原始富人/单一文化等"
          },
          {
            "claim": "平民/匠人/渔猎者等",
            "priority": "核心",
            "note": "不写“粗野/原始富人/单一文化等"
          }
        ],
        "means": [
          {
            "means": "氏族/家户/酋长等",
            "conditions": [
              "fact.nw.1700"
            ],
            "note": "W8 示意：不写固定数值。"
          },
          {
            "means": "平民/匠人/渔猎者等",
            "conditions": [
              "fact.nw.1700"
            ],
            "note": "W8 示意：不写固定数值。"
          }
        ],
        "timetable": {
          "order": [
            "约 1700 沿海诸族/氏族/家户等",
            "平民/匠人/渔猎者等"
          ],
          "horizon": "约 1700 起及后续；1780s 毛皮贸易/俄/美等",
          "note": "W8 示意：不写固定年代/数值；后续为后续。"
        },
        "supporters": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "bearers": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "organizations": [
          {
            "name": "西北海岸组织/家户/仪式/贸易"
          }
        ],
        "patrons": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "beneficiaries": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "burden_bearers": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "opponents": [
          {
            "name": "敌对氏族/酋长/贵族等"
          }
        ],
        "rivals": [
          {
            "name": "邻族/敌对酋长/掠奴者等"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "G": [
            "goal_cluster.nw.rank"
          ],
          "P": [
            "policy.nw.potlatch",
            "policy.nw.marriage_alliance"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.nw.1700"
          ],
          "cannot_if": [],
          "note": "约 1700 在行；后续为后续。"
        },
        "evidence_refs": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1700—",
          "era_band": "B4",
          "year_start": 1700,
          "year_end": 1750,
          "region": "OZ-09",
          "note": ""
        },
        "interface_hooks": [],
        "notes": "不写“粗野/原始富人/单一文化等；后续为后续。"
      },
      {
        "program_id": "program.nw.fur",
        "emic_name": "Maritime Fur Trade—Reserve—Sovereignty（海路毛皮贸易—保留地—原住民治权，1780s 后 后续条件）",
        "gloss": "1780s 欧洲毛皮贸易/俄/美等；沿海诸族/氏族/酋长等；不写“殖民=进步/文明使命/原住民=被遗忘等。",
        "source_current_refs": [
          "current.nw.rank",
          "current.nw.seasonal"
        ],
        "tradition_refs": [
          "trad.nw.potlatch",
          "trad.nw.whaling"
        ],
        "concept_refs": [
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1780s 欧洲毛皮贸易/俄/美等；沿海诸族/氏族/酋长等；不写“殖民=进步/文明使命/原住民=被遗忘等。",
        "claims": [
          "以 1780s 毛皮贸易/俄/美等",
          "以海獭皮/毛皮/疫病等",
          "原住民治权/艺术复兴（后续条件）"
        ],
        "goals": [
          {
            "claim": "1780s 毛皮贸易/俄/美等",
            "priority": "核心",
            "note": "不写“粗野/原始富人/单一文化等"
          },
          {
            "claim": "沿海诸族/平民/妇女等",
            "priority": "核心",
            "note": "不写“粗野/原始富人/单一文化等"
          }
        ],
        "means": [
          {
            "means": "1780s 毛皮贸易/俄/美等",
            "conditions": [
              "fact.nw.later"
            ],
            "note": "W8 示意：不写固定数值。"
          },
          {
            "means": "沿海诸族/逃/迁徙等",
            "conditions": [
              "fact.nw.later"
            ],
            "note": "W8 示意：不写固定数值。"
          }
        ],
        "timetable": {
          "order": [
            "Maritime Fur Trade—Reserve—Sovereignty（海路毛皮贸易—保留地—原住民治权，1780s 后 后续条件）"
          ],
          "horizon": "约 1700 起及后续；1780s 毛皮贸易/俄/美等",
          "note": "W8 示意：不写固定年代/数值；后续为后续。"
        },
        "supporters": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "bearers": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "organizations": [
          {
            "name": "西北海岸组织/家户/仪式/贸易"
          }
        ],
        "patrons": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "beneficiaries": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "burden_bearers": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "opponents": [
          {
            "name": "俄/美/加等"
          }
        ],
        "rivals": [
          {
            "name": "对手/竞争/后续（部分）"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.nw.rank",
            "relation.nw.trade"
          ],
          "G": [
            "goal_cluster.nw.rank"
          ],
          "P": [
            "policy.nw.potlatch",
            "policy.nw.marriage_alliance"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.nw.later"
          ],
          "cannot_if": [],
          "note": "约 1700 在行；后续为后续。"
        },
        "evidence_refs": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1700—",
          "era_band": "B4",
          "year_start": 1700,
          "year_end": 1750,
          "region": "OZ-09",
          "note": ""
        },
        "interface_hooks": [],
        "notes": "不写“殖民=进步/文明使命/原住民=被遗忘等；后续为后续。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.nw.rank",
        "seat_ref": "seat.north-america.northwest-coast",
        "statement": "约 1700 沿海诸族/氏族/家户等；1780s 后（后续条件）；不写“粗野/原始富人/单一文化等。",
        "genealogy": {
          "program_refs": [
            "program.nw.potlatch",
            "program.nw.fur"
          ],
          "current_refs": [
            "current.nw.rank",
            "current.nw.seasonal"
          ],
          "tradition_refs": [
            "trad.nw.potlatch",
            "trad.nw.whaling"
          ],
          "coalition_interests": [
            "夸夸嘉/海达/齐姆申等",
            "平民/匠人/渔猎者等"
          ],
          "dependencies": [
            "西北海岸组织/家户/仪式等"
          ],
          "external_pressures": [
            "内部抵抗/逃/迁徙等"
          ],
          "path_dependencies": [],
          "historical_commitments": []
        },
        "supporters": [
          {
            "name": "夸夸嘉/海达/齐姆申等"
          }
        ],
        "payers": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "opponents": [
          {
            "name": "反抗者/对手/后续（部分）；不写“粗野/原始富人/单一文化等"
          }
        ],
        "promise": "以氏族/家户/酋长等；以平民/匠人/渔猎者等；以家户/渔场/习俗等；不写“粗野/原始富人/单一文化等。",
        "criteria": [
          {
            "who": "夸夸嘉/海达/齐姆申等",
            "standard": "氏族/家户/宴饮等"
          },
          {
            "who": "平民/匠人/渔猎者等",
            "standard": "家户/渔场/习俗等"
          },
          {
            "criterion": "约 1700 沿海诸族/氏族/酋长等",
            "test": "fact.nw.1700",
            "note": "不写“粗野/原始富人/单一文化等。"
          },
          {
            "criterion": "平民/匠人/渔猎者等",
            "test": "fact.nw.whaling",
            "note": "1780s 后为后续；不写“必然衰亡”。"
          }
        ],
        "horizon": "约 1700 起及后续；1780s 毛皮贸易/俄/美等",
        "tensions": [
          "夸夸嘉/海达/齐姆申等"
        ],
        "test_state": "untested",
        "reinterpretation_options": [],
        "deviation_cost": {
          "note": ""
        },
        "evidence": [
          {
            "id": "ev.north-america.northwest-coast.goal",
            "statement": "约 1700 沿海诸族/氏族/家户等；1780s 后（后续条件）；不写“粗野/原始富人/单一文化等。",
            "evidence_status": "attested",
            "source_refs": [
              "Franz Boas, Contributions to the Ethnology of the Kwakiutl (New York: Columbia University Press, 1925)",
              "Philip Drucker, The Northern and Central Nootkan Tribes (Washington, DC: Smithsonian Institution, 1951)",
              "Frederica de Laguna, Under Mount Saint Elias: The History and Culture of the Yakutat Tlingit (Washington, DC: Smithsonian Institution, 1972)",
              "Robert Bringhurst, A Story as Sharp as a Knife: The Classical Haida Mythtellers and Their World (Vancouver: Douglas & McIntyre, 1999)"
            ]
          }
        ],
        "notes": "W8 单 claim 顶层形式；programs 非空；criteria 含结构化 test；不写“粗野/原始富人/单一文化等"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.nw.potlatch",
        "domain": "membership",
        "name": "宴饮/馈赠/联姻等，在行）",
        "proposed_by": "actor.nw.chiefs",
        "forum_requirements": [
          "venue.nw.house"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.nw.chiefs"
        ],
        "clauses": [
          "宴饮/馈赠/联姻等，在行）",
          "平民/匠人/渔猎者等；不写“粗野/原始富人/单一文化等"
        ],
        "payments": {
          "who_pays": [
            "平民/匠人/渔猎者等"
          ],
          "who_benefits": [
            "夸夸嘉/海达/齐姆申等"
          ],
          "unaccounted": [
            "平民/匠人/渔猎者等"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "宴饮/馈赠/联姻等，在行）"
          }
        ],
        "distortion_directions": [
          "战争/劫掠/逃等；被统治者负担加重。"
        ],
        "conditions": [
          "fact.nw.1700"
        ],
        "if_no_action": "若不维持宴饮/捕鲸/渔猎等，抵抗/战争/疫病等，被统治者负担加重。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序；不写“必然”。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "西北海岸比较",
            "outcome": "西北海岸；不写“粗野/原始富人/单一文化等",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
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
            1700,
            1880
          ],
          "facts": [
            "fact.nw.1700"
          ]
        },
        "execution": {
          "executor": "actor.nw.chiefs",
          "requires": [
            "fact.nw.1700"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "nw_food",
              "op": "add",
              "value": 2,
              "unit": "筐"
            }
          ],
          "distortion": {
            "if": "fact.nw.resist",
            "direction": "战争/劫掠/逃等；被统治者负担加重。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "夸夸嘉/海达/齐姆申等",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等"
              ],
              "text_concise": "西北海岸秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "西北海岸秩序受抵抗/后续影响：上层更依赖武力/税等；被统治者承担更重劳役/贡赋/兵役等。"
            }
          },
          "consequence": {
            "who_orders": "夸夸嘉/海达/齐姆申等",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "劳力/渔获/匠作等"
            ],
            "text_concise": "西北海岸秩序依赖被统治者负担。",
            "text_explicit": "西北海岸秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "在行模板（已由 clause.nw.potlatch 占用→alreadyInForce）；不写“粗野/原始富人/单一文化等。"
      },
      {
        "id": "policy.nw.marriage_alliance",
        "domain": "membership",
        "name": "联姻/氏族盟约—酋长/贵族嫁娶—宴饮等",
        "proposed_by": "actor.nw.chiefs",
        "forum_requirements": [
          "venue.nw.house"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.nw.chiefs"
        ],
        "clauses": [
          "联姻/氏族盟约—酋长/贵族嫁娶—宴饮等",
          "平民/匠人/渔猎者等；不写“粗野/原始富人/单一文化等"
        ],
        "payments": {
          "who_pays": [
            "平民/匠人/渔猎者等"
          ],
          "who_benefits": [
            "夸夸嘉/海达/齐姆申等"
          ],
          "unaccounted": [
            "平民/匠人/渔猎者等"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "联姻/氏族盟约—酋长/贵族嫁娶—宴饮等"
          }
        ],
        "distortion_directions": [
          "战争/劫掠/逃等；被统治者负担加重。"
        ],
        "conditions": [
          "fact.nw.1700"
        ],
        "if_no_action": "若不维持联姻/宴饮/馈赠等，抵抗/战争/疫病等，被统治者负担加重。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序；不写“必然”。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "西北海岸比较",
            "outcome": "西北海岸；不写“粗野/原始富人/单一文化等",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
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
            1700,
            1800
          ],
          "facts": [
            "fact.nw.1700"
          ]
        },
        "execution": {
          "executor": "actor.nw.chiefs",
          "requires": [
            "fact.nw.1700"
          ],
          "delayYears": 1,
          "durationYears": 6,
          "flows": [
            {
              "register": "nw_food",
              "op": "add",
              "value": 2,
              "unit": "筐"
            },
            {
              "register": "nw_blankets",
              "op": "add",
              "value": 1,
              "unit": "张"
            }
          ],
          "distortion": {
            "if": "fact.nw.resist",
            "direction": "战争/劫掠/逃等；被统治者负担加重。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "夸夸嘉/海达/齐姆申等",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等"
              ],
              "text_concise": "西北海岸秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "西北海岸秩序受抵抗/后续影响：上层更依赖武力/税等；被统治者承担更重劳役/贡赋/兵役等。"
            }
          },
          "consequence": {
            "who_orders": "夸夸嘉/海达/齐姆申等",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "劳力/渔获/匠作等"
            ],
            "text_concise": "西北海岸秩序依赖被统治者负担。",
            "text_explicit": "西北海岸秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "入口可议模板（约 1700 feasible）；executor actor.nw.chiefs；flows 与 registers 同名同单位（筐/张）；数值为 W8 示意。"
      },
      {
        "id": "policy.nw.fur_trade",
        "domain": "trade",
        "name": "欧洲毛皮贸易 1780s—俄—美—加—殖民/保留地—原住民治权/艺术复兴（后续条件性）",
        "proposed_by": "actor.nw.chiefs",
        "forum_requirements": [
          "venue.nw.house"
        ],
        "vetoes": [
          "对手/竞争/后续（部分）"
        ],
        "executors": [
          "actor.nw.chiefs"
        ],
        "clauses": [
          "欧洲毛皮贸易 1780s—俄—美—加—殖民/保留地—原住民治权/艺术复兴（后续条件性）",
          "平民/匠人/渔猎者等；不写“粗野/原始富人/单一文化等"
        ],
        "payments": {
          "who_pays": [
            "平民/匠人/渔猎者等"
          ],
          "who_benefits": [
            "夸夸嘉/海达/齐姆申等"
          ],
          "unaccounted": [
            "平民/匠人/渔猎者等"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "欧洲毛皮贸易 1780s—俄—美—加—殖民/保留地—原住民治权/艺术复兴（后续条件性）"
          }
        ],
        "distortion_directions": [
          "沿海诸族抵抗/逃/迁徙等；被统治者负担加重。"
        ],
        "conditions": [
          "fact.nw.later"
        ],
        "if_no_action": "若不维持毛皮贸易/殖民/保留地等，沿海诸族抵抗/主权/艺术复兴（后续）加剧，秩序改易。",
        "reversibility": "可逆/条件性：抵抗/后续可改易秩序；不写“必然”。",
        "variants": [],
        "cross_context_examples": [
          {
            "context": "西北海岸比较",
            "outcome": "西北海岸；不写“粗野/原始富人/单一文化等",
            "outcome_class": "conditional（比较）",
            "sources": [
              "Boas 1925",
              "Drucker 1951",
              "de Laguna 1972",
              "Bringhurst 1999"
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
            1780,
            1900
          ],
          "facts": [
            "fact.nw.later"
          ]
        },
        "execution": {
          "executor": "actor.nw.chiefs",
          "requires": [
            "fact.nw.later"
          ],
          "delayYears": 1,
          "durationYears": 6,
          "flows": [
            {
              "register": "nw_blankets",
              "op": "add",
              "value": 3,
              "unit": "张"
            }
          ],
          "distortion": {
            "if": "fact.nw.resist",
            "direction": "沿海诸族抵抗/逃/迁徙等；被统治者负担加重。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "夸夸嘉/海达/齐姆申等",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等"
              ],
              "text_concise": "西北海岸秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "西北海岸秩序受抵抗/后续影响：上层更依赖武力/税等；被统治者承担更重劳役/贡赋/兵役等。"
            }
          },
          "consequence": {
            "who_orders": "夸夸嘉/海达/齐姆申等",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "劳力/渔获/匠作等"
            ],
            "text_concise": "西北海岸秩序依赖被统治者负担。",
            "text_explicit": "西北海岸秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "后续条件模板（1780s 后；约 1700 不可行 conditions=false 如实 blocked）；不写“殖民=进步/文明使命/原住民=被遗忘等。"
      }
    ],
    "policies": [
      {
        "id": "clause.nw.potlatch",
        "clauseId": "clause.nw.potlatch",
        "policyRef": "policy.nw.potlatch",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1700,
        "proposedBy": "actor.nw.chiefs",
        "forum": "venue.nw.house",
        "executors": [
          "actor.nw.chiefs",
          "actor.nw.commoners"
        ],
        "payments": {
          "who_pays": [
            "平民/匠人/渔猎者等"
          ],
          "who_benefits": [
            "夸夸嘉/海达/齐姆申等"
          ],
          "unaccounted": [
            "平民/匠人/渔猎者等"
          ]
        },
        "delays": [
          {
            "years": 1,
            "note": "clause.nw.potlatch"
          }
        ],
        "distortion_directions": [
          "战争/劫掠/逃等；被统治者负担加重。"
        ],
        "program_refs": [
          "program.nw.potlatch"
        ],
        "consequence_refs": [
          "outcome.nw.rank_burden"
        ],
        "evidence_refs": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "execution": {
          "executor": "actor.nw.chiefs",
          "requires": [
            "fact.nw.1700"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "nw_food",
              "op": "add",
              "value": 2,
              "unit": "筐"
            }
          ],
          "distortion": {
            "if": "fact.nw.resist",
            "direction": "战争/劫掠/逃等；被统治者负担加重。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "夸夸嘉/海达/齐姆申等",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等"
              ],
              "text_concise": "西北海岸秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "西北海岸秩序受抵抗/后续影响：上层更依赖武力/税等；被统治者承担更重劳役/贡赋/兵役等。"
            }
          },
          "consequence": {
            "who_orders": "夸夸嘉/海达/齐姆申等",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "劳力/渔获/匠作等"
            ],
            "text_concise": "西北海岸秩序依赖被统治者负担。",
            "text_explicit": "西北海岸秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "notes": "在行条款（约 1700）；入口可议模板另设 policy.nw.marriage_alliance。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.nw.tribute",
        "obligationId": "obligation.nw.tribute",
        "instance": "relation.nw.rank",
        "type": "tax_corvee",
        "terms": "平民/匠人/渔猎者等；换取家户/渔场/习俗等。",
        "status": "active",
        "addedYear": 1700,
        "execution": {
          "executor": "actor.nw.commoners",
          "requires": [
            "fact.nw.1700"
          ],
          "delayYears": 0,
          "durationYears": 6,
          "flows": [
            {
              "register": "nw_food",
              "op": "add",
              "value": 1,
              "unit": "筐"
            }
          ],
          "distortion": {
            "if": "fact.nw.resist",
            "direction": "抵抗/逃/迁徙等；被统治者承担更重劳役/贡赋/税等。",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": "夸夸嘉/海达/齐姆申等",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等"
              ],
              "text_concise": "西北海岸秩序受抵抗影响，被统治者负担加重。",
              "text_explicit": "西北海岸秩序受抵抗/后续影响：上层更依赖武力/税等；被统治者承担更重劳役/贡赋/兵役等。"
            }
          },
          "consequence": {
            "who_orders": "夸夸嘉/海达/齐姆申等",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "劳力/渔获/匠作等"
            ],
            "text_concise": "西北海岸秩序依赖被统治者负担。",
            "text_explicit": "西北海岸秩序建立，被统治者承担劳役/贡赋/税/兵役；后续为后续。"
          },
          "note": "W8 示意：数值为示意，非史实统计。"
        },
        "consequence_refs": [
          "outcome.nw.rank_burden"
        ],
        "evidence_refs": [
          "Franz Boas, Contributions to the Ethnology of the Kwakiutl (New York: Columbia University Press, 1925)",
          "Philip Drucker, The Northern and Central Nootkan Tribes (Washington, DC: Smithsonian Institution, 1951)",
          "Frederica de Laguna, Under Mount Saint Elias: The History and Culture of the Yakutat Tlingit (Washington, DC: Smithsonian Institution, 1972)",
          "Robert Bringhurst, A Story as Sharp as a Knife: The Classical Haida Mythtellers and Their World (Vancouver: Douglas & McIntyre, 1999)"
        ],
        "notes": "在行义务（约 1700）；flows 与 registers.nw_food 同名同单位（筐）；数值示意。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.nw.rank_burden",
        "who_orders": [
          "夸夸嘉/海达/齐姆申等"
        ],
        "who_executes": [
          "酋长/氏族贵族/武士等"
        ],
        "who_bears": [
          "平民/匠人/渔猎者等"
        ],
        "harms": [
          "劳力/渔获/匠作等",
          "1780s 毛皮贸易/俄/美等"
        ],
        "magnitude": {
          "basis": "编年/档案/口传等；估计/有争议；不写固定数值。",
          "note": "不写固定数值；估计/有争议（W9 校准口径）。"
        },
        "distribution": "夸夸嘉/海达/齐姆申等；平民/匠人/渔猎者等，并以逃/迁徙/起义等。",
        "text_concise": "酋长/贵族的宴饮/位阶等；他们承担劳力/渔获/匠作等。",
        "text_explicit": "约 1700 沿海诸族/氏族/家户等；平民/捕鲸者/妇女等，并以逃/婚姻/请愿等；1780s 后（后续）改变此格局。",
        "mechanism_effects": [
          "modify_relation_field",
          "change_register"
        ],
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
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
        "notes": "不写“粗野/原始富人/单一文化等；后续为后续。"
      }
    ],
    "facts": [
      {
        "id": "fact.nw.1700",
        "region_id": "OZ-09",
        "domain": "政治—氏族—酋长—宴饮",
        "aspect": "合",
        "statement": "约 1700 沿海诸族/氏族/家户等；不写“粗野/原始富人/单一文化等；1780s 后（后续）。",
        "evidence": "约 1700 口传/考古/民族志/研究（Boas 1925; Drucker 1951; de Laguna 1972; Bringhurst 1999）。",
        "carrier": [
          {
            "name": "西北海岸各群体"
          }
        ],
        "constraint": "不写“粗野/原始富人/单一文化等；约 1700 不写 1780s 后已到。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1700,
        "valid_to": 1880,
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "约 1700 初起；不写固定人口/财富/奴隶数。"
      },
      {
        "id": "fact.nw.whaling",
        "region_id": "OZ-09",
        "domain": "经济—捕鲸—鲑—雪松—独木舟",
        "aspect": "器",
        "statement": "约 1700 捕鲸/鲑/渔猎等；不写“原始/粗野/原始富人等；1780s 后（后续）。",
        "evidence": "约 1700 口传/考古/民族志/研究（Drucker 1951; de Laguna 1972; Boas 1925）。",
        "carrier": [
          {
            "name": "西北海岸各群体"
          }
        ],
        "constraint": "不写“原始/粗野/原始富人等；后续为后续。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1700,
        "valid_to": 1880,
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "约 1700 初起；不写固定数值。"
      },
      {
        "id": "fact.nw.resist",
        "region_id": "OZ-09",
        "domain": "社会—抵抗—逃—迁徙—战争",
        "aspect": "合",
        "statement": "平民/匠人/渔猎者等；约 1700 初起未发。",
        "evidence": "逃/迁徙/婚姻等。",
        "carrier": [
          {
            "name": "平民/匠人/渔猎者等"
          }
        ],
        "constraint": "不写“平民/奴隶=单一铁板/被动等；不写“必然衰亡”。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1700,
        "valid_to": 1880,
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "约 1700 未发；resistance 条件为后续/压力点。"
      },
      {
        "id": "fact.nw.later",
        "region_id": "OZ-09",
        "domain": "政治—毛皮贸易—俄—美—加—保留地—主权—艺术复兴",
        "aspect": "合",
        "statement": "1780s 欧洲毛皮贸易/俄/美等；约 1700 不发生、不生成。",
        "evidence": "1780s 后毛皮贸易/俄/美等。",
        "carrier": [
          {
            "name": "沿海诸族/氏族/酋长等"
          }
        ],
        "constraint": "不写“殖民=进步/文明使命/原住民=被遗忘等；后续为后续。",
        "trend": {
          "direction": "stable",
          "evidence": "入局状态；后续变化。"
        },
        "valid_from": 1780,
        "valid_to": 1960,
        "sources": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ],
        "notes": "后续条件性；约 1700 不生成。"
      }
    ],
    "registers": [
      {
        "region": "OZ-09",
        "register": "nw_food",
        "value": 100,
        "unit": "筐",
        "year": 1700,
        "basis": "W8 模拟初始量（示意，非史实统计）",
        "note": "仅作 flow/条款模拟的领域量；不代表真实统计。"
      },
      {
        "region": "OZ-09",
        "register": "nw_blankets",
        "value": 0,
        "unit": "张",
        "year": 1700,
        "basis": "W8 模拟初始量（示意，非史实统计）",
        "note": "仅作 flow/条款模拟的领域量；不代表真实统计。"
      }
    ],
    "flows": [
      {
        "region": "OZ-09",
        "id": "flow.nw.food",
        "register": "nw_food",
        "op": "add",
        "value": 2,
        "unit": "筐",
        "requires": [
          "fact.nw.1700"
        ],
        "startYear": 1700,
        "endYear": 1880,
        "note": "W8 规则试点年度 flow 示意流量（非史实统计；仅让 F 年度 flow 真跑；W8 校准）",
        "evidence_refs": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ]
      }
    ],
    "conditions": {
      "fact.nw.1700": true,
      "fact.nw.whaling": true,
      "fact.nw.resist": false,
      "fact.nw.later": false,
      "nw_1700_order": true
    },
    "ruleConfig": {},
    "events": [
      {
        "id": "event.nw.potlatch_1700",
        "name": "宴饮、婚姻与捕鲸季节的安排",
        "summary": "约 1700 沿海诸族：酋长/贵族/氏族等；平民/匠人/渔猎者等。",
        "trigger": {
          "appears_if": [
            "nw_1700_order"
          ],
          "windowYears": 1,
          "once": true,
          "severity": "major",
          "ignorable": true,
          "precursor": [
            "约 1700 沿海诸族/氏族/家户等"
          ]
        },
        "options": [
          {
            "id": "hold_potlatch",
            "label": "举行宴饮—馈赠/债务/联姻—以氏族等",
            "executor": "actor.nw.chiefs",
            "conditions": [
              "nw_1700_order"
            ],
            "effects": [
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-09",
                  "register": "nw_food",
                  "op": "add",
                  "value": 8,
                  "unit": "筐"
                }
              },
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-09",
                  "register": "nw_blankets",
                  "op": "add",
                  "value": 1,
                  "unit": "张"
                }
              }
            ],
            "H": {
              "who_orders": "酋长/氏族贵族/武士/演说者",
              "who_executes": "酋长/氏族贵族/武士等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等",
                "战争/劫掠/疫病/1780s 后（后续）"
              ],
              "text_concise": "举行宴饮/馈赠/债务等；平民/匠人/渔猎者等。",
              "text_explicit": "约 1700 沿海诸族/氏族/家户等；上层获得位阶/声望/宴饮等；平民/匠人/渔猎者等；1780s 后（后续条件）。",
              "mechanism_effects": [
                "change_register",
                "change_register"
              ],
              "evidence_refs": [
                "Boas 1925",
                "Drucker 1951",
                "de Laguna 1972"
              ]
            }
          },
          {
            "id": "feast_redistribution",
            "label": "村社/家户共食—分担捕鲸/渔猎/匠作—限制宴饮摊派与债务",
            "executor": "actor.nw.commoners",
            "conditions": [
              "nw_1700_order"
            ],
            "effects": [
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-09",
                  "register": "nw_food",
                  "op": "add",
                  "value": 3,
                  "unit": "筐"
                }
              },
              {
                "hook": "set_flag",
                "params": {
                  "key": "nw.event.feast",
                  "value": true
                }
              }
            ],
            "H": {
              "who_orders": "酋长/氏族贵族/武士等",
              "who_executes": "氏族/家户/平民等",
              "who_bears": [
                "平民/匠人/渔猎者等"
              ],
              "harms": [
                "劳力/渔获/匠作等",
                "酋长/贵族让步有限/条件"
              ],
              "text_concise": "村社/家户共食—分担捕鲸/渔猎等；平民/妇女/儿童等。",
              "text_explicit": "约 1700 沿海诸族/氏族/家户等；上层/被统治者获得家户/渔场等；被统治者承担劳力/渔获/赠礼（减轻有限/条件）；1780s 后（后续条件）。",
              "mechanism_effects": [
                "change_register",
                "set_flag"
              ],
              "evidence_refs": [
                "Drucker 1951",
                "de Laguna 1972"
              ]
            }
          }
        ],
        "defaultOutcome": {
          "effects": [
            {
              "hook": "set_flag",
              "params": {
                "key": "nw.event.deferred",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "酋长/氏族贵族/武士/演说者",
            "who_executes": "酋长/氏族贵族/武士等",
            "who_bears": [
              "平民/匠人/渔猎者等"
            ],
            "harms": [
              "宴饮/联姻/继承等",
              "战争/劫掠/疫病/1780s 后（后续）"
            ],
            "text_concise": "宴饮、婚姻与捕鲸季节安排悬置；平民/匠人/渔猎者等。",
            "text_explicit": "约 1700 沿海诸族的宴饮/馈赠/债务等；上层继续争夺位阶/声望/宴饮等；平民/匠人/渔猎者等；1780s 后（后续条件）。",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Boas 1925",
              "Drucker 1951"
            ]
          }
        },
        "evidence_refs": [
          "Boas 1925",
          "Drucker 1951",
          "de Laguna 1972",
          "Bringhurst 1999"
        ]
      }
    ]
  }
};

export default SEAT_PACK;
