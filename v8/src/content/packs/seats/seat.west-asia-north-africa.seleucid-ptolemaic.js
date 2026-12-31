// W8 席位包（v8-writer-west-south）：seat.west-asia-north-africa.seleucid-ptolemaic（entry -305；W8 精简写作，不截断字段）
// 契约：W6/W7 席位包契约（objects/refs/execution/flows/events/nodes/failureConditions）；数值为估算/模拟（W9 校准口径）。
const SEAT_PACK = {
  "seat": {
    "id": "seat.west-asia-north-africa.seleucid-ptolemaic",
    "dossier_ref": "dossier.west-asia-north-africa.seleucid-ptolemaic",
    "area_era_ref": "OZ-06-B2",
    "start_year": -305,
    "entry_year": -305,
    "entry_period": "E2",
    "arena": {
      "forums": [
        "塞琉古 王廷—马其顿—希腊 军队—希腊 城市 公民—行省 官 吏/包税人 的 称王/战争/特许/王田",
        "托勒密 王廷—亚历山大里亚—军队/舰队—诺姆 官 吏/包税人—希腊 城市",
        "本土 神庙/祭司—村社 农民/佃农/工匠/奴隶/妇女—祭仪/租税/劳役/抵抗",
        "希腊 城市—包税人/商人—贸易/公民 权/城 市 自治/王 权 崇拜"
      ],
      "vetoes": [
        "塞琉古/托勒密 王 与 王廷（受 军队/希腊 城市/神庙 祭司/包税人/惯例 约束，非 绝对 独断）",
        "希腊 城市 公民/包税人/商人（特许/自治/抗税/迁 市/改 投 他 王）",
        "本土 神庙 祭司（祭仪/认可/谈判；拒绝 祭仪/争 议）",
        "村社 农民/佃农/工匠/奴隶（逃匿/抗税/起义/迁徙）；军队（哗变/拥立）"
      ]
    },
    "ruling_coalition": [
      "塞琉古 一世（Seleukos I）/托勒密 一世（Ptolemaios I）—马其顿—希腊 王廷/军队（约 -305 称 王）",
      "希腊 城市 公民/包税人/商人/殖民 城市—特许/贸易/军 事 服 务",
      "本土 神庙 祭司/亚历山大里亚 精英—祭仪/认可/学术 庇护",
      "村社 农民/佃农/工匠/奴隶/犹太人—谷物/劳役/租税"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.seleucidptol.diadochi_order"
    ],
    "initial_current_refs": [
      "current.seleucidptol.diadochi_kingship",
      "current.seleucidptol.greek_city_privilege"
    ],
    "in_force_policies": [
      "clause.seleucidptol.dynastic_cult_patronage"
    ],
    "actor_refs": [
      "actor.seleucidptol.seleucid_court",
      "actor.seleucidptol.ptolemaic_court",
      "actor.seleucidptol.greek_cities_army",
      "actor.seleucidptol.temple_peasants"
    ],
    "entry_card": {
      "who_rules": "约 -305 塞琉古 一世/托勒密 一世 称 王；王廷/军队/城市 公民/本土 祭司 共 治",
      "promise": "王 以 战功/保护/城市 特许/神庙 赐赠/王权崇拜 换 军队 忠诚/城市 合作/祭司 认可/村社 租税",
      "who_waits_for_failure": "农民/佃农/工匠/奴隶/妇女；本土 祭司 下层；犹太/地方 社群",
      "debts": [
        "王 对 军队/希腊 城市/神庙/包税人 的 军饷/特许/赐赠/认可 承诺"
      ],
      "bottlenecks": [
        "两河/尼罗河 季风/洪涝 不稳；水 利 依 赖 村社 劳 役",
        "王 国 依赖 军队/城市/祭司/包税人 合作；王位 内斗/边地 离 心"
      ],
      "undercurrents": [
        "约 -305 继业者 称 王/王 国 初 立（传统/争议）"
      ],
      "paths": [
        "王廷—军队—希腊 城市—本土 神庙/村社：以 战功/特许/赐赠/包税 互 赖"
      ],
      "regions": [
        "OZ-06（OZ-06-B2；叙利亚—美索不达米亚（安条克）/埃及—亚历山大里亚）"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "-305—约 -280；后起 罗马 -2c—-1c/帕提亚/萨珊/拜占庭",
    "visibility": "public",
    "composite_note": "约 -305 继业者 称 王/王国 主线 有 铭文/钱币/古代 史家 据；具体 人口/产出/税额 为 复合。",
    "evidence": [
      {
        "id": "ev.seleucidptol.seat.-305",
        "statement": "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
        "evidence_status": "debated",
        "source_refs": [
          "Green 1990",
          "Sherwin-White & Kuhrt 1993"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.seleucidptol.-305",
        "note": "称 王 年代（约 -305/-304）/塞琉古—托勒密 疆界/安条克 建城 年代/王权崇拜 程度 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "约 -305 继业者 称 王/王国 并立 主线 可 据 铭文/钱币/古代 史家/研究；细节 为 复合",
      "attested_part": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W8 同批 席位（v8-writer-west-south）。约 -305 继业者 称 王/王国 初 立；不写 罗马 吞并 已 到；避免 希腊化=文明 恩赐/东方 堕落。"
  },
  "dossier": {
    "id": "dossier.west-asia-north-africa.seleucid-ptolemaic",
    "names": {
      "endonym": "Seleukidai / Ptolemaîoi（塞琉古 王国/托勒密 王国，约 -305 称 王）",
      "exonyms": [
        "塞琉古—托勒密"
      ],
      "period": "-305—约 -280（本席 当前；继业者 诸王 初立）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "约 -305 继业者 称 王/王国 并立 主线 可 据 铭文/钱币/古代 史家/研究；细节 为 复合",
      "attested_part": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-06"
    ],
    "production_facts": [
      "fact.seleucidptol.seleucidptol_305",
      "fact.seleucidptol.royal_land_revenue",
      "fact.seleucidptol.temple_cult_order"
    ],
    "relation_instances": [
      "relation.seleucidptol.royal_land_revenue",
      "relation.seleucidptol.city_privilege_exchange"
    ],
    "tradition_refs": [
      "tradition.seleucidptol.greek_polis_paideia",
      "tradition.seleucidptol.temple_cult_order"
    ],
    "actor_refs": [
      "actor.seleucidptol.seleucid_court",
      "actor.seleucidptol.ptolemaic_court",
      "actor.seleucidptol.greek_cities_army",
      "actor.seleucidptol.temple_peasants"
    ],
    "institution_refs": [
      "institution.seleucidptol.royal_administration",
      "institution.seleucidptol.alexandria_civic_estate"
    ],
    "internal_differences": [
      "王廷/军队/希腊 城市/包税人/神庙 祭司 上层 与 村社 农民/佃农/工匠/奴隶/妇女 权力/负担 不同",
      "族群/地区 差异：马其顿—希腊 城市 与 埃及/两河/叙利亚/犹太 村社/神庙；上层 与 下层 分化"
    ],
    "conflicts": [
      "王廷/包税人 vs 村社/神庙（租税/劳役/土地）；希腊 城市 vs 王权（自治/特许/税）；本土 祭司 vs 希腊 王权 崇拜/城市 文化"
    ],
    "external_links": [
      "托勒密 王国/塞琉古 王国 相互 竞争/安提柯 余部/罗马（后起 -2c—-1c）/帕提亚（后起）/埃及 南方 边地"
    ],
    "succession_graph": [
      {
        "from": "亚历山大 帝国 遗产/继业者 战争",
        "to": "seat.west-asia-north-africa.seleucid-ptolemaic",
        "type": "继业者 称 王（塞琉古/托勒密）",
        "year": -305,
        "note": "约 -305 塞琉古 一世/托勒密 一世 称 王；后起 罗马 -2c—-1c 吞并/帕提亚/萨珊/拜占庭"
      }
    ],
    "seat_refs": [
      "seat.west-asia-north-africa.seleucid-ptolemaic"
    ],
    "currents_by_era": [
      {
        "era": "B2",
        "year_start": -305,
        "year_end": -280,
        "current_ref": "current.seleucidptol.diadochi_kingship",
        "note": "继业者 称王/王国 初立；入口 active"
      }
    ],
    "sources": [
      {
        "label": "Peter Green, Alexander to Actium: The Historical Evolution of the Hellenistic Age (University of California Press, 1990)",
        "note": "希腊化 时代 通史/继业者/王国/城市/王权 崇拜"
      },
      {
        "label": "Susan Sherwin-White & Amélie Kuhrt, From Samarkhand to Sardis: A New Approach to the Seleucid Empire (Duckworth, 1993)",
        "note": "塞琉古 帝国/王权/城市/神庙/地方 精英"
      },
      {
        "label": "Günther Hölbl, A History of the Ptolemaic Empire (Routledge, 2001)",
        "note": "托勒密 埃及/王权/神庙/祭司/行政/经济"
      },
      {
        "label": "Roger S. Bagnall, The Administration of the Ptolemaic Possessions outside Egypt (Brill, 1976)",
        "note": "托勒密 行政/包税/土地/行省"
      },
      {
        "label": "F. W. Walbank, A. E. Astin, M. W. Frederiksen, R. M. Ogilvie (eds.), The Cambridge Ancient History, Vol. VII Part 1: The Hellenistic World (Cambridge University Press, 1984)",
        "note": "希腊化 世界/继业者/王国 制度 综合"
      }
    ],
    "evidence": [
      {
        "id": "ev.seleucidptol.dossier.-305",
        "statement": "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
        "evidence_status": "debated",
        "source_refs": [
          "Green 1990",
          "Sherwin-White & Kuhrt 1993",
          "Hölbl 2001"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.seleucidptol.-305",
        "note": "称 王 年代（约 -305/-304）/塞琉古—托勒密 疆界/安条克 建城 年代/王权崇拜 程度 有 争议"
      }
    ],
    "source_confidence": "contested",
    "recorded_by": [
      {
        "who": "王廷/希腊 城市/神庙 祭司/后起 希腊—罗马 史家",
        "perspective": "王权/希腊 城市/王权 崇拜/希腊化 叙事",
        "note": "铭文/纸莎草/钱币 多 由 王廷/城市/上层 书 写；需 与 考古/村社 研 究 对 读。"
      }
    ],
    "silences": [
      {
        "who": "村社 农民/佃农/工匠/奴隶/妇女/下层 祭司",
        "what": "其 租税/劳役/家庭/身体/迁徙/抵抗",
        "why": "铭文/纸莎草 多 由 王廷/城市/上层 书写",
        "evidence_status": "inferred",
        "recorded_by": [
          "铭文/纸莎草/考古",
          "现代 古代史/埃及学 研究"
        ],
        "perspective": "不能把 村社/农民/奴隶/妇女 当 同质/被动/停滞。"
      }
    ],
    "silences_note": "上述“沉默”是记录视角的结构性偏差；本包以铭文/纸莎草/考古/研究间接勾勒，不假造其声音。",
    "counterfactual_marks": [
      "若 约 -305 继业者 未 称 王/未 并 立，东 地中海 王国 格局 可 能 不同"
    ],
    "must_not_collapse": [
      "不 能 把 约 -305 写 成 罗马 吞并 已 到（-2c—-1c 罗马/帕提亚/萨珊/拜占庭 未 发 生）；不写 希腊化=文明 恩赐/东方 堕落/埃及=托勒密 单一/希腊 城市=民主 理想/绝 对 独 断"
    ],
    "key_debates": [
      "继业者 称 王 年代（约 -305/-304）/塞琉古—托勒密 疆界/安条克 建城 年代/王权 崇拜 程度/希腊化 性质（文明 恩赐 论 争议）"
    ],
    "sensitivity_notes": [
      [
        "村社 农民/佃农/工匠/奴隶/妇女：不 美化/不 自然 化/不 写 停滞；写 负担/差异/抵 抗/能 动",
        "族群/文化：不写 希腊化=文明 恩赐/东方 堕落；埃及/两河/叙利亚/犹太 传统 能 动/互 动；不 把 本土 祭司 当 被 动"
      ]
    ],
    "avoid_list": [
      "罗马 吞并/帕提亚/萨珊/拜占庭 已 发 生；希腊化=文明 恩赐/东方 堕落/埃及=托勒密 单一/希腊 城市=民主 理想/绝对 独断/封 建 停滞"
    ],
    "notes": "只 覆 盖 约 -305 入口；后 起 罗马/帕提亚/萨珊/拜占庭 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.seleucidptol.seleucid_court",
        "name": "塞琉古 一世（Seleukos I）—塞琉古 王廷/马其顿—希腊 军队（约 -305 称 王）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "identity": "塞琉古 一世/塞琉古 王廷/军队；约 -305 称 王，据 叙利亚/两河",
          "org": "塞琉古 王廷/军队/希腊 城市"
        },
        "resources": [
          "王权/军队/战象/王田/铸币/城市 特许"
        ],
        "organization": {
          "type": "塞琉古 王廷/军队/希腊 城市",
          "reach": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "note": "非 现代 国家；王 依赖 军队/希腊 城市/本土 祭司/包税人"
        },
        "channels": [
          "王令/城市 特许/王室 土地 赐封/铸币/祭仪/婚姻 联盟"
        ],
        "exit_options": [
          "战败/被 刺/王位 被 夺"
        ],
        "venues": [
          "venue.seleucidptol.antioch_court"
        ],
        "demands": [
          "军队 军饷/土地；希腊 城市 公民 特权；本土 祭司 认可"
        ],
        "red_lines": [
          "军队 哗变/城市 集体 抗税/祭司 拒绝 祭仪"
        ],
        "posture": "以 战功/军队/城市 特许/本土 祭司 合作 维持 王权；受 军队/城市/祭司 约束",
        "alliances": [
          "希腊 城市 公民",
          "本土 神庙 祭司"
        ],
        "rivals": [
          "托勒密 王国/安提柯 余部/罗马（后起）"
        ],
        "evidence": [
          {
            "id": "ev.actor.seleucidptol.1",
            "statement": "塞琉古 一世/塞琉古 王廷/军队；约 -305 称 王，据 叙利亚/两河",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不作 希腊化=文明 恩赐/东方 堕落；王 受 军队/城市/祭司 约束"
      },
      {
        "id": "actor.seleucidptol.ptolemaic_court",
        "name": "托勒密 一世（Ptolemaios I）—托勒密 王廷/亚历山大里亚（约 -305 称 王）",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "identity": "托勒密 一世/托勒密 王廷；约 -305 称 王，据 埃及",
          "org": "托勒密 王廷/亚历山大里亚/希腊 城市"
        },
        "resources": [
          "王权/军队/舰队/尼罗河 谷物/王田/铸币/亚历山大里亚 港"
        ],
        "organization": {
          "type": "托勒密 王廷/亚历山大里亚/希腊 城市",
          "reach": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "note": "非 现代 国家；王 依赖 军队/希腊 城市/本土 祭司/包税人"
        },
        "channels": [
          "王令/诺姆 官 吏/王田/包税/神庙 赐赠/王权崇拜"
        ],
        "exit_options": [
          "战败/被 刺/王位 内斗"
        ],
        "venues": [
          "venue.seleucidptol.antioch_court"
        ],
        "demands": [
          "军队/舰队；希腊 城市 公民；埃及 祭司 认可；包税人 合作"
        ],
        "red_lines": [
          "军队 哗变/祭司 争议/地方 起义"
        ],
        "posture": "以 舰队/军队/王田/包税/亚历山大里亚 城市/埃及 祭司 合作 维持 王权",
        "alliances": [
          "希腊 城市 公民",
          "埃及 神庙 祭司"
        ],
        "rivals": [
          "塞琉古 王国/安提柯 余部/罗马（后起）"
        ],
        "evidence": [
          {
            "id": "ev.actor.seleucidptol.2",
            "statement": "托勒密 一世/托勒密 王廷；约 -305 称 王，据 埃及",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不写 埃及=托勒密 单一/希腊化=文明 恩赐；本土 祭司 与 埃及人 有 能动性"
      },
      {
        "id": "actor.seleucidptol.greek_cities_army",
        "name": "希腊 城市 公民/马其顿—希腊 军队/殖民 城市/包税人/商人",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "identity": "希腊 城市 公民/军队/包税人/商人；城市 特许/公民 权/军 事 服 务/贸易",
          "org": "希腊 城市/殖民 城市/包税 网络/商 路"
        },
        "resources": [
          "公民 权/城市 特许/军 事 技 能/贸易/信用/希腊 语/城市 自治"
        ],
        "organization": {
          "type": "希腊 城市/殖民 城市/包税 网络/商 路",
          "reach": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "note": "非 现代 国家；王 依赖 军队/希腊 城市/本土 祭司/包税人"
        },
        "channels": [
          "公民 大会/城市 使节/请 愿/军 事 服 务/包税/贸易"
        ],
        "exit_options": [
          "迁 往 他 城市/改 投 他 王/退 出 包税"
        ],
        "venues": [
          "venue.seleucidptol.antioch_court"
        ],
        "demands": [
          "王 的 特许/公民 权/保护/免税/土地/港 口"
        ],
        "red_lines": [
          "王 夺 城市 自治/任意 加 税/破坏 特许"
        ],
        "posture": "以 城市 公民 权/贸易/包税/军 事 服 务 换 王 的 保护/特许；与 王廷/祭司 合作/拉锯",
        "alliances": [
          "塞琉古/托勒密 王廷"
        ],
        "rivals": [
          "本土 神庙/村社/其 他 城市/包税 竞争 者"
        ],
        "evidence": [
          {
            "id": "ev.actor.seleucidptol.3",
            "statement": "希腊 城市 公民/军队/包税人/商人；城市 特许/公民 权/军 事 服 务/贸易",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不把 希腊 城市 当 铁板/民主 理想 化；有 阶层/派 系/依附 王 权"
      },
      {
        "id": "actor.seleucidptol.temple_peasants",
        "name": "埃及/叙利亚 村社 农民/佃农/神庙 祭司/工匠/奴隶/犹太人",
        "archetype": "producer",
        "position": {
          "region": "OZ-06",
          "relation_instance_refs": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "identity": "埃及/叙利亚/两河 村社 农民/佃农/工匠/奴隶/妇女/本土 祭司/犹太人；租税/劳役/祭仪/手工 业",
          "org": "村社/神庙 地产/诺姆/家 族/族 群 社群"
        },
        "resources": [
          "谷物/纸莎草/亚麻/劳 力/手工业/地方 知识/神庙 土地"
        ],
        "organization": {
          "type": "村社/神庙 地产/诺姆/家 族/族 群 社群",
          "reach": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "note": "非 现代 国家；王 依赖 军队/希腊 城市/本土 祭司/包税人"
        },
        "channels": [
          "交 租税/请 愿/逃 匿/迁徙/神庙 祈 求/地方 起义"
        ],
        "exit_options": [
          "逃 匿/迁 徙/投 靠 神庙/改 投 他 王"
        ],
        "venues": [
          "venue.seleucidptol.antioch_court"
        ],
        "demands": [
          "王/神庙/包税人 的 保护/减 税/水 利/祭仪 秩序/自 治 空间"
        ],
        "red_lines": [
          "过 重 租税/强 征/夺 地/亵 渎 神庙"
        ],
        "posture": "以 村社/神庙 组织 生产/祭仪；向 王廷/包税人/神庙 纳 租税/劳役；遇 重 压 逃 匿/抗 税/起 义",
        "alliances": [
          "本土 神庙 祭司"
        ],
        "rivals": [
          "王廷 税 吏/包税人/希腊 城市 上层/地 方 豪强"
        ],
        "evidence": [
          {
            "id": "ev.actor.seleucidptol.4",
            "statement": "埃及/叙利亚/两河 村社 农民/佃农/工匠/奴隶/妇女/本土 祭司/犹太人；租税/劳役/祭仪/手工 业",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不写 东方=堕落/被动/单 一；写 埃及人/犹太人/叙利亚人 差异/能动/抵抗"
      }
    ],
    "relations": [
      {
        "id": "relation.seleucidptol.royal_land_revenue",
        "region_id": "OZ-06",
        "sector": "王廷/包税人—村社/神庙—王田/租税/劳役（约 -305）",
        "type": "王廷—村社/神庙—租税/劳役",
        "fields": {
          "possession_control": "王田/村社/神庙 地；王 以 赐封/包税/殖民 城市 介入",
          "labor_coercion_consent": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "surplus_extraction": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "王 以 战功/马其顿 王统/王权崇拜/城市 建置/地方 神 认可 得 正当性；军队/希腊 城市/本土 祭司 合作；抗税/逃匿/迁徙/地方 起义/王位 内斗"
        },
        "terms": [
          "村社/神庙：谷物/劳役/租税/顺从；王廷：保护/水 利/祭仪 认可/部分 免税"
        ],
        "predominance": {
          "status": "塞琉古/托勒密 王廷—马其顿—希腊 军队—城市 公民—本土 祭司/包税人",
          "basis": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "royal_talents",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.seleucidptol.seleucidptol_305"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "抗税/逃匿/迁徙/地方 起义/王位 内斗"
        ],
        "recent_changes": [
          "-305 入口 变化"
        ],
        "sources": [
          "Green 1990"
        ],
        "notes": "不作 亚 细 亚 停滞/东方 堕落；村社/神庙 有 差异/议 价/抵抗"
      },
      {
        "id": "relation.seleucidptol.city_privilege_exchange",
        "region_id": "OZ-06",
        "sector": "王—希腊 城市—特许/公民 权/税/军 事 服 务（约 -305）",
        "type": "王—希腊 城市—特许—忠诚/税收",
        "fields": {
          "possession_control": "王田/村社/神庙 地；王 以 赐封/包税/殖民 城市 介入",
          "labor_coercion_consent": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "surplus_extraction": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "王 以 战功/马其顿 王统/王权崇拜/城市 建置/地方 神 认可 得 正当性；军队/希腊 城市/本土 祭司 合作；抗税/逃匿/迁徙/地方 起义/王位 内斗"
        },
        "terms": [
          "希腊 城市：公民 权/自治 空间/税/军 事 服 务；王：特许/保护/港 口/土地"
        ],
        "predominance": {
          "status": "塞琉古/托勒密 王廷—马其顿—希腊 军队—城市 公民—本土 祭司/包税人",
          "basis": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "settlement": {
          "region": "OZ-06",
          "register": "royal_talents",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.seleucidptol.seleucidptol_305"
          ],
          "note": "估算/模拟：约 一成五；校准口径。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "抗税/逃匿/迁徙/地方 起义/王位 内斗"
        ],
        "recent_changes": [
          "-305 入口 变化"
        ],
        "sources": [
          "Green 1990"
        ],
        "notes": "不写 希腊 城市=民主/文明 恩赐；城市 有 阶层/派 系/依附 王 权"
      }
    ],
    "institutions": [
      {
        "id": "institution.seleucidptol.royal_administration",
        "type": "塞琉古/托勒密 王廷—军队—诺姆/行省 官 吏—包税人—王田（约 -305 初 立）",
        "carrier": "王/王廷/马其顿—希腊 军 官/诺姆 官 吏/包税人",
        "rules": [
          "王 以 王令/军 队/王田/包税/城市 特许/神庙 赐赠 治 理；需 军 队/希腊 城市/本土 祭司/包税人 配合"
        ],
        "resources": [
          "王权/军队/王室 土地/税收/文书"
        ],
        "venue_refs": [
          "venue.seleucidptol.antioch_court"
        ],
        "creation_conditions": [
          "seleucidptol_diadochi_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.seleucidptol.1",
            "statement": "塞琉古/托勒密 王廷—军队—诺姆/行省 官 吏—包税人—王田（约 -305 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "王廷/军队/城市 上层/祭司 上层",
              "who_bears": "村社 农民/佃农/工匠/奴隶/妇女",
              "evidence": "Green 1990",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "王廷/军队/城市 上层/祭司 上层",
              "who_bears": "村社 农民/佃农/工匠/奴隶/妇女",
              "evidence": "Green 1990",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 罗马/拜占庭 精英",
              "who_bears": "本土 祭司 下层/农民/地方 精英",
              "evidence": "Green 1990",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/包税人/地方 豪强",
              "who_bears": "村社/农民/王廷",
              "evidence": "Green 1990",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作 绝对 独断/现代 官僚；王 受 军队/城市/祭司 约束"
      },
      {
        "id": "institution.seleucidptol.alexandria_civic_estate",
        "type": "亚历山大里亚/希腊 城市 公民—城市 特许/公民 大会/神庙—学校/贸易（约 -305）",
        "carrier": "希腊 城市 公民/包税人/商人/神庙 祭司",
        "rules": [
          "城市 以 公民 大会/特许/税/贸易 管 理；王 确认 特许/公民 权，换 税/忠诚"
        ],
        "resources": [
          "王权/军队/王室 土地/税收/文书"
        ],
        "venue_refs": [
          "venue.seleucidptol.alexandria_court"
        ],
        "creation_conditions": [
          "seleucidptol_city_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.inst.seleucidptol.2",
            "statement": "亚历山大里亚/希腊 城市 公民—城市 特许/公民 大会/神庙—学校/贸易（约 -305）",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "王廷/军队/城市 上层/祭司 上层",
              "who_bears": "村社 农民/佃农/工匠/奴隶/妇女",
              "evidence": "Green 1990",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "王廷/军队/城市 上层/祭司 上层",
              "who_bears": "村社 农民/佃农/工匠/奴隶/妇女",
              "evidence": "Green 1990",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 罗马/拜占庭 精英",
              "who_bears": "本土 祭司 下层/农民/地方 精英",
              "evidence": "Green 1990",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/包税人/地方 豪强",
              "who_bears": "村社/农民/王廷",
              "evidence": "Green 1990",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不写 希腊 城市=民主 理想/文明 恩赐；有 阶层/派 系/依附 王 权"
      }
    ],
    "venues": [
      {
        "id": "venue.seleucidptol.antioch_court",
        "name": "安条克 王廷/军 营/行省 官 吏 会 议（约 -305 后 建）",
        "who_enters": [
          "王/王族/军 官/诺姆 官 吏/包税人/希腊 城市 使节/祭司"
        ],
        "procedure": [
          "王令/军 事 会 议/城 市 特许/王田 登 记/祭仪"
        ],
        "veto_points": [
          "军 队 哗 变/王 位 内斗/城市 抗 税/祭司 争议"
        ],
        "scope": "叙利亚—两河/东方 行省；约 -305 初 兴",
        "records_leakage": {
          "records": "铭文/钱币/纸莎草/古代 史家（后起）/研究",
          "leakage": "多 由 王廷/希腊 城市/上层 书 写；村社/农民/奴隶/妇女 少 记录"
        },
        "active_when": [
          "seleucidptol_diadochi_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.seleucidptol.1",
            "statement": "安条克 王廷/军 营/行省 官 吏 会 议（约 -305 后 建）",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不写 王廷=绝 对 独 断"
      },
      {
        "id": "venue.seleucidptol.alexandria_court",
        "name": "亚历山大里亚 王宫/港 口/缪 斯 学 园/神庙（约 -305 后 建）",
        "who_enters": [
          "托勒密 王/王族/军 官/希腊 学者/祭司/商人/使 节"
        ],
        "procedure": [
          "王令/王田/包税/神庙 赐赠/学 术 庇 护/王权崇拜/港 口 贸易"
        ],
        "veto_points": [
          "军 队/舰 队 哗变/祭司 争议/城市 派 系/王 位 内斗"
        ],
        "scope": "埃及/亚历山大里亚；约 -305 初 兴",
        "records_leakage": {
          "records": "纸莎草/铭文/钱币/古代 史家/研究",
          "leakage": "多 由 王廷/希腊 精英/上层 祭司 书 写；农民/工匠/奴隶/妇女 少 记录"
        },
        "active_when": [
          "seleucidptol_city_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.seleucidptol.2",
            "statement": "亚历山大里亚 王宫/港 口/缪 斯 学 园/神庙（约 -305 后 建）",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "notes": "不写 亚历山大里亚=希腊 文明 恩赐 单一；与 埃及 神庙/本土 文化 互动"
      }
    ],
    "traditions": [
      {
        "id": "tradition.seleucidptol.greek_polis_paideia",
        "local_name": "Hellēnismos / paideia（希腊 语言/城市 公民 文化/哲学）",
        "category": "classics",
        "provenance": {
          "period": "约 -800—希腊 化 时 代（希腊 哲学/修辞/城市 公民 制；约 -305 前后）",
          "era_band": "B2",
          "year_start": -800,
          "year_end": -100,
          "region": "OZ-06（叙利亚—美索不达米亚（安条克）/埃及—亚历山大里亚）"
        },
        "texts": {
          "oral": [
            "荷 马 史 诗/修辞/哲学 口 传"
          ],
          "written": [
            "希 腊 哲学/史 学/诗/语 法/城市 法 令/铭文"
          ]
        },
        "symbols": [
          "希腊 语/城 市/公民 权/缪 斯 学 园/王 权 崇拜"
        ],
        "concepts": [
          "paideia/公民/城 市 自治/王 权/哲学"
        ],
        "carriers": [
          "希腊 学者/修辞 家/公民/城市 精英/宫廷 文人"
        ],
        "institutions": [
          "institution.seleucidptol.royal_administration",
          "institution.seleucidptol.alexandria_civic_estate"
        ],
        "status": {
          "state": "王廷/希腊 城市 精英 主导（约 -305；与 埃及/两河/犹太 传统 并存）",
          "evidence": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "reinterpretation_evidence": [
          [
            "王廷 以 希腊 语/城市 制度/学 术 庇 护 塑 王 权；本 地 精英 参与/改 写"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Green 1990"
        ],
        "linked_currents": [
          "current.seleucidptol.diadochi_kingship",
          "current.seleucidptol.greek_city_privilege"
        ],
        "misreadings": [
          "“希腊化=文明 恩赐/希 腊 文化 单 一”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "path": "亚历山大 帝国 → 约 -305 塞琉古/托勒密 称 王 → 罗马 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.seleucid-ptolemaic"
          ],
          "year_window": [
            -305
          ]
        },
        "notes": "不写 希腊化=文明 恩赐/单 一 文化；与 埃及/两河/犹太 传统 互 动"
      },
      {
        "id": "tradition.seleucidptol.temple_cult_order",
        "local_name": "埃及/两河/叙利亚 神庙 祭 仪 与 祭司 传统（阿 蒙/伊 西 斯/马 尔 杜 克 等）",
        "category": "religion",
        "provenance": {
          "period": "长期（埃及/两河 神庙 与 祭仪；约 -305 前后）",
          "era_band": "B2",
          "year_start": -2000,
          "year_end": -100,
          "region": "OZ-06（叙利亚—美索不达米亚（安条克）/埃及—亚历山大里亚）"
        },
        "texts": {
          "oral": [
            "祭 仪/赞 诗/口 传"
          ],
          "written": [
            "神庙 铭文/祭 仪 文 书/祭司 传 统/埃 及 象 形 文 与 希 腊 语 铭文"
          ]
        },
        "symbols": [
          "神 像/神 庙/祭 仪/王 权 献 祭"
        ],
        "concepts": [
          "神 意/庙 产/祭 仪/王 权 神 圣 化/来 世"
        ],
        "carriers": [
          "本土 祭司/神庙 书 吏/信 众/王 廷"
        ],
        "institutions": [
          "institution.seleucidptol.royal_administration",
          "institution.seleucidptol.alexandria_civic_estate"
        ],
        "status": {
          "state": "本土 神庙/祭司 主 导（约 -305；王 廷 尊 重/拉拢）",
          "evidence": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "reinterpretation_evidence": [
          [
            "王 以 向 神庙 赐赠/祭 仪/王 权 献 祭 得 本 土 祭司 认可；祭司 撰 铭 文 赞 王"
          ]
        ],
        "translation_chain": [
          {}
        ],
        "sources": [
          "Green 1990"
        ],
        "linked_currents": [
          "current.seleucidptol.diadochi_kingship",
          "current.seleucidptol.greek_city_privilege"
        ],
        "misreadings": [
          "“东方 神庙=迷 信/停 滞/被 动”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "path": "亚历山大 帝国 → 约 -305 塞琉古/托勒密 称 王 → 罗马 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.seleucid-ptolemaic"
          ],
          "year_window": [
            -305
          ]
        },
        "notes": "不写 东方 神庙=堕落/迷信/被动；本 土 祭司 有 能动 性/谈 判"
      }
    ],
    "currents": [
      {
        "id": "current.seleucidptol.diadochi_kingship",
        "context": {
          "region": "OZ-06",
          "era": "B2",
          "year": -305,
          "band_id": "B2",
          "seat": "seat.west-asia-north-africa.seleucid-ptolemaic",
          "society": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "conditions": [
            "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
            "塞琉古/托勒密 王廷—马其顿—希腊 军队—城市 公民—本土 祭司/包税人"
          ],
          "carriers": [
            "塞琉古 一世/托勒密 一世/马其顿—希腊 王廷"
          ]
        },
        "local_name": "Diadochoi–basileia（继业者—王 权 秩 序）",
        "gloss": "约 -305 继业者 诸王 称 王：塞琉古/托勒密 以 战功/王 统/王权崇拜/城市/祭司 建 王国",
        "claims": {
          "authority": "马其顿—希腊 王 以 军队/殖民 城市/包税/地方 祭司/官僚 治 多族群 王国；受 军队/希腊 城市/神庙/地方 精英 约束",
          "obligation": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "wealth_labor": "埃及 尼罗河 谷物/纸莎草/包税；叙利亚/两河 商路/港口/土地；铸币/希腊 城市/神庙 经济",
          "family_gender": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "sacred_ritual": "希腊 诸神/王权崇拜；埃及 阿蒙/伊西斯；两河/叙利亚 神；犹太 一神 信仰；希腊 哲学/城市 教育",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.seleucidptol.greek_polis_paideia",
            "tradition.seleucidptol.temple_cult_order"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Green 1990 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.seleucidptol.seleucidptol_305"
          ]
        },
        "linked_traditions": [
          "tradition.seleucidptol.greek_polis_paideia",
          "tradition.seleucidptol.temple_cult_order"
        ],
        "interface_hooks": [],
        "carriers": [
          "塞琉古 一世/托勒密 一世/马其顿—希腊 王廷"
        ],
        "organizations": [
          "塞琉古 一世/托勒密 一世/马其顿—希腊 王廷"
        ],
        "institutions": [
          "institution.seleucidptol.royal_administration",
          "institution.seleucidptol.alexandria_civic_estate"
        ],
        "channels": [
          "Diadochoi–basileia（继业者—王 权 秩 序）"
        ],
        "patrons": [
          "王 廷/军队"
        ],
        "actions": [
          "称 王/战 争/建 城/铸币/王 权 崇 拜/赐赠 神庙"
        ],
        "texts_slogans": [
          "Basileus（王）/王 号"
        ],
        "stance_to": {
          "relation": "王廷—城市/神庙/村社：保护/特许/赐赠 换 租税/忠诚/正统",
          "goal": "以 战功/王权崇拜/城市—祭司 联盟 维持 继业者 王国",
          "policy": "支持 在行 王权崇拜/神庙 惯例；支持 入口 王田 登记"
        },
        "allies": [
          "希腊 城市 公民",
          "本土 神庙 祭司"
        ],
        "opponents": [
          "安提柯 余部/其 他 继业者/罗马（后起）"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "王族/军 官/城市/祭司 派 系"
        ],
        "recent_evidence": [
          "铭文/钱币/古代 史家/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 约 -305 继业者 称 王/王国 并立"
        ],
        "status": {
          "state": "organized（-305；入口 当前）",
          "evidence": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "sources": [
          "Green 1990"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "path": "亚历山大 帝国 → 约 -305 塞琉古/托勒密 称 王 → 罗马 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.seleucid-ptolemaic"
          ],
          "year_window": [
            -305
          ]
        },
        "notes": "不写 希腊化=文明 恩 赐/东方 堕 落；约 -305 仅 初 立"
      },
      {
        "id": "current.seleucidptol.greek_city_privilege",
        "context": {
          "region": "OZ-06",
          "era": "B2",
          "year": -305,
          "band_id": "B2",
          "seat": "seat.west-asia-north-africa.seleucid-ptolemaic",
          "society": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "conditions": [
            "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
            "塞琉古/托勒密 王廷—马其顿—希腊 军队—城市 公民—本土 祭司/包税人"
          ],
          "carriers": [
            "希腊 城市 公民/军 队/包税人/商人/殖民 城市"
          ]
        },
        "local_name": "Polis–特权 秩 序（希腊 城市 公民/特许 秩 序）",
        "gloss": "希腊 城市 以 公民 权/城市 特许/贸 易/军 事 服 务 换 王 的 保护/免税；包税人/商人 中介",
        "claims": {
          "authority": "马其顿—希腊 王 以 军队/殖民 城市/包税/地方 祭司/官僚 治 多族群 王国；受 军队/希腊 城市/神庙/地方 精英 约束",
          "obligation": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "wealth_labor": "埃及 尼罗河 谷物/纸莎草/包税；叙利亚/两河 商路/港口/土地；铸币/希腊 城市/神庙 经济",
          "family_gender": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "sacred_ritual": "希腊 诸神/王权崇拜；埃及 阿蒙/伊西斯；两河/叙利亚 神；犹太 一神 信仰；希腊 哲学/城市 教育",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.seleucidptol.greek_polis_paideia",
            "tradition.seleucidptol.temple_cult_order"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Green 1990 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.seleucidptol.seleucidptol_305"
          ]
        },
        "linked_traditions": [
          "tradition.seleucidptol.greek_polis_paideia",
          "tradition.seleucidptol.temple_cult_order"
        ],
        "interface_hooks": [],
        "carriers": [
          "希腊 城市 公民/军 队/包税人/商人/殖民 城市"
        ],
        "organizations": [
          "希腊 城市 公民/军 队/包税人/商人/殖民 城市"
        ],
        "institutions": [
          "institution.seleucidptol.royal_administration",
          "institution.seleucidptol.alexandria_civic_estate"
        ],
        "channels": [
          "Polis–特权 秩 序（希腊 城市 公民/特许 秩 序）"
        ],
        "patrons": [
          "王 廷/城市 精英"
        ],
        "actions": [
          "公民 大会/城市 特许/贸易/包税/军 事 服 务"
        ],
        "texts_slogans": [
          "公 民 权/特许 铭文/城 市 法令"
        ],
        "stance_to": {
          "relation": "王廷—城市/神庙/村社：保护/特许/赐赠 换 租税/忠诚/正统",
          "goal": "以 战功/王权崇拜/城市—祭司 联盟 维持 继业者 王国",
          "policy": "支持 在行 王权崇拜/神庙 惯例；支持 入口 王田 登记"
        },
        "allies": [
          "塞琉古/托勒密 王廷"
        ],
        "opponents": [
          "本土 神庙/村社 竞 争/其 他 城市"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "城市 富 户/平 民/派 系"
        ],
        "recent_evidence": [
          "铭文/纸莎草/研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 约 -305 继业者 称 王/王国 并立"
        ],
        "status": {
          "state": "organized（-305；入口 当前）",
          "evidence": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "sources": [
          "Green 1990"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "path": "亚历山大 帝国 → 约 -305 塞琉古/托勒密 称 王 → 罗马 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.seleucid-ptolemaic"
          ],
          "year_window": [
            -305
          ]
        },
        "notes": "不把 希腊 城市 当 民 主 理想/铁 板；有 阶 层/派 系/依附 王 权"
      },
      {
        "id": "current.seleucidptol.roman_conquest",
        "context": {
          "region": "OZ-06",
          "era": "B2",
          "year": -305,
          "band_id": "B2",
          "seat": "seat.west-asia-north-africa.seleucid-ptolemaic",
          "society": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "conditions": [
            "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
            "塞琉古/托勒密 王廷—马其顿—希腊 军队—城市 公民—本土 祭司/包税人"
          ],
          "carriers": [
            "罗马 共和 国/军 团/行 省 总督"
          ]
        },
        "local_name": "Roman 征 服（罗马 -2c—-1c 后 起）",
        "gloss": "罗马 -2c—-1c 逐步 吞并 塞琉古/托勒密 王国；后 起/条 件 性；约 -305 未 发 生",
        "claims": {
          "authority": "马其顿—希腊 王 以 军队/殖民 城市/包税/地方 祭司/官僚 治 多族群 王国；受 军队/希腊 城市/神庙/地方 精英 约束",
          "obligation": "埃及/叙利亚 农民/佃农/工匠 纳 租税/劳役；神庙 劳工/奴隶；希腊 城市 公民/工匠/商人",
          "wealth_labor": "埃及 尼罗河 谷物/纸莎草/包税；叙利亚/两河 商路/港口/土地；铸币/希腊 城市/神庙 经济",
          "family_gender": "约 -305 继业者 王国：马其顿/希腊 王—军队—希腊 城市 公民—东方 神庙/祭司/村社—犹太人",
          "sacred_ritual": "希腊 诸神/王权崇拜；埃及 阿蒙/伊西斯；两河/叙利亚 神；犹太 一神 信仰；希腊 哲学/城市 教育",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.seleucidptol.greek_polis_paideia",
            "tradition.seleucidptol.temple_cult_order"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Green 1990 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.seleucidptol.seleucidptol_305"
          ]
        },
        "linked_traditions": [
          "tradition.seleucidptol.greek_polis_paideia",
          "tradition.seleucidptol.temple_cult_order"
        ],
        "interface_hooks": [],
        "carriers": [
          "罗马 共和 国/军 团/行 省 总督"
        ],
        "organizations": [
          "罗马 共和 国/军 团/行 省 总督"
        ],
        "institutions": [
          "institution.seleucidptol.royal_administration",
          "institution.seleucidptol.alexandria_civic_estate"
        ],
        "channels": [
          "Roman 征 服（罗马 -2c—-1c 后 起）"
        ],
        "patrons": [
          "罗马 共和 国/军 团/行 省 总督"
        ],
        "actions": [
          "罗马 -2c—-1c 逐步 吞并 塞琉古/托勒密 王国；后 起/条 件 性；约 -305 未 发 生"
        ],
        "texts_slogans": [
          "Roman 征 服（罗马 -2c—-1c 后 起）"
        ],
        "stance_to": {
          "relation": "王廷—城市/神庙/村社：保护/特许/赐赠 换 租税/忠诚/正统",
          "goal": "以 战功/王权崇拜/城市—祭司 联盟 维持 继业者 王国",
          "policy": "支持 在行 王权崇拜/神庙 惯例；支持 入口 王田 登记"
        },
        "allies": [],
        "opponents": [],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "王廷/地方/宗教 派系"
        ],
        "recent_evidence": [
          "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        ],
        "appears_if": [
          "seleucidptol_roman_conditions"
        ],
        "cannot_if": [],
        "status": {
          "state": "latent（后起/条件性）",
          "evidence": "铭文/纸莎草/钱币/古代 史家（后起）/考古/研究"
        },
        "sources": [
          "Green 1990"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "叙利亚—两河/埃及—尼罗河 核心；边地 行省 有限",
          "path": "亚历山大 帝国 → 约 -305 塞琉古/托勒密 称 王 → 罗马 后起",
          "seat_refs": [
            "seat.west-asia-north-africa.seleucid-ptolemaic"
          ],
          "year_window": [
            -305
          ]
        },
        "notes": "latent；约 -305 不 写 罗马 已 到；不 写 罗马=必 然 征 服"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.seleucidptol.parthian_rise_candidate",
        "local_name": "Parthia 帕 提 亚 兴 起（-3c 后 起/条 件 性）",
        "gloss": "-3c 帕 提 亚（阿 尔 沙 息 斯）兴 起/脱 离 塞琉古；后 起/条 件 性；约 -305 未 发 生",
        "carriers": [
          "帕 提 亚 部 族/阿 尔 沙 息 斯 家 族/骑 兵"
        ],
        "conditions": [
          "-3c 后 起；约 -305 未 发 生"
        ],
        "appears_if": [
          "seleucidptol_parthian_conditions"
        ],
        "sources": [
          "Green 1990"
        ],
        "notes": "候 选 人（条 件 性 后 起）；约 -305 不 写 已 发 生"
      }
    ],
    "programs": [
      {
        "program_id": "program.seleucidptol.diadochi_kingship_program",
        "emic_name": "Basileia–Diadochoi（继业者 称 王 与 王国 初 立）",
        "gloss": "约 -305 以 称 王/战 功/王 统/王 权 崇 拜/城 市/神 庙 建 塞琉古—托勒密 王 国",
        "source_current_refs": [
          "current.seleucidptol.diadochi_kingship",
          "current.seleucidptol.greek_city_privilege"
        ],
        "tradition_refs": [
          "tradition.seleucidptol.greek_polis_paideia",
          "tradition.seleucidptol.temple_cult_order"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "继 业 者 需 军队/城 市/祭 司 承 认 其 王 权 与 领 土",
        "claims": [
          "以 战 功/王 统/王 权 崇 拜/城 市—神 庙 联 盟 建 王 国"
        ],
        "goals": [
          {
            "claim": "确 立 王 号/领 土/军 队 忠 诚 与 城 市/祭 司 合 作",
            "priority": "首要"
          }
        ],
        "means": [
          "称 王/战 争/建 城/铸 币/王 权 崇 拜/神 庙 赐 赠"
        ],
        "timetable": "-305—-265；罗马 -2c—-1c 吞并/帕提亚/萨珊/拜占庭 后起",
        "supporters": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "bearers": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court"
        ],
        "organizations": [
          "塞琉古 一世（Seleukos I）—塞琉古 王廷/马其顿—希腊 军队（约 -305 称 王）"
        ],
        "patrons": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "beneficiaries": [
          "actor.seleucidptol.seleucid_court"
        ],
        "burden_bearers": [
          "actor.seleucidptol.temple_peasants"
        ],
        "opponents": [
          "安 提 柯 余 部/其 他 继 业 者"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "G": [
            "goal_cluster.seleucidptol.diadochi_order"
          ],
          "P": [
            "policy.seleucidptol.royal_land_tax_registry",
            "policy.seleucidptol.city_cult_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.royal_land_revenue",
            "fact.seleucidptol.temple_cult_order"
          ],
          "cannot_if": [
            "无 约 -305 继业者 称 王/王国 并立"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.seleucidptol.1",
            "statement": "约 -305 以 称 王/战 功/王 统/王 权 崇 拜/城 市/神 庙 建 塞琉古—托勒密 王 国",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "-305—-265",
          "era_band": "B2",
          "year_start": -305,
          "year_end": -265,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不写 希 腊 化=文 明 恩 赐/东 方 堕 落；约 -305 仅 初 立"
      },
      {
        "program_id": "program.seleucidptol.greek_city_royal_land_order",
        "emic_name": "Polis–chōra–hierá（城 市—王 田—神 庙 秩 序）",
        "gloss": "以 希 腊 城 市 特 许/王 田/包 税/神 庙 赐 赠/本 土 祭 司 合 作 维 持 王 国 税 收 与 正 统",
        "source_current_refs": [
          "current.seleucidptol.greek_city_privilege",
          "current.seleucidptol.diadochi_kingship"
        ],
        "tradition_refs": [
          "tradition.seleucidptol.greek_polis_paideia",
          "tradition.seleucidptol.temple_cult_order"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "王 国 需 城 市/包 税/神 庙/村 社 合 作 以 取 租 税/劳 役 与 正 统",
        "claims": [
          "城 市 特 许/王 田/包 税/神 庙 赐 赠 为 王 国 财 政 与 正 统 基 础"
        ],
        "goals": [
          {
            "claim": "以 城 市 特 许/王 田/包 税/神 庙 赐 赠 协 调 王—城 市—神 庙",
            "priority": "首要"
          }
        ],
        "means": [
          "特 许/王 田/包 税/神 庙 赐 赠/王 权 崇 拜"
        ],
        "timetable": "-305—-265；罗马 -2c—-1c 吞并/帕提亚/萨珊/拜占庭 后起",
        "supporters": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "bearers": [
          "actor.seleucidptol.seleucid_court"
        ],
        "organizations": [
          "塞琉古 一世（Seleukos I）—塞琉古 王廷/马其顿—希腊 军队（约 -305 称 王）"
        ],
        "patrons": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "beneficiaries": [
          "actor.seleucidptol.seleucid_court"
        ],
        "burden_bearers": [
          "actor.seleucidptol.temple_peasants"
        ],
        "opponents": [],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.seleucidptol.royal_land_revenue",
            "relation.seleucidptol.city_privilege_exchange"
          ],
          "G": [
            "goal_cluster.seleucidptol.diadochi_order"
          ],
          "P": [
            "policy.seleucidptol.royal_land_tax_registry",
            "policy.seleucidptol.city_cult_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.royal_land_revenue",
            "fact.seleucidptol.temple_cult_order"
          ],
          "cannot_if": [
            "无 约 -305 继业者 称 王/王国 并立"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.seleucidptol.2",
            "statement": "以 希 腊 城 市 特 许/王 田/包 税/神 庙 赐 赠/本 土 祭 司 合 作 维 持 王 国 税 收 与 正 统",
            "evidence_status": "debated",
            "source_refs": [
              "Green 1990",
              "Sherwin-White & Kuhrt 1993"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "emergent",
        "provenance": {
          "period": "-305—-265",
          "era_band": "B2",
          "year_start": -305,
          "year_end": -265,
          "region": "OZ-06",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不 写 东 方=堕 落/被 动；村 社/神 庙 有 差 异/议 价/抵 抗"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.seleucidptol.diadochi_order",
        "seat_ref": "seat.west-asia-north-africa.seleucid-ptolemaic",
        "statement": "约 -305 建 立 继 业 者 王 国 秩 序：塞琉古/托勒密 王 权—军 队—希 腊 城 市—本 土 神 庙/村 社 联 盟；以 战 功/王 权 崇 拜/包 税/赐 赠 维 系",
        "genealogy": {
          "program_refs": [
            "program.seleucidptol.diadochi_kingship_program",
            "program.seleucidptol.greek_city_royal_land_order"
          ],
          "current_refs": [
            "current.seleucidptol.diadochi_kingship",
            "current.seleucidptol.greek_city_privilege"
          ],
          "tradition_refs": [
            "tradition.seleucidptol.greek_polis_paideia",
            "tradition.seleucidptol.temple_cult_order"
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
            "亚历山大 帝国 遗产/继业者 战争"
          ]
        },
        "supporters": [
          "actor.seleucidptol.seleucid_court"
        ],
        "payers": [
          "actor.seleucidptol.temple_peasants"
        ],
        "opponents": [
          "安 提 柯 余 部/其 他 继 业 者"
        ],
        "promise": "王 以 战 功/保 护/城 市 特 许/神 庙 赐 赠/王 权 崇 拜 换 军 队 忠 诚/城 市 合 作/祭 司 认 可/村 社 租 税",
        "criteria": [
          {
            "criterion": "约 -305 塞琉古/托勒密 称 王",
            "test": "fact.seleucidptol.seleucidptol_305"
          },
          {
            "criterion": "王 田/租 税 与 城 市 特 许/神 庙 祭 仪 在 行",
            "test": "fact.seleucidptol.royal_land_revenue"
          }
        ],
        "tensions": [
          "王 权 集 权 vs 希 腊 城 市/神 庙 自 治",
          "希 腊 王 权 与 本 土 祭 司/埃 及/犹 太 传 统"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 约 -305 称 王 读 作 继 业 者 多 方 联 盟 建 设 而 非 文 明 恩 赐/堕 落"
        ],
        "deviation_cost": {
          "coalition": "王廷—城市/神庙/村社：保护/特许/赐赠 换 租税/忠诚/正统",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Green 1990"
        ],
        "horizon": "-305—约 -280；后起 罗马 -2c—-1c/帕提亚/萨珊/拜占庭",
        "notes": "不写 希 腊 化=文明 恩 赐/东 方 堕 落/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.seleucidptol.royal_land_tax_registry",
        "domain": "tax_corvee",
        "name": "王 田/包 税 登 记 与 城 市 特 许 协 调（入口 可 提 执 行 模 板）",
        "proposed_by": "actor.seleucidptol.seleucid_court",
        "forum_requirements": [
          "venue.seleucidptol.antioch_court"
        ],
        "vetoes": [
          "军队 哗变/城市 抗税/祭司 争议/王位 内斗"
        ],
        "executors": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "clauses": [
          "王 廷 遣 官 吏/书 吏 登 记 王 田/村 社/神 庙 地/包 税，协 调 希 腊 城 市 特 许 与 赋 役"
        ],
        "payments": {
          "who_pays": [
            "村社 农民/佃农/工匠/奴隶（租税/劳役/登记 成本）"
          ],
          "who_benefits": [
            "王廷/军队/希腊 城市 上层/包税人"
          ],
          "unaccounted": [
            "妇女/儿童/奴隶 的 劳役/登记 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "王廷/包税人/城市 上层 截留/加征；村社/土著 下层 负担 重"
        ],
        "conditions": [
          "seleucidptol_diadochi_order_holds",
          "seleucidptol_city_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "王 田/包 税 登 记 与 城 市 特 许 协 调（入口 可 提 执 行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
            "outcome": "王 田/包 税 登 记 与 城 市 特 许 协 调（入口 可 提 执 行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Green 1990"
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
            "B2"
          ],
          "years": [
            -305
          ],
          "facts": [
            "seleucidptol_diadochi_order_holds",
            "seleucidptol_city_order_holds"
          ],
          "note": "入口 年 -305 当前；后起 条件性。"
        },
        "program_refs": [
          "program.seleucidptol.diadochi_kingship_program",
          "program.seleucidptol.greek_city_royal_land_order"
        ],
        "sources": [
          "Green 1990"
        ],
        "notes": "W8 入口 可 提 执行 模板（未 在 行）；数 额 为 估 算/示意。",
        "execution": {
          "executor": "actor.seleucidptol.seleucid_court",
          "requires": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.royal_land_revenue"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "royal_talents",
              "op": "add",
              "value": 2000,
              "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）"
            }
          ]
        }
      },
      {
        "id": "policy.seleucidptol.city_cult_custom",
        "domain": "religion",
        "name": "王 权 崇 拜/神 庙 赐 赠 惯 例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.seleucidptol.ptolemaic_court",
        "forum_requirements": [
          "venue.seleucidptol.alexandria_court"
        ],
        "vetoes": [
          "军队 哗变/城市 抗税/祭司 争议/王位 内斗"
        ],
        "executors": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court"
        ],
        "clauses": [
          "依 惯例 拨付/执行；以 赐赠/祭仪/保护 换 正统/合作。"
        ],
        "payments": {
          "who_pays": [
            "村社/下层（劳役/布施 成本）"
          ],
          "who_benefits": [
            "王廷/上层/神庙"
          ],
          "unaccounted": [
            "妇女/儿童/奴隶 的 劳役/照护 成本"
          ]
        },
        "delays": [
          "入口 年 初兴：劳力/季节/地方 合作 需 时。"
        ],
        "distortion_directions": [
          "王廷/包税人/城市 上层 截留/加征；村社/土著 下层 负担 重"
        ],
        "conditions": [
          "seleucidptol_diadochi_order_holds",
          "seleucidptol_temple_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "王 权 崇 拜/神 庙 赐 赠 惯 例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/美索不达米亚，托勒密 据 埃及—亚历山大里亚；继业者 诸国 并立",
            "outcome": "王 权 崇 拜/神 庙 赐 赠 惯 例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Green 1990"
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
            "B2"
          ],
          "years": [
            -305
          ],
          "facts": [
            "seleucidptol_diadochi_order_holds",
            "seleucidptol_temple_order_holds"
          ],
          "note": "入口 年 -305 当前；后起 条件性。"
        },
        "program_refs": [
          "program.seleucidptol.diadochi_kingship_program",
          "program.seleucidptol.greek_city_royal_land_order"
        ],
        "sources": [
          "Green 1990"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.seleucidptol.ptolemaic_court",
          "requires": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.temple_cult_order"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "royal_talents",
              "op": "add",
              "value": 1500,
              "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.seleucidptol.dynastic_cult_patronage",
        "clauseId": "clause.seleucidptol.dynastic_cult_patronage",
        "policyRef": "policy.seleucidptol.city_cult_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": -305,
        "proposedBy": "actor.seleucidptol.ptolemaic_court",
        "forum": "venue.seleucidptol.alexandria_court",
        "executors": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.temple_peasants"
        ],
        "payments": {
          "who_pays": [
            "村社 农民/佃农/工匠/奴隶（布施/劳役）"
          ],
          "who_benefits": [
            "王廷/军队/神庙 祭司/城市 上层"
          ],
          "unaccounted": [
            "妇女/儿童/奴隶 的 供养/劳役 成本"
          ]
        },
        "delays": [
          {
            "years": 0,
            "note": "-305 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "王廷/包税人/城市 上层 截留/加征；村社/土著 下层 负担 重"
        ],
        "program_refs": [
          "program.seleucidptol.diadochi_kingship_program",
          "program.seleucidptol.greek_city_royal_land_order"
        ],
        "evidence_refs": [
          "Green 1990"
        ],
        "execution": {
          "executor": "actor.seleucidptol.ptolemaic_court",
          "requires": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.temple_cult_order"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "royal_talents",
              "op": "add",
              "value": 1200,
              "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "in-force 条款（约 -305 王 权 崇 拜/神 庙 赐 赠 惯例）；每年 执行；policyRef 指向 入口 外 的 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.seleucidptol.village_tithe",
        "obligationId": "obligation.seleucidptol.village_tithe",
        "instance": "relation.seleucidptol.royal_land_revenue",
        "type": "王 廷/包 税 人—村 社/神 庙—租 税/劳 役（约 -305）",
        "terms": "村 社 农 民/佃 农/工 匠/奴 隶 按 收 获/惯 例 向 王 廷/包 税 人/神 庙 纳 租 税/劳 役",
        "status": "active",
        "addedYear": -305,
        "execution": {
          "executor": "actor.seleucidptol.seleucid_court",
          "requires": [
            "fact.seleucidptol.seleucidptol_305",
            "fact.seleucidptol.royal_land_revenue"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-06",
              "register": "nile_grain_artabas",
              "op": "add",
              "value": 3000,
              "unit": "artaba（谷物，估算/模拟；W9 校准口径）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution；村 社/下 层 负 担 更 重。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.seleucidptol.village_burden",
        "who_orders": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court"
        ],
        "who_executes": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court",
          "actor.seleucidptol.greek_cities_army"
        ],
        "who_bears": [
          "actor.seleucidptol.temple_peasants"
        ],
        "harms": [
          "村社 农民/佃农/工匠/奴隶/妇女 的 租税/劳役/布施 成本"
        ],
        "magnitude": {
          "basis": "约 -305 埃及/叙利亚；人口/产出/税额 无 统计；按 村社/神庙 估算"
        },
        "distribution": "按 阶层/族群/性别 分层：王廷/军队/希腊 城市 上层/包税人/神庙 祭司 上层 得 土地/租税/特许/祭仪；农民/佃农/工匠/奴隶/妇女 承担",
        "text_concise": "约 -305 继业者 王国 成本 落 村社 农民/佃农/工匠/奴隶/妇女；王/军队/城市/祭司 上层 得 租税/土地/祭仪/特许",
        "text_explicit": "约 -305 塞琉古/托勒密 称 王；王廷—军队—希腊 城市—本土 神庙 秩序 初 立：王/王廷/军队/城市 上层/包税人/祭司 上层 得 土地/租税/特许/祭仪；村社 农民/佃农/工匠/奴隶/妇女 承担 租税/劳役/布施；条件性结果，不写 希腊化=文明 恩赐。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Green 1990"
        ],
        "contestation": [
          "约 -305 人口/产出/税额 无 统计；称王 年代 有 争议"
        ],
        "memory": {
          "narrative": "继业者/希腊化 记忆；后世 以 文明 恩赐 或 东方 堕落 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "王廷/军队/城市/祭司 上层 的 租税/土地/祭仪（估算）"
          ],
          "uncounted": [
            "村社/农民/佃农/工匠/奴隶/妇女 的 劳役/布施/成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.seleucidptol.seleucidptol_305",
        "region_id": "OZ-06",
        "domain": "约 -305 继业者 王国：王权/军队/城市/祭司/包税",
        "aspect": "organization",
        "statement": "约 -305 塞琉古 一世 与 托勒密 一世 相继 称 王；塞琉古 据 叙利亚/两河，托勒密 据 埃及—亚历山大里亚（传统/争议）",
        "evidence": "铭文/钱币/古代 史家（后起）/研究；称王 年代 有 争议",
        "carrier": [
          "actor.seleucidptol.seleucid_court",
          "actor.seleucidptol.ptolemaic_court"
        ],
        "constraint": "王 权 初 立 受 军队/希腊 城市/神庙 祭司/地方 精英 约束",
        "trend": {
          "direction": "improving",
          "evidence": "约 -305 初 立；后起 罗马/帕提亚 条件性"
        },
        "valid_from": -305,
        "valid_to": -265,
        "sources": [
          "Green 1990"
        ],
        "notes": "不写 罗马 已 到"
      },
      {
        "id": "fact.seleucidptol.royal_land_revenue",
        "region_id": "OZ-06",
        "domain": "约 -305 继业者 王国：王权/军队/城市/祭司/包税",
        "aspect": "people",
        "statement": "王田/村社/神庙 地；王廷/包税人 向 农民/佃农 征 租税/劳役；希腊 城市 享 特许",
        "evidence": "纸莎草/铭文/研究",
        "carrier": [
          "actor.seleucidptol.temple_peasants"
        ],
        "constraint": "村社/神庙 有 差异/议价/抵抗；下层/妇女/奴隶 负担 更重",
        "trend": {
          "direction": "stable",
          "evidence": "约 -305 王田/包税 秩序；后起 变化"
        },
        "valid_from": -305,
        "valid_to": -265,
        "sources": [
          "Green 1990"
        ],
        "notes": "不作 亚细亚 停滞/东方 堕落"
      },
      {
        "id": "fact.seleucidptol.temple_cult_order",
        "region_id": "OZ-06",
        "domain": "约 -305 继业者 王国：王权/军队/城市/祭司/包税",
        "aspect": "knowledge",
        "statement": "埃及/两河/叙利亚 神庙 祭司 以 祭仪/王权 崇拜 助 王权；王 向 神庙 赐赠/祭仪 得 认可",
        "evidence": "铭文/纸莎草/考古/研究",
        "carrier": [
          "actor.seleucidptol.temple_peasants"
        ],
        "constraint": "本土 祭司 有 能动性/谈判；与 希腊 城市/王权 崇拜 并存/张力",
        "trend": {
          "direction": "stable",
          "evidence": "约 -305 神庙/祭司 秩序；后起 变化"
        },
        "valid_from": -305,
        "valid_to": -265,
        "sources": [
          "Green 1990"
        ],
        "notes": "不写 东方 神庙=迷信/停滞/被动"
      }
    ],
    "registers": [
      {
        "region": "OZ-06",
        "register": "royal_talents",
        "value": 40000,
        "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）",
        "year": -305,
        "note": "约 -305 王廷/城市 塔兰特 流动（估算/模拟；W9 校准口径）。"
      },
      {
        "region": "OZ-06",
        "register": "nile_grain_artabas",
        "value": 600000,
        "unit": "artaba（谷物，估算/模拟；W9 校准口径）",
        "year": -305,
        "note": "约 -305 尼罗河 谷物 产出/仓储（估算/模拟；W9 校准口径）。"
      }
    ],
    "flows": [
      {
        "id": "flow.seleucidptol.royal_rent",
        "region": "OZ-06",
        "register": "royal_talents",
        "op": "add",
        "value": 1200,
        "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.seleucidptol.royal_land_revenue"
        ],
        "startYear": -305,
        "endYear": -225,
        "note": "约 -305—前 225 王田/城市 租税（估算；W9 校准口径）。"
      },
      {
        "id": "flow.seleucidptol.nile_harvest",
        "region": "OZ-06",
        "register": "nile_grain_artabas",
        "op": "add",
        "value": 4000,
        "unit": "artaba（谷物，估算/模拟；W9 校准口径）",
        "requires": [
          "fact.seleucidptol.royal_land_revenue"
        ],
        "startYear": -305,
        "endYear": -225,
        "note": "约 -305—前 225 尼罗河 谷物 产出（估算；W9 校准口径）。"
      }
    ],
    "conditions": {
      "seleucidptol_diadochi_order_holds": true,
      "seleucidptol_city_order_holds": true,
      "seleucidptol_temple_order_holds": true,
      "seleucidptol_army_order_holds": true,
      "seleucidptol_city_resistance": false,
      "seleucidptol_roman_conditions": false,
      "seleucidptol_parthian_conditions": false,
      "seleucidptol_dynastic_war": false,
      "seleucidptol_drought": false
    },
    "events": [
      {
        "id": "event.seleucidptol.diadochi_kingship_305",
        "name": "继业者 称 王：塞琉古/托勒密 的 王 号/领土/城市—祭司 选择（约 -305）",
        "summary": "约 -305 塞琉古 一世/托勒密 一世 相继 称 王：行 王 权 崇拜/铸币/向 希腊 城市 与 本土 神庙 赐赠/求 认可；军队/城市/祭司 各 有 负担 与 选择。",
        "trigger": {
          "appears_if": [
            "seleucidptol_diadochi_order_holds"
          ],
          "windowYears": 1,
          "once": true,
          "severity": "minor",
          "ignorable": true
        },
        "options": [
          {
            "id": "assume_kingship_charter_cities",
            "label": "称 王/铸 币，向 希腊 城市 与 神庙 赐 赠/求 祭司 认可",
            "text": "塞琉古/托勒密 称 王，铸 币/行 王 权 崇拜，向 希腊 城市 特许/向 本土 神庙 赐赠；王 权 正 统 上 升，村社 承 担 布施/劳役 成本。",
            "executor": "actor.seleucidptol.seleucid_court",
            "effects": [
              {
                "hook": "change_register",
                "params": {
                  "region": "OZ-06",
                  "register": "royal_talents",
                  "op": "add",
                  "value": 300,
                  "unit": "塔兰特（税/军饷，估算/模拟；W9 校准口径）"
                }
              }
            ],
            "H": {
              "who_orders": "塞琉古/托勒密 王廷",
              "who_executes": "王廷/军队/希腊 城市/神庙 祭司",
              "who_bears": [
                "村社 农民/佃农/工匠/奴隶/妇女"
              ],
              "harms": [
                "称王/铸币/赐赠/祭仪 的 租税/劳役/布施 成本"
              ],
              "text_concise": "继业者 称王/铸币/赐赠 城市 与 神庙；royal_talents 增，王 权/正统 上 升，村社/下层 承 担 成本",
              "text_explicit": "约 -305 塞琉古/托勒密 称王，铸币/行 王权 崇拜，向 希腊 城市 赐 特许/向 本土 神庙 赐赠 求 认可；royal_talents 增（估算），王廷/军队/城市 上层/祭司 上层 得 利，村社 农民/佃农/工匠/奴隶/妇女 承担 布施/劳役 成本；条件性结果。",
              "mechanism_effects": [
                "change_register"
              ],
              "evidence_refs": [
                "Green 1990",
                "Hölbl 2001"
              ]
            }
          },
          {
            "id": "defer_kingship_consolidate",
            "label": "缓 称 王，先 巩 固 军队/领 土",
            "text": "继业者 暂 缓 称 王，先 巩 固 军队/领 土/城市 合作；王 号 与 王 权 崇 拜 未 立，希腊 城市/本土 祭司 观 望。",
            "effects": [
              {
                "hook": "set_flag",
                "params": {
                  "key": "seleucidptol.event.kingship_delayed",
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
                "key": "seleucidptol.event.kingship_ignored",
                "value": true
              }
            }
          ],
          "H": {
            "who_orders": "塞琉古/托勒密 王廷",
            "who_executes": "王廷/军队/城市 官 吏",
            "who_bears": [
              "村社 农民/佃农/工匠/奴隶/妇女"
            ],
            "harms": [
              "称王 延 宕，王 权/正统 未 立，村社 承 担 额外 不确定 性"
            ],
            "text_concise": "继业者 称 王 未 及 时 决 断；王 号/正统/城市—祭司 联盟 延 宕，村社/下层 承 担 不 确定 性",
            "text_explicit": "约 -305 塞琉古/托勒密 未 及 时 称 王；王 权/正统 未 立，希腊 城市/本土 祭司/包税人 观 望，村社 农民/佃农/工匠/奴隶/妇女 承担 额外 不确定 性；条件性 结果。",
            "mechanism_effects": [
              "set_flag"
            ],
            "evidence_refs": [
              "Green 1990"
            ]
          }
        },
        "evidence_refs": [
          "Green 1990",
          "Sherwin-White & Kuhrt 1993",
          "Hölbl 2001"
        ]
      }
    ]
  }
};
export { SEAT_PACK };
export default SEAT_PACK;
