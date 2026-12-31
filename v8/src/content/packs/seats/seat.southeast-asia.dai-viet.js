// W6 席位包（精简版：保留全部字段/对象/引用/规则与 events/nodes；描述性数组项按 2 项、长串按 20 汉字上限压缩。数值为估算/模拟，W9 校准口径。）
const SEAT_PACK = {
  "seat": {
    "id": "seat.southeast-asia.dai-viet",
    "dossier_ref": "dossier.southeast-asia.dai-viet",
    "area_era_ref": "OZ-05-B3",
    "start_year": 1010,
    "entry_year": 1010,
    "entry_period": "E4",
    "arena": {
      "forums": [
        "李公蕴/李朝 王廷—王族—僧侣顾问—儒臣（初起）…"
      ],
      "vetoes": [
        "王廷/王族/僧侣顾问/儒臣（受 王族/乡豪/村社/僧团/…"
      ]
    },
    "ruling_coalition": [
      "李公蕴（李太祖，1009—1028）—李朝 王族/王廷/僧侣顾问/儒臣（初起）"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.daiviet.thang_long_order"
    ],
    "initial_current_refs": [
      "current.daiviet.li_dynasty_order",
      "current.daiviet.village_xa_order",
      "current.daiviet.buddhist_learning_network"
    ],
    "in_force_policies": [
      "clause.daiviet.buddhist_patronage"
    ],
    "actor_refs": [
      "actor.daiviet.li_court",
      "actor.daiviet.buddhist_sangha_scholars",
      "actor.daiviet.village_xa_hao",
      "actor.daiviet.merchants_envoys"
    ],
    "entry_card": {
      "who_rules": "1010 李公蕴（李太祖，1009—1028）在位；王廷/王族/僧侣顾问/儒臣 共 …",
      "promise": "王 以 迁都/祭仪/佛教 庇护/保护/赐赠/免役 换取 …",
      "who_waits_for_failure": "村社/农户/工匠/奴婢/妇女；乡豪/地方首领；僧团/…",
      "debts": [
        "王廷 对 佛寺/僧团/王族/军队/臣僚 的 赐赠/供养/…"
      ],
      "bottlenecks": [
        "红河三角洲 季风/泛滥/涝旱/水利 不稳",
        "王权初兴依赖僧团/乡豪/村社合作与王族继承稳定"
      ],
      "undercurrents": [
        "迁都 升龙 与 王权 中心 建设（1010；传统/争议）"
      ],
      "paths": [
        "王—僧团—佛寺—乡豪—村社：以 迁都/佛教 庇护/赐赠/…"
      ],
      "regions": [
        "OZ-05（OZ-05-SR-05-02；红河三角洲—升龙/华闾/大罗）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1010—约1050（李公蕴—李朝 初兴；1070+ 文庙/科举/宋越战争/陈朝 后起）",
    "visibility": "public",
    "composite_note": "以 1010 李公蕴 迁都 升龙 前后 的 越南 编年（后起）与 …",
    "evidence": [
      {
        "id": "ev.daiviet.seat.1010",
        "statement": "1010 李公蕴 迁都 大罗/升龙（传统/有争议）；国号 大瞿越；…",
        "evidence_status": "debated",
        "source_refs": [
          "Taylor 1983",
          "Taylor 2013",
          "Lieberman 2003",
          "Kiernan 2017"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.daiviet.1010",
        "note": "李公蕴 迁都 升龙 年代/地名/仪式/传统（编年 后起）…"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1010 李公蕴 迁都/王—僧团—乡豪—村社 主线 可据 越南 …",
      "attested_part": "越南 编年（后起：大越史记全书 等）/佛寺 遗址/考古/…",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产量/税 额"
    },
    "source_confidence": "contested",
    "notes": "W6 主名单席位（v8-writer-west-south）。1010 李公蕴 迁都 升龙/李朝 初兴；1070+ 文庙/…"
  },
  "dossier": {
    "id": "dossier.southeast-asia.dai-viet",
    "names": {
      "endonym": "Đại Cồ Việt（大瞿越，1010 时 国号；1054 后 改 大越）；本席 用 大越 通称",
      "exonyms": [
        "大越"
      ],
      "period": "1010—约1050（本席当前；李朝 初兴）；1070+ 后起"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1010 迁都/王—僧团—乡豪—村社 主线 可据 编年（后起）/考古/…",
      "attested_part": "越南 编年（后起）/佛寺/考古/村社 研究/后起 铭文",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产量/税额"
    },
    "real_name_status": "debated",
    "composite_provenance": "据证：越南 编年（后起：大越史记全书 等）/佛寺/考古/…",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用虚构人物；李公蕴/万行/迁都 年代/仪式 …",
    "region_refs": [
      "OZ-05"
    ],
    "production_facts": [
      "fact.daiviet.li_1010",
      "fact.daiviet.red_river_rice",
      "fact.daiviet.buddhism",
      "fact.daiviet.song_champa_trade"
    ],
    "relation_instances": [
      "relation.daiviet.village_tax_corvee",
      "relation.daiviet.buddhist_land_patronage",
      "relation.daiviet.tribute_trade_song_champa"
    ],
    "tradition_refs": [
      "tradition.daiviet.buddhism",
      "tradition.daiviet.confucian_exam",
      "tradition.daiviet.village_custom"
    ],
    "actor_refs": [
      "actor.daiviet.li_court",
      "actor.daiviet.buddhist_sangha_scholars",
      "actor.daiviet.village_xa_hao",
      "actor.daiviet.merchants_envoys"
    ],
    "institution_refs": [
      "institution.daiviet.thang_long_court",
      "institution.daiviet.village_xa"
    ],
    "internal_differences": [
      "王廷/王族/僧侣顾问/儒臣 与 乡豪/村社/僧团 权力 …",
      "地区/阶层差异：红河三角洲核心与中南部边地、乡豪/农户/奴婢分化"
    ],
    "conflicts": [
      "王廷/王族 vs 乡豪/村社（税役/土地/自治）"
    ],
    "external_links": [
      "宋（中国；朝贡/贸易/使节；战争 后起 1075—1077）"
    ],
    "succession_graph": [
      {
        "from": "前黎朝/黎桓（980—1009）/华闾",
        "to": "seat.southeast-asia.dai-viet",
        "type": "李公蕴 即位/迁都 升龙",
        "year": 1010,
        "note": "1009 李公蕴 即位；1010 迁都 大罗/升龙（传统/争议）"
      }
    ],
    "seat_refs": [
      "seat.southeast-asia.dai-viet"
    ],
    "currents_by_era": [
      {
        "era": "B3",
        "year_start": 1010,
        "year_end": 1050,
        "current_ref": "current.daiviet.li_dynasty_order",
        "note": "李朝 初兴/迁都 升龙/王—僧团 秩序 入口 active"
      },
      {
        "era": "B3",
        "year_start": 1010,
        "year_end": 1050,
        "current_ref": "current.daiviet.village_xa_order",
        "note": "村社 xã/乡豪 入口 active"
      },
      {
        "era": "B3",
        "year_start": 1010,
        "year_end": 1050,
        "current_ref": "current.daiviet.buddhist_learning_network",
        "note": "佛教/僧团/佛寺 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Keith Weller Taylor, The Birth of Vietnam (University of California Press, 1983)",
        "note": "越南 早期 历史/红河三角洲/村社/李朝 前史；早期 …"
      },
      {
        "label": "Keith Weller Taylor, A History of the Vietnamese (Cambridge University Press, 2013)",
        "note": "越南 通史/李朝 初兴/迁都 升龙/村社/科举/陈朝/…"
      },
      {
        "label": "Victor Lieberman, Strange Parallels: Southeast Asia in Global Context, c. 800–1830, Vol. 1 (Cambridge University Press, 2003)",
        "note": "大越/红河三角洲/行政/村社/上座部 对比；反 “停滞/…"
      }
    ],
    "evidence": [
      {
        "id": "ev.daiviet.dossier.1010",
        "statement": "1010 李公蕴 迁都 大罗/升龙；国号 大瞿越；李朝 初兴；…",
        "evidence_status": "debated",
        "source_refs": [
          "Taylor 2013",
          "Lieberman 2003",
          "Kiernan 2017"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.daiviet.1010",
        "note": "李公蕴 迁都 升龙 年代/地名/仪式（编年 后起）有 …"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "越南 王廷 编年 史家（后起：大越史记全书 等）/儒臣",
        "perspective": "李朝 王权/迁都/科举/正 统/华夷 叙事",
        "note": "编年 后起；需 与 考古/佛寺/村社 对读。"
      },
      {
        "who": "佛寺/僧团 传统/碑 铭（后起）",
        "perspective": "佛教 庇护/度僧/寺 产/万行 等 僧侣 叙事",
        "note": "后起/宗教 视角；需 批判。"
      },
      {
        "who": "红河三角洲 村社/乡豪/农户/工匠/奴婢/妇女",
        "perspective": "其 稻作/税/徭役/兵役/家庭/信仰/迁徙/抵抗",
        "note": "多 经 编年/村社 规约/考古 间 接 见；本包 composite 标注。"
      },
      {
        "who": "宋/占城/海商（外来 文献 后起）",
        "perspective": "朝贡/使节/贸易/战争",
        "note": "多 后起/外来；需 与 越南 史料/考古 对读。"
      }
    ],
    "silences": [
      {
        "who": "村社/农户/工匠/奴婢/无地者/边民",
        "what": "其 稻谷/税/徭役/兵役/家庭/迁徙/抵抗",
        "why": "编年/碑铭 多 由 王廷/僧团/上层 书写；村社 下层 …",
        "evidence_status": "inferred",
        "recorded_by": [
          "越南 编年（后起）/村社 规约/考古",
          "现代社会史/东南亚 史"
        ],
        "perspective": "不能把 村社/农户/奴婢 当 同质/被动/“停滞/专制 …"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包以 …",
    "counterfactual_marks": [
      "若 1010 李公蕴 未 迁都 升龙，王权 中心/红河三角洲 …"
    ],
    "must_not_collapse": [
      "不能把 1010 写成 1070 文庙/1075—1076 科举/1075—1077 宋越战争/陈朝 1225/黎朝 1428/郑阮/…"
    ],
    "key_debates": [
      "李公蕴 迁都 升龙 年代/地名/仪式"
    ],
    "sensitivity_notes": [
      "村社/农户/工匠/奴婢：不美化/不自然化/不写“停滞/…"
    ],
    "avoid_list": [
      "1070 文庙/1075—1076 科举/1075—1077 宋越战争/占城 战争/陈朝 1225/黎朝 1428/郑阮/…"
    ],
    "notes": "W6 主名单试点；只覆盖 entry_year 1010；1070+ 文庙/科举/宋越战争/陈朝/…"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.daiviet.li_court",
        "name": "李公蕴（李太祖）—李朝 王族/王廷/僧侣顾问/儒臣（初起）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.daiviet.village_tax_corvee",
            "relation.daiviet.buddhist_land_patronage",
            "relation.daiviet.tribute_trade_song_champa"
          ],
          "identity": "李公蕴（李太祖，1009—1028）/王廷/王族/僧侣顾问/儒臣；1010 迁都 …",
          "org": "王廷/王族/佛寺 顾问 网络（李朝 初兴）"
        },
        "resources": [
          "王权/军队/战象/王都（升龙）/王族 网络"
        ],
        "organization": {
          "type": "王廷/王族—僧团—乡豪 网络",
          "reach": "红河三角洲/升龙—华闾/大罗；李朝 初兴；中/南部 …",
          "note": "非 现代 官僚 国家/非 绝对 独断；依赖 僧团/乡豪/…"
        },
        "channels": [
          "王廷/王令/封爵/赐赠/祭仪"
        ],
        "exit_options": [
          "被 废/被 弑/流亡（王族/权臣 政变，后起）"
        ],
        "venues": [
          "venue.daiviet.thang_long_citadel",
          "venue.daiviet.buddhist_pagoda"
        ],
        "demands": [
          "王族/僧团 的 祭仪/知识/正当性"
        ],
        "red_lines": [
          "僧团 公开 拒绝 祭仪/庇护/祝福"
        ],
        "posture": "以 迁都 升龙/佛教 庇护/王族/乡豪 合作/赐赠/祭仪 …",
        "alliances": [
          "actor.daiviet.buddhist_sangha_scholars"
        ],
        "rivals": [
          "王族 内部 竞争者/王子/权臣"
        ],
        "evidence": [
          {
            "id": "ev.actor.daiviet.li.1",
            "statement": "1010 李公蕴 迁都 升龙；李朝 初兴；王廷—僧团/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 2013",
              "Lieberman 2003",
              "Kiernan 2017"
            ]
          }
        ],
        "notes": "不作“东方 专制/绝对 独断/中国 复制”；王 受 僧团/…"
      },
      {
        "id": "actor.daiviet.buddhist_sangha_scholars",
        "name": "佛寺/僧团—僧侣顾问（万行 等？传统/争议）—祭仪/知识/…",
        "archetype": "idea_knowledge_actor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.daiviet.buddhist_land_patronage"
          ],
          "identity": "佛寺/僧团/僧侣顾问/佛学/祭仪/知识/度僧/庇护；…",
          "org": "佛寺/僧团/僧侣 网络（非 统一 教阶）"
        },
        "resources": [
          "佛寺/土地/赐赠/供养/免税（部分）/稻谷"
        ],
        "organization": {
          "type": "佛寺/僧团/僧侣 网络",
          "reach": "升龙/红河三角洲/佛寺 网络；李朝 初兴；区域/派系 …",
          "note": "非 统一 教阶；与 王廷/乡豪/村社 互赖；儒教/…"
        },
        "channels": [
          "佛寺/祭仪/度僧/受戒/祈雨/节庆"
        ],
        "exit_options": [
          "失去 王廷/乡豪 供养/庇护"
        ],
        "venues": [
          "venue.daiviet.buddhist_pagoda",
          "venue.daiviet.thang_long_citadel"
        ],
        "demands": [
          "王廷/王族 的 供养/赐赠/度僧/免税/土地"
        ],
        "red_lines": [
          "王廷 削 佛寺/僧团 供养/赐赠/度僧"
        ],
        "posture": "以 佛法/祭仪/知识/僧侣 威信 为 李朝 王权 提供 …",
        "alliances": [
          "actor.daiviet.li_court（王 庇护/供养）"
        ],
        "rivals": [
          "儒臣/儒教/科举（后起/竞争 知识/官位）"
        ],
        "evidence": [
          {
            "id": "ev.actor.daiviet.sangha.1",
            "statement": "1010 前后 李朝 庇护 佛寺/僧团；僧侣 顾问/祭仪/知识/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 1983",
              "Taylor 2013",
              "Kiernan 2017"
            ]
          }
        ],
        "notes": "不写“佛教=国家 铁板/僧侣=寄生/统一 教会”；内部/…"
      },
      {
        "id": "actor.daiviet.village_xa_hao",
        "name": "村社（xã）/乡豪（xã quan）/农户—工匠—奴婢—妇女",
        "archetype": "producer",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.daiviet.village_tax_corvee",
            "relation.daiviet.buddhist_land_patronage"
          ],
          "identity": "村社 xã/乡豪 xã quan/农户/工匠/奴婢/妇女；红河三角洲 稻作/…",
          "org": "村社/乡豪/家庭/家长 网络"
        },
        "resources": [
          "红河三角洲 稻作/水田/渠/池/季风/雨 水"
        ],
        "organization": {
          "type": "村社/乡豪/家庭/家长 网络",
          "reach": "红河三角洲 村社；受 王廷/佛寺/乡豪 多重 约束；…",
          "note": "非同质/被动；乡豪/农户/工匠/奴婢/妇女 分化；村社 …"
        },
        "channels": [
          "村社/乡豪/长老/乡约"
        ],
        "exit_options": [
          "迁徙/开垦/逃匿/逃役"
        ],
        "venues": [
          "venue.daiviet.buddhist_pagoda",
          "venue.daiviet.thang_long_citadel"
        ],
        "demands": [
          "土地/水/稻作/种子/耕牛/季风 调 顺"
        ],
        "red_lines": [
          "土地/水/稻谷/口粮 被 夺/歉收/饥荒"
        ],
        "posture": "以 稻谷/徭役/兵役/税/布施 支撑 王廷/佛寺/乡豪 …",
        "alliances": [
          "actor.daiviet.li_court（部分/保护/税）"
        ],
        "rivals": [
          "王廷/王族/僧团（税/徭役/兵役/布施）"
        ],
        "evidence": [
          {
            "id": "ev.actor.daiviet.xa.1",
            "statement": "1010 前后 红河三角洲 村社 xã/乡豪 xã quan/农户/工匠/奴婢/妇女；…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 1983",
              "Lieberman 2003",
              "Taylor 2013"
            ]
          }
        ],
        "notes": "不作“自给自足/停滞/无 主体/螺丝钉”；村社 分化/…"
      },
      {
        "id": "actor.daiviet.merchants_envoys",
        "name": "宋/占城/海商—使节/商人/船主（朝贡/贸易；后起/条件性）",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.daiviet.tribute_trade_song_champa",
            "relation.daiviet.village_tax_corvee"
          ],
          "identity": "宋 使节/商人/海商；占城 使节/商人/边 地 首领；朝贡/…",
          "org": "朝贡/海贸/使节 网络（后起/条件性）"
        },
        "resources": [
          "宋/占城 朝贡/贸易/使节 渠道/海船/货物（绢/瓷/香/…"
        ],
        "organization": {
          "type": "朝贡/海贸/使节 网络",
          "reach": "升龙/红河三角洲 港 口—宋/占城/东南亚；1010 初兴/区域 …",
          "note": "非 现代 贸易 公司/自由 市场；受 朝贡 礼仪/王廷 …"
        },
        "channels": [
          "朝贡/使节/回赐/礼仪"
        ],
        "exit_options": [
          "转向 其他 港 口/市场（占城/东南 亚/宋）"
        ],
        "venues": [
          "venue.daiviet.thang_long_citadel",
          "venue.daiviet.buddhist_pagoda"
        ],
        "demands": [
          "贸易/朝贡/港 口/关税 稳定/保护"
        ],
        "red_lines": [
          "王廷 关闭 港 口/过高 关税/没收 货物"
        ],
        "posture": "以 朝贡/贸易/使节/海 路 连接 大越—宋—占城—东南 亚；…",
        "alliances": [
          "actor.daiviet.li_court（王廷 许可/朝贡/贸易）"
        ],
        "rivals": [
          "竞争 港 口/商人/使节（宋/占城/东南亚）"
        ],
        "evidence": [
          {
            "id": "ev.actor.daiviet.merchant.1",
            "statement": "1010 前后 大越—宋—占城 朝贡/贸易/使节 初兴/受限；海商/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 2013",
              "Kelley 2005",
              "Lieberman 2003"
            ]
          }
        ],
        "notes": "不写“自由 市场/资本主义/外来 主导/越南 无 海贸”；1010 …"
      }
    ],
    "relations": [
      {
        "id": "relation.daiviet.village_tax_corvee",
        "region_id": "OZ-05",
        "sector": "王廷/佛寺/乡豪—村社/农户—稻谷/税/徭役/兵役（1010）",
        "type": "王廷/佛寺/乡豪—村社—稻谷/劳役—税/役",
        "fields": {
          "possession_control": "土地多由村社/家庭使用；王廷/佛寺/…",
          "labor_coercion_consent": "徭役/兵役与村社/乡豪义务混合；非纯强制；奴婢/…",
          "surplus_extraction": "稻谷/劳力从村社/农户流向王廷/佛寺/乡豪；税/…",
          "exchange_credit_redistribution": "佛寺/王廷再分配/赐赠/救济部分；村社互惠/…",
          "membership_exit": "村社成员/农户迁徙/逃匿/逃役/依附佛寺/强者；…",
          "legitimation_opposition": "王权/佛教/祭仪/乡约正当化；抗役/抗税/逃匿/…"
        },
        "terms": [
          "王廷：保护/秩序/祭仪/部分水利；稻谷/徭役/兵役/税"
        ],
        "predominance": {
          "status": "结构性/区域差异（红河三角洲；1010 李朝 初兴）",
          "basis": "越南编年（后起）/佛寺碑铭/考古/村社研究；1010 …"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "rice_thach",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.daiviet.red_river_rice"
          ],
          "note": "模拟：税/租/布施约占稻谷产出一成五（估算；W9 校准口径）；…"
        },
        "coexistence": "与佛寺赐赠/供养、乡豪自治、朝贡/贸易并行；…",
        "reversal_paths": [
          "税/役过重/歉收→抗役/抗税/逃匿/迁徙"
        ],
        "recent_changes": [
          "1010 迁都升龙→王廷中心/建设/征调"
        ],
        "sources": [
          "Taylor 1983"
        ],
        "notes": "不作“亚细亚专制/水利决定论/自给自足停滞”；…"
      },
      {
        "id": "relation.daiviet.buddhist_land_patronage",
        "region_id": "OZ-05",
        "sector": "王廷/王族/乡豪—佛寺/僧团—土地/稻谷/赐赠/祭仪/知识（1010）",
        "type": "王廷/乡豪—佛寺/僧团—赐赠/供养—祭仪/知识/正当性",
        "fields": {
          "possession_control": "王廷/王族/乡豪赐赠土地/稻谷/奴仆给佛寺；…",
          "labor_coercion_consent": "供养/布施/劳役与信仰/互惠混合；非纯强制；…",
          "surplus_extraction": "稻谷/劳力/金/丝绸/灯从王廷/村社/乡豪流向佛寺/…",
          "exchange_credit_redistribution": "佛寺再分配祭品/食物/救济/学校（后起）部分；知识/…",
          "membership_exit": "僧侣/佛寺可转向其他佛寺/王廷；…",
          "legitimation_opposition": "佛法/祭仪/僧侣威信/王权正当化；王廷/…"
        },
        "terms": [
          "王廷/王族：赐赠/土地/度僧/供养/保护；佛法/祭仪/…"
        ],
        "predominance": {
          "status": "结构性/重要（李朝 初兴 佛教主导；后起儒教/…",
          "basis": "越南编年（后起）/佛寺碑铭/考古/研究；1010 直接证据有限"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "rice_thach",
          "rates": {
            "extraction": 0.1,
            "incentive": 0.8,
            "coercion": 0.05
          },
          "requires": [
            "fact.daiviet.buddhism"
          ],
          "note": "模拟：赐赠/供养/布施约占稻谷产出一成（估算；…"
        },
        "coexistence": "与王廷税役、乡豪自治、村社信仰并存；…",
        "reversal_paths": [
          "王廷/王族减少赐赠→佛寺/僧团资源减少/不满"
        ],
        "recent_changes": [
          "1010 迁都升龙→王廷/佛寺建设/供养"
        ],
        "sources": [
          "Taylor 1983"
        ],
        "notes": "不作“佛教=国家铁板/僧侣=寄生/统一教会”；与王廷/…"
      },
      {
        "id": "relation.daiviet.tribute_trade_song_champa",
        "region_id": "OZ-05",
        "sector": "王廷—宋/占城/海商—朝贡/贸易/使节/战争（1010 初兴；后起）",
        "type": "王廷—宋/占城—朝贡/贸易—使节/礼仪/战争",
        "fields": {
          "possession_control": "王廷主张港/关税/朝贡礼仪；海商/船主持有货物/…",
          "labor_coercion_consent": "朝贡/贸易/使节与王廷/海商合作/契约混合；…",
          "surplus_extraction": "贡品/回赐/关税/贸易利润从海商/王廷/…",
          "exchange_credit_redistribution": "朝贡回赐/贸易/信用/使节网络；再分配向上层/…",
          "membership_exit": "海商/使节可转向其他港口/市场；王廷可关闭/…",
          "legitimation_opposition": "王廷以朝贡/使节/正统/佛教正当化；宋/占城/…"
        },
        "terms": [
          "王廷：朝贡/使节/礼品/回赐/贸易许可；宋/占城承认/…"
        ],
        "predominance": {
          "status": "结构性/区域差异（1010 初兴/有限；后起更盛）",
          "basis": "越南编年（后起）/宋史（后起）/占城铭文/考古/…"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "silk_pieces",
          "rates": {
            "extraction": 0.08,
            "incentive": 0.7,
            "coercion": 0.05
          },
          "requires": [
            "fact.daiviet.song_champa_trade"
          ],
          "note": "模拟：朝贡/贸易/…"
        },
        "coexistence": "与村社/佛寺关系并行；朝贡/贸易与战争/…",
        "reversal_paths": [
          "宋越冲突/占城战争→朝贡/贸易中断/战争（后起）"
        ],
        "recent_changes": [
          "1010 初兴/朝贡/贸易有限"
        ],
        "sources": [
          "Taylor 2013"
        ],
        "notes": "不写“自由市场/资本主义/外来主导/越南无海贸”；1010 …"
      }
    ],
    "institutions": [
      {
        "id": "institution.daiviet.thang_long_court",
        "type": "李朝 王廷/王族/僧侣顾问—迁都/祭仪/诏令/赐赠（1010 初兴）",
        "carrier": "李公蕴/王族/王廷/僧侣顾问/儒臣（初起）",
        "rules": [
          "王/王族/王廷以诏令/封爵/赐赠/祭仪/审判治理；…"
        ],
        "resources": [
          "王权/军队/官署/王都"
        ],
        "venue_refs": [
          "venue.daiviet.thang_long_citadel"
        ],
        "creation_conditions": [
          "daiviet_li_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.daiviet.court.1",
            "statement": "1010 李公蕴迁都升龙；王廷—王族—僧团/僧侣顾问—乡豪；…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 2013",
              "Lieberman 2003",
              "Kiernan 2017"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "王族/权臣/僧团控制王廷/迁都/赐赠",
              "who_benefits": "王/王族/权臣/被青睐僧团",
              "who_bears": "乡豪/村社/农户/奴婢/边缘僧团",
              "evidence": "越南编年（后起）/碑铭",
              "consequence": "王权集中/赐赠偏向/村社负担"
            }
          ],
          "co_optation": [
            {
              "trigger": "王廷以佛寺/乡豪/赐赠/封爵吸纳精英",
              "who_benefits": "王廷/僧团/乡豪上层",
              "who_bears": "村社/农户/奴婢/低阶层",
              "evidence": "编年/碑铭/考古",
              "consequence": "佛教/乡豪合作；村社/下层负担"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后起儒教/科举1070+；陈朝1225",
              "who_benefits": "儒臣/陈朝/新精英",
              "who_bears": "旧王族/僧团/乡豪部分",
              "evidence": "后起编年/文庙/科举记录",
              "consequence": "王廷/文官结构变化；佛教影响相对下降（后起）"
            }
          ],
          "corruption": [
            {
              "trigger": "王族内斗/权臣篡位/佛寺腐败/税役过重",
              "who_benefits": "权臣/豪强/腐败僧官",
              "who_bears": "村社/农户/奴婢/王廷",
              "evidence": "后起编年/研究",
              "consequence": "王权衰弱/民变/陈朝取代（后起）"
            }
          ]
        },
        "notes": "不写“东方专制/绝对独断/中国复制”；王受僧团/…"
      },
      {
        "id": "institution.daiviet.village_xa",
        "type": "村社（xã）/乡豪（xã quan）自治—税役/稻作/祭仪（1010）",
        "carrier": "村社/乡豪/长老/家庭/农户/工匠/奴婢",
        "rules": [
          "村社xã/乡豪xã quan管理土地/水/村社秩序/税役中介/祭仪；…"
        ],
        "resources": [
          "土地/水/稻作/公地"
        ],
        "venue_refs": [
          "venue.daiviet.buddhist_pagoda"
        ],
        "creation_conditions": [
          "daiviet_village_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.daiviet.xa.1",
            "statement": "1010 前后红河三角洲村社xã/乡豪xã quan；稻作/税/徭役/兵役/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 1983",
              "Lieberman 2003",
              "Taylor 2013"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "乡豪上层/王廷/佛寺控制村社/税役/土地",
              "who_benefits": "乡豪上层/王廷/佛寺",
              "who_bears": "农户/工匠/奴婢/妇女/低阶层",
              "evidence": "村社规约（后起）/编年/研究",
              "consequence": "税役负担转嫁/村社分化"
            }
          ],
          "co_optation": [
            {
              "trigger": "王廷/佛寺以封爵/赐赠/祭仪吸纳乡豪/村社精英",
              "who_benefits": "王廷/佛寺/乡豪上层",
              "who_bears": "农户/工匠/奴婢",
              "evidence": "编年/碑铭",
              "consequence": "乡豪与王廷/佛寺合作；下层参与更少"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后起儒教/科举/陈朝/黎朝",
              "who_benefits": "文官/新精英/王廷",
              "who_bears": "乡豪/旧村社精英",
              "evidence": "后起编年/村社规约",
              "consequence": "村社/乡豪角色变化（后起）"
            }
          ],
          "corruption": [
            {
              "trigger": "税役过重/歉收/乡豪贪暴/王廷索取",
              "who_benefits": "强者/贪暴乡豪/债主",
              "who_bears": "农户/工匠/奴婢/妇女",
              "evidence": "后起编年/研究",
              "consequence": "抗役/逃匿/民变/村社破产（条件性）"
            }
          ]
        },
        "notes": "不写“村社=民主小共和国/完全自治/…"
      }
    ],
    "venues": [
      {
        "id": "venue.daiviet.thang_long_citadel",
        "name": "升龙（大罗/Thăng Long）宫城/王廷/朝议—迁都/祭仪/赐赠（1010 初兴）",
        "who_enters": [
          "王/李公蕴/王族/王廷官员/僧侣顾问/儒臣（初起）"
        ],
        "procedure": [
          "王廷/朝议/诏令/封爵/赐赠"
        ],
        "veto_points": [
          "王族内斗/权臣篡位/被弑"
        ],
        "scope": "升龙/红河三角洲；李朝初兴；中/南部有限；…",
        "records_leakage": {
          "records": "越南编年（后起）/碑铭/考古/宫城遗址/研究",
          "leakage": "多由王廷/僧团/上层书写；村社/农户/奴婢/…"
        },
        "active_when": [
          "daiviet_li_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.daiviet.citadel.1",
            "statement": "1010 李公蕴迁都大罗/升龙；王廷/宫城/祭仪/朝议；…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 2013",
              "Taylor 1983",
              "Kiernan 2017"
            ]
          }
        ],
        "notes": "不写“东方专制/绝对独断/中国复制”；迁都年代/…"
      },
      {
        "id": "venue.daiviet.buddhist_pagoda",
        "name": "佛寺/僧院/祭仪/佛学/节庆场域（红河三角洲/升龙）",
        "who_enters": [
          "王/王族/僧侣顾问/僧团/僧侣"
        ],
        "procedure": [
          "佛法/祭仪/受戒/度僧/祈雨/超度"
        ],
        "veto_points": [
          "王廷/王族减少/收回赐赠/供养"
        ],
        "scope": "升龙/红河三角洲佛寺网络；李朝初兴；区域/…",
        "records_leakage": {
          "records": "越南编年（后起）/佛寺碑铭/考古/佛寺遗址/研究",
          "leakage": "多由王廷/僧团/上层书写；信众/妇女/村社/…"
        },
        "active_when": [
          "daiviet_buddhist_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.daiviet.pagoda.1",
            "statement": "1010 前后李朝庇护佛寺/僧团；祭仪/佛学/度僧/布施/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 1983",
              "Taylor 2013",
              "Kiernan 2017"
            ]
          }
        ],
        "notes": "不猎奇/不写“迷信/佛教国家铁板”；与王廷/乡豪/…"
      }
    ],
    "traditions": [
      {
        "id": "tradition.daiviet.buddhism",
        "local_name": "Phật giáo / Thiền / A Di Đà（佛教—禅/净土—李朝 庇护传统）",
        "category": "religion",
        "provenance": {
          "period": "约 6—11c（交州/大越 佛教 传播/李朝 庇护；1010 前后 主导；后起 …",
          "era_band": "B3",
          "year_start": 600,
          "year_end": 1100,
          "region": "OZ-05（红河三角洲/升龙/大越）"
        },
        "texts": {
          "oral": [
            "讲经/禅/念 佛/祭仪/口传"
          ],
          "written": [
            "汉 译 佛经/禅 宗 文献（后起）/碑铭/禅 苑 集 英（后起）"
          ]
        },
        "symbols": [
          "佛/菩萨/观音/禅/舍利/佛寺/塔/莲/灯/香/僧袍"
        ],
        "concepts": [
          "四谛/因果/轮回/业（佛教 义理）"
        ],
        "carriers": [
          "佛寺/僧团/僧侣/万行 等 顾问（传统/争议）"
        ],
        "institutions": [
          "institution.daiviet.thang_long_court"
        ],
        "status": {
          "state": "主导/王廷 庇护（1010 李朝 佛教 主导；僧团/僧侣 顾问；…",
          "evidence": "越南 编年（后起）/佛寺 碑 铭/佛寺 遗址/考古/研究；1010 …"
        },
        "reinterpretation_evidence": [
          "李朝 王 庇护 佛寺/僧团/度僧/赐赠（1010 前后）"
        ],
        "translation_chain": [
          {
            "note": "汉 译 佛经/印度—中国 佛教 → 交州/大越 禅/净土/佛寺 …"
          }
        ],
        "sources": [
          "Taylor 1983"
        ],
        "linked_currents": [
          "current.daiviet.buddhist_learning_network"
        ],
        "misreadings": [
          "“佛教=国家 铁板/单一 国教”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "越南 佛教 文献/佛寺/研究 可查；1010 直接 证据 有限",
          "path": "中国 佛教 → 交州/大越 佛寺/僧团 → 李朝 庇护/后起 变化",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "不写“佛教 单一 国教/统一 教会”；与 民间 信仰/…"
      },
      {
        "id": "tradition.daiviet.confucian_exam",
        "local_name": "Nho giáo / Khoa cử / Văn Miếu（儒教—科举—文庙 传统；后起）",
        "category": "classics",
        "provenance": {
          "period": "约 11—15c（李朝 1070 文庙/1075—1076 科举 初起；后起 陈朝/黎朝/阮朝 更 盛）",
          "era_band": "B3",
          "year_start": 1070,
          "year_end": 1500,
          "region": "OZ-05（升龙/大越）"
        },
        "texts": {
          "oral": [
            "儒 生/儒臣 讲学/礼仪/科 举 备考（后起）"
          ],
          "written": [
            "四书五经/儒家 经典（汉 文；后起）"
          ]
        },
        "symbols": [
          "孔子/文庙/儒 生/科 举/进士 碑/经 书/礼 乐/衣 冠"
        ],
        "concepts": [
          "仁/义/礼/智/信"
        ],
        "carriers": [
          "儒臣/儒 生/文 官（后起）"
        ],
        "institutions": [
          "institution.daiviet.thang_long_court"
        ],
        "status": {
          "state": "后起/初起（1070 文庙/1075—1076 科举 后起；1010 仅 初起/有限；后起 陈朝/…",
          "evidence": "越南 编年（后起）/文庙/科举 碑 铭/后起 研究；1010 直接 …"
        },
        "reinterpretation_evidence": [
          "1070 文庙/1075—1076 科举（后起）→ 儒臣/文官 上升"
        ],
        "translation_chain": [
          {
            "note": "中国 儒学/科举 → 李朝 1070+ 文庙/科举（后起）→ 陈朝/黎朝/…"
          }
        ],
        "sources": [
          "Taylor 2013"
        ],
        "linked_currents": [
          "current.daiviet.li_dynasty_order"
        ],
        "misreadings": [
          "“1010 已 实行 科举/儒教 主导”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "越南 编年/文庙/科举 碑 铭/研究 可查；1010 仅 初起",
          "path": "中国 儒学 → 李朝 1070+ 文庙/科举 → 后起 陈朝/黎朝/阮朝",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "后起 1070+/条件性；1010 不写 已 主导；儒教 与 佛教/民间 信仰 …"
      },
      {
        "id": "tradition.daiviet.village_custom",
        "local_name": "Hương ước / Lễ hội / Thành hoàng（村社 乡约/节庆/城隍—村亭 传统；后起 部分）",
        "category": "custom",
        "provenance": {
          "period": "约 10—15c（村社 乡约/节庆/城隍 传统；1010 前后 已 有 雏形；村亭 đình/…",
          "era_band": "B3",
          "year_start": 1000,
          "year_end": 1500,
          "region": "OZ-05（红河三角洲/大越 村社）"
        },
        "texts": {
          "oral": [
            "村社 乡约/节庆/祭仪/口传/村 亭"
          ],
          "written": [
            "村社 规约/乡约（后起）"
          ]
        },
        "symbols": [
          "村 亭（đình）/城隍/节庆/稻作 祭仪/乡 约/榕树/村门/水"
        ],
        "concepts": [
          "Hương ước（乡约）/Lệ làng（村 俗）"
        ],
        "carriers": [
          "村社/乡豪/长老/家庭/农户"
        ],
        "institutions": [
          "institution.daiviet.village_xa"
        ],
        "status": {
          "state": "在行/多样（1010 前后 村社 乡约/节庆/地方 信仰 与 佛教/…",
          "evidence": "越南 编年（后起）/村社 规约/碑 铭/考古/研究；1010 直接 …"
        },
        "reinterpretation_evidence": [
          "1010 前后 村社 乡约/节庆/地 方 神灵 与 佛教/王廷 祭仪 …"
        ],
        "translation_chain": [
          {
            "note": "地 方 村社 习俗/稻作 祭仪/神灵 → 1010 前后 与 佛教/王廷 …"
          }
        ],
        "sources": [
          "Taylor 1983"
        ],
        "linked_currents": [
          "current.daiviet.village_xa_order"
        ],
        "misreadings": [
          "“村社=停滞/原始/自给自足”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "村社 规约/碑 铭/研究 可查；1010 直接 证据 有限；村亭/…",
          "path": "地 方 村社 习俗 → 1010 前后 与 佛教/王廷 交织 → 后起 村亭/…",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "不写“迷信/原始/停滞/单一”；村社 有主体性/多样；…"
      }
    ],
    "currents": [
      {
        "id": "current.daiviet.li_dynasty_order",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1010,
          "band_id": "B3",
          "seat": "seat.southeast-asia.dai-viet",
          "society": "1010 李公蕴 迁都 升龙—李朝 初兴：王廷—僧团/…",
          "conditions": [
            "1010 李公蕴（李太祖）迁都 大罗/升龙（传统/争议）",
            "王廷/王族/僧侣顾问/乡豪/村社 合作/博弈；国号 …"
          ],
          "carriers": [
            "李公蕴/王廷/王族/僧侣顾问/儒臣（初起）"
          ]
        },
        "local_name": "Đại Cồ Việt / Thăng Long / Lý（大瞿越—升龙—李朝 王权 初兴）",
        "gloss": "1010 李公蕴（李太祖）迁都 大罗（改名 升龙；传统/争议）；…",
        "claims": {
          "authority": "王（李公蕴）/王廷/王族/僧侣顾问 以 迁都/祭仪/佛教 …",
          "obligation": "乡豪/村社/农户 的 稻谷/税/徭役/兵役；佛寺/僧团 的 …",
          "wealth_labor": "红河三角洲 稻作/水田/渠池/季风；稻谷/税/徭役/…",
          "family_gender": "王族/乡豪/僧团 家族/父权/家系；王后/公主 联姻/…",
          "sacred_ritual": "佛教/禅/净土/佛寺/僧团/祭仪/祈雨/超度；与 地 方 …",
          "membership": "王/王族/王廷/僧团/僧侣顾问/乡豪/村社 成员/僧侣/…"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.daiviet.buddhism",
            "tradition.daiviet.village_custom",
            "tradition.daiviet.confucian_exam"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "越南 编年（后起）/佛寺 碑铭/考古/研究"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.daiviet.li_1010"
          ]
        },
        "linked_traditions": [
          "tradition.daiviet.buddhism",
          "tradition.daiviet.village_custom",
          "tradition.daiviet.confucian_exam"
        ],
        "interface_hooks": [],
        "carriers": [
          "李公蕴/王廷/王族/僧侣顾问/儒臣（初起）"
        ],
        "organizations": [
          "王廷/王族/佛寺 顾问 网络"
        ],
        "institutions": [
          "institution.daiviet.thang_long_court",
          "institution.daiviet.village_xa"
        ],
        "channels": [
          "迁都/王廷/诏令/封爵/赐赠/祭仪"
        ],
        "patrons": [
          "王（李公蕴）/王族/王廷"
        ],
        "actions": [
          "迁都/建设/祭仪/赐赠/封爵/税役/战争/外交/礼 仪"
        ],
        "texts_slogans": [
          "Đại Cồ Việt / Thăng Long / Lý（国号/王都/朝代）"
        ],
        "stance_to": {
          "relation": "王廷—佛寺/僧团 赐赠/祭仪 互赖；王廷—乡豪/村社 …",
          "goal": "以 迁都 升龙/佛教 庇护/王族—僧团—乡豪—村社 联盟 …",
          "policy": "支持 在行 佛教 庇护；支持 入口 升龙 王都/仓廪 工程"
        },
        "allies": [
          "actor.daiviet.buddhist_sangha_scholars"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "repression": [
          "对 乡豪/村社 抗役/逃匿/叛乱 的 征讨/镇压（部分）"
        ],
        "co_optation": [
          "以 赐赠/供养/度僧/封爵 吸纳 王族/僧团/乡豪"
        ],
        "factions": [
          "王廷/王族/僧团/乡豪 派系"
        ],
        "recent_evidence": [
          "越南 编年（后起）/佛寺 碑铭/考古/升龙 遗址/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1010 李公蕴 迁都 升龙/李朝 初兴/王廷—僧团—乡豪—村社"
        ],
        "status": {
          "state": "organized（1010 李公蕴 迁都 升龙；李朝 初兴；王廷—僧团/…",
          "evidence": "越南 编年（后起）/佛寺 碑铭/考古/研究；1010 直接 证据 …"
        },
        "sources": [
          "Taylor 1983"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1010 李公蕴 迁都 升龙/李朝 初兴；王权 受 僧团/乡豪/…",
          "path": "前黎朝/华闾 → 1010 李公蕴 迁都 升龙 → 李朝 后起/陈朝 1225",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "不写“东方 专制/绝对 独断/中国 复制/单一 民族”；…"
      },
      {
        "id": "current.daiviet.village_xa_order",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1010,
          "band_id": "B3",
          "seat": "seat.southeast-asia.dai-viet",
          "society": "1010 红河三角洲 村社（xã）—乡豪（xã quan）—农户/工匠/奴婢 秩序",
          "conditions": [
            "1010 红河三角洲 稻作/村社 xã/乡豪 xã quan 在行",
            "王廷/佛寺 税役/赐赠/供养 与 村社 自治/分化 交织"
          ],
          "carriers": [
            "村社/乡豪（xã quan）/长老/家庭/家长"
          ]
        },
        "local_name": "Xã / Xã quan / Hương ước（村社—乡豪—乡约 秩序）",
        "gloss": "1010 前后 红河三角洲 村社 xã/乡豪 xã quan：稻作/水田/税/徭役/…",
        "claims": {
          "authority": "乡豪 xã quan/村社 长老/家长 以 乡约/惯例/土地/水/征收 …",
          "obligation": "村社/农户/工匠/奴婢 的 稻谷/税/徭役/兵役/劳役；…",
          "wealth_labor": "红河三角洲 稻作/水田/渠池/季风/雨水；稻谷/税/…",
          "family_gender": "村社/家庭/家长制；妇女 家务/生育/稻作/手工业；…",
          "sacred_ritual": "地 方 神灵/祖先/村社 节庆/乡约/佛寺 信仰/布施 …",
          "membership": "村社 成员/乡豪/家庭/家长/土地 使用者；农户/工匠/…"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.daiviet.village_custom",
            "tradition.daiviet.buddhism"
          ],
          "concept_refs": [
            "term.early.customary-law",
            "term.early.reciprocity",
            "term.early.sacred-order"
          ],
          "text_refs": [
            "越南 编年（后起）/村社 规约/佛寺 碑铭/考古"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.daiviet.red_river_rice"
          ]
        },
        "linked_traditions": [
          "tradition.daiviet.village_custom",
          "tradition.daiviet.buddhism"
        ],
        "interface_hooks": [],
        "carriers": [
          "村社/乡豪/长老/家庭/家长"
        ],
        "organizations": [
          "村社/乡豪/家庭/家长 网络"
        ],
        "institutions": [
          "institution.daiviet.village_xa"
        ],
        "channels": [
          "村社/乡豪/长老/乡约/祭仪"
        ],
        "patrons": [
          "乡豪 上层/村社 长老/王廷/佛寺（部分）"
        ],
        "actions": [
          "稻作/税/徭役/兵役/祭仪/乡约/抗役/逃匿/迁徙"
        ],
        "texts_slogans": [
          "Xã / Xã quan / Hương ước（村社/乡豪/乡约）"
        ],
        "stance_to": {
          "relation": "村社/农户—王廷/佛寺/乡豪 稻谷/税/徭役/供养；村社 …",
          "goal": "以 稻作/村社/乡豪/乡约 维持 生计 与 秩序；王廷/…",
          "policy": "对 王廷/佛寺 税役/布施 合作 又 抗争；对 入口 升龙 …"
        },
        "allies": [
          "村社/乡豪/家庭/农户（内部）"
        ],
        "opponents": [
          "王廷/王族/僧团（税/徭役/兵役/布施）"
        ],
        "repression": [
          "王廷/乡豪 对 村社 抗役/逃匿/抗税 的 强制（部分）"
        ],
        "co_optation": [
          "王廷/佛寺 以 赐赠/封爵/祭仪/救济 吸纳 乡豪/村社 …"
        ],
        "factions": [
          "乡豪 上层/家长/富户 vs 农户/工匠/奴婢/妇女"
        ],
        "recent_evidence": [
          "越南 编年（后起）/村社 规约/佛寺 碑铭/考古/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1010 红河三角洲 稻作/村社/乡豪"
        ],
        "status": {
          "state": "organized（1010 前后 红河三角洲 村社 xã/乡豪 xã quan/稻作/税役 在行；自治/…",
          "evidence": "越南 编年（后起）/村社 规约/佛寺 碑铭/考古/研究；1010 …"
        },
        "sources": [
          "Taylor 1983"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1010 前后 红河三角洲 稻作/村社/乡豪 在行",
          "path": "红河三角洲 稻作/村社 → 李朝 税役/佛寺 供养 → 后起 …",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "不写“村社=停滞/原始/自给自足/螺丝钉/完全 自治”；…"
      },
      {
        "id": "current.daiviet.buddhist_learning_network",
        "context": {
          "region": "OZ-05",
          "era": "B3",
          "year": 1010,
          "band_id": "B3",
          "seat": "seat.southeast-asia.dai-viet",
          "society": "1010 李朝 佛教 主导：佛寺—僧团—僧侣顾问—信众/布施",
          "conditions": [
            "1010 李朝 王廷 庇护 佛寺/僧团；佛教 主导",
            "僧侣 顾问/知识/祭仪；儒教/科举 后起（未 主导）"
          ],
          "carriers": [
            "佛寺/僧团/僧侣/僧侣顾问（万行 等？传统/争议）"
          ]
        },
        "local_name": "Phật giáo / Thiền / Tăng già（佛教—禅/僧团 网络）",
        "gloss": "1010 李朝 佛教 主导：佛寺/僧团/僧侣顾问 以 佛法/祭仪/…",
        "claims": {
          "authority": "佛寺/僧团/僧侣顾问 以 佛法/祭仪/知识/威信 影响 …",
          "obligation": "僧侣 持戒/佛法/祭仪/教学；信众/王/乡豪 供养/布施/…",
          "wealth_labor": "佛寺 土地/稻谷/金/丝绸/灯/香；供养/布施；部分 佛寺 …",
          "family_gender": "僧团 父权/戒 律；妇女 信众/女 僧（部分/后起）/布施/劳 …",
          "sacred_ritual": "佛/菩萨/观音/禅/净土/念 佛/祈雨/超度/节庆；与 地 方 …",
          "membership": "佛寺/僧团/僧侣/信众/王/王族/乡豪/村社（部分）；奴婢/…"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.daiviet.buddhism",
            "tradition.daiviet.village_custom"
          ],
          "concept_refs": [
            "term.early.sacred-order",
            "term.early.kingly-sacral-order",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "越南 编年（后起）/佛寺 碑铭/佛经/考古"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.daiviet.buddhism"
          ]
        },
        "linked_traditions": [
          "tradition.daiviet.buddhism",
          "tradition.daiviet.village_custom"
        ],
        "interface_hooks": [],
        "carriers": [
          "佛寺/僧团/僧侣/僧侣顾问"
        ],
        "organizations": [
          "佛寺/僧团/僧侣 网络"
        ],
        "institutions": [
          "institution.daiviet.thang_long_court"
        ],
        "channels": [
          "佛寺/祭仪/受戒/度僧/祈雨/超度"
        ],
        "patrons": [
          "王（李公蕴）/王族/王廷"
        ],
        "actions": [
          "佛法/祭仪/度僧/讲经/祈雨/超度/布施/供养/碑铭"
        ],
        "texts_slogans": [
          "Phật pháp / Thiền / A Di Đà（佛法/禅/念佛）"
        ],
        "stance_to": {
          "relation": "佛寺/僧团—王廷/王族 赐赠/供养/祭仪 互赖；…",
          "goal": "以 佛法/祭仪/知识/僧侣 威信 维持 李朝 佛教 主导/…",
          "policy": "支持 在行 佛教 庇护；对 入口 升龙 工程 合作/视 …"
        },
        "allies": [
          "actor.daiviet.li_court"
        ],
        "opponents": [
          "儒臣/儒教/科举（后起/竞争 知识/官位）"
        ],
        "repression": [
          "王廷 对 僧团 土地/势力 的 限制（部分/后起）"
        ],
        "co_optation": [
          "王廷/王族 以 赐赠/供养/度僧/封号 吸纳 僧团/僧侣"
        ],
        "factions": [
          "禅/净土/各 佛寺 派系"
        ],
        "recent_evidence": [
          "越南 编年（后起）/佛寺 碑铭/佛寺 遗址/考古/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1010 李朝 佛教 庇护/佛寺/僧团"
        ],
        "status": {
          "state": "organized（1010 李朝 佛教 主导；佛寺/僧团/僧侣顾问/信众 网络；…",
          "evidence": "越南 编年（后起）/佛寺 碑铭/佛寺 遗址/考古/研究；1010 …"
        },
        "sources": [
          "Taylor 1983"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "1010 李朝 佛教 主导；佛寺/僧团 网络 在行",
          "path": "中国 佛教 → 交州/大越 佛寺 → 李朝 庇护 → 后起 儒教/…",
          "seat_refs": [
            "seat.southeast-asia.dai-viet"
          ],
          "year_window": [
            1010
          ]
        },
        "notes": "不写“佛教=单一 国教 铁板/统一 教会/僧侣 纯寄生”；…"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.daiviet.tran_house_candidate",
        "local_name": "Nhà Trần / Trần Thủ Độ（陈朝 1225；后起/条件性）",
        "gloss": "1225 陈守度/陈朝 取代 李朝；陈朝 1225—1400；后起条件性；1010 …",
        "carriers": [
          "陈氏 家族/陈朝 王廷/军队/士 绅（后起）"
        ],
        "conditions": [
          "1225 陈朝 取代 李朝 后起；1010 未 发生",
          "李朝 后段 衰 败/权臣/王族 条件（后）"
        ],
        "appears_if": [
          "daiviet_tran_conditions"
        ],
        "sources": [
          "Taylor 2013"
        ],
        "notes": "候选人（条件性 后起）；1010 不写 已 发生；不写“朝代 循环”…"
      }
    ],
    "programs": [
      {
        "program_id": "program.daiviet.li_foundation_order",
        "emic_name": "Đại Cồ Việt / Thăng Long（大瞿越—升龙—李朝 初兴 秩序）",
        "gloss": "1010：以 李公蕴 迁都 升龙/王族—僧团/佛寺—乡豪—村社 …",
        "source_current_refs": [
          "current.daiviet.li_dynasty_order",
          "current.daiviet.buddhist_learning_network"
        ],
        "tradition_refs": [
          "tradition.daiviet.buddhism",
          "tradition.daiviet.village_custom",
          "tradition.daiviet.confucian_exam"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.sacred-order"
        ],
        "diagnosis": "1010 李公蕴 即位/迁都 升龙：需 王族/僧团/乡豪/村社 …",
        "claims": [
          "以 迁都 升龙（1010；传统/争议）/王廷/王族 整合 …"
        ],
        "goals": [
          {
            "claim": "以 迁都 升龙/王廷/王族/僧团/乡豪 联盟 建立 李朝 …",
            "priority": "首要"
          }
        ],
        "means": [
          "迁都/王都/宫城/府库/官署 建设"
        ],
        "timetable": "1010—约1050 李朝 初兴；1070+ 文庙/科举/1075—1077 宋越战争/陈朝 1225 后起（条件性）。",
        "supporters": [
          "actor.daiviet.li_court"
        ],
        "bearers": [
          "actor.daiviet.li_court"
        ],
        "organizations": [
          "王廷/王族"
        ],
        "patrons": [
          "王（李公蕴）/王族/王廷"
        ],
        "beneficiaries": [
          "王/王族/王廷"
        ],
        "burden_bearers": [
          "actor.daiviet.village_xa_hao"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "rivals": [
          "占城/宋（后起）"
        ],
        "relations_to_RGP": {
          "R": [
            "relation.daiviet.village_tax_corvee",
            "relation.daiviet.buddhist_land_patronage",
            "relation.daiviet.tribute_trade_song_champa"
          ],
          "G": [
            "goal_cluster.daiviet.thang_long_order"
          ],
          "P": [
            "policy.daiviet.buddhist_patronage_custom",
            "policy.daiviet.thang_long_capital_works"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.daiviet.li_1010",
            "fact.daiviet.buddhism",
            "fact.daiviet.red_river_rice"
          ],
          "cannot_if": [
            "无 1010 李公蕴 迁都 升龙/李朝 初兴/佛寺/乡豪/村社"
          ],
          "note": "1010 条件；不是“东方 专制/中国 复制/单一 民族/停滞”。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.daiviet.li.1",
            "statement": "1010 李公蕴 迁都 升龙；李朝 初兴；王廷—僧团/…",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 1983",
              "Taylor 2013",
              "Lieberman 2003",
              "Kiernan 2017"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1010—约1050（李公蕴—李朝 初兴）",
          "era_band": "B3",
          "year_start": 1010,
          "year_end": 1050,
          "region": "OZ-05",
          "note": "1010 当前；1070+ 后起。"
        },
        "interface_hooks": [],
        "notes": "不写“东方 专制/绝对 独断/中国 复制/单一 民族”；…"
      },
      {
        "program_id": "program.daiviet.confucian_bureaucracy",
        "emic_name": "Nho giáo / Khoa cử / Văn Miếu（儒教—科举—文庙 秩序；后起）",
        "gloss": "1070+（后起/条件性）：以 文庙/国学/科举/儒臣/文官 建立 …",
        "source_current_refs": [
          "current.daiviet.li_dynasty_order"
        ],
        "tradition_refs": [
          "tradition.daiviet.confucian_exam",
          "tradition.daiviet.buddhism"
        ],
        "concept_refs": [
          "term.early.customary-law",
          "term.early.kingly-sacral-order"
        ],
        "diagnosis": "1010 不适用/初起；后起：李朝 后段/陈朝/黎朝/阮朝 需 …",
        "claims": [
          "以 1070 文庙/国学/1075—1076 科举（后起）培养 儒臣/文官"
        ],
        "goals": [
          {
            "claim": "以 文庙/科举/儒臣 建立 文官 秩序（后起）",
            "priority": "首要"
          }
        ],
        "means": [
          "文庙/国学/科举/儒 生/文官"
        ],
        "timetable": "1070 文庙/1075—1076 科举 后起；陈朝/黎朝/阮朝 更 盛（条件性）。",
        "supporters": [
          "actor.daiviet.li_court（王廷 后起）"
        ],
        "bearers": [
          "儒臣/儒 生/文 官（后起）"
        ],
        "organizations": [
          "文庙/国学/乡校（后起）"
        ],
        "patrons": [
          "李朝 后段/陈朝/黎朝/阮朝 王廷（后起）"
        ],
        "beneficiaries": [
          "王廷/文官/儒臣 精英（后起）"
        ],
        "burden_bearers": [
          "村社/农户（后起）"
        ],
        "opponents": [
          "僧团/佛寺/旧 贵族（后起/部分）"
        ],
        "rivals": [
          "佛教/佛寺（后起/并存 竞争）"
        ],
        "relations_to_RGP": {
          "R": [
            "relation.daiviet.buddhist_land_patronage",
            "relation.daiviet.village_tax_corvee"
          ],
          "G": [
            "goal_cluster.daiviet.thang_long_order"
          ],
          "P": [
            "policy.daiviet.buddhist_patronage_custom",
            "policy.daiviet.thang_long_capital_works"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.daiviet.li_1010",
            "fact.daiviet.buddhism"
          ],
          "cannot_if": [
            "1010 已 实行 科举/儒教 主导/文官 体系（未 发生）"
          ],
          "note": "后起 1070+/条件性；1010 仅 初起/有限；不写“中国 复制/儒教 一统”。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.daiviet.confucian.1",
            "statement": "1070 文庙/1075—1076 科举 后起；儒教/儒臣/文官 秩序；1010 仅 初起；后起 …",
            "evidence_status": "debated",
            "source_refs": [
              "Taylor 2013",
              "Lieberman 2003",
              "Kelley 2005"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "emergent",
        "provenance": {
          "period": "1070—约1500（后起；李朝 后段—陈朝—黎朝—阮朝）",
          "era_band": "B3",
          "year_start": 1070,
          "year_end": 1500,
          "region": "OZ-05",
          "note": "1010 仅 初起；1070+ 后起（条件性）。"
        },
        "interface_hooks": [],
        "notes": "后起 条件性；1010 不写 已 主导；不写“中国 复制/儒教 …"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.daiviet.thang_long_order",
        "seat_ref": "seat.southeast-asia.dai-viet",
        "statement": "1010 建立/维持 李公蕴—李朝 初兴 的 升龙 王权 秩序：以 …",
        "genealogy": {
          "program_refs": [
            "program.daiviet.li_foundation_order",
            "program.daiviet.confucian_bureaucracy"
          ],
          "current_refs": [
            "current.daiviet.li_dynasty_order",
            "current.daiviet.village_xa_order",
            "current.daiviet.buddhist_learning_network"
          ],
          "tradition_refs": [
            "tradition.daiviet.buddhism",
            "tradition.daiviet.village_custom",
            "tradition.daiviet.confucian_exam"
          ],
          "coalition_interests": [
            "王/王族/王廷：迁都/王权/佛教 庇护/税役/朝贡"
          ],
          "dependencies": [
            "迁都 升龙/王廷/宫城/府库"
          ],
          "external_pressures": [
            "王族/王子/权臣 继承 竞争"
          ],
          "path_dependencies": [
            "前黎朝/黎桓/华闾（980—1009）"
          ]
        },
        "supporters": [
          "actor.daiviet.li_court"
        ],
        "payers": [
          "actor.daiviet.village_xa_hao"
        ],
        "opponents": [
          "王族/王子/权臣 竞争者"
        ],
        "promise": "以 迁都 升龙/佛教 庇护/王族—僧团—乡豪—村社 联盟/…",
        "criteria": [
          {
            "criterion": "1010 李公蕴 迁都 升龙/李朝 初兴",
            "test": "fact.daiviet.li_1010"
          }
        ],
        "tensions": [
          "王廷/王族 集权 vs 乡豪/村社 自治"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1010 迁都 升龙 读作 王权 中心 建设/多方 协商 而非 …"
        ],
        "deviation_cost": {
          "coalition": "王廷/僧团/乡豪/村社 联盟 失信；抗役/逃匿/王族 …",
          "note": "偏离 迁都—佛教—乡豪—村社 秩序 可能 引发 王权 …"
        },
        "evidence": [
          "Taylor 1983"
        ],
        "horizon": "1010—约1050（李朝 初兴；1070+ 后起）",
        "notes": "W0 单 claim 顶层形式；program_refs 含 后起 confucian_bureaucracy；criteria 用 facts/条件 测试；不写 绝对 独断/…"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.daiviet.thang_long_capital_works",
        "domain": "infrastructure",
        "name": "Thăng Long—升龙 王都/宫城/府库/堤防 工程（入口 可提 执行 模板）",
        "proposed_by": "actor.daiviet.li_court",
        "forum_requirements": [
          "venue.daiviet.thang_long_citadel"
        ],
        "vetoes": [
          "乡豪/村社/农户 抗役/逃匿/拖延（工程 劳役 负担）"
        ],
        "executors": [
          "actor.daiviet.li_court",
          "actor.daiviet.village_xa_hao",
          "actor.daiviet.buddhist_sangha_scholars"
        ],
        "clauses": [
          "王廷/李公蕴 主 持 迁都/升龙 宫城/府库/官署/堤防 …"
        ],
        "payments": {
          "who_pays": [
            "村社/农户/工匠/奴婢/妇女（劳役/物料/稻谷 机会成本）"
          ],
          "who_benefits": [
            "王/王族/王廷/佛寺/僧团/乡豪 上层/村社 精英（王权/…"
          ],
          "unaccounted": [
            "妇女/儿童/奴婢 的 劳役/照料 成本；低阶层 被征 …"
          ]
        },
        "delays": [
          "1010 迁都/工程 需 季节/劳力/物料/乡豪 合作；稻作/税 …"
        ],
        "distortion_directions": [
          "王廷/佛寺/乡豪 上层 截留 稻谷/土地/税役 减免；…"
        ],
        "conditions": [
          "daiviet_li_order_holds",
          "daiviet_village_order_holds"
        ],
        "if_no_action": "升龙 王都/宫城/府库/堤防 不 备；王权 中心/稻作/…",
        "reversibility": "部分 可逆：停 工/改 址/减 役/协商；已 征 劳役/物料/…",
        "variants": [
          "1010 迁都/升龙 初兴：王都/宫城/府库/堤防"
        ],
        "cross_context_examples": [
          {
            "context": "1010 李公蕴 迁都 升龙 初兴",
            "outcome": "王廷/乡豪/佛寺 合作 建设 升龙/堤防；稻作/税役 增；…",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Taylor 2013"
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
            1010
          ],
          "facts": [
            "daiviet_li_order_holds",
            "daiviet_village_order_holds"
          ],
          "note": "1010 当前；1070+ 后起/条件性。"
        },
        "program_refs": [
          "program.daiviet.li_foundation_order",
          "program.daiviet.confucian_bureaucracy"
        ],
        "sources": [
          "Taylor 1983"
        ],
        "notes": "W6 入口 可提 执行 模板（未在行；勿与 在行 clause policyRef 同 id）。升龙/…",
        "execution": {
          "executor": "actor.daiviet.li_court",
          "requires": [
            "fact.daiviet.li_1010",
            "fact.daiviet.red_river_rice"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_thach",
              "op": "add",
              "value": 9000,
              "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "daiviet_village_resistance",
            "direction": "乡豪/村社/农户 抗役/逃匿/拖延；王廷/佛寺/乡豪 …",
            "flowFactor": 0.6,
            "consequence": {
              "who_orders": [
                "actor.daiviet.li_court"
              ],
              "who_executes": [
                "actor.daiviet.li_court"
              ],
              "who_bears": [
                "actor.daiviet.village_xa_hao"
              ],
              "harms": [
                "村社/农户 的 劳役/物料/稻谷 负担 加重"
              ],
              "text_concise": "升龙 王都/宫城/堤防 工程 遇 村社 抗役/逃匿：上层 …",
              "text_explicit": "1010 李公蕴 迁都 升龙，王廷 主 持 宫城/府库/官署/堤防 …"
            }
          },
          "consequence": {
            "who_orders": [
              "actor.daiviet.li_court"
            ],
            "who_executes": [
              "actor.daiviet.li_court"
            ],
            "who_bears": [
              "actor.daiviet.village_xa_hao"
            ],
            "harms": [
              "村社/农户 的 劳役/物料/稻谷 负担"
            ],
            "text_concise": "王廷/李公蕴 迁都 升龙，修 宫城/府库/堤防；乡豪/…",
            "text_explicit": "1010 李公蕴（李太祖）迁都 大罗/升龙，王廷/王族 与 僧团/…"
          }
        }
      },
      {
        "id": "policy.daiviet.buddhist_patronage_custom",
        "domain": "religion",
        "name": "Phật giáo—李朝 佛教 庇护/度僧/赐赠/供养 惯例（在行 模板）",
        "proposed_by": "actor.daiviet.li_court",
        "forum_requirements": [
          "venue.daiviet.buddhist_pagoda"
        ],
        "vetoes": [
          "王廷/王族 减少/收回 赐赠/供养（佛寺 资源 减少）"
        ],
        "executors": [
          "actor.daiviet.li_court",
          "actor.daiviet.buddhist_sangha_scholars",
          "actor.daiviet.village_xa_hao"
        ],
        "clauses": [
          "王/王族 向 佛寺/僧团 赐赠 土地/稻谷/金/丝绸/灯/香；…"
        ],
        "payments": {
          "who_pays": [
            "王/王族/乡豪（土地/稻谷/金/丝绸/灯/香 的 赐赠/供养）"
          ],
          "who_benefits": [
            "佛寺/僧团/僧侣顾问（供养/土地/稻谷/知识/影响）"
          ],
          "unaccounted": [
            "村社/农户/奴婢 的 布施/劳役 成本；地 方 神灵/民间 …"
          ]
        },
        "delays": [
          "1010 佛教 庇护/祭仪/度僧 需 长期 传承/王族/乡豪 合作；…"
        ],
        "distortion_directions": [
          "王廷/佛寺 上层 控制 土地/供养/度僧；地 方 信仰/…"
        ],
        "conditions": [
          "daiviet_buddhist_order_holds"
        ],
        "if_no_action": "王廷 失 佛寺/僧团 祭仪/祝福/知识/正当性；村社 …",
        "reversibility": "部分 可逆：减少/收回 赐赠/换 僧团/改 礼；已 给 土地/…",
        "variants": [
          "1010 李朝 佛教 庇护/度僧/赐赠/供养 主导"
        ],
        "cross_context_examples": [
          {
            "context": "1010 李朝 初兴 佛教 庇护",
            "outcome": "王廷/王族 赐赠 佛寺/僧团；佛寺 以 佛法/祭仪/祝福 …",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Taylor 1983"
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
            1010
          ],
          "facts": [
            "daiviet_buddhist_order_holds"
          ],
          "note": "1010 在行；1070+ 后起/条件性。"
        },
        "program_refs": [
          "program.daiviet.li_foundation_order",
          "program.daiviet.confucian_bureaucracy"
        ],
        "sources": [
          "Taylor 1983"
        ],
        "notes": "在行 模板（clause.daiviet.buddhist_patronage 的 policyRef 指向 本 id）；不与 入口 T1 混。1010 李朝 佛教 庇护/…"
      }
    ],
    "policies": [
      {
        "id": "clause.daiviet.buddhist_patronage",
        "clauseId": "clause.daiviet.buddhist_patronage",
        "policyRef": "policy.daiviet.buddhist_patronage_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1010,
        "proposedBy": "actor.daiviet.li_court",
        "forum": "venue.daiviet.buddhist_pagoda",
        "executors": [
          "actor.daiviet.li_court",
          "actor.daiviet.buddhist_sangha_scholars",
          "actor.daiviet.village_xa_hao"
        ],
        "payments": {
          "who_pays": [
            "王/王族/乡豪（土地/稻谷/金/丝绸/灯/香 的 赐赠/供养）"
          ],
          "who_benefits": [
            "佛寺/僧团/僧侣顾问（供养/土地/稻谷/知识/影响）"
          ],
          "unaccounted": [
            "村社/农户/奴婢 的 布施/劳役 成本；地 方 信仰 被 …"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "1010 李朝 佛教 庇护/赐赠/度僧/供养 惯例 在行；随 祭仪/…"
          }
        ],
        "distortion_directions": [
          "王廷/佛寺 上层 控制 土地/供养/度僧；地 方 信仰/…"
        ],
        "program_refs": [
          "program.daiviet.li_foundation_order",
          "program.daiviet.confucian_bureaucracy"
        ],
        "evidence_refs": [
          "Taylor 1983"
        ],
        "execution": {
          "executor": "actor.daiviet.buddhist_sangha_scholars",
          "requires": [
            "fact.daiviet.li_1010",
            "fact.daiviet.buddhism"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_thach",
              "op": "add",
              "value": 6000,
              "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "daiviet_village_resistance",
            "direction": "乡豪/村社/农户 抗役/逃匿/不 布施；王廷/佛寺/乡豪 …",
            "flowFactor": 0.6,
            "consequence": {
              "who_orders": [
                "actor.daiviet.li_court"
              ],
              "who_executes": [
                "actor.daiviet.li_court"
              ],
              "who_bears": [
                "actor.daiviet.village_xa_hao"
              ],
              "harms": [
                "村社/农户 的 布施/税役/劳役 负担 加重"
              ],
              "text_concise": "佛教 庇护/赐赠 遇 村社 抗役/逃匿/不 布施：上层 …",
              "text_explicit": "1010 李朝 初兴，王/王族 依 惯例 向 佛寺/僧团 赐赠 土地/…"
            }
          },
          "consequence": {
            "who_orders": [
              "actor.daiviet.li_court"
            ],
            "who_executes": [
              "actor.daiviet.li_court"
            ],
            "who_bears": [
              "actor.daiviet.village_xa_hao"
            ],
            "harms": [
              "村社/农户 的 布施/税役/劳役 负担"
            ],
            "text_concise": "王/王族 向 佛寺/僧团 赐赠 土地/稻谷/金/丝绸/灯/香；…",
            "text_explicit": "1010 李朝 初兴，王/王族/乡豪 向 佛寺/僧团/僧侣顾问 …"
          }
        },
        "notes": "in-force 条款（1010 李朝 佛教 庇护/赐赠/供养 惯例）；engine 每年 执行；…"
      }
    ],
    "obligations": [
      {
        "id": "obligation.daiviet.village_share",
        "obligationId": "obligation.daiviet.village_share",
        "instance": "relation.daiviet.village_tax_corvee",
        "type": "王廷/佛寺/乡豪—村社/农户—稻谷/税/徭役/兵役（1010）",
        "terms": "村社/农户/工匠/奴婢 按 收获/惯例 向 王廷/佛寺/…",
        "status": "active",
        "addedYear": 1010,
        "execution": {
          "executor": "actor.daiviet.li_court",
          "requires": [
            "fact.daiviet.li_1010",
            "fact.daiviet.red_river_rice"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "rice_thach",
              "op": "add",
              "value": 7000,
              "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
            }
          ],
          "distortion": {
            "if": "daiviet_village_resistance",
            "direction": "王廷/佛寺/乡豪 上层 加 征/截留；村社/农户/奴婢/…",
            "flowFactor": 0.5,
            "consequence": {
              "who_orders": [
                "actor.daiviet.li_court"
              ],
              "who_executes": [
                "actor.daiviet.li_court"
              ],
              "who_bears": [
                "actor.daiviet.village_xa_hao"
              ],
              "harms": [
                "村社/农户 的 稻谷/税/徭役/兵役 负担 加重"
              ],
              "text_concise": "稻谷/税役 征收 遇 村社 抗役/逃匿：上层 加 征 截留；…",
              "text_explicit": "1010 李朝 初兴，王廷/佛寺/乡豪 依 惯例 向 村社/农户/…"
            }
          },
          "delinquency": {
            "defaultAfterYears": 2,
            "consequence": {
              "who_orders": [
                "actor.daiviet.li_court"
              ],
              "who_executes": [
                "actor.daiviet.li_court"
              ],
              "who_bears": [
                "actor.daiviet.village_xa_hao"
              ],
              "harms": [
                "催 征/罚 役/扣押 稻谷/牲畜/土地/劳役 加倍"
              ],
              "text_concise": "稻谷/税役 拖欠：王廷/佛寺/乡豪 催 征/罚 役/扣押/…",
              "text_explicit": "1010 李朝 初兴，稻谷/税/徭役/兵役 拖欠 超过 宽限（模拟 2 …"
            }
          }
        },
        "notes": "W6 规则：村社/农户—王廷/佛寺/乡豪 的 稻谷/税/徭役/…"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.daiviet.village_corvee_burden",
        "who_orders": [
          "actor.daiviet.li_court"
        ],
        "who_executes": [
          "actor.daiviet.li_court"
        ],
        "who_bears": [
          "actor.daiviet.village_xa_hao"
        ],
        "harms": [
          "稻谷/税/徭役/兵役/布施 负担 落 村社/农户/工匠/奴婢"
        ],
        "magnitude": {
          "basis": "1010 李朝 初兴；稻谷/税/徭役/人口 的 量级 无 统计；按 …"
        },
        "distribution": "按 阶层/性别/地区/王—佛寺—乡豪—村社 分层：王/王族/…",
        "text_concise": "1010 李朝 初兴 的 成本 落 村社/农户/工匠/奴婢/妇女/…",
        "text_explicit": "1010 李公蕴（李太祖）迁都 大罗/升龙，李朝 初兴；王/王族/…",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Taylor 1983"
        ],
        "contestation": [
          "1010 人口/产量/税/役 量级 无 统计；估算/争议"
        ],
        "memory": {
          "narrative": "李公蕴 迁都 升龙/李朝 初兴；佛教 庇护/佛寺/僧团/…",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "王/王族/佛寺/僧团/乡豪 的 稻谷/税/徭役/供养（估算）"
          ],
          "uncounted": [
            "村社/农户/工匠/奴婢/妇女/儿童 的 劳役/布施/饥饿/…"
          ]
        },
        "notes": "w6 outcome（H 型）；只改 叙述/程度；机制 同源；不写 固定 人数/税率/…"
      }
    ],
    "facts": [
      {
        "id": "fact.daiviet.li_1010",
        "region_id": "OZ-05",
        "domain": "1010 李公蕴 迁都 大罗/升龙—李朝 初兴",
        "aspect": "organization",
        "statement": "1010 李公蕴（李太祖，1009—1028）迁都 大罗/升龙（传统/争议）；国号 …",
        "evidence": "越南 编年（后起）/佛寺 碑铭/考古/升龙 遗址/研究；1010 …",
        "carrier": [
          "李公蕴/王廷/王族/僧侣顾问/儒臣"
        ],
        "constraint": "王权 初兴 受 王族/僧团/乡豪/村社/惯例 约束；儒教/…",
        "trend": {
          "direction": "improving",
          "evidence": "1010 李朝 初兴；后起 1070+ 文庙/科举/陈朝 1225（条件性）。"
        },
        "valid_from": 1010,
        "valid_to": 1050,
        "sources": [
          "Taylor 1983"
        ],
        "notes": "不写 绝对 独断/中国 复制/东方 专制；迁都 年代/…"
      },
      {
        "id": "fact.daiviet.red_river_rice",
        "region_id": "OZ-05",
        "domain": "红河三角洲 稻作/水田/村社 xã/乡豪 xã quan",
        "aspect": "land",
        "statement": "1010 前后 红河三角洲 稻作/水田/渠池/季风/雨 水；村社 xã/…",
        "evidence": "越南 编年（后起）/村社 规约/佛寺 碑铭/考古/研究；1010 …",
        "carrier": [
          "村社/乡豪/农户/工匠/奴婢/妇女"
        ],
        "constraint": "受 季风/红河 泛滥/旱涝/水利/战乱 影响；区域/阶层 …",
        "trend": {
          "direction": "stable",
          "evidence": "1010 前后 红河三角洲 稻作/村社 在行；后起 变化（条件性）。"
        },
        "valid_from": 1010,
        "valid_to": 1050,
        "sources": [
          "Taylor 1983"
        ],
        "notes": "不写 停滞/自给自足/水利决定论/螺丝钉；村社 有 …"
      },
      {
        "id": "fact.daiviet.buddhism",
        "region_id": "OZ-05",
        "domain": "李朝 佛教 庇护/佛寺/僧团/僧侣顾问/佛法/祭仪",
        "aspect": "knowledge",
        "statement": "1010 前后 李朝 庇护 佛寺/僧团；僧侣 顾问/佛法/祭仪/…",
        "evidence": "越南 编年（后起）/佛寺 碑铭/佛寺 遗址/考古/研究；1010 …",
        "carrier": [
          "佛寺/僧团/僧侣/僧侣顾问"
        ],
        "constraint": "非 统一 教阶；与 地 方 神灵/民间 信仰/儒教（后起）…",
        "trend": {
          "direction": "stable",
          "evidence": "1010 李朝 佛教 主导；后起 儒教/科举 上升（条件性）。"
        },
        "valid_from": 1010,
        "valid_to": 1050,
        "sources": [
          "Taylor 1983"
        ],
        "notes": "不写 单一 国教 铁板/统一 教会/僧侣 纯寄生；儒教/…"
      },
      {
        "id": "fact.daiviet.song_champa_trade",
        "region_id": "OZ-05",
        "domain": "大越—宋—占城 朝贡/贸易/使节/海商（1010 初兴；后起）",
        "aspect": "organization",
        "statement": "1010 前后 大越—宋—占城 朝贡/贸易/使节 初兴/有限；海商/…",
        "evidence": "越南 编年（后起）/宋史（后起）/占城 铭文/考古/贸易 …",
        "carrier": [
          "王廷/使节/海商/船主"
        ],
        "constraint": "受 朝贡 礼仪/王廷 控制/战争/海盗/季风 影响；1010 初兴/…",
        "trend": {
          "direction": "improving",
          "evidence": "1010 初兴；后起 1075—1077 宋越战争/占城 冲突/陈朝/阮朝 贸易 …"
        },
        "valid_from": 1010,
        "valid_to": 1050,
        "sources": [
          "Taylor 2013"
        ],
        "notes": "不写 自由 市场/资本主义/外来 主导/越南 无 海贸；…"
      }
    ],
    "registers": [
      {
        "region": "OZ-05",
        "register": "rice_thach",
        "value": 350000,
        "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）",
        "year": 1010,
        "note": "1010 红河三角洲/大越 稻谷（thạch；估算/模拟；W9 校准口径）；非 统计。"
      },
      {
        "region": "OZ-05",
        "register": "silk_pieces",
        "value": 20000,
        "unit": "匹（绢/丝/贡品，估算/模拟；W9 校准口径）",
        "year": 1010,
        "note": "1010 大越 绢/丝/贡品/贸易（匹；估算/模拟；W9 校准口径）；朝贡/贸易 …"
      }
    ],
    "flows": [
      {
        "id": "flow.daiviet.rice_harvest",
        "region": "OZ-05",
        "register": "rice_thach",
        "op": "add",
        "value": 7000,
        "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.daiviet.red_river_rice"
        ],
        "startYear": 1010,
        "endYear": 1100,
        "note": "1010—1100 红河三角洲 稻作/村社 产出（thạch；估算/模拟；W9 校准口径）；与 registers …"
      }
    ],
    "nodes": [
      {
        "id": "node.daiviet.thang_long_capital_1010",
        "name": "升龙定都（1010 李公蕴 迁都 大罗/升龙）",
        "summary": "1010 李公蕴 迁都 大罗（改名 升龙；传统/争议）：择地定都、…",
        "trigger": {
          "appears_if": [
            "daiviet_li_order_holds"
          ],
          "deadlineYears": 2
        },
        "steps": [
          {
            "id": "siting",
            "prompt": "择都：大罗（后改名 升龙）还是 暂留 华闾？",
            "options": [
              {
                "id": "build_at_da_lo",
                "label": "定都 大罗，改名 升龙",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "daiviet.node.capital_chosen",
                      "value": true
                    }
                  }
                ]
              },
              {
                "id": "wait_hualu",
                "label": "暂缓，仍以 华闾 为都",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "daiviet.node.capital_delayed",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "build_at_da_lo"
          },
          {
            "id": "envoys",
            "prompt": "定都后：诏谕 乡豪/百姓，安置 迁徙 与 减役？",
            "options": [
              {
                "id": "proclaim",
                "label": "诏谕 乡豪、减免 部分 徭役、安置 百姓",
                "executor": "actor.daiviet.li_court",
                "effects": [
                  {
                    "hook": "change_register",
                    "params": {
                      "region": "OZ-05",
                      "register": "rice_thach",
                      "op": "add",
                      "value": 2000,
                      "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
                    }
                  }
                ],
                "H": {
                  "who_orders": "王/王廷",
                  "who_executes": "王廷/乡豪/村社 首领",
                  "who_bears": [
                    "村社/农户/工匠/奴婢/妇女"
                  ],
                  "harms": [
                    "王廷 减役 的 财政 成本"
                  ],
                  "text_concise": "李公蕴 诏谕 乡豪/安置 百姓，减免部分 徭役；…",
                  "text_explicit": "1010 定都 升龙 后，李公蕴/王廷 诏谕 乡豪/村社，安置 …",
                  "mechanism_effects": [
                    "change_register"
                  ],
                  "evidence_refs": [
                    "Taylor 2013"
                  ]
                }
              },
              {
                "id": "strict_levy",
                "label": "按旧例 严格 征调，不 减役",
                "executor": "actor.daiviet.li_court",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "daiviet.node.strict_levy",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "proclaim"
          },
          {
            "id": "rituals",
            "prompt": "祭仪/佛寺/文教：如何 安排 王都？",
            "options": [
              {
                "id": "patronize_buddhism",
                "label": "建寺度僧、行 祭仪，以 佛教 庇 佑 王都",
                "executor": "actor.daiviet.buddhist_sangha_scholars",
                "effects": [
                  {
                    "hook": "change_register",
                    "params": {
                      "region": "OZ-05",
                      "register": "rice_thach",
                      "op": "sub",
                      "value": 800,
                      "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
                    }
                  },
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "daiviet.node.pagoda_built",
                      "value": true
                    }
                  }
                ],
                "H": {
                  "who_orders": "王/王廷",
                  "who_executes": "王廷/僧团/僧侣/乡豪",
                  "who_bears": [
                    "村社/农户/工匠/奴婢/妇女"
                  ],
                  "harms": [
                    "建寺/度僧 的 稻谷/劳役 成本"
                  ],
                  "text_concise": "王廷 建寺度僧/行 祭仪，rice_thach 支 800；佛寺/僧团 得 供养/土地，…",
                  "text_explicit": "1010 升龙 定都 后，王廷 按 李朝 惯例 建寺度僧/行 祭仪，…",
                  "mechanism_effects": [
                    "change_register"
                  ],
                  "evidence_refs": [
                    "Taylor 1983"
                  ]
                }
              },
              {
                "id": "only_royal_rites",
                "label": "只行 王廷 祭仪，暂不大 建佛寺",
                "effects": [
                  {
                    "hook": "set_flag",
                    "params": {
                      "key": "daiviet.node.royal_rites_only",
                      "value": true
                    }
                  }
                ]
              }
            ],
            "default": "patronize_buddhism"
          }
        ],
        "defaultOutcome": {
          "effects": [
            {
              "hook": "change_register",
              "params": {
                "region": "OZ-05",
                "register": "rice_thach",
                "op": "sub",
                "value": 500,
                "unit": "thạch（稻谷容量，估算/模拟；W9 校准口径）"
              }
            },
            {
              "hook": "set_flag",
              "params": {
                "key": "daiviet.node.capital_late",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "王/王廷",
            "who_executes": "王廷/乡豪/村社 首领",
            "who_bears": [
              "村社/农户/工匠/奴婢/妇女"
            ],
            "harms": [
              "迁都 延 宕/工程 失 时"
            ],
            "text_concise": "迁都 大罗/升龙 延 宕，王权 中心 建设 迟 缓；稻谷 支 500 thạch，…",
            "text_explicit": "1010 李公蕴 迁都 大罗/升龙 未 及 时 决断，工程/迁 徙 延 …",
            "mechanism_effects": [
              "change_register"
            ],
            "evidence_refs": [
              "Taylor 2013"
            ]
          }
        },
        "aftermath": {
          "effects": [
            {
              "hook": "set_flag",
              "params": {
                "key": "daiviet.node.thang_long_established",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "王/王廷",
            "who_executes": "王廷/僧团/乡豪/村社 首领",
            "who_bears": [
              "村社/农户/工匠/奴婢/妇女"
            ],
            "harms": [
              "王都/宫城/佛寺 建设 的 稻谷/劳役 成本"
            ],
            "text_concise": "升龙 王都 初 定：王廷/佛寺/乡豪 合作 建立 王权 …",
            "text_explicit": "1010 李公蕴 迁都 大罗/升龙 完成 关键 步骤：王廷/宫城/…",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Taylor 2013"
            ]
          }
        },
        "evidence_refs": [
          "Taylor 1983"
        ]
      }
    ],
    "conditions": {
      "daiviet_li_order_holds": true,
      "daiviet_buddhist_order_holds": true,
      "daiviet_village_order_holds": true,
      "daiviet_village_resistance": false,
      "daiviet_song_war_conditions": false,
      "daiviet_tran_conditions": false,
      "daiviet_champa_conflict": false,
      "daiviet_drought_crisis": false
    }
  }
};
export { SEAT_PACK };
export default SEAT_PACK;
