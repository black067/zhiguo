// W10 多年入口变体（v8-writer-west-south）：seat.west-asia-north-africa.mesopotamia @ -1792；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.west-asia-north-africa.mesopotamia",
    "dossier_ref": "dossier.west-asia-north-africa.mesopotamia.-1792",
    "area_era_ref": "OZ-06-B1",
    "start_year": -1792,
    "entry_year": -1792,
    "entry_period": "E1",
    "arena": {
      "forums": [
        "汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰：任免/财政/仪式/军事",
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
      "汉谟拉比（Hammurabi）/巴比伦 王/宫廷",
      "神庙/书吏（ṭupšarrum）/法官/城邦 精英",
      "村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.meso1792.meso1792_order"
    ],
    "initial_current_refs": [
      "current.meso1792.hammurabi_justice_order",
      "current.meso1792.temple_agrarian_order"
    ],
    "in_force_policies": [
      "clause.meso1792.temple_rent_share"
    ],
    "actor_refs": [
      "actor.meso1792.hammurabi_court",
      "actor.meso1792.temple_scribes_judges",
      "actor.meso1792.agrarian_households"
    ],
    "entry_card": {
      "who_rules": "-1792 汉谟拉比（Hammurabi）/巴比伦 王/宫廷；神庙/书吏（ṭupšarrum）/法官/城邦 精英 共治",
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
        "-1792 汉谟拉比 即位/巴比伦 初兴"
      ],
      "paths": [
        "汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B1；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "前1792—约前1750（汉谟拉比/巴比伦；后起 加喜特/亚述/波斯）",
    "visibility": "public",
    "composite_note": "-1792 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.meso1792.seat.-1792",
        "statement": "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
        "evidence_status": "debated",
        "source_refs": [
          "Roth 1995",
          "Charpin 2012"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.meso1792.-1792",
        "note": "-1792 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "-1792 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "法典 铭文/泥板 文书/王 铭文/考古/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（前1792 汉 谟 拉 比；base -3200 未动）。不 写 加 西 特/亚 述 已 到；来源 Roth/Charpin/Van De Mieroop/Kuhrt/Postgate。",
    "name": "巴比伦（-1792）"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.mesopotamia.-1792",
    "names": {
      "endonym": "Māt Akkadīm / Bāb-ilim（巴比伦；前1792 汉谟拉比）",
      "exonyms": [
        "巴比伦"
      ],
      "period": "前1792—约前1750（本席 当前；汉谟拉比/巴比伦 初兴；后起 加喜特/亚述）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "-1792 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "法典 铭文/泥板 文书/王 铭文/考古/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "法典 铭文/泥板 文书/王 铭文/考古/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.meso1792.m1792_1792",
      "fact.meso1792.m1792_code"
    ],
    "relation_instances": [
      "relation.meso1792.temple_rent_labor",
      "relation.meso1792.king_justice_oath"
    ],
    "tradition_refs": [
      "tradition.meso1792.cuneiform_law_tradition",
      "tradition.meso1792.mesopotamian_temple_cult"
    ],
    "actor_refs": [
      "actor.meso1792.hammurabi_court",
      "actor.meso1792.temple_scribes_judges",
      "actor.meso1792.agrarian_households"
    ],
    "institution_refs": [
      "institution.meso1792.babylon_temple_palace"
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
        "from": "乌尔 第三 王朝/伊辛/拉尔萨/马里 等 城邦 竞争",
        "to": "seat.west-asia-north-africa.mesopotamia",
        "type": "汉谟拉比 即位/巴比伦 初兴",
        "year": -1792,
        "note": "-1792 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.mesopotamia"
    ],
    "currents_by_era": [
      {
        "era": "B1",
        "year_start": -1792,
        "year_end": -1752,
        "current_ref": "current.meso1792.hammurabi_justice_order",
        "note": "汉谟拉比 即位/巴比伦 初兴 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Martha T. Roth, Law Collections from Mesopotamia and Asia Minor (2nd ed., Scholars Press, 1995)",
        "type": "primary",
        "note": "汉 谟 拉 比 法 典 等 楔 形 文 字 法 律 的 一 手 译 本。"
      },
      {
        "label": "Dominique Charpin, Hammurabi of Babylon (trans. Jane Marie Todd, I. B. Tauris, 2012)",
        "type": "secondary",
        "note": "汉 谟 拉 比/巴 比 伦/法 典/正 义/城 邦 政 治。"
      },
      {
        "label": "Marc Van De Mieroop, King Hammurabi of Babylon: A Biography (Blackwell, 2005)",
        "type": "secondary",
        "note": "汉 谟 拉 比 传/两 河 城 邦/战 争/法 典/社 会。"
      },
      {
        "label": "Amélie Kuhrt, The Ancient Near East c. 3000–330 BC (Routledge, 1995)",
        "type": "secondary",
        "note": "古 代 近 东 通 史/巴 比 伦/两 河/文 明/制 度。"
      },
      {
        "label": "J. N. Postgate, Early Mesopotamia: Society and Economy at the Dawn of History (Routledge, 1992)",
        "type": "secondary",
        "note": "早 期 两 河 社 会/经 济/农 业/神 庙/村 社。"
      }
    ],
    "evidence": [
      {
        "id": "ev.meso1792.dossier.-1792",
        "statement": "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
        "evidence_status": "debated",
        "source_refs": [
          "Roth 1995",
          "Charpin 2012",
          "Van De Mieroop 2005"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.meso1792.-1792",
        "note": "-1792 年代/人物/制度 细节 有 争议"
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
      "若 -1792 未发生 汉谟拉比 即位/巴比伦 初兴，走向 可能 不同"
    ],
    "must_not_collapse": [
      "前1792 不 写 加 西 特/亚 述/新 巴 比 伦/波 斯 已 到；不 写 两 河=停 滞/汉 谟 拉 比=单 一 英 明/法 典=现 代 法 律/绝 对 独 断"
    ],
    "key_debates": [
      "汉 谟 拉 比 即 位/年 代 有 争 议/法 典 性 质/债 务 奴 役/偿 债 令 范 围 有 争 议"
    ],
    "sensitivity_notes": [
      [
        "村 社/自由 民/佃 农/奴 隶/妇 女：不 写 被 动/同 质/停 滞；写 租 税/债 务/劳 役/逃 债/抵 抗/能 动",
        "神 庙/法 典/汉 谟 拉 比：不 写 神 庙=单 一 剥 削/法 典=现 代 平 等 法 律/汉 谟 拉 比=单 一 英 明 立 法 者；写 阶 层/争 议/复 合"
      ]
    ],
    "avoid_list": [
      "加 西 特/亚 述/新 巴 比 伦/波 斯/亚 历 山 大 已 发生"
    ],
    "notes": "只覆盖 前1792 汉 谟 拉 比 入口；后 起 加 西 特/亚 述/新 巴 比 伦/波 斯 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.meso1792.hammurabi_court",
        "name": "汉谟拉比（Hammurabi）/巴比伦 王/宫廷",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.meso1792.temple_rent_labor",
            "relation.meso1792.king_justice_oath"
          ],
          "identity": "汉谟拉比（前1792）/巴比伦 王；法典/正义/神庙/城邦 联盟",
          "org": "巴比伦 宫廷/书吏/军队/法官"
        },
        "resources": [
          "王权/军队/书吏/神庙/城邦 联盟/灌溉"
        ],
        "organization": {
          "type": "巴比伦 宫廷/书吏/军队/法官",
          "reach": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "王令/法典/法官/任免/贡赋/征战/神庙 赐赠"
        ],
        "exit_options": [
          "战败/被 废/城邦 叛离"
        ],
        "venues": [
          "venue.meso1792.babylon_court"
        ],
        "demands": [
          "城邦/神庙/书吏/法官 合作；农民 租税/兵役"
        ],
        "red_lines": [
          "城邦 叛离/农民 抗税/逃债/祭司 争议"
        ],
        "posture": "以 神授 王权/法典/正义/神庙/城邦 联盟 治 巴比伦；受 神庙/书吏/城邦/村社 约束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.meso1792.1",
            "statement": "汉谟拉比（前1792）/巴比伦 王；法典/正义/神庙/城邦 联盟",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "notes": "以 神授 王权/法典/正义/神庙/城邦 联盟 治 巴比伦；受 神庙/书吏/城邦/村社 约束"
      },
      {
        "id": "actor.meso1792.temple_scribes_judges",
        "name": "神庙/书吏（ṭupšarrum）/法官/包税人/城邦 精英",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.meso1792.temple_rent_labor",
            "relation.meso1792.king_justice_oath"
          ],
          "identity": "神庙 祭司/书吏/法官/包税人/城邦 精英；祭仪/法典/文书/税/调解",
          "org": "神庙 地产/书吏 学校/法官/城邦 议会"
        },
        "resources": [
          "神庙 土地/祭仪/文字/法典/税 收 知识/地方 人脉"
        ],
        "organization": {
          "type": "神庙 地产/书吏 学校/法官/城邦 议会",
          "reach": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "祭仪/书吏 文书/判决/税 收/调解/请愿"
        ],
        "exit_options": [
          "被 王 换 人/被 削 权/联 合 反 抗"
        ],
        "venues": [
          "venue.meso1792.babylon_court"
        ],
        "demands": [
          "神庙 土地/祭仪 权/书吏 职 位/地 方 权 力"
        ],
        "red_lines": [
          "王 夺 神庙 土地/削 书吏/干预 祭仪"
        ],
        "posture": "以 祭仪/文字/法典/税 收 为 王 与 城邦 服 务/谈判；换 土 地/职 位/尊 重",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.meso1792.2",
            "statement": "神庙 祭司/书吏/法官/包税人/城邦 精英；祭仪/法典/文书/税/调解",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "notes": "以 祭仪/文字/法典/税 收 为 王 与 城邦 服 务/谈判；换 土 地/职 位/尊 重"
      },
      {
        "id": "actor.meso1792.agrarian_households",
        "name": "村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.meso1792.temple_rent_labor",
            "relation.meso1792.king_justice_oath"
          ],
          "identity": "村社 自由民/佃农/奴隶/工匠/妇女；大麦/枣/芝麻/劳役/租税/借贷",
          "org": "村社/家 族/神庙 地产/城邦"
        },
        "resources": [
          "谷 粮/劳 力/手工/地 方 知 识/家 族 网 络"
        ],
        "organization": {
          "type": "村社/家 族/神庙 地产/城邦",
          "reach": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 租 税/服 劳 役/兵 役/借 贷/请 愿/逃 匿"
        ],
        "exit_options": [
          "逃 匿/逃 债/迁 徙/投 靠 神 庙/城 邦"
        ],
        "venues": [
          "venue.meso1792.babylon_court"
        ],
        "demands": [
          "保 护/减 债/土 地/水 利/公 正"
        ],
        "red_lines": [
          "过 重 租 税/债 务 奴 役/夺 地/干 旱"
        ],
        "posture": "以 村 社/家 族/神 庙 地 产 生 产；纳 租 税/劳 役；遇 重 压 逃 匿/逃 债/起 义",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.meso1792.3",
            "statement": "村社 自由民/佃农/奴隶/工匠/妇女；大麦/枣/芝麻/劳役/租税/借贷",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "notes": "以 村 社/家 族/神 庙 地 产 生 产；纳 租 税/劳 役；遇 重 压 逃 匿/逃 债/起 义"
      }
    ],
    "relations": [
      {
        "id": "relation.meso1792.temple_rent_labor",
        "region_id": "OZ-06",
        "sector": "巴比伦 王/神庙/包税人—村社/自由民/佃农—租税/劳役/借贷（前1792）",
        "type": "王/神庙/包税人—村社—租税/劳役/借贷",
        "fields": {
          "possession_control": "土地 由 村社/神庙/王 所有；王 以 赐封/租税/徭役 介入",
          "labor_coercion_consent": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "surplus_extraction": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "汉谟拉比 以 神授 王权/正义（mišarum）/法典/神庙/城邦 联盟/战功 得 正当性；抗税/逃匿/逃债/起义/城邦 反抗"
        },
        "terms": [
          "村社/自由民/佃农/奴隶：谷粮/劳役/租税/债 务/兵役；王/神庙：保护/水利/土地/部分 减 债/秩 序"
        ],
        "predominance": {
          "status": "巴比伦 王/宫廷—神庙/书吏/法官/包税人—城邦/村社/自由民/佃农/奴隶",
          "basis": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "barley_sila",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.meso1792.m1792_1792"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "抗税/逃匿/逃债/起义/城邦 反抗"
        ],
        "recent_changes": [
          "-1792 入口 变化"
        ],
        "sources": [
          "Roth 1995"
        ],
        "notes": "不作 两河=亚细亚 停滞/神庙=单 一 剥削；写 债 务 奴 役/逃 债/抵 抗/能 动"
      },
      {
        "id": "relation.meso1792.king_justice_oath",
        "region_id": "OZ-06",
        "sector": "巴比伦 王—神庙/城邦/书吏—法典/正义（mišarum）/神 授 王 权（前1792）",
        "type": "王—神庙/城邦—法典/正义/神授",
        "fields": {
          "possession_control": "土地 由 村社/神庙/王 所有；王 以 赐封/租税/徭役 介入",
          "labor_coercion_consent": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "surplus_extraction": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "汉谟拉比 以 神授 王权/正义（mišarum）/法典/神庙/城邦 联盟/战功 得 正当性；抗税/逃匿/逃债/起义/城邦 反抗"
        },
        "terms": [
          "王：保护/公正/减 债/法 典；神庙/城邦：认 可/祭 仪/书 吏/法 官 合 作"
        ],
        "predominance": {
          "status": "巴比伦 王/宫廷—神庙/书吏/法官/包税人—城邦/村社/自由民/佃农/奴隶",
          "basis": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "barley_sila",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.meso1792.m1792_1792"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "抗税/逃匿/逃债/起义/城邦 反抗"
        ],
        "recent_changes": [
          "-1792 入口 变化"
        ],
        "sources": [
          "Roth 1995"
        ],
        "notes": "不作 汉谟拉比=单 一 英 明 立 法 者/法典=现 代 法 律；写 阶 层 差 异/争 议"
      }
    ],
    "institutions": [
      {
        "id": "institution.meso1792.babylon_temple_palace",
        "type": "巴比伦 王/神庙/书吏/法官—法典/租税/土地/灌溉（前1792 初 兴）",
        "carrier": "汉谟拉比/巴比伦 宫廷/神庙 祭司/书吏/法官",
        "rules": [
          "王 以 法典/法官/神庙/书吏/城邦 联盟/灌溉/税 收 治 理；需 神庙/书吏/城邦 配 合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.meso1792.babylon_court"
        ],
        "creation_conditions": [
          "不作 绝对 独断/现 代 国 家；王 受 神庙/书吏/城邦/惯 例 约 束"
        ],
        "evidence": [
          {
            "id": "ev.inst.meso1792.1",
            "statement": "巴比伦 王/神庙/书吏/法官—法典/租税/土地/灌溉（前1792 初 兴）",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Roth 1995",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Roth 1995",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Roth 1995",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Roth 1995",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.meso1792.babylon_court",
        "name": "巴比伦 王宫/神庙/书吏 学校/法 庭（前1792 初 兴）",
        "who_enters": [
          "王/王族/神庙 祭司/书吏/法官/城邦 使节/包税人"
        ],
        "procedure": [
          "王令/法 典/审 判/祭 仪/税 收/灌溉/城 邦 联 盟"
        ],
        "veto_points": [
          "城邦 叛离/神庙 争 议/书吏 怠 工/农民 逃 债/抗 税"
        ],
        "scope": "巴比伦/两河/马里/乌尔/拉尔萨/埃兰；前1792 初 兴",
        "records_leakage": {
          "records": "法典 铭文/泥板 文书/王 铭文/考古/研究",
          "leakage": "多 由 王 廷/神庙/书吏 上 层 书 写；奴 隶/妇 女/下 层/边 缘 群 体 少 记录"
        },
        "active_when": [
          "meso1792_hammurabi_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.meso1792.1",
            "statement": "巴比伦 王宫/神庙/书吏 学校/法 庭（前1792 初 兴）",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.meso1792.cuneiform_law_tradition",
        "local_name": "Cuneiform–mišarum 传 统（楔形 文字/法典/正义）",
        "category": "law",
        "provenance": {
          "period": "约 前 2100—前 1700（两河 法典/书 吏 传 统；前1792 前 后）",
          "era_band": "B1",
          "year_start": -2100,
          "year_end": -1700,
          "region": "OZ-06（巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）"
        },
        "texts": {
          "oral": [
            "书 吏 学 校 口 传/法 典 誦 读/判 例"
          ],
          "written": [
            "苏 美 尔/阿 卡 德/巴比伦 法 典/泥 板 文 书/判 决"
          ]
        },
        "symbols": [
          "楔 形 文 字/泥 板/法 典 碑/太 阳 神 沙 马 什"
        ],
        "concepts": [
          "mišarum（正 义/偿 债）/法 典/法 官/书 吏/神 授 王 权"
        ],
        "carriers": [
          "书 吏/法 官/神 庙 祭司/城 邦 精 英"
        ],
        "institutions": [
          "institution.meso1792.babylon_temple_palace"
        ],
        "status": {
          "state": "王/神 庙/书 吏 主导（前1792；与 更 早 苏 美 尔/阿 卡 德 法 典 传 统 并 存）",
          "evidence": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "reinterpretation_evidence": [
          "汉 谟 拉 比 以 法 典/正义/神 授 王 权 立 正 统；后 世 卡 西 特/亚 述 重 述/保 存"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Roth 1995"
        ],
        "linked_currents": [
          "current.meso1792.hammurabi_justice_order",
          "current.meso1792.temple_agrarian_order"
        ],
        "misreadings": [
          "“法 典=现 代 法 律/平 等/汉 谟 拉 比=单 一 英 明 立 法 者”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "path": "-1792 入口 → 加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.mesopotamia"
          ],
          "year_window": [
            -1792
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.meso1792.mesopotamian_temple_cult",
        "local_name": "aššu–temple 祭 仪/神 庙 传 统（马 尔 杜 克/沙 马 什/伊 什 塔 尔）",
        "category": "religion",
        "provenance": {
          "period": "长期（两河 神 庙/城 邦 神；前1792 前 后）",
          "era_band": "B1",
          "year_start": -3000,
          "year_end": -1500,
          "region": "OZ-06（巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）"
        },
        "texts": {
          "oral": [
            "祭 仪/赞 诗/占 卜/口 传"
          ],
          "written": [
            "神 话/赞 诗/占 卜 文 书/神 庙 文 书"
          ]
        },
        "symbols": [
          "神 像/神 庙/祭 坛/太 阳 神 沙 马 什/法 典 碑"
        ],
        "concepts": [
          "神 意/王 权 神 授/祭 仪/正 义/来 世"
        ],
        "carriers": [
          "神 庙 祭 司/书 吏/王/信 众"
        ],
        "institutions": [
          "institution.meso1792.babylon_temple_palace"
        ],
        "status": {
          "state": "王/神 庙 祭 司 主导（前1792；与 城 邦 神/地 方 崇 拜 并 存）",
          "evidence": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "reinterpretation_evidence": [
          "王 以 神 庙 赐 赠/祭 仪/王 权 神 授 得 正 统；祭 司 以 祭 仪/占 卜/文 书 支 持 王 权"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Roth 1995"
        ],
        "linked_currents": [
          "current.meso1792.hammurabi_justice_order",
          "current.meso1792.temple_agrarian_order"
        ],
        "misreadings": [
          "“两河 宗 教=迷 信/单 一/静 止”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "path": "-1792 入口 → 加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.mesopotamia"
          ],
          "year_window": [
            -1792
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.meso1792.hammurabi_justice_order",
        "context": {
          "region": "OZ-06",
          "era": "B1",
          "year": -1792,
          "band_id": "B1",
          "seat": "seat.west-asia-north-africa.mesopotamia",
          "society": "-1792：汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰",
          "conditions": [
            "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
            "巴比伦 王/宫廷—神庙/书吏/法官/包税人—城邦/村社/自由民/佃农/奴隶"
          ],
          "carriers": [
            "汉 谟 拉 比/巴 比 伦 宫 廷/书 吏/法 官"
          ]
        },
        "local_name": "Hammurabi–kittum/mišarum（汉 谟 拉 比/正 义/法 典 秩 序）",
        "gloss": "前1792 汉 谟 拉 比 即 位/巴 比 伦 初 兴：以 神 授 王 权/法 典/正 义/神 庙/城 邦 联 盟/灌 溉 建 王 权",
        "claims": {
          "authority": "汉谟拉比（Hammurabi）/巴比伦 王/宫廷 以 军队/官僚/宗教 治 巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰；受 神庙/书吏（ṭupšarrum）/法官/城邦 精英/村社 约束",
          "obligation": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "wealth_labor": "两河 灌溉 农业（大麦/枣/芝麻）/神庙 地产/租税/贸易/借贷 与 偿债",
          "family_gender": "-1792：汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰",
          "sacred_ritual": "两河 神庙 诸神（马尔杜克/沙马什/伊什塔尔）/王权 神授/占卜/法典/祭仪",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.meso1792.cuneiform_law_tradition",
            "tradition.meso1792.mesopotamian_temple_cult"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Roth 1995 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.meso1792.m1792_1792"
          ]
        },
        "linked_traditions": [
          "tradition.meso1792.cuneiform_law_tradition",
          "tradition.meso1792.mesopotamian_temple_cult"
        ],
        "interface_hooks": [],
        "carriers": [
          "汉 谟 拉 比/巴 比 伦 宫 廷/书 吏/法 官"
        ],
        "organizations": [
          "汉 谟 拉 比/巴 比 伦 宫 廷/书 吏/法 官"
        ],
        "institutions": [
          "institution.meso1792.babylon_temple_palace"
        ],
        "channels": [
          "Hammurabi–kittum/mišarum（汉 谟 拉 比/正 义/法 典 秩 序）"
        ],
        "patrons": [
          "汉 谟 拉 比/王 室/神 庙"
        ],
        "actions": [
          "法 典/审 判/正 义/神 庙 赐 赠/租 税/灌 溉/战 争"
        ],
        "texts_slogans": [
          "法 典 碑/正 义（mišarum）叙 事"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "王/神 庙/书 吏/法 官"
        ],
        "opponents": [
          "对 立 城 邦/马 里/拉 尔 萨/埃 兰/阿 摩 利 特 部 族"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "王/神 庙/书 吏/法 官/城 邦 派 系"
        ],
        "recent_evidence": [
          "法典 铭文/泥板 文书/王 铭文/考古/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 -1792 入口 秩序"
        ],
        "status": {
          "state": "organized（-1792；入口 当前）",
          "evidence": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "sources": [
          "Roth 1995"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "path": "-1792 入口 → 加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.mesopotamia"
          ],
          "year_window": [
            -1792
          ]
        },
        "notes": "不作 汉 谟 拉 比=单 一 英 明 立 法 者/两 河=停 滞/绝 对 独 断；前1792 仅 初 兴"
      },
      {
        "id": "current.meso1792.temple_agrarian_order",
        "context": {
          "region": "OZ-06",
          "era": "B1",
          "year": -1792,
          "band_id": "B1",
          "seat": "seat.west-asia-north-africa.mesopotamia",
          "society": "-1792：汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰",
          "conditions": [
            "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
            "巴比伦 王/宫廷—神庙/书吏/法官/包税人—城邦/村社/自由民/佃农/奴隶"
          ],
          "carriers": [
            "村 社 自 由 民/佃 农/奴 隶/工 匠/妇 女/神 庙 祭 司"
          ]
        },
        "local_name": "Temple–agrarian 秩 序（神 庙/村 社/债 务 秩 序）",
        "gloss": "神 庙/村 社 以 大 麦/枣/芝 麻/灌 溉/租 税/劳 役/借 贷 组 织 生 产；债 务/偿 债 令/逃 债/奴 役 与 抵 抗 并 存",
        "claims": {
          "authority": "汉谟拉比（Hammurabi）/巴比伦 王/宫廷 以 军队/官僚/宗教 治 巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰；受 神庙/书吏（ṭupšarrum）/法官/城邦 精英/村社 约束",
          "obligation": "自由民/佃农 纳 租/劳役/兵役；奴隶 劳动；妇女 家务/照料/部分 经济",
          "wealth_labor": "两河 灌溉 农业（大麦/枣/芝麻）/神庙 地产/租税/贸易/借贷 与 偿债",
          "family_gender": "-1792：汉谟拉比（Hammurabi）/巴比伦 王/宫廷—神庙/书吏（ṭupšarrum）/法官/城邦 精英—村社 自由民（awīlum/muškēnum）/佃农/奴隶（wardum）/工匠/妇女；马里/乌尔/拉尔萨/埃兰",
          "sacred_ritual": "两河 神庙 诸神（马尔杜克/沙马什/伊什塔尔）/王权 神授/占卜/法典/祭仪",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.meso1792.cuneiform_law_tradition",
            "tradition.meso1792.mesopotamian_temple_cult"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Roth 1995 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.meso1792.m1792_1792"
          ]
        },
        "linked_traditions": [
          "tradition.meso1792.cuneiform_law_tradition",
          "tradition.meso1792.mesopotamian_temple_cult"
        ],
        "interface_hooks": [],
        "carriers": [
          "村 社 自 由 民/佃 农/奴 隶/工 匠/妇 女/神 庙 祭 司"
        ],
        "organizations": [
          "村 社 自 由 民/佃 农/奴 隶/工 匠/妇 女/神 庙 祭 司"
        ],
        "institutions": [
          "institution.meso1792.babylon_temple_palace"
        ],
        "channels": [
          "Temple–agrarian 秩 序（神 庙/村 社/债 务 秩 序）"
        ],
        "patrons": [
          "王/神 庙/包 税 人/地 主"
        ],
        "actions": [
          "耕 作/灌 溉/纳 租 税/劳 役/借 贷/偿 债/逃 债/起 义"
        ],
        "texts_slogans": [
          "法 典/泥 板 文 书/神 庙 文 书"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "部 分 城 邦/神 庙/书 吏"
        ],
        "opponents": [
          "王/包 税 人/地 主/高 利 贷 者"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "村 社/自 由 民/佃 农/奴 隶/妇 女/债 务 人 派 系"
        ],
        "recent_evidence": [
          "法典 铭文/泥板 文书/王 铭文/考古/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 -1792 入口 秩序"
        ],
        "status": {
          "state": "organized（-1792；入口 当前）",
          "evidence": "法典 铭文/泥板 文书/王 铭文/考古/研究"
        },
        "sources": [
          "Roth 1995"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰 及 周边",
          "path": "-1792 入口 → 加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.mesopotamia"
          ],
          "year_window": [
            -1792
          ]
        },
        "notes": "不 写 村 社=停 滞/同 质/被 动；写 债 务 奴 役/逃 债/抗 税/能 动"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.meso1792.kassite_candidate",
        "local_name": "加 西 特/亚 述 兴 起（后 起/条 件 性）",
        "gloss": "加 西 特 人/亚 述 后 起 兴 起；后 起/条 件 性；前1792 未 发 生",
        "carriers": [
          "加 西 特 部 族/亚 述 城 邦/埃 兰"
        ],
        "conditions": [
          "后 起；前1792 未 发 生"
        ],
        "appears_if": [
          "meso1792_kassite_conditions"
        ],
        "sources": [
          "Roth 1995"
        ],
        "notes": "候 选 人；前1792 不 写 加 西 特/亚 述 已 到"
      }
    ],
    "programs": [
      {
        "program_id": "program.meso1792.babylon_justice_order",
        "emic_name": "Bāb-ilim–mišarum（巴 比 伦/正 义 与 法 典 初 兴 秩 序）",
        "gloss": "前1792 以 汉 谟 拉 比/神 授 王 权/法 典/正 义/神 庙/城 邦 联 盟/灌 溉 建 巴 比 伦 王 权",
        "source_current_refs": [
          "current.meso1792.hammurabi_justice_order",
          "current.meso1792.temple_agrarian_order"
        ],
        "tradition_refs": [
          "tradition.meso1792.cuneiform_law_tradition",
          "tradition.meso1792.mesopotamian_temple_cult"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "即 位 初 期 需 神 庙/书 吏/法 官/城 邦/村 社 支 持 建 立 正 统/秩 序",
        "claims": [
          "以 神 授 王 权/法 典/正 义/神 庙/城 邦 联 盟 建 王 权"
        ],
        "goals": [
          {
            "claim": "以 法 典/正 义/神 庙/城 邦 联 盟 确 立 汉 谟 拉 比 王 权",
            "priority": "首要"
          }
        ],
        "means": [
          "法 典/审 判/神 庙 赐 赠/灌 溉/城 邦 联 盟/战 争"
        ],
        "timetable": "-1792—-1752；加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
        "supporters": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges"
        ],
        "bearers": [
          "actor.meso1792.hammurabi_court"
        ],
        "organizations": [
          "汉谟拉比（Hammurabi）/巴比伦 王/宫廷"
        ],
        "patrons": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges"
        ],
        "beneficiaries": [
          "actor.meso1792.hammurabi_court"
        ],
        "burden_bearers": [
          "actor.meso1792.agrarian_households"
        ],
        "opponents": [
          "对 立 城 邦/马 里/拉 尔 萨/埃 兰/阿 摩 利 特 部 族"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.meso1792.temple_rent_labor",
            "relation.meso1792.king_justice_oath"
          ],
          "G": [
            "goal_cluster.meso1792.meso1792_order"
          ],
          "P": [
            "policy.meso1792.babylon_misarum_edict",
            "policy.meso1792.temple_rent_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "cannot_if": [
            "无 -1792 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.meso1792.1",
            "statement": "前1792 以 汉 谟 拉 比/神 授 王 权/法 典/正 义/神 庙/城 邦 联 盟/灌 溉 建 巴 比 伦 王 权",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "-1792—-1752",
          "era_band": "B1",
          "year_start": -1792,
          "year_end": -1752,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 汉 谟 拉 比=单 一 英 明 立 法 者/两 河=停 滞；前1792 仅 初 兴"
      },
      {
        "program_id": "program.meso1792.agrarian_debt_reform_program",
        "emic_name": "Mišarum–andurārum（偿 债/租 税 与 土 地 秩 序）",
        "gloss": "以 mišarum（正 义/偿 债 令）/神 庙/书 吏/法 官 调 整 债 务/租 税/土 地 以 缓 和 村 社/自由 民 压 力",
        "source_current_refs": [
          "current.meso1792.temple_agrarian_order",
          "current.meso1792.hammurabi_justice_order"
        ],
        "tradition_refs": [
          "tradition.meso1792.cuneiform_law_tradition",
          "tradition.meso1792.mesopotamian_temple_cult"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "债 务 奴 役/逃 债/抗 税 威 胁 王 权 税 基/秩 序；需 神 庙/书 吏/法 官 合 作",
        "claims": [
          "以 mišarum/偿 债/租 税 公 正 缓 解 债 务/村 社 压 力 并 巩 固 王 权"
        ],
        "goals": [
          {
            "claim": "以 偿 债 令/租 税 公 正/神 庙/书 吏 维 持 村 社/王 权 秩 序",
            "priority": "首要"
          }
        ],
        "means": [
          "mišarum/偿 债 令/租 税 登 记/法 官/神 庙/书 吏/灌 溉"
        ],
        "timetable": "-1792—-1752；加喜特/亚述/新巴比伦/波斯/亚历山大 后起",
        "supporters": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges"
        ],
        "bearers": [
          "actor.meso1792.temple_scribes_judges"
        ],
        "organizations": [
          "汉谟拉比（Hammurabi）/巴比伦 王/宫廷"
        ],
        "patrons": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges"
        ],
        "beneficiaries": [
          "actor.meso1792.hammurabi_court"
        ],
        "burden_bearers": [
          "actor.meso1792.agrarian_households"
        ],
        "opponents": [
          "包 税 人/高 利 贷 者/地 主 反 对"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.meso1792.temple_rent_labor",
            "relation.meso1792.king_justice_oath"
          ],
          "G": [
            "goal_cluster.meso1792.meso1792_order"
          ],
          "P": [
            "policy.meso1792.babylon_misarum_edict",
            "policy.meso1792.temple_rent_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "cannot_if": [
            "无 -1792 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.meso1792.2",
            "statement": "以 mišarum（正 义/偿 债 令）/神 庙/书 吏/法 官 调 整 债 务/租 税/土 地 以 缓 和 村 社/自由 民 压 力",
            "evidence_status": "debated",
            "source_refs": [
              "Roth 1995",
              "Charpin 2012"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "-1792—-1752",
          "era_band": "B1",
          "year_start": -1792,
          "year_end": -1752,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 偿 债 令=现 代 福 利/单 一 恩 赐；写 债 务/阶 层/争 议/能 动"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.meso1792.meso1792_order",
        "seat_ref": "seat.west-asia-north-africa.mesopotamia",
        "statement": "前1792 建 立/维 持 巴 比 伦 初 兴 秩 序：汉 谟 拉 比/宫 廷—神 庙/书 吏/法 官/包 税 人—城 邦/村 社/自 由 民/佃 农/奴 隶；以 神 授 王 权/法 典/正 义/租 税/灌 溉 维 系",
        "genealogy": {
          "program_refs": [
            "program.meso1792.babylon_justice_order",
            "program.meso1792.agrarian_debt_reform_program"
          ],
          "current_refs": [
            "current.meso1792.hammurabi_justice_order",
            "current.meso1792.temple_agrarian_order"
          ],
          "tradition_refs": [
            "tradition.meso1792.cuneiform_law_tradition",
            "tradition.meso1792.mesopotamian_temple_cult"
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
            "乌尔 第三 王朝/伊辛/拉尔萨/马里 等 城邦 竞争"
          ]
        },
        "supporters": [
          "actor.meso1792.hammurabi_court"
        ],
        "payers": [
          "actor.meso1792.agrarian_households"
        ],
        "opponents": [
          "对 立 城 邦/马 里/拉 尔 萨/埃 兰/阿 摩 利 特 部 族"
        ],
        "promise": "王 以 神 授 王 权/正 义/法 典/保 护/水 利/部 分 减 债 换 神 庙/书 吏/法 官/城 邦 合 作 与 村 社 租 税/劳 役",
        "criteria": [
          {
            "criterion": "前1792 汉 谟 拉 比 即 位/巴 比 伦 初 兴",
            "test": "fact.meso1792.m1792_1792"
          },
          {
            "criterion": "法 典/正 义/神 庙/书 吏/偿 债 在 行",
            "test": "fact.meso1792.m1792_code"
          }
        ],
        "tensions": [
          "王 权 神 授/法 典/正 义 vs 神 庙/城 邦/贵 族 自 治/利 益",
          "租 税/债 务/劳 役 vs 村 社/自由 民/佃 农/奴 隶/妇 女 生 计/自 由"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 前1792 读 作 汉 谟 拉 比/神 庙/书 吏/法 官/城 邦/村 社 多 方 联 盟 与 债 务/阶 层 张 力 的 初 兴 秩 序 而 非 单 一 立 法 者/停 滞"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Roth 1995"
        ],
        "horizon": "前1792—约前1750（汉谟拉比/巴比伦；后起 加喜特/亚述/波斯）",
        "notes": "不 写 加 西 特/亚 述/波 斯 已 到/汉 谟 拉 比=单 一 英 明/法 典=现 代 法 律/两 河=停 滞/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.meso1792.babylon_misarum_edict",
        "domain": "money_credit",
        "name": "mišarum 偿 债 令/租 税 公 正 与 王 田 登 记（入口 可 提 执行 模 板）",
        "proposed_by": "actor.meso1792.hammurabi_court",
        "forum_requirements": [
          "venue.meso1792.babylon_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.meso1792.hammurabi_court"
        ],
        "clauses": [
          "王/法 官/书 吏 颁 mišarum 偿 债 令/租 税 公 正/王 田 登 记；神 庙/包 税 人 配 合；村 社/自由 民/佃 农 纳 租 税/劳 役"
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
          "meso1792_hammurabi_order_holds",
          "meso1792_temple_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "mišarum 偿 债 令/租 税 公 正 与 王 田 登 记（入口 可 提 执行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
            "outcome": "mišarum 偿 债 令/租 税 公 正 与 王 田 登 记（入口 可 提 执行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Roth 1995"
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
            "B1"
          ],
          "years": [
            -1792
          ],
          "facts": [
            "meso1792_hammurabi_order_holds",
            "meso1792_temple_order_holds"
          ],
          "note": "入口 年 -1792 当前；后起 条件性。"
        },
        "program_refs": [
          "program.meso1792.babylon_justice_order",
          "program.meso1792.agrarian_debt_reform_program"
        ],
        "sources": [
          "Roth 1995"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.meso1792.hammurabi_court",
          "requires": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "barley_sila",
              "op": "add",
              "value": 6000,
              "unit": "sila（大麦，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.meso1792.hammurabi_court"
            ],
            "who_executes": [
              "actor.meso1792.hammurabi_court"
            ],
            "who_bears": [
              "actor.meso1792.agrarian_households"
            ],
            "harms": [
              "村 社/自由 民/佃 农/奴 隶/妇 女 的 租 税/劳 役/债 务/兵 役 成 本"
            ],
            "text_concise": "汉 谟 拉 比/法 官 颁 偿 债 令/登 记 王 田/租 税；barley_sila 增，村 社/自由 民/佃 农 承 担 租 税/劳 役 成 本",
            "text_explicit": "前1792 汉 谟 拉 比 即 位 后，王/法 官/书 吏 颁 mišarum 偿 债 令、登 记 王 田/租 税 公 正；barley_sila 增（估算），王/神 庙/书 吏/法 官/包 税 人 得 利，村 社/自由 民/佃 农/奴 隶/妇 女 承担 租 税/劳 役 成 本；条 件 性 结 果。"
          }
        }
      },
      {
        "id": "policy.meso1792.temple_rent_custom",
        "domain": "religion",
        "name": "神 庙 地 产/租 税/祭 仪 惯 例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.meso1792.hammurabi_court",
        "forum_requirements": [
          "venue.meso1792.babylon_court"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.meso1792.hammurabi_court"
        ],
        "clauses": [
          "王 按 惯 例 向 神 庙 赐 赠 土 地/大 麦/供 养；神 庙 祭 司 以 祭 仪/神 授 王 权/书 吏 文 书 支 持 王 权"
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
          "meso1792_hammurabi_order_holds",
          "meso1792_temple_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "神 庙 地 产/租 税/祭 仪 惯 例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "-1792 汉谟拉比 即位/巴比伦 初兴（汉谟拉比（Hammurabi）/巴比伦 王/宫廷；巴比伦/两河（幼发拉底—底格里斯）/马里/乌尔/拉尔萨/埃兰）",
            "outcome": "神 庙 地 产/租 税/祭 仪 惯 例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Roth 1995"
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
            "B1"
          ],
          "years": [
            -1792
          ],
          "facts": [
            "meso1792_hammurabi_order_holds",
            "meso1792_temple_order_holds"
          ],
          "note": "入口 年 -1792 当前；后起 条件性。"
        },
        "program_refs": [
          "program.meso1792.babylon_justice_order",
          "program.meso1792.agrarian_debt_reform_program"
        ],
        "sources": [
          "Roth 1995"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.meso1792.hammurabi_court",
          "requires": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "barley_sila",
              "op": "add",
              "value": 5000,
              "unit": "sila（大麦，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.meso1792.temple_rent_share",
        "clauseId": "clause.meso1792.temple_rent_share",
        "policyRef": "policy.meso1792.temple_rent_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": -1792,
        "proposedBy": "actor.meso1792.hammurabi_court",
        "forum": "venue.meso1792.babylon_court",
        "executors": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges",
          "actor.meso1792.agrarian_households"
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
            "note": "-1792 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.meso1792.babylon_justice_order",
          "program.meso1792.agrarian_debt_reform_program"
        ],
        "evidence_refs": [
          "Roth 1995"
        ],
        "execution": {
          "executor": "actor.meso1792.hammurabi_court",
          "requires": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "silver_shekel",
              "op": "add",
              "value": 800,
              "unit": "shekel（银，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.meso1792.villein_share",
        "obligationId": "obligation.meso1792.villein_share",
        "instance": "relation.meso1792.temple_rent_labor",
        "type": "巴 比 伦 王/神 庙/包 税 人—村 社/自由 民/佃 农—租 税/劳 役/债 务（前1792）",
        "terms": "村 社 自由 民/佃 农/奴 隶 按 土 地/收 获/惯 例 向 王/神 庙/包 税 人 纳 租 税/劳 役/偿 债",
        "status": "active",
        "addedYear": -1792,
        "execution": {
          "executor": "actor.meso1792.hammurabi_court",
          "requires": [
            "fact.meso1792.m1792_1792",
            "fact.meso1792.m1792_code"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "barley_sila",
              "op": "add",
              "value": 4000,
              "unit": "sila（大麦，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.meso1792.village_burden",
        "who_orders": [
          "actor.meso1792.hammurabi_court"
        ],
        "who_executes": [
          "actor.meso1792.hammurabi_court",
          "actor.meso1792.temple_scribes_judges"
        ],
        "who_bears": [
          "actor.meso1792.agrarian_households"
        ],
        "harms": [
          "村 社/自由 民/佃 农/奴 隶/妇 女 的 租 税/劳 役/债 务/兵 役 成 本"
        ],
        "magnitude": {
          "basis": "前1792 巴 比 伦/两 河；人 口/产 出 无 统计；按 村 社/神 庙/泥 板 文 书 估 算"
        },
        "distribution": "按 阶 层/性 别/城 邦 分 层：王/宫 廷/神 庙 祭 司/书 吏/法 官/包 税 人/城 邦 上 层 得 土 地/租 税/祭 仪/正 统；村 社/自由 民/佃 农/奴 隶/妇 女 承 担 租 税/劳 役/债 务/兵 役",
        "text_concise": "前1792 巴 比 伦 初 兴 成 本 落 村 社/自由 民/佃 农/奴 隶/妇 女；王/神 庙/书 吏/法 官/城 邦 上 层 得 土 地/租 税/正 统",
        "text_explicit": "前1792 汉 谟 拉 比 即 位/巴 比 伦 初 兴：王/宫 廷/神 庙 祭 司/书 吏/法 官/包 税 人/城 邦 上 层 得 土 地/租 税/祭 仪/正 统；村 社/自由 民/佃 农/奴 隶/妇 女 承 担 租 税/劳 役/债 务/兵 役 成 本；条 件 性 结 果，不 写 两 河=停 滞/汉 谟 拉 比=单 一 英 明。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Roth 1995"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "汉 谟 拉 比/法 典/正 义 记 忆；后 世 两 河/希 腊/现 代 以 法 典=现 代 法 律/汉 谟 拉 比=英 明 立 法 者 重 述 需 审 慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "王/宫 廷/神 庙 上 层/书 吏/法 官/包 税 人 的 土 地/租 税/祭 仪（估算）"
          ],
          "uncounted": [
            "村 社/自由 民/佃 农/奴 隶/妇 女 的 租 税/劳 役/债 务/兵 役 成 本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.meso1792.m1792_1792",
        "region_id": "OZ-06",
        "domain": "-1792 汉谟拉比 即位/巴比伦 初兴",
        "aspect": "organization",
        "statement": "前1792 汉 谟 拉 比（Hammurabi）即 位/巴 比 伦 初 兴（传 统/争 议 年 代）",
        "evidence": "王 铭 文/法 典 碑/泥 板 文 书/考 古/研 究；年 代 有 争 议",
        "carrier": [
          "actor.meso1792.hammurabi_court"
        ],
        "constraint": "王 权 受 神 庙/书 吏/法 官/城 邦/村 社 约 束",
        "trend": {
          "direction": "improving",
          "evidence": "前1792 初 兴；后 起 加 西 特/亚 述/波 斯 条 件 性"
        },
        "valid_from": -1792,
        "valid_to": -1752,
        "sources": [
          "Roth 1995"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.meso1792.m1792_code",
        "region_id": "OZ-06",
        "domain": "-1792 汉谟拉比 即位/巴比伦 初兴",
        "aspect": "people",
        "statement": "汉 谟 拉 比 法 典/神 授 王 权/正义（mišarum）/神 庙/书 吏/法 官/租 税/债 务 与 偿 债",
        "evidence": "法 典 铭 文/泥 板 文 书/王 铭 文/研 究",
        "carrier": [
          "actor.meso1792.temple_scribes_judges",
          "actor.meso1792.agrarian_households"
        ],
        "constraint": "村 社/自由 民/佃 农/奴 隶 租 税/债 务/劳 役 重；债 务 奴 役/逃 债/抗 税/起 义",
        "trend": {
          "direction": "stable",
          "evidence": "前1792 法 典/租 税/债 务；后 起 变 化 条 件 性"
        },
        "valid_from": -1792,
        "valid_to": -1752,
        "sources": [
          "Roth 1995"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "barley_sila",
        "value": 600000,
        "unit": "sila（大麦，估算/模拟）",
        "year": -1792,
        "note": "前1792 两 河 大 麦 产 出/储 备（估算/示意）。"
      },
      {
        "region": "OZ-06",
        "register": "silver_shekel",
        "value": 30000,
        "unit": "shekel（银，估算/模拟）",
        "year": -1792,
        "note": "前1792 神 庙/贸 易 银 流 动（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.meso1792.temple_rent_flow",
        "region": "OZ-06",
        "register": "barley_sila",
        "op": "add",
        "value": 8000,
        "unit": "sila（大麦，估算/模拟）",
        "requires": [
          "fact.meso1792.m1792_code"
        ],
        "startYear": -1792,
        "endYear": -1712,
        "note": "前1792—前1712 神 庙/租 税 流 动（估算）。"
      },
      {
        "id": "flow.meso1792.silver_trade_flow",
        "region": "OZ-06",
        "register": "silver_shekel",
        "op": "add",
        "value": 1500,
        "unit": "shekel（银，估算/模拟）",
        "requires": [
          "fact.meso1792.m1792_1792"
        ],
        "startYear": -1792,
        "endYear": -1712,
        "note": "前1792—前1712 贸 易/银 流 动（估算）。"
      }
    ],
    "conditions": {
      "meso1792_hammurabi_order_holds": true,
      "meso1792_temple_order_holds": true,
      "meso1792_agrarian_order_holds": true,
      "meso1792_amorite_resistance": false,
      "meso1792_kassite_conditions": false,
      "meso1792_assyrian_conditions": false,
      "meso1792_elam_conditions": false,
      "meso1792_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
