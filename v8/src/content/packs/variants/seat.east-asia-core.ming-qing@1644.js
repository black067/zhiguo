// W10 变体（1644）；只删/并描述与重复，字段/规则/数值/来源保留。
export const SEAT_VARIANT = {
  "seat": {
    "id": "seat.east-asia-core.ming-qing",
    "dossier_ref": "dossier.east-asia-core.ming-qing.1644",
    "area_era_ref": "OZ-01-B4",
    "start_year": 1644,
    "entry_year": 1644,
    "entry_period": "E7",
    "arena": {
      "forums": [
        {
          "id": "venue.mq.beijing",
          "name": "北京（紫禁城、朝堂）与山海关。",
          "note": "北京与山海关是1644年决定政局的两个关键地点。"
        }
      ],
      "vetoes": [
        {
          "who": "崇祯帝与明朝官僚、士绅（1644年）。",
          "note": "受困于财政和军事的朝廷。"
        },
        {
          "who": "李自成与继业者大顺军（1644年）。",
          "note": "初建的农民政权。"
        }
      ]
    },
    "ruling_coalition": [
      {
        "name": "崇祯帝与明朝官僚、士绅。",
        "role": "崇祯帝在北京依靠内阁、六部。"
      },
      {
        "name": "多尔衮",
        "role": "多尔衮在皇太极死后以摄政王身份统领满洲八旗与降附的汉军。"
      }
    ],
    "initial_goal_cluster_refs": [
      "goal.mq.order"
    ],
    "initial_current_refs": [
      "current.mq.ming-order",
      "current.mq.order"
    ],
    "in_force_policies": [
      "clause.mq.sanxiang"
    ],
    "actor_refs": [
      "actor.mq.ming",
      "actor.mq.qing",
      "actor.mq.shun",
      "actor.mq.people"
    ],
    "entry_card": {
      "who_rules": "1644年（甲申）崇祯帝与明朝官僚仍在北京，但陕西、河南战乱多年，大顺军在西安建政后分路东进。四月李自成攻克北京，崇祯自尽，明朝中央瓦解。吴三桂据山海关，多尔衮率清军自沈阳南下，南方的福王朱由崧在南京被拥立监国，史可法等主持江北防务。",
      "promise": "各方都许下恢复秩序的承诺：明廷以加派和守御维持京师，大顺以追赃助饷、均田免赋吸引农民，清军以替明复仇、为崇祯发丧、招降明官、革除三饷相号召，南明以正朔和守节维系江南士绅。这些承诺都受军饷、粮饷与忠诚的检验。",
      "who_waits_for_failure": "等待局势生变的包括：吴三桂等边镇将领等待各方的价码与自身安全。南明官僚与江南士绅等待北方消息以决定拥立谁。山东、河南的士绅和地方武装观望谁胜。",
      "debts": [
        "明廷对编户与士绅欠下欠饷。",
        "大顺对农民承诺均田免赋。",
        "清军对降官、降将承诺官爵。",
        "南明对江南士绅与民户承诺正朔。"
      ],
      "bottlenecks": [
        {
          "fact": "fact.mq.ming",
          "note": "明廷困于辽饷剿饷加派与欠饷。"
        },
        {
          "fact": "fact.mq.shun",
          "note": "大顺军入京后追赃助饷。"
        },
        {
          "fact": "fact.mq.qing",
          "note": "清军入关需吴三桂等边镇配合。"
        },
        {
          "fact": "fact.mq.nanming",
          "note": "南京弘光朝拥立福王。"
        }
      ],
      "undercurrents": [
        "明朝军事财政依赖辽饷、剿饷。",
        "大顺军的追赃助饷把明朝官僚士绅推向对立面。",
        "清军入关后依仗八旗与降将。",
        "南明福王。"
      ],
      "paths": [
        "大顺入北京—追赃助饷—吴三桂降清—山海关之战—清军入关。",
        "清军为崇祯发丧。",
        "南明弘光朝在南京建立—江北四镇与党争—条件性抵抗。"
      ],
      "regions": [
        "OZ-01",
        "OZ-01-B4"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": {
      "start_year": 1644,
      "end_year": 1912,
      "label": "明清：甲申之变与清军入关（1644—1912）。",
      "note": "变体从1644年甲申之变写起。"
    },
    "visibility": {
      "default": "court",
      "note": "以北明廷、大顺。"
    },
    "composite_note": "以1644年甲申之际的明、清、大顺。",
    "evidence": [
      {
        "id": "ev.east-asia-core.ming-qing.1644",
        "statement": "1644年明清",
        "evidence_status": "debated",
        "source_refs": [
          "《明史》《清实录》《国榷》《甲申传信录》",
          "顾诚《南明史》",
          "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.east-asia-core.ming-qing.1644",
        "question": "1644年甲申之变应如何评价。",
        "positions": "清初官方强调为明复仇与顺治正统。",
        "note": "本变体把1644年写成多方力量与士绅。"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "以1644年甲申之际的明、清、大顺。",
      "composite_part": "农民、市民。"
    },
    "source_confidence": "medium",
    "notes": "W10 多年入局变体（1644）。"
  },
  "dossier": {
    "id": "dossier.east-asia-core.ming-qing.1644",
    "names": {
      "endonym": "大明（1644年甲申，北京陷落。",
      "exonyms": [
        "明朝、清国、大顺、南明弘光朝。",
        "《明史》《清实录》《南明史》。"
      ],
      "period": "1368—1912年（本变体取1644年甲申之变。"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "以1644年甲申之际的明、清、大顺。",
      "composite_part": "农民、市民。"
    },
    "real_name_status": "attested",
    "composite_provenance": "依据《明史》《清实录》《国榷》《明季北略》等传世文献。",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "崇祯、李自成、多尔衮、顺治。",
    "region_refs": [
      "OZ-01",
      "SR-01-01",
      "SR-01-02"
    ],
    "production_facts": [
      "fact.mq.ming",
      "fact.mq.shun",
      "fact.mq.qing",
      "fact.mq.nanming",
      "fact.mq.hanman",
      "fact.mq.kangqian"
    ],
    "relation_instances": [
      "relation.mq.fiscal",
      "relation.mq.war"
    ],
    "tradition_refs": [
      "tradition.mq.mingli",
      "tradition.mq.huayi"
    ],
    "actor_refs": [
      "actor.mq.ming",
      "actor.mq.qing",
      "actor.mq.shun",
      "actor.mq.people"
    ],
    "institution_refs": [
      "institution.mq.ming-state"
    ],
    "internal_differences": [
      {
        "cleavage": "明廷与士绅、农民之间。",
        "note": "明廷靠加派维持军饷。",
        "evidence": "《明史·食货志》《明季北略》。"
      },
      {
        "cleavage": "大顺与明官士绅之间。",
        "note": "大顺以追赃助饷取得白银。",
        "evidence": "《甲申传信录》《明季北略》。"
      },
      {
        "cleavage": "八旗贵族。",
        "note": "清军入关依靠八旗与降将。",
        "evidence": "《清实录》；Wakeman, The Great Enterprise。"
      },
      {
        "cleavage": "南明朝堂内部。",
        "note": "福王、潞王之争与马士英。",
        "evidence": "《南明史》《明史》。"
      }
    ],
    "conflicts": [
      {
        "id": "conflict.east-asia-core.ming-qing.1644",
        "when": "1644年正月至五月之后。",
        "between": "崇祯朝廷、李自成大顺军。",
        "issue": "明朝中央崩解后北方与江南的统治权归属。",
        "outcome": "清军入北京并建立统治。",
        "evidence_status": "debated",
        "note": "各方记载立场不同。"
      }
    ],
    "external_links": [
      {
        "ref": "NET-01",
        "name": "北京—山海关—盛京—南京。",
        "note": "山海关控制辽东与华北的通道。"
      }
    ],
    "succession_graph": [
      {
        "from": "明朝崇祯朝与辽东战局（1644年以前）。",
        "to": "清军入关与南明。",
        "year": 1644,
        "type": "易代与多方竞争",
        "note": "1644年北京易手是转折，剃发。",
        "condition": "走向取决于八旗与降将的合作。"
      }
    ],
    "seat_refs": [
      "seat.east-asia-core.ming-qing"
    ],
    "currents_by_era": [
      {
        "era": "B4/E7（1644入局）",
        "current_ref": "current.mq.ming-order",
        "note": "明末君臣秩序与士绅守节。"
      },
      {
        "era": "B4/E7（1644入局）",
        "current_ref": "current.mq.order",
        "note": "易代之际的安民招抚与抵抗秩序。"
      }
    ],
    "sources": [
      {
        "label": "《明史》《清实录》《国榷》《甲申传信录》",
        "type": "primary",
        "note": "明清官修史书、编年史与明末清初笔记，成书于不同立场，战事与人物评价需对照阅读。"
      },
      {
        "label": "顾诚《南明史》",
        "type": "secondary",
        "note": "系统研究南明弘光朝及抗清力量的兴衰，强调财政、军事与党争，对传统史观有修正。"
      },
      {
        "label": "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)",
        "type": "secondary",
        "note": "研究清军入关与顺治朝秩序重建，讨论满汉关系、军事与治理；其解释与其他学者有分歧。"
      },
      {
        "label": "计六奇《明季北略》与地方志、清初档案",
        "type": "secondary",
        "note": "记明末农民战争与北京陷落见闻，记事有传闻色彩，需与官书对校。"
      }
    ],
    "evidence": [
      {
        "id": "ev.dossier.east-asia-core.ming-qing.1644",
        "statement": "依据《明史》《清实录》《国榷》《明季北略》等传世文献。",
        "evidence_status": "debated",
        "source_refs": [
          "《明史》《清实录》《国榷》《甲申传信录》",
          "顾诚《南明史》",
          "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.dossier.east-asia-core.ming-qing.1644",
        "question": "1644年甲申之变应如何评价。",
        "positions": "清初官方强调为明复仇与顺治正统。",
        "note": "本变体把1644年写成多方力量与士绅。"
      }
    ],
    "source_confidence": "medium",
    "recorded_by": [
      {
        "who": "《明史》《清实录》《国榷》《明季北略》的编纂者与清初史臣；地方志作者、明遗民与南明士人；顾诚、Wakeman 等现代研究者。",
        "perspective": "清初官修史书多从清朝正统立场叙述入关与招抚；南明和遗民文献强调忠义与正朔；现代研究从财政、军事与社会史角度提出不同分析。"
      }
    ],
    "silences": [
      {
        "who": "北方农民、城市平民、军夫、工匠。",
        "what": "他们如何看待加派、追赃。",
        "why": "这些人群多数不识字或未进入公私记载。",
        "evidence_status": "inferred",
        "recorded_by": [
          "《明史》《清实录》《国榷》《甲申传信录》",
          "现代研究"
        ],
        "perspective": "史料与后世研究视角。"
      }
    ],
    "silences_note": "涉及农民、平民。",
    "counterfactual_marks": [
      {
        "mark": "如果吴三桂不引清军入关。",
        "status": "counterfactual"
      }
    ],
    "must_not_collapse": [
      "不能把1644年写成清已统一全国、南明已亡或康乾、1840年已到。南明弘光朝、大顺与地方武装仍然存在。",
      "不能把清军入关写成单纯解放或单纯屠杀，也不能把满汉关系写成固定不变的民族本质。合作、抵抗与利用并存。",
      "不能把李自成和农民起义写成单纯“流寇”或完美英雄，追赃助饷与均田免赋承诺彼此矛盾。",
      "不能忽略农民、市民、工匠、军夫与妇女儿童在战乱、加派与掳掠中的承担与选择。"
    ],
    "key_debates": [
      {
        "debate": "明末三饷加派与财政危机对明朝崩溃的作用。",
        "positions": "传统史书强调加派害民与崇祯失德。现代研究更重视财政结构、白银流通、辽东军费与官僚体系的失效，解释各有侧重。"
      },
      {
        "debate": "吴三桂引清军入关的动机与评价。",
        "positions": "有“冲冠一怒为红颜”的传说，也有研究强调其自身安全、家产与边镇处境。史料与解释存在分歧。"
      },
      {
        "debate": "清军入关的性质：征服、复仇还是秩序重建。",
        "positions": "清方宣称替明复仇安民，部分学者强调军事征服与暴力，Wakeman 等则讨论清廷的治理调适与满汉合作。"
      },
      {
        "debate": "南明弘光朝的评价与党争。",
        "positions": "传统多批评其腐朽内斗，顾诚等研究重视其财政与军事结构。关于福王、马士英与史可法责任有争议。"
      }
    ],
    "sensitivity_notes": [
      "1644年兵额、粮饷、加派。",
      "战乱",
      "清代官方叙事与南明。"
    ],
    "avoid_list": [
      "不能把1644年写成“康乾已到/1840已到/1911已到/清朝已统一全国/剃发已推行”。",
      "不能把清军写成单纯的掠夺者或单纯的解放者。",
      "不能以僵化的民族或道德本质解释满汉关系与士绅选择。"
    ],
    "notes": "W10 变体（1644）；篇幅 4–9k 汉字。"
  },
  "objects": {
    "conditions": {
      "fact.mq.ming": true,
      "fact.mq.shun": true,
      "fact.mq.qing": true,
      "fact.mq.nanming": true,
      "fact.mq.hanman": false,
      "fact.mq.kangqian": false
    },
    "actors": [
      {
        "id": "actor.mq.ming",
        "name": "崇祯帝与明朝官僚、士绅（1644年）。",
        "archetype": [
          "ruling_coalition"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "identity": "明朝末代皇帝朱由检与内阁。",
          "org": "明廷内阁、六部、都察院。"
        },
        "resources": [
          "田赋、加派与漕粮的征收权",
          "科举功名与士绅网络",
          "京师与北方卫所、边军"
        ],
        "organization": {
          "type": "明廷内阁、六部、都察院、宦官衙门与地方州县，依靠科举士绅和卫所军队。",
          "reach": "北京、北方行省与江南财赋区。",
          "note": "明廷以加派和守御求存。"
        },
        "channels": [
          {
            "name": "内阁票拟与六部执行。"
          },
          {
            "name": "督抚与总兵。"
          },
          {
            "name": "乡绅、宗族与书院。"
          }
        ],
        "exit_options": [
          "开城降附、南迁或守节殉难。"
        ],
        "venues": [
          "venue.mq.beijing"
        ],
        "demands": [
          "士绅与民户按额完粮完赋。",
          "官员效忠朝廷并捐输助饷。",
          "军队守御京师与边防。"
        ],
        "red_lines": [
          "不能容忍降附“流寇”。"
        ],
        "posture": "受困于财政和军事的朝廷，试图以招抚、守御和加派维持局面。",
        "alliances": [
          {
            "name": "部分江南士绅。"
          },
          {
            "name": "愿随明廷抵抗的官员。"
          }
        ],
        "rivals": [
          {
            "name": "大顺军"
          },
          {
            "name": "清军"
          },
          {
            "name": "割据的武将。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.mq.ming.1644",
            "statement": "崇祯帝与明朝官僚、士绅（1644年）。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ]
      },
      {
        "id": "actor.mq.qing",
        "name": "多尔衮、顺治帝与满洲八旗、汉军降将（1644年）。",
        "archetype": [
          "intermediary_executor"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "identity": "清国摄政王多尔衮与年幼的顺治帝。",
          "org": "盛京的清国朝廷。"
        },
        "resources": [
          "八旗骑兵与火器",
          "降将吴三桂、尚可喜、耿仲明等的兵众",
          "盛京的粮饷与辽东的畜牧"
        ],
        "organization": {
          "type": "盛京的清国朝廷、八旗固山与牛录，入关后以北京为都并设六部。",
          "reach": "辽东、山海关与北京。",
          "note": "清军以入关安民和招降明官为号召。"
        },
        "channels": [
          {
            "name": "摄政王与八旗旗主议事。"
          },
          {
            "name": "招抚使与降官。"
          },
          {
            "name": "驿站与军事动员。"
          }
        ],
        "exit_options": [
          "退回辽东或与明朝议和分治。"
        ],
        "venues": [
          "venue.mq.beijing"
        ],
        "demands": [
          "明朝旧官归顺、剃发与纳质。",
          "地方士绅输纳粮税、供应军需。",
          "八旗与降将分得土地人口与掳获。"
        ],
        "red_lines": [
          "不能容许明朝宗室与旧官在北方独立。",
          "不能接受八旗内部的分裂。"
        ],
        "posture": "得胜而易变的入关者，以招抚为先，同时在军需和满汉安排上试探。",
        "alliances": [
          {
            "name": "吴三桂等降将。"
          },
          {
            "name": "部分降附的明官。"
          }
        ],
        "rivals": [
          {
            "name": "大顺军"
          },
          {
            "name": "南明弘光朝。"
          },
          {
            "name": "其他地方武装。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.mq.qing.1644",
            "statement": "多尔衮、顺治帝与满洲八旗。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ]
      },
      {
        "id": "actor.mq.shun",
        "name": "李自成与继业者大顺军（1644年）。",
        "archetype": [
          "producer"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "identity": "李自成出身陕西驿卒与农民起义。",
          "org": "大顺军以大将与营伍为组织。"
        },
        "resources": [
          "大顺军的兵众与骑兵",
          "追赃所得白银与明官家产",
          "“均田免赋”的号召"
        ],
        "organization": {
          "type": "大顺军以大将与营伍为组织，在北京追赃助饷，地方政权尚在初建。",
          "reach": "陕西、山西、河南北部与北京。",
          "note": "大顺军既是农民期待的“均田免赋”者。"
        },
        "channels": [
          {
            "name": "军事营伍与行军。"
          },
          {
            "name": "伪官与地方政权。"
          },
          {
            "name": "拷掠追赃。"
          }
        ],
        "exit_options": [
          "接受招安或退回陕西。",
          "与清军决战。"
        ],
        "venues": [
          "venue.mq.beijing"
        ],
        "demands": [
          "农民不纳粮或少纳粮。",
          "明官交出赃银。",
          "地方服从大顺军政。"
        ],
        "red_lines": [
          "不能容忍明廷与士绅继续加派。",
          "不能接受降将反叛。"
        ],
        "posture": "初建的农民政权，在分配期待与纪律约束之间摇摆。",
        "alliances": [
          {
            "name": "响应起义的农民与饥民。"
          },
          {
            "name": "投降的文官武将。"
          }
        ],
        "rivals": [
          {
            "name": "明廷"
          },
          {
            "name": "清军"
          },
          {
            "name": "吴三桂"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.mq.shun.1644",
            "statement": "李自成与继业者大顺军（1644年）。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ]
      },
      {
        "id": "actor.mq.people",
        "name": "北方农民、城市平民、士绅与江南民户（1644年）。",
        "archetype": [
          "producer"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "identity": "承担赋役的农民。",
          "org": "以里甲、宗族。"
        },
        "resources": [
          "劳力与耕地",
          "宗族与乡约网络",
          "粮食、白银与地方武装"
        ],
        "organization": {
          "type": "以里甲、宗族、乡约与城市行会为组织，战时依托堡寨和地方武装。",
          "reach": "陕西、河南、山西。",
          "note": "他们的选择取决于赋役轻重。"
        },
        "channels": [
          {
            "name": "里甲催征与仓场。"
          },
          {
            "name": "宗族祠堂与义仓。"
          },
          {
            "name": "行会、脚夫与漕运。"
          }
        ],
        "exit_options": [
          "逃亡、投附大顺或清军。",
          "结寨自保或随南明抵抗。"
        ],
        "venues": [
          "venue.mq.beijing"
        ],
        "demands": [
          "减轻加派。",
          "保护家产与科举仕进。",
          "维护地方秩序与忠义名节。"
        ],
        "red_lines": [
          "不能容忍任意拷掠与杀掠。",
          "不能容忍祖产祖坟被夺。"
        ],
        "posture": "以自身生计与安危为优先，在各方之间选择附从或逃避。",
        "alliances": [
          {
            "name": "地方士绅与宗族。"
          },
          {
            "name": "愿保境的地方武装。"
          }
        ],
        "rivals": [
          {
            "name": "征敛的军队与胥吏。"
          },
          {
            "name": "追赃与杀掠者。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.mq.people.1644",
            "statement": "北方农民、城市平民。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ]
      }
    ],
    "relations": [
      {
        "id": "relation.mq.fiscal",
        "region_id": "OZ-01",
        "sector": "明廷与编户。",
        "type": "明廷的田赋加派、征役与士绅合作（1644年）",
        "fields": {
          "possession_control": "明廷通过州县与里甲控制户口田亩。",
          "labor_coercion_consent": "田赋加派依靠里甲催征与胥吏勒索。",
          "surplus_extraction": "辽饷、剿饷。",
          "exchange_credit_redistribution": "白银与粮食经漕运。",
          "membership_exit": "编户经里甲和宗族归属国家。",
          "legitimation_opposition": "士绅以忠义和守节评价明廷。"
        },
        "terms": [
          "田赋正额与三饷加派。",
          "士绅优免与优先催征。",
          "里甲催征与抗税逃亡。"
        ],
        "predominance": {
          "status": "明廷以强制摊派为主，士绅合作是有条件的。",
          "basis": "财政危机与战争压力使加派不得不依赖州县和士绅配合。"
        },
        "coexistence": {
          "with": "relation.mq.war",
          "mode": "与军事关系并存。"
        },
        "reversal_paths": [
          "若减免加派或大顺实行均田免赋。"
        ],
        "recent_changes": [
          "1644年北京陷落使田赋征收体系骤然中断。"
        ],
        "settlement": {
          "region": "OZ-01",
          "register": "grain_tax",
          "rates": {
            "extraction": 0.3,
            "incentive": 0.35,
            "coercion": 0.35
          },
          "requires": [
            "fact.mq.ming"
          ],
          "note": "赋役征收关系在明末财政危机与战乱中发生松动。"
        },
        "sources": [
          {
            "label": "《明史·食货志》《明季北略》《国榷》；顾诚《明史论稿》。",
            "note": "明廷与编户、士绅之间的田赋加派与里甲关系；评价与史实争议并存。"
          }
        ]
      },
      {
        "id": "relation.mq.war",
        "region_id": "OZ-01",
        "sector": "明、大顺",
        "type": "甲申之际的多方军事竞争与招降关系（1644年）",
        "fields": {
          "possession_control": "各方以军队控制城池与边关。",
          "labor_coercion_consent": "边镇将领与军队在粮饷和生存驱动下选择效忠或降附。",
          "surplus_extraction": "军饷由加派、追赃。",
          "exchange_credit_redistribution": "降附以官爵。",
          "membership_exit": "正统与华夷观念影响士绅和南明的选择。",
          "legitimation_opposition": "明廷号召忠义。"
        },
        "terms": [
          "关隘与城池的控制。",
          "降附的条件与担保。",
          "军饷与粮道的供给。"
        ],
        "predominance": {
          "status": "军事胜负决定关系走向，招抚与盟约是战争的延续。",
          "basis": "1644年山海关之战和清军入关是各方力量重组的转折。"
        },
        "coexistence": {
          "with": "relation.mq.fiscal",
          "mode": "与财政关系并存。"
        },
        "reversal_paths": [
          "若吴三桂不降清或大顺军纪较好。"
        ],
        "recent_changes": [
          "1644年山海关之战后清军迅速进入北京。"
        ],
        "settlement": {
          "region": "OZ-01",
          "register": "silver",
          "rates": {
            "extraction": 0.3,
            "incentive": 0.35,
            "coercion": 0.35
          },
          "requires": [
            "fact.mq.qing",
            "fact.mq.shun"
          ],
          "note": "军事与招降关系以军饷供给和战场胜负为条件。"
        },
        "sources": [
          {
            "label": "《清实录》《明季北略》《甲申传信录》；Wakeman, The Great Enterprise。",
            "note": "明、大顺、清与南明之间的军事—招抚与降附关系；评价与史实争议并存。"
          }
        ]
      }
    ],
    "institutions": [
      {
        "id": "institution.mq.ming-state",
        "type": "明廷田赋—卫所—官僚体制（1644年陷入危机）",
        "carrier": "崇祯朝廷、六部与州县官僚。",
        "rules": [
          "皇帝通过内阁、六部和督抚总兵统理政务，财政靠田赋、加派与盐课。",
          "卫所与募兵并存，军饷依赖加派与漕粮，缺饷导致兵变逃亡。",
          "科举功名与士绅优免构成地方秩序，里甲负责催征、治安与差役。"
        ],
        "resources": [
          "田赋、加派与漕粮收入",
          "卫所与边镇军力",
          "科举功名与士绅网络"
        ],
        "venue_refs": [
          "venue.mq.beijing"
        ],
        "creation_conditions": [
          "由洪武以来官制与里甲、卫所制度演变，至明末在战乱中难以维持。"
        ],
        "evidence": [
          {
            "id": "ev.inst.mq.ming-state.1644",
            "statement": "明廷田赋—卫所—官僚体制（1644年陷入危机）。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "士绅与胥吏控制优免和征收",
              "who_benefits": "士绅与胥吏占优。",
              "who_bears": "编户农民与逃亡者承担加派。",
              "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
              "consequence": "征收不均与逃亡加重财政危机。"
            }
          ],
          "co_optation": [
            {
              "trigger": "明廷以功名、官爵和招抚吸纳地方绅民",
              "who_benefits": "应募或捐输者与部分士绅。",
              "who_bears": "编户与农民承担军饷和劳役。",
              "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
              "consequence": "士绅合作有条件。"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "“忠义”“华夷”话语被各方援引",
              "who_benefits": "倡议忠义者与南明士绅。",
              "who_bears": "普通兵民在战乱中为其所弃。",
              "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
              "consequence": "名节成为凝聚与排斥的工具。"
            }
          ],
          "corruption": [
            {
              "trigger": "加派、克扣与追赃盛行",
              "who_benefits": "边将、胥吏与追赃者。",
              "who_bears": "编户农户与士绅家产。",
              "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
              "consequence": "官僚体系离心，地方秩序瓦解。"
            }
          ]
        },
        "notes": "1644年明廷制度已难支撑战争。"
      }
    ],
    "venues": [
      {
        "id": "venue.mq.beijing",
        "name": "北京（紫禁城、朝堂）与山海关。",
        "who_enters": [
          "崇祯帝与明朝大臣、宦官。",
          "李自成大顺军将领与追赃者。",
          "多尔衮、顺治帝与八旗、降将。",
          "北京市民、工匠与士绅。"
        ],
        "procedure": [
          "朝会议政与诏令下达。",
          "山海关守将与各方使者交涉。",
          "入城后的追赃。"
        ],
        "veto_points": [
          "边将的依违与降附。",
          "士绅与市民的抗拒或配合。",
          "八旗贵族的掣肘。"
        ],
        "scope": "北京与山海关是1644年决定政局的两个关键地点。",
        "records_leakage": {
          "records": "《崇祯长编》《国榷》《甲申传信录》与清初档案记录了朝议。",
          "leakage": "民间传闻。"
        },
        "active_when": [
          "fact.mq.ming",
          "fact.mq.qing"
        ],
        "evidence": [
          {
            "id": "ev.venue.mq.beijing.1644",
            "statement": "北京与山海关是1644年决定政局的两个关键地点。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ],
        "notes": "北京易手使明廷中央瓦解。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.mq.mingli",
        "local_name": "明朝礼法与士绅忠义、宗族伦理（1644年）。",
        "category": "ritual_law",
        "provenance": {
          "period": "1644—1912（变体取 1644）",
          "era_band": "B4",
          "year_start": 1644,
          "year_end": 1912,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "士人在书院。"
          ],
          "written": [
            "《明会典》与礼书、明人传记。"
          ]
        },
        "symbols": [
          "朱明正朔与皇帝名分。",
          "科举功名与士大夫名节。",
          "宗族祠堂与地方礼制。"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "term.early.sacred-order"
        ],
        "carriers": [
          "士人、教官与官员。",
          "宗族长老与乡绅。"
        ],
        "institutions": [
          {
            "name": "科举与士绅宗族。"
          }
        ],
        "status": {
          "state": "1644年明廷礼制与士绅忠义仍是凝聚官绅的规范资源，各方都以正朔、忠义与名节争取支持，其效力受现实安危与利益限制。",
          "evidence": "明朝礼法与士绅忠义、宗族伦理（1644年）；史料与研究解读不一。"
        },
        "reinterpretation_evidence": [
          "忠义被不同人群用来评价殉难的崇祯与拥立的南明。"
        ],
        "translation_chain": [
          {
            "chain_id": "w10.mq.mingli",
            "locale": "北京、江南与北方士人圈。",
            "original": "明朝礼法与士绅忠义。",
            "translated": "经传世经史。",
            "period": "1644—1912",
            "carriers": [
              "士人、教官与官员。",
              "宗族长老与乡绅。"
            ],
            "note": "1644年尚未形成后世对“甲申”的固定纪念。"
          }
        ],
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "明朝礼法与士绅忠义、宗族伦理（1644年）：后世与研究者有不同解读。"
          }
        ],
        "linked_currents": [
          "current.mq.ming-order"
        ],
        "misreadings": [
          "不能把士绅的忠义写成全体一致或纯粹虚伪。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1644年已具，作为该年的既存传统与观念资源。",
          "path": "seat.east-asia-core.ming-qing 1644 初始传统",
          "seat_refs": [
            "seat.east-asia-core.ming-qing"
          ],
          "year_window": [
            1644,
            1650
          ]
        }
      },
      {
        "id": "tradition.mq.huayi",
        "local_name": "“华夷之辨”与正统论：士绅对易代的态度资源（1644年）。",
        "category": "foreign",
        "provenance": {
          "period": "1644—1912（变体取 1644）",
          "era_band": "B4",
          "year_start": 1644,
          "year_end": 1912,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "士人讲学。"
          ],
          "written": [
            "经史著述。"
          ]
        },
        "symbols": [
          "春秋大义与正统。",
          "衣冠礼俗之辨。",
          "复仇与讨贼话语。"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "term.early.customary-law"
        ],
        "carriers": [
          "士人、教官与地方官。",
          "南明文臣与书院。"
        ],
        "institutions": [
          {
            "name": "士人讲学与科举经义。"
          }
        ],
        "status": {
          "state": "1644年“华夷之辨”为士绅评价明清易代提供话语资源，被南明抵抗者与降附者各自援引，其内容与强度因人和处境而异，并非全体的本质立场。",
          "evidence": "“华夷之辨”与正统论：士绅对易代的态度资源（1644年）；史料与研究解读不一。"
        },
        "reinterpretation_evidence": [
          "不同士人群体以衣冠。"
        ],
        "translation_chain": [
          {
            "chain_id": "w10.mq.huayi",
            "locale": "江南与北方士林。",
            "original": "“华夷之辨”与正统论。",
            "translated": "经史、奏疏、檄文与士人笔记。",
            "period": "1644—1912",
            "carriers": [
              "士人、教官与地方官。",
              "南明文臣与书院。"
            ],
            "note": "1644年后的南明文献把这段话语系统化。"
          }
        ],
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "“华夷之辨”与正统论：士绅对易代的态度资源（1644年）：后世与研究者有不同解读。"
          }
        ],
        "linked_currents": [
          "current.mq.order"
        ],
        "misreadings": [
          "不能把“华夷之辨”写成所有汉人的一致立场。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1644年已具，作为该年的既存传统与观念资源。",
          "path": "seat.east-asia-core.ming-qing 1644 初始传统",
          "seat_refs": [
            "seat.east-asia-core.ming-qing"
          ],
          "year_window": [
            1644,
            1650
          ]
        }
      }
    ],
    "currents": [
      {
        "id": "current.mq.ming-order",
        "context": {
          "region": "OZ-01",
          "era": "B4",
          "year": 1644,
          "band_id": "B4",
          "seat": "seat.east-asia-core.ming-qing",
          "society": "崇祯朝官僚士绅。",
          "conditions": [
            "fact.mq.ming",
            "fact.mq.nanming"
          ],
          "carriers": [
            "士绅与教官。",
            "州县官与乡绅。",
            "宗族父老。"
          ]
        },
        "local_name": "明末君臣秩序与士绅守节。",
        "gloss": "1644年崇祯朝廷在加派与战乱中勉力维持君臣名分和士绅合作。北京陷落后，殉节、降附与南下并存，士人借忠义礼法重组对局势的立场。",
        "claims": {
          "authority": "皇权属于明朝皇帝。",
          "obligation": "士绅应捐输助饷。",
          "wealth_labor": "田赋加派与士绅优免并行。",
          "family_gender": "宗族与家法维系门第与名节。",
          "sacred_ritual": "郊庙社稷以皇帝名义祭祀。",
          "membership": "科举功名是士绅身份凭证。"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.mq.mingli",
            "tradition.mq.huayi"
          ],
          "concept_refs": [
            "term.early.ancestor-rites",
            "term.early.sacred-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "《明史》《清实录》《国榷》《甲申传信录》。",
            "顾诚《南明史》。"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.mq.ming",
            "fact.mq.nanming"
          ]
        },
        "linked_traditions": [
          "tradition.mq.mingli",
          "tradition.mq.huayi"
        ],
        "interface_hooks": [],
        "carriers": [
          "士绅与教官。",
          "州县官与乡绅。",
          "宗族父老。"
        ],
        "organizations": [
          {
            "name": "明廷礼部与都察院。"
          },
          {
            "name": "江南书院与士林。"
          }
        ],
        "institutions": [
          {
            "name": "科举制度与士绅宗族。"
          }
        ],
        "channels": [
          {
            "name": "奏疏、揭帖与社集。"
          },
          {
            "name": "家训、乡约与族谱。"
          }
        ],
        "patrons": [
          {
            "name": "江南士绅与致仕官员。"
          }
        ],
        "actions": [
          {
            "name": "议立新君、守节殉难。"
          },
          {
            "name": "捐输助饷与抗税。"
          }
        ],
        "texts_slogans": [
          "《明季北略》《明史》与南明史料。"
        ],
        "stance_to": {
          "relation": "明廷的田赋加派。",
          "goal": "支持“明清。",
          "policy": "支持入口模板 policy.mq.ruguan 与在行条款 policy.mq.sanxiang 的方向。"
        },
        "allies": [
          {
            "name": "愿随明廷抵抗的官员。"
          }
        ],
        "opponents": [
          {
            "name": "大顺军"
          },
          {
            "name": "降附清朝者。"
          }
        ],
        "repression": [
          {
            "note": "明廷与南明以忠义名节规训士绅。"
          }
        ],
        "co_optation": [
          {
            "note": "以科举"
          }
        ],
        "factions": [
          {
            "name": "东林余绪与马士英一系。"
          }
        ],
        "recent_evidence": [
          "1644年崇祯自缢后江南士绅议立新君。"
        ],
        "appears_if": [
          "fact.mq.ming",
          "fact.mq.nanming"
        ],
        "cannot_if": [],
        "status": {
          "state": "1644年该秩序因北京陷落而分化，南明在南京延续其部分制度。",
          "evidence": "明末君臣秩序与士绅守节；参见所引研究。"
        },
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "type": "secondary",
            "note": "明末君臣秩序与士绅守节：史料与研究的解读存在差异。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1644年入场即具条件（fact.mq.ming、fact.mq.nanming）。",
          "path": "seat.east-asia-core.ming-qing 1644 初始思潮",
          "seat_refs": [
            "seat.east-asia-core.ming-qing"
          ],
          "year_window": [
            1644,
            1650
          ]
        }
      },
      {
        "id": "current.mq.order",
        "context": {
          "region": "OZ-01",
          "era": "B4",
          "year": 1644,
          "band_id": "B4",
          "seat": "seat.east-asia-core.ming-qing",
          "society": "北方农民、城市平民。",
          "conditions": [
            "fact.mq.qing",
            "fact.mq.shun",
            "fact.mq.nanming"
          ],
          "carriers": [
            "降附明官与士绅。",
            "地方乡约。",
            "南明官员。"
          ]
        },
        "local_name": "易代之际的安民招抚与抵抗秩序。",
        "gloss": "1644年清军以“为明复仇、革除三饷、招降明官”相号召，南明以正朔和守节相抗衡，大顺以均田免赋争取农民。各方都在重建秩序中取得或失去支持。",
        "claims": {
          "authority": "清廷以顺治为正统。",
          "obligation": "清廷以安民与招降为号召。",
          "wealth_labor": "革除三饷。",
          "family_gender": "家产",
          "sacred_ritual": "祭祀崇祯与拥立新君成为象征性仪式。",
          "membership": "地方士绅与武将决定一地向谁归附。"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.mq.mingli",
            "tradition.mq.huayi"
          ],
          "concept_refs": [
            "term.early.ancestor-rites",
            "term.early.sacred-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "《明史》《清实录》《国榷》《甲申传信录》。",
            "顾诚《南明史》。"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.mq.qing",
            "fact.mq.shun",
            "fact.mq.nanming"
          ]
        },
        "linked_traditions": [
          "tradition.mq.mingli",
          "tradition.mq.huayi"
        ],
        "interface_hooks": [],
        "carriers": [
          "降附明官与士绅。",
          "地方乡约。",
          "南明官员。"
        ],
        "organizations": [
          {
            "name": "清廷摄政王与招抚机构。"
          },
          {
            "name": "南明弘光朝。"
          }
        ],
        "institutions": [
          {
            "name": "摄政王与六部招抚体制。"
          }
        ],
        "channels": [
          {
            "name": "檄文告示与招抚使。"
          },
          {
            "name": "士绅乡议与公呈。"
          }
        ],
        "patrons": [
          {
            "name": "清廷与南明各自的支持者。"
          }
        ],
        "actions": [
          {
            "name": "发丧招降与开城。"
          },
          {
            "name": "结寨自保与抵抗。"
          }
        ],
        "texts_slogans": [
          "清初告示、南明檄文与笔记。"
        ],
        "stance_to": {
          "relation": "明廷的田赋加派。",
          "goal": "支持“明清。",
          "policy": "支持入口模板 policy.mq.ruguan 与在行条款 policy.mq.sanxiang 的方向。"
        },
        "allies": [
          {
            "name": "降附的明官。"
          },
          {
            "name": "地方士绅。"
          }
        ],
        "opponents": [
          {
            "name": "大顺军与抗拒招抚者。"
          }
        ],
        "repression": [
          {
            "note": "清军以军法镇压反抗。"
          }
        ],
        "co_optation": [
          {
            "note": "以官爵"
          }
        ],
        "factions": [
          {
            "name": "主张抵抗与主张降附者。"
          }
        ],
        "recent_evidence": [
          "1644年清军入京后为崇祯发丧并招降旧官。"
        ],
        "appears_if": [
          "fact.mq.qing",
          "fact.mq.shun",
          "fact.mq.nanming"
        ],
        "cannot_if": [],
        "status": {
          "state": "1644年处于形成之中，形势尚不稳定。",
          "evidence": "易代之际的安民招抚与抵抗秩序；参见所引研究。"
        },
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "type": "secondary",
            "note": "易代之际的安民招抚与抵抗秩序：史料与研究的解读存在差异。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1644年入场即具条件（fact.mq.qing、fact.mq.shun、fact.mq.nanming）。",
          "path": "seat.east-asia-core.ming-qing 1644 初始思潮",
          "seat_refs": [
            "seat.east-asia-core.ming-qing"
          ],
          "year_window": [
            1644,
            1650
          ]
        }
      }
    ],
    "currentCandidates": [],
    "programs": [
      {
        "program_id": "program.mq.qing",
        "emic_name": "清军入关安民与招抚明官纲领。",
        "gloss": "多尔衮以八旗与降将入关，以替明复仇、为崇祯发丧、革除三饷、招降旧官为号召，先定北京再图江南。其成败取决于军纪、军需与满汉合作，剃发等后起政策尚未推行。",
        "source_current_refs": [
          "current.mq.order"
        ],
        "tradition_refs": [
          "tradition.mq.mingli",
          "tradition.mq.huayi"
        ],
        "concept_refs": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1644年明廷崩解、大顺据京，北方秩序空缺，清军可趁势入关，但八旗兵少、粮饷需仰仗降将与地方，招抚是必要手段。",
        "status": "organized",
        "claims": [
          "以顺治名义入关，宣称替明朝复仇安民。",
          "招降明朝旧官，革除三饷加派以争取士绅与农民。"
        ],
        "goals": [
          {
            "claim": "入关定都北京并招抚明朝旧官。",
            "priority": "high",
            "note": "得北京才能号令北方并获得官僚合作。"
          },
          {
            "claim": "稳定北方军需与粮饷，为南下创造条件。",
            "priority": "medium",
            "note": "八旗与降将的军需依赖地方输纳。"
          }
        ],
        "means": [
          "八旗骑兵与降将协同作战。",
          "以发丧、招抚。"
        ],
        "timetable": {
          "order": [
            "1644年入山海关。",
            "为崇祯发丧，招降明官。",
            "随后准备南下与南明对峙。"
          ],
          "horizons": [
            {
              "year": 1644,
              "note": "入关、入北京并招抚明官。"
            },
            {
              "year": 1645,
              "note": "准备南征与推行剃发等政策（后起）。"
            },
            {
              "year": 1650,
              "note": "南方战事长期化（后起）。"
            }
          ],
          "note": "入关与南下的节奏受抵抗。"
        },
        "supporters": [
          {
            "name": "多尔衮与八旗贵族。"
          },
          {
            "name": "吴三桂等降将。"
          }
        ],
        "bearers": [
          "北方农民。"
        ],
        "organizations": [
          {
            "name": "清廷摄政王与六部。"
          },
          {
            "name": "八旗固山与降将营伍。"
          }
        ],
        "patrons": [
          {
            "name": "满洲八旗贵族与汉军旗人。"
          }
        ],
        "beneficiaries": [
          "八旗贵族与降将。",
          "归顺的明朝旧官。"
        ],
        "burden_bearers": [
          "北方编户、工匠与运输民夫。"
        ],
        "opponents": [
          {
            "name": "大顺军"
          },
          {
            "name": "南明弘光朝。"
          },
          {
            "name": "拒降的地方武装。"
          }
        ],
        "rivals": [
          {
            "name": "大顺与南明各自的正统号召。"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "G": [
            "goal.mq.order"
          ],
          "P": [
            "policy.mq.ruguan",
            "policy.mq.sanxiang"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.mq.qing",
            "fact.mq.ming"
          ],
          "cannot_if": [],
          "note": "入关机会依赖明廷崩解与吴三桂之请，八旗兵力和军需限制其规模。"
        },
        "evidence_refs": [
          "《清实录》《清史稿》；Wakeman, The Great Enterprise"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "1644—1912（变体取 1644）",
          "era_band": "B4",
          "year_start": 1644,
          "year_end": 1912,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "清军入关不是单纯征服。"
      },
      {
        "program_id": "program.mq.ming",
        "emic_name": "明廷守御与南明弘光朝的存续纲领。",
        "gloss": "崇祯朝廷与南明弘光朝都以守御、招抚、加派和忠义名节维系局面，试图保存朱明正朔。其困境在于财政与武力不足，党争与武将割据限制了江南人力物力的整合。",
        "source_current_refs": [
          "current.mq.ming-order"
        ],
        "tradition_refs": [
          "tradition.mq.mingli",
          "tradition.mq.huayi"
        ],
        "concept_refs": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "1644年北京陷落、大顺与清军先后入主，明朝残存势力须在南京重建政权，但缺饷、党争与边镇将领的向背使守御困难。",
        "status": "organized",
        "claims": [
          "以朱明正朔和忠义名节号召官绅守御。",
          "以加派、漕粮和江南财力支持江北防务。"
        ],
        "goals": [
          {
            "claim": "在南京重建并保持明朝正朔。",
            "priority": "high",
            "note": "正朔是号召士绅和官员的根本。"
          },
          {
            "claim": "守住淮扬与江南，阻止清军南下。",
            "priority": "medium",
            "note": "江南财赋是存续基础，但军队战斗力不足。"
          }
        ],
        "means": [
          "拥立福王以收拾人心。",
          "以忠义"
        ],
        "timetable": {
          "order": [
            "1644年五月在南京监国称帝。",
            "设江北四镇与督师，筹划防务。",
            "与清交涉、和战不定，党争持续。"
          ],
          "horizons": [
            {
              "year": 1644,
              "note": "弘光朝在南京建立。"
            },
            {
              "year": 1645,
              "note": "清军南下。"
            }
          ],
          "note": "守御成效受党争。"
        },
        "supporters": [
          {
            "name": "福王与弘光朝官员。"
          },
          {
            "name": "江南士绅。"
          }
        ],
        "bearers": [
          "江南民户与江北百姓。"
        ],
        "organizations": [
          {
            "name": "南明弘光朝六部与枢部。"
          },
          {
            "name": "江北四镇与督师。"
          }
        ],
        "patrons": [
          {
            "name": "南京朝廷与江南士绅。"
          }
        ],
        "beneficiaries": [
          "南明宗室与官员。"
        ],
        "burden_bearers": [
          "江南纳税民户与军需承担者。"
        ],
        "opponents": [
          {
            "name": "清军"
          },
          {
            "name": "大顺余部。"
          },
          {
            "name": "内部党争者。"
          }
        ],
        "rivals": [
          {
            "name": "清廷的正统号召。"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.mq.fiscal",
            "relation.mq.war"
          ],
          "G": [
            "goal.mq.order"
          ],
          "P": [
            "policy.mq.ruguan",
            "policy.mq.sanxiang"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.mq.nanming",
            "fact.mq.ming"
          ],
          "cannot_if": [],
          "note": "南明建立于北京陷落后的南京，合法性有争议，军力财政有限。"
        },
        "evidence_refs": [
          "《明史》《南明史》《国榷》"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "1644—1912（变体取 1644）",
          "era_band": "B4",
          "year_start": 1644,
          "year_end": 1912,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "南明不是单纯忠臣或腐朽势力。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal.mq.order",
        "seat_ref": "seat.east-asia-core.ming-qing",
        "statement": "1644年甲申之际，中国北方与江南的各方都要在明朝中央崩解后重建秩序：清军要入关定都并招抚旧官，大顺要稳定北京并满足农民期待，南明要维系朱明正朔和江南财赋。目标的关键不在于谁更正统。",
        "genealogy": {
          "program_refs": [
            "program.mq.qing",
            "program.mq.ming"
          ],
          "current_refs": [
            "current.mq.ming-order",
            "current.mq.order"
          ],
          "tradition_refs": [
            "tradition.mq.mingli",
            "tradition.mq.huayi"
          ],
          "coalition_interests": [
            "满洲八旗贵族与降将要求土地。",
            "明朝旧官士绅要求身家安全。",
            "北方农民与市民要求减负。",
            "南明宗室与士绅要求正朔延续与江南保护。"
          ],
          "dependencies": [
            "清军依赖八旗与降将的军力及地方粮饷。",
            "南明依赖江南财赋与士绅合作。",
            "大顺依赖追赃白银与农民支持。"
          ],
          "external_pressures": [
            "李自成大顺军在北京的追赃与军纪问题。",
            "吴三桂与山海关的向背。",
            "江南党争与武将坐大。"
          ],
          "path_dependencies": [
            "入关安民并招降旧官。",
            "南明以正朔守御江南的道路。",
            "大顺以追赃与均田在北方立足的道路。"
          ]
        },
        "supporters": [
          {
            "name": "actor.mq.qing（满洲八旗与降将）。"
          },
          {
            "name": "actor.mq.ming（明朝旧官与士绅，有条件）。"
          },
          {
            "name": "江南士绅中支持南明者。"
          }
        ],
        "payers": [
          {
            "name": "actor.mq.people（北方农民。"
          },
          {
            "name": "降附的明朝旧官与士绅。"
          }
        ],
        "opponents": [
          {
            "name": "actor.mq.shun（大顺军）"
          },
          {
            "name": "抗拒招抚的南明官员与地方武装。"
          },
          {
            "name": "反对入关的八旗以外势力。"
          }
        ],
        "promise": "清方以入关安民、为崇祯发丧。",
        "criteria": [
          {
            "criterion": "清军能否在入关后稳定北京秩序并取得明朝旧官与士绅的合作。",
            "test": [
              "fact.mq.qing",
              "fact.mq.ming"
            ]
          },
          {
            "criterion": "大顺的追赃助饷与军纪能否维持北京及其财政。",
            "test": [
              "fact.mq.shun"
            ]
          },
          {
            "criterion": "南明弘光朝能否整合江南财赋、军队与士绅以守御江北。",
            "test": [
              "fact.mq.nanming"
            ]
          }
        ],
        "horizon": "1644年为甲申转折之年，剃发。",
        "tensions": [
          "清军招抚安民需约束八旗掳掠与军需。",
          "大顺的均田免赋承诺与追赃助饷的现实做法相悖。",
          "南明正朔号召与党争。",
          "士绅与农民的忠义。"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "传统史书多以“流寇亡明。",
          "清初“为明复仇”的叙事与南明“讨贼”的叙事互为对立。"
        ],
        "deviation_cost": {
          "coalition": "若军需无着。",
          "current": "若军需无着。",
          "note": "偏离目标以军需、粮赋。"
        },
        "evidence": [
          {
            "id": "ev.goal.east-asia-core.ming-qing.1644",
            "statement": "清方以入关安民、为崇祯发丧。",
            "evidence_status": "debated",
            "source_refs": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》",
              "Frederic Wakeman, The Great Enterprise: The Manchu Reconstruction of Imperial Order in Seventeenth-Century China (1985)"
            ]
          }
        ],
        "notes": "本目标以1644年实际处境为起点。"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.mq.ruguan",
        "domain": "tax_corvee",
        "name": "清军入关安民与招抚明官：为崇祯发丧、革除三饷、原官留任。",
        "proposed_by": "actor.mq.qing",
        "forum_requirements": [
          "venue.mq.beijing"
        ],
        "vetoes": [],
        "executors": [
          "actor.mq.qing",
          "actor.mq.ming"
        ],
        "clauses": [
          "清军入关后以顺治名义为崇祯发丧，布告安民，招降明朝旧官并许以原官留任，宣布革除辽饷、剿饷、练饷加派，责成地方输纳正额钱粮以供应军需。同时约束八旗军纪，以取得士绅与农民的初步合作。"
        ],
        "payments": {
          "who_pays": [
            "北方编户农民与承担军需的城镇平民。"
          ],
          "who_benefits": [
            "清廷、八旗与降附的明朝旧官。"
          ],
          "unaccounted": [
            "被掳掠和逃亡的北方平民。"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1644年即具条件。"
          }
        ],
        "distortion_directions": [
          "军需紧迫时革除三饷难以持久。",
          "招抚官员与士绅合作有条件。"
        ],
        "conditions": [
          "fact.mq.qing",
          "fact.mq.ming"
        ],
        "if_no_action": "若清军不入关或不招抚明官，北方将长期处于大顺、地方武装与南明对峙之中，清廷也难以取得官僚体系与财赋支持。",
        "reversibility": "革除三饷和招抚政策可随战局调整。",
        "variants": [
          "清军入关安民与招抚明官。"
        ],
        "cross_context_examples": [
          {
            "context": "1644年明清：甲申之变与清军入关。",
            "outcome": "此策使清廷迅速取得北京。",
            "outcome_class": "mixed",
            "sources": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》"
            ]
          }
        ],
        "effect_hooks": [
          {
            "hook": "change_register",
            "params": {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 160,
              "unit": "石（田赋/漕粮，试点估算）"
            }
          }
        ],
        "interface_hooks": [],
        "applies_if": {
          "regions": [
            "OZ-01"
          ],
          "era_bands": [
            "B4"
          ],
          "years": [
            1644,
            1650
          ],
          "facts": [
            "fact.mq.qing",
            "fact.mq.ming"
          ],
          "note": "1644—1912；入口 1644 年即可行。"
        },
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "变体 1644；制度与执行情况参见对应史料与研究。"
          }
        ],
        "execution": {
          "executor": "actor.mq.qing",
          "requires": [
            "fact.mq.qing",
            "fact.mq.ming"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 160,
              "unit": "石（田赋/漕粮，试点估算）",
              "note": "以招抚后的州县田赋与漕粮征收为基础的年度估算，1644年战乱初定，实收有限。"
            }
          ]
        },
        "notes": "W10 变体模板。"
      },
      {
        "id": "policy.mq.sanxiang",
        "domain": "tax_corvee",
        "name": "明廷三饷加派与地方催征（在行背景）。",
        "proposed_by": "actor.mq.ming",
        "forum_requirements": [
          "venue.mq.beijing"
        ],
        "vetoes": [],
        "executors": [
          "actor.mq.ming",
          "actor.mq.people"
        ],
        "clauses": [
          "明廷为辽东战事与镇压农民起义，在正额田赋之外加派辽饷、剿饷、练饷，主要按田亩征收，由州县和里甲催征，士绅优免与胥吏勒索使实际负担多落在小民身上。"
        ],
        "payments": {
          "who_pays": [
            "北方与江南的编户农民。"
          ],
          "who_benefits": [
            "明廷户部、边镇军队与督抚。"
          ],
          "unaccounted": [
            "逃亡者"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1644年即具条件。"
          }
        ],
        "distortion_directions": [
          "胥吏加派与士绅优免使负担不均。",
          "征发妨碍农时。"
        ],
        "conditions": [
          "fact.mq.ming"
        ],
        "if_no_action": "若不加派军饷，明廷边镇与京营将无法维持，但加派本身也在瓦解地方秩序。",
        "reversibility": "可减免或缓征以安抚地方。",
        "variants": [
          "明廷三饷加派与地方催征（在行背景）。"
        ],
        "cross_context_examples": [
          {
            "context": "1644年明清：甲申之变与清军入关。",
            "outcome": "三饷加派暂时维持了明廷军费。",
            "outcome_class": "mixed",
            "sources": [
              "《明史》《清实录》《国榷》《甲申传信录》",
              "顾诚《南明史》"
            ]
          }
        ],
        "effect_hooks": [
          {
            "hook": "change_register",
            "params": {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 120,
              "unit": "石（田赋/漕粮，试点估算）"
            }
          }
        ],
        "interface_hooks": [],
        "applies_if": {
          "regions": [
            "OZ-01"
          ],
          "era_bands": [
            "B4"
          ],
          "years": [
            1644,
            1645
          ],
          "facts": [
            "fact.mq.ming"
          ],
          "note": "1644—1912；在行背景条款，单独列示。"
        },
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "变体 1644；制度与执行情况参见对应史料与研究。"
          }
        ],
        "execution": {
          "executor": "actor.mq.ming",
          "requires": [
            "fact.mq.ming"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 120,
              "unit": "石（田赋/漕粮，试点估算）",
              "note": "以辽饷、剿饷、练饷和正额田赋的谷物当量估算，含欠税与逃亡折损。"
            }
          ]
        },
        "notes": "W10 变体模板。"
      }
    ],
    "policies": [
      {
        "id": "clause.mq.sanxiang",
        "clauseId": "clause.mq.sanxiang",
        "policyRef": "policy.mq.sanxiang",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1644,
        "proposedBy": "actor.mq.ming",
        "forum": "venue.mq.beijing",
        "executors": [
          "actor.mq.ming"
        ],
        "program_refs": [
          "program.mq.qing",
          "program.mq.ming"
        ],
        "evidence_refs": [
          "《明史》《清实录》《国榷》《甲申传信录》"
        ],
        "execution": {
          "executor": "actor.mq.ming",
          "requires": [
            "fact.mq.ming"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 80,
              "unit": "石（田赋/漕粮，试点估算）",
              "note": "在行执行的三饷加派与州县催征，年度谷物当量估算；因战乱、欠税与逃亡波动较大。"
            }
          ]
        }
      }
    ],
    "obligations": [
      {
        "id": "obligation.mq.fu",
        "instance": "relation.mq.fiscal",
        "type": "明廷编户的田赋正额、三饷加派与里甲差役义务",
        "terms": "编户按田亩与丁口承担正额田赋。",
        "status": "active",
        "addedYear": 1644,
        "executor": "actor.mq.people",
        "execution": {
          "executor": "actor.mq.people",
          "requires": [
            "fact.mq.ming"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 60,
              "unit": "石（田赋/漕粮，试点估算）",
              "note": "以正额外加派折算的年度谷物当量估算，不含全部劳役与白银加派。"
            }
          ]
        },
        "consequence": {
          "note": "欠税逃亡者遭催征追比。"
        },
        "evidence_refs": [
          "ev.obligation.east-asia-core.ming-qing.1644"
        ]
      }
    ],
    "outcomes": [
      {
        "id": "outcome.mq.1644",
        "who_orders": [
          {
            "name": "崇祯帝与明廷大臣、边镇将领。"
          },
          {
            "name": "多尔衮与清廷摄政王。"
          },
          {
            "name": "李自成与大顺军将领。"
          },
          {
            "name": "福王与南明弘光朝大臣。"
          }
        ],
        "who_executes": [
          {
            "name": "明朝州县官吏与胥吏。"
          },
          {
            "name": "八旗兵、降将与招抚官员。"
          },
          {
            "name": "大顺军追赃人员与地方伪官。"
          },
          {
            "name": "南明江北四镇与地方武装。"
          }
        ],
        "who_bears": [
          {
            "name": "北方与江南的编户农民。"
          },
          {
            "name": "随军民夫、工匠与被掳掠者。"
          },
          {
            "name": "江南纳税民户与淮扬百姓。"
          }
        ],
        "harms": [
          "战乱造成北方农田荒废。",
          "加派",
          "南明党争与军队征敛削弱江南社会秩序。"
        ],
        "magnitude": {
          "basis": "1644年战乱中的兵数、粮饷。",
          "note": "数字为约数、争议或试点估算。"
        },
        "distribution": "清朝宗室。",
        "text_concise": "1644年甲申之变，李自成大顺军入北京、崇祯自缢，吴三桂引清军入关，多尔衮与顺治定都北京并招抚明官，南明弘光朝在南京建立。北方与江南的农民、平民和士绅承担战乱、加派与军需之苦。",
        "text_explicit": "1644年，明朝在三饷加派、欠饷与党争中困顿，李自成大顺军攻入北京后追赃助饷，崇祯帝自尽。吴三桂据山海关，引多尔衮、顺治所领八旗入关，山海关一战大顺军败退，清军入北京后为崇祯发丧、招降明朝旧官并宣布革除三饷。福王朱由崧在南京被拥立建立弘光朝，史可法督师江北。",
        "mechanism_effects": [
          "change_register",
          "set_flag"
        ],
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "outcome.mq.1644：评价与史实争议并存。"
          }
        ],
        "contestation": [
          {
            "note": "甲申之变常被写成“流寇亡明。"
          }
        ],
        "memory": {
          "note": "清初以顺治入关为正统。"
        },
        "accounting": {
          "counted": [
            "清廷、八旗贵族。",
            "明廷",
            "正额田赋、三饷加派。"
          ],
          "uncounted": [
            "北方农民。",
            "承担军需与运输的工匠和民夫。",
            "被掳掠者。"
          ]
        }
      }
    ],
    "facts": [
      {
        "id": "fact.mq.ming",
        "region_id": "OZ-01",
        "domain": "崇祯朝财政、加派与北京陷落（1644年）",
        "aspect": "合",
        "statement": "1644年明朝为辽饷、剿饷、练饷加派不已，官僚士绅欠税与党争并存。崇祯帝在京城无力扭转局面，四月自缢于煤山。康乾与1840年均未发生。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "1644年明廷尚在北京。",
        "trend": {
          "direction": "stable",
          "evidence": "1644年明廷尚在北京。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "崇祯朝财政、加派与北京陷落（1644年）"
          }
        ]
      },
      {
        "id": "fact.mq.shun",
        "region_id": "OZ-01",
        "domain": "大顺入京与追赃助饷（1644年）",
        "aspect": "合",
        "statement": "1644年李自成在西安称王建大顺，四月入北京后对明朝官僚士绅追赃助饷，拷掠索银，军纪渐失，为吴三桂引清军入关提供了理由。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "大顺既是农民的期待对象。",
        "trend": {
          "direction": "stable",
          "evidence": "大顺既是农民的期待对象。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "大顺入京与追赃助饷（1644年）"
          }
        ]
      },
      {
        "id": "fact.mq.qing",
        "region_id": "OZ-01",
        "domain": "清军入关与定都北京（1644年）",
        "aspect": "合",
        "statement": "1644年多尔衮以摄政王辅佐顺治帝，应吴三桂之请率八旗入山海关击败大顺军，五月定都北京，为崇祯发丧并招降明朝旧官，以修复秩序为号召。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "清军入关依赖八旗与降将合作。",
        "trend": {
          "direction": "stable",
          "evidence": "清军入关依赖八旗与降将合作。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "清军入关与定都北京（1644年）"
          }
        ]
      },
      {
        "id": "fact.mq.nanming",
        "region_id": "OZ-01",
        "domain": "南明弘光朝在南京建立（1644年）",
        "aspect": "合",
        "statement": "1644年五月福王朱由崧在南京监国，随后称帝，以史可法督师江北、设江北四镇，马士英等掌权。弘光朝以正朔号召江南士绅，但党争与武将割据削弱了抵抗。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "南明在1644年只控制江南与淮扬部分地区。",
        "trend": {
          "direction": "stable",
          "evidence": "南明在1644年只控制江南与淮扬部分地区。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "南明弘光朝在南京建立（1644年）"
          }
        ]
      },
      {
        "id": "fact.mq.hanman",
        "region_id": "OZ-01",
        "domain": "剃发、圈地与满汉关系（1644年后，条件性）",
        "aspect": "合",
        "statement": "1644年入关初期清廷以招抚安民为先，剃发令、圈地、投充与逃人法等大规模推行为1644年之后的条件性发展，其走向取决于抵抗、军需与满汉官员的互动。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "剃发与圈地不能写成1644年已经全面施行。",
        "trend": {
          "direction": "stable",
          "evidence": "剃发与圈地不能写成1644年已经全面施行。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "剃发、圈地与满汉关系（1644年后，条件性）"
          }
        ]
      },
      {
        "id": "fact.mq.kangqian",
        "region_id": "OZ-01",
        "domain": "康乾与晚清（后起）",
        "aspect": "合",
        "statement": "康熙、乾隆时期的局面与1840年后的变局均在1644年之后一百多年才出现，只是条件性后起，不是甲申之年的既成事实。",
        "evidence": "《明史》《清实录》《国榷》《甲申传信录》。",
        "carrier": [
          "actor.mq.ming",
          "actor.mq.qing",
          "actor.mq.shun"
        ],
        "constraint": "不得把康乾或1840年后的结果当作1644年的处境。",
        "trend": {
          "direction": "stable",
          "evidence": "不得把康乾或1840年后的结果当作1644年的处境。"
        },
        "valid_from": 1644,
        "valid_to": 1912,
        "sources": [
          {
            "label": "《明史》《清实录》《国榷》《甲申传信录》；顾诚《南明史》",
            "note": "康乾与晚清（后起）"
          }
        ]
      }
    ],
    "registers": [
      {
        "region": "OZ-01",
        "register": "grain_tax",
        "value": 0,
        "unit": "石（田赋/漕粮，试点估算）",
        "year": 1644,
        "basis": "明末田赋加派与漕粮额。",
        "note": "1644年田赋"
      },
      {
        "region": "OZ-01",
        "register": "silver",
        "value": 0,
        "unit": "两（加派/追赃，试点估算）",
        "year": 1644,
        "basis": "辽饷、剿饷。",
        "note": "1644年白银流动的年度估算。"
      }
    ],
    "flows": [
      {
        "id": "flow.east-asia-core.ming-qing.grain_tax",
        "region": "OZ-01",
        "register": "grain_tax",
        "op": "add",
        "value": 200,
        "unit": "石（田赋/漕粮，试点估算）",
        "requires": [
          "fact.mq.ming",
          "fact.mq.nanming"
        ],
        "startYear": 1644,
        "endYear": 1912,
        "note": "以明廷田赋漕粮、三饷加派与南明田赋征收为基础的年度谷物当量流量，试点估算。",
        "evidence_refs": [
          "《明史》《清实录》《国榷》《甲申传信录》",
          "顾诚《南明史》"
        ]
      },
      {
        "id": "flow.east-asia-core.ming-qing.silver",
        "region": "OZ-01",
        "register": "silver",
        "op": "add",
        "value": 120,
        "unit": "两（加派/追赃，试点估算）",
        "requires": [
          "fact.mq.shun",
          "fact.mq.qing"
        ],
        "startYear": 1644,
        "endYear": 1912,
        "note": "以大顺追赃助饷、清军军需与降将赏赐为基础的白银年度流量，条件性、试点估算。",
        "evidence_refs": [
          "《明史》《清实录》《国榷》《甲申传信录》",
          "顾诚《南明史》"
        ]
      }
    ]
  }
};
export default SEAT_VARIANT;
