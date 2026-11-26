# 小童淋宝 PedBcellPal · 儿童侵袭性成熟 B 细胞淋巴瘤专业医学架构简报（PEDBCELL-DOMAIN-SPEC）

> **工作台定位**：NCCN #65 儿童侵袭性成熟 B 细胞淋巴瘤（Pediatric Aggressive Mature B-Cell Lymphomas，`pediatric-b-cell-workbench`，**小童淋宝 PedBcellPal**）
> **诚实声明**：**0 患儿/家长访谈 · 0 临床审核**。本工作台所含 WHO 5th / ICC 淋巴造血肿瘤分类、St. Jude/Murphy 与国际儿科非霍奇金淋巴瘤分期（IPNHLSS）、FAB/LMB 危险度分层（Group A / B / C）、Inter-B-NHL Ritux 2010 / DA-EPOCH-R 随访指标、肿瘤溶解综合征（TLS）与大剂量甲氨蝶呤（HD-MTX）药代排泄监测及临床试验快照仅用于患儿家庭复诊资料整理与医患沟通准备；**所有临床试验登记状态均标注「未核实」，不代表入组资格或疗效预测，请以官方登记页及主诊儿童血液肿瘤专科医生评估为准**。

---

## 1. 硬性工程与命名空间契约（供 `@pedbcell-builder` 与 `@pedbcell-auditor` 对齐）

- `API_PREFIX = 'pediatric-b-cell'`
- `PLUGIN_ID = 'pediatric-b-cell-main'`
- `DB_FILE = 'pediatric_b_cell_workbench.sqlite'`
- 前端全局命名空间：`window.PEDBCELL_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时兼容 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`）
- 路由入口：`dsh/index.js` 注册 `'/pediatric-b-cell'` 与 `'/api/pediatric-b-cell'`，`src/client.js` 中 `UI_ENTRY = '/pediatric-b-cell/'`（并同步编译 `lib/client.js`）
- 门禁首两项：`package.json` 的 `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`

---

## 2. 儿童侵袭性成熟 B 细胞淋巴瘤核心疾病谱（NCCN Pediatric Aggressive Mature B-Cell Lymphomas + WHO 5th）

儿童与青少年侵袭性成熟 B 细胞非霍奇金淋巴瘤（Mature B-Cell NHL）占儿童非霍奇金淋巴瘤的 50%–60%，其增殖动力学极快（倍增时间可短至 24–48 小时）、易发生急性肿瘤溶解综合征（TLS）及中枢神经系统（CNS）/骨髓（BM）受累，对短程、高强度、含利妥昔单抗（Rituximab）与大剂量甲氨蝶呤（HD-MTX）/大剂量阿糖胞苷（HD-Ara-C）的脉冲式免疫化疗（Inter-B-NHL Ritux 2010 / FAB-LMB96 / BFM-NHL）高度敏感，治愈率可达 85%–95% 以上。

### 2.1 三大核心病理与分子亚型

| 疾病亚型（WHO 5th / NCCN） | 核心分子与免疫表型特征 | 好发部位与临床表现 | 标准一线免疫化疗方案与 3–5 年 EFS |
|---|---|---|---|
| **伯基特淋巴瘤 / 伯基特白血病**（Burkitt Lymphoma / Burkitt Leukemia, **BL / B-AL**） | 典型染色体易位 **`t(8;14)(q24;q32)`（`IGH::MYC`，占 80%）** 或变异型 `t(2;8)(p12;q24)`（`IGK::MYC`）、`t(8;22)(q24;q11)`（`IGL::MYC`）；增殖指数 **`Ki-67 >95%`（常达 99%–100%）**；生发中心 B 表型：`CD20+`、`CD19+`、`CD10+`、`BCL6+`、**`BCL2-`（阴性）**、`TdT-`、`sIgM+`；常见 `TCF3`（E2A）/ `ID3` 及 `CCND3` 突变，不伴 `BCL2`/`BCL6` 双打击重排 | 散发型好发于**回盲部/腹腔肠系膜肿块**（常以急性肠套叠、腹痛、腹水、巨块伴高 LDH >1000 U/L 起病）、咽淋巴环（Waldeyer 环）、颌面部、肾脏、卵巢；骨髓淋系原始/幼稚B细胞 **≥25% 定义为伯基特白血病（B-AL）**；易累及中枢神经系统（脑膜、颅神经麻痹） | **FAB/LMB96** 或 **Inter-B-NHL Ritux 2010** 危险度分层治疗：<br>• **Group A**（完全切除 I 期/腹部 II 期）：2 周期 COPAD（免鞘注/免 HD-MTX），EFS **>98%**<br>• **Group B**（中危未完全切除）：COP 减瘤 → 2 周期 **R-COPADM**（HD-MTX `3 g/m²`）→ 2 周期 **R-CYM** 巩固，EFS **>92%**<br>• **Group C**（高危 BM ≥25% 或 CNS+）：COP 减瘤 → 2 周期强化 **R-COPADM**（HD-MTX `8 g/m²`）→ 2 周期 **R-CYVE**（HD-Ara-C + 依托泊苷）+ 维持序列，EFS **85%–90%** |
| **儿童弥漫大 B 细胞淋巴瘤**（Pediatric Diffuse Large B-Cell Lymphoma, **pDLBCL**） | `CD20+`、`CD19+`、`CD79a+`、`PAX5+`，`Ki-67` 通常 `60%–90%`；按 Hans 算法分为：**生发中心 B 细胞样（GCB 型，儿童占比 >75%–85%，`CD10+` 或 `CD10-/BCL6+/MUM1-`，预后极佳）** 与 **非生发中心型（non-GCB / ABC 型，`MUM1+`/`FOXP1+`）**；約 30% 伴 `MYC` 重排，罕见成人型 `t(14;18)` `IGH::BCL2` 易位（需与儿童滤泡性淋巴瘤/伴 `IRF4` 重排大 B 细胞淋巴瘤鉴别） | 颈部/纵隔/腹腔淋巴结肿大、韦氏环、骨病变或结外内脏病灶；肿瘤溶解风险较典型伯基特略低，但巨块或 LDH >2×ULN 者仍属高危 | 与儿童伯基特淋巴瘤采用**相同的 FAB/LMB 或 Inter-B-NHL Ritux 2010 短程脉冲方案（Group A / B / C）**（而非成人 R-CHOP 方案），3 年 EFS **>90%**；青少年与年轻成人（AYA）也可评估 DA-EPOCH-R |
| **原发纵隔（胸腺）大 B 细胞淋巴瘤**（Primary Mediastinal Large B-Cell Lymphoma, **PMBCL**） | 起源于胸腺髓质 B 细胞：`CD20+`、`CD19+`、`CD79a+`、**`CD30+`（弱/灶性阳性，占 80%）**、**`CD23+`（70%）**、`MAL+`、`BCL6+/-`、`CD10-`；分子特征为 **染色体 `9p24.1` 扩增（`JAK2`、`PD-L1/CD274`、`PD-L2/PDCD1LG2` 过表达）** 与 **`CIITA` 重排**（导致 MHC II 类分子下调及免疫逃逸），基因表达谱与经典型霍奇金淋巴瘤（cHL）有重叠 | 好发于青春期与青少年（尤其 12–18 岁女性），表现为**前上纵隔巨大肿块（通常 >7–10 cm）**，常压迫入侵上腔静脉导致**上腔静脉综合征（SVCS）**、气管受压呼吸困难、心包积液或胸腔积液 | 首选 **DA-EPOCH-R 方案（剂量调整依托泊苷 + 泼尼松 + 长春新碱 + 环磷酰胺 + 多柔比星 + 利妥昔单抗，6–8 周期，通过 96 小时持续静脉滴注降低蒽环类心脏峰值毒性并免除纵隔放疗）** 或 Inter-B-NHL Ritux 2010；复发/难治 PMBCL 对 **PD-1 抑制剂（帕博利珠单抗/纳武利尤单抗）± 维布妥昔单抗（BV）** 或 **CD19 CAR-T** 高度敏感 |

> **特殊罕见亚型鉴别备注（NCCN Pediatric B-Cell 病理规范）**：
> - **伴 `11q` 异常的高级别/伯基特样 B 细胞淋巴瘤（Burkitt-like lymphoma with 11q aberration / High-grade B-cell lymphoma with 11q aberration）**：形态学与表型酷似伯基特淋巴瘤（`CD10+`、`BCL6+`、`BCL2-`、`Ki-67 >90%`），但 **`MYC` 重排阴性**，FISH 显示特征性 **`11q23.2-q23.3` 近端扩增与 `11q24.1-qter` 远端缺失**；临床按儿童成熟 B 方案（FAB/LMB）治疗预后优异。
> - **伴 `IRF4` 重排的大 B 细胞淋巴瘤（LBCL with *IRF4* rearrangement）**：好发于儿童咽扁桃体/韦氏环或头颈部淋巴结，强表达 `IRF4/MUM1` 与 `BCL6`，FISH 证实 `IRF4`（6p25）重排，多为局限期且预后良好。

---

### 2.2 St. Jude / Murphy 分期与国际儿科非霍奇金淋巴瘤分期系统（IPNHLSS Stage I–IV）

国际儿科非霍奇金淋巴瘤分期系统（International Pediatric Non-Hodgkin Lymphoma Staging System, **IPNHLSS**，Rosolen et al., *J Clin Oncol* 2015）在经典 St. Jude / Murphy 分期基础上，整合了现代流式细胞术、免疫组化及分子微小播散（MDD/MRD）记录：

| 分期 | St. Jude / Murphy 与 IPNHLSS 解剖定义 | 关键临床与排除边界 |
|---|---|---|
| **Stage I（I 期）** | **单一肿瘤病灶**（结内或结外，如单侧扁桃体、单一外周淋巴结区或单一胃肠道可全切病灶），**不包括纵隔和腹腔未切除肿块** | 纵隔、腹膜后或腹腔广泛病变**绝不归为 I 期** |
| **Stage II（II 期）** | • 膈肌**同一侧** ≥2 个结内或结外肿瘤区；或<br>• **原发胃肠道肿瘤**（常在回盲部）伴或不伴仅限于邻近肠系膜淋巴结受累，且**经肉眼完全手术切除（Gross Total Resection, 切缘阴性且无腹水淋巴瘤细胞）** | 若原发腹腔病变未能完全手术切除（仅做活检或有残余/腹水阳性），一律升为 **Stage III** |
| **Stage III（III 期）** | • **膈肌两侧（胸腔+腹腔）**均受累；或<br>• **任何原发胸内肿瘤**（纵隔、胸腺、胸膜、肺门）；或<br>• **任何广泛原发腹腔内病变**（不可完全切除，或累及肝脏、脾脏、肾脏、卵巢、腹膜后、肠系膜根部）；或<br>• **任何椎旁或硬膜外（Paraspinal / Epidural）肿瘤**（不论其他部位是否受累） | 骨髓淋巴瘤细胞 `<25%`（IPNHLSS 将骨髓 `<25%` 形态学或流式检出记为 `Stage III, BM+` 亚标记），且无中枢神经系统受累（`CNS-`） |
| **Stage IV（IV 期）** | 诊断时即合并**中枢神经系统受累（`CNS+`）** 及/或 **骨髓广泛受累（`BM+`，骨髓涂片中淋巴瘤细胞 / L3 原始幼稚 B 细胞比例 `≥25%`，或伴外周血白血病相）**（无论其他原发部位如何） | 注意：在 FAB/LMB 协作组分层中，骨髓淋巴瘤细胞 `5%–24%` 虽归入 Stage IV（或 IPNHLSS BM-m），但在无 CNS+ 时若 `<25%` 按 **Group B** 治疗，`≥25%`（伯基特白血病 B-AL）或 `CNS+` 一律归入 **Group C** |

---

### 2.3 FAB / LMB 与 Inter-B-NHL Ritux 2010 危险度分层及 CNS+ / BM+ 受累法定原话

| 危险度组别 | 纳入标准（精准临床原话） | CNS+ 与 BM+ 核心判定红线 | 标准强化梯度与利妥昔单抗配置 |
|---|---|---|---|
| **Group A（低危组）** | **完全手术切除的 Stage I** 病变，或**完全手术切除的腹腔 Stage II**（如回盲部肠套叠急诊右半结肠/回盲部切除术后，肠系膜边缘淋巴结阴性、腹水细胞学阴性、术后 CT/PET 无残余病灶） | `BM-`（骨髓 0%）且 `CNS-`（CNS1） | **2 周期 COPAD**（环磷酰胺 + 长春新碱 + 泼尼松 + 多柔比星），**无需预减瘤 COP，无需大剂量 MTX，无需鞘内注射，无需利妥昔单抗** |
| **Group B（中危组）** | • 未完全切除的 Stage I / Stage II；<br>• 所有 **Stage III**（含腹腔巨块、纵隔肿瘤、椎旁肿瘤、LDH 升高 >2×ULN）；<br>• **CNS 阴性（`CNS1`）且骨髓淋巴瘤细胞 `<25%`** 的 Stage IV | • `CNS1`（脑脊液无淋巴瘤细胞、无颅神经麻痹、头颅/脊髓 MRI 无脑实质或脑膜肿块）；<br>• 骨髓淋巴瘤细胞 `<25%`；<br>• **评估关键节点**：**COP 预减瘤第 7 天肿瘤缩小必须 `≥20%`**（若 `<20%` 为 COP 无应答，必须立即升级转入 **Group C** 强化方案！）；**R-COPADM1/2 后中期评估**若仍有活性残余亦需升级 | **COP 预减瘤**（搭配拉布立酶防 TLS）→ **2 周期 R-COPADM**（利妥昔单抗 `375 mg/m²` + **HD-MTX `3 g/m²` 3 小时滴注** + 分次环磷酰胺 + 多柔比星 + 长春新碱 + 泼尼松 + 双联/三联鞘注）→ **2 周期 R-CYM**（利妥昔单抗 + 中剂量 Ara-C `100 mg/m²/d × 5d` 持续滴注 + HD-MTX `3 g/m²` + 鞘注） |
| **Group C（高危组）** | 存在以下任一高危特征：<br>1. **骨髓广泛受累 / 伯基特白血病（`BM ≥25%` L3 淋巴瘤细胞）**；<br>2. **中枢神经系统阳性（`CNS+`）**；<br>3. Group B 患者在 **COP 预减瘤第 7 天肿瘤缩小 `<20%`**，或巩固后组织病理证实残余活性瘤细胞 | **`CNS+` 法定判定标准（满足其一即定为 `CNS+`）**：<br>• **CSF 阳性（CNS2/CNS3）**：腰穿脑脊液离心涂片（Cytospin）或流式细胞术确认存在任何形态学明确的淋巴瘤细胞（L3 细胞）；<br>• **颅神经麻痹（Cranial Nerve Palsy）**：无法用颅外神经受压解释的脑神经麻痹（如面神经麻痹、动眼/外展神经麻痹、下颌颏部麻木综合征 Numb Chin Syndrome）；<br>• **中枢实质或脑膜肿块**：头颅或脊髓增强 MRI 证实脑实质、软脑膜或硬脊膜内肿块（注：单纯颅骨/眼眶骨或硬膜外椎旁压迫而硬脑膜完整且 CSF 阴性者，记为 CNS 危险因素但按强化鞘注处理） | **COP 预减瘤** → **2 周期强化 R-COPADM**（利妥昔单抗 d-2 & d1 双剂 + **超高剂量 HD-MTX `8 g/m²` 4 小时滴注**，24h 起亚叶酸钙强化解救 + 强化三联鞘注：MTX + 氢化可的松 + Ara-C）→ **2 周期 R-CYVE**（**大剂量阿糖胞苷 HD-Ara-C `3 g/m²` q12h** + 持续滴注 Ara-C + **依托泊苷 VP-16 `200 mg/m²/d`**；若 `CNS+`，在 R-CYVE 期间插入额外 HD-MTX `8 g/m²` + 高频三联鞘注，免除全颅脑放疗！）→ **4 周期维持化疗（m1–m4）** |

---

## 3. 九大随访指标分组架构（含 5 点趋势示例数据与离散散点示例）

为全面覆盖儿童侵袭性成熟 B 细胞淋巴瘤从首诊急诊肿瘤溶解综合征（TLS）抢救、HD-MTX 药代解救、CNS/骨髓微小残留清零、中期/末期 PET-CT Deauville 代谢评估，到利妥昔单抗后免疫球蛋白/B 细胞重建与蒽环类心脏远期毒性的全周期随访，本架构定义 **9 大医学随访指标分组（共 21 项明细指标）**。

> **工程映射说明（供 `@pedbcell-builder` 实现 `METRIC_GROUPS` 与 `METRIC_DEFS`）**：
> - Builder 可在 `prototypes/v0.1/demo-data.js`、`public/app.js` 与 `lib/db.mjs` 中直接采用下方 **9 大分组**。
> - 为保证一图秀右侧末端标签零重叠并同时展示连续曲线（`chartMode: 'curve'`）与离散散点（`chartMode: 'dots'`），下方为每组核心指标均提供了完整的 **5 点纵向趋势示例数据**，其中**分组 1（`DEAUVILLE_SCORE` PET-CT Deauville 五分法评分 1–5 分）**、**分组 3（`CSF_CNS_GRADE` 脑脊液与中枢受累分级 CNS1–CNS3，1–3 级）** 与 **分组 8（`MUCOSITIS_GRADE` HD-MTX 口腔黏膜炎 CTCAE 分级 0–4 级）** 明确采用离散散点模式（**`chartMode: 'dots'`**，只画圆点不连折线）。

### 3.1 九大随访指标分组总览表

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`catTitle`) | 核心指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 临床判读阈值 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `tumor_pet_burden` | 肿瘤负荷与 PET/影像评估 | `TUMOR_SPD`<br>`DEAUVILLE_SCORE`<br>`PET_SUVMAX` | 靶病灶垂直双径乘积之和<br>PET-CT Deauville 五分法评分<br>病灶最大标准摄取值 | SPD<br>Deauville<br>SUVmax | `cm²`<br>`分` (1–5)<br>`SUV` | **SPD**：COP 第 7 天缩小 `≥20%` 为有应答，完全缓解目标 `<1.0 cm²`（或残余无代谢活性）；**Deauville（离散 1–5 分）**：`1–3 分`（摄取 ≤ 肝脏背景）为完全代谢缓解（CMR），`4–5 分` 需活检排查残余活性瘤 | `curve`（SPD / SUVmax）<br>**`dots`（`DEAUVILLE_SCORE` 离散散点）** |
| **组 2** | `tls_emergency` | 肿瘤溶解综合征（TLS）高危防线 | `SERUM_URIC_ACID`<br>`LDH_LEVEL`<br>`SERUM_PHOSPHORUS`<br>`SERUM_POTASSIUM`<br>`SERUM_CALCIUM` | 血清尿酸浓度（拉布立酶监测）<br>血清乳酸脱氢酶<br>血清无机磷<br>血清钾离子<br>血清总钙/游离钙 | UA<br>LDH<br>Phos (P)<br>Potassium (K)<br>Calcium (Ca) | `μmol/L`<br>`U/L`<br>`mmol/L`<br>`mmol/L`<br>`mmol/L` | **血尿酸**：正常 `120–360 μmol/L`（`≥476 μmol/L` 符合 Cairo-Bishop 实验室 TLS，拉布立酶 `0.2 mg/kg` 给药后 4h 可骤降至 `<50 μmol/L`，血样必须**冰浴送检**）；**LDH**：`120–250 U/L`（`>500 U/L` 即 >2×ULN 为高肿瘤负荷）；**血磷** `1.10–1.95 mmol/L`（`≥2.1 mmol/L` 为儿童高磷血症）；**血钾** `3.5–5.0 mmol/L`（`≥6.0` 警惕心律失常）；**血钙** `2.10–2.60 mmol/L`（`<1.75` 继发低钙抽搐） | `curve` |
| **组 3** | `cns_bm_involvement` | 中枢与骨髓受累评估 | `CSF_CNS_GRADE`<br>`BM_LYMPHOMA_PCT` | 中枢受累分级（CNS1 / CNS2 / CNS3）<br>骨髓涂片淋巴瘤细胞（L3）比例 | CNS Status<br>BM Blast % | `级` (1–3)<br>`%` | **`CSF_CNS_GRADE`（离散 1–3 级）**：`1 级` = CNS1（CSF 无淋巴瘤细胞且 MRI 阴性）· `2 级` = CNS2（CSF WBC <5/μL 但离心涂片见淋巴瘤细胞）· `3 级` = CNS3（CSF WBC ≥5/μL 伴淋巴瘤细胞，或颅神经麻痹，或脑/脑膜实质肿块）；**骨髓比例**：正常 `0%`（`5%–24%` 为骨髓受累 Group B，`≥25%` 定义为伯基特白血病 B-AL 归入 Group C） | **`dots`（`CSF_CNS_GRADE` 离散散点）**<br>`curve`（`BM_LYMPHOMA_PCT`） |
| **组 4** | `molecular_mrd` | 分子遗传与微小残留（MRD） | `MYC_IGH_CTDNA_VAF`<br>`FLOW_MRD_PCT` | 血浆/CSF `MYC::IGH` ctDNA 变异丰度<br>骨髓多参数流式细胞术 MRD | MYC ctDNA<br>Flow MRD | `%`<br>`%` | **`MYC_IGH_CTDNA_VAF`**：诱导化疗 R-COPADM 2 周期后目标转阴（`<0.01%`）；**流式 MRD**：灵敏度 `10⁻⁴`（`<0.01%` 为 MRD 阴性），持续阳性提示高复发风险需桥接双抗或 CAR-T | `curve` |
| **组 5** | `hematology_nadir` | 血液学与骨髓抑制 | `ANC`<br>`PLT`<br>`HB` | 中性粒细胞绝对值<br>血小板计数<br>血红蛋白浓度 | ANC<br>PLT<br>Hb | `×10⁹/L`<br>`×10⁹/L`<br>`g/L` | **ANC**：正常 `1.50–6.50 ×10⁹/L`（R-COPADM/R-CYVE 后第 8–12 天常降至 `<0.2 ×10⁹/L` 极重度粒缺，需 PEG-rhG-CSF 支持；进入下一周期需恢复至 `ANC ≥1.0 ×10⁹/L` 且 `PLT ≥100 ×10⁹/L`） | `curve` |
| **组 6** | `hd_mtx_pk` | 大剂量甲氨蝶呤（HD-MTX）药代与解救 | `MTX_48H_CONC`<br>`SERUM_CREATININE` | 给药 48h（及 72h）甲氨蝶呤血药浓度<br>血清肌酐（监测 MTX 结晶性肾损伤） | 48h MTX<br>SCr | `μmol/L`<br>`μmol/L` | **48h MTX 血药浓度**：安全排泄目标 `<0.40–0.50 μmol/L`（72h 目标 `<0.10–0.20 μmol/L`）；若 48h `>1.0 μmol/L` 或血肌酐较基线上升 `≥50%` 为 **HD-MTX 排泄延迟**，必须立即按列线图成倍上调亚叶酸钙（Leucovorin）剂量、强化水化（`3000 mL/m²/d`）与碳酸氢钠碱化（尿 `pH 7.0–8.0`），极高浓度时启用羧肽酶 G2（Glucarpidase） | `curve` |
| **组 7** | `immune_reconstitution` | 免疫球蛋白与 B 细胞重建 | `SERUM_IGG`<br>`CD19_B_CELL_COUNT` | 利妥昔单抗后血清 IgG 浓度<br>外周血 CD19+ B 淋巴细胞绝对计数 | IgG<br>CD19+ B | `g/L`<br>`cells/μL` | **血清 IgG**：儿童正常 `6.0–15.0 g/L`；6 剂利妥昔单抗（Rituximab）靶向耗竭 CD20+ B 细胞后，外周血 `CD19+` B 细胞常在 6–9 个月内维持 `0–10 cells/μL`（正常 `200–600 cells/μL`），易并发持续性**低丙种球蛋白血症**；当 `IgG <4.0 g/L` 或伴反复窦肺感染时，需定期静脉输注丙种球蛋白（IVIG `400 mg/kg`）替代并严禁接种减毒活疫苗！ | `curve` |
| **组 8** | `mucositis_neuro_ae` | 口腔黏膜炎与神经毒性 | `MUCOSITIS_GRADE` | CTCAE v5.0 口腔黏膜炎/溃疡分级（辅项：VCR 周围神经/HD-Ara-C 小脑毒性） | Mucositis | `级` (0–4) | **`MUCOSITIS_GRADE`（离散 0–4 级）**：`0 级` 无黏膜炎 · `1 级` 轻度红斑/无症状 · `2 级` 斑片状溃疡/疼痛但能进流食 · `3 级` 融合性溃疡/重度疼痛无法经口进食（需静脉营养 TPN + 吗啡自控镇痛 PCA）· `4 级` 组织坏死/危及气道 | **`dots`（`MUCOSITIS_GRADE` 离散散点）** |
| **组 9** | `cardiac_growth_qol` | 心脏远期毒性与体能生长 | `ECHO_LVEF`<br>`HEIGHT_SDS`<br>`LANSKY_KPS_SCORE` | 超声心动图左室射血分数<br>身高年龄标准差积分（Z 值）<br>Lansky 儿童游戏体能 / KPS 评分 | LVEF<br>Height SDS<br>Lansky/KPS | `%`<br>`SD`<br>`分` (0–100) | **LVEF**：正常 `≥55%–60%`（下降 `<50%` 或较基线下降 `>10%` 提示多柔比星心脏毒性，需严格核算蒽环类累积剂量：Group B `120 mg/m²`，Group C `180 mg/m²`，DA-EPOCH-R 约 `240–300 mg/m²`，必要时联用右雷佐生 Dexrazoxane）；**身高 SDS**：`-2.0 ~ +2.0 SD`；**Lansky/KPS**：`90–100 分` 正常上学活动 | `curve` |

---

### 3.2 九大分组核心指标临床意义与 5 点纵向趋势 / 离散散点完整示例数据

以下提供每组代表性核心指标的医学释义与 **5 个标准随访时间点（`2026-04` 首诊急诊 TLS/COP 减瘤期 → `2026-05` R-COPADM1 诱导后 → `2026-06` R-COPADM2 中期 PET 评估 → `2026-08` R-CYM/R-CYVE 巩固结疗 → `2026-11` 结疗后 3 个月免疫重建随访）** 的真实临床质感数据，供 Builder 直接写入 SQLite 种子与 `prototypes/v0.1/demo-data.js`。

#### 分组 1：肿瘤负荷与 PET/影像评估（`tumor_pet_burden`）—— **含离散散点 `DEAUVILLE_SCORE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `TUMOR_SPD`（CT/MRI 靶病灶最大垂直双径乘积之和，`cm²`，`chartMode: 'curve'`）；
  2. `DEAUVILLE_SCORE`（¹⁸F-FDG PET-CT 国际儿科淋巴瘤 Lugano/Deauville 五分法评分，`分`，1–5 分，**`chartMode: 'dots'` 离散散点**）；
  3. `PET_SUVMAX`（靶病灶最大标准摄取值，`SUV`，`chartMode: 'curve'`）。
- **临床意义**：
  - **COP 第 7 天早早期应答铁律**：FAB/LMB 与 Inter-B-NHL Ritux 2010 方案要求在预减瘤 COP（环磷酰胺+长春新碱+泼尼松）第 7 天必须复查超声/CT 测量靶病灶 SPD；若缩小 `<20%` 定义为预减瘤不良应答，Group B 必须立即升级为 Group C。
  - **Deauville 五分法（离散 1–5 分）**：`1 分` 无摄取；`2 分` 摄取 ≤ 纵隔血池；`3 分` 摄取 > 纵隔血池但 ≤ 肝脏背景；`4 分` 摄取轻中度高于肝脏；`5 分` 摄取显著高于肝脏（>2–3 倍）或出现新病灶。儿童伯基特淋巴瘤或 PMBCL 化疗后常遗留无活性的坏死纤维化残余团块或**反应性胸腺增生（Thymic Rebound）**，Deauville `1–3 分` 定义为完全代谢缓解（CMR）；若结疗 PET 为 `4–5 分`，因儿童假阳性率高，**严禁仅凭 PET 盲目升级放疗或移植，必须行穿刺/切除活检病理确认是否有存活淋巴瘤细胞**。
- **5 点趋势与离散散点示例数据**：
  - **档案 A（周子轩 · 8 岁男童 · 散发型伯基特淋巴瘤 IPNHLSS Stage III · FAB/LMB Group B 高 LDH 亚组）**：
    - `2026-04-10`（首诊基线，回盲部及肠系膜巨块 9.0×7.6 cm + 腹膜后淋巴结）：`TUMOR_SPD = 76.4 cm²` · `DEAUVILLE_SCORE = 5 分` · `PET_SUVMAX = 24.6 SUV`
    - `2026-04-18`（COP 预减瘤第 7 天评估）：`TUMOR_SPD = 32.0 cm²`（较基线缩小 **58.1% ≥ 20%**，预减瘤敏感应答，按期进入 R-COPADM1）· `DEAUVILLE_SCORE = 4 分` · `PET_SUVMAX = 11.2 SUV`
    - `2026-06-12`（R-COPADM 2 周期后中期 PET-CT）：`TUMOR_SPD = 3.2 cm²`（缩小 >95%）· `DEAUVILLE_SCORE = 2 分`（摄取低于纵隔血池，达中期完全代谢缓解 CMR）· `PET_SUVMAX = 1.9 SUV`
    - `2026-08-20`（R-CYM 2 周期巩固结束结疗 PET-CT）：`TUMOR_SPD = 0.8 cm²`（仅肠系膜微小陈旧瘢痕）· `DEAUVILLE_SCORE = 1 分`（持续 CMR）· `PET_SUVMAX = 1.3 SUV`
    - `2026-11-18`（结疗后 3 个月复查腹部增强 MRI/超声）：`TUMOR_SPD = 0.5 cm²` · `DEAUVILLE_SCORE = 1 分` · `PET_SUVMAX = 1.2 SUV`（持续无病生存）
  - **档案 B（陆星辰 · 14 岁女童 · 原发纵隔大 B 细胞淋巴瘤 PMBCL Stage III · 合并初诊上腔静脉受压，采用 DA-EPOCH-R 6 周期免放疗方案）**：
    - `2026-04-05`（首诊基线，前上纵隔 10.5×8.2 cm 巨块伴心包少许积液）：`TUMOR_SPD = 86.1 cm²` · `DEAUVILLE_SCORE = 5 分` · `PET_SUVMAX = 21.8 SUV`
    - `2026-05-18`（DA-EPOCH-R 2 周期后）：`TUMOR_SPD = 28.4 cm²`（上腔静脉压迫完全解除）· `DEAUVILLE_SCORE = 3 分` · `PET_SUVMAX = 3.4 SUV`
    - `2026-07-02`（DA-EPOCH-R 4 周期中期 PET-CT）：`TUMOR_SPD = 11.5 cm²` · `DEAUVILLE_SCORE = 2 分` · `PET_SUVMAX = 2.2 SUV`
    - `2026-08-28`（DA-EPOCH-R 6 周期结疗 PET-CT）：`TUMOR_SPD = 5.6 cm²`（前纵隔纤维化残余影，SUVmax 低于肝脏 `2.8`）· `DEAUVILLE_SCORE = 2 分`（达 CMR，成功豁免纵隔放疗！）· `PET_SUVMAX = 2.0 SUV`
    - `2026-11-20`（结疗后 3 个月复查）：`TUMOR_SPD = 4.2 cm²`（残余纤维灶继续回缩）· `DEAUVILLE_SCORE = 2 分` · `PET_SUVMAX = 1.8 SUV`

#### 分组 2：肿瘤溶解综合征（TLS）高危防线（`tls_emergency`）
- **核心指标**：`SERUM_URIC_ACID`（血清尿酸，`μmol/L`，`chartMode: 'curve'`）、`LDH_LEVEL`（血清乳酸脱氢酶，`U/L`，`chartMode: 'curve'`）、`SERUM_PHOSPHORUS`（血磷，`mmol/L`）、`SERUM_POTASSIUM`（血钾，`mmol/L`）、`SERUM_CALCIUM`（血钙，`mmol/L`）。
- **临床意义**：伯基特淋巴瘤/白血病（尤其 Stage III/IV 腹腔巨块且 `LDH > 2×ULN` 即 `>500 U/L` 或 `>1000 U/L`）是儿科肿瘤中**自发性及化疗诱导性急性肿瘤溶解综合征（TLS）风险最高**的病种。大量淋巴瘤细胞崩解释放嘌呤代谢产物（尿酸）、钾离子和磷酸盐（磷酸盐与钙结合沉淀于肾小管导致高磷低钙与急性肾衰竭）。
  - **拉布立酶（Rasburicase，重组尿酸氧化酶）抢救规范**：高危患儿在 COP 减瘤前即刻给予拉布立酶 `0.20 mg/kg` 静脉滴注，将难溶性尿酸直接氧化为水溶性极高的尿囊素（Allantoin），4 小时内血尿酸可下降 >85%；**使用拉布立酶前必须排查 G6PD 缺乏症（蚕豆病，否则诱发重度溶血性贫血与高铁血红蛋白血症），且采血测定尿酸时试管必须立即置于冰浴送检（防体外继续降解导致假性偏低），同时在 TLS 期禁止碱化尿液（以防磷酸钙在碱性尿中沉积于肾小管）！**
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · 8 岁 · 伯基特腹腔巨块合并初诊实验室 TLS，拉布立酶 + 3000 mL/m²/d 无钾无钙大水化成功抢救）**：
    - `2026-04-10`（首诊入院急诊 TLS 基线）：`SERUM_URIC_ACID = 645 μmol/L`（显著超标 `≥476`）· `LDH_LEVEL = 1480 U/L`（`>5×ULN`）· `SERUM_PHOSPHORUS = 2.38 mmol/L`（高磷）· `SERUM_POTASSIUM = 5.15 mmol/L` · `SERUM_CALCIUM = 1.96 mmol/L`（继发低钙）
    - `2026-04-18`（拉布立酶 `0.2 mg/kg` × 2 剂 + COP 预减瘤第 7 天）：`SERUM_URIC_ACID = 82 μmol/L`（冰浴复查，尿酸结晶危机彻底解除）· `LDH_LEVEL = 420 U/L` · `SERUM_PHOSPHORUS = 1.52 mmol/L` · `SERUM_POTASSIUM = 4.10 mmol/L` · `SERUM_CALCIUM = 2.28 mmol/L`
    - `2026-06-12`（R-COPADM2 结束）：`SERUM_URIC_ACID = 215 μmol/L` · `LDH_LEVEL = 210 U/L` · `SERUM_PHOSPHORUS = 1.45 mmol/L` · `SERUM_POTASSIUM = 4.20 mmol/L` · `SERUM_CALCIUM = 2.35 mmol/L`
    - `2026-08-20`（R-CYM2 结疗）：`SERUM_URIC_ACID = 230 μmol/L` · `LDH_LEVEL = 185 U/L` · `SERUM_PHOSPHORUS = 1.42 mmol/L` · `SERUM_POTASSIUM = 4.25 mmol/L` · `SERUM_CALCIUM = 2.38 mmol/L`
    - `2026-11-18`（结疗后 3 个月随访）：`SERUM_URIC_ACID = 242 μmol/L` · `LDH_LEVEL = 172 U/L` · `SERUM_PHOSPHORUS = 1.40 mmol/L` · `SERUM_POTASSIUM = 4.30 mmol/L` · `SERUM_CALCIUM = 2.40 mmol/L`
  - **档案 B（陆星辰 · 14 岁 · PMBCL 纵隔巨块，别嘌醇预防平稳过渡）**：
    - `2026-04-05`（首诊基线）：`SERUM_URIC_ACID = 395 μmol/L` · `LDH_LEVEL = 620 U/L` · `SERUM_PHOSPHORUS = 1.55 mmol/L` · `SERUM_POTASSIUM = 4.30 mmol/L` · `SERUM_CALCIUM = 2.32 mmol/L`
    - `2026-05-18`（DA-EPOCH-R 2 周期）：`SERUM_URIC_ACID = 260 μmol/L` · `LDH_LEVEL = 245 U/L` · `SERUM_PHOSPHORUS = 1.38 mmol/L` · `SERUM_POTASSIUM = 4.15 mmol/L` · `SERUM_CALCIUM = 2.36 mmol/L`
    - `2026-07-02`（DA-EPOCH-R 4 周期）：`SERUM_URIC_ACID = 245 μmol/L` · `LDH_LEVEL = 198 U/L` · `SERUM_PHOSPHORUS = 1.36 mmol/L` · `SERUM_POTASSIUM = 4.20 mmol/L` · `SERUM_CALCIUM = 2.38 mmol/L`
    - `2026-08-28`（DA-EPOCH-R 6 周期结疗）：`SERUM_URIC_ACID = 250 μmol/L` · `LDH_LEVEL = 180 U/L` · `SERUM_PHOSPHORUS = 1.35 mmol/L` · `SERUM_POTASSIUM = 4.22 mmol/L` · `SERUM_CALCIUM = 2.40 mmol/L`
    - `2026-11-20`（结疗后 3 个月）：`SERUM_URIC_ACID = 248 μmol/L` · `LDH_LEVEL = 176 U/L` · `SERUM_PHOSPHORUS = 1.34 mmol/L` · `SERUM_POTASSIUM = 4.25 mmol/L` · `SERUM_CALCIUM = 2.41 mmol/L`

#### 分组 3：中枢与骨髓受累评估（`cns_bm_involvement`）—— **含离散散点 `CSF_CNS_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `CSF_CNS_GRADE`（脑脊液与中枢神经系统受累分级，`级`，1–3 级对应 CNS1 / CNS2 / CNS3，**`chartMode: 'dots'` 离散散点**）；
  2. `BM_LYMPHOMA_PCT`（双侧骨髓穿刺涂片/活检淋巴瘤细胞比例，`%`，`chartMode: 'curve'`）。
- **临床意义**：儿童伯基特淋巴瘤/pDLBCL 首诊必须完成**双侧髂后上棘骨髓穿刺+活检**与**诊断性腰穿脑脊液离心涂片+流式检测（同步鞘内注射首剂甲氨蝶呤+氢化可的松±阿糖胞苷）**。
  - `CSF_CNS_GRADE` 定义为离散 1–3 级：`1 级` = **CNS1**（脑脊液离心涂片无淋巴瘤细胞且无中枢体征/影像病灶）；`2 级` = **CNS2**（CSF WBC `<5/μL` 但离心涂片见明确淋巴瘤细胞）；`3 级` = **CNS3**（CSF WBC `≥5/μL` 伴淋巴瘤细胞，或存在颅神经麻痹、脑实质/脑膜肿块）。
  - 每次鞘内三联/双联注射时均留取 CSF 复查 `CSF_CNS_GRADE`，必须在一图秀与趋势图中以**离散散点（`chartMode: 'dots'`）**呈现。
- **5 点离散散点与趋势示例数据**：
  - **档案 A（周子轩 · 伯基特淋巴瘤 Stage III Group B · 初诊骨髓微浸润 3.5% `<25%`，`CNS1`）**：
    - `2026-04-10`（首诊双侧骨穿 + 首次诊断性腰穿鞘注）：`CSF_CNS_GRADE = 1 级`（CNS1 阴性）· `BM_LYMPHOMA_PCT = 3.5 %`（右髂骨髓见少量 CD20+/CD10+/MYC+ 淋巴瘤细胞 `<5%–25%`，未达 B-AL 25% 阈值，定为 Stage III/IV-BM 微受累 Group B）
    - `2026-04-28`（R-COPADM1 鞘注复查 + 骨穿复评）：`CSF_CNS_GRADE = 1 级`（CNS1）· `BM_LYMPHOMA_PCT = 0.0 %`（骨髓形态学完全转阴）
    - `2026-06-12`（R-COPADM2 结束复查）：`CSF_CNS_GRADE = 1 级`（CNS1）· `BM_LYMPHOMA_PCT = 0.0 %`
    - `2026-08-20`（R-CYM2 巩固结疗复查）：`CSF_CNS_GRADE = 1 级`（CNS1，累计完成 10 次预防性鞘内注射）· `BM_LYMPHOMA_PCT = 0.0 %`
    - `2026-11-18`（结疗后 3 个月随访）：`CSF_CNS_GRADE = 1 级` · `BM_LYMPHOMA_PCT = 0.0 %`
  - **档案 B（陆星辰 · PMBCL Stage III · 骨髓与中枢全程阴性）**：
    - `2026-04-05`、`2026-05-18`、`2026-07-02`、`2026-08-28`、`2026-11-20`：`CSF_CNS_GRADE` 5 点均为 `1 级`（CNS1）· `BM_LYMPHOMA_PCT` 5 点均为 `0.0 %`

#### 分组 4：分子遗传与微小残留（MRD）（`molecular_mrd`）
- **核心指标**：`MYC_IGH_CTDNA_VAF`（外周血浆循环肿瘤 DNA `MYC::IGH` 或特异性克隆重排/突变变异等位基因频率，`%`，`chartMode: 'curve'`）、`FLOW_MRD_PCT`（骨髓/外周血 8–10 色多参数流式细胞术微小残留病比例，`%`，`chartMode: 'curve'`）。
- **临床意义**：儿童侵袭性成熟 B 细胞淋巴瘤具有高度特异性的分子指纹——伯基特淋巴瘤携带 **`t(8;14)(q24;q32)` `IGH::MYC` 融合断裂点** 及 `ID3`/`TCF3`/`CCND3` 体细胞突变，PMBCL 携带 **`9p24.1`（`JAK2/PD-L1`）扩增**、`SOCS1`/`STAT6`/`CIITA` 突变。利用高敏液态活检（ctDNA NGS / ddPCR）追踪血浆克隆性 VAF 以及骨髓多参数流式 MRD（灵敏度 `10⁻⁴`，即 `0.01%`），可在影像学残余肿块（如 PMBCL 纵隔纤维化）难以定性时精准鉴别真性完全缓解与分子微小残留。
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · 伯基特淋巴瘤 FISH `IGH::MYC` `t(8;14)` 融合阳性 94%，`ID3` p.L64F 突变，血浆 ctDNA 动态清零）**：
    - `2026-04-10`（首诊基线）：`MYC_IGH_CTDNA_VAF = 18.40 %` · `FLOW_MRD_PCT = 1.85 %`
    - `2026-04-28`（COP + R-COPADM1 后）：`MYC_IGH_CTDNA_VAF = 0.42 %` · `FLOW_MRD_PCT = 0.02 %`
    - `2026-06-12`（R-COPADM2 中期评估）：`MYC_IGH_CTDNA_VAF = 0.00 %`（`<0.01%` 分子学转阴）· `FLOW_MRD_PCT = 0.00 %`（流式 MRD 阴性 `<10⁻⁴`）
    - `2026-08-20`（R-CYM2 结疗）：`MYC_IGH_CTDNA_VAF = 0.00 %` · `FLOW_MRD_PCT = 0.00 %`
    - `2026-11-18`（结疗后 3 个月）：`MYC_IGH_CTDNA_VAF = 0.00 %` · `FLOW_MRD_PCT = 0.00 %`
  - **档案 B（陆星辰 · PMBCL 组织 FISH `9p24.1` 扩增阳性，`SOCS1`/`STAT6` 突变血浆 ctDNA VAF 追踪）**：
    - `2026-04-05`（首诊基线）：`MYC_IGH_CTDNA_VAF = 9.60 %`（PMBCL 克隆 ctDNA VAF）· `FLOW_MRD_PCT = 0.00 %`
    - `2026-05-18`（DA-EPOCH-R 2 周期）：`MYC_IGH_CTDNA_VAF = 0.65 %` · `FLOW_MRD_PCT = 0.00 %`
    - `2026-07-02`（DA-EPOCH-R 4 周期）：`MYC_IGH_CTDNA_VAF = 0.03 %` · `FLOW_MRD_PCT = 0.00 %`
    - `2026-08-28`（DA-EPOCH-R 6 周期结疗）：`MYC_IGH_CTDNA_VAF = 0.00 %`（液体活检完全清零，有力佐证纵隔 5.6 cm² 残余影为无活性瘢痕组织）· `FLOW_MRD_PCT = 0.00 %`
    - `2026-11-20`（结疗后 3 个月）：`MYC_IGH_CTDNA_VAF = 0.00 %` · `FLOW_MRD_PCT = 0.00 %`

#### 分组 5：血液学与骨髓抑制（`hematology_nadir`）
- **核心指标**：`ANC`（中性粒细胞绝对值，`×10⁹/L`，`chartMode: 'curve'`）、`PLT`（血小板计数，`×10⁹/L`，`chartMode: 'curve'`）、`HB`（血红蛋白，`g/L`，`chartMode: 'curve'`）。
- **临床意义**：
  1. **R-COPADM / R-CYVE 极重度骨髓低谷与紧凑衔接**：FAB/LMB 方案在每个疗程第 8–14 天几乎 100% 出现 IV 度粒细胞缺乏（`ANC <0.2 ×10⁹/L`）与血小板减少；化疗结束后 24–48 小时常规皮下注射 G-CSF / PEG-rhG-CSF，且一旦外周血象恢复至 **`ANC ≥1.0 ×10⁹/L` 且 `PLT ≥100 ×10⁹/L`**，必须立即开启下一周期（严禁无故拖延周期，因为伯基特淋巴瘤一旦延长间歇期极易发生耐药反弹）。
  2. **DA-EPOCH-R 基于血象低谷的动态剂量滴定（Dose-Adjustment）**：DA-EPOCH-R 方案的核心精髓是每周查 2 次血常规，根据上一周期的 **ANC 最低值（Nadir）** 动态调整下一周期依托泊苷、多柔比星和环磷酰胺的剂量——若上一周期 `ANC 低谷 ≥0.5 ×10⁹/L`，下一周期剂量**上调 20%**；若 `ANC 低谷 <0.5 ×10⁹/L` 或 `PLT 低谷 <25 ×10⁹/L`，维持原剂量或下调 20%，实现个体化最大耐受药效暴露。
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · R-COPADM / R-CYM 周期骨髓低谷与快速恢复）**：
    - `2026-04-10`（首诊基线）：`ANC = 4.60 ×10⁹/L` · `PLT = 310 ×10⁹/L` · `HB = 108 g/L`（肠套叠慢性失血轻度贫血）
    - `2026-05-04`（R-COPADM1 第 10 天骨髓低谷期）：`ANC = 0.25 ×10⁹/L`（IV 度粒缺，G-CSF 支持 + 哌拉西林他唑巴坦经验性护航，3 天后迅速回升）· `PLT = 48 ×10⁹/L` · `HB = 92 g/L`
    - `2026-06-12`（R-COPADM2 恢复期达标，准备进 R-CYM1）：`ANC = 1.85 ×10⁹/L` · `PLT = 156 ×10⁹/L` · `HB = 110 g/L`
    - `2026-08-20`（R-CYM2 结疗恢复后）：`ANC = 2.35 ×10⁹/L` · `PLT = 210 ×10⁹/L` · `HB = 122 g/L`
    - `2026-11-18`（结疗后 3 个月）：`ANC = 3.20 ×10⁹/L` · `PLT = 258 ×10⁹/L` · `HB = 131 g/L`
  - **档案 B（陆星辰 · DA-EPOCH-R 剂量滴定期血象）**：
    - `2026-04-05`（首诊基线）：`ANC = 5.10 ×10⁹/L` · `PLT = 285 ×10⁹/L` · `HB = 118 g/L`
    - `2026-05-18`（第 2 周期恢复期，前周期 ANC 低谷 0.62 故递增至 Dose Level 2）：`ANC = 1.90 ×10⁹/L` · `PLT = 175 ×10⁹/L` · `HB = 106 g/L`
    - `2026-07-02`（第 4 周期恢复期，稳定于 Dose Level 3）：`ANC = 1.65 ×10⁹/L` · `PLT = 148 ×10⁹/L` · `HB = 102 g/L`
    - `2026-08-28`（第 6 周期结疗恢复）：`ANC = 2.20 ×10⁹/L` · `PLT = 192 ×10⁹/L` · `HB = 115 g/L`
    - `2026-11-20`（结疗后 3 个月）：`ANC = 3.45 ×10⁹/L` · `PLT = 242 ×10⁹/L` · `HB = 128 g/L`

#### 分组 6：大剂量甲氨蝶呤（HD-MTX）药代与解救（`hd_mtx_pk`）
- **核心指标**：`MTX_48H_CONC`（大剂量甲氨蝶呤输注开始后 **48 小时血药浓度**，同时在备注中记录 24h 与 72h 浓度，`μmol/L`，`chartMode: 'curve'`）、`SERUM_CREATININE`（血清肌酐，`μmol/L`，`chartMode: 'curve'`）。
- **临床意义**：大剂量甲氨蝶呤（Group B 采用 **`3 g/m²` 3 小时滴注**，Group C / CNS+ 采用 **`8 g/m²` 4 小时滴注**）是穿透血脑屏障预防和治疗中枢神经系统复发、清除全身微转移灶的绝对主力药物。
  - **HD-MTX 安全排泄与亚叶酸钙（四氢叶酸钙 Leucovorin）解救铁律**：
    1. 给药前必须充分水化（`3000 mL/m²/d`）并以 5% 碳酸氢钠碱化尿液，**确认尿 `pH ≥ 7.0–7.5` 后方可开机输注 MTX**，且输注前 48–72 小时严禁使用质子泵抑制剂（奥美拉唑等 PPI）、非甾体抗炎药（布洛芬等 NSAIDs）、复方新诺明（SMZ-TMP）及青霉素类药物（均会抑制肾小管排泄 MTX 导致致命性蓄积中毒！）。
    2. 自 MTX 开机后 **第 24 小时整点** 准时启动亚叶酸钙（`15 mg/m²` q6h）静脉解救，并测定 **24h、48h、72h MTX 血药浓度**，直至浓度降至 **`<0.10–0.20 μmol/L`** 方可停止解救。
    3. **48h 警戒阈值**：正常 48h MTX 浓度应 **`<0.40–0.50 μmol/L`**；若 48h 浓度 `>1.0 μmol/L` 或血肌酐（儿童正常 `25–65 μmol/L`）较基线升高 `≥50%`，判定为 **HD-MTX 排泄延迟**，需立即按 Bleyer 列线图将亚叶酸钙解救剂量提至 `50–150 mg/m²` q6h–q3h 并加密监测，直至安全出仓。
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · 4 轮 HD-MTX `3 g/m²` 药代追踪：R-COPADM1 出现轻度 48h 排泄延迟 `0.78 μmol/L`，经上调亚叶酸钙解救与强化碱化在 72h 安全清零，后续 3 轮排泄极顺畅）**：
    - `2026-04-25`（R-COPADM1 · 第 1 轮 HD-MTX `3 g/m²` 48h 血药浓度）：`MTX_48H_CONC = 0.78 μmol/L`（轻度高于 0.50 阈值，24h 为 `14.2 μmol/L`；立即将亚叶酸钙上调至 `30 mg/m²` q6h、水化提至 `3500 mL/m²/d`，72h 降至 `0.11 μmol/L` 安全出仓）· `SERUM_CREATININE = 52 μmol/L`（基线 `38 μmol/L` 一过性轻度波动）
    - `2026-05-22`（R-COPADM2 · 第 2 轮 HD-MTX `3 g/m²` 48h 浓度，停用一切护胃 PPI 后）：`MTX_48H_CONC = 0.28 μmol/L`（72h `0.06 μmol/L` 达标）· `SERUM_CREATININE = 39 μmol/L`
    - `2026-06-25`（R-CYM1 · 第 3 轮 HD-MTX `3 g/m²` 48h 浓度）：`MTX_48H_CONC = 0.22 μmol/L`（72h `0.05 μmol/L`）· `SERUM_CREATININE = 37 μmol/L`
    - `2026-07-24`（R-CYM2 · 第 4 轮 HD-MTX `3 g/m²` 48h 浓度）：`MTX_48H_CONC = 0.19 μmol/L`（72h `<0.05 μmol/L`）· `SERUM_CREATININE = 36 μmol/L`
    - `2026-11-18`（结疗后 3 个月肾功能随访）：`MTX_48H_CONC = 0.00 μmol/L`（非化疗期）· `SERUM_CREATININE = 36 μmol/L`（肾小球滤过率完全正常）
  - **档案 B（陆星辰 · PMBCL 采用 DA-EPOCH-R 方案不含全身 HD-MTX，仅预防性鞘内注射 MTX `12 mg`，全身血药浓度维持 `0.00 μmol/L`，肾功能平稳）**：
    - `2026-04-05`、`2026-05-18`、`2026-07-02`、`2026-08-28`、`2026-11-20`：`MTX_48H_CONC` 均为 `0.00 μmol/L` · `SERUM_CREATININE` 分别为 `48`、`50`、`49`、`47`、`46 μmol/L`

#### 分组 7：免疫球蛋白与 B 细胞重建（`immune_reconstitution`）
- **核心指标**：`SERUM_IGG`（血清免疫球蛋白 G 浓度，`g/L`，`chartMode: 'curve'`）、`CD19_B_CELL_COUNT`（流式淋巴细胞亚群外周血 `CD19+` B 细胞绝对计数，`cells/μL`，`chartMode: 'curve'`）。
- **临床意义**：Inter-B-NHL Ritux 2010 国际随机对照 III 期研究证实，在 FAB/LMB 化疗骨架中加入 **6 剂利妥昔单抗（Rituximab `375 mg/m²`）** 将高危儿童成熟 B 细胞淋巴瘤 3 年 EFS 从 82.3% 提升至 **93.9%**。然而，利妥昔单抗与高强度化疗会深度清除体内正常成熟 B 细胞，导致外周血 `CD19+/CD20+` B 细胞在结疗后 6–12 个月内处于排空状态，约 30%–50% 患儿出现持续性**低丙种球蛋白血症（`IgG <4.0–5.0 g/L`）**。
  - **随访与疫苗接种红线**：结疗后第 1 年内每 1–3 个月复查血清 IgG/IgA/IgM 与 T/B/NK 淋巴细胞亚群；若 `IgG <4.0 g/L` 或伴反复肺炎/中耳炎/鼻窦炎，需予静脉注射丙种球蛋白（IVIG `400 mg/kg`）替代；**在 `CD19+` B 细胞计数恢复正常（`≥150–200 cells/μL`）且停用利妥昔单抗满 6–12 个月前，严禁接种任何减毒活疫苗（如麻腮风 MMR、水痘疫苗），且化疗期及结疗后 3–6 个月内必须坚持口服复方磺胺甲噁唑（SMZ-TMP，每周连服 3 天）预防耶氏肺孢子菌肺炎（PJP）！**
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · 接受 6 剂利妥昔单抗后 B 细胞深度耗竭与结疗后缓慢启动重建）**：
    - `2026-04-10`（首诊利妥昔单抗给药前基线）：`SERUM_IGG = 9.80 g/L` · `CD19_B_CELL_COUNT = 420 cells/μL`
    - `2026-05-20`（累计 2 剂利妥昔单抗后）：`SERUM_IGG = 6.90 g/L` · `CD19_B_CELL_COUNT = 2 cells/μL`（外周血 B 细胞完全耗竭）
    - `2026-06-28`（累计 4 剂利妥昔单抗后）：`SERUM_IGG = 5.20 g/L` · `CD19_B_CELL_COUNT = 0 cells/μL`
    - `2026-08-20`（累计 6 剂利妥昔单抗结疗时）：`SERUM_IGG = 4.35 g/L`（轻度低丙种球蛋白血症，高于 4.0 阈值且无感染，继续每周 3 天口服 SMZ-TMP 防 PJP）· `CD19_B_CELL_COUNT = 0 cells/μL`
    - `2026-11-18`（结疗后 3 个月随访）：`SERUM_IGG = 5.40 g/L`（内源性 IgG 止跌回升）· `CD19_B_CELL_COUNT = 38 cells/μL`（外周血 CD19+ B 细胞开始早期萌发重建）
  - **档案 B（陆星辰 · DA-EPOCH-R 6 周期共 6 剂利妥昔单抗后免疫监测）**：
    - `2026-04-05`（基线）：`SERUM_IGG = 11.20 g/L` · `CD19_B_CELL_COUNT = 365 cells/μL`
    - `2026-05-18`（2 周期后）：`SERUM_IGG = 8.40 g/L` · `CD19_B_CELL_COUNT = 4 cells/μL`
    - `2026-07-02`（4 周期后）：`SERUM_IGG = 6.50 g/L` · `CD19_B_CELL_COUNT = 0 cells/μL`
    - `2026-08-28`（6 周期结疗）：`SERUM_IGG = 5.60 g/L` · `CD19_B_CELL_COUNT = 0 cells/μL`
    - `2026-11-20`（结疗后 3 个月）：`SERUM_IGG = 6.30 g/L` · `CD19_B_CELL_COUNT = 45 cells/μL`

#### 分组 8：口腔黏膜炎与神经毒性（`mucositis_neuro_ae`）—— **离散散点 `MUCOSITIS_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：`MUCOSITIS_GRADE`（CTCAE v5.0 口腔黏膜炎/消化道黏膜炎分级，`级`，0–4 级，**`chartMode: 'dots'` 离散散点**）。
- **临床意义**：在 R-COPADM 周期中，**大剂量甲氨蝶呤（HD-MTX 3–8 g/m²）与多柔比星（Doxorubicin 60 mg/m²）同步联合**会产生强烈的协同黏膜毒性，化疗后第 5–10 天约 50%–70% 患儿出现 II–III 度口腔黏膜溃疡伴吞咽剧痛。
  - **预防与护理规范**：HD-MTX 输注期间指导患儿含冰块（口腔冷冻疗法 Cryotherapy）收缩口腔黏膜血管减少局部 MTX 暴露；每日使用碳酸氢钠漱口液 + 亚叶酸钙含漱液交替护理口腔；若发生 `2–3 级` 黏膜炎伴粒缺，极易继发草绿色链球菌或念珠菌败血症，需及时给予激光理疗、重组人角质细胞生长因子/表皮生长因子喷雾及静脉营养支持。由于 CTCAE 分级属于有序等级（0–4 级），在一图秀与趋势图中**必须以离散散点（`chartMode: 'dots'`）渲染**。
- **5 点离散散点示例数据**：
  - **档案 A（周子轩 · R-COPADM1 因 HD-MTX 48h 轻度排泄延迟并发 2 级口腔黏膜炎，经口腔冷冻疗法与强解救后在后续周期降至 0–1 级）**：
    - `2026-04-10`（首诊基线）：`MUCOSITIS_GRADE = 0 级`
    - `2026-05-02`（R-COPADM1 后第 8 天）：`MUCOSITIS_GRADE = 2 级`（颊黏膜及舌缘见 3 处斑片状白膜溃疡，疼痛评分 4 分，予亚叶酸钙漱口液+利多卡因凝胶后可进温凉半流食，4 天愈合）
    - `2026-06-05`（R-COPADM2 后第 8 天，采用含冰疗法+顺畅排泄）：`MUCOSITIS_GRADE = 1 级`（仅轻度黏膜充血无溃疡）
    - `2026-08-20`（R-CYM2 巩固结疗）：`MUCOSITIS_GRADE = 0 级`
    - `2026-11-18`（结疗后 3 个月随访）：`MUCOSITIS_GRADE = 0 级`
  - **档案 B（陆星辰 · DA-EPOCH-R 96 小时持续滴注依托泊苷/多柔比星期黏膜炎监测）**：
    - `2026-04-05`（基线）：`MUCOSITIS_GRADE = 0 级`
    - `2026-05-18`（DA-EPOCH-R 2 周期）：`MUCOSITIS_GRADE = 1 级`
    - `2026-07-02`（DA-EPOCH-R 4 周期 Dose Level 3）：`MUCOSITIS_GRADE = 1 级`
    - `2026-08-28`（DA-EPOCH-R 6 周期结疗）：`MUCOSITIS_GRADE = 0 级`
    - `2026-11-20`（结疗后 3 个月）：`MUCOSITIS_GRADE = 0 级`

#### 分组 9：心脏远期毒性与体能生长（`cardiac_growth_qol`）
- **核心指标**：`ECHO_LVEF`（超声心动图左心室射血分数，`%`，`chartMode: 'curve'`）、`HEIGHT_SDS`（同年龄同性别身高标准差积分 Z-score，`SD`，`chartMode: 'curve'`）、`LANSKY_KPS_SCORE`（Lansky 儿童游戏体能 `<16 岁` / KPS 评分，`分`，0–100 分，`chartMode: 'curve'`）。
- **临床意义**：
  1. **蒽环类药物（多柔比星 Doxorubicin）心脏保护**：FAB/LMB Group B 方案多柔比星累积剂量为 `120 mg/m²`（2×60 mg/m²），Group C 为 `180 mg/m²`，属于低-中度心脏毒性暴露（显著低于传统方案，但仍需每 2 周期及结疗后每年复查心脏超声 LVEF、全局纵向应变 GLS 与肌钙蛋白/NT-proBNP）；而 PMBCL 采用的 DA-EPOCH-R 方案（6 周期累积多柔比星约 `240–300 mg/m²`）通过 **96 小时持续静脉泵入**大幅降低了心肌峰值血药浓度，并避免了对心脏和冠状动脉照射的纵隔放疗，可联用右雷佐生（Dexrazoxane）保护心肌。
  2. **生长发育与返校康复**：短程脉冲化疗（总疗程 3–6 个月）结束后，绝大多数患儿身高 SDS 与 Lansky 体能评分迅速恢复，可顺利重返校园。
- **5 点趋势示例数据**：
  - **档案 A（周子轩 · 8 岁男童 · 多柔比星累积剂量 `120 mg/m²`，心功能与体能全面恢复）**：
    - `2026-04-10`（首诊腹腔巨块伴肠套叠术后基线）：`ECHO_LVEF = 66 %` · `HEIGHT_SDS = +0.15 SD`（131.0 cm）· `LANSKY_KPS_SCORE = 60 分`（术后卧床恢复期）
    - `2026-05-15`（R-COPADM1 后）：`ECHO_LVEF = 65 %` · `HEIGHT_SDS = +0.12 SD`（131.3 cm）· `LANSKY_KPS_SCORE = 80 分`
    - `2026-06-12`（R-COPADM2 后，多柔比星满 `120 mg/m²` 封顶）：`ECHO_LVEF = 64 %` · `HEIGHT_SDS = +0.10 SD`（131.6 cm）· `LANSKY_KPS_SCORE = 80 分`
    - `2026-08-20`（R-CYM2 结疗，此阶段无蒽环类药物）：`ECHO_LVEF = 65 %` · `HEIGHT_SDS = +0.14 SD`（132.4 cm）· `LANSKY_KPS_SCORE = 90 分`
    - `2026-11-18`（结疗后 3 个月）：`ECHO_LVEF = 66 %` · `HEIGHT_SDS = +0.20 SD`（133.8 cm）· `LANSKY_KPS_SCORE = 100 分`（已正常返校上课，暂免剧烈碰撞体育课）
  - **档案 B（陆星辰 · 14 岁女童 · DA-EPOCH-R 6 周期 96h 持续滴注多柔比星累积 `264 mg/m²` + 右雷佐生护心）**：
    - `2026-04-05`（首诊上腔静脉受压基线）：`ECHO_LVEF = 64 %`（伴少许心包积液）· `HEIGHT_SDS = +0.30 SD`（162.5 cm）· `LANSKY_KPS_SCORE = 60 分`
    - `2026-05-18`（DA-EPOCH-R 2 周期，心包积液完全吸收）：`ECHO_LVEF = 63 %` · `HEIGHT_SDS = +0.30 SD`（162.6 cm）· `LANSKY_KPS_SCORE = 80 分`
    - `2026-07-02`（DA-EPOCH-R 4 周期）：`ECHO_LVEF = 62 %` · `HEIGHT_SDS = +0.28 SD`（162.7 cm）· `LANSKY_KPS_SCORE = 90 分`
    - `2026-08-28`（DA-EPOCH-R 6 周期结疗）：`ECHO_LVEF = 62 %` · `HEIGHT_SDS = +0.28 SD`（162.8 cm）· `LANSKY_KPS_SCORE = 90 分`
    - `2026-11-20`（结疗后 3 个月）：`ECHO_LVEF = 64 %` · `HEIGHT_SDS = +0.32 SD`（163.2 cm）· `LANSKY_KPS_SCORE = 100 分`（心室收缩与舒张功能完好，正常返校读初三）

---

## 4. 真实儿童侵袭性成熟 B 细胞淋巴瘤代表性治疗方案库

供 `treatment_courses` 表、治疗泳道与新增治疗 `<dialog>` 弹窗预设下拉及演示数据使用：

| 方案类别 (`courseKind`) | 代表性方案名称 | 适用人群与危险度分层 | 核心给药剂量与标准时序 | 关键毒性监测与随访重点 |
|---|---|---|---|---|
| `cop_cytoreduction_tls` | **COP 预减瘤 + 拉布立酶（Rasburicase）急性肿瘤溶解（TLS）预防与抢救方案** | FAB/LMB **Group B** 与 **Group C** 首诊引导期（7 天，目的是温和渐进降低肿瘤负荷，安全度过急性 TLS 最高危窗口） | • **环磷酰胺（CTX）** `300 mg/m²` IV d1；<br>• **长春新碱（VCR）** `1.0 mg/m²`（最大 2.0 mg）IV d1；<br>• **泼尼松（Pred）** `60 mg/m²/d` 口服或甲强龙静脉 d1–7；<br>• **鞘内注射**：d1（Group C 在 d1, d3, d5 强化三联鞘注：MTX + HC + Ara-C）；<br>• **TLS 防护**：拉布立酶 `0.20 mg/kg` IV（排查 G6PD 后）+ 无钾无钙大水化 `3000–4500 mL/m²/d` | **每 6–8 小时动态复查血尿酸（冰浴送检）、血钾、血磷、血钙、肌酐、LDH 与出入量平衡**；**第 7 天必做影像复评**：若靶病灶缩小 `<20%`，Group B 必须立即升级为 Group C！ |
| `r_copadm_induction` | **R-COPADM 诱导免疫化疗方案（Inter-B-NHL Ritux 2010 / FAB-LMB96，第 1–2 周期）** | **Group B**（HD-MTX `3 g/m²`）与 **Group C**（HD-MTX `8 g/m²`）核心诱导治疗 | • **利妥昔单抗（Rituximab）** `375 mg/m²` IV（Group B 与 C 在 R-COPADM1 及 R-COPADM2 的 **d-2 和 d1 各给 1 剂，即诱导期共 4 剂**）；<br>• **大剂量甲氨蝶呤（HD-MTX）**：Group B `3000 mg/m²`（3h 滴注）d1，Group C `8000 mg/m²`（4h 滴注）d1；**24h 整点起亚叶酸钙 `15 mg/m²` q6h 解救**直至 MTX `<0.1–0.2 μmol/L`；<br>• **环磷酰胺（CTX）** `250 mg/m²` q12h × 6 次（d2–4，总 `1500 mg/m²` + 美司钠）；<br>• **多柔比星（DOX）** `60 mg/m²` IV d2；**长春新碱（VCR）** `2.0 mg/m²`（最大 2 mg）d1；**泼尼松** `60 mg/m²/d` d1–5 + **双联/三联鞘注** d2, d6 | **24h/48h/72h MTX 血药浓度监测与尿 pH `7.0–8.0` 碱化水化**；停用 PPI/NSAIDs/磺胺；口腔冷冻疗法预防 II–III 度口腔黏膜炎；第 8–12 天 IV 度粒缺期 G-CSF 支持与粒缺伴发热抢救 |
| `r_cym_r_cyve_consolidation` | **R-CYM（Group B）或 R-CYVE（Group C）巩固免疫化疗方案（第 1–2 周期）** | 经 2 周期 R-COPADM 诱导缓解后的巩固清零阶段 | **【Group B · R-CYM × 2 周期】**：<br>• **利妥昔单抗** `375 mg/m²` d1（共 2 剂，全疗程合计 6 剂）；<br>• **HD-MTX** `3000 mg/m²`（3h 滴注）d1 + 24h 亚叶酸钙解救；<br>• **阿糖胞苷（Ara-C）** `100 mg/m²/d` 24 小时持续静脉滴注 d2–6（共 5 天）+ 双联/三联鞘注 d2, d7。<br>**【Group C · R-CYVE × 2 周期】**：<br>• **利妥昔单抗** `375 mg/m²` d1；<br>• **连续滴注 Ara-C** `50 mg/m²/d` d1–5 + **大剂量阿糖胞苷（HD-Ara-C）** `3000 mg/m²`（3h 滴注）q12h d2–5 + **依托泊苷（VP-16）** `200 mg/m²/d` d2–5（若 `CNS+`，在 R-CYVE1 与 R-CYVE2 之间插入 HD-MTX `8 g/m²` + 三联鞘注） | **R-CYVE 大剂量阿糖胞苷护眼与神经监测**：必须每 6 小时滴**地塞米松/氟米龙滴眼液**预防化学性结膜炎/角膜炎；每日检查指鼻试验与步态排查**阿糖胞苷小脑共济失调毒性**；R-CYM2 / R-CYVE2 后行 PET-CT Deauville 评估与流式/ctDNA MRD 复核 |
| `da_epoch_r_pmbcl` | **DA-EPOCH-R 剂量调整持续灌注免疫化疗方案（6 周期，豁免纵隔放疗）** | **儿童及青少年原发纵隔大 B 细胞淋巴瘤（PMBCL）** 一线首选方案（亦可作为特定 pDLBCL / 高危 B-NHL 替代方案） | 每 21 天为 1 周期（共 6 周期）：<br>• **利妥昔单抗** `375 mg/m²` IV d1；<br>• **96 小时持续静脉泵入（d1–4）**：依托泊苷（`50 mg/m²/d`）+ 多柔比星（`10 mg/m²/d`）+ 长春新碱（`0.4 mg/m²/d`）；<br>• **环磷酰胺** `750 mg/m²` IV d5；**泼尼松** `60 mg/m²` BID d1–5；<br>• **动态剂量调整（Dose-Adjustment）**：每周测 2 次血常规，若上周期 `ANC 低谷 ≥0.5 ×10⁹/L` 则下周期 E/D/C 递增 20%；若 `ANC 低谷 <0.5` 持续 ≥3 次或 `PLT <25` 则下调 20% | 须置入中心静脉导管（PICC / 输液港 Port）保障 96h 持续泵入防外渗；监测超声心动图 LVEF（可联用右雷佐生护心）；6 周期结束 PET-CT 若为 Deauville 1–3 分直接观察免放疗，Deauville 4 分且 SUV 持续下降者优先严密随访或活检 |
| `salvage_cart_bispecific` | **复发/难治挽救：R-ICE / R-GDP 二线桥接 + 贝林妥欧单抗（Blinatumomab）/ 维泊妥珠单抗（Polatuzumab）/ CD19-CD22 CAR-T + 造血干细胞移植** | 初治诱导失败（原发难治）或结疗后复发的儿童伯基特淋巴瘤、pDLBCL 及 PMBCL（注：复发/难治 PMBCL 亦可联用 **PD-1 抑制剂帕博利珠单抗 ± 维布妥昔单抗 BV**） | • **二线强化解救化疗**：R-ICE（利妥昔单抗 + 异环磷酰胺 + 卡铂 + 依托泊苷）或 R-CYVE；<br>• **靶向免疫与细胞治疗**：CD19×CD3 双特异性抗体 **Blinatumomab**、CD79b ADC **Polatuzumab vedotin**、或自体/异体 **CD19 / CD19-CD22 双靶点 CAR-T 细胞输注**，获得分子学 CR 后桥接自体或异基因造血干细胞移植（HSCT） | CAR-T / 双抗期间严密监测**细胞因子释放综合征（CRS，备妥珠单抗 Tocilizumab）**与**免疫效应细胞相关神经毒性综合征（ICANS）**、B 细胞再生障碍及 CMV/EBV/真菌感染 |

---

## 5. 精准临床试验快照与粗筛入排匹配规则（4–6 项真实代表性试验 + 硬性排除规则）

### 5.1 六项代表性临床试验快照（供 `TRIAL_SAMPLES` 与 `research/trials-snapshot.json` 对齐）

| 序号 | NCT 编号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预方案 (`interventions`) | 分期与类型 | 中国中心 | 核心入排关注点 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT01516580` | **利妥昔单抗联合 FAB/LMB 化疗方案（R-COPADM / R-CYM / R-CYVE）治疗高危儿童与青少年成熟 B 细胞非霍奇金淋巴瘤/伯基特白血病的国际多中心随机 III 期研究（Inter-B-NHL Ritux 2010）**<br>*Intergroup Trial for Children or Adolescents With B-Cell NHL or B-AL: Evaluation of Rituximab Efficacy and Safety in High Risk Patients (Inter-B-NHL Ritux 2010)* | `Pediatric Burkitt Lymphoma`、`Burkitt Leukemia (B-AL)`、`Pediatric Diffuse Large B-Cell Lymphoma`、`Aggressive Mature B-Cell NHL` | `Rituximab (375 mg/m² × 6 doses) + LMB Chemotherapy (COP, R-COPADM, R-CYM / R-CYVE)` vs `LMB Chemotherapy Alone` | `PHASE3` · `INTERVENTIONAL` | 国际儿童肿瘤协作组及亚太中心 (`hasChinaSite: false`) | **入组**：6 个月至 ≤18 岁初诊高危成熟 B 细胞 NHL（伯基特淋巴瘤、pDLBCL、B-AL），St. Jude/IPNHLSS Stage III 伴 `LDH > 2×ULN` 或任何 Stage IV（含 BM+ / CNS+），Lansky/KPS ≥50 分；**排除**：先天性免疫缺陷或既往接受过抗 CD20 单抗 |
| **2** | `NCT05204160` | **中国儿童与青少年成熟 B 细胞非霍奇金淋巴瘤（伯基特淋巴瘤 / 弥漫大 B 细胞淋巴瘤）基于 CNP-NHL-B 分层联合利妥昔单抗与 ctDNA MRD 监测的多中心临床研究**<br>*Multicenter Clinical Study of Risk-Adapted Immunochemotherapy (R-COPADM/R-CYM/R-CYVE) and ctDNA MRD Monitoring in Chinese Children with Mature B-Cell Non-Hodgkin Lymphoma* | `Pediatric Mature B-Cell Non-Hodgkin Lymphoma`、`Burkitt Lymphoma`、`Pediatric DLBCL`、`MYC Rearrangement` | `Rituximab + Risk-Adapted FAB/LMB Chemotherapy (COP -> R-COPADM -> R-CYM / R-CYVE)` + `MYC/IGH ctDNA MRD Tracking` | `PHASE2`/`PHASE3` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：0–18 岁中国儿童及青少年，经病理与 FISH（`MYC` 重排、`BCL2`/`BCL6`、Ki-67）确诊为 BL、pDLBCL 或 B-AL，按 Group A / B / C 危险度分层并留取血浆 ctDNA 与流式 MRD；`healthyVolunteers: false` |
| **3** | `NCT04745949` | **纳武利尤单抗（Nivolumab）联合 DA-EPOCH-R 或二线免疫靶向用于儿童、青少年及年轻成人原发纵隔大 B 细胞淋巴瘤（PMBCL）的 II/III 期临床研究（ANHL1931）**<br>*Nivolumab in Combination With Chemo-Immunotherapy for the Treatment of Newly Diagnosed Primary Mediastinal B-Cell Lymphoma in Pediatric, Adolescent, and Young Adult Patients* | `Primary Mediastinal Large B-Cell Lymphoma (PMBCL)`、`Pediatric and Adolescent Large B-Cell Lymphoma`、`9p24.1 Amplification` | `Nivolumab (PD-1 Inhibitor) + DA-EPOCH-R` vs `DA-EPOCH-R Alone` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | **入组**：≥2 岁儿童、青少年及年轻成人初诊原发纵隔大 B 细胞淋巴瘤（PMBCL，`CD20+`、`CD30+/-`、`CD23+`、`9p24.1/PD-L1` 阳性），LVEF ≥50%，允许入组前因上腔静脉综合征接受短程激素或预减瘤急救 |
| **4** | `NCT03620058` | **靶向 CD19/CD22 双靶点嵌合抗原受体 T 细胞（CD19/CD22 CAR-T）治疗复发或难治性儿童侵袭性成熟 B 细胞淋巴瘤（伯基特淋巴瘤 / pDLBCL / B-AL）的中国 I/II 期临床研究**<br>*Phase I/II Study of Sequential or Bispecific CD19/CD22 CAR-T Cells in Pediatric Patients With Relapsed or Refractory Burkitt Lymphoma and Aggressive Mature B-Cell NHL* | `Relapsed/Refractory Pediatric Burkitt Lymphoma`、`Relapsed Pediatric DLBCL`、`CD19+ CD22+ Mature B-Cell Lymphoma` | `Autologous CD19/CD22 Dual-Targeted CAR-T Cells`（氟达拉滨+环磷酰胺清淋预处理后回输） | `PHASE1`/`PHASE2` · `INTERVENTIONAL` | **中国中心** (`hasChinaSite: true`) | **入组**：1–18 岁复发或原发难治性儿童伯基特淋巴瘤、pDLBCL 或 PMBCL，流式或免疫组化证实肿瘤表达 `CD19` 及/或 `CD22`，既往接受过含利妥昔单抗及 HD-MTX 的一线强化方案失败，Lansky ≥60 分，`healthyVolunteers: false` |
| **5** | `NCT03287817` | **维泊妥珠单抗（Polatuzumab Vedotin，抗 CD79b ADC）或贝林妥欧单抗（Blinatumomab）联合利妥昔单抗与二线化疗（R-ICE / R-GDP）治疗儿童复发/难治成熟 B 细胞非霍奇金淋巴瘤的国际多中心研究（Glo-BNHL）**<br>*Platform Trial of Novel Targeted Agents (Polatuzumab Vedotin, Blinatumomab, Odronextamab) in Pediatric Relapsed or Refractory Mature B-Cell Non-Hodgkin Lymphoma* | `Relapsed/Refractory Pediatric B-Cell NHL`、`Burkitt Lymphoma`、`Pediatric Diffuse Large B-Cell Lymphoma` | `Polatuzumab Vedotin + R-ICE` or `Blinatumomab / CD20xCD3 Bispecific Antibody` | `PHASE1`/`PHASE2` · `INTERVENTIONAL` | 含亚太及国际儿童血液肿瘤中心 (`hasChinaSite: true`) | **入组**：≤18 岁首次或多次复发/难治儿童成熟 B-NHL（BL / pDLBCL / PMBCL），具备可测量病灶（SPD）或骨髓/ctDNA 阳性，血清肌酐与胆红素 ≤1.5×ULN，LVEF ≥50% |
| **6** | `NCT05892133` | **儿童与青少年成熟 B 细胞淋巴瘤接受利妥昔单抗联合大剂量甲氨蝶呤（HD-MTX）治疗后的精准药代动力学、低丙种球蛋白血症免疫重建与心脏远期生存质量前瞻性队列研究**<br>*Prospective Cohort Study of HD-MTX Pharmacokinetics, B-Cell Immune Reconstitution, and Long-Term Cardiac Safety in Pediatric Mature B-Cell Lymphoma Survivors* | `Pediatric Mature B-Cell Lymphoma`、`Burkitt Lymphoma`、`HD-MTX Delayed Elimination`、`Rituximab Hypogammaglobulinemia` | `Observational PK & Immune Reconstitution Tracking (48h MTX, Serum IgG, CD19+ B-Cell, Echo LVEF)` | `N/A` · `OBSERVATIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：0–18 岁接受含利妥昔单抗及 HD-MTX（3–8 g/m²）治疗的儿童成熟 B 细胞淋巴瘤患儿，追踪 48h/72h MTX 排泄动力学、CTCAE 黏膜炎、结疗后 12 个月内 IgG/CD19+ B 细胞重建与超声心动图 LVEF |

---

### 5.2 临床试验粗筛纯函数规范（`public/trial-match.js` & `prototypes/v0.1/trial-match.js`）

`@pedbcell-builder` 实现 `trial-match.js` 时，必须挂载到 `globalThis.TRIAL_MATCH`（并同时兼容 `globalThis.PedBcellTrialMatch`），满足以下 **6 条硬性契约**（直接对齐 `test/trial-match.test.mjs`）：

1. **疾病相关性正则（硬性条件 `hard: true`）**：
   ```js
   var RELEVANT = /burkitt|b[-\s]?cell\s+(?:lymphoma|nhl|non[-\s]?hodgkin|leukemia|leukaemia)|b[-\s]?nhl|b[-\s]?al\b|dlbcl|diffuse\s+large\s+b[-\s]?cell|pmbcl|primary\s+mediastinal|mature\s+b[-\s]?cell|non[-\s]?hodgkin|r[-\s]?copadm|r[-\s]?cym|r[-\s]?cyve|fab\s*\/?\s*lmb|da[-\s]?epoch[-\s]?r|myc\s+rearrang|t\(8;14\)|cd19|cd20|rituximab|伯基特|弥漫大\s*b|原发纵隔|成熟\s*b\s*细胞|非霍奇金淋巴瘤|儿童淋巴瘤|b\s*细胞淋巴瘤/i
   ```
   若 `!facts.isPedBcellSpecific && !facts.isBcellSpecific && !RELEVANT.test(haystack)`，该硬性条目判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性疫苗硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/适应症命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者|儿童)/i`，或命中预防性疫苗研究（`/vaccin|疫苗/i` 且含 `/immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i` 且不含 `/therapeutic|treatment of|lymphoma|burkitt|dlbcl|leukemia|治疗性/i`）时：
   - 推入硬性失败项 `{ state: '✕', hard: true, label: '受试人群为儿童侵袭性成熟 B 细胞淋巴瘤患者（非健康人群 / 预防性疫苗试验）', ... }`；
   - **`score()` 必须直接返回 `{ pct: 0, tier: '硬性条件不满足', ... }`**！
3. **研究类型（`prefs.type`）与地区偏好（`prefs.region === 'china'`）**：
   - 对照 `INTERVENTIONAL` / `OBSERVATIONAL` 与 `facts.hasChinaSite`。
4. **儿童成熟 B 细胞淋巴瘤亚型与危险度精准偏好（`prefs.subtype`）**：
   - `'pedbcell_burkitt_lmb'`：匹配伯基特淋巴瘤/白血病与 FAB-LMB / R-COPADM 方案（`burkitt|b[-\s]?al\b|myc|t\(8;14\)|copadm|cym|cyve|fab\s*\/?\s*lmb|inter[-\s]?b[-\s]?nhl|伯基特`）；
   - `'pedbcell_pdlbcl'`：匹配儿童弥漫大 B 细胞淋巴瘤（`dlbcl|diffuse\s+large\s+b|gcb|irf4|11q|弥漫大\s*b`）；
   - `'pedbcell_pmbcl'`：匹配原发纵隔大 B 细胞淋巴瘤与 DA-EPOCH-R / PD-1 方案（`pmbcl|primary\s+mediastinal|da[-\s]?epoch|9p24|nivolumab|pembrolizumab|brentuximab|原发纵隔`）；
   - `'pedbcell_relapsed_cart'`：匹配复发/难治挽救、CD19/CD22 CAR-T 及双抗/ADC（`relapsed|refractory|car[-\s]?t|cd19|cd22|blinatumomab|polatuzumab|r[-\s]?ice|glo[-\s]?bnhl|复发|难治`）。
5. **待确认项（`state: '?'`）与分母规则**：
   - 实时招募与入排资格始终推入 `state: '?'`（不计入已对照分母 `checked`）；
   - 已对照项 `checked < 2` 且无硬性失败时，`pct: null, tier: '需补充信息'`。
6. **`score` 函数双调用签名兼容**：
   - 无论调用方传入 `TRIAL_MATCH.score(facts, prefs)`，还是传入 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`，都能自动识别参数是否为 `Array` 并返回包含 `{ items, pct, tier, ok, matched, m, checked, unknown, reason, note }` 的统一结果对象！

---

## 6. 双演示患儿档案（供 SQLite 种子与 `prototypes/v0.1/demo-data.js` 落地）

1. **档案 A：`profile-a` · 周子轩（8 岁男童 · 模拟档案 A）**
   - **诊断与分子病理**：散发型伯基特淋巴瘤（Burkitt Lymphoma, WHO 5th），原发回盲部及肠系膜巨块（9.0×7.6 cm）伴腹膜后淋巴结受累；免疫组化：`CD20(+)`、`CD19(+)`、`CD10(+)`、`BCL6(+)`、`BCL2(-)`、`TdT(-)`、`c-MYC(+, 95%)`、**`Ki-67(+ >98%)`**；FISH 证实 **`t(8;14)(q24;q32)` `IGH::MYC` 融合重排阳性（94%）**，`BCL2` 与 `BCL6` 重排阴性；二代测序检出 `ID3` p.L64F 与 `TCF3` 突变，血浆 ctDNA 基线 VAF `18.40%`。
   - **分期与危险度分层**：**IPNHLSS Stage III（伴骨髓微浸润 3.5% `<25%`，`CNS1` 脑脊液阴性）· FAB/LMB & Inter-B-NHL Ritux 2010 Group B（高 LDH 亚组，初诊 `LDH 1480 U/L > 2×ULN`）**。
   - **治疗与随访主线**：
     1) **急诊 TLS 抢救与 COP 预减瘤**：首诊合并实验室肿瘤溶解综合征（血尿酸 `645 μmol/L`、血磷 `2.38 mmol/L`、LDH `1480 U/L`），排查 G6PD 正常后急予**拉布立酶 `0.20 mg/kg` × 2 剂 + `3500 mL/m²/d` 无钾无钙大水化**，24h 内尿酸骤降至 `82 μmol/L`；**COP 第 7 天复查靶病灶 SPD 从 `76.4 cm²` 缩小至 `32.0 cm²`（缩小 `58.1% ≥ 20%`，达标无需升 Group C）**。
     2) **R-COPADM 诱导（2 周期）+ R-CYM 巩固（2 周期）+ 10 次预防性鞘注**：R-COPADM1 期间第 1 轮 **HD-MTX（`3 g/m²`）48h 血药浓度出现轻度排泄延迟（`0.78 μmol/L`）** 并诱发 **CTCAE 2 级口腔黏膜炎**，立即上调亚叶酸钙至 `30 mg/m²` q6h 并强化碳酸氢钠碱化（尿 pH 7.5–8.0），于 72h 降至 `0.11 μmol/L` 安全出仓；后续停用一切 PPI 护胃药并配合含冰口腔冷冻疗法，第 2–4 轮 HD-MTX 48h 浓度均在 `0.19–0.28 μmol/L` 顺畅排泄。
     3) **疗效与免疫重建**：中期及结疗 PET-CT 均为 **Deauville `1–2 分`（CMR）**，血浆 `MYC::IGH` ctDNA 与骨髓流式 MRD 双双清零（`0.00%`）；累计 6 剂利妥昔单抗后结疗时 `CD19+` B 细胞 `0 cells/μL`、血清 IgG `4.35 g/L`（坚持每周 3 天口服 SMZ-TMP 预防 PJP，禁打减毒活疫苗）；结疗后 3 个月（`2026-11`）复查 `CD19+` B 细胞回升至 `38 cells/μL`，IgG 回升至 `5.40 g/L`，多柔比星累积仅 `120 mg/m²`，心脏超声 `LVEF 66%`，`Lansky 100 分` 正常返校。

2. **档案 B：`profile-b` · 陆星辰（14 岁女童 · 模拟档案 B）**
   - **诊断与分子病理**：原发纵隔（胸腺）大 B 细胞淋巴瘤（Primary Mediastinal Large B-Cell Lymphoma, **PMBCL**, WHO 5th），前上纵隔巨块（10.5×8.2 cm，SPD `86.1 cm²`）伴轻度上腔静脉受压综合征与少许心包积液；超声引导下穿刺活检免疫组化：`CD20(弥漫强+)`、`CD79a(+)`、`PAX5(+)`、**`CD30(灶性弱+)`**、**`CD23(+)`**、`MAL(+)`、`BCL6(+)`、`CD10(-)`、`MUM1(+)`、`Ki-67(+ 80%)`；FISH 证实 **染色体 `9p24.1`（`JAK2 / PD-L1 / PD-L2`）扩增阳性**，`MYC`/`BCL2`/`BCL6` 无重排；NGS 检出 `SOCS1` 与 `STAT6` 突变（血浆 ctDNA 基线 VAF `9.60%`）。
   - **分期与免放疗策略**：**IPNHLSS Stage III（胸腔原发纵隔巨块，双侧骨髓 `0%`，腰穿脑脊液 `CNS1` 阴性，初诊 `LDH 620 U/L`）**。为避免青春期女性胸部/纵隔放疗导致远期乳腺癌与冠心病/瓣膜病风险，一线采用 **DA-EPOCH-R 剂量调整持续灌注免疫化疗方案（6 周期，96 小时持续泵入依托泊苷+多柔比星+长春新碱，联合利妥昔单抗 `375 mg/m²` 与右雷佐生护心）**。
   - **治疗与随访主线**：根据每周期 ANC 低谷动态递增滴定至 **Dose Level 3**；第 2 周期后上腔静脉压迫及心包积液完全消退；6 周期结疗 PET-CT 显示纵隔残余纤维化小斑片（SPD 从 `86.1 cm²` 降至 `5.6 cm²`），**SUVmax 从 `21.8` 降至 `2.0`（低于肝脏背景 `2.8`，Deauville 评分 `2 分`，达完全代谢缓解 CMR）**，同时血浆 ctDNA VAF 从 `9.60%` 彻底清零至 `0.00%`，**成功豁免纵隔放疗**！结疗后 3 个月（`2026-11`）复查纵隔残余影继续回缩至 `4.2 cm²`（Deauville `2 分`），超声心动图 `LVEF 64%`，血清 IgG `6.30 g/L`，`CD19+` B 细胞 `45 cells/μL`，`Lansky/KPS 100 分` 正常返校读初三。
