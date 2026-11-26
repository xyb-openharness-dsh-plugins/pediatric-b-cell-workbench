/* 36 号 · 疾病概要（儿童侵袭性成熟 B 细胞淋巴瘤 Pediatric Aggressive Mature B-Cell Lymphomas · 小童淋宝 PedBcellPal · NCCN #65）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '儿童侵袭性成熟 B 细胞淋巴瘤（Pediatric Aggressive Mature B-Cell Lymphomas · ICD-10: C83.7 / C83.3 / C85.2）',
  brand: '小童淋宝 PedBcellPal',
  updated: '2026-11-26',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供患儿家长背景认知与儿童血液肿瘤复诊沟通准备，不构成诊断、分期或危险度分组推算或个体化用药推荐。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '儿童与青少年侵袭性成熟 B 细胞非霍奇金淋巴瘤（Mature B-Cell NHL）占儿童非霍奇金淋巴瘤的 50%–60%，核心疾病谱包括伯基特淋巴瘤/白血病（BL / B-AL，典型 FISH t(8;14) IGH::MYC 重排、Ki-67 >95%、CD20+/CD10+/BCL6+/BCL2-）、儿童弥漫大 B 细胞淋巴瘤（pDLBCL，儿童多为 GCB 型）以及原发纵隔大 B 细胞淋巴瘤（PMBCL，好发于青少年女性，CD20+/CD30+/CD23+，常伴 9p24.1 JAK2/PD-L1 扩增与 CIITA 重排）。',
      points: [
        'WHO 5th 病理与分子鉴别：现代病理结合免疫组化与 FISH（MYC、BCL2、BCL6、11q23.2-q23.3 扩增/11q24.1 缺失及 IRF4 重排）精准定型；本工作台仅原话照录病理与 FISH 报告，绝不自动推算亚型或分组。',
        'IPNHLSS 分期与 FAB/LMB 危险度分组：依据 St. Jude / IPNHLSS（Stage I–IV）界定腹腔/纵隔/骨髓/中枢受累，按 FAB/LMB 分为 Group A（完全切除局限期）、Group B（中危未全切/Stage III/BM <25% 且 CNS1）与 Group C（高危 BM ≥25% 伯基特白血病 B-AL、CNS+ 或 COP 预减瘤第 7 天缩小 <20%）。',
        '短程高强度免疫化疗与安全护航：在追求 85%–95% 以上治愈率的同时，贯穿守好首诊急性肿瘤溶解综合征（TLS，拉布立酶冰浴监测）、大剂量甲氨蝶呤（HD-MTX 48h 药代与亚叶酸钙解救）、口腔黏膜炎及利妥昔单抗后 IgG / CD19+ B 细胞重建四道防线。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Pediatric Aggressive Mature B-Cell Lymphomas (NCCN #65)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/category_1',
          note: '官方目录入口（需注册访问原件）'
        },
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Childhood Non-Hodgkin Lymphoma Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/lymphoma/patient/child-nhl-treatment-pdq',
          note: 'NCI 儿童非霍奇金淋巴瘤权威患者科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有病理、PET-CT Deauville 评分、分期分组与化疗调量均归儿童血液肿瘤专科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Pediatric Aggressive Mature B-Cell Lymphomas Guidelines (#65)', '公开条目', { url: 'https://www.nccn.org/guidelines/category_1', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐 BL/B-AL、pDLBCL、PMBCL 的 IPNHLSS 分期、FAB/LMB 分组、R-COPADM 与 DA-EPOCH-R 路径'],
          ['IPNHLSS / Inter-B-NHL', 'International Pediatric NHL Staging System & Inter-B-NHL Ritux 2010 共识', '2015–2025 国际共识', { nolink: true, text: '公开文献口径已核', note: '对齐儿童 B-NHL 分期、CNS1–CNS3、BM 25% 阈值、COP d7 20% 应答及 6 剂利妥昔单抗标准' }, '明确 9 大随访指标分组与 Deauville / CSF / 黏膜炎离散记录字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '骨髓抑制（ANC/PLT/Hb）、HD-MTX 口腔黏膜炎（0–4 级）、肿瘤溶解综合征与心脏毒性对照'],
          ['ClinicalTrials.gov', '儿童成熟 B 细胞淋巴瘤临床试验离线快照（6 项代表性研究）', '2026-11-26', { url: 'https://clinicaltrials.gov/search?cond=Pediatric+Burkitt+Lymphoma', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Pediatric Aggressive Mature B-Cell Lymphomas Guidelines (#65)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/category_1',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.cancer.gov/types/lymphoma/patient/child-nhl-treatment-pdq',
        rationale: '严格按照 NCCN #65 与 NCI 儿童 NHL PDQ 公开分类，依次呈现 COP 预减瘤与 TLS 防护、FAB/LMB R-COPADM / R-CYM / R-CYVE 脉冲免疫化疗、PMBCL DA-EPOCH-R 免放疗方案及复发难治挽救策略，不作个体排序推荐。'
      },
      intro: '儿童侵袭性成熟 B 细胞淋巴瘤对短程、紧凑、高强度脉冲式免疫化疗高度敏感，治疗成功的关键在于按期衔接周期、严防 TLS 与 HD-MTX 蓄积中毒，并在 PMBCL 中通过 96 小时持续灌注方案尽量免除纵隔放疗。',
      points: [
        'COP 预减瘤与 TLS 抢救：中/高危（Group B/C）先予 7 天温和 COP 预减瘤并排查 G6PD 后启用拉布立酶（血尿酸须冰浴送检，TLS 期禁碱化尿液）；第 7 天靶病灶缩小 ≥20% 方可留 Group B，否则须升入 Group C。',
        'R-COPADM 与 R-CYM/R-CYVE：Inter-B-NHL Ritux 2010 在 FAB/LMB 骨架中加入 6 剂利妥昔单抗与 HD-MTX（Group B 3 g/m²，Group C 8 g/m²）及强化鞘注，将高危 3 年 EFS 提升至 >93%；HD-MTX 输注前须尿 pH 7.0–8.0、停用 PPI/NSAIDs/磺胺，并追踪 48h 血药浓度与亚叶酸钙解救。',
        'PMBCL 首选 DA-EPOCH-R 免放疗：原发纵隔大 B 细胞淋巴瘤采用 6 周期 96 小时持续滴注并依 ANC 低谷动态滴定剂量，结疗 PET-CT 达 Deauville 1–3 分即可豁免纵隔放疗，保护青春期心脏与乳腺。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体方案、解救调量与放疗取舍需要问你的医生。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Childhood Non-Hodgkin Lymphoma Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          url: 'https://www.cancer.gov/types/lymphoma/patient/child-nhl-treatment-pdq',
          secondaryUrl: 'https://www.cancer.gov/types/lymphoma/patient/child-nhl-treatment-pdq',
          note: '儿童成熟 B 细胞淋巴瘤分层化疗、利妥昔单抗与 PMBCL 治疗循证科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与结疗后免疫心功能随访',
      intro: '国际儿科协作组（COG / SIOP / Glo-BNHL）正积极推进血浆 MYC::IGH ctDNA 动态 MRD 监测、PMBCL 联用 PD-1 抑制剂（ANHL1931），以及复发/难治阶段的 CD19/CD22 双靶点 CAR-T、贝林妥欧单抗与维泊妥珠单抗平台研究。',
      points: [
        '利妥昔单抗后免疫重建与疫苗红线：6 剂利妥昔单抗后外周血 CD19+ B 细胞常需 6–12 个月逐步重建；若血清 IgG <4.0 g/L 或伴反复感染需评估 IVIG 替代，B 细胞恢复前严禁接种减毒活疫苗，并按医嘱口服 SMZ-TMP 预防 PJP。',
        '结疗 PET-CT 假阳性与活检核实：儿童化疗后常见反应性胸腺增生或无活性坏死瘢痕，若结疗 Deauville 4–5 分，须结合 ctDNA 或穿刺活检证实活性瘤细胞，避免盲目升级治疗。',
        '心脏保护与返校康复：核算多柔比星累积剂量并定期复查超声心动图 LVEF；短程治疗结束后绝大多数患儿可顺利返校，情绪与家庭照护随记默认开启三出口私密隔离。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Pediatric Aggressive Mature B-Cell Lymphoma Clinical Trials Registry',
          version: '2026-11-26 快照',
          original: false,
          url: 'https://clinicaltrials.gov/search?cond=Pediatric+Burkitt+Lymphoma',
          secondaryUrl: 'https://clinicaltrials.gov/search?cond=Pediatric+Burkitt+Lymphoma',
          note: '登记状态一律未核实，请以官方登记页与主诊医生核实为准'
        }
      ]
    }
  ]
}
