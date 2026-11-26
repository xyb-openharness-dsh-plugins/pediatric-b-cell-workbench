/* 小童淋宝 PedBcellPal · 儿童侵袭性成熟 B 细胞淋巴瘤演示数据（NCCN #65 · 虚构合成示例）
 * 0 患儿/家长访谈 · 0 临床审核；与 lib/db.mjs SQLite 种子完全同源。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-26'

  var METRIC_GROUPS = [
    { key: 'tumor_pet_burden', title: '1. 肿瘤负荷与 PET/影像评估' },
    { key: 'tls_emergency', title: '2. 肿瘤溶解综合征（TLS）高危防线' },
    { key: 'cns_bm_involvement', title: '3. 中枢与骨髓受累评估' },
    { key: 'molecular_mrd', title: '4. 分子遗传与微小残留（MRD）' },
    { key: 'hematology_nadir', title: '5. 血液学与骨髓抑制' },
    { key: 'hd_mtx_pk', title: '6. 大剂量甲氨蝶呤（HD-MTX）药代与解救' },
    { key: 'immune_reconstitution', title: '7. 免疫球蛋白与 B 细胞重建' },
    { key: 'mucositis_neuro_ae', title: '8. 口腔黏膜炎与神经毒性' },
    { key: 'cardiac_growth_qol', title: '9. 心脏远期毒性与体能生长' }
  ]

  var METRIC_DEFS = [
    { key: 'TUMOR_SPD', title: '靶病灶垂直双径乘积之和（SPD）', shortTitle: '靶病灶 SPD', category: 'tumor_pet_burden', unit: 'cm²', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#1e5a8a', ctcaeTerm: null, refText: 'COP 第 7 天缩小 ≥20% 为敏感应答；完全缓解目标 <1.0 cm²（或残余无代谢活性）', note: '同机 CT / MRI 测量靶病灶双径乘积之和' },
    { key: 'DEAUVILLE_SCORE', title: 'PET-CT Deauville 五分法评分', shortTitle: 'Deauville 评分', category: 'tumor_pet_burden', unit: '分', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#6b4c9a', ctcaeTerm: null, refText: '1–3 分（摄取 ≤ 肝脏背景）为完全代谢缓解 CMR；4–5 分须活检排除假阳性（离散散点）', note: '18F-FDG PET-CT 中期与结疗代谢评估' },
    { key: 'PET_SUVMAX', title: '病灶最大标准摄取值（SUVmax）', shortTitle: 'PET SUVmax', category: 'tumor_pet_burden', unit: 'SUV', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#2b7a78', ctcaeTerm: null, refText: '以同次肝脏与纵隔血池 SUV 为参照，结疗低于肝脏背景支持 CMR', note: '配合 Deauville 五分法联合记录' },
    { key: 'SERUM_URIC_ACID', title: '血清尿酸浓度（拉布立酶监测）', shortTitle: '血尿酸 UA', category: 'tls_emergency', unit: 'μmol/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#c05621', ctcaeTerm: '高尿酸血症', refText: '正常 120–360 μmol/L；≥476 符合 TLS 实验室标准；拉布立酶后血样须冰浴送检', note: 'TLS 急诊期每 6–8h 监测，拉布立酶前查 G6PD' },
    { key: 'LDH_LEVEL', title: '血清乳酸脱氢酶（LDH）', shortTitle: '血清 LDH', category: 'tls_emergency', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#dd6b20', ctcaeTerm: null, refText: '参考 120–250 U/L；>500 U/L（>2×ULN）提示高肿瘤负荷与高危分层参考', note: '反映肿瘤细胞增殖与崩解负荷' },
    { key: 'SERUM_PHOSPHORUS', title: '血清无机磷（Phos）', shortTitle: '血磷 P', category: 'tls_emergency', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#b7791f', ctcaeTerm: '高磷血症', refText: '儿童参考 1.10–1.95 mmol/L；≥2.10 警惕磷酸钙肾小管沉积（TLS 期禁碱化尿液）', note: 'TLS 电解质防线核心' },
    { key: 'SERUM_POTASSIUM', title: '血清钾离子（K+）', shortTitle: '血钾 K+', category: 'tls_emergency', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#9b2c2c', ctcaeTerm: '高钾血症', refText: '正常 3.50–5.00 mmol/L；≥6.0 警惕恶性心律失常，TLS 水化液须无钾', note: 'TLS 急诊心电监护联动指标' },
    { key: 'SERUM_CALCIUM', title: '血清总钙（Ca2+）', shortTitle: '血钙 Ca', category: 'tls_emergency', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2c7a7b', ctcaeTerm: '低钙血症', refText: '正常 2.10–2.60 mmol/L；<1.75 警惕继发性低钙抽搐，无症状时慎防钙磷沉积', note: '高磷继发低钙监测' },
    { key: 'CSF_CNS_GRADE', title: '中枢受累分级（CNS1 / CNS2 / CNS3）', shortTitle: 'CSF/CNS 分级', category: 'cns_bm_involvement', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#4c51bf', ctcaeTerm: null, refText: '1=CNS1 阴性 · 2=CNS2(WBC<5 见瘤细胞) · 3=CNS3(WBC≥5/颅神经麻痹/脑膜肿块，离散散点)', note: '每次腰穿鞘注留取脑脊液离心涂片+流式' },
    { key: 'BM_LYMPHOMA_PCT', title: '骨髓涂片淋巴瘤细胞（L3）比例', shortTitle: '骨髓 L3 比例', category: 'cns_bm_involvement', unit: '%', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#805ad5', ctcaeTerm: null, refText: '正常 0.0%；<25% 且 CNS1 入 Group B，≥25% 定义为伯基特白血病 B-AL 入 Group C', note: '双侧髂后上棘骨穿涂片与活检' },
    { key: 'MYC_IGH_CTDNA_VAF', title: '血浆 MYC::IGH / 克隆 ctDNA VAF', shortTitle: 'ctDNA VAF', category: 'molecular_mrd', unit: '%', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#00a3c4', ctcaeTerm: null, refText: 'R-COPADM2 或结疗后目标转阴（<0.01%），辅助鉴别纵隔/腹腔无活性残余瘢痕', note: '高敏液体活检 NGS / ddPCR 追踪' },
    { key: 'FLOW_MRD_PCT', title: '骨髓多参数流式细胞术 MRD', shortTitle: '流式 MRD', category: 'molecular_mrd', unit: '%', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#319795', ctcaeTerm: null, refText: '灵敏度 10⁻⁴（<0.01% 为阴性），持续阳性提示高复发风险', note: '8–10 色流式细胞术检测' },
    { key: 'ANC', title: '中性粒细胞绝对值（ANC）', shortTitle: '中性粒 ANC', category: 'hematology_nadir', unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', ctcaeTerm: '中性粒细胞计数降低', refText: '参考 1.50–6.50 ×10⁹/L；新周期需 ≥1.0；DA-EPOCH-R 依低谷 <0.5 或 ≥0.5 动态调量', note: '骨髓抑制低谷与周期衔接核心' },
    { key: 'PLT', title: '血小板计数（PLT）', shortTitle: '血小板 PLT', category: 'hematology_nadir', unit: '×10⁹/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#3182ce', ctcaeTerm: '血小板计数降低', refText: '参考 150–400 ×10⁹/L；新周期一般要求 ≥100，<25 警惕出血', note: '大剂量化疗骨髓恢复监测' },
    { key: 'HB', title: '血红蛋白浓度（Hb）', shortTitle: '血红蛋白 Hb', category: 'hematology_nadir', unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#667eea', ctcaeTerm: '贫血', refText: '儿童参考 115–150 g/L；化疗期一般维持 ≥80 g/L', note: '反映失血与骨髓造血储备' },
    { key: 'MTX_48H_CONC', title: '48 小时甲氨蝶呤血药浓度（HD-MTX）', shortTitle: '48h MTX 浓度', category: 'hd_mtx_pk', unit: 'μmol/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#d53f8c', ctcaeTerm: '药物排泄延迟', refText: '48h 安全目标 <0.40–0.50 μmol/L（72h <0.10–0.20）；>1.0 须成倍上调亚叶酸钙解救', note: '输注前尿 pH 7.0–8.0，禁联用 PPI/NSAIDs/磺胺' },
    { key: 'SERUM_CREATININE', title: '血清肌酐（MTX 肾毒性监测）', shortTitle: '血肌酐 SCr', category: 'hd_mtx_pk', unit: 'μmol/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#718096', ctcaeTerm: '急性肾损伤', refText: '儿童参考 25–65 μmol/L；较基线升高 ≥50% 高度警惕 HD-MTX 排泄延迟', note: '每轮 HD-MTX 与 TLS 期必查' },
    { key: 'SERUM_IGG', title: '利妥昔单抗后血清 IgG 浓度', shortTitle: '血清 IgG', category: 'immune_reconstitution', unit: 'g/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#2f855a', ctcaeTerm: '低丙种球蛋白血症', refText: '儿童参考 6.0–15.0 g/L；<4.0 g/L 或伴反复窦肺感染需评估 IVIG 替代', note: '6 剂利妥昔单抗后每 1–3 个月复查' },
    { key: 'CD19_B_CELL_COUNT', title: '外周血 CD19+ B 细胞绝对计数', shortTitle: 'CD19+ B 细胞', category: 'immune_reconstitution', unit: 'cells/μL', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#38a169', ctcaeTerm: 'B 淋巴细胞减少', refText: '儿童参考 200–600 cells/μL；恢复前严禁接种减毒活疫苗，并按嘱口服 SMZ-TMP 防 PJP', note: '反映利妥昔单抗后体液免疫重建进度' },
    { key: 'MUCOSITIS_GRADE', title: 'CTCAE v5.0 口腔黏膜炎分级', shortTitle: '口腔黏膜炎分级', category: 'mucositis_neuro_ae', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#e53e3e', ctcaeTerm: '口腔黏膜炎', refText: '0=无 · 1=轻度红斑 · 2=斑片溃疡可进流食 · 3=融合溃疡需静脉营养 · 4=危及气道（离散散点）', note: 'HD-MTX 联用多柔比星期配合含冰疗法与亚叶酸钙漱口' },
    { key: 'ECHO_LVEF', title: '超声心动图左室射血分数（LVEF）', shortTitle: '心功能 LVEF', category: 'cardiac_growth_qol', unit: '%', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#2b6cb0', ctcaeTerm: '射血分数降低', refText: '正常 ≥55%–60%；<50% 或较基线降 >10% 警惕蒽环类心脏毒性（核算多柔比星累积剂量）', note: '每 2 周期及结疗后定期复查心脏超声' },
    { key: 'HEIGHT_SDS', title: '身高年龄标准差积分（Height SDS）', shortTitle: '身高 SDS', category: 'cardiac_growth_qol', unit: 'SD', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#319795', ctcaeTerm: null, refText: '正常 -2.00 ~ +2.00 SD；短程化疗结疗后生长速率多迅速追赶恢复', note: '每 3 个月固定晨间测量身高' },
    { key: 'LANSKY_KPS_SCORE', title: 'Lansky 儿童游戏体能 / KPS 评分', shortTitle: 'Lansky/KPS', category: 'cardiac_growth_qol', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#2c7a7b', ctcaeTerm: null, refText: '80–100 分可正常玩耍与返校上课；<16 岁采用 Lansky，≥16 岁采用 KPS', note: '儿童日常活动与返校康复评估' }
  ]

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT01516580',
      nctId: 'NCT01516580',
      title: '利妥昔单抗联合 FAB/LMB 化疗方案（R-COPADM / R-CYM / R-CYVE）治疗高危儿童与青少年成熟 B 细胞 NHL/伯基特白血病的国际多中心随机 III 期研究（Inter-B-NHL Ritux 2010）',
      fullTitle: 'Intergroup Trial for Children or Adolescents With B-Cell NHL or B-AL: Evaluation of Rituximab Efficacy and Safety in High Risk Patients (Inter-B-NHL Ritux 2010)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Pediatric Burkitt Lymphoma', 'Burkitt Leukemia (B-AL)', 'Pediatric Diffuse Large B-Cell Lymphoma', 'Aggressive Mature B-Cell NHL'],
      interventions: ['Rituximab (375 mg/m² × 6 doses) + LMB Chemotherapy (COP, R-COPADM, R-CYM / R-CYVE)', 'LMB Chemotherapy Alone'],
      countries: ['United States', 'France', 'United Kingdom', 'Australia', 'Japan'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT01516580',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05204160',
      nctId: 'NCT05204160',
      title: '中国儿童与青少年成熟 B 细胞非霍奇金淋巴瘤（伯基特 / pDLBCL）基于危险度分层联合利妥昔单抗与 ctDNA MRD 监测的多中心临床研究',
      fullTitle: 'Multicenter Clinical Study of Risk-Adapted Immunochemotherapy (R-COPADM/R-CYM/R-CYVE) and ctDNA MRD Monitoring in Chinese Children with Mature B-Cell Non-Hodgkin Lymphoma',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2', 'PHASE3'],
      conditions: ['Pediatric Mature B-Cell Non-Hodgkin Lymphoma', 'Burkitt Lymphoma', 'Pediatric DLBCL', 'MYC Rearrangement'],
      interventions: ['Rituximab + Risk-Adapted FAB/LMB Chemotherapy (COP -> R-COPADM -> R-CYM / R-CYVE)', 'MYC/IGH ctDNA MRD Tracking'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05204160',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT04745949',
      nctId: 'NCT04745949',
      title: '纳武利尤单抗（Nivolumab）联合 DA-EPOCH-R 用于儿童、青少年及年轻成人原发纵隔大 B 细胞淋巴瘤（PMBCL）的 II/III 期临床研究（ANHL1931）',
      fullTitle: 'Nivolumab in Combination With Chemo-Immunotherapy for the Treatment of Newly Diagnosed Primary Mediastinal B-Cell Lymphoma in Pediatric, Adolescent, and Young Adult Patients',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Primary Mediastinal Large B-Cell Lymphoma (PMBCL)', 'Pediatric and Adolescent Large B-Cell Lymphoma', '9p24.1 Amplification'],
      interventions: ['Nivolumab (PD-1 Inhibitor) + DA-EPOCH-R', 'DA-EPOCH-R Alone'],
      countries: ['United States', 'Canada', 'Australia'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04745949',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT03620058',
      nctId: 'NCT03620058',
      title: '靶向 CD19/CD22 双靶点嵌合抗原受体 T 细胞（CD19/CD22 CAR-T）治疗复发或难治性儿童侵袭性成熟 B 细胞淋巴瘤（伯基特 / pDLBCL / B-AL）的中国 I/II 期临床研究',
      fullTitle: 'Phase I/II Study of Sequential or Bispecific CD19/CD22 CAR-T Cells in Pediatric Patients With Relapsed or Refractory Burkitt Lymphoma and Aggressive Mature B-Cell NHL',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Relapsed/Refractory Pediatric Burkitt Lymphoma', 'Relapsed Pediatric DLBCL', 'CD19+ CD22+ Mature B-Cell Lymphoma'],
      interventions: ['Autologous CD19/CD22 Dual-Targeted CAR-T Cells'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT03620058',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT03287817',
      nctId: 'NCT03287817',
      title: '维泊妥珠单抗（Polatuzumab Vedotin）或贝林妥欧单抗（Blinatumomab）联合二线化疗（R-ICE / R-GDP）治疗儿童复发/难治成熟 B 细胞 NHL 的国际平台研究（Glo-BNHL）',
      fullTitle: 'Platform Trial of Novel Targeted Agents (Polatuzumab Vedotin, Blinatumomab, Odronextamab) in Pediatric Relapsed or Refractory Mature B-Cell Non-Hodgkin Lymphoma',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Relapsed/Refractory Pediatric B-Cell NHL', 'Burkitt Lymphoma', 'Pediatric Diffuse Large B-Cell Lymphoma'],
      interventions: ['Polatuzumab Vedotin + R-ICE', 'Blinatumomab / CD20xCD3 Bispecific Antibody'],
      countries: ['China (Hong Kong)', 'United Kingdom', 'France', 'United States'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT03287817',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05892133',
      nctId: 'NCT05892133',
      title: '儿童与青少年成熟 B 细胞淋巴瘤接受利妥昔单抗联合大剂量甲氨蝶呤（HD-MTX）治疗后的精准药代动力学、低丙种球蛋白血症免疫重建与心脏远期生存质量前瞻性队列研究',
      fullTitle: 'Prospective Cohort Study of HD-MTX Pharmacokinetics, B-Cell Immune Reconstitution, and Long-Term Cardiac Safety in Pediatric Mature B-Cell Lymphoma Survivors',
      studyType: '观察性（OBSERVATIONAL）',
      rawStudyType: 'OBSERVATIONAL',
      overallStatus: 'RECRUITING',
      phases: ['N/A'],
      conditions: ['Pediatric Mature B-Cell Lymphoma', 'Burkitt Lymphoma', 'HD-MTX Delayed Elimination', 'Rituximab Hypogammaglobulinemia'],
      interventions: ['Observational PK & Immune Reconstitution Tracking (48h MTX, Serum IgG, CD19+ B-Cell, Echo LVEF)'],
      countries: ['China'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isPedBcellSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05892133',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '周子轩（模拟档案 A · 8 岁男童）',
      ageYears: 8,
      tag: '伯基特淋巴瘤 BL · IPNHLSS Stage III（BM 微受累 3.5% / CNS1）· FAB/LMB Group B',
      headline: '散发型回盲部伯基特淋巴瘤（FISH t(8;14) IGH::MYC 阳性，Ki-67 98%）；拉布立酶抢救 TLS 后 COP d7 缩小 58.1%，完成 R-COPADM×2 + R-CYM×2 + 6 剂利妥昔单抗，结疗 Deauville 1 分（CMR）、ctDNA 0%，B 细胞启动重建。',
      anchorDate: '2026-04-10',
      anchorLabel: 'COP 预减瘤与 Inter-B-NHL Ritux 2010 Group B 免疫化疗起点',
      actionPlan: '【病历原话摘录】1）每 3 个月复查腹部超声、血常规、LDH、血清 IgG 及外周血 CD19+ B 细胞计数；2）在 CD19+ B 细胞恢复正常（≥150–200 cells/μL）前严禁接种麻腮风/水痘等减毒活疫苗；3）继续每周连服 3 天复方磺胺甲噁唑（SMZ-TMP）防 PJP 至结疗满 6 个月；4）多柔比星累积剂量 120 mg/m²，每年复查超声心动图 LVEF。',
      dashKeys: ['TUMOR_SPD', 'SERUM_URIC_ACID', 'MTX_48H_CONC', 'ECHO_LVEF'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-04-09',
        primarySite: '回盲部及肠系膜巨块（9.0×7.6 cm）伴腹膜后淋巴结受累',
        histologyText: '肠系膜肿物活检：弥漫单一中等大小淋巴样细胞增生，典型「星空现象」明显；免疫组化 CD20(+)、CD19(+)、CD10(+)、BCL6(+)、BCL2(-)、TdT(-)、c-MYC(+, 95%)、Ki-67(+ >98%)。',
        whoSubtypeText: 'WHO 5th：伯基特淋巴瘤（Burkitt Lymphoma, 散发型）',
        fishGeneticsText: 'FISH 证实 t(8;14)(q24;q32) IGH::MYC 融合重排阳性（94%），BCL2 与 BCL6 重排阴性；NGS 检出 ID3 p.L64F 与 TCF3 突变，血浆 ctDNA 基线 VAF 18.40%。',
        ipnhlssStageText: 'IPNHLSS Stage III（腹腔不可全切巨块，伴右侧骨髓微浸润 3.5% <25%，腰穿脑脊液 CNS1 阴性）',
        fabLmbGroupText: 'FAB/LMB & Inter-B-NHL Ritux 2010 Group B（高 LDH 亚组，初诊 LDH 1480 U/L >2×ULN；COP 第 7 天 SPD 缩小 58.1% ≥20%，留 Group B 无需升级）',
        cnsBmBaselineText: '诊断性腰穿 CSF 离心涂片及流式阴性（CNS1），无颅神经麻痹；双侧髂后上棘骨穿提示右侧骨髓微受累 3.5%（<25%，非 B-AL）。',
        pathologyOrg: '国家儿童医学中心 · 病理科与分子诊断中心（模拟）',
        reportRef: 'PATH-2026-BL-0409',
        subtypeLabel: '伯基特淋巴瘤 · t(8;14) IGH::MYC · Group B'
      },
      petImagingAssessments: [
        { assessedOn: '2026-04-10', timepointLabel: 'baseline', tumorSpdCm2: 76.4, deauvilleScore: 5, petSuvmax: 24.6, copD7ShrinkPct: null, imagingNoteVerbatim: '首诊基线 PET-CT：回盲部及肠系膜巨块 9.0×7.6 cm，伴腹膜后淋巴结高代谢，SUVmax 24.6（Deauville 5 分）。', scanOrg: '儿童医学中心核医学科（模拟）', note: '初诊基线' },
        { assessedOn: '2026-04-18', timepointLabel: 'cop_d7', tumorSpdCm2: 32.0, deauvilleScore: 4, petSuvmax: 11.2, copD7ShrinkPct: 58.1, imagingNoteVerbatim: 'COP 预减瘤第 7 天评估：靶病灶 SPD 由 76.4 缩至 32.0 cm²（缩小 58.1% ≥ 20%），预减瘤敏感应答，按期留 Group B 进入 R-COPADM1。', scanOrg: '儿童医学中心影像科（模拟）', note: 'COP 第 7 天关键节点达标' },
        { assessedOn: '2026-06-12', timepointLabel: 'mid_pet', tumorSpdCm2: 3.2, deauvilleScore: 2, petSuvmax: 1.9, copD7ShrinkPct: null, imagingNoteVerbatim: 'R-COPADM 2 周期后中期 PET-CT：靶病灶缩小 >95%，摄取低于纵隔血池，Deauville 2 分（达中期完全代谢缓解 CMR）。', scanOrg: '儿童医学中心核医学科（模拟）', note: '中期 CMR' },
        { assessedOn: '2026-08-20', timepointLabel: 'eot_pet', tumorSpdCm2: 0.8, deauvilleScore: 1, petSuvmax: 1.3, copD7ShrinkPct: null, imagingNoteVerbatim: 'R-CYM 2 周期巩固结疗 PET-CT：仅见肠系膜微小陈旧瘢痕，无异常 FDG 摄取，Deauville 1 分（持续 CMR）。', scanOrg: '儿童医学中心核医学科（模拟）', note: '结疗 CMR' },
        { assessedOn: '2026-11-18', timepointLabel: 'fu_3m', tumorSpdCm2: 0.5, deauvilleScore: 1, petSuvmax: 1.2, copD7ShrinkPct: null, imagingNoteVerbatim: '结疗后 3 个月腹部增强 MRI 与超声复查：瘢痕继续吸收，Deauville 1 分，无复发征象。', scanOrg: '儿童医学中心影像科（模拟）', note: '结疗 3 月持续无病' }
      ],
      treatments: [
        { courseKind: 'cop_cytoreduction_tls', title: 'COP 预减瘤 + 拉布立酶 TLS 抢救', regimenText: '环磷酰胺 300 mg/m² d1 + 长春新碱 1.0 mg/m² d1 + 泼尼松 60 mg/m² d1–7 + 诊断性三联鞘注 d1；排查 G6PD 正常后急予拉布立酶 0.20 mg/kg × 2 剂 + 3500 mL/m²/d 无钾无钙大水化', startDate: '2026-04-10', endDate: '2026-04-17', itInjectionCnt: 1, cycleCount: 1, cumulativeNote: '24h 血尿酸由 645 降至 82 μmol/L；第 7 天 SPD 缩小 58.1% ≥20%', statusText: '已完成', org: '儿童血液肿瘤科（模拟）', note: 'TLS 危机平稳解除，未升级 Group C' },
        { courseKind: 'r_copadm_induction', title: 'R-COPADM 诱导免疫化疗（第 1–2 周期）', regimenText: '利妥昔单抗 375 mg/m²（d-2 & d1，2 周期共 4 剂）+ HD-MTX 3 g/m²（3h 滴注，24h 亚叶酸钙解救）+ 分次环磷酰胺 1500 mg/m² + 多柔比星 60 mg/m² + 长春新碱 + 泼尼松 + 鞘注', startDate: '2026-04-20', endDate: '2026-06-10', itInjectionCnt: 5, cycleCount: 2, cumulativeNote: 'R-COPADM1 出现 48h MTX 0.78 μmol/L 轻度延迟与 2 级黏膜炎，上调亚叶酸钙解救于 72h 降至 0.11；多柔比星累积 120 mg/m² 封顶', statusText: '已完成', org: '儿童血液肿瘤科（模拟）', note: '中期 PET 达 Deauville 2 分 CMR，ctDNA 转阴' },
        { courseKind: 'r_cym_r_cyve_consolidation', title: 'R-CYM 巩固免疫化疗（第 1–2 周期）', regimenText: '利妥昔单抗 375 mg/m² d1（2 周期共 2 剂，全疗程合计 6 剂）+ HD-MTX 3 g/m² d1 + 阿糖胞苷 100 mg/m²/d 持续静滴 d2–6 + 鞘注', startDate: '2026-06-20', endDate: '2026-08-18', itInjectionCnt: 4, cycleCount: 2, cumulativeNote: '停用 PPI + 口腔含冰冷冻疗法，两轮 48h MTX 均 0.19–0.22 μmol/L 顺畅排泄；累计 10 次鞘注均 CNS1', statusText: '已完成', org: '儿童血液肿瘤科（模拟）', note: '结疗 Deauville 1 分，无蒽环类追加' }
      ],
      labs: [
        /* 组 1: tumor_pet_burden */
        { metricKey: 'TUMOR_SPD', date: '2026-04-10', carePhase: '首诊基线', value: 76.4, unit: 'cm²', method: 'PET-CT/增强CT', org: '儿童医学中心（模拟）', note: '回盲部及肠系膜巨块 9.0×7.6 cm' },
        { metricKey: 'TUMOR_SPD', date: '2026-04-18', carePhase: 'COP d7 评估', value: 32.0, unit: 'cm²', method: '增强CT', org: '儿童医学中心（模拟）', note: '较基线缩小 58.1% ≥ 20%，留 Group B' },
        { metricKey: 'TUMOR_SPD', date: '2026-06-12', carePhase: 'R-COPADM2 中期', value: 3.2, unit: 'cm²', method: 'PET-CT', org: '儿童医学中心（模拟）', note: '缩小 >95%' },
        { metricKey: 'TUMOR_SPD', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0.8, unit: 'cm²', method: 'PET-CT', org: '儿童医学中心（模拟）', note: '仅陈旧瘢痕' },
        { metricKey: 'TUMOR_SPD', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.5, unit: 'cm²', method: '增强MRI/超声', org: '儿童医学中心（模拟）', note: '持续完全缓解' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-04-10', carePhase: '首诊基线', value: 5, unit: '分', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '高代谢巨块' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-04-18', carePhase: 'COP d7 评估', value: 4, unit: '分', method: '中期核医学参照', org: '儿童医学中心（模拟）', note: '摄取显著回落' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-06-12', carePhase: 'R-COPADM2 中期', value: 2, unit: '分', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '中期 CMR（≤纵隔血池）' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 1, unit: '分', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '结疗 CMR' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-11-18', carePhase: '结疗后 3 月', value: 1, unit: '分', method: '随访评估', org: '儿童医学中心（模拟）', note: '持续无代谢活性' },
        { metricKey: 'PET_SUVMAX', date: '2026-04-10', carePhase: '首诊基线', value: 24.6, unit: 'SUV', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '伯基特典型高代谢' },
        { metricKey: 'PET_SUVMAX', date: '2026-04-18', carePhase: 'COP d7 评估', value: 11.2, unit: 'SUV', method: '影像复评', org: '儿童医学中心（模拟）', note: '预减瘤后迅速下降' },
        { metricKey: 'PET_SUVMAX', date: '2026-06-12', carePhase: 'R-COPADM2 中期', value: 1.9, unit: 'SUV', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '低于肝脏背景' },
        { metricKey: 'PET_SUVMAX', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 1.3, unit: 'SUV', method: '18F-FDG PET-CT', org: '儿童医学中心（模拟）', note: '背景水平' },
        { metricKey: 'PET_SUVMAX', date: '2026-11-18', carePhase: '结疗后 3 月', value: 1.2, unit: 'SUV', method: '随访参照', org: '儿童医学中心（模拟）', note: '稳定' },
        /* 组 2: tls_emergency */
        { metricKey: 'SERUM_URIC_ACID', date: '2026-04-10', carePhase: '首诊 TLS 急诊', value: 645, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化急查', org: '儿童医学中心（模拟）', note: '≥476 符合实验室 TLS，急予拉布立酶' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-04-18', carePhase: '拉布立酶+COP d7', value: 82, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '冰浴送检酶法', org: '儿童医学中心（模拟）', note: '冰浴复查，尿酸结晶危机彻底解除' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 215, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 230, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-11-18', carePhase: '结疗后 3 月', value: 242, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-04-10', carePhase: '首诊 TLS 急诊', value: 1480, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化急查', org: '儿童医学中心（模拟）', note: '>5×ULN，高 LDH 亚组' },
        { metricKey: 'LDH_LEVEL', date: '2026-04-18', carePhase: 'COP d7 评估', value: 420, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '儿童医学中心（模拟）', note: '大幅回落' },
        { metricKey: 'LDH_LEVEL', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 210, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '儿童医学中心（模拟）', note: '恢复正常范围' },
        { metricKey: 'LDH_LEVEL', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 185, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-11-18', carePhase: '结疗后 3 月', value: 172, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '儿童医学中心（模拟）', note: '持续正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-10', carePhase: '首诊 TLS 急诊', value: 2.38, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质急查', org: '儿童医学中心（模拟）', note: '高磷血症，TLS 期禁止碱化尿液' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-18', carePhase: 'COP d7', value: 1.52, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '儿童医学中心（模拟）', note: '恢复正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 1.45, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 1.42, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-18', carePhase: '结疗后 3 月', value: 1.40, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-04-10', carePhase: '首诊 TLS 急诊', value: 5.15, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质急查', org: '儿童医学中心（模拟）', note: '轻度升高，无钾水化' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-04-18', carePhase: 'COP d7', value: 4.10, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '儿童医学中心（模拟）', note: '平稳' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 4.20, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 4.25, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-11-18', carePhase: '结疗后 3 月', value: 4.30, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-04-10', carePhase: '首诊 TLS 急诊', value: 1.96, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质急查', org: '儿童医学中心（模拟）', note: '高磷继发轻度低钙，无抽搐' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-04-18', carePhase: 'COP d7', value: 2.28, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 2.35, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 2.38, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-11-18', carePhase: '结疗后 3 月', value: 2.40, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '儿童医学中心（模拟）', note: '正常' },
        /* 组 3: cns_bm_involvement */
        { metricKey: 'CSF_CNS_GRADE', date: '2026-04-10', carePhase: '首诊诊断性腰穿', value: 1, unit: '级', method: 'CSF 离心涂片+流式', org: '儿童医学中心（模拟）', note: 'CNS1 阴性' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-04-28', carePhase: 'R-COPADM1 鞘注', value: 1, unit: '级', method: 'CSF 离心涂片', org: '儿童医学中心（模拟）', note: 'CNS1 阴性' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-06-12', carePhase: 'R-COPADM2 鞘注', value: 1, unit: '级', method: 'CSF 离心涂片', org: '儿童医学中心（模拟）', note: 'CNS1 阴性' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-08-20', carePhase: 'R-CYM2 结疗鞘注', value: 1, unit: '级', method: 'CSF 离心涂片', org: '儿童医学中心（模拟）', note: '累计 10 次鞘注全程 CNS1' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-11-18', carePhase: '结疗后 3 月', value: 1, unit: '级', method: '临床神经查体', org: '儿童医学中心（模拟）', note: 'CNS1 稳定' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-04-10', carePhase: '首诊双侧骨穿', value: 3.5, unit: '%', refLow: 0, refHigh: 0, method: '骨髓形态学+活检', org: '儿童医学中心（模拟）', note: '右侧骨髓微受累 3.5% (<25%，非 B-AL)' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-04-28', carePhase: 'R-COPADM1 复评', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '骨髓涂片', org: '儿童医学中心（模拟）', note: '骨髓形态学完全转阴' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-06-12', carePhase: 'R-COPADM2 复评', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '骨髓涂片', org: '儿童医学中心（模拟）', note: '持续阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '骨髓涂片', org: '儿童医学中心（模拟）', note: '持续阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '外周血随访', org: '儿童医学中心（模拟）', note: '未见异常淋巴瘤细胞' },
        /* 组 4: molecular_mrd */
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-04-10', carePhase: '首诊基线', value: 18.40, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA NGS', org: '分子诊断中心（模拟）', note: 'IGH::MYC + ID3 p.L64F 克隆基线' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-04-28', carePhase: 'COP + R-COPADM1', value: 0.42, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '下降 >1.5 log' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-06-12', carePhase: 'R-COPADM2 中期', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '<0.01% 分子学转阴' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '持续分子学阴性' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '持续清零' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-04-10', carePhase: '首诊基线', value: 1.85, unit: '%', refLow: 0, refHigh: 0.01, method: '10色流式 MRD', org: '血液病实验室（模拟）', note: '骨髓 CD20+/CD10+ 异常克隆' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-04-28', carePhase: 'R-COPADM1 后', value: 0.02, unit: '%', refLow: 0, refHigh: 0.01, method: '10色流式 MRD', org: '血液病实验室（模拟）', note: '接近清零' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-06-12', carePhase: 'R-COPADM2 中期', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '10色流式 MRD', org: '血液病实验室（模拟）', note: 'MRD 阴性 (<10⁻⁴)' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '10色流式 MRD', org: '血液病实验室（模拟）', note: 'MRD 阴性' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '外周血流式', org: '血液病实验室（模拟）', note: '持续阴性' },
        /* 组 5: hematology_nadir */
        { metricKey: 'ANC', date: '2026-04-10', carePhase: '首诊基线', value: 4.60, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '基线正常' },
        { metricKey: 'ANC', date: '2026-05-04', carePhase: 'R-COPADM1 低谷', value: 0.25, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: 'IV 度粒缺，G-CSF 支持后 3 天回升' },
        { metricKey: 'ANC', date: '2026-06-12', carePhase: 'R-COPADM2 恢复', value: 1.85, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '≥1.0 达标，按期进 R-CYM1' },
        { metricKey: 'ANC', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 2.35, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '稳定恢复' },
        { metricKey: 'ANC', date: '2026-11-18', carePhase: '结疗后 3 月', value: 3.20, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-04-10', carePhase: '首诊基线', value: 310, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-05-04', carePhase: 'R-COPADM1 低谷', value: 48, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '轻中度下降，无出血' },
        { metricKey: 'PLT', date: '2026-06-12', carePhase: 'R-COPADM2 恢复', value: 156, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '≥100 达标' },
        { metricKey: 'PLT', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 210, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-11-18', carePhase: '结疗后 3 月', value: 258, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-04-10', carePhase: '首诊基线', value: 108, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '轻度贫血' },
        { metricKey: 'HB', date: '2026-05-04', carePhase: 'R-COPADM1 低谷', value: 92, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '稳定未输血' },
        { metricKey: 'HB', date: '2026-06-12', carePhase: 'R-COPADM2 恢复', value: 110, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '回升' },
        { metricKey: 'HB', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 122, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '恢复正常' },
        { metricKey: 'HB', date: '2026-11-18', carePhase: '结疗后 3 月', value: 131, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '儿童医学中心（模拟）', note: '良好' },
        /* 组 6: hd_mtx_pk */
        { metricKey: 'MTX_48H_CONC', date: '2026-04-25', carePhase: 'R-COPADM1 HD-MTX', value: 0.78, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: 'HPLC-MS 药代监测', org: '临床药学室（模拟）', note: '轻度排泄延迟，亚叶酸钙上调至 30 mg/m² q6h，72h 降至 0.11' },
        { metricKey: 'MTX_48H_CONC', date: '2026-05-22', carePhase: 'R-COPADM2 HD-MTX', value: 0.28, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: 'HPLC-MS 药代监测', org: '临床药学室（模拟）', note: '停用 PPI 后排泄顺畅，72h 0.06' },
        { metricKey: 'MTX_48H_CONC', date: '2026-06-25', carePhase: 'R-CYM1 HD-MTX', value: 0.22, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: 'HPLC-MS 药代监测', org: '临床药学室（模拟）', note: '72h 0.05 达标' },
        { metricKey: 'MTX_48H_CONC', date: '2026-07-24', carePhase: 'R-CYM2 HD-MTX', value: 0.19, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: 'HPLC-MS 药代监测', org: '临床药学室（模拟）', note: '72h <0.05 顺畅出仓' },
        { metricKey: 'MTX_48H_CONC', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '非化疗期', org: '儿童医学中心（模拟）', note: '非化疗期' },
        { metricKey: 'SERUM_CREATININE', date: '2026-04-25', carePhase: 'R-COPADM1 HD-MTX', value: 52, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '较基线 38 轻度一过性波动' },
        { metricKey: 'SERUM_CREATININE', date: '2026-05-22', carePhase: 'R-COPADM2 HD-MTX', value: 39, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-06-25', carePhase: 'R-CYM1 HD-MTX', value: 37, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-07-24', carePhase: 'R-CYM2 HD-MTX', value: 36, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-11-18', carePhase: '结疗后 3 月', value: 36, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '儿童医学中心（模拟）', note: '肾功能完好' },
        /* 组 7: immune_reconstitution */
        { metricKey: 'SERUM_IGG', date: '2026-04-10', carePhase: '首诊利妥昔单抗前', value: 9.80, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '基线正常' },
        { metricKey: 'SERUM_IGG', date: '2026-05-20', carePhase: '累计 2 剂利妥昔', value: 6.90, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '下降趋势' },
        { metricKey: 'SERUM_IGG', date: '2026-06-28', carePhase: '累计 4 剂利妥昔', value: 5.20, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '轻度低丙球，无感染' },
        { metricKey: 'SERUM_IGG', date: '2026-08-20', carePhase: '累计 6 剂结疗', value: 4.35, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '高于 4.0 阈值，继续 SMZ-TMP 防 PJP' },
        { metricKey: 'SERUM_IGG', date: '2026-11-18', carePhase: '结疗后 3 月', value: 5.40, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '儿童医学中心（模拟）', note: '内源性 IgG 止跌回升' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-04-10', carePhase: '首诊基线', value: 420, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '儿童医学中心（模拟）', note: '正常' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-05-20', carePhase: '累计 2 剂利妥昔', value: 2, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '儿童医学中心（模拟）', note: '外周 B 细胞深度耗竭' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-06-28', carePhase: '累计 4 剂利妥昔', value: 0, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '儿童医学中心（模拟）', note: '排空状态' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-08-20', carePhase: '累计 6 剂结疗', value: 0, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '儿童医学中心（模拟）', note: '严禁接种减毒活疫苗' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-11-18', carePhase: '结疗后 3 月', value: 38, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '儿童医学中心（模拟）', note: 'CD19+ B 细胞早期萌发重建' },
        /* 组 8: mucositis_neuro_ae */
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-04-10', carePhase: '首诊基线', value: 0, unit: '级', method: 'CTCAE v5.0 评估', org: '儿童血液肿瘤科（模拟）', note: '口腔黏膜完好' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-05-02', carePhase: 'R-COPADM1 d8', value: 2, unit: '级', method: 'CTCAE v5.0 评估', org: '儿童血液肿瘤科（模拟）', note: '3 处斑片溃疡，亚叶酸钙漱口液+半流食 4 天愈合' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-06-05', carePhase: 'R-COPADM2 d8', value: 1, unit: '级', method: 'CTCAE v5.0 评估', org: '儿童血液肿瘤科（模拟）', note: '采用含冰疗法后仅轻度充血' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0, unit: '级', method: 'CTCAE v5.0 评估', org: '儿童血液肿瘤科（模拟）', note: '无黏膜炎' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0, unit: '级', method: '随访查体', org: '儿童血液肿瘤科（模拟）', note: '口腔正常' },
        /* 组 9: cardiac_growth_qol */
        { metricKey: 'ECHO_LVEF', date: '2026-04-10', carePhase: '首诊基线', value: 66, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '心功能基线正常' },
        { metricKey: 'ECHO_LVEF', date: '2026-05-15', carePhase: 'R-COPADM1 后', value: 65, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '正常' },
        { metricKey: 'ECHO_LVEF', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 64, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '多柔比星满 120 mg/m² 封顶' },
        { metricKey: 'ECHO_LVEF', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 65, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '收缩舒张功能良好' },
        { metricKey: 'ECHO_LVEF', date: '2026-11-18', carePhase: '结疗后 3 月', value: 66, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '心功能完全正常' },
        { metricKey: 'HEIGHT_SDS', date: '2026-04-10', carePhase: '首诊基线', value: 0.15, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '晨间立高测量', org: '儿童血液肿瘤科（模拟）', note: '身高 131.0 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-05-15', carePhase: 'R-COPADM1', value: 0.12, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '晨间立高测量', org: '儿童血液肿瘤科（模拟）', note: '身高 131.3 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-06-12', carePhase: 'R-COPADM2', value: 0.10, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '晨间立高测量', org: '儿童血液肿瘤科（模拟）', note: '身高 131.6 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 0.14, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '晨间立高测量', org: '儿童血液肿瘤科（模拟）', note: '身高 132.4 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-11-18', carePhase: '结疗后 3 月', value: 0.20, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '晨间立高测量', org: '儿童血液肿瘤科（模拟）', note: '身高 133.8 cm，追赶良好' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-04-10', carePhase: '首诊基线', value: 60, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '儿童血液肿瘤科（模拟）', note: '腹腔巨块术后卧床恢复期' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-05-15', carePhase: 'R-COPADM1 后', value: 80, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '儿童血液肿瘤科（模拟）', note: '日常活动基本恢复' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-06-12', carePhase: 'R-COPADM2 后', value: 80, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '儿童血液肿瘤科（模拟）', note: '居家上网课' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-08-20', carePhase: 'R-CYM2 结疗', value: 90, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '儿童血液肿瘤科（模拟）', note: '体能充沛' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-11-18', carePhase: '结疗后 3 月', value: 100, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '儿童血液肿瘤科（模拟）', note: '正常返校上课，暂免剧烈碰撞体育课' }
      ],
      tlsPkLogs: [
        { loggedOn: '2026-04-10', uricAcidUmol: 645, ldhVal: 1480, phosphorusMmol: 2.38, potassiumMmol: 5.15, calciumMmol: 1.96, mtx48hUmol: null, creatinineUmol: 38, urinePhText: 'TLS 期禁碱化，3500 mL/m²/d 无钾无钙大水化', rescueNote: '排查 G6PD 正常后急予拉布立酶 0.20 mg/kg × 2 剂，冰浴送检复查血尿酸', org: '儿童血液肿瘤科（模拟）', note: '首诊 TLS 急诊抢救成功' },
        { loggedOn: '2026-04-25', uricAcidUmol: 190, ldhVal: 310, phosphorusMmol: 1.48, potassiumMmol: 4.15, calciumMmol: 2.30, mtx48hUmol: 0.78, creatinineUmol: 52, urinePhText: '尿 pH 7.5–8.0（5% 碳酸氢钠强化碱化）', rescueNote: 'R-COPADM1 HD-MTX 3 g/m² 48h 轻度延迟（0.78 μmol/L），亚叶酸钙上调至 30 mg/m² q6h，72h 降至 0.11 安全出仓', org: '儿童血液肿瘤科（模拟）', note: '后续全程停用 PPI 护胃药' },
        { loggedOn: '2026-07-24', uricAcidUmol: 225, ldhVal: 188, phosphorusMmol: 1.42, potassiumMmol: 4.22, calciumMmol: 2.38, mtx48hUmol: 0.19, creatinineUmol: 36, urinePhText: '尿 pH 7.5（水化 3000 mL/m²/d）', rescueNote: 'R-CYM2 第 4 轮 HD-MTX 3 g/m² 48h 0.19 μmol/L，72h <0.05 顺畅排泄', org: '儿童血液肿瘤科（模拟）', note: '无肾毒性' }
      ],
      cnsBmMrdLogs: [
        { loggedOn: '2026-04-10', csfCnsGrade: 1, bmLymphomaPct: 3.5, ctdnaVafPct: 18.40, flowMrdPct: 1.85, itDrugsNote: '首剂三联鞘注（MTX 12mg + 氢化可的松 15mg + Ara-C 30mg）', org: '儿童血液肿瘤科（模拟）', note: 'CNS1 阴性，骨髓微受累 3.5% (<25%)' },
        { loggedOn: '2026-06-12', csfCnsGrade: 1, bmLymphomaPct: 0.0, ctdnaVafPct: 0.00, flowMrdPct: 0.00, itDrugsNote: 'R-COPADM2 预防性鞘注完成', org: '儿童血液肿瘤科（模拟）', note: 'ctDNA 与流式 MRD 双转阴' },
        { loggedOn: '2026-08-20', csfCnsGrade: 1, bmLymphomaPct: 0.0, ctdnaVafPct: 0.00, flowMrdPct: 0.00, itDrugsNote: '累计完成 10 次预防性鞘注', org: '儿童血液肿瘤科（模拟）', note: '结疗持续 MRD 阴性' }
      ],
      immuneMucositisLogs: [
        { assessedOn: '2026-05-02', regimenCycleText: 'R-COPADM1 d8', ancVal: 0.25, pltVal: 48, hbVal: 92, serumIggGl: 6.90, cd19BCellUl: 2, mucositisGrade: 2, pjpVaccineNote: '口腔 2 级黏膜炎予亚叶酸钙漱口液+半流食 4 天愈合；IV 度粒缺予 G-CSF 支持', org: '儿童血液肿瘤科（模拟）', note: '后续加用含冰疗法' },
        { assessedOn: '2026-08-20', regimenCycleText: 'R-CYM2 结疗', ancVal: 2.35, pltVal: 210, hbVal: 122, serumIggGl: 4.35, cd19BCellUl: 0, mucositisGrade: 0, pjpVaccineNote: '6 剂利妥昔单抗后 B 细胞排空；坚持每周连服 3 天 SMZ-TMP 防 PJP，严禁打减毒活疫苗', org: '儿童血液肿瘤科（模拟）', note: 'IgG >4.0 暂无需 IVIG' },
        { assessedOn: '2026-11-18', regimenCycleText: '结疗后 3 月随访', ancVal: 3.20, pltVal: 258, hbVal: 131, serumIggGl: 5.40, cd19BCellUl: 38, mucositisGrade: 0, pjpVaccineNote: 'CD19+ B 细胞启动萌发重建，继续观察待恢复正常后再核对疫苗补种计划', org: '儿童血液肿瘤科（模拟）', note: '无呼吸道感染' }
      ],
      cardiacGrowthRehabLogs: [
        { loggedOn: '2026-06-12', echoLvefPct: 64, anthracyclineMgm2: 120, heightCm: 131.6, heightSds: 0.10, lanskyKpsVal: 80, schoolRehabNote: '诱导期居家休息并少量线上阅读，多柔比星累积 120 mg/m² 封顶', caregiverNote: '饮食清淡高蛋白，严防生冷食物', note: '心超正常' },
        { loggedOn: '2026-11-18', echoLvefPct: 66, anthracyclineMgm2: 120, heightCm: 133.8, heightSds: 0.20, lanskyKpsVal: 100, schoolRehabNote: '已正常返校读小学二年级，与班主任沟通暂免剧烈碰撞体育课、冬季佩戴口罩防流感', caregiverNote: '孩子精神胃口极佳，按时记录每周三剂 SMZ-TMP', note: '体能全面恢复' }
      ],
      meds: [
        { name: '复方磺胺甲噁唑片（SMZ-TMP）', schedule: '每周五、六、日连服 3 天（按体表面积 5 mg TMP/kg/d 分 2 次口服），结疗后连服满 6 个月', since: '2026-04-18', note: '预防耶氏肺孢子菌肺炎（PJP）；HD-MTX 输注前后 72h 必须暂停！' },
        { name: '维生素 D3 滴剂 + 均衡营养支持', schedule: '每日口服 400 IU', since: '2026-08-25', note: '结疗后骨骼与体格追赶期常规补充' }
      ],
      visitPrep: [
        { kind: 'question', content: '目前结疗满 3 个月，CD19+ B 细胞已从 0 回升至 38 cells/μL、IgG 回升至 5.40 g/L，大概何时可以停服 SMZ-TMP 并重新规划儿童常规疫苗补种？', sourceRef: '免疫重建随访（IgG 5.40 / CD19+ 38）', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null },
        { kind: 'question', content: '多柔比星累积剂量为 120 mg/m²，目前心超 LVEF 66%，后续超声心动图需要每年复查还是每两年复查？', sourceRef: '心脏远期随访（LVEF 66%）', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null },
        { kind: 'checklist', content: '携带结疗 PET-CT（Deauville 1 分）光盘、6 剂利妥昔单抗与 10 次鞘注汇总单及最新淋巴细胞亚群化验单', sourceRef: '复诊资料清单', selectedForExport: true, addedOn: '2026-11-24', answeredOn: null }
      ],
      feelings: [
        { kind: 'feel', notedOn: '2026-05-03', topic: 'R-COPADM1 口腔溃疡期心疼与照护（仅本机可见）', body: '第一轮 HD-MTX 48 小时浓度有点偏高，孩子嘴里起了三处溃疡疼得吃不下饭，全家一夜没睡。好在医生及时加量亚叶酸钙解救，漱口液和温凉米糊撑了四天终于愈合了。', author: '家长', private: true },
        { kind: 'scan_anxiety', notedOn: '2026-11-17', topic: '结疗 3 个月复查前夜焦虑（仅本机可见）', body: '虽然知道伯基特淋巴瘤结疗后复发极少，但复查前还是紧张得手心出汗。看到彩超和 ctDNA 都是 0 的那一刻，心里的大石头终于彻底落地。', author: '家长', private: true }
      ],
      reports: [
        { reportKey: 'BL-PATH-01', title: '肠系膜肿物活检病理 + FISH t(8;14) IGH::MYC + NGS 报告', kind: '病理与FISH分子分型', reportedOn: '2026-04-09', sourceState: '原件已登记', keyFinding: '伯基特淋巴瘤，CD20+/CD10+/BCL6+/BCL2-/Ki-67 >98%，FISH t(8;14) 阳性 94%' },
        { reportKey: 'BL-PET-02', title: '结疗 18F-FDG PET-CT（R-CYM2 后）', kind: 'PET-CT与Deauville', reportedOn: '2026-08-20', sourceState: '原件已登记', keyFinding: 'Deauville 1 分（CMR），SPD 0.8 cm²，SUVmax 1.3' },
        { reportKey: 'BL-IMM-03', title: '结疗后 3 个月血清免疫球蛋白 + T/B/NK 亚群 + 心超报告', kind: '免疫重建与心脏超声', reportedOn: '2026-11-18', sourceState: '原件已登记', keyFinding: 'IgG 5.40 g/L，CD19+ 38 cells/μL 启动重建，LVEF 66%' }
      ],
      docs: [
        { name: '2026-04-09_伯基特淋巴瘤病理与FISH报告.pdf', docType: '病理/分子原件', docDate: '2026-04-09', state: '已核对' },
        { name: '2026-08-20_结疗PET-CT_Deauville1分.pdf', docType: '影像报告', docDate: '2026-08-20', state: '已核对' }
      ],
      hospitals: [
        { name: '国家儿童医学中心附属儿童医院（模拟）', dept: '儿童血液肿瘤科（淋巴瘤专业组）', contact: '周二/周四上午淋巴瘤随访门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT05204160', recordId: 'CTGOV:NCT05204160', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' },
        { nctId: 'NCT05892133', recordId: 'CTGOV:NCT05892133', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' }
      ]
    },
    {
      id: 'profile-b',
      name: '陆星辰（模拟档案 B · 14 岁女童）',
      ageYears: 14,
      tag: '原发纵隔大 B 细胞淋巴瘤 PMBCL · IPNHLSS Stage III · DA-EPOCH-R 免放疗',
      headline: '前上纵隔巨块 PMBCL（CD20+/CD30+/CD23+，FISH 9p24.1 扩增，初诊 SPD 86.1 cm² 伴上腔静脉受压）；完成 DA-EPOCH-R 6 周期动态滴定至 Dose Level 3，结疗 Deauville 2 分 + ctDNA 0.00%，成功豁免纵隔放疗！',
      anchorDate: '2026-04-05',
      anchorLabel: 'DA-EPOCH-R 6 周期 96h 持续灌注免纵隔放疗起点',
      actionPlan: '【病历原话摘录】1）结疗 PET-CT 达 Deauville 2 分（SUVmax 2.0 < 肝脏 2.8）且血浆 ctDNA 清零，按共识直接豁免纵隔放疗，保护青春期乳腺与心脏；2）每 3 个月复查胸部低剂量 CT/MRI、LDH、血清 IgG 与 CD19+ B 细胞；3）多柔比星经 96h 持续泵入+右雷佐生护心累计 264 mg/m²，每 6–12 个月复查心脏超声 LVEF。',
      dashKeys: ['TUMOR_SPD', 'DEAUVILLE_SCORE', 'SERUM_IGG', 'ECHO_LVEF'],
      isDemo: true,
      pathology: {
        specimenDate: '2026-04-03',
        primarySite: '前上纵隔巨块（10.5×8.2 cm，SPD 86.1 cm²）伴轻度上腔静脉受压及少许心包积液',
        histologyText: '超声引导下纵隔穿刺活检：大 B 细胞弥漫浸润伴特征性硬化性纤维条索分隔；免疫组化 CD20(弥漫强+)、CD79a(+)、PAX5(+)、CD30(灶性弱+)、CD23(+)、MAL(+)、BCL6(+)、CD10(-)、MUM1(+)、Ki-67(+ 80%)。',
        whoSubtypeText: 'WHO 5th：原发纵隔（胸腺）大 B 细胞淋巴瘤（Primary Mediastinal Large B-Cell Lymphoma, PMBCL）',
        fishGeneticsText: 'FISH 证实染色体 9p24.1（JAK2 / PD-L1 / PD-L2）扩增阳性，MYC / BCL2 / BCL6 无重排；NGS 检出 SOCS1 与 STAT6 突变，血浆 ctDNA 基线 VAF 9.60%。',
        ipnhlssStageText: 'IPNHLSS Stage III（胸腔原发纵隔巨块；双侧骨髓 0.0%，腰穿脑脊液 CNS1 阴性，初诊 LDH 620 U/L）',
        fabLmbGroupText: 'PMBCL 专用免放疗路径：一线采用 DA-EPOCH-R 6 周期（96 小时持续泵入 + 右雷佐生护心，依每周期 ANC 低谷动态滴定剂量）',
        cnsBmBaselineText: '双侧髂后上棘骨穿及活检阴性（0.0%）；腰穿 CSF 离心涂片阴性（CNS1）。',
        pathologyOrg: '儿童青少年血液肿瘤中心 · 病理科（模拟）',
        reportRef: 'PATH-2026-PMBCL-0403',
        subtypeLabel: 'PMBCL · 9p24.1 扩增 · DA-EPOCH-R 免放疗'
      },
      petImagingAssessments: [
        { assessedOn: '2026-04-05', timepointLabel: 'baseline', tumorSpdCm2: 86.1, deauvilleScore: 5, petSuvmax: 21.8, copD7ShrinkPct: null, imagingNoteVerbatim: '首诊基线 PET-CT：前上纵隔 10.5×8.2 cm 高代谢巨块，SUVmax 21.8（Deauville 5 分），轻度压迫上腔静脉伴少许心包积液。', scanOrg: '青少年肿瘤中心核医学科（模拟）', note: '初诊基线' },
        { assessedOn: '2026-05-18', timepointLabel: 'c2_eval', tumorSpdCm2: 28.4, deauvilleScore: 3, petSuvmax: 3.4, copD7ShrinkPct: null, imagingNoteVerbatim: 'DA-EPOCH-R 2 周期后复查：肿块缩小 67%，上腔静脉压迫与心包积液完全解除，Deauville 3 分。', scanOrg: '青少年肿瘤中心影像科（模拟）', note: '症状迅速缓解' },
        { assessedOn: '2026-07-02', timepointLabel: 'mid_pet', tumorSpdCm2: 11.5, deauvilleScore: 2, petSuvmax: 2.2, copD7ShrinkPct: null, imagingNoteVerbatim: 'DA-EPOCH-R 4 周期中期 PET-CT：纵隔病灶继续缩小，摄取低于肝脏，Deauville 2 分（CMR）。', scanOrg: '青少年肿瘤中心核医学科（模拟）', note: '中期 CMR' },
        { assessedOn: '2026-08-28', timepointLabel: 'eot_pet', tumorSpdCm2: 5.6, deauvilleScore: 2, petSuvmax: 2.0, copD7ShrinkPct: null, imagingNoteVerbatim: 'DA-EPOCH-R 6 周期结疗 PET-CT：前纵隔 5.6 cm² 纤维化残余影，SUVmax 2.0（低于肝脏 2.8），Deauville 2 分（CMR），结合 ctDNA 0.00% 成功豁免纵隔放疗！', scanOrg: '青少年肿瘤中心核医学科（模拟）', note: '成功豁免纵隔放疗' },
        { assessedOn: '2026-11-20', timepointLabel: 'fu_3m', tumorSpdCm2: 4.2, deauvilleScore: 2, petSuvmax: 1.8, copD7ShrinkPct: null, imagingNoteVerbatim: '结疗后 3 个月复查：前纵隔纤维瘢痕继续回缩至 4.2 cm²，Deauville 2 分，无复发征象。', scanOrg: '青少年肿瘤中心影像科（模拟）', note: '稳定随访' }
      ],
      treatments: [
        { courseKind: 'da_epoch_r_pmbcl', title: 'DA-EPOCH-R 动态滴定免疫化疗（6 周期 · 免放疗）', regimenText: '每 21 天 1 周期 × 6 周期：利妥昔单抗 375 mg/m² d1 + 96 小时持续泵入（依托泊苷+多柔比星+长春新碱，联用右雷佐生护心）+ 环磷酰胺 d5 + 泼尼松 d1–5；按每周两次 ANC 低谷递增滴定至 Dose Level 3', startDate: '2026-04-06', endDate: '2026-08-22', itInjectionCnt: 2, cycleCount: 6, cumulativeNote: '多柔比星经 96h 持续灌注累计 264 mg/m²，LVEF 维持 62%–64%；结疗 Deauville 2 分成功豁免纵隔放疗', statusText: '已完成', org: '青少年血液肿瘤科（模拟）', note: '已顺利返校读初三' }
      ],
      labs: [
        /* 组 1: tumor_pet_burden */
        { metricKey: 'TUMOR_SPD', date: '2026-04-05', carePhase: '首诊基线', value: 86.1, unit: 'cm²', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '前上纵隔 10.5×8.2 cm 巨块' },
        { metricKey: 'TUMOR_SPD', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 28.4, unit: 'cm²', method: '增强CT', org: '青少年肿瘤中心（模拟）', note: '上腔静脉受压解除' },
        { metricKey: 'TUMOR_SPD', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 11.5, unit: 'cm²', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '持续退缩' },
        { metricKey: 'TUMOR_SPD', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6 结疗', value: 5.6, unit: 'cm²', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '无活性纤维残余影，免放疗' },
        { metricKey: 'TUMOR_SPD', date: '2026-11-20', carePhase: '结疗后 3 月', value: 4.2, unit: 'cm²', method: '胸部低剂量CT', org: '青少年肿瘤中心（模拟）', note: '瘢痕继续回缩' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-04-05', carePhase: '首诊基线', value: 5, unit: '分', method: '18F-FDG PET-CT', org: '青少年肿瘤中心（模拟）', note: '高代谢纵隔巨块' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 3, unit: '分', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '早期代谢应答' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 2, unit: '分', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '中期 CMR' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6 结疗', value: 2, unit: '分', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '结疗 CMR，成功豁免放疗' },
        { metricKey: 'DEAUVILLE_SCORE', date: '2026-11-20', carePhase: '结疗后 3 月', value: 2, unit: '分', method: '随访评估', org: '青少年肿瘤中心（模拟）', note: '持续 CMR' },
        { metricKey: 'PET_SUVMAX', date: '2026-04-05', carePhase: '首诊基线', value: 21.8, unit: 'SUV', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '基线高代谢' },
        { metricKey: 'PET_SUVMAX', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 3.4, unit: 'SUV', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '大幅下降' },
        { metricKey: 'PET_SUVMAX', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 2.2, unit: 'SUV', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '低于肝脏背景' },
        { metricKey: 'PET_SUVMAX', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6 结疗', value: 2.0, unit: 'SUV', method: 'PET-CT', org: '青少年肿瘤中心（模拟）', note: '低于肝脏 2.8' },
        { metricKey: 'PET_SUVMAX', date: '2026-11-20', carePhase: '结疗后 3 月', value: 1.8, unit: 'SUV', method: '随访参照', org: '青少年肿瘤中心（模拟）', note: '稳定' },
        /* 组 2: tls_emergency */
        { metricKey: 'SERUM_URIC_ACID', date: '2026-04-05', carePhase: '首诊基线', value: 395, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '轻度升高，别嘌醇水化平稳过渡' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 260, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 245, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 250, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_URIC_ACID', date: '2026-11-20', carePhase: '结疗后 3 月', value: 248, unit: 'μmol/L', refLow: 120, refHigh: 360, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-04-05', carePhase: '首诊基线', value: 620, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '纵隔巨块 LDH 升高' },
        { metricKey: 'LDH_LEVEL', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 245, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '恢复正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 198, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 180, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'LDH_LEVEL', date: '2026-11-20', carePhase: '结疗后 3 月', value: 176, unit: 'U/L', refLow: 120, refHigh: 250, method: '生化常规', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-05', carePhase: '首诊基线', value: 1.55, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 1.38, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 1.36, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 1.35, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-20', carePhase: '结疗后 3 月', value: 1.34, unit: 'mmol/L', refLow: 1.1, refHigh: 1.95, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-04-05', carePhase: '首诊基线', value: 4.30, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 4.15, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 4.20, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 4.22, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_POTASSIUM', date: '2026-11-20', carePhase: '结疗后 3 月', value: 4.25, unit: 'mmol/L', refLow: 3.5, refHigh: 5.0, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-04-05', carePhase: '首诊基线', value: 2.32, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 2.36, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 2.38, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 2.40, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CALCIUM', date: '2026-11-20', carePhase: '结疗后 3 月', value: 2.41, unit: 'mmol/L', refLow: 2.1, refHigh: 2.6, method: '电解质', org: '青少年肿瘤中心（模拟）', note: '正常' },
        /* 组 3: cns_bm_involvement */
        { metricKey: 'CSF_CNS_GRADE', date: '2026-04-05', carePhase: '首诊腰穿', value: 1, unit: '级', method: 'CSF 涂片+流式', org: '青少年肿瘤中心（模拟）', note: 'CNS1 阴性' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-05-18', carePhase: 'C2 随访', value: 1, unit: '级', method: '临床评估', org: '青少年肿瘤中心（模拟）', note: 'CNS1' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-07-02', carePhase: 'C4 随访', value: 1, unit: '级', method: '临床评估', org: '青少年肿瘤中心（模拟）', note: 'CNS1' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-08-28', carePhase: 'C6 结疗', value: 1, unit: '级', method: '临床评估', org: '青少年肿瘤中心（模拟）', note: 'CNS1' },
        { metricKey: 'CSF_CNS_GRADE', date: '2026-11-20', carePhase: '结疗后 3 月', value: 1, unit: '级', method: '临床评估', org: '青少年肿瘤中心（模拟）', note: 'CNS1' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-04-05', carePhase: '首诊骨穿', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '双侧骨穿活检', org: '青少年肿瘤中心（模拟）', note: '骨髓阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-05-18', carePhase: 'C2', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '外周血复查', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-07-02', carePhase: 'C4', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '外周血复查', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-08-28', carePhase: 'C6 结疗', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '外周血复查', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'BM_LYMPHOMA_PCT', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0.0, unit: '%', refLow: 0, refHigh: 0, method: '外周血复查', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        /* 组 4: molecular_mrd */
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-04-05', carePhase: '首诊基线', value: 9.60, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA NGS', org: '分子诊断中心（模拟）', note: 'PMBCL SOCS1/STAT6 克隆基线' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 0.65, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '显著下降' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 0.03, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '接近清零' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6 结疗', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '彻底清零，佐证纵隔残余影为无活性瘢痕' },
        { metricKey: 'MYC_IGH_CTDNA_VAF', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '血浆 ctDNA ddPCR', org: '分子诊断中心（模拟）', note: '持续阴性' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-04-05', carePhase: '首诊基线', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '骨髓流式', org: '青少年肿瘤中心（模拟）', note: '骨髓未受累' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-05-18', carePhase: 'C2', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '外周血流式', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-07-02', carePhase: 'C4', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '外周血流式', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-08-28', carePhase: 'C6 结疗', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '外周血流式', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        { metricKey: 'FLOW_MRD_PCT', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0.00, unit: '%', refLow: 0, refHigh: 0.01, method: '外周血流式', org: '青少年肿瘤中心（模拟）', note: '阴性' },
        /* 组 5: hematology_nadir */
        { metricKey: 'ANC', date: '2026-04-05', carePhase: '首诊基线', value: 5.10, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'ANC', date: '2026-05-18', carePhase: 'C2 恢复期', value: 1.90, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '前周期低谷 0.62，递增至 Dose Level 2' },
        { metricKey: 'ANC', date: '2026-07-02', carePhase: 'C4 恢复期', value: 1.65, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '稳定于 Dose Level 3' },
        { metricKey: 'ANC', date: '2026-08-28', carePhase: 'C6 结疗', value: 2.20, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '恢复良好' },
        { metricKey: 'ANC', date: '2026-11-20', carePhase: '结疗后 3 月', value: 3.45, unit: '×10⁹/L', refLow: 1.5, refHigh: 6.5, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-04-05', carePhase: '首诊基线', value: 285, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-05-18', carePhase: 'C2 恢复期', value: 175, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-07-02', carePhase: 'C4 恢复期', value: 148, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '可按期进下周期' },
        { metricKey: 'PLT', date: '2026-08-28', carePhase: 'C6 结疗', value: 192, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'PLT', date: '2026-11-20', carePhase: '结疗后 3 月', value: 242, unit: '×10⁹/L', refLow: 150, refHigh: 400, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-04-05', carePhase: '首诊基线', value: 118, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'HB', date: '2026-05-18', carePhase: 'C2', value: 106, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '轻度下降' },
        { metricKey: 'HB', date: '2026-07-02', carePhase: 'C4', value: 102, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '稳定' },
        { metricKey: 'HB', date: '2026-08-28', carePhase: 'C6 结疗', value: 115, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '恢复' },
        { metricKey: 'HB', date: '2026-11-20', carePhase: '结疗后 3 月', value: 128, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '青少年肿瘤中心（模拟）', note: '正常' },
        /* 组 6: hd_mtx_pk */
        { metricKey: 'MTX_48H_CONC', date: '2026-04-05', carePhase: 'DA-EPOCH-R', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '未用全身 HD-MTX', org: '青少年肿瘤中心（模拟）', note: 'DA-EPOCH-R 不含全身 HD-MTX' },
        { metricKey: 'MTX_48H_CONC', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '未用全身 HD-MTX', org: '青少年肿瘤中心（模拟）', note: '仅预防性鞘注 MTX 12mg' },
        { metricKey: 'MTX_48H_CONC', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '未用全身 HD-MTX', org: '青少年肿瘤中心（模拟）', note: '无全身暴露' },
        { metricKey: 'MTX_48H_CONC', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '未用全身 HD-MTX', org: '青少年肿瘤中心（模拟）', note: '无全身暴露' },
        { metricKey: 'MTX_48H_CONC', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0.00, unit: 'μmol/L', refLow: 0, refHigh: 0.5, method: '非化疗期', org: '青少年肿瘤中心（模拟）', note: '非化疗期' },
        { metricKey: 'SERUM_CREATININE', date: '2026-04-05', carePhase: '首诊基线', value: 48, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-05-18', carePhase: 'C2', value: 50, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-07-02', carePhase: 'C4', value: 49, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-08-28', carePhase: 'C6 结疗', value: 47, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_CREATININE', date: '2026-11-20', carePhase: '结疗后 3 月', value: 46, unit: 'μmol/L', refLow: 25, refHigh: 65, method: '酶法肌酐', org: '青少年肿瘤中心（模拟）', note: '正常' },
        /* 组 7: immune_reconstitution */
        { metricKey: 'SERUM_IGG', date: '2026-04-05', carePhase: '首诊基线', value: 11.20, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_IGG', date: '2026-05-18', carePhase: 'C2 后', value: 8.40, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'SERUM_IGG', date: '2026-07-02', carePhase: 'C4 后', value: 6.50, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '青少年肿瘤中心（模拟）', note: '稳定' },
        { metricKey: 'SERUM_IGG', date: '2026-08-28', carePhase: 'C6 结疗', value: 5.60, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '青少年肿瘤中心（模拟）', note: '6 剂利妥昔单抗后轻度下降' },
        { metricKey: 'SERUM_IGG', date: '2026-11-20', carePhase: '结疗后 3 月', value: 6.30, unit: 'g/L', refLow: 6.0, refHigh: 15.0, method: '免疫比浊法', org: '青少年肿瘤中心（模拟）', note: '已回升至正常下限以上' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-04-05', carePhase: '首诊基线', value: 365, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '青少年肿瘤中心（模拟）', note: '正常' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-05-18', carePhase: 'C2 后', value: 4, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '青少年肿瘤中心（模拟）', note: 'B 细胞耗竭' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-07-02', carePhase: 'C4 后', value: 0, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '青少年肿瘤中心（模拟）', note: '排空' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-08-28', carePhase: 'C6 结疗', value: 0, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '青少年肿瘤中心（模拟）', note: '禁打减毒活疫苗' },
        { metricKey: 'CD19_B_CELL_COUNT', date: '2026-11-20', carePhase: '结疗后 3 月', value: 45, unit: 'cells/μL', refLow: 200, refHigh: 600, method: 'T/B/NK 流式亚群', org: '青少年肿瘤中心（模拟）', note: '早期启动重建' },
        /* 组 8: mucositis_neuro_ae */
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-04-05', carePhase: '首诊基线', value: 0, unit: '级', method: 'CTCAE v5.0', org: '青少年肿瘤中心（模拟）', note: '无黏膜炎' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-05-18', carePhase: 'DA-EPOCH-R C2', value: 1, unit: '级', method: 'CTCAE v5.0', org: '青少年肿瘤中心（模拟）', note: '轻度口腔红斑' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-07-02', carePhase: 'DA-EPOCH-R C4', value: 1, unit: '级', method: 'CTCAE v5.0', org: '青少年肿瘤中心（模拟）', note: 'Dose Level 3 轻度敏感，进食不受限' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-08-28', carePhase: 'DA-EPOCH-R C6', value: 0, unit: '级', method: 'CTCAE v5.0', org: '青少年肿瘤中心（模拟）', note: '无黏膜炎' },
        { metricKey: 'MUCOSITIS_GRADE', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0, unit: '级', method: '随访查体', org: '青少年肿瘤中心（模拟）', note: '正常' },
        /* 组 9: cardiac_growth_qol */
        { metricKey: 'ECHO_LVEF', date: '2026-04-05', carePhase: '首诊基线', value: 64, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '伴少许心包积液' },
        { metricKey: 'ECHO_LVEF', date: '2026-05-18', carePhase: 'C2 后', value: 63, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '心包积液完全吸收' },
        { metricKey: 'ECHO_LVEF', date: '2026-07-02', carePhase: 'C4 后', value: 62, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '右雷佐生+96h 持续滴注保护良好' },
        { metricKey: 'ECHO_LVEF', date: '2026-08-28', carePhase: 'C6 结疗', value: 62, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '多柔比星累积 264 mg/m²' },
        { metricKey: 'ECHO_LVEF', date: '2026-11-20', carePhase: '结疗后 3 月', value: 64, unit: '%', refLow: 55, refHigh: 75, method: '超声心动图', org: '心超室（模拟）', note: '收缩舒张功能完好' },
        { metricKey: 'HEIGHT_SDS', date: '2026-04-05', carePhase: '首诊基线', value: 0.30, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '立高测量', org: '青少年肿瘤中心（模拟）', note: '身高 162.5 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-05-18', carePhase: 'C2', value: 0.30, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '立高测量', org: '青少年肿瘤中心（模拟）', note: '身高 162.6 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-07-02', carePhase: 'C4', value: 0.28, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '立高测量', org: '青少年肿瘤中心（模拟）', note: '身高 162.7 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-08-28', carePhase: 'C6 结疗', value: 0.28, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '立高测量', org: '青少年肿瘤中心（模拟）', note: '身高 162.8 cm' },
        { metricKey: 'HEIGHT_SDS', date: '2026-11-20', carePhase: '结疗后 3 月', value: 0.32, unit: 'SD', refLow: -2.0, refHigh: 2.0, method: '立高测量', org: '青少年肿瘤中心（模拟）', note: '身高 163.2 cm' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-04-05', carePhase: '首诊基线', value: 60, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '青少年肿瘤中心（模拟）', note: '纵隔压迫气促受限' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-05-18', carePhase: 'C2 后', value: 80, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '青少年肿瘤中心（模拟）', note: '气促完全消失' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-07-02', carePhase: 'C4 后', value: 90, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '青少年肿瘤中心（模拟）', note: '居家自习状态好' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-08-28', carePhase: 'C6 结疗', value: 90, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '青少年肿瘤中心（模拟）', note: '结疗体能充沛' },
        { metricKey: 'LANSKY_KPS_SCORE', date: '2026-11-20', carePhase: '结疗后 3 月', value: 100, unit: '分', refLow: 80, refHigh: 100, method: 'Lansky 评分', org: '青少年肿瘤中心（模拟）', note: '正常返校读初三' }
      ],
      tlsPkLogs: [
        { loggedOn: '2026-04-05', uricAcidUmol: 395, ldhVal: 620, phosphorusMmol: 1.55, potassiumMmol: 4.30, calciumMmol: 2.32, mtx48hUmol: 0.00, creatinineUmol: 48, urinePhText: '别嘌醇口服 + 常规水化', rescueNote: 'PMBCL 纵隔巨块无急性 TLS，DA-EPOCH-R 方案不含全身 HD-MTX', org: '青少年肿瘤中心（模拟）', note: '平稳起步' }
      ],
      cnsBmMrdLogs: [
        { loggedOn: '2026-04-05', csfCnsGrade: 1, bmLymphomaPct: 0.0, ctdnaVafPct: 9.60, flowMrdPct: 0.00, itDrugsNote: '诊断性腰穿阴性（CNS1）', org: '青少年肿瘤中心（模拟）', note: '基线 ctDNA VAF 9.60%' },
        { loggedOn: '2026-08-28', csfCnsGrade: 1, bmLymphomaPct: 0.0, ctdnaVafPct: 0.00, flowMrdPct: 0.00, itDrugsNote: '结疗评估持续 CNS1', org: '青少年肿瘤中心（模拟）', note: 'ctDNA 清零 0.00%，佐证纵隔残余影无活性' }
      ],
      immuneMucositisLogs: [
        { assessedOn: '2026-07-02', regimenCycleText: 'DA-EPOCH-R C4 (Dose Level 3)', ancVal: 1.65, pltVal: 148, hbVal: 102, serumIggGl: 6.50, cd19BCellUl: 0, mucositisGrade: 1, pjpVaccineNote: '口服 SMZ-TMP 防 PJP，口腔仅 1 级轻度红斑', org: '青少年肿瘤中心（模拟）', note: '耐受优异' },
        { assessedOn: '2026-11-20', regimenCycleText: '结疗后 3 月', ancVal: 3.45, pltVal: 242, hbVal: 128, serumIggGl: 6.30, cd19BCellUl: 45, mucositisGrade: 0, pjpVaccineNote: 'IgG 回升至 6.30 g/L，CD19+ 45 cells/μL 启动重建，继续避免活疫苗', org: '青少年肿瘤中心（模拟）', note: '无感染' }
      ],
      cardiacGrowthRehabLogs: [
        { loggedOn: '2026-08-28', echoLvefPct: 62, anthracyclineMgm2: 264, heightCm: 162.8, heightSds: 0.28, lanskyKpsVal: 90, schoolRehabNote: '结疗成功豁免纵隔放疗，保护青春期乳腺与心脏远期健康', caregiverNote: '96h 持续泵入通过输液港完成，无外渗', note: '心超正常' },
        { loggedOn: '2026-11-20', echoLvefPct: 64, anthracyclineMgm2: 264, heightCm: 163.2, heightSds: 0.32, lanskyKpsVal: 100, schoolRehabNote: '正常返校读初三，规律作息并逐步恢复慢跑等轻中度运动', caregiverNote: '情绪阳光自信，已取除输液港准备中考冲刺', note: '全面康复' }
      ],
      meds: [
        { name: '复方磺胺甲噁唑片（SMZ-TMP）', schedule: '每周连服 3 天口服预防 PJP（结疗后连服满 3–6 个月，以主诊医嘱为准）', since: '2026-04-10', note: '利妥昔单抗后感染预防' }
      ],
      visitPrep: [
        { kind: 'question', content: '结疗后 3 个月纵隔纤维残余影已从 5.6 cm² 回缩至 4.2 cm²，后续第 6 个月复查是否只需胸部低剂量 CT 而无需再做 PET-CT？', sourceRef: '纵隔残余影随访（Deauville 2 分）', selectedForExport: true, addedOn: '2026-11-21', answeredOn: null },
        { kind: 'question', content: '多柔比星经 96h 持续泵入累积 264 mg/m²，准备参加初三体育锻炼时心率与运动强度有无限制？', sourceRef: '心脏远期随访（LVEF 64%）', selectedForExport: true, addedOn: '2026-11-21', answeredOn: null }
      ],
      feelings: [
        { kind: 'school_stress', notedOn: '2026-08-29', topic: '免放疗通知后的喜悦与初三学业担忧（仅本机可见）', body: '医生宣布结疗 PET Deauville 2 分且 ctDNA 清零、完全不需要做胸部放疗时，女儿抱着我哭了。休学半年后能顺利回班读初三，我们全家都很知足。', author: '家长', private: true }
      ],
      reports: [
        { reportKey: 'PMBCL-PATH-01', title: '前上纵隔穿刺病理 + FISH 9p24.1 扩增报告', kind: '病理与FISH分子分型', reportedOn: '2026-04-03', sourceState: '原件已登记', keyFinding: 'PMBCL，CD20+/CD30+/CD23+/Ki-67 80%，FISH 9p24.1 扩增阳性' },
        { reportKey: 'PMBCL-PET-02', title: 'DA-EPOCH-R 6 周期结疗 PET-CT', kind: 'PET-CT与Deauville', reportedOn: '2026-08-28', sourceState: '原件已登记', keyFinding: 'Deauville 2 分（CMR，SUVmax 2.0 < 肝脏 2.8），豁免纵隔放疗' }
      ],
      docs: [
        { name: '2026-04-03_PMBCL纵隔活检与9p24.1_FISH.pdf', docType: '病理/分子原件', docDate: '2026-04-03', state: '已核对' },
        { name: '2026-08-28_结疗PET-CT_免放疗评估.pdf', docType: '影像报告', docDate: '2026-08-28', state: '已核对' }
      ],
      hospitals: [
        { name: '儿童青少年血液肿瘤中心（模拟）', dept: '青少年淋巴瘤专科', contact: '周三下午淋巴瘤随访门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT04745949', recordId: 'CTGOV:NCT04745949', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' }
      ]
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
