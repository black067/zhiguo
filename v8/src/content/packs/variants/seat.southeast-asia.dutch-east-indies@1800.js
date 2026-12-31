// W10 多年入口变体（v8-writer-west-south）：seat.southeast-asia.dutch-east-indies @ 1800；仅新增变体文件，未改 base/其他。
// 导出 SEAT_VARIANT={seat,dossier,objects}；字段/规则/对象合同同 canonical；数值为估算/模拟。
const SEAT_VARIANT = {
  "seat": {
    "id": "seat.southeast-asia.dutch-east-indies",
    "dossier_ref": "dossier.southeast-asia.dutch-east-indies.1800",
    "area_era_ref": "OZ-05-B5",
    "start_year": 1800,
    "entry_year": 1800,
    "entry_period": "E9",
    "arena": {
      "forums": [
        "巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民：任免/财政/仪式/军事",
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
      "巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏",
      "爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人",
      "爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民"
    ],
    "initial_goal_cluster_refs": [
      "goal_cluster.nlindies1800.nl1800_order"
    ],
    "initial_current_refs": [
      "current.nlindies1800.dutch_state_colonial_order",
      "current.nlindies1800.java_regent_tax_order"
    ],
    "in_force_policies": [
      "clause.nlindies1800.regent_custom_share"
    ],
    "actor_refs": [
      "actor.nlindies1800.dutch_colonial_state",
      "actor.nlindies1800.batavia_chinese_traders",
      "actor.nlindies1800.javanese_regents_priyayi",
      "actor.nlindies1800.java_peasants_laborers"
    ],
    "entry_card": {
      "who_rules": "1800 巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人 共治",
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
        "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立"
      ],
      "paths": [
        "巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民：保护/租税/仪式 互赖"
      ],
      "regions": [
        "OZ-05（OZ-05-B5；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））"
      ],
      "world_mode": "historical_mixed"
    },
    "horizon": "1800—约1811（荷 兰 政 府 接 管/巴 达 维 亚；后起 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1945）",
    "visibility": "public",
    "composite_note": "1800 主线 有 史料/研究 据；细节 复合。",
    "evidence": [
      {
        "id": "ev.nlindies1800.seat.1800",
        "statement": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
        "evidence_status": "debated",
        "source_refs": [
          "Raffles 1817",
          "Fasseur 1992"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.nlindies1800.1800",
        "note": "1800 年代/人物/制度 细节 有 争议"
      }
    ],
    "composite_mark": {
      "type": "mixed",
      "reason": "1800 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "source_confidence": "contested",
    "notes": "W10 变体（1800 荷兰 政府 接管；base 1602 VOC 未动）。不写 1830 强迫种植/1945 已到；来源 Raffles/Fasseur/Ricklefs/Taylor/Van Niel。",
    "name": "荷属东印度（1800）"
  },
  "dossier": {
    "id": "dossier.southeast-asia.dutch-east-indies.1800",
    "names": {
      "endonym": "Nederlandsch-Indië / Gouvernement Oost-Indië（荷 属 东 印 度；1800 荷 兰 政 府）",
      "exonyms": [
        "荷属东印度"
      ],
      "period": "1800—约1811（本席 当前；荷 兰 政 府/巴 达 维 亚；后起 1830 强 迫 种 植/1945 独 立）"
    },
    "composite_mark": {
      "type": "mixed",
      "reason": "1800 该年 主线 可据 史料/研究；细节 复合",
      "attested_part": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究",
      "composite_part": "具体 年代/人物/仪式 细节/人口/产出 为 复合"
    },
    "real_name_status": "debated",
    "composite_provenance": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究",
    "prototype_refs": [],
    "basis": "earth-historical",
    "fictionalization_note": "不使用 虚构 人物；1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西）） 等 人物/年代/仪式 细节 标 为 传统/争议/复合。",
    "region_refs": [
      "OZ-05"
    ],
    "production_facts": [
      "fact.nlindies1800.nl1800_1800",
      "fact.nlindies1800.nl1800_tax"
    ],
    "relation_instances": [
      "relation.nlindies1800.land_tax_cultivation",
      "relation.nlindies1800.chinese_regent_trade"
    ],
    "tradition_refs": [
      "tradition.nlindies1800.javanese_islam_tradition",
      "tradition.nlindies1800.dutch_mercantile_colonial_law"
    ],
    "actor_refs": [
      "actor.nlindies1800.dutch_colonial_state",
      "actor.nlindies1800.batavia_chinese_traders",
      "actor.nlindies1800.javanese_regents_priyayi",
      "actor.nlindies1800.java_peasants_laborers"
    ],
    "institution_refs": [
      "institution.nlindies1800.batavia_colonial_gouvernement"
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
        "from": "VOC（荷 兰 东 印 度 公 司，1602—1799）/巴 达 维 亚（1619）/班 达 屠 杀（1621）/爪 哇 沿 海 贸 易/1740 华 人 事 件",
        "to": "seat.southeast-asia.dutch-east-indies",
        "type": "荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立",
        "year": 1800,
        "note": "1800 入口；后起 条件性"
      }
    ],
    "seat_refs": [
      "seat.southeast-asia.dutch-east-indies"
    ],
    "currents_by_era": [
      {
        "era": "B5",
        "year_start": 1800,
        "year_end": 1840,
        "current_ref": "current.nlindies1800.dutch_state_colonial_order",
        "note": "荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立 入口 active"
      }
    ],
    "sources": [
      {
        "label": "Thomas Stamford Raffles, The History of Java (1817; 2 vols.)",
        "type": "primary",
        "note": "英 国 殖 民 官 员 同 期 著 述/爪 哇 社 会/土 侯/村 社/贸 易（一 手 同 期 观 察，需 批 判 使 用）。"
      },
      {
        "label": "Cornelis Fasseur, The Politics of Colonial Exploitation: Java, the Dutch, and the Cultivation System (trans. R. E. Elson & Ary Kraal, Cornell Southeast Asia Program, 1992)",
        "type": "secondary",
        "note": "荷 兰 殖 民 剥 削/爪 哇/强 迫 种 植 前 史/土 侯/村 社。"
      },
      {
        "label": "M. C. Ricklefs, A History of Modern Indonesia since c. 1200 (4th ed., Palgrave Macmillan, 2008)",
        "type": "secondary",
        "note": "印 尼 通 史/VOC 解 散/1800 荷 兰 政 府/爪 哇/殖 民 国 家。"
      },
      {
        "label": "Jean Gelman Taylor, The Social World of Batavia: Europeans and Eurasians in Colonial Indonesia (University of Wisconsin Press, 1983)",
        "type": "secondary",
        "note": "巴 达 维 亚 殖 民 社 会/族 群/华 人/土 侯/家 庭/文 化。"
      },
      {
        "label": "Robert Van Niel, Java under the Cultivation System (KITLV Press, 1992)",
        "type": "secondary",
        "note": "爪 哇 强 迫 种 植 制/村 社/土 侯/劳 役/殖 民 财 政。"
      }
    ],
    "evidence": [
      {
        "id": "ev.nlindies1800.dossier.1800",
        "statement": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
        "evidence_status": "debated",
        "source_refs": [
          "Raffles 1817",
          "Fasseur 1992",
          "Ricklefs 2008"
        ]
      }
    ],
    "disputes": [
      {
        "id": "dispute.nlindies1800.1800",
        "note": "1800 年代/人物/制度 细节 有 争议"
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
      "若 1800 未发生 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立，走向 可能 不同"
    ],
    "must_not_collapse": [
      "1800 不 写 1830 强 迫 种 植/丹 德 尔 斯 1808/英 国 占 领 1811—16/1945 独 立 已 到；不 写 殖 民=文 明 恩 赐/荷 兰=单一 进 步/农 民=被 动/土 侯=单一 合 作/华 人=单一 商 人/绝 对 独 断"
    ],
    "key_debates": [
      "VOC 解 散/荷 兰 政 府 接 管 年 代（1799/1800）/巴 达 维 亚 殖 民 国 家 形 成/土 侯/华 人/包 税 角 色/1830 强 迫 种 植 起 源 有 争 议"
    ],
    "sensitivity_notes": [
      [
        "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女/外 岛 居 民：不 写 被 动/单一/受 益 者 单 一；写 租 税/实 物/劳 役/兵 役/强 制 交 纳/逃 匿/怠 工/起 义/能 动",
        "土 侯/华 人/荷 兰 王 朝/殖 民：不 写 殖 民=文 明 恩 赐/荷 兰=单一 进 步/土 侯=单一 合 作/华 人=单一 商 人 或 异 教 威 胁/爪 哇 农 民=被 动；写 合 作/张 力/差 异/复 合/争 议/暴 力"
      ]
    ],
    "avoid_list": [
      "丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植 制/1870 土 地 法/1945 独 立 已 发生"
    ],
    "notes": "只覆盖 1800 荷兰 政府 接管 入口；后起 丹德尔斯/英国 占领/1830 强迫种植/1870 土地法/1945 独立 全 latent/candidate/avoid。"
  },
  "objects": {
    "actors": [
      {
        "id": "actor.nlindies1800.dutch_colonial_state",
        "name": "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏",
        "archetype": "ruling_coalition",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "identity": "荷 兰 王 国/巴 达 维 亚 政 府/总 督/殖 民 官 吏；VOC 1799 解 散 后 接 管 东 印 度",
          "org": "巴 达 维 亚 政 府/荷 兰 王 国/殖 民 官 吏/军 队/舰 队/殖 民 法 律"
        },
        "resources": [
          "王 室 主 权/军 队/舰 队/巴 达 维 亚/税 收/港 口/条 约/法 律"
        ],
        "organization": {
          "type": "巴 达 维 亚 政 府/荷 兰 王 国/殖 民 官 吏/军 队/舰 队/殖 民 法 律",
          "reach": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "总 督 令/王 室 令/法 律/条 约/征 税/包 税/军 事/外 交/任 命 土 侯"
        ],
        "exit_options": [
          "战 败/被 撤 换/被 英 国 占 领/荷 兰 王 室 改 革/殖 民 地 丧 失（1945 后 起）"
        ],
        "venues": [
          "venue.nlindies1800.batavia_castle"
        ],
        "demands": [
          "荷 兰 王 室/殖 民 部/巴 达 维 亚 官 吏/军 队；土 侯 中 介 征 税/劳 役；华 人 甲 必 丹/包 税 人 合 作；农 民 租 税/实 物/劳 役"
        ],
        "red_lines": [
          "土 侯 叛 离/华 人/农 民 抗 税/起 义/奴 隶 逃 亡/英 国 威 胁/荷 兰 王 室 干 预"
        ],
        "posture": "以 荷 兰 王 室 主 权/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人 甲 必 丹/包 税/港 口 税 治 殖 民 地；受 荷 兰 王 室/殖 民 官 吏/土 侯/华 人/农 民/英 国 约 束",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.nlindies1800.1",
            "statement": "荷 兰 王 国/巴 达 维 亚 政 府/总 督/殖 民 官 吏；VOC 1799 解 散 后 接 管 东 印 度",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "notes": "以 荷 兰 王 室 主 权/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人 甲 必 丹/包 税/港 口 税 治 殖 民 地；受 荷 兰 王 室/殖 民 官 吏/土 侯/华 人/农 民/英 国 约 束"
      },
      {
        "id": "actor.nlindies1800.batavia_chinese_traders",
        "name": "华 人 甲 必 丹/华 商/包 税 人/阿 拉 伯/印 度 商 人/华 人 劳 工",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "identity": "巴 达 维 亚/爪 哇 华 人 甲 必 丹/华 商/包 税 人/阿 拉 伯/印 度 商 人/华 人 劳 工；贸 易/包 税/信 贷/港 口 中 转",
          "org": "华 人 社 区（Peranakan/Totok）/甲 必 丹/商 人 网 络/包 税 网/港 口"
        },
        "resources": [
          "商 品/白 银/信 贷/商 路/港 口/包 税/劳 工/地方 人 脉"
        ],
        "organization": {
          "type": "华 人 社 区（Peranakan/Totok）/甲 必 丹/商 人 网 络/包 税 网/港 口",
          "reach": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "贸 易/包 税/信 贷/港 口 中 转/甲 必 丹/移 民/请 愿"
        ],
        "exit_options": [
          "被 限 制/被 屠 杀（1740 等）/迁 移/回 国/被 排 斥"
        ],
        "venues": [
          "venue.nlindies1800.batavia_castle"
        ],
        "demands": [
          "贸 易 利 益/包 税 利 益/居 住/甲 必 丹 头 衔/安 全"
        ],
        "red_lines": [
          "王 室/总 督 掠 夺/限 制 贸 易/排 斥/屠 杀/高 税"
        ],
        "posture": "以 贸 易/包 税/信 贷/港 口 中 转 与 荷 兰 王 朝/土 侯/华 人 社 区 周 旋；换 包 税/贸 易 许 可/居 住/甲 必 丹；既 合 作 又 被 限 制/暴 力 针 对",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.nlindies1800.2",
            "statement": "巴 达 维 亚/爪 哇 华 人 甲 必 丹/华 商/包 税 人/阿 拉 伯/印 度 商 人/华 人 劳 工；贸 易/包 税/信 贷/港 口 中 转",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "notes": "以 贸 易/包 税/信 贷/港 口 中 转 与 荷 兰 王 朝/土 侯/华 人 社 区 周 旋；换 包 税/贸 易 许 可/居 住/甲 必 丹；既 合 作 又 被 限 制/暴 力 针 对"
      },
      {
        "id": "actor.nlindies1800.javanese_regents_priyayi",
        "name": "爪 哇 土 侯（bupati）/priyayi/摄 政/村 社 首 领",
        "archetype": "intermediary_executor",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "identity": "爪 哇 土 侯/priyayi/摄 政/村 社 首 领；地 方 统 治/征 税/劳 役/调 解/祭 仪",
          "org": "爪 哇 土 侯 家 族/priyayi/村 社/卡 拉 顿（kraton）/地 方 精 英"
        },
        "resources": [
          "地 方 权 威/土 地/征 税/劳 役/人 口/地 方 知 识/调 解/宫 廷 礼 仪"
        ],
        "organization": {
          "type": "爪 哇 土 侯 家 族/priyayi/村 社/卡 拉 顿（kraton）/地 方 精 英",
          "reach": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "征 税/劳 役/调 解/村 社 征 调/对 荷 兰 谈 判/请 愿/附 庸 首 领"
        ],
        "exit_options": [
          "被 荷 兰 削 权/被 撤 职/被 边 缘 化/地 位 下 降/其 他 土 侯 竞 争"
        ],
        "venues": [
          "venue.nlindies1800.batavia_castle"
        ],
        "demands": [
          "地 方 权 力/地 位/土 地/收 入/宫 廷 礼 仪/自 治/荷 兰 承 认"
        ],
        "red_lines": [
          "荷 兰 夺 权/减 其 收 入/干 预 继 承/撤 换/征 调 过 重"
        ],
        "posture": "以 地 方 统 治/征 税/劳 役/调 解 为 荷 兰 王 朝 与 村 社 之 间 中 介；换 地 方 权 力/地 位/收 入/荷 兰 承 认；合 作/张 力/两 面 依 附",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.nlindies1800.3",
            "statement": "爪 哇 土 侯/priyayi/摄 政/村 社 首 领；地 方 统 治/征 税/劳 役/调 解/祭 仪",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "notes": "以 地 方 统 治/征 税/劳 役/调 解 为 荷 兰 王 朝 与 村 社 之 间 中 介；换 地 方 权 力/地 位/收 入/荷 兰 承 认；合 作/张 力/两 面 依 附"
      },
      {
        "id": "actor.nlindies1800.java_peasants_laborers",
        "name": "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女/外 岛 居 民",
        "archetype": "producer",
        "position": {
          "region": "OZ-05",
          "relation_instance_refs": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "identity": "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女/外 岛 居 民；水 稻/咖啡/糖/蓝 靛/租 税/实 物/劳 役/兵 役/贸 易",
          "org": "村 社/家 族/土 侯 属 民/种 植/港 口/家 庭"
        },
        "resources": [
          "谷 粮/咖 啡/糖/蓝 靛/劳 力/手 工/地 方 知 识/家 族 网 络"
        ],
        "organization": {
          "type": "村 社/家 族/土 侯 属 民/种 植/港 口/家 庭",
          "reach": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "note": "非 现代 国家；依赖 军队/中介/村社 合作"
        },
        "channels": [
          "交 租 税/实 物/劳 役/兵 役/强 制 交 纳/贸 易/请 愿/逃 匿/起 义"
        ],
        "exit_options": [
          "逃 匿/迁 徙/改 投 他 土 侯/罢 工/起 义（被 镇 压）/死 亡"
        ],
        "venues": [
          "venue.nlindies1800.batavia_castle"
        ],
        "demands": [
          "保 护/减 税/水 利/自 治/不 被 征 调/土 地/安 全"
        ],
        "red_lines": [
          "过 重 租 税/实 物/劳 役/兵 役/强 制 交 纳/掠 夺/奴 役"
        ],
        "posture": "以 村 社/家 族/种 植/港 口 组 织 生 产 与 贸 易；向 土 侯/荷 兰 王 朝/包 税 人 纳 租 税/实 物/劳 役；遇 重 压 逃 匿/怠 工/起 义/抵 抗",
        "alliances": [],
        "rivals": [],
        "evidence": [
          {
            "id": "ev.actor.nlindies1800.4",
            "statement": "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女/外 岛 居 民；水 稻/咖啡/糖/蓝 靛/租 税/实 物/劳 役/兵 役/贸 易",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "notes": "以 村 社/家 族/种 植/港 口 组 织 生 产 与 贸 易；向 土 侯/荷 兰 王 朝/包 税 人 纳 租 税/实 物/劳 役；遇 重 压 逃 匿/怠 工/起 义/抵 抗"
      }
    ],
    "relations": [
      {
        "id": "relation.nlindies1800.land_tax_cultivation",
        "region_id": "OZ-05",
        "sector": "荷 兰 王 朝/巴 达 维 亚/土 侯/包 税 人—爪 哇 村 社/农 民—租 税/实 物/劳 役/强 制 交 纳（1800）",
        "type": "荷 兰 王 朝/土 侯/包 税 人—村 社/农 民—租 税/实 物/劳 役",
        "fields": {
          "possession_control": "土 地 由 村 社/家 族 使 用；荷 兰 政 府/土 侯 以 号 称 王 室 土 地/租 税/包 税/强 制 交 纳/港 口 税 介 入",
          "labor_coercion_consent": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "surplus_extraction": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "荷 兰 王 国/巴 达 维 亚 政 府 以 王 室 主 权/条 约/武 力/土 侯 中 介/法 律/部 分 基 督 教 话 语 正 当 化 殖 民；受 荷 兰 王 室/殖 民 官 吏/土 侯/华 人/农 民/英 国 约 束；爪 哇 农 民 抗 税/逃 匿/怠 工/起 义/土 侯 抗 命/华 人 抗 争/奴 隶 逃 亡"
        },
        "terms": [
          "村 社/农 民/契 约 工/奴 隶/妇 女：水 稻/咖 啡/糖/蓝 靛/租 税/实 物/劳 役/兵 役；荷 兰 王 朝/土 侯：保 护/秩 序/土 地/部 分 减 税/自 治/市 场"
        ],
        "predominance": {
          "status": "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏—土 侯/priyayi/华 人 甲 必 丹/包 税 人—爪 哇 村 社 农 民/契 约 工/奴 隶/妇 女",
          "basis": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "batavia_guilders",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.nlindies1800.nl1800_1800"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "爪 哇 农 民 抗 税/逃 匿/怠 工/起 义/土 侯 抗 命/华 人 抗 争/奴 隶 逃 亡"
        ],
        "recent_changes": [
          "1800 入口 变化"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "notes": "不作 殖 民=文 明 恩 赐/荷 兰=单 一 进 步/农 民=被 动；写 强 制 交 纳/劳 役/差 异/抵抗/能 动"
      },
      {
        "id": "relation.nlindies1800.chinese_regent_trade",
        "region_id": "OZ-05",
        "sector": "荷 兰 王 朝/土 侯—华 人 甲 必 丹/华 商/包 税 人/阿 拉 伯/印 度 商 人—港 口 贸 易/包 税/信 贷/中 转（1800）",
        "type": "荷 兰 王 朝/土 侯—华 人/外 来 商 人—港 口 贸 易/包 税/信 贷",
        "fields": {
          "possession_control": "土 地 由 村 社/家 族 使 用；荷 兰 政 府/土 侯 以 号 称 王 室 土 地/租 税/包 税/强 制 交 纳/港 口 税 介 入",
          "labor_coercion_consent": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "surplus_extraction": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "exchange_credit_redistribution": "地方 市场/再分配",
          "membership_exit": "村社/身份/迁徙 受 限",
          "legitimation_opposition": "荷 兰 王 国/巴 达 维 亚 政 府 以 王 室 主 权/条 约/武 力/土 侯 中 介/法 律/部 分 基 督 教 话 语 正 当 化 殖 民；受 荷 兰 王 室/殖 民 官 吏/土 侯/华 人/农 民/英 国 约 束；爪 哇 农 民 抗 税/逃 匿/怠 工/起 义/土 侯 抗 命/华 人 抗 争/奴 隶 逃 亡"
        },
        "terms": [
          "华 人 甲 必 丹/华 商/包 税 人/阿 拉 伯/印 度 商 人：商 品/白 银/信 贷/商 路/港 口/包 税/劳 工；荷 兰 王 朝/土 侯：贸 易 许 可/包 税 权/保 护/限 制/排 斥/暴 力"
        ],
        "predominance": {
          "status": "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏—土 侯/priyayi/华 人 甲 必 丹/包 税 人—爪 哇 村 社 农 民/契 约 工/奴 隶/妇 女",
          "basis": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "settlement": {
          "region": "OZ-05",
          "register": "batavia_guilders",
          "rates": {
            "extraction": 0.15,
            "incentive": 0.5,
            "coercion": 0.2
          },
          "requires": [
            "fact.nlindies1800.nl1800_1800"
          ],
          "note": "估算/模拟：约 一成五；待核。"
        },
        "coexistence": "与 惯例/宗教/村社 并行",
        "reversal_paths": [
          "爪 哇 农 民 抗 税/逃 匿/怠 工/起 义/土 侯 抗 命/华 人 抗 争/奴 隶 逃 亡"
        ],
        "recent_changes": [
          "1800 入口 变化"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "notes": "不 写 华 人=单 一 商 人/异 教 威 胁/殖 民 恩 赐；写 华 人 社 区 差 异/能 动/被 限 制 与 屠 杀 记 忆"
      }
    ],
    "institutions": [
      {
        "id": "institution.nlindies1800.batavia_colonial_gouvernement",
        "type": "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏/土 侯 中 介/包 税/法 律—港 口/税 收/劳 役（1800 初 立）",
        "carrier": "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏/军 队/舰 队/土 侯/华 人 甲 必 丹",
        "rules": [
          "总 督/荷 兰 王 国 以 王 室 主 权/法 律/军 队/舰 队/条 约/土 侯 中 介/包 税/港 口 税 治 理 殖 民 地；需 土 侯/华 人/村 社 配 合"
        ],
        "resources": [
          "权威/收入/文书/人力"
        ],
        "venue_refs": [
          "venue.nlindies1800.batavia_castle"
        ],
        "creation_conditions": [
          "不作 殖 民=文 明 恩 赐/绝 对 独 断；荷 兰 王 朝 受 土 侯/华 人/村 社/英 国/荷 兰 王 室 改 革 约 束"
        ],
        "evidence": [
          {
            "id": "ev.inst.nlindies1800.1",
            "statement": "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏/土 侯 中 介/包 税/法 律—港 口/税 收/劳 役（1800 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "lifecycle": {
          "capture": [
            {
              "trigger": "上层 借 任免/赐赠 控制",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Raffles 1817",
              "consequence": "偏向 上层；下层 负担 升"
            }
          ],
          "co_optation": [
            {
              "trigger": "以 头衔/豁免 吸纳 地方 精英",
              "who_benefits": "统治 者/中介 上层",
              "who_bears": "村社/农民/工匠/下层",
              "evidence": "Raffles 1817",
              "consequence": "地方 精英 被 吸纳；村社 自治 收窄"
            }
          ],
          "reinterpretation": [
            {
              "trigger": "后世 重释 其 规则/正当性",
              "who_benefits": "后世 精英",
              "who_bears": "旧 贵族/地方/下层",
              "evidence": "Raffles 1817",
              "consequence": "规则/正当性 被 重释"
            }
          ],
          "corruption": [
            {
              "trigger": "危机/内斗 侵蚀",
              "who_benefits": "权臣/豪强/腐败 官员",
              "who_bears": "村社/农民/统治 者",
              "evidence": "Raffles 1817",
              "consequence": "失灵；地方 势力/抵抗 升"
            }
          ]
        },
        "notes": "不作绝对独断/现代国家。"
      }
    ],
    "venues": [
      {
        "id": "venue.nlindies1800.batavia_castle",
        "name": "巴 达 维 亚 城 堡/总 督 府/殖 民 官 署/港 口（1800 初 立）",
        "who_enters": [
          "总 督/殖 民 官 吏/军 官/土 侯/华 人 甲 必 丹/包 税 人/商 人/使 节"
        ],
        "procedure": [
          "总 督 令/荷 兰 王 国 令/法 律/征 税/包 税/条 约/军 事/港 口 贸 易"
        ],
        "veto_points": [
          "土 侯 叛 离/华 人/农 民 抗 税/起 义/奴 隶 逃 亡/英 国 威 胁/荷 兰 王 室 干 预"
        ],
        "scope": "巴 达 维 亚/爪 哇 北 岸/外 岛；1800 初 立",
        "records_leakage": {
          "records": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究",
          "leakage": "多 由 荷 兰 殖 民 官 吏/上 层/欧 洲 旅行 者 书 写；土 侯/华 人 下 层/爪 哇 农 民/契 约 工/奴 隶/妇 女 少 记录"
        },
        "active_when": [
          "nl1800_dutch_order_holds"
        ],
        "evidence": [
          {
            "id": "ev.venue.nlindies1800.1",
            "statement": "巴 达 维 亚 城 堡/总 督 府/殖 民 官 署/港 口（1800 初 立）",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "notes": "记录多由上层书写。"
      }
    ],
    "traditions": [
      {
        "id": "tradition.nlindies1800.javanese_islam_tradition",
        "local_name": "Islām Jawa（爪 哇 伊 斯 兰/苏 菲/乌 里 玛/爪 哇 传 统）",
        "category": "religion",
        "provenance": {
          "period": "约 15—19c（爪 哇 伊 斯 兰/苏 菲/乌 里 玛/爪 哇 传 统 祭 仪；1800 前 后）",
          "era_band": "B5",
          "year_start": 1400,
          "year_end": 1900,
          "region": "OZ-05（巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））"
        },
        "texts": {
          "oral": [
            "古 兰 诵 读/苏 菲 赞 念/爪 哇 传 统 祭 仪/口 传"
          ],
          "written": [
            "古 兰/圣 训/苏 菲 文 献/乌 里 玛 著 作/爪 哇 古 抄 本"
          ]
        },
        "symbols": [
          "古 兰/清 真 寺/苏 菲 道 堂/祖 灵/爪 哇 传 统 祭 仪/圣 墓"
        ],
        "concepts": [
          "tawḥīd/伊 斯 兰/苏 菲/祖 灵/爪 哇 传 统 王 权/正 统"
        ],
        "carriers": [
          "乌 里 玛/穆 夫 提/苏 菲 教 团/信 众/土 侯/村 社"
        ],
        "institutions": [
          "institution.nlindies1800.batavia_colonial_gouvernement"
        ],
        "status": {
          "state": "爪 哇 乌 里 玛/苏 菲/土 侯 主导（1800；与 爪 哇 传 统 祭 仪/华 人/基 督 教/外 岛 宗 教 并 存）",
          "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "reinterpretation_evidence": [
          "荷 兰 王 朝 以 保 护/限 制/土 侯 中 介 面 对 爪 哇 伊 斯 兰；乌 里 玛/苏 菲 以 伊 斯 兰/教 法/苏 菲/村 社 保 持 影 响"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Raffles 1817"
        ],
        "linked_currents": [
          "current.nlindies1800.dutch_state_colonial_order",
          "current.nlindies1800.java_regent_tax_order"
        ],
        "misreadings": [
          "“爪 哇 伊 斯 兰=单 一 铁 板/苏 菲=单 一 反 殖 民/伊 斯 兰=单 一 落 后”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "path": "1800 入口 → 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
          "seat_refs": [
            "seat.southeast-asia.dutch-east-indies"
          ],
          "year_window": [
            1800
          ]
        },
        "notes": "不作单一铁板。"
      },
      {
        "id": "tradition.nlindies1800.dutch_mercantile_colonial_law",
        "local_name": "Nederlandsch-Indische 殖 民 法 律/商 业 惯 行（荷 兰 东 印 度 公 司—王 国 殖 民 法 律/商 业 惯 行）",
        "category": "law",
        "provenance": {
          "period": "约 17—19c（VOC/荷 兰 王 国 殖 民 法 律/包 税/条 约/港 口 税；1800 前 后）",
          "era_band": "B5",
          "year_start": 1600,
          "year_end": 1900,
          "region": "OZ-05（巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））"
        },
        "texts": {
          "oral": [
            "官 方 宣 告/法 庭 口 传"
          ],
          "written": [
            "VOC 宪 章/荷 兰 王 国 法 令/总 督 法 令/条 约/包 税 合 同/法 庭 记 录"
          ]
        },
        "symbols": [
          "法 律/法 令/条 约/印 章/包 税 合 同/港 口 税"
        ],
        "concepts": [
          "王 室 主 权/条 约/法 律/包 税/自 由 贸 易 限 制/港 口 税/土 侯 中 介"
        ],
        "carriers": [
          "总 督/殖 民 官 吏/法 官/土 侯/华 人 甲 必 丹/包 税 人/商 人"
        ],
        "institutions": [
          "institution.nlindies1800.batavia_colonial_gouvernement"
        ],
        "status": {
          "state": "荷 兰 王 朝/殖 民 官 吏 主导（1800；与 爪 哇 伊 斯 兰/土 侯 惯 行/华 人 习 惯/村 社 惯 行 并 存/冲突）",
          "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "reinterpretation_evidence": [
          "荷 兰 王 朝 以 法 律/条 约/包 税/港 口 税 正 当 化 殖 民/贸 易 垄 断；土 侯/华 人/村 社 以 惯 行/谈 判 适 应/抵 抗"
        ],
        "translation_chain": [
          {
            "note": "跨 文化/制 度 传承 与 重释"
          }
        ],
        "sources": [
          "Raffles 1817"
        ],
        "linked_currents": [
          "current.nlindies1800.dutch_state_colonial_order",
          "current.nlindies1800.java_regent_tax_order"
        ],
        "misreadings": [
          "“荷 兰 法 律=文 明 恩 赐/殖 民=单 一 进 步/法 律=单 一 现 代 法 律”"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "path": "1800 入口 → 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
          "seat_refs": [
            "seat.southeast-asia.dutch-east-indies"
          ],
          "year_window": [
            1800
          ]
        },
        "notes": "不作单一铁板。"
      }
    ],
    "currents": [
      {
        "id": "current.nlindies1800.dutch_state_colonial_order",
        "context": {
          "region": "OZ-05",
          "era": "B5",
          "year": 1800,
          "band_id": "B5",
          "seat": "seat.southeast-asia.dutch-east-indies",
          "society": "1800：巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民",
          "conditions": [
            "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
            "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏—土 侯/priyayi/华 人 甲 必 丹/包 税 人—爪 哇 村 社 农 民/契 约 工/奴 隶/妇 女"
          ],
          "carriers": [
            "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏/军 队/舰 队"
          ]
        },
        "local_name": "Gouvernement–Nederlandsch-Indië 秩序（荷 兰 王 国 政 府—巴 达 维 亚 殖 民 国 家 初 立）",
        "gloss": "1800 荷 兰 王 国 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立：以 王 室 主 权/总 督/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人/包 税/港 口 税 建 殖 民 秩 序",
        "claims": {
          "authority": "巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏 以 军队/官僚/宗教 治 巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西）；受 爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人/村社 约束",
          "obligation": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "wealth_labor": "爪 哇 水 稻/咖啡/糖/蓝 靛/沿 海 贸 易/包 税/强 制 交 纳/荷 兰 殖 民 财 政",
          "family_gender": "1800：巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民",
          "sacred_ritual": "爪 哇 伊 斯 兰/苏 菲/乌 里 玛/爪 哇 传 统 祭 仪；华 人 信 仰；基 督 教（荷 兰 改 革 宗/天 主 教）；外 岛 地 方 宗 教",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.nlindies1800.javanese_islam_tradition",
            "tradition.nlindies1800.dutch_mercantile_colonial_law"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Raffles 1817 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.nlindies1800.nl1800_1800"
          ]
        },
        "linked_traditions": [
          "tradition.nlindies1800.javanese_islam_tradition",
          "tradition.nlindies1800.dutch_mercantile_colonial_law"
        ],
        "interface_hooks": [],
        "carriers": [
          "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏/军 队/舰 队"
        ],
        "organizations": [
          "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏/军 队/舰 队"
        ],
        "institutions": [
          "institution.nlindies1800.batavia_colonial_gouvernement"
        ],
        "channels": [
          "Gouvernement–Nederlandsch-Indië 秩序（荷 兰 王 国 政 府—巴 达 维 亚 殖 民 国 家 初 立）"
        ],
        "patrons": [
          "荷 兰 王 国/巴 达 维 亚 政 府"
        ],
        "actions": [
          "王 室 主 权/总 督 令/军 队/舰 队/法 律/条 约/包 税/港 口 税/土 侯 中 介/华 人 甲 必 丹/征 税/劳 役"
        ],
        "texts_slogans": [
          "荷 兰 王 室/巴 达 维 亚 政 府/殖 民 法 律/总 督 令"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "荷 兰 王 室/总 督/殖 民 官 吏/军 队/土 侯（部 分）/华 人 甲 必 丹"
        ],
        "opponents": [
          "土 侯 叛 离/华 人/农 民 抗 税/起 义/奴 隶 逃 亡/英 国 威 胁/荷 兰 王 室 改 革"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "荷 兰 王 室/总 督/殖 民 官 吏/土 侯/华 人/英 国 派 系"
        ],
        "recent_evidence": [
          "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1800 入口 秩序"
        ],
        "status": {
          "state": "organized（1800；入口 当前）",
          "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "sources": [
          "Raffles 1817"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "path": "1800 入口 → 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
          "seat_refs": [
            "seat.southeast-asia.dutch-east-indies"
          ],
          "year_window": [
            1800
          ]
        },
        "notes": "不 作 殖 民=文 明 恩 赐/荷 兰=单 一 进 步/绝 对 独 断；1800 仅 国 家 接 管 初 立；不 写 1830 强 迫 种 植/1945 已 到"
      },
      {
        "id": "current.nlindies1800.java_regent_tax_order",
        "context": {
          "region": "OZ-05",
          "era": "B5",
          "year": 1800,
          "band_id": "B5",
          "seat": "seat.southeast-asia.dutch-east-indies",
          "society": "1800：巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民",
          "conditions": [
            "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
            "荷 兰 王 国/巴 达 维 亚 总 督/殖 民 官 吏—土 侯/priyayi/华 人 甲 必 丹/包 税 人—爪 哇 村 社 农 民/契 约 工/奴 隶/妇 女"
          ],
          "carriers": [
            "爪 哇 土 侯/priyayi/村 社 首 领/村 社 农 民/契 约 工/工 匠/奴 隶/妇 女/华 人 甲 必 丹/包 税 人/外 来 商 人/乌 里 玛"
          ]
        },
        "local_name": "Priyayi–bupati–desa 秩 序（爪 哇 土 侯/priyayi/村 社 税 与 劳 役 秩 序）",
        "gloss": "爪 哇 土 侯/priyayi/村 社 首 领 以 地 方 统 治/征 税/劳 役/调 解 为 荷 兰 王 朝 中 介；村 社 农 民/契 约 工/奴 隶/妇 女 纳 租 税/实 物/劳 役/兵 役；华 人 甲 必 丹/包 税 人/外 来 商 人 贸 易/包 税；爪 哇 伊 斯 兰/乌 里 玛/苏 菲 提 供 正 统/调 解",
        "claims": {
          "authority": "巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏 以 军队/官僚/宗教 治 巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西）；受 爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人/村社 约束",
          "obligation": "爪 哇 农 民 纳 租 税/实 物/劳 役/兵 役；契 约 工/华 人 劳 工/奴 隶；工 匠/商 人；妇 女 家 务/照 料",
          "wealth_labor": "爪 哇 水 稻/咖啡/糖/蓝 靛/沿 海 贸 易/包 税/强 制 交 纳/荷 兰 殖 民 财 政",
          "family_gender": "1800：巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏—爪 哇 土 侯/摄 政（bupati）/priyayi/华 人 甲 必 丹 与 包 税 人/阿 拉 伯/印 度 商 人/荷 兰 商 人—爪 哇 农 民/村 社/契 约 劳 工/工 匠/奴 隶/妇 女；外 岛 附 庸 首 领/居 民",
          "sacred_ritual": "爪 哇 伊 斯 兰/苏 菲/乌 里 玛/爪 哇 传 统 祭 仪；华 人 信 仰；基 督 教（荷 兰 改 革 宗/天 主 教）；外 岛 地 方 宗 教",
          "membership": "身份/村社/公民 边界"
        },
        "derived_from": {
          "tradition_refs": [
            "tradition.nlindies1800.javanese_islam_tradition",
            "tradition.nlindies1800.dutch_mercantile_colonial_law"
          ],
          "concept_refs": [
            "term.early.kingly-sacral-order",
            "term.early.customary-law",
            "term.early.reciprocity"
          ],
          "text_refs": [
            "Raffles 1817 等"
          ],
          "formation_schema_ref": "",
          "triggering_facts": [
            "fact.nlindies1800.nl1800_1800"
          ]
        },
        "linked_traditions": [
          "tradition.nlindies1800.javanese_islam_tradition",
          "tradition.nlindies1800.dutch_mercantile_colonial_law"
        ],
        "interface_hooks": [],
        "carriers": [
          "爪 哇 土 侯/priyayi/村 社 首 领/村 社 农 民/契 约 工/工 匠/奴 隶/妇 女/华 人 甲 必 丹/包 税 人/外 来 商 人/乌 里 玛"
        ],
        "organizations": [
          "爪 哇 土 侯/priyayi/村 社 首 领/村 社 农 民/契 约 工/工 匠/奴 隶/妇 女/华 人 甲 必 丹/包 税 人/外 来 商 人/乌 里 玛"
        ],
        "institutions": [
          "institution.nlindies1800.batavia_colonial_gouvernement"
        ],
        "channels": [
          "Priyayi–bupati–desa 秩 序（爪 哇 土 侯/priyayi/村 社 税 与 劳 役 秩 序）"
        ],
        "patrons": [
          "荷 兰 王 朝/土 侯/乌 里 玛"
        ],
        "actions": [
          "征 税/实 物/劳 役/兵 役/包 税/港 口 贸 易/调 解/村 社 征 调/伊 斯 兰 正 统"
        ],
        "texts_slogans": [
          "古 兰/爪 哇 古 抄 本/殖 民 法 律/包 税 合 同/村 社 惯 行"
        ],
        "stance_to": {
          "relation": "统治 者—中介—村社：租税/保护/义务 互赖",
          "goal": "维持 入口 秩序；后起 条件性",
          "policy": "支持 在行 惯例 与 入口 政策"
        },
        "allies": [
          "荷 兰 王 朝/土 侯（部 分）/华 人 甲 必 丹/乌 里 玛"
        ],
        "opponents": [
          "土 侯 抗 命/华 人 被 限 制/农 民 抗 税/逃 匿/怠 工/起 义/乌 里 玛 不 合 作"
        ],
        "repression": [
          "对 抗税/逃匿/叛乱 的 征讨（部分）"
        ],
        "co_optation": [
          "以 赐赠/头衔 吸纳 地方 精英"
        ],
        "factions": [
          "土 侯/priyayi/村 社/华 人/乌 里 玛/荷 兰 官 吏 派 系"
        ],
        "recent_evidence": [
          "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        ],
        "appears_if": [],
        "cannot_if": [
          "无 1800 入口 秩序"
        ],
        "status": {
          "state": "organized（1800；入口 当前）",
          "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究"
        },
        "sources": [
          "Raffles 1817"
        ],
        "reachability": {
          "rarity": "common",
          "basis": "巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西） 及 周边",
          "path": "1800 入口 → 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
          "seat_refs": [
            "seat.southeast-asia.dutch-east-indies"
          ],
          "year_window": [
            1800
          ]
        },
        "notes": "不 写 爪 哇 农 民=被 动/土 侯=单 一 合 作/华 人=单 一 商 人；写 差 异/议 价/逃 匿/起 义/能 动"
      }
    ],
    "currentCandidates": [
      {
        "id": "current.nlindies1800.cultivation_1830_candidate",
        "local_name": "1830 强 迫 种 植 制/丹 德 尔 斯 1808/英 国 占 领 1811—16/1945 独 立（后 起/条 件 性）",
        "gloss": "丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植 制/1870 土 地 法/1945 独 立；后 起/条 件 性；1800 未 发 生",
        "carriers": [
          "荷 兰 王 国/丹 德 尔 斯/英 国/范 登 博 斯/荷 兰 殖 民 官 吏/土 侯/爪 哇 农 民"
        ],
        "conditions": [
          "1808/1830/1945 后 起；1800 未 发 生"
        ],
        "appears_if": [
          "nl1800_cultivation_conditions"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "notes": "候 选 人；1800 不 写 1830 强 迫 种 植/1945 已 到"
      }
    ],
    "programs": [
      {
        "program_id": "program.nlindies1800.state_takeover_batavia_program",
        "emic_name": "Gouvernement–Batavia（荷 兰 王 国 政 府 接 管 巴 达 维 亚/殖 民 国 家 初 立 秩 序）",
        "gloss": "1800 以 荷 兰 王 国 政 府/总 督/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人/包 税/港 口 税 接 管 并 重 组 VOC 遗 产/殖 民 秩 序",
        "source_current_refs": [
          "current.nlindies1800.dutch_state_colonial_order",
          "current.nlindies1800.java_regent_tax_order"
        ],
        "tradition_refs": [
          "tradition.nlindies1800.javanese_islam_tradition",
          "tradition.nlindies1800.dutch_mercantile_colonial_law"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "VOC 1799 解 散 后 殖 民 地 财 政/债 务/防 务 需 荷 兰 王 国 政 府 接 管/重 组；需 土 侯/华 人/村 社 合 作",
        "claims": [
          "以 王 室 主 权/总 督/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人/包 税/港 口 税 重 组 殖 民 秩 序"
        ],
        "goals": [
          {
            "claim": "以 王 室 主 权/总 督/军 队/法 律/土 侯 中 介/包 税 接 管 并 重 组 殖 民 地",
            "priority": "首要"
          }
        ],
        "means": [
          "王 室 主 权/总 督 令/军 队/舰 队/法 律/条 约/包 税/港 口 税/土 侯 中 介/华 人 甲 必 丹/征 税"
        ],
        "timetable": "1800—1840；丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
        "supporters": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi"
        ],
        "bearers": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "organizations": [
          "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏"
        ],
        "patrons": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi"
        ],
        "beneficiaries": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "burden_bearers": [
          "actor.nlindies1800.java_peasants_laborers"
        ],
        "opponents": [
          "土 侯 叛 离/华 人/农 民 抗 税/起 义/英 国 威 胁/荷 兰 王 室 改 革"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "G": [
            "goal_cluster.nlindies1800.nl1800_order"
          ],
          "P": [
            "policy.nlindies1800.batavia_land_tax_cash",
            "policy.nlindies1800.regent_land_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "cannot_if": [
            "无 1800 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.nlindies1800.1",
            "statement": "1800 以 荷 兰 王 国 政 府/总 督/军 队/舰 队/法 律/条 约/土 侯 中 介/华 人/包 税/港 口 税 接 管 并 重 组 VOC 遗 产/殖 民 秩 序",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1800—1840",
          "era_band": "B5",
          "year_start": 1800,
          "year_end": 1840,
          "region": "OZ-05",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不作 殖 民=文 明 恩 赐/荷 兰=单 一 进 步/绝 对 独 断；1800 仅 国 家 接 管 初 立"
      },
      {
        "program_id": "program.nlindies1800.regent_land_tax_program",
        "emic_name": "Priyayi–bupati–cultuur（土 侯/村 社 地 税/实 物/劳 役 与 港 口 贸 易 秩 序）",
        "gloss": "以 爪 哇 土 侯/priyayi/村 社 首 领 的 地 方 统 治/征 税/实 物/劳 役/调 解 与 华 人 甲 必 丹/包 税 人/外 来 商 人 的 贸 易/包 税 维 持 殖 民 财 政 与 地 方 秩 序",
        "source_current_refs": [
          "current.nlindies1800.java_regent_tax_order",
          "current.nlindies1800.dutch_state_colonial_order"
        ],
        "tradition_refs": [
          "tradition.nlindies1800.javanese_islam_tradition",
          "tradition.nlindies1800.dutch_mercantile_colonial_law"
        ],
        "concept_refs": [
          "term.early.kingly-sacral-order",
          "term.early.customary-law",
          "term.early.reciprocity"
        ],
        "diagnosis": "荷 兰 王 朝 需 土 侯 中 介 征 收 爪 哇 村 社 租 税/实 物/劳 役 与 华 人/包 税 人 贸 易/包 税 以 维 持 殖 民 财 政",
        "claims": [
          "以 土 侯/村 社 地 税/实 物/劳 役 与 华 人/包 税/港 口 贸 易 维 持 殖 民 财 政 与 地 方 秩 序"
        ],
        "goals": [
          {
            "claim": "以 土 侯 中 介/村 社 租 税/实 物/劳 役/华 人 包 税/港 口 贸 易 增 殖 民 收 入",
            "priority": "首要"
          }
        ],
        "means": [
          "村 社 租 税/实 物/劳 役/包 税/港 口 贸 易/土 侯 调 解/华 人 甲 必 丹/伊 斯 兰 正 统"
        ],
        "timetable": "1800—1840；丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1870 土 地 法/1945 独 立 后 起",
        "supporters": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi"
        ],
        "bearers": [
          "actor.nlindies1800.javanese_regents_priyayi"
        ],
        "organizations": [
          "巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国/殖 民 官 吏"
        ],
        "patrons": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi"
        ],
        "beneficiaries": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "burden_bearers": [
          "actor.nlindies1800.java_peasants_laborers"
        ],
        "opponents": [
          "土 侯 叛 离/农 民 抗 税/逃 匿/起 义/华 人 被 限 制/英 国 威 胁"
        ],
        "rivals": [],
        "relations_to_RGP": {
          "R": [
            "relation.nlindies1800.land_tax_cultivation",
            "relation.nlindies1800.chinese_regent_trade"
          ],
          "G": [
            "goal_cluster.nlindies1800.nl1800_order"
          ],
          "P": [
            "policy.nlindies1800.batavia_land_tax_cash",
            "policy.nlindies1800.regent_land_custom"
          ]
        },
        "conditions": {
          "appears_if": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "cannot_if": [
            "无 1800 入口 秩序"
          ],
          "note": "入口 年 条件；后起 条件性。"
        },
        "evidence_refs": [
          {
            "id": "ev.program.nlindies1800.2",
            "statement": "以 爪 哇 土 侯/priyayi/村 社 首 领 的 地 方 统 治/征 税/实 物/劳 役/调 解 与 华 人 甲 必 丹/包 税 人/外 来 商 人 的 贸 易/包 税 维 持 殖 民 财 政 与 地 方 秩 序",
            "evidence_status": "debated",
            "source_refs": [
              "Raffles 1817",
              "Fasseur 1992"
            ]
          }
        ],
        "parent_refs": [],
        "split_refs": [],
        "merge_refs": [],
        "status": "organized",
        "provenance": {
          "period": "1800—1840",
          "era_band": "B5",
          "year_start": 1800,
          "year_end": 1840,
          "region": "OZ-05",
          "note": "入口 年 当前。"
        },
        "interface_hooks": [],
        "notes": "不 作 殖 民=文 明 恩 赐/荷 兰=单 一 进 步/农 民=被 动；写 强 制 交 纳/劳 役/差 异/抵 抗/能 动"
      }
    ],
    "goalClusters": [
      {
        "id": "goal_cluster.nlindies1800.nl1800_order",
        "seat_ref": "seat.southeast-asia.dutch-east-indies",
        "statement": "1800 建 立/维 持 荷 兰 王 国/巴 达 维 亚 殖 民 国 家 初 立 秩 序：巴 达 维 亚 荷 兰 政 府/总 督/荷 兰 王 国—土 侯/priyayi/摄 政 与 华 人 甲 必 丹/包 税 人/外 来 商 人—爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女；以 王 室 主 权/法 律/条 约/土 侯 中 介/包 税/港 口 税/租 税/实 物/劳 役 维 系",
        "genealogy": {
          "program_refs": [
            "program.nlindies1800.state_takeover_batavia_program",
            "program.nlindies1800.regent_land_tax_program"
          ],
          "current_refs": [
            "current.nlindies1800.dutch_state_colonial_order",
            "current.nlindies1800.java_regent_tax_order"
          ],
          "tradition_refs": [
            "tradition.nlindies1800.javanese_islam_tradition",
            "tradition.nlindies1800.dutch_mercantile_colonial_law"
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
            "VOC（荷 兰 东 印 度 公 司，1602—1799）/巴 达 维 亚（1619）/班 达 屠 杀（1621）/爪 哇 沿 海 贸 易/1740 华 人 事 件"
          ]
        },
        "supporters": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "payers": [
          "actor.nlindies1800.java_peasants_laborers"
        ],
        "opponents": [
          "土 侯 叛 离/华 人/农 民 抗 税/起 义/奴 隶 逃 亡/英 国 威 胁/荷 兰 王 室 改 革"
        ],
        "promise": "荷 兰 王 国/巴 达 维 亚 政 府 以 王 室 主 权/法 律/条 约/保 护/贸 易 许 可/土 侯 中 介 换 土 侯 征 税/劳 役/华 人 甲 必 丹 贸 易/包 税 合 作 与 村 社 租 税/实 物/劳 役",
        "criteria": [
          {
            "criterion": "1800 荷 兰 王 国 政 府 接 管 东 印 度/巴 达 维 亚 殖 民 国 家 初 立",
            "test": "fact.nlindies1800.nl1800_1800"
          },
          {
            "criterion": "土 侯/华 人/包 税/地 税 在 行",
            "test": "fact.nlindies1800.nl1800_tax"
          }
        ],
        "tensions": [
          "荷 兰 王 室/总 督/殖 民 官 吏/土 侯 中 介/华 人 甲 必 丹 vs 村 社/农 民/契 约 工/奴 隶/妇 女 自 治/生 计",
          "殖 民 法 律/包 税/强 制 交 纳/港 口 税/劳 役 vs 爪 哇 村 社/华 人/外 来 商 人 利 益/差 异"
        ],
        "test_state": "untested",
        "reinterpretation_options": [
          "把 1800 读 作 荷 兰 王 国 政 府 接 管 VOC 遗 产/巴 达 维 亚/土 侯/华 人 甲 必 丹/包 税 人/村 社 多 方 联 盟 与 张 力 的 殖 民 国 家 初 立 而 非 文 明 恩 赐 或 1830 强 迫 种 植 已 到"
        ],
        "deviation_cost": {
          "coalition": "统治 者—中介—村社：租税/保护/义务 互赖",
          "note": "偏离 入口 秩序 可能 引致 抵抗/失信。"
        },
        "evidence": [
          "Raffles 1817"
        ],
        "horizon": "1800—约1811（荷 兰 政 府 接 管/巴 达 维 亚；后起 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1945）",
        "notes": "不 写 1830 强 迫 种 植/丹 德 尔 斯 1808/英 国 占 领 1811—16/1945 独 立 已 到/殖 民=文 明 恩 赐/荷 兰=单一 进 步/农 民=被动/绝 对 独 断"
      }
    ],
    "policyTemplates": [
      {
        "id": "policy.nlindies1800.batavia_land_tax_cash",
        "domain": "tax_corvee",
        "name": "巴 达 维 亚 地 税/实 物/包 税 与 土 侯/华 人/村 社 协 调（入口 可 提 执行 模 板）",
        "proposed_by": "actor.nlindies1800.dutch_colonial_state",
        "forum_requirements": [
          "venue.nlindies1800.batavia_castle"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "clauses": [
          "荷 兰 王 国 政 府/总 督/土 侯/村 社 首 领 登 记 爪 哇 村 社 土 地/租 税/实 物/劳 役；华 人 甲 必 丹/包 税 人/外 来 商 人 贸 易/包 税 纳 税；村 社 农 民 出 劳 役/交 实 物/纳 租 税"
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
          "nl1800_dutch_order_holds",
          "nl1800_regent_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "巴 达 维 亚 地 税/实 物/包 税 与 土 侯/华 人/村 社 协 调（入口 可 提 执行 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
            "outcome": "巴 达 维 亚 地 税/实 物/包 税 与 土 侯/华 人/村 社 协 调（入口 可 提 执行 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Raffles 1817"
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
            "B5"
          ],
          "years": [
            1800
          ],
          "facts": [
            "nl1800_dutch_order_holds",
            "nl1800_regent_order_holds"
          ],
          "note": "入口 年 1800 当前；后起 条件性。"
        },
        "program_refs": [
          "program.nlindies1800.state_takeover_batavia_program",
          "program.nlindies1800.regent_land_tax_program"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "notes": "入口 可提 执行 模板（未 在 行）；数 量 估算/示意。",
        "execution": {
          "executor": "actor.nlindies1800.dutch_colonial_state",
          "requires": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "batavia_guilders",
              "op": "add",
              "value": 30000,
              "unit": "guilder（税/贸易，估算/模拟）"
            }
          ],
          "consequence": {
            "who_orders": [
              "actor.nlindies1800.dutch_colonial_state"
            ],
            "who_executes": [
              "actor.nlindies1800.dutch_colonial_state"
            ],
            "who_bears": [
              "actor.nlindies1800.java_peasants_laborers"
            ],
            "harms": [
              "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女 的 租 税/实 物/劳 役/兵 役/强 制 交 纳 成本"
            ],
            "text_concise": "荷 兰 政 府/土 侯 登 记 村 社 土 地/租 税/实 物/劳 役，向 华 人/包 税 人 征 税；batavia_guilders 增，爪 哇 村 社/农 民/契 约 工/奴 隶/妇 女 承担 租 税/劳 役 成本",
            "text_explicit": "1800 荷 兰 王 国 政 府 接 管 东 印 度 后，巴 达 维 亚 政 府/总 督/土 侯/村 社 首 领 登 记 爪 哇 村 社 土 地/租 税/实 物/劳 役，华 人 甲 必 丹/包 税 人/外 来 商 人 贸 易/包 税 纳 税；batavia_guilders 增（估算），荷 兰 王 朝/殖 民 官 吏/土 侯/华 人 甲 必 丹 得 利，爪 哇 村 社 农 民/契 约 工/工 匠/奴 隶/妇 女 承担 租 税/实 物/劳 役/兵 役 成本；条件性 结果。"
          }
        }
      },
      {
        "id": "policy.nlindies1800.regent_land_custom",
        "domain": "land",
        "name": "土 侯/priyayi/村 社 地 税/劳 役/调 解 惯 例（在 行 条 款 引 用 模 板）",
        "proposed_by": "actor.nlindies1800.dutch_colonial_state",
        "forum_requirements": [
          "venue.nlindies1800.batavia_castle"
        ],
        "vetoes": [
          "抗税/逃匿/地方 不合作/叛乱"
        ],
        "executors": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "clauses": [
          "荷 兰 王 朝 按 惯 例 借 土 侯/priyayi/村 社 首 领 征 收 村 社 地 税/实 物/劳 役/兵 役，保 留 土 侯 地 位/收 入/宫 廷 礼 仪；乌 里 玛 以 伊 斯 兰 正 统/调 解 维 持 秩 序"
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
          "nl1800_dutch_order_holds",
          "nl1800_regent_order_holds"
        ],
        "if_no_action": "不 行动：现状 延续；村社/下层 负担 不 减，统治 联盟 收益 不 增。",
        "reversibility": "部分 可逆：停 工/减 役/改 制；已 征 劳役/物料 难 复。",
        "variants": [
          "土 侯/priyayi/村 社 地 税/劳 役/调 解 惯 例（在 行 条 款 引 用 模 板）"
        ],
        "cross_context_examples": [
          {
            "context": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（巴 达 维 亚 荷 兰 政 府/总 督（Gouverneur-Generaal）/荷 兰 王 国/殖 民 官 吏；巴 达 维 亚/爪 哇 北 岸（万 丹/井 里 汶/三 宝 笼）/外 岛（马 都 拉/苏 门 答 腊/苏 拉 威 西））",
            "outcome": "土 侯/priyayi/村 社 地 税/劳 役/调 解 惯 例（在 行 条 款 引 用 模 板）",
            "outcome_class": "mixed（条件性/争议）",
            "sources": [
              "Raffles 1817"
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
            "B5"
          ],
          "years": [
            1800
          ],
          "facts": [
            "nl1800_dutch_order_holds",
            "nl1800_regent_order_holds"
          ],
          "note": "入口 年 1800 当前；后起 条件性。"
        },
        "program_refs": [
          "program.nlindies1800.state_takeover_batavia_program",
          "program.nlindies1800.regent_land_tax_program"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "notes": "入口 外 惯例 模板；in-force clause policyRef 指向本 模板；不在 行。",
        "execution": {
          "executor": "actor.nlindies1800.dutch_colonial_state",
          "requires": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "delayYears": 1,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "coffee_picul",
              "op": "add",
              "value": 2500,
              "unit": "picul（咖啡，估算/模拟）"
            }
          ]
        }
      }
    ],
    "policies": [
      {
        "id": "clause.nlindies1800.regent_custom_share",
        "clauseId": "clause.nlindies1800.regent_custom_share",
        "policyRef": "policy.nlindies1800.regent_land_custom",
        "status": "in_force",
        "inForce": true,
        "enactedYear": 1800,
        "proposedBy": "actor.nlindies1800.dutch_colonial_state",
        "forum": "venue.nlindies1800.batavia_castle",
        "executors": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi",
          "actor.nlindies1800.batavia_chinese_traders",
          "actor.nlindies1800.java_peasants_laborers"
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
            "note": "1800 既有 惯例/条款 在行；按 季 节/惯例 执行。"
          }
        ],
        "distortion_directions": [
          "上层 截留/加征；村社/下层 负担 重"
        ],
        "program_refs": [
          "program.nlindies1800.state_takeover_batavia_program",
          "program.nlindies1800.regent_land_tax_program"
        ],
        "evidence_refs": [
          "Raffles 1817"
        ],
        "execution": {
          "executor": "actor.nlindies1800.dutch_colonial_state",
          "requires": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "batavia_guilders",
              "op": "add",
              "value": 20000,
              "unit": "guilder（税/贸易，估算/模拟）"
            }
          ]
        },
        "notes": "in-force 条款；每年 执行；policyRef 指向 入口 外 惯例 模板。"
      }
    ],
    "obligations": [
      {
        "id": "obligation.nlindies1800.village_regent_share",
        "obligationId": "obligation.nlindies1800.village_regent_share",
        "instance": "relation.nlindies1800.land_tax_cultivation",
        "type": "荷 兰 王 朝/土 侯/包 税 人—爪 哇 村 社/农 民—租 税/实 物/劳 役（1800）",
        "terms": "爪 哇 村 社 农 民/契 约 工/工 匠/奴 隶/妇 女 按 土 地/收 获/惯 例 向 荷 兰 王 朝/土 侯/包 税 人 纳 租 税/实 物/劳 役/兵 役",
        "status": "active",
        "addedYear": 1800,
        "execution": {
          "executor": "actor.nlindies1800.dutch_colonial_state",
          "requires": [
            "fact.nlindies1800.nl1800_1800",
            "fact.nlindies1800.nl1800_tax"
          ],
          "delayYears": 0,
          "durationYears": 3,
          "flows": [
            {
              "region": "OZ-05",
              "register": "coffee_picul",
              "op": "add",
              "value": 3000,
              "unit": "picul（咖啡，估算/模拟）"
            }
          ]
        },
        "notes": "义务 执行；distortion/delinquency 见 execution。"
      }
    ],
    "outcomes": [
      {
        "id": "outcome.nlindies1800.village_burden",
        "who_orders": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "who_executes": [
          "actor.nlindies1800.dutch_colonial_state",
          "actor.nlindies1800.javanese_regents_priyayi",
          "actor.nlindies1800.batavia_chinese_traders"
        ],
        "who_bears": [
          "actor.nlindies1800.java_peasants_laborers"
        ],
        "harms": [
          "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女 的 租 税/实 物/劳 役/兵 役/强 制 交 纳 成本"
        ],
        "magnitude": {
          "basis": "1800 巴 达 维 亚/爪 哇 北 岸/外 岛；人口/产出 无统计；按 VOC/荷 兰 殖 民 文 书/村 社 估 算"
        },
        "distribution": "按 阶 层/族 群/性别 分层：荷 兰 王 室/巴 达 维 亚 政 府/总 督/殖 民 官 吏/军 队/土 侯/priyayi/华 人 甲 必 丹/包 税 人/外 来 商 人 上 层 得 土 地/租 税/实 物/包 税/贸 易/殖 民 利 益；爪 哇 村 社 农 民/契 约 工/工 匠/奴 隶/妇 女 承担 租 税/实 物/劳 役/兵 役/强 制 交 纳",
        "text_concise": "1800 荷 兰 政 府 接 管 殖 民 国 家 初 立 成本 落 爪 哇 村 社/农 民/契 约 工/工 匠/奴 隶/妇 女；荷 兰 王 室/巴 达 维 亚 政 府/殖 民 官 吏/土 侯/华 人 甲 必 丹/包 税 人 得 租 税/实 物/贸 易/殖 民 利 益",
        "text_explicit": "1800 荷兰 王国 政府 接管 东印度（VOC 1799 解散）/巴达维亚 殖民 国家 初立：荷兰 王室/总督/殖民 官吏/土侯/华人 甲必丹/包税人 得 土地/租税/实物/贸易 利益；爪哇 村社 农民/契约 劳工/工匠/奴隶/妇女 承担 租税/劳役/强制 交纳 成本；条件性 结果，不写 1830 强迫种植/1945 已到。",
        "mechanism_effects": [
          "change_register"
        ],
        "sources": [
          "Raffles 1817"
        ],
        "contestation": [
          "人口/产出 无统计；估算/争议"
        ],
        "memory": {
          "narrative": "荷兰 接管 东印度/VOC 解散 记忆；后世 以 殖民=文明 恩赐 重述 需 审慎",
          "evidence_status": "composite"
        },
        "accounting": {
          "counted": [
            "荷 兰 王 室/巴 达 维 亚 政 府/总 督/殖 民 官 吏/土 侯/华 人 甲 必 丹/包 税 人/外 来 商 人 上 层 的 土 地/租 税/实 物/贸 易（估算）"
          ],
          "uncounted": [
            "爪 哇 村 社 农 民/契 约 劳 工/工 匠/奴 隶/妇 女 的 租 税/实 物/劳 役/兵 役/强 制 交 纳 成本"
          ]
        },
        "notes": "W8 outcome（H 型）；不写 固定 人数/税率。"
      }
    ],
    "facts": [
      {
        "id": "fact.nlindies1800.nl1800_1800",
        "region_id": "OZ-05",
        "domain": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立",
        "aspect": "organization",
        "statement": "1800 荷 兰 王 国 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立（传 统/争 议 细 节）",
        "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/后 起 研 究；接 管 细 节/范 围 有 争 议",
        "carrier": [
          "actor.nlindies1800.dutch_colonial_state"
        ],
        "constraint": "荷 兰 王 国/巴 达 维 亚 政 府 殖 民 秩 序 受 荷 兰 王 室/殖 民 官 吏/土 侯/华 人/农 民/英 国 约 束",
        "trend": {
          "direction": "improving",
          "evidence": "1800 初 立；后 起 丹 德 尔 斯 1808/英 国 占 领 1811—16/1830 强 迫 种 植/1945 条 件 性"
        },
        "valid_from": 1800,
        "valid_to": 1840,
        "sources": [
          "Raffles 1817"
        ],
        "notes": "不写后起事件已到。"
      },
      {
        "id": "fact.nlindies1800.nl1800_tax",
        "region_id": "OZ-05",
        "domain": "1800 荷 兰 政 府 接 管 东 印 度（VOC 1799 解 散）/巴 达 维 亚 殖 民 国 家 初 立",
        "aspect": "people",
        "statement": "爪 哇 土 侯/priyayi/村 社 首 领 中 介 征 收 租 税/实 物/劳 役/兵 役；华 人 甲 必 丹/华 商/包 税 人/外 来 商 人 贸 易/包 税/信 贷；荷 兰 王 朝/总 督/殖 民 官 吏 法 律/条 约/包 税/港 口 税；爪 哇 伊 斯 兰/乌 里 玛/苏 菲/村 社 惯 行",
        "evidence": "VOC/荷 兰 王 国/巴 达 维 亚 文 书/日 记/中 国/英 国 记 录/后 起 研究",
        "carrier": [
          "actor.nlindies1800.javanese_regents_priyayi",
          "actor.nlindies1800.java_peasants_laborers",
          "actor.nlindies1800.batavia_chinese_traders"
        ],
        "constraint": "爪 哇 村 社/农 民/契 约 工/奴 隶/妇 女 租 税/实 物/劳 役/兵 役 重；土 侯 被 削 权/双 重 依 附；华 人 被 限 制/屠 杀；逃 匿/怠 工/起 义/抵 抗",
        "trend": {
          "direction": "stable",
          "evidence": "1800 地 税/土 侯/华 人/包 税/村 社；后 起 变 化 条 件 性"
        },
        "valid_from": 1800,
        "valid_to": 1840,
        "sources": [
          "Raffles 1817"
        ],
        "notes": "不写后起事件已到。"
      }
    ],
    "registers": [
      {
        "region": "OZ-05",
        "register": "batavia_guilders",
        "value": 1200000,
        "unit": "guilder（税/贸易，估算/模拟）",
        "year": 1800,
        "note": "1800 巴 达 维 亚 政 府 税 收/贸 易 guilders 流 动（估算/示意）。"
      },
      {
        "region": "OZ-05",
        "register": "coffee_picul",
        "value": 45000,
        "unit": "picul（咖啡，估算/模拟）",
        "year": 1800,
        "note": "1800 爪 哇 咖 啡/实 物 交 纳 流 动（估算/示意）。"
      }
    ],
    "flows": [
      {
        "id": "flow.nlindies1800.guilder_tax_flow",
        "region": "OZ-05",
        "register": "batavia_guilders",
        "op": "add",
        "value": 40000,
        "unit": "guilder（税/贸易，估算/模拟）",
        "requires": [
          "fact.nlindies1800.nl1800_tax"
        ],
        "startYear": 1800,
        "endYear": 1880,
        "note": "1800—1880 殖 民 税 收/贸 易 流 动（估算）。"
      },
      {
        "id": "flow.nlindies1800.coffee_flow",
        "region": "OZ-05",
        "register": "coffee_picul",
        "op": "add",
        "value": 3000,
        "unit": "picul（咖啡，估算/模拟）",
        "requires": [
          "fact.nlindies1800.nl1800_tax"
        ],
        "startYear": 1800,
        "endYear": 1880,
        "note": "1800—1880 咖 啡/实 物 交 纳 流 动（估算）。"
      }
    ],
    "conditions": {
      "nl1800_dutch_order_holds": true,
      "nl1800_regent_order_holds": true,
      "nl1800_chinese_trade_order_holds": true,
      "nl1800_village_resistance": false,
      "nl1800_british_conditions": false,
      "nl1800_daendels_conditions": false,
      "nl1800_cultivation_conditions": false,
      "nl1800_drought": false
    }
  }
};
export { SEAT_VARIANT };
export default SEAT_VARIANT;
