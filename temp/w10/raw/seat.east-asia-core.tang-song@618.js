// 执国 v8.1 · W10 多年入局变体：east-asia-core.tang-song@618（唐初—武德/府兵/均田/科举）
// 独立变体：seat.id=canonical id；entry_year=618；时点以变体年为起点；不改 base。
export const SEAT_VARIANT = {
  "seat": {
    "id": "seat.east-asia-core.tang-song",
    "dossier_ref": "dossier.east-asia-core.tang-song@618",
    "area_era_ref": "OZ-01-B3",
    "start_year": 618,
    "entry_year": 618,
    "entry_period": "E4",
    "arena": {
      "forums": [
        {
          "id": "venue.tang.changan",
          "name": "长安—李渊/唐王—武德—三省六部/旧隋官僚/士人/群雄（618）",
          "note": "618李渊/唐王/长安/关陇/武德—三省六部/府兵/均田/租庸调/科举/律令/群雄/突厥；条件性。"
        }
      ],
      "vetoes": [
        {
          "who": "李渊/唐王—武德—关陇/太原/长安（618）",
          "note": "618李渊/唐王—武德/关陇—长安；群雄/突厥并立；条件性；非“贞观已到/王朝/必然”。"
        },
        {
          "who": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
          "note": "618东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边；条件性；非“单一掠掠/单一胜利/王朝”。"
        }
      ]
    },
    "ruling_coalition": [
      {
        "name": "长安",
        "role": "李渊/唐王—武德—关陇/太原/长安"
      },
      {
        "name": "东突厥/始毕/颉利",
        "role": "618东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边；条件性；非“单一掠掠/单一胜利/王朝”。"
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
      "actor.tang.people",
      "actor.tang.turk"
    ],
    "entry_card": {
      "who_rules": "李渊/唐王—武德—关陇/太原/长安",
      "promise": "618年李渊/长安/武德—府兵/均田/租庸调/科举/三省六部—隋末群雄（王世充/窦建德/李密）/东突厥（始毕/颉利）—关中/河南/河北/江南；不写贞观/开元/安史已到。",
      "who_waits_for_failure": "群雄/突厥/旧隋官僚/农民/军户（条件性）；李密/王世充/窦建德（条件性）；后贞观/安史（后）",
      "debts": [
        "关中/长安/关陇—武德秩序/府兵/均田/科举",
        "对东突厥/称臣/贡赋/马/盟誓",
        "对农民/军户/租庸调/徭役/户籍"
      ],
      "bottlenecks": [
        {
          "fact": "fact.tang.liyuan",
          "note": "618李渊/长安/武德/关陇/太原；后贞观/开元/安史。"
        },
        {
          "fact": "fact.tang.land",
          "note": "均田/租庸调/府兵/农民/军户/户籍；618初沿隋制/未定。"
        },
        {
          "fact": "fact.tang.turk",
          "note": "东突厥/始毕/颉利/称臣/贡赋/马/盟誓；条件性。"
        }
      ],
      "undercurrents": [
        "李渊/关陇—山东—江南/旧隋官僚 vs 群雄/突厥（条件性）",
        "农民/军户/府兵 vs 均田/租庸调/徭役/兵役（承担/逃徙）",
        "后贞观/开元/安史（后/条件性）"
      ],
      "paths": [
        "李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举—关中",
        "群雄/突厥—条件性抵抗/称臣/贡赋/盟誓/后贞观/安史（后）"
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
      "label": "唐初—武德/府兵/均田/科举（618—907）",
      "note": "618李渊/长安/武德—府兵/均田/租庸调/科举/三省六部/隋末群雄/东突厥；后贞观/开元/安史；不写后起已到或必然。"
    },
    "visibility": {
      "default": "court",
      "note": "李渊/唐王—武德—关陇/太原/长安（618）/精英；东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）多经考古/文献/研究推断。"
    },
    "composite_note": "真实李渊/唐王/武德/三省六部/均田/府兵/群雄/突厥为主；农民/军户/府兵/妇女/儿童为据证复合；数字为约数/估算。",
    "evidence": [
      {
        "id": "ev.east-asia-core.tang-song.618",
        "statement": "618年李渊/长安/武德—府兵/均田/租庸调/科举/三省六部—隋末群雄（王世充/窦建德/李密）/东突厥（始毕/颉利）—关中/河南/河北/江南；不写贞观/开元/安史已到。",
        "evidence_status": "debated",
        "source_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.east-asia-core.tang-song.618",
        "question": "618李渊/长安是“武德—关陇—三省六部—府兵/均田/科举—群雄/东突厥并立”，还是“贞观已到/开元/安史/王朝/完美国度”？",
        "positions": "《旧唐书》/《新唐书》/《资治通鉴》/墓志/研究；李渊/武德/关陇/府兵/均田/群雄/东突厥/条件性；有争议；不写“贞观已到/开元/安史/王朝/完备/铁板”。",
        "note": "写具体李渊/武德/长安/关陇/三省六部/均田/府兵/科举/群雄/东突厥与后条件。"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "真实李渊/唐王/武德/三省六部/均田/府兵/群雄/突厥为主；农民/军户/府兵/妇女/儿童为据证复合；数字为约数/估算。",
      "composite_part": "农民/军户/府兵/工匠/妇女/儿童/村社；户/口/租庸调/均田规模为约数/估算"
    },
    "source_confidence": "medium",
    "notes": "W10 变体（618）；只写该年处境；4–6k 汉字口径；无 events/nodes。"
  },
  "dossier": {
    "id": "dossier.east-asia-core.tang-song@618",
    "names": {
      "endonym": "唐（618 李渊/武德）/关陇—长安",
      "exonyms": [
        "唐/唐王/武德（618）",
        "《旧唐书》/《新唐书》/《资治通鉴》"
      ],
      "period": "618—907（本变体取 618 唐初；贞观/开元/安史后）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "真实李渊/唐王/武德/三省六部/均田/府兵/群雄/突厥为主；农民/军户/府兵/妇女/儿童为据证复合；数字为约数/估算。",
      "composite_part": "农民/军户/府兵/工匠/妇女/儿童/村社；户/口/租庸调/均田规模为约数/估算"
    },
    "real_name_status": "attested",
    "composite_provenance": "据《旧唐书》/《新唐书》/《资治通鉴》/《唐律疏议》/墓志/研究重构；618武德/均田/府兵/群雄/突厥年代与规模有争议。",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不虚构对话/心理；不写死李渊/李世民/王世充/窦建德/李密/始毕/颉利细节；后置贞观/开元/安史。",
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
      "fact.tang.zhenguan",
      "fact.tang.anlushan"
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
      "actor.tang.people",
      "actor.tang.turk"
    ],
    "institution_refs": [
      "institution.tang.liyuan-state"
    ],
    "internal_differences": [
      [
        "李渊/唐王/关陇/三省六部 vs 群雄/东突厥",
        "618群雄/王世充/窦建德/李密并立；东突厥/称臣/贡赋/掠边/条件性；非“单一统一/单一胜利/王朝”。",
        "《旧唐书》/《新唐书》/《资治通鉴》；Twitchett/Wechsler。"
      ],
      [
        "李渊/唐王/三省六部 vs 农民/军户/府兵",
        "618均田/租庸调/徭役/兵役/村社；农民/军户/府兵承担/逃徙/抵抗/条件性。",
        "《唐律疏议》/墓志/文书；陈寅恪/Twitchett。"
      ]
    ],
    "conflicts": [
      {
        "id": "conflict.east-asia-core.tang-song.618",
        "when": "618—907",
        "between": "李渊/唐王/关陇/三省六部 vs 群雄/东突厥/农民/军户",
        "issue": "618李渊/长安/武德/三省六部/府兵/均田/租庸调/科举/群雄/东突厥。",
        "outcome": "李渊/唐王/关陇/三省六部/府兵/均田/科举；群雄/东突厥并立/称臣/贡赋/掠边；农民/军户/府兵承担；后贞观/安史；条件性/评价争议。",
        "evidence_status": "debated",
        "note": "《旧唐书》/《新唐书》/《资治通鉴》；Twitchett/Wechsler。"
      }
    ],
    "external_links": [
      {
        "ref": "NET-01",
        "name": "关中—河东—山东—江南—突厥",
        "note": "618长安/关陇/山东/江南—群雄/东突厥/称臣/贡赋/马/盟誓；后贞观/开元/安史。"
      }
    ],
    "succession_graph": [
      {
        "from": "隋末/群雄（618前）",
        "to": "唐初/武德（618 李渊/长安）—后贞观/开元/安史（后）",
        "year": 618,
        "type": "唐初立国/条件性",
        "note": "618李渊/唐王/长安/武德/关陇/群雄/东突厥；后贞观/开元/安史；条件性/评价争议；非“贞观已到/王朝/必然”。",
        "condition": "后起/条件性。"
      }
    ],
    "seat_refs": [
      "seat.east-asia-core.tang-song"
    ],
    "currents_by_era": [
      {
        "era": "B3/E4（618入局）",
        "current_ref": "current.tang.liyuan-order",
        "note": "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）：618即具。"
      },
      {
        "era": "B3/E4（618入局）",
        "current_ref": "current.tang.land-order",
        "note": "均田/租庸调/府兵—农民/军户—村社—租税/徭役/兵役（618）：618即具。"
      },
      {
        "era": "B3（后）",
        "candidate_ref": "current.tang.zhenguan",
        "note": "贞观/626后/开元/安史（后/条件性）；fact.tang.zhenguan=false at 618。"
      }
    ],
    "sources": [
      {
        "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
        "type": "primary",
        "note": "618李渊/唐王/武德/均田/租庸调/府兵/科举/律令/群雄/东突厥；后世/王朝视角；评价争议。"
      },
      {
        "label": "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "type": "secondary",
        "note": "隋唐制度/关陇/山东/江南/府兵/均田/科举；研究视角。"
      },
      {
        "label": "Twitchett (ed.) 1979, Cambridge History of China Vol.3; Wechsler 1979",
        "type": "secondary",
        "note": "隋唐/李渊/武德/均田/府兵/突厥；多视角/争议。"
      },
      {
        "label": "墓志/敦煌吐鲁番文书/考古/研究",
        "type": "secondary",
        "note": "唐初户籍/均田/府兵/村社/农民；条件性/估算。"
      }
    ],
    "evidence": [
      {
        "id": "ev.dossier.east-asia-core.tang-song.618",
        "statement": "618年李渊/长安/武德—府兵/均田/租庸调/科举/三省六部—隋末群雄（王世充/窦建德/李密）/东突厥（始毕/颉利）—关中/河南/河北/江南；不写贞观/开元/安史已到。",
        "evidence_status": "debated",
        "source_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
          "Twitchett (ed.) 1979, Cambridge History of China Vol.3; Wechsler 1979",
          "墓志/敦煌吐鲁番文书/考古/研究"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.dossier.east-asia-core.tang-song.618",
        "question": "618李渊/长安是“武德—关陇—三省六部—府兵/均田/科举—群雄/东突厥并立”，还是“贞观已到/开元/安史/王朝/完美国度”？",
        "positions": "《旧唐书》/《新唐书》/《资治通鉴》/墓志/研究；李渊/武德/关陇/府兵/均田/群雄/东突厥/条件性；有争议；不写“贞观已到/开元/安史/王朝/完备/铁板”。",
        "note": "写具体李渊/武德/长安/关陇/三省六部/均田/府兵/科举/群雄/东突厥与后条件。"
      }
    ],
    "source_confidence": "medium",
    "recorded_by": [
      {
        "who": "《旧唐书》/《新唐书》/《资治通鉴》/墓志/研究",
        "perspective": "一手/后世/研究视角；对下层有选择性记录。"
      }
    ],
    "silences": [
      {
        "who": "农民/军户/府兵/工匠/妇女/儿童/村社",
        "what": "均田/租庸调/徭役/兵役/村社/家庭/疾病/逃徙的亲历",
        "why": "多无自述；经《旧唐书》/《新唐书》/墓志/文书/研究推断；数字为估算。",
        "evidence_status": "inferred",
        "recorded_by": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "研究"
        ],
        "perspective": "后世/研究视角；本包以制度/推断补足。"
      }
    ],
    "silences_note": "沉默源于下层多无自述、经文献/考古结构，非“无历史”；本包以制度/推断补足，不虚构对话。",
    "counterfactual_marks": [
      {
        "mark": "不写“必然贞观/开元/安史/已统一/已贞观之治/王朝”：均为618后条件性发展。",
        "status": "counterfactual"
      }
    ],
    "must_not_collapse": [
      "不写“贞观已到/开元/安史/王朝/完备/铁板”：写李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/租庸调/科举/群雄/东突厥。",
      "不写“618已统一全国/突厥已灭/已科举完备/已贞观之治”：群雄/东突厥并立/称臣/贡赋/掠边；沿隋制/未定/条件性。",
      "不写“农民/军户/府兵=被动/无抵抗/单一受益”：租庸调/徭役/兵役/逃徙/抵抗并写。",
      "不忽略农民/军户/府兵/工匠/妇女/儿童的均田/租庸调/徭役/兵役/村社/承担/逃徙/抵抗。"
    ],
    "key_debates": [
      {
        "debate": "618唐初的性质：李渊/武德—关陇—三省六部—府兵/均田/科举—群雄/东突厥并立",
        "positions": "《旧唐书》/《新唐书》/《资治通鉴》/墓志/研究；有争议；反对“贞观已到/开元/安史/王朝/完备”。"
      },
      {
        "debate": "618均田/租庸调/府兵/科举沿隋制：唐初制度是隋制延续/调整还是创制；条件性",
        "positions": "陈寅恪/Twitchett/Wechsler；条件性/争议。"
      }
    ],
    "sensitivity_notes": [
      "618李渊/武德/均田/府兵/户/口/群雄/东突厥规模无确数；数字为约数/争议/试点估算。",
      "618唐初并非“贞观之治/开元盛世/已统一/府兵完备”；群雄/东突厥并立/称臣/贡赋/掠边并写。",
      "后贞观/开元/安史后起；不写“已发生/必然/单一”。"
    ],
    "avoid_list": [
      "“贞观已到/开元/安史/王朝/完备/铁板/贞观之治”",
      "“618已统一/突厥已灭/已科举完备/单一民族/单一胜利”",
      "“原始/落后/野蛮/专制/封建/文明等级/均田=和谐”"
    ],
    "notes": "W10 变体（618）；时点以变体年为起点；不复制 base 内容。"
  },
  "objects": {
    "conditions": {
      "fact.tang.liyuan": true,
      "fact.tang.land": true,
      "fact.tang.turk": true,
      "fact.tang.institutions": true,
      "fact.tang.zhenguan": false,
      "fact.tang.anlushan": false
    },
    "actors": [
      {
        "id": "actor.tang.liyuan",
        "name": "李渊/唐王—武德—关陇/太原/长安（618）",
        "archetype": [
          "ruling_coalition"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "618李渊/唐王/武德/长安/关陇/太原/隋恭帝禅让/群雄/突厥；后贞观/开元/安史。",
          "org": "李渊/唐王—武德—关陇/长安"
        },
        "resources": [
          "李渊/唐王/长安/关陇/太原/武德",
          "三省六部/府兵/均田/租庸调/科举/律令",
          "群雄/突厥/条件性"
        ],
        "organization": {
          "type": "李渊/唐王—武德—关陇/长安",
          "reach": "关中/长安/太原/关陇；618—626",
          "note": "618李渊/长安/武德/关陇/群雄/突厥；后贞观/开元/安史；非“贞观已到/王朝/天命必然”。"
        },
        "channels": [
          {
            "name": "李渊/唐王/武德/关陇/长安/三省六部"
          },
          {
            "name": "府兵/均田/租庸调/农民/军户/条件性"
          }
        ],
        "exit_options": [
          "群雄/并立/条件性",
          "突厥/称臣/贡赋/条件性",
          "后贞观/安史"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "关中/长安/群雄/突厥/秩序",
          "均田/租庸调/府兵/科举/律令/条件性"
        ],
        "red_lines": [
          "长安/关中/武德/秩序",
          "称臣/贡赋/盟誓/条件性"
        ],
        "posture": "618李渊/唐王—武德/关陇—长安；群雄/突厥并立；条件性；非“贞观已到/王朝/必然”。",
        "alliances": [],
        "rivals": [
          {
            "name": "王世充/窦建德/李密/群雄（并立/条件性）"
          },
          {
            "name": "东突厥（称臣/贡赋/掠边/条件性）"
          },
          {
            "name": "后贞观/安史"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.liyuan.618",
            "statement": "618李渊/唐王/长安/武德/关陇/群雄/突厥；条件性。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ]
      },
      {
        "id": "actor.tang.officials",
        "name": "三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）",
        "archetype": [
          "intermediary_executor"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "618三省六部/府兵/均田/租庸调/科举/律令/关陇/山东/江南/旧隋官僚/士人；沿隋制/未定/条件性。",
          "org": "三省六部/旧隋官僚/士人—府兵/均田/科举/律令"
        },
        "resources": [
          "三省六部/府兵/均田/租庸调/科举/律令/旧隋官僚",
          "关陇/山东/江南/士人/门阀/条件性",
          "农民/军户/户籍/条件性"
        ],
        "organization": {
          "type": "三省六部/旧隋官僚/士人—府兵/均田/科举/律令",
          "reach": "长安/关中/山东/江南；618—626",
          "note": "618三省六部/府兵/均田/科举/律令/旧隋官僚；沿隋制/未定；非“完备/铁板/贞观已到”。"
        },
        "channels": [
          {
            "name": "三省六部/府兵/均田/科举/律令/旧隋官僚"
          },
          {
            "name": "关陇/山东/江南/士人/门阀"
          }
        ],
        "exit_options": [
          "群雄/并立/条件性",
          "关陇/山东/江南/门阀/条件性",
          "后贞观/安史"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "律令/三省六部/府兵/均田/科举/秩序",
          "旧隋官僚/士人/门阀/合作/条件性"
        ],
        "red_lines": [
          "律令/府兵/均田/科举",
          "旧隋官僚/士人/门阀/条件性"
        ],
        "posture": "618三省六部/府兵/均田/科举/律令/旧隋官僚/士人；沿隋制/未定；非“完备/铁板”。",
        "alliances": [],
        "rivals": [
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "门阀/旧隋官僚（条件性）"
          },
          {
            "name": "后贞观/安史"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.officials.618",
            "statement": "618三省六部/府兵/均田/科举/律令/旧隋官僚/士人；沿隋制/未定。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ]
      },
      {
        "id": "actor.tang.people",
        "name": "农民/军户/府兵/佃农/工匠/妇女/儿童—均田/租庸调/徭役（618）",
        "archetype": [
          "producer"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "618农民/军户/府兵/佃农/工匠/妇女/儿童/村社/均田/租庸调/徭役/兵役；条件性。",
          "org": "农民/军户/府兵/工匠/妇女/儿童—村社/均田/租庸调"
        },
        "resources": [
          "均田/田亩/村社/农民/军户/府兵/佃农/工匠",
          "妇女/儿童/口传/方言/劳力",
          "租庸调/徭役/兵役/条件性"
        ],
        "organization": {
          "type": "农民/军户/府兵/工匠/妇女/儿童—村社/均田/租庸调",
          "reach": "关中/山东/江南/村社；618—626",
          "note": "618农民/军户/府兵/工匠/妇女/儿童/均田/租庸调/徭役/兵役；承担/合作/逃徙/抵抗；非“和谐/单一/无冲突”。"
        },
        "channels": [
          {
            "name": "农民/军户/府兵/村社/均田/租庸调"
          },
          {
            "name": "徭役/兵役/条件性"
          }
        ],
        "exit_options": [
          "逃徙/流亡/条件性",
          "抵抗/起义/条件性",
          "出家/投军/条件性"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "均田/租庸调/徭役/生存/条件性",
          "村社/家庭/妇女/儿童/条件性",
          "不被夺田/不被重役"
        ],
        "red_lines": [
          "生存/村社/家庭",
          "不被夺田/不被重役"
        ],
        "posture": "618农民/军户/府兵/工匠/妇女/儿童—均田/租庸调/徭役/兵役；承担/合作/逃徙/抵抗；非“和谐/单一/无冲突”。",
        "alliances": [],
        "rivals": [
          {
            "name": "李渊/唐王/官僚（均田/租庸调/徭役/条件性）"
          },
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "东突厥/掠边/后起/条件性"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.people.618",
            "statement": "618农民/军户/府兵/工匠/妇女/儿童/均田/租庸调/徭役/兵役；条件性；为据证复合。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ]
      },
      {
        "id": "actor.tang.turk",
        "name": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
        "archetype": [
          "producer"
        ],
        "position": {
          "region": "OZ-01",
          "relation_instance_refs": [
            "relation.tang.land",
            "relation.tang.turk"
          ],
          "identity": "618东突厥/始毕/颉利/称臣/贡赋/马/盟誓/互市/掠边；条件性；后起/评价争议。",
          "org": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓"
        },
        "resources": [
          "东突厥/始毕/颉利/称臣/贡赋/马/盟誓/互市/掠边",
          "部族/骑兵/牧地/条件性"
        ],
        "organization": {
          "type": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓",
          "reach": "漠北/阴山/马/突厥；618—630",
          "note": "618东突厥/始毕/颉利/称臣/贡赋/马/盟誓/互市/掠边；条件性；非“单一掠掠/单一胜利/王朝”。"
        },
        "channels": [
          {
            "name": "东突厥/始毕/颉利/称臣/贡赋/马/盟誓/掠边"
          },
          {
            "name": "互市/马/条件性"
          }
        ],
        "exit_options": [
          "和亲/盟誓/条件性",
          "掠边/战争/条件性",
          "后起/条件性"
        ],
        "venues": [
          "venue.tang.changan"
        ],
        "demands": [
          "称臣/贡赋/马/盟誓/互市/掠边",
          "条件性/评价争议"
        ],
        "red_lines": [
          "称臣/贡赋/马/盟誓/条件性",
          "掠边/条件性"
        ],
        "posture": "618东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边；条件性；非“单一掠掠/单一胜利/王朝”。",
        "alliances": [],
        "rivals": [
          {
            "name": "李渊/唐王（称臣/贡赋/掠边/条件性）"
          },
          {
            "name": "群雄/并立/条件性"
          }
        ],
        "evidence": [
          {
            "id": "ev.actor.tang.turk.618",
            "statement": "618东突厥/始毕/颉利/称臣/贡赋/马/盟誓/掠边；条件性。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ]
      }
    ],
    "relations": [
      {
        "id": "relation.tang.land",
        "region_id": "OZ-01",
        "sector": "李渊/唐王—均田/租庸调/府兵—农民/军户（618）",
        "type": "李渊/唐王—三省六部—均田/租庸调/府兵—农民/军户（并存/条件性）",
        "fields": {
          "possession_control": "均田/田亩/村社/户籍；李渊/唐王/三省六部/农民/军户；非“现代国有/已完备/和谐”。",
          "labor_coercion_consent": "农民/军户/府兵/妇女/儿童承担均田/租庸调/徭役/兵役；习俗/强制/合作；逃徙/抵抗（条件性）。",
          "surplus_extraction": "租庸调/徭役/兵役/粮/绢/农民/军户；李渊/唐王/三省六部；条件性。",
          "exchange_credit_redistribution": "均田/租庸调/府兵/粮/绢/互市/条件性；互惠/再分配/条件性。",
          "membership_exit": "农民/军户/府兵/村社/方言；逃徙/抵抗/条件性。",
          "legitimation_opposition": "“李渊/唐王/武德/均田/租庸调/府兵/农民/军户”与租庸调/徭役/兵役/逃徙事实；合法性与异议；条件性。"
        },
        "terms": [
          "李渊/唐王/三省六部/旧隋官僚/农民/军户/府兵",
          "均田/租庸调/府兵/租税/徭役/兵役/村社",
          "后贞观/开元/安史（后）"
        ],
        "predominance": {
          "status": "共存/条件性（618）",
          "basis": "《旧唐书》/《新唐书》/《资治通鉴》；陈寅恪/Twitchett。"
        },
        "coexistence": {
          "with": "relation.tang.turk",
          "mode": "并存/互嵌（均田/租庸调/府兵 vs 东突厥/马/贡赋/盟誓）"
        },
        "reversal_paths": [
          "农民/军户/逃徙/抵抗",
          "群雄/并立/条件性",
          "后贞观/安史（后）"
        ],
        "recent_changes": [
          "618李渊/唐王—均田/租庸调/府兵—农民/军户（618）；"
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
          "note": "期结算示意：均田/租庸调/府兵/农民/军户的提取—激励—强制组合；非固定加成，为内部模拟估计。"
        },
        "sources": [
          {
            "label": "《旧唐书》/《新唐书》/《资治通鉴》；陈寅恪/Twitchett。",
            "note": "李渊/唐王—均田/租庸调/府兵—农民/军户（618）；评价争议。"
          }
        ]
      },
      {
        "id": "relation.tang.turk",
        "region_id": "OZ-01",
        "sector": "李渊/唐王—东突厥/始毕/颉利—称臣/贡赋/马/盟誓（618）",
        "type": "李渊/唐王—东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（并存/条件性）",
        "fields": {
          "possession_control": "漠北/阴山/马/互市/贡赋；东突厥/李渊/唐王；非“单一掠掠/单一胜利/王朝”。",
          "labor_coercion_consent": "李渊/唐王/边民承担称臣/贡赋/马/盟誓/掠边；习俗/盟誓/强制/合作；条件性。",
          "surplus_extraction": "称臣/贡赋/马/盟誓/掠边/互市；东突厥/李渊/唐王；条件性。",
          "exchange_credit_redistribution": "马/互市/贡赋/盟誓/绢/粮/条件性；互惠/交换/条件性。",
          "membership_exit": "李渊/唐王/东突厥/边民/条件性；和亲/盟誓/条件性。",
          "legitimation_opposition": "“李渊/唐王/东突厥/称臣/贡赋/马/盟誓/掠边”与称臣/贡赋/掠边事实；合法性与异议；条件性。"
        },
        "terms": [
          "李渊/唐王/东突厥/始毕/颉利/边民",
          "称臣/贡赋/马/盟誓/互市/掠边",
          "后起/条件性"
        ],
        "predominance": {
          "status": "共存/条件性（618）",
          "basis": "《旧唐书》/《新唐书》/《资治通鉴》；Twitchett/Wechsler。"
        },
        "coexistence": {
          "with": "relation.tang.land",
          "mode": "并存/互嵌（称臣/贡赋/马/盟誓 vs 均田/租庸调/府兵）"
        },
        "reversal_paths": [
          "东突厥/内部分裂/条件性",
          "掠边/战争/条件性",
          "后起/条件性"
        ],
        "recent_changes": [
          "618李渊/唐王—东突厥/始毕/颉利—称臣/贡赋/马/盟誓（618）；"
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
          "note": "期结算示意：称臣/贡赋/马/盟誓/互市的提取—激励—强制组合；非固定加成，为内部模拟估计。"
        },
        "sources": [
          {
            "label": "《旧唐书》/《新唐书》/《资治通鉴》；Twitchett/Wechsler。",
            "note": "李渊/唐王—东突厥/始毕/颉利—称臣/贡赋/马/盟誓（618）；评价争议。"
          }
        ]
      }
    ],
    "institutions": [
      {
        "id": "institution.tang.liyuan-state",
        "type": "李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举/律令—关陇/山东/江南（618）",
        "carrier": "李渊/唐王/三省六部/旧隋官僚/农民/军户/府兵",
        "rules": [
          "李渊/唐王/武德/长安/关陇/三省六部/府兵/均田/租庸调/科举/律令",
          "旧隋官僚/士人/门阀/关陇/山东/江南/合作/条件性",
          "农民/军户/府兵/租庸调/徭役/兵役/户籍"
        ],
        "resources": [
          "李渊/唐王/长安/关陇/三省六部/府兵",
          "均田/租庸调/科举/律令/旧隋官僚/士人",
          "农民/军户/府兵/村社/户籍"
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
            "id": "ev.inst.tang.liyuan-state.618",
            "statement": "618李渊/长安/武德/三省六部/府兵/均田/科举/律令/旧隋官僚/农民/军户；后贞观/安史。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "李渊/唐王/武德/长安/关陇/三省六部/府兵/均田/租庸调/科举/律令",
              "who_benefits": "李渊/唐王—武德—关陇/太原/长安（618）",
              "who_bears": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
              "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》/陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
              "consequence": "旧隋官僚/士人/门阀/关陇/山东/江南/合作/条件性"
            }
          ],
          "co_optation": [
            {
              "trigger": "旧隋官僚/士人/门阀/关陇/山东/江南/合作/条件性",
              "who_benefits": "三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）",
              "who_bears": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
              "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》/陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
              "consequence": "李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举/律令—关陇/山东/江南（618）；条件性。"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》/研究重释李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举/律令—关陇/山东/江南（618）",
              "who_benefits": "后世/研究",
              "who_bears": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
              "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》/陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
              "consequence": "李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举/律令—关陇/山东/江南（618）被重释；评价争议；不写单一/必然。"
            }
          ],
          "corruption": [
            {
              "trigger": "李渊/唐王—武德—关陇/太原/长安（618）/旧势力/后起压力",
              "who_benefits": "李渊/唐王—武德—关陇/太原/长安（618）（条件性）",
              "who_bears": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
              "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》/陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
              "consequence": "李渊/唐王—武德—三省六部/府兵/均田/租庸调/科举/律令—关陇/山东/江南（618）走样/条件性；评价争议。"
            }
          ]
        },
        "notes": "618唐初武德；非“贞观已到/完备/王朝/铁板”。"
      }
    ],
    "venues": [
      {
        "id": "venue.tang.changan",
        "name": "长安—李渊/唐王—武德—三省六部/旧隋官僚/士人/群雄（618）",
        "who_enters": [
          "李渊/唐王/关陇/三省六部/旧隋官僚/士人/门阀",
          "农民/军户/府兵（间接/承担）",
          "群雄/突厥/使者（条件性）"
        ],
        "procedure": [
          "李渊/唐王/武德/三省六部/府兵/均田/租庸调/科举/律令/朝议",
          "旧隋官僚/士人/关陇/山东/江南/科举/合作/条件性"
        ],
        "veto_points": [
          "群雄/王世充/窦建德/李密/并立/条件性",
          "东突厥/称臣/贡赋/掠边/条件性",
          "农民/军户/逃徙/抵抗/条件性"
        ],
        "scope": "618李渊/唐王/长安/关陇/武德—三省六部/府兵/均田/租庸调/科举/律令/群雄/突厥；条件性。",
        "records_leakage": {
          "records": "《旧唐书》/《新唐书》/《资治通鉴》/《唐律疏议》/研究",
          "leakage": "农民/军户/府兵/妇女/儿童多无自述；经文献/墓志/考古推断；数字为估算"
        },
        "active_when": [
          "618（长安/李渊/武德）",
          "后贞观/开元/安史"
        ],
        "evidence": [
          {
            "id": "ev.venue.tang.changan.618",
            "statement": "618李渊/唐王/长安/关陇/武德—三省六部/府兵/均田/租庸调/科举/律令/群雄/突厥；条件性。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ],
        "notes": "非“现代议会/贞观已到/王朝/完备”；写具体李渊/长安/武德/三省六部/均田/府兵/群雄/突厥。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.tang.laws",
        "local_name": "隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）",
        "category": "ritual_law",
        "provenance": {
          "period": "618—907（本变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）；口传/仪式。"
          ],
          "written": [
            "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》；研究。"
          ]
        },
        "symbols": [
          "律令/礼法/三省六部/科举/经学/士人/长安",
          "李渊/唐王/武德/关陇/山东/江南",
          "后贞观/开元（后）"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "律令/礼法/三省六部/科举/条件性"
        ],
        "carriers": [
          "李渊/唐王/三省六部/旧隋官僚/士人/门阀",
          "农民/军户（条件性）"
        ],
        "institutions": [
          {
            "name": "tang.laws"
          }
        ],
        "status": {
          "state": "618隋唐律令/礼法/三省六部/科举/经学/士人与李渊/武德/群雄/突厥并存；沿隋制/未定；后贞观/开元；非“完备/铁板/单一”。",
          "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        },
        "reinterpretation_evidence": [
          "隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）；618。",
          "后世/研究重释隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）；评价争议；不写“单一/原始/铁板”。"
        ],
        "translation_chain": [
          {
            "chain_id": "tradition.tang.laws",
            "locale": "口传/仪式/文献（条件性）",
            "original": "隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）",
            "translated": "李渊/唐王/三省六部/旧隋官僚/士人/门阀/农民/军户（条件性）；条件性",
            "period": "618—907",
            "carriers": [
              "李渊/唐王/三省六部/旧隋官僚/士人/门阀",
              "农民/军户（条件性）"
            ],
            "note": "研究重释；条件性。"
          }
        ],
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "隋唐律令/礼法/三省六部/科举/士人/经学（618，沿隋制/未定）；评价争议。"
          }
        ],
        "linked_currents": [
          "current.tang.liyuan-order"
        ],
        "misreadings": [
          "把“律令/礼法/科举/士人”读成“完备/铁板/贞观已到/单一”；把618唐读成“已开元/已安史/王朝”。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年已具；入场即具",
          "path": "seat.east-asia-core.tang-song 618 初始传统",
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
        "id": "tradition.tang.guanlong",
        "local_name": "关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）",
        "category": "custom",
        "provenance": {
          "period": "618—907（本变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "texts": {
          "oral": [
            "关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）；口传/仪式。"
          ],
          "written": [
            "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》；研究。"
          ]
        },
        "symbols": [
          "关陇/山东/江南/门阀/旧隋官僚/军功/乡里/祖先/礼俗",
          "李渊/唐王/长安/武德/均田/租庸调/府兵",
          "后贞观/开元（后）"
        ],
        "concepts": [
          "term.early.ancestor-rites",
          "term.early.sacred-order",
          "term.early.customary-law",
          "term.early.reciprocity",
          "关陇/门阀/旧隋官僚/乡里/祖先/条件性"
        ],
        "carriers": [
          "李渊/唐王/关陇/旧隋官僚/士人/门阀",
          "农民/军户/村社/妇女/儿童（条件性）"
        ],
        "institutions": [
          {
            "name": "tang.guanlong"
          }
        ],
        "status": {
          "state": "618关陇/山东/江南/门阀/旧隋官僚/军功/乡里/祖先/礼俗与律令/科举/均田/府兵/群雄/突厥并存；条件性；非“单一/原始/铁板”。",
          "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        },
        "reinterpretation_evidence": [
          "关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）；618。",
          "后世/研究重释关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）；评价争议；不写“单一/原始/铁板”。"
        ],
        "translation_chain": [
          {
            "chain_id": "tradition.tang.guanlong",
            "locale": "口传/仪式/文献（条件性）",
            "original": "关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）",
            "translated": "李渊/唐王/关陇/旧隋官僚/士人/门阀/农民/军户/村社/妇女/儿童（条件性）；条件性",
            "period": "618—907",
            "carriers": [
              "李渊/唐王/关陇/旧隋官僚/士人/门阀",
              "农民/军户/村社/妇女/儿童（条件性）"
            ],
            "note": "研究重释；条件性。"
          }
        ],
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "关陇/山东/江南—门阀/旧隋官僚/军功/乡里/祖先/礼俗（618）；评价争议。"
          }
        ],
        "linked_currents": [
          "current.tang.land-order"
        ],
        "misreadings": [
          "把关陇/门阀/旧隋官僚/乡里/祖先/礼俗读成“原始/单一/无文化/铁板”；把618唐读成“已贞观/已开元/已安史/王朝”。"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年已具；入场即具",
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
          "society": "李渊/唐王—武德—关陇/太原/长安（618）/三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）/东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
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
        "local_name": "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）",
        "gloss": "618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/宗庸调/科举/律令/群雄/东突厥；后贞观/开元/安史；非“贞观已到/王朝/铁板”。",
        "claims": {
          "authority": "李渊/唐王/武德/关陇/长安/三省六部；条件性；非“贞观已到/王朝/单一王权”。",
          "obligation": "农民/军户/府兵承担均田/租庸调/徭役/兵役；逃徙/抵抗（条件性）。",
          "wealth_labor": "均田/租庸调/府兵/粮/绢/互市/条件性。",
          "family_gender": "村社/家户/婚姻/妇女/儿童/方言。",
          "sacred_ritual": "律令/礼法/科举/经学/关陇/门阀/乡里/祖先/礼俗。",
          "membership": "李渊/唐王/三省六部/旧隋官僚/士人/门阀/农民/军户；逃徙/条件性。"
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
            "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
            "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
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
            "name": "李渊/唐王"
          }
        ],
        "institutions": [
          {
            "name": "李渊/唐王"
          }
        ],
        "channels": [
          {
            "name": "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）"
          }
        ],
        "patrons": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "actions": [
          {
            "name": "618李渊/唐王/长安/武德/三省六部/府兵/均田/科举"
          },
          {
            "name": "农民/军户/均田/租庸调/徭役/逃徙/抵抗"
          },
          {
            "name": "群雄/突厥/后起"
          }
        ],
        "texts_slogans": [
          "李渊/唐王/武德/长安/关陇/三省六部/府兵/均田/科举",
          "群雄/并立/东突厥/称臣/贡赋/条件性",
          "后贞观/开元/安史（后）"
        ],
        "stance_to": {
          "relation": "李渊/唐王—三省六部—均田/租庸调/府兵—农民/军户（并存/条件性）",
          "goal": "支持“唐初—武德/府兵/均田/科举/618”目标（条件性）",
          "policy": "支持 policy.tang.juntian（入口）/ policy.tang.renting（在行）"
        },
        "allies": [],
        "opponents": [
          {
            "name": "群雄/王世充/窦建德/李密/并立/条件性"
          },
          {
            "name": "东突厥/称臣/掠边/条件性"
          },
          {
            "name": "后贞观/安史"
          }
        ],
        "repression": [
          {
            "note": "均田/租庸调/徭役/兵役/农民/军户/府兵承担；条件性；非“极权/贞观已到/王朝/铁板”。"
          }
        ],
        "co_optation": [
          {
            "note": "以武德/关陇/三省六部/府兵/均田/科举/旧隋官僚/门阀吸纳群雄/士人/农民；农民/军户承担/被排除（条件性）。"
          }
        ],
        "factions": [
          {
            "name": "李渊/唐王/关陇/三省六部/旧隋官僚"
          },
          {
            "name": "农民/军户/府兵/村社"
          },
          {
            "name": "群雄/并立"
          },
          {
            "name": "东突厥/条件性"
          }
        ],
        "recent_evidence": [
          "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）；618；条件性。",
          "后起/条件性（见 horizon）。"
        ],
        "appears_if": [
          "fact.tang.liyuan",
          "fact.tang.institutions"
        ],
        "cannot_if": [],
        "status": {
          "state": "有组织/618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/科举：618即具；群雄/突厥并立；后贞观/开元/安史；非“贞观已到/王朝/铁板”。",
          "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        },
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "type": "secondary",
            "note": "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）；评价争议。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年入场即具（fact.tang.liyuan/fact.tang.institutions）",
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
          "society": "李渊/唐王—武德—关陇/太原/长安（618）/三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）/东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
          "conditions": [
            "fact.tang.land",
            "fact.tang.institutions"
          ],
          "carriers": [
            "actor.tang.people",
            "actor.tang.officials"
          ]
        },
        "local_name": "均田/租庸调/府兵—农民/军户—村社—租税/徭役/兵役（618）",
        "gloss": "618均田/租庸调/府兵/农民/军户/村社/租税/徭役/兵役/户籍；沿隋制/未定/条件性；后贞观/开元/安史；非“和谐/完备/单一/王朝”。",
        "claims": {
          "authority": "李渊/唐王/三省六部/旧隋官僚/门阀；条件性；非“单一王权/已完备”。",
          "obligation": "农民/军户/府兵承担均田/租庸调/徭役/兵役；逃徙/抵抗（条件性）。",
          "wealth_labor": "均田/租庸调/府兵/粮/绢/村社/条件性。",
          "family_gender": "村社/家户/婚姻/妇女/儿童/方言。",
          "sacred_ritual": "关陇/门阀/乡里/祖先/礼俗/律令/条件性。",
          "membership": "农民/军户/府兵/村社/方言；逃徙/条件性。"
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
            "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
            "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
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
            "name": "均田/租庸调/府兵"
          }
        ],
        "institutions": [
          {
            "name": "均田/租庸调/府兵"
          }
        ],
        "channels": [
          {
            "name": "均田/租庸调/府兵—农民/军户—村社—租税/徭役/兵役（618）"
          }
        ],
        "patrons": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "actions": [
          {
            "name": "618均田/租庸调/府兵/户籍/农民/军户/村社"
          },
          {
            "name": "农民/军户/徭役/兵役/逃徙/抵抗"
          },
          {
            "name": "群雄/突厥/后起"
          }
        ],
        "texts_slogans": [
          "均田/租庸调/府兵/农民/军户/租税/徭役/兵役",
          "沿隋制/未定/群雄/突厥/条件性",
          "后贞观/开元/安史（后）"
        ],
        "stance_to": {
          "relation": "李渊/唐王—东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（并存/条件性）",
          "goal": "支持“唐初—武德/府兵/均田/科举/618”目标（条件性）",
          "policy": "支持 policy.tang.juntian（入口）/ policy.tang.renting（在行）"
        },
        "allies": [],
        "opponents": [
          {
            "name": "李渊/唐王/官僚（租庸调/徭役/条件性）"
          },
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "东突厥/掠边/条件性"
          }
        ],
        "repression": [
          {
            "note": "均田/租庸调/徭役/兵役/农民/军户/府兵承担；条件性；非“极权/和谐/完备/单一/王朝”。"
          }
        ],
        "co_optation": [
          {
            "note": "以均田/租庸调/府兵/户籍/科举/律令吸纳农民/军户/士人；农民/军户承担/被排除（条件性）。"
          }
        ],
        "factions": [
          {
            "name": "农民/军户/府兵/村社"
          },
          {
            "name": "李渊/唐王/三省六部/旧隋官僚"
          },
          {
            "name": "群雄/并立"
          },
          {
            "name": "东突厥/条件性"
          }
        ],
        "recent_evidence": [
          "均田/租庸调/府兵—农民/军户—村社—租税/徭役/兵役（618）；618；条件性。",
          "后起/条件性（见 horizon）。"
        ],
        "appears_if": [
          "fact.tang.land",
          "fact.tang.institutions"
        ],
        "cannot_if": [],
        "status": {
          "state": "有组织/618均田/租庸调/府兵/农民/军户/村社/租税/徭役/兵役：618即具；沿隋制/未定；后贞观/开元/安史；非“和谐/完备/单一/王朝”。",
          "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        },
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "type": "secondary",
            "note": "均田/租庸调/府兵—农民/军户—村社—租税/徭役/兵役（618）；评价争议。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年入场即具（fact.tang.land/fact.tang.institutions）",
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
    "currentCandidates": [
      {
        "id": "current.tang.zhenguan",
        "context": {
          "region": "OZ-01",
          "era": "B3",
          "year": 626,
          "band_id": "B3",
          "seat": "seat.east-asia-core.tang-song",
          "society": "李渊/唐王—武德—关陇/太原/长安（618）/三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）/东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）",
          "conditions": [
            "fact.tang.zhenguan"
          ]
        },
        "local_name": "贞观/626后/开元/安史（后/条件性）",
        "gloss": "后起条件性/评价争议：贞观/626后/开元/安史/唐中期；618未发生；非“必然/已到/王朝/单一”。",
        "claims": {
          "authority": "贞观/开元/唐中期（后）；条件性；非“必然/王朝/单一王权”。",
          "obligation": "农民/军户/府兵承担租庸调/徭役/兵役（后）；条件性。",
          "wealth_labor": "均田/租庸调/府兵/粮/绢（后）；条件性。",
          "family_gender": "村社/家户/妇女/儿童（后）。",
          "sacred_ritual": "律令/礼法/科举/士人（后）。",
          "membership": "贞观/开元/安史/唐中期（后）；618未发生。"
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
            "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
            "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.tang.zhenguan"
          ]
        },
        "linked_traditions": [
          "tradition.tang.laws",
          "tradition.tang.guanlong"
        ],
        "interface_hooks": [],
        "organizations": [
          {
            "name": "贞观/626后/开元/安史（后/条件性）"
          }
        ],
        "institutions": [
          {
            "name": "贞观/626后/开元/安史（后/条件性）"
          }
        ],
        "channels": [
          {
            "name": "贞观/626后/开元/安史（后/条件性）"
          }
        ],
        "patrons": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "actions": [
          {
            "name": "贞观/626后/开元/安史（后/条件性）"
          }
        ],
        "texts_slogans": [
          "贞观/626后/开元/安史（后）",
          "618未发生；非“必然/已到/王朝/单一”"
        ],
        "stance_to": {
          "relation": "李渊/唐王—三省六部—均田/租庸调/府兵—农民/军户（并存/条件性）",
          "goal": "支持“唐初—武德/府兵/均田/科举/618”目标（条件性）",
          "policy": "支持 policy.tang.juntian（入口）/ policy.tang.renting（在行）"
        },
        "allies": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "opponents": [
          {
            "name": "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）"
          }
        ],
        "repression": [
          {
            "note": "贞观/626后/开元/安史（后/条件性）；条件性；非“必然/单一”。"
          }
        ],
        "co_optation": [
          {
            "note": "贞观/626后/开元/安史（后/条件性）；条件性。"
          }
        ],
        "factions": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "recent_evidence": [
          "贞观/626后/开元/安史（后/条件性）；618；条件性。",
          "后起/条件性（见 horizon）。"
        ],
        "appears_if": [
          "fact.tang.zhenguan"
        ],
        "cannot_if": [
          "fact.tang.anlushan"
        ],
        "status": {
          "state": "候选/后续（fact.tang.zhenguan=false at 618）：贞观/626后/开元/安史/唐中期；618未发生；非“必然/已到/王朝/单一”。",
          "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        },
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "type": "secondary",
            "note": "贞观/626后/开元/安史（后/条件性）；评价争议。"
          }
        ],
        "reachability": {
          "rarity": "common",
          "basis": "618年入场即具（fact.tang.zhenguan）",
          "path": "seat.east-asia-core.tang-song 618 初始思潮",
          "seat_refs": [
            "seat.east-asia-core.tang-song"
          ],
          "year_window": [
            626,
            907
          ]
        },
        "year": 626,
        "notes": "候选；618不主动/不可用；fact.tang.zhenguan=false at 618。"
      }
    ],
    "programs": [
      {
        "program_id": "program.tang.liyuan",
        "emic_name": "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）",
        "gloss": "618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/科举/律令/群雄/东突厥；农民/军户/府兵承担；后贞观/开元/安史；非“贞观已到/王朝/铁板”。",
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
        "diagnosis": "618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/科举/律令/群雄/东突厥；农民/军户/府兵承担；后贞观/开元/安史；非“贞观已到/王朝/铁板”。",
        "status": "organized",
        "claims": [
          "李渊/唐王/武德/长安/三省六部/府兵/均田/科举（618即具）",
          "群雄/东突厥/条件性；后贞观/开元/安史"
        ],
        "goals": [
          {
            "claim": "李渊/唐王/武德/长安/三省六部/府兵/均田/科举（618即具）",
            "priority": "high",
            "note": "现实目标；非“单一/铁板/必然”。"
          },
          {
            "claim": "群雄/东突厥/条件性；后贞观/开元/安史",
            "priority": "medium",
            "note": "条件性/评价争议。"
          }
        ],
        "means": [
          "李渊/唐王/关陇/长安/三省六部/府兵/均田/科举/律令",
          "群雄/东突厥/称臣/贡赋/盟誓/条件性"
        ],
        "timetable": {
          "order": [
            "李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）",
            "618—907 后续条件性"
          ],
          "horizons": [
            {
              "year": 618,
              "note": "变体入场"
            },
            {
              "year": 763,
              "note": "后续/条件性"
            },
            {
              "year": 907,
              "note": "后起/争议"
            }
          ],
          "note": "非自动/非“单一/必然”。"
        },
        "supporters": [
          {
            "name": "actor.tang.liyuan"
          },
          {
            "name": "actor.tang.officials"
          }
        ],
        "bearers": [
          "农民/军户/府兵/村社/工匠/妇女/儿童"
        ],
        "organizations": [
          {
            "name": "李渊/唐王"
          }
        ],
        "patrons": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "beneficiaries": [
          "actor.tang.liyuan（条件性）"
        ],
        "burden_bearers": [
          "农民/军户/府兵/村社/工匠/妇女/儿童"
        ],
        "opponents": [
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "东突厥/称臣/贡赋/掠边/条件性"
          },
          {
            "name": "后贞观/安史"
          }
        ],
        "rivals": [
          {
            "name": "群雄/并立/条件性"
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
            "fact.tang.land"
          ],
          "cannot_if": [],
          "note": "618即具条件；后起/条件性。"
        },
        "evidence_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "618—907（本变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "非“单一/铁板/必然”；写具体李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—群雄/突厥（618）。"
      },
      {
        "program_id": "program.tang.land",
        "emic_name": "均田/租庸调/府兵—农民/军户—村社/租税/徭役/兵役（618）",
        "gloss": "618均田/租庸调/府兵/户籍/农民/军户/村社/租税/徭役/兵役；沿隋制/未定；条件性；后贞观/开元/安史；非“和谐/完备/单一/王朝”。",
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
        "diagnosis": "618均田/租庸调/府兵/户籍/农民/军户/村社/租税/徭役/兵役；沿隋制/未定；条件性；后贞观/开元/安史；非“和谐/完备/单一/王朝”。",
        "status": "organized",
        "claims": [
          "均田/租庸调/府兵/户籍/农民/军户/村社（618初沿隋制/未定）",
          "后贞观/开元/安史/条件性"
        ],
        "goals": [
          {
            "claim": "均田/租庸调/府兵/户籍/农民/军户/村社（618初沿隋制/未定）",
            "priority": "high",
            "note": "现实目标；非“单一/铁板/必然”。"
          },
          {
            "claim": "后贞观/开元/安史/条件性",
            "priority": "medium",
            "note": "条件性/评价争议。"
          }
        ],
        "means": [
          "均田/租庸调/府兵/户籍/三省六部/律令",
          "农民/军户/徭役/兵役/条件性"
        ],
        "timetable": {
          "order": [
            "均田/租庸调/府兵—农民/军户—村社/租税/徭役/兵役（618）",
            "618—907 后续条件性"
          ],
          "horizons": [
            {
              "year": 618,
              "note": "变体入场"
            },
            {
              "year": 763,
              "note": "后续/条件性"
            },
            {
              "year": 907,
              "note": "后起/争议"
            }
          ],
          "note": "非自动/非“单一/必然”。"
        },
        "supporters": [
          {
            "name": "actor.tang.officials"
          },
          {
            "name": "actor.tang.people"
          }
        ],
        "bearers": [
          "农民/军户/府兵/工匠/妇女/儿童/村社"
        ],
        "organizations": [
          {
            "name": "均田/租庸调/府兵"
          }
        ],
        "patrons": [
          {
            "name": "李渊/唐王—武德—关陇/太原/长安（618）"
          }
        ],
        "beneficiaries": [
          "actor.tang.officials（条件性）"
        ],
        "burden_bearers": [
          "农民/军户/府兵/工匠/妇女/儿童/村社"
        ],
        "opponents": [
          {
            "name": "李渊/唐王/官僚（租庸调/徭役/条件性）"
          },
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "东突厥/掠边/条件性"
          }
        ],
        "rivals": [
          {
            "name": "李渊/唐王/官僚（租庸调/徭役/条件性）"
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
            "fact.tang.land"
          ],
          "cannot_if": [],
          "note": "618即具条件；后起/条件性。"
        },
        "evidence_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "provenance": {
          "period": "618—907（本变体取 618）",
          "era_band": "B3",
          "year_start": 618,
          "year_end": 907,
          "region": "OZ-01"
        },
        "interface_hooks": [],
        "notes": "非“单一/铁板/必然”；写具体均田/租庸调/府兵—农民/军户—村社/租税/徭役/兵役（618）。"
      }
    ],
    "goalClusters": [
      {
        "id": "goal.tang.order",
        "seat_ref": "seat.east-asia-core.tang-song",
        "statement": "618年以李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—府兵/均田/租庸调/科举/律令组织唐初；实际有农民/军户/府兵承担租庸调/徭役/兵役；群雄/东突厥并立（条件性）；后贞观/开元/安史为后条件；不写“贞观已到/开元/安史/王朝”。",
        "genealogy": {
          "program_refs": [
            "program.tang.liyuan",
            "program.tang.land"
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
            "李渊/唐王/关陇/三省六部/旧隋官僚：武德/长安/府兵/均田/科举/律令",
            "农民/军户/府兵：生存/均田/租庸调/徭役/兵役/村社/逃徙/抵抗",
            "群雄/东突厥：并立/称臣/贡赋/掠边/条件性（后贞观/开元/安史：后起）"
          ],
          "dependencies": [
            "李渊/唐王/关陇/长安/三省六部/旧隋官僚/府兵/均田/租庸调/科举/律令",
            "农民/军户/府兵/村社/租庸调/徭役/兵役",
            "群雄/东突厥/条件性；后贞观/开元/安史"
          ],
          "external_pressures": [
            "群雄/并立/条件性",
            "东突厥/称臣/贡赋/掠边/条件性",
            "后贞观/开元/安史"
          ],
          "path_dependencies": [
            "618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/科举",
            "群雄/东突厥/条件性；后贞观/开元/安史"
          ]
        },
        "supporters": [
          {
            "name": "actor.tang.liyuan"
          },
          {
            "name": "actor.tang.officials（条件性）"
          },
          {
            "name": "actor.tang.people（条件性）"
          }
        ],
        "payers": [
          {
            "name": "actor.tang.people（农民/军户/府兵/工匠/妇女/儿童）"
          },
          {
            "name": "农民/军户/府兵/村社"
          }
        ],
        "opponents": [
          {
            "name": "群雄/并立/条件性"
          },
          {
            "name": "东突厥/称臣/掠边/条件性"
          },
          {
            "name": "后贞观/安史"
          }
        ],
        "promise": "618年李渊/唐王—武德—关陇/长安—三省六部/府兵/均田/租庸调/科举—群雄/东突厥；实际有农民/军户/府兵承担；不写“贞观已到/王朝”。",
        "criteria": [
          {
            "criterion": "李渊/唐王/关陇/长安/三省六部/府兵/均田/科举是否维持",
            "test": [
              "fact.tang.liyuan",
              "fact.tang.institutions"
            ]
          },
          {
            "criterion": "均田/租庸调/府兵/农民/军户是否维持",
            "test": [
              "fact.tang.land",
              "fact.tang.institutions"
            ]
          },
          {
            "criterion": "群雄/东突厥/后贞观/安史（条件性）",
            "test": [
              "fact.tang.turk",
              "fact.tang.zhenguan",
              "fact.tang.anlushan"
            ]
          }
        ],
        "horizon": "618—907；后起/条件性/争议",
        "tensions": [
          "李渊/唐王/关陇/三省六部 vs 群雄/东突厥（并立/称臣/条件性）",
          "农民/军户/府兵 vs 均田/租庸调/徭役/兵役（承担/逃徙/抵抗）",
          "旧隋官僚/士人/门阀 vs 李渊/唐王/科举（合作/条件性）",
          "后贞观/开元/安史后起/条件性"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "“李渊/唐王/长安/武德/三省六部/府兵/均田/科举”可被重释（贞观已到/完备/王朝/铁板）；反对“贞观已到/完备/王朝/铁板”",
          "“群雄/东突厥/后贞观/安史”可被重释；评价争议/后起"
        ],
        "deviation_cost": {
          "coalition": "李渊/唐王/关陇/三省六部/旧隋官僚/农民/军户/府兵离心/群雄并立/逃徙（条件性）",
          "current": "李渊/唐王/关陇/三省六部/旧隋官僚/农民/军户/府兵离心/群雄并立/逃徙（条件性）",
          "note": "失信/偏离会削弱武德/长安/关陇/三省六部/府兵/均田/科举/群雄/突厥；不必为固定惩罚数值。"
        },
        "evidence": [
          {
            "id": "ev.goal.east-asia-core.tang-song.618",
            "statement": "618年以李渊/唐王—武德—关陇/长安—三省六部/旧隋官僚—府兵/均田/租庸调/科举/律令组织唐初；实际有农民/军户/府兵承担租庸调/徭役/兵役；群雄/东突厥并立（条件性）；后贞观/开元/安史为后条件；不写“贞观已到/开元/安史/王朝”。",
            "evidence_status": "debated",
            "source_refs": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
            ]
          }
        ],
        "notes": "W10 变体单 claim 顶层；criteria 含结构化 test；618 入场。"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.tang.juntian",
        "domain": "land",
        "name": "李渊/唐王—武德—均田/租庸调/府兵—农民/军户（618）",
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
          "618李渊/唐王/武德/关陇/长安/均田/租庸调/府兵/三省六部/科举/律令/群雄/东突厥；618即具；沿隋制/未定；条件性；后贞观/开元/安史；非“贞观已到/王朝/铁板”。"
        ],
        "payments": {
          "who_pays": [
            "李渊/唐王—武德—关陇/太原/长安（618）"
          ],
          "who_benefits": [
            "李渊/唐王—武德—均田/租庸调/府兵—农民/军户（618）"
          ],
          "unaccounted": [
            "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "618 即具条件；入口可行。"
          }
        ],
        "distortion_directions": [
          "群雄/并立/条件性",
          "东突厥/称臣/掠边/条件性",
          "农民/军户/逃徙/抵抗",
          "后贞观/安史"
        ],
        "conditions": [
          "fact.tang.liyuan",
          "fact.tang.land"
        ],
        "if_no_action": "不均田/不租庸调/不府兵/不科举：武德/长安/关陇/三省六部/均田/府兵更弱；群雄/东突厥/后贞观/安史/条件性；不是“贞观已到/王朝/必然”。",
        "reversibility": "可逆性中等：均田/租庸调/府兵/科举/律令可调整；群雄/东突厥/后贞观/安史改变。",
        "variants": [
          "李渊/唐王—武德—均田/租庸调/府兵—农民/军户（618）（618）"
        ],
        "cross_context_examples": [
          {
            "context": "李渊/唐王—武德—均田/租庸调/府兵—农民/军户（618）（618）",
            "outcome": "均田/租庸调/府兵/科举/律令维持/条件性；农民/军户/府兵承担；群雄/东突厥并立；争议；非“贞观已到/完备/王朝/铁板”。",
            "outcome_class": "mixed",
            "sources": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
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
          "note": "618—907；入口 618 即可行。"
        },
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "李渊/唐王—武德—均田/租庸调/府兵—农民/军户（618）；618；评价争议。"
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
              "note": "618李渊/武德/均田/租庸调/府兵/农民/军户；沿隋制/未定；试点估算，待校准。"
            }
          ]
        },
        "notes": "变体模板；ID/数值/条件/来源不改。"
      },
      {
        "id": "policy.tang.renting",
        "domain": "tax_corvee",
        "name": "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）",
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
          "618李渊/唐王/武德/三省六部/府兵/均田/租庸调/科举/律令/农民/军户/群雄/东突厥；618在行；沿隋制/未定；条件性；后贞观/开元/安史；非“贞观已到/王朝/铁板”。"
        ],
        "payments": {
          "who_pays": [
            "李渊/唐王—武德—关陇/太原/长安（618）"
          ],
          "who_benefits": [
            "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）"
          ],
          "unaccounted": [
            "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "618 即具条件；入口可行。"
          }
        ],
        "distortion_directions": [
          "李渊/唐王—武德—关陇/太原/长安（618）—旧势力抵抗/走样",
          "东突厥/始毕/颉利—称臣/贡赋/马/盟誓/掠边（618，外部/条件性）—承担/逃徙/抵抗"
        ],
        "conditions": [
          "fact.tang.liyuan",
          "fact.tang.institutions"
        ],
        "if_no_action": "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）不立：秩序/财政/民生弱化；李渊/唐王—武德—关陇/太原/长安（618）受损；非“必然”。",
        "reversibility": "可逆性中等；618后条件变化。",
        "variants": [
          "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）（618）"
        ],
        "cross_context_examples": [
          {
            "context": "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）（618）",
            "outcome": "维持/条件性/李渊/唐王—武德—关陇/太原/长安（618）与三省六部/府兵/均田/科举—关陇/山东/江南旧隋官僚—士人（618）互动；评价争议",
            "outcome_class": "mixed",
            "sources": [
              "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
              "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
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
          "note": "618—907；在行模板（不与入口同 policyRef）。"
        },
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "李渊/唐王—武德—租庸调/府兵—三省六部/农民/军户（618 在行）；618；评价争议。"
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
              "note": "618租庸调/府兵/三省六部/农民/军户；沿隋制/未定；试点估算，待校准。"
            }
          ]
        },
        "notes": "变体模板；ID/数值/条件/来源不改。"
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
          "program.tang.land"
        ],
        "evidence_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》"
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
              "note": "618租庸调/府兵/三省六部/农民/军户/徭役/兵役；试点估算，待校准。"
            }
          ]
        }
      }
    ],
    "obligations": [
      {
        "id": "obligation.tang.corvee",
        "instance": "relation.tang.land",
        "type": "均田/租庸调/徭役/兵役（农民/军户/府兵—李渊/唐王/三省六部）",
        "terms": "农民/军户/府兵向李渊/唐王/三省六部/旧隋官僚承担均田/租庸调/徭役/兵役/户籍；习俗/强制/合作并存；逃徙/抵抗（条件性）；不是“自由平等/和谐/完备/单一”。",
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
              "note": "618农民/军户/府兵/均田/租庸调/徭役/兵役；试点估算，待校准。"
            }
          ]
        },
        "consequence": {
          "note": "拖欠/逃避→租庸调/徭役/兵役/户籍/逃徙/抵抗；农民/军户/府兵承担；条件性，无固定数值。"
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
            "name": "李渊/唐王/三省六部/旧隋官僚/关陇"
          }
        ],
        "who_executes": [
          {
            "name": "李渊/唐王/三省六部/旧隋官僚/府兵/农民/军户"
          },
          {
            "name": "农民/军户/府兵（间接/承担）"
          }
        ],
        "who_bears": [
          {
            "name": "农民/军户/府兵/工匠/妇女/儿童"
          },
          {
            "name": "村社底层（条件性）"
          }
        ],
        "harms": [
          "均田/租庸调/徭役/兵役/村社/农民/军户",
          "群雄/并立/东突厥/称臣/贡赋/掠边",
          "农民/军户/府兵承担",
          "后贞观/开元/安史",
          "评价争议"
        ],
        "magnitude": {
          "basis": "618李渊/唐王/长安/均田/租庸调/府兵/户/口无确数；经《旧唐书》/《新唐书》/《资治通鉴》/研究不足以定确数；数字为约数/争议/试点估算。",
          "note": "数字为约数/争议/试点估算。"
        },
        "distribution": "李渊/唐王/三省六部/旧隋官僚/关陇/条件性得利；农民/军户/府兵承担；群雄/东突厥/条件性；后贞观/安史/条件性；评价争议。",
        "text_concise": "618李渊/唐王/长安/武德—三省六部—府兵/均田/租庸调/科举—农民/军户/府兵；群雄/东突厥并立；后贞观/开元/安史；评价争议；非“贞观已到/王朝/铁板”。",
        "text_explicit": "618年李渊/唐王/长安/武德/关陇—三省六部/旧隋官僚—府兵/均田/租庸调/科举/律令—农民/军户/府兵/村社/工匠/妇女/儿童；群雄/王世充/窦建德/李密/东突厥/称臣/贡赋/掠边并立；后贞观/626后/开元/安史；李渊/唐王/三省六部/关陇得利/条件性；农民/军户/府兵承担；评价争议；不是“贞观已到/开元/安史/王朝/完备/铁板/必然”。",
        "mechanism_effects": [
          "change_register",
          "set_flag"
        ],
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "outcome.tang.618；评价争议。"
          }
        ],
        "contestation": [
          {
            "note": "618李渊/唐王/武德/关陇/三省六部/府兵/均田/科举/群雄/东突厥/后贞观/开元/安史/年代与规模有争议；不同史料（《旧唐书》/《新唐书》/《资治通鉴》/墓志/研究）立场不同；评价争议。"
          }
        ],
        "memory": {
          "note": "《旧唐书》/《新唐书》/《资治通鉴》/《唐律疏议》/后世研究记618李渊/唐王/长安/武德/关陇/三省六部/府兵/均田/科举/群雄/东突厥；后贞观/开元/安史；农民/军户/府兵/妇女/儿童多经他者记录。"
        },
        "accounting": {
          "counted": [
            "李渊/唐王/关陇/三省六部/旧隋官僚",
            "均田/租庸调/府兵/科举/律令/粮/绢",
            "后贞观/开元/安史（后）"
          ],
          "uncounted": [
            "农民/军户/府兵/工匠/妇女/儿童/逃徙/抵抗者",
            "被夺田者/被重役者/底层",
            "后贞观/开元/安史被波及者"
          ]
        }
      }
    ],
    "facts": [
      {
        "id": "fact.tang.liyuan",
        "region_id": "OZ-01",
        "domain": "李渊/唐王/武德—长安/关陇—隋末群雄（618）",
        "aspect": "合",
        "statement": "618年李渊/唐王/长安/武德/关陇/太原/隋恭帝禅让；王世充/窦建德/李密/群雄/突厥并立；后贞观/开元/安史为后条件；非“贞观已到/开元/安史/王朝”。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "618李渊/长安/武德/关陇；群雄/突厥/后起；条件性。",
        "trend": {
          "direction": "stable",
          "evidence": "618李渊/长安/武德/关陇；群雄/突厥/后起；条件性。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "李渊/唐王/武德—长安/关陇—隋末群雄（618）；618。"
          }
        ]
      },
      {
        "id": "fact.tang.land",
        "region_id": "OZ-01",
        "domain": "均田/租庸调/府兵/农民/军户/户籍（618，沿隋制/未定）",
        "aspect": "合",
        "statement": "618年均田/租庸调/府兵/户籍/三省六部/科举/律令沿隋制，未定/未周；农民/军户/府兵承担租庸调/兵役；条件性；非“已完备/和谐/必然”。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "618均田/租庸调/府兵/户籍/科举；618初未定；条件性。",
        "trend": {
          "direction": "stable",
          "evidence": "618均田/租庸调/府兵/户籍/科举；618初未定；条件性。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "均田/租庸调/府兵/农民/军户/户籍（618，沿隋制/未定）；618。"
          }
        ]
      },
      {
        "id": "fact.tang.turk",
        "region_id": "OZ-01",
        "domain": "东突厥/始毕/颉利/称臣/贡赋/马/盟誓（618）",
        "aspect": "安",
        "statement": "618年东突厥/始毕/颉利/称臣/贡赋/马/盟誓/互市/掠边；李渊/唐初—突厥；条件性；非“突厥=单一掠掠/唐=单一胜利/王朝”。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "618东突厥/称臣/贡赋/马/盟誓；条件性；后起。",
        "trend": {
          "direction": "stable",
          "evidence": "618东突厥/称臣/贡赋/马/盟誓；条件性；后起。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "东突厥/始毕/颉利/称臣/贡赋/马/盟誓（618）；618。"
          }
        ]
      },
      {
        "id": "fact.tang.institutions",
        "region_id": "OZ-01",
        "domain": "三省六部/府兵/均田/租庸调/科举/律令/关陇—山东—江南（618）",
        "aspect": "合",
        "statement": "618年三省六部/府兵/均田/租庸调/科举/律令/关陇/山东/江南/旧隋官僚；沿隋制/未定/条件性；非“贞观/开元已到”。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "618三省六部/府兵/均田/科举/律令；沿隋制/未定。",
        "trend": {
          "direction": "stable",
          "evidence": "618三省六部/府兵/均田/科举/律令；沿隋制/未定。"
        },
        "valid_from": 618,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "三省六部/府兵/均田/租庸调/科举/律令/关陇—山东—江南（618）；618。"
          }
        ]
      },
      {
        "id": "fact.tang.zhenguan",
        "region_id": "OZ-01",
        "domain": "贞观/626后/开元/安史（后/条件性）",
        "aspect": "合",
        "statement": "后起条件性：贞观/626后/开元/安史/唐中期（后）；618未发生（false）；非“必然/已到/单一”；条件性。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "fact.tang.zhenguan=false at 618；后起/条件性。",
        "trend": {
          "direction": "stable",
          "evidence": "fact.tang.zhenguan=false at 618；后起/条件性。"
        },
        "valid_from": 626,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "贞观/626后/开元/安史（后/条件性）；618。"
          }
        ]
      },
      {
        "id": "fact.tang.anlushan",
        "region_id": "OZ-01",
        "domain": "安史/755后/唐中期—后期（后/条件性）",
        "aspect": "安",
        "statement": "后起条件性：安史/755后/藩镇/唐后期（后）；618未发生（false）；非“必然/已到”；条件性。",
        "evidence": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
        "carrier": [
          "actor.tang.liyuan",
          "actor.tang.officials"
        ],
        "constraint": "fact.tang.anlushan=false at 618；后起/条件性。",
        "trend": {
          "direction": "stable",
          "evidence": "fact.tang.anlushan=false at 618；后起/条件性。"
        },
        "valid_from": 755,
        "valid_to": 907,
        "sources": [
          {
            "label": "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》；陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》",
            "note": "安史/755后/唐中期—后期（后/条件性）；618。"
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
        "basis": "国务院/均田/租庸调/农民/军户；数字为试点估算",
        "note": "谷物/租税领域量登记；入口0；政策/义务/流量叠加；非固定加成，待校准。"
      },
      {
        "region": "OZ-01",
        "register": "horses",
        "value": 0,
        "unit": "匹（突厥马/互市，试点估算）",
        "year": 618,
        "basis": "东突厥/马/贡赋/互市/盟誓；数字为试点估算",
        "note": "马匹/互市领域量登记；入口0；政策/流量叠加；非固定加成，待校准。"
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
        "note": "以618唐初/均田/租庸调/府兵/农民/军户/村社为基础的年度领域量流量；非固定加成；试点估算，待校准。",
        "evidence_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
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
        "note": "以618东突厥/称臣/贡赋/马/盟誓/互市为基础的年度领域量流量；条件性；非固定加成；试点估算，待校准。",
        "evidence_refs": [
          "《旧唐书·高祖本纪/食货志》/《新唐书·兵志/食货志》/《资治通鉴》/《唐律疏议》",
          "陈寅恪《隋唐制度渊源略论稿》/《唐代政治史述论稿》"
        ]
      }
    ]
  }
};
export default SEAT_VARIANT;
