// W6 席位包（精简版：保留全部字段/对象/引用/规则与 events/nodes；描述性数组项按 2 项、长串按 20 汉字上限压缩。数值为估算/模拟，W9 校准口径。）
const SEAT_PACK = {
  "seat": {
    "id": "seat.southeast-asia.ayutthaya",
    "dossier_ref": "dossier.southeast-asia.ayutthaya",
    "area_era_ref": "OZ-05-B3",
    "start_year": 1351,
    "entry_year": 1351,
    "entry_period": "E4",
    "arena": {
      "forums": [
        "乌通王—王族—奥帕拉（官员）/军务/文书记—属民/城市/…"
      ],
      "vetoes": [
        "王/王廷/奥帕拉/军务（受 王族/僧团/属民/商人/惯例/…"
      ]
    },
    "ruling_coalition": [
      "乌通（U Thong；拉玛铁菩提一世？传统/争议）—王族/王廷/…"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.ayutthaya.royal_order"
    ],
    "initial_current_refs": [
      "current.ayutthaya.uthong_dynasty_order",
      "current.ayutthaya.river_rice_commoners",
      "current.ayutthaya.maritime_port_traders"
    ],
    "in_force_policies": [
      "clause.ayutthaya.sangha_patronage"
    ],
    "actor_refs": [
      "actor.ayutthaya.uthong_king_court",
      "actor.ayutthaya.sangha_officials",
      "actor.ayutthaya.commoners_that",
      "actor.ayutthaya.chinese_malay_indian_merchants"
    ],
    "entry_card": {
      "who_rules": "1351 乌通（U Thong；传统/有争议）在 湄南河 洲 建都 阿瑜陀耶；王/…",
      "promise": "王 以 保护/上座部 庇护/赐赠/官职/免役 换取 属民/…",
      "who_waits_for_failure": "属民/傣/泰/孟/高棉 村社/农户/妇女/奴隶；王族/王子/…",
      "debts": [
        "王廷 对 王族/僧团/寺院/军队/官员 的 赐赠/供养/…"
      ],
      "bottlenecks": [
        "湄南河 季风/洪水/旱涝/水利 不稳",
        "王权初兴依赖僧团/属民/地方首领与港市商人合作"
      ],
      "undercurrents": [
        "乌通 建都 阿瑜陀耶 与 王权/属民 整合（1351；传统/争议）"
      ],
      "paths": [
        "王—僧团—属民/村社：以 上座部 庇护/赐赠/徭役/稻谷 …"
      ],
      "regions": [
        "OZ-05（OZ-05-SR-05-01；湄南河下游—阿瑜陀耶/素攀/华富里/罗斛 等）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1351—约1400（乌通—阿瑜陀耶 建都 初兴；素可泰/高棉/缅甸 …",
    "visibility": "public",
    "composite_note": "以 1351 乌通 建都 阿瑜陀耶 前后 的 泰 编年（后起：…",
    "evidence": [
      {
        "id": "ev.ayutthaya.seat.1351",
        "statement": "1351 乌通（U Thong；传统/争议）建都 阿瑜陀耶；王—王族—奥帕拉/…",
        "evidence_status": "debated",
        "source_refs": [
          "Baker & Phongpaichit 2017",
          "Wyatt 2003",
          "Lieberman 2003",
          "Reid 1988"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ayutthaya.1351",
        "note": "乌通（U Thong）身份/拉玛铁菩提一世/建都 阿瑜陀耶 年代 1351/1350/1344/1400 …"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1351 乌通 建都/王—僧团—属民—商人 主线 可据 编年（后起）/…",
      "attested_part": "阿瑜陀耶 编年（后起）/考古/城址/佛寺/ foreign 文献（后）/贸易/…",
      "composite_part": "具体 年代/人物/萨卡迪纳 等级/人口/产量/贸易 量"
    },
    "source_confidence": "contested",
    "notes": "W6 同批席位（v8-writer-west-south）。1351 乌通 建都 阿瑜陀耶 初兴；缅甸 战争/1767/…"
  },
  "dossier": {
    "id": "dossier.southeast-asia.ayutthaya",
    "names": {
      "endonym": "Krung Si Ayutthaya / Ayodhyā（阿瑜陀耶；传统/梵 借 名）",
      "exonyms": [
        "阿瑜陀耶"
      ],
      "period": "1351—约1400（本席当前；乌通—阿瑜陀耶 建都 初兴）；缅甸 战争/1767 …"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1351 建都/王—僧团—属民—商人 主线 可据 编年（后起）/考古/…",
      "attested_part": "阿瑜陀耶 编年（后起）/考古/城址/佛寺/外来 文献（后）/…",
      "composite_part": "具体 年代/人物/萨卡迪纳/人口/产量/贸易 量"
    },
    "real_name_status": "debated",
    "composite_provenance": "据证：阿瑜陀耶 编年（后起）/考古/城址/佛寺/外来 …",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用虚构人物；乌通/拉玛铁菩提/建都 1351/素可泰 …",
    "region_refs": [
      "OZ-05"
    ],
    "production_facts": [
      "fact.ayutthaya.uthong_1351",
      "fact.ayutthaya.river_rice",
      "fact.ayutthaya.theravada",
      "fact.ayutthaya.port_trade"
    ],
    "relation_instances": [
      "relation.ayutthaya.commoner_corvee_patronage",
      "relation.ayutthaya.sangha_royal_patronage",
      "relation.ayutthaya.merchant_port_trade"
    ],
    "tradition_refs": [
      "tradition.ayutthaya.theravada_kingship",
      "tradition.ayutthaya.sakdina_custom"
    ],
    "actor_refs": [
      "actor.ayutthaya.uthong_king_court",
      "actor.ayutthaya.sangha_officials",
      "actor.ayutthaya.commoners_that",
      "actor.ayutthaya.chinese_malay_indian_merchants"
    ],
    "institution_refs": [
      "institution.ayutthaya.royal_administration",
      "institution.ayutthaya.sangha_patronage"
    ],
    "internal_differences": [
      "王/王族/奥帕拉/军务/僧团/属民/商人 权力 不同；王 …",
      "族群/地区差异：泰/傣/孟/高棉/马来/华人/印度多元；属民与奴隶分化"
    ],
    "conflicts": [
      "王廷/王族 vs 属民/村社（徭役/税/兵役）"
    ],
    "external_links": [
      "素可泰（Sukhothai）/兰纳（Lan Na）/澜沧（Lan Xang，后起）/高棉（Angkor；后起）"
    ],
    "succession_graph": [
      {
        "from": "素可泰/华富里/素攀/罗斛（Dvaravati/Lavo 后 7—13c）",
        "to": "seat.southeast-asia.ayutthaya",
        "type": "乌通 建都 阿瑜陀耶",
        "year": 1351,
        "note": "1351 乌通（传统/争议）建都；整合 素攀/华富里/罗斛 等"
      }
    ],
    "seat_refs": [
      "seat.southeast-asia.ayutthaya"
    ],
    "currents_by_era": [
      {
        "era": "B3",
        "year_start": 1351,
        "year_end": 1400,
        "current_ref": "current.ayutthaya.uthong_dynasty_order",
        "note": "乌通 建都/王廷/王权 初兴 入口 active"
      },
      {
        "era": "B3",
        "year_start": 1351,
        "year_end": 1400,
        "current_ref": "current.ayutthaya.river_rice_commoners",
        "note": "湄南河 稻作/属民/村社 入口 active"
      },
      {
        "era": "B3",
        "year_start": 1351,
        "year_end": 1400,
        "current_ref": "current.ayutthaya.maritime_port_traders",
        "note": "港市 多族裔 商人/贸易 初兴 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Chris Baker & Pasuk Phongpaichit, A History of Ayutthaya: Siam in the Early Modern World (Cambridge University Press, 2017)",
        "note": "阿瑜陀耶 建都/王权/属民/港市/多族裔 商人/缅甸 …"
      },
      {
        "label": "David K. Wyatt, Thailand: A Short History (2nd ed., Yale University Press, 2003)",
        "note": "泰国 通史/素可泰/阿瑜陀耶/乌通/1767/却克里；后起。"
      },
      {
        "label": "Victor Lieberman, Strange Parallels: Southeast Asia in Global Context, c. 800–1830, Vol. 1 (Cambridge University Press, 2003)",
        "note": "阿瑜陀耶/属民/徭役/上座部 王权/缅甸 对比；反 …"
      }
    ],
    "evidence": [
      {
        "id": "ev.ayutthaya.dossier.1351",
        "statement": "1351 乌通 建都 阿瑜陀耶；王—奥帕拉/军务—属民—上座部 …",
        "evidence_status": "debated",
        "source_refs": [
          "Baker & Phongpaichit 2017",
          "Wyatt 2003",
          "Lieberman 2003"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.ayutthaya.date",
        "note": "乌通 身份/建都 1351/1350/1344/1400 有 争议；编年 后起。"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "阿瑜陀耶 王廷 编年 史家/僧团/王室 史（后起）",
        "perspective": "乌通 建都/王统/佛教 王权/战争/朝贡",
        "note": "编年 后起；需 与 考古/外来 文献 对读。"
      },
      {
        "who": "外来 商人/使节/传教 士（葡/荷/法/英/中国；后起）",
        "perspective": "港市/贸易/王廷/属民/风俗/战争",
        "note": "多 后起/外来；需 批判。"
      },
      {
        "who": "属民/傣/泰/孟/高棉/村社/农户/妇女/奴隶",
        "perspective": "其 稻作/徭役/税/家庭/信仰/迁徙/抵抗",
        "note": "多 经 编年/法令/考古 间 接 见；本包 composite 标注。"
      },
      {
        "who": "华人/马来/印度/阿拉伯/波斯 商人/船主",
        "perspective": "贸易/信用/港市/关税/侨居",
        "note": "多 外来 文献（后）/考古（陶瓷/钱币）；自述 缺。"
      }
    ],
    "silences": [
      {
        "who": "属民/傣/泰/孟/高棉/村社/农户/工匠/奴隶/无地者",
        "what": "其 稻谷/徭役/税/兵役/家庭/迁徙/抵抗",
        "why": "编年/法令/碑铭 多 由 王廷/僧团/上层 书写；下层 …",
        "evidence_status": "inferred",
        "recorded_by": [
          "阿瑜陀耶 编年（后起）/法令/考古",
          "现代社会史/东南亚 史"
        ],
        "perspective": "不能把 属民/村社/奴隶 当 同质/被动/“封建 螺丝钉/…"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包以 …",
    "counterfactual_marks": [
      "若 1351 乌通 未 建都 阿瑜陀耶，湄南河 下游 王权/港市 …"
    ],
    "must_not_collapse": [
      "不能把 1351 写成 缅甸 战争/1767 毁灭/吞武里/却克里 1782/…"
    ],
    "key_debates": [
      "乌通 身份/建都 阿瑜陀耶 年代 1351/1350/1400"
    ],
    "sensitivity_notes": [
      "属民/奴隶/徭役：不美化/不自然化/不写“封建 螺丝钉”"
    ],
    "avoid_list": [
      "缅甸 战争/1767 毁灭/吞武里/却克里 1782/拉达那哥欣/葡 1511/荷/…"
    ],
    "notes": "W6 同批试点；只覆盖 entry_year 1351；缅甸 战争/1767/吞武里/却克里 1782/…"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.ayutthaya.uthong_king_court",
        "name": "乌通（U Thong）/拉玛铁菩提一世（传统/争议）—王族/王廷/…",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.ayutthaya.commoner_corvee_patronage",
            "relation.ayutthaya.sangha_royal_patronage",
            "relation.ayutthaya.merchant_port_trade"
          ],
          "identity": "乌通/拉玛铁菩提一世（1351 建都 阿瑜陀耶；传统/争议）/…",
          "org": "王廷/王族/奥帕拉（官员）/军务/文书记（初兴）"
        },
        "resources": [
          "王权/军队/战象/城 寨/王都 阿瑜陀耶"
        ],
        "organization": {
          "type": "王廷/王族—奥帕拉—属民/地方 首领 网络",
          "reach": "湄南河 下游/阿瑜陀耶—素攀/华富里/罗斛；初兴；…",
          "note": "非 现代 官僚 国家/非 绝对 独断；依赖 僧团/属民/…"
        },
        "channels": [
          "王廷/王令/赐赠/封爵/官职"
        ],
        "exit_options": [
          "被 废/被 弑/流亡（王族/权臣 政变，后起）"
        ],
        "venues": [
          "venue.ayutthaya.palace_city",
          "venue.ayutthaya.river_port"
        ],
        "demands": [
          "王族/僧团 的 仪式/正统/支持"
        ],
        "red_lines": [
          "僧团 公开 拒绝 仪式/庇护/正统"
        ],
        "posture": "以 乌通 建都 阿瑜陀耶/上座部 庇护/王族/奥帕拉/…",
        "alliances": [
          "actor.ayutthaya.sangha_officials"
        ],
        "rivals": [
          "王族 内部 竞争者/王子/权臣"
        ],
        "evidence": [
          {
            "id": "ev.actor.ayutthaya.king.1",
            "statement": "1351 乌通 建都 阿瑜陀耶；王—奥帕拉/军务—属民—上座部 …",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "notes": "不作“东方 专制/绝对 独断/单一 泰族”；王 受 僧团/…"
      },
      {
        "id": "actor.ayutthaya.sangha_officials",
        "name": "上座部 僧团（saṅgha）—僧侣—寺院—僧伽王/仪式/知识",
        "archetype": "idea_knowledge_actor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.ayutthaya.sangha_royal_patronage"
          ],
          "identity": "上座部 僧团/僧侣/寺院/僧伽王（后起）/仪式/知识/…",
          "org": "上座部 僧团/寺院 网络（非 统一 教阶）"
        },
        "resources": [
          "寺院/土地/赐赠/供养/稻谷/劳役"
        ],
        "organization": {
          "type": "上座部 僧团/寺院 网络",
          "reach": "阿瑜陀耶/湄南河 下游/素攀/华富里 等；初兴/后起 …",
          "note": "非 统一 教阶；与 王廷/属民/地方 信仰/高棉 婆罗门 …"
        },
        "channels": [
          "寺院/仪式/出家/受戒/布施/节庆"
        ],
        "exit_options": [
          "失去 王廷/属民 供养/庇护"
        ],
        "venues": [
          "venue.ayutthaya.palace_city",
          "venue.ayutthaya.river_port"
        ],
        "demands": [
          "王廷/王族/属民 的 供养/赐赠/土地/寺院"
        ],
        "red_lines": [
          "王廷 削 僧团/寺院 供养/赐赠/土地"
        ],
        "posture": "以 佛法/戒律/仪式/知识/僧侣 威信 为 阿瑜陀耶 …",
        "alliances": [
          "actor.ayutthaya.uthong_king_court（王 庇护/供养）"
        ],
        "rivals": [
          "王廷 集权/改革 派（控制 寺院/改革 僧团）"
        ],
        "evidence": [
          {
            "id": "ev.actor.ayutthaya.sangha.1",
            "statement": "1351 前后 上座部 僧团/寺院 与 阿瑜陀耶 王廷 互赖；…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "notes": "不写“上座部=单一 国教 铁板/统一 教会/僧侣 …"
      },
      {
        "id": "actor.ayutthaya.commoners_that",
        "name": "属民（kha/phrai/suai）/傣/泰/孟/高棉—村社—农户/工匠/妇女/奴隶",
        "archetype": "producer",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.ayutthaya.commoner_corvee_patronage",
            "relation.ayutthaya.sangha_royal_patronage"
          ],
          "identity": "属民 kha/phrai/suai/傣/泰/孟/高棉/村社/农户/工匠/奴隶/妇女；…",
          "org": "村社/家庭/家长/地方 首领/属民 等级 网络"
        },
        "resources": [
          "湄南河 稻作/水田/季风/洪水/渠/池"
        ],
        "organization": {
          "type": "村社/家庭/家长/地方 首领 网络",
          "reach": "湄南河 下游/阿瑜陀耶/素攀/华富里 等；受 王廷/…",
          "note": "非同质/被动；泰/傣/孟/高棉/华人/马来 多元；属民/…"
        },
        "channels": [
          "村社/地方 首领/家长/属民 等级"
        ],
        "exit_options": [
          "迁徙/开垦/逃匿/逃役"
        ],
        "venues": [
          "venue.ayutthaya.river_port",
          "venue.ayutthaya.palace_city"
        ],
        "demands": [
          "土地/水/稻作/种子/耕牛/季风 调 顺"
        ],
        "red_lines": [
          "土地/水/稻谷/口粮 被 夺/歉收/饥荒"
        ],
        "posture": "以 稻谷/徭役/税/兵役/供养 支撑 王廷/寺院/地方 …",
        "alliances": [
          "actor.ayutthaya.uthong_king_court（部分/保护/税）"
        ],
        "rivals": [
          "王廷/王族/僧团（税/徭役/兵役/供养）"
        ],
        "evidence": [
          {
            "id": "ev.actor.ayutthaya.commoner.1",
            "statement": "1351 前后 湄南河 下游 属民 kha/phrai/suai/傣/泰/孟/高棉/村社/农户/…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Lieberman 2003",
              "Wyatt 2003"
            ]
          }
        ],
        "notes": "不作“自给自足/停滞/无 主体/螺丝钉/封建 单一”；…"
      },
      {
        "id": "actor.ayutthaya.chinese_malay_indian_merchants",
        "name": "华人/马来/印度/阿拉伯/波斯 商人—船主—港市/…",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.ayutthaya.merchant_port_trade",
            "relation.ayutthaya.sangha_royal_patronage"
          ],
          "identity": "华人/马来/印度/阿拉伯/波斯 商人/船主/港市/使节；…",
          "org": "港市/海商/船主/商 帮/使节 网络（非 现代 公司/自由 …"
        },
        "resources": [
          "船/船队/水手/季风 航海/港 口/仓储"
        ],
        "organization": {
          "type": "港市/海商/船主/商 帮 网络",
          "reach": "阿瑜陀耶/湄南河 下游/马来 半岛/苏门答腊/爪哇/…",
          "note": "非 现代 公司/自由 市场；受 季风/海盗/战争/关税/…"
        },
        "channels": [
          "港市/码头/仓储/关税/通行"
        ],
        "exit_options": [
          "转向 其他 港 口/市场（马来/印度/中国/东南亚）"
        ],
        "venues": [
          "venue.ayutthaya.river_port",
          "venue.ayutthaya.palace_city"
        ],
        "demands": [
          "港 口/关税/保护/仓储/通行/信用"
        ],
        "red_lines": [
          "关税 过高/港 口 关闭/王廷 任意 没收"
        ],
        "posture": "以 港市/海贸/信用/商 帮/使节 连接 …",
        "alliances": [
          "actor.ayutthaya.uthong_king_court（王廷 保护/关税/许可）"
        ],
        "rivals": [
          "竞争 港 口/商 帮/商人（马来/印度/中国/东南亚）"
        ],
        "evidence": [
          {
            "id": "ev.actor.ayutthaya.merchant.1",
            "statement": "1351 前后 阿瑜陀耶 港市 华人/马来/印度/阿拉伯/波斯 …",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Reid 1988",
              "Wyatt 2003"
            ]
          }
        ],
        "notes": "不写“自由 市场/资本主义/外来 主导/单一 泰族”；1351 …"
      }
    ],
    "relations": [
      {
        "id": "relation.ayutthaya.commoner_corvee_patronage",
        "region_id": "OZ-05",
        "sector": "王廷/寺院/地方 首领—属民/村社—稻谷/徭役/税/兵役（1351）",
        "type": "王廷/寺院—属民/村社—稻谷/劳役—税/役",
        "fields": {
          "possession_control": "土地多由村社/家庭使用；王廷/寺院/地方 …",
          "labor_coercion_consent": "徭役/兵役与属民/村社义务混合；非纯强制；奴隶/…",
          "surplus_extraction": "稻谷/劳力从属民/村社流向王廷/寺院/地方首领；…",
          "exchange_credit_redistribution": "寺院/王廷再分配/赐赠/救济部分；村社互惠/…",
          "membership_exit": "属民/村社迁徙/逃匿/逃役/依附寺院/强者；…",
          "legitimation_opposition": "王权/上座部/仪式/惯例正当化；抗役/抗税/逃匿/…"
        },
        "terms": [
          "王廷：保护/秩序/仪式/部分水利；稻谷/徭役/兵役/税"
        ],
        "predominance": {
          "status": "结构性/区域差异（湄南河下游；1351 乌通 初兴）",
          "basis": "阿瑜陀耶编年（后起）/考古/法令（后起）/研究；1351 …"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "rice_dan",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.ayutthaya.river_rice"
          ],
          "note": "模拟：税/租/贡品约占稻谷产出一成五（估算；W9 校准口径）；…"
        },
        "coexistence": "与寺院赐赠/供养、地方首领自治、港市贸易并行；…",
        "reversal_paths": [
          "税/役过重/歉收→抗役/抗税/逃匿/迁徙"
        ],
        "recent_changes": [
          "1351 建都阿瑜陀耶→王廷中心/建设/征调"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不作“东方专制/水利决定论/封建停滞/自给自足”；…"
      },
      {
        "id": "relation.ayutthaya.sangha_royal_patronage",
        "region_id": "OZ-05",
        "sector": "王廷/王族/属民—上座部 僧团/寺院—土地/稻谷/赐赠/…",
        "type": "王廷/属民—僧团/寺院—赐赠/供养—仪式/正统",
        "fields": {
          "possession_control": "王廷/王族/属民赐赠土地/稻谷/奴仆给寺院；…",
          "labor_coercion_consent": "供养/布施/劳役与信仰/互惠混合；非纯强制；…",
          "surplus_extraction": "稻谷/劳力/金/布/灯从王廷/属民/村社流向寺院/…",
          "exchange_credit_redistribution": "寺院再分配祭品/食物/救济/教育（后起）部分；知识/…",
          "membership_exit": "僧侣/寺院可转向其他寺院/王廷；…",
          "legitimation_opposition": "佛法/仪式/僧侣威信/王权正统化；王廷/…"
        },
        "terms": [
          "王廷/王族：赐赠/土地/出家/供养/保护；佛法/仪式/…"
        ],
        "predominance": {
          "status": "结构性/重要（上座部 王权 初兴；后起 更 盛）",
          "basis": "阿瑜陀耶编年（后起）/寺院/碑铭/考古/研究；1351 …"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "rice_dan",
          "rates": {
            "extraction": 0.1,
            "incentive": 0.8,
            "coercion": 0.05
          },
          "requires": [
            "fact.ayutthaya.theravada"
          ],
          "note": "模拟：赐赠/供养/布施约占稻谷产出一成（估算；…"
        },
        "coexistence": "与王廷税役、属民村社、地方信仰/…",
        "reversal_paths": [
          "王廷/王族减少赐赠→寺院/僧团资源减少/不满"
        ],
        "recent_changes": [
          "1351 建都阿瑜陀耶→王廷/寺院建设/供养"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不作“上座部=单一国教铁板/统一教会/…"
      },
      {
        "id": "relation.ayutthaya.merchant_port_trade",
        "region_id": "OZ-05",
        "sector": "王廷/地方 首领—华人/马来/印度/阿拉伯/波斯 商人/…",
        "type": "王廷/地方—海商/船主—贸易/关税/保护—港市网络",
        "fields": {
          "possession_control": "港口/商路不为一方独占；王廷/…",
          "labor_coercion_consent": "船员/水手/搬运/工匠劳动与商帮/商业合作/契约；…",
          "surplus_extraction": "关税/港口费/保护费从贸易流向王廷/地方首领；…",
          "exchange_credit_redistribution": "香料/锡/苏木/陶瓷/布/象牙/苏木交换；信用/商帮/…",
          "membership_exit": "海商/船主可移港/退出；商帮成员资格/纠纷调解；…",
          "legitimation_opposition": "王廷/地方首领以保护/关税/使节正当化；…"
        },
        "terms": [
          "海商/船主：船/商品/信用/航海知识/季风航线"
        ],
        "predominance": {
          "status": "结构性/重要（1351 初兴；后起鼎盛；区域差异）",
          "basis": "阿瑜陀耶编年（后起）/考古/陶瓷/钱币/外来文献（后）/…"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "trade_goods_units",
          "rates": {
            "extraction": 0.1,
            "incentive": 0.7,
            "coercion": 0.05
          },
          "requires": [
            "fact.ayutthaya.port_trade"
          ],
          "note": "模拟：关税/港口费约占海贸商品值一成（估算；…"
        },
        "coexistence": "与王廷/寺院/属民关系并行；海商捐赠寺院/…",
        "reversal_paths": [
          "关税过高/王廷没收/战争→海商转港/减少"
        ],
        "recent_changes": [
          "1351 建都阿瑜陀耶→湄南河港市/贸易初兴"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不写“自由市场/资本主义/外来主导/单一泰族/…"
      }
    ],
    "institutions": [
      {
        "id": "institution.ayutthaya.royal_administration",
        "type": "阿瑜陀耶 王廷/王族/奥帕拉（官员）/军务/…",
        "carrier": "乌通/王族/王廷/奥帕拉/军务/文书记",
        "rules": [
          "王/王族/王廷以王令/赐赠/封爵/官职/审判治理；…"
        ],
        "resources": [
          "王权/军队/官署/王都"
        ],
        "venue_refs": [
          "venue.ayutthaya.palace_city"
        ],
        "creation_conditions": [
          "ayutthaya_king_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.ayutthaya.admin.1",
            "statement": "1351 乌通建都阿瑜陀耶；王廷—王族—奥帕拉/…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "王族/权臣/地方首领控制王廷/建都/赐赠",
              "who_benefits": "王/王族/权臣/被青睐僧团/地方首领",
              "who_bears": "属民/村社/农户/奴隶/边缘僧团",
              "evidence": "阿瑜陀耶编年（后起）/法令",
              "consequence": "王权集中/赐赠偏向/属民负担"
            }
          ],
          "co_optation": [
            {
              "trigger": "王廷以寺院/赐赠/封爵/官职吸纳精英",
              "who_benefits": "王廷/僧团/地方首领上层",
              "who_bears": "属民/村社/奴隶/低阶层",
              "evidence": "编年/考古",
              "consequence": "僧团/地方首领合作；属民负担"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后起阿瑜陀耶鼎盛/萨卡迪纳成熟/1767/却克里1782",
              "who_benefits": "后起王廷/新精英",
              "who_bears": "旧王族/地方首领/属民部分",
              "evidence": "后起编年/法令/研究",
              "consequence": "王廷/行政/社会结构变化（后起）"
            }
          ],
          "corruption": [
            {
              "trigger": "王族内斗/权臣篡位/寺院腐败/税役过重",
              "who_benefits": "权臣/豪强/腐败僧官",
              "who_bears": "属民/村社/奴隶/王廷",
              "evidence": "后起编年/研究",
              "consequence": "王权衰弱/民变/缅甸攻陷（后起）"
            }
          ]
        },
        "notes": "不写“东方专制/绝对独断/单一泰族”；王受僧团/…"
      },
      {
        "id": "institution.ayutthaya.sangha_patronage",
        "type": "上座部 僧团/寺院—王 庇护/出家/仪式/供养/教育（1351 初兴）",
        "carrier": "上座部 僧团/僧侣/寺院—王/王族/属民 信众",
        "rules": [
          "王/王族/属民以土地/稻谷/金/布/灯/劳役供养寺院/…"
        ],
        "resources": [
          "寺院/土地/稻谷/金/布/灯/劳役"
        ],
        "venue_refs": [
          "venue.ayutthaya.palace_city"
        ],
        "creation_conditions": [
          "ayutthaya_buddhist_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.ayutthaya.sangha.1",
            "statement": "1351 前后上座部僧团/寺院与王廷/属民互赖；出家/…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "王廷/王族/富户控制寺院赐赠/土地/寺产",
              "who_benefits": "王/王族/富户/被青睐僧侣",
              "who_bears": "属民/村社/下层僧侣/奴隶",
              "evidence": "后起编年/法令/考古",
              "consequence": "土地/稻谷向寺院/上层集中；属民负担转嫁"
            }
          ],
          "co_optation": [
            {
              "trigger": "王廷/僧团以仪式/教育/救济/出家吸引属民/村社/…",
              "who_benefits": "僧团/王廷/上层信众",
              "who_bears": "低阶层/妇女/奴隶/边缘信仰",
              "evidence": "寺院/考古/后起文献",
              "consequence": "上座部网络扩张；地方信仰被边缘/吸收（部分）"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后起僧伽王/改革/阿瑜陀耶鼎盛/缅甸战争/却克里1782",
              "who_benefits": "后起王廷/新僧团精英",
              "who_bears": "旧寺院/地方信仰/下层僧侣",
              "evidence": "后起编年/法令/研究",
              "consequence": "僧团/寺院地位/组织变化（后起）"
            }
          ],
          "corruption": [
            {
              "trigger": "寺院管理腐败/租役过重/战乱/旱涝",
              "who_benefits": "管理者/富户/强者",
              "who_bears": "属民/村社/奴隶/下层僧侣",
              "evidence": "后起文献/研究",
              "consequence": "信任/经济危机；寺院衰弱/属民抗役（后起）"
            }
          ]
        },
        "notes": "不写“上座部=单一国教铁板/统一教会/…"
      }
    ],
    "venues": [
      {
        "id": "venue.ayutthaya.palace_city",
        "name": "阿瑜陀耶 王都/宫城/王廷/寺院（1351 初兴）",
        "who_enters": [
          "王/乌通/王族/王廷/奥帕拉/军务/文书记"
        ],
        "procedure": [
          "王廷/朝议/王令/封爵/赐赠/审判"
        ],
        "veto_points": [
          "王族内斗/权臣篡位/被弑"
        ],
        "scope": "阿瑜陀耶/湄南河下游；1351初兴；素攀/华富里/…",
        "records_leakage": {
          "records": "阿瑜陀耶编年（后起）/考古/城址/佛寺/碑铭/…",
          "leakage": "多由王廷/僧团/上层书写；属民/村社/奴隶/…"
        },
        "active_when": [
          "ayutthaya_king_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.ayutthaya.palace.1",
            "statement": "1351 乌通建都阿瑜陀耶；王廷/宫城/寺院/朝议；…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "notes": "不写“东方专制/绝对独断/单一泰族”；建都年代/…"
      },
      {
        "id": "venue.ayutthaya.river_port",
        "name": "湄南河—阿瑜陀耶 港市/码头/仓储/商馆（华人/马来/…",
        "who_enters": [
          "王廷/奥帕拉/港官/海关/军队"
        ],
        "procedure": [
          "船舶停泊/装卸/仓储/称量/关税"
        ],
        "veto_points": [
          "王廷/地方首领关税过高/没收/关闭港口"
        ],
        "scope": "阿瑜陀耶/湄南河下游/马来半岛/苏门答腊/爪哇/…",
        "records_leakage": {
          "records": "阿瑜陀耶编年（后起）/考古/陶瓷/钱币/外来文献（后）/…",
          "leakage": "多由王廷/商帮/外来记录；水手/搬运/渔民/妇女/…"
        },
        "active_when": [
          "ayutthaya_trade_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.ayutthaya.port.1",
            "statement": "1351 前后阿瑜陀耶港市/湄南河—华人/马来/印度/…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Reid 1988",
              "Wyatt 2003"
            ]
          }
        ],
        "notes": "不写“自由港/自由市场/资本主义/外来主导/…"
      }
    ],
    "traditions": [
      {
        "id": "tradition.ayutthaya.theravada_kingship",
        "local_name": "Phuttha sāsanā / Theravāda / Dhammarāja（上座部 佛教—法王 传统）",
        "category": "religion",
        "provenance": {
          "period": "约 12—14c（上座部 在 湄南河/素可泰/兰纳/高棉 传播；1351 …",
          "era_band": "B3",
          "year_start": 1200,
          "year_end": 1500,
          "region": "OZ-05（湄南河下游/阿瑜陀耶/素可泰/兰纳）"
        },
        "texts": {
          "oral": [
            "巴利 经 诵/戒律/出家/仪式/讲经/口传"
          ],
          "written": [
            "巴利 三藏/注疏（后起）/泰 文 抄 本（后起）"
          ]
        },
        "symbols": [
          "佛/法/僧/佛塔/菩提/戒/袈裟/出家/法轮/本生 经"
        ],
        "concepts": [
          "Theravāda（上座部）"
        ],
        "carriers": [
          "上座部 僧团/僧侣/寺院/僧伽王（后起）"
        ],
        "institutions": [
          "institution.ayutthaya.sangha_patronage"
        ],
        "status": {
          "state": "王 庇护/传播（1351 阿瑜陀耶 王权 以 上座部 为 正统；…",
          "evidence": "阿瑜陀耶 编年（后起）/寺院/碑 铭/考古/研究；1351 直接 …"
        },
        "reinterpretation_evidence": [
          "1351 乌通 建都 阿瑜陀耶 以 上座部 庇护/出家/寺院/…"
        ],
        "translation_chain": [
          {
            "note": "斯里兰卡/孟 族 上座部 → 素可泰/兰纳/高棉/湄南河 → 1351 …"
          }
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "linked_currents": [
          "current.ayutthaya.uthong_dynasty_order"
        ],
        "misreadings": [
          "“上座部=单一 国教 铁板/统一 教会”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "阿瑜陀耶 编年（后起）/寺院/考古/研究 可查；1351 直接 …",
          "path": "上座部 传播 → 1351 阿瑜陀耶 王 庇护 → 后起 僧团/寺院 网络",
          "seat_refs": [
            "seat.southeast-asia.ayutthaya"
          ],
          "year_window": [
            1351
          ]
        },
        "notes": "不写“单一 国教 铁板/统一 教会/绝对 神权”；与 地方 …"
      },
      {
        "id": "tradition.ayutthaya.sakdina_custom",
        "local_name": "Sakdina / Phrai / Kha / Mūang（萨卡迪纳—属民—城邦 惯 例；后起 成熟）",
        "category": "custom",
        "provenance": {
          "period": "约 13—17c（属民/徭役/地方 首领/萨卡迪纳 等级 惯 例；1351 初兴；15—17c …",
          "era_band": "B3",
          "year_start": 1250,
          "year_end": 1700,
          "region": "OZ-05（湄南河 下游/阿瑜陀耶/泰 地区）"
        },
        "texts": {
          "oral": [
            "村社/地方 首领/属民 惯例/徭役/税/口传"
          ],
          "written": [
            "阿瑜陀耶 法 令/三印 法（后起）/编年（后起）"
          ]
        },
        "symbols": [
          "属民（phrai）/奴隶（kha）/长官（nai）/奥帕拉/徭役/稻作/城 邦（müang）"
        ],
        "concepts": [
          "Sakdina（萨卡迪纳/权力—土 地 等 级，后起 成熟）"
        ],
        "carriers": [
          "王/王族/奥帕拉/地方 首领（nai）"
        ],
        "institutions": [
          "institution.ayutthaya.royal_administration",
          "institution.ayutthaya.sangha_patronage"
        ],
        "status": {
          "state": "初兴/后起 成熟（1351 属民/徭役/地方 首领/城 邦 惯例 …",
          "evidence": "阿瑜陀耶 编年（后起）/法令（后起）/外来 文献（后）/研究；1351 …"
        },
        "reinterpretation_evidence": [
          "1351 乌通 建都 阿瑜陀耶 整合 属民/地方 首领/城 邦（初兴）"
        ],
        "translation_chain": [
          {
            "note": "湄南河 属民/地方 首领/城邦 惯例 → 1351 阿瑜陀耶 初兴 → 15—17c …"
          }
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "linked_currents": [
          "current.ayutthaya.river_rice_commoners"
        ],
        "misreadings": [
          "“萨卡迪纳=1351 已 成熟/封建 单一/奴隶制 单一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "阿瑜陀耶 编年/法令（后起）/研究 可查；1351 直接 证据 …",
          "path": "湄南河 属民/地方 首领 → 1351 阿瑜陀耶 初兴 → 15—17c 萨卡迪纳 …",
          "seat_refs": [
            "seat.southeast-asia.ayutthaya"
          ],
          "year_window": [
            1351
          ]
        },
        "notes": "不写“1351 已 成熟/封建 单一/奴隶制 单一/原始”；…"
      }
    ],
    "currents": [
      {
        "id": "current.ayutthaya.uthong_dynasty_order",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1351,
          "band_id": "B3",
          "seat": "seat.southeast-asia.ayutthaya",
          "society": "1351 乌通 建都 阿瑜陀耶—王廷—上座部 僧团—属民—港市 …",
          "conditions": [
            "1351 乌通（U Thong；传统/争议）建都 阿瑜陀耶；湄南河 下游",
            "王廷/王族/奥帕拉/军务 初兴；上座部 僧团/寺院、…"
          ],
          "carriers": [
            "乌通/王廷/王族/奥帕拉/军务/文书记"
          ]
        },
        "local_name": "Krung Si Ayutthaya / U Thong（阿瑜陀耶—乌通 王廷 初兴）",
        "gloss": "1351 乌通（传统/争议）建都 阿瑜陀耶；…",
        "claims": {
          "authority": "王（乌通）/王廷/王族/奥帕拉 以 建都/保护/上座部 …",
          "obligation": "属民/村社/傣/泰/孟/高棉 的 稻谷/徭役/税/兵役/供养；…",
          "wealth_labor": "湄南河 稻作/水田/季风/洪水；稻谷/徭役/税/兵役；…",
          "family_gender": "王族/僧团/地方 首领 家族/父权/家系；王后/公主 …",
          "sacred_ritual": "上座部 佛教/佛法/戒律/僧团/寺院/出家/仪式/佛塔；…",
          "membership": "王/王族/王廷/僧团/奥帕拉/地方 首领/属民/商人；…"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ayutthaya.theravada_kingship",
            "tradition.ayutthaya.sakdina_custom"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.sacred-order"
          ],
          "text_refs": [
            "阿瑜陀耶 编年（后起）/考古/碑铭/外来 文献（后）/研究"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ayutthaya.uthong_1351"
          ]
        },
        "linked_traditions": [
          "tradition.ayutthaya.theravada_kingship",
          "tradition.ayutthaya.sakdina_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "乌通/王廷/王族/奥帕拉/军务/文书记"
        ],
        "organizations": [
          "王廷/王族/奥帕拉 网络"
        ],
        "institutions": [
          "institution.ayutthaya.royal_administration",
          "institution.ayutthaya.sangha_patronage"
        ],
        "channels": [
          "建都/王廷/王令/赐赠/封爵/官职"
        ],
        "patrons": [
          "王（乌通）/王族/王廷"
        ],
        "actions": [
          "建都/建设/仪式/赐赠/封爵/徭役/税/战争/贸易/外交"
        ],
        "texts_slogans": [
          "Krung Si Ayutthaya / U Thong（阿瑜陀耶/乌通）"
        ],
        "stance_to": {
          "relation": "王廷—僧团/寺院 赐赠/供养/仪式 互赖；王廷—属民/…",
          "goal": "以 乌通 建都 阿瑜陀耶/上座部 庇护/…",
          "policy": "支持 在行 上座部 庇护；支持 入口 湄南河 稻作/…"
        },
        "allies": [
          "actor.ayutthaya.sangha_officials"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "repression": [
          "对 属民/村社 抗役/逃匿/叛乱 的 征讨/镇压（部分）"
        ],
        "co_optation": [
          "以 赐赠/供养/出家/封爵 吸纳 王族/僧团/地方 首领"
        ],
        "factions": [
          "王廷/王族/僧团/地方 首领 派系"
        ],
        "recent_evidence": [
          "阿瑜陀耶 编年（后起）/考古/城址/佛寺/碑铭/外来 …"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1351 乌通 建都 阿瑜陀耶/王廷—僧团—属民—商人"
        ],
        "status": {
          "state": "emergent（1351 乌通 建都 阿瑜陀耶；王廷—僧团—属民—港市 商人 …",
          "evidence": "阿瑜陀耶 编年（后起）/考古/碑铭/外来 文献（后）/研究；1351 …"
        },
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1351 乌通 建都 阿瑜陀耶/王权 初兴；受 僧团/属民/商人 …",
          "path": "素可泰/华富里/素攀/罗斛 → 1351 乌通 建都 阿瑜陀耶 → …",
          "seat_refs": [
            "seat.southeast-asia.ayutthaya"
          ],
          "year_window": [
            1351
          ]
        },
        "notes": "不写“东方 专制/绝对 独断/单一 泰族/自由 港”；后起 …"
      },
      {
        "id": "current.ayutthaya.river_rice_commoners",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1351,
          "band_id": "B3",
          "seat": "seat.southeast-asia.ayutthaya",
          "society": "1351 湄南河 下游 稻作—属民（kha/phrai/suai）—村社—王廷/寺院 秩序",
          "conditions": [
            "1351 前后 湄南河 下游 稻作/水田/村社/属民 在行",
            "王廷/寺院/地方 首领 税役/供养/赐赠 与 村社 自治/…"
          ],
          "carriers": [
            "村社/属民（kha/phrai/suai）/地方 首领/家长"
          ]
        },
        "local_name": "Chao Phraya / Phrai / Kha（湄南河—属民/奴隶—稻作 秩序）",
        "gloss": "1351 前后 湄南河 下游 属民 kha/phrai/suai/傣/泰/孟/高棉/村社/农户/…",
        "claims": {
          "authority": "地方 首领（nai）/村社/家长 以 惯例/土地/水/征收 中介 …",
          "obligation": "属民/村社/农户/工匠/奴隶 的 稻谷/徭役/税/兵役/…",
          "wealth_labor": "湄南河 稻作/水田/季风/洪水/渠池；稻谷/徭役/税/…",
          "family_gender": "村社/家庭/家长制；妇女 家务/生育/稻作/手工业；…",
          "sacred_ritual": "上座部 寺院/仪式/布施/节庆；与 地方 神灵/祖先/…",
          "membership": "村社 成员/属民/地方 首领/家庭/家长/土地 使用者；…"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ayutthaya.sakdina_custom",
            "tradition.ayutthaya.theravada_kingship"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity",
            "term.early.sacred-order"
          ],
          "text_refs": [
            "阿瑜陀耶 编年（后起）/法令（后起）/考古/外来 文献（后）"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ayutthaya.river_rice"
          ]
        },
        "linked_traditions": [
          "tradition.ayutthaya.sakdina_custom",
          "tradition.ayutthaya.theravada_kingship"
        ],
        "interface_hooks": [],
        "carriers": [
          "村社/属民/地方 首领/家长"
        ],
        "organizations": [
          "村社/属民/地方 首领/家庭/家长 网络"
        ],
        "institutions": [
          "institution.ayutthaya.royal_administration"
        ],
        "channels": [
          "村社/地方 首领/家长/惯例"
        ],
        "patrons": [
          "地方 首领 上层/村社 长老/王廷/寺院（部分）"
        ],
        "actions": [
          "稻作/徭役/税/兵役/仪式/供养/抗役/逃匿/迁徙"
        ],
        "texts_slogans": [
          "Chao Phraya / Müang（湄南河/城邦）"
        ],
        "stance_to": {
          "relation": "属民/村社—王廷/寺院/地方 首领 稻谷/徭役/税/供养；…",
          "goal": "以 稻作/村社/地方 首领/家长 维持 生计 与 秩序；…",
          "policy": "对 王廷/寺院 税役/布施 合作 又 抗争；对 入口 …"
        },
        "allies": [
          "村社/属民/家庭/农户（内部）"
        ],
        "opponents": [
          "王廷/王族/僧团（税/徭役/兵役/供养）"
        ],
        "repression": [
          "王廷/地方 首领 对 属民 抗役/逃匿/抗税 的 强制（部分）"
        ],
        "co_optation": [
          "王廷/寺院 以 赐赠/封爵/仪式/救济 吸纳 地方 首领/…"
        ],
        "factions": [
          "地方 首领/家长/富户 vs 属民/农户/工匠/奴隶/妇女"
        ],
        "recent_evidence": [
          "阿瑜陀耶 编年（后起）/法令（后起）/考古/外来 文献（后）/…"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1351 湄南河 稻作/属民/村社"
        ],
        "status": {
          "state": "organized（1351 前后 湄南河 下游 稻作/属民/村社 在行；地方 首领/…",
          "evidence": "阿瑜陀耶 编年（后起）/法令（后起）/考古/研究；1351 直接 …"
        },
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1351 前后 湄南河 下游 稻作/属民/村社 在行",
          "path": "湄南河 稻作/属民 → 1351 阿瑜陀耶 税役/寺院 供养 → 后起 …",
          "seat_refs": [
            "seat.southeast-asia.ayutthaya"
          ],
          "year_window": [
            1351
          ]
        },
        "notes": "不写“属民=停滞/原始/自给自足/螺丝钉/完全 自治/…"
      },
      {
        "id": "current.ayutthaya.maritime_port_traders",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1351,
          "band_id": "B3",
          "seat": "seat.southeast-asia.ayutthaya",
          "society": "1351 阿瑜陀耶 港市—华人/马来/印度/阿拉伯/波斯 商人/…",
          "conditions": [
            "1351 乌通 建都 阿瑜陀耶；湄南河 港市/贸易 初兴",
            "华人/马来/印度/阿拉伯/波斯 商人/船主/使节 与 …"
          ],
          "carriers": [
            "华人/马来/印度/阿拉伯/波斯 商人/船主/使节"
          ]
        },
        "local_name": "Ayutthaya / Müang Tha / Phra Ratchathani（阿瑜陀耶 港市/贸易 初兴）",
        "gloss": "1351 阿瑜陀耶 港市 初兴：湄南河 下游—华人/马来/印度/…",
        "claims": {
          "authority": "王廷/奥帕拉/港官 以 港口/关税/保护/通行 管理；…",
          "obligation": "海商/船主 的 关税/港口费/保护费；水手/搬运/工匠 …",
          "wealth_labor": "香料/锡/苏木/陶瓷/布/象牙/苏木/市场 网络；船/航海/…",
          "family_gender": "海商/船主 家族/信用 网络；妇女 部分 参与 贸易/…",
          "sacred_ritual": "海商 捐赠 寺院/仪式/祝福；佛教/地方 神灵/航海 …",
          "membership": "海商/船主/商 帮 成员（部分 外来 定居）；王廷/地方 …"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.ayutthaya.theravada_kingship",
            "tradition.ayutthaya.sakdina_custom"
          ],
          "concept_refs": [
            "term.early.reciprocity",
            "term.early.customary-law"
          ],
          "text_refs": [
            "阿瑜陀耶 编年（后起）/考古（陶瓷/钱币）/外来 文献（后）"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.ayutthaya.port_trade"
          ]
        },
        "linked_traditions": [
          "tradition.ayutthaya.theravada_kingship"
        ],
        "interface_hooks": [],
        "carriers": [
          "华人/马来/印度/阿拉伯/波斯 商人/船主/使节"
        ],
        "organizations": [
          "港市/海商/船主/商 帮/使节 网络"
        ],
        "institutions": [
          "institution.ayutthaya.royal_administration"
        ],
        "channels": [
          "湄南河/港 口/码头/仓储/关税/通行"
        ],
        "patrons": [
          "actor.ayutthaya.uthong_king_court（保护/关税）"
        ],
        "actions": [
          "港市/海贸/信用/商 帮/使节/捐赠/关税"
        ],
        "texts_slogans": [
          "Ayutthaya / Müang Tha / Phra Ratchathani（阿瑜陀耶/港市）"
        ],
        "stance_to": {
          "relation": "海商/商 帮—王廷/地方 首领 保护/关税；寺院 捐赠/部分",
          "goal": "以 湄南河 港市/海贸/信用/商 帮/使节 连接 …",
          "policy": "支持 王廷/地方 首领 港口/关税 安排；对 王廷 集权/…"
        },
        "allies": [
          "actor.ayutthaya.uthong_king_court（王廷 保护/关税/许可）"
        ],
        "opponents": [
          "竞争 港 口/商 帮/商人（马来/印度/中国/东南亚）"
        ],
        "repression": [
          "对 海商 走私/逃税/竞争 的 限制/惩罚（部分）"
        ],
        "co_optation": [
          "以 保护/关税/使节/荣誉 吸纳 海商/商 帮"
        ],
        "factions": [
          "亲 王廷/地方 首领 派"
        ],
        "recent_evidence": [
          "阿瑜陀耶 编年（后起）/考古（陶瓷/钱币/港 口）/外来 …"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1351 阿瑜陀耶 港市/海贸 初兴"
        ],
        "status": {
          "state": "emergent（1351 阿瑜陀耶 湄南河 港市/贸易 初兴；华人/马来/印度/…",
          "evidence": "阿瑜陀耶 编年（后起）/考古/外来 文献（后）/研究；1351 直接 …"
        },
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1351 阿瑜陀耶 港市/海贸 初兴（后起 鼎盛）",
          "path": "湄南河 下游/阿瑜陀耶 港市 → 华人/马来/印度 商人 → …",
          "seat_refs": [
            "seat.southeast-asia.ayutthaya"
          ],
          "year_window": [
            1351
          ]
        },
        "notes": "不写“自由 港/自由 市场/资本主义/外来 主导/单一 …"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.ayutthaya.khmer_vasal_candidate",
        "local_name": "Khmér / Angkor（高棉/吴哥 属邦 后起；1351 后/条件性）",
        "gloss": "14—15c 阿瑜陀耶 对 高棉/吴哥 的 战争/属邦/朝贡（1431 后为 …",
        "carriers": [
          "阿瑜陀耶 王廷/军 队（后）"
        ],
        "conditions": [
          "14—15c 阿瑜陀耶—高棉 战争/属邦 后起；1351 未 发生",
          "吴哥 1431 后/高棉 衰 弱 后起"
        ],
        "appears_if": [
          "ayutthaya_khmer_conditions"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "候选人（条件性 后起）；1351 不写 已 发生/已 属邦；…"
      }
    ],
    "programs": [
      {
        "program_id": "program.ayutthaya.uthong_dynasty_consolidation",
        "emic_name": "Krung Si Ayutthaya / U Thong（阿瑜陀耶—乌通 初兴 秩序）",
        "gloss": "1351：以 乌通 建都 阿瑜陀耶/王廷—王族—奥帕拉—上座部 …",
        "source_current_refs": [
          "current.ayutthaya.uthong_dynasty_order",
          "current.ayutthaya.maritime_port_traders"
        ],
        "tradition_refs": [
          "tradition.ayutthaya.theravada_kingship",
          "tradition.ayutthaya.sakdina_custom"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.sacred-order"
        ],
        "diagnosis": "1351 乌通 建都 阿瑜陀耶：需 王族/僧团/属民/地方 首领 …",
        "claims": [
          "以 乌通 建都 阿瑜陀耶/王廷/王族/奥帕拉 整合 …"
        ],
        "goals": [
          {
            "claim": "以 乌通 建都 阿瑜陀耶/王廷/王族/僧团/属民 联盟 …",
            "priority": "首要"
          }
        ],
        "means": [
          "建都/王都/宫城/寺院/港市 建设"
        ],
        "timetable": "1351—约1400 阿瑜陀耶 初兴；鼎盛（15—17c）/缅甸 战争/1767/却克里 1782 …",
        "supporters": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "bearers": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "organizations": [
          "王廷/王族/奥帕拉"
        ],
        "patrons": [
          "王（乌通）/王族/王廷"
        ],
        "beneficiaries": [
          "王/王族/王廷/奥帕拉"
        ],
        "burden_bearers": [
          "actor.ayutthaya.commoners_that"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "rivals": [
          "素可泰/高棉/缅甸（后起）"
        ],
        "relations_to_RGP": {
          "R": [
            "relation.ayutthaya.commoner_corvee_patronage",
            "relation.ayutthaya.sangha_royal_patronage",
            "relation.ayutthaya.merchant_port_trade"
          ],
          "G": [
            "goal_cluster.ayutthaya.royal_order"
          ],
          "P": [
            "policy.ayutthaya.sangha_patronage_custom",
            "policy.ayutthaya.corvee_river_works"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ayutthaya.uthong_1351",
            "fact.ayutthaya.theravada",
            "fact.ayutthaya.river_rice"
          ],
          "cannot_if": [
            "无 1351 乌通 建都 阿瑜陀耶/王廷/上座部/属民/港市"
          ],
          "note": "1351 条件；不是“东方 专制/绝对 独断/单一 泰族/自由 港/…"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ayutthaya.uthong.1",
            "statement": "1351 乌通 建都 阿瑜陀耶；王廷—奥帕拉—上座部 …",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Wyatt 2003",
              "Lieberman 2003"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1351—约1400（乌通 建都 阿瑜陀耶 初兴）",
          "era_band": "B3",
          "year_start": 1351,
          "year_end": 1400,
          "region": "OZ-05",
          "note": "1351 当前；鼎盛/缅甸 战争/1767 后起。"
        },
        "interface_hooks": [],
        "notes": "不写“东方 专制/绝对 独断/单一 泰族/自由 港”；王受 …"
      },
      {
        "program_id": "program.ayutthaya.port_trade_order",
        "emic_name": "Müang Tha / Kāvi / Nigama（港市—海贸—商人 秩序）",
        "gloss": "1351 初兴：以 湄南河 港市/华人/马来/印度/阿拉伯/波斯 …",
        "source_current_refs": [
          "current.ayutthaya.maritime_port_traders",
          "current.ayutthaya.uthong_dynasty_order"
        ],
        "tradition_refs": [
          "tradition.ayutthaya.theravada_kingship",
          "tradition.ayutthaya.sakdina_custom"
        ],
        "concept_refs": [
          "term.early.reciprocity",
          "term.early.customary-law"
        ],
        "diagnosis": "1351 港市 初兴：需 王廷/地方 首领 保护/关税/通行；海商 …",
        "claims": [
          "以 湄南河 港市/仓储/码头/关税 连接 …"
        ],
        "goals": [
          {
            "claim": "以 湄南河 港市/海商/商 帮 扩展 阿瑜陀耶 贸易（1351 初兴）",
            "priority": "首要"
          }
        ],
        "means": [
          "港市/码头/仓储/船/商 帮"
        ],
        "timetable": "1351 初兴；后 鼎盛；葡 1511/荷/法/英 后起（条件性）。",
        "supporters": [
          "actor.ayutthaya.chinese_malay_indian_merchants"
        ],
        "bearers": [
          "actor.ayutthaya.uthong_king_court（保护 成本/部分）"
        ],
        "organizations": [
          "港市/海商/船主/商 帮/使节 网络"
        ],
        "patrons": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "beneficiaries": [
          "actor.ayutthaya.chinese_malay_indian_merchants"
        ],
        "burden_bearers": [
          "水手/搬运/工匠/渔民/属民/妇女（部分）"
        ],
        "opponents": [
          "竞争 港 口/商 帮/商人（马来/印度/中国/东南亚）"
        ],
        "rivals": [
          "马来/印度/中国 港 口（竞争/合作）"
        ],
        "relations_to_RGP": {
          "R": [
            "relation.ayutthaya.merchant_port_trade"
          ],
          "G": [
            "goal_cluster.ayutthaya.royal_order"
          ],
          "P": [
            "policy.ayutthaya.corvee_river_works",
            "policy.ayutthaya.sangha_patronage_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.ayutthaya.port_trade"
          ],
          "cannot_if": [
            "无 1351 阿瑜陀耶 港市/海贸 初兴"
          ],
          "note": "1351 初兴/条件性；不写“自由 港/自由 市场/资本主义/…"
        },
        "evidence_refs": [
          {
            "id": "ev.program.ayutthaya.port.1",
            "statement": "1351 阿瑜陀耶 港市/海贸 初兴（后起 鼎盛）：华人/马来/…",
            "evidence_status": "debated",
            "source_refs": [
              "Baker & Phongpaichit 2017",
              "Reid 1988",
              "Wyatt 2003"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "emergent",
        "provenance": {
          "period": "1351—约1400（港市 贸易 初兴；后起 鼎盛）",
          "era_band": "B3",
          "year_start": 1351,
          "year_end": 1400,
          "region": "OZ-05",
          "note": "1351 初兴；后 鼎盛；葡 1511/荷/法/英 后起。"
        },
        "interface_hooks": [],
        "notes": "不写“自由 港/自由 市场/资本主义/外来 主导/单一 …"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.ayutthaya.royal_order",
        "seat_ref": "seat.southeast-asia.ayutthaya",
        "statement": "1351 建立/维持 乌通—阿瑜陀耶 初兴 的 王廷 秩序：以 …",
        "genealogy": {
          "program_refs": [
            "program.ayutthaya.uthong_dynasty_consolidation",
            "program.ayutthaya.port_trade_order"
          ],
          "current_refs": [
            "current.ayutthaya.uthong_dynasty_order",
            "current.ayutthaya.river_rice_commoners",
            "current.ayutthaya.maritime_port_traders"
          ],
          "tradition_refs": [
            "tradition.ayutthaya.theravada_kingship",
            "tradition.ayutthaya.sakdina_custom"
          ],
          "coalition_interests": [
            "王/王族/王廷/奥帕拉：建都/王权/上座部 庇护/税役/…"
          ],
          "dependencies": [
            "1351 乌通 建都 阿瑜陀耶/王廷/宫城/寺院"
          ],
          "external_pressures": [
            "王族/王子/权臣 继承 竞争"
          ],
          "path_dependencies": [
            "素可泰/华富里/素攀/罗斛（Dvaravati/Lavo 后 7—13c）"
          ]
        },
        "supporters": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "payers": [
          "actor.ayutthaya.commoners_that"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "promise": "以 乌通 建都 阿瑜陀耶/上座部 庇护/…",
        "criteria": [
          {
            "criterion": "1351 乌通 建都 阿瑜陀耶/阿瑜陀耶 初兴",
            "test": "fact.ayutthaya.uthong_1351"
          }
        ],
        "tensions": [
          "王廷/王族 集权 vs 属民/村社/地方 首领 自治"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 乌通 建都 阿瑜陀耶 读作 王权 初兴/多方 协商 …"
        ],
        "deviation_cost": {
          "coalition": "王廷/僧团/属民/地方 首领/商人 联盟 失信；抗役/…",
          "note": "偏离 建都—上座部—属民—港市 商人 秩序 可能 引发 …"
        },
        "evidence": [
          "Baker & Phongpaichit 2017"
        ],
        "horizon": "1351—约1400（阿瑜陀耶 初兴；缅甸 战争/1767/却克里 1782 后起）",
        "notes": "W0 单 claim 顶层形式；program_refs 含 port_trade_order；criteria 用 facts/条件 测试；不写 绝对 独断/东方 …"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.ayutthaya.corvee_river_works",
        "domain": "tax_corvee",
        "name": "Chao Phraya—湄南河 堤防/渠池/稻作 劳役 工程（入口 可提 执行 …",
        "proposed_by": "actor.ayutthaya.uthong_king_court",
        "forum_requirements": [
          "venue.ayutthaya.palace_city"
        ],
        "vetoes": [
          "属民/村社/傣/泰/孟/高棉 抗役/逃匿/拖延（工程 劳役 …"
        ],
        "executors": [
          "actor.ayutthaya.uthong_king_court",
          "actor.ayutthaya.commoners_that",
          "actor.ayutthaya.sangha_officials"
        ],
        "clauses": [
          "王廷/乌通 主 持 湄南河 下游 堤防/渠池/稻作 工程（1351；…"
        ],
        "payments": {
          "who_pays": [
            "属民/傣/泰/孟/高棉/村社/农户/工匠/奴隶/妇女（劳役/…"
          ],
          "who_benefits": [
            "王/王族/王廷/寺院/僧团/地方 首领 上层/村社 …"
          ],
          "unaccounted": [
            "妇女/儿童/奴隶 的 劳役/照料 成本；低阶层 被 征 …"
          ]
        },
        "delays": [
          "1351 工程 需 季节/劳力/物料/地方 首领 合作；稻作/税 …"
        ],
        "distortion_directions": [
          "王廷/寺院/地方 首领 上层 截留 稻谷/土地/税役 …"
        ],
        "conditions": [
          "ayutthaya_king_order_holds",
          "ayutthaya_commoner_order_holds"
        ],
        "if_no_action": "湄南河 下游 堤防/渠池/稻作 不 备；王权 中心/稻谷/…",
        "reversibility": "部分 可逆：停 工/改 址/减 役/协商；已 征 劳役/物料/…",
        "variants": [
          "1351 初兴：湄南河 堤防/渠池/稻作 工程"
        ],
        "cross_context_examples": [
          {
            "context": "1351 乌通 建都 阿瑜陀耶 初兴",
            "outcome": "王廷/属民/寺院 合作 修 堤防/渠池；稻作/税役 增；…",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Baker & Phongpaichit 2017"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-05"
          ],
          "era_bands": [
            "B3"
          ],
          "years": [
            1351
          ],
          "facts": [
            "ayutthaya_king_order_holds",
            "ayutthaya_commoner_order_holds"
          ],
          "note": "1351 当前；鼎盛/缅甸 战争/1767 后起/条件性。"
        },
        "program_refs": [
          "program.ayutthaya.uthong_dynasty_consolidation",
          "program.ayutthaya.port_trade_order"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "W6 入口 可提 执行 模板（未在行；勿与 在行 clause policyRef 同 id）。湄南河 …",
        "execution": {
          "executor": "actor.ayutthaya.uthong_king_court",
          "requires": [
            "fact.ayutthaya.uthong_1351",
            "fact.ayutthaya.river_rice"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_dan",
              "op": "add",
              "value": 8000,
              "unit": "担（稻谷，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "ayutthaya_commoner_resistance",
            "direction": "属民/村社/傣/泰/孟/高棉 抗役/逃匿/拖延；王廷/寺院/…",
            "flowFactor": 0.6,
            "consequence": {
              "who_orders": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_executes": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_bears": [
                "actor.ayutthaya.commoners_that"
              ],
              "harms": [
                "属民/村社 的 劳役/物料/稻谷 负担 加重"
              ],
              "text_concise": "湄南河 堤防/渠池 工程 遇 属民 抗役/逃匿：上层 …",
              "text_explicit": "1351 乌通 建都 阿瑜陀耶，王廷 主 持 湄南河 下游 堤防/…"
            }
          },
          "consequence": {
            "who_orders": [
              "actor.ayutthaya.uthong_king_court"
            ],
            "who_executes": [
              "actor.ayutthaya.uthong_king_court"
            ],
            "who_bears": [
              "actor.ayutthaya.commoners_that"
            ],
            "harms": [
              "属民/村社 的 劳役/物料/稻谷 负担"
            ],
            "text_concise": "王廷/乌通 建都 阿瑜陀耶，修 湄南河 堤防/渠池；…",
            "text_explicit": "1351 乌通（U Thong）建都 阿瑜陀耶，王廷/王族 与 上座部 僧团/…"
          }
        }
      },
      {
        "id": "policy.ayutthaya.sangha_patronage_custom",
        "domain": "religion",
        "name": "Phuttha sāsanā—上座部 王 庇护/出家/赐赠/寺院 供养 惯例（在行 模板）",
        "proposed_by": "actor.ayutthaya.uthong_king_court",
        "forum_requirements": [
          "venue.ayutthaya.palace_city"
        ],
        "vetoes": [
          "王廷/王族 减少/收回 赐赠/供养（寺院 资源 减少）"
        ],
        "executors": [
          "actor.ayutthaya.uthong_king_court",
          "actor.ayutthaya.sangha_officials",
          "actor.ayutthaya.commoners_that"
        ],
        "clauses": [
          "王/王族 向 寺院/僧团 赐赠 土地/稻谷/金/布/灯/香；…"
        ],
        "payments": {
          "who_pays": [
            "王/王族/地方 首领（土地/稻谷/金/布/灯/香 的 赐赠/供养）"
          ],
          "who_benefits": [
            "寺院/僧团/僧侣（供养/土地/稻谷/知识/影响）"
          ],
          "unaccounted": [
            "属民/村社/奴隶 的 布施/劳役 成本；地 方 信仰/高棉 …"
          ]
        },
        "delays": [
          "1351 上座部 庇护/出家/仪式 需 长期 传承/王族/地方 …"
        ],
        "distortion_directions": [
          "王廷/寺院 上层 控制 土地/供养/出家；地 方 信仰/…"
        ],
        "conditions": [
          "ayutthaya_buddhist_order_holds"
        ],
        "if_no_action": "王廷 失 寺院/僧团 仪式/祝福/知识/正统；属民 信众 …",
        "reversibility": "部分 可逆：减少/收回 赐赠/换 僧团/改 礼；已 给 土地/…",
        "variants": [
          "1351 上座部 王 庇护/出家/赐赠/供养 初兴"
        ],
        "cross_context_examples": [
          {
            "context": "1351 乌通 建都 阿瑜陀耶 初兴",
            "outcome": "王廷/王族 赐赠 寺院/僧团；寺院 以 佛法/仪式/祝福 …",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Baker & Phongpaichit 2017"
            ]
          }
        ],
        "effect_hooks": [
          "change_register"
        ],
        "applies_if": {
          "regions": [
            "OZ-05"
          ],
          "era_bands": [
            "B3"
          ],
          "years": [
            1351
          ],
          "facts": [
            "ayutthaya_buddhist_order_holds"
          ],
          "note": "1351 在行；后起 鼎盛/缅甸 战争/1767 后 变化。"
        },
        "program_refs": [
          "program.ayutthaya.uthong_dynasty_consolidation",
          "program.ayutthaya.port_trade_order"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "在行 模板（clause.ayutthaya.sangha_patronage 的 policyRef 指向 本 id）；不与 入口 T1 混。1351 上座部 庇护/…"
      }
    ],
    "policies": [
      {
        "id": "clause.ayutthaya.sangha_patronage",
        "clauseId": "clause.ayutthaya.sangha_patronage",
        "policyRef": "policy.ayutthaya.sangha_patronage_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1351,
        "proposedBy": "actor.ayutthaya.uthong_king_court",
        "forum": "venue.ayutthaya.palace_city",
        "executors": [
          "actor.ayutthaya.uthong_king_court",
          "actor.ayutthaya.sangha_officials",
          "actor.ayutthaya.commoners_that"
        ],
        "payments": {
          "who_pays": [
            "王/王族/地方 首领（土地/稻谷/金/布/灯/香 的 赐赠/供养）"
          ],
          "who_benefits": [
            "寺院/僧团/僧侣（供养/土地/稻谷/知识/影响）"
          ],
          "unaccounted": [
            "属民/村社/奴隶 的 布施/劳役 成本；地方 信仰/高棉 …"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1351 阿瑜陀耶 上座部 庇护/出家/赐赠/供养 惯例 在行；…"
          }
        ],
        "distortion_directions": [
          "王廷/寺院 上层 控制 土地/供养/出家；地 方 信仰/…"
        ],
        "program_refs": [
          "program.ayutthaya.uthong_dynasty_consolidation",
          "program.ayutthaya.port_trade_order"
        ],
        "evidence_refs": [
          "Baker & Phongpaichit 2017"
        ],
        "execution": {
          "executor": "actor.ayutthaya.sangha_officials",
          "requires": [
            "fact.ayutthaya.uthong_1351",
            "fact.ayutthaya.theravada"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_dan",
              "op": "add",
              "value": 5000,
              "unit": "担（稻谷，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "ayutthaya_commoner_resistance",
            "direction": "属民/村社 抗役/逃匿/不 布施；王廷/寺院/地方 首领 …",
            "flowFactor": 0.6,
            "consequence": {
              "who_orders": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_executes": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_bears": [
                "actor.ayutthaya.commoners_that"
              ],
              "harms": [
                "属民/村社 的 布施/税役/劳役 负担 加重"
              ],
              "text_concise": "上座部 庇护/赐赠 遇 属民 抗役/逃匿/不 布施：上层 …",
              "text_explicit": "1351 阿瑜陀耶 初兴，王/王族 依 惯例 向 寺院/僧团 赐赠 …"
            }
          },
          "consequence": {
            "who_orders": [
              "actor.ayutthaya.uthong_king_court"
            ],
            "who_executes": [
              "actor.ayutthaya.uthong_king_court"
            ],
            "who_bears": [
              "actor.ayutthaya.commoners_that"
            ],
            "harms": [
              "属民/村社 的 布施/税役/劳役 负担"
            ],
            "text_concise": "王/王族 向 寺院/僧团 赐赠 土地/稻谷/金/布/灯/香；…",
            "text_explicit": "1351 乌通 建都 阿瑜陀耶 初兴，王/王族/地方 首领 向 …"
          }
        },
        "notes": "in-force 条款（1351 阿瑜陀耶 上座部 庇护/出家/赐赠/供养 惯例）；engine …"
      }
    ],
    "obligations": [
      {
        "id": "obligation.ayutthaya.commoner_corvee",
        "obligationId": "obligation.ayutthaya.commoner_corvee",
        "instance": "relation.ayutthaya.commoner_corvee_patronage",
        "type": "王廷/寺院/地方 首领—属民/村社—稻谷/徭役/税/兵役（1351）",
        "terms": "属民/村社/傣/泰/孟/高棉/农户/工匠/奴隶 按 收获/…",
        "status": "active",
        "addedYear": 1351,
        "execution": {
          "executor": "actor.ayutthaya.uthong_king_court",
          "requires": [
            "fact.ayutthaya.uthong_1351",
            "fact.ayutthaya.river_rice"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_dan",
              "op": "add",
              "value": 6000,
              "unit": "担（稻谷，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "ayutthaya_commoner_resistance",
            "direction": "王廷/寺院/地方 首领 上层 加 征/截留；属民/村社/…",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_executes": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_bears": [
                "actor.ayutthaya.commoners_that"
              ],
              "harms": [
                "属民/村社 的 稻谷/税/徭役/兵役 负担 加重"
              ],
              "text_concise": "稻谷/税役 征收 遇 属民 抗役/逃匿：上层 加 征 截留；…",
              "text_explicit": "1351 阿瑜陀耶 初兴，王廷/寺院/地方 首领 依 惯例 向 …"
            }
          },
          "delinquency": {
            "defaultAfterYears": 2,
            "consequence": {
              "who_orders": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_executes": [
                "actor.ayutthaya.uthong_king_court"
              ],
              "who_bears": [
                "actor.ayutthaya.commoners_that"
              ],
              "harms": [
                "催 征/罚 役/扣押 稻谷/牲畜/土地/劳役 加倍"
              ],
              "text_concise": "稻谷/税役 拖欠：王廷/寺院/地方 首领 催 征/罚 役/…",
              "text_explicit": "1351 阿瑜陀耶 初兴，稻谷/税/徭役/兵役 拖欠 超过 …"
            }
          }
        },
        "notes": "W6 规则：属民/村社—王廷/寺院/地方 首领 的 稻谷/税/…"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.ayutthaya.commoner_burden",
        "who_orders": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "who_executes": [
          "actor.ayutthaya.uthong_king_court"
        ],
        "who_bears": [
          "actor.ayutthaya.commoners_that"
        ],
        "harms": [
          "稻谷/税/徭役/兵役/布施 负担 落 属民/村社/农户/…"
        ],
        "magnitude": {
          "basis": "1351 阿瑜陀耶 初兴；稻谷/税/徭役/人口 的 量级 无 统计；…"
        },
        "distribution": "按 阶层/族群/性别/地区/王—寺院—地方 首领—属民 …",
        "text_concise": "1351 阿瑜陀耶 初兴 的 成本 落 属民/傣/泰/孟/高棉/村社/…",
        "text_explicit": "1351 乌通（U Thong；传统/争议）建都 阿瑜陀耶，阿瑜陀耶 初兴；王/…",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "contestation": [
          "1351 人口/产量/税/役 量级 无 统计；估算/争议"
        ],
        "memory": {
          "narrative": "乌通 建都 阿瑜陀耶/阿瑜陀耶 初兴；上座部 庇护/…",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "王/王族/寺院/僧团/地方 首领 的 稻谷/税/徭役/…"
          ],
          "uncounted": [
            "属民/村社/农户/工匠/奴隶/妇女/儿童 的 劳役/布施/…"
          ]
        },
        "notes": "w6 outcome（H 型）；只改 叙述/程度；机制 同源；不写 固定 人数/税率/…"
      }
    ],
    "facts": [
      {
        "id": "fact.ayutthaya.uthong_1351",
        "region_id": "OZ-05",
        "domain": "1351 乌通 建都 阿瑜陀耶—阿瑜陀耶 初兴",
        "aspect": "organization",
        "statement": "1351 乌通（U Thong；传统/争议）建都 阿瑜陀耶；王廷—王族—奥帕拉/…",
        "evidence": "阿瑜陀耶 编年（后起）/考古/城址/外来 文献（后）/研究；1351 …",
        "carrier": [
          "乌通/王廷/王族/奥帕拉/军务/文书记"
        ],
        "constraint": "王权 初兴 受 王族/僧团/属民/商人/惯例 约束；…",
        "trend": {
          "direction": "improving",
          "evidence": "1351 阿瑜陀耶 初兴；后起 鼎盛/缅甸 战争/1767（条件性）。"
        },
        "valid_from": 1351,
        "valid_to": 1400,
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不写 绝对 独断/东方 专制/单一 泰族；建都 年代/…"
      },
      {
        "id": "fact.ayutthaya.river_rice",
        "region_id": "OZ-05",
        "domain": "湄南河 下游 稻作/水田/属民/村社",
        "aspect": "land",
        "statement": "1351 前后 湄南河 下游 稻作/水田/季风/洪水/渠池；属民 kha/phrai/suai/…",
        "evidence": "阿瑜陀耶 编年（后起）/法令（后起）/考古/研究；1351 数据 有限。",
        "carrier": [
          "属民/村社/地方 首领/农户/工匠/奴隶/妇女"
        ],
        "constraint": "受 季风/湄南河 洪水/旱涝/水利/战乱 影响；区域/…",
        "trend": {
          "direction": "stable",
          "evidence": "1351 前后 湄南河 下游 稻作/属民/村社 在行；后起 …"
        },
        "valid_from": 1351,
        "valid_to": 1400,
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不写 停滞/自给自足/水利决定论/螺丝钉/封建 …"
      },
      {
        "id": "fact.ayutthaya.theravada",
        "region_id": "OZ-05",
        "domain": "上座部 佛教 王权/僧团/寺院/仪式/正统",
        "aspect": "knowledge",
        "statement": "1351 前后 阿瑜陀耶 王廷 庇护 上座部 僧团/寺院；佛法/…",
        "evidence": "阿瑜陀耶 编年（后起）/寺院/碑铭/考古/研究；1351 直接 …",
        "carrier": [
          "上座部 僧团/僧侣/寺院"
        ],
        "constraint": "非 统一 教会；与 高棉 婆罗门/地方 信仰/民间 信仰 …",
        "trend": {
          "direction": "stable",
          "evidence": "1351 上座部 王权 初兴；后起 僧团/寺院 网络 更 盛（条件性）。"
        },
        "valid_from": 1351,
        "valid_to": 1400,
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不写 单一 国教 铁板/统一 教会/僧侣 纯寄生；地方 …"
      },
      {
        "id": "fact.ayutthaya.port_trade",
        "region_id": "OZ-05",
        "domain": "阿瑜陀耶 港市—华人/马来/印度/阿拉伯/波斯 …",
        "aspect": "organization",
        "statement": "1351 前后 阿瑜陀耶 湄南河 港市 初兴/有限；华人/马来/…",
        "evidence": "阿瑜陀耶 编年（后起）/考古（陶瓷/钱币/港 口）/外来 …",
        "carrier": [
          "华人/马来/印度/阿拉伯/波斯 商人/船主/使节"
        ],
        "constraint": "受 季风/海盗/战争/关税/王廷 控制/港口 条件 影响；1351 …",
        "trend": {
          "direction": "improving",
          "evidence": "1351 初兴；后起 鼎盛；葡 1511/荷/法/英 后起（条件性）。"
        },
        "valid_from": 1351,
        "valid_to": 1400,
        "sources": [
          "Baker & Phongpaichit 2017"
        ],
        "notes": "不写 自由 港/自由 市场/资本主义/外来 主导/单一 …"
      }
    ],
    "registers": [
      {
        "region": "OZ-05",
        "register": "rice_dan",
        "value": 200000,
        "unit": "担（稻谷，估算/模拟；W9 校准口径）",
        "year": 1351,
        "note": "1351 阿瑜陀耶/湄南河 下游 稻谷（担；估算/模拟；W9 校准口径）；非 …"
      },
      {
        "region": "OZ-05",
        "register": "trade_goods_units",
        "value": 12000,
        "unit": "件（贸易品：香料/锡/苏木/陶瓷，估算/模拟；W9 校准口径）",
        "year": 1351,
        "note": "1351 阿瑜陀耶 港市 贸易品（香料/锡/苏木/陶瓷；件；估算/…"
      }
    ],
    "flows": [
      {
        "id": "flow.ayutthaya.rice_harvest",
        "region": "OZ-05",
        "register": "rice_dan",
        "op": "add",
        "value": 6000,
        "unit": "担（稻谷，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.ayutthaya.river_rice"
        ],
        "startYear": 1351,
        "endYear": 1450,
        "note": "1351—1450 湄南河 下游 稻作/属民/村社 产出（担；估算/模拟；…"
      }
    ],
    "events": [
      {
        "id": "event.ayutthaya.uthong_founds_capital_1351",
        "name": "乌通王 建都 阿瑜陀耶—安置 属民/招徕 商民",
        "summary": "1351 乌通（U Thong；传统/争议）在 湄南河 洲 建都 阿瑜陀耶：安置 …",
        "trigger": {
          "appears_if": [
            "ayutthaya_king_order_holds"
          ],
          "windowYears": 1,
          "once": true,
          "severity": "minor",
          "ignorable": true
        },
        "options": [
          {
            "id": "settle_capital_and_trade",
            "label": "定都 阿瑜陀耶，安置 属民 并 招徕 商民",
            "text": "王廷 在 湄南河 洲 定都，安置 属民/属民 首领，招徕 …",
            "executor": "actor.ayutthaya.uthong_king_court",
            "effects": [
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-05",
                  "register": "trade_goods_units",
                  "op": "add",
                  "value": 300,
                  "unit": "件（贸易品：香料/锡/苏木/陶瓷，估算/模拟；W9 校准口径）"
                }
              }
            ],
            "H": {
              "who_orders": "王/王廷（乌通）",
              "who_executes": "王廷/奥帕拉/港官/地方 首领",
              "who_bears": [
                "属民/傣/泰/孟/高棉/村社/农户"
              ],
              "harms": [
                "属民 徭役/稻谷 负担"
              ],
              "text_concise": "乌通 定都 阿瑜陀耶，安置 属民、招徕 商民；港市 …",
              "text_explicit": "1351 乌通（U Thong）定都 阿瑜陀耶，安置 属民/傣/泰/孟/高棉 与 …",
              "mechanism_effects": [
                "change_register"
              ],
              "evidence_refs": [
                "Baker & Phongpaichit 2017"
              ]
            }
          },
          {
            "id": "rely_on_old_base",
            "label": "先 依 素攀/华富里 旧 基地，缓 迁 新都",
            "text": "乌通 暂留 素攀/华富里，不 立即 迁 阿瑜陀耶；王廷 …",
            "effects": [
              {
                "hook": "set_flag",
                "params": {
                  "key": "ayutthaya.event.capital_delayed",
                  "value": true
                }
              }
            ]
          }
        ],
        "defaultOutcome": {
          "effects": [
            {
              "hook": "set_flag",
              "params": {
                "key": "ayutthaya.event.capital_ignored",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "王/王廷",
            "who_executes": "王廷/地方 首领",
            "who_bears": [
              "属民/村社/农户"
            ],
            "harms": [
              "建都 延 宕，港市 贸易 与 王权 中心 建设 迟 缓"
            ],
            "text_concise": "乌通 建都 阿瑜陀耶 未 及 时 决断；港市 贸易/王权 …",
            "text_explicit": "1351 乌通 未 及 时 定都 阿瑜陀耶，仍 依 素攀/华富里 旧 …",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Baker & Phongpaichit 2017"
            ]
          }
        },
        "evidence_refs": [
          "Baker & Phongpaichit 2017"
        ]
      }
    ],
    "conditions": {
      "ayutthaya_king_order_holds": true,
      "ayutthaya_commoner_order_holds": true,
      "ayutthaya_buddhist_order_holds": true,
      "ayutthaya_trade_order_holds": true,
      "ayutthaya_commoner_resistance": false,
      "ayutthaya_burmese_wars_conditions": false,
      "ayutthaya_khmer_conditions": false,
      "ayutthaya_chakri_conditions": false,
      "ayutthaya_dynastic_crisis": false
    }
  }
};
export { SEAT_PACK };
export default SEAT_PACK;
