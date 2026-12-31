// W10 变体（618）；只删/并描述与重复，字段/规则/数值/来源保留。
export const SEAT_VARIANT = {
  "seat": {
    "id": "seat.east-asia-core.tang-song",
    "dossier_ref": "dossier.east-asia-core.tang-song.618",
    "area_era_ref": "OZ-01-B3",
    "start_year": 618,
    "entry_year": 618,
    "entry_period": "E4",
    "arena": {
      "forums": [
        {
          "id": "venue.tang.changan",
          "name": "长安—武德朝皇宫、三省与宫城。",
          "note": "618年起唐朝以长安为都城。"
        }
      ],
      "vetoes": [
        {
          "who": "李渊（唐王。",
          "note": "李渊以关中为根本。"
        },
        {
          "who": "府兵农户、均田民。",
          "note": "府兵农户希望新朝轻徭薄赋。"
        }
      ]
    },
    "ruling_coalition": [
      {
        "name": "李渊（唐王/唐高祖）与关陇军事贵族。",
        "role": "李渊在太原起兵后西入关中。"
      },
      {
        "name": "隋旧官僚。",
        "role": "旧官僚掌握律令与文书。"
      }
    ],
    "initial_goal_cluster_refs": [
      "goal.tang.order"
    ],
    "initial_current_refs": [
      "current.tang.liyuan-order",
      "current.tang.land-order"
    ],
    "in_force_policies": [
      "clause.tang.renting"
    ],
    "actor_refs": [
      "actor.tang.liyuan",
      "actor.tang.officials",
      "actor.tang.people"
    ],
    "entry_card": {
      "who_rules": "618年李渊在长安称帝，建立唐朝，年号武德。",
      "promise": "李渊承诺结束隋末苛政、恢复秩序与农桑：约束军队、招抚流散人口，沿用三省六部、府兵、均田与租庸调制度重建户籍和赋税。",
      "who_waits_for_failure": "关东群雄等待唐朝未稳时扩张。",
      "debts": [
        "对百姓承诺停止过度征发。",
        "对关陇功臣与归降者承诺官爵。",
        "对东突厥按约交付贡赋。",
        "对隋旧官僚与士人保留律令和仕进机会。"
      ],
      "bottlenecks": [
        {
          "fact": "fact.tang.liyuan",
          "note": "618年李渊已在长安称帝并控制关中。"
        },
        {
          "fact": "fact.tang.land",
          "note": "府兵"
        },
        {
          "fact": "fact.tang.turk",
          "note": "东突厥势力强盛。"
        }
      ],
      "undercurrents": [
        "关陇功臣与山东。",
        "府兵",
        "东突厥的称臣与贡赋安排并不稳定。"
      ],
      "paths": [
        "先固关中、招抚旧官僚和流民。",
        "在战争中沿袭隋制并调整府兵。",
        "对东突厥先以称臣贡赋换取后方安定。"
      ],
      "regions": [
        "OZ-01",
        "OZ-01-B3"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": {
      "start_year": 618,
      "end_year": 907,
      "label": "唐初武德：李渊建国。",
      "note": "变体从618年李渊在长安称帝。"
    },
    "visibility": {
      "default": "court",
      "note": "以李渊"
    },
    "composite_note": "以李渊集团、隋旧官僚。",
    "evidence": [
      {
        "id": "ev.east-asia-core.tang-song.618",
        "statement": "618年唐初武德：李渊建国。",
        "evidence_status": "debated",
        "source_refs": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
          "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.east-asia-core.tang-song.618",
        "question": "618年李渊在长安称帝应如何评价。",
        "positions": "传统正史强调李渊父子平定群雄。",
        "note": "本变体把618年写成武德初年的实际处境。"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "以李渊集团、隋旧官僚。",
      "composite_part": "府兵农户、流民、工匠。"
    },
    "source_confidence": "medium",
    "notes": "W10 多年入局变体（618）。"
  },
  "dossier": {
    "id": "dossier.east-asia-core.tang-song.618",
    "names": {
      "endonym": "唐（618年李渊称帝，年号武德）。",
      "exonyms": [
        "唐朝/唐王/武德（618年）。",
        "《旧唐书》《新唐书》《资治通鉴》。"
      ],
      "period": "618—907年（本变体取618年李渊建唐，贞观。"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "以李渊集团、隋旧官僚。",
      "composite_part": "府兵农户、流民、工匠。"
    },
    "real_name_status": "attested",
    "composite_provenance": "依据《旧唐书》《新唐书》《资治通鉴》《唐律疏议》等传世文献。",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "李渊、李世民、裴寂、王世充、窦建德。",
    "region_refs": [
      "OZ-01",
      "SR-01-01",
      "SR-01-02"
    ],
    "production_facts": [
      "fact.tang.liyuan",
      "fact.tang.land",
      "fact.tang.turk",
      "fact.tang.institutions",
      "fact.tang.zhenguan"
    ],
    "relation_instances": [
      "relation.tang.land",
      "relation.tang.turk"
    ],
    "tradition_refs": [
      "tradition.tang.laws",
      "tradition.tang.guanlong"
    ],
    "actor_refs": [
      "actor.tang.liyuan",
      "actor.tang.officials",
      "actor.tang.people"
    ],
    "institution_refs": [
      "institution.tang.wude-state"
    ],
    "internal_differences": [
      {
        "cleavage": "李渊与关陇功臣、隋旧官僚之间。",
        "note": "武将功臣与旧官僚的合作支撑了建国。",
        "evidence": "《旧唐书》《新唐书》。"
      },
      {
        "cleavage": "功臣集团与宗室内部之间。",
        "note": "李渊依靠宗室和太原旧部掌兵。",
        "evidence": "正史与《资治通鉴》。"
      },
      {
        "cleavage": "府兵农户、逃户与地方豪强之间。",
        "note": "农户承担赋役兵役。",
        "evidence": "《唐律疏议》与敦煌吐鲁番文书。"
      }
    ],
    "conflicts": [
      {
        "id": "conflict.east-asia-core.tang-song.618",
        "when": "618年至统一完成前后。",
        "between": "李渊（唐王/唐高祖）与关陇功臣。",
        "issue": "李渊在长安称帝控制关中。",
        "outcome": "李渊逐次用兵削平群雄。",
        "evidence_status": "debated",
        "note": "正史多从唐朝立场记述平定群雄。"
      }
    ],
    "external_links": [
      {
        "ref": "NET-01",
        "name": "关中—关东—草原。",
        "note": "长安与关中经河东、河南。"
      }
    ],
    "succession_graph": [
      {
        "from": "隋末群雄并立与李渊太原起兵（618年之前）。",
        "to": "武德朝建立与后来的统一（618年以后）。",
        "year": 618,
        "type": "开国与后来的统一",
        "note": "618年李渊称帝是起点。",
        "condition": "统一与制度成功能否成功取决于军事。"
      }
    ],
    "seat_refs": [
      "seat.east-asia-core.tang-song"
    ],
    "currents_by_era": [
      {
        "era": "B3/E4（618入局）",
        "current_ref": "current.tang.liyuan-order",
        "note": "李渊开国秩序：关陇军事贵族。"
      },
      {
        "era": "B3/E4（618入局）",
        "current_ref": "current.tang.land-order",
        "note": "府兵、均田与租庸调。"
      }
    ],
    "sources": [
      {
        "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
        "type": "primary",
        "note": "唐代国史由后世编纂，记载李渊称帝、武德政局与律令制度，对功臣皇帝有正统叙事色彩，对赋役和地方社会记载有限。"
      },
      {
        "label": "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
        "type": "secondary",
        "note": "提出隋唐制度渊源与关陇集团等问题，影响深远，也有学者质疑“集团”概念。"
      },
      {
        "label": "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979",
        "type": "secondary",
        "note": "研究隋唐建国、李渊起兵、唐初政治与突厥关系，侧重政治制度，解释各有不同。"
      },
      {
        "label": "墓志、敦煌吐鲁番文书与考古研究",
        "type": "secondary",
        "note": "反映唐初官员、军府、户籍与农户的实际处境，资料零散、解释有争议。"
      }
    ],
    "evidence": [
      {
        "id": "ev.dossier.east-asia-core.tang-song.618",
        "statement": "依据《旧唐书》《新唐书》《资治通鉴》《唐律疏议》等传世文献。",
        "evidence_status": "debated",
        "source_refs": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
          "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.dossier.east-asia-core.tang-song.618",
        "question": "618年李渊在长安称帝应如何评价。",
        "positions": "传统正史强调李渊父子平定群雄。",
        "note": "本变体把618年写成武德初年的实际处境。"
      }
    ],
    "source_confidence": "medium",
    "recorded_by": [
      {
        "who": "《旧唐书》《新唐书》《资治通鉴》的编纂者与后世史臣；墓志碑刻的撰者多为官员、文人与家属；现代研究者如陈寅恪、Twitchett、Wechsler 等。",
        "perspective": "正史主要站在唐代朝廷和后世士大夫立场，强调开国功业与正统；墓志多美化墓主；现代研究从制度、社会史和政治史角度提出不同解释。"
      }
    ],
    "silences": [
      {
        "who": "府兵农户、村社农民、流民、工匠。",
        "what": "他们如何承担租庸调与兵役。",
        "why": "这些人群多数不识字或未进入史料。",
        "evidence_status": "inferred",
        "recorded_by": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
          "现代研究"
        ],
        "perspective": "史料与后世研究视角。"
      }
    ],
    "silences_note": "涉及府兵农户、流民。",
    "counterfactual_marks": [
      {
        "mark": "如果李渊未能在618年稳定关中或处理继承与功臣矛盾。",
        "status": "counterfactual"
      }
    ],
    "must_not_collapse": [
      "不能把618年写成唐朝已经统一全国或贞观之治、开元盛世已经到来。",
      "不能把李渊写成仅靠天命的“神授君主”，也不能写成毫无建树的傀儡。",
      "不能把均田、府兵与租庸调写成已经完备、人人平等或毫无强制的制度。",
      "不能忽略府兵农户、村社、工匠、流民和妇女儿童在统一战争与赋役中的承担、逃亡与抵抗。"
    ],
    "key_debates": [
      {
        "debate": "李渊在武德前期是否积极主政，如何评价其开国功业与李世民的作用。",
        "positions": "正史有李渊起兵为李世民、刘文静推动之说，也有史家指出李渊实为主谋。"
      },
      {
        "debate": "武德朝的关陇集团、隋旧官僚与山东江南士族的权力关系。",
        "positions": "陈寅恪提出关陇集团说，后继学者讨论其范围与凝聚力。"
      },
      {
        "debate": "618年统一与赋役的性质。",
        "positions": "唐代官方叙事强调平乱开国，现代研究关注战争成本、府兵农户负担与地方豪强角色。"
      }
    ],
    "sensitivity_notes": [
      "618年人口、田亩。",
      "战争",
      "李渊和唐朝的正统叙事来自后世史书。"
    ],
    "avoid_list": [
      "不能把618年写成“贞观已到/开元盛世已到/安史已到/唐朝已统一/天下太平/必然”。",
      "不能把李渊。",
      "不能用现代民族国家或阶级道德框架直接套用隋唐易代。"
    ],
    "notes": "W10 变体（618）；篇幅 4–9k 汉字。"
  },
  "objects": {
    "conditions": {
      "fact.tang.liyuan": true,
      "fact.tang.land": true,
      "fact.tang.turk": true,
      "fact.tang.institutions": true,
      "fact.tang.zhenguan": false
    },
    "actors": [
      {
        "id": "actor.tang.liyuan",
        "name": "李渊（唐王，618年称帝为唐高祖）—关陇军事贵族—宗室功臣、隋旧官僚与关东群雄。",
        "archetype": [
          "ruling_coalition"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "李渊出身关陇军事贵族。",
          "org": "李渊宗室。"
        },
        "resources": [
          "宗室功臣与关陇军事贵族的支持",
          "隋朝三省六部与律令文书体系",
          "关中、河东的府兵与粮仓道路"
        ],
        "organization": {
          "type": "李渊宗室、关陇功臣与太原旧部构成武德政权的核心，三省六部与州县官僚负责行政执行。",
          "reach": "618年控制关中、河东及部分中原。",
          "note": "李渊依靠宗室功臣掌兵。"
        },
        "channels": [
          {
            "name": "经三省六部向州县下达诏令与律令。"
          },
          {
            "name": "凭军府和行军总管调集府兵。"
          }
        ],
        "exit_options": [
          "关东战事不利将动摇新朝威望。",
          "东突厥改变态度或改变后方形势。",
          "功臣宗室内部争权影响政局。"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "平定群雄，确立唐朝正统。",
          "以官爵土地酬劳功臣和归降者。",
          "恢复户籍与农业生产。"
        ],
        "red_lines": [
          "不可轻弃关中根本。",
          "不能坐视功臣拥兵自重或宗室相争。",
          "避免与突厥、群雄同时全面开战。"
        ],
        "posture": "李渊以关中为根本，一面暂时向突厥称臣以安后方，一面沿隋制建立制度并逐次削平群雄。",
        "alliances": [],
        "rivals": [
          {
            "name": "王世充与洛阳集团。"
          },
          {
            "name": "窦建德与河北义军。"
          },
          {
            "name": "东突厥可汗及其支持的地方势力。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.liyuan.618",
            "statement": "李渊（唐王。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ]
      },
      {
        "id": "actor.tang.officials",
        "name": "隋旧官僚与士人—三省六部、律令与科举—关陇、山东和江南士族。",
        "archetype": [
          "intermediary_executor"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "留任或归附唐朝的隋朝官员。",
          "org": "三省六部、御史台。"
        },
        "resources": [
          "熟悉律令、文书与财政的旧吏",
          "门阀声望与地方关系网络",
          "隋朝留下的户籍与行政档案"
        ],
        "organization": {
          "type": "三省六部、御史台、州县衙门与士族网络承担行政与招抚，是新朝运转不可缺少的力量。",
          "reach": "长安、洛阳、山东、江南。",
          "note": "旧官僚愿意服务新朝。"
        },
        "channels": [
          {
            "name": "经三省六部与州县衙门执行律令。"
          },
          {
            "name": "经荐举、征召与科举选拔士人。"
          }
        ],
        "exit_options": [
          "仕途受阻则观望或投靠他方。",
          "地方士族或豪强可另寻庇护。"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "恢复律令和官员铨选。",
          "保留门第与仕进机会。",
          "保障财产和地方秩序。"
        ],
        "red_lines": [
          "不能废除律令官制。",
          "不能纵兵劫掠士人及地方秩序。"
        ],
        "posture": "旧官僚为武德政权提供行政技术和合法性，也借此换取官位与秩序保障。",
        "alliances": [],
        "rivals": [
          {
            "name": "不守律令的军功集团。"
          },
          {
            "name": "威胁其官位与土地的割据势力。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.officials.618",
            "statement": "隋旧官僚与士人—三省六部。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ]
      },
      {
        "id": "actor.tang.people",
        "name": "府兵农户、均田民、工匠与流民—租庸调、兵役与村社。",
        "archetype": [
          "producer"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "承担均田授受。",
          "org": "以村社、乡里和军府为组织单位。"
        },
        "resources": [
          "均田民户的田亩与家庭劳力",
          "村社和乡里组织",
          "妇女儿童的家庭生产与纺织"
        ],
        "organization": {
          "type": "以村社、乡里和军府为组织单位，通过户籍、田亩与兵役联系国家与农户。",
          "reach": "关中、河东、河南。",
          "note": "农户愿意合作的条件是田亩和生计有保障。"
        },
        "channels": [
          {
            "name": "由户籍与军府点集兵役。"
          },
          {
            "name": "由乡里和村社催征租庸调。"
          }
        ],
        "exit_options": [
          "逃亡、流散或投附豪强。",
          "隐匿户口、欠税抗拒过重赋役。",
          "聚众反抗或参加群雄。"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "战后安定与田亩保障。",
          "赋役有度、不误农时。",
          "家庭与子女的生存。"
        ],
        "red_lines": [
          "不能承受长期战事和过重徭役。",
          "土地被夺或摊派不公将引起逃散。"
        ],
        "posture": "府兵农户希望新朝轻徭薄赋、保障田亩。",
        "alliances": [],
        "rivals": [
          {
            "name": "战乱中的掳掠者。"
          },
          {
            "name": "苛敛的胥吏和兼并土地的豪强。"
          },
          {
            "name": "过度征发的军队与官府。"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.people.618",
            "statement": "府兵农户、均田民。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ]
      }
    ],
    "relations": [
      {
        "id": "relation.tang.land",
        "region_id": "OZ-01",
        "sector": "国家与府兵农户之间的均田。",
        "type": "武德政权与编户农户、村社之间的赋役—兵役—保障关系（草创）",
        "fields": {
          "possession_control": "国家通过均田。",
          "labor_coercion_consent": "租庸调",
          "surplus_extraction": "国家主要从租庸调与地方贡赋取得粮赋。",
          "exchange_credit_redistribution": "粮、绢布与马匹在军需。",
          "membership_exit": "农户多以家族、村社为归属。",
          "legitimation_opposition": "新朝以“恢复秩序。"
        },
        "terms": [
          "李渊政权与府兵农户。",
          "均田、租庸调与府兵兵役。",
          "村社、户籍与地方豪强。"
        ],
        "predominance": {
          "status": "618年国家与农户关系处于战后重建阶段，制度沿用隋制，执行依赖地方，财政与兵源均不宽裕。",
          "basis": "《旧唐书·食货志》《新唐书·兵志》《唐律疏议》与敦煌吐鲁番文书。"
        },
        "coexistence": {
          "with": "relation.tang.turk",
          "mode": "与突厥关系相互牵制。"
        },
        "reversal_paths": [
          "战事延长使赋役加重、农户逃亡。",
          "豪强隐占土地和人口使国家编户减少。",
          "统一后重新调整军府与赋役制度。"
        ],
        "recent_changes": [
          "618年李渊称帝后。"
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
            "fact.tang.liyuan",
            "fact.tang.land"
          ],
          "note": "以租庸调。"
        },
        "sources": [
          {
            "label": "《旧唐书·食货志》《新唐书·兵志》《唐律疏议》；陈寅恪、Twitchett。",
            "note": "国家与府兵农户之间的均田、租庸调与兵役关系；评价与史实争议并存。"
          }
        ]
      },
      {
        "id": "relation.tang.turk",
        "region_id": "OZ-01",
        "sector": "唐初与东突厥之间的称臣、贡赋。",
        "type": "唐与东突厥的称臣纳贡与和战关系（武德初年）",
        "fields": {
          "possession_control": "东突厥凭实力要求中原称臣并索取贡赋。",
          "labor_coercion_consent": "唐边民承担部分贡赋与掠边损失。",
          "surplus_extraction": "唐朝输送绢帛财物换取和平与马匹。",
          "exchange_credit_redistribution": "马匹",
          "membership_exit": "双方以可汗、皇帝。",
          "legitimation_opposition": "唐廷内部对和战有不同意见。"
        },
        "terms": [
          "唐朝与东突厥可汗。",
          "称臣、贡赋与互市。",
          "边郡民众与突厥牧户。"
        ],
        "predominance": {
          "status": "618年前后东突厥强势，唐朝以称臣纳贡换取后方安定，关系随内部政治与军力消长而调整。",
          "basis": "《旧唐书·突厥传》《新唐书·突厥传》《资治通鉴》。"
        },
        "coexistence": {
          "with": "relation.tang.land",
          "mode": "与内部赋役关系并存。"
        },
        "reversal_paths": [
          "突厥内部继承斗争削弱其控制。",
          "唐朝统一后调整对突厥政策。",
          "边境冲突与盟誓交替。"
        ],
        "recent_changes": [
          "李渊起兵及建国前后即与东突厥有称臣。"
        ],
        "settlement": {
          "region": "OZ-01",
          "register": "horses",
          "rates": {
            "extraction": 0.3,
            "incentive": 0.35,
            "coercion": 0.35
          },
          "requires": [
            "fact.tang.liyuan",
            "fact.tang.turk"
          ],
          "note": "以称臣贡赋。"
        },
        "sources": [
          {
            "label": "《旧唐书·突厥传》《新唐书·突厥传》；Twitchett、Wechsler。",
            "note": "唐初与东突厥之间的称臣、贡赋、互市与掠边关系；评价与史实争议并存。"
          }
        ]
      }
    ],
    "institutions": [
      {
        "id": "institution.tang.wude-state",
        "type": "武德政权：关陇军事贵族、隋旧官僚与府兵农户的结合（618年）",
        "carrier": "李渊、李氏宗室、关陇功臣。",
        "rules": [
          "李渊以皇帝身份统领三省六部与州县，通过律令、诏令和任免维持统治。",
          "朝廷沿用隋朝均田、租庸调与府兵，以户籍和军府组织赋役与兵役，具体执行依赖州县和乡里。",
          "官员与士人通过征召、荐举和初步科举进入仕途，新朝借此吸纳隋旧官僚与地方精英。"
        ],
        "resources": [
          "李唐宗室与关陇军事贵族的武装支持",
          "三省六部、州县衙门与隋朝档案",
          "关中府兵、粮仓和交通道路"
        ],
        "venue_refs": [
          "venue.tang.changan"
        ],
        "creation_conditions": [
          "fact.tang.liyuan",
          "fact.tang.institutions"
        ],
        "evidence": [
          {
            "id": "ev.inst.tang.wude-state.618",
            "statement": "武德政权：关陇军事贵族。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "武德政权以官爵、土地和军功酬劳宗室功臣与归降者，李渊及亲族掌握军政要职。",
              "who_benefits": "李渊宗室与关陇功臣。",
              "who_bears": "府兵农户。",
              "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
              "consequence": "功臣与新朝结合巩固了建国。"
            }
          ],
          "co_optation": [
            {
              "trigger": "新朝留用隋朝三省六部与地方官僚，并通过征召、荐举和科举招纳山东、江南士人。",
              "who_benefits": "隋旧官僚。",
              "who_bears": "府兵农户与地方胥吏。",
              "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
              "consequence": "旧官僚带来行政技术和合法性。"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世史书称618年为“天命所归”的唐朝开国，现代研究更关注关陇集团、旧官僚选择与统一战争的代价。",
              "who_benefits": "后世史家。",
              "who_bears": "府兵农户。",
              "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
              "consequence": "618年既被记作开国之始。"
            }
          ],
          "corruption": [
            {
              "trigger": "建国后官位、土地和军权分配引发摩擦，李氏宗室围绕继承权的矛盾逐渐积累。",
              "who_benefits": "李氏宗室与得势功臣。",
              "who_bears": "府兵农户和无实权的普通官僚。",
              "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
              "consequence": "618年的团结以共同对敌为基础。"
            }
          ]
        },
        "notes": "武德政权既有建国能力。"
      }
    ],
    "venues": [
      {
        "id": "venue.tang.changan",
        "name": "长安—武德朝皇宫、三省与宫城。",
        "who_enters": [
          "李渊及李氏宗室。",
          "三省六部官员与隋旧官僚、士人。",
          "各地使者与归降群雄代表。",
          "府兵、工匠和宫廷服役者。"
        ],
        "procedure": [
          "皇帝与宰臣在三省议政。",
          "朝廷接见地方来使。",
          "府兵宿卫京师。"
        ],
        "veto_points": [
          "关陇功臣对军政要职的要求。",
          "隋旧官僚对律令和行政程序的坚持。",
          "战乱与群雄割据使诏令难以贯彻到关东。"
        ],
        "scope": "618年起唐朝以长安为都城。",
        "records_leakage": {
          "records": "《旧唐书》《新唐书》《资治通鉴》与唐代墓志记录朝廷决策与官员活动。",
          "leakage": "府兵农户、工匠。"
        },
        "active_when": [
          "618年起武德朝以长安为政治中心。"
        ],
        "evidence": [
          {
            "id": "ev.venue.tang.changan.618",
            "statement": "618年起唐朝以长安为都城。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ],
        "notes": "长安是皇帝。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.tang.laws",
        "local_name": "隋唐律令、礼法与士人经学（618年沿袭与调整）。",
        "category": "ritual_law",
        "provenance": {
          "period": "618—907（变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "官员和士人在官学。"
          ],
          "written": [
            "《唐律疏议》与隋唐律令礼书。"
          ]
        },
        "symbols": [
          "律、令、格、式。",
          "礼制与儒家经典。",
          "士人与门阀的经学传承。"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "律令、礼法与士人经学。"
        ],
        "carriers": [
          "李渊与武德政权。",
          "隋旧官僚、士人与门阀。"
        ],
        "institutions": [
          {
            "name": "隋唐律令与礼法体系。"
          }
        ],
        "status": {
          "state": "618年唐朝大体沿用隋朝律令、礼制和官学，并逐步修订以适应新朝。士人和旧官僚凭律令、经学进入仕途，门阀也借礼法和经学维持地位。",
          "evidence": "隋唐律令、礼法与士人经学（618年沿袭与调整）；史料与研究解读不一。"
        },
        "reinterpretation_evidence": [
          "后世把唐律视为中华法系典范。"
        ],
        "translation_chain": [
          {
            "chain_id": "w10.tang.laws",
            "locale": "长安",
            "original": "隋唐律令。",
            "translated": "官员",
            "period": "618—907",
            "carriers": [
              "李渊与武德政权。",
              "隋旧官僚、士人与门阀。"
            ],
            "note": "唐代律令在618年后仍继续修订。"
          }
        ],
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "隋唐律令、礼法与士人经学（618年沿袭与调整）：后世与研究者有不同解读。"
          }
        ],
        "linked_currents": [
          "current.tang.liyuan-order"
        ],
        "misreadings": [
          "把隋唐律令和礼法当作已经完备。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年已具，作为该年的既存传统与观念资源。",
          "path": "seat.east-asia-core.tang-song 618 初始传统",
          "seat_refs": [
            "seat.east-asia-core.tang-song"
          ],
          "year_window": [
            618,
            907
          ]
        }
      },
      {
        "id": "tradition.tang.guanlong",
        "local_name": "关陇军事贵族的尚武传统、功臣记忆与宗族观念。",
        "category": "custom",
        "provenance": {
          "period": "618—907（变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "宗族长辈与旧部传述功臣事迹和部曲关系。"
          ],
          "written": [
            "《旧唐书》《新唐书》功臣传。"
          ]
        },
        "symbols": [
          "关陇门第与军功。",
          "李氏宗族与祖先祭祀。",
          "太原起兵的功臣记忆。"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "关陇军事贵族、军功与宗族。"
        ],
        "carriers": [
          "李渊与李氏宗族。",
          "关陇军事贵族与功臣旧部。"
        ],
        "institutions": [
          {
            "name": "关陇军事贵族与功臣集团。"
          }
        ],
        "status": {
          "state": "618年李渊集团以关陇军事贵族的门第、军功与宗族纽带凝聚力量；功臣之间有共同起兵的认同，也在官爵、土地和继承权上竞争。",
          "evidence": "关陇军事贵族的尚武传统、功臣记忆与宗族观念；史料与研究解读不一。"
        },
        "reinterpretation_evidence": [
          "官方叙事强调功臣与皇室同心辅佐。"
        ],
        "translation_chain": [
          {
            "chain_id": "w10.tang.guanlong",
            "locale": "关中军府、宗族与功臣之家。",
            "original": "关陇军事贵族的尚武传统。",
            "translated": "李唐宗室。",
            "period": "618—907",
            "carriers": [
              "李渊与李氏宗族。",
              "关陇军事贵族与功臣旧部。"
            ],
            "note": "关陇集团的身份与记忆在唐建立后继续影响政治。"
          }
        ],
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "关陇军事贵族的尚武传统、功臣记忆与宗族观念：后世与研究者有不同解读。"
          }
        ],
        "linked_currents": [
          "current.tang.land-order"
        ],
        "misreadings": [
          "把关陇集团写成铁板一块或纯为私利的武人集团。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年已具，作为该年的既存传统与观念资源。",
          "path": "seat.east-asia-core.tang-song 618 初始传统",
          "seat_refs": [
            "seat.east-asia-core.tang-song"
          ],
          "year_window": [
            618,
            907
          ]
        }
      }
    ],
    "currents": [
      {
        "id": "current.tang.liyuan-order",
        "context": {
          "region": "OZ-01",
          "era": "B3",
          "year": 618,
          "band_id": "B3",
          "seat": "seat.east-asia-core.tang-song",
          "society": "长安朝廷、关陇军事贵族。",
          "conditions": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ],
          "carriers": [
            "actor.tang.liyuan",
            "actor.tang.officials",
            "actor.tang.people"
          ]
        },
        "local_name": "李渊开国秩序：关陇军事贵族、隋旧官僚与群雄并立。",
        "gloss": "618年李渊在长安称帝，以关陇军事贵族和隋旧官僚为基础建立武德政权。",
        "claims": {
          "authority": "皇权属于李渊及其李氏宗族。",
          "obligation": "官员应服从律令治理州县。",
          "wealth_labor": "财富与劳力以土地和农户为基础。",
          "family_gender": "宗族和家庭是伦理与责任单位。",
          "sacred_ritual": "国家以皇帝名义主持郊庙祭祀和祖先崇拜。",
          "membership": "成员资格以编户。"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.tang.laws",
            "tradition.tang.guanlong"
          ],
          "concept_refs": [
            "term.early.ancestor-rites",
            "term.early.sacred-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
            "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》。"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ]
        },
        "linked_traditions": [
          "tradition.tang.laws",
          "tradition.tang.guanlong"
        ],
        "interface_hooks": [],
        "carriers": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "organizations": [
          {
            "name": "李渊朝廷与三省六部。"
          },
          {
            "name": "关陇功臣与行军总管。"
          }
        ],
        "institutions": [
          {
            "name": "武德政权与府兵州县体制。"
          }
        ],
        "channels": [
          {
            "name": "诏令与律令经三省六部下达州县。"
          },
          {
            "name": "军府与行军总管调动兵力。"
          }
        ],
        "patrons": [
          {
            "name": "李渊与李氏宗室。"
          },
          {
            "name": "关陇军事贵族与隋旧官僚。"
          }
        ],
        "actions": [
          {
            "name": "李渊称帝并建立三省六部等机构。"
          },
          {
            "name": "沿袭均田、租庸调与府兵。"
          },
          {
            "name": "招纳隋旧官僚并削平关东群雄。"
          }
        ],
        "texts_slogans": [
          "结束隋末苛政，恢复秩序和农桑。",
          "沿用隋制以安天下。"
        ],
        "stance_to": {
          "relation": "武德政权与编户农户。",
          "goal": "支持“唐初武德：李渊建国。",
          "policy": "支持入口模板 policy.tang.juntian 与在行条款 policy.tang.renting 的方向。"
        },
        "allies": [
          {
            "name": "关陇军事贵族与太原旧部。"
          },
          {
            "name": "隋旧官僚、士人与归降群雄。"
          }
        ],
        "opponents": [
          {
            "name": "王世充、窦建德等关东群雄。"
          },
          {
            "name": "东突厥可汗。"
          },
          {
            "name": "抗拒赋役或逃亡的编户民。"
          }
        ],
        "repression": [
          {
            "note": "新朝以户籍。"
          }
        ],
        "co_optation": [
          {
            "note": "李渊以官爵、土地。"
          }
        ],
        "factions": [
          {
            "name": "李氏宗室与关陇功臣。"
          },
          {
            "name": "隋旧官僚与士人。"
          },
          {
            "name": "府兵农户与流民。"
          }
        ],
        "recent_evidence": [
          "618年李渊在长安称帝，改元武德。",
          "府兵与租庸调沿用隋制。"
        ],
        "appears_if": [
          "fact.tang.liyuan",
          "fact.tang.institutions"
        ],
        "cannot_if": [],
        "status": {
          "state": "618年武德政权在关中建立并逐步向关东扩展，具备皇帝、律令与官僚制度，但尚未统一全国，军事重心是平定群雄和防备东突厥。",
          "evidence": "李渊开国秩序：关陇军事贵族、隋旧官僚与群雄并立；参见所引研究。"
        },
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "type": "secondary",
            "note": "李渊开国秩序：关陇军事贵族、隋旧官僚与群雄并立：史料与研究的解读存在差异。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年入场即具条件（fact.tang.liyuan、fact.tang.institutions）。",
          "path": "seat.east-asia-core.tang-song 618 初始思潮",
          "seat_refs": [
            "seat.east-asia-core.tang-song"
          ],
          "year_window": [
            618,
            626
          ]
        }
      },
      {
        "id": "current.tang.land-order",
        "context": {
          "region": "OZ-01",
          "era": "B3",
          "year": 618,
          "band_id": "B3",
          "seat": "seat.east-asia-core.tang-song",
          "society": "府兵农户、均田编户、村社父老。",
          "conditions": [
            "fact.tang.land",
            "fact.tang.institutions"
          ],
          "carriers": [
            "actor.tang.people",
            "actor.tang.officials"
          ]
        },
        "local_name": "府兵、均田与租庸调：农户生计和村社秩序。",
        "gloss": "618年唐朝在关中及所占地区恢复均田授受、户籍和租庸调，并以军府点集府兵。",
        "claims": {
          "authority": "地方秩序由州县官员和乡里胥吏组织。",
          "obligation": "编户农户承担租庸调。",
          "wealth_labor": "农耕、纺织和劳役是财富来源。",
          "family_gender": "家庭和村社是生计与责任单位。",
          "sacred_ritual": "村社和家族的祖先祭祀。",
          "membership": "成员资格以编户为准，逃亡。"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.tang.laws",
            "tradition.tang.guanlong"
          ],
          "concept_refs": [
            "term.early.ancestor-rites",
            "term.early.sacred-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
            "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》。"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.tang.land",
            "fact.tang.institutions"
          ]
        },
        "linked_traditions": [
          "tradition.tang.laws",
          "tradition.tang.guanlong"
        ],
        "interface_hooks": [],
        "carriers": [
          "actor.tang.people",
          "actor.tang.officials"
        ],
        "organizations": [
          {
            "name": "村社、乡里与军府。"
          },
          {
            "name": "州县胥吏与地方豪强。"
          }
        ],
        "institutions": [
          {
            "name": "均田、租庸调与府兵制度。"
          }
        ],
        "channels": [
          {
            "name": "户籍与乡里催征。"
          },
          {
            "name": "军府点集兵役。"
          }
        ],
        "patrons": [
          {
            "name": "州县官员与乡里父老。"
          },
          {
            "name": "地方豪强。"
          }
        ],
        "actions": [
          {
            "name": "推行均田授受和户籍登记。"
          },
          {
            "name": "征收租庸调并点集府兵。"
          },
          {
            "name": "组织村社互助与灾荒救济。"
          }
        ],
        "texts_slogans": [
          "均田有田，赋役有度。",
          "府兵自备资粮，守卫乡里与国家。"
        ],
        "stance_to": {
          "relation": "武德政权与编户农户。",
          "goal": "支持“唐初武德：李渊建国。",
          "policy": "支持入口模板 policy.tang.juntian 与在行条款 policy.tang.renting 的方向。"
        },
        "allies": [
          {
            "name": "村社农户与宗族。"
          },
          {
            "name": "愿意维持秩序的地方官和村老。"
          }
        ],
        "opponents": [
          {
            "name": "苛敛胥吏与兼并土地的豪强。"
          },
          {
            "name": "战乱中的掳掠者。"
          },
          {
            "name": "拒绝承担赋役的逃户。"
          }
        ],
        "repression": [
          {
            "note": "国家以户籍。"
          }
        ],
        "co_optation": [
          {
            "note": "国家以授田。"
          }
        ],
        "factions": [
          {
            "name": "府兵农户与村社。"
          },
          {
            "name": "州县胥吏与地方豪强。"
          },
          {
            "name": "工匠与流民。"
          }
        ],
        "recent_evidence": [
          "618年前后关中农业待恢复。",
          "租庸调与府兵征发在武德年间逐步恢复调整。"
        ],
        "appears_if": [
          "fact.tang.land",
          "fact.tang.institutions"
        ],
        "cannot_if": [],
        "status": {
          "state": "618年关中及所占地区农业秩序正在恢复，均田、租庸调与府兵已经启动，但户籍不完整、执行不均衡。",
          "evidence": "府兵、均田与租庸调：农户生计和村社秩序；参见所引研究。"
        },
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "type": "secondary",
            "note": "府兵、均田与租庸调：农户生计和村社秩序：史料与研究的解读存在差异。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年入场即具条件（fact.tang.land、fact.tang.institutions）。",
          "path": "seat.east-asia-core.tang-song 618 初始思潮",
          "seat_refs": [
            "seat.east-asia-core.tang-song"
          ],
          "year_window": [
            618,
            626
          ]
        }
      }
    ],
    "currentCandidates": [],
    "programs": [
      {
        "program_id": "program.tang.liyuan",
        "emic_name": "李渊开国纲领：以关中为根本，平定群雄并重建隋制秩序。",
        "gloss": "李渊在武德年间依靠关陇军事贵族、隋旧官僚和府兵农户的合作，先固关中、再平群雄，恢复律令、赋役与皇帝礼制。",
        "source_current_refs": [
          "current.tang.liyuan-order"
        ],
        "tradition_refs": [
          "tradition.tang.laws",
          "tradition.tang.guanlong"
        ],
        "concept_refs": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "618年李渊虽已称帝，但只控制关中及周边。",
        "status": "organized",
        "claims": [
          "以皇帝名义统一号令，恢复三省六部、律令与礼制，结束隋末的无主局面。",
          "依靠关陇军事贵族与功臣平定群雄，同时招纳隋旧官僚和士人巩固统治。"
        ],
        "goals": [
          {
            "claim": "平定关东群雄并恢复全国统一。",
            "priority": "high",
            "note": "群雄未平则律令与赋役难以推行，这是武德初年的首要生存任务。"
          },
          {
            "claim": "重建户籍、赋役与府兵，恢复农业生产。",
            "priority": "medium",
            "note": "统一战争需要稳定后方，但战事本身也会破坏农业。"
          }
        ],
        "means": [
          "以关中为根据地。",
          "留用隋朝官员，沿用律令。"
        ],
        "timetable": {
          "order": [
            "618年李渊称帝。",
            "此后向东、向南用兵。",
            "战事稳定后进一步调整府兵。"
          ],
          "horizons": [
            {
              "year": 618,
              "note": "李渊在长安称帝，建元武德。"
            },
            {
              "year": 624,
              "note": "统一战争接近完成。"
            },
            {
              "year": 626,
              "note": "玄武门之变与继承问题。"
            }
          ],
          "note": "节奏取决于用兵与外部和战。"
        },
        "supporters": [
          {
            "name": "actor.tang.liyuan"
          },
          {
            "name": "actor.tang.officials"
          },
          {
            "name": "关陇军事贵族与功臣。"
          }
        ],
        "bearers": [
          "府兵农户、村社、工匠与流民。"
        ],
        "organizations": [
          {
            "name": "李渊朝廷与三省六部。"
          },
          {
            "name": "行军总管与军府。"
          }
        ],
        "patrons": [
          {
            "name": "李渊与李氏宗室。"
          },
          {
            "name": "关陇军事贵族。"
          }
        ],
        "beneficiaries": [
          "李氏宗室与功臣。",
          "归降的旧官僚。"
        ],
        "burden_bearers": [
          "府兵农户与普通编户。",
          "随军工匠与运输民夫。"
        ],
        "opponents": [
          {
            "name": "王世充、窦建德等关东群雄。"
          },
          {
            "name": "东突厥可汗。"
          },
          {
            "name": "拒绝归附的地方势力。"
          }
        ],
        "rivals": [
          {
            "name": "割据各地的群雄。"
          },
          {
            "name": "东突厥及其支持的地方代理人。"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "G": [
            "goal.tang.order"
          ],
          "P": [
            "policy.tang.juntian",
            "policy.tang.renting"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ],
          "cannot_if": [],
          "note": "李渊称帝与旧官僚、府兵农户的合作是前提；对突厥关系影响能否集中兵力东进。"
        },
        "evidence_refs": [
          "《旧唐书》《新唐书》《资治通鉴》；Twitchett 等研究"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "618—907（变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "开国纲领应以军事与制度条件解释。"
      },
      {
        "program_id": "program.tang.jingtian",
        "emic_name": "均田、租庸调与府兵：以编户农户为财政和兵源基础的恢复方案。",
        "gloss": "武德朝的赋役和兵役方案沿袭隋制：通过均田和户籍稳定农户，以租庸调征取粮食、绢帛与劳役，以军府点集府兵。",
        "source_current_refs": [
          "current.tang.land-order"
        ],
        "tradition_refs": [
          "tradition.tang.laws",
          "tradition.tang.guanlong"
        ],
        "concept_refs": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "隋末战乱使户口流散、田地抛荒，原有户籍和赋税记录不复完整。",
        "status": "organized",
        "claims": [
          "通过均田和村社稳定编户，恢复粮食生产，以租庸调支撑国家财政。",
          "以府兵轮番宿卫和出征，兼顾国家兵源与农户减少长期离乡的考虑。"
        ],
        "goals": [
          {
            "claim": "恢复关中及所占地区的农业与户籍登记。",
            "priority": "high",
            "note": "农业不振则军需官俸无着，恢复户籍是赋役和兵役的前提。"
          },
          {
            "claim": "以府兵和租庸调支持统一战争。",
            "priority": "medium",
            "note": "制度须为战争服务，但征发过度会造成逃亡，反过来削弱税基兵源。"
          }
        ],
        "means": [
          "州县编制户籍。",
          "军府点集府兵轮番宿卫或出征。"
        ],
        "timetable": {
          "order": [
            "618年前后着手恢复编户与土地关系。",
            "在关中及所占地区试行均田。",
            "随统一推进逐渐向关东推广。"
          ],
          "horizons": [
            {
              "year": 618,
              "note": "制度沿用隋制并开始恢复。"
            },
            {
              "year": 624,
              "note": "统一地区扩大。"
            },
            {
              "year": 780,
              "note": "后来两税法改革（仅作长期后起背景）。"
            }
          ],
          "note": "618年时制度远未完备。"
        },
        "supporters": [
          {
            "name": "actor.tang.officials"
          },
          {
            "name": "actor.tang.people"
          },
          {
            "name": "愿意维持秩序的地方官员。"
          }
        ],
        "bearers": [
          "府兵农户、均田编户与村社。"
        ],
        "organizations": [
          {
            "name": "州县衙门与乡里。"
          },
          {
            "name": "军府"
          }
        ],
        "patrons": [
          {
            "name": "唐廷与地方长官。"
          }
        ],
        "beneficiaries": [
          "国家财政与军队。",
          "有地可耕的编户农户。"
        ],
        "burden_bearers": [
          "承担租庸调和兵役的农户。",
          "承担运输和军需的百姓。"
        ],
        "opponents": [
          {
            "name": "兼并土地的豪强与隐户。"
          },
          {
            "name": "逃亡避役的农户。"
          },
          {
            "name": "地方割据者的干扰。"
          }
        ],
        "rivals": [
          {
            "name": "其他割据势力对人口的争夺。"
          },
          {
            "name": "寺院"
          }
        ],
        "relations_to_RGP": {
          "R": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "G": [
            "goal.tang.order"
          ],
          "P": [
            "policy.tang.juntian",
            "policy.tang.renting"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.tang.land",
            "fact.tang.institutions"
          ],
          "cannot_if": [],
          "note": "制度可行性与地方执行相关；户籍未复、战乱未平时效果有限。"
        },
        "evidence_refs": [
          "《唐律疏议》《旧唐书·食货志》《新唐书·兵志》；敦煌吐鲁番文书；陈寅恪、Twitchett 等研究"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "618—907（变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "均田与府兵并非已经完备的理想制度。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal.tang.order",
        "seat_ref": "seat.east-asia-core.tang-song",
        "statement": "618年李渊在长安称帝后，首要目标是在群雄割据和东突厥压力下存续并扩展武德政权。",
        "genealogy": {
          "program_refs": [
            "program.tang.liyuan",
            "program.tang.jingtian"
          ],
          "current_refs": [
            "current.tang.liyuan-order",
            "current.tang.land-order"
          ],
          "tradition_refs": [
            "tradition.tang.laws",
            "tradition.tang.guanlong"
          ],
          "coalition_interests": [
            "李氏宗室与关陇功臣要求皇帝权威。",
            "隋旧官僚与士人希望保留律令官制和仕进机会。",
            "府兵农户与村社希望结束战乱。",
            "东突厥与关东群雄则分别凭外部压力和割据获取利益。"
          ],
          "dependencies": [
            "对关陇军事贵族和功臣的军事依赖。",
            "对隋旧官僚与律令体系的行政依赖。",
            "对府兵农户。"
          ],
          "external_pressures": [
            "关东群雄的竞争与关东人心的向背。",
            "东突厥的称臣要求。",
            "战事延长造成赋役加重和农户逃亡的风险。"
          ],
          "path_dependencies": [
            "先固关中、再图关东的军事路径。",
            "沿用隋制并逐步调整的制度路径。",
            "对突厥先和后战的条件性路径。"
          ]
        },
        "supporters": [
          {
            "name": "actor.tang.liyuan"
          },
          {
            "name": "actor.tang.officials（以官位与秩序为条件）。"
          },
          {
            "name": "关陇军事贵族与功臣。"
          }
        ],
        "payers": [
          {
            "name": "actor.tang.people（府兵农户、均田编户、工匠与流民）。"
          },
          {
            "name": "关东与所占地区承担赋役的编户。"
          }
        ],
        "opponents": [
          {
            "name": "王世充、窦建德等关东群雄。"
          },
          {
            "name": "东突厥可汗与草原势力。"
          },
          {
            "name": "拒命、逃亡或抵抗重役的编户民。"
          }
        ],
        "promise": "李渊以官爵和军功酬劳功臣。",
        "criteria": [
          {
            "criterion": "李渊的皇帝权威、关陇功臣与隋旧官僚的合作是否维持。",
            "test": [
              "fact.tang.liyuan",
              "fact.tang.institutions"
            ]
          },
          {
            "criterion": "府兵、均田与租庸调能否支撑财政兵源并维持农户最低生计。",
            "test": [
              "fact.tang.land",
              "fact.tang.institutions"
            ]
          },
          {
            "criterion": "东突厥关系如何变化并是否影响统一与边疆。",
            "test": [
              "fact.tang.turk"
            ]
          }
        ],
        "horizon": "618年至626年前后为武德朝的关键时期。",
        "tensions": [
          "统一战争需要大量兵役军需。",
          "关陇功臣与隋旧官僚。",
          "对东突厥称臣纳贡可换取后方安定。",
          "隋旧律令与均田制度意在恢复秩序。"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "后世正史把618年写成“天命所归。",
          "李渊的开国功业常与其后的贞观之治连在一起评价。"
        ],
        "deviation_cost": {
          "coalition": "功臣与关陇贵族要求更多官爵。",
          "current": "功臣与关陇贵族要求更多官爵。",
          "note": "偏离目标不会以固定分数惩罚。"
        },
        "evidence": [
          {
            "id": "ev.goal.east-asia-core.tang-song.618",
            "statement": "李渊以官爵和军功酬劳功臣。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
              "Twitchett (ed.) 1979, The Cambridge History of China Vol.3; Wechsler 1979"
            ]
          }
        ],
        "notes": "goal 以武德初年的实际处境为核心。"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.tang.juntian",
        "domain": "land",
        "name": "武德朝均田、租庸调与府兵编制：恢复编户与农业的方案。",
        "proposed_by": "actor.tang.liyuan",
        "forum_requirements": [
          "venue.tang.changan"
        ],
        "vetoes": [],
        "executors": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "clauses": [
          "在关中及所占地区编制户籍、授田并征收租庸调，以军府点集府兵。"
        ],
        "payments": {
          "who_pays": [
            "府兵农户、均田编户与村社。"
          ],
          "who_benefits": [
            "李渊朝廷。"
          ],
          "unaccounted": [
            "流民、逃户与随军工匠。"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "618年即具条件。"
          }
        ],
        "distortion_directions": [
          "地方胥吏加派与豪强隐户使实际负担不均。",
          "战事持续时征发过度会引起逃亡。"
        ],
        "conditions": [
          "fact.tang.liyuan",
          "fact.tang.land"
        ],
        "if_no_action": "若不恢复户籍、均田与租庸调，国家无法取得稳定粮赋和兵源，关中农业与武德政权的军需都难以为继。",
        "reversibility": "战事平稳后可调整赋役轻重与授田办法。",
        "variants": [
          "武德朝均田、租庸调与府兵编制。"
        ],
        "cross_context_examples": [
          {
            "context": "618年唐初武德：李渊建国。",
            "outcome": "府兵农户在授田和低赋承诺下有限合作。",
            "outcome_class": "mixed",
            "sources": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》"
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
              "value": 150,
              "unit": "石（租税/粮，试点估算）"
            }
          }
        ],
        "interface_hooks": [],
        "applies_if": {
          "regions": [
            "OZ-01"
          ],
          "era_bands": [
            "B3"
          ],
          "years": [
            618,
            626
          ],
          "facts": [
            "fact.tang.liyuan",
            "fact.tang.land"
          ],
          "note": "618—907；入口 618 年即可行。"
        },
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "变体 618；制度与执行情况参见对应史料与研究。"
          }
        ],
        "execution": {
          "executor": "actor.tang.liyuan",
          "requires": [
            "fact.tang.liyuan",
            "fact.tang.land"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 150,
              "unit": "石（租税/粮，试点估算）",
              "note": "以州县户籍、均田和租庸调为基础的年度谷物估算；618年战乱初平，实收有限。"
            }
          ]
        },
        "notes": "W10 变体模板。"
      },
      {
        "id": "policy.tang.renting",
        "domain": "tax_corvee",
        "name": "武德朝租庸调与地方赋役（在行背景）。",
        "proposed_by": "actor.tang.liyuan",
        "forum_requirements": [
          "venue.tang.changan"
        ],
        "vetoes": [],
        "executors": [
          "actor.tang.officials",
          "actor.tang.liyuan"
        ],
        "clauses": [
          "武德朝沿用隋制征收租庸调：丁男所受田亩按律令输纳粟米、绢帛并服力役，遇灾荒战乱时地方可奏请减免。"
        ],
        "payments": {
          "who_pays": [
            "均田编户与府兵农户。"
          ],
          "who_benefits": [
            "唐廷、州县官府和军需体系。"
          ],
          "unaccounted": [
            "逃户、隐户与依附豪强者的负担。"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "618年即具条件。"
          }
        ],
        "distortion_directions": [
          "地方胥吏加派。",
          "兵役与力役同时征发妨碍农时。"
        ],
        "conditions": [
          "fact.tang.liyuan",
          "fact.tang.institutions"
        ],
        "if_no_action": "若无法维持租庸调，朝廷将缺乏军费和官俸，府兵与地方行政难以维持。",
        "reversibility": "可调整赋役轻重和征期。",
        "variants": [
          "武德朝租庸调与地方赋役（在行背景）。"
        ],
        "cross_context_examples": [
          {
            "context": "618年唐初武德：李渊建国。",
            "outcome": "租庸调使唐廷获得与隋制衔接的财政基础。",
            "outcome_class": "mixed",
            "sources": [
              "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》"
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
              "unit": "石（租税/粮，试点估算）"
            }
          }
        ],
        "interface_hooks": [],
        "applies_if": {
          "regions": [
            "OZ-01"
          ],
          "era_bands": [
            "B3"
          ],
          "years": [
            618,
            626
          ],
          "facts": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ],
          "note": "618—907；在行背景条款，单独列示。"
        },
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "变体 618；制度与执行情况参见对应史料与研究。"
          }
        ],
        "execution": {
          "executor": "actor.tang.officials",
          "requires": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 120,
              "unit": "石（租税/粮，试点估算）",
              "note": "以租庸调谷物部分和地方官府执行情况估算，存在战乱和逃户的折算误差。"
            }
          ]
        },
        "notes": "W10 变体模板。"
      }
    ],
    "policies": [
      {
        "id": "clause.tang.renting",
        "clauseId": "clause.tang.renting",
        "policyRef": "policy.tang.renting",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 618,
        "proposedBy": "actor.tang.liyuan",
        "forum": "venue.tang.changan",
        "executors": [
          "actor.tang.officials"
        ],
        "program_refs": [
          "program.tang.liyuan",
          "program.tang.jingtian"
        ],
        "evidence_refs": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》"
        ],
        "execution": {
          "executor": "actor.tang.officials",
          "requires": [
            "fact.tang.liyuan",
            "fact.tang.institutions"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 80,
              "unit": "石（租税/粮，试点估算）",
              "note": "在行执行的租庸调与地方加派，年度谷物估算；因减免、逃亡与折色影响，实际数额波动较大。"
            }
          ]
        }
      }
    ],
    "obligations": [
      {
        "id": "obligation.tang.corvee",
        "instance": "relation.tang.land",
        "type": "均田编户的租庸调、杂徭与府兵兵役义务",
        "terms": "均田编户按丁承担租（粟或稻）。",
        "status": "active",
        "addedYear": 618,
        "executor": "actor.tang.people",
        "execution": {
          "executor": "actor.tang.people",
          "requires": [
            "fact.tang.liyuan",
            "fact.tang.land"
          ],
          "delayYears": 0,
          "durationYears": 15,
          "flows": [
            {
              "region": "OZ-01",
              "register": "grain_tax",
              "op": "add",
              "value": 60,
              "unit": "石（租税/粮，试点估算）",
              "note": "以租庸调谷物部分和乡里催征为基础的年度估算，不包括全部劳役。"
            }
          ]
        },
        "consequence": {
          "note": "拖欠逃避者可能受到催征处罚。"
        },
        "evidence_refs": [
          "ev.obligation.east-asia-core.tang-song.618"
        ]
      }
    ],
    "outcomes": [
      {
        "id": "outcome.tang.618",
        "who_orders": [
          {
            "name": "李渊与武德朝廷。"
          }
        ],
        "who_executes": [
          {
            "name": "三省六部官员、州县胥吏。"
          },
          {
            "name": "府兵农户、均田编户。"
          }
        ],
        "who_bears": [
          {
            "name": "府兵农户与均田编户。"
          },
          {
            "name": "流民、随军工匠。"
          }
        ],
        "harms": [
          "兵役与力役造成农时损失和家庭离散。",
          "州县加派与军需运输加重农户负担。",
          "群雄战争破坏农田、城镇和人口。"
        ],
        "magnitude": {
          "basis": "618年租庸调、均田与府兵尚在恢复。",
          "note": "数字为约数、争议或试点估算。"
        },
        "distribution": "李渊、李氏宗室。",
        "text_concise": "618年李渊在长安称帝，依靠关陇军事贵族与隋旧官僚建立武德政权，以均田、租庸调和府兵恢复农业与兵源。",
        "text_explicit": "618年李渊在长安称帝，建元武德，以关陇军事贵族、隋旧官僚和府兵农户的合作维持新朝。",
        "mechanism_effects": [
          "change_register",
          "set_flag"
        ],
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "outcome.tang.618：评价与史实争议并存。"
          }
        ],
        "contestation": [
          {
            "note": "618年唐朝能否算“受命于天”的新朝评价不一。"
          }
        ],
        "memory": {
          "note": "唐代国史与后世正史把618年记为高祖武德元年。"
        },
        "accounting": {
          "counted": [
            "李渊、李氏宗室。",
            "三省六部、州县官府与军府。",
            "以租庸调、均田。"
          ],
          "uncounted": [
            "府兵农户。",
            "流民、逃户、工匠、运输民夫。",
            "未入国家户籍的地方人群及依附豪强的隐户。"
          ]
        }
      }
    ],
    "facts": [
      {
        "id": "fact.tang.liyuan",
        "region_id": "OZ-01",
        "domain": "武德政权建立与群雄并立（618年）",
        "aspect": "合",
        "statement": "618年李渊在长安称帝，建元武德，控制关中及部分河东、中原。",
        "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "constraint": "618年唐只控制关中与附近地区。",
        "trend": {
          "direction": "stable",
          "evidence": "618年唐只控制关中与附近地区。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "武德政权建立与群雄并立（618年）"
          }
        ]
      },
      {
        "id": "fact.tang.land",
        "region_id": "OZ-01",
        "domain": "府兵、均田、租庸调与科举的草创（618年）",
        "aspect": "合",
        "statement": "618年唐朝沿袭隋制：以三省六部处理政务，以府兵点集兵役，以均田和租庸调征收赋役，并行征召、荐举与初步科举。",
        "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "constraint": "府兵",
        "trend": {
          "direction": "stable",
          "evidence": "府兵"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "府兵、均田、租庸调与科举的草创（618年）"
          }
        ]
      },
      {
        "id": "fact.tang.turk",
        "region_id": "OZ-01",
        "domain": "唐初与东突厥的称臣、贡赋与边患（618年）",
        "aspect": "安",
        "statement": "618年前后东突厥在始毕、处罗、颟利可汗时期强盛，李渊起兵时曾向突厥称臣并约定贡赋，以换取后方安定与马匹。",
        "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "constraint": "唐初的称臣纳贡是实力对比下的权宜安排。",
        "trend": {
          "direction": "stable",
          "evidence": "唐初的称臣纳贡是实力对比下的权宜安排。"
        },
        "valid_from": 618,
        "valid_to": 630,
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "唐初与东突厥的称臣、贡赋与边患（618年）"
          }
        ]
      },
      {
        "id": "fact.tang.institutions",
        "region_id": "OZ-01",
        "domain": "隋旧官僚与律令官制的延续（618年）",
        "aspect": "合",
        "statement": "618年唐朝接收隋朝三省六部与州县机构，留用熟悉律令、文书和财政的旧吏，制度大体沿用隋制而略作调整。",
        "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "constraint": "旧制度为武德政权提供了行政框架。",
        "trend": {
          "direction": "stable",
          "evidence": "旧制度为武德政权提供了行政框架。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "隋旧官僚与律令官制的延续（618年）"
          }
        ]
      },
      {
        "id": "fact.tang.zhenguan",
        "region_id": "OZ-01",
        "domain": "贞观、开元与安史之乱（618年以后）",
        "aspect": "合",
        "statement": "626年李世民即位以后的贞观之治、8世纪上半叶的开元盛世以及755年起的安史之乱，都是618年之后的发展。",
        "evidence": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》。",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials",
          "actor.tang.people"
        ],
        "constraint": "618年入口时这些事件均未发生。",
        "trend": {
          "direction": "stable",
          "evidence": "618年入口时这些事件均未发生。"
        },
        "valid_from": 626,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》",
            "note": "贞观、开元与安史之乱（618年以后）"
          }
        ]
      }
    ],
    "registers": [
      {
        "region": "OZ-01",
        "register": "grain_tax",
        "value": 0,
        "unit": "石（租税/粮，试点估算）",
        "year": 618,
        "basis": "府兵农户与均田编户承担的租庸调与地方税。",
        "note": "谷物与租税领域量。"
      },
      {
        "region": "OZ-01",
        "register": "horses",
        "value": 0,
        "unit": "匹（突厥马/互市，试点估算）",
        "year": 618,
        "basis": "唐与东突厥的贡赋、互市、战获。",
        "note": "马匹领域量。"
      }
    ],
    "flows": [
      {
        "id": "flow.east-asia-core.tang-song.grain_tax",
        "region": "OZ-01",
        "register": "grain_tax",
        "op": "add",
        "value": 300,
        "unit": "石（租税/粮，试点估算）",
        "requires": [
          "fact.tang.liyuan",
          "fact.tang.land"
        ],
        "startYear": 618,
        "endYear": 907,
        "note": "以武德朝租庸调、均田编户和州县征收为基础的年度谷物流量；因战乱、逃户与征收差异，数量为试点估算。",
        "evidence_refs": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》"
        ]
      },
      {
        "id": "flow.east-asia-core.tang-song.horses",
        "region": "OZ-01",
        "register": "horses",
        "op": "add",
        "value": 100,
        "unit": "匹（突厥马/互市，试点估算）",
        "requires": [
          "fact.tang.liyuan",
          "fact.tang.turk"
        ],
        "startYear": 618,
        "endYear": 907,
        "note": "以与东突厥的贡赋、互市和马匹交流为基础的年度流量；数量随和战关系变动，为试点估算。",
        "evidence_refs": [
          "《旧唐书》《新唐书》《资治通鉴》《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》《唐代政治史述论稿》"
        ]
      }
    ]
  }
};
export default SEAT_VARIANT;
